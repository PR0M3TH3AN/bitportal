export interface SpeechPlan {
    gestures: unknown[];
    segments: unknown[];
    end: number;
}
export interface ChimeraPlanner {
    module: WebAssembly.Module;
    call<T>(fn: string, args?: Record<string, unknown>): T;
    plan(text: string, options?: {
        rate?: number;
        pitch?: number;
        /**
         * The speaker's body (D183): 0 to 1 toward a woman's, and toward a
         * child's. Given, the pitch may range wider (80 to 320 Hz), as such
         * a body's does; left out, a man's body and 100 to 190, as ever.
         */
        body?: {
            female: number;
            child: number;
        };
    }): SpeechPlan;
}
export declare function instantiateChimera(bytes: BufferSource): Promise<ChimeraPlanner>;
/** The engine and its pronunciation dictionary, from where the world serves them (`base`, ending in "/"). */
export declare function loadChimera(base: string): Promise<ChimeraPlanner>;
