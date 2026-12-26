/**
 * The visitor's own computers, in their room: add one from the link its
 * Bridge prints, and open a terminal on it in a panel (NSWP's
 * browser/bridge.md).
 *
 * A terminal runs commands on the visitor's computer, so this is the most
 * careful part of the room:
 *
 * - A computer is added only where its whole key can be read, and only by the
 *   visitor pressing the button: on a flat screen in a sheet, and in a headset
 *   on the menu, its key in groups of four (`pairLines`). A link can ask; it
 *   can't add.
 * - Each terminal needs a grant signed by the visitor's key. The signer is
 *   BitLogin's headless one, which restores a session and can't start one;
 *   it is asked for a grant and nothing else.
 * - The Bridge asks at the computer before it opens anything. This page can't
 *   answer for the visitor.
 * - None of it is offered to a world. A world is never given the visitor's
 *   signer, their panels or this list.
 */
import { buildWorldGrant, DEFAULT_RELAYS, encodeNpub, finalizeEvent, getPublicKey, packBrought, shortNpub, verifyWorldGrant, type EventTemplate, type NostrEvent } from "@nswp/core";
import { goFrom } from "../shared/shell.js";
import { freshAction, wasRefreshed, type Panels } from "nswp-sdk/three";
import type { Controls } from "nswp-sdk/ui";
import type { TerminalPanel } from "nswp-sdk/terminal";
import { addComputer, computersOf, forgetComputer, loadComputers, pairingRequest, storeComputers, type Computer, type PairingRequest } from "../shared/computers.js";
import { addMyWorld, cleanWorldUrl, loadMyWorlds, myWorldsOf, removeMyWorld, storeMyWorlds, type MyWorld } from "../shared/my-worlds.js";
import { checkedSigner, holdsReserved, onSignedInChange, quietSigner, readSignedIn, type Signer } from "../shared/session.js";
import { SECURE, SECURE_FIRST } from "../shared/guest.js";
import { oneLine } from "../shared/one-line.js";
import type { OwnPlace } from "./vr-airlock.js";

const GUIDE = "https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/browser/bridge.md";

export interface ComputersOptions {
  controls: Controls;
  panels: () => Panels | undefined;
  presenting: () => boolean;
  /** The visitor's own relays, tried as well as the usual ones. */
  relays: () => string[];
  accent: number;
  /** Start signing in, as the menu's own "Sign in" row under You does: from a press, so a window may open. */
  signIn(): void;
  /** Whether this browser is a guest (BitLogin's guest account): a computer answers an account that lasts, so it is secured first. */
  guest?(): boolean;
  /** Open BitLogin's "Secure this account" for the guest, from a press, as the menu's own row under You does. */
  secure?(): void;
  /**
   * Which tab of the menu the rows go under. The room's are under Panels, where a terminal opens (it has many tabs);
   * the page of their own, `/computers/`, has a tab of its own, "Your computers", made here.
   */
  section?: string;
  /** Where the page says what to do while there is no computer to open a terminal on: `/computers/`, which is empty then. */
  empty?: HTMLElement;
  /** Before a newer version is loaded, by a press (`manual`) or by itself: the room asks the page around it (shared/renew.ts). */
  prepare?(how: { manual: boolean }): Promise<boolean | string>;
  /**
   * From a headset, to a world they are building without leaving VR: its card first, and on once they press Go. The
   * address given to `address` is the world's arrival address; what comes back is where the page goes.
   */
  crossHeld?(w: { url: string; card: OwnPlace; address(arrival: string): Promise<string> }): Promise<void>;
}

export interface Computers {
  /** Act on a pairing link, if the address is one. Returns true if it was. */
  fromAddress(hash: string): boolean;
  /**
   * For tests: stand in a throwaway identity, made in this page, and return
   * its public key. Nothing in an address can do this. A test that refreshes
   * the page hands back the key it was given, to be the same visitor again.
   */
  useTestIdentity(secretKey?: Uint8Array): string;
  /** Bring back the terminals that were open before a refresh, one at a time. Done by itself when the page comes up; here for a test. */
  restore(): Promise<void>;
  list(): Computer[];
  /** The worlds this visitor is building and brings their terminals to. */
  worlds(): MyWorld[];
  /**
   * Go to one of them, with leave for it to open terminals on the visitor's
   * computer. Resolves with the address gone to, or null if it couldn't be
   * done. `stay` makes the address without going, for a test to read.
   */
  bringTo(origin: string, stay?: boolean): Promise<string | null>;
  /** The open terminals, oldest first. */
  terminals(): TerminalPanel[];
  /** Whether a terminal here has, or is getting, a program at the computer: it ends as this page goes, unless its Bridge keeps it (`--tmux`). */
  running(): boolean;
}

/**
 * What the card says first, in a headset, of a world they are building. On a headset by itself, an address "on this
 * computer" is the headset's own, where no world of theirs runs: said before they leave, not after.
 */
export function ownWorldCard(w: { name: string; url: string }, computer: string, agent = navigator.userAgent): OwnPlace {
  const nowhere = new URL(w.url).protocol === "http:" && /Android|OculusBrowser/i.test(agent);
  return {
    title: w.name,
    lines: [
      ...(nowhere ? [{ text: "This address means the device you are on. From a headset by itself, a world on your computer can't be opened with it.", warn: true }] : []),
      { text: `A world you are building. Its page can open terminals on ${computer}, which asks there before each one.` },
    ],
    ...(nowhere ? { careful: true } : {}),
  };
}

/**
 * The arrival address with what is brought on it, for that world alone: an address on any other site gets nothing.
 */
export function withBrought(arrival: string, brought: string, origin: string): string {
  const u = new URL(arrival);
  if (u.origin !== origin) throw new Error("not the world this was made for");
  return `${u.href}${u.hash ? "&" : "#"}nswp-bring=${brought}`;
}

/** How long a terminal may be on its way (a signature, a yes at the computer) and count as having a program. */
export const OPENING_MS = 3 * 60_000;
/** Whether a terminal has a program to lose: open, or on its way for no longer than `OPENING_MS` (`since`, when that began). */
export function hasProgram(at: TerminalPanel["status"]["at"], since: number, now = Date.now()): boolean {
  return at === "open" || (at !== "ended" && at !== "closed" && now - since < OPENING_MS);
}

/** How many terminals may be open on one computer at once: as many as its Bridge keeps. */
export const TERMINALS_EACH = 4;
const LETTERS = "bitportal:terminal-letters";
/** Which terminals are open, and how each hangs: for this tab only, so that a refresh brings them back as they were. */
const OPEN = "bitportal:terminals-open";

interface Hung {
  pubkey: string;
  place: unknown;
  look: unknown;
  pin: unknown;
  cols: number;
}

/** How many letters across the visitor last chose, on a flat screen and in a headset. Kept in this browser. */
function lettersKept(): { flat?: number; headset?: number } {
  try {
    const kept = JSON.parse(localStorage.getItem(LETTERS) ?? "{}") as { flat?: unknown; headset?: unknown };
    const ok = (n: unknown) => (typeof n === "number" && n >= 40 && n <= 200 ? n : undefined);
    const [flat, headset] = [ok(kept.flat), ok(kept.headset)];
    return { ...(flat ? { flat } : {}), ...(headset ? { headset } : {}) };
  } catch {
    return {};
  }
}

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, props: Partial<HTMLElementTagNameMap[K]> = {}, ...children: (Node | string)[]): HTMLElementTagNameMap[K] => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

/**
 * A computer's key as it is read in a headset: whole, in groups of four, a few groups to a line, so it can be checked
 * against what its Bridge printed letter for letter. Nothing of it is left out.
 */
export function pairLines(npub: string, perLine = 4): string[] {
  const groups = npub.match(/.{1,4}/g) ?? [];
  const lines: string[] = [];
  for (let i = 0; i < groups.length; i += perLine) lines.push(groups.slice(i, i + perLine).join(" "));
  return lines;
}

export function addComputers(o: ComputersOptions): Computers {
  const { controls } = o;
  const section = o.section ?? "panels";
  if (section !== "panels") controls.addSection({ id: section, label: "Your computers", icon: "panel", note: () => "A terminal on a computer of your own, in a panel here. It asks at the computer before each one opens." });
  const dialog = document.getElementById("pair") as HTMLDialogElement;
  const open: { pubkey: string; term: TerminalPanel; since: number }[] = [];
  const running = (): boolean => open.some((t) => hasProgram(t.term.status.at, t.since));
  // The kit loads a newer version by itself as somebody comes back to the tab and isn't busy. With a terminal open they
  // are: the Bridge ends its program as the page goes. They are told instead, and press Refresh when it suits them.
  // Added before the kit adds its own (`addViewControls`), which knows nothing of terminals.
  if (!o.controls.has("fresh")) o.controls.add(freshAction(o.controls, { busy: () => o.presenting() || running(), ...(o.prepare ? { prepare: o.prepare } : {}) }));
  let test: { pubkey: string; signer: Signer } | null = null;
  let who: string | null = null;
  let shown: string[] = [];

  // Under Panels, where a terminal opens, and not a tab of their own: a place says at most twelve tabs to the menu
  // above it (the kit's MENU_LIMITS.sections), and the room has more with a guest or an account (main.ts, Travel).

  /** Who is signed in, from BitLogin's public record. Nothing is asked of them. */
  const identify = async (): Promise<string | null> => {
    who = test ? test.pubkey : ((await readSignedIn())?.pubkey ?? null);
    return who;
  };

  const sheet = (...content: (Node | string)[]) => {
    dialog.replaceChildren(...content);
    if (!dialog.open) dialog.showModal();
  };
  const closeButton = (label: string) => el("button", { className: "button", type: "button", textContent: label, onclick: () => dialog.close() });
  // A Sign in right where it is said to sign in, that does what the menu's own "Sign in" row under You does: one
  // press, and the sign-in begins (the owner, 2026-11-25: "a "sign in" button anywhere ... that we say ... sign in").
  const signInButton = (label: string, primary = false) =>
    el("button", { className: primary ? "button primary" : "button", type: "button", textContent: label, onclick: () => (dialog.close(), o.signIn()) });
  // A guest's press beside "Secure this account first": BitLogin's panel, straight on it.
  const secureButton = () => el("button", { className: "button primary", type: "button", textContent: SECURE, onclick: () => (dialog.close(), o.secure?.()) });
  // Where it is said with no press beside it (a line said in the menu, at a press that couldn't be done), the way there.
  const SIGN_IN = "Sign in from this room's menu (You, then Sign in)";

  const explain = () => {
    const me = who ? encodeNpub(who) : "npub1…";
    sheet(
      el("h2", { textContent: "A terminal on your own computer" }),
      el("p", { className: "lede", textContent: "Run a small program, the Bridge, on a computer of yours. It answers your key and nobody else's, and you can open a terminal on it from a panel in this room: in a headset, or here." }),
      el("p", {}, "From a copy of the NSWP repository on that computer (", el("a", { href: `${GUIDE}#running-it`, target: "_blank", rel: "noopener noreferrer", textContent: "how to get and run it" }), "):"),
      el("p", { className: "detail-host", textContent: `npm run bridge -- --owner ${me}` }),
      el("p", { textContent: "It prints a link. Open the link in this browser to add the computer here." }),
      el("p", { className: "why", textContent: "A terminal can do anything you can do on that computer. The Bridge asks there, on its own screen, before each one opens." }),
      el("p", { className: "why", textContent: "Add --tmux for terminals that carry on when this page is closed or refreshed, and --voice to speak instead of typing: your computer turns what you say into text itself, and your voice goes nowhere else." }),
      ...(who ? [] : [el("p", { className: "verify verify-warn", textContent: o.guest?.() ? `You're a guest on this browser. ${SECURE_FIRST}, or sign in: the computer needs to know whose it is.` : "You aren't signed in on this browser. Sign in first: the computer needs to know whose it is." })]),
      el("div", { className: "actions" }, ...(who ? [] : o.guest?.() && o.secure ? [secureButton(), signInButton("Sign in")] : [signInButton("Sign in", true)]), el("a", { className: "button", href: GUIDE, target: "_blank", rel: "noopener noreferrer", textContent: "What it trusts, and how it works" }), closeButton("Close")),
    );
  };

  // A link's computer, waiting for the visitor's answer in a headset (`pairRows`): on the menu, where the sheet can't be seen.
  let pending: { ask: PairingRequest; owner: string } | null = null;
  const PAIR_ROWS = 8;
  const addPending = () => {
    if (!pending) return;
    const { ask, owner } = pending;
    const known = computersOf(loadComputers(), owner).find((c) => c.pubkey === ask.pubkey);
    const next = addComputer(loadComputers(), { pubkey: ask.pubkey, owner, name: known?.name ?? "My computer", relays: ask.relays, addedAt: Math.floor(Date.now() / 1000) });
    if (!next) return void controls.say("You have as many computers as are kept. Forget one first, at a desk.");
    storeComputers(next);
    pending = null;
    if (dialog.open) dialog.close();
    pairRows();
    refresh();
    controls.say(known ? "Kept." : "Added. Open a terminal on it from this tab.");
  };
  /** The rows that ask, in a headset: what it is, its key whole, the warning, and the two answers. Gone once answered. */
  const pairRows = () => {
    for (let i = 0; i < PAIR_ROWS; i++) controls.remove(`pair-line-${i}`);
    controls.remove("pair-add");
    controls.remove("pair-not");
    if (!pending) return;
    const { ask, owner } = pending;
    const known = computersOf(loadComputers(), owner).some((c) => c.pubkey === ask.pubkey);
    const flat = () => !o.presenting();
    const words = [
      known ? "This computer is already yours. Its key:" : "Add this computer? Its key, to read against what its Bridge printed, letter for letter:",
      ...pairLines(encodeNpub(ask.pubkey)),
      `Only add a computer you started the Bridge on yourself. It will answer ${shortNpub(owner)} and nobody else, and asks at the computer before each terminal opens.`,
    ].slice(0, PAIR_ROWS);
    controls.add(
      ...words.map((label, i) => ({ id: `pair-line-${i}`, section, kind: "line" as const, icon: "key" as const, label, hidden: flat, act: () => {} })),
      { id: "pair-add", section, tone: "primary" as const, icon: "check" as const, label: known ? "Keep it" : "Add this computer", short: "Add", hidden: flat, act: addPending },
      {
        id: "pair-not",
        section,
        icon: "close" as const,
        label: "Not now",
        short: "Not now",
        hidden: flat,
        act: () => {
          pending = null;
          if (dialog.open) dialog.close();
          pairRows();
        },
      },
    );
  };

  const offer = (ask: PairingRequest) => {
    if (who) {
      pending = { ask, owner: who };
      pairRows();
      if (o.presenting()) {
        controls.openMenu();
        controls.say(`A computer to add, under ${section === "panels" ? "Panels" : "Your computers"}: read its key there.`);
      }
    } else if (o.presenting()) controls.say("This link adds a computer of yours", "Sign in first (You, then Sign in), then open the link again.");
    if (!who) {
      return sheet(
        el("h2", { textContent: "Sign in first" }),
        el("p", { className: "lede", textContent: "This link adds a computer to your home. A computer answers one key, so this browser needs to know which is yours." }),
        el("p", { textContent: "Sign in, then open the link again." }),
        el("div", { className: "actions" }, signInButton("Sign in", true), closeButton("Not now")),
      );
    }
    const owner = who;
    const known = computersOf(loadComputers(), owner).find((c) => c.pubkey === ask.pubkey);
    const name = el("input", { type: "text", id: "pair-name", maxLength: 32, value: known?.name ?? "My computer" });
    const add = el("button", { className: "button primary", type: "button", textContent: known ? "Keep it, with this name" : "Add this computer" });
    add.onclick = () => {
      const next = addComputer(loadComputers(), { pubkey: ask.pubkey, owner, name: name.value, relays: ask.relays, addedAt: Math.floor(Date.now() / 1000) });
      if (!next) {
        add.disabled = true;
        add.textContent = "You have as many as are kept. Forget one first.";
        return;
      }
      storeComputers(next);
      pending = null;
      pairRows();
      dialog.close();
      refresh();
      controls.say("Added. It is under Your computers.");
    };
    sheet(
      el("h2", { textContent: known ? "This computer is already in your home" : "Add this computer to your home?" }),
      el("p", { className: "detail-host", textContent: encodeNpub(ask.pubkey) }),
      el("p", { className: "verify verify-warn", textContent: "Only add a computer you started the Bridge on yourself. This should be the key it printed, letter for letter. A terminal on someone else's computer would show them everything you typed into it." }),
      el("p", { textContent: `It will answer ${shortNpub(owner)}, the key signed in here, and nobody else. Each time you open a terminal it asks at the computer first, and shows a code that should match the one on the panel.` }),
      ...(ask.relays.length ? [el("p", { className: "why", textContent: `It listens at ${ask.relays.map((r) => new URL(r).host).join(", ")}.` })] : []),
      el("label", { htmlFor: "pair-name", textContent: "What do you call it?" }),
      name,
      el("div", { className: "actions" }, closeButton("Not now"), add),
    );
  };

  const signer = async (owner: string): Promise<{ signer: Signer; close(): void } | null> => (test ? { signer: test.signer, close: () => {} } : quietSigner(owner));
  /** A grant is one of the kinds BitLogin signs for BitPortal's own address and no other (session.ts). */
  const NO_GRANT_HERE = `A grant for a computer can't be signed at this address: your sign-in address won't sign one here.`;

  /** Note how each open terminal hangs. Kept for this tab, and only so a refresh can put them back. */
  const noteOpen = () => {
    try {
      const hung: Hung[] = open.map(({ pubkey, term }) => ({ pubkey, place: term.panel.place(), look: term.panel.look, pin: term.panel.pin, cols: term.size.cols }));
      sessionStorage.setItem(OPEN, JSON.stringify(hung));
    } catch {
      /* not kept: after a refresh they are opened by hand */
    }
  };
  addEventListener("pagehide", noteOpen);

  const openTerminal = async (c: Computer, as?: Hung): Promise<TerminalPanel | null> => {
    const panels = o.panels();
    const no = (why: string) => {
      controls.say(...oneLine(why));
      return null;
    };
    if (!panels) return null;
    if (open.filter((t) => t.pubkey === c.pubkey).length >= TERMINALS_EACH) return no(`${TERMINALS_EACH} terminals are open on ${c.name}. Put one away first.`);
    const signedInAs = await identify();
    // Asked of the sign-in address by now: whether it signs a grant at this address at all.
    if (!test && !holdsReserved()) return no(NO_GRANT_HERE);
    if (signedInAs !== c.owner) return no(`${SIGN_IN} first, as the key this computer answers.`);
    const quiet = await signer(c.owner);
    if (!quiet) return no(`Your sign-in has run out here. ${SIGN_IN} again, then try again.`);
    try {
      // The terminal's code is fetched now, the first time one is opened, and not before.
      const { openTerminalPanel } = await import("nswp-sdk/terminal");
      const headset = o.presenting();
      const term = openTerminalPanel({
        panels,
        bridge: c.pubkey,
        owner: c.owner,
        sign: (template: EventTemplate): Promise<NostrEvent> => quiet.signer.signEvent(template),
        relays: [...new Set([...c.relays, ...(c.relays.length ? [] : [...DEFAULT_RELAYS, ...o.relays()])])].slice(0, 8),
        name: c.name,
        // Fewer, larger letters in a headset, where the panel is read from a step away; or what they chose last time.
        cols: as?.cols ?? (headset ? lettersKept().headset : lettersKept().flat) ?? (headset ? 80 : 100),
        // Back as it hung before a refresh: where, how see-through, and whether pinned in the view.
        ...(as?.place && typeof as.place === "object" ? { place: as.place as object } : {}),
        ...(as?.look && typeof as.look === "object" ? { look: as.look as object } : {}),
        ...(Array.isArray(as?.pin) ? { pin: as.pin as [number, number, number] } : {}),
        onColumns(cols) {
          try {
            localStorage.setItem(LETTERS, JSON.stringify({ ...lettersKept(), [headset ? "headset" : "flat"]: cols }));
          } catch {
            /* not kept this time */
          }
        },
        accent: o.accent,
        presenting: o.presenting,
        onStatus(status) {
          // Asked for, the first time or pressed again: on its way from now.
          const mine = status.at === "finding" ? open.find((t) => t.term === term) : undefined;
          if (mine) mine.since = Date.now();
          if (status.at === "asking") controls.say(`Say yes at ${c.name}. The code is ${status.code}.`);
        },
        onClosed() {
          const at = open.findIndex((t) => t.term === term);
          if (at >= 0) open.splice(at, 1);
          quiet.close();
          noteOpen();
        },
      });
      open.push({ pubkey: c.pubkey, term, since: Date.now() });
      noteOpen();
      return term;
    } catch {
      quiet.close();
      return no("The terminal couldn't be opened. Put a panel away and try again.");
    }
  };

  /**
   * After a refresh, the terminals that were open come back where they hung. Each needs its own grant, and its
   * computer asks for each unless it was told not to for a while, so they are opened one at a time.
   */
  const restore = async () => {
    let hung: Hung[] = [];
    try {
      const kept: unknown = JSON.parse(sessionStorage.getItem(OPEN) ?? "[]");
      if (Array.isArray(kept)) hung = (kept as Hung[]).filter((h) => h && typeof h.pubkey === "string" && typeof h.cols === "number").slice(0, TERMINALS_EACH * 2);
    } catch {
      return;
    }
    if (!hung.length || open.length) return;
    const mine = who ? computersOf(loadComputers(), who) : [];
    for (const h of hung) {
      const c = mine.find((x) => x.pubkey === h.pubkey);
      const term = c ? await openTerminal(c, h) : null;
      if (!term) continue;
      // Wait for this one to be let in, or turned away, before asking for the next.
      await new Promise<void>((done) => {
        const started = Date.now();
        const look = setInterval(() => {
          const at = term.status.at;
          if (at === "open" || at === "closed" || at === "ended" || Date.now() - started > 90_000) {
            clearInterval(look);
            done();
          }
        }, 250);
      });
    }
  };

  // ----------------------------------------------------- a world of the visitor's own
  /**
   * Go to a world the visitor is building, handing it leave to open terminals on their computer. This is the one
   * place a world is given anything of the kind, so it is done for worlds on the visitor's own list and no others,
   * with a grant made for that world's address alone, signed now and good for some hours.
   */
  const bringTo = async (origin: string, stay = false): Promise<string | null> => {
    const no = (why: string) => {
      controls.say(...oneLine(why));
      return null;
    };
    const owner = await identify();
    if (!test && !holdsReserved()) return no(NO_GRANT_HERE);
    const world = owner ? myWorldsOf(loadMyWorlds(), owner).find((w) => w.origin === origin) : undefined;
    const computer = world && owner ? computersOf(loadComputers(), owner).find((c) => c.pubkey === world.computer) : undefined;
    if (!owner || !world) return no("That isn't one of the worlds you are building.");
    if (!computer) return no("The computer for that world has been forgotten. Name the world again.");
    const quiet = await signer(owner);
    if (!quiet) return no(`Your sign-in has run out here. ${SIGN_IN} again, then try again.`);
    /** Leave for this world alone, signed as it is asked for, packed for its address. */
    const bring = async (): Promise<string | null> => {
      const secret = crypto.getRandomValues(new Uint8Array(32));
      const session = getPublicKey(secret);
      const grant = await quiet.signer.signEvent(buildWorldGrant({ session, bridge: computer.pubkey, world: world.origin }));
      // Checked the way the computer will check it, before it leaves this page.
      if (!verifyWorldGrant(grant, { owner, bridge: computer.pubkey, session, worlds: [world.origin] }).ok) return null;
      return packBrought({ grant, sessionKey: [...secret].map((b) => b.toString(16).padStart(2, "0")).join(""), bridge: computer.pubkey, name: computer.name, relays: computer.relays, immersive: o.presenting() });
    };
    try {
      if (!stay && o.presenting() && o.crossHeld) {
        let went: string | null = null;
        await o.crossHeld({
          url: world.url,
          card: ownWorldCard(world, computer.name),
          address: async (arrival) => {
            const brought = await bring();
            if (!brought) throw new Error("the grant wouldn't be believed");
            return (went = withBrought(arrival, brought, world.origin));
          },
        });
        return went;
      }
      const brought = await bring();
      if (!brought) return no("The permission that was signed wouldn't be believed, so it wasn't used.");
      // After the #, which no server is sent. The world takes it out of its address at once.
      const to = `${world.url}#nswp-bring=${brought}`;
      // A world of their own isn't one the page that keeps the screen may frame: it is gone to by the whole page there.
      if (!stay) goFrom(to);
      return to;
    } catch {
      return no("Your key didn't sign it. Check you are still signed in.");
    } finally {
      quiet.close();
    }
  };

  /** Name a world as one the visitor is building. Only here, only on a flat screen, only by their own typing and pressing. */
  const nameWorld = () => {
    if (!who) return explain();
    const owner = who;
    const mine = computersOf(loadComputers(), owner);
    if (!mine.length) return explain();
    const address = el("input", { type: "url", id: "world-address", placeholder: "http://127.0.0.1:5173 or https://my-world.example" });
    const name = el("input", { type: "text", id: "world-name", maxLength: 32, placeholder: "What you call it" });
    const pick = el("select", { id: "world-computer" }, ...mine.map((c) => el("option", { value: c.pubkey, textContent: c.name })));
    const command = el("p", { className: "detail-host", textContent: "npm run bridge -- --world <its address>" });
    const problem = el("p", { className: "verify verify-warn", hidden: true });
    address.oninput = () => {
      problem.hidden = true; // what was wrong with the last address says nothing about this one
      const url = cleanWorldUrl(address.value);
      command.textContent = `npm run bridge -- --tmux --voice --world ${url ? new URL(url).origin : "<its address>"}`;
    };
    const keep = el("button", { className: "button primary", type: "button", textContent: "This world is mine" });
    keep.onclick = () => {
      const url = cleanWorldUrl(address.value);
      if (!url) {
        problem.hidden = false;
        problem.textContent = "That isn't an address a world of yours could have. It must be https, or on this computer (http://127.0.0.1 or http://localhost).";
        return;
      }
      const next = addMyWorld(loadMyWorlds(), { url, name: name.value, computer: pick.value, owner, addedAt: Math.floor(Date.now() / 1000) });
      if (!next) {
        problem.hidden = false;
        problem.textContent = "You have as many as are kept. Forget one first.";
        return;
      }
      storeMyWorlds(next);
      dialog.close();
      refresh();
      controls.say("Named. Go there from Your computers.");
    };
    sheet(
      el("h2", { textContent: "A world you are building" }),
      el("p", { className: "lede", textContent: "Bring your terminals into a world whose code is yours, so you can work on it from inside it. Only you will see them there." }),
      el("p", {
        className: "verify verify-warn",
        textContent:
          "That world's own page will draw the terminal, so its code can read what you type and type for you. Name only a world you write yourself. If its site, or anything it loads, were ever tampered with, this is a way to a shell on your computer.",
      }),
      el("label", { htmlFor: "world-address", textContent: "Its address" }),
      address,
      el("label", { htmlFor: "world-name", textContent: "A name for it" }),
      name,
      ...(mine.length > 1 ? [el("label", { htmlFor: "world-computer", textContent: "Which computer's terminals" }), pick] : []),
      el("p", { textContent: "Your computer has to be told as well. Start its Bridge naming the world, and it will let that world's page ask:" }),
      command,
      el("p", { className: "why", textContent: "It still asks at the computer before each terminal opens there, and says which world is asking. What the world is handed lasts eight hours and works nowhere else." }),
      problem,
      el("div", { className: "actions" }, closeButton("Not now"), keep),
    );
  };

  /** One action to open each computer's terminal, and one to forget it. Rebuilt whenever the list or the visitor changes. */
  const refresh = () => {
    for (const id of shown) controls.remove(id);
    const mine = who ? computersOf(loadComputers(), who) : [];
    const worlds = who && mine.length ? myWorldsOf(loadMyWorlds(), who) : [];
    drawEmpty(mine.length + open.length);
    const slug = (origin: string) => origin.replace(/[^a-z0-9]+/gi, "-").slice(0, 40);
    shown = [...mine.flatMap((c) => [`terminal-${c.pubkey.slice(0, 12)}`, `forget-${c.pubkey.slice(0, 12)}`]), ...worlds.flatMap((w) => [`bring-${slug(w.origin)}`, `unname-${slug(w.origin)}`]), "world-name"];
    controls.add(
      ...worlds.flatMap((w) => [
        { id: `bring-${slug(w.origin)}`, section, icon: "door" as const, label: `Go to ${w.name}, with your terminals`, short: "Build", act: () => void bringTo(w.origin) },
        {
          id: `unname-${slug(w.origin)}`,
          section,
          icon: "exit" as const,
          label: `${w.name} is no longer one of yours`,
          short: "Forget",
          hidden: o.presenting,
          act: () => {
            storeMyWorlds(removeMyWorld(loadMyWorlds(), w.origin, w.owner));
            refresh();
            controls.say(`${w.name} is forgotten here. Start your Bridge without it too.`);
          },
        },
      ]),
      // Named where the whole warning can be read, and where its address can be typed.
      ...(mine.length ? [{ id: "world-name", section, icon: "door" as const, label: "A world you are building", short: "World", hidden: o.presenting, act: () => void identify().then(nameWorld) }] : []),
    );
    controls.add(
      ...mine.flatMap((c) => [
        { id: `terminal-${c.pubkey.slice(0, 12)}`, section, icon: "panel" as const, label: `A terminal on ${c.name}`, short: "Terminal", act: () => void openTerminal(c) }, // each press opens another, up to a few
        // Forgetting is done where the whole of what is forgotten can be read.
        {
          id: `forget-${c.pubkey.slice(0, 12)}`,
          section,
          icon: "exit" as const,
          label: `Forget ${c.name}`,
          short: "Forget",
          hidden: o.presenting,
          act: () => {
            for (const t of open.filter((x) => x.pubkey === c.pubkey)) t.term.close();
            forgetComputer(c.pubkey, c.owner);
            refresh();
            controls.say(`${c.name} is forgotten here. Stop the Bridge on it too.`);
          },
        },
      ]),
    );
  };
  /** In the middle of a page with nothing on it: what this is, and the one press that comes next. Once it is known who they are. */
  let drawn = false;
  const drawEmpty = (something: number) => {
    if (!o.empty) return;
    drawn = true;
    o.empty.hidden = something > 0;
    if (something) return;
    o.empty.replaceChildren(
      el("h1", { textContent: "Your computers" }),
      el("p", { textContent: "Open a terminal on a computer of your own, beside whatever world you are in." }),
      el("p", { className: "why", textContent: who ? "It needs a small program, the Bridge, running on that computer. It answers you and nobody else." : "A computer answers one account, so sign in first." }),
      el("div", { className: "actions" }, el("button", { className: "button primary", type: "button", textContent: who ? "Add a computer" : "Sign in to add a computer", onclick: () => (who ? void identify().then(explain) : o.signIn()) })),
    );
  };
  if (o.empty) {
    // Signed in or out, or a computer added or forgotten, in another tab or in the page this one is framed by.
    const again = () => void identify().then(refresh);
    // A busy sign-in address may take several seconds to say who they are: said, but not where it is quick.
    setTimeout(() => {
      if (drawn) return;
      o.empty!.replaceChildren(el("p", { role: "status", textContent: "Looking for your computers…" }));
      o.empty!.hidden = false;
    }, 1000);
    onSignedInChange(again);
    addEventListener("storage", (e: StorageEvent) => {
      if (e.key === null || e.key === "bitportal:computers") again();
    });
  }
  controls.add({ id: "computer-how", section, icon: "help", label: "Add a computer", short: "Add", hidden: o.presenting, act: () => void identify().then(explain) });
  void identify()
    .then(refresh)
    .then(() => (wasRefreshed() ? restore() : undefined));

  return {
    fromAddress(hash) {
      const ask = pairingRequest(hash);
      if (!ask) {
        // A link that set out to name a computer and didn't: say so, where silence would look like nothing happened.
        if (!/(^|[#&])bridge=/.test(hash)) return false;
        controls.say("That link doesn't name a computer. Copy the whole link its Bridge printed.");
        return true;
      }
      void identify().then(() => offer(ask));
      return true;
    },
    restore,
    useTestIdentity(secretKey) {
      const key = secretKey ?? crypto.getRandomValues(new Uint8Array(32));
      const pubkey = getPublicKey(key);
      test = { pubkey, signer: checkedSigner(pubkey, { signEvent: async (t) => finalizeEvent(t, key) }) };
      who = pubkey;
      refresh();
      return pubkey;
    },
    list: () => (who ? computersOf(loadComputers(), who) : []),
    worlds: () => (who ? myWorldsOf(loadMyWorlds(), who) : []),
    bringTo,
    terminals: () => open.map((t) => t.term),
    running,
  };
}
