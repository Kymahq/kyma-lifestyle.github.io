export function hero(icon) {
  const outcomes = [
    ["file-pen-line", "signed applications"],
    ["hand-coins", "disbursed loans"],
    ["credit-card", "issued cards"],
    ["shield-check", "active policies"],
  ];
  return `<section class="hero" aria-labelledby="promise">
  <h1 id="promise">The AI front office <span>for BFSI</span></h1>
  <div class="optics" aria-hidden="true">
    <div class="prism">
      <div class="incident"><i></i></div>
      <div class="spectrum">
        <div class="dispersion"></div>
        <div class="emission warm"><i></i></div>
        <div class="emission"><i></i></div>
        <div class="emission cool"><i></i></div>
      </div>
      <img class="glass" src="/assets/brand/tetrapod.webp" width="860" height="860" alt="" fetchpriority="high">
      <div class="core"><i></i></div>
    </div>
  </div>
  <p class="conversion">
    <span>Kyma turns <strong>${icon("message-circle")}customer enquiries</strong> into</span>
    <span class="outcomes" aria-hidden="true">${outcomes.map(([glyph, label]) => `<strong>${icon(glyph)}${label}</strong>`).join("")}</span>
    <span class="outcome-description">signed applications, disbursed loans, issued cards and active policies.</span>
  </p>
  <button class="motion-control" type="button" hidden aria-label="Pause animation">${icon("pause")}${icon("play")}</button>
</section>`;
}
