/**
 * A world that moves to a new address takes its visitors' things with it (protocol/02-doors.md, "A world that
 * moves"; docs/backlog/move-to-bitportal-network.md, part 2).
 *
 * A browser keeps what a world stores by the world's address: a visitor's settings, a guest's saves, and the world's
 * own keys, all at the old one. The new address starts with nothing. So, once, in the visitor's own browser, the old
 * address hands what it keeps to the new one: no server, no press, no popup, and nothing written over anything the
 * new address already has.
 *
 * It is a page of its own, `/carry/`, that a moved world serves at both its addresses, with its script beside it
 * (`/carry/carry.js`, from `carryScript`), and the same script first in the world's own page. Three loads, each by
 * `location.replace`, so nothing is added to the visitor's history:
 *
 * 1. **The old address, any page**, at the top: not handed over yet, it goes to `<new>/carry/#from=<old>&go=<where>`.
 *    Handed over already, or with nothing to hand over, it goes straight to `<new><where>`.
 * 2. **The new `/carry/`** makes a one-time key, keeps its secret half in this tab's own storage, and goes to
 *    `<old>/carry/#k=<the public half>`. Only to an address it was built with, never one a link names.
 * 3. **The old `/carry/`** gathers what it keeps, seals it to that key, marks itself handed over, and goes to
 *    `<new>/carry/#box=<sealed>`. Only to the new address it was built with.
 * 4. **The new `/carry/`** opens the box with the key it kept, forgets the key, writes each thing only where nothing
 *    is kept yet, and goes on to `<where>`, on its own address.
 *
 * - **Never in a frame.** A browser keeps a framed page's storage apart from the same address at the top (storage
 *   partitioning), so a frame would read nothing and write where the visitor never looks. In a frame it does nothing.
 * - **Sealed** with the browser's own cryptography (ECDH on P-256, HKDF, AES-GCM): the page can't load the kit's
 *   library, and needs none. The public half of the key and the box pass through addresses a browser may remember;
 *   the secret half never leaves the tab, and is gone once used, so a box found later opens for nobody.
 * - **What goes:** everything the old address keeps in `localStorage` but what is fetched again on its own
 *   (`CARRY_LEAVES`). Settings first, then saves, then the world's own keys, the smallest first, up to
 *   `CARRY_LIMITS.bytes`. Nothing of identity: a pass and a signer are kept for a tab only, and the guest is BitLogin's
 *   to carry.
 * - **What stays:** a visitor's own music and pictures (the browser's database, `nswp-panels`) are files far bigger
 *   than an address can hold. They're still on the visitor's device. The new address says so once
 *   (`stayedWords`), and anything that didn't fit.
 * - **Never stops anyone.** A box that doesn't open, a key too old, anything that fails: the visitor goes on with
 *   nothing carried.
 *
 * **A chain**, for a client that showed these worlds in its frame, where their own old addresses never were the top
 * page: at its own carry, at the top, it sends the visitor to the first world's `<new>/carry/#start=1&then=<the
 * others' names>&back=<its own path>`. Each world carries and goes to the next, by name, from the list it was built
 * with (`chain`); the last goes back to the client, at an address it was built with (`home`). A world with nothing to
 * hand over is passed in two loads. The whole chain stops at `CARRY_LIMITS.chainMs`, and goes back.
 */
/** Where a world has moved: its new address, and the old ones it hands over from. */
export interface WorldMove {
    /** The new address: an https origin. */
    to: string;
    /** The old addresses, each an https origin. */
    from: string[];
}
/** What the carry script is built with. */
export interface CarryConfig extends WorldMove {
    /** Worlds a chain may go through, by name: each one's new address. A world that moved alone has none. */
    chain?: Record<string, string>;
    /** The addresses a chain may go back to: the client's. */
    home?: string[];
}
/** The most a box may hold, and how long a chain and a kept key last. */
export declare const CARRY_LIMITS: {
    /** Bytes of what is carried, before it is sealed. A box is about a third larger again, in an address. */
    readonly bytes: 65535;
    /** The whole of a chain, from its first world. After it, the rest are passed and the chain goes back. */
    readonly chainMs: 20000;
    /** A one-time key older than this isn't used. */
    readonly keyMs: 120000;
    /** How long the old address looks for the visitor's own files before going on without saying so. */
    readonly filesMs: 1500;
    /** The most worlds one chain goes through. */
    readonly chainWorlds: 16;
};
/** What the old address keeps but doesn't carry: fetched again on their own, or kept for one person's copy from relays. */
export declare const CARRY_LEAVES: {
    readonly keys: readonly ["nswp:relays", "nswp:profiles", "nswp:owner-lists", "nswp:receipts:good", "nswp:carried", "nswp:carried-to"];
    readonly prefixes: readonly ["nswp:relays:", "nswp:follows:"];
    /** A bag as relays last gave it: one person's, asked for again. Never the bag not yet sent (`…:unsent`). */
    readonly patterns: readonly ["^nswp:bag:[0-9a-f]{64}$"];
};
/** Saves, scores and achievements, and a bag not yet sent: what a visitor did, after their settings. */
export declare const CARRY_SAVES = "^nswp:(save|scores|achievements):|^nswp:bag:[0-9a-f]{64}:unsent$";
/** Where the new address keeps what happened: `{ from, at, left }`, `left` naming what stayed behind. */
export declare const CARRIED_KEY = "nswp:carried";
/** Where the old address marks itself handed over, with the new address. */
export declare const CARRIED_TO_KEY = "nswp:carried-to";
/** The tab's own storage, at the new address: the one-time key while the box is on its way. */
export declare const CARRY_KEY_KEY = "nswp:carry-key";
/** The carry page's rules: its own script only, reaching nothing, shown in no frame. */
export declare const CARRY_CSP = "default-src 'none'; script-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'";
/** The carry page, whole: a blank page while the script goes on. Served as `/carry/index.html`. */
export declare const CARRY_HTML = "<!doctype html>\n<meta charset=\"utf-8\">\n<meta name=\"referrer\" content=\"no-referrer\">\n<meta name=\"viewport\" content=\"width=device-width\">\n<title>On the way</title>\n<style>html,body{margin:0;background:#000;color-scheme:dark}</style>\n<script src=\"/carry/carry.js\"></script>\n";
/** What a world's own page puts first in its `<head>`, so that its old address hands over before the world loads. */
export declare const CARRY_TAG = "<script src=\"/carry/carry.js\"></script>";
/** A page with `CARRY_TAG` first in its head; the same page if it has it already or has no head. */
export declare function withCarryTag(html: string): string;
/** A move as a world's config gives it, or null: `to` one https origin, `from` one or more others. */
export declare function cleanMove(m: unknown): WorldMove | null;
/** The carry script for one world, with what it was built with: served as `/carry/carry.js`. Throws on a move that isn't one. */
export declare function carryScript(config: CarryConfig): string;
/** Words for the visitor at the new address, once, about what stayed behind: null where nothing did. */
export declare function stayedWords(left: readonly string[]): string | null;
