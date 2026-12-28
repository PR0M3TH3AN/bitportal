/** Where the preference is kept, for this site. */
export declare const CHAT_KEY = "nswp:chat";
/** Whether this visitor sees what people write, and may write. On, unless they turned it off here or where they came from. */
export declare function showsChat(): boolean;
export declare function setShowsChat(on: boolean): void;
/** Hear of the preference changing. Returns how to stop. */
export declare function onChatChange(cb: () => void): () => void;
/** For tests: forget what was read. */
export declare function resetChat(): void;
/** A run of what someone wrote: plain words, or a link (`link`, the address to go to). */
export interface ChatPart {
    text: string;
    link?: string;
}
/**
 * What someone wrote, cut into plain words and links (docs/backlog/vr-chat-paste-and-links.md). A link is an https
 * address, shown whole as it was written, never a title in its place: the stop, comma or unmatched bracket after it
 * is the sentence's, not the address's. Anything that isn't a place a door could lead (another scheme, an address
 * with a name and password in it) stays plain words.
 */
export declare function chatParts(text: string): ChatPart[];
/** One line in the panel. */
export interface ChatLine {
    /** Tells it from every other line here. */
    key: string;
    /** Who wrote it, as the room knows them. Empty for a note. */
    who: string;
    text: string;
    /** The visitor wrote it themselves. */
    mine: boolean;
    /** Not something anyone wrote: someone came, someone left. */
    note: boolean;
    /** A colour for their name, as CSS, or "". */
    color: string;
    /** When it was read here, in milliseconds. */
    at: number;
}
export interface ChatView {
    /** There is somewhere to write: a room is joined, and the visitor sees chat. */
    ready: boolean;
    /**
     * A room is joined and they aren't alone in it as far as anyone could tell: someone else is there, or their
     * microphone is open (what the room says, `attach`). A reload now would be noticed. Whether they see chat or not.
     */
    company: boolean;
    /** What the panel is called. */
    title: string;
    lines: ChatLine[];
    /** How many lines have arrived since the visitor last looked. */
    unread: number;
    /** The most characters in one line. */
    limit: number;
    /** A link in a line can be pressed: this page takes the visitor through their Airlock to it (`onFollow`). */
    follows: boolean;
    /** Goes up whenever anything above changes, so a renderer knows to draw again. */
    version: number;
}
export interface UiChat {
    /**
     * There is somewhere to write now: a room was joined. `send` takes what the
     * visitor wrote and says it; it returns a few words for them if it couldn't
     * be said, or nothing.
     */
    attach(send: (text: string) => string | null | void, opts?: {
        title?: string;
        company?: () => boolean;
    }): void;
    /** The room was left: there is nowhere to write, and what was written is forgotten. */
    detach(): void;
    /** A line arrived, or was said. A note is a line nobody wrote: someone came, someone left. */
    add(line: {
        who?: string;
        text: string;
        mine?: boolean;
        note?: boolean;
        color?: string;
        id?: string;
    }): void;
    /** Say what the visitor wrote. Returns a few words for them if it couldn't be said, or null. */
    send(text: string): string | null;
    /** The visitor is looking at the lines: none are unread. */
    seen(): void;
    /**
     * The visitor pressed a link in a line (`chatParts`). Someone else wrote it, so it is a door chosen for them: the
     * page's `onFollow` takes them through their Airlock with `ask`, and the card shows where it really leads.
     */
    follow(url: string): void;
    /** Which room it is now, as a number: another one each time a room is joined, 0 with none. */
    about(): number;
    /** How this page goes through a link pressed in chat. Until one is given, links are shown and can't be pressed. */
    onFollow(fn: ((url: string) => void) | null): void;
    view(): ChatView;
}
/** The chat a set of controls holds. `changed` is called whenever a renderer should draw again. */
export declare function createUiChat(changed: () => void): UiChat;
/**
 * Break a line of words into rows no wider than `width`, as `measure` counts
 * width, and no more than `rows` of them: what doesn't fit ends in "…". A word
 * too long for a row of its own is broken where it must be.
 */
export declare function wrapWords(text: string, measure: (s: string) => number, width: number, rows: number): string[];
