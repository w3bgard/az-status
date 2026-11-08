<div align="center">

# AZ Status / از وضعیت

*/ æz stætəs /*

**A simple, offline-first viewer for the status of everything you follow.**

</div>

> **Privacy:** keep this repository **private**. The data is published together with the site.

## About

AZ Status shows the status of books, movies, series, documentaries, podcasts and more. The main question: *"What's the status?"* (از وضعیت چی خبر؟)

It does not manage your life; it makes your status clear.

## Features

- One domain, **Items**, each with a `type` (book, movie, series, documentary, podcast, ...)
- Five shared statuses: `not_started`, `in_progress`, `completed`, `paused`, `abandoned` (labels depend on the type)
- One data file, `data.json`, with `items` and `events` (change history)
- Read-only card grid with filters by type and status (responsive: phone, tablet, desktop)
- **fa | en** language switch; Persian is RTL, shows Persian notes (`note_fa`) and Jalali (Shamsi) dates. The main title follows the UI language; the other-language title appears small under it when not empty
- **dark | light** theme switch (remembered in the browser)
- The header keeps the same layout when the language changes
- Desktop first, responsive on mobile
- Fully offline: no CDN, no external fonts or images

## Tech

HTML, CSS and JavaScript (ES Modules). No framework, no server, no Node. Deployable as a static site (GitHub Pages or Vercel).

## Quick start

ES Modules and `fetch` do not work when you double-click `index.html` (`file://`). For local testing:

1. Install the **Live Server** extension in Cursor.
2. Right-click `index.html` and choose **Open with Live Server**.

Live Server is only a testing tool, not part of the project.

## Folder structure

```
index.html        page skeleton
data.json         items + events
css/              variables (tokens + light/dark colors), base, header, toolbar, cards, responsive
js/               main.js (start), ui.js (DOM), labels.js (texts, dates)
assets/           fonts/ (Vazirmatn, local), images/<type>/
docs/             PROJECT.md, DATA.md, az-status.md
CLAUDE.md         rules for agents editing data.json
```

## Docs

- [`CLAUDE.md`](CLAUDE.md): rules and checklist for editing data
- [`docs/DATA.md`](docs/DATA.md): items, statuses, events
- [`docs/PROJECT.md`](docs/PROJECT.md): background, philosophy, code layout
- [`docs/az-status.md`](docs/az-status.md): personal context (AZ Context)

## Roadmap

Later, not built yet: in-app AI, online backend (e.g. Supabase), add/edit buttons in the UI, `store.js`, `validate.js`.
