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

// The wake link (D323) is ChatGPT Desktop's own, and may change with it: used only on versions it was seen to work on
// (0.177.3 in D323; 0.178.0-alpha.5 on 2026-12-15, D327).
const WAKE_LINK = cfg.wakeLinkVersions ?? ["0.177.3", "0.178.0-alpha.5"];
if (!Array.isArray(WAKE_LINK) || !WAKE_LINK.every((v) => typeof v === "string" && /^[\w.+-]+$/.test(v))) fail("wakeLinkVersions: a list of codex versions");

const key = loadKey(cfg.key ?? path.join(DIR, "host.key"));
if (OWNERS.has(key.me)) fail("the host's key is one of the owners': never used");
// Only after every check that can refuse the start: a host that won't start runs no program at all (D328).
const DESKTOP_VERSION = /(\d+\.\d+\.\d+[\w.+-]*)/.exec(spawnSync(CODEX, ["--version"], { encoding: "utf8", timeout: 10000 }).stdout ?? "")?.[1] ?? null;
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
/** The first `bytes` of a JSON-lines file, parsed (the last, partial line dropped). */
function headLines(file, bytes = 64 * 1024) {
  const fd = fs.openSync(file, "r");
  try {
    const buf = Buffer.alloc(bytes);
    const n = fs.readSync(fd, buf, 0, bytes, 0);
    const lines = buf.subarray(0, n).toString("utf8").split("\n");
    if (n === bytes) lines.pop();
    return lines.flatMap((l) => {
      try {
        return l.trim() ? [JSON.parse(l)] : [];
      } catch {
        return [];
      }
    });
  } finally {
    fs.closeSync(fd);
  }
}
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
    const lines = tailLines(f);
    for (const e of lines) {
      if (e.type === "custom-title" && e.customTitle) title = e.customTitle;
      if (e.cwd) folder = e.cwd;
      if (e.entrypoint === "claude-desktop") app = true;
    }
    // A long transcript's title may be only near its start.
    if (!title)
      for (const e of headLines(f)) {
        if (e.type === "custom-title" && e.customTitle) title = e.customTitle;
        if (!folder && e.cwd) folder = e.cwd;
        if (e.entrypoint === "claude-desktop") app = true;
      }
    const run = running.get(id);
    if (run?.entrypoint === "claude-desktop") app = true;
    const where = !known ? "unknown" : app ? "app" : run ? "terminal" : "saved";
    // "asks" only on a sign that can't mislead: a running session whose question to the owner (AskUserQuestion, or a
    // plan to approve) has no answer yet. A permission prompt looks like a tool still running, so it isn't "asks".
    const state = !known ? "unknown" : run ? (asking(lines) ? "asks" : run.status === "busy" ? "working" : "idle") : "stopped";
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
      file: f,
    });
  }
  return { sessions: out, missing: known ? undefined : "which Claude sessions are running can't be told now" };
}

/** Claude Code's tools that ask the owner and wait: a question, or a plan to approve. */
const ASKING_TOOLS = new Set(["AskUserQuestion", "ExitPlanMode"]);
/** The newest question in a transcript's lines that has no answer yet, as its tool_use block; or null. */
function asking(lines) {
  const asked = new Map();
  for (const e of lines) {
    const c = e.message?.content;
    if (!Array.isArray(c)) continue;
    for (const b of c) {
      if (b?.type === "tool_use" && ASKING_TOOLS.has(b.name)) asked.set(b.id, b);
      else if (b?.type === "tool_result") asked.delete(b.tool_use_id);
    }
  }
  return [...asked.values()].at(-1) ?? null;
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
  const rank = (s) => ({ asks: 0, working: 1, idle: 2, unknown: 3 })[s.state] ?? 4;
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

// ---- Reading a session's latest messages (`open`): read only, the newest first to stay, sealed to the asker alone ----

/** Entries kept in `messages`, and the most of one entry's words before it is cut (saying how much). */
const MOST_ENTRIES = 20;
const MOST_WORDS = 8000;
const STEP = 160;
const words = (s) => {
  const t = String(s ?? "");
  return t.length > MOST_WORDS ? { words: t.slice(0, MOST_WORDS), cut: t.length - MOST_WORDS } : { words: t };
};
const brief = (s) => {
  const t = String(s ?? "").replace(/\s+/g, " ").trim();
  return t.length > STEP ? t.slice(0, STEP - 1) + "…" : t;
};
/** One line for a tool call: its name, and the one argument that says what it did. */
function stepOf(name, input) {
  let i = input;
  if (typeof i === "string")
    try {
      i = JSON.parse(i);
    } catch {
      return brief(`${name}: ${i}`);
    }
  const what = i && typeof i === "object" ? (i.command ?? i.cmd ?? i.file_path ?? i.path ?? i.pattern ?? i.url ?? i.query ?? i.description ?? i.prompt) : undefined;
  return brief(what === undefined ? name : `${name}: ${Array.isArray(what) ? what.join(" ") : what}`);
}

/** Claude Code's transcript as entries: what was typed or sent in ("user"), and each agent reply with its steps. */
function claudeEntries(file) {
  const lines = tailLines(file);
  const out = [];
  let agent = null;
  const flush = () => agent && (agent.words || agent.steps.length) && out.push(agent);
  for (const e of lines) {
    if (e.isMeta || e.isSidechain) continue;
    const c = e.message?.content;
    if (e.type === "user") {
      const blocks = typeof c === "string" ? [{ type: "text", text: c }] : Array.isArray(c) ? c : [];
      const typed = blocks.filter((b) => b?.type === "text").map((b) => b.text).join("\n");
      if (!typed || blocks.some((b) => b?.type === "tool_result")) continue;
      flush();
      agent = null;
      out.push({ who: "user", at: e.timestamp, ...words(typed) });
    } else if (e.type === "assistant" && Array.isArray(c)) {
      agent ??= { who: "agent", at: e.timestamp, words: "", steps: [] };
      for (const b of c) {
        if (b?.type === "text" && b.text) agent.words += (agent.words ? "\n\n" : "") + b.text;
        else if (b?.type === "tool_use") agent.steps.push(stepOf(b.name, b.input));
      }
    }
  }
  flush();
  for (const x of out) if (x.who === "agent") Object.assign(x, words(x.words));
  const q = asking(lines);
  if (q) {
    const last = out.findLast((x) => x.who === "agent") ?? (out.push({ who: "agent", words: "", steps: [] }), out.at(-1));
    last.asks =
      q.name === "ExitPlanMode"
        ? { kind: "plan", ...words(q.input?.plan) }
        : { kind: "question", questions: (q.input?.questions ?? []).map((x) => ({ question: String(x.question ?? ""), options: (x.options ?? []).map((o) => String(o.label ?? o)) })) };
  }
  return out;
}

/** A Codex rollout as entries: the items it recorded as done (each typed message, agent message and tool call); for
 *  a rollout without them, its messages. Codex's own context (instructions, environment) isn't shown. */
function codexEntries(file) {
  const lines = tailLines(file);
  const out = [];
  let agent = null;
  const user = (text, at) => {
    agent = null;
    out.push({ who: "user", at, ...words(text) });
  };
  const toAgent = (at) => (agent ??= (out.push({ who: "agent", at, words: "", steps: [] }), out.at(-1)));
  const items = lines.filter((e) => e.type === "event_msg" && e.payload?.type === "item_completed" && e.payload.item);
  if (items.length)
    for (const e of items) {
      const it = e.payload.item;
      const text = (it.content ?? []).map((b) => b?.text ?? "").join("\n");
      if (it.type === "UserMessage") user(text, e.timestamp);
      else if (it.type === "AgentMessage") toAgent(e.timestamp).words += (agent.words ? "\n\n" : "") + text;
      else if (it.type === "Reasoning") continue;
      else toAgent(e.timestamp).steps.push(stepOf(it.tool ? `${it.server ?? ""}${it.server ? "." : ""}${it.tool}` : it.type, it.arguments ?? it.command ?? it.changes));
    }
  else
    for (const e of lines) {
      if (e.type !== "response_item") continue;
      const p = e.payload ?? {};
      const text = (p.content ?? []).map((b) => b?.text ?? "").join("\n");
      if (p.type === "message" && p.role === "user" && !/^\s*</.test(text)) user(text, e.timestamp);
      else if (p.type === "message" && p.role === "assistant" && text) toAgent(e.timestamp).words += (agent.words ? "\n\n" : "") + text;
      else if (/(function|custom_tool|local_shell)_call$/.test(p.type ?? "")) toAgent(e.timestamp).steps.push(stepOf(p.name ?? p.type, p.arguments ?? p.input ?? p.action?.command));
    }
  for (const x of out) if (x.who === "agent") Object.assign(x, words(x.words));
  return out;
}

/** `messages` for a session: its newest entries, as many as fit in one wrap to `to`. */
function messagesOf(s, to) {
  let entries = [];
  try {
    entries = s.kind === "claude" ? claudeEntries(s.file) : codexEntries(s.rollout);
  } catch (e) {
    return { session: s.id, at: nowS(), state: s.state, turns: [], why: `its record can't be read now (${e.code ?? e.message})` };
  }
  let keep = entries.slice(-MOST_ENTRIES);
  const content = () => ({ session: s.id, at: nowS(), state: s.state, turns: keep, ...(keep.length < entries.length ? { earlier: entries.length - keep.length } : {}) });
  while (keep.length > 1 && JSON.stringify(message(key.sk, to, "messages", content()).wrap).length > MOST_BYTES) keep = keep.slice(1);
  return content();
}

/** Open sessions being followed, by owner and session: when to stop, and the file's size when last sent. */
const watching = new Map();
const MOST_WATCHED = 8;
function watch(owner, s, seconds, send) {
  const k = `${owner}:${s.id}`;
  const file = s.kind === "claude" ? s.file : s.rollout;
  clearInterval(watching.get(k)?.timer);
  let last = sizeOf(file), sentAt = Date.now();
  const until = Date.now() + seconds * 1000;
  const timer = setInterval(() => {
    if (Date.now() > until) return clearInterval(timer), watching.delete(k);
    const now = sizeOf(file);
    if (now === last || Date.now() - sentAt < 5000) return;
    last = now;
    sentAt = Date.now();
    const fresh = listing().sessions.find((x) => x.id === s.id) ?? s;
    send(messagesOf(fresh, owner));
  }, 1000);
  watching.set(k, { timer });
  while (watching.size > MOST_WATCHED) {
    const [first, w] = watching.entries().next().value;
    clearInterval(w.timer);
    watching.delete(first);
  }
}
function sizeOf(file) {
  try {
    const st = fs.statSync(file);
    return `${st.size}:${st.mtimeMs}`;
  } catch {
    return null;
  }
}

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

async function obey(verb, content, tell, from) {
  if (!BUILT.has(verb)) return { verb: "result", content: { ok: false, why: `${verb} is not built yet (phase 3)` } };
  if (verb === "list") return { verb: "state", content: stateOf() };
  const id = content.session;
  if (typeof id !== "string" || !UUID.test(id)) return { verb: "result", content: { ok: false, why: "no session named" } };
  const s = listing().sessions.find((x) => x.id === id);
  if (!s) return { verb: "result", content: { ok: false, why: `no such session on ${NAME}` } };
  if (verb === "open") {
    // Read only, and only to the key that asked: its latest messages now, and again as they change, for `for` seconds.
    const seconds = Math.min(600, Math.max(30, Number(content.for) || 300));
    watch(from, s, seconds, (c) => tell(c, "messages"));
    return { verb: "messages", content: messagesOf(s, from) };
  }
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
  const tell = async (c, as = "result") => {
    if (!first) return void later.push([c, as]);
    const n = await say(rumor.pubkey, as, c, rumor.id);
    line({ from: short(rumor.pubkey), verb, session: content.session, ...(as === "messages" ? { messages: c.turns.length } : { ok: c.ok, how: c.how, delivery: c.delivery, why: c.why }), answeredOn: n });
  };
  let reply;
  try {
    reply = await obey(verb, content, tell, rumor.pubkey);
  } catch (e) {
    reply = { verb: "result", content: { ok: false, why: `the host could not: ${e.message}` } };
  }
  const on = await say(rumor.pubkey, reply.verb, reply.content, rumor.id);
  first = true;
  for (const [c, as] of later.splice(0)) await tell(c, as);
  line({ from: short(rumor.pubkey), verb, session: content.session, ok: reply.verb === "result" ? reply.content.ok : true, messages: reply.content.turns?.length, how: reply.content.how, delivery: reply.content.delivery, why: reply.content.why, sessions: reply.content.sessions?.length, answeredOn: on });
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
