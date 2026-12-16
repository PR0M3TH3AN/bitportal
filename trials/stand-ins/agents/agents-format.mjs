// The hosts' messages (docs/plans/agents-hosts.md, section 2): NIP-17 gift wraps holding an unsigned rumor of kind
// 24140, between an owner's key and a host's key. The seal carries the sender's signature; the rumor carries the verb,
// a one-time number, and its own time, which is the only one that counts (NIP-59 backdates the wrap's and seal's).
import { randomBytes } from "node:crypto";
import { getEventHash } from "nostr-tools/pure";
import { createRumor, unwrapEvent } from "nostr-tools/nip59";
import { nowS, wrapFor } from "./thread.mjs";

export const KIND = 24140;
/** From an owner: what a host does. */
export const COMMANDS = new Set(["list", "send", "wake", "open", "start", "app", "stop", "attach", "detach", "answer"]);
/** The verbs built (phase 1, and `open` brought forward for the panel); the rest are answered "not yet". */
export const BUILT = new Set(["list", "send", "wake", "open", "start", "app"]);
/** From a host: what it says back. */
export const REPLIES = new Set(["state", "result", "messages"]);
/** A command's time may be this far from the host's clock, either way. */
export const WINDOW_S = 120;
/** How long a host remembers each command it took (rumor id and one-time number). */
export const REMEMBER_S = 600;
/** A wrap's most: under what public relays take. */
export const MOST_BYTES = 48 * 1024;

const tag = (r, name) => r.tags?.find((t) => t[0] === name)?.[1];
export const verbOf = (r) => tag(r, "verb");
export const nonceOf = (r) => tag(r, "nonce");
export const answering = (r) => tag(r, "e");

/** A sealed message of this kind from `sk` to `to` (hex): the rumor, and its wrap. */
export function message(sk, to, verb, content = {}, { answers } = {}) {
  const rumor = createRumor(
    {
      kind: KIND,
      content: JSON.stringify(content),
      tags: [["p", to], ["v", "1"], ["verb", verb], ["nonce", randomBytes(16).toString("hex")], ...(answers ? [["e", answers]] : [])],
    },
    sk,
  );
  return { rumor, wrap: wrapFor(rumor, sk, to) };
}

/**
 * A wrap opened as one of these messages, to `me`: `{ rumor, content }`, else `{ drop }`. It checks the seal's
 * signature and that the rumor's author signed the seal (unwrapEvent), the rumor's own hash, its kind, that it is
 * addressed to `me`, and that its content is a JSON object. Who sent it, and when, are the caller's to judge.
 */
export function openMessage(wrap, { sk, me }) {
  if (wrap?.kind !== 1059) return { drop: "not a wrap" };
  let rumor;
  try {
    rumor = unwrapEvent(wrap, sk);
  } catch {
    return { drop: "unopened" };
  }
  if (rumor.kind !== KIND) return { drop: "another kind" };
  if (getEventHash(rumor) !== rumor.id) return { drop: "forged" };
  if (!rumor.tags?.some((t) => t[0] === "p" && t[1] === me)) return { drop: "not ours" };
  let content;
  try {
    content = JSON.parse(rumor.content);
  } catch {
    return { drop: "not JSON" };
  }
  if (!content || typeof content !== "object" || Array.isArray(content)) return { drop: "not an object" };
  return { rumor, content };
}

/** Whether a command's own time is now, by the host's clock. */
export const fresh = (rumor, now = nowS()) => Number.isFinite(rumor.created_at) && Math.abs(now - rumor.created_at) <= WINDOW_S;

/** The words a wake puts in a session: the waker's fixed line, with no count (the host doesn't read mailboxes). */
export const WAKE_PROMPT = "New messages on the Sessions thread: call read_messages and act on them.";
