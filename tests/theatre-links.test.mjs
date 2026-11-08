import test from 'node:test';
import assert from 'node:assert/strict';
import * as labels from '../js/labels.js';

test('labels genuine Tiwall production links clearly in both UI languages', () => {
  assert.equal(typeof labels.externalLinkLabel, 'function', 'Link labels must distinguish Tiwall');
  assert.equal(labels.externalLinkLabel('https://www.tiwall.com/p/ghatl.emarat6', 'fa'), 'مشاهده در تیوال');
  assert.equal(labels.externalLinkLabel('https://tiwall.com/p/ansuye.ayne2', 'en'), 'View on Tiwall');
});

test('keeps other sources and lookalike domains generic', () => {
  assert.equal(typeof labels.externalLinkLabel, 'function');
  for (const url of ['https://example.com/theatre', 'https://tiwall.com.example.org/p/show', 'not-a-url', '']) {
    assert.equal(labels.externalLinkLabel(url, 'fa'), labels.TEXT.fa.openLink);
  }
});
