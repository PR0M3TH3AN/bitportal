import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { buildWorldEvent, encodeNaddr, finalizeEvent, parseAirlockFragment, type NostrEvent } from "@nswp/core";

// A door's three questions go out together (src/shared/airlock-core.ts): the announcement, the site's manifest and the
// operators' lists. The kit's own relay code runs here, over sockets and a fetch that are stood in for.
const lists = vi.hoisted(() => ({ asked: 0, ms: 0, deny: [] as string[] }));
vi.mock("../src/shared/access-lists.js", async (original) => {
  const none = { deny: [] as string[], allow: [] as string[] };
  return {
    ...(await original<typeof import("../src/shared/access-lists.js")>()),
    denyRead: () => true,
    loadKeptAccess: () => "kept",
    keepAccess: () => "fresh",
    accessFor: (from: unknown) => ({ addresses: { ...none, deny: from === "fresh" ? lists.deny : [] }, people: none }),
    askAccess: async () => {
      lists.asked++;
      await new Promise((r) => setTimeout(r, lists.ms));
      return { events: [], relaysAnswered: 2 };
    },
  };
});
const OWN = ["wss://quick.example", "wss://slow.example", "wss://silent.example"];
vi.mock("../src/shared/settings.js", async (original) => {
  const real = await original<typeof import("../src/shared/settings.js")>();
  return { ...real, loadSettings: () => ({ ...real.loadSettings(), relays: OWN }) };
});
vi.stubGlobal("location", new URL("https://portal.bitblocks.network/go/"));

/** What each relay does: how long it takes to answer (never, where it isn't named), and with what. */
let relays: Record<string, { ms: number; events: NostrEvent[] }> = {};
class Socket {
  onopen: (() => void) | null = null;
  onmessage: ((m: { data: string }) => void) | null = null;
  onclose = null;
  onerror = null;
  constructor(readonly url: string) {
    setTimeout(() => this.onopen?.(), 1);
  }
  send(text: string) {
    const [what, id] = JSON.parse(text) as string[];
    const relay = relays[this.url.replace(/\/$/, "")];
    if (what !== "REQ" || !relay) return;
    setTimeout(() => {
      for (const e of relay.events) this.onmessage?.({ data: JSON.stringify(["EVENT", id, e]) });
      this.onmessage?.({ data: JSON.stringify(["EOSE", id]) });
    }, relay.ms);
  }
  close() {}
}
vi.stubGlobal("WebSocket", Socket);
let sites: { url: string; at: number }[] = [];
let siteMs = 0;
let begun = 0;
let over = 0;
vi.stubGlobal("fetch", async (url: string, init?: RequestInit): Promise<Response> => {
  sites.push({ url: String(url), at: performance.now() - begun });
  // A site that never answers ends as the browser ends it, when the kit gives up.
  if (siteMs === Infinity) return new Promise((_, no) => init?.signal?.addEventListener("abort", () => no(new DOMException("over", "AbortError"))));
  await new Promise((r) => setTimeout(r, siteMs));
  return new Response(
    JSON.stringify({
      schema: "nswp/manifest/0.3",
      listing: "allow",
      publishers: { [here.pubkey]: { worlds: ["moss"] } },
      worlds: { moss: { entry: { url: new URL("/", String(url)).href, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } },
      relays: [],
    }),
  );
});
const { assessDoor } = await import("../src/shared/airlock-core.js");

const announced = (url: string, createdAt: number) =>
  finalizeEvent(buildWorldEvent({ d: "moss", title: "Moss Hollow", summary: "Somewhere to walk about in.", url, topics: ["walk"], createdAt }), new Uint8Array(32).fill(7)) as NostrEvent;
const here = announced("https://moss.example/", 1_700_000_000);
const moved = announced("https://moss-moved.example/", 1_700_000_100);
const door = async (known?: NostrEvent) => {
  begun = performance.now();
  const to = encodeNaddr({ kind: 37300, pubkey: here.pubkey, identifier: "moss", relays: [] });
  const a = await assessDoor(parseAirlockFragment(`#${new URLSearchParams({ to, url: "https://moss.example/" })}`)!, null, known ? { known } : {});
  if ("fatal" in a) throw new Error(a.fatal.code);
  over = performance.now() - begun;
  return { a, ms: over };
};

beforeEach(() => {
  relays = Object.fromEntries(OWN.map((r) => [r, { ms: 5, events: [here] }]));
  sites = [];
  siteMs = 0;
  lists.asked = lists.ms = 0;
  lists.deny = [];
});

describe("a door's three questions", () => {
  it("are asked together: it waits for the slowest, not for their sum", async () => {
    for (const r of OWN) relays[r]!.ms = 400;
    siteMs = lists.ms = 400;
    const { a, ms } = await door(here);
    expect(a.verification?.verified).toBe(true);
    expect(sites[0]!.at).toBeLessThan(200);
    expect(ms).toBeLessThan(800); // one after another they are 1,200
  });

  it("aren't held up by a relay that never answers, and say how many did", async () => {
    delete relays["wss://silent.example"];
    const { a, ms } = await door();
    expect(a.world?.title).toBe("Moss Hollow");
    expect(a.verification?.verified).toBe(true);
    expect(ms).toBeLessThan(1500); // it was four seconds
    expect(Object.values(a.relayStatus).filter((x) => x === "eose")).toHaveLength(2);
    expect(Object.keys(a.relayStatus)).toHaveLength(3);
  });

  it("start from the announcement in hand where no relay answers at all", async () => {
    relays = {};
    const { a, ms } = await door(here);
    expect(a.verification?.verified).toBe(true);
    expect(ms).toBeLessThan(2500);
    const without = await door();
    expect(without.a.world).toBeNull();
  }, 15_000);
});

describe("a world that has changed its address", () => {
  it("is checked at the new one, by that site's own manifest", async () => {
    for (const r of OWN) relays[r]!.events = [moved];
    const { a } = await door(here);
    expect(a.origin).toBe("https://moss-moved.example");
    expect(a.verification?.verified).toBe(true);
    expect(sites.map((s) => new URL(s.url).host)).toEqual(["moss.example", "moss-moved.example"]);
  });

  it("is so too where that is heard late, while the site is still being asked", async () => {
    relays["wss://slow.example"] = { ms: 600, events: [moved] };
    siteMs = 900;
    const { a } = await door(here);
    expect(a.origin).toBe("https://moss-moved.example");
    expect(a.world?.url).toBe("https://moss-moved.example/");
  });
});

describe("sites that never answer", () => {
  afterEach(() => void vi.useRealTimers());
  it("are waited for eight seconds altogether, and one heard of late for one more", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout", "performance", "Date"] });
    relays["wss://slow.example"] = { ms: 600, events: [moved] };
    siteMs = Infinity;
    const checked = door(here);
    await vi.advanceTimersByTimeAsync(20_000);
    const { a } = await checked;
    expect(sites.map((s) => [new URL(s.url).host, Math.round(s.at / 1000)])).toEqual([["moss.example", 0], ["moss-moved.example", 8]]);
    expect(a.origin).toBe("https://moss-moved.example");
    expect(a.manifest).toBeNull();
    expect(over).toBeLessThan(9200);
  });
});

describe("what the page holds of a world", () => {
  it("doesn't count once every relay has answered and none has it: it was taken back", async () => {
    for (const r of OWN) relays[r]!.events = [];
    const { a } = await door(here);
    expect(a.world).toBeNull();
    expect(a.warnings.map((w) => w.code)).toContain("announcement_not_found");
  });

  it("doesn't count where it isn't signed, or is another world's", async () => {
    relays = {};
    expect((await door({ ...here, content: "changed" })).a.world).toBeNull();
    const other = finalizeEvent(buildWorldEvent({ d: "moss", title: "Not theirs", summary: "Another maker's.", url: "https://other.example/", topics: ["walk"], createdAt: 1_700_000_200 }), new Uint8Array(32).fill(9)) as NostrEvent;
    const { a } = await door(other);
    expect(a.world).toBeNull();
    expect(a.origin).toBe("https://moss.example");
  }, 15_000);
});

describe("the operators' lists", () => {
  it("are asked at every door, and a block no kept copy has yet closes it", async () => {
    expect((await door(here)).a.operators.say).toBe("open");
    lists.deny = [`37300:${here.pubkey}:moss`];
    lists.ms = 300;
    expect((await door(here)).a.operators).toEqual({ say: "blocked", reason: "operator_blocked_world" });
    expect(lists.asked).toBe(2);
  });
});
