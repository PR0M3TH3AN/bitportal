export interface LetterLine {
    key: string;
    mine: boolean;
    /** Who wrote it, as a name. */
    who: string;
    text: string;
    /** When, in seconds. */
    at: number;
    /** "out": it was sent, or it arrived. "sending": on its way. "failed": it wasn't sent. */
    state: "out" | "sending" | "failed";
}
export interface LettersView {
    /** A conversation is up. */
    ready: boolean;
    /** What the panel is called: "Ada, privately". */
    title: string;
    /** Who it is with, as a name. */
    with: string;
    /** Oldest first. */
    lines: LetterLine[];
    /** How the last thing sent went, in a few words. "" for nothing to say. */
    said: string;
    /** What the panel says where they write: who can read it. */
    lead: string;
    limit: number;
    /**
     * A next message suggested by whoever fills it (an agent's own suggested next prompt), drawn faded where they
     * write. One press sends it (`take`); it is never sent on its own. "" for none.
     */
    suggestion: string;
    version: number;
}
export interface LettersOptions {
    /** Who it is with, as a name. A function is asked each time: a name may arrive late. */
    with: string | (() => string);
    /**
     * Which conversation it is, where whoever fills it can say so for good: the other person's key, a session's id. Two
     * people may share a name. What was typed here and not sent is kept for this one alone; left out, it is forgotten when
     * a conversation is put up again. It stays in this page, and isn't in the view.
     */
    key?: string;
    /**
     * The conversation so far, oldest first. Asked each time it is drawn. A line may say it is still on its way or
     * wasn't sent (`state`), where whoever fills it holds those too (a tab the client lends: lent-tab.ts).
     */
    lines(): (Omit<LetterLine, "state"> & {
        state?: LetterLine["state"];
    })[];
    /** How the last thing sent went, where whoever fills it knows better than this does. "" for nothing to say. */
    said?(): string;
    /** Seal and send what they wrote. Resolves to whether it went, and a few words if it didn't. */
    send(text: string): Promise<{
        ok: boolean;
        said: string;
    }>;
    /** The visitor is looking at it. */
    seen?(): void;
    /** The most characters a message may have: a person's 2,000 (`MESSAGE_LIMITS`), unless said (a session's 8,000). */
    limit?: number;
    /** What the panel is called, given who it is with: "Ada, privately" unless said. */
    title?(name: string): string;
    /** What it says where they write, given who it is with: who can read it. */
    lead?(name: string): string;
    /** `lines` comes in the order to draw it (a session's replies under what they answer), not to be put in time order. */
    ordered?: boolean;
    /**
     * A next message to suggest, or "" for none: an agent's own suggested next prompt, as Claude Code and Codex show
     * one. Asked each time it is drawn. Shown faded where they write, and sent only when they press for it (`take`).
     * Once taken, the same words aren't suggested again.
     */
    suggestion?(): string;
}
export interface UiLetters {
    /** Put a conversation up. */
    attach(opts: LettersOptions): void;
    /** Put it away. */
    detach(): void;
    /** What the conversation holds has changed: draw it again. */
    touch(): void;
    /** The visitor is looking at it. */
    seen(): void;
    /** Send what the visitor wrote. Returns a few words if it couldn't even be tried, or null. */
    send(text: string): string | null;
    /**
     * The visitor pressed to send the suggestion (Tab or Send on an empty box at a desk, the trigger on "Send it" in a
     * headset): it is sent as `send` sends. Returns a few words if it couldn't be tried, or null; nothing at all is
     * done where there is no suggestion.
     */
    take(): string | null;
    /** Which conversation is up, for what is typed here and not sent: another word for each. "" with none. */
    about(): string;
    view(): LettersView;
}
export declare function createUiLetters(changed: () => void, now?: () => number): UiLetters;
