import { type NostrEvent } from "@nswp/core";
import { type Controls } from "./ui/model.js";
import { type Following, type FollowingHand } from "./following.js";
import type { PersonLines } from "./person-lines.js";
import { type Messaging, type MessagingHand } from "./messaging.js";
import type { Panels } from "./panels.js";
import type { Sounds } from "./sound.js";
import type { Presence } from "./presence.js";
import { type PayAnswer } from "./pay-answer.js";
export interface Travelling {
    /** They are in this place's open room. A private room doesn't travel: the next place's open room is other people. */
    joined: boolean;
    /** Their microphone is on. */
    mic: boolean;
    /** Named people they blocked here during this visit, for their own client to ask about. */
    blocked: string[];
}
/** What signs a post for the visitor when they send one out from their public feed. */
export interface RoomNotes {
    /** Whether a note can be signed now. While it can't, posting isn't offered. */
    ready(): boolean;
    /** Sign a note. Null, or a rejection, if it won't be signed. What comes back is checked before it is sent anywhere. */
    sign(note: {
        kind: number;
        content: string;
        tags: string[][];
    }): Promise<NostrEvent | null>;
    /** Be told when `ready()` may have changed. */
    onChange?(fn: () => void): unknown;
    /** A signer is there and the visitor hasn't unlocked it for this place: posting is offered, and leads there first. */
    locked?(): boolean;
    /** Start unlocking it, from a press. False if nothing could be opened. */
    unlock?(): boolean;
    /** Whether that is a panel in the visitor's client rather than a window (signer.ts, `panel`). */
    panel?(): boolean;
    /**
     * Put a note of a careful kind to the visitor themselves, at their sign-in address (signer.ts, `propose`): what
     * deleting a post takes. Left out where nothing can ask them, and then no post offers to be deleted.
     */
    propose?(note: {
        kind: number;
        content: string;
        tags: string[][];
    }): Promise<NostrEvent | null>;
    /** Where that happens, as an address to name, or null. */
    host?(): string | null;
    /** A signer was named and didn't answer: then what to say about it. Null when that isn't so. */
    unanswered?(): string | null;
    /** Whose key signs, once it can: their feed is that key's posts. Left out, the feed shows only what is sent from here. */
    pubkey?(): string | null;
    /** What to call them over their feed: their name, or null for the short form of their key. */
    who?(): string | null;
    /**
     * The site each post is marked with by whatever signs it, as a host to name, or null for none. A client whose
     * sign-in marks what it signs says so here, and the visitor is told where they write.
     */
    marked?(): string | null;
}
/** What follows and unfollows someone for the visitor: from a person's card in a room, and in Following (protocol/14-people-and-messages.md). */
export type RoomFollows = FollowingHand;
export declare function addRoomControls(controls: Controls, presence: Presence, opts?: {
    search?: string;
    onState?: (state: Record<string, unknown> | null) => void;
    /**
     * The visitor arrived joined: their own client says they were among people where they came from
     * (`arrival.read().context`, its `joined` and `mic`). The open room is joined without asking again.
     */
    arrived?: {
        joined?: boolean;
        mic?: boolean;
        blocked?: string[];
    } | null;
    /**
     * Whether a visitor is in the open room as soon as they arrive (protocol/06-rooms.md, "Arriving in the room").
     * `"seen"`, the default: in the room and seen at once, their microphone off, unless they turned "Arrive unseen" on.
     * `"asked"`: nobody joins until they press Join, for a world that is one visitor's alone (a single-player game, a
     * quiet library). Staying joined from the world before, and a refresh, join either way.
     * "offline": private workspace. No joins, including invitations, arrivals and refreshes.
     */
    arrive?: "seen" | "asked" | "offline";
    /**
     * The visitor's panels. With them, a screen someone shares in the room can be watched: it opens on a panel
     * of the watcher's own, which they move, size and put away like any other. Without them nobody here can watch.
     */
    panels?: Panels | null;
    /**
     * The place's sounds. With them, a visitor can share the music they are playing with people near them, and
     * choose to hear what others share: both off until they turn them on.
     */
    sounds?: Sounds | null;
    /** False where this world wants no shared music: a concert, a library. Its visitors' own music still plays for them. */
    sharedMusic?: boolean;
    /**
     * The usual relays: where the visitor's own relay list is looked for, and where a post goes when they have
     * published none (or too thin a one). Left out, the kit's own list. A post goes to the relays the visitor
     * says they write to (NIP-65), and their earlier posts are read from the same.
     */
    noteRelays?: string[];
    /**
     * What signs a post when the visitor sends one out. Left out, the page's own signer: the hidden one
     * their client named, unlocked in that client's window (`worldSigner()`), which is what a world has. A
     * visitor's own client, in a room of its own where they are already signed in, gives its own.
     */
    notes?: RoomNotes;
    /**
     * What follows and unfollows someone when the visitor asks (protocol/14-people-and-messages.md). Left out,
     * the page's own signer, once the visitor has let this world do so. A visitor's own client gives its own.
     */
    follows?: RoomFollows;
    /**
     * What sends and reads the visitor's private messages (protocol/14-people-and-messages.md). Left out, the
     * page's own signer, once the visitor has let this world do so. A visitor's own client gives its own.
     */
    messages?: MessagingHand;
    /**
     * A few lines about someone, for their card in People and in Following: where they stand on this world's
     * boards, which of its achievements they show (person-lines.ts). Left out, a card says nothing of that.
     */
    about?: PersonLines | null;
    /** Whether the visitor is in a headset: a window that opens can't be seen from in there. */
    presenting?: () => boolean;
    /**
     * What sends a tip when the visitor asks (docs/plans/paying-for-things.md, 7.5): a person, by their key, or
     * with no `to` this place itself. Left out, the page's own signer, which puts it to the visitor at their
     * sign-in address. A visitor's own client gives its own. Resolves what became of it (`PayAnswer`), or only
     * whether it went: a false then reads as one that wasn't finished, never as money that didn't go. Null
     * where nothing here can send one: then no tip is offered at all.
     */
    tip?: ((o: {
        to?: string;
        sats: number;
    }) => Promise<boolean | PayAnswer>) | null;
    /**
     * Whether this place takes tips. Left out, it is read from the place's own `/.well-known/nswp.json`, which
     * names an address for them (`tip`) if it does: the same file the visitor's sign-in address reads the address
     * from. The address itself is never passed here. False for a place that should offer no such row.
     */
    tipsWorld?: boolean;
}): {
    refresh(): void;
    travelling(): Travelling;
    following: Following;
    messaging: Messaging;
    rejoinAsSignedIn(): Promise<boolean>;
};
/** What `joinAgain` needs of the room: the visitor's place in it, and leaving and joining. */
export type RoomToJoinAgain = Pick<Presence, "session" | "micOn" | "roomName" | "roomPrivate" | "leave" | "join">;
/**
 * Leave the room the visitor is in and join it again, as whoever signs for them now: the same room, open or private,
 * the screens they were watching let go first, and their microphone turned on again if it was on. Says who the room
 * sees now, or that the microphone couldn't come back, or that joining again didn't work. Who the room sees isn't said
 * where that would cover what came of the press they signed in for (`quiet`). False where they are in no
 * room, or joining again failed.
 */
export declare function joinAgain(room: RoomToJoinAgain, steps: {
    stopWatching: () => void;
    microphone: () => Promise<boolean>;
    tell: (words: string) => void;
    quiet?: () => boolean;
}): Promise<boolean>;
/** How a visitor came into this page still among people: from the world before (`there`), or a refresh of this one. */
export interface Carried {
    /** From the world before (`there`), a refresh of this page, or simply arriving here (`arrived`). */
    from: "there" | "refresh" | "arrived";
    /**
     * Their microphone is opened here at once: on a refresh of this page, as this page kept it; or arriving from
     * another world where their own client's word said it was on there (`clientRoomWord`).
     */
    mic: boolean;
    /** Their microphone is offered here, one press away (Mic, beside Leave), and not opened. */
    offerMic?: boolean;
}
/**
 * Whether a visitor arrives still among people (protocol/02-doors.md, "Staying joined"). Coming from another world, they
 * join the open room, and a microphone is offered, one press away, never opened. A refresh of this page keeps what
 * this page kept for the tab, their own microphone included.
 */
export declare function carriedOver(arrived: {
    joined?: boolean;
    mic?: boolean;
} | null | undefined, kept: string | null): Carried | null;
/**
 * Whether their microphone is opened here with no press: on a refresh, as this page kept it; or arriving from another
 * world, where two say so. Their client's own word that it was on there (`clientRoomWord`), since a link can be
 * anyone's; and the arrival's `mic`, which is what they let travel at the door, since they may have said no there after
 * the client made its record.
 */
export declare function opensMic(carried: Carried, word: {
    mic?: boolean;
} | null): boolean;
/**
 * What they are told of (`carriedWords`): their microphone on; or off here and one press away, where the frame wasn't
 * lent it, and where their client said it was on but the arrival doesn't say it may come. It is never left behind
 * without a word: they said so at the door, or came by a client that writes only half of it.
 */
export declare function carriedSaid(carried: Carried, word: {
    mic?: boolean;
} | null, lent: boolean): Carried;
/** What a visitor is told once they are among people again: where their microphone stands, and the one press. */
export declare function carriedWords(carried: Carried, heard: boolean): string;
/**
 * The same words as one line and the rest (the orchestrator, 2026-12-15: "It becomes one line, "You are in the
 * room", with a "More" that opens the rest in place. Sign in must never need a scroll on a phone or at a desk"). The
 * line is where they stand; the rest, behind More, is what others see and hear and the one press for the microphone.
 * In the menu's strip the line takes one line, so a tab's rows are never pushed out of sight by it
 * (docs/backlog/room-notice-one-line.md).
 */
export declare function carriedLine(carried: Carried, heard: boolean): {
    line: string;
    more: string;
};
/**
 * The controls every world's view needs: enter or leave VR, and turn around.
 * Returns whether this device can enter VR at all.
 *
 * It also hides the flat HUD while a headset session runs. The page can't be
 * seen from inside one, and the console takes over.
 */
/**
 * The one thing asked of someone who has just arrived from a headset session:
 * a large way back in, over everything, that one press answers either way.
 * A browser won't let a page start a headset session unasked, so this is the
 * least that can be asked (protocol/02-doors.md).
 */
