/**
 * The Airlock in a headset, from a door in the room or in Cyberspace (docs/plans/airlock-in-vr.md, step 2). While the
 * room is presenting, a door no longer ends the session and loads `/go/` as a flat page: the same check runs here
 * (`src/shared/airlock-core.ts`, as `/go/` runs it), and its answer is drawn on the kit's card in the crossing chamber
 * (`crossing.ask`). What the visitor sees is BitPortal's drawing of the real address, never the world's.
 *
 *  - **Straight through** (a place they know, nothing changed, nothing to answer): the walls show where it leads, a
 *    Stop button for the moment the check takes, and the page moves on to the world.
 *  - **A countdown, or a card:** where it leads, the address whole, what to know first, the question to answer (block
 *    someone everywhere), the line on what goes with them, and Back or Go.
 *  - **Anything this step doesn't draw** goes to `/go/` as before (`"flat"`): a blocked or held door, a world this copy
 *    won't open, a site that hasn't adopted the protocol, a pass to sign here, and "More, or Change".
 *
 * The move is made while the session is still held (`move`), never after ending it: BitBrowser carries a page move
 * made while presenting into the next page, and not one made more than 2 s after an end. Elsewhere nothing carries
 * the session, and the room ends it as before.
 */
import { audienceOf, parseAirlockFragment, WORLD_KIND, worldDownload, type AirlockRequest, type Issue } from "@nswp/core";
import type { CrossingAnswer, CrossingCard } from "nswp-sdk/three";
import {
  arrivalOf,
  assessDoor,
  carryOf,
  crossingOf,
  goingAs,
  goingWords,
  keepCrossing,
  LAST_WORLD,
  lookFor,
  statusWords,
  targetOf,
  ticksFor,
  type DoorAssessment,
} from "../shared/airlock-core.js";
import { blocksToAsk, loadBlockedEverywhere, loadPendingBlocks, storeBlockedEverywhere, storePendingBlocks, withBlockedEverywhere } from "../shared/blocked.js";
import { checkedFor, fitFor, type Fit } from "../shared/fit.js";
import { INSTANCE, sendsPass } from "../shared/instance.js";
import { goesAsGuest, goMode, inlineLook, loadLook, setGoMode, type GoMode, type KeptLook } from "../shared/look.js";
import { label } from "../shared/profiles.js";
import { roomRecordHeld } from "../shared/room-record.js";
import { knownSignedIn } from "../shared/session.js";
import { loadSettings } from "../shared/settings.js";
import { micMayTravel } from "../shared/travel.js";

/** The part of the kit's crossing this needs. */
export interface CardCrossing {
  stop(label?: string): Promise<void>;
  ask(card: CrossingCard): Promise<CrossingAnswer>;
  update(part: Partial<CrossingCard>): void;
  dismiss(): void;
}

/** What the visitor has here, read once: who is signed in, their look, and the facts about this copy. */
export interface Visitor {
  who: { pubkey: string; name?: string } | null;
  look: KeptLook | null;
  signsThere: boolean;
  signInHost: string;
  asGuest: boolean;
  remembered: GoMode;
  micMayTravel: boolean;
  micRecorded: boolean;
}

/** The countdown to a known world, in seconds, as `/go/` counts it. */
export const COUNTDOWN_S = 3;

/** The buttons on the card. "flat" is `/go/` as a page, with everything this card doesn't draw. */
export const BUTTONS = { back: "back", flat: "flat", go: "go" } as const;

/** Why a door is left to `/go/` as a page: something this card doesn't draw (yet). Null where the card can carry it. */
export function flatBecause(a: DoorAssessment | { fatal: Issue }, o: { allowAdult: boolean; adult: boolean; passHere: boolean }): string | null {
  if ("fatal" in a) return "fatal";
  if (a.operators.say !== "open") return a.operators.say;
  if (o.adult && !o.allowAdult) return "adult";
  if (!a.nswpAware) return "not-nswp";
  // A pass signed here, by name, asks the visitor's signer: `/go/` does that, with its own words while it waits.
  if (o.passHere) return "pass";
  return null;
}

/** The card, from the door as checked and what the visitor has: everything on it is BitPortal's, never the world's. */
export function cardFor(
  a: DoorAssessment,
  o: { fit: Fit; how: GoMode; visitor: Visitor; asking: { key: string; where?: string }[]; stay: boolean | null; mic: boolean; countdown: boolean },
): CrossingCard {
  const w = a.world;
  const status = statusWords(a);
  const download = worldDownload(w ? a.manifest?.worlds[w.d] : null);
  const lines: CrossingCard["lines"] = [{ text: status.text, ...(status.tone === "warn" ? { warn: true } : {}) }];
  if (o.fit.tone === "warn" || o.fit.tone === "bad") lines.push({ text: o.fit.text, warn: true });
  if (download?.heavy) lines.push({ text: download.words, warn: true });
  for (const issue of a.warnings) lines.push({ text: issue.message, warn: true });
  lines.push({ text: goingWords({ nswpAware: a.nswpAware, how: o.how, whoName: o.visitor.who ? (o.visitor.who.name ?? label(o.visitor.who.pubkey)) : null, stay: o.stay, mic: o.mic, signsThere: o.visitor.signsThere, signInHost: o.visitor.signInHost }) });
  const from = o.asking[0]?.where;
  return {
    title: w?.title ?? "An unlisted site",
    address: a.url,
    lines,
    ...(o.asking.length
      ? { switches: [{ id: "block", label: `Block ${o.asking.length === 1 ? "this person" : `these ${o.asking.length} people`} everywhere you go (you blocked them${from ? ` in ${from}` : " where you came from"})`, on: false }] }
      : {}),
    buttons: [
      { id: BUTTONS.back, label: "Back" },
      { id: BUTTONS.flat, label: "More, or Change" },
      { id: BUTTONS.go, label: `Go to ${a.domain}` },
    ],
    lead: BUTTONS.go,
    ...(o.countdown ? { countdown: COUNTDOWN_S } : {}),
  };
}

/** Read what the visitor has here, from this browser: nothing is asked of any other site. */
export function visitorHere(): Visitor {
  let signInHost = "your sign-in address";
  try {
    if (INSTANCE.signer) signInHost = new URL(INSTANCE.signer).host;
  } catch {
    /* said without its name */
  }
  return {
    who: knownSignedIn(),
    look: loadLook(),
    signsThere: !sendsPass(),
    signInHost,
    asGuest: goesAsGuest(),
    remembered: goMode(),
    micMayTravel: micMayTravel(),
    micRecorded: roomRecordHeld(),
  };
}

export type VrCrossingResult = { went: true } | { back: true } | { flat: string };

/**
 * Cross in the chamber. `airlock` is the address the room would have opened `/go/` at (with what goes along already
 * in it), so the request is read exactly as `/go/` would read it. `move` goes to the world's arrival address (the
 * room makes it while the session is held). `self` is the Airlock's own address as a world is given it.
 */
export async function crossInVr(o: {
  crossing: CardCrossing;
  airlock: string;
  self: string;
  move(arrival: string, real: string, a: DoorAssessment): Promise<void> | void;
  assess?: (req: AirlockRequest) => Promise<DoorAssessment | { fatal: Issue }>;
  visitor?: Visitor;
  store?: Storage | null;
}): Promise<VrCrossingResult> {
  const req = parseAirlockFragment(new URL(o.airlock).hash);
  if (!req) return { flat: "request" };
  // Stop, while the door is checked: a known world goes straight through, and this is how they say "not this time".
  let held = false;
  void o.crossing.stop("Stop").then(() => {
    held = true;
  });
  const a = await (o.assess ?? assessDoor)(req);
  const v = o.visitor ?? visitorHere();
  const w = "fatal" in a ? null : a.world;
  const verified = !("fatal" in a) && !!a.verification?.verified;
  const going = goingAs({ signedIn: !!v.who, verified, signsThere: v.signsThere, hasLook: !!v.look, once: null, asGuest: v.asGuest, remembered: v.remembered });
  const how: GoMode = v.look || v.who ? going.mode : "plain";
  const adult = !!w && audienceOf(w) === "adult";
  const flat = flatBecause(a, { allowAdult: !!INSTANCE.allowAdult, adult, passHere: how === "name" && going.canName && !v.signsThere });
  if (flat || "fatal" in a) return { flat: flat ?? "fatal" };

  const ticks = ticksFor(a, o.store);
  const asking = blocksToAsk(req.blocked, loadPendingBlocks(), loadBlockedEverywhere(), sessionValue(LAST_WORLD) ?? "");
  const fit = fitFor(w, "headset", checkedFor(w ? `${WORLD_KIND}:${w.pubkey}:${w.d}` : undefined));
  // The choices `/go/` starts from, kept as they are: changing them is "More, or Change", on `/go/`.
  const stay = req.joined ? true : null;
  const mic = !!(stay && req.mic && v.micRecorded && v.micMayTravel);
  const go = async (block: boolean): Promise<void> => {
    keepCrossing(a, { remember: ticks.approved, askAlways: ticks.askAlways }, o.store);
    if (asking.length) {
      if (block) storeBlockedEverywhere(withBlockedEverywhere(loadBlockedEverywhere(), asking.map((b) => b.key), asking[0]!.where));
      storePendingBlocks([]);
    }
    try {
      sessionStorage.setItem(LAST_WORLD, new URL(a.origin).host);
    } catch {
      /* the next report says "where you came from" */
    }
    const target = targetOf(a);
    const carry = carryOf(req, a, { stay: !!stay, mic, micRecorded: v.micRecorded, pressed: undefined, store: o.store });
    if (v.look || v.who) setGoMode(how);
    const look = lookFor(how, v.look ? inlineLook(v.look) : null, v.who?.pubkey ?? null);
    await o.move(arrivalOf(target, { airlock: o.self, ...(INSTANCE.signer ? { signer: INSTANCE.signer } : {}), ...(look ? { look } : {}), immersive: true, carry }), target, a);
  };

  const crossing = crossingOf(a, { asking: asking.length, fit: fit.tone, setting: loadSettings().airlock, held, unmet: going.unmet, store: o.store });
  if (crossing === "straight" && !held) {
    await go(false);
    return { went: true };
  }
  let answer = await o.crossing.ask(cardFor(a, { fit, how, visitor: v, asking, stay, mic, countdown: crossing === "countdown" && !held }));
  // Cancel stops the countdown and leaves the card: they choose again on it.
  while (answer.button === "cancel") answer = await o.crossing.ask(cardFor(a, { fit, how, visitor: v, asking, stay, mic, countdown: false }));
  if (answer.button === BUTTONS.go || answer.button === "timeout") {
    await go(answer.switches.block === true);
    return { went: true };
  }
  if (answer.button === BUTTONS.flat) return { flat: "asked" };
  o.crossing.dismiss();
  return { back: true };
}

function sessionValue(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}
