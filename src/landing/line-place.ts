/**
 * Where the front page's line on what is counted stands (shell/counting.ts): in the page, and never over anything to press or
 * read. Over the picture where there is room beside or above the words; else, on a small phone, a place of its own right under
 * the way in and its few facts. Nothing in sight moves for it: that place is made while it is still below the screen, and kept
 * when the line has gone, until it is out of sight again.
 */
import type { Stands } from "../shell/counting.js";

const GAP = 8;
/** What the line keeps off, beside the page's head. */
const WORDS = "#intro, .hero-lede, #walk-in, .hero-aside, .readout > div";

export function linePlace(): { put(line: HTMLElement): Stands; tidy(): void } | undefined {
  const hero = document.querySelector<HTMLElement>(".hero"), main = document.querySelector<HTMLElement>("main"), head = document.querySelector<HTMLElement>("header.top");
  if (!hero || !main || !head) return undefined;
  let own: HTMLElement | null = null;
  // The page's height without a phone's address bar, which comes and goes as they scroll: the line isn't to move with it.
  const high = (): number => document.documentElement.clientHeight;
  const seen = (line: HTMLElement): Stands => {
    const b = line.getBoundingClientRect();
    return b.top >= 0 && b.bottom <= innerHeight ? "seen" : "there";
  };
  const overPicture = (line: HTMLElement): boolean => {
    if (line.parentElement !== hero) hero.append(line);
    line.classList.add("on-page");
    const at = hero.getBoundingClientRect(), below = head.getBoundingClientRect().bottom - at.top + GAP;
    // Beside the words it stands low, still on the first screen. Above them, on a phone, right under the page's head.
    const beside = matchMedia("(min-width: 821px)").matches;
    line.style.top = `${Math.round(beside ? Math.max(below, Math.min(at.height, high()) - line.offsetHeight - 3 * GAP) : below)}px`;
    const b = line.getBoundingClientRect();
    if (b.bottom > at.bottom - GAP) return false;
    return ![...hero.querySelectorAll(WORDS)].some((e) => {
      const w = e.getBoundingClientRect();
      return w.height > 0 && w.right + GAP > b.left && w.left - GAP < b.right && w.bottom + GAP > b.top && w.top - GAP < b.bottom;
    });
  };
  return {
    put(line) {
      if (!own && overPicture(line)) return seen(line);
      // Words that no screen of theirs shows whole can't be read there: they are told in the lobby, the room or a world.
      if (line.offsetHeight > innerHeight - 2 * GAP) return "no";
      if (!own) {
        if (main.getBoundingClientRect().top < innerHeight) return "no";
        own = document.createElement("div");
        own.className = "frame counting-place";
        main.before(own);
      }
      if (line.parentElement !== own) {
        line.style.top = "";
        line.classList.remove("on-page");
        own.append(line);
      }
      if (own.getBoundingClientRect().top >= innerHeight) own.style.minHeight = `${line.offsetHeight}px`;
      return seen(line);
    },
    tidy() {
      if (own && !own.firstChild && own.getBoundingClientRect().top >= innerHeight) own.remove();
    },
  };
}
