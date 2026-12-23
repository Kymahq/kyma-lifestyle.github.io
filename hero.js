(() => {
  const hero = document.querySelector(".hero");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const control = hero.querySelector(".motion-control");
  let paused = false;
  let offscreen = false;

  function update() {
    control.hidden = motion.matches;
    control.setAttribute(
      "aria-label",
      paused ? "Resume animation" : "Pause animation",
    );
    hero.classList.toggle("paused", paused || document.hidden || offscreen);
  }

  new IntersectionObserver(([entry]) => {
    offscreen = !entry.isIntersecting;
    update();
  }).observe(hero);

  control.addEventListener("click", () => {
    paused = !paused;
    update();
  });
  document.addEventListener("visibilitychange", update);
  motion.addEventListener("change", update);
  update();
  hero.classList.add("ready");
})();
