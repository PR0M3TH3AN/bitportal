/**
 * The room a world's sounds are heard in (core `acoustics.ts`): one bus that everything of the place passes through on
 * its way out, its cues, its music and the voices of the people in it, with the world's echo added where it has one.
 *
 *   input ─┬─ dry ─────────────────────────────────┬─ output
 *          └─ predelay ─ echo ─ dull ─ wet ─ (on) ──┘
 *
 * The echo is the room's made answer to a clap played through a convolver ("room"), or, more cheaply, four delays
 * that feed each other ("network": each into itself and, through one shared sum at minus a half, into all four, a
 * Householder mixing that keeps their energy). Without a reverb the bus is a plain wire: nothing
 * else is made, and nothing costs anything. The visitor's own levels are set before it, and "Room echo" off takes the
 * echo away whatever the world says.
 */
import { type Reverb } from "@nswp/core";
export interface RoomBus {
    /** Where the place's sounds go in. */
    readonly input: GainNode;
    /** What comes out: the sound, and the room's echo of it. */
    readonly output: GainNode;
    /** The room's echo now, or null for a dry room. */
    readonly reverb: Reverb | null;
    /** Make the room answer this way, or not at all (null). The echo already ringing fades out first. */
    set(reverb: Reverb | null): void;
    /** The same, with `turn` awaited between its pieces: a tenth of a second's work and more on a slow device. */
    setInTurns(reverb: Reverb | null, turn: () => Promise<void>): Promise<void>;
    /** The visitor's "Room echo": off takes the echo away, whatever the world says. */
    setHeard(on: boolean): void;
    readonly heard: boolean;
    dispose(): void;
}
export declare function createRoomBus(ctx: BaseAudioContext, reverb?: Reverb | null): RoomBus;
