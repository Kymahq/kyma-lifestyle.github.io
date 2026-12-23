(() => {
  const hero = document.querySelector(".hero");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const beam = hero.querySelector(".incident i");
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
    hero.classList.toggle("show-example", paused);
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
  beam.addEventListener("animationiteration", () => {
    if (!paused && !motion.matches) {
      show(1);
      syncPulse();
    }
  });

  // New captions and a change of layout can start CSS animations mid-cycle.
  function syncPulse() {
    const [pulse] = beam.getAnimations();
    if (!pulse) return;
    for (const element of hero.querySelectorAll(
      ".emission i, .pulse-example:not([hidden])",
    )) {
      for (const animation of element.getAnimations({ subtree: true })) {
        if (pulse.startTime === null) animation.currentTime = pulse.currentTime;
        else animation.startTime = pulse.startTime;
      }
    }
  }
  matchMedia("(min-width: 841px)").addEventListener("change", syncPulse);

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
