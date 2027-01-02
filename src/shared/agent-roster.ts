import { relaySignIn, type RelaySigner } from "./relay-sign-in.js";
import { publishEvent, verifyEvent, type EventTemplate, type NostrEvent } from "@nswp/core";
import { BITRELAY } from "./agent-backlog.js";
import type { AgentsSocket } from "./agents.js";

export type RosterReview = { op: "roster"; owner: string; event: EventTemplate };
const address = "bitblocks.backlog.roster";

// Read just this owner's public replaceable roster. No item queries, AUTH or publications.
export function readRoster(owner: string,
  connect: (url: string) => AgentsSocket = url => new WebSocket(url) as unknown as AgentsSocket,
): Promise<NostrEvent | null> {
  return new Promise((resolve, reject) => {
    const socket = connect(BITRELAY);
    const id = "agents-roster";
    let found: NostrEvent | null = null;
    const timeout = setTimeout(fail, 8000);
    function close() {
      clearTimeout(timeout);
      socket.onclose = socket.onerror = socket.onmessage = socket.onopen = null;
      socket.close();
    }
    function fail() {
      close();
      reject(Error("Could not confirm the current roster on BitRelay. Refresh before trying again."));
    }
    socket.onclose = socket.onerror = fail;
    socket.onopen = () => {
      try { socket.send(JSON.stringify(["REQ", id, { kinds: [30441], authors: [owner], "#d": [address], limit: 1 }])); }
      catch { fail(); }
    };
    socket.onmessage = ({data}) => {
      if (typeof data !== "string" || data.length > 65536) return fail();
      let msg;
      try { msg = JSON.parse(data); } catch { return fail(); }
      if (!Array.isArray(msg) || msg[1] !== id) return;
      if (msg[0] === "EOSE") {
        close();
        resolve(found);
        return;
      }
      const e = msg[2];
      if (msg[0] !== "EVENT" || found || !verifyEvent(e) || e.pubkey !== owner || e.kind !== 30441 ||
          e.tags.find(t => t[0] === "d")?.[1] !== address || e.content !== "") return fail();
      found = e;
    };
  });
}

export async function saveRoster(request: RosterReview, previous: NostrEvent | null,
  review: (r: RosterReview) => Promise<unknown>, send: (e: NostrEvent) => Promise<boolean>,
  active: () => boolean, read = readRoster) {
  const check = () => { if (!active()) throw Error("The account or selection changed. Refresh to check the roster."); };
  check();
  const expected = JSON.stringify(request.event.tags);
  const owner = request.owner;
  const result = await review(request) as {events?: unknown} | null;
  check();
  const events = result?.events;
  const signed = Array.isArray(events) && events.length === 1 ? events[0] : null;
  if (!verifyEvent(signed) || signed.pubkey !== owner || signed.kind !== 30441 || signed.content !== "" ||
      Math.abs(signed.created_at - Date.now()/1000) > 600 || JSON.stringify(signed.tags) !== expected)
    throw Error("BitLogin did not confirm this roster. Nothing was sent.");
  const current = await read(owner);
  check();
  if (current?.id !== previous?.id || (current && signed.created_at <= current.created_at))
    throw Error("The roster changed or the signature is too old. Review the current roster again.");
  const accepted = await send(signed);
  check();
  const saved = await read(owner);
  check();
  if (!accepted || saved?.id !== signed.id)
    throw Error("Could not confirm the saved roster. Check BitRelay before retrying.");
}

// The reviewed roster and the relay challenge are separate signatures. BitRelay
// applies the owner's storage allowance only on a connection signed in as them.
export async function publishRoster(event: NostrEvent, signer: RelaySigner & {pubkey:string}, active: () => boolean) {
  if (!active() || signer.pubkey !== event.pubkey || event.kind !== 30441 || !verifyEvent(event) ||
      event.content !== "" || event.tags.find(t => t[0] === "d")?.[1] !== address ||
      event.tags.some(t => (t[0] === "relay" || t[0] === "decider") && t[1] !== BITRELAY))
    throw Error("Review the roster with the current account.");
  const signIn = relaySignIn(signer, [BITRELAY]);
  const result = await publishEvent([BITRELAY], event, 8000, {
    auth: async (url, challenge) => {
      if (!active() || !challenge || challenge.length > 256) return null;
      const proof = await signIn(url, challenge);
      return active() && proof?.pubkey === event.pubkey ? proof : null;
    },
  });
  const status = result.relays[BITRELAY] ?? "";
  if (status.startsWith("rejected: auth-required:")) throw Error("BitRelay could not confirm your sign-in. Check relay sign-in in BitLogin.");
  if (status.startsWith("rejected: restricted: storage-full")) throw Error("Your BitRelay storage is full. The roster was not saved.");
  if (status.startsWith("rejected: rate-limited: daily-write-limit")) throw Error("BitRelay’s daily write limit was reached. Try again after midnight UTC.");
  return status === "ok";
}
