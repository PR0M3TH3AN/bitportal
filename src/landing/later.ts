/**
 * What the front page does once it is up, loaded only then (src/landing/main.ts): the list of your doors behind its
 * button, and the name of whoever is signed in from this browser's own note of it. These need the protocol's code and
 * the sign-in client, which the first picture of the page doesn't.
 */
import { usageNotice } from "../shared/notice.js";
import { countUsage, usageWords } from "../shared/usage.js";
import { attachJumpList } from "../shared/jump.js";
import { loadSettings } from "../shared/settings.js";
import { knownSignedIn } from "../shared/session.js";
import { label, profileOf } from "../shared/profiles.js";

export function later(jump: HTMLButtonElement, account: HTMLElement, o: { large: boolean; pressed: boolean }): void {
  // Someone told about the prototype before is told once what is counted; not as they press for their doors.
  if (!o.pressed) usageNotice(usageWords("landing"), { large: o.large });
  // Wait until the arrival sheet closes. Pause whenever a dialog covers the page.
  const start = (): void => { countUsage("landing", () => !document.querySelector("dialog[open]")); };
  const notice = document.querySelector("dialog.notice[open]");
  if (notice) notice.addEventListener("close", start, { once: true });
  else start();
  attachJumpList(jump, { relays: () => loadSettings().relays, from: "list" });
  // Someone signed in is named, from this browser's own note of it, by the name they chose: never a string of hex.
  const who = knownSignedIn();
  if (who) account.textContent = profileOf(who.pubkey)?.name || who.name || label(who.pubkey);
}
