/**
 * The world's end of the menu's port, where a client above has the menu (protocol/02-doors.md, "The client has the
 * menu"; docs/plans/the-clients-menu.md).
 *
 * A world shown in its client's frame says in its `here` that it speaks the menu's words. If the client answers that
 * it has the menu, this page draws no console: it says upward what it is called, the tabs it fills and the state of
 * the things only it can run, and takes back the visitor's presses, their settings, and that the menu came up or
 * went. If nothing is said in time, the world draws its own menu as it always has (ui/hud.ts).
 *
 * **Loading this file is saying so.** It tells the page's `here` to carry `menu`, as it loads, so it must be
 * imported with the page's first files (a plain `import`, never `await import()`), and by a world that will keep
 * its word: once `portAbove` reports that the client has the menu, the world mounts none.
 *
 * This file is not the menu and doesn't load it. It is small, and is what lets a framed world never fetch the menu.
 */
import { type MenuState } from "@nswp/core";
import { type Controls, type UiView } from "./ui/model.js";
export { helpWords } from "./ui/help.js";
export { keepMenu, type KeptMenu } from "./menu-keeper.js";
export interface MenuAbove {
    /** Whether a client above has the menu, once that is known: at its answer, or with none in `MENU_WAIT_MS`. */
    readonly ready: Promise<boolean>;
    /** Whether it has the menu now. */
    readonly has: boolean;
    /** Be told when that changes: a client that answered late, or stopped. Returns how to stop. */
    onChange(fn: (has: boolean) => void): () => void;
    /**
     * The client's menu, as far as a world's own parts need it: whether it is up, and a way to ask for it to come up
     * or go, as the visitor's own summons does. For the part that looks round with the mouse: when the browser takes
     * the pointer back at Escape the world hears no key, and asks for the menu here.
     */
    readonly menu: {
        readonly open: boolean;
        /**
         * Ask for the client's menu to come up or go. With a tab named (`at`), ask for it to come up on that tab
         * (`show`): it comes up there, or goes to that tab if it is up, and is never put away by it.
         */
        setOpen(open: boolean, at?: string): void;
        /**
         * How much of this world's view the client's menu covers at each edge, for what is always there (its bar, its
         * marks): as the client last said (`covers`), in pixels of this page. Nothing where the client has no menu
         * or has said nothing. Never more of a side than the view has.
         */
        cover(): {
            top: number;
            bottom: number;
            left: number;
            right: number;
        };
        /** The box of each part of the client's menu over this world's view: what is at each edge, and the sheet while it is up. */
        bounds(): {
            x: number;
            y: number;
            width: number;
            height: number;
        }[];
    };
    /** Stop: nothing more is said upward or taken from above. */
    dispose(): void;
}
export interface MenuAboveOptions {
    /** The things every place has and only the world can run, as they are now. What is left out is not so. */
    state?: () => Partial<MenuState>;
    /**
     * What the world says of itself in Help: a sentence or two on what the place is for. The client's own help (how
     * to move, how to bring the controls up) comes first there, and this is a note after it, under the world's name.
     * Left out, or over the limit on a note, a world says nothing in Help.
     */
    help?: () => string;
    /**
     * Sign the visitor out of this world: lock whatever signs for them here and forget their name. Their client's own
     * row was pressed. It is done without asking, and it can only take away: there is no word for signing in.
     * Give it wherever `state` says `named`. Without it the client is told so, and offers no "Sign out".
     */
    signOut?: () => void;
    /** Leave for home, carrying what the visitor carries: the client's Home was pressed. */
    home?: () => void;
    /**
     * This page is of its client's own origin (a client's own room, in the client's frame), and fills the visitor's
     * own tabs itself: it describes those too, and its own rows under Travel. It only changes what this page says. A
     * client takes the visitor's tabs only from a page whose origin is exactly its own, whatever the page says of
     * itself, so any other page gains nothing by setting this.
     */
    own?: boolean;
    /**
     * The visitor's own music began or stopped in the client's page, which is where it plays while the client has the
     * menu. A world steps its own music back while it does (`sounds.stepBack`). Told `false` too when the client no
     * longer has the menu, and when this is put away, if it was last told `true`.
     */
    playing?: (on: boolean) => void;
    /** For tests and other carriers: the page above. By default the one this page is framed by (client-frame.ts). */
    above?: {
        framed(): boolean;
        sinceHere(): number | null;
        say(word: Record<string, unknown>): void;
        hear(fn: ((word: unknown) => void) | null): void;
        asked?(fn: (() => void) | null): void;
    };
    /** For tests: the size of this page's view, in pixels. By default the window's own. */
    view?: () => {
        w: number;
        h: number;
    };
    /** For tests: where the visitor's keys are heard. By default this page's window. */
    keys?: Pick<Window, "addEventListener" | "removeEventListener">;
    /**
     * For tests: how a picture is made ready to cross to the page above, from what the world's own menu would have
     * drawn (a canvas, an image) or from the address of someone's picture. By default a bitmap of at most
     * `MENU_LIMITS.picture` a side; the address is fetched by the kit's own `loadPicture`, in this page.
     */
    picture?: (from: CanvasImageSource | string) => Promise<unknown>;
}
/**
 * The tabs a page never says upward, in words or pictures: the client's own. A page of its client's own origin
 * (`own`) says the visitor's own tabs as well. One rule for both, so that a tab said in words has its pictures said
 * too (the live portal, 0.103.0: the room's Bag was said up and its pictures never were, so every tile was a letter).
 */
export declare function leftOutAbove(own: boolean): readonly string[];
/**
 * What a world says of itself, from what its own menu would have drawn. Only the tabs that are the world's to fill
 * are in it: nothing of the visitor's own tabs is ever said upward.
 */
export declare function describeWorld(view: UiView, state?: Partial<MenuState>, help?: string, own?: boolean): Record<string, unknown>;
/**
 * Meet the client above, for a world's controls. Call it once, as the world starts and before any menu is mounted;
 * then mount the world's own menu only if `ready` says no client has it, and put it away if `onChange` says one
 * now does.
 */
export declare function portAbove(controls: Controls, opts?: MenuAboveOptions): MenuAbove;
