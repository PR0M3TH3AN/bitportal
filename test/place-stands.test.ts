import { describe, expect, it } from "vitest";
import { placeStands } from "../src/shared/shell.js";

const page = (pathname: string, body: unknown): Document => ({ location: { pathname }, body }) as unknown as Document;

describe("whether the place in the frame stands", () => {
  it("does once the room has marked its first picture", () => {
    expect(placeStands(page("/walk/", { dataset: {} }))).toBe(false);
    expect(placeStands(page("/walk/", { dataset: { inSight: "" } }))).toBe(true);
  });

  it("doesn't yet while the page has no body, and throws nothing", () => {
    expect(placeStands(page("/walk/", null))).toBe(false);
    expect(placeStands(null)).toBe(false);
  });

  it("does at a page of ours that isn't the room", () => {
    expect(placeStands(page("/go/", null))).toBe(true);
  });
});
