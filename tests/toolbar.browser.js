// Run in a real browser: await (await import('/tests/toolbar.browser.js')).runToolbarTests()
const wait = (ms = 700) => new Promise(resolve => setTimeout(resolve, ms));
const assert = (condition, message) => { if (!condition) throw new Error(message); };
const toolbar = () => document.querySelector('.toolbar');
const headerBottom = () => document.querySelector('.site-header').getBoundingClientRect().bottom;
const visible = () => {
  const rect = toolbar().getBoundingClientRect();
  return rect.top >= headerBottom() - 1 && rect.bottom > headerBottom();
};
async function scrollToY(y) {
  window.scrollTo(0, y);
  await wait();
}

export async function runToolbarTests() {
  const results = [];
  await document.fonts.ready;
  await scrollToY(0);
  assert(visible(), 'Toolbar must be visible at the top');
  const card = document.querySelector('.card');
  const initialCardY = card.getBoundingClientRect().top + window.scrollY;
  await scrollToY(650);
  assert(toolbar().getBoundingClientRect().bottom <= headerBottom() + 1,
    'Toolbar must hide below the header when scrolling down');
  await scrollToY(649);
  assert(visible(), 'Toolbar must reappear below the header on the first upward pixel');
  assert(Math.abs(toolbar().getBoundingClientRect().top - headerBottom()) < 1,
    'Revealed toolbar must stick directly below the header');
  assert(Math.abs(card.getBoundingClientRect().top + window.scrollY - initialCardY) < 1,
    'Hiding/revealing must not shift cards');
  results.push('down hides; first upward pixel reveals; header offset; no layout shift');
  await scrollToY(750);
  const firstButton = [...toolbar().querySelectorAll('button, select')]
    .find(control => control.getClientRects().length);
  firstButton.focus({ preventScroll: true });
  await wait();
  assert(visible(), 'Keyboard focus must reveal the toolbar');
  assert(!firstButton.inert && getComputedStyle(firstButton).visibility === 'visible',
    'Toolbar controls must remain keyboard accessible');
  firstButton.blur();
  results.push('keyboard focus reveals controls');
  await scrollToY(0);
  assert(visible(), 'Toolbar must reset at page top');
  assert(document.documentElement.scrollWidth <= window.innerWidth,
    'Toolbar must not cause horizontal page overflow');
  results.push('top reset; no horizontal overflow');
  return results;
}
