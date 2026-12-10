import { describe, expect, it } from "vitest";
import { nameAllowed, roomBus, valueFits, VALUE_MOST, wordsOf } from "../src/shared/room-words.js";
import { HALL_WORD, hallHeard, hallTitle, hallToSay, searchesAlone, setSearchesAlone } from "../src/shared/shared-halls.js";

const id = (n: number, d = `world-${n}`) => `37300:${n.toString(16).padStart(64, "0")}:${d}`;

describe("room words, as the kit will have them (a stand-in until then)", () => {
  it("keeps the kit's limits: <world>:<word>, never the kit's own, 4 KB", () => {
    expect(nameAllowed(HALL_WORD)).toBe(true);
    expect(nameAllowed("juke:x")).toBe(false);
    expect(nameAllowed("Cyberspace:Hall")).toBe(false);
    expect(nameAllowed("cyberspace:" + "x".repeat(40))).toBe(false);
    expect(valueFits({ a: "x".repeat(VALUE_MOST) })).toBe(false);
    expect(valueFits(null)).toBe(true);
  });
  it("tells the others, keeps the latest, tells a late joiner, and says it's gone when they leave", () => {
    const bus = roomBus();
    const a = bus.join("a");
    const b = bus.join("b");
    const heardB: [string, unknown][] = [];
    b.heard(HALL_WORD, (who, v) => heardB.push([who, v]));
    expect(a.say(HALL_WORD, { n: 1 })).toBe(true);
    expect(a.say(HALL_WORD, { n: 2 })).toBe(true);
    expect(a.say("juke:x", 1)).toBe(false);
    const c = bus.join("c");
    const heardC: [string, unknown][] = [];
    c.heard(HALL_WORD, (who, v) => heardC.push([who, v]));
    expect(heardC).toEqual([["a", { n: 2 }]]);
    a.leave();
    expect(heardB).toEqual([["a", { n: 1 }], ["a", { n: 2 }], ["a", null]]);
    expect(heardC.at(-1)).toEqual(["a", null]);
  });
  it("is the kit's own where its presence has them, and nothing where it doesn't", () => {
    expect(wordsOf({})).toBeNull();
    const kit = { say: () => true, heard: () => () => {} };
    expect(wordsOf(kit)).toBe(kit);
  });
});

describe("a search, said to the room, and read as a stranger's words", () => {
  it("says the words and the doors in order, trimmed to fit 4 KB", () => {
    const doors = Array.from({ length: 80 }, (_, i) => id(i + 1));
    const said = hallToSay("  jazz\u0000 clubs ", "", doors, 5)!;
    expect(said.words).toBe("jazz clubs");
    expect(said.doors).toEqual(doors.slice(0, said.doors.length));
    expect(said.doors.length).toBeGreaterThan(20);
    expect(valueFits(said)).toBe(true);
    expect(hallToSay("", "", doors, 1)).toBeNull();
    expect(hallToSay("", "#Jazz", [], 1)!.topic).toBe("jazz");
  });
  it("reads only what checks out: tidied words, real ids once each, a page at most", () => {
    const heard = hallHeard({ words: "<b>jazz</b>‮", topic: 7, doors: [id(1), "not an id", id(1), 5, id(2)], at: "x", extra: "ignored" })!;
    expect(heard).toEqual({ words: "<b>jazz</b>", topic: "", doors: [id(1), id(2)], at: 0 });
    expect(hallHeard({ words: "", topic: "" })).toBeNull();
    expect(hallHeard([1])).toBeNull();
    expect(hallHeard(null)).toBeNull();
    expect(hallHeard({ words: "x", doors: Array.from({ length: 90 }, (_, i) => id(i + 1)) })!.doors).toHaveLength(50);
  });
  it("is called by its words and who made it", () => {
    expect(hallTitle({ words: "jazz", topic: "" }, "Alex")).toBe("“jazz” · Alex");
    expect(hallTitle({ words: "", topic: "music" }, "Alex")).toBe("#music · Alex");
  });
  it("Search on my own is off unless they turn it on, on this device", () => {
    const m = new Map<string, string>();
    const store = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
    expect(searchesAlone(store)).toBe(false);
    setSearchesAlone(true, store);
    expect(searchesAlone(store)).toBe(true);
    setSearchesAlone(false, store);
    expect(searchesAlone(store)).toBe(false);
  });
});

describe("the searches heard in a Cyberspace room", () => {
  const A = "a".repeat(64);
  const B = "b".repeat(64);
  const said = (words: string, at: number) => ({ words, topic: "", doors: [id(at)], at });
  it("lists the last three, newest first, and one who leaves takes theirs", async () => {
    const { createHeardHalls } = await import("../src/shared/shared-halls.js");
    const h = createHeardHalls();
    h.hall(A, said("jazz", 1));
    h.hall(B, said("chess", 2));
    h.hall(A, said("folk", 3));
    h.hall(A, said("<script>", 4));
    expect(h.heard().map((x) => x.words)).toEqual(["<script>", "folk", "chess"]);
    h.hall(A, "not a hall");
    expect(h.heard()).toHaveLength(3);
    h.view({ by: A, at: 3 });
    expect(h.viewing()?.words).toBe("folk");
    h.hall(A, null);
    expect(h.heard().map((x) => x.words)).toEqual(["chess"]);
    expect(h.viewing()).toBeNull();
  });
  it("says which search someone is in: the one they say, else their latest", async () => {
    const { createHeardHalls } = await import("../src/shared/shared-halls.js");
    const h = createHeardHalls();
    h.hall(A, said("jazz", 1));
    h.hall(A, said("folk", 2));
    expect(h.searchOf(A)?.words).toBe("folk");
    h.in(A, { by: A, at: 1 });
    expect(h.searchOf(A)?.words).toBe("jazz");
    h.hall(B, said("chess", 3));
    h.in(A, { by: B, at: 3 });
    expect(h.searchOf(A)?.words).toBe("chess");
    h.in(A, { by: "nobody", at: 3 });
    expect(h.searchOf(A)?.words).toBe("folk");
  });
  it("keeps up with someone followed, and stopping leaves the arm where it is", async () => {
    const { createHeardHalls } = await import("../src/shared/shared-halls.js");
    const h = createHeardHalls();
    h.hall(A, said("jazz", 1));
    expect(h.join(A, true)).toBe(true);
    h.hall(A, said("folk", 2));
    expect(h.viewing()?.words).toBe("folk");
    h.hall(B, said("chess", 3));
    h.in(A, { by: B, at: 3 });
    expect(h.viewing()?.words).toBe("chess");
    h.untrack(A);
    h.hall(A, said("blues", 4));
    expect(h.viewing()?.words).toBe("chess");
    h.join(A, false);
    expect(h.tracking()).toBeNull();
    h.view(null);
    expect(h.viewing()).toBeNull();
    expect(h.join(B.replace("b", "c"), true)).toBe(false);
  });
});
