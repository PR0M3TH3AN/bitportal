/**
 * `presence.say` and `presence.heard` (room-values.ts; protocol/06-rooms.md, "A world's own values"): what this page
 * holds and says to its room, and what the others hold, as the latest of each by name. Outlives a room: the page's
 * handlers stay through `leave()` and a new `join`, and what it holds is said again in the new room by itself. What
 * the others held is let go with the room, each told as `null`.
 */
export interface RoomSay {
    /** Say `value` under `name` to everyone in the room now, and to later joiners; `null` holds it no more. */
    /** With roomOnly the value expires when leaving, before a new room can hear it. */
    say(name: string, value: unknown, options?: {
        roomOnly?: boolean;
    }): boolean;
    /** Be told each member's value of `name`: at once for each held now, then each new one, `null` when it goes. */
    heard(name: string, fn: (sessionPubkey: string, value: unknown) => void): () => void;
    /** A room joined: what this page holds is said in it, and its members' values are read from it. */
    attach(session: RoomSayLine): void;
    /** The room left: each member's value is told gone, and nothing more is said until the next is joined. */
    left(): void;
}
/** What of a room this needs (RoomSession). */
export interface RoomSayLine {
    tellValue(word: string, to?: string): void;
    on(event: "value", fn: (member: {
        pubkey: string;
    }, name: string, value: unknown) => void): () => void;
    on(event: "member", fn: (member: {
        pubkey: string;
    }) => void): () => void;
    on(event: "leave", fn: (member: {
        pubkey: string;
    }) => void): () => void;
}
export declare function createRoomSay(o?: {
    now?: () => number;
    later?: (fn: () => void, ms: number) => unknown;
    cancel?: (t: unknown) => void;
}): RoomSay;
