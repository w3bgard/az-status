# Project Background

Why AZ Status exists, what it values, and how it is built. For data see `DATA.md`.

## Why

AZ Status started from a personal need: mental and practical scatter across things I follow (books, movies, series, and more). Existing tools are either too complex (a grown Notion workspace) or too simple and fragile (checklists, notes, to-do apps).

It aims to be a tool that is:
- simple, clear and minimal
- usable every day
- able to grow gradually without losing its core
- AI-friendly and offline-first

It is not meant to be everything. It makes **status** clear.

> AZ Status does not manage life; it makes status clear.

## The question it answers

- What do I have?
- Which are done, which are not?
- Which are in progress, paused or abandoned?

In short: "What's the status?" (از وضعیت چی خبر؟)

## Design philosophy

1. **Status first.** Status matters more than details; details show only on demand.
2. **One domain, many types.** A single list of items; each has a `type`. One status set for all.
3. **Offline-first.** Local data in one `data.json`; no CDN, external font or image; no accounts, sync or cloud.
4. **AI-ready, not AI-dependent.** The tool works fully without AI. Agents (Hermes, Cursor) may edit the data following `CLAUDE.md`.
5. **Explainable choices.** Every decision should be easy to explain; documentation is as much as needed, no more.

## UI

- Desktop first; mobile is for viewing, with a responsive layout.
- Read-only for now: a card grid (1 column on phones, 2-3 on larger screens), filter chips by type and status, tap a card to expand its note.
- Bilingual (Persian / English) with an `fa | en` switch; Persian is RTL, shows Persian notes (`note_fa`) and Jalali dates. The main title follows the UI language; the other-language title appears small under it when not empty. The header layout stays fixed when the language changes.
- Light and dark themes with a `dark | light` switch; the choice is remembered in the browser.
- The UI serves the data, not the other way around.

## Technology

- HTML, CSS and JavaScript (ES Modules), no framework, no server, no Node.
- Static site, deployable on GitHub Pages or Vercel.
- Local testing with the Live Server extension (a testing tool only).
- Python is not part of the project.

### Code layout

| File | Role |
|---|---|
| `index.html` | Page skeleton; static texts use `data-i18n` keys |
| `js/main.js` | Start: load `data.json`, start the UI |
| `js/ui.js` | DOM only: rendering, filters, language and theme switches |
| `js/labels.js` | Texts only: UI strings, type and status labels, date formatting |
| `css/variables.css` | All design tokens: font, spacing, sizes, blur, and every color for the light and dark themes |
| `css/base.css` | Reset, body, page container, footer |
| `css/header.css` | Slim sticky top bar and the language and theme switches |
| `css/toolbar.css` | Filter chips and result count |
| `css/cards.css` | Item cards (grid), status badges |
| `css/responsive.css` | Tablet and phone sizes |

## Relation to AZ Arch

AZ Status is developed independently. It is designed so it could become an internal tool of AZ Arch, or a general tool for AZ Arch users, helping to build context for AI interactions. Integration is possible later, but no dependency exists from the start.

## Out of scope for now

In-app AI, online backend (e.g. Supabase), accounts, add/edit buttons in the UI, `store.js`, `validate.js`, a logo, an `updated_at` field, events for metadata edits. Each may be added later, only by a new decision.

Possible later directions (no timeline): richer search, status-based suggestions, AI context export, optional sync.
