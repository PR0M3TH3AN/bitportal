import { afterEach, describe, expect, it, vi } from "vitest";
import { joinDated, latestOff } from "../src/shared/dated-list.js";
import { inSeconds, leftOffWords, noteLeftOff, parseTakenOff, restoreSaved, takeOff, TAKEN_OFF_KEY, TAKEN_OFF_LIMIT, type SavedPlace } from "../src/shared/saved.js";

const t = (id: string, at: number, from = "") => ({ id, at, from });
type T = ReturnType<typeof t>;
const of = { id: (x: T) => x.id, date: (x: T) => x.at };

describe("two lists joined thing by thing", () => {
  it("keeps the later copy of each, and one that only one of them has", () => {
    expect(joinDated([t("a", 2, "mine"), t("b", 1, "mine")], [t("a", 1, "theirs"), t("b", 2, "theirs"), t("c", 1, "theirs")], [], of).map((x) => x.id + x.from)).toEqual(["amine", "btheirs", "ctheirs"]);
  });
  it("takes away only what was taken off later than its date", () => {
    expect(joinDated([t("a", 5), t("b", 5), t("c", 5)], [], [{ id: "a", at: 6 }, { id: "a", at: 1 }, { id: "b", at: 5 }, { id: "c", at: 4 }], of).map((x) => x.id)).toEqual(["b", "c"]);
  });
  it("lets the oldest taken off go first", () => {
    expect(latestOff([t("a", 1), t("b", 3), t("a", 2), t("c", 1)], 2).map((x) => [x.id, x.at])).toEqual([["b", 3], ["a", 2]]);
  });
});

describe("a door taken off", () => {
  const id = (n: number) => `37300:${"a".repeat(64)}:d${n}`;
  const place = (n: number, savedAt: number): SavedPlace => ({ id: id(n), event: {} as never, savedAt, slot: n });
  const kept = new Map<string, string>();
  const stub = () => vi.stubGlobal("window", { localStorage: { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) } });
  afterEach(() => (kept.clear(), vi.unstubAllGlobals()));
  const off = () => parseTakenOff(JSON.parse(kept.get(TAKEN_OFF_KEY) ?? "[]"));

  it("is remembered later than it was saved, even by a clock that is behind", () => {
    stub();
    expect(takeOff([place(1, 100), place(2, 100)], id(1), 50.7).map((s) => s.id)).toEqual([id(2)]);
    expect(off()).toEqual([{ id: id(1), at: 101 }]);
  });
  it("and put back is dated no earlier than that, so it stays", () => {
    stub();
    const was = place(1, 100);
    const back = restoreSaved(takeOff([was], was.id, 200), was);
    expect(joinDated(back, [], off(), { id: (d) => d.id, date: (d) => d.savedAt })).toHaveLength(1);
  });
  it("for want of room is told once, and how many", () => {
    stub();
    expect(leftOffWords()).toBeNull();
    noteLeftOff(1);
    expect(leftOffWords()).toBe("Your wall holds 60 doors. 1 older one was left off.");
    noteLeftOff(3);
    noteLeftOff(1);
    expect([leftOffWords(), leftOffWords()]).toEqual(["Your wall holds 60 doors. 4 older ones were left off.", null]);
  });
  it("is kept up to a limit", () => {
    expect(parseTakenOff(Array.from({ length: 80 }, (_, n) => ({ id: id(n), at: n })))).toHaveLength(TAKEN_OFF_LIMIT);
    expect(parseTakenOff([null, "x", { id: "x", at: 1 }, { id: id(1), at: "1" }])).toEqual([]);
  });
  it("is found by its date though the Library wrote that in milliseconds", () => {
    expect([inSeconds(1_800_000_000_123), inSeconds(1_800_000_000), inSeconds("x")]).toEqual([1_800_000_000, 1_800_000_000, 0]);
  });
});
