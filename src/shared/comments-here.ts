/** This page's comments waiting for an agent (comments-desk.ts), with BitPortal's own hand: who is signed in, their relays, this browser. */
import { MESSAGE_RELAYS_KIND, readMessageRelays, verifyEvent } from "@nswp/core";
import { publishBacked, queryBacked } from "nswp-sdk/ui";
import { BITRELAY } from "./agents-inbox.js";
import { commentsDesk, COMMENTS_RECORD, readKept, type CommentsDesk } from "./comments-desk.js";
import { commentsInbox, troubleWords } from "./comments-inbox.js";
import { goesAsGuest } from "./look.js";
import { openings } from "./opening-pace.js";
import { sealedBox } from "./sealed-box.js";
import { asks, knownSignedIn, needsAllow, onSignedInChange, quietVault, signedOutHere, visitOnly } from "./session.js";
import { loadSettings } from "./settings.js";

const KEY = "bitportal:agents-comments", KIND = 30078;
/** The browser's storage, or none: then a comment is kept in this page alone. */
const storage = {
  getItem: (key: string): string | null => { try { return localStorage.getItem(key); } catch { return null; } },
  setItem: (key: string, value: string): void => localStorage.setItem(key, value),
  removeItem: (key: string): void => { try { localStorage.removeItem(key); } catch { /* nothing is kept */ } },
};
export interface CommentsHere {
  desk: CommentsDesk;
  /** They are looking at Agents: the inbox is listened to for a minute and a half more, and what other devices did is read. */
  look(): void;
  /** One line where comments made in worlds can't be fetched, "" where they can. */
  trouble(): string;
  onTrouble(fn: () => void): void;
}

let made: CommentsHere | undefined;
export function commentsHere(): CommentsHere {
  if (made) return made;
  const me = (): string | null => (goesAsGuest() ? null : knownSignedIn()?.pubkey ?? null);
  const theirs = (): string[] => [...new Set([BITRELAY, ...loadSettings().relays])];
  const desk = commentsDesk({
    me,
    signedOut: signedOutHere,
    vault: quietVault,
    box: sealedBox({ key: KEY, vault: quietVault, mayKeep: (account) => !visitOnly(account), storage }, (raw) => readKept(raw, Date.now()),
      (kept) => !kept.waiting.length && !kept.done.length && !kept.wraps.length),
    record: {
      async fetch(account) {
        const relays = theirs();
        const res = await queryBacked(relays, { kinds: [KIND], authors: [account], "#d": [COMMENTS_RECORD], limit: 4 }, 4000);
        const notes = res.events.filter((e) => e.kind === KIND && e.pubkey === account && e.tags.some((t) => t[0] === "d" && t[1] === COMMENTS_RECORD) && verifyEvent(e));
        // One dead relay of theirs doesn't hold up a send. Nobody at all answering does: then nothing is known.
        if (!notes.length && !relays.some((url) => res.relays[url] === "eose")) throw new Error("no relay answered");
        return notes.sort((a, b) => b.created_at - a.created_at || (a.id < b.id ? -1 : 1))[0] ?? null;
      },
      put: async (note) => Object.values((await publishBacked(theirs(), note)).relays).some((said) => said === "ok"),
    },
  });
  const allowed = (): boolean => asks().includes("messages") && !needsAllow();
  const troubled = new Set<() => void>();
  const inbox = commentsInbox({
    me,
    vault: async (account) => (allowed() ? quietVault(account) : null),
    async relays(account) {
      const relays = theirs(), res = await queryBacked(relays, { kinds: [MESSAGE_RELAYS_KIND], authors: [account], limit: 4 }, 5000);
      if (!res.events.length && !relays.some((url) => res.relays[url] === "eose")) throw new Error("no relay answered");
      return readMessageRelays(res.events.filter((e) => verifyEvent(e)), account);
    },
    changed: () => { for (const fn of troubled) fn(); },
    came: desk.found,
    known: desk.known,
    paced: openings,
  });
  addEventListener("storage", (e: StorageEvent) => { if (e.key === null || e.key === KEY) desk.again(); });
  onSignedInChange(() => {
    desk.who();
    if (!me()) inbox.stop();
  });
  return made = {
    desk,
    trouble: () => troubleWords(inbox.trouble()),
    onTrouble: (fn) => void troubled.add(fn),
    look() {
      desk.look();
      // First what this device has read already, so that none of it is opened again.
      void desk.loaded().then(() => { if (me() && allowed()) inbox.look(); });
    },
  };
}
