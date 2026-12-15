// BitBrowser's place file (scripts/place-file.mjs): its shape, as BitBrowser takes it, and what is in it.
import { describe, expect, it } from "vitest";
import * as core from "@nswp/core";
import bundleJson from "../src/starter/starter-set.json";
// @ts-expect-error: a build script, plain JavaScript
import { placeFile, PLACE_ALWAYS, PLACE_DOOR, PLACE_MOST_SIGNIN, PLACE_SIGNIN, PLACE_FILE, PLACE_MOST_BYTES, PLACE_MOST_ORIGINS } from "../scripts/place-file.mjs";

const bundle = bundleJson as any;
const made = () => placeFile(bundle, core) as { file: { version: number; origins: string[]; signin: string[] }; text: string };

describe("BitBrowser's place file", () => {
  it("is where BitBrowser reads it, in its shape: version 1, https origins with no path, sorted, none twice", () => {
    expect(PLACE_FILE).toBe(".well-known/bitbrowser-place.json");
    const { file, text } = made();
    expect(Object.keys(file)).toEqual(["version", "origins", "signin"]);
    expect(file.version).toBe(1);
    expect(JSON.parse(text)).toEqual(file);
    for (const o of file.origins) expect(o).toBe(new URL(o).origin), expect(o.startsWith("https://")).toBe(true);
    expect(file.origins).toEqual([...new Set(file.origins)].sort());
    expect(file.origins.length).toBeLessThanOrEqual(PLACE_MOST_ORIGINS);
    expect(new TextEncoder().encode(text).length).toBeLessThan(PLACE_MOST_BYTES);
  });
  it("lists BitPortal and BitLogin's family, every world of the signed set, and our worlds at their new names", () => {
    const { origins } = made().file;
    for (const o of PLACE_ALWAYS) expect(origins).toContain(o);
    for (const e of bundle.worlds) {
      const w = core.parseWorldEvent(e);
      if (w.ok) expect(origins).toContain(new URL(w.value.url).origin);
      else throw new Error("a world of the signed set doesn't read");
    }
    expect(origins).toContain("https://grove.bitblocks.network");
    expect(origins).toContain("https://grove.bitportal.network");
    expect(origins).not.toContain(PLACE_DOOR);
  });
  it("names BitLogin at both its names as the place's sign-in (the owner's \"No press\"), each an origin of the place", () => {
    const { signin, origins } = made().file;
    expect(signin).toEqual(["https://bitlogin.network", "https://login.bitportal.network"]);
    expect(signin).toEqual([...PLACE_SIGNIN]);
    expect(signin.length).toBeLessThanOrEqual(PLACE_MOST_SIGNIN);
    for (const o of signin) expect(o).toBe(new URL(o).origin), expect(origins).toContain(o);
  });
  it("leaves out a world whose signature fails or that another key signed, and refuses a set that isn't the curator's", () => {
    const forged = { ...bundle.worlds[0], tags: bundle.worlds[0].tags.map((t: string[]) => (t[0] === "r" || t[0] === "url" ? [t[0], "https://forged.example/"] : t)) };
    const { origins } = (placeFile({ ...bundle, worlds: [...bundle.worlds, forged] }, core) as { file: { origins: string[] } }).file;
    expect(origins).not.toContain("https://forged.example");
    // Signed well, by a key the list doesn't name for it (the Forge's own d, a stranger's key): not on the list.
    const stranger = Uint8Array.from({ length: 32 }, (_, i) => (i === 0 ? 5 : 17));
    const astra = bundle.worlds.find((w: { tags: string[][] }) => w.tags.some((t) => t[0] === "d" && t[1] === "forge"));
    const impostor = core.finalizeEvent({ kind: astra.kind, content: astra.content, created_at: astra.created_at + 1, tags: astra.tags.map((t: string[]) => (t[0] === "r" ? ["r", "https://impostor.example/"] : t)) }, stranger);
    const withImpostor = (placeFile({ ...bundle, worlds: [...bundle.worlds, impostor] }, core) as { file: { origins: string[] } }).file.origins;
    expect(withImpostor).not.toContain("https://impostor.example");
    expect(() => placeFile({ ...bundle, set: { ...bundle.set, sig: "0".repeat(128) } }, core)).toThrow(/isn't signed/);
  });
});
