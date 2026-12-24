/**
 * The card above the message box: a comment made in a world, waiting to be sent to an agent (shared/comments-desk.ts).
 *
 * All of it is read from the very message that would be sent, and shown as text: never as Markdown, never with a link,
 * whatever it says. It goes only by the press on "Send here", as a message of its own. What is typed in the box and the
 * files chosen there stay. Nothing opens by itself for it.
 */
import type { Agents, SendResult } from "../shared/agents.js";
import { readCommentMessage, type SentComment } from "../shared/comment-message.js";
import type { CommentTarget, Waiting } from "../shared/comments-desk.js";
import { commentsHere, type CommentsHere } from "../shared/comments-here.js";
import { cantReply } from "../shared/agent-delivery.js";
import { getSeen } from "../shared/agent-library.js";
import { stepOf, type Sent } from "./endings.js";
import { drawInk } from "./spatial.js";

/** A press this soon after what stands on the card changed was meant for what stood there before. */
const SETTLE_MS = 600;
const LOOK_MS = 30_000;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = "", cls = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
const hide = (node: HTMLElement, away: boolean): void => { if (node.hidden !== away) node.hidden = away; };
/** Only what changed is touched: a headset paints the panel again at every change, and a screen reader says it again. */
function put(node: HTMLElement, text: string): void {
  if (node.textContent !== text) node.textContent = text;
  hide(node, !text);
}
/** Under a comment: the message itself, to the letter. */
function exact(message: string): HTMLElement {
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

/** A comment already in a chat, in place of its raw text. */
export function sentComment(message: string, c: SentComment = readCommentMessage(message)!): HTMLElement {
  const box = el("div", "", "sent-comment");
  box.append(el("small", `Comment · ${c.where}`));
  if (c.words) box.append(el("p", c.words));
  if (c.comment) box.append(drawInk(c.comment, ""));
  box.append(exact(message));
  return box;
}

/** The chat a comment would go to. */
export interface CardChat { host: string; session: string; title: string; why: string }
/** The chat they used last that takes messages now, by what this device has seen them read: where a comment goes while none is open. */
export function lastChat(agents: Pick<Agents, "computers">, seen: Readonly<Record<string, number>>): CardChat | null {
  const open = agents.computers().filter((v) => !v.trouble && !v.silent)
    .flatMap((v) => (v.state?.sessions ?? []).filter((s) => s.can.includes("send")).map((s) => ({ host: v.host.pubkey, s, at: seen[`${v.host.pubkey}/${s.id}`] ?? 0 })));
  const last = open.sort((a, b) => b.at - a.at || b.s.updated - a.s.updated)[0];
  return last ? { host: last.host, session: last.s.id, title: last.s.title || "Untitled thread", why: "" } : null;
}
/** That chat, as the desk sends to it. */
export function chatTarget(agents: Pick<Agents, "send" | "lines" | "onChange">, host: string, session: string, sent?: (r: SendResult) => void): CommentTarget {
  return {
    async send(message) {
      const result = await agents.send(host, session, message);
      sent?.(result);
      return result;
    },
    step(line) {
      const lines = agents.lines(host, session), step = stepOf(lines, line);
      if (step === null || step === "failed" || step === "unsure") return step;
      return lines.find((l) => l.key === line || l.mine === line)?.sent === "queued" ? "turn" : "has";
    },
    onChange: (fn) => agents.onChange(fn),
  };
}

export function commentCard(here: CommentsHere, target: (chat: CardChat) => CommentTarget) {
  const { desk } = here;
  const element = el("section", "", "comment-card");
  element.setAttribute("aria-label", "Comment from a world");
  element.hidden = true;
  const notice = el("small", "", "comment-notice"), body = el("div", "", "comment-body"), to = el("small"), state = el("small"), foot = el("div", "", "comment-actions");
  for (const status of [notice, state]) status.setAttribute("role", "status");
  const button = (label: string): HTMLButtonElement => {
    const b = el("button", label);
    b.type = "button";
    return b;
  };
  const send = button("Send here"), later = button("Not now"), remove = button("Remove"), next = button(""), back = button("");
  foot.append(send, later, remove, next);
  element.append(notice, back, body, to, state, foot);

  let chat: CardChat | null = null, on = false, shown: Waiting | null = null, read: { message: string; words: ReturnType<typeof cardWords> } | null = null, drawn = "", stands = "", settled = 0, wake: ReturnType<typeof setTimeout> | undefined;
  /** Put by with "Not now", on this page: they wait on, behind one line. */
  const aside = new Set<string>();
  /** The one they turned to with "2 more". */
  let turned = "";

  function draw(): void {
    const all = on ? desk.waiting() : [], front = all.filter((w) => !aside.has(w.id));
    for (const id of aside) if (on && !all.some((w) => w.id === id)) aside.delete(id);
    // The same one stays until something is done with it: a new one never slides under a finger.
    shown = front.find((w) => w.id === turned) ?? front.find((w) => w.id === shown?.id) ?? front[0] ?? null;
    if (shown?.message !== read?.message) read = shown && { message: shown.message, words: cardWords(shown) };
    const words = read?.words;
    if (!words) shown = null;
    put(notice, [desk.notice(), on && desk.more() ? "More came than fit here. Send or remove some to make room." : ""].filter(Boolean).join(" "));
    put(back, shown || !all.length ? "" : `${all.length} comment${all.length > 1 ? "s" : ""} waiting`);
    hide(element, !on || (!all.length && !notice.textContent));
    for (const part of [body, to, foot]) hide(part, !shown);
    // What stands on the card is what would be sent, to the letter.
    if (drawn !== (shown?.message ?? "")) {
      drawn = shown?.message ?? "";
      body.replaceChildren();
      body.scrollTop = 0;
      if (shown && words) {
        body.append(el("b", words.title));
        if (words.words) body.append(el("p", words.words));
        const c = readCommentMessage(shown.message)!.comment!, facts = el("div", "", "comment-facts");
        facts.append(...[words.ink, ...words.facts].filter(Boolean).map((f) => el("small", f)), exact(shown.message));
        body.append(drawInk(c, ""), facts);
      }
    }
    const how = shown && desk.going(shown.id);
    put(state, [how?.said ?? "", shown && desk.fleeting(shown.id) ? "Kept only while this page is open." : ""].filter(Boolean).join(" "));
    put(to, shown ? chat ? (chat.why ? `${chat.title}: ${chat.why}` : `To: ${chat.title}`) : "Choose a chat to send it to." : "");
    const now = shown ? `${shown.id} ${chat?.host ?? ""}/${chat?.session ?? ""}` : "";
    if (now !== stands) {
      stands = now;
      settled = performance.now() + SETTLE_MS;
      clearTimeout(wake);
      wake = setTimeout(draw, SETTLE_MS + 20);
    }
    const early = performance.now() < settled, busy = !!how?.busy;
    send.disabled = early || busy || desk.sending() || !chat || !!chat.why;
    remove.disabled = early || busy;
    later.disabled = early;
    put(next, front.length < 2 ? "" : `${front.length - 1} more`);
  }
  send.onclick = () => {
    if (!shown || !chat || send.disabled || element.hidden) return;
    void desk.send(shown.id, shown.message, target(chat));
  };
  const putBy = (): void => {
    if (!shown) return;
    aside.add(shown.id);
    draw();
  };
  remove.onclick = () => { if (shown && !remove.disabled) desk.remove(shown.id); };
  later.onclick = putBy;
  back.onclick = () => { aside.clear(); draw(); };
  next.onclick = () => {
    const front = desk.waiting().filter((w) => !aside.has(w.id));
    turned = front[(front.findIndex((w) => w.id === shown?.id) + 1) % front.length]?.id ?? "";
    draw();
  };
  desk.onChange(draw);
  setInterval(() => { if (on && !document.hidden) here.look(); }, LOOK_MS);
  document.addEventListener("visibilitychange", () => { if (on && !document.hidden) here.look(); });

  return {
    element,
    /** Whether Agents is in front of somebody signed in, and the chat it would go to. */
    show(visible: boolean, to: CardChat | null): void {
      const came = visible && !on;
      on = visible;
      chat = to;
      if (came) here.look();
      draw();
    },
    /** The user's own lines of the chat in front: one that is among them was sent. */
    seen(lines: readonly { who: string; text: string; sent?: string }[]): void {
      if (!on || !desk.waiting().length) return;
      for (const l of lines) {
        if ((l.who !== "user" && (l.who !== "you" || !l.sent)) || l.sent === "waiting" || !l.text.startsWith("Spatial comment ")) continue;
        const id = readCommentMessage(l.text)?.id;
        if (id) desk.inRecord(id);
      }
    },
    busy: (): boolean => desk.sending(),
    /** Their own message needs the room: all that wait go behind their one line. */
    giveWay(): void {
      if (!shown || desk.sending()) return;
      for (const w of desk.waiting()) aside.add(w.id);
      draw();
    },
  };
}

/**
 * The card in the full chat (threads.ts): above the message box of the chat in front, or, while none is open on a narrow
 * screen, over the list of them. It sends as Send does, and counts the same.
 */
export function cardIn(agents: Agents, form: HTMLElement, list: HTMLElement, onSent?: (m: Sent) => void) {
  const card = commentCard(commentsHere(), ({ host, session }) => {
    const s = agents.session(host, session), at = Date.now();
    return chatTarget(agents, host, session, (result) => { if (s) onSent?.({ host, session, kind: s.kind, at, busy: s.state === "working", result }); });
  });
  // Their own press or key, never a focus the page gives the box itself: then they'd not have seen the card at all.
  for (const kind of ["click", "input"]) form.addEventListener(kind, (e) => { if (e.isTrusted && e.target instanceof HTMLTextAreaElement && matchMedia(TIGHT).matches) card.giveWay(); });
  // Nor may it push Send out of sight as their message grows, by files chosen or more lines.
  let was = { w: 0, h: 0 };
  new ResizeObserver(() => {
    const now = { w: form.clientWidth, h: form.clientHeight }, foot = form.parentElement!;
    if (was.h && now.w === was.w && now.h > was.h && foot.scrollHeight > foot.clientHeight + 4) card.giveWay();
    was = now;
  }).observe(form);
  return {
    busy: card.busy,
    /** `owner` null: Agents isn't in front of anybody signed in. */
    draw(owner: string | null, selected: { host: string; id: string; remote?: string } | null): void {
      const s = selected && agents.session(selected.host, selected.id);
      const chat = !owner ? null : s ? { host: selected.host, session: s.id, title: s.title || "Untitled thread",
        why: selected.remote !== s.remote ? "its connection changed. Open it again" : s.can.includes("send") ? "" : cantReply(s) || "it can’t be sent to just now" } : lastChat(agents, getSeen(owner));
      const over = !selected && matchMedia(NARROW).matches ? list : form;
      if (card.element.nextElementSibling !== over) over.before(card.element);
      card.show(!!owner, chat);
      if (s) card.seen(agents.lines(selected.host, s.id));
    },
  };
}
/** Where the threads and the chat don't fit beside each other (threads.ts, agents.css). */
const NARROW = "(max-width: 449px)";
/** Where the card, the message box and a phone's keyboard don't fit above each other. */
const TIGHT = "(max-width: 620px)";
