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
}
/** The meanings a world said, while they apply. */
export interface Means {
    /** Be told of a meaning: what it is told (`MeantValue`). Returns how to stop. */
    on(meaning: Meaning, fn: (value: MeantValue) => void): () => void;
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
