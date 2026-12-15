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
import { askFor, asks, quietVault, readSignedIn, signInHost } from "./session.js";

export interface HomeAgentsOptions {
  controls: Controls;
  /** Who is signed in, or null: a guest, or someone going about as one. */
  me(): string | null;
  /** The visitor's own relays, tried as well as the usual ones for a computer that names none. */
  relays(): string[];
  presenting(): boolean;
  /** Where the menu has no box to type in (a headset): ask for words the room's own way. */
  ask?(title: string, value: string): Promise<string | null>;
  /** Where this menu isn't drawn in a headset (the shell's, over a world): what it says there instead. */
  elsewhere?: string;
  /** Whether another menu shows Agents here just now (the room's, under the shell's at a desk): nothing then. */
  quiet?(): boolean;
}

export function homeAgents(o: HomeAgentsOptions): { agents: Agents; tab: AgentsTab; again(): void } {
  const allowed = () => asks().includes("messages");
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
    presenting: o.presenting,
    ...(o.ask ? { ask: o.ask } : {}),
    ...(o.elsewhere ? { elsewhere: o.elsewhere } : {}),
    ...(o.quiet ? { quiet: o.quiet } : {}),
    allow: async () => {
      const where = signInHost();
      if (o.presenting()) return `Sending private messages to your computers is one more thing ${where} asks you about, once, in a window that can't be seen from in here. Step out of the headset and press this again.`;
      // The signer's client, made if nothing on this page has asked who is signed in yet (the shell's): it is what asks.
      await readSignedIn();
      const answer = await askFor("messages");
      if (answer === "allowed") {
        agents.start();
        tab.refresh();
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
  const again = (): void => {
    agents.start();
    tab.refresh();
  };
  return { agents, tab, again };
}
