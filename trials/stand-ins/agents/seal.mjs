// The proof's seal (D315), as the page checks are sealed: loaded with `node --import ./seal.mjs`, every socket this
// process opens must be to this machine's loopback, and every name it looks up is refused but loopback. A refusal
// is written to stderr as `sealed: refused <host>` and the connection fails.
import net from "node:net";
import dns from "node:dns";
import dc from "node:diagnostics_channel";
import cp from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { syncBuiltinESMExports } from "node:module";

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

// Programs (D328): where a proof names its folders in NSWP_SEAL_EXEC (separated by ":"), this process may run only
// what is inside them, node itself, and flock and sleep from the system. Anything else, the owner's real claude or
// codex above all, is refused as `sealed: refused exec <path>`, which fails the proof, and it does not run.
if (process.env.NSWP_SEAL_EXEC) {
  const real = (p) => {
    try {
      return fs.realpathSync(p);
    } catch {
      return p;
    }
  };
  const ROOTS = process.env.NSWP_SEAL_EXEC.split(":").filter(Boolean).map((d) => real(d) + path.sep);
  const NODE = real(process.execPath);
  // A proof may add system programs by name in NSWP_SEAL_SYSTEM (the hosts' proof adds git, run on repositories it
  // makes in its own folder, D338); still only from /usr/bin or /bin.
  const SYSTEM = new Set(["flock", "sleep", ...String(process.env.NSWP_SEAL_SYSTEM ?? "").split(":").filter((x) => /^[\w.-]+$/.test(x))]);
  const found = (file, env) => {
    if (file.includes("/")) return real(path.resolve(file));
    for (const d of String(env?.PATH ?? process.env.PATH ?? "").split(":").filter(Boolean)) {
      const f = path.join(d, file);
      try {
        fs.accessSync(f, fs.constants.X_OK);
        return real(f);
      } catch {}
    }
    return null;
  };
  const allowed = (f) => f !== null && (f === NODE || ROOTS.some((r) => f.startsWith(r)) || (SYSTEM.has(path.basename(f)) && ["/usr/bin", "/bin"].includes(path.dirname(f))));
  const check = (file, options) => {
    const f = found(String(file), options?.env);
    if (!allowed(f)) {
      say(`exec ${f ?? file}`);
      throw new Error(`sealed: ${f ?? file} is not one of this proof's programs`);
    }
  };
  const opts = (args) => args.find((a) => a && typeof a === "object" && !Array.isArray(a));
  for (const name of ["spawn", "spawnSync", "execFile", "execFileSync"]) {
    const was = cp[name];
    cp[name] = function (file, ...args) {
      check(file, opts(args));
      return was.call(this, file, ...args);
    };
  }
  for (const name of ["exec", "execSync"])
    cp[name] = (line) => {
      say(`exec a shell line: ${String(line).slice(0, 80)}`);
      throw new Error("sealed: no shell lines in a proof");
    };
  const forkWas = cp.fork;
  cp.fork = function (mod, ...args) {
    const o = opts(args);
    check(o?.execPath ?? process.execPath, o);
    return forkWas.call(this, mod, ...args);
  };
  syncBuiltinESMExports();
}
