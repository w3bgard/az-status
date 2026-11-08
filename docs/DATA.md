# Data Model

Single source of truth for the structure of `data.json`: items, statuses and events.
Editing rules for agents live in `../CLAUDE.md`.

## File layout

`data.json` has two sections:

```json
{
  "items": [ ... ],
  "events": [ ... ]
}
```

The structure is flat and simple on purpose, so each section can later become a database table.

## Items

| Field | Notes |
|---|---|
| `id` | Unique, e.g. `lib-001`. Never reused (a missing `lib-015` is fine). |
| `title` | English title of the work. |
| `title_fa` | Persian title of the work. |
| `type` | `book`, `movie`, `series`, `documentary`, `podcast`, `theatre`, ... |
| `status` | One of the five statuses below. |
| `url` | Optional, may be empty. |
| `note` | Optional, may be empty. |
| `note_fa` | Optional Persian note, shown when the UI is Persian. Falls back to `note` if empty. |
| `image` | `assets/images/<type>/<english-name>.jpg`. The file may not exist yet; the UI shows a neutral box with the first letter. |
| `created_at` | Gregorian date, `YYYY-MM-DD`. |
| `director` | Optional theatre metadata: director's name, preserved as supplied; `""` if unknown. |
| `venue` | Optional theatre metadata: performance venue, preserved as supplied; `""` if unknown. |
| `performance_year_jalali` | Optional theatre metadata: integer Solar Hijri production/performance year; `null` if unknown. It is **not** a viewing year or a Gregorian date. |

There is no `updated_at`: the last change is derived from events.

### Theatre productions

- A theatre item represents a particular production. The same title can have separate items for different years/venues.
- Attended productions use `completed` (دیده‌شده / Watched), sharing the existing watch status labels.
- Theatre cards do not expand on click. Their note line is replaced by production metadata in **year - venue - director** order, with translated labels and unknown fields omitted. The text can wrap on narrow screens so metadata remains readable without opening a panel. Other item types retain their existing expansion behavior.
- The performance year remains Solar Hijri in both UI languages; the English label explicitly says `(SH)`. Only its digit shapes change with the UI language.
- `created_at` and the `created` event's `at` record the import/addition date, not an invented attendance date. Theatre cards label this as Date added / تاریخ ثبت.
- Untranslated names are not fabricated: `title` may be empty and the Persian `title_fa` is then used in both UI languages. Director and venue names retain their source spelling. No metadata row is shown for unknown values.

### Names and language

- `title` and `title_fa` are the same work's name in two languages. The data does not record which one is the original.
- At least one of them must not be empty; the other may be `""` (not translated yet).
- The UI shows the name in the UI language large (fa → `title_fa`, en → `title`), and the other-language name small under it when that field is not empty. If the UI-language name is empty, the other name is shown as main.
- The note follows the UI language (`note_fa` for Persian, `note` for English); if that field is empty the other one is shown.
- Editing names or notes has no event.

## Statuses

One shared set for every type.

| Stored value | Meaning |
|---|---|
| `not_started` | Not started yet |
| `in_progress` | In progress |
| `completed` | Completed |
| `paused` | Unfinished, intend to return |
| `abandoned` | Dropped, no intent to return |

`unseen` is deprecated and replaced by `not_started`.

Display labels depend on language and type, and live in `js/labels.js` (not in the data):

| Value | Book (en / fa) | Movie, series, documentary (en / fa) | Podcast (en / fa) |
|---|---|---|---|
| `not_started` | Not read / نخوانده | Not watched / ندیده | Not listened / نشنیده |
| `in_progress` | Reading / در حال خواندن | Watching / در حال دیدن | Listening / در حال شنیدن |
| `completed` | Read / خوانده‌شده | Watched / دیده‌شده | Listened / شنیده‌شده |
| `paused` | Paused / متوقف | Paused / متوقف | Paused / متوقف |
| `abandoned` | Abandoned / رهاشده | Abandoned / رهاشده | Abandoned / رهاشده |

The status filter buttons use generic labels: Not started, In progress, Completed, Paused, Abandoned.

## Events

Each event is a permanent line in the history ledger. **Events are never edited or deleted.**

| `type` | Recorded when |
|---|---|
| `created` | An item is added |
| `status_changed` | An item's status changes |
| `deleted` | An item is removed |

| Field | Notes |
|---|---|
| `id` | `ev-001`, `ev-002`, ... unique |
| `item_id` | The item concerned |
| `type` | `created`, `status_changed` or `deleted` |
| `at` | `YYYY-MM-DD` |
| `from` | Previous status. Omit for `created`. |
| `to` | New status. For `created`, the initial status. Omit for `deleted`. |
| `by` | `user`, `hermes`, `ui` or `migration` |
| `title` | `deleted` only: the item's title at deletion time |

```json
{ "id": "ev-001", "item_id": "lib-001", "type": "created",
  "at": "2026-03-25", "to": "completed", "by": "migration" }

{ "id": "ev-034", "item_id": "lib-005", "type": "status_changed",
  "at": "2026-10-17", "from": "not_started", "to": "completed", "by": "hermes" }

{ "id": "ev-035", "item_id": "lib-010", "type": "deleted",
  "at": "2026-10-18", "title": "Example Title", "by": "user" }
```

Notes:
- Editing metadata (note, url, ...) has no event for now.
- The `created` events with `by: "migration"` are only a starting point; real history before the migration is unknown.
- Exact time of day is not recorded.

## Golden rule

Every add, status change or delete must update `items` **and** append an event, together. Changing only one makes the statistics (derived from events) silently wrong. The consistency checklist is in `../CLAUDE.md`.

## Dates in the UI

Full dates (`created_at`, event `at`) are always stored as Gregorian dates. In Persian the UI shows the Jalali (Shamsi) date, converted in the browser with `Intl` (no library, works offline). In English the ISO date is shown as is. The separate `performance_year_jalali` field is already a Solar Hijri year and must not be passed through the full-date conversion.
