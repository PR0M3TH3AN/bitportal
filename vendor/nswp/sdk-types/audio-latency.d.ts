/**
 * How long a sound takes from where it is scheduled (`currentTime`) to the visitor's ears: what the browser says, the
 * graph's own block (`baseLatency`) and the way out to the speakers or headphones (`outputLatency`: Bluetooth's is
 * often 150 to 250 ms), and the visitor's own nudge on top (`soundNudge`). Anything drawn to go with a sound (a
 * singer's mouth, a hand on a key, the word being sung) shows where the sound is by `currentTime` less this, so it is
 * seen as it is heard. 0 where there is no context, never less than 0 and never more than `LATENCY_MOST_S`.
 */
export declare const LATENCY_MOST_S = 1;
/** What the browser says alone, without the visitor's nudge: for saying the two apart. */
export declare function saidLatency(ctx: BaseAudioContext | null | undefined): number;
export declare function heardLatency(ctx: BaseAudioContext | null | undefined): number;
export declare function setSoundNudge(ms: number): void;
export declare function soundNudge(): number;
