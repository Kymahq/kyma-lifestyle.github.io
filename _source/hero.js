import { readFileSync } from "node:fs";

// The beam and the spectrum meet the facets in the mark's original coordinates.
const outline = readFileSync("assets/brand/kyma-mark-dark.svg", "utf8").match(
  /points="([^"]+)"/,
)[1];

export function hero() {
  return `<section class="hero" aria-labelledby="promise">
  <h1 id="promise">The AI front office <span>for BFSI</span></h1>
  <button class="optics" type="button" aria-label="Replay the prism animation" disabled>
    <span class="prism" aria-hidden="true">
      <span class="incident"></span>
      <span class="spectrum"><span></span></span>
      <svg class="glass" viewBox="-50 0 1080 1080" fill="none">
        <defs>
          <polygon id="silhouette" points="${outline}"/>
          <clipPath id="cut"><use href="#silhouette"/></clipPath>
          <linearGradient id="silver" x2=".86" y2=".63">
            <stop stop-color="#313c48"/><stop offset=".18" stop-color="#f5fbff"/>
            <stop offset=".29" stop-color="#9bacbd"/><stop offset=".49" stop-color="#17202c"/>
            <stop offset=".68" stop-color="#edf5ff"/><stop offset=".78" stop-color="#616c75"/>
            <stop offset=".9" stop-color="#13171d"/><stop offset="1" stop-color="#dce9ff"/>
          </linearGradient>
          <linearGradient id="face" x1=".17" y1="0" x2=".7" y2=".93">
            <stop stop-color="#5a7188"/><stop offset=".28" stop-color="#0f1823"/>
            <stop offset=".62" stop-color="#03060b"/><stop offset=".95" stop-color="#202e3d"/>
            <stop offset="1" stop-color="#c9dee9"/>
          </linearGradient>
          <linearGradient id="edge" x1="0" y1="0" x2=".24" y2="1">
            <stop stop-color="#fff"/><stop offset=".18" stop-color="#92a7ba"/>
            <stop offset=".55" stop-color="#2b3846"/><stop offset=".77" stop-color="#d7e8ff"/>
            <stop offset="1" stop-color="#7c8e99"/>
          </linearGradient>
          <linearGradient id="inner">
            <stop stop-color="white"/><stop offset=".21" stop-color="#dfedff" stop-opacity=".69"/>
            <stop offset=".61" stop-color="#b7d6fa" stop-opacity=".2"/>
            <stop offset="1" stop-color="#bee0ff" stop-opacity=".07"/>
          </linearGradient>
          <linearGradient id="fire" x1="0" x2="0" y1="0" y2="1">
            <stop stop-color="#ff654e"/><stop offset=".24" stop-color="#ffc26e"/>
            <stop offset=".44" stop-color="#fffcb2"/><stop offset=".65" stop-color="#70fdcd"/>
            <stop offset=".83" stop-color="#6cc6ff"/><stop offset="1" stop-color="#a983ff"/>
          </linearGradient>
          <radialGradient id="glint">
            <stop stop-color="white"/><stop offset=".055" stop-color="#f5fbff" stop-opacity=".98"/>
            <stop offset=".22" stop-color="#cdeaff" stop-opacity=".32"/><stop offset=".63" stop-color="#aecbff" stop-opacity=".063"/>
            <stop offset="1" stop-color="#87a8fc" stop-opacity="0"/>
          </radialGradient>
          <filter id="frost" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="27"/>
          </filter>
        </defs>
        <use href="#silhouette" fill="#05080b"/>
        <g clip-path="url(#cut)">
          <use href="#silhouette" fill="url(#face)" stroke="url(#silver)" stroke-width="45"/>
          <path d="M28 346 454 288 716 24 764 5 753 61 473 338 61 378Z" fill="url(#silver)"/>
          <path d="M764 5 982 157 928 191 753 61Z" fill="url(#edge)"/>
          <path d="M982 157 824 555 768 553 928 191Z" fill="url(#face)"/>
          <path d="M824 555 906 972 861 934 768 553Z" fill="url(#silver)"/>
          <path d="M906 972 664 1080 676 1011 861 934Z" fill="url(#edge)"/>
          <path d="M664 1080 409 743 446 694 676 1011Z" fill="url(#face)"/>
          <path d="M409 743 3 610 56 578 446 694Z" fill="url(#silver)"/>
          <path d="M3 610 28 346 61 378 56 578Z" fill="url(#edge)"/>
          <use href="#silhouette" stroke="#d7edff" stroke-width="67" opacity=".5" filter="url(#frost)"/>
          <path d="M61 378 473 338 753 61 928 191 768 553 861 934 676 1011 446 694 56 578Z" stroke="url(#silver)" stroke-width="4"/>
          <path d="M61 378 473 338 753 61 536 444 446 694 56 578Z" fill="url(#inner)" opacity=".19"/>
          <path d="M753 61 928 191 768 553 536 444Z" fill="url(#inner)" opacity=".12"/>
          <path d="M56 578 446 694 676 1011 536 444Z" fill="#000" opacity=".23"/>
          <path d="M30 349 454 291 715 29 M764 9 976 155 M902 973 667 1074 M412 742 42 637" stroke="white" stroke-opacity=".7" stroke-width="3"/>
          <path d="M60 378 473 338 752 61 716 205 496 353Z" fill="#dcf0ff" opacity=".065"/>
          <path d="M55 578 446 694 676 1011 460 652Z" fill="#dcf0ff" opacity=".089"/>
          <g class="refraction">
            <path d="M14 478 920 334 826 550Z" fill="url(#inner)"/>
            <path d="M14 478 920 334 826 550Z" fill="url(#fire)" opacity=".22"/>
            <path d="M14 478 920 334M14 478 826 550" stroke="url(#inner)" stroke-width="4"/>
            <path d="M803 362 946 334 836 574 733 524Z" fill="url(#fire)" opacity=".54" filter="url(#frost)"/>
            <path d="M920 334 826 550" stroke="url(#fire)" stroke-width="25" />
          </g>
        </g>
        <use href="#silhouette" stroke="url(#silver)" stroke-width="4" stroke-linejoin="round"/>
        <g class="exit-light">
          <path d="M920 334 826 550" stroke="url(#fire)" stroke-width="11"/>
          <path d="M920 334 826 550" stroke="white" stroke-opacity=".78" stroke-width="2"/>
        </g>
        <g class="spark">
          <circle cx="15" cy="478" r="149" fill="url(#glint)"/>
          <ellipse cx="15" cy="478" rx="14" ry="93" fill="url(#glint)" transform="rotate(5 15 478)"/>
          <circle cx="15" cy="478" r="9" fill="white"/>
        </g>
      </svg>
    </span>
  </button>
  <p class="conversion">Kyma turns <strong><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9 22 4 26V9Q4 5 9 5H21Q26 5 26 9V18Q26 22 21 22Z"/><path d="M11 12h9M11 16h5M13 26H23L28 30V14"/></svg>conversations</strong> <span>into <strong><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M22 13V9L16 3H7Q4 3 4 6V26Q4 29 7 29H19Q22 29 22 26V24M16 3V9H22M9 13H15M9 18H13"/><path class="signature" d="M11 24C19 15 14 12 13 21Q12 25 17 21L19 22 28 13 30 15 21 24 17 25 18 22"/></svg>signed applications</strong></span></p>
</section>`;
}
