(() => {
  const brand = document.querySelector(".brand");
  const baseLogo = brand ? brand.querySelector(".logo") : null;
  if (!brand || !baseLogo) return;

  const NORMAL_INTERVAL_MS = 3000;
  const GLITCH_DURATION_MS = 500;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  baseLogo.classList.add("logo-base");

  function createGlitchLayer(className) {
    const layer = document.createElement("img");
    layer.className = `logo logo-glitch-layer ${className}`;
    layer.src = baseLogo.src;
    layer.alt = "";
    layer.setAttribute("aria-hidden", "true");
    if (baseLogo.width) layer.width = baseLogo.width;
    if (baseLogo.height) layer.height = baseLogo.height;
    return layer;
  }

  brand.appendChild(createGlitchLayer("logo-glitch-top"));
  brand.appendChild(createGlitchLayer("logo-glitch-bottom"));

  let cycleTimer = null;
  let endTimer = null;

  function clearTimers() {
    if (cycleTimer !== null) {
      window.clearTimeout(cycleTimer);
      cycleTimer = null;
    }
    if (endTimer !== null) {
      window.clearTimeout(endTimer);
      endTimer = null;
    }
    brand.classList.remove("is-glitching");
  }

  function scheduleNext() {
    if (reducedMotion.matches || document.hidden) return;
    cycleTimer = window.setTimeout(() => {
      brand.classList.add("is-glitching");
      endTimer = window.setTimeout(() => {
        brand.classList.remove("is-glitching");
        scheduleNext();
      }, GLITCH_DURATION_MS);
    }, NORMAL_INTERVAL_MS);
  }

  document.addEventListener("visibilitychange", () => {
    clearTimers();
    if (!document.hidden && !reducedMotion.matches) {
      scheduleNext();
    }
  });

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", () => {
      clearTimers();
      if (!reducedMotion.matches && !document.hidden) {
        scheduleNext();
      }
    });
  }

  scheduleNext();
})();

