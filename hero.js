(() => {
  const hero = document.querySelector(".hero");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const examples = [...hero.querySelectorAll(".pulse-example")];
  const [previous, next, control] = hero.querySelectorAll(
    ".example-controls button",
  );
  const counter = hero.querySelector(".example-controls span");
  let index = 0;
  let paused = false;
  let offscreen = false;

  function update() {
    control.hidden = motion.matches;
    control.setAttribute(
      "aria-label",
      paused ? "Resume animation" : "Pause animation",
    );
    hero.classList.toggle("paused", paused || document.hidden || offscreen);
    counter.setAttribute(
      "aria-live",
      paused || motion.matches ? "polite" : "off",
    );
  }

  // One example owns the incoming requests, all three results and the closing line.
  function show(step) {
    examples[index].hidden = true;
    index = (index + step + examples.length) % examples.length;
    examples[index].hidden = false;
    counter.textContent = `Example ${index + 1} of ${examples.length}`;
  }

  // Follow the actual light animation so pausing or leaving the page never
  // lets a separate carousel timer drift away from the pulse.
  hero
    .querySelector(".incident i")
    .addEventListener("animationiteration", () => {
      if (!paused && !motion.matches) show(1);
    });

  function browse(step) {
    paused = true;
    update();
    show(step);
    for (const animation of hero.getAnimations({ subtree: true })) {
      animation.currentTime = 0;
    }
  }

  previous.hidden = next.hidden = false;
  previous.addEventListener("click", () => browse(-1));
  next.addEventListener("click", () => browse(1));
  control.addEventListener("click", () => {
    paused = !paused;
    update();
  });
  new IntersectionObserver(([entry]) => {
    offscreen = !entry.isIntersecting;
    update();
  }).observe(hero);
  document.addEventListener("visibilitychange", update);
  motion.addEventListener("change", update);
  update();
  hero.classList.add("ready");
})();
