import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const data = JSON.parse(readFileSync(new URL('../data.json', import.meta.url)));
const source = JSON.parse(readFileSync(new URL('./fixtures/theatre-import.json', import.meta.url)));
const theatre = data.items.filter(item => item.type === 'theatre');

test('imports every approved Excel row, preserving source values and missing metadata', () => {
  assert.equal(theatre.length, source.length);
  assert.equal(source.length, 99);
  source.forEach((row, index) => {
    const item = theatre[index];
    for (const key of ['title_fa', 'director', 'venue', 'performance_year_jalali']) {
      assert.equal(item[key], row[key], `Source row ${row.row}: ${key}`);
    }
    assert.equal(item.title, '', 'No invented English title');
    assert.equal(item.status, 'completed');
    for (const key of ['note', 'note_fa']) assert.equal(item[key], '');
    // Poster/source enrichment is checked separately against the provenance manifest.
    assert.equal(typeof item.url, 'string');
    assert.equal(typeof item.image, 'string');
    assert.match(item.created_at, /^\d{4}-\d{2}-\d{2}$/);
  });
});

test('deduplicates only the approved titles and preserves different productions', () => {
  for (const title of ['در ستایش تئاتر', 'تقسیم بر صفر']) {
    assert.equal(theatre.filter(item => item.title_fa === title).length, 1);
  }
  const mirror = theatre.filter(item => item.title_fa === 'آن سوی آیینه');
  assert.equal(mirror.length, 2);
  assert.deepEqual(mirror.map(item => item.performance_year_jalali), [1401, 1397]);
  assert.deepEqual(mirror.map(item => item.venue), ['تالار وحدت', 'شهرزاد']);
  assert.equal(theatre.find(item => item.title_fa === 'تقسیم بر صفر').performance_year_jalali, null);
});

test('all items and events have unique IDs, valid references and consistent history', () => {
  assert.equal(new Set(data.items.map(item => item.id)).size, data.items.length);
  assert.equal(new Set(data.events.map(event => event.id)).size, data.events.length);
  const itemIds = new Set(data.items.map(item => item.id));
  const deleted = new Set(data.events.filter(event => event.type === 'deleted').map(event => event.item_id));
  for (const event of data.events) {
    assert.ok(itemIds.has(event.item_id) || deleted.has(event.item_id));
    assert.ok(['created', 'status_changed', 'deleted'].includes(event.type));
  }
  for (const item of data.items) {
    assert.ok(item.title || item.title_fa);
    const history = data.events.filter(event => event.item_id === item.id);
    assert.equal(history.filter(event => event.type === 'created').length, 1);
    assert.equal(history.at(-1).to, item.status);
    if (item.type === 'theatre') {
      assert.equal(history[0].at, item.created_at, 'Creation date is import date, not a fabricated viewing date');
      assert.equal(history[0].by, 'hermes');
      assert.equal(history[0].to, 'completed');
    }
  }
});
