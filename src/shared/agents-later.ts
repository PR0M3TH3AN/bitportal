/**
 * BitAgents in a menu that starts without it. All of it (agents-home.ts) is about 100 KB, and nobody needs it for the
 * first step into a place. So a page starts with the tab alone, and fetches the rest:
 *
 * - at once for somebody with a computer of theirs paired here, so that "needs you" and new answers show as soon as ever,
 *   and where a chat stood open as this page loaded itself again;
 * - at once when the tab is opened (`want`), which then fills by itself: no second press;
 * - for everybody else once the place stands and the browser has a moment (`quietly`).
 *
 * Where it doesn't come, the tab says so, with a press to try again. It is also tried again whenever the tab is opened,
 * and when the network is back.
 */
import type { Hud } from "nswp-sdk/ui";
import { MENU_AGAIN } from "../agents/open-again.js";
import { hostsOf, loadAgentHosts } from "./agent-hosts.js";
import type { AgentsTab } from "./agents-controls.js";
import type { homeAgents, HomeAgentsOptions } from "./agents-home.js";
import type { Agents } from "./agents.js";
import { askAgain } from "./ask-again.js";
import { onSignedInChange, readSignedIn } from "./session.js";

type Home = ReturnType<typeof homeAgents>;
export interface LaterAgents {
  /** Undefined until it has come. */
  readonly agents: Agents | undefined;
  /** Fetch it now, if it isn't here. Null where it didn't come. */
  want(): Promise<Home | null>;
  /** The place stands: fetch it when the browser has a moment. May be called again and again. */
  quietly(): void;
  /** Told once it is here, after the tab has it. */
  ready(fn: (home: Home) => void): void;
  /** The tab is in sight. Called each second while it is. */
  looking(): void;
  again(): void;
  tab: AgentsTab;
}

const ID = "agents", COMING = `${ID}-coming`, COME = `${ID}-come`;
/** Whether this page kept a chat just before it loaded itself again (open-again.ts). */
const keptChat = (): boolean => {
  try { return !!(JSON.parse(sessionStorage.getItem(MENU_AGAIN) ?? "null") as { again?: unknown } | null)?.again; } catch { return false; }
};

const agentsFile = askAgain(() => import("./agentsHome.js"), import.meta.url);

export function laterAgents(o: HomeAgentsOptions, load: () => Promise<{ homeAgents: typeof homeAgents }> = agentsFile): LaterAgents {
  const { controls } = o;
  let home: Home | undefined, menu: Hud | undefined;
  let going: Promise<Home | null> | undefined;
  let failed = false, planned = false;
  const told: ((home: Home) => void)[] = [];
  const quiet = (): boolean => o.quiet?.() ?? false;
  const elsewhere = (): string => (o.presenting() && o.elsewhere) || "";

  // The tab, in its place among the others from the start.
  controls.addSection({ id: ID, label: "BitAgents", icon: "chat" });
  const draw = (): void => controls.add(
    { id: COMING, section: ID, kind: "line", icon: "chat", hidden: quiet, act: () => {},
      label: () => elsewhere() || (failed ? "BitAgents couldn’t be loaded. Check your connection, then try again." : "Opening BitAgents…") },
    { id: COME, section: ID, icon: "turn", tone: "primary", label: "Try again", hidden: () => quiet() || !failed || !!elsewhere(), act: () => void want() },
  );
  draw();

  const want = (): Promise<Home | null> => {
    if (home) return Promise.resolve(home);
    if (going) return going;
    failed = false;
    draw();
    return going = load().then((file) => {
      const made = file.homeAgents(o);
      if (menu) made.tab.mount(menu);
      home = made;
      // After its own rows are there: a tab with none, if only for a moment, sends whoever looks at it to another.
      controls.remove(COMING);
      controls.remove(COME);
      for (const fn of told.splice(0)) fn(made);
      return made;
    }).catch((e: unknown) => {
      if (home) throw e;
      console.warn("BitAgents didn't load", e);
      going = undefined;
      failed = true;
      draw();
      return null;
    });
  };
  /** Somebody with a computer here waits for nothing. */
  const soon = (): void => {
    const me = o.me();
    if (!home && me && hostsOf(loadAgentHosts(), me).length) void want();
  };

  // This page's client of the sign-in address is asked who is signed in at once, as ever: its answer is written down
  // and told to every page (session.ts), and the shell makes no other.
  void readSignedIn();
  onSignedInChange(soon);
  addEventListener("bitportal:synced", soon);
  addEventListener("online", () => { if (failed) void want(); });
  if (o.comesBack && keptChat()) void want();
  else soon();

  return {
    get agents() { return home?.agents; },
    want,
    quietly() {
      if (planned || home) return;
      planned = true;
      const now = (): void => void want();
      if (typeof requestIdleCallback === "function") requestIdleCallback(now, { timeout: 5000 });
      else setTimeout(now, 1000);
    },
    ready: (fn) => void (home ? fn(home) : told.push(fn)),
    looking() {
      if (home) home.agents.looking();
      else if (!failed) void want();
    },
    again: () => (home ? home.again() : soon()),
    tab: {
      refresh: () => home?.tab.refresh(),
      mount(m) {
        menu = m;
        home?.tab.mount(m);
      },
      staying: () => home?.tab.staying(),
    },
  };
}
