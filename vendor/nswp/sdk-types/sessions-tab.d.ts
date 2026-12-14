import { type Sessions } from "./sessions.js";
import type { Controls } from "./ui/model.js";
export interface SessionsTab {
    /** Who is signed in, or what the signer may do, has changed. */
    refresh(): void;
}
export declare function addSessionsControls(controls: Controls, o: {
    sessions: Sessions;
    pubkey(): string | null;
    now?: () => number;
}): SessionsTab;
