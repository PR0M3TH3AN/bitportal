/**
 * THE ROOM A PERFORMANCE IS IN (the owner: "can we somehow make the singing skill aware if its room? Like this
 * large open playground doesent need reverb but in the church it should be aware that it needs reverb. And we
 * probably need to make the distance they can be heard from larger so in the church they can be heard from the back").
 *
 * A venue says its acoustics as data (in its stage layout): how long its echo lasts, how much of it a listener hears,
 * and how far back a performer is still heard well.
 * - **How far they carry** is the performers' own: each voice's distance fall-off is set so it is about −12 dB at
 *   `heardTo` metres (in the open playground 25 m; in a cathedral 80 m, so the back of the nave hears the choir).
 * - **The echo** is the world's, one for every sound in the place (kit 0.130.0: `ctx.acoustics`, heard on everything
 *   that goes into `ctx.audio`). The performers bring none of their own. A world that puts on a performance in a venue
 *   gives the kit the venue's echo (`kitAcoustics`), and tells the choir it is on, so its voices carry far enough for
 *   the echo to be heard at the back (`Choir.start`, `echo`).
 */
export interface Acoustics {
    /** Seconds the echo takes to die away by 60 dB (RT60): 0 for open air. */
    reverbSeconds: number;
    /** How much of the echo a listener hears beside the direct sound, 0 to 1. */
    wet: number;
    /** How far back (metres) a performer is still heard well: about −12 dB there. */
    heardTo: number;
}
/** Venues as they usually are; a world may give its own numbers. */
export declare const ACOUSTICS: {
    readonly open: {
        readonly reverbSeconds: 0;
        readonly wet: 0;
        readonly heardTo: 25;
    };
    readonly room: {
        readonly reverbSeconds: 0.8;
        readonly wet: 0.15;
        readonly heardTo: 15;
    };
    readonly hall: {
        readonly reverbSeconds: 2.2;
        readonly wet: 0.3;
        readonly heardTo: 40;
    };
    readonly cathedral: {
        readonly reverbSeconds: 5.5;
        readonly wet: 0.45;
        readonly heardTo: 80;
    };
};
/** Where a voice's level starts to fall, metres. */
export declare const NEAR = 2;
/** The level at `heardTo`, as a gain: −12 dB. */
export declare const AT_HEARD_TO: number;
/**
 * The inverse distance model's rolloff for a voice to be at −12 dB at `heardTo`: gain = NEAR / (NEAR + k (d − NEAR)),
 * so k = NEAR (1/g − 1) / (heardTo − NEAR).
 */
export declare function rolloffFor(heardTo: number): number;
/** A voice's level at `d` metres in this room (the inverse model), for tests and a world's own sounds. */
export declare const levelAt: (a: Acoustics, d: number) => number;
/** Sets a panner's distance fall-off for the room. */
export declare function placeInRoom(p: PannerNode, a: Acoustics): void;
/**
 * The venue's echo as the kit takes it (a world.json's `acoustics`, and `ctx.acoustics`): its `reverb`'s `decay`
 * (seconds) and `wet` (0 to 1). Null for open air, which has none.
 */
export declare function kitAcoustics(a: Acoustics): {
    reverb: {
        decay: number;
        wet: number;
    };
} | null;
