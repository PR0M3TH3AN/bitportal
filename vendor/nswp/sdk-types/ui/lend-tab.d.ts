import type { Controls } from "./model.js";
/** No oftener than this: eight times a second, as a world's own description. */
export declare const LEND_EVERY_MS = 125;
export interface LendOptions {
    /** The controls whose tab is lent. The port's own unless said. */
    from?: Controls;
    /** Whether the conversation the controls have up is this tab's, and so lent with it. Never, unless said. */
    letters?: () => boolean;
}
export interface Lending {
    /** Lend this tab, or take back what was lent (null). */
    lend(section: string | null, o?: LendOptions): void;
    /** A press from the world. True if it was acted on; false, and nothing done, if it was refused. */
    press(id: string, typed?: string): boolean;
    /** The page in the frame has gone, or another came: nothing is lent now, and nothing is said of it. */
    drop(): void;
}
export declare function createLending(say: (word: Record<string, unknown>) => void, controls: Controls): Lending;
