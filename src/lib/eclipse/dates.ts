import type { Lang } from "./schema";

const pad = (n: number) => String(n).padStart(2, "0");

export function toDay(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function today(): string {
  return toDay(new Date());
}

export function shiftDay(dayStr: string, delta: number): string {
  const d = parseDay(dayStr);
  d.setDate(d.getDate() + delta);
  return toDay(d);
}

export function parseDay(dayStr: string): Date {
  const [y, m, d] = dayStr.split("-").map(Number);
  return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1);
}

const locale = (lang: Lang) => (lang === "ar" ? "ar-IQ-u-nu-latn" : "en-GB");

export function formatDay(
  dayStr: string,
  lang: Lang,
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" },
): string {
  if (!dayStr) return "";
  return new Intl.DateTimeFormat(locale(lang), options).format(parseDay(dayStr));
}
