// Kyma brand guidelines, page 20. The focus and exit use the same
// colours as the incident rays, with white at the brightest points.
const orange = "#FE7615";
const yellow = "#FFD24A";
const blue = "#ACD8F4";
const violet = "#7775F0";

const sources = [
  {
    name: "ChatGPT",
    colour: orange,
    delay: 0.2,
    wide: [131, 88, "M151 79 C235 79 192 190 281 208"],
    narrow: [55, 32, "M55 53 C55 111 145 96 170 159"],
  },
  {
    name: "Gemini",
    colour: yellow,
    delay: 0.32,
    wide: [132, 177, "M152 168 C204 168 228 195 281 210"],
    narrow: [160, 32, "M160 53 C160 104 169 118 172 159"],
  },
  {
    name: "Claude",
    colour: blue,
    delay: 0.38,
    wide: [129, 271, "M149 262 C216 262 214 221 281 212"],
    narrow: [252, 32, "M252 53 C252 90 188 100 174 159"],
  },
  {
    name: "Muse",
    colour: violet,
    delay: 0.245,
    wide: [109, 360, "M129 351 C217 351 208 233 281 214"],
    narrow: [350, 32, "M350 53 C327 92 216 64 176 159"],
  },
];

// Normalise path lengths so the pulse arrives at the glass at the same
// time in both layouts. The underlying light stays visible throughout.
function pulse(d, delay, duration, width = 2) {
  return `<path class="ray-pulse" style="--delay:${delay}s;--duration:${duration}s" d="${d}" pathLength="100" fill="none" stroke="white" stroke-width="${width}" stroke-linecap="round" stroke-dasharray="33 200" opacity="0"/>`;
}

function diagram(layout) {
  const narrow = layout === "narrow";
  const id = "acq-" + layout + "-";
  const [x, y, size] = narrow ? [63, 75, 276] : [238, 53, 356];
  const through = narrow ? "M173 159 L212 311" : "M281 211L515 212";
  const exit = narrow
    ? "M212 312 C212 367 80 350 93 403 Q116 429 307 401"
    : "M515 212 C574 212 549 291 633 275 Q697 265 783 269";
  const underline = narrow
    ? "M211 311 C211 363 78 351 92 403 C101 427 229 414 307 401 C225 411 103 421 94 403 C80 351 214 367 214 311Z"
    : "M512 211 C577 211 548 293 635 273 Q689 262 784 269 Q697 266 635 277 C548 295 572 214 512 214Z";
  function glint(transform, name, delay) {
    return `<g class="ray-glint" transform="${transform}" style="--delay:${delay}s" fill="url(#${id}${name})" opacity=".7">
      <ellipse rx="41" ry="32" opacity=".8"/><ellipse rx="68" ry="3.2"/><ellipse rx="2.4" ry="16"/>
    </g>`;
  }
  return `<svg class="acq-${layout}" viewBox="0 0 ${narrow ? "400 446" : "820 430"}" aria-hidden="true" font-weight="500">
    <defs>
      <filter id="${id}soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3.2"/></filter>
      <linearGradient id="${id}crystal">
        <stop stop-color="white" stop-opacity=".9"/><stop offset=".17" stop-color="${blue}" stop-opacity=".28"/>
        <stop offset=".55" stop-color="${orange}" stop-opacity=".12"/><stop offset="1" stop-color="${yellow}" stop-opacity=".9"/>
      </linearGradient>
      <linearGradient id="${id}gold" ${narrow ? 'x2="0" y2="1"' : ""}>
        <stop stop-color="white"/><stop offset=".22" stop-color="${orange}"/><stop offset="1" stop-color="${yellow}"/>
      </linearGradient>
      <radialGradient id="${id}in">
        <stop stop-color="white"/><stop offset=".15" stop-color="white" stop-opacity=".8"/>
        <stop offset=".38" stop-color="${blue}" stop-opacity=".37"/><stop offset="1" stop-color="${violet}" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${id}out">
        <stop stop-color="white"/><stop offset=".14" stop-color="${yellow}" stop-opacity=".8"/>
        <stop offset=".42" stop-color="${orange}" stop-opacity=".35"/><stop offset="1" stop-color="${orange}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <image href="/assets/brand/tetrapod.webp" x="${x}" y="${y}" width="${size}" height="${size}"/>
    <g fill="white" fill-opacity=".9" text-anchor="${narrow ? "middle" : "end"}" font-size="${narrow ? 18.6 : 28}">
    ${sources
      .map((source) => {
        const [tx, ty, d] = source[layout];
        return `<text x="${tx}" y="${ty}">${source.name}</text>
        <g fill="none" stroke="${source.colour}" stroke-linecap="round">
          <path d="${d}" stroke-width="5" opacity=".24" filter="url(#${id}soft)"/>
          <path d="${d}" stroke-width="1.65" opacity=".9"/>
          ${pulse(d, source.delay, 0.88)}
        </g>`;
      })
      .join("")}
    </g>
    <g fill="url(#${id}crystal)" transform="${narrow ? "translate(173 160) rotate(72)" : "translate(280 211)"}">
      <path d="${narrow ? "M-3 -3 L58 -17 157 9 56 8Z" : "M-1 -1 L119 -18 235 0 108 12Z"}" opacity=".66"/>
      <path d="${narrow ? "M0 0L156 10 L99 11Z" : "M-2 1 L235 2 141 7Z"}"/>
    </g>
    <path d="${underline}" fill="url(#${id}gold)"/>
    ${glint(narrow ? "translate(173 159) scale(.56)" : "translate(280 211) scale(.8)", "in", 0.74)}
    ${glint(narrow ? "translate(212 311) scale(.65)" : "translate(515 212) scale(1.08)", "out", 1.18)}
    ${pulse(through, 0.93, 0.63, 1.7)}${pulse(exit, 1.4, 0.99, 2.3)}
    <g class="lead-result" fill="white" font-size="${narrow ? 26 : 40}">
      ${narrow ? '<text x="207" y="394" text-anchor="middle">Qualified leads</text>' : '<text x="604" y="206">Qualified</text><text x="604" y="252">leads</text>'}
    </g>
  </svg>`;
}

export const acquisition = `<figure class="optic acquisition-art" role="img" aria-label="Searches on ${sources.map((s) => s.name).join(", ")} and other AI platforms converge through Kyma’s glass mark into qualified leads.">
  ${diagram("wide")}${diagram("narrow")}
</figure>`;
