// DOM only: rendering, filters, language and theme switches. The UI is read-only.
import {
  LANGS,
  STATUSES,
  TEXT,
  TYPE_ICONS,
  typeLabel,
  statusLabel,
  genericStatusLabel,
  externalLinkLabel,
  formatDate
} from './labels.js';

let allItems = [];
let typeFilter = 'all';
let statusFilter = 'all';
let lang = 'fa';
let theme = 'light';
const expandedItems = new Set();

// --- Start ---
export function initUI(items) {
  allItems = items;
  lang = loadSetting('az-lang', LANGS, 'fa');
  theme = loadSetting('az-theme', ['light', 'dark'], systemTheme());

  attachListeners();
  applyTheme();
  applyLang(); // also builds filters and renders the list
}

export function showError() {
  const t = TEXT[loadSetting('az-lang', LANGS, 'fa')];
  document.getElementById('item-list').innerHTML =
    `<p class="list-message error-message">${t.loadError}</p>`;
}

// --- Settings (saved in the browser, so choices persist) ---
function loadSetting(key, allowed, fallback) {
  try {
    const value = localStorage.getItem(key);
    return allowed.includes(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function saveSetting(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage may be blocked; the switch still works for this visit */
  }
}

function systemTheme() {
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// --- Theme ---
function applyTheme() {
  document.documentElement.dataset.theme = theme;
  markActive('theme-toggle', theme);
}

// Highlight the active half of a two-option switch (fa | en, light | dark)
function markActive(buttonId, value) {
  document.querySelectorAll(`#${buttonId} [data-value]`).forEach((el) => {
    el.classList.toggle('active', el.dataset.value === value);
  });
}

// Persian users see the Persian title/note when available
function localized(item, field) {
  return (lang === 'fa' && item[`${field}_fa`]) || item[field] || '';
}

// [main, other]: main is the name in the UI language, other is the name in the other language
function titlePair(item) {
  const en = item.title || '';
  const fa = item.title_fa || '';
  const [main, other] = lang === 'fa' ? [fa, en] : [en, fa];
  return main ? [main, other] : [other, ''];
}

// --- Language ---
function applyLang() {
  const t = TEXT[lang];
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'fa' ? 'rtl' : 'ltr';
  document.title = t.pageTitle;

  // Static texts marked with data-i18n="key" in index.html
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t[el.dataset.i18n];
  });

  const langBtn = document.getElementById('lang-toggle');
  markActive('lang-toggle', lang);
  langBtn.title = t.switchLangTitle;
  document.getElementById('theme-toggle').title = t.switchTheme;
  document.getElementById('type-filter').setAttribute('aria-label', t.typeNav);
  document.getElementById('status-filter').setAttribute('aria-label', t.statusNav);
  document.getElementById('mobile-type-filter').setAttribute('aria-label', t.typeNav);
  document.getElementById('mobile-status-filter').setAttribute('aria-label', t.statusNav);

  buildFilters();
  render();
}

// --- Events (registered once) ---
function attachListeners() {
  document.getElementById('lang-toggle').addEventListener('click', () => {
    lang = lang === 'fa' ? 'en' : 'fa';
    saveSetting('az-lang', lang);
    applyLang();
  });

  document.getElementById('theme-toggle').addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    saveSetting('az-theme', theme);
    applyTheme();
  });

  onFilterClick('type-filter', (v) => (typeFilter = v));
  onFilterClick('status-filter', (v) => (statusFilter = v));
  onFilterChange('mobile-type-filter', (v) => (typeFilter = v));
  onFilterChange('mobile-status-filter', (v) => (statusFilter = v));

  const list = document.getElementById('item-list');
  list.addEventListener('click', onRowActivate);
  list.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') onRowActivate(event);
  });
}

function onFilterClick(navId, setValue) {
  document.getElementById(navId).addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-btn');
    if (!btn) return;
    setValue(btn.dataset.value);
    buildFilters();
    render();
  });
}

// --- Filters ---
function onFilterChange(selectId, setValue) {
  document.getElementById(selectId).addEventListener('change', (event) => {
    setValue(event.target.value);
    buildFilters();
    render();
  });
}

function buildFilters() {
  // Types come from the data itself, so a new type appears automatically
  const types = [...new Set(allItems.map((i) => i.type).filter(Boolean))];
  fillNav('type-filter', ['all', ...types], typeFilter, (v) =>
    v === 'all' ? TEXT[lang].all : typeLabel(v, lang)
  );
  fillNav('status-filter', ['all', ...STATUSES], statusFilter, (v) =>
    v === 'all' ? TEXT[lang].all : genericStatusLabel(v, lang)
  );
  fillSelect('mobile-type-filter', ['all', ...types], typeFilter, (v) =>
    v === 'all' ? TEXT[lang].allTypes : typeLabel(v, lang)
  );
  fillSelect('mobile-status-filter', ['all', ...STATUSES], statusFilter, (v) =>
    v === 'all' ? TEXT[lang].allStatuses : genericStatusLabel(v, lang)
  );
}

function fillSelect(selectId, values, selected, labelOf) {
  const select = document.getElementById(selectId);
  select.innerHTML = values.map(v =>
    `<option value="${esc(v)}">${esc(labelOf(v))}</option>`
  ).join('');
  select.value = selected;
  select.classList.toggle('is-filtered', selected !== 'all');
}

function fillNav(navId, values, selected, labelOf) {
  document.getElementById(navId).innerHTML = values
    .map(
      (v) =>
        `<button class="filter-btn${v === selected ? ' active' : ''}" data-value="${esc(v)}" type="button">${esc(labelOf(v))}</button>`
    )
    .join('');
}

function getVisibleItems() {
  return allItems
    .filter((i) => typeFilter === 'all' || i.type === typeFilter)
    .filter((i) => statusFilter === 'all' || i.status === statusFilter)
    .sort((a, b) => (b.created_at || '').localeCompare(a.created_at || ''));
}

// --- Rendering ---
function render() {
  const items = getVisibleItems();
  document.getElementById('item-list').innerHTML = items.length
    ? items.map(createCard).join('')
    : `<p class="list-message empty-message">${TEXT[lang].empty}</p>`;
  document.getElementById('result-count').textContent =
    `${items.length.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US')} ${TEXT[lang].count}`;
}

function createCard(item) {
  const t = TEXT[lang];
  const isTheatre = item.type === 'theatre';
  const expanded = !isTheatre && expandedItems.has(item.id);
  const [mainRaw, otherRaw] = titlePair(item);
  const title = esc(mainRaw || t.untitled);
  const subtitle = mainRaw && otherRaw && otherRaw !== mainRaw ? esc(otherRaw) : '';
  const note = esc(isTheatre ? theatreSummary(item) : localized(item, 'note') || t.noDescription);
  const statusClass = 'status-' + String(item.status || '').replace(/_/g, '-');

  // url may be empty
  const link = item.url
    ? `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" class="card-link">${esc(externalLinkLabel(item.url, lang))}</a>`
    : '';

  return `
    <article class="card ${isTheatre ? 'card--theatre' : ''} ${expanded ? 'expanded' : ''}${subtitle ? ' has-subtitle' : ''}"
      data-id="${esc(item.id)}"${isTheatre ? '' : ` tabindex="0" role="button" aria-expanded="${expanded}"`}>
      ${coverHTML(item)}
      <div class="card-body">
        <div class="card-top">
          <span class="card-type">${TYPE_ICONS[item.type] || '📌'} ${esc(typeLabel(item.type, lang))}</span>
          <span class="status ${statusClass}">${esc(statusLabel(item.status, item.type, lang))}</span>
        </div>
        <h2 class="card-title">${title}</h2>
        ${subtitle ? `<p class="card-subtitle">${subtitle}</p>` : ''}
        <p class="card-note" dir="auto">${note}</p>

        <div class="card-foot">
          <span title="${esc(t.addedOn)}">${item.type === 'theatre' ? `${esc(t.addedOn)}: ` : ''}${esc(formatDate(item.created_at, lang))}</span>
          ${link}
        </div>
      </div>
    </article>`;
}

// Production metadata replaces the note, in year - venue - director order.
function theatreSummary(item) {
  const t = TEXT[lang];
  const year = Number.isInteger(item.performance_year_jalali)
    ? item.performance_year_jalali.toLocaleString(lang === 'fa' ? 'fa-IR' : 'en-US', { useGrouping: false })
    : '';
  return [
    year ? `${t.performanceYear} ${year}` : '',
    item.venue ? `${t.venue} ${item.venue}` : '',
    item.director ? `${t.director} ${item.director}` : ''
  ].filter(Boolean).join(' - ');
}

// If the image is missing or fails to load, show a neutral box with the first letter
function coverHTML(item) {
  const letter = esc(Array.from(titlePair(item)[0] || '?')[0]);
  const placeholder = `<div class="image-placeholder" aria-hidden="true">${letter}</div>`;
  if (!item.image) return placeholder;
  return `<img src="${esc(item.image)}" alt="" class="card-cover" loading="lazy"
    data-placeholder="${esc(placeholder)}" onerror="this.outerHTML=this.dataset.placeholder" />`;
}

function onRowActivate(event) {
  if (event.target.closest('a')) return; // clicking a link should not toggle the row
  const row = event.target.closest('.card[role="button"]');
  if (!row) return;
  event.preventDefault();
  const id = row.dataset.id;
  if (expandedItems.has(id)) expandedItems.delete(id);
  else expandedItems.add(id);
  render();
}

// Prevent HTML injection
function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
