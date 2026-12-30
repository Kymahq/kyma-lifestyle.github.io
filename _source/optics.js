// Optical studies for the two suites. Each composition tells the whole story at rest.
const glass = (id, colours, angle = 0) =>
  `<linearGradient id="${id}" gradientTransform="rotate(${angle} .5 .5)">
  ${colours.map(([offset, colour]) => `<stop offset="${offset}" stop-color="#${colour}"/>`).join("")}
  </linearGradient>`;
const silver = [
  [0, "161719"],
  [0.14, "888783"],
  [0.18, "ffffff"],
  [0.21, "858281"],
  [0.33, "202126"],
  [0.55, "09090a"],
  [0.76, "767471"],
  [0.83, "fffef9"],
  [0.9, "383739"],
  [1, "101012"],
];
const fire = [
  [0, "131313"],
  [0.24, "242126"],
  [0.38, "9c4031"],
  [0.48, "ff761c"],
  [0.53, "ffd695"],
  [0.55, "ffffff"],
  [0.58, "c4e2eb"],
  [0.65, "756aa1"],
  [0.83, "28242d"],
  [1, "080809"],
];
export const lens = `<svg class="optic lens" viewBox="0 0 600 480" role="img" aria-label="A question comes into focus. Can I get a home loan if I’m self-employed?">
<defs>
${glass("rim", silver, 31)}
${glass("flare", fire, 18)}
<radialGradient id="quartz" cx=".48" cy=".46" r=".54">
<stop offset=".54" stop-color="#070708"/><stop offset=".82" stop-color="#111114"/><stop offset=".92" stop-color="#222225"/><stop offset=".97" stop-color="#414142"/><stop offset="1" stop-color="#101011"/>
</radialGradient>
<filter id="haze" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="10"/></filter>
</defs>
<g fill="none" transform="rotate(-32 300 240)">
  <ellipse cx="298" cy="244" rx="225" ry="149" fill="url(#rim)" stroke="url(#flare)" stroke-width="1.2"/>
  <ellipse cx="298" cy="238" rx="223" ry="150" fill="#08080a" stroke="url(#rim)" stroke-width="3"/>
  <ellipse cx="302" cy="233" rx="219" ry="151" fill="url(#quartz)" stroke="url(#rim)" stroke-width="1.4"/>
  <ellipse cx="302" cy="233" rx="214" ry="145" stroke="url(#flare)" stroke-width="4" opacity=".8"/>
  <ellipse cx="302" cy="233" rx="211" ry="141" stroke="url(#rim)" stroke-width=".9"/>
  <path d="M118 159Q179 81 300 83Q196 77 118 159" fill="#faf9ff"/>
  <path d="M156 345Q270 415 409 364" stroke="url(#flare)" stroke-width="12" filter="url(#haze)"/>
  <path class="shine" d="M80 233A222 151 0 1 1 524 233A222 151 0 1 1 80 233" pathLength="1" stroke="white" stroke-width="2" stroke-dasharray=".06 .94" />
</g>
<g class="focus-query" fill="#fff" text-anchor="middle" font-weight="500" font-size="31">
<text x="300" y="211">Can I get a</text>
<text x="300" y="249">home loan if I’m</text>
<text x="300" y="287" fill="#ffe0c8">self-employed?</text>
</g>
</svg>`;

export const application = `<svg class="optic application" viewBox="0 0 600 480" role="img" aria-label="Example home loan application. Amount ₹60 lakh. Self-employed. Borrower consent received.">
<defs>
${glass(
  "paper",
  [
    [0, "353537"],
    [0.12, "1c1d21"],
    [0.43, "0b0b0c"],
    [0.77, "101012"],
    [1, "343130"],
  ],
  59,
)}
${glass("foil", silver, 46)}
${glass("edge", fire, -28)}
<filter id="bloom" x="-40%" y="-60%" width="180%" height="220%"><feGaussianBlur stdDeviation="8"/></filter>
<path id="sheet" d="M135 65H401L465 129V415H135Z"/>
</defs>
<g fill="url(#paper)" stroke="url(#foil)" stroke-width="1.5">
<use href="#sheet" transform="rotate(-13 300 240)" />
<use href="#sheet" transform="rotate(-7 300 240)" stroke="url(#edge)" stroke-width="3"/>
<use href="#sheet" />
<path d="M401 66V129H464Z" fill="url(#foil)"/>
</g>
<path d="M136 70V414H464" fill="none" stroke="url(#edge)" stroke-width="3"/>
<path d="M140 407H450" stroke="#ff882e" stroke-width="6" opacity=".6" filter="url(#bloom)"/>
<g fill="#fff" font-size="28" font-weight="500">
<text x="172" y="128">Home loan</text>
<g fill="#b9b8b7" font-size="21" font-weight="400">
<text x="172" y="185">Amount requested</text>
<text x="172" y="277">Employment</text>
</g>
<text class="amount" x="172" y="220">₹60,00,000</text>
<text class="employment" x="172" y="312">Self-employed</text>
<text x="210" y="376" font-size="22">Consent received</text>
</g>
<g fill="none" stroke="#ffcb9c" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
<circle class="confirm" cx="184" cy="369" r="13" pathLength="1" transform="rotate(-90 184 369)"/>
<path class="tick" d="m178 369 4 4 8-9" pathLength="1"/>
</g>
</svg>`;
