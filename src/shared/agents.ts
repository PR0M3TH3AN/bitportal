/**
 * BitPortal Agents, the panel's side (NSWP docs/plans/bitportal-agents.md, phase 2): every Claude Code and Codex
 * session on the visitor's computers, through the host on each (nswp-agents docs/plans/agents-hosts.md).
 *
 * The visitor's signer (BitLogin, through the "messages" permission: `quietVault`) seals each command to a host and
 * opens what the hosts seal back. This page holds no key. The wrap around each seal is made here with a key used once
 * (`wrapSeal`), as a private message's is (messages.ts).
 *
 * - **Relays:** each computer's own, else the visitor's and the usual ones. Every wrap to the visitor is asked for,
 *   and opened only as far as it must be: its seal first (who sent it), and what is inside only where that is one of
 *   their computers, or while they are looking at Agents (a computer that wrote to say it is theirs). A relay that
 *   asks them to sign in (NIP-42) is signed in to where their signer will.
 * - **Freshness:** relays hand back two days of wraps (NIP-59 dates them back on purpose). A computer's newest list
 *   is the one shown, with when its host made it. A result is shown only for a command sent from this page.
 * - **Pace:** lists are asked when Agents is opened, at a press, and once a minute while the visitor is looking, never
 *   while it is shut, as each one is a sealed message that public relays see go by.
 */
import { readSeal, sealTemplate, verifyEvent, WRAP_KIND, wrapSeal, type EventTemplate, type NostrEvent } from "@nswp/core";
import { AGENTS_MOST_TEXT, buildCommand, type AgentAsks, deliveryWords, newNonce, plainText, readMessages, readReply, readResult, readState, type AgentSession, type AgentVerb, type HostState } from "./agents-format.js";
import { cleanHostName, type AgentHost } from "./agent-hosts.js";

/** What signs, seals and opens for the visitor: `quietVault`'s. */
export interface AgentsVault {
  sign(t: EventTemplate): Promise<NostrEvent>;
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
  /** Where to listen for a computer that names no relays: the visitor's own, and the usual ones. */
  relays(): string[];
  /** Whether their signer may open and seal for Agents yet: no relay is joined before. */
  ready?(): boolean;
  socket?: (url: string) => AgentsSocket;
  /** Now, in milliseconds. */
  now?: () => number;
  random?: (n: number) => Uint8Array;
}

/** A line of a session's conversation, as Agents shows it. */
export interface AgentLine {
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
}

/** A computer, as Agents shows it. */
export interface HostView {
  host: AgentHost;
  /** Its host's latest list, or null until one is heard. */
  state: HostState | null;
  /** When that list was heard, in milliseconds (0: never). */
  heardAt: number;
  /** Something keeps it from being reached: in a few words. "" for nothing. */
  trouble: string;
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
  /** One session's conversation so far, oldest first. */
  lines(host: string, session: string): AgentLine[];
  /** A session as its computer last said it. */
  session(host: string, session: string): AgentSession | null;
  /** What the session waits on the visitor for, by its record: a question and its choices, or a plan. */
  asks(host: string, session: string): AgentAsks | null;
  /** How many sessions are waiting on the visitor, over every computer. */
  asking(): number;
  /** Computers that wrote to say they are the visitor's. */
  offers(): HostOffer[];
  ignore(pubkey: string): void;
  /** Ask each computer (or one) for its list, with changes to follow while the visitor looks. */
  list(host?: string): Promise<void>;
  /** Follow a session's record: now, and as it changes, while it is shown. */
  open(host: string, session: string): Promise<void>;
  /** No session is shown: none is followed any more. */
  close(): void;
  /** The visitor's words for a session, as they typed them. */
  send(host: string, session: string, text: string): Promise<{ ok: boolean; said: string }>;
  /** Start an idle session's turn, with the waker's fixed line. */
  wake(host: string, session: string): Promise<{ ok: boolean; said: string }>;
  /** The visitor is looking at Agents now: lists are kept fresh while they do. */
  looking(): void;
  onChange(fn: () => void): () => void;
  /** Connect to every relay needed, where someone is signed in. Again whenever their computers change. */
  start(): void;
  stop(): void;
}

/** How long a session's record is followed for (`open`), and how often it is asked again while shown. */
const OPEN_S = 300;
const REOPEN_MS = 240_000;
/** How long a list stays fresh enough not to be asked again, while the visitor looks. */
export const RELIST_MS = 60_000;
/** Looking, for this long after the visitor last looked. */
const LOOKING_MS = 90_000;
/** A host keeps sending changes this long after a list with `watch` (a host that builds watch). */
const WATCH_S = 300;
/** How far back wraps are asked for: NIP-59 moves a wrap's time back up to two days. */
const WRAPS_BACK_S = 2 * 24 * 3600 + 600;
/** Openings a minute: BitLogin refuses past 600 reads a minute, messages take up to 220, and each wrap here is two. */
const OPENED_A_MINUTE = 150;
/** Wraps that weren't for Agents, remembered for this tab so they are opened once. */
const NOT_OURS_KEY = "bitportal:agents-not-ours";
const NOT_OURS_KEPT = 3000;

export function createAgents(o: AgentsOptions): Agents {
  const now = o.now ?? (() => Date.now());
  const sec = () => Math.floor(now() / 1000);
  const socketOf = o.socket ?? ((url: string) => new WebSocket(url) as unknown as AgentsSocket);
  const fns = new Set<() => void>();
  const changed = () => {
    for (const fn of fns) fn();
  };

  // ---- What is known ----
  const states = new Map<string, { state: HostState; heardAt: number; at: number }>();
  const lineMap = new Map<string, AgentLine[]>();
  const offered = new Map<string, HostOffer>();
  const ignored = new Set<string>();
  /** Commands sent from this page, by rumor id: whose, and for which session. */
  const sent = new Map<string, { host: string; session: string | null; verb: AgentVerb }>();
  /** The newest messages heard for each session, by its host's time, so an older answer doesn't replace a newer. */
  const messagesAt = new Map<string, number>();
  /** Each session's record, as its host last sent it (`messages`), and what it waits on the visitor for. */
  const record = new Map<string, { lines: AgentLine[]; asks: AgentAsks | null; waiting: AgentLine | null }>();
  /** The session followed now (`open`), and when it was last asked for. */
  let following: { key: string; host: string; session: string; at: number } | null = null;
  let lookedAt = 0;
  const keyOf = (host: string, session: string) => `${host}:${session}`;
  const push = (host: string, session: string, line: Omit<AgentLine, "key">, key?: string) => {
    const k = keyOf(host, session);
    const list = lineMap.get(k) ?? [];
    const id = key ?? `${line.who}-${list.length}-${line.at}`;
    if (list.some((l) => l.key === id)) return;
    list.push({ ...line, key: id });
    lineMap.set(k, list.slice(-200));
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
  let openedTimes: number[] = [];
  const paced = async (): Promise<void> => {
    for (;;) {
      const t = now();
      openedTimes = openedTimes.filter((x) => t - x < 60_000);
      if (openedTimes.length < OPENED_A_MINUTE) return void openedTimes.push(t);
      await new Promise((done) => setTimeout(done, 60_000 - (t - openedTimes[0]!) + 50));
    }
  };
  const seenWraps = new Set<string>();
  const hostKeys = () => new Set(o.hosts().map((h) => h.pubkey));
  const onWrap = async (wrap: NostrEvent): Promise<void> => {
    const me = o.me();
    if (!me || wrap.kind !== WRAP_KIND || seenWraps.has(wrap.id) || notOurs.has(wrap.id) || !verifyEvent(wrap)) return;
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
    const reply = readReply(rumor, me, seal.pubkey);
    if (!reply) return keepNotOurs(wrap.id);
    if (!ours) {
      if (reply.verb !== "state") return;
      const st = readState(reply.content);
      if (st && Math.abs(sec() - reply.at) < 3600) offered.set(reply.from, { pubkey: reply.from, name: cleanHostName(st.host), at: reply.at });
      return changed();
    }
    take(reply.from, reply);
  };
  const take = (host: string, reply: NonNullable<ReturnType<typeof readReply>>): void => {
    const asked = reply.answers ? sent.get(reply.answers) : undefined;
    if (reply.verb === "state") {
      const st = readState(reply.content);
      const was = states.get(host);
      if (st && (!was || reply.at >= was.at)) states.set(host, { state: st, heardAt: now(), at: reply.at });
    } else if (reply.verb === "result") {
      // Only for a command sent from this page: an older page's results have nothing here to answer.
      if (!asked || !asked.session) return;
      const r = readResult(reply.content);
      if (asked.verb !== "open") push(host, asked.session, { who: "note", text: deliveryWords(r), at: reply.at }, reply.id);
      else if (!r.ok) {
        // A host that doesn't send a session's record (older than nswp-agents' phase 2): said once, not asked again.
        openRefused.add(keyOf(host, asked.session));
        push(host, asked.session, { who: "note", text: `Its own words can't be shown here: ${r.why || "its computer doesn't send them"}. What you send, and how it went, show here.`, at: reply.at }, reply.id);
      }
    } else if (reply.verb === "messages") {
      const m = readMessages(reply.content);
      if (!m) return;
      const k = keyOf(host, m.session);
      if ((messagesAt.get(k) ?? 0) > reply.at) return;
      messagesAt.set(k, reply.at);
      // The session's own record: what was sent in (the visitor's words among it), its replies and their steps.
      const at = m.at || reply.at;
      const lines: AgentLine[] = [];
      if (m.earlier) lines.push({ key: `${k}-earlier`, who: "note", text: `${m.earlier} earlier ${m.earlier === 1 ? "entry" : "entries"} not shown.`, at: 0 });
      if (m.why) lines.push({ key: `${k}-why`, who: "note", text: `Its record can't be shown: ${m.why}`, at });
      let asks: AgentAsks | null = null;
      m.turns.forEach((t, i) => {
        const when = t.at || at;
        if (t.words) lines.push({ key: `${k}-${when}-${i}`, who: t.who, text: t.cut ? `${t.words} (${t.cut} more characters on the computer)` : t.words, at: when });
        for (const [j, step] of t.steps.entries()) lines.push({ key: `${k}-${when}-${i}-s${j}`, who: "note", text: step, at: when });
        if (t.asks && i === m.turns.length - 1) asks = t.asks;
      });
      const a = asks as AgentAsks | null;
      // What it waits on the visitor for comes last, whatever came after it here: it is what is so now.
      const waiting: AgentLine | null = !a ? null : { key: `${k}-asks-${at}`, who: "note", text: a.kind === "plan" ? `It asks you to approve its plan: ${a.words}` : `It asks you: ${a.questions.map((q) => `${q.question}${q.options.length ? ` (${q.options.join(", ")})` : ""}`).join(" ")}`, at };
      record.set(k, { lines, asks: a, waiting });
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
  const relaysOf = (h: AgentHost): string[] => (h.relays.length ? h.relays : o.relays()).slice(0, 8);
  const sub = `agents-${newNonce(o.random).slice(0, 8)}`;
  let running = false;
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
    ws.onopen = () => {
      c.open = true;
      c.tries = 0;
      put(ws, ["REQ", sub, { kinds: [WRAP_KIND], "#p": [me], since: sec() - WRAPS_BACK_S }]);
      changed();
    };
    ws.onmessage = (e) => {
      let m: unknown[];
      try {
        m = JSON.parse(String(e.data)) as unknown[];
      } catch {
        return;
      }
      if (!Array.isArray(m)) return;
      if (m[0] === "EVENT" && m[1] === sub && m[2] && typeof m[2] === "object") void onWrap(m[2] as NostrEvent);
      else if (m[0] === "OK" && typeof m[1] === "string") {
        const w = c.waiting.get(m[1]);
        if (w) c.waiting.delete(m[1]), w(m[2] === true, String(m[3] ?? ""));
      } else if (m[0] === "AUTH" && typeof m[1] === "string") {
        c.authing = true;
        void signIn(c, m[1]).then((sent) => {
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
      c.open = false;
      c.authing = false;
      c.authed = false;
      c.ws = null;
      for (const w of c.waiting.values()) w(false, "the relay went");
      c.waiting.clear();
      // Gone from the list (a computer forgotten), or Agents stopped: not tried again.
      if (!running || conns.get(c.url) !== c) return;
      c.tries++;
      c.timer = setTimeout(() => connect(c), Math.min(60_000, 1000 * 2 ** Math.min(c.tries, 6)));
      changed();
    };
    ws.onerror = () => {};
  };
  /** True once a sign-in is sent: its OK says how it went. */
  const signIn = async (c: Conn, challenge: string): Promise<boolean> => {
    const me = o.me();
    const vault = me ? await o.vault(me) : null;
    if (!me || !c.ws) return false;
    if (!vault) {
      // Their sign-in address isn't signed in here as them yet (it may be asking them to allow BitPortal again).
      c.refused = "This relay wants you signed in to it, and your sign-in address isn't signed in here yet. Once it is, ask your computers again.";
      changed();
      return false;
    }
    let auth: NostrEvent;
    try {
      auth = await vault.sign({ kind: 22242, created_at: sec(), tags: [["relay", c.url], ["challenge", challenge.slice(0, 256)]], content: "" });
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
        put(c.ws, ["REQ", sub, { kinds: [WRAP_KIND], "#p": [me], since: sec() - WRAPS_BACK_S }]);
      }
      changed();
    });
    return put(c.ws, ["AUTH", auth]);
  };
  const sync = (): void => {
    const want = new Set<string>();
    if (running && o.me() && (o.ready?.() ?? true)) for (const h of o.hosts()) for (const r of relaysOf(h)) want.add(r);
    for (const [url, c] of conns) {
      if (want.has(url)) continue;
      conns.delete(url);
      if (c.timer) clearTimeout(c.timer);
      c.ws?.close();
    }
    for (const url of want) {
      if (conns.has(url)) continue;
      const c: Conn = { url, ws: null, open: false, refused: "", tries: 0, authing: false, authed: false, waiting: new Map(), timer: null };
      conns.set(url, c);
      connect(c);
    }
  };
  const publish = (urls: string[], wrap: NostrEvent): Promise<number> =>
    Promise.all(
      urls.map(
        (url) =>
          new Promise<boolean>((done) => {
            const c = conns.get(url);
            if (!c?.ws || !c.open) return done(false);
            const t = setTimeout(() => (c.waiting.delete(wrap.id), done(false)), 15_000);
            let again = true;
            const heard = (ok: boolean, why: string): void => {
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
            if (!put(c.ws, ["EVENT", wrap])) (clearTimeout(t), c.waiting.delete(wrap.id), done(false));
          }),
      ),
    ).then((took) => took.filter(Boolean).length);
  const waitOpen = async (urls: string[], ms = 5000): Promise<void> => {
    const end = now() + ms;
    while (now() < end && !urls.some((u) => conns.get(u)?.open && !conns.get(u)?.authing)) await new Promise((r) => setTimeout(r, 100));
  };

  // ---- Commands ----
  const command = async (host: AgentHost, verb: AgentVerb, content: Record<string, unknown>, session: string | null): Promise<{ ok: boolean; said: string }> => {
    const me = o.me();
    if (!me) return { ok: false, said: "Sign in first." };
    const vault = await o.vault(me);
    if (!vault) return { ok: false, said: "Your sign-in address hasn't let BitPortal send private messages to your computers yet." };
    const rumor = buildCommand({ from: me, to: host.pubkey, verb, content, now: sec(), nonce: newNonce(o.random) });
    if (!rumor) return { ok: false, said: "That couldn't be written." };
    let wrap: NostrEvent | null;
    try {
      const seal = await vault.sign(sealTemplate(await vault.sealTo(host.pubkey, JSON.stringify(rumor)), sec()));
      if (seal.pubkey !== me) return { ok: false, said: "Your sign-in address signed it as someone else." };
      wrap = wrapSeal(seal, host.pubkey, { now: sec() });
    } catch {
      return { ok: false, said: "Your sign-in address wouldn't send it." };
    }
    if (!wrap) return { ok: false, said: "That couldn't be sent privately." };
    sent.set(rumor.id, { host: host.pubkey, session, verb });
    const urls = relaysOf(host);
    await waitOpen(urls);
    const took = await publish(urls, wrap);
    return took ? { ok: true, said: "" } : { ok: false, said: `None of ${host.name}'s relays took it. Is one of them reachable from here?` };
  };
  const hostBy = (pubkey: string) => o.hosts().find((h) => h.pubkey === pubkey) ?? null;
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
        await command(h, "list", { watch: WATCH_S }, null);
      }),
    );
  };
  let ticker: ReturnType<typeof setInterval> | null = null;

  return {
    computers: () =>
      o.hosts().map((host) => {
        const st = states.get(host.pubkey);
        const cs = relaysOf(host).map((u) => conns.get(u));
        const trouble = !cs.length ? "No relay to reach it on." : cs.some((c) => c?.open && !c.refused) ? "" : (cs.find((c) => c?.refused)?.refused ?? (cs.some((c) => c?.open) ? "" : "Its relays can't be reached just now. They are tried again."));
        return { host, state: st?.state ?? null, heardAt: st?.heardAt ?? 0, trouble };
      }),
    lines: (host, session) => {
      const k = keyOf(host, session);
      const r = record.get(k);
      // The visitor's own words, once the session's record has them: shown once, from the record. Words its record
      // doesn't have (still queued, or not taken) stay as this page sent them.
      const said = new Set((r?.lines ?? []).filter((l) => l.who === "user").map((l) => l.text));
      const mine = (lineMap.get(k) ?? []).filter((l) => l.who !== "you" || !said.has(l.text));
      const all = [...(r?.lines ?? []), ...mine].map((l, i) => ({ l, i })).sort((x, y) => x.l.at - y.l.at || x.i - y.i).map((x) => x.l);
      return r?.waiting ? [...all, r.waiting] : all;
    },
    asks: (host, session) => record.get(keyOf(host, session))?.asks ?? null,
    session: (host, session) => states.get(host)?.state.sessions.find((s) => s.id === session) ?? null,
    asking: () => [...states.entries()].filter(([h]) => hostKeys().has(h)).reduce((n, [, s]) => n + s.state.sessions.filter((x) => x.state === "asks").length, 0),
    offers: () => [...offered.values()].filter((x) => !hostKeys().has(x.pubkey) && !ignored.has(x.pubkey)),
    ignore: (pubkey) => {
      ignored.add(pubkey);
      offered.delete(pubkey);
      changed();
    },
    list,
    open: async (host, session) => {
      const h = hostBy(host);
      if (!h) return;
      lookedAt = now();
      // Its record, now and as it changes, for OPEN_S (agents-hosts.md §2, `open`); asked again while it is shown.
      const k = keyOf(host, session);
      following = { key: k, host, session, at: now() };
      if (!openRefused.has(k)) await command(h, "open", { session, for: OPEN_S }, session);
    },
    close: () => {
      following = null;
    },
    send: async (host, session, text) => {
      const h = hostBy(host);
      const words = plainText(text, AGENTS_MOST_TEXT + 1);
      if (!h) return { ok: false, said: "That computer isn't one of yours here any more." };
      if (!words) return { ok: false, said: "Nothing to send." };
      if (words.length > AGENTS_MOST_TEXT) return { ok: false, said: `At most ${AGENTS_MOST_TEXT} characters.` };
      const s = states.get(host)?.state.sessions.find((x) => x.id === session);
      if (s && !s.can.includes("send")) return { ok: false, said: "It can't be sent to from here just now: its computer says why under its name." };
      push(host, session, { who: "you", text: words, at: sec() });
      changed();
      const r = await command(h, "send", { session, text: words }, session);
      if (!r.ok) push(host, session, { who: "note", text: `Not sent: ${r.said}`, at: sec() });
      changed();
      return r;
    },
    wake: async (host, session) => {
      const h = hostBy(host);
      if (!h) return { ok: false, said: "That computer isn't one of yours here any more." };
      push(host, session, { who: "note", text: "You woke it: it reads its messages.", at: sec() });
      changed();
      return command(h, "wake", { session }, session);
    },
    looking: () => {
      const was = lookedAt;
      lookedAt = now();
      if (now() - was > LOOKING_MS) void list();
    },
    onChange: (fn) => {
      fns.add(fn);
      return () => fns.delete(fn);
    },
    start: () => {
      running = !!o.me();
      sync();
      ticker ??= setInterval(() => {
        if (!running || now() - lookedAt > LOOKING_MS) return;
        const f = following;
        if (f && now() - f.at >= REOPEN_MS && !openRefused.has(f.key)) {
          f.at = now();
          const h = hostBy(f.host);
          if (h) void command(h, "open", { session: f.session, for: OPEN_S }, f.session);
        }
        for (const h of o.hosts()) if (now() - (listedAt.get(h.pubkey) ?? 0) >= RELIST_MS) void list(h.pubkey);
      }, 5_000);
      changed();
    },
    stop: () => {
      running = false;
      sync();
      if (ticker) clearInterval(ticker);
      ticker = null;
      states.clear();
      lineMap.clear();
      record.clear();
      messagesAt.clear();
      following = null;
      offered.clear();
      changed();
    },
  };
}
