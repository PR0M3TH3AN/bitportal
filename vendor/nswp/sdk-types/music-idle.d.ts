/**
 * WAITING TO SING (the owner: "while they are waiting to sing, can they have an idle animation (different for
 * each) where they look relaxed and look around or at each other?"). A performer's body while there is nothing for it
 * to do: before a work begins, between works, and in a long rest within one.
 *
 * Nothing here is scripted per singer. Each one's way of waiting comes from its own seed (`idleTemper`): how often its
 * eyes move on, how restless it is, where it keeps its hands, how much it turns to its neighbours. Where it looks comes
 * from that and the time alone (`idlePose`), so every visitor's device shows the same choir doing the same thing, with
 * nothing sent between them. Two neighbours sometimes turn to each other at once (`chatting`): the pair's own seed and
 * the time say when, so each of the two finds the same answer without asking the other.
 *
 * The rig eases the head toward the gaze (D47), so a new look is a turn of the head, not a snap.
 */
/** How one performer waits: from its seed, the same on every device. */
export interface IdleTemper {
    /** Seconds between its looks moving on (2.5 to 7). */
    glance: number;
    /** How much it shifts its weight and fidgets, 0.3 to 1. */
    restless: number;
    /**
     * Where its hands rest most: clasped before it, held behind its back, or down at its sides. It does not keep them
     * there: every `handsEvery` seconds or so it chooses again (the owner: "they should choose to move their hands by their
     * sides or out in front... so they are not all doing the same thing all the time"), its favourite half the time.
     */
    hands: "front" | "behind" | "sides";
    /** Seconds between its hands moving, 8 to 22. */
    handsEvery: number;
    /** How often a look goes to a neighbour rather than the room, 0.15 to 0.55. */
    sociable: number;
    /** Its own place in time, so no two move together. */
    phase: number;
    seed: number;
}
/** A small, fast, seeded number in [0, 1): the same for the same inputs everywhere. */
export declare function hash01(...n: number[]): number;
export declare function idleTemper(seed: number): IdleTemper;
/** Where its neighbours are, as a head turn (degrees, + to its left), or null where it has none on that side. */
export interface Around {
    left: number | null;
    right: number | null;
}
/** Where its hands are at `t`: chosen again every `handsEvery` seconds, its favourite half the time. */
export declare function idleHandsAt(temper: IdleTemper, t: number): IdleTemper["hands"];
/** What its body does now while it waits. */
export interface IdlePose {
    /** Where it looks (degrees; yaw + to its left, pitch + up), eased toward by the rig. */
    gaze: {
        yaw: number;
        pitch: number;
    };
    /** Its weight shifting side to side (the chest's roll, radians). */
    sway: number;
    /** A slow, calm breath, 0 to 1. */
    breath: number;
    /** A small nod as it talks with a neighbour (radians, neck forward), else 0. */
    nod: number;
    /** Which neighbour it is turned to and talking with, if any. */
    talking: "left" | "right" | null;
    hands: IdleTemper["hands"];
}
/** Seconds in a pair's turn: they may talk for the first part of it. */
export declare const CHAT_TURN = 9;
/** Seconds of a turn they talk, when they do. */
export declare const CHAT_LENGTH = 4;
/** How often a pair talks in a turn, at most (scaled by how sociable the two are). */
export declare const CHAT_MOST = 0.45;
/**
 * Whether the two neighbours with this pair's seed are turned to each other now. Both ask with the same seed and
 * sociability and get the same answer. `attentive` (a rest within a work) keeps them from talking.
 */
export declare function chatting(pairSeed: number, sociable: number, t: number, attentive?: boolean): boolean;
/**
 * Its pose at `t` seconds while waiting. `talking` says which neighbour it is talking with now (from `chatting`, asked
 * of its pairs by whoever holds the whole choir). `attentive`: waiting within a work, looking to the room and its music,
 * not around or to its neighbours.
 */
export declare function idlePose(temper: IdleTemper, t: number, around: Around, talking?: "left" | "right" | null, attentive?: boolean): IdlePose;
