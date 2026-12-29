import { expect, it } from "vitest";
import { micAcross } from "../src/shell/mic-across.js";
import { ROOM_RECORD_KEY } from "../src/shared/room-record.js";

// The microphone's carry as the page that keeps the screen hears its places, in the order src/shell/main.ts does it.
const OWN = "https://portal.bitblocks.network", GROVE = "https://grove.bitblocks.network", MOSS = "https://moss-world.example";
const ON = { has: true, joined: true, mic: true, count: 1 }, OFF = { ...ON, mic: false };
const MIC = { joined: true, mic: true };
function screen() {
  const kept = new Map<string, string>();
  const storage = { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) };
  let handed = true, time = 1_800_000_000_000, seen: typeof ON | null = null;
  let last: { origin: string; at: string } | null = null;
  const carry = micAcross({ handed: () => handed, theirs: (o) => o === MOSS, own: OWN, storage, now: () => time });
  return {
    carry,
    hand: (on: boolean) => void (handed = on),
    later: (ms: number) => void (time += ms),
    /** What the place in the frame shows of its room. */
    shows: (room: typeof ON) => void (seen = room),
    get record() { return kept.has(ROOM_RECORD_KEY); },
    /** A place says `here`: what it is told of the room. `again`: the page that is up, asked whether it still is. */
    here(origin: string, at = "/", again = false) {
      const e = { origin, at }, same = last?.origin === origin && last.at === at, answer = again && same;
      carry.says(e, answer);
      last = e;
      const told = carry.word(e, { origin, path: at });
      if (!answer) { carry.left(seen, true); seen = null; }
      carry.up({ origin, same, stays: again });
      // The menu's own end asks too, for the same `here`.
      expect(carry.word(e, { origin, path: at })).toEqual(told);
      return told;
    },
  };
}

it("the Airlock's answer that it is still up isn't its reload: the next world is told of the microphone", () => {
  for (const world of [GROVE, MOSS]) {
    const s = screen();
    s.here(GROVE, "/before"); s.shows(ON);
    // The Airlock says where it is, its page loads, the menu asks who is there, and it says so again.
    expect(s.here(OWN, "/go/")).toBeNull();
    expect(s.here(OWN, "/go/", true)).toBeNull();
    expect(s.here(world)).toEqual(MIC);
    expect(s.record).toBe(false);
  }
});

it("a reload of the same place still forgets it", () => {
  const s = screen();
  s.here(GROVE); s.shows(ON);
  expect(s.here(GROVE)).toBeNull();
  expect(s.record).toBe(false);
  s.here(OWN, "/go/");
  expect(s.here(MOSS)).toBeNull();
});

it("a world's answer leaves nothing for later: the microphone switched off after it stays off in the next world", () => {
  const s = screen();
  s.here(GROVE); s.shows(ON);
  expect(s.here(GROVE, "/", true)).toBeNull();
  expect(s.record).toBe(false);
  s.shows(OFF);
  s.here(OWN, "/go/");
  expect(s.here(MOSS)).toBeNull();
  // And left on, it goes with them.
  s.shows(ON);
  s.here(OWN, "/go/"); s.here(OWN, "/go/", true);
  expect(s.here(GROVE)).toEqual(MIC);
});

it("somebody who has just been lent the microphone is told it as the world loads again, an answer between or not", () => {
  for (const answers of [false, true]) {
    const s = screen();
    s.hand(false);
    s.here(MOSS); s.shows(OFF);
    // Pressed: the frame is handed it, and the world loads itself again.
    s.hand(true); s.carry.lent(MOSS);
    if (answers) expect(s.here(MOSS, "/", true)).toBeNull();
    s.later(2000);
    expect(s.here(MOSS)).toEqual(MIC);
    // Once: loaded again later, it is told nothing.
    s.shows(ON);
    expect(s.here(MOSS)).toBeNull();
    expect(s.record).toBe(false);
  }
});

it("a page that was up before the frame was handed the microphone isn't believed to have it on for answering", () => {
  const s = screen();
  s.hand(false);
  s.here(MOSS);
  s.hand(true);
  s.here(MOSS, "/", true); s.shows(ON);
  s.here(OWN, "/go/");
  expect(s.record).toBe(false);
});

it("the page that keeps the screen does it in this order", async () => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string };
  const shell = readFileSync(new URL("../src/shell/main.ts", import.meta.url), "utf8");
  const steps = ["const answer = stays && samePlace;", "carry.says(e, answer);", "    lastHere = e;", "    answerPlace();", "if (!answer) shellMenu?.arrived(e.origin);", "carry.up({ origin: e.origin, same: samePlace, stays });", "for (const fn of [...menuHears]) {"];
  const at = steps.map((step) => shell.indexOf(step));
  expect(at.every((n) => n > 0)).toBe(true);
  expect([...at].sort((a, b) => a - b)).toEqual(at);
  expect(shell.split("shellMenu?.arrived(").length - 1).toBe(1);
});
