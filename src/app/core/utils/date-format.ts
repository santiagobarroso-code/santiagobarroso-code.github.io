import { Lang } from '../i18n/lang';

export function yearOf(date: string): number {
  return Number(date.slice(0, 4));
}

export function formatMonthYear(date: string, lang: Lang): string {
  const [year, month] = date.split('-').map(Number);
  const value = new Date(year, month - 1, 1);
  const locale = lang === 'es' ? 'es-MX' : 'en-US';
  return new Intl.DateTimeFormat(locale, { month: 'short', year: 'numeric' })
    .format(value)
    .replace('.', '');
}