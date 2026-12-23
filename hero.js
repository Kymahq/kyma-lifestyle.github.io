// The two views share an optical scene. Only the emphasis and copy change.
(() => {
  const hero = document.querySelector(".hero");
  const stage = hero.querySelector(".light");
  const mark = hero.querySelector(".tetrapod");
  const replay = hero.querySelector(".replay");
  const story = new URLSearchParams(location.search).get("hero") === "a";
  hero.classList.toggle("story", story);
  const [still, fx] = [...stage.querySelectorAll("canvas")].map((canvas) =>
    canvas.getContext("2d"),
  );
  if (!still || !fx) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const colors = [
    "#ff6654",
    "#ff8e46",
    "#ffce63",
    "#f9fd96",
    "#62edb1",
    "#68dfff",
    "#76a4ff",
    "#b08cff",
    "#f47bfc",
  ];
  let w,
    h,
    scale,
    frame,
    start = 0,
    tilt = 0,
    target = 0;
  const duration = 4800;
  function line(c, x, y, x2, y2, ink, size, opacity) {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x2, y2);
    c.lineWidth = size;
    c.strokeStyle = ink;
    c.globalAlpha = opacity;
    c.stroke();
  }
  function spot(c, x, y, r, color, amount) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    c.fillStyle = g;
    c.globalAlpha = amount;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // A ray is horizontal through the glass before separating into three families.
  function ray(side, branch, t) {
    const slope = side === 1 ? 0.436 : 0.422;
    return [side * t * w * 0.5, branch * t * slope * h];
  }
  function intensity(branch) {
    return story && Math.abs(branch) > 0.3 ? 0.55 : 1;
  }
  function compose() {
    let seed = 827;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const c = still;
    c.clearRect(-w / 2, -h / 2, w, h);
    spot(c, 0, 0, scale * 0.74, "#d4dcff", 0.16);
    for (const side of [-1, 1]) {
      const hue = (val) =>
        side < 0
          ? "#e0e5fa"
          : colors[
              Math.max(
                0,
                Math.min(
                  colors.length - 1,
                  Math.floor(((val + 1.22) * colors.length) / 2.44),
                ),
              )
            ];
      // Fine dispersion between the three bright bands.
      for (let i = 0; i < 400; i++) {
        const b = random() * 2.42 - 1.21;
        line(
          c,
          0,
          0,
          ...ray(side, b, 1.15),
          hue(b),
          0.25 + random() * 1.6,
          random() ** 3 * (side < 0 ? 0.07 : 0.17) * intensity(b),
        );
      }
      for (const b of [-1, 0, 1]) {
        const power = intensity(b);
        for (let j = 0; j < 110; j++) {
          const k = b + (random() - 0.5) * (side > 0 ? 0.3 : 0.18);
          const alpha = power * random() ** 2;
          const ink = side < 0 ? "#dae1ff" : hue(b + (k - b) * 2.4);
          line(
            c,
            0,
            (random() - 0.5) * scale * 0.053,
            ...ray(side, k, 1.12),
            ink,
            random() * 0.98 + 0.24,
            alpha * 0.43,
          );
        }
        for (const [size, alpha] of [
          [0.13, 0.018],
          [0.063, 0.042],
          [0.027, 0.085],
          [0.009, 0.21],
          [0.003, 0.84],
        ]) {
          line(
            c,
            0,
            0,
            ...ray(side, b, 1.12),
            hue(b),
            scale * size,
            power * alpha,
          );
        }
        for (let j = 0; j < 90; j++) {
          const t = random();
          const [x, y] = ray(side, b + (random() - 0.5) * 0.6, t);
          const len = random() ** 5 * w * 0.023;
          line(
            c,
            x,
            y,
            x + side * (len + 0.8),
            y + (b * len * h) / w,
            hue(b),
            random() * 1.4 + 0.4,
            power * random() * 0.58,
          );
        }
      }
    }
  }
  function paint(now) {
    frame = 0;
    const p = reduced.matches
      ? 1
      : Math.max(0, Math.min(1, (now - start) / duration));
    tilt += (target - tilt) * 0.1;
    fx.clearRect(-w / 2, -h / 2, w, h);
    const flare = Math.exp(-(((p - 0.49) * 8) ** 2));
    mark.style.setProperty("--glint", 1 + flare * 0.48);
    const a = -0.34 * scale,
      b = 0.27 * scale;
    // High lights at the entry and exit facets, with a sliver visible inside.
    spot(fx, a, 0, scale * 0.12, "#e0ecff", 0.7 + flare * 0.25);
    spot(fx, b, 0, scale * 0.1, "#ffeac4", 0.62 + flare * 0.36);
    for (const [width, alpha] of [
      [0.056, 0.04],
      [0.019, 0.12],
      [0.0025, 0.86],
    ]) {
      line(fx, a, 0, 0, tilt * scale * 0.04, "#f2f7ff", scale * width, alpha);
      line(fx, 0, tilt * scale * 0.04, b, 0, "#ffe4cc", scale * width, alpha);
    }
    spot(fx, 0, 0, scale * 0.5, "#ffe2b3", 0.22 * flare);
    if (p < 1) {
      for (const side of [-1, 1]) {
        for (const branch of [-1, 0, 1]) {
          const f = side < 0 ? 1 - p * 2.2 : p * 2.75 - 1.29;
          const t = f - branch * 0.065;
          // Shorter pulses follow the selected request, or travel in parallel across products.
          if (!story || branch === 0) {
            for (let i = 1; i <= 6; i++) {
              const pos = t - side * i * 0.054;
              if (pos < 0.08 || pos > 1) continue;
              const band = branch + Math.sin(i * 12.2 + branch) * 0.08;
              const [u, v] = ray(side, band, pos);
              const glow = (1 - i / 8) * Math.min(1, (pos - 0.08) * 10);
              line(
                fx,
                u,
                v,
                ...ray(side, band, pos - side * 0.032),
                "#fff",
                1,
                glow * 0.62,
              );
              spot(fx, u, v, scale * 0.02, "#fff2e4", glow);
            }
          }
          if (t < 0.08 || t > 1.1) continue;
          const [x, y] = ray(side, branch, t);
          const [xt, yt] = ray(side, branch, t - side * 0.24);
          const beam = fx.createLinearGradient(xt, yt, x, y);
          beam.addColorStop(0, "transparent");
          beam.addColorStop(1, "white");
          const power =
            intensity(branch) * Math.min(1, Math.max(0, (t - 0.08) * 10));
          line(fx, xt, yt, x, y, beam, 1.8, power);
          spot(fx, x, y, scale * 0.042, "#fff3dd", power * 0.9);
          spot(fx, x, y, scale * 0.013, "#ffffff", power);
        }
      }
    }
    stage.style.setProperty("--angle", tilt * 5 + "deg");
    if (p < 1 || Math.abs(target - tilt) > 0.001) schedule();
    if (p === 1) hero.classList.remove("running");
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function resize() {
    const ratio = Math.min(2, devicePixelRatio);
    w = stage.clientWidth;
    h = stage.clientHeight;
    scale = mark.clientWidth;
    if (!w || !h) return;
    for (const c of [still, fx]) {
      c.canvas.width = w * ratio;
      c.canvas.height = h * ratio;
      c.setTransform(ratio, 0, 0, ratio, (w * ratio) / 2, (h * ratio) / 2);
      c.globalCompositeOperation = "lighter";
    }
    compose();
    schedule();
  }
  function play() {
    start = performance.now();
    hero.classList.remove("running");
    if (!reduced.matches) {
      void hero.offsetWidth;
      hero.classList.add("running");
    }
    schedule();
  }
  function preference() {
    replay.hidden = reduced.matches;
    target = tilt = 0;
    play();
  }
  hero.addEventListener("pointermove", (e) => {
    if (reduced.matches || e.pointerType === "touch") return;
    target = ((e.clientX - stage.getBoundingClientRect().left) * 2) / w - 1;
    schedule();
  });
  hero.addEventListener("pointerleave", () => {
    target = 0;
    schedule();
  });
  reduced.addEventListener("change", preference);
  replay.addEventListener("click", play);
  new ResizeObserver(resize).observe(stage);
  resize();
  preference();
})();
