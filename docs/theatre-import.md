# Theatre import

Source: the user-supplied `تئاتر.xlsx`, sheet `Sheet1`.
Import date: 2026-11-07. The original workbook is not modified.

## Mapping and approved decisions

- `اجرا` → `title_fa`; `title` remains empty (the UI falls back to Persian in English mode).
- `کارگردان` → `director`; `سالن` → `venue`.
- `سال` → `performance_year_jalali`: Solar Hijri production/performance year, **not** the user's attendance year.
- All imported productions have status `completed`. URLs, images and notes are unknown and remain empty.
- `created_at` and the accompanying `created` event record the import date; no attendance day is inferred.
- Preserve the source's spelling, spacing and supplied proper names; do not silently correct names from memory.

## Reconciliation

- Source: 103 non-empty titled rows (ignoring the header and blank separator).
- Import: 99 productions, IDs `lib-036` through `lib-134`, with one new `created` event per item.
- Remove the second `در ستایش تئاتر` occurrence (source row 53); keep source row 47.
- Keep the first `تقسیم بر صفر` (source row 102); remove its repeats in rows 103–105.
- Keep both `آن سوی آیینه` productions: 1401 / تالار وحدت and 1397 / شهرزاد.
- Eight productions have no director; one (`تقسیم بر صفر`) has no year. These remain empty / null.
- All 34 pre-existing items and all 35 pre-existing events are preserved unchanged.

`tests/fixtures/theatre-import.json` contains the approved source rows, including their original Excel row numbers, for exact field-by-field regression checks.

## Checks

```sh
node --test tests/theatre-data.test.mjs
python3 -m http.server 8765 --bind 127.0.0.1
```

Open the local site in a visible browser tab, then run these from its console (repeat in both UI languages and relevant viewport sizes):

```js
const tests = await import('/tests/theatre.browser.js');
await tests.testTheatreFilters();
await tests.testTheatreSummaries();
```

The summary test checks all 99 inline metadata strings in year - venue - director order, omitted unknowns, readable text and non-expanding theatre cards. Existing book cards must still expand. Also run the existing toolbar and mobile-filter browser tests to detect regressions to scroll behavior and filter synchronization.
