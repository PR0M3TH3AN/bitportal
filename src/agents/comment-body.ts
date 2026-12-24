/**
 * What stands of a comment wherever it is shown before it goes: on the card above the message box (comment-card.ts) and
 * over the sessions it can go to (comment-sessions.ts). All of it is read from the very message that would be sent, and
 * shown as text: never as Markdown, never with a link, whatever it says.
 */
import { readCommentMessage } from "../shared/comment-message.js";
import type { Waiting } from "../shared/comments-desk.js";
import { drawInk } from "./spatial.js";

function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = "", cls = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
/** Under a comment: the message itself, to the letter. */
export function exact(message: string): HTMLElement {
  const box = el("details");
  const pre = el("pre", message);
  box.append(el("summary", "Exactly what the agent gets"), pre);
  // It opens below what they pressed: brought into sight, as the card is only so high.
  box.ontoggle = () => { if (box.open) pre.scrollIntoView({ block: "nearest" }); };
  return box;
}

/** What one says of itself, in the order it can be believed: the site the browser proved, then the names it gives. */
export function cardWords(w: Pick<Waiting, "message" | "proved" | "shown" | "of">): { title: string; words: string; facts: string[]; ink: string } | null {
  const c = readCommentMessage(w.message)?.comment;
  if (!c) return null;
  const drawn = c.marks.some((m) => m.pointsMm.length > 1);
  return {
    title: `${w.proved ? "Comment from" : "Comment that says it is from"} ${c.site} · ${c.world.name}`,
    words: c.text,
    facts: [
      c.object ? `Pointed at: ${c.object.name}${c.object.id ? ` (${c.object.id})` : ""}` : "",
      c.world.id ? `World: ${c.world.id}` : "",
      c.world.address ? `Address: ${c.world.address}` : "",
      c.world.revision ? `Version: ${c.world.revision}` : "",
      `Spot: ${c.anchorMm.join(", ")} mm`,
    ].filter(Boolean),
    ink: drawn || w.shown < w.of ? `${w.shown < w.of ? `${w.shown} of ` : ""}${w.of} points` : "",
  };
}
/** That, drawn: nothing where it can't be read. */
export function commentBody(w: Pick<Waiting, "message" | "proved" | "shown" | "of">): HTMLElement[] {
  const words = cardWords(w), c = readCommentMessage(w.message)?.comment;
  if (!words || !c) return [];
  const facts = el("div", "", "comment-facts");
  facts.append(...[words.ink, ...words.facts].filter(Boolean).map((f) => el("small", f)), exact(w.message));
  return [el("b", words.title), ...(words.words ? [el("p", words.words)] : []), drawInk(c, ""), facts];
}
