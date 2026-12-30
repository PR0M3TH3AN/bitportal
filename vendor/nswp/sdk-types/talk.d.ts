/**
 * Talking with a world's character (`addTalk`; docs/backlog/dialogue-into-the-kit.md, PR 2): walk up, use them, and
 * a panel in the sheet's look hangs beside them, turned to the visitor: their line above the visitor's own lines.
 * The conversation is `nswp-sdk/dialogue`'s, its lines as the maker wrote them.
 *
 *   const talk = addTalk(controls, { who: docent.group, name: "Guide", conversation, host: { world, visitor, store },
 *     camera, parent: scene, presenting: () => renderer.xr.isPresenting });
 *   // each frame: talk.update(dt)
 *
 * Used as the kit's meanings are (`controls.means`): `use` on them opens it (F facing them at an intense desk, a
 * click, a tap, the trigger), and each line is a thing `interact` is said of, so a click, a tap or pointing and the
 * trigger says it, through the same press as everything else in the world. No number key ever chooses a line: the
 * number row is the menu bar's (the owner, in the playground: "we need to not use numbers to select dialogue
 * options. Because those collide with the menu bars items").
 *
 * - **Intense desk:** ↑ and ↓, or the wheel, move the mark; a click, F or Enter says it. While it is open those are its
 *   own: they don't walk, and use, shoot or take nothing behind it. A reply can't be taken back, so a click counts only
 *   once the replies have stood for `CLICK_AFTER_MS`, with the lit one in view, and one click says one. While the mouse is still free its pointer
 *   shows, and a press on a reply says that one. W and S still walk, ← and → still step aside. Escape stays the menu's.
 * - **Casual desk:** click a line; ↑ ↓ or the wheel and F too; Escape leaves.
 * - **Phone:** tap a line. The panel hangs nearer, so its lines are larger.
 * - **Headset:** point at a line and pull the trigger, as the kit's menus are pressed. The line pointed at is lit, and
 *   none is while no hand points at one. The stick isn't taken: it walks, and the wrist menu is as it always is.
 *
 * A page that points with the kit's `createMenuAim` hands it the open ones (`own: () => [talk]`): then a hand finds a
 * line as it finds a menu's row, lit, with the dot and one light tick. Under a mouse, `talk.aim(talk.pick(raycaster))`
 * marks the line it is over.
 *
 * Given a `voice` (`nswp-sdk/voice`, where the world switches it on), each line is also heard, in the character's own
 * voice, from where they stand; the lines they may say next are made while the visitor chooses, and closing stops it.
 *
 * Walking away (`WALK_AWAY`) ends it. A line is text: drawn, never run. A conversation can't press the visitor's menu
 * or ask anything of their signer: its effects are the runner's few, and an order is the world's to check.
 *
 * Provenance: the playground's talk panel (nswp-agents `src/embed/talk-panel.ts`, `talkLines`, the keys and the
 * walk-away rule), released under MIT by the owner on 2026-12-15, drawn here on the kit's sheet look and pressed
 * through the kit's meanings instead of the playground's console.
 */
import * as THREE from "three";
import { DialogueRunner, type Conversation, type DialogueHost, type StoryStore, type Turn } from "./dialogue.js";
import type { PressBoard } from "./press-boxes.js";
import type { Controls, ControlsMoving } from "./ui/model.js";
/** Metres along the floor from the one talked to at which walking away ends it. */
export declare const WALK_AWAY = 4.5;
/** How long after it opens a press on it is still the press that opened it, in ms. */
export declare const OPENING_MS = 400;
/** How long replies have stood before a click says the lit one, where the mouse is the view, in ms: a click already on its way says none. */
export declare const CLICK_AFTER_MS = 600;
/** How long the last line stays up when a conversation ends with nothing more to answer, in seconds. */
export declare const ENDED_STAYS_S = 3;
/**
 * How long a line takes to say, seconds, with no voice to time it: a calm reading pace (about 15 characters a
 * second), never under 0.8 s nor over 6 s. A face speaks for this long (`AddTalkOptions.face`).
 */
export declare function lineSeconds(text: string): number;
/**
 * The panel: metres wide; how far from the eyes, at a desk and on a phone; below the eyes; and to the side of the line
 * to them, far enough that its edge clears their face (half its width and 0.15 m). Where a screen is too narrow for it
 * beside them (a phone held upright), it hangs under their face instead, `underFace` below the line to it at its top.
 */
export declare const TALK_PANEL: {
    readonly wide: 0.62;
    readonly far: 1.05;
    readonly phoneFar: 0.78;
    readonly below: 0.14;
    readonly beside: 0.46;
    readonly underFace: 0.06;
};
/** What the hint under the lines says, in each way of playing. Never a number key. */
export declare const TALK_HINT: Readonly<Record<ControlsMoving, string>>;
/**
 * The lines the visitor can say now: the turn's own options, and "Goodbye." last where the conversation has no
 * farewell of its own; over, only "Goodbye.". `own` is how many of them are the conversation's.
 */
export declare function talkLines(turn: Turn | null): {
    lines: string[];
    own: number;
};
export interface AddTalkOptions {
    /** The character: what `use` is said of, and walked away from. Its world position is where they stand. */
    who: THREE.Object3D;
    /** Their name, over their lines. */
    name: string;
    conversation: Conversation;
    /**
     * The runner's host (`DialogueHost`): the world, the visitor, the story's store, and whatever the conversation asks
     * of the world. Its `say` is told each line as it is said, beside the panel showing it (a face, a voice). The store
     * may be on its way (`savedStories(...)` is): the panel opens once it is here.
     */
    host: Omit<DialogueHost, "say" | "store"> & {
        say?(text: string): void;
        store: StoryStore | Promise<StoryStore>;
    };
    /** Keep the choices in view on flat screens even when summoned from a menu facing away. */
    frameReplies?: boolean;
    camera: THREE.Camera;
    /** Where the panel hangs: the scene, or the world's root. */
    parent: THREE.Object3D;
    /** Whether the visitor is in a headset now. */
    presenting: () => boolean;
    /** The world's words for using them: "Talk to <name>" unless said. */
    says?: string;
    /** A line as shown: a maker's face or sound marks taken out. */
    show?(line: string): string;
    /**
     * Their face, told to speak each line for as long as it takes to say (`lineSeconds`) and to stop when the panel
     * closes: a Docent (`speaking`) or anything with the same call.
     */
    face?: {
        speaking(seconds: number): void;
    };
    /**
     * Their voice: each line heard as it is shown (`nswp-sdk/voice`'s `createVoice`, or anything with the same calls).
     * It may be on its way (the world loads it when first wanted): lines said before it is here are only shown.
     */
    voice?: TalkVoice | Promise<TalkVoice>;
}
/** What a talk asks of a voice: `nswp-sdk/voice`'s `Voice` is one. */
export interface TalkVoice {
    /** Say a line as `who`, from `where` (`pan` -1 left to 1 right, `gain` 0 to 1). True if it was heard. */
    say(who: string, text: string, where?: {
        pan: number;
        gain: number;
    }): Promise<boolean>;
    /** Lines `who` may say soon: made ahead. */
    expect?(who: string, lines: readonly string[]): void;
    /** Stop whatever is being said. */
    hush?(): void;
}
/**
 * Where a character is heard from, by a listener's ears: `pan` -1 full left to 1 full right, by the side they are on
 * from the way `camera` faces. Near enough to talk to, they are heard at full loudness.
 */
export declare function talkHeardFrom(camera: THREE.Object3D, who: THREE.Object3D): {
    pan: number;
    gain: number;
};
/** What the panel shows now, for a test or a world that draws its own. */
export interface TalkView {
    open: boolean;
    name: string;
    says: string;
    lines: string[];
    marked: number;
    /** The line drawn lit: the marked one, or in a headset the one a hand points at. Null for none. */
    lit: number | null;
    hint: string;
    way: ControlsMoving;
}
export interface Talk {
    readonly isOpen: boolean;
    /** Open it, as using them does. False if the store isn't here yet. */
    open(): boolean;
    /** End it where it is, as walking away does. */
    close(): void;
    /** Each frame: walking away, the panel's place, a conversation that has ended. */
    update(dt: number): void;
    /** The runner, once the store is here. */
    readonly runner: DialogueRunner | null;
    /** The panel, in its parent. */
    readonly panel: THREE.Group;
    /** What a ray is on of the panel: a line ("line:0"), the rest of it ("sheet"), or null. Nothing while it is closed. */
    pick(raycaster: THREE.Raycaster): string | null;
    /** Light the line pointed at. Under a mouse the mark goes there and stays when it moves off; in a headset it goes out. */
    aim(hit: string | null): void;
    /** Say the line `pick` named. */
    press(hit: string): void;
    /** Its lines and where they are, for a hand's pointer (menu-aim.ts). Empty while it is closed. */
    boards(): PressBoard[];
    /** Which step of the talk is up (menu-aim.ts, `Aimable.onPage`): a pull begun on another says no reply of this one. "" while it is closed. */
    readonly onPage: string;
    describe(): TalkView;
    /** For tests: where a line is in the room (its middle), by its place or its words; null when not shown. */
    whereIs(line: number | string): [number, number, number] | null;
    /** Put it all away: the panel, its meanings and its keys. */
    dispose(): void;
}
export declare function addTalk(controls: Controls, o: AddTalkOptions): Talk;
