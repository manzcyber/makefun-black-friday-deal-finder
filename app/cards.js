function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

function discountLabel(deal) {
  const value = Number.isInteger(deal.discount_pct) ? deal.discount_pct.toFixed(0) : deal.discount_pct.toFixed(1);
  return `-${value}%`;
}

function dealCard(deal) {
  const logic = window.BF_LOGIC;
  const verdict = logic.verdict(deal);
  const proof = logic.proof(deal);
  const savings = logic.money(deal.list_price_usd - deal.sale_price_usd);
  return `<article class="card">
    <div class="card-top">
      <span class="discount">${discountLabel(deal)}</span>
      <span class="verdict ${verdict.tone}">${verdict.label}</span>
    </div>
    <h3 class="product">${escapeHtml(deal.product)}</h3>
    <div class="chips"><span class="chip category">${escapeHtml(deal.category)}</span><span class="chip store">${escapeHtml(deal.store)}</span></div>
    <div class="prices">
      <span class="now">${logic.money(deal.sale_price_usd)}</span>
      <span class="was">${logic.money(deal.list_price_usd)}</span>
      <span class="save">Save ${savings}</span>
    </div>
    <div class="evidence">
      <span class="proof ${proof.tone}">${proof.label} · ${proof.source}</span>
      <span class="checked">Checked ${logic.CHECKED_AT}</span>
    </div>
    <a class="visit" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} <span aria-hidden="true">↗</span></a>
  </article>`;
}

function dealCards(deals) {
  return deals.map(dealCard).join('');
}

window.BF_CARDS = { escapeHtml, discountLabel, dealCard, dealCards };
