import { useSyncExternalStore } from "react";

import { demoContent } from "./demo";
import { backupSchema, dataSchema, EMPTY_DATA, type EclipseData } from "./schema";

export const STORAGE_KEY = "eclipse:data:v1";

let state: EclipseData = EMPTY_DATA;
let loaded = false;
const listeners = new Set<() => void>();

function read(): EclipseData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      // First launch: seed a few flagged examples.
      const seeded = { ...EMPTY_DATA, ...demoContent() };
      persist(seeded);
      return seeded;
    }
    const parsed = dataSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : EMPTY_DATA;
  } catch {
    return EMPTY_DATA;
  }
}

function persist(next: EclipseData): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

function ensureLoaded() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  state = read();
  window.addEventListener("storage", (e) => {
    if (e.key !== STORAGE_KEY) return;
    state = read();
    listeners.forEach((l) => l());
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  ensureLoaded();
  return state;
}

export function useData(): EclipseData {
  return useSyncExternalStore(subscribe, getSnapshot, () => EMPTY_DATA);
}

const noop = () => () => {};
/** False on the server and during hydration, true afterwards. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}

/** Applies a change and saves it. Returns false when the browser refused to store it. */
export function update(fn: (data: EclipseData) => EclipseData): boolean {
  ensureLoaded();
  state = fn(state);
  const ok = persist(state);
  listeners.forEach((l) => l());
  return ok;
}

export function newBase() {
  const now = new Date().toISOString();
  return { id: crypto.randomUUID(), createdAt: now, updatedAt: now, demo: false };
}

export const newId = () => crypto.randomUUID();
export const stamp = () => new Date().toISOString();

export function upsert<T extends { id: string }>(list: T[], item: T): T[] {
  return list.some((x) => x.id === item.id)
    ? list.map((x) => (x.id === item.id ? item : x))
    : [item, ...list];
}

export function without<T extends { id: string }>(list: T[], id: string): T[] {
  return list.filter((x) => x.id !== id);
}

export function countDemo(d: EclipseData): number {
  return [d.journal, d.archive, d.ratings, d.games, d.chessGoals, d.collection, d.goals].reduce(
    (n, list) => n + list.filter((x) => x.demo).length,
    0,
  );
}

export function removeDemo() {
  const keep = <T extends { demo: boolean }>(list: T[]) => list.filter((x) => !x.demo);
  return update((d) => ({
    ...d,
    journal: keep(d.journal),
    archive: keep(d.archive),
    ratings: keep(d.ratings),
    games: keep(d.games),
    chessGoals: keep(d.chessGoals),
    collection: keep(d.collection),
    goals: keep(d.goals),
  }));
}

export function clearAll() {
  return update(() => EMPTY_DATA);
}

export function buildBackup(data: EclipseData): string {
  return JSON.stringify(
    { app: "eclipse", version: 1, exportedAt: new Date().toISOString(), data },
    null,
    2,
  );
}

export type ImportResult =
  | { ok: true; data: EclipseData }
  | { ok: false; reason: "not-json" | "not-eclipse" };

/** Validates a backup file's text. Anything that is not a complete ECLIPSE backup is rejected. */
export function parseBackup(text: string): ImportResult {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return { ok: false, reason: "not-json" };
  }
  const parsed = backupSchema.safeParse(json);
  return parsed.success ? { ok: true, data: parsed.data.data } : { ok: false, reason: "not-eclipse" };
}

export function replaceAll(data: EclipseData) {
  return update(() => data);
}
