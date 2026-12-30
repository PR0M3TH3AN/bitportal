/** The board (board-desk.ts) with BitPortal's own hand: who is signed in, their computers, BitRelay, this browser. */
import { queryRelays, verifyEvent } from "@nswp/core";
import { BITRELAY } from "./agent-backlog.js";
import { boardDesk, readKeptBoard, type BoardDesk } from "./board-desk.js";
import { BOARD_D, BOARD_KIND, SHELF_DS } from "./board.js";
import { relaySignIn } from "./relay-sign-in.js";
import { sealedBox } from "./sealed-box.js";
import { quietVault, signedOutHere, visitOnly } from "./session.js";
import type { Agents } from "./agents.js";

/** The browser's storage, or none: then what is added stays in this page, and the board says so. */
const storage = {
  getItem: (key: string): string | null => { try { return localStorage.getItem(key); } catch { return null; } },
  setItem: (key: string, value: string): void => localStorage.setItem(key, value),
  removeItem: (key: string): void => { try { localStorage.removeItem(key); } catch { /* nothing is kept */ } },
};
export function boardHere(agents: Agents, me: () => string | null, vault: typeof quietVault = quietVault): BoardDesk {
  const desk = boardDesk({
    me, vault, storage, signedOut: signedOutHere,
    // One for each account, and never gone by itself: what is in it may be all there is of a request.
    box: (account) => sealedBox({ key: `bitportal:agents-board:${account.slice(0, 16)}`, vault, mayKeep: (a) => !visitOnly(a), storage, keptMs: Infinity }, readKeptBoard, (k) => !k.entries.length && !k.draft && !k.project),
    computers: () => agents.computers().filter((v) => v.host.owner === me()).map((v) => v.host.pubkey),
    leave: (content) => agents.leaveEntry?.(content) ?? Promise.resolve(false),
    async ask(content) {
      const r = await agents.backlog?.(content);
      return r?.answered ? r.content : null;
    },
    async fetch(account, computers) {
      const signer = await vault(account);
      const got = await queryRelays([BITRELAY], { kinds: [BOARD_KIND], authors: computers, "#d": [BOARD_D, ...SHELF_DS], limit: 64 }, 6000, { auth: relaySignIn(signer ?? undefined) });
      return got.events.length || got.relays[BITRELAY] === "eose" ? got.events.filter((e) => verifyEvent(e)) : null;
    },
  });
  agents.onEntry?.((content) => void desk.heard(content));
  return desk;
}
