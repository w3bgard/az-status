# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

AZ Status: a static, offline-first, read-only viewer for the status of books, movies, series, theatre, etc. Plain HTML/CSS/ES Modules — no framework, no bundler, no `package.json`, no CDN or external assets. Keep it that way. The repo is meant to stay private (data ships with the site).

## Running and testing

- **Serve**: ES modules and `fetch('./data.json')` fail on `file://`. Use any static server (e.g. VS Code Live Server, or `python3 -m http.server`) and open `index.html`.
- **Data tests (Node, no deps)**: `node --test tests/*.test.mjs` runs all Node tests (plain `node --test tests/` fails on Node 22); single file: `node --test tests/theatre-data.test.mjs`.
- **Browser tests** (`tests/*.browser.js`) are ES modules that must run inside the served page, e.g. in the devtools console: `await (await import('/tests/toolbar.browser.js')).runToolbarTests()`. Other files export their own `test*`/`run*` functions. They are not run by Node.
- No linter or build step.

## Architecture

- `data.json` — the only data source: `{ items, events }`. `js/main.js` fetches it and passes `items` to `initUI` (`js/ui.js`, card grid + filters + lang/theme) and then `initToolbar` (`js/toolbar.js`, hide-on-scroll-down / reveal-on-scroll-up toolbar). `events` are not rendered by the UI currently; they are history for the data model.
- `js/labels.js` — all UI strings (fa/en), status labels (which vary by item type) and Jalali date conversion. Labels never live in the data.
- `css/` — `variables.css` (tokens + light/dark palettes), then base, header, toolbar, cards, responsive.
- Bilingual behaviour: Persian UI is RTL; the main title and notes follow the UI language, with the other-language title shown small underneath (rules under "Editing data" below). No auto-translation.
- Theatre items carry extra fields (`director`, `venue`, `performance_year_jalali`) rendered inline as a summary line in `.card-note` (no expandable panel). Import provenance is in `docs/theatre-import.md`; `tests/fixtures/theatre-import.json` is the source-of-truth fixture the data tests compare against.

## Editing data (critical)

Full model: `docs/DATA.md`.

**Golden rule:** every add, status change or delete must update `items` and `events` in `data.json` **together**. Editing only one by hand is forbidden.

**Statuses:** `not_started`, `in_progress`, `completed`, `paused`, `abandoned` (`unseen` is deprecated). Display labels live in `js/labels.js`, not in the data.

**Item shape:** `id, title, title_fa, type, status, url, note, note_fa, image, created_at`
- No source-language field. Write both `title` and `title_fa`; at least one must be non-empty (the other may be `""`).
- Display: main (large) name follows the UI language (fa → `title_fa`, en → `title`); the other-language name is shown small beneath when non-empty; if the UI-language name is empty, the other becomes main. Notes follow the UI language (`note_fa` for fa). No auto-translation.
- `type`: `book`, `movie`, `series`, `documentary`, `podcast`, `theatre`, ...
- `url`, `note` may be empty; `title_fa`/`note_fa` may be empty but fill them when adding if possible.
- No `updated_at`.
- Theatre may also have `director`, `venue` (source names, `""` if unknown) and `performance_year_jalali` (integer Solar Hijri production year, `null` if unknown). It is not an attendance date; never convert it into a fabricated Gregorian day.
- Image path: `assets/images/<type>/<english-name>.jpg`. Theatre posters are the exception: optimized WebP (≤480×720, ≤150 KiB) in `assets/images/theatre/`, each with a provenance record in `docs/theatre-posters.json` (checked by `tests/theatre-posters.test.mjs`); unresolved ones keep `image: ""` with an explanatory note, never a substitute.

**Event shape:** `{ "id": "ev-034", "item_id": "lib-005", "type": "status_changed", "at": "2026-10-17", "from": "paused", "to": "completed", "by": "hermes" }`
- `type`: only `created` (no `from`; `to` = initial status), `status_changed`, `deleted` (no `from`/`to`; `title` at deletion time required).
- `by`: `user`, `hermes`, `ui`, `migration`.
- Events are never edited or deleted. Metadata edits produce no event.

**Dates and IDs:** dates are Gregorian `YYYY-MM-DD` (UI converts to Jalali for fa). IDs (`lib-001`, `ev-001`) are unique and never reused; new ID = highest number ever used (including deleted items) + 1.

**Consistency checklist (after every data edit; also run `node --test tests/*.test.mjs`):**
1. Each item's status equals `to` of its latest event.
2. Each item has exactly one `created` event.
3. Each event points to an existing item, or the item's removal is recorded with `deleted`.
4. All IDs unique.
5. Each item has at least one non-empty title.
6. `data.json` is valid JSON.
