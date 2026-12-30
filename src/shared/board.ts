/**
 * The board (nswp-agents D439, D440): every request of the visitor's, in the stage it is in. A computer of theirs leaves
 * a copy sealed for them on BitRelay, so it can be read with every computer off, and it says as of when it is.
 *
 * Read here field by field, and what they wrote since laid over it (`withMine`), so that a request or a move stands at
 * once and still does after a reload. Nothing here sends anything (board-desk.ts does).
 */
import { readItem, taskLink, type BacklogItem } from "./agent-backlog.js";

export const BOARD_KIND = 30078, BOARD_D = "bitportal/board";
/** A large board's shelves, `bitportal/board/0` to `/7`. */
export const SHELVES = 8;
export const SHELF_DS: readonly string[] = Array.from({ length: SHELVES }, (_, k) => `${BOARD_D}/${k}`);
export const STAGES = ["Requested", "Next", "Working", "Testing", "Live"] as const;
export type Stage = (typeof STAGES)[number];
const STAGE_OF: Record<BacklogItem["status"], Stage> = { proposed: "Requested", ready: "Next", claimed: "Working", "in progress": "Working", review: "Testing", done: "Live" };

/** What may wait for a computer, for days if need be (nswp-agents backlog-net.mjs, `MAY_WAIT`): the moves of this page. */
export type Move = "proposed" | "ready" | "done";
export interface NewRequest { title: string; said: string; project?: string }
/** One thing they wrote or pressed, with an id of its own: it counts once, however often it is sent. */
export interface Entry {
  entry: string;
  /** Seconds: when they wrote it, on the first sending and on every later one. */
  at: number;
  op: "add" | Move;
  /** The card. A new one's comes from its entry (`cardOf`). */
  id: string;
  /** The card's last move as they saw it, or the entry of theirs that this one follows. */
  since?: number | string;
  item?: NewRequest;
}

export interface Card {
  id: string;
  ref: string;
  title: string;
  project: string;
  status: BacklogItem["status"];
  stage: Stage;
  /** Their own words, unchanged; `body` is what an agent made of it. */
  said: string;
  body: string;
  checks: string[];
  /** "" for the visitor's own, else the agent that proposed it. */
  by: string;
  created: number;
  updated: number;
  /** When it came to the stage it is in, as an entry names it, and the last news of it. */
  since: number;
  at: number;
  priority: number;
  due: string;
  waitsFor: string[];
  asks: { id: string; says: string; by: string; choices: string[] } | null;
  claim: { who: string; machine: string; chat: string; provider: "" | "claude" | "codex"; /** Its computer is silent since then, and it keeps the card until then. */ quiet?: { since: number; until: number } } | null;
  /** In Testing, or while its chat stands still: "tests", "release", "adam", "answer". */
  waits: string;
  live: { at: number; version: string; url: string; proof: string } | null;
  stopped: boolean;
  tried: string[];
  heard: { at: number; says: string; late: boolean }[];
  answer: { to: string; says: string } | null;
  progress: string;
  branch: string;
  pr: string;
  /** Its words go on: this copy has only their beginning. */
  cut?: boolean;
  /** Something of theirs that no computer has confirmed yet. */
  mine?: "new" | "moved";
}
export interface Board {
  /** Seconds. */
  at: number;
  cards: Card[];
  /** By entry: "done", or "late" where the card had gone on. */
  taken: Map<string, string>;
  /** Finished cards that didn't fit. */
  left: number;
  /** No other copy comes before then (seconds); 0 for none. */
  full: number;
  /** How many waiting requests stand on shelves, notes of their own; 0 where this copy has everything. */
  shelved: number;
}
/** A shelf: some of the waiting requests of a board too large for one note (nswp-agents D444). */
export interface Shelf { at: number; cards: Card[]; left: number }

type Obj = Record<string, unknown>;
const obj = (v: unknown): Obj => (v && typeof v === "object" && !Array.isArray(v) ? (v as Obj) : {});
const words = (v: unknown, n: number): string => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]+/g, "").trim().slice(0, n) : "");
const time = (v: unknown): number => (typeof v === "number" && Number.isFinite(v) && v > 0 && v < 1e11 ? v : 0);
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const ID = /^[0-9a-f]{12}$/, ENTRY = /^[0-9a-f]{24}$/;
export const isEntryId = (v: unknown): v is string => typeof v === "string" && ENTRY.test(v);
const https = (v: unknown): string => {
  try {
    const u = new URL(typeof v === "string" && v.length <= 300 ? v : "");
    return u.protocol === "https:" && !u.username && !u.password ? u.href : "";
  } catch { return ""; }
};

/** One card of a copy; null where it isn't one. */
export function readCard(v: unknown): Card | null {
  const it = readItem(v), r = obj(v);
  if (!it) return null;
  const c = obj(r.claim), a = obj(r.asks), l = obj(r.live), an = obj(r.answer);
  const chat = taskLink({ provider: c.provider, thread: c.chat });
  const says = words(a.says, 200);
  return {
    id: it.id, title: it.title, status: it.status, stage: STAGE_OF[it.status], body: it.body, checks: it.checks,
    ref: typeof r.ref === "string" && /^[A-Z0-9]{1,12}-[0-9A-F]{3,12}$/.test(r.ref) ? r.ref : "",
    project: words(r.project, 40) || (it.area === "general" ? "" : it.area),
    said: words(r.said, 4000), by: it.requester === "owner" ? "" : it.requester.replace(/^agent /, ""),
    created: it.created, updated: it.updated, since: time(r.since), at: time(r.at) || it.updated, priority: it.priority,
    due: typeof r.due === "string" && /^\d{4}-\d\d-\d\d$/.test(r.due) ? r.due : "",
    waitsFor: list(r.waitsFor).filter((x): x is string => typeof x === "string" && ID.test(x)).slice(0, 8),
    asks: says && typeof a.id === "string" ? { id: a.id, says, by: words(a.by, 40), choices: list(a.choices).map((x) => words(x, 40)).filter(Boolean).slice(0, 4) } : null,
    claim: it.claim ? { who: it.claim.holder, machine: it.claim.machine, chat: chat?.thread ?? "", provider: chat?.provider ?? "", ...(time(c.quiet) ? { quiet: { since: time(c.until), until: time(c.quiet) } } : {}) } : null,
    waits: ["tests", "release", "adam", "answer"].includes(String(r.waits)) ? String(r.waits) : "",
    live: time(l.at) ? { at: time(l.at), version: words(l.version, 80), url: https(l.url), proof: words(l.proof, 300) } : null,
    stopped: r.stopped === true,
    tried: list(r.tried).map((x) => words(obj(x).says, 300)).filter(Boolean).slice(-5),
    heard: list(r.heard).map(obj).map((h) => ({ at: time(h.at), says: words(h.says, 12000), late: h.late === true })).filter((h) => h.says),
    answer: words(an.says, 2000) ? { to: words(an.to, 200), says: words(an.says, 2000) } : null,
    progress: it.progress ?? "", branch: it.branch, pr: it.pr, ...(r.cut === true ? { cut: true } : {}),
  };
}

const MOST_UNPACKED = 8_000_000;
async function unpack(z: string): Promise<string> {
  const bytes = Uint8Array.from(atob(z), (c) => c.charCodeAt(0));
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
  const parts: Uint8Array<ArrayBuffer>[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if ((size += value.length) > MOST_UNPACKED) throw new Error("too large");
    parts.push(value as Uint8Array<ArrayBuffer>);
  }
  return new Blob(parts).text();
}
async function opened(text: string): Promise<{ at: number; b: Obj; cards: Card[] }> {
  const c = obj(JSON.parse(text));
  if (c.v !== 1 || !time(c.at) || typeof c.z !== "string") throw new Error("another version");
  const b = obj(JSON.parse(await unpack(c.z)));
  const cards = new Map<string, Card>();
  for (const v of list(b.cards)) {
    const card = readCard(v);
    if (card) cards.set(card.id, card);
  }
  return { at: time(c.at), b, cards: [...cards.values()] };
}
/** The opened text of shelf `k`, read. Throws on one that isn't of this kind, or is another shelf. */
export async function readShelf(text: string, k: number): Promise<Shelf> {
  const { at, b, cards } = await opened(text);
  if (b.shelf !== k) throw new Error("another shelf");
  return { at, cards, left: time(b.left) };
}
/** The board with its shelves. What the board's own copy has counts before a shelf, which may be older. */
export function withShelves(board: Board, shelves: ReadonlyMap<number, Shelf>): Board {
  if (!board.shelved) return board;
  const cards = new Map([...shelves.values()].flatMap((s) => s.cards).map((c) => [c.id, c]));
  for (const c of board.cards) cards.set(c.id, c);
  return { ...board, cards: [...cards.values()] };
}
/** A copy's opened text (`{v: 1, at, z}`), read. Throws on one that isn't of this kind. */
export async function readCopy(text: string): Promise<Board> {
  const { at, b, cards } = await opened(text);
  return {
    at, cards, left: time(b.left), full: time(b.full), shelved: time(b.shelved),
    taken: new Map(Object.entries(obj(b.taken)).filter((e): e is [string, string] => ENTRY.test(e[0]) && typeof e[1] === "string")),
  };
}

/** The card an entry makes, the same as on each of their computers (nswp-agents backlog.mjs, `cardOf`). */
export async function cardOf(entry: string): Promise<string> {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`bitblocks.board:${entry}`)));
  return [...d.slice(0, 6)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
export const newEntry = (): string => [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, "0")).join("");

export const MOST_WORDS = 4000;
const SHORT = 60;
/** A title from their own words until an agent writes a better one: the first sentence, cut at a word. */
export function titleOf(said: string): string {
  const line = said.trim().split("\n")[0]!.replace(/\s+/g, " ").trim();
  const first = /^.{8,}?[.!?](?=\s|$)/.exec(line)?.[0].replace(/\.$/, "") ?? line;
  if (first.length <= SHORT) return first;
  const cut = first.slice(0, SHORT - 1), at = cut.lastIndexOf(" ");
  return `${(at > 30 ? cut.slice(0, at) : cut).replace(/[\s,;:]+$/, "")}…`;
}

const STATUS_AFTER: Record<Move, BacklogItem["status"]> = { proposed: "proposed", ready: "ready", done: "done" };
/** The board with what they wrote and no computer has confirmed laid over it, in the order they wrote it. */
export function withMine(board: Board | null, entries: readonly Entry[]): Card[] {
  const cards = new Map((board?.cards ?? []).map((c) => [c.id, c]));
  for (const e of [...entries].sort((a, b) => a.at - b.at)) {
    if (board?.taken.has(e.entry)) continue;
    const was = cards.get(e.id);
    if (e.op === "add") {
      if (!was && e.item) cards.set(e.id, { ...EMPTY, id: e.id, title: e.item.title, said: e.item.said, project: e.item.project ?? "", created: e.at, updated: e.at, at: e.at, mine: "new" });
    } else if (was) {
      const status = STATUS_AFTER[e.op];
      cards.set(e.id, { ...was, status, stage: STAGE_OF[status], asks: null, claim: null, waits: "", stopped: false, at: e.at, live: e.op === "done" ? { at: e.at, version: "", url: "", proof: "" } : null, mine: was.mine ?? "moved" });
    }
  }
  return [...cards.values()];
}
const EMPTY: Omit<Card, "id" | "title" | "said" | "project" | "created" | "updated" | "at"> = {
  ref: "", status: "proposed", stage: "Requested", body: "", checks: [], by: "", since: 0, priority: 2, due: "", waitsFor: [], asks: null, claim: null, waits: "", live: null, stopped: false, tried: [], heard: [], answer: null, progress: "", branch: "", pr: "",
};

/** What needs them first, then their own order; finished ones by when. */
export const inStage = (cards: readonly Card[], stage: Stage): Card[] => cards.filter((c) => c.stage === stage).sort((a, b) =>
  Number(needsYou(b)) - Number(needsYou(a)) || (stage === "Live" ? b.at - a.at : a.priority - b.priority || (stage === "Requested" ? b.created - a.created : a.created - b.created)) || (a.id < b.id ? -1 : 1));
/** The cards with all of these words in them, in any order: in the title, what was said, the project or the reference. */
export function findIn(cards: readonly Card[], text: string): Card[] {
  const wants = text.toLowerCase().split(/\s+/).filter(Boolean);
  if (!wants.length) return [...cards];
  return cards.filter((c) => {
    const all = `${c.ref} ${c.project} ${c.title}\n${c.said}\n${c.body}`.toLowerCase();
    return wants.every((w) => all.includes(w));
  });
}
export const needsYou = (c: Card): boolean => !!c.asks || (c.stage === "Testing" && c.waits === "adam");
export const projectsOf = (cards: readonly Card[]): string[] => [...new Set(cards.map((c) => c.project).filter(Boolean))].sort((a, b) => a.localeCompare(b));

const clock = (at: number): string => new Date(at * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
const dayOf = (at: number): string => new Date(at * 1000).toDateString();
/** "15:49" today, "yesterday 15:49", else "December 24". */
export function when(at: number, now: number): string {
  if (dayOf(at) === dayOf(now)) return clock(at);
  if (dayOf(at) === dayOf(now - 86400)) return `yesterday ${clock(at)}`;
  return new Date(at * 1000).toLocaleDateString("en-US", { day: "numeric", month: "long" });
}
/** A time ahead: "19:00", "tomorrow at 19:00". */
export const till = (at: number, now: number): string => (dayOf(at) === dayOf(now + 86400) ? `tomorrow at ${clock(at)}` : when(at, now));
/** With its day, today too: "today 15:49". */
export const today = (at: number, now: number): string => (dayOf(at) === dayOf(now) ? `today ${clock(at)}` : when(at, now));
const since = (at: number, now: number): string => {
  const min = Math.max(0, Math.round((now - at) / 60));
  return min < 1 ? "just now" : min < 60 ? `${min} min ago` : min < 24 * 60 ? `${Math.floor(min / 60)} h ago` : when(at, now);
};
/** An agent by its company, where its name says one: "claude-laptop" is a name for computers. */
export const agentName = (name: string): string => (/^claude\b/i.test(name) ? "Claude" : /^codex\b/i.test(name) ? "Codex" : name);
const agentWords = (c: NonNullable<Card["claim"]>): string => {
  const who = c.provider === "codex" ? "Codex" : c.provider === "claude" ? "Claude" : c.who === "owner" ? "An agent" : agentName(c.who);
  return c.machine ? `${who} on ${c.machine}` : who;
};

/** What to try, in the sentence its agent finished with, and the address in it, if there is one. */
export function toTry(c: Card): { says: string; url: string } | null {
  if (c.stage !== "Testing" || c.waits !== "adam" || c.asks) return null;
  const found = /https:\/\/[^\s<>"]+/.exec(c.progress)?.[0].replace(/[).,;:!?]+$/, "") ?? "", url = https(found);
  const says = (url ? c.progress.replace(found, "").replace(/\(\s*\)/g, "").replace(/[\s:]+([.,;!?])/g, "$1").replace(/\s+/g, " ").replace(/[\s:,(-]+$/, "").trim() : c.progress) || c.checks[0] || "";
  return { says, url };
}
/**
 * The one line of state on a card. `on`: the computer its chat is on answers just now. Where it doesn't, the last news
 * has its time as the copy had it: how long ago it was says nothing about now.
 */
export function stateLine(c: Card, now: number, refs: ReadonlyMap<string, Card> = new Map(), on = true): string {
  const open = c.waitsFor.map((id) => refs.get(id)).filter((x): x is Card => !!x && x.stage !== "Live");
  const waiting = open.length ? `Waits for ${open.map((x) => x.ref || x.title).join(", ")}` : "";
  if (c.stage === "Live") {
    const l = c.live ?? { at: c.at, version: "", url: "" };
    return l.version || l.url ? `Live since ${when(l.at, now)}` : `Done ${today(l.at, now)}`;
  }
  if (c.stage === "Testing") return c.waits === "tests" ? "Tests running" : c.waits === "release" ? "Goes live with the next release" : c.waits === "adam" ? "Try it" : "Built, not live yet";
  if (c.stage === "Working") {
    const who = c.claim ? agentWords(c.claim) : "An agent", quiet = c.claim?.quiet;
    if (quiet && quiet.until > now) return `No word from ${who} since ${when(quiet.since, now)}. No other agent takes it before ${till(quiet.until, now)}`;
    const still = c.waits === "tests" ? "waits for tests" : c.waits === "release" ? "waits for a release" : c.waits === "answer" ? "waits for another chat" : "";
    return `${who}, ${still || `last news ${on ? since(c.at, now) : when(c.at, now)}`}`;
  }
  if (waiting) return waiting;
  if (c.stopped) return "It stopped without saying why. Its work is kept.";
  if (onHold(c)) return "On hold";
  if (c.by) return `Proposed by ${agentName(c.by)}, ${today(c.created, now)}`;
  return `Asked by you, ${today(c.created, now)}`;
}
/** Written down, and not wanted for now: a request of the last priority. The board keeps these behind a button. */
export const onHold = (c: Card): boolean => c.stage === "Requested" && c.priority === 3 && !needsYou(c);
/** Due only when it is within a week, or late. */
export function dueLine(c: Card, now: number): { text: string; late: boolean } | null {
  if (!c.due || c.stage === "Live") return null;
  const [y, m, d] = c.due.split("-").map(Number), end = new Date(y!, m! - 1, d!, 23, 59, 59).getTime() / 1000;
  if (end - now > 7 * 86400) return null;
  const day = new Date(y!, m! - 1, d!).toLocaleDateString("en-US", { day: "numeric", month: "long" });
  return { text: end < now ? `Was due ${day}` : dayOf(end) === dayOf(now) ? "Due today" : `Due ${day}`, late: end < now };
}
export const dueWords = (due: string): string => {
  const [y, m, d] = due.split("-").map(Number);
  return new Date(y!, m! - 1, d!).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric" });
};
export const chatWords = (c: Card): string => (c.claim ? agentWords(c.claim) : "");

const MOVES: { stage: Stage; op: Move; why: string }[] = [
  { stage: "Requested", op: "proposed", why: "Nobody starts it yet." },
  { stage: "Next", op: "ready", why: "The next free agent may take it." },
  { stage: "Live", op: "done", why: "Done. No agent works on it anymore." },
];
/** Where a card may go by their press; nowhere while an agent is on it. Stopping a chat at work is a press of its own. */
export const moves = (c: Card): { stage: Stage; op: Move; why: string }[] => (heldBy(c) ? [] : MOVES.filter((m) => m.stage !== c.stage));
/** The stages no press leads to, in one line. */
export const byThemselves = (c: Card): string => (c.stage === "Working" ? "Testing comes by itself." : c.stage === "Testing" ? "Working comes by itself." : "Working and Testing come by themselves.");
/** An agent is on it: moving it now would leave that one at work beside the next. One that is silent may have gone: they decide. */
export const heldBy = (c: Card): string => (c.stage === "Working" && c.claim && !c.claim.quiet ? agentWords(c.claim) : "");
