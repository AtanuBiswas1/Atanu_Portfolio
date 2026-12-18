export interface ExperienceRange {
  startDate: string; // Format: "YYYY-MM"
  endDate: string | null; // Format: "YYYY-MM" or null for Present
}

const MONTH_NAMES = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
] as const;

/** Converts "YYYY-MM" into a zero-based absolute month index. */
export function parseYearMonth(ym: string): number {
  const [yearStr, monthStr] = ym.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  return year * 12 + (month - 1);
}

/** Converts a Date into a zero-based absolute month index. */
export function dateToMonthIndex(date: Date): number {
  return date.getFullYear() * 12 + date.getMonth();
}

/** Calculates duration in months for a single role. */
export function calculateRoleMonths(
  range: ExperienceRange,
  now: Date = new Date()
): number {
  const start = parseYearMonth(range.startDate);
  const end = range.endDate
    ? parseYearMonth(range.endDate)
    : dateToMonthIndex(now);
  return Math.max(0, end - start);
}

/**
 * Merges overlapping [start, end] intervals and sums total experience months
 * across all listed companies.
 */
export function calculateTotalExperienceMonths(
  ranges: ExperienceRange[],
  now: Date = new Date()
): number {
  if (ranges.length === 0) return 0;

  const currentIdx = dateToMonthIndex(now);
  const intervals = ranges
    .map((item) => {
      const start = parseYearMonth(item.startDate);
      const end = item.endDate ? parseYearMonth(item.endDate) : currentIdx;
      return [start, Math.max(start, end)] as const;
    })
    .sort((a, b) => a[0] - b[0]);

  const merged: Array<[number, number]> = [];
  for (const [start, end] of intervals) {
    const last = merged[merged.length - 1];
    if (!last || start > last[1]) {
      merged.push([start, end]);
    } else {
      last[1] = Math.max(last[1], end);
    }
  }

  return merged.reduce((total, [start, end]) => total + (end - start), 0);
}

/** Formats total months into "1 Yr 8 Mos" or "1 Year 8 Months". */
export function formatDuration(
  totalMonths: number,
  variant: "short" | "long" = "short"
): string {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  const yrLabel =
    variant === "short"
      ? years === 1
        ? "Yr"
        : "Yrs"
      : years === 1
        ? "Year"
        : "Years";
  const moLabel =
    variant === "short"
      ? months === 1
        ? "Mo"
        : "Mos"
      : months === 1
        ? "Month"
        : "Months";

  if (years > 0 && months > 0) {
    return `${years} ${yrLabel} ${months} ${moLabel}`;
  }
  if (years > 0) {
    return `${years} ${yrLabel}`;
  }
  return `${months} ${moLabel}`;
}

/** Formats "2025-04" + null into "APR 2025 :: PRESENT". */
export function formatPeriodLabel(
  startDate: string,
  endDate: string | null
): string {
  const formatYm = (ym: string) => {
    const [year, month] = ym.split("-");
    const monthName = MONTH_NAMES[Math.max(0, Number(month) - 1)] ?? "JAN";
    return `${monthName} ${year}`;
  };

  return `${formatYm(startDate)} :: ${endDate ? formatYm(endDate) : "PRESENT"}`;
}
