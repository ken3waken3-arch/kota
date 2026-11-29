const RELEASE = "1.8.10";
const CACHE_NAME = "jiritsu-navi-github-v27";
const APP_ENTRY = new URL("./index.html", self.location.href);
const RELEASE_DIR = `./releases/${RELEASE}/`;
const APP_PATCH = new URL(`${RELEASE_DIR}worksheet-enhancement.js`, self.location.href);
const APP_LOCATION = new URL(`${RELEASE_DIR}save-location.js`, self.location.href);
const APP_CONSULT = new URL(`${RELEASE_DIR}consultation.js`, self.location.href);
const APP_SHELL = [APP_ENTRY, new URL(`./manifest.webmanifest?v=${RELEASE}`, self.location.href), new URL(`./icon.svg?v=${RELEASE}`, self.location.href), APP_PATCH, APP_LOCATION, APP_CONSULT];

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
  let scripts = "";
  if (!html.includes("worksheet-enhancement.js")) scripts += `<script src="${RELEASE_DIR}worksheet-enhancement.js"></script>`;
  if (!html.includes("save-location.js")) scripts += `<script src="${RELEASE_DIR}save-location.js"></script>`;
  if (!html.includes("consultation.js")) scripts += `<script src="${RELEASE_DIR}consultation.js"></script>`;
  if (!scripts) return new Response(html, { status: response.status, statusText: response.statusText, headers: response.headers });
  const updated = html.replace(/<\/body>/i, `${scripts}</body>`);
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
