import {expect, it, vi} from "vitest";
// @ts-expect-error node:fs, in the test runner only.
import {readdirSync, readFileSync} from "node:fs";
import {createControls} from "nswp-sdk/ui";
import type {Agents} from "../src/shared/agents.js";
import type {Follow} from "../src/agents/endings.js";
import {chatNotifications} from "../src/shared/chat-notifications.js";
import {addAgentsControls, type AgentsTabOptions} from "../src/shared/agents-controls.js";
import {askAgent} from "../src/walk/menu-ask.js";

function fixture(follow?: Follow) {
  const controls = createControls({title:"Cyberspace"});
  const host="b".repeat(64);
  const state={helper:undefined as unknown,resumeLimits:"",stopTurn:"",owner:"a".repeat(64),allowed:true,addedAt:1,steerTurn:"turn1",suggestion:"",visible:true};
  const sessions=Array.from({length:7},(_,i)=>({
    id:"f1111111-1111-4111-8111-11111111111"+i, kind:i===1 ? "claude" : "codex", where:"runner", can:["send","wake"],
    title:"Thread "+i, folder:"/Portal", state:i===0 ? "working" : "idle",updated:100-i,
    preview:i===0 ? "**Building** the map" : "Check the sky",
  }));
  const ask=vi.fn<NonNullable<AgentsTabOptions["ask"]>>().mockResolvedValue(null);
  const send=vi.fn().mockResolvedValue({ok:true,said:"Sent."});
  const open=vi.fn();
  const lines: {who:string; key:string; text:string; at:number}[]=[];
  const stopTurn=vi.fn().mockResolvedValue("Stopped.");
  const reader=vi.fn().mockResolvedValue("Asked");
  const agents={reader,stopTurn,
    computers:()=>[{readers:true,heardAt:99900,resourcesAt:99900,resources:{projects:[{folder:"/Portal",name:"Portal"}],running:{turns:0},most:{turns:4}},host:{pubkey:host,owner:state.owner,name:"Desk",addedAt:state.addedAt},
      state:{sessions,host:"Desk",missing:{}}}],
    session:(_:string,id:string)=>sessions.find(x=>x.id===id),
    detail:()=>({helper:state.helper,resumeLimits:state.resumeLimits,stopTurn:state.stopTurn,model:"standard",models:["standard","small"],steerTurn:state.steerTurn,suggestion:state.suggestion}),
    send, open, onChange:vi.fn(),start:vi.fn(),stop:vi.fn(),close:vi.fn(),asking:()=>0,asks:()=>null,
    offers:()=>[],lines:()=>lines,earlier:()=>false,looking:vi.fn(),
  } as unknown as Agents;
  const tab=addAgentsControls(controls,{agents,pubkey:()=>state.owner,allowed:()=>state.allowed,
    allow:()=>"",now:()=>100000,presenting:()=>true,xrAgentsVisible:()=>state.visible,ask,...(follow ? {follow} : {})});
  const items=()=>controls.view().sections.find(x=>x.id==="agents")!.items;
  const find=(label:string)=>items().find(x=>x.label===label);
  const press=async(label:string)=>{
    const action=find(label);
    expect(action,label).toBeDefined();
    expect(controls.run(action!.id)).toBe(true);
    await Promise.resolve();
    await Promise.resolve();
  };
  return {controls,reader,stopTurn,send,open,ask,tab,find,press,state,host,lines};
}

it("shows the site's recent five and clean previews, combines provider, activity and editable search",async()=>{
  const {press,find,ask,send}=fixture();
  expect(find("Thread 0")?.detail).toContain("Building the map");
  expect(find("Thread 5")).toBeUndefined();
  await press("Show all recent");
  expect(find("Thread 6")).toBeDefined();
  await press("Show fewer");
  await press("Claude");
  await press("All activity");
  expect(find("Thread 1")).toBeUndefined();
  expect(find("Thread 0")).toBeUndefined();
  expect(find("Claude")?.on).toBe(true);
  await press("Codex");
  expect(find("Thread 0")).toBeDefined();
  ask.mockResolvedValueOnce("sky");
  await press("Search threads");
  expect(find("Thread 0")).toBeUndefined();
  ask.mockResolvedValueOnce("map");
  await press("Search threads");
  expect(ask).toHaveBeenLastCalledWith("Search threads","sky");
  expect(find("Thread 0")).toBeDefined();
  await press("Clear search");
  expect(find("Working")).toBeDefined();
  expect(send).not.toHaveBeenCalled();
});

it("keeps the selected conversation, model and unsent text while browsing, then sends only to that thread",async()=>{
  const {controls,press,find,ask,send,open,host}=fixture();
  await press("Thread 0");
  await press("Model");
  await press("small");
  expect(find("Model")?.detail).toBe("small");
  ask.mockResolvedValueOnce("Review it");
  await press("Draft message");
  await press("Threads");
  expect(find("Thread 0")?.detail).toContain("Draft");
  await press("Claude");
  expect(controls.letters.view().with).toBe("Thread 0");
  await press("Thread tools");
  expect(open).toHaveBeenCalledTimes(1);
  expect(find("Model")?.detail).toBe("small");
  expect(find("Edit draft")?.detail).toBe("Review it");
  await press("Threads");
  await press("Thread 1");
  expect(find("Edit draft")).toBeUndefined();
  await press("Threads");
  await press("All");
  await press("Thread 0");
  expect(send).not.toHaveBeenCalled();
  await press("Model");
  await press("small");
  await press("Send draft");
  expect(send).toHaveBeenCalledExactlyOnceWith(host,"f1111111-1111-4111-8111-111111111110","Review it","small",undefined);
  expect(find("Edit draft")).toBeUndefined();
});

it.each(["tab","account","unlink","permission"])("keeps a plain wrist draft on leaving only for its original account and computer (%s)",async change=>{
  const {press,find,ask,send,state,tab}=fixture();
  await press("Thread 0");
  let leave!:()=>void;
  const fallback=vi.fn(async()=>"floating");
  ask.mockImplementationOnce((title,value,maxLength,onLeft)=>askAgent({
    ask:()=>new Promise(resolve=>{ leave=()=>resolve({by:"left",text:"unfinished"}); }),
  },fallback,{title,value,maxLength},onLeft));
  await press("Draft message");
  state.visible=false;
  const me=state.owner;
  if (change==="account") state.owner="c".repeat(64);
  if (change==="unlink") state.addedAt++;
  if (change==="permission") state.allowed=false;
  tab.refresh();
  state.owner=me; state.allowed=true; tab.refresh();
  leave();
  await Promise.resolve();
  state.visible=true; tab.refresh();
  if (find("Thread 0")) await press("Thread 0");
  expect(find("Edit draft")?.detail).toBe(change==="tab" ? "unfinished" : undefined);
  expect(fallback).not.toHaveBeenCalled();
  expect(send).not.toHaveBeenCalled();
});

it("keeps the draft on a stale turn, supports Queue and won't submit twice",async()=>{
  const {press,ask,find,state,tab,send,host}=fixture();
  await press("Thread 0");
  await press("Right now");
  ask.mockResolvedValueOnce("Please check");
  await press("Draft message");
  state.steerTurn="turn2";
  tab.refresh();
  await press("Send right now");
  expect(send).not.toHaveBeenCalled();
  await press("After this step");
  send.mockReturnValueOnce(new Promise(()=>{}));
  await press("Send draft");
  expect(find("Send draft")).toBeUndefined();
  expect(send).toHaveBeenCalledExactlyOnceWith(host,"f1111111-1111-4111-8111-111111111110","Please check",undefined,undefined);
});

it.each(["account","unlink","permission"])("drops private drafts on %s changes",async(change)=>{
  const {press,ask,state,tab,find,send}=fixture();
  await press("Thread 0");
  ask.mockResolvedValueOnce("Private draft");
  await press("Draft message");
  expect(find("Edit draft")?.detail).toBe("Private draft");
  if (change==="account") state.owner="c".repeat(64);
  if (change==="unlink") state.addedAt++;
  if (change==="permission") state.allowed=false;
  tab.refresh();
  state.allowed=true;
  tab.refresh();
  if (find("Threads")) await press("Threads");
  await press("Thread 0");
  expect(find("Edit draft")).toBeUndefined();
  expect(send).not.toHaveBeenCalled();
});

it("requires a separate confirmation to delete a group, keeps its threads and removes its pin",async()=>{
  const store=new Map<string,string>();
  vi.stubGlobal("localStorage",{getItem:(key:string)=>store.get(key),setItem:(key:string,value:string)=>store.set(key,value)});
  try {
    const {press,find,ask}=fixture();
    await press("Thread 0");
    ask.mockResolvedValueOnce("Headset");
    await press("New group with this thread");
    await press("Threads");
    await press("Headset (1)");
    await press("Pin group");
    ask.mockResolvedValueOnce("Quest");
    await press("Rename group");
    expect(find("Pinned · Quest (1)")).toBeDefined();
    await press("Delete group");
    await press("Keep group");
    expect(find("Pinned · Quest (1)")).toBeDefined();
    await press("Delete group");
    await press("Confirm deletion · keep threads");
    expect(find("Pinned · Quest (1)")).toBeUndefined();
    expect(find("Thread 0")).toBeDefined();
  } finally {vi.unstubAllGlobals();}
});

it("discards a late keyboard answer even if the original account has returned",async()=>{
  const {press,find,ask,tab,state}=fixture();
  let done!:(text:string)=>void;
  ask.mockReturnValueOnce(new Promise(resolve=>{done=resolve;}));
  await press("Search threads");
  const old=state.owner;
  state.owner="c".repeat(64); tab.refresh();
  state.owner=old; tab.refresh();
  done("Private");
  await Promise.resolve();
  expect(find("Clear search")).toBeUndefined();
  expect(find("Thread 0")).toBeDefined();
});

it("checks a suggestion again before copying it to the draft and never executes a suggested command",async()=>{
  const {state,press,find,send,tab,controls}=fixture();
  state.suggestion="Show the changes";
  await press("Thread 1");
  expect(find("Use suggestion")).toBeDefined();
  state.suggestion="Changed";
  await press("Use suggestion");
  expect(find("Edit draft")).toBeUndefined();
  tab.refresh();
  await press("Use suggestion");
  expect(find("Edit draft")?.detail).toBe("Changed");
  expect(controls.letters.view().suggestion).toBe("");
  state.suggestion="/model small";
  await press("Discard draft");
  expect(find("Use suggestion")).toBeUndefined();
  expect(controls.letters.view().suggestion).toBe("");
  expect(send).not.toHaveBeenCalled();
});

it("never drops the selected Agents section while refreshing or changing pages",async()=>{
  const {controls,tab,press}=fixture();
  const missing=vi.fn();
  const stop=controls.subscribe(()=>{
    if (!controls.view().sections.some(section=>section.id==="agents")) missing();
  });
  tab.refresh();
  await press("Codex");
  await press("Thread 0");
  await press("Threads");
  await press("Computers");
  await press("Threads");
  stop();
  expect(missing).not.toHaveBeenCalled();
});

it("refreshes a stable thread list with one section update and one batch of rows",()=>{
  const {controls,tab}=fixture();
  const update=vi.fn();
  const stop=controls.subscribe(update);
  tab.refresh();
  stop();
  expect(update.mock.calls.length).toBeLessThanOrEqual(2);
});

it("keeps a long reply readable and holds its place when a new message arrives",async()=>{
  const {press,find,lines,controls,tab}=fixture();
  lines.push({who:"agent",key:"first",text:"First",at:10},
    {who:"agent",key:"long",text:"A".repeat(320)+"last part",at:20});
  await press("Thread 0");
  expect(controls.letters.view().lines.at(-1)?.text).toContain("Read history");
  await press("Read history");
  await press("Next page");
  expect(find("last part")).toBeDefined();
  lines.push({who:"agent",key:"latest",text:"New reply",at:30});
  tab.refresh();
  expect(find("last part")).toBeDefined();
  await press("Previous message");
  expect(find("First")).toBeDefined();
  await press("Latest");
  expect(find("New reply")).toBeDefined();
  await press("Thread tools");
  expect(find("Draft message")).toBeDefined();
});

it("tells how a message sent from the headset's own chat went, and whether its thread is in front of them",async()=>{
  const sent=vi.fn(), used=vi.fn(), views:((host:string,session:string)=>boolean)[]=[];
  const {controls,press,send,state,host}=fixture({sent,used,leave:vi.fn(),watch:v=>void views.push(v)});
  const watching=(id:string)=>views.some(v=>v(host,id));
  await press("Thread 1");
  const id="f1111111-1111-4111-8111-111111111111";
  vi.stubGlobal("document",{hidden:false});
  expect([watching(id),watching(id.slice(0,-1)+"2")]).toEqual([true,false]);
  state.visible=false;
  expect(watching(id)).toBe(false);
  vi.unstubAllGlobals();
  await controls.letters.send("private words");
  expect(send).toHaveBeenCalledTimes(1);
  expect(used).toHaveBeenCalled();
  expect(sent).toHaveBeenCalledWith({host,session:id,kind:"claude",at:100000,busy:false,result:{ok:true,said:"Sent."}});
});

/** The kit's own box for unsent words, as its chat panel turns it: `look()` is a look at the panel. It isn't one of the
 *  kit's entries, so it is found among its files. It is never told who is signed in, as BitPortal's page doesn't tell it. */
async function box(controls: ReturnType<typeof createControls>) {
  const dir = new URL("../vendor/nswp/sdk/", import.meta.url);
  const file = readdirSync(dir).find((f: string) => /^export \{[^}]*\bcreateChatBox,/m.test(readFileSync(new URL(f, dir), "utf8")));
  expect(file, "the kit's box for unsent words").toBeDefined();
  const { createChatBox } = await import(new URL(file!, dir).href);
  const kept = createChatBox(() => null, controls);
  let holds = "";
  return {
    look: (): string => (holds = kept.turn("letters " + controls.letters.about(), holds)),
    type(words: string) { this.look(); holds = words; },
  };
}

it("shows the whole read-only proposal before the wrist press, then the answer in that chat",async()=>{
  const {press,state,host,reader,find,tab}=fixture();
  const r={id:"f".repeat(32),kind:"codex",phase:"proposal",turn:"lead",question:"Check the parser?"};
  state.helper=r;
  await press("Thread 2");
  expect(find(r.question)).toBeDefined();
  expect(find("Read the question first. Part of it may come from a file or web page.")).toBeDefined();
  expect(find("Desk · /Portal")).toBeDefined();
  expect(reader).not.toHaveBeenCalled();
  await press("Start helper");
  expect(reader).toHaveBeenCalledWith(host,expect.any(String),r,"start",expect.objectContaining({target:host,folder:"/Portal"}));
  for (const [phase,words] of [["expired","Desk didn't answer."],["failed","The helper couldn't finish."],["busy","Desk is busy."]] as const) {
    state.helper={...r,phase,target:host,folder:"/Portal"};
    tab.refresh();
    expect(find(words)).toBeDefined();
    expect(find("Start helper")).toBeUndefined();
    await press("Ask again");
    expect(reader).toHaveBeenLastCalledWith(host,expect.any(String),state.helper,"retry",undefined);
  }
  state.helper={...r,phase:"finished",target:host,folder:"/Portal",answer:"Only one parser."};
  tab.refresh();
  expect(find("Helper’s answer")).toBeDefined();
  expect(find("Only one parser.")).toBeDefined();
  expect(find("Your next message sends this answer along.")).toBeDefined();
  expect(find("Ask again")).toBeUndefined();
  expect(find("Start helper")).toBeUndefined();
});

it("shows the Codex limits before writing a reply on the wrist",async()=>{
  const {controls,press,state}=fixture();
  state.resumeLimits="both";
  await press("Thread 2");
  expect(controls.letters.view().lead).toContain("Codex will only read in this chat. Extra folder permissions won’t carry over.");
});

it("keeps what was typed for one session while another is open, and has it again on coming back",async()=>{
  const {controls,press}=fixture();
  await press("Thread 0");
  const quick=await box(controls);
  quick.type("Half a thought");
  await press("Threads");
  await press("Thread 2");
  expect(controls.letters.view().with).toBe("Thread 2");
  expect(quick.look()).toBe("");
  quick.type("For the second");
  await press("Threads");
  await press("Thread 0");
  expect(quick.look()).toBe("Half a thought");
  await press("Threads");
  await press("Thread 2");
  expect(quick.look()).toBe("For the second");
});

it("shows nobody the words another person typed for the same session in this browser",async()=>{
  const {controls,press,state,tab}=fixture(), first=state.owner;
  await press("Thread 0");
  const quick=await box(controls);
  quick.type("Only mine");
  await press("Threads");
  await press("Thread 2");
  quick.look();
  state.owner="c".repeat(64);
  tab.refresh();
  await press("Thread 0");
  expect(controls.letters.view().with).toBe("Thread 0");
  expect(quick.look()).toBe("");
  state.owner=first;
  tab.refresh();
  await press("Thread 0");
  expect(quick.look()).toBe("Only mine");
});

it("empties the open box when the account changes under it, or signs out",async()=>{
  for (const next of ["c".repeat(64), ""]) {
    const {controls,press,state,tab,send}=fixture();
    await press("Thread 0");
    const quick=await box(controls);
    quick.type("Still standing here");
    state.owner=next;
    // Before the menu is drawn again, a press sends nothing under the new account.
    await controls.letters.send("Still standing here");
    expect(send).not.toHaveBeenCalled();
    tab.refresh();
    expect(quick.look()).toBe("");
    if (next) { await press("Thread 0"); expect(quick.look()).toBe(""); }
  }
});

it("archives and restores through the wrist menu without sending or losing a draft",async()=>{
  const store=new Map<string,string>();
  vi.stubGlobal("localStorage",{getItem:(key:string)=>store.get(key),setItem:(key:string,value:string)=>store.set(key,value)});
  try {
    const {press,find,ask,send}=fixture();
    await press("Thread 0");
    expect(find("Archive")).toBeUndefined();
    await press("Threads");
    await press("Thread 1");
    ask.mockResolvedValueOnce("Save this for later");
    await press("Draft message");
    await press("Archive");
    expect(find("Bring back")).toBeDefined();
    await press("Threads");
    expect(find("Thread 1")).toBeUndefined();
    await press("Archived (1)");
    expect(find("Thread 1")?.detail).toContain("Draft");
    await press("Thread 1");
    expect(find("Edit draft")?.detail).toBe("Save this for later");
    await press("Bring back");
    await press("Threads");
    expect(find("Archived (1)")).toBeUndefined();
    expect(find("Thread 1")).toBeDefined();
    expect(send).not.toHaveBeenCalled();
  } finally { vi.unstubAllGlobals(); }
});

for (const index of [0,1]) it("Stop addresses only the offered "+(index ? "Claude" : "Codex")+" turn and sends no message",async()=>{
  const {state,host,press,find,stopTurn,send,tab}=fixture();
  await press("Thread "+index);
  expect(find("Stop")).toBeUndefined();
  state.stopTurn="t1";
  tab.refresh();
  await press("Stop");
  expect(stopTurn).toHaveBeenCalledExactlyOnceWith(host,"f1111111-1111-4111-8111-11111111111"+index,"t1");
  expect(send).not.toHaveBeenCalled();
});

it("announces only generic words once per event and closes the notice when seen elsewhere",()=>{
  const account="a".repeat(64), session="b".repeat(64), secret="Private title and words";
  const events=new Map<string,string>(), notify=vi.fn(), close=vi.fn();
  const s={id:session,title:secret,notice:{kind:"asks",id:"c".repeat(32)}};
  const v={host:{owner:account},heardAt:Date.now(),state:{sessions:[s]}};
  const agents={computers:()=>[v]} as unknown as Agents;
  try {
    vi.stubGlobal("localStorage",{getItem:(k:string)=>events.get(k),setItem:(k:string,v:string)=>events.set(k,v)});
    vi.stubGlobal("Notification",class {
      static permission="granted";
      constructor(title:string,options:unknown){notify(title,options);}
      close=close;
    });
    const announce=chatNotifications(agents,()=>account);
    announce(); announce(); chatNotifications(agents,()=>account)();
    expect(notify).toHaveBeenCalledTimes(1);
    expect(notify.mock.calls[0]![1].body).toBe("A chat needs you.");
    expect(JSON.stringify(notify.mock.calls)).not.toContain(secret);
    expect(JSON.stringify(notify.mock.calls)).not.toContain(session);
    v.state.sessions=[]; announce();
    expect(close).toHaveBeenCalledTimes(1);
    s.notice={kind:"done",id:"d".repeat(32)};
    v.state.sessions=[s]; announce();
    expect(notify.mock.calls[1]![1].body).toBe("A turn finished.");
  } finally {vi.unstubAllGlobals();}
});
