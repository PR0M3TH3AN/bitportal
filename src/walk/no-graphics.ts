/**
 * What someone is shown where their browser won't start 3D: graphics turned off, a driver the browser has given up on,
 * a locked-down machine. The room and Cyberspace are drawn or they are nothing, so the view stayed black, with no word
 * of why and no way on. Said in its place, with every door as a list, which needs no 3D, and a way to try again.
 */
import { leaveWhole } from "../shared/shell.js";

export const NO_GRAPHICS = "This browser couldn't start 3D";

export const GRAPHICS_LOST = "The picture stopped";
/** How long the browser has to bring the picture back before anything is said: it usually takes well under a second. */
export const LOST_MS = 4000;

export function sayNoGraphics(place: string): void {
  sayCard(NO_GRAPHICS, `${place} is a place you walk around in, and the browser wouldn't draw it. You can still see every door as a list.`);
}

/**
 * The browser can also take the picture away once it was there: a driver that restarts, a phone short of memory. Three.js
 * asks for it back, and draws again when it comes. Where it hasn't come after `LOST_MS`, the same card says so; and it
 * goes if the picture comes back after all. Only time in view counts: a phone may take the picture from a tab behind
 * another, and gives it back when the tab is looked at again.
 */
export function watchGraphics(canvas: EventTarget, place: () => string, page: Pick<Document, "addEventListener" | "visibilityState"> = document, say: (place: string) => { remove(): void } = sayGraphicsLost): void {
  let lost = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let card: { remove(): void } | null = null;
  const wait = (): void => {
    clearTimeout(timer);
    if (lost && !card && page.visibilityState !== "hidden") timer = setTimeout(() => (card = say(place())), LOST_MS);
  };
  canvas.addEventListener("webglcontextlost", () => {
    lost = true;
    wait();
  });
  canvas.addEventListener("webglcontextrestored", () => {
    lost = false;
    clearTimeout(timer);
    card?.remove();
    card = null;
  });
  page.addEventListener("visibilitychange", wait);
}

function sayGraphicsLost(place: string): HTMLElement {
  console.warn("BitPortal: the browser took the picture away and hasn't brought it back");
  return sayCard(GRAPHICS_LOST, `The browser stopped drawing ${place}, and it hasn't come back. Try again to load it afresh, or see every door as a list.`, true);
}

function sayCard(title: string, words: string, againFirst = false): HTMLElement {
  const card = document.createElement("main");
  card.className = "no-graphics";
  card.setAttribute("role", "alert");
  const h1 = document.createElement("h1");
  h1.textContent = title;
  const why = document.createElement("p");
  why.textContent = words;
  const list = document.createElement("a");
  list.className = againFirst ? "button" : "button primary";
  list.href = "/doors/";
  list.textContent = "See the doors as a list";
  // The list is a page of its own: the whole tab goes to it, where this page is in the one that keeps the screen.
  list.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    leaveWhole("/doors/");
  });
  const again = document.createElement("button");
  again.type = "button";
  again.className = againFirst ? "button primary" : "button";
  again.textContent = "Try again";
  again.addEventListener("click", () => location.reload());
  const actions = document.createElement("div");
  actions.className = "actions";
  actions.append(...(againFirst ? [again, list] : [list, again]));
  const help = document.createElement("p");
  help.className = "small muted";
  help.textContent = "If it keeps happening, look for \"graphics acceleration\" (or \"hardware acceleration\") in the browser's settings and turn it on, or try another browser.";
  card.append(h1, why, actions, help);
  document.body.append(card);
  return card;
}
