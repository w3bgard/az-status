# AGENTS.md — Rules for editing AZ Status data

Full data model: `docs/DATA.md`.

## Golden rule

Every add, status change or delete must update `items` and `events` in `data.json` **together**.
Editing only one of them by hand is **forbidden**.

## Allowed statuses

`not_started`, `in_progress`, `completed`, `paused`, `abandoned`
(`unseen` is deprecated.) Display labels live in `js/labels.js`, not in the data.

## Item shape

`id, title, title_fa, type, status, url, note, note_fa, image, created_at`
- There is no field for the work's source language. `title` and `title_fa` are both written for every item; at least one of them must not be empty (the other may be `""` if not translated yet).
- Display rule: the main (large) name follows the UI language (fa UI → `title_fa`, en UI → `title`); the name in the other language is always shown small under it when not empty. If the UI-language name is empty, the other name is used as main. Notes follow the UI language. No automatic translation.
- `type`: `book`, `movie`, `series`, `documentary`, `podcast`, ...
- `url` and `note` may be empty. `title_fa` and `note_fa` are the Persian versions (may be empty if not translated yet); when adding an item, fill them too if possible.
- No `updated_at` field.
- Image path: `assets/images/<type>/<english-name>.jpg`

## Event shape

```json
{ "id": "ev-034", "item_id": "lib-005", "type": "status_changed",
  "at": "2026-10-17", "from": "paused", "to": "completed", "by": "hermes" }
```

- `type`: only `created`, `status_changed`, `deleted`
- `created`: no `from`; `to` is the initial status
- `deleted`: no `from` or `to`; `title` (title at deletion time) is required
- `by`: `user`, `hermes`, `ui`, `migration`
- Events are never edited or deleted. Metadata edits have no event.

## Dates and IDs

- Dates are Gregorian, `YYYY-MM-DD` (the UI converts to Jalali for Persian).
- IDs (`lib-001`, `ev-001`) are unique and **never reused** (a missing `lib-015` is normal).
- A new ID is the highest number ever used plus one, including deleted items.

## Consistency checklist (after every data edit)

1. Each item's current status equals `to` of that item's latest event.
2. Each item has one `created` event.
3. Each event points to an existing item, or the item's removal is recorded with `deleted`.
4. All IDs are unique.
5. Each item has at least one non-empty title (`title` or `title_fa`).
6. `data.json` is valid JSON.
