/**
 * A door checked before it is pressed: begun as the visitor stands at it, so the press needn't wait for it
 * (`assessDoor`, airlock-core.ts, which asks relays, the world's site and the operators' lists).
 *
 * The rule is the protocol's (NSWP protocol/08-lists.md, "Standing at a door in a headset").
 *
 * - **Which doors** (`mayAskAhead`): only those whose picture shows unasked as the visitor comes to them (preview.ts), in
 *   the room and in Cyberspace's halls alike, and whose site is at a public name. A world with a content warning, or with
 *   no picture that is shown, waits for the press. The site is asked as a stranger's is (`quietFetch`): no credentials,
 *   no referrer.
 * - **When:** they have stood at that one door for 0.4 seconds, in one place: walking past it asks nothing, however slow.
 * - **How long it stands:** 60 seconds from when it was begun, for the very announcement the door shows.
 * - **What the press takes:** a check still under way, whatever it says, or a finished one that found the door open and
 *   its site's manifest. Anything else finished before the press is asked again then, as if nothing had been asked.
 *   An open door is asked again too where the operators' lists kept since then say otherwise (`still`).
 * - **How often:** once a door in 60 seconds, however often the visitor steps back and forth, and whatever came of it.
 */
import { publicAddressProblem, type NostrEvent, type World } from "@nswp/core";
import type { DoorAssessment } from "./airlock-core.js";
import { decidePreview } from "./preview.js";

type Answer = Awaited<ReturnType<typeof import("./airlock-core.js").assessDoor>>;
/** A door as the page shows it. */
export interface DoorAhead {
  id: string;
  event: NostrEvent;
  world: Pick<World, "url" | "previews" | "modes" | "contentWarning">;
}

export const AHEAD_GOOD_MS = 60_000;
/** They stand at it, and aren't only walking past: this long within this many metres, which a head's own sway keeps to. */
export const AHEAD_AFTER_MS = 400;
export const AHEAD_WITHIN_M = 0.3;
/** The most doors whose check is kept at once. */
const AHEAD_MOST = 4;

export function mayAskAhead(world: DoorAhead["world"]): boolean {
  const picture = decidePreview(world, { asked: false });
  // As it is really drawn: a hall draws only a 360° one, and one at an address that isn't public is never fetched.
  if (picture.show !== "now" || picture.preview.type !== "pano") return false;
  return (picture.from === "mirror" || publicAddressProblem(picture.url) === null) && publicAddressProblem(world.url) === null;
}

const holdsGood = (a: Answer | null): a is DoorAssessment => !!a && !("fatal" in a) && a.operators.say === "open" && !!a.manifest;

export function createDoorsAhead<D extends DoorAhead>(o: { assess: (door: D) => Promise<Answer>; still?: (found: DoorAssessment) => Promise<boolean>; now?: () => number }) {
  const now = o.now ?? (() => performance.now());
  const kept = new Map<string, { event: string; begun: number; answer: Promise<Answer | null>; over: boolean }>();
  /** When each door was last asked about ahead, for as long as it isn't asked again. */
  const askedAt = new Map<string, number>();
  let at: { id: string; since: number; x: number; z: number } | null = null;
  const standing = (door: D) => {
    const k = kept.get(door.id);
    return k && k.event === door.event.id && now() - k.begun < AHEAD_GOOD_MS ? k : null;
  };
  return {
    /** Each frame: the door the visitor is at, or null, and where they are. Asks once they have stood there a moment. */
    near(door: D | null, eye: { x: number; z: number }): void {
      if (!door) return void (at = null);
      if (at?.id !== door.id || Math.hypot(eye.x - at.x, eye.z - at.z) > AHEAD_WITHIN_M) at = { id: door.id, since: now(), x: eye.x, z: eye.z };
      if (now() - at.since < AHEAD_AFTER_MS || now() - (askedAt.get(door.id) ?? -Infinity) < AHEAD_GOOD_MS || !mayAskAhead(door.world)) return;
      for (const [id, when] of askedAt) if (now() - when >= AHEAD_GOOD_MS) askedAt.delete(id);
      askedAt.set(door.id, now());
      const k = { event: door.event.id, begun: now(), answer: o.assess(door).catch(() => null), over: false };
      void k.answer.then(() => void (k.over = true));
      kept.delete(door.id);
      kept.set(door.id, k);
      for (const id of kept.keys()) if (kept.size > AHEAD_MOST) kept.delete(id);
    },
    /** The press: what was found ahead where it stands, or `ask`. Taken once. */
    async take(door: D, ask: () => Promise<Answer>): Promise<Answer> {
      const k = standing(door);
      kept.delete(door.id);
      if (!k) return ask();
      const underWay = !k.over;
      const a = await k.answer;
      if (!a || (!underWay && !holdsGood(a))) return ask();
      return holdsGood(a) && o.still && !(await o.still(a).catch(() => false)) ? ask() : a;
    },
  };
}
