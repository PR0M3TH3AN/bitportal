/**
 * The comments waiting to be sent to an agent: laid here by a world in BitPortal's frame, or found in the person's own
 * inbox (comments-inbox.ts), and shown on the card above the message box (agents/comment-card.ts).
 *
 * A world only ever lays one ready. It goes to an agent by a press on that card and by nothing else, exactly as it was
 * shown: what is kept is the very message that is sent. Of two with the same id the first stays.
 *
 * Kept on this device, sealed, for the account only (sealed-box.ts). What was sent or removed is written down in a
 * sealed record of the account, by id, so that no other device shows it again: before sending as "on its way", then as
 * sent. Two devices that press within the same few seconds can still send it twice, as neither has heard of the other.
 */
import type { NostrEvent } from "@nswp/core";
import { commentMessage, readCommentMessage, takeComment } from "./comment-message.js";
import type { SpatialComment } from "./spatial-comment.js";
import type { sealedBox } from "./sealed-box.js";
import type { SendResult } from "./agents.js";
import type { Vault } from "./sync.js";

export const COMMENTS_RECORD = "bitportal/agents-comments";
const RECORD_KIND = 30078, DAY = 86_400_000;
export const COMMENT_MOST = { site: 20, all: 30, keptMs: 7 * DAY, doneMs: 9 * DAY, done: 400, wraps: 400 } as const;
/** How long another device's "on its way" is waited for. */
const THEIRS_MS = 120_000;
const SOON_MS = 700, UNSURE_MS = 30_000, RECORD_MS = 5 * 60_000;

/** One that waits. `message` is exactly what an agent is sent, and all that is ever shown is read from it. */
export interface Waiting {
  id: string;
  site: string;
  message: string;
  shown: number;
  of: number;
  /** The browser said it came from `site`. Otherwise only the comment says so. */
  proved: boolean;
  /** When it came here, in milliseconds. */
  at: number;
}
/** "back": it wasn't sent after all, or they sent the same one again after removing it. */
export type DoneAs = "going" | "sent" | "removed" | "back";
export type Done = [id: string, as: DoneAs, at: number];
export interface CommentsKept { waiting: Waiting[]; done: Done[]; wraps: string[] }

const HEX = (n: number) => new RegExp(`^[0-9a-f]{${n}}$`);
const ID = HEX(24), WRAP = HEX(64), AS: readonly unknown[] = ["back", "going", "removed", "sent"];
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v.slice(0, 1000) : []);
/** What was done with each: sent is sent, else the latest word on it. None older than nine days, by when nothing can bring it back. */
export function mergeDone(a: readonly Done[], b: readonly Done[], now: number): Done[] {
  const all = new Map<string, Done>();
  const after = (d: Done, was: Done): boolean => {
    if ((d[1] === "sent") !== (was[1] === "sent")) return d[1] === "sent";
    return d[2] > was[2] || (d[2] === was[2] && AS.indexOf(d[1]) > AS.indexOf(was[1]));
  };
  for (const d of [...a, ...b]) {
    const was = all.get(d[0]);
    if (now / 1000 - d[2] < COMMENT_MOST.doneMs / 1000 && (!was || after(d, was))) all.set(d[0], d);
  }
  return [...all.values()].sort((x, y) => x[2] - y[2] || (x[0] < y[0] ? -1 : 1)).slice(-COMMENT_MOST.done);
}
export const readDone = (raw: unknown, now: number): Done[] =>
  list(raw).flatMap((d): Done[] => Array.isArray(d) && typeof d[0] === "string" && ID.test(d[0]) && AS.includes(d[1]) && Number.isSafeInteger(d[2]) && d[2] > 0
    // A clock far ahead would have the last word for good.
    ? [[d[0], d[1] as DoneAs, Math.min(d[2] as number, Math.floor(now / 1000) + 600)]] : []);
const readRecord = (text: string, now: number): Done[] => {
  try { return readDone((JSON.parse(text) as { done?: unknown } | null)?.done, now); } catch { return []; }
};
export function readKept(raw: unknown, now: number): CommentsKept {
  const v = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const waiting = list(v.waiting).flatMap((x): Waiting[] => {
    const w = x as Waiting | null;
    if (!w || typeof w.message !== "string" || typeof w.at !== "number" || !(now - w.at < COMMENT_MOST.keptMs)) return [];
    const read = readCommentMessage(w.message);
    return read?.comment && read.id === w.id ? [{ id: w.id, site: read.comment.site, message: w.message, shown: Number(w.shown) || 0, of: Number(w.of) || 0, proved: w.proved === true, at: w.at }] : [];
  });
  return { waiting, done: mergeDone(readDone(v.done, now), [], now), wraps: list(v.wraps).filter((w): w is string => typeof w === "string" && WRAP.test(w)).slice(-COMMENT_MOST.wraps) };
}

export interface CommentsDeskOptions {
  /** Who Agents is for just now, or null: a guest, or nobody. */
  me(): string | null;
  /** They pressed "Sign out" (session.ts, `signedOutHere`). */
  signedOut(): boolean;
  vault(me: string): Promise<(Vault & { relayAuth?(relay: string, challenge: string): Promise<NostrEvent> }) | null>;
  box: ReturnType<typeof sealedBox<CommentsKept>>;
  /** The account's own record of what was sent or removed, where its settings are kept. */
  record: {
    /** The newest there is, or null. Throws where nobody answered. */
    fetch(me: string): Promise<NostrEvent | null>;
    put(note: NostrEvent): Promise<boolean>;
  };
  /** One page of the browser at a time sends: undefined at once where another is. */
  alone?<T>(work: () => Promise<T>): Promise<T | undefined>;
  now?(): number;
}
/** The chat it goes to. */
export interface CommentTarget {
  send(message: string): Promise<SendResult>;
  /** Where the message is now: "has" once the computer has it, "turn" where it waits there behind the agent's own work. */
  step(line: string): "has" | "turn" | "failed" | "unsure" | null;
  onChange(fn: () => void): () => void;
}
/** How the sending of one stands, in words for the card. `busy`: nothing can be pressed. */
export interface Going { said: string; busy: boolean }

// mergeDone replaces the list on every change. Index a snapshot only while
// it is held, so a change of account cannot retain the previous history.
export function doneLookup() {
  const snapshots = new WeakMap<readonly Done[], Map<string, Done>>();
  return (rows: readonly Done[], id: string): Done | undefined => {
    let byId = snapshots.get(rows);
    if (!byId) {
      byId = new Map();
      // Keep the first occurrence, like find(), even for unmerged rows.
      for (let i = rows.length - 1; i >= 0; i--) {
        const row = rows[i]!;
        byId.set(row[0], row);
      }
      snapshots.set(rows, byId);
    }
    return byId.get(id);
  };
}

export function commentsDesk(o: CommentsDeskOptions) {
  const now = o.now ?? Date.now, sec = () => Math.floor(now() / 1000);
  const alone = o.alone ?? (async <T>(work: () => Promise<T>): Promise<T | undefined> =>
    navigator.locks ? navigator.locks.request(COMMENTS_RECORD, { ifAvailable: true }, (lock) => (lock ? work() : undefined)) as Promise<T | undefined> : work());
  const fns = new Set<() => void>();
  const none = (): CommentsKept => ({ waiting: [], done: [], wraps: [] });
  /** `kept` is what is on the device. `loose` is in this page's memory alone: a guest's, or one that couldn't be put there. */
  let of: string | null | undefined, kept = none(), loose: { one: Waiting; owner: string | null; guest: boolean; along?: true; failed?: true }[] = [], epoch = 0;
  let forgotten = false, loading: Promise<unknown> = Promise.resolve();
  let checked = false, checkedAt = -Infinity, unsaid = false, checking: Promise<boolean> | null = null, more = false, notice = "", noticed: ReturnType<typeof setTimeout> | undefined;
  const going = new Map<string, Going>(), mine = new Set<string>(), wrote = new Map<string, number>(), watches = new Set<() => void>();
  const changed = () => { for (const fn of [...fns]) fn(); };
  const say = (words: string): void => {
    notice = words;
    clearTimeout(noticed);
    if (words) noticed = setTimeout(() => { notice = ""; changed(); }, 8_000);
    changed();
  };

  const lookup = doneLookup();
  const doneOf = (id: string): Done | undefined => lookup(kept.done, id);
  const over = (id: string): boolean => ["sent", "removed"].includes(doneOf(id)?.[1] ?? "");
  const all = (): Waiting[] => [...kept.waiting, ...loose.filter((w) => w.owner === of && !kept.waiting.some((k) => k.id === w.one.id)).map((w) => w.one)]
    .filter((w) => !over(w.id) && now() - w.at < COMMENT_MOST.keptMs).sort((a, b) => a.at - b.at || (a.id < b.id ? -1 : 1));
  /** Changes what is on the device, and what this page knows with it. Where it can't be, this page alone remembers. */
  async function change(fn?: (k: CommentsKept) => void): Promise<boolean> {
    const me = of, at = epoch;
    if (!me) return fn?.(kept), false;
    const got = await o.box.use(me, fn && ((k) => {
      // What this page knows and couldn't write down before goes with it.
      k.done = mergeDone(k.done, kept.done, now());
      fn(k);
      k.waiting = k.waiting.filter((w) => !["sent", "removed"].includes(lookup(k.done, w.id)?.[1] ?? ""));
    }));
    if (at !== epoch) return false;
    if (got) got.done = mergeDone(got.done, kept.done, now()), (kept = got);
    else fn?.(kept);
    changed();
    return !!got;
  }
  const mark = (id: string, as: DoneAs) => (k: CommentsKept): void => {
    // Always later than the last word on it, whatever the clock says.
    k.done = mergeDone(k.done, [[id, as, Math.max(sec(), (k.done.find((d) => d[0] === id)?.[2] ?? 0) + 1)]], now());
  };

  /** Hears what other devices did, and tells them what was done here. False where the record can't be read, or not written. */
  function record(tell: boolean): Promise<boolean> {
    const before = checking ?? Promise.resolve(true);
    const run = before.then(async () => {
      const me = of, at = epoch;
      if (!me) return false;
      const vault = await o.vault(me);
      if (!vault || at !== epoch) return false;
      const note = await o.record.fetch(me);
      const theirs = (note ? readRecord(await vault.open(note), now()) : []).map((d): Done => {
        // Tried here a moment ago, and it didn't go; another device is sending it by now. That is the newer word.
        const here = doneOf(d[0]);
        return d[1] === "going" && wrote.get(d[0]) !== d[2] && here?.[1] === "back" && here[2] - d[2] <= 5 ? [d[0], "going", here[2] + 1] : d;
      });
      if (at !== epoch) return false;
      checkedAt = now();
      await change(theirs.length ? (k) => { k.done = mergeDone(k.done, theirs, now()); } : undefined);
      const ours = mergeDone(kept.done, theirs, now());
      if (at !== epoch) return false;
      if (!tell && !unsaid) return true;
      if (JSON.stringify(ours) === JSON.stringify(mergeDone(theirs, [], now()))) return !(unsaid = false);
      const sealed = await vault.seal(JSON.stringify({ v: 1, done: ours }));
      const signed = await vault.sign({ kind: RECORD_KIND, created_at: Math.max(sec(), (note?.created_at ?? 0) + 1), tags: [["d", COMMENTS_RECORD]], content: sealed });
      const ok = at === epoch && await o.record.put(signed);
      if (at === epoch) unsaid = !ok;
      return ok;
    }).catch(() => false).finally(() => {
      if (checking === run) checking = null;
      if (!checked) (checked = true), changed();
    });
    checking = run;
    return run;
  }

  /** Whose it all is, looked at again: called before anything is taken in or shown. */
  function who(): void {
    const me = o.me(), signedOut = !me && o.signedOut();
    if (signedOut && !forgotten) {
      o.box.forget();
      loose = [];
    }
    forgotten = signedOut;
    if (me === of) return;
    epoch++;
    if (!me && !signedOut) o.box.lock();
    // A guest's go on with them into the account they sign in to, on this page alone, but for one they signed in to send
    // (`along`): that one is kept as their own are, at the next look. One account's never into another.
    if (me) loose = loose.filter((w) => w.owner === null || w.owner === me).map((w) => ({ ...w, owner: me, ...(w.guest && !w.along ? {} : { guest: false, failed: true as const }) }));
    of = me;
    kept = none();
    checked = more = unsaid = false;
    checkedAt = -Infinity;
    checking = null;
    for (const stop of [...watches]) stop();
    going.clear();
    mine.clear();
    loading = me ? change() : Promise.resolve();
    say("");
  }

  async function add(raw: SpatialComment, proved: boolean, sentAt: number, wraps: string[] = []): Promise<"kept" | "full" | "no"> {
    who();
    const me = of ?? null, at = epoch, comment = takeComment(raw), written = comment && await commentMessage(comment, { came: { pressed: "BitAgents", proved } });
    // What was done with it before is on the device: a moment for that, and no more, as a world waits for its answer.
    await Promise.race([loading, new Promise((go) => setTimeout(go, SOON_MS))]);
    if (!comment || !written || at !== epoch) return "no";
    const { id, site } = comment;
    const seen = (k: CommentsKept): void => { k.wraps = [...new Set([...k.wraps, ...wraps])].slice(-COMMENT_MOST.wraps); };
    const done = doneOf(id);
    // Sent is sent. One they removed comes back only where they pressed Send in the world again after that.
    if (done?.[1] === "sent" || (done?.[1] === "removed" && sentAt <= done[2])) {
      if (wraps.length) await change(seen);
      return "kept";
    }
    const here = all();
    if (here.some((w) => w.id === id)) {
      if (wraps.length) await change(seen);
      return "kept";
    }
    if (here.length >= COMMENT_MOST.all || here.filter((w) => w.site === site).length >= COMMENT_MOST.site) {
      more = true;
      changed();
      return "full";
    }
    const one: Waiting = { id, site, message: written.message, shown: written.shown, of: written.of, proved, at: now() };
    // In this page's memory at once, and on the device after the world has its answer.
    const held = { one, owner: me, guest: !me };
    loose.push(held);
    const back = done?.[1] === "removed";
    if (back) mark(id, "back")(kept), (unsaid = true);
    changed();
    if (!me) return "kept";
    const keep = change((k) => {
      if (!k.waiting.some((w) => w.id === id)) k.waiting.push(one);
      seen(k);
    }).then((ok) => tookIn([held], ok));
    if (!proved) await keep;
    return "kept";
  }

  function tookIn(those: typeof loose, ok: boolean): void {
    if (ok) loose = loose.filter((w) => !those.includes(w));
    else for (const w of those) w.failed = true;
    changed();
  }

  function settle(id: string, as: "sent" | "removed", words = ""): void {
    going.delete(id);
    mine.delete(id);
    loose = loose.filter((w) => w.one.id !== id);
    more = false;
    mark(id, as)(kept);
    unsaid = true;
    say(words);
    void change((k) => { k.waiting = k.waiting.filter((w) => w.id !== id); }).then(() => record(true));
  }
  function stand(id: string, said: string, busy = false): void {
    going.set(id, { said, busy });
    changed();
  }
  /** Not sent after all: it waits as before, here and on every device. */
  function unsent(id: string, said: string): void {
    mine.delete(id);
    if (doneOf(id)?.[1] === "going") {
      unsaid = true;
      void change(mark(id, "back")).then(() => record(true));
    }
    stand(id, said);
  }
  /** Follows it until the computer says it has it. */
  function watch(id: string, line: string, target: CommentTarget, sure: boolean, about = ""): void {
    let off = () => {}, late: ReturnType<typeof setTimeout> | undefined;
    const stop = () => { off(); clearTimeout(late); watches.delete(stop); };
    const look = () => {
      const step = target.step(line);
      if (step === "has" || step === "turn") stop(), settle(id, "sent", step === "turn" ? "Waiting its turn" : about ? `Sent. ${about}` : "Sent");
      else if (step === "failed") stop(), unsent(id, "Not sent. The note in the chat says why.");
      else if (step === null) stop(), stand(id, UNSURE);
    };
    watches.add(stop);
    off = target.onChange(look);
    if (sure) late = setTimeout(() => stand(id, UNSURE), UNSURE_MS);
    look();
  }

  return {
    onChange(fn: () => void): () => void { fns.add(fn); return () => void fns.delete(fn); },
    who,
    /** A world in BitPortal's frame laid one ready, and the browser said where it came from. "full": no more is kept from there. */
    lay: (comment: SpatialComment): Promise<"kept" | "full" | "no"> => add(comment, true, sec()),
    /** One of their own, from their inbox: when they sent it, and what it came in. Nobody proved which site it was made on. */
    found: (me: string, comment: SpatialComment, sentAt: number, wraps: string[]): Promise<"kept" | "full" | "no"> =>
      me === o.me() ? add(comment, false, sentAt, wraps) : Promise.resolve("no" as const),
    known: (wrap: string): boolean => kept.wraps.includes(wrap),
    /** Those that wait, the oldest first. None before other devices have been heard, or couldn't be. */
    waiting: (): Waiting[] => (o.me() !== of || (of && !checked) ? [] : all()),
    /** One of them, also before other devices have been heard: sending asks them first. */
    find: (id: string): Waiting | null => (o.me() === of && all().find((w) => w.id === id)) || null,
    /** Whether it went to an agent, as far as this device has heard. */
    sent: (id: string): boolean => o.me() === of && doneOf(id)?.[1] === "sent",
    /** Whether it is kept in this page's memory alone, and goes with it. */
    fleeting: (id: string): boolean => loose.some((w) => w.one.id === id && (w.guest || !!w.failed)),
    /** A guest pressed "Sign in" for this one: it is kept for whoever they are then. */
    along(id: string): void { for (const w of loose) if (w.one.id === id && w.guest && w.owner === null) w.along = true; },
    /** Whether more came than are kept. */
    more: (): boolean => more,
    notice: (): string => notice,
    sending: (): boolean => [...going.values()].some((g) => g.busy),
    going(id: string): Going | undefined {
      const here = going.get(id), done = doneOf(id);
      if (here || done?.[1] !== "going") return here;
      return now() - done[2] * 1000 < THEIRS_MS ? { said: "On its way from another page or device…", busy: true } : { said: UNSURE, busy: false };
    },
    /** They are looking at Agents. */
    look(): void {
      who();
      if (!of) return;
      const those = loose.filter((w) => w.owner === of && w.failed && !w.guest);
      if (those.length) void change((k) => { for (const { one } of those) if (!k.waiting.some((w) => w.id === one.id)) k.waiting.push(one); }).then((ok) => tookIn(those, ok));
      if (!checking && (unsaid || now() - checkedAt >= RECORD_MS)) void record(false);
    },
    /** What this device has of theirs has been read, or can't be. */
    loaded: (): Promise<unknown> => loading,
    /** Another page of this browser changed what is kept. */
    again(): void { who(); if (of) void change(); },
    remove(id: string): void {
      if (this.going(id)?.busy || !all().some((w) => w.id === id)) return;
      settle(id, "removed");
    },
    /** Their press on "Send here": `message` is what the card showed them, and nothing else is ever sent. */
    async send(id: string, message: string, target: CommentTarget): Promise<void> {
      who();
      const at = epoch, one = all().find((w) => w.id === id);
      if (!one || one.message !== message || this.sending() || this.going(id)?.busy) return;
      stand(id, "Sending…", true);
      const ran = await alone(async () => {
        await change();
        const heard = await record(false);
        if (at !== epoch) return true;
        const done = doneOf(id);
        if (done?.[1] === "sent" || done?.[1] === "removed") return settle(id, done[1], done[1] === "sent" ? "Already sent from another page or device" : "Already removed on another page or device"), true;
        if (done?.[1] === "going" && !mine.has(id) && now() - done[2] * 1000 < THEIRS_MS) return going.delete(id), changed(), true;
        if (!heard) return stand(id, "Not sent. Whether it was sent before couldn’t be checked. Check your connection and try again."), true;
        await change(mark(id, "going"));
        // Somebody else is signed in by now: nothing of this one is theirs.
        if (at !== epoch) return true;
        mine.add(id);
        // Its own word, to be told from another device's.
        wrote.set(id, doneOf(id)![2]);
        unsaid = true;
        const told = await record(true);
        if (at !== epoch) return true;
        if (!told) return unsent(id, "Not sent. It couldn’t be written down that it’s on its way. Check your connection and try again."), true;
        const result = await target.send(message).catch((): SendResult => ({ ok: false, said: "" }));
        if (at !== epoch) return true;
        if (result.ok && !result.line) settle(id, "sent", "Sent");
        else if (result.line && result.step !== "failed" && result.step !== "silent") {
          if (!result.ok) stand(id, UNSURE);
          watch(id, result.line, target, result.ok, result.about);
        } else if (!result.ok && !result.said) stand(id, UNSURE);
        else unsent(id, `Not sent. ${result.said}`);
        return true;
      });
      if (ran === undefined && at === epoch) stand(id, "Another page is sending one. Try again in a moment.");
    },
    /** A chat's record has it: it was sent, whatever this device had heard. */
    inRecord(id: string): void {
      if (all().some((w) => w.id === id) && !this.sending()) settle(id, "sent");
    },
  };
}
const UNSURE = "Not confirmed. It may have arrived: look at the chat before you send it again.";
export type CommentsDesk = ReturnType<typeof commentsDesk>;
