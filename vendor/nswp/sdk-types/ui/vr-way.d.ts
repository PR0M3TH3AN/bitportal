/**
 * BitLogin inside VR, "the VR way" (BitLogin's docs/vr-way.md; NSWP docs/backlog/everything-in-vr.md). Where the
 * visitor chose it at the pairing, on their phone, BitLogin hands this world careful questions to draw (a payment, a
 * purchase, a file, a post, a world's list) in its own words and amounts. The kit draws them in the menu, the same
 * on a flat screen and in a headset, and sends the visitor's press back: never sooner than 0.9 s after the question
 * came up, and within a minute.
 *
 *   controls.addSection(vrWaySection());
 *   controls.add(...vrWayActions(controls, { presenting }));
 *
 * Every word of a question is BitLogin's, drawn as it came. What the visitor was told when they chose it still holds:
 * a world they let in could show them anything here.
 */
import { type VrConfirm, type VrPart } from "@nswp/core";
import type { Controls, UiAction, UiSection } from "./model.js";
import { type Opened, type VrAsideWhy } from "./vr-aside.js";
export { VR_ASKS_TAB } from "./row-now.js";
/** What BitLogin says where something is done only on its own page. */
export declare const OWN_PAGE_WORDS = "Do this on BitLogin's own page.";
/** Whether this world may draw that part of BitLogin in VR, as the visitor chose. */
export declare function vrHas(part: VrPart): boolean;
/**
 * Open BitLogin's screen for something, from the visitor's press: drawn here where the visitor chose BitLogin inside
 * VR for that part (it comes back as a question, `vrWaySection`), and otherwise out of VR for a moment (`outOfVr`).
 */
export declare function vrOrAside(controls: Controls, part: VrPart, open: () => Opened, why: VrAsideWhy): Opened;
/** The question's heading: BitLogin's title where it gave one, else what is asked, with its amount. */
export declare function vrQuestionTitle(c: VrConfirm): string;
/** The amounts, in one line, as BitLogin read them. */
export declare function vrQuestionAmounts(c: VrConfirm): string;
/** One row of an Allow, as drawn: BitLogin's heading where its group changes, or one thing it would allow. */
export interface VrAllowRow {
    heading: boolean;
    words: string;
    sensitive: boolean;
}
/**
 * An Allow's rows: the sensitive ones first, so that they are in sight before anything is scrolled, and the rest in
 * BitLogin's order. A heading wherever the group changes, and each line, a sensitive one marked as such in its words, so
 * every menu shows it.
 */
export declare function vrAllowRows(c: VrConfirm): VrAllowRow[];
/** The lines under it: BitLogin's warning, its words, and each part of a price. */
export declare function vrQuestionLines(c: VrConfirm): string[];
/** The press that says yes, in words that say what it does. */
export declare function vrYesWords(c: VrConfirm): string;
/** And the one that says no. */
export declare const vrNoWords: (c: VrConfirm) => string;
/**
 * The tab BitLogin's question is drawn in: its heading and amounts on a card, with the two presses. For an Allow the
 * card is the account it would be allowed as: its picture where BitLogin sent one that fits, else its colour.
 * `redraw` is called when such a picture has been decoded.
 */
export declare const vrWaySection: (redraw?: () => void, told?: () => ReturnType<NonNullable<Controls["rowsNow"]>["told"]>) => UiSection;
/**
 * The presses: yes and no on a question, a row for each of its lines and each file of a pick, "Use BitLogin inside
 * VR: on" (which turns it off). Signing in from a phone, and a guest made an account, are the You tab's own rows, in every
 * mode (ui/identity.ts; docs/backlog/you-menu-overhaul.md).
 */
export declare function vrWayActions(controls: Controls, opts?: {
    presenting?: () => boolean;
}): UiAction[];
