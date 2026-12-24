/**
 * Which hand a headset's pointing follows when both point at once: the lead hand (docs/backlog/two-hands-one-aim.md).
 *
 * With both controllers (or both hands) pointing, a page that walked its hands in order and kept the last one's target
 * lit the right hand's row, panel or door while the left was the one pressing (Worlds, in COMBATRIG, 2026-12-16): the
 * press itself picked by its own ray, so what was lit and what was pressed differed. The lead hand is the one that last
 * pressed, or the other hand once it is clearly moved: more than `LEAD_HAND.degrees` or `LEAD_HAND.metres` within
 * `LEAD_HAND.withinS`. An arm that is held up or hangs sways by a few degrees and never takes it (it did, at 2 degrees
 * and 2 cm: 53 times in 20 seconds; BitPortal, 2026-12-23), and walking or turning with a stick, which carries both
 * alike, is no movement of a hand. It goes over by a movement at most once in `LEAD_HAND.restS`; one made
 * in that time counts at its end. A press takes it at once, and a hand no longer shown gives it up at once. A page aims
 * with the lead hand first and the other wherever the lead is on nothing to press (the floor is nothing), and lights one
 * target: the first found.
 *
 *   const lead = createLeadHand();
 *   controller.addEventListener("selectstart", () => lead.pressed(i));
 *   // each frame, in XR:
 *   for (const i of lead.order(controllers.map((c) => (c.visible ? poseOf(c) : null)), seconds)) { ... first found wins }
 *
 * Plain numbers in and out: our worlds' page, the template's and a test ask the same thing.
 */
export declare const LEAD_HAND: {
    readonly degrees: 10;
    readonly metres: 0.08;
    readonly withinS: 0.5;
    readonly restS: 1;
};
/** Where a hand is: its ray's start and the way it points (any length; only its direction is read). */
export interface HandPose {
    at: readonly [number, number, number];
    toward: readonly [number, number, number];
}
export interface LeadHand {
    /** A press by `hand` (its index): it leads from now. */
    pressed(hand: number): void;
    /** `hand` was given what the lead had, as that one left it: it leads, and the other takes it back by a movement at once. */
    given(hand: number): void;
    /**
     * Each frame: where each hand is (null for one not tracked or not shown) and the time, in seconds. Returns the hands to
     * aim with, the lead first, then the others in order; untracked hands are left out.
     */
    order(hands: readonly (HandPose | null)[], now: number): number[];
    /** The hand that leads now, or null before any has pressed or moved. */
    readonly lead: number | null;
}
export declare function createLeadHand(o?: {
    degrees?: number;
    metres?: number;
    withinS?: number;
    restS?: number;
}): LeadHand;
