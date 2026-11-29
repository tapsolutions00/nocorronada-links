(() => {
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!finePointer.matches || reducedMotion.matches) return;

  const links = document.querySelectorAll(".link");
  links.forEach((link) => {
    link.addEventListener("pointermove", (event) => {
      const rect = link.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      link.style.setProperty("--mx", `${x.toFixed(1)}%`);
      link.style.setProperty("--my", `${y.toFixed(1)}%`);
    });

    link.addEventListener("pointerleave", () => {
      link.style.removeProperty("--mx");
      link.style.removeProperty("--my");
    });
  });
})();

