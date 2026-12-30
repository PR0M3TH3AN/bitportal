import { it, expect, vi } from "vitest";
import type { HostView } from "../src/shared/agents.js";
import { archiveAction, readOnArchive, getSeen, setArchived, saveArchive, getLibrary, reopenActive, library, organize, unread, toggleRef, mergeSeen, type Entry } from "../src/shared/agent-library.js";
import { readSession } from "../src/shared/agents-format.js";

const id = "ffab1122-1111-4111-8111-123456789abc";
function entry(machine: string, updated: number): Entry {
  const host = machine.repeat(64);
  const s = readSession({ id, updated, state:"idle", title:"Arch", kind:"codex", folder:"/work/Cathedral", lastReply: 12345 })!;
  return { s, host, key: host + "/" + id, machine, offline:false };
}
const a = entry("a", 700000), b = entry("b", 800000), c = entry("c", 1000);
it("keeps equal session IDs, titles and folders distinct across machines", () => {
  const group = {id, name:"Worlds", members:[a.key,b.key,b.key]};
  const data = library({ stars:[a.key], pins:[b.key,id], groups:[group] });
  expect(data.groups[0]!.members).toEqual([a.key,b.key]);
  const items = organize([a,c,b],data,800000000);
  expect(items.pinned).toEqual([b]);
  expect(items.starred).toEqual([a]);
  expect(items.recent).toEqual([a]); // the pinned one stands under Pinned, once
  expect(items.folders.length).toBe(3);
  expect(items.pinnedFolders[0]!.entries).toEqual([b,a]);
  toggleRef(data.stars,a.key);
  toggleRef(data.pins,items.folders[0]!.id);
  expect(organize([b],data).pinnedFolders).toHaveLength(2);
  expect(data.stars).toEqual([]);
});
it("ignores invalid references and marks only newer visible replies", () => {
  expect(library({ groups:[null,{}], pins:["__proto__"], stars:["title"] })).toEqual(library());
  expect(unread(a,{[b.key]: 12345})).toBe(true);
  expect(unread(a,{[a.key]: 12345})).toBe(false);
  expect(unread({...a,s:{...a.s, lastReply:undefined}},{})).toBe(false);
  expect(JSON.parse(mergeSeen(JSON.stringify({ [a.key]: 99 }), JSON.stringify({[a.key]:1,[b.key]:100}))))
    .toEqual({[a.key]:99,[b.key]:100});
});
it("lists what waits on the visitor, longest wait first, and not from a computer that is off", () => {
  const asks = (e: Entry, offline = false): Entry => ({ ...e, offline, s: { ...e.s, state: "asks" } });
  const old = asks(entry("d", 600000)), late = asks(a), off = asks(entry("e", 750000), true);
  const got = organize([late, b, old, off], library(), 800000000);
  expect(got.needs).toEqual([old, late]);
  expect(got.recent).toEqual([b, off, late, old]);
  // Still in its project, where he may look for it.
  expect(got.folders.flatMap(f => f.entries)).toHaveLength(4);
});

it("archives only this session on this computer, then restores its shortcuts and group", () => {
  const data = library({ stars:[a.key], pins:[a.key], groups:[{id,name:"Sky",members:[a.key]}] });
  const original = JSON.stringify(data);
  setArchived(data, a, "Archive");
  const saved = library(JSON.parse(JSON.stringify(data)));
  const view = organize([a,b],saved,800000000);
  expect(view.archived).toEqual([a]);
  const startup = {...a,s:{...a.s,lastReply:undefined}};
  expect(organize([startup],saved).archived).toEqual([startup]);
  expect(view.pinned).toEqual([]);
  expect(view.starred).toEqual([]);
  expect(view.recent).toEqual([b]);
  expect(view.folders.flatMap(f => f.entries)).toEqual([b]);
  expect(archiveAction(saved,a)).toBe("Bring back");
  setArchived(saved,a,"Bring back");
  expect(JSON.stringify(library(saved))).toBe(original);
  expect(organize([a,b],saved).pinned).toEqual([a]);
});

it("restores one project row with Recent, Starred and World edits pointing to the same chat", () => {
  const data = library({ stars:[a.key], pins:[id], groups:[{id,name:"World edits",members:[a.key]}] });
  setArchived(data,a,"Archive");
  expect(organize([a],data,800000000).archived).toEqual([a]);
  setArchived(data,a,"Bring back");
  const now = organize([a],data,800000000);
  expect(now.archived).toEqual([]);
  expect(now.folders.flatMap(f => f.entries)).toEqual([a]);
  expect(now.pinnedFolders[0]?.entries).toEqual([a]);
  expect(now.starred).toEqual([a]);
  expect(now.recent).toEqual([a]);
});

it("brings a session back on a question, work or fresh activity even within one second", () => {
  const data = library();
  setArchived(data,a,"Archive");
  for (const change of [{state:"asks"}, {state:"working"}, {lastReply:a.s.lastReply!+1}, {updated:a.s.updated+1}] as const) {
    const now = {...a,s:{...a.s,...change}};
    expect(organize([now],data,800000000).recent).toEqual([now]);
    expect(organize([now],data).archived).toEqual([]);
    if ("state" in change) {
      expect(archiveAction(data,now)).toBeUndefined();
      setArchived(data,now,"Archive");
      expect(organize([now],data).archived).toEqual([]);
    }
  }
  expect(library({archived:{[a.key]:[-1,0],[b.key]:[1],"wrong":[1,2]}})).toEqual(library());
});

it("allows an explicit return offline but never archives a busy or uncertain session", () => {
  const data=library();
  for (const entry of [{...a,offline:true},{...a,s:{...a.s,updated:0}},{...a,s:{...a.s,unavailable:true}},
    ...(["working","asks","unknown"] as const).map(state=>({...a,s:{...a.s,state}}))]) {
    expect(setArchived(data,entry,"Archive")).toBe(false);
    expect(data.archived).toBeUndefined();
  }
  expect(setArchived(data,a,"Archive")).toBe(true);
  expect(setArchived(data,{...a,offline:true},"Bring back")).toBe(true);
  expect(archiveAction(data,a)).toBe("Archive");
});

it("never re-hides a resumed chat after it becomes idle at the same timestamp", () => {
  const store=new Map<string,string>(), owner="e".repeat(64);
  vi.stubGlobal("localStorage",{getItem:(key:string)=>store.get(key),setItem:(key:string,value:string)=>store.set(key,value)});
  const view={host:{owner,pubkey:a.host},state:{sessions:[{...a.s,state:"working"}]}} as HostView;
  try {
    expect(saveArchive(owner,a,"Archive")).toBe(true);
    expect(saveArchive(owner,b,"Archive")).toBe(true);
    reopenActive(owner,[view]);
    expect(archiveAction(getLibrary(owner),a)).toBe("Archive");
    expect(archiveAction(getLibrary(owner),b)).toBe("Bring back");
  } finally {vi.unstubAllGlobals();}
});

it("archives a lead and its reader only after both finish",()=>{
  const x=entry("a",777), data=library({}), id="e".repeat(32);
  x.s.helper={id,busy:true,phase:"asked"};
  expect(archiveAction(data,x)).toBeUndefined();
  expect(setArchived(data,x,"Archive")).toBe(false);
  x.s.helper={id,busy:false,phase:"finished"};
  expect(setArchived(data,x,"Archive")).toBe(true);
  expect(setArchived(data,x,"Bring back")).toBe(true);
});

it("a chat archived by hand counts as read, and its Finished line goes; a question stays", () => {
  const kept = new Map<string,string>();
  vi.stubGlobal("localStorage",{getItem:(k:string)=>kept.get(k)??null,setItem:(k:string,v:string)=>void kept.set(k,v),removeItem:(k:string)=>void kept.delete(k)});
  try {
    const me = "f".repeat(64), event = "0123456789abcdef".repeat(2), seen = vi.fn();
    const done: Entry = {...a,s:{...a.s,notice:{id:event,kind:"done"}}};
    expect(unread(done,getSeen(me))).toBe(true);
    readOnArchive(me,done,seen);
    expect(unread(done,getSeen(me))).toBe(false);
    expect(seen.mock.calls).toEqual([[a.host,id,event]]);
    readOnArchive(me,{...a,s:{...a.s,notice:{id:event,kind:"asks"}}},seen);
    expect(seen).toHaveBeenCalledTimes(1);
    // A later reply is new again.
    expect(unread({...done,s:{...done.s,lastReply:12346}},getSeen(me))).toBe(true);
  } finally { vi.unstubAllGlobals(); }
});
