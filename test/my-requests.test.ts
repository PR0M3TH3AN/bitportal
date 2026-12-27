import { afterEach, expect, it, vi } from "vitest";
import { finalizeEvent, getConversationKey, getPublicKey, nip44Decrypt, nip44Encrypt, type NostrEvent } from "@nswp/core";
import type { Agents } from "../src/shared/agents.js";
import { myRequests } from "../src/agents/my-requests.js";

const sk=new Uint8Array(32).fill(2), owner=getPublicKey(sk), key=getConversationKey(sk,owner);
const host="b".repeat(64), session="12345678-aaaa-4000-8000-0000000000aa";
const notes=new Map<string,NostrEvent>();
const reads=vi.fn();
vi.mock("nswp-sdk/ui",()=>({
  queryBacked:async()=>{reads(); return {events:[...notes.values()],relays:{local:"eose"}};},
  publishBacked:async(_:unknown,e:NostrEvent)=>{ notes.set(e.tags[0]![1]!,e); return {relays:{local:"ok"}}; },
}));
vi.mock("../src/shared/settings.js",()=>({loadSettings:()=>({relays:[]})}));
vi.mock("../src/shared/session.js",()=>({
  asks:()=>["messages"],needsAllow:()=>false,visitOnly:()=>false,
  quietVault:async()=>({pubkey:owner,sign:async(t:Parameters<typeof finalizeEvent>[0])=>finalizeEvent(t,sk),
    seal:async(s:string)=>nip44Encrypt(s,key), open:async(e:NostrEvent)=>nip44Decrypt(e.content,key)}),
}));
let reply:((id:string,answers:string[])=>Promise<unknown>)|undefined;
vi.mock("../src/shared/agent-interaction.js",()=>({interactionPanel:()=>({
  element:new Control("section"), clear(){reply=undefined;},
  update(req:unknown,send:typeof reply){reply=req ? send : undefined;},
})}));

class Control {
  open=false;
  value="";
  textContent="";
  children:Control[]=[];
  isConnected=true;
  disabled=false;
  hidden=false;
  constructor(public tag="",public label=""){}
  setAttribute(){}
  focus(){}
  append(...items:Control[]){this.children.push(...items);}
  replaceChildren(...items:Control[]){this.children=items;}
  showModal(){this.open=true;}
  close(){this.open=false;this.onclose?.();}
  onclose?:()=>void;
  onclick?:()=>Promise<void>;
  files?:{text():Promise<string>}[];
  onchange?:()=>void;
  oninput?:()=>void;
  onsubmit?:(event:{preventDefault():void})=>Promise<void>;
  find(test:(e:Control)=>boolean):Control|undefined {
    if (test(this)) return this;
    for(const c of this.children) {const hit=c.find(test); if(hit)return hit;}
  }
}
function setup(){
  const dialog=new Control("dialog"), trigger=new Control("button"), store=new Map<string,string>();
  const events={addEventListener:vi.fn()};
  vi.stubGlobal("document",{...events,createElement:(t:string)=>new Control(t),createDocumentFragment:()=>new Control()});
  vi.stubGlobal("window",events);
  vi.stubGlobal("navigator",{});
  vi.stubGlobal("Option",Control);
  vi.stubGlobal("localStorage",{get length(){return store.size;},key:(i:number)=>[...store.keys()][i],
    getItem:(k:string)=>store.get(k)??null,setItem:(k:string,v:string)=>store.set(k,v)});
  const s={id:session,kind:"codex",state:"working",title:"Shed",updated:123};
  const view={silent:false,host:{pubkey:host,owner,name:"Desk",addedAt:1},state:{sessions:[s]},resourcesAt:Date.now(),
    resources:{repos:[{name:"Shed",folder:"/work/shed"}],running:{turns:0},most:{turns:2}}};
  const beforeStart=vi.fn<NonNullable<Agents["beforeStart"]>>(async()=>null);
  const startSession=vi.fn<NonNullable<Agents["startSession"]>>(async()=>({answered:true,ok:true,why:"",content:{session,kind:"codex"}}));
  const open=vi.fn(), answer=vi.fn(async()=>({ok:true}));
  const refreshCompute=vi.fn(async()=>{});
  const findChat=vi.fn<NonNullable<Agents["findChat"]>>(async()=>"missing");
  const agents={refreshCompute,findChat,computers:()=>[view],beforeStart,startSession,list:vi.fn(),answer,session:()=>view.state.sessions[0],asks:()=>null,
    detail:()=>s.state==="asks" ? {interaction:{id:"question"}} : {}} as unknown as Agents;
  const board=myRequests(agents,{getElementById:(id:string)=>id==="requests"?dialog:trigger} as unknown as Document,open);
  board(owner);
  void trigger.onclick!();
  const item=(text:string)=>dialog.find(c=>c.textContent===text);
  const press=async(text:string)=>{
    const e=item(text);
    expect(e,text).toBeDefined();
    expect(e!.disabled).toBe(false);
    await e!.onclick!();
  };
  const write=async(text:string)=>{
    const box=dialog.find(c=>c.tag==="textarea")!;
    box.value=text;
    box.oninput!();
    await dialog.find(c=>c.tag==="form")!.onsubmit!({preventDefault(){}});
  };
  return {board,refreshCompute,findChat,s,view,dialog,trigger,item,press,write,open,startSession,beforeStart,answer,store};
}
afterEach(()=>{notes.clear();vi.useRealTimers();vi.unstubAllGlobals();});

it("write, answer in the row, open the linked chat and mark done by hand",async()=>{
  const {board,dialog,trigger,s,item,press,write,open,startSession,answer,store}=setup();
  try {
    await write("Make the Shed door open inward");
    await vi.waitFor(()=>expect(item("Open chat")).toBeDefined());
    expect(startSession).toHaveBeenCalledExactlyOnceWith(host,expect.objectContaining({
      text:"Make the Shed door open inward",folder:"/work/shed",kind:"codex",autonomy:"ask"}),expect.any(Function));
    expect(item("Done")).toBeUndefined();
    s.state="asks"; board(owner);
    await press("Answer here");
    await reply!("question",["Left"]);
    expect(answer).toHaveBeenCalledExactlyOnceWith(host,session,"question",["Left"]);
    expect(dialog.open).toBe(true);
    s.state="idle"; board(owner);
    await press("Open chat");
    expect(dialog.open).toBe(false);
    expect(open).toHaveBeenLastCalledWith(host,s);
    await trigger.onclick!();
    expect(item("It has stopped. Look at the answer.")).toBeDefined();
    expect(item("Mark finished")).toBeUndefined();
    expect(item("Works")).toBeUndefined();
    const actions=dialog.find(e=>e.children.some(c=>c.textContent==="Open chat"))!;
    expect(actions.children.map(c=>c.textContent)).toEqual(["Open chat","Done"]);
    await press("Done");
    expect(item("Not done after all")).toBeDefined();
    expect(store.has("bitportal:agent-library")).toBe(false);
    await press("Archive chat");
    expect(item("Bring back")).toBeDefined();
    expect(item("Open chat")).toBeDefined();
    await press("Bring back");
    expect(item("Archive chat")).toBeDefined();
    expect(item("Not done after all")).toBeDefined();
    expect(JSON.stringify([...store.values()])).not.toContain("Shed");
    expect(startSession).toHaveBeenCalledTimes(1);
  } finally {board(null);}
});

it("explains an empty project list immediately and accepts a late list without starting",async()=>{
  vi.useFakeTimers();
  const {board,view,item,press,write,refreshCompute,startSession}=setup();
  try {
    Object.assign(view.resources,{projects:[]});
    board(owner);
    await write("Change the hinge");
    await vi.advanceTimersByTimeAsync(1);
    expect(item("Waiting for your computers’ projects.")).toBeUndefined();
    expect(item("Desk answered but has no projects available. Check which folders BitAgents can use.")).toBeDefined();
    expect(item("Try again")?.hidden).toBe(false);
    await press("Try again");
    expect(refreshCompute).toHaveBeenCalledTimes(2);
    Object.assign(view.resources,{projects:view.resources.repos});
    board(owner);
    expect(item("Try again")?.hidden).toBe(true);
    expect(item("Which project should this use?")).toBeDefined();
    expect(item("Change the hinge")).toBeDefined();
    expect(startSession).not.toHaveBeenCalled();
  } finally { board(null); }
});

it("waits ten seconds for an outstanding project list and names a silent computer",async()=>{
  vi.useFakeTimers();
  const {board,view,item,press,write,refreshCompute,startSession}=setup();
  try {
    const resources=view.resources;
    Object.assign(view,{resources:null,seenAt:Math.floor(Date.now()/1000)-7200});
    board(owner);
    await write("Change the hinge");
    await vi.advanceTimersByTimeAsync(9999);
    expect(item("Waiting for your computers’ projects.")).toBeDefined();
    board(owner);
    await vi.advanceTimersByTimeAsync(1);
    expect(item("Waiting for your computers’ projects.")).toBeUndefined();
    expect(item("No project list from Desk yet. Check that BitAgents is running.")).toBeDefined();
    expect(item("Try again")?.hidden).toBe(false);
    await press("Try again");
    expect(refreshCompute).toHaveBeenCalledTimes(2);
    expect(item("Try again")?.hidden).toBe(true);
    view.silent=true;
    board(owner);
    expect(item("Desk: no answer. Is it on, with BitAgents running? It last answered 2 h ago.")).toBeDefined();
    expect(item("Try again")?.hidden).toBe(false);
    view.silent=false;
    view.resources=resources;
    board(owner);
    expect(item("Try again")?.hidden).toBe(true);
    expect(item("Which project should this use?")).toBeDefined();
    expect(item("Change the hinge")).toBeDefined();
    expect(startSession).not.toHaveBeenCalled();
  } finally { board(null); }
});

it("keeps an unclear request until the project is chosen, then clears private content on sign-out",async()=>{
  const {board,item,dialog,write,startSession}=setup();
  await write("Change the hinge");
  await vi.waitFor(()=>expect(item("Which project should this use?")).toBeDefined());
  expect(startSession).not.toHaveBeenCalled();
  board(null);
  expect(dialog.open).toBe(false);
  expect(item("Change the hinge")).toBeUndefined();
});

it("Done never archives and a stale archive press leaves new work visible",async()=>{
  const {board,s,item,press,write,dialog,store}=setup();
  try {
    await write("Fix the Shed door");
    await vi.waitFor(()=>expect(item("Open chat")).toBeDefined());
    s.state="idle"; board(owner);
    expect(dialog.find(e=>e.tag==="input" && e.textContent==="Version you checked")).toBeUndefined();
    await press("Done");
    expect(store.has("bitportal:agent-library")).toBe(false);
    expect(item("Archive chat")).toBeDefined();
    s.state="working";
    await press("Archive chat");
    expect(store.has("bitportal:agent-library")).toBe(false);
    board(owner);
    expect(item("Archive chat")).toBeUndefined();
    expect(item("Open chat")).toBeDefined();
  } finally {board(null);}
});

it("requests newest main when offered, waits 45 seconds and accepts a 50-second answer once",async()=>{
  vi.useFakeTimers();
  const {board,view,s,trigger,item,write,startSession,beforeStart,dialog}=setup();
  try {
    beforeStart.mockResolvedValue({from:{at:123,branch:"feature",left:0,
      main:{name:"main",behind:4,own:2,fetched:123}}});
    startSession.mockImplementationOnce(async()=>new Promise(resolve=>setTimeout(()=>resolve({
      answered:true,why:"",ok:true,content:{session,kind:"codex"}}),50000)));
    await write("Fix the Shed door");
    await vi.advanceTimersByTimeAsync(5);
    expect(beforeStart).toHaveBeenCalledWith(host,"/work/shed","codex");
    expect(startSession).toHaveBeenCalledExactlyOnceWith(host,expect.objectContaining({from:"main"}),expect.any(Function));
    expect(item("Starting…")).toBeDefined();
    expect(item("Needs you")).toBeUndefined();
    expect(trigger.textContent).toBe("My requests");
    view.silent=true; board(owner);
    expect(item("Desk isn't answering. It goes on when it's back.")).toBeDefined();
    await vi.advanceTimersByTimeAsync(44000);
    view.silent=false; board(owner);
    expect(item("Starting…")).toBeDefined();
    await vi.advanceTimersByTimeAsync(1000);
    expect(item("It isn't clear whether this started. Is it one of these chats?")).toBeDefined();
    expect(trigger.textContent).toBe("My requests · 1 needs you");
    await vi.advanceTimersByTimeAsync(5000);
    expect(item("Open chat")).toBeDefined();
    expect(trigger.textContent).toBe("My requests");
    dialog.close();
    s.state="asks"; board(owner);
    expect(trigger.textContent).toBe("My requests · 1 needs you");
    view.silent=true; board(owner);
    expect(trigger.textContent).toBe("My requests");
    view.silent=false; view.state.sessions=[]; board(owner);
    expect(trigger.textContent).toBe("My requests");
    view.state.sessions=[s]; board(owner);
    expect(trigger.textContent).toBe("My requests · 1 needs you");
    expect(startSession).toHaveBeenCalledTimes(1);
  } finally {board(null);}
});

it("keeps offline requests under Next and remembers explicit permission by account and provider",async()=>{
  const {board,view,s,trigger,dialog,press,write,item,store,startSession}=setup();
  try {
    view.silent=true;
    await press("Change");
    const form=dialog.find(e=>e.tag==="form")!;
    const project=form.find(e=>e.tag==="select")!;
    project.value="0"; project.onchange!();
    const level=item("What it may do")!.children[0]!;
    expect(level.value).toBe("ask");
    level.value="edits"; level.onchange!();
    await write("Shed door");
    await vi.waitFor(()=>expect(item("Desk isn't answering. It goes on when it's back.")).toBeDefined());
    expect(item("Next")).toBeDefined();
    expect(trigger.textContent).toBe("My requests");
    expect(startSession).not.toHaveBeenCalled();
    view.silent=false; board(owner);
    await press("Refresh");
    await vi.waitFor(()=>expect(item("Open chat")).toBeDefined());
    const request=startSession.mock.calls[0]![1];
    expect(request.autonomy).toBe("edits");
    expect(request.from).toBeUndefined();
    expect(item("Shed · Codex · Desk · Ask when Codex requests approval")).toBeDefined();
    expect([...store.values()]).toContain("edits");
    s.state="asks"; board(owner);
    await write("Shed latch");
    await vi.waitFor(()=>expect(trigger.textContent).toBe("My requests · 2 need you"));
    expect(startSession.mock.calls[1]![1].autonomy).toBe("edits");
    await press("Change");
    project.value="1"; project.onchange!();
    expect(level.value).toBe("ask");
    expect(level.children.some(c=>c.tag==="Plan only")).toBe(true);
  } finally {board(null);}
});

it("offers a private one-time import, then starts only the selected paragraph",async()=>{
  const {board,dialog,trigger,press,item,startSession,store}=setup();
  try {
    const importer=dialog.find(e=>e.tag==="details")!;
    const paste=importer.find(e=>e.tag==="textarea")!;
    const file=importer.find(e=>e.tag==="input")!;
    file.files=[{text:async()=>"Shed hinge\n\nShed latch"}];
    await file.onchange!();
    expect(paste.value).toBe("Shed hinge\n\nShed latch");
    await press("Add to Next");
    expect(importer.hidden).toBe(true);
    expect(paste.value).toBe("");
    await vi.waitFor(()=>expect(notes.size).toBe(2));
    expect(item("Next")).toBeDefined();
    expect(trigger.textContent).toBe("My requests");
    expect(startSession).not.toHaveBeenCalled();
    expect(JSON.stringify([...store.values()])).not.toContain("hinge");
    const article=dialog.find(e=>e.tag==="article" && e.children[0]?.textContent==="Shed latch")!;
    const project=article.find(e=>e.tag==="select")!;
    project.value="0"; project.onchange!();
    const start=article.find(e=>e.textContent==="Start")!;
    expect(start.disabled).toBe(false);
    await start.onclick!();
    await vi.waitFor(()=>expect(startSession).toHaveBeenCalledTimes(1));
    expect(startSession.mock.calls[0]![1].text).toBe("Shed latch");
    expect(item("Shed hinge")).toBeDefined();
    expect(item("Next")).toBeDefined();
  } finally {board(null);}
});

it("looks up a missing chat once by ID and allows Done even when the computer leaves",async()=>{
  const {board,findChat,view,item,press,write,startSession}=setup();
  try {
    await write("Fix the Shed door");
    await vi.waitFor(()=>expect(item("Open chat")).toBeDefined());
    view.state.sessions=[]; board(owner);
    await vi.waitFor(()=>expect(item("This chat isn't in the list any more.")).toBeDefined());
    expect(findChat).toHaveBeenCalledExactlyOnceWith(host,session,"codex");
    await press("Done");
    await press("Not done after all");
    view.silent=true; board(owner);
    await press("Done");
    expect(item("Not done after all")).toBeDefined();
    expect(startSession).toHaveBeenCalledTimes(1);
  } finally {board(null);}
});

it("polls every five minutes with the list closed and immediately on returning",async()=>{
  vi.useFakeTimers();
  const {board,dialog}=setup();
  try {
    await vi.advanceTimersByTimeAsync(1);
    dialog.close();
    await vi.advanceTimersByTimeAsync(1);
    reads.mockClear();
    await vi.advanceTimersByTimeAsync(299990);
    expect(reads).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(10);
    expect(reads).toHaveBeenCalledTimes(1);
    const resume=vi.mocked(document.addEventListener).mock.calls.find(([name])=>name==="visibilitychange")![1] as ()=>void;
    resume();
    await vi.advanceTimersByTimeAsync(1);
    expect(reads).toHaveBeenCalledTimes(2);
  } finally {board(null);}
});
