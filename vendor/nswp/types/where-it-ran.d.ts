/**
 * Which browser and device a page is running in, read from what the browser says about itself: the one reader for the
 * debug log's first line, the meter and a world's own tests. Names and numbers from short lists only, never the
 * browser's whole text. What a browser doesn't say is null or "unspecified", never a guess.
 */
/** Names only a headset's browser has. BitBrowser's text also says Wolvic and Chrome, and names no Quest. */
export declare const HEADSET_BROWSERS: RegExp;
export type RanBrowser = "quest-browser" | "bitbrowser" | "chrome" | "brave" | "edge" | "firefox" | "safari" | "other";
export type RanDevice = "quest_3s" | "quest_3" | "quest_pro" | "quest_2" | "phone" | "desktop" | "unspecified";
/** What a test or a log ran in: these nine, in this order. */
export interface WhereItRan {
    browser: RanBrowser;
    /** One to four numbers with dots. */
    browserVersion: string | null;
    /** The main number of Chromium, Gecko or WebKit. */
    engineVersion: number | null;
    /** BitBrowser only: its build as its feed names it, "2026-12-19u". */
    browserBuild: string | null;
    device: RanDevice;
    deviceFrom: "browser" | "person" | null;
    /** The headset's own software version. No browser tells a page. */
    os: string | null;
    kit: string | null;
    /** The day, UTC. Never a time. */
    day: string;
}
export interface WhereItRanOptions {
    /** The browser's text about itself. Left out: this browser's. */
    agent?: string;
    /** Brave's text is Chrome's, word for word. Left out: whether this browser has Brave's own mark. */
    brave?: boolean;
    /** How many fingers the screen takes. An iPad says it is a Mac, which takes none. Left out: this device's. */
    touches?: number;
    /** The kit's version. */
    kit?: string;
    /** The time now, in milliseconds. */
    now?: number;
}
export declare function whereItRan(o?: WhereItRanOptions): WhereItRan;
