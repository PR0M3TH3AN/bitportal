export declare class FrameWindow {
    private start?;
    private previous;
    private frames;
    private longest;
    reset(): void;
    tick(now: number): {
        elapsed: number;
        fps: number;
        peakMs: number;
    } | undefined;
}
