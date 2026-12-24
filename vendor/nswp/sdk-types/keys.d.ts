/**
 * A keyboard, as data: which keys there are, where each sits, and what
 * pressing one does to the words so far. No three.js and no page here, so it
 * is tested like arithmetic. `keyboard.ts` draws it in a headset.
 */
export type KeyKind = "char" | "shift" | "back" | "layer" | "space" | "enter" | "cancel" | "done" | "system" | "esc" | "tab" | "ctrl" | "up" | "down" | "left" | "right" | "pgup" | "pgdn" | "home" | "end" | "close" | "mic" | "paste" | "clear";
export interface Key {
    /** What a press of it is called: the character itself for a letter, a word for the rest. */
    id: string;
    /** What is written on it. */
    label: string;
    kind: KeyKind;
    /** How wide it is, in the width of one letter key. */
    w: number;
}
export interface PlacedKey extends Key {
    /** Its place on the board, each from 0 to 1: left edge, top edge, width, height. */
    x: number;
    y: number;
    width: number;
    height: number;
}
export type Layer = "letters" | "symbols" | "more" | "number" | "color";
/**
 * What a field is for, where that decides its keys: a number and a color open on a pad of large keys, and "plain" (an
 * address, a key, a search) on the letters. None of the three begins with a capital of its own accord.
 */
export type FieldFits = "number" | "color" | "plain";
export declare const kindOfKey: (id: string) => KeyKind;
/** A letter as shift makes it. The comma and the full stop have another sign there, for a shift pressed by hand. */
export declare const shifted: (c: string, byHand?: boolean) => string;
/** The rows of a layer, top to bottom. Every row is ten letter-widths across, or is centred if it is shorter. */
export declare function keyRows(layer: Layer, o?: {
    system?: boolean;
    multiline?: boolean;
    mic?: boolean;
    paste?: boolean;
}): Key[][];
/** Where every key of a layer sits on a board ten letter-widths across. `rows` lays out other rows the same way. */
export declare function placeKeys(layer: Layer, o?: {
    system?: boolean;
    multiline?: boolean;
    mic?: boolean;
    paste?: boolean;
}, rows?: Key[][]): PlacedKey[];
/** The key under a point on the board (each from 0 to 1, y downwards), or null between keys. */
export declare function keyAt(keys: PlacedKey[], x: number, y: number): PlacedKey | null;
/** What ends the writing. It is pressed on itself: a press beside it is never it. */
export declare const endsWriting: (k: Pick<Key, "kind" | "label">) => boolean;
/**
 * The key meant by a point on the board: the one under it, or beside every key the nearest, so that no place among the
 * keys types nothing. Beside one that ends the writing it is the next key if that is as good as there, else null.
 */
export declare function keyMeant(keys: PlacedKey[], x: number, y: number): PlacedKey | null;
export type Shift = "off" | "once" | "lock";
export type Pressed = "typing" | "done" | "cancel" | "system" | "mic" | "paste";
/** The words so far, and what each key does to them. */
export declare class TextEntry {
    value: string;
    /** Where the next letter goes, counted from the start as a string is. */
    caret: number;
    shift: Shift;
    /** Whether shift is on because a sentence begins here, and not by a press of it. */
    auto: boolean;
    layer: Layer;
    readonly multiline: boolean;
    readonly maxLength: number;
    readonly fits: FieldFits | undefined;
    constructor(o?: {
        value?: string;
        multiline?: boolean;
        maxLength?: number;
        fits?: FieldFits;
    });
    /** The pad of large keys it opens on, where a number or a color is asked for. */
    get pad(): "number" | "color" | undefined;
    /** Whether the next letter begins a sentence, and so is a capital unless the visitor says otherwise. */
    private startsSentence;
    private get before();
    /** A capital where a sentence begins, unless shift is locked. */
    private sentence;
    /** What stands before the caret, changed; what stands after it stays. */
    private setBefore;
    /** All of it anew, from a text box that holds it. */
    set(text: string): void;
    /** The caret somewhere else: never within a letter made of two. */
    moveTo(at: number): void;
    /** One letter to the left or the right. */
    step(by: -1 | 1): void;
    /** Add text as it is: from a real keyboard, or pasted. */
    type(text: string): void;
    erase(): void;
    /** The word before the caret, and the space after it: for a delete that is held down. */
    eraseWord(): void;
    /** What a key shows now: a letter as a capital while shift is on. */
    label(k: Key): string;
    /** Press a key by its id. Returns what happened: still typing, finished, given up, or asked for the headset's own keyboard. */
    press(id: string, keys?: Key[]): Pressed;
}
