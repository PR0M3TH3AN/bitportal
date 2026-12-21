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
  expect(items.recent).toEqual([b,a]);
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
it("puts a worktree's threads under its repository, with the threads in the repository itself", () => {
  const at = (n: number, folder: string, repo?: unknown): Entry => {
    const s = readSession({ id: id.slice(0,-1) + n, updated: 700000 + n, title:"T" + n, kind:"claude", folder, repo })!;
    return { ...a, s, key: a.host + "/" + s.id };
  };
  const folders = organize([at(1,"/work/game"), at(2,"/work/game/.claude/worktrees/calm-ritchie","/work/game"),
    at(3,"/work/wt/doors","/work/game"), at(4,"/work/other",7)], library(), 800000000).folders;
  expect(folders.map(f => [f.name, f.path, f.entries.length])).toEqual([["other","/work/other",1],["game","/work/game",3]]);
});
