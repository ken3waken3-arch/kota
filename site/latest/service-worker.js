const RELEASE = "1.8.56";
const FOUNDATION_RELEASE = "1.8.56";
const CONSULTATION_RELEASE = "1.8.56";
const SIGNAL_RELEASE = "1.8.43";
const PRACTICE_RELEASE = "1.8.57";
const QUICK_RELEASE = "1.8.68";
const CACHE_RELEASE = "1.8.68";
const PLANNER_RELEASE = "1.8.50";
const SHARED_RELEASE = "1.8.66";
const CACHE_NAME = `jiritsu-navi-latest-v${CACHE_RELEASE}`;
const APP_ENTRY = new URL("../index.html", self.location.href);
const APP_PATCH = new URL(`../releases/${RELEASE}/worksheet-enhancement.js?v=${RELEASE}`, self.location.href);
const APP_LOCATION = new URL(`../releases/1.8.12/save-location.js?v=1.8.12`, self.location.href);
const APP_CONSULT = new URL(`../releases/${CONSULTATION_RELEASE}/consultation.js?v=${CONSULTATION_RELEASE}`, self.location.href);
const APP_UDL = new URL(`../releases/${RELEASE}/udl-support.js?v=${RELEASE}`, self.location.href);
const APP_UNITS = new URL(`../releases/${RELEASE}/self-activity-units.js?v=${RELEASE}`, self.location.href);
const APP_LANGUAGE = new URL(`../releases/${RELEASE}/worksheet-reading-support.js?v=${RELEASE}`, self.location.href);
const APP_ARTWORK = new URL(`../releases/${RELEASE}/illustrations.js?v=${RELEASE}`, self.location.href);
const APP_FOUNDATION = new URL(`../releases/${FOUNDATION_RELEASE}/learning-foundation-cards.js?v=${FOUNDATION_RELEASE}`, self.location.href);
const APP_PRACTICE = new URL(`../releases/${PRACTICE_RELEASE}/practice-evidence.js?v=${PRACTICE_RELEASE}`, self.location.href);
const APP_QUICK = new URL(`../releases/${QUICK_RELEASE}/quick-class-support.js?v=${QUICK_RELEASE}`, self.location.href);
const APP_SIGNALS = new URL(`../releases/${SIGNAL_RELEASE}/usage-signals.js?v=${SIGNAL_RELEASE}`, self.location.href);
const APP_SHARED = new URL(`../releases/${SHARED_RELEASE}/shared-ranking.js?v=${SHARED_RELEASE}`, self.location.href);
const APP_PLANNER = new URL(`../releases/${PLANNER_RELEASE}/lesson-planner.js?v=${PLANNER_RELEASE}`, self.location.href);
const APP_SHELL = [new URL("../releases/1.8.68/update-service-worker.js", self.location.href), APP_ENTRY, new URL(`./manifest.webmanifest?v=${RELEASE}`, self.location.href), new URL(`./icon.svg?v=${RELEASE}`, self.location.href), APP_PATCH, APP_LOCATION, APP_CONSULT, APP_UDL, APP_UNITS, APP_LANGUAGE, APP_ARTWORK, APP_FOUNDATION, APP_PRACTICE, APP_QUICK, APP_SIGNALS, APP_SHARED, APP_PLANNER, new URL("../videos/catalog.json", self.location.href), new URL("../videos/01.jpg", self.location.href), new URL("../videos/02.jpg", self.location.href), new URL("../videos/03.jpg", self.location.href), new URL("../videos/04.jpg", self.location.href), new URL("../videos/05.jpg", self.location.href), new URL("../videos/06.jpg", self.location.href), new URL("../videos/07.jpg", self.location.href)];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("jiritsu-navi-latest-") && key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

async function worksheetResponse(response) {
  if (!response) return new Response("一度オンラインで開くと、オフラインでも使えます。", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const html = await response.text();
  const sources = [
    ["worksheet-enhancement.js", `../releases/${RELEASE}/worksheet-enhancement.js?v=${RELEASE}`],
    ["save-location.js", `../releases/1.8.12/save-location.js?v=1.8.12`],
    ["consultation.js", `../releases/${CONSULTATION_RELEASE}/consultation.js?v=${CONSULTATION_RELEASE}`],
    ["udl-support.js", `../releases/${RELEASE}/udl-support.js?v=${RELEASE}`],
    ["self-activity-units.js", `../releases/${RELEASE}/self-activity-units.js?v=${RELEASE}`],
    ["worksheet-reading-support.js", `../releases/${RELEASE}/worksheet-reading-support.js?v=${RELEASE}`],
    ["illustrations.js", `../releases/${RELEASE}/illustrations.js?v=${RELEASE}`],
    ["learning-foundation-cards.js", `../releases/${FOUNDATION_RELEASE}/learning-foundation-cards.js?v=${FOUNDATION_RELEASE}`],
    ["practice-evidence.js", `../releases/${PRACTICE_RELEASE}/practice-evidence.js?v=${PRACTICE_RELEASE}`],
    ["quick-class-support.js", `../releases/${QUICK_RELEASE}/quick-class-support.js?v=${QUICK_RELEASE}`],
    ["usage-signals.js", `../releases/${SIGNAL_RELEASE}/usage-signals.js?v=${SIGNAL_RELEASE}`],
    ["shared-ranking.js", `../releases/${SHARED_RELEASE}/shared-ranking.js?v=${SHARED_RELEASE}`],
    ["lesson-planner.js", `../releases/${PLANNER_RELEASE}/lesson-planner.js?v=${PLANNER_RELEASE}`],
  ];
  let updated = html.replace(/<span class="(?:topflag|app-release-flag)"[^>]*>[\s\S]*?<\/span>/gi, "<span class=\"app-release-flag\" style=\"font-size:clamp(10px, 2.8vw, 12px);font-weight:700;color:#115d54;border:1px solid #dce5df;border-radius:99px;padding:7px 12px;background:#fff\">アプリ v1.8.68 · 端末内保存</span>");
  let scripts = "";
  for (const [name, source] of sources) {
    const tag = `<script src="${source}"></script>`;
    const expression = new RegExp(`<script\\b[^>]*src=["'][^"']*${name.replaceAll(".", "\\.")}(?:\\?[^"']*)?["'][^>]*>\\s*<\\/script>`, "gi");
    const replaced = updated.replace(expression, tag);
    if (replaced !== updated) updated = replaced;
    else scripts += tag;
  }
  if (scripts) updated = updated.replace(/<\/body>/i, `${scripts}</body>`);
  const headers = new Headers(response.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  headers.delete("etag");
  headers.set("content-type", "text/html; charset=utf-8");
  return new Response(updated, { status: response.status, statusText: response.statusText, headers });
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode === "navigate") {
    event.respondWith(fetch(request).then(worksheetResponse).catch(async () => worksheetResponse(await caches.match(APP_ENTRY))));
    return;
  }
  const shellAsset = APP_SHELL.find((asset) => asset.pathname === url.pathname);
  if (shellAsset) event.respondWith(caches.match(request, { ignoreSearch: true }).then((cached) => cached || fetch(shellAsset)));
});
