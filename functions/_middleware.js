const RELEASE = "1.8.40";
const FEATURE_RELEASE = "1.8.56";
const CONSULTATION_RELEASE = "1.8.56";
const PRACTICE_RELEASE = "1.8.57";
const PLANNER_RELEASE = "1.8.50";
const FOUNDATION_RELEASE = "1.8.56";
const WORKER_RELEASE = "1.8.56";
const DISPLAY_RELEASE = "1.8.58";
const QUICK_RELEASE = "1.8.58";
const SCRIPT_SOURCES = [
  `/releases/${FEATURE_RELEASE}/worksheet-enhancement.js`,
  "/releases/1.8.12/save-location.js",
  `/releases/${CONSULTATION_RELEASE}/consultation.js`,
  `/releases/${FEATURE_RELEASE}/udl-support.js`,
  `/releases/${FEATURE_RELEASE}/self-activity-units.js`,
  `/releases/${FEATURE_RELEASE}/worksheet-reading-support.js`,
  `/releases/${FEATURE_RELEASE}/illustrations.js`,
  `/releases/${FOUNDATION_RELEASE}/learning-foundation-cards.js`,
  `/releases/${PRACTICE_RELEASE}/practice-evidence.js`,
  "/releases/1.8.43/usage-signals.js",
  `/releases/${RELEASE}/shared-ranking.js`,
  `/releases/${PLANNER_RELEASE}/lesson-planner.js`,
  `/releases/${QUICK_RELEASE}/quick-class-support.js`,
];
const VERSIONED_WORKER_SCRIPT = `<script src="/releases/${WORKER_RELEASE}/update-service-worker.js"></script>`;
const SCRIPT_HTML = SCRIPT_SOURCES
  .map((source) => `<script src="${source}"></script>`)
  .join("");

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (context.request.method !== "GET" || !["/", "/index.html", "/latest/", "/latest/index.html"].includes(url.pathname)) {
    return context.next();
  }

  const response = await context.next();
  if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) {
    return response;
  }

  const removeOldEnhancements = {
    element(element) {
      element.remove();
    },
  };
  const rewritten = new HTMLRewriter()
    .on(".topflag", { element(element) { element.setAttribute("class", "app-release-flag"); element.setAttribute("style", "font-size:clamp(10px, 2.8vw, 12px);font-weight:700;color:#115d54;border:1px solid #dce5df;border-radius:99px;padding:7px 12px;background:#fff"); element.setInnerContent(`アプリ v${DISPLAY_RELEASE} · 端末内保存`); } })
    .on("head", { element(element) { element.append(VERSIONED_WORKER_SCRIPT, { html: true }); } })
    .on('script[src*="worksheet-enhancement.js"]', removeOldEnhancements)
    .on('script[src*="save-location.js"]', removeOldEnhancements)
    .on('script[src*="consultation.js"]', removeOldEnhancements)
    .on('script[src*="udl-support.js"]', removeOldEnhancements)
    .on('script[src*="self-activity-units.js"]', removeOldEnhancements)
    .on('script[src*="worksheet-reading-support.js"]', removeOldEnhancements)
    .on('script[src*="illustrations.js"]', removeOldEnhancements)
    .on('script[src*="learning-foundation-cards.js"]', removeOldEnhancements)
    .on('script[src*="practice-evidence.js"]', removeOldEnhancements)
    .on('script[src*="usage-signals.js"]', removeOldEnhancements)
    .on('script[src*="shared-ranking.js"]', removeOldEnhancements)
    .on('script[src*="lesson-planner.js"]', removeOldEnhancements)
    .on('script[src*="quick-class-support.js"]', removeOldEnhancements)
    .on("body", {
      element(element) {
        element.append(SCRIPT_HTML, { html: true });
      },
    })
    .transform(response);

  const headers = new Headers(rewritten.headers);
  headers.set("Cache-Control", "no-cache, no-store, must-revalidate");
  headers.delete("Content-Length");
  headers.delete("Content-Encoding");
  headers.delete("ETag");
  headers.delete("Content-MD5");
  return new Response(rewritten.body, {
    status: rewritten.status,
    statusText: rewritten.statusText,
    headers,
  });
}
