import { readMessageRelays, verifyEvent, type NostrEvent } from "@nswp/core";
import type { AgentsSocket } from "./agents.js";

export const BITRELAY = "wss://relay.bitblocks.network";

/** Check both signed inbox lists before spending a one-use pairing code. This
 * query is restricted to BitRelay. It cannot publish a list or sign as either key. */
export function checkInboxes(owner: string, runner: string,
  connect: (url: string) => AgentsSocket = url => new WebSocket(url) as unknown as AgentsSocket): Promise<string> {
  const failure = "Couldn’t check the BitRelay inboxes. Check your connection and try Add again.";
  return new Promise(resolve => {
    let socket: AgentsSocket;
    try { socket = connect(BITRELAY); } catch { return resolve(failure); }
    const records: NostrEvent[] = [];
    const id = "agents-inboxes";
    const timer = setTimeout(() => finish(failure), 8000);
    function finish(message: string) {
      clearTimeout(timer);
      socket.onclose = socket.onerror = socket.onmessage = socket.onopen = null;
      socket.close();
      resolve(message);
    }
    socket.onclose = socket.onerror = () => finish(failure);
    socket.onopen = () => {
      try { socket.send(JSON.stringify(["REQ", id, { kinds: [10050], authors: [owner, runner], limit: 2 }])); }
      catch { finish(failure); }
    };
    socket.onmessage = event => {
      let msg;
      try { msg = JSON.parse(String(event.data)); } catch { return; }
      if (!Array.isArray(msg) || msg[1] !== id) return;
      if (msg[0] === "CLOSED") return finish(failure);
      if (msg[0] === "EVENT") {
        const e = msg[2];
        if (records.length >= 2 || e?.kind !== 10050 || (e.pubkey !== owner && e.pubkey !== runner) || !verifyEvent(e)) return finish(failure);
        records.push(e);
      }
      if (msg[0] !== "EOSE") return;
      const open = (key: string) => readMessageRelays(records, key).some(r => r.replace(/\/$/, "") === BITRELAY);
      if (!open(owner)) return finish("Choose Check your BitRelay inbox. Open it with this account, then press Add again.");
      if (!open(runner)) return finish("The computer’s BitRelay inbox is closed. Restart BitAgents on that computer.");
      finish("");
    };
  });
}
