/**
 * Who is signed in. BitLogin is BitPortal's only session source (BitBlocks
 * convention D8), and a visitor signs in at BitLogin's own address, in a
 * window of its own: no page of BitPortal has a sign-in form, a password or a
 * key (owner's decision, 2026-11-19). BitPortal is an application to
 * BitLogin's signer: it says what it asks for, the visitor allows it once,
 * and the signer signs that and nothing else.
 *
 * Everything else is handed a signer explicitly and never reaches for
 * `window.nostr`. The signer is NIP-07 shaped. Its results are checked here
 * before use.
 */
import { accountWho, guestWho, passBack, type Who } from "./cyber-back.js";
import { BAG_KIND, checkDestination, cleanName, cleanTip, FOLLOWS_KIND, isHex64, MESSAGE_RELAYS_KIND, RATING_KIND, SEAL_KIND, SITE_MARKS, toLocal, verifyEvent, WRAP_KIND, type EventTemplate, type NostrEvent } from "@nswp/core";
import type { RosterReview } from "./agent-roster.js";
import type { BringRequest } from "./board-bring.js";
// Relays are asked and sent to with a backup behind them (NIP-66): the kit tries relays that monitors found working when none of these answers.
import { queryBacked as queryRelays } from "nswp-sdk/ui";
import { INSTANCE } from "./instance.js";
import { signInWindowFeatures } from "./sign-in-window-size.js";

export interface Signer {
  getPublicKey(): Promise<string>;
  signEvent(template: EventTemplate): Promise<NostrEvent>;
}

export interface Session {
  pubkey: string;
  /** How the visitor signed in: 'bitlogin', or 'test'. */
  method: string;
  signer: Signer;
  /** The name the sign-in address knows them by, if any. Their own profile's name is shown before it. */
  name?: string;
}

export class SessionError extends Error {
  readonly code: string;
  readonly retryable: boolean;
  constructor(code: string, message: string, retryable = false) {
    super(message);
    this.name = "BitPortalError";
    this.code = code;
    this.retryable = retryable;
  }
}

/** The mark BitLogin's signer puts on what it signs for an application: which site asked (its `docs/sign-in-window.md` §SW9.4). */
export const SITE_MARK = "bitlogin:site";

/**
 * Wraps a signer so every signature is verified before it is used, and what was signed is what was asked.
 *
 * `site` is this page's own address, where the signer is BitLogin's: that signer adds one tag of its own to what it
 * signs, saying which site asked. It is allowed for only as exactly that, once, naming this site, under either of
 * the mark's names (the kit's `SITE_MARKS`): BitLogin writes `bitlogin:site` for an application with its set, and
 * `nswp:world` where it signs as for a world, which is how it signs a guest's bag. Anything else the signer changed
 * is a refusal, and a mark the note itself asked for (a world grant's `nswp:world`) is kept as asked.
 */
export function checkedSigner(pubkey: string, raw: { signEvent(e: EventTemplate): Promise<unknown> }, site?: string): Signer {
  return {
    getPublicKey: async () => pubkey,
    async signEvent(template) {
      const signed = await raw.signEvent({ kind: template.kind, created_at: template.created_at, tags: template.tags, content: template.content });
      if (!verifyEvent(signed)) throw new SessionError("bad_signature", "The signer returned an event that doesn't verify.");
      if (signed.pubkey !== pubkey) throw new SessionError("wrong_identity", "The signer signed as a different identity than the one signed in.");
      if (signed.kind !== template.kind || signed.created_at !== template.created_at || signed.content !== template.content || !asAsked(signed.tags, template.tags, site)) {
        throw new SessionError("event_altered", "The signer changed the event before signing it.");
      }
      return signed;
    },
  };
}

/** Whether `signed` is `asked` exactly, or with one mark of the signer's added that names `site` and nothing else. */
function asAsked(signed: string[][], asked: readonly string[][], site?: string): boolean {
  const same = (tags: string[][]): boolean => JSON.stringify(tags) === JSON.stringify(asked);
  if (same(signed)) return true;
  if (!site || signed.length !== asked.length + 1) return false;
  return signed.some((t, i) => SITE_MARKS.includes(t[0] ?? "") && t.length === 2 && t[1] === site && same(signed.filter((_, j) => j !== i)));
}

/** Passes and grants: the kinds BitLogin signs only for the address they are reserved to (its §SW9.3, "Reserved"). */
export const RESERVED_KINDS: readonly number[] = [27300, 27302, 27303];

/**
 * The address BitLogin's own site knows BitPortal by, and signs passes and grants for (`KNOWN_APPS` in its
 * `embedded/permissions.ts`). It is what is gone by only where the sign-in address can't be asked: one too old
 * to say, or one that doesn't answer. Everywhere else the sign-in address is asked, and its answer stands.
 */
// Both of BitPortal's addresses while it moves to bitportal.network (docs/plans/move-to-bitportal-network.md; the owner,
// 2026-12-05: "bitportal.network is the main one going forward"): the old one until it is retired.
const NAMED_ADDRESSES: readonly string[] = ["https://portal.bitblocks.network", "https://bitportal.network", "https://www.bitportal.network"];
export const namedAddress = (origin: string): boolean => NAMED_ADDRESSES.includes(origin);

/** What the sign-in address said when it was asked whether it will have passes and grants signed here. Null until it has. */
let said: boolean | null = null;

/**
 * Whether a pass or a grant can be signed at this address. The sign-in address decides, and says so when
 * BitPortal tells it what it asks for: at BitPortal's own address, and at a local copy of BitPortal beside a
 * local copy of the sign-in address. Before it has answered, it is taken to be so only at BitPortal's own.
 */
export const holdsReserved = (origin: string = location.origin): boolean => said ?? namedAddress(origin);

export interface AppPermissions {
  name: string;
  sign: number[];
  appData: string[];
  read: number[];
}

/**
 * Everything BitPortal asks BitLogin to let it do as the visitor, which they are shown once, in BitLogin's own
 * window, before they allow it (BitLogin `docs/sign-in-window.md` §SW9.2):
 *
 * - 1: a post, from "My public feed" in their own room (`walk/notes.ts`).
 * - 27300: a pass for BitPortal's own room, and the Airlock's where a host names no sign-in address.
 * - 27302, 27303: a grant for a computer of their own, and for a world they are building (`walk/computers.ts`).
 * - 30004: the operator's list of worlds (`operator.ts`).
 * - 30078 under `bitportal/`: their settings, sealed to their own key, and read back (`sync.ts`).
 * - 37300: a world they announce (`/publish/`).
 *
 * `reserved` false leaves out the pass and the two grants: what is asked for at an address the sign-in address
 * won't sign those for, where naming them would have the whole set turned down.
 *
 * A rating of a world (NSWP-13, kind 37305) was added on 2026-11-20, on the owner's word.
 * Adding to this is adding to what every visitor is asked to allow: it is the owner's to change.
 *
 * `more` is what is asked for only once a visitor has used the thing that needs it (`askFor`; the owner's
 * decision of 2026-11-20: "only when someone first uses People or Messages"):
 *
 * - "people": 3, who they follow (NSWP-14). BitLogin lists it apart, under a warning.
 * - "messages": private messages (NSWP-14; NIP-17), and what Agents sends to their computers. To send: 13, a sealed
 *   message, and 10050, where their own reach them. To read: 13 and 1059. And 22242: signing in to a relay that
 *   asks (NIP-42), for that relay and its challenge alone, so messages reach relays that let in only who signs in
 *   (the owner's word of 2026-12-15: "Yes please cover as much as possible"). BitLogin lists reading messages,
 *   10050 and relay sign-in apart under a warning.
 * - "agent-files": 24242, putting files on a file host as them: what they send an agent, and the pictures an agent
 *   shows them (nswp-agents D399). It signs a file's deletion as well: BitPortal never asks for one.
 * - "bag": 37308, the items they have (NSWP-17). Asked the first time they put something in their bag or take
 *   something out. A bag is public, and nothing else is signed with it.
 *
 * Nobody is asked for these at sign-in unless this device has already been let.
 */
/** A report about a world (NIP-56; report.ts), asked for only when a visitor first reports one. */
export const REPORT_SIGN_KIND = 1984;
/** A sign-in to a relay that asks for one (NIP-42). */
export const RELAY_SIGN_IN_KIND = 22242;

export function permissionsFor(reserved: boolean, more: readonly Ask[] = []): AppPermissions {
  const messages = more.includes("messages");
  const sign = [1, ...(more.includes("people") ? [FOLLOWS_KIND] : []), ...(more.includes("bag") ? [BAG_KIND] : []), ...(more.includes("report") ? [REPORT_SIGN_KIND] : []), ...(messages ? [SEAL_KIND, MESSAGE_RELAYS_KIND, RELAY_SIGN_IN_KIND] : []), ...(more.includes("agent-files") ? [24242] : []), ...(reserved ? RESERVED_KINDS : []), 30004, 30078, 37300, RATING_KIND].sort((a, b) => a - b);
  return { name: "BitPortal", sign, appData: ["bitportal/"], read: [...(messages ? [SEAL_KIND, WRAP_KIND] : []), 30078] };
}

/** What BitPortal asks a visitor for only when they first use it, by name. */
export type Ask = "people" | "messages" | "bag" | "report" | "agent-files";
const ASKS: readonly Ask[] = ["people", "messages", "bag", "report"];
const ASKS_KEY = "bitportal:asks";

/**
 * What has been asked for and allowed on this device, beyond what everyone is asked at sign-in. It is kept for
 * the device, not the person: someone else who signs in here is asked for the same, and shown it.
 */
export function asks(): Ask[] {
  try {
    const kept = JSON.parse(localStorage.getItem(ASKS_KEY) ?? "[]") as unknown;
    return Array.isArray(kept) ? ASKS.filter((a) => kept.includes(a)) : [];
  } catch {
    return [];
  }
}
const keepAsks = (list: readonly Ask[]): void => {
  try {
    localStorage.setItem(ASKS_KEY, JSON.stringify(ASKS.filter((a) => list.includes(a))));
  } catch {
    /* a private window: asked again on the next page */
  }
};

/** Where a visitor signs in when the host names nowhere: BitLogin's own site (instance.ts, `signer`, says why). */
const SIGN_IN_ADDRESS = "https://bitlogin.network/";

/** The address BitPortal's visitors sign in at: the one this host names for worlds too, so there is one sign-in. */
export const signInAddress = (): string => INSTANCE.signer ?? SIGN_IN_ADDRESS;

/** The sign-in address's name, for saying where a password is typed. */
export function signInHost(): string {
  try {
    return new URL(signInAddress()).host;
  } catch {
    return "your sign-in address";
  }
}

/** What BitLogin's client says of this site: whether the visitor allowed it, and as whom. */
export interface SignInState {
  signedIn: boolean;
  pubkey?: string;
  name?: string;
  /** When what they allowed stops, in seconds. */
  until?: number;
  /** BitLogin alone decides whether a grant survives navigation. */
  remembered?: boolean;
  /** They allowed this site before, for less than it now asks: they have to be asked again. */
  needsMore?: boolean;
  /** Whether the sign-in address will show a visitor what this site asked for. Left out by one too old to say. */
  canAsk?: boolean;
  /**
   * This browser is the family's guest account, with `pubkey` (BitLogin docs/guest-accounts.md): an account BitLogin
   * made for a visitor who arrived signed out, not yet secured. `signedIn` stays false: a guest is nobody here for
   * everything but its bag, which BitLogin signs for it with no press (G4).
   */
  guest?: boolean;
}

/** BitLogin's client for an application (`bitlogin-client.js`), as far as BitPortal uses it. */
interface SignInClient {
  reviewBacklog?(request: RosterReview | BringRequest, options: { show: () => boolean }): Promise<unknown>;
  /** One approval signs and publishes a whole list of new requests. */
  readonly supportsBacklogBring?: boolean;
  ready(): Promise<SignInState>;
  state(): SignInState;
  onChange(listener: (state: SignInState) => void): () => void;
  signIn(): Promise<boolean>;
  /** Open the window at its account chooser. True if someone is signed in here once it closes. */
  switchAccount?(): Promise<boolean>;
  signOut(): Promise<void>;
  signEvent(e: EventTemplate): Promise<unknown>;
  nip44: { encrypt(peer: string, text: string): Promise<string> };
  decryptEvent(event: NostrEvent): Promise<string>;
  /**
   * A relay's sign-in (NIP-42), for a relay that asks, by a way of its own. BitLogin has one for worlds only
   * (docs/message-relay-sign-in.md): its client for an application has none, and signs a 22242 like any other kind
   * they allowed (`relay-sign-in.ts`).
   */
  messagesAuth?(relay: string, challenge: string): Promise<unknown>;
  /**
   * Put a note of a careful kind (0, 5, 10002) to the person on BitLogin's own page, and resolve with it signed
   * and checked, or null (BitLogin `docs/sign-in-window.md` §SW20). `show` is called once, when the signer says
   * the person is to be asked: true if this page had BitLogin's page shown itself (the panel), else the client
   * opens the window. Left out by a client too old to have it.
   */
  propose?(event: { kind: number; content: string; tags: string[][] }, o?: { show?: () => boolean | Promise<boolean> }): Promise<NostrEvent | null>;
  /**
   * Ask for a tip to be sent to a person, by their key (BitLogin `docs/paying.md`). BitPortal names no invoice and
   * no address: BitLogin's own page finds where that person is paid, shows who it is for, and pays from the
   * visitor's own wallet at their press. Resolves with something if it went, or null. `show` as for `propose`.
   * Left out by a client too old to have it.
   */
  tip?(tip: { to?: string; sats: number }, o?: { show?: () => boolean | Promise<boolean> }): Promise<{ preimage?: string } | null>;
  /**
   * A room pass for this site, made and signed by BitLogin for `session`, for an account or a guest: a guest's says
   * so (`["nswp:guest", "1"]`). Throws where refused. Left out by a client too old to have it.
   */
  roomPass?(session: string): Promise<NostrEvent>;
  /**
   * Sign in from the person's phone, for a headset (BitLogin docs/pair-a-headset.md, Way 1): BitLogin's own /headset/
   * page in a window, opened in the visitor's press, out of immersive VR. `opened`: whether the window really opened.
   * `done`: true once it has closed and someone is signed in here. Left out by a client too old to have it.
   */
  signInFromPhone?(): { opened: boolean; done: Promise<boolean> };
  /**
   * Make an account from the person's phone, for the guest this device is ("Create an account using Phone"):
   * BitLogin's /headset/#create page, as `signInFromPhone`. `done`: true once an account, no guest, is signed in here.
   * Left out by a client too old to have it.
   */
  createFromPhone?(): { opened: boolean; done: Promise<boolean> };
  /** Remove its frame and stop listening. */
  destroy(): void;
}

const RECORD = "bitportal:signed-in";
const GUEST_RECORD = "bitportal:guest";
/** Set by "Sign out" in BitPortal, and gone as somebody signs in. */
const SIGNED_OUT = "bitportal:signed-out";
/**
 * Whether nobody is signed in because they pressed "Sign out" in BitPortal, on this page or another. BitLogin's client
 * says that nobody is signed in and never why, so a no here is anything else: a sign-in that ran out or got lost, one
 * taken back at BitLogin itself, or nobody yet.
 */
export function signedOutHere(): boolean {
  try { return localStorage.getItem(SIGNED_OUT) !== null; } catch { return false; }
}
const markSignedOut = (out: boolean): void => {
  try { if (out) localStorage.setItem(SIGNED_OUT, "1"); else localStorage.removeItem(SIGNED_OUT); } catch { /* not kept: then it is not known */ }
};

/** The guest account a signer's state says this browser is, or null: signed in to an account, or nobody at all. */
export function guestOf(state: SignInState | null | undefined): string | null {
  // A guest is a guest, whether or not BitLogin's client also says it holds the application's set for it.
  return state && state.guest === true && isHex64(state.pubkey) ? state.pubkey : null;
}

/**
 * Who is signed in changed: told on this page the moment its own note changes (`keepRecord`), and when another page of
 * this site changes it (the browser's storage event, which a page never hears of its own writes). The one thing every
 * tab that shows who is signed in listens to (the Agents tab, the Agents page's title): a sign-in or sign-out made
 * on this page, on another, or in BitLogin's window is seen at once, with no reload (the owner, 2026-12-16: "after
 * logging in and going over to the agents tab i still see "Sign in to see the Claude Code and Codex sessions on your
 * computers."").
 */
const recordChanged = new Set<() => void>();
const tellRecordChanged = (): void => {
  // Where somebody was in Cyberspace, and what they searched for there, is theirs alone.
  passBack(whoIsHere());
  for (const fn of [...recordChanged]) fn();
};
let heardOtherPages = false;
export function onSignedInChange(fn: () => void): () => void {
  if (!heardOtherPages && typeof addEventListener === "function") {
    heardOtherPages = true;
    addEventListener("storage", (e: StorageEvent) => {
      if (e.key === null || e.key === RECORD || e.key === GUEST_RECORD) tellRecordChanged();
    });
  }
  recordChanged.add(fn);
  return () => recordChanged.delete(fn);
}

/** Write down who the signer says is signed in, or which guest this browser is: public keys and a name, nothing that could sign. */
function keepRecord(state: SignInState): void {
  try {
    const before = `${localStorage.getItem(RECORD)}|${localStorage.getItem(GUEST_RECORD)}`;
    if (state.signedIn) markSignedOut(false);
    if (state.signedIn && isHex64(state.pubkey)) localStorage.setItem(RECORD, JSON.stringify({ pubkey: state.pubkey, ...(state.name ? { name: state.name } : {}), until: state.until ?? 0 }));
    else localStorage.removeItem(RECORD);
    const guest = guestOf(state);
    if (guest) localStorage.setItem(GUEST_RECORD, JSON.stringify({ pubkey: guest }));
    else localStorage.removeItem(GUEST_RECORD);
    if (`${localStorage.getItem(RECORD)}|${localStorage.getItem(GUEST_RECORD)}` !== before) tellRecordChanged();
  } catch {
    /* not kept: every page asks the signer anyway */
  }
}

/**
 * The guest account this browser last was, read from its own note of it, as `knownSignedIn` is: for the page that
 * keeps the screen, which shows the guest's bag over a world and signs nothing. Null where someone is signed in.
 */
export function knownGuest(): string | null {
  try {
    if (knownSignedIn()) return null;
    const kept = JSON.parse(localStorage.getItem(GUEST_RECORD) ?? "null") as { pubkey?: unknown } | null;
    return kept && isHex64(kept.pubkey) ? kept.pubkey : null;
  } catch {
    return null;
  }
}

/** Who is here by this browser's own notes: their account, their guest account, or "" for nobody yet. */
export function whoIsHere(): Who {
  const account = knownSignedIn();
  if (account) return accountWho(account.pubkey);
  const guest = knownGuest();
  return guest ? guestWho(guest) : "";
}

/**
 * Who the signer last said was signed in, read from this browser's own note of it, with nothing loaded and nothing
 * asked. For the Airlock, which must never wait on another site and never shows a sign-in: it decides only whose
 * home to go to and what the screen says. It can sign nothing, and nothing is signed on its word.
 */
export function knownSignedIn(now: number = Date.now()): { pubkey: string; name?: string } | null {
  try {
    const kept = JSON.parse(localStorage.getItem(RECORD) ?? "null") as { pubkey?: unknown; name?: unknown; until?: unknown } | null;
    if (!kept || !isHex64(kept.pubkey)) return null;
    if (typeof kept.until === "number" && kept.until > 0 && kept.until * 1000 <= now) return null;
    const name = typeof kept.name === "string" ? cleanName(kept.name) : "";
    return name ? { pubkey: kept.pubkey, name } : { pubkey: kept.pubkey };
  } catch {
    return null;
  }
}

/**
 * A panel in place of the window: where this page is shown inside the page that keeps the screen, BitLogin's own
 * panel is drawn over it there, and no window opens (src/shell/panel.ts). The page says whether there is one and
 * asks for it (the room does, with the kit's words for it); this file only chooses between the two.
 */
export interface SignInPanel {
  /** Whether a panel would be shown just now, for BitLogin's address. */
  offered(): boolean;
  /**
   * Ask for it, from the visitor's press. Resolves once it has gone: `up` is whether it ever came up, and
   * `allowed` whether the sign-in address said the visitor said yes (a hint for not waiting on a no).
   */
  ask(mode: "ask" | "switch" | "secure"): Promise<{ up: boolean; allowed: boolean }>;
}
let panel: SignInPanel | null = null;
/** For a page that can be shown a panel: say so. */
export function usePanel(p: SignInPanel | null): void {
  panel = p;
}
/** How long the signer is given to say who is signed in, once the panel has gone having been told yes. */
const SAID_YES_MS = 4000;
/**
 * BitLogin's client looks every 400 ms whether its window was closed, and says no at once where the browser opened none.
 * So a no sooner than this, counted from when its frame is ready and it opens the window, is the browser's and never
 * theirs, however quickly they close it (test/window-held-back.test.ts holds the client to it).
 */
const HELD_BACK_MS = 350;
/**
 * The window's question, in the panel if there is one: the same answer either way. The signer is what says who is
 * signed in; the panel only says when to look.
 */
const ask = (c: SignInClient, mode: "ask" | "switch"): Promise<boolean> => whileOpen(askWindow(c, mode));
/** The last sign-in they asked for ended with no window at all. */
let windowHeld = false;
/**
 * After a sign-in that came to nothing: whether the browser held BitLogin's window back, and not they who closed it. BitLogin's
 * client says only "no" to both; HELD_BACK_MS tells them apart. Then a button is offered; somebody who closed it knows.
 */
export const signInHeldBack = (): boolean => windowHeld;
/** An earlier question of this page still stands in BitLogin's window: its client brings that to the front and says no at once. */
const questionStands = (): boolean => {
  const shown = (globalThis as { [k: symbol]: { window?: Window } | null | undefined })[Symbol.for("bitlogin:question-window")];
  return !!shown?.window && !shown.window.closed;
};
async function askWindow(c: SignInClient, mode: "ask" | "switch"): Promise<boolean> {
  windowHeld = false;
  if (theirs.length) return false;
  if (!panel?.offered()) {
    // The client opens its window as soon as its frame is ready.
    let began = Infinity;
    void c.ready().then(() => (began = Date.now()), () => {});
    const ok = await (mode === "switch" && c.switchAccount ? c.switchAccount() : c.signIn());
    windowHeld = !ok && !questionStands() && began !== Infinity && Date.now() - began < HELD_BACK_MS;
    return ok;
  }
  const yes = (): boolean => {
    const state = c.state();
    return mode === "switch" ? state.signedIn : state.signedIn && !state.needsMore;
  };
  const { up, allowed } = await panel.ask(mode);
  if (!up) return false;
  // Closed without a yes: nothing changed, whoever was signed in before.
  if (!allowed) return mode === "ask" && yes();
  if (yes()) return true;
  // Told yes, and the signer hasn't said so yet: it says a moment after the key is handed to it.
  return new Promise<boolean>((done) => {
    const stop = c.onChange(() => {
      if (!yes()) return;
      clearTimeout(timer);
      stop();
      done(true);
    });
    const timer = setTimeout(() => {
      stop();
      done(yes());
    }, SAID_YES_MS);
  });
}

let client: Promise<SignInClient | null> | null = null;
/** The client once it is made, for a press: a window may only be opened while the press is still being handled. */
let made: SignInClient | null = null;
/** What each client was made to ask for, beyond the usual. Another page may have been allowed more since. */
const askedOf = new WeakMap<SignInClient, readonly Ask[]>();
/** Make a client that asks for the usual and this much more. Set once the first is made. */
let factory: ((more: readonly Ask[]) => SignInClient) | null = null;
/**
 * Everything on this page that is told when who is signed in changes. They are told by whichever client is the
 * page's now, and by none while one is being changed for another (`askFor`): a visitor who is asked for more is
 * not signed out and in again on the page behind the window.
 */
const hub = new Set<(state: SignInState) => void>();
let changing: Ask | null = null;
/** Presentation only. The temporary file prompt must not close the active conversation. */
export const askingForAgentFiles = () => changing === "agent-files";
// This is only a hint to skip reopening the permission window. Never infer it
// from a previous account or page. BitLogin still verifies and signs each
// distinct upload on the exact live client.
let fileGrant: { client: SignInClient; owner: string; until?: number } | undefined;
/** The signer said it holds them for files, and then wouldn't sign for one: next time they are asked in its window. */
let fileRefused = false;
/** What the frame made last for a press was asked for besides, in `asks()`'s words. */
let readyWith = "";
/** The look without a window, once a page (`filesHeld`), and the frame it was done in while that one signs for files. */
let filesLook: Promise<boolean> | undefined;
let fileFrame: SignInClient | undefined;
function dropGrant(): void {
  fileGrant = undefined;
  fileFrame?.destroy();
  fileFrame = undefined;
}

function grantMatches(state: SignInState, owner: string, until?: number): boolean {
  const now = Date.now();
  return state.signedIn && !state.guest && !state.needsMore && state.pubkey === owner &&
    (until === undefined || until * 1000 > now) &&
    (state.until === undefined || state.until * 1000 > now);
}

export function canShareAgentFiles(): boolean {
  if (!fileGrant || changing || !made) return false;
  const c = fileGrant.client;
  if ((c === made || c === fileFrame) && grantMatches(c.state(),fileGrant.owner,fileGrant.until) &&
      knownSignedIn()?.pubkey === fileGrant.owner) return true;
  dropGrant();
  return false;
}
const attach = (c: SignInClient): void => {
  c.onChange((state) => {
    if (c !== made) return;
    if (fileGrant && !grantMatches(state,fileGrant.owner,fileGrant.until)) dropGrant();
    if (changing) return;
    for (const fn of hub) fn(state);
  });
};

/**
 * The family of sites this page belongs to, as BitLogin writes it (its docs/site-family.md): `https://*.<domain>`,
 * from this page's own address as the browser reports it, never from anything a page says. The domain is the
 * registrable one, by the kit's own reading of the Public Suffix List (`checkDestination`): `example.co.uk` under
 * `co.uk`, never `co.uk` itself. BitLogin checks it again and takes only a family it knows. None for an address
 * that isn't https, has a port of its own, is a number (a local copy), or has no registrable domain.
 */
export function familyOf(origin: string): string | null {
  let url: URL;
  try {
    url = new URL(origin);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.port !== "" || url.origin !== origin) return null;
  const read = checkDestination(origin);
  const domain = read.ok ? read.value.registrableDomain : null;
  // A name with no dot in it (`localhost`, a machine's own name) is no family of anyone's.
  return domain && domain.includes(".") ? `https://*.${domain}` : null;
}

/** What BitLogin's client library is asked to make, by this page: the options are all here, so they can be tested. */
export interface BitLoginModule {
  createBitLoginClient(o: { at: string; permissions: unknown; family?: string; guest?: boolean }): SignInClient;
}
/**
 * How this page makes a client of BitLogin's: what it asks for, and its family where it has one (`familyOf`). With
 * its family it asks to be the family's guest where nobody is signed in on this browser (BitLogin
 * docs/guest-accounts.md G3; the owner, 2026-11-25: the bag "should be available with our starter items to any
 * guest"). An account wins: BitLogin makes no guest where one is signed in here.
 */
export function clientMaker(mod: BitLoginModule, at: string, origin: string): (reserved: boolean, more: readonly Ask[]) => SignInClient {
  const family = familyOf(origin);
  return (reserved, more) => mod.createBitLoginClient({ at, permissions: permissionsFor(reserved, more), ...(family ? { family, guest: true } : {}) });
}

/**
 * BitLogin's client for this page: one unseen frame of the sign-in address's signer, told what BitPortal asks
 * for, and that it asks for its whole family at the first sign-in (BitLogin's `family`: "stay signed in at every
 * bitblocks.network site", the owner, 2026-11-25: "These logins should carry. especialy when on the same domain").
 * An older sign-in address doesn't know the option and says nothing of it: then it is as before, one site at a time. Made once a page, the first time anything asks who is signed in. Null where it can't be made.
 *
 * BitPortal holds no key and no password, and none is typed on any page of it: the frame signs what the visitor
 * allowed, in BitLogin's own window, and refuses everything else.
 */
function signInClient(): Promise<SignInClient | null> {
  return (client ??= (async () => {
    try {
      const at = new URL(await toLocal(signInAddress())).origin;
      hearSlow(at);
      const url = "/vendor/bitlogin/bitlogin-client.js";
      const mod = (await import(/* @vite-ignore */ url)) as BitLoginModule;
      const make = clientMaker(mod, at, location.origin);
      const asking = (reserved: boolean, more: readonly Ask[] = asks()) => {
        const c = make(reserved, more);
        askedOf.set(c, more);
        return c;
      };
      // Everything is asked for, and the sign-in address says whether it will show a visitor that. Where it won't
      // (an address it signs no pass or grant for), the same is asked again without those, so signing in still
      // works there and only what needs them is missing. One too old to say, or silent, is asked as before: for
      // everything at BitPortal's own address, and for the rest elsewhere.
      let c = asking(true);
      const first = await answered(c);
      const can = first?.canAsk;
      const reserved = can ?? namedAddress(location.origin);
      if (!reserved) {
        c.destroy();
        c = asking(false);
      }
      if (can !== undefined) said = can;
      made = c;
      factory = (more) => asking(reserved, more);
      hub.add(keepRecord);
      attach(c);
      return made;
    } catch {
      return null;
    }
  })());
}

/**
 * When the sign-in address last refused something only because this site had asked for much in a short while (BitLogin
 * docs/sign-in-window.md, "A refusal says why": `why: "slow"`). Its client throws the same for every refusal, so the
 * answer itself is heard, before the client hears it: this listener is added before the client is made.
 */
let slowAt = -1;
let hearing = "";
function hearSlow(at: string): void {
  if (hearing === at) return;
  hearing = at;
  addEventListener("message", (e) => {
    const d = e.data as { nswp?: unknown; t?: unknown; why?: unknown } | null;
    if (e.origin === at && d && typeof d === "object" && d.nswp === "nswp-signer" && d.t === "refused" && d.why === "slow") slowAt = performance.now();
  });
}
/** Why a signature asked for at `since` (`performance.now()`) failed with `error`: busy, no answer, or a no. */
export function whyUnsigned(error: unknown, since: number): "slow" | "silent" | "no" {
  if (slowAt >= since) return "slow";
  return error instanceof Error && /did not answer/.test(error.message) ? "silent" : "no";
}

/** Whether the sign-in address gave no answer when last asked who is signed in: not the same as "nobody is". */
let silent = false;
export const signInSilent = (): boolean => silent;

/**
 * What a person has open on BitLogin's own page just now, asked through this page's client: signing in, in a window or
 * the panel or from a phone, securing an account, a note put to them, a tip. The answer comes back to that client and no
 * other, so it is never replaced under them. Each ends by
 * itself: a tip or a note in BitLogin's client after five minutes and ten seconds, a window's or a phone's question once
 * its window is closed.
 */
let withPerson = 0;
const whileOpen = <T>(asked: Promise<T>): Promise<T> => {
  withPerson++;
  const end = (): void => void withPerson--;
  asked.then(end, end);
  return asked;
};
/** The tips and notes the person has in progress just now: kept open, so nothing else is asked at BitLogin meanwhile. */
const theirs: ("tip" | "note")[] = [];
const whileTheirs = <T>(what: "tip" | "note", asked: Promise<T>): Promise<T> => {
  theirs.push(what);
  const end = (): void => void theirs.splice(theirs.indexOf(what), 1);
  asked.then(end, end);
  return whileOpen(asked);
};
/** What to say, in place of asking for anything else, while their own tip or note is open; "" where none is. */
export const stillOpenWords = (): string => (theirs.length ? `Your ${theirs[0]} is still open at ${signInHost()}. Finish it there first, then press this again.` : "");
/** Whether a tip of theirs is open there just now. */
export const tipOpen = (): boolean => theirs.includes("tip");

/** Whether the client may be replaced: nobody is using it, and nothing is being changed about it. */
export const signInFree = (): boolean => !changing && !waitingFor && withPerson === 0;

/**
 * A new frame of the sign-in address in place of one that doesn't answer: one whose page never loaded never does,
 * however often it is asked. Call it only straight after an asking that got no answer. Whoever listens
 * (`onSignInChange`) hears the new one. False, and nothing done, where it isn't `signInFree`.
 */
export function askSignInAfresh(): boolean {
  if (!signInFree()) return false;
  if (!made || !factory) {
    client = null;
    return true;
  }
  fileGrant = undefined;
  made.destroy();
  const c = factory(asks());
  made = c;
  client = Promise.resolve(c);
  attach(c);
  return true;
}

/** How long a page waits for the sign-in address to say who is signed in, before carrying on as nobody. */
const ANSWER_MS = 8000;

/** What the signer says to being told what is asked for, or null if it doesn't answer in time. Nothing is written down. */
async function answered(c: SignInClient): Promise<SignInState | null> {
  try {
    const ok = await Promise.race([c.ready().then(() => true), new Promise<false>((done) => setTimeout(() => done(false), ANSWER_MS))]);
    return ok ? c.state() : null;
  } catch {
    return null;
  }
}

/** What the signer says now, or null if it doesn't answer in time. */
async function settled(c: SignInClient): Promise<SignInState | null> {
  try {
    // `ready()` answers with what was so the first time it was asked. What is so now is `state()`.
    const answered = await Promise.race([c.ready().then(() => true), new Promise<false>((done) => setTimeout(() => done(false), ANSWER_MS))]);
    if (c !== made) return null;
    silent = !answered;
    if (!answered) return null;
    const state = c.state();
    // A background read can race the permission window just like onChange.
    // Wait for settle() to publish the result. The caller still sees the
    // actual signer state and cannot use a permission that hasn't been granted.
    if (!askingForAgentFiles() || state.signedIn) keepRecord(state);
    return state;
  } catch {
    if (c === made) silent = true;
    return null;
  }
}

const appSigner = (c: SignInClient, pubkey: string): Signer => checkedSigner(pubkey, c, location.origin);

/**
 * Follows who is signed in on this page: called once with what the signer says, and again whenever that changes
 * (they signed in, in BitLogin's window, or out). `error` says why nobody could be asked.
 */
export function watchSignIn(onChange: (session: Session | null, error?: SessionError, state?: SignInState) => void): void {
  void (async () => {
    const c = await signInClient();
    if (!c) return onChange(null, new SessionError("no_signer", `${signInHost()} couldn't be reached, so nobody can sign in just now.`, true));
    const tell = (state: SignInState) => onChange(state.signedIn && isHex64(state.pubkey) ? { pubkey: state.pubkey, method: "bitlogin", signer: appSigner(made ?? c, state.pubkey), ...(state.name ? { name: state.name } : {}) } : null, undefined, state);
    hub.add(tell);
    const first = await settled(c);
    if (first) tell(first);
    else onChange(null, new SessionError("no_signer", `${signInHost()} didn't answer, so nobody can sign in just now.`, true));
  })();
}

/**
 * Open BitLogin's window, where the visitor signs in and is asked once whether BitPortal may act as them. Call it
 * from their own press, on a page that is already watching (`watchSignIn`): a browser opens a window only for a
 * press. Resolves true once they allowed it, false if they closed the window, said no, or it was blocked.
 */
/**
 * BitLogin's sign-in window, never its panel: for a headset, where the press takes them out of VR (the kit's
 * `outOfVr`) and a panel drawn over the page would first have to load. The window is opened here, in the press,
 * empty and by BitLogin's own name for it; BitLogin's client then puts its page in that same window, after the
 * moment it takes to introduce itself, which a browser would no longer count as the press. `shown`: whether the
 * window opened. `done`: true once someone is signed in here with BitPortal's set (for "switch": signed in at all).
 * Null where nothing is ready to ask.
 */
export function signInWindow(mode: "ask" | "switch" = "ask"): { shown: boolean; done: Promise<boolean> } | null {
  const c = made;
  if (!c || theirs.length) return null;
  let opened: Window | null = null;
  try {
    opened = window.open("", "bitlogin-connect", signInWindowFeatures());
  } catch {
    opened = null;
  }
  windowHeld = !opened;
  const asked = whileOpen(mode === "switch" && c.switchAccount ? c.switchAccount() : c.signIn());
  const done = asked
    .then(() => {
      const state = c.state();
      return mode === "switch" ? state.signedIn : state.signedIn && !state.needsMore;
    })
    .catch(() => false);
  return { shown: !!opened, done };
}

export async function signIn(): Promise<boolean> {
  const c = made ?? (await signInClient());
  if (!c) return false;
  try {
    return await ask(c, "ask");
  } catch {
    return false;
  }
}

/**
 * Open BitLogin's "Secure this account" for this browser's guest (BitLogin docs/guest-accounts.md G6), from the
 * visitor's press: in the panel of the page that keeps the screen, or else in a panel this page draws itself
 * (`own`, own-panel.ts). Never in a window: a window of BitLogin's own can't see the guest.
 *
 * - "secured": they are no longer a guest here: an account of their own now, by the same key.
 * - "not": the panel came and went, and they are still the guest.
 * - "no-panel": no panel can be drawn here (a page framed by something else, or not at BitPortal's own address).
 */
export async function secureAccount(own?: { offered(): boolean; show(mode: "secure"): Promise<{ up: boolean; allowed: boolean }> }): Promise<"secured" | "not" | "no-panel"> {
  const c = made ?? (await signInClient());
  if (!c || theirs.length) return "not";
  const shown = panel?.offered() ? panel.ask("secure") : own?.offered() ? own.show("secure") : null;
  if (!shown) return "no-panel";
  const { up } = await whileOpen(shown);
  if (!up) return "no-panel";
  const still = (): boolean => guestOf(c.state()) !== null;
  if (!still()) return "secured";
  // Secured, the signer says so a moment after the panel has gone.
  return new Promise((done) => {
    const stop = c.onChange(() => {
      if (still()) return;
      clearTimeout(timer);
      stop();
      done("secured");
    });
    const timer = setTimeout(() => {
      stop();
      done(still() ? "not" : "secured");
    }, SAID_YES_MS);
  });
}

/** A window that was asked for and couldn't be opened while the press lasted: the next press opens it at once. */
let waitingFor: Ask | null = null;

/**
 * Ask the visitor for one thing more, in BitLogin's window: what is needed by something they have just pressed
 * (following someone). Call it from that press.
 *
 * - "allowed": they said yes. Agent file access lasts only on this client. Other choices are kept on this device.
 * - "declined": they said no, or closed the window. They are signed in as they were, with what they had allowed.
 * - "blocked": the window couldn't be opened while the press lasted (the sign-in address had to be loaded again
 *   first, and some browsers only open a window at once). Press again: it is ready now.
 * - "open": their own tip or note is still open there, which is kept open: nothing was asked (`stillOpenWords`).
 *
 * The sign-in address shows a site one question, for everything it asks. So this page's frame of it is put away
 * and one that asks for the more is put in its place, before the window opens: two frames would be two questions,
 * and the window would not know which to show. While that is done nothing on the page is told that anyone signed
 * out, because nobody did.
 */
export async function askFor(what: Ask): Promise<"allowed" | "declined" | "blocked" | "open"> {
  const old = made;
  if (!old || !factory) return "declined";
  if (what === "agent-files" && canShareAgentFiles()) return "allowed";
  if (theirs.length) return "open";
  const settle = (c: SignInClient): void => {
    changing = null;
    const state = c.state();
    for (const fn of hub) fn(state);
  };
  const back = async (): Promise<void> => {
    waitingFor = null;
    dropGrant();
    made?.destroy();
    const c = factory!(asks());
    made = c;
    client = Promise.resolve(c);
    attach(c);
    await answered(c);
    settle(c);
  };
  // An Allow replaces what BitLogin keeps for this site, it adds nothing to it. So the frame that opens the window asks
  // for everything allowed so far, as it is at this press, and never for this alone: held for less, every page would
  // look signed out. One kept ready after a blocked window is made anew where another page has been allowed more since.
  const whole = asks().join();
  if (!asks().includes(what) && (waitingFor !== what || readyWith !== whole)) {
    changing = what;
    readyWith = whole;
    dropGrant();
    old.destroy();
    const c = factory([...asks(), what]);
    made = c;
    client = Promise.resolve(c);
    attach(c);
  }
  const c = made!;
  let ok = false;
  // The sign-in address may hold their yes already: a BitBlocks site has its set without a question (BitLogin
  // docs/no-allow.md NA9), and a yes of another day is kept there. Then there is nothing to open a window for, and a
  // window the browser blocked would have been taken for a no, at every press (the owner, 2026-12-22).
  const known = await answered(c);
  if (c !== made) return "declined";
  ok = !(what === "agent-files" && fileRefused) && !!known && isHex64(known.pubkey) && grantMatches(known, known.pubkey);
  if (!ok) {
    try {
      ok = await ask(c, "ask");
    } catch {
      ok = false;
    }
  }
  if (c !== made) return "declined";
  if (ok) {
    waitingFor = null;
    // Files are never asked for as a page signs in: where BitLogin came to hold them for less, the whole page would
    // look signed out. BitLogin keeps that yes itself, and `filesHeld` finds it on the next page without a question.
    if (what !== "agent-files") keepAsks([...asks(), what]);
    else {
      fileRefused = false;
      const state = c.state();
      if (isHex64(state.pubkey) && grantMatches(state,state.pubkey)) {
        fileGrant = { client:c, owner:state.pubkey, until:state.until };
      }
    }
    settle(c);
    return "allowed";
  }
  // Already asked for on this device, and they closed the window: nothing to put back.
  if (asks().includes(what)) {
    settle(c);
    return "declined";
  }
  // No window at all, the first time: it stays ready for one more press, and is put back if none comes.
  if (waitingFor !== what && windowHeld && !c.state().signedIn) {
    waitingFor = what;
    const putBack = (): void => {
      if (waitingFor !== what || made !== c) return;
      // Not under a tip or a note they have open just then: once it is done.
      if (withPerson) return void setTimeout(putBack, 5000);
      void back();
    };
    setTimeout(putBack, 60_000);
    return "blocked";
  }
  await back();
  return "declined";
}

/**
 * Whether BitLogin signs file uploads for them, found out without a window, so a page may ask this by itself. A second
 * frame of BitLogin's is asked beside the page's own, and then signs for them. The page's own frame stays as it is:
 * putting it away here would lose what it is just opening or sending, and a no for files never costs them the sign-in.
 */
export function filesHeld(): Promise<boolean> {
  if (canShareAgentFiles()) return Promise.resolve(true);
  const me = knownSignedIn()?.pubkey;
  if (!me || !made || changing || waitingFor || fileRefused) return Promise.resolve(false);
  return (filesLook ??= lookForFiles(made, me));
}
async function lookForFiles(own: SignInClient, me: string): Promise<boolean> {
  const c = factory!([...asks(), "agent-files"]);
  const state = await answered(c);
  const held = made === own && !changing && !fileRefused && knownSignedIn()?.pubkey === me && !!state && grantMatches(state, me);
  // Asked again after a sign-in as someone else, or once they have allowed it from a press.
  if (made !== own || knownSignedIn()?.pubkey !== me) filesLook = undefined;
  if (!held) {
    c.destroy();
    return false;
  }
  // They allowed it from a press meanwhile.
  if (canShareAgentFiles()) {
    c.destroy();
    return true;
  }
  filesLook = undefined;
  fileFrame = c;
  c.onChange((s) => {
    if (fileFrame === c && !grantMatches(s, me)) dropGrant();
  });
  fileGrant = { client: c, owner: me, ...(state.until === undefined ? {} : { until: state.until }) };
  return true;
}

/** Whether this page's own frame may already do this for them. */
const holds = (what: Ask): boolean => !!made && !!askedOf.get(made)?.includes(what) && !!made.state().signedIn && !needsAllow();
export const messagesReady = (): boolean => holds("messages");
/** The looks under way, one after another: each puts a frame in the place of the page's own. */
const looks = new Map<Ask, Promise<boolean>>();
let lastLook: Promise<unknown> = Promise.resolve();
/** Who BitLogin said it doesn't hold a thing for, on this page: not looked for again until a press. */
const heldNot = new Map<Ask, string>();
/** Until when silence isn't waited for again: each message would wait for it. */
let heldSilent = 0;

/**
 * Whether BitLogin lets this page do a thing for them, found out without a window: a BitBlocks site has its set for
 * whoever is signed in at BitLogin (its docs/no-allow.md NA9). The owner, 2026-12-25: agents must work "with just the
 * users profile logged into bitportal and no extra stepps". So this is asked first, and a window only after a no, from
 * a press. Asked with no press only for what another page of this site was allowed already, and for messages by
 * someone who uses Agents: their private messages are read then.
 *
 * A second frame is asked, and takes the place of the page's own at a yes. The old one stays a minute for what it is
 * just signing. At a no nothing changes, and nobody looks signed out.
 */
export function held(what: Exclude<Ask, "agent-files">, o: { pressed?: boolean } = {}): Promise<boolean> {
  if (holds(what)) return Promise.resolve(true);
  const me = knownSignedIn()?.pubkey;
  const may = (): boolean => !!me && !!made && !!factory && signInFree() && knownSignedIn()?.pubkey === me;
  if (!may() || ((heldNot.get(what) === me || Date.now() < heldSilent) && !o.pressed)) return Promise.resolve(false);
  const under = looks.get(what);
  if (under) return under;
  const look = lastLook.then(() => holds(what) || (may() && lookFor(what, made!, me!))).finally(() => looks.delete(what));
  looks.set(what, look);
  lastLook = look.catch(() => false);
  return look;
}
export const messagesHeld = (o: { pressed?: boolean } = {}): Promise<boolean> => held("messages", o);
async function lookFor(what: Ask, own: SignInClient, me: string): Promise<boolean> {
  const whole = asks().join();
  const more = ASKS.filter((a) => a === what || asks().includes(a));
  const c = factory!(more);
  const state = await answered(c);
  const asBefore = made === own && signInFree() && knownSignedIn()?.pubkey === me;
  // Another page was allowed something meanwhile: this frame may lack it, so one is asked that has it all.
  if (asBefore && asks().join() !== whole) {
    c.destroy();
    return lookFor(what, own, me);
  }
  if (!asBefore || !state || !grantMatches(state, me)) {
    c.destroy();
    if (asBefore && state) heldNot.set(what, me);
    if (!state) heldSilent = Date.now() + 60_000;
    return false;
  }
  heldNot.delete(what);
  keepAsks(more);
  made = c;
  client = Promise.resolve(c);
  attach(c);
  setTimeout(() => own.destroy(), 60_000);
  for (const fn of hub) fn(state);
  return true;
}
/**
 * The page's client, for a thing another page of this site was allowed: this page's own frame was made before that yes,
 * and would be refused it.
 */
const clientFor = async (what: Exclude<Ask, "agent-files">, expected: string): Promise<SignInClient | null> => {
  const c = await signInClient();
  return c && asks().includes(what) && !askedOf.get(c)?.includes(what) && knownSignedIn()?.pubkey === expected && (await held(what)) ? made : c;
};

/**
 * Open BitLogin's window at its account chooser, where the visitor picks who to be here, or signs in as someone
 * new. Call it from their own press. BitPortal never sees the accounts on offer, and stays signed in as before
 * until they allow it as another. Resolves true if someone is signed in here once the window closes; who that is
 * comes the usual way (`watchSignIn`).
 */
export async function switchAccount(): Promise<boolean> {
  const c = made ?? (await signInClient());
  if (!c) return false;
  try {
    return await ask(c, "switch");
  } catch {
    return false;
  }
}

/**
 * Whether this page's sign-in address can sign this device in from the person's phone (a client that has it).
 */
export function canSignInFromPhone(): boolean {
  return typeof made?.signInFromPhone === "function";
}

/**
 * Sign this device in from the person's phone ("Sign In using Phone", the owner's words), for a headset where nothing
 * can be typed: BitLogin's own /headset/ page in a window, where its code, QR and the number to match are shown, never
 * on this site. Call it in their press, out of immersive VR: the window is opened at once, so nothing is awaited first.
 * Only where nobody is signed in here, or it is a guest. `opened`: whether the window opened; `done`: true once
 * someone is signed in. Null where this page's sign-in address can't.
 */
export function signInFromPhone(): { opened: boolean; done: Promise<boolean> } | null {
  if (!made?.signInFromPhone || theirs.length) return null;
  try {
    const p = made.signInFromPhone();
    return { opened: p.opened, done: whileOpen(p.done).catch(() => false) };
  } catch {
    return null;
  }
}

export function visitOnly(account: string): boolean {
  const current = made?.state();
  return !!current?.signedIn && current.pubkey === account && current.remembered === false;
}

/**
 * Whether somebody is signed in here and surely still is after the page has loaded again, with nothing of BitLogin's open
 * or being asked just now. BitLogin says `remembered: false` of some who stay signed in as well (signed in at BitLogin,
 * with no Allow here), so a no here is only "not sure": never tell anyone from it that they'd be signed out.
 */
export function keptSignIn(): boolean {
  const current = made?.state();
  return !!current?.signedIn && current.remembered === true && signInFree();
}

/**
 * Whether the sign-in address holds someone here for less than BitPortal asks (BitLogin's `needsMore`): what a phone
 * pairing gives, which signs a device in as a site and never carries an application's set (BitLogin
 * docs/pair-a-headset.md, P1). BitPortal then sees nobody until they press Sign in here and allow the rest.
 */
export function needsAllow(): boolean {
  return heldForLess(made?.state());
}
/** Never for a guest: BitLogin says `needsMore` of it too, and there is no account of theirs to allow more for. They sign in. */
export const heldForLess = (state: SignInState | null | undefined): boolean => state?.needsMore === true && state.guest !== true;

/** Whether this page's sign-in address can make an account from the person's phone (a client that has it). */
export function canCreateFromPhone(): boolean {
  return typeof made?.createFromPhone === "function";
}

/**
 * Make an account from the person's phone, for the guest this device is ("Create an account using Phone", the owner's
 * words): BitLogin's own /headset/#create page in a window, as `signInFromPhone`. Call it in their press, out of
 * immersive VR. Null where this page's sign-in address can't.
 */
export function createFromPhone(): { opened: boolean; done: Promise<boolean> } | null {
  if (!made?.createFromPhone || theirs.length) return null;
  try {
    const p = made.createFromPhone();
    return { opened: p.opened, done: whileOpen(p.done).catch(() => false) };
  } catch {
    return null;
  }
}

/**
 * Put a note of a careful kind to the visitor themselves, on BitLogin's own page: its panel where this page is
 * shown inside the page that keeps the screen, its window otherwise. Call it from their press, on a page that is
 * already watching (`watchSignIn`). Resolves with the note, signed by them and checked by BitLogin's client to be
 * exactly what was put to them, or null: they said no, it took too long, or this sign-in address can't do it.
 *
 * It widens nothing BitPortal may sign on its own say (`permissionsFor` is untouched): nothing is signed but at
 * the visitor's press on BitLogin's page, which shows them what it is.
 */
export async function proposeToPerson(note: { kind: number; content: string; tags: string[][] }): Promise<NostrEvent | null> {
  const c = made;
  if (!c?.propose || theirs.length) return null;
  try {
    return await whileTheirs("note", c.propose(note, { show: showAsking }));
  } catch {
    return null;
  }
}

/** An explicit press opens BitLogin's own review. No persistent signing permission. */
export function canReviewRoster(owner: string): boolean {
  const state = made?.state();
  return !!state?.signedIn && !state.guest && state.pubkey === owner && isHex64(owner) &&
    typeof made?.reviewBacklog === "function";
}

/** The same for a list of new requests (board-bring.ts), where this BitLogin knows how. */
export const canBring = (owner: string): boolean => canReviewRoster(owner) && made?.supportsBacklogBring === true;

export async function reviewRoster(request: RosterReview | BringRequest): Promise<unknown> {
  const client = made;
  if (!client?.reviewBacklog || !canReviewRoster(request.owner)) return null;
  try {
    const result = await client.reviewBacklog(request, { show: showAsking });
    return client === made && canReviewRoster(request.owner) ? result : null;
  } catch {
    return null;
  }
}

/** Have BitLogin's page shown in its panel, where there is one: true if it was asked for, so the client opens no window. */
function showAsking(): boolean {
  if (!panel?.offered()) return false;
  // Asked for and not waited on: BitLogin's client is what hears the answer.
  void panel.ask("ask").catch(() => undefined);
  return true;
}

/** What became of a tip, in the kit's words for it (its `PayAnswer`). */
export type TipAnswer = { is: "paid"; preimage: string | null; proven: boolean } | { is: "declined" } | { is: "refused"; words: string } | { is: "unanswered" };

/**
 * Ask the visitor's sign-in address to send a tip to a person in the room, by their key. Call it from the
 * visitor's press, on a page that is already watching (`watchSignIn`). BitLogin's own page says who it is for and
 * how much, and pays from the visitor's own wallet only at their press there: its panel inside the page that
 * keeps the screen, its window otherwise. Once it was asked, anything but a yes is "unanswered": BitLogin's client gives
 * one answer for a no, for no answer in time and for all else, so the room says that it isn't known, and to look in
 * their wallet before sending again (the kit's `tipEnded`).
 *
 * BitPortal names a key and an amount and nothing else: no invoice, no address, no wallet. It takes no share,
 * and it gates nothing on the answer, which is only something to tell the visitor. Only ever to a person: the
 * room is no world and has no address of its own to be tipped at.
 */
export async function tipPerson(o: { to?: string; sats: number }): Promise<TipAnswer> {
  const c = made;
  const sats = cleanTip(o.sats);
  // Nothing was asked of anyone: that much is sure.
  if (!c?.tip || !sats || !isHex64(o.to)) return { is: "declined" };
  if (theirs.length) return { is: "refused", words: stillOpenWords() };
  try {
    const paid = await whileTheirs("tip", c.tip({ to: o.to, sats }, { show: showAsking }));
    return paid ? { is: "paid", preimage: paid.preimage ?? null, proven: false } : { is: "unanswered" };
  } catch {
    return { is: "unanswered" };
  }
}

/** Sign out of BitPortal: BitLogin's signer forgets this site. They stay signed in at the sign-in address itself. */
export async function signOut(): Promise<void> {
  fileGrant = undefined;
  const c = await signInClient();
  // Before the signer says that nobody is signed in any more: every page reads it then.
  markSignedOut(true);
  try {
    await c?.signOut();
  } catch (error) {
    markSignedOut(false);
    throw error;
  }
  keepRecord({ signedIn: false });
}

/**
 * What signs the guest's bag, where this browser is the family's guest `expected` (`guestOf`). BitLogin signs a
 * guest's bag (kind 37308, d "bag") with no press, and nothing else of BitPortal's set: what else is asked of it is
 * refused there. Null where this browser is no guest, or another one.
 */
export async function quietGuestSigner(expected: string): Promise<{ signer: Signer; close(): void } | null> {
  const c = await signInClient();
  const state = c ? await settled(c) : null;
  if (!c || guestOf(state) !== expected) return null;
  return { signer: appSigner(c, expected), close: () => {} };
}

/**
 * What makes the guest's room pass, where this browser is the family's guest `expected`: BitLogin's own
 * `roomPass`, which writes and signs all of it (a guest never signs a pass through `sign`). Null where this browser
 * is no guest, or another, or BitLogin's client is too old to make one.
 */
export async function quietGuestPass(expected: string): Promise<((session: string) => Promise<NostrEvent>) | null> {
  const c = await signInClient();
  const state = c ? await settled(c) : null;
  if (!c?.roomPass || guestOf(state) !== expected) return null;
  const make = c.roomPass.bind(c);
  return async (session) => {
    const pass = await make(session);
    if (pass.pubkey !== expected) throw new SessionError("wrong_identity", "BitLogin made the pass as someone else.");
    return pass;
  };
}

/**
 * A signer for someone already signed in, with nothing shown. It can't sign anyone in, which is the point: a page
 * in the middle of a crossing must never ask for a sign-in (NSWP spec §6.3, §12.3), so when the signer doesn't
 * hold BitPortal's permission for `expected` this returns null and the caller carries on without a signature.
 * `needs`: what it is for, where that is asked for apart (`askFor`).
 */
export async function quietSigner(expected: string, needs?: Exclude<Ask, "agent-files">): Promise<{ signer: Signer; close(): void } | null> {
  const c = needs ? await clientFor(needs, expected) : await signInClient();
  const state = c ? await settled(c) : null;
  if (!c || !state?.signedIn || state.pubkey !== expected) return null;
  // The frame is the page's, and is not put away after one signature.
  return { signer: appSigner(c, expected), close: () => {} };
}

/**
 * The same, for sealing as well as signing: what keeping a visitor's settings with their profile needs
 * (sync.ts). BitLogin's worker seals to the visitor's own key, and opens only a whole signed note of a kind
 * BitPortal was allowed to read; this page never sees the key. Null when nobody is signed in as `expected`.
 */
export async function quietVault(
  expected: string,
): Promise<{ pubkey: string; sign(t: EventTemplate): Promise<NostrEvent>; relayAuth?(relay: string, challenge: string): Promise<NostrEvent>; seal(text: string): Promise<string>; sealTo(peer: string, text: string): Promise<string>; open(note: NostrEvent): Promise<string>; close(): void } | null> {
  const c = await clientFor("messages", expected);
  // A background vault lookup must not write the signer's cached account back
  // over a sign-out or switch in another tab while the panel is hidden.
  const state = c ? await answered(c) : null;
  if (!c || c !== made || !state?.signedIn || state.pubkey !== expected ||
      knownSignedIn()?.pubkey !== expected) return null;
  const signer = appSigner(c, expected);
  return {
    pubkey: expected,
    sign: async (t) => {
      const grant = fileGrant;
      // For a file, by the frame that holds their yes for it: this one, or the one beside it (`filesHeld`).
      const beside = t.kind === 24242 && canShareAgentFiles() && grant?.owner === expected && grant.client === fileFrame;
      try { return await (beside ? appSigner(grant.client, expected) : signer).signEvent(t); }
      catch (error) {
        if (t.kind === 24242 && (grant?.client === c || beside) && fileGrant === grant) {
          dropGrant();
          fileRefused = true;
        }
        throw error;
      }
    },
    // A relay's sign-in, by the sign-in address's own way for it where its client has one. BitLogin's hasn't: there it
    // goes through `sign`, where they allowed messages.
    // What comes back is checked by the caller (agents.ts): a 22242, by them.
    ...(c.messagesAuth
      ? {
          relayAuth: async (relay: string, challenge: string): Promise<NostrEvent> => {
            const got = (await c.messagesAuth!(relay, challenge)) as { event?: unknown } | null;
            const event = (got && typeof got === "object" && "event" in got ? got.event : got) as NostrEvent | null;
            if (!event || typeof event !== "object" || event.kind !== RELAY_SIGN_IN_KIND || event.pubkey !== expected || !verifyEvent(event)) throw new Error("not a sign-in for this relay");
            return event;
          },
        }
      : {}),
    seal: (text) => c.nip44.encrypt(expected, text),
    // To someone else: BitLogin's worker allows it only where the visitor let BitPortal send private messages.
    sealTo: (peer, text) => c.nip44.encrypt(peer, text),
    open: (note) => c.decryptEvent(note),
    close: () => {},
  };
}

/** The name in a profile event's content: `display_name`, else `name`, tidied. "" when there is none. */
export function nameFromProfile(content: string): string {
  try {
    const meta = JSON.parse(content) as { display_name?: unknown; displayName?: unknown; name?: unknown };
    for (const v of [meta.display_name, meta.displayName, meta.name]) {
      if (typeof v === "string" && cleanName(v)) return cleanName(v);
    }
  } catch {
    /* not a profile */
  }
  return "";
}

/**
 * The name someone gave themselves in their public profile (kind 0), from the
 * visitor's own relays. Only ever asked about the visitor themselves. "" when
 * they have none, or no relay answers in time.
 */
export async function profileName(pubkey: string, relays: string[], timeoutMs = 2500): Promise<string> {
  try {
    const res = await queryRelays(relays, { kinds: [0], authors: [pubkey], limit: 4 }, timeoutMs);
    const newest = res.events.filter((e) => e.kind === 0 && e.pubkey === pubkey && verifyEvent(e)).sort((a, b) => b.created_at - a.created_at)[0];
    return newest ? nameFromProfile(newest.content) : "";
  } catch {
    return "";
  }
}

export function shortKey(pubkey: string): string {
  return `${pubkey.slice(0, 8)}…${pubkey.slice(-4)}`;
}

/**
 * Who is signed in, as BitLogin's signer says: whoever allowed BitPortal, in BitLogin's window, and hasn't signed
 * out of it since. Null for a guest, and where the sign-in address doesn't answer. It can't sign anything.
 */
/** The family's guest account this browser is (`guestOf`), or null: someone is signed in, or nobody at all. */
/** Hear BitPortal's own client say again who is signed in (or that nobody is): a sign-in, a switch, a sign-out. */
export async function onSignInChange(fn: () => void): Promise<() => void> {
  // Of whichever client the page has: one may take another's place (`askFor`, `askSignInAfresh`).
  hub.add(fn);
  await signInClient();
  return () => void hub.delete(fn);
}

export async function readGuest(): Promise<string | null> {
  const c = await signInClient();
  return guestOf(c ? await settled(c) : null);
}

export async function readSignedIn(): Promise<{ pubkey: string; name?: string } | null> {
  const c = await signInClient();
  if (!c) silent = true;
  const state = c ? await settled(c) : null;
  // Never the family guest, even where the client says signed in for it: a guest is read by `readGuest`, and the
  // account the world signer knows comes before it (walk/main.ts, `chooseWho`).
  if (!state?.signedIn || state.guest === true || !isHex64(state.pubkey)) return null;
  return state.name ? { pubkey: state.pubkey, name: state.name } : { pubkey: state.pubkey };
}
