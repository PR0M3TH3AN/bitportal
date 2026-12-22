/**
 * The shell's own record of the room a visitor was in, for the next world (the owner, 2026-12-04: "if the user turned
 * microphone on, it should carry between worlds"; the orchestrator's ruling of the same day). A world opens a
 * microphone on arrival, unpressed, only on the word of the client above it, never on a link's fragment, which anyone
 * can write. So this page keeps what it saw itself, in the menu it drew: the place the frame was in reported its room
 * joined and the microphone on (the kit's `MenuState.room`). As the frame leaves that place, the record is kept, for one
 * arrival and a short while; the next world is told it in this page's first word, and it is gone.
 *
 * - Kept only where the place reported both joined and the microphone on, and the visitor hasn't said their microphone
 *   shouldn't travel (`micMayTravel`).
 * - Cleared on leaving a place that reported its room otherwise (not joined, or the microphone off): what was seen last
 *   is what goes.
 * - Left as it is on leaving a place that reported no room at all: BitPortal's own Airlock, which every door passes.
 * - Cleared by the Airlock where the microphone stays behind (`heedAirlock`).
 * - Never said to this site's own Airlock, and taken once by the next place.
 */
import type { MenuState } from "@nswp/core";

/** Where the record is kept: this tab only, read once. */
export const ROOM_RECORD_KEY = "bitportal:arriving-room";
/** How long a record waits for the next world: a door's crossing, with the Airlock's checks, and no more. */
export const ROOM_RECORD_MS = 2 * 60 * 1000;

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;
/** What the next world is told: true only, never the microphone without joined. */
export type RoomWord = { joined: true; mic: true };

/**
 * What a place reported of its room, as far as the page that keeps the screen believes it: a report of the microphone
 * on is believed only from a frame this page itself handed the microphone to. Someone else's world is shown in the
 * frame too since 2026-12-04 (docs/plans/full-screen-in-every-world.md), and could say "joined, microphone on" without
 * having it; believed, the next world would open the visitor's microphone with no press, on this page's word. So from
 * a frame not handed the microphone, the report counts as the microphone off: the record is cleared, never written.
 */
export function believedRoom(room: MenuState["room"] | null | undefined, handedMic: boolean): MenuState["room"] | null | undefined {
  if (!room || handedMic || room.mic !== true) return room;
  return { ...room, mic: false };
}

/** The frame is leaving a place: keep, clear or leave the record by what that place last reported of its room. */
export function leftPlace(room: MenuState["room"] | null | undefined, mayTravel: boolean, storage: Store | null = safeSession(), now: number = Date.now()): void {
  try {
    if (!room || !room.has) return;
    if (room.joined && room.mic === true && mayTravel) storage?.setItem(ROOM_RECORD_KEY, JSON.stringify({ joined: true, mic: true, at: now }));
    else storage?.removeItem(ROOM_RECORD_KEY);
  } catch {
    /* nothing kept: the next world offers the microphone in one press */
  }
}

/**
 * What to tell the place the frame has come to, in this page's first word: the record, once, or nothing. This site's
 * own Airlock is told nothing and leaves the record for the world after it.
 */
export function roomWordFor(place: { origin: string; path: string }, here: string, storage: Store | null = safeSession(), now: number = Date.now()): RoomWord | null {
  if (place.origin === here && /^\/go(\/|$)/.test(place.path)) return null;
  try {
    const raw = storage?.getItem(ROOM_RECORD_KEY);
    storage?.removeItem(ROOM_RECORD_KEY);
    if (!raw) return null;
    const kept = JSON.parse(raw) as { joined?: unknown; mic?: unknown; at?: unknown };
    if (kept.joined !== true || kept.mic !== true || typeof kept.at !== "number" || now - kept.at > ROOM_RECORD_MS || kept.at > now) return null;
    return { joined: true, mic: true };
  } catch {
    return null;
  }
}

/**
 * Whether the record stands, without taking it: for this site's own Airlock, which carries "heard" home to BitPortal's
 * room only on this page's own record, never on the link a world wrote.
 */
export function roomRecordHeld(storage: Pick<Storage, "getItem"> | null = safeSession(), now: number = Date.now()): boolean {
  try {
    const raw = storage?.getItem(ROOM_RECORD_KEY);
    if (!raw) return false;
    const kept = JSON.parse(raw) as { joined?: unknown; mic?: unknown; at?: unknown };
    return kept.joined === true && kept.mic === true && typeof kept.at === "number" && now - kept.at <= ROOM_RECORD_MS && kept.at <= now;
  } catch {
    return false;
  }
}

/**
 * The Airlock's answer is the last word: where they came from a room and their microphone doesn't go with them (unticked
 * there, or off as they left), the record goes too. It would open the microphone in the next world all the same. A link
 * can only end it this way, never write it; one that says nothing of a room leaves it as it is.
 */
export function heedAirlock(came: { joined?: boolean }, goes: { mic?: boolean }, storage: Pick<Storage, "removeItem"> | null = safeSession()): void {
  if (came.joined && !goes.mic) forgetRoomRecord(storage);
}

/** Taken by BitPortal's own room as it arrives on it (by way of the Airlock's note), so it is said once. */
export function forgetRoomRecord(storage: Pick<Storage, "removeItem"> | null = safeSession()): void {
  try {
    storage?.removeItem(ROOM_RECORD_KEY);
  } catch {
    /* gone with the tab */
  }
}

function safeSession(): Store | null {
  try {
    return typeof sessionStorage === "undefined" ? null : sessionStorage;
  } catch {
    return null;
  }
}
