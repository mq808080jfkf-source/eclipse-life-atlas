import type { JournalEntry } from "./schema";

/** Optional personal tags for an entry. They are labels for remembering a day, nothing more. */
export const MOODS = [
  { value: "calm", ar: "هادئ", en: "Calm" },
  { value: "happy", ar: "مرتاح", en: "Happy" },
  { value: "grateful", ar: "ممتن", en: "Grateful" },
  { value: "focused", ar: "مركّز", en: "Focused" },
  { value: "excited", ar: "متحمس", en: "Excited" },
  { value: "thoughtful", ar: "متأمل", en: "Thoughtful" },
  { value: "tired", ar: "تعبان", en: "Tired" },
  { value: "low", ar: "متضايق", en: "Low" },
] as const;

export function moodLabel(value: string, tr: (ar: string, en: string) => string): string {
  const mood = MOODS.find((m) => m.value === value);
  return mood ? tr(mood.ar, mood.en) : value;
}

export const TITLE_MAX = 120;
export const BODY_MAX = 20000;

const DAY = /^\d{4}-\d{2}-\d{2}$/;
export const isDay = (value: string) => DAY.test(value) && !Number.isNaN(Date.parse(value));

/** Lowercases and folds Arabic spelling variants so search is forgiving. */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim();
}

export type JournalFilters = {
  q: string;
  mood: string;
  category: string;
  from: string;
  to: string;
};

export const NO_FILTERS: JournalFilters = { q: "", mood: "", category: "", from: "", to: "" };

export function countActiveFilters(f: JournalFilters): number {
  return [f.mood, f.category, isDay(f.from) ? f.from : "", isDay(f.to) ? f.to : ""].filter(Boolean)
    .length;
}

/** Newest first. The date range includes both ends; a reversed range is read the right way round. */
export function filterJournal(entries: JournalEntry[], filters: JournalFilters): JournalEntry[] {
  const q = normalizeText(filters.q);
  let from = isDay(filters.from) ? filters.from : "";
  let to = isDay(filters.to) ? filters.to : "";
  if (from && to && from > to) [from, to] = [to, from];

  return entries
    .filter((e) => {
      if (from && e.date < from) return false;
      if (to && e.date > to) return false;
      if (filters.mood && e.mood !== filters.mood) return false;
      if (filters.category && !e.categories.includes(filters.category)) return false;
      if (!q) return true;
      return normalizeText([e.title, e.body, ...e.categories].join("\n")).includes(q);
    })
    .sort((a, b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt));
}

export function journalCategories(entries: JournalEntry[]): string[] {
  return [...new Set(entries.flatMap((e) => e.categories))].sort((a, b) => a.localeCompare(b));
}

export function journalMoods(entries: JournalEntry[]): string[] {
  const used = new Set(entries.map((e) => e.mood).filter(Boolean));
  const known = MOODS.map((m) => m.value as string).filter((v) => used.has(v));
  const other = [...used].filter((v) => !known.includes(v)).sort();
  return [...known, ...other];
}

export type JournalDraft = Pick<JournalEntry, "title" | "body" | "date" | "mood" | "categories">;
export type JournalErrors = { body?: "required" | "long"; date?: "invalid"; title?: "long" };

export function validateJournalDraft(draft: JournalDraft): JournalErrors {
  const errors: JournalErrors = {};
  const body = draft.body.trim();
  if (!body) errors.body = "required";
  else if (body.length > BODY_MAX) errors.body = "long";
  if (!isDay(draft.date)) errors.date = "invalid";
  if (draft.title.trim().length > TITLE_MAX) errors.title = "long";
  return errors;
}
