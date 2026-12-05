/**
 * What the front page does once it is up, loaded only then (src/landing/main.ts): the list of your doors behind its
 * button, and the name of whoever is signed in from this browser's own note of it. These need the protocol's code and
 * the sign-in client, which the first picture of the page doesn't.
 */
import { attachJumpList } from "../shared/jump.js";
import { loadSettings } from "../shared/settings.js";
import { knownSignedIn } from "../shared/session.js";
import { label, profileOf } from "../shared/profiles.js";

export function later(jump: HTMLButtonElement, account: HTMLElement): void {
  attachJumpList(jump, { relays: () => loadSettings().relays, from: "list" });
  // Someone signed in is named, from this browser's own note of it, by the name they chose: never a string of hex.
  const who = knownSignedIn();
  if (who) account.textContent = profileOf(who.pubkey)?.name || who.name || label(who.pubkey);
}
