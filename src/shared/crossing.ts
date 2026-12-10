import { atTheDoor, type TravelSettings } from "@nswp/core";

/**
 * How much of the Airlock a crossing needs: the kit's one rule for every Airlock (`atTheDoor`, protocol/02-doors.md,
 * "Doors straight through"), so a visitor meets the same thing at a door wherever they are.
 *
 * A door that checks out goes straight through. The first one shows the card once, with the kit's note on what
 * straight through means and where to turn it off ("note"). With "Ask at each door" on, or a door someone else chose
 * (a link's `ask`), the whole card. A door checks out only if every one of these holds:
 *
 * - the site proved it is who it says, this time, with the publisher it had before;
 * - nothing is warned about, nothing is waiting for an answer, and it suits the device they are on;
 * - they haven't said to always stop for this world, or pressed Stop on the way;
 * - nothing they asked for on the way has turned out not to be possible.
 *
 * If any one of them fails, the whole screen is shown and they are asked, whatever their setting. A world they ticked
 * themselves, at a door that checks out, is a countdown where they would otherwise be asked.
 */
export type Crossing = "ask" | "countdown" | "note" | "straight";

export interface CrossingFacts {
  /** The site's own manifest names this publisher for this world, checked just now. */
  verified: boolean;
  /** The world is on this copy's list. */
  onList: boolean;
  /** The visitor has gone through the Airlock to this site before, with this same publisher. */
  beenBefore: boolean;
  /** They ticked "skip this screen next time" for this world. */
  approved: boolean;
  /** They ticked "always stop here for this world". */
  askAlways: boolean;
  /** The verified publisher for this site is not the one it was. */
  publisherChanged: boolean;
  /** How many warnings there are to read. */
  warnings: number;
  /** How many questions are waiting for an answer: people to block everywhere. */
  asking: number;
  /** Whether the world suits the device the visitor is on. */
  fit: "ok" | "plain" | "warn" | "bad";
  /** Their door settings: "Ask at each door", and whether they have seen the note (the kit's `doors`, `doorsNoted`). */
  doors: Pick<TravelSettings, "doors" | "doorsNoted">;
  /** Someone else chose this door (a link's `ask=1`, a door in someone else's hall): the whole card. */
  ask?: boolean;
  /** They pressed Stop while the door was being checked. */
  held: boolean;
  /** They asked for something on the way that can't be done: to go by name, to a site that can't be given a name. */
  unmet?: boolean;
}

export function crossingFor(f: CrossingFacts): Crossing {
  const clean = f.verified && !f.publisherChanged && f.warnings === 0 && f.asking === 0 && f.fit !== "warn" && f.fit !== "bad" && !f.askAlways && !f.held && !f.unmet;
  const at = atTheDoor(f.doors, clean, { ask: f.ask === true });
  if (at === "through") return "straight";
  if (at === "note") return "note";
  // Their own tick for one world, at a door that checks out: a moment to change their mind, then through.
  return clean && f.approved && !f.ask ? "countdown" : "ask";
}
