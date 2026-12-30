// Each example pairs a request or a set of enquiries with three actions and a business outcome.
const examples = [
  {
    mobile: ["enquiries", "qualified leads"],
    incoming: ["messages-square", "Daily enquiries across channels"],
    results: [
      ["list-filter", "Enquiries sorted by need"],
      ["clipboard-check", "Eligibility checked"],
      ["list-checks", "Suitable offers shortlisted"],
    ],
    outcome: ["users-round", "qualified leads"],
  },
  {
    mobile: ["conversations", "completed applications"],
    incoming: ["plane-takeoff", "“Can I pay for my Japan trip in EMIs?”"],
    results: [
      ["hand-coins", "₹2 lakh loan disbursed"],
      ["credit-card", "Forex card issued"],
      ["calendar-days", "Prefers EMIs under ₹9,000"],
    ],
    outcome: ["hand-coins", "disbursed loans"],
  },
  {
    mobile: ["abandoned applications", "recovered sales"],
    incoming: ["files", "Unfinished applications"],
    results: [
      ["scan-search", "Missing details flagged"],
      ["clipboard-pen-line", "Forms filled for customers"],
      ["signature", "Signatures collected"],
    ],
    outcome: ["file-pen-line", "signed applications"],
  },
  {
    mobile: ["customer questions", "product insights"],
    incoming: ["credit-card", "“I fly twice a month. Which card fits?”"],
    results: [
      ["credit-card", "Travel credit card issued"],
      ["armchair", "Lounge access added"],
      ["plane", "Prefers miles to cashback"],
    ],
    outcome: ["credit-card", "issued cards"],
  },
  {
    mobile: ["first purchases", "repeat business"],
    incoming: ["heart-pulse", "Health insurance enquiries"],
    results: [
      ["users-round", "Cover needs assessed"],
      ["shield-plus", "Add-ons offered"],
      ["send", "Proposals submitted"],
    ],
    outcome: ["shield-check", "active policies"],
  },
];

function example({ incoming, results, outcome, mobile }, index, icon) {
  return `<div class="pulse-example"${index ? " hidden" : ""}>
    <p class="request">${icon(incoming[0])}<span>${incoming[1]}</span></p>
    <ul class="gains">
      ${results.map(([glyph, text]) => `<li>${icon(glyph)}${text}</li>`).join("")}
    </ul>
    <p class="conversion">
      <span>Kyma turns <strong>${icon("message-circle")}customer enquiries</strong> into</span>
      <strong>${icon(outcome[0])}${outcome[1]}</strong>
    </p>
    <p class="mobile-summary">Kyma turns ${mobile[0]} into <strong>${mobile[1]}</strong></p>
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
          <div class="dispersion"><div class="wavefront"></div></div>
        </div>
        <img class="glass" src="/assets/brand/tetrapod.webp" width="860" height="860" alt="" fetchpriority="high">
        <div class="core"><i></i></div>
      </div>
    </div>
    ${examples.map((item, i) => example(item, i, icon)).join("")}
  </div>
  <a class="hero-scroll" href="#demo">
    See how Kyma sells
    <svg aria-hidden="true" width="152" height="30" viewBox="0 0 152 30">
      <defs>
        <linearGradient id="scroll-light">
          <stop stop-color="#ffac72" stop-opacity="0"/>
          <stop offset=".35" stop-color="#ffca98"/>
          <stop offset=".5" stop-color="#fff"/>
          <stop offset=".58" stop-color="#99f4ff"/>
          <stop offset=".69" stop-color="#bf9cff"/>
          <stop offset="1" stop-color="#bf9cff" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <g fill="url(#scroll-light)">
        <path class="light-halo" d="M0 3 60 2 76 10 92 2 152 3 92 6 76 16 60 6Z"/>
        <path d="M0 3 60 2 76 10 92 2 152 3 92 4 76 13 60 4Z"/>
        <path class="light-echo" d="M57 3 76 12 95 3 76 15Z"/>
      </g>
    </svg>
  </a>
</section>`;
}
