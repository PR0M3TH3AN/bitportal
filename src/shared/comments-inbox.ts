/**
 * The comments somebody made in worlds that aren't in BitPortal's frame: their own messages to themselves, labelled as
 * comments, on the relays where their messages reach them (NSWP-19). Listened for while BitAgents is in front of them,
 * and asked for from nine days back, as one made meanwhile waits there.
 *
 * Anybody can put a labelled wrap in anybody's inbox. So: each costs one opening before its writer is known, only what
 * they sealed themself goes further, and no more than so many are opened a minute, inside the page's own count.
 *
 * It never stays shut in silence: where it can't be read, it tries again and says why (`trouble`).
 */
import { readMessage, readSeal, verifyEvent, WRAP_KIND, type Message, type NostrEvent } from "@nswp/core";
import type { AgentsSocket, AgentsVault } from "./agents.js";
import { openingPace } from "./opening-pace.js";
import { COMMENTS_LABEL, commentsFilter, isCommentMessage, joinCommentParts, type SpatialComment } from "./spatial-comment.js";

/** Listened for this long after they last looked. */
const LOOKING_MS = 90_000;
const AGAIN_MS = [3_000, 10_000, 30_000, 60_000];
/** A relay that has handed over nothing, not even that there is nothing, by then. */
const ANSWER_MS = 20_000;
/** The first miss is tried again before a word is said: a connection may drop at any time. */
const TOLD_AT = 2;
const OPENED_A_MINUTE = 40;
const MOST_PARTS = 200, MOST_WAITING = 300, MOST_SEEN = 3000, MOST_CHARS = 65_535;

export interface CommentsInboxOptions {
  me(): string | null;
  /** Their signer, or null where it may not open messages for this page. */
  vault(me: string): Promise<AgentsVault | null>;
  /** Their inbox list (kind 10050). Empty where they have none: then nothing can wait there. Throws where nobody answered. */
  relays(me: string): Promise<string[]>;
  /** One whole comment of theirs, when they sent it (seconds), and the wraps it came in. "full": there is no room for it now. */
  came(me: string, comment: SpatialComment, at: number, wraps: string[]): unknown;
  /** Whether this wrap needs no opening: what it held is here, or was sent or removed. */
  known(wrap: string): boolean;
  /** The page's own count of openings (opening-pace.ts). */
  paced(): Promise<void>;
  socket?(url: string): AgentsSocket;
  now?(): number;
  /** `trouble` changed. */
  changed?(): void;
}
/** Why it can't be read: "sign": signing in to that relay didn't work; "refused": it said no; "silent": no answer. "signer":
 *  the sign-in address gave nobody to open them; "list": nobody answered where their messages reach them. */
export interface InboxTrouble { why: "sign" | "refused" | "silent" | "signer" | "list"; relay?: string }
/** Never more of a relay than its host: what it said itself is its own word. */
export function troubleWords(t: InboxTrouble | null): string {
  if (!t) return "";
  const relay = t.relay ? new URL(t.relay).host : "";
  const why = t.why === "sign" ? `signing in to ${relay} didn’t work` : t.why === "refused" ? `${relay} refused` : t.why === "signer" ? "BitLogin didn’t open them" :
    t.why === "list" ? "none of your relays answered" : "no answer from where they wait";
  return `Comments from worlds may be missing: ${why}. Trying again…`;
}
interface Line { url: string; ws: AgentsSocket | null; sub: string; challenge: string; signing: boolean; timer?: ReturnType<typeof setTimeout>; late?: ReturnType<typeof setTimeout>;
  /** Misses in a row, and why the last. */ fails: number; why: InboxTrouble["why"] | "";
  /** It hands over only to those signed in, and this connection is. */ shut: boolean; in: boolean }

export function commentsInbox(o: CommentsInboxOptions) {
  const now = o.now ?? Date.now, socket = o.socket ?? ((url: string) => new WebSocket(url) as unknown as AgentsSocket);
  const slowly = openingPace(now, OPENED_A_MINUTE);
  const lines = new Map<string, Line>(), seen = new Set<string>();
  let parts: { message: Message; hash: string; wrap: string }[] = [], given = new Map<string, number>();
  let of: string | null = null, epoch = 0, until = 0, listed = false, asking = false, subs = 0, end: ReturnType<typeof setTimeout> | undefined;
  let queue: NostrEvent[] = [], opening = false;
  /** Misses in a row before there is a relay to ask: their list of them, and their signer. */
  let unlisted = 0, unsigned = 0, told = "";

  function trouble(): InboxTrouble | null {
    if (!of) return null;
    if (unsigned >= TOLD_AT) return { why: "signer" };
    if (unlisted >= TOLD_AT) return { why: "list" };
    const bad = [...lines.values()].filter((l) => l.fails >= TOLD_AT);
    // One that says no may be the only one that has it. One that is merely away is no matter while another answers.
    const no = bad.find((l) => l.why === "sign" || l.why === "refused");
    return no ? { why: no.why as "sign", relay: no.url } : bad.length && bad.length === lines.size ? { why: "silent" } : null;
  }
  const tell = (): void => {
    const is = JSON.stringify(trouble());
    if (is !== told) (told = is), o.changed?.();
  };

  const wanted = (at: number): boolean => at === epoch && !!of && of === o.me() && now() < until;
  const put = (l: Line, words: unknown[]): void => { try { l.ws?.send(JSON.stringify(words)); } catch { /* it closes by itself */ } };
  const ask = (l: Line): void => { if (of) put(l, ["REQ", l.sub, commentsFilter(of, Math.floor(now() / 1000))]); };

  const off = (l: Line): void => {
    clearTimeout(l.late);
    const ws = l.ws;
    l.ws = null;
    if (ws) (ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null), ws.close();
  };
  /** Nothing more comes this way just now: tried again in a while, and said if it goes on. */
  function miss(l: Line, at: number, why: InboxTrouble["why"]): void {
    off(l);
    if (at !== epoch) return;
    l.why = why;
    l.fails++;
    clearTimeout(l.timer);
    l.timer = setTimeout(() => { l.timer = undefined; connect(l, at); }, AGAIN_MS[Math.min(l.fails, AGAIN_MS.length) - 1]!);
    tell();
  }
  const hang = (): void => {
    for (const l of lines.values()) {
      clearTimeout(l.timer);
      off(l);
    }
    lines.clear();
  };
  const stop = (): void => {
    epoch++;
    clearTimeout(end);
    hang();
    of = null;
    until = 0;
    listed = asking = false;
    unlisted = unsigned = 0;
    parts = [];
    queue = [];
    given = new Map();
    seen.clear();
    tell();
  };

  async function open(wrap: NostrEvent, at: number): Promise<void> {
    const me = of!, vault = await o.vault(me);
    // Not signed in here yet, or no longer looking: asked for again, all of it, when they next look.
    if (!vault || !wanted(at)) {
      if (at === epoch) hang(), (listed = false), (queue = []), seen.clear(), vault || unsigned++, tell();
      return;
    }
    if (unsigned) (unsigned = 0), tell();
    let message: Message | null = null;
    try {
      await slowly();
      await o.paced();
      const seal = readSeal(await vault.open(wrap));
      // Only what they wrote themself: anybody else's is not opened further.
      if (!seal || seal.pubkey !== me || at !== epoch) return;
      await o.paced();
      message = readMessage(await vault.open(seal), seal, me);
    } catch {
      // The signer said no, or it can't be opened: tried again when they next come back to it.
      return void seen.delete(wrap.id);
    }
    if (at !== epoch || !message || message.from !== me || message.to.length !== 1 || !isCommentMessage(message)) return;
    const hash = /^Spatial comment v1 ([0-9a-f]{64}) /.exec(message.text)?.[1];
    if (!hash) return;
    parts.push({ message, hash, wrap: wrap.id });
    if (parts.length > MOST_PARTS) parts.shift();
    const mine = parts.filter((p) => p.hash === hash), sent = Math.max(...mine.map((p) => p.message.at));
    if ((given.get(hash) ?? -1) >= sent) return;
    const [comment] = await joinCommentParts(mine.map((p) => p.message), { from: me });
    if (at !== epoch || !comment) return;
    given.set(hash, sent);
    if (await o.came(me, comment, sent, mine.map((p) => p.wrap)) !== "full" || at !== epoch) return;
    // It waits at the relay, to be asked for again when they next come back.
    given.delete(hash);
    parts = parts.filter((p) => p.hash !== hash);
    for (const p of mine) seen.delete(p.wrap);
  }
  async function work(): Promise<void> {
    if (opening) return;
    opening = true;
    try {
      for (let wrap = queue.pop(); wrap; wrap = queue.pop()) await open(wrap, epoch);
    } finally {
      opening = false;
    }
  }
  const take = (raw: unknown): void => {
    const e = raw as NostrEvent | null, me = of;
    if (!e || typeof e !== "object" || e.kind !== WRAP_KIND || typeof e.id !== "string" || typeof e.content !== "string" || e.content.length > MOST_CHARS || !Array.isArray(e.tags)) return;
    if (seen.has(e.id) || o.known(e.id)) return;
    const tag = (name: string) => e.tags.filter((t) => Array.isArray(t) && t[0] === name);
    const ends = tag("expiration"), readers = tag("p");
    if (!tag("L").some((t) => t[1] === COMMENTS_LABEL) || readers.length !== 1 || readers[0]![1] !== me) return;
    if (ends.length > 1 || (ends.length && !(Number(ends[0]![1]) > now() / 1000)) || !verifyEvent(e)) return;
    seen.add(e.id);
    if (seen.size > MOST_SEEN) seen.delete(seen.values().next().value!);
    // The newest is opened first, and a flood pushes out the oldest that came.
    queue.push(e);
    if (queue.length > MOST_WAITING) seen.delete(queue.shift()!.id);
    void work();
  };

  async function signIn(l: Line, at: number): Promise<void> {
    if (l.signing || !l.challenge || !of) return;
    l.signing = true;
    const { ws, challenge } = l;
    try {
      const vault = await o.vault(of);
      // As Agents signs in (agents.ts): by the sign-in address's own way where its client has one, else through `sign`.
      const auth = await (vault?.relayAuth
        ? vault.relayAuth(l.url, challenge.slice(0, 256))
        : vault?.sign({ kind: 22242, created_at: Math.floor(now() / 1000), tags: [["relay", l.url], ["challenge", challenge.slice(0, 256)]], content: "" }));
      if (!wanted(at) || l.ws !== ws) return;
      if (auth && auth.pubkey === of && auth.kind === 22242) return put(l, ["AUTH", auth]);
    } catch {
      if (!wanted(at) || l.ws !== ws) return;
    }
    // What it hands over to somebody not signed in is not to be taken for all there is.
    l.shut = true;
    miss(l, at, "sign");
  }
  function connect(l: Line, at: number): void {
    if (!wanted(at) || l.ws) return;
    let ws: AgentsSocket;
    try { ws = socket(l.url); } catch { return miss(l, at, "silent"); }
    l.ws = ws;
    l.challenge = "";
    l.signing = l.in = false;
    clearTimeout(l.late);
    l.late = setTimeout(() => { if (l.ws === ws) miss(l, at, l.shut && !l.in ? "sign" : "silent"); }, ANSWER_MS);
    l.sub = `comments-${++subs}`;
    ws.onopen = () => ask(l);
    ws.onmessage = (event) => {
      if (at !== epoch || l.ws !== ws || typeof event.data !== "string" || event.data.length > 2 * MOST_CHARS) return;
      let said: unknown;
      try { said = JSON.parse(event.data); } catch { return; }
      if (!Array.isArray(said)) return;
      if (said[0] === "EVENT" && said[1] === l.sub) take(said[2]);
      else if (said[0] === "EOSE" && said[1] === l.sub) {
        // To somebody not signed in, a relay may say "that is all" of nothing.
        if (l.shut && !l.in) return;
        clearTimeout(l.late);
        l.fails = 0;
        l.why = "";
        tell();
      } else if (said[0] === "AUTH" && typeof said[1] === "string") (l.challenge = said[1]), void signIn(l, at);
      else if (said[0] === "CLOSED" && said[1] === l.sub) {
        if (l.in || !/^auth-required:/.test(String(said[2]))) return miss(l, at, "refused");
        l.shut = true;
        void signIn(l, at);
      } else if (said[0] === "OK" && l.signing && !l.in) {
        if (said[2] !== true) return (l.shut = true), miss(l, at, "sign");
        l.in = true;
        ask(l);
      }
    };
    ws.onclose = ws.onerror = () => {
      if (l.ws === ws) miss(l, at, l.shut && !l.in ? "sign" : "silent");
    };
  }
  async function start(at: number): Promise<void> {
    if (asking || listed || !of) return;
    asking = true;
    const got = await o.relays(of).catch(() => null), list = got ?? [];
    if (at !== epoch) return;
    asking = false;
    listed = list.length > 0;
    unlisted = got ? 0 : unlisted + 1;
    tell();
    if (wanted(at)) for (const url of list) if (!lines.has(url)) lines.set(url, { url, ws: null, sub: "", challenge: "", signing: false, fails: 0, why: "", shut: false, in: false });
    for (const l of lines.values()) connect(l, at);
  }

  return {
    /** They are looking at BitAgents: called again and again while they do. */
    look(): void {
      const me = o.me();
      if (me !== of) stop();
      if (!me) return;
      of = me;
      const t = now();
      // Away for longer than it goes on by itself: a connection may have died in its sleep, so each is made anew.
      if (until && t >= until) hang(), (listed = false);
      until = t + LOOKING_MS;
      clearTimeout(end);
      end = setTimeout(() => { if (now() >= until) hang(), (listed = false); }, LOOKING_MS + 50);
      if (listed) for (const l of lines.values()) { if (!l.ws && !l.timer) connect(l, epoch); }
      else void start(epoch);
    },
    stop,
    /** Why comments they made may not be here, while they look; null where all is well, or the first miss is tried again. */
    trouble,
  };
}
