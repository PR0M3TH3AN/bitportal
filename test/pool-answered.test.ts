import { describe, expect, it } from "vitest";
import { POOL_FRESH_MS, POOL_RETRY_MS, poolAnswered, poolStale } from "../src/shared/cyberspace.js";

/**
 * The pool's question, let run out, is not an answer. A busy phone asks late, the kit gives a relay a moment from then
 * (`queryRelays`, `RELAY_ANSWER_MS`), and the question ends with nothing; before this, the page counted that as the pool
 * asked for the hour, and a slow phone, the visitor who most needs it, had no strangers' worlds for an hour.
 */
const world = { kind: 37300 };
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("the pool is fresh for the hour only when its question was answered", () => {
  it("answered: a relay said it had sent everything, and worlds came back", () => {
    expect(poolAnswered({ events: [world], relays: { "wss://a": "eose" } })).toBe(true);
    expect(poolAnswered({ events: [world, world], relays: { "wss://a": "timeout", "wss://b": "eose" } })).toBe(true);
  });

  it("not answered: every relay let it run out, it came back empty, or no relay could be asked", () => {
    // The busy phone: some worlds may have come before the time ran out, but no relay said it had sent everything.
    expect(poolAnswered({ events: [], relays: { "wss://a": "timeout", "wss://b": "timeout" } })).toBe(false);
    expect(poolAnswered({ events: [world], relays: { "wss://a": "timeout" } })).toBe(false);
    expect(poolAnswered({ events: [], relays: { "wss://a": "eose" } })).toBe(false);
    expect(poolAnswered({ events: [], relays: { "wss://a": "closed: rate-limited" } })).toBe(false);
    expect(poolAnswered({ events: [], relays: {} })).toBe(false);
  });

  it("(control) the rule before this, any end of the question counted as the pool asked, keeps a missed pool for an hour", () => {
    const before = (_got: { events: readonly unknown[]; relays: Record<string, string> }) => true;
    const missed = { events: [], relays: { "wss://a": "timeout" } };
    const now = 1_000_000_000;
    const keptAt = (rule: typeof before) => (rule(missed) ? now : 0);
    // Under the old rule it isn't asked again a minute later; under this one, it is.
    expect(poolStale({ at: keptAt(before) }, now + 60_000)).toBe(false);
    expect(poolStale({ at: keptAt(poolAnswered) }, now + 60_000)).toBe(true);
  });

  it("asks again soon in this visit, a few times, all well short of the hour", () => {
    expect(POOL_RETRY_MS.length).toBeGreaterThan(0);
    expect(POOL_RETRY_MS.length).toBeLessThanOrEqual(3);
    for (const ms of POOL_RETRY_MS) expect(ms).toBeLessThan(POOL_FRESH_MS / 10);
  });

  it("is where the room asks: the time kept is set only when answered, and what came back is kept either way", async () => {
    const main = await read("src/walk/main.ts");
    const ask = main.slice(main.indexOf("const askPool = "), main.indexOf("// Further back (src/shared/cyberspace.ts"));
    expect(ask).toContain("const answered = poolAnswered(res);");
    expect(ask).toMatch(/if \(answered\) \{\s+cyberPoolAt = Date\.now\(\);/);
    expect(ask.match(/cyberPoolAt = Date\.now\(\)/g)?.length).toBe(1);
    expect(ask).toContain("poolRetry = setTimeout(() => void askPool(true), POOL_RETRY_MS[poolTries++]);");
    expect(ask).toContain("await storePool({ at: cyberPoolAt, events: cyberPool });");
  });
});
