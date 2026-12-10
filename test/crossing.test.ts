import { describe, expect, it, vi } from "vitest";
import { crossingFor, type CrossingFacts } from "../src/shared/crossing.js";

// The kit's one rule for every Airlock (`atTheDoor`, protocol/02-doors.md, "Doors straight through"), as BitPortal
// takes it: a door that checks out goes straight through; the first one shows the card once with the kit's note;
// "Ask at each door", or a door someone else chose, shows the whole card; anything off shows it whatever the setting.
const noted = { doors: "through" as const, doorsNoted: true as const };
const clean: CrossingFacts = { verified: true, onList: true, beenBefore: true, approved: false, askAlways: false, publisherChanged: false, warnings: 0, asking: 0, fit: "ok", doors: noted, held: false };

describe("how much of the Airlock a crossing needs", () => {
  it("is none at a door that checks out, once they have seen the note", () => {
    expect(crossingFor(clean)).toBe("straight");
    expect(crossingFor({ ...clean, fit: "plain" })).toBe("straight");
    // Every world part of the same place: somewhere new, or not on this copy's list, goes through too.
    expect(crossingFor({ ...clean, beenBefore: false })).toBe("straight");
    expect(crossingFor({ ...clean, onList: false })).toBe("straight");
  });

  it("is the card once, with the note, at the first door that checks out", () => {
    expect(crossingFor({ ...clean, doors: {} })).toBe("note");
    expect(crossingFor({ ...clean, doors: { doors: "through" } })).toBe("note");
  });

  it("is all of it when any one thing fails, whatever the setting", () => {
    const failing: Partial<CrossingFacts>[] = [{ verified: false }, { publisherChanged: true }, { warnings: 1 }, { asking: 1 }, { fit: "warn" }, { fit: "bad" }, { askAlways: true }, { held: true }, { unmet: true }];
    for (const doors of [noted, {}, { doors: "ask" as const }]) for (const one of failing) expect(crossingFor({ ...clean, doors, ...one }), JSON.stringify(one)).toBe("ask");
  });

  it("is all of it with Ask at each door on, or at a door someone else chose", () => {
    expect(crossingFor({ ...clean, doors: { doors: "ask", doorsNoted: true } })).toBe("ask");
    expect(crossingFor({ ...clean, ask: true })).toBe("ask");
  });

  it("keeps their own tick for one world, with a moment to change their mind, when they are asked at each door", () => {
    expect(crossingFor({ ...clean, doors: { doors: "ask" }, approved: true })).toBe("countdown");
    expect(crossingFor({ ...clean, doors: { doors: "ask" }, approved: true, warnings: 1 })).toBe("ask");
    expect(crossingFor({ ...clean, doors: { doors: "ask" }, approved: true, askAlways: true })).toBe("ask");
    // Not at a door someone else chose: that is the whole card.
    expect(crossingFor({ ...clean, doors: { doors: "ask" }, approved: true, ask: true })).toBe("ask");
  });
});

describe("the visitor's door settings, kept and carried (settings.ts, prefs.ts)", () => {
  it("reads the old setting as the same choice, and writes the new one", async () => {
    const store = new Map<string, string>();
    const local = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) };
    vi.stubGlobal("localStorage", local);
    const { loadSettings, noteDoors } = await import("../src/shared/settings.js");
    store.set("bitportal:settings", JSON.stringify({ airlock: "ask" }));
    expect(loadSettings("").doors).toBe("ask");
    store.set("bitportal:settings", JSON.stringify({ airlock: "known" }));
    expect(loadSettings("").doors).toBe("through");
    store.set("bitportal:settings", JSON.stringify({}));
    expect(loadSettings("").doors).toBe("through");
    noteDoors();
    expect(JSON.parse(store.get("bitportal:settings")!)).toMatchObject({ doors: "through", doorsNoted: true });
    expect(JSON.parse(store.get("bitportal:settings")!).airlock).toBeUndefined();
  });

  it("carries Ask at each door to a world, and a world's word never turns it off", async () => {
    const { keptSettings, settingsToCarry } = await import("../src/shared/prefs.js");
    const reader = (v: object) => ({ getItem: (k: string) => (k === "bitportal:settings" ? JSON.stringify(v) : null) });
    expect(keptSettings(reader({ doors: "ask" })).doors).toBe("ask");
    expect(keptSettings(reader({ airlock: "ask" })).doors).toBe("ask");
    expect(keptSettings(reader({})).doors).toBe("through");
    expect(settingsToCarry({ doors: "ask" }, { doors: "through" }).doors).toBe("ask");
    expect(settingsToCarry({ doors: "through" }, { doors: "ask", doorsNoted: true })).toMatchObject({ doors: "ask", doorsNoted: true });
  });
});
