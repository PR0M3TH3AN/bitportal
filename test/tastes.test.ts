/** The hashtags a visitor likes and doesn't (src/shared/tastes.ts). */
import { describe, expect, it } from "vitest";
import { cleanTag, loadTastes, parseTastes, setTaste, storeTastes, TASTE_LIMIT, preferenceProfile, tasteOf } from "../src/shared/tastes.js";

describe("a hashtag", () => {
  it("is kept lowercase, without its #", () => {
    expect(cleanTag("#Gallery")).toBe("gallery");
    expect(cleanTag("  how-to ")).toBe("how-to");
    expect(cleanTag("##art")).toBe("art");
    expect(cleanTag("café")).toBe("café");
  });

  it("is never a phrase, a script or nothing", () => {
    for (const bad of ["", "#", "two words", "<b>", "a".repeat(41), 7, null, "tag\u202e"]) expect(cleanTag(bad), String(bad)).toBe("");
  });
});

describe("what a visitor likes", () => {
  it("is liked, disliked, or neither, and never two of them", () => {
    let t = setTaste({ like: [], dislike: [] }, "#Gallery", "like");
    expect(tasteOf(t, "gallery")).toBe("like");
    t = setTaste(t, "gallery", "dislike");
    expect(t).toEqual({ like: [], dislike: ["gallery"] });
    t = setTaste(t, "gallery", "none");
    expect(t).toEqual({ like: [], dislike: [] });
    expect(setTaste(t, "not a tag", "like")).toBe(t);
    expect(parseTastes({ like: ["art"], dislike: ["art", "game"] })).toEqual({ like: ["art"], dislike: ["game"] });
  });

  it("is a few at most, kept in this browser under its own name", () => {
    let t = { like: [] as string[], dislike: [] as string[] };
    for (let i = 0; i < TASTE_LIMIT + 5; i++) t = setTaste(t, `tag${i}`, "like");
    expect(t.like.length).toBe(TASTE_LIMIT);
    expect(t.like.at(-1)).toBe(`tag${TASTE_LIMIT + 4}`); // the newest are the ones kept
    const store = new Map<string, string>();
    const storage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
    storeTastes(setTaste({ like: [], dislike: [] }, "art", "like"), storage);
    expect([...store.keys()]).toEqual(["bitportal:hashtags"]);
    expect(loadTastes(storage)).toEqual({ like: ["art"], dislike: [] });
    expect(loadTastes({ getItem: () => "{broken" })).toEqual({ like: [], dislike: [] });
    expect(parseTastes("nope")).toEqual({ like: [], dislike: [] });
  });
});

describe("their tastes, as BitFeed's preference profile", () => {
  it("is +1 for each hashtag they like and -1 for each they don't", () => {
    expect(preferenceProfile({ like: ["art", "quiet"], dislike: ["game"] })).toEqual({ weights: { art: 1, quiet: 1, game: -1 } });
  });

  it("lets a saved place's hashtags stand in at +0.5 only where they like none", () => {
    expect(preferenceProfile({ like: [], dislike: ["game"] }, ["Books", "game"])).toEqual({ weights: { books: 0.5, game: -1 } });
    expect(preferenceProfile({ like: ["art"], dislike: [] }, ["books"])).toEqual({ weights: { art: 1 } });
  });

  it("is empty for a visitor with no tastes: every world is neutral", () => {
    expect(preferenceProfile({ like: [], dislike: [] })).toEqual({ weights: {} });
  });
});
