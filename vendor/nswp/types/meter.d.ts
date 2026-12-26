/** The meter's fixed numbers. */
export declare const METER: {
    /** Frames from VR's first this long are not counted: the session settling, the first uploads. */
    readonly warmupMs: 5000;
    /** A run's length when `?meter` names none. */
    readonly defaultSeconds: 120;
    readonly leastSeconds: 10;
    readonly mostSeconds: 600;
    /** Each part of a run, with a buzz at its start. */
    readonly partSeconds: 30;
    /** The display's rate where the session doesn't say (Quest 3S's own). */
    readonly assumedHz: 72;
    /** Seen, then reported, this long after the run ends: long tasks are told a little late. */
    readonly settleMs: 600;
    /** Marks kept in a page (the world's phases and the kit's own), and a phase's name's length. */
    readonly mostMarks: 64;
    readonly nameChars: 40;
    /** Long tasks kept for the start-up track. */
    readonly mostLongTasks: 4000;
    /** A run's length in a visit the browser meters (`nswp.can("meter")`): the most of a play test, in 60 parts. */
    readonly visitSeconds: 1800;
    /** A visit's summary handed to the browser, in UTF-8 bytes (the laptop's drop page takes 64 KB at a time). */
    readonly visitBytes: 60000;
    /**
     * Reports kept in the tab until sent, with `meterTo`: the newest this many, and this many characters in all (the
     * laptop's drop page takes 64 KB a visit).
     */
    readonly keptReports: 10;
    readonly keptChars: 60000;
};
export declare const METER_FORMAT = "nswp-meter/1";
/** One part of a run, or the whole of it. Times in ms; null where nothing was given. */
export interface MeterPart {
    part?: number;
    frames: number;
    medianMs: number | null;
    p95Ms: number | null;
    p99Ms: number | null;
    worstMs: number | null;
    missed: number;
    missedPct: number | null;
    scriptMedianMs: number | null;
    scriptP95Ms: number | null;
    longTasks: number;
    longTaskMs: number;
    gpuMedianMs: number | null;
    gpuP95Ms: number | null;
    calls: number | null;
    triangles: number | null;
}
/** A mark on the start-up track: a world's phase or one of the kit's own, its time from the page's start, and the long tasks from it until the next mark. */
export interface MeterMark {
    name: string;
    by: "world" | "kit";
    atMs: number;
    longTasks: number;
    longTaskMs: number;
}
/** A world's phase and its VR frames (the first frame on, warm-up included): the same numbers as a part. */
export interface MeterPhase extends MeterPart {
    name: string;
    atMs: number;
}
export interface MeterReport {
    format: typeof METER_FORMAT;
    /** This run's own id, made up when it began: nothing about who or where. */
    run: string;
    label: string;
    /** The world's or the game's own version, where it gives one. */
    version?: string;
    /** What the link that opened the page called this run (`&meterNote`): a build's name, say. */
    note?: string;
    /** "BitBrowser", "Quest Browser" or another browser's short name. */
    browser: string;
    userAgent: string;
    /** The page's address without its query or "#". */
    page: string;
    kit?: string;
    hz: number;
    hzSource: "session" | "assumed";
    /** The run's length as asked, and what was counted. */
    asked: number;
    seconds: number;
    endedEarly: boolean;
    /** "left": the page was hidden or left with VR still on (a visit the browser meters). */
    endReason: "time" | "vr-ended" | "stopped" | "left";
    /** Times the session was hidden (the headset's own menu): those gaps are not counted as frames. */
    hidden: number;
    gpu: "given" | "not given";
    device: {
        cores?: number;
        memoryGb?: number;
        eyeWidth?: number;
        eyeHeight?: number;
        foveation?: number;
        frameRates?: number[];
    };
    parts: MeterPart[];
    whole: MeterPart;
    /** What the frame times are: the page's own frame callbacks, not the frames the headset delivered. */
    cadence: "page";
    /** The kit's marks and the world's phases, in time order. */
    startup: MeterMark[];
    /** Each of the world's phases that had VR frames or long tasks in the run. */
    phases: MeterPhase[];
}
/** What `?meter`, `?meterTo` and `?meterNote` ask for, or null when the meter isn't asked for. */
export declare function meterAsked(search: string): {
    seconds: number;
    to: string | null;
    note: string | null;
} | null;
/**
 * A run's name from its link (`&meterNote=B optimised`), carried into the report: letters, digits, spaces and
 * `. , : _ + -` only, the rest left out, 40 characters at most. Null for none.
 */
export declare function meterNote(given: string | null): string | null;
/**
 * A `meterTo` address, if it is a computer on this network (a private or loopback IPv4 address, or a `.local` name,
 * with a port or not), else null. Anyone can write a link, so a report is never offered to a public address.
 */
export declare function meterAddress(given: string | null): string | null;
export interface MeterFrame {
    /** The page's own time inside this frame's callbacks, ms. */
    scriptMs?: number;
    /** The session's frame rate, if it says. */
    hz?: number;
    calls?: number;
    triangles?: number;
}
/**
 * The counting, apart from any browser: fed each VR frame's time (the callback's own timestamp, ms), it says where the
 * run stands. Frames with the same time are one frame (two callbacks in it): their script times add up.
 */
export declare class MeterCount {
    readonly seconds: number;
    readonly warmupMs: number;
    readonly partMs: number;
    state: "waiting" | "warming" | "counting" | "done";
    endReason: MeterReport["endReason"] | null;
    hz: number;
    hzSource: MeterReport["hzSource"];
    hidden: number;
    private first;
    private countStart;
    private last;
    private lastAt;
    private endAt;
    private part;
    private readonly parts;
    private lastScript;
    /** The world's phases, by when each began, and the frames since VR's first in each. */
    private readonly phaseMarks;
    private phaseLast;
    private phaseLastAt;
    private phaseScript;
    constructor(o: {
        seconds: number;
        warmupMs?: number;
        partSeconds?: number;
    });
    /** One frame. Says which part began with it (1-based), and whether the run finished with it. */
    frame(t: number, f?: MeterFrame): {
        partStarted?: number;
        finished?: boolean;
    };
    /** A world's phase began at `at` (on the frames' clock): the frames from then are its, until the next. */
    phase(name: string, at: number): void;
    /** The phase going at `t`: the last to begin by then. */
    private phaseOf;
    /** A frame for its phase: every frame from VR's first, the warm-up's too. */
    private phaseFrame;
    /** Each of the world's phases with frames or long tasks in it, and when it began. */
    phases(): MeterPhase[];
    /** The session was hidden (its menu up): the gap until the next frame isn't counted. */
    hide(): void;
    /** A long task (from a PerformanceObserver), timed on the same clock as the frames. */
    longTask(start: number, durationMs: number): void;
    /** The GPU's time for the frame at `t`, once the browser has it. */
    gpu(t: number, ms: number): void;
    /** VR ended, or the world stopped the meter. Before the run's end, the report says it ended early. */
    end(reason: "vr-ended" | "stopped" | "left"): void;
    private finish;
    /** Seconds counted. */
    counted(): number;
    /** The parts that were reached, and the whole run. */
    summary(): {
        parts: MeterPart[];
        whole: MeterPart;
    };
}
/** The browser, by its own name. BitBrowser's first builds said only Wolvic, which it is made from. */
export declare function browserName(ua: string): string;
export interface MeterOptions {
    /** The world's name in the report, or how to read it when the run ends. */
    label?: string | (() => string);
    /** The kit's version, where a world has it. */
    kit?: string;
    /** The world's or the game's own version, to match reports across builds. */
    version?: string;
    /** Calls and triangles drawn in the frame just ended (three: `() => renderer.info.render`). */
    stats?: () => {
        calls: number;
        triangles: number;
    } | undefined;
    /** The context VR draws with, for the GPU's time where the browser gives a timer query. */
    gl?: WebGLRenderingContext | WebGL2RenderingContext | null;
    /** The page's query; `location.search` when left out. */
    search?: string;
    /** Called with the report as well as the console line. */
    onReport?: (report: MeterReport) => void;
}
export interface MeterHandle {
    readonly seconds: number;
    /** Measures this session, if no run is on (the same session twice is one run). */
    watch(session: object): void;
    /** Ends the run now (the report says it was stopped). */
    stop(): void;
    /** The same as `meterPhase`. */
    phase(name: string): void;
}
/** The address a report is offered at: the `/meter` page of `to`, with the report after its "#". */
export declare function meterLink(to: string, report: MeterReport): string;
/** The same for several reports' lines at once, one a line: the drop page saves them together. */
export declare function meterLinkFor(to: string, lines: readonly string[]): string;
/** The reports kept in this tab and not yet sent, oldest first, as their `NSWP-METER {...}` lines. */
export declare function keptReports(): string[];
export declare const METER_VISIT_FORMAT = "nswp-meter-visit/1";
/** A visit's summary, handed to a browser that takes it: the page's start-up track and each VR run's report. */
export interface MeterVisit {
    format: typeof METER_VISIT_FORMAT;
    label: string;
    version?: string;
    kit?: string;
    browser: string;
    /** The page's address without its query. */
    page: string;
    /** Seconds from the page's start to the summary. */
    atS: number;
    startup: MeterMark[];
    runs: MeterReport[];
    /** Runs left out, oldest first, to keep the line to `METER.visitBytes`. */
    runsLeftOut?: number;
    /** Runs whose 30-s parts were left out (their whole and phases kept), for the same reason. */
    partsLeftOut?: number;
}
/**
 * A visit's summary as one line, at most `METER.visitBytes`: past that, the oldest runs lose their 30-s parts first (each
 * keeps its whole and its phases), then the oldest runs go, then the start-up track's oldest marks. Null if even that
 * can't be made small enough.
 */
export declare function meterVisitLine(visit: MeterVisit): string | null;
/**
 * The world's phase from now, by any name it likes (`"briefing"`, `"Deploy"`, `"cockpit"`): the meter's report gives
 * each phase's time from the page's start and its long tasks, and its VR frames if it had any. Call it as each phase
 * begins, before VR or in it. Nothing at all unless the address asks for the meter (`?meter`).
 */
export declare function meterPhase(name: string): void;
/**
 * Turns the meter on when the page's address asks for it (`?meter`), and does nothing otherwise (null). Call it before
 * VR starts: it measures each immersive session the page starts or is offered from then on, one run each. A world that
 * is handed its sessions some other way passes each to `watch` (the kit does, for every session it begins).
 *
 * Every call gets the same handle, in whatever order: a game that calls it as well as the kit (every kit world does)
 * shares the one run. The first caller's options stand; a later caller's fill in any it left out (label, kit,
 * version, stats, gl), and every caller's `onReport` is told.
 */
export declare function startMeter(o?: MeterOptions): MeterHandle | null;
/** For tests: lets `startMeter` be called again. */
export declare function resetMeterForTests(): void;
