import { describe, expect, it } from "vitest";
import { joinPages, olderThan, trimPages, type Page } from "../src/shared/agents-record.js";
import type { AgentLine } from "../src/shared/agents.js";

const line = (who: "user" | "agent" | "note", text: string, at: number, key = `${text}@${at}`): AgentLine => ({ key, who, text, at });
const words = (pages: Page[] | null) => pages?.map((p) => [p.from, p.lines.map((l) => l.text)]);
const talk = (from: number, to: number) => Array.from({ length: to - from }, (_, i) => line((from + i) % 2 ? "agent" : "user", `m${from + i}`, from + i));

describe("a thread's record while its session goes on", () => {
  it("keeps what the newest page left behind, with the place to page back from", () => {
    const kept = joinPages([{ from: 100, lines: talk(0, 4) }], { from: 200, lines: talk(4, 10) }, talk(7, 12));
    expect(words(kept)).toEqual([[100, ["m0", "m1", "m2", "m3"]], [200, ["m4", "m5", "m6"]]]);
    expect(olderThan({ pages: kept!, latestFrom: 300 })).toBe(100);
    expect(olderThan({ pages: [], latestFrom: 300 })).toBe(300);
  });
  it("meets a reply that has grown, and steps that came or went", () => {
    const old = [...talk(4, 9), line("agent", "I am on it.", 9), line("note", "Read: a", 9), line("note", "Read: b", 9)];
    const now = [...talk(7, 9), line("agent", "I am on it.\n\nDone.", 20), line("user", "Good", 21)];
    expect(words(joinPages([], { from: 200, lines: old }, now))).toEqual([[200, ["m4", "m5", "m6"]]]);
  });
  it("a newest page that starts sooner than the last one takes its lines out of the pages above", () => {
    expect(words(joinPages([{ from: 100, lines: talk(0, 6) }], { from: 200, lines: talk(6, 10) }, talk(3, 12)))).toEqual([[100, ["m0", "m1", "m2"]]]);
  });
  it("never joins what doesn't meet, on the same words alone or on a grown reply alone", () => {
    expect(joinPages([], { from: 200, lines: talk(0, 5) }, talk(6, 9))).toBeNull();
    expect(joinPages([], { from: 200, lines: [line("user", "ok", 5)] }, [line("user", "ok", 50)])).toBeNull();
    expect(joinPages([], { from: 200, lines: [line("agent", "Done.", 5)] }, [line("agent", "Done.\n\nMore", 50)])).toBeNull();
    // The old end isn't in the new page: the record shrank, or lines are missing between.
    expect(joinPages([], { from: 200, lines: talk(0, 5) }, [...talk(3, 4), ...talk(8, 10)])).toBeNull();
  });
  it("a line's own notes go with it", () => {
    const starter = { ...line("note", "An agent wrote", 3, "k3-by") }, reply = line("agent", "Hello", 3, "k3");
    expect(words(joinPages([], { from: 9, lines: [...talk(0, 2), starter, reply] }, [reply, line("user", "Hi", 4)]))).toEqual([[9, ["m0", "m1"]]]);
  });
  it("lets the oldest pages go from a thread left open, and never the last one", () => {
    const pages = [0, 1, 2].map((i) => ({ from: i * 100, lines: talk(i * 10, i * 10 + 10) }));
    expect(trimPages(pages, 25).map((p) => p.from)).toEqual([100, 200]);
    expect(trimPages(pages, 1).map((p) => p.from)).toEqual([200]);
  });
});
