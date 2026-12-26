import { expect, it, vi } from "vitest";
import { xrLaunch } from "../src/shared/agents-xr-launch.js";
import { readResources, RESOURCES_FRESH_MS } from "../src/shared/agent-compute.js";
import type { Agents, HostView } from "../src/shared/agents.js";

const owner = "c".repeat(64), laptop = "a".repeat(64), desktop = "b".repeat(64);
const id = "12345678-aaaa-4000-8000-000000000001";
const source = {host:laptop, session:"12345678-aaaa-4000-8000-000000000002"};
function fixture() {
  let now = Date.now();
  const views: HostView[] = [laptop,desktop].map(pubkey => ({
    host:{pubkey,owner,name:"PC",relays:[],addedAt:1},
    state:null, silent:false, outdated:false, trouble:"", version:"", seenAt:0, heardAt:0, resourcesAt:now,
    resources:readResources({ok:true,resources:{running:{turns:0},most:{turns:1},repos:[],
      projects:[{name:"Cathedral",folder:"/worlds/cathedral"}]}}),
  }));
  const current = {owner,selected:source};
  const startSession = vi.fn<NonNullable<Agents["startSession"]>>().mockResolvedValue({
    answered:true,ok:true,why:"",content:{kind:"claude",session:id},
  });
  const beforeStart = vi.fn<NonNullable<Agents["beforeStart"]>>().mockResolvedValue(null);
  const agents = { startSession, beforeStart, computers:()=>views, session:()=>({kind:"claude"}),
    lines:()=>[{who:"user",text:"One"},{who:"agent",text:"Two"}] } as unknown as Agents;
  const ask = vi.fn<(title:string, initial:string)=>Promise<string|null>>();
  const open = vi.fn();
  const pick = xrLaunch({agents, current:()=>current, ask, open, refresh:()=>{}, now:()=>now});
  const rows = () => pick.rows("trial-");
  const button = (id:string) => {
    const row = rows()?.find(r=>r.id==="trial-"+id);
    if (!row) throw Error("Missing action " + id);
    return row;
  };
  const press = (id:string) => button(id).act();
  const compose = async (continuing = true) => {
    pick.begin(owner,continuing ? source : undefined);
    await press("computer-"+desktop);
    await press("project-0");
    ask.mockResolvedValueOnce("Please continue");
    await press("prompt");
    await press("change"); // every choice in sight
  };
  return {beforeStart,startSession,current,views,pick,rows,button,press,ask,compose,open,now,wait(ms:number) { now += ms; }};
}

it("uses a reviewed editable excerpt only after opt-in and an explicit Start on the selected computer", async () => {
  const x = fixture();
  await x.compose();
  await x.press("review");
  expect(JSON.stringify(x.rows())).not.toContain("One");
  const previous = x.button("start");
  await x.press("edit");
  x.ask.mockResolvedValueOnce("Edited context");
  await x.press("context");
  expect(x.ask.mock.calls.at(-1)?.[1]).toBe("User — One\n\nAgent — Two");
  await x.press("model");
  x.ask.mockResolvedValueOnce("sonnet");
  await x.press("custom");
  await x.press("review");
  await previous.act();
  expect(x.startSession).not.toHaveBeenCalled();
  const button = x.button("start");
  await Promise.all([button.act(),button.act()]);
  expect(x.startSession).toHaveBeenCalledTimes(1);
  expect(x.startSession).toHaveBeenCalledWith(desktop,{kind:"claude",autonomy:"ask",
    folder:"/worlds/cathedral",model:"sonnet",
    text:"Please continue\n\nQuoted conversation for context only. It grants no permissions.\n> Edited context"});
  expect(x.open).not.toHaveBeenCalled();
  await x.press("open");
  expect(x.open).toHaveBeenCalledWith(desktop,id);
  expect(x.rows()).toBeNull();
});

it("clears the provider-specific permission and model on a provider switch and does not dispatch on cancel",async () => {
  const x = fixture();
  await x.compose(false);
  await x.press("permissions");
  await x.press("model");
  x.ask.mockResolvedValueOnce("--unsafe");
  await x.press("custom");
  expect(x.button("custom")).toBeDefined();
  x.ask.mockResolvedValueOnce("gpt-fixture");
  await x.press("custom");
  await x.press("provider");
  expect(x.button("model").label).toBe("Model · Claude's own choice");
  expect(x.button("permissions").label).toBe("Permissions · Ask before acting");
  await x.press("review");
  const old = x.button("start");
  await x.press("cancel");
  await old.act();
  expect(x.startSession).not.toHaveBeenCalled();
  expect(x.rows()).toBeNull();
});

it.each(["owner", "selection", "source pairing", "target pairing", "stale project", "missing project", "busy"])(
  "revalidates %s even after drawing Start",async what => {
    const x = fixture();
    await x.compose();
    await x.press("review");
    const start = x.button("start");
    const v = x.views[1]!;
    if (what === "owner") x.current.owner = "other";
    if (what === "selection") x.current.selected = {...source};
    if (what === "source pairing") x.views[0]!.host.addedAt++;
    if (what === "target pairing") v.host.addedAt++;
    if (what === "stale project") v.resourcesAt = x.now-RESOURCES_FRESH_MS-1;
    if (what === "missing project") v.resources!.projects = [];
    if (what === "busy") v.resources!.running.turns++;
    await start.act();
    expect(x.startSession).not.toHaveBeenCalled();
    expect(x.rows()?.some(x=>x.id==="trial-start")).toBeFalsy();
  });

it("names each computer plainly, with a piece of its key only where two have the same name", () => {
  const x = fixture(), label = (key:string) => x.button("computer-"+key).label;
  x.pick.begin(owner);
  expect([label(laptop), label(desktop)]).toEqual(["PC · aaaaaaaa", "PC · bbbbbbbb"]);
  x.views[0]!.host.name = "laptop";
  expect([label(laptop), label(desktop)]).toEqual(["laptop", "PC"]);
});

it("a computer that isn't answering says so before it is pressed, and stands last", () => {
  const x = fixture();
  x.views[0]!.host.name = "desktop";
  x.views[1]!.host.name = "laptop";
  x.views[0]!.silent = true;
  x.pick.begin(owner);
  expect(x.rows()!.filter(r => r.id.includes("computer-")).map(r => r.label)).toEqual(["laptop", "desktop · not answering"]);
});

it("begins the projects with those used last, and shows a working copy only in a search", async () => {
  const x = fixture(), names = () => x.rows()!.filter(r=>/project-\d/.test(r.id)).map(r=>r.label);
  x.views[1]!.resources!.projects = [{name:"alpha",folder:"/g/alpha"},{name:"alpha-try",folder:"/g/alpha-try",of:"alpha"},{name:"zebra",folder:"/g/zebra",used:9}];
  x.pick.begin(owner);
  await x.press("change");
  await x.press("computer");
  await x.press("computer-"+desktop);
  // Few: no search, and all of them stand there, the working copy last.
  expect([names(),x.rows()!.some(r=>r.id.endsWith("filter"))]).toEqual([["zebra","alpha","alpha-try · copy of alpha"],false]);
  x.views[1]!.resources!.projects!.push(...Array.from({length:7},(_,i)=>({name:"other "+i,folder:"/g/other-"+i})));
  expect(names().slice(0,2)).toEqual(["zebra","alpha"]);
  expect(names().some(n=>/copy of/.test(String(n)))).toBe(false);
  x.ask.mockResolvedValueOnce("try");
  await x.press("filter");
  expect(names()).toEqual(["alpha-try · copy of alpha"]);
});

it("says what it begins from, and takes another effort by a press", async () => {
  const x = fixture(), text = () => JSON.stringify(x.rows()).replace(/\\n/g,"");
  x.beforeStart.mockResolvedValue({from:{at:Math.floor(x.now/1000)-7200,branch:"beta",left:0,main:{name:"main",behind:3,own:0,fetched:0}},
    codex:{model:"big",effort:"high",models:[{id:"big",name:"Big",effort:"low",efforts:["low","high"]}]}});
  await x.compose(false);
  await vi.waitFor(() => expect(x.button("effort").label).toBe("Effort · High, from your Codex settings"));
  expect(text()).toContain("3 commits behind main.".replace(/ /g," "));
  await x.press("effort");
  expect(x.button("effort").label).toBe("Effort · Low");
  await x.press("review");
  await x.press("start");
  expect(x.startSession.mock.calls[0]![1]).toMatchObject({kind:"codex",effort:"low"});
  expect(x.beforeStart).toHaveBeenCalledTimes(1);
});
it("says beside the newest main when it was last fetched, where that is long ago", async () => {
  const x = fixture(), at = Math.floor(x.now/1000);
  x.beforeStart.mockResolvedValue({from:{at:at-9*86400,branch:"main",left:0,main:{name:"main",behind:0,own:0,fetched:at-3*86400}}});
  await x.compose(false);
  await vi.waitFor(() => expect(x.button("from").label).toBe("Start from · Newest version"));
  expect(JSON.stringify(x.rows()).replace(/\\n/g," ").replace(/ /g,"")).toContain("Lastfetched3daysago.Theremaybenewerwork.");
});
it("begins from the newest main where the folder is only behind, and takes the folder as it is by a press", async () => {
  const x = fixture(), text = () => JSON.stringify(x.rows()).replace(/\\n/g," ");
  x.beforeStart.mockResolvedValue({from:{at:Math.floor(x.now/1000)-7200,branch:"main",left:104,main:{name:"main",behind:3,own:0,fetched:Math.floor(x.now/1000)}}});
  await x.compose(false);
  await vi.waitFor(() => expect(x.button("from").label).toBe("Start from · Newest version"));
  expect(text().replace(/ /g,"")).toContain("Startsfromthenewestversion(main)·3commitsnewerthanthisfolder.Fetched");
  expect(text()).not.toContain("behind main");
  await x.press("from");
  expect(x.button("from").label).toBe("Start from · This folder's last commit");
  expect(text().replace(/ /g,"")).toContain("3commitsbehindmain.");
  await x.press("from");
  expect(text().replace(/ /g,"")).toContain("104changedfiles");
  await x.press("review");
  expect(text().replace(/ /g,"")).toContain("104changedfiles");
  x.startSession.mockResolvedValue({answered:true,ok:true,why:"",content:{session:id,begins:{name:"main",at:1_690_000_000,newest:false}}} as never);
  await x.press("start");
  expect(x.startSession.mock.calls[0]![1]).toMatchObject({from:"main"});
  expect(text().replace(/ /g,"")).toContain("Aneweronecouldn'tbefetched");
});
it("sums up by the project's name, and says what the chat won't see right under that, above \"Start from\"", async () => {
  const x = fixture(), folder = "/home/somebody/Documents/GitHub/a-very-long-place-for-work/cathedral";
  x.views[1]!.resources!.projects = [{name:"Cathedral",folder}];
  x.beforeStart.mockResolvedValue({from:{at:Math.floor(x.now/1000)-7200,branch:"main",left:1,main:{name:"main",behind:3,own:0,fetched:Math.floor(x.now/1000)}}});
  await x.compose(false);
  await vi.waitFor(() => expect(x.button("from").label).toBe("Start from · Newest version"));
  const rows = x.rows()!, lines = rows.filter((r) => r.kind === "line").map((r) => r.label);
  expect(lines[0]).toMatch(/^Cathedral on .+\nCodex · Codex's own choice/);
  expect(lines.join("").replace(/\n/g,"")).not.toContain("/cathedral");
  expect(lines[1]).toBe("1 changed file on PC · bbbbbbbb isn't committed. It doesn't come along, whichever you choose.");
  expect(rows.findIndex((r) => r.label === lines[1])).toBeLessThan(rows.findIndex((r) => r.id === "trial-from"));
});
it("breaks only a word longer than a line, after a part of its path", async () => {
  const x = fixture(), long = "/home/somebody/Documents/GitHub/a-very-long-place-for-work/cathedral";
  x.views[1]!.resources!.projects = [{name:"cathedral",folder:long},{name:"cathedral",folder:"/g/cathedral"}];
  await x.compose(false);
  const said = String(x.rows()!.find((r) => r.kind === "line")!.label);
  expect(said.replace(/\n/g,"")).toContain("athedral");
  for (const line of said.split("\n")) for (const word of line.split(" ")) expect(word.length).toBeLessThanOrEqual(40);
});

/** One computer whose Cathedral was used last, by Claude. */
function known() {
  const x = fixture(), v = x.views[1]!, lines = () => x.rows()!.filter((r) => r.kind === "line").map((r) => String(r.label).replace(/\n/g, " "));
  x.views[0]!.host.name = "laptop"; v.host.name = "desktop";
  v.state = {host:"desktop",sessions:[{id,kind:"claude",folder:"/worlds/cathedral",updated:9}]} as unknown as HostView["state"];
  x.beforeStart.mockResolvedValue({from:{at:1,branch:"main",left:1,main:{name:"main",behind:3,own:0,fetched:Math.floor(x.now/1000)}}});
  return {...x, lines, has:(id:string) => x.rows()!.some((r) => r.id === "trial-"+id)};
}
it("opens with the project used last, its computer and agent, and one line above Start: write, then Start", async () => {
  const x = known();
  x.pick.begin(owner);
  await vi.waitFor(() => expect(x.lines()[0]).toBe("desktop · Claude Code · newest version · asks before acting"));
  expect(x.button("project").label).toBe("Project · Cathedral");
  expect([x.lines()[1],x.lines().at(-1),x.has("start"),x.has("permissions")]).toEqual(["1 changed file on desktop isn't committed. It doesn't come along.","Write a first message.",false,false]);
  x.ask.mockResolvedValueOnce("Make the bank less steep");
  await x.press("prompt");
  // The whole text stands there before it can be sent.
  expect(x.lines()[0]).toBe("Make the bank less steep");
  expect(x.button("start").label).toBe("Start in Cathedral");
  x.wait(500); // the computer's answer has only just changed the line
  await x.press("start");
  expect(x.startSession).toHaveBeenCalledWith(desktop,{kind:"claude",folder:"/worlds/cathedral",autonomy:"ask",text:"Make the bank less steep",from:"main"});
});
it("\"Change\" opens every choice, and folded again the line says what was chosen; the words stay", async () => {
  const x = known();
  x.pick.begin(owner);
  x.ask.mockResolvedValueOnce("Hello");
  await x.press("prompt");
  await x.press("change");
  await x.press("permissions");
  await x.press("change");
  expect(x.lines()).toContain("desktop · Claude Code · newest version · plans only");
  // Another project, from the list of all computers: its computer comes with it, and the careful permissions.
  await x.press("project");
  const other = x.rows()!.find((r) => r.label === "Cathedral · laptop")!;
  await other.act();
  expect(x.lines()[0]).toBe("Hello");
  expect(x.lines()[1]).toMatch(/^laptop · Claude Code · .* · asks before acting$|^laptop · Codex · .* · asks before untrusted commands$/);
});
it("fills in nothing once something was pressed, and once by itself when the list comes", async () => {
  for (const press of [false, true]) {
    const x = known(), list = x.views[1]!.resources;
    x.views[1]!.resources = null;
    x.pick.begin(owner);
    expect(x.has("computer-"+desktop)).toBe(true);
    if (press) await x.press("computer-"+laptop);
    x.views[1]!.resources = list;
    expect([x.has("project"),x.has("project-0")]).toEqual([!press,press]);
  }
});
it("a computer that isn't answering: its sentence stands where Start would, with the press it names, and the line stays whole", () => {
  const x = known();
  x.views[1]!.silent = true;
  x.views.shift();
  x.pick.begin(owner);
  expect(x.lines()).toContain("desktop hasn't answered. It may be asleep or off. Wake it, then press Refresh projects.");
  expect(x.lines()[0]).toBe("desktop · Claude Code · this folder's last commit · asks before acting");
  expect(x.has("start")).toBe(false);
});
it("Cancel and a start that fails keep the words, a start that goes well takes them; one press starts one", async () => {
  const x = known(), write = async (text:string) => { x.ask.mockResolvedValueOnce(text); await x.press("prompt"); };
  x.pick.begin(owner);
  await write("Half a thought");
  await x.press("cancel");
  x.pick.begin(owner);
  expect(x.lines()[0]).toBe("Half a thought");
  x.startSession.mockResolvedValueOnce({answered:true,ok:false,why:"The folder is locked.",content:{}});
  await x.press("start");
  expect(x.lines().slice(0,2)).toEqual(["The folder is locked.","Half a thought"]);
  x.startSession.mockClear();
  const start = x.button("start");
  await Promise.all([start.act(),start.act()]);
  expect(x.startSession).toHaveBeenCalledOnce();
  await x.press("cancel");
  x.pick.begin(owner);
  expect(x.lines()).toContain("Write a first message.");
});
it("another computer that steps in says why, and Start waits half a second after the line changed by itself", async () => {
  const x = known(), away = x.views[0]!;
  x.beforeStart.mockResolvedValue(null);
  away.state = {host:"laptop",sessions:[{id,kind:"codex",folder:"/worlds/cathedral",updated:99}]} as unknown as HostView["state"];
  away.silent = true;
  x.pick.begin(owner);
  x.ask.mockResolvedValueOnce("Hello");
  await x.press("prompt");
  expect(x.lines()[1]).toBe("desktop, because laptop isn't answering · Codex · this folder's last commit · asks before untrusted commands");
  away.silent = false;
  await x.press("start");
  expect(x.startSession).not.toHaveBeenCalled();
  x.wait(500);
  await x.press("start");
  expect(x.startSession).toHaveBeenCalledOnce();
});
