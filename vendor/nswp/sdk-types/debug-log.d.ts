/** A whole number up to a limit; one listed word; or any of up to 30 listed words. */
export type Field = number | readonly string[] | {
    any: readonly string[];
};
export type Events = Readonly<Record<string, Readonly<Record<string, Field>>>>;
export type Schema<E extends Events = Events> = {
    app: string;
    /** What can make a frame late. Marked as it happens, read back with the frame. */
    causes: readonly string[];
    events: E;
};
type Value<F> = F extends readonly (infer W)[] ? W : F extends {
    any: readonly (infer W)[];
} ? readonly W[] : number;
type Values<F> = {
    [K in keyof F]?: Value<F[K]>;
};
/** Every browser that can be named, and the words a person sees. */
export declare const browsers: {
    readonly "quest-browser": "Quest Browser";
    readonly bitbrowser: "BitBrowser";
    readonly chrome: "Chrome";
    readonly brave: "Brave";
    readonly edge: "Edge";
    readonly firefox: "Firefox";
    readonly safari: "Safari";
    readonly other: "Another browser";
};
export declare const devices: {
    readonly quest_3s: "Quest 3S";
    readonly quest_3: "Quest 3";
    readonly quest_pro: "Quest Pro";
    readonly quest_2: "Quest 2";
    readonly phone: "Phone";
    readonly desktop: "Desktop";
    readonly unspecified: "Device not given";
};
export type Browser = keyof typeof browsers;
export type Device = keyof typeof devices;
/** What a test or a log ran in. The same block goes in every report a person sends. */
export type Ran = {
    browser: Browser;
    /** One to four numbers with dots. A browser that says more is cut to four. */
    browserVersion: string | null;
    /** The main number of Chromium, Gecko or WebKit. */
    engineVersion: number | null;
    /** BitBrowser only: its build as its feed names it, which starts with its date. */
    browserBuild: string | null;
    device: Device;
    /** Whether the browser said which device, or the person did. */
    deviceFrom: "browser" | "person" | null;
    /** The headset's own software version. */
    os: string | null;
    /** The kit's version. */
    kit: string | null;
    /** The day it ran, UTC. Never a time. */
    day: string;
};
export declare const heats: readonly ["none", "light", "moderate", "severe", "critical"];
type Heat = (typeof heats)[number];
/** How hard the headset is working now. Only BitBrowser can tell, so a page never
 * guesses: anything it wasn't told is null. */
export type Reading = {
    /** Percent. */
    gpuPct: number | null;
    cpuPct: number | null;
    gpuMHz: number | null;
    /** Hundredths of a millisecond. */
    gpuMs: number | null;
    /** All of the browser's processes together. */
    ramUsedMiB: number | null;
    /** What the headset has left. */
    ramFreeMiB: number | null;
    heat: Heat | null;
    /** The headset slowed its chip down to cool off. */
    slowed: boolean | null;
    /** Percent, in tens. */
    battery: number | null;
    charging: boolean | null;
    /** Frames shown twice, and frames missed, from the headset's compositor. */
    stale: number | null;
    dropped: number | null;
};
/** The same for a whole test, from one-second readings. A pair is the middle and
 * the highest, so the hardest second and never the slowest frame. The clock's
 * pair is the lowest and the middle: a falling clock is what explains a slow run. */
export type Load = Omit<Reading, "gpuPct" | "cpuPct" | "gpuMHz" | "gpuMs"> & {
    /** How many one-second readings it comes from. */
    seconds: number;
    gpuPct: [number, number] | null;
    cpuPct: [number, number] | null;
    gpuMHz: [lowest: number, middle: number] | null;
    gpuMs: [number, number] | null;
};
/** [tenths of a second ago, times, event, …fields in order]. Null is unknown. */
export type EventRow = [
    number,
    number,
    string,
    ...(number | string | string[] | null)[]
];
/** [tenths of a second ago, frames, slow, worst ms, causes, level, draws, triangles] */
export type SecondRow = [
    number,
    number,
    number,
    number,
    string[],
    number | null,
    number | null,
    number | null
];
/** [tenths of a second ago, …a Reading's values in order] */
export type LoadRow = [number, ...(number | string | boolean | null)[]];
export type Report = {
    v: 2;
    app: string;
    build: string | null;
    /** Null when the app didn't say. Such a log can be read but never sent. */
    ran: Ran | null;
    events: EventRow[];
    seconds: SecondRow[];
    load: LoadRow[];
};
/** Two leading digits: enough to debug with, too coarse to recognise a world by. */
export declare const about: (n: number) => number;
/** Exactly the listed names, in order, or false. The one check for every report. */
export declare function checkRan(r: unknown): r is Ran;
/** Only BitBrowser, on a headset, can know how hard the headset is working. */
export declare const canTellLoad: (r: Ran | null) => boolean;
/** How hard the headset worked in a whole test, or null where nothing could tell. */
export declare function checkLoad(l: unknown, ran: Ran): l is Load | null;
/** "BitBrowser 1.9 (2026-12-21-engine)", or "Browser not recorded". */
export declare const browserName: (r: Ran | null | undefined) => string;
/** Why there are no figures from the headset, or nothing when none are expected. */
export declare const noLoad: (r: Ran | null | undefined) => "" | "No figures for how hard the headset was working: BitBrowser gave none, or the app didn't ask" | "The Quest's own browser doesn't tell pages how hard the headset is working";
/** One plain phrase for each figure that is known. */
export declare function loadWords(l: Load | Reading): string[];
/** Refuses a list of names that could carry anything but fixed words. */
export declare function checkSchema({ app, causes, events }: Schema): void;
export declare class DebugLog<E extends Events> {
    private readonly rows;
    private readonly secs;
    private written;
    private seconds;
    private readonly now;
    /** Set false to stop all recording, for a before and after on a headset. */
    on: boolean;
    private marked;
    private before;
    private readonly names;
    private readonly lists;
    private readonly loads;
    private loaded;
    private earlier?;
    private readonly schema;
    private readonly about_;
    private readonly clock;
    private readonly store?;
    constructor(schema: Schema<E>, about: {
        ran: Ran | null;
        build?: string;
    }, clock?: () => number, store?: Pick<Storage, "getItem" | "setItem" | "removeItem">);
    /** A frame is slow when it takes over one and a half refreshes. */
    setHz(hz: number): void;
    /** The number for a cause, looked up once and kept for `cause`. */
    causeId(name: string): number;
    /** Something heavy happened in this frame. Safe while drawing. */
    cause(id: number): void;
    /** Once a frame, after the picture is drawn. Writes numbers in place, and one row a second. */
    frame(now: number, level?: number, draws?: number, triangles?: number): void;
    /** What BitBrowser said about the headset, every ten seconds. Sooner is ignored,
     * and so is any figure from a browser that can't know. */
    load(reading: Partial<Reading>): void;
    /** One thing that happened. Anything not on the list is kept as unknown. */
    add<K extends keyof E & string>(event: K, values?: Values<E[K]>): void;
    /** What is on the device now, newest first. Not for use while drawing. */
    report(): Report;
    /** The report, cut to its size limit. Events stay; the oldest seconds go first. */
    packed(): Report;
    /** The page before this one, as a copy: checked when it was read, and cut to the
     * same limit. Its times count back from when that page closed, so describe it
     * with "before it closed". */
    previous(): Report | undefined;
    /** For a person to read or copy: this page, then the one before it. */
    text(): string;
    /** Keep the log for the next page, or for another page of the same site. For
     * `pagehide` and failures, never while drawing. */
    keep(store?: Pick<Storage, "setItem"> | undefined): void;
    /** Forget everything, here and in the tab. */
    clear(): void;
    private takeEarlier;
}
/** Remove what another page kept, for a person's own "clear". */
export declare function forgetKept(schema: Schema, store: Pick<Storage, "removeItem">): void;
/** What another page kept in the last day, checked, and left where it is. */
export declare function readKept(schema: Schema, store: Pick<Storage, "getItem">, now?: number): {
    at: number;
    report: Report;
} | undefined;
/** Exactly the listed names and numbers in range, or false. For whoever receives
 * a report, and for what an earlier page left behind. */
export declare function checkReport(r: unknown, schema: Schema): r is Report;
/** Plain lines, oldest first, built only from listed names and numbers. */
export declare function describe(r: Report, schema: Schema, since?: string): string;
export {};
