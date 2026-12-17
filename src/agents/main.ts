/**
 * Agents, a page of its own (NSWP docs/backlog/all-my-agents-in-bitportal.md, #1766; the owner, 2026-12-16: "Yes, add
 * the Agents button to BitBrowser"): every Claude Code and Codex session on the visitor's computers, the same tab the
 * shell's menu shows over a world (agents-home.ts), alone, in a window as small as 480×760.
 *
 * A page of its own so the visitor's own client can open it over anything, never a world: BitBrowser opens it as its
 * trusted panel. The signer is BitLogin's quiet one and the list of computers is this site's, as in the room and the
 * shell. Nothing here is told to any world, and no world frames it (the site's own rules: `frame-ancestors 'none'`).
 */
import { createControls } from "nswp-sdk/ui";
import { mountMenu, portHere } from "nswp-sdk/menu";
import { agentsMe, homeAgents } from "../shared/agents-home.js";
import { goesAsGuest } from "../shared/look.js";
import { knownGuest, onSignedInChange, readSignedIn, signIn, signInHost } from "../shared/session.js";
import { loadSettings } from "../shared/settings.js";

const SECTION = "agents";

interface AgentsPageHooks {
  state: { ready: boolean };
  controls?: unknown;
  hud?: unknown;
}
const hooks: AgentsPageHooks = { state: { ready: false } };
(window as unknown as { __bitportalTest?: AgentsPageHooks }).__bitportalTest = hooks;

const me = (): string | null => agentsMe(goesAsGuest());
// The window's title says whether they are signed in (BitBrowser's ask, 2026-12-16: its Agents tab logs the title, so a
// headset's log shows whether the tab opened signed in under the browser's storage partitioning). Kept up to date.
const titled = (): void => {
  document.title = me() ? "Agents" : "Agents · Sign in";
};
titled();
onSignedInChange(titled);
const controls = createControls({ title: "Agents", address: location.host });
hooks.controls = controls;

// "Sign in", where the tab says to: BitLogin's window, as You's row opens it in every world. Signed in, the page is
// read again: who they are decides which computers are theirs.
const signInHere = async (): Promise<boolean> => {
  const ok = await signIn();
  if (ok) location.reload();
  else controls.say("You weren't signed in. Press Sign in to try again.", `Nothing was changed. Signing in is at ${signInHost()}, in its own window.`);
  return ok;
};
homeAgents({
  controls,
  me,
  signIn: signInHere,
  // The tab's own "Sign in" row: BitPortal's own client of the sign-in address, the one Agents signs with.
  signInRow: { label: () => (knownGuest() ? `Secure this account, at ${signInHost()}` : `Sign in, at ${signInHost()}`), press: () => void signInHere() },
  relays: () => loadSettings().relays,
  presenting: () => false,
});

const hud = mountMenu(portHere(controls));
hud.element.classList.add("agents-page-menu");
hooks.hud = hud;
// The whole window is Agents: the menu up on its tab from the start, and again whenever it is put away, so the window
// is never empty.
// Never over a session's conversation, though: opening one puts the menu away for the kit's letters pane, which holds
// its record and the box to write in (runner job, 2026-12-16: the menu came back over it, and its record was hidden).
const up = (): void => {
  if (!hud.open && !controls.letters.view().ready) hud.setOpen(true, SECTION);
};
up();
addEventListener("keyup", () => setTimeout(up, 0));
addEventListener("pointerup", () => setTimeout(up, 0));
// Who is signed in, asked of the sign-in address now: a sign-in elsewhere on this site is seen without a press.
void readSignedIn().finally(() => (hooks.state.ready = true));
