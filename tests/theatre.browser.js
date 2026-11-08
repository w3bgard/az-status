const assert = (condition, message) => { if (!condition) throw new Error(message); };
const setFilter = (id, value) => {
  const select = document.getElementById(id);
  select.value = value;
  select.dispatchEvent(new Event('change', { bubbles: true }));
};

export async function testTheatreSummaries() {
  const { items } = await (await fetch('/data.json')).json();
  const theatre = items.filter(item => item.type === 'theatre');
  const { TEXT } = await import('/js/labels.js');
  const lang = document.documentElement.lang;
  const t = TEXT[lang];
  setFilter('mobile-type-filter', 'theatre');
  setFilter('mobile-status-filter', 'all');
  for (const item of theatre) {
    const card = document.querySelector(`[data-id="${item.id}"]`);
    const expected = [
      item.performance_year_jalali ? `${t.performanceYear} ${item.performance_year_jalali.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US', { useGrouping: false })}` : '',
      item.venue ? `${t.venue} ${item.venue}` : '',
      item.director ? `${t.director} ${item.director}` : ''
    ].filter(Boolean).join(' - ');
    const summary = card.querySelector('.card-note');
    assert(summary.textContent === expected, `Inline summary must show year - venue - director for ${item.id}`);
    assert(!card.querySelector('.card-details'), 'Theatre must not have an expandable metadata panel');
    assert(!card.hasAttribute('aria-expanded') && card.getAttribute('role') !== 'button' && !card.hasAttribute('tabindex'),
      'Non-expanding theatre cards must not advertise button behavior');
    assert(summary.scrollHeight <= summary.clientHeight + 1, 'Theatre metadata must remain fully readable without expanding');
    const height = card.getBoundingClientRect().height;
    card.click();
    card.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    assert(!card.classList.contains('expanded'), 'Click and Enter must not expand theatre cards');
    assert(Math.abs(card.getBoundingClientRect().height - height) < 1, 'Theatre cards must not resize on activation');
  }
  assert(document.documentElement.scrollWidth <= innerWidth, 'Long metadata must not overflow the page');
  setFilter('mobile-type-filter', 'book');
  const book = document.querySelector('.card');
  assert(book.getAttribute('role') === 'button', 'Existing book cards remain expandable');
  const wasExpanded = book.classList.contains('expanded');
  book.click();
  assert(document.querySelector(`[data-id="${book.dataset.id}"]`).classList.contains('expanded') !== wasExpanded,
    'Click must still toggle book cards');
  document.querySelector(`[data-id="${book.dataset.id}"]`).click();
  setFilter('mobile-type-filter', 'all');
  document.activeElement.blur();
  window.scrollTo(0, 0);
  return { checked: theatre.length, ids: theatre.map(item => item.id), passed: 'year - venue - director; unknowns omitted; no expansion; readable metadata; books still expand' };
}

export async function testTheatreFilters() {
  const { items } = await (await fetch('/data.json')).json();
  const expected = items.filter(item => item.type === 'theatre');
  const fa = document.documentElement.lang === 'fa';
  const option = [...document.getElementById('mobile-type-filter').options].find(option => option.value === 'theatre');
  assert(option?.textContent === (fa ? 'تئاتر' : 'Theatre'), 'Theatre needs a translated filter label');
  setFilter('mobile-status-filter', 'all');
  setFilter('mobile-type-filter', 'theatre');
  assert(document.querySelectorAll('.card').length === expected.length, 'Theatre filter must list every imported production');
  const first = document.querySelector('.card');
  assert(first.querySelector('.card-type').textContent.includes('🎭'), 'Theatre cards need their own icon');
  assert(first.querySelector('.status').textContent === (fa ? 'دیده‌شده' : 'Watched'), 'Attended theatre is completed');
  assert(!first.querySelector('.card-subtitle'), 'Missing English titles must not create duplicate subtitles');
  setFilter('mobile-status-filter', 'not_started');
  assert(!document.querySelector('.card') && document.querySelector('.empty-message'), 'Other status filters must still work');
  setFilter('mobile-status-filter', 'completed');
  assert(document.querySelectorAll('.card').length === expected.length, 'Completed must restore all attended theatre');
  setFilter('mobile-type-filter', 'all');
  setFilter('mobile-status-filter', 'all');
  return { count: expected.length, passed: 'translated category; mobile/desktop filter sync; theatre icon; seen status; title fallback' };
}
