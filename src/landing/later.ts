/**
 * What the front page does once it is up, loaded only then (src/landing/main.ts): the list of your doors behind its
 * button, and the name of whoever is signed in from this browser's own note of it. These need the protocol's code and
 * the sign-in client, which the first picture of the page doesn't.
 */
import { usageNotice } from "../shared/notice.js";
import { bindUsage, countUsage, usageWords } from "../shared/usage.js";
import { switchFor } from "../shared/usage-words.js";
import { startCounting } from "../shell/counting.js";
import { attachJumpList } from "../shared/jump.js";
import { loadSettings } from "../shared/settings.js";
import { knownSignedIn } from "../shared/session.js";
import { label, profileOf } from "../shared/profiles.js";

export function later(jump: HTMLButtonElement, account: HTMLElement, o: { large: boolean; pressed: boolean }): void {
  // Someone told about the prototype before is told once what is counted: in the line the worlds have, not a sheet over the
  // page. A browser driven by a script isn't, as everywhere.
  if (!navigator.webdriver && usageWords("landing")) {
    const box = switchFor(bindUsage);
    const look = startCounting({
      words: () => usageWords("landing"),
      clear: () => !document.querySelector("dialog[open]"),
      topTaken: () => 0,
      foot: true,
      spares: () => [...document.querySelectorAll("#intro, #walk-in")],
      more: () => void usageNotice(usageWords("landing"), { large: o.large, box, manage: "You can switch this off here, or later in the lobby's Settings." }),
      off: () => {
        box.checked = false;
        box.dispatchEvent(new Event("change"));
      },
      offSays: "Usage totals are off. You can turn them on in the lobby's Settings.",
      back: () => {},
    });
    // As they scroll, and not up to half a second later: it would stand on the way in for that long.
    if (look) addEventListener("scroll", look, { passive: true });
  }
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
