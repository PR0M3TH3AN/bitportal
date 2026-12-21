// BitPortal Agents in the shell's menu, over the room, against the real hosts of nswp-agents (trials/stand-ins/agents,
// pinned and unchanged), sealed. Every press a real one: the mouse at a place on the screen, and the keyboard.
//   - Agents asks once to seal messages to the visitor's computers, and a computer is added by its npub, typed;
//   - its relay wants them signed in (NIP-42): while their signer won't sign that, the computer says so; once it does
//     (the signer here signs it once the trial says to: the change asked of BitLogin), the computer and its sessions
//     come up: a saved Claude session, one the Claude app holds, and a Codex thread;
//   - a session opens as a conversation; words typed there reach that session as typed, and how it went is shown, as
//     the host says it: started, then finished; a session the app holds says it can't be written to from here;
//   - Working shows only what is working; Forget takes the computer away.
//
// What is real: this checkout's build (trials/served.mjs), the kit, a real Chrome, every press; nswp-agents' host and
// relay, run here as the owner would run them, with its stand-ins for Claude Code and Codex. Made up: the visitor's key
// (a stand-in for BitLogin's signer, which signs and opens only what BitPortal asked for), their sessions, and the
// relay's address (the relay itself runs on this machine; the browser reaches it through the trial).
//
//   npm run build && npm run trial -- trials/agents.mjs
import { spawn, execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

import { createHash } from "node:crypto";
const HERE = path.dirname(fileURLToPath(import.meta.url));
// Set AGENTS_CHECKOUT to a trusted local nswp-agents checkout to exercise
// the matching development runner. The pinned compatibility run stays the default.
const runner = process.env.AGENTS_CHECKOUT;
const interactionTrial = process.argv.includes("--interactions");
const projectTrial = interactionTrial || (!!runner && process.argv.includes("--panel-resume"));
if (interactionTrial && !runner) throw Error("Use the matching local runner to test pending requests.");
const HOSTS = path.join(HERE, "stand-ins", "agents");
await import(path.join(HOSTS, "nostr-tools.mjs"));
const { startRelay } = await import(path.join(HOSTS, "relay.mjs"));
const { loadKey } = await import(path.join(HOSTS, "thread.mjs"));
const { WAKE_PROMPT } = await import(path.join(HOSTS, "agents-format.mjs"));
process.emitWarning = ((emit) => (w, ...r) => (String(w).includes("SQLite") ? undefined : emit.call(process, w, ...r)))(process.emitWarning);
const { DatabaseSync } = await import("node:sqlite");

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const RELAY = "wss://relay.agents.test";
const DIST = path.join(HERE, "..", "dist");
if (!fs.existsSync(path.join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const CORE = path.join(HERE, "..", "vendor", "nswp", "nswp-core.js");
const core = await import(CORE);

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("agents: over eight minutes, stopped");
  process.exit(2);
}, 8 * 60 * 1000).unref();

// ---- The visitor, their computer, its sessions, its host and its relay: as nswp-agents' own proof makes them ----
const OUT = fs.mkdtempSync(path.join(os.tmpdir(), "bitportal-agents-"));
const mk = (...p) => (fs.mkdirSync(path.join(OUT, ...p), { recursive: true }), path.join(OUT, ...p));
const line = (o) => JSON.stringify(o) + "\n";
const iso = (ms = Date.now()) => new Date(ms).toISOString();
const nowS = () => Math.floor(Date.now() / 1000);
const OWNER_KEY = new Uint8Array(32).fill(31);
const OWNER = core.getPublicKey(OWNER_KEY);
const RELAY_KEYS = mk("relay-keys");
const relay = await startRelay({ port: 0, owners: [core.encodeNpub(OWNER)], sessionsDir: RELAY_KEYS, urls: [RELAY] });
const STANDIN = mk("stand-in");
const ids = { saved: "a1111111-1111-4111-8111-111111111111", app: "a2222222-2222-4222-8222-222222222222", ask: "a3333333-3333-4333-8333-333333333333", cx: "a4444444-4444-4444-8444-444444444444" };
const titles = { saved: "Saved: the menu text", app: "App: lighting pass", ask: "Terminal: door art", cx: "Codex: door art for the Cathedral entrance and the surrounding stained glass windows" };
const home = mk("laptop");
const bin = mk("laptop", "bin");
for (const b of ["codex", "claude", "xdg-open", "notify-send"])
  fs.writeFileSync(path.join(bin, b), `#!/bin/sh\nexec "${process.execPath}" --import "${path.join(HOSTS, "seal.mjs")}" "${interactionTrial ? path.join(runner,"sessions-channel","stand-in-agent.mjs") : path.join(HOSTS, "stand-in-agent.mjs")}" ${b} "$@"\n`, { mode: 0o755 });
const conf = mk("laptop", ".config", "nswp-sessions");
const hostKey = loadKey(path.join(conf, "host.key"));
const HOST = hostKey.me;
fs.writeFileSync(path.join(RELAY_KEYS, "host-laptop.key.npub"), core.encodeNpub(HOST) + "\n");
const config = path.join(conf, "host.json");
fs.writeFileSync(config, JSON.stringify({ name: "laptop", claudeInbox: true, turnModels: { claude: ["small", "large"] }, owners: [core.encodeNpub(OWNER)], relays: [relay.url], claude: path.join(bin, "claude"), codex: path.join(bin, "codex") }));
if (projectTrial) {
  const project=mk("laptop","GitHub","Cathedral");
  const git=(...args)=>execFileSync("/usr/bin/git",args,{cwd:project,env:{HOME:home,GIT_CONFIG_NOSYSTEM:"1",PATH:"/usr/bin:/bin"}});
  git("init","-q","-b","main");
  git("-c","user.name=Trial","-c","user.email=trial@example.invalid","commit","--allow-empty","-qm","Initial");
  if (interactionTrial) fs.writeFileSync(path.join(STANDIN,"start.interaction"),"");
  fs.writeFileSync(config,JSON.stringify({...JSON.parse(fs.readFileSync(config,"utf8")),
    startIn:[path.dirname(project)],git:"/usr/bin/git",worktrees:path.join(home,"worktrees")}));
}
const codexHome = mk("laptop", ".codex");
mk("laptop", ".codex", "thread-writer-locks");
const galleryTrial = process.argv.includes("--image-preview");
if (galleryTrial && (!runner || !process.argv.includes("--chat-only") || interactionTrial)) throw Error("Use --chat-only --image-preview with the matching runner.");
const study = path.join(codexHome,"visualizations","2026","12","15",ids.cx,"Study.zip");
const gallery=path.join(path.dirname(study),"Gallery.html");
const picture=path.join(path.dirname(study),"Gallery.preview.png");
if (runner) {
  fs.mkdirSync(path.dirname(study),{recursive:true});
  fs.writeFileSync(study,Buffer.alloc(2001234,67));
  if (galleryTrial) {
    fs.writeFileSync(gallery,"<script>throw Error('not for display')</script>");
    fs.writeFileSync(picture,process.env.AGENTS_PREVIEW_PNG ? fs.readFileSync(process.env.AGENTS_PREVIEW_PNG) :
      Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=","base64"));
  }
}
const rich = [
  "The arch is ready.", "", "### Cathedral", "", "**Stone** &amp; _glass_ · [`Plan`](https://example.org/plan)", "",
  "- [x] Door raised", "- Waiting on review", "", "| Side | Height | Clearance | Material |", "| --- | ---: | --- | --- |", "| West | 4 m | 3.8 m | Stone |", "",
  "```ts", "const height = 4;", "  // " + "x".repeat(100), "const literal = '&amp;';", "```", "",
  "[**Local notes**](/home/example) <br> Next line.", "",
  "```svg", '<svg viewBox="0 0 120 90"><path fill="#245469" d="M25 83V42Q60 -21 95 42V83Z"/><circle fill="#55ddae" cx="60" cy="45" r="15"/></svg>', "```", "",
  "```obj", "v 0 0 0", "v 1 0 0", "v 0 1 0", "v 0 0 1", "f 1 2 3", "f 1 3 4", "```", "",
  "```svg", '<svg viewBox="0 0 10 10"><image href="https://example.org/track"/></svg>', "```", "",
  "![Remote](https://example.org/tracker.png) [Unsafe](javascript:alert(1))", "",
  '<img src="https://example.org/raw" onerror="alert(1)">'
].join("\n");
const rollout = path.join(mk("laptop", ".codex", "sessions", "2026", "12", "15"), `rollout-2026-12-15T08-00-00-${ids.cx}.jsonl`);
const item = (type, text) => line({ timestamp: iso(Date.now()), type: "event_msg", payload: { type: "item_completed", item: { type, content: [{ text }] } } });
const claudeHome = mk("laptop", ".claude");
const proj = mk("laptop", "project");
for (const [id, title, entrypoint] of [[ids.saved, titles.saved, "cli"], [ids.app, titles.app, "claude-desktop"]])
  fs.writeFileSync(path.join(mk("laptop", ".claude", "projects", "-project"), `${id}.jsonl`), line({ type: "user", cwd: proj, entrypoint, timestamp: iso(Date.now() - 3600e3), message: { role: "user", content: "an earlier prompt" } }) + line({ type: "custom-title", customTitle: title, sessionId: id }));
// The saved session goes on past what one page holds (its host sends the newest 20 entries): a slash command as Claude
// Code writes one, then twelve prompts and their replies. "an earlier prompt" is then a page back.
const SAVED = path.join(home, ".claude", "projects", "-project", `${ids.saved}.jsonl`);
fs.appendFileSync(SAVED, line({ type: "user", cwd: proj, timestamp: iso(Date.now() - 3500e3), message: { role: "user", content: "<command-name>/model</command-name>\n<command-message>model</command-message>\n<command-args>opus</command-args>" } }));
for (let i = 1; i <= 12; i++)
  fs.appendFileSync(SAVED, line({ type: "user", cwd: proj, timestamp: iso(Date.now() - 3400e3 + i * 1000), message: { role: "user", content: `Step ${i}.` } }) + line({ type: "assistant", timestamp: iso(Date.now() - 3400e3 + i * 1000 + 500), message: { role: "assistant", model: "small", content: [{ type: "text", text: i === 11 ? "**Done 11.** See `door.ts`" : `Done ${i}.` }] } }));
if (process.argv.includes("--panel-resume")) {
  fs.appendFileSync(SAVED, line({ type:"user", cwd:proj, timestamp:iso(Date.now()-120e3),
    message:{ role:"user", content:"Can we keep the main arch visible from the courtyard?" } }) +
    line({ type:"assistant", timestamp:iso(Date.now()-60e3), message:{ role:"assistant", model:"small",
      content:[{ type:"text", text:"I moved the two lanterns beside the west doors. The **central arch** is clear from the fountain." }] } }));
}
// A session open in a terminal, whose question to the visitor (AskUserQuestion) has no answer yet: it asks.
fs.writeFileSync(
  path.join(mk("laptop", ".claude", "projects", "-project"), `${ids.ask}.jsonl`),
  line({ type: "user", cwd: proj, entrypoint: "cli", timestamp: iso(Date.now() - 600e3), message: { role: "user", content: "Paint the door." } }) +
    line({ type: "custom-title", customTitle: titles.ask, sessionId: ids.ask }) +
    line({ type: "assistant", timestamp: iso(Date.now() - 500e3), message: { role: "assistant", content: [{ type: "text", text: "Two kinds of art would suit it." }, { type: "tool_use", id: "toolu_1", name: "AskUserQuestion", input: { questions: [{ question: "Which door art?", options: [{ label: "Oak" }, { label: "Iron" }] }] } }] } }),
);
mk("laptop", ".claude", "sessions");
fs.writeFileSync(path.join(claudeHome, "sessions", "1.json"), JSON.stringify({ pid: process.pid, sessionId: ids.app, cwd: proj, status: "idle", entrypoint: "claude-desktop", name: titles.app, bridgeSessionId: "session_01TestDesktopThread" }));
fs.writeFileSync(path.join(claudeHome, "sessions", "2.json"), JSON.stringify({ pid: process.pid, sessionId: ids.ask, cwd: proj, status: "busy", entrypoint: "cli", name: titles.ask }));
{
  const db = new DatabaseSync(path.join(codexHome, "state_5.sqlite"));
  db.exec("create table threads (id text primary key, rollout_path text, updated_at integer, source text, cwd text, title text, name text, archived integer default 0)");
  const f = rollout;
  fs.writeFileSync(f, line({ timestamp: iso(Date.now() - 3600e3), type: "session_meta", payload: { id: ids.cx, cwd: proj } }) + item("AgentMessage", rich) + (runner ? item("AgentMessage","**[Download mockups]("+study+")**"+(galleryTrial ? "\n\n\ue200visualize\ue202"+JSON.stringify({path:gallery})+"\ue201" : "")) : ""));
  db.prepare("insert into threads (id, rollout_path, updated_at, source, cwd, title, name) values (?, ?, ?, ?, ?, ?, null)").run(ids.cx, f, nowS() - 3600, "cli", proj, titles.cx);
  db.close();
}
if (runner) {
  const old = path.join(home, ".claude", "projects", "-project", "cacacaca-1111-4111-8111-111111111111.jsonl");
  fs.writeFileSync(old, line({ type: "custom-title", customTitle: "Older conversation" }));
  const then = nowS() - 365 * 86400;
  fs.utimesSync(old, then, then);
}
const host = spawn(process.execPath, ["--import", path.join(HOSTS, "seal.mjs"), "--import", path.join(HOSTS, "nostr-tools.mjs"), ...(runner ? ["--import", path.join(HERE,"stand-ins","agent-file-store.mjs")] : []), runner ? path.join(runner, "sessions-channel", "host.mjs") : path.join(HOSTS, "host.mjs"), "--config", config], {
  env: { PATH: `${bin}:${process.env.PATH}`, HOME: home, CODEX_HOME: codexHome, CLAUDE_CONFIG_DIR: claudeHome, NSWP_STANDIN_DIR: STANDIN, NSWP: NSWP,
    ...(projectTrial ? {NSWP_SEAL_EXEC:bin,NSWP_SEAL_SYSTEM:"git",GIT_CONFIG_NOSYSTEM:"1"} : {}) },
  stdio: ["ignore", "ignore", "pipe"],
});
let hostLog = "";
host.stderr.on("data", (d) => (hostLog += d));
const calls = () => {
  try {
    return fs.readFileSync(path.join(STANDIN, "calls.jsonl"), "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l));
  } catch {
    return [];
  }
};

// ---- BitLogin's client, stood in: the visitor's key, signing and opening only what BitPortal asked BitLogin for ----
// As BitLogin's worker does: a kind is signed only if it is asked for (`permissions.sign`), sealing to someone else
// only with 13 asked for, and opening only kinds asked to be read. A relay's sign-in (22242), asked for with messages,
// is signed only once the trial says so (`trial:auth`): first it stands in for a sign-in address that won't.
const STAND_IN_CLIENT = `import * as core from "/trial/nswp-core.js";
const SK = Uint8Array.from(${JSON.stringify([...OWNER_KEY])});
const ME = core.getPublicKey(SK);
const kept = (k) => { try { return JSON.parse(localStorage.getItem(k) ?? "null"); } catch { return null; } };
const note = (what) => { const l = kept("trial:signer") ?? []; l.push(what); localStorage.setItem("trial:signer", JSON.stringify(l)); };
export function createBitLoginClient({ permissions }) {
  // What BitLogin holds them here for (\`trial:grant\`, the kinds it signs): where that is less than BitPortal asks,
  // nobody is signed in here and it wants them to allow the rest (its needsMore) until they press to.
  const held = () => kept("trial:grant");
  const short = () => !!held() && permissions.sign.some((k) => !held().includes(k));
  // Signed out (\`trial:out\`): nobody is signed in here until they press to.
  const state = short() ? { signedIn: false, needsMore: true, canAsk: true } : kept("trial:out") ? { signedIn: false, canAsk: true } : { signedIn: true, pubkey: ME, canAsk: true };
  const fns = new Set();
  if (kept("trial:late")) addEventListener("trial:login", () => {
    localStorage.removeItem("trial:out");
    Object.assign(state, { signedIn:true, pubkey:ME, needsMore:false });
    for (const fn of fns) fn(state);
  }, { once:true });
  // A raw relay sign-in through signEvent is refused, as BitLogin refuses it: a relay's sign-in is signed only by its own
  // way, messagesAuth (BitLogin docs/message-relay-sign-in.md), and that only where the trial says (a sign-in address
  // that still won't sign it), with 22242 among what was asked for.
  const may = (kind) => permissions.sign.includes(kind) && kind !== 22242;
  note("asked to sign " + permissions.sign.join(","));
  return {
    ready: async () => {
      if (window.trialPendingReads) await new Promise(resolve => window.trialPendingReads.push(resolve));
      return state;
    },
    state: () => state,
    onChange: (fn) => (fns.add(fn), () => fns.delete(fn)),
    signIn: async () => {
      // Mirror BitLogin's separate approval window with a local, inert /connect/ page.
      if (kept("trial:cancel-login")) {
        localStorage.removeItem("trial:cancel-login");
        const prompt = window.open("${SIGN_IN_ORIGIN}/connect/", "bitlogin-connect", "popup,width=480,height=760");
        if (prompt) await new Promise(resolve => {
          const watch = setInterval(() => { if (prompt.closed) { clearInterval(watch); resolve(); } }, 50);
        });
        return false;
      }
      if (permissions.sign.includes(24242) && kept("trial:pause-files")) {
        Object.assign(state,{ signedIn:false, needsMore:true });
        await new Promise(resolve=>addEventListener("trial:approve-file",resolve,{once:true}));
      }
      note("allowed " + permissions.sign.join(","));
      localStorage.setItem("trial:grant", JSON.stringify(permissions.sign));
      if (!kept("trial:visit")) localStorage.removeItem("trial:out");
      Object.assign(state, { signedIn: true, pubkey: ME, needsMore: false, remembered: !kept("trial:visit") });
      for (const fn of fns) fn(state);
      return true;
    },
    signOut: async () => {},
    destroy: () => fns.clear(),
    signEvent: async (t) => {
      if (t.kind===24242 && kept("trial:refuse-file")) { note("revoked 24242"); throw Error("revoked"); }
      if (!may(t.kind)) { note("refused " + t.kind); throw new Error("not allowed"); }
      note("signed " + t.kind);
      return core.finalizeEvent({ kind: t.kind, created_at: t.created_at, tags: t.tags, content: t.content }, SK);
    },
    messagesAuth: async (relay, challenge) => {
      if (!permissions.sign.includes(22242) || kept("trial:auth") !== true) { note("refused 22242"); throw new Error("not allowed"); }
      note("signed 22242");
      return { event: core.finalizeEvent({ kind: 22242, created_at: Math.floor(Date.now() / 1000), tags: [["relay", relay], ["challenge", challenge]], content: "" }, SK) };
    },
    nip44: {
      encrypt: async (peer, text) => {
        if (!permissions.sign.includes(13)) { note("refused sealing"); throw new Error("not allowed"); }
        note("sealed to " + peer.slice(0, 8));
        if (text.startsWith("{")) {
          const verb = JSON.parse(text).tags?.find(t => t[0] === "verb")?.[1];
          if (verb) note("command " + verb);
        }
        return core.nip44Encrypt(text, core.getConversationKey(SK, peer));
      },
    },
    decryptEvent: async (e) => {
      if (!permissions.read.includes(e.kind)) { note("refused opening " + e.kind); throw new Error("not allowed"); }
      return core.nip44Decrypt(e.content, core.getConversationKey(SK, e.pubkey));
    },
  };
}
`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
// The relay's address, reached through the trial: each socket a page opens to it is one to the relay on this machine.
const relayed = { opened: 0, drop: false, dropped: 0 };
/** A browser context of the trial's: its pages served from this build, the relay reached, `seed` kept for the site. */
async function contextWith(seed, viewport, shelf, mobile = false) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport, reducedMotion: "reduce", isMobile:mobile, hasTouch:mobile });
  await ctx.addInitScript((seed) => {
    window.__refused = [];
    addEventListener("securitypolicyviolation", (e) => window.__refused.push(`${e.violatedDirective} ${e.blockedURI}`.slice(0, 140)));
    try {
      if (location.origin === "https://portal.bitblocks.network" && !sessionStorage.getItem("seeded")) {
        sessionStorage.setItem("seeded", "1");
        for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, v);
      }
    } catch {}
  }, seed);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => {
    
    if (!ws.url().startsWith(RELAY)) {
      ws.onMessage((raw) => {
        let m;
        try { m = JSON.parse(String(raw)); } catch { return; }
        if (shelf && m[0] === "EVENT" && m[1].kind === 30078 && core.verifyEvent(m[1])) shelf.event = m[1];
        if (shelf?.event && m[0] === "REQ" && m[2]?.["#d"]?.includes("bitportal/settings"))
          ws.send(JSON.stringify(["EVENT", m[1], shelf.event]));
        if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
        if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
      });
      return;
    }
    relayed.opened++;
    const up = new WebSocket(relay.url);
    const held = [];
    up.onopen = () => { for (const m of held.splice(0)) up.send(m); };
    up.onmessage = (e) => {
      if (relayed.drop && JSON.parse(String(e.data))[0] === "EVENT") { relayed.dropped++; return; }
      ws.send(String(e.data));
    };
    up.onclose = () => ws.close();
    ws.onMessage((m) => (up.readyState === 1 ? up.send(String(m)) : held.push(String(m))));
    ws.onClose(() => up.close());
  });
  await ctx.route("**/*", async (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL && u.pathname === "/vendor/bitlogin/bitlogin-client.js") return route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: STAND_IN_CLIENT });
    if (u.origin === PORTAL && u.pathname === "/trial/nswp-core.js") return route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: fs.readFileSync(CORE) });
    if (u.href === "https://claude.ai/code/session_01TestDesktopThread") return route.fulfill({ contentType: "text/html", body: "<title>Remote stand-in</title>" });
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === "https://login.bitportal.network" || u.origin === "https://bitlogin.network" || u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    return route.abort();
  });
  return ctx;
}
// Who the signer last said was signed in, as the shell reads it (session.ts, knownSignedIn): the key made here.
const SIGNED_IN = { "bitportal:signed-in": JSON.stringify({ pubkey: OWNER, until: 0 }) };
// Exercise both the current mouse-look default and a saved Casual preference.
const ctx = await contextWith(runner ? SIGNED_IN : { ...SIGNED_IN, "bitportal:fps":"0" }, { width: 1440, height: 900 });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const OUTDIR = process.env.SHOTS; fs.mkdirSync(OUTDIR, { recursive: true });
const hosts = [{ pubkey: HOST, owner: OWNER, name: "laptop", relays: [RELAY], addedAt: nowS() }];
const seed = { ...SIGNED_IN, "bitportal:asks": '["messages"]', "trial:auth": "true", "bitportal:agent-hosts": JSON.stringify(hosts) };

const { openInbox, takeNew } = await import(path.join(runner, "sessions-channel", "claude-inbox.mjs"));
const INBOX = path.join(conf, "inbox");
openInbox(INBOX, ids.app);
const APP = path.join(home, ".claude", "projects", "-project", ids.app + ".jsonl");
const row = (type, content, x = {}) => fs.appendFileSync(APP, line({ type, cwd: proj, timestamp: iso(), message: { role: type, content, ...x } }));
row("assistant", [{ type: "text", text: "The lanterns are lit." }], { stop_reason: "end_turn" });
// What the session does when its hook wakes it: reads the inbox with a tool, then answers.
const readAndAnswer = async (n, words) => {
  row("assistant", [{ type: "tool_use", id: "r" + n, name: "Bash", input: { command: "node agents-inbox.mjs read", description: "Read new messages" } }], { stop_reason: "tool_use" });
  await wait(1100);
  const got = takeNew(INBOX, ids.app);
  row("user", [{ type: "tool_result", tool_use_id: "r" + n, content: JSON.stringify(got) }]);
  await wait(1100);
  row("assistant", [{ type: "text", text: words }], { stop_reason: "end_turn" });
};
await wait(2500);
let bad = 0;
const says = (what, ok, more = "") => { console.log(ok ? "ok  " : "FAIL", what, ok ? "" : more); if (!ok) bad++; };
try {
  for (const [name, width, height, touch] of [["phone", 390, 844, true], ["panel", 1104, 608, false]]) {
    const c = await contextWith(seed, { width, height }, undefined, touch);
    const p = await c.newPage();
    p.on("pageerror", (e) => says("no page error", false, String(e).slice(0, 200)));
    await p.goto(PORTAL + "/agents/");
    const thread = p.locator("#groups button:visible").filter({ hasText: titles.app }).first();
    await thread.waitFor({ timeout: 25000 });
    touch ? await thread.tap() : await thread.click();
    await p.locator("#lines article.agent").first().waitFor({ timeout: 20000 });
    const seen = () => p.evaluate(() => [...document.querySelectorAll("#lines article")].map((a) => a.innerText.replace(/\s+/g, " ").trim()));
    const status = () => p.evaluate(() => [...document.querySelectorAll("#status,#send-status,[role=status]")].map((x) => x.innerText.trim()).filter(Boolean).join(" | "));
    const shot = (n) => p.screenshot({ path: path.join(OUTDIR, name + "-" + n + ".png") });
    const until = async (f, ms = 25000) => { for (const e = Date.now() + ms; Date.now() < e; await wait(200)) if (await f()) return true; return false; };
    const at = async (t) => (await seen()).findIndex((x) => x.includes(t));
    const q1 = name + ": is the menu merged?", a1 = name + ": yes, merged.", q2 = name + ": and the door?", a2 = name + ": the door too.";
    const send = async (t) => { await p.locator("#draft").fill(t); const b = p.locator("#send"); await until(() => b.isEnabled()); touch ? await b.tap() : await b.click(); await until(async () => (await at(t)) >= 0); };
    await send(q1); await wait(3500); await shot("1-sent");
    console.log(name, "sent:", JSON.stringify((await seen()).slice(-3)), "status:", await status());
    await readAndAnswer(name + 1, a1);
    says(name + ": the reply shows", await until(async () => (await at(a1)) >= 0), JSON.stringify(await seen()));
    await wait(1500);
    says(name + ": the reply stands after the message", (await at(q1)) < (await at(a1)), JSON.stringify((await seen()).slice(-4)));
    await shot("2-answered");
    console.log(name, "answered:", JSON.stringify((await seen()).slice(-3)), "status:", await status());
    await send(q2); await wait(2500);
    await readAndAnswer(name + 2, a2);
    await until(async () => (await at(a2)) >= 0);
    const good = async (when) => {
      const all = await seen(), i = await Promise.all([q1, a1, q2, a2].map(at));
      says(name + ": in order, " + when, i.every((x, k) => x >= 0 && (!k || x > i[k - 1])), JSON.stringify(all.slice(-7)));
      says(name + ": each once, " + when, [q1, q2].every((q) => all.filter((x) => x.includes(q)).length === 1), JSON.stringify(all.slice(-7)));
      says(name + ": nothing still waits, " + when, !all.some((x) => /awaiting|waiting/i.test(x)) && !/awaiting|waiting/i.test(await status()), JSON.stringify(all.slice(-7)) + await status());
    };
    await good("live");
    await p.locator("#refresh-chat").click({ force: true }).catch((e) => says("Refresh pressed", false, String(e).slice(0, 150)));
    await wait(4000); await good("after Refresh"); await shot("3-refreshed");
    console.log(name, "end:", JSON.stringify((await seen()).slice(-6)));
    await p.reload(); 
    await p.locator("#lines article.agent, #groups button:visible").first().waitFor({ timeout: 25000 });
    if (!(await p.locator("#lines article.agent").count())) { const t = p.locator("#groups button:visible").filter({ hasText: titles.app }).first(); touch ? await t.tap() : await t.click(); }
    await until(async () => (await at(a2)) >= 0); await wait(1500); await good("after a reload");
    await c.close();
  }
} finally { await browser.close(); host.kill(); await relay.close?.(); }
console.log(bad ? bad + " wrong" : "all right");
process.exit(bad ? 1 : 0);
