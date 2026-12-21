export const booking = "https://cal.com/kymavatsal/30min";
export const icon = (name) =>
  `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#${name}"/></svg>`;
export const logo =
  '<a class="logo" href="/" aria-label="Kyma home"><img width="102" height="32" src="/assets/brand/kyma-logo-light.svg" alt="Kyma"></a>';
export const book = `<a class="button primary" data-event="book_demo" href="${booking}" target="_blank" rel="noopener noreferrer">Book a demo</a>`;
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
    ["Interactive demo", "/#demo", "circle-play", "Try a sample application"],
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
<h2>Bring a journey <em>to life.</em></h2><p>Walk us through your application process. We’ll show you where Kyma can help.</p>${book}</div></section>`;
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
  `<a class="button primary" href="/${scenario ? "?journey=" + scenario.replaceAll("&", "&amp;") : ""}#demo">${icon("play")}${label}</a>`;
export function trust() {
  return `<a class="trust" href="/security/"><span>Built for financial institutions</span><b>${icon("shield-check")}ISO 27001 certified</b><b>${icon("badge-check")}SOC 2</b></a>`;
}
export function guideList(articles) {
  return `<div class="reading">${articles.map((g) => `<a href="${g.url}"><span class="eyebrow">${g.topic}</span><h3>${g.title}</h3><p>${g.description}</p><strong>Read guide</strong></a>`).join("")}</div>`;
}
export function home(guides) {
  return `<div class="hero"><div class="stage"><div class="intro wrap">
<div class="pitch">
<h1>The AI front office for<br><em>financial product sales</em></h1>
<p>Kyma helps banks, NBFCs and insurers guide customers from their first question to a completed application across web and WhatsApp.</p>
<div class="actions">${demoLink("Try interactive demo")}<a class="button secondary" href="#products">Explore products</a></div>
</div>
<div class="phone" aria-hidden="true">
  <img class="figure" src="/assets/brand/hero-mask-figure.webp" width="736" height="1180" fetchpriority="high" alt="">
  <img class="mark" src="/assets/brand/kyma-mark-light.svg" alt="">
  <span class="question">Can I apply for a personal loan here?</span>
  <span class="answer">Yes. How much would you like to borrow?</span>
</div>
</div></div>
<section id="demo" aria-label="Interactive demo using fictional data" tabindex="-1">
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
<div><strong>Kyma Assistant</strong><small>Interactive demo</small></div>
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
<p class="caption">Simulated journeys with fictional data. No real application is submitted.</p></section></div>
${trust()}
<section class="band wrap" id="products">
<span class="eyebrow">The Kyma platform</span>
<h2>From discovery to <em>application.</em></h2>
<div class="features">
${[
  [
    "workflow",
    "Interface",
    "Help customers apply",
    "Build journeys that explain the next step, check answers and connect to your existing systems. Guide applicants on the web or through text and voice on WhatsApp.",
    "Explore Interface",
  ],
  [
    "chart-no-axes-combined",
    "Measure",
    "See where customers get stuck",
    "Find the step where applicants leave, review the questions they ask and compare completion across journeys.",
    "Explore Measure",
  ],
  [
    "radar",
    "Market",
    "Plan for AI search",
    "In development. Discover which questions about financial products matter to your audience in India and where to focus your content.",
    "Preview Market",
  ],
]
  .map(
    ([i, s, h, p, l]) =>
      `<a class="feature" href="/products/${s.toLowerCase()}/"><span>${icon(i)}${s}</span><h3>${h}</h3><p>${p}</p><strong>${l}</strong></a>`,
  )
  .join("")}
</div></section>
<section class="future"><div class="wrap split"><div><span class="eyebrow">On the roadmap</span>
<h2>When your customer <em>sends an agent.</em></h2>
<p>What happens when someone asks a personal AI agent to apply for a loan? We’re designing a way for institutions to check the agent’s authority and keep the customer in control.</p>
<a href="/products/agent-interfaces/" class="button secondary">Explore agent interfaces</a></div>
<div class="delegation"><div>${icon("user-round")}Customer<span>Compare options for me</span></div>
<div>${icon("bot")}Personal agent<span>Requests product terms</span></div>
<div>${icon("shield-check")}Financial institution<span>Checks permission</span></div></div></div></section>
<section id="guides" class="band wrap"><span class="eyebrow">Resources</span><div class="row"><h2>Guides for <em>financial teams.</em></h2><a href="/guides/">All guides</a></div>${guideList(guides.slice(0, 3))}</section>`;
}
