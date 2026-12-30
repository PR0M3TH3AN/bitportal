/**
 * What a player means, said by a world and heard from every way of playing (`controls.means`;
 * docs/plans/intent-in-every-mode.md, step 2). A world says which meanings apply now (in a place, in a round), each in
 * words of its own, and hears them: from the keys the one table gives (core `MEANING_TABLE`), on an intense desk and
 * a casual one; and from its own code or an agent's (`mean`), through the same call. It never names a key.
 *
 *   const means = controls.means([{ meaning: "fire", says: "Fire" }, { meaning: "crouch", says: "Crouch" }]);
 *   means.on("fire", (on) => …);   // a hold: true down, false up
 *   means.is("crouch");            // a hold's state now
 *   means.mean("fire", true);      // the same as the press, said by code: an agent's, a world's
 *   means.done();                  // put away as the place is left
 *
 *   // On a casual desk and a phone a click or a tap on a thing means it, on that thing (`things`): far off, the
 *   // visitor walks there first. A world says which things; the kit tells it which one.
 *   controls.means([{ meaning: "take", says: "Take the ball", things: [ball] }]).on("take", (_, thing) => …);
 *
 * Keys are heard only while a meaning that takes them is meant, never while the visitor writes or their menu is up,
 * and Escape is never one. The number row is the bar's (1 to 6) unless `choose` is meant; then it chooses, and the
 * bar's keys wait until it isn't.
 */
import { type Meaning, type PlayingWay } from "@nswp/core";
/** What a meaning is told: a press, `true`; a hold, `true` down and `false` up; an amount, its number; a choice, its number. */
export type MeantValue = boolean | number;
/** A meaning a world says applies, with its own words for it ("Fire", "Take the ball"). */
export interface MeaningSaid {
    meaning: Meaning;
    says?: string;
    /**
     * The things in the world it is meant on, where a click or a tap is how it is given (a casual desk, a phone): a
     * press on one of them means it, and its listener is told which. A world's own objects; the kit only compares them.
     * At most `MEANT_THINGS_MOST` for each meaning said: past it, the rest give nothing, and the console says so once.
     */
    things?: readonly unknown[];
}
/** The meanings given by a click or a tap on a thing (the table's "Click" on a casual desk, "Tap" on a phone). */
export declare const CLICKED_MEANINGS: readonly Meaning[];
/**
 * How near a thing must be, in metres along the floor, for a click or a tap on it to mean it at once: further off,
 * the visitor walks there first (a step or two short of it), and it is meant if they got there. `fire` reaches
 * anything in view.
 */
export declare const MEAN_REACH: 2;
/**
 * The most things one meaning may be said of (`MeaningSaid.things`). Every pointer move over the place looks at each
 * of them: a few hundred is a lot, and a world with more names them a room at a time, with a `means` for each.
 */
export declare const MEANT_THINGS_MOST = 200;
/** Say that Alt is held to walk slowly with, or no longer. */
export declare const walkOnAlt: (who: object, on: boolean) => void;
/** Whether a press is plain for a held thing's keys: as `plainPress`, and Alt held to walk slowly with stops nothing. */
export declare const plainAtAnyPace: (e: Pick<KeyboardEvent, "ctrlKey" | "metaKey" | "altKey">) => boolean;
/** Say that E uses things as F does, or no longer. */
export declare const useOnE: (who: object, on: boolean) => void;
/** Whether this key uses things now, moving the intense way. */
export declare const usesThings: (code: string) => boolean;
/** Whether crouch is held on a Ctrl key just now, somewhere on this page. */
export declare const crouchOnCtrl: () => boolean;
/**
 * Whether a key press is plain for the kit's own keys: no Alt or Meta, and no Ctrl unless the Ctrl held is crouch.
 * Every key of the kit's that refused Ctrl asks this instead, so crouched on Ctrl a player does what they could
 * crouched on C.
 */
export declare const plainPress: (e: Pick<KeyboardEvent, "ctrlKey" | "metaKey" | "altKey">) => boolean;
/** A thing a click or a tap means something on, now: the first meaning said for it, in the world's order. */
export interface MeantThing {
    meaning: Meaning;
    says?: string;
    thing: unknown;
}
/** The meanings a world said, while they apply. */
export interface Means {
    /** Be told of a meaning: what it is told (`MeantValue`). Returns how to stop. */
    on(meaning: Meaning, fn: (value: MeantValue, thing?: unknown) => void): () => void;
    /** A hold's state now (pressed down and not let up), or an amount's being other than nought. */
    is(meaning: Meaning): boolean;
    /** Mean it from code, as a press does: a world's own, an agent's. A hold is `true` then `false`. */
    mean(meaning: Meaning, value?: MeantValue): void;
    /** These meanings no longer apply: nothing more is heard, and anything held is let go. */
    done(): void;
    /** What was said, and in what words. */
    readonly said: readonly MeaningSaid[];
}
interface Hub {
    means(list: readonly MeaningSaid[]): Means;
    /** Every meaning meant now, by any world's means. */
    meant(): Meaning[];
    /** Every thing a click or a tap means something on now, each once. */
    things(): MeantThing[];
    /** A click or a tap on a thing: its meaning is told to whoever said it of that thing, with the thing. */
    meanOn(meaning: Meaning, thing: unknown): void;
    /** A meaning given by a way of playing's own input that isn't a key (a touch pad's button): as a key gives it. */
    give(meaning: Meaning, value: MeantValue): void;
    /** Whether a hold is held now, for any world that means it: by a key, a pad's button or a world's own code. */
    held(meaning: Meaning): boolean;
}
/**
 * The controls' one keeper of meanings. `way` is how the visitor plays now; `pauseBar` stops and starts the bar's
 * number keys; `quiet` is whether keys are to be left alone now (writing, their menu up).
 */
export declare function createMeansHub(o: {
    way(): PlayingWay;
    pauseBar(paused: boolean): void;
    quiet(e?: KeyboardEvent): boolean;
}): Hub;
export {};
