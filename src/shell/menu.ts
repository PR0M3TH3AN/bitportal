/**
 * The visitor's menu, drawn by the page that keeps the screen (NSWP docs/plans/the-clients-menu.md; protocol
 * "The client has the menu"). One menu, the visitor's own, above whatever world is in the frame: it doesn't change
 * at a door, and what plays in it (their own music) doesn't stop at one.
 *
 * Everything here is the kit's, from this site's own vendored copy (`nswp-sdk/menu`): the menu, the words between
 * this page and the frame, the limits a world's words are held to, and the visitor's own rows. This file says only
 * what is BitPortal's: where Home is, whose panel signs a visitor in, and where their sounds are kept.
 *
 * - **A world that speaks the menu's words** is answered that this page has the menu, and draws none itself.
 * - **A page that doesn't** (a world on an older kit; for now this site's own room and Airlock) keeps its own menu,
 *   and this page draws nothing over it.
 * - **Nothing of the visitor's own tabs is ever said down.** A world is told their settings, and their presses on
 *   the rows it described.
 *
 * It is loaded after the frame has been sent on its way, so a place is never slower to come up for it.
 */
import { followSwitch, SHARE } from "../shared/usage-words.js";
import { LOG_SWITCH } from "../shared/debug/switch.js";
import { faultLog } from "./fault-log.js";
import { SHELL_WORLDS } from "../shared/shell.js";
import { addDeskControls, addSoundControls, addWavlakeControls, arriveWith, askDeskMoving, changeSettings, chatSwitch, unseenSwitch, createSounds, deskMovingSwitch, helpWords, modelsSwitch, mountMenu, picturesSwitch, portBelow, signInRows, watchEscape, type MenuBelow, type Sounds, type TravelSettings } from "nswp-sdk/menu";
import { sameKeyOnly } from "./same-key.js";
import type { MenuRoomWord } from "@nswp/core";
import { MAIN_PLACE_TITLE } from "../shared/main-place.js";
import { isMenuKey } from "../shared/menu-keys.js";
import { keepOpen, leavingOnPurpose } from "nswp-sdk/keep-open";
import { createControls } from "nswp-sdk/ui";
import { goesAsGuest, goMode, inlineLook, loadLook } from "../shared/look.js";
import { ownPlaceRenewed, sayNewer } from "../shared/newer-said.js";
import { familyOf, knownGuest, knownSignedIn, onSignedInChange } from "../shared/session.js";
import { INTENSE_KEY, PINNED_ITEMS_KEY } from "../shared/prefs.js";
import { loadSettings } from "../shared/settings.js";
import { conversationSignals } from "./conversation.js";
import { addShellBag } from "./bag.js";
import { framedPictures, type FramedPictures } from "./bag-pictures.js";
import { keepReport, keptReport, shellSettings, storage } from "./settings.js";
import { asOurOwn, inOurOwnWords } from "./own-labels.js";
import { computersOf, loadComputers } from "../shared/computers.js";
import { createComputersWindow } from "./computers-window.js";
import type { HomeAgentsOptions } from "../shared/agents-home.js";
import { laterAgents } from "../shared/agents-later.js";
import { agentsMe } from "../shared/agents-me.js";
import type { PanelMode } from "./panel.js";
import { oneLine } from "../shared/one-line.js";

/** Seconds a place stands in sight before BitAgents is fetched for somebody who hasn't asked for it. */
const STANDS_AFTER = 3;

export interface ShellMenuOptions {
  /** Whether a place is in sight in the frame, with nothing over it that says it is opening. */
  standing(): boolean;
  bindUsage?(input: HTMLInputElement, note?: HTMLElement): (() => void) | undefined;
  /**
   * They have opened the menu, or switched counting on in it, by a press of their own, at a desk or on a phone: what is counted may be told now, with
   * its switch, to whoever wasn't yet (main.ts). `box` is the View row's own, bound already.
   */
  tellCounts?(box: HTMLInputElement): void;
  /** Where the daily totals of how messages to their agents end go (agents-home.ts). */
  agentsCounts?: HomeAgentsOptions["counts"];
  /** This page's own fault log, for the kit's rows in Help (fault-log.ts). */
  log: Parameters<typeof faultLog>[0];
  /** The frame every place is shown in. */
  view: HTMLIFrameElement;
  /** Words from the frame, as this page hears them. Whatever the frame said before this was made is said again. */
  hear: { addEventListener(type: "message", fn: (e: MessageEvent) => void): void; removeEventListener(type: "message", fn: (e: MessageEvent) => void): void };
  /** Whether the frame's first page had finished loading before this was made. */
  loaded: boolean;
  /** The sign-in address's host, as a visitor reads it. */
  signInHost: string;
  /** Show the sign-in address's panel for the place at `origin`, which the visitor has just pressed for. */
  openPanel(origin: string, mode: PanelMode): void;
  /** Whether the panel is up. */
  panelOpen(): boolean;
  /** Your computers have come up over the place in the frame, or gone. */
  computersChanged?(): void;
  /** Send the frame to the room, whatever is in it. */
  goHome(): void;
  /** Send the frame to the main place, Cyberspace, whatever is in it. */
  goMain(): void;
  /** Whether the place in the frame is the room itself: this site's own, and home already. */
  atRoom(): boolean;
  /**
   * The frame has left a place: what that place last reported of its room (joined, the microphone), as this menu drew
   * it, or null where it reported none. For this page's own record of the room, for the next world (room-record.ts).
   */
  leftPlace?(room: SeenRoom | null): void;
  /** What this page says of the room to the place now in the frame, in its first word (main.ts, `roomFor`). */
  roomWord?(place: { origin: string; path: string }): MenuRoomWord | null;
  /** The microphone, lent to the frame at the visitor's own press (main.ts, `lendMic`): the kit's `portBelow` `mic`. */
  mic?: { lent(): boolean; lend(): void };
  /**
   * The first place was opened to show the visitor something (the landing's Sign in, `/walk/#you`): the desk's "How
   * you move" waits for the next place, so it doesn't push that aside (`cameFor`).
   */
  cameFor?: boolean;
}

/**
 * Whether an address of this site's own was opened to show the visitor something at once: who they are (`#you`, the
 * landing's Sign in), their look, or their agents. The room opens its menu on that, and nothing should cover it.
 */
export function cameFor(path: string): boolean {
  if (!path.startsWith("/walk/")) return false;
  const hash = path.split("#")[1] ?? "";
  return hash.split("&").some((part) => part === "you" || part === "look" || part === "agents");
}

/** A place's room as it reports it (the kit's `MenuState.room`): joined, the microphone, how many. */
type SeenRoom = NonNullable<MenuBelow["world"]>["state"]["room"];

export interface ShellMenu {
  /** Whether the sheet is up. */
  readonly open: boolean;
  /** Whether the chat is up. */
  readonly chatUp: boolean;
  /** The menu's messages in sight ("You are in the room"). They go by themselves. */
  readonly messages: readonly Element[];
  /** How far down the menu's own parts at the top reach between two sides of the view (the bar is there on some phones), in pixels. */
  topTaken(left: number, right: number): number;
  /** Whether this page is drawing the menu for the place in the frame. */
  readonly shown: boolean;
  /**
   * A new place has come into the frame and said so: the sheet is put away, so nothing of the menu is over what the
   * place shows first (the Airlock's question least of all), and the place has the keys as it arrives. Called when
   * the place says `here`, which it does once, as its script starts. Not when the frame's page has finished
   * loading: that can be many seconds later on a slow line, by when the visitor may have the sheet open in the new
   * place, and it would close under their hand (found by this page's trial on a busy machine, 2026-11-23).
   */
  arrived(origin: string): void;
  /**
   * The sign-in address's panel has gone. Where it was asked for from the sheet, the sheet comes back up on the tab
   * it was on, as a world's own menu does (the owner, 2026-11-25: "Yes"). Says whether it did: the keys are then the
   * menu's, and not given to the frame.
   */
  panelClosed(): boolean;
  /** Whether your computers are on the screen, over the place in the frame. */
  computersUp(): boolean;
  /** Whether this page may be loaded again at their press on Refresh, with what is kept over it (the chat's words) kept now. */
  mayRenew(): boolean;
  /**
   * The place's own row, pressed in the sheet, has asked for the panel (the room's "Sign in, at …", say): the sheet
   * goes, as it does for the menu's own rows, and comes back up on You when the panel goes. Every row that asks for
   * the panel is on You or beside a line that says so.
   */
  aside(): void;
  /** This page is going by a way out of its own: the browser isn't to ask first, though a round is being played. */
  leaving(): void;
  /** The place being opened, named at the head of the menu in place of the one they left, until it is up; then null. */
  opening(place: { name: string; address: string } | null): void;
  readonly below: MenuBelow;
  /** Their agents, as the menu's tab has them, and the menu's element, whose colours are the menu's: for the window over a world (comment-window.ts). */
  readonly agents: ReturnType<typeof laterAgents>["agents"];
  /** Fetch them now, where they haven't come yet: whether they are here. */
  agentsCome(): Promise<boolean>;
  readonly look: Element;
  /** A headset is presenting: the world draws all there is. */
  headset(): boolean;
  /** Something is in front of them that a window mustn't stand over: a headset, BitLogin's question, their computers, a notice. */
  busy(): boolean;
  /** The sheet goes, and nothing brings it back up. */
  down(): void;
}

/** BitLogin's question in the VR way: the kit's `VR_ASKS_TAB`, as a page below describes it. */
const ASKS_TAB = "bl-asks";
/**
 * Whether a page below may have its "BitLogin asks" taken as BitLogin's question: only this site's own pages and its
 * family's (the same registrable domain, by the kit's reading of an address, `familyOf`), since BitLogin gives the
 * VR way to a family or a site it knows and nobody else. Anywhere else `bl-asks` is a world's tab like any other: it
 * is never put first and never raises the sheet, or a stranger's page could pop the menu with its own words in it.
 */
export function asksTrusted(origin: string | null | undefined, here: string): boolean {
  if (!origin) return false;
  if (origin === here) return true;
  const ours = familyOf(here);
  return ours !== null && familyOf(origin) === ours;
}
/** The least time between two raisings of the sheet for a question: a family page that misbehaves can't hold it up. */
export const ASKS_GAP_MS = 5000;
/** Whether the sheet may be raised for a question now: at most once in `ASKS_GAP_MS`. */
export function asksRaiser(now: () => number = () => Date.now()): () => boolean {
  let last = -Infinity;
  return () => {
    const t = now();
    if (t - last < ASKS_GAP_MS) return false;
    last = t;
    return true;
  };
}
/**
 * The visitor's HUD the same in every world (the owner, 2026-11-30: "all worlds should have the same HUD with user
 * pinned items traveling across worlds seamlessly"). The kit draws that itself now (NSWP PR 711): a world that says
 * "quiet" is drawn "full", with the title card, the bar and "Keep this tab on your bar", and is drawn quiet only
 * while a round is being played there (`playing`); "hidden" stays hidden. So a world's view is drawn as the kit gives it.
 *
 * A page of this site's own (`ours`: the origin the browser reported for it is this page's, exactly) is drawn at the
 * level it chose (`level`): the Airlock says "quiet" on purpose, and is one small mark over its panel.
 */
export function sameHud<V extends { presence: string; level?: string }>(view: V, ours = false): V {
  return ours && view.level && view.level !== view.presence ? { ...view, presence: view.level } : view;
}
/** The view with BitLogin's question first among the tabs, where there is one and it is trusted (`asksTrusted`). */
export function asksFirst<V extends { sections: readonly { id: string }[] }>(view: V, trusted = true): V {
  if (!trusted) return view;
  const i = view.sections.findIndex((s) => s.id === ASKS_TAB);
  if (i <= 0) return view;
  const sections = [...view.sections];
  const [asks] = sections.splice(i, 1);
  return { ...view, sections: [asks!, ...sections] };
}

/**
 * The last answer again while what it was made from is the same, each argument by identity: the menu asks for its view
 * at every redraw, and a world's view comes as the same object until the world says something new (the performance
 * session, 2026-12-15: four or five redraws in the first seconds, each making the view anew).
 */
export function sameAsLast<A extends readonly unknown[], R>(make: (...args: A) => R): (...args: A) => R {
  let last: { args: A; made: R } | null = null;
  return (...args: A): R => {
    if (last && last.args.length === args.length && last.args.every((a, i) => a === args[i])) return last.made;
    const made = make(...args);
    last = { args, made };
    return made;
  };
}

/**
 * Messages kept back while `busy`, and said in their order once it isn't. This page draws its messages above the frame,
 * so over a note open inside it they covered the note's words and its button on a narrow screen (2026-12-21).
 */
export function saidAfter<A extends unknown[]>(say: (...a: A) => void, busy: () => boolean, every = 200): (...a: A) => void {
  const waiting: A[] = [];
  const next = (): void => {
    if (busy()) return void setTimeout(next, every);
    for (const a of waiting.splice(0)) say(...a);
  };
  return (...a) => {
    if (!waiting.length && !busy()) return say(...a);
    if (waiting.push(a) === 1) setTimeout(next, every);
  };
}

export function startMenu(o: ShellMenuOptions): ShellMenu {
  // Before any part of the kit starts here: what a world last reported is what each begins from. The kit cleans
  // it as it cleans a link's settings, so nothing kept here can turn on what a link couldn't.
  arriveWith({ ...keptReport(storage()), intense: shellSettings().intense });
  // The visitor's own tabs. Display comes with the controls.
  const controls = createControls({ title: "BitPortal" });
  // Made further down, once there are controls to hang its rows on; asked for before then, nothing is playing.
  let sounds: Sounds | null = null;
  const below = portBelow(o.view, {
    controls,
    hear: o.hear,
    loaded: o.loaded,
    // Following and Messages are still a world's to fill, until this page runs them itself (the plan's step 3).
    also: ["following", "messages"],
    // Whether the visitor's own music is playing here: a world is told, and steps its own music back so the two
    // aren't heard on top of one another. Nothing of the music itself is said.
    playing: () => sounds?.jukebox.playing ?? false,
    // The same reader the page's first file answered a place with (settings.ts): the two can't differ.
    settings: () => shellSettings(),
    // This page's own fault log, one with the world's in Help (fault-log.ts). Only a site of ours is handed it in a
    // headset, or can clear it or turn it off there.
    log: faultLog(o.log, () => localStorage, (origin) => origin === location.origin || SHELL_WORLDS.includes(origin)),
    // A world's headset report: taken as the visitor's own in this page, and kept.
    onReported: (settings) => {
      changeSettings(settings);
      keepReport(settings, storage());
    },
    // The microphone's carry, said in each page's first word: the same this page's first file said to it (main.ts),
    // taken once for each place, never from a link (protocol/02-doors.md, "Staying joined").
    room: (place) => o.roomWord?.(place) ?? null,
    // The first press of Mic in a world whose frame wasn't handed the microphone (kit 0.131.0): lent only at the
    // visitor's own press, which the kit checks by this page's user activation.
    ...(o.mic ? { mic: o.mic } : {}),
    // Their look goes with them to every world (protocol/05-looks.md, "Your look goes with you"; the orchestrator's
    // ruling of 2026-12-04): their kept look, inline, unless they go plain, which says so (`null`); nothing where they
    // have none. This page's own record, never a world's word. A later word wins in the world, so the first file's
    // earlier answer, which loads nothing of who they are, needn't carry it.
    look: () => {
      if (goMode() === "plain") return { look: null };
      const kept = loadLook();
      return kept ? { look: inlineLook(kept) } : undefined;
    },
    home: (left) => {
      // A page of this site's own (the Airlock) holds nothing of theirs to leave behind.
      if (left && below.origin !== location.origin) controls.say("You are home", "What was in your hand was left behind: the place you were in didn't answer.");
      o.goHome();
    },
  });
  // Not over the first visit's note (shared/notice.ts), which only this site's own pages have: another site's page in
  // the frame can't be read from here, and holds nothing back. Held where they are drawn, so it is the room's own words
  // too, which never pass through `controls.say` here.
  const noteOpen = (): boolean => {
    // Not even asked of another site's page: the answer is always nothing, and WebKit reports each asking as an error.
    if (below.origin && below.origin !== location.origin) return false;
    try {
      return !!o.view.contentDocument?.querySelector("dialog.notice[open]");
    } catch {
      return false;
    }
  };
  // The room as the place in the frame last reported it, and as this menu drew it: what it showed is what this page
  // saw, kept while the place's description is up and through the moment the frame leaves it.
  let roomSeen: SeenRoom | null = null;
  below.onChange(() => {
    if (below.world) roomSeen = below.world.state.room;
  });
  const presenting = (): boolean => !!below.world?.state.headset.presenting;
  const worldFills = (tab: string): boolean => !!below.world?.sections.some((s) => s.id === tab);

  // Travel: the way home is the visitor's own, in every world, and a guarantee: the world is asked to go, carrying
  // what they carry, and if it hasn't in a moment this page takes them home itself.
  // Not shown in the room, which is home.
  // The main place first, Cyberspace (src/shared/main-place.ts), with the kit's id `main` so it leads the bar too: from
  // any world, straight there. Not shown on the room's own pages, which draw their own (in Cyberspace, none: they are
  // there). Over a world it is the client's own row: since kit 0.125.0 a world under a client that has the menu leaves
  // its own `main` row out, as it does its Home, so this is the one, and it stands first.
  controls.add({ id: "main", section: "travel", icon: "door", label: `Go to ${MAIN_PLACE_TITLE}`, short: MAIN_PLACE_TITLE, hotbar: true, hidden: () => o.atRoom(), act: () => o.goMain() });
  // Home is your room, its own place (the owner, 2026-12-16), and the row says so, as the room's own does in Cyberspace.
  controls.add({ id: "home", section: "travel", icon: "home", label: "Home: your room", short: "Home", hotbar: true, hidden: () => o.atRoom(), act: () => below.leave() });

  // You: signing in to the world in the frame, and out of it, in the menu's own words from the facts the world says.
  // Signing in is the sign-in address's own panel, shown by this page for that world and nobody else.
  /** The tab the sheet was on when a panel was asked for from it: it comes back up there when the panel goes. */
  let asideFor: string | null = null;
  const ask = (mode: PanelMode, tab = "you"): void => {
    if (!below.origin) return;
    // The panel is drawn above the sheet, and nothing of the menu may sit under a press in it: the sheet goes first,
    // and comes back up on its tab when the panel goes (`panelClosed`). Every row that asks for the panel is on You.
    asideFor = menu.open ? tab : null;
    menu.setOpen(false);
    o.openPanel(below.origin, mode);
  };
  // A page of this site's own that fills You itself (the room: signing in to BitPortal, their account, how they
  // look) has those rows of its own there, and this page adds none beside them.
  const filledBelow = (tab: string): boolean => below.origin === location.origin && worldFills(tab);
  // The kit's rows for a world's sign-in, for a world: the room says its own, with one way out.
  controls.add(...signInRows(below, { ask: () => ask("ask") }).map((row) => ({ ...row, hidden: () => filledBelow("you") || !!(typeof row.hidden === "function" ? row.hidden() : row.hidden) })));
  controls.add(
    // A guest's own press, over any world (BitLogin docs/guest-accounts.md G6): the guest's account made to last.
    { id: "secure", section: "you", icon: "key", tone: "primary", label: "Secure this account", short: "Secure", hidden: () => filledBelow("you") || !!knownSignedIn() || !knownGuest(), act: () => ask("secure") },
    { id: "account", section: "you", icon: "key", label: `Your account, at ${o.signInHost}`, short: "Account", hidden: () => filledBelow("you"), act: () => ask("account") },
    { id: "files", section: "you", icon: "list", label: `Your files, at ${o.signInHost}`, short: "Files", hidden: () => filledBelow("you"), act: () => ask("files") },
    // Until Files and Wallet are tabs of their own (NSWP docs/plans/files-money-and-agents-everywhere.md).
    { id: "wallet", section: "you", icon: "coin", label: `Your wallet, at ${o.signInHost}`, short: "Wallet", hidden: () => filledBelow("you"), act: () => ask("wallet") },
    { id: "library", section: "you", icon: "save", label: `Your purchases, at ${o.signInHost}`, short: "Purchases", hidden: () => filledBelow("you"), act: () => ask("library") },
  );

  // The rows that change a setting the visitor carries from world to world are this page's, wherever they stand:
  // look speed (Moving), how wide they see (View), how they move at a desk, and the switches for people's pictures,
  // people's own models (People) and what people write (Room), shown where the world fills that tab.
  addDeskControls(controls, { presenting });
  // How they move at a desk: kept under the name the room keeps it by, so one choice is theirs in the room and over
  // every world, and the one reader of the settings this page says (settings.ts) reads it there.
  // Native View preference, never a pinned action, DOM overlay or a setting sent to a world.
  const usage = document.createElement("input");
  usage.type = "checkbox";
  const usageNote = document.createElement("p");
  const usageBound = !!o.bindUsage?.(usage, usageNote);
  if (usageBound) {
    followSwitch(usage, () => controls.add());
    controls.add({
      id: "portal-usage-totals", section: "view", label: SHARE, detail: () => usageNote.textContent ?? "",
      on: () => usage.checked,
      act() {
        if (usage.disabled) return controls.say(usageNote.textContent || "This can’t be changed here.");
        usage.checked = !usage.checked;
        usage.dispatchEvent(new Event("change"));
        controls.say(usage.checked ? "Sharing usage totals" : "Usage totals off");
        // Whoever was never told what is counted is told now: nothing is counted before that. In a headset nobody would
        // see it: then as they next open the menu out of it.
        if (usage.checked && !presenting()) o.tellCounts?.(usage);
      },
    });
  }
  controls.add(deskMovingSwitch(controls, { presenting, keep: INTENSE_KEY }));
  controls.add({ ...picturesSwitch(controls), hidden: () => !worldFills("people") }, { ...modelsSwitch(controls), hidden: () => !worldFills("people") }, { ...chatSwitch((text) => controls.say(...oneLine(text))), hidden: () => !worldFills("room") });
  // "Arrive unseen", the client's own row in Room (kit 0.132.0): how they arrive in the next world, so it is shown over
  // every world, one with no room of its own included; not over a page between places (the Airlock, quiet: its sheet
  // is the way home and the visitor's own tabs only). Said both ways in this page's word (prefs.ts).
  controls.add({ ...unseenSwitch((text) => controls.say(...oneLine(text))), hidden: () => !below.speaks || below.world?.level === "quiet" });

  // Bag: theirs, over a world where they are named (bag.ts).
  // Who they are is this browser's own note of who is signed in to BitPortal, kept by this site: read, with
  // nothing loaded and nothing asked. Someone going about as a guest is nobody here either.
  // Each thing is drawn as itself by a page this one frames unseen, only while the sheet is open and never in a
  // headset (bag-pictures.ts). `sheetOpen` is filled in below, once the menu is mounted.
  let sheetOpen = (): boolean => false;
  const pictures: FramedPictures = framedPictures({ open: () => sheetOpen(), presenting });
  // Whose bag: who is signed in to BitPortal, or, where nobody is, this browser's guest account (BitLogin's).
  const bagKey = (): string | null => {
    const known = knownSignedIn()?.pubkey ?? null;
    return known ? (goesAsGuest() ? null : known) : knownGuest();
  };
  addShellBag({ controls, below, signedIn: bagKey, relays: loadSettings().relays, previews: pictures });
  // The things kept on their bar are changed in the room's own Bag, a page of this site's own, which keeps them where
  // this page reads them: the browser says when, and the Bag here is told, so its bar has them at once.
  addEventListener("storage", (e: StorageEvent) => {
    if (e.key !== PINNED_ITEMS_KEY || e.storageArea !== storage()) return;
    let list: unknown = [];
    try {
      list = JSON.parse(e.newValue ?? "[]");
    } catch {
      return;
    }
    if (Array.isArray(list)) changeSettings({ pinnedItems: list });
  });

  // Sound: the volumes, the switch for a place's hum where the world says it has one, and the visitor's own music,
  // chosen and played by this page, so it doesn't stop at a door. Kept under the names the room keeps them by: one
  // set of volumes and one list of songs, in the room and in every world. This page has no music or hum of its own.
  sounds = createSounds({ kit: "/sounds/kit/", theme: { music: null, hum: null }, keep: { levels: "bitportal:sound", songs: "bitportal:jukebox" } });
  addSoundControls(controls, sounds, { hasHum: () => below.world?.state.hum === true, hasEcho: () => below.world?.state.echo === true });
  // Wavlake, in the same music (kit 0.149.0): a tab of its own beside Sound, to search its catalog and play what is
  // found through the visitor's own player, heard only by them. Here only: this page plays the music, so this page alone
  // may play from Wavlake's stream host (scripts/build.mjs, the owner's word of 2026-12-10). A song Wavlake asks a cent a
  // play for plays its preview, and says so: nothing here pays.
  addWavlakeControls(controls, sounds);

  // Your computers: the visitor's own, over every world (computers-window.ts). A terminal is this site's
  // `/computers/` in a frame of this page's own beside the world's, so no world sees it and it stays through doors.
  const computersWindow = createComputersWindow();
  controls.addSection({ id: "computers", label: "Your computers", icon: "panel", note: () => "A terminal on a computer of your own, beside whatever world you are in. No world sees it, and it stays open through doors." });
  let computerRows: string[] = [];
  /** The window up, and the menu out of its way: the window first, so that the place hears of it before the menu goes, and
   *  the kit's menu, closing, leaves the keys with the window that has them. */
  const showComputers = (pubkey?: string): void => {
    computersWindow.show(pubkey);
    menu.setOpen(false);
  };
  const listComputers = (): void => {
    for (const id of computerRows) controls.remove(id);
    const who = knownSignedIn()?.pubkey ?? null;
    const mine = who ? computersOf(loadComputers(), who) : [];
    const rows = [
      ...mine.map((c) => ({ id: `shell-terminal-${c.pubkey.slice(0, 12)}`, section: "computers", icon: "panel" as const, label: `A terminal on ${c.name}`, short: "Terminal", hidden: presenting, act: () => showComputers(c.pubkey) })),
      { id: "shell-computers-show", section: "computers", icon: "panel" as const, label: computersWindow.kept ? "Show your computers" : mine.length ? "Your computers, beside this world" : "Add a computer", short: "Computers", hidden: () => presenting() || computersWindow.open, act: () => showComputers() },
      { id: "shell-computers-away", section: "computers", icon: "close" as const, label: "Put your computers away (their terminals stay open)", short: "Put away", hidden: () => presenting() || !computersWindow.open, act: () => computersWindow.hide() },
      { id: "shell-computers-close", section: "computers", icon: "close" as const, label: "Close your computers, and their terminals", short: "Close", hidden: () => presenting() || !computersWindow.kept, act: () => computersWindow.close() },
      { id: "shell-computers-headset", section: "computers", kind: "line" as const, icon: "help" as const, label: "In a headset, your computers are in your room (under Panels), and in BitBrowser.", hidden: () => !presenting(), act: () => {} },
    ];
    computerRows = rows.map((r) => r.id);
    controls.add(...rows);
  };
  listComputers();
  computersWindow.onChange(listComputers);
  // The place is told too: the mouse is the visitor's while the window is up.
  // As it goes, the place has the keys again, unless it was put away from the menu, which hands them back itself.
  computersWindow.onChange(() => {
    o.computersChanged?.();
    if (!computersWindow.open && !menu.open) o.view.focus();
  });
  // Clear of what the menu covers, as a world's view is: nothing of the window's under the menu's marks.
  computersWindow.clear(controls.cover());
  controls.onCover((c) => computersWindow.clear(c));
  addEventListener("storage", (e: StorageEvent) => {
    if (e.key === null || e.key === "bitportal:computers") listComputers();
  });
  // Who is signed in changed, on this page or another (session.ts): their computers are whoever's that is.
  onSignedInChange(listComputers);

  // Agents: every Claude Code and Codex session on the visitor's computers, over every world (agents-home.ts). This
  // page's alone: no world sees it. In a headset this menu isn't drawn in the world's view, so it says where it is.
  // The tab alone is there as the menu starts; the rest comes when it is opened, or once a place stands (agents-later.ts).
  const agentsHere = laterAgents({
    controls,
    me: () => agentsMe(goesAsGuest()),
    relays: () => loadSettings().relays,
    presenting,
    elsewhere: "In a headset, BitAgents is in your room and in Cyberspace, in their menu.",
    comesBack: true,
    ...(o.agentsCounts ? { counts: o.agentsCounts } : {}),
  });

  // Help: how to move and how to bring these controls up. What a world says of itself comes after, under its name.
  controls.addSection({ id: "help", label: "Help", icon: "help", note: helpWords("client") });
  // The fault log's rows are the kit's (`portBelow`'s `log`): drawn again where another page of this site changes the switch.
  addEventListener("storage", (e: StorageEvent) => (e.key === LOG_SWITCH || e.key === null) && controls.add());

  // In a place of its own, under everything else this page draws: the sign-in address's panel is always above it.
  const place = document.createElement("div");
  place.className = "shell-menu";
  o.view.after(place);
  // Out of sight and of reach while that note is up: the menu stands above the frame, and on a small phone its bar lay on
  // the note's only press. Looked at rather than told, so that it comes back however the note went, with its page too.
  const underNote = (): void => { if (place.inert !== noteOpen()) place.inert = noteOpen(); };
  setInterval(underNote, 200);
  underNote();
  // Over a page of this site's own, what the page fills is labelled as this site's own (own-labels.ts). Whether it
  // is, is the origin the browser reported for the page, compared exactly.
  const shown = sameAsLast((view: ReturnType<typeof below.port.view>, origin: string | null | undefined, title: string | null) =>
    sameHud(asksFirst(origin === location.origin && title !== null ? asOurOwn(view, title || location.host) : view, asksTrusted(origin, location.origin)), origin === location.origin),
  );
  // While a place is opening, the name at the head of the menu is its, and its address: the last place's name stood over
  // a blank view as if they were still there. The name is the door's; the address is this page's own reading.
  let openingNow: { name: string; address: string } | null = null;
  const titled = sameAsLast((view: ReturnType<typeof shown>, place: typeof openingNow) => (place ? { ...view, title: `Opening ${place.name}…`, address: place.address } : view));
  const conversation = conversationSignals((name) => below.port.signal(name), () => menu.open || menu.chatOpen);
  // The room's own messages as they are drawn, with no name in front. They go as somebody else's world arrives
  // (`arrived`): over it, "You are in the room" would be BitPortal speaking of that world.
  const roomLines = new Set<HTMLElement>();
  const port = Object.create(below.port, {
    signal: { value: (name: string) => {
      conversation.signal(name);
      // Their press on the tab: the rest of BitAgents is fetched at once.
      if (name === "menuTab") queueMicrotask(() => { if (menu.tab === "agents") void agentsHere.want(); });
    } },
    view: { value: () => titled(shown(below.port.view(), below.origin, below.world ? below.world.title : null), openingNow) },
    onSay: {
      value: (fn: Parameters<typeof below.port.onSay>[0]) => {
        const say = saidAfter((text: string, more: string | undefined, unnamed: boolean) => {
          // One of the room's kept behind a note until they were somewhere else: not said there, where it has no name.
          if (unnamed && below.origin !== location.origin) return;
          fn(text, more);
          const line = unnamed && (menu.element.shadowRoot ?? menu.element).querySelector<HTMLElement>(".says > :last-child");
          if (line) roomLines.add(line);
        }, noteOpen);
        // Whose page it is, is asked as it speaks, not once a note has gone: the next place could be up by then.
        return below.port.onSay((text, more) => {
          const words = below.origin === location.origin && below.world ? inOurOwnWords(text, below.world.title || location.host) : text;
          say(words, more, words !== text);
        });
      },
    },
  }) as typeof below.port;
  // The kit hears keys and presses on the whole page. While a sheet of this page's own is over the menu they are the
  // sheet's: Escape would put away the menu behind it, and leave the sheet. Said before the kit listens, so heard first.
  for (const type of ["keydown", "keyup", "pointerdown"]) addEventListener(type, (e) => {
    if (document.querySelector("dialog.notice[open]")) e.stopImmediatePropagation();
    // The same for the keys over the window for a comment. A press goes on: the window counts one that came too early.
    else if (type !== "pointerdown" && document.querySelector(".choose-session")) e.stopImmediatePropagation();
  }, true);
  const menu = mountMenu(port, { parent: place });
  sameKeyOnly(menu.element.shadowRoot ?? menu.element);
  agentsHere.tab.mount(menu);
  let threadWasOpen = false;
  agentsHere.ready(() => {
    threadWasOpen = agentsHere.tab.staying()?.wasOpen === true;
    if (threadWasOpen) show();
  });
  let stood = 0;
  sheetOpen = () => menu.open;
  setInterval(() => {
    // Losing the last thread on sign-out can dismiss chat without a close button press.
    conversation.settle();
    if (!document.hidden && !presenting() && menu.tab === "agents") agentsHere.looking();
    // A place has been in sight for a few seconds, so its own files have come first.
    stood = o.standing() ? stood + 1 : 0;
    if (stood === STANDS_AFTER) agentsHere.quietly();
  }, 1000);
  below.attach(menu);

  // No menu over a page that doesn't speak the words: such a page draws its own.
  let asked = false;
  // Held while the first place shows what the visitor came for (`cameFor`): asked at the next place instead.
  let heldAt: string | null = o.cameFor ? "" : null;
  const show = (): void => {
    menu.setHidden(!below.speaks);
    // This page was loaded again under an open thread of theirs: it is up again, with the words they hadn't sent.
    if (below.speaks && threadWasOpen) {
      threadWasOpen = false;
      if (!presenting() && !menu.open) menu.setOpen(true, "agents");
    }
    if (below.speaks && heldAt !== null) {
      const at = `${below.origin}|${below.world?.title ?? ""}`;
      if (heldAt === "") heldAt = at;
      if (heldAt === at) return;
      heldAt = null;
    }
    // "How you move at a desk" is asked once, by whoever draws the menu: here, the first time a world is under it.
    if (below.speaks && !asked) {
      asked = true;
      askDeskMoving(controls, { presenting, keep: INTENSE_KEY });
    }
  };
  below.onChange(show);
  show();

  // A question from BitLogin (the VR way's "BitLogin asks", `bl-asks`) is never missed: it lapses in a minute. As it
  // arrives the sheet comes up on it, from down or from whatever tab it was on, and it is drawn first (`asksFirst`).
  // Answered or lapsed, the sheet goes back as it was: down, or on the tab it was on.
  /** Undefined: no question in hand. Null: the sheet was down. Else the tab it was on. */
  let beforeAsks: string | null | undefined;
  const tabNow = (): string | null => {
    // The sheet's chosen tab, by its words (an icon may come before them). The chat panel has tabs of its own, so
    // every chosen tab is read, and the one that is a tab of the sheet is taken.
    const root = menu.element.shadowRoot ?? menu.element;
    const chosen = [...root.querySelectorAll('[role="tab"][aria-selected="true"]')].map((t) => t.textContent?.trim() ?? "");
    const sections = port.view().sections;
    for (const words of chosen) {
      const tab = sections.find((s) => s.label && (words === s.label || words.endsWith(s.label)));
      if (tab) return tab.id;
    }
    return null;
  };
  const mayRaise = asksRaiser();
  const watchAsks = (): void => {
    const asking = asksTrusted(below.origin, location.origin) && !!below.world?.sections.some((s) => s.id === ASKS_TAB);
    if (asking && beforeAsks === undefined) {
      // Not again within a few seconds: the question is still drawn first, and the next change looks again.
      if (!mayRaise()) return;
      beforeAsks = menu.open ? tabNow() : null;
      menu.setOpen(true, ASKS_TAB);
    } else if (!asking && beforeAsks !== undefined) {
      const back = beforeAsks;
      beforeAsks = undefined;
      if (back === null) menu.setOpen(false);
      else if (menu.open) menu.setOpen(true, back);
    }
  };
  below.onChange(watchAsks);

  // What is counted is said on the front page, in the lobby and in BitAgents. Whoever has only ever come in here is told
  // as they open the menu, a pause they chose. Not as it comes up by itself, for a question or after this page was
  // loaded again, and never in a headset, where nobody would see it: then at the next opening.
  const sheet = menu.element.shadowRoot?.querySelector<HTMLElement>(".sheet");
  if (usageBound && o.tellCounts && sheet) {
    let up = menu.open;
    new MutationObserver(() => {
      if (menu.open === up) return;
      up = menu.open;
      if (up && beforeAsks === undefined && !presenting() && navigator.userActivation?.isActive !== false) o.tellCounts?.(usage);
    }).observe(sheet, { attributes: true, attributeFilter: ["hidden"] });
  }

  // Escape, while this page fills the screen, is held where the browser lets it: Escape then brings the menu, and
  // Escape again leaves fullscreen (the kit's rule, in the kit's menu). Elsewhere it is the browser's, as before.
  watchEscape();

  // A game a slip of the fingers can't close (NSWP docs/plans/keys-held-while-playing.md, section 5; the owner's word
  // on the plan, 2026-12-02). The browser asks before leaving, and holds keys, only for the top page: under this page
  // a world can't do either, so this page does it on the world's own word that a round is being played
  // (`MenuWorld.playing`), with the kit's own code. While it is: leaving this page is asked about (the browser's own
  // "Leave site?"), never through this page's own ways out; in this page's full screen at a desk the game's keys are
  // held (`GAME_KEYS`), so Ctrl+W there is only W; and Ctrl with a game key is refused where this page hears it, never
  // in a box being typed in. Where the browser can't hold keys, the kit's one line, once. A world is given nothing
  // new: nothing is added to its frame's `allow`.
  // At a desk is this page's own way of playing, and not in a headset: a headset's session is the world's, in its
  // frame, so only the world's own report says it is on.
  const atDesk = (): boolean => (controls.moving() === "intense" || controls.moving() === "casual") && !presenting();
  const played = (): boolean => below.world?.playing === true;
  const kept = keepOpen({ playing: played, keysInUse: () => atDesk() && played(), atDesk, say: (words) => controls.say(...oneLine(words)) });
  controls.onMoving(() => kept.check());
  below.onChange(() => kept.check());

  // Who has the keys (the plan, 17.2). While the sheet and the panel are down, the frame has them. The kit hands
  // them back after a press on the bar and as the sheet closes; these are the ways left for this page to come to
  // have them when it shouldn't. Not from Back, on the cover over a place that is opening (main.ts): Enter there is
  // Back's own (as it is a button's on this page's own sheet), and giving the keys away as it went down meant Back was never pressed.
  // Nor from your computers, over the place: what is typed there is for a terminal.
  const onCover = (): boolean => !!document.activeElement?.closest(".shell-cover, .shell-counting, .shell-computers, .choose-session, dialog[open]");
  const frameShouldHaveKeys = (): boolean => !menu.open && !menu.chatOpen && !o.panelOpen() && !onCover();
  const giveBack = (): void => {
    if (frameShouldHaveKeys() && document.activeElement !== o.view) o.view.focus();
  };
  // The window comes back from another window or tab.
  addEventListener("focus", giveBack);
  // A press on a bare part of this page.
  document.addEventListener("pointerup", (e) => {
    if (e.target === document.body || e.target === document.documentElement) giveBack();
  });
  // A key heard here with everything down: this page has the keys and shouldn't. The visitor's own few keys (the
  // summons, the menu's key, Escape, the bar's digits) are the menu's, which hears them too and acts. Any other is
  // lost, once: it can't be passed into another site's frame, so the frame is given the keys for the next press.
  addEventListener("keydown", (e: KeyboardEvent) => {
    if (!frameShouldHaveKeys() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (isMenuKey(e) || e.key === "Tab") return;
    giveBack();
  });

  // This page stays while places come and go in its frame, for days perhaps. Over somebody else's world it says itself that
  // there is a newer one: that world's kit watches only its own site. Our own places' kit watches this one, and says it there;
  // but renewed by itself (as they came back to the tab), our place has nothing more to say, and this page is still the old one.
  sayNewer({ say: (text, more) => controls.say(text, more), quiet: () => below.speaks && (below.origin !== location.origin || ownPlaceRenewed(o.view)) && !presenting() && !menu.open && !menu.chatOpen && !o.panelOpen() && !openingNow });

  // For trials, as the room has (`__bitportalTest`): what this page holds, to be read and never pressed through.
  (window as unknown as { __bitportalShell?: unknown }).__bitportalShell = { below, sounds, controls, pictures, kept };

  return {
    get open() {
      return menu.open;
    },
    get chatUp() {
      return menu.chatOpen;
    },
    get messages() {
      return [...(menu.element.shadowRoot ?? menu.element).querySelectorAll(".says > *")];
    },
    topTaken: (left, right) => {
      let down = 0;
      for (const part of (menu.element.shadowRoot ?? menu.element).querySelectorAll<HTMLElement>(".id, .menu, .world-tile, .as, .full, .low, .quiet")) {
        const b = part.getBoundingClientRect();
        if (b.height > 0 && b.top < innerHeight / 3 && b.right > left && b.left < right && getComputedStyle(part).visibility !== "hidden") down = Math.max(down, b.bottom);
      }
      return down;
    },
    get shown() {
      return below.speaks;
    },
    arrived: (origin) => {
      // A new place: nothing comes back up for the last one. What the last one showed of its room is told, once.
      o.leftPlace?.(roomSeen);
      roomSeen = null;
      asideFor = null;
      menu.setOpen(false);
      if (origin !== location.origin) {
        // A press on a line is the kit's own way of putting it away, its timers with it.
        for (const line of roomLines) if (line.isConnected) line.click();
      }
      for (const line of roomLines) if (!line.isConnected) roomLines.delete(line);
    },
    aside: () => {
      asideFor = menu.open ? "you" : asideFor;
      menu.setOpen(false);
    },
    leaving: () => leavingOnPurpose(),
    opening: (place) => {
      if (place?.name === openingNow?.name && place?.address === openingNow?.address) return;
      openingNow = place;
      controls.add();
    },
    computersUp: () => computersWindow.open,
    // Nothing of theirs is lost by it: a program in a terminal, words not sent yet, a sign-in under way.
    mayRenew: () => !presenting() && !o.panelOpen() && !computersWindow.running && agentsHere.tab.staying()?.waits() !== true && agentsHere.tab.staying()?.keep() !== false,
    panelClosed: () => {
      const at = asideFor;
      asideFor = null;
      if (at === null || !below.speaks) return false;
      menu.setOpen(true, at);
      return true;
    },
    below,
    get agents() { return agentsHere.agents; },
    agentsCome: async () => !!(await agentsHere.want()),
    look: menu.element,
    headset: presenting,
    busy: () => presenting() || beforeAsks !== undefined || computersWindow.open || noteOpen() || !!document.querySelector("dialog[open]"),
    down: () => {
      asideFor = null;
      menu.setOpen(false);
    },
  };
}
