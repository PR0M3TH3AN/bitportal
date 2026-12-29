import { helperLabel, plainAsk, readerSummary, readReader, type Reader, type ReaderSummary } from "./agent-helper.js";
import { readUsage, type Usage } from "./agent-usage.js";
import { refusedWords } from "./agents-switch-words.js";
/**
 * BitPortal Agents: the messages between the visitor's panel and the host on each of their computers (NSWP
 * docs/plans/bitportal-agents.md; nswp-agents docs/plans/agents-hosts.md, section 2, and its
 * `sessions-channel/agents-format.mjs`, which this follows: test/agents-format.test.ts checks it against that file's
 * pinned copy).
 *
 * Every message is a NIP-17 gift wrap: a seal signed by its sender, and inside it an unsigned rumor of kind 24140
 * whose own time is the only time that counts. Here: the rumor a command is written as, and what a host's answer
 * may say, read field by field. Nothing here signs, seals or opens: that is the visitor's signer's (agents.ts).
 *
 * This belongs in the kit beside its sessions (`@nswp/core`), so every client reads hosts alike: the builder's to move.
 */
import { getEventHash, isHex64, type UnsignedEvent } from "@nswp/core";

export const AGENTS_KIND = 24140;
/** What the panel asks of a host. `open` is a session's live words (phase 3 on the hosts' list, brought forward). */
export type AgentVerb = "list" | "send" | "wake" | "open" | "pair" | "unpair" | "status" | "start" | "resources" | "jobs" | "run" | "cancel" | "backlog" | "steer" | "dictate" | "usage" | "download" | "pictures" | "answer" | "leaves" | "takeover" | "takeback" | "stop" | "seen" | "helper" | "reader-grant" | "board";
/**
 * `pair` {code}: the one-time code a host with no owner showed, taken from any key while it lasts; the key that sends
 * a good one becomes its owner. `unpair` {}: the owner lets it go. `status` {}: its version, name and relays
 * (nswp-agents A1, agreed 2026-12-17). `start` {kind, folder, text, autonomy}: a new session on that computer (nswp-agents
 * D338). `resources` {}, `jobs` {}, `run` {job}, `cancel` {run}: what it has, and the visitor's named jobs (nswp-agents
 * D346, protocol 4; agent-compute.ts reads the answers). `backlog` {op, ...}: the shared backlog, to the computer that
 * keeps it (nswp-agents D347, protocol 5; agent-backlog.ts reads the answers). `leaves` {}, `takeover` {id, kind, text}:
 * the other AI goes on with a chat (nswp-agents D415 to D417; agents-switch.ts).
 */
export const AGENT_VERBS: readonly AgentVerb[] = ["list", "send", "wake", "open", "pair", "unpair", "status", "start", "resources", "jobs", "run", "cancel", "backlog", "steer", "dictate", "usage", "download", "pictures", "answer", "leaves", "takeover", "takeback", "stop", "seen", "helper", "reader-grant", "board"];
/** What a host says back. */
export type ReplyVerb = "state" | "result" | "messages";
const REPLY_VERBS: readonly ReplyVerb[] = ["state", "result", "messages"];
/** A command's time may be this far from the host's clock, either way: the host refuses one older. */
export const AGENTS_WINDOW_S = 120;
/** The most of the visitor's words in one send, as a host takes them. */
export const AGENTS_MOST_TEXT = 8000;
/** A state holds at most this many sessions; a title is cut at this many characters (agents-hosts.md, section 2). */
export const AGENTS_MOST_SESSIONS = 60;
export const AGENTS_TITLE_CHARS = 120;

/** A session's state. "asks": waiting on an answer or a permission from the visitor (the orchestrator, 2026-12-15). */
export type SessionState = "working" | "asks" | "idle" | "stopped" | "unknown";
const STATES: readonly SessionState[] = ["working", "asks", "idle", "stopped", "unknown"];

/** One session on a computer, as its host says it. */
export interface AgentSession {
  helper?:ReaderSummary;
  notice?: {id:string; kind:"asks"|"done"};
  id: string;
  kind: "claude" | "codex";
  /** Where it runs: Claude's app, terminal or saved; Codex's desktop, cli or saved; or unknown. */
  where: string;
  title: string;
  preview?: string;
  lastReply?: number;
  unavailable?: boolean;
  folder: string;
  state: SessionState;
  /** When it last changed, in seconds. */
  updated: number;
  /** What the host can do with it now: "send", "wake". */
  can: string[];
  /** The running Claude desktop session's Remote Control page. */
  remote?: string;
  /** An app session whose computer says files reach it too (nswp-agents D370). Others go by the computer alone. */
  files?: boolean;
  /** Another AI goes on with it, there: nothing more is written here (nswp-agents D415). */
  goesOn?: { kind: "claude" | "codex"; session?: string };
  /** It goes on with that chat, in a copy of its folder or in the same one. */
  cameFrom?: { kind: "claude" | "codex"; session: string; copy: boolean };
}

/** A host's list: its computer's name, when, its sessions, and what it couldn't read. */
export interface HostState {
  browse?: boolean;
  history?: boolean;
  next?: { time: number; id: string };
  host: string;
  at: number;
  sessions: AgentSession[];
  /** It has just started. */
  started: boolean;
  /** What couldn't be read, by kind, in the host's words. */
  missing: Record<string, string>;
  /** Fewer sessions than there are: the rest wouldn't fit. */
  cut: boolean;
}

/** A host's answer to a command, or a later word on it (started, completed). */
export interface HostResult {
  ok: boolean;
  how: string;
  /** queued, started, completed, failed, stopped or unknown. */
  delivery: string;
  why: string;
  /** It ended for want of allowance (nswp-agents D430). `kept`: the message stands in the chat's own record. */
  spent?: { kept: boolean };
}

/** One turn of a session, as its host reads it: who, their words, the agent's steps, and a question if it asks one. */
/** What a session waits on the visitor for (agents-hosts.md §2): a question with its choices, or a plan to approve. */
export type AgentAsks = { kind: "question"; questions: { question: string; options: string[] }[] } | { kind: "plan"; words: string };
/**
 * An entry of a session's record. "user": what was typed or sent into it (the visitor's words, a waker's line, a
 * peer's message: the record doesn't say who). "agent": its reply, with a line for each step it took.
 */
export interface AgentTurn {
  via?: "queued" | "steered";
  who: "agent" | "user";
  replyMs?: number;
  /** Seconds; 0 where the host gave no time. */
  at: number;
  words: string;
  /** Characters the host left off words over 8,000. */
  cut: number;
  /** Where the rest of them begins, for `open` (nswp-agents D443). */
  rest?: { at: number; from: number };
  steps: string[];
  /** Pictures it looked at in those steps (nswp-agents D393), by the name its computer knows each one by. */
  pictures?: { id: string; name: string }[];
  /** How many more of them there were. */
  morePictures?: number;
  asks: AgentAsks | null;
  /** A slash command, as typed (`/model opus`), not words of his own (D337). */
  command: boolean;
  /** A reply he stopped (D337). */
  interrupted: boolean;
  /** Who started the turn this reply answers, when it wasn't his typing (nswp-agents D354). */
  by?: AgentStarter;
}
/** Another session's message (with the name its app gave it), a background task that ended, or the app itself. */
export type AgentStarter = { by: "agent"; name?: string } | { by: "task" } | { by: "app" };
export function readStarter(v: unknown): AgentStarter | undefined {
  const o = v as Record<string, unknown> | null;
  if (!o || typeof o !== "object") return undefined;
  if (o.by === "task" || o.by === "app") return { by: o.by };
  if (o.by !== "agent") return undefined;
  const name = plainWords(o.name, 60);
  return name ? { by: "agent", name } : { by: "agent" };
}
/** The small line above such a reply. */
export function starterWords(s: AgentStarter): string {
  return s.by === "agent" ? `From ${s.name ?? "another agent"}` : s.by === "task" ? "After a background task finished" : "Started by the app";
}
export type AgentInteraction = {
  id: string; expires: number; kind: "question" | "permission"; title: string;
  questions: {text:string; options:string[]; free:boolean}[];
};

// Never shorten or silently rewrite a permission prompt. Extra fields could
// describe a scope this client would not display.
function exact(value:unknown, fields:string[]): value is Record<string,unknown> {
  return !!value && typeof value==="object" && !Array.isArray(value) &&
    Object.keys(value).length===fields.length && fields.every(f=>Object.hasOwn(value,f));
}
function literal(value:unknown, max:number): value is string {
  return typeof value==="string" && !!value.trim() && value.length<=max &&
    !/[\u0000-\u0008\u000b-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/.test(value);
}
export function readInteraction(v:unknown):AgentInteraction | undefined {
  if (!exact(v,["id","expires","kind","title","questions"]) ||
      typeof v.id!=="string" || !/^[a-f0-9]{32}$/.test(v.id) ||
      typeof v.expires!=="number" || !Number.isSafeInteger(v.expires) || v.expires<=0 ||
      !literal(v.title,120) || (v.kind!=="question" && v.kind!=="permission") ||
      !Array.isArray(v.questions) || !v.questions.length || v.questions.length>6) return;
  const questions:AgentInteraction["questions"]=[];
  for (const q of v.questions) {
    if (!exact(q,["text","options","free"]) || !literal(q.text,2048) ||
        typeof q.free!=="boolean" || !Array.isArray(q.options) || q.options.length>10 ||
        (!q.free && !q.options.length) || !q.options.every(o=>literal(o,300)) ||
        new Set(q.options).size!==q.options.length) return;
    questions.push({text:q.text,options:[...q.options],free:q.free});
  }
  if (v.kind==="permission" && (questions.length!==1 || questions[0].free ||
      JSON.stringify(questions[0].options)!=='["Allow once","Deny"]')) return;
  return {id:v.id,expires:v.expires,kind:v.kind,title:v.title,questions};
}
export function validAnswers(request:AgentInteraction, answers:(string|number)[]|null) {
  if (answers===null) return request.kind==="question";
  return Array.isArray(answers) && answers.length===request.questions.length &&
    request.questions.every((q,i)=>{
      const a=answers[i];
      return typeof a==="number" ? Number.isInteger(a) && a>=0 && a<q.options.length : q.free && literal(a,1000);
    });
}

export type ResumeLimits = "normal" | "read" | "folder" | "both" | "unavailable";
export function resumeWords(limits?:ResumeLimits) {
  if (limits==="unavailable") return "Codex can’t verify this chat’s permissions. Reopen the chat.";
  return [limits==="read" || limits==="both" ? "Codex will only read in this chat." : "",
    limits==="folder" || limits==="both" ? "Extra folder permissions won’t carry over." : ""].filter(Boolean).join(" ");
}

export interface ThreadDetail {
  helper?:Reader;
  resumeLimits?: ResumeLimits;
  /** Its computer hands over the thread's pictures (nswp-agents D393). */
  showsPictures?: boolean;
  /** It takes a file that stays on the file host for a week (nswp-agents D399). One from before refuses those. */
  fileDays?: 7;
  interaction?: AgentInteraction;
  steerTurn?: string;
  stopTurn?: string;
  usage?: Usage;
  model?: string;
  models?: string[];
  suggestion?: string;
}
export interface HostMessages extends ThreadDetail {
  pending?: {id:string; at:number; words:string; receipt:boolean; steered:boolean; cut:number;
    /** Codex on that computer still has it, and gives it back (nswp-agents D429). */ back?:true;
    /** It goes on only once the chat is opened in ChatGPT there. */ waits?:"chatgpt"}[];
  snapshotMs?: number;
  queueIncomplete?: boolean;
  /** What Codex asked for and its computer refused without anybody having seen it, the last few (nswp-agents D429). */
  refused?: { at: number; why: "more" | "unshown" | "unasked" | "unknown" }[];
  /** Since when nothing has come from a chat ChatGPT holds, in the middle of a step, in seconds. */
  quiet?: number;
  session: string;
  /** When the host read it, in seconds. */
  at: number;
  state: SessionState | null;
  turns: AgentTurn[];
  /** Entries left out, older than these. */
  earlier: number;
  /** Where in the record the first of these starts, while there is more before it: asked for with `open`'s `before`. 0: none. */
  older: number;
  /** The place asked for, where this is a page before it (`open` with `before`), not the newest. 0: the newest. */
  before: number;
  /** Why there are none, where its record can't be read. */
  why: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** A session's id as a host names one: Claude's session id or Codex's thread id. */
export const isSessionId = (v: unknown): v is string => typeof v === "string" && UUID.test(v);

/** Words from a host, shown as words: one line, nothing invisible, at most `chars`. */
export function plainWords(v: unknown, chars: number): string {
  if (typeof v !== "string") return "";
  // eslint-disable-next-line no-control-regex
  const flat = v.replace(/[\u0000-\u0008\u000b-\u001f\u007f​-‏‪-‮⁦-⁩﻿]/g, "").replace(/\s+/g, " ").trim();
  return flat.length > chars ? `${flat.slice(0, chars - 1)}…` : flat;
}
/** Words that may run over lines (an agent's reply): new lines kept, two together at most. */
export function plainText(v: unknown, chars: number): string {
  if (typeof v !== "string") return "";
  // eslint-disable-next-line no-control-regex
  const kept = v.replace(/\r\n?/g, "\n").replace(/[\u0000-\u0008\u000b-\u001f\u007f​-‏‪-‮⁦-⁩﻿]/g, "").replace(/\n{3,}/g, "\n\n").trim();
  return kept.length > chars ? `${kept.slice(0, chars - 1)}…` : kept;
}

/** 16 random bytes as hex: a command's one-time number. */
export function newNonce(random: (n: number) => Uint8Array = (n) => crypto.getRandomValues(new Uint8Array(n))): string {
  return [...random(16)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * A command from the visitor to a host, written and not signed: what their signer seals. Null if a key isn't one or
 * the content isn't an object. `now` in seconds.
 */
export function buildCommand(o: { from: string; to: string; verb: AgentVerb; content?: Record<string, unknown>; now: number; nonce: string }): (UnsignedEvent & { id: string }) | null {
  if (!isHex64(o.from) || !isHex64(o.to) || o.from === o.to || !AGENT_VERBS.includes(o.verb) || !/^[0-9a-f]{32}$/.test(o.nonce)) return null;
  const content = o.content ?? {};
  if (typeof content !== "object" || Array.isArray(content)) return null;
  const rumor: UnsignedEvent = {
    kind: AGENTS_KIND,
    pubkey: o.from,
    created_at: Math.floor(o.now),
    tags: [
      ["p", o.to],
      ["v", "1"],
      ["verb", o.verb],
      ["nonce", o.nonce],
    ],
    content: JSON.stringify(content),
  };
  return { ...rumor, id: getEventHash(rumor) };
}

/** A host's answer, read: who said it, the verb, its content, which command it answers, its own time. */
export interface Reply {
  id: string;
  from: string;
  verb: ReplyVerb;
  content: Record<string, unknown>;
  answers: string | null;
  at: number;
}

/**
 * A rumor as the signer handed it over, read as a host's answer to `me`. Null unless it is one: kind 24140, its id its
 * own hash, written by `signer` (the seal's key: NIP-17 leaves the rumor unsigned, so the seal is its signature),
 * addressed to `me`, a verb a host says, and content that is a JSON object.
 */
export function readReply(rumor: unknown, me: string, signer: string): Reply | null {
  const r = rumor as Partial<UnsignedEvent & { id: string }> | null;
  if (!r || typeof r !== "object" || r.kind !== AGENTS_KIND || typeof r.pubkey !== "string" || r.pubkey !== signer || !isHex64(r.pubkey)) return null;
  if (!Array.isArray(r.tags) || typeof r.content !== "string" || !Number.isFinite(r.created_at) || typeof r.id !== "string") return null;
  if (!r.tags.every((t) => Array.isArray(t) && t.every((x) => typeof x === "string"))) return null;
  try {
    if (getEventHash(r as UnsignedEvent) !== r.id) return null;
  } catch {
    return null;
  }
  const tag = (name: string) => r.tags!.find((t) => t[0] === name)?.[1];
  if (!r.tags.some((t) => t[0] === "p" && t[1] === me)) return null;
  const verb = tag("verb") as ReplyVerb | undefined;
  if (!verb || !REPLY_VERBS.includes(verb)) return null;
  let content: unknown;
  try {
    content = JSON.parse(r.content);
  } catch {
    return null;
  }
  if (!content || typeof content !== "object" || Array.isArray(content)) return null;
  const answers = tag("e");
  return { id: r.id, from: r.pubkey, verb, content: content as Record<string, unknown>, answers: answers && isHex64(answers) ? answers : null, at: r.created_at! };
}

const num = (v: unknown): number => (typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : 0);

/** A session as a host said it, kept only where it reads as one. */
/** The other half of a chat that changed its AI, as `goesOn` and `cameFrom` say it. */
function otherHalf(v: unknown): { kind: "claude" | "codex"; session?: string; copy: boolean } | null {
  const x = v as Record<string, unknown> | null | undefined;
  if (!x || typeof x !== "object" || (x.kind !== "claude" && x.kind !== "codex")) return null;
  return { kind: x.kind, copy: x.copy === true, ...(isSessionId(x.session) ? { session: x.session } : {}) };
}
export function readSession(v: unknown): AgentSession | null {
  const s = v as Record<string, unknown> | null;
  if (!s || typeof s !== "object" || !isSessionId(s.id) || (s.kind !== "claude" && s.kind !== "codex")) return null;
  const state = STATES.includes(s.state as SessionState) ? (s.state as SessionState) : "unknown";
  const can = Array.isArray(s.can) ? [...new Set(s.can.filter((c): c is string => c === "send" || c === "wake"))] : [];
  const app = s.kind === "claude" && s.where === "app";
  const on = otherHalf(s.goesOn), from = otherHalf(s.cameFrom);
  const helper=readerSummary(s.helper);
  const notice=s.notice as AgentSession["notice"];
  const remote = app && state !== "unknown" && state !== "stopped" && typeof s.remote === "string" &&
    /^https:\/\/claude\.ai\/code\/session_[0-9A-Za-z]{10,64}$/.test(s.remote) ? s.remote : undefined;
  return {
    id: s.id,
    kind: s.kind,
    ...(helper ? {helper} : {}),
    ...(notice && typeof notice.id==="string" && /^[a-f0-9]{32}$/.test(notice.id) &&
      (notice.kind==="done" || notice.kind==="asks" && state==="asks") ? {notice:{id:notice.id,kind:notice.kind}} : {}),
    where: plainWords(s.where, 20) || "unknown",
    title: plainWords(s.title, AGENTS_TITLE_CHARS),
    ...(plainWords(s.preview, 96) ? { preview: plainAsk(plainWords(s.preview, 96)) } : {}),
    folder: plainWords(s.folder, 300),
    state,
    updated: num(s.updated),
    ...(s.kind === "codex" && s.unavailable === true ? { unavailable:true } : {}),
    ...(Number.isSafeInteger(s.lastReply) && Number(s.lastReply) > 0 ? { lastReply: Number(s.lastReply) } : {}),
    // Nothing is offered for a session whose state can't be told: a host never sends to one (agents-hosts.md).
    can: state === "unknown" || s.unavailable === true ? [] : app
      // A desktop session takes words through its inbox (nswp-agents D351) or its Remote Control link. The host says
      // whether it can; a link that isn't exactly one is never sent to.
      ? can.filter((v) => v === "send" && (remote || s.remote === undefined)) : can,
    ...(remote ? { remote } : {}),
    ...(remote && s.files === true && can.includes("send") ? { files: true } : {}),
    ...(on ? { goesOn: { kind: on.kind, ...(on.session ? { session: on.session } : {}) } } : {}),
    ...(from?.session ? { cameFrom: { kind: from.kind, session: from.session, copy: from.copy } } : {}),
  };
}

/** Whether a thread takes a picture or another file now: "" for yes, else why not, in a few words. */
export function whyNoFiles(s: AgentSession | null | undefined, computer: { temporaryFiles?: boolean; version: string; outdated?: boolean; trouble: string } | undefined): string {
  if (!s || !computer) return "This thread isn’t listed now.";
  if (computer.trouble) return "Its computer can’t be reached now.";
  if (!s.can.includes("send")) return "This thread can’t take a message now.";
  if (!computer.version && !computer.temporaryFiles && !computer.outdated) return "Still checking what its computer can take. Try again in a moment.";
  if (!computer.temporaryFiles || (s.where === "app" && !s.files)) return "BitAgents on its computer needs an update first.";
  return "";
}

/** A host's state, read. Null where it isn't one. */
export function readState(c: Record<string, unknown>): HostState | null {
  if (!Array.isArray(c.sessions)) return null;
  const sessions: AgentSession[] = [];
  const ids = new Set<string>();
  for (const v of c.sessions.slice(0, AGENTS_MOST_SESSIONS)) {
    const s = readSession(v);
    if (s && !ids.has(s.id)) ids.add(s.id), sessions.push(s);
  }
  const missing: Record<string, string> = {};
  if (c.missing && typeof c.missing === "object" && !Array.isArray(c.missing)) {
    for (const [k, v] of Object.entries(c.missing).slice(0, 4)) {
      const w = plainWords(v, 200);
      if (w && /^[a-z]{1,20}$/.test(k)) missing[k] = w;
    }
  }
  const cursor = c.next as Record<string, unknown> | undefined;
  const next = cursor && isSessionId(cursor.id) && Number.isSafeInteger(cursor.time) && Number(cursor.time) >= 0
    ? { time: Number(cursor.time), id: cursor.id } : null;
  return { ...(c.browse === true ? { browse: true } : {}), ...(c.history === true ? { history: true } : {}),
    ...(next ? { next } : {}), host: plainWords(c.host, 40), at: num(c.at), sessions, started: c.started === true, missing, cut: c.cut === true };
}

/** A host's result, read. */
export function readResult(c: Record<string, unknown>): HostResult {
  const spent = c.ok === false && c.spent && typeof c.spent === "object" ? { kept: (c.spent as { kept?: unknown }).kept === true } : undefined;
  return { ok: c.ok === true, how: plainWords(c.how, 20), delivery: plainWords(c.delivery, 20), why: plainWords(c.why, 300), ...(spent ? { spent } : {}) };
}

/** A session's latest turns, read. Null where it isn't for a session. */
/** `rest` of a cut entry, where its computer says one: an older one doesn't, and nothing is offered then. */
export function readPlace(v: unknown): { at: number; from: number } | undefined {
  const r = v as { at?: unknown; from?: unknown } | null | undefined;
  return r && Number.isSafeInteger(r.at) && Number(r.at) >= 0 && Number.isSafeInteger(r.from) && Number(r.from) > 0 ? { at: Number(r.at), from: Number(r.from) } : undefined;
}

export const count = (v: unknown, most: number): number => (typeof v === "number" && Number.isInteger(v) && v > 0 ? Math.min(v, most) : 0);
function readAsks(v: unknown): AgentAsks | null {
  const a = v as Record<string, unknown> | null | undefined;
  if (!a || typeof a !== "object") return null;
  if (a.kind === "plan") return { kind: "plan", words: plainText(a.words, AGENTS_MOST_TEXT) };
  if (a.kind !== "question" || !Array.isArray(a.questions)) return null;
  const questions = a.questions
    .slice(0, 4)
    .map((q) => {
      const x = q as Record<string, unknown> | null;
      return { question: plainWords(x?.question, 2000), options: Array.isArray(x?.options) ? x.options.map((o) => plainWords(o, 80)).filter(Boolean).slice(0, 6) : [] };
    })
    .filter((q) => q.question);
  return questions.length ? { kind: "question", questions } : null;
}

/** A session's newest entries, as a host sends them answering `open` (agents-hosts.md §2). */
export function readMessages(c: Record<string, unknown>): HostMessages | null {
  if (!isSessionId(c.session) || !Array.isArray(c.turns)) return null;
  const pending: HostMessages["pending"] = [];
  const ids = new Set<string>();
  if (!c.before && Array.isArray(c.pending)) for (const p of c.pending.slice(0,100)) {
    if (typeof p?.id !== "string" || !/^[a-zA-Z0-9_-]{1,80}$/.test(p.id) || ids.has(p.id) ||
        !Number.isSafeInteger(p.at) || p.at <= 0) continue;
    const words = plainText(p.words,AGENTS_MOST_TEXT);
    if (!words) continue;
    ids.add(p.id);
    pending.push({id:p.id, at:Math.floor(p.at/1000), words, receipt:p.receipt===true, steered:p.receipt===true && p.steered===true, cut:count(p.cut,1e9),
      ...(p.receipt!==true && p.back===true ? {back:true} : {}), ...(p.receipt!==true && p.waits==="chatgpt" ? {waits:"chatgpt"} : {})});
  }
  const turns: AgentTurn[] = [];
  for (const v of c.turns.slice(-40)) {
    const t = v as Record<string, unknown> | null;
    if (!t || typeof t !== "object" || (t.who !== "agent" && t.who !== "user")) continue;
    const steps = Array.isArray(t.steps) ? t.steps.map((x) => plainWords(x, 200)).filter(Boolean).slice(0, 30) : [];
    const pictures = (t.who === "user" || steps.length) && Array.isArray(t.pictures) ? t.pictures.slice(-12).flatMap((p: Record<string, unknown> | null) =>
      typeof p?.id === "string" && /^[a-f0-9]{32}$/.test(p.id) ? [{ id: p.id, name: plainWords(p.name, 80) || "Picture" }] : []) : [];
    const asks = t.who === "agent" ? readAsks(t.asks) : null;
    const said = plainText(t.words, AGENTS_MOST_TEXT), words = t.who === "agent" ? plainAsk(said) : said;
    const ms = typeof t.at === "string" ? Date.parse(t.at) : NaN;
    // A reply with no words of its own that asks takes its question's time (D337).
    const askedAt = t.asks && typeof (t.asks as Record<string, unknown>).at === "string" ? Date.parse((t.asks as Record<string, string>).at) : NaN;
    const when = Number.isFinite(ms) ? ms : askedAt;
    if (words || steps.length || asks)
      turns.push({ who: t.who,
        ...(t.who==="user" && !t.command && (t.via==="queued" || t.via==="steered") ? {via:t.via} : {}), ...(t.who === "agent" && words && ms > 0 ? { replyMs: ms } : {}), at: Number.isFinite(when) ? Math.floor(when / 1000) : 0, words, cut: count(t.cut, 1e9), ...(count(t.cut, 1e9) && readPlace(t.rest) ? { rest: readPlace(t.rest) } : {}), steps, ...(pictures.length ? { pictures, ...(count(t.morePictures, 1e6) ? { morePictures: count(t.morePictures, 1e6) } : {}) } : {}), asks, command: t.who === "user" && t.command === true, interrupted: t.who === "agent" && t.interrupted === true,
        ...(t.who === "agent" && readStarter(t.by) ? { by: readStarter(t.by) } : {}) });
  }
  const state = c.state === "working" || c.state === "asks" || c.state === "idle" || c.state === "stopped" || c.state === "unknown" ? c.state : null;
  const valid = (v: unknown): v is string => typeof v === "string" && /^[a-zA-Z0-9][a-zA-Z0-9_.:-]{0,79}$/.test(v);
  const models = Array.isArray(c.models) ? [...new Set(c.models.filter(valid).slice(0, 20))] : [];
  const last = turns.at(-1);
  const suggestion = !c.before && !c.why && last?.who === "agent" && !!last.words && !last.asks && !last.interrupted &&
    (state === "idle" || state === "stopped") &&
    // Claude's or Codex's own words exactly, or none: one that would have to be cleaned first isn't shown (the owner,
    // 2026-12-23). A space or line break at an end is no reason to hold it back, and stays as it came.
    typeof c.suggestion === "string" && c.suggestion.length <= 1000 &&
    plainText(c.suggestion, 1000) === c.suggestion.replace(/^[ \t\n]+|[ \t\n]+$/g, "") && c.suggestion.trim() ? c.suggestion : "";
  const interaction = !c.before && !c.why ? readInteraction(c.interaction) : undefined;
  const usage = readUsage(c.usage);
  // A reason this page doesn't know yet is still a refusal.
  const refused: NonNullable<HostMessages["refused"]> = c.before || !Array.isArray(c.refused) ? [] : c.refused.slice(-5).flatMap((r: Record<string, unknown> | null) =>
    count(r?.at, 1e11) ? [{ at: count(r!.at, 1e11), why: r!.why === "more" || r!.why === "unshown" || r!.why === "unasked" ? r!.why : "unknown" }] : []);
  const steerTurn = state === "working" && typeof c.steerTurn === "string" && /^[a-zA-Z0-9_-]{1,128}$/.test(c.steerTurn) ? c.steerTurn : "";
  const stopTurn = !c.before && (state==="working" || state==="asks") && typeof c.stopTurn==="string" &&
    /^[a-zA-Z0-9_-]{1,128}$/.test(c.stopTurn) ? c.stopTurn : "";
  const limits=c.resumeLimits;
  const resumeLimits=!c.before && state==="idle" &&
    (limits==="normal" || limits==="read" || limits==="folder" || limits==="both" || limits==="unavailable") ? limits : undefined;
  const helper=!c.before && readReader(c.helper);
  return { ...(helper ? {helper} : {}), ...(resumeLimits ? {resumeLimits} : {}), ...(stopTurn ? {stopTurn} : {}), ...(interaction ? {interaction} : {}), ...(usage ? {usage} : {}), ...(steerTurn ? {steerTurn} : {}), ...(valid(c.model) ? { model: c.model } : {}), ...(models.length ? { models } : {}), ...(suggestion ? { suggestion } : {}),
    ...(pending.length ? {pending} : {}),
    ...(c.queueIncomplete === true ? {queueIncomplete:true} : {}),
    ...(refused.length ? { refused } : {}), ...((state === "working" || state === "unknown") && count(c.quiet, 1e11) ? { quiet: count(c.quiet, 1e11) } : {}),
    ...(c.showsPictures === 1 ? { showsPictures: true } : {}),
    ...(c.fileDays === 7 ? { fileDays: 7 } : {}),
    ...(typeof c.snapshotMs === "number" && Number.isSafeInteger(c.snapshotMs) && Math.abs(c.snapshotMs/1000-Number(c.at))<60 ? { snapshotMs:c.snapshotMs } : {}),
    session: c.session, at: typeof c.at === "number" && Number.isFinite(c.at) ? Math.floor(c.at) : 0, state, turns, earlier: count(c.earlier, 1e6), older: count(c.older, Number.MAX_SAFE_INTEGER), before: count(c.before, Number.MAX_SAFE_INTEGER), why: plainWords(c.why, 300) };
}

/** A row has room for one state. What its helper does tells more than that the chat rests; a question or work comes first. */
export function rowWords(s: AgentSession): string {
  return s.helper && s.state !== "asks" && s.state !== "working" ? helperLabel(s.helper) : stateWords(s.state);
}

/** How a state reads to a person. */
export function stateWords(s: SessionState): string {
  return s === "asks" ? "needs you" : s === "unknown" ? "can't tell" : s;
}

/** A session's kind as a person says it. */
export const kindWords = (k: AgentSession["kind"]): string => (k === "claude" ? "Claude Code" : "Codex");

/** The ways a computer starts a turn of its own with a message. */
const TURNS: ReadonlySet<string> = new Set(["resume", "exec", "claude -p", "app-server"]);
/** It reached the session, whose turn then failed or was stopped, or got no answer for want of allowance: not the same as
 *  never having gone in. */
export const wentIn = (r: HostResult): boolean => r.ok || r.delivery === "unknown" ||
  (r.spent ? r.spent.kept : r.delivery === "stopped" || (r.delivery === "failed" && TURNS.has(r.how)));

/** How a delivery step reads, for the visitor's own words to a session. */
export function deliveryWords(r: HostResult, state?: SessionState, kind?: AgentSession["kind"]): string {
  const busy = state === "working" || state === "asks";
  if (!r.ok && r.spent && kind) return refusedWords(kind, r.spent.kept);
  if (r.ok && r.delivery === "steered") return "On your computer. Codex took it into the step it is on.";
  if (!r.ok && r.delivery === "unknown") return "Not sure it arrived. Look before you send it again.";
  // Its turn had begun, so the message had gone in: only how the turn ended is said. An exit code says nothing to a person.
  if (!r.ok && r.delivery === "stopped") return "Its turn was stopped.";
  if (!r.ok && r.delivery === "failed" && TURNS.has(r.how))
    return `Its turn ended early${r.why && !/^the turn ended\b/.test(r.why) ? `: ${r.why}` : ""}. It may not have answered.`;
  if (!r.ok) return r.why ? `Not sent: ${r.why}` : "Not sent.";
  if (r.how === "inbox" && r.delivery === "queued")
    return "On your computer." + (busy ? " It will read this when its current step ends." : "") + (r.why ? " " + r.why : "");
  const step =
    r.delivery === "queued" ? "On your computer. It " + (busy ? "goes in after this step" : "waits its turn there") : r.delivery === "started" ? "It has started on it" : r.delivery === "completed" ? "It has finished its turn" : r.delivery === "failed" ? "Its turn failed" : r.delivery === "stopped" ? "Its turn was stopped" : r.delivery === "unknown" ? "Not sure it arrived. Look before you send it again" : "Taken";
  return r.why ? `${step}. ${r.why}` : `${step}.`;
}

export interface PeerCopy {
  id: string; from: string; to: string; text: string; at: number; expires: number;
}

/** A signed seal identifies the sender of a copy. A copy can never add a host or start a turn. */
export function peerCopy(raw: unknown, owner: string, signer: string, expires: number, now: number): PeerCopy | null {
  const r = raw as UnsignedEvent & { id: string };
  if (!r || r.kind !== 14 || r.pubkey !== signer || !isHex64(signer) || signer === owner ||
    !Number.isSafeInteger(r.created_at) || r.created_at > now + 120 || !Number.isSafeInteger(expires) ||
    expires <= now || expires > now + 366 * 86400 || !Array.isArray(r.tags) ||
    !r.tags.every(t => Array.isArray(t) && t.every(w => typeof w === "string")) || typeof r.content !== "string") return null;
  const cc = r.tags.filter(t => t[0] === "nswp-cc");
  const p = r.tags.filter(t => t[0] === "p");
  const to = cc[0]?.[1];
  if (cc.length !== 1 || !isHex64(to) || !isHex64(cc[0]?.[2]) || to === owner || to === signer ||
      p.length !== 1 || p[0]?.[1] !== owner || getEventHash(r) !== r.id) return null;
  return { id: r.id, from: signer, to, text: plainText(r.content, AGENTS_MOST_TEXT), at: r.created_at, expires };
}
