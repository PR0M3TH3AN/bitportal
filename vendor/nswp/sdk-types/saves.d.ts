/**
 * Saves: what a world keeps for its visitor (protocol/12-saves.md).
 *
 *   const saves = createSaves({ signer });
 *   const last = await saves.load();                 // { data, at, from } or null
 *   await saves.save(JSON.stringify({ level: 3 }));  // says where it was kept
 *
 * A save is text: the world's own, in whatever shape it likes. It is always kept on this device, at once, so
 * nothing is lost to a closed tab. For a visitor who is signed in here it is also kept with their account, on
 * their own relays, encrypted so that only they can read it: then it is there on their next device. The first is sent
 * at once, and after it the newest at most every five minutes (`SAVE_LIMITS.sendMs`), and as they leave or the page is
 * hidden. A save the visitor pressed for themself is sent at once: `save(data, slot, { now: true })`.
 *
 * A world can read and write its own saves and nobody else's. It never says where a save is kept: the visitor's
 * signer works that out from this site's address. A guest's save stays on the device, and is taken up by their
 * account the first time it is loaded after they sign in.
 *
 * Nobody's progress is lost to an older copy. What is signed is kept on the device with its own time until enough relays
 * have it, and sent again as it is: opening a world never signs an old save as if it were new. Each copy here remembers
 * the account's copy it goes on from (`agreed`), so a save from another device that this one never saw is noticed before
 * anything is sent over it. The newer of the two is used, and the other is kept here (`others`) to go back to.
 */
import { publishEvent, queryRelays } from "@nswp/core";
import type { WorldSigner } from "./signer.js";
export interface Saved {
    data: string;
    /** When it was saved, in seconds. */
    at: number;
    /** Where this copy came from: their account, or this device alone. */
    from: "account" | "device";
    /** Too few of their relays answered to say whether the account has a newer one: this is what the device has. */
    away?: true;
}
/** A save set aside when their account and this device had both moved on: `useOther` goes back to it. */
export interface OtherSave {
    slot: string;
    data: string;
    /** When it was saved, in seconds. */
    at: number;
}
/** What is said to the visitor about their saves, once a visit for each slot. */
export declare const SAVE_NEWS: {
    readonly away: "Your account couldn't be reached, so this is the save on this device. It may not be your newest.";
    readonly awayNone: "Your account couldn't be reached. If you have a save there, it isn't here yet.";
    readonly otherKept: "You have a save from another device too. It is kept: open the menu, then You, to use it.";
    readonly hereKept: "A newer save came from another device. The one from here is kept: open the menu, then You, to use it.";
};
/** How many saves set aside are kept for a slot, and for how long. */
export declare const OTHER_SAVES: {
    readonly most: 3;
    readonly forMs: number;
};
export interface SaveResult {
    /**
     * "account": kept with their account, on at least one of their relays, and on this device. "device": kept on
     * this device only (a guest, or their account couldn't be reached). "nowhere": it couldn't be kept at all.
     */
    kept: "account" | "device" | "nowhere";
    /** With "device": it goes to their account by itself, in a few minutes or as they leave. */
    later?: true;
    /** Words for the visitor, should the world want to say: "Saved to your account". */
    said: string;
}
export interface Saves {
    /** The newest save in a slot: from their account if they are signed in and it has a newer one, else this device's. Null if there is none, or it was cleared. */
    load(slot?: string): Promise<Saved | null>;
    /** Keep this. Text, at most `SAVE_LIMITS.dataBytes` bytes. An empty text clears the slot. */
    save(data: string, slot?: string, how?: SaveHow): Promise<SaveResult>;
    /** Send what is waiting to go to their account now. The kit does it as they leave or the page is hidden. */
    flush(): Promise<void>;
    /** Clear a slot: here, and with their account if they are signed in. */
    clear(slot?: string): Promise<SaveResult>;
    /**
     * What their account said of a slot when it was last asked, by a load or before a send: "found"; "none", enough relays
     * answered to say there is none; or "unreached", too few did, so there may be one that isn't here. A `load` that gives
     * null has one of the last two behind it: a world that would start someone anew can say which. null: not asked yet.
     */
    looked(slot?: string): "found" | "none" | "unreached" | null;
    /**
     * The saves set aside on this device in the slots this page has used, newest first: where their account and this device
     * had both moved on, the one that wasn't used.
     */
    others(): OtherSave[];
    /**
     * Go back to one of those: it becomes the save, here and with their account, and the one there was is set aside in its
     * place. The world is then opened again, or loads the slot again: until it does, what it saves in that slot is not kept,
     * so the state still running can't go over the one just chosen.
     */
    useOther(slot: string, at: number): Promise<SaveResult>;
    /** Be told when the saves set aside may have changed. Returns how to stop. */
    onOthers(fn: () => void): () => void;
}
export interface SaveHow {
    /** The visitor pressed for this save themself: it goes to their account at once, however lately one did. */
    now?: boolean;
}
export interface SavesOptions {
    /** The world's signer (`worldSigner()`), or a way to get it once there is one. Left out, saves stay on the device. */
    signer?: WorldSigner | (() => WorldSigner | null | undefined) | null;
    /** The relays asked when the visitor has published no list of their own. */
    relays?: string[];
    /** Told something the visitor should hear about their saves (`SAVE_NEWS`). `worldSaves()` says it in the menu's own way. */
    onNews?: (words: string) => void;
    /** For tests: where the device's copy is kept, the clock, and how relays are asked. */
    storage?: Pick<Storage, "getItem" | "setItem" | "removeItem"> | null;
    now?: () => number;
    query?: typeof queryRelays;
    publish?: typeof publishEvent;
    /** For tests: the page whose hiding sends what is waiting, and whether it is hidden. */
    page?: (Pick<EventTarget, "addEventListener" | "removeEventListener"> & {
        readonly visibilityState?: string;
    }) | null;
}
export declare function createSaves(opts?: SavesOptions): Saves;
