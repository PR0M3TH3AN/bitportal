// The thread's own code, shared by the channel (server.mjs, pushed) and the mailbox (mailbox.mjs, pulled): who may
// speak, the relay check, the agent's key, NIP-17 wrapping and opening, and the signed-in connection (NIP-42). Taken out
// of server.mjs unchanged in behaviour (D321); what is new is the peers list and the copy to the owner.
import fs from "node:fs";
import path from "node:path";
import dns from "node:dns/promises";
import net from "node:net";
import { execFileSync } from "node:child_process";
import { finalizeEvent, generateSecretKey, getPublicKey, getEventHash } from "nostr-tools/pure";
import { createRumor, createSeal, createWrap, unwrapEvent } from "nostr-tools/nip59";
import { decode, npubEncode } from "nostr-tools/nip19";

export const logger = (who) => (...a) => process.stderr.write(`${who}: ${a.join(" ")}\n`);
export const nowS = () => Math.floor(Date.now() / 1000);
/** NIP-59 dates wraps up to two days early, so a subscription asks from two days (and a minute) before what is wanted. */
export const WRAP_EARLY = 2 * 86400 + 60;

// ---- Keys: public keys only, as npub or hex ----

export function hexOf(k) {
  k = String(k).trim();
  if (/^[0-9a-f]{64}$/.test(k)) return k;
  const d = decode(k);
  if (d.type !== "npub") throw new Error(`${k.slice(0, 8)}… is not a public key (an npub or 64 hex)`);
  return d.data;
}

/** A comma-separated list of public keys, as a set of hex. */
export const keysOf = (list) => new Set(String(list ?? "").split(",").filter((s) => s.trim()).map(hexOf));

/** A name an agent may go by: short, plain, and never "owner" (a peer must not read as the owner). */
export const goodName = (n) => typeof n === "string" && /^[A-Za-z0-9][\w.-]{0,39}$/.test(n) && n.toLowerCase() !== "owner";

// ---- The relay: this machine or the owner's network only ----

/** An address on this machine or a private network (IPv4 10/8, 172.16/12, 192.168/16, 127/8; IPv6 ::1, fc00::/7). */
export function privateAddress(ip) {
  if (net.isIPv4(ip)) {
    const [a, b] = ip.split(".").map(Number);
    return a === 127 || a === 10 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168);
  }
  if (net.isIPv6(ip)) return ip === "::1" || /^f[cd][0-9a-f]{2}:/i.test(ip);
  return false;
}

/** The relay's URL if it is on this machine or the owner's network, else why not. Names are looked up; every address must be private. */
export async function relayHere(url) {
  let u;
  try {
    u = new URL(url);
  } catch {
    return { why: "not a URL" };
  }
  if (u.protocol !== "ws:" && u.protocol !== "wss:") return { why: `${u.protocol} is not a websocket` };
  const host = u.hostname.replace(/^\[|\]$/g, "");
  if (net.isIP(host)) return privateAddress(host) ? { url: u.href } : { why: `${host} is not on this machine or a private network` };
  if (host !== "localhost" && !/\.(local|lan|home\.arpa)$/i.test(host)) return { why: `${host} is not a local name (.local, .lan, home.arpa)` };
  let all;
  try {
    all = await dns.lookup(host, { all: true });
  } catch (e) {
    return { why: `${host} did not resolve (${e.code ?? e.message})` };
  }
  const away = all.filter((a) => !privateAddress(a.address));
  return away.length ? { why: `${host} resolves to ${away[0].address}, not a private address` } : { url: u.href };
}

// ---- The agent's own key ----

/** The key in `file` (64 hex), made 0600 if absent. Its npub is written beside it (`<file>.npub`), for the relay's list. */
export function loadKey(file, { make = true } = {}) {
  try {
    const hex = fs.readFileSync(file, "utf8").trim();
    if (!/^[0-9a-f]{64}$/.test(hex)) throw new Error("not a key");
    const sk = Uint8Array.from(Buffer.from(hex, "hex"));
    return { sk, me: getPublicKey(sk), made: false };
  } catch (e) {
    if (e.code !== "ENOENT") throw new Error(`${file}: ${e.message}`);
    if (!make) return null;
  }
  const sk = generateSecretKey();
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  fs.writeFileSync(file, Buffer.from(sk).toString("hex") + "\n", { mode: 0o600, flag: "wx" });
  return { sk, me: getPublicKey(sk), made: true };
}
export const writeNpub = (file, me) => fs.writeFileSync(`${file}.npub`, npubEncode(me) + "\n");

/** The keys named in a sessions folder: `<name>.key.npub` (as the channel and mailbox write them) or `<name>.npub`. */
export function namedKeys(dir) {
  const out = new Map();
  let names = [];
  try {
    names = fs.readdirSync(dir).filter((n) => n.endsWith(".npub"));
  } catch {
    return out;
  }
  for (const n of names) {
    try {
      out.set(n.replace(/(\.key)?\.npub$/, ""), hexOf(fs.readFileSync(path.join(dir, n), "utf8")));
    } catch {
      /* not a public key: not anyone's */
    }
  }
  return out;
}

/**
 * The other agents this one hears from and may write to (`NSWP_SESSIONS_PEERS`): names in the sessions folder, npubs,
 * or "sessions" for every key in the folder. Read again each second, and at once (at most ten times a second) when a
 * key or name is not found, so a session that has just started is heard. A peer is never the owner, and never this agent itself.
 */
export function peersOf(spec, dir, { owners = new Set(), me = "" } = {}) {
  const words = String(spec ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const learned = new Map(); // hex -> a name it announced
  let at = 0;
  let keys = new Map(); // hex -> name
  /** The list, read again if a second old; on a miss (`soon`), if a tenth of a second old, so a peer that has just started is known. */
  const fresh = (soon = false) => {
    if (Date.now() - at < (soon ? 100 : 1000)) return keys;
    at = Date.now();
    const inDir = namedKeys(dir);
    const next = new Map();
    for (const w of words) {
      if (w === "sessions") for (const [name, hex] of inDir) next.has(hex) || next.set(hex, name);
      else if (/^npub1|^[0-9a-f]{64}$/.test(w)) {
        try {
          const hex = hexOf(w);
          const named = [...inDir].find(([, h]) => h === hex)?.[0];
          next.set(hex, named ?? null);
        } catch {
          /* not a key: ignored */
        }
      } else if (inDir.has(w)) next.set(inDir.get(w), w);
    }
    for (const hex of [...next.keys()]) if (owners.has(hex) || hex === me) next.delete(hex);
    keys = next;
    return keys;
  };
  return {
    has: (hex) => fresh().has(hex) || fresh(true).has(hex),
    /** The peer's name: its file's, else the one it announced, else a short npub. Never "owner". */
    nameOf: (hex) => {
      const n = fresh().get(hex) ?? learned.get(hex);
      return goodName(n) ? n : `agent-${npubEncode(hex).slice(5, 13)}`;
    },
    learn: (hex, name) => goodName(name) && learned.set(hex, name),
    list: () => [...fresh().keys()],
    /** A peer by name (its file's or announced), or null. */
    byName: (name) => {
      for (const [hex, n] of fresh(true)) if (n === name) return hex;
      for (const [hex, n] of learned) if (n === name && fresh().has(hex)) return hex;
      return null;
    },
    words,
  };
}

// ---- Messages: NIP-17 gift wraps ----

/** A kind 14 rumor from `sk` to `to`, answering `answering` if given, with `subject` and any `tags` more. */
export function rumorTo(sk, to, text, { subject, answering, tags = [] } = {}) {
  const t = [["p", to]];
  if (answering) t.push(["e", answering, "", "reply"]);
  if (subject) t.push(["subject", subject]);
  return createRumor({ kind: 14, content: text, tags: [...t, ...tags] }, sk);
}
export const wrapFor = (rumor, sk, to) => createWrap(createSeal(rumor, sk, to), to);

/**
 * The owner's copy of a message between agents (D321): the same words, to the owner, marked
 * `["nswp-cc", <recipient>, <the message's id>]` so his Sessions tab can show it as a conversation he is watching.
 */
export function copyFor(owner, sent, sk, subject) {
  const to = sent.tags.find((t) => t[0] === "p")?.[1];
  const answering = sent.tags.find((t) => t[0] === "e")?.[1];
  return rumorTo(sk, owner, sent.content, { subject, answering, tags: [["nswp-cc", to, sent.id]] });
}

/** Announced once a start (D316): the owner's Sessions tab lists sessions by these, and agents learn names from them. */
export function announcement(sk, to, name, folder, branch, what = "Session") {
  return createRumor(
    {
      kind: 14,
      content: `${what} "${name}" started in ${folder}${branch ? ` on ${branch}` : ""}.`,
      tags: [["p", to], ["subject", name], ["nswp-session", "start", name, folder, branch]],
    },
    sk,
  );
}
export const announced = (rumor) => rumor.tags?.find((t) => t[0] === "nswp-session" && t[1] === "start") ?? null;

export function gitBranch(folder) {
  try {
    return execFileSync("git", ["rev-parse", "--abbrev-ref", "HEAD"], { cwd: folder, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
}

/**
 * One wrap from the relay, opened: `{ rumor, role }` if someone on a list wrote it, to this agent, lately and once;
 * else `{ drop: <reason> }`. `roleOf(pubkey)` is "owner", "agent" or null (a stranger).
 */
export function openWrap(wrap, { sk, me, roleOf, notBefore, seen }) {
  if (wrap?.kind !== 1059) return { drop: "notWrap" };
  let rumor;
  try {
    // Opens wrap and seal, checks the seal's signature, and that the rumor's author signed the seal.
    rumor = unwrapEvent(wrap, sk);
  } catch {
    return { drop: "unopened" };
  }
  const role = roleOf(rumor.pubkey);
  if (!role) return { drop: "stranger" };
  if (rumor.kind !== 14 || typeof rumor.content !== "string") return { drop: "notMessage" };
  if (getEventHash(rumor) !== rumor.id) return { drop: "forged" };
  if (!rumor.tags?.some((t) => t[0] === "p" && t[1] === me)) return { drop: "notOurs" };
  if (!(rumor.created_at >= notBefore)) return { drop: "old" };
  if (seen.has(rumor.id)) return { drop: "again" };
  seen.add(rumor.id);
  return { rumor, role };
}

// ---- The connection: signed in (NIP-42) before it reads or writes, and again after each drop ----

export function connectThread({ url, sk, since, log, onEvent, onSignedIn, onEose, openWithoutSignInMs = 0, openTimeoutMs = 15000 }) {
  const me = getPublicKey(sk);
  let ws = null;
  let signedIn = false;
  let tries = 0;
  let signInId = null;
  let stopped = false;
  const pending = new Map();
  // The REQ again after a late sign-in replaces the one sent without it (same id); onSignedIn runs once a connection.
  const subscribe = () => {
    const first = !signedIn;
    signedIn = true;
    ws.send(JSON.stringify(["REQ", "thread", { kinds: [1059], "#p": [me], since }]));
    if (first) onSignedIn?.();
  };
  function connect() {
    let why = "";
    ws = new WebSocket(url);
    signedIn = false;
    let asked = false;
    // A connection that hangs (a relay this network can't reach, D339) is given up after a while, and tried again,
    // rather than waiting forever with nothing in the log.
    // Node's WebSocket, closed while connecting, says `error` but never `close`, and stays "closing": so giving up
    // lets go of it and tries again from here, not from its close.
    const here = ws;
    let over = false;
    const retry = (reason) => {
      if (over) return;
      over = true;
      clearTimeout(opening);
      signedIn = false;
      if (stopped) return;
      const wait = Math.min(30000, 1000 * 2 ** tries++);
      // Said the first time, then every tenth try: a relay that won't connect is in the log, not silent (D339).
      if (tries === 1 || tries % 10 === 0) log(`${url}: ${reason}; trying again in ${wait / 1000} s (try ${tries})`);
      setTimeout(connect, wait);
    };
    const opening = setTimeout(() => {
      if (here !== ws || here.readyState !== 0) return;
      here.onopen = here.onmessage = here.onclose = here.onerror = null;
      try {
        here.close();
      } catch {}
      retry(`no connection within ${openTimeoutMs / 1000} s`);
    }, openTimeoutMs);
    ws.onopen = () => {
      clearTimeout(opening);
      tries = 0;
      // A relay that never asks for NIP-42 sign-in (many public ones): read and write without it, if allowed.
      if (openWithoutSignInMs > 0) {
        const here = ws;
        setTimeout(() => {
          if (here === ws && here.readyState === 1 && !asked && !signedIn) subscribe();
        }, openWithoutSignInMs);
      }
    };
    ws.onmessage = (ev) => {
      let m;
      try {
        m = JSON.parse(String(ev.data));
      } catch {
        return;
      }
      if (m[0] === "AUTH" && typeof m[1] === "string") {
        asked = true;
        // NIP-42: sign the relay's challenge with the agent's key.
        const e = finalizeEvent({ kind: 22242, created_at: nowS(), content: "", tags: [["relay", url], ["challenge", m[1]]] }, sk);
        signInId = e.id;
        ws.send(JSON.stringify(["AUTH", e]));
      } else if (m[0] === "OK" && m[1] === signInId) {
        if (!m[2]) return log(`the relay refused the sign-in: ${m[3]}`);
        subscribe();
      } else if (m[0] === "EVENT" && m[1] === "thread") onEvent(m[2]);
      else if (m[0] === "EOSE" && m[1] === "thread") onEose?.();
      else if (m[0] === "OK") pending.get(m[1])?.(m[2], m[3]);
      else if (m[0] === "CLOSED") log(`the relay closed ${m[1]}: ${m[2]}`);
    };
    ws.onclose = (ev) => retry(why || `closed (${ev?.code ?? "?"})`);
    ws.onerror = (ev) => {
      why ||= String(ev?.message ?? ev?.error?.message ?? "could not connect").slice(0, 200);
    };
  }
  connect();
  return {
    /** Sends a wrap; true once the relay takes it, else why not. */
    publish: (e) =>
      new Promise((done) => {
        if (!ws || ws.readyState !== 1 || !signedIn) return done("the relay is not connected");
        const t = setTimeout(() => (pending.delete(e.id), done("the relay did not answer")), 8000);
        pending.set(e.id, (ok, why) => (pending.delete(e.id), clearTimeout(t), done(ok ? true : why || "refused")));
        ws.send(JSON.stringify(["EVENT", e]));
      }),
    get signedIn() {
      return signedIn;
    },
    close: () => {
      stopped = true;
      ws?.close();
    },
  };
}

// ---- MCP over stdio, spoken by hand (no SDK) ----

/** Reads JSON-RPC lines from stdin; `onRequest(m)` answers requests, `onInitialized()` runs once the client is ready. */
export function serveMcp({ onRequest, onInitialized, onNotification }) {
  const out = (m) => process.stdout.write(JSON.stringify(m) + "\n");
  let inBuf = "";
  process.stdin.setEncoding("utf8");
  process.stdin.on("data", (d) => {
    inBuf += d;
    let nl;
    while ((nl = inBuf.indexOf("\n")) >= 0) {
      const line = inBuf.slice(0, nl).trim();
      inBuf = inBuf.slice(nl + 1);
      if (!line) continue;
      let m;
      try {
        m = JSON.parse(line);
      } catch {
        continue;
      }
      if (m.method === "notifications/initialized") {
        onInitialized?.();
        continue;
      }
      if (m.id === undefined && m.method) {
        onNotification?.(m);
        continue;
      }
      if (m.id === undefined || !m.method) continue;
      onRequest(m).then(
        (result) => out({ jsonrpc: "2.0", id: m.id, result }),
        (e) => out({ jsonrpc: "2.0", id: m.id, error: { code: e.code ?? -32603, message: e.message } }),
      );
    }
  });
  process.stdin.on("end", () => process.exit(0));
  return out;
}
export const said = (text, isError = false) => ({ content: [{ type: "text", text }], ...(isError ? { isError: true } : {}) });
