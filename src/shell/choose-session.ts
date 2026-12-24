/**
 * "Send to an agent" over a world, at a desk and on a phone: the comment a world in the frame has just laid ready
 * (commentWord.ts), and the person's sessions under it. One press on a session sends it there. The world learns nothing
 * of it, neither a session's name nor what was chosen, and can't press for them. In a headset the world draws all there
 * is, so there it waits in BitAgents.
 *
 * It has no connection of its own: `agents` is the menu's. The looks are BitAgents' own, as in the menu.
 */
import { chatTarget } from "../agents/comment-card.js";
import { commentSessions, destinations } from "../agents/comment-sessions.js";
import type { Agents } from "../shared/agents.js";
import { agentsMe } from "../shared/agents-home.js";
import { getSeen } from "../shared/agent-library.js";
import { noneWords } from "../shared/comment-choice-words.js";
import { commentsHere } from "../shared/comments-here.js";
import { goesAsGuest } from "../shared/look.js";
import { asks, needsAllow } from "../shared/session.js";

export interface ChooseOptions {
  agents: Agents;
  /** The world's address as the browser gives it. A comment that says another isn't shown. */
  site: string;
  /** The kit menu's own element, on which it sets the colours that follow the world. The window takes them from there. */
  look?: Element;
  /** A headset's own browser, outside VR: everything larger. */
  large?: boolean;
  /** It has closed, by them, by `close()` or after sending. */
  closed(sent: boolean): void;
}
export interface Chooser {
  close(): void;
  /** On its way: a page that wants to load itself again waits. */
  sending(): boolean;
}

/**
 * Over a world the window may be small, and a comment long: nothing in it is squeezed or cut. All of it scrolls as one, and
 * Close stays in sight at the bottom. The sessions are what they came for, so they stand right under the comment's words
 * and its drawing (a long text scrolls in a place of its own); its details, with exactly what the agent gets, come after them.
 */
const SIZES = `
  :host { all: initial; }
  #threads { display: contents; zoom: 1; }
  #threads .comment-sessions[open] { display: flex; flex-flow: row wrap; align-content: flex-start; align-items: flex-start; width: min(620px, 94vw); padding-bottom: 0; overflow: hidden auto; overscroll-behavior: contain; scroll-padding-bottom: 80px; }
  #threads .comment-sessions .comment-body:not([hidden]) { display: contents; }
  #threads .comment-sessions > *, #threads .comment-sessions .comment-body > * { flex: 0 0 100%; min-width: 0; box-sizing: border-box; }
  #threads .comment-sessions .comment-body > p { flex: 1 1 240px; margin: 0; max-height: 7.6em; overflow: auto; }
  #threads .comment-sessions .comment-body > .ink { flex: 0 1 auto; margin: 0; padding: 4px; }
  #threads .comment-sessions .comment-body > .ink canvas { max-width: min(220px, 100%); max-height: 96px; }
  #threads .comment-sessions .comment-choices { order: 1; min-height: 0; grid-auto-rows: max-content; overflow: visible; }
  #threads .comment-sessions .comment-state:has(+ .comment-choices) { order: 2; }
  #threads .comment-sessions .comment-body > .comment-facts { order: 3; }
  #threads .comment-sessions .comment-actions { order: 4; position: sticky; inset: auto auto 0; padding: 10px 0 14px; background: var(--bitportal-surface); }
  /* What goes on under Close fades out, so that a name cut there isn't taken for a whole one. */
  #threads .comment-sessions .comment-actions::before { content: ""; position: absolute; inset: auto 0 100%; height: 22px; pointer-events: none; background: linear-gradient(transparent, var(--bitportal-surface)); }
  #threads .comment-sessions .comment-actions button { min-height: 44px; border-radius: 8px; }
  @media (max-width: 520px) { #threads .comment-sessions .comment-body > .ink { flex-basis: 100%; } }
  @media (max-width: 340px) { #threads .comment-sessions b { font-size: 14px; } }
  @media (max-height: 600px) { #threads .comment-sessions[open] { gap: 4px 8px; padding-top: 12px; } #threads .comment-sessions .comment-actions { padding: 6px 0 10px; } }
  /* A phone held sideways: Close beside the title, and all the height for the comment and the sessions. */
  @media (max-height: 479px) {
    #threads .comment-sessions[open] { padding-top: 0; padding-bottom: 12px; scroll-padding: 60px 0 12px; }
    #threads .comment-sessions h2, #threads .comment-sessions .comment-actions { position: sticky; inset: 0 auto auto; z-index: 1; min-height: 56px; background: var(--bitportal-surface); }
    #threads .comment-sessions h2 { order: -2; flex: 1 1 200px; padding: 0; align-content: center; }
    #threads .comment-sessions .comment-actions { order: -1; flex: 0 0 auto; padding: 6px 0; }
    #threads .comment-sessions .comment-actions::before { display: none; }
  }
  #threads.large { zoom: 1.35; }
  #threads.large .comment-sessions[open] { width: min(620px, 69vw); max-height: 67dvh; }
`;

/** Opens it for the comment `id`, or null where that one isn't waiting here, or was made somewhere else. */
export function chooseSession(id: string, o: ChooseOptions): Chooser | null {
  const here = commentsHere(), { agents } = o, me = agentsMe(goesAsGuest());
  here.desk.who();
  // One that went already is said to have gone, with nothing of it shown.
  const one = here.desk.find(id);
  if (one ? !one.proved || one.site !== o.site : !here.desk.sent(id)) return null;
  here.look();

  const host = document.createElement("div"), root = host.attachShadow({ mode: "open" }), inside = document.createElement("section"), sizes = new CSSStyleSheet();
  host.className = "choose-session";
  inside.id = "threads";
  inside.classList.toggle("large", !!o.large);
  // The site's rules take no style written into the page. These come after the two files.
  sizes.replaceSync(SIZES);
  root.adoptedStyleSheets = [sizes];
  const css = ["/agents.css", "/agents-menu.css"].map((href) => Object.assign(document.createElement("link"), { rel: "stylesheet", href }));
  root.append(...css, inside);

  let over = false;
  const allowed = (): boolean => asks().includes("messages") && !needsAllow();
  const choose = commentSessions(here, () => (me && allowed() ? destinations(agents, getSeen(me)) : []), ({ host: at, session }) => chatTarget(agents, at, session), {
    none: () => noneWords({ signedIn: !!me, allowed: allowed(), computers: agents.computers().map((v) => ({ answered: !!v.state, silent: !!v.silent || !!v.trouble })) }),
    left(sent) {
      if (over) return;
      over = true;
      quiet();
      // Once the event is through: the window is still being closed.
      queueMicrotask(() => { choose.dispose(); host.remove(); o.closed(sent); });
    },
  });
  const quiet = agents.onChange(() => choose.draw());
  inside.append(choose.element);
  document.body.append(host);
  const theme = o.look && getComputedStyle(o.look);
  // BitPortal's own, where no menu is given.
  for (const [name, own] of [["--accent", "62, 240, 160"], ["--ink", "238, 245, 251"], ["--glass", "10, 16, 24"], ["font-family", "system-ui, sans-serif"]] as const)
    host.style.setProperty(name, theme?.getPropertyValue(name).trim() || own);
  agents.looking();
  // Without its looks it would stand there bare, so it opens once they are in, or couldn't be had.
  void Promise.all(css.map((link) => new Promise((ready) => { link.onload = link.onerror = ready; }))).then(() => {
    if (over) return;
    choose.open(id);
    // How many points they drew is nothing to choose by. That only some of them go is.
    for (const line of choose.element.querySelectorAll(".comment-facts > small")) if (/^\d+ points$/.test(line.textContent ?? "")) line.remove();
    if (!choose.element.open) over = true, quiet(), choose.dispose(), host.remove(), o.closed(here.desk.sent(id));
  });
  return {
    close() {
      if (choose.element.open) choose.close();
      else if (!over) over = true, quiet(), choose.dispose(), host.remove(), o.closed(false);
    },
    sending: choose.sending,
  };
}
