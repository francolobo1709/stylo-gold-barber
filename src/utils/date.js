const ES_AR = 'es-AR';
const WEEKDAY_LABELS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
const MONTH_LABELS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

function pad2(value) {
  return String(value).padStart(2, '0');
}

/**
 * Devuelve la fecha local en formato YYYY-MM-DD sin pasar por UTC.
 */
export function toLocalDateKey(date = new Date()) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function parseLocalDateKey(key) {
  if (!key || typeof key !== 'string') return null;
  const [year, month, day] = key.split('-').map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

export function startOfLocalDay(date = new Date()) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addLocalDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export function compareLocalDateKeys(a, b) {
  if (a === b) return 0;
  return a < b ? -1 : 1;
}

export function formatFullDateEsAR(date) {
  return new Intl.DateTimeFormat(ES_AR, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function formatMonthYearEsAR(year, monthIndex) {
  return new Intl.DateTimeFormat(ES_AR, {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, monthIndex, 1));
}

export function getMonthLabel(monthIndex) {
  return MONTH_LABELS[monthIndex] ?? '';
}

export function getMonthLabels() {
  return MONTH_LABELS;
}

export function getWeekdayLabels() {
  return WEEKDAY_LABELS;
}

/**
 * Construye las celdas del mes con semanas que comienzan el lunes.
 * Usa fechas locales y contempla meses de 28, 29, 30 y 31 días.
 */
export function getMonthGrid(year, monthIndex) {
  const firstWeekday = new Date(year, monthIndex, 1).getDay(); // 0 domingo
  const leadingEmpty = (firstWeekday + 6) % 7;
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < leadingEmpty; i += 1) cells.push(null);
  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(new Date(year, monthIndex, day));
  }
  while (cells.length % 7 !== 0) cells.push(null);

  return cells;
}
