// For the waker's proof (D322, D323) alone: stand-ins for the programs the waker starts. No model, no desktop.
//   stand-in-agent.mjs codex queue --thread <id> --message <prompt>      ChatGPT Desktop's `codex queue`: keeps it
//   stand-in-agent.mjs xdg-open codex://threads/wake/<id>                hands the link to the desktop stand-in, which
//                                                                        runs what is queued as a turn, trigger "queue"
//   stand-in-agent.mjs claude --resume <id> [--allowedTools …] -p <prompt>
//   stand-in-agent.mjs claude agents --json                              the running sessions, from its sessions folder
//   stand-in-agent.mjs codex exec resume <id> <prompt>                   a turn in a thread nobody holds
//   stand-in-agent.mjs codex --version                                  NSWP_STANDIN_CODEX_VERSION, else 0.177.3
//   stand-in-agent.mjs notify-send <options and text>
// Each writes down how it was called. A turn does what an agent woken by the prompt would: starts its mailbox (sealed,
// over MCP), reads, and answers each message; with no mailbox settings for the session, the call is the whole turn.
//   NSWP_STANDIN_DIR   the proof's folder: <id>.json is the agent's mailbox settings; calls.jsonl gets each call;
//                      <id>.lazy makes a turn read nothing (so its messages stay unread); <id>.noqueue makes the queue
//                      fail; <id>.nolink makes the link fail; <id>.silent makes the desktop take the link and do nothing;
//                      <id>.loaded: the desktop holds the thread, so it takes what is queued without the link.
//                      For the hosts' proof, changes between a host's listing and its send: `grab` (a lock file's path)
//                      makes the next `claude agents` take that lock, as another Codex would; <id>.startsnext makes
//                      the second `claude agents` after it list that session as running
//   CODEX_HOME         where the desktop stand-in finds the thread's file, to write the turn into
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DIR = process.env.NSWP_STANDIN_DIR;
const [as, ...args] = process.argv.slice(2);
const has = (id, what) => fs.existsSync(path.join(DIR, `${id}.${what}`));
const call = (o) => fs.appendFileSync(path.join(DIR, "calls.jsonl"), JSON.stringify({ ...o, args, cwd: process.cwd(), at: Date.now() }) + "\n");
const after = (flag) => args[args.indexOf(flag) + 1];

if (as === "notify-send") {
  call({ step: "notify" });
  process.exit(0);
}
if (as === "codex" && args[0] === "exec" && args[1] === "resume") {
  call({ kind: "codex", step: "turn", how: "exec", id: args[2], prompt: args[3] });
  await turn(args[2]);
  process.exit(0);
}
if (as === "codex" && args[0] === "--version") {
  console.log(`codex-cli ${process.env.NSWP_STANDIN_CODEX_VERSION || "0.177.3"}`);
  process.exit(0);
}
if (as === "claude" && args[0] === "agents") {
  // As `claude agents --json` prints them: the sessions whose process is alive.
  const dir = path.join(process.env.CLAUDE_CONFIG_DIR, "sessions");
  const out = [];
  const grab = path.join(DIR, "grab");
  if (fs.existsSync(grab)) {
    const lock = fs.readFileSync(grab, "utf8").trim();
    fs.rmSync(grab);
    const g = spawn("flock", ["-x", lock, "sleep", "60"], { detached: true, stdio: "ignore" });
    g.unref();
    fs.writeFileSync(path.join(DIR, "grabbed.pid"), String(g.pid));
    const ino = String(fs.statSync(lock).ino);
    for (let i = 0; i < 100 && !fs.readFileSync("/proc/locks", "utf8").includes(`:${ino} `); i++) await new Promise((r) => setTimeout(r, 20));
  }
  for (const n of fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((x) => x.endsWith(".startsnext")) : []) {
    const f = path.join(DIR, n), calls = Number(fs.readFileSync(f, "utf8") || 0) + 1;
    fs.writeFileSync(f, String(calls));
    if (calls >= 2) out.push({ cwd: process.cwd(), kind: "interactive", name: "opened", pid: process.pid, sessionId: n.replace(/\.startsnext$/, ""), startedAt: 0, status: "idle" });
  }
  for (const n of fs.existsSync(dir) ? fs.readdirSync(dir) : []) {
    const s = JSON.parse(fs.readFileSync(path.join(dir, n), "utf8"));
    try {
      process.kill(s.pid, 0);
      out.push({ cwd: s.cwd, kind: "interactive", name: s.name, pid: s.pid, sessionId: s.sessionId, startedAt: 0, status: s.status });
    } catch {}
  }
  console.log(JSON.stringify(out));
  process.exit(0);
}
if (as === "codex") {
  const id = after("--thread"), prompt = after("--message");
  call({ kind: "codex", step: "queue", id, prompt });
  if (args[0] !== "queue" || has(id, "noqueue")) process.exit(1);
  fs.appendFileSync(path.join(DIR, `${id}.queue`), JSON.stringify({ prompt }) + "\n");
  if (has(id, "loaded")) spawn(process.execPath, [...process.execArgv, process.argv[1], "desktop", id], { detached: true, stdio: "ignore" }).unref();
  process.exit(0);
}
if (as === "claude") {
  const id = after("--resume");
  call({ kind: "claude", step: "turn", id, prompt: after("-p") });
  await turn(id);
  process.exit(0);
}
if (as === "xdg-open") {
  // xdg-open hands the link to the running app and returns: the desktop's work goes on in its own process.
  const id = /^codex:\/\/threads\/wake\/([0-9a-f-]{36})$/.exec(args[0] ?? "")?.[1];
  call({ step: "wake", id });
  if (!id || has(id, "nolink")) process.exit(3);
  spawn(process.execPath, [...process.execArgv, process.argv[1], "desktop", id], { detached: true, stdio: "ignore" }).unref();
  process.exit(0);
}
if (as === "desktop") {
  const id = args[0];
  const queued = path.join(DIR, `${id}.queue`);
  if (has(id, "silent") || !fs.existsSync(queued)) process.exit(0);
  const prompts = fs.readFileSync(queued, "utf8").trim().split("\n").map((l) => JSON.parse(l).prompt);
  fs.rmSync(queued);
  const file = rolloutOf(path.join(process.env.CODEX_HOME, "sessions"), id);
  const event = (type, extra = {}) =>
    fs.appendFileSync(file, JSON.stringify({ timestamp: new Date().toISOString(), type: "event_msg", payload: { type, turn_id: "q", ...extra } }) + "\n");
  event("task_started", { turn_attribution: { turn_trigger: "queue" } });
  call({ kind: "codex", step: "turn", id, prompt: prompts.at(-1) });
  await turn(id);
  event("task_complete");
  process.exit(0);
}
process.exit(64);

function rolloutOf(dir, id) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) {
      const found = rolloutOf(f, id);
      if (found) return found;
    } else if (e.name.endsWith(`-${id}.jsonl`)) return f;
  }
  return null;
}

/** A woken agent's turn: read through its mailbox, answer each message. */
async function turn(id) {
  if (has(id, "lazy") || !has(id, "json")) return;
  const env = JSON.parse(fs.readFileSync(path.join(DIR, `${id}.json`), "utf8"));
  const p = spawn(process.execPath, ["--import", path.join(HERE, "seal.mjs"), path.join(HERE, "mailbox.mjs")], {
    env: { PATH: process.env.PATH, HOME: process.env.HOME, ...(process.env.NSWP_SEAL_EXEC ? { NSWP_SEAL_EXEC: process.env.NSWP_SEAL_EXEC } : {}), ...env },
    stdio: ["pipe", "pipe", "pipe"],
  });
  p.stderr.on("data", (d) => fs.appendFileSync(path.join(DIR, "stand-in-err.log"), d));
  const answers = new Map();
  let buf = "", n = 0;
  p.stdout.on("data", (d) => {
    buf += d;
    let nl;
    while ((nl = buf.indexOf("\n")) >= 0) {
      const m = JSON.parse(buf.slice(0, nl));
      buf = buf.slice(nl + 1);
      answers.get(m.id)?.(m);
    }
  });
  const ask = (method, params) =>
    new Promise((ok) => {
      const i = ++n;
      answers.set(i, ok);
      p.stdin.write(JSON.stringify({ jsonrpc: "2.0", id: i, method, params }) + "\n");
    });
  await ask("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: `stand-in ${as}`, version: "0" } });
  p.stdin.write(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }) + "\n");
  const read = (await ask("tools/call", { name: "read_messages", arguments: {} })).result.content[0].text;
  for (const m of read.matchAll(/\n {2}id: ([0-9a-f]{64})/g))
    await ask("tools/call", { name: "send_message", arguments: { reply_to: m[1], text: `${env.NSWP_SESSIONS_NAME} was woken and read it` } });
  p.kill();
}
