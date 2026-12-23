// Both versions share the same artwork, timing and controls.
// ?hero=a follows one loan within the portfolio. ?hero=b shows the portfolio.
export function hero(icon) {
  return `<section class="hero" aria-labelledby="promise">
    <h1 id="promise">The AI front office for BFSI</h1>
    <div class="optics">
      <div class="light">
        <canvas aria-hidden="true"></canvas>
        <img class="tetrapod" src="/assets/brand/tetrapod.webp" alt="" width="780" height="780" fetchpriority="high">
        <canvas aria-hidden="true"></canvas>
      </div>
      <div class="beam-labels incoming">
        <span>Credit card enquiries</span>
        <span class="loan"><span class="portfolio">Loan requests</span><span class="individual">“I need ₹2 lakh for a medical emergency.”</span></span>
        <span>Health cover enquiries</span>
      </div>
      <div class="beam-labels outgoing">
        <span>Cards issued</span>
        <span class="loan"><span class="portfolio">Loans disbursed</span><span class="individual">₹2 lakh disbursed</span></span>
        <span>Policies issued</span>
      </div>
    </div>
    <div class="sequence">
      <ol class="individual" aria-label="Example loan journey">
        <li>Customer picks an offer</li><li>Kyma applies with consent</li><li>Customer signs the KFS</li><li>Lender sends funds</li>
      </ol>
      <ol class="portfolio" aria-label="What Kyma does">
        <li>Kyma compares offers</li><li>Applies with consent</li><li>Collects signatures</li><li>Tracks sales</li>
      </ol>
      <button class="replay" hidden>${icon("rotate-ccw")}Replay</button>
    </div>
  </section>`;
}
