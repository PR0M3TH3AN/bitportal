/**
 * A press means the key it began on (docs/backlog/a-press-means-the-key-it-began-on.md): it counts where it goes down
 * and comes up on the same thing, and that thing still means the same. Otherwise nothing happens.
 *
 * The flat menu isn't drawn anew under a press, but only for 1.2 s (`PRESS_MS`, ui/hud.ts). Held longer, it is, and a
 * browser gives a finger's press to whatever stands there as it ends. This is heard before anything of the menu's own.
 * In a headset the same is menu-aim.ts's `up`, by the same `pressMeans`.
 */
/**
 * What a key does, from its words: those before the first figure or colon, which only say how it stands ("Chat: 2 new").
 * A sum is no count: it is part of what a key means, and the whole of its words count then.
 */
export declare function pressMeans(label: string): string;
/** What a press is on: which element, which row or key (`data-press`, where it says), and its words. */
export interface PressedThing {
    on: unknown;
    id: string | null;
    label: string;
}
/** Whether two are one thing that still means the same. A row drawn anew is another element with the same id. */
export declare function samePressed(a: PressedThing | null, b: PressedThing | null): boolean;
export interface PressKept {
    /** A finger or the mouse went down. `first`: none other is down. */
    down(pointer: number, on: PressedThing | null, first: boolean): void;
    up(pointer: number, now: number): void;
    cancel(pointer: number): void;
    spaceDown(on: PressedThing | null): void;
    /** The space bar is up, and its click, if one came, is over. */
    spaceOver(): void;
    /** Enter went down: the click it makes is its own, whatever a space before it, or one still held, is on. */
    enterDown(): void;
    /** Enter is up: a click it made has come. */
    enterOver(): void;
    /**
     * Whether a click there is a press that began there. `pointer`: whose it is, null for a click from the keyboard or a
     * script, undefined where the browser doesn't say. One that no press came before (a script, a screen reader) is one.
     */
    meant(pointer: number | null | undefined, on: PressedThing | null, now: number): boolean;
}
/** Each finger has a beginning of its own, so a second one elsewhere changes nothing for the first. */
export declare function pressKept(): PressKept;
/** Ends what is no press in this menu before the menu hears it. Returns what stops it. */
export declare function keepPresses(root: ShadowRoot): () => void;
