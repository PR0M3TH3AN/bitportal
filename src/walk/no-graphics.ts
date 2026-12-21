/**
 * What someone is shown where their browser won't start 3D: graphics turned off, a driver the browser has given up on,
 * a locked-down machine. The room and Cyberspace are drawn or they are nothing, so the view stayed black, with no word
 * of why and no way on. Said in its place, with every door as a list, which needs no 3D, and a way to try again.
 */
import { leaveWhole } from "../shared/shell.js";

export const NO_GRAPHICS = "This browser couldn't start 3D";

export function sayNoGraphics(place: string): void {
  const card = document.createElement("main");
  card.className = "no-graphics";
  card.setAttribute("role", "alert");
  const h1 = document.createElement("h1");
  h1.textContent = NO_GRAPHICS;
  const why = document.createElement("p");
  why.textContent = `${place} is a place you walk around in, and the browser wouldn't draw it. You can still see every door as a list.`;
  const list = document.createElement("a");
  list.className = "button primary";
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
  again.className = "button";
  again.textContent = "Try again";
  again.addEventListener("click", () => location.reload());
  const actions = document.createElement("div");
  actions.className = "actions";
  actions.append(list, again);
  const help = document.createElement("p");
  help.className = "small muted";
  help.textContent = "If it keeps happening, look for \"graphics acceleration\" (or \"hardware acceleration\") in the browser's settings and turn it on, or try another browser.";
  card.append(h1, why, actions, help);
  document.body.append(card);
}
