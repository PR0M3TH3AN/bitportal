// Another AI goes on with a chat: what they chose, what their computer says before the press, and the press itself until
// it is known how it went. Nothing starts before Send, and one press never starts two: each has an id of its own, and
// asking again with it starts nothing (nswp-agents D415). The page, the menu and the headset only show what stands here.
import type { Agents } from "./agents.js";
import { isSessionId, plainWords } from "./agents-format.js";
import { fromTime } from "./agent-time.js";
import { beforeWords, eitherWords, endedWords, moreWords, otherOf, readLeaves, staysSo, stepWords, whyMore, whyWords, type Kind, type Leaves } from "./agents-switch-words.js";

export const MOVES_KEY = "bitportal:agents-moves";
const KEPT_MS = 30 * 86_400_000, MOST = 20, LEAVES_MS = 15_000, STALE_MS = 5_000, SILENT_MS = 20_000, LOOK_MS = 10_000, SLOW_MS = 60_000, SAY_SILENT_MS = 60_000;

/** One press. Kept on this device until it is known how it went: ids alone, never a word of theirs. `freed`: its first
 *  turn failed and nothing was changed, and whoever keeps the words is still to put them back in the box. */
interface Move { id: string; owner: string; host: string; from: string; kind: Kind; at: number; to?: string; back?: true; freed?: true }
/** `quiet`: since when the computer has said nothing to it. `answered`: it has said something to it at least once. */
interface Live extends Move { quiet: number; answered?: true; step: "sent" | "preparing" | "looking" | "first"; text: string; looks: number; timer?: ReturnType<typeof setTimeout> }
/** What became of a press. "failed": it never began. "freed": the first turn failed, and the old chat has it again.
 *  "changed": it failed, and the new one keeps it. "ended": all is well, and nothing is waited for any more. */
export interface Outcome { id: string; state: "on" | "failed" | "freed" | "changed" | "ended"; host: string; from: string; kind: Kind; to?: string; words: string; text: string }

export interface SwitchOptions {
  agents: Pick<Agents, "ask" | "computers" | "session" | "takeover">;
  owner(): string | null;
  changed(): void;
  done(o: Outcome): void;
  storage?: Pick<Storage, "getItem" | "setItem">;
  now?(): number;
  uuid?(): string;
}
const keyOf = (host: string, id: string) => host + "/" + id;

export function switcher(o: SwitchOptions) {
  const now = o.now ?? Date.now, uuid = o.uuid ?? (() => crypto.randomUUID());
  const store = () => o.storage ?? localStorage;
  /** Where they chose the other AI, and what the computer said to it: undefined while it is asked, null for no answer. */
  const chosen = new Map<string, { at: number; seen: string; leaves?: Leaves | null; asking: boolean }>();
  /** Why the last press didn't begin, until they choose or press again. */
  const refused = new Map<string, { words: string; either?: string; more?: string[]; freed?: true }>();
  const live = new Map<string, Live>();
  let account: string | null = null, known = "";

  function kept(): Move[] {
    try {
      const all = JSON.parse(store().getItem(MOVES_KEY) ?? "[]") as Move[];
      return Array.isArray(all) ? all.filter((m) => m && isSessionId(m.id) && isSessionId(m.from) && typeof m.owner === "string" && typeof m.host === "string" &&
        (m.kind === "claude" || m.kind === "codex") && typeof m.at === "number" && now() - m.at < KEPT_MS && (m.to === undefined || isSessionId(m.to))) : [];
    } catch { return []; }
  }
  const keep = (m: Move | null, id: string) => {
    try {
      const rest = kept().filter((x) => x.id !== id);
      store().setItem(MOVES_KEY, JSON.stringify([...rest, ...(m ? [{ id: m.id, owner: m.owner, host: m.host, from: m.from, kind: m.kind, at: m.at, ...(m.to ? { to: m.to } : {}), ...(m.back ? { back: true } : {}), ...(m.freed ? { freed: true } : {}) }] : [])].slice(-MOST)));
    } catch { /* a private window: known until the page goes */ }
  };
  const computer = (host: string) => o.agents.computers().find((c) => c.host.pubkey === host && c.host.owner === o.owner());

  /** The other AI, where this computer can let it go on with this chat; "" where not. */
  function offered(host: string, id: string): Kind | "" {
    const s = o.agents.session(host, id);
    return s && !s.unavailable && !s.goesOn && !!o.agents.takeover && computer(host)?.switches ? otherOf(s.kind) : "";
  }
  /** What the answer depends on: asked again when it changes. */
  const seenOf = (host: string, id: string) => { const s = o.agents.session(host, id); return s ? JSON.stringify([s.state, s.where, s.can]) : ""; };
  async function check(host: string, id: string) {
    const key = keyOf(host, id), c = chosen.get(key), v = computer(host);
    if (!c || c.asking || !v) return;
    c.asking = true, c.at = now(), c.seen = seenOf(host, id);
    const r = await o.agents.ask(v.host, "leaves", { session: id }, LEAVES_MS).catch(() => null);
    if (chosen.get(key) !== c) return;
    c.asking = false;
    c.leaves = r?.answered ? readLeaves(r.content) : null;
    o.changed();
  }
  const moving = (host: string, id: string) => [...live.values()].find((m) => m.host === host && m.from === id && m.step !== "first");

  function settle(m: Live, state: Outcome["state"], words = "") {
    clearTimeout(m.timer);
    if (!live.delete(m.id)) return;
    // Noted until the words are back in the box (`putBack`): the page that pressed may be closed, or the box full.
    keep(state === "freed" || state === "failed" ? { ...m, freed: true } : null, m.id);
    o.done({ id: m.id, state, host: m.host, from: m.from, kind: m.kind, ...(m.to ? { to: m.to } : {}), words, text: m.text });
    o.changed();
  }
  /** One of the computer's answers to this press, whenever it comes and however often. */
  function heard(m: Live, c: Record<string, unknown>) {
    if (!live.has(m.id) || m.owner !== o.owner()) return;
    m.quiet = now(), m.answered = true;
    // When its allowance comes back, where the computer knows it: never an hour that is over or makes no sense.
    const hour = Number.isSafeInteger(c.until) && Number(c.until) > now() / 1000 && Number(c.until) < now() / 1000 + 366 * 86400 ? fromTime(Number(c.until), now() / 1000) : "";
    const spent = { ...(hour ? { until: hour } : {}), ...(c.credits === true ? { credits: true } : {}) };
    const delivery = plainWords(c.delivery, 20), why = plainWords(c.why, 300), says = plainWords(c.says, 300), branch = plainWords(c.branch, 120), file = plainWords(c.file, 200);
    if (c.ok === true && delivery === "preparing") { if (m.step !== "first") m.step = "preparing"; wait(m, SLOW_MS); return o.changed(); }
    if (c.ok === true) {
      const fresh = !m.to && isSessionId(c.session);
      if (c.back === true) m.back = true;
      if (fresh) {
        m.to = c.session as string, m.step = "first";
        keep(m, m.id);
        chosen.delete(keyOf(m.host, m.from));
        o.done({ id: m.id, state: "on", host: m.host, from: m.from, kind: m.kind, to: m.to, words: "", text: m.text });
      }
      // How a turn in an app ends isn't heard here. And after a reload, one that isn't working any more is over.
      const s = m.to ? o.agents.session(m.host, m.to) : null;
      if (delivery === "completed" || (c.back === true && !["resume", "exec", ""].includes(plainWords(c.how, 20))) || (!fresh && !!s && s.state !== "working" && s.state !== "asks")) return settle(m, "ended");
      wait(m, SLOW_MS);
      return o.changed();
    }
    if (delivery === "unsure") { if (m.step !== "first") m.step = "looking"; wait(m, LOOK_MS); return o.changed(); }
    if (delivery === "stopped") return settle(m, "ended");
    if (c.free === true || ["no-allowance", "signed-out", "ended-early"].includes(why) && c.changed !== true) {
      const words = endedWords({ why, says, free: true, ...spent }, m.kind);
      chosen.delete(keyOf(m.host, m.from));
      refused.set(keyOf(m.host, m.from), { words, either: eitherWords({ why, says, ...spent }, m.kind), freed: true });
      return settle(m, "freed", words);
    }
    if (m.to && (c.changed === true || delivery === "failed")) {
      const words = endedWords({ why, says, free: false, ...spent, ...(m.back ? { back: true } : {}) }, m.kind);
      refused.set(keyOf(m.host, m.to), { words });
      return settle(m, "changed", words);
    }
    if (m.to) return settle(m, "ended");
    // Nothing began. What was asked about without the words, and is refused for having none, never arrived.
    const words = whyWords({ why: /needs text/.test(why) ? "not-arrived" : why, file }, m.kind);
    refused.set(keyOf(m.host, m.from), { words, more: whyMore({ why, branch }, m.kind) });
    const c0 = chosen.get(keyOf(m.host, m.from));
    if (c0) c0.at = 0, c0.seen = "";
    settle(m, "failed", words);
  }
  /** Asks what became of it, with the same id and without the words: that never starts anything. */
  function wait(m: Live, ms: number) {
    clearTimeout(m.timer);
    m.timer = setTimeout(() => void look(m), m.looks > 20 ? Math.max(ms, SLOW_MS) : ms);
    (m.timer as { unref?(): void }).unref?.();
  }
  async function look(m: Live) {
    if (!live.has(m.id)) return;
    if (m.owner !== o.owner()) return void live.delete(m.id);
    m.looks++;
    if (m.step === "sent") m.step = "looking", o.changed();
    wait(m, LOOK_MS);
    await o.agents.takeover?.(m.host, { id: m.id, session: m.from, kind: m.kind }, (c) => heard(m, c)).catch(() => {});
  }

  return {
    offered,
    /** They chose who answers next. Nothing starts by that. */
    choose(host: string, id: string, other: boolean) {
      const key = keyOf(host, id);
      refused.delete(key);
      chosen.delete(key);
      if (other && offered(host, id)) chosen.set(key, { at: 0, seen: "", asking: false }), void check(host, id);
      o.changed();
    },
    chosen: (host: string, id: string): Kind | "" => (chosen.has(keyOf(host, id)) ? offered(host, id) : ""),
    /** Whether a press is under way whose end isn't known: no second one until then. */
    busy: (host: string, id: string): boolean => !!moving(host, id),
    /** Something chosen, or a press whose words could still come back: no time to load the page again by itself. */
    any: (): boolean => chosen.size > 0 || [...live.values()].some((m) => !!m.text),
    /** Whether their computer has answered the press under way: from then on it goes on without this page. */
    taken: (host: string, id: string): boolean => !!moving(host, id)?.answered,
    /** The press under way whose end isn't known: its id, or "". */
    press: (host: string, id: string): string => moving(host, id)?.id ?? "",
    /** Whether Send may let it go on now. */
    ready: (host: string, id: string): boolean => !moving(host, id) && !!offered(host, id) && !!chosen.get(keyOf(host, id))?.leaves?.ok,
    /** What to read above the box, in this order; none for nothing. `spent`: the one that answers now has run out as well. */
    words(host: string, id: string, spent = false): string[] {
      const key = keyOf(host, id), m = [...live.values()].find((x) => x.host === host && x.from === id), c = chosen.get(key), to = m?.kind ?? offered(host, id);
      if (m) return [m.step === "looking" ? now() - m.quiet > SAY_SILENT_MS ? stepWords.silent : stepWords.looking(m.kind) : stepWords.sent(m.kind)];
      if (!c || !to) { const no = refused.get(key); return no ? [spent && no.either || no.words] : []; }
      if (!c.asking && c.leaves !== null && (c.seen !== seenOf(host, id)) && now() - c.at > STALE_MS) void check(host, id);
      const no = refused.get(key)?.words;
      const say = c.leaves === undefined ? [stepWords.checking(to)] : c.leaves === null ? [stepWords.noCheck(to)] : c.leaves.ok ? beforeWords(c.leaves, to) : [whyWords(c.leaves, to)];
      return no && no !== say[0] ? [no, ...(c.leaves?.ok ? [] : say)] : say;
    },
    /** What stands behind "More" beside them. */
    more(host: string, id: string): string[] {
      const key = keyOf(host, id), l = chosen.get(key)?.leaves, to = offered(host, id);
      return moving(host, id) ? [] : l && to ? moreWords(l, to) : refused.get(key)?.more ?? [];
    },
    /** Why the other one can't go on here, where only they can change that: "" for anything that passes by itself. */
    stays: (host: string, id: string): { why: string; file: string } | null => {
      const l = chosen.get(keyOf(host, id))?.leaves;
      return l && !l.ok && staysSo(l.why) ? { why: l.why, file: l.file } : null;
    },
    /** The last press gave the chat back, and nothing was changed. */
    gaveBack: (host: string, id: string): boolean => !chosen.has(keyOf(host, id)) && !!refused.get(keyOf(host, id))?.freed,
    /** What is known of a press whose words are kept: still open, failed with nothing changed, or over. */
    left(press: string): { state: "open" | "freed" | "over"; kind: Kind; to?: string } {
      const m = kept().find((x) => x.id === press) ?? live.get(press);
      return { state: !m ? "over" : m.freed ? "freed" : "open", kind: m?.kind ?? "codex", ...(m?.to ? { to: keyOf(m.host, m.to) } : {}) };
    },
    /** Its words are back in the box. */
    putBack: (press: string): void => keep(null, press),
    /** Why the last press didn't hold, still to be read: with a way back beside it, where the other one kept the chat. */
    trouble: (host: string, id: string): boolean => refused.has(keyOf(host, id)) && !chosen.has(keyOf(host, id)),
    /** They have read it and go on. */
    read(host: string, id: string) { refused.delete(keyOf(host, id)); },
    /** Their press on Send: its id, or "" where it can't go now. */
    go(host: string, id: string, text: string): string {
      const kind = offered(host, id), owner = o.owner(), key = keyOf(host, id);
      if (!owner || !kind || moving(host, id) || !chosen.get(key)?.leaves?.ok || !text.trim()) return "";
      refused.delete(key);
      const m: Live = { id: uuid(), owner, host, from: id, kind, at: now(), step: "sent", text, looks: 0, quiet: now() };
      live.set(m.id, m);
      keep(m, m.id);
      wait(m, SILENT_MS);
      o.changed();
      // As far as the chat itself was allowed to go: the computer never gives more than that, nor more than its owner set.
      void o.agents.takeover!(host, { id: m.id, session: id, kind, text, autonomy: "auto" }, (c) => heard(m, c)).then((r) => {
        // It never left this device, or no relay took it.
        if (!r.ok && live.has(m.id) && m.step === "sent") { refused.set(key, { words: r.said || whyWords({ why: "not-arrived" }, kind) }); settle(m, "failed", r.said); }
      }, () => {});
      return m.id;
    },
    /** Presses of an earlier page whose end isn't known yet: asked about, never pressed again. Also after a sign-in. */
    resume() {
      const owner = o.owner();
      const sees = JSON.stringify([owner, o.agents.computers().filter((c) => c.switches && c.host.owner === owner).map((c) => c.host.pubkey)]);
      if (sees === known) return;
      known = sees;
      if (owner !== account) { for (const m of live.values()) clearTimeout(m.timer); live.clear(), chosen.clear(), refused.clear(), account = owner; }
      if (!owner) return;
      for (const k of kept()) {
        if (k.owner !== owner || k.freed || live.has(k.id) || !computer(k.host)?.switches) continue;
        // Two pages at once, or a press a moment ago here: each of them only asks.
        const m: Live = { ...k, step: k.to ? "first" : "looking", text: "", looks: 0, quiet: now() };
        live.set(m.id, m);
        void look(m);
      }
    },
  };
}
