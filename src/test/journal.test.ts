import { describe, expect, it } from "vitest";

import {
  countActiveFilters,
  filterJournal,
  journalCategories,
  NO_FILTERS,
  validateJournalDraft,
} from "@/lib/eclipse/journal";
import type { JournalEntry } from "@/lib/eclipse/schema";

const entry = (id: string, over: Partial<JournalEntry>): JournalEntry => ({
  id,
  createdAt: `2026-01-01T00:00:0${id}.000Z`,
  updatedAt: "2026-01-01T00:00:00.000Z",
  demo: false,
  title: "",
  body: "",
  date: "2026-01-10",
  mood: "",
  categories: [],
  ...over,
});

const entries = [
  entry("1", {
    title: "المكتبة",
    body: "قرأت كتاب جديد",
    date: "2026-01-05",
    mood: "calm",
    categories: ["قراءة"],
  }),
  entry("2", {
    title: "Exam day",
    body: "Finished the maths exam",
    date: "2026-01-12",
    mood: "tired",
    categories: ["دراسة"],
  }),
  entry("3", {
    title: "",
    body: "مشيت بالحديقة",
    date: "2026-01-20",
    mood: "calm",
    categories: ["أفكار", "قراءة"],
  }),
];
const ids = (list: JournalEntry[]) => list.map((e) => e.id);

describe("journal filters", () => {
  it("lists every entry newest first when nothing is filtered", () => {
    expect(ids(filterJournal(entries, NO_FILTERS))).toEqual(["3", "2", "1"]);
  });

  it("searches title, body and categories, ignoring case and Arabic spelling variants", () => {
    expect(ids(filterJournal(entries, { ...NO_FILTERS, q: "EXAM" }))).toEqual(["2"]);
    expect(ids(filterJournal(entries, { ...NO_FILTERS, q: "المكتبه" }))).toEqual(["1"]);
    expect(ids(filterJournal(entries, { ...NO_FILTERS, q: "دراسة" }))).toEqual(["2"]);
  });

  it("includes both ends of the date range and accepts a reversed range", () => {
    expect(
      ids(filterJournal(entries, { ...NO_FILTERS, from: "2026-01-05", to: "2026-01-12" })),
    ).toEqual(["2", "1"]);
    expect(
      ids(filterJournal(entries, { ...NO_FILTERS, from: "2026-01-12", to: "2026-01-05" })),
    ).toEqual(["2", "1"]);
    expect(ids(filterJournal(entries, { ...NO_FILTERS, from: "2026-01-13" }))).toEqual(["3"]);
  });

  it("combines mood and category filters", () => {
    expect(ids(filterJournal(entries, { ...NO_FILTERS, mood: "calm" }))).toEqual(["3", "1"]);
    expect(ids(filterJournal(entries, { ...NO_FILTERS, mood: "calm", category: "أفكار" }))).toEqual(
      ["3"],
    );
    expect(
      ids(filterJournal(entries, { ...NO_FILTERS, mood: "tired", category: "قراءة" })),
    ).toEqual([]);
  });

  it("ignores a date that is not a real day", () => {
    expect(ids(filterJournal(entries, { ...NO_FILTERS, from: "soon" }))).toEqual(["3", "2", "1"]);
    expect(countActiveFilters({ ...NO_FILTERS, from: "soon", mood: "calm" })).toBe(1);
  });

  it("lists each category once", () => {
    expect(journalCategories(entries)).toHaveLength(3);
  });
});

describe("journal entry validation", () => {
  const draft = { title: "", body: "نص", date: "2026-01-10", mood: "", categories: [] };

  it("accepts an entry with only text and a date", () => {
    expect(validateJournalDraft(draft)).toEqual({});
  });

  it("requires text and a valid date", () => {
    expect(validateJournalDraft({ ...draft, body: "   " }).body).toBe("required");
    expect(validateJournalDraft({ ...draft, date: "" }).date).toBe("invalid");
  });

  it("rejects a title over 120 characters", () => {
    expect(validateJournalDraft({ ...draft, title: "x".repeat(121) }).title).toBe("long");
  });
});
