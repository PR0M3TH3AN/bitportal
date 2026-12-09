import { describe, expect, it, vi } from "vitest";
import { type World } from "@nswp/core";

// Doors straight through in a browser that takes doors itself (src/go/through.ts; NSWP docs/backlog/doors-straight-through.md).

/** A Storage held in memory. */
const memory = (seed: Record<string, unknown> = {}): Storage => {
  const m = new Map(Object.entries(seed).map(([k, v]) => [k, JSON.stringify(v)]));
  return {
    get length() {
      return m.size;
    },
    key: (i: number) => [...m.keys()][i] ?? null,
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, v),
    removeItem: (k: string) => void m.delete(k),
    clear: () => m.clear(),
  };
};
vi.stubGlobal("location", new URL("https://portal.bitblocks.network/walk/"));
vi.stubGlobal("localStorage", memory());
vi.stubGlobal("sessionStorage", memory());

const core = await import("../src/shared/airlock-core.js");
type DoorAssessment = import("../src/shared/airlock-core.js").DoorAssessment;

const starter = core.starterCatalog()!;
const listed = starter.entries.find((e) => starter.allowed.has(e.id) && !e.curatorListing)!;
// Made for a headset too, so it suits the visitor's form and nothing is said of fit.
const world = { ...(listed.world as World), modes: ["inline-3d", "immersive-vr"], audience: "general" } as World;
const origin = new URL(world.url).origin;

const door = (more: Partial<DoorAssessment> = {}): DoorAssessment => ({
  nswpAware: true,
  listedBy: null,
  url: new URL("/a/long/way/in/?to=the-east-wing", world.url).href,
  origin,
  hostPrefix: "",
  domain: new URL(world.url).host,
  world,
  manifest: null,
  verification: { verified: true } as DoorAssessment["verification"],
  warnings: [],
  blockers: [],
  relayStatus: {},
  publisherChanged: false,
  onList: true,
  beenBefore: true,
  operators: { say: "open" },
  ...more,
});

const { shellNavigate, throughShell } = await import("../src/go/through.js");
const req = { to: world.url, url: world.url, immersive: true, entryPoint: "east" } as unknown as import("@nswp/core").AirlockRequest;
const clean = (store = memory()) => (a: Parameters<typeof core.doorIsClean>[0]): a is DoorAssessment => core.doorIsClean(a, { allowAdult: false, store });

/** BitBrowser's `navigate`, stood in: what it was handed, and its answer. */
const shell = (answer?: boolean) => {
  const handed: unknown[][] = [];
  const navigate = (...args: unknown[]) => (handed.push(args), answer === undefined ? undefined : Promise.resolve(answer));
  return { handed, navigate };
};
const through = (a: DoorAssessment | { fatal: { code: string; path: string; message: string } }, o: { answer?: boolean; session?: boolean; held?: boolean; store?: Storage } = {}) => {
  const s = shell(o.answer);
  const went: string[] = [];
  const result = throughShell({
    req,
    assessing: Promise.resolve(a),
    navigate: s.navigate,
    clean: clean(o.store),
    take: async () => (o.session === false ? null : ({} as XRSession)),
    carry: () => ({ joined: true }),
    went: (x) => void went.push(x.origin),
    held: () => !!o.held,
  });
  return { s, went, result };
};

describe("which doors are clean, to go straight through", () => {
  it("a listed, verified world with nothing said against it", () => {
    expect(core.doorIsClean(door(), { allowAdult: false, store: memory() })).toBe(true);
    // Being there before isn't needed: every clean door goes straight through, not only known ones.
    expect(core.doorIsClean(door({ beenBefore: false, onList: false }), { allowAdult: false, store: memory() })).toBe(true);
  });
  it("not with a warning, a changed publisher, no proof, no protocol, or anything that stops a door", () => {
    const no = (a: Parameters<typeof core.doorIsClean>[0], store = memory()) => expect(core.doorIsClean(a, { allowAdult: false, store })).toBe(false);
    no(door({ warnings: [{ code: "portal_url_mismatch", path: "", message: "" }] }));
    no(door({ publisherChanged: true }));
    no(door({ verification: { verified: false } as DoorAssessment["verification"] }));
    no(door({ verification: null }));
    no(door({ nswpAware: false }));
    no(door({ operators: { say: "held" } }));
    no(door({ operators: { say: "blocked" } }));
    no(door({ world: { ...world, audience: "adult" } as World }));
    no({ fatal: { code: "destination_unresolved", path: "", message: "" } });
    // The visitor ticked "Always ask" for this world.
    no(door(), memory({ [core.ASK_ALWAYS]: { [core.approvalKeyOf(door())!]: true } }));
  });
});

describe("/go/ in a browser that takes doors itself (go/through.ts)", () => {
  it("found only where the browser offers navigate by name", () => {
    const w = (nswp: unknown) => ({ nswp }) as unknown as Window;
    expect(shellNavigate(w(undefined))).toBeNull();
    expect(shellNavigate(w({ navigate: () => {} }))).toBeNull();
    expect(shellNavigate(w({ navigate: () => {}, can: () => false }))).toBeNull();
    expect(shellNavigate(w({ navigate: () => {}, can: (n: string) => n === "navigate" }))).toBeTypeOf("function");
  });

  it("a clean door, with the session taken: handed to the browser, with the world's own address and what goes with them", async () => {
    const t = through(door());
    expect(await t.result).toBe("gone");
    expect(t.s.handed).toEqual([[{ url: door().url, entryPoint: "east" }, { immersive: true, joined: true }]]);
    expect(t.went).toEqual([origin]);
  });

  it("the browser said no: they stay", async () => {
    expect(await through(door(), { answer: false }).result).toBe("stayed");
    expect(await through(door(), { answer: true }).result).toBe("gone");
  });

  it("anything off, no session, or stopped: the chamber, and nothing handed", async () => {
    for (const t of [through(door({ warnings: [{ code: "no_manifest", path: "", message: "" }] })), through(door(), { session: false }), through(door(), { held: true }), through({ fatal: { code: "x", path: "", message: "" } })]) {
      expect(await t.result).toBe("chamber");
      expect(t.s.handed).toEqual([]);
      expect(t.went).toEqual([]);
    }
  });

  it("is used by /go/ only from a headset, outside the page that keeps the screen, and writes no flag in any address", async () => {
    const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
    const go = readFileSync(new URL("../src/go/airlock.ts", import.meta.url), "utf8");
    expect(go).toContain("const navigate = req.immersive && !inShell() ? shellNavigate() : null;");
    expect(go).not.toMatch(/through=1/);
  });
});
