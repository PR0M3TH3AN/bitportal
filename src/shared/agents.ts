/**
 * BitPortal Agents, the panel's side (NSWP docs/plans/bitportal-agents.md, phase 2): every Claude Code and Codex
 * session on the visitor's computers, through the host on each (nswp-agents docs/plans/agents-hosts.md).
 *
 * The visitor's signer (BitLogin, through the "messages" permission: `quietVault`) seals each command to a host and
 * opens what the hosts seal back. This page holds no key. The wrap around each seal is made here with a key used once
 * (`wrapSeal`), as a private message's is (messages.ts).
 *
 * - **Relays:** each computer's own, else the visitor's and the usual ones. Request a small history and all live
 *   wraps. Open the seal first (who sent it), and what is inside only where that is one of
 *   their computers, or while they are looking at Agents (a computer that wrote to say it is theirs). A relay that
 *   asks them to sign in (NIP-42) is signed in to where their signer will.
 * - **Freshness:** relays hand back two days of wraps (NIP-59 dates them back on purpose). A computer's newest list
 *   is the one shown, with when its host made it. Results are matched only by request ID and computer.
 * - **Pace:** lists are asked when Agents opens or resumes, on request, and every four minutes while the visitor is looking, never
 *   while it is shut, as each one is a sealed message that public relays see go by.
 */
import { BITRELAY } from "./agent-backlog.js";
import { choices, sameChoice, resetWords, type Reader, type ReaderChoice, type ReaderAction } from "./agent-helper.js";
import { interruptedSends, type DeliveryStore } from "./agents-interrupted.js";
import { fileReceipt } from "./agents-file-receipt.js";
import { joinPages, olderThan, trimPages, type Page } from "./agents-record.js";
import { cutNote, restOf, withoutNote, type LineRest } from "./agents-rest.js";
import { decodeNpub, finalizeEvent, isPublicKey, readSeal, sealTemplate, verifyEvent, WRAP_KIND, wrapSeal, type EventTemplate, type NostrEvent } from "@nswp/core";
import { resumeWords, type ResumeLimits, peerCopy, type PeerCopy, starterWords, AGENTS_MOST_TEXT, AGENTS_TITLE_CHARS, plainWords, isSessionId, buildCommand, type AgentAsks, validAnswers, type ThreadDetail, deliveryWords, wentIn, newNonce, plainText, readMessages, readReply, readResult, readState, type AgentSession, type AgentVerb, type HostState } from "./agents-format.js";
import { openingPace } from "./opening-pace.js";
import { cleanHostName, cleanHostRelays, type AgentHost } from "./agent-hosts.js";
import { ago } from "./agent-time.js";
import { readBeforeStart, type BeforeStart } from "./agents-before-start.js";
import { LOOK, quietWords, REFUSED, STEP } from "./agent-delivery.js";
import { readJobs, readResources, readRun, type JobInfo, type Resources, type RunView } from "./agent-compute.js";

/** The NIP-32 namespace every agent wrap carries outside (nswp-agents D345): BitRelay's category for it. */
export const AGENTS_LABEL = "bitblocks.agents";
/** Commands that carry the visitor's words or answers are messages; every other command is status (D345). */
const MESSAGE_VERBS: ReadonlySet<AgentVerb> = new Set<AgentVerb>(["send", "steer", "start", "answer", "dictate", "takeover", "board"]);
export const wrapCategory = (verb: AgentVerb): "message" | "status" => (MESSAGE_VERBS.has(verb) ? "message" : "status");

/** What signs, seals and opens for the visitor: `quietVault`'s. */
export interface AgentsVault {
  sign(t: EventTemplate): Promise<NostrEvent>;
  /**
   * A relay's sign-in (NIP-42), by a way of the sign-in address's own, where it has one. BitLogin has one for worlds
   * only: BitPortal is an application to it, whose 22242 goes through `sign` like any other kind they allowed
   * (`relay-sign-in.ts`). Left out, `sign` is asked.
   */
  relayAuth?(relay: string, challenge: string): Promise<NostrEvent>;
  sealTo(peer: string, text: string): Promise<string>;
  open(note: NostrEvent): Promise<string>;
}

/** As much of a WebSocket as this uses. */
export interface AgentsSocket {
  readonly readyState: number;
  send(data: string): void;
  close(): void;
  onopen: (() => void) | null;
  onmessage: ((e: { data: unknown }) => void) | null;
  onclose: (() => void) | null;
  onerror: (() => void) | null;
}

export interface AgentsOptions {
  /** Who is signed in, or null. */
  me(): string | null;
  /** Their signer, or null where it can't seal (the permission not given, or nobody signed in as `me`). */
  vault(me: string): Promise<AgentsVault | null>;
  /** Their computers. */
  hosts(): AgentHost[];
  /** Where to listen for a computer that names no relays: the Agents default. */
  relays(): string[];
  /** One of their computers has moved (nswp-agents D390): keep these relays for it. False where they can't be kept. */
  moved?(pubkey: string, relays: string[]): boolean;
  /** The relays in their own signed inbox list, for a computer that none of its kept relays reaches any more. */
  inboxRelays?(me: string): Promise<string[]>;
  /** A computer still isn't reached: their account may know where it is by now (another device has heard from it). */
  lookAgain?(): void;
  /** Whether their signer may open and seal for Agents yet: no relay is joined before. */
  ready?(): boolean;
  /** Waits until one more may be opened, where the page keeps one count for all it opens (opening-pace.ts). */
  paced?(): Promise<void>;
  socket?: (url: string) => AgentsSocket;
  /** Now, in milliseconds. */
  now?: () => number;
  random?: (n: number) => Uint8Array;
  /** A local journal of opaque IDs only. Use null to disable persistence. */
  receiptStore?: DeliveryStore | null;
}

const SUBAGENT = "↳ Subagent";
/** A thread opens with about this many messages, and "Show earlier" brings about this many more. */
const FIRST_MESSAGES = 20;
const MORE_MESSAGES = 10;
/** While a computer isn't reached, their account is read again this often. */
const LOOK_AGAIN_MS = 120_000;
/** A host sends the last four steps of a turn (nswp-agents), so four may be the end of more. */
const STEPS_SENT = 4;
/** A tool of an MCP server is named "mcp__server__tool" in the record: "server tool" here. */
const stepWords = (step: string) => step.replace(/^mcp__(.+?)__(?=\w)/, "$1 ");
/** "3 steps", or "4+ steps" where there may have been more. */
export const stepsLabel = (l: Pick<AgentLine, "steps" | "more">): string => {
  const n = l.steps?.length ?? 0;
  return `${n}${l.more ? "+" : ""} ${n === 1 && !l.more ? "step" : "steps"}`;
};
/** All of them in one line, for a surface that has no way to open them. */
const stepsText = (l: Pick<AgentLine, "steps" | "more">): string => `Worked, ${stepsLabel(l)}: ${l.steps!.join(" · ")}`;
/** Steps with nothing said between them are one line, whichever turns they were in. */
export function foldSteps(lines: AgentLine[]): AgentLine[] {
  const out: AgentLine[] = [];
  for (const l of lines) {
    const was = out.at(-1);
    if (!l.steps || !was?.steps) { out.push(l); continue; }
    const pictures = [...was.pictures ?? [], ...l.pictures ?? []], left = (was.morePictures ?? 0) + (l.morePictures ?? 0);
    const both = { steps: [...was.steps, ...l.steps], ...(was.more || l.more ? { more: true } : {}),
      ...(pictures.length ? { pictures } : {}), ...(left ? { morePictures: left } : {}) };
    out[out.length - 1] = { ...was, ...both, text: stepsText(both) };
  }
  return out;
}

/** How a send went. */
export interface SendResult {
  ok: boolean;
  said: string;
  /** This page's own line for the message, where it has one (`AgentLine.mine`). Without `ok` or `step`: it may have arrived. */
  line?: string;
  /** Nothing went: it failed here, or the computer isn't answering. Left out where the visitor has something to put right. */
  step?: "failed" | "silent";
  /** What they couldn't see before it went: how this chat is held, where it wasn't open. */
  about?: string;
}

/** A line of a session's conversation, as Agents shows it. */
export interface AgentLine {
  replyMs?: number;
  /** A note saying who started the turn the next reply answers (nswp-agents D354). */
  starter?: boolean;
  /** A note for the tools the session used, in order; `more` where its computer may have left out earlier ones. */
  steps?: string[];
  more?: boolean;
  /** Pictures it looked at in those steps, and how many more its computer left out. On the visitor's own words: the
   *  pictures in that message (nswp-agents D398). */
  pictures?: { id: string; name: string }[];
  morePictures?: number;
  key: string;
  /**
   * "you": the visitor's words, sent from this page. "user": what its record says was typed or sent into the session
   * (theirs, a waker's line, a peer's message: the record doesn't say who). "agent": the session's reply. "note": a
   * step it took, how a send went, or what is missing.
   */
  who: "you" | "user" | "agent" | "note";
  text: string;
  /** Seconds. */
  at: number;
  /** The record supplied no time. Its sync time is for reconciliation only. */
  undated?: boolean;
  /**
   * The visitor's own words, sent from this page: "waiting" until the session's record has them, then "here" on the
   * record's own line (D337's "marked once the host's record has it").
   */
  sent?: "waiting" | "here" | "queued" | "accepted" | "steered" | "delivered";
  /** On the record's line, or its queue's: the key of this page's own line for the same message (`SendResult.line`). */
  mine?: string;
  /** A "delivered" message with a reply of the session's after it. */
  replied?: boolean;
  /** It was cut, and its computer can say the rest (`showRest`). `text` ends with how much is missing. */
  rest?: LineRest;
  /** Still in its computer's queue, which gives it back: which one there (`takeBack`). */
  back?: string;
  /** What has to happen on its computer before it goes on. */
  waitsFor?: "chatgpt";
  /** Only the runner's receipt or a provider-labelled transcript can confirm a route. */
  via?: "queued" | "steered";
  steering?: boolean;
  /** Theirs, not in the record yet: whether it left this device. Not set while it is on its way out. */
  out?: "sent" | "unsure" | "not";
  /** Latest already visible occurrence of the same words when Send was pressed. */
  priorAt?: number;
  priorCount?: number;
  priorQueue?: string[];
  /** A slash command as typed, not words of the visitor's own. */
  command?: boolean;
  /** Which of this page's sends a line or a note belongs to. */
  of?: string;
  delivery?: string;
  /** Where two AIs share one chat (agents-one-chat.ts): whose session it is from, and which AI answered there. */
  session?: string;
  by?: "claude" | "codex";
  /** The words with which they let the other one go on: theirs, whatever else that record can't say. */
  typed?: true;
  /** Here the other one took over. */
  turnover?: true;
  /** What it opens to, where there is more to know. */
  opens?: string;
}

/** A computer, as Agents shows it. */
export interface HostView {
  readers?:boolean;
  temporaryFiles?: boolean;
  /** How many files one message to it takes. */
  mostFiles?: number;
  dictation?: boolean;
  codexUsage?: boolean;
  /** Another AI can go on with a chat there (nswp-agents D415 to D417). */
  switches?: boolean;
  host: AgentHost;
  /** Its host's latest list, or null until one is heard. */
  state: HostState | null;
  /** When its computer sent that list, in milliseconds (0: never). A relay may still hold one from hours ago. */
  heardAt: number;
  /** Something keeps it from being reached: in a few words. "" for nothing. */
  trouble: string;
  /** Asked, and no answer: it is off, or its host isn't running. Its rows, if a relay still held some, stay. */
  silent: boolean;
  /** When it last answered, on this device, in seconds (0: never). */
  seenAt: number;
  /** Its host answers its list but not `status`: older than pairing, and wants updating. */
  outdated: boolean;
  /** Its host's version, as `status` says. */
  version: string;
  /** What it has, as its host last said (`resources`, nswp-agents D346), or null: not asked yet, or an older host. */
  resources?: Resources | null;
  /** When that was heard, in milliseconds (0: never). */
  resourcesAt?: number;
  /** Its named jobs, or null where not known. */
  jobs?: JobInfo[] | null;
  /** Its host is older than D346: no resources, jobs or runs. */
  noCompute?: boolean;
  /**
   * Its part in the shared backlog (nswp-agents D348), by its `status`: null where it takes none; `runner` where his
   * roster names it; and the agents it has, by name, to offer for the roster.
   */
  backlog?: { runner: boolean; bitRelayOnly: boolean; agents: { name: string; pubkey: string }[] } | null;
}

/** What a host said to a `pair`, `unpair` or `status`, or that it said nothing in time. */
export interface HostAnswer {
  answered: boolean;
  ok: boolean;
  why: string;
  content: Record<string, unknown>;
}

/** A key that wrote to say it is one of the visitor's computers, not yet one of theirs. */
export interface HostOffer {
  pubkey: string;
  name: string;
  at: number;
}

export interface Agents {
  /** Each computer, in the order they were added. */
  computers(): HostView[];
  copies?(): PeerCopy[];
  /** One session's conversation so far, oldest first. */
  lines(host: string, session: string): AgentLine[];
  /** A session as its computer last said it. */
  session(host: string, session: string): AgentSession | null;
  /** Restrict the optional browser chooser to the latest host list, excluding cached history. */
  menuSession?(owner: string, host: string, session: string): AgentSession | null;
  /** Whether there is more of its record before what is shown, to ask for (`open` with `before`). */
  earlier(host: string, session: string): boolean;
  /** The page of its record just before what is shown. */
  showEarlier(host: string, session: string): Promise<void>;
  /** The rest of a message that was cut (`AgentLine.rest`), from its computer. It comes into the line itself. */
  showRest?(host: string, session: string, line: AgentLine): Promise<void>;
  /** What the session waits on the visitor for, by its record: a question and its choices, or a plan. */
  asks(host: string, session: string): AgentAsks | null;
  /** How many sessions are waiting on the visitor, over every computer. */
  asking(): number;
  /** Computers that wrote to say they are the visitor's. */
  offers(): HostOffer[];
  ignore(pubkey: string): void;
  /**
   * Ask one host something and wait for its answer: `pair` to a computer not yet theirs (its link's code), `unpair`
   * and `status` to their own. Not answered in `ms`: `answered` false.
   */
  ask(host: AgentHost, verb: AskVerb, content: Record<string, unknown>, ms?: number): Promise<HostAnswer>;
  /** Ask each computer (or one) what it has and its named jobs again, now (nswp-agents D346). */
  refreshCompute?(host?: string): Promise<void>;
  /** What that computer says of one of its projects before a thread is started there; null where it doesn't say. */
  reader?(host:string,session:string,view:Reader,op:ReaderAction,choice?:ReaderChoice):Promise<string>;
  stopTurn?(host:string,session:string,turn:string):Promise<string>;
  stopStatus?(host:string,session:string):string;
  noticeSeen?(host:string,session:string,event:string):void;
  findChat?(host:string,id:string,kind:AgentSession["kind"]):Promise<"found"|"missing"|"uncertain">;
  beforeStart?(host: string, folder: string, kind: "claude" | "codex"): Promise<BeforeStart | null>;
  /**
   * Run one of the visitor's named jobs on that computer. The answer is its first word: the run started, or why not.
   * `onUpdate` hears what it printed lately and its end. Only on the visitor's press: never on an agent's word alone.
   */
  run?(host: string, job: string, onUpdate?: (r: RunView) => void): Promise<{ ok: boolean; said: string; run?: RunView }>;
  /** Stop a run; its end comes to whoever ran it. */
  cancel?(host: string, run: string): Promise<HostAnswer>;
  /** The runs started from this page on a computer, newest first, as they last stood. */
  runs?(host: string): RunView[];
  /** A new session on that computer (nswp-agents D338): only on the visitor's press. */
  startSession?(host: string, content: { kind: "claude" | "codex"; folder: string; text: string; model?: string; effort?: string; from?: "main"; autonomy?: "plan" | "ask" | "edits" | "auto"; name?: string }, ticket?:(id:string)=>void): Promise<HostAnswer>;
  /** An authenticated start result can arrive after a timeout or a reload. Never launches a command. */
  startedSession?(host:string, ticket:string, kind:string):string | undefined;
  /**
   * The other AI goes on with a chat (nswp-agents D415): from their press, or, without `text`, only asked how the press
   * with that `id` went. `heard` gets every answer, some of them minutes later. `ok` false: nothing left this device.
   */
  takeover?(host: string, content: { id: string; session: string; kind: "claude" | "codex"; text?: string; model?: string; autonomy?: "plan" | "ask" | "edits" | "auto" }, heard: (content: Record<string, unknown>) => void): Promise<{ ok: boolean; said: string }>;
  /** Asks once for a session's record, beside the one that is followed. */
  glance?(host: string, session: string): void;
  /** One backlog command through a computer his roster names a runner (nswp-agents D348); a roster through a selected computer. */
  backlog?(content: Record<string, unknown>, selectedRunner?: string): Promise<HostAnswer>;
  /** Leaves one entry of theirs from the board for each computer that may take it, for up to seven days (nswp-agents D440). */
  leaveEntry?(content: Record<string, unknown>): Promise<boolean>;
  /** Hears a computer's word on such an entry, also days later. */
  onEntry?(fn: (content: Record<string, unknown>) => void): void;
  /** Ask each computer (or one) for its list, with changes to follow while the visitor looks. */
  list(host?: string): Promise<void>;
  /** Follow a session's record: now, and as it changes, while it is shown. */
  open(host: string, session: string): Promise<void>;
  /** No session is shown: none is followed any more. */
  close(): void;
  /** Asks a computer that hasn't answered lately whether it is there: "" for yes, else why nothing was sent. */
  notThere?(host: string): Promise<string>;
  /** The visitor's words for a session, as they typed them. */
  browse?(host: string): Promise<void>;
  historyStatus?(host: string, session: string): { text: string; loading: boolean; retry: boolean };
  answer?(host:string, session:string, id:string, answers:(string|number)[]|null): Promise<HostAnswer>;
  /** Takes a message of theirs out of its computer's queue again, while it has `back`. The computer says whether it could. */
  takeBack?(host: string, session: string, line: AgentLine): Promise<HostAnswer>;
  detail?(host: string, session: string): ThreadDetail;
  send(host: string, session: string, text: string, model?: string, steerTurn?: string): Promise<SendResult>;
  /** Start an idle session's turn, with the waker's fixed line. */
  wake(host: string, session: string): Promise<{ ok: boolean; said: string }>;
  /** The visitor is looking at Agents now: lists are kept fresh while they do. `glance`: they looked away only for a moment. */
  looking(reason?: "resume" | "glance" | "check"): void;
  onChange(fn: () => void): () => void;
  /** Connect to every relay needed, where someone is signed in. Again whenever their computers change. */
  start(): void;
  stop(): void;
}

/** What `ask` sends and waits on one answer for. */
/** A host's `backlog` in its `status` (nswp-agents D348), read. */
function readBacklogPart(v: unknown): NonNullable<HostView["backlog"]> | null {
  if (!v || typeof v !== "object") return null;
  const b = v as { runner?: unknown; agents?: unknown; relays?: unknown };
  const agents: { name: string; pubkey: string }[] = [];
  for (const a of Array.isArray(b.agents) ? b.agents.slice(0, 32) : []) {
    const x = a as { name?: unknown; npub?: unknown };
    if (typeof x.name !== "string" || !/^[\w.-]{1,40}$/.test(x.name) || typeof x.npub !== "string") continue;
    try {
      const pubkey = decodeNpub(x.npub);
      if (isPublicKey(pubkey)) agents.push({ name: x.name, pubkey });
    } catch {
      /* not a key */
    }
  }
  return { runner: b.runner === true, agents, bitRelayOnly: Array.isArray(b.relays) && b.relays.length === 1 && b.relays[0] === BITRELAY };
}

export type AskVerb = "session-access" | "pair" | "unpair" | "status" | "resources" | "jobs" | "cancel" | "start" | "backlog" | "dictate" | "usage" | "download" | "pictures" | "leaves" | "takeback";

/** A chat that another AI goes on with has one row: the one that goes on. */
const rowsOf = new WeakMap<HostState, HostState>();
export function oneRowEach(st: HostState): HostState {
  if (!st.sessions.some((s) => s.goesOn?.session)) return st;
  let one = rowsOf.get(st);
  if (!one) {
    const here = new Set(st.sessions.map((s) => s.id));
    rowsOf.set(st, one = { ...st, sessions: st.sessions.filter((s) => !s.goesOn?.session || !here.has(s.goesOn.session)) });
  }
  return one;
}

/** How long an entry of the board waits on the relay for a computer. */
const ENTRY_S = 7 * 86400;
/** How long a session's record is followed for (`open`), and how often it is asked again while shown. */
const OPEN_S = 300;
/** How long a message waits for a closed chat's limits. Without them nothing goes. */
const LIMITS_MS = 8_000;
/** And for its turn to end, where it is at work; then for a list that lets it be sent to again. */
const WORKS_MS = 20_000, FRESH_MS = 5_000;
const REOPEN_MS = 240_000;
// Live updates are primary. Check the open chat on the visible page once a
// minute and coalesce foreground, online and restored-page notifications.
const CHECK_MS = 60_000;
const RESUME_MS = 5_000;
/** How long a relay's connection has to answer once they are back. One that died while the device slept still says it is open. */
const ALIVE_MS = 4_000;
/** How long a list stays fresh enough not to be asked again, while the visitor looks. */
export const RELIST_MS = 240_000;
/** Looking, for this long after the visitor last looked. */
const LOOKING_MS = 90_000;
/** A host keeps sending changes this long after a list with `watch` (a host that builds watch). */
const WATCH_S = 300;
/** How far back wraps are asked for: NIP-59 moves a wrap's time back up to two days. */
const WRAPS_BACK_S = 2 * 24 * 3600 + 600;
/** Wraps that weren't for Agents, remembered for this tab so they are opened once. */
const NOT_OURS_KEY = "bitportal:agents-not-ours";
const NOT_OURS_KEPT = 3000;

/** A computer asked and not answered in this long is said to be off. */
export const SILENT_MS = 10_000;
/** How often a computer that isn't answering is asked again while they look, so it shows as on soon after it is. */
const ASK_AGAIN_MS = 60_000;
/** When each computer last answered, on this device: what "last answered" says once it is off. */
const SEEN_KEY = "bitportal:agent-hosts-seen";
/** What a send hears where its relay goes before answering. */
const WENT = "the relay went";
/** How long the same message can go again, in ms: a host takes none older than two minutes, and runs each id once. */
const SAME_MS = 100_000;
const LOOK_FIRST = `${STEP.unsure}. ${LOOK}`;
const seenAll = (): Record<string, number> => {
  try {
    const v = JSON.parse(localStorage.getItem(SEEN_KEY) ?? "{}") as unknown;
    return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, number>) : {};
  } catch {
    return {};
  }
};
const seenOf = (host: string): number => {
  const v = seenAll()[host];
  return typeof v === "number" && Number.isFinite(v) ? v : 0;
};
const markSeen = (host: string, at: number): void => {
  try {
    const all = seenAll();
    if ((all[host] ?? 0) >= at - 60) return;
    all[host] = at;
    localStorage.setItem(SEEN_KEY, JSON.stringify(all));
  } catch {
    /* a private window */
  }
};

export function createAgents(o: AgentsOptions): Agents {
  const now = o.now ?? (() => Date.now());
  const sec = () => Math.floor(now() / 1000);
  const interrupted = interruptedSends(sec, o.receiptStore);
  const stopping=new Map<string,{turn:string; text:string}>();
  const reading=new Set<string>();
  const recovered = new Map<string,{paired:number; chat:AgentSession}>();
  const startedSessions = new Map<string,{ host:string; paired:number; kind:string; session:string }>();
  const socketOf = o.socket ?? ((url: string) => new WebSocket(url) as unknown as AgentsSocket);
  const fns = new Set<() => void>();
  const changed = () => {
    for (const fn of fns) fn();
  };

  // ---- What is known ----
  // A page may display cached history. Only the answer to a list requested
  // in this account and pairing may populate the native chooser.
  let generation = 0;
  const menuLists = new Map<string, { request: string; addedAt: number; until: number; recent: Set<string> }>();
  const states = new Map<string, { state: HostState; heardAt: number; at: number }>();
  const history = new Map<string, { sessions: AgentSession[]; next?: HostState["next"] }>();
  const mergeHistory = (host: string, st: HostState) => {
    const page = history.get(host);
    if (!page) return st;
    const byId = new Map(st.sessions.map(s => [s.id, s]));
    for (const s of page.sessions) if (!byId.has(s.id)) byId.set(s.id, s);
    return { ...st, sessions: [...byId.values()], browse: !!page.next, next: page.next };
  };
  const copies = new Map<string, PeerCopy>();
  const lineMap = new Map<string, AgentLine[]>();
  const offered = new Map<string, HostOffer>();
  const ignored = new Set<string>();
  /** Commands sent from this page, by rumor id: whose, and for which session. */
  const sent = new Map<string, { host: string; session: string | null; verb: AgentVerb; at: number; line?: string; heard?: boolean; note?: string }>();
  /**
   * Whether each computer is there. A relay keeps its lists for hours, so hearing one proves nothing: what counts is
   * when it was sent, or, for an answer to this page, when this page asked. `waiting` is what it hasn't answered.
   */
  const answeredAt = new Map<string, number>();
  const waiting = new Map<string, { since: number; second: number; last: number }>();
  const asksIt = (host: string): void => {
    const w = waiting.get(host);
    // Long since the last one: this page slept in between, and what it missed then says nothing.
    if (!w || now() - w.last > 2 * ASK_AGAIN_MS) waiting.set(host, { since: now(), second: 0, last: now() });
    else (w.second ||= now()), (w.last = now());
    setTimeout(changed, SILENT_MS + 200);
  };
  /** In seconds, from this device's memory or, in a private window, from this page. */
  const lastAnswer = (host: string) => Math.max(seenOf(host), Math.floor((answeredAt.get(host) ?? 0) / 1000));
  const isSilent = (host: string): boolean => {
    const w = waiting.get(host);
    if (!w) return false;
    // One answer can be lost on the way. A computer that was there minutes ago is asked twice before it counts as off.
    if (now() - (answeredAt.get(host) ?? 0) < 2 * RELIST_MS) return !!w.second && now() - w.second > SILENT_MS;
    return now() - w.since > SILENT_MS;
  };
  const heardFrom = (host: string, at: number, answers?: string): number => {
    const when = Math.min(now(), Math.max((answers && sent.get(answers)?.at) || 0, at * 1000));
    if (when > (answeredAt.get(host) ?? 0)) answeredAt.set(host, when);
    markSeen(host, Math.floor(when / 1000));
    const w = waiting.get(host);
    if (w && when >= Math.floor(w.since / 1000) * 1000) {
      const was = isSilent(host);
      waiting.delete(host);
      if (was) changed();
    }
    return when;
  };
  /** The newest messages heard for each session, by its host's time, so an older answer doesn't replace a newer. */
  const details = new Map<string, ThreadDetail>();
  /** A thread that was started here, by the first words it was given: its name until its computer says one. */
  const begunWith = new Map<string, string>();
  const callIt = (host: string) => {
    const st = states.get(host), nameless = (s: AgentSession) => !s.title && begunWith.has(keyOf(host, s.id));
    if (st?.state.sessions.some(nameless)) states.set(host, { ...st, state: { ...st.state, sessions: st.state.sessions.map((s) => (nameless(s) ? { ...s, title: begunWith.get(keyOf(host, s.id))! } : s)) } });
  };
  const submitted = new Map<string, number>();
  const liveRequest = (host:string, session:string) => {
    const key = keyOf(host,session);
    const req = details.get(key)?.interaction;
    return following?.key===key && req && req.expires>sec() && !submitted.has(req.id) ? req : undefined;
  };
  const messagesAt = new Map<string, number>();
  /** Each session's record, as its host last sent it (`messages`), and what it waits on the visitor for. */
  /**
   * Each session's record, as its host last sent it (`messages`): its newest entries, the pages before them asked for
   * (`pages`, oldest first, ending where `latest` begins; `asked` once they pressed for one), where there is more before
   * (`older`), and what it waits on the visitor for.
   */
  const record = new Map<string, { pending: AgentLine[]; latest: AgentLine[]; latestFrom: number; pages: Page[]; asked: boolean; asks: AgentAsks | null; waiting: AgentLine | null }>();
  let sends = 0;
  /** Answers waited for (`ask`), by the command's id. */
  const awaited = new Map<string, (content: Record<string, unknown>) => void>();
  /** Hosts asked something that aren't theirs yet (a `pair`): their relays are joined while it is waited for. */
  const asking = new Map<string, AgentHost>();
  /** Per host: when it was first asked on this page, and what `status` said (null: not yet; false: nothing in time). */
  const firstAsked = new Map<string, number>();
  const statusOf = new Map<string, { version: string; temporaryFiles: boolean; files?: unknown; dictation:boolean; codexUsage:boolean; switches:boolean; readers:boolean; compute:boolean; board:boolean; backlog?: HostView["backlog"] } | false>();
  /** Commands whose answers keep coming (a run's lines, then its end): their callback stays until it says it's done. */
  const streaming = new Set<string>();
  const answered = (id: string | undefined, content: Record<string, unknown>): boolean => {
    const fn = id ? awaited.get(id) : undefined;
    if (!fn) return false;
    if (!streaming.has(id!)) awaited.delete(id!);
    fn(content);
    return true;
  };
  /** The session followed now (`open`), and when it was last asked for. */
  type Follow = { key: string; host: string; session: string; at: number; pages: number; want: number; waiting: number; request: string; retry: boolean };
  let following: Follow | null = null;
  // Tool steps, pending local sends and delivery notices are not conversation messages.
  function conversationCount(k: string) {
    const r = record.get(k);
    return r ? [...r.pages.flatMap(p => p.lines), ...r.latest].filter(l => l.who === "user" || l.who === "agent").length : 0;
  }
  function filled(k: string, answers: string | null | undefined, failed: boolean, before: number) {
    const f = following;
    if (!f || f.key !== k || !answers || f.request !== answers) return;
    f.waiting = 0;
    f.request = "";
    f.retry = failed;
    void fillPage(f, failed, before);
  }
  function fillPage(f: Follow, failed: boolean, before: number): Promise<void> | undefined {
    const k = f.key;
    const r = record.get(k), cursor = r && olderThan(r);
    if (failed || !cursor || (before && cursor >= before) || f.pages >= 4 || conversationCount(k) >= f.want) return;
    const host = hostBy(f.host);
    if (!host || host.owner !== o.me() || !running) return;
    f.pages++;
    f.waiting = now() + 15000;
    f.request = "";
    return command(host, "open", { session:f.session, before:cursor }, f.session, "page", id => { f.request = id; })
      .then(r => { if (!r.ok && following === f) { f.waiting = 0; f.retry = true; changed(); } });
  }
  let lookedAt = -Infinity;
  const keyOf = (host: string, session: string) => `${host}:${session}`;
  const push = (host: string, session: string, line: Omit<AgentLine, "key">, key?: string) => {
    const k = keyOf(host, session);
    const list = lineMap.get(k) ?? [];
    const id = key ?? `${line.who}-${list.length}-${line.at}`;
    if (list.some((l) => l.key === id)) return;
    list.push({ ...line, key: id });
    lineMap.set(k, list.slice(-200));
  };
  const unpush = (host: string, session: string, key: string): void => {
    const k = keyOf(host, session), list = lineMap.get(k);
    if (list) lineMap.set(k, list.filter((l) => l.key !== key));
  };

  const notOurs = new Set<string>();
  try {
    for (const id of JSON.parse(sessionStorage.getItem(NOT_OURS_KEY) ?? "[]") as string[]) if (typeof id === "string") notOurs.add(id);
  } catch {
    /* nothing kept */
  }
  const keepNotOurs = (id: string) => {
    notOurs.add(id);
    if (notOurs.size > NOT_OURS_KEPT) notOurs.delete(notOurs.values().next().value!);
    try {
      sessionStorage.setItem(NOT_OURS_KEY, JSON.stringify([...notOurs]));
    } catch {
      /* a private window */
    }
  };

  // ---- Opening, at a pace ----
  const paced = o.paced ?? openingPace(now);
  const seenWraps = new Set<string>();
  const hostKeys = () => new Set(o.hosts().map((h) => h.pubkey));
  const onWrap = async (wrap: NostrEvent, url: string): Promise<void> => {
    const me = o.me();
    const started = generation;
    if ((moves.size || lost.size) && me && wrap.kind === WRAP_KIND && seenWraps.has(wrap.id) && verifyEvent(wrap)) return noteCame(wrap.id, url);
    if (!me || wrap.kind !== WRAP_KIND || seenWraps.has(wrap.id) || notOurs.has(wrap.id) || !verifyEvent(wrap)) return;
    const dates = wrap.tags.filter(t => t[0] === "expiration");
    const expiry = Number(dates[0]?.[1]);
    if (dates.length && (dates.length !== 1 || !/^\d{1,12}$/.test(dates[0]?.[1] ?? "") || expiry <= sec())) return;
    seenWraps.add(wrap.id);
    const vault = await o.vault(me);
    if (!vault) return void seenWraps.delete(wrap.id);
    let seal: NostrEvent | null = null;
    try {
      await paced();
      seal = readSeal(await vault.open(wrap));
    } catch {
      return;
    }
    if (!seal) return keepNotOurs(wrap.id);
    const ours = hostKeys().has(seal.pubkey);
    // A key that isn't one of theirs is opened only while they look (a computer saying it is theirs), and never
    // one they said to ignore.
    if (!ours && (ignored.has(seal.pubkey) || now() - lookedAt > LOOKING_MS)) return void seenWraps.delete(wrap.id);
    let rumor: unknown;
    try {
      await paced();
      rumor = JSON.parse(await vault.open(seal));
    } catch {
      return keepNotOurs(wrap.id);
    }
    if (generation !== started || me !== o.me() || !running || expiry <= sec()) return;
    const copy = peerCopy(rumor, me, seal.pubkey, expiry, sec());
    if (copy) {
      copies.set(copy.id, copy);
      if (copies.size > 100) copies.delete(copies.keys().next().value!);
      return changed();
    }
    const reply = readReply(rumor, me, seal.pubkey);
    if (!reply) return keepNotOurs(wrap.id);
    if (me !== o.me() || !running) return;
    if (reply.answers && sent.has(reply.answers) && sent.get(reply.answers)?.host !== reply.from) return;
    if (reply.answers && sent.has(reply.answers)) noteCame(wrap.id, url, reply.from);
    const when = ours ? heardFrom(reply.from, reply.at, reply.answers ?? undefined) : 0;
    if (ours && reply.verb === "result" && reply.answers && reply.content.ok === true &&
        reply.content.delivery === "started" && isSessionId(reply.content.session) &&
        (reply.content.kind === "claude" || reply.content.kind === "codex")) {
      const h = hostBy(reply.from);
      if (h && h.owner === me) {
        startedSessions.set(reply.answers,{host:h.pubkey, paired:h.addedAt, kind:reply.content.kind, session:reply.content.session});
        if (startedSessions.size > 64) startedSessions.delete(startedSessions.keys().next().value!);
      }
    }
    // A one-byte history request checks an ID without selecting, following or importing its transcript.
    if (ours && reply.answers && sent.get(reply.answers)?.line==="request-lookup") {
      if (reply.verb==="messages" && reply.content.session===sent.get(reply.answers)?.session)
        answered(reply.answers,{found:readMessages(reply.content)?.state ?? "unknown"});
      else if (reply.verb==="result" && reply.content.ok===false)
        answered(reply.answers,{missing:readResult(reply.content).why.startsWith("no such session on ")});
      return;
    }
    // What a chat that isn't open may do, asked before a message goes to it. Its record is kept as any other.
    if (ours && reply.answers && sent.get(reply.answers)?.line==="limits-lookup") {
      const m = reply.verb==="messages" ? readMessages(reply.content) : null;
      // Only what it says: at work it says nothing of them, and says them as soon as the turn is over.
      answered(reply.answers,m && m.session===sent.get(reply.answers)?.session ? {limits:m.resumeLimits, working:m.state!=="idle"} : {});
      if (!m) return;
    }
    if (reply.verb === "result" && reply.answers && sent.get(reply.answers)?.host === reply.from && answered(reply.answers ?? undefined, reply.content)) return;
    if (!ours) {
      if (reply.verb !== "state") return;
      const st = readState(reply.content);
      if (st && Math.abs(sec() - reply.at) < 3600) offered.set(reply.from, { pubkey: reply.from, name: cleanHostName(st.host), at: reply.at });
      return changed();
    }
    take(reply.from, reply, dates.length ? expiry : Infinity, when);
  };
  const take = (host: string, reply: NonNullable<ReturnType<typeof readReply>>, expiry: number, when: number): void => {
    const asked = reply.answers ? sent.get(reply.answers) : undefined;
    if (reply.verb === "state") {
      const st = readState(reply.content);
      const was = states.get(host);
      // It has just started again, perhaps as another version, or to move: asked once more what it is.
      const back = st?.started && was && reply.at > was.at && Math.abs(sec() - reply.at) < 120 ? hostBy(host) : null;
      if (back && statusOf.has(host)) askStatus(back, true);
      if (st?.history) {
        if (asked?.verb !== "list" || asked.line !== "history" || !was) return;
        const previous = history.get(host);
        if (previous && (!previous.next || (st.next && (st.next.time > previous.next.time ||
          (st.next.time === previous.next.time && st.next.id >= previous.next.id))))) return;
        const current = previous?.sessions ?? [];
        const unique = new Map([...current, ...st.sessions].map(s => [s.id, s]));
        history.set(host, { sessions: [...unique.values()], next: st.next });
        was.state = mergeHistory(host, was.state);
        return changed();
      }
      // The lightweight startup announcement can race the full directory.
      // Keep permissions from the newest state, but retain previews and unread
      // markers for identical session revisions in either delivery order.
      if (st) {
        const newer = !was || reply.at > was.at || (reply.at === was.at && (!st.started || was.state.started));
        const current = newer ? st : was.state;
        const other = newer ? was?.state : st;
        if (current.started && other && !other.started) {
          const full = new Map(other.sessions.map(s => [s.id,s]));
          current.sessions = current.sessions.map(s => {
            const prior = full.get(s.id);
            return prior && prior.kind === s.kind && prior.updated === s.updated ?
              { ...s, preview: prior.preview, lastReply: prior.lastReply } : s;
          });
        }
        if (newer) {
          const menu = menuLists.get(host);
          if (menu) {
            if (st.started && !reply.answers && was && menu.recent.size) {
              // A startup announcement can race the requested list. It can only remove
              // eligibility. Retain identical, still available revisions before merging history.
              const prior = new Map(was.state.sessions.map(s => [s.id, s]));
              const retained = new Set<string>();
              for (const s of st.sessions) {
                const old = prior.get(s.id);
                if (menu.recent.has(s.id) && !s.unavailable && old && !old.unavailable &&
                    old.kind === s.kind && old.updated === s.updated && old.state === s.state)
                  retained.add(s.id);
              }
              menu.recent = retained;
              menu.until = Math.min(menu.until, expiry);
            } else {
              menu.recent.clear();
              if (menu.request && reply.answers === menu.request && !st.started) {
                menu.until = Math.min(expiry, reply.at + WATCH_S);
                for (const s of st.sessions) if (!s.unavailable) menu.recent.add(s.id);
              }
            }
          }
          states.set(host, { state: mergeHistory(host, current), heardAt: when, at: reply.at });
          callIt(host);
        }
      }
    } else if (reply.verb === "result") {
      // A result from a previous page can only update a local recovery note,
      // never an active callback, pending approval, transcript or send route.
      const r = readResult(reply.content);
      // Known by the entry it names, so also one sent before this page was loaded, from any of their devices.
      if (typeof reply.content.entry === "string") return entryFns.forEach((fn) => fn(reply.content));
      if (!asked) {
        const h = hostBy(host);
        if (h && h.owner === o.me() && reply.answers && typeof reply.content.ok === "boolean" &&
            interrupted.receive(h,reply.answers,r,reply.at)) changed();
        return;
      }
      if (!asked.session) return;
      if (r.delivery==="steered" && (asked.verb!=="steer" || !r.ok)) return;
      if (r.delivery==="queued" && asked.verb==="steer") return;
      if ((asked.verb === "send" || asked.verb === "steer") && reply.answers &&
          typeof reply.content.ok === "boolean" && r.delivery !== "unknown") interrupted.remove(reply.answers);
      asked.heard = true;
      for (const [k, m] of maybe) if (m.id === reply.answers) {
        // It did arrive. Where the computer said no, the next press is a new message.
        // Where its turn has ended, the same words are a new message too.
        if (r.ok && !["completed", "failed", "stopped"].includes(r.delivery)) m.arrived = true;
        else maybe.delete(k);
      }
      if (asked.note) unpush(host, asked.session, asked.note), (asked.note = undefined);
      const its = states.get(host)?.state.sessions.find(x => x.id === asked.session);
      const own = asked.line && lineMap.get(keyOf(host, asked.session))?.find((l) => l.key === asked.line && l.who === "you");
      if (own) own.out = wentIn(r) ? "sent" : "not";
      if (asked.verb !== "open") push(host, asked.session, { who: "note", text: deliveryWords(r, its?.state, its?.kind), at: reply.at, delivery: r.delivery === "unknown" ? "unknown" : !r.ok ? "failed" : r.delivery || "accepted", ...(asked.line ? { of: asked.line } : {}) }, reply.id);
      else if (!r.ok && asked.line === "page") push(host, asked.session, { who: "note", text: `Earlier entries can't be shown just now${r.why ? `: ${r.why}` : "."}`, at: reply.at }, reply.id);
      else if (!r.ok) {
        // A host that doesn't send a session's record (older than nswp-agents' phase 2): said once, not asked again.
        menuLists.get(host)?.recent.delete(asked.session);
        openRefused.add(keyOf(host, asked.session));
        push(host, asked.session, { who: "note", text: `Its own words can't be shown here: ${r.why || "its computer doesn't send them"}. What you send, and how it went, show here.`, at: reply.at }, reply.id);
      }
    } else if (reply.verb === "messages") {
      const m = readMessages(reply.content);
      if (!m) return;
      const k = keyOf(host, m.session);
      const found=recovered.get(k);
      if (found && m.state && m.before===undefined) found.chat.state=m.state;
      // The session's own record: what was sent in (the visitor's words among it), its replies and their steps, in
      // its host's order, which is the record's (never sorted here: the two clocks may differ).
      const at = m.at || reply.at;
      const lines: AgentLine[] = [];
      if (m.why) lines.push({ key: `${k}-why`, who: "note", text: `Its record can't be shown: ${m.why}`, at });
      let asks: AgentAsks | null = null;
      const place = m.before || m.older || at;
      m.turns.forEach((t, i) => {
        const when = t.at ? { at:t.at } : { at, undated:true };
        const id = `${k}-${place}-${i}`;
        if (t.by && t.words) lines.push({ key: `${id}-by`, who: "note", starter: true, text: starterWords(t.by), ...when });
        // They ran before the turn's last words: above the reply, so it is never pushed away by them.
        const steps = t.steps.filter((x) => !x.startsWith(SUBAGENT)).map(stepWords);
        if (steps.length) {
          const worked = { steps, ...(t.steps.length >= STEPS_SENT ? { more: true } : {}),
            ...(t.pictures ? { pictures: t.pictures } : {}), ...(t.morePictures ? { morePictures: t.morePictures } : {}) };
          lines.push({ key: `${id}-steps`, who: "note", ...worked, text: stepsText(worked), ...when });
        }
        if (t.words) lines.push({ key: id, who: t.who, ...(t.via ? {via:t.via} : {}), ...(t.replyMs ? { replyMs: t.replyMs } : {}), text: cutNote(t.words, t.cut), ...(t.rest ? { rest: { ...t.rest, left: t.cut } } : {}), ...when, ...(t.command ? { command: true } : {}), ...(t.who === "user" && t.pictures ? { pictures: t.pictures } : {}) });
        for (const [j, step] of t.steps.entries()) if (step.startsWith(SUBAGENT)) lines.push({ key: `${id}-s${j}`, who: "note", text: step, ...when });
        if (t.interrupted) lines.push({ key: `${id}-stopped`, who: "note", text: "Stopped here.", ...when });
        if (t.asks && i === m.turns.length - 1) asks = t.asks;
      });
      const was = record.get(k);
      if (m.before) {
        // A page before what is shown, asked for once: kept before it, where it joins what is shown.
        if (!was || m.before !== olderThan(was)) return;
        record.set(k, { ...was, pages: [{ from: m.older, lines }, ...was.pages] });
        filled(k, reply.answers, !!m.why, m.before);
        return changed();
      }
      const stamp = m.snapshotMs ?? reply.at * 1000;
      if ((messagesAt.get(k) ?? 0) > stamp) return;
      messagesAt.set(k, stamp);
      const pending: AgentLine[] = (m.pending ?? []).map(p => ({
        key: k + "-queue-" + p.id, at:p.at, who:"user", sent:p.steered ? "steered" : p.receipt ? "accepted" : "queued",
        text:cutNote(p.words, p.cut),
        ...(p.back && !p.cut ? {back:p.id} : {}), ...(p.waits ? {waitsFor:p.waits} : {}),
      }));
      if (m.queueIncomplete) pending.push({key:k+"-queue-more", who:"note", at,
        text:"Some queued messages couldn’t be shown. Check your computer before resending."});
      if (m.quiet) pending.push({key:k+"-quiet", who:"note", at, text:quietWords(m.quiet, states.get(host)?.state.host || hostBy(host)?.name || "")});
      // Once each, at the time it happened.
      for (const r of m.refused ?? []) push(host, m.session, { who: "note", text: REFUSED[r.why], at: r.at }, `refused-${r.at}-${r.why}`);
      const { model, models, suggestion, usage, steerTurn, showsPictures, fileDays } = m;
      const interaction = asked?.verb==="open" && asked.session===m.session && following?.key===k &&
        m.interaction && m.interaction.expires>sec() && m.interaction.expires<=sec()+420 ? m.interaction : undefined;
      const stopTurn=asked?.verb==="open" && asked.session===m.session && following?.key===k ? m.stopTurn : undefined;
      const last=stopping.get(k);
      if (last && stopTurn && last.turn!==stopTurn) stopping.delete(k);
      const resumeLimits=asked?.verb==="open" && asked.session===m.session && following?.key===k ? m.resumeLimits : undefined;
      const helper=asked?.verb==="open" && asked.session===m.session && following?.key===k ? m.helper : undefined;
      details.set(k, { helper, model, models, suggestion, usage, steerTurn, stopTurn, interaction, showsPictures, fileDays, resumeLimits });
      const a = asks as AgentAsks | null;
      // What it waits on the visitor for comes last, whatever came after it here: it is what is so now.
      const waiting: AgentLine | null = !a ? null : { key: `${k}-asks-${at}`, who: "note", text: a.kind === "plan" ? `It asks you to approve its plan: ${a.words}` : `It asks you: ${a.questions.map((q) => `${q.question}${q.options.length ? ` (${q.options.join(", ")})` : ""}`).join(" ")}`, at: m.turns.at(-1)?.at ?? 0 };
      // The newest page starts later as the thread goes on. What stood above it stays, where the two surely meet.
      let pages: Page[] = [];
      if (was && !m.why && m.older) pages = was.latestFrom === m.older ? was.pages :
        trimPages(joinPages(was.pages, { from: was.latestFrom, lines: was.latest }, lines) ?? [], was.asked ? 3000 : 600);
      const earlierNote: AgentLine[] = m.earlier && !m.older ? [{ key: `${k}-earlier`, who: "note", text: `${m.earlier} earlier ${m.earlier === 1 ? "entry" : "entries"} not shown.`, at: 0 }] : [];
      record.set(k, {
        pending, latest: [...earlierNote, ...lines],
        latestFrom: m.older,
        pages,
        asked: !!was?.asked,
        asks: a,
        waiting,
      });
      const watching = following;
      const refresh = watching?.key === k && !watching.waiting && !watching.retry;
      filled(k, reply.answers, !!m.why, 0);
      // A busy host can publish a window containing only tool steps. Backfill
      // this thread under the same four-page budget as its initial open.
      if (refresh && was && !pages.length && m.older > was.latestFrom && !m.why)
        fillPage(watching, false, 0);
      // Its state, as the record says it now, in its computer's list too: answered in the app, it needs nobody.
      const st = states.get(host);
      if (m.state && st) {
        const i = st.state.sessions.findIndex((x) => x.id === m.session);
        const s0 = st.state.sessions[i];
        if (s0 && s0.state !== m.state) {
          const sessions = st.state.sessions.slice();
          sessions[i] = { ...s0, state: m.state, can: m.state === "unknown" ? [] : s0.can };
          states.set(host, { ...st, state: { ...st.state, sessions } });
        }
        // An idle desktop queue can drain without a state transition. Only a fresh
        // directory from the computer can restore Send after a queue or writer change.
        const drained = !!was?.pending.length && !pending.length && !m.why;
        const settled = s0 && s0.state !== m.state && (s0.state === "unknown" || s0.state === "working");
        if (following?.key === k && s0 && (!s0.can.includes("send") || s0.where === "runner") && (drained || settled) &&
            (m.state === "idle" || m.state === "stopped")) void list(host);
      }
    }
    changed();
  };
  const openRefused = new Set<string>();

  // ---- Relays ----
  interface Conn {
    url: string;
    ws: AgentsSocket | null;
    open: boolean;
    /** It asked for a sign-in, and the signer wouldn't: what it says. */
    refused: string;
    tries: number;
    /** It asked them to sign in, and that isn't settled yet: nothing is sent before. */
    authing: boolean;
    /** Signed in on this socket (its OK came back true). */
    authed: boolean;
    waiting: Map<string, (ok: boolean, why: string) => void>;
    timer: ReturnType<typeof setTimeout> | null;
    /** When this socket was made, or last brought anything. */
    heardAt: number;
    /** Being asked whether it still answers. */
    asked: boolean;
  }
  const conns = new Map<string, Conn>();
  /** Sent where the socket is open; false where it isn't (closing, or gone). */
  const put = (ws: AgentsSocket | null, m: unknown[]): boolean => {
    if (!ws || ws.readyState !== 1) return false;
    try {
      ws.send(JSON.stringify(m));
      return true;
    } catch {
      return false;
    }
  };
  const keptRelays = (h: AgentHost): string[] => (h.relays.length ? h.relays : o.relays()).slice(0, 8);
  // ---- A computer that moves to other relays (nswp-agents D390) ----
  // It says where to (`moveTo`, in its answer to `status`), and is on both meanwhile. So is this page, until each new
  // relay has taken a command and brought an answer to one. Only then are the new ones kept, and the old ones left.
  // The same way the page takes over a computer's full list from any answer to `status`, so an entry made with one relay
  // of several doesn't hang on that one (23 December 2026: that one was switched off, and the laptop was out of reach).
  type Move = { to: string[]; sent: Set<string>; came: Set<string>; done: boolean };
  const moves = new Map<string, Move>();
  /** While one moves: the relays each wrap came by, and whose answer it was. */
  const cameBy = new Map<string, { urls: Set<string>; from: string }>();
  const relaysOf = (h: AgentHost): string[] => {
    const kept = keptRelays(h), move = moves.get(h.pubkey);
    return [...new Set([...(move?.to ?? []), ...kept, ...(lost.get(h.pubkey)?.also ?? [])])];
  };
  /** A computer that its kept relays don't reach: where else it is looked for, and which of those it answered by. */
  const lost = new Map<string, { kept: string; also: string[]; came: Set<string>; askedAt: number }>();
  /** Since when none of a computer's kept relays has been open. */
  const shutSince = new Map<string, number>();
  const found = (host: string): void => {
    if (lost.delete(host)) sync(), changed();
  };
  /** Looked for by the relays their other computers use, this page's own and those of their inbox list. What a computer
   *  answers there names its relays, and is kept as a move is. */
  const seek = (h: AgentHost): void => {
    const kept = keptRelays(h), l = { kept: kept.join(), also: [] as string[], came: new Set<string>(), askedAt: now() };
    const add = (urls: string[]): void => {
      if (lost.get(h.pubkey) !== l) return;
      const also = cleanHostRelays([...l.also, ...urls].filter((u) => !kept.includes(u.replace(/\/$/, ""))));
      if (also.length === l.also.length) return;
      l.also = also;
      sync();
      void list(h.pubkey);
    };
    lost.set(h.pubkey, l);
    add([...o.relays(), ...o.hosts().filter((x) => x.pubkey !== h.pubkey).flatMap(keptRelays)]);
    const me = o.me();
    if (me) void o.inboxRelays?.(me).then(add, () => {});
    o.lookAgain?.();
  };
  /** Each computer in turn, while they look: is it still reached the way it was? */
  const reached = (h: AgentHost): void => {
    const kept = keptRelays(h), l = lost.get(h.pubkey);
    // Another device had its new relays, and their account brought them here.
    if (l && l.kept !== kept.join()) return found(h.pubkey), void list(h.pubkey);
    if (kept.some((u) => conns.get(u)?.open && !conns.get(u)?.refused)) {
      // Its own way is open again: asked now, not at the next round.
      if (shutSince.delete(h.pubkey) && l) void list(h.pubkey);
    } else if (!shutSince.has(h.pubkey)) shutSince.set(h.pubkey, now());
    if (l) {
      if (now() - l.askedAt >= LOOK_AGAIN_MS) (l.askedAt = now()), o.lookAgain?.();
    } else if (isSilent(h.pubkey) || now() - (shutSince.get(h.pubkey) ?? Infinity) >= SILENT_MS) seek(h);
  };
  const hearMove = (h: AgentHost, given: unknown): void => {
    const kept = keptRelays(h), to = cleanHostRelays(given);
    if (!to.length || new Set([...to, ...kept]).size > 8 || (to.length === kept.length && to.every((u) => kept.includes(u)))) return void moves.delete(h.pubkey);
    const was = moves.get(h.pubkey);
    if (was && was.to.join() === to.join()) return;
    moves.set(h.pubkey, { to, sent: new Set(), came: new Set(), done: false });
    sync();
    // It was only just found again: proved at once, so that this device keeps the way.
    if (lost.has(h.pubkey)) void list(h.pubkey);
  };
  const proveMove = (host: string, what: "sent" | "came", urls: Iterable<string>): void => {
    const move = moves.get(host), h = move && hostBy(host);
    if (!move || !h || move.done) return;
    for (const u of urls) if (move.to.includes(u)) move[what].add(u);
    const kept = keptRelays(h), works = (u: string) => move.sent.has(u) && move.came.has(u);
    if (!move.to.some(works) || !move.to.every((u) => kept.includes(u) || works(u))) return;
    move.done = true;
    // Where it can't be kept (a private window), this page stays on both.
    if (o.moved?.(host, move.to)) moves.delete(host), lost.delete(host), sync();
  };
  const noteCame = (id: string, url: string, from = ""): void => {
    if (!moves.size && !lost.size) return;
    const c = cameBy.get(id) ?? { urls: new Set<string>(), from: "" };
    c.urls.add(url);
    c.from ||= from;
    cameBy.set(id, c);
    if (cameBy.size > 200) cameBy.delete(cameBy.keys().next().value!);
    if (!c.from) return;
    const l = lost.get(c.from), h = l && hostBy(c.from);
    if (l && h) {
      for (const u of c.urls) l.came.add(u);
      if (keptRelays(h).some((u) => c.urls.has(u))) found(c.from);
    }
    proveMove(c.from, "came", c.urls);
  };
  // NIP-59 creation times are randomized. Old snapshots cannot establish current state.
  // Bound the historical replay on both the initial and authenticated subscriptions.
  // Live replies to list/open still arrive without limits on the subscription.
  const replayLimit = 8;
  const inbox = (me: string) => ({ kinds: [WRAP_KIND], "#p": [me], since: sec() - WRAPS_BACK_S, limit: replayLimit });
  const sub = `agents-${newNonce(o.random).slice(0, 8)}`;
  let running = false;
  let account: string | null = null;
  const connect = (c: Conn): void => {
    const me = o.me();
    if (!running || !me) return;
    let ws: AgentsSocket;
    try {
      ws = socketOf(c.url);
    } catch {
      c.refused = "can't be reached";
      return changed();
    }
    c.ws = ws;
    c.heardAt = now();
    const current = () => running && c.ws === ws && conns.get(c.url) === c && me === o.me() && (o.ready?.() ?? true);
    // Some relays ignore the historical limit. Opening the entire replay can use
    // a minute of vault reads before the first live list or steering reply. Keep
    // only a bounded tail in arrival order until this subscription's EOSE.
    let replay: NostrEvent[] | null = null;
    let quiet: ReturnType<typeof setTimeout> | undefined;
    let deadline: ReturnType<typeof setTimeout> | undefined;
    const resetReplay = () => {
      clearTimeout(quiet);
      clearTimeout(deadline);
      replay = null;
    };
    const endReplay = () => {
      const batch = replay;
      resetReplay();
      if (batch && current()) for (const wrap of batch) void onWrap(wrap, c.url);
    };
    const subscribe = () => {
      if (!current()) return;
      resetReplay();
      replay = [];
      // Even a continuous stream from a relay without EOSE must become live.
      deadline = setTimeout(endReplay, 2500);
      put(ws, ["REQ", sub, inbox(me)]);
    };
    ws.onopen = () => {
      if (c.ws !== ws) return;
      c.heardAt = now();
      c.open = true;
      c.tries = 0;
      subscribe();
      changed();
    };
    ws.onmessage = (e) => {
      if (c.ws === ws) c.heardAt = now();
      if (!current()) return;
      let m: unknown[];
      try {
        m = JSON.parse(String(e.data)) as unknown[];
      } catch {
        return;
      }
      if (!Array.isArray(m)) return;
      if (m[0] === "EVENT" && m[1] === sub && m[2] && typeof m[2] === "object") {
        const wrap = m[2] as NostrEvent;
        if (!replay) return void onWrap(wrap, c.url);
        if (replay.length === replayLimit) replay.shift();
        replay.push(wrap);
        // A legacy relay may omit EOSE. Release after a pause in its initial burst.
        clearTimeout(quiet);
        quiet = setTimeout(endReplay, 250);
      } else if (m[0] === "EOSE" && m[1] === sub) endReplay();
      else if (m[0] === "OK" && typeof m[1] === "string") {
        const w = c.waiting.get(m[1]);
        if (w) c.waiting.delete(m[1]), w(m[2] === true, String(m[3] ?? ""));
      } else if (m[0] === "AUTH" && typeof m[1] === "string") {
        c.authing = true;
        void signIn(c, m[1], subscribe).then((sent) => {
          if (!sent) c.authing = false;
        });
      }
      else if (m[0] === "CLOSED" && m[1] === sub && /^auth-required/.test(String(m[2] ?? ""))) {
        // Asked again once signed in, where a sign-in is under way. Where none is (a relay that hasn't asked, or one
        // the signer couldn't answer), it says so, and Ask your computers again tries afresh: never silent.
        // A relay may ask (AUTH) just after it says so: given a moment to.
        const ws0 = c.ws;
        setTimeout(() => {
          if (c.ws !== ws0 || c.authing || c.authed || c.refused || !c.ws) return;
          c.refused = "This relay wants you signed in to it, and hasn't said how yet. Ask your computers again.";
          changed();
        }, 2500);
      }
    };
    ws.onclose = () => {
      resetReplay();
      // One already given up says so late, if at all: another stands in its place.
      if (c.ws !== ws) return;
      c.open = false;
      c.authing = false;
      c.authed = false;
      c.ws = null;
      for (const w of c.waiting.values()) w(false, WENT);
      c.waiting.clear();
      // Gone from the list (a computer forgotten), or Agents stopped: not tried again.
      if (!running || conns.get(c.url) !== c) return;
      c.tries++;
      c.timer = setTimeout(() => connect(c), Math.min(60_000, 1000 * 2 ** Math.min(c.tries, 6)));
      changed();
    };
    ws.onerror = () => {};
  };
  /** Its socket is dead, though it doesn't say so: another at once. What was on its way goes again (`WENT`). */
  const giveUp = (c: Conn, ws: AgentsSocket): void => {
    if (c.ws !== ws) return;
    c.tries = 0;
    ws.onclose?.();
    try {
      ws.close();
    } catch { /* It is gone already. */ }
    if (!c.timer || !running || conns.get(c.url) !== c) return;
    clearTimeout(c.timer);
    c.timer = null;
    connect(c);
  };
  /** Back after a sleep, or another network: each connection that has been quiet is asked for nothing. Any word from it
   *  will do; one that says none is given up. */
  const stillThere = (): void => {
    for (const c of conns.values()) {
      const ws = c.ws, was = c.heardAt;
      if (!ws || c.asked || now() - was < RESUME_MS) continue;
      const probe = sub + "-there";
      c.asked = true;
      put(ws, ["REQ", probe, { ids: ["0".repeat(64)], limit: 1 }]);
      setTimeout(() => {
        c.asked = false;
        if (c.ws !== ws) return;
        if (c.heardAt === was) giveUp(c, ws);
        else put(ws, ["CLOSE", probe]);
      }, ALIVE_MS);
    }
  };
  /** True once a sign-in is sent: its OK says how it went. */
  const signIn = async (c: Conn, challenge: string, subscribe: () => void): Promise<boolean> => {
    const me = o.me();
    const vault = me ? await o.vault(me) : null;
    if (!me || !c.ws) return false;
    if (!vault) {
      // Their sign-in address isn't signed in here as them yet (it may be asking them to allow BitPortal again).
      c.refused = "This relay wants you signed in. Your sign-in address hasn't done that here yet; once it has, ask your computers again.";
      changed();
      return false;
    }
    let auth: NostrEvent;
    try {
      auth = vault.relayAuth
        ? await vault.relayAuth(c.url, challenge.slice(0, 256))
        : await vault.sign({ kind: 22242, created_at: sec(), tags: [["relay", c.url], ["challenge", challenge.slice(0, 256)]], content: "" });
    } catch {
      c.refused = "This relay wants you signed in to it, and your sign-in address won't sign that yet.";
      changed();
      return false;
    }
    if (auth.pubkey !== me || auth.kind !== 22242 || !c.ws) return false;
    c.waiting.set(auth.id, (ok, why) => {
      c.authing = false;
      if (!ok) c.refused = `This relay wouldn't let you in${why ? `: ${why}` : ""}.`;
      else {
        c.refused = "";
        c.authed = true;
        subscribe();
      }
      changed();
    });
    return put(c.ws, ["AUTH", auth]);
  };
  const sync = (resume = false): void => {
    const active = running && o.me() && (o.ready?.() ?? true);
    for (const [key, menu] of menuLists) {
      const host = hostBy(key);
      if (!active || host?.owner !== account || host.addedAt !== menu.addedAt) {
        menuLists.delete(key);
        listedAt.delete(key);
      }
    }
    const want = new Set<string>();
    if (active) {
      const hosts = [...o.hosts(), ...asking.values()];
      for (const h of hosts) for (const r of relaysOf(h)) want.add(r);
      // A new device has no host addresses yet. Listen for offers only while Agents is in use.
      if (!hosts.length && now() - lookedAt <= LOOKING_MS)
        for (const r of o.relays().slice(0, 8)) want.add(r);
    }
    for (const [url, c] of conns) {
      if (want.has(url)) continue;
      conns.delete(url);
      if (c.timer) clearTimeout(c.timer);
      c.ws?.close();
    }
    for (const url of want) {
      const existing = conns.get(url);
      if (existing) {
        // A phone returning online can otherwise spend a minute in backoff,
        // longer than the wait for a relay to accept the catch-up commands.
        if (resume && !existing.ws && existing.timer) {
          clearTimeout(existing.timer);
          existing.timer = null;
          connect(existing);
        }
        continue;
      }
      const c: Conn = { url, ws: null, open: false, refused: "", tries: 0, authing: false, authed: false, waiting: new Map(), timer: null, heardAt: now(), asked: false };
      conns.set(url, c);
      connect(c);
    }
  };
  /** Which relays took it; and where none did, whether one may have it all the same: it went, and the answer never came. */
  const publish = async (urls: string[], wrap: NostrEvent): Promise<{ took: string[]; unsure: boolean }> => {
    let taken = false, unsure = false;
    const took = await Promise.all(
      urls.map(
        (url) =>
          new Promise<boolean>((settle) => {
            const c = conns.get(url);
            if (!c?.ws || !c.open) return settle(false);
            let out = false, over = false;
            const done = (ok: boolean): void => {
              over = true;
              taken ||= ok;
              unsure ||= out;
              settle(ok);
            };
            const ws = c.ws, was = c.heardAt;
            const t = setTimeout(() => {
              c.waiting.delete(wrap.id);
              done(false);
              // Not a word from it in all that time, about this or anything else.
              if (c.heardAt === was) giveUp(c, ws);
            }, 15_000);
            let again = true;
            const heard = (ok: boolean, why: string): void => {
              if (over) return;
              // The relay went before it said. The same event goes there again once it is back: a relay that had it keeps one.
              if (!ok && why === WENT) {
                again = true;
                void (async () => {
                  while (!over && !taken && conns.get(url) === c && !(c.ws && c.open && !c.authing)) await new Promise((r) => setTimeout(r, 100));
                  if (over) return;
                  if (taken || !c.ws || conns.get(url) !== c) return clearTimeout(t), done(false);
                  c.waiting.set(wrap.id, heard);
                  if (!put(c.ws, ["EVENT", wrap])) (clearTimeout(t), c.waiting.delete(wrap.id), done(false));
                })();
                return;
              }
              out = false;
              // Sent before the relay asked them to sign in: sent once more, once they have.
              if (!ok && again && /^auth-required/.test(why)) {
                again = false;
                void (async () => {
                  const end = now() + 8000;
                  // Until it has signed in there: a relay may ask (AUTH) only after turning this away.
                  while (now() < end && !c.authed && !c.refused && c.ws) await new Promise((r) => setTimeout(r, 100));
                  if (!c.authed || !c.ws) return (clearTimeout(t), c.waiting.delete(wrap.id), done(false));
                  c.waiting.set(wrap.id, heard);
                  if (!put(c.ws, ["EVENT", wrap])) (clearTimeout(t), c.waiting.delete(wrap.id), done(false));
                })();
                return;
              }
              clearTimeout(t);
              done(ok);
            };
            c.waiting.set(wrap.id, heard);
            out = true;
            if (!put(c.ws, ["EVENT", wrap])) (out = false), clearTimeout(t), c.waiting.delete(wrap.id), done(false);
          }),
      ),
    );
    return { took: urls.filter((_, i) => took[i]), unsure: !taken && unsure };
  };
  const waitOpen = async (urls: string[], ms = 5000): Promise<void> => {
    const end = now() + ms;
    while (now() < end && !urls.some((u) => conns.get(u)?.open && !conns.get(u)?.authing)) await new Promise((r) => setTimeout(r, 100));
  };

  // ---- Commands ----
  /** A message as it was made: its own id, and the wrap it goes in. */
  interface Made { id: string; wrap: NostrEvent; at: number }
  const command = async (host: AgentHost, verb: AgentVerb, content: Record<string, unknown>, session: string | null, line?: string, onId?: (id: string) => void, stillPending?:()=>boolean, kept?: Made, lastsS = 300): Promise<{ ok: boolean; said: string; unsure?: Made }> => {
    const me = o.me();
    if (!me || me !== host.owner) return { ok: false, said: "Sign in first." };
    // A signer can complete after sign-out and a return to the same account.
    const started = generation;
    const current = () => started === generation && (stillPending?.() ?? true) && me === o.me() && running && (o.ready?.() ?? true) &&
      (verb === "pair" || hostBy(host.pubkey)?.addedAt === host.addedAt);
    const cancelled = { ok: false, said: "Account or computer changed. Nothing sent." };
    const vault = await o.vault(me);
    if (!current()) return cancelled;
    if (!vault) return { ok: false, said: "Your sign-in address hasn't let BitPortal send private messages to your computers yet." };
    const urls = relaysOf(host);
    if (kept) {
      await waitOpen(urls);
      if (!current()) return cancelled;
      return outcome(host, kept, await publish(urls, kept.wrap));
    }
    const made = now();
    const rumor = buildCommand({ from: me, to: host.pubkey, verb, content, now: sec(), nonce: newNonce(o.random) });
    if (!rumor) return { ok: false, said: "That couldn't be written." };
    let wrap: NostrEvent | null;
    try {
      const seal = await vault.sign(sealTemplate(await vault.sealTo(host.pubkey, JSON.stringify(rumor)), sec()));
      if (seal.pubkey !== me) return { ok: false, said: "Your sign-in address signed it as someone else." };
      // Host commands become invalid after two minutes. Ask relays to discard
      // even the encrypted envelope shortly afterwards. No session data in tags:
      // only the NIP-32 label BitRelay files agent traffic under, and whether
      // it carries words (message) or not (status), as nswp-agents D345 says.
      const once = crypto.getRandomValues(new Uint8Array(32));
      try {
        const envelope = wrapSeal(seal, host.pubkey, { now: sec(), secretKey: once });
        wrap = envelope && finalizeEvent({ kind: envelope.kind, created_at: envelope.created_at, content: envelope.content,
          tags: [...envelope.tags, ["expiration", String(sec() + lastsS)], ["L", AGENTS_LABEL], ["l", wrapCategory(verb), AGENTS_LABEL]] }, once);
      } finally { once.fill(0); }
    } catch {
      return { ok: false, said: "Your sign-in address wouldn't send it." };
    }
    if (!wrap) return { ok: false, said: "That couldn't be sent privately." };
    if (!current()) return cancelled;
    sent.set(rumor.id, { host: host.pubkey, session, verb, at: now(), ...(line ? { line } : {}) });
    onId?.(rumor.id);
    await waitOpen(urls);
    if (!current()) return cancelled;
    // Commit the opaque request ID before the first socket write. The command
    // itself and its plaintext are never stored or retried on a later visit.
    if (session && (verb === "send" || verb === "steer")) interrupted.remember(host,session,verb,rumor.id);
    return outcome(host, { id: rumor.id, wrap, at: made }, await publish(urls, wrap));
  };
  const outcome = (host: AgentHost, made: Made, r: { took: string[]; unsure: boolean }): { ok: boolean; said: string; unsure?: Made } => {
    proveMove(host.pubkey, "sent", r.took);
    if (r.took.length) return { ok: true, said: "" };
    return r.unsure ? { ok: false, said: "The connection went while it was being sent, so it may have arrived.", unsure: made }
      : { ok: false, said: `None of ${host.name}'s relays took it. Is one of them reachable from here?` };
  };
  /** Messages that may have arrived, by what they say and where: pressed again, the same one goes, or none if it did. */
  const maybe = new Map<string, Made & { line: string; note: string; arrived: boolean; last: string | null }>();
  /** The agent's newest words in a thread, to see that they changed; null where the thread isn't known here. */
  const lastWords = (host: string, session: string): string | null => {
    const r = record.get(keyOf(host, session));
    const l = r?.latest.filter((x) => x.who === "agent").at(-1);
    return r ? `${l?.at ?? ""} ${l?.text ?? ""}` : null;
  };
  const ask = async (host: AgentHost, verb: AskVerb | "answer" | "stop" | "seen" | "helper" | "open", content: Record<string, unknown>, ms = 10_000, current?:()=>boolean, ticket?:(id:string)=>void): Promise<HostAnswer> => {
    // What a key that isn't theirs yet says is opened only while they look: they are, now.
    lookedAt = now();
    const theirs = hostKeys().has(host.pubkey);
    if (!theirs) asking.set(host.pubkey, host), sync();
    let id = "";
    let got: ((c: Record<string, unknown> | null) => void) | null = null;
    const answer = new Promise<Record<string, unknown> | null>((done) => (got = done));
    try {
      const r = await command(host, verb, content, null, undefined, (rid) => {
        ticket?.(rid);
        id = rid;
        awaited.set(rid, (c) => got!(c));
      }, current);
      if (!r.ok) return { answered: false, ok: false, why: r.said, content: {} };
      const t = setTimeout(() => got!(null), ms);
      const c = await answer;
      clearTimeout(t);
      if (!c) return { answered: false, ok: false, why: "", content: {} };
      const res = readResult(c);
      return { answered: true, ok: res.ok, why: res.why, content: c };
    } finally {
      awaited.delete(id);
      if (!theirs) asking.delete(host.pubkey), sync();
    }
  };
  const rests = restOf({ changed, ask: async (host, session, rest) => {
    const h = hostBy(host);
    return h ? ask(h, "open", { session, rest }, 20_000, () => hostBy(host)?.addedAt === h.addedAt) : { answered: false, ok: false, why: "That computer isn't one of yours here any more.", content: {} };
  } });
  /** Ask a computer's host what it is, once a page: a host older than `status` answers its list and not this. */
  const askStatus = (h: AgentHost, again = false): void => {
    if ((statusOf.has(h.pubkey) && !unsaid.has(h.pubkey) && !again) || awaitingStatus.has(h.pubkey)) return;
    awaitingStatus.add(h.pubkey);
    void ask(h, "status", {}).then((r) => {
      awaitingStatus.delete(h.pubkey);
      // Never asked, or its list isn't answered either: it is away, which says nothing of its age. Asked again with its
      // next list, and so is one that answered its list and not this: an answer can be lost.
      if (r.answered) unsaid.delete(h.pubkey);
      else {
        unsaid.add(h.pubkey);
        if (statusOf.get(h.pubkey) || r.why || waiting.has(h.pubkey)) return changed();
      }
      statusOf.set(h.pubkey, r.answered && r.ok ? { compute:typeof r.content.protocol === "number" && r.content.protocol >= 4, codexUsage:r.content.codexUsage === 1, switches:r.content.switches === 1, readers:r.content.readers===1, board:r.content.board === 1, dictation:r.content.dictation === 1, temporaryFiles: r.content.temporaryFiles === 1, files: r.content.files, version: typeof r.content.version === "string" ? r.content.version.slice(0, 40) : "", backlog: readBacklogPart(r.content.backlog) } : false);
      const mine = hostBy(h.pubkey);
      if (r.answered && r.ok && running && mine) hearMove(mine, r.content.moveTo ?? r.content.relays);
      if (running && hostBy(h.pubkey)) void askCompute(h);
      changed();
    });
  };
  const awaitingStatus = new Set<string>();
  const entryFns = new Set<(content: Record<string, unknown>) => void>();
  /** Those whose last `status` brought no answer. */
  const unsaid = new Set<string>();

  // ---- What each computer has, its named jobs, and runs (nswp-agents D346) ----
  const compute = new Map<string, { resources: Resources | null; heardAt: number; jobs: JobInfo[] | null; old: boolean }>();
  const awaitingCompute = new Set<string>();
  const runsOf = new Map<string, Map<string, RunView>>();
  /** Ask a computer what it has and its jobs: with the list, at most once every RELIST_MS, or now when `force`. */
  const askCompute = async (h: AgentHost, force = false): Promise<void> => {
    const status = statusOf.get(h.pubkey);
    if (!status || !status.compute) return;
    const was = compute.get(h.pubkey);
    if (awaitingCompute.has(h.pubkey) || (was?.old && !force) || (!force && was && now() - was.heardAt < RELIST_MS)) return;
    awaitingCompute.add(h.pubkey);
    try {
      const [r, j] = await Promise.all([ask(h, "resources", {}), ask(h, "jobs", {})]);
      const resources = r.answered && r.ok ? readResources(r.content) : null;
      const jobs = j.answered && j.ok ? readJobs(j.content) : null;
      // An older host answers "unknown verb": it has neither, and isn't asked again on this page unless pressed.
      const old = r.answered && !r.ok && /unknown verb|not built/.test(r.why);
      compute.set(h.pubkey, { resources: resources ?? was?.resources ?? null, heardAt: resources ? now() : (was?.heardAt ?? 0), jobs: jobs ?? was?.jobs ?? null, old });
    } finally {
      awaitingCompute.delete(h.pubkey);
      changed();
    }
  };
  const keepRun = (host: string, v: RunView): void => {
    const m = runsOf.get(host) ?? new Map<string, RunView>();
    m.delete(v.run);
    m.set(v.run, v);
    while (m.size > 20) m.delete(m.keys().next().value!);
    runsOf.set(host, m);
  };
  const hostBy = (pubkey: string) => o.hosts().find((h) => h.pubkey === pubkey) ?? null;
  /** Why it can't be reached at all, or "". A relay it is only looked for on counts once it has answered there. */
  const troubleOf = (host: AgentHost): string => {
    const l = lost.get(host.pubkey);
    const cs = relaysOf(host).filter((u) => !l?.also.includes(u) || l.came.has(u) || moves.get(host.pubkey)?.to.includes(u)).map((u) => conns.get(u));
    return !cs.length ? "No relay to reach it on." : cs.some((c) => c?.open && !c.refused) ? "" : (cs.find((c) => c?.refused)?.refused ?? (cs.some((c) => c?.open) ? "" : "Its relays can't be reached just now. They are tried again."));
  };
  const listedAt = new Map<string, number>();
  const list = async (only?: string): Promise<void> => {
    const hosts = o.hosts().filter((h) => !only || h.pubkey === only);
    // A relay that wouldn't let them in is asked again: what their signer will sign may have changed since.
    for (const h of hosts)
      for (const url of relaysOf(h)) {
        const c = conns.get(url);
        if (!c?.refused || !c.ws) continue;
        c.refused = "";
        c.tries = 0;
        c.ws.close();
      }
    await Promise.all(
      hosts.map(async (h) => {
        listedAt.set(h.pubkey, now());
        if (!firstAsked.has(h.pubkey)) firstAsked.set(h.pubkey, now()), setTimeout(changed, SILENT_MS + 200);
        const watch = { request: "", addedAt: h.addedAt, until: 0, recent: new Set<string>() };
        menuLists.set(h.pubkey, watch);
        const r = await command(h, "list", { watch: WATCH_S }, null, undefined, id => { watch.request = id; asksIt(h.pubkey); });
        // No relay took it: it was never asked.
        if (!r.ok && !waiting.get(h.pubkey)?.second) waiting.delete(h.pubkey);
        if (menuLists.get(h.pubkey) !== watch) return;
        askStatus(h);
        void askCompute(h);
      }),
    );
  };
  /**
   * Before their words go: "" when its computer is there, else why nothing was sent. One that was there minutes ago
   * isn't asked. Otherwise it is asked for its list, which every host answers, so a slow computer still gets them.
   */
  const notThere = async (h: AgentHost): Promise<string> => {
    const there = () => !waiting.has(h.pubkey) && now() - (answeredAt.get(h.pubkey) ?? 0) < 2 * RELIST_MS;
    if (there()) return "";
    const started = generation;
    await list(h.pubkey);
    const end = now() + SILENT_MS;
    while (now() < end && waiting.has(h.pubkey) && started === generation) await new Promise((r) => setTimeout(r, 100));
    // Not asked at all (their signer, or no relay): the send itself says why.
    if (!waiting.has(h.pubkey) || started !== generation) return "";
    const seen = lastAnswer(h.pubkey);
    return `Nothing was sent: ${states.get(h.pubkey)?.state.host || h.name} isn't answering. ${seen ? `It last answered ${ago(seen, sec())}.` : "It hasn't answered here yet."}`;
  };
  /**
   * A saved Codex chat's limits as its computer says them now, without opening it here, or why nothing may go to it. The
   * page only repeats them: its computer reads them again as the message comes, and refuses it where they differ. A chat
   * that is at work, on the comment before this one say, is waited for a little: they are known once it has finished.
   */
  const limitsOf = async (h: AgentHost, session: string): Promise<{ limits: ResumeLimits } | { said: string }> => {
    let ticket = "", timer: ReturnType<typeof setTimeout> | undefined, works = false, finish!: (limits?: ResumeLimits) => void;
    const answer = new Promise<ResumeLimits | undefined>((done) => { finish = done; });
    const wait = (ms: number) => { clearTimeout(timer); timer = setTimeout(() => finish(), ms); };
    const hear = (said: Record<string, unknown>) => {
      if (said.limits) return finish(said.limits as ResumeLimits);
      if (said.working === undefined) return finish();
      if (said.working && !works) wait(WORKS_MS);
      works = !!said.working;
    };
    try {
      // For as long as an open chat is followed: a shorter one would end what another page of theirs follows.
      const r = await command(h, "open", { session, for: OPEN_S }, session, "limits-lookup", (id) => { ticket = id; streaming.add(id); awaited.set(id, hear); });
      if (!r.ok) return { said: r.said };
      if (!works) wait(LIMITS_MS);
      const limits = await answer;
      return limits ? { limits } : { said: works ? "Codex is still at work in this chat. Send it again when it has finished." : "Its computer didn’t say what Codex may do in this chat. Try again, or open the chat in BitAgents and send it there." };
    } finally { clearTimeout(timer); streaming.delete(ticket); awaited.delete(ticket); }
  };
  const open = async (host: string, session: string) => {
    const h = hostBy(host);
    if (!h) return;
    lookedAt = now();
    if (running && h.owner === o.me() && (o.ready?.() ?? true)) interrupted.open(h, session);
    // Its record, now and as it changes, for OPEN_S (agents-hosts.md §2, `open`); asked again while it is shown.
    const k = keyOf(host, session);
    const f: Follow = { key: k, host, session, at: now(), pages: 0, want: FIRST_MESSAGES, waiting: now()+15000, request: "", retry: false };
    following = f;
    changed();
    const result = await command(h, "open", { session, for: OPEN_S }, session, undefined, id => { f.request = id; });
    if (following === f && !result.ok) { f.waiting = 0; f.retry = true; changed(); }
  };
  const renew = (age: number) => {
    const f = following;
    if (!f || f.waiting > now() || now() - f.at < age || openRefused.has(f.key)) return;
    const h = hostBy(f.host);
    if (!h) return;
    // Recover a missed initial answer through the normal loading path. Otherwise
    // renew quietly, without touching the history cursor or fetching older pages.
    if (f.waiting || f.retry) return void open(f.host, f.session);
    f.at = now();
    void command(h, "open", { session: f.session, for: OPEN_S }, f.session);
  };
  let ticker: ReturnType<typeof setInterval> | null = null;

  return {
    notThere: async (host) => {
      const h = hostBy(host);
      return h ? notThere(h) : "That computer isn't one of yours here any more.";
    },
    copies: () => [...copies.values()].filter(c => c.expires > sec()).sort((a, b) => b.at - a.at),
    computers: () =>
      o.hosts().map((host) => {
        const st = states.get(host.pubkey);
        const trouble = troubleOf(host);
        const asked = firstAsked.get(host.pubkey) ?? 0;
        const status = statusOf.get(host.pubkey);
        return {
          // By the name it gives itself: an entry made without one says "A computer", and two of those look alike.
          host: st?.state.host ? { ...host, name: st.state.host } : host,
          state: st ? oneRowEach(st.state) : null,
          heardAt: st?.heardAt ?? 0,
          trouble,
          silent: !trouble && (isSilent(host.pubkey) || (!st && !!asked && now() - asked > SILENT_MS)),
          seenAt: lastAnswer(host.pubkey),
          outdated: !!st && status === false,
          version: status ? status.version : "",
          codexUsage: !!status && status.codexUsage,
          switches: !!status && status.switches,
          readers: !!status && status.readers,
          dictation: !!status && status.dictation,
          temporaryFiles: !!status && status.temporaryFiles,
          mostFiles: status && Number.isSafeInteger(status.files) ? Math.max(1, Number(status.files)) : 1,
          resources: compute.get(host.pubkey)?.resources ?? null,
          resourcesAt: compute.get(host.pubkey)?.heardAt ?? 0,
          jobs: compute.get(host.pubkey)?.jobs ?? null,
          noCompute: (status !== undefined && (!status || !status.compute)) || !!compute.get(host.pubkey)?.old,
          backlog: status ? (status.backlog ?? null) : null,
        };
      }),
    lines: (host, session) => {
      const k = keyOf(host, session);
      const r = record.get(k);
      const local = lineMap.get(k) ?? [];
      const recordLines = r ? [...r.pages.flatMap((p) => p.lines), ...r.latest] : [];
      // Steers can overtake queued messages. Match each record entry once, allowing a different order.
      // Look for the same words (or,
      // where the record cut them, the words it kept), no earlier than a few minutes before it was sent (the clocks
      // may differ), each record line taken once. Matched, it is shown once, on the record's line, marked as sent from
      // here; its delivery notes go, as the record says it now. Not yet matched, it stays as sent, after the record.
      const queued = r?.pending ?? [];
      const mirrored = new Set<string>();
      const matched = new Map<string, string>();
      const used = new Set<string>();
      for (const mine of local.filter((l) => l.who === "you")) {
        const tail = mine.text.split("\n").at(-1)!;
        const file = tail.startsWith('{"bitagentsFile":') ? tail : "";
        const same = (l:AgentLine) => {
          if (l.who !== "user" || l.command || l.at < mine.at - 300) return false;
          const kept = withoutNote(l.text);
          const received = file ? fileReceipt(l.text) : undefined;
          return file ? !!received && file.includes('"id":"' + received.id + '"') :
            l.text === mine.text || (kept !== l.text && mine.text.startsWith(kept));
        };
        let skip = mine.priorCount ?? 0;
        for (let i = 0; i < recordLines.length; i++) {
          const l = recordLines[i]!;
          if (!same(l) || (l.via && (l.via==="steered")!==!!mine.steering)) continue;
          if (mine.priorAt !== undefined && (l.at < mine.priorAt || (l.at === mine.priorAt && skip-- > 0))) continue;
          if (!used.has(l.key)) {
            matched.set(mine.key, l.key);
            used.add(l.key);
            break;
          }
        }
        if (!matched.has(mine.key)) {
          const copy = queued.find(l => !mirrored.has(l.key) && !mine.priorQueue?.includes(l.key) &&
            (l.sent==="steered")===!!mine.steering && same(l));
          if (copy) {
            mirrored.add(copy.key);
            matched.set(mine.key, copy.key);
          }
        }
      }
      const confirmed = new Map<string,"queued"|"steered">();
      for (const note of local) if (note.of && (note.delivery==="steered" || note.delivery==="queued"))
        confirmed.set(note.of,note.delivery);
      const here = new Map([...matched].map(([localKey,key])=>[key,confirmed.get(localKey)]));
      const mine = new Map([...matched].map(([localKey, key]) => [key, localKey]));
      const done = new Set(matched.keys());
      const shown = recordLines.map((l) => (here.has(l.key) ? { ...l, sent: "here" as const, mine: mine.get(l.key), via:l.via ?? here.get(l.key) } : l));
      // This page's own lines not in the record, by their time among what came after the record's newest; a send not
      // yet in the record, and its notes, last: it is newer than anything the record has.
      const rest = local.filter((l) => !done.has(l.key) && !(l.of && done.has(l.of))).map((l) => (l.who === "you" ? { ...l, sent: "waiting" as const } : l));
      for (const line of rest) if (line.who==="you") {
        line.via=confirmed.get(line.key);
        line.delivery=rest.filter(n=>n.who==="note" && n.of===line.key && n.delivery).at(-1)?.delivery;
      }
      const waitingSends = new Set(rest.filter((l) => l.who === "you").map((l) => l.key));
      const loose = rest.filter((l) => !waitingSends.has(l.key) && !(l.of && waitingSends.has(l.of)));
      const pending = rest.filter((l) => waitingSends.has(l.key) || (l.of && waitingSends.has(l.of)));
      const out: AgentLine[] = [];
      let j = 0;
      // Keep previous receipts at their original place in time so a long-lived
      // recovery warning never pushes every new reply out of the headset view.
      if (interrupted.hasNotes() && running && (o.ready?.() ?? true)) {
        const paired = hostBy(host);
        if (paired && paired.owner === o.me()) loose.push(...interrupted.notes(paired, session));
      }
      // A Claude desktop session reads its messages from an inbox (nswp-agents D351), so they never come into its record
      // as typed words, and a host before D361 keeps their receipts without saying they were read. Once its computer
      // has one, it stands where it was sent, with what came later after it, and a reply after it settles it.
      const listed = states.get(host)?.state.sessions.find((s) => s.id === session);
      const inbox = listed?.kind === "claude" && listed.where === "app";
      const placed: { at: number; lines: AgentLine[] }[] = loose.map((l) => ({ at: l.at, lines: [l] }));
      const start = r && olderThan(r) ? recordLines.find((l) => !l.undated)?.at ?? 0 : 0;
      const last: AgentLine[] = [];
      for (const waits of queued) {
        const l = mine.has(waits.key) ? { ...waits, mine: mine.get(waits.key) } : waits;
        if (!inbox || l.sent !== "accepted") last.push(l);
        // From before the oldest turn shown: it comes with that part of the record.
        else if (l.at >= start) placed.push({ at: l.at, lines: [{ ...l, sent: "delivered" }] });
      }
      // One whose turn has begun, and that isn't in the record yet, was written before what waits behind it.
      const behind = new Set(queued.map((q) => q.key)), begun = new Set<string>();
      for (const l of pending) {
        if (l.of && begun.has(l.of)) continue;
        if (l.who === "you" && (l.delivery === "started" || l.delivery === "completed")) {
          const next = last.findIndex((x) => behind.has(x.key) && !l.priorQueue?.includes(x.key));
          if (next >= 0) {
            last.splice(next, 0, l, ...pending.filter((n) => n.who === "note" && n.of === l.key));
            begun.add(l.key);
            continue;
          }
        }
        if (l.who !== "you") {
          if (!(inbox && confirmed.get(l.of ?? "") === "queued")) last.push(l);
          continue;
        }
        const notes = pending.filter((n) => n.who === "note" && n.of === l.key);
        const taken = inbox && l.via === "queued" ? notes.find((n) => n.delivery === "queued") : undefined;
        if (taken) placed.push({ at: taken.at, lines: [{ ...l, sent: "delivered", via: undefined }, ...notes] });
        else last.push(l);
      }
      placed.sort((x, y) => x.at - y.at);
      for (const l of shown) {
        while (!l.undated && j < placed.length && placed[j]!.at < l.at) out.push(...placed[j++]!.lines);
        out.push(l);
      }
      for (const p of placed.slice(j)) out.push(...p.lines);
      let replied = false;
      for (let i = out.length - 1; i >= 0; i--) {
        const l = out[i]!;
        if (l.who === "agent") replied = true;
        else if (l.sent === "delivered" && replied) out[i] = { ...l, replied };
      }
      out.push(...last);
      return foldSteps(r?.waiting ? [...out, r.waiting] : out).map((l) => rests.dress(host, session, l));
    },
    earlier: (host, session) => {
      const r = record.get(keyOf(host, session));
      return !!r && olderThan(r) > 0;
    },
    showEarlier: async (host, session) => {
      const h = hostBy(host);
      const r = record.get(keyOf(host, session));
      if (!h || !r || !olderThan(r)) return;
      r.asked = true;
      const f = following?.key === keyOf(host, session) ? following : null;
      if (!f) return void await command(h, "open", { session, before: olderThan(r) }, session, "page");
      // One page may hold a single message, between a computer's long tool results: on until there is something to read.
      f.pages = 0;
      f.want = conversationCount(f.key) + MORE_MESSAGES;
      f.retry = false;
      const asked = fillPage(f, false, 0);
      changed();
      await asked;
    },
    showRest: (host, session, line) => rests.show(host, session, line),
    asks: (host, session) => record.get(keyOf(host, session))?.asks ?? null,
    menuSession: (owner, host, session) => {
      const st = states.get(host);
      const linked = hostBy(host);
      const menu = menuLists.get(host);
      if (!running || owner !== account || owner !== o.me() || !(o.ready?.() ?? true) ||
          linked?.owner !== owner || !menu?.recent.has(session) || linked.addedAt !== menu.addedAt ||
          !st || sec() >= menu.until || Math.abs(sec() - st.at) > WATCH_S) return null;
      return st.state.sessions.find(s => s.id === session && !s.unavailable) ?? null;
    },
    session: (host, session) => {
      const listed=states.get(host)?.state.sessions.find(s=>s.id===session);
      if (listed) return listed;
      const found=recovered.get(keyOf(host,session));
      return found && found.paired===hostBy(host)?.addedAt ? found.chat : null;
    },
    async reader(host,session,view,op,pick) {
      const h=hostBy(host),epoch=generation,k=keyOf(host,session);
      const matches=()=>{
        const latest=details.get(k)?.helper, s=this.session(host,session);
        return !!h && h.owner===o.me() && generation===epoch && hostBy(host)?.addedAt===h.addedAt &&
          following?.key===k && !!latest && latest.id===view.id && latest.turn===view.turn &&
          latest.kind===view.kind && latest.question===view.question && latest.phase===view.phase &&
          !!s && s.kind===view.kind && (op!=="start" || !!pick && ["idle","stopped"].includes(s.state) &&
            choices(this.computers(),host,s,latest,now()).some(x=>sameChoice(x,pick)));
      };
      const stale="The helper request changed. Review it again.";
      if (!h || !matches()) return stale;
      const content:Record<string,unknown>={op,session,id:view.id};
      try {
        if (op==="start" && pick) {
          Object.assign(content,{lead:host,target:pick.target,folder:pick.folder,kind:view.kind,turn:view.turn,
            question:view.question,access:"read-only",limit:1});
          if (pick.target!==host) {
            // This inner seal can only be opened by the chosen reader computer.
            const vault=await o.vault(h.owner);
            const grant=buildCommand({from:h.owner,to:pick.target,verb:"reader-grant",content,now:sec(),nonce:newNonce(o.random)});
            if (!vault || !grant || !matches()) return stale;
            const signed=await vault.sign(sealTemplate(await vault.sealTo(pick.target,JSON.stringify(grant)),sec()));
            if (signed.pubkey!==h.owner || !matches()) return stale;
            const once=crypto.getRandomValues(new Uint8Array(32));
            try {
              const box=wrapSeal(signed,pick.target,{now:sec(),secretKey:once});
              if (!box) return stale;
              content.grant=finalizeEvent({kind:box.kind,created_at:box.created_at,tags:box.tags,content:box.content},once);
            } finally {once.fill(0);}
          }
        }
        const result=await ask(h,"helper",content,12000,matches);
        if (!result.answered) return result.why || h.name+" hasn't answered. Look again before retrying.";
        if (typeof result.content.reset==="number") return resetWords(result.content.reset);
        if (op==="stop") return result.ok && result.content.delivery==="stopped" && result.content.turn===view.id &&
          result.content.session===session ? "Stopped." : "It isn't clear whether it stopped.";
        return result.ok ? op==="retry" ? "Review the question again." : op==="detach" ? "Stopped waiting." : "Helper requested." : result.why || stale;
      } catch {return "Helper request unconfirmed. Look again before retrying.";}
    },
    stopStatus:(host,id)=>stopping.get(keyOf(host,id))?.text ?? "",
    async stopTurn(host,id,turn) {
      const h=hostBy(host), k=keyOf(host,id), epoch=generation;
      const valid=()=>epoch===generation && h?.owner===o.me() && hostBy(host)?.addedAt===h?.addedAt &&
        following?.key===k && details.get(k)?.stopTurn===turn;
      if (!h || !turn || !valid()) return "This turn is no longer available to stop.";
      const old=stopping.get(k);
      if (old?.turn===turn) return old.text;
      const state={turn,text:"Stopping…"};
      stopping.set(k,state);
      changed();
      let text="It isn't clear whether it stopped.";
      try {
        const result=await ask(h,"stop",{session:id,turn},12000,valid);
        if (result.answered && result.ok && result.content.session===id && result.content.turn===turn &&
            result.content.delivery==="stopped") text="Stopped.";
        else if (result.answered && !result.ok && result.content.delivery!=="unknown" && result.why) text=result.why;
      } catch { /* A missing reply is not confirmation. */ }
      if (epoch===generation && stopping.get(k)===state) {
        state.text=text;
        changed();
        void list(host);
        setTimeout(()=>{if (stopping.get(k)===state) {stopping.delete(k);changed();}},15000);
      }
      return text;
    },
    noticeSeen(host,id,event) {
      const h=hostBy(host), key=keyOf(host,id)+"/"+event;
      const current=()=>hostBy(host)?.addedAt===h?.addedAt &&
        states.get(host)?.state.sessions.some(s=>s.id===id && s.notice?.id===event)===true;
      if (!h || !current() || reading.has(key)) return;
      reading.add(key);
      void ask(h,"seen",{session:id,event},10000,current).then(r=>{
        if (!r.ok || !current()) return;
        const st=states.get(host)!;
        st.state={...st.state,sessions:st.state.sessions.map(s=>s.id===id ? {...s,notice:undefined} : s)};
        changed();
        void list(host);
      }).catch(()=>{}).finally(()=>reading.delete(key));
    },
    async findChat(host,id,kind) {
      const h=hostBy(host), epoch=generation;
      if (!h || !isSessionId(id)) return "uncertain";
      let ticket="", timer:ReturnType<typeof setTimeout>|undefined;
      let finish!:(answer:Record<string,unknown>)=>void;
      const result=new Promise<Record<string,unknown>>(resolve=>{finish=resolve;});
      try {
        const sent=await command(h,"open",{session:id,before:1},id,"request-lookup",rid=>{
          ticket=rid;
          awaited.set(rid,finish);
        });
        if (!sent.ok) return "uncertain";
        timer=setTimeout(()=>finish({}),10000);
        const answer=await result;
        if (epoch!==generation || h.owner!==o.me() || hostBy(host)?.addedAt!==h.addedAt) return "uncertain";
        const key=keyOf(host,id);
        if (answer.missing) {recovered.delete(key);return "missing";}
        if (!answer.found) return "uncertain";
        // The request supplies the provider. A history response grants no right to send.
        recovered.set(key,{paired:h.addedAt,chat:{id,kind,where:"saved",title:"Earlier chat",
          folder:"",updated:0,can:[],state:answer.found as AgentSession["state"]}});
        return "found";
      } finally { clearTimeout(timer); awaited.delete(ticket); }
    },
    asking: () => [...states.entries()].filter(([h]) => hostKeys().has(h) && !isSilent(h)).reduce((n, [, s]) => n + s.state.sessions.filter((x) => x.state === "asks").length, 0),
    offers: () => [...offered.values()].filter((x) => !hostKeys().has(x.pubkey) && !ignored.has(x.pubkey)),
    ask,
    ignore: (pubkey) => {
      ignored.add(pubkey);
      offered.delete(pubkey);
      changed();
    },
    list,
    open,
    close: () => {
      following = null;
    },
    browse: async host => {
      const h = hostBy(host);
      if (!h || !states.get(host)?.state.browse) return;
      await command(h, "list", { history: history.get(host)?.next ?? true }, null, "history");
    },
    historyStatus: (host, session) => {
      const k = keyOf(host, session);
      const f = following?.key === k ? following : null;
      const count = conversationCount(k);
      const label = count === 1 ? "1 message" : count + " messages";
      const loading = !!f?.waiting;
      const retry = !!f?.retry;
      const h = retry ? hostBy(host) : null, name = h && (states.get(host)?.state.host || h.name);
      const away = !h ? "" : troubleOf(h) ? `No connection to ${name}` : isSilent(host) ? `${name} isn’t answering` : "";
      const text = loading ? count ? label + " · Syncing…" : "Syncing recent messages…"
        : away ? `${count ? label + " · " : ""}${away}. ${count ? "Older ones" : "Messages"} load once it’s back.`
        : retry ? count ? label + " · Sync incomplete" : "Couldn’t sync messages"
        : count ? label + " loaded" : "No messages yet";
      return { text, loading, retry };
    },
    detail: (host, session) => {
      const info = details.get(keyOf(host, session));
      if (!info?.interaction) return info ?? {};
      return {...info, interaction:liveRequest(host,session)};
    },
    answer: async (host, session, id, answers) => {
      const request = liveRequest(host,session);
      const h = hostBy(host);
      const selection = following;
      const key = keyOf(host,session);
      const current = () => !!h && h.owner===o.me() && hostBy(host)?.owner===h.owner && hostBy(host)?.addedAt===h.addedAt &&
        following===selection && !!request && request.expires>sec() &&
        JSON.stringify(details.get(key)?.interaction)===JSON.stringify(request);
      if (!h || !request || request.id!==id || !current() || !validAnswers(request,answers))
        return {answered:false,ok:false,why:"This request changed. Refresh the thread.",content:{}};
      // Consume locally before awaiting the signer. Do not retry a lost ack.
      for (const [token,expires] of submitted) if (expires<=sec()) submitted.delete(token);
      submitted.set(id,request.expires);
      const content = answers===null ? {session,id,skip:true} : {session,id,answers:[...answers]};
      return ask(h,"answer",content,15000,current);
    },
    takeBack: async (host, session, line) => {
      const h = hostBy(host), k = keyOf(host, session);
      if (!h || h.owner !== o.me() || !line.back) return { answered:false, ok:false, why:"", content:{} };
      const got = await ask(h, "takeback", { session, item:line.back }, 20_000, () => h.owner === o.me());
      if (got.ok) {
        // Gone from what is shown at once: this page's own line, what was said about it, and the queue's.
        const local = lineMap.get(k), r = record.get(k);
        if (local && line.mine) lineMap.set(k, local.filter((l) => l.key !== line.mine && l.of !== line.mine));
        if (r) record.set(k, { ...r, pending:r.pending.filter((l) => l.back !== line.back) });
        changed();
      }
      return got;
    },
    send: async (host, session, text, model, steerTurn) => {
      const h = hostBy(host);
      const words = plainText(text, AGENTS_MOST_TEXT + 1);
      if (!h) return { ok: false, said: "That computer isn't one of yours here any more." };
      if (!words) return { ok: false, said: "Nothing to send." };
      if (words.length > AGENTS_MOST_TEXT) return { ok: false, said: `At most ${AGENTS_MOST_TEXT} characters.` };
      const started = generation;
      const off = states.get(host)?.state.sessions.find((x) => x.id === session)?.can.includes("send") ? await notThere(h) : "";
      if (off) return { ok: false, said: off, step: "silent" };
      if (started !== generation || h.owner !== o.me() || hostBy(host)?.addedAt !== h.addedAt) return { ok: false, said: "Account or computer changed. Nothing sent." };
      const its = () => states.get(host)?.state.sessions.find((x) => x.id === session);
      const closed = (x?: AgentSession) => x?.kind === "codex" && x.where === "saved" && x.can.includes("send") && following?.key !== keyOf(host, session) && !details.get(keyOf(host, session))?.resumeLimits;
      // Nobody has seen how far this chat may go: its computer is asked first. It goes on with just what it had, or not at all.
      const looked = closed(its()) ? await limitsOf(h, session) : undefined;
      if (started !== generation || h.owner !== o.me() || hostBy(host)?.addedAt !== h.addedAt) return { ok: false, said: "Account or computer changed. Nothing sent." };
      const limits = looked && "limits" in looked ? looked.limits : undefined, no = looked && "said" in looked ? looked.said :
        limits === "unavailable" ? "Its computer can’t check what Codex may do in this chat. Go on with it in Codex on that computer." :
        // Its extra folders would be gone from then on: theirs to decide, in the chat, which says so over the message box.
        limits === "folder" || limits === "both" ? "This chat has extra folders, and Codex would go on without them. Open the chat in BitAgents to send it all the same, or go on in Codex on that computer." : "";
      if (no) return { ok: false, said: no, step: "failed" };
      const about = resumeWords(limits);
      // It was at work a moment ago, and the list may still say so: only a fresh one brings Send back.
      if (limits && !its()?.can.includes("send")) {
        await list(h.pubkey);
        for (const end = now() + FRESH_MS; now() < end && started === generation && !its()?.can.includes("send");) await new Promise((r) => setTimeout(r, 100));
        if (started !== generation || h.owner !== o.me() || hostBy(host)?.addedAt !== h.addedAt) return { ok: false, said: "Account or computer changed. Nothing sent." };
      }
      const s = its();
      if (!s || !s.can.includes("send")) return { ok: false, said: "It can't be sent to from here just now: its computer says why under its name." };
      if (model !== undefined && !details.get(keyOf(host, session))?.models?.includes(model))
        return { ok: false, said: "That model is no longer available. Choose a model again." };
      if (steerTurn !== undefined && (!steerTurn || s.kind !== "codex" || s.state !== "working" || model || s.remote ||
          details.get(keyOf(host,session))?.steerTurn !== steerTurn))
        return {ok:false,said:"That turn changed. Nothing queued. Review before sending."};
      const key=keyOf(host,session);
      const resumeLimits=s.kind==="codex" && s.where==="saved" ? limits ?? details.get(key)?.resumeLimits ?? "normal" : undefined;
      if (resumeLimits==="unavailable" || resumeLimits && following?.key===key && following.waiting && !details.has(key))
        return {ok:false,said:"Check the chat’s permissions before sending. Your draft stays here."};
      const same = JSON.stringify([h.owner, host, session, words, model ?? "", steerTurn ?? ""]);
      const held = maybe.get(same);
      const last = held ? held.last : lastWords(host, session);
      // Held back only until the agent has said something since: after that, "continue" once more means once more.
      if (held?.arrived && now() - held.at < SAME_MS && (last === null || last === lastWords(host, session))) {
        maybe.delete(same);
        return { ok: true, said: "It had arrived already, so it wasn't sent again." };
      }
      const kept = held && !held.arrived && now() - held.at < SAME_MS ? held : undefined;
      if (held && !kept) maybe.delete(same);
      const line = kept?.line ?? `send-${++sends}-${sec()}`;
      const current = record.get(keyOf(host,session));
      const prior = current?.latest.filter(l=>l.who==="user" && l.text===words) ?? [];
      const priorAt = prior.at(-1)?.at;
      const priorCount = prior.filter(l=>l.at===priorAt).length;
      const priorQueue = current?.pending.filter(l=>l.text===words).map(l=>l.key);
      if (kept) unpush(host, session, kept.note);
      else push(host, session, { who: "you", text: words, at: sec(), of: line, ...(steerTurn ? {steering:true} : {}), ...(priorAt ? {priorAt,priorCount} : {}), ...(priorQueue?.length ? {priorQueue} : {}) }, line);
      const goes = (out: AgentLine["out"]) => { const l = lineMap.get(keyOf(host, session))?.find((x) => x.key === line); if (l && (!out || !l.out)) l.out = out; };
      goes(undefined);
      changed();
      const r = await command(h, steerTurn ? "steer" : "send", { session, text: words, ...(resumeLimits ? {resumeLimits} : {}), ...(steerTurn ? {turn:steerTurn} : {}), ...(model ? { model } : {}), ...(s.remote ? { remote: s.remote } : {}) }, session, line, undefined, undefined, kept);
      if (h.owner !== o.me()) return { ok: r.ok, said: r.said };
      if (r.ok) maybe.delete(same), goes("sent");
      else {
        const m = r.unsure ?? kept, note = `unsent-${++sends}`, asked = m && sent.get(m.id);
        // Its computer may have answered while this was waiting: then it arrived, whatever the relay left unsaid.
        if (asked?.heard) return maybe.delete(same), goes("sent"), changed(), { ok: true, said: "Your computer has it.", line };
        goes(m ? "unsure" : "not");
        const left = m ? m.at + SAME_MS - now() : 0;
        push(host, session, { who: "note", text: !m ? `Not sent: ${r.said}` : left > 0 ? `${r.said} You can send it again now: it won't run twice.` : LOOK_FIRST, delivery:"unknown", at: sec(), of: line }, note);
        if (m) {
          maybe.set(same, { id: m.id, wrap: m.wrap, at: m.at, line, note, arrived: false, last });
          if (asked) asked.note = note;
          // That holds only while its computer would take the same message. Then the note says to look first.
          if (left > 0) setTimeout(() => {
            const shown = lineMap.get(keyOf(host, session))?.find((l) => l.key === note);
            if (shown) (shown.text = LOOK_FIRST), changed();
          }, left);
        }
        changed();
        return m ? { ok: false, said: `${r.said} The note in the conversation says whether to send it again.`, line } : { ok: false, said: r.said, line, step: "failed" };
      }
      changed();
      return { ok: true, said: "Sent. Your computer hasn’t said yet that it has it.", line, ...(about ? { about } : {}) };
    },
    wake: async (host, session) => {
      const h = hostBy(host);
      if (!h) return { ok: false, said: "That computer isn't one of yours here any more." };
      const off = await notThere(h);
      if (off) return { ok: false, said: off };
      push(host, session, { who: "note", text: "You woke it: it reads its messages.", at: sec() });
      changed();
      return command(h, "wake", { session }, session);
    },
    refreshCompute: async (only) => {
      await Promise.all(o.hosts().filter((h) => !only || h.pubkey === only).map((h) => askCompute(h, true)));
    },
    beforeStart: async (host, folder, kind) => {
      const h = hostBy(host), r = h && await ask(h, "resources", { folder, kind }, 15_000);
      return r?.answered && r.ok ? readBeforeStart(r.content, folder) : null;
    },
    run: async (host, job, onUpdate) => {
      const h = hostBy(host);
      if (!h) return { ok: false, said: "That computer isn't one of yours here any more." };
      const gate: { first: ((c: Record<string, unknown> | null) => void) | null } = { first: null };
      const firstAnswer = new Promise<Record<string, unknown> | null>((done) => (gate.first = done));
      let id = "";
      const end = () => (streaming.delete(id), awaited.delete(id));
      const r = await command(h, "run", { job }, null, undefined, (rid) => {
        id = rid;
        streaming.add(rid);
        awaited.set(rid, (c) => {
          const f = gate.first;
          gate.first = null;
          f?.(c);
          const v = readRun(c);
          if (v) {
            keepRun(host, v);
            onUpdate?.(v);
            changed();
            if (v.state !== "running") end();
          } else if (c.ok === false) end();
        });
      });
      if (!r.ok) return end(), { ok: false, said: r.said };
      const t = setTimeout(() => gate.first?.(null), SILENT_MS);
      const c = await firstAnswer;
      clearTimeout(t);
      if (!c) return end(), { ok: false, said: `${h.name} didn't answer in time. Is BitAgents running there, and up to date?` };
      const v = readRun(c);
      return v ? { ok: true, said: "", run: v } : { ok: false, said: readResult(c).why || "It wouldn't run that." };
    },
    cancel: async (host, run) => {
      const h = hostBy(host);
      return h ? ask(h, "cancel", { run }) : { answered: false, ok: false, why: "That computer isn't one of yours here any more.", content: {} };
    },
    runs: (host) => [...(runsOf.get(host)?.values() ?? [])].reverse(),
    backlog: async (content, selectedRunner) => {
      const part = (x: AgentHost) => { const st = statusOf.get(x.pubkey); return st ? st.backlog ?? null : null; };
      const on = (x: AgentHost) => (states.get(x.pubkey)?.heardAt ?? 0) > 0 && !isSilent(x.pubkey);
      const hosts = o.hosts();
      // Send the signed roster only through a computer the owner selected.
      const h = content.op === "roster"
        ? hosts.find(x => x.pubkey === selectedRunner && part(x)?.bitRelayOnly)
        : hosts.find(x => part(x)?.runner && on(x)) ?? hosts.find(x => part(x)?.runner);
      if (!h) return { answered: false, ok: false, why: content.op === "roster" ? "The chosen computer is unavailable. Refresh before reviewing the roster again." : "None of your computers is a runner in the backlog's roster yet, or none has answered. Set the roster first.", content: {} };
      const r = await ask(h, "backlog", content, 45_000);
      // A roster that went out makes that computer a runner: asked again so the page knows.
      if (content.op === "roster" && r.ok) {
        statusOf.delete(h.pubkey);
        askStatus(h);
      }
      return r;
    },
    leaveEntry: async (content) => {
      // One that is known not to take them (an older program) isn't sent any. One that is off may.
      const to = o.hosts().filter((h) => { const st = statusOf.get(h.pubkey); return !st || st.board; });
      const got = await Promise.all(to.map((h) => command(h, "board", content, null, undefined, undefined, undefined, undefined, ENTRY_S)));
      return got.some((r) => r.ok);
    },
    onEntry: (fn) => void entryFns.add(fn),
    startedSession(host,ticket,kind) {
      const hit=startedSessions.get(ticket), h=hostBy(host);
      if (h && h.owner===o.me() && hit?.host===host && hit.paired===h.addedAt && hit.kind===kind) return hit.session;
    },
    startSession: async (host, content, ticket) => {
      const h = hostBy(host);
      if (!h) return { answered: false, ok: false, why: "That computer isn't one of yours here any more.", content: {} };
      const r = await ask(h, "start", { ...content, autonomy: content.autonomy ?? "ask" }, content.from ? 55_000 : 30_000, // up to 20 s of it to fetch main
        () => hostBy(host)?.addedAt === h.addedAt && hostBy(host)?.owner === h.owner, ticket);
      const words = plainWords(content.text, AGENTS_TITLE_CHARS);
      if (r.ok && isSessionId(r.content.session) && words && hostBy(host)?.owner === h.owner) {
        begunWith.set(keyOf(host, r.content.session), words);
        // Its computer may have listed it before it answered.
        callIt(host), changed();
      }
      void list(host);
      return r;
    },
    takeover: async (host, content, heard) => {
      const h = hostBy(host);
      if (!h) return { ok: false, said: "That computer isn't one of yours here any more." };
      let id = "";
      const end = () => (streaming.delete(id), awaited.delete(id));
      const r = await command(h, "takeover", content, null, undefined, (rid) => {
        id = rid;
        streaming.add(rid);
        // A turn ends after half an hour at most; a question about one is answered at once, or with the next question.
        setTimeout(end, content.text === undefined ? 180_000 : 2_100_000);
        awaited.set(rid, (c) => {
          if (c.ok === false || ["completed", "stopped"].includes(String(c.delivery))) end();
          heard(c);
        });
      });
      // The connection went meanwhile: it may have arrived, and its answer may still come.
      if (!r.ok && !r.unsure) end();
      return { ok: r.ok || !!r.unsure, said: r.said };
    },
    glance: (host, session) => {
      const h = hostBy(host);
      if (h && !openRefused.has(keyOf(host, session))) void command(h, "open", { session, for: 30 }, session);
    },
    looking: reason => {
      if (!running || !(o.ready?.() ?? true)) return;
      const was = lookedAt;
      lookedAt = now();
      // After a moment away no list is asked for: what changed was told meanwhile, and the round below goes on. Not
      // where a connection went; one that has failed again and again is no reason.
      const all = [...conns.values()], here = all.some((c) => c.open) && all.every((c) => c.open || c.tries > 3);
      const resume = reason === "resume" || (reason === "glance" && !here) || now() - was > LOOKING_MS;
      if (resume) {
        sync(true);
        stillThere();
        for (const h of o.hosts()) {
          if (now() - (listedAt.get(h.pubkey) ?? -Infinity) >= RESUME_MS) void list(h.pubkey);
        }
      }
      if (reason) renew(resume ? RESUME_MS : CHECK_MS);
    },
    onChange: (fn) => {
      fns.add(fn);
      return () => fns.delete(fn);
    },
    start: () => {
      if (account !== o.me()) {
        generation++;
        account = o.me();
        interrupted.reset();
        maybe.clear();
        lookedAt = -Infinity;
        running = false;
        sync();
        copies.clear();
        states.clear(); recovered.clear(); stopping.clear(); reading.clear();
        history.clear();
        lineMap.clear();
        record.clear(); rests.clear();
        messagesAt.clear();
        details.clear();
        begunWith.clear();
        startedSessions.clear();
        following = null;
        offered.clear();
        ignored.clear();
        sent.clear();
        asking.clear();
        firstAsked.clear();
        answeredAt.clear();
        waiting.clear();
        statusOf.clear();
        moves.clear();
        lost.clear();
        shutSince.clear();
        cameBy.clear();
        awaitingStatus.clear();
        unsaid.clear();
        compute.clear();
        awaitingCompute.clear();
        runsOf.clear();
        listedAt.clear();
        seenWraps.clear();
        openRefused.clear();
      }
      if (!running && account) interrupted.restore();
      running = !!account;
      sync();
      ticker ??= setInterval(() => {
        if (!running) return;
        for (const [id, copy] of copies) if (copy.expires <= sec()) { copies.delete(id); changed(); }
        if (now() - lookedAt > LOOKING_MS) {
          if (conns.size && !o.hosts().length) sync();
          return;
        }
        const f = following;
        if (f?.waiting && now() > f.waiting) { f.waiting = 0; f.retry = true; changed(); }
        renew(REOPEN_MS);
        for (const h of o.hosts()) {
          reached(h);
          const w = waiting.get(h.pubkey);
          if (now() - (listedAt.get(h.pubkey) ?? 0) >= (!w ? RELIST_MS : w.second ? ASK_AGAIN_MS : SILENT_MS)) void list(h.pubkey);
        }
      }, 5_000);
      changed();
    },
    stop: () => {
      generation++;
      interrupted.reset();
      sent.clear();
      answeredAt.clear();
      waiting.clear();
      seenWraps.clear();
      running = false;
      lookedAt = -Infinity;
      sync();
      if (ticker) clearInterval(ticker);
      ticker = null;
      copies.clear();
      states.clear(); recovered.clear(); stopping.clear(); reading.clear();
      history.clear();
      lineMap.clear();
      record.clear(); rests.clear();
      messagesAt.clear();
      details.clear();
      begunWith.clear();
      following = null;
      offered.clear();
      changed();
    },
  };
}
