/**
 * This page's part in the microphone's carry between places (../shared/room-record.ts keeps the record): what a place is
 * told of it in this page's first word, what a place that has gone left behind, and the microphone lent at a press.
 *
 * A place says `here` as it comes up, and again where the menu asks who is there after a load (`answer`: the page that is
 * up, at the same place). That answer is no arrival, no reload and no leaving: the record stands for the next world, and
 * so does a microphone just lent, which the place takes up as it loads again.
 */
import type { MenuState } from "@nswp/core";
import { believedRoom, forgetRoomRecord, leftPlace, roomWordFor, type RoomWord } from "../shared/room-record.js";

/** How long after it was lent the microphone a place may take to load again. */
const LENT_RELOAD_MS = 30_000;

export function micAcross(o: {
  /** Whether the frame's `allow` hands it the microphone now. */
  handed(): boolean;
  /** Whether a site is someone else's. */
  theirs(origin: string): boolean;
  /** This site's own origin. */
  own: string;
  storage?: Pick<Storage, "getItem" | "setItem" | "removeItem">;
  now?: () => number;
}) {
  const now = o.now ?? Date.now;
  /** Whether the place that is up was handed the microphone by this page (set as it arrives, read as it is left). */
  let handedThere = false;
  let lentFor: { origin: string; at: number } | null = null;
  let told: { here: unknown; room: RoomWord | null } | null = null;
  return {
    /** A place has said `here`, before it is told anything. */
    says(here: unknown, answer: boolean): void {
      if (answer) told = { here, room: null };
    },
    /**
     * The room word for the place whose `here` this is: taken once, so that this page's first file and the menu's (the
     * kit's `portBelow`) say the same. Only to a frame this page handed the microphone: someone else's world handed none
     * is told nothing, and the record is left as it is.
     */
    word(here: unknown, place: { origin: string; path: string }): RoomWord | null {
      if (told && told.here === here) return told.room;
      const room = o.theirs(place.origin) && !o.handed() ? null : roomWordFor(place, o.own, o.storage, now());
      if (here) told = { here, room };
      return room;
    },
    /** The frame left a place. Believed only as far as this page handed the place the microphone (`believedRoom`). */
    left(room: MenuState["room"] | null | undefined, mayTravel: boolean): void {
      leftPlace(believedRoom(room, handedThere), mayTravel, o.storage, now());
    },
    /**
     * The place that said `here` has been told. `same`: it is where they were already, so it is loaded again, which is no
     * arrival, and the record goes; except the load a place makes to take up the microphone just lent it, told so once.
     */
    up(place: { origin: string; same: boolean; stays: boolean }): void {
      if (place.stays) return;
      handedThere = o.handed();
      if (place.same && !(lentFor && lentFor.origin === place.origin && now() - lentFor.at < LENT_RELOAD_MS)) forgetRoomRecord(o.storage);
      lentFor = null;
    },
    /** Lent to the place that is up, at the visitor's own press there: the frame's `allow` has it already. */
    lent(origin: string): void {
      leftPlace({ has: true, joined: true, mic: true, count: 0 }, true, o.storage, now());
      lentFor = { origin, at: now() };
    },
  };
}
