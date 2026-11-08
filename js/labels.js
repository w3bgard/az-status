// Texts only: UI strings, type labels, status labels (Persian + English),
// plus date formatting. Stored values in data.json are always English.

export const LANGS = ['fa', 'en'];
export const STATUSES = ['not_started', 'in_progress', 'completed', 'paused', 'abandoned'];

// --- UI strings ---
export const TEXT = {
  fa: {
    pageTitle: 'از وضعیت | AZ Status',
    title: 'از وضعیت',
    footer: 'AZ Status — ابزار آفلاین وضعیت آیتم‌ها',
    all: 'همه',
    typeNav: 'فیلتر نوع',
    statusNav: 'فیلتر وضعیت',
    allTypes: 'همهٔ آیتم‌ها',
    allStatuses: 'همهٔ وضعیت‌ها',
    empty: 'آیتمی پیدا نشد.',
    count: 'مورد',
    loadError: 'بارگذاری داده ناموفق بود.',
    noDescription: 'بدون توضیح',
    untitled: 'بدون عنوان',
    openLink: 'باز کردن لینک',
    openTiwall: 'مشاهده در تیوال',
    unknown: 'نامشخص',
    director: 'کارگردان',
    venue: 'سالن',
    performanceYear: 'سال',
    addedOn: 'تاریخ ثبت',
    switchLangTitle: 'تغییر زبان به انگلیسی',
    switchTheme: 'تغییر تم'
  },
  en: {
    pageTitle: 'AZ Status',
    title: 'AZ Status',
    footer: 'AZ Status — Offline item status tracker',
    all: 'All',
    typeNav: 'Type filter',
    statusNav: 'Status filter',
    allTypes: 'All types',
    allStatuses: 'All statuses',
    empty: 'No items found.',
    count: 'items',
    loadError: 'Failed to load data.',
    noDescription: 'No description',
    untitled: 'Untitled',
    openLink: 'Open link',
    openTiwall: 'View on Tiwall',
    unknown: 'Unknown',
    director: 'Director',
    venue: 'Venue',
    performanceYear: 'Year (SH)',
    addedOn: 'Date added',
    switchLangTitle: 'Switch language to Persian',
    switchTheme: 'Toggle theme'
  }
};

// --- Type labels ---
const TYPE_LABELS = {
  fa: { book: 'کتاب', movie: 'فیلم', series: 'سریال', documentary: 'مستند', podcast: 'پادکست', theatre: 'تئاتر' },
  en: { book: 'Book', movie: 'Movie', series: 'Series', documentary: 'Documentary', podcast: 'Podcast', theatre: 'Theatre' }
};

export const TYPE_ICONS = {
  book: '📖',
  movie: '🎬',
  series: '📺',
  documentary: '📽️',
  podcast: '🎧',
  theatre: '🎭'
};

// --- Status labels: depend on language and type group (book / podcast / watch) ---
const STATUS_LABELS = {
  fa: {
    book: { not_started: 'نخوانده', in_progress: 'در حال خواندن', completed: 'خوانده‌شده', paused: 'متوقف', abandoned: 'رهاشده' },
    podcast: { not_started: 'نشنیده', in_progress: 'در حال شنیدن', completed: 'شنیده‌شده', paused: 'متوقف', abandoned: 'رهاشده' },
    watch: { not_started: 'ندیده', in_progress: 'در حال دیدن', completed: 'دیده‌شده', paused: 'متوقف', abandoned: 'رهاشده' },
    generic: { not_started: 'شروع‌نشده', in_progress: 'در حال انجام', completed: 'تمام‌شده', paused: 'متوقف', abandoned: 'رهاشده' }
  },
  en: {
    book: { not_started: 'Not read', in_progress: 'Reading', completed: 'Read', paused: 'Paused', abandoned: 'Abandoned' },
    podcast: { not_started: 'Not listened', in_progress: 'Listening', completed: 'Listened', paused: 'Paused', abandoned: 'Abandoned' },
    watch: { not_started: 'Not watched', in_progress: 'Watching', completed: 'Watched', paused: 'Paused', abandoned: 'Abandoned' },
    generic: { not_started: 'Not started', in_progress: 'In progress', completed: 'Completed', paused: 'Paused', abandoned: 'Abandoned' }
  }
};

export function typeLabel(type, lang) {
  return TYPE_LABELS[lang][type] || type || TEXT[lang].unknown;
}

export function externalLinkLabel(url, lang) {
  try {
    const host = new URL(url).hostname;
    if (host === 'tiwall.com' || host === 'www.tiwall.com') return TEXT[lang].openTiwall;
  } catch {
    // Unknown or missing URLs keep the generic label.
  }
  return TEXT[lang].openLink;
}

export function statusLabel(status, type, lang) {
  const group = type === 'book' ? 'book' : type === 'podcast' ? 'podcast' : 'watch';
  return STATUS_LABELS[lang][group][status] || status || TEXT[lang].unknown;
}

// Used by the status filter buttons (not tied to one type)
export function genericStatusLabel(status, lang) {
  return STATUS_LABELS[lang].generic[status] || status;
}

// --- Dates ---
// Data stores Gregorian "YYYY-MM-DD". In Persian we show the Jalali (Shamsi) date,
// converted by the browser's built-in Intl (works offline, no library needed).
export function formatDate(isoDate, lang) {
  if (!isoDate) return '';
  if (lang !== 'fa') return isoDate;
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  // Use UTC at noon so the time zone can never shift the day
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  return new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'UTC'
  }).format(date);
}
