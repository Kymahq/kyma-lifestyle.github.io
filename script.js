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

// Move the spectral highlight across the letters without delaying navigation.
const finePointer = matchMedia(
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
);
$(".industry-list")?.addEventListener("pointermove", (event) => {
  if (!finePointer.matches) return;
  const link = event.target.closest("a");
  if (!link) return;
  const label = link.firstElementChild;
  const { left, width } = label.getBoundingClientRect();
  const x = Math.min(width, Math.max(0, event.clientX - left));
  label.style.setProperty("--glint", x + "px");
});

// Keep each customer name visible until the corresponding artwork loads.
for (const mark of document.querySelectorAll(".customer img")) {
  const show = () => {
    if (mark.naturalWidth) mark.parentElement.classList.add("loaded");
  };
  if (mark.complete) show();
  else mark.addEventListener("load", show, { once: true });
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
    .querySelectorAll(".optic, .customers")
    .forEach((element) => reveal.observe(element));
}
