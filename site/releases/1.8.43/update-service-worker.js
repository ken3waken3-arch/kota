(() => {
  "use strict";
  if (!("serviceWorker" in navigator) || !location.protocol.startsWith("http")) return;

  const nativeRegister = navigator.serviceWorker.register.bind(navigator.serviceWorker);
  navigator.serviceWorker.register = (scriptURL, options = {}) => {
    try {
      const isLatest = location.pathname === "/latest/" || location.pathname === "/latest/index.html";
      const scope = new URL(isLatest ? "/latest/" : "/", location.origin).href;
      const workerURL = new URL(scriptURL, location.href);
      workerURL.searchParams.set("v", "1.8.43");
      return nativeRegister(workerURL.href, { ...options, scope }).then((registration) => {
        registration.update().catch(() => {});
        return registration;
      });
    } catch (_) {
      return nativeRegister(scriptURL, options);
    }
  };
})();
