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
export declare const devices: readonly ["quest-3s", "phone", "desktop"];
export type Device = (typeof devices)[number];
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
export type Report = {
    v: 1;
    app: string;
    build: string | null;
    /** Null when the app can't tell. */
    device: Device | null;
    events: EventRow[];
    seconds: SecondRow[];
};
/** Two leading digits: enough to debug with, too coarse to recognise a world by. */
export declare const about: (n: number) => number;
/** Refuses a list of names that could carry anything but fixed words. */
export declare function checkSchema({ app, causes, events }: Schema): void;
export declare class DebugLog<E extends Events> {
    private readonly schema;
    private readonly about_;
    private readonly clock;
    private readonly store?;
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
    private earlier?;
    constructor(schema: Schema<E>, about_: {
        device: Device | null;
        build?: string;
    }, clock?: () => number, store?: Pick<Storage, "getItem" | "setItem" | "removeItem"> | undefined);
    /** A frame is slow when it takes over one and a half refreshes. */
    setHz(hz: number): void;
    /** The number for a cause, looked up once and kept for `cause`. */
    causeId(name: string): number;
    /** Something heavy happened in this frame. Safe while drawing. */
    cause(id: number): void;
    /** Once a frame, after the picture is drawn. Writes numbers in place, and one row a second. */
    frame(now: number, level?: number, draws?: number, triangles?: number): void;
    /** One thing that happened. Anything not on the list is kept as unknown. */
    add<K extends keyof E & string>(event: K, values?: Values<E[K]>): void;
    /** What is on the device now, newest first. Not for use while drawing. */
    report(): Report;
    /** The report, cut to its size limit. Events stay; the oldest seconds go first. */
    packed(): Report;
    /** For a person to read or copy: this page, then the one before it. */
    text(): string;
    /** Keep the log for the next page, or for another page of the same site. For
     * `pagehide` and failures, never while drawing. */
    keep(store?: Pick<Storage, "setItem"> | undefined): void;
    /** Forget everything, here and in the tab. */
    clear(): void;
    private takeEarlier;
}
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
