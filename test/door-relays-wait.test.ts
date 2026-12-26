import { beforeEach, describe, expect, it, vi } from "vitest";
import { buildWorldEvent, encodeNaddr, finalizeEvent, parseAirlockFragment, type NostrEvent } from "@nswp/core";

// How long a door waits for its relays (src/shared/airlock-core.ts): the kit waits for every relay it asks, so the two
// kept for the door's own hold nothing up unless nobody else knows the world. The relays are stood in for.
const net = vi.hoisted(() => ({ asked: [] as string[][], answer: (_relays: string[], _heard?: (e: unknown) => void): Promise<unknown> => Promise.resolve() }));
vi.mock("@nswp/core", async (original) => ({
  ...(await original<typeof import("@nswp/core")>()),
  queryRelays: vi.fn((relays: string[], _f: unknown, _ms: unknown, o?: { onEvent?: (e: unknown) => void }) => {
    net.asked.push(relays);
    return net.answer(relays, o?.onEvent);
  }),
  fetchManifest: vi.fn(async () => ({ manifest: null, url: "" })),
}));
vi.mock("../src/shared/settings.js", async (original) => {
  const real = await original<typeof import("../src/shared/settings.js")>();
  return { ...real, loadSettings: () => ({ ...real.loadSettings(), relays: OWN }) };
});
const OWN = Array.from({ length: 6 }, (_, i) => `wss://own${i}.example`);
const HINTS = ["wss://hint0.example", "wss://hint1.example"];
vi.stubGlobal("location", new URL("https://portal.bitblocks.network/go/"));
const { assessDoor } = await import("../src/shared/airlock-core.js");

const announced = (title: string, createdAt: number) =>
  finalizeEvent(buildWorldEvent({ d: "moss", title, summary: "Somewhere to walk about in.", url: "https://moss.example/", topics: ["walk"], createdAt }), new Uint8Array(32).fill(7)) as NostrEvent;
const older = announced("Moss Hollow", 1_700_000_000);
const newer = announced("Moss Hollow, moved", 1_700_000_100);
const door = () => assessDoor(parseAirlockFragment(`#${new URLSearchParams({ to: encodeNaddr({ kind: 37300, pubkey: older.pubkey, identifier: "moss", relays: HINTS }), url: "https://moss.example/" })}`)!, null);
const said = (relays: string[], events: NostrEvent[]) => ({ events, relays: Object.fromEntries(relays.map((r) => [r, "eose"])) });
const isLast = (relays: string[]) => relays.includes(HINTS[0]!);
const title = (a: Awaited<ReturnType<typeof door>>) => ("fatal" in a ? a.fatal.code : a.world?.title);

beforeEach(() => void (net.asked = []));

describe("the two places kept for a door's own relays", () => {
  it("hold nothing up where another relay knows the world, though they never answer", async () => {
    net.answer = (relays) => (isLast(relays) ? new Promise(() => {}) : Promise.resolve(said(relays, [older])));
    expect(title(await door())).toBe("Moss Hollow");
    expect(net.asked.filter((r) => r.some((x) => /own|hint/.test(x)))).toEqual(expect.arrayContaining([OWN, HINTS]));
  });
  it("are waited for where nobody else knows it, and find it", async () => {
    net.answer = async (relays) => {
      if (isLast(relays)) await new Promise((r) => setTimeout(r, 30));
      return said(relays, []);
    };
    const never = await door();
    expect("fatal" in never ? [] : Object.keys(never.relayStatus)).toEqual([...OWN, ...HINTS]);
    net.answer = async (relays, heard) => {
      if (!isLast(relays)) return said(relays, []);
      await new Promise((r) => setTimeout(r, 30));
      heard?.(older);
      return said(relays, [older]);
    };
    expect(title(await door())).toBe("Moss Hollow");
  });
  it("count for what they have said by then: a newer announcement is the one shown", async () => {
    net.answer = async (relays, heard) => {
      if (isLast(relays)) {
        heard?.(newer);
        return new Promise(() => {});
      }
      return said(relays, [older]);
    };
    expect(title(await door())).toBe("Moss Hollow, moved");
  });
});
