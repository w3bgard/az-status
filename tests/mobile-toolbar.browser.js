// Run at a viewport <= 600px, after the app has loaded.
const assert = (condition, message) => { if (!condition) throw new Error(message); };

export async function testCompactMobileToolbar() {
  await document.fonts.ready;
  const toolbar = document.querySelector('.toolbar');
  assert(toolbar.getBoundingClientRect().height <= 92,
    'Mobile toolbar should use at most 92px, not two scrolling filter rows');
  const selects = [...toolbar.querySelectorAll('select')];
  assert(selects.length === 2, 'Mobile needs separate type and status selectors');
  for (const select of selects) {
    assert(select.getBoundingClientRect().height >= 44, 'Selectors need a 44px touch target');
    assert(select.getAttribute('aria-label'), 'Each selector needs an accessible name');
    assert(select.options.length > 1, 'All filter choices must remain available');
  }
  assert([...toolbar.querySelectorAll('.filter-nav')].every(nav => !nav.getClientRects().length),
    'Desktop filter rows must be hidden on mobile');
  assert(document.documentElement.scrollWidth <= innerWidth, 'No horizontal page overflow');
  return 'compact height; two labelled 44px selectors; all options; no overflow';
}

export async function testPickerScrollFocus() {
  const wait = () => new Promise(resolve => setTimeout(resolve, 700));
  const toolbar = document.querySelector('.toolbar');
  const select = document.getElementById('mobile-type-filter');
  window.scrollTo(0, 0);
  await wait();
  select.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
  select.focus({ preventScroll: true });
  window.scrollTo(0, 650);
  await wait();
  assert(toolbar.getBoundingClientRect().bottom <= document.querySelector('.site-header').getBoundingClientRect().bottom + 1,
    'Touch/pointer focus on a native picker must not pin the toolbar while scrolling down');
  select.blur();
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
  select.focus({ preventScroll: true });
  await wait();
  window.scrollTo(0, 750);
  await wait();
  assert(toolbar.getBoundingClientRect().top >= document.querySelector('.site-header').getBoundingClientRect().bottom - 1,
    'Keyboard-focused filters must remain visible');
  select.blur();
  window.scrollTo(0, 0);
  await wait();
  return 'pointer focus does not pin; keyboard focus remains visible';
}

export async function testMobileFilterInteractions() {
  const { items } = await (await fetch('/data.json')).json();
  const type = document.getElementById('mobile-type-filter');
  const status = document.getElementById('mobile-status-filter');
  const change = (select, value) => {
    select.value = value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const assertResults = () => {
    const expected = items.filter(item => (type.value === 'all' || item.type === type.value)
      && (status.value === 'all' || item.status === status.value)).map(item => item.id).sort();
    const actual = [...document.querySelectorAll('.card')].map(card => card.dataset.id).sort();
    assert(JSON.stringify(actual) === JSON.stringify(expected), 'Filter results must match the source data');
    const locale = document.documentElement.lang === 'fa' ? 'fa-IR' : 'en-US';
    assert(document.getElementById('result-count').textContent.startsWith(expected.length.toLocaleString(locale)),
      'Result count must match the filtered cards');
    assert(document.querySelector('#type-filter .active').dataset.value === type.value,
      'Desktop type state must match the mobile picker');
    assert(document.querySelector('#status-filter .active').dataset.value === status.value,
      'Desktop status state must match the mobile picker');
  };
  let combinations = 0;
  for (const typeValue of [...type.options].map(option => option.value)) {
    change(type, typeValue);
    for (const statusValue of [...status.options].map(option => option.value)) {
      change(status, statusValue);
      assertResults();
      combinations++;
    }
  }
  change(type, 'book');
  change(status, 'in_progress');
  const originalLang = document.documentElement.lang;
  document.getElementById('lang-toggle').click();
  assert(type.value === 'book' && status.value === 'in_progress', 'Language changes must preserve filters');
  assertResults();
  assert(type.getAttribute('aria-label') === (originalLang === 'fa' ? 'Type filter' : 'فیلتر نوع'),
    'Picker accessible names must follow the UI language');
  document.getElementById('lang-toggle').click();
  change(type, 'all');
  change(status, 'all');
  type.blur();
  status.blur();
  assertResults();
  return { combinations, passed: 'data-driven filtering; empty results; counts; desktop sync; language persistence; reset to all' };
}
