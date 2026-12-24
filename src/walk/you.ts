/**
 * Who the visitor is and how they look, reached from the room.
 *
 * Both are kept by BitPortal and are the same in every world. A world's menu
 * brings a visitor here by the crossing's room and takes them back the same
 * way (NSWP-10, "Signing in from inside a world"; NSWP-05).
 *
 * - **A look** is changed in "Your look", the kit's own section of the menu (`addLookEditor`, the Docent's phase 3,
 *   slice 8), made beside this in main.ts with BitPortal's store: the same on a phone, at a desk and on a headset's
 *   wrist, with their own body drawn there and nowhere else in the room.
 * - **Signing in** is done at BitLogin's own address, in a window of its own,
 *   which the room's own control opens at the visitor's press: the same row,
 *   in the same words, as in every world. Nowhere else is gone to for it.
 * - **The way back** to the world they came from is the door this site's own
 *   Airlock kept for the tab (who.ts). It leads to the Airlock, which checks
 *   it as it checks any door.
 */
import type { Controls, UiCard } from "nswp-sdk/ui";
import { guestNote } from "../shared/guest.js";
import { holdsReserved, signInHost } from "../shared/session.js";
import type { WhoDoor } from "../shared/who.js";

/** What to say about signing in: where it is done, and that a world asks once of its own. */
const signingIn = (): string =>
  ` You sign in at ${signInHost()}, which asks you itself: once for here, and once at each world you choose to be known in. Until you do, people there see a guest.${holdsReserved() ? "" : " At this address it signs no pass, so people in this room see a guest too."}`;

export interface YouOptions {
  controls: Controls;
  /** Bring the menu up on a section. */
  openMenu(section: string): void;
  /** The world they asked to come back to, if they came from one. */
  door: WhoDoor | null;
  /** Take them back there, by the crossing's room. */
  goBack(): void;
  /**
   * Sign them in, here: the sign-in address's own window opens at their press, as it does in every world. No
   * other place is gone to for it.
   */
  signIn(): void;
  /** Sign them out of this site, here. */
  signOut(): void;
  /** Let them be someone else: the sign-in address asks, to choose another account. */
  another(): void;
  /**
   * Show their account at the sign-in address, here: its own pages, in the panel drawn over the room. Left out,
   * or `canAccount` false, where there is no panel: the room shows none of that itself.
   */
  account?(): void;
  canAccount?(): boolean;
  /** Show their own files, kept by the sign-in address, the same way. */
  files?(): void;
  /** Their wallet, on the sign-in address's own page. */
  wallet?(): void;
  /** Show what they have bought, kept by the sign-in address, the same way. */
  library?(): void;
  signedInAs(): string;
  /**
   * This browser's guest account (BitLogin's), where nobody is signed in and they aren't going about unnamed: they
   * are that guest here, and in every world. Null otherwise.
   */
  guest?(): string | null;
  /**
   * Whether who they are is settled yet (an account, a guest, or nobody). Until it is, the You note says nothing: it
   * said the nobody's words for the first two seconds or so, then changed to the guest's in place (the runner's look
   * at 565, 2026-12-16).
   */
  whoKnown?(): boolean;
  /** That the room sees a guest just now though they are signed in, why, and that it is asked again; or "" (pass-again.ts). */
  waiting?(): string;
  /** Open BitLogin's "Secure this account" for the guest, from a press. */
  secure?(): void;
  /** Whether they are in a headset now, where nothing can be typed. */
  presenting?(): boolean;
  /**
   * Sign in from their phone, from a press ("Sign In using Phone", the owner's words): BitLogin's own page for it,
   * out of VR for a moment. Left out, or `canPhone` false, where the sign-in address can't.
   */
  phoneSignIn?(): void;
  canPhone?(): boolean;
  /**
   * In a headset, "Already have a BitLogin account?", never hidden while nobody is signed in at a sign-in address that
   * isn't bitlogin.network (login.bitportal.network starts empty): BitLogin's window where the browser shows windows in
   * VR, else their phone, so they stay in the room. `bringOffered` says whether this address needs it.
   */
  bring?(): void;
  bringOffered?(): boolean;
  /** Make an account from their phone, the same way, for a guest. Left out, or `canCreate` false, where the sign-in address can't. */
  phoneCreate?(): void;
  canCreate?(): boolean;
  /**
   * Whether the sign-in address holds someone here for less than BitPortal asks (`needsMore`): after a phone signed
   * this device in, or made its account. Nobody here yet, and no guest either: Sign in here is the way on.
   */
  needsAllow?(): boolean;
  /** Known here by the world signer and not yet by BitPortal's own client (main.ts, `fromWorldSigner`): Allow is wanted. */
  allowWanted?(): boolean;
  /**
   * Who they are signed in as, as the card every world shows at the head of You: their picture, name and key
   * (the kit's `UiCard`). Null for a guest, or someone going about as one.
   */
  card?(): UiCard | null;
}

export interface You {
  /** Begin changing the look: the menu comes up on it. */
  openLook(): void;
}

export function addYou(o: YouOptions): You {
  const { controls } = o;
  /** Signed in at the sign-in address, whether or not BitPortal has been allowed all it asks for yet. */
  const known = (): boolean => !!o.signedInAs() || (!!o.needsAllow?.() && !o.guest?.());

  // --------------------------------------------------------------- who
  controls.addSection({
    id: "you",
    label: "You",
    icon: "you",
    // The same card as in every world, so who they are looks the same wherever they stand.
    card: () => o.card?.() ?? null,
    note: () => {
      const waiting = o.waiting?.();
      if (waiting) return waiting;
      if (o.whoKnown && !o.whoKnown()) return "";
      const guest = o.guest?.() ?? null;
      // A guest is told who they are, in BitLogin's words (its docs/guest-accounts.md G8), and where signing in to an
      // account of their own is: in two lines, no more. The card above says their name. A longer note pushed "Sign in"
      // out of sight as the guest's card arrived, on the very tab the front page's Sign in opens (the UX walk,
      // 2026-12-16).
      if (guest) return `${guestNote()} For an account of your own: Sign in, at ${signInHost()}, above.`;
      const who = o.allowWanted?.()
          ? ` You are signed in at ${signInHost()}, and known here. Following, your bag and your name in the room need BitPortal allowed there, once: the first row of You.`
          : o.needsAllow?.()
          ? ` You are signed in at ${signInHost()}, but BitPortal hasn't been allowed what it asks for yet. "Sign in, at ${signInHost()}" shows you what that is.`
          : signingIn();
      return `How you look is kept here, by ${location.host}, and is the same in every world you go to.${who}${o.door ? ` When you are done, Back takes you to ${o.door.host || "the world you came from"}.` : ""}`;
    },
  });
  controls.add(
    // Signed in at the sign-in address for less than BitPortal asks (what a phone gives: BitLogin's needsMore, its
    // pair-a-headset P1), they are nobody here until one more press allows the rest. Said once, that is easily missed
    // in a headset (the owner, 2026-12-11), so it is the first row of You, on the bar too, until they press it. A guest
    // is told of securing instead (the note above): BitLogin's guest is held for less than BitPortal asks, too.
    {
      id: "identity-allow",
      section: "you",
      icon: "you",
      tone: "primary",
      label: () => `Allow BitPortal at ${signInHost()}: one more press`,
      short: "Allow",
      hotbar: true,
      hidden: () => !(o.allowWanted?.() || (o.needsAllow?.() && !o.signedInAs() && !o.guest?.())),
      act: () => o.signIn(),
    },
    // Signed out, signing in is the first row and the bright one: it is what someone who pressed Sign in came for. In the
    // same words as in every world (the kit's `signerAction`), which say whose page opens before anything is pressed.
    // No on/off state: it read "Off" beside the one row they wanted, as if it couldn't be used.
    { id: "identity", section: "you", icon: "you", tone: "primary", label: () => `Sign in, at ${signInHost()}`, short: "Sign in", hidden: () => !!o.signedInAs(), act: () => o.signIn() },
    { id: "figure", section: "you", icon: "look", label: "Change how you look", short: "Look", act: () => openLook() },
    // The one way out, at a desk and in a headset: who they are is on the card above it. The page above adds none beside it.
    { id: "identity-out", section: "you", icon: "you", label: "Sign out here and be a guest", short: "Sign out", hidden: () => !o.signedInAs(), act: () => o.signOut() },
    // In a headset, the line BitLogin's panel shows at a desk, kept: an account they have at bitlogin.network, brought here.
    { id: "identity-bring", section: "you", icon: "you", tone: "primary", label: "Already have a BitLogin account?", short: "Have one", hidden: () => !(o.bring && o.bringOffered?.() && o.presenting?.() && !o.signedInAs()), act: () => o.bring?.() },
    // In a headset, where nothing can be typed: signing in from their phone, for nobody signed in or a guest. The
    // kit adds no row of its own to this room since 0.169.0; until 2026-12-22 this one still made way for it, and a
    // guest, as everyone is at first, had none (test/phone-sign-in.test.ts watches for the kit's coming back).
    { id: "identity-phone", section: "you", icon: "you", tone: "primary", label: "Sign In using Phone", short: "Phone", hidden: () => !(o.phoneSignIn && o.canPhone?.() && o.presenting?.() && !o.signedInAs()), act: () => o.phoneSignIn?.() },
    // And making an account from it, once BitLogin has that: hidden until then.
    { id: "identity-phone-create", section: "you", icon: "you", label: "Create an account using Phone", short: "New", hidden: () => !(o.phoneCreate && o.canCreate?.() && o.presenting?.() && !o.signedInAs() && !!o.guest?.()), act: () => o.phoneCreate?.() },
    // The guest's own press (BitLogin docs/guest-accounts.md G6): the account kept, made to last, by the same key.
    { id: "identity-secure", section: "you", icon: "key", tone: "primary", label: "Secure this account", short: "Secure", hidden: () => !(o.secure && o.guest?.()), act: () => o.secure?.() },
    { id: "identity-another", section: "you", icon: "you", label: "Be someone else", short: "Other", careful: true, hidden: () => !o.signedInAs(), act: () => o.another() },
    // These are for someone signed in: to anyone else they are more rows naming BitLogin, beside the one that signs in.
    // A guest has no files or purchases there (BitLogin, 2026-12-21); keeping the guest account is the row above.
    // The same row every world has (the kit's `accountAction`): everything the sign-in address does, without leaving.
    { id: "account", section: "you", icon: "key", label: () => `Your account, at ${signInHost()}`, short: "Account", hidden: () => !(o.account && o.canAccount?.() && known()), act: () => o.account?.() },
    // And their own files (the kit's `filesAction`): the sign-in address's file browser, over the room.
    { id: "files", section: "you", icon: "list", label: () => `Your files, at ${signInHost()}`, short: "Files", hidden: () => !(o.files && o.canAccount?.() && known()), act: () => o.files?.() },
    // And their wallet (the kit's `walletAction`), until it and the files are tabs of their own.
    { id: "wallet", section: "you", icon: "coin", label: () => `Your wallet, at ${signInHost()}`, short: "Wallet", hidden: () => !(o.wallet && o.canAccount?.() && known()), act: () => o.wallet?.() },
    // And what they have bought (the kit's `libraryAction`): the receipts the sign-in address keeps for them.
    { id: "library", section: "you", icon: "save", label: () => `Your purchases, at ${signInHost()}`, short: "Purchases", hidden: () => !(o.library && o.canAccount?.() && known()), act: () => o.library?.() },
  );
  if (o.door) {
    const where = o.door.host || "the world you came from";
    controls.add({ id: "back", section: "travel", icon: "leave", hotbar: true, tone: "primary", label: `Back to ${where}`, short: "Back", careful: true, act: () => o.goBack() });
  }

  // -------------------------------------------------------------- look
  // "Your look" is the kit's section (main.ts, `addLookEditor`): this only brings the menu up on it.
  const openLook = () => o.openMenu("your-look");

  return { openLook };
}
