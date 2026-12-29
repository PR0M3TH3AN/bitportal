/**
 * BitPortal's Airlock (NSWP spec §6.2–§6.5). It is served from the same
 * origin as the lobby, so a visitor returning from a world comes back to
 * their own client. A static page: the destination arrives in the fragment,
 * nothing is sent to a server BitPortal runs, and the visitor confirms before
 * leaving. A visitor who is already signed in can go by name (NSWP-10); the
 * Airlock never asks anyone to sign in.
 *
 * Adapted from the NSWP reference Airlock (MIT).
 */
import {
  audienceOf,
  wayWithoutDestination,
  atTheDoor,
  DOORS_NOTE,
  fragmentSaysImmersive,
  finalizeEvent,
  getPublicKey,
  fromLocal,
  parseAirlockFragment,
  tallyRatings,
  WORLD_KIND,
  type Issue,
  shortNpub,
  toLocal,
  worldDownload,
} from "@nswp/core";

import bundleJson from "../starter/starter-set.json";
import { buildCatalog, type StarterBundle } from "../shared/catalog.js";
import { INSTANCE, sendsPass } from "../shared/instance.js";
import { followedAuthors, loadFollowed } from "../shared/lists.js";
import { countedFor, fetchRatings, keptFollows, ratingWords } from "../shared/ratings.js";
import { checkedFor, fitFor, formOf } from "../shared/fit.js";
import { goesAsGuest, goMode, inlineLook, loadLook, setGoesAsGuest, setGoMode, type GoMode } from "../shared/look.js";
import { forgetWhoDoor, keepWhoDoor, tabStore, takeOnce, whoDoorFrom, withAgents } from "../shared/who.js";
import { issuePass } from "../shared/pass.js";
import { checkedSigner, knownSignedIn, quietSigner, type Signer } from "../shared/session.js";
import { fetchProfiles, label, profileOf } from "../shared/profiles.js";
import { doorsOf, loadSettings, noteDoors } from "../shared/settings.js";
import { ARRIVED_JOINED, ARRIVED_MOVING, ARRIVED_SETTINGS, carriedOn, micMayTravel, setMicMayTravel } from "../shared/travel.js";
import { heedAirlock, roomRecordHeld } from "../shared/room-record.js";
import { refusedEnd, tellCrossing, tellDoorTime, type CrossingEnd } from "../shared/tell-outcome.js";
import { takePress } from "../shared/door-press.js";
import { enterShell, goFrom, helloShell, inShell, linksLeaveWhole, markShown, refusesFrame } from "../shared/shell.js";
import { inBitBrowser } from "../shared/shell-way.js";
import { moveOnCarried, releaseHeld, takeGranted } from "../shared/carry-session.js";
import { arriveFromHeadset, askThroughKit } from "./arrive.js";
import { shellNavigate, throughShell } from "./through.js";
import { controls } from "./menu.js";
import { kitNote } from "../shared/kit.js";
import { blocksToAsk, loadBlockedEverywhere, loadPendingBlocks, storeBlockedEverywhere, storePendingBlocks, withBlockedEverywhere } from "../shared/blocked.js";
import { handOver } from "../shared/moved.js";
import { DebugLog } from "nswp-sdk/debug-log";
import { bitportalDoor } from "../shared/debug/bitportal.js";
import { logsKept } from "../shared/debug/switch.js";
import { madeHere } from "../shared/debug/device.js";
import {
  approvalKeyOf,
  arrivalOf,
  assessDoor,
  carriedSettings,
  carryOf,
  crossingOf,
  deadEndOf,
  formToCarry,
  goingAs,
  aboutWords,
  hostOf,
  DEAD_END_WORDS,
  doorIsClean,
  type DoorAssessment,
  pinPublisher,
  starterCatalog,
  GO_AS_NOTES,
  goingWords,
  isReferenceWorld,
  keepCrossing,
  LAST_WORLD,
  lookFor,
  statusWords,
  targetOf,
  ticksFor,
  withBlocked,
} from "../shared/airlock-core.js";

/** The last world this Airlock sent the visitor to, as a host: where a block they report was most likely made. */
const lastWorld = (): string => {
  try {
    return sessionStorage.getItem(LAST_WORLD) ?? "";
  } catch {
    return "";
  }
};
/**
 * What the visitor is pressing this page with: their fingers, or a mouse. Seen here, on their own client's page,
 * it is worth more than what a link says of where they came from, so it is what goes on with them when it is known
 * (NSWP-11, "The same form on the other side").
 */
let pressedWith: "touch" | "desk" | undefined;
addEventListener(
  "pointerdown",
  (e) => {
    const type = (e as PointerEvent).pointerType;
    if (type === "touch") pressedWith = "touch";
    else if (type === "mouse") pressedWith = "desk";
  },
  { capture: true, passive: true },
);

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const SELF = `${location.origin}${location.pathname}`;
/**
 * This Airlock's address as a world is given it, for the way back. On a development server that is the real
 * address this copy stands for, which the world follows back to this copy (core, local.ts). Everywhere else it
 * is this page's own address.
 */
const selfForWorlds = (): Promise<string> => fromLocal(SELF);
function el(tag: string, attrs: Record<string, string> = {}, ...children: (Node | string)[]): HTMLElement {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  e.append(...children);
  return e;
}

function chip(text: string, kind: "ok" | "warn" | "bad" | "plain" = "plain"): HTMLElement {
  return el("span", { class: `chip ${kind}` }, text);
}

function issueList(issues: Issue[], kind: "warn" | "bad"): HTMLElement {
  return el("ul", { class: `issues ${kind}` }, ...issues.map((i) => el("li", {}, i.message)));
}

/** While a stranger's world is held, the door page asks again by itself this often, this many times, then waits for a press. */
const HELD_AGAIN_MS = 8000;
const HELD_AGAIN_MOST = 8;

/**
 * Whether `/go/`, passing a visitor in a headset straight on to the room, holds their session as it goes: in BitBrowser,
 * which carries a move made while one is held (shared/carry-session.ts), and in a page of its own. In the frame of the
 * page that keeps the screen, that page stays, and the room comes up in the frame as before.
 */
const carriesOn = (fromHeadset: boolean): boolean => fromHeadset && inBitBrowser() && !inShell();

function entryFromFragment(): string | undefined {
  return parseAirlockFragment(location.hash)?.entryPoint;
}


/**
 * This door's steps, in listed words and times: never which world, who, or why one isn't opened (shared/debug/). This
 * page is gone a moment later, so it is left on this device as the page goes, the last door only, for the menu's Help.
 */
const log = new DebugLog(bitportalDoor, madeHere());
log.on = logsKept(() => localStorage);
let logged = false;
const asked = (way: (typeof bitportalDoor.events.asked.for)[number], headset: boolean): void => {
  logged = true;
  log.add("asked", { from: headset ? "headset" : "screen", for: way });
};
type DoorResult = (typeof bitportalDoor.events.door.result)[number];
/** The results that end a crossing, by the daily totals' words. The others go on to another way, or ask again. */
const ENDS: Partial<Record<DoorResult, CrossingEnd>> = { went: "went", "whole-tab": "went", stayed: "stayed" };
/** One page of this is one crossing, and is told once: a dead end first, and not also the Back pressed on it. */
let ended = false;
/** When the door was pressed in the room, and whether it is being gone straight through: how long they waited is told then. */
let pressedAt: number | null = null;
let straight = false;
/** What going back means: they stayed, or the door couldn't be opened just now. */
let backIs: CrossingEnd = "stayed";
const endedAs = (way: (typeof bitportalDoor.events.door.way)[number], end: CrossingEnd | undefined): void => {
  if (ended || !end) return;
  ended = true;
  tellCrossing(way, end);
};
const doorWas = (way: (typeof bitportalDoor.events.door.way)[number], result: DoorResult): void => {
  log.add("door", { way, result, ms: performance.now() });
  endedAs(way, result === "back" ? backIs : ENDS[result]);
};
/** The headset's own answers that go on to this page, by the log's words. */
const FLAT: Record<string, DoorResult> = { "no-headset": "no-headset", "no-session": "no-session", failed: "failed", request: "bad-request", pass: "no-pass" };
const checkWas = (a: DoorAssessment | { fatal: Issue }): (typeof bitportalDoor.events.check.result)[number] => {
  if ("fatal" in a) return a.fatal.code === "destination_unresolved" ? "not-found" : "bad-address";
  if (a.operators.say === "held") return "list-unread";
  return deadEndOf(a, { allowAdult: !!INSTANCE.allowAdult }) ? "not-here" : "ready";
};
addEventListener("pagehide", () => {
  if (!logged || !log.on) return;
  try {
    log.keep(localStorage);
  } catch {
    /* a browser that keeps nothing */
  }
});

async function render(): Promise<void> {
  // Opened as a page of its own at a desk, it is opened again inside the page that keeps the screen filled from
  // world to world (shared/shell.ts): the same address, and everything below happens there instead.
  // At BitPortal's old address after the move's switch: handed over, or sent on, to the new (shared/moved.ts).
  if (handOver()) return;
  if (enterShell()) return;
  pressedAt = takePress();
  helloShell({ saidByKit: true });
  // Inside the page that keeps the screen, a link to a page that won't be framed (the front page, the lobby, the
  // page a look is made on) opens in the whole page, on every screen this shows: without it the frame shows
  // "refused to connect" and the visitor is stranded (the owner, 2026-11-21).
  linksLeaveWhole();
  const main = $("main");
  const req = withAgents(parseAirlockFragment(location.hash), location.hash);
  // Asked, from inside a world, for something of their own first: to say who they are, or to change how they look
  // (who.ts). Both are kept here, so they are brought here to do it, with the door kept for the way back: to the
  // place they sign in, or to the room, where a look is changed. Either way they step out of the crossing's room
  // as they would coming home, with their settings and their way of moving as they left the world. Nothing has
  // been checked or decided yet: the door is checked when they come back through here, like any other.
  if (req?.who) {
    const door = whoDoorFrom(location.hash, Date.now());
    if (door) {
      asked("who", !!req.immersive);
      keepWhoDoor(door, tabStore());
      try {
        if (req.settings) sessionStorage.setItem(ARRIVED_SETTINGS, JSON.stringify(req.settings));
        if (req.moving === "intense") sessionStorage.setItem(ARRIVED_MOVING, req.immersive ? "headset" : "desk");
      } catch {
        /* the place they arrive keeps what it had */
      }
      // To the room, either way, with its menu up on what they came for: their look, or who they are. Signing
      // in is done there as in every world, in the sign-in address's own window. No other place is gone to.
      // Or to their agents (NSWP docs/plans/agents-panel-in-every-worlds-vr.md, way 3): the room's menu on Agents.
      const what = req.who === "look" ? "look" : (req.who as string) === "agents" ? "back&agents" : "back&you";
      await moveOnCarried(`/walk/#${what}${req.immersive ? "&xr=1" : ""}`, carriesOn(!!req.immersive));
      return;
    }
  }
  // What they pressed on the sign-in page for this door, if they have just come from it. Any crossing ends the offer.
  const once = req ? takeOnce(location.hash, tabStore()) : null;
  forgetWhoDoor(tabStore());
  if (!req) {
    // Opened with no destination: the visitor is coming home (NSWP spec §6.3).
    // Nothing is being crossed into, so there is nothing to confirm. A fragment
    // that is present but unreadable still gets the explanation below.
    // A world may add that the visitor left a headset session to come home (xr=1). It is still the way home.
    const way = wayWithoutDestination(location.hash);
    if (way) {
      const fromHeadset = way.immersive;
      asked("home", fromHeadset === true);
      // Home is the Room, for everyone (docs/plans/the-room-is-home.md): a home world of their own stands in its second
      // frame, one press from there, and the way home from any world lands in the Room.
      // In the room where they came from: they stay joined at home too. Their microphone goes along as it was, unless
      // they said it shouldn't, and only on this site's own record that it was on (the shell saw it: room-record.ts),
      // never on the link the world wrote: a link is anyone's to write.
      // How they move goes with them too: a preference, with nothing to decide about it.
      const carry = { ...carriedOn(way, { stay: true, mic: micMayTravel() && roomRecordHeld() }), ...withBlocked(), ...(way.moving ? { moving: way.moving } : {}), ...formToCarry(pressedWith, undefined), ...carriedSettings(way.settings) };
      heedAirlock(way, carry);
      // Who they blocked where they came from is a link's word. Nothing is asked on the way home, so it waits:
      // for the next door, or for Settings.
      if (way.blocked) storePendingBlocks(blocksToAsk(way.blocked, loadPendingBlocks(), loadBlockedEverywhere(), lastWorld()));
      // Home is the room, whichever way they left: by one of its doors, from the list, or by a link from somewhere
      // else. They are coming from a world, on foot or in a headset, and a page of text is no place to land from
      // one. The list is one press away in the room. The room is told they are coming back, so they arrive in the
      // chamber they left a world in.
      const home = new URL("/walk/", location.origin);
      home.hash = fromHeadset ? "back&xr=1" : "back";
      // What they set in the world they left comes home with them: the room begins from it.
      if (way.settings) {
        try {
          sessionStorage.setItem(ARRIVED_SETTINGS, JSON.stringify(way.settings));
        } catch {
          /* the room keeps what it had */
        }
      }
      if (way.moving === "intense") {
        try {
          sessionStorage.setItem(ARRIVED_MOVING, fromHeadset ? "headset" : "desk");
        } catch {
          /* they turn it on themselves */
        }
      }
      if ("joined" in carry && carry.joined) {
        try {
          sessionStorage.setItem(ARRIVED_JOINED, carry.mic ? "mic" : "joined");
        } catch {
          /* the room asks, as before */
        }
      }
      await moveOnCarried(home.href, carriesOn(fromHeadset));
      return;
    }
    // Something was said after the # and it can't be read: it came from a world (a way home it couldn't make out,
    // a link cut short), and a page of text is no place to land from one. Home is the room, as above. Only an
    // Airlock opened with nothing at all after its address explains itself.
    if (location.hash.replace(/^#/, "").trim()) {
      const xr1 = /(^|&)xr=1(&|$)/.test(location.hash.replace(/^#/, ""));
      asked("home", xr1);
      await moveOnCarried(`/walk/#back${xr1 ? "&xr=1" : ""}`, carriesOn(xr1));
      return;
    }
    document.body.classList.remove("door-transit");
    $("landing").hidden = false;
    $("checking").hidden = true;
    return;
  }
  $("landing").hidden = true;
  $("checking").hidden = false;
  // From a headset, on the way into a world: shown in VR at once, and the session asked for first thing (go/arrive.ts).
  const arriving = req.immersive ? arriveFromHeadset() : Promise.resolve(null);
  // A way to stop, while the door is being checked: a crossing to a place they know goes straight through, and this
  // is how they say "not this time". Pressed, the whole screen is shown and they are asked.
  let held = false;
  const stop = el("button", { class: "button", id: "hold", type: "button" }, "Stop here");
  stop.addEventListener("click", () => {
    held = true;
    stop.replaceWith(el("span", { class: "muted", id: "held" }, " You'll be asked before going."));
  });
  $("checking").append(stop);
  const started = performance.now();
  asked("world", !!req.immersive);
  const assessing = assessDoor(req);
  void assessing.then((a) => log.add("check", { by: req.naddr ? "nostr" : "address", result: checkWas(a), ms: performance.now() - started }), () => {});
  // In a browser that takes doors itself, come from a headset: a clean door is handed to it to go through, with no
  // chamber here (go/through.ts). Anything off, or no session to carry, and the chamber below asks as ever.
  const navigate = req.immersive && !inShell() ? shellNavigate() : null;
  if (navigate) {
    const known = req.naddr ? starterCatalog()?.entries.find((e) => e.event.pubkey === req.naddr!.pubkey && e.world.d === req.naddr!.identifier)?.world.title : undefined;
    $("checking-text").textContent = `Finding ${known ?? "where this door leads"}…`;
    const through = await throughShell({
      req,
      assessing,
      navigate,
      // Straight through only where the kit's rule says so: with "Ask at each door" on, or the first such door (its
      // note), the chamber below shows the card.
      clean: (a): a is DoorAssessment => doorIsClean(a, { allowAdult: INSTANCE.allowAdult }) && atTheDoor(doorsOf(loadSettings()), true, { ask: req.ask === true }) === "through",
      take: async () => takeGranted({ ask: askThroughKit(await arriving, (init) => navigator.xr!.requestSession("immersive-vr", init)) }),
      carry: (a) => {
        const carry = carryOf(req, a, { stay: true, mic: micMayTravel(), micRecorded: roomRecordHeld(), pressed: pressedWith });
        heedAirlock(req, carry);
        return carry;
      },
      went: (a) => {
        // Said as it is handed over: a browser that goes doesn't come back to say so.
        doorWas("browser", "went");
        pinPublisher(a);
        try {
          sessionStorage.setItem(LAST_WORLD, new URL(a.origin).host);
        } catch {
          /* the next report says "where you came from" */
        }
      },
      held: () => held,
    });
    if (through === "gone") return;
    doorWas("browser", through === "stayed" ? "stayed" : held ? "stopped" : "handed-on");
    if (through === "stayed") {
      // The browser asked them and they stayed, or it wouldn't open the door: back where they were.
      await releaseHeld();
      history.back();
      return;
    }
    $("checking-text").textContent = "Checking destination…";
  }
  // Arrived at from a headset: the same chamber and card as the room's doors, in the headset (go/vr.ts, loaded only
  // for them). Gone, or gone back, there is nothing for this page to do. Otherwise it goes on as a page: asked, not
  // gone straight through, where they stopped in the headset or the card couldn't carry the door.
  if (req.immersive) {
    const { crossInHeadset } = await import("./vr.js");
    const there = await crossInHeadset({ controls, req, assessing, self: await selfForWorlds(), entry: entryFromFragment(), emulate: new URLSearchParams(location.search).get("xr") === "emulate" });
    if ("back" in there) {
      const why = deadEndOf(await assessing, { allowAdult: !!INSTANCE.allowAdult });
      if (why) endedAs("headset", refusedEnd(why.reason));
    }
    doorWas("headset", "went" in there ? "went" : "back" in there ? "back" : FLAT[there.flat] ?? "handed-on");
    if ("went" in there || "back" in there) return;
    if (there.flat !== "no-headset" && there.flat !== "no-session") held = true;
  }
  const a = await assessing;
  $("checking").hidden = true;
  const nowhere = deadEndOf(a, { allowAdult: !!INSTANCE.allowAdult });
  // With the lists unread this page asks again by itself: how that ends is known only as they go, or go back.
  if (nowhere && "operators" in a && a.operators.say === "held") backIs = "unreachable";
  else if (nowhere) endedAs("page", refusedEnd(nowhere.reason));
  if ("fatal" in a) {
    main.append(
      el("section", { class: "card blocked" }, el("h1", {}, DEAD_END_WORDS.blocked.title), el("p", {}, a.fatal.message), el("p", { class: "muted small" }, `Reason: ${a.fatal.code}`), el("div", { class: "actions" }, backButton())),
    );
    return;
  }

  // The operators' lists: a world they block is never opened, by any door or link; a stranger's waits while the
  // lists are unread, with no way on but to ask again.
  if (a.operators.say === "blocked") {
    main.append(
      el(
        "section",
        { class: "card blocked", id: "blocked-operator" },
        el("h1", {}, DEAD_END_WORDS.blocked.title),
        el("p", { class: "host" }, el("span", { class: "prefix" }, a.hostPrefix), el("strong", {}, a.domain)),
        el("p", {}, DEAD_END_WORDS.blocked.line),
        el("p", { class: "muted small" }, `Reason: ${a.operators.reason}`),
        el("div", { class: "actions" }, backButton()),
      ),
    );
    return;
  }
  if (a.operators.say === "held") {
    const again = el("button", { class: "button", type: "button", id: "ask-again" }, "Ask again");
    again.addEventListener("click", () => {
      try {
        sessionStorage.removeItem(`bitportal:held-again:${location.hash}`);
      } catch {
        /* asked again all the same */
      }
      location.reload();
    });
    // It asks again by itself for a while: never past an unread list, and never a Continue.
    const tries = Number(sessionStorage.getItem(`bitportal:held-again:${location.hash}`) ?? "0");
    const line = el("p", { class: "muted", id: "held-again" }, tries < HELD_AGAIN_MOST ? "Asking the relays again in a few seconds." : "No relay has given it this time. Ask again, or go back.");
    if (tries < HELD_AGAIN_MOST)
      setTimeout(() => {
        try {
          sessionStorage.setItem(`bitportal:held-again:${location.hash}`, String(tries + 1));
        } catch {
          /* asked again all the same */
        }
        location.reload();
      }, HELD_AGAIN_MS);
    main.append(
      el(
        "section",
        { class: "card blocked", id: "held-operator" },
        el("h1", {}, DEAD_END_WORDS.held.title),
        el("p", { class: "host" }, el("span", { class: "prefix" }, a.hostPrefix), el("strong", {}, a.domain)),
        el("p", {}, DEAD_END_WORDS.held.line),
        line,
        el("p", { class: "muted small" }, `Reason: ${a.operators.reason}`),
        el("div", { class: "actions" }, again, backButton()),
      ),
    );
    return;
  }

  try {
    sessionStorage.removeItem(`bitportal:held-again:${location.hash}`);
  } catch {
    /* nothing kept */
  }

  // Whoever runs this copy has said it won't send anyone to a world that is for adults. The address is still shown,
  // as it always is: this is about what this site does, not about where a visitor may go.
  if (a.world && !INSTANCE.allowAdult && audienceOf(a.world) === "adult") {
    main.append(
      el(
        "section",
        { class: "card blocked", id: "blocked-adult" },
        el("h1", {}, DEAD_END_WORDS.adult.title),
        el("p", { class: "host" }, el("span", { class: "prefix" }, a.hostPrefix), el("strong", {}, a.domain)),
        el("p", {}, a.world.audience === "adult" ? DEAD_END_WORDS.adult.says : DEAD_END_WORDS.adult.taken),
        el("p", {}, DEAD_END_WORDS.adult.why),
        el("p", { class: "muted small" }, "Reason: adult_not_allowed"),
        el("div", { class: "actions" }, backButton()),
      ),
    );
    return;
  }

  const verified = !!a.verification?.verified;
  const entry = entryFromFragment();
  // Read on a headset's flat panel with a controller's ray: everything to press is larger.
  if (req.immersive) document.body.classList.add("from-vr");
  const approvalKey = approvalKeyOf(a);
  const ticks = ticksFor(a);
  // People a world says the visitor blocked there, and any still waiting from a trip home. A question to answer,
  // so this screen isn't hurried past.
  const asking = blocksToAsk(req.blocked, loadPendingBlocks(), loadBlockedEverywhere(), lastWorld());
  const askAlways = ticks.askAlways;

  const host = el("p", { class: "host" }, el("span", { class: "prefix" }, a.hostPrefix), el("strong", {}, a.domain));
  const standing = statusWords(a);
  const status = chip(standing.text, standing.tone);
  const chips = el("div", { class: "chips" });
  const w = a.world;
  // What kind of place this is, and whether this device can run it (spec §6.7).
  const vr = navigator.xr ? await navigator.xr.isSessionSupported("immersive-vr").catch(() => false) : false;
  // What kind of place this is, what it does with what visitors carry, its comfort and who it is for (aboutWords,
  // shared with the card in the headset's chamber).
  for (const said of aboutWords(w, { vr })) chips.append(chip(said.text, said.tone));
  // What the people this visitor has reason to trust thought of it (NSWP-13): the curators of the lists they use
  // and, from what this device kept at home, the people they follow. Relays are asked about the world, as they
  // were for its announcement, and about nobody.
  if (w?.coordinate) {
    const coordinate = w.coordinate;
    const me = knownSignedIn()?.pubkey ?? null;
    let own: string[] = [];
    try {
      own = [buildCatalog(bundleJson as unknown as StarterBundle).curator.pubkey];
    } catch {
      /* a broken bundle: only the lists they follow, then */
    }
    const curators = [...new Set([...own, ...INSTANCE.operators, ...followedAuthors(loadFollowed())])];
    void fetchRatings(loadSettings().relays, [coordinate], curators)
      .then((events) => {
        const words = ratingWords(tallyRatings(events, { world: coordinate, counted: countedFor(curators, keptFollows(me)), me, worldUrl: w.url }), !!me);
        if (words) chips.prepend(chip(`Rated ${words}`));
      })
      .catch(() => {});
  }

  const device = el("p", { class: "muted" }, vr ? "This device can enter VR. You'll press Enter VR again on arrival." : "This device can't enter VR; the world opens in your browser.");

  // Whether it suits the form the visitor is in: a phone, a desk, a headset. What this copy found when it tried the
  // world itself comes before what the world's maker says (fit.ts). Said up front only when there is a problem.
  const form = formOf({ immersive: req.immersive, form: pressedWith ?? req.form, touchMain: matchMedia("(pointer: coarse)").matches });
  const fit = fitFor(w, form, checkedFor(w ? `${WORLD_KIND}:${w.pubkey}:${w.d}` : undefined));
  const fitLine = el("p", { class: `fit fit-${fit.tone}`, id: "fit" }, fit.text);

  // The screen is three things: where the door leads, anything the visitor has to know or answer before going, and
  // the way through. Everything else is one press away under "More about this place", and reading it holds the
  // crossing where it is.
  const more = el("details", { class: "more", id: "more" }, el("summary", {}, "More about this place")) as HTMLDetailsElement;
  const body = el("div", { class: "more-body" });
  more.append(body);
  body.append(el("p", { class: "full-url muted" }, a.url), w?.summary ? el("p", {}, w.summary) : "", chips, fit.tone === "ok" || fit.tone === "plain" ? fitLine : "", device);
  // How old the world's own controls are, when they are older than this copy's (kit.ts). Something to know, down
  // here with the rest of what there is to know: it is not a warning and decides nothing about the crossing.
  const kit = kitNote(a.manifest?.kit, a.nswpAware);
  if (kit) body.append(el("p", { class: "small muted", id: "kit-note" }, kit));
  // How big the world says its first download is, from its own manifest (`budgets.initial_download_mb`; the kit's
  // `worldDownload`, spec §10.1). Its claim, said in its words, and never a reason not to go: within the budget it is
  // here with the rest; above it ("a lot on a phone's data") it is up front, so nobody on a phone's data is surprised.
  const download = worldDownload(w ? a.manifest?.worlds[w.d] : null);
  const downloadLine = download ? el("p", { class: download.heavy ? "fit fit-warn" : "small muted", id: "download" }, download.words) : null;
  if (downloadLine && !download!.heavy) body.append(downloadLine);

  const card = el(
    "section",
    { class: "card" },
    el("p", { class: "leaving" }, "This door leads to"),
    host,
    el("div", { class: "title-row" }, w ? el("h1", {}, w.title) : el("h1", {}, "An unlisted site"), status),
    fit.tone === "warn" || fit.tone === "bad" ? fitLine : "",
    download?.heavy && downloadLine ? downloadLine : "",
  );
  if (a.warnings.length) card.append(issueList(a.warnings, "warn"));

  // How to go: by name, as a guest wearing your look, or plain (NSWP-05,
  // NSWP-10). Only a world that reads the arrival context is told anything,
  // and only on this trip.
  const mine = a.nswpAware ? loadLook() : null;
  // Who is signed in, from this browser's own note of what the signer last said: nothing is loaded from the sign-in
  // address here and nothing is asked, so the Airlock never waits on another site. It decides what this screen
  // says; a pass is signed only by the signer itself, which is asked then. `?signer=test` stands in a throwaway.
  const testKey = new URLSearchParams(location.search).get("signer") === "test" ? crypto.getRandomValues(new Uint8Array(32)) : null;
  const who: { pubkey: string; name?: string } | null = !a.nswpAware ? null : testKey ? { pubkey: getPublicKey(testKey), name: "Test visitor" } : knownSignedIn();
  // The name and the picture people will see are the ones in the visitor's own Nostr profile (profiles.ts). What
  // this browser already knows of it is used at once; it is asked for here only the first time.
  let picture = "";
  // And the few words about themselves, from the same place: the card people see when they choose them.
  let about = "";
  // The throwaway test identity may be given a throwaway picture and a few words, so both can be tried without anybody's own.
  if (testKey) {
    try {
      picture = sessionStorage.getItem("bitportal:test-picture") ?? "";
      about = sessionStorage.getItem("bitportal:test-about") ?? "";
    } catch {
      /* none */
    }
  }
  if (who && !testKey) {
    if (!profileOf(who.pubkey)) await fetchProfiles([who.pubkey], loadSettings().relays, { timeoutMs: 2500 });
    else void fetchProfiles([who.pubkey], loadSettings().relays);
    const mineNow = profileOf(who.pubkey);
    if (mineNow?.name) who.name = mineNow.name;
    picture = mineNow?.picture ?? "";
    about = mineNow?.about ?? "";
  }
  // Where this host names a sign-in address, a visitor signs in at the world itself, in that address's window, and
  // its signer makes the pass (NSWP-10, "A pass from the signer"). So nothing that says who they are is sent from
  // here, and a world learns nothing until they say yes there. Elsewhere, as before: by name is for a site that has
  // proved it is who it says, since a pass names the visitor's key for good.
  const signsThere = !sendsPass();
  let signInHost = "your sign-in address";
  try {
    if (INSTANCE.signer) signInHost = new URL(INSTANCE.signer).host;
  } catch {
    /* said without its name */
  }
  // Signed in is signed in everywhere (NSWP-10): to a site that has proved who it is they go by name, with nothing
  // to choose at each door, unless they have said to go as a guest. What they pressed a moment ago where they
  // signed in, for this door, comes first: it is their choice for this trip. `unmet`: they asked to go by name and
  // can't, which is something to be told, not hurried past.
  const { mode, canName, unmet } = goingAs({ signedIn: !!who, verified, signsThere, hasLook: !!mine, once, asGuest: goesAsGuest(), remembered: goMode() });
  const NOTES = GO_AS_NOTES;
  const SIGN_IN_THERE = `To be known by name there, sign in at the world itself: under You, choose Sign in, and a window from ${signInHost} asks you once. Until then nobody there is told who you are.`;
  const note = el(
    "p",
    { class: unmet && !signsThere ? "small go-as-note verify-warn" : "small go-as-note", id: "go-as-note", role: "status" },
    unmet ? (signsThere ? SIGN_IN_THERE : who ? "This site hasn't proved it is the one its announcement names, so you can't go there by name. You would go as a guest." : "You aren't signed in in this browser, so you would go as a guest.") : NOTES[mode],
  );
  const option = (value: GoMode, text: string, enabled = true) =>
    el("label", {}, el("input", { type: "radio", name: "go-as", value, id: `go-${value}`, ...(mode === value ? { checked: "" } : {}), ...(enabled ? {} : { disabled: "" }) }), ` ${text}`);
  // Asked of the card's own body, which holds the choice whether or not the card is on the page yet: asked of the
  // page, the line that says how they are going read "as a guest" for someone going by name, until they touched it.
  const chosen = (): GoMode => (body.querySelector<HTMLInputElement>('input[name="go-as"]:checked')?.value as GoMode | undefined) ?? "plain";
  const identity =
    mine || who
      ? el(
          "fieldset",
          { class: "identity" },
          el("legend", {}, "Go as"),
          who && !signsThere ? option("name", `Yourself, by name: ${who.name ?? label(who.pubkey)}${testKey ? " (testing: a throwaway identity)" : ""}${verified ? "" : " (only for verified worlds)"}`, canName) : "",
          mine ? option("look", who && !signsThere ? "A guest, wearing your look" : "Wearing your look") : "",
          // A guest has no name to leave behind (UX walk, 2026-12-16, item 6): plain is said as what it is for them.
          option("plain", who && !signsThere ? "Plain: no look and no name" : "Plain: a different figure every visit"),
          note,
          el("p", { class: "small" }, el("a", { href: "/walk/#look" }, mine ? "Change your look" : "Make a look"), ...(who || signsThere ? [] : [". To go by name, ", el("a", { href: "/account/?back=history" }, "sign in first"), "."])),
          signsThere ? el("p", { class: "small", id: "sign-in-there" }, SIGN_IN_THERE) : "",
        )
      : el(
          "p",
          { class: "small go-as-note" },
          a.nswpAware ? "You'll arrive plain: a different figure every visit. " : "This site hasn't adopted the protocol, so nothing about you goes with you. ",
          ...(a.nswpAware ? (signsThere ? [el("a", { href: "/walk/#look" }, "Make a look"), ` to be recognised from world to world. ${SIGN_IN_THERE}`] : [el("a", { href: "/walk/#look" }, "Make a look"), " to be recognised from world to world, or ", el("a", { href: "/account/?back=history" }, "sign in"), " to go by name."]) : []),
        );
  identity.addEventListener("change", () => {
    // Their own hand, on their own client's screen: as a guest from now on, or as themselves again.
    // (Where they sign in at the world, there is no such choice here, and choosing a look says nothing of it.)
    if (who && !signsThere) setGoesAsGuest(chosen() !== "name");
    note.textContent = NOTES[chosen()];
    note.className = "small go-as-note";
  });
  body.append(identity);

  const remember = el(
    "div",
    { class: "remember" },
    el("input", {
      type: "checkbox",
      id: "remember",
      ...(verified ? {} : { disabled: "" }),
      ...(ticks.approved ? { checked: "" } : {}),
    }),
    el("label", { for: "remember" }, "Skip this screen next time for this world", verified ? "" : el("span", { class: "muted" }, " (only for verified worlds)")),
  );
  body.append(remember);
  // The other way about: a place they know, where they would still rather be asked.
  const always = el(
    "div",
    { class: "remember" },
    el("input", { type: "checkbox", id: "always-ask", ...(askAlways ? { checked: "" } : {}), ...(approvalKey ? {} : { disabled: "" }) }),
    el("label", { for: "always-ask" }, "Always stop here for this world", el("span", { class: "muted" }, " (it won't be gone straight through to)")),
  );
  body.append(always);

  // The link says they were in the room where they came from. It is a link's word, so it is shown, and theirs to
  // change: stay among people at the other end or not, and whether their microphone stays on. The second is off
  // until they have said it may be, once, and is remembered here.
  let stayBox: HTMLInputElement | null = null;
  let micBox: HTMLInputElement | null = null;
  // A block made in one world holds in that world. To hold everywhere it has to be on the visitor's own list,
  // here. The link that reports it is a link, so they are shown who, and the box is theirs to tick.
  let blockBox: HTMLInputElement | null = null;
  if (asking.length) {
    blockBox = el("input", { type: "checkbox", id: "block-everywhere" }) as HTMLInputElement;
    const from = asking[0]!.where;
    card.append(
      el(
        "div",
        { class: "remember staying", id: "blocking" },
        el(
          "div",
          {},
          blockBox,
          el(
            "label",
            { for: "block-everywhere" },
            `Block ${asking.length === 1 ? "this person" : `these ${asking.length} people`} everywhere you go`,
            el("span", { class: "muted" }, ` (you blocked them${from ? ` in ${from}` : " where you came from"})`),
          ),
        ),
        el("p", { class: "small muted", id: "blocking-who" }, asking.map((b) => shortNpub(b.key)).join(", "), ". Each world you arrive in is told these keys, so it can keep you apart. Undo it in Settings."),
      ),
    );
  }

  if (req.joined && a.nswpAware) {
    stayBox = el("input", { type: "checkbox", id: "stay-joined", checked: "" }) as HTMLInputElement;
    const staying = el("div", { class: "remember staying", id: "staying" }, el("div", {}, stayBox, el("label", { for: "stay-joined" }, "Stay in the room there, as you were here", el("span", { class: "muted" }, " (others there will see you)"))));
    // The microphone's box only where this site saw it on itself (room-record.ts): a link's `mic` alone is anyone's word.
    if (req.mic && roomRecordHeld()) {
      micBox = el("input", { type: "checkbox", id: "stay-mic", ...(micMayTravel() ? { checked: "" } : {}) }) as HTMLInputElement;
      staying.append(el("div", {}, micBox, el("label", { for: "stay-mic" }, "Keep my microphone on between worlds", el("span", { class: "muted" }, " (others there will hear you as you arrive)"))));
      stayBox.addEventListener("change", () => {
        micBox!.disabled = !stayBox!.checked;
      });
    }
    body.append(staying);
  }

  // Test aid for people without a headset; only the reference worlds understand ?xr=emulate.
  const referenceWorld = isReferenceWorld(w);
  if (referenceWorld) {
    body.append(
      el(
        "div",
        { class: "remember muted" },
        el("input", { type: "checkbox", id: "emulate" }),
        el("label", { for: "emulate" }, "Testing: emulate a headset at the destination"),
      ),
    );
  }

  const go = el("button", { class: "button primary", id: "continue", type: "button" }, `Continue to ${hostOf(a)}`) as HTMLButtonElement;
  /** Through the door. Returns false if they are still here: a pass couldn't be signed, or they said stop. */
  let stopped = false;
  const leave = async (): Promise<boolean> => {
    keepCrossing(a, { remember: ($("remember") as HTMLInputElement).checked, askAlways: ($("always-ask") as HTMLInputElement).checked });
    const target = targetOf(a, referenceWorld && ($("emulate") as HTMLInputElement).checked);
    // A site that hasn't adopted NSWP gets a plain visit: nothing is added to
    // its address that it didn't ask for.
    // On a development server, a site that is being served there is visited there (core, local.ts). The check above
    // was of the real site, and the card says so.
    if (!a.nswpAware) {
      // A site that hasn't adopted any of this hasn't said it may be framed either: it is gone to by the whole page.
      // Said on the console with why: its manifest couldn't be read (a redirect, no CORS, no answer at all).
      console.info(`[bitportal] airlock: ${new URL(target).origin} has no readable NSWP manifest (${a.warnings.map((w) => w.code).join(", ") || "no reason given"}): gone to by the whole tab`);
      doorWas("page", "whole-tab");
      goFrom(await toLocal(target), { real: "about:blank", replace: true });
      return true;
    }
    // What goes with the visitor is what they chose on this screen. The choice is remembered for next time.
    const how = mine || who ? chosen() : "plain";
    // By name with no look of their own, they wear the one their key generates.
    const look = lookFor(how, mine ? inlineLook(mine) : null, who?.pubkey ?? null);
    let pass: Awaited<ReturnType<typeof issuePass>> | undefined;
    if (how === "name" && who && canName) {
      go.disabled = true;
      note.textContent = "Signing your pass.";
      // The signer is whatever already holds this visitor's session. Nothing here can ask them to sign in.
      const signing = (async () => {
        const quiet: { signer: Signer; close(): void } | null = testKey
          ? { signer: checkedSigner(who.pubkey, { signEvent: async (t) => finalizeEvent(t, testKey) }), close: () => {} }
          : await quietSigner(who.pubkey);
        if (!quiet) throw new Error("locked");
        try {
          // A pass is for the place it is shown at: on a development server, the local copy.
          return await issuePass(quiet.signer, { origin: new URL(await toLocal(a.url)).origin, ...(who.name ? { name: who.name } : {}), ...(picture ? { picture } : {}), ...(about ? { about } : {}) });
        } finally {
          quiet.close();
        }
      })();
      try {
        // A signer that never answers must not strand anyone at the door.
        pass = await Promise.race([signing, new Promise<never>((_, no) => setTimeout(() => no(new Error("slow")), 8000))]);
      } catch {
        // Don't go on as something they didn't choose. Say why, and let them pick again.
        note.textContent = "Your sign-in isn't unlocked in this browser, so a pass couldn't be signed. Go as a guest or plain, or open Your identity first and come back.";
        note.className = "small go-as-note verify-warn";
        go.disabled = false;
        doorWas("page", "no-pass");
        return false;
      }
    }
    // Whether a microphone may travel is the visitor's standing choice: kept as they left it on this screen.
    if (micBox && stayBox?.checked) setMicMayTravel(micBox.checked);
    // Their answer about who to block everywhere, given once: ticked, they go on the list; not, they are let go.
    if (asking.length) {
      if (blockBox?.checked) storeBlockedEverywhere(withBlockedEverywhere(loadBlockedEverywhere(), asking.map((b) => b.key), asking[0]!.where));
      storePendingBlocks([]);
    }
    try {
      sessionStorage.setItem(LAST_WORLD, new URL(a.origin).host);
    } catch {
      /* the next report says "where you came from" */
    }
    const carry = carryOf(req, a, { stay: !!stayBox?.checked, mic: !!micBox?.checked, micRecorded: roomRecordHeld(), pressed: pressedWith });
    // Only where they were asked: a site that speaks no NSWP has no room to stay in, and no box about it.
    if (stayBox) heedAirlock(req, carry);
    // Remembered once it has worked, so a pass that couldn't be signed doesn't become the habit.
    if (mine || who) setGoMode(how);
    if (stopped) {
      doorWas("page", "stopped");
      return false;
    }
    // A world BitPortal shows a door to (on a list on show, or its own site vouching for it) is shown in the page that
    // keeps the screen, as BitPortal's own are (docs/plans/full-screen-in-every-world.md): marked for this tab before
    // it goes. Anything else is gone to the ordinary way.
    if (a.onList || verified) markShown(target);
    doorWas("page", "went");
    if (straight && pressedAt !== null) tellDoorTime(Date.now() - pressedAt);
    // `real` is where it really leads: a local copy's address stands for its world's (the kit's `fromLocal`), which is
    // what says whether it is shown in the frame (on a development server, the door to a named world left the page
    // that keeps the screen: runner job 27b, 2026-12-16).
    // In this page's own place in the tab's history: this door is known from now on, and would send whoever comes Back to
    // it straight on into the world again.
    goFrom(await toLocal(arrivalOf(target, { entry, airlock: await selfForWorlds(), signer: INSTANCE.signer, look, pass, immersive: !!req.immersive, carry })), { real: await fromLocal(target), title: w?.title, replace: true });
    return true;
  };
  go.addEventListener("click", () => void leave());
  // On a development server: say plainly that the visit is to a copy on this machine or network, and which.
  const copy = await toLocal(a.url);
  if (copy !== a.url) card.append(el("p", { class: "small muted", id: "local-copy" }, `Development server: you will be taken to the copy at ${new URL(copy).host}, not to ${new URL(a.url).host}. What was checked above is the real site.`));
  // A site found refusing to be framed, on this device: said before the press, since full screen ends there.
  if (inShell() && refusesFrame(a.url)) card.append(el("p", { class: "small muted", id: "outside-full-screen" }, "This world opens outside full screen."));
  // What goes with them, in a line: it is shown without their having to look for it, and changed under "more".
  const going = el("span", { id: "going-as" });
  const sayGoing = () => {
    // Who they are is all "plain" leaves behind: what they hold and keep on their bar goes with them, and is said so.
    going.textContent = goingWords({ nswpAware: a.nswpAware, how: mine || who ? chosen() : "plain", whoName: who ? (who.name ?? label(who.pubkey)) : null, stay: stayBox ? stayBox.checked : null, mic: !!micBox?.checked, signsThere, signInHost });
  };
  sayGoing();
  body.addEventListener("change", sayGoing);
  const change = el("button", { class: "linkish", id: "change-going", type: "button" }, "Change");
  change.addEventListener("click", () => {
    more.open = true;
    (body.querySelector("input") as HTMLElement | null)?.focus();
  });
  card.append(el("p", { class: "small going" }, going, " ", a.nswpAware ? change : ""));
  card.append(el("div", { class: "actions" }, backButton(), go));

  const answered = Object.values(a.relayStatus).filter((s) => s === "eose").length;
  const total = Object.keys(a.relayStatus).length;
  body.append(el("p", { class: "small" }, `Checked in ${Math.round(performance.now() - started)} ms${total ? `, with ${answered} of ${total} relays answering` : ""}.`));
  card.append(more);
  main.append(card);

  // How much of this screen the crossing needs (crossing.ts). A place they know, with nothing changed and nothing to
  // answer, needs none of it: they are shown where they are going, and they go.
  // A door someone else chose (a link's `ask=1`, a link pressed in a room's chat): the whole card, whatever their setting.
  const crossing = crossingOf(a, { asking: asking.length, fit: fit.tone, doors: doorsOf(loadSettings()), ask: req.ask === true, held, unmet });
  document.body.dataset.crossing = crossing;
  // Said on the page as the crossing is: this door was chosen by someone else (a link's `ask=1`).
  if (req.ask === true) document.body.dataset.chosenFor = "1";
  // The first door that checks out: the card, once, with the kit's note on what straight through means and where to
  // turn it off. Shown, it is not shown again.
  if (crossing === "note") {
    card.prepend(el("p", { class: "doors-note", id: "doors-note", role: "note" }, DOORS_NOTE));
    noteDoors();
  }
  if (crossing === "straight") {
    straight = true;
    card.hidden = true;
    const halt = el("button", { class: "button", id: "stop-passing", type: "button" }, "Stop");
    const passing = el(
      "section",
      { class: "card passing", id: "passing", role: "status" },
      el("p", { class: "leaving" }, "Going to"),
      el("p", { class: "host" }, el("span", { class: "prefix" }, a.hostPrefix), el("strong", {}, a.domain)),
      el("p", { class: "small muted" }, `${w?.title ?? ""}. It checks out, so you go straight through.`),
      // Who they are going as, said where it can be seen: it is the one thing about a crossing that is theirs to change.
      el("p", { class: "small", id: "passing-as" }, going.textContent ?? ""),
      el("div", { class: "actions" }, halt),
    );
    main.append(passing);
    // Anything that keeps them here shows the whole screen: they said stop, or a pass couldn't be signed.
    const reveal = () => {
      straight = false;
      passing.remove();
      card.hidden = false;
      go.focus();
    };
    halt.addEventListener("click", () => {
      stopped = true;
      reveal();
    });
    void leave().then((went) => {
      if (!went) {
        stopped = false;
        reveal();
      }
    });
    return;
  }
  const fastPath = crossing === "countdown";
  if (fastPath) {
    let n = 3;
    const bar = el("div", { class: "fast" }, el("span", { id: "countdown" }, `Continuing in ${n}…`), el("button", { id: "cancel-fast", class: "button", type: "button" }, "Cancel"));
    card.prepend(bar);
    const timer = setInterval(() => {
      n -= 1;
      if (n <= 0) {
        clearInterval(timer);
        void leave();
      } else $("countdown").textContent = `Continuing in ${n}…`;
    }, 1000);
    const hold = () => {
      clearInterval(timer);
      bar.remove();
    };
    $("cancel-fast").addEventListener("click", hold);
    // Reading more about the place holds the crossing: nobody is taken through while they are reading.
    more.addEventListener("toggle", () => {
      if (more.open) hold();
    });
  }
  go.focus();
}

function backButton(): HTMLElement {
  const b = el("button", { class: "button", type: "button" }, "Go back");
  b.addEventListener("click", () => {
    doorWas("page", "back");
    history.back();
  });
  return b;
}

/**
 * The address on one line, whole, as large as the card allows. It is the one thing on this screen that has to be
 * read exactly, and an address broken across two lines in the middle of a word is harder to read than a smaller
 * one. Only an address too long to fit at the smallest size worth reading is let wrap, and never cut short.
 */
const LEAST = 14;
function fitAddresses(): void {
  for (const host of document.querySelectorAll<HTMLElement>("#main .host")) {
    if (!host.isConnected || host.clientWidth === 0) continue;
    host.classList.remove("wraps");
    host.style.fontSize = "";
    let size = Number.parseFloat(getComputedStyle(host).fontSize);
    while (host.scrollWidth > host.clientWidth + 1 && size > LEAST) {
      size -= 1;
      host.style.fontSize = `${size}px`;
    }
    if (host.scrollWidth > host.clientWidth + 1) host.classList.add("wraps");
  }
}
new MutationObserver(fitAddresses).observe($("main"), { childList: true, subtree: true });
addEventListener("resize", fitAddresses);
void document.fonts?.ready.then(fitAddresses);

addEventListener("hashchange", () => location.reload());
void render();

