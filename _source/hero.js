// Each example pairs a request or a set of enquiries with three actions and a business outcome.
const examples = [
  {
    incoming: ["messages-square", "Daily enquiries across channels"],
    results: [
      ["list-filter", "Enquiries sorted by need"],
      ["clipboard-check", "Eligibility checked"],
      ["list-checks", "Suitable offers shortlisted"],
    ],
    outcome: ["users-round", "qualified leads"],
  },
  {
    incoming: ["plane-takeoff", "“Can I pay for my Japan trip in EMIs?”"],
    results: [
      ["hand-coins", "₹2 lakh loan disbursed"],
      ["credit-card", "Forex card issued"],
      ["calendar-days", "Prefers EMIs under ₹9,000"],
    ],
    outcome: ["hand-coins", "disbursed loans"],
  },
  {
    incoming: ["files", "Unfinished applications"],
    results: [
      ["scan-search", "Missing details flagged"],
      ["clipboard-pen-line", "Forms filled for customers"],
      ["signature", "Signatures collected"],
    ],
    outcome: ["file-pen-line", "signed applications"],
  },
  {
    incoming: ["credit-card", "“I fly twice a month. Which card fits?”"],
    results: [
      ["credit-card", "Travel credit card issued"],
      ["armchair", "Lounge access added"],
      ["plane", "Prefers miles to cashback"],
    ],
    outcome: ["credit-card", "issued cards"],
  },
  {
    incoming: ["heart-pulse", "Health insurance enquiries"],
    results: [
      ["users-round", "Cover needs assessed"],
      ["shield-plus", "Add-ons offered"],
      ["send", "Proposals submitted"],
    ],
    outcome: ["shield-check", "active policies"],
  },
];

function example({ incoming, results, outcome }, index, icon) {
  return `<div class="pulse-example" role="group" aria-label="${incoming[1]} example"${index ? " hidden" : ""}>
    <p class="request">${icon(incoming[0])}<span>${incoming[1]}</span></p>
    <ul class="gains">
      ${results.map(([glyph, text]) => `<li>${icon(glyph)}${text}</li>`).join("")}
    </ul>
    <p class="conversion">
      <span>Kyma turns <strong>${icon("message-circle")}customer enquiries</strong> into</span>
      <strong>${icon(outcome[0])}${outcome[1]}</strong>
    </p>
  </div>`;
}

export function hero(icon) {
  return `<section class="hero" aria-labelledby="promise">
  <h1 id="promise">The AI front office <span>for BFSI</span></h1>
  <div class="pulse-stage">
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
    ${examples.map((item, i) => example(item, i, icon)).join("")}
  </div>
  <div class="example-controls">
    <button type="button" hidden aria-label="Previous example">${icon("chevron-left")}</button>
    <span>Example 1 of ${examples.length}</span>
    <button type="button" hidden aria-label="Next example">${icon("chevron-right")}</button>
    <button class="motion-control" type="button" hidden aria-label="Pause animation">${icon("pause")}${icon("play")}</button>
  </div>
</section>`;
}
