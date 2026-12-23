(() => {
  const hero = document.querySelector(".hero");
  const beam = hero.querySelector(".incident i");
  const examples = [...hero.querySelectorAll(".pulse-example")];
  let index = 0;
  let offscreen = false;

  function update() {
    hero.classList.toggle("paused", document.hidden || offscreen);
  }

  // The beam only animates when motion is enabled.
  beam.addEventListener("animationiteration", () => {
    examples[index].hidden = true;
    index = (index + 1) % examples.length;
    examples[index].hidden = false;
    syncPulse();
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

  new IntersectionObserver(([entry]) => {
    offscreen = !entry.isIntersecting;
    update();
  }).observe(hero);
  document.addEventListener("visibilitychange", update);
  update();
  hero.classList.add("ready");
})();
