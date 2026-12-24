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

/** A press this soon after what stands there changed was meant for what stood there before. */
export const SETTLE_MS = 600;
const GONE_MS = 1_600;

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

export function commentSessions(here: CommentsHere, list: () => Destination[], target: (to: Destination) => CommentTarget) {
  const { desk } = here;
  const element = el("dialog", "", "comment-sessions");
  element.setAttribute("aria-labelledby", "comment-sessions-title");
  const title = el("h2", "Send to an agent"), body = el("div", "", "comment-body"), state = el("p", "", "comment-state"), none = el("p", "", "comment-state"), rows = el("div", "", "comment-choices"), foot = el("div", "", "comment-actions");
  title.id = "comment-sessions-title";
  state.setAttribute("role", "status");
  const button = (label: string): HTMLButtonElement => Object.assign(el("button", label), { type: "button" as const });
  const next = button(""), close = button("Close");
  foot.append(close, next);
  element.append(title, body, state, none, rows, foot);

  let shown: Waiting | null = null, drawn = "", settled = 0, sentTo = "", wake: ReturnType<typeof setTimeout> | undefined, going: ReturnType<typeof setTimeout> | undefined;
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
    const all = desk.waiting(), was = shown;
    shown = all.find((w) => w.id === shown?.id) ?? null;
    if (was && !shown) {
      // It went, or another device had it: said for a moment, and the next one waits its turn.
      const said = desk.notice();
      put(state, said === "Sent" || said === "Waiting its turn" ? `${said === "Sent" ? "Sent to" : "Waiting its turn in"} ${sentTo}` : said || "It’s no longer waiting.");
      body.hidden = rows.hidden = next.hidden = none.hidden = true;
      clearTimeout(going);
      going = setTimeout(() => { if (all.length) show(all[0]!.id); else element.close(); }, GONE_MS);
      return;
    }
    if (!shown) return;
    if (drawn !== shown.message) {
      drawn = shown.message;
      body.replaceChildren(...commentBody(shown));
      body.scrollTop = 0;
      settle();
    }
    body.hidden = rows.hidden = false;
    const how = desk.going(shown.id), busy = !!how?.busy || desk.sending(), early = performance.now() < settled, open = new Map(list().map((d) => [d.key, d]));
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
      put(p.about, to ? to.about : "Can’t be sent to just now");
      p.row.disabled = early || busy || !to;
    }
    put(state, how?.said ?? "");
    put(none, open.size ? "" : "No session takes a message just now. Is your computer on?");
    put(next, all.length < 2 ? "" : `${all.length - 1} more`);
    next.disabled = busy;
  }
  function show(id?: string): void {
    const all = desk.waiting();
    clearTimeout(going);
    shown = all.find((w) => w.id === id) ?? all[0] ?? null;
    if (!shown) return element.close();
    drawn = "";
    draw();
  }
  close.onclick = () => element.close();
  next.onclick = () => {
    const all = desk.waiting();
    show(all[(all.findIndex((w) => w.id === shown?.id) + 1) % all.length]?.id);
  };
  element.addEventListener("close", () => {
    clearTimeout(going);
    clearTimeout(wake);
    shown = null;
    places.clear();
    rows.replaceChildren();
    body.replaceChildren();
  });
  desk.onChange(draw);
  return {
    element, draw,
    /** Their press: `id` where one of those that wait stood in front of them. */
    open(id?: string): void {
      if (element.open || !desk.waiting().length) return;
      element.showModal();
      show(id);
      close.focus({ preventScroll: true });
    },
    close(): void { if (element.open) element.close(); },
  };
}
