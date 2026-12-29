// The ABCD app mark identifies Aditya Birla Capital Digital.
// SMFG comes from Kyma's pitch materials. Finkurve's listed-company symbol
// is from github.com/Harisanthosh/global-stock-logos/blob/main/logos/in/FINKURVE.svg.
export const customers = [
  [
    "paisabazaar",
    "Paisabazaar",
    "https://images.seeklogo.com/logo-png/52/1/paisabazaar-logo-png_seeklogo-525902.png",
  ],
  [
    "abcd",
    "Aditya Birla Capital Digital (ABCD)",
    "https://docstore.indusappstore.com/public/external/indus-images/preview_images/138ecd2296c68f882812ec47fc4c0a71.webp",
  ],
  [
    "bajaj-markets",
    "Bajaj Markets",
    "https://cdn.theorg.com/204a3937-9c89-4c39-bf26-694f88d1f42f_medium.jpg",
  ],
  ["tvs-credit", "TVS Credit", "https://legal.tvscredit.com/tvs_logn.png"],
  [
    "bankbazaar",
    "BankBazaar",
    "https://planify-main.s3.amazonaws.com/media/stock/images/logo/Bank_bazar_1.jpg",
  ],
  ["smfg", "SMFG India Credit", "/assets/customers/smfg-india-credit.png"],
  [
    "prefr",
    "Prefr",
    "https://fayda.app/webroot/uploads/blogs/1705995313_543.png",
  ],
  [
    "instamoney",
    "InstaMoney",
    "https://fayda.app/webroot/uploads/blogs/1705994718_873.png",
  ],
  ["finkurve", "Finkurve", "/assets/customers/finkurve.svg"],
];

function mark([id, name, src]) {
  const fallback = id === "abcd" ? "ABCD" : name;
  return `<li class="customer customer-${id}">
    <div class="customer-art"><img src="${src}" alt="${name}" decoding="async" referrerpolicy="no-referrer"></div>
    <span aria-hidden="true">${fallback}</span>
  </li>`;
}

export function customerSection() {
  return `<section class="customers" aria-labelledby="customer-heading">
    <svg class="customer-filters" aria-hidden="true" width="0" height="0">
      <defs>
        <!-- Lift dark ink off paper, retaining a little contrast for black lettering on hover. -->
        <filter id="ink" color-interpolation-filters="sRGB">
          <feColorMatrix values=".85 0 0 0 .15  0 .85 0 0 .15  0 0 .85 0 .15  -1.65 -1.65 -1.65 4.48 0"/>
        </filter>
        <!-- Reversed marks use the lettering on a dark field. -->
        <filter id="light-ink" color-interpolation-filters="sRGB">
          <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  2.5 .7 0 -1.22 0"/>
        </filter>
      </defs>
    </svg>
    <h2 id="customer-heading">Trusted by leading financial institutions</h2>
    <ul role="list">${customers.map(mark).join("")}</ul>
  </section>`;
}
