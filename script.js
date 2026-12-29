// Shared navigation and links
const $ = (selector) => document.querySelector(selector);
const menus = document.querySelectorAll(".menu");
const nav = $("#nav");
const toggle = $("#toggle");
function closeNav() {
  menus.forEach((m) => (m.open = false));
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}
toggle.onclick = () => {
  if (nav.classList.contains("open")) closeNav();
  else {
    nav.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    nav.querySelector("summary").focus({ preventScroll: true });
  }
};
for (const menu of menus) {
  menu.addEventListener("toggle", () => {
    if (menu.open)
      menus.forEach((other) => {
        if (menu !== other) other.open = false;
      });
  });
}
document.addEventListener("click", (e) => {
  if (!e.target.closest(".bar") || e.target.closest("a")) closeNav();
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  if (nav.classList.contains("open")) toggle.focus();
  else $(".menu[open] summary")?.focus();
  closeNav();
});
$("#copy-link")?.addEventListener("click", async (e) => {
  const button = e.currentTarget;
  try {
    await navigator.clipboard.writeText(location.href);
    button.textContent = "Link copied";
  } catch {
    button.textContent = location.href;
  }
});
// Production only. Never send conversation content or sample field values.
if (location.hostname === "kymahq.com") {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  const id = "G-QMLMKLEVBB";
  const script = document.createElement("script");
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
  document.head.append(script);
  window.gtag("js", new Date());
  window.gtag("config", id);
  document.addEventListener("click", (e) => {
    if (e.target.closest('[data-event="book_demo"]'))
      window.gtag("event", "booking_click");
  });
}
if (location.pathname === "/") {
  const aliases = {
    "#features": "products",
    "#campaigns": "demo",
    "#team": "team",
    "#contact": "contact",
  };
  if (location.hash === "#team") location.replace("/about/#team");
  else if (aliases[location.hash])
    document.getElementById(aliases[location.hash])?.scrollIntoView();
}

// Follow a real link without JS. With JS, preview each institution in place.
const choices = $(".choices");
if (choices) {
  const tabs = [...choices.children];
  const panels = [...document.querySelectorAll(".sector")];
  const picker = document.createElement("select");
  picker.setAttribute("aria-label", "Industry");
  picker.className = "industry-picker";
  tabs.forEach((tab) => picker.add(new Option(tab.textContent.trim())));
  picker.onchange = () => activate(picker.selectedIndex);
  choices.before(picker);
  choices.setAttribute("role", "tablist");
  choices.setAttribute("aria-label", "Industries");
  choices.setAttribute("aria-orientation", "vertical");
  function activate(index) {
    picker.selectedIndex = index;
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", i === index);
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
  }
  tabs.forEach((tab, i) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[i].id);
    panels[i].setAttribute("role", "tabpanel");
    panels[i].setAttribute("aria-labelledby", tab.id);
    tab.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      activate(i);
    });
    tab.addEventListener("keydown", (e) => {
      const position = {
        ArrowUp: i - 1,
        ArrowDown: i + 1,
        Home: 0,
        End: tabs.length - 1,
        " ": i,
      }[e.key];
      if (position === undefined) return;
      e.preventDefault();
      const target = (position + tabs.length) % tabs.length;
      activate(target);
      tabs[target].focus();
    });
  });
  activate(0);
}
// Run each short reveal once, when the illustration enters the viewport.
if (
  "IntersectionObserver" in window &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches
) {
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("in-view");
        reveal.unobserve(entry.target);
      }
    },
    { threshold: 0.35 },
  );
  document
    .querySelectorAll(".optic")
    .forEach((element) => reveal.observe(element));
}
