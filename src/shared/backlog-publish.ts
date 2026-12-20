/**
 * Publishing events the visitor signed to one relay, signed in to it as them (NIP-42), one at a time, each waited for.
 * The backlog's import goes this way (nswp-agents D348): BitRelay counts a record against its author's plan only when
 * the socket is signed in as that author, so the visitor's own items fall under their own plan, not the free one.
 */
import type { NostrEvent } from "@nswp/core";

export interface PublishSocket {
  readyState: number;
  send(data: string): void;
  close(): void;
  onopen: ((e?: unknown) => void) | null;
  onmessage: ((e: { data: unknown }) => void) | null;
  onclose: ((e?: unknown) => void) | null;
  onerror: ((e?: unknown) => void) | null;
}
export interface PublishVault {
  pubkey: string;
  sign(t: { kind: number; created_at: number; tags: string[][]; content: string }): Promise<NostrEvent>;
  relayAuth?(relay: string, challenge: string): Promise<NostrEvent>;
}
export interface PublishResult {
  took: number;
  refused: { id: string; why: string }[];
  /** Why it stopped before the end, if it did. */
  stopped?: string;
}

/** Refusals that will hold for the rest too: stop rather than send them all to be refused. */
const STOPS = /^(rate-limited|restricted|auth-required)/;

/**
 * Send `events` to `url`. `each(done)` is told after each. It stops at the first refusal that would hold for the rest
 * (a daily limit, a full relay, a sign-in it couldn't make) and says why.
 */
export function publishSigned(
  url: string,
  events: readonly NostrEvent[],
  vault: PublishVault,
  o: { socket?: (url: string) => PublishSocket; ms?: number; each?: (done: number) => void } = {},
): Promise<PublishResult> {
  const ms = o.ms ?? 10_000;
  return new Promise((finish) => {
    let ws: PublishSocket;
    try {
      ws = (o.socket ?? ((u: string) => new WebSocket(u) as unknown as PublishSocket))(url);
    } catch {
      return finish({ took: 0, refused: [], stopped: "the relay couldn't be reached" });
    }
    const out: PublishResult = { took: 0, refused: [] };
    let i = 0, retried = false, authId = "", authed = false, ended = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const end = (stopped?: string) => {
      if (ended) return;
      ended = true;
      if (timer) clearTimeout(timer);
      if (stopped) out.stopped = stopped;
      try {
        ws.close();
      } catch {
        /* gone */
      }
      finish(out);
    };
    const send = () => {
      if (i >= events.length) return end();
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => end("the relay stopped answering"), ms);
      try {
        ws.send(JSON.stringify(["EVENT", events[i]]));
      } catch {
        end("the relay went");
      }
    };
    const signIn = async (challenge: string) => {
      try {
        const now = Math.floor(Date.now() / 1000);
        const a = vault.relayAuth
          ? await vault.relayAuth(url, challenge.slice(0, 256))
          : await vault.sign({ kind: 22242, created_at: now, tags: [["relay", url], ["challenge", challenge.slice(0, 256)]], content: "" });
        if (a.kind !== 22242 || a.pubkey !== vault.pubkey) return;
        authId = a.id;
        ws.send(JSON.stringify(["AUTH", a]));
      } catch {
        /* the event's own refusal says so */
      }
    };
    ws.onopen = () => send();
    ws.onerror = () => end("the relay couldn't be reached");
    ws.onclose = () => end(i < events.length ? "the relay went" : undefined);
    ws.onmessage = (m) => {
      let msg: unknown;
      try {
        msg = JSON.parse(String(m.data));
      } catch {
        return;
      }
      if (!Array.isArray(msg)) return;
      if (msg[0] === "AUTH" && typeof msg[1] === "string") return void signIn(msg[1]);
      if (msg[0] !== "OK" || typeof msg[1] !== "string") return;
      if (msg[1] === authId) {
        authed = msg[2] === true;
        // An event refused for want of a sign-in goes again once signed in.
        if (authed && retried) send();
        return;
      }
      if (msg[1] !== events[i]?.id) return;
      const why = typeof msg[3] === "string" ? msg[3] : "";
      if (msg[2] === true) {
        out.took++;
        i++;
        retried = false;
        o.each?.(i);
        return send();
      }
      if (/^auth-required/.test(why) && !retried) {
        retried = true;
        if (authed) send();
        return; // sent again once the relay's AUTH is answered
      }
      out.refused.push({ id: events[i]!.id, why });
      if (STOPS.test(why)) return end(why);
      i++;
      retried = false;
      o.each?.(i);
      send();
    };
  });
}

/** The newest event matching `filter` on `url`, or null: one REQ, read to its end. */
export function fetchNewest(url: string, filter: Record<string, unknown>, o: { socket?: (url: string) => PublishSocket; ms?: number } = {}): Promise<NostrEvent | null> {
  return new Promise((finish) => {
    let ws: PublishSocket;
    try {
      ws = (o.socket ?? ((u: string) => new WebSocket(u) as unknown as PublishSocket))(url);
    } catch {
      return finish(null);
    }
    let best: NostrEvent | null = null, ended = false;
    const end = () => {
      if (ended) return;
      ended = true;
      clearTimeout(t);
      try {
        ws.close();
      } catch {
        /* gone */
      }
      finish(best);
    };
    const t = setTimeout(end, o.ms ?? 8000);
    ws.onopen = () => ws.send(JSON.stringify(["REQ", "newest", { ...filter, limit: 1 }]));
    ws.onerror = end;
    ws.onclose = end;
    ws.onmessage = (m) => {
      let msg: unknown;
      try {
        msg = JSON.parse(String(m.data));
      } catch {
        return;
      }
      if (!Array.isArray(msg) || msg[1] !== "newest") return;
      if (msg[0] === "EVENT" && msg[2] && typeof msg[2] === "object") {
        const e = msg[2] as NostrEvent;
        if (!best || e.created_at > best.created_at) best = e;
      } else if (msg[0] === "EOSE" || msg[0] === "CLOSED") end();
    };
  });
}
