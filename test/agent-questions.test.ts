import { afterEach, beforeEach, expect, it, vi } from "vitest";
import type { AgentInteraction } from "../src/shared/agents-format.js";
import type { Agents, HostAnswer } from "../src/shared/agents.js";
import { worldQuestions } from "../src/shared/agent-questions.js";

beforeEach(() => { vi.useFakeTimers(); });
afterEach(() => { vi.useRealTimers(); });

function fixture(permission = true) {
  const state = {kind:"codex",where:"runner",owner:"me", presenter:true, hostOwner:"me", allowed:true, now:1000, session:"target", trouble:""};
  const target = {host:"pc", session:"target"};
  const request:AgentInteraction = {
    id:"a".repeat(32), expires:5, title:"Request from Codex", kind:permission ? "permission" : "question",
    questions:permission ?
      [{text:"Permission for " + "file".repeat(130) + " final detail", options:["Allow once","Deny"], free:false}] :
      [{text:"Where?",options:["left","right"],free:false}, {text:"More?",options:[],free:true}],
  };
  const detail:{interaction?:AgentInteraction} = {interaction:request};
  const answer = vi.fn(async (..._args:unknown[]):Promise<HostAnswer> => ({ok:true,answered:true,why:"",content:{}}));
  const agents = {
    computers:()=>[{host:{pubkey:"pc",owner:state.hostOwner}, trouble:state.trouble}],
    session:(host:string, thread:string) => thread === state.session ? {kind:state.kind,where:state.where} : undefined,
    detail:()=>detail, answer,
  } as unknown as Agents;
  const ask = vi.fn(async ():Promise<string|null> => "my answer");
  const refresh = vi.fn(), say = vi.fn();
  const show = worldQuestions({agents, ask, allowed:()=>state.allowed, pubkey:()=>state.owner, now:()=>state.now,
    presenting:()=>state.presenter, refresh, say});
  const get = () => show(target,"me");
  const rows = () => get()?.rows() ?? [];
  const find = (label:string) => rows().find(row=>row.label === label);
  return {rows, find, get, ask, answer, request, state, detail, show, target, refresh, say};
}

it("Claude uses the same one-time confirmation only on its runner connection", async () => {
  const {state,find,answer,get,request}=fixture();
  state.kind="claude";
  request.title="Claude wants to run a command";
  expect(find("Claude requests permission")).toBeDefined();
  await find("Allow once")!.act();
  const old=find("Confirm allow")!;
  state.where="terminal";
  await old.act();
  expect(get()).toBeUndefined();
  expect(answer).not.toHaveBeenCalled();
  state.where="runner";
  await find("Allow once")!.act();
  await find("Confirm allow")!.act();
  expect(answer).toHaveBeenCalledExactlyOnceWith("pc","target",request.id,[0]);
});

it("shows the full permission before a separate confirmation, without preselection, skipping or chat", async () => {
  const {rows,find,request,answer,get} = fixture();
  const labels = rows().filter(x=>x.kind === "line").map(x=>x.label).join(" ");
  expect(labels.replaceAll("\n","")).toContain(request.questions[0].text);
  expect(labels).not.toMatch(/\S{13}/u);
  expect(find("Skip questions")).toBeUndefined();
  expect(find("Allow once")?.on?.()).toBe(false);
  expect(find("Confirm allow")).toBeUndefined();
  expect((await get()!.view.submit(request.id,null)).ok).toBe(false);
  await find("Allow once")!.act();
  const confirm = find("Confirm allow")!;
  expect(answer).not.toHaveBeenCalled();
  await find("Deny")!.act();
  await confirm.act();
  expect(answer).not.toHaveBeenCalled();
  const deny = find("Confirm deny")!;
  await Promise.all([deny.act(),deny.act()]);
  await deny.act();
  expect(answer).toHaveBeenCalledExactlyOnceWith("pc","target","a".repeat(32),[1]);
});

it("submits option 0 only after explicit Allow once and confirmation", async () => {
  const {find,answer} = fixture();
  await find("Allow once")!.act();
  await find("Confirm allow")!.act();
  expect(answer).toHaveBeenCalledExactlyOnceWith("pc","target","a".repeat(32),[0]);
});

it("sends answers in order and rejects invalid free text or choices", async () => {
  const {get,find,ask,answer} = fixture(false);
  const {submit} = get()!.view;
  for (const values of [[0],["left","more"],[2,"more"],[0," "],[0,"x".repeat(1001)]])
    expect((await submit("a".repeat(32),values)).ok).toBe(false);
  await find("Choose 2")!.act();
  ask.mockResolvedValueOnce(" ").mockResolvedValueOnce(null).mockResolvedValueOnce("x".repeat(301));
  for (let i = 0; i < 3; i++) {
    await find("Write answer")!.act();
    expect(find("Send answers")).toBeUndefined();
  }
  await find("Write answer")!.act();
  expect(answer).not.toHaveBeenCalled();
  await find("Send answers")!.act();
  expect(answer).toHaveBeenCalledExactlyOnceWith("pc","target","a".repeat(32),[1,"my answer"]);
});

it("skips only on a deliberate question skip", async () => {
  const {find,answer} = fixture(false);
  await find("Skip questions")!.act();
  expect(answer).toHaveBeenCalledExactlyOnceWith("pc","target","a".repeat(32),null);
});

it("schedules expiry and refuses late actions before redraw", async () => {
  const {find,state,refresh,answer,get} = fixture();
  await find("Allow once")!.act();
  const confirm = find("Confirm allow")!;
  refresh.mockClear();
  state.now = 5000;
  vi.advanceTimersByTime(4000);
  expect(refresh).toHaveBeenCalledOnce();
  await confirm.act();
  expect(get()).toBeUndefined();
  expect(answer).not.toHaveBeenCalled();
});

it("invalidates old actions on sign-out, host reassignment, destination change, withdrawal or new details", async () => {
  for (const change of [{owner:"other"},{hostOwner:"other"},{allowed:false},{presenter:false},{session:"other"},{trouble:"offline"}]) {
    const {find,state,answer} = fixture();
    await find("Allow once")!.act();
    const confirm = find("Confirm allow")!;
    Object.assign(state,change);
    await confirm.act();
    expect(answer).not.toHaveBeenCalled();
  }
  const {find,request,detail,get,show,target,answer} = fixture();
  await find("Allow once")!.act();
  const confirm = find("Confirm allow")!;
  request.questions[0].text = "A different operation";
  await confirm.act();
  expect(find("Confirm allow")).toBeUndefined();
  const view = get()!.view;
  show({...target},"me");
  await view.submit("a".repeat(32),[0]);
  const next = get()!.view;
  detail.interaction = undefined;
  await next.submit("a".repeat(32),[0]);
  expect(answer).not.toHaveBeenCalled();
});

it("drops private keyboard results when a request was withdrawn and reopened", async () => {
  const {find,show,ask,answer} = fixture(false);
  let resolve!: (value:string)=>void;
  ask.mockReturnValueOnce(new Promise(done => { resolve = done; }));
  const deferred = find("Write answer")!.act();
  show(null,"me");
  resolve("secret");
  await deferred;
  expect(find("Edit answer")).toBeUndefined();
  expect(answer).not.toHaveBeenCalled();
});

it("rejects malformed permission options and changed request IDs in desktop callbacks", async () => {
  const {state,get,request,answer} = fixture();
  state.presenter = false;
  const view = get()!.view;
  expect((await view.submit("other",[0])).ok).toBe(false);
  request.questions[0].options.reverse();
  expect(get()).toBeUndefined();
  expect(answer).not.toHaveBeenCalled();
});

it("mounts headset actions in the real kit, blocks chat approval and removes them on withdrawal", async () => {
  const {createControls} = await import("nswp-sdk/ui");
  const {addAgentsControls} = await import("../src/shared/agents-controls.js");
  const controls = createControls({title:"Room"});
  const {request,detail,answer} = fixture();
  const owner = "a".repeat(64), host = "b".repeat(64);
  const session = {id:"target",kind:"codex",can:["send"],title:"Thread",folder:"room",state:"asks",updated:1};
  const send = vi.fn();
  const agents = {
    computers:()=>[{host:{pubkey:host,owner,name:"PC"},state:{host:"PC",sessions:[session],missing:{}}}],
    session:()=>session, detail:()=>detail, answer, send, onChange:vi.fn(), start:vi.fn(), asking:()=>1,
    asks:()=>null, offers:()=>[], lines:()=>[], earlier:()=>false, looking:vi.fn(), open:vi.fn(),
  } as unknown as Agents;
  const tab = addAgentsControls(controls,{agents,pubkey:()=>owner,allowed:()=>true,allow:()=>"",now:()=>1000,presenting:()=>true});
  const items = () => controls.view().sections.find(x=>x.id==="agents")!.items;
  expect(controls.run("agents-s-"+host+"-target")).toBe(true);
  await Promise.resolve();
  controls.letters.send("Allow once");
  await Promise.resolve();
  expect(send).not.toHaveBeenCalled();
  expect(answer).not.toHaveBeenCalled();
  const allow = items().find(x=>x.label==="Allow once")!;
  expect(allow.on).toBe(false);
  expect(controls.run(allow.id)).toBe(true);
  await Promise.resolve();
  expect(items().filter(x=>x.id.includes("review")).map(x=>x.label)).toContain("Confirm allow");
  const confirm = items().find(x=>x.label==="Confirm allow")!;
  expect(answer).not.toHaveBeenCalled();
  detail.interaction = undefined;
  tab.refresh();
  expect(controls.run(confirm.id)).toBe(false);
  expect(answer).not.toHaveBeenCalled();
  detail.interaction = request;
  tab.refresh();
  expect(items().find(x=>x.label==="Allow once")?.on).toBe(false);
});

it("reports a consumed ID with no acknowledgement without resubmitting it", async () => {
  const {find,detail,answer,say} = fixture();
  answer.mockImplementationOnce(async () => {
    detail.interaction = undefined;
    throw new Error("lost");
  });
  await find("Deny")!.act();
  const confirm = find("Confirm deny")!;
  await confirm.act();
  await confirm.act();
  expect(answer).toHaveBeenCalledOnce();
  expect(say).toHaveBeenCalledWith("Response not confirmed. Check the computer.");
});

it("offers headset usage and copy for the current session without making a provider turn", async () => {
  const {createControls}=await import("nswp-sdk/ui");
  const {addAgentsControls}=await import("../src/shared/agents-controls.js");
  const controls=createControls({title:"Room"});
  const account="a".repeat(64), host="b".repeat(64);
  const session={id:"11111111-2222-4333-8444-555555555555",kind:"codex",can:["send"],title:"Review",folder:"room",state:"idle",updated:1};
  const computer={pubkey:host,owner:account,name:"PC",addedAt:10};
  const send=vi.fn(), ask=vi.fn().mockResolvedValue({ok:true,content:{usage:{at:1,windows:[]}}});
  const copy=vi.fn().mockResolvedValue(undefined);
  const agents={
    computers:()=>[{host:computer,state:{host:"PC",sessions:[session],missing:{}},codexUsage:true}],
    session:()=>session, detail:()=>({}), send, ask, onChange:vi.fn(),start:vi.fn(),asking:()=>0,
    asks:()=>null,offers:()=>[],lines:()=>[{who:"agent",key:"reply",text:"Result",at:1}],
    earlier:()=>false,looking:vi.fn(),open:vi.fn(),
  } as unknown as Agents;
  vi.stubGlobal("navigator",{clipboard:{writeText:copy}});
  try {
    addAgentsControls(controls,{agents,pubkey:()=>account,allowed:()=>true,allow:()=>"",now:()=>1000,presenting:()=>true});
    expect(controls.run("agents-s-"+host+"-"+session.id)).toBe(true);
    await Promise.resolve();
    session.can = [];
    session.state = "unknown";
    expect(controls.run("agents-copy-session-id")).toBe(true);
    await Promise.resolve();
    expect(copy).toHaveBeenCalledExactlyOnceWith(session.id);
    session.can = ["send"];
    session.state = "idle";
    copy.mockClear();
    expect(controls.run("agents-copy-reply")).toBe(true);
    expect(controls.run("agents-usage-refresh")).toBe(true);
    await Promise.resolve();
    expect(ask).toHaveBeenCalledExactlyOnceWith(computer,"usage",{},15000);
    expect(copy).toHaveBeenCalledExactlyOnceWith("Result");
    expect(send).not.toHaveBeenCalled();
  } finally { vi.unstubAllGlobals(); }
});
