const JAKARTA_TIME_ZONE = "Asia/Jakarta";

const SHORT_MONTHS_ID = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "Mei",
  "Jun",
  "Jul",
  "Agu",
  "Sep",
  "Okt",
  "Nov",
  "Des",
] as const;

export type ScheduleStatus = "upcoming" | "ongoing" | "completed";

export function getJakartaDateIso(date: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: JAKARTA_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";

  return `${year}-${month}-${day}`;
}

export function getYearFromIso(isoDate: string): number {
  const year = Number(isoDate.slice(0, 4));
  return Number.isFinite(year) ? year : 2026;
}

function parseIsoParts(isoDate: string): {
  year: number;
  month: number;
  day: number;
} {
  const [y, m, d] = isoDate.split("-").map(Number);
  return {
    year: Number.isFinite(y) ? y : 2026,
    month: Number.isFinite(m) && m >= 1 && m <= 12 ? m : 1,
    day: Number.isFinite(d) && d >= 1 && d <= 31 ? d : 1,
  };
}

export function formatDayMonthYearId(isoDate: string): string {
  const { year, month, day } = parseIsoParts(isoDate);
  return `${day} ${SHORT_MONTHS_ID[month - 1]} ${year}`;
}

export function getScheduleStatus(
  todayIso: string,
  startDate: string,
  endDate?: string
): ScheduleStatus {
  if (todayIso < startDate) {
    return "upcoming";
  }
  if (!endDate || todayIso <= endDate) {
    return "ongoing";
  }
  return "completed";
}

export function formatDateRangeId(
  startDate: string,
  endDate?: string,
  status?: ScheduleStatus
): string {
  const start = parseIsoParts(startDate);
  const startMonth = SHORT_MONTHS_ID[start.month - 1];

  if (status === "ongoing" || !endDate) {
    return `${startMonth} ${start.year} — Sekarang`;
  }

  const end = parseIsoParts(endDate);
  const endMonth = SHORT_MONTHS_ID[end.month - 1];

  if (start.year === end.year) {
    return `${startMonth} — ${endMonth} ${end.year}`;
  }

  return `${startMonth} ${start.year} — ${endMonth} ${end.year}`;
}

export function isDateExpired(todayIso: string, expiresAt?: string): boolean {
  if (!expiresAt) return false;
  return todayIso > expiresAt;
}
