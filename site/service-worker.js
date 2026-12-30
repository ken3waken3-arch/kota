const RELEASE = "1.8.56";
const CONSULTATION_RELEASE = "1.8.56";
const SIGNAL_RELEASE = "1.8.43";
const SHARED_RELEASE = "1.8.66";
const PRACTICE_RELEASE = "1.8.57";
const QUICK_RELEASE = "1.8.69";
const PLANNER_RELEASE = "1.8.50";
const FOUNDATION_RELEASE = "1.8.56";
const CACHE_NAME = "jiritsu-navi-github-v86";
const APP_ENTRY = new URL("./index.html", self.location.href);
const PATCH_RELEASE_DIR = `./releases/${RELEASE}/`;
const SAVE_RELEASE_DIR = "./releases/1.8.12/";
const RELEASE_DIR = `./releases/${RELEASE}/`;
const APP_PATCH = new URL(`${PATCH_RELEASE_DIR}worksheet-enhancement.js`, self.location.href);
const APP_LOCATION = new URL(`${SAVE_RELEASE_DIR}save-location.js`, self.location.href);
const APP_CONSULT = new URL(`./releases/${CONSULTATION_RELEASE}/consultation.js`, self.location.href);
const APP_UDL = new URL(`${RELEASE_DIR}udl-support.js`, self.location.href);
const APP_UNITS = new URL(`${RELEASE_DIR}self-activity-units.js`, self.location.href);
const APP_LANGUAGE = new URL(`${RELEASE_DIR}worksheet-reading-support.js`, self.location.href);
const APP_ARTWORK = new URL(`${RELEASE_DIR}illustrations.js`, self.location.href);
const APP_FOUNDATION = new URL(`./releases/${FOUNDATION_RELEASE}/learning-foundation-cards.js`, self.location.href);
const APP_PRACTICE = new URL(`./releases/${PRACTICE_RELEASE}/practice-evidence.js`, self.location.href);
const APP_QUICK = new URL(`./releases/${QUICK_RELEASE}/quick-class-support.js`, self.location.href);
const APP_SIGNALS = new URL(`./releases/${SIGNAL_RELEASE}/usage-signals.js`, self.location.href);
const APP_SHARED = new URL(`./releases/${SHARED_RELEASE}/shared-ranking.js`, self.location.href);
const APP_PLANNER = new URL(`./releases/${PLANNER_RELEASE}/lesson-planner.js`, self.location.href);
const APP_SHELL = [new URL("./releases/1.8.69/update-service-worker.js", self.location.href), APP_ENTRY, new URL(`./manifest.webmanifest?v=${RELEASE}`, self.location.href), new URL(`./icon.svg?v=${RELEASE}`, self.location.href), APP_PATCH, APP_LOCATION, APP_CONSULT, APP_UDL, APP_UNITS, APP_LANGUAGE, APP_ARTWORK, APP_FOUNDATION, APP_PRACTICE, APP_QUICK, APP_SIGNALS, APP_SHARED, APP_PLANNER, new URL("./videos/catalog.json", self.location.href), new URL("./videos/01.jpg", self.location.href), new URL("./videos/02.jpg", self.location.href), new URL("./videos/03.jpg", self.location.href), new URL("./videos/04.jpg", self.location.href), new URL("./videos/05.jpg", self.location.href), new URL("./videos/06.jpg", self.location.href), new URL("./videos/07.jpg", self.location.href), new URL("./videos/08.jpg", self.location.href), new URL("./videos/09.jpg", self.location.href), new URL("./videos/08_標準.svg", self.location.href), new URL("./videos/08_ゆっくり.svg", self.location.href), new URL("./videos/09_標準.svg", self.location.href), new URL("./videos/09_ゆっくり.svg", self.location.href)];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("jiritsu-navi-github-") && key !== CACHE_NAME).map((key) => caches.delete(key)))).then(() => self.clients.claim()));
});

async function worksheetResponse(response) {
  if (!response) return new Response("一度オンラインで開くと、オフラインでも使えます。", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  const html = await response.text();
  const scriptSources = [
    ["worksheet-enhancement.js", `${PATCH_RELEASE_DIR}worksheet-enhancement.js`],
    ["save-location.js", `${SAVE_RELEASE_DIR}save-location.js`],
    ["consultation.js", `./releases/${CONSULTATION_RELEASE}/consultation.js`],
    ["udl-support.js", `${RELEASE_DIR}udl-support.js`],
    ["self-activity-units.js", `${RELEASE_DIR}self-activity-units.js`],
    ["worksheet-reading-support.js", `${RELEASE_DIR}worksheet-reading-support.js`],
    ["illustrations.js", `${RELEASE_DIR}illustrations.js`],
    ["learning-foundation-cards.js", `./releases/${FOUNDATION_RELEASE}/learning-foundation-cards.js`],
    ["practice-evidence.js", `./releases/${PRACTICE_RELEASE}/practice-evidence.js`],
    ["quick-class-support.js", `./releases/${QUICK_RELEASE}/quick-class-support.js`],
    ["usage-signals.js", `./releases/${SIGNAL_RELEASE}/usage-signals.js`],
    ["shared-ranking.js", `./releases/${SHARED_RELEASE}/shared-ranking.js`],
    ["lesson-planner.js", `./releases/${PLANNER_RELEASE}/lesson-planner.js`],
  ];
  let updated = html.replace(/<span class="(?:topflag|app-release-flag)"[^>]*>[\s\S]*?<\/span>/gi, "<span class=\"app-release-flag\" style=\"font-size:clamp(10px, 2.8vw, 12px);font-weight:700;color:#115d54;border:1px solid #dce5df;border-radius:99px;padding:7px 12px;background:#fff\">アプリ v1.8.69 · 端末内保存</span>");
  let scripts = "";
  for (const [name, source] of scriptSources) {
    const tag = `<script src="${source}"></script>`;
    const expression = new RegExp(`<script\\b[^>]*src=["'][^"']*${name.replaceAll(".", "\\.")}(?:\\?[^"']*)?["'][^>]*>\\s*<\\/script>`, "gi");
    const replaced = updated.replace(expression, tag);
    if (replaced !== updated) updated = replaced;
    else scripts += tag;
  }
  updated = updated.replace(/<\/body>/i, `${scripts}</body>`);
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
