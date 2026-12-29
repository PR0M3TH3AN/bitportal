import { openingOf, openingWords, pageBegan, takeSince, type Since } from "../opening/words.js";

/** The shell's own opening script failed to arrive. The module now knows the actual destination. */
export function restoreOpening(place: string, cover: HTMLElement, aloud: HTMLElement | null): Since {
  const since = takeSince() ?? { at: pageBegan(), said: false };
  const opening = openingOf(place, location.href);
  const words = openingWords(opening);
  cover.style.setProperty("--since", `${Math.min(0, Math.round(since.at - Date.now()))}ms`);
  const label = cover.querySelector(".opening-name")!;
  label.textContent = words;
  label.classList.remove("unsure");
  cover.querySelector(".opening-at")!.textContent = opening.address;
  cover.classList.toggle("theirs", !opening.own);
  if (!since.said && opening.name && aloud) {
    aloud.textContent = words.replace("…", "");
    since.said = true;
  }
  return since;
}
