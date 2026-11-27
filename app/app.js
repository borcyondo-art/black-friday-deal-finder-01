// Renders the deal finder: search, category / store / discount
// filters and sorting, all running on the deal data in deals.js.
// No network request is made: every deal is already in this page's
// own files, and store links are plain <a> links.

import { CHECKED_LABEL, DEALS } from './deals.js';

const grid = document.getElementById('deal-grid');
const countLine = document.getElementById('result-count');
const emptyState = document.getElementById('empty-state');
const searchBox = document.getElementById('search');
const categoryBox = document.getElementById('category');
const storeBox = document.getElementById('store');
const discountBox = document.getElementById('min-discount');
const sortBox = document.getElementById('sort');
const clearButton = document.getElementById('clear-filters');
const emptyClearButton = document.getElementById('empty-clear');

document.querySelectorAll('.checked-time').forEach((el) => {
  el.textContent = CHECKED_LABEL;
});

function money(value) {
  return '$' + value.toFixed(2);
}

function discountOf(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

function savingOf(deal) {
  return deal.usual - deal.sale;
}

function verdictOf(deal) {
  const pct = discountOf(deal);
  if (pct >= 50) return { label: 'Strong deal', tone: 'strong' };
  if (pct >= 30) return { label: 'Good price', tone: 'good' };
  if (pct >= 15) return { label: 'Modest cut', tone: 'modest' };
  return { label: 'Small cut', tone: 'small' };
}

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function cardHtml(deal) {
  const pct = discountOf(deal);
  const verdict = verdictOf(deal);
  return (
    '<article class="card" data-id="' + deal.id + '">' +
    '<p class="card-meta"><span class="chip">' + esc(deal.category) + '</span>' +
    '<span class="store">' + esc(deal.store) + '</span></p>' +
    '<h3 class="card-name">' + esc(deal.name) + '</h3>' +
    '<p class="price-row"><span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual">was ' + money(deal.usual) + '</span>' +
    '<span class="pct">−' + pct + '%</span></p>' +
    '<p class="saving">You save ' + money(savingOf(deal)) + '</p>' +
    '<p class="verdict verdict-' + verdict.tone + '">' + verdict.label + '</p>' +
    '<p class="evidence">' + esc(deal.evidence) + '</p>' +
    '<p class="checked">Checked ' + CHECKED_LABEL + '</p>' +
    '<p class="source">Source: ' + esc(deal.source) + '</p>' +
    '<p class="card-link"><a href="' + deal.url + '" target="_blank" rel="noopener">View at ' + esc(deal.store) + ' ↗</a></p>' +
    '</article>'
  );
}

function currentFilters() {
  return {
    query: searchBox.value.trim().toLowerCase(),
    category: categoryBox.value,
    store: storeBox.value,
    minDiscount: Number(discountBox.value),
    sort: sortBox.value,
  };
}

function applyFilters() {
  const f = currentFilters();
  let shown = DEALS.filter((deal) => {
    if (f.category !== 'all' && deal.category !== f.category) return false;
    if (f.store !== 'all' && deal.store !== f.store) return false;
    if (discountOf(deal) < f.minDiscount) return false;
    if (f.query) {
      const hay = (deal.name + ' ' + deal.store + ' ' + deal.category).toLowerCase();
      if (!hay.includes(f.query)) return false;
    }
    return true;
  });

  if (f.sort === 'discount') shown.sort((a, b) => discountOf(b) - discountOf(a));
  if (f.sort === 'saving') shown.sort((a, b) => savingOf(b) - savingOf(a));
  if (f.sort === 'price-low') shown.sort((a, b) => a.sale - b.sale);
  if (f.sort === 'price-high') shown.sort((a, b) => b.sale - a.sale);

  grid.innerHTML = shown.map(cardHtml).join('');
  countLine.textContent =
    'Showing ' + shown.length + ' of ' + DEALS.length + ' deals';
  emptyState.hidden = shown.length !== 0;
  grid.hidden = shown.length === 0;
}

function clearFilters() {
  searchBox.value = '';
  categoryBox.value = 'all';
  storeBox.value = 'all';
  discountBox.value = '0';
  sortBox.value = 'discount';
  applyFilters();
  searchBox.focus();
}

for (const control of [searchBox, categoryBox, storeBox, discountBox, sortBox]) {
  control.addEventListener('input', applyFilters);
  control.addEventListener('change', applyFilters);
}
clearButton.addEventListener('click', clearFilters);
emptyClearButton.addEventListener('click', clearFilters);
document.getElementById('filters').addEventListener('submit', (event) => {
  event.preventDefault();
});

applyFilters();
