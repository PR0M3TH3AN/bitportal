// Another AI goes on with a chat: what they read before Send, one press that never starts two, and what comes back.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { MOVES_KEY, switcher, type Outcome } from "../src/shared/agents-switch.js";
import { backAbove, beforeWords, besidesSent, copyMore, endedWords, moreWords, readLeaves, shortLines, whyMore, whyWords } from "../src/shared/agents-switch-words.js";
import { givenBack, goesOnAt, olderIn, wholeChat } from "../src/shared/agents-one-chat.js";
import { typedIn } from "../src/shared/agent-delivery.js";
import { readSession, type AgentSession } from "../src/shared/agents-format.js";
import type { AgentLine } from "../src/shared/agents.js";
import { finalizeEvent, getConversationKey, getPublicKey, nip44Decrypt, nip44Encrypt } from "@nswp/core";
import { keepDrafts } from "../src/agents/drafts.js";
import { heldWords } from "../src/agents/held-words.js";
import type { Vault } from "../src/shared/sync.js";

const OWNER = "a".repeat(64), HOST = "b".repeat(64);
const uuid = (n: number) => `${String(n).repeat(8)}-1111-4111-8111-111111111111`;
const OLD = uuid(1), NEW = uuid(2), PRESS = uuid(9);

function desk(leaves: Record<string, unknown> | null = { ok: true, folder: "copy", because: "claude-app", changed: 2, installs: true }) {
  const entries = new Map<string, string>();
  const storage = { getItem: (k: string) => entries.get(k) ?? null, setItem: (k: string, v: string) => void entries.set(k, v) };
  const sessions: AgentSession[] = [{ id: OLD, kind: "claude", where: "app", title: "The walls", folder: "/w", state: "idle", updated: 100, can: ["send"] }];
  const asked: Record<string, unknown>[] = [], out: Outcome[] = [];
  let heard: (c: Record<string, unknown>) => void = () => {}, sends = { ok: true, said: "" };
  const box = { switches: true, owner: OWNER as string | null };
  const agents = {
    computers: () => [{ host: { pubkey: HOST, owner: OWNER, name: "Desk", addedAt: 1, relays: [] }, switches: box.switches }],
    session: (_: string, id: string) => sessions.find((s) => s.id === id) ?? null,
    ask: async () => leaves ? { answered: true, ok: true, why: "", content: leaves } : { answered: false, ok: false, why: "", content: {} },
    takeover: async (_: string, c: Record<string, unknown>, h: typeof heard) => { asked.push(c); heard = h; return sends; },
  } as unknown as Parameters<typeof switcher>[0]["agents"];
  const make = () => switcher({ agents, owner: () => box.owner, changed() {}, done: (o) => void out.push(o), storage, uuid: () => PRESS });
  return { make, asked, out, sessions, entries, box, say: (c: Record<string, unknown>) => heard(c), refuse: (said: string) => { sends = { ok: false, said }; } };
}
beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());
const settle = () => vi.advanceTimersByTimeAsync(0);
async function pressed(d: ReturnType<typeof desk>) {
  const s = d.make();
  s.choose(HOST, OLD, true);
  await settle();
  expect(s.go(HOST, OLD, "Paint them green")).toBe(PRESS);
  await settle();
  return s;
}

it("is offered only where the computer can do it, and never for a chat that somebody goes on with already", () => {
  const d = desk(), s = d.make();
  expect(s.offered(HOST, OLD)).toBe("codex");
  d.sessions[0]!.goesOn = { kind: "codex", session: NEW };
  expect(s.offered(HOST, OLD)).toBe("");
  delete d.sessions[0]!.goesOn;
  d.box.switches = false;
  expect(s.offered(HOST, OLD)).toBe("");
  s.choose(HOST, OLD, true);
  expect(s.chosen(HOST, OLD)).toBe("");
});

it("choosing starts nothing, says what happens before Send, and is undone by choosing back", async () => {
  const d = desk(), s = d.make();
  s.choose(HOST, OLD, true);
  expect(s.ready(HOST, OLD)).toBe(false);
  expect(s.words(HOST, OLD)).toEqual(["Checking how Codex can go on here…"]);
  await settle();
  expect(s.words(HOST, OLD)).toEqual(["Codex goes on from here, in a copy of your folder, unsaved work included.", "This chat, and the files Codex opens, go to OpenAI."]);
  expect(s.more(HOST, OLD)).toEqual(["Its first answer takes longer: it reads this chat first.", "The Claude app still has this chat open, so it’s a copy.",
    "Files like .env and installed programs aren’t in the copy. Codex may have to install things first."]);
  expect(s.ready(HOST, OLD)).toBe(true);
  s.choose(HOST, OLD, false);
  expect([s.chosen(HOST, OLD), s.words(HOST, OLD), s.go(HOST, OLD, "x"), d.asked]).toEqual(["", [], "", []]);
});

it("says why not, and Send stays shut", async () => {
  const d = desk({ ok: false, why: "midway" }), s = d.make();
  s.choose(HOST, OLD, true);
  await settle();
  expect(s.words(HOST, OLD)).toEqual(["Claude stopped in the middle of joining two versions. That has to be finished on your computer first."]);
  expect(s.go(HOST, OLD, "x")).toBe("");
  const silent = desk(null), t = silent.make();
  t.choose(HOST, OLD, true);
  await settle();
  expect(t.words(HOST, OLD)[0]).toContain("Your computer didn’t answer");
  expect(t.ready(HOST, OLD)).toBe(false);
});

it("one press is one start: a second is refused, and every later question has the same id and no words", async () => {
  const d = desk(), s = await pressed(d);
  expect(s.go(HOST, OLD, "again")).toBe("");
  expect(s.words(HOST, OLD)).toEqual(["Codex is taking over. This can take two minutes."]);
  expect(s.any()).toBe(true);
  d.say({ ok: true, id: PRESS, kind: "codex", delivery: "preparing" });
  expect(s.words(HOST, OLD)).toEqual(["Codex is taking over. This can take two minutes."]);
  await vi.advanceTimersByTimeAsync(200_000);
  expect(d.asked.length).toBeGreaterThan(2);
  expect(d.asked.filter((c) => c.text !== undefined)).toHaveLength(1);
  expect(new Set(d.asked.map((c) => c.id))).toEqual(new Set([PRESS]));
  d.say({ ok: true, id: PRESS, session: NEW, kind: "codex", folder: "copy", delivery: "started" });
  expect(d.out).toMatchObject([{ state: "on", from: OLD, to: NEW }]);
  d.say({ ok: true, how: "app-server", delivery: "completed" });
  expect(d.out.map((o) => o.state)).toEqual(["on", "ended"]);
  expect(s.any()).toBe(false);
  expect(JSON.parse(d.entries.get(MOVES_KEY)!)).toEqual([]);
});

it("no answer: it says so, asks, and never sends the words again", async () => {
  const d = desk(), s = await pressed(d);
  await vi.advanceTimersByTimeAsync(20_100);
  expect(s.words(HOST, OLD)).toEqual(["Checking whether Codex has started…"]);
  await vi.advanceTimersByTimeAsync(41_000);
  expect(s.words(HOST, OLD)).toEqual(["Your computer isn’t answering. Nothing starts twice."]);
  expect(s.busy(HOST, OLD)).toBe(true);
  // The computer never had it: what is asked without the words is refused for having none.
  d.say({ ok: false, id: PRESS, why: "takeover needs text, at most 20000 characters" });
  expect(d.out).toMatchObject([{ state: "failed", text: "Paint them green" }]);
  expect(s.words(HOST, OLD)[0]).toBe("It didn’t reach your computer. Nothing was started.");
  expect(s.busy(HOST, OLD)).toBe(false);
});

it("the page may be closed only once the computer has answered this press, and again only then on a page opened later", async () => {
  const d = desk(), s = await pressed(d);
  // The relay took it, or perhaps not yet, and the computer is silent: a phone put away now could hold it back.
  expect(s.taken(HOST, OLD)).toBe(false);
  await vi.advanceTimersByTimeAsync(90_000);
  expect([s.busy(HOST, OLD), s.taken(HOST, OLD)]).toEqual([true, false]);
  d.say({ ok: true, id: PRESS, kind: "codex", delivery: "preparing" });
  expect(s.taken(HOST, OLD)).toBe(true);
  const later = d.make();
  later.resume();
  await settle();
  expect([later.busy(HOST, OLD), later.taken(HOST, OLD)]).toEqual([true, false]);
  d.say({ ok: false, id: PRESS, delivery: "unsure" });
  expect(later.taken(HOST, OLD)).toBe(true);
});

it("both have run out: the other one has none left either; an hour or credits say more than that", async () => {
  const said = async (more: Record<string, unknown>) => {
    const d = desk(), s = await pressed(d);
    d.say({ ok: false, id: PRESS, kind: "codex", delivery: "failed", why: "no-allowance", free: true, ...more });
    return [s.words(HOST, OLD, true), s.words(HOST, OLD)];
  };
  expect(await said({})).toEqual([["Codex has no allowance left either."], ["Codex has no allowance left. Your chat with Claude is as it was."]]);
  expect((await said({ says: "Try again at 6 pm." }))[0]).toEqual(["Codex has no allowance left either. Codex says: “Try again at 6 pm.”"]);
  expect((await said({ credits: true }))[0]).toEqual(["Codex is out of credits. Your chat with Claude is as it was."]);
  expect((await said({ why: "signed-out" }))[0]).toEqual(["Codex is signed out on your computer. Sign it in there to go on. Your chat with Claude is as it was."]);
});

it("nothing left this device: said at once", async () => {
  const d = desk();
  d.refuse("None of Desk's relays took it.");
  const s = await pressed(d);
  expect(d.out).toMatchObject([{ state: "failed" }]);
  expect(s.words(HOST, OLD)[0]).toBe("None of Desk's relays took it.");
});

it("a page closed meanwhile asks again with the same id, and keeps no word of theirs", async () => {
  const d = desk();
  await pressed(d);
  expect(d.entries.get(MOVES_KEY)).toContain(PRESS);
  expect(d.entries.get(MOVES_KEY)).not.toContain("Paint");
  const later = d.make();
  d.asked.length = 0;
  later.resume();
  await settle();
  expect(d.asked).toEqual([{ id: PRESS, session: OLD, kind: "codex" }]);
  expect(later.words(HOST, OLD)).toEqual(["Checking whether Codex has started…"]);
  // For somebody else nothing is asked.
  const other = d.make();
  d.box.owner = "c".repeat(64);
  d.asked.length = 0;
  other.resume();
  await settle();
  expect(d.asked).toEqual([]);
});

it("the first turn failed and nothing was changed: the old chat has it back, also where the page missed the start", async () => {
  for (const missed of [false, true]) {
    const d = desk(), s = await pressed(d);
    if (!missed) d.say({ ok: true, id: PRESS, session: NEW, kind: "codex", delivery: "started" });
    d.say(missed ? { ok: false, id: PRESS, why: "no-allowance", says: "Try again at 6 pm." } : { ok: false, id: PRESS, kind: "codex", delivery: "failed", why: "no-allowance", says: "Try again at 6 pm.", free: true });
    expect(d.out.at(-1)).toMatchObject({ state: "freed", from: OLD, text: "Paint them green" });
    expect(s.words(HOST, OLD)).toEqual(["Codex has no allowance left. Your chat with Claude is as it was. Codex says: “Try again at 6 pm.”"]);
    s.read(HOST, OLD);
    expect(s.words(HOST, OLD)).toEqual([]);
  }
});

// As a real Codex ended on 25 December 2026, with its words made shorter and the numbers made up.
it("out of credits: said at once, with the words back; where it opens again by itself, the hour instead of \"add credits\"", async () => {
  const says = "Your workspace is out of credits. Add credits to continue.", end = { ok: false, id: PRESS, kind: "codex", delivery: "failed", why: "no-allowance", says, free: true };
  const said = async (more: Record<string, unknown>) => {
    const d = desk(), s = await pressed(d);
    d.say({ ok: true, id: PRESS, session: NEW, kind: "codex", delivery: "started" });
    d.say({ ...end, ...more });
    expect(d.out.at(-1)).toMatchObject({ state: "freed", from: OLD, text: "Paint them green" });
    expect(s.busy(HOST, OLD)).toBe(false);
    return s.words(HOST, OLD).join(" ");
  };
  expect(await said({ credits: true })).toBe("Codex is out of credits. Your chat with Claude is as it was.");
  // Where the record names both, the hour counts: nobody buys what comes back by itself.
  for (const more of [{}, { credits: true }]) {
    const soon = await said({ until: Math.floor(Date.now() / 1000) + 7200, ...more });
    expect(soon).toMatch(/^Codex can go on (at|from \S+,) .*\d.*\. Your chat with Claude is as it was\.$/);
    expect(soon).not.toContain("credits");
  }
  // An older helper, or an hour that makes no sense: Codex's own words, and no hour.
  for (const more of [{}, { until: 5 }, { until: "soon" }, { until: Math.floor(Date.now() / 1000) + 400 * 86400 }])
    expect(await said(more)).toBe(`Codex has no allowance left. Your chat with Claude is as it was. Codex says: “${says}”`);
});

it("it failed after changing something: it stays, and the way back is beside the words", async () => {
  const d = desk(), s = await pressed(d);
  d.say({ ok: true, id: PRESS, session: NEW, kind: "codex", delivery: "started" });
  d.sessions.push({ id: NEW, kind: "codex", where: "runner", title: "The walls", folder: "/c", state: "idle", updated: 200, can: ["send"], cameFrom: { kind: "claude", session: OLD, copy: true } });
  d.say({ ok: false, id: PRESS, kind: "codex", delivery: "failed", why: "signed-out", changed: true });
  expect(d.out.at(-1)).toMatchObject({ state: "changed", to: NEW });
  expect(s.trouble(HOST, NEW)).toBe(true);
  expect(s.offered(HOST, NEW)).toBe("claude");
  expect(s.words(HOST, NEW)[0]).toBe("Codex is signed out on your computer. Sign it in there to go on. What it did so far is kept.");
});

it("the way back that ended early never claims that something was changed", async () => {
  const d = desk({ ok: true, back: true, folder: "copy" }), s = await pressed(d);
  expect(beforeWords(readLeaves({ ok: true, back: true, folder: "copy" }), "claude")).toEqual(["Claude goes on, and is told what Codex did. Its work comes along.", "This chat, and the files Claude opens, go to Anthropic."]);
  d.say({ ok: true, id: PRESS, session: NEW, kind: "codex", back: true, how: "resume", delivery: "started" });
  d.say({ ok: false, how: "resume", delivery: "failed", why: "the turn ended with 1" });
  expect(s.words(HOST, NEW)[0]).toBe("Codex is back, but its first turn ended early. Send again to go on.");
  // Nobody is told to send again where that can't help.
  const back = (c: { why: string; until?: string; credits?: boolean }) => endedWords({ ...c, free: false, back: true }, "claude");
  expect(back({ why: "no-allowance" })).toBe("Claude is back, but has no allowance left.");
  expect(back({ why: "no-allowance", until: "at 18:30" })).toBe("Claude is back, but has no allowance left. It can go on at 18:30.");
  expect(back({ why: "no-allowance", credits: true })).toBe("Claude is back, but is out of credits.");
  expect(back({ why: "signed-out" })).toBe("Claude is back, but signed out on your computer. Sign it in there to go on.");
});

it("every reason the computer can give has words of its own, without a code in them", () => {
  const codes = ["moved", "off", "no-git", "no-commit", "no-folder", "not-allowed", "midway", "inner-repository", "too-large", "builds", "unreadable", "changing", "both", "in-the-way", "working", "old-working", "old-open", "others", "unknown"];
  for (const why of codes) for (const to of ["claude", "codex"] as const) {
    const words = whyWords({ why }, to);
    expect(words).not.toMatch(/can’t go on here: /);
    if (why.includes("-")) expect(words).not.toContain(why);
  }
  expect(whyMore({ why: "both", branch: "agents/12ab34cd" }, "claude")).toEqual(["Codex’s work is in its copy of the folder, on the branch agents/12ab34cd."]);
  expect(whyWords({ why: "in-the-way", file: ".env" }, "claude")).toBe("Codex made a file that Claude’s folder already has: .env. Neither was touched.");
  expect(whyWords({ why: "in-the-way" }, "claude")).toBe("Codex made a file that Claude’s folder already has. Neither was touched.");
  // "As it was" only where that is certain.
  expect(endedWords({ why: "no-allowance", free: false }, "codex")).toBe("Codex has no allowance left. What it did so far is kept.");
});

it("a copy says whose work comes home, and that it is told if that can't be done", () => {
  expect(copyMore("codex")).toBe("Codex works in a copy of your folder. When Claude goes on, Codex’s work comes into your folder. If that can’t be done, you’re told. Files like .env and installed programs aren’t in the copy.");
});

it("short lines keep every word", () => {
  const all = readLeaves({ ok: true, folder: "copy", because: "claude-app", installs: true }), words = [...beforeWords(all, "codex"), ...moreWords(all, "codex")], lines = shortLines(words);
  expect(lines.every((l) => l.length <= 110)).toBe(true);
  expect(lines.join(" ")).toBe(words.join(" "));
});

// ---- One conversation ----
const line = (key: string, at: number, who: AgentLine["who"], text = key): AgentLine => ({ key, at, who, text });
function chats(sessions: Partial<AgentSession>[], lines: Record<string, AgentLine[]>, more: string[] = []) {
  return {
    session: (_: string, id: string) => (sessions.find((s) => s.id === id) as AgentSession) ?? null,
    lines: (_: string, id: string) => lines[id] ?? [], earlier: (_: string, id: string) => more.includes(id), showEarlier: async () => {},
  };
}
const taken = { id: NEW, kind: "codex", updated: 50, cameFrom: { kind: "claude", session: OLD, copy: false } } as const;

it("the old chat stands above, a line says who took over, and each answer keeps its AI", () => {
  const a = chats([taken], { [OLD]: [line("a", 10, "user"), line("b", 20, "agent")], [NEW]: [line("c", 30, "user"), line("d", 40, "agent")] });
  const all = wholeChat(a, HOST, NEW);
  expect(all.map((l) => [l.text, l.by ?? ""])).toEqual([["a", "claude"], ["b", "claude"], ["Codex took over", ""], ["c", "codex"], ["d", "codex"]]);
  expect(all.map((l) => l.session)).toEqual([OLD, OLD, undefined, NEW, NEW]);
  // The same line is the same object each time: what was drawn or read before is found again.
  expect(wholeChat(a, HOST, NEW)[0]).toBe(all[0]);
});

it("going back goes on in the same place", () => {
  const a = chats([{ id: OLD, kind: "claude", updated: 60, cameFrom: { kind: "codex", session: NEW, copy: true } }],
    { [OLD]: [line("a", 10, "user"), line("b", 20, "agent"), line("e", 50, "user"), line("f", 60, "agent")], [NEW]: [line("c", 30, "user"), line("d", 40, "agent")] });
  expect(wholeChat(a, HOST, OLD).map((l) => l.text)).toEqual(["a", "b", "Codex took over", "c", "d", "Claude is back · it was told what Codex did", "e", "f"]);
});

it("says at once that the other took over, and never hides a gap", () => {
  const old = [line("a", 10, "user"), line("b", 20, "agent")];
  expect(wholeChat(chats([taken], { [OLD]: old }), HOST, NEW).map((l) => l.text)).toEqual(["a", "b", "Codex took over"]);
  // The new one has more that isn't loaded: nothing from before that shows yet, and its page comes first.
  const a = chats([taken], { [OLD]: old, [NEW]: [line("d", 40, "agent")] }, [OLD, NEW]);
  expect(wholeChat(a, HOST, NEW).map((l) => l.text)).toEqual(["d"]);
  expect(olderIn(a, HOST, NEW)).toBe(NEW);
  expect(olderIn(chats([taken], { [OLD]: old, [NEW]: [line("d", 40, "agent")] }, [OLD]), HOST, NEW)).toBe(OLD);
  expect(olderIn(chats([taken], {}), HOST, NEW)).toBe("");
});

it("reads who goes on from the computer's list, and follows only a chat that is listed", () => {
  const raw = { id: OLD, kind: "claude", where: "app", title: "T", folder: "/w", state: "idle", updated: 1, can: [], goesOn: { kind: "codex", session: NEW } };
  const s = readSession(raw)!;
  expect(s.goesOn).toEqual({ kind: "codex", session: NEW });
  expect(readSession({ ...raw, goesOn: { kind: "other", session: NEW }, cameFrom: { kind: "codex", session: "../x" } })).not.toHaveProperty("goesOn");
  expect(readSession({ ...raw, cameFrom: { kind: "codex", session: "../x" } })).not.toHaveProperty("cameFrom");
  expect(goesOnAt({ session: () => null }, HOST, s)).toBe("");
  expect(goesOnAt({ session: () => s }, HOST, s)).toBe(NEW);
});

// ---- Their message, should the page be closed meanwhile ----
const me = new Uint8Array(32).fill(7), ME = getPublicKey(me), seal = getConversationKey(me, ME);
const vault: Vault = { pubkey: ME, sign: async (t) => finalizeEvent(t, me), seal: async (t) => nip44Encrypt(t, seal), open: async (n) => nip44Decrypt(n.content, seal) };

it("pressed, closed, failed, opened again: the words are back in the box, and nothing readable lay on the device", async () => {
  vi.useRealTimers();
  const d = desk();
  d.box.owner = ME;
  const agents = { ask: async () => ({ answered: true, ok: true, why: "", content: { ok: true, folder: "copy" } }), session: (_: string, id: string) => d.sessions.find((s) => s.id === id) ?? null,
    computers: () => [{ host: { pubkey: HOST, owner: ME, name: "Desk", addedAt: 1, relays: [] }, switches: true }] };
  let heard: (c: Record<string, unknown>) => void = () => {};
  const storage = { getItem: (k: string) => d.entries.get(k) ?? null, setItem: (k: string, v: string) => void d.entries.set(k, v), removeItem: (k: string) => void d.entries.delete(k) };
  /** A page of theirs: the unsent words, the presses, and what holds the words of those. */
  const page = () => {
    const drafts = new Map<string, string>(), kept = keepDrafts({ storage, alone: (work) => work(), mayKeep: () => true, vault: async () => vault }), back: string[] = [];
    const presses = switcher({ agents: { ...agents, takeover: async (_: string, _c: unknown, h: typeof heard) => { heard = h; return { ok: true, said: "" }; } } as unknown as Parameters<typeof switcher>[0]["agents"],
      owner: () => ME, changed() {}, storage, uuid: () => PRESS, done() {} });
    const held = heldWords({ drafts, presses, most: 60, show() {}, told: (key, _kind, fits) => void back.push(key + (fits ? "" : " waits")) });
    return { drafts, kept, presses, held, back, save: () => kept.save(ME, { drafts: [...drafts], sending: [] }),
      open: async () => { for (const [key, words] of (await kept.load(ME))?.drafts ?? []) drafts.set(key, words); presses.resume(); held.look(); } };
  };
  const from = HOST + "/" + OLD, first = page();
  first.presses.choose(HOST, OLD, true);
  await new Promise((r) => setTimeout(r));
  const press = first.presses.go(HOST, OLD, "Paint them green");
  expect(press).toBe(PRESS);
  first.held.keep(from, press, "Paint them green");
  expect(await first.save()).toBe(true);
  expect([...d.entries.values()].join()).not.toContain("Paint");

  // Still open: they wait, and the box doesn't show them.
  const second = page();
  await second.open();
  expect([second.drafts.has(from), second.held.of(from, PRESS)]).toEqual([false, "Paint them green"]);
  heard({ ok: false, id: PRESS, kind: "codex", delivery: "failed", why: "no-allowance", free: true });

  const third = page();
  await third.open();
  expect([third.drafts.get(from), third.back, third.held.of(from, PRESS)]).toEqual(["Paint them green", [from], undefined]);
  // Once, and not again on the page after that.
  third.drafts.delete(from);
  await third.save();
  const fourth = page();
  await fourth.open();
  expect(fourth.drafts.size).toBe(0);
});

/** One press that failed with nothing changed, as `left` tells it until its words are back. */
function given(to?: string) {
  const drafts = new Map<string, string>(), shown: string[] = [], told: string[] = [];
  let state: "freed" | "over" = "freed", busy = "";
  const held = heldWords({ drafts, most: 60, busy: (key) => key === busy, show: (key, words) => void shown.push(key + ": " + words), told: (key, _kind, fits) => void told.push(key + (fits ? "" : " waits")),
    presses: { left: () => ({ state, kind: "codex", ...(to ? { to } : {}) }), putBack: () => { state = "over"; } } });
  return { drafts, shown, told, held, busy: (key: string) => { busy = key; }, open: () => state === "freed" };
}

it("found on a page opened later: the message stands above what they have begun since, and neither is lost", () => {
  const p = given();
  p.drafts.set("h/1#p", "Paint them green"), p.drafts.set("h/1", "And the shed");
  p.held.look();
  expect([[...p.drafts], p.shown, p.told, p.open()]).toEqual([[["h/1", "Paint them green\n\nAnd the shed"]], ["h/1: Paint them green\n\nAnd the shed"], ["h/1"], false]);
  p.held.look();
  expect([p.drafts.size, p.told.length]).toEqual([1, 1]);
});

it("heard on the page that pressed: the same, with what they began in the chat it went to", () => {
  const p = given("h/2");
  p.drafts.set("h/1#p", "Paint them green"), p.drafts.set("h/2", "And the shed");
  expect(p.held.bring("h/1", "p", "Paint them green", "h/2")).toBe(true);
  expect([[...p.drafts], p.open()]).toEqual([[["h/1", "Paint them green\n\nAnd the shed"]], false]);
});

it("too long together, nothing is cut: the message waits, says so once, and comes back when the box is empty", () => {
  for (const later of [true, false]) {
    const p = given(), long = "x".repeat(50);
    p.drafts.set("h/1#p", "Paint them green"), p.drafts.set("h/1", long);
    if (later) p.held.look();
    else expect(p.held.bring("h/1", "p", "Paint them green")).toBe(false);
    p.held.look();
    expect([p.drafts.get("h/1"), p.drafts.get("h/1#p"), p.held.waiting("h/1"), p.held.waiting("h/2"), p.told]).toEqual([long, "Paint them green", true, false, later ? ["h/1 waits"] : []]);
    p.drafts.delete("h/1");
    p.held.look();
    expect([[...p.drafts], p.held.waiting("h/1"), p.told.at(-1)]).toEqual([[["h/1", "Paint them green"]], false, "h/1"]);
  }
});

it("nothing is put into a box whose words are being sent or spoken: it follows right after", () => {
  const p = given("h/2");
  p.drafts.set("h/2", "And the shed");
  p.busy("h/2");
  expect(p.held.bring("h/1", "p", "Paint them green", "h/2")).toBe(false);
  expect([p.drafts.get("h/2"), p.drafts.get("h/1#p"), p.open()]).toEqual(["And the shed", "Paint them green", true]);
  p.busy("");
  p.held.look();
  expect([...p.drafts]).toEqual([["h/1", "Paint them green\n\nAnd the shed"]]);
});

it("words that stand there already aren't doubled", () => {
  expect([backAbove("Green", ""), backAbove("Green", "Green"), backAbove("Green", "Green, and the shed"), backAbove("Green", "The shed")]).toEqual(["Green", "Green", "Green, and the shed", "Green\n\nThe shed"]);
});

it("a first turn that went well takes the kept words away", async () => {
  const drafts = new Map([["h/1#p", "Sent"], ["h/2", "Still writing"]]), back = vi.fn();
  heldWords({ drafts, presses: { left: () => ({ state: "over", kind: "codex" }), putBack() {} }, most: 60, show: back, told: back }).look();
  expect([[...drafts], back.mock.calls.length]).toEqual([[["h/2", "Still writing"]], 0]);
});

it("words that have gone don't stay in the box, and what was written below them since does", () => {
  expect([besidesSent("Green", "Green"), besidesSent("Green\n\nAnd the shed", "Green"), besidesSent("Greener", "Green"), besidesSent("The shed", "Green"), besidesSent("The shed", "")])
    .toEqual(["", "And the shed", "Greener", "The shed", "The shed"]);
});

it("knows the press under way until the other one has the chat", async () => {
  const d = desk(), s = await pressed(d);
  expect(s.press(HOST, OLD)).toBe(PRESS);
  d.say({ ok: true, session: NEW, kind: "codex", delivery: "started" });
  expect(s.press(HOST, OLD)).toBe("");
});

it("a chat that isn't listed any more leads back to the one it came from, only once that is theirs again", () => {
  const old = { id: OLD } as AgentSession, on = { ...old, goesOn: { kind: "codex", session: NEW } } as AgentSession;
  const at = (...l: AgentSession[]) => ({ session: (_: string, id: string) => l.find((x) => x.id === id) ?? null });
  expect([givenBack(at(old), HOST, OLD), givenBack(at(on), HOST, OLD), givenBack(at(on, { id: NEW } as AgentSession), HOST, OLD), givenBack(at(), HOST, OLD), givenBack(at(old), HOST, "")]).toEqual([OLD, OLD, "", "", ""]);
});

it("the line that says who is back never stands at an earlier time than what is above it", () => {
  const said = (key: string, at: number) => ({ key, who: "agent", text: key, at }) as AgentLine;
  const all: Record<string, AgentLine[]> = { [OLD]: [said("a", 10)], [NEW]: [said("b", 500)] };
  const s = { [OLD]: { id: OLD, kind: "claude", updated: 100, cameFrom: { kind: "codex", session: NEW, copy: false } }, [NEW]: { id: NEW, kind: "codex", updated: 500 } } as unknown as Record<string, AgentSession>;
  const lines = wholeChat({ lines: (_, id) => all[id] ?? [], session: (_, id) => s[id] ?? null, earlier: () => false, showEarlier: async () => {} }, HOST, OLD);
  expect(lines.at(-1)).toMatchObject({ turnover: true, at: 500 });
});

it("their messages stay theirs when the other one goes on: the older ones by their own record, and the one they pressed", () => {
  const said = (key: string, who: string, at: number) => ({ key, who, text: key, at }) as AgentLine;
  const all: Record<string, AgentLine[]> = { [OLD]: [said("a", "user", 10), said("b", "agent", 20)], [NEW]: [said("c", "user", 100), said("d", "agent", 110), said("e", "user", 120)] };
  const rows = { [OLD]: { id: OLD, kind: "claude", where: "app", updated: 20 }, [NEW]: { id: NEW, kind: "codex", where: "runner", updated: 120, cameFrom: { kind: "claude", session: OLD, copy: true } } } as unknown as Record<string, AgentSession>;
  const lines = wholeChat({ lines: (_, id) => all[id] ?? [], session: (_, id) => rows[id] ?? null, earlier: () => false, showEarlier: async () => {} }, HOST, NEW);
  // The last one stands only in Codex's record, which can't say who began a turn: as in every Codex chat.
  expect(lines.filter((l) => l.who === "user").map((l) => [l.text, typedIn(l, rows[l.session!])])).toEqual([["a", "You"], ["c", "You"], ["e", "Sent in"]]);
});
