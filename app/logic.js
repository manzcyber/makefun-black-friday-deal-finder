const CHECKED_AT = '27 Nov 2026, 16:00 WIB';

function money(amount) {
  return '$' + amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function verdict(deal) {
  if (deal.discount_pct >= 25) return { label: 'REAL DEAL', tone: 'real', why: '25% off or more' };
  if (deal.discount_pct >= 15) return { label: 'GOOD DEAL', tone: 'good', why: '15–24% off' };
  return { label: 'WEAK', tone: 'weak', why: 'Under 15% off' };
}

function proof(deal) {
  if (deal.confidence === 'high') {
    return { label: 'Verified', tone: 'verified', source: 'Live store page' };
  }
  return { label: 'Reported', tone: 'reported', source: 'Deal roundups · store page blocked' };
}

function statsFor(deals) {
  return {
    count: deals.length,
    categories: new Set(deals.map((deal) => deal.category)).size,
    stores: new Set(deals.map((deal) => deal.store)).size,
    biggest: Math.max(...deals.map((deal) => deal.discount_pct)),
    savings: deals.reduce((sum, deal) => sum + deal.list_price_usd - deal.sale_price_usd, 0),
  };
}

function filterDeals(deals, state) {
  const query = state.query.trim().toLowerCase();
  const minDiscount = state.discount === '40' ? 40 : state.discount === '25' ? 25 : 0;
  return deals.filter((deal) => {
    if (query && !deal.product.toLowerCase().includes(query)) return false;
    if (state.category !== 'all' && deal.category !== state.category) return false;
    if (state.store !== 'all' && deal.store !== state.store) return false;
    return deal.discount_pct >= minDiscount;
  });
}

function sortDeals(deals, sort) {
  const copy = deals.slice();
  if (sort === 'price') {
    copy.sort((a, b) => a.sale_price_usd - b.sale_price_usd || b.discount_pct - a.discount_pct);
  } else {
    copy.sort((a, b) => b.discount_pct - a.discount_pct || a.sale_price_usd - b.sale_price_usd);
  }
  return copy;
}

function uniqueSorted(deals, key) {
  return [...new Set(deals.map((deal) => deal[key]))].sort((a, b) => a.localeCompare(b));
}

window.BF_LOGIC = {
  CHECKED_AT,
  money,
  verdict,
  proof,
  statsFor,
  filterDeals,
  sortDeals,
  uniqueSorted,
};
