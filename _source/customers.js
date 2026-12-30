// ABCD is Aditya Birla Capital Digital's app mark. SMFG comes from Kyma's
// pitch deck. Finkurve's symbol comes from Harisanthosh/global-stock-logos.
// Artwork sources in order (excluding SMFG and Finkurve) are Seeklogo,
// Indus Appstore, The Org, TVS Credit, Planify and Fayda (last two).
const customers = [
  ["paisabazaar", "Paisabazaar"],
  ["abcd", "Aditya Birla Capital Digital (ABCD)"],
  ["bajaj-markets", "Bajaj Markets"],
  ["tvs-credit", "TVS Credit"],
  ["bankbazaar", "BankBazaar"],
  ["smfg", "SMFG India Credit"],
  ["prefr", "Prefr"],
  ["instamoney", "InstaMoney"],
  ["finkurve", "Finkurve"],
];

function mark([id, name]) {
  const symbol = id === "finkurve";
  const file = id + (symbol ? ".svg" : ".webp");
  return `<li class="customer customer-${id}">
    <img src="/assets/customers/${file}" alt="${symbol ? "" : name}" decoding="async">${symbol ? name : ""}
  </li>`;
}

export function customerSection() {
  return `<section class="customers" aria-labelledby="customer-heading">
    <h2 id="customer-heading">Trusted by leading financial institutions</h2>
    <ul role="list">${customers.map(mark).join("")}</ul>
  </section>`;
}
