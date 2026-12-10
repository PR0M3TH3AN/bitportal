/**
 * How long a sound takes from where it is scheduled (`currentTime`) to the visitor's ears, as the browser says: the
 * graph's own block (`baseLatency`) and the way out to the speakers or headphones (`outputLatency`: Bluetooth's is
 * often 150 to 250 ms). Anything drawn to go with a sound (a singer's mouth, a hand on a key, the word being sung)
 * shows where the sound is by `currentTime` less this, so it is seen as it is heard. 0 where the browser says nothing
 * (an `OfflineAudioContext`, or a browser without either), and never more than `LATENCY_MOST_S`.
 */
export declare const LATENCY_MOST_S = 1;
export declare function heardLatency(ctx: BaseAudioContext | null | undefined): number;
