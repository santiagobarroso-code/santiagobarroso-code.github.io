import { formatMonthYear, yearOf } from './date-format';

describe('date-format', () => {
  it('extracts the year', () => {
    expect(yearOf('2026-08')).toBe(2026);
  });

  it('formats month and year in English', () => {
    expect(formatMonthYear('2026-08', 'en')).toBe('Aug 2026');
  });

  it('formats month and year in Spanish', () => {
    expect(formatMonthYear('2025-06', 'es').toLowerCase()).toContain('2025');
  });
});