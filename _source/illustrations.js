// Small product studies in silver wire and the warm edge of Kyma's prism.
const repeat = (count, draw) =>
  Array.from({ length: count }, (_, i) => draw(i)).join("\n");
const forms = {
  interface: repeat(
    9,
    (i) =>
      `<rect x="-65" y="-65" width="130" height="130" rx="18" transform="translate(200 ${148 - i * 10}) scale(1 .54) rotate(45)" />`,
  ),
  measure: repeat(
    7,
    (i) => `<g transform="translate(${99 + i * 30} ${166 - i * 2})">
  <path d="M0 0v-${28 + i * 17}l17-8 14 7v${28 + i * 17}l-17 8z"/>
  <path d="M0 -${28 + i * 17}l14 7 17-8 M14 -${21 + i * 17}V7" fill="none" /></g>`,
  ),
  market: repeat(
    14,
    (i) =>
      `<ellipse cx="200" cy="110" rx="39" ry="84" transform="rotate(${i * 11} 200 110)" fill="none"/>`,
  ),
  "journey-builder": repeat(
    8,
    (i) =>
      `<rect x="-38" y="-50" width="76" height="100" rx="9" transform="translate(${110 + i * 25} ${140 - i * 9}) skewY(20)" />`,
  ),
  "agent-interfaces": repeat(
    12,
    (i) =>
      `<ellipse cx="${145 + i * 10}" cy="110" rx="51" ry="73" transform="rotate(24 ${145 + i * 10} 110)" fill="none"/>`,
  ),
};

export const illustrations = Object.entries(forms).map(([id, form]) => [
  id,
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 220">
<defs>
  <linearGradient id="wire" x2="1" y2=".55">
    <stop stop-color="#777"/>
    <stop offset=".32" stop-color="white"/>
    <stop offset=".56" stop-color="#888"/>
    <stop offset=".72" stop-color="#f5ebdc"/>
    <stop offset=".79" stop-color="#fe7615"/>
    <stop offset=".86" stop-color="#d8d8d4"/>
    <stop offset="1" stop-color="#666"/>
  </linearGradient>
</defs>
<g fill="#101010" stroke="url(#wire)" stroke-width="1.45" stroke-linejoin="round">${form}</g>
</svg>`,
]);
