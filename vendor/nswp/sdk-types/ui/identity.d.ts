/**
 * Who the visitor is here, and the way to change it: sign in, switch to
 * another profile, or go on as a guest.
 *
 * A world never shows a sign-in and never holds a key
 * (protocol/09-what-a-world-owes.md). So this control does one thing: it
 * leaves for the visitor's own client, which asks them in its own way and
 * brings them back through its Airlock, with a pass if they chose to come by
 * name (protocol/10-identity.md, "Signing in from inside a world"). What it
 * says is what the world was told on arrival, and nothing else.
 *
 * It is there only for a visitor who came through a client: with no Airlock
 * to go back to, there is nobody to ask.
 */
import { type MenuState, type NostrEvent } from "@nswp/core";
import { arrival, type GoOptions } from "../index.js";
import { type PaidGate, type PaidGateOptions } from "../front-room.js";
import { type People } from "../people.js";
import { publishWithRoom } from "../relay-room.js";
import { type Saves } from "../saves.js";
import { type WorldSigner } from "../signer.js";
import type { SellingWho } from "../selling.js";
import type { Controls, UiAction, UiCard, UiSection } from "./model.js";
/**
 * Whether signing in here means unlocking a signer: the visitor's client named one
 * (protocol/10-identity.md, "One sign-in"). Then there is one sign-in in this world and it is that one. A
 * client's own pages are not a world it sent someone to: there they are signed in already, its own way.
 */
export declare function signerNamed(): boolean;
/**
 * Who the visitor is here, now: the one gate for who they are, in the menu, the room, an engine's arrival and an
 * item's credit. Their pass counts only while a signer this page has (named, or handed over with `useWorldSigner`) is
 * unlocked for this world and holds the pass's own key. With no signer, no pass: they are a guest. So nothing here
 * says "you are here as" someone who isn't signed in, and the room never joins with a key that isn't theirs
 * (protocol/10-identity.md, "A pass from the signer").
 */
export declare function hereAs(): ReturnType<typeof arrival.identity>;
/**
 * What a page says of signing in to the menu above it (core `MenuState`): whether something signs for the visitor here,
 * whether that is a guest account, and where signing in stands. The client words its own rows from it.
 */
export declare function signInFacts(): Pick<MenuState, "named" | "guest" | "signIn">;
/** Be told when who the visitor is here may have changed: a pass arrived from their signer. Returns how to stop. */
export declare function onHereAs(fn: () => void): () => void;
/**
 * The waits, in minutes, after a pass refused only because this site asked for much in a short while (`passSlow`), or
 * asked of a signer that isn't answering (`passSilent`).
 * The first is a minute, never less; together they outlast an hour, the longest a signer counts over
 * (protocol/10-identity.md, "Limits"). After the last, a no is a no.
 */
export declare const PASS_WAITS_MIN: readonly [1, 2, 5, 15, 40];
/** Why somebody signed in has no pass just now, though one may come; `over` once it has been asked for the last time. */
export interface PassWait {
    why: "slow" | "silent";
    over: boolean;
}
/**
 * What is waited for, for the visitor who is signed in here now, or null: nothing for a guest account, which has no name to
 * lose, nor for somebody the room already knows.
 */
export declare function passWait(): PassWait | null;
/** What a world says of it, in one line and in You: the words BitPortal's own room has. */
export declare function passWaitWords(wait: PassWait, host: string): string;
/**
 * A pass from the signer (protocol/10-identity.md, "A pass from the signer"). Signed in here with no pass for
 * that key (their client sent none, or one for someone else, or it ran out), the signer is asked for one: for a
 * session key made here, for this site. What comes back is checked and kept as an arrival's pass is. A signer
 * that makes none never answers, and the visitor stays a guest. One that said "not so fast", or isn't answering at
 * all, is asked again by itself, a few times and ever more slowly (`PASS_WAITS_MIN`); the visitor is told once that the
 * room sees a guest meanwhile, and why (`passWait`). Once it comes, they are known here, and whoever listens to
 * `onHereAs` hears it.
 */
export declare function seekPass(): Promise<void>;
/**
 * The same question for a room about to be joined, with a moment's wait for a signer that hasn't spoken yet:
 * one that remembers this world says so just after the page loads, and a room joined before that would be
 * joined as a guest. Signed in with no pass for that key, the signer is asked for one, and waited on briefly.
 */
export declare function byName(identity: Identity | undefined): Promise<Identity | undefined>;
type Identity = {
    pass: NostrEvent;
    sessionKey: string;
    device?: NostrEvent;
};
/**
 * Whose a pass handed to a room is: the key that signed it, or, where a headset's own key made it and the grant
 * behind it holds for this site, the identity that signed the grant (protocol/10-identity.md, "A device's own key").
 */
export declare function identityKey(identity: Identity): string;
/** The words for who a visitor is here, for a world that draws this itself. */
export declare function identityWords(): {
    signedIn: boolean;
    name: string;
    label: string;
    short: string;
};
/**
 * Who they are, as the card at the head of You (docs/backlog/you-menu-overhaul.md): their picture, their name and
 * their key; or "Guest", with what that means; or that they aren't signed in. Null where no signer was named and
 * nobody vouched for them.
 */
export declare function youCard(): UiCard | null;
/**
 * Where who they are and how they look are kept: the host of the visitor's own client. Null when they came through
 * none, or through one on a site this page doesn't name (`namedHere`): then neither is offered here.
 */
export declare function identityHost(): string | null;
/** What the section says: where they will be taken, and that the world never sees it. */
export declare const identitySection: () => UiSection;
/** The visitor's state as they go, so they come back as they left. A world may bring its crossing's room up first. */
export type Leaving = (to: {
    title: string;
    address: string;
}) => GoOptions | Promise<GoOptions>;
/**
 * The control. `leaving` is the visitor's state as they go (in a room, with a
 * microphone on, moving the intense way, in a headset session), so they come
 * back as they left.
 */
export declare function identityAction(controls: Controls, leaving?: Leaving): UiAction;
/** What to say when a signer that was named didn't answer: what happened, and the one thing likely to help. */
export declare function unansweredWords(signer: WorldSigner): string;
/**
 * Where this page's signer is to be found: where the visitor's own client said, or the one this world offers someone
 * no client brought (`arrival.signer()`); else beside the Airlock of the client that brought them. Never beside the
 * world's own default Airlock: for someone who opened this address themselves, a world that offers no signer
 * (`configure({ defaultSigner: null })`, the template's `"signer": ""`) has none, and no frame is opened. It used to
 * fall back to the default Airlock's `/signer/` (BitPortal's answers 404 and refuses to be framed), so every such page
 * framed it: the stranger's walk (2026-12-04, stop 12) saw it on a clean template under `npm run dev`.
 */
export declare function signerPlace(): {
    under: string | undefined;
    airlock: string | null;
};
/** Whose key is unlocked here now, or null. Asked of the signer there is: unlike `worldSigner()`, it makes none. */
export declare const signerKeyNow: () => string | null;
/** Told as `worldSigner().onChange` tells, now or once there is a signer. It makes none either. */
export declare const onSignerKey: (fn: () => void) => (() => void);
/** This page's one signer, from the visitor's own client (signer.ts), or the one a place handed over. "none" when there is neither. */
export declare function worldSigner(): WorldSigner;
/**
 * Whether the visitor's sign-in address has said who is there: for `createSelling`'s `who`, so that a silent one is asked
 * again by itself, and nobody is told to sign in because of it. Never loaded again under somebody who is signing in.
 */
export declare const signerWho: SellingWho;
/**
 * Hand the kit's menu this page's signer outright: for a place that is no world a client sent someone to, and so has
 * no signer named in an arrival or beside an Airlock (BitPortal's own room), which made one itself with
 * `createWorldSigner({ at })`. Everything that asks `worldSigner()` then uses it: the VR way's screens
 * (`addVrWayControls`), saves, people and the rest. It doesn't make a signer "named" (`signerNamed`): the place's
 * own sign-in stays its own.
 *
 * Call it before the controls are made. Called after, it is still safe: every part already made holds the kit's one
 * signerFace of the signer, which is this one from then on, with its listeners moved across and told of the change. A
 * signer the kit had made for itself is disposed; one handed over before is left to whoever made it.
 */
export declare function useWorldSigner(signer: WorldSigner): void;
/**
 * This world's saves (saves.ts, protocol/12-saves.md): on this device for anyone, and with their account for a
 * visitor who is signed in here. One for the page, using the page's one signer.
 */
export declare function worldSaves(): Saves;
/**
 * The `publish` for what this page sends for its visitor (a score, an achievement, their bag), with the room their
 * account has on BitRelay (relay-room.ts): `createScores({ …, publish: worldPublish() })`. Saves have it by themselves.
 */
export declare function worldPublish(): ReturnType<typeof publishWithRoom>;
/**
 * The way back to a save that was set aside (saves.ts, `others`), under You, and the words said when one is: a row for
 * each, there only while there is one. Two presses, as the world opens again with it. `addViewControls` adds these.
 */
export declare function addSavesControls(controls: Controls, opts?: {
    presenting?: () => boolean;
    saves?: () => Saves;
    reload?: () => void;
}): void;
/**
 * A gate for a paid world (front-room.ts; protocol/10-identity.md, "The front room"), using the page's one signer
 * and the world's own manifest. A world puts it where it likes and reads `open`.
 */
export declare function worldGate(opts?: Omit<PaidGateOptions, "signer">): PaidGate;
/**
 * The world's own rules for its rooms, as this page's gate last read them from the world's own manifest and its
 * owner's lists (protocol/10-identity.md, "A world's own lists"): who the owner keeps out, whether only named
 * people are shown, and, where the world is by invitation, who may be in them. Nothing, false and null where the
 * page has no gate. A room joined here takes them (presence.ts).
 */
export declare function pageRules(): {
    blocked: readonly string[];
    namedOnly: boolean;
    invited: readonly string[] | null;
    takesGuests: boolean;
    guestItems: boolean;
};
/** Be told when those rules may have changed. Returns how to stop. */
export declare function onPageRules(fn: () => void): () => void;
/**
 * Who this world's visitor follows, and following for them (people.ts, protocol/14-people-and-messages.md): for a
 * visitor who is signed in here and has let this world do so. One for the page, using the page's one signer.
 * Nothing is asked of a relay about them until this is used.
 */
export declare function worldPeople(): People;
/**
 * Whether a payment is open, so that a press that would open another of the sign-in address's pages does nothing: the
 * payment comes to the front, and the kit says to finish it first (`WorldSigner.paymentFirst`). The same for any other
 * question of theirs that another row opened (`askAnswerFirst`). False for a signer of an older shape, handed over.
 */
export declare const paymentIsOpen: (signer: WorldSigner) => boolean;
/**
 * The control that unlocks the visitor's signer for this world, and locks it
 * again (protocol/10-identity.md, "Signing from a world"). Unlocking opens a
 * window of their own client, where they say yes. Nothing is typed here.
 */
export declare function signerAction(controls: Controls, opts?: {
    presenting?: () => boolean;
}): UiAction;
/**
 * The other ways to sign in, under the main button: the sign-in address's own page (a passkey, a password, or a new
 * account), in the panel the visitor's client draws where there is one, else its window. In a headset, its window
 * over the world where the browser shows windows in VR (BitBrowser), else out of VR for a moment.
 */
export declare function otherSignInAction(controls: Controls, opts?: {
    presenting?: () => boolean;
}): UiAction;
/**
 * "Keep this guest as your account" (BitLogin's "Secure this account"): the guest becomes an account with the same
 * key and everything it has. At a desk, the sign-in address's page in the client's panel; in a headset, its window
 * over the world where the browser shows windows in VR (BitBrowser), else from their phone.
 */
export declare function keepGuestAction(controls: Controls, opts?: {
    presenting?: () => boolean;
}): UiAction;
/** Another of their accounts: the sign-in address's own page for it, in the client's panel where there is one. */
export declare function switchAccountAction(controls: Controls, opts?: {
    presenting?: () => boolean;
}): UiAction;
/** What a guest account is told as it is signed in (BitLogin's docs/guest-accounts.md, G8). */
export declare const GUEST_WORDS = "You're a guest, the same in every world, saved on this device only. To keep it, make it your account under You.";
/**
 * The visitor's own pages at their sign-in address, each by the end of its address, and what is said as one opens over
 * the world. `in=menu` asks for the page without its site's head (BitLogin and BitBrowser, 2026-12-23): it carries no
 * right, and a page that doesn't know it yet shows as it always did.
 */
export declare const OWN_PAGE_WINDOWS: {
    readonly account: {
        readonly at: "";
        readonly says: "Your account is opening over this world.";
    };
    readonly files: {
        readonly at: "?in=menu#files";
        readonly says: "Your files are opening over this world.";
    };
    readonly library: {
        readonly at: "#purchases";
        readonly says: "Your purchases are opening over this world.";
    };
    readonly wallet: {
        readonly at: "?in=menu#wallet";
        readonly says: "Your wallet is opening over this world.";
    };
};
/**
 * Their account at the sign-in address, without leaving the world: its own pages (other accounts, the lock, the
 * password, recovery, what it keeps), in the panel the visitor's client draws over the world (client-frame.ts),
 * or in a headset the browser's own window (`ownPageWindow`). Only where there is one, for this world's own signer's
 * address: a world never shows any of it itself.
 */
export declare function accountAction(controls: Controls, opts?: {
    presenting?: () => boolean;
}): UiAction;
/**
 * Their own files, without leaving the world: the file browser of their sign-in address (folders, public and
 * private files, the servers they keep them on), in the panel their client draws over the world. The world sees
 * none of it: it is the sign-in address's page, and a world is handed a file only when the visitor picks one for
 * it (`signer.pickFile`). In a headset whose browser shows a page's window there (BitBrowser), that window instead,
 * over the world. Only where there is one of these, or their tab here (ui/vr-wallet.ts).
 */
export declare function filesAction(controls: Controls, opts?: {
    presenting?: () => boolean;
}): UiAction;
/**
 * What they have bought, without leaving the world: the receipts their sign-in address keeps for them, in the
 * panel their client draws over the world. The world sees none of it: a world is told only of its own things
 * (`signer.have`). Only where there is such a panel, or a browser that shows its window over the world in a headset.
 */
export declare function libraryAction(controls: Controls, opts?: {
    presenting?: () => boolean;
}): UiAction;
/**
 * Their wallet, without leaving the world: the sign-in address's own wallet page, in the panel their client draws
 * over the world. In a headset whose browser shows a page's window there (BitBrowser), that window. Elsewhere, where they
 * chose BitLogin inside VR for it, its tab here (ui/vr-wallet.ts). Only where there is one of these.
 */
export declare function walletAction(controls: Controls, opts?: {
    presenting?: () => boolean;
}): UiAction;
/**
 * The way to change how they look. Their look is kept by their own client and
 * is the same in every world, so it is changed there: this leaves for it and
 * comes back, as signing in does.
 */
export declare function figureAction(controls: Controls, leaving?: Leaving): UiAction;
export {};
