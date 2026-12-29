/**
 * "Send to an agent": a comment made in a world, and the sessions it can go to. One press on a session sends it there,
 * exactly as it is shown. Opened by the line over the list of threads and by the card above the message box
 * (comment-card.ts); it asks nothing of the page around it, so that it can stand elsewhere too.
 */
import type { Agents } from "../shared/agents.js";
import { kindWords, stateWords } from "../shared/agents-format.js";
import { commentBody } from "./comment-body.js";
import type { CommentsHere } from "../shared/comments-here.js";
import type { CommentTarget, Waiting } from "../shared/comments-desk.js";
import { CHOOSE as W, wentTo } from "../shared/comment-choice-words.js";

/** A press this soon after what stands there changed was meant for what stood there before. */
export const SETTLE_MS = 600;
const GONE_MS = 1_600, READ_MS = 5_000;

export interface Destination { key: string; host: string; session: string; title: string; about: string }
/** The sessions that take a message now, by what they read last on this account, then by what moved last. */
export function destinations(agents: Pick<Agents, "computers">, seen: Readonly<Record<string, number>>): Destination[] {
  return agents.computers().filter((v) => !v.trouble && !v.silent)
    .flatMap((v) => (v.state?.sessions ?? []).filter((s) => s.can.includes("send")).map((s) => ({ v, s, key: `${v.host.pubkey}/${s.id}` })))
    .sort((a, b) => (seen[b.key] ?? 0) - (seen[a.key] ?? 0) || b.s.updated - a.s.updated)
    .map(({ v, s, key }) => ({ key, host: v.host.pubkey, session: s.id, title: s.title || "Untitled thread", about: [v.state?.host || v.host.name, kindWords(s.kind), stateWords(s.state)].join(" · ") }));
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, text = "", cls = ""): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
const put = (node: HTMLElement, text: string): void => {
  if (node.textContent !== text) node.textContent = text;
  if (node.hidden === !!text) node.hidden = !text;
};

/**
 * `only`: the window over a world (shell/choose-session.ts), for the one comment the person just sent from there.
 * `none()`: why there is no session to choose. `left(sent)`: the window has closed. `step()`: what they can press to get
 * further from there (sign in), or null.
 */
export function commentSessions(here: CommentsHere, list: () => Destination[], target: (to: Destination) => CommentTarget, only?: { none(): string; left(sent: boolean): void; step?(): { label: string; press(): void } | null }) {
  const { desk } = here;
  const waiting = (): Waiting[] => { const one = only && shown ? desk.find(shown.id) : null; return only ? (one ? [one] : []) : desk.waiting(); };
  const element = el("dialog", "", "comment-sessions");
  element.setAttribute("aria-labelledby", "comment-sessions-title");
  const title = el("h2", W.title), body = el("div", "", "comment-body"), state = el("p", "", "comment-state"), none = el("p", "", "comment-state"), rows = el("div", "", "comment-choices"), more = el("div"), foot = el("div", "", "comment-actions");
  title.id = "comment-sessions-title";
  title.tabIndex = -1;
  state.setAttribute("role", "status");
  const button = (label: string): HTMLButtonElement => Object.assign(el("button", label), { type: "button" as const });
  const step = button(""), next = button(""), close = button(W.close), stays = el("p", "", "comment-state");
  step.className = "comment-step";
  step.hidden = true;
  foot.append(step, close, next);
  // Its details, with exactly what the agent gets, stand under the sessions: those are what they came for.
  element.append(title, body, state, none, rows, stays, more, foot);
  stays.hidden = rows.hidden = true;

  let shown: Waiting | null = null, drawn = "", settled = 0, sentTo = "", last = "", wake: ReturnType<typeof setTimeout> | undefined, going: ReturnType<typeof setTimeout> | undefined;
  /** In the order they stood in as it opened: nothing slides under a finger. One that goes away stays, and can't be pressed. */
  const places = new Map<string, { to: Destination; row: HTMLButtonElement; name: HTMLElement; about: HTMLElement }>();

  function settle(): void {
    settled = performance.now() + SETTLE_MS;
    clearTimeout(wake);
    wake = setTimeout(draw, SETTLE_MS + 20);
  }
  function choose(to: Destination): void {
    if (!shown || !element.open || performance.now() < settled || desk.sending() || desk.going(shown.id)?.busy) return;
    sentTo = to.title;
    void desk.send(shown.id, shown.message, target(to));
  }
  function draw(): void {
    if (!element.open) return;
    const all = waiting(), was = shown;
    shown = all.find((w) => w.id === shown?.id) ?? null;
    if (was && !shown) {
      // It went, or another device had it: said for a moment, and the next one waits its turn.
      const said = desk.notice();
      put(state, wentTo(said, sentTo));
      body.hidden = more.hidden = rows.hidden = next.hidden = none.hidden = stays.hidden = step.hidden = true;
      clearTimeout(going);
      going = setTimeout(() => { if (all.length) show(all[0]!.id); else element.close(); }, said.startsWith("Sent. ") ? READ_MS : GONE_MS);
      return;
    }
    if (!shown) return;
    if (drawn !== shown.message) {
      drawn = shown.message;
      const parts = commentBody(shown), facts = parts.findIndex((e) => e.className === "comment-facts");
      more.replaceChildren(...(facts < 0 ? [] : parts.splice(facts)));
      body.replaceChildren(...parts);
      element.scrollTop = 0;
      settle();
    }
    const open = new Map(list().map((d) => [d.key, d]));
    // The first sessions come in where Close stood until now: a press meant for it isn't one on them.
    if (!places.size && open.size) settle();
    const further = (!desk.going(shown.id)?.busy && only?.step?.()) || null;
    // It comes in where Close stood until now.
    if (further && step.hidden) settle();
    const how = desk.going(shown.id), busy = !!how?.busy || desk.sending(), early = performance.now() < settled;
    for (const [key, to] of open) if (!places.has(key)) {
      const row = button(""), name = el("strong"), about = el("small");
      row.append(name, about);
      row.onclick = () => { const p = places.get(key); if (p) choose(p.to); };
      places.set(key, { to, row, name, about });
      rows.append(row);
    }
    for (const [key, p] of places) {
      const to = open.get(key);
      if (to) p.to = to;
      put(p.name, p.to.title);
      put(p.about, to ? to.about : W.away);
      p.row.disabled = early || busy || !to;
    }
    body.hidden = more.hidden = false;
    rows.hidden = !places.size;
    put(step, further?.label ?? "");
    step.disabled = early || busy;
    put(state, how?.said ?? "");
    put(none, open.size ? "" : only ? only.none() : W.none);
    put(stays, only ? [places.size ? W.stays : W.waits, desk.fleeting(shown.id) ? W.fleeting : ""].filter(Boolean).join(" ") : "");
    put(next, all.length < 2 ? "" : `${all.length - 1} more`);
    next.disabled = busy;
  }
  function show(id?: string): void {
    const one = only && id ? desk.find(id) : null, all = only ? (one ? [one] : []) : desk.waiting();
    clearTimeout(going);
    shown = all.find((w) => w.id === id) ?? all[0] ?? null;
    if (!shown) return element.close();
    last = shown.id;
    drawn = "";
    draw();
  }
  close.onclick = () => element.close();
  step.onclick = () => {
    if (!shown || !element.open || performance.now() < settled || desk.sending()) return;
    const further = only?.step?.();
    if (!further) return draw();
    // Their press for this comment: if they sign in with it, it is theirs, and this device keeps it as any other.
    desk.along(shown.id);
    further.press();
  };
  next.onclick = () => {
    const all = waiting();
    show(all[(all.findIndex((w) => w.id === shown?.id) + 1) % all.length]?.id);
  };
  element.addEventListener("close", () => {
    clearTimeout(going);
    clearTimeout(wake);
    only?.left(!!last && desk.sent(last));
    shown = null;
    places.clear();
    rows.replaceChildren();
    body.replaceChildren();
    more.replaceChildren();
  });
  // Over a world the press may be meant for the world: one in that first moment makes the moment start anew.
  if (only) element.addEventListener("pointerdown", () => { if (shown && performance.now() < settled) settle(), draw(); }, true);
  const deaf = desk.onChange(draw);
  return {
    element, draw,
    /** Their comment is on its way. */
    sending: (): boolean => !!shown && !!desk.going(shown.id)?.busy,
    dispose(): void { deaf(); if (element.open) element.close(); },
    /** Their press: `id` where one of those that wait stood in front of them. */
    open(id?: string): void {
      const went = !!only && !!id && !desk.find(id) && desk.sent(id);
      if (element.open || (only ? !went && !(id && desk.find(id)) : !desk.waiting().length)) return;
      element.showModal();
      if (went) {
        last = id!;
        put(state, W.already);
        body.hidden = more.hidden = rows.hidden = next.hidden = none.hidden = stays.hidden = step.hidden = true;
      } else show(id);
      // Not on Close: an Enter or Space meant for what was in front of them before would shut it unread.
      title.focus({ preventScroll: true });
    },
    close(): void { if (element.open) element.close(); },
  };
}
