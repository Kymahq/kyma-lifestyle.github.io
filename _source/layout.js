import {
  productGroups,
  solutions,
  industries,
  journeys,
  select,
} from "./catalogue.js";
import { lens, application } from "./optics.js";
import { hero } from "./hero.js";
export const booking = "https://cal.com/kymavatsal/30min";
export const icon = (name) =>
  `<svg class="icon" aria-hidden="true"><use href="/assets/icons.svg#${name}"/></svg>`;
export const logo =
  '<a class="logo" href="/" aria-label="Kyma home"><img width="102" height="32" src="/assets/brand/kyma-logo-light.svg" alt="Kyma"></a>';
export const book = `<a class="button primary" data-event="book_demo" href="${booking}" target="_blank" rel="noopener noreferrer">Book a demo ${icon("arrow-up-right")}</a>`;
const groups = {
  Products: [
    ["All products", "/products/"],
    ...productGroups.map(({ name }) => [
      name,
      "/products/#" + name.toLowerCase(),
    ]),
  ],
  Solutions: [
    ["All solutions", "/solutions/"],
    ...solutions.map((s) => [s.name, s.url]),
  ],
  Industries: [
    ["All industries", "/industries/"],
    ["Financial products", "/journeys/"],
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
export const arrow = (label, url) =>
  `<a class="forward" href="${url}">${label} ${icon("arrow-right")}</a>`;
export const listLinks = (items) =>
  items.map((item) => `<a href="${item.url}">${item.name}</a>`).join("");
const columns = {
  Products: productGroups,
  Industries: [
    { name: "By institution", items: industries.slice(0, 4) },
    { name: "", items: industries.slice(4) },
    {
      name: "By financial product",
      items: select(journeys, [
        "personal-loans",
        "credit-cards",
        "health-insurance",
        "corporate-bonds",
      ]),
    },
  ],
};
function dropdown(name, items) {
  if (columns[name])
    return `<div class="directory"><div class="columns">${columns[name].map(({ name, items }) => `<div><span>${name}</span>${listLinks(items)}</div>`).join("")}</div>
    <div class="directory-end">${arrow(...items[0])}${name === "Industries" ? arrow("All financial products", "/journeys/") : ""}</div></div>`;
  if (name === "Solutions")
    return `<div>${solutions.map((s) => `<a href="${s.url}"><span>${s.name}<small>${s.slug === "acquisition" ? "Find demand · In development" : "Complete applications · Live"}</small></span></a>`).join("")}${arrow(...items[0])}</div>`;
  return `<div>${items.map(([label, url, i, desc]) => `<a href="${url}">${icon(i)}<span>${label}<small>${desc}</small></span></a>`).join("")}</div>`;
}
const nav = Object.entries(groups)
  .map(
    ([
      name,
      items,
    ]) => `<details class="menu${columns[name] ? " wide" : ""}" name="navigation">
  <summary>${name} ${icon("chevron-down")}</summary>
  ${dropdown(name, items)}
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
${story()}
${industryPicker()}
<section id="guides" class="band wrap"><div class="row"><h2>Guides for financial teams</h2><a href="/guides/">All guides ${icon("arrow-right")}</a></div>${guideList(guides.slice(0, 3))}</section>`;
}
export const illustration = (id) =>
  `<img class="art" width="400" height="220" src="/assets/products/${id}.svg" alt="">`;

function story() {
  return `<section class="wrap band story" id="products">
  <h2>From a question to an application</h2>
  <div class="chapter">
    <div>
      <h3>Acquisition</h3><span class="availability">In development</span>
      <p>Find the questions customers ask AI before they reach your website.</p>
      <p>What if your home loan page only mentions payslips? <a href="/products/demand-explorer/">Demand Explorer</a> will help you spot questions from business owners and decide which income requirements to clarify.</p>
      ${arrow("Explore Acquisition", "/solutions/acquisition/")}
    </div>
    ${lens}
  </div>
  <div class="chapter">
    <div>
      <h3>Conversion</h3><span class="availability" data-live>Live</span>
      <p>Let borrowers apply in their own words.</p>
      <p>A business owner asks for a ₹60 lakh home loan on your website or WhatsApp. Your <a href="/products/ai-sales-agent/">AI Sales Agent</a> fills in the application, asks for the right income records and gets permission to submit it to you.</p>
      ${arrow("Explore Conversion", "/solutions/conversion/")}
    </div>
    ${application}
  </div>
  <div class="feedback">
    <h3>“Which year’s tax return do I need?”</h3>
    <div><p><a href="/products/journey-analytics/">Journey Analytics</a> shows you where borrowers stop and what they ask. If this question keeps coming up, test a clearer checklist in <a href="/products/journey-studio/">Journey Studio</a>.</p>
    ${arrow("See all products", "/products/")}</div>
  </div>
</section>`;
}

function industryPicker() {
  return `<section class="sectors" id="industries"><div class="wrap band">
  <div class="row"><h2>Kyma for your industry</h2>${arrow("All industries", "/industries/")}</div>
  <div class="selections"><div class="choices">${industries.map((i) => `<a href="${i.url}" id="pick-${i.slug}">${i.name} ${icon("chevron-right")}</a>`).join("")}</div>
  ${industries
    .map(
      (
        i,
        index,
      ) => `<div class="sector" id="show-${i.slug}" ${index ? "hidden" : ""}>
    <p>${i.description}</p><div>${listLinks(select(journeys, i.journeys))}</div>
    ${arrow("Explore " + (i.name === "NBFCs" ? i.name : i.name.toLowerCase()), i.url)}
  </div>`,
    )
    .join("")}</div>
</div></section>`;
}
