import { orange, yellow, blue, violet, pulse, suiteArt } from "./suite-art.js";

// The form stays the same size relative to its contents in both layouts.
// The light curls into a check only after the customer has given consent.
function diagram(layout) {
  const narrow = layout === "narrow";
  const id = "conv-" + layout + "-";
  const route = narrow
    ? "M245 260 C393 254 396 352 205 348 C77 345 5 350 41 379 L62 401 Q78 368 106 355"
    : "M321 296 C453 295 404 173 489 210 Q504 218 522 244 Q549 184 607 151";
  const form = narrow ? "translate(5 13) scale(.835)" : "translate(34 0)";
  return `<svg class="suite-${layout}" viewBox="0 0 ${narrow ? "400 440" : "820 430"}" aria-hidden="true" font-weight="500">
  <defs>
    <linearGradient id="${id}rim" x2=".95" y2=".55">
      <stop stop-color="${violet}"/><stop offset=".13" stop-color="white"/>
      <stop offset=".28" stop-color="${blue}" stop-opacity=".32"/><stop offset=".56" stop-color="white" stop-opacity=".14"/>
      <stop offset=".76" stop-color="${orange}"/><stop offset=".85" stop-color="white"/><stop offset="1" stop-color="${blue}" stop-opacity=".3"/>
    </linearGradient>
    <linearGradient id="${id}pane" x2=".65" y2="1">
      <stop stop-color="white" stop-opacity=".19"/><stop offset=".27" stop-color="${blue}" stop-opacity=".065"/>
      <stop offset=".6" stop-color="white" stop-opacity=".025"/><stop offset=".97" stop-color="${violet}" stop-opacity=".12"/><stop offset="1" stop-color="white" stop-opacity=".12"/>
    </linearGradient>
    <linearGradient id="${id}fold" x2=".65" y2=".85">
      <stop stop-color="white"/><stop offset=".36" stop-color="${blue}" stop-opacity=".22"/><stop offset="1" stop-color="white" stop-opacity=".035"/>
    </linearGradient>
    <linearGradient id="${id}signature">
      <stop stop-color="white"/><stop offset=".32" stop-color="${orange}"/><stop offset=".85" stop-color="${yellow}"/><stop offset="1" stop-color="white"/>
    </linearGradient>
    <linearGradient id="${id}ink" ${narrow ? 'x2="0" y2="1"' : ""}>
      <stop stop-color="white"/><stop offset=".32" stop-color="${orange}"/><stop offset=".93" stop-color="${yellow}"/>
    </linearGradient>
    <path id="${id}sheet" d="M99 52 H318 L378 112 V378 H99 Z"/>
    <filter id="${id}glow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5"/></filter>
  </defs>
  <g transform="${form}">
    <g stroke="url(#${id}rim)" fill="url(#${id}pane)" stroke-width="1.7">
      <use href="#${id}sheet" transform="rotate(-13 238 215)" opacity=".28"/>
      <use href="#${id}sheet" transform="rotate(-6 238 215)" opacity=".5"/>
      <use href="#${id}sheet" fill="black" fill-opacity=".85" stroke-width="3"/>
      <use href="#${id}sheet"/>
      <path d="M318 52V112H378Z" fill="url(#${id}fold)"/>
    </g>
    <path d="M103 374V56H316" fill="none" stroke="white" stroke-opacity=".18"/>
    <text x="136" y="138" font-size="23" fill="white">Applicant details</text>
    <g fill="none" stroke="white" stroke-opacity=".36" stroke-width="5" stroke-linecap="round">
      ${[337, 309, 272].map((end, i) => `<path class="form-line" d="M136 ${166 + i * 22}H${end}" pathLength="1" style="--delay:${i * 0.12}s"/>`).join("")}
    </g>
    <text x="136" y="264" font-size="23" fill="white">Customer consent</text>
    <path class="form-sign" d="M133 321 C149 320 210 259 196 279 S160 348 178 329 Q222 272 211 306 C196 350 236 291 228 311 Q226 323 247 307 Q253 322 287 296" stroke="url(#${id}signature)" stroke-width="3.2" pathLength="1" stroke-linecap="round" fill="none"/>
  </g>
  <g fill="none" stroke="url(#${id}ink)" stroke-linecap="round" stroke-linejoin="round">
    <path d="${route}" stroke-width="8" filter="url(#${id}glow)" opacity=".22"/>
    <path class="form-send" d="${route}" stroke-width="3" pathLength="1"/>
    ${pulse(route, 1.16, 0.94, 3)}
  </g>
  <g class="lead-result" fill="white" font-size="${narrow ? 26 : 40}">
    ${narrow ? '<text x="90" y="401">Application submitted</text>' : '<text x="580" y="223">Application</text><text x="580" y="269">submitted</text>'}
  </g>
  </svg>`;
}
export const conversion = suiteArt(
  "A completed application is submitted with the customer’s consent.",
  diagram,
);
