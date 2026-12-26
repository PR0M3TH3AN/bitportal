/**
 * The card above the message box: a comment made in a world, waiting to be sent to an agent (shared/comments-desk.ts).
 *
 * All of it is read from the very message that would be sent, and shown as text: never as Markdown, never with a link,
 * whatever it says. It goes only by the press on "Send here", as a message of its own, or to another session by the one
 * on its name (comment-sessions.ts). What is typed in the box and the
 * files chosen there stay. Nothing opens by itself for it.
 */
import type { Agents, SendResult } from "../shared/agents.js";
import { FROM_WORLD, readCommentMessage, type SentComment } from "../shared/comment-message.js";
import type { CommentTarget, Waiting } from "../shared/comments-desk.js";
import { commentsHere, type CommentsHere } from "../shared/comments-here.js";
import { cantReply } from "../shared/agent-delivery.js";
import { getSeen } from "../shared/agent-library.js";
import { stepOf, type Sent } from "./endings.js";
import { cardWords, commentBody, exact } from "./comment-body.js";
import { commentSessions, destinations, SETTLE_MS } from "./comment-sessions.js";
import { drawInk } from "./spatial.js";
import { CHOOSE } from "../shared/comment-choice-words.js";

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
/** A comment already in a chat, in place of its raw text. It says so where a world sent it, not they. */
export function sentComment(message: string, c: SentComment = readCommentMessage(message)!): HTMLElement {
  const box = el("div", "", "sent-comment");
  box.append(el("small", `Comment · ${c.where}`));
  if (!c.pressed) box.append(el("small", FROM_WORLD));
  if (c.words) box.append(el("p", c.words));
  if (c.comment) box.append(drawInk(c.comment, ""));
  box.append(exact(message));
  return box;
}

/** The chat a comment would go to. */
export interface CardChat { host: string; session: string; title: string; why: string }
/** The chat they used last that takes messages now, by what this device has seen them read: where a comment goes while none is open. */
export function lastChat(agents: Pick<Agents, "computers">, seen: Readonly<Record<string, number>>): CardChat | null {
  const last = destinations(agents, seen)[0];
  return last ? { host: last.host, session: last.session, title: last.title, why: "" } : null;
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

/** `elsewhere`: they want another session than the one the card names, for this comment. Without it the card only says where it goes. */
export function commentCard(here: CommentsHere, target: (chat: CardChat) => CommentTarget, elsewhere?: (id: string) => void) {
  const { desk } = here;
  const element = el("section", "", "comment-card");
  element.setAttribute("aria-label", "Comment from a world");
  element.hidden = true;
  const notice = el("small", "", "comment-notice"), body = el("div", "", "comment-body"), state = el("small"), foot = el("div", "", "comment-actions");
  for (const status of [notice, state]) status.setAttribute("role", "status");
  const button = (label: string): HTMLButtonElement => {
    const b = el("button", label);
    b.type = "button";
    return b;
  };
  const send = button("Send here"), later = button("Not now"), remove = button("Remove"), next = button(""), back = button(""), other = elsewhere && button(""), to = other ?? el("small");
  to.className = "comment-to";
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
      if (shown) body.append(...commentBody(shown));
    }
    const how = shown && desk.going(shown.id);
    put(state, [how?.said ?? "", shown && desk.fleeting(shown.id) ? CHOOSE.fleeting : ""].filter(Boolean).join(" "));
    const goes = chat && (chat.why ? `${chat.title}: ${chat.why}` : `To: ${chat.title}`);
    put(to, !shown ? "" : other ? goes ? `${goes} · Choose another` : "Choose a session" : goes ?? "Choose a chat to send it to.");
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
    if (other) other.disabled = early || busy;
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
  if (other) other.onclick = () => { if (shown && !other.disabled) elsewhere(shown.id); };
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
 * screen, over the list of them. It sends as Send does, and counts the same. Over the list stands one line for all that
 * wait, whichever chat is open, and one where they can't be fetched. The menu's plain chat (shared/agents-pane.ts), which
 * stands in until the full one has loaded, has neither a list of its own nor room for the sessions: there it is the card alone.
 */
export function cardIn(agents: Agents, form: HTMLElement, list: HTMLElement, onSent?: (m: Sent) => void) {
  const here = commentsHere();
  const to = ({ host, session }: { host: string; session: string }): CommentTarget => {
    const s = agents.session(host, session), at = Date.now();
    return chatTarget(agents, host, session, (result) => { if (s) onSent?.({ host, session, kind: s.kind, at, busy: s.state === "working", result }); });
  };
  let of: string | null = null, over = false;
  const choose = commentSessions(here, () => (of ? destinations(agents, getSeen(of)) : []), to);
  const full = form.closest("#threads"), card = commentCard(here, to, full ? choose.open : undefined);
  const line = el("button", "", "comments-waiting"), trouble = el("small", "", "comments-trouble");
  line.type = "button";
  line.onclick = () => choose.open();
  trouble.setAttribute("role", "status");
  line.hidden = trouble.hidden = true;
  if (full) {
    list.before(line, trouble);
    full.append(choose.element);
  }
  function lines(): void {
    const n = of ? here.desk.waiting().length : 0;
    // On a phone's list the card itself stands there.
    put(line, n && !over ? `${n} comment${n > 1 ? "s" : ""} waiting` : "");
    put(trouble, of ? here.trouble() : "");
  }
  here.desk.onChange(lines);
  here.onTrouble(lines);
  // Their own press or key, never a focus the page gives the box itself: then they'd not have seen the card at all.
  for (const kind of ["click", "input"]) form.addEventListener(kind, (e) => { if (e.isTrusted && e.target instanceof HTMLTextAreaElement && matchMedia(TIGHT).matches) card.giveWay(); });
  // Nor may it push Send out of sight as their message grows, by files chosen or more lines. Only theirs: the box also
  // grows by itself while a chat loads (its delivery, its models), and a comment they only just opened stays open then.
  let was = { w: 0, h: 0 };
  const writing = (): boolean => !!form.querySelector("textarea")?.value || !!form.querySelector("#outgoing:not([hidden])");
  new ResizeObserver(() => {
    const now = { w: form.clientWidth, h: form.clientHeight }, foot = form.parentElement!;
    if (was.h && now.w === was.w && now.h > was.h && foot.scrollHeight > foot.clientHeight + 4 && writing()) card.giveWay();
    was = now;
  }).observe(form);
  return {
    busy: card.busy,
    /** `owner` null: Agents isn't in front of anybody signed in. */
    draw(owner: string | null, selected: { host: string; id: string; remote?: string } | null): void {
      const s = selected && agents.session(selected.host, selected.id);
      const chat = !owner ? null : s ? { host: selected.host, session: s.id, title: s.title || "Untitled thread",
        why: selected.remote !== s.remote ? "its connection changed. Open it again" : s.can.includes("send") ? "" : cantReply(s) || "it can’t be sent to just now" } : lastChat(agents, getSeen(owner));
      over = !selected && matchMedia(NARROW).matches;
      const before = over ? list : form;
      if (card.element.nextElementSibling !== before) before.before(card.element);
      if (owner !== of) choose.close();
      of = owner;
      card.show(!!owner, chat);
      lines();
      choose.draw();
      if (s) card.seen(agents.lines(selected.host, s.id));
    },
  };
}
/** Where the threads and the chat don't fit beside each other (threads.ts, agents.css). */
const NARROW = "(max-width: 449px)";
/** Where the card, the message box and a phone's keyboard don't fit above each other. */
const TIGHT = "(max-width: 620px)";
