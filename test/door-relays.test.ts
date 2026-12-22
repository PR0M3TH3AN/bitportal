import { describe, expect, it } from "vitest";
import { DEFAULT_RELAYS } from "@nswp/core";
import { doorRelays } from "../src/shared/airlock-core.js";

describe("where a door's world is looked for", () => {
  const hints = ["wss://relay.bitblocks.network", "wss://one.example", "wss://two.example"];
  it("has room for the door's own relays beside the kit's usual ones, and names none twice", () => {
    const asked = doorRelays(DEFAULT_RELAYS, hints);
    expect(asked.slice(0, DEFAULT_RELAYS.length)).toEqual([...DEFAULT_RELAYS]);
    expect(asked).toEqual(expect.arrayContaining(hints));
    expect(new Set(asked).size).toBe(asked.length);
  });
  it("leaves two places for them, however many relays the visitor has, and never asks more than eight", () => {
    const own = Array.from({ length: 12 }, (_, i) => `wss://own${i}.example`);
    expect(doorRelays(own, hints)).toEqual([...own.slice(0, 6), ...hints.slice(0, 2)]);
    expect(doorRelays(own.slice(0, 2), Array.from({ length: 20 }, (_, i) => `wss://hint${i}.example`))).toHaveLength(8);
  });
});
