// Draw a bundle of fine light rays through the centre of the Kyma mark.
(() => {
  const scene = document.querySelector(".prism");
  const canvas = scene.querySelector("canvas");
  const ctx = canvas.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const examples = scene.querySelectorAll(".example");
  const choices = scene.querySelector(".choices");
  const buttons = choices.querySelectorAll("button");
  const crystal = scene.querySelector(".crystal");
  let width,
    height,
    start,
    frame,
    selected = 0;
  let phase = 0,
    x = 0,
    y = 0,
    targetX = 0,
    targetY = 0;
  const palettes = [
    ["#ff9350", "#ffeecc", "#f9daf3", "#c6adff", "#f97666", "#ff943b"],
    ["#ffa763", "#ffc8af", "#e6e4ff", "#cebaff", "#98e0ea", "#b5dff9"],
    ["#d6ee91", "#f7f5ab", "#fff0e8", "#ffd485", "#fe9070", "#fc7795"],
  ];
  function render(now) {
    frame = 0;
    x += (targetX - x) * 0.105;
    y += (targetY - y) * 0.105;
    const progress = reduced.matches
      ? 1
      : Math.max(0, Math.min(1, (now - start) / 2000));
    const flare = Math.sin(Math.PI * progress);
    const half = width / 2,
      middle = height / 2;
    const amplitude = Math.min(height * 0.39, width * 0.157);
    const color = palettes[selected];
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.translate(half, middle);
    ctx.globalCompositeOperation = "lighter";
    const gradient = ctx.createLinearGradient(-half, 0, half, 0);
    color.forEach((c, i) => gradient.addColorStop(i / (color.length - 1), c));
    const shine = ctx.createLinearGradient(-half, 0, half, 0);
    shine.addColorStop(Math.max(0, progress - 0.18), "transparent");
    shine.addColorStop(progress, "white");
    shine.addColorStop(Math.min(1, progress + 0.11), "transparent");
    function glow(at, radius, hue, opacity) {
      const halo = ctx.createRadialGradient(at, 0, 0, at, 0, radius);
      halo.addColorStop(0, hue);
      halo.addColorStop(1, "transparent");
      ctx.globalAlpha = opacity;
      ctx.fillStyle = halo;
      ctx.fillRect(at - radius, -radius, radius * 2, radius * 2);
    }
    glow(0, amplitude * 1.4, color[2], 0.22 + flare * 0.26);
    glow(-half * 0.3, amplitude * 1.05, color[0], 0.1);
    glow(half * 0.3, amplitude * 1.05, color[4], 0.11);
    phase +=
      (selected * 0.83 - phase) *
      (reduced.matches || progress === 1 ? 1 : 0.09);
    const offset = phase + flare * 0.6 + x * 0.55;
    const rays = 44;
    for (let i = 0; i <= rays; i++) {
      const f = i / rays,
        z = 2 * f - 1;
      ctx.beginPath();
      for (let j = -80; j <= 80; j++) {
        const t = j / 80,
          u = Math.abs(t);
        const wave = Math.sin(t * 7.9 + offset + z * 1.55);
        const twist = Math.sin(t * 5.1 - offset + z * 2);
        const lift = y * Math.exp(-12 * (t - x) ** 2);
        const h =
          amplitude *
          (1 - Math.exp(-10 * u)) *
          (0.62 * wave + 0.26 * twist + lift + 0.11 * z);
        ctx.lineTo(half * t, h);
      }
      ctx.strokeStyle = gradient;
      const highlight = i % 11 === 0;
      ctx.lineWidth = highlight ? 1.35 : 0.75;
      ctx.globalAlpha = highlight ? 0.82 : 0.26;
      ctx.stroke();
      if (highlight) {
        ctx.globalAlpha = 0.045;
        ctx.lineWidth = 8;
        ctx.stroke();
      }
      if (highlight && progress < 1) {
        ctx.strokeStyle = shine;
        ctx.lineWidth = 2;
        ctx.globalAlpha = flare;
        ctx.stroke();
      }
    }
    ctx.restore();
    crystal.style.transform =
      "perspective(320px) rotateY(" +
      x * 22 +
      "deg) rotateX(" +
      -y * 28 +
      "deg) scale(" +
      (1 + flare * 0.12) +
      ")";
    if (progress < 1 || Math.abs(targetX - x) + Math.abs(targetY - y) > 0.002)
      schedule();
  }
  function schedule() {
    if (ctx && !frame) frame = requestAnimationFrame(render);
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    schedule();
  }
  function show(index) {
    selected = index;
    start = performance.now();
    examples.forEach((example, i) => {
      example.hidden = index !== i;
      example.classList.toggle("lit", index === i);
      buttons[i].setAttribute("aria-pressed", index === i);
    });
    schedule();
  }
  buttons.forEach((button, i) =>
    button.addEventListener("click", () => {
      show(i);
    }),
  );
  choices.hidden = false;
  if (ctx) {
    new ResizeObserver(resize).observe(canvas);
    scene.addEventListener("pointermove", (e) => {
      if (reduced.matches || e.pointerType === "touch") return;
      const bounds = canvas.getBoundingClientRect();
      targetX = ((e.clientX - bounds.left) / width) * 2 - 1;
      targetY = Math.min(
        0.28,
        ((e.clientY - bounds.top) / height - 0.5) * 0.56,
      );
      schedule();
    });
    function settle() {
      targetX = targetY = 0;
      if (reduced.matches) x = y = 0;
      schedule();
    }
    scene.addEventListener("pointerleave", settle);
    reduced.addEventListener("change", settle);
    resize();
  }
  show(0);
})();
