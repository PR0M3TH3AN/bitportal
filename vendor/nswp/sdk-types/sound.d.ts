import { type RoomBus } from "./room-echo.js";
import { type SoundPlace, type Cue, type Song, type SoundLevels, type SoundTheme, type JukeHow } from "./sound-store.js";
import type { Controls } from "./ui/model.js";
export { CUES, type Cue, type JukeHow, type Song, type SoundLevels, type SoundPlace, type SoundTheme } from "./sound-store.js";
export interface SoundsOptions {
    /** The page's sound context, if it has one already (three.js keeps one: `THREE.AudioContext.getContext()`). */
    context?: AudioContext;
    /** The world's own sounds. Left out, everything is the default. */
    theme?: SoundTheme | null;
    /** Wait for nextPiece before starting the world's playlist. Keep cues and voices independent. */
    manualMusic?: boolean;
    /** What the place's own music is made from when the world names none: its title is a good choice. */
    seed?: string;
    /** Where the theme's addresses are relative to. Left out, this page. */
    base?: string;
    /**
     * Where this site serves the kit's own sound files: a folder holding `sounds.json` (for example "/sounds/kit/").
     * With it, the defaults are those files: recorded cues, a hum, a piece of music. Without it, or where a file
     * can't be had, the defaults are the ones made in the browser.
     */
    kit?: string;
    /** Keep the visitor's volumes, their songs and how their music is played under these names. Left out, the kit's own, for this site. */
    keep?: {
        levels?: string;
        songs?: string;
        how?: string;
    };
    /**
     * What the place sounds like as a room: `acoustics` from its world.json (core `cleanAcoustics`). With a reverb, the
     * place's cues and music, and the voices given to `room.input`, are heard with its echo. Left out, a dry room.
     */
    acoustics?: unknown;
    /**
     * Fetch no sound file before this settles (either way): the world's ready, so its cues, hum and music don't share
     * the link with what it needs to be drawn (the performance session's slow link: 19 cues, a 329 KB hum and a theme's
     * 1.18 MB first piece). Until then a cue played is the one made in the browser, as when a file can't be had. What
     * the kit's files are (`sounds.json`, 2 KB) is still read at once. Left out, the files are fetched at the visitor's
     * first touch, or at once where sound may already play, as before.
     */
    fetchAfter?: PromiseLike<unknown>;
}
export interface Jukebox {
    /** The visitor's songs, in the order they were added. */
    list(): Song[];
    /**
     * Songs heard from a service as they come, never kept (Wavlake, wavlake.ts): what plays, and what is to play after
     * it, in order. Next and previous go through these while one of them is playing, and through the visitor's own
     * songs while one of those is.
     */
    queued(): Song[];
    /** Play these, from this one (left out, the first), in place of what was queued: an album, or a song alone. */
    listen(songs: readonly Song[], from?: string): Promise<boolean>;
    /** Put these after what is queued, to play in turn. Those already queued stay where they are. */
    queueUp(songs: readonly Song[]): void;
    /** Keep a file as a song. Returns words for the visitor if it can't be kept, or null when it is. */
    add(file: Blob & {
        name?: string;
    }): Promise<string | null>;
    remove(id: string): Promise<void>;
    /** Play a song, or carry on with the current one. Returns false if it couldn't be played. */
    play(id?: string): Promise<boolean>;
    pause(): void;
    /** The song after this one: in the order they were added, or in an order of chance where shuffle is on. */
    next(): Promise<boolean>;
    /** Back to the start of this song, or, in its first few seconds, to the song before it. */
    previous(): Promise<boolean>;
    /** Move within the current song: to this many seconds from its start. */
    seek(seconds: number): void;
    readonly playing: boolean;
    readonly current: Song | null;
    /** How far into the current song it is, in seconds. */
    readonly position: number;
    /** How long the current song is, in seconds: 0 until the browser has read that much of it. */
    readonly duration: number;
    /** How their music is played: shuffle, what happens at the end, and whether play and pause are on their bar. */
    readonly how: JukeHow;
    setHow(patch: Partial<JukeHow>): void;
    /**
     * What the jukebox is playing, as a line that can be sent to someone else:
     * for sharing music with people nearby, which is the visitor's to turn on.
     * It is the music as it is, whatever their own volume is set to.
     */
    output(): MediaStreamTrack;
}
export interface Sounds {
    /**
     * Play a cue: the world's, the default, or nothing if it is silenced or the visitor has effects off. With
     * `from`, it is heard from where somebody stands: quieter and duller the further off, and to their side.
     */
    play(cue: Cue, from?: SoundPlace): void;
    /**
     * Tell it how far the visitor was moved this frame, in metres: it makes
     * the steps. A long way at once is a jump, and lands. Give it what moved
     * them (keys, a tap, a stick), not how their head swayed.
     */
    moved(metres: number): void;
    /** They walked into something. */
    bump(): void;
    /**
     * Someone else took a step, heard from where they are (`from`): quieter and duller the further off, to their side,
     * at the visitor's effects volume, and silent where the world silenced its steps. Not spaced with the visitor's own
     * steps: whoever calls it keeps each person's own pace (presence.ts does, for the nearest few walking).
     */
    stepFrom(from: SoundPlace): void;
    /** How many of other people's steps have been heard (`stepFrom`). For tests. */
    readonly stepsFrom: number;
    /**
     * They jumped: two footsteps back to back, a little louder than a step (`JUMP_STEPS`). The world's own `step`
     * sound where it named one, silent where it silenced it, and at the visitor's own volume for effects.
     */
    jumped(): void;
    /**
     * They landed: the same as a jump's sound, two footsteps back to back, a little louder (the owner, 2026-12-17: "can
     * we make the landing sound the same as the jumping sound"). The world's own `land` sound where it named one, and
     * silent where it silenced `land` or its steps.
     */
    landed(): void;
    readonly levels: SoundLevels;
    setLevels(patch: Partial<SoundLevels>): void;
    /** The visitor's own music. */
    readonly jukebox: Jukebox;
    /**
     * The visitor's own music is playing somewhere else: in their client's page, above this world. The place's music
     * steps back to a tenth while it is, as it does for a song of theirs played here, and comes up again at `false`.
     * Only the place's own music: the hum, and music shared by people nearby, are left as they are.
     */
    stepBack(on: boolean): void;
    /**
     * Step the place's music back to a tenth for a reason of your own (a performance, a speech, a film on a panel), and
     * have it back by calling what this returns. Held by reason and counted: the music comes up again only when every
     * holder has let go, `stepBack(true)` included, so two never undo each other. Letting go twice does nothing.
     */
    holdBack(reason: string): () => void;
    /** Whether the place's music is stepped back, by anyone. For tests. */
    readonly steppedBack: boolean;
    /** Why the place's music is stepped back, one entry for each holder now (`stepBack` is "music elsewhere"). For tests. */
    readonly heldBackBy: string[];
    /** Be told when a volume or the jukebox changed. Called once at the start. */
    onChange(fn: (levels: SoundLevels) => void): () => void;
    /** What the place's music is: the world's own, the kit's recorded default, the one made in the browser, or none. */
    readonly music: "world" | "kit" | "made" | "none";
    /**
     * The piece of the place's music that is playing now, by name (its file's name), and how many pieces the place
     * has. Null when the place has none, when it is made in the browser, and before any has begun.
     */
    readonly piece: {
        name: string;
        of: number;
    } | null;
    /** Go on to the place's next piece now. Returns false when there is only one, or none. */
    nextPiece(): boolean;
    /** Stop a manually started playlist without touching the visitor's player. */
    stopPlaylist?(): void;
    /** Whether this place has a hum to hear. */
    readonly hasHum: boolean;
    /**
     * The room the place is heard in (room-echo.ts): its cues and music go through it, and so may the voices of the
     * people in it (`input`, where the world has an echo). Its output passes the one limiter.
     */
    readonly room: RoomBus;
    /** The place sounds like this now: `acoustics` as a world.json says it. A nave and a crypt may each say their own. */
    setAcoustics(acoustics: unknown): void;
    /** The same, in pieces with `turn` awaited between them: for a world built behind the stars of an arrival. */
    setAcousticsInTurns(acoustics: unknown, turn: () => Promise<void>): Promise<void>;
    /** The sound context everything here is made in: a world's own nodes must be made in it to join. */
    readonly context: BaseAudioContext;
    /**
     * Where a world's own sound goes in, to be heard as the place's (a choir of its own singers, each through its own
     * panner; a machine's hum): it rings with the room's echo and passes the one limiter, as the kit's own sounds do.
     * "music" is heard at the visitor's music volume, and steps back while their own music plays, as the place's music
     * does; "effects" at their effects volume. "All sound off" silences all three. Character speech uses "voices" at the Voices level. Connect nodes made in `context` to it;
     * never to the context's own destination, where nothing of the visitor's rules them.
     */
    input(layer: "music" | "effects" | "voices"): AudioNode;
    /** How loud everything going out is right now, from 0. For tests. */
    loudness(): number;
    /**
     * Make a sound that isn't one of the kit's ready to play: an item's own (protocol/17-items.md). Null if it
     * isn't a sound, or runs longer than `FOREIGN_SOUND.seconds`. It is levelled as it is read, so that none can be
     * louder than the kit's own cues.
     */
    decode(bytes: Uint8Array): Promise<ForeignSound | null>;
    /**
     * Play one, at the visitor's own volume for effects. With `from` it is heard from where it happened: quieter
     * and duller the further off, to its side, and not at all beyond `FOREIGN_SOUND.gone` metres.
     */
    playForeign(sound: ForeignSound, from?: SoundPlace, how?: ForeignHow): void;
    /** How many sounds that aren't the kit's have been played. For tests. */
    readonly foreignPlayed: number;
    dispose(): void;
}
/** A sound that isn't one of the kit's own, ready to play. */
export interface ForeignSound {
    buffer: AudioBuffer;
    /** What it is turned down by, so its loudest moment is no louder than a cue's. */
    gain: number;
}
/** How one is played, where its caller has reckoned it (bullet-heard.ts). Still at the visitor's own volume for effects. */
export interface ForeignHow {
    /** How fast it is played: above 1 is higher and shorter. */
    rate?: number;
    /** How loud and how bright, in place of what its distance would make it: a share of its own level, and a pitch in hertz. */
    gain?: number;
    cutoff?: number;
    /** So many seconds from now: what is far off is heard late. */
    after?: number;
    /** One of a crowd of loud ones: at most `CROWD` sound at once, and the quietest and oldest gives way to a new one. */
    crowd?: boolean;
}
/** The most loud sounds of things sent at once, however many people send them. */
export declare const CROWD = 12;
/** The one limiter everything passes on its way out (dB, ratio, seconds): a trial reads a mix through the same. */
export declare const KIT_LIMITER: {
    readonly threshold: -14;
    readonly knee: 10;
    readonly ratio: 12;
    readonly attack: 0.003;
    readonly release: 0.25;
};
/** The longest such a sound may be, how loud its loudest moment may come out, and where it stops being heard. */
export declare const FOREIGN_SOUND: {
    readonly seconds: 4;
    readonly peak: 0.7;
    readonly fades: 25;
    readonly gone: 45;
};
/** The least time between two of the same cue, in seconds: so held keys and busy frames don't make a buzz. */
export declare function signalCue(name: string): Cue | undefined;
export declare function createSounds(o?: SoundsOptions): Sounds;
/**
 * The Sound part of a world's controls: the visitor's volumes and their own
 * music. It also makes the kit's controls heard: a press, the menu, and the
 * things other parts of the kit signal (joining a room, a microphone).
 */
export interface SoundControlsOptions {
    /**
     * Whether the place has a hum, where that isn't this page's own to know: a client's page, drawing the menu above
     * a world, is told by the world. "The room's hum" is shown where this says so. Left out, this page's own sounds say.
     */
    hasHum?: () => boolean;
    /**
     * Whether the place has an echo, where that isn't this page's own to know: a client's page drawing the menu above a
     * world is told by the world (`state.echo`). "Room echo" is shown where this says so. Left out, this page's own room says.
     */
    hasEcho?: () => boolean;
    /**
     * A cue that is not to be played here just now. For a world whose client has the menu: the client's page makes
     * the menu's own sounds (a press, the menu coming and going, words for a moment), so the world doesn't make them
     * too.
     */
    quiet?: (cue: Cue) => boolean;
}
export declare function addSoundControls(controls: Controls, sounds: Sounds, opts?: SoundControlsOptions): {
    refresh(): void;
};
