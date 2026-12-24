import { it, expect } from "vitest";
import { library, organize, unread, toggleRef, mergeSeen, type Entry } from "../src/shared/agent-library.js";
import { readSession } from "../src/shared/agents-format.js";

const id = "ffab1122-1111-4111-8111-123456789abc";
function entry(machine: string, updated: number): Entry {
  const host = machine.repeat(64);
  const s = readSession({ id, updated, title:"Arch", kind:"codex", folder:"/work/Cathedral", lastReply: 12345 })!;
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
