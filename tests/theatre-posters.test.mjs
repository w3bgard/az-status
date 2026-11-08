import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('../', import.meta.url);
const data = JSON.parse(readFileSync(new URL('data.json', root)));
const theatre = data.items.filter(item => item.type === 'theatre');
const manifestUrl = new URL('docs/theatre-posters.json', root);
const manifest = existsSync(manifestUrl) ? JSON.parse(readFileSync(manifestUrl)) : [];

test('accounts for every production with a source or an explicit unresolved explanation', () => {
  assert.equal(manifest.length, theatre.length, 'Every production must have a research outcome');
  assert.equal(new Set(manifest.map(record => record.id)).size, theatre.length);
  for (const item of theatre) {
    const record = manifest.find(record => record.id === item.id);
    assert.ok(record, item.id);
    assert.equal(record.expected_year_jalali, item.performance_year_jalali);
    assert.equal(record.image, item.image);
    assert.equal(record.tiwall_url || '', /^https:\/\/(www\.)?tiwall\.com\//.test(item.url) ? item.url : '');
    if (!item.image) assert.ok(record.notes, 'An unresolved poster needs an explanation, not a fabricated substitute');
  }
});

test('verified posters are optimized local WebP files with traceable sources', () => {
  assert.ok(manifest.some(record => record.image), 'No production posters have been installed yet');
  for (const record of manifest.filter(record => record.image)) {
    assert.equal(record.status, 'verified');
    assert.ok(record.source_url && record.poster_url && record.evidence);
    assert.match(record.image, /^assets\/images\/theatre\/[a-z0-9-]+\.webp$/);
    const path = new URL(record.image, root);
    const bytes = readFileSync(path);
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
    assert.equal(statSync(path).size, record.bytes);
    assert.equal(createHash('sha256').update(bytes).digest('hex'), record.sha256);
    assert.ok(record.width <= 480 && record.height <= 720, 'Posters must be sized for cards, not unbounded originals');
    assert.ok(record.width > 0 && record.height > 0);
    assert.ok(record.bytes <= 150 * 1024, 'Each optimized poster must remain under 150KiB');
  }
});
