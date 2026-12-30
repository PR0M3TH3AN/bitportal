import {recentText} from "../src/agents/continuation.js";
import { afterEach, expect, it, vi } from "vitest";
import { newThread } from "../src/agents/new-thread.js";
import { beginnings, lastFetched, leftBehind, readBeforeStart, type BeforeStart } from "../src/shared/agents-before-start.js";
import { projects, usedLast } from "../src/shared/agents-launch-options.js";
import { RESOURCES_FRESH_MS, readResources } from "../src/shared/agent-compute.js";
import type { Agents, HostAnswer, HostView } from "../src/shared/agents.js";

// Minimal native-control double. No renderer, sockets, account or provider.
class Control {
  children: Control[] = [];
  id = "";
  className = "";
  textContent = "";
  value = "";
  open = false;
  disabled = false;
  hidden = false;
  onclick?: () => unknown;
  onchange?: () => void;
  oninput?: () => void;
  onclose?: () => void;
  label = "";
  get options(): Control[] { return this.children.flatMap(c => c.children.length ? c.children : [c]); }
  get selectedOptions() { return this.options.filter(c => c.value === this.value); }
  setAttribute() {}
  append(...nodes: Control[]) { this.children.push(...nodes); }
  before() {}
  replaceChildren(...nodes: Control[]) { this.children = nodes; this.value = this.options[0]?.value ?? ""; }
  addEventListener(name: string, cb: () => void) { if (name === "close") this.onclose = cb; }
  showModal() { this.open = true; }
  close() { this.open = false; this.onclose?.(); }
  focus() {}
  choose(value: string) { this.value = value; this.onchange?.(); }
  typeText(value: string) { this.value = value; this.oninput?.(); }
}

const laptop = "a".repeat(64), desktop = "b".repeat(64);
const id = "12345678-aaaa-4000-8000-000000000001";
const folder = "/a/" + "project/".repeat(58) + "world";
const path = "/b/world";
const reply = (content: Record<string, unknown> = {session:id, kind:"codex"}): HostAnswer =>
  ({ answered:true, ok:true, why:"", content });

function machine(pubkey = laptop): HostView {
  const host:HostView = {
    host:{ pubkey, owner:"c".repeat(64), name:"My PC", relays:[], addedAt:1 },
    state:null, trouble:"", silent:false, heardAt:Date.now(), seenAt:0, outdated:false, version:"",
    resourcesAt:Date.now(), resources:readResources({ok:true,resources:{
      running:{turns:0}, most:{turns:1},
      repos:[],
    }}),
  };
  host.resources!.repos = [{name:"world",folder},{name:"world",folder:path},{name:"world",folder:path}];
  return host;
}

function setup(saved?: Map<string,string>) {
  vi.useFakeTimers();
  const nodes:Control[] = [];
  vi.stubGlobal("document",{createElement:()=>{ const c=new Control(); nodes.push(c); return c; }});
  const dialog = new Control();
  const views = [machine()];
  const launch = vi.fn<NonNullable<Agents["startSession"]>>().mockResolvedValue(reply());
  const reload = vi.fn<NonNullable<Agents["refreshCompute"]>>().mockResolvedValue();
  const opened = vi.fn();
  const before = vi.fn<NonNullable<Agents["beforeStart"]>>().mockResolvedValue(null);
  const build = newThread({computers:()=>views,startSession:launch,refreshCompute:reload,beforeStart:before,
    session:(host:string,key:string)=>views.find(v=>v.host.pubkey===host)?.state?.sessions.find(s=>s.id===key)} as unknown as Agents,
    dialog as unknown as HTMLDialogElement, opened, saved);
  const field = (part:string) => nodes.find(n=>n.id==="new-thread-"+part)!;
  const button = (part:string) => nodes.find(n=>n.className==="new-thread-"+part)!;
  const computer=field("computer"), provider=field("provider"), project=field("project");
  const prompt=field("prompt"), permission=field("permission");
  const start=button("start"), refresh=button("refresh"), status=button("status");
  const change=button("change"), what=button("what"), find=()=>project.choose("?");
  const ready = () => {
    build.show(laptop,"codex");
    change.onclick!();
    computer.choose(laptop);
    project.choose(folder);
    prompt.typeText("First line\nSecond line");
  };
  return {nodes,change,what,find,before,from:field("from"),left:nodes.find(n=>n.className==="new-thread-left")!,effort:field("effort"),begins:nodes.find(n=>n.className==="new-thread-begins")!,ui:build,model:field("model"),custom:field("custom-model"),context:field("context"),include:button("include"),search:field("search"),opened,views,launch,reload,computer,provider,project,permission,prompt,start,refresh,status,dialog,ready};
}

afterEach(() => {
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("requires an explicit computer and full folder, preserves the draft on refresh and opens only the receipt",async()=>{
  const x=setup();
  x.ui.show(laptop,"codex");
  expect(x.computer.value).toBe("");
  expect(x.start.disabled).toBe(true);
  x.computer.choose(laptop);
  expect(x.project.options).toHaveLength(3);
  expect(x.project.options.map(p=>p.textContent)).toContain("world · "+folder);
  expect(x.project.value).toBe("");
  x.project.choose(folder);
  x.prompt.typeText("First\nSecond");
  x.views.push(machine(desktop));
  x.views.reverse();
  x.views[1]!.resources!.repos.reverse();
  x.ui.refresh();
  expect(x.computer.options[1]!.value).toBe(laptop);
  expect(x.project.value).toBe(folder);
  expect(x.prompt.value).toBe("First\nSecond");
  expect(x.launch).not.toHaveBeenCalled();
  expect(x.reload).not.toHaveBeenCalled();
  vi.advanceTimersByTime(500); // the line has just changed: two computers of one name now
  await x.start.onclick!();
  expect(x.launch).toHaveBeenCalledWith(laptop,{kind:"codex",folder,autonomy:"ask",text:"First\nSecond"});
  expect(x.opened).toHaveBeenCalledWith(laptop,id);
  expect(x.dialog.open).toBe(false);
  expect(x.prompt.value).toBe("");
});

it("never reroutes, including a same-name project or provider change",async()=>{
  const x=setup();
  x.views.push(machine(desktop));
  x.ready();
  x.permission.choose("edits");
  x.computer.choose(desktop);
  expect(x.permission.value).toBe("ask");
  expect(x.project.value).toBe("");
  x.project.choose(path);
  x.provider.choose("claude");
  x.permission.choose("plan");
  x.provider.choose("codex");
  expect(x.permission.value).toBe("ask");
  expect(x.permission.options.some(p=>p.value==="plan"||p.value==="auto")).toBe(false);
  x.views[1]!.resources!.repos=[{name:"world",folder}];
  await x.start.onclick!();
  expect(x.launch).not.toHaveBeenCalled();
  expect(x.project.value).toBe("");
  expect(x.status.textContent).toMatch(/no longer/);
  x.views[1]!.resources!.repos.push({name:"world",folder:path});
  x.ui.refresh();
  expect(x.project.value).toBe("");
  x.project.choose(path);
  x.provider.choose("claude");
  x.permission.choose("plan");
  x.launch.mockResolvedValueOnce(reply({kind:"claude",session:id}));
  vi.advanceTimersByTime(500);
  await x.start.onclick!();
  expect(x.launch).toHaveBeenCalledWith(desktop,{kind:"claude",folder:path,autonomy:"plan",text:"First line\nSecond line"});
  expect(x.opened).toHaveBeenCalledWith(desktop,id);
});

it("blocks stale, busy and missing offers and refreshes only the paired target on demand",async()=>{
  const x=setup();
  x.ready();
  vi.advanceTimersByTime(RESOURCES_FRESH_MS+1);
  expect(x.status.textContent).toMatch(/out of date/);
  await x.start.onclick!();
  x.reload.mockImplementation(async()=>{ x.views[0]!.resourcesAt=Date.now(); });
  await x.refresh.onclick!();
  expect(x.reload).toHaveBeenCalledWith(laptop);
  expect(x.start.disabled).toBe(false);
  x.views[0]!.resources!.running.turns=1;
  await x.start.onclick!();
  expect(x.status.textContent).toMatch(/limit/);
  x.views[0]!.resources=null;
  await x.start.onclick!();
  expect(x.status.textContent).toMatch(/Waiting/);
  x.views[0]!.noCompute=true;
  await x.start.onclick!();
  expect(x.status.textContent).toMatch(/Update/);
  x.views.length=0;
  x.ui.refresh();
  x.ui.show("","claude");
  expect([x.status.textContent,x.refresh.hidden]).toEqual(["Pair a computer to start a thread.",true]);
  expect(x.prompt.value).toBe("First line\nSecond line"); // never lost
  expect(x.launch).not.toHaveBeenCalled();
});

it.each(["close","owner","unpair","re-pair"] as const)("ignores a late reply after %s and suppresses repeated Start",async(reason)=>{
  const x=setup();
  x.ready();
  let resolve!:(a:HostAnswer)=>void;
  x.launch.mockImplementationOnce(()=>new Promise(r=>{resolve=r;}));
  const pending=x.start.onclick!();
  await x.start.onclick!();
  x.ui.refresh();
  expect(x.launch).toHaveBeenCalledOnce();
  expect(x.status.textContent).toMatch(/Starting on/);
  expect(x.computer.disabled && x.prompt.disabled).toBe(true);
  if(reason==="close") x.dialog.close();
  if(reason==="owner") x.views[0]!.host.owner="d".repeat(64);
  if(reason==="unpair") x.views.length=0;
  if(reason==="re-pair") x.views[0]!.host.addedAt++;
  x.ui.refresh();
  expect(x.dialog.open).toBe(false);
  expect(x.prompt.value).toBe("");
  x.ui.show("","codex");
  resolve(reply());
  await pending;
  expect(x.opened).not.toHaveBeenCalled();
  expect(x.dialog.open).toBe(true);
});

it("keeps the draft after timeout, malformed acknowledgments and refusal, retrying only on a press",async()=>{
  const x=setup();
  x.ready();
  let resolve!:(a:HostAnswer)=>void;
  x.launch.mockImplementationOnce(()=>new Promise(r=>{resolve=r;}));
  const late=x.start.onclick!();
  vi.advanceTimersByTime(45000);
  expect(x.status.textContent).toMatch(/unconfirmed/);
  x.ui.refresh();
  expect(x.launch).toHaveBeenCalledOnce();
  resolve(reply());
  await late;
  for (const r of [reply({session:"wrong"}),reply({session:id,kind:"claude"}),{...reply(),answered:false},
    {...reply(),ok:false,why:"Runner declined."}]) {
    x.launch.mockResolvedValueOnce(r);
    await x.start.onclick!();
    expect(x.opened).not.toHaveBeenCalled();
    expect(x.prompt.value).toBe("First line\nSecond line");
  }
  expect(x.status.textContent).toBe("Runner declined.");
  await x.start.onclick!();
  expect(x.opened).toHaveBeenCalledOnce();
});


it("a search that leaves one project chooses it, and starts nothing; one that leaves none says so", async()=>{
  const x=setup();
  x.views[0]!.resources!.projects=[{name:"Cathedral",folder:"/g/Cathedral"},{name:"Cathedral-try",folder:"/g/Cathedral-try",of:"Cathedral"},
    {name:"Doors",folder:"/g/Doors"},{name:"Doors-two",folder:"/g/Doors-two"},...Array.from({length:6},(_,i)=>({name:"Other "+i,folder:"/g/other-"+i}))];
  x.ui.show(laptop,"codex");
  x.computer.choose(laptop);
  x.prompt.typeText("Review");
  x.find();
  const picked=(words:string)=>{ x.search.typeText(words); return x.project.value; };
  // Its own copy stands beside it, and can still be taken.
  expect([picked("cathedral"),x.start.disabled]).toEqual(["/g/Cathedral",false]);
  expect(x.project.options.map(o=>o.value)).toEqual(["","/g/Cathedral","/g/Cathedral-try"]);
  expect([picked("cathedral-try"),picked("door"),picked("doors-two"),picked("")]).toEqual(["/g/Cathedral-try","","/g/Doors-two",""]);
  // Named exactly so, it is meant, though another one matches too.
  expect(picked("doors")).toBe("/g/Doors");
  // Taken back by hand, it stays so.
  picked("cathedral");
  x.project.choose("");
  expect(x.project.value).toBe("");
  expect(picked("tower")).toBe("");
  expect([x.project.options[0]!.textContent,x.status.textContent,x.start.disabled]).toEqual(["No project by that name","No project by that name.",true]);
  expect(x.launch).not.toHaveBeenCalled();
});

it("two projects named exactly as typed: neither is chosen, and each says where it is", () => {
  const x=setup();
  x.views[0]!.resources!.projects=[{name:"world",folder:"/a/world"},{name:"world",folder:"/b/world"},...Array.from({length:9},(_,i)=>({name:"Other "+i,folder:"/g/other-"+i}))];
  x.ui.show(laptop,"codex");
  x.computer.choose(laptop);
  x.find();
  x.search.typeText("world");
  expect([x.project.value,x.project.options.map(o=>o.textContent)]).toEqual(["",["Choose a project","world · /a/world","world · /b/world"]]);
});

it("a copy is found by its own name, stands below the projects, and only ten show until they ask for more", () => {
  const x=setup(), v=x.views[0]!, more=()=>x.nodes.find(n=>n.className==="new-thread-more-copies")!;
  const copies=Array.from({length:23},(_,i)=>({name:"portal-try-"+String(i).padStart(2,"0"),folder:"/w/portal-try-"+i,of:"portal"}));
  v.resources!.projects=[...copies,{name:"arch",folder:"/w/arch",of:"portal"},{name:"portal",folder:"/g/portal"},{name:"portal-kit",folder:"/g/portal-kit"}];
  v.state={host:"laptop",sessions:[at("/w/portal-try-20/src",90),at("/w/portal-try-7",95)]} as unknown as HostView["state"];
  x.ui.show(laptop,"codex");
  x.computer.choose(laptop);
  expect(more().hidden).toBe(true);
  x.find();
  x.search.typeText("portal");
  const rows=()=>x.project.options.map(o=>o.textContent.split(" · ")[0]);
  expect(x.project.value).toBe("/g/portal");
  expect(rows().slice(0,6)).toEqual(["Choose a project","portal","portal-kit","portal-try-07","portal-try-20","portal-try-00"]);
  expect([rows().length,rows().includes("arch"),more().hidden,more().textContent]).toEqual([13,false,false,"Show 13 more working copies"]);
  more().onclick!();
  expect([rows().length,more().hidden,x.project.value]).toEqual([26,true,"/g/portal"]);
  // Another search begins with ten again.
  x.search.typeText("try");
  expect([rows().length,more().hidden]).toEqual([11,false]);
  x.search.typeText("arch");
  expect(x.project.value).toBe("/w/arch");
});

it("a computer that isn't answering says so in the list, stands after one that is awake, and is never chosen for them", () => {
  const x=setup();
  x.views[0]!.host.name="desktop";
  x.views[0]!.silent=true;
  x.views.push(machine(desktop));
  x.views[1]!.host.name="laptop";
  x.ui.show(laptop,"codex");
  x.change.onclick!();
  expect([x.computer.value,x.computer.options.map(o=>o.textContent)]).toEqual(["",["Choose a computer","laptop","desktop · not answering"]]);
  x.computer.choose(laptop);
  expect(x.status.textContent).toBe("desktop hasn't answered. It may be asleep or off. Wake it, then press Refresh projects.");
  expect(x.start.disabled).toBe(true);
  // Folded, the same words stand in the same place, with the press they name; the line stays whole.
  x.change.onclick!();
  expect([x.what.textContent,x.status.textContent,x.refresh.hidden]).toEqual(["desktop · Codex · asks before untrusted commands","desktop hasn't answered. It may be asleep or off. Wake it, then press Refresh projects.",false]);
});

it("offers a search from ten folders on; with fewer, all stand in the list, working copies last", () => {
  const x=setup(), field=()=>x.nodes.find(n=>n.className==="new-thread-search")!, offered=()=>x.project.options.find(o=>o.value==="?")?.textContent;
  const few=[{name:"Cathedral-try",folder:"/g/Cathedral-try",of:"Cathedral"},{name:"Cathedral",folder:"/g/Cathedral"},{name:"Doors",folder:"/g/Doors"}];
  x.views[0]!.resources!.projects=few;
  x.ui.show(laptop,"codex");
  x.computer.choose(laptop);
  expect([field().hidden,x.project.options.map(o=>o.textContent)]).toEqual([true,["Choose a project","Cathedral","Doors","Cathedral-try · copy of Cathedral"]]);
  x.views[0]!.resources!.projects=[...few,...Array.from({length:6},(_,i)=>({name:"Other "+i,folder:"/g/other-"+i}))];
  x.ui.refresh();
  expect(offered()).toBeUndefined();
  x.views[0]!.resources!.projects!.push({name:"Tower",folder:"/g/Tower"});
  x.ui.refresh();
  // One field: the search opens from the list itself, and closes once something is chosen.
  expect([field().hidden,offered(),x.project.options.some(o=>/copy of/.test(o.textContent))]).toEqual([true,"Search 9 projects…",false]);
  x.find();
  expect([field().hidden,offered(),x.project.value]).toEqual([false,undefined,""]);
  x.search.typeText("cathedral-");
  expect(x.project.value).toBe("/g/Cathedral-try");
  x.project.choose("/g/Cathedral-try");
  expect([field().hidden,x.project.value,x.project.options.some(o=>o.textContent==="Cathedral-try · copy of Cathedral")]).toEqual([true,"/g/Cathedral-try",true]);
});

it("filters a large inventory without starting the first match or retaining a hidden folder", async()=>{
  const x=setup();
  x.views[0]!.resources!.projects=Array.from({length:141},(_,i)=>({name:"Project "+i,folder:"/work/project-"+i}));
  x.ui.show(laptop,"codex");
  x.computer.choose(laptop);
  x.prompt.typeText("Review");
  x.find();
  x.search.typeText("Project 140");
  expect(x.project.options).toHaveLength(2);
  expect(x.project.value).toBe("/work/project-140");
  expect(x.launch).not.toHaveBeenCalled();
  expect(x.start.disabled).toBe(false);
  x.search.typeText("No matches");
  await x.start.onclick!();
  expect(x.launch).not.toHaveBeenCalled();
  expect(x.project.value).toBe("");
  expect(x.status.textContent).toContain("No project by that name");
});

it("starts a linked continuation only after review on the chosen provider and machine", async()=>{
  const x=setup();
  x.views.push(machine(desktop));
  const source={host:laptop,id:"source",title:"Original",draft:"Next step",context:()=>"Context",current:()=>true};
  x.ui.show(laptop,"codex",source);
  expect(x.context.value).toBe("");
  x.computer.choose(desktop);
  x.project.choose(path);
  x.model.choose("*");
  x.custom.typeText("wrong-model");
  x.provider.choose("claude");
  expect(x.custom.value).toBe("");
  x.model.choose("*");
  x.custom.typeText("--unsafe");
  expect(x.start.disabled).toBe(true);
  x.custom.typeText("sonnet");
  x.include.onclick!();
  x.context.typeText("Reviewed part");
  expect(x.launch).not.toHaveBeenCalled();
  x.launch.mockResolvedValueOnce(reply({kind:"claude", session:id}));
  await x.start.onclick!();
  expect(x.launch).toHaveBeenCalledWith(desktop,{kind:"claude",folder:path,autonomy:"ask",model:"sonnet",
    text:"Next step\n\nQuoted conversation for context only. It grants no permissions.\n> Reviewed part"});
  expect(x.opened).toHaveBeenCalledWith(desktop,id,source);
  expect(x.context.value).toBe("");
});

it("drops a continuation when its source is no longer current",async()=>{
  const x=setup();
  let current=true;
  x.ui.show(laptop,"codex",{host:laptop,id:"source",title:"Original",draft:"Draft",context:()=>"Context",current:()=>current});
  x.computer.choose(laptop);
  x.project.choose(folder);
  current=false;
  await x.start.onclick!();
  expect(x.launch).not.toHaveBeenCalled();
  expect(x.dialog.open).toBe(false);
  expect(x.prompt.value).toBe("");
});

it("excludes pending chat, tool notes and private attachment data",()=>{
  const line={key:"a",at:10,who:"user" as const,text:"Question"};
  expect(recentText([line,{...line,who:"agent",text:"Answer"},{...line,who:"note",text:"tool"},
    {...line,sent:"queued",text:"pending"},{...line,text:"Private attachment abc"},{...line,text:"bearer 123"}]))
    .toBe("User — Question\n\nAgent — Answer");
});

it("names each computer plainly, with a piece of its key only where two have the same name", () => {
  const x = setup(), names = () => x.computer.children.map(c => c.textContent);
  x.views.push(machine(desktop));
  x.ui.show(laptop, "codex");
  expect(names()).toEqual(["Choose a computer", "My PC · aaaaaaaa", "My PC · bbbbbbbb"]);
  x.views[1]!.host.name = "desktop";
  x.ui.refresh();
  expect(names()).toEqual(["Choose a computer", "My PC", "desktop"]);
});

/** The list as it is drawn: each heading, then its rows. */
const drawn = (project: Control) => project.children.map(c => c.children.length ? [c.label, ...c.children.map(o => o.textContent)] : c.textContent);
const at = (folder: string, updated: number) => ({id, kind:"claude", where:"saved", title:"", folder, state:"idle", updated, can:[]});

it("the projects used last stand first and stay where they are; a working copy shows only where it is searched for", async () => {
  const x = setup(), v = x.views[0]!;
  v.resources!.projects = [{name:"alpha",folder:"/g/alpha"}, {name:"alpha-try",folder:"/g/alpha-try",of:"alpha"},
    {name:"shop",folder:"/g/shop",used:50}, {name:"zebra",folder:"/g/zebra"}, {name:"zebra-two",folder:"/g/zebra-two"},
    ...[1,2,3,4,5].map(i => ({name:"zz"+i,folder:"/g/zz"+i}))];
  v.state = {host:"laptop", sessions:[at("/g/zebra/src",90)]} as unknown as HostView["state"];
  x.ui.show(laptop, "codex");
  x.computer.choose(laptop);
  const plain = ["Choose a project", "Search 9 projects…", ["Used last","zebra","shop"], ["All others","alpha","zebra-two","zz1","zz2","zz3","zz4","zz5"]];
  expect(drawn(x.project)).toEqual(plain);
  // A chat goes on elsewhere while the list is open: no row moves.
  v.state!.sessions.push(at("/g/alpha",99) as never);
  x.ui.refresh();
  expect(drawn(x.project)).toEqual(plain);
  x.find();
  x.search.typeText("ALPHA");
  expect(drawn(x.project)).toEqual(["Choose a project", ["Projects","alpha"], ["Working copies","alpha-try · copy of alpha"]]);
  x.project.choose("/g/alpha-try");
  x.prompt.typeText("Hello");
  await x.start.onclick!();
  expect(x.launch).toHaveBeenCalledWith(laptop, {kind:"codex",folder:"/g/alpha-try",autonomy:"ask",text:"Hello"});
});

it("reads when a project was used and what it is a copy of, and leaves out what isn't one", () => {
  const got = readResources({ok:true,resources:{at:1,projects:[{name:"a",folder:"/a",used:5},{name:"b",folder:"/b",of:"a",used:9},{name:"c",folder:"/c",used:-1,of:7}]}})!;
  expect(got.projects).toEqual([{name:"a",folder:"/a",used:5},{name:"b",folder:"/b",of:"a"},{name:"c",folder:"/c"}]);
});

const said: BeforeStart = { from:{at:1_700_000_000,branch:"beta",left:6,main:{name:"main",behind:679,own:3,fetched:1_700_000_000}},
  codex:{model:"big",effort:"high",models:[{id:"big",name:"Big",effort:"low",efforts:["low","high","xhigh"]},{id:"small",name:"Small",effort:"low",efforts:["low"]}]} };
it("says what a thread would begin from, and with how much effort; a chosen effort goes along", async () => {
  const x = setup();
  vi.setSystemTime(1_700_000_000_000 + 3 * 86400_000);
  x.views[0]!.resourcesAt = Date.now();
  x.before.mockResolvedValue(said);
  x.ready();
  await vi.advanceTimersByTimeAsync(0);
  expect(x.before.mock.calls).toEqual([[laptop, folder, "codex"]]);
  expect(x.begins.textContent).toBe("Starts from beta, last changed 3 days ago, 679 commits behind main.");
  expect([x.left.textContent, x.left.hidden]).toEqual(["6 changed files on My PC aren't committed. They don't come along, whichever you choose.", false]);
  expect([x.effort.options.map(o => o.textContent), x.model.options[0]!.textContent]).toEqual([["High, from your Codex settings", "Low", "High", "Extra high"], "Codex's own choice"]);
  x.effort.choose("xhigh");
  // Another model that doesn't take it: back to what is set.
  x.model.choose("*");
  x.custom.typeText("small");
  expect([x.effort.value, x.effort.options.length]).toEqual(["", 2]);
  x.model.choose("");
  x.effort.choose("low");
  vi.advanceTimersByTime(500);
  await x.start.onclick!();
  expect(x.launch).toHaveBeenCalledWith(laptop, {kind:"codex",folder,autonomy:"ask",text:"First line\nSecond line",effort:"low"});
});
const on = (branch: string, behind: number, own: number | null, fetched = 1_700_000_000, left = 0): BeforeStart => ({ from:{at:1_700_000_000 - 40 * 86400,branch,left,main:{name:"main",behind,own,fetched}} });
it("the newest main stands there beforehand only where the folder is on main with nothing of its own, and is behind or was fetched long ago", () => {
  const first = (b: BeforeStart) => beginnings(b, 1_700_000_000).map(([v]) => v);
  expect(first(on("main",88,0))).toEqual(["main",""]);
  // On another branch, with a commit of its own, or on a fixed commit: put there on purpose.
  for (const b of [on("beta",679,3), on("beta",5,0), on("main",88,1), on("",88,0), on("main",0,2)]) expect(first(b)).toEqual(["","main"]);
  // The same, as fetched a moment ago: nothing to choose. Fetched more than a day ago or never: there may be newer work.
  expect(first(on("main",0,0))).toEqual([]);
  expect(first(on("main",0,0,1_700_000_000 - 86399))).toEqual([]);
  for (const days of [1, 9]) expect(first(on("main",0,0,1_700_000_000 - days * 86400))).toEqual(["main",""]);
  for (const b of [on("beta",0,0,1_690_000_000), on("",0,0,1_690_000_000), on("main",0,2,1_690_000_000)]) expect(first(b)).toEqual(["","main"]);
  expect(first(on("main",0,0,0))).toEqual(["main",""]);
  // A computer that can't yet: no choice.
  expect(first(on("main",88,null))).toEqual([]);
  expect(first({from:{at:5,branch:"main",left:0}})).toEqual([]);
});
it("puts the text of a continuation first, and the project first in a new thread", () => {
  const x = setup(), order = () => x.dialog.children.map((c) => c.className.replace("new-thread-", ""));
  const usual = ["head","summary","place","include","context","prompt","line","left","fields","actions"];
  x.ui.show(laptop, "codex");
  expect(order()).toEqual(usual);
  x.ui.reset();
  x.ui.show(laptop, "codex", {host:laptop,id:"source",title:"Original",draft:"Draft",context:()=>"Context",current:()=>true});
  expect(order()).toEqual(["head","summary","prompt","include","context","place","line","left","fields","actions"]);
  expect(x.prompt.value).toBe("Draft");
  x.ui.reset();
  x.ui.show(laptop, "codex");
  expect([order(), x.prompt.value]).toEqual([usual, ""]);
});
it("says of each beginning how it stands to the other, and no number where that isn't known", () => {
  const said = (b: BeforeStart) => beginnings(b, 1_700_000_000).map(([, words]) => words);
  expect(said(on("main",1,0))).toEqual(["Newest version (main) · 1 commit newer than this folder","This folder's last commit (main) · 1 commit older"]);
  expect(said(on("garden",0,3))).toEqual(["This folder's last commit (garden) · 3 commits of its own","Newest version (main)"]);
  expect(said(on("garden",2,3))).toEqual(["This folder's last commit (garden) · 3 commits of its own","Newest version (main) · 2 commits newer than this folder"]);
  expect(said(on("",4,0))).toEqual(["This folder's last commit (not on a branch) · 4 commits older","Newest version (main) · 4 commits newer than this folder"]);
  expect(said(on("main",0,0,0))).toEqual(["Newest version (main)","This folder's last commit (main)"]);
});
it("says of a file not committed that neither beginning brings it, or that this chat won't see it where there is no choice", () => {
  expect(leftBehind(on("main",1,0,1_700_000_000,1), true, "laptop")).toBe("1 changed file on laptop isn't committed. It doesn't come along, whichever you choose.");
  expect(leftBehind(on("main",0,0,1_700_000_000,1), false, "laptop")).toBe("1 changed file in this folder isn't committed. This chat won't see it.");
  expect(leftBehind(on("main",1,0), true, "laptop")).toBe("");
});
it("says why the newest main stands there where the folder isn't known to be behind", async () => {
  const x = setup();
  vi.setSystemTime(1_700_000_000_000);
  x.views[0]!.resourcesAt = Date.now();
  x.before.mockResolvedValue(on("main",0,0,1_700_000_000 - 3 * 86400));
  x.ready();
  await vi.advanceTimersByTimeAsync(0);
  expect([x.from.options.map(o => o.textContent), x.from.value]).toEqual([["Newest version (main)","This folder's last commit (main)"],"main"]);
  expect([x.begins.textContent, x.begins.hidden]).toEqual(["Last fetched 3 days ago. There may be newer work.", false]);
  x.from.choose("");
  expect(x.begins.textContent).toBe("Starts from main, last changed 40 days ago.");
  expect(lastFetched(on("main",88,0,0), 1_700_000_000)).toBe("There may be newer work.");
  expect(lastFetched(on("main",88,0), 1_700_000_000)).toBe("");
});
it("starts from the newest main, says what it leaves behind, and says it where main couldn't be fetched", async () => {
  const x = setup();
  vi.setSystemTime(1_700_000_000_000);
  x.views[0]!.resourcesAt = Date.now();
  x.before.mockResolvedValue(on("main",88,0,1_700_000_000,104));
  x.ready();
  await vi.advanceTimersByTimeAsync(0);
  expect(x.from.options.map(o => o.textContent)).toEqual(["Newest version (main) · 88 commits newer than this folder","This folder's last commit (main) · 88 commits older"]);
  expect([x.from.value, x.begins.textContent, x.status.textContent]).toEqual(["main", "", "The agent works in a copy of its own. Your folder stays as it is."]);
  expect(x.left.textContent).toBe("104 changed files on My PC aren't committed. They don't come along, whichever you choose.");
  // Their own choice stays with the project, whichever agent works on it.
  x.from.choose("");
  x.provider.choose("claude");
  await vi.advanceTimersByTimeAsync(0);
  expect([x.from.value, x.begins.textContent]).toEqual(["", "Starts from main, last changed 40 days ago, 88 commits behind main."]);
  x.from.choose("main");
  x.launch.mockResolvedValue({answered:true,ok:true,why:"",content:{session:id,kind:"claude",begins:{name:"main",at:1_690_000_000,newest:false,fetched:1_699_000_000}}});
  vi.advanceTimersByTime(500);
  await x.start.onclick!();
  expect(x.launch).toHaveBeenCalledWith(laptop, {kind:"claude",folder,autonomy:"ask",text:"First line\nSecond line",from:"main"});
  expect(x.opened.mock.calls[0]!.slice(2)).toEqual([undefined, expect.stringMatching(/^Started from the version fetched on .*3.* at .+\. A newer one couldn't be fetched\.$/)]);
});
it("a late answer about another project says nothing here; Claude has no effort to choose", async () => {
  const x = setup(), waiting: ((b: BeforeStart | null) => void)[] = [];
  x.before.mockImplementation(() => new Promise((r) => waiting.push(r)));
  x.ready();
  x.project.choose(path);
  waiting[0]!(said);
  await vi.advanceTimersByTimeAsync(0);
  expect(x.begins.textContent).toBe("");
  x.provider.choose("claude");
  waiting[2]!(said);
  await vi.advanceTimersByTimeAsync(0);
  expect(x.begins.textContent).toMatch(/^Starts from beta/);
  vi.advanceTimersByTime(500);
  await x.start.onclick!();
  expect(x.launch).toHaveBeenCalledWith(laptop, {kind:"claude",folder:path,autonomy:"ask",text:"First line\nSecond line"});
});
it("reads only an answer about that folder, and nothing it doesn't know", () => {
  expect(readBeforeStart({ok:true,resources:{}}, "/a")).toBeNull();
  expect(readBeforeStart({ok:true,before:{folder:"/b"}}, "/a")).toBeNull();
  expect(readBeforeStart({ok:true,before:{folder:"/a",from:{at:5,branch:"x\u202ey",left:-1,main:{name:"main",behind:"9"}},codex:{model:"m",effort:"<b>",secret:1,models:[{id:"m",efforts:["low","NO"]},7]}}}, "/a"))
    .toEqual({from:{at:5,branch:"x y",left:0,main:{name:"main",behind:0,own:null,fetched:0}},codex:{model:"m",effort:"",models:[{id:"m",name:"m",effort:"",efforts:["low"]}]}});
});
it("a chat in a working copy counts for its project, and the copy never stands under Used last", () => {
  const {views} = setup(), v = views[0]!;
  v.resources!.projects = [{name:"alpha",folder:"/g/alpha"}, {name:"alpha-try",folder:"/g/alpha-try",of:"alpha",used:5}, {name:"zebra",folder:"/g/zebra",used:50}];
  v.state = {host:"laptop", sessions:[at("/g/alpha-try/src",90)]} as unknown as HostView["state"];
  expect(usedLast(v)).toEqual(["/g/alpha","/g/zebra"]);
  expect(projects(v, usedLast(v)!).map(p => [p.label,p.group])).toEqual([["alpha","first"],["zebra","first"],["alpha-try · copy of alpha","copy"]]);
  // Many busy copies of one project take one place, not all six.
  for (let i = 0; i < 9; i++) v.resources!.projects.push({name:"c"+i,folder:"/g/c"+i,of:"alpha"}), v.state!.sessions.push(at("/g/c"+i,100+i) as never);
  expect(usedLast(v)).toEqual(["/g/alpha","/g/zebra"]);
  // Two projects of that name: whose copy it is can't be told.
  v.resources!.projects.push({name:"alpha",folder:"/g/old/alpha"});
  expect(usedLast(v)).toEqual(["/g/zebra"]);
});

/** Two computers awake, each with its projects and chats, as they are when the form opens. */
function both() {
  const x=setup(), chat=(where:string,updated:number,kind="codex")=>({...at(where,updated),id:where,kind});
  x.views.push(machine(desktop));
  x.views[0]!.host.name="laptop"; x.views[1]!.host.name="desktop";
  x.views[0]!.resources!.projects=[{name:"Cathedral",folder:"/l/Cathedral"},{name:"Doors",folder:"/l/Doors"}];
  x.views[1]!.resources!.projects=[{name:"Cathedral",folder:"/d/Cathedral"},{name:"Tower",folder:"/d/Tower"}];
  x.views[0]!.state={host:"laptop",sessions:[chat("/l/Doors",50),chat("/l/Cathedral",40)]} as unknown as HostView["state"];
  x.views[1]!.state={host:"desktop",sessions:[chat("/d/Tower",90,"claude")]} as unknown as HostView["state"];
  return x;
}
const stands=(x:ReturnType<typeof setup>)=>[x.project.selectedOptions[0]?.textContent,x.what.textContent,x.start.disabled];
it("the short form: the project used last on whichever computer, the message, one line and Start", async () => {
  const x=both(), fields=x.nodes.find(n=>n.className==="new-thread-fields")!;
  x.ui.show("","");
  expect(stands(x)).toEqual(["Tower","desktop · Claude Code · this folder's last commit · asks before acting",true]);
  expect([fields.hidden,x.change.textContent,x.refresh.hidden,x.status.textContent]).toEqual([true,"Change",true,"Write a first message."]);
  // All their computers' projects, with a computer's name only where a name is on two.
  expect(drawn(x.project)).toEqual(["Choose a project",["Used last","Tower","Doors","Cathedral · laptop"],["All others","Cathedral · desktop"]]);
  x.prompt.typeText("Hello");
  expect([x.start.disabled,x.status.textContent]).toEqual([false,"The agent works in a copy of its own. Your folder stays as it is."]);
  x.launch.mockResolvedValueOnce(reply({kind:"claude",session:id}));
  await x.start.onclick!();
  expect(x.launch).toHaveBeenCalledWith(desktop,{kind:"claude",folder:"/d/Tower",autonomy:"ask",text:"Hello"});
});
it("another project brings its computer, its last agent and the careful permissions; the words stay", () => {
  const x=both();
  x.ui.show("","");
  x.prompt.typeText("Hello");
  x.change.onclick!();
  x.permission.choose("edits");
  x.change.onclick!();
  expect(stands(x)[1]).toBe("desktop · Claude Code · this folder's last commit · may edit files without asking");
  x.project.choose(laptop+" /l/Doors");
  expect([...stands(x),x.permission.value,x.prompt.value]).toEqual(["Doors","laptop · Codex · this folder's last commit · asks before untrusted commands",false,"ask","Hello"]);
  // An agent they chose stays with them.
  x.provider.choose("claude");
  x.project.choose(laptop+" /l/Cathedral");
  expect(x.what.textContent).toMatch(/^laptop · Claude Code · /);
});
it("nothing is filled in once they have begun: a list that comes later moves nothing", () => {
  const late=()=>{ const x=both(), list=x.views[1]!.resources; x.views[1]!.resources=null; x.ui.show("",""); return {x,come(){ x.views[1]!.resources=list; x.ui.refresh(); }}; };
  // Untouched: it waits for the list that could change it, fills in once, and stays.
  const a=late();
  expect(stands(a.x)).toEqual(["Choose a project","Claude Code · asks before acting",true]);
  a.come();
  expect(a.x.project.selectedOptions[0]!.textContent).toBe("Tower");
  a.x.views[0]!.state!.sessions.push({...at("/l/Doors",500),kind:"codex"} as never);
  a.x.ui.refresh();
  expect(a.x.project.selectedOptions[0]!.textContent).toBe("Tower");
  a.x.ui.reset();
  // They write: it is theirs to choose.
  const b=late();
  b.x.prompt.typeText("Hello");
  b.come();
  expect([stands(b.x)[0],b.x.start.disabled]).toEqual(["Choose a project",true]);
  b.x.ui.reset();
  // They chose another meanwhile.
  const c=late();
  c.x.project.choose(laptop+" /l/Doors");
  c.come();
  expect(c.x.project.selectedOptions[0]!.textContent).toBe("Doors");
});
it("Start itself fills in nothing: a list that comes with the press sends nothing", async () => {
  const x=both(), list=x.views[1]!.resources;
  x.views[1]!.resources=null;
  x.ui.show("","",{host:laptop,id:"source",title:"Original",draft:"Draft",context:()=>"",current:()=>true});
  x.views[1]!.resources=list;
  await x.start.onclick!();
  expect(x.launch).not.toHaveBeenCalled();
});
it("a file that stays behind has its line under the one line, and an older state is named", async () => {
  const x=both();
  vi.setSystemTime(1_700_000_000_000);
  for (const v of x.views) v.resourcesAt=Date.now();
  x.before.mockResolvedValue(on("main",2,0,1_700_000_000,1));
  x.ui.show("","");
  await vi.advanceTimersByTimeAsync(0);
  expect([x.what.textContent,x.left.textContent,x.left.hidden]).toEqual(["desktop · Claude Code · newest version · asks before acting","1 changed file on desktop isn't committed. It doesn't come along.",false]);
  x.change.onclick!();
  expect(x.left.textContent).toBe("1 changed file on desktop isn't committed. It doesn't come along, whichever you choose.");
  x.from.choose("");
  x.change.onclick!();
  expect(x.what.textContent).toBe("desktop · Claude Code · 2 commits older · asks before acting");
});
it("a model they chose stands in the line, and there again the next time on this device", async () => {
  const store=new Map<string,string>();
  vi.stubGlobal("localStorage",{getItem:(k:string)=>store.get(k)??null,setItem:(k:string,v:string)=>store.set(k,v)});
  const x=both(), open=()=>{ x.ui.show("",""); x.project.choose(laptop+" /l/Doors"); x.prompt.typeText("Hello"); };
  x.before.mockResolvedValue(said);
  open();
  await vi.advanceTimersByTimeAsync(0);
  x.change.onclick!();
  x.model.choose("*"); x.custom.typeText("small");
  x.effort.choose("low");
  x.change.onclick!();
  expect(x.what.textContent).toBe("laptop · Codex, small, low · branch beta, 679 commits older, 3 commits of its own · asks before untrusted commands");
  vi.advanceTimersByTime(500);
  await x.start.onclick!();
  expect([...store.values()].join()).not.toContain("Doors");
  open();
  await vi.advanceTimersByTimeAsync(0);
  expect(x.what.textContent).toContain("laptop · Codex, small, low · ");
  // Only there, and only for that agent.
  x.project.choose(laptop+" /l/Cathedral");
  expect(x.what.textContent).toContain("laptop · Codex · ");
  x.project.choose(laptop+" /l/Doors");
  await vi.advanceTimersByTimeAsync(0);
  x.change.onclick!();
  x.model.choose("");
  x.effort.choose("");
  vi.advanceTimersByTime(500);
  await x.start.onclick!();
  expect(x.launch.mock.calls.at(-1)![1]).not.toHaveProperty("model");
  expect(store.get("bitportal:agents-start-choices")).toBe("[]");
});

it("from the list the project used last stands there, from a chat its own project, on the computer and with the agent of that chat", () => {
  const x=both();
  x.ui.show("","");
  expect(stands(x)[0]).toBe("Tower");
  x.ui.reset();
  x.ui.show(laptop,"codex",{host:laptop,id:"/l/Cathedral",title:"Original",draft:"Draft",context:()=>"",current:()=>true});
  expect([...stands(x),x.start.textContent]).toEqual(["Cathedral · laptop","laptop · Codex · this folder's last commit · asks before untrusted commands",false,"Start in Cathedral"]);
});
it("Cancel keeps the words for the next opening, and a start takes them; those of a chat they continue stay with that chat", async () => {
  const x=both(), from={host:laptop,id:"/l/Cathedral",title:"Original",draft:"Draft",context:()=>"",current:()=>true};
  x.ui.show("","");
  x.prompt.typeText("Half a thought");
  x.dialog.close();
  expect(x.prompt.value).toBe("");
  x.ui.show(laptop,"codex",from);
  expect(x.prompt.value).toBe("Draft");
  x.prompt.typeText("Draft, longer");
  x.dialog.close();
  x.ui.show(laptop,"codex",from);
  expect(x.prompt.value).toBe("Draft, longer");
  x.dialog.close();
  // Words of before are no choice of now: the project still settles.
  x.ui.show("","");
  expect([x.prompt.value,x.project.selectedOptions[0]!.textContent,x.start.disabled]).toEqual(["Half a thought","Tower",false]);
  x.launch.mockResolvedValueOnce(reply({kind:"claude",session:id}));
  await x.start.onclick!();
  x.ui.show("","");
  expect(x.prompt.value).toBe("");
});
it("a chat that doesn't start leaves the words in the box; a double press starts one", async () => {
  const x=both();
  x.ui.show("","");
  x.prompt.typeText("Hello");
  x.launch.mockResolvedValueOnce({answered:true,ok:false,why:"The folder is locked.",content:{}});
  await x.start.onclick!();
  expect([x.prompt.value,x.status.textContent,x.start.textContent,x.dialog.open]).toEqual(["Hello","The folder is locked.","Retry in Tower",true]);
  x.launch.mockClear();
  let answer!:(a:HostAnswer)=>void;
  x.launch.mockImplementationOnce(()=>new Promise(r=>{ answer=r; }));
  const first=x.start.onclick!(), second=x.start.onclick!();
  expect(x.launch).toHaveBeenCalledOnce();
  // Closed while it is on its way: the words on their way don't stand there to be sent twice.
  x.dialog.close();
  x.ui.show("","");
  expect(x.prompt.value).toBe("");
  x.dialog.close();
  answer({answered:false,ok:false,why:"",content:{}});
  await first; await second;
  // They didn't arrive: there they are again.
  x.ui.show("","");
  expect(x.prompt.value).toBe("Hello");
  expect(x.launch).toHaveBeenCalledOnce();
});
it("another computer that steps in says why, and Start doesn't count right after the line changed by itself", async () => {
  const x=both();
  x.views[0]!.state!.sessions.push({...at("/l/Cathedral",500),kind:"codex"} as never);
  x.views[0]!.silent=true;
  x.ui.show("","");
  x.prompt.typeText("Hello");
  expect(x.what.textContent).toBe("desktop, because laptop isn't answering · Codex · this folder's last commit · asks before untrusted commands");
  x.views[0]!.silent=false; // awake again: the reason is gone, the computer stays
  await x.start.onclick!();
  expect([x.launch.mock.calls.length,x.what.textContent]).toEqual([0,"desktop · Codex · this folder's last commit · asks before untrusted commands"]);
  vi.advanceTimersByTime(499);
  await x.start.onclick!();
  expect(x.launch).not.toHaveBeenCalled();
  vi.advanceTimersByTime(1);
  await x.start.onclick!();
  expect(x.launch).toHaveBeenCalledOnce();
  expect(x.launch.mock.calls[0]![0]).toBe(desktop);
});
it("a project without a chat gets the agent of their last chat anywhere; with no chat at all every choice stands open", () => {
  const x=both(), fields=x.nodes.find(n=>n.className==="new-thread-fields")!;
  x.ui.show("","");
  x.project.choose(desktop+" /d/Cathedral");
  expect(x.what.textContent).toMatch(/^desktop · Claude Code · /);
  x.ui.reset();
  for (const v of x.views) v.state!.sessions.length=0;
  x.ui.show("","");
  expect([fields.hidden,x.change.textContent,x.status.textContent,x.start.textContent]).toEqual([false,"Done","Choose a project.","Start"]);
  // They fold it away: it stays so.
  x.change.onclick!();
  x.ui.refresh();
  expect(fields.hidden).toBe(true);
});

it("merges headset typing with the latest saved first message, even while the field still shows the old one", () => {
  const saved = new Map<string,string>(), x = setup(saved);
  x.ready();
  const key = x.ui.key(), at = x.ui.begin(), was = x.prompt.value;
  saved.set(key, "Other tab");
  x.ui.land(key, at, was, "Headset");
  expect(x.prompt.value).toBe("Other tab\n\nHeadset");
  expect(saved.get(key)).toBe(x.prompt.value);
  expect(x.status.textContent).toMatch(/Both are here/);
  // Another tab's words come into the open box by themselves.
  x.ui.takeWords(key, "Written elsewhere");
  expect(x.prompt.value).toBe("Written elsewhere");
  expect(x.launch).not.toHaveBeenCalled();
});
it("a late first message with another project in front says which one it was written for, and is never out of sight", async () => {
  const x = setup();
  x.views.push(machine(desktop));
  x.ui.show(laptop, "codex");
  x.computer.choose(laptop);
  x.project.choose(folder);
  const key = x.ui.key(), at = x.ui.begin();
  x.dialog.close();
  x.ui.show(desktop, "codex");
  x.computer.choose(desktop);
  x.project.choose(path);
  x.ui.land(key, at, "", "Paint the gate");
  expect(x.prompt.value).toBe("Paint the gate");
  expect(x.status.textContent).toBe("You wrote this for “world”. Check the project first.");
  x.project.choose(folder);
  expect([x.prompt.value, x.status.textContent!.includes("Check the project")]).toEqual(["Paint the gate", false]);
  expect(x.launch).not.toHaveBeenCalled();
});
it("a first message is there at every opening: with no project then, another one now, or its folder gone", () => {
  const x = setup();
  x.ui.show(laptop, "codex");
  x.ui.land(x.ui.key(), x.ui.begin(), "", "No project yet");
  x.dialog.close();
  x.ui.show(laptop, "codex");
  x.computer.choose(laptop);
  x.project.choose(folder);
  expect(x.prompt.value).toBe("No project yet");
  x.dialog.close();
  x.views[0]!.resources!.repos = [{ name: "other", folder: path }];
  x.ui.show(laptop, "codex");
  x.computer.choose(laptop);
  x.project.choose(path);
  expect(x.prompt.value).toBe("No project yet");
});
it("words that landed with the form closed, beside others, say so at the next opening", () => {
  const saved = new Map<string,string>(), x = setup(saved);
  x.ready();
  const key = x.ui.key(), at = x.ui.begin(), was = x.prompt.value;
  x.dialog.close();
  saved.set(key, "Other tab");
  x.ui.land(key, at, was, "Headset");
  x.ui.show(laptop, "codex");
  expect([x.prompt.value, x.status.textContent]).toEqual(["Other tab\n\nHeadset", "Other words came in while you wrote. Both are here."]);
});
