const examples = [
  {
    name: "Personal loan",
    icon: "landmark",
    question:
      "I earn ₹80,000 but get ₹68,000 after tax. Which amount do I enter?",
    field: "Monthly take-home pay",
    value: "₹68,000",
    answer: "Use the amount after deductions.",
  },
  {
    name: "Credit card",
    icon: "credit-card",
    question: "I spend ₹6,000 a week on my card. What’s that per month?",
    field: "Average monthly spend",
    value: "₹26,000",
    answer: "₹6,000 × 52 weeks ÷ 12 months.",
  },
  {
    name: "Health insurance",
    icon: "heart-pulse",
    question: "I need cover for me, my partner and our daughter. Who do I add?",
    field: "Family members to cover",
    value: "2 adults, 1 child",
    answer: "Include yourself in the count.",
  },
];

export function hero(icon, demoLink, trust) {
  return `<section class="hero" aria-labelledby="promise">
  <div class="pitch wrap">
    <h1 id="promise">Make financial products <span>easier to buy</span></h1>
    <p>Kyma’s AI helps banks, NBFCs and insurers answer questions and guide customers through applications on the web and WhatsApp.</p>
    <div class="actions">${demoLink("See Kyma in action")}<a class="button secondary" href="#products">Explore products ${icon("arrow-down")}</a></div>
  </div>
  <div class="prism">
    <canvas aria-hidden="true"></canvas>
    <div class="exchange" aria-live="polite" aria-atomic="true">
      <img class="crystal" src="/assets/brand/kyma-mark-light.svg" alt="" width="100" height="100">
      ${examples
        .map(
          (
            { question, field, value, answer },
            i,
          ) => `<div class="example" ${i ? "hidden" : ""}>
        <div class="ask">${icon("message-circle")}<span>${question}</span></div>
        <div class="result"><span>${field}</span><strong>${value} ${icon("circle-check")}</strong><span>${answer}</span></div>
      </div>`,
        )
        .join("")}
    </div>
    <div class="choices" role="group" aria-label="Show an example" hidden>
      ${examples.map(({ name, icon: glyph }, i) => `<button aria-pressed="${i === 0}">${icon(glyph)}${name}</button>`).join("")}
    </div>
  </div>
  ${trust()}
</section>`;
}
