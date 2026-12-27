/**
 * Agents, given BitPortal's own hand (agents.ts, agents-controls.ts): the visitor's computers from this device
 * (agent-hosts.ts), their signer through the "messages" permission BitLogin asks about once (session.ts, `askFor`),
 * and their relays. Used by the shell's menu, over every world at a desk, and by the room and Cyberspace, in a
 * headset too.
 */
import { computerSync } from "./agent-sync.js";
import { runSync } from "./sync-run.js";
import { DEFAULT_RELAYS, MESSAGE_RELAYS_KIND, readMessageRelays } from "@nswp/core";
import { queryBacked as queryRelays } from "nswp-sdk/ui";
import { loadSettings } from "./settings.js";
import { openings } from "./opening-pace.js";
import { BITRELAY } from "./agents-inbox.js";
import type { Controls } from "nswp-sdk/ui";
import { addAgentHost, hostsOf, loadAgentHosts, storeAgentHosts, withLegacyRelays } from "./agent-hosts.js";
import { addAgentsControls, type AgentsTab, type PairOffer } from "./agents-controls.js";
import { follow, type Counts, type Follow } from "../agents/endings.js";
import { chatNotifications } from "./chat-notifications.js";
import { createAgents, type Agents } from "./agents.js";
import { askFor, asks, knownSignedIn, messagesHeld, messagesReady, needsAllow, onSignedInChange, quietVault, readSignedIn, signIn, signInHost, stillOpenWords } from "./session.js";

export interface HomeAgentsOptions {
  controls: Controls;
  /**
   * Who is signed in, or null: a guest, or someone going about as one. Agents seals with BitPortal's own client of
   * the sign-in address (`quietVault`), so this is who that client says: the same on every page (`agentsMe`).
   */
  me(): string | null;
  /** This page's own sign-in press, where it has one (the room's, which reads the room again once they are in). */
  signIn?(): Promise<unknown>;
  /** Room relay settings for key-only computers saved before the switch to BitRelay. */
  relays(): string[];
  presenting(): boolean;
  xrAgentsVisible?(): boolean;
  /** Where the menu has no box to type in (a headset): ask for words the room's own way. */
  ask?(title: string, value: string, draftLimit?: number): Promise<string | null>;
  /** Where this menu isn't drawn in a headset (the shell's, over a world): what it says there instead. */
  elsewhere?: string;
  /** Whether another menu shows Agents here just now (the room's, under the shell's at a desk): nothing then. */
  quiet?(): boolean;
  /** This page's own "Sign in" row on the tab, where no world's signer offers one (agents-controls.ts, `signInRow`). */
  signInRow?: { label(): string; press(): void };
  /** A computer asking to be added, and what to do once that is settled (the Agents page: agents-controls.ts). */
  captureView?(): { room: string; label: string; text: string };
  pairing?(): PairOffer | null;
  paired?(added: boolean): void;
  /** This page loads itself again under its menu, and has the chat back after: `tab.staying()` (the shell's). */
  comesBack?: boolean;
  /** Where the daily totals of how messages end go from this page (endings.ts). */
  counts?: Counts;
}

/**
 * Who Agents is for: whoever BitPortal's own client of the sign-in address last said was signed in (session.ts,
 * `knownSignedIn`), never a guest and never someone going about as one. One reading for the shell, the room,
 * Cyberspace and the Agents page, so they never disagree, and the one key Agents seals and signs with.
 */
export const agentsMe = (asGuest: boolean): string | null => (asGuest ? null : (knownSignedIn()?.pubkey ?? null));

export function homeAgents(o: HomeAgentsOptions): { agents: Agents; tab: AgentsTab; follow?: Follow; allowed(): boolean; again(): void } {
  // Let, and not held for less than BitPortal now asks (a sign-in address asking them to allow the grown set again).
  const allowed = () => asks().includes("messages") && !needsAllow();
  const agents = createAgents({
    me: o.me,
    vault: async (me) => (allowed() ? await quietVault(me) : null),
    hosts: () => {
      const me = o.me();
      return me ? hostsOf(loadAgentHosts(), me).map(h =>
        withLegacyRelays(h, () => [...o.relays(), ...DEFAULT_RELAYS])) : [];
    },
    relays: () => [BITRELAY],
    // It answers on its new relays: kept here, and with their account for their other devices.
    moved: (pubkey, relays) => {
      const list = loadAgentHosts(), h = hostsOf(list, o.me() ?? "").find((x) => x.pubkey === pubkey);
      const got = h && addAgentHost(list, { ...h, relays }, h.addedAt);
      if (!got || "why" in got || !storeAgentHosts(got.list)) return false;
      void restore.edit();
      return true;
    },
    inboxRelays: async (me) => {
      const { events } = await queryRelays([...new Set([BITRELAY, ...loadSettings().relays])], { kinds: [MESSAGE_RELAYS_KIND], authors: [me], limit: 4 }, 5000);
      return readMessageRelays(events, me);
    },
    paced: openings,
    lookAgain: () => restore.resume(),
    // Nothing is listened for while another page shows Agents: one page opens what comes, not two.
    ready: () => allowed() && !(o.quiet?.() ?? false),
  });
  const announce=chatNotifications(agents,()=>allowed() && !o.quiet?.() ? o.me() : null);
  agents.onChange(announce);
  const restore = computerSync({
    me: o.me,
    available: () => !document.hidden && !o.quiet?.(),
    hasComputers: () => hostsOf(loadAgentHosts(), o.me() ?? "").length > 0,
    sync: runSync,
    changed: () => tab.refresh(),
  });
  // A press by nobody signed in is no use of Agents.
  const { counts } = o;
  const follows = counts && follow(agents, { ...counts, used: () => { if (o.me()) counts.used(); } });
  if (follows) addEventListener("pagehide", () => follows.leave());
  const tab = addAgentsControls(o.controls, {
    agents,
    ...(follows ? { follow: follows } : {}),
    pubkey: o.me,
    allowed,
    checkingComputers: restore.checking,
    listTrouble: restore.trouble,
    async syncComputers() {
      const account = o.me();
      if (!account) return "Sign in first.";
      const result = await restore.edit();
      if (!result || result.why === "unreadable") return "Couldn’t reach or open your encrypted settings. Check your connection and try again.";
      if (result.why === "locked") return "Unlock BitLogin and try again.";
      if (result.why || o.me() !== account) return "Changes aren’t synced yet. Try again from this device.";
      if (!hostsOf(loadAgentHosts(), account).length) return "No paired computers found yet. Make sure you’re signed in with the account you used to pair.";
      return "Computer list synced. Your other devices check automatically at sign-in.";
    },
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
    xrAgentsVisible: o.xrAgentsVisible,
    ...(o.ask ? { ask: o.ask } : {}),
    ...(o.elsewhere ? { elsewhere: o.elsewhere } : {}),
    ...(o.quiet ? { quiet: o.quiet } : {}),
    ...(o.signInRow ? { signInRow: o.signInRow } : {}),
    ...(o.captureView ? { captureView: o.captureView } : {}),
    ...(o.pairing ? { pairing: o.pairing } : {}),
    ...(o.paired ? { paired: o.paired } : {}),
    ...(o.comesBack ? { comesBack: true } : {}),
    // Computers kept here for a key other than whoever is signed in: the tab says which key to sign in as.
    others: () => {
      const me = o.me();
      return [...new Set(loadAgentHosts().map((h) => h.owner))].filter((k) => k !== me).slice(0, 2);
    },
    allow: async () => {
      const where = signInHost();
      // No window is opened from in here, and mostly none is needed.
      if (o.presenting() && await messagesHeld({ pressed: true })) return took(), "Your computers can be reached now.";
      if (o.presenting()) return `Step out of the headset and press this again. ${where} has to ask you once about sending private messages to your computers, in a window you can't see in here.`;
      // The signer's client, made if nothing on this page has asked who is signed in yet (the shell's): it is what asks.
      await readSignedIn();
      const answer = await askFor("messages");
      if (answer === "allowed") {
        took();
        return "Allowed. Your paired computers will appear here automatically.";
      }
      const open = answer === "open" ? stillOpenWords() : "";
      if (open) return open;
      return answer === "blocked" ? `The window of ${where} is ready now. Press again to open it.` : "Nothing was changed: BitPortal can't send private messages to your computers.";
    },
  });
  /** They may send private messages to their computers from now on. */
  function took(): void {
    agents.start();
    tab.refresh();
    // Their computers, asked at once: a relay that turned them away before is tried afresh, now they can sign in.
    void agents.list();
    // A round at once, however short ago the last was: what a relay refused for want of a sign-in goes now.
    void restore.edit();
  }
  /** Somebody with a computer of theirs paired needs no press for it, where BitLogin asks for none (session.ts). */
  const hold = async (): Promise<void> => {
    const me = o.me();
    if (!me || o.quiet?.() || messagesReady() || !hostsOf(loadAgentHosts(), me).length) return;
    if (await messagesHeld()) took();
  };
  // Their computers changed on another page of this site (the room, the shell): read again.
  addEventListener("storage", (e: StorageEvent) => {
    if (e.key === null || e.key === "bitportal:agent-hosts" || e.key === "bitportal:asks") {
      agents.start();
      tab.refresh();
      void hold();
    }
  });
  // Who is signed in changed, on this page or another, or in BitLogin's window: read again at once (session.ts).
  onSignedInChange(() => {
    agents.start();
    tab.refresh();
    restore.accountChanged();
    void hold();
  });
  // The sign-in address asked now who is signed in, on every page that shows Agents (the shell's, over any world,
  // made none before): its answer is written down and told (above), and so is every later sign-in or sign-out, made
  // anywhere, since BitLogin's frames tell one another. Asked, too, whether it holds them for all BitPortal asks:
  // a sign-in address that wants them to allow it again says so on the tab, not later, at a relay.
  void readSignedIn().then(() => {
    agents.start();
    tab.refresh();
    restore.accountChanged();
    void hold();
  });
  const resume = () => { restore.resume(); void hold(); };
  window.addEventListener("online", resume);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) resume(); });
  const again = (): void => {
    agents.start();
    tab.refresh();
  };
  // Local storage events only reach other tabs. Sign-in sync can bring the first
  // computer into this very panel after it has already started looking for one.
  addEventListener("bitportal:synced", e => {
    const took = (e as CustomEvent<{ took?: string[] }>).detail?.took;
    if (Array.isArray(took) && took.includes("agent-hosts")) {
      again();
      void hold();
      if (allowed() && !document.hidden && o.pairing) void agents.list();
    }
  });
  return { agents, tab, ...(follows ? { follow: follows } : {}), allowed, again: () => { again(); resume(); } };
}
