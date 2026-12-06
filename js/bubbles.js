(() => {
  const container = document.querySelector(".bg-bubbles");
  if (!container) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Curated set of 8 spheres matching the navy -> azure -> ice-white gradient.
  // Softly blurred and semi-transparent in constant motion behind the content.
  const specs = [
    {
      variant: "navy",
      size: "clamp(125px, 19vw, 220px)",
      x: 17,
      y: 16,
      ax: 8,
      ay: 7,
      fx: 0.00012,
      fy: 0.00015,
      phase: 0.3,
      blur: 10,
      opacity: 0.6
    },
    {
      variant: "azure",
      size: "clamp(150px, 23vw, 265px)",
      x: 82,
      y: 22,
      ax: 9,
      ay: 7,
      fx: 0.0001,
      fy: 0.00013,
      phase: 1.7,
      blur: 13,
      opacity: 0.64
    },
    {
      variant: "azure",
      size: "clamp(110px, 16vw, 190px)",
      x: 56,
      y: 44,
      ax: 11,
      ay: 8,
      fx: 0.00014,
      fy: 0.0001,
      phase: 2.9,
      blur: 11,
      opacity: 0.58
    },
    {
      variant: "ice",
      size: "clamp(95px, 14vw, 168px)",
      x: 34,
      y: 62,
      ax: 12,
      ay: 8,
      fx: 0.00015,
      fy: 0.00012,
      phase: 4.1,
      blur: 7,
      opacity: 0.74
    },
    {
      variant: "ice",
      size: "clamp(135px, 21vw, 245px)",
      x: 12,
      y: 78,
      ax: 9,
      ay: 9,
      fx: 0.00009,
      fy: 0.00012,
      phase: 5.0,
      blur: 12,
      opacity: 0.68
    },
    {
      variant: "ice",
      size: "clamp(120px, 18vw, 205px)",
      x: 78,
      y: 72,
      ax: 10,
      ay: 8,
      fx: 0.00012,
      fy: 0.00014,
      phase: 0.9,
      blur: 8,
      opacity: 0.72
    },
    {
      variant: "navy",
      size: "clamp(85px, 12vw, 145px)",
      x: 72,
      y: 48,
      ax: 10,
      ay: 9,
      fx: 0.00016,
      fy: 0.00011,
      phase: 3.6,
      blur: 11,
      opacity: 0.56
    },
    {
      variant: "azure",
      size: "clamp(90px, 13vw, 155px)",
      x: 44,
      y: 86,
      ax: 11,
      ay: 6,
      fx: 0.00013,
      fy: 0.00015,
      phase: 2.2,
      blur: 10,
      opacity: 0.66
    }
  ];

  const MARK_SRC = "assets/logo-mark.png";

  const bubbles = specs.map((spec, index) => {
    const el = document.createElement("span");
    el.className = `bubble bubble--${spec.variant}`;
    el.style.width = spec.size;
    el.style.height = spec.size;
    el.style.setProperty("--orb-opacity", String(spec.opacity));
    el.style.setProperty("--orb-blur", `${spec.blur}px`);
    el.style.setProperty("--mark-rot", `${((index % 2 === 0 ? 1 : -1) * (3 + index)).toFixed(1)}deg`);

    const orb = document.createElement("span");
    orb.className = "bubble__orb";

    const mark = document.createElement("img");
    mark.className = "bubble__mark";
    mark.src = MARK_SRC;
    mark.alt = "";
    mark.setAttribute("aria-hidden", "true");
    mark.decoding = "async";

    el.appendChild(orb);
    el.appendChild(mark);
    container.appendChild(el);
    return { el, spec };
  });

  function renderFrame(elapsed) {
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    for (let i = 0; i < bubbles.length; i += 1) {
      const { el, spec } = bubbles[i];
      const dx = Math.sin(elapsed * spec.fx + spec.phase) * spec.ax
        + Math.cos(elapsed * spec.fx * 0.63 + spec.phase * 1.4) * (spec.ax * 0.45);
      const dy = Math.cos(elapsed * spec.fy + spec.phase * 0.8) * spec.ay
        + Math.sin(elapsed * spec.fy * 0.58 + spec.phase * 1.9) * (spec.ay * 0.4);
      const scale = 1 + Math.sin(elapsed * 0.00022 + spec.phase) * 0.045;
      const tilt = Math.sin(elapsed * 0.00018 + spec.phase) * 5;

      const px = ((spec.x + dx) / 100) * vw;
      const py = ((spec.y + dy) / 100) * vh;

      el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)}) rotate(${tilt.toFixed(2)}deg)`;
    }
  }

  let rafId = null;
  let startTime = null;

  function step(timestamp) {
    if (startTime === null) startTime = timestamp;
    renderFrame(timestamp - startTime);
    rafId = window.requestAnimationFrame(step);
  }

  function start() {
    renderFrame(0);
    container.classList.add("is-ready");
    if (reducedMotion.matches || document.hidden || rafId !== null) return;
    rafId = window.requestAnimationFrame(step);
  }

  function stop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
    } else {
      start();
    }
  });

  if (typeof reducedMotion.addEventListener === "function") {
    reducedMotion.addEventListener("change", () => {
      if (reducedMotion.matches) {
        stop();
        renderFrame(0);
      } else {
        start();
      }
    });
  }

  window.addEventListener("resize", () => {
    if (reducedMotion.matches) renderFrame(0);
  }, { passive: true });

  start();
})();

