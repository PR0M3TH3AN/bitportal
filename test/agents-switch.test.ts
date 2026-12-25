// Another AI goes on with a chat: what they read before Send, one press that never starts two, and what comes back.
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { MOVES_KEY, switcher, type Outcome } from "../src/shared/agents-switch.js";
import { beforeWords, readLeaves, shortLines, whyWords } from "../src/shared/agents-switch-words.js";
import { goesOnAt, olderIn, wholeChat } from "../src/shared/agents-one-chat.js";
import { readSession, type AgentSession } from "../src/shared/agents-format.js";
import type { AgentLine } from "../src/shared/agents.js";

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
  expect(s.go(HOST, OLD, "Paint them green")).toBe(true);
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
  const words = s.words(HOST, OLD).join(" ");
  expect(words).toContain("The Claude app still has this chat open, so Codex goes on in a copy of the folder. Everything is in it, also what isn’t saved yet. It may have to install things first.");
  expect(words).toContain("What was said in this chat goes to OpenAI too.");
  expect(s.ready(HOST, OLD)).toBe(true);
  s.choose(HOST, OLD, false);
  expect([s.chosen(HOST, OLD), s.words(HOST, OLD), s.go(HOST, OLD, "x"), d.asked]).toEqual(["", [], false, []]);
});

it("says why not, and Send stays shut", async () => {
  const d = desk({ ok: false, why: "midway" }), s = d.make();
  s.choose(HOST, OLD, true);
  await settle();
  expect(s.words(HOST, OLD)).toEqual(["A merge is half done in this folder. Finish it first."]);
  expect(s.go(HOST, OLD, "x")).toBe(false);
  const silent = desk(null), t = silent.make();
  t.choose(HOST, OLD, true);
  await settle();
  expect(t.words(HOST, OLD)[0]).toContain("Your computer didn’t answer");
  expect(t.ready(HOST, OLD)).toBe(false);
});

it("one press is one start: a second is refused, and every later question has the same id and no words", async () => {
  const d = desk(), s = await pressed(d);
  expect(s.go(HOST, OLD, "again")).toBe(false);
  expect(s.words(HOST, OLD)).toEqual(["Codex is taking over…"]);
  expect(s.any()).toBe(true);
  d.say({ ok: true, id: PRESS, kind: "codex", delivery: "preparing" });
  expect(s.words(HOST, OLD)[0]).toContain("Claude is writing down where things stand. That can take two minutes. You can close this page meanwhile.");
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
  expect(s.words(HOST, OLD)).toEqual(["Codex may have started. Looking…"]);
  expect(s.busy(HOST, OLD)).toBe(true);
  // The computer never had it: what is asked without the words is refused for having none.
  d.say({ ok: false, id: PRESS, why: "takeover needs text, at most 20000 characters" });
  expect(d.out).toMatchObject([{ state: "failed", text: "Paint them green" }]);
  expect(s.words(HOST, OLD)[0]).toBe("It didn’t reach your computer. Nothing was started.");
  expect(s.busy(HOST, OLD)).toBe(false);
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
  expect(later.words(HOST, OLD)).toEqual(["Codex may have started. Looking…"]);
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
    expect(s.words(HOST, OLD)).toEqual(["Codex couldn’t start: no allowance left. Claude’s chat is as it was. Codex says: “Try again at 6 pm.”"]);
    s.read(HOST, OLD);
    expect(s.words(HOST, OLD)).toEqual([]);
  }
});

it("it failed after changing something: it stays, and the way back is beside the words", async () => {
  const d = desk(), s = await pressed(d);
  d.say({ ok: true, id: PRESS, session: NEW, kind: "codex", delivery: "started" });
  d.sessions.push({ id: NEW, kind: "codex", where: "runner", title: "The walls", folder: "/c", state: "idle", updated: 200, can: ["send"], cameFrom: { kind: "claude", session: OLD, copy: true } });
  d.say({ ok: false, id: PRESS, kind: "codex", delivery: "failed", why: "signed-out", changed: true });
  expect(d.out.at(-1)).toMatchObject({ state: "changed", to: NEW });
  expect(s.trouble(HOST, NEW)).toBe(true);
  expect(s.offered(HOST, NEW)).toBe("claude");
  expect(s.words(HOST, NEW)[0]).toBe("Codex stopped: it isn’t signed in on this computer. It had changed something already, so this chat stays with Codex. You can go back to Claude.");
});

it("the way back that ended early never claims that something was changed", async () => {
  const d = desk({ ok: true, back: true, folder: "copy" }), s = await pressed(d);
  expect(beforeWords(readLeaves({ ok: true, back: true, folder: "copy" }), "claude").join(" ")).toContain("Claude goes on in its own chat, and is told what Codex did.");
  d.say({ ok: true, id: PRESS, session: NEW, kind: "codex", back: true, how: "resume", delivery: "started" });
  d.say({ ok: false, how: "resume", delivery: "failed", why: "the turn ended with 1" });
  expect(s.words(HOST, NEW)[0]).toBe("Codex is back, but its first turn ended early. Send again to go on.");
});

it("every reason the computer can give has words of its own, without a code in them", () => {
  const codes = ["moved", "off", "no-git", "no-commit", "no-folder", "not-allowed", "midway", "inner-repository", "too-large", "builds", "unreadable", "changing", "both", "in-the-way", "working", "old-working", "old-open", "others", "unknown"];
  for (const why of codes) for (const to of ["claude", "codex"] as const) {
    const words = whyWords({ why, branch: "agents/12ab34cd" }, to);
    expect(words).not.toMatch(/can’t go on here: /);
    if (why.includes("-")) expect(words).not.toContain(why);
  }
  expect(whyWords({ why: "both", branch: "agents/12ab34cd" }, "claude")).toContain("Codex’s work is on the branch agents/12ab34cd.");
});

it("short lines keep every word", () => {
  const words = beforeWords(readLeaves({ ok: true, folder: "copy", because: "claude-app", installs: true }), "codex"), lines = shortLines(words);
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
  expect(all.map((l) => [l.text, l.by ?? ""])).toEqual([["a", "claude"], ["b", "claude"], ["Codex took over · same folder", ""], ["c", "codex"], ["d", "codex"]]);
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
  expect(wholeChat(chats([taken], { [OLD]: old }), HOST, NEW).map((l) => l.text)).toEqual(["a", "b", "Codex took over · same folder"]);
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
