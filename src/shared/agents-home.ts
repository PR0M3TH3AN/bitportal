/**
 * Agents, given BitPortal's own hand (agents.ts, agents-controls.ts): the visitor's computers from this device
 * (agent-hosts.ts), their signer through the "messages" permission BitLogin asks about once (session.ts, `askFor`),
 * and their relays. Used by the shell's menu, over every world at a desk, and by the room and Cyberspace, in a
 * headset too.
 */
import { DEFAULT_RELAYS } from "@nswp/core";
import type { Controls } from "nswp-sdk/ui";
import { hostsOf, loadAgentHosts } from "./agent-hosts.js";
import { addAgentsControls, type AgentsTab } from "./agents-controls.js";
import { createAgents, type Agents } from "./agents.js";
import { askFor, asks, needsAllow, quietVault, readSignedIn, signIn, signInHost } from "./session.js";

export interface HomeAgentsOptions {
  controls: Controls;
  /** Who is signed in, or null: a guest, or someone going about as one. */
  me(): string | null;
  /** This page's own sign-in press, where it has one (the room's, which reads the room again once they are in). */
  signIn?(): Promise<unknown>;
  /** The visitor's own relays, tried as well as the usual ones for a computer that names none. */
  relays(): string[];
  presenting(): boolean;
  /** Where the menu has no box to type in (a headset): ask for words the room's own way. */
  ask?(title: string, value: string): Promise<string | null>;
  /** Where this menu isn't drawn in a headset (the shell's, over a world): what it says there instead. */
  elsewhere?: string;
  /** Whether another menu shows Agents here just now (the room's, under the shell's at a desk): nothing then. */
  quiet?(): boolean;
  /** This page's own "Sign in" row on the tab, where no world's signer offers one (agents-controls.ts, `signInRow`). */
  signInRow?: { label(): string; press(): void };
}

export function homeAgents(o: HomeAgentsOptions): { agents: Agents; tab: AgentsTab; again(): void } {
  // Let, and not held for less than BitPortal now asks (a sign-in address asking them to allow the grown set again).
  const allowed = () => asks().includes("messages") && !needsAllow();
  const agents = createAgents({
    me: o.me,
    vault: async (me) => (allowed() ? await quietVault(me) : null),
    hosts: () => {
      const me = o.me();
      return me ? hostsOf(loadAgentHosts(), me) : [];
    },
    relays: () => [...new Set([...o.relays(), ...DEFAULT_RELAYS])],
    // Nothing is listened for while another page shows Agents: one page opens what comes, not two.
    ready: () => allowed() && !(o.quiet?.() ?? false),
  });
  const tab = addAgentsControls(o.controls, {
    agents,
    pubkey: o.me,
    allowed,
    again: needsAllow,
    allowAgain: async () => {
      const ok = o.signIn ? (await o.signIn(), !needsAllow()) : await signIn();
      if (ok) {
        agents.start();
        tab.refresh();
        void agents.list();
      }
      return ok;
    },
    presenting: o.presenting,
    ...(o.ask ? { ask: o.ask } : {}),
    ...(o.elsewhere ? { elsewhere: o.elsewhere } : {}),
    ...(o.quiet ? { quiet: o.quiet } : {}),
    ...(o.signInRow ? { signInRow: o.signInRow } : {}),
    allow: async () => {
      const where = signInHost();
      if (o.presenting()) return `Sending private messages to your computers is one more thing ${where} asks you about, once, in a window that can't be seen from in here. Step out of the headset and press this again.`;
      // The signer's client, made if nothing on this page has asked who is signed in yet (the shell's): it is what asks.
      await readSignedIn();
      const answer = await askFor("messages");
      if (answer === "allowed") {
        agents.start();
        tab.refresh();
        // Their computers, asked at once: a relay that turned them away before is tried afresh, now they can sign in.
        void agents.list();
        return "Allowed. Add a computer: paste the npub its host prints when it starts.";
      }
      return answer === "blocked" ? `The window of ${where} is ready now. Press again to open it.` : "Nothing was changed: BitPortal can't send private messages to your computers.";
    },
  });
  // Their computers changed on another page of this site (the room, the shell): read again.
  addEventListener("storage", (e: StorageEvent) => {
    if (e.key === null || e.key === "bitportal:agent-hosts" || e.key === "bitportal:signed-in" || e.key === "bitportal:asks") {
      agents.start();
      tab.refresh();
    }
  });
  // Where they have computers here, the sign-in address is asked now who is signed in, and whether it holds them
  // for all BitPortal asks: so a sign-in address that wants them to allow it again says so on the tab, not later,
  // at a relay that turns them away.
  if (loadAgentHosts().length)
    void readSignedIn().then(() => {
      agents.start();
      tab.refresh();
    });
  const again = (): void => {
    agents.start();
    tab.refresh();
  };
  return { agents, tab, again };
}
