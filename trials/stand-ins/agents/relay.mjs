// The Sessions relay (D315, D316): small, for the owner's own network. NIP-01's EVENT, REQ and CLOSE, each event's
// signature checked, and NIP-42 sign-in before anything else: only the owner's keys and his sessions' keys may write,
// and each reads only the gift wraps addressed to it. The messages are NIP-17 gift wraps, so the relay sees neither who
// wrote them nor what they say; the sign-in keeps everyone else from writing, reading or filling it.
//
//   node relay.mjs [--host 127.0.0.1] [--port 4374] [--store <file.jsonl>]
//
// Who may sign in: NSWP_RELAY_OWNERS (npubs or hex, comma separated: the owner's keys), and every session's npub in
// NSWP_RELAY_SESSIONS (a folder of `*.npub` files, default ~/.config/nswp-sessions), read again at each sign-in.
// The addresses it is reached by, besides its own `ws://host:port` (the dev server's `wss://<site>/sessions-relay`):
// NSWP_RELAY_URLS, comma separated; a sign-in's `relay` tag must be one of them exactly (D317).
// A browser page may connect only from an origin in NSWP_RELAY_ORIGINS (comma separated, e.g. the kit's Sessions tab's
// page); any other Origin is refused, and every connection must still sign in.
// The host must be loopback or a private address (never 0.0.0.0). Events are kept in memory, and in the store file if
// given (one JSON event a line), up to a cap.
import http from "node:http";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import net from "node:net";
import { verifyEvent } from "nostr-tools/pure";
import { decode } from "nostr-tools/nip19";

/** Gift wraps, and the sign-in's own kind. */
const WRAP = 1059;
const AUTH = 22242;
/** A frame larger than this closes the connection: text messages are small; pictures go to Blossom (D315). */
export const MAX_FRAME = 256 * 1024;
/** Events kept, oldest dropped first. */
export const MAX_EVENTS = 20000;
/** A sign-in must be this recent (NIP-42 suggests about ten minutes). */
const AUTH_WINDOW_S = 600;

function hexOf(k) {
  k = k.trim();
  if (/^[0-9a-f]{64}$/.test(k)) return k;
  const d = decode(k);
  if (d.type !== "npub") throw new Error(`${k.slice(0, 8)}… is not a public key`);
  return d.data;
}

/** Loopback or a private network's address (IPv4 127/8, 10/8, 172.16/12, 192.168/16; IPv6 ::1, fc00::/7). */
export function privateAddress(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return a === 127 || a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
  }
  if (net.isIPv6(ip)) return ip === "::1" || /^f[cd][0-9a-f]{2}:/i.test(ip);
  return false;
}

function matches(f, e) {
  if (f.ids && !f.ids.includes(e.id)) return false;
  if (f.kinds && !f.kinds.includes(e.kind)) return false;
  if (f.authors && !f.authors.includes(e.pubkey)) return false;
  if (f.since !== undefined && e.created_at < f.since) return false;
  if (f.until !== undefined && e.created_at > f.until) return false;
  for (const [k, want] of Object.entries(f)) {
    if (k[0] !== "#" || k.length !== 2) continue;
    if (!e.tags.some((t) => t[0] === k[1] && want.includes(t[1]))) return false;
  }
  return true;
}

/** One WebSocket frame from the server (unmasked). */
function frame(text, op = 1) {
  const body = Buffer.from(text);
  const n = body.length;
  let head;
  if (n < 126) head = Buffer.from([0x80 | op, n]);
  else if (n < 65536) head = Buffer.from([0x80 | op, 126, n >> 8, n & 255]);
  else {
    head = Buffer.alloc(10);
    head[0] = 0x80 | op;
    head[1] = 127;
    head.writeBigUInt64BE(BigInt(n), 2);
  }
  return Buffer.concat([head, body]);
}

/** Who may sign in, read again each time: the owner's keys, and the sessions' npubs in their folder. */
function allowedNow(owners, sessionsDir) {
  const set = new Set(owners);
  let names = [];
  try {
    names = fs.readdirSync(sessionsDir).filter((n) => n.endsWith(".npub"));
  } catch {}
  for (const n of names) {
    try {
      set.add(hexOf(fs.readFileSync(path.join(sessionsDir, n), "utf8")));
    } catch {}
  }
  return set;
}

/** The relay's own URL as a client names it, for the sign-in's `relay` tag: scheme, host and port, no path. */
/**
 * An address as the sign-in compares it: scheme, host, port (the scheme's own when none is given) and path, exactly.
 * `ws://127.0.0.1:4374` and `ws://127.0.0.1:4374/` are the same (the path is "/" either way); `…/sessions-relay` and
 * `…/sessions-relay/` are not. Null for anything that is not a ws:// or wss:// URL.
 */
export function relayKey(a) {
  try {
    const u = new URL(a);
    if (u.protocol !== "ws:" && u.protocol !== "wss:") return null;
    return `${u.protocol}//${u.hostname}:${u.port || (u.protocol === "wss:" ? "443" : "80")}${u.pathname}`;
  } catch {
    return null;
  }
}

export async function startRelay({ host = "127.0.0.1", port = 4374, owners = [], sessionsDir = path.join(os.homedir(), ".config", "nswp-sessions"), store = null, origins = [], urls = [] } = {}) {
  // The addresses it is reached by besides its own, such as the dev server's `wss://<site>/sessions-relay` (D317).
  const URLS = urls.map((u) => u.trim()).filter(Boolean);
  const badUrl = URLS.find((u) => relayKey(u) === null);
  if (badUrl) throw new Error(`${badUrl}: not a ws:// or wss:// address`);
  const ORIGINS = new Set(origins.map((o) => o.trim().replace(/\/$/, "")).filter(Boolean));
  if (!privateAddress(host)) throw new Error(`${host}: the relay listens only on loopback or a private address`);
  const OWNERS = owners.map(hexOf);
  // Port 0 asks the system for a free one; the URL is made once it is known.
  const urlAt = (p) => `ws://${host.includes(":") ? `[${host}]` : host}:${p}`;
  let url = urlAt(port);
  const events = [];
  const log = { reqs: 0, published: 0, refused: 0, origins: [], signedIn: 0, signInRefused: 0, closedUnsigned: 0, tooBig: 0 };
  if (store && fs.existsSync(store)) {
    for (const line of fs.readFileSync(store, "utf8").split("\n")) {
      if (!line) continue;
      try {
        const e = JSON.parse(line);
        if (verifyEvent(e)) events.push(e);
      } catch {}
    }
    events.splice(0, Math.max(0, events.length - MAX_EVENTS));
  }
  const clients = new Set();
  const server = http.createServer((_q, r) => r.writeHead(426).end("websocket only"));
  server.on("upgrade", (req, sock) => {
    // A web page on this machine or network could reach the port too: one whose Origin is not on the list is refused.
    if (req.headers.origin && !ORIGINS.has(req.headers.origin)) {
      log.origins.push(req.headers.origin);
      sock.end("HTTP/1.1 403 Forbidden\r\n\r\n");
      return;
    }
    const accept = crypto.createHash("sha1").update(req.headers["sec-websocket-key"] + "258EAFA5-E914-47DA-95CA-C5AB0DC85B11").digest("base64");
    sock.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
    const challenge = crypto.randomBytes(16).toString("hex");
    const c = { sock, subs: new Map(), who: null, challenge, send: (m) => sock.write(frame(JSON.stringify(m))) };
    clients.add(c);
    c.send(["AUTH", challenge]);
    let buf = Buffer.alloc(0);
    let parts = [];
    let partsLen = 0;
    sock.on("data", (d) => {
      buf = Buffer.concat([buf, d]);
      for (;;) {
        if (buf.length < 2) return;
        const fin = buf[0] & 0x80, op = buf[0] & 15, masked = buf[1] & 0x80;
        let n = buf[1] & 127, at = 2;
        if (n === 126) {
          if (buf.length < 4) return;
          n = buf.readUInt16BE(2);
          at = 4;
        } else if (n === 127) {
          if (buf.length < 10) return;
          n = Number(buf.readBigUInt64BE(2));
          at = 10;
        }
        if (n > MAX_FRAME || partsLen + n > MAX_FRAME) {
          log.tooBig++;
          sock.end(frame("", 8));
          sock.destroy();
          return;
        }
        const need = at + (masked ? 4 : 0) + n;
        if (buf.length < need) return;
        let body = buf.subarray(at + (masked ? 4 : 0), need);
        if (masked) {
          const k = buf.subarray(at, at + 4);
          body = Buffer.from(body.map((b, i) => b ^ k[i & 3]));
        }
        buf = buf.subarray(need);
        if (op === 8) {
          sock.end(frame("", 8));
          return;
        }
        if (op === 9) {
          sock.write(frame(body.toString(), 10));
          continue;
        }
        if (op === 1 || op === 0) {
          parts.push(body);
          partsLen += body.length;
          if (fin) {
            const text = Buffer.concat(parts).toString();
            parts = [];
            partsLen = 0;
            on(c, text);
          }
        }
      }
    });
    sock.on("close", () => clients.delete(c));
    sock.on("error", () => clients.delete(c));
  });

  /** What a signed-in key may read: gift wraps addressed to it, and nothing else. */
  const mayRead = (c, e) => e.kind === WRAP && e.tags.some((t) => t[0] === "p" && t[1] === c.who);

  function on(c, text) {
    let m;
    try {
      m = JSON.parse(text);
    } catch {
      return;
    }
    if (!Array.isArray(m)) return;
    if (m[0] === "AUTH") {
      const e = m[1];
      const tag = (k) => e?.tags?.find((t) => t[0] === k)?.[1];
      const now = Math.floor(Date.now() / 1000);
      const why =
        !e || !verifyEvent(e) ? "invalid: bad signature"
        : e.kind !== AUTH ? "invalid: not a sign-in"
        : tag("challenge") !== c.challenge ? "invalid: not this connection's challenge"
        : ![url, ...URLS].some((u) => relayKey(u) === relayKey(tag("relay")) && relayKey(u) !== null) ? "invalid: signed in to another relay"
        : Math.abs(now - e.created_at) > AUTH_WINDOW_S ? "invalid: too old or too new"
        : !allowedNow(OWNERS, sessionsDir).has(e.pubkey) ? "restricted: this key may not use this relay"
        : null;
      if (why) {
        log.signInRefused++;
        c.send(["OK", e?.id ?? "", false, why]);
        return;
      }
      c.who = e.pubkey;
      log.signedIn++;
      c.send(["OK", e.id, true, ""]);
      return;
    }
    if (m[0] === "EVENT") {
      const e = m[1];
      if (!c.who) {
        log.refused++;
        c.send(["OK", e?.id ?? "", false, "auth-required: sign in first"]);
        return;
      }
      if (!e || !verifyEvent(e)) {
        log.refused++;
        c.send(["OK", e?.id ?? "", false, "invalid: bad signature"]);
        return;
      }
      // Only gift wraps: the threads are all this relay is for.
      if (e.kind !== WRAP) {
        log.refused++;
        c.send(["OK", e.id, false, "blocked: only gift wraps here"]);
        return;
      }
      if (!events.some((x) => x.id === e.id)) {
        events.push(e);
        if (events.length > MAX_EVENTS) events.shift();
        if (store) fs.appendFileSync(store, JSON.stringify(e) + "\n");
        log.published++;
        for (const o of clients) if (o.who && mayRead(o, e)) for (const [id, fs] of o.subs) if (fs.some((f) => matches(f, e))) o.send(["EVENT", id, e]);
      }
      c.send(["OK", e.id, true, ""]);
    } else if (m[0] === "REQ") {
      if (!c.who) {
        log.closedUnsigned++;
        c.send(["CLOSED", m[1], "auth-required: sign in first"]);
        return;
      }
      log.reqs++;
      const fs = m.slice(2).filter((f) => f && typeof f === "object");
      c.subs.set(m[1], fs);
      for (const e of events) if (mayRead(c, e) && fs.some((f) => matches(f, e))) c.send(["EVENT", m[1], e]);
      c.send(["EOSE", m[1]]);
    } else if (m[0] === "CLOSE") c.subs.delete(m[1]);
  }
  return new Promise((ok, no) => {
    server.once("error", no);
    server.listen(port, host, () => {
      url = urlAt(server.address().port);
      ok({
        url,
        events,
        log,
        close: () =>
          new Promise((done) => {
            for (const c of clients) c.sock.destroy();
            server.close(() => done());
          }),
      });
    });
  });
}

// Run alone: the owner's relay on his network, or the live proof's on this machine.
if (import.meta.url === `file://${process.argv[1]}`) {
  const arg = (k, d) => {
    const i = process.argv.indexOf(`--${k}`);
    return i > 0 ? process.argv[i + 1] : d;
  };
  const owners = (process.env.NSWP_RELAY_OWNERS ?? "").split(",").filter((s) => s.trim());
  const r = await startRelay({
    host: arg("host", "127.0.0.1"),
    port: Number(arg("port", 4374)),
    owners,
    sessionsDir: process.env.NSWP_RELAY_SESSIONS || undefined,
    store: arg("store", null),
    origins: (process.env.NSWP_RELAY_ORIGINS ?? "").split(","),
    urls: (process.env.NSWP_RELAY_URLS ?? "").split(","),
  });
  console.log(`relay on ${r.url} (pid ${process.pid}); ${owners.length} owner key(s), sessions from their npub files`);
}
