/** Per-browser preferences. They never leave this device. */
import { DEFAULT_RELAYS } from "@nswp/core";

export interface Settings {
  /** Use BitFeed ranking. Off = the plain, no-BitBlocks list. */
  ranking: boolean;
  relays: string[];
  /** Show BitPortal's own list. A visitor who follows other lists can put it away. */
  showStarter: boolean;
  /**
   * "Ask at each door" (the kit's `doors`, protocol/02-doors.md, "Doors straight through"): `through` goes straight
   * through a door that checks out, `ask` shows the whole card at every door. A door with anything off stops at the
   * card either way (crossing.ts, by the kit's `atTheDoor`). Kept before as `airlock`: "known" is now `through`, and
   * "ask" is still `ask`.
   */
  doors: "through" | "ask";
  /** That they have been shown, once, what going straight through means (the kit's `DOORS_NOTE`). */
  doorsNoted?: true;
}

const KEY = "bitportal:settings";
/**
 * BitPortal's first relays. Until 2026-12 every save wrote down the relays in use, chosen or not, and passing a first
 * door was a save: nearly every kept list is this one, and nobody picked it.
 */
const FIRST_RELAYS = ["wss://nos.lol", "wss://relay.primal.net", "wss://relay.snort.social", "wss://nostr.mom"];
const same = (a: string[], b: string[]): boolean => a.length === b.length && a.every((r, i) => r === b[i]);
export const DEFAULTS: Settings = { ranking: true, relays: DEFAULT_RELAYS, showStarter: true, doors: "through" };

export function cleanRelays(input: string[]): string[] {
  const out: string[] = [];
  for (const raw of input) {
    try {
      const u = new URL(raw.trim());
      if (u.protocol === "wss:" && !out.includes(u.href.replace(/\/$/, ""))) out.push(u.href.replace(/\/$/, ""));
    } catch {
      /* skip anything that isn't a URL */
    }
  }
  return out.slice(0, 8);
}

/**
 * A kept `showUnlisted` (the old "Show worlds no list names" switch) is ignored: strangers' worlds are shown where their
 * own site vouches, with no switch (the owner, 2026-12-02), and the next save leaves it out.
 */
export function loadSettings(search = location.search): Settings {
  let saved: Partial<Settings> & { airlock?: unknown } = {};
  try {
    saved = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Partial<Settings> & { airlock?: unknown };
  } catch {
    /* fall back to defaults */
  }
  const relays = Array.isArray(saved.relays) ? cleanRelays(saved.relays) : [];
  const s: Settings = {
    ranking: typeof saved.ranking === "boolean" ? saved.ranking : DEFAULTS.ranking,
    // Relays they chose stay theirs. The first ones, kept without being chosen, follow the defaults as those change.
    relays: relays.length && !same(relays, FIRST_RELAYS) ? relays : DEFAULTS.relays,
    showStarter: saved.showStarter !== false,
    // Kept before as `airlock` ("ask" or "known"): read as the same choice, and written as `doors` at the next save.
    doors: saved.doors === "ask" || (saved.doors === undefined && saved.airlock === "ask") ? "ask" : "through",
    ...(saved.doorsNoted === true ? { doorsNoted: true as const } : {}),
  };
  // ?plain=1 forces the no-BitBlocks lobby without changing saved settings.
  if (new URLSearchParams(search).get("plain") === "1") s.ranking = false;
  return s;
}

/** Relays are kept only where they aren't the defaults: a list nobody chose isn't fixed on this device by another choice. */
export function saveSettings(s: Settings): void {
  const { relays, ...rest } = s;
  try {
    localStorage.setItem(KEY, JSON.stringify(same(cleanRelays(relays), cleanRelays(DEFAULTS.relays)) ? rest : s));
  } catch {
    /* storage unavailable */
  }
}

/** Their door settings as the kit's rule takes them (`atTheDoor`, `doorsSetting`). */
export function doorsOf(s: Pick<Settings, "doors" | "doorsNoted">): { doors: "through" | "ask"; doorsNoted?: true } {
  return { doors: s.doors, ...(s.doorsNoted ? { doorsNoted: true as const } : {}) };
}

/** They have been shown the note on the first card (the kit's `DOORS_NOTE`): it isn't shown again. */
export function noteDoors(): void {
  const now = loadSettings("");
  if (!now.doorsNoted) saveSettings({ ...now, doorsNoted: true });
}
