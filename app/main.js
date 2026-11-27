const deals = window.BF_DEALS;
const logic = window.BF_LOGIC;
const cards = window.BF_CARDS;

const elements = {
  q: document.getElementById('q'),
  category: document.getElementById('category'),
  store: document.getElementById('store'),
  discount: document.getElementById('discount'),
  sort: document.getElementById('sort'),
  reset: document.getElementById('reset'),
  grid: document.getElementById('grid'),
  count: document.getElementById('result-count'),
  note: document.getElementById('active-note'),
};

function option(value, label) {
  return `<option value="${cards.escapeHtml(value)}">${cards.escapeHtml(label)}</option>`;
}

function fillSelect(select, values) {
  select.insertAdjacentHTML('beforeend', values.map((value) => option(value, value)).join(''));
}

function readState() {
  const params = new URLSearchParams(location.search);
  const categories = logic.uniqueSorted(deals, 'category');
  const stores = logic.uniqueSorted(deals, 'store');
  const pick = (key, allowed, fallback) => (allowed.includes(params.get(key)) ? params.get(key) : fallback);
  return {
    query: params.get('q') ?? '',
    category: pick('category', ['all', ...categories], 'all'),
    store: pick('store', ['all', ...stores], 'all'),
    discount: pick('discount', ['all', '40', '25'], 'all'),
    sort: pick('sort', ['discount', 'price'], 'discount'),
  };
}

const state = readState();

function syncControls() {
  elements.q.value = state.query;
  elements.category.value = state.category;
  elements.store.value = state.store;
  elements.discount.value = state.discount;
  elements.sort.value = state.sort;
}

function describeState(shown) {
  const bits = [];
  if (state.query) bits.push(`search “${state.query}”`);
  if (state.category !== 'all') bits.push(state.category);
  if (state.store !== 'all') bits.push(state.store);
  if (state.discount === '40') bits.push('40%+ only');
  if (state.discount === '25') bits.push('25%+ only');
  bits.push(state.sort === 'price' ? 'lowest price first' : 'biggest discount, then lowest price');
  return `${shown} of ${deals.length} deals · ${bits.join(' · ')}`;
}

function rememberState() {
  const params = new URLSearchParams();
  if (state.query) params.set('q', state.query);
  if (state.category !== 'all') params.set('category', state.category);
  if (state.store !== 'all') params.set('store', state.store);
  if (state.discount !== 'all') params.set('discount', state.discount);
  if (state.sort !== 'discount') params.set('sort', state.sort);
  const suffix = params.toString();
  try {
    history.replaceState(null, '', location.pathname + (suffix ? `?${suffix}` : ''));
  } catch {
    return;
  }
}

function render(updateUrl) {
  window.__shotReady = false;
  syncControls();
  const shown = logic.sortDeals(logic.filterDeals(deals, state), state.sort);
  elements.grid.innerHTML = shown.length
    ? cards.dealCards(shown)
    : '<p class="no-match">No deal matches those filters. Widen the discount or reset the board.</p>';
  elements.count.textContent = `${shown.length} of ${deals.length} deals`;
  elements.note.textContent = describeState(shown.length);
  if (updateUrl) rememberState();
  window.__shotReady = true;
}

fillSelect(elements.category, logic.uniqueSorted(deals, 'category'));
fillSelect(elements.store, logic.uniqueSorted(deals, 'store'));

const stats = logic.statsFor(deals);
document.getElementById('stat-count').textContent = String(stats.count);
document.getElementById('stat-categories').textContent = String(stats.categories);
document.getElementById('stat-stores').textContent = String(stats.stores);
document.getElementById('stat-biggest').textContent = `${stats.biggest.toFixed(0)}%`;
document.getElementById('stat-savings').textContent = logic.money(stats.savings);

elements.q.addEventListener('input', () => {
  state.query = elements.q.value;
  render(true);
});
['category', 'store', 'discount', 'sort'].forEach((key) => {
  elements[key].addEventListener('change', () => {
    state[key] = elements[key].value;
    render(true);
  });
});
elements.reset.addEventListener('click', () => {
  state.query = '';
  state.category = 'all';
  state.store = 'all';
  state.discount = 'all';
  state.sort = 'discount';
  render(true);
});

render(false);
