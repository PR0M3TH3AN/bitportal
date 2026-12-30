// The real chat (src/agents/threads.ts) with a made-up computer that can let the other AI go on. What that computer says,
// and when, is the trial's to choose. Nothing is asked of a relay, a signer or a computer.
import { threads, WORDS_MOVED } from "../../../src/agents/threads.js";
import { keepDrafts, sameWords } from "../../../src/agents/drafts.js";
import type { Vault } from "../../../src/shared/sync.js";
import { oneRowEach, type AgentLine, type Agents } from "../../../src/shared/agents.js";
import type { AgentSession } from "../../../src/shared/agents-format.js";

const HOST = "a".repeat(64), ME = "b".repeat(64);
const OLD = "a1111111-1111-4111-8111-111111111111", NEW = "a2222222-2222-4222-8222-222222222222", BESIDE = "a3333333-3333-4333-8333-333333333333";
const now = () => Math.floor(Date.now() / 1000), start = now() - 3600;
const row = (id: string, kind: "claude" | "codex", title: string, updated: number) => ({ id, kind, where: kind === "claude" ? "app" : "runner", title,
  folder: "/made-up/garden", state: "idle", updated, can: ["send"], preview: "" }) as unknown as AgentSession;
let sessions = [row(OLD, "claude", "Garden wall", start + 600), row(BESIDE, "codex", "The gate's hinges", start - 900)];
const line = (key: string, who: AgentLine["who"], text: string, at: number): AgentLine => ({ key, who, text, at, ...(who === "agent" ? { replyMs: at * 1000 } : {}) }) as AgentLine;
const lines: Record<string, AgentLine[]> = {
  [OLD]: [line("a", "user", "How high should the wall be at the gate?", start), line("b", "agent", "**1.20 m.** The slope drops 40 cm over the run, so the wall takes it in four level rises and the gate keeps its height.", start + 40),
    line("c", "user", "Good. Oak for the gate, and no ivy on the first rise.", start + 300), line("d", "agent", "Noted: oak, and the ivy starts at the second rise. The first two rises are drawn. The third needs the bench moved one metre east.", start + 340)],
  [BESIDE]: [line("z", "user", "Which hinges?", start - 900)],
};
const computer = { host: { pubkey: HOST, owner: ME, name: "Workshop", relays: [], addedAt: 0 }, switches: true, get state() { return oneRowEach(listed()); },
  heardAt: Date.now(), trouble: "", silent: false, seenAt: now(), outdated: false, version: "", kinds: ["claude", "codex"] };
type Content = Record<string, unknown>;
/** As the real page has it (agents.ts): one object for one list. */
let last: Parameters<typeof oneRowEach>[0] | undefined;
function listed() { return last?.sessions === sessions ? last : last = { host: "Workshop", sessions } as unknown as NonNullable<typeof last>; }
let usage: unknown;
let leaves: Content | null = { ok: true, folder: "copy", because: "claude-app", changed: 3, installs: true }, heard: (c: Content) => void = () => {};
const asked: Content[] = [], sent: string[] = [], taken: unknown[] = [];
const known: Record<string, unknown> = {
  computers: () => [computer], session: (h: string, id: string) => h === HOST ? sessions.find((s) => s.id === id) ?? null : null,
  lines: (_: string, id: string) => lines[id] ?? [], detail: () => ({ usage }), earlier: () => false, copies: () => [],
  historyStatus: () => ({ text: "", loading: false, retry: false }),
  stopStatus: () => "",
  ask: async (_h: string, verb: string) => verb !== "leaves" ? { answered: true, ok: true, why: "", content: {} } :
    leaves ? { answered: true, ok: true, why: "", content: leaves } : { answered: false, ok: false, why: "", content: {} },
  takeover: async (_h: string, c: Content, on: typeof heard) => { asked.push(c); heard = on; return { ok: true, said: "" }; },
  takeBack: async (_h: string, id: string, l: AgentLine) => {
    taken.push([id, l.back]);
    // As the computer has it: it takes a message back only for the chat where that waits.
    const ok = !!l.back && !!lines[id]?.some((x) => x.back === l.back);
    if (ok) { lines[id] = lines[id]!.filter((x) => x.back !== l.back); draw(); }
    return { answered: true, ok, why: "", content: {} };
  },
  send: async (_h: string, _id: string, text: string) => { sent.push(text); return { ok: true, said: "" }; },
};
const agents = new Proxy(known, { get: (o, k) => k in o ? o[k as string] : async () => undefined }) as unknown as Agents;
const render = threads(agents, () => draw());
// Their words are kept as on the real page. The vault is made up: it only turns the text round.
const turned = (t: string) => [...t].reverse().join("");
const vault = { pubkey: ME, sign: async (t: object) => ({ ...t, id: "c".repeat(64), pubkey: ME, sig: "" }), seal: async (t: string) => turned(t), open: async (n: { content: string }) => turned(n.content) } as unknown as Vault;
const words = sameWords({ render, drafts: keepDrafts({ vault: async () => vault, mayKeep: () => true }), signedOut: () => false, came: () => draw(), openToo: () => false });
document.addEventListener(WORDS_MOVED, () => void words.save());
document.addEventListener("input", () => words.wrote());
const draw = () => words.draw(ME, true);
draw();

(window as unknown as { who: unknown }).who = {
  asked, sent, taken, draw,
  leaves(c: Content | null) { leaves = c; },
  /** This computer takes files, and a message it is sent doesn't arrive. */
  files() { Object.assign(computer, { temporaryFiles: true }); sessions = sessions.map((s) => ({ ...s, files: true }) as AgentSession); draw(); },
  refuses(why: string) { known.send = async () => ({ ok: false, said: why }); },
  /** Claude's allowance is used up, until then (seconds; 0: nobody said when). */
  out(until: number) { usage = { at: now(), windows: [], exhausted: true, ...(until ? { reset: until } : {}) }; draw(); },
  /** Whether this computer lets another AI go on at all: most don't at first. */
  switches(on: boolean) { computer.switches = on; draw(); },
  say(c: Content) { heard({ id: asked.at(-1)?.id, ...c }); draw(); },
  /** The computer lists the new chat, with what was said in it, or the old one back again. */
  goes(back = false) {
    const at = now(), text = String(asked.find((c) => c.text)?.text ?? "");
    const [from, to, kind] = back ? [NEW, OLD, "claude" as const] : [OLD, NEW, "codex" as const];
    const old = sessions.find((s) => s.id === from)!, next = { ...(sessions.find((s) => s.id === to) ?? row(to, kind, "Garden wall", at)), updated: at, cameFrom: { kind: old.kind, session: from, copy: true } } as AgentSession;
    delete (next as { goesOn?: unknown }).goesOn;
    sessions = [next, { ...old, goesOn: { kind, session: to } } as AgentSession, ...sessions.filter((s) => s.id !== from && s.id !== to)];
    lines[to] = [...(lines[to] ?? []), line("n" + at, "user", text, at)];
    draw();
  },
  /** Codex had gone on and Claude has it again, and a message to Codex still waits for ChatGPT. */
  waits(text: string) {
    const at = now();
    sessions = [{ ...row(OLD, "claude", "Garden wall", at), cameFrom: { kind: "codex", session: NEW, copy: false } } as AgentSession,
      { ...row(NEW, "codex", "Garden wall", at - 60), goesOn: { kind: "claude", session: OLD } } as AgentSession, ...sessions.filter((s) => s.id === BESIDE)];
    lines[NEW] = [line("n1", "user", "Draw the third rise.", start + 900), line("n2", "agent", "The third rise is drawn.", start + 940),
      { ...line("n3", "user", text, start + 1000), sent: "queued", back: "item-1", waitsFor: "chatgpt" }];
    lines[OLD] = [...lines[OLD]!, line("e", "user", "Claude, now the hinges.", at)];
    draw();
  },
  answers(text: string) { const id = sessions[0]!.id; lines[id] = [...lines[id]!, line("r" + text.length, "agent", text, now() + 1)]; draw(); },
  /** The first turn failed with nothing changed: the old chat is theirs again. */
  back() { sessions = sessions.filter((s) => s.id !== NEW).map((s) => { const { goesOn, ...rest } = s as AgentSession & { goesOn?: unknown }; void goesOn; return rest as AgentSession; }); draw(); },
};
