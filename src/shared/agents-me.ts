import { knownSignedIn } from "./session.js";

/**
 * Who Agents is for: whoever BitPortal's own client of the sign-in address last said was signed in (session.ts,
 * `knownSignedIn`), never a guest and never someone going about as one. One reading for the shell, the room,
 * Cyberspace and the Agents page, so they never disagree, and the one key Agents seals and signs with.
 */
export const agentsMe = (asGuest: boolean): string | null => (asGuest ? null : (knownSignedIn()?.pubkey ?? null));
