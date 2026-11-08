const assert = (condition, message) => { if (!condition) throw new Error(message); };

// Run batches so image decoding stays within browser automation time limits.
export async function testTheatrePosterAssets(start = 0, end = 15) {
  const { items } = await (await fetch('/data.json')).json();
  const theatre = items.filter(item => item.type === 'theatre');
  for (const [id, value] of [['mobile-status-filter', 'all'], ['mobile-type-filter', 'theatre']]) {
    const select = document.getElementById(id);
    select.value = value;
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }
  const checked = [];
  for (const item of theatre.slice(start, end)) {
    const card = document.querySelector(`[data-id="${item.id}"]`);
    const image = card.querySelector('img.card-cover');
    if (item.image) {
      assert(image, `${item.id}: missing or broken poster`);
      image.loading = 'eager';
      await image.decode();
      assert(image.naturalWidth > 0 && image.naturalHeight > 0, `${item.id}: poster must load`);
      assert(new URL(image.currentSrc).pathname.endsWith(item.image), `${item.id}: poster must use its local asset`);
      assert(getComputedStyle(image).objectFit === 'contain', 'Full poster artwork must not be cropped');
    } else {
      assert(!image && card.querySelector('.image-placeholder'), 'Unresolved posters must retain the honest placeholder');
    }
    const link = card.querySelector('a.card-link');
    if (item.url) {
      assert(link?.href === item.url, `${item.id}: correct source link must appear inside the card`);
      assert(link.target === '_blank' && link.relList.contains('noopener'), 'Source links must open safely');
      if (/^https:\/\/(www\.)?tiwall\.com\//.test(item.url)) {
        assert(link.textContent === (document.documentElement.lang === 'fa' ? 'مشاهده در تیوال' : 'View on Tiwall'), 'Tiwall links need a clear label');
      }
    } else {
      assert(!link, 'No fabricated source link');
    }
    assert(!card.hasAttribute('aria-expanded'), 'Posters must not restore click-to-expand behavior');
    checked.push(item.id);
  }
  assert(document.documentElement.scrollWidth <= innerWidth, 'Posters/links must not cause horizontal page overflow');
  return { checked, count: checked.length };
}
