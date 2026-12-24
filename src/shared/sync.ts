/**
 * A visitor's settings, kept with their profile so they follow them to
 * another device.
 *
 * Everything BitPortal knows about a visitor lives in the browser they are
 * using. That is the right place for it: it is fast, it works with no
 * network, and nothing about them is anywhere else. It also means a second
 * device starts from nothing. So a signed-in visitor can ask for a copy to be
 * kept with their profile: one note on their relays, **sealed so that only
 * their own key can read it**, which any of their devices can fetch.
 *
 * The browser's own copy stays the one that is used. It is read first, at
 * once, as before. The note is fetched behind it, and whichever of the two
 * changed a setting last wins, a section at a time. The saved doors and the
 * computers of Agents are joined one by one instead (dated-list.ts).
 *
 * What this is careful about:
 *
 * - **It is kept for everyone who is signed in, with nothing to turn on.**
 *   They allowed it by name, in the sign-in address's own window, before
 *   BitPortal could do anything as them ("your settings, sealed to your own
 *   key"): a second switch for it here asked again for what they had said
 *   yes to, and took room in Settings (the owner, 2026-11-20: "a setting we
 *   dont need is clutter"). A guest has no profile, and theirs stay in the
 *   browser. Signing out stops it.
 * - **Only their own client reads it.** A world never does: it couldn't open
 *   it, and a world asking relays about its visitors would be a way to follow
 *   them. A world is told a visitor's settings the way it always is, by the
 *   visitor's client, as they arrive.
 * - **Some things never go in it.** Where they have been and which publishers
 *   they have seen (a new device should be shown the Airlock once), whether
 *   their microphone may travel (given per device), the worlds they are
 *   building (a device's own, and a way to a shell from a world's page), going by
 *   name as a habit (never a default), and files, which are too large.
 * - **Nothing in it is trusted more for having been sealed.** Every value is
 *   read back through the same checks as a value from this browser.
 *
 * The note is NIP-78 application data (kind 30078), addressed
 * `bitportal/settings`, its content sealed with NIP-44 to the visitor's own
 * key.
 */
import type { EventTemplate, NostrEvent } from "@nswp/core";
import { computersOf, FORGOTTEN_COMPUTERS_KEY, parseComputers, parseForgottenComputers, type ForgottenComputer } from "./computers.js";
import { librarySection, seenSection, mergeSeen } from "./agent-library.js";
import { cleanBlockedEverywhere, parseUnblocked, UNBLOCKED_KEY, type BlockedEverywhere } from "./blocked.js";
import { joinDated, type TakenOff } from "./dated-list.js";
import { inSeconds, parseTakenOff, SAVED_LIMIT, TAKEN_OFF_KEY } from "./saved.js";
import { AGENT_HOST_LIMIT, FORGOTTEN_KEY, joinHosts, parseAgentHosts, parseForgotten, type ForgottenHost } from "./agent-hosts.js";

/** NIP-78: data an application keeps for a user. Replaceable, by its `d` tag. */
export const SETTINGS_KIND = 30078;
export const SETTINGS_D = "bitportal/settings";
/** Where this browser keeps what it knows of the last sync. */
export const SYNC_KEY = "bitportal:sync";
/** The most one section may be, as text. A larger one is left out, and stays in this browser only. */
export const SECTION_LIMIT = 16_000;
/** The most the whole note may be before sealing. NIP-44 takes no more than 65,535 bytes. */
export const NOTE_LIMIT = 56_000;

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

/** One thing that is kept: where it lives in the browser, and how it is made ready to travel and put back. */
export interface Section {
  name: string;
  key: string;
  /** What goes in the note, from what the browser keeps. Left out, the kept text itself. `who`: whose note it is. */
  pack?(kept: string | null, store: Store | null, who: string): string | null;
  /** What to keep, given what arrived and what is kept now. Left out, what arrived. `who`: whose note it is. */
  unpack?(arrived: string | null, kept: string | null, who: string): string | null;
}

const json = (text: string | null): unknown => {
  try {
    return text === null ? null : JSON.parse(text);
  } catch {
    return null;
  }
};

/**
 * Everything that travels, most worth keeping first. If the note would be too
 * large, the last are left out first.
 */
export const SECTIONS: Section[] = [
  { name: "settings", key: "bitportal:settings" },
  {
    name: "sound",
    key: "bitportal:sound",
    // Hearing other people's music is a thing said yes to on each device: it stays where it was said.
    pack(kept) {
      const v = json(kept);
      if (!v || typeof v !== "object") return null;
      const { hearShared: _here, ...rest } = v as Record<string, unknown>;
      return JSON.stringify(rest);
    },
    unpack(arrived, kept) {
      const a = json(arrived);
      if (!a || typeof a !== "object") return kept;
      const here = json(kept) as Record<string, unknown> | null;
      const { hearShared: _theirs, ...rest } = a as Record<string, unknown>;
      return JSON.stringify({ ...rest, ...(here && typeof here.hearShared === "boolean" ? { hearShared: here.hearShared } : {}) });
    },
  },
  { name: "ui", key: "nswp:ui" },
  // Which tabs of the menu they keep on their bar (the kit's pins): a preference like the size of their text,
  // added on the owner's word of 2026-11-19. Read back by the kit through the check every pin goes through.
  { name: "bar", key: "nswp:ui:pins" },
  { name: "comfort", key: "nswp:comfort" },
  { name: "moving", key: "bitportal:fps" },
  // What they prefer in every world: a filled screen, how fast the view turns, how wide they see (prefs.ts).
  { name: "screen", key: "nswp:full" },
  { name: "desk", key: "nswp:desk" },
  // Whether they see other people's pictures: a preference like the rest.
  { name: "pictures", key: "nswp:pictures" },
  // Whether they see what people write in a room: the same.
  { name: "chat", key: "nswp:chat" },
  // What they carry: whether anything carried is drawn for them at all, and what was last in their hand, with the
  // colours they chose for it (the owner, 2026-11-20: "walking from one world to the next should keep the item i
  // had equipped. That stuff should be synced across nostr notes"). Read back by the kit through the check a held
  // thing on a link goes through, and taken in hand only if it is in their own bag.
  { name: "items", key: "nswp:items" },
  { name: "holding", key: "nswp:holding" },
  {
    name: "blocked",
    key: "bitportal:blocked",
    pack: (kept) => (kept === null ? null : blockedText(cleanBlockedEverywhere(json(kept)))),
  },
  // Whom they unblocked, and when: what unblocks somebody in their other browsers.
  { name: "blocked-removed", key: UNBLOCKED_KEY, pack: (kept) => offText(parseUnblocked(json(kept))) },
  { name: "home", key: "bitportal:home" },
  { name: "lists", key: "bitportal:lists" },
  { name: "hashtags", key: "bitportal:hashtags" },
  {
    name: "saved",
    key: "bitportal:saved",
    // A saved door is kept with its whole signed announcement, which is large and is on the relays already. What
    // travels is which doors, and where on the wall. The announcements are fetched again where they arrive.
    pack(kept, store) {
      // The doors this browser has, and the ones it has been told of and is still fetching: together they are the
      // visitor's doors, so a door that hasn't arrived yet is never mistaken for one that was taken down.
      const have = pointers(json(kept));
      const coming = pointers(json(store?.getItem(WANTED_KEY) ?? null)).filter((w) => !have.some((h) => h.id === w.id));
      const all = tidyDoors([...have, ...coming]);
      return all.length || kept !== null ? JSON.stringify(all) : null;
    },
    // Put back by `reconcileSaved`, which is handed the announcements: this only says which doors are wanted.
    unpack(_arrived, kept) {
      return kept;
    },
  },
  // Which doors were taken off, and when: what takes one off in their other browsers.
  {
    name: "saved-removed",
    key: TAKEN_OFF_KEY,
    pack: (kept) => offText(parseTakenOff(json(kept))),
  },
  { name: "look", key: "bitportal:look" },
  { name: "room", key: "bitportal:room" },
  // Their computers (computers.ts): added once, there on every device (the owner's "keep friction to a bear minimum",
  // NSWP docs/backlog/your-computers-in-every-world.md, decided 2026-12-09). Only the ones that answer this key go in
  // its note, and only those are replaced by what arrives: a browser shared with another account keeps that
  // account's. Each terminal still needs the computer's own yes and a grant from their signer, so a computer on the
  // list is a name and a key, not a way in. The worlds they are building stay on each device (a way to a shell from
  // a world's page).
  {
    name: "computers",
    key: "bitportal:computers",
    pack(kept, _store, who) {
      if (!who) return null;
      const theirs = computersOf(parseComputers(json(kept)), who);
      return theirs.length || kept !== null ? JSON.stringify(theirs) : null;
    },
    unpack(arrived, kept, who) {
      const others = parseComputers(json(kept)).filter((c) => c.owner !== who);
      return JSON.stringify([...others, ...computersOf(parseComputers(json(arrived)), who)]);
    },
  },
  // Which of them were forgotten, and when: what takes one off the list in their other browsers.
  {
    name: "computers-removed",
    key: FORGOTTEN_COMPUTERS_KEY,
    pack: (kept, _store, who) => offText(parseForgottenComputers(json(kept)).filter((f) => f.owner === who).map(({ id, at }) => ({ id, at }))),
    unpack(arrived, kept, who) {
      const others = parseForgottenComputers(json(kept)).filter((f) => f.owner !== who);
      return JSON.stringify([...others, ...forgottenComputers(who, arrived)]);
    },
  },
  // The computers Agents talks to (agent-hosts.ts), the owner's of 2026-12-17: added once, on any device, they follow
  // the account. Only the signed-in key's own, as for Your computers.
  {
    name: "agent-hosts",
    key: "bitportal:agent-hosts",
    pack(kept, _store, who) {
      if (!who) return null;
      const theirs = parseAgentHosts(json(kept)).filter((h) => h.owner === who);
      return theirs.length || kept !== null ? JSON.stringify(theirs) : null;
    },
    unpack(arrived, kept, who) {
      const others = parseAgentHosts(json(kept)).filter((h) => h.owner !== who);
      const theirs = parseAgentHosts(json(arrived)).filter((h) => h.owner === who);
      return JSON.stringify([...others, ...theirs]);
    },
  },
  // Which of them were forgotten, and when: what takes one off the list on their other devices.
  {
    name: "agent-hosts-forgotten",
    key: FORGOTTEN_KEY,
    pack(kept, _store, who) {
      const theirs = parseForgotten(json(kept)).filter((f) => f.owner === who);
      return theirs.length ? JSON.stringify(theirs.map(({ pubkey, at }) => ({ pubkey, at }))) : null;
    },
    unpack(arrived, kept, who) {
      const others = parseForgotten(json(kept)).filter((f) => f.owner !== who);
      return JSON.stringify([...others, ...forgottenBy(who, arrived)]);
    },
  },
  librarySection, seenSection,
];

/** Which computers a section says `who` forgot. */
function forgottenBy(who: string, value: string | null | undefined): ForgottenHost[] {
  const list = json(value ?? null);
  return parseForgotten(Array.isArray(list) ? list.map((f: unknown) => ({ ...(f as object), owner: who })) : []);
}

/** Which computers for worlds a section says `who` forgot. */
function forgottenComputers(who: string, value: string | null | undefined): ForgottenComputer[] {
  const list = json(value ?? null);
  return parseForgottenComputers(Array.isArray(list) ? list.map((f: unknown) => ({ ...(f as object), owner: who })) : []);
}

/** What was taken off, as it travels: the oldest left out first where it would be too long. */
function offText(off: TakenOff[]): string | null {
  const fits = [...off];
  while (fits.length && JSON.stringify(fits).length > SECTION_LIMIT) fits.pop();
  return fits.length ? JSON.stringify(fits) : null;
}

const newestBlocked = (list: readonly BlockedEverywhere[]): BlockedEverywhere[] => [...list].sort((a, b) => b.at - a.at || (a.key < b.key ? -1 : 1));
/**
 * Blocked people as they travel, the newest first. Where the list is too long, the oldest don't travel; they stay
 * blocked in this browser, and in any other that has them, since somebody missing from a list says nothing.
 */
function blockedText(list: readonly BlockedEverywhere[]): string {
  const fits = newestBlocked(list);
  let length = 2 + fits.reduce((n, b) => n + JSON.stringify(b).length + 1, 0);
  while (length > SECTION_LIMIT) length -= JSON.stringify(fits.pop()).length + 1;
  return JSON.stringify(fits);
}

/** Saved doors that have been heard of from the profile and whose announcements haven't been fetched yet. */
export const WANTED_KEY = "bitportal:saved-wanted";
export interface DoorPointer {
  id: string;
  slot: number;
  savedAt: number;
}
/** Which doors, from anything that might be a list of them. */
function pointers(list: unknown): DoorPointer[] {
  if (!Array.isArray(list)) return [];
  return list.flatMap((s: { id?: unknown; slot?: unknown; savedAt?: unknown }) =>
    s && typeof s.id === "string" && /^\d+:[0-9a-f]{64}:.{1,200}$/.test(s.id) ? [{ id: s.id, slot: Number.isInteger(s.slot) && (s.slot as number) >= 0 ? (s.slot as number) : 0, savedAt: inSeconds(s.savedAt) }] : [],
  );
}
/**
 * The same doors always in the same order, once each, and no more than a wall and a list will hold: of more, the ones
 * saved last. Two that were given
 * the same place in two browsers: the one saved first keeps it, and the other takes the first free one.
 */
function tidyDoors(doors: DoorPointer[]): DoorPointer[] {
  const seen = new Set<string>();
  const once = doors
    .filter((d) => (seen.has(d.id) ? false : (seen.add(d.id), true)))
    .sort((a, b) => b.savedAt - a.savedAt || (a.id < b.id ? -1 : 1))
    .slice(0, SAVED_LIMIT)
    .sort((a, b) => a.slot - b.slot || a.savedAt - b.savedAt || (a.id < b.id ? -1 : 1));
  const taken = new Set<number>();
  const moved = once.filter((d) => d.slot >= SAVED_LIMIT || taken.has(d.slot) || (taken.add(d.slot), false));
  const places = new Map(once.map((d) => [d.id, d.slot]));
  for (const d of moved) {
    let slot = 0;
    while (taken.has(slot)) slot++;
    taken.add(slot);
    places.set(d.id, slot);
  }
  return once.map((d) => ({ ...d, slot: places.get(d.id)! })).sort((a, b) => a.slot - b.slot);
}

/**
 * Make this browser's saved doors the ones the profile has. A saved door is
 * kept with its signed announcement, so each needs one: from the doors
 * already here, or from `find` (the list that ships with the page, or a
 * relay). A door whose announcement can't be found yet is remembered as
 * wanted and asked for again next time. Returns the doors still wanted.
 */
export function reconcileSaved(store: Store | null, wanted: DoorPointer[], find: (id: string) => NostrEvent | null): DoorPointer[] {
  const here = json(store?.getItem("bitportal:saved") ?? null);
  const have = new Map<string, NostrEvent>();
  if (Array.isArray(here)) for (const s of here as { id?: unknown; event?: unknown }[]) if (s && typeof s.id === "string" && s.event) have.set(s.id, s.event as NostrEvent);
  const keep: { id: string; event: NostrEvent; savedAt: number; slot: number }[] = [];
  const missing: DoorPointer[] = [];
  for (const door of tidyDoors(pointers(wanted))) {
    const event = have.get(door.id) ?? find(door.id);
    if (event) keep.push({ id: door.id, event, savedAt: door.savedAt, slot: door.slot });
    else missing.push(door);
  }
  try {
    store?.setItem("bitportal:saved", JSON.stringify(keep));
    if (missing.length) store?.setItem(WANTED_KEY, JSON.stringify(missing));
    else store?.removeItem(WANTED_KEY);
  } catch {
    /* this browser wouldn't keep it */
  }
  return missing;
}

/** What is kept of each section: its value as it travels, and when it last changed, in milliseconds. */
export type Snapshot = Record<string, { at: number; value: string | null }>;

/** What this browser remembers of syncing. */
export interface SyncState {
  /** The visitor has asked for their settings to be kept with their profile. */
  on: boolean;
  /** Whose profile this browser last synced with. */
  who: string;
  /** For each section: when it last changed, and a mark of what it was then, so a change made since can be seen. */
  at: Record<string, number>;
  mark: Record<string, string>;
  /** When the note was last sent or fetched, in milliseconds. */
  syncedAt: number;
  /** Local baseline only, for reconciling independent additions and intentional removals. */
  hostMarks?: Record<string, string>;
}

export const NO_SYNC: SyncState = { on: false, who: "", at: {}, mark: {}, syncedAt: 0 };

export function loadSync(store: Store | null): SyncState {
  const v = json(store?.getItem(SYNC_KEY) ?? null) as Partial<SyncState> | null;
  if (!v || typeof v !== "object") return { ...NO_SYNC };
  const numbers = (o: unknown) => Object.fromEntries(Object.entries(o && typeof o === "object" ? (o as Record<string, unknown>) : {}).filter((e): e is [string, number] => typeof e[1] === "number" && Number.isFinite(e[1])));
  const texts = (o: unknown) => Object.fromEntries(Object.entries(o && typeof o === "object" ? (o as Record<string, unknown>) : {}).filter((e): e is [string, string] => typeof e[1] === "string"));
  return { ...(v.hostMarks ? { hostMarks: texts(v.hostMarks) } : {}), on: v.on === true, who: typeof v.who === "string" && /^[0-9a-f]{64}$/.test(v.who) ? v.who : "", at: numbers(v.at), mark: texts(v.mark), syncedAt: typeof v.syncedAt === "number" ? v.syncedAt : 0 };
}

export function storeSync(store: Store | null, state: SyncState): void {
  try {
    store?.setItem(SYNC_KEY, JSON.stringify(state));
  } catch {
    /* it is worked out again next time */
  }
}

/** A short mark of a text: enough to tell that it changed, and nothing that could be read back. */
export function markOf(text: string | null): string {
  if (text === null) return "-";
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return `${text.length}:${(h >>> 0).toString(36)}`;
}

/** What this browser has now, as it would travel, with when each section last changed. A change since the last sync is dated now. */
export function snapshot(store: Store | null, state: SyncState, now: number): Snapshot {
  const out: Snapshot = {};
  for (const s of SECTIONS) {
    const kept = store?.getItem(s.key) ?? null;
    const packed = s.pack ? s.pack(kept, store, state.who) : kept;
    const value = packed !== null && packed.length > SECTION_LIMIT ? null : packed;
    const changed = markOf(value) !== (state.mark[s.name] ?? "-");
    out[s.name] = { value, at: changed ? now : (state.at[s.name] ?? 0) };
  }
  return out;
}

/**
 * Which copy of each section to keep. The one that changed last wins.
 *
 * The first time a browser syncs with a profile is different: it knows
 * nothing of when its own settings were made, and a fresh browser's defaults
 * must not wipe out what the profile already has. So that once, whatever the
 * profile has is taken, and only what it doesn't have is sent. The saved doors,
 * blocked people and both kinds of computers aren't joined here, but one by
 * one (`syncOnce`).
 */
export function merge(mine: Snapshot, theirs: Snapshot, first: boolean): { result: Snapshot; take: string[]; send: boolean } {
  const result: Snapshot = {};
  const take: string[] = [];
  let send = false;
  for (const s of SECTIONS) {
    const a = mine[s.name] ?? { at: 0, value: null };
    const b = theirs[s.name];
    if (!b || b.value === null) {
      result[s.name] = a;
      if (a.value !== null) send = true;
      continue;
    }
    // The same date and not the same: two browsers were each told that there was no note yet. Whoever reads the
    // other's was there first, since the later one wrote over theirs; so it is kept, and dated after it.
    if (!first && a.at === b.at && a.value !== null && a.value !== b.value) {
      result[s.name] = { value: a.value, at: b.at + 1 };
      send = true;
      continue;
    }
    const theirsWins = first || b.at > a.at;
    if (theirsWins) {
      result[s.name] = b;
      if (b.value !== a.value) take.push(s.name);
    } else {
      result[s.name] = a;
      if (a.at > b.at && a.value !== b.value) send = true;
    }
  }
  return { result, take, send };
}

/** The note's contents before sealing. Sections are left out from the end until it fits. */
export function noteText(snapshot: Snapshot): string {
  const sections: Record<string, { at: number; value: string }> = {};
  for (const s of SECTIONS) {
    const v = snapshot[s.name];
    if (!v || v.value === null) continue;
    sections[s.name] = { at: v.at, value: v.value };
    if (JSON.stringify({ v: 1, sections }).length > NOTE_LIMIT) {
      delete sections[s.name];
      break;
    }
  }
  return JSON.stringify({ v: 1, sections });
}

/** A note's contents, once opened. Anything that isn't a section this client knows, or is out of bounds, is left out. */
export function readNote(text: string): Snapshot {
  const out: Snapshot = {};
  const v = json(text) as { v?: unknown; sections?: unknown } | null;
  if (!v || v.v !== 1 || !v.sections || typeof v.sections !== "object") return out;
  for (const s of SECTIONS) {
    const got = (v.sections as Record<string, unknown>)[s.name] as { at?: unknown; value?: unknown } | undefined;
    if (!got || typeof got.value !== "string" || got.value.length > SECTION_LIMIT) continue;
    if (typeof got.at !== "number" || !Number.isFinite(got.at) || got.at < 0) continue;
    out[s.name] = { at: got.at, value: got.value };
  }
  return out;
}

/** The note to sign, with its contents already sealed. */
export function noteTemplate(sealed: string, now: number): EventTemplate {
  return { kind: SETTINGS_KIND, created_at: Math.floor(now / 1000), tags: [["d", SETTINGS_D]], content: sealed };
}

/** What can sign and seal for the visitor without ever handing over their key. */
export interface Vault {
  pubkey: string;
  sign(template: EventTemplate): Promise<NostrEvent>;
  /** Seal text so that only this same key can open it. */
  seal(text: string): Promise<string>;
  /** What a whole signed note of the visitor's own says, opened. A signer opens a note it can check, never loose text. */
  open(note: NostrEvent): Promise<string>;
}

/** Where the note is kept: the visitor's relays. */
export interface Shelf {
  /** The newest note this key has put there, or null. Its signature has been checked. */
  fetch(pubkey: string): Promise<NostrEvent | null>;
  put(event: NostrEvent): Promise<boolean>;
}

export interface SyncOutcome {
  /** Sections whose values in this browser were replaced by what the profile had. */
  took: string[];
  /** The note was sent. */
  sent: boolean;
  /** The profile's saved doors, when they were taken. Null when they weren't. */
  wanted: DoorPointer[] | null;
  /** Doors this browser had and no longer has, since there were more than are kept: the names of the ones left off. */
  leftOff?: string[];
  /** Of those, the doors whose announcements this browser doesn't have yet. Fetch them and call `reconcileSaved` again. */
  missing?: DoorPointer[];
  /** Why nothing happened, when nothing did. */
  why?: string;
}

/**
 * One round: read what this browser has, fetch the note, keep the newer of
 * each section, put what was taken into the browser, and send the note if
 * this browser had anything newer. Never throws: a relay that doesn't answer
 * or a note that can't be opened leaves everything as it was.
 */
export async function syncOnce(o: { store: Store | null; vault: Vault; shelf: Shelf; current?: () => boolean; now?: number; find?: (id: string) => NostrEvent | null }): Promise<SyncOutcome> {
  const now = o.now ?? Date.now();
  const state = loadSync(o.store);
  const outcome: SyncOutcome = { took: [], sent: false, wanted: null };
  const first = state.who !== o.vault.pubkey;
  const fresh: SyncState = first ? { ...NO_SYNC, on: true, who: o.vault.pubkey } : state;
  // What a browser new to this account has is of no known date. Were it dated now, a round that missed their note
  // would send its defaults as the newest. So it is dated as old as can be, and theirs wins wherever there is one.
  const dated = (all: Snapshot): Snapshot => (first ? Object.fromEntries(Object.entries(all).map(([name, s]) => [name, { ...s, at: s.at && 1 }])) : all);
  const mine = dated(snapshot(o.store, fresh, now));
  let theirs: Snapshot = {};
  try {
    const note = await o.shelf.fetch(o.vault.pubkey);
    if (note && note.pubkey === o.vault.pubkey && note.kind === SETTINGS_KIND) theirs = readNote(await o.vault.open(note));
  } catch {
    // A note that can't be fetched or opened is not a reason to overwrite it: stop here, and try again another time.
    return { ...outcome, why: "unreadable" };
  }
  // Sign-in can change while the relay or signer is answering. Never apply an
  // earlier account's snapshot to the new profile.
  if (o.current && !o.current()) return { ...outcome, why: "account_changed" };
  // A laptop may be added while we are waiting on the relay, or while another computer pairs.
  // The two lists are joined computer by computer, by date (`joinHosts`): one that is left out of either says nothing,
  // since a device that never heard of it saves its list without it. Only a forgetting takes one away.
  const section = "agent-hosts", gone = "agent-hosts-forgotten", off = "saved-removed", unblocks = "blocked-removed", noPc = "computers-removed";
  const current = dated(snapshot(o.store, fresh, now));
  const local = current[section]!, localGone = current[gone]!;
  for (const {name} of [librarySection, seenSection]) mine[name] = current[name]!;
  const others = (all: Snapshot): Snapshot => Object.fromEntries(Object.entries(all).filter(([name]) => ![section, gone, "saved", off, "blocked", unblocks, "computers", noPc].includes(name)));
  const { result, take, send: otherSend } = merge(others(mine), others(theirs), first);
  let send = otherSend;
  const seen = seenSection.name;
  const left = mine[seen]?.value, right = theirs[seen]?.value;
  if (left && right && left !== right) {
    const value = mergeSeen(left, right);
    result[seen] = { value, at: value === right ? theirs[seen]!.at : Math.max(now, theirs[seen]!.at + 1) };
    if (value !== left && !take.includes(seen)) take.push(seen);
    if (value !== right) send = true;
  }
  const hosts = (value: string | null) => parseAgentHosts(json(value)).filter(h => h.owner === o.vault.pubkey);
  const remote = theirs[section], remoteGone = theirs[gone];
  const forgotten = parseForgotten([...forgottenBy(o.vault.pubkey, localGone.value), ...forgottenBy(o.vault.pubkey, remoteGone?.value)]);
  const before = fresh.hostMarks;
  const joined = joinHosts(hosts(local.value), hosts(remote?.value ?? null), forgotten, h => !!before && before[h.pubkey] !== markOf(JSON.stringify(h)));
  const put = (name: string, value: string | null, here: { at: number; value: string | null }, there?: { at: number; value: string | null }) => {
    const theirsNow = there?.value ?? null;
    result[name] = { value, at: value === theirsNow && there ? there.at : value === here.value ? Math.max(here.at, (there?.at ?? -1) + 1) : Math.max(now, (there?.at ?? 0) + 1) };
    if (value !== here.value && value !== null) take.push(name);
    if (value !== theirsNow && value !== null) send = true;
  };
  const list = JSON.stringify(joined);
  if (joined.length > AGENT_HOST_LIMIT || list.length > SECTION_LIMIT) return { ...outcome, why: "capacity" };
  put(section, local.value === null && !remote?.value ? null : list, local, remote);
  put(gone, forgotten.length ? JSON.stringify(forgotten.map(({ pubkey, at }) => ({ pubkey, at }))) : null, localGone, remoteGone);
  // The doors, joined one by one the same way. What was taken off before this browser came to this account was taken
  // off somebody else's list, or a guest's: it says nothing here, and is let go.
  const doorsHere = current.saved!, doorsThere = theirs.saved;
  if (first) o.store?.removeItem(TAKEN_OFF_KEY);
  const offHere = first ? { at: 0, value: null } : current[off]!;
  const takenOff = parseTakenOff([...parseTakenOff(json(offHere.value)), ...parseTakenOff(json(theirs[off]?.value ?? null))]);
  const allDoors = joinDated(pointers(json(doorsHere.value)), pointers(json(doorsThere?.value ?? null)), takenOff, { id: (d) => d.id, date: (d) => d.savedAt });
  const keptDoors = tidyDoors(allDoors);
  const doors = JSON.stringify(keptDoors);
  // A list too long to travel stays as it is in this browser, and the account's as it is there.
  const tooLong = doors.length > SECTION_LIMIT || (doorsHere.value === null && (o.store?.getItem("bitportal:saved") ?? null) !== null);
  if (tooLong) result.saved = doorsThere ?? { at: 0, value: null };
  else put("saved", doorsHere.value === null && !doorsThere?.value ? null : doors, doorsHere, doorsThere);
  put(off, offText(takenOff), offHere, theirs[off]);
  if (!tooLong && allDoors.length > keptDoors.length) {
    // Said only where this browser had it: each browser that loses one says so once.
    const had = json(o.store?.getItem("bitportal:saved") ?? null);
    const lost = (Array.isArray(had) ? (had as { id?: unknown; event?: NostrEvent }[]) : []).filter((h) => allDoors.some((d) => d.id === h?.id) && !keptDoors.some((d) => d.id === h?.id));
    if (lost.length) outcome.leftOff = lost.map((h) => h.event?.tags?.find((t) => t[0] === "title")?.[1] ?? String(h.id));
  }
  // Blocked people, joined the same way, with one difference: a block and an unblock of one date leave them blocked.
  // This browser keeps everybody, though only so many travel (`blockedText`).
  const byKey = { id: (b: BlockedEverywhere) => b.key, date: (b: BlockedEverywhere) => b.at };
  const blockedHere = cleanBlockedEverywhere(json(o.store?.getItem("bitportal:blocked") ?? null)), blockedThere = theirs.blocked;
  if (first) o.store?.removeItem(UNBLOCKED_KEY);
  const unblocksHere = first ? { at: 0, value: null } : current[unblocks]!;
  const unblocked = parseUnblocked([...parseUnblocked(json(unblocksHere.value)), ...parseUnblocked(json(theirs[unblocks]?.value ?? null))]);
  const blocked = newestBlocked(joinDated(blockedHere, cleanBlockedEverywhere(json(blockedThere?.value ?? null)), unblocked, byKey));
  const blockedSame = JSON.stringify(blocked) === JSON.stringify(newestBlocked(blockedHere));
  const blockedNow = blocked.length || blockedThere?.value ? blockedText(blocked) : current.blocked!.value;
  put("blocked", blockedNow, { ...current.blocked!, value: blockedSame ? blockedNow : null }, blockedThere);
  put(unblocks, offText(unblocked), unblocksHere, theirs[unblocks]);
  // Their computers for worlds, the same way. What was forgotten is kept with whose it was, so it holds on any account.
  const who = o.vault.pubkey;
  const pcs = (value: string | null | undefined) => computersOf(parseComputers(json(value ?? null)), who);
  const noPcs = parseForgottenComputers([...forgottenComputers(who, current[noPc]!.value), ...forgottenComputers(who, theirs[noPc]?.value)]);
  const joinedPcs = computersOf(joinDated(pcs(current.computers!.value), pcs(theirs.computers?.value), noPcs, { id: (c) => c.pubkey, date: (c) => c.addedAt }), who);
  put("computers", current.computers!.value === null && !theirs.computers?.value ? null : JSON.stringify(joinedPcs), current.computers!, theirs.computers);
  put(noPc, offText(noPcs.map(({ id, at }) => ({ id, at }))), current[noPc]!, theirs[noPc]);
  for (const s of SECTIONS) {
    if (!take.includes(s.name)) continue;
    const arrived = result[s.name]!.value;
    if (s.name === "saved") {
      // Kept as wanted at once, so that until their announcements are fetched this browser still counts them as
      // the visitor's doors and doesn't send word that they were taken down.
      outcome.wanted = tidyDoors(pointers(json(arrived)));
      outcome.missing = reconcileSaved(o.store, outcome.wanted, o.find ?? (() => null));
      continue;
    }
    const kept = o.store?.getItem(s.key) ?? null;
    if (s.name === "blocked") {
      try {
        o.store?.setItem(s.key, JSON.stringify(blocked));
      } catch {
        /* this browser wouldn't keep it */
      }
      continue;
    }
    const next = s.unpack ? s.unpack(arrived, kept, o.vault.pubkey) : arrived;
    try {
      if (next === null) o.store?.removeItem(s.key);
      else o.store?.setItem(s.key, next);
    } catch {
      /* this browser wouldn't keep it */
    }
  }
  outcome.took = take;
  if (send) {
    try {
      const body = noteText(result);
      const fitted = readNote(body);
      for (const name of [section, gone, librarySection.name, seenSection.name])
        if (result[name]?.value && !fitted[name]) throw Error("BitAgents settings did not fit");
      const signed = await o.vault.sign(noteTemplate(await o.vault.seal(body), now));
      if (o.current && !o.current()) return { ...outcome, why: "account_changed" };
      outcome.sent = await o.shelf.put(signed);
    } catch {
      outcome.sent = false;
    }
  }
  if (o.current && !o.current()) return { ...outcome, why: "account_changed" };
  // Remember what each section was, so the next change made here can be told from this one. A section that
  // still has to be sent keeps its old mark, and is tried again.
  const next: SyncState = { on: true, who: o.vault.pubkey, at: {}, mark: {}, syncedAt: now };
  for (const s of SECTIONS) {
    const v = result[s.name]!;
    const settled = !send || outcome.sent || take.includes(s.name);
    next.at[s.name] = v.at;
    next.mark[s.name] = settled ? markOf(v.value) : (fresh.mark[s.name] ?? "-");
  }
  if (send && !outcome.sent) {
    outcome.why = "unsent";
    if (fresh.hostMarks) next.hostMarks = fresh.hostMarks;
  } else next.hostMarks = Object.fromEntries(hosts(result[section]!.value).map(h => [h.pubkey, markOf(JSON.stringify(h))]));
  storeSync(o.store, next);
  return outcome;
}

/** Take what is kept with the profile off the relays: the note is replaced with an empty one. */
export async function emptyNote(o: { vault: Vault; shelf: Shelf; now?: number }): Promise<boolean> {
  try {
    const now = o.now ?? Date.now();
    return await o.shelf.put(await o.vault.sign(noteTemplate(await o.vault.seal(JSON.stringify({ v: 1, sections: {} })), now)));
  } catch {
    return false;
  }
}
