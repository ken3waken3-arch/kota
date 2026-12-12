import { CARD_IDS } from "../shared-card-ids.js";

const MIN_VISIBLE_COUNT = 3;
const WINDOW_DAYS = 30;
const RETENTION_DAYS = 90;
const MAX_BODY_BYTES = 512;
const requestsByIp = new Map();

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function allowRequest(ip) {
  const now = Date.now();
  const current = requestsByIp.get(ip);
  if (current && now - current.startedAt < 60_000) {
    current.count += 1;
    return current.count <= 120;
  }
  if (requestsByIp.size > 2_000) {
    for (const [key, value] of requestsByIp) {
      if (now - value.startedAt >= 60_000) requestsByIp.delete(key);
    }
  }
  while (requestsByIp.size >= 2_000) requestsByIp.delete(requestsByIp.keys().next().value);
  requestsByIp.set(ip, { startedAt: now, count: 1 });
  return true;
}

function utcDay(daysAgo = 0) {
  return new Date(Date.now() - daysAgo * 86_400_000).toISOString().slice(0, 10);
}

export async function onRequestGet({ env }) {
  if (!env.RANKINGS_DB) return json({ available: false, items: [] }, 503);
  try {
    const result = await env.RANKINGS_DB.prepare(
      "SELECT card_id AS cardId, SUM(count) AS count FROM shared_search_daily WHERE day >= ? GROUP BY card_id HAVING SUM(count) >= ? ORDER BY SUM(count) DESC, card_id ASC LIMIT 8"
    ).bind(utcDay(WINDOW_DAYS - 1), MIN_VISIBLE_COUNT).all();
    const items = (result.results || []).map((row) => ({
      cardId: String(row.cardId),
      count: Number(row.count),
    })).filter((row) => CARD_IDS.has(row.cardId) && Number.isSafeInteger(row.count) && row.count >= MIN_VISIBLE_COUNT);
    return json({ available: true, windowDays: WINDOW_DAYS, minCount: MIN_VISIBLE_COUNT, items });
  } catch (_) {
    return json({ available: false, items: [] }, 503);
  }
}

export async function onRequestPost({ request, env }) {
  const requestUrl = new URL(request.url);
  if (request.headers.get("Origin") !== requestUrl.origin) {
    return json({ message: "同じアプリからの集計だけ受け付けます。" }, 403);
  }
  if ((request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase() !== "application/json") {
    return json({ message: "送信形式を確認してください。" }, 415);
  }
  if (!env.RANKINGS_DB) return json({ available: false }, 503);

  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  if (!allowRequest(ip)) return json({ message: "集計が続いています。しばらくしてからお試しください。" }, 429);

  let raw;
  try {
    raw = await request.text();
  } catch (_) {
    return json({ message: "集計内容を読み取れませんでした。" }, 400);
  }
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) return json({ message: "送信内容が大きすぎます。" }, 413);
  let body;
  try {
    body = JSON.parse(raw);
  } catch (_) {
    return json({ message: "送信内容を読み取れませんでした。" }, 400);
  }
  const cardId = typeof body.cardId === "string" ? body.cardId : "";
  if (!CARD_IDS.has(cardId)) return json({ message: "集計対象のカードではありません。" }, 400);

  try {
    const day = utcDay();
    await env.RANKINGS_DB.prepare(
      "INSERT INTO shared_search_daily (day, card_id, count) VALUES (?, ?, 1) ON CONFLICT(day, card_id) DO UPDATE SET count = count + 1"
    ).bind(day, cardId).run();
    await env.RANKINGS_DB.prepare(
      "DELETE FROM shared_search_daily WHERE day < ?"
    ).bind(utcDay(RETENTION_DAYS)).run();
    return json({ ok: true });
  } catch (_) {
    return json({ message: "共有ランキングを更新できませんでした。" }, 503);
  }
}
