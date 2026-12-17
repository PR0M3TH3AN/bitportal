import { describe, expect, it } from "vitest";
import { cameFor } from "../src/shell/menu.js";

/**
 * The landing's Sign in opens `/walk/#you`, and the room brings its menu up on You. The shell's desk question, "How
 * you move", was asked over it 1.2 s after the room spoke, and answering it left the menu on Travel: three presses
 * before signing in (the UX walk, 2026-12-16). Opened for something, the question waits for the next place.
 */
describe("an address opened to show the visitor something holds the move question", () => {
  it("holds it for sign-in, a look, and agents", () => {
    expect(cameFor("/walk/#you")).toBe(true);
    expect(cameFor("/walk/#look")).toBe(true);
    expect(cameFor("/walk/#agents")).toBe(true);
    expect(cameFor("/walk/?xr=emulate#back&you")).toBe(true);
  });
  it("doesn't for anything else", () => {
    expect(cameFor("/walk/")).toBe(false);
    expect(cameFor("/walk/cyberspace/")).toBe(false);
    expect(cameFor("/walk/#back")).toBe(false);
    expect(cameFor("/walk/#young")).toBe(false);
    expect(cameFor("/doors/#you")).toBe(false);
    expect(cameFor("https://grove.bitblocks.network/#you")).toBe(false);
  });
});
