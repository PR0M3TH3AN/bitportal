import type { SignerMore } from "@nswp/core";
import { type Controls, type UiAction } from "./model.js";
/**
 * A "Sign in" press wherever a tab says to sign in (the owner, 2026-11-25: "can we have a "sign in" button anywhere
 * in the menus that we say something like "sign into bitlogin to use this feature""). It does what You's sign-in row
 * does, in one press: the client's sign-in under a client that has one, the visitor's own sign-in window otherwise.
 * It isn't there once they are signed in, or where nobody can be (no sign-in address was named).
 *
 * You's row (`signerAction`, ui/identity.ts) says how to sign in for the controls it is added to; this asks it.
 * So this module holds nothing of the signer's, and the controls kit can carry it without the rest.
 */
export interface SignInOffer {
    /** Whether a "Sign in" press is wanted just now. The one place this is decided. */
    wanted(): boolean;
    /** What it says: "Sign in", or that the sign-in address is being asked again, or didn't answer. */
    label(): string;
    /**
     * Start signing in, exactly as You's row does. `more`: what the press needs their say for besides, so that it stands
     * on the sign-in's own page and isn't a second question after it. True where it was named to it.
     */
    press(more?: SignerMore): boolean;
    /**
     * Signed in as a guest account (protocol/10-identity.md, "A guest"): signed in, but what a guest may not do (follow,
     * write, show, post, buy) asks them to secure it first. The same place decides as `wanted`.
     */
    guest(): boolean;
    /** Open their sign-in address's page on "Secure this account". */
    secure(): void;
    /** Whose account is signed in here now, a guest's too, by its key. Null for nobody. */
    who(): string | null;
}
/** Said by You's sign-in row as it is made: how these controls sign in. */
export declare function offerSignIn(controls: Controls, offer: SignInOffer): void;
/**
 * The "Sign in" row for the tab `section`, with the id `sign-in-<section>`. A world's own tab that says to sign in
 * adds it too: `controls.add(signInHere(controls, "my-tab"))`, before the tab's other rows, so it is at the top.
 */
export declare function signInHere(controls: Controls, section: string): UiAction;
/** What somebody pressed for, to be done once they are signed in (`signInFirst`). */
export interface SignInWish {
    /** What it needs their sign-in address's say for besides signing in, asked on the same page. */
    more?: SignerMore;
    /**
     * Do it. The words it returns are said after "Signed in." ("Signed in. You follow Ada."); with none, what it opened
     * speaks for itself. Only what the row named exactly ("Follow Ada", "Post my best: 42 s"): what they would still write
     * or could still change, open ready. Never a payment or a deletion.
     * `asked`: whether `more` stood on the page they signed in on. Not allowed then, they said no to it: don't ask again.
     */
    then(asked: boolean): unknown;
}
/** A press is carried out only this soon after it, in milliseconds: later, they may have forgotten what they pressed. */
export declare const SIGN_IN_WISH_MS = 300000;
/** Keep what they pressed until they are signed in here. The kit's own, for a press that starts signing in some way of its own. */
export declare function wishOnceSignedIn(controls: Controls, wish: SignInWish): void;
/** Whether somebody signed out can start signing in from here: a press that needs it is worth showing them then. */
export declare function signInStarts(controls: Controls): boolean;
/**
 * What they pressed is let go: they pressed a plain "Sign in" since, for a reason of its own, or closed the sign-in
 * without a yes. Signing in later, for something else, must not do it.
 */
export declare function forgetWish(controls: Controls): void;
/** The client's panel went without a yes: what they pressed goes with it a moment later, unless they press again. */
export declare function forgetWishSoon(controls: Controls): void;
/**
 * Told by You's sign-in row whenever who is signed in may have changed: carries out what was pressed before, where
 * that is an account now and not a guest. Null where there is nothing to do; else whether words about it were said.
 */
export declare function carryOutWish(controls: Controls): Promise<boolean> | null;
/** Whether a press was carried out a moment ago: another line about having signed in would hide what came of it. */
export declare function justCarriedOut(controls: Controls): boolean;
/**
 * A press that needs the visitor signed in, made while they aren't (Follow, Write, Show, Post): says why, and starts
 * signing in there and then, so no line sends them elsewhere to do it. With a `wish`, what they pressed for is done by
 * itself once they are signed in, within five minutes, on this page and once; a newer press takes its place, and closing
 * the sign-in without a yes ends it. A guest
 * account is asked to be kept as their own first, and then it is done as that same account. Where nobody can sign in
 * here, it only says why.
 */
export declare function signInFirst(controls: Controls, line: string, wish?: SignInWish): void;
/** Whether these controls are signed in as a guest account (`SignInOffer.guest`). The kit's own; not in any entry. */
export declare function guestHere(controls: Controls): boolean;
