#!/usr/bin/env node
// The host (docs/plans/agents-hosts.md, phase 1): one per computer. It lists this computer's Claude Code sessions and
// Codex threads with their states, takes an owner's sealed commands (list, send, wake) over his relays, and answers
// each, sealed back to him. If its config names a waker config, it runs the waker (D322, D323) beside it.
//
//   node <this folder>/host.mjs [--config <file>]       (default ~/.config/nswp-sessions/host.json)
//
// Only keys in `owners` command; each command's own time must be now (2 minutes either way), and a command is taken
// once (its rumor id and one-time number are kept 10 minutes, on disk). An agent's key never commands. Nothing widens:
// no bypass flag, no settings written; a send is what the owner could type at this computer. One log line a command,
// never a message's words, a session's title, or an agent's output.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { npubEncode } from "nostr-tools/nip19";
import { BUILT, COMMANDS, MOST_BYTES, REMEMBER_S, WAKE_PROMPT, fresh, message, nonceOf, openMessage, verbOf } from "./agents-format.mjs";
import { WRAP_EARLY, connectThread, goodName, hexOf, logger, loadKey, nowS, relayHere, writeNpub } from "./thread.mjs";

// node:sqlite is still marked experimental in Node 22: its one warning is not news to the owner.
const emit = process.emitWarning;
process.emitWarning = (w, ...rest) => (String(w).includes("SQLite") ? undefined : emit.call(process, w, ...rest));
const { DatabaseSync } = await import("node:sqlite");

const HERE = path.dirname(fileURLToPath(import.meta.url));
const log = logger("nostr-host");
const HOME = os.homedir();
const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const CONFIG = arg("--config") ?? path.join(HOME, ".config", "nswp-sessions", "host.json");
const DIR = path.dirname(CONFIG);
const CODEX_HOME = process.env.CODEX_HOME || path.join(HOME, ".codex");
const CLAUDE_DIR = process.env.CLAUDE_CONFIG_DIR || path.join(HOME, ".claude");
const DESKTOP_CODEX = "/usr/lib/chatgpt/resources/codex";
/** A minute, in milliseconds (the proof runs faster). */
const MINUTE = Number(process.env.NSWP_HOST_MINUTE_MS) || 60000;
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** The most sessions a `state` lists, and the longest title. */
const MOST_SESSIONS = 60;
const TITLE = 120;
const MOST_TEXT = 20000;

const fail = (why) => {
  log(why);
  process.exit(2);
};
if (process.env.CLAUDECODE || process.env.CLAUDE_CODE_SESSION_ID)
  fail("started inside a Claude Code session: what it starts would inherit that session's identity. Start it from your own session or its user service.");

// ---- The owner's config ----

let cfg;
try {
  cfg = JSON.parse(fs.readFileSync(CONFIG, "utf8"));
} catch (e) {
  fail(`no config at ${CONFIG} (${e.code ?? e.message}): the owner writes it (README, "A host on each computer")`);
}
if (!goodName(cfg.name)) fail(`name "${cfg.name}" is not a name a computer may go by (letters, digits, . _ -)`);
const NAME = cfg.name;
let OWNERS;
try {
  OWNERS = new Set((Array.isArray(cfg.owners) ? cfg.owners : String(cfg.owners ?? "").split(",")).filter((s) => String(s).trim()).map(hexOf));
} catch (e) {
  fail(`owners: ${e.message}`);
}
if (OWNERS.size === 0) fail("no owners: a host obeys only the keys in `owners`");
const relays = [];
for (const url of Array.isArray(cfg.relays) ? cfg.relays : []) {
  let u;
  try {
    u = new URL(url);
  } catch {
    fail(`relay ${url}: not a URL`);
  }
  if (u.protocol === "wss:") relays.push(u.href);
  else if (u.protocol === "ws:") {
    // Unencrypted only on this machine or his own network: the wraps are sealed, but who they're for is not.
    const r = await relayHere(u.href);
    if (!r.url) fail(`relay ${url}: plain ws:// only on this machine or his own network (${r.why}); use wss://`);
    relays.push(r.url);
  } else fail(`relay ${url}: ${u.protocol} is not a websocket`);
}
if (relays.length === 0 || relays.length > 8) fail("relays: one to eight, his own and the ones he picks");
const DAYS = Math.min(90, Math.max(1, Number(cfg.days) || 14));
const LOG_FILE = cfg.log ?? path.join(DIR, "host.log");
const SEEN_FILE = path.join(DIR, "host-seen.json");
const CLAUDE = cfg.claude ?? "claude";
const CODEX = cfg.codex ?? (fs.existsSync(DESKTOP_CODEX) ? DESKTOP_CODEX : "codex");
for (const [k, v] of [["claude", CLAUDE], ["codex", CODEX]])
  if (!path.isAbsolute(v) && !/^[\w.-]+$/.test(v)) fail(`${k}: a program name or an absolute path`);

// The wake link (D323) is ChatGPT Desktop's own, and may change with it: used only on versions it was seen to work on.
const WAKE_LINK = cfg.wakeLinkVersions ?? ["0.177.3"];
if (!Array.isArray(WAKE_LINK) || !WAKE_LINK.every((v) => typeof v === "string" && /^[\w.+-]+$/.test(v))) fail("wakeLinkVersions: a list of codex versions");
const DESKTOP_VERSION = /(\d+\.\d+\.\d+[\w.+-]*)/.exec(spawnSync(CODEX, ["--version"], { encoding: "utf8", timeout: 10000 }).stdout ?? "")?.[1] ?? null;

const key = loadKey(cfg.key ?? path.join(DIR, "host.key"));
if (OWNERS.has(key.me)) fail("the host's key is one of the owners': never used");
writeNpub(cfg.key ?? path.join(DIR, "host.key"), key.me);

const line = (o) => {
  const l = JSON.stringify({ at: new Date().toISOString(), ...o });
  log(l);
  try {
    fs.appendFileSync(LOG_FILE, l + "\n", { mode: 0o600 });
  } catch (e) {
    log(`the log ${LOG_FILE}: ${e.message}`);
  }
};
const short = (hex) => npubEncode(hex).slice(0, 16);

// ---- Commands taken: kept 10 minutes, on disk, so a restart doesn't reopen the window ----

const seen = (() => {
  try {
    return JSON.parse(fs.readFileSync(SEEN_FILE, "utf8"));
  } catch {
    return {};
  }
})();
function remember(...ids) {
  const now = nowS();
  for (const [k, at] of Object.entries(seen)) if (now - at > REMEMBER_S) delete seen[k];
  for (const id of ids) seen[id] = now;
  fs.writeFileSync(SEEN_FILE, JSON.stringify(seen), { mode: 0o600 });
}

// ---- Reading this computer's sessions: read only, no lock taken. What can't be told is "unknown", never a guess ----

/** The last `bytes` of a JSON-lines file, parsed; `cut` when the file is longer than that. */
function tailRead(file, bytes = 512 * 1024) {
  const size = fs.statSync(file).size;
  const fd = fs.openSync(file, "r");
  try {
    const n = Math.min(size, bytes);
    const buf = Buffer.alloc(n);
    fs.readSync(fd, buf, 0, n, size - n);
    const lines = buf.toString("utf8").split("\n");
    if (n < size) lines.shift();
    const out = [];
    for (const l of lines) {
      if (!l.trim()) continue;
      try {
        out.push(JSON.parse(l));
      } catch {
        /* a line being written */
      }
    }
    return { lines: out, cut: n < size };
  } finally {
    fs.closeSync(fd);
  }
}
const tailLines = (file) => tailRead(file).lines;
const alive = (pid) => {
  try {
    process.kill(Number(pid), 0);
    return true;
  } catch (e) {
    return e.code === "EPERM";
  }
};
const cut = (s) => (typeof s === "string" ? (s.length > TITLE ? s.slice(0, TITLE - 1) + "…" : s) : "");

/** Claude Code's running sessions: `claude agents --json` (documented), else its sessions folder. `known` is false
 *  when neither could be read: then no session can be called "not running". */
function claudeRunning() {
  const r = spawnSync(CLAUDE, ["agents", "--json"], { encoding: "utf8", timeout: 20000, cwd: HOME });
  const running = new Map();
  let list = null;
  try {
    list = r.status === 0 ? JSON.parse(r.stdout) : null;
  } catch {
    list = null;
  }
  let known = Array.isArray(list);
  if (!known) {
    list = [];
    try {
      for (const n of fs.readdirSync(path.join(CLAUDE_DIR, "sessions")).filter((x) => x.endsWith(".json")))
        try {
          const s = JSON.parse(fs.readFileSync(path.join(CLAUDE_DIR, "sessions", n), "utf8"));
          if (alive(s.pid)) list.push(s);
        } catch {}
      known = true;
    } catch {}
  }
  for (const s of list) if (UUID.test(s.sessionId ?? "")) running.set(s.sessionId, s);
  // Which of them the Claude app runs: its sessions folder says so (`entrypoint`).
  try {
    for (const n of fs.readdirSync(path.join(CLAUDE_DIR, "sessions")).filter((x) => x.endsWith(".json")))
      try {
        const s = JSON.parse(fs.readFileSync(path.join(CLAUDE_DIR, "sessions", n), "utf8"));
        if (running.has(s.sessionId) && s.entrypoint) running.get(s.sessionId).entrypoint = s.entrypoint;
      } catch {}
  } catch {}
  return { running, known };
}

function claudeSessions() {
  const { running, known } = claudeRunning();
  const since = Date.now() - DAYS * 86400000;
  const files = [];
  try {
    for (const p of fs.readdirSync(path.join(CLAUDE_DIR, "projects"))) {
      const d = path.join(CLAUDE_DIR, "projects", p);
      let names = [];
      try {
        names = fs.readdirSync(d);
      } catch {
        continue;
      }
      for (const n of names) {
        const id = n.replace(/\.jsonl$/, "");
        if (!n.endsWith(".jsonl") || !UUID.test(id)) continue;
        const f = path.join(d, n);
        const m = fs.statSync(f).mtimeMs;
        if (m >= since || running.has(id)) files.push({ id, f, m });
      }
    }
  } catch {}
  files.sort((a, b) => b.m - a.m);
  const out = [];
  for (const { id, f, m } of files.slice(0, MOST_SESSIONS * 2)) {
    let title = "", folder = "", app = false;
    for (const e of tailLines(f)) {
      if (e.type === "custom-title" && e.customTitle) title = e.customTitle;
      if (e.cwd) folder = e.cwd;
      if (e.entrypoint === "claude-desktop") app = true;
    }
    const run = running.get(id);
    if (run?.entrypoint === "claude-desktop") app = true;
    const where = !known ? "unknown" : app ? "app" : run ? "terminal" : "saved";
    const state = !known ? "unknown" : run ? (run.status === "busy" ? "working" : "idle") : "stopped";
    out.push({
      id,
      kind: "claude",
      where,
      title: cut(title || run?.name || ""),
      folder: folder || run?.cwd || "",
      state,
      updated: Math.floor(m / 1000),
      can: where === "saved" && !turns.has(id) ? ["send", "wake"] : [],
      unknownWhy: known ? undefined : "neither `claude agents` nor Claude's sessions folder could be read",
    });
  }
  return { sessions: out, missing: known ? undefined : "which Claude sessions are running can't be told now" };
}

/** Inode → the pid holding a kernel lock on it (/proc/locks); null when that can't be read. */
function lockHolders() {
  const held = new Map();
  try {
    for (const l of fs.readFileSync("/proc/locks", "utf8").split("\n")) {
      const m = /^\d+:\s+\S+\s+\S+\s+\S+\s+(\d+)\s+[0-9a-f]+:[0-9a-f]+:(\d+)\s/.exec(l);
      if (m) held.set(m[2], Number(m[1]));
    }
  } catch {
    return null;
  }
  return held;
}

/** Each running process's argv. */
function processes() {
  const out = [];
  for (const pid of fs.readdirSync("/proc").filter((n) => /^\d+$/.test(n)))
    try {
      out.push({ pid: Number(pid), argv: fs.readFileSync(`/proc/${pid}/cmdline`, "utf8").split("\0") });
    } catch {}
  return out;
}

/** The pid of ChatGPT Desktop's app-server (this host's codex, run as `app-server`), or null. */
const desktopPid = () => processes().find((p) => p.argv[0] === CODEX && p.argv.includes("app-server"))?.pid ?? null;

const LOCKS = path.join(CODEX_HOME, "thread-writer-locks");
/** Why who holds a thread can't be told here, or null when it can. */
function noLockEvidence(held) {
  if (!held) return "this computer's file locks can't be read";
  if (!fs.existsSync(LOCKS) && processes().some((p) => path.basename(p.argv[0]) === "codex"))
    return "this Codex keeps no writer locks here, and a Codex is running";
  return null;
}
function holderOf(id, held) {
  try {
    return held.get(String(fs.statSync(path.join(LOCKS, `${id}.lock`)).ino)) ?? null;
  } catch {
    return null;
  }
}

/** What a thread's rollout says, as a hint: idle, working, or unknown (unreadable, a turn begun long ago and never
 *  ended, or no turn events in a tail that was cut). */
function rolloutState(file) {
  try {
    const { lines, cut: wasCut } = tailRead(file);
    let started = null, ended = null;
    for (const e of lines) {
      if (e.type !== "event_msg") continue;
      if (e.payload?.type === "task_started") started = Date.parse(e.timestamp);
      else if (e.payload?.type === "task_complete" || e.payload?.type === "turn_aborted") ended = Date.parse(e.timestamp);
    }
    if (started === null && ended === null) return wasCut ? ["unknown", "its rollout is too long to read the last turn"] : ["idle"];
    if (started !== null && (ended === null || ended < started))
      return Date.now() - fs.statSync(file).mtimeMs < 30 * MINUTE ? ["working"] : ["unknown", "a turn began long ago and never ended"];
    return ["idle"];
  } catch {
    return ["unknown", "its rollout can't be read"];
  }
}
/** Turn events in a rollout at or after `since` (ms). */
function turnsSince(file, since) {
  const seen = { started: false, ended: false, aborted: false };
  for (const e of tailRead(file, 256 * 1024).lines) {
    if (e.type !== "event_msg" || !(Date.parse(e.timestamp) >= since)) continue;
    if (e.payload?.type === "task_started") seen.started = true;
    else if (seen.started && e.payload?.type === "task_complete") seen.ended = true;
    else if (seen.started && e.payload?.type === "turn_aborted") seen.ended = seen.aborted = true;
  }
  return seen;
}

// Messages queued in ChatGPT Desktop and not yet seen to start, by thread: never sent another way meanwhile.
const QUEUED_FILE = path.join(DIR, "host-queued.json");
const queued = (() => {
  try {
    return JSON.parse(fs.readFileSync(QUEUED_FILE, "utf8"));
  } catch {
    return {};
  }
})();
function markQueued(id, at) {
  if (at === null) delete queued[id];
  else queued[id] = at;
  fs.writeFileSync(QUEUED_FILE, JSON.stringify(queued), { mode: 0o600 });
}

const COLUMNS = ["id", "rollout_path", "updated_at", "source", "cwd", "title", "name", "archived"];
/** Codex's thread store, read only, briefly, after checking it is the shape this host knows. */
function codexRows() {
  const file = path.join(CODEX_HOME, "state_5.sqlite");
  if (!fs.existsSync(file)) return { rows: [] };
  let db;
  try {
    db = new DatabaseSync(file, { readOnly: true, timeout: 250 });
    const have = new Set(db.prepare("select name from pragma_table_info('threads')").all().map((c) => c.name));
    const lack = COLUMNS.filter((c) => !have.has(c));
    if (lack.length) return { rows: [], missing: `Codex's thread store has changed (no ${lack.join(", ")}): not read` };
    const rows = db
      .prepare(
        "select id, rollout_path, updated_at, source, cwd, title, name from threads where archived = 0 and source in ('vscode', 'cli', 'exec') and updated_at >= ? order by updated_at desc limit ?",
      )
      .all(nowS() - DAYS * 86400, MOST_SESSIONS);
    return { rows };
  } catch (e) {
    return { rows: [], missing: `Codex's thread store can't be read now (${e.code ?? e.message})` };
  } finally {
    db?.close();
  }
}

function codexThreads() {
  const { rows, missing } = codexRows();
  const held = lockHolders();
  const desk = desktopPid();
  const noEvidence = noLockEvidence(held);
  const sessions = rows
    .filter((r) => UUID.test(r.id))
    .map((r) => {
      const holder = noEvidence ? undefined : holderOf(r.id, held);
      const where = noEvidence ? "unknown" : holder === null ? "saved" : holder === desk ? "desktop" : "cli";
      let [state, unknownWhy] = rolloutState(r.rollout_path);
      if (noEvidence) [state, unknownWhy] = ["unknown", noEvidence];
      else if (holder === null && state === "working") [state, unknownWhy] = ["unknown", "a turn is running, but no Codex holds it"];
      if (queued[r.id] && fs.existsSync(r.rollout_path) && turnsSince(r.rollout_path, queued[r.id]).started) markQueued(r.id, null);
      if (turns.has(r.id)) [state, unknownWhy] = ["working", undefined];
      // ChatGPT Desktop takes a queued message for a thread it holds or nobody holds; `codex exec resume` only where
      // nobody holds it and ChatGPT Desktop isn't running. A thread another Codex holds is never routed elsewhere.
      const route = where === "desktop" || (where === "saved" && desk) ? "queue" : where === "saved" ? "exec" : null;
      let can = [];
      if (route && !turns.has(r.id) && state !== "unknown" && !(route === "exec" && queued[r.id]))
        can = state === "idle" ? ["send", "wake"] : route === "queue" && state === "working" ? ["send"] : [];
      return { id: r.id, kind: "codex", where, title: cut(r.name || r.title || ""), folder: r.cwd || "", state, updated: Number(r.updated_at) || 0, can, route, desk, holder, rollout: r.rollout_path, unknownWhy };
    });
  return { sessions, missing };
}

/** Every session, the running first; and what couldn't be read. Codex is read first, then Claude. */
function listing() {
  const codex = codexThreads(), claude = claudeSessions();
  const all = [...claude.sessions, ...codex.sessions];
  const rank = (s) => (s.state === "working" ? 0 : s.state === "idle" ? 1 : s.state === "unknown" ? 2 : 3);
  all.sort((a, b) => rank(a) - rank(b) || b.updated - a.updated);
  const missing = Object.fromEntries(Object.entries({ codex: codex.missing, claude: claude.missing }).filter(([, v]) => v));
  return { sessions: all.slice(0, MOST_SESSIONS), missing };
}
/** A session as the panel gets it: no pids, paths or reasons kept for the host's own use. */
const shown = ({ id, kind, where, title, folder, state, updated, can }) => ({ id, kind, where, title, folder, state, updated, can });
const stateOf = (extra = {}) => {
  const { sessions, missing } = listing();
  return { host: NAME, at: nowS(), sessions: sessions.map(shown), ...(Object.keys(missing).length ? { missing } : {}), ...extra };
};

// ---- Doing: a turn in a session, with the owner's words or the waker's fixed line ----

/** The host's own turns in progress, by session id: never two at once. */
const turns = new Map();

/** Runs a program, its output read and dropped (it may hold the session's words); stopped after `minutes`. */
function run(command, args, cwd, then, minutes = 30) {
  const p = spawn(command, args, { cwd, env: process.env, stdio: ["ignore", "pipe", "pipe"] });
  p.stdout.resume();
  p.stderr.resume();
  const stop = setTimeout(() => p.kill("SIGTERM"), minutes * MINUTE);
  let over = false;
  const done = (code) => {
    if (over) return;
    over = true;
    clearTimeout(stop);
    then(code);
  };
  p.on("error", (e) => done(e.code ?? "could not start"));
  p.on("exit", (code, signal) => done(code ?? signal));
  return p;
}
const runP = (command, args, cwd) => new Promise((ok) => run(command, args, cwd, ok, 5));

/** Looks again, right before anything starts: why the session is no longer as listed, or null. */
function changedSince(s) {
  if (s.kind === "claude") {
    const { running, known } = claudeRunning();
    if (!known) return "its state can't be told now";
    return running.has(s.id) ? "it was opened just now: send there, or through its Sessions channel" : null;
  }
  const held = lockHolders();
  const no = noLockEvidence(held);
  if (no) return `its state can't be told now (${no})`;
  if (holderOf(s.id, held) !== s.holder || desktopPid() !== s.desk) return "it changed hands just now: list again";
  return null;
}

/** Follows a queued message in the thread's rollout: says when it starts and when it ends. */
function follow(s, since, tell) {
  let saidStart = false;
  const t = setInterval(() => {
    let seen = {};
    try {
      seen = turnsSince(s.rollout, since);
    } catch {}
    if (seen.started && !saidStart) {
      saidStart = true;
      markQueued(s.id, null);
      tell({ ok: true, how: "queue", delivery: "started" });
    }
    if (seen.ended) {
      clearInterval(t);
      tell(seen.aborted ? { ok: false, how: "queue", delivery: "stopped", why: "the turn was stopped" } : { ok: true, how: "queue", delivery: "completed" });
    } else if (!saidStart && Date.now() - since > 5 * MINUTE) {
      clearInterval(t);
      tell({ ok: true, how: "queue", delivery: "queued", why: "not started within 5 minutes: it waits in ChatGPT Desktop's queue" });
    } else if (Date.now() - since > 35 * MINUTE) clearInterval(t);
  }, 1000);
}

/** Starts a turn in session `s` with `text`. Resolves with the first result (queued or started); `tell` gets the
 *  later ones (started, completed). Nothing is ever sent a second way after a queue that may have taken it. */
async function turn(s, text, verb, tell) {
  const changed = changedSince(s);
  if (changed) return { ok: false, why: changed };
  const folder = s.folder && fs.existsSync(s.folder) ? s.folder : HOME;
  const started = Date.now();
  if (s.kind === "claude" || s.route === "exec") {
    const how = s.kind === "claude" ? "resume" : "exec";
    turns.set(s.id, started);
    const [command, args] = s.kind === "claude" ? [CLAUDE, ["--resume", s.id, "-p", text]] : [CODEX, ["exec", "resume", s.id, text]];
    run(command, args, folder, (exit) => {
      turns.delete(s.id);
      line({ verb, session: s.id, kind: s.kind, how, exit, seconds: Math.round((Date.now() - started) / 100) / 10 });
      tell(exit === 0 ? { ok: true, how, delivery: "completed" } : { ok: false, how, delivery: "failed", why: `the turn ended with ${exit}` });
    });
    return { ok: true, how, delivery: "started" };
  }
  turns.set(s.id, started);
  const queue = await runP(CODEX, ["queue", "--thread", s.id, "--message", text], HOME);
  markQueued(s.id, started);
  if (queue !== 0) {
    turns.delete(s.id);
    line({ verb, session: s.id, kind: s.kind, how: "queue", queue });
    return { ok: false, how: "queue", delivery: "unknown", why: `codex queue failed (${queue}); it may still be queued, so it is not sent another way` };
  }
  let link = null, why;
  // A thread ChatGPT Desktop holds takes its queue itself. One it doesn't is opened by the wake link, on the
  // versions the link was seen to work on.
  if (s.where !== "desktop") {
    if (!WAKE_LINK.includes(DESKTOP_VERSION ?? ""))
      why = `queued; the wake link isn't known to work on ChatGPT Desktop's codex ${DESKTOP_VERSION ?? "(version unknown)"}, so it runs when the thread is next opened there`;
    else {
      link = await runP("xdg-open", [`codex://threads/wake/${s.id}`], HOME);
      if (link !== 0) why = `queued, but the wake link failed (${link}): it runs when the thread is next opened`;
    }
  }
  turns.delete(s.id);
  line({ verb, session: s.id, kind: s.kind, how: "queue", queue, link });
  follow(s, started, tell);
  return { ok: true, how: "queue", delivery: "queued", ...(why ? { why } : {}) };
}

// ---- Commands ----

function whyNot(s, verb) {
  if (turns.has(s.id)) return "it is already taking a turn from you";
  if (s.state === "unknown") return `its state can't be told now (${s.unknownWhy ?? "unknown"}): nothing is sent until it can`;
  if (s.kind === "claude" && s.where === "app") return "held by the Claude app: send there, or through its Sessions channel";
  if (s.kind === "claude") return "open in a running Claude Code: send there, or through its Sessions channel";
  if (s.where === "cli") return "another Codex holds it, not ChatGPT Desktop: send there";
  if (s.route === "exec" && queued[s.id]) return "a message is still queued for it in ChatGPT Desktop, which isn't running: nothing is sent another way meanwhile";
  if (verb === "wake" && s.state !== "idle") return `it is ${s.state}: a wake is only for an idle session`;
  return "not now";
}

async function obey(verb, content, tell) {
  if (!BUILT.has(verb)) return { verb: "result", content: { ok: false, why: `${verb} is not built yet (phase 3)` } };
  if (verb === "list") return { verb: "state", content: stateOf() };
  const id = content.session;
  if (typeof id !== "string" || !UUID.test(id)) return { verb: "result", content: { ok: false, why: "no session named" } };
  const s = listing().sessions.find((x) => x.id === id);
  if (!s) return { verb: "result", content: { ok: false, why: `no such session on ${NAME}` } };
  if (!s.can.includes(verb)) return { verb: "result", content: { ok: false, why: whyNot(s, verb) } };
  const text = verb === "wake" ? WAKE_PROMPT : content.text;
  if (typeof text !== "string" || !text.trim() || text.length > MOST_TEXT) return { verb: "result", content: { ok: false, why: `send needs text, at most ${MOST_TEXT} characters` } };
  return { verb: "result", content: await turn(s, text, verb, tell) };
}

const conns = [];
async function say(to, verb, content, answers) {
  let { wrap } = message(key.sk, to, verb, content, { answers });
  if (JSON.stringify(wrap).length > MOST_BYTES && verb === "state") {
    // Too big for a public relay: fewer sessions, said so.
    const fewer = { ...content, sessions: content.sessions.slice(0, 20), cut: true };
    ({ wrap } = message(key.sk, to, verb, fewer, { answers }));
  }
  const took = await Promise.all(conns.map((c) => c.publish(wrap)));
  return took.filter((t) => t === true).length;
}

const wrapsSeen = new Set();
async function onWrap(wrap) {
  if (!wrap?.id || wrapsSeen.has(wrap.id)) return;
  wrapsSeen.add(wrap.id);
  if (wrapsSeen.size > 5000) wrapsSeen.delete(wrapsSeen.values().next().value);
  const got = openMessage(wrap, { sk: key.sk, me: key.me });
  // Wraps that aren't ours to open, or not this kind, are passed by quietly: the relay serves other conversations too.
  if (got.drop) return got.drop === "another kind" || got.drop === "unopened" ? undefined : line({ dropped: got.drop });
  const { rumor, content } = got;
  const verb = verbOf(rumor), nonce = nonceOf(rumor);
  if (seen[rumor.id] || (nonce && seen[`n:${nonce}`])) return; // a copy, from another relay or a replay: once is enough
  const refuse = (why) => line({ from: short(rumor.pubkey), verb, refused: why });
  if (!OWNERS.has(rumor.pubkey)) return refuse("not an owner's key");
  if (!fresh(rumor)) return refuse("its time is not now");
  if (!nonce || !/^[0-9a-f]{32}$/.test(nonce)) return refuse("no one-time number");
  if (!COMMANDS.has(verb)) return refuse("not a verb a host takes");
  remember(rumor.id, `n:${nonce}`);
  // Later results (started, completed) answer the same command, after the first.
  const later = [];
  let first = false;
  const tell = async (c) => {
    if (!first) return void later.push(c);
    const n = await say(rumor.pubkey, "result", c, rumor.id);
    line({ from: short(rumor.pubkey), verb, session: content.session, ok: c.ok, how: c.how, delivery: c.delivery, why: c.why, answeredOn: n });
  };
  let reply;
  try {
    reply = await obey(verb, content, tell);
  } catch (e) {
    reply = { verb: "result", content: { ok: false, why: `the host could not: ${e.message}` } };
  }
  const on = await say(rumor.pubkey, reply.verb, reply.content, rumor.id);
  first = true;
  for (const c of later.splice(0)) await tell(c);
  line({ from: short(rumor.pubkey), verb, session: content.session, ok: reply.verb === "state" ? true : reply.content.ok, how: reply.content.how, delivery: reply.content.delivery, why: reply.content.why, sessions: reply.content.sessions?.length, answeredOn: on });
}

// Once, when it starts: its list, to each owner, so his panel knows this computer is back.
let announced = false;
const announce = () => {
  if (announced) return;
  announced = true;
  setTimeout(async () => {
    const state = stateOf({ started: true });
    for (const o of OWNERS) await say(o, "state", state);
    line({ announced: OWNERS.size, sessions: state.sessions.length });
  }, 1000);
};
for (const url of relays)
  conns.push(
    connectThread({
      url,
      sk: key.sk,
      since: nowS() - WRAP_EARLY,
      log: (...x) => log(`${url}:`, ...x),
      onEvent: (w) => void onWrap(w),
      onSignedIn: announce,
      openWithoutSignInMs: 3000,
    }),
  );

// ---- The waker, beside it ----

if (cfg.waker) {
  const w = spawn(process.execPath, [...process.execArgv, path.join(HERE, "waker.mjs"), "--config", cfg.waker], { stdio: ["ignore", "ignore", "inherit"], env: process.env });
  w.on("exit", (code) => log(`the waker stopped (${code}); the host goes on`));
}

log(`host "${NAME}" as ${npubEncode(key.me)} on ${relays.length} relay(s), obeying ${OWNERS.size} key(s); log ${LOG_FILE}`);
