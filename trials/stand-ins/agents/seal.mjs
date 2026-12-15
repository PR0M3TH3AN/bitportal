// The proof's seal (D315), as the page checks are sealed: loaded with `node --import ./seal.mjs`, every socket this
// process opens must be to this machine's loopback, and every name it looks up is refused but loopback. A refusal
// is written to stderr as `sealed: refused <host>` and the connection fails.
import net from "node:net";
import dns from "node:dns";
import dc from "node:diagnostics_channel";

const HERE = new Set(["127.0.0.1", "::1", "localhost"]);
const say = (h) => process.stderr.write(`sealed: refused ${h}\n`);

const connect = net.Socket.prototype.connect;
net.Socket.prototype.connect = function (...args) {
  const o = args[0];
  const host = Array.isArray(o) ? o[0]?.host : typeof o === "object" && o !== null ? (o.path ? null : (o.host ?? "localhost")) : typeof args[1] === "string" ? args[1] : typeof o === "string" ? null : "localhost";
  if (host !== null && !HERE.has(host)) {
    say(host);
    process.nextTick(() => this.destroy(new Error(`sealed: ${host} is not this machine`)));
    return this;
  }
  return connect.apply(this, args);
};

const lookup = dns.lookup;
dns.lookup = function (host, ...rest) {
  const cb = rest[rest.length - 1];
  if (!HERE.has(host)) {
    say(host);
    process.nextTick(() => cb(Object.assign(new Error(`sealed: ${host} is not looked up`), { code: "ENOTFOUND" })));
    return {};
  }
  return lookup.call(this, host, ...rest);
};

// Node's own WebSocket and fetch (its built-in undici) open their sockets without the `net` module above, so they are
// guarded at their door: a URL whose host is not loopback is refused before anything opens.
const hostOf = (u) => {
  try {
    return new URL(String(u instanceof Request ? u.url : u)).hostname.replace(/^\[|\]$/g, "");
  } catch {
    return "";
  }
};
const WS = globalThis.WebSocket;
globalThis.WebSocket = class extends WS {
  constructor(url, ...rest) {
    const h = hostOf(url);
    if (!HERE.has(h)) {
      say(h);
      throw new Error(`sealed: ${h} is not this machine`);
    }
    super(url, ...rest);
  }
};
const fetchWas = globalThis.fetch;
globalThis.fetch = (u, ...rest) => {
  const h = hostOf(u);
  if (!HERE.has(h)) {
    say(h);
    return Promise.reject(new Error(`sealed: ${h} is not this machine`));
  }
  return fetchWas(u, ...rest);
};

// And the tripwire behind both, as the page checks' guard: if undici is about to connect anywhere but here by any other
// way, the process stops, exit 3.
dc.subscribe("undici:client:beforeConnect", ({ connectParams: p }) => {
  if (!HERE.has(p?.hostname ?? "")) {
    say(p?.hostname);
    process.exit(3);
  }
});
