/**
 * What a player means, and how each meaning is given in each way of playing (docs/plans/intent-in-every-mode.md,
 * step 2). A game says what a player can mean, from this one list, and never names a key or a button; the kit turns
 * each meaning into each way of playing by one table, the same in every world, and a visitor's own changes go over
 * it (remapping, later, is that and nothing else). Data, in core, so another engine's world says the same words.
 *
 * The list is the backlog's (docs/backlog/intent-in-every-mode.md) with what the playground found missing (D156,
 * D167, D177): `fire`, `sight`, `run`, `place`, and the kind `release`. Each meaning is one word.
 */
/** How a meaning is given. */
export declare const MEANING_KINDS: readonly ["press", "hold", "amount", "direction", "pointing", "hand-motion", "release"];
export type MeaningKind = (typeof MEANING_KINDS)[number];
/** Every meaning a game may say, with its kind. */
export declare const MEANINGS: {
    readonly aim: "pointing";
    readonly use: "press";
    readonly second: "press";
    readonly fire: "hold";
    readonly take: "press";
    readonly "let-go": "press";
    readonly throw: "release";
    readonly strike: "hand-motion";
    readonly block: "hold";
    readonly reload: "press";
    readonly swap: "press";
    readonly interact: "press";
    readonly jump: "press";
    readonly crouch: "hold";
    readonly run: "hold";
    readonly sight: "hold";
    readonly steer: "amount";
    readonly speed: "amount";
    readonly brake: "amount";
    readonly pitch: "amount";
    readonly roll: "amount";
    readonly choose: "press";
    readonly place: "amount";
};
export type Meaning = keyof typeof MEANINGS;
/** Whether a word is one of the meanings. */
export declare const isMeaning: (word: unknown) => word is Meaning;
/** The four ways of playing, in the order they are designed: a headset's first, the others made from it. */
export declare const PLAYING_WAYS: readonly ["headset", "intense", "casual", "touch"];
export type PlayingWay = (typeof PLAYING_WAYS)[number];
/**
 * A meaning's input in one way of playing: the words a player reads ("Trigger", "F", "Click", "Tap"), and what the
 * kit listens to for it, where the kit does: on a keyboard the key's code (`KeyboardEvent.code`), a mouse's button
 * (0 the left, 2 the right), a controller's part (as `actions.ts` reads them). Held rather than pressed, `hold`.
 */
export interface MeaningBinding {
    say: string;
    code?: string;
    mouse?: 0 | 2;
    pad?: "trigger" | "squeeze" | "primary" | "secondary" | "press";
    hold?: boolean;
    /** Other keys that give it too, beside `code` (crouch: C and the right Ctrl, beside the left). */
    also?: readonly string[];
}
/**
 * The one table: each meaning's input in each way. `null` is "not bound": said on purpose, so nothing takes it.
 * A meaning missing from a way is not given that way yet. A game never names a key; this does.
 *
 * Checked against what the kit already takes: WASD and the arrows walk, Shift runs, Space jumps, M is the menu, T
 * the chat, 1 to 6 the bar, Escape the menu on an intense desk; R an item's second press; the mouse's buttons an
 * item's use and sight while the view is the mouse's. In a headset, A and X jump; B and Y are the menu (held, the
 * summons), except the holding hand's while it holds something with a second press, which is that press; the trigger
 * of the hand that holds a thing uses it, and the other hand's trigger selects.
 */
export declare const MEANING_TABLE: Readonly<Record<PlayingWay, Readonly<Partial<Record<Meaning, MeaningBinding | null>>>>>;
/** A key code that stands for every key of the number row, from 1 to 9: a `choose` is said by which. */
export declare const CHOOSE_KEYS: readonly ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];
/**
 * The bindings a visitor has in one way of playing: the table, with their own changes over it. A change to `null`
 * unbinds; anything that isn't a binding is left out.
 */
export declare function meaningBindings(way: PlayingWay, mine?: Partial<Record<string, unknown>>): Partial<Record<Meaning, MeaningBinding | null>>;
/** The meanings, of those `wanted`, that a key gives in this way of playing (several may share one key: F). */
export declare function meaningsOfKey(code: string, way: PlayingWay, wanted: readonly Meaning[], mine?: Partial<Record<string, unknown>>): Meaning[];
/** How a meaning is given in this way, in words to show, or null where it isn't bound or isn't given that way yet. */
export declare function meaningSaid(meaning: Meaning, way: PlayingWay, mine?: Partial<Record<string, unknown>>): string | null;
