/**
 * A world shown inside its visitor's client (protocol/02-doors.md, "A client that keeps the screen").
 *
 * A client can keep one page on the screen and show each world in a frame inside it, so a filled screen isn't
 * given up at every door. The world in the frame is then not given the screen to fill (a frame that filled it
 * would take the client's with it when it left): the client holds it. So the world asks the client, in a few
 * words passed between the two pages, and the visitor's own control for it works as it does anywhere.
 *
 * What is said, and all that is said:
 *
 * - the world, as it loads: `{ nswp: "here", at }`, where `at` is its own path. So the client knows the place in
 *   its frame came up (and can go to it the ordinary way if it didn't), and where to come back to.
 * - the client, in answer and whenever it changes: `{ nswp: "screen", holds: true, filled }`, with `mouse: "free"`
 *   for as long as a window of the client's own lies over the world (mouse-free.ts).
 * - the world, at the visitor's press: `{ nswp: "screen", fill }`. A browser fills a screen only on a press, and a
 *   press in a frame counts for the page that holds it.
 *
 * And, where the client can show the sign-in address's own panel over the world, so that signing in doesn't take a
 * window either (which would give up the screen):
 *
 * - the client says so in the same answer: `signIn`, the sign-in address the panel is for.
 * - the world, at the visitor's press: `{ nswp: "sign-in", mode, menu? }`. `mode` is what the panel is for ("ask":
 *   let this world sign; "switch": another account; "account": the account's own pages; "files": their own
 *   files; "wallet": their own wallet; "library": what they have bought). `menu` is where the
 *   world's menu is on the screen, so the panel can be drawn in its place.
 * - the client, as the panel comes and goes: `{ nswp: "sign-in", open }`, with `failed` if it never came up, and
 *   `allowed` as it goes if the sign-in address said the visitor allowed this world.
 *
 * The panel is the sign-in address's page, drawn by the client above the world: this page can't see into it or
 * touch it. Whether the visitor said yes is learned from the world's own signer, as it always was.
 *
 * And the world's colours, so a client that draws its own bar over the world draws it in them (`sayWorldLook`):
 *
 * - the world, after its `here` and again whenever they change: `{ nswp: "look", accent, ink, glass, warn }`, the
 *   colours the world asks of the kit (`UiTheme`'s four), each six-digit hex. The world's own ask, never the
 *   visitor's choice of colours.
 *
 * And as the world leaves, so a client can keep the crossing on the screen until the next place is there (`sayLeaving`):
 *
 * - the world, just before it changes its address by one of the kit's ways out: `{ nswp: "leaving", going: true }`; and
 *   `going: false` if the visitor is still here after all. Never where to.
 *
 * Nothing about the visitor is in any of it. Words are taken only from the page directly above this one, which a
 * world's own rules have already said may frame it (`frame-ancestors`).
 */
import type { MenuLogPart, MenuMicAnswer, UiSpec } from "@nswp/core";
/** Whether this page is inside another. */
export declare const framed: () => boolean;
/**
 * The words for a row that reads what the visitor copied, when the browser refused the read. `copy` says what to
 * copy ("Copy an item's address").
 *
 * A world shown inside another site's page is not let read it whatever the visitor presses or allows: the page
 * above doesn't hand that down, and must not (docs/plans/the-clients-menu-presses.md). So there the words say why,
 * and what does work, where "allow this site" would send them looking for a switch that isn't there.
 */
export declare const copiedRefused: (copy: string, inFrame?: boolean) => string;
/**
 * Whether this page may ask the browser to share the visitor's screen: true or false where the browser says, null
 * where it doesn't say. A page in another site's frame may only where that frame hands it down
 * (`display-capture`), and a client's frame does not and must not: the browser's own "choose what to share" names
 * the page above, not the world asking, and comes up with no press at all
 * (docs/plans/the-clients-menu-handed-over.md). Outside a frame it always may.
 */
export declare const mayShareScreen: (inFrame?: boolean) => boolean | null;
/**
 * How long a world waits for its client's first word before going on without it, in milliseconds: a client answers
 * a world's `here` at once, so this is the longest a busy machine takes to carry it. What waits is only what the word
 * decides (the microphone's carry, the look): the world draws and the visitor moves meanwhile, and a word that comes
 * later still counts where it can.
 */
export declare const CLIENT_WORD_MS = 1500;
/** What a client's first `has` says of how the visitor is seen: `said` false where it said nothing of it. */
export interface ClientLookWord {
    said: boolean;
    look: string | null;
    avatar: string | null;
}
/**
 * Told by the page's menu (menu-above.ts) that the client said it has the menu, with its word about the room. Only the
 * first is kept, with the page above's origin as the browser gave it: a client says its own record once, as it brings
 * a visitor in.
 */
export declare function heardClientHas(room: {
    joined: true;
    mic: true;
} | null | undefined, origin?: string, seen?: {
    look?: string | null;
    avatar?: string | null;
}): void;
/**
 * Be told once the client's first word has come (or at once, if it has), with what it said of the look and the origin
 * it came from: a world takes it only from a client it believes (index.ts, `clientBelieved`). Returns how to stop.
 */
export declare function onClientHas(fn: (look: ClientLookWord, origin: string) => void): () => void;
/**
 * The client's word about the room this visitor came from: `{ joined, mic }` where the page above said, in its first
 * word, that their microphone was on there, and `named` takes its origin (a world believes it only from a client it
 * names or on its own site: index.ts, `clientBelieved`; never from an arrival, which a link writes). Null where it said nothing, isn't
 * named, or hasn't spoken within `waitMs`. Null at once outside a frame.
 */
export declare function clientRoomWord(named: (origin: string) => boolean, waitMs?: number): Promise<{
    joined: true;
    mic: true;
} | null>;
/** Whether a client above has said it has the menu (its first `has`): the page that may lend this one the microphone. */
export declare const clientSpokeMenu: () => boolean;
/**
 * Whether this page may use the microphone, as the browser says (the frame's `allow` and the site's own rules): true or
 * false where the browser says (Chrome, and so the Quest's browser), null where it has no way to say.
 */
export declare function micLentHere(): boolean | null;
/**
 * Ask the client above for the microphone (`mic: "wanted"`), at the visitor's press of this page's microphone row, where
 * the frame may not have it (protocol/02-doors.md, "The client has the menu"). Resolves with the client's answer, or null
 * where none came within `waitMs` or there is no frame. Whether the visitor pressed, the client tells for itself.
 */
export declare function askClientForMic(waitMs?: number): Promise<MenuMicAnswer | null>;
/** Told by the page's menu (menu-above.ts) that the client answered. Only an answer that was asked for is taken. */
export declare function heardClientMic(answer: MenuMicAnswer): void;
/**
 * Ask the client above for its part of the fault log (`log: "wanted"`), where this page draws the menu for both: a
 * headset (protocol/02-doors.md, "The fault log"). Resolves with what it said, unchecked, and its origin as the browser
 * gave it; null where it said nothing within `waitMs`, or no client has the menu.
 */
export declare function askClientForLog(waitMs?: number): Promise<{
    parts: MenuLogPart[];
    origin: string;
} | null>;
/** Told by the page's menu (menu-above.ts) of the client's word on the fault log. An answer is taken only where asked for. */
export declare function heardClientLog(log: "clear" | MenuLogPart[]): void;
/** Be told that the visitor cleared the fault log in their client's menu, and by whom. Returns how to stop. */
export declare function onClientLogClear(fn: (origin: string) => void): () => void;
/** For tests: forget the client's first word and its origin. */
export declare function forgetClientWord(): void;
/** The address of the page this one is shown inside, where the browser says; "" where it doesn't, or outside a frame. */
export declare const framedBy: () => string;
/**
 * What a world says where it can't share the visitor's screen because of the page it is shown inside: two lines,
 * each short enough for a row. The page above is named by its address where that is known and fits.
 */
export declare const screenNotHere: (by?: string) => [string, string];
/** What a panel can be asked for. */
export type ClientPanelMode = "ask" | "switch" | "account" | "files" | "wallet" | "library" | "secure";
/** Where the world's menu is on the screen, in CSS pixels: its left edge, its width, and how far its foot is from the bottom. */
export interface MenuPlace {
    left: number;
    width: number;
    bottom: number;
}
/** For the menu: say where it is, when asked, so a panel can be drawn in its place. */
export declare function setMenuPlace(fn: (() => MenuPlace | null) | null): void;
/** Whether the page above this one has said it holds the screen. False for a world opened as a page of its own. */
export declare const clientHoldsScreen: () => boolean;
/** How long a framed page waits for the page above to say anything of the screen before taking it to say nothing. */
export declare const SCREEN_WAIT_MS = 2000;
/**
 * Whether the page above has had its say about the screen: it has spoken, or it has stayed silent for
 * `SCREEN_WAIT_MS` since this page began to listen (a page above that isn't a client). False before, and for a world
 * opened as a page of its own (there is no page above).
 */
export declare const clientScreenSettled: () => boolean;
/** Whether it has the screen filled just now. */
export declare const clientScreenFilled: () => boolean;
/** Be told when either changes. */
export declare function onClientScreen(fn: () => void): () => void;
/** What the page above last said of the mouse, and who it is: read through mouse-free.ts, which asks if it is believed. */
export declare const clientMouse: () => {
    free: boolean;
    origin: string;
};
/** Be told when that word changes. */
export declare function onClientMouseWord(fn: () => void): () => void;
/**
 * Say, before this page's `here` goes, that it speaks the menu's words: once a client above says it has the menu,
 * this page draws no console of its own. Only the world's end of the menu's port calls it (menu-above.ts), as that
 * file is loaded: a page that said so and then drew its own console would leave the visitor with two.
 */
export declare function speakMenu(version: number): void;
/** How long ago this page said `here`, in milliseconds, or null if it hasn't (it isn't in a frame). */
export declare const sinceHere: () => number | null;
/**
 * Hear the menu's words from the page above, as they were sent: whoever listens reads them (`readMenuWordDown`).
 * One listener, the world's end of the port. It is given at once whatever came before it listened.
 */
export declare function hearClientMenu(fn: ((word: unknown) => void) | null): void;
/** Be told, after this page's `here` has gone again, that the page above asked for it: one listener, as above. */
export declare function hearClientAsk(fn: (() => void) | null): void;
/** Say one of the menu's words to the page above. Nothing about the visitor is ever in one. */
export declare function sayToClient(word: Record<string, unknown>): void;
/** Say that this page is about to be left by one of the kit's ways out, or that the visitor is still here after all. */
export declare function sayLeaving(going: boolean): void;
/** Ask the client to fill the screen, or to give it back. Call it from the visitor's own press. */
export declare function askClientForScreen(fill: boolean): void;
/** The sign-in address the client above shows a panel for (its origin), or null: then signing in takes a window. */
export declare const clientSignsInAt: () => string | null;
/** Whether that panel is up just now. */
export declare const clientPanelOpen: () => boolean;
/**
 * Be told when the panel comes and goes; whether it failed to come up at all; and, as it goes, whether the sign-in
 * address said the visitor allowed this world. That last is a hint for not waiting on a "no": what is really so
 * is asked of the world's own signer.
 */
export declare function onClientSignIn(fn: (open: boolean, failed: boolean, allowed: boolean) => void): () => void;
/**
 * Ask the client to show the sign-in address's panel. Call it from the visitor's own press: a client shows it for
 * nothing else. False where the client has no panel to show.
 */
export declare function askClientForSignIn(mode?: ClientPanelMode): boolean;
/**
 * Say this place has come up, and listen for what the client says of the screen. Once a page; does nothing for a
 * world opened as a page of its own.
 */
export declare function meetClient(): void;
export declare function setSaver(next: {
    handUp(file: Blob): boolean;
    waits(): boolean;
    making?(): boolean;
} | null): void;
/**
 * This page has begun making what a press asked it to save, and it may take a while: a picture drawn afresh at its
 * full size, on a slow device. Said once to the client, as the answer to that press, so that the press is held open
 * for longer (`MENU_MAKING_MS`) and the visitor is told. Call it as the making starts, before anything is waited
 * for. Nothing, where no press on the client's menu is waiting for something to save.
 *
 * True where the word was said. **It has then only been said, not sent:** a page's word to the page above leaves
 * once the script that said it has finished. A world that goes straight on to something long (drawing a picture is
 * one long piece of script) is heard only when that is done. So where this is true, let the script end first
 * (`await sent()`), and then begin.
 */
export declare const making: () => boolean;
/** A turn of the page's own, after which a word just said to the page above has gone. */
export declare const sent: () => Promise<void>;
/** Hand something to save up to the client. False where it isn't the client's to save just now: this page saves it. */
export declare const handUp: (file: Blob) => boolean;
/**
 * Whether something to save should be kept for a press: a client has the menu, and no press on a row that saves
 * is waiting for it. Saving it from this page would be a save nobody pressed for.
 */
export declare const savesWait: () => boolean;
/**
 * Tell the client above the world's own colours (protocol/02-doors.md, "A client that keeps the screen"): `accent`,
 * `ink`, `glass` and `warn`, the world's ask of the kit and never the visitor's choice, so a client drawing its own
 * bar over this world draws it in them. Said after this page's `here`, and again only when they change. Nothing
 * where this page isn't in a frame, and nothing for a colour that isn't six-digit hex: the word goes whole or not
 * at all. The kit's controls say it (ui/model.ts); a world never needs to.
 *
 * With the world's skin, where it has one (protocol/11-the-visitors-console.md, "A world's skin"), the word carries it
 * whole as `ui`, with `hud` as it is drawn now; a client cleans it field by field (core `cleanUi`).
 */
export declare function sayWorldLook(look: {
    accent: string;
    ink: string;
    glass: string;
    warn: string;
}, ui?: UiSpec): void;
/** For tests: forget who was met. */
export declare function resetClientFrame(): void;
