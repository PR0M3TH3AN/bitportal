import type { NostrEvent, RelayAuth } from "@nswp/core";
import type { Vault } from "./sync.js";

/** A signer that may have the sign-in address's own way for a relay's sign-in. */
export type RelaySigner = Pick<Vault, "sign"> & { relayAuth?(relay: string, challenge: string): Promise<NostrEvent> };

/**
 * Tells a relay that asks who they are (NIP-42), as BitRelay asks at a save beyond its free allowance: by the sign-in
 * address's own way for it where its client has one, else signed as BitAgents' own connections sign it (agents.ts).
 * `only`: the relays that are told, where others may be sent to as well. Null, and nothing told, where nobody signs.
 */
export const relaySignIn = (signer?: RelaySigner, only?: readonly string[]): RelayAuth => async (relay, challenge) => {
  if (!signer || (only && !only.some((url) => sameRelay(url, relay)))) return null;
  try {
    return await (signer.relayAuth
      ? signer.relayAuth(relay, challenge)
      : signer.sign({ kind: 22242, created_at: Math.floor(Date.now() / 1000), tags: [["relay", relay], ["challenge", challenge]], content: "" }));
  } catch {
    return null;
  }
};
const sameRelay = (a: string, b: string): boolean => a.replace(/\/+$/, "") === b.replace(/\/+$/, "");
