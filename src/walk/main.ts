/**
 * The walk-in room: where a visitor starts when they'd rather stand somewhere
 * than read a list (NSWP spec §14.1). One room with two walls of doors. Ahead
 * is the visitor's own wall, the places they saved, which changes only when
 * they change it. Behind is the suggested wall, which may change every visit.
 *
 * - Point at a door (mouse, controller ray, or a pinch) and select it, or walk
 *   through it. Either way you go to the Airlock, which is always a flat page:
 *   a 3D scene can't be trusted to show an address (NSWP spec §6.2).
 * - Like the list, drawing the hall contacts relays only. A door looks into
 *   its world's preview when BitPortal mirrors one (spec §5.8); otherwise its
 *   art is drawn from the world's address. Nothing is fetched from a world.
 * - Other visitors appear only after you press "Join the room".
 *
 * Input uses only the WebXR `select` event, so it works with controllers,
 * hand pinches and gaze-and-pinch alike (spec §21.2).
 */
import * as THREE from "three";
import { captureView } from "./agent-view.js";
import { cameFromHeadset } from "../shared/came-from-headset.js";
import { menuDoor } from "../shared/menu-door.js";
import { ASK_AT_EACH_DOOR, latestAddressable, verifyEvent, type Offer } from "@nswp/core";
import { noticeDue, prototypeNotice } from "../shared/notice.js";
import { switchFor, wordsFromShell } from "../shared/usage-words.js";
import { audienceOf, itemAllowed, shortNpub, encodeNpub, fromLocal, toLocal, buildAirlockUrl, buildWayUrl, checkDestination, CURATION_SET_KIND, encodeNaddr, parseAirlockFragment, WORLD_KIND, type NostrEvent, type Tally, ENTRY_PLACES_ROOMS, entryPlaces, doorLit, floorFar, pressOf, type PressDoes, type PressHit, type PressWay } from "@nswp/core";
import { guestName, SECURE, SECURE_ELSEWHERE, SECURE_FIRST } from "../shared/guest.js";
import { ownPanelOffered, showOwnPanel } from "../shared/own-panel.js";
// Relays are asked and sent to with a backup behind them (NIP-66): the kit tries relays that monitors found working when none of these answers.
import { queryBacked as queryRelays } from "nswp-sdk/ui";
import { takeSignInPress } from "../shared/sign-in-press.js";
import { ARRIVED_JOINED, ARRIVED_MOVING, ARRIVED_SETTINGS } from "../shared/travel.js";
import { forgetRoomRecord } from "../shared/room-record.js";
import { oneRoom } from "./one-room.js";
import { joinOnceSeen } from "./first-picture.js";
import { clearOf, type Covered, shiftFor, staysPut } from "./view-clear.js";
import { hashAfterRefresh, isOwnRoom, givenUp, keepRoomInLink, placeFromStart, roomInLink, roomPart, withoutRoom } from "./link-room.js";
import { sayNoGraphics, watchGraphics } from "./no-graphics.js";
import { signInCard } from "./sign-in-card.js";
import { refusedEnd, tellAnswerTime, tellArrival, tellCrossing, tellDoorTime, tellMessage, tellUsed } from "../shared/tell-outcome.js";
import { askAround, cameByHistory, isRenewing } from "../shared/renew.js";
import { leavingOnPurpose } from "nswp-sdk/keep-open";
import { enterShell, goFrom, hereAgain, inShell, linksLeaveWhole, markShown } from "../shared/shell.js";
import { linesAsOne, oneLine } from "../shared/one-line.js";
import { inBitBrowser } from "../shared/shell-way.js";
import { keepPress } from "../shared/door-press.js";
import { crossInVr, moveWhileHeld, onThisDevice, ownDoor, type OwnPlace } from "./vr-airlock.js";
import { whenStopped } from "../shared/stopped.js";
import { isMenuKey } from "../shared/menu-keys.js";
import { barKeyAt } from "../shared/bar-meaning.js";
import { MAIN_PLACE_PATH, MAIN_PLACE_TITLE } from "../shared/main-place.js";
import { loadBlockedEverywhere, loadPendingBlocks } from "../shared/blocked.js";
import { createDoorOffers, createEnvironment, createHome, createPortalGate, type Alloy, type DoorOffers, type Environment, type PortalGate } from "nswp-sdk/home";
import { MOUSE_REFUSED, mouseHold } from "./mouse-hold.js";
import { arriveImmersive, askClientForSignIn, portalPictureShown, clientSignsInAt, onClientSignIn, addBagControls, addCameraControls, addPanelControls, addRoomControls, createItems, addItemControls, type ItemControls, createDragLook, lookScale, onDeskChange, visitorFov, viewScale, createFps, type Fps, addSoundControls, createSounds, addJump, arriveWith, resumeFullscreen, currentSettings, currentForm, createFloorMarks, createStepPace, RUN, KEY_TURN, WALK_SPEED, TAP_REACH, addViewControls, createConsole, createPanels, type Panels, createCrossing, addLookEditor, createDocent, createPortalWindow, ripplePortal, createWorldSigner, useWorldSigner, addVrWayControls, createPresence, createStay, createXrInput, wasRefreshed, panoramaTexture, textSprite, type LookBeside, type XrConsole, type XrInput, type ClientPanelMode, outOfVr, OWN_PAGE_WORDS, type VrAsideWhy, type HallDoor } from "nswp-sdk/three";
import { createPlaceChange } from "./place-change.js";
import { askAgain } from "../shared/ask-again.js";
import { forgetBack, keepBack, staysTheirs, takeBack, type Back } from "../shared/cyber-back.js";
import { ownTurn, arrivalTurn, BEFORE_TAPPED, doorEdges, nearestViewFirst, phoneLanding, turnToShow, turnTowards } from "./arrival-turn.js";
import { createDoorWalk } from "./door-walk.js";
import { createCornerWalk, reachOf, type Spot } from "./round-corners.js";
import { keepTipLine } from "./tip-line.js";
import * as kitThree from "nswp-sdk/three";
import { forgetLook, goesAsGuest, inlineLook, keptOf, loadLook, lookOf, newSeed, storeLook, type KeptLook } from "../shared/look.js";
import { OUR_HATS } from "../shared/hats.js";
import { forgetWhoDoor, readWhoDoor, tabStore } from "../shared/who.js";
import { addYou, type You } from "./you.js";
import { addDoorControls, createControls, showsChat, type Controls } from "nswp-sdk/ui";
// The room's end of the visitor's menu, where the page that keeps the screen draws it (NSWP "The client has the
// menu"). A plain import, with the page's first files: loading it is what puts `menu` in this page's `here`.
import { keepMenu, portAbove } from "nswp-sdk/menu-above";
import { mountMenu, portHere } from "nswp-sdk/menu";
import bundleJson from "../starter/starter-set.json";
import { buildCatalog, type Catalog, type Entry, type StarterBundle } from "../shared/catalog.js";
import { lettersHere } from "../shared/letters.js";
import { createDoorList, type DoorList, type DoorRow } from "./door-list.js";
import { detectTier, deviceFit, type Device } from "../shared/device.js";
import { archMaskTexture, canvasTexture, DOOR_H, DOOR_W, doorFrame, flatViewTexture, viewTexture } from "../shared/door3d.js";
import { homeOf, loadHome } from "../shared/home.js";
import { INSTANCE } from "../shared/instance.js";
import { loadOperatorLists, storeOperatorLists } from "../shared/operator.js";
import { homeBag, STARTER_ITEMS, startGuestBag } from "../shared/bag.js";
import { homeMessages } from "../shared/messages.js";
import { laterAgents } from "../shared/agents-later.js";
import { agentsMe } from "../shared/agents-me.js";
import { homeFollows } from "../shared/people.js";
import { homePersonLines } from "../shared/person-lines.js";
import { countedFor, fetchRatings, followsOf, giveRating, keepFollows, keptFollows, ratingMark, ratingWords, talliesFor } from "../shared/ratings.js";
import { keptSignIn, stillOpenWords, tipOpen, askSignInAfresh, signInFree, signInSilent, whyUnsigned, knownSignedIn, signInWindow, canSignInFromPhone, canCreateFromPhone, createFromPhone, holdsReserved, proposeToPerson, quietGuestPass, secureAccount, signInFromPhone, needsAllow, quietGuestSigner, quietSigner, quietVault, onSignInChange, readGuest, readSignedIn, signIn, signInAddress, signInHost, signOut, switchAccount, tipPerson, signInHeldBack, onSignedInChange, whoIsHere, usePanel } from "../shared/session.js";
import { createHomeNotes } from "./notes.js";
import { issueGuestPass, issuePass } from "../shared/pass.js";
import { askPastSilence, createPassAgain, passWaitWords, seenByName } from "./pass-again.js";
import { fetchProfiles, label, profileOf } from "../shared/profiles.js";
import { startSync } from "../shared/sync-run.js";
import { createJumpList } from "../shared/jump.js";
import { addComputers, type Computers } from "./computers.js";
import { doorOffers, plateMarks } from "../shared/plate.js";
import { decidePreview, hallPicture, loadPreview, pickPreview } from "../shared/preview.js";
import { loadRoom } from "../shared/room.js";
import { addSaved, isSaved, loadSaved, readLeft, refreshSaved, rememberLeft, takeOff, restoreSaved, savedEntries, storeSaved, WALL_DOORS, type SavedPlace, leftOffWords } from "../shared/saved.js";
import { morePlace, ROOM_RADIUS, wallPlace } from "../shared/wall.js";
import { type Blank, BLANK_WORDS, blankFrames, blankPose, nearness } from "./blank-frames.js";
import { followedAuthors, loadFollowed, refreshFollowed, storeFollowed } from "../shared/lists.js";
import { loadSettings, saveSettings } from "../shared/settings.js";
import type { Candidate } from "../shared/shelves.js";
import { createHandAim, pressedBy, tickBy, type MenuOn, type PointerSeen } from "../shared/hand-pointer.js";
import { markExactRows } from "../shared/exact-press.js";
import { createMenuAsk } from "./menu-ask.js";
import { light } from "./lit-area.js";
import { OWN_PAGE_WINDOWS, ownPageAt, windowsInVr, type OwnPage } from "./own-page.js";
import { createOneButton } from "./one-button.js";
import { askVouch, cachedVerification, vouchedNow } from "../shared/verify.js";
import { rankFeed, type FeedSort } from "../shared/feed.js";
import { accessOf, askAccess, denyRead, denyUnread, itemsRefused, keepAccess, listRelays, loadKeptAccess, strangersThrough, throughAccess, type AccessSnapshot } from "../shared/access.js";
/** Said entering Cyberspace while the operators' block lists are unread, and once if no relay ever gives the operators' block lists this visit. */
/** How long after walking into Cyberspace a line of its own waits, so it goes up under Cyberspace's name. */
/** Once the operators' lists are read, how often the room reads them again during a visit, in seconds. */
const LISTS_REFRESH_S = 300;
const LISTS_UNREAD_WORDS = "This copy's block list couldn't be read from any relay, so worlds from people you don't follow aren't shown. The starter set and your saved doors are here as always.";
import { loadTastes } from "../shared/tastes.js";
import { currentDoors, FURTHER_PAGES, furtherFilter, furtherPage, loadPool, POOL_FILTER, POOL_MOST, POOL_RETRY_MS, poolAnswered, poolFull, poolStale, search as searchWorlds, storePool, tidyPool } from "../shared/cyberspace.js";
import { searchFromHash } from "../shared/search-arrival.js";
import { DOOR_SURFACE, drawnSmall, keepDoorLook } from "./door-look.js";
import type { Cyberspace } from "./cyberspace.js";
import { VERSION } from "../shared/version.js";
import { createWorkerFeed } from "bitfeed";
import { composeShelves, shelfCandidates } from "../shared/rank.js";
import { handOver } from "../shared/moved.js";
import { openingDone, openingFault } from "../opening/done.js";
import { onceMore } from "../opening/once-more.js";
import { askViewer, mutedWorld, type Viewer } from "../shared/viewer.js";
import { wordsOf, type RoomWords } from "../shared/room-words.js";
import { searchesAlone, setSearchesAlone } from "../shared/shared-halls.js";

/** This site's storage, or null where it can't be had. */
const storeHere = (): Storage | null => {
  try {
    return localStorage;
  } catch {
    return null;
  }
};

/**
 * Where a door stands: in one of the Room's shortcut frames (`shortcuts`: one of the visitor's own saved doors), or
 * anywhere else ("suggested": a hall's door in Cyberspace, not one of theirs).
 */
type Wall = "shortcuts" | "suggested";

/** What Save, Remove and a rating need of a door: its place, and whether it is on the visitor's own wall. */
type AtDoor = Pick<Door, "entry" | "wall">;
interface Door {
  entry: Entry;
  why: string;
  wall: Wall;
  group: THREE.Group;
  view: THREE.Mesh;
  /** The water over the door's view (the kit's portal window): its 360, its flat picture, or its own art. */
  water: THREE.Mesh;
  frame: THREE.Mesh;
  /** The frame's own metal: it brightens when the door is pointed at. */
  metal: Alloy;
  info: THREE.Sprite;
  hover: number;
  /** The plate over the arch: name, address and marks. Drawn again when a rating arrives. */
  plate: THREE.Mesh;
  /** The kit's tiles beside the arch that say what the world offers (NSWP-01). Null for a place whose maker has said nothing. */
  offers: DoorOffers | null;
  /** The small tag beside the arch that saves this door, or takes it off the visitor's wall. Shown only to someone standing at the door. */
  keep: THREE.Mesh;
  /** How much of the tag is showing, 0 to 1. */
  shown: number;
}

/** Anything in the room that can be pointed at and selected. */
interface Clickable {
  /** Null for something on the headset console, which isn't one of the room's own meshes. */
  mesh: THREE.Mesh | null;
  /** What it is called on the console, when it is there. */
  onConsole?: string;
  /** What it is called on one of the visitor's panels, when it is there. */
  onPanel?: string;
  /** What it is on the Airlock's card in the chamber, when it is there. */
  onCard?: string;
  /** What selecting it does, in words, for the line under the room. */
  say: string;
  act(): void;
  door?: Door;
  /**
   * A door that isn't one of the room's own (a Cyberspace hall's): where it stands on the floor. Pressed and lit as the
   * kit's press rule says of a door (`pressOf`, `doorLit`), measured from there as the room's doors are from theirs.
   */
  reach?: THREE.Object3D;
  /**
   * Cyberspace's door in the room: a mouse opens it only from within reach, however they move, so that a first click
   * meant to take the mouse isn't a trip from across the room. A tap or a headset's trigger is meant: from anywhere,
   * unless something to use is in hand, when it is a door like any other.
   */
  mouseNear?: true;
  /** One of the tiles beside a door: pointed at, it says what it means. It is never something to press. */
  tile?: Offer;
}

interface TestHooks {
  /** Put a note to the person, as the room does (`proposeHere`): for the VR way's trial. */
  propose?: (note: { kind: number; content: string; tags: string[][] }) => Promise<NostrEvent | null>;
  marks?: () => { ring: [number, number] | null; dot: [number, number] | null; dots: number; turns: number };
  /** The way they are walking: each spot still ahead. */
  path?: () => number[][];
  everyDoor?: DoorList;
  /** Who the visitor is and how they look. */
  you?: You;
  /** Whether this page can draw a Docent: one made and let go, its body from /docent/kit/. */
  docentDraws?: () => Promise<boolean>;
  /** "Your look" (the kit's editor): what is kept, its preview, and the body beside the headset's menu. */
  lookEditor?: () => unknown;
  jump?: { jump(): boolean; readonly height: number; readonly airborne: boolean };
  /** Game controls on a desk: the mouse looks, keys walk. */
  fps?: Fps;
  /** The menu on a flat screen. */
  hud?: { readonly open: boolean; setOpen(open: boolean): void };
  /** Whether the page above has the menu, so the room draws none. */
  menuAbove?: () => boolean;
  /** What the room sounds like: cues, its music, and the visitor's own. */
  sounds?: unknown;
  state: Record<string, unknown>;
  doors(): { id: string; title: string; domain: string; wall: Wall; position: number[]; picture: boolean; look: { full: number; soft: number } | null }[];
  /** Save a suggested door, or remove one of the visitor's own, as selecting its button would. */
  toggle(id: string): void;
  /** Put the last removed door back. */
  putBack(): void;
  /** Step towards a spot on the floor, as pointing at it and selecting would. */
  step(x: number, z: number): void;
  /** Where the visitor's head is over the floor: [x, z] in metres. */
  where(): [number, number];
  /** Everything a visitor can do in the room. */
  controls?: Controls;
  /** The visitor's camera: what it has taken. */
  camera?: unknown;
  /** The console shown in a headset. */
  console?: XrConsole;
  /** What the visitor's hands are doing in a headset, as the input layer reads them. */
  input?: () => unknown;
  /** Where a crossing stands: arriving in the chamber, its doors opening, leaving, or none. */
  crossing?: () => string;
  /** The Airlock's card in the chamber, as drawn, and where something on it is in the world. */
  card?: { read(): unknown; whereIs(target: string): [number, number, number] | null };
  /** The visitor's panels. */
  panels?: Panels;
  /** Where a named thing is on the page, in pixels. */
  screenOf?: (name: string) => number[] | null;
  /** Where a point of the scene is on the screen, or null behind the eye. */
  screenAt?: (x: number, y: number, z: number) => number[] | null;
  /** Where a Cyberspace hall's door to this world (by its title, the one nearest `near` if given) is on the screen, at the middle of its opening. */
  gateOnScreen?: (title: string, near?: [number, number]) => number[] | null;
  /** The Room's door to Cyberspace: whether the kit draws it as the main place's door, how tall it stands, whether it is aimed at. */
  cyberDoor?: () => { main: boolean; height: number; aimed: number; url: string; across: [number, number] };
  /** The "Your doors" sign and the Cyberspace door's card: each from bottom to top, in degrees up from the eyes. */
  doorSigns?: () => { sign: [number, number]; card: [number, number]; signTop: number } | null;
  /** In a headset, which hand holds the item now ("left" or "right"), or null. */
  heldSide?: () => string | null;
  /** Where a named thing is, in the space a headset's controllers are placed in. */
  thing?: (name: string) => { world: number[]; local: number[] } | null;
  /** Everything in the room a ray can press now, but the menu, panels, card and people: where it is and faces (trials/hand-pointer.mjs). */
  pressables?: () => { id: number; say: string; kind: string; at: number[]; facing: number[] }[];
  /** In a headset: the hand whose line is drawn, where its dot is, and what is lit. */
  pointing?: () => PointerSeen & { on: string | null; grown: number | null; bright: boolean };
  /** Point the mouse ray at a door, as if hovering it. */
  aim(id: string | null): void;
  visit(id: string): void;
  roomInfo(): unknown;
  /** What is under the thumb on a touch screen (the sight and the item's buttons), or null. */
  thumbs?: () => unknown;
  /** The places the visitor may be stepped to on joining, and whether each is inside the room. */
  entryPlaces?: () => { at: number[]; ok: boolean }[];
  /** How far the view is tilted by dragging, in degrees: up is positive. */
  tilt?: () => number;
  /** What is in play in their hand, and its two presses (as in every world). */
  play?: () => unknown;
  itemUse?: () => void;
  itemSecond?: () => void;
  teleport(x: number, z: number): void;
  /** Which way they look over the ground, their own head's turn in a headset too: degrees, to the left positive. */
  looks?: () => number;
  /** Cyberspace, while the visitor is in it: what its panel says and what its arm shows. */
  cyberspace?: () => unknown;
  /** Cyberspace's halls made again with their full pictures near or never (the owner's pictures of both). */
  cyberSharpen?: (how: "near" | "never") => void;
  /**
   * For trials (trials/feed-stays.mjs), each only taking away, never adding. `cyberBlockLate`: a world refused from now on
   * by the access check, as a block list read late would refuse it (a block list must be signed by the operators, so a
   * trial can't make one). `cyberRankOut`: a world the Feed's ranking leaves out from now on, still allowed.
   */
  cyberBlockLate?: (title: string) => Promise<void>;
  cyberRankOut?: (title: string) => Promise<void>;
  /** Cyberspace's walls and their detail shown or not, for measuring what they cost. */
  cyberWalls?: (on: boolean) => void;
  cyberHear?: (word: "hall" | "in", by: string, value: unknown) => void;
  cyberIds?: () => { id: string; title: string; stranger: boolean }[];
  cyberspaceBench?: (size: number, query: string) => number;
  renderInfo?: () => { calls: number; triangles: number; geometries: number; textures: number };
  coverOf?: (name: string) => number | null;
  surroundings?: (whole?: boolean) => { points: number; sum: number } | null;
  /** Turn the visitor to face this way, in degrees. For tests. */
  face?: (degrees: number) => void;
  device?: unknown;
  spot?: (name: string, u: number, v: number) => { local: number[]; screen: number[] } | null;
  computers?: Computers;
  /** What signs a note when the visitor posts what they write in their own room. */
  notes?: import("./notes.js").HomeNotes;
}
declare global {
  interface Window {
    bitportal?: { version: string };
    __bitportalTest?: TestHooks;
  }
}
window.bitportal = { version: VERSION };

const INK = "#f2f3f6";
const ACCENT = 0x3df2a0;
/** Metres from the middle of the room to either wall of doors: as large as a dozen doors a wall need at the kit's spacing (`shared/wall.ts`). */
const RADIUS = ROOM_RADIUS;
/** How high the middle of the "Your doors" sign is, in metres. */
const SIGN_Y = 4.8;
/** A door's name plate: as wide as it looked from the middle of the room when the walls were 8 m off, so a larger room doesn't make it smaller to read. Narrower than the kit's spacing, so two never touch. */
const PLATE_W = 1.7 * (ROOM_RADIUS / 8);
// Only for a comparison run with legacy water. Glass never delays a walk.
const WALKED_RIPPLE_MS = 450;
const USED_A_DOOR = "bitportal:used-a-door";
/** What the phone did, kept over the room's reload after it: "signed" or "made". */
const PHONE_SAID = "bitportal:phone-said";
const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

function hostParts(url: string): { prefix: string; domain: string } {
  const chk = checkDestination(url);
  if (!chk.ok) return { prefix: "", domain: "invalid address" };
  return { prefix: chk.value.hostPrefix, domain: chk.value.registrableDomain ?? chk.value.hostname };
}

function wrap(g: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
  const lines: string[] = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (g.measureText(next).width <= maxWidth || !line) line = next;
    else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = `${lines[maxLines - 1]!.replace(/\s+\S*$/, "")}…`;
  }
  return lines;
}

/** The door plate: name, address and marks, as on the list. */
function plateTexture(entry: Entry, device: Device, rating: string = ""): THREE.CanvasTexture {
  const W = 1024;
  const H = 420;
  const host = hostParts(entry.world.url);
  const fit = deviceFit(entry.world, device);
  const verified = cachedVerification(entry.id, entry.world.createdAt)?.state === "verified";
  const marks = plateMarks(entry.world, fit, verified, rating, !!doorOffers(entry)).map((m) => ({
    text: m.tone === "ok" ? `✓ ${m.text}` : m.text,
    color: m.tone === "ok" ? "#6fdc9b" : m.tone === "warn" ? "#ffcf70" : "#8b91a0",
  }));
  const NAME = '700 76px "Ubuntu Sans V", system-ui, sans-serif';
  const draw = (g: CanvasRenderingContext2D): void => {
    g.textBaseline = "top";
    // The plate hangs in front of a lit skyline: a dark edge round every letter keeps it readable.
    g.shadowColor = "rgba(2, 4, 7, 0.95)";
    g.shadowBlur = 16;
    g.fillStyle = INK;
    g.font = NAME;
    let y = 8;
    for (const line of wrap(g, entry.world.title, W - 20, 2)) {
      g.fillText(line, 10, y);
      y += 88;
    }
    g.font = '400 50px "Ubuntu Sans Mono V", ui-monospace, monospace';
    y += 6;
    g.fillStyle = "#8b91a0";
    g.fillText(host.prefix, 10, y, W - 20);
    const px = Math.min(g.measureText(host.prefix).width, W - 20);
    g.fillStyle = INK;
    g.fillText(host.domain, 10 + px, y, W - 20 - px);
    y += 78;
    g.font = '600 46px "Ubuntu Sans V", system-ui, sans-serif';
    let x = 10;
    for (const m of marks) {
      const tw = g.measureText(m.text).width;
      // A mark that would run off the plate starts a second row, and one there is no room for at all is left
      // off whole: never half a word.
      if (x > 10 && x + tw + 40 > W) {
        x = 10;
        y += 78;
      }
      if (y + 70 > H) break;
      g.strokeStyle = m.color;
      g.lineWidth = 4;
      g.strokeRect(x + 2, y + 2, tw + 36, 66);
      g.fillStyle = m.color;
      g.fillText(m.text, x + 20, y + 10);
      x += tw + 56;
    }
  };
  // A name with letters that are still to come (src/shared/letters.ts): the plate is drawn once they are here, whole, so
  // nothing on it changes or moves.
  const plate: THREE.CanvasTexture = canvasTexture(W, H, (g) => {
    if (lettersHere(NAME, entry.world.title, () => {
      draw(g);
      plate.needsUpdate = true;
    })) draw(g);
  });
  return plate;
}

/** A small button on the wall: a word on a dark pill. */
function pillTexture(text: string): THREE.CanvasTexture {
  return canvasTexture(640, 192, (g) => {
    g.fillStyle = "rgba(16,18,23,0.94)";
    g.strokeStyle = INK;
    g.lineWidth = 6;
    g.beginPath();
    g.roundRect(6, 6, 628, 180, 90);
    g.fill();
    g.stroke();
    g.fillStyle = INK;
    g.font = '600 84px "Ubuntu Sans V", system-ui, sans-serif';
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, 320, 100, 560);
  });
}

/** A blank frame's words, `em` metres high: no plate, and a dark edge that holds them off the sky and the city behind. */
const BLANK_W = 1.36;
function blankWords(lines: readonly string[], em: number, color: string): { map: THREE.CanvasTexture; geo: THREE.PlaneGeometry } {
  const PX = 480, line = em * 1.08, h = line * lines.length + em * 0.3;
  const map = canvasTexture(Math.round(BLANK_W * PX), Math.round(h * PX), (g) => {
    g.font = `700 ${em * PX}px "Ubuntu Sans V", system-ui, sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.lineJoin = "round";
    g.lineWidth = em * PX * 0.2;
    g.strokeStyle = "rgba(6,9,14,0.92)";
    g.fillStyle = color;
    lines.forEach((text, i) => {
      const at: [string, number, number, number] = [text, (BLANK_W / 2) * PX, (em * 0.15 + line * (i + 0.5)) * PX, (BLANK_W - em * 0.2) * PX];
      g.strokeText(...at);
      g.fillText(...at);
    });
  });
  return { map, geo: new THREE.PlaneGeometry(BLANK_W, h) };
}

function infoLines(entry: Entry, why: string, vr: boolean, rated: string = ""): string {
  const host = hostParts(entry.world.url);
  const g = document.createElement("canvas").getContext("2d")!;
  g.font = "44px system-ui, sans-serif";
  const lines = [`${host.prefix}${host.domain}`];
  if (entry.world.summary) lines.push(...wrap(g, entry.world.summary, 900, 3));
  if (why) lines.push(...wrap(g, why, 900, 2));
  if (rated) lines.push(...wrap(g, `Rated ${rated}`, 900, 2));
  lines.push(vr ? "Pull the trigger or pinch to visit" : "Click to visit");
  return lines.join("\n");
}

async function orderEntries(entries: Entry[], device: Device, ranking: boolean, access: AccessSnapshot): Promise<{ entry: Entry; why: string }[]> {
  // Unranked, too, the operators' lists run: what they block is never on a wall (src/shared/access.ts).
  const plain = (await throughAccess(entries, access)).map((entry) => ({ entry, why: "" }));
  if (!ranking || entries.length === 0) return plain;
  const candidates: Candidate[] = entries.map((e) => ({
    id: e.id,
    createdAt: e.world.createdAt,
    rank: e.rank ?? entries.length,
    total: entries.length,
    fits: deviceFit(e.world, device).ok,
    intensity: e.world.comfort.intensity ?? null,
  }));
  return new Promise((resolve) => {
    if (typeof Worker === "undefined") {
      resolve(plain);
      return;
    }
    // BitFeed in the lobby's worker (src/lobby/feed-worker.ts, `serveWorkerFeed`): the worlds sent once, and only the
    // "Good places to start" shelf composed, which is the walls' order.
    const wf = createWorkerFeed(() => new Worker("/feed-worker.js", { type: "module" }));
    const timer = setTimeout(() => {
      wf.close();
      resolve(plain);
    }, 5000);
    wf.setCandidates(shelfCandidates(candidates))
      .then(() => composeShelves((request) => wf.compose(request), Math.floor(Date.now() / 1000), new Date().toISOString().slice(0, 10), { like: [] }, access, null, ["start"]))
      .then((shelves) => {
        const start = shelves.find((s) => s.id === "start");
        if (!start) return resolve(plain);
        const byId = new Map(entries.map((x) => [x.id, x]));
        resolve(start.items.map((i) => ({ entry: byId.get(i.id)!, why: i.why })).filter((x) => x.entry));
      })
      .catch(() => resolve(plain))
      .finally(() => {
        clearTimeout(timer);
        wf.close();
      });
  });
}

/**
 * The front page's "Enter Cyberspace" fills the screen at the visitor's first press (src/shell/main.ts,
 * fillAtFirstPress). Told so by the page that keeps the screen (`fillAtPress`, this site's own page above, by the
 * browser's word), the room asks it to fill at that first press here, as a world's own Full screen does: a browser
 * counts the press for the page above too. Never at one of the menu's own keys (`isMenuKey`: the bar's digits, M, the
 * summons, Escape): asking to fill the screen uses up the press for every page in the tab, and the menu acts on that
 * key with it, Enter VR above all. Any other key, or a press on the view, fills.
 */
function fillAtPressWhenAsked(): void {
  if (window.top === window) return;
  let armed = false;
  const ask = (e: Event): void => {
    if (!armed) return;
    if (e instanceof KeyboardEvent && isMenuKey(e)) return;
    armed = false;
    window.parent.postMessage({ nswp: "screen", fill: true }, location.origin);
  };
  addEventListener("message", (e) => {
    if (e.source !== window.parent || e.origin !== location.origin) return;
    const said = e.data as { nswp?: unknown; fillAtPress?: unknown } | null;
    if (said?.nswp === "screen") armed = said.fillAtPress === true;
  });
  addEventListener("pointerdown", ask, { capture: true });
  addEventListener("keydown", ask, { capture: true });
}

async function start(): Promise<void> {
  // Opened as a page of its own at a desk, the room is opened again inside the page that keeps the screen filled
  // from world to world (shared/shell.ts): the same address, and nothing more is done here.
  // At BitPortal's old address after the move's switch: handed over, or sent on, to the new (shared/moved.ts).
  if (handOver()) return;
  if (enterShell()) return;
  // Inside the page that keeps the screen, a link to a page that won't be framed opens in the whole page.
  linksLeaveWhole();
  // Carried in from another site in a headset (BitBrowser's `sessiongranted`): the session asked for first thing,
  // before the room is built, and held in the kit's quiet room until addViewControls takes it over (kit 0.159.0).
  // Travel from site to site stays in VR (the owner, 2026-12-15). Nothing happens where nothing is granted.
  // And where the address says they left a headset session to come (`#back&xr=1`: shared/came-from-headset.ts), it is
  // asked for at once, with no grant (kit 0.159.3, `immersive`): BitBrowser grants that first ask with no press.
  // Anywhere else it is refused, and nothing more comes of it: asked again at a grant, or offered as before.
  const fromHeadset = cameFromHeadset(location.hash);
  const mode = new URLSearchParams(location.search).get("crossing");
  const wormhole = mode !== "legacy";
  arriveImmersive({ title: /^\/walk\/cyberspace\/?$/.test(location.pathname) || location.hash.replace(/^#/, "").split("&").includes("cyberspace") ? "Cyberspace" : "Your room", accent: `#${ACCENT.toString(16).padStart(6, "0")}`, style: wormhole ? "wormhole" : undefined, immersive: fromHeadset });
  fillAtPressWhenAsked();
  const settings = loadSettings();
  const params = new URLSearchParams(location.search);
  // Someone arriving is told once that this is an early prototype (shared/notice.ts). Someone coming home from a
  // world, or back from a headset session, is in the middle of a visit: nothing is put in front of them.
  const cameHome = location.hash.replace(/^#/, "").split("&").some((part) => part === "back" || part === "xr=1");
  // With what may be counted, in short, where they still have to be told: then no line comes after it (shell/counting.ts).
  const counted = !cameHome && noticeDue() ? wordsFromShell() : null;
  prototypeNotice({ midVisit: cameHome, usage: counted, ...(counted ? { box: switchFor(counted.bind) } : {}), large: detectTier(navigator.userAgent, undefined) === "standalone" });
  const emulate = params.get("xr") === "emulate";
  const state: Record<string, unknown> = { ready: false, xr: "idle", emulate, leaving: null, hovered: null };
  const hooks: TestHooks = { state, doors: () => [], aim: () => {}, visit: () => {}, toggle: () => {}, putBack: () => {}, step: () => {}, where: () => [0, 0], roomInfo: () => [], teleport: () => {} };
  window.__bitportalTest = hooks;
  if (emulate) {
    // Test aid for people without a headset: pretend to be a Meta Quest 3.
    const { XRDevice, metaQuest3 } = await import("iwer");
    const xrDevice = new XRDevice(metaQuest3, { stereoEnabled: false });
    xrDevice.installRuntime({ forceInstall: true });
    hooks.device = xrDevice;
  }

  // The plates are drawn on canvases, so the fonts have to be ready first.
  await Promise.all([document.fonts.load('700 76px "Ubuntu Sans V"'), document.fonts.load('400 50px "Ubuntu Sans Mono V"')]).catch(() => {});

  let vr = false;
  try {
    vr = navigator.xr ? await navigator.xr.isSessionSupported("immersive-vr") : false;
  } catch {
    /* stays false */
  }
  const device: Device = { vr, tier: detectTier(navigator.userAgent, (navigator as Navigator & { userAgentData?: { mobile?: boolean } }).userAgentData?.mobile) };

  // ------------------------------------------------------------- scene
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true });
  } catch (e) {
    console.warn("BitPortal: the browser wouldn't start 3D; the doors are offered as a list", e);
    tellArrival(/^\/walk\/cyberspace\/?$/.test(location.pathname) ? "cyberspace" : "room", false);
    openingDone();
    return sayNoGraphics(/^\/walk\/cyberspace\/?$/.test(location.pathname) ? MAIN_PLACE_TITLE : "Your room");
  }
  watchGraphics(renderer.domElement, () => (state.place === "cyberspace" ? MAIN_PLACE_TITLE : "your room"));
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.xr.enabled = true;
  renderer.xr.setReferenceSpaceType("local-floor");
  $("stage").append(renderer.domElement);
  // Cyberspace's own address (`/walk/cyberspace/`, or `#cyberspace`): the page opens straight into it, so the room is
  // never drawn first. The view stays dark until Cyberspace stands.
  const startsInCyberspace = /^\/walk\/cyberspace\/?$/.test(location.pathname) || location.hash.replace(/^#/, "").split("&").includes("cyberspace");
  // Something to search for, from the link they came by (`#q=`, src/shared/search-arrival.ts): only text for the search
  // box, and only on arriving in Cyberspace. Taken off the address at once, as an arrival is, so loading the page again
  // or passing the address on doesn't search again unasked.
  const arrivedSearching = searchFromHash(location.hash);
  if (location.hash.replace(/^#/, "").split("&").some((p) => p === "q" || p.startsWith("q="))) history.replaceState(history.state, "", `${location.pathname}${location.search}${arrivedSearching.rest}`);
  // Their own room, named in the link, is still theirs after a refresh (link-room.ts). Coming home from a world is none.
  const withRoom = wasRefreshed() && !location.hash.replace(/^#/, "").split("&").includes("back") ? hashAfterRefresh(location.hash) : null;
  if (withRoom) history.replaceState(history.state, "", `${location.pathname}${location.search}${withRoom}`);
  let searchOnArrival = startsInCyberspace ? arrivedSearching.text : null;
  if (startsInCyberspace) {
    renderer.domElement.style.visibility = "hidden";
  }

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0b0d);
  scene.fog = new THREE.Fog(0x0a0b0d, 10, 30);
  const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.05, 700);
  camera.position.set(0, 1.6, 0);
  const rig = new THREE.Group();
  rig.add(camera);
  scene.add(rig);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x1a1c22, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 1);
  key.position.set(2, 8, 4);
  scene.add(key);

  // The floor and the furniture come from the visitor's room layout (spec
  // §4.5). Only built-in furniture is drawn, which costs nothing to load, so it
  // goes up with the floor. Anything a layout has to fetch must wait for the doors.
  const room = loadRoom();
  // Opened at Cyberspace's own address, the room is hidden before it is ever seen: its sky, ground and city (the largest
  // single piece of building the room, about 0.4 s on a slow device, 2026-12-22) wait until it is to be shown.
  const furniture = createHome(room.layout, { lights: false, textColor: INK, environment: !startsInCyberspace });
  scene.add(furniture.group);
  let surroundings: Environment | null = null;
  /** The room's sky, ground and city, exactly as `createHome` makes them, where they were left for later. */
  const standSurroundings = (): void => {
    if (!startsInCyberspace || surroundings) return;
    surroundings = createEnvironment(new THREE.Color(room.layout.room.accent), { ground: new THREE.Color(room.layout.room.color) });
    furniture.group.add(surroundings.group);
  };
  state.furniture = room.layout.items.length;

  // ---------------------------------------------------------- controls
  // One list of what a visitor can do in the room (the NSWP controls kit). The
  // HUD draws it on a flat screen and the console draws it in a headset. The
  // look starts from the room's own accent; the visitor can change it.
  // What the visitor set in the world they have just come home from (their volumes, the size of their text and
  // the rest) is what the room begins from. The kit cleans it: it is preferences and nothing else.
  try {
    const came = sessionStorage.getItem(ARRIVED_SETTINGS);
    sessionStorage.removeItem(ARRIVED_SETTINGS);
    if (came) arriveWith(JSON.parse(came));
    // A screen that was filled where they came from is filled again at their first press: looked for now, first.
    resumeFullscreen();
  } catch {
    /* the room keeps what it had */
  }
  // What the place is called, on the title card and before every line it says: "Your room", and "Cyberspace" while
  // the visitor is there (`controls.setTitle`).
  const controls = markExactRows(createControls({ title: startsInCyberspace ? "Cyberspace" : "Your room", address: location.host, theme: { accent: room.layout.room.accent } }));
  if (startsInCyberspace) document.title = "Cyberspace · BitPortal";
  // The visitor's menu. In the page that keeps the screen, that page draws it, over the room as over every world:
  // the room asks whether it does (`portAbove`), and if so draws none, says upward what it fills, and takes presses
  // back. It is a page of that page's own origin, so it says the visitor's own tabs too (who they are, how they
  // look, their bag at home, their doors): the page above takes those from its own origin and from nowhere else.
  // Opened as a page of its own, or where the page above has no menu, the room draws its own as it always has.
  // What the room says of the things every place has and only it can run. Filled in further down, as each starts.
  const facts: { named?: () => boolean; presenting?: () => boolean; room?: () => { joined: boolean; mic: boolean }; hum?: () => boolean; holding?: () => string; signOut?: () => void } = {};
  // The visitor's own music, playing in the page above: the room's own steps back while it does. It may be said
  // before the room's sounds are made, so it is kept until they are.
  let ownMusicAbove = false;
  let stepBack: (on: boolean) => void = () => {};
  const above = portAbove(controls, {
    own: true,
    playing: (on) => {
      ownMusicAbove = on;
      stepBack(on);
    },
    // Sign out pressed in the page above: done here, as the row under You does it.
    signOut: () => facts.signOut?.(),
    state: () => ({
      headset: { supported: vr, presenting: facts.presenting?.() ?? false },
      ...(facts.room ? { room: { has: true, joined: facts.room().joined, mic: facts.room().joined ? facts.room().mic : null, count: 0 } } : {}),
      named: facts.named?.() ?? false,
      // Signing in here is the room's own rows under You, which it says with its other tabs.
      signIn: "none",
      // What is in their hand here, truly: the page above draws the bar's things kept there by it, and a press on the
      // one held puts it away (NSWP PR 710).
      holding: facts.holding?.() ?? "",
      hum: facts.hum?.() ?? false,
    }),
  });
  // One menu, never two (the kit's menu-keeper): the room's own where nobody above has it; none where the page
  // above has; and asked again each time the room's own is mounted, so one that arrives late is put away unseen.
  let attachAgents: ((menu: ReturnType<typeof mountMenu>) => void) | undefined;
  const hud = keepMenu(controls, above, (only) => {
    const menu = mountMenu(portHere(controls), only ? { only } : {});
    if (!only) attachAgents?.(menu);
    return menu;
  });
  // Not waited for. Where nobody above answers (opened as a page of its own, it is known at once; in the page that
  // keeps the screen while that page has no menu, after the kit's short wait), the room's own menu comes up beside
  // everything else that is starting, and the room is no slower to come up for having asked.
  void hud.ready;
  hooks.controls = controls;
  hooks.hud = hud;
  hooks.menuAbove = () => above.has;
  // Which of the two ways the visitor is moving, on the device they are using. Worked out further down.
  let movingNow = (): "intense" | "casual" => "casual";
  const movingFlag = (): { moving?: "intense" } => (movingNow() === "intense" ? { moving: "intense" } : {});
  /**
   * How a visitor is moving, the form they are in and what they prefer, as they go: read it BEFORE a headset session
   * is ended, every time. After it ends, how they move is the desk's answer (`movingNow`), and their choice in the
   * headset is lost on the way to the next world.
   */
  const departing = () => ({ ...movingFlag(), form: currentForm(), settings: currentSettings() });
  // Sound in the room: the kit's cues, a quiet music of the room's own, and the visitor's own songs. The volumes
  // are the visitor's, kept in this browser. A world's sounds stop at its own door: here they are BitPortal's.
  // Settles once the room is ready (state.ready, below): its sound files (cues, hum, music) are fetched only then, not
  // beside what the room needs first, as in the kit's worlds (createSounds({ fetchAfter })).
  let roomOpened = (): void => {};
  const opened = new Promise<void>((resolve) => (roomOpened = resolve));
  const sounds = createSounds({ context: THREE.AudioContext.getContext() as unknown as AudioContext, seed: "BitPortal", fetchAfter: opened,
    kit: "/sounds/kit/",
    // The room's own music: eight pieces, in turn, starting with the one the owner picked first. The two kinds
    // (made in code, a to d; made with a music model, e to h) take turns, so neither runs for long.
    theme: { music: ["b", "e", "a", "f", "c", "g", "d", "h"].map((n) => `/sounds/room-${n}.ogg`) },
    keep: { levels: "bitportal:sound", songs: "bitportal:jukebox" },
  });
  // Where the page above has the menu it makes the menu's own sounds, so they aren't made twice.
  const MENU_CUES: readonly string[] = ["press", "menuOpen", "menuClose", "notice"];
  addSoundControls(controls, sounds, { quiet: (cue) => above.has && MENU_CUES.includes(cue) });
  facts.hum = () => sounds.hasHum;
  stepBack = (on) => sounds.stepBack(on);
  stepBack(ownMusicAbove);
  hooks.sounds = sounds;
  const jumpList = createJumpList({ relays: () => settings.relays, from: "walk" });
  // Who they are and how they look are reached from here (you.ts, added further down, once there is a room to
  // do them in). This is who the room knows is signed in, from BitLogin's public record.
  let signedInAs = "";
  /** Whose key that is, once known. */
  let signedInKey: string | null = null;
  /** This browser's guest account (BitLogin's), where nobody is signed in: its bag is its own. Nothing else is the guest's. */
  let guestKey: string | null = null;
  /** Whether it is known yet who this visitor is here: someone signed in, this browser's guest, or nobody. */
  let whoKnown = false;
  /** The wall's first blank frame says what is true for whoever is here now (`blankFrames`): set once the walls are built. */
  let whoOnWall: () => void = () => {};
  /** Known by the kit's world signer, and not yet by BitPortal's own client: BitPortal's Allow is one press away. */
  let knownByWorldOnly = false;
  facts.named = () => !!signedInKey && !goesAsGuest();
  // Who they are in their own room: signed in is signed in here too (NSWP-10). A pass for this site is signed the
  // way the Airlock signs one for a world, with the name and picture from their own profile, so the people they
  // share the room with see who they are. Not for someone who has said to go about as a guest.
  let roomIdentity: Awaited<ReturnType<typeof issuePass>> | undefined;
  // And they can send out a post from their own room, signed with this same sign-in (notes.ts).
  // A guest (BitLogin's guest account, where nobody is signed in) posts as themselves, signed by its own signer, under
  // the kit's name for it. Deleting a post is put to the person on BitLogin's own page, which a guest can't reach yet.
  const isGuest = (pubkey?: string | null): boolean => !signedInKey && !!guestKey && (pubkey === undefined || pubkey === guestKey);
  // BitLogin inside VR, "the VR way" (the owner: "Yes, build it"; BitLogin's shape (a), two frames). BitPortal's own
  // client keeps its set and never has the VR way; this second frame is the kit's world signer on the sign-in
  // address, where BitPortal is a plain family site, as any world is. The kit's VR tabs read it (`useWorldSigner`),
  // each shown only where the visitor chose that part at a pairing, on their phone. It names nobody here: who is
  // signed in is still BitPortal's own client's to say.
  // Where the sign-in address is served: its local copy on a development server, as the page that keeps the screen
  // finds it (the kit's `toLocal`), and the address itself everywhere else. Built from the real address alone, the
  // room framed the live signer on a development server, beside the shell's local one (runner job 27f).
  const signInBase = (await toLocal(signInAddress())).replace(/\/?$/, "/");
  const vrSigner = createWorldSigner({ at: { signer: new URL("signer/", signInBase).href, window: new URL("connect/", signInBase).href } });
  useWorldSigner(vrSigner);
  /**
   * Put a note to the person: drawn in the room as BitLogin's question where they chose posts inside VR, else on
   * BitLogin's own page. Where BitLogin refused it in VR, with its words ("Do this on BitLogin's own page."), it goes
   * to the page after all; a plain no stays a no.
   */
  hooks.propose = (note: { kind: number; content: string; tags: string[][] }) => proposeHere(note);
  const proposeHere = async (note: { kind: number; content: string; tags: string[][] }): Promise<NostrEvent | null> => {
    if (stillOpenWords()) return controls.say(stillOpenWords()), null;
    if (!vrSigner.vr.includes("post")) return carefulHere("allow", () => proposeToPerson(note));
    // Only BitLogin's "do this on my own page" sends it there: "Nothing was done." after a No is a no.
    let refused = false;
    const stop = vrSigner.onRefusedWords((words) => (refused ||= words.endsWith(OWN_PAGE_WORDS)));
    try {
      const signed = await vrSigner.propose(note);
      if (signed || !refused) return signed;
    } finally {
      stop();
    }
    return carefulHere("allow", () => proposeToPerson(note));
  };
  const homeNotes = createHomeNotes({
    signerFor: (pubkey) => (isGuest(pubkey) ? quietGuestSigner(pubkey) : quietSigner(pubkey)),
    asGuest: goesAsGuest,
    nameOf: (pubkey) => (isGuest(pubkey) ? guestName(pubkey) : profileOf(pubkey)?.name || (pubkey === signedInKey ? signedInAs : "") || null),
    marked: () => location.host,
    propose: (note) => (isGuest() ? Promise.resolve(null) : proposeHere(note)),
    host: signInHost,
  });
  hooks.notes = homeNotes;
  /** In a room as a guest, and named now: joined again, where they stand. Set once the room's controls are there. */
  let rejoinNamed: () => Promise<boolean> = async () => false;
  /** Whether they stand in a room now that sees a guest. Set with it. */
  let seenAsGuest = (): boolean => false;
  /** Asked as a pass comes, and as the room is joined: whichever is the later. Never for a guest's own pass. */
  const nameInRoom = seenByName({ pass: () => (signedInKey ? roomIdentity : undefined), seenAsGuest: () => seenAsGuest(), again: () => rejoinNamed() });
  // Where the sign-in address is busy, or doesn't answer, it is asked again by itself (pass-again.ts), and the visitor
  // is told at once that the room sees a guest, and why. Never for someone going about as one, nor after a no.
  const passAgain = createPassAgain({
    began: () => {
      const words = waitWords();
      if (words) controls.say(words);
    },
    again: (why) => void askForPass(why),
  });
  /** What is said while it is waited for, or "": nothing for a guest, who loses no name, nor while an earlier pass is still good. */
  const waitWords = (): string => (passAgain.waiting && passAgain.waiting.key !== guestKey && !roomIdentity && !goesAsGuest() ? passWaitWords(passAgain.waiting, signInHost()) : "");
  const askForPass = async (why: "slow" | "silent"): Promise<void> => {
    if (goesAsGuest()) return passAgain.stop();
    const once = async (): Promise<void> => {
      const before = chosen;
      await chooseAgain("asked again for a pass");
      if (chosen !== before) return;
      if (signedInKey) await nameMe(signedInKey);
      else if (guestKey) await nameGuest(guestKey);
    };
    if (why === "slow") return once();
    await askPastSilence({ once, silent: () => passAgain.waiting?.why === "silent", free: signInFree, afresh: askSignInAfresh, hold: () => passAgain.hold() });
  };
  /** Said after this long with no answer, while it is still waited for. */
  const LATE_MS = 8000;
  const nameMe = async (pubkey: string): Promise<void> => {
    if (goesAsGuest()) {
      passAgain.stop();
      return void (roomIdentity = undefined);
    }
    const quiet = await quietSigner(pubkey);
    if (signedInKey !== pubkey) return quiet?.close();
    if (!quiet && signInSilent()) return void passAgain.heard(pubkey, "silent");
    // A pass is one of the kinds the sign-in address signs only where it says it will: asked of it by now.
    if (!quiet || !holdsReserved()) return passAgain.stop();
    const since = performance.now();
    const late = setTimeout(() => signedInKey === pubkey && passAgain.late(pubkey), LATE_MS);
    try {
      const mine = profileOf(pubkey);
      roomIdentity = await issuePass(quiet.signer, { origin: location.origin, ...(mine?.name ? { name: mine.name } : {}), ...(mine?.picture ? { picture: mine.picture } : {}) });
      if (signedInKey !== pubkey) return void (roomIdentity = undefined);
      const waited = passAgain.heard(pubkey, "ok");
      if (!(await nameInRoom()) && waited) controls.say(`You are ${signedInAs} here again.`);
    } catch (e) {
      // They are a guest in the room until it can be signed.
      if (signedInKey === pubkey) passAgain.heard(pubkey, whyUnsigned(e, since));
    } finally {
      clearTimeout(late);
      quiet.close();
    }
  };
  // A guest's pass, made and signed by BitLogin (its client's `roomPass`), saying it is a guest: they go by it in
  // the room, under the same name in every world. Nothing on it is written here.
  const nameGuest = async (pubkey: string): Promise<void> => {
    if (goesAsGuest()) return void (roomIdentity = undefined);
    const make = await quietGuestPass(pubkey);
    if (!make) return;
    const since = performance.now();
    try {
      roomIdentity = await issueGuestPass(make, pubkey, location.origin);
      passAgain.heard(pubkey, "ok");
    } catch (e) {
      // No pass yet: they are a guest with no name in the room. Asked again without a word, for the next room they join.
      if (guestKey === pubkey) passAgain.heard(pubkey, whyUnsigned(e, since));
    }
  };
  // And said again each time the menu opens, until they allow it, beside its row first in You (you.ts): a line said
  // once is easily missed in a headset (the owner, 2026-12-11).
  controls.onSignal((name) => {
    if (name === "menuOpen" && whoKnown && !signedInKey && !guestKey && needsAllow()) sayNeedsAllow();
  });
  /** One press is left: BitLogin holds an account here, for less than BitPortal asks, whether or not the room knows it by the world signer. */
  const allowLeft = (): boolean => whoKnown && !guestKey && (knownByWorldOnly || !signedInKey) && needsAllow();
  /**
   * After a phone signed them in for less than BitPortal asks. Where the world signer knows the account (BitLogin
   * inside VR, chosen on the phone), the room only said "You are … here.", as if all were done, and that while they were
   * out of VR. So once they are back in VR: the menu on You, where Allow is the first row, and the words for it in view.
   */
  const askAllowAfterPhone = (how: "signed" | "made", busy = false): void => {
    if (!allowLeft()) return;
    if (!renderer.xr.isPresenting) {
      const back = (): void => {
        renderer.xr.removeEventListener("sessionstart", back);
        // Somebody who presses anything in that second has begun something else: the words then, and no menu over it.
        let pressed = false;
        const press = (): void => void (pressed = true);
        const session = renderer.xr.getSession();
        for (const type of ["selectstart", "squeezestart"] as const) session?.addEventListener(type, press);
        setTimeout(() => {
          for (const type of ["selectstart", "squeezestart"] as const) session?.removeEventListener(type, press);
          if (renderer.xr.isPresenting) askAllowAfterPhone(how, pressed);
        }, 1000);
      };
      return renderer.xr.addEventListener("sessionstart", back);
    }
    // Nor in place of what they have open on the menu already.
    if (!busy && !xrConsole.open) openYou();
    sayNeedsAllow(how);
  };
  /** Said where the sign-in address holds someone here for less than BitPortal asks: after a phone, most often. */
  const sayNeedsAllow = (after: "signed" | "made" | null = null): void => {
    let phone: string | null = after;
    try {
      phone = sessionStorage.getItem(PHONE_SAID) ?? after;
      sessionStorage.removeItem(PHONE_SAID);
    } catch {
      /* said generally */
    }
    const how = phone === "made" ? "Your phone made your account and signed you in." : phone === "signed" ? "Your phone signed you in." : `You are signed in at ${signInHost()}.`;
    controls.say(`${how} One press is left: Allow BitPortal, first in You`, "BitPortal asks for more than a world does: that press shows you what, and you allow it.");
  };
  /**
   * Who they are in the room, chosen the way kit worlds choose (the owner, 2026-12-16: Cyberspace showed a random guest
   * while the Cathedral and the Forge knew his account): an account first, from BitPortal's own client where it was
   * let with BitPortal's set, else from the kit's world signer, which knows a signed-in visitor in every world with no
   * press (BitLogin's No-Allow, its docs/storage-access.md SA4a); this browser's family guest only where neither knows
   * an account. Chosen again, in place, whenever either says something new: a late answer, a sign-in, a switch, a
   * sign-out. Never by reloading, which in a headset leaves VR (BitBrowser's review of b0945db). Each choice is said
   * on the console, with what each signer answered, so a visitor's own log says why.
   */
  const short = (k: string | null | undefined): string => (k ? `${k.slice(0, 8)}…` : "none");
  const worldAccount = (): { pubkey: string; name?: string } | null => {
    const key = vrSigner.pubkey;
    if (vrSigner.state !== "unlocked" || vrSigner.guest === true || !key || !/^[0-9a-f]{64}$/.test(key)) return null;
    return vrSigner.name ? { pubkey: key, name: vrSigner.name } : { pubkey: key };
  };
  let chosen = "";
  let choosing: Promise<void> = Promise.resolve();
  /** One pass: what each says now, and who the room is for them. */
  const chooseWho = async (why: string): Promise<void> => {
    // Signed in when last heard of, and no answer now: that is not signed out. They are told, and it is asked again.
    const before = goesAsGuest() ? null : knownSignedIn();
    const late = before ? setTimeout(() => passAgain.late(before.pubkey), LATE_MS) : undefined;
    const own = await readSignedIn();
    clearTimeout(late);
    const world = own ? null : worldAccount();
    const who = own ?? world;
    const unheard = !who && signInSilent() ? before : null;
    if (unheard) passAgain.heard(unheard.pubkey, "silent");
    else if (!who) passAgain.stop();
    const guest = who || unheard ? null : await readGuest();
    const choice = who ? `${own ? "account (BitPortal's own client)" : "account (world signer)"} ${short(who.pubkey)}` : guest ? `guest ${short(guest)}` : "nobody";
    console.info(
      `[bitportal] who (${why}): own client ${own ? `account ${short(own.pubkey)}` : signInSilent() ? "no answer" : needsAllow() ? "signed in, BitPortal not yet allowed" : "nobody"}; world signer ${vrSigner.state}${vrSigner.state === "unlocked" ? ` ${vrSigner.guest === true ? "guest" : vrSigner.guest === false ? "account" : "unsaid"} ${short(vrSigner.pubkey)}` : ""}; the room chose ${choice}`,
    );
    knownByWorldOnly = !own && !!world && !signInSilent();
    const key = who?.pubkey ?? guest ?? "";
    const same = whoKnown && `${who ? "a" : "g"}:${key}` === chosen;
    chosen = `${who ? "a" : "g"}:${key}`;
    if (same) {
      refreshFollowing();
      whoOnWall();
      return;
    }
    const first = !whoKnown;
    // By the name they chose for themselves: never a string of hex.
    signedInKey = who?.pubkey ?? null;
    signedInAs = who ? profileOf(who.pubkey)?.name || who.name || label(who.pubkey) : "";
    guestKey = who ? null : guest;
    roomIdentity = undefined;
    whoKnown = true;
    refreshFollowing();
    whoOnWall();
    // Settings kept with their profile: fetched behind the room, which has already started from this browser's own.
    if (first) startSync();
    controls.setTarget("");
    if (!who && !guest) {
      if (needsAllow()) sayNeedsAllow();
      return;
    }
    if (!who && guest) {
      homeNotes.setWho(guest);
      // Their first bag, with the starter things in it, written by the kit in one note where there is surely none.
      startBag(guest);
      await nameGuest(guest);
      return;
    }
    if (!who) return;
    homeNotes.setWho(who.pubkey);
    if (!first) controls.say(`You are ${signedInAs} here.`);
    await fetchProfiles([who.pubkey], settings.relays);
    if (signedInKey !== who.pubkey) return;
    signedInAs = profileOf(who.pubkey)?.name || who.name || label(who.pubkey);
    refreshFollowing();
    await nameMe(who.pubkey);
  };
  /** Chosen one pass at a time, in the order asked. */
  const chooseAgain = (why: string): Promise<void> => (choosing = choosing.then(() => chooseWho(why)).catch(() => {}));
  // First: BitPortal's own client, and the world signer's first answer (up to 4 s), before the room says who they are.
  void vrSigner
    .whenAnswered(4000)
    .catch(() => {})
    .then(() => chooseAgain("arrived"))
    .then(() => {
      // Then whenever either says something new.
      let last = `${vrSigner.state}:${vrSigner.guest}:${vrSigner.pubkey}`;
      vrSigner.onChange(() => {
        const now = `${vrSigner.state}:${vrSigner.guest}:${vrSigner.pubkey}`;
        if (now === last) return;
        last = now;
        void chooseAgain("the world signer said again");
      });
      void onSignInChange(() => void chooseAgain("BitPortal's own client said again"));
    });
  // A pass lasts four hours. Someone who stays longer is signed for again before it runs out, as whoever they are then.
  setInterval(() => {
    if (signedInKey) void nameMe(signedInKey);
    else if (guestKey) void nameGuest(guestKey);
  }, 3 * 3600 * 1000);
  addEventListener("bitportal:synced", (e) => {
    const took = ((e as CustomEvent).detail as { took?: string[] } | undefined)?.took ?? [];
    const left = leftOffWords();
    if (left) controls.say(left);
    else if (took.length) controls.say("Settings from your profile have arrived. They are used from your next door.");
  });
  /** The door the visitor is standing at, or null. */
  /** The door they are standing at: one of the room's, or a doorway of one of Cyberspace's halls (its place, and whether it is theirs). */
  let atDoor: AtDoor | null = null;
  /** What the people this visitor has reason to trust thought of each world, by its coordinate (ratings.ts). */
  let tallies = new Map<string, Tally>();
  /** Give the door they stand at a rating: set once the walls are built. */
  let rateDoor: (door: AtDoor, stars: number) => Promise<void> = async () => {};
  /** Ask relays what people thought of the places on show, and draw it: set once the walls are built. */
  let refreshRatings: () => Promise<void> = async () => {};
  /** Save or remove a door: set once the walls are built (`toggle`). */
  let keepDoor: (door: AtDoor) => Promise<void> = async () => {};
  /** Open the list of every door: set once there is a list to open. */
  let openList = () => {};
  /** Show a world's maker in Following, and draw Following again: set once the room's controls are there. */
  let showMaker = (_pubkey: string) => {};
  let refreshFollowing = () => {};
  /** A guest's first bag, once the Bag is made (further down). */
  let startBag = (_guest: string): void => {};
  // What the visitor thought of the place whose door they stand at. A rating is theirs, signed at their sign-in
  // address from here and never from inside the world it is of (NSWP-13).
  const STARS = ["", "Not for me", "It was all right", "Good", "Very good", "One of the best"];
  controls.addSection({
    id: "rate",
    label: "Rate",
    icon: "check",
    note: () => {
      if (!signedInKey && guestKey) return `${SECURE_FIRST} to say what you thought of a place. A rating is yours, signed with your own key, and a guest's key lives in this browser only.`;
      if (!signedInKey) return "Sign in to say what you thought of a place. A rating is yours: it is signed with your own key.";
      if (!atDoor) return "Stand at a door to say what you thought of the place behind it.";
      const tally = tallies.get(atDoor.entry.id);
      const yours = tally?.mine ? `You gave ${atDoor.entry.world.title} ${tally.mine} of 5.` : `What did you think of ${atDoor.entry.world.title}?`;
      const theirs = tally && tally.count > (tally.mine ? 1 : 0) ? ratingWords(tally, true) : "";
      return `${yours}${theirs ? ` It is rated ${theirs}.` : ""} A rating is public: anyone can see that you rated this place, and how. Choosing another replaces it.`;
    },
  });
  // A guest's press beside that line: BitLogin's panel, straight on "Secure this account".
  controls.add({ id: "rate-secure", section: "rate", icon: "key", tone: "primary", label: SECURE, short: "Secure", hidden: () => !isGuest(), act: () => void secureHere().then((done) => done && controls.signal("show:rate")) });
  // And for nobody signed in: afterwards they are back here, with the stars in front of them.
  controls.add({
    id: "rate-sign-in",
    section: "rate",
    icon: "key",
    tone: "primary",
    label: () => (renderer.xr.isPresenting && !windowsInVr() ? "Step out and sign in to rate" : "Sign in to rate"),
    short: "Sign in",
    hidden: () => !whoKnown || !!signedInKey || isGuest() || goesAsGuest(),
    act: () => void signInHere().then((done) => done && controls.signal("show:rate")),
  });
  for (let n = 5; n >= 1; n--) {
    controls.add({
      id: `rate-${n}`,
      section: "rate",
      icon: "check",
      label: () => `${"★".repeat(n)}${"☆".repeat(5 - n)}  ${STARS[n]}${atDoor && tallies.get(atDoor.entry.id)?.mine === n ? ". Yours" : ""}`,
      short: `${n}`,
      hidden: () => !atDoor || !signedInKey,
      act: () => {
        if (atDoor) void rateDoor(atDoor, n);
      },
    });
  }
  // And who made it: followed from here, as from a person's card (NSWP-14). It is the key that announced the
  // world, which is all "its maker" means: the name beside it is that key's own choice.
  controls.add({
    id: "door-maker",
    section: "rate",
    icon: "people",
    label: () => {
      const maker = atDoor?.entry.event.pubkey;
      return maker ? `See who made it: ${profileOf(maker)?.name || label(maker)}` : "See who made this place";
    },
    short: "Maker",
    hidden: () => !atDoor || !signedInKey || atDoor.entry.event.pubkey === signedInKey,
    act: () => {
      const maker = atDoor?.entry.event.pubkey;
      if (!maker) return;
      // Put them at the head of Following, where they can be followed or not: nobody is followed by one press on a door.
      showMaker(maker);
    },
  });
  // Every door this copy shows, on a tab of its own. A place says at most the kit's MENU_LIMITS.sections tabs to the
  // menu above it (sixteen from kit 0.94.0; twelve before, when Doors was under Travel): a guest's room or an
  // account's has thirteen with it. The visitor's computers stay under Panels, where a terminal opens.
  controls.addSection({ id: "doors", label: "Doors", icon: "list", note: () => "Every door this copy shows, yours first. Choose one to see what its world offers; Travel here leaves from where you stand, and your Airlock shows its real address next." });
  controls.add(
    // The jump list is a page dialog, which can't be seen in a headset. There, the wall is the list.
    { id: "doors", section: "travel", icon: "save", label: "Your doors, as a list", short: "Doors", hidden: () => renderer.xr.isPresenting, act: () => jumpList.open() },
    // Every door this copy shows, without leaving the room: in the menu on a flat screen, like every other list
    // there, and on a panel hung in the room in a headset, where there is no menu to read.
    // Neither list is on the bar: the bar is for what is done in the moment, and a list is a tab of the menu, which
    // a visitor who wants it to hand can keep on their bar themselves (the kit's pins). In a headset, where there is
    // no bar, both are on the wrist with everything else.
    { id: "list", section: "travel", icon: "list", label: "Every door, as a list", short: "List", act: () => openList() },
    // Offered at a door, to whoever is standing at it: the same thing its tag does.
    {
      id: "door-keep",
      section: "travel",
      icon: "save",
      hotbar: true,
      label: () => (atDoor ? (atDoor.wall === "shortcuts" ? `Remove ${atDoor.entry.world.title} from your doors` : `Save ${atDoor.entry.world.title} to your doors`) : "Save this door"),
      short: () => (atDoor?.wall === "shortcuts" ? "Remove" : "Save"),
      hidden: () => !atDoor || renderer.xr.isPresenting,
      act: () => {
        if (atDoor) void keepDoor(atDoor);
      },
    },
    // Offered at a door, to someone signed in: what they thought of the place. It opens the menu's own tab for it,
    // where the stars are, and where it says a rating is public.
    {
      id: "door-rate",
      section: "travel",
      icon: "check",
      hotbar: true,
      label: () => (atDoor ? `Rate ${atDoor.entry.world.title}` : "Rate this place"),
      short: "Rate",
      hidden: () => !atDoor || !signedInKey || renderer.xr.isPresenting,
      act: () => hud.setOpen(true, "rate"),
    },
    // The lobby's page has what needs a page: settings, announcing a world, every door as a list. It can't be seen from a headset.
    { id: "front-page", section: "travel", icon: "list", label: "The lobby page: settings, announce a world", short: "Page", hidden: () => renderer.xr.isPresenting, act: () => goFrom("/doors/") },
    // The lobby's Doors setting, here too, so it can be changed in a headset, where the lobby's page can't be seen
    // (docs/plans/everything-in-vr-portal.md, 1). The same setting, kept the same way: changed here, it is changed
    // there, and goes to their other devices with the rest. Read afresh at every door.
    {
      // "Ask at each door" (the kit's `ASK_AT_EACH_DOOR`): the one setting, said the same in every client.
      id: "airlock-straight",
      section: "travel",
      icon: "door",
      label: ASK_AT_EACH_DOOR,
      on: () => loadSettings().doors === "ask",
      act: () => {
        const now = loadSettings();
        saveSettings({ ...now, doors: now.doors === "ask" ? "through" : "ask" });
      },
    },
  );
  // Someone whose home is a world of their own keeps their doors here, and goes home from here. Nothing is asked
  // of them on the way: the Airlock looks at their home first, and brings them back here if it doesn't answer.
  /** A home of their own, a world they chose, where they have one (`homeOf`): their Home row goes there. */
  let ownHome: ReturnType<typeof homeOf> = null;
  // Their own home, where they have one: one Home row (below, with Cyberspace's way back), whose id is the kit's `home`,
  // so the bar puts it first, as every world's Home (the kit's BAR_FIRST: the main place, Home, Join).
  void readSignedIn().then((who) => {
    ownHome = homeOf(loadHome(), who?.pubkey);
    // Their home world stands in the second frame: the frames are laid out again once it is known.
    if (ownHome)
      try {
        void buildDoors();
      } catch {
        /* not made yet: it is laid out with it */
      }
  });
  /** To their own home world, through the Airlock as any door goes (its frame's "Go there"): Home itself is the Room. */
  const goHomeWorld = (): void => {
    if (!ownHome || travelHeld()) return;
    const naddr = encodeNaddr({ kind: WORLD_KIND, pubkey: ownHome.owner, identifier: ownHome.d, relays: settings.relays.slice(0, 2) });
    // From a headset, the way a door in the room goes, and VR is kept.
    if (renderer.xr.isPresenting) {
      const { url, title } = ownHome;
      const joined = travelling();
      return void leaveHeld({ title: title || new URL(url).host, address: url }, buildAirlockUrl(new URL("/go/", location.origin).href, { naddr, url }, { immersive: true, joined: joined.joined, mic: joined.mic, ...departing() }));
    }
    const target = buildAirlockUrl(new URL("/go/", location.origin).href, { naddr, url: ownHome.url }, { immersive: renderer.xr.isPresenting, joined: travelling().joined, mic: travelling().mic });
    leaving = true;
    crossing.coverNow();
    presence.setTransit(true);
    // Stopped before the Airlock came: they are still here.
    whenStopped(() => leaving && stayed(), window, () => renderer.xr.getSession());
    try { location.assign(target); } catch { stayed(); }
  };
  try {
    // Said once, when they were meant to arrive at their home and didn't.
    const note = sessionStorage.getItem("bitportal:home-note");
    if (note) {
      sessionStorage.removeItem("bitportal:home-note");
      setTimeout(() => controls.say(...oneLine(note)), 1200);
    }
  } catch {
    /* nothing to say */
  }
  controls.addSection({
    id: "help",
    label: "Help",
    icon: "help",
    note: "Your doors are on one wall, and suggested ones on the wall behind it. Drag to look around. Walk with W, A, S, D or the up and down arrows; the left and right arrows turn you. Or point at the floor and select to step there: twice to run. Shift runs and Space jumps. The key left of 1 brings these controls up here and in any world, whatever is on screen; on a touch screen, hold two fingers still. Select a door, or walk through it, to see where it leads before you go.",
  });
  // The ground and the skyline come with the home (nswp-sdk/home), in the room's own colours.
  scene.background = new THREE.Color(0x04070b);
  scene.fog = new THREE.Fog(0x04070b, 60, 300);

  // ------------------------------------------------------------- doors
  // The same lists as the page: BitPortal's own, unless it is put away, and the ones the visitor follows.
  let followed = loadFollowed();
  // And the same policy: what this copy's operator lists, and nothing that is for adults (src/shared/instance.ts).
  const makeCatalog = (events: unknown[] = []): Catalog => buildCatalog(bundleJson as unknown as StarterBundle, events, { followed, showStarter: settings.showStarter, operatorLists: loadOperatorLists() });
  let catalog: Catalog = makeCatalog();
  // What the operators' lists say (src/shared/access.ts): the shipped set, their allow lists (kept, and as relays give
  // them), and their block lists as relays gave them this visit. Every wall and arm that shows worlds runs them.
  let relayEventsHere: unknown[] = [];
  let accessEvents: unknown[] = loadKeptAccess();
  // Worked out again only when one of these is replaced (`accessOf`): many times a second in a search, otherwise.
  const roomAccess = (): AccessSnapshot => accessOf([relayEventsHere, loadOperatorLists(), accessEvents]);
  /**
   * The items this copy refuses (src/shared/access.ts, `itemsRefused`): worked out once, and again as the lists come
   * from relays, since the kit asks for them each time it draws or offers. Given to the presence (the room and
   * Cyberspace) and the bag as a world's own lists are: what they name isn't drawn on anyone or offered, and its holder
   * sees "Not allowed here" on it, in their bag.
   */
  /** The operators' lists from relays, by name: the visitor's own relays and the kit's defaults, four seconds at most. */
  const askLists = async (): Promise<unknown[]> => (await askAccess(queryRelays as never, listRelays(settings.relays), 4000)).events;
  state.listsUnread = denyUnread(roomAccess()).map((l) => l.d.split(":")[2]);
  /**
   * The operators' lists, for the whole visit: until every deny list is read, asked again after 5, 10, 20 and 40 seconds
   * and then each minute; once read, again every five minutes, so a block made during a visit takes hold without a
   * reload. Reading them and making the walls and halls again through them are each tried on their own: a failure of
   * either is said in the console by name and tried again at the next round. If they are still unread after ten
   * rounds, the visitor is told once that strangers' worlds aren't shown; the starter set and their saved doors are.
   */
  let refilterOwed = false;
  const readListsOnce = async (): Promise<void> => {
    const before = roomAccess().hash;
    try {
      accessEvents = keepAccess(await askLists());
      refusedItems = itemsRefused(roomAccess());
    } catch (e) {
      console.warn("BitPortal: reading the operators' block lists failed; asked again at the next round", e);
      return;
    } finally {
      state.listsUnread = denyUnread(roomAccess()).map((l) => l.d.split(":")[2]);
    }
    if (roomAccess().hash === before && !refilterOwed) return;
    try {
      await listsChanged();
      refilterOwed = false;
    } catch (e) {
      refilterOwed = true;
      console.warn("BitPortal: showing the walls and halls again through the operators' lists failed; tried again at the next round", e);
    }
  };
  const readListsUntilRead = async () => {
    const unreadWaits = [5, 10, 20, 40];
    let round = 0;
    let told = false;
    for (;;) {
      const read = denyRead(roomAccess()) && !refilterOwed;
      const wait = read ? LISTS_REFRESH_S : (unreadWaits[round] ?? 60);
      await new Promise((done) => setTimeout(done, wait * 1000));
      round = read ? 0 : round + 1;
      await readListsOnce();
      if (!told && round >= 10 && !denyRead(roomAccess())) {
        told = true;
        say(LISTS_UNREAD_WORDS);
      }
    }
  };
  /** The lists said something new: everything that shows worlds is made again through them. */
  let listsChanged = async (): Promise<void> => {};
  let refusedItems: string[] = itemsRefused(roomAccess());
  const operatorItemLists = () => ({ items_refused: refusedItems });
  let saved: SavedPlace[] = loadSaved();
  /**
   * Strangers' worlds from the pool this device keeps (Cyberspace asks relays for it; the room only reads what is kept,
   * and asks nobody): for the suggested wall, which shows only those already known to vouch.
   */
  let keptStrangers: Entry[] = [];
  /** The last door removed this visit, so one slip of the hand can be undone. */
  let lastRemoved: { place: SavedPlace; title: string } | null = null;
  // ?wall=2 shows two doors a wall: a test aid for what happens when a wall is full.
  const perWall = Math.max(1, Math.min(WALL_DOORS, Number(params.get("wall")) || WALL_DOORS));
  const archMask = archMaskTexture();
  const pillMaps = { save: pillTexture("Save"), remove: pillTexture("Remove"), back: pillTexture("Put it back"), list: pillTexture("See the list"), there: pillTexture("Go there"), signIn: pillTexture("Sign in") };
  // Drawn once each: four blank frames beside one another say the same.
  const blankSigns = {
    "sign-in": { far: blankWords(BLANK_WORDS["sign-in"].far, 0.28, INK), near: blankWords(BLANK_WORDS["sign-in"].near, 0.12, INK) },
    save: { far: blankWords(BLANK_WORDS.save.far, 0.32, "#c4cad6"), near: blankWords(BLANK_WORDS.save.near, 0.12, "#c4cad6") },
  };
  const shared = new Set<THREE.Texture>([archMask, ...Object.values(pillMaps), ...Object.values(blankSigns).flatMap((s) => [s.far.map, s.near.map])]);
  const doorGeo = new THREE.PlaneGeometry(DOOR_W, DOOR_H);
  const plateH = PLATE_W * (420 / 1024);
  const plateGeo = new THREE.PlaneGeometry(PLATE_W, plateH);
  // A button has to be hit from across the room with a hand-held ray, so it is
  // a metre wide, and stands clear of the door it belongs to.
  const pillGeo = new THREE.PlaneGeometry(1.0, 0.3);
  const widePillGeo = pillGeo;
  // A door's own tag: half that size, at the height of a hand, on the jamb. It is there only for whoever is
  // standing at the door, so a wall of doors is not a wall of buttons.
  const keepGeo = new THREE.PlaneGeometry(0.4, 0.12);
  /** How near a door they must stand for its tag, and the Save key, to be offered: about four steps. */
  const KEEP_NEAR = 3.4;
  /** Frames standing where no door is yet: they are still, and their light is low. */
  const emptyMetals: Alloy[] = [];
  /**
   * The Room is home (docs/plans/the-room-is-home.md; the owner, 2026-12-03: "have frames for door shortcuts with
   * cyberspace as the only one populated. The others can be blank and ready to save when the user wants"): one wall of
   * frames ahead of where a visitor first stands. The first is Cyberspace's doorway, always; the second their own home
   * world where they set one; then their saved doors, in their wall's order; the rest blank, "Save a door and it goes
   * here". The half circle of suggested doors that stood behind is gone: those worlds are in Cyberspace's Feed and on
   * the list of every door.
   */
  const FRAMES = 6;
  const walls: { shortcuts: THREE.Group } = { shortcuts: new THREE.Group() };
  scene.add(walls.shortcuts);
  const walkDoors = createDoorWalk(scene, camera, rig, renderer);
  let doors: Door[] = [];
  let clickables: Clickable[] = [];
  /** What can be pressed that isn't a wall's: kept when the walls are laid out again (the way into Cyberspace, its panel). */
  const standing: Clickable[] = [];
  /** Cyberspace, while the visitor is in it (src/walk/cyberspace.ts): loaded only on the way in. */
  let cyber: Cyberspace | null = null;
  /** Every door this copy shows, the visitor's own first: what the list in the room reads. */
  let listed: { entry: Entry; saved: boolean }[] = [];
  let everyDoor: DoorList | null = null;

  /** Stand something at a place along a wall, facing the middle of the room. */
  const place = (object: THREE.Object3D, slot: number, at = wallPlace(slot)) => {
    object.position.set(at.x, 0, at.z);
    object.rotation.y = -at.theta;
  };
  const emptyWall = (wall: THREE.Group) => {
    wall.traverse((o) => {
      const m = (o as THREE.Mesh).material as (THREE.Material & { map?: THREE.Texture | null }) | undefined;
      if (!m || Array.isArray(m)) return;
      if (m.map && !shared.has(m.map)) m.map.dispose();
      m.dispose();
    });
    wall.clear();
  };
  const pill = (map: THREE.Texture, geo = pillGeo) => new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map, transparent: true }));

  // A door looks into its world when there is a preview BitPortal may show
  // without asking (spec §5.8). The generated view stays underneath as the
  // fallback, so a door never goes blank while a picture loads or if it fails.
  const attachPreview = async (door: Door) => {
    // Both walls hold places someone chose: the curator, or the visitor.
    const decision = decidePreview(door.entry.world, { asked: false });
    if (decision.show !== "now") return;
    const url = await loadPreview(decision);
    if (!url || !doors.includes(door)) return;
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
    } catch {
      return;
    }
    if (!doors.includes(door)) return;
    if (decision.preview.type === "pano") setWater(door, panoramaTexture(image), "pano");
    else {
      const material = door.view.material as THREE.MeshBasicMaterial;
      material.map = flatViewTexture(image);
      material.needsUpdate = true;
      setWater(door, material.map, "flat");
    }
    state.previews = ((state.previews as number | undefined) ?? 0) + 1;
  };

  /** The room's doors' pictures drawn small for their look (./door-look.ts): as many as its walls hold. */
  const roomDrawn = drawnSmall(96);
  /** The doors showing their world's picture (not only their own art), for trials. */
  const pictured = new WeakSet<Door>();
  /**
   * The window over a door: over its 360 where it has one, else over its flat picture or its own art, so every door
   * has one. Glass, still and clear, since the owner's "go back to our original doors 360 images" (2026-12-16,
   * ./door-look.ts `DOOR_SURFACE`); it was the kit's water. A new picture puts the old window away.
   */
  const waterOver = (map: THREE.Texture, picture: "pano" | "flat"): THREE.Mesh => {
    const water = createPortalWindow(doorGeo, map, { mask: archMask, picture, surface: DOOR_SURFACE, motion: () => controls.theme.motion });
    water.position.z = 0.004;
    return water;
  };
  const setWater = (door: Door, map: THREE.Texture, picture: "pano" | "flat") => {
    const old = door.water;
    door.water = waterOver(map, picture);
    door.view.add(door.water);
    door.view.remove(old);
    (old.material as THREE.Material).dispose();
    // Every door alike (./door-look.ts): its picture drawn as a soft one is, under the water. A panorama made only for
    // this window is let go once drawn small; a flat picture is the door's own face too, and stays.
    if (keepDoorLook(door.water, roomDrawn) && picture === "pano") map.dispose();
    pictured.add(door);
  };

  const makeDoor = (entry: Entry, why: string, wall: Wall, slot: number): Door => {
    const group = new THREE.Group();
    place(group, slot);
    const view = new THREE.Mesh(doorGeo, new THREE.MeshBasicMaterial({ map: viewTexture(entry.id), transparent: true, alphaTest: 0.5 }));
    view.position.y = DOOR_H / 2;
    const water = waterOver((view.material as THREE.MeshBasicMaterial).map!, "flat");
    view.add(water);
    // The face itself is pressed and never drawn: the window over it covers all of it, 4 mm in front, and with few depth
    // bits the two took turns as the head moved (the owner, 2026-12-30: the pictures "flicker"). Its material keeps the art.
    (view.material as THREE.Material).visible = false;
    const { frame, metal } = doorFrame(ACCENT);
    const plate = new THREE.Mesh(plateGeo, new THREE.MeshBasicMaterial({ map: plateTexture(entry, device, ratingMark(tallies.get(entry.id))), transparent: true }));
    plate.position.set(0, DOOR_H + 0.74 + plateH / 2, 0);
    // The door's one button: a small tag on the right jamb, at a hand's height, for whoever is standing at the door.
    const button = pill(wall === "shortcuts" ? pillMaps.remove : pillMaps.save, keepGeo);
    button.position.set(DOOR_W / 2 + 0.1, 1.3, 0.3);
    button.visible = false;
    (button.material as THREE.MeshBasicMaterial).opacity = 0;
    // What a door says about itself, for a headset: low on the door, so the view through it stays clear, and
    // kept the same size in the visitor's view however near they stand (it is scaled every frame). On a flat
    // screen it isn't drawn at all: the same words are beside the controls, where they are never in the way.
    const info = textSprite(infoLines(entry, why, vr, ratingWords(tallies.get(entry.id), !!signedInKey)), INK, 2.6);
    info.position.set(0, 0.95, 0.45);
    info.userData.natural = info.scale.clone();
    info.visible = false;
    info.renderOrder = 2;
    group.add(view, frame, plate, button, info);
    // What the world offers, as its own announcement says: the kit's tiles, the same beside every door anywhere.
    const offered = doorOffers(entry);
    const offers = offered ? createDoorOffers(offered, { color: ACCENT, textColor: INK }) : null;
    if (offers) group.add(offers.group);
    walls.shortcuts.add(group);
    const door: Door = { entry, why, wall, group, view, water, frame, metal, plate, offers, info, hover: 0, keep: button, shown: 0 };
    walkDoors.add(group, { entry, ask: false }, water);
    for (const mesh of offers?.targets ?? []) clickables.push({ mesh, door, tile: offers!.offerOf(mesh)!, say: "", act: () => {} });
    clickables.push({ mesh: view, door, say: "", act: () => void visit(door) });
    clickables.push({
      mesh: button,
      door,
      say: wall === "shortcuts" ? `Remove ${entry.world.title} from your doors.` : `Save ${entry.world.title}. It goes in a frame in your room.`,
      act: () => void toggle(door),
    });
    return door;
  };

  /** The blank frames' words, and how far each has gone over from the large ones to the whole sentence. */
  let blanks: { group: THREE.Group; far: THREE.Mesh; near: THREE.Mesh; k: number | null }[] = [];
  const blankWord = (sign: { map: THREE.Texture; geo: THREE.BufferGeometry }) => {
    const mesh = new THREE.Mesh(sign.geo, new THREE.MeshBasicMaterial({ map: sign.map, transparent: true, depthWrite: false }));
    mesh.position.z = 0.05;
    return mesh;
  };
  const poseBlanks = (eye: THREE.Vector3, dt: number): void => {
    const motion = controls.theme.motion;
    for (const b of blanks) {
      b.group.getWorldPosition(signAt);
      const want = nearness(Math.hypot(signAt.x - eye.x, signAt.z - eye.z), motion);
      // A step in a headset is a jump: the words follow it in a moment, and don't jump with it.
      const k = b.k === null || !motion || Math.abs(want - b.k) < 0.002 ? want : b.k + (want - b.k) * Math.min(1, dt * 7);
      if (k === b.k) continue;
      b.k = k;
      const pose = blankPose(k);
      b.far.scale.setScalar(pose.far.size);
      b.far.position.y = pose.far.y;
      b.near.visible = k > 0.02;
      b.near.scale.setScalar(Math.max(0.001, pose.near.size));
      b.near.position.y = pose.near.y;
      (b.near.material as THREE.MeshBasicMaterial).opacity = k;
    }
    // For trials: the first blank frame's, which is made again, and so stands last here, once it is known who they are.
    state.blankNear = blanks.find((b) => b.group === firstBlank?.group)?.k ?? null;
  };

  /** A place on the visitor's wall with no door yet. It says what will go there: a blank one in words read from afar. */
  const makeEmpty = (slot: number, text: string | { blank: Blank }, button?: { map: THREE.Texture; say: string; act: () => void }): THREE.Group => {
    const group = new THREE.Group();
    place(group, slot);
    const { frame, metal } = doorFrame(new THREE.Color(ACCENT).multiplyScalar(0.3), { still: true });
    emptyMetals.push(metal);
    if (typeof text === "string") {
      const label = textSprite(text, "#aab0bd", 1.3);
      label.position.set(0, 1.25, 0.05);
      group.add(frame, label);
    } else {
      const far = blankWord(blankSigns[text.blank].far), near = blankWord(blankSigns[text.blank].near);
      near.visible = false;
      group.add(frame, far, near);
      blanks.push({ group, far, near, k: null });
    }
    if (button) {
      const b = pill(button.map, widePillGeo);
      b.position.set(0, 0.62, 0.05);
      group.add(b);
      clickables.push({ mesh: b, say: button.say, act: button.act });
    }
    walls.shortcuts.add(group);
    return group;
  };

  /** The first blank frame, by its place, with how many there are: the one that may ask somebody not signed in to. */
  let firstBlank: { slot: number; count: number; says: Blank; group: THREE.Group } | null = null;
  /** Not signed in, and known to be so: an account that hasn't answered yet is not "signed out". */
  const signedOut = (): boolean => whoKnown && !signedInKey && !knownSignedIn();
  const makeFirstBlank = (slot: number, count: number) => {
    const says = blankFrames(count, signedOut())[0]!;
    const group = says === "sign-in" ? makeEmpty(slot, { blank: says }, { map: pillMaps.signIn, say: "Sign in, and the doors you saved come here.", act: () => void signInHere() }) : makeEmpty(slot, { blank: says });
    group.name = `first-blank-${says}`;
    if (says === "sign-in") group.children.at(-1)!.name = "first-blank-press";
    firstBlank = { slot, count, says, group };
    state.firstBlank = says;
  };
  // Who they are is known a moment after the wall stands, and changes when they sign in or out. Only that one frame is
  // made again for it, never the wall: the doors beside it, and their pictures, stay.
  whoOnWall = () => {
    if (!firstBlank || blankFrames(firstBlank.count, signedOut())[0] === firstBlank.says) return;
    const { slot, count, group } = firstBlank;
    const its = new Set<THREE.Object3D>(group.children);
    clickables = clickables.filter((c) => !c.mesh || !its.has(c.mesh));
    blanks = blanks.filter((b) => b.group !== group);
    emptyWall(group);
    group.removeFromParent();
    makeFirstBlank(slot, count);
  };

  /** A sign past the last door of a full wall, leading to everything as a list. */
  const makeMore = (slot: number, hidden: number) => {
    const group = new THREE.Group();
    place(group, slot, morePlace(slot));
    const label = textSprite(`${hidden} more\non the list`, INK, 1.2);
    label.position.set(0, 1.5, 0.05);
    const b = pill(pillMaps.list, widePillGeo);
    b.position.set(0, 0.9, 0.05);
    group.add(label, b);
    walls.shortcuts.add(group);
    clickables.push({ mesh: b, say: "Every door, as a list.", act: () => openList() });
  };

  const header = (text: string) => {
    const sign = textSprite(text, INK, 4.2);
    // Over the Cyberspace door's own card, which says where the door goes, with a gap from any step near where they
    // arrive; and low enough to clear the page's top bar, a phone on its side included.
    sign.position.set(0, SIGN_Y, -RADIUS - 0.4);
    sign.name = "doors-sign";
    walls.shortcuts.add(sign);
  };

  const buildDoors = async () => {
    const mine = savedEntries(saved, catalog);
    const mineIds = new Set(mine.map((e) => e.id));
    // A suggestion never repeats a door the visitor already has (spec §14.1).
    const listedOrder = await orderEntries(catalog.entries.filter((e) => !mineIds.has(e.id)), device, settings.ranking, roomAccess());
    // Then strangers' worlds, only those whose own site is already known to vouch (asked on the lobby or in Cyberspace,
    // kept a day): the room asks no site itself. Block lists and adults are applied first (the owner, 2026-12-02).
    const known = [...new Map([...catalog.unlisted, ...keptStrangers].map((e) => [e.id, e])).values()].filter((e) => !mineIds.has(e.id) && !catalog.entries.some((x) => x.id === e.id) && vouchedNow(e.id, e.world.createdAt) === true);
    const vouched = await strangersThrough(known.map((entry) => ({ id: entry.id, adult: audienceOf(entry.world) === "adult", entry })), roomAccess());
    const ordered = [...listedOrder, ...vouched.map(({ entry }) => ({ entry, why: "From someone you don't follow. Its own site vouches for it." }))];
    emptyWall(walls.shortcuts);
    blanks = [];
    for (const d of doors) walkDoors.drop(d.group);
    doors = [];
    clickables = [...standing];

    // The frames (FRAMES). The first is Cyberspace's doorway (placed where it is made, below); the second their own home
    // world where they set one, a door of its own to it; then their saved doors in their wall's order (saved.ts keeps
    // each one's place); then blank frames. A saved door past the last frame is on the list, and in Cyberspace's Saved
    // Doors, never pushed out of what they saved.
    let frame = 1;
    if (ownHome && frame < FRAMES) {
      const title = ownHome.title || new URL(ownHome.url).host;
      makeEmpty(frame++, `Your home\n${title}`, { map: pillMaps.there, say: `Go to ${title}, your home world.`, act: () => goHomeWorld() });
    }
    const byPlace = [...mine].sort((a, b) => (saved.find((x) => x.id === a.id)?.slot ?? 0) - (saved.find((x) => x.id === b.id)?.slot ?? 0));
    const shown = byPlace.slice(0, Math.min(perWall, FRAMES - frame));
    for (const entry of shown) doors.push(makeDoor(entry, "", "shortcuts", frame++));
    const beyond = mine.length - shown.length;
    if (lastRemoved && frame < FRAMES) {
      const removed = lastRemoved;
      makeEmpty(frame++, `Removed\n${removed.title}`, { map: pillMaps.back, say: `Put ${removed.title} back in its frame.`, act: () => void putBack() });
    }
    const blank = FRAMES - frame;
    firstBlank = null;
    state.firstBlank = null;
    if (blank > 0) makeFirstBlank(frame++, blank);
    while (frame < FRAMES) makeEmpty(frame++, { blank: "save" });
    // For trials: what fills each frame now.
    state.frames = { count: FRAMES, cyberspace: 1, home: ownHome ? ownHome.title || ownHome.url : null, saved: shown.map((e) => e.world.title), removed: lastRemoved?.title ?? null, blank, beyond };
    if (beyond > 0) makeMore(FRAMES, beyond);
    header("Your doors");

    // The list has all of them, however many fit on the walls. Each has passed what this copy shows (catalog.permits).
    listed = [...mine.map((entry) => ({ entry, saved: true })), ...ordered.map((x) => ({ entry: x.entry, saved: false }))].filter((x) => catalog.permits(x.entry.id, x.entry.world));
    everyDoor?.refresh();
    fillDoorMenu();
    state.doorCount = doors.length;
    // How many times the walls have been laid out: for trials of a long stay (trials/cyberspace-soak.mjs).
    state.wallsBuilt = (Number(state.wallsBuilt) || 0) + 1;
    state.listed = listed.length;
    // The walls were laid out again, which takes every door off the list: Cyberspace stands its own back up.
    cyber?.savedChanged();
    state.yours = mine.length;
    state.suggested = ordered.length;
    state.strangersOnWall = vouched.map(({ entry }) => entry.world.title);
    state.previews = 0;
    for (const door of doors) void attachPreview(door);
  };

  // A few words in front of the visitor, for a moment: the only feedback that
  // also reaches someone in a headset, where the page around the room is gone.
  let toast: THREE.Sprite | null = null;
  let toastUntil = 0;
  const say = (text: string, shownMs = 3600) => {
    state.said = text;
    // As one line, each of its parts a sentence of its own: "Saved The Grove. It's kept on your wall in your room".
    // Past about one line, the first part, with the rest behind the kit's More.
    controls.say(...linesAsOne(text.split("\n")));
    // In Cyberspace at a desk or on a phone, the line is enough. In a headset the card in front of them is the only
    // thing they see, there as in the room.
    if (cyber && !renderer.xr.isPresenting) return;
    if (toast) {
      camera.remove(toast);
      toast.material.map?.dispose();
      toast.material.dispose();
    }
    toast = textSprite(text, INK, 1.1);
    toast.position.set(0, -0.32, -1.6);
    toast.renderOrder = 10;
    toast.material.depthTest = false;
    camera.add(toast);
    toastUntil = performance.now() + shownMs;
    state.card = text;
    // For trials: the card that is up now, and null once it has gone.
    state.cardUp = text;
  };

  const keep = (next: SavedPlace[]): boolean => {
    saved = next;
    return storeSaved(saved);
  };
  /**
   * The list in the menu: every door, in the order the panel in a headset shows them, through the kit's door details
   * (`addDoorControls`): choosing one shows its card and what its world offers, and "Travel here" takes it the way a
   * door chosen in the room is taken, through the visitor's Airlock. In a headset the list is the panel in the room,
   * so the menu lists none there.
   */
  const doorMenu = addDoorControls(controls, {
    section: "doors",
    doors: () => (renderer.xr.isPresenting ? [] : listed.map(({ entry }) => menuDoor(entry, cachedVerification(entry.id, entry.world.createdAt)))),
    travel: (door) => {
      const entry = listed.find((x) => x.entry.id === door.id)?.entry;
      if (!entry) return;
      hud.setOpen(false);
      void visitEntry({ entry, how: "chosen" });
    },
  });
  const fillDoorMenu = () => doorMenu.refresh();
  openList = () => (renderer.xr.isPresenting ? everyDoor?.open() : hud.setOpen(true, "doors"));

  const toggle = async (door: AtDoor) => {
    const title = door.entry.world.title;
    if (door.wall === "shortcuts") {
      const removed = saved.find((x) => x.id === door.entry.id);
      if (!removed) return;
      lastRemoved = { place: removed, title };
      keep(takeOff(saved, door.entry.id, Date.now() / 1000));
      say(`Removed ${title}`);
    } else {
      const next = addSaved(saved, door.entry, Math.floor(Date.now() / 1000));
      if (next === saved) return say("Your doors are full.\nRemove one to save another.");
      if (lastRemoved?.place.id === door.entry.id) lastRemoved = null;
      // A frame in the Room while there is one free; past the last, on the list and in Cyberspace's Saved Doors.
      const where = savedEntries(next, catalog).length + (ownHome ? 1 : 0) < FRAMES ? "It's in a frame in your room" : "It's on your list of doors, and in Cyberspace's Saved Doors";
      say(keep(next) ? `Saved ${title}\n${where}` : `Saved ${title} for this visit\nThis browser isn't keeping saved places`);
    }
    await buildDoors();
  };
  keepDoor = toggle;

  // ---- Ratings (NSWP-13). What the people this visitor has reason to trust thought of each place: the curators
  // of the lists on show, the people the visitor follows, and the visitor. Asked of relays by world, never by
  // person. A door's plate is drawn again when a tally for it arrives or changes.
  let ratingEvents: NostrEvent[] = [];
  const curators = () => [...new Set([catalog.curator.pubkey, ...INSTANCE.operators, ...catalog.lists.map((l) => l.pubkey)])];
  const retally = async () => {
    const follows = signedInKey ? await followsOf(signedInKey, settings.relays) : [];
    const worlds = [...new Map([...catalog.entries, ...doors.map((d) => d.entry)].map((e) => [e.id, { id: e.id, url: e.world.url }])).values()];
    const next = talliesFor(ratingEvents, worlds, countedFor(curators(), follows), signedInKey);
    const said = (m: Map<string, Tally>, id: string) => `${ratingMark(m.get(id))}|${m.get(id)?.mine ?? 0}`;
    const changed = doors.filter((d) => said(tallies, d.entry.id) !== said(next, d.entry.id));
    tallies = next;
    state.rated = tallies.size;
    for (const d of changed) {
      const material = d.plate.material as THREE.MeshBasicMaterial;
      material.map?.dispose();
      material.map = plateTexture(d.entry, device, ratingMark(tallies.get(d.entry.id)));
      material.needsUpdate = true;
    }
    if (changed.length) state.pointed = "";
    // The Feed's User rating sort weighs these too.
    if (cyber) void cyber.feedChanged();
  };
  refreshRatings = async () => {
    const ids = [...new Set([...catalog.entries.map((e) => e.id), ...doors.map((d) => d.entry.id)])];
    ratingEvents = await fetchRatings(settings.relays, ids, curators()).catch(() => ratingEvents);
    await retally();
  };
  rateDoor = async (door, stars) => {
    const title = door.entry.world.title;
    if (!signedInKey && guestKey) return say(`${SECURE_FIRST} to rate a place.`);
    if (!signedInKey) return say("Sign in to rate a place.");
    let quiet = await quietSigner(signedInKey);
    // Known here, and BitPortal not yet allowed at the sign-in address: what's missing is BitPortal's own permission,
    // asked for now, in this press, in BitLogin's panel (out of VR for it in a headset), and the rating is then sent.
    // Not "your sign-in didn't answer", which it did (BitBrowser's review of b0945db).
    if (!quiet && (knownByWorldOnly || needsAllow())) {
      if (stillOpenWords()) return say(stillOpenWords());
      const me = signedInKey;
      /** Their yes, and the rating given at once. Whether it is over: closed without a yes, nothing more is said. */
      const allow = async (): Promise<boolean> => {
        const allowed = renderer.xr.isPresenting ? await asideFor("sign-in", () => ({ shown: true, done: signIn() })) : await signIn();
        if (!allowed) return !signInHeldBack();
        const signer = signedInKey === me ? await quietSigner(me) : null;
        if (signer) signer.close(), await rateDoor(door, stars);
        else say("Your sign-in didn't answer.\nNothing was sent.");
        return true;
      };
      // Out of VR only by a button that says so.
      if (renderer.xr.isPresenting && !windowsInVr()) {
        say(`A rating needs your yes at ${signInHost()}, once.`);
        return oneButton("rate", { label: "Step out and allow", short: "Allow", act: allow });
      }
      say(`A rating is signed by BitPortal at ${signInHost()}. Allow BitPortal there, once, and it is sent.`);
      if (await allow()) return;
      say("Your browser held BitLogin's window back.");
      return oneButton("rate", { label: "Open BitLogin", short: "Open", act: allow });
    }
    if (!quiet) return say("Your sign-in didn't answer.\nNothing was sent.");
    try {
      const given = await giveRating(quiet.signer, settings.relays, door.entry.id, stars);
      if (!given) return say("Your sign-in said no.\nNothing was sent.");
      // Theirs is counted at once, whatever the relays do: it replaces any they gave before.
      ratingEvents = [...ratingEvents.filter((e) => !(e.pubkey === given.event.pubkey && e.tags.some((t) => t[0] === "d" && t[1] === door.entry.id))), given.event];
      await retally();
      say(given.took ? `You gave ${title} ${stars} of 5` : `You gave ${title} ${stars} of 5\nNo relay took it: only you can see it for now`);
      hud.setOpen(false);
    } finally {
      quiet.close();
    }
  };
  const putBack = async () => {
    if (!lastRemoved) return;
    const { place: removed, title } = lastRemoved;
    lastRemoved = null;
    keep(restoreSaved(saved, removed));
    say(`${title} is back`);
    await buildDoors();
  };

  // ------------------------------------------------------- leaving
  let leaving = false;
  // One crossing layer for local changes and travel through the Airlock.
  // The crossing's room is drawn over everything where it stands. The visitor's own hands and console are drawn
  // over it: they are added to this as they are made.
  const keptInSight: THREE.Object3D[] = [rig];
  const crossing = createCrossing({
    scene, camera, accent: ACCENT, textColor: INK, motion: () => controls.theme.motion, keep: keptInSight,
    style: wormhole ? "wormhole" : "chamber", animated: mode === "animated" ? true : mode === "static" ? false : undefined,
    showControls: () => offered,
    onFailure: () => {
      if (places.pending) places.fail();
      else say("Couldn’t open this view. Use Back to return.");
    },
  });
  // Which of the two places here the visitor is on the way to, for the words while they wait and if it doesn't open.
  let goingTo: "cyberspace" | "room" = "room";
  // That it didn't open is said once the stars are gone (the loop, below): said under them, where drawing is slow, it was
  // over before anybody could read it (seen in 658's own pictures).
  let toTell: string | null = null;
  const places = createPlaceChange({
    cover() {
      toTell = null;
      stroll.stop();
      walkDoors.reset();
      crossing.coverNow();
      presence.setTransit(true);
    },
    waiting() {
      // On the stars themselves, so in a headset too. Held shut: only the place being ready, or giving up, ends it.
      if (!wormhole) return;
      const title = goingTo === "cyberspace" ? "Opening Cyberspace" : "Opening your room";
      state.waiting = title;
      crossing.arrive({ title, hold: () => true });
    },
    probe(prepared) {
      if (!wormhole) return prepared();
      crossing.arrive({
        title: cyber ? "Cyberspace" : "Your room",
        // Warm a new scene under cover. A headset offer can stay up indefinitely.
        probeWhileHeld: !!cyber && !offered,
        hold: () => offered || !!(cyber && !cyber.group.visible),
        onPrepared: prepared,
      });
    },
    recover() {
      renderer.domElement.style.visibility = "";
      walkDoors.reset();
      crossing.dismiss();
      toTell = goingTo === "cyberspace" ? "Cyberspace didn’t open. Press its door to try again." : "Your room didn’t open. You’re still in Cyberspace.";
    },
  });
  hooks.crossing = () => crossing.state;
  if (wormhole) document.body.classList.add("wormhole");
  // The Airlock's card in the chamber, as drawn (crossing.read), and where on it something is, for a ray to point at.
  hooks.card = { read: () => crossing.read(), whereIs: (target: string) => crossing.whereIs(target) };
  /**
   * To a world the chamber's card has cleared, from a headset. In BitBrowser the page is moved while the session is
   * still held, and BitBrowser carries it into the world (from inside the shell's frame, the top page is moved, as
   * BitBrowser's next build carries). Elsewhere nothing carries a session: it is ended, and the world is gone to as
   * `/go/` goes to it.
   */
  const moveHeld = async (arrival: string, real: string, a: { onList: boolean; verification: { verified?: boolean } | null; world?: { title?: string } | null }): Promise<void> => {
    document.body.classList.add("leaving");
    const id = departure;
    await moveWhileHeld(arrival, real, a, () => renderer.xr.getSession(), (m) => (state.moved = m), () => {
      // They went back while the world was still on its way: the room is where they are, as at the card's own Back.
      if (id !== departure || !leaving) return;
      ++departure;
      state.vrAirlock = "stopped";
      stayed();
    });
  };
  const travelHeld = () => leaving || places.pending || (crossing.state !== "none" && crossing.state !== "opening");
  type Trip = { entry: Entry; how: "chosen" | "walked"; ask?: boolean; contact?: kitThree.Contact };
  const visit = (door: Door) => visitEntry({ entry: door.entry, how: "chosen" });
  let departure = 0;
  let returnPlane: { frame: THREE.Object3D; contact: kitThree.Contact } | undefined;
  const stayed = () => {
    if (returnPlane) {
      const { frame, contact } = returnPlane;
      returnPlane = undefined;
      kitThree.stepOutOfDoor(frame, rig, camera, contact.side);
      walkDoors.disarm(contact);
    }
    leaving = false;
    state.leaving = null;
    document.body.classList.remove("leaving");
    if (crossing.state !== "arriving") crossing.dismiss();
  };
  /** Freeze the destination and ask policy before any asynchronous assessment. */
  const visitEntry = ({ entry, how, ask, contact }: Trip) => {
    if (travelHeld()) return;
    leaving = true;
    const pressed = Date.now();
    const frame = contact && walkDoors.departurePlane(contact);
    returnPlane = frame && contact ? { frame, contact } : undefined;
    const id = ++departure;
    stroll.stop();
    crossing.coverNow();
    presence.setTransit(true);
    return dispatch({ entry, how, ask, contact }, id, pressed).catch(() => {
      if (id !== departure) return;
      stayed();
      say("That door couldn’t open. Try again.");
    });
  };
  const dispatch = async ({ entry, how, ask, contact }: Trip, id: number, pressed: number) => {
    state.leaving = entry.id;
    state.left = how;
    everyDoor?.close();
    rememberLeft({ id: entry.id, from: "walk" });
    if (cyber) keepWhere(entry.id);
    else forgetBack();
    try {
      localStorage.setItem(USED_A_DOOR, "1"); // they know how a door works now
    } catch {
      /* storage unavailable */
    }
    const w = entry.world;
    sounds.play("cross");
    // In a headset, the Airlock is drawn here, in the chamber, and the session is never ended first
    // (docs/plans/airlock-in-vr.md, step 2): the walls show the real address, then a Stop or the card.
    if (renderer.xr.isPresenting) {
      await crossing.leave({ title: w.title, address: w.url });
      const naddr = encodeNaddr({ kind: WORLD_KIND, pubkey: entry.event.pubkey, identifier: w.d, relays: settings.relays.slice(0, 2) });
      const going = departing();
      const airlock = buildAirlockUrl(new URL("/go/", location.origin).href, { naddr, url: w.url }, { immersive: true, joined: travelling().joined, mic: travelling().mic, ...(ask ? { ask: true } : {}), ...going });
      const self = await fromLocal(new URL("/go/", location.origin).href);
      if (id !== departure) return;
      const done = await crossInVr({ crossing, airlock, self, known: entry.event, move: async (...args) => {
        if (id !== departure) return;
        await moveHeld(...args);
      } });
      if (id !== departure) return;
      state.vrAirlock = "went" in done ? "went" : "back" in done ? "back" : `flat:${done.flat}`;
      if ("went" in done) {
        if (done.straightAt) tellDoorTime(done.straightAt - pressed);
        return tellCrossing("headset", "went");
      }
      if ("back" in done) {
        tellCrossing("headset", done.refused ? refusedEnd(done.refused) : "stayed");
        return stayed();
      }
      // Something the card doesn't draw: `/go/` as a page, as before.
      document.body.classList.add("leaving");
      try {
        await renderer.xr.getSession()?.end();
      } catch {
        /* already ended */
      }
      location.assign(airlock);
      return;
    }
    if (!wormhole) {
      const door = doors.find((d) => d.entry === entry);
      const rippled = door && DOOR_SURFACE === "water";
      if (rippled) ripplePortal(door.water, camera.getWorldPosition(new THREE.Vector3()));
      if (how === "chosen") await crossing.leave({ title: w.title, address: w.url });
      else if (rippled && controls.theme.motion) await new Promise((done) => setTimeout(done, WALKED_RIPPLE_MS));
    }
    document.body.classList.add("leaving");
    const naddr = encodeNaddr({ kind: WORLD_KIND, pubkey: entry.event.pubkey, identifier: w.d, relays: settings.relays.slice(0, 2) });
    // Left from a headset: say so, and the world at the other end offers the way back into one first.
    const immersive = renderer.xr.isPresenting;
    // How they are moving, read while the headset session is still on: once it has ended, "how they move" is the
    // desk's answer, and a visitor who chose intense in the headset would reach every world casual again.
    const going = departing();
    try {
      await renderer.xr.getSession()?.end();
    } catch {
      /* already ended */
    }
    if (id !== departure) return;
    keepPress(pressed);
    // In the room here, and heard: that goes along, so the world at the other end needn't ask again.
    location.assign(buildAirlockUrl(new URL("/go/", location.origin).href, { naddr, url: w.url }, { immersive, joined: travelling().joined, mic: travelling().mic, ...(ask ? { ask: true } : {}), ...going }));
  };

  /**
   * A link someone wrote in the room's chat, pressed (the kit's `controls.chat.onFollow`, 0.148.0). Someone else
   * chose this door, so it goes through the visitor's own Airlock with `ask`: the whole card, whatever "Ask at each
   * door" says, showing where it really leads (protocol/02-doors.md, "Doors straight through"). Only an https address;
   * a page that isn't a world is said so on the card, as for any unlisted address.
   */
  const followLink = async (raw: string) => {
    if (travelHeld()) return;
    const id = ++departure;
    await dispatchLink(raw, id).catch(() => {
      if (id !== departure) return;
      stayed();
      say("That link couldn’t open. Try again.");
    });
  };
  /**
   * Through a door whose address is known, from a headset and without leaving it: the check and its card in the chamber,
   * and on with the session still held (`moveHeld`). A link in the chat, and "Back" to the world they came from.
   * `entry`: where in the world the door leads. `gone`: just before the page moves on. `own`: to a world of theirs they
   * are building (`leaveHeld`).
   */
  const crossHeld = async (airlock: string, id: number, o: { entry?: string; gone?: () => void; own?: OwnWorld } = {}): Promise<void> => {
    const self = await fromLocal(new URL("/go/", location.origin).href);
    if (id !== departure) return;
    const own = o.own;
    const done = await crossInVr({ crossing, airlock, self, ...(o.entry ? { entry: o.entry } : {}), ...(own ? { own: own.card, assess: async (req) => (own.here ? onThisDevice(own.here) : ownDoor(req)) } : {}), move: async (...args) => {
      if (id !== departure) return;
      if (own) {
        // What only this world may have is put on its address now, after their press, and it is gone to by the whole
        // page: never through the page that keeps the screen, which would hold the address.
        const to = await own.address(args[0]);
        if (id !== departure) return;
        return moveHeld(to, "about:blank", { ...args[2], onList: false, verification: null });
      }
      o.gone?.();
      await moveHeld(...args);
    } });
    if (id !== departure) return;
    state.vrAirlock = "went" in done ? "went" : "back" in done ? "back" : `flat:${done.flat}`;
    if ("went" in done) return tellCrossing("headset", "went");
    if ("back" in done) {
      tellCrossing("headset", done.refused ? refusedEnd(done.refused) : "stayed");
      return stayed();
    }
    // `/go/` as a page would go there without what is theirs alone, so they stay and are told.
    if (own) throw new Error(`no card for a world of their own: ${done.flat}`);
    // Something the card doesn't draw: `/go/` as a page, as at a door.
    document.body.classList.add("leaving");
    try {
      await renderer.xr.getSession()?.end();
    } catch {
      /* already ended */
    }
    location.assign(airlock);
  };
  /** A world the visitor is building: what its card says, and the address it is gone to by, made only once they press Go. */
  interface OwnWorld {
    card: OwnPlace;
    /** Its address, where it is on this device itself and nothing can check it. */
    here?: string;
    address(arrival: string): Promise<string>;
  }
  /** The headset's menu, put away: these doors are pressed on it, and it would stand behind the card, empty. */
  const menuAway = (): void => xrConsole.setOpen(false);
  /** From a headset, through a door that isn't a frame in the room: their own home world, and a world they are building. */
  const leaveHeld = async (where: { title: string; address: string }, airlock: string, own?: OwnWorld): Promise<void> => {
    if (travelHeld()) return;
    leaving = true;
    const id = ++departure;
    state.leaving = "own";
    everyDoor?.close();
    sounds.play("cross");
    menuAway();
    crossing.coverNow();
    presence.setTransit(true);
    try {
      await crossing.leave(where);
      if (id !== departure) return;
      await crossHeld(airlock, id, own ? { own } : {});
    } catch {
      if (id !== departure) return;
      stayed();
      say("That door couldn’t open. Try again.");
    }
  };
  const dispatchLink = async (raw: string, id: number) => {
    if (travelHeld()) return;
    let url: URL;
    try {
      url = new URL(raw);
    } catch {
      return;
    }
    if (url.protocol !== "https:") return void controls.say("Only an https link can be followed.");
    leaving = true;
    crossing.coverNow();
    presence.setTransit(true);
    state.leaving = "link";
    everyDoor?.close();
    sounds.play("cross");
    const going = departing();
    const to = hostParts(url.href);
    if (renderer.xr.isPresenting) {
      menuAway();
      await crossing.leave({ title: url.host, address: url.href });
      const airlock = buildAirlockUrl(new URL("/go/", location.origin).href, { url: url.href }, { immersive: true, joined: travelling().joined, mic: travelling().mic, ask: true, ...going });
      return crossHeld(airlock, id);
    }
    await crossing.leave({ title: url.host, address: `${to.prefix}${to.domain}` });
    document.body.classList.add("leaving");
    location.assign(buildAirlockUrl(new URL("/go/", location.origin).href, { url: url.href }, { immersive: false, joined: travelling().joined, mic: travelling().mic, ask: true, ...going }));
  };
  controls.chat.onFollow((url) => void followLink(url));

  const raycaster = new THREE.Raycaster();
  raycaster.camera = camera; // rays from a hand don't set it, and signs need it

  // ------------------------------------------------- the console in a headset
  // In a headset the page can't be seen, so the room's controls go on a console
  // in the scene. Turn around matters most there: the other wall is behind the
  // visitor, and someone seated can't turn to face it.
  facts.presenting = () => renderer.xr.isPresenting;
  // Its own questions, on the kit's keyboard: it isn't closed for them.
  const menuAsk = createMenuAsk(() => panels?.keyboard);
  let xrAgents:ReturnType<typeof import("./agentsPanel.js").agentsPanel> | undefined;
  let loadingAgents=false;
  // Keep the heavy chat module out of world startup. On a current console
  // reserve the final footprint before the download so no old controls flash.
  const openingAgents:import("nswp-sdk/ui").WorldSheet & {
    press(id:string):void; scroll(x:number,y:number,delta:number):void;
  }={
    key:"agents-loading",width:1120,height:738,press(){},scroll(){},
    draw(g) {
      g.fillStyle="#0a121a";g.fillRect(0,0,1120,738);
      g.font="600 18px system-ui";g.fillStyle="#58efb3";
      g.fillText("Opening BitAgents…",36,70);g.fillText("Close  ×",1026,31);
      return {fixed:[{id:"close",label:"Close",x:1010,y:1,w:108,h:46}],
        rows:[],viewport:{y:0,h:738},content:738};
    },
  };
  // Its file didn't come: the kit's plain chat stands in while they stay on this tab, and coming back to it asks again.
  let failedAgents=false;
  const agentsPanelFile=askAgain(()=>import("./agentsPanel.js"),import.meta.url);
  const localPanel=(section:string)=>{
    if (section!=="agents" || !renderer.xr.isPresenting) return;
    if (failedAgents) return;
    if (!xrAgents && !loadingAgents) {
      loadingAgents=true;
      void Promise.all([agentsPanelFile(),agentsHere.want()]).then(([{agentsPanel},here])=>{
        if (!here) throw Error("BitAgents didn't load");
        xrAgents=agentsPanel({
          agents:here.agents, controls, ask:menuAsk.ask, account:()=>agentsMe(goesAsGuest()),
          allowed:here.allowed, capture:captureAgentView, ...(here.follow ? {follow:here.follow} : {}),
          visible:()=>!document.hidden && renderer.xr.isPresenting && xrConsole.open && xrConsole.section==="agents",
        });
      }).catch(()=>{ failedAgents=true; loadingAgents=false; controls.letters.touch(); });
    }
    return xrAgents?.sheet ?? openingAgents;
  };
  // Cyberspace's lectern is read close by: a line said then hangs over its top edge, never over its words.
  const xrConsole = createConsole(controls, { renderer, rig, ask: menuAsk.ask, reading: () => [cyber?.lectern], ...{localPanel} });
  keptInSight.push(xrConsole.group);
  scene.add(xrConsole.group);
  hooks.console = xrConsole;

  // ------------------------------------------------------ pointing
  // Stepping: point at the floor and select to stand there. It is how someone
  // with no keyboard gets close enough to a door to read it. A step is a jump,
  // never a slide, and it stops short of the walls: going through a door is
  // done by choosing the door.
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const spot = new THREE.Vector3();
  const headNow = new THREE.Vector3();
  // Where the visitor may stand: the round room, or Cyberspace's corridors while they are in it.
  const standable = (x: number, z: number): boolean => (cyber ? cyber.canStand(x, z) : Math.hypot(x, z) <= RADIUS + 1.5);
  /** A place to walk to, brought inside: never outside the room, or out of Cyberspace's corridors. */
  const aimIn = (x: number, z: number): [number, number] => {
    if (cyber) return cyber.inside(x, z);
    const out = Math.hypot(x, z);
    const limit = RADIUS - 1.2;
    return out > limit ? [(x * limit) / out, (z * limit) / out] : [x, z];
  };
  const floorSpot = (): THREE.Vector3 | null => {
    if (farDoorStop) spot.copy(farDoorStop);
    else if (!raycaster.ray.intersectPlane(floorPlane, spot)) return null;
    camera.getWorldPosition(headNow);
    let dx = spot.x - headNow.x;
    let dz = spot.z - headNow.z;
    const far = Math.hypot(dx, dz);
    if (far < 0.3) return null;
    // A jump of up to five metres in a headset. On a flat screen, a few steps: a tap is a walk there.
    const most = renderer.xr.isPresenting ? 5 : TAP_REACH;
    if (far > most) {
      dx *= most / far;
      dz *= most / far;
    }
    const [sx, sz] = aimIn(headNow.x + dx, headNow.z + dz);
    spot.set(sx, 0, sz);
    return spot;
  };
  // A step in a headset lands at once, and the next waits as long as running there would have taken (the kit's
  // pace): nobody covers ground faster than a run, whatever they hold or wear.
  const pace = createStepPace();
  state.pace = () => ({ ready: pace.ready, wait: pace.wait });
  // On a flat screen a tap is a walk at the keys' pace (the kit's stroll), not a jump, and round a corner in its way.
  const stroll = createCornerWalk({
    corners: () => cyber?.corners ?? [],
    where: () => {
      camera.getWorldPosition(headNow);
      return [headNow.x, headNow.z];
    },
    // Shut in the crossing's room, a walk to a pointed spot stops at its wall, as stepping does (createXrInput's
    // canStand): the kit would otherwise put them back from it.
    canStand: (x, z) => crossing.allows(x, z) && !travelHeld() && standable(x, z),
    move: (dx, dz) => {
      rig.position.x += dx;
      rig.position.z += dz;
    },
    onBlocked: () => sounds.bump(),
  });
  // Where a press would take them, where they are going and the way there: drawn for this visitor and nobody else.
  const marks = createFloorMarks(ACCENT);
  scene.add(marks.group);
  hooks.marks = () => marks.info();
  hooks.path = () => stroll.path.map(([x, z]) => [Math.round(x * 100) / 100, Math.round(z * 100) / 100]);
  const pressed = new THREE.Vector3();
  /**
   * Where a press on the floor leads on a flat screen: from their feet when they are standing, and from the end
   * of the path when they are walking one, so a path is pressed out as it is walked (the kit's stroll). Never
   * further than one press reaches, and never outside the room. A door pressed from afar is walked to all the way:
   * round a corner, one press's reach could end where it is out of sight.
   */
  const floorLed = (): { to: Spot; whole: boolean } | null => {
    const whole = !!farDoorStop;
    if (farDoorStop) pressed.copy(farDoorStop);
    else if (!raycaster.ray.intersectPlane(floorPlane, pressed)) return null;
    camera.getWorldPosition(headNow);
    if (Math.hypot(pressed.x - headNow.x, pressed.z - headNow.z) < 0.3) return null;
    // The floor pressed near the horizon is hundreds of metres off: only the way there counts.
    const [fromX, fromZ] = stroll.path.at(-1) ?? [headNow.x, headNow.z];
    const [x, z] = whole ? [pressed.x, pressed.z] : reachOf(fromX, fromZ, pressed.x, pressed.z, TAP_REACH * 3);
    return { to: aimIn(x, z), whole };
  };
  /** Where the pointer is, in the page's own pixels. */
  const fingerAt = (): Spot => [((ndc.x + 1) / 2) * innerWidth, ((1 - ndc.y) / 2) * innerHeight];
  const stepToFloor = () => {
    if (travelHeld()) return;
    // On a flat screen it is always a walk, on a phone as at a desk, with motion on or off: the walk the keys make.
    if (!renderer.xr.isPresenting) {
      const led = floorLed();
      if (!led) return;
      state.steps = ((state.steps as number | undefined) ?? 0) + 1;
      faceAtEnd = led.whole ? farDoorAt : null;
      return stroll.press(led.to, led.whole, fingerAt());
    }
    const to = floorSpot();
    if (!to) return;
    // In a headset, where a slide turns stomachs, it is a step that lands at once, at the pace of someone running:
    // a press that comes too soon does nothing, and nothing is drawn on the floor.
    camera.getWorldPosition(headNow);
    if (!pace.take(Math.hypot(to.x - headNow.x, to.z - headNow.z))) return;
    state.steps = ((state.steps as number | undefined) ?? 0) + 1;
    walkDoors.reset();
    rig.position.x += to.x - headNow.x;
    rig.position.z += to.z - headNow.z;
  };
  hooks.step = (x, z) => {
    camera.getWorldPosition(raycaster.ray.origin);
    raycaster.ray.direction.set(x, 0, z).sub(raycaster.ray.origin).normalize();
    if (!under()) stepToFloor();
  };
  hooks.screenAt = (x, y, z) => {
    const at = new THREE.Vector3(x, y, z).project(camera);
    return at.z > 1 ? null : [Math.round(((at.x + 1) / 2) * innerWidth), Math.round(((1 - at.y) / 2) * innerHeight)];
  };
  hooks.screenOf = (name) => {
    const object = scene.getObjectByName(name);
    if (!object) return null;
    const at = object.getWorldPosition(new THREE.Vector3()).project(camera);
    return at.z > 1 ? null : [Math.round(((at.x + 1) / 2) * innerWidth), Math.round(((1 - at.y) / 2) * innerHeight)];
  };
  hooks.thing = (name) => {
    const object = scene.getObjectByName(name);
    // A key of the keyboard or a cell of the library has no object of its own: the kit says where it is.
    const world = object ? object.getWorldPosition(new THREE.Vector3()) : (panels?.pointOf(name) ?? null);
    if (!world) return null;
    return { world: world.toArray().map((n) => Math.round(n * 1000) / 1000), local: rig.worldToLocal(world.clone()).toArray() };
  };
  // A spot on something flat, by how far across and down it is (each from 0 to 1): where a button drawn on a panel is.
  hooks.spot = (name, u, v) => {
    const object = scene.getObjectByName(name);
    if (!object) return null;
    const world = object.localToWorld(new THREE.Vector3(u - 0.5, 0.5 - v, 0));
    const at = world.clone().project(camera);
    return { local: rig.worldToLocal(world.clone()).toArray(), screen: [Math.round(((at.x + 1) / 2) * innerWidth), Math.round(((1 - at.y) / 2) * innerHeight)] };
  };
  hooks.pressables = () =>
    aimable().map((m) => {
      const c = byMesh.get(m)!;
      const at = m.getWorldPosition(new THREE.Vector3());
      const facing = new THREE.Vector3(0, 0, 1).applyQuaternion(m.getWorldQuaternion(new THREE.Quaternion()));
      return { id: m.id, say: c.say || (c.door ? `door: ${c.door.entry.world.title}` : ""), kind: c.tile ? "tile" : c.door?.view === m || c.reach ? "door" : "button", at: at.toArray(), facing: facing.toArray() };
    });
  hooks.pointing = () => {
    const c = pointedAll;
    return {
      ...handAim.seen(),
      on: !c ? null : (c.onCard ?? c.onConsole ?? c.onPanel ?? (c.mesh ? `mesh:${c.mesh.id}` : "person")),
      grown: c?.mesh ? c.mesh.scale.x : null,
      bright: !!c?.mesh?.userData.litAs && ((c.mesh as THREE.Mesh).material as THREE.Material).visible,
    };
  };
  hooks.where = () => {
    camera.getWorldPosition(headNow);
    return [Math.round(headNow.x * 100) / 100, Math.round(headNow.z * 100) / 100];
  };

  const ndc = new THREE.Vector2(2, 2); // off-screen until the mouse moves
  // The visitor's own panels: notes, pictures and video they hang in their room. Set up further down.
  let panels: Panels | null = null;
  /**
   * A tile tapped with a finger, which has nothing to hover with: what it means stays in the card until the next
   * press anywhere, as it would while a mouse rested on it.
   */
  let tappedTile: Clickable | null = null;
  /** The presses of what is in their hand, as in every world (the kit's `addItemControls`). */
  let itemControls: ItemControls | null = null;
  /** When the current press on the view began: a short one is the first press of what they hold. */
  let downAt = 0;
  /** Everything pointed at this frame, for trials. */
  let pointedAll: Clickable | null = null;
  /** What the current ray points at: a door, or one of the room's buttons. */
  const doorSpot = new THREE.Vector3();
  /**
   * Where a press walks to when what it pointed at was a hall's door in Cyberspace beyond reach: a step in front of
   * that door, within reach of it. Null when it pointed at anything else. A press on the floor beyond such a door is
   * walked towards as far as the corridor goes, which is the doorways along its side: a walk could end in the
   * doorway next to it, and through that door, so a stray press far off would leave by another door.
   */
  let farDoorStop: THREE.Vector3 | null = null;
  /** That door itself, over the floor. */
  let farDoorAt: Spot = [0, 0];
  /**
   * The door a tap is walking them to: faced when they get there, so that the next tap is where they are looking. Null
   * once they turn the view themselves, press somewhere else, or are in a headset, where nobody's view is turned.
   */
  let faceAtEnd: Spot | null = null;
  const facingNow = new THREE.Vector3();
  /**
   * What the ray meets now, in the kit's terms (`PressHit`, @nswp/core's press rule), with what each part is here: the
   * keyboard, the console, a panel or one of the room's and Cyberspace's own buttons (`panel`); someone's picture
   * (`person`); the first door along the ray, the room's or a hall's, by its place in `clickables` and how far it is
   * over the floor (`floorFar`); and the floor. Which of them a press is, is `pressOf`'s to say, never this page's.
   */
  /**
   * The meshes a ray can meet, kept between frames: `clickables` changes when doors arrive and leave, not each frame,
   * so its meshes and a map from each to its clickable are made again only when it has changed. Each frame only the
   * ones showing are rayed: what isn't showing can't be pressed (a door's tag is there only for someone standing at
   * the door), and a hidden one was dropped after the hit before, so what's chosen is the same (the performance
   * session's profile, 2026-12-16: the scan was 140 µs a frame, its rays 80).
   */
  let aimedList: Clickable[] | null = null;
  const keptMeshes: (THREE.Object3D | null)[] = [];
  const byMesh = new Map<THREE.Object3D, Clickable>();
  const showing: THREE.Object3D[] = [];
  /** Showing, and in nothing that is hidden: inside Cyberspace the room's things are hidden by their groups. */
  const inSight = (o: THREE.Object3D): boolean => {
    for (let at: THREE.Object3D | null = o; at; at = at.parent) if (!at.visible) return false;
    return true;
  };
  const aimable = (): THREE.Object3D[] => {
    let same = aimedList === clickables && keptMeshes.length === clickables.length;
    for (let i = 0; same && i < clickables.length; i++) same = keptMeshes[i] === clickables[i]!.mesh;
    if (!same) {
      aimedList = clickables;
      keptMeshes.length = 0;
      byMesh.clear();
      for (const c of clickables) {
        keptMeshes.push(c.mesh);
        // The first clickable for a mesh, as `find` gave.
        if (c.mesh && !byMesh.has(c.mesh)) byMesh.set(c.mesh, c);
      }
    }
    showing.length = 0;
    for (const m of keptMeshes) if (m && inSight(m)) showing.push(m);
    return showing;
  };
  const scan = (way?: PressWay): { hit: PressHit; thing: Clickable | null; door: Clickable | null } => {
    farDoorStop = null;
    // While the keyboard is up it is in front of everything, the console's own button included.
    // The Airlock's card, while it is up in the chamber, is in front of everything.
    const onCard = crossing.pick(raycaster);
    if (onCard) return { hit: { panel: true, floor: true }, thing: { mesh: null, onCard, say: "", act: () => void crossing.press(onCard) }, door: null };
    const key = panels?.keyboard.pick(raycaster);
    if (key) return { hit: { panel: true, floor: true }, thing: { mesh: null, onPanel: key, say: "", act: () => panels!.press(key) }, door: null };
    const button = xrConsole.pick(raycaster);
    const ofConsole = button ? { hit: { panel: true, floor: true }, thing: { mesh: null, onConsole: button, say: "", act: () => xrConsole.press(button) }, door: null } : null;
    // The word More on a line the kit just said hangs low before whatever is ahead, so that goes first, as the kit has it
    // where it asks for both (its menu-aim.ts): a panel, a button, someone, a door near enough to light. Not the floor.
    if (ofConsole && button !== kitThree.SAID_MORE) return ofConsole;
    // A panel hangs in front of whatever is behind it, a door included.
    const onPanel = panels?.pick(raycaster);
    if (onPanel) return { hit: { panel: true, floor: true }, thing: { mesh: null, onPanel, say: "", act: () => panels!.press(onPanel) }, door: null };
    const inRoom = scanRoom(way);
    return ofConsole && !lit(inRoom) ? ofConsole : inRoom;
  };
  /** The same, past the kit's menus: people, and the room's and Cyberspace's own things. `again`: the ones showing were worked out this frame. */
  const scanRoom = (way?: PressWay, again = false): { hit: PressHit; thing: Clickable | null; door: Clickable | null } => {
    farDoorStop = null;
    // Someone's picture, over their head, is a button: pressing it chooses them.
    if (presence.personAt(raycaster)) return { hit: { person: true, floor: true }, thing: { mesh: null, say: "", act: () => void presence.pressAt(raycaster) }, door: null };
    for (const hit of raycaster.intersectObjects(again ? showing : aimable(), false)) {
      const found = byMesh.get(hit.object);
      if (!found) continue;
      // A door is its arch, not the rectangle the arch is drawn on. The corners
      // above the curve are empty wall, and they are right beside the door's button.
      if (found.door?.view === found.mesh && hit.uv) {
        const x = (hit.uv.x - 0.5) * DOOR_W;
        const y = hit.uv.y * DOOR_H;
        const spring = DOOR_H - DOOR_W / 2;
        if (y > spring && Math.hypot(x, y - spring) > DOOR_W / 2) continue;
      }
      // Where it was met, for the dot on it: the kit's own picks say theirs.
      kitThree.noteHit(raycaster, hit);
      // With something to use in hand it follows the rule every door does: the press is that thing's, or is made from near by.
      const meantFromAfar = !itemDoes() && (way ? way === "touch" || way === "trigger" : renderer.xr.isPresenting || currentForm() === "touch");
      const stands = found.door?.view === found.mesh ? found.door.group : found.mouseNear && meantFromAfar ? undefined : found.reach;
      // One of the room's or Cyberspace's own buttons: pressed as a panel is.
      if (!stands) return { hit: { panel: true, floor: true }, thing: found, door: null };
      camera.getWorldPosition(headNow);
      stands.getWorldPosition(doorSpot);
      const far = floorFar({ x: headNow.x, z: headNow.z }, { x: doorSpot.x, z: doorSpot.z });
      // A hall's door too far off is walked towards, to a step in front of it on its facing side, well within reach:
      // never to the floor behind it, as far as the corridor goes, which is the doorway beside it, and through that.
      if (!doorLit(far) && found.reach) {
        farDoorAt = [doorSpot.x, doorSpot.z];
        facingNow.set(0, 0, 1).applyQuaternion(found.reach.getWorldQuaternion(new THREE.Quaternion()));
        farDoorStop = doorSpot.clone().addScaledVector(facingNow, renderer.xr.isPresenting ? 1.6 : BEFORE_TAPPED);
      }
      return { hit: { door: { door: clickables.indexOf(found), far }, floor: true }, thing: null, door: found };
    }
    return { hit: { floor: true }, thing: null, door: null };
  };
  /** What the pointer points at, to light it: a door only where a press on it would go through (`doorLit`). */
  const lit = ({ hit, thing, door }: ReturnType<typeof scan>): Clickable | null => thing ?? (door && hit.door && doorLit(hit.door.far) ? door : null);
  const under = (): Clickable | null => lit(scan());
  /** Whether what is in their hand does something on a press. */
  const itemDoes = (): boolean => !!presence.play?.does?.use;
  /**
   * A press, made `way`, on what the ray meets now, done as the kit's one rule says (`pressOf`): a panel or button, the
   * held thing's first press, someone, a door within reach, a few steps towards one beyond it, or a step to the floor.
   * True when it did something.
   */
  const press = (way: PressWay, o: { heldMs?: number; hand?: number; pointerType?: string } = {}): PressDoes => {
    // An impatient tap, on the way to a door: that door still, whatever has come under the finger since.
    if ((way === "touch" || way === "click") && !itemDoes() && stroll.sameWish(fingerAt())) return { does: "floor" };
    const { hit, thing, door } = scan(way);
    if (itemDoes()) hit.item = way === "trigger" ? { hand: o.hand !== undefined && o.hand === presence.holdingHand } : { heldMs: o.heldMs ?? 0 };
    let does = pressOf(way, hit);
    if (does.does === "item") {
      const took = way === "trigger" ? itemControls?.trigger(o.hand ?? -1) : itemControls?.tap(raycaster.ray, o.heldMs ?? 0, o.pointerType);
      if (took) {
        // For trials: how many presses were the held thing's.
        state.itemPresses = ((state.itemPresses as number | undefined) ?? 0) + 1;
        return does;
      }
      // What is in hand didn't take the press: it is what it would be with nothing in hand, as on the kit's own page.
      delete hit.item;
      does = pressOf(way, hit);
    }
    // Cyberspace's door, up close, where the mouse looks round: a click that is nothing else's opens it.
    if (way === "use" && does.does === "nothing" && door?.mouseNear && hit.door && doorLit(hit.door.far) && !hit.item) does = { does: "door", door: hit.door.door };
    if (does.does === "panel" || does.does === "person") thing?.act();
    else if (does.does === "door") door?.act();
    else if (does.does === "towards-door" || does.does === "floor") stepToFloor();
    return does;
  };
  const tmp = new THREE.Matrix4();
  /** The ray where this hand points. */
  const rayFrom = (source: THREE.Object3D): THREE.Raycaster => {
    tmp.identity().extractRotation(source.matrixWorld);
    raycaster.ray.origin.setFromMatrixPosition(source.matrixWorld);
    raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tmp);
    return raycaster;
  };

  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let moved = 0;
  // A drag looks round, as in every world: sideways it turns them, up and down it tilts the view within about sixty
  // degrees, and walking brings it back level (the kit's `createDragLook`; the owner's option B, 2026-11-22).
  const dragLook = createDragLook({ rig, camera, scale: lookScale });
  // A panel taken by its bar is dragged; anything else, and the drag turns the view.
  let panelDrag = false;
  // Game controls, on by default for a mouse: the mouse looks, keys walk, F uses. While they are on, the
  // clicks and drags below stand down. Arriving from a world where they were on, they are on here.
  let fps: Fps | null = null;
  const gameControls = () => !!fps?.enabled && !renderer.xr.isPresenting;
  // They came back from a world where they were moving the intense way: the same here, on that device.
  let arrivedMoving: string | null = null;
  try {
    arrivedMoving = sessionStorage.getItem(ARRIVED_MOVING);
    sessionStorage.removeItem(ARRIVED_MOVING);
  } catch {
    /* they choose it themselves */
  }
  /** Which of the two ways the visitor is moving now, on the device they are using: it goes with them through a door. */
  movingNow = () => ((renderer.xr.isPresenting ? xrInput.intense : fps?.enabled) ? "intense" : "casual");
  // A browser that won't let the page hold the mouse: the casual way here, where a click works (mouse-hold.ts).
  const hold = mouseHold();
  renderer.domElement.addEventListener("pointerdown", () => hold.pressed(performance.now()), { capture: true });
  document.addEventListener("pointerlockchange", () => document.pointerLockElement && hold.held());
  document.addEventListener("pointerlockerror", () => {
    if (!gameControls() || !hold.failed(performance.now())) return;
    camera.rotation.x = 0;
    controls.say(MOUSE_REFUSED);
  });
  fps = createFps({
    freeCursor: () => hold.refused,
    // "How you move at a desk" is asked by whoever draws the menu: not here, where the page above does.
    mayAsk: () => !above.has,
    dom: renderer.domElement,
    camera,
    rig,
    controls,
    hud,
    canStand: (x, z) => crossing.allows(x, z) && !travelHeld() && standable(x, z),
    presenting: () => renderer.xr.isPresenting,
    // Use what the middle of the view points at: a door, a button, a panel.
    onUse: () => {
      ndc.set(0, 0);
      raycaster.setFromCamera(ndc, camera);
      // "use" (F, or a click moving the intense way): a panel or button, or someone, and never a door: a doorway is
      // walked into then. So the click that fires what they hold, which is also a "use" here, never opens a door.
      // Cyberspace's in the room is the one a click opens, from within reach and with nothing to use in hand (`press`).
      press("use");
    },
    onBlocked: () => sounds.bump(),
    arrived: arrivedMoving === "desk",
    keep: "bitportal:fps",
  });
  hooks.fps = fps;
  // A click on Cyberspace's search box gives it the keys, and the browser's own default for a click on the picture then
  // takes them away: pressed again to change a word, the box went dead (the desk's typing trial, 2026-12-22). That default
  // isn't done for such a click, as for a tap's end (keepTapEnd, below). Heard after the kit's own listener, which presses.
  let keysJustTaken = false;
  renderer.domElement.addEventListener("mousedown", () => void (keysJustTaken = false), { capture: true });
  renderer.domElement.addEventListener("mousedown", (e) => keysJustTaken && e.preventDefault());
  renderer.domElement.addEventListener("pointerleave", () => ndc.set(2, 2));
  renderer.domElement.addEventListener("pointerdown", (e) => {
    if (gameControls()) return;
    tappedTile = null;
    ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    panelDrag = !renderer.xr.isPresenting && !!panels?.pointer("down", raycaster);
    dragging = !panelDrag;
    // A touch while the view turns to the door they walked to ends the turn. On the way there it doesn't: tapping on is
    // still wanting that door.
    if (!stroll.going) faceAtEnd = null;
    lastX = e.clientX;
    lastY = e.clientY;
    moved = 0;
    downAt = performance.now();
  });
  window.addEventListener("pointerup", (e) => {
    dragging = false;
    if (panelDrag) {
      panelDrag = false;
      raycaster.setFromCamera(ndc, camera);
      panels?.pointer("up", raycaster);
      return;
    }
    if (moved > 6 || renderer.xr.isPresenting || gameControls() || e.target !== renderer.domElement) return;
    ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const thing = under();
    if (thing?.tile && e.pointerType === "touch") tappedTile = thing;
    // The kit's one rule: a panel first; then, with something in hand that does something, a click shorter than a tap
    // is its first press (never a touch: its presses are under the thumb); then someone, a door within reach, steps
    // towards one beyond it, or the floor.
    const did = press(e.pointerType === "touch" ? "touch" : "click", { heldMs: performance.now() - downAt, pointerType: e.pointerType });
    // A tap that pressed one of the room's or Cyberspace's own buttons (the search box among them, which takes the keys)
    // keeps what it did: the browser's own default for the tap's end would take the keys back off the box, and a
    // visitor on a phone couldn't type a search at all (2026-12-04, live: focus, then blur at touchend).
    if (e.pointerType === "touch" && did.does === "panel") keepTapEnd = true;
  });
  // The tap's end, after a press on a button: its default (which takes the keys from whatever just took them) isn't done.
  let keepTapEnd = false;
  renderer.domElement.addEventListener(
    "touchend",
    (e) => {
      if (!keepTapEnd) return;
      keepTapEnd = false;
      e.preventDefault();
    },
    { passive: false },
  );
  window.addEventListener("pointermove", (e) => {
    if (dragging && !renderer.xr.isPresenting) {
      dragLook.drag(e.clientX - lastX, e.clientY - lastY);
      moved += Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY);
      if (moved > 6) faceAtEnd = null;
      lastX = e.clientX;
      lastY = e.clientY;
    }
    if (!gameControls()) ndc.set((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    if (panelDrag) {
      raycaster.setFromCamera(ndc, camera);
      panels?.pointer("move", raycaster);
    }
  });

  const controllers: THREE.Group[] = [];
  let rigSpeed = 0;
  // The bar's key each trigger went down on, and what it did then: one that has come to mean something else by the time
  // the trigger is let go isn't pressed. One that wasn't there yet isn't either, by the kit's own rule (`handAim.up`).
  const barDown: ({ id: string; means: string } | null)[] = [null, null];
  const onBar = (on: MenuOn | null) => barKeyAt(on, controls.view().hotbar);
  for (let i = 0; i < 2; i++) {
    const c = renderer.xr.getController(i);
    // A key of the keyboard is typed as the trigger goes down, and that press is nobody else's.
    c.addEventListener("selectstart", () => {
      rayFrom(c);
      barDown[i] = handAim.down(raycaster, i) ? null : onBar(handAim.pick(raycaster));
    });
    c.addEventListener("selectend", () => handAim.drop(i));
    c.addEventListener("select", () => {
      rayFrom(c);
      if (handAim.up(raycaster, i)) return;
      // The kit's menus first, by the same rule that lights them: a press just beside a button is that button's.
      const on = handAim.pick(raycaster);
      if (on) {
        const began = barDown[i], now = onBar(on);
        if (began && now && began.id === now.id && began.means !== now.means) return;
        handAim.press(on);
        if (on.button) xrInput.pulse(i, 0.5, 30);
        return;
      }
      // The kit's one rule, from this hand: the hand that holds something that does something fires it, on anything
      // but a panel; the other hand chooses, a door only within reach.
      const does = press("trigger", { hand: i });
      if (does.does === "item") xrInput.pulse(i, 0.4, 25);
      else if (does.does !== "floor" && does.does !== "towards-door" && does.does !== "nothing") xrInput.pulse(i, 0.5, 30);
    });
    rig.add(c);
    controllers.push(c);
  }
  // What each hand points at, of the kit's menus and then of the room, with the kit's line, dot and tick. One hand has
  // it, by the kit's rule for two; the pressing one at once.
  const handAim = createHandAim(scene, controllers, {
    crossing,
    console: xrConsole,
    get panels() { return panels ?? undefined; },
    tick: tickBy((hand, strength, ms) => xrInput.pulse(hand, strength, ms)),
    pressed: pressedBy((hand, strength, ms) => xrInput.pulse(hand, strength, ms)),
  });
  keptInSight.push(handAim.group);
  /** What a hand is on of the kit's menus, as the room's own things are told: for what reads `pointed`. */
  const onMenu = ({ of, id }: MenuOn): Clickable => ({ mesh: null, say: "", act: () => {}, ...(of === "card" ? { onCard: id } : of === "menu" ? { onConsole: id } : { onPanel: id }) });
  // Sticks and buttons, for visitors who have them, from any make of controller (the NSWP kit's input
  // layer). They add to pointing and selecting and never replace it: a stick's step is the same step.
  // Nothing in this room is picked up. A Quest's controllers are drawn as the kit's held hands, served by this site
  // itself beside the room as the kit's sounds are (vendored from the kit, scripts/build.mjs): fetched from nowhere else.
  const xrInput: XrInput = createXrInput({
    renderer,
    scene,
    arrivedIntense: arrivedMoving === "headset",
    rig,
    camera,
    controls,
    accent: ACCENT,
    handsAt: "/hands/kit/",
    pace,
    // Walking smoothly reaches as far as walking with the keys does: into a doorway, which is how one is chosen on foot.
    canStand: (x, z) => crossing.allows(x, z) && !travelHeld() && standable(x, z),
    // While a ray rests on the Airlock's card, a stick scrolls it and doesn't walk or turn them.
    sticksTaken: () => travelHeld() || crossing.holding,
    stepFrom: (i) => {
      rayFrom(controllers[i]!);
      if (!handAim.pick(raycaster) && !lit(scanRoom())) stepToFloor();
    },
    onMenu: () => xrConsole.setOpen(!xrConsole.open),
    onJump: () => void jump.jump(),
    // The visitor's own way to their controls, in this room as in any world: the menu button held (NSWP-11).
    onSummon: () => xrConsole.setOpen(true),
  });
  hooks.input = () => xrInput.info();
  // The visitor's panels are theirs: kept in this browser, with any file they hang, and sent nowhere. They are
  // not published, and nobody else in the room sees them.
  panels = createPanels({ scene, camera, accent: ACCENT, textColor: INK, input: xrInput, keep: "bitportal:panels", session: () => renderer.xr.getSession() });
  // Every door, as a list, on a panel in the room (door-list.ts).
  everyDoor = createDoorList({
    accent: `#${ACCENT.toString(16).padStart(6, "0")}`,
    ink: INK,
    rows: (): DoorRow[] =>
      listed.map(({ entry, saved: mine }) => {
        const host = hostParts(entry.world.url);
        return { id: entry.id, title: entry.world.title, host: `${host.prefix}${host.domain}`, summary: entry.world.summary ?? "", topics: entry.world.topics, saved: mine };
      }),
    hang: (texture, aspect, onPress, onClose) => panels!.open({ kind: "custom", title: "Every door", texture, aspect, onPress, onClose }, { id: "every-door", keep: false }),
    ask: (title, value) => panels!.keyboard.ask({ title, value, maxLength: 80 }),
    say: (text) => controls.say(...oneLine(text)),
    onChoose: (id) => {
      const found = listed.find((x) => x.entry.id === id);
      if (found) void visitEntry({ entry: found.entry, how: "chosen" });
    },
  });
  hooks.everyDoor = everyDoor;
  addPanelControls(controls, panels, { presenting: () => renderer.xr.isPresenting, kept: true });
  hooks.panels = panels;
  // The visitor's own computers: a terminal on one, in a panel. Theirs alone, and never offered to a world.
  // Its Sign in does what the menu's own row does (`signInHere`, made further down; pressed only once the room is up).
  /**
   * Refresh, pressed: the page around this one is loaded again, and this one with it (shared/renew.ts). Not by itself, not
   * in a headset, and only where the sign-in surely outlasts it: for anybody else this page alone, as before.
   */
  const renewAround = ({ manual }: { manual: boolean }): Promise<boolean | string> => {
    const signInKept = !(signedInKey || knownSignedIn()) || keptSignIn();
    if (!manual || !inShell() || renderer.xr.isPresenting || !signInKept) return Promise.resolve(true);
    return askAround({
      ask: () => parent.postMessage({ bitportal: "renew" }, location.origin),
      hear: (fn) => {
        const on = (e: MessageEvent): void => {
          const answer = e.source === parent && e.origin === location.origin ? isRenewing(e.data) : null;
          if (answer) fn(answer);
        };
        addEventListener("message", on);
        return () => removeEventListener("message", on);
      },
      going: leavingOnPurpose,
    });
  };
  const computers = addComputers({ prepare: renewAround, controls, panels: () => panels ?? undefined, presenting: () => renderer.xr.isPresenting, relays: () => settings.relays, accent: ACCENT, signIn: () => void signInHere(), guest: () => isGuest(), secure: () => void secureHere(),
    crossHeld: (w) => {
      const { joined, mic } = travelling();
      return leaveHeld({ title: w.card.title, address: w.url }, buildAirlockUrl(new URL("/go/", location.origin).href, { url: w.url }, { immersive: true, joined, mic, ask: true, ...departing() }), {
        card: w.card, address: w.address, ...(new URL(w.url).protocol === "http:" ? { here: w.url } : {}),
      });
    },
  });
  hooks.computers = computers;

  // ------------------------------------------------------- presence
  let refreshRoom = () => {};
  // Whether the visitor is in the room here, and heard: it goes with them through a door.
  let travelling = (): { joined: boolean; mic: boolean } => ({ joined: false, mic: false });
  facts.room = () => travelling();
  // In their own room a visitor is seen as they made themselves, if they have (spec §4.2).
  let myLook = loadLook();
  // What visitors carry is drawn here, as in any world that hasn't turned items off (the owner, 2026-11-20: "Yes
  // turn it on in home and the portal main world too"), and what an item does of its own runs here as in every
  // world: in the kit's locked box, a page of this site served under the kit's own rules (`/item-box/`), which is
  // the one page of BitPortal the room frames.
  const carriedItems = createItems({ relays: settings.relays });
  // Places to arrive (NSWP-01): eight round the spot they arrived on, facing the way they faced, inside the room.
  // If they join and find themselves inside someone, the kit steps them to the first clear one, once, while they are
  // still, and only the one who came later. Made when they join, from where they arrived (`arrivedAt`, below).
  let arrivedAt: { x: number; z: number; yaw: number } | null = null;
  /** They landed as an upright phone does (arrival-turn.ts): in front of the Cyberspace door, turned a little. */
  let phoneLanded = false;
  const stillMoving = (): boolean => {
    if (renderer.xr.isPresenting) {
      const info = xrInput.info();
      return info.aiming.length > 0 || info.narrow > 0.01 || info.slots.some((sl) => Math.hypot(sl.pad.stick[0], sl.pad.stick[1]) > 0.2);
    }
    return dragging || stroll.going || ["KeyW", "KeyS", "KeyA", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].some((k) => keys.has(k));
  };
  /** Half of what the picture takes in from side to side, in degrees. */
  const halfAcross = (): number => THREE.MathUtils.radToDeg(Math.atan(Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.aspect));
  const arrivalPlaces = () => {
    if (!arrivedAt) return [];
    const places = entryPlaces({ position: [arrivedAt.x, 0, arrivedAt.z], yaw: arrivedAt.yaw }, ENTRY_PLACES_ROOMS);
    return phoneLanded ? nearestViewFirst(places, doorEdges(doorway.position, doorway.rotation.y), halfAcross()) : places;
  };
  /** Cyberspace's own places round its arrival, for whoever comes while somebody stands there: never the room's, 600 m off. */
  const cyberPlaces = (at: Cyberspace) => {
    const { x, z, yaw } = cyberAt ?? { ...at.spawn, yaw: 0 };
    return entryPlaces({ position: [x, 0, z], yaw: THREE.MathUtils.radToDeg(yaw) }, ENTRY_PLACES_ROOMS);
  };
  hooks.entryPlaces = () => arrivalPlaces().map((p) => ({ at: [p.position[0], p.position[2]], ok: Math.hypot(p.position[0], p.position[2]) <= RADIUS }));
  /** Cyberspace's own room on this site (the kit's rooms, 8 a lobby): the room named `cyberspace`. */
  const CYBER_ROOM = "cyberspace";
  /**
   * Cyberspace's room is open, as the Room's is: it isn't "Private room", offers no invite row, and someone in it goes
   * through a door still in company, their microphone as it was (the kit's open named room).
   */
  const CYBER_OPEN = { open: true } as const;
  /** The visitor's "Arrive unseen", kept where the kit keeps it (`nswp:unseen`): read here, where the menu's code isn't. */
  const arrivesUnseenHere = (): boolean => {
    try {
      return localStorage.getItem("nswp:unseen") === "1";
    } catch {
      return false;
    }
  };
  const presence = createPresence({ scene, camera, rig, renderer, controllers, arrival: () => (cyber ? { places: cyberPlaces(cyber), canStand: (x: number, z: number) => !!cyber?.canStand(x, z), moving: stillMoving } : arrivedAt ? { places: arrivalPlaces(), canStand: (x: number, z: number) => Math.hypot(x, z) <= RADIUS, moving: stillMoving } : null), items: carriedItems, itemsRule: () => "allowed", itemLists: operatorItemLists, itemScripts: { url: "/item-box/" }, sounds, theme: () => ({ accent: controls.theme.accent, motion: controls.theme.motion }), labelColor: INK, look: () => (myLook ? inlineLook(myLook) : undefined), identity: () => roomIdentity, onChange: () => refreshRoom() });
  // Cyberspace's own address is on the way there until it stands, or didn't come. A join with no name is for its room then.
  let towardsCyber = startsInCyberspace;
  const leftBehind = givenUp(() => location.hash);
  oneRoom(presence, () => (cyber || towardsCyber ? { name: CYBER_ROOM, options: CYBER_OPEN } : null), leftBehind.is);
  const inCyberRoom = (): boolean => (presence.joining || !!presence.session) && presence.roomName === CYBER_ROOM;
  // A room of their own holds in both places here: neither puts them in its open room over it.
  const ownRoom = (): boolean => isOwnRoom({ going: presence.joining ? presence.roomName : undefined, open: CYBER_ROOM, joined: !!presence.session, private: presence.roomPrivate, hash: location.hash });
  const inOwnRoom = (): boolean => !!presence.session && presence.roomPrivate;
  const STILL_PRIVATE = "You're still in your private room. Only people with its link are here.";
  // Nobody is put in the room before they can see it: the kit's join on arrival, below, waits for the first picture.
  const firstPicture = joinOnceSeen(presence);
  state.firstPicture = firstPicture.info;
  // What is in their hand, as the room says it upward: only once there is a presence to ask.
  facts.holding = () => presence.holding || "";
  // Legacy water only. A disconnect never confirms glass passage. The old water responds within
  // 1.5 m of its window (the kit's presence `onGone`, as its own worlds do). Never for someone blocked or not drawn.
  if (!wormhole) presence.onGone((_who, at) => {
    if (!at) return;
    for (const d of doors) {
      const w = d.water;
      w.geometry.computeBoundingBox();
      const box = w.geometry.boundingBox!;
      const local = w.worldToLocal(at.clone());
      const nearest = w.localToWorld(new THREE.Vector3(THREE.MathUtils.clamp(local.x, box.min.x, box.max.x), THREE.MathUtils.clamp(local.y, box.min.y, box.max.y), 0));
      if (nearest.distanceTo(at) <= 1.5) ripplePortal(w, at);
    }
  });
  // Their own body isn't drawn in the room: they see it in "Your look" (the kit's editor, below), and only there (the
  // Docent's phase 3: "The visitor never sees their own body in the world"). It was a figure standing here, the mirror.

  // ------------------------------------------------ who they are, and how they look
  // A world's menu brings its visitor here to change their look, and the door back is kept for the tab by the
  // Airlock (who.ts). It is offered while it lasts, however they came to be standing here.
  const whoDoor = readWhoDoor(tabStore(), Date.now());
  const goBack = async () => {
    const req = whoDoor ? parseAirlockFragment(whoDoor.hash) : null;
    if (travelHeld() || !whoDoor || !req) return;
    leaving = true;
    const id = ++departure;
    state.leaving = "back";
    everyDoor?.close();
    sounds.play("cross");
    const where = whoDoor.host || "the world you came from";
    const dest = { ...(req.naddr ? { naddr: req.naddr.raw } : {}), ...(req.url ? { url: req.url } : {}), ...(req.entryPoint ? { entryPoint: req.entryPoint } : {}) };
    // They go back as they are now: what they set here goes with them, and the room they were in there is theirs to rejoin.
    const airlock = (immersive: boolean, going: ReturnType<typeof departing>): string =>
      buildAirlockUrl(new URL("/go/", location.origin).href, dest, { immersive, ...(req.joined ? { joined: true, ...(req.mic ? { mic: true } : {}) } : {}), ...(req.blocked ? { blocked: req.blocked } : {}), ...going });
    // From a headset, the way a door in the room goes: the check and its card in the chamber, and VR is kept (the
    // orchestrator, 2026-12-25). Going back ends the offer of the way back, as the Airlock's page ends it.
    if (renderer.xr.isPresenting) {
      menuAway();
      crossing.coverNow();
      presence.setTransit(true);
      try {
        await crossing.leave({ title: where, address: req.url ?? where });
        if (id !== departure) return;
        await crossHeld(airlock(true, departing()), id, { ...(req.entryPoint ? { entry: req.entryPoint } : {}), gone: () => forgetWhoDoor(tabStore()) });
      } catch {
        if (id !== departure) return;
        stayed();
        say("That door couldn’t open. Try again.");
      }
      return;
    }
    // The crossing's room comes up, as it does through any door, and the Airlock is next: it checks the door.
    await crossing.leave({ title: where, address: where });
    document.body.classList.add("leaving");
    // They left a headset session to come here: the world offers the way back into one.
    location.assign(airlock(!!req.immersive, departing()));
  };
  // Signing in is done here, as in every world: the sign-in address's own window opens at their press, and the
  // room is then read again as whoever they now are, with them put back where they stood. (It used to be a place
  // of its own, gone to by the crossing's room. The owner: "i want every world to function the same for login".)
  // What they have set, and the room they were in, go on with them across that reading-again.
  // Shown inside the page that keeps the screen, BitLogin's own panel is drawn over the room in place of its window
  // (src/shell/panel.ts; the owner: "Keep all of it in app and not in a separate window"). The room asks for it in
  // the kit's words, as a world does, and learns who is signed in from the signer, as it always did.
  const panelHere = (): boolean => {
    try {
      return clientSignsInAt() === new URL(signInAddress()).origin;
    } catch {
      return false;
    }
  };
  usePanel({
    offered: panelHere,
    ask: (mode) =>
      new Promise((done) => {
        let up = false;
        const finish = (said: { up: boolean; allowed: boolean }): void => {
          clearTimeout(quiet);
          stop();
          done(said);
        };
        const stop = onClientSignIn((open, failed, allowed) => {
          if (open) return void (up = true);
          finish({ up: up && !failed, allowed });
        });
        // A page above that says nothing at all (it took the press for no press): given up on, like a window that didn't open.
        const quiet = setTimeout(() => !up && finish({ up: false, allowed: false }), 8000);
        // "secure" is BitLogin's mode for "Secure this account"; the kit's `ClientPanelMode` doesn't name it yet,
        // and its call passes the mode on as it is.
        if (!askClientForSignIn(mode as ClientPanelMode)) finish({ up: false, allowed: false });
      }),
  });
  /**
   * In a headset, nothing of BitLogin's can be seen: the press takes them out of VR for a moment, in the same press
   * (the kit's `outOfVr`, as the phone rows do), and "Back into VR" is offered once BitLogin's screen has gone.
   * `run` starts what is asked and says when it is over; the screen it shows is up at once (`shown`) unless said.
   *
   * The kit runs `run` when it's ready, not always at once: in a headset it first says why they're leaving VR and
   * holds a moment (its VR_ASIDE_HOLD), then runs it. So what is answered settles once `run` has started and its
   * `done` has settled. A second press while one is already on its way is the kit's to ignore: `run` never starts
   * for it, and its answer never settles (the first press carries on as it was).
   */
  const asideFor = <T,>(why: VrAsideWhy, run: () => { shown: boolean; done: Promise<T> }): Promise<T> =>
    new Promise<T>((answer, refuse) => {
      outOfVr(
        controls,
        () => {
          const started = run();
          started.done.then(answer, refuse);
          return { shown: started.shown, gone: started.done.then(() => undefined, () => undefined) };
        },
        why,
      );
    });
  /** One button for what BitLogin has to be opened for (one-button.ts), on the tab they pressed in. */
  const oneButton = createOneButton({ controls, me: () => (goesAsGuest() ? null : signedInKey), show: (tab) => controls.signal(`show:${tab}`) });
  /** Whether a press for BitLogin's screen takes them out of VR: then its button says so. */
  const leavesVr = (): boolean => renderer.xr.isPresenting && !windowsInVr();
  /** How often they have closed the menu or gone to another of its tabs. */
  let menuMoves = 0;
  controls.onSignal((name) => void ((name === "menuClose" || name === "menuTab") && menuMoves++));
  /** One yes more: the bag, following and private messages (src/shared/one-more-yes.ts). */
  const headset = {
    windows: windowsInVr,
    place: () => {
      const at = menuMoves;
      return () => menuMoves === at;
    },
    offer: (tab: string, act: () => Promise<boolean>, held = false, show = true): void =>
      oneButton(tab, {
        label: () => (leavesVr() ? "Step out and allow" : held ? "Open BitLogin" : "Allow"),
        short: held ? "Open" : "Allow",
        act: () =>
          new Promise<boolean>((done, no) => {
            // Another way out of VR already on its way takes the press, and this never begins: the button can be pressed again.
            const late = setTimeout(() => done(false), 6000);
            asideFor("allow", () => (clearTimeout(late), { shown: true, done: act() })).then(done, no);
          }),
      }, show),
  };
  /** The panel, once it has gone: for a page of their own (account, files, purchases) shown out of VR. */
  const panelGone = (): Promise<void> =>
    new Promise((done) => {
      const stop = onClientSignIn((open) => {
        if (open) return;
        stop();
        done();
      });
    });
  /** A page of their own, BitLogin's panel over the room: out of VR first in a headset, as the kit's identity rows do. */
  const ownPageHere = (mode: OwnPage, why: VrAsideWhy): void => {
    if (stillOpen()) return;
    if (renderer.xr.isPresenting && windowsInVr()) {
      // From the press itself. `noopener`: their page knows it wasn't opened to sign in here, and what comes back is
      // null whether it opened or not, so nothing is read of it.
      window.open(ownPageAt(signInAddress(), mode), "_blank", "noopener");
      controls.say(OWN_PAGE_WINDOWS[mode].says);
      return;
    }
    const show = (): boolean => askClientForSignIn(mode);
    if (!renderer.xr.isPresenting) {
      if (!show()) controls.say(`${signInHost()} couldn't be shown here just now.`);
      return;
    }
    void asideFor(why, () => {
      const shown = show();
      if (!shown) controls.say(`${signInHost()} couldn't be shown here just now.`);
      return { shown, done: shown ? panelGone() : Promise.resolve() };
    });
  };
  /**
   * BitLogin's careful asks (a note to the person, a tip), on its own page: in a headset, out of VR first, so its
   * panel (or its window, where there is no panel) can be seen. The panel, not a window: BitLogin shows its page only
   * once its signer has answered, after the press, and a browser would block a window opened then.
   */
  const carefulHere = <T,>(why: VrAsideWhy, ask: () => Promise<T>): Promise<T> =>
    renderer.xr.isPresenting ? asideFor(why, () => ({ shown: true, done: ask() })) : ask();
  /** Their own tip or note is still open at BitLogin: said, and nothing else is asked there until it is done. */
  const stillOpen = (): boolean => {
    const words = stillOpenWords();
    if (words) controls.say(words);
    return !!words;
  };
  /**
   * True once they are signed in. Closed without a yes, nothing is said: they know, and the row stands as before. Where
   * no window came at all, a button opens it (`signInHeldBack`).
   */
  const signInHere = async (): Promise<boolean> => {
    if (stillOpen()) return false;
    const here = panelHere();
    let signedIn: boolean;
    // In a headset, under the page that keeps the screen: BitLogin's panel over the room, out of VR in this press, as
    // every world's sign-in is (the Forge's, 2026-12-16), and "Back into VR" once it has gone. Never a window: in
    // BitBrowser a window is a page of its own beside the world, and a sign-in it holds isn't the panel's (the owner,
    // 2026-12-16: "it makes the bit log in panel come back up again as if i was never logged in").
    if (renderer.xr.isPresenting && here) signedIn = await asideFor("sign-in", () => ({ shown: true, done: signIn() }));
    // In a headset with no page above to draw the panel (the room opened as a page of its own): BitLogin's window.
    else if (renderer.xr.isPresenting) signedIn = await asideFor("sign-in", () => signInWindow("ask") ?? { shown: false, done: Promise.resolve(false) });
    else signedIn = await signIn();
    if (signedIn) {
      await chooseAgain("after a press of theirs");
      return !!signedInKey;
    }
    // A panel that never came up is said by the menu itself, with what to do next.
    if (!here && signInHeldBack()) {
      controls.say("Your browser held BitLogin's window back.");
      oneButton("you", { label: "Open BitLogin", short: "Open", act: async () => (await signInHere()) || !signInHeldBack() });
    }
    return false;
  };
  // "Sign In using Phone", in a headset, for nobody signed in or a guest: BitLogin's own /headset/ page, where its
  // code, QR and the number to match are shown, never on this site. Once someone is signed in, the room is read again.
  // In a headset, out of VR for a moment in the same press (the kit's `outOfVr`, its "phone" words), then "Back into VR".
  // The kit runs the opening when it's ready, not always at once (in a browser that doesn't show windows in VR it says
  // why first and holds a moment), so all that follows the page's opening is done in it, never after `outOfVr` returns.
  const phoneSignInHere = (create = false): void => {
    if (stillOpen()) return;
    if (!(create ? canCreateFromPhone() : canSignInFromPhone())) {
      return void controls.say(create ? `${signInHost()} can't make an account from a phone just now.` : `${signInHost()} can't sign you in from a phone just now.`);
    }
    outOfVr(
      controls,
      () => {
        const said = create ? createFromPhone() : signInFromPhone();
        if (!said) {
          controls.say(create ? `${signInHost()} can't make an account from a phone just now.` : `${signInHost()} can't sign you in from a phone just now.`);
          return { shown: false, gone: Promise.resolve() };
        }
        void said.done.then((signedIn) => {
          if (signedIn) return void chooseAgain("after a press of theirs");
          // The phone signed this device in as a site, without BitPortal's own set: one more Allow, here, gives the rest.
          // The room is read again first, so the guest it was is gone from You (an account now, made or signed in), and
          // says so once it is back.
          if (needsAllow()) {
            try {
              sessionStorage.setItem(PHONE_SAID, create ? "made" : "signed");
            } catch {
              /* said generally once it is back */
            }
            return void chooseAgain("after a press of theirs").then(() => askAllowAfterPhone(create ? "made" : "signed"));
          }
          if (create) controls.say("No account was made from a phone", `The page at ${signInHost()} was closed first. Press Create an account using Phone to try again.`);
          else controls.say("Nobody was signed in from a phone", `The page at ${signInHost()} was closed first. Press Sign In using Phone to try again.`);
        });
        return { shown: said.opened, gone: said.done.then(() => {}) };
      },
      "phone",
    );
  };
  // "Secure this account", for the guest: BitLogin's panel, over the room. Drawn by the page that keeps the screen
  // where one does, else by the room itself at BitPortal's own address (own-panel.ts); never a window, which can't
  // see the guest. Once secured, the room is read again: they are an account now, by the same key.
  const secureHere = async (): Promise<boolean> => {
    if (stillOpen()) return false;
    // Never a window, even in a headset: a window can't see the guest (BitLogin G6). Out of VR, the panel instead.
    const secure = () => secureAccount({ offered: ownPanelOffered, show: (mode) => showOwnPanel(mode) });
    const said = renderer.xr.isPresenting ? await asideFor("secure", () => ({ shown: true, done: secure() })) : await secure();
    if (said === "secured") {
      await chooseAgain("after a press of theirs");
      return !!signedInKey;
    }
    if (said === "no-panel") controls.say(SECURE_ELSEWHERE);
    return false;
  };
  /**
   * "Already have a BitLogin account?" in a headset (the orchestrator, 2026-12-10: "never hide the line"). Where the
   * browser shows a page's windows in VR (`nswp.can("windows")`, BitBrowser; the kit's `windowsShownInVr`, kit 1461),
   * BitLogin's window, as Sign in opens it, with the line in it, and VR kept. Elsewhere their phone: the pairing that
   * exists, whose phone half is at bitlogin.network, where their account is, so they stay in the room.
   */
  const bringHere = (): void => {
    if (windowsInVr()) return void signInHere();
    if (canSignInFromPhone()) return phoneSignInHere();
    controls.say(`${signInHost()} can't bring your BitLogin account from a phone just now`, 'At a screen, press Sign in and then "Already have a BitLogin account?".');
  };
  const bringOffered = (): boolean => {
    try {
      return new URL(signInAddress()).origin !== "https://bitlogin.network";
    } catch {
      return false;
    }
  };
  /** The menu on You, where Sign in is first: on the page, and in a headset, where the page's own can't be seen. */
  const openYou = (): void => {
    hud.setOpen(true, "you");
    // The kit's word for its headset menu: open, on this tab (its console's `show:`).
    if (renderer.xr.isPresenting) controls.signal("show:you");
  };
  /**
   * They pressed Sign in on this site's own page to come here, so BitLogin's panel comes up with no second press. The
   * menu on You, with Sign in first, is what they get where it can't: where BitLogin opens in a window, which a browser
   * allows only at a press on this page, or in a headset; and where they closed it without signing in.
   */
  const signInOnArrival = async (): Promise<void> => {
    // Outside the page that keeps the screen (BitBrowser, a plain tab) no panel can come: one large button, at once.
    if (inShell() && !renderer.xr.isPresenting) {
      controls.say(`Opening ${signInHost()}…`);
      // That page says a moment after this one does whether it can show the panel.
      for (const end = Date.now() + 4000; !panelHere() && Date.now() < end; ) await new Promise((done) => setTimeout(done, 100));
      if (panelHere() && (await signIn())) return void chooseAgain("after a press of theirs");
    } else if (!inShell() && !renderer.xr.isPresenting) {
      // The notice a first visit gets is read and put away first.
      while (document.querySelector("dialog.notice[open]")) await new Promise((done) => setTimeout(done, 100));
      if (renderer.xr.isPresenting) return openYou();
      const putAway = signInCard({ host: signInHost(), signIn: () => void signInHere(), notNow: () => controls.say("Sign in is in the menu, under You.") });
      // In VR before they answered it (BitBrowser can start a session by itself): the menu there, in its place.
      renderer.xr.addEventListener("sessionstart", () => void (putAway() && setTimeout(openYou, 0)));
      return;
    }
    openYou();
  };
  const signOutHere = async (): Promise<void> => {
    if (tipOpen()) keepTipLine(controls);
    await signOut();
    await chooseAgain("signed out");
  };
  facts.signOut = () => void signOutHere();
  const beSomeoneElse = async (): Promise<void> => {
    if (stillOpen()) return;
    const here = panelHere();
    const changed = renderer.xr.isPresenting ? await asideFor("sign-in", () => signInWindow("switch") ?? { shown: false, done: Promise.resolve(false) }) : await switchAccount();
    if (changed) return void chooseAgain("after a press of theirs");
    // Closed without choosing: they are who they were, and nothing is said.
    if ((renderer.xr.isPresenting || !here) && signInHeldBack()) {
      controls.say("Your browser held BitLogin's window back.");
      oneButton("you", { label: "Open BitLogin", short: "Open", act: async () => (await beSomeoneElse(), !signInHeldBack()) });
    }
  };
  const you: You = addYou({
    controls,
    openMenu: (section) => hud.setOpen(true, section),
    door: whoDoor,
    goBack: () => void goBack(),
    signIn: () => void signInHere(),
    signOut: () => void signOutHere(),
    another: () => void beSomeoneElse(),
    // By BitLogin's panel, or in a headset by a window over the room (own-page.ts).
    canAccount: () => panelHere() || (renderer.xr.isPresenting && windowsInVr()),
    account: () => ownPageHere("account", "wallet"),
    files: () => ownPageHere("files", "files"),
    wallet: () => ownPageHere("wallet", "wallet"),
    library: () => ownPageHere("library", "wallet"),
    signedInAs: () => signedInAs,
    guest: () => (isGuest() && !goesAsGuest() ? guestKey : null),
    whoKnown: () => whoKnown,
    waiting: waitWords,
    secure: () => void secureHere(),
    presenting: () => renderer.xr.isPresenting,
    phoneSignIn: () => void phoneSignInHere(),
    canPhone: canSignInFromPhone,
    bring: bringHere,
    bringOffered,
    phoneCreate: () => void phoneSignInHere(true),
    canCreate: canCreateFromPhone,
    needsAllow,
    allowWanted: () => knownByWorldOnly,
    // Their own profile, as this browser read it from their signed kind 0: the card a world shows them, here too.
    // A guest's is the kit's name for it, the same in every world.
    card: () => {
      if (isGuest() && guestKey && !goesAsGuest()) return { title: guestName(guestKey), tag: "Guest", proven: false, sub: shortNpub(guestKey), copy: encodeNpub(guestKey), text: "", picture: "", color: "", now: [] };
      if (!signedInKey || goesAsGuest()) return null;
      const mine = profileOf(signedInKey);
      return { title: signedInAs || shortNpub(signedInKey), tag: "Signed in", proven: true, sub: shortNpub(signedInKey), copy: encodeNpub(signedInKey), text: mine?.about ?? "", picture: mine?.picture ?? "", color: "", now: [] };
    },
  });
  // The VR way's tabs ("BitLogin asks", Wallet, Files) and its rows under You. The room's own "Create an account
  // using Phone" stays: it reads the room again once the account is made, and says what BitPortal still asks.
  addVrWayControls(controls, { presenting: () => renderer.xr.isPresenting });
  controls.remove("create-from-phone");
  hooks.you = you;
  state.whoDoor = whoDoor?.host ?? null;
  // Brought here by the Airlock from a world where they were in the room: it says so once, on this site only.
  // The people they have blocked everywhere are blocked here too: this room is their own client's.
  let arrived: { joined?: boolean; mic?: boolean; blocked?: string[] } = { blocked: loadBlockedEverywhere().map((b) => b.key) };
  try {
    const note = sessionStorage.getItem(ARRIVED_JOINED);
    sessionStorage.removeItem(ARRIVED_JOINED);
    // The shell's record of the room they left is this arrival's, and is said once (src/shared/room-record.ts).
    if (note) forgetRoomRecord();
    if (note) arrived = { ...arrived, joined: true, mic: note === "mic" };
  } catch {
    /* storage unavailable: they are asked, as before */
  }
  // Someone they blocked in a world, reported on the way home, is waiting for their answer.
  const waiting = loadPendingBlocks().length;
  if (waiting) setTimeout(() => controls.say(`You blocked ${waiting === 1 ? "1 person" : `${waiting} people`} in a world`, "To block them everywhere you go, say so in Settings on the lobby page, or at your next door."), 3000);
  // Following someone from their card in this room (NSWP-14): their own follow list, changed by their own signer.
  // What ratings are counted from follows at once.
  const follows = homeFollows({ me: () => (goesAsGuest() ? null : signedInKey), relays: settings.relays, signerFor: quietSigner, say: (text) => controls.say(...oneLine(text)), presenting: () => renderer.xr.isPresenting, headset });
  follows.people.onChange(() => {
    const now = follows.people.follows();
    if (!now || !signedInKey) return;
    keepFollows(signedInKey, now);
    void retally();
  });
  // Their private messages (NSWP-14), sealed and opened by their own signer, and asked for on first use.
  const messages = homeMessages({
    me: () => (goesAsGuest() ? null : signedInKey),
    relays: settings.relays,
    vaultFor: quietVault,
    known: (pubkey) => !!follows.people.follows()?.includes(pubkey),
    say: (text) => controls.say(...oneLine(text)),
    presenting: () => renderer.xr.isPresenting,
    headset,
  });
  // Agents (agents-home.ts): the sessions on their computers, in this room's menu, so in a headset too: the kit's
  // console draws the tab, and a session's conversation is its letters view. The tab alone is there as the room starts;
  // the rest comes when it is opened, or once the room stands (agents-later.ts).
  const captureAgentView = () => captureView(renderer.xr.isPresenting ? renderer.xr.getCamera() : camera,
      location.pathname === "/walk/cyberspace/" ? "Cyberspace" : "Room", renderer.xr.isPresenting,
      aimable().filter(mesh => byMesh.get(mesh)?.door?.view === mesh), hit => {
        if (!hit.uv) return;
        const x = (hit.uv.x - 0.5) * DOOR_W;
        const y = hit.uv.y * DOOR_H - (DOOR_H - DOOR_W / 2);
        if (y > 0 && Math.hypot(x, y) > DOOR_W / 2) return;
        return byMesh.get(hit.object)?.door?.entry.id;
      });
  // Under the shell at a desk, the shell's menu has Agents over every world: this room's then shows it in a headset.
  const quietAgents = () => inShell() && !renderer.xr.isPresenting;
  const agentsHere = laterAgents({
    controls,
    captureView: captureAgentView,
    // BitPortal's own client's account, as on every page (agents-home.ts, `agentsMe`): the key Agents seals with.
    me: () => agentsMe(goesAsGuest()),
    signIn: () => signInHere(),
    relays: () => settings.relays,
    presenting: () => renderer.xr.isPresenting,
    ask: (title, value, draftLimit) => menuAsk.ask({ title, value, maxLength: draftLimit ?? 300, multiline: !!draftLimit }),
    xrAgentsVisible: () => renderer.xr.isPresenting && xrConsole.open && xrConsole.section === "agents",
    quiet: quietAgents,
    counts: { ended: tellMessage, answeredIn: tellAnswerTime, used: () => tellUsed(renderer.xr.isPresenting ? "vr" : "menu") },
  });
  attachAgents = agentsHere.tab.mount;
  if (hud.own) attachAgents(hud.own);
  setInterval(() => {
    if (!document.hidden && (renderer.xr.isPresenting ? xrConsole.section === "agents" : !inShell() && hud.own?.tab === "agents"))
      agentsHere.looking();
  }, 1000);
  controls.onSignal((name) => { if (name === "menuTab" && !quietAgents() && hud.own?.tab === "agents") void agentsHere.want(); });
  // Said on the page too, for the menu above it (shell/main.ts, `standing`).
  void firstPicture.seen.then(() => { document.body.dataset.inSight = ""; agentsHere.quietly(); });
  // It came after all, by "Try again" in a headset: its panel is asked for again.
  agentsHere.ready(() => { failedAgents = false; });
  renderer.xr.addEventListener("sessionstart", () => agentsHere.again());
  renderer.xr.addEventListener("sessionend", () => { xrAgents?.hide(); agentsHere.again(); });
  // Their bag (NSWP-17): looked through and changed here, at home, and the one thing they hold is taken from it.
  // Whose bag: who is signed in, or, where nobody is, this browser's guest account (BitLogin's), whose bag is its own.
  const bagKey = (): string | null => (signedInKey ? (goesAsGuest() ? null : signedInKey) : guestKey);
  const carried = homeBag({ me: bagKey, guest: () => !signedInKey && !!guestKey, relays: settings.relays, signerFor: quietSigner, guestSignerFor: quietGuestSigner, say: (text) => controls.say(...oneLine(text)), presenting: () => renderer.xr.isPresenting, headset });
  // Until it is known who they are, the Bag says it is looking, and not that no bag is kept: a guest's key is on
  // its way from BitLogin, and the kit's words for a visit with no key are for a visit that has none.
  const bagControls = Object.create(controls, {
    addSection: { value: (sec: Parameters<typeof controls.addSection>[0]) => controls.addSection(sec.id === "bag" && typeof sec.note === "function" ? { ...sec, note: ((said: () => string) => () => (whoKnown ? said() : "Looking for your bag."))(sec.note) } : sec) },
  }) as typeof controls;
  const baggingTab = addBagControls(bagControls, {
    bag: carried.bag,
    // A bag shows the things in it, each drawn from its own model (NSWP-17), and what is held is drawn from the
    // same one: fetched from wherever its maker keeps it, and checked against the hash its description gives.
    items: carriedItems,
    place: () => "your home",
    me: bagKey,
    rule: () => "allowed",
    holding: () => presence.holding,
    hold: async (item, tints) => {
      const done = await presence.setHolding(item, tints);
      state.holding = presence.holding || null;
      return done;
    },
    tinted: (item, tints) => void (presence.holding === item && presence.setTints(tints)),
    // Hats are worn here (protocol/17-items.md, "Worn things"): a thing that fits the head goes on by its one press.
    wearing: () => presence.wearing,
    wear: (item, tints) => presence.setWearing(item, tints),
    allowed: carried.allowed,
    ask: carried.ask,
    // What the bag offers to take, less what this copy refuses.
    offered: () => STARTER_ITEMS.filter((item) => itemAllowed(operatorItemLists(), item)),
    itemLists: operatorItemLists,
    keyboard: () => panels?.keyboard ?? null,
    presenting: () => renderer.xr.isPresenting,
  });
  // ------------------------------------------------ "Your look" (the Docent's phase 3, slice 8)
  // The kit's editor, with BitPortal's own store: the look stays on this device (NSWP-05) and goes to a world only
  // through the Airlock or the shell. Until they keep one, it shows what a new seed gives, and keeps nothing.
  let lookSeed = myLook?.seed ?? newSeed();
  let lookBeside: LookBeside | null = null;
  const lookEditor = addLookEditor(controls, {
    look: () => lookOf(myLook ?? { seed: lookSeed, choices: {} }),
    save: (look) => {
      myLook = keptOf(look, lookSeed);
      storeLook(myLook);
      state.look = myLook;
    },
    size: () => presence.sizeRead,
    pictures: () => {
      const mine = signedInKey && !goesAsGuest() ? profileOf(signedInKey) : null;
      return mine?.picture ? { picture: mine.picture } : {};
    },
    // Their hats, then ours offered to everyone (src/shared/hats.ts), less what this copy refuses: one press wears one.
    hats: () => ({
      list: baggingTab.hats(),
      offered: baggingTab.hatsOffered(OUR_HATS.filter((item) => itemAllowed(operatorItemLists(), item))),
      wearing: presence.wearing,
      wear: (item: string) => baggingTab.wear(item),
      model: () => presence.selfDocent()?.hat?.() ?? null,
    }),
  });
  scene.add(lookEditor.beside.group);
  lookBeside = lookEditor.beside;
  // Going plain is theirs to choose: nothing kept, a different figure every visit.
  controls.add({
    id: "your-look-forget",
    section: "your-look",
    icon: "exit",
    tone: "warn",
    hidden: () => !myLook,
    label: "Stop wearing a look",
    short: "Go plain",
    act: () => {
      forgetLook();
      myLook = null;
      lookSeed = newSeed();
      state.look = null;
      lookEditor.refresh();
      controls.say("You go plain now: a different figure on every visit.");
    },
  });
  hooks.lookEditor = () => ({ kept: myLook, wearing: presence.wearing, preview: lookEditor.preview.info(), beside: lookEditor.beside.info() });

  // What someone has done in the worlds this copy knows, on their card (NSWP-15, NSWP-16): asked of relays when
  // the visitor opens the card, and shown only where it is marked with that world's own address.
  const about = homePersonLines({
    relays: settings.relays,
    worlds: () => [...new Map([...catalog.entries, ...doors.map((d) => d.entry)].map((e) => [e.id, { id: e.id, title: e.world.title, url: e.world.url }])).values()],
  });
  about.onChange(() => refreshRoom());
  let followingTab: ReturnType<typeof addRoomControls>["following"];
  let messagingTab: ReturnType<typeof addRoomControls>["messaging"];
  let rejoinAsSignedIn: ReturnType<typeof addRoomControls>["rejoinAsSignedIn"];
  // On the way from a room of their own to everyone (the row below).
  let toEveryone = false;
  // The way back to everybody from a room of their own: added with the kit's own rows, it comes after Leave, the
  // microphone and Chat, which the kit puts first, and is in sight on a phone without scrolling. Never on the bar, where it
  // would move the keys. The room goes from the address and this tab, so Join, a walk and a refresh mean the open room from
  // here on.
  const everyoneRow: Parameters<Controls["add"]>[number] = {
    id: "room-everyone",
    section: "room",
    icon: "people",
    label: "Join everyone here",
    hidden: () => !ownRoom(),
    faint: () => toEveryone,
    act: async () => {
      const own = roomInLink(location.hash) ?? (presence.session && presence.roomPrivate ? presence.roomName : null);
      if (toEveryone || !own) return;
      toEveryone = true;
      const wasOn = presence.micOn;
      leftBehind.give(own);
      history.replaceState(history.state, "", `${location.pathname}${location.search}${withoutRoom(location.hash)}`);
      keepRoomInLink(location.hash);
      try {
        // What was said among friends isn't carried to everyone by itself.
        if (wasOn) await presence.setMicrophone(null);
        await presence.join(null);
        controls.say(...oneLine(`You're with everyone here now: others can see you.${wasOn ? " Your microphone is off." : ""}`));
      } catch (e) {
        controls.say(...oneLine(`Couldn't join: ${e instanceof Error ? e.message : String(e)}`));
      } finally {
        toEveryone = false;
        refreshRoom();
      }
    },
  };
  const addRows = controls.add;
  controls.add = (...rows) => addRows(...rows.flatMap((row) => [placeFromStart(row, { waits: () => showsChat() && !presence.session && (toEveryone || roomInLink(location.hash) !== null), say: () => controls.say(toEveryone ? "Still joining the room." : "Join the room first.") }), ...(row.id === "room-join" ? [everyoneRow] : [])]));
  ({ refresh: refreshRoom, travelling, following: followingTab, messaging: messagingTab, rejoinAsSignedIn } = addRoomControls(controls, presence, { onState: (s) => {
      state.room = s;
      keepRoomInLink(location.hash);
      void nameInRoom();
    }, arrived, panels, sounds, sharedMusic: INSTANCE.sharedMusic !== false, notes: homeNotes, tip: (o) => carefulHere("wallet", () => tipPerson(o)), tipsWorld: false, noteRelays: settings.relays, follows, messages, about, presenting: () => renderer.xr.isPresenting }));
  controls.add = addRows;
  seenAsGuest = () => presence.session?.self.guest === true;
  rejoinNamed = async () => {
    // Busy (a room being joined, just then) is asked a few times more; the room says itself who it sees now.
    for (let i = 0; i < 5; i++) {
      if (!presence.session?.self.guest) return false;
      if (await rejoinAsSignedIn()) return true;
      await new Promise((r) => setTimeout(r, 2000));
    }
    return false;
  };
  startBag = (guest) => void startGuestBag({ bag: carried.bag, guest, items: STARTER_ITEMS.filter((item) => itemAllowed(operatorItemLists(), item)), say: (text) => controls.say(...oneLine(text)) }).then(() => baggingTab.refresh());
  refreshFollowing = () => {
    followingTab.refresh();
    messagingTab.refresh();
    baggingTab.refresh();
    agentsHere.tab.refresh();
  };
  showMaker = (pubkey) => {
    followingTab.choose(pubkey);
    hud.setOpen(true, "following");
  };
  refreshFollowing();

  // -------------------------------------------------------- walking
  const keys = new Set<string>();
  window.addEventListener("keydown", (e) => {
    if (!(e.target instanceof HTMLButtonElement)) keys.add(e.code);
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));
  window.addEventListener("blur", () => keys.clear());
  const stepVec = new THREE.Vector3();
  const walk = (dt: number) => {
    const forward = (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0) - (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0);
    const strafe = (keys.has("KeyD") ? 1 : 0) - (keys.has("KeyA") ? 1 : 0);
    // The left and right arrows turn (the owner's ask of 2026-11-20); A and D still step to the side.
    const turn = (keys.has("ArrowLeft") ? 1 : 0) - (keys.has("ArrowRight") ? 1 : 0);
    if (travelHeld()) return;
    if (turn) {
      stroll.stop(); // a walk a tap began turns them its own way
      rig.rotation.y += turn * KEY_TURN * dt;
    }
    if (!forward && !strafe) return;
    stroll.stop(); // the keys take over from a walk a tap began
    // The kit's own walking pace, and Shift runs, moving the casual way as it does the intense way.
    const pace = WALK_SPEED * (keys.has("ShiftLeft") || keys.has("ShiftRight") ? RUN : 1);
    stepVec.set(strafe, 0, -forward).normalize().multiplyScalar(pace * dt).applyAxisAngle(THREE.Object3D.DEFAULT_UP, rig.rotation.y);
    rig.position.x += stepVec.x;
    rig.position.z += stepVec.z;
    if (cyber) {
      // In Cyberspace the corridors are the floor: a step out of them isn't taken.
      if (!cyber.canStand(rig.position.x, rig.position.z)) {
        rig.position.x -= stepVec.x;
        rig.position.z -= stepVec.z;
        if (stepVec.lengthSq() > 0) sounds.bump();
      }
      return;
    }
    const limit = RADIUS + 1.5;
    const dist = Math.hypot(rig.position.x, rig.position.z);
    if (dist > limit) {
      // Over the floor only: how high they are is the jump's.
      rig.position.x *= limit / dist;
      rig.position.z *= limit / dist;
      sounds.bump();
    }
  };

  const signAt = new THREE.Vector3();
  const eyeAt = new THREE.Vector3();

  // ------------------------------------------------------------- VR
  // Back from a world (the Airlock says so in the address, and it is taken off at once). Someone who left a
  // headset session to come home is offered the way back into one, first and alone.
  const back = location.hash.replace(/^#/, "").split("&");
  // Brought here from a world to change their look: they step out of the crossing's room too.
  const cameForLook = back.includes("look");
  // Or to sign in: the menu comes up on who they are, where the one press that opens the sign-in window is.
  const cameToSignIn = back.includes("you");
  // Pressed on this site's own front page, the lobby or the Library: BitLogin's panel comes up by itself (below).
  const pressedSignIn = takeSignInPress() && cameToSignIn;
  // Or to their agents, from a world's "Agents · opens in your room" (NSWP 1726, way 3): the menu comes up on Agents,
  // and the way back is the door the Airlock kept, offered as after a look.
  const cameForAgents = back.includes("agents");
  const cameBack = back.includes("back") || cameForLook;
  // A link the Bridge printed asks to add a computer. It is taken off the address too, so a reload doesn't ask again.
  const pairing = computers.fromAddress(location.hash);
  if (cameBack || pairing || cameToSignIn) history.replaceState(history.state, "", location.pathname + location.search);
  // A refresh is not an arrival. Whoever was here is put back where they stood (further down), and if the refresh
  // ended a headset session, the way back into one is offered first, as it is to someone coming home.
  const stay = createStay();
  // This page is two places 600 m apart, and a refresh reads by its address: each place's is kept under its own.
  const stayInTheOther = createStay({ name: startsInCyberspace ? "/walk/" : MAIN_PLACE_PATH, refreshed: false });
  const stood = cameBack ? null : stay.before;
  const backToHeadset = fromHeadset || !!stood?.headset;
  let offered = backToHeadset;
  // A jump, the same however they are moving: Space, the Jump control where there is no keyboard, A or X in a headset.
  // Made here, before anything is waited for: a key that joins the bar once it is seen moves every other one.
  const jump = addJump(controls, { presenting: () => renderer.xr.isPresenting, sounds, hud, busy: () => !!panels?.keyboard.open });
  hooks.jump = jump;
  void addViewControls(controls, {
    renderer,
    rig,
    camera,
    hud,
    onState: (s) => (state.xr = s),
    ...(backToHeadset ? { arrived: { title: "BitPortal" } } : {}),
    onOffer: (showing) => {
      offered = showing;
      // "Launch" is across this view, and the menu of the page above is over it: the menu is asked to go, which
      // also gives this frame the keys, so that any key is the press.
      if (showing && above.has && above.menu.open) above.menu.setOpen(false);
    },
    // The room fits its own view to the window, and gives way to the visitor's own width itself (fit, below).
    fov: false,
  }).then((supported) => {
    if (!supported) offered = false;
  });

  // On a flat screen the menu covers the bottom of the picture, and on a phone that is where the doors are. So the
  // picture is shifted up until eye level sits in the middle of the space the menu leaves free. Whoever draws the
  // menu: this page's own, or the page above's, which says how much of this view it covers (the kit's `covers`,
  // read here through the one `cover()` of the kept menu). Pointing still lines up: rays are made from the same
  // shifted camera.
  let clear: Covered = { top: 0, bottom: 0 };
  const clearNow = (): Covered => clearOf(hud.cover(), innerHeight, clear);
  const fit = () => {
    if (renderer.xr.isPresenting) return; // the headset sets its own view
    camera.aspect = innerWidth / innerHeight;
    // A tall screen sees a wider slice top to bottom, so that it still takes in
    // three doors side by side and not one and a half.
    const across = THREE.MathUtils.degToRad(52);
    // At a desk, a visitor who has asked for a width has it, here as in every world.
    camera.fov = visitorFov() ?? Math.min(90, Math.max(62, THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(across / 2) / camera.aspect))));
    clear = clearNow();
    const shift = shiftFor(clear, innerHeight);
    if (shift > 0) camera.setViewOffset(innerWidth, innerHeight, 0, shift, innerWidth, innerHeight);
    else camera.clearViewOffset();
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
    state.shift = shift;
    state.fov = Math.round(camera.fov);
  };
  window.addEventListener("resize", fit);
  // The controls change height as keys come and go on the hotbar. Looked at as it is told and, below, before each of the
  // first pictures: found out later, the picture moved under a first tap, which until then met no floor (2026-12-28).
  const makeWay = (): void => {
    const now = clearNow();
    if (now.top === clear.top && now.bottom === clear.bottom) return;
    // Once seen, it isn't moved for a label on the bar that takes a second line.
    if (firstPicture.info.picture !== null && staysPut(state.shift as number, shiftFor(now, innerHeight))) return;
    fit();
  };
  controls.onCover(makeWay);
  setInterval(makeWay, 500);
  renderer.xr.addEventListener("sessionend", fit);
  // The menu's list of doors stands down in a headset, where the panel in the room is the list, and comes back after.
  renderer.xr.addEventListener("sessionstart", () => fillDoorMenu());
  renderer.xr.addEventListener("sessionend", () => fillDoorMenu());
  onDeskChange(fit);
  fit();

  // ------------------------------------------------------ test hooks
  let aimed: string | null = null;
  const where = new THREE.Vector3();
  hooks.doors = () =>
    doors.map((d) => ({
      id: d.entry.id,
      title: d.entry.world.title,
      domain: hostParts(d.entry.world.url).domain,
      wall: d.wall,
      position: d.group.getWorldPosition(where).toArray().map((n) => Math.round(n * 100) / 100),
      picture: pictured.has(d),
      // How much of its full picture and its soft one shows in its window (0 to 1): the door's look, for trials.
      look: portalPictureShown(d.water) === null ? null : { full: portalPictureShown(d.water) ?? 0, soft: portalPictureShown(d.water, "soft") ?? 0 },
    }));
  hooks.toggle = (id) => {
    const d = doors.find((x) => x.entry.id === id);
    if (d) void toggle(d);
  };
  hooks.putBack = () => void putBack();
  hooks.aim = (id) => (aimed = id);
  hooks.visit = (id) => {
    const d = doors.find((x) => x.entry.id === id);
    if (d) void visit(d);
  };
  hooks.roomInfo = () => presence.info();
  // For trials: whether this page can draw a Docent, everyone's body where they wear no model of their own (kit
  // 0.116.0). One is made, in the kit's own look for a made-up key, and let go: its body comes only once the file at
  // /docent/kit/ has, and where it can't be had the room draws everyone as a plain stand-in.
  hooks.docentDraws = async () => {
    const docent = createDocent(lookOf({ seed: "g000000000000000000000000", choices: {} }));
    const ready = await docent.ready.catch(() => false);
    docent.dispose();
    return ready;
  };
  // What is in their hand, pressed: on the bar, by a tap or the mouse and R at a desk, by the trigger in a headset.
  hooks.heldSide = () => {
    const i = presence.holdingHand;
    return i < 0 ? null : (renderer.xr.getSession()?.inputSources[i]?.handedness ?? null);
  };
  itemControls = addItemControls(controls, { play: () => presence.play, holdingHand: () => presence.holdingHand, dom: renderer.domElement, sight: (on) => presence.setSighting(on), presenting: () => renderer.xr.isPresenting });
  hooks.thumbs = () => itemControls?.thumbs() ?? null;
  hooks.tilt = () => Math.round(THREE.MathUtils.radToDeg(dragLook.pitch) * 10) / 10;
  hooks.play = () => presence.play?.info() ?? null;
  hooks.itemUse = () => presence.play?.use();
  hooks.itemSecond = () => presence.play?.second();
  // How loud other people are is the visitor's to set, with the rest of their volumes.
  sounds.onChange((levels) => presence.setVolume(levels.off ? 0 : levels.voices));
  // The visitor's camera: a picture, a selfie, a short clip, saved to their own device.
  hooks.camera = addCameraControls(controls, {
    renderer,
    scene,
    camera,
    look: () => presence.selfLook(),
    recording: (on) => presence.setRecording(on),
    hide: () => [xrConsole.group, handAim.group, ...(toast ? [toast] : [])],
    name: "BitPortal room",
    // Whatever is taken here goes into the visitor's library, so it can be hung without leaving the headset.
    onCapture: (capture) => void panels?.library.add(capture.blob, capture.name),
  });
  hooks.teleport = (x, z) => {
    // Place the current head, including the tracked offset in a turned rig.
    camera.getWorldPosition(headNow);
    rig.position.x += x - headNow.x;
    rig.position.z += z - headNow.z;
    walkDoors.reset();
  };
  hooks.looks = () => {
    const d = camera.getWorldDirection(new THREE.Vector3());
    return Math.round(THREE.MathUtils.radToDeg(Math.atan2(-d.x, -d.z)) * 10) / 10;
  };
  hooks.face = (degrees) => (rig.rotation.y = THREE.MathUtils.degToRad(degrees));

  // ---- Cyberspace (docs/plans/cyberspace.md): search, the feed and the visitor's saved doors, as a crossroads off
  // the room, through a doorway of its own. A second scene of this page, loaded only on the way in: it has
  // everything the room has (their saved doors, follows, the signer, the menu), and nothing new is reached or allowed.
  // The door is the kit's door to the main place (docs/backlog/the-cyberspace-door.md in NSWP): taller than a door,
  // warm neon round it, hyperspace inside, the same door every world that links to Cyberspace shows.
  const cyberDoor = createPortalGate({ url: new URL(MAIN_PLACE_PATH, location.origin).href }, { label: MAIN_PLACE_TITLE, main: true });
  const doorway = cyberDoor.group;
  doorway.name = "cyberspace-doorway";
  cyberDoor.target.name = "cyberspace-doorway-press";
  // The first of the Room's frames (FRAMES, above): the middle of the wall they arrive facing, always Cyberspace.
  place(doorway, 0);
  scene.add(doorway);
  walkDoors.add(doorway, "cyberspace", undefined, true);
  // With a mouse, a door like any other: from within three metres a click goes in, and from further off, the casual way,
  // it is a walk towards it. A tap or a trigger goes in from anywhere, as a press on one of the room's own buttons does.
  standing.push({ mesh: cyberDoor.target, reach: doorway, mouseNear: true, say: "Cyberspace: search, the feed, your saved doors", act: () => void enterCyber() });
  hooks.cyberDoor = () => {
    doorway.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(doorway, true);
    // Its left and right edges in the picture: 0 is the picture's left, 1 its right.
    camera.updateMatrixWorld(true);
    const edges = doorEdges(doorway.position, doorway.rotation.y).map(([x, z]) => (new THREE.Vector3(x, 1, z).project(camera).x + 1) / 2);
    const across: [number, number] = [Math.min(...edges), Math.max(...edges)];
    return { main: cyberDoor.main, height: Math.round(box.max.y * 100) / 100, aimed: cyberDoor.aimed, url: cyberDoor.destination.url ?? "", across };
  };
  // For trials: the "Your doors" sign and the Cyberspace door's own card, each from its bottom to its top, in degrees
  // up from the visitor's eyes, and how far down the picture the sign's top is, in CSS pixels.
  hooks.doorSigns = () => {
    const sign = scene.getObjectByName("doors-sign");
    let card: { y: number; h: number } | null = null;
    doorway.traverse((o) => {
      const u = ((o as THREE.Mesh).material as THREE.ShaderMaterial | undefined)?.uniforms;
      if (u?.uSignY && u.uSignSize) card = { y: u.uSignY.value as number, h: (u.uSignSize.value as THREE.Vector2).y };
    });
    if (!sign || !card) return null;
    const eye = camera.getWorldPosition(new THREE.Vector3());
    const up = (at: THREE.Vector3, h: number): [number, number] => {
      const far = Math.hypot(at.x - eye.x, at.z - eye.z);
      const deg = (y: number) => Math.round(THREE.MathUtils.radToDeg(Math.atan2(y - eye.y, far)) * 100) / 100;
      return [deg(at.y - h / 2), deg(at.y + h / 2)];
    };
    const { y, h } = card as { y: number; h: number };
    const at = sign.getWorldPosition(new THREE.Vector3());
    const top = new THREE.Vector3(at.x, at.y + sign.scale.y / 2, at.z).project(camera).y;
    return { sign: up(at, sign.scale.y), card: up(doorway.localToWorld(new THREE.Vector3(0, y, 0)), h), signTop: Math.round(((1 - top) / 2) * innerHeight) };
  };
  let cyberPool: NostrEvent[] = [];
  let cyberPoolAt = 0;
  let asking: Promise<void> | null = null;
  /** The pool's question asked again after one that wasn't answered (`POOL_RETRY_MS`), and how many times so far. */
  let poolRetry: ReturnType<typeof setTimeout> | undefined;
  let poolTries = 0;
  /**
   * The pool's one broad question, when what is kept is older than an hour: the same whatever they search. `now`: asked
   * however fresh what is kept, for the Feed's Refresh, pressed by the visitor.
   */
  const askPool = (now = false): Promise<void> => {
    if (asking || (!now && !poolStale({ at: cyberPoolAt }, Date.now()))) return asking ?? Promise.resolve();
    clearTimeout(poolRetry);
    asking = queryRelays(settings.relays, { ...POOL_FILTER, kinds: [...POOL_FILTER.kinds] }, 6000)
      .then(async (res) => {
        // Fresh for the hour only if it was answered. What came back is kept either way, under the older time, so a
        // question let run out (a busy phone that asked late) is asked again soon, and on the next visit.
        const answered = poolAnswered(res);
        cyberPool = tidyPool([...res.events, ...cyberPool]);
        if (answered) {
          cyberPoolAt = Date.now();
          poolTries = 0;
        } else if (poolTries < POOL_RETRY_MS.length) poolRetry = setTimeout(() => void askPool(true), POOL_RETRY_MS[poolTries++]);
        state.poolAnswered = answered;
        poolCatalog = null;
        await storePool({ at: cyberPoolAt, events: cyberPool });
        const inCyber = cyber as Cyberspace | null;
        if (inCyber) {
          await inCyber.search();
          await inCyber.feedChanged();
        }
      })
      .catch(() => {})
      .finally(() => {
        asking = null;
      });
    return asking;
  };
  // Further back (src/shared/cyberspace.ts, FURTHER_PAGES): asked only when the pool came back full and the visitor
  // searches, once for each pool, the pool's own question `until` the oldest held. Kept for this visit only.
  let cyberFurther: NostrEvent[] = [];
  /**
   * Worlds asked for by id for a companion's search (docs/plans/cyberspace-shared-searches.md): public announcements
   * from the usual relays, asked for by coordinate (the words searched are never sent). Kept for the visit, read as what
   * was found further back is, under the same policy, so the same doors stand for both of them.
   */
  let cyberAsked: NostrEvent[] = [];
  const askedIds = new Set<string>();
  const askByIds = async (ids: string[]): Promise<void> => {
    const want = ids.filter((id) => !askedIds.has(id) && /^37300:[0-9a-f]{64}:[^\s]{1,100}$/.test(id));
    if (!want.length) return;
    for (const id of want) askedIds.add(id);
    const parts = want.map((id) => id.split(":"));
    const res = await queryRelays(settings.relays, { kinds: [WORLD_KIND], authors: [...new Set(parts.map((p) => p[1]!))], "#d": [...new Set(parts.map((p) => p.slice(2).join(":")))], limit: 200 }, 5000).catch(() => null);
    if (!res) return;
    const wanted = new Set(want);
    const got = latestAddressable(res.events.filter((e) => e.kind === WORLD_KIND && verifyEvent(e))).filter((e) => wanted.has(`${e.kind}:${e.pubkey}:${e.tags.find((t) => t[0] === "d")?.[1] ?? ""}`));
    if (!got.length) return;
    cyberAsked = latestAddressable([...cyberAsked, ...got]);
    furtherCatalog = null;
  };
  let furtherFor = -1;
  let furtherCatalog: Catalog | null = null;
  const askFurther = async (): Promise<void> => {
    if (!poolFull(cyberPool) || furtherFor === cyberPoolAt) return;
    const forPool = (furtherFor = cyberPoolAt);
    cyberFurther = [];
    furtherCatalog = null;
    for (let n = 0; n < FURTHER_PAGES; n++) {
      const held = [...cyberPool, ...cyberFurther];
      const filter = furtherFilter(held);
      if (!filter) return;
      const res = await queryRelays(settings.relays, filter, 6000).catch(() => null);
      if (!res || furtherFor !== forPool) return;
      const page = furtherPage(res.events, held);
      if (!page.length) return;
      cyberFurther = [...cyberFurther, ...page];
      furtherCatalog = null;
      await (cyber as Cyberspace | null)?.search();
      // Fewer than a page's worth: the relays hold nothing older.
      if (res.events.length < POOL_MOST) return;
    }
  };
  let poolCatalog: Catalog | null = null;
  /** What there is to search: their own (saved, their lists, the curator's, the people they follow) and strangers'. */
  const cyberWorlds = (): { known: Entry[]; strangers: Entry[]; listedOnly: boolean; further: Set<string> } => {
    const now = poolWorlds();
    if (!cyberFurther.length && !cyberAsked.length) return { ...now, further: new Set() };
    // What was found further back, after what the pool holds: read as the pool is, under the same policy.
    furtherCatalog ??= buildCatalog(bundleJson as unknown as StarterBundle, [...cyberFurther, ...cyberAsked], { followed, showStarter: false, operatorLists: loadOperatorLists(), policy: { ...catalog.policy, allowListOnly: false, allowAdult: false } });
    const had = new Set([...now.known, ...now.strangers].map((e) => e.id));
    const follows = new Set(keptFollows(signedInKey));
    const older = [...furtherCatalog.entries, ...furtherCatalog.unlisted].filter((e) => !had.has(e.id));
    // As the pool's are: someone they follow is their own, except on a copy that shows only its operator's list.
    const own = now.listedOnly ? [] : older.filter((e) => follows.has(e.event.pubkey));
    const theirs = older.filter((e) => !own.includes(e) && furtherCatalog!.unlisted.includes(e));
    return { known: [...now.known, ...own], strangers: [...now.strangers, ...theirs], listedOnly: now.listedOnly, further: new Set([...own, ...theirs].map((e) => e.id)) };
  };
  const poolWorlds = (): { known: Entry[]; strangers: Entry[]; listedOnly: boolean } => {
    // Strangers' worlds, for Cyberspace's own switch and nothing else (the owner, through the orchestrator,
    // 2026-12-02: "yes go with your recommendations"): read from the pool as a copy that shows more than its operator's
    // list would read them, a few a key. Cyberspace shows one only where its own site vouches, never one for adults,
    // and never one the operators block. The room, the shell and every other page keep this copy's policy.
    poolCatalog ??= buildCatalog(bundleJson as unknown as StarterBundle, cyberPool, { followed, showStarter: settings.showStarter, operatorLists: loadOperatorLists(), policy: { ...catalog.policy, allowListOnly: false, allowAdult: false } });
    // A copy that shows only what its operator lists shows nothing else as the visitor's own: not one of someone they
    // follow that no list here names (src/shared/instance.ts, `allowListOnly`). Those are strangers' here.
    const listedOnly = catalog.policy.allowListOnly;
    const entries = [...savedEntries(saved, catalog), ...catalog.entries];
    if (!listedOnly) {
      const follows = new Set(keptFollows(signedInKey));
      entries.push(...poolCatalog.entries, ...poolCatalog.unlisted.filter((u) => follows.has(u.event.pubkey)));
    }
    const known = currentDoors(entries, catalog, poolCatalog);
    const held = new Set(entries.map((e) => e.id));
    const strangers = poolCatalog.unlisted.filter((u) => !held.has(u.id));
    return { known, strangers, listedOnly };
  };
  // The Feed (src/shared/feed.ts): the worlds there are to show, in one of its three sorts. Lists that name these
  // worlds are asked for by world, never by person, and only the ones by people they follow are counted.
  let friendLists: NostrEvent[] = [];
  /**
   * The visitor as BitFeed takes them (BitViewer v1, src/shared/viewer.ts): asked of their relays once per key signed
   * in, and handed to the Feed with their mutes. Never to a world.
   */
  let viewerFor: { key: string | null; viewer: Promise<Viewer> } | null = null;
  const viewerNow = (): Promise<Viewer> => {
    if (viewerFor?.key !== signedInKey) viewerFor = { key: signedInKey, viewer: askViewer(queryRelays as never, { pubkey: signedInKey, relays: settings.relays, follows: signedInKey ? keptFollows(signedInKey) : null }) };
    return viewerFor.viewer;
  };
  const cyberFeed = async (sort: FeedSort, withStrangers: boolean): Promise<{ entry: Entry; why: string; stranger: boolean }[]> => {
    const { known, strangers } = cyberWorlds();
    const viewer = await viewerNow();
    const tastes = loadTastes();
    const byId = new Map(known.map((e) => [e.id, e]));
    const ranked = await rankFeed(
      known.map((e) => ({ id: e.id, createdAt: e.world.createdAt, topics: e.world.topics, url: e.world.url, pubkey: e.event.pubkey, title: e.world.title, summary: e.world.summary ?? "" })),
      sort,
      { like: tastes.like, dislike: tastes.dislike, savedTopics: savedEntries(saved, catalog).flatMap((e) => e.world.topics), follows: keptFollows(signedInKey), lists: friendLists, ratings: ratingEvents, counted: [...(signedInKey ? [signedInKey] : []), ...countedFor(curators(), keptFollows(signedInKey))] },
      Math.floor(Date.now() / 1000),
      roomAccess(),
      viewer,
    );
    const own = ranked.flatMap((r) => (byId.has(r.id) ? [{ entry: byId.get(r.id)!, why: r.why, stranger: false }] : []));
    if (!withStrangers) return own;
    // After the visitor's own: strangers' worlds, newest first, through their own engine (no block, nothing for adults).
    // Never someone they muted, nor a hashtag they muted (their mute list, as for their own).
    const theirs = await strangersThrough(strangers.filter((e) => !mutedWorld(viewer.mutes, { pubkey: e.event.pubkey, topics: e.world.topics })).map((e) => ({ id: e.id, adult: audienceOf(e.world) === "adult", e })), roomAccess());
    return [...own, ...theirs.map((x) => ({ entry: x.e, why: "From someone you don't follow", stranger: true }))];
  };
  /** Worlds a trial refused (a late block) or ranked out of the Feed (`hooks.cyberBlockLate`, `cyberRankOut`). Empty for a visitor. */
  const blockedForTrial = new Set<string>();
  const rankedOutForTrial = new Set<string>();
  const askFriendLists = async () => {
    if (!keptFollows(signedInKey).length) return;
    const ids = cyberWorlds().known.map((e) => e.id).slice(0, 200);
    if (!ids.length) return;
    const got = await queryRelays(settings.relays, { kinds: [CURATION_SET_KIND], "#a": ids, limit: 400 }, 5000).catch(() => null);
    if (!got || !cyber) return;
    friendLists = got.events;
    await cyber.feedChanged();
  };
  // Saved Doors: their saved places in their wall's order, then each list they follow that this copy shows. A guest's
  // are what this device holds, as anyone's are. With none, the hall is empty and says how to save a door: nothing
  // stands there that they didn't put there themselves (the owner, 2026-12-07: "the saved doors comes prepopulated.
  // These should be empty until the user actualy saves some doors"). The starter set is the Feed's.
  const cyberSaved = (): { stretches: { title: string; entries: Entry[] }[]; hint: string } => {
    const byId = new Map(poolWorlds().known.map((e) => [e.id, e]));
    const entriesOf = (ids: string[]) => ids.flatMap((id) => (byId.has(id) ? [byId.get(id)!] : []));
    const mine = entriesOf(savedEntries(saved, catalog).map((s) => s.id));
    const followedLists = catalog.lists.filter((l) => !l.starter && !l.operator);
    const stretches = [
      ...(mine.length ? [{ title: "Your saved places", entries: mine }] : []),
      ...followedLists.map((l) => ({ title: `${l.title}, a list you follow`, entries: entriesOf(l.ids) })).filter((st) => st.entries.length),
    ];
    return { stretches, hint: stretches.length ? "" : "Save a door and it is kept here" };
  };
  const cyberClicks: Clickable[] = [];
  /** Each standing doorway of Cyberspace's halls, as something to press: kept while the room's walls are laid out again. */
  const gateClicks = new Map<PortalGate, Clickable>();
  hooks.gateOnScreen = (title, near) => {
    // The same world can stand in more than one hall: the one nearest `near` (x, z), where it is given.
    let best: { gate: PortalGate; d: number } | null = null;
    for (const [gate, made] of gateClicks) {
      if (!made.say.startsWith(`${title}, at `)) continue;
      const at = gate.group.getWorldPosition(new THREE.Vector3());
      const d = near ? Math.hypot(at.x - near[0], at.z - near[1]) : 0;
      if (!best || d < best.d) best = { gate, d };
    }
    if (!best) return null;
    const at = best.gate.target.getWorldPosition(new THREE.Vector3()).project(camera);
    return at.z > 1 ? null : [Math.round(((at.x + 1) / 2) * innerWidth), Math.round(((1 - at.y) / 2) * innerHeight)];
  };
  /** What was pointed at this frame, for a hall doorway's glow. */
  let pointedNow: THREE.Object3D | null = null;
  // The signed lists this copy shows, by their coordinate: what a hall's door hands the kit as "Listed by …".
  const listEvents = (): Map<string, NostrEvent> => {
    const out = new Map<string, NostrEvent>();
    for (const e of [(bundleJson as unknown as StarterBundle).set, ...followed.map((f) => f.event), ...catalog.operatorLists]) {
      const d = e.tags.find((t) => t[0] === "d")?.[1] ?? "";
      const at = `${e.kind}:${e.pubkey}:${d}`;
      const had = out.get(at);
      if (!had || e.created_at > had.created_at) out.set(at, e);
    }
    return out;
  };
  /**
   * A door as the kit's hall takes it: where it leads, its name, why it is here, and what is signed about it (its own
   * announcement, and a list on show here that names it), for the kit to check and draw. Its soft picture shows under
   * the water on every door standing, and its 360° picture loads as the visitor nears it (BitPortal's copy, or from where its announcement says at a public name); one with a content
   * warning waits for "See where it leads" (preview.ts, hallPicture).
   */
  const hallDoorOf = (entry: Entry, why: string, stranger: boolean): HallDoor => {
    const naddr = encodeNaddr({ kind: WORLD_KIND, pubkey: entry.event.pubkey, identifier: entry.world.d, relays: settings.relays.slice(0, 2) });
    // BitPortal's copy as a whole address on this site, anything else only at a public name (preview.ts, hallPicture).
    const { picture, soft, pictureNow } = hallPicture(entry.world, location.origin);
    const list = catalog.lists.find((l) => l.ids.includes(entry.id));
    const listedBy = list ? listEvents().get(list.id) : undefined;
    return { destination: { naddr, url: entry.world.url }, label: entry.world.title, ...(why ? { why } : {}), ...(picture ? { picture } : {}), ...(soft ? { soft } : {}), pictureNow, announcement: entry.event, ...(listedBy ? { listedBy } : {}) };
  };
  const pause = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
  /** Frames of the room's loop so far, and a wait for `n` more: half a second at most, should the page stop drawing. */
  let frameCount = 0;
  const framesDrawn = async (n: number): Promise<void> => {
    const [to, until] = [frameCount + n, performance.now() + 500];
    while (frameCount < to && performance.now() < until) await pause(4);
  };
  /** The longest their programs are waited for; what isn't made by then is made in the room's first picture. */
  const WARM_WITHIN_MS = 1000;
  /**
   * The programs of something the scene gained, made between frames on the browser's own threads, as the kit's
   * `holdUntilWarm` makes them. That one starts at a drawn frame of the scene, and under the stars none is drawn; the kit's
   * `warmPrograms` does nothing in a headset. Never throws: what isn't made here is made in the first picture.
   */
  const programsFor = async (object: THREE.Object3D): Promise<void> => {
    if (!renderer.extensions.has("KHR_parallel_shader_compile")) return;
    try {
      await renderer.compileAsync(object, camera, scene);
      object.traverse((o) => {
        const m = (o as THREE.Mesh).material;
        for (const material of Array.isArray(m) ? m : m ? [m] : []) {
          const program = (renderer.properties.get(material) as { currentProgram?: { isReady?(): boolean; getUniforms?(): unknown } }).currentProgram;
          if (program && program.isReady?.() !== false) program.getUniforms?.();
        }
      });
    } catch { /* made in the first picture */ }
  };
  const roomThings = (): (THREE.Object3D | null)[] => [walls.shortcuts, furniture.group, doorway];
  let roomLook: { fog: THREE.Scene["fog"]; background: THREE.Scene["background"] } | null = null;
  const releaseCyber = (was: Cyberspace) => {
    for (const c of cyberClicks.splice(0)) {
      const i = standing.indexOf(c);
      if (i >= 0) standing.splice(i, 1);
      clickables = clickables.filter((x) => x !== c);
    }
    was.dispose();
  };
  const showRoom = () => {
    standSurroundings();
    for (const o of roomThings()) if (o) o.visible = true;
    if (roomLook) {
      scene.fog = roomLook.fog;
      scene.background = roomLook.background;
    }
  };
  const sourcePose = () => {
    const p = camera.getWorldPosition(new THREE.Vector3());
    const facing = rig.rotation.y;
    return () => {
      rig.rotation.y = facing;
      hooks.teleport(p.x, p.z);
    };
  };
  // Its file, asked for anew when it didn't come: pressed again, the door asks the site and not the browser's memory.
  /** The turn they arrived in Cyberspace with, while the view is still as it was given them: where they stood, and which way. */
  let cyberTurn: { x: number; z: number } | null = null;
  /** That way, kept past their first touch: a press on Enter VR is one too. */
  let cyberYaw: number | null = null;
  /** Where they came back to, if they did: whoever stands there already, the next free place is beside it. */
  let cyberAt: { x: number; z: number; yaw: number } | null = null;
  const looking = new THREE.Vector3();
  /** Where they are in Cyberspace, kept for this tab: by the door of `id` as they go through it, else for a page loaded again. */
  const keepWhere = (id?: string): void => {
    if (!cyber) return;
    camera.getWorldPosition(headNow);
    // In a headset, which way they look is their head's, not the rig's.
    camera.getWorldDirection(looking);
    const yaw = renderer.xr.isPresenting && Math.hypot(looking.x, looking.z) >= 0.3 ? Math.atan2(-looking.x, -looking.z) : rig.rotation.y;
    keepBack({ by: id ? "door" : "here", ...cyber.whereIs(headNow, id), x: headNow.x, z: headNow.z, yaw, query: cyber.state.query, topic: cyber.state.topic }, whoIsHere());
  };
  // Somebody else is here now, however that came: what was searched for goes from the panel too.
  let whoWas = whoIsHere();
  onSignedInChange(() => {
    const who = whoIsHere();
    if (!staysTheirs(whoWas, who)) cyber?.clearSearch();
    whoWas = who;
  });
  const keepHere = (): void => {
    if (!places.pending && !leaving) keepWhere();
  };
  addEventListener("pagehide", keepHere);
  setInterval(keepHere, 1000);
  /** How long the stars wait for the door they left by, and for one that isn't among its hall's any more. */
  const BACK_WITHIN_MS = 1000;
  const GONE_AFTER_MS = 400;
  /** Stood back where `back` says, under the stars. False where there is nowhere of the kind: they arrive as anyone does. */
  const standBack = async (at: Cyberspace, back: Back, current: () => boolean): Promise<boolean> => {
    const since = performance.now();
    for (;;) {
      const place = at.standBy(back, renderer.xr.isPresenting ? 45 : halfAcross());
      const took = performance.now() - since;
      if (place) {
        cyberAt = { x: place.x, z: place.z, yaw: place.yaw };
        rig.rotation.y = place.yaw;
        hooks.teleport(place.x, place.z);
      }
      if (place?.sure || (place?.rest && took > GONE_AFTER_MS) || took > BACK_WITHIN_MS) {
        state.cameBack = { to: !place ? "start" : !place.sure ? "place" : back.id ? "door" : "as before", ms: Math.round(took) };
        if (!place) cyberAt = null;
        return !!place;
      }
      await pause(25);
      if (!current()) return false;
    }
  };
  /**
   * In a headset, turned so that whichever way their own head is, they look `yaw`: under the stars, once, before anything
   * is seen. Somebody who came out of a door looking aside arrived looking at a wall.
   * A session that has only just begun doesn't know yet which way that is. The camera then still stands as it stood
   * before, and turned by it they looked aside (the desktop, 2026-12-28). So the headset itself is asked, each frame,
   * until it gives a pose with a way round: one way for arriving in a session and for a session begun here.
   */
  let aimAt: number | null = null;
  /** The way they were turned to, while the stars are up: the headset may still put its own middle elsewhere. */
  let aimedAt: number | null = null;
  const aimUnderStars = (frame: XRFrame | undefined): void => {
    if (aimAt === null && aimedAt === null) return;
    // Whoever sees the place is never turned.
    if (!cyber || !renderer.xr.isPresenting || crossing.frameMode() !== "cover") return void (aimAt = aimedAt = null);
    const space = renderer.xr.getReferenceSpace();
    const pose = aimAt === null || !space ? null : frame?.getViewerPose(space);
    const own = pose ? ownTurn(pose.transform.orientation) : null;
    if (aimAt === null || !pose || own === null) return;
    camera.getWorldPosition(headNow);
    const { x, z } = headNow;
    // The camera is given this pose with the next picture only: taken now, so that they stand where they should.
    const { position: p, orientation: o } = pose.transform;
    camera.position.set(p.x, p.y, p.z);
    camera.quaternion.set(o.x, o.y, o.z, o.w);
    rig.rotation.y = aimAt - own;
    hooks.teleport(x, z);
    aimedAt = aimAt;
    aimAt = null;
    state.headAimed = { times: ((state.headAimed as { times: number } | undefined)?.times ?? 0) + 1, under: crossing.frameMode() };
  };
  /** The longest the stars wait for a headset's word on which way the head is. It comes with its first frames. */
  const HEAD_WITHIN_MS = 2000;
  /** Turned to look `yaw`, or waited for long enough: then they are let in, and turned only if the stars are still up. */
  const headAimed = async (yaw: number, current: () => boolean): Promise<void> => {
    const until = performance.now() + HEAD_WITHIN_MS;
    aimAt = yaw;
    while (aimAt !== null && performance.now() < until && current()) await pause(4);
  };
  /** Turned just far enough that the Feed's first two doors are whole in the picture (arrival-turn.ts), before it is seen. */
  const turnToDoors = (at: Cyberspace): void => {
    camera.getWorldPosition(headNow);
    const turn = turnToShow([headNow.x, headNow.z], at.firstDoors, halfAcross());
    rig.rotation.y = at.spawn.facing - THREE.MathUtils.degToRad(turn);
    hooks.teleport(headNow.x, headNow.z);
    cyberTurn = { x: headNow.x, z: headNow.z };
    cyberYaw = rig.rotation.y;
    state.cyberTurn = Math.round(turn * 10) / 10;
  };
  // From their first touch, key or press the view is theirs.
  for (const own of ["pointerdown", "keydown"]) addEventListener(own, () => (cyberTurn = null), { capture: true });
  // In a headset they face the crossing, as they always did: both the search box and the first doors fit its view.
  renderer.xr.addEventListener("sessionstart", () => {
    if (cyber && rig.rotation.y === cyberYaw) rig.rotation.y = cyber.spawn.facing;
    cyberTurn = cyberYaw = null;
    faceAtEnd = null;
    aimAt = cyber ? rig.rotation.y : null;
    aimedAt = null;
    // The headset's own middle set anew: what was read before it no longer holds, and the next pose is by the new one.
    renderer.xr.getReferenceSpace()?.addEventListener("reset", () => (aimAt ??= aimedAt));
  });
  /** Stepped aside for somebody who stands there already (the kit's presence): turned again for where they are now. */
  const keepCyberTurn = (): void => {
    if (!cyberTurn || places.pending || renderer.xr.isPresenting) return;
    if (!cyber || rig.rotation.y !== cyberYaw) return void (cyberTurn = null);
    camera.getWorldPosition(headNow);
    if (Math.hypot(headNow.x - cyberTurn.x, headNow.z - cyberTurn.z) > 0.3) turnToDoors(cyber);
  };
  const cyberspaceFile = askAgain(() => import("./cyberspace.js"), import.meta.url);
  /** Still arriving there, under the sign, and its file is gone: the page loads itself again, once. Later it never does by itself. */
  const goneOnArriving = async (fault: unknown): Promise<never> => {
    const sign = document.getElementById("opening");
    if (startsInCyberspace && sign && !sign.classList.contains("gone") && !renderer.xr.isPresenting && (await onceMore())) return new Promise<never>(() => {});
    throw fault;
  };
  /** This page came up because it was loaded again, or by Back or Forward: for the first way into Cyberspace only. */
  let refreshed = startsInCyberspace && (kitThree.wasRefreshed() || cameByHistory());
  const enterCyber = async (side?: number) => {
    if (cyber || travelHeld()) return;
    const restore = sourcePose();
    goingTo = "cyberspace";
    const trip = places.begin(() => {
      if (cyber) releaseCyber(cyber);
      cyber = null;
      towardsCyber = false;
      if (inCyberRoom()) void presence.join(null).catch(() => {});
      showRoom();
      roomLook = null;
      restore();
      if (side) kitThree.stepOutOfDoor(doorway, rig, camera, side);
      state.place = "room";
      // Opened at Cyberspace's own address, the head of the menu says Cyberspace from the start: it is the room now.
      controls.setTitle("Your room");
      document.title = "Your room · BitPortal";
      // Cyberspace didn't come: the room is there instead.
      openingDone();
      if (startsInCyberspace && location.pathname !== "/walk/") history.replaceState(history.state, "", `/walk/${location.search}${roomPart(location.hash)}`);
    });
    if (!trip) return;
    try {
      const [{ createCyberspace }, kept] = await Promise.all([cyberspaceFile().catch(goneOnArriving), loadPool()]);
      if (!trip.current()) return;
      cyberPool = kept.events;
      // By the door they left through; or, this page loaded again or come back to by Back or Forward, where they stood. Come to search for something, neither.
      const kept0 = takeBack(whoIsHere());
      const back = kept0 && !searchOnArrival && (kept0.by === "door" || refreshed) ? kept0 : null;
      refreshed = false;
      poolCatalog = null;
      for (const o of roomThings()) if (o) o.visible = false;
      roomLook = { fog: scene.fog, background: scene.background };
      scene.fog = new THREE.Fog(0x03050a, 30, 150);
      scene.background = new THREE.Color(0x03050a);
      let wordsFor: { session: unknown; words: RoomWords } | null = null;
      const searched = !!searchOnArrival;
      cyber = createCyberspace({
        scene,
        camera,
        controls,
        // Searched for on arriving, once: going in again later starts with nothing searched, as ever.
        searching: searchOnArrival ?? back?.query ?? "",
        searchingTopic: back?.topic ?? "",
        hallDoor: (entry, why, stranger) => hallDoorOf(entry, why, stranger),
        addGate: (gate, entry, ask) => {
          const to = hostParts(entry.world.url);
          const made: Clickable = { mesh: gate.target, reach: gate.group, say: `${entry.world.title}, at ${to.prefix}${to.domain}`, act: () => void visitEntry({ entry, how: "chosen", ask }) };
          walkDoors.add(gate.group, { entry, ask }, undefined, gate.main);
          gateClicks.set(gate, made);
          standing.push(made);
          clickables.push(made);
        },
        dropGate: (gate) => {
          const made = gateClicks.get(gate);
          if (!made) return;
          walkDoors.drop(gate.group);
          gateClicks.delete(gate);
          if (standing.includes(made)) standing.splice(standing.indexOf(made), 1);
          clickables = clickables.filter((x) => x !== made);
        },
        travel: (entry, how, ask) => void visitEntry({ entry, how, ask }),
        pointedMesh: () => pointedNow,
        device: () => (renderer.xr.isPresenting ? "headset" : currentForm() === "touch" ? "phone" : "desk"),
        motion: () => controls.theme.motion,
        ratings: { me: () => signedInKey, counted: () => countedFor(curators(), keptFollows(signedInKey)), relays: settings.relays },
        addClickable: (c) => {
          // What it says is read as it is pointed at: a row of the searches board says what it holds now.
          const made: Clickable = { mesh: c.mesh, get say() { return c.say; }, act: c.act };
          standing.push(made);
          clickables.push(made);
          cyberClicks.push(made);
        },
        worlds: cyberWorlds,
        waiting: () => !denyRead(roomAccess()),
        further: askFurther,
        allowed: async (rows) => {
          const own = await throughAccess(rows.filter((r) => !r.stranger).map((row) => ({ id: row.entry.id, row })), roomAccess());
          const theirs = await strangersThrough(rows.filter((r) => r.stranger).map((row) => ({ id: row.entry.id, adult: audienceOf(row.entry.world) === "adult", row })), roomAccess());
          const kept = new Set([...own, ...theirs].map((x) => x.row));
          return rows.filter((r) => kept.has(r) && !blockedForTrial.has(r.entry.world.title));
        },
        vouchedNow: (entry) => vouchedNow(entry.id, entry.world.createdAt),
        // Only its manifest is asked for: no credentials, no referrer, nothing of the visitor beyond the ordinary fetch.
        askVouch: (entry) => askVouch(entry.id, entry.world),
        feed: async (sort, withStrangers) => (await cyberFeed(sort, withStrangers)).filter((r) => !rankedOutForTrial.has(r.entry.world.title) && !blockedForTrial.has(r.entry.world.title)),
        // The Feed's Refresh: the pool asked again (once, however fresh), and the lists of those they follow.
        askAgain: async () => {
          await askPool(true);
          await askFriendLists();
        },
        saved: cyberSaved,
        say,
        ask: (title, value) => panels!.keyboard.ask({ title, value, maxLength: 80 }),
        keysTaken: () => void (keysJustTaken = true),
        presenting: () => renderer.xr.isPresenting,
        // Searches seen by the others in Cyberspace's room: through the kit's room words, once it has them.
        shared: {
          // One object per room session: a new one (joined again) is heard afresh, and told their search again.
          words: () => {
            const w = presence.session && presence.roomName === CYBER_ROOM ? wordsOf(presence) : null;
            if (!w) return null;
            if (wordsFor?.session !== presence.session) wordsFor = { session: presence.session, words: { say: (n, v) => w.say(n, v), heard: (n, fn) => w.heard(n, fn) } };
            return wordsFor.words;
          },
          fetch: askByIds,
          me: () => presence.session?.self.pubkey ?? null,
          alone: () => searchesAlone(storeHere()) || arrivesUnseenHere(),
          setAlone: (on) => setSearchesAlone(on, storeHere()),
          people: () => {
            const heads = new Map(presence.drawn().map((d) => [d.pubkey, d.label.getWorldPosition(new THREE.Vector3())]));
            return presence.people().map((m) => ({ pubkey: m.pubkey, name: m.name, ...(m.identity ? { identity: m.identity } : {}), head: heads.get(m.pubkey) ?? null }));
          },
          follows: () => follows.people.follows(),
          entryOf: (id) => {
            const { known, strangers } = cyberWorlds();
            const own = known.find((e) => e.id === id);
            if (own) return { entry: own, stranger: false };
            const theirs = strangers.find((e) => e.id === id);
            return theirs ? { entry: theirs, stranger: true } : null;
          },
        },
      });
      searchOnArrival = null;
      // Cyberspace is built after the room's warm-up (`warmPrograms`, below the loop's start), so every program it draws
      // (the floor grid and its lines, the boards) was made inside a drawn frame: 20–69 ms for the lines' alone at a
      // Quest's speed (the performance session, 2026-12-16). The kit holds it undrawn until they are made, between
      // frames, for a second at most (`holdUntilWarm`, 0.166.0); then it is shown.
      kitThree.holdUntilWarm(cyber.group, { withinMs: 1000 });
      const target = cyber;
      if (!target.canStand(target.spawn.x, target.spawn.z)) throw new Error("No safe Cyberspace spawn");
      rig.rotation.y = target.spawn.facing;
      hooks.teleport(target.spawn.x, target.spawn.z);
      cyberTurn = cyberYaw = null;
      // Come with something searched for, the search hall ahead is what they want to see.
      cyberAt = null;
      const stoodBack = back ? await standBack(target, back, trip.current) : false;
      if (!trip.current()) return;
      if (!stoodBack && !searched && !renderer.xr.isPresenting) turnToDoors(target);
      if (renderer.xr.isPresenting) {
        // By where they stand, not by how the rig is turned: a session begun on the way may have been turned already.
        await headAimed((cyberAt as { yaw: number } | null)?.yaw ?? target.spawn.facing, trip.current);
        if (!trip.current()) return;
      }
      trip.ready(() => {
        if (location.pathname !== "/walk/cyberspace/") history.replaceState(history.state, "", `/walk/cyberspace/${location.search}${roomPart(location.hash)}`);
        controls.setTitle("Cyberspace");
        document.title = "Cyberspace · BitPortal";
        state.place = "cyberspace";
        renderer.domElement.style.visibility = "";
        if (startsInCyberspace) tellArrival("cyberspace", true);
        openingDone();
        hereAgain();
        towardsCyber = false;
        if (!inCyberRoom() && !ownRoom() && (presence.session || !arrivesUnseenHere())) void presence.join(CYBER_ROOM, CYBER_OPEN).catch(() => {});
        if (inOwnRoom()) say(STILL_PRIVATE);
        void askFriendLists();
        cyberPoolAt = kept.at;
        void askPool();
      });
    } catch {
      trip.fail();
    }
  };
  const leaveCyber = async () => {
    if (!cyber || travelHeld()) return;
    const was = cyber;
    const restore = sourcePose();
    const fog = scene.fog, background = scene.background;
    goingTo = "room";
    const trip = places.begin(() => {
      cyber = was;
      was.group.visible = true;
      for (const o of roomThings()) if (o) o.visible = false;
      scene.fog = fog;
      scene.background = background;
      restore();
    });
    if (!trip) return;
    try {
      // The first time back from Cyberspace's own address, the room's surroundings are made now, once the stars are up over
      // everything. Under them a stop isn't seen, but in a headset it is felt: in one go with the room's first picture it
      // was 183 ms where it had been 100 (the desktop, 2026-12-22). So a step at a time, with frames drawn between: they
      // are built; their programs are made; the room is shown.
      // The loop's own frames are counted, as a headset's page has none of the window's.
      if (startsInCyberspace && !surroundings) {
        await framesDrawn(3);
        if (!trip.current()) return;
        standSurroundings();
        await framesDrawn(2);
        if (!trip.current()) return;
        const made = (surroundings as Environment | null)?.group;
        if (made) await Promise.race([programsFor(made), pause(WARM_WITHIN_MS)]);
        await framesDrawn(2);
        if (!trip.current()) return;
      }
      was.group.visible = false;
      cyber = null;
      showRoom();
      const out = doorway.localToWorld(new THREE.Vector3(0, 0, 1.6));
      if (!standable(out.x, out.z)) throw new Error("No safe Room spawn");
      rig.rotation.y = Math.atan2(out.x, out.z);
      hooks.teleport(out.x, out.z);
      // Joining the room from here on, it is round this spot that they are stepped aside.
      arrivedAt = { x: out.x, z: out.z, yaw: THREE.MathUtils.radToDeg(rig.rotation.y) };
      phoneLanded = false;
      trip.ready(() => {
        if (location.pathname !== "/walk/") history.replaceState(history.state, "", `/walk/${location.search}${roomPart(location.hash)}`);
        releaseCyber(was);
        // Gone out by its own door: the next time in is from the start.
        forgetBack();
        roomLook = null;
        controls.setTitle("Your room");
        document.title = "Your room · BitPortal";
        state.place = "room";
        hereAgain();
        if (inCyberRoom()) void presence.join(null).catch(() => {});
        say(inOwnRoom() ? STILL_PRIVATE : "Back in your room");
      });
    } catch {
      trip.fail();
    }
  };
  // The main place, Cyberspace (src/shared/main-place.ts): the first row of the Travel tab, with the kit's own id `main`,
  // so the bar puts it first too (the kit's BAR_FIRST: the main place, Home, Join). In Cyberspace itself it isn't a
  // link to where they stand, and nothing stands in its place: Home ("Home: your room", or their own home) is first.
  controls.add({
    id: "main",
    section: "travel",
    icon: "door",
    hotbar: true,
    label: `Go to ${MAIN_PLACE_TITLE}`,
    short: MAIN_PLACE_TITLE,
    hidden: () => !!cyber || towardsCyber,
    act: () => void enterCyber(),
  });
  // Home is the Room, for everyone, in every menu: one row (docs/plans/the-room-is-home.md). Shown in Cyberspace, where
  // it leads back here; in the Room itself they are home, and the page that keeps the screen hides its own. A home world
  // of their own stands in the Room's second frame, one press from here.
  controls.add({
    id: "home",
    section: "travel",
    icon: "home",
    hotbar: true,
    label: "Home: your room",
    short: "Home",
    // On the way to Cyberspace's own address its place is taken from the start, faint until there is somewhere to leave.
    hidden: () => !cyber && !towardsCyber,
    faint: () => !cyber,
    act: () => leaveCyber(),
  });
  hooks.cyberSharpen = (how: "near" | "never") => cyber?.sharpen(how);
  hooks.cyberBlockLate = async (title: string) => {
    blockedForTrial.add(title);
    await cyber?.feedChanged();
  };
  hooks.cyberRankOut = async (title: string) => {
    rankedOutForTrial.add(title);
    await cyber?.feedChanged();
  };
  hooks.cyberWalls = (on: boolean) => cyber?.showWalls(on);
  // Shared searches, for trials: told what the room would say (no kit words yet), and the worlds there are by id.
  hooks.cyberHear = (word: "hall" | "in", by: string, value: unknown) => (word === "hall" ? cyber?.heardHall(by, value) : cyber?.heardIn(by, value));
  hooks.cyberIds = () => {
    const { known, strangers } = cyberWorlds();
    return [...known.map((e) => ({ id: e.id, title: e.world.title, stranger: false })), ...strangers.map((e) => ({ id: e.id, title: e.world.title, stranger: true }))];
  };
  hooks.cyberspace = () => (cyber && !places.pending ? { inside: true, ...cyber.state, halls: cyber.halls(), walls: cyber.walls(), doorsAt: cyber.doorsAt(), searchEnd: cyber.endOf("search") } : { inside: false, built: !!cyber });
  // For trials: what drawing a frame costs now (the kit's hall trial reads the same numbers).
  hooks.renderInfo = () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles, geometries: renderer.info.memory.geometries, textures: renderer.info.memory.textures });
  // For trials: whether the room's sky, ground and city stand, and with `whole`, a sum over every number they are made of.
  hooks.surroundings = (whole = false) => {
    const group = scene.getObjectByName("environment");
    if (!group) return null;
    let points = 0;
    let sum = 0;
    if (whole) group.traverse((o) => {
      const attributes = (o as THREE.Mesh).geometry?.attributes ?? {};
      for (const name of Object.keys(attributes).sort()) {
        const from = attributes[name]!.array;
        if (name === "position") points += from.length / 3;
        for (let i = 0; i < from.length; i++) sum = (sum * 31 + Math.round(from[i]! * 1000)) % 2147483647;
      }
    });
    return { points, sum };
  };
  // For trials: how much of the view a named thing covers, 0 to 1, from the corners of the box round it.
  hooks.coverOf = (name) => {
    const object = scene.getObjectByName(name);
    if (!object) return null;
    const box = new THREE.Box3().setFromObject(object);
    let x0 = 1;
    let x1 = -1;
    let y0 = 1;
    let y1 = -1;
    for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
      const p = new THREE.Vector3(x, y, z).project(camera);
      if (p.z > 1) continue;
      x0 = Math.min(x0, p.x);
      x1 = Math.max(x1, p.x);
      y0 = Math.min(y0, p.y);
      y1 = Math.max(y1, p.y);
    }
    const w = Math.max(0, Math.min(1, x1) - Math.max(-1, x0));
    const h = Math.max(0, Math.min(1, y1) - Math.max(-1, y0));
    return (w * h) / 4;
  };
  // For trials: how long one search takes over a pool of `size` worlds (the worlds here, copied), in ms, the middle of five.
  hooks.cyberspaceBench = (size, query) => {
    const base = catalog.entries;
    const many = Array.from({ length: size }, (_, i) => ({ ...base[i % base.length]!, id: `${base[i % base.length]!.id}#${i}` }));
    const times: number[] = [];
    for (let i = 0; i < 5; i++) {
      const t0 = performance.now();
      searchWorlds({ query, known: many.slice(0, 50), strangers: many.slice(50), includeStrangers: true });
      times.push(performance.now() - t0);
    }
    return times.sort((a, b) => a - b)[2]!;
  };

  // Read from this device only, before the walls go up: a world for adults or one with a single key's many is left out as
  // the lobby leaves them out, and nothing blocked passes buildDoors' strangersThrough.
  if (!catalog.policy.allowListOnly) {
    const kept = await loadPool().catch(() => ({ at: 0, events: [] }));
    if (kept.events.length) keptStrangers = buildCatalog(bundleJson as unknown as StarterBundle, kept.events, { followed, showStarter: settings.showStarter, operatorLists: loadOperatorLists() }).unlisted;
  }
  await buildDoors();
  // Test aid: ?aim=2 starts with the third door pointed at.
  const aimIndex = params.get("aim");
  if (aimIndex !== null) aimed = doors[Number(aimIndex)]?.entry.id ?? null;

  // Which way the visitor faces on arriving (spec §14.1). Back from a world:
  // the door they left through. Otherwise their own wall if it has doors, and
  // the suggestions if it doesn't, so nobody starts by facing empty frames.
  const left = readLeft();
  // Whether they left by this room's door or from the list: if the room has a door to where they went, they face it.
  const leftDoor = left ? doors.find((d) => d.entry.id === left.id) : undefined;
  if (leftDoor) {
    leftDoor.group.getWorldPosition(where);
    rig.rotation.y = Math.atan2(-where.x, -where.z);
    state.facing = "door";
  } else state.facing = "shortcuts";

  // Loaded again in Cyberspace, they are put back there once it stands (`standBack`); and never outside the room here.
  if (stood && !startsInCyberspace && Math.hypot(stood.x, stood.z) <= RADIUS + 0.5) {
    rig.position.x = stood.x;
    rig.position.z = stood.z;
    rig.rotation.y = THREE.MathUtils.degToRad(stood.yaw);
    state.facing = "as before";
  }
  // An upright phone lands in front of the Cyberspace door (arrival-turn.ts), and is turned a little, below. Only an
  // arrival facing the wall: not a refresh, nor the door they left by, nor a headset.
  phoneLanded = state.facing === "shortcuts" && !startsInCyberspace && !backToHeadset && !renderer.xr.isPresenting && innerWidth < innerHeight && matchMedia("(pointer: coarse)").matches;
  if (phoneLanded) {
    const at = phoneLanding(doorway.position);
    rig.position.x = at.x;
    rig.position.z = at.z;
  }
  // Where they arrived, for the places they may be stepped to if they join inside someone.
  arrivedAt = { x: rig.position.x, z: rig.position.z, yaw: THREE.MathUtils.radToDeg(rig.rotation.y) };
  const keepPlace = () => void (!places.pending && (!!cyber === startsInCyberspace ? stay : stayInTheOther).keep({ x: rig.position.x, z: rig.position.z, yaw: THREE.MathUtils.radToDeg(rig.rotation.y), headset: renderer.xr.isPresenting }));
  addEventListener("pagehide", keepPlace);
  setInterval(keepPlace, 1000);

  // A first visit gets one line on how a door is used, low in front of the
  // visitor, below the doors. It is never shown again once they have used one.
  let knowsDoors = true;
  try {
    knowsDoors = localStorage.getItem(USED_A_DOOR) === "1";
  } catch {
    /* storage unavailable: say nothing */
  }
  // For someone who hasn't been through a door yet. In a headset it is a sign in the room, kept the same size in
  // their view; on a flat screen it is said beside the controls, where it is never in the way of the doors.
  let hint: THREE.Sprite | null = null;
  if (!knowsDoors) {
    hint = textSprite("Point at a door and select it: pull the trigger or pinch.\nYou'll see where it leads before you go.", INK, 2.6);
    hint.position.set(-Math.sin(rig.rotation.y) * 3.4, 0.62, -Math.cos(rig.rotation.y) * 3.4);
    hint.userData.natural = hint.scale.clone();
    hint.visible = false;
    scene.add(hint);
    state.hint = true;
    setTimeout(() => {
      // A phone has no pointer to point: a tap, said as one (UX walk, 2026-12-16, item 5).
      // Where the mouse looks round, as a desk starts, every door is walked into; a click opens none but Cyberspace's, up close.
      const how = matchMedia("(pointer: coarse)").matches ? "Tap a door." : fps?.enabled ? "Walk into a door with W, A, S and D." : "Point at a door and click it.";
      if (!renderer.xr.isPresenting) controls.say(`${how} You'll see where it leads before you go.`);
    }, 2500);
  }

  // An upright phone arrives turned a little to the right, so the planet is in the picture beside the Cyberspace door
  // (arrival-turn.ts).
  let turnedFrom: { x: number; z: number; yaw: number } | null = null;
  let arrivalYaw: number | null = null;
  const turnForPhone = (): void => {
    const turn = arrivalTurn([rig.position.x, rig.position.z], doorEdges(doorway.position, doorway.rotation.y), halfAcross());
    rig.rotation.y = -THREE.MathUtils.degToRad(turn);
    arrivalYaw = rig.rotation.y;
    turnedFrom = { x: rig.position.x, z: rig.position.z, yaw: arrivalYaw };
    state.arrivalTurn = Math.round(turn * 10) / 10;
  };
  if (phoneLanded) {
    turnForPhone();
    // From their first touch the view is theirs.
    addEventListener("pointerdown", () => (turnedFrom = null), { capture: true, once: true });
    // In a headset they stand in the middle, facing the wall, as they always did, unless they had moved or turned
    // themselves. (The press on Enter VR is a touch too, so this goes by where they are, not by `turnedFrom`.)
    renderer.xr.addEventListener("sessionstart", () => {
      if (!cyber && rig.rotation.y === arrivalYaw) {
        rig.rotation.y = 0;
        if (arrivedAt && Math.hypot(rig.position.x - arrivedAt.x, rig.position.z - arrivedAt.z) < 0.05) rig.position.x = rig.position.z = 0;
      }
      turnedFrom = arrivalYaw = null;
    });
  }
  /** Joining the room's company can put them a step aside at once (the kit's presence): turned again for where they are now. */
  const keepPhoneTurn = (): void => {
    if (!turnedFrom) return;
    if (rig.rotation.y !== turnedFrom.yaw || cyber || places.pending) return void (turnedFrom = null);
    if (Math.hypot(rig.position.x - turnedFrom.x, rig.position.z - turnedFrom.z) > 0.3) return turnForPhone();
    turnedFrom.x = rig.position.x;
    turnedFrom.z = rig.position.z;
  };

  // --------------------------------------------------------- frames

  const accent = new THREE.Color(ACCENT);
  const started = performance.now();
  let lastT = 0;
  let wasBusy = false;
  const movedFrom = rig.position.clone();
  const floorY = rig.position.y;
  // Every program the first frame draws, made before it, while the canvas is still hidden: that frame made them itself,
  // 260–420 ms at a quarter of a laptop's speed (the performance session, 2026-12-15). The kit's `warmPrograms`: at most
  // 3 s; it never throws.
  await kitThree.warmPrograms(renderer, scene, camera);
  crossing.warm(renderer);
  if (startsInCyberspace) {
    void enterCyber();
    // It couldn't begin (something else holds the way): the room is what they see, so it is whole.
    if (!places.pending) {
      towardsCyber = false;
      if (inCyberRoom()) void presence.join(null).catch(() => {});
      standSurroundings();
      openingDone();
    }
  }
  const drawWorld = () => renderer.render(scene, camera);
  const includeHall = (gate: PortalGate, pane?: THREE.Object3D) => walkDoors.include(gate.group, pane);
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    ++departure;
    walkDoors.reset();
    if (places.pending) places.fail();
    else if (leaving) stayed();
  });
  renderer.setAnimationLoop((_time, frame) => {
    frameCount++;
    // How the visitor plays, said to the controls each frame, as the kit's own page and the template say it: what the
    // kit reads from it (the look editor leaves its card's small view out in a headset, where the body stands beside the
    // menu) follows the device. Without it, a headset was "casual" too.
    controls.setMoving(renderer.xr.isPresenting ? "headset" : currentForm() === "touch" ? "touch" : fps?.enabled ? "intense" : "casual");
    // Steps are made from how far the visitor was moved, not from how their head sways, and not while they are in the air.
    const movedBy = Math.hypot(rig.position.x - movedFrom.x, rig.position.z - movedFrom.z);
    if (state.ready && !jump.airborne) sounds.moved(movedBy);
    movedFrom.copy(rig.position);
    const t = (performance.now() - started) / 1000;
    const dt = Math.min(t - lastT, 0.1);
    lastT = t;
    // How fast they go over the ground, for the pointer; a step or a change of place is no speed.
    if (dt > 0 && movedBy < 0.5) rigSpeed += (movedBy / dt - rigSpeed) * Math.min(1, dt * 12);
    rig.position.y = floorY + jump.update(dt);
    xrInput.update(dt);
    panels!.update(t, dt);
    // A field of the menu's own is written in on the menu, with its keys under it. A keyboard for anything else and the
    // library's board come up where the console is: it steps aside for them.
    const busy = (panels!.keyboard.open && !panels!.keyboard.inMenu) || panels!.library.showing;
    if (busy && !wasBusy && !menuAsk.typing) xrConsole.setOpen(false);
    wasBusy = busy;
    crossing.update(t, dt);
    if (toTell && crossing.state === "none") {
      say(toTell, 8000);
      toTell = null;
    }
    if (doorway.visible) {
      cyberDoor.aimed = pointedNow === cyberDoor.target ? 1 : 0;
    }
    // Shut in the crossing's room, nobody else is in it with the visitor, wherever they happen to be standing.
    presence.setHidden(travelHeld());
    presence.update(dt);
    keepPhoneTurn();
    keepCyberTurn();
    aimUnderStars(frame);
    let pointed: Clickable | null = null;
    let hover: Spot | null = null;
    let going: readonly (readonly [number, number])[] | null = null;
    if (renderer.xr.isPresenting) {
      dragLook.update(dt, { walking: false, active: false });
      const menuOpen = xrConsole.open || panels!.keyboard.open || panels!.library.showing;
      const inRoom: (Clickable | null)[] = [];
      let again = false;
      const seen = handAim.update(dt, camera, {
        ray: (i) => rayFrom(controllers[i]!),
        // Asked only of a hand on nothing of the kit's, once a frame at most.
        world: (i) => {
          const found = scanRoom(undefined, again);
          again = true;
          const thing = (inRoom[i] = lit(found));
          // At the floor a press is a step, with nothing drawn there: anything the other hand is on comes before it.
          if (!thing) return { what: "floor" };
          // A tile beside a door says what it means and is never pressed: lit, with no line and no dot.
          if (thing.tile) return { what: "tile" };
          // The room's own buttons are pressed as a panel is, but stand in the room: like a door, they are not pointed
          // at past an open menu, on the move, or in a crossing.
          const press = pressOf("trigger", itemDoes() ? { ...found.hit, item: { hand: i === presence.holdingHand } } : found.hit);
          const quiet = menuOpen || travelHeld() || rigSpeed > kitThree.PRESS_POINTER.moving;
          return { what: "thing", hit: !quiet && kitThree.pointsTo({ press, menuOpen, speed: rigSpeed }) ? kitThree.lastHit(raycaster) : null };
        },
      });
      pointed = seen.on ? onMenu(seen.on) : seen.hand === null ? null : (inRoom[seen.hand] ?? null);
    } else {
      handAim.hide();
      // Game controls have the visitor's movement when they are on, and aim from the middle of the view.
      if (fps!.update(dt)) {
        ndc.set(0, 0);
        dragLook.update(dt, { walking: false, active: false });
      } else {
        walk(dt);
        stroll.update(dt);
        // Walking, by a tap or by the keys, brings the view back level.
        const keyed = ["KeyW", "KeyS", "KeyA", "KeyD", "ArrowUp", "ArrowDown"].some((k) => keys.has(k));
        dragLook.update(dt, { walking: stroll.going || keyed, active: true });
        // They face the way they walk, so a press ahead is a press where they are looking. Not while they are
        // turning the view themselves.
        if (stroll.going && !dragging) rig.rotation.y = stroll.face(rig.rotation.y, dt);
        if (keyed || keys.has("ArrowLeft") || keys.has("ArrowRight")) faceAtEnd = null;
        else if (faceAtEnd && !stroll.going && !dragging) {
          camera.getWorldPosition(headNow);
          // The way was blocked, or they were put somewhere else: that door isn't what is before them.
          if (Math.hypot(faceAtEnd[0] - headNow.x, faceAtEnd[1] - headNow.z) > kitThree.DOOR_REACH) faceAtEnd = null;
          else {
            const turned = turnTowards(rig.rotation.y, [headNow.x, headNow.z], faceAtEnd, dt, kitThree.FACE_RATE, controls.theme.motion);
            rig.rotation.y = turned.yaw;
            if (turned.done) faceAtEnd = null;
          }
        }
      }
      raycaster.setFromCamera(ndc, camera);
      pointed = under() ?? tappedTile;
      // The casual way, with a pointer that hovers: a ring on the floor where a press would take them. With a finger
      // there is nothing to hover with, so only where they are going is marked.
      if (!fps!.enabled && !dragging && !pointed && Math.abs(ndc.x) <= 1 && Math.abs(ndc.y) <= 1 && currentForm() !== "touch") {
        const led = floorLed();
        hover = led ? (stroll.led(led.to, led.whole).at(-1) ?? null) : null;
      }
      going = fps!.enabled ? null : stroll.path;
    }
    camera.getWorldPosition(headNow);
    // What is pointed at, for a doorway's glow: a hall's in Cyberspace, and the Room's own door to it.
    pointedNow = pointed?.mesh ?? null;
    pointedAll = pointed;
    walkDoors.begin();
    if (cyber) cyber.update(dt, headNow, includeHall);
    else {
      walkDoors.include(doorway);
      for (const d of doors) walkDoors.include(d.group, d.water);
    }
    const decision = state.ready && !travelHeld() ? walkDoors.sample(headNow, dt) : null;
    if (decision) {
      const gate = decision.commit ?? decision.contact;
      crossing.preview(decision, gate ? walkDoors.match(gate) ?? undefined : undefined);
      if (decision.active === doorway.uuid) cyberDoor.aimed = Math.max(cyberDoor.aimed, decision.mix);
      else if (cyber && decision.active) cyber.approach(decision.active, decision.mix);
      const contact = decision.commit;
      const binding = contact && walkDoors.match(contact);
      if (contact && binding) {
        if (binding.target === "cyberspace") void enterCyber(contact.side);
        else void visitEntry({ ...binding.target, how: "walked", contact });
      }
    }
    if (doorway.visible) cyberDoor.update(t, dt);
    marks.update({ hover, from: [headNow.x, headNow.z], path: going, t });
    if (aimed) pointed = clickables.find((c) => c.door?.entry.id === aimed && c.mesh === c.door.view) ?? pointed;
    // Moving the intense way, the pointer's picture is the kit's to hide: the middle of the view is what points.
    if (renderer.xr.isPresenting || !fps!.enabled) renderer.domElement.style.cursor = pointed ? "pointer" : "grab";
    const hovered = pointed?.door ?? null;
    const tile = pointed?.tile ?? null;
    // The tile pointed at is drawn brighter, and in a headset says what it means in front of its door.
    for (const d of doors) d.offers?.point(tile && d === hovered ? tile : null, renderer.xr.isPresenting);
    const key = pointed ? `${hovered?.entry.id ?? ""}|${pointed.say}|${tile?.id ?? ""}` : null;
    if (key !== state.pointed) {
      state.pointed = key;
      state.hovered = tile ? null : (hovered?.entry.id ?? null);
      if (pointed?.say) controls.setTarget(pointed.say);
      // On a flat screen what a tile means goes in the card over the controls, never on a sign in front of the door.
      else if (tile && hovered) controls.setTarget(`${tile.name}: ${hovered.entry.world.title}`, [tile.words]);
      else if (hovered) {
        const w = hovered.entry.world;
        const host = hostParts(w.url);
        // Beside the controls, at a size that doesn't depend on where the visitor stands: what it is, why it is
        // here, and how to go.
        const rated = ratingWords(tallies.get(hovered.entry.id), !!signedInKey);
        controls.setTarget(`${w.title}, at ${host.prefix}${host.domain}`, [w.summary ?? "", hovered.why, ...(rated ? [`Rated ${rated}`] : []), fps?.enabled ? "Walk in to visit" : "Click, or walk in, to visit"]);
      } else controls.setTarget("");
    }
    if (hint) {
      hint.visible = renderer.xr.isPresenting;
      if (hint.visible) hint.scale.copy(hint.userData.natural as THREE.Vector3).multiplyScalar(viewScale(hint.getWorldPosition(signAt).distanceTo(camera.getWorldPosition(eyeAt)), { at: 3.4, least: 0.3, most: 1.3 }));
    }
    // The door they are standing at, if any: the nearest within a few steps. Its tag shows, and on a flat screen
    // the controls offer the same thing. In a headset a door pointed at from further off shows its tag too.
    camera.getWorldPosition(eyeAt);
    let nearest: Door | null = null;
    let nearestFar = KEEP_NEAR;
    for (const d of doors) {
      // Where the door is in the room: its wall is turned, so its own place on the wall isn't that.
      d.group.getWorldPosition(signAt);
      const far = Math.hypot(signAt.x - eyeAt.x, signAt.z - eyeAt.z);
      if (far < nearestFar) {
        nearestFar = far;
        nearest = d;
      }
    }
    if (!cyber) poseBlanks(eyeAt, dt);
    // In Cyberspace the doorways are the halls': the nearest within a few steps is what the bar's Save is about.
    const nearHall = cyber?.nearDoor(eyeAt) ?? null;
    const standingAt: AtDoor | null = cyber ? (nearHall ? { entry: nearHall, wall: isSaved(saved, nearHall.id) ? "shortcuts" : "suggested" } : null) : nearest;
    if (standingAt?.entry.id !== atDoor?.entry.id || standingAt?.wall !== atDoor?.wall) {
      atDoor = standingAt;
      state.atDoor = standingAt?.entry.id ?? null;
    }
    for (const d of doors) {
      const offered = d === atDoor || (renderer.xr.isPresenting && d.hover > 0.5) || pointed?.mesh === d.keep;
      d.shown += ((offered ? 1 : 0) - d.shown) * Math.min(1, dt * 9);
      d.keep.visible = d.shown > 0.03;
      (d.keep.material as THREE.MeshBasicMaterial).opacity = d.shown;
      // A door answers to being pointed at; its button answers on its own.
      const onDoor = pointed?.door === d && pointed.mesh === d.view;
      d.hover += ((onDoor ? 1 : 0) - d.hover) * Math.min(1, dt * 12);
      d.metal.tick(t);
      d.metal.aim(decision?.active === d.group.uuid ? Math.max(d.hover, decision.mix) : d.hover);
      // The sign in the world is a headset's. It keeps its size in the view, and steps aside when the visitor
      // is at the door itself.
      const away = d.info.visible || onDoor ? d.info.getWorldPosition(signAt).distanceTo(camera.getWorldPosition(eyeAt)) : 0;
      d.info.visible = d.hover > 0.5 && renderer.xr.isPresenting && away > 0.9;
      if (d.info.visible) d.info.scale.copy(d.info.userData.natural as THREE.Vector3).multiplyScalar(viewScale(away, { at: 6, least: 0.16, most: 1.1 }));
    }
    for (const c of clickables) if (c.mesh && c.mesh !== c.door?.view && !light(c.mesh, c === pointed)) c.mesh.scale.setScalar(c === pointed ? 1.12 : 1);
    if (toast && performance.now() > toastUntil) {
      camera.remove(toast);
      toast.material.map?.dispose();
      toast.material.dispose();
      toast = null;
      state.cardUp = null;
    }
    xrConsole.aim(pointed?.onConsole ?? null);
    crossing.aim(pointed?.onCard ?? null);
    panels!.aim(pointed?.onPanel ?? null);
    // Away from the Agents tab, by another tab or the menu closed: coming back asks for a panel that didn't come again.
    if (failedAgents && !(xrConsole.open && xrConsole.section === "agents")) failedAgents = false;
    xrAgents?.tick();
    xrConsole.update(dt, camera, renderer.xr.isPresenting);
    // The console's own button sits where a keyboard of its own comes up, and shows through it: away while typing there.
    if (panels!.keyboard.open && !panels!.keyboard.inMenu) xrConsole.group.visible = false;
    furniture.update(t, dt);
    surroundings?.update(t);
    // Their body beside the headset's menu while "Your look" is open there; nothing otherwise.
    lookBeside?.update(dt, xrConsole, camera, floorY);
    presence.setTransit(travelHeld() || crossing.frameMode() === "cover");
    presence.maskDoors(walkDoors.surfaces);
    if (!firstPicture.info.by) makeWay();
    crossing.renderFrame(renderer, drawWorld);
    // A picture of the place itself: not the crossing over it, nor Cyberspace while it is still being made ready.
    if (!firstPicture.info.by) firstPicture.drew(!travelHeld() && renderer.domElement.style.visibility !== "hidden" && (cyber ? cyber.group.visible : !startsInCyberspace));
  });
  // Coming home, the visitor steps out of the same room they left the world in, facing the door they went through.
  if (cameBack && !startsInCyberspace) {
    camera.updateMatrixWorld(true);
    crossing.arrive({ title: "BitPortal", address: location.host, hold: () => offered });
  }
  // What they came for is put in front of them once the crossing's room has opened.
  if (cameForLook || cameToSignIn || cameForAgents) {
    const wait = setInterval(() => {
      if (crossing.state !== "none") return;
      clearInterval(wait);
      if (cameForLook) you.openLook();
      else if (cameForAgents) {
        // In a headset, its menu too, on Agents: now, or once the session they came home in has started.
        const show = (): void => {
          hud.setOpen(true, "agents");
          // The kit's word for its headset menu: open, on this tab (its console's `show:`).
          if (renderer.xr.isPresenting) controls.signal("show:agents");
        };
        show();
        if (!renderer.xr.isPresenting) {
          const once = (): void => {
            renderer.xr.removeEventListener("sessionstart", once);
            setTimeout(show, 0);
          };
          renderer.xr.addEventListener("sessionstart", once);
        }
      } else if (pressedSignIn && !knownSignedIn()) void signInOnArrival();
      else openYou();
    }, 200);
  }
  state.ready = true;
  if (!startsInCyberspace) {
    tellArrival("room", true);
    openingDone();
  }
  roomOpened();
  // What people thought of these places, behind the room: nothing waits for it.
  void refreshRatings();

  // Newer announcements from relays, after the bundled set is on screen.
  try {
    // Whoever announced a world the operators listed is asked too, or a listed world nobody here has heard from stays missing.
    const listed = [...catalog.allowed].map((id) => id.split(":")[1] ?? "").filter(Boolean);
    const authors = [...new Set([catalog.curator.pubkey, ...INSTANCE.operators, ...listed, ...followedAuthors(followed), ...catalog.entries.map((e) => e.event.pubkey), ...saved.map((x) => x.event.pubkey)])].slice(0, 400);
    const [res, lists] = await Promise.all([
      queryRelays(settings.relays, { kinds: [WORLD_KIND, CURATION_SET_KIND], authors, limit: 400 }, 4000),
      // The operators' own lists, by name: their allow lists and their block lists.
      askLists(),
    ]);
    relayEventsHere = res.events;
    const blocksBefore = roomAccess().hash;
    // Kept for the next visit (`bitportal:access`): a blocked world doesn't come back while relays are slow.
    accessEvents = keepAccess(lists);
    refusedItems = itemsRefused(roomAccess());
    state.listsUnread = denyUnread(roomAccess()).map((l) => l.d.split(":")[2]);
    const fresherLists = refreshFollowed(followed, res.events);
    if (fresherLists !== followed) {
      followed = fresherLists;
      storeFollowed(followed);
    }
    const shown = () => JSON.stringify([catalog.entries.map((e) => [e.id, e.event.id]), saved.map((x) => x.event.id)]);
    const before = shown();
    catalog = makeCatalog(res.events);
    storeOperatorLists(catalog.operatorLists);
    if (catalog.operatorLists.length) {
      // The operators' lists may name worlds this page only now knows to ask about.
      const more = [...new Set([...catalog.allowed].map((id) => id.split(":")[1] ?? "").filter((k) => k && !authors.includes(k)))].slice(0, 200);
      if (more.length) catalog = makeCatalog([...res.events, ...(await queryRelays(settings.relays, { kinds: [WORLD_KIND], authors: more, limit: 400 }, 4000)).events]);
    }
    const fresher = refreshSaved(saved, res.events);
    if (fresher !== saved) keep(fresher);
    if (before !== shown() || blocksBefore !== roomAccess().hash) {
      await buildDoors();
      void refreshRatings();
      // Cyberspace too, if they are in it (set by its own way in, which this function can't see).
      const inCyber = cyber as Cyberspace | null;
      if (inCyber) {
        await inCyber.search();
        await inCyber.feedChanged();
      }
    }
    state.relays = Object.values(res.relays).filter((x) => x === "eose").length;
  } catch (e) {
    // The bundled set stands; the operators' lists are read, and the walls made again through them, on their own below.
    console.warn("BitPortal: reading newer announcements from relays failed; the bundled set stands", e);
  }
  // Until the operators' block lists are read, strangers' worlds are held (src/shared/access-lists.ts, `denyRead`):
  // asked again, a little less often each time, and everything that shows worlds is made again once they are.
  listsChanged = async () => {
    await buildDoors();
    const inCyber = cyber as Cyberspace | null;
    if (inCyber) {
      await inCyber.search();
      await inCyber.feedChanged();
    }
  };
  void readListsUntilRead();
}

void start().catch((e) => {
  openingFault();
  // Still a fault nobody caught, for the console and the visitor's own log.
  throw e;
});
