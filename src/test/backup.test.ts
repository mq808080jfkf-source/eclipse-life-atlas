import { describe, expect, it } from "vitest";

import { demoContent } from "@/lib/eclipse/demo";
import { EMPTY_DATA } from "@/lib/eclipse/schema";
import { buildBackup, parseBackup } from "@/lib/eclipse/store";

describe("backup import validation", () => {
  it("accepts a file produced by export", () => {
    const data = { ...EMPTY_DATA, ...demoContent() };
    const result = parseBackup(buildBackup(data));
    expect(result).toEqual({ ok: true, data });
  });

  it("rejects text that is not JSON", () => {
    expect(parseBackup("hello")).toEqual({ ok: false, reason: "not-json" });
  });

  it("rejects JSON that is not an ECLIPSE backup", () => {
    expect(parseBackup(JSON.stringify({ foo: 1 }))).toEqual({ ok: false, reason: "not-eclipse" });
    const broken = JSON.parse(buildBackup(EMPTY_DATA));
    broken.data.journal = [{ id: 5 }];
    expect(parseBackup(JSON.stringify(broken))).toEqual({ ok: false, reason: "not-eclipse" });
  });

  it("flags every seeded example as demo", () => {
    const d = demoContent();
    const all = [...d.journal, ...d.archive, ...d.ratings, ...d.games, ...d.chessGoals, ...d.collection, ...d.goals];
    expect(all.length).toBeGreaterThan(0);
    expect(all.every((x) => x.demo)).toBe(true);
  });
});
