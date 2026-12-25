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
import { CHOOSE, noneWords } from "../shared/comment-choice-words.js";
import { commentsHere } from "../shared/comments-here.js";
import { goesAsGuest } from "../shared/look.js";
import { asks, knownSignedIn, needsAllow, onSignedInChange } from "../shared/session.js";

export interface ChooseOptions {
  agents: Agents;
  /** The world's address as the browser gives it. A comment that says another isn't shown. */
  site: string;
  /** The kit menu's own element, on which it sets the colours that follow the world. The window takes them from there. */
  look?: Element;
  /** A headset's own browser, outside VR: everything larger. */
  large?: boolean;
  /** What their press on "Sign in" does, or null where they can't be asked from here. It puts this window away itself. */
  signIn?(): (() => void) | null;
  /** It has closed, by them, by `close()` or after sending. */
  closed(sent: boolean): void;
}
export interface Chooser {
  close(): void;
  /** On its way: a page that wants to load itself again waits. */
  sending(): boolean;
}

/**
 * The layout is BitAgents' own (public/agents.css): all of it scrolls as one, the sessions right under the comment, Close in
 * sight. Here only what is the window's over a world: its sizes, for a page that isn't drawn smaller.
 */
const SIZES = `
  :host { all: initial; }
  #threads { display: contents; zoom: 1; }
  #threads .comment-sessions .comment-actions button { min-height: 44px; }
  @media (max-width: 340px) { #threads .comment-sessions b { font-size: 14px; } }
  #threads.large { zoom: 1.35; }
  #threads.large .comment-sessions[open] { width: min(620px, 69vw); max-height: 67dvh; }
`;

/** Opens it for the comment `id`, or null where that one isn't waiting here, or was made somewhere else. */
export function chooseSession(id: string, o: ChooseOptions): Chooser | null {
  const here = commentsHere(), { agents } = o, me = (): string | null => agentsMe(goesAsGuest());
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
  const left = (): void => {
    if (over) return;
    over = true;
    quiet();
    // Closed while it is on its way is no "no" of theirs: they sent it.
    const sent = here.desk.sent(id) || !!here.desk.going(id)?.busy;
    // Once the event is through: the window is still being closed.
    queueMicrotask(() => { choose.dispose(); host.remove(); o.closed(sent); });
  };
  const allowed = (): boolean => asks().includes("messages") && !needsAllow();
  const choose = commentSessions(here, () => { const who = me(); return who && allowed() ? destinations(agents, getSeen(who)) : []; }, ({ host: at, session }) => chatTarget(agents, at, session), {
    none: () => noneWords({ signedIn: !!me(), asGuest: goesAsGuest() && !!knownSignedIn(), allowed: allowed(), computers: agents.computers().map((v) => ({ answered: !!v.state, silent: !!v.silent || !!v.trouble })) }),
    step: () => {
      // Someone signed in who goes as a guest has nothing to sign in to.
      const press = me() || knownSignedIn() ? null : o.signIn?.();
      return press ? { label: CHOOSE.signIn, press } : null;
    },
    left,
  });
  const deaf = agents.onChange(() => choose.draw());
  // Signed in or out while it stands there, in a window of the sign-in address's own or in another tab.
  const unsigned = onSignedInChange(() => { here.desk.who(); here.look(); choose.draw(); });
  // The browser says "close" only with its next frame, and on a busy machine that is most of a second later. The place has
  // the keys back by then, and a comment sent from it meanwhile must find no window that is gone already.
  const shut = new MutationObserver(() => { if (!choose.element.open) left(); });
  shut.observe(choose.element, { attributes: true, attributeFilter: ["open"] });
  const quiet = (): void => { deaf(); unsigned(); shut.disconnect(); };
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

/** The sign-in address has said yes: who it is follows a moment later. Until this page knows, or `ms` at most. */
export function signedInSoon(ms = 4000): Promise<void> {
  return new Promise((done) => {
    const end = (): void => { clearTimeout(late); quiet(); done(); };
    const late = setTimeout(end, ms), quiet = onSignedInChange(() => { if (knownSignedIn()) end(); });
    if (knownSignedIn()) end();
  });
}
