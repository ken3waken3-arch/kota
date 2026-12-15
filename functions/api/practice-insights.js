import { CARD_IDS } from "../shared-card-ids.js";

const MIN_REPORTS = 5;
const WINDOW_DAYS = 90;
const RETENTION_DAYS = 90;
const MAX_BODY_BYTES = 320;
const VALID_RESPONSES = new Set(["easier", "same", "burden"]);
const NEXT_SUPPORT_LABELS = {
  none: "未選択",
  visual: "手順・ゴールを見える形にする",
  reduce: "量や手順を小さくする",
  model: "見本・具体物を加える",
  instruction: "指示を短く・一つずつにする",
  environment: "場所・刺激・時間を調整する",
  choice: "本人と選択・相談して決める",
  regulation: "休憩・切替の手掛かりを用意する",
  repeat: "同じ条件でもう一度反応を見る"
};
const SCENE_LABELS = {
  reading: "国語・英語などの読み書き・言語",
  math: "算数・数学",
  science: "理科・実験",
  social: "社会・地図・年表",
  pe: "体育・運動",
  practical: "技術・家庭などの作業",
  group: "集団活動・SST",
  transition: "日課・切り替え",
  other: "その他"
};
const SUPPORT_TYPE_LABELS = {
  visual: "視覚・図の手掛かり",
  model: "見本・具体物",
  chunk: "手順・課題を小分け",
  instruction: "短く具体的な説明",
  environment: "環境・刺激・場所調整",
  choice: "本人の選択・相談",
  regulation: "休憩・切り替え",
  movement: "動作・操作を使う",
  communication: "確認・伝え方の支援",
  other: "その他"
};
const requestsByIp = new Map();
let tableReady = false;
let tableCreating = null;

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
      "X-Content-Type-Options": "nosniff"
    }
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

function reportBand(count) {
  if (!Number.isSafeInteger(count) || count < MIN_REPORTS) return null;
  if (count < 10) return "5–9件";
  if (count < 20) return "10–19件";
  return "20件以上";
}

async function ensureTable(db) {
  if (tableReady) return;
  if (!tableCreating) {
    tableCreating = Promise.all([
      db.prepare(
        "CREATE TABLE IF NOT EXISTS shared_practice_daily (day TEXT NOT NULL, card_id TEXT NOT NULL, response TEXT NOT NULL, next_support TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, card_id, response, next_support))"
      ).run(),
      db.prepare(
        "CREATE TABLE IF NOT EXISTS shared_practice_patterns_daily (day TEXT NOT NULL, card_id TEXT NOT NULL, context TEXT NOT NULL, support_type TEXT NOT NULL, response TEXT NOT NULL, count INTEGER NOT NULL DEFAULT 0, PRIMARY KEY (day, card_id, context, support_type, response))"
      ).run()
    ]).then(() => { tableReady = true; }).catch((error) => {
      tableCreating = null;
      throw error;
    });
  }
  await tableCreating;
}

export async function onRequestGet({ request, env }) {
  if (!env.RANKINGS_DB) return json({ available: false, result: null }, 503);
  const cardId = new URL(request.url).searchParams.get("cardId") || "";
  if (!CARD_IDS.has(cardId)) return json({ available: false, result: null }, 400);
  try {
    const db = env.RANKINGS_DB;
    await ensureTable(db);
    const rows = await db.prepare(
      "SELECT response, next_support AS nextSupport, SUM(count) AS count FROM shared_practice_daily WHERE card_id = ? AND day >= ? GROUP BY response, next_support"
    ).bind(cardId, utcDay(WINDOW_DAYS - 1)).all();
    const patternRows = await db.prepare(
      "SELECT context, support_type AS supportType, response, SUM(count) AS count FROM shared_practice_patterns_daily WHERE card_id = ? AND day >= ? GROUP BY context, support_type, response"
    ).bind(cardId, utcDay(WINDOW_DAYS - 1)).all();
    const responseCounts = { easier: 0, same: 0, burden: 0 };
    const nextCounts = Object.fromEntries(Object.keys(NEXT_SUPPORT_LABELS).filter((key) => key !== "none").map((key) => [key, 0]));
    let total = 0;
    for (const row of rows.results || []) {
      const count = Number(row.count);
      if (!Number.isSafeInteger(count) || count < 0) continue;
      if (VALID_RESPONSES.has(row.response)) {
        responseCounts[row.response] += count;
        total += count;
        if (Object.prototype.hasOwnProperty.call(nextCounts, row.nextSupport)) nextCounts[row.nextSupport] += count;
      }
    }
    const patternMap = new Map();
    for (const row of patternRows.results || []) {
      const count = Number(row.count);
      if (!Number.isSafeInteger(count) || count < 0 || !VALID_RESPONSES.has(row.response)) continue;
      if (!Object.prototype.hasOwnProperty.call(SCENE_LABELS, row.context) || !Object.prototype.hasOwnProperty.call(SUPPORT_TYPE_LABELS, row.supportType)) continue;
      const key = row.context + "\u0000" + row.supportType;
      let pattern = patternMap.get(key);
      if (!pattern) {
        pattern = { context: row.context, supportType: row.supportType, total: 0, responseCounts: { easier: 0, same: 0, burden: 0 } };
        patternMap.set(key, pattern);
      }
      pattern.total += count;
      pattern.responseCounts[row.response] += count;
    }
    const patterns = Array.from(patternMap.values())
      .filter((pattern) => pattern.total >= MIN_REPORTS)
      .sort((a, b) => b.total - a.total || a.context.localeCompare(b.context) || a.supportType.localeCompare(b.supportType))
      .slice(0, 10)
      .map((pattern) => ({
        context: pattern.context,
        supportType: pattern.supportType,
        reportBand: reportBand(pattern.total),
        responseBands: Object.fromEntries(
          Object.entries(pattern.responseCounts)
            .filter(([, count]) => count >= MIN_REPORTS)
            .map(([key, count]) => [key, reportBand(count)])
        )
      }));
    if (total < MIN_REPORTS) return json({ available: true, minReports: MIN_REPORTS, result: null });
    const responseBands = Object.fromEntries(Object.entries(responseCounts).map(([key, value]) => [key, reportBand(value)]));
    const nextSupportBands = Object.entries(nextCounts)
      .filter(([, count]) => count >= MIN_REPORTS)
      .map(([code, count]) => ({ code, label: NEXT_SUPPORT_LABELS[code], band: reportBand(count) }));
    return json({
      available: true,
      windowDays: WINDOW_DAYS,
      minReports: MIN_REPORTS,
      result: { reportBand: reportBand(total), responseBands, nextSupportBands, patterns }
    });
  } catch (_) {
    return json({ available: false, result: null }, 503);
  }
}

export async function onRequestPost({ request, env }) {
  const requestUrl = new URL(request.url);
  if (request.headers.get("Origin") !== requestUrl.origin) return json({ message: "同じアプリからの集計だけ受け付けます。" }, 403);
  if ((request.headers.get("Content-Type") || "").split(";")[0].trim().toLowerCase() !== "application/json") {
    return json({ message: "送信形式を確認してください。" }, 415);
  }
  if (!env.RANKINGS_DB) return json({ available: false }, 503);
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  if (!allowRequest(ip)) return json({ message: "集計が続いています。少し待ってからお試しください。" }, 429);
  let raw;
  try { raw = await request.text(); } catch (_) { return json({ message: "集計内容を読み取れませんでした。" }, 400); }
  if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) return json({ message: "送信内容が大きすぎます。" }, 413);
  let body;
  try { body = JSON.parse(raw); } catch (_) { return json({ message: "集計内容を読み取れませんでした。" }, 400); }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ message: "集計内容を確認してください。" }, 400);
  const keys = Object.keys(body);
  const legacyKeys = new Set(["cardId", "response", "nextSupport"]);
  const patternKeys = new Set(["cardId", "response", "nextSupport", "context", "supportType"]);
  const legacyPayload = keys.length === 3 && keys.every((key) => legacyKeys.has(key));
  const patternPayload = keys.length === 5 && keys.every((key) => patternKeys.has(key));
  if (!legacyPayload && !patternPayload) {
    return json({ message: "選択式の集計項目だけを受け付けます。" }, 400);
  }
  const cardId = typeof body.cardId === "string" ? body.cardId : "";
  const response = typeof body.response === "string" ? body.response : "";
  const nextSupport = typeof body.nextSupport === "string" ? body.nextSupport : "";
  const context = typeof body.context === "string" ? body.context : "";
  const supportType = typeof body.supportType === "string" ? body.supportType : "";
  if (!CARD_IDS.has(cardId) || !VALID_RESPONSES.has(response) || !Object.prototype.hasOwnProperty.call(NEXT_SUPPORT_LABELS, nextSupport)) {
    return json({ message: "選択式の集計項目を確認してください。" }, 400);
  }
  if (patternPayload && (!Object.prototype.hasOwnProperty.call(SCENE_LABELS, context) || !Object.prototype.hasOwnProperty.call(SUPPORT_TYPE_LABELS, supportType))) {
    return json({ message: "場面と支援の選択項目を確認してください。" }, 400);
  }
  try {
    const db = env.RANKINGS_DB;
    await ensureTable(db);
    const day = utcDay();
    const statements = [
      db.prepare(
        "INSERT INTO shared_practice_daily (day, card_id, response, next_support, count) VALUES (?, ?, ?, ?, 1) ON CONFLICT(day, card_id, response, next_support) DO UPDATE SET count = count + 1"
      ).bind(day, cardId, response, nextSupport)
    ];
    if (patternPayload) {
      statements.push(db.prepare(
        "INSERT INTO shared_practice_patterns_daily (day, card_id, context, support_type, response, count) VALUES (?, ?, ?, ?, ?, 1) ON CONFLICT(day, card_id, context, support_type, response) DO UPDATE SET count = count + 1"
      ).bind(day, cardId, context, supportType, response));
    }
    statements.push(
      db.prepare("DELETE FROM shared_practice_daily WHERE day < ?").bind(utcDay(RETENTION_DAYS)),
      db.prepare("DELETE FROM shared_practice_patterns_daily WHERE day < ?").bind(utcDay(RETENTION_DAYS))
    );
    await db.batch(statements);
    return json({ ok: true });
  } catch (_) {
    return json({ message: "共通実践集計を更新できませんでした。" }, 503);
  }
}
