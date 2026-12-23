import { hero } from "./hero.js";
export const booking = "https://cal.com/kymavatsal/30min";
export const icon = (name) =>
  `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#${name}"/></svg>`;
export const logo =
  '<a class="logo" href="/" aria-label="Kyma home"><img width="102" height="32" src="/assets/brand/kyma-logo-light.svg" alt="Kyma"></a>';
export const book = `<a class="button primary" data-event="book_demo" href="${booking}" target="_blank" rel="noopener noreferrer">Book a demo ${icon("arrow-up-right")}</a>`;
const groups = {
  Products: [
    [
      "Interface",
      "/products/interface/",
      "workflow",
      "Build guided applications",
    ],
    [
      "Journey builder",
      "/products/journey-builder/",
      "git-fork",
      "Design, validate and test each step",
    ],
    [
      "Measure",
      "/products/measure/",
      "chart-no-axes-combined",
      "Understand drop-offs",
    ],
    ["Market", "/products/market/", "radar", "Explore AI discovery"],
    [
      "Agent interfaces",
      "/products/agent-interfaces/",
      "bot",
      "Preview delegated applications",
    ],
  ],
  Solutions: [
    [
      "Personal loans",
      "/solutions/personal-loans/",
      "landmark",
      "Guide borrowers through an application",
    ],
    [
      "Credit cards",
      "/solutions/credit-cards/",
      "credit-card",
      "Help customers choose a card",
    ],
    [
      "Health insurance",
      "/solutions/health-insurance/",
      "heart-pulse",
      "Explain coverage as people apply",
    ],
  ],
  Resources: [
    ["Guides", "/guides/", "book-open", "Practical notes for financial teams"],
    ["Campaign demo", "/#demo", "circle-play", "Watch a sales conversation"],
    ["Security", "/security/", "shield-check", "Trust and data handling"],
  ],
  Company: [
    ["About Kyma", "/about/", "users", "Meet the founding team"],
    ["Careers", "/careers/", "briefcase-business", "See open roles"],
    ["Contact", "mailto:vatsal@kymahq.com", "mail", "Get in touch"],
  ],
};
const nav = Object.entries(groups)
  .map(
    ([name, items]) => `<details class="menu">
  <summary>${name} ${icon("chevron-down")}</summary>
  <div>${items.map(([label, url, i, desc]) => `<a href="${url}">${icon(i)}<span>${label}<small>${desc}</small></span></a>`).join("")}</div>
</details>`,
  )
  .join("");
export const header = `<a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap bar">${logo}
<nav aria-label="Main" id="nav">${nav}</nav>
<div class="right">${book}<button id="toggle" aria-label="Toggle navigation" aria-controls="nav" aria-expanded="false">${icon("menu")}${icon("x")}</button></div>
</div></header>`;
export const cta = `<section id="contact" class="closing"><div class="wrap">
<h2>Where do applicants get stuck?</h2><p>Show us a step in your application. We’ll walk you through how Kyma can help customers finish it.</p>${book}</div></section>`;
export const footer = `<footer><div class="wrap">
<div class="links"><div>${logo}<p>AI for financial product sales.</p></div>
${Object.entries(groups)
  .map(
    ([name, items]) =>
      `<div><strong>${name}</strong>${items.map(([label, url]) => `<a href="${url}">${label}</a>`).join("")}</div>`,
  )
  .join("")}
</div><div class="legal"><span>© 2026 Kyma Intelligence Pvt. Ltd.</span>
<a href="/privacy-policy.html">Privacy</a><a href="/terms-of-service.html">Terms</a><a href="/data-deletion.html">Data deletion</a></div></div></footer>`;
export const demoLink = (label = "Try the demo", scenario = "") =>
  `<a class="button primary demo-link" href="/${scenario ? "?journey=" + scenario.replaceAll("&", "&amp;") : ""}#demo">${icon("play")}${label}</a>`;
function securityBadge(standard, level) {
  return `<svg class="security-badge" aria-hidden="true" viewBox="0 0 120 120" text-anchor="middle" fill="currentColor">
    <g stroke="currentColor" fill="none">
      <circle cx="60" cy="60" r="58" stroke-width="1.5"/>
      <circle cx="60" cy="60" r="52" opacity=".45" stroke-dasharray="1 3.084"/>
    </g>
    <path d="m60 18 10 4v6q0 7-10 12-10-5-10-12v-6Z" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <path d="m55.5 28 3 3 6-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="60" y="69" font-size="27" font-weight="650">${standard}</text>
    <text x="60" y="91" font-size="17" font-weight="500">${level}</text>
  </svg>`;
}

export function trust() {
  return `<a class="trust" href="/security/" aria-label="Security at Kyma, SOC 2 Type II and ISO/IEC 27001:2022">
  <div>
    ${securityBadge("SOC 2", "Type II")}
    <span><strong>SOC 2 Type II</strong>Independently audited</span>
  </div>
  <div>
    ${securityBadge("ISO", "27001")}
    <span><strong>ISO/IEC 27001</strong>Certified to the 2022 standard</span>
  </div>
</a>`;
}
export function guideList(articles) {
  return `<div class="reading">${articles.map((g) => `<a href="${g.url}"><h3>${g.title}</h3><p>${g.description}</p>${icon("arrow-up-right")}</a>`).join("")}</div>`;
}
export function home(guides, campaigns) {
  return `${hero(icon)}
<div class="wrap" id="demo" tabindex="-1">
${campaigns}
<section id="practice" hidden aria-label="Interactive demo using fictional data">
<div class="demo-title"><h2>Try a sample application</h2><p>Choose a reply to see how the journey changes.</p></div>
<div class="console"><div class="toolbar">
<div class="cases" role="group" aria-label="Demo product">
${[
  ["landmark", "Personal loan"],
  ["credit-card", "Credit card"],
  ["shield-check", "Insurance"],
]
  .map(
    ([i, s], k) =>
      `<button data-case="${k}" aria-pressed="${!k}">${icon(i)} ${s}</button>`,
  )
  .join("")}
</div>
<button id="reset" title="Restart demo" aria-label="Restart demo">${icon("rotate-ccw")}<span>Restart</span></button>
</div>
<div class="workspace">
<div class="chat">
<div class="chat-head"><div class="avatar"><img src="/assets/brand/kyma-mark-light.svg" alt="" width="22" height="22"></div>
<div><strong>Kyma Assistant</strong></div>
<button id="switch" title="Switch channel"></button></div>
<div id="log" role="log" aria-label="Demo conversation"></div>
<div id="responses" role="group" aria-label="Choose your reply"></div>
</div>
<div class="studio">
<div class="views" role="group" aria-label="Institution view">
${[
  ["workflow", "Journey"],
  ["chart-column", "Analytics"],
  ["sliders-horizontal", "Configure"],
]
  .map(
    ([i, s], k) =>
      `<button data-view="${k}" aria-pressed="${!k}">${icon(i)}${s}</button>`,
  )
  .join("")}
</div>
<div id="inspector"></div>
</div></div>
<noscript>Turn on JavaScript to try the simulated application.</noscript></div>
<p class="caption">This demo uses fictional data. No application is submitted.</p></section></div>
${trust()}
<section class="band wrap" id="products">
<h2>Kyma products</h2>
<div class="features">
${[
  [
    "interface",
    "Interface",
    "Guide applicants through each step, answer questions and send completed applications to your systems.",
  ],
  [
    "measure",
    "Measure",
    "See where applicants leave, what they ask and how completion rates differ across journeys.",
  ],
  [
    "market",
    "Market",
    "In development. Find the questions customers ask AI about financial products and decide what to answer first.",
  ],
]
  .map(
    ([id, name, description]) => `<a class="feature" href="/products/${id}/">
${illustration(id)}<h3>${name} ${icon("arrow-up-right")}</h3><p>${description}</p></a>`,
  )
  .join("")}
</div>
<div class="tools">
<div><h3><a href="/products/journey-builder/">Journey builder ${icon("arrow-right")}</a></h3>
<p>Test the questions and handoffs in your application before customers use it.</p></div>
<div><h3><a href="/products/agent-interfaces/">Agent interfaces ${icon("arrow-right")}</a></h3>
<p>On the roadmap. Let a customer authorise an AI agent to research or apply for a product on their behalf.</p></div>
</div>
</section>
<section id="guides" class="band wrap"><div class="row"><h2>Guides for financial teams</h2><a href="/guides/">All guides ${icon("arrow-right")}</a></div>${guideList(guides.slice(0, 3))}</section>`;
}
export const illustration = (id) =>
  `<img class="art" width="400" height="220" src="/assets/products/${id}.svg" alt="">`;
