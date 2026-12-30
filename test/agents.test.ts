// BitPortal Agents, the panel's side (src/shared/agents-format.ts, agent-hosts.ts, agents.ts, agents-controls.ts):
// the messages as nswp-agents writes them, the visitor's computers, and a whole exchange with a host sealed for real.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as core from "@nswp/core";
import { choices, helperCard, readReader, resetWords } from "../src/shared/agent-helper.js";
import { AGENTS_KIND, buildCommand, deliveryWords, readMessages, readReply, readSession, readState, resumeWords } from "../src/shared/agents-format.js";
import { withLegacyRelays, addAgentHost, hostsOf, parseAgentHosts, readHostLine, removeAgentHost, AGENT_HOST_LIMIT } from "../src/shared/agent-hosts.js";
import { createAgents, foldSteps, stepsLabel, type AgentsSocket, type AgentsVault } from "../src/shared/agents.js";
import { deliveryLabel } from "../src/shared/agent-delivery.js";
import { computerWords, sessionWords } from "../src/shared/agents-controls.js";
import pinned from "./fixtures/agents-format-e1cf7d2.json";

it("keeps helper answers out of commands, approvals and other proposals",()=>{
  const r={id:"c".repeat(32),phase:"finished",kind:"codex",turn:"turn",question:"Read?",answer:'{"bitagentsRequest":{"verb":"start"}}',folder:"/x",target:"a".repeat(64)};
  const m=readMessages({session:"f1111111-1111-4111-8111-111111111111",state:"idle",turns:[],helper:r})!;
  expect(m.helper?.answer).toBe(r.answer);
  expect(m.turns).toEqual([]);
  expect(m.interaction).toBeUndefined();
  expect(readReader({...r,question:"Hi\nHidden"})).toBeUndefined();
  expect(readReader({...r,question:"x".repeat(401)})).toBeUndefined();
  expect(resetWords(1798329600)).toMatch(/^Helpers can start again at /);
});

it("shows only the runner’s current Codex limits before Send, without paths or history",()=>{
  const page={session:"f1111111-1111-4111-8111-111111111111",state:"idle",turns:[],resumeLimits:"both"};
  const words=(v:object)=>resumeWords(readMessages({...page,...v})?.resumeLimits);
  expect(words({})).toBe("Codex will only read in this chat. Extra folder permissions won’t carry over.");
  expect(words({resumeLimits:"read"})).toBe("Codex will only read in this chat.");
  expect(words({resumeLimits:"folder"})).toBe("Extra folder permissions won’t carry over.");
  for (const v of [{before:1},{state:"working"},{resumeLimits:"/some/path"},{resumeLimits:"normal"}])
    expect(words(v)).toBe("");
});

const OWNER_SK = new Uint8Array(32).fill(41);
const HOST_SK = new Uint8Array(32).fill(42);
const OWNER = core.getPublicKey(OWNER_SK);
const HOST = core.getPublicKey(HOST_SK);
const SESSION = "a1111111-1111-4111-8111-111111111111";

it("accepts only bounded model choices and suggestions for the latest idle reply", () => {
  const page = { session: SESSION, state: "idle", turns: [{ who: "agent", words: "Done" }], model: "basic", models: ["basic", "--bad", "basic"], suggestion: "Check this" };
  expect(readMessages(page)).toMatchObject({ model: "basic", models: ["basic"], suggestion: "Check this" });
  expect(readMessages({ ...page, before: 1 })?.suggestion).toBeUndefined();
  // Word for word, or not at all.
  for (const said of ["Two  spaces\tand a tab", "First line\n\nsecond", "Café 👩🏽 “quoted”…", "/compact", "an end\n", " both ends ", "y".repeat(1000)])
    expect(readMessages({ ...page, suggestion: said })?.suggestion).toBe(said);
  for (const said of ["y".repeat(1001), "an end\r\n", "\ufeffmarked", "hid\u200bden", "turned \u202eround", " ", 7])
    expect(readMessages({ ...page, suggestion: said })?.suggestion).toBeUndefined();
  expect(readMessages({ ...page, state: "working" })?.suggestion).toBeUndefined();
  expect(readMessages({ ...page, turns: [] })?.suggestion).toBeUndefined();
  expect(readMessages({ ...page, turns: [{ who: "agent", steps: ["Reading"] }] })?.suggestion).toBeUndefined();
  expect(readMessages({ ...page, turns: [{ who: "agent", words: "Stopped", interrupted:true }] })?.suggestion).toBeUndefined();
  expect(readState({ sessions: [], history: true, next: { time: -1, id: SESSION } })?.next).toBeUndefined();
});

it("reads who started a reply's turn, only on replies, only in the forms nswp-agents D354 sends", () => {
  const by = (v: unknown, who = "agent") => readMessages({ session: SESSION, state: "idle", turns: [{ who, words: "Hi", by: v }] })?.turns[0]?.by;
  expect(by({ by: "agent", name: "BitAgents" })).toEqual({ by: "agent", name: "BitAgents" });
  expect(by({ by: "agent" })).toEqual({ by: "agent" });
  expect(by({ by: "task", name: "x" })).toEqual({ by: "task" });
  expect(by({ by: "app" })).toEqual({ by: "app" });
  expect(JSON.stringify(by({ by: "agent", name: "x".repeat(200) })).length).toBeLessThan(100);
  expect(by({ by: "owner" })).toBeUndefined();
  expect(by("agent")).toBeUndefined();
  expect(by({ by: "agent", name: "BitAgents" }, "user")).toBeUndefined();
});

describe("the messages, as nswp-agents writes them (its own message(), at e1cf7d2)", () => {
  it("writes a command exactly as the hosts' own format does: kind, tags in order, content, and so the same id", () => {
    expect(pinned.owner).toBe(OWNER);
    expect(pinned.host).toBe(HOST);
    const nonce = pinned.command.tags.find((t) => t[0] === "nonce")![1]!;
    const made = buildCommand({ from: OWNER, to: HOST, verb: "send", content: { session: SESSION, text: "Run the gate, please." }, now: pinned.command.created_at, nonce })!;
    expect(made.kind).toBe(AGENTS_KIND);
    expect(made.tags).toEqual(pinned.command.tags);
    expect(made.content).toBe(pinned.command.content);
    expect(made.id).toBe(pinned.command.id);
  });
  it("reads a host's state as the hosts write it, and which command it answers", () => {
    const r = readReply(pinned.state, OWNER, HOST)!;
    expect(r.verb).toBe("state");
    expect(r.answers).toBe(pinned.command.id);
    const st = readState(r.content)!;
    expect(st.host).toBe("laptop");
    expect(st.sessions[0]).toMatchObject({ id: SESSION, kind: "claude", where: "saved", state: "stopped", can: ["send", "wake"] });
  });
  it("refuses what isn't a host's answer to this visitor: another signer, another reader, a changed word, another verb", () => {
    expect(readReply(pinned.state, OWNER, OWNER)).toBeNull();
    expect(readReply(pinned.state, HOST, HOST)).toBeNull();
    expect(readReply({ ...pinned.state, content: pinned.state.content.replace("laptop", "lapdog") }, OWNER, HOST)).toBeNull();
    expect(readReply(pinned.command, HOST, OWNER)).toBeNull(); // "send" is the panel's, not a host's
    expect(buildCommand({ from: OWNER, to: OWNER, verb: "list", now: 1, nonce: "0".repeat(32) })).toBeNull();
    expect(buildCommand({ from: OWNER, to: HOST, verb: "list", now: 1, nonce: "short" })).toBeNull();
  });
  it("keeps only what a session is: nothing offered for one whose state can't be told, words made plain, ids real", () => {
    const st = readState({
      host: "desk‮top",
      sessions: [
        { id: SESSION, kind: "codex", where: "saved", title: "Door​ art\n\nnow", folder: "/x", state: "unknown", updated: 5, can: ["send", "wake"] },
        { id: "not-an-id", kind: "claude", state: "idle", can: ["send"] },
        { id: "b1111111-1111-4111-8111-111111111111", kind: "claude", where: "app", remote: "https://claude.ai/code/session_01ExampleActive", state: "asks", can: ["send", "rm -rf"] },
        { id: SESSION, kind: "claude", state: "idle" },
      ],
    })!;
    expect(st.host).toBe("desktop");
    expect(st.sessions.map((s) => s.id)).toEqual([SESSION, "b1111111-1111-4111-8111-111111111111"]);
    expect(st.sessions[0]).toMatchObject({ title: "Door art now", state: "unknown", can: [] });
    expect(st.sessions[1]).toMatchObject({ state: "asks", can: ["send"] });
  });
  it("keeps only exact Claude Remote Control URLs for running desktop conversations", () => {
    const remote = "https://claude.ai/code/session_01ExampleActive";
    const app = { id: SESSION, kind: "claude", where: "app", state: "idle", can: ["send", "wake"], remote };
    expect(readSession(app)).toMatchObject({ remote, can: ["send"] });
    expect(readSession({ ...app, can: [] })).toMatchObject({ remote, can: [] });
    for (const bad of [null, "", "https://claude.ai.evil.test/code/session_01ExampleActive", remote + "?q=x", remote + "#x", remote + "/../other", remote + "\n"]) {
      const s = readSession({ ...app, remote: bad });
      expect(s?.remote).toBeUndefined();
      expect(s?.can).toEqual([]);
    }
    // No link at all: its host sends through the session's inbox, and says whether it can.
    const { remote: _, ...inbox } = app;
    expect(readSession(inbox)?.can).toEqual(["send"]);
    expect(readSession({ ...inbox, can: [] })?.can).toEqual([]);
    for (const change of [{ kind: "codex" }, { where: "terminal" }, { state: "stopped" }, { state: "unknown" }])
      expect(readSession({ ...app, ...change })?.remote).toBeUndefined();
    expect(deliveryWords({ ok: false, how: "claude-cloud", delivery: "unknown", why: "" })).toMatch(/^Not sure it arrived/);
  });
  it("reads a session's record as the hosts send it: what was sent in, replies with their steps, and what it asks", () => {
    const m = readMessages({
      session: SESSION,
      at: 1797370100,
      state: "asks",
      earlier: 3,
      turns: [
        { who: "user", at: "2026-12-15T08:00:00.000Z", words: "Hello" },
        { who: "agent", at: "2026-12-15T08:00:05.000Z", words: "Ran it.", cut: 120, steps: ["Bash: npm run kit-status"] },
        { who: "agent", at: "2026-12-15T08:00:09.000Z", words: "Which one?", asks: { kind: "question", questions: [{ question: "Which door art?", options: ["Oak", "Iron", ""] }] } },
        { who: "owner", words: "not a who the hosts send" },
      ],
    })!;
    expect(m.turns.map((t) => t.who)).toEqual(["user", "agent", "agent"]);
    expect(m.turns[0]!.at).toBe(Date.parse("2026-12-15T08:00:00.000Z") / 1000);
    expect(m.turns[1]).toMatchObject({ steps: ["Bash: npm run kit-status"], cut: 120 });
    expect(m.turns[2]!.asks).toEqual({ kind: "question", questions: [{ question: "Which door art?", options: ["Oak", "Iron"] }] });
    expect(m).toMatchObject({ at: 1797370100, state: "asks", earlier: 3 });
    // Where it can't be answered, reading it whole is all they can do.
    const long = "Which door art? ".repeat(60).trim();
    expect(readMessages({ session: SESSION, turns: [{ who: "agent", words: "", asks: { kind: "question", questions: [{ question: long }] } }] })!.turns[0]!.asks).toEqual({ kind: "question", questions: [{ question: long, options: [] }] });
    expect(readMessages({ session: SESSION, turns: [{ who: "agent", words: "", asks: { kind: "plan", words: "1. Paint\n2. Hang" } }] })!.turns[0]!.asks).toEqual({ kind: "plan", words: "1. Paint\n2. Hang" });
    expect(readMessages({ session: SESSION, turns: [] })!.turns).toEqual([]);
    expect(readMessages({ session: "x", turns: [] })).toBeNull();
  });
  it("says each delivery step in words", () => {
    expect(deliveryWords({ ok: true, how: "queue", delivery: "queued", why: "" }, "working")).toBe("On your computer. It goes in after this step.");
    expect(deliveryWords({ ok: true, how: "queue", delivery: "queued", why: "" })).toBe("On your computer. It waits its turn there.");
    expect(deliveryWords({ ok: true, how: "inbox", delivery: "queued", why: "" }, "working")).toBe("On your computer. It will read this when its current step ends.");
    expect(deliveryWords({ ok: true, how: "inbox", delivery: "queued", why: "" }, "idle")).toBe("On your computer.");
    expect(deliveryWords({ ok: true, how: "inbox", delivery: "queued", why: "" })).toBe("On your computer.");
    expect(deliveryWords({ ok: true, how: "resume", delivery: "completed", why: "" })).toBe("It has finished its turn.");
    expect(deliveryWords({ ok: false, how: "", delivery: "", why: "held by the Claude app" })).toBe("Not sent: held by the Claude app");
    // Claude refused for want of allowance, for one: the message had gone in, and nobody answered it.
    for (const how of ["resume", "exec", "claude -p"]) expect(deliveryWords({ ok: false, how, delivery: "failed", why: "the turn ended with 1" })).toBe("Its turn ended early. It may not have answered.");
    expect(deliveryWords({ ok: false, how: "app-server", delivery: "failed", why: "the turn ran past 30 minutes" })).toBe("Its turn ended early: the turn ran past 30 minutes. It may not have answered.");
    expect(deliveryWords({ ok: false, how: "queue", delivery: "stopped", why: "the turn was stopped" })).toBe("Its turn was stopped.");
    expect(deliveryWords({ ok: false, how: "inbox", delivery: "failed", why: "The session's inbox could not be written. Nothing was sent." })).toBe("Not sent: The session's inbox could not be written. Nothing was sent.");
  });
});

describe("the visitor's computers", () => {
  it("adds one from its npub and relays, wss only, and never the visitor's own key", () => {
    const line = readHostLine(`${core.encodeNpub(HOST)} wss://relay.one.example, wss://relay.two.example/`);
    expect(line).toEqual({ pubkey: HOST, relays: ["wss://relay.one.example", "wss://relay.two.example"] });
    expect(readHostLine(`${core.encodeNpub(HOST)} ws://192.168.1.2:4374`)).toHaveProperty("why");
    expect(readHostLine("npub1nope")).toHaveProperty("why");
    expect(addAgentHost([], { pubkey: OWNER, owner: OWNER, name: "x", relays: [] }, 1)).toHaveProperty("why");
  });
  it("keeps old key-only routes while new pairings use only BitRelay", () => {
    const old = { pubkey: HOST, owner: OWNER, name: "Laptop", relays: [], addedAt: 1 };
    const [saved] = parseAgentHosts([old]);
    const prior = () => ["wss://first.example", "wss://first.example/", "wss://second.example"];
    expect(withLegacyRelays(saved!, prior).relays).toEqual(["wss://first.example", "wss://second.example"]);
    expect(saved!.relays).toEqual([]);
    expect(parseAgentHosts([{ ...old, relays: ["ws://unsafe.example"] }])).toEqual([]);
    for (const relays of [[], ["wss://chosen.example"]]) {
      const result = addAgentHost([], { ...old, relays }, 2);
      if ("why" in result) throw new Error(result.why);
      const [host] = parseAgentHosts(result.list);
      expect(withLegacyRelays(host!, prior).relays).toEqual(relays.length ? relays : ["wss://relay.bitblocks.network"]);
    }
  });
  it("keeps each visitor's apart, updates one in place, forgets one, and holds a limit", () => {
    let list = (addAgentHost([], { pubkey: HOST, owner: OWNER, name: "Laptop", relays: [] }, 10) as { list: never[] }).list;
    list = (addAgentHost(list, { pubkey: HOST, owner: OWNER, name: "Laptop 2", relays: ["wss://r.example"] }, 20) as { list: never[] }).list;
    expect(list).toHaveLength(1);
    expect(list[0]).toMatchObject({ name: "Laptop 2", addedAt: 10, relays: ["wss://r.example"] });
    expect(hostsOf(list, HOST)).toEqual([]);
    expect(removeAgentHost(list, OWNER, HOST)).toEqual([]);
    expect(parseAgentHosts([{ pubkey: "zz", owner: OWNER }, list[0], list[0]])).toHaveLength(1);
    const many = Array.from({ length: AGENT_HOST_LIMIT }, (_, i) => ({ pubkey: core.getPublicKey(new Uint8Array(32).fill(60 + i)), owner: OWNER, name: `${i}`, relays: [], addedAt: 1 }));
    expect(addAgentHost(many, { pubkey: HOST, owner: OWNER, name: "one more", relays: [] }, 1)).toHaveProperty("why");
  });
});

/** The visitor's signer, stood in with their key: it signs, seals and opens as BitLogin's does for the page. */
const vaultOf = (sk: Uint8Array): AgentsVault => ({
  sign: async (t) => core.finalizeEvent(t, sk),
  sealTo: async (peer, text) => core.nip44Encrypt(text, core.getConversationKey(sk, peer)),
  open: async (note) => core.nip44Decrypt(note.content, core.getConversationKey(sk, note.pubkey)),
});

/** A relay in memory, and a host on it that answers as the hosts do (agents-hosts.md): sealed by its own key. */
function standIns(o: { rest?: (rest: Record<string, number>) => object; reader?:object; noLimits?: "silent"|"refused"|"wordless"|"works"; worksFirst?: () => Promise<void>; resumeLimits?: string; stop?: "ok"|"silent"|"wrong"; starts?: string; deferSend?: boolean; eose?: boolean; manualLists?: boolean; questionTTL?: number; takes?: (content: Record<string, unknown>, answer: (c: unknown) => Promise<void>) => Promise<void>; paged?: boolean; authFirst?: boolean; authLate?: boolean; legacy?: boolean; compute?: boolean; desktop?: boolean; gone?: Set<string>; hostOn?: Set<string>; says?: () => Record<string, unknown> | null; move?: { to?: string[]; shut: Set<string> } } = {}) {
  const urls = new Set<string>();
  const stored: core.NostrEvent[] = [];
  const lists: string[] = [];
  const sends: string[] = [];
  const subs: { ws: AgentsSocket & { deliver(m: unknown[]): void }; id: string; p: string; url: string }[] = [];
  const heard: { verb: string; content: Record<string, unknown> }[] = [];
  const hostVault = vaultOf(HOST_SK);
  const now = () => Math.floor(Date.now() / 1000);
  const reply = async (to: string, verb: string, content: unknown, answers?: string, created = now(), expires?: number) => {
    const rumor = { kind: AGENTS_KIND, pubkey: HOST, created_at: created, tags: [["p", to], ["v", "1"], ["verb", verb], ["nonce", "ab".repeat(16)], ...(answers ? [["e", answers]] : [])], content: JSON.stringify(content) };
    const full = { ...rumor, id: core.getEventHash(rumor) };
    const seal = await hostVault.sign(core.sealTemplate(await hostVault.sealTo(to, JSON.stringify(full)), now()));
    const secretKey = crypto.getRandomValues(new Uint8Array(32));
    const wrap = core.wrapSeal(seal, to, { now: now(), secretKey })!;
    publish(expires === undefined ? wrap : core.finalizeEvent({
      kind:wrap.kind, created_at:wrap.created_at, content:wrap.content,
      tags:[...wrap.tags,["expiration",String(expires)]],
    },secretKey));
  };
  const publish = (e: core.NostrEvent) => {
    stored.push(e);
    for (const s of subs) if (e.tags.some((t) => t[0] === "p" && t[1] === s.p) && !(o.move?.shut.has(s.url) && s.p === OWNER) && !(o.hostOn && !o.hostOn.has(s.url))) s.ws.deliver(["EVENT", s.id, e]);
    void hostHears(e);
  };
  const took = new Set<string>();
  const hostHears = async (wrap: core.NostrEvent) => {
    if (!wrap.tags.some((t) => t[0] === "p" && t[1] === HOST)) return;
    const seal = core.readSeal(await hostVault.open(wrap));
    if (!seal) return;
    const rumor = JSON.parse(await hostVault.open(seal));
    if (rumor.pubkey !== seal.pubkey || rumor.kind !== AGENTS_KIND) return;
    // The same command by a second relay is taken once.
    if ((o.move || o.hostOn) && took.has(rumor.id)) return;
    took.add(rumor.id);
    const verb = rumor.tags.find((t: string[]) => t[0] === "verb")[1];
    const content = JSON.parse(rumor.content);
    heard.push({ verb, content });
    if (verb === "list") {
      lists.push(rumor.id);
      if (o.manualLists) return;
    }
    if (verb === "list") await reply(rumor.pubkey, "state", { host: "laptop", at: now(), sessions: [{ id: SESSION, kind: "claude", where: "saved", title: "Saved: the menu text", folder: "/home/x", state: "stopped", updated: now() - 60, can: ["send", "wake"], ...(o.desktop ? { where: "app", state: "idle", remote: "https://claude.ai/code/session_01ExistingDesktopThread" } : {}) }, { id: "b2222222-2222-4222-8222-222222222222", kind: "codex", where: "desktop", title: "Asks", folder: "/home/x", state: "asks", updated: now(), can: ["send"] }] }, rumor.id);
    if (verb === "takeover") await o.takes?.(content, (c) => reply(rumor.pubkey, "result", c, rumor.id));
    if (verb === "answer") await reply(rumor.pubkey,"result",{ok:true},rumor.id);
    if (verb==="helper") await reply(rumor.pubkey,"result",{ok:true},rumor.id);
    if (verb==="open" && content.rest && o.rest) return void await reply(rumor.pubkey,"result",o.rest(content.rest),rumor.id);
    if (verb==="open" && o.reader) {
      await reply(rumor.pubkey,"messages",{session:content.session,state:"idle",at:now(),turns:[],helper:o.reader},rumor.id);
      return;
    }
    if (verb==="open" && o.noLimits) {
      if (o.noLimits==="refused") await reply(rumor.pubkey,"result",{ok:false,why:"no such session here"},rumor.id);
      if (o.noLimits==="wordless" || o.noLimits==="works") await reply(rumor.pubkey,"messages",{session:content.session,state:o.noLimits==="works" ? "working" : "idle",at:now(),turns:[]},rumor.id);
      return;
    }
    if (verb==="open" && o.worksFirst) {
      // As the computer does it: no word on its limits while it works, and one as its turn ends.
      await reply(rumor.pubkey,"messages",{session:content.session,state:"working",at:now(),turns:[],resumeLimits:"normal"},rumor.id);
      await o.worksFirst();
    }
    if (verb==="open" && o.resumeLimits) {
      await reply(rumor.pubkey,"messages",{session:content.session,state:"idle",at:now(),turns:[],resumeLimits:o.resumeLimits},rumor.id);
      return;
    }
    if (verb==="open" && o.stop) {
      await reply(rumor.pubkey,"messages",{session:content.session,state:"working",at:now(),turns:[],stopTurn:"active"},rumor.id);
      return;
    }
    if (verb==="stop" && o.stop && o.stop!=="silent")
      await reply(rumor.pubkey,"result",{ok:true,delivery:"stopped",session:content.session,turn:o.stop==="ok" ? content.turn : "other"},rumor.id);
    if (verb==="seen") await reply(rumor.pubkey,"result",{ok:true},rumor.id);
    if (verb === "takeback") await reply(rumor.pubkey,"result",content.item==="late" ? {ok:false,why:"gone on"} : {ok:true},rumor.id);
    // As Codex does it: the thread is in the list, without a name, before the answer comes.
    if (verb === "start" && o.starts) {
      await reply(rumor.pubkey, "state", { host: "laptop", at: now(), sessions: [{ id: o.starts, kind: content.kind, where: "runner", title: "", state: "working", updated: now(), can: [] }] });
      await reply(rumor.pubkey, "result", { ok: true, delivery: "started", session: o.starts, kind: content.kind }, rumor.id);
    }
    if (verb === "open" && o.questionTTL !== undefined) {
      await reply(rumor.pubkey, "messages", {session:content.session,state:"asks",at:now(),turns:[],
        interaction:{id:"e".repeat(32),kind:"permission",title:"Command",expires:now()+o.questionTTL,
          questions:[{text:"Run npm test?",options:["Allow once","Deny"],free:false}]}},rumor.id);
      return;
    }
    if (verb === "open" && o.paged) {
      const n = Number(content.before ?? 25);
      const turns = Array.from({length:5}, (_,i) => ({who:"agent", words:String(n-4+i), steps:["Tool A","Tool B"]}));
      await reply(rumor.pubkey,"messages",{session:content.session, turns, before:content.before, older:n-5, at:now()},rumor.id);
      return;
    }
    if (verb === "open" && !content.before) {
      await reply(rumor.pubkey, "result", { ok: true }, rumor.id);
      await reply(rumor.pubkey, "messages", { session: content.session, at: now(), state: "asks", turns: [{ who: "user", at: new Date((now() - 60) * 1000).toISOString(), words: "Paint the door." }, { who: "agent", at: new Date((now() - 30) * 1000).toISOString(), words: "Which art?", steps: ["Read: doors/art.md"], asks: { kind: "question", questions: [{ question: "Which door art?", options: ["Oak", "Iron"] }] } }] }, rumor.id);
    }
    // What it has, and a named job (nswp-agents D346): a run's first word, a line while it runs, then its end.
    if (o.reader && verb==="resources") {
      await reply(rumor.pubkey,"result",{ok:true,host:"Desk",resources:{at:now(),os:{platform:"linux"},cpu:{cores:8,load:[0,0,0]},memory:{totalMB:32768,freeMB:16000},repos:[{name:"demo",folder:"/x/demo"}],running:{turns:0,jobs:0},most:{turns:4,jobs:1}}},rumor.id);
      return;
    }
    if (o.compute && verb === "resources") await reply(rumor.pubkey, "result", { ok: true, host: "laptop", resources: { at: now(), os: { platform: "linux" }, cpu: { cores: 8, load: [1, 1, 1], busy: 0.125 }, memory: { totalMB: 32768, freeMB: 16384 }, gpus: [], disk: { totalGB: 500, freeGB: 200 }, tools: { node: "22.1.0" }, repos: [{ name: "bitportal", folder: "/home/x/bitportal" }], running: { turns: 0, jobs: 0 }, most: { turns: 4, jobs: 2 } } }, rumor.id);
    if (o.says && verb === "status" && o.says()) await reply(rumor.pubkey, "result", { ok: true, ...o.says() }, rumor.id);
    if (o.move && verb === "status") await reply(rumor.pubkey, "result", { ok: true, protocol: 3, ...(o.move.to ? { moveTo: o.move.to } : {}) }, rumor.id);
    if (o.legacy && verb === "status") await reply(rumor.pubkey,"result",{ok:true,protocol:3},rumor.id);
    if (!o.reader && o.compute && verb === "status") await reply(rumor.pubkey, "result", { ok: true, host: "laptop", version: "0.5.0 (D348)", protocol: 5, backlog: { runner: true, agents: [], relays:["wss://relay.bitblocks.network"] } }, rumor.id);
    if (o.compute && verb === "backlog" && content.op === "roster") await reply(rumor.pubkey, "result", { ok: true, runner: true }, rumor.id);
    if (o.compute && verb === "backlog" && content.op === "list") await reply(rumor.pubkey, "result", { ok: true, total: 1, leaseMinutes: 30, items: [{ id: "0123456789ab", title: "Hand menu", area: "Forge", priority: 1, status: "ready", checks: ["opens"], body: "", requester: "owner", created: 1, updated: 1, rev: 1 }] }, rumor.id);
    if (o.compute && verb === "jobs") await reply(rumor.pubkey, "result", { ok: true, host: "laptop", jobs: [{ name: "gate", label: "The gate", repo: "bitportal", minutes: 30, needs: {} }], runs: [] }, rumor.id);
    if (o.compute && verb === "run" && content.job === "gate") {
      const run = { run: "0123456789ab", job: "gate" };
      await reply(rumor.pubkey, "result", { ok: true, ...run, state: "running", seconds: 0, delivery: "started" }, rumor.id);
      await reply(rumor.pubkey, "result", { ok: true, ...run, state: "running", seconds: 20, tail: "142 tests so far" }, rumor.id);
      await reply(rumor.pubkey, "result", { ok: true, ...run, state: "passed", seconds: 41, exit: 0, tail: "301 passed" }, rumor.id);
    } else if (o.compute && verb === "run") await reply(rumor.pubkey, "result", { ok: false, why: `no job named ${content.job} on laptop` }, rumor.id);
    if (verb === "send") {
      sends.push(rumor.id);
      if (o.deferSend) return;
      if (o.desktop) return void await reply(rumor.pubkey, "result", { ok: true, how: "inbox", delivery: "queued" }, rumor.id);
      await reply(rumor.pubkey, "result", { ok: true, how: "resume", delivery: "started" }, rumor.id);
      await reply(rumor.pubkey, "result", { ok: true, how: "resume", delivery: "completed" }, rumor.id);
    }
  };
  const socket = (url: string): AgentsSocket => {
    let authed = !o.authFirst && !o.authLate;
    let asked = false;
    const ws = {
      readyState: 1,
      onopen: null as (() => void) | null,
      onmessage: null as ((e: { data: unknown }) => void) | null,
      onclose: null as (() => void) | null,
      onerror: null as (() => void) | null,
      deliver: (m: unknown[]) => ws.onmessage?.({ data: JSON.stringify(m) }),
      close: () => void urls.delete(url),
      send: (data: string) => {
        const m = JSON.parse(data);
        if (m[0] === "AUTH") {
          authed = core.verifyEvent(m[1]) && m[1].kind === 22242 && m[1].tags.some((t: string[]) => t[0] === "relay" && t[1] === url);
          return ws.deliver(["OK", m[1].id, authed, authed ? "" : "auth-required: wrong"]);
        }
        if (!authed) {
          if (m[0] === "REQ") ws.deliver(["CLOSED", m[1], "auth-required: sign in first"]);
          else ws.deliver(["OK", m[1]?.id, false, "auth-required: sign in first"]);
          // As some relays do: the challenge only after turning a request away.
          if (o.authLate && !asked) (asked = true), setTimeout(() => ws.deliver(["AUTH", "challenge-late"]), 30);
          return;
        }
        // Asked for nothing, only whether it is there.
        if (m[0] === "REQ" && !m[2]["#p"]) return void ws.deliver(["EOSE", m[1]]);
        if (m[0] === "REQ") {
          urls.add(url);
          subs.push({ ws, id: m[1], p: m[2]["#p"][0], url });
          // Like the local Sessions relay, deliver all matching history even if REQ asked for less.
          for (const e of stored) if (e.tags.some((t) => t[0] === "p" && t[1] === m[2]["#p"][0])) ws.deliver(["EVENT", m[1], e]);
          if (o.eose) ws.deliver(["EOSE", m[1]]);
        }
        // As BitRelay: nothing for a key with no open inbox there.
        if (m[0] === "EVENT" && o.hostOn && !o.hostOn.has(url)) return void ws.deliver(["OK", m[1].id, false, "blocked: the recipient has no open inbox on this relay"]);
        if (m[0] === "EVENT") {
          ws.deliver(["OK", m[1].id, true, ""]);
          publish(m[1]);
        }
      },
    };
    queueMicrotask(() => {
      if (o.gone?.has(url)) return ws.onclose?.();
      ws.onopen?.();
      if (o.authFirst) ws.deliver(["AUTH", "challenge-1"]);
    });
    return ws;
  };
  return { socket, heard, reply, stored, lists, sends, urls };
}

const until = async (f: () => boolean, ms = 3000) => {
  const end = Date.now() + ms;
  while (!f() && Date.now() < end) await new Promise((r) => setTimeout(r, 10));
  return f();
};

describe("what a session did between its words", () => {
  const steps = (key: string, ...did: string[]) => ({ key, who: "note" as const, text: "", at: 1, steps: did });
  const says = (key: string) => ({ key, who: "agent" as const, text: "Done.", at: 2 });
  it("is one line until something is said, whichever turns it was in", () => {
    const out = foldSteps([steps("a", "Read: x"), { ...steps("b", "Bash: y", "Edit: z"), more: true }, says("c"), steps("d", "Read: w")]);
    expect(out.map((l) => l.key)).toEqual(["a", "c", "d"]);
    expect(out[0]).toMatchObject({ steps: ["Read: x", "Bash: y", "Edit: z"], more: true, text: "Worked, 3+ steps: Read: x · Bash: y · Edit: z" });
    expect(out[2]!.steps).toEqual(["Read: w"]);
  });
  it("says a number, and a plus where its computer may have left some out", () => {
    expect(stepsLabel({ steps: ["a"] })).toBe("1 step");
    expect(stepsLabel({ steps: ["a", "b"] })).toBe("2 steps");
    expect(stepsLabel({ steps: ["a", "b", "c", "d"], more: true })).toBe("4+ steps");
  });
});

describe("a whole exchange with a computer, sealed for real", () => {
  const hosts = () => [{ pubkey: HOST, owner: OWNER, name: "A computer", relays: ["wss://relay.stand-in.test"], addedAt: 1 }];
  const codex = "b2222222-2222-4222-8222-222222222222";
  it("seals a one-time answer to the exact pending request without queueing chat",async()=>{
    const s=standIns({questionTTL:120});
    const a=createAgents({me:()=>OWNER,vault:async()=>vaultOf(OWNER_SK),hosts,relays:()=>[],socket:s.socket});
    a.start();
    try {
      a.looking();
      await a.open(HOST,codex);
      expect(await until(()=>!!a.detail!(HOST,codex).interaction)).toBe(true);
      const id=a.detail!(HOST,codex).interaction!.id;
      expect((await a.answer!(HOST,SESSION,id,[0])).ok).toBe(false);
      expect((await a.answer!(HOST,codex,id,["Allow once"])).ok).toBe(false);
      const sent=a.answer!(HOST,codex,id,[1]);
      expect((await a.answer!(HOST,codex,id,[0])).ok).toBe(false);
      expect((await sent).ok).toBe(true);
      expect(s.heard.filter(c=>["answer","send"].includes(c.verb))).toEqual([{verb:"answer",content:{session:codex,id,answers:[1]}}]);
      expect(JSON.stringify(s.stored)).not.toContain("Run npm test?");
    } finally { a.stop(); }
  });
  it("asks for no list after a moment away, unless a connection went", async () => {
    const s = standIns(), open: AgentsSocket[] = [];
    let ahead = 0;
    const a = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], now: () => Date.now() + ahead,
      socket: (url) => { const ws = s.socket(url); open.push(ws); return ws; } });
    a.start();
    try {
      a.looking();
      expect(await until(() => !!a.computers()[0]?.state)).toBe(true);
      const asked = s.lists.length, back = async (how: "glance" | "resume") => { ahead += 6000; a.looking(how); await new Promise((r) => setTimeout(r, 150)); return s.lists.length - asked; };
      for (let i = 0; i < 5; i++) expect(await back("glance")).toBe(0);
      expect(await back("resume")).toBe(1);
      open.at(-1)!.onclose?.();
      expect(await back("glance")).toBe(2);
    } finally { a.stop(); }
  });
  it("drops a command approval when the user switches threads during signing",async()=>{
    const s=standIns({questionTTL:120});
    const signer=vaultOf(OWNER_SK);
    let block=false, unblock=()=>{};
    const a=createAgents({me:()=>OWNER,vault:async()=>({...signer,sealTo:async (peer,text)=>{
      if(block && text.includes('"answer"')) await new Promise<void>(done=>{unblock=done;block=false;});
      return signer.sealTo(peer,text);
    }}),hosts,relays:()=>[],socket:s.socket});
    a.start();
    try {
      a.looking();
      await a.open(HOST,codex);
      expect(await until(()=>!!a.detail!(HOST,codex).interaction)).toBe(true);
      block=true;
      const pending=a.answer!(HOST,codex,a.detail!(HOST,codex).interaction!.id,[0]);
      expect(await until(()=>!block)).toBe(true);
      await a.open(HOST,SESSION);
      await a.open(HOST,codex);
      unblock();
      expect((await pending).ok).toBe(false);
      expect(s.heard.some(c=>c.verb==="answer")).toBe(false);
    } finally { unblock(); a.stop(); }
  });
  it("lets the other AI go on by one sealed command, hears of it for minutes, and lists the two chats as one", async () => {
    const NEXT = "c3333333-3333-4333-8333-333333333333", PRESS = "d4444444-4444-4444-8444-444444444444";
    const s = standIns({ manualLists: true, says: () => ({ protocol: 6, switches: 1 }), takes: async (c, answer) => {
      await answer({ ok: true, id: c.id, delivery: "preparing" });
      await answer({ ok: true, id: c.id, session: NEXT, kind: "codex", folder: "same", delivery: "started" });
      await answer({ ok: true, how: "app-server", delivery: "completed" });
    } });
    const a = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket });
    a.start();
    try {
      a.looking();
      expect(await until(() => !!a.computers()[0]?.switches && s.lists.length > 0)).toBe(true);
      const heard: Record<string, unknown>[] = [];
      expect((await a.takeover!(HOST, { id: PRESS, session: SESSION, kind: "codex", text: "Go on." }, (c) => void heard.push(c))).ok).toBe(true);
      expect(await until(() => heard.length === 3)).toBe(true);
      expect(heard.map((c) => c.delivery)).toEqual(["preparing", "started", "completed"]);
      expect(s.heard.filter((c) => c.verb === "takeover")).toEqual([{ verb: "takeover", content: { id: PRESS, session: SESSION, kind: "codex", text: "Go on." } }]);
      expect(JSON.stringify(s.stored)).not.toContain("Go on.");
      const at = Math.floor(Date.now() / 1000), row = { where: "runner", state: "idle", title: "Walls", can: ["send"] };
      await s.reply(OWNER, "state", { host: "computer", at: at + 1, sessions: [{ ...row, id: SESSION, kind: "claude", updated: at - 5, goesOn: { kind: "codex", session: NEXT } },
        { ...row, id: NEXT, kind: "codex", updated: at, cameFrom: { kind: "claude", session: SESSION, copy: false } }] }, s.lists.at(-1), at + 1);
      expect(await until(() => a.session(HOST, NEXT) !== null)).toBe(true);
      expect(a.computers()[0]!.state!.sessions.map((x) => x.id)).toEqual([NEXT]);
      expect(a.session(HOST, SESSION)?.goesOn?.session).toBe(NEXT);
    } finally { a.stop(); }
  });
  it("only mirrors current directory entries until expiration, excluding retained history and refused rows", async () => {
    const s = standIns({manualLists:true});
    const at = Math.floor(Date.now()/1000);
    let clock = at*1000;
    const agents = createAgents({me:()=>OWNER, vault:async()=>vaultOf(OWNER_SK), hosts, relays:()=>[], socket:s.socket, now:()=>clock});
    const entry = {id:SESSION, kind:"codex", where:"saved", state:"idle", title:"Project", updated:at, can:["send"]};
    const state = {host:"computer", at, sessions:[entry], browse:true};
    const menu = () => agents.menuSession!(OWNER,HOST,SESSION);
    agents.start();
    try {
      await agents.list();
      expect(await until(()=>s.lists.length===1)).toBe(true);
      const watch = s.lists[0]!;
      await s.reply(OWNER,"state",state,watch,at,at+10);
      expect(await until(()=>!!menu())).toBe(true);
      clock += 10000;
      expect(menu()).toBeNull();
      expect(agents.session(HOST,SESSION)).toBeTruthy();
      await agents.browse!(HOST);
      expect(await until(()=>s.lists.length===2)).toBe(true);
      await s.reply(OWNER,"state",{...state,history:true},s.lists[1],at+10);
      expect(await until(()=>!agents.computers()[0]?.state?.browse)).toBe(true);
      await s.reply(OWNER,"state",{...state,host:"new",sessions:[]},watch,at+11);
      expect(await until(()=>agents.computers()[0]?.state?.host==="new")).toBe(true);
      expect(agents.session(HOST,SESSION)).toBeTruthy();
      expect(menu()).toBeNull();
      await s.reply(OWNER,"state",{...state,sessions:[{...entry,unavailable:true}]},watch,at+12);
      expect(await until(()=>!!agents.session(HOST,SESSION)?.unavailable)).toBe(true);
      expect(menu()).toBeNull();
      await s.reply(OWNER,"state",state,watch,at+13);
      expect(await until(()=>!!menu())).toBe(true);
      clock += 304000;
      expect(menu()).toBeNull();
    } finally { agents.stop(); }
  });

  for (const remote of [false,true]) it("seals only the reviewed same-AI reader to the chosen computer · "+(remote?"remote":"local"), {timeout:12000},async()=>{
    const otherKey=new Uint8Array(32).fill(65), peer=core.getPublicKey(otherKey);
    const reader={id:"d".repeat(32),kind:"codex",question:"Review it?",phase:"proposal",turn:"this-turn"};
    const s=standIns({reader,manualLists:true,compute:true,says:()=>({protocol:6,readers:1}),hostOn:new Set(["wss://relay.stand-in.test"])});
    const paired=()=>hosts().map(h=>({...h,relays:["wss://asleep.test",...h.relays]}));
    const agents=createAgents({me:()=>OWNER,vault:async()=>vaultOf(OWNER_SK),hosts:paired,relays:()=>[],socket:s.socket});
    try {
      agents.start();
      await until(()=>!!s.lists.length);
      await s.reply(OWNER,"state",{host:"Desk",at:Math.floor(Date.now()/1000),sessions:[{kind:"codex",id:SESSION,where:"saved",folder:"/x/demo",state:"idle",can:["send"]}]},s.lists[0]);
      await agents.open(HOST,SESSION);
      expect(await until(()=>!!agents.detail!(HOST,SESSION).helper && !!agents.computers()[0]?.resources)).toBe(true);
      const view=agents.detail!(HOST,SESSION).helper!;
      const desk=agents.computers()[0]!;
      const laptop={...desk,host:{...desk.host,pubkey:peer,name:"Laptop"}};
      const peers=()=>[desk,laptop];
      agents.computers=remote ? peers : ()=>[desk];
      const lead=agents.session(HOST,SESSION)!;
      const only=(change:Partial<typeof laptop>)=>choices([desk,{...laptop,...change}],HOST,lead,view,Date.now()).map(x=>x.target);
      expect(only({})).toEqual([peer,HOST]);
      expect(only({host:{...laptop.host,owner:peer}})).toEqual([HOST]);
      expect(only({silent:true})).toEqual([HOST]);
      expect(only({heardAt:0})).toEqual([HOST]);
      expect(only({readers:false})).toEqual([HOST]);
      const card=helperCard(agents,()=>{},()=>{});
      const review=()=>card(HOST,SESSION,()=>true);
      if (remote) {
        expect(review().lines).toContain("Laptop · /x/demo");
        review().buttons.find(b=>b.label==="Change computer")!.press();
        expect(review().lines).toContain("Desk · /x/demo");
      }
      const pick={target:remote?peer:HOST,folder:"/x/demo",name:remote?"Laptop":"Desk",paired:1};
      await agents.reader!(HOST,SESSION,{...view,question:"Different"}, "start",pick);
      expect(s.heard.some(c=>c.verb==="helper")).toBe(false);
      expect(await agents.reader!(HOST,SESSION,view,"start",pick)).toBe("Helper requested.");
      const sent=s.heard.filter(c=>c.verb==="helper");
      expect(sent).toHaveLength(1);
      const {grant,...actual}=sent[0]!.content;
      expect(actual).toEqual({
        op:"start",id:reader.id,turn:reader.turn,question:reader.question,kind:"codex",session:SESSION,access:"read-only",limit:1,lead:HOST,target:pick.target,folder:pick.folder,
      });
      if (remote) {
        const vault=vaultOf(otherKey);
        const seal=core.readSeal(await vault.open(grant as core.NostrEvent))!;
        expect(seal.pubkey).toBe(OWNER);
        const rumor=JSON.parse(await vault.open(seal));
        expect(rumor.pubkey).toBe(OWNER);
        expect(rumor.tags).toContainEqual(["p",peer]);
        expect(JSON.parse(rumor.content)).toEqual(actual);
      } else expect(grant).toBeUndefined();
    } finally {agents.stop();}
  });

  it("sends back the limits shown on opening a saved Codex chat",async()=>{
    const s=standIns({manualLists:true,resumeLimits:"both"}), at=Math.floor(Date.now()/1000);
    const agents=createAgents({me:()=>OWNER,vault:async()=>vaultOf(OWNER_SK),hosts,relays:()=>[],socket:s.socket});
    try {
      agents.start();
      await until(()=>!!s.lists.length);
      await s.reply(OWNER,"state",{host:"Desk",at,sessions:[{kind:"codex",id:SESSION,where:"saved",can:["send"],state:"idle",updated:at}]},s.lists[0]);
      expect(await until(()=>agents.session(HOST,SESSION)?.where==="saved")).toBe(true);
      await agents.open(HOST,SESSION);
      expect(await until(()=>agents.detail!(HOST,SESSION).resumeLimits==="both")).toBe(true);
      await agents.send(HOST,SESSION,"Read the changes");
      expect(s.heard.find(c=>c.verb==="send")?.content.resumeLimits).toBe("both");
    } finally {agents.stop();}
  });

  const REFUSED={
    folder:"This chat has extra folders, and Codex would go on without them. Open the chat in BitAgents to send it all the same, or go on in Codex on that computer.",
    unavailable:"Its computer can’t check what Codex may do in this chat. Go on with it in Codex on that computer.",
    silent:"Its computer didn’t say what Codex may do in this chat. Try again, or open the chat in BitAgents and send it there.",
    works:"Codex is still at work in this chat. Send it again when it has finished.",
  };
  for (const [limits,no,about] of [["normal","",undefined],["read","","Codex will only read in this chat."],["folder",REFUSED.folder],["both",REFUSED.folder],["unavailable",REFUSED.unavailable]] as const)
    for (const besides of [false,true]) it(`a saved Codex chat that isn't open keeps its limits, or nothing goes · ${limits}${besides ? ", another one open" : ""}`,async()=>{
      const s=standIns({manualLists:true,resumeLimits:limits}), at=Math.floor(Date.now()/1000), other="f2222222-2222-4222-8222-222222222222";
      const agents=createAgents({me:()=>OWNER,vault:async()=>vaultOf(OWNER_SK),hosts,relays:()=>[],socket:s.socket});
      const saved=(id:string)=>({kind:"codex",id,where:"saved",can:["send"],state:"idle",updated:at});
      try {
        agents.start();
        await until(()=>!!s.lists.length);
        await s.reply(OWNER,"state",{host:"Desk",at,sessions:[saved(SESSION),saved(other)]},s.lists[0]);
        expect(await until(()=>agents.session(HOST,SESSION)?.where==="saved")).toBe(true);
        if (besides) {
          await agents.open(HOST,other);
          expect(await until(()=>!!agents.detail!(HOST,other)?.resumeLimits)).toBe(true);
        }
        const r=await agents.send(HOST,SESSION,"Read the changes"), went=s.heard.filter(c=>c.verb==="send");
        expect(s.heard.filter(c=>c.verb==="open" && c.content.session===SESSION)).toHaveLength(1);
        if (no) {
          expect(went).toEqual([]);
          expect([r.ok,r.step,r.said]).toEqual([false,"failed",no]);
          expect(agents.lines(HOST,SESSION).some(l=>l.text==="Read the changes")).toBe(false);
        } else {
          // What the computer said, and not a word more about what the chat may do.
          expect(went.map(c=>c.content)).toEqual([{session:SESSION,text:"Read the changes",resumeLimits:limits}]);
          expect([r.ok,r.about]).toEqual([true,about]);
        }
        // The one they have open stays the one that is followed.
        if (besides) expect(agents.detail!(HOST,other)?.resumeLimits).toBe(limits);
      } finally {agents.stop();}
    });

  for (const [how,no] of [["silent",REFUSED.silent],["refused",REFUSED.silent],["wordless",REFUSED.silent],["works",REFUSED.works]] as const) it("nothing goes to a closed Codex chat whose limits its computer doesn't say · "+how,async()=>{
    vi.useFakeTimers();
    const s=standIns({manualLists:true,noLimits:how}), at=Math.floor(Date.now()/1000);
    const agents=createAgents({me:()=>OWNER,vault:async()=>vaultOf(OWNER_SK),hosts,relays:()=>[],socket:s.socket});
    try {
      agents.start();
      await vi.advanceTimersByTimeAsync(500);
      await s.reply(OWNER,"state",{host:"Desk",at,sessions:[{kind:"codex",id:SESSION,where:"saved",can:["send"],state:"idle",updated:at}]},s.lists[0]);
      await vi.advanceTimersByTimeAsync(500);
      expect(agents.session(HOST,SESSION)?.where).toBe("saved");
      const sending=agents.send(HOST,SESSION,"Read the changes");
      await vi.advanceTimersByTimeAsync(how==="works" ? 21000 : 9000);
      expect(await sending).toEqual({ok:false,step:"failed",said:no});
      expect(s.heard.filter(c=>c.verb==="open")).toHaveLength(1);
      expect(s.heard.filter(c=>c.verb==="send")).toEqual([]);
    } finally {agents.stop();vi.useRealTimers();}
  });

  // Two comments in a row: the second comes while Codex is at work on the first, and the list says so in between.
  it("a second one for a closed Codex chat waits for its turn to end, and goes with the limits said then",async()=>{
    let over!:()=>void;
    const ended=new Promise<void>(done=>{over=done;});
    const s=standIns({manualLists:true,resumeLimits:"read",worksFirst:()=>ended}), at=Math.floor(Date.now()/1000);
    const agents=createAgents({me:()=>OWNER,vault:async()=>vaultOf(OWNER_SK),hosts,relays:()=>[],socket:s.socket});
    const state=(more:object)=>s.reply(OWNER,"state",{host:"Desk",at,sessions:[{kind:"codex",id:SESSION,where:"saved",can:["send"],state:"idle",updated:at,...more}]},s.lists.at(-1));
    const sends=()=>s.heard.filter(c=>c.verb==="send");
    try {
      agents.start();
      await until(()=>!!s.lists.length);
      await state({});
      expect(await until(()=>!!agents.session(HOST,SESSION)?.can.includes("send"))).toBe(true);
      const sending=agents.send(HOST,SESSION,"The second of two");
      expect(await until(()=>s.heard.some(c=>c.verb==="open"))).toBe(true);
      await state({state:"working",can:[]});
      expect(await until(()=>!agents.session(HOST,SESSION)?.can.includes("send"))).toBe(true);
      expect(sends()).toEqual([]);
      const lists=s.lists.length;
      over();
      expect(await until(()=>s.lists.length>lists)).toBe(true);
      expect(sends()).toEqual([]);
      await state({});
      expect(await sending).toMatchObject({ok:true,about:"Codex will only read in this chat."});
      expect(sends().map(c=>c.content)).toEqual([{session:SESSION,text:"The second of two",resumeLimits:"read"}]);
    } finally {agents.stop();}
  });

  for (const stop of ["ok","silent","wrong"] as const) it("Stop needs the matching sealed confirmation · "+stop,async()=>{
    vi.useFakeTimers();
    const s=standIns({manualLists:true,stop});
    const agents=createAgents({me:()=>OWNER,vault:async()=>vaultOf(OWNER_SK),hosts,relays:()=>[],socket:s.socket});
    try {
      agents.start();
      await vi.advanceTimersByTimeAsync(30);
      const opening=agents.open(HOST,SESSION);
      await vi.advanceTimersByTimeAsync(500);
      await opening;
      expect(agents.detail!(HOST,SESSION).stopTurn).toBe("active");
      await agents.stopTurn!(HOST,SESSION,"old");
      const answer=agents.stopTurn!(HOST,SESSION,"active");
      expect(agents.stopStatus!(HOST,SESSION)).toBe("Stopping…");
      await agents.stopTurn!(HOST,SESSION,"active");
      await vi.advanceTimersByTimeAsync(13000);
      expect(await answer).toBe(stop==="ok" ? "Stopped." : "It isn't clear whether it stopped.");
      expect(s.heard.filter(c=>c.verb==="stop").map(c=>c.content)).toEqual([{session:SESSION,turn:"active"}]);
    } finally {agents.stop();vi.useRealTimers();}
  });

  for (const kind of ["claude","codex"]) it(kind+" read receipt clears only the matching notice and is sent once",async()=>{
    const s=standIns({manualLists:true}), at=Math.floor(Date.now()/1000);
    const agents=createAgents({me:()=>OWNER,vault:async()=>vaultOf(OWNER_SK),hosts,relays:()=>[],socket:s.socket});
    try {
      agents.start();
      await until(()=>!!s.lists.length);
      const event="a".repeat(32);
      await s.reply(OWNER,"state",{host:"Desk",at,sessions:[{kind,id:SESSION,state:kind==="claude"?"stopped":"idle",notice:{id:event,kind:"done"}}]},s.lists[0]);
      expect(await until(()=>agents.session(HOST,SESSION)?.notice?.id===event)).toBe(true);
      agents.noticeSeen!(HOST,SESSION,"b".repeat(32));
      agents.noticeSeen!(HOST,SESSION,event);
      agents.noticeSeen!(HOST,SESSION,event);
      expect(await until(()=>!agents.session(HOST,SESSION)?.notice)).toBe(true);
      expect(s.heard.filter(c=>c.verb==="seen").map(c=>c.content)).toEqual([{session:SESSION,event}]);
    } finally {agents.stop();}
  });

  it("finds a single earlier chat without following it or granting a send route",async()=>{
    const s=standIns({manualLists:true,paged:true});
    const agents=createAgents({me:()=>OWNER,vault:async()=>vaultOf(OWNER_SK),hosts,relays:()=>[],socket:s.socket});
    agents.start();
    try {
      expect(await agents.findChat!(HOST,SESSION,"codex")).toBe("found");
      expect(agents.session(HOST,SESSION)?.can).toEqual([]);
      expect(agents.lines(HOST,SESSION)).toEqual([]);
      expect(s.heard.filter(x=>x.verb==="open").map(x=>x.content)).toEqual([{session:SESSION,before:1}]);
    } finally {agents.stop();}
  });
  it("a start from main still accepts its sealed answer after 50 seconds",async()=>{
    vi.useFakeTimers();
    const s=standIns({manualLists:true});
    const agents=createAgents({me:()=>OWNER,vault:async()=>vaultOf(OWNER_SK),hosts,relays:()=>[],socket:s.socket});
    try {
      agents.start();
      let ticket="";
      const pending=agents.startSession!(HOST,{kind:"codex",folder:"/w",text:"Paint.",from:"main"},id=>{ticket=id;});
      await vi.advanceTimersByTimeAsync(50_000);
      const starts=s.heard.filter(e=>e.verb==="start");
      expect(starts).toHaveLength(1);
      expect(starts[0]!.content.from).toBe("main");
      await s.reply(OWNER,"result",{ok:true,delivery:"started",session:SESSION,kind:"codex"},ticket);
      await vi.advanceTimersByTimeAsync(100);
      expect(await pending).toMatchObject({answered:true,ok:true,content:{session:SESSION}});
    } finally {agents.stop();vi.useRealTimers();}
  });

  it("a thread that was started here goes by its first words, until its computer names it", async () => {
    const NEW = "12345678-aaaa-4000-8000-0000000000aa", s = standIns({ manualLists: true, starts: NEW }), at = Math.floor(Date.now() / 1000);
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket });
    const named = (title: string) => until(() => agents.session(HOST, NEW)?.title === title);
    const list = (n: number, title: string) => s.reply(OWNER, "state", { host: "laptop", at: at + n, sessions: [{ id: NEW, kind: "codex", where: "saved", title, state: "idle", updated: at + n, can: [] }] }, undefined, at + n);
    agents.start();
    try {
      let ticket = "";
      const r = await agents.startSession!(HOST, { kind: "codex", folder: "/w", text: "  Paint the\n door.  " }, id=>{ticket=id;});
      expect(ticket).toMatch(/^[a-f0-9]{64}$/);
      expect(agents.startedSession!(HOST,ticket,"codex")).toBe(NEW);
      expect(agents.startedSession!(HOST,ticket,"claude")).toBeUndefined();
      expect(agents.startedSession!(OWNER,ticket,"codex")).toBeUndefined();
      expect(r.ok).toBe(true);
      expect(await named("Paint the door.")).toBe(true);
      await list(2, "");
      expect(await until(() => agents.session(HOST, NEW)?.state === "idle")).toBe(true);
      expect(agents.session(HOST, NEW)?.title).toBe("Paint the door.");
      await list(3, "Door, painted");
      expect(await named("Door, painted")).toBe(true);
    } finally { agents.stop(); }
  });

  it("a late startup announcement can only narrow the current directory, never add or renew menu rows", async () => {
    const s = standIns({manualLists:true});
    const at = Math.floor(Date.now()/1000);
    let clock = at*1000;
    const agents = createAgents({me:()=>OWNER, vault:async()=>vaultOf(OWNER_SK), hosts,
      relays:()=>[], socket:s.socket, now:()=>clock});
    const entry = {id:SESSION,kind:"codex",where:"saved",state:"idle",title:"Project",updated:at,can:["send"]};
    const menu = () => agents.menuSession!(OWNER,HOST,SESSION);
    const send = async (n:number, sessions:unknown[], request?:string) => {
      const host = "reply-" + n;
      await s.reply(OWNER,"state",{host,at:at+n,sessions,started:!request},request,at+n,at+(request ? 20 : 120));
      expect(await until(()=>agents.computers()[0]?.state?.host === host)).toBe(true);
      // The name it gives itself is the one every screen gets, whatever its entry was made with.
      expect(agents.computers()[0]!.host).toEqual({ ...hosts()[0], name: host });
    };
    agents.start();
    try {
      await agents.list();
      expect(await until(()=>s.lists.length===1)).toBe(true);
      const watch = s.lists[0]!;
      await send(1,[entry]);
      expect(menu()).toBeNull();
      await send(2,[entry],watch);
      const first = menu();
      expect(first).toBeTruthy();
      await send(3,[entry]);
      expect(menu()).toBeTruthy();
      expect(menu()).not.toBe(first);
      let n = 3;
      for (const rows of [[], [{...entry,unavailable:true}], [{...entry,updated:at+1}], [{...entry,kind:"claude"}], [{...entry,state:"working"}]]) {
        await send(++n, rows);
        expect(menu()).toBeNull();
        await send(++n,[entry]);
        expect(menu()).toBeNull();
        await send(++n,[entry],watch);
        expect(menu()).toBeTruthy();
      }
      await send(++n,[entry]);
      clock += 20000;
      expect(menu()).toBeNull();
    } finally { agents.stop(); }
  },15000);

  it("ignores an old watch after unlink, lost access, sign-out or an account round trip", async () => {
    const s = standIns({manualLists:true});
    let owner: string | null = OWNER, linked=true, ready=true;
    const agents = createAgents({me:()=>owner, vault:async()=>vaultOf(OWNER_SK),
      hosts:()=>linked && owner===OWNER ? hosts() : [], relays:()=>[], socket:s.socket,ready:()=>ready});
    const menu = () => agents.menuSession!(OWNER,HOST,SESSION);
    let at = Math.floor(Date.now()/1000);
    const send = async (request?:string) => {
      const name = "reply-" + (++at);
      await s.reply(OWNER,"state",{host:name,at,sessions:[{id:SESSION,kind:"claude",state:"idle",title:name}]},request,at);
      expect(await until(()=>agents.session(HOST,SESSION)?.title===name)).toBe(true);
    };
    agents.start();
    try {
      for (const reset of ["unlink","access","logout","switch"]) {
        const count=s.lists.length;
        await agents.list();
        expect(await until(()=>s.lists.length>count)).toBe(true);
        const watch=s.lists[count]!;
        await send(watch);
        expect(menu()).toBeTruthy();
        if (reset==="unlink") linked=false;
        if (reset==="access") ready=false;
        if (reset==="logout") owner=null;
        if (reset==="switch") owner=HOST;
        agents.start();
        expect(menu()).toBeNull();
        linked=ready=true;
        owner=OWNER;
        agents.start();
        await send(watch);
        expect(menu()).toBeNull();
        await send();
        expect(menu()).toBeNull();
      }
    } finally { agents.stop(); }
  },15000);

  it("does not open a thread if the owner signed out and back in while waiting for the signer", async () => {
    const s = standIns({manualLists:true});
    let owner: string | null = OWNER;
    let release!: () => void;
    const waiting = new Promise<void>(resolve => { release = resolve; });
    const agents = createAgents({me:()=>owner, hosts, relays:()=>[], socket:s.socket,
      vault:async()=>{ await waiting; return vaultOf(OWNER_SK); }});
    agents.start();
    try {
      const pending = agents.open(HOST, SESSION);
      owner = null;
      agents.start();
      owner = OWNER;
      agents.start();
      release();
      await pending;
      expect(s.stored.some(e => e.tags.some(t => t[0] === "p" && t[1] === HOST))).toBe(false);
    } finally { agents.stop(); }
  });

  it("does not send jobs or resources to pre-compute hosts", async () => {
    const s = standIns({legacy:true});
    const agents = createAgents({ me:()=>OWNER, vault:async()=>vaultOf(OWNER_SK), hosts, relays:()=>[], socket:s.socket });
    agents.start();
    agents.looking();
    expect(await until(()=>!!agents.computers()[0]?.noCompute)).toBe(true);
    expect(s.heard.some(m=>["resources","jobs"].includes(m.verb))).toBe(false);
    agents.stop();
  });
  it("follows a computer to its new relays, and leaves the old one only once they carry both ways (nswp-agents D390)", async () => {
    const NEW = "wss://new.stand-in.test", BOTH = "wss://both.stand-in.test", OLD = "wss://old.stand-in.test";
    let kept = [BOTH, OLD];
    const saved: string[][] = [];
    const move: { to?: string[]; shut: Set<string> } = { shut: new Set([NEW]) };
    const s = standIns({ move });
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), relays: () => [], socket: s.socket,
      hosts: () => [{ pubkey: HOST, owner: OWNER, name: "A computer", relays: kept, addedAt: 1 }],
      moved: (pubkey, relays) => (expect(pubkey).toBe(HOST), saved.push(relays), (kept = relays), true) });
    const asked = () => s.heard.filter((h) => h.verb === "status").length;
    agents.start();
    agents.looking();
    expect(await until(() => asked() === 1 && !!agents.computers()[0]?.state)).toBe(true);
    await new Promise((r) => setTimeout(r, 100));
    expect([...s.urls].sort()).toEqual([BOTH, OLD]);

    // Its host starts again, now to move: asked what it is, it says where to, and this page is on both.
    move.to = [NEW, BOTH];
    await new Promise((r) => setTimeout(r, 1100));
    await s.reply(OWNER, "state", { host: "laptop", at: Math.floor(Date.now() / 1000), started: true, sessions: [] });
    expect(await until(() => s.urls.has(NEW))).toBe(true);
    expect([...s.urls].sort()).toEqual([BOTH, NEW, OLD]);
    // The new relay takes commands, but brings no answer yet: nothing is left.
    await agents.list(HOST);
    await new Promise((r) => setTimeout(r, 300));
    expect(saved).toEqual([]);
    expect(s.urls.has(OLD)).toBe(true);

    move.shut.clear();
    await agents.list(HOST);
    expect(await until(() => saved.length > 0)).toBe(true);
    expect(saved).toEqual([[NEW, BOTH]]);
    expect(await until(() => !s.urls.has(OLD))).toBe(true);
    expect([...s.urls].sort()).toEqual([BOTH, NEW]);
    agents.stop();
  });
  describe("a computer whose kept relays are gone (23 December 2026)", () => {
    const GONE = "wss://gone.stand-in.test", HERS = "wss://hers.stand-in.test", BIT = "wss://bit.stand-in.test";
    /** The page, its clock set forward by hand; `tick` is its round every five seconds. */
    const page = (s: ReturnType<typeof standIns>, more: Partial<Parameters<typeof createAgents>[0]> = {}, kept = { list: [GONE] }) => {
      let ahead = 0;
      const saved: string[][] = [];
      const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), relays: () => [BIT], socket: s.socket, now: () => Date.now() + ahead,
        hosts: () => [{ pubkey: HOST, owner: OWNER, name: "laptop", relays: kept.list, addedAt: 1 }],
        moved: (_, relays) => (saved.push(relays), (kept.list = relays), true), ...more });
      const tick = async (ms = 5000) => {
        ahead += ms;
        agents.looking("check");
        vi.advanceTimersByTime(5000);
        await new Promise((r) => setTimeout(r, 250));
      };
      agents.start();
      agents.looking();
      return { agents, saved, kept, tick };
    };
    beforeEach(() => { vi.useFakeTimers({ toFake: ["setInterval", "clearInterval"] }); });
    afterEach(() => { vi.useRealTimers(); });

    it("finds it by the page's own relay, and keeps the list it names", async () => {
      const s = standIns({ gone: new Set([GONE]), hostOn: new Set([BIT, HERS]), says: () => ({ protocol: 5, relays: [GONE, HERS], moveTo: [BIT, HERS] }) });
      const p = page(s);
      expect(s.urls.size).toBe(0);
      for (let i = 0; i < 8 && !p.saved.length; i++) await p.tick();
      expect(p.saved).toEqual([[BIT, HERS]]);
      expect(p.agents.computers()[0]).toMatchObject({ trouble: "", silent: false, outdated: false });
      expect(p.agents.session(HOST, SESSION)).not.toBeNull();
      await p.tick();
      expect([...s.urls].sort()).toEqual([BIT, HERS]);
      p.agents.stop();
    }, 15_000);

    it("finds it by their own inbox list where this page's relay doesn't have it", async () => {
      const s = standIns({ gone: new Set([GONE]), hostOn: new Set([HERS]), says: () => ({ protocol: 5, relays: [HERS] }) });
      const p = page(s, { inboxRelays: async () => [HERS] });
      for (let i = 0; i < 8 && !p.saved.length; i++) await p.tick();
      expect(p.saved).toEqual([[HERS]]);
      p.agents.stop();
    }, 15_000);

    it("asks their account again while it isn't found, and goes by the list another device kept there", async () => {
      const s = standIns({ gone: new Set([GONE]), hostOn: new Set([HERS]) });
      let looks = 0;
      const p = page(s, { lookAgain: () => { looks++; } });
      for (let i = 0; i < 4; i++) await p.tick();
      expect(looks).toBe(1);
      expect(p.agents.computers()[0]!.trouble).toContain("can't be reached");
      await p.tick(121_000);
      expect(looks).toBe(2);
      p.kept.list = [HERS];
      await p.tick();
      await p.tick();
      expect(p.agents.computers()[0]!.state).not.toBeNull();
      expect(s.urls.has(BIT)).toBe(false);
      p.agents.stop();
    }, 15_000);

    it("never calls it out of date for not answering while it is away, and asks again", async () => {
      const gone = new Set([GONE]);
      const s = standIns({ gone, hostOn: new Set([GONE]), says: () => ({ protocol: 5, version: "0.9", relays: [GONE] }) });
      const p = page(s);
      for (let i = 0; i < 4; i++) await p.tick();
      expect(s.heard).toEqual([]);
      gone.clear();
      expect(await until(() => s.urls.has(GONE), 9000)).toBe(true);
      for (let i = 0; i < 3 && !p.agents.computers()[0]!.version; i++) await p.tick();
      expect(p.agents.computers()[0]).toMatchObject({ version: "0.9", outdated: false, trouble: "" });
      p.agents.stop();
    }, 20_000);

    it("says on the thread itself why its messages don't load", async () => {
      const s = standIns({ gone: new Set([GONE]), hostOn: new Set([HERS]) });
      const p = page(s);
      void p.agents.open(HOST, SESSION);
      for (let i = 0; i < 4; i++) await p.tick();
      expect(p.agents.historyStatus!(HOST, SESSION)).toMatchObject({ text: "No connection to laptop. Messages load once it’s back.", retry: true });
      p.agents.stop();
    }, 15_000);
  });
  it("takes over a computer's whole list from any answer, not only in a move", async () => {
    const ONE = "wss://one.stand-in.test", TWO = "wss://two.stand-in.test";
    let kept = [ONE];
    const s = standIns({ says: () => ({ protocol: 5, relays: [ONE, TWO] }) });
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), relays: () => [], socket: s.socket,
      hosts: () => [{ pubkey: HOST, owner: OWNER, name: "laptop", relays: kept, addedAt: 1 }], moved: (_, r) => ((kept = r), true) });
    agents.start();
    agents.looking();
    expect(await until(() => s.urls.has(TWO))).toBe(true);
    await agents.list(HOST);
    expect(await until(() => kept.length === 2)).toBe(true);
    expect(kept).toEqual([ONE, TWO]);
    agents.stop();
  });
  it("stays on both where the new relays can't be kept, and takes no list that isn't one", async () => {
    const NEW = "wss://new.stand-in.test", OLD = "wss://old.stand-in.test";
    const at = async (to: string[], moved: () => boolean) => {
      const s = standIns({ move: { to, shut: new Set() } });
      const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), relays: () => [], socket: s.socket, moved,
        hosts: () => [{ pubkey: HOST, owner: OWNER, name: "A computer", relays: [OLD], addedAt: 1 }] });
      agents.start();
      agents.looking();
      await until(() => s.heard.some((h) => h.verb === "status"));
      await new Promise((r) => setTimeout(r, 200));
      await agents.list(HOST);
      await agents.list(HOST);
      await new Promise((r) => setTimeout(r, 200));
      agents.stop();
    };
    const tries: number[] = [];
    const s = standIns({ move: { to: [NEW], shut: new Set() } });
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), relays: () => [], socket: s.socket, moved: () => (tries.push(1), false),
      hosts: () => [{ pubkey: HOST, owner: OWNER, name: "A computer", relays: [OLD], addedAt: 1 }] });
    agents.start();
    agents.looking();
    expect(await until(() => s.urls.has(NEW))).toBe(true);
    await new Promise((r) => setTimeout(r, 50));
    await agents.list(HOST);
    expect(await until(() => tries.length > 0)).toBe(true);
    await agents.list(HOST);
    await new Promise((r) => setTimeout(r, 200));
    expect([...s.urls].sort()).toEqual([NEW, OLD]);
    expect(tries).toEqual([1]);
    agents.stop();
    for (const bad of [["ws://plain.test"], ["not one"], []]) {
      let told = 0;
      await at(bad, () => (told++, true));
      expect(told).toBe(0);
    }
  });
  it("hears what a computer has and its named jobs, and follows a run to its end (nswp-agents D346)", async () => {
    const s = standIns({ compute: true });
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket });
    agents.start();
    agents.looking();
    expect(await until(() => !!agents.computers()[0]?.resources && !!agents.computers()[0]?.jobs)).toBe(true);
    const v = agents.computers()[0]!;
    expect(v.resources!.cpu.cores).toBe(8);
    expect(v.resources!.repos.map((r) => r.name)).toEqual(["bitportal"]);
    expect(v.jobs!.map((j) => j.name)).toEqual(["gate"]);
    const updates: string[] = [];
    const r = await agents.run!(HOST, "gate", (u) => updates.push(`${u.state}:${u.tail}`));
    expect(r.ok).toBe(true);
    expect(r.run?.state).toBe("running");
    expect(s.heard.find((h) => h.verb === "run")?.content).toEqual({ job: "gate" });
    expect(await until(() => updates.includes("passed:301 passed"))).toBe(true);
    expect(updates).toEqual(["running:", "running:142 tests so far", "passed:301 passed"]);
    expect(agents.runs!(HOST)[0]).toMatchObject({ run: "0123456789ab", state: "passed", exit: 0 });
    expect(await until(() => !!agents.computers()[0]?.backlog?.runner)).toBe(true);
    const listed = await agents.backlog!({ op: "list" });
    expect(listed.ok).toBe(true);
    expect((listed.content.items as { title: string }[])[0]!.title).toBe("Hand menu");
    expect(s.heard.find((h) => h.verb === "backlog")?.content).toEqual({ op: "list" });
    const no = await agents.run!(HOST, "deploy");
    expect(no).toMatchObject({ ok: false, said: "no job named deploy on laptop" });
    agents.stop();
  });
  it("routes roster approval only to the chosen BitRelay computer", async () => {
    const s = standIns({ compute: true });
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket });
    agents.start();
    agents.looking();
    try {
      expect(await until(() => !!agents.computers()[0]?.backlog?.bitRelayOnly)).toBe(true);
      expect((await agents.backlog!({op:"roster"}, OWNER)).ok).toBe(false);
      expect((await agents.backlog!({op:"roster"})).ok).toBe(false);
      expect((await agents.backlog!({op:"roster"}, HOST)).ok).toBe(true);
      expect(s.heard.filter(h=>h.verb==="backlog")).toHaveLength(1);
    } finally { agents.stop(); }
  });
  /** The stand-in relay, going away right after a message is written to it, before it says it took it: `cuts` times.
   *  `takes`: whether it had it all the same. Then it is away for `downMs`. */
  const dropping = (s: ReturnType<typeof standIns>, o: { cuts: number; takes: boolean; downMs?: number }) => {
    const wrote: string[] = [];
    let cuts = o.cuts, downUntil = 0;
    const socket = (url: string): AgentsSocket => {
      if (Date.now() < downUntil) {
        const dead = { readyState: 3, onopen: null, onmessage: null, onclose: null as (() => void) | null, onerror: null, send() {}, close() {} };
        setTimeout(() => dead.onclose?.(), 5);
        return dead as unknown as AgentsSocket;
      }
      const ws = s.socket(url) as AgentsSocket & { deliver(m: unknown[]): void };
      const send = ws.send.bind(ws), deliver = ws.deliver;
      let gone = false;
      ws.deliver = (m) => { if (!gone) deliver(m); };
      ws.send = (data: string) => {
        const m = JSON.parse(data);
        // Only a message with words, as its label says: what the page asks by itself meanwhile isn't cut.
        if (m[0] !== "EVENT" || !m[1].tags.some((t: string[]) => t[0] === "l" && t[1] === "message")) return send(data);
        wrote.push(m[1].id);
        if (cuts <= 0) return send(data);
        cuts--;
        gone = true;
        downUntil = Date.now() + (o.downMs ?? 0);
        if (o.takes) send(data);
        setTimeout(() => ws.onclose?.(), 5);
      };
      return ws;
    };
    return { socket, wrote };
  };
  const openTo = async (d: ReturnType<typeof dropping>) => {
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: d.socket });
    agents.start();
    agents.looking();
    for (let i = 0; i < 50 && !agents.session(HOST, codex)?.can.includes("send"); i++) await vi.advanceTimersByTimeAsync(100);
    expect(agents.session(HOST, codex)?.can).toContain("send");
    return agents;
  };
  const wordsOf = (a: ReturnType<typeof createAgents>) => a.lines(HOST, codex).filter((l) => l.who === "you").length;
  for (const takes of [true, false])
    it(`sends the same message again by itself where the relay went before answering (it had it: ${takes})`, async () => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      const s = standIns(), d = dropping(s, { cuts: 1, takes });
      const agents = await openTo(d);
      const sending = agents.send(HOST, codex, "Once, please");
      await vi.advanceTimersByTimeAsync(5000);
      expect(await sending).toMatchObject({ ok: true });
      expect(d.wrote).toHaveLength(2);
      expect(new Set(d.wrote).size).toBe(1);
      expect(new Set(s.sends).size).toBe(1);
      expect(wordsOf(agents)).toBe(1);
      expect(agents.lines(HOST, codex).some((l) => /Not sent|may have arrived/.test(l.text))).toBe(false);
      agents.stop();
      vi.useRealTimers();
    });
  // The orchestrator, 2026-12-22: short words are often sent twice on purpose ("continue"), and those must go.
  for (const then of ["the agent answers", "its turn ends", "four minutes pass"])
    it(`the same words go as a new message once it arrived and ${then}`, async () => {
      vi.useFakeTimers({ shouldAdvanceTime: true });
      try {
        const s = standIns({ deferSend: true }), d = dropping(s, { cuts: 1, takes: true, downMs: 20_000 });
        const agents = await openTo(d);
        const turns = (...words: string[]) => s.reply(OWNER, "messages", { session: codex, at: Math.floor(Date.now() / 1000), state: "working", turns: words.map((w, i) => ({ who: "agent", at: new Date(Date.now() - 60_000 + i * 1000).toISOString(), words: w })) });
        void agents.open(HOST, codex);
        await vi.advanceTimersByTimeAsync(500);
        await turns("Step one is done.");
        await vi.advanceTimersByTimeAsync(500);
        expect(agents.lines(HOST, codex).some((l) => l.text === "Step one is done.")).toBe(true);
        const first = agents.send(HOST, codex, "continue");
        await vi.advanceTimersByTimeAsync(16_000);
        expect(await first).toMatchObject({ ok: false });
        await vi.advanceTimersByTimeAsync(20_000);
        await s.reply(OWNER, "result", { ok: true, how: "resume", delivery: "started" }, s.sends[0]);
        if (then === "the agent answers") await turns("Step one is done.", "Step two is done.");
        if (then === "its turn ends") await s.reply(OWNER, "result", { ok: true, how: "resume", delivery: "completed" }, s.sends[0]);
        await vi.advanceTimersByTimeAsync(then === "four minutes pass" ? 240_000 : 500);
        const second = agents.send(HOST, codex, "continue");
        await vi.advanceTimersByTimeAsync(1000);
        expect(await second).toMatchObject({ ok: true, said: expect.stringMatching(/^Sent/) });
        expect(new Set(s.sends).size).toBe(2);
        agents.stop();
      } finally {
        vi.useRealTimers();
      }
    });
  it("says it won't run twice only while that holds, and to look first after that", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      const s = standIns({ deferSend: true }), d = dropping(s, { cuts: 1, takes: true, downMs: 30_000 });
      const agents = await openTo(d);
      const notes = () => agents.lines(HOST, codex).filter((l) => /arrived/.test(l.text)).map((l) => l.text);
      const first = agents.send(HOST, codex, "Once, please");
      await vi.advanceTimersByTimeAsync(16_000);
      await first;
      await vi.advanceTimersByTimeAsync(80_000);
      expect(notes()).toEqual([expect.stringContaining("it won't run twice")]);
      await vi.advanceTimersByTimeAsync(6_000);
      expect(notes()).toEqual(["Not sure it arrived. Look before you send it again."]);
      // Its computer's word, however late, takes the note away.
      await s.reply(OWNER, "result", { ok: true, how: "resume", delivery: "started" }, s.sends[0]);
      await vi.advanceTimersByTimeAsync(500);
      expect(notes()).toEqual([]);
      agents.stop();
    } finally {
      vi.useRealTimers();
    }
  });
  it("says where a message is as its computer answers, and never that a refused one is there", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      const s = standIns({ deferSend: true }), agents = await openTo(dropping(s, { cuts: 0, takes: true }));
      const where = (words: string) => deliveryLabel(agents.lines(HOST, codex).find((l) => l.who === "you" && l.text === words)!);
      const answers: [string, object[], string][] = [
        ["A wall", [{ ok: true, how: "queue", delivery: "queued" }, { ok: false, how: "exec", delivery: "failed", why: "the turn ended with 1" }], "You · On your computer"],
        ["A gate", [{ ok: false, how: "queue", delivery: "failed", why: "the chat is gone" }], "You · Not sent"],
        ["A roof", [{ ok: true, how: "queue", delivery: "queued" }, { ok: false, how: "queue", delivery: "failed", why: "the chat is gone" }], "You · Not sent"],
        ["A moat", [{ ok: false, how: "claude -p", delivery: "unknown" }], "You · Not sure it arrived"],
      ];
      for (const [words, said, then] of answers) {
        const sending = agents.send(HOST, codex, words);
        await vi.advanceTimersByTimeAsync(1000);
        expect(await sending).toMatchObject({ ok: true });
        expect(where(words)).toBe("You · Sent");
        for (const one of said) await s.reply(OWNER, "result", one, s.sends.at(-1)), await vi.advanceTimersByTimeAsync(300);
        expect(where(words), words).toBe(then);
      }
      agents.stop();
    } finally {
      vi.useRealTimers();
    }
  });
  it("a second press of Send sends the very same message, and nothing at all once its computer has said it came", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    try {
      for (const answers of [false, true]) {
        const s = standIns({ deferSend: true }), d = dropping(s, { cuts: 1, takes: true, downMs: 20_000 });
        const agents = await openTo(d);
        const first = agents.send(HOST, codex, "Once, please");
        await vi.advanceTimersByTimeAsync(16_000);
        expect(await first).toMatchObject({ ok: false, said: expect.stringMatching(/may have arrived.*says whether to send it again/) });
        expect(agents.lines(HOST, codex).filter((l) => /may have arrived.*send it again now: it won't run twice/.test(l.text))).toHaveLength(1);
        await vi.advanceTimersByTimeAsync(20_000);
        if (answers) {
          await s.reply(OWNER, "result", { ok: true, how: "resume", delivery: "started" }, s.sends[0]);
          await vi.advanceTimersByTimeAsync(200);
          expect(agents.lines(HOST, codex).some((l) => /may have arrived/.test(l.text))).toBe(false);
        }
        const second = agents.send(HOST, codex, "Once, please");
        await vi.advanceTimersByTimeAsync(1000);
        expect(await second).toMatchObject({ ok: true });
        expect(d.wrote).toHaveLength(answers ? 1 : 2);
        expect(new Set(s.sends).size).toBe(1);
        expect(wordsOf(agents)).toBe(1);
        expect(agents.lines(HOST, codex).some((l) => /may have arrived/.test(l.text))).toBe(false);
        // The same words once more, now that it is settled, are a message of their own.
        const third = agents.send(HOST, codex, "Once, please");
        await vi.advanceTimersByTimeAsync(1000);
        expect(await third).toMatchObject({ ok: true });
        expect(new Set(s.sends).size).toBe(2);
        agents.stop();
      }
    } finally {
      vi.useRealTimers();
    }
  });
  it("recovers distinct interrupted sends from their exact sealed results without sending them again", async () => {
    const s = standIns({deferSend:true,eose:true});
    const tickets = new Map<string,string>();
    const make = () => createAgents({ me: () => OWNER, hosts, relays: () => [], socket: s.socket,
      vault: async () => vaultOf(OWNER_SK), receiptStore: {
        get length() { return tickets.size; },
        key: i => Array.from(tickets.keys())[i] ?? null,
        getItem: k => tickets.get(k) ?? null,
        setItem: (k,v) => { tickets.set(k,v); },
        removeItem: k => { tickets.delete(k); },
      } });
    const first = make();
    const text = "Please check the glass again.";
    first.start();
    try {
      await first.list();
      expect(await until(() => !!first.session(HOST,SESSION))).toBe(true);
      for (let i=0; i<2; i++) expect((await first.send(HOST,SESSION,text)).ok).toBe(true);
      expect(await until(() => s.sends.length === 2)).toBe(true);
      expect(s.sends[0]).not.toEqual(s.sends[1]);
      expect(tickets.size).toBe(2);
      const stored = JSON.stringify([...tickets]);
      for (const secret of [text,OWNER,HOST,SESSION]) expect(stored).not.toContain(secret);
    } finally { first.stop(); }
    // One result is in the relay backlog on the next visit. The other arrives live.
    await s.reply(OWNER,"result",{ok:true, delivery:"queued"},s.sends[1]);
    const second = make();
    const recovered = () => second.lines(HOST, SESSION).filter(l=>l.key.startsWith("interrupted-"));
    second.start();
    try {
      await second.list();
      expect(await until(()=>!!second.session(HOST,SESSION))).toBe(true);
      await second.open(HOST,SESSION);
      expect(await until(()=>recovered().some(l=>l.text.includes("On your computer")))).toBe(true);
      expect(recovered().filter(l=>l.text.includes("Not sure it arrived"))).toHaveLength(1);
      expect(second.lines(HOST,codex).some(l=>l.key.startsWith("interrupted-"))).toBe(false);
      expect(tickets.size).toBe(1);
      await s.reply(OWNER,"result",{ok:true,delivery:"completed"},s.sends[0]);
      expect(await until(()=>recovered().some(l=>l.text.includes("The agent has finished with it")))).toBe(true);
      expect(recovered()).toHaveLength(2);
      expect(tickets.size).toBe(0);
      expect(s.sends).toHaveLength(2);
    } finally { second.stop(); }
  });
  it("limits an authenticated replay without losing the current turn or later live events", async () => {
    const s = standIns({ authFirst: true, eose: true });
    const at = Math.floor(Date.now() / 1000);
    const state = (i: number, active: boolean) => s.reply(OWNER, "state", {
      host: "laptop", at: at+i, sessions: [{ id: codex, kind:"codex", where:"desktop",
        title: "Turn " + i, state: active ? "working" : "idle", can:["send"] }],
    }, undefined, at+i);
    for (let i = -12; i < 0; i++) await state(i, false);
    let reads = 0;
    const vault = vaultOf(OWNER_SK);
    const agents = createAgents({ me: () => OWNER, hosts, relays: () => [], socket: s.socket,
      vault: async () => ({ ...vault, open(note) { reads++; return vault.open(note); } }) });
    agents.start();
    try {
      expect(await until(() => agents.session(HOST,codex)?.title === "Turn -1")).toBe(true);
      expect(reads).toBe(8 * 2);
      for (let i = 0; i < 10; i++) await state(i, true);
      expect(await until(() => agents.session(HOST,codex)?.title === "Turn 9")).toBe(true);
      expect(agents.session(HOST,codex)?.state).toBe("working");
      expect(reads).toBe((8 + 10) * 2);
    } finally { agents.stop(); }
  });
  it("releases a bounded backlog when the relay omits EOSE and discards it on sign-out", async () => {
    const s = standIns();
    for (let i = 0; i < 9; i++) await s.reply(OWNER, "state", {host:"laptop", sessions:[]});
    let reads = 0;
    const vault = vaultOf(OWNER_SK);
    const agents = createAgents({ me: () => OWNER, hosts, relays: () => [], socket: s.socket,
      vault: async () => ({ ...vault, open(note) { reads++; return vault.open(note); } }) });
    agents.start();
    await Promise.resolve(); // the first socket has delivered history
    agents.stop();
    await new Promise(r => setTimeout(r, 320));
    expect(reads).toBe(0);
    agents.start();
    try {
      expect(await until(() => agents.computers()[0]?.state?.host === "laptop")).toBe(true);
      expect(reads).toBe(8 * 2);
    } finally { agents.stop(); }
  });
  it("signs in where a relay asks only after turning a request away, and sends what it turned away once more", async () => {
    const s = standIns({ authLate: true });
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket });
    agents.start();
    await agents.list();
    expect(await until(() => agents.computers()[0]?.state?.host === "laptop", 5000)).toBe(true);
    expect(s.heard.filter((h) => h.verb === "list")).toHaveLength(1);
    // No line saying the relay hasn't asked, after the moment it is given to.
    await new Promise((r) => setTimeout(r, 2800));
    expect(computerWords(agents.computers()[0]!, Date.now())).toBe("laptop: online, 2 sessions");
    agents.stop();
  }, 15000);
  it("signs a relay's sign-in by the sign-in address's own way for it where it has one, and then never asks sign", async () => {
    const s = standIns({ authFirst: true });
    const asked: string[][] = [];
    const vault: AgentsVault = {
      ...vaultOf(OWNER_SK),
      sign: async (t) => {
        if (t.kind === 22242) throw new Error("refused");
        return core.finalizeEvent(t, OWNER_SK);
      },
      relayAuth: async (relay, challenge) => (asked.push([relay, challenge]), core.finalizeEvent({ kind: 22242, created_at: Math.floor(Date.now() / 1000), tags: [["relay", relay], ["challenge", challenge]], content: "" }, OWNER_SK)),
    };
    const agents = createAgents({ me: () => OWNER, vault: async () => vault, hosts, relays: () => [], socket: s.socket });
    agents.start();
    await agents.list();
    expect(await until(() => agents.computers()[0]?.state?.host === "laptop", 5000)).toBe(true);
    expect(asked.length).toBeGreaterThan(0);
    expect(asked[0]![1]).toBe("challenge-1");
    agents.stop();
  }, 15000);
  it("lists, sends the visitor's words as typed, shows each delivery step, and follows a session's record", async () => {
    const s = standIns({ authFirst: true });
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket });
    agents.start();
    await agents.list();
    expect(await until(() => agents.computers()[0]?.state?.host === "laptop")).toBe(true);
    expect(s.heard[0]).toEqual({ verb: "list", content: { watch: 300 } });
    const envelope = s.stored.find(e => e.tags.some(t => t[0] === "p" && t[1] === HOST))!;
    expect(core.verifyEvent(envelope)).toBe(true);
    expect(Number(envelope.tags.find(t => t[0] === "expiration")?.[1])).toBeGreaterThan(Date.now() / 1000 + 120);
    expect(envelope.content).not.toContain(SESSION);
    expect(envelope.tags.filter(t => t[0] === "L" || t[0] === "l")).toEqual([["L", "bitblocks.agents"], ["l", "status", "bitblocks.agents"]]);
    const v = agents.computers()[0]!;
    expect(computerWords(v, Date.now())).toBe("laptop: online, 2 sessions");
    expect(agents.menuSession!(OWNER, HOST, SESSION)).toBe(v.state!.sessions[0]);
    expect(agents.menuSession!("someone else", HOST, SESSION)).toBeNull();
    expect(agents.asking()).toBe(1);
    expect(sessionWords(v.state!.sessions[0]!, false)).toBe("Saved: the menu text, Claude Code, stopped");

    expect(await agents.send(HOST, SESSION, "Run the gate, please.")).toEqual({ ok: true, line: expect.any(String), said: "Sent. Your computer hasn’t said yet that it has it." });
    expect(s.heard.find((h) => h.verb === "send")?.content).toEqual({ session: SESSION, text: "Run the gate, please." });
    expect(s.stored.some(e => e.tags.some(t => t[0] === "p" && t[1] === HOST) && e.tags.some(t => t[0] === "l" && t[1] === "message" && t[2] === "bitblocks.agents"))).toBe(true);
    expect(await until(() => agents.lines(HOST, SESSION).some((l) => l.text === "It has finished its turn."))).toBe(true);
    expect(agents.lines(HOST, SESSION).map((l) => [l.who, l.text])).toEqual([
      ["you", "Run the gate, please."],
      ["note", "It has started on it."],
      ["note", "It has finished its turn."],
    ]);
    await agents.open(HOST, SESSION);
    expect(s.heard.find((h) => h.verb === "open")?.content).toEqual({ session: SESSION, for: 300 });
    expect(await until(() => agents.asks(HOST, SESSION) !== null)).toBe(true);
    expect(agents.asks(HOST, SESSION)).toEqual({ kind: "question", questions: [{ question: "Which door art?", options: ["Oak", "Iron"] }] });
    const lines = agents.lines(HOST, SESSION);
    // The record, in time order, with this page's own delivery steps kept; its words sent before the record are in it.
    expect(lines.map((l) => [l.who, l.text])).toEqual([
      ["user", "Paint the door."],
      ["note", "Worked, 1 step: Read: doors/art.md"],
      ["agent", "Which art?"],
      ["you", "Run the gate, please."],
      ["note", "It has started on it."],
      ["note", "It has finished its turn."],
      ["note", "It asks you: Which door art? (Oak, Iron)"],
    ]);
    // Once its record has the visitor's words, they are shown once, from the record; and nothing asks any more.
    await s.reply(OWNER, "messages", { session: SESSION, at: Math.floor(Date.now() / 1000) + 1, state: "idle", turns: [{ who: "user", at: new Date().toISOString(), words: "Run the gate, please." }] });
    expect(await until(() => agents.asks(HOST, SESSION) === null)).toBe(true);
    expect(agents.lines(HOST, SESSION).filter((l) => l.text === "Run the gate, please.").map((l) => l.who)).toEqual(["user"]);
    agents.stop();
  });
  it("a computer that's off isn't on because a relay still holds its old list: rows stay, and nothing is sent to it", async () => {
    const o = { manualLists: true };
    const s = standIns(o);
    let clock = Date.now();
    const sentAt = Math.floor(clock / 1000) - 3 * 3600;
    const kept = { host: "laptop", at: sentAt, sessions: [{ id: SESSION, kind: "claude", where: "saved", title: "Menu", state: "asks", updated: sentAt, can: ["send", "wake"] }] };
    await s.reply(OWNER, "state", kept, "f".repeat(64), sentAt);
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket, now: () => clock });
    const it = () => agents.computers()[0]!;
    agents.start();
    try {
      await agents.list();
      expect(await until(() => !!it().state)).toBe(true);
      expect(it()).toMatchObject({ silent: false, heardAt: sentAt * 1000, seenAt: sentAt });
      expect(computerWords(it(), clock)).toBe("laptop: last heard 3 h ago, 1 session");
      clock += 11_000;
      expect(it()).toMatchObject({ silent: true, seenAt: sentAt });
      expect(computerWords(it(), clock)).toBe("laptop: no answer. It last answered 3 h ago. 1 session, as it last said.");
      expect(agents.asking()).toBe(0);

      // Its words don't go, no line says they did, and it was asked once more first.
      const asked = s.lists.length;
      const sending = agents.send(HOST, SESSION, "Run the gate, please.");
      expect(await until(() => s.lists.length === asked + 1)).toBe(true);
      clock += 11_000;
      expect(await sending).toEqual({ ok: false, step: "silent", said: "Nothing was sent: laptop isn't answering. It last answered 3 h ago." });
      expect(agents.lines(HOST, SESSION)).toEqual([]);
      expect(s.heard.some((h) => h.verb === "send")).toBe(false);

      // Back on: the same press asks it, it answers, and they go.
      o.manualLists = false;
      expect((await agents.send(HOST, SESSION, "Run the gate, please.")).ok).toBe(true);
      expect(it().silent).toBe(false);
      expect(await until(() => s.sends.length === 1)).toBe(true);
    } finally { agents.stop(); }
  });
  it("signing out and back in while an unanswering computer is asked sends nothing", async () => {
    const s = standIns({ manualLists: true });
    const state = { host: "laptop", sessions: [{ id: SESSION, kind: "claude", where: "saved", title: "Menu", state: "idle", updated: 1, can: ["send"] }] };
    await s.reply(OWNER, "state", state, undefined, Math.floor(Date.now() / 1000) - 7200);
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket });
    agents.start();
    try {
      expect(await until(() => !!agents.session(HOST, SESSION))).toBe(true);
      const sending = agents.send(HOST, SESSION, "Run the gate, please.");
      expect(await until(() => s.lists.length === 1)).toBe(true);
      agents.stop();
      agents.start();
      expect(await until(() => !!agents.session(HOST, SESSION))).toBe(true);
      expect(await sending).toEqual({ ok: false, said: "Account or computer changed. Nothing sent." });
      expect(s.sends).toEqual([]);
    } finally { agents.stop(); }
  });
  it("one lost answer doesn't mark a computer off; two do, and any word sent since shows it's there", async () => {
    const o = { manualLists: false };
    const s = standIns(o);
    let clock = Date.now();
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket, now: () => clock });
    const it = () => agents.computers()[0]!;
    agents.start();
    try {
      await agents.list();
      expect(await until(() => !!it().state)).toBe(true);
      o.manualLists = true;
      clock += 240_000;
      await agents.list();
      clock += 11_000;
      expect(it().silent).toBe(false);
      await agents.list();
      clock += 11_000;
      expect(it()).toMatchObject({ silent: true, state: { host: "laptop" } });
      // An older word from before it was asked changes nothing; a new one does.
      const state = { host: "laptop", sessions: [] };
      await s.reply(OWNER, "state", state, undefined, Math.floor(clock / 1000) - 120);
      await new Promise((r) => setTimeout(r, 50));
      expect(it().silent).toBe(true);
      await s.reply(OWNER, "state", state, undefined, Math.floor(clock / 1000));
      expect(await until(() => !it().silent)).toBe(true);
    } finally { agents.stop(); }
  });
  it("never sends to a session its computer says can't take it, and sends nothing for nobody signed in", async () => {
    const s = standIns();
    let me: string | null = OWNER;
    const agents = createAgents({ me: () => me, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket });
    agents.start();
    await agents.list();
    await until(() => !!agents.computers()[0]?.state);
    await s.reply(OWNER, "state", { host: "laptop", at: 1, sessions: [{ id: SESSION, kind: "claude", where: "app", title: "App", state: "working", updated: 1, can: [] }] });
    await until(() => agents.session(HOST, SESSION)?.where === "app");
    expect((await agents.send(HOST, SESSION, "hello")).ok).toBe(false);
    expect(s.heard.some((h) => h.verb === "send")).toBe(false);
    me = null;
    expect((await agents.wake(HOST, SESSION)).ok).toBe(false);
    agents.stop();
  });
  it("pins a desktop send to the Remote Control link from the sealed host list", async () => {
    const s = standIns();
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket });
    agents.start();
    const remote = "https://claude.ai/code/session_01ExampleActive";
    await s.reply(OWNER, "state", { host: "laptop", at: 1, sessions: [{ id: SESSION, kind: "claude", where: "app", state: "idle", remote, can: ["send"] }] });
    expect(await until(() => agents.session(HOST, SESSION)?.remote === remote)).toBe(true);
    expect((await agents.send(HOST, SESSION, "Raise the arch.")).ok).toBe(true);
    expect(await until(() => s.heard.some((h) => h.verb === "send"))).toBe(true);
    expect(s.heard.filter((h) => h.verb === "send")).toEqual([{ verb: "send", content: { session: SESSION, text: "Raise the arch.", remote } }]);
    agents.stop();
  });
  it("discovers an offer on a default relay with no saved computers, only after permission and looking", async () => {
    const s = standIns();
    const urls: string[] = [];
    let allowed = false;
    const agents = createAgents({ me: () => OWNER, ready: () => allowed, vault: async () => vaultOf(OWNER_SK), hosts: () => [],
      relays: () => ["wss://default.test"], socket: (url) => { urls.push(url); return s.socket(url); } });
    agents.start();
    agents.looking();
    expect(urls).toEqual([]);
    agents.stop();
    allowed = true;
    agents.start();
    expect(urls).toEqual([]);
    agents.looking();
    expect(urls).toEqual(["wss://default.test"]);
    await s.reply(OWNER, "state", { host: "New laptop", at: 1, sessions: [], started: true });
    expect(await until(() => agents.offers().length === 1)).toBe(true);
    expect(agents.computers()).toEqual([]);
    expect(s.heard).toEqual([]);
    agents.stop();
  });
  it("shows a computer that isn't the visitor's only as an offer, while they look, and never as theirs", async () => {
    const s = standIns();
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts: () => [], relays: () => [], socket: s.socket });
    // Listening on a relay with no computers of their own: a stand-in list of one, with none in it, says where.
    const withRelay = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts: () => [{ pubkey: core.getPublicKey(new Uint8Array(32).fill(43)), owner: OWNER, name: "Other", relays: ["wss://relay.stand-in.test"], addedAt: 1 }], relays: () => [], socket: s.socket });
    withRelay.start();
    withRelay.looking();
    await s.reply(OWNER, "state", { host: "a stranger's box", at: 1, sessions: [], started: true });
    expect(await until(() => withRelay.offers().length === 1)).toBe(true);
    expect(withRelay.offers()[0]).toMatchObject({ pubkey: HOST, name: "a stranger's box" });
    expect(withRelay.computers().map((c) => c.host.pubkey)).not.toContain(HOST);
    withRelay.ignore(HOST);
    expect(withRelay.offers()).toEqual([]);
    agents.stop();
    withRelay.stop();
  });
});

describe("a session's record, in step with its app (D337)", () => {
  const hosts = () => [{ pubkey: HOST, owner: OWNER, name: "A computer", relays: ["wss://relay.stand-in.test"], addedAt: 1 }];
  const iso = (s: number) => new Date(s * 1000).toISOString();
  const now = () => Math.floor(Date.now() / 1000);
  const ready = async (o?: Parameters<typeof standIns>[0]) => {
    const s = standIns(o);
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket });
    agents.start();
    await agents.list();
    await until(() => !!agents.computers()[0]?.state);
    await agents.open(HOST, SESSION);
    await until(() => agents.lines(HOST, SESSION).length > 0);
    return { s, agents };
  };
  const shown = (agents: ReturnType<typeof createAgents>) => agents.lines(HOST, SESSION).map((l) => [l.sent ?? l.who, l.text]);

  it("restores queued inputs separately, ignores duplicate snapshots and matches repeated sends one at a time", async () => {
    const { s, agents } = await ready();
    try {
      const at = now()+2;
      const item = {id:"first", at:at*1000, words:"Again."};
      const update = (n:number, pending:unknown[], turns:unknown[]=[]) => s.reply(OWNER,"messages",
        {session:SESSION,at,snapshotMs:at*1000+n,state:"working",turns,pending});
      await agents.send(HOST,SESSION,"Again.");
      await agents.send(HOST,SESSION,"Again.");
      await update(1,[item,item,{...item,id:"second"},null,{...item,id:"!"}]);
      await until(()=>agents.lines(HOST,SESSION).some(l=>l.sent==="queued"));
      expect(shown(agents)).toEqual([["queued","Again."],["queued","Again."]]);
      const first = {who:"user",words:item.words,at:iso(at)};
      await update(3,[{...item,id:"second"}],[first]);
      await until(()=>agents.lines(HOST,SESSION).some(l=>l.sent==="here"));
      await update(2,[]);
      await update(4,[{...item,id:"second",receipt:true}],[first]);
      await until(()=>agents.lines(HOST,SESSION).some(l=>l.sent==="accepted"));
      expect(shown(agents)).toEqual([["here","Again."],["accepted","Again."]]);
      await update(5,[],[first,first]);
      await until(()=>agents.lines(HOST,SESSION).filter(l=>l.sent==="here").length===2);
      expect(shown(agents)).toEqual([["here","Again."],["here","Again."]]);
    } finally { agents.stop(); }
  });

  it("the rest of a cut message comes from its computer into its own line, and stays through newer pages (nswp-agents D443)", async () => {
    const { s, agents } = await ready({ rest: (r) => ({ ok:true, rest:{ ...r, words:"\n\nand its end.", next:r.from!+14, left:0 } }) });
    try {
      const at = now()+2, turn = {who:"agent",words:"The beginning",cut:14,rest:{at:0,from:13},at:iso(at)};
      const update = (n:number, turns:unknown[]) => s.reply(OWNER,"messages",{session:SESSION,at,snapshotMs:at*1000+n,state:"idle",turns});
      const long = () => agents.lines(HOST,SESSION).find(l=>l.text.startsWith("The beginning"));
      await update(1,[turn]);
      await until(()=>!!long());
      expect(long()!.text).toBe("The beginning (14 more characters on the computer)");
      await agents.showRest!(HOST,SESSION,long()!);
      expect(long()!.text).toBe("The beginning\n\nand its end.");
      expect(s.heard.at(-1)).toEqual({verb:"open",content:{session:SESSION,rest:{at:0,from:13}}});
      await update(2,[turn,{who:"user",words:"Thank you",at:iso(at+1)}]);
      await until(()=>agents.lines(HOST,SESSION).some(l=>l.text==="Thank you"));
      expect(long()!.text).toBe("The beginning\n\nand its end.");
    } finally { agents.stop(); }
  });

  it("a message that waits says for what, and goes from the thread only when its computer took it back", async () => {
    const { s, agents } = await ready();
    try {
      const at = now()+2, item = {id:"first", at:at*1000, words:"Not this one.", back:true, waits:"chatgpt"};
      const update = (n:number, pending:unknown[]) => s.reply(OWNER,"messages",
        {session:SESSION,at,snapshotMs:at*1000+n,state:"idle",turns:[],pending});
      await agents.send(HOST,SESSION,"Not this one.");
      await update(1,[item,{...item,id:"late",words:"This one."},{...item,id:"theirs",words:"Typed there.",back:undefined,waits:"else"},{...item,id:"long",words:"Cut",cut:9}]);
      await until(()=>agents.lines(HOST,SESSION).length===4);
      const lines = agents.lines(HOST,SESSION);
      expect(lines.map(l=>[l.back,l.waitsFor])).toEqual([["first","chatgpt"],["late","chatgpt"],[undefined,undefined],[undefined,"chatgpt"]]);
      expect((await agents.takeBack!(HOST,SESSION,lines[1]!)).ok).toBe(false);
      expect((await agents.takeBack!(HOST,SESSION,lines[2]!)).answered).toBe(false);
      expect(agents.lines(HOST,SESSION).length).toBe(4);
      expect((await agents.takeBack!(HOST,SESSION,lines[0]!)).ok).toBe(true);
      // Neither the queue's line nor this page's own, nor what was said about it.
      expect(agents.lines(HOST,SESSION).map(l=>l.text)).toEqual(["This one.","Typed there.","Cut (9 more characters on the computer)"]);
      expect(s.heard.filter(c=>c.verb==="takeback").map(c=>c.content)).toEqual([{session:SESSION,item:"late"},{session:SESSION,item:"first"}]);
    } finally { agents.stop(); }
  });

  it("says once what Codex was refused unseen, and that a silent one may be waiting in ChatGPT", async () => {
    const { s, agents } = await ready();
    try {
      const at = now()+2, notes = () => agents.lines(HOST,SESSION).filter(l=>l.who==="note").map(l=>l.text);
      const update = (n:number, more:object) => s.reply(OWNER,"messages",{session:SESSION,at,snapshotMs:at*1000+n,state:"working",turns:[],...more});
      const refused = [{at:at-20,why:"unknown"},{at:at-10,why:"more"}];
      await update(1,{refused,quiet:at-300});
      await until(()=>notes().length>=3);
      await update(2,{refused:[...refused,{at,why:"a later reason"},{why:"more"},null],quiet:at-300});
      await until(()=>notes().length>=4);
      expect(notes().filter(t=>/refused/.test(t))).toEqual(["Codex asked for something this app doesn’t know, so it was refused.",
        "Codex asked for more access than can be given from here, so it was refused.","Codex asked for something this app doesn’t know, so it was refused."]);
      expect(notes().filter(t=>/^Nothing new from Codex since .+ It may be waiting for an answer in ChatGPT on laptop\.$/.test(t)).length).toBe(1);
      await update(3,{refused});
      await until(()=>!notes().some(t=>/Nothing new/.test(t)));
      expect(notes().some(t=>/Nothing new/.test(t))).toBe(false);
    } finally { agents.stop(); }
  });

  it("a message to a desktop session's inbox stands where it was sent, and a later reply settles it, on a host that never says it was read", async () => {
    const { s, agents } = await ready({ desktop:true });
    try {
      const at = now()+1, first = "Is the menu merged?", second = "And the door?";
      const inbox = (id:string, words:string, t:number) => ({id, at:t*1000, words, receipt:true});
      const agent = (words:string, t:number) => ({who:"agent", words, at:iso(t)});
      let n = 0;
      const update = (turns:unknown[], pending:unknown[]) => s.reply(OWNER,"messages",
        {session:SESSION,at,snapshotMs:at*1000+ ++n,state:"idle",turns,pending});
      const seen = () => agents.lines(HOST,SESSION).filter(l=>l.who!=="note").map(l=>[l.text, l.who==="agent" ? "" : deliveryLabel(l)]);
      const before = agent("Earlier work.", at-60);
      await agents.send(HOST,SESSION,first);
      await update([before],[inbox("a",first,at)]);
      await until(()=>seen().length===2 && seen()[1]![1]!=="");
      expect(seen()).toEqual([["Earlier work.",""],[first,"You · On your computer"]]);
      // Its reply comes. The host never names the message as read: the receipt stays, as the older ones keep it.
      await update([before,agent("Yes, merged.",at+4)],[inbox("a",first,at)]);
      await until(()=>seen().length===3);
      expect(seen()).toEqual([["Earlier work.",""],[first,""],["Yes, merged.",""]]);
      // One more message and its answer, then a refresh: nothing sinks to the bottom, nothing still waits.
      await update([before,agent("Yes, merged.",at+4),agent("The door too.",at+34)],[inbox("a",first,at),inbox("b",second,at+30)]);
      await until(()=>seen().length===5);
      const whole = [["Earlier work.",""],[first,""],["Yes, merged.",""],[second,""],["The door too.",""]];
      expect(seen()).toEqual(whole);
      await agents.open(HOST,SESSION);
      expect(seen()).toEqual(whole);
      // Only what has no reply under it says where it is; and one whose receipt the computer couldn't keep stands by
      // when the computer took it.
      await update([agent("Yes, merged.",at+4)],[inbox("b",second,at+30)]);
      await until(()=>seen().at(-1)![1]!=="");
      expect(seen()).toEqual([[first,""],["Yes, merged.",""],[second,"On your computer"]]);
      // From before the oldest turn shown, it waits for that part of the record.
      await s.reply(OWNER,"messages",{session:SESSION,at,snapshotMs:at*1000+ ++n,state:"idle",older:500,
        turns:[agent("The door too.",at+34)],pending:[inbox("a",first,at),inbox("c","An older one.",at-90)]});
      await until(()=>seen().at(-1)![0]==="The door too.");
      expect(seen()).toEqual([["The door too.",""]]);
    } finally { agents.stop(); }
  });

  it("does not mistake an existing queue item or prior transcript line for a new identical send", async () => {
    const {s,agents} = await ready();
    try {
      const at = now()+1, words = "One more";
      const earlier = {who:"user",at:iso(at),words};
      const existing = {id:"previous",at:at*1000,words};
      const update = (n:number,turns:unknown[])=>s.reply(OWNER,"messages",{
        session:SESSION,at,state:"working",snapshotMs:at*1000+n,turns,pending:[existing]});
      await update(1,[earlier]);
      await until(()=>agents.lines(HOST,SESSION).some(l=>l.sent==="queued"));
      await agents.send(HOST,SESSION,words);
      const statuses = ()=>agents.lines(HOST,SESSION).filter(l=>l.text===words).map(l=>l.sent);
      expect(statuses()).toEqual([undefined,"queued","waiting"]);
      await update(3,[earlier,earlier]);
      await until(()=>statuses().includes("here"));
      await update(2,[]);
      await new Promise(r=>setTimeout(r,80));
      expect(statuses()).toEqual([undefined,"here","queued"]);
    } finally { agents.stop(); }
  });

  it("shows a message whose turn has begun over those that wait behind it, before its record has it", async () => {
    const {s,agents} = await ready();
    try {
      await agents.send(HOST,SESSION,"Build the long wall");
      const at = now()+1, wait = (id:string,words:string)=>({id,at:at*1000,words});
      await s.reply(OWNER,"messages",{session:SESSION,at,state:"working",snapshotMs:at*1000,turns:[],pending:[wait("a","Then the gate"),wait("b","And a moat")]});
      const seen = ()=>agents.lines(HOST,SESSION).filter(l=>l.who!=="note").map(l=>l.text);
      await until(()=>seen().includes("And a moat"));
      expect(seen().filter(t=>/wall|gate|moat/.test(t))).toEqual(["Build the long wall","Then the gate","And a moat"]);
      const lines = agents.lines(HOST,SESSION), own = lines.findIndex(l=>l.text==="Build the long wall");
      expect(lines[own+1]).toMatchObject({who:"note",of:lines[own]!.key});
    } finally { agents.stop(); }
  });

  it("a steer can overtake an identical queued send without duplicating either",async()=>{
    const {s,agents}=await ready();
    try {
      const at=now()+2, words="Use blue";
      await s.reply(OWNER,"state",{host:"laptop",at,sessions:[{id:SESSION,kind:"codex",where:"desktop",state:"working",can:["send"]}]});
      await s.reply(OWNER,"messages",{session:SESSION,at,state:"working",steerTurn:"live",turns:[]});
      expect(await until(()=>agents.detail?.(HOST,SESSION)?.steerTurn==="live" && agents.session(HOST,SESSION)?.kind==="codex")).toBe(true);
      expect((await agents.send(HOST,SESSION,words)).ok).toBe(true);
      expect((await agents.send(HOST,SESSION,words,undefined,"stale")).ok).toBe(false);
      expect((await agents.send(HOST,SESSION,words,undefined,"live")).ok).toBe(true);
      await s.reply(OWNER,"messages",{session:SESSION,at:at+1,state:"idle",turns:[
        {who:"user",words,via:"steered",at:iso(at)},
        {who:"user",words,via:"queued",at:iso(at+1)},
      ]});
      expect(await until(()=>agents.lines(HOST,SESSION).filter(l=>l.sent==="here").length===2)).toBe(true);
      expect(agents.lines(HOST,SESSION).filter(l=>l.text===words).map(l=>l.via)).toEqual(["steered","queued"]);
      expect(s.heard.filter(h=>h.verb==="send" || h.verb==="steer").map(h=>h.verb)).toEqual(["send","steer"]);
    } finally { agents.stop(); }
  });

  it("keeps unread markers when a startup list arrives after the directory in the same second", async () => {
    const s = standIns();
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket });
    agents.start();
    try {
      await agents.list();
      expect(await until(() => !!agents.session(HOST, SESSION))).toBe(true);
      const session = agents.session(HOST, SESSION)!;
      const at = now() + 1;
      const lastReply = Date.now();
      await s.reply(OWNER, "state", { host: "laptop", at, sessions: [{ ...session, lastReply }] }, undefined, at);
      expect(await until(() => agents.session(HOST, SESSION)?.lastReply === lastReply)).toBe(true);
      const changed = new Promise<void>(done => agents.onChange(done));
      await s.reply(OWNER, "state", { host: "laptop", at, started: true, sessions: [session] }, undefined, at);
      await changed;
      expect(agents.session(HOST, SESSION)?.lastReply).toBe(lastReply);
      await s.reply(OWNER, "state", {host:"laptop", at:at+1, started:true, sessions:[{...session, can:[]}]}, undefined, at+1);
      expect(await until(() => agents.session(HOST, SESSION)?.can.length === 0)).toBe(true);
      expect(agents.session(HOST, SESSION)?.lastReply).toBe(lastReply);
    } finally { agents.stop(); }
  });

  it("catches up on resume and checks the open chat without replaying actions or loading history again", async () => {
    const s = standIns({ legacy: true });
    let clock = Date.now();
    const sockets: AgentsSocket[] = [];
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts,
      relays: () => [], now: () => clock, socket: url => {
        const ws = s.socket(url);
        sockets.push(ws);
        return ws;
      } });
    const count = (verb: string) => s.heard.filter(h => h.verb === verb).length;
    agents.start();
    try {
      agents.looking();
      expect(await until(() => !!agents.session(HOST, SESSION))).toBe(true);
      await agents.open(HOST, SESSION);
      expect(await until(() => agents.lines(HOST, SESSION).length > 0)).toBe(true);
      sockets[0]!.onclose?.();
      clock += 10_000;
      agents.looking("resume");
      agents.looking("resume");
      expect(sockets).toHaveLength(2);
      expect(await until(() => count("list") === 2 && count("open") === 2)).toBe(true);
      clock += 30_000;
      agents.looking("check");
      clock += 30_000;
      agents.looking("check");
      expect(await until(() => count("open") === 3)).toBe(true);
      expect(agents.historyStatus!(HOST, SESSION).loading).toBe(false);
      expect(count("list")).toBe(2);
      agents.close();
      clock += 65_000;
      agents.looking("resume");
      expect(await until(() => count("list") === 3)).toBe(true);
      expect(count("open")).toBe(3);
      expect(s.heard.every(h => ["open","list","status"].includes(h.verb) && !h.content.before)).toBe(true);
    } finally { agents.stop(); }
  });

  // A headset that slept, or a phone on another network: the socket still says it is open, and nothing goes through it.
  const sleeping = (s: ReturnType<typeof standIns>) => {
    const made: { asleep: boolean; closed: boolean }[] = [];
    const socket = (url: string): AgentsSocket => {
      const ws = s.socket(url) as AgentsSocket & { deliver(m: unknown[]): void }, state = { asleep: false, closed: false };
      const send = ws.send.bind(ws), deliver = ws.deliver, close = ws.close.bind(ws);
      made.push(state);
      ws.deliver = (m) => { if (!state.asleep) deliver(m); };
      ws.send = (data) => { if (!state.asleep) send(data); };
      ws.close = () => { state.closed = true; if (!state.asleep) close(); };
      return ws;
    };
    return { made, socket };
  };
  it("back after a sleep, a connection that died without saying so is replaced, and what was asked goes again", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const s = standIns(), d = sleeping(s);
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: d.socket });
    const count = (verb: string) => s.heard.filter(h => h.verb === verb).length;
    agents.start();
    try {
      agents.looking();
      for (let i = 0; i < 50 && !agents.session(HOST, SESSION); i++) await vi.advanceTimersByTimeAsync(100);
      void agents.open(HOST, SESSION);
      for (let i = 0; i < 50 && !agents.lines(HOST, SESSION).length; i++) await vi.advanceTimersByTimeAsync(100);
      expect([d.made.length, count("open")]).toEqual([1, 1]);
      // Awake again on a connection that is well: it is kept.
      await vi.advanceTimersByTimeAsync(20_000);
      agents.looking("resume");
      await vi.advanceTimersByTimeAsync(10_000);
      expect([d.made.length, count("open")]).toEqual([1, 2]);
      d.made[0]!.asleep = true;
      await vi.advanceTimersByTimeAsync(10 * 60_000);
      const lists = count("list");
      const before = d.made.length;
      d.made.at(-1)!.asleep = true;
      agents.looking("resume");
      agents.looking("resume");
      await vi.advanceTimersByTimeAsync(5_500);
      expect(d.made.length).toBe(before + 1);
      expect(d.made[before - 1]!.closed).toBe(true);
      expect(count("list")).toBeGreaterThan(lists);
      expect(count("open")).toBe(3);
      const at = Math.floor(Date.now() / 1000) + 1;
      await s.reply(OWNER, "messages", { session: SESSION, at, state: "idle", turns: [{ who: "agent", at: new Date(at * 1000).toISOString(), words: "Said after the sleep." }] });
      await vi.advanceTimersByTimeAsync(500);
      expect(agents.lines(HOST, SESSION).some(l => l.text === "Said after the sleep.")).toBe(true);
    } finally { agents.stop(); vi.useRealTimers(); }
  });

  it("asks the computer for fresh permissions after an unknown writer becomes idle", async () => {
    const { s, agents } = await ready();
    try {
      const count = () => s.heard.filter(h => h.verb === "list").length;
      const before = count();
      await s.reply(OWNER, "messages", { session: SESSION, at: now() + 1, state: "unknown", turns: [] });
      expect(await until(() => agents.session(HOST, SESSION)?.state === "unknown")).toBe(true);
      expect(agents.session(HOST, SESSION)?.can).toEqual([]);
      expect(count()).toBe(before);
      await s.reply(OWNER, "messages", { session: SESSION, at: now() + 2, state: "idle", turns: [] });
      expect(await until(() => !!agents.session(HOST, SESSION)?.can.includes("send"))).toBe(true);
      expect(count()).toBe(before + 1);
      expect(s.heard.some(h => h.verb === "send")).toBe(false);
    } finally {
      agents.stop();
    }
  });

  it("draws the record in its host's order, whatever its times say, and the state it gives in the list", async () => {
    const { s, agents } = await ready();
    expect(agents.asking()).toBe(2);
    // The laptop's clock an hour behind: its order is kept, not sorted by time.
    await s.reply(OWNER, "messages", { session: SESSION, at: now() + 2, state: "idle", turns: [{ who: "user", at: iso(now() - 3600), words: "First." }, { who: "agent", at: iso(now() - 7200), words: "Second.", interrupted: true }, { who: "user", at: iso(now() - 3500), words: "/model opus", command: true }] });
    await until(() => agents.lines(HOST, SESSION).some((l) => l.text === "First."));
    expect(shown(agents)).toEqual([["user", "First."], ["agent", "Second."], ["note", "Stopped here."], ["user", "/model opus"]]);
    expect(agents.lines(HOST, SESSION).find((l) => l.text === "/model opus")?.command).toBe(true);
    // A reply to a turn another session, a task or the app started says so, small, above it (nswp-agents D354).
    await s.reply(OWNER, "messages", { session: SESSION, at: now() + 3, state: "idle", turns: [{ who: "user", at: iso(now() - 60), words: "Merge it" }, { who: "agent", at: iso(now() - 50), words: "Merging." }, { who: "agent", at: iso(now() - 40), words: "Thanks.", by: { by: "agent", name: "BitAgents" } }, { who: "agent", at: iso(now() - 30), words: "It passed.", by: { by: "task" } }] });
    await until(() => agents.lines(HOST, SESSION).some((l) => l.text === "It passed."));
    expect(shown(agents).slice(-5)).toEqual([["agent", "Merging."], ["note", "From BitAgents"], ["agent", "Thanks."], ["note", "After a background task finished"], ["agent", "It passed."]]);
    // Answered in the app: the list says so at once, and nobody is waiting.
    expect(agents.session(HOST, SESSION)?.state).toBe("idle");
    expect(agents.asking()).toBe(1);
    agents.stop();
  });

  it("marks the visitor's words once its record has them, by count and by what a cut kept, and drops their notes", async () => {
    const { s, agents } = await ready();
    const long = "x".repeat(8000);
    await agents.send(HOST, SESSION, "Again.");
    await agents.send(HOST, SESSION, "Again.");
    await agents.send(HOST, SESSION, long);
    await until(() => agents.lines(HOST, SESSION).filter((l) => l.text === "It has finished its turn.").length === 3);
    expect(agents.lines(HOST, SESSION).filter((l) => l.sent === "waiting").length).toBe(3);
    // Its record has one "Again." so far, and the long one cut.
    await s.reply(OWNER, "messages", { session: SESSION, at: now() + 2, state: "working", turns: [{ who: "user", at: iso(now()), words: "Again." }, { who: "user", at: iso(now()), words: long.slice(0, 7000), cut: 1000 }] });
    await until(() => agents.lines(HOST, SESSION).some((l) => l.sent === "here"));
    const lines = agents.lines(HOST, SESSION);
    expect(lines.filter((l) => l.sent === "here").map((l) => l.text.slice(0, 7))).toEqual(["Again.", "xxxxxxx"]);
    // The second "Again." is still waiting, after the record, with its own notes; the matched ones' notes are gone.
    expect(lines.filter((l) => l.sent === "waiting").map((l) => l.text)).toEqual(["Again."]);
    expect(lines.filter((l) => l.text === "It has finished its turn.").length).toBe(1);
    expect(lines.findIndex((l) => l.sent === "waiting")).toBeGreaterThan(lines.findIndex((l) => l.sent === "here" && l.text.startsWith("x")));
    agents.stop();
  });

  it("fills a short page up to twenty real messages, excludes steps and stops at the next cursor", async () => {
    const s = standIns({paged:true});
    const agents = createAgents({ me: () => OWNER, vault: async () => vaultOf(OWNER_SK), hosts, relays: () => [], socket: s.socket });
    agents.start();
    try {
      await agents.list();
      await until(() => !!agents.computers()[0]?.state);
      await agents.open(HOST, SESSION);
      expect(await until(() => agents.historyStatus!(HOST, SESSION).text === "20 messages loaded")).toBe(true);
      const lines = agents.lines(HOST,SESSION).filter(l => l.who === "agent");
      expect(lines.map(l => l.text)).toEqual(Array.from({length:20},(_,i) => String(i+6)));
      expect(s.heard.filter(h => h.verb === "open")).toHaveLength(4);
      expect(agents.earlier(HOST,SESSION)).toBe(true);
    } finally { agents.stop(); }
  });

  it("keeps earlier downloads across an overlapping watch update, without duplicating the reply", async () => {
    const { s, agents } = await ready();
    const at = now();
    const send = (n:number, older:number, words:string[], before=0) => s.reply(OWNER, "messages", {
      session:SESSION, at:at+n, older, before, turns:words.map(w=>({
        who:"agent", at:iso(at-10+Number(w[0])), words:w
      }))
    });
    try {
      await send(1,5000,["2 first","3 shared"]);
      await until(()=>agents.earlier(HOST,SESSION));
      await send(2,1000,["1 download"],5000);
      await until(()=>agents.lines(HOST,SESSION).length===3);
      await send(3,6000,["3 shared","4 latest"]);
      expect(await until(()=>agents.lines(HOST,SESSION).length===4)).toBe(true);
      expect(agents.lines(HOST,SESSION).map(l=>l.text)).toEqual(["1 download","2 first","3 shared","4 latest"]);
      await agents.showEarlier(HOST,SESSION);
      expect(s.heard.at(-1)?.content.before).toBe(1000);
      await send(4,7000,["4 changed","5 end"]);
      expect(await until(()=>agents.lines(HOST,SESSION).length===2)).toBe(true);
      expect(agents.lines(HOST,SESSION).map(l=>l.text)).toEqual(["4 changed","5 end"]);
    } finally { agents.stop(); }
  });

  it("a press for earlier messages is answered though the thread went on meanwhile", async () => {
    const { s, agents } = await ready();
    try {
      const t = now(), turn = (i: number) => ({ who: i % 2 ? "agent" : "user", at: iso(t + i), words: `Line ${i}` });
      const send = (n: number, older: number, from: number, to: number, before = 0) => s.reply(OWNER, "messages",
        { session: SESSION, at: t, snapshotMs: t * 1000 + n, state: "working", older, ...(before ? { before } : {}), turns: Array.from({ length: to - from }, (_, i) => turn(from + i)) });
      const all = () => shown(agents).map((l) => Number(l[1]!.slice(5)));
      const count = (n: number) => until(() => all().length === n);
      await send(1, 5000, 50, 72);
      await count(22);
      await agents.showEarlier(HOST, SESSION);
      expect(s.heard.at(-1)?.content.before).toBe(5000);
      // Before that page is here, the newest one starts later.
      await send(2, 5800, 58, 80);
      await count(30);
      await send(3, 3000, 30, 50, 5000);
      expect(await count(50)).toBe(true);
      for (let k = 0; k < 6; k++) await send(4 + k, 6000 + k * 100, 60 + k * 2, 82 + k * 2);
      expect(await count(62)).toBe(true);
      expect(all()).toEqual(Array.from({ length: 62 }, (_, i) => 30 + i));
      await agents.showEarlier(HOST, SESSION);
      expect(s.heard.at(-1)?.content.before).toBe(3000);
    } finally { agents.stop(); }
  });

  it("asks for the page before what is shown, once, and keeps it before", async () => {
    const { s, agents } = await ready();
    await s.reply(OWNER, "messages", { session: SESSION, at: now() + 2, state: "idle", older: 5000, earlier: 3, turns: [{ who: "user", at: iso(now()), words: "Newest." }] });
    await until(() => agents.earlier(HOST, SESSION));
    await agents.showEarlier(HOST, SESSION);
    expect(s.heard.at(-1)).toEqual({ verb: "open", content: { session: SESSION, before: 5000 } });
    // A page for somewhere else is not taken.
    await s.reply(OWNER, "messages", { session: SESSION, at: now() + 3, state: "idle", before: 1234, turns: [{ who: "user", at: iso(now() - 99), words: "Not this." }] });
    await s.reply(OWNER, "messages", { session: SESSION, at: now() + 3, state: "idle", before: 5000, turns: [{ who: "user", at: iso(now() - 60), words: "Oldest." }] });
    await until(() => agents.lines(HOST, SESSION).some((l) => l.text === "Oldest."));
    expect(shown(agents)).toEqual([["user", "Oldest."], ["user", "Newest."]]);
    expect(agents.earlier(HOST, SESSION)).toBe(false);
    // A newer record that still meets what is shown keeps it, also when it starts later; one past it lets it go, so
    // nothing between is missing unseen.
    const t = now(), turn = (who: string, words: string, by = 0) => ({ who, at: iso(t + by), words });
    let n = 0;
    const newest = (older: number, turns: unknown[]) => s.reply(OWNER, "messages", { session: SESSION, at: t + 4, snapshotMs: (t + 4) * 1000 + ++n, state: "working", older, turns });
    await newest(5000, [turn("user", "Newest."), turn("agent", "Reply.")]);
    await until(() => agents.lines(HOST, SESSION).some((l) => l.text === "Reply."));
    // At work: its last reply grew, and the page starts later.
    await newest(6000, [turn("user", "Newest."), turn("agent", "Reply.\n\nAnd more.", 5), turn("user", "Go on.", 6)]);
    await until(() => agents.lines(HOST, SESSION).some((l) => l.text === "Go on."));
    expect(shown(agents).map((l) => l[1])).toEqual(["Oldest.", "Newest.", "Reply.\n\nAnd more.", "Go on."]);
    await newest(7000, [turn("user", "Go on.", 6), turn("agent", "Yes.", 7)]);
    await until(() => agents.lines(HOST, SESSION).some((l) => l.text === "Yes."));
    expect(shown(agents).map((l) => l[1])).toEqual(["Oldest.", "Newest.", "Reply.\n\nAnd more.", "Go on.", "Yes."]);
    await newest(9000, [turn("agent", "Much later.", 90)]);
    await until(() => !agents.lines(HOST, SESSION).some((l) => l.text === "Oldest."));
    expect(shown(agents).map((l) => l[1])).toEqual(["Much later."]);
    expect(agents.earlier(HOST, SESSION)).toBe(true);
    agents.stop();
  });
});
