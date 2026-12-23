// The SVG and its first play work without JavaScript.
(() => {
  const hero = document.querySelector(".hero");
  const optics = hero.querySelector(".optics");
  const glass = optics.querySelector(".prism");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");

  function resetAngle() {
    glass.style.removeProperty("--angle");
  }
  function configure() {
    resetAngle();
    optics.disabled = motion.matches;
  }

  motion.addEventListener("change", configure);
  optics.addEventListener("click", () => {
    for (const animation of hero.getAnimations({ subtree: true })) {
      if (animation.animationName) animation.currentTime = 0;
    }
  });
  optics.addEventListener("pointermove", (event) => {
    if (motion.matches || event.pointerType === "touch") return;
    const bounds = optics.getBoundingClientRect();
    const angle = ((event.clientY - bounds.top) / bounds.height - 0.5) * 4;
    glass.style.setProperty("--angle", angle + "deg");
  });
  optics.addEventListener("pointerleave", resetAngle);
  configure();
})();
