/**
 * The board as this device has it: the newest copy a computer of theirs left on BitRelay, and what they wrote that no
 * computer has confirmed yet.
 *
 * None of their words may be lost. Each stands on this device, sealed, before it is sent; it waits on the relay for up to
 * seven days, goes again after six, and leaves this device only once the board's own copy says it was taken. A computer
 * that gets it twice counts it once (nswp-agents D440). A sign-out takes nothing with it: only they can open it again.
 */
import type { NostrEvent } from "@nswp/core";
import type { Vault } from "./sync.js";
import type { sealedBox } from "./sealed-box.js";
import { BOARD_D, BOARD_KIND, SHELF_DS, cardOf, isEntryId, newEntry, readCard, readCopy, readShelf, titleOf, till, when, withMine, withShelves, type Board, type Shelf, type Card, type Entry, type Move } from "./board.js";

const DAY = 86400;
export const UNDO_MS = 10_000;
/** A message waits seven days on the relay. After six it goes again, so that there is always one. */
const AGAIN_S = 6 * DAY, RETRY_MS = 30_000, LOOK_MS = 60_000;
/** How long one that a computer confirmed is kept, where no copy ever says so. */
const DONE_S = 60 * DAY;

export interface KeptEntry extends Entry {
  /** Not before then, in milliseconds: a move can be taken back until it goes. */
  hold?: number;
  /** When it last went out, in seconds. */
  sent?: number;
  /** A computer's answer: "done", "late" or "gone". */
  how?: string;
  /** Refused for good, in the computer's words: it stays here to be read. */
  why?: string;
  /** A computer has it and can't write it before then, in seconds: BitRelay's day is used up. */
  later?: number;
}
/** `draft`: words typed as a new request and not added yet. `project`: the one chosen last for a new request. */
export interface BoardKept { entries: KeptEntry[]; draft?: string; project?: string }
const str = (v: unknown, n: number): string => (typeof v === "string" ? v.slice(0, n) : "");
export function readKeptBoard(raw: unknown): BoardKept {
  const all = (raw as { entries?: unknown } | null)?.entries, draft = str((raw as { draft?: unknown } | null)?.draft, 20_000), project = str((raw as { project?: unknown } | null)?.project, 40);
  return { ...(draft ? { draft } : {}), ...(project ? { project } : {}), entries: (Array.isArray(all) ? all : []).flatMap((v): KeptEntry[] => {
    const e = v as KeptEntry | null;
    if (!e || !isEntryId(e.entry) || !Number.isSafeInteger(e.at) || !["add", "proposed", "ready", "done"].includes(e.op) || !/^[0-9a-f]{12}$/.test(e.id)) return [];
    if (e.op === "add" && !(e.item && typeof e.item.title === "string" && typeof e.item.said === "string")) return [];
    return [e];
  }) };
}

export interface BoardDeskOptions {
  me(): string | null;
  vault(me: string): Promise<Vault | null>;
  box(me: string): ReturnType<typeof sealedBox<BoardKept>>;
  /** The newest copies on BitRelay by these computers, or null where it didn't answer. */
  fetch(me: string, computers: string[]): Promise<NostrEvent[] | null>;
  /** Their computers' keys: nobody else's copy is read. */
  computers(): string[];
  /** Asks a computer that is on: a card's whole words, or the board as it stands now. null where none answered. */
  ask?(content: Record<string, unknown>): Promise<Record<string, unknown> | null>;
  /** Leaves an entry for each of them. True once a relay has one. */
  leave(content: Record<string, unknown>): Promise<boolean>;
  /** They pressed "Sign out": the copy leaves this device. What only this device has stays, sealed. */
  signedOut?(): boolean;
  storage?: Pick<Storage, "getItem" | "setItem" | "removeItem">;
  now?(): number;
}
export type BoardDesk = ReturnType<typeof boardDesk>;
const COPY_KEY = "bitportal:agents-board-copy";

export function boardDesk(o: BoardDeskOptions) {
  const now = o.now ?? Date.now, sec = (): number => Math.floor(now() / 1000);
  const storage = o.storage ?? localStorage;
  const fns = new Set<() => void>();
  let of: string | null = null, epoch = 0, box: ReturnType<BoardDeskOptions["box"]> | null = null;
  let own: Board | null = null, board: Board | null = null, copyId = "", entries: KeptEntry[] = [], kept = true, loaded = false, looked = 0, answered = false;
  let draft = "", project = "", loading: Promise<void> | null = null;
  let sending: Promise<void> | null = null, timer: ReturnType<typeof setTimeout> | undefined;
  const failed = new Map<string, number>();
  /** The shelves of a large board, by number, and which note each came from. */
  const shelves = new Map<number, Shelf & { note: string }>();
  /** Whole words fetched from a computer, by card, for the card as it stood then. */
  const wholes = new Map<string, { updated: number; body: string; said: string; checks: string[] }>();
  const changed = (): void => { for (const fn of [...fns]) fn(); };

  function who(): boolean {
    const me = o.me();
    if (!me && o.signedOut?.()) for (const key of [COPY_KEY, ...SHELF_DS.map((_, k) => `${COPY_KEY}/${k}`)]) storage.removeItem(key);
    if (me === of) return !!me;
    epoch++;
    of = me;
    box?.lock();
    box = me ? o.box(me) : null;
    own = board = null;
    copyId = "";
    shelves.clear();
    wholes.clear();
    entries = [];
    draft = project = "";
    loading = null;
    failed.clear();
    loaded = answered = false;
    kept = true;
    looked = 0;
    clearTimeout(timer);
    return !!me;
  }
  /** What the copy says was taken is done with here. One that came too late is still said for a day. */
  const settled = (list: KeptEntry[]): KeptEntry[] => list.flatMap((e) => {
    const how = board?.taken.get(e.entry) ?? e.how, age = sec() - (e.sent ?? e.at);
    if (how === "late") return age > DAY ? [] : [{ ...e, how }];
    return board?.taken.has(e.entry) || (e.how && age > DONE_S) ? [] : [e];
  });
  /** Changes what is on this device and what this page knows with it. Where it can't be put there, this page remembers. */
  async function change(fn: (list: KeptEntry[]) => KeptEntry[]): Promise<void> {
    const at = epoch;
    if (!box || !of) return;
    entries = fn(entries);
    changed();
    const mine = entries;
    const got = await box.use(of, (k) => {
      // What this page holds and couldn't put there before goes with it.
      if (!kept) k.entries = [...k.entries, ...mine.filter((e) => !k.entries.some((x) => x.entry === e.entry))];
      k.entries = fn(k.entries);
    });
    if (at !== epoch) return;
    kept = !!got || !entries.length;
    if (got) entries = got.entries;
    changed();
  }
  async function open(note: NostrEvent): Promise<Board | null> {
    const at = epoch, vault = of ? await o.vault(of) : null;
    if (!vault || at !== epoch) return null;
    try { return await readCopy(await vault.open(note)); } catch { return null; }
  }
  const dOf = (e: NostrEvent): string => e.tags.find((t) => t[0] === "d")?.[1] ?? "";
  const theirs = (e: NostrEvent): boolean => e.kind === BOARD_KIND && o.computers().includes(e.pubkey);
  const ours = (e: NostrEvent): boolean => theirs(e) && dOf(e) === BOARD_D;
  /** One shelf's note. Read before the board's own copy, so that no card is away in between. */
  async function shelve(note: NostrEvent, keep: boolean): Promise<void> {
    const k = SHELF_DS.indexOf(dOf(note)), at = epoch, vault = of && k >= 0 && theirs(note) && shelves.get(k)?.note !== note.id ? await o.vault(of) : null;
    if (!vault || at !== epoch) return;
    const got = await vault.open(note).then((text) => readShelf(text, k)).catch(() => null);
    if (!got || at !== epoch || got.at > sec() + 600 || got.at <= (shelves.get(k)?.at ?? 0)) return;
    shelves.set(k, { ...got, note: note.id });
    if (own) board = withShelves(own, shelves);
    if (keep) try { storage.setItem(`${COPY_KEY}/${k}`, JSON.stringify({ owner: of, note })); } catch { /* read again from the relay */ }
  }
  async function take(note: NostrEvent, keep: boolean): Promise<void> {
    if (note.id === copyId || !ours(note)) return;
    const at = epoch, got = await open(note);
    // A copy from the future would stand for ever.
    if (!got || at !== epoch || got.at > sec() + 600 || (own && got.at <= own.at)) return;
    own = got;
    board = withShelves(own, shelves);
    copyId = note.id;
    if (keep) try { storage.setItem(COPY_KEY, JSON.stringify({ owner: of, note })); } catch { /* read again from the relay */ }
    if (JSON.stringify(settled(entries)) !== JSON.stringify(entries)) await change(settled);
    changed();
  }
  /** What this device has, once. Where it can't be opened just now it is tried again at the next look. */
  const load = (): Promise<void> => (!who() || loaded ? Promise.resolve() : (loading ??= read().finally(() => { loading = null; })));
  async function read(): Promise<void> {
    const at = epoch, me = of!;
    const got = await box!.use(me);
    if (at !== epoch || !got) return;
    loaded = true;
    draft ||= got.draft ?? "";
    project ||= got.project ?? "";
    entries = [...got.entries, ...entries.filter((e) => !got.entries.some((x) => x.entry === e.entry))];
    // Added before it could be opened: put with the rest now.
    if (!kept) await change((list) => list);
    changed();
    const was = (key: string): NostrEvent | null => {
      try {
        const v = JSON.parse(storage.getItem(key) ?? "null") as { owner?: string; note?: NostrEvent } | null;
        return v?.owner === me && v.note ? v.note : null;
      } catch { return null; }
    };
    const kept_ = was(COPY_KEY);
    if (kept_) {
      await Promise.all(SHELF_DS.map((_, k) => was(`${COPY_KEY}/${k}`)).map((n) => n && shelve(n, false)));
      await take(kept_, false).catch(() => {});
    }
    void send();
  }
  async function look(): Promise<void> {
    if (!who()) return;
    const at = epoch, computers = o.computers();
    looked = now();
    const notes = computers.length ? await o.fetch(of!, computers).catch(() => null) : [];
    if (at !== epoch) return;
    if (notes) answered = true;
    // The newest of each shelf, whichever computer wrote it.
    await Promise.all(SHELF_DS.map((d) => (notes ?? []).filter((e) => theirs(e) && dOf(e) === d).sort((a, b) => b.created_at - a.created_at)[0]).map((n) => n && shelve(n, true)));
    if (at !== epoch) return;
    for (const note of (notes ?? []).filter(ours).sort((a, b) => b.created_at - a.created_at).slice(0, 2)) await take(note, true);
    changed();
  }

  const due = (e: KeptEntry): boolean => !e.how && !e.why && !((e.hold ?? 0) > now()) && (!e.sent || sec() - e.sent > AGAIN_S) && now() - (failed.get(e.entry) ?? 0) > RETRY_MS;
  /** Sends what is due, one after another. */
  function send(): Promise<void> {
    return sending ??= (async () => {
      const at = epoch;
      for (;;) {
        const e = entries.filter(due).sort((a, b) => a.at - b.at)[0];
        if (!e || at !== epoch || !who()) break;
        const { hold: _h, sent: _s, how: _w, why: _y, later: _l, ...content } = e;
        const ok = await o.leave(content.op === "add" ? { ...content, id: undefined } : { ...content }).catch(() => false);
        if (at !== epoch) break;
        if (ok) await change((list) => list.map((x) => (x.entry === e.entry ? { ...x, sent: sec() } : x)));
        else failed.set(e.entry, now()), changed();
      }
    })().finally(() => {
      sending = null;
      plan();
    });
  }
  function plan(): void {
    clearTimeout(timer);
    const next = entries.filter((e) => !e.how && !e.why && !e.sent).map((e) => Math.max(e.hold ?? 0, (failed.get(e.entry) ?? -RETRY_MS) + RETRY_MS + 1));
    if (next.length) timer = setTimeout(() => void send(), Math.max(50, Math.min(...next) - now()));
  }
  /** The moves that may still be taken back go now: the page is leaving, or they did the next thing. */
  function hurry(): void {
    if (!entries.some((e) => e.hold)) return;
    entries = entries.map(({ hold: _, ...e }) => e);
    void change((list) => list.map(({ hold: _, ...e }) => e));
    void send();
  }
  const after = (): number => Math.max(sec(), ...entries.map((e) => e.at + 1));

  return {
    undoMs: UNDO_MS,
    onChange: (fn: () => void): void => void fns.add(fn),
    board: (): Board | null => board,
    cards: (): Card[] => withMine(board, entries.filter((e) => (!e.why || e.op === "add") && e.how !== "late" && e.how !== "gone")),
    /** How many requests of a large board this device doesn't have yet: a shelf didn't come. */
    missing: (): number => (own?.shelved ? Math.max(0, own.shelved - [...shelves.values()].reduce((n, s) => n + s.cards.filter((c) => !own!.cards.some((x) => x.id === c.id)).length, 0)) : 0),
    /** A card with all its words, where a computer gave them. */
    whole(c: Card): Card {
      const w = wholes.get(c.id);
      return c.cut && w && w.updated === c.updated ? { ...c, body: w.body, said: w.said, checks: w.checks, cut: false } : c;
    },
    /** Fetches the rest of a card's words from a computer that is on. False where none gave them. */
    async rest(c: Card): Promise<boolean> {
      const at = epoch, got = await o.ask?.({ op: "get", id: c.id }).catch(() => null), it = got?.ok === true ? readCard(got.item) : null;
      if (at !== epoch || it?.id !== c.id) return false;
      wholes.set(c.id, { updated: c.updated, body: it.body, said: it.said, checks: it.checks });
      changed();
      return true;
    },
    /** What this device has and what the relay has are both known: an empty board is an empty one. */
    ready: (): boolean => loaded && (!!board || answered || !o.computers().length),
    /** How a card stands that has something of theirs in it no computer has confirmed. "" where one has. */
    said(id: string): string {
      const mine = entries.filter((e) => e.id === id), why = mine.find((e) => e.why)?.why;
      if (why) return `Not taken: ${why}`;
      if (mine.at(-1)?.how === "late") return "The card had gone on already, so your move wasn't made";
      const open = mine.filter((e) => !e.how);
      if (!open.length) return "";
      if (open.some((e) => !e.sent && !((e.hold ?? 0) > now()) && failed.has(e.entry))) return "Not sent yet. Goes out by itself.";
      const later = Math.max(0, ...open.map((e) => e.later ?? 0));
      if (later > sec()) return `Waits until ${till(later, sec())}: BitRelay takes no more from your computer today`;
      return open.some((e) => e.sent) ? "Waits for a computer to take it" : "On its way";
    },
    asOf(on: boolean): string {
      if (!of) return "";
      const off = on ? "" : " No computer is on.", mem = kept ? "" : " What you add stays only while this page is open.";
      if (!board) return `${answered || !o.computers().length ? (on ? "Your computers haven't put their board here yet." : "No computer is on.") : "Looking for your board…"}${mem}`;
      const away = this.missing();
      // Their computer has written all that BitRelay takes from it for now, and said so with this one.
      const later = board.full > sec() ? ` It stays as it is until ${till(board.full, sec())}: BitRelay takes no more from your computer before then.` : "";
      return `As of ${when(board.at, sec())}.${later}${away ? ` ${away.toLocaleString("en-US")} more ${away === 1 ? "is" : "are"} on the way.` : ""}${off}${mem}`;
    },
    async open(): Promise<void> {
      await load();
      if (now() - looked > 5_000) await look();
    },
    /** Many came at once: asks a computer for the board as it stands now, and reads it. */
    async fresh(): Promise<void> {
      if (who() && (await o.ask?.({ op: "board" }).catch(() => null))?.ok) await look();
    },
    closed: hurry,
    /** Their words as a new request: on this device first. False where nobody is signed in. */
    async add(said: string, project: string): Promise<boolean> {
      if (!who()) return false;
      await load();
      const entry = newEntry(), e: KeptEntry = { entry, at: after(), op: "add", id: await cardOf(entry), item: { title: titleOf(said), said, ...(project ? { project } : {}) } };
      await change((list) => [...list, e]);
      void send();
      return true;
    },
    /** The entry's id, or null. It goes after ten seconds, or as the page does. */
    async move(card: Card, op: Move): Promise<string | null> {
      if (!who()) return null;
      // One that hasn't gone yet is replaced, and not followed.
      const mine = entries.filter((e) => e.id === card.id && !e.why), held = mine.find((e) => e.hold && !e.sent), before = mine.filter((e) => e !== held && e.how !== "late" && e.how !== "gone").at(-1);
      const entry = newEntry(), e: KeptEntry = { entry, at: after(), op, id: card.id, since: held?.since ?? before?.entry ?? card.since, hold: now() + UNDO_MS };
      await change((list) => [...list.filter((x) => x.entry !== held?.entry), e]);
      plan();
      return entry;
    },
    /** False where it has gone out already. */
    async undo(entry: string): Promise<boolean> {
      const e = entries.find((x) => x.entry === entry);
      if (!e?.hold || e.sent || e.hold <= now()) return false;
      await change((list) => list.filter((x) => x.entry !== entry));
      return true;
    },
    /** Refused for good: they have read it, and it goes. */
    refused: (id: string): boolean => entries.some((e) => e.id === id && !!e.why),
    drop: (id: string): Promise<void> => change((list) => list.filter((e) => e.id !== id || !e.why)),
    draft: (): string => draft,
    /** Words typed and not added yet, kept as they are typed. */
    async write(text: string): Promise<void> {
      if (text === draft || !who()) return;
      draft = text;
      const at = epoch;
      await load();
      if (at === epoch && loaded && draft === text) await box!.use(of!, (k) => { if (text) k.draft = text; else delete k.draft; });
    },
    project: (): string => project,
    /** The project chosen for a new request: the next one begins with it. */
    async choose(name: string): Promise<void> {
      if (name === project || !who()) return;
      const at = epoch;
      await load();
      project = name;
      if (at === epoch && loaded) await box!.use(of!, (k) => { if (name) k.project = name; else delete k.project; });
    },
    /** A computer's word on one entry (nswp-agents D440). Without `never` it is tried again there, or sent again from here. */
    async heard(content: Record<string, unknown>): Promise<void> {
      const { entry, ok, how, why, never } = content;
      if (!isEntryId(entry) || !who()) return;
      await load();
      if (!entries.some((e) => e.entry === entry && !e.how)) return;
      // It has it, and tries again by itself: nothing goes from here until then.
      if (content.waits === true) {
        const until = Number(content.until);
        if (Number.isSafeInteger(until) && until < sec() + 2 * DAY) await change((list) => list.map((e) => (e.entry === entry ? { ...e, later: until } : e)));
        return;
      }
      await change((list) => list.map((e) => (e.entry !== entry ? e
        : ok === true ? { ...e, how: ["late", "gone"].includes(String(how)) ? String(how) : "done", why: undefined }
        : never === true ? { ...e, why: str(why, 200) || "no reason given" } : { ...e, sent: undefined })));
      if (ok !== true && never !== true) failed.set(entry, now()), plan();
      // The board has it now: the copy that says so comes within the hour.
      changed();
    },
    /** Called now and then, and as the page comes back. */
    tick(): void {
      if (!who()) return changed();
      if (!loaded) return void load();
      void send();
      if (now() - looked > LOOK_MS * 5) void look();
    },
    hurry,
    /** Something of theirs isn't on this device or with a relay: this page is all that has it. */
    holds: (): boolean => !kept && entries.some((e) => !e.sent),
  };
}
