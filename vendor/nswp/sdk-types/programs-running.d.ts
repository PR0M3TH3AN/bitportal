/** `running` is asked each time, for as long as the terminal is open. Returns how to stop. */
export declare function addProgram(running: () => boolean): () => void;
/** Whether one is running now, or being reached. */
export declare const programsRunning: () => boolean;
