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
import { whenStopped } from "../shared/stopped.js";
import { DOORS_NOTE, parseAirlockFragment, toLocal, WORLD_KIND, worldDownload, type AirlockRequest, type Issue, type NostrEvent } from "@nswp/core";
import { goFrom, inShell, markShown } from "../shared/shell.js";
import { inBitBrowser } from "../shared/shell-way.js";
import type { CrossingAnswer, CrossingCard } from "nswp-sdk/three";
import {
  aboutWords,
  approvalKeyOf,
  arrivalOf,
  assessDoor,
  carryOf,
  crossingOf,
  goingAs,
  goingWords,
  hostOf,
  deadEndOf,
  NOT_ADOPTED_WORDS,
  type DeadEnd,
  GO_AS_NOTES,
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
import { goesAsGuest, goMode, inlineLook, loadLook, setGoesAsGuest, setGoMode, type GoMode, type KeptLook } from "../shared/look.js";
import { label } from "../shared/profiles.js";
import { heedAirlock, roomRecordHeld } from "../shared/room-record.js";
import { knownSignedIn } from "../shared/session.js";
import { doorsOf, loadSettings, noteDoors } from "../shared/settings.js";
import { micMayTravel, setMicMayTravel } from "../shared/travel.js";
import { kitNote } from "../shared/kit.js";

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

/** The buttons on the card. */
export const BUTTONS = { back: "back", go: "go" } as const;
/** The card's further page: everything else there is to know, as "More about this place" on `/go/`. */
export const MORE_PAGE = "more";

/** A door that goes nowhere from this copy, on the card: why, in BitPortal's words (`deadEndOf`, as `/go/` says it), and Back. */
export function deadEndCard(end: DeadEnd, address: string): CrossingCard {
  return {
    title: end.title,
    address,
    lines: [...end.lines.map((text) => ({ text })), { text: `Reason: ${end.reason}` }],
    buttons: [{ id: BUTTONS.back, label: "Back" }],
    lead: BUTTONS.back,
  };
}

/** A site that hasn't adopted the protocol: how it stands, and that it opens as a page, out of the headset. Back and Go. */
export function notAdoptedCard(a: DoorAssessment): CrossingCard {
  const status = statusWords(a);
  return {
    title: a.world?.title ?? "An unlisted site",
    address: a.url,
    lines: [{ text: status.text, ...(status.tone === "warn" ? { warn: true } : {}) }, ...a.warnings.map((i) => ({ text: i.message, warn: true })), { text: NOT_ADOPTED_WORDS }],
    buttons: [
      { id: BUTTONS.back, label: "Back" },
      { id: BUTTONS.go, label: `Go to ${hostOf(a)}` },
    ],
    lead: BUTTONS.go,
  };
}

/** A place of the visitor's own, named by them (a world they are building): its name, and what its card says first. */
export interface OwnPlace {
  title: string;
  lines: NonNullable<CrossingCard["lines"]>;
  /** Back is the button that stands out: going there is likely to lead nowhere from here. */
  careful?: boolean;
}
const withOwn = (card: CrossingCard, own?: OwnPlace): CrossingCard =>
  own ? { ...card, title: own.title, lines: [...own.lines, ...(card.lines ?? [])], ...(own.careful ? { lead: BUTTONS.back } : {}) } : card;

/**
 * A world on this device itself (`http://127.0.0.1`, `http://localhost`), which the visitor named as one they are
 * building. The Airlock's check takes only https and nothing here may ask such an address, so there is nothing to
 * check: the card shows the address as it is, and what is known of it. For no other door.
 */
export function onThisDevice(address: string): DoorAssessment | { fatal: Issue } {
  const u = new URL(address);
  if (u.protocol !== "http:" || !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(u.hostname)) return { fatal: { code: "url_not_https", path: "destination", message: "Only https destinations are allowed." } };
  return {
    nswpAware: false, listedBy: null, url: u.href, origin: u.origin, hostPrefix: "", domain: u.host, world: null, manifest: null, verification: null,
    warnings: [], blockers: [], relayStatus: {}, publisherChanged: false, onList: false, beenBefore: false, operators: { say: "open" },
  };
}

/**
 * The check of a world the visitor named as their own. A stranger's world waits while the operators' block lists can't be
 * read; theirs doesn't, since they typed its address themselves. One the lists block stays blocked.
 */
export async function ownDoor(req: AirlockRequest, assess = assessDoor): Promise<DoorAssessment | { fatal: Issue }> {
  const a = await assess(req);
  return "fatal" in a || a.operators.say !== "held" ? a : { ...a, operators: { say: "open" } };
}

/** What the visitor has chosen on the card, starting from what `/go/` starts from. */
export interface Chosen {
  how: GoMode;
  remember: boolean;
  askAlways: boolean;
  /** Null where there was no room to stay in. */
  stay: boolean | null;
  mic: boolean;
  block: boolean;
}

/** What may be chosen on the card for this door and this visitor, as `/go/` offers it. */
export interface Offer {
  /** Going by name is shown (signed in, and this host's pass is signed here), and whether it can be chosen. */
  name: { shown: boolean; can: boolean };
  look: boolean;
  verified: boolean;
  /** "Always stop here" can be kept: the world is a listed one, with a key to keep it under. */
  askable: boolean;
  /** The microphone's switch is shown: there was a room, the link said it was on, and this site saw it on itself. */
  mic: boolean;
}

/** The lines on the card itself: how the site stands, what to know first, how they go and what that tells the world. */
export function cardLines(a: DoorAssessment, o: { fit: Fit; visitor: Visitor; chosen: Chosen; offer: Offer }): CrossingCard["lines"] {
  const w = a.world;
  const status = statusWords(a);
  const download = worldDownload(w ? a.manifest?.worlds[w.d] : null);
  const lines: NonNullable<CrossingCard["lines"]> = [{ text: status.text, ...(status.tone === "warn" ? { warn: true } : {}) }];
  if (o.fit.tone === "warn" || o.fit.tone === "bad") lines.push({ text: o.fit.text, warn: true });
  if (download?.heavy) lines.push({ text: download.words, warn: true });
  for (const issue of a.warnings) lines.push({ text: issue.message, warn: true });
  const v = o.visitor;
  lines.push({ text: goingWords({ nswpAware: a.nswpAware, how: o.chosen.how, whoName: v.who ? (v.who.name ?? label(v.who.pubkey)) : null, stay: o.chosen.stay, mic: !!o.chosen.stay && o.chosen.mic, signsThere: v.signsThere, signInHost: v.signInHost }) });
  if (v.look || v.who) lines.push({ text: GO_AS_NOTES[o.chosen.how] });
  return lines;
}

/** The switches on the card: the question to answer, and what `/go/` keeps under "More" (its Change). */
export function cardSwitches(o: { chosen: Chosen; offer: Offer; asking: { key: string; where?: string }[] }): NonNullable<CrossingCard["switches"]> {
  const c = o.chosen;
  const from = o.asking[0]?.where;
  return [
    ...(o.asking.length ? [{ id: "block", label: `Block ${o.asking.length === 1 ? "this person" : `these ${o.asking.length} people`} everywhere you go (you blocked them${from ? ` in ${from}` : " where you came from"})`, on: c.block }] : []),
    ...(c.stay !== null ? [{ id: "stay", label: "Stay in the room there, as you were here (others there will see you)", on: c.stay }] : []),
    ...(c.stay !== null && o.offer.mic ? [{ id: "mic", label: "Keep my microphone on between worlds (others there will hear you as you arrive)", on: c.mic, enabled: c.stay }] : []),
    { id: "remember", label: `Skip this screen next time for this world${o.offer.verified ? "" : " (only for verified worlds)"}`, on: c.remember, enabled: o.offer.verified },
    { id: "askAlways", label: "Always stop here for this world (it won't be gone straight through to)", on: c.askAlways, enabled: o.offer.askable },
  ];
}

/** "Go as", where there is more than one way to go: by name, wearing their look, or plain. */
export function cardChoices(o: { chosen: Chosen; offer: Offer; visitor: Visitor }): NonNullable<CrossingCard["choices"]> {
  const v = o.visitor;
  const options = [
    ...(o.offer.name.shown ? [{ id: "name", label: `Yourself, by name: ${v.who!.name ?? label(v.who!.pubkey)}${o.offer.verified ? "" : " (only for verified worlds)"}`, enabled: o.offer.name.can }] : []),
    ...(o.offer.look ? [{ id: "look", label: o.offer.name.shown ? "A guest, wearing your look" : "Wearing your look" }] : []),
    // A guest has no name to leave behind: plain is said as what it is for them (UX walk item 6).
    { id: "plain", label: o.offer.name.shown ? "Plain: no look and no name" : "Plain: a different figure every visit" },
  ];
  return options.length > 1 ? [{ id: "as", label: "Go as", options, chosen: o.chosen.how }] : [];
}

/** "More about this place": the full address, what the world says of itself, and everything else there is to know. */
export function morePage(a: DoorAssessment, o: { fit: Fit; checkedMs: number }): NonNullable<CrossingCard["pages"]>[number] {
  const w = a.world;
  const lines: NonNullable<CrossingCard["pages"]>[number]["lines"] = [{ text: a.url }];
  if (w?.summary) lines.push({ text: w.summary });
  for (const said of aboutWords(w, { vr: true })) lines.push({ text: said.text, ...(said.tone === "warn" || said.tone === "bad" ? { warn: true } : {}) });
  if (o.fit.tone === "ok" || o.fit.tone === "plain") lines.push({ text: o.fit.text });
  const kit = kitNote(a.manifest?.kit, a.nswpAware);
  if (kit) lines.push({ text: kit });
  const download = worldDownload(w ? a.manifest?.worlds[w.d] : null);
  if (download && !download.heavy) lines.push({ text: download.words });
  const answered = Object.values(a.relayStatus).filter((x) => x === "eose").length;
  const total = Object.keys(a.relayStatus).length;
  lines.push({ text: `Checked in ${Math.round(o.checkedMs)} ms${total ? `, with ${answered} of ${total} relays answering` : ""}.` });
  return { id: MORE_PAGE, label: "More about this place", lines };
}

/** The whole card, as it stands for what they have chosen. Everything on it is BitPortal's, never the world's. */
export function cardFor(
  a: DoorAssessment,
  o: { fit: Fit; visitor: Visitor; chosen: Chosen; offer: Offer; asking: { key: string; where?: string }[]; countdown: boolean; checkedMs: number },
): CrossingCard {
  return {
    title: a.world?.title ?? "An unlisted site",
    address: a.url,
    lines: cardLines(a, o),
    switches: cardSwitches(o),
    choices: cardChoices(o),
    pages: [morePage(a, o)],
    buttons: [
      { id: BUTTONS.back, label: "Back" },
      { id: BUTTONS.go, label: `Go to ${hostOf(a)}` },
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

/** Gone (`straightAt`: when they set off, where nothing was asked); gone back (`refused` where the door went nowhere: why, as a reason code); or left to `/go/` as a page. */
export type VrCrossingResult = { went: true; straightAt?: number } | { back: true; refused?: string } | { flat: string };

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
  /** The announcement the door was drawn from: the check begins from it, and asks relays only for a newer one. */
  known?: NostrEvent;
  /** The world's entry point the door named (`/go/` reads it from its own address), if any. */
  entry?: string;
  /** A place the visitor named themselves: what they call it, and lines said first on its card. */
  own?: OwnPlace;
}): Promise<VrCrossingResult> {
  const req = parseAirlockFragment(new URL(o.airlock).hash);
  if (!req) return { flat: "request" };
  // Stop, while the door is checked: a known world goes straight through, and this is how they say "not this time".
  let held = false;
  void o.crossing.stop("Stop").then(() => {
    held = true;
  });
  const started = performance.now();
  const a = await (o.assess ? o.assess(req) : assessDoor(req, undefined, o.known ? { known: o.known } : {}));
  const checkedMs = performance.now() - started;
  const v = o.visitor ?? visitorHere();
  // A door that goes nowhere from here is said so on the card, with Back: nobody is dropped onto a flat page to read it.
  const end = deadEndOf(a, { allowAdult: !!INSTANCE.allowAdult });
  if (end || "fatal" in a) {
    await o.crossing.ask(deadEndCard(end ?? { title: "This door is blocked", lines: [], reason: "fatal" }, "fatal" in a ? (req.url ?? "") : a.url));
    o.crossing.dismiss();
    return { back: true, refused: end?.reason ?? "fatal" };
  }
  const w = a.world;
  // A site that hasn't adopted the protocol is a plain visit, as on `/go/`: nothing is added to its address, and it is
  // always asked, since going there leaves the headset.
  if (!a.nswpAware) {
    const plain = notAdoptedCard(a);
    // Of a world of theirs, what it is given is said by its own lines, not "nothing goes with you".
    const answer = await o.crossing.ask(withOwn(o.own ? { ...plain, lines: a.warnings.map((i) => ({ text: i.message, warn: true })) } : plain, o.own));
    if (answer.button !== BUTTONS.go) {
      o.crossing.dismiss();
      return { back: true };
    }
    keepCrossing(a, { remember: false, askAlways: ticksFor(a, o.store).askAlways }, o.store);
    try {
      sessionStorage.setItem(LAST_WORLD, new URL(a.origin).host);
    } catch {
      /* the next report says "where you came from" */
    }
    // Gone to by the whole page, never framed: it hasn't said it may be (`real` is nothing BitPortal shows).
    await o.move(targetOf(a), "about:blank", { ...a, onList: false, verification: null });
    return { went: true };
  }

  const verified = !!a.verification?.verified;
  const going = goingAs({ signedIn: !!v.who, verified, signsThere: v.signsThere, hasLook: !!v.look, once: null, asGuest: v.asGuest, remembered: v.remembered });
  const ticks = ticksFor(a, o.store);
  const asking = blocksToAsk(req.blocked, loadPendingBlocks(), loadBlockedEverywhere(), sessionValue(LAST_WORLD) ?? "");
  const fit = fitFor(w, "headset", checkedFor(w ? `${WORLD_KIND}:${w.pubkey}:${w.d}` : undefined));
  const offer: Offer = {
    name: { shown: !!v.who && !v.signsThere, can: going.canName },
    look: !!v.look,
    verified,
    askable: !!approvalKeyOf(a),
    mic: !!(req.joined && req.mic && v.micRecorded),
  };
  // What they start from is what `/go/` starts from; the card is theirs to change.
  const chosen: Chosen = {
    how: v.look || v.who ? going.mode : "plain",
    remember: ticks.approved,
    askAlways: ticks.askAlways,
    stay: req.joined ? true : null,
    mic: offer.mic && v.micMayTravel,
    block: false,
  };
  /** Through the door, as chosen. A pass to sign here is `/go/`'s to sign, with its own words while it waits. */
  const go = async (straight = false): Promise<VrCrossingResult> => {
    if (chosen.how === "name" && offer.name.can) return { flat: "pass" };
    keepCrossing(a, { remember: chosen.remember, askAlways: chosen.askAlways }, o.store);
    if (offer.name.shown) setGoesAsGuest(chosen.how !== "name");
    if (chosen.stay && offer.mic) setMicMayTravel(chosen.mic);
    if (asking.length) {
      if (chosen.block) storeBlockedEverywhere(withBlockedEverywhere(loadBlockedEverywhere(), asking.map((b) => b.key), asking[0]!.where));
      storePendingBlocks([]);
    }
    try {
      sessionStorage.setItem(LAST_WORLD, new URL(a.origin).host);
    } catch {
      /* the next report says "where you came from" */
    }
    const target = targetOf(a);
    const carry = carryOf(req, a, { stay: !!chosen.stay, mic: !!chosen.stay && chosen.mic, micRecorded: v.micRecorded, pressed: undefined, store: o.store });
    heedAirlock(req, carry);
    if (v.look || v.who) setGoMode(chosen.how);
    const look = lookFor(chosen.how, v.look ? inlineLook(v.look) : null, v.who?.pubkey ?? null);
    const straightAt = straight ? { straightAt: Date.now() } : {};
    await o.move(arrivalOf(target, { ...(o.entry ? { entry: o.entry } : {}), airlock: o.self, ...(INSTANCE.signer ? { signer: INSTANCE.signer } : {}), ...(look ? { look } : {}), immersive: true, carry }), target, a);
    return { went: true, ...straightAt };
  };

  // A door someone else chose (`ask=1`): the whole card, whatever their setting.
  const crossing = crossingOf(a, { asking: asking.length, fit: fit.tone, doors: doorsOf(loadSettings()), ask: req.ask === true, held, unmet: going.unmet, store: o.store });
  if (crossing === "straight" && !held) return go(true);
  // The first door that checks out: the card, once, with the kit's note on what straight through means and where to
  // turn it off. Shown, it is not shown again.
  const note = crossing === "note";
  if (note) noteDoors();
  const noted = (lines: CrossingCard["lines"]): CrossingCard["lines"] => (note ? [{ text: DOORS_NOTE }, ...(lines ?? [])] : lines);
  // Each change on the card is said back on it (how they go, the microphone's switch with staying), and holds the
  // countdown: nobody is taken through while they are changing what goes with them.
  const onChange = (now: { switches: Record<string, boolean>; choices: Record<string, string> }): void => {
    const as = now.choices.as;
    if (as === "name" || as === "look" || as === "plain") chosen.how = as;
    chosen.remember = now.switches.remember ?? chosen.remember;
    chosen.askAlways = now.switches.askAlways ?? chosen.askAlways;
    if (chosen.stay !== null) chosen.stay = now.switches.stay ?? chosen.stay;
    chosen.mic = now.switches.mic ?? chosen.mic;
    chosen.block = now.switches.block ?? chosen.block;
    o.crossing.update({ lines: [...(o.own?.lines ?? []), ...(noted(cardLines(a, { fit, visitor: v, chosen, offer })) ?? [])], switches: cardSwitches({ chosen, offer, asking }), countdown: undefined });
  };
  const card = (countdown: boolean): CrossingCard => {
    const made = cardFor(a, { fit, visitor: v, chosen, offer, asking, countdown, checkedMs });
    return withOwn({ ...made, lines: noted(made.lines), onChange }, o.own);
  };
  let answer = await o.crossing.ask(card(crossing === "countdown" && !held));
  // Cancel stops the countdown and leaves the card, as they left it: they choose again on it.
  while (answer.button === "cancel") answer = await o.crossing.ask(card(false));
  if (answer.button === BUTTONS.go || answer.button === "timeout") return go();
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

/** How the page stood as it moved on: for trials, and nothing else. */
export interface HeldMove {
  presenting: boolean;
  carried: boolean;
  to: string;
}

/**
 * Move to a world while the headset session is still held, never after ending it: BitBrowser carries a move made while
 * it is held into the next page (from inside the shell's frame, it is the top page that moves). Elsewhere nothing
 * carries a session, so it is ended and the world offers VR again.
 *
 * `stopped`: BitBrowser's Go back stopped the load before the world answered, so this page is still here, its session
 * still on, and the crossing is to be undone (shared/stopped.ts).
 */
export async function moveWhileHeld(
  arrival: string,
  real: string,
  a: { onList: boolean; verification: { verified?: boolean } | null; world?: { title?: string } | null },
  session: () => XRSession | null | undefined,
  said?: (m: HeldMove) => void,
  stopped?: () => void,
  /** From the Airlock's own page: the world takes its place in the tab's history (`goFrom`), in BitBrowser too. Never from the room. */
  replace = false,
): Promise<void> {
  const there = await toLocal(arrival);
  if (a.onList || a.verification?.verified) markShown(real);
  said?.({ presenting: !!session(), carried: inBitBrowser(), to: there });
  if (inBitBrowser()) {
    const tab = inShell() ? window.top! : window;
    if (stopped) whenStopped(stopped, tab, session);
    return void (replace ? tab.location.replace(there) : tab.location.assign(there));
  }
  try {
    await session()?.end();
  } catch {
    /* already ended */
  }
  goFrom(there, { real, title: a.world?.title, replace });
}

