import { describe, expect, it } from "vitest";
import { believedRoom, heedAirlock, leftPlace, roomWordFor, ROOM_RECORD_KEY, ROOM_RECORD_MS } from "../src/shared/room-record.js";

// The shell's own record of the room a visitor was in, said to the next world in its first word (src/shell/room-record.ts).
const store = () => {
  const m = new Map<string, string>();
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k), m };
};
const HERE = "https://portal.bitblocks.network";
const world = { origin: "https://grove.bitblocks.network", path: "/" };
const airlock = { origin: HERE, path: "/go/" };
const room = (joined: boolean, mic: boolean | null, has = true) => ({ has, joined, mic, count: 1 });
const T = 1_800_000_000_000;

describe("the shell's record of the room, for the next world", () => {
  it("keeps it only where the place showed the room joined and the microphone on, and the visitor lets it travel", () => {
    const s = store();
    leftPlace(room(true, true), true, s, T);
    expect(roomWordFor(world, HERE, s, T + 5000)).toEqual({ joined: true, mic: true });
    for (const [r, may] of [[room(true, false), true], [room(false, true), true], [room(true, null), true], [room(true, true), false]] as const) {
      const t = store();
      leftPlace(r, may, t, T);
      expect(roomWordFor(world, HERE, t, T + 5000)).toBeNull();
    }
  });

  it("is said once, never to this site's own Airlock, and is gone after a while", () => {
    const s = store();
    leftPlace(room(true, true), true, s, T);
    expect(roomWordFor(airlock, HERE, s, T + 1000)).toBeNull();
    expect(roomWordFor(world, HERE, s, T + 2000)).toEqual({ joined: true, mic: true });
    expect(roomWordFor(world, HERE, s, T + 3000)).toBeNull();
    const late = store();
    leftPlace(room(true, true), true, late, T);
    expect(roomWordFor(world, HERE, late, T + ROOM_RECORD_MS + 1)).toBeNull();
  });

  it("passes the Airlock: leaving a place with no room leaves it, leaving a room without the microphone clears it", () => {
    const s = store();
    leftPlace(room(true, true), true, s, T);
    leftPlace(null, true, s, T + 1000);
    leftPlace(room(false, false, false), true, s, T + 1500);
    expect(roomWordFor(world, HERE, s, T + 2000)).toEqual({ joined: true, mic: true });
    leftPlace(room(true, true), true, s, T);
    leftPlace(room(true, false), true, s, T + 1000);
    expect(roomWordFor(world, HERE, s, T + 2000)).toBeNull();
  });

  it("goes where the microphone stays behind at the Airlock, so the next world isn't told it is on", () => {
    const after = (came: { joined?: boolean }, goes: { mic?: boolean }) => {
      const s = store();
      leftPlace(room(true, true), true, s, T);
      heedAirlock(came, goes, s);
      return roomWordFor(world, HERE, s, T + 1000);
    };
    // Unticked there, or already off as they left.
    expect(after({ joined: true }, {})).toBeNull();
    // It goes along, or the door said nothing of a room.
    expect(after({ joined: true }, { mic: true })).toEqual({ joined: true, mic: true });
    expect(after({}, {})).toEqual({ joined: true, mic: true });
  });

  it("takes nothing that isn't exactly its own record", () => {
    for (const raw of ['{"joined":true,"mic":true}', '{"joined":true,"mic":"yes","at":1}', "nonsense", `{"joined":true,"mic":true,"at":${T + 60_000}}`]) {
      const s = store();
      s.setItem(ROOM_RECORD_KEY, raw);
      expect(roomWordFor(world, HERE, s, T)).toBeNull();
    }
  });
});

// Since 2026-12-04 someone else's world is shown in the frame too: its report of the microphone is believed only where
// this page handed the frame the microphone, so a world can't have the next one open it with no press.
describe("a report of the microphone, believed only from a frame handed it", () => {
  const on = { has: true, joined: true, mic: true } as const;
  it("from a frame not handed the microphone, counts as off, and the record is cleared, never written", () => {
    const m = new Map<string, string>();
    const store = { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), removeItem: (k: string) => void m.delete(k) };
    expect(believedRoom(on as never, false)).toMatchObject({ joined: true, mic: false });
    leftPlace(believedRoom(on as never, false) as never, true, store, 1000);
    expect(m.size).toBe(0);
    leftPlace(believedRoom(on as never, true) as never, true, store, 1000);
    expect(m.size).toBe(1);
    leftPlace(believedRoom(on as never, false) as never, true, store, 2000);
    expect(m.size).toBe(0);
  });
  it("leaves any other report as it was", () => {
    expect(believedRoom(null, false)).toBeNull();
    expect(believedRoom({ has: true, joined: true, mic: false } as never, false)).toMatchObject({ mic: false });
  });
});
