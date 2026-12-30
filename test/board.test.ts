// @ts-expect-error node types are not in the site's own config
import { deflateRawSync } from "node:zlib";
import { expect, it, vi } from "vitest";
import type { NostrEvent } from "@nswp/core";
import { byThemselves, cardOf, dueLine, findIn, heldBy, inStage, moves, onHold, readCopy, stateLine, titleOf, toTry, withMine, type Entry } from "../src/shared/board.js";
import { boardDesk, readKeptBoard, UNDO_MS, type BoardKept } from "../src/shared/board-desk.js";

const NOW = Math.floor(new Date(2026, 11, 29, 16, 40).getTime() / 1000), ME = "1".repeat(64), PC = "2".repeat(64);
const raw = (id: string, more: Record<string, unknown> = {}) => ({ id, ref: "GARDEN-A1B", title: "A gate", area: "general", project: "Garden", priority: 2, status: "proposed", body: "", checks: [], requester: "owner", branch: "", pr: "", claim: null, created: NOW - 7200, updated: NOW - 7200, at: NOW - 3600, since: NOW - 7200, ...more });
const text = (cards: unknown[], more: Record<string, unknown> = {}, at = NOW) => JSON.stringify({ v: 1, at, z: deflateRawSync(new TextEncoder().encode(JSON.stringify({ cards, taken: {}, ...more }))).toString("base64") });
const A = "a1b2c3d4e5f6", B = "b1b2c3d4e5f6";

it("reads a copy field by field, and refuses another form", async () => {
  const b = await readCopy(text([raw(A, { said: "Close it", waits: "nonsense", live: { at: 5, url: "javascript:alert(1)" }, claim: { holder: "codex-laptop", machine: "Laptop", at: NOW, until: NOW + 9 } }), { id: "x" }, null], { taken: { ["c".repeat(24)]: "done", short: "done" }, left: 3 }));
  expect(b.cards).toHaveLength(1);
  expect(b.cards[0]).toMatchObject({ stage: "Requested", said: "Close it", waits: "", live: { url: "" }, claim: { who: "codex-laptop", chat: "" } });
  expect([...b.taken.keys()]).toEqual(["c".repeat(24)]);
  expect(b.left).toBe(3);
  await expect(readCopy(JSON.stringify({ v: 2, at: NOW, z: "" }))).rejects.toThrow();
});

it("says in one line how a card stands", async () => {
  const say = async (more: Record<string, unknown>) => stateLine((await readCopy(text([raw(A, more)]))).cards[0]!, NOW);
  const claim = { holder: "codex-laptop", machine: "Laptop", at: NOW - 900, until: NOW + 900 };
  expect(await say({})).toBe("Asked by you, today 14:40");
  expect(await say({ requester: "agent claude-laptop" })).toBe("Proposed by Claude, today 14:40");
  expect(await say({ status: "in progress", claim, at: NOW - 240 })).toBe("Codex on Laptop, last news 4 min ago");
  expect(await say({ status: "in progress", claim, waits: "tests" })).toBe("Codex on Laptop, waits for tests");
  const silent = { ...claim, until: NOW - 3600, quiet: NOW + 7200 };
  expect(await say({ status: "in progress", claim: silent, at: NOW - 9000 })).toBe("No word from Codex on Laptop since 15:40. No other agent takes it before 18:40");
  expect(await say({ status: "review", waits: "adam" })).toBe("Try it");
  expect(await say({ status: "done", live: { at: NOW - 3600, version: "1.2" } })).toBe("Live since 15:40");
  expect(await say({ status: "done", live: { at: NOW - 3600 } })).toBe("Done today 15:40");
  expect(await say({ status: "ready", stopped: true })).toBe("It stopped without saying why. Its work is kept.");
});

it("with its computer off, the last news has its time and not how long ago it was", async () => {
  const [c] = (await readCopy(text([raw(A, { status: "in progress", claim: { holder: "codex-laptop", machine: "Laptop", at: NOW - 900, until: NOW + 900 }, at: NOW - 240 })]))).cards;
  expect(stateLine(c!, NOW, new Map(), false)).toBe("Codex on Laptop, last news 16:36");
});

it("says what to try, with the address out of its sentence", async () => {
  const say = async (progress: string, more = {}) => toTry((await readCopy(text([raw(A, { status: "review", waits: "adam", claim: { holder: "claude", machine: "Desktop", at: NOW, until: NOW + 9 }, progress, ...more })]))).cards[0]!);
  expect(await say("Open the door twice: https://door.example/a?b=1.")).toEqual({ says: "Open the door twice.", url: "https://door.example/a?b=1" });
  expect(await say("Open the door twice (https://door.example/)")).toEqual({ says: "Open the door twice", url: "https://door.example/" });
  expect(await say("Open the door twice")).toEqual({ says: "Open the door twice", url: "" });
  expect(await say("http://door.example/ is no address to give")).toMatchObject({ url: "" });
  expect(await say("", { checks: ["It closes by itself"] })).toEqual({ says: "It closes by itself", url: "" });
  expect(await say("Red", { waits: "tests" })).toBeNull();
});

it("shows a due day only within a week or when it is late", async () => {
  const due = async (day: string) => dueLine((await readCopy(text([raw(A, { due: day })]))).cards[0]!, NOW);
  expect(await due("2027-01-31")).toBeNull();
  expect(await due("2026-12-31")).toEqual({ text: "Due December 31", late: false });
  expect(await due("2026-12-29")).toEqual({ text: "Due today", late: false });
  expect(await due("2026-12-28")).toEqual({ text: "Was due December 28", late: true });
});

it("puts what needs them first, and doesn't offer to move a card from under an agent", async () => {
  const { cards } = await readCopy(text([raw(A, { status: "review", waits: "tests" }), raw(B, { status: "review", waits: "adam" })]));
  expect(inStage(cards, "Testing").map((c) => c.id)).toEqual([B, A]);
  expect(moves(cards[0]!).map((m) => m.stage)).toEqual(["Requested", "Next", "Live"]);
  expect(byThemselves(cards[0]!)).toBe("Working comes by itself.");
  const [busy] = (await readCopy(text([raw(A, { status: "claimed", claim: { holder: "claude", machine: "Desktop", at: NOW, until: NOW + 9 } })]))).cards;
  expect(heldBy(busy!)).toBe("Claude on Desktop");
  expect(moves(busy!)).toEqual([]);
  // Its computer is silent: only they can tell whether it is still at work, so they may move it.
  const [silent] = (await readCopy(text([raw(A, { status: "in progress", claim: { holder: "claude", machine: "Desktop", at: NOW - 9000, until: NOW - 60, quiet: NOW + 9000 } })]))).cards;
  expect(moves(silent!).map((m) => m.stage)).toEqual(["Requested", "Next", "Live"]);
});

it("makes a title of their words without changing them", () => {
  expect(titleOf("The bench wobbles. Can it stand still?")).toBe("The bench wobbles");
  expect(titleOf("Make the light warmer")).toBe("Make the light warmer");
  const long = titleOf("a gate that closes by itself but slowly so that nobody gets hurt when they come home late");
  expect(long.length).toBeLessThanOrEqual(60);
  expect(long).toMatch(/\w…$/);
});

it("lays what they wrote over the copy, until the copy says it was taken", async () => {
  const entry = "d".repeat(24), id = await cardOf(entry);
  const mine: Entry[] = [{ entry, at: NOW, op: "add", id, item: { title: "Bench", said: "Bench." } }, { entry: "e".repeat(24), at: NOW + 1, op: "ready", id }];
  expect(withMine(null, mine)).toMatchObject([{ id, stage: "Next", said: "Bench.", mine: "new" }]);
  const b = await readCopy(text([raw(id, { status: "done" })], { taken: { [entry]: "done", ["e".repeat(24)]: "done" } }));
  expect(withMine(b, mine)).toMatchObject([{ id, stage: "Live" }]);
});

/** A desk with a made-up device, relay and computer. */
function made(o: { opens?: boolean; store?: { kept: BoardKept } } = {}) {
  const w = { now: NOW * 1000, relay: true, opens: o.opens ?? true, notes: [] as NostrEvent[], sent: [] as Record<string, unknown>[], store: o.store ?? { kept: { entries: [] } as BoardKept } };
  const local = new Map<string, string>();
  const box = () => ({
    async use(_: string, fn?: (k: BoardKept) => void) {
      if (!w.opens) return null;
      const k = readKeptBoard(structuredClone(w.store.kept));
      fn?.(k);
      w.store.kept = structuredClone(k);
      return k;
    }, lock() {}, forget() {},
  });
  const desk = boardDesk({
    me: () => ME, vault: async () => ({ open: async (n: NostrEvent) => n.content }) as never, box: box as never, computers: () => [PC], now: () => w.now,
    fetch: async () => (w.relay ? w.notes : null), leave: async (c) => (w.relay ? (w.sent.push(c), true) : false),
    storage: { getItem: (k) => local.get(k) ?? null, setItem: (k, v) => void local.set(k, v), removeItem: (k) => void local.delete(k) },
  });
  const copy = (cards: unknown[], more = {}, at = Math.floor(w.now / 1000)) => { w.notes = [{ id: `${at}`.padStart(64, "0"), pubkey: PC, kind: 30078, created_at: at, tags: [["d", "bitportal/board"]], content: text(cards, more, at), sig: "" }]; };
  return { w, desk, copy };
}
const settle = () => vi.waitFor(() => new Promise((r) => setTimeout(r, 5)));

it("keeps a request on the device before it is sent, sends it again after six days, and lets it go only at the board's word", async () => {
  const { w, desk } = made();
  w.relay = false;
  expect(await desk.add("The bench wobbles.", "Garden")).toBe(true);
  expect(w.store.kept.entries).toHaveLength(1);
  await settle();
  const { entry, id } = w.store.kept.entries[0]!;
  expect(desk.said(id)).toBe("Not sent yet. Goes out by itself.");

  // Another day, another page: it is there, and goes.
  const later = made({ store: w.store });
  await later.desk.open();
  await settle();
  expect(later.w.sent).toMatchObject([{ entry, op: "add", item: { said: "The bench wobbles.", project: "Garden" } }]);
  expect(later.desk.cards()).toMatchObject([{ id, stage: "Requested" }]);
  later.desk.tick();
  await settle();
  expect(later.w.sent).toHaveLength(1);
  later.w.now += 6 * 86400_000 + 60_000;
  later.desk.tick();
  await settle();
  expect(later.w.sent).toHaveLength(2);
  expect(later.w.sent[1]!.at).toBe(later.w.sent[0]!.at);

  later.w.now += 10_000;
  later.copy([raw(id, { title: "A bench that stands still" })], { taken: { [entry]: "done" } });
  await later.desk.open();
  expect(w.store.kept.entries).toEqual([]);
  expect(later.desk.cards()).toMatchObject([{ id, title: "A bench that stands still" }]);
});

it("a move can be taken back for ten seconds, then follows the card as it was seen", async () => {
  const { w, desk, copy } = made();
  copy([raw(A)]);
  await desk.open();
  const first = (await desk.move(desk.cards()[0]!, "ready"))!;
  expect(desk.cards()[0]!.stage).toBe("Next");
  expect(await desk.undo(first)).toBe(true);
  expect(desk.cards()[0]!.stage).toBe("Requested");
  await desk.move(desk.cards()[0]!, "ready");
  desk.tick();
  await settle();
  expect(w.sent).toEqual([]);
  w.now += UNDO_MS + 1;
  desk.tick();
  await settle();
  expect(w.sent).toMatchObject([{ op: "ready", id: A, since: NOW - 7200 }]);
  expect(w.sent[0]).not.toHaveProperty("hold");
  // The next one follows it by its id, also once a computer has it and no newer copy is here.
  const before = w.sent[0]!.entry as string;
  await desk.heard({ ok: true, entry: before, how: "done" });
  await desk.move(desk.cards()[0]!, "proposed");
  desk.hurry();
  await settle();
  expect(w.sent[1]).toMatchObject({ op: "proposed", since: before });
});

it("says so when a move came too late, and keeps what was refused to be read", async () => {
  const { desk, copy, w } = made();
  copy([raw(A)]);
  await desk.open();
  const entry = (await desk.move(desk.cards()[0]!, "done"))!;
  await desk.heard({ ok: true, entry, how: "late" });
  expect(desk.cards()[0]!.stage).toBe("Requested");
  expect(desk.said(A)).toMatch(/wasn't made$/);
  await desk.add("Something", "");
  await settle();
  const own = w.sent.at(-1)!, card = await cardOf(own.entry as string);
  await desk.heard({ ok: false, entry: own.entry, why: "too much", never: true });
  expect(desk.said(card)).toBe("Not taken: too much");
  expect(desk.cards().some((c) => c.id === card)).toBe(true);
  await desk.drop(card);
  expect(desk.cards().some((c) => c.id === card)).toBe(false);
});

it("says on the card why it waits and until when, sends nothing meanwhile, and is done once a computer took it", async () => {
  const { desk, w } = made();
  await desk.open();
  await desk.add("Something", "");
  await settle();
  const own = w.sent[0]!, card = await cardOf(own.entry as string), waits = { ok: false, entry: own.entry, why: "x", waits: true };
  await desk.heard({ ...waits, until: NOW + 3 * 3600 });
  expect(desk.said(card)).toBe("Waits until 19:40: BitRelay takes no more from your computer today");
  await desk.heard({ ...waits, until: NOW + 10 * 3600 });
  expect(desk.said(card)).toBe("Waits until tomorrow at 02:40: BitRelay takes no more from your computer today");
  w.now += 5 * 60_000;
  desk.tick();
  await settle();
  expect(w.sent).toHaveLength(1);
  w.now += 11 * 3600_000;
  expect(desk.said(card)).toBe("Waits for a computer to take it");
  await desk.heard({ ok: true, entry: own.entry, how: "done" });
  expect(desk.said(card)).toBe("");
});

it("without a yes from the sign-in it says that words stay only in this page, and puts them down once it can", async () => {
  const { w, desk } = made({ opens: false });
  w.relay = false;
  await desk.add("Kept for later", "");
  expect(desk.holds()).toBe(true);
  expect(desk.asOf(true)).toMatch(/only while this page is open\.$/);
  w.opens = true;
  desk.tick();
  await settle();
  expect(w.store.kept.entries).toHaveLength(1);
  expect(desk.holds()).toBe(false);
});

it("takes no copy from anybody but their own computers", async () => {
  const { w, desk, copy } = made();
  copy([raw(A)]);
  w.notes = [{ ...w.notes[0]!, pubkey: "3".repeat(64) }];
  await desk.open();
  expect(desk.board()).toBeNull();
});

it("begins the next request with the project chosen last", async () => {
  const { w, desk } = made();
  await desk.choose("Garden");
  const later = made({ store: w.store });
  await later.desk.open();
  expect(later.desk.project()).toBe("Garden");
  await later.desk.choose("");
  expect(w.store.kept.project).toBeUndefined();
});

it("keeps the words typed and not added yet", async () => {
  const { w, desk } = made();
  await desk.write("Half a sente");
  const later = made({ store: w.store });
  await later.desk.open();
  expect(later.desk.draft()).toBe("Half a sente");
  await later.desk.write("");
  expect(w.store.kept.draft).toBeUndefined();
});

// ---- A board too large for one note (nswp-agents D444) ----
const shelfText = (k: number, cards: unknown[], at = NOW) => JSON.stringify({ v: 1, at, z: deflateRawSync(new TextEncoder().encode(JSON.stringify({ shelf: k, cards }))).toString("base64") });
const noteOf = (d: string, content: string, at = NOW, pubkey = PC): NostrEvent => ({ id: `${d}${at}${pubkey[0]}`.padEnd(64, "0"), pubkey, kind: 30078, created_at: at, tags: [["d", d]], content, sig: "" });
const many = async (notes: () => NostrEvent[] | null, storage = new Map<string, string>(), ask?: (c: Record<string, unknown>) => Promise<Record<string, unknown> | null>) => {
  let kept: BoardKept = { entries: [] };
  const vault = async () => ({ open: async (n: { content: string }) => n.content }) as never;
  return boardDesk({
    me: () => ME, vault, computers: () => [PC], now: () => NOW * 1000, fetch: async () => notes(), leave: async () => true, ...(ask ? { ask } : {}),
    box: () => ({ lock() {}, use: async (_: string, fn?: (k: BoardKept) => void) => { fn?.(kept); return kept = structuredClone(kept); } }) as never,
    storage: { getItem: (k) => storage.get(k) ?? null, setItem: (k, v) => void storage.set(k, v), removeItem: (k) => void storage.delete(k) },
  });
};

it("puts a large board together from its shelves, the board's own copy first, and has it all again without the relay", async () => {
  const C = "c1b2c3d4e5f6", store = new Map<string, string>();
  const main = noteOf("bitportal/board", text([raw(A, { status: "ready" })], { shelved: 2 }));
  const notes = [main, noteOf("bitportal/board/2", shelfText(2, [raw(A), raw(B)], NOW - 60), NOW - 60), noteOf("bitportal/board/4", shelfText(4, [raw(C)]), NOW), noteOf("bitportal/board/5", shelfText(6, [raw("f1b2c3d4e5f6")]), NOW), noteOf("bitportal/board/6", shelfText(6, [raw("f2b2c3d4e5f6")]), NOW, "9".repeat(64))];
  const desk = await many(() => notes, store);
  await desk.open();
  expect(desk.cards().map((c) => [c.id, c.status]).sort()).toEqual([[A, "ready"], [B, "proposed"], [C, "proposed"]]);
  expect(desk.missing()).toBe(0);
  const again = await many(() => null, store);
  await again.open();
  expect(again.cards()).toHaveLength(3);
});

it("says until when no newer board comes, where BitRelay takes no more from their computer", async () => {
  let notes = [noteOf("bitportal/board", text([raw(A)], { full: NOW + 7200 }))];
  const desk = await many(() => notes, new Map());
  await desk.open();
  expect(desk.asOf(true)).toMatch(/^As of \d\d:\d\d\. It stays as it is until \d\d:\d\d: BitRelay takes no more from your computer before then\.$/);
  notes = [noteOf("bitportal/board", text([raw(A)], {}, NOW + 9), NOW + 9)];
  const next = await many(() => notes, new Map());
  await next.open();
  expect(next.asOf(true)).toMatch(/^As of \d\d:\d\d\.$/);
});

it("says how many are on the way where a shelf didn't come, and leaves old shelves alone once the board fits again", async () => {
  let notes = [noteOf("bitportal/board", text([], { shelved: 3 })), noteOf("bitportal/board/3", shelfText(3, [raw(B)]))];
  const store = new Map<string, string>(), desk = await many(() => notes, store);
  await desk.open();
  expect(desk.asOf(true)).toMatch(/^As of \d\d:\d\d\. 2 more are on the way\.$/);
  notes = [noteOf("bitportal/board", text([raw(A)], {}, NOW + 9), NOW + 9), notes[1]!];
  const next = await many(() => notes, store);
  await next.open();
  expect(next.cards().map((c) => c.id)).toEqual([A]);
});

it("fetches the words a copy had no room for, and forgets them when the card changes", async () => {
  const asked: unknown[] = [], notes = [noteOf("bitportal/board", text([raw(A, { body: "The begin…", cut: true })]))];
  let answer: Record<string, unknown> | null = null;
  const desk = await many(() => notes, new Map(), async (c) => { asked.push(c); return answer; });
  await desk.open();
  const c = desk.cards()[0]!;
  expect(await desk.rest(c)).toBe(false);
  answer = { ok: true, item: raw(A, { body: "The beginning and the end" }) };
  expect(await desk.rest(c)).toBe(true);
  expect(asked[0]).toEqual({ op: "get", id: A });
  expect(desk.whole(c)).toMatchObject({ body: "The beginning and the end", cut: false });
  expect(desk.whole({ ...c, updated: c.updated + 1 })).toMatchObject({ body: "The begin…", cut: true });
});

it("keeps what is on hold apart, only while it is a request with nothing open", async () => {
  const { cards } = await readCopy(text([raw(A, { priority: 3 }), raw(B), raw("c1b2c3d4e5f6", { priority: 3, status: "ready" }), raw("d1b2c3d4e5f6", { priority: 3, asks: { id: "x", says: "Left?", by: "claude", choices: [] } })]));
  expect(cards.map(onHold)).toEqual([true, false, false, false]);
  expect(stateLine(cards[0]!, NOW)).toBe("On hold");
});

it("finds cards by all the words, wherever they stand", async () => {
  const { cards } = await readCopy(text([raw(A, { title: "A gate", said: "It should close by itself" }), raw(B, { title: "Ivy", ref: "GARDEN-FFF" })]));
  expect(findIn(cards, " CLOSE gate ").map((c) => c.id)).toEqual([A]);
  expect(findIn(cards, "garden-fff").map((c) => c.id)).toEqual([B]);
  expect(findIn(cards, "gate ivy")).toEqual([]);
  expect(findIn(cards, " ")).toHaveLength(2);
});
