import { describe, expect, it } from "vitest";
import { keptOf, lookOf, parseKept, startingMode, type KeptLook } from "../src/shared/look.js";

describe("signed in is signed in everywhere", () => {
  const base = { canName: true, hasLook: true, asGuest: false, last: "look" as const };
  it("goes by name to a site that may be told, with nothing chosen at the door", () => {
    expect(startingMode(base)).toBe("name");
    expect(startingMode({ ...base, last: "plain" })).toBe("name");
    expect(startingMode({ ...base, hasLook: false })).toBe("name");
  });
  it("never goes by name where it can't: not signed in, or a site that hasn't proved who it is", () => {
    expect(startingMode({ ...base, canName: false })).toBe("look");
    expect(startingMode({ ...base, canName: false, hasLook: false })).toBe("plain");
  });
  it("goes as a guest once they have said so, as they last went", () => {
    expect(startingMode({ ...base, asGuest: true })).toBe("look");
    expect(startingMode({ ...base, asGuest: true, last: "plain" })).toBe("plain");
    expect(startingMode({ ...base, asGuest: true, hasLook: false })).toBe("plain");
  });
});

describe("a look kept from the kit's 'Your look' (keptOf, the Docent's phase 3, slice 8)", () => {
  const seed = "g0123456789abcdef01234567";
  it("keeps as choices only what differs from what the seed gives", () => {
    const given = lookOf({ seed, choices: {} });
    const kept = keptOf({ ...given, color: given.color === "#ff0000" ? "#00ff00" : "#ff0000", eye: "mark", chest: "🌵" }, seed);
    expect(Object.keys(kept.choices).sort()).toEqual(["chest", "color", "eye"]);
    expect(lookOf(kept).eye).toBe("mark");
    expect(lookOf(kept).chest).toBe("🌵");
  });
  it("keeps nothing for a look that is just the seed's, and the mark is never a choice", () => {
    const given = lookOf({ seed, choices: {} });
    expect(keptOf(given, seed)).toEqual({ seed, choices: {} });
    expect(keptOf({ ...given, mark: "0000" }, seed).choices).toEqual({});
  });
  it("reads back what it kept, the eye and chest included", () => {
    const given = lookOf({ seed, choices: {} });
    const kept = keptOf({ ...given, eye: "mark" }, seed);
    expect(parseKept(JSON.stringify(kept))).toEqual(kept);
  });
});

describe("a look, worked out once a seed (trials/cyberspace-soak.mjs: the menu asks for it each time it is drawn)", () => {
  it("is the same look each time, and one caller's change never reaches the next", () => {
    const kept: KeptLook = { seed: "g0123456789abcdef01234567", choices: {} };
    const first = lookOf(kept);
    const again = lookOf(kept);
    expect(again).toEqual(first);
    expect(again).not.toBe(first);
    (first as unknown as Record<string, unknown>).body = "#000000";
    expect(lookOf(kept)).toEqual(again);
    // A choice still counts over what the seed gives.
    const other = Object.keys(lookOf(kept)).find((k) => typeof lookOf(kept)[k as keyof ReturnType<typeof lookOf>] === "string" && /^#/.test(String(lookOf(kept)[k as keyof ReturnType<typeof lookOf>])))!;
    expect(lookOf({ ...kept, choices: { [other]: "#123456" } })[other as keyof ReturnType<typeof lookOf>]).toBe("#123456");
  });
});
