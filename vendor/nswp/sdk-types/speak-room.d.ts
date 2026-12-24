/**
 * The microphone a room hears a visitor through, and the moments it doesn't: while they speak to the keyboard
 * (speech.ts, `Voice.room`), or to anything else that turns speech into words. Hushed, the microphone stays the room's and
 * sends silence, so nothing is agreed anew with anyone, and it is heard again at once. One taken up meanwhile is hushed
 * as well. Where two hush it, it is heard again once both have finished.
 */
export interface RoomMic {
    /** The microphone the room has now, or null. */
    track(): MediaStreamTrack | null;
    /** Another one, or none. */
    take(track: MediaStreamTrack | null): void;
    hush(on: boolean): void;
}
export declare function createRoomMic(): RoomMic;
export declare const speakRoomOfPage: () => RoomMic | null;
export declare function setSpeakRoomOfPage(room: RoomMic | null): void;
/**
 * The headset taken off, its session over, or the page put away, while something listens: `away` is told, and the microphone needn't stay on
 * for nobody. It comes from the page's and the session's own events, as no frame is drawn then. A page that was hidden
 * to begin with stays so without a word. `look` asks again: the browser's question for the microphone may have covered the
 * page, and that is no going away. Without a session only the page is watched.
 */
export declare function watchAway(session: XRSession | null | undefined, away: () => void): {
    look(): void;
    stop(): void;
};
