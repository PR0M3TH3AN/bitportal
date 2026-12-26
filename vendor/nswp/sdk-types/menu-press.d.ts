import { type Measure, type MenuDrawing } from "./menu-drawing.js";
import type { Controls } from "./ui/model.js";
import type { AskOptions } from "./keyboard.js";
/** Ask for words on a keyboard in the headset (the kit's, keyboard.ts): null where there is none, or they gave up. */
export type AskWords = (o: AskOptions) => Promise<string | null>;
/** What the key that ends the writing says: the row's own word for it where it has one, else "Done". */
export declare const rowDoes: (item: {
    label: string;
    does?: string;
}) => string;
export interface PressOptions {
    /** Where on the sheet the press landed, in the flat menu's pixels: where a press along a song's bar lands. */
    at?: {
        x: number;
        y: number;
    };
    /** A keyboard, for a row to type in. Left out, the row is told of the press and asks its own way, as before. */
    ask?: AskWords;
    measure: Measure;
    /** The tab that is up, and making another the tab that is up. */
    section(): string;
    setSection(id: string): void;
}
/**
 * A row that takes a file: from the visitor's BitLogin Files, drawn in VR, where they chose BitLogin inside VR for
 * files (ui/vr-way.ts); otherwise from the headset's own storage, which only a flat page can offer, out of VR a moment.
 */
export declare function pickFile(controls: Controls, item: {
    id: string;
    accept?: readonly string[];
}): void;
/** Do what pressing the thing with this id does. Says "close" where the press puts the menu away. */
export declare function pressMenu(controls: Controls, d: MenuDrawing, id: string, o: PressOptions): "close" | void;
