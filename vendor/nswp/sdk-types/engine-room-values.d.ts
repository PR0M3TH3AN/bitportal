/** At most this many waiting (a name and a member each); the oldest goes first past it. */
export declare const ENGINE_HEARD_MOST = 1024;
/**
 * Say a value of the world's own to everyone in the room, and to anyone who joins later. `value` is its JSON, as text
 * (`JSON.stringify` in GDScript); `"null"` holds it no more. False, and nothing said, where it isn't JSON, is outside
 * the limits (protocol/06-rooms.md), or no room is joined.
 */
export declare function roomSay(name: unknown, value: unknown): boolean;
/**
 * Hear a name from now on: each member's value of it waits for `roomHeard()`, at once for each held now, then each
 * new one, and null when they let it go, leave or drop, or when this visitor leaves. Stays through leaving and joining
 * again. Asked before the world has its menu, it is heard once there is one. False for a name that isn't one.
 */
export declare function roomHear(name: unknown): boolean;
/** Hear a name no more; what waited of it goes too. */
export declare function roomUnhear(name: unknown): void;
/**
 * What was heard since the engine last asked, as JSON: a list of `[name, who, value]`, `who` the member's session key
 * and `value` what they said (null once they stopped), oldest change first. Ask every frame while hearing anything.
 */
export declare function roomHeard(): string;
