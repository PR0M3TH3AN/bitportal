import { expect, it, vi } from "vitest";
import { finalizeEvent, getPublicKey, type EventTemplate, type NostrEvent } from "@nswp/core";
import { rosterTemplate } from "../src/shared/agent-backlog.js";
import { proposalBatch, proposalCommands, publishBatch, saveRoster } from "../src/shared/agent-backlog-review.js";
import { reconcile } from "../src/shared/agent-backlog-import.js";

const key = new Uint8Array(32).fill(11);
const owner = getPublicKey(key);
const computer = getPublicKey(new Uint8Array(32).fill(12));
const event = rosterTemplate({ runners:[computer], agents:[], relays:["wss://relay.bitblocks.network"], leaseMinutes:30, settleSeconds:10, mostClaims:1 }, 1000);
const sign = (e: EventTemplate) => finalizeEvent(e,key);
const roster = sign(event);
const proposal = (i:number, extra = false) => sign({
  kind:30442, created_at:1001, content:"X".repeat(2400),
  tags:[["d",String(i).padStart(12,"0")],["L","bitblocks.backlog"],["p",owner],["p",computer],...(extra?[["p",owner]]:[]),["l","item","bitblocks.backlog"]]
});
const item = {title:"Raise gate", area:"Forge", priority:2, body:"From Forge docs/TODO.md: Raise gate"};
const ok = (content: Record<string,unknown>) => ({answered:true,ok:true,why:"",content});
const active = () => true;

it("never adds comparison-only entries or substitutes a changed request, carries forward a completion marker",()=>{
  const later = {...item, title:"Later"};
  const done = {...item, body:"Done in source. "+item.body, priority:3};
  const historical = {...item, title:"Archived"};
  const rows = reconcile([item,historical],[done,later,{...historical,body:"Modified"}]).rows;
  expect(proposalBatch(rows,new Set())).toEqual([done,historical]);
  expect(proposalBatch(rows,new Set([done]))).toEqual([historical]);
  expect(() => proposalBatch(reconcile([item,item,{...item,priority:0}]).rows,new Set())).toThrow(/conflicting/);
  const many = Array.from({length:101},(_,i)=>({...item,title:String(i)}));
  expect(proposalBatch(reconcile(many).rows,new Set())).toHaveLength(100);
});

it("saves only the roster the owner reviewed, then checks the exact signed readback",async()=>{
  const ask = vi.fn(async (command:Record<string,unknown>)=>ok(command.op==="reviewRoster"?{event:roster}:{}));
  await saveRoster(owner,event,ask,async()=>({events:[roster]}),active,null);
  expect(ask.mock.calls.map(([c])=>c.op)).toEqual(["roster","reviewRoster"]);
  ask.mockClear();
  const altered = sign({...event,tags:[...event.tags,["p",owner,"runner"]]});
  await expect(saveRoster(owner,event,ask,async()=>({events:[altered]}),active,null)).rejects.toThrow(/differed/);
  expect(ask).not.toHaveBeenCalled();
});

it("does not submit if review was cancelled, session changed, readers differ or roster changed",async()=>{
  const ask = vi.fn(async()=>ok({event:sign({...event,created_at:1100})}));
  const progress = vi.fn();
  await expect(publishBatch(owner,roster,[item],ask,async()=>null,active,progress)).rejects.toThrow(/BitLogin/);
  await expect(publishBatch(owner,roster,[item],ask,async()=>({events:[proposal(1,true)]}),active,progress)).rejects.toThrow(/readers/);
  let current = true;
  await expect(publishBatch(owner,roster,[item],ask,async()=>{current=false;return {events:[proposal(1)]};},()=>current,progress)).rejects.toThrow(/account/);
  expect(ask).not.toHaveBeenCalled();
  await expect(publishBatch(owner,roster,[item],ask,async()=>({events:[proposal(1)]}),active,progress)).rejects.toThrow(/roster changed/);
  expect(ask).toHaveBeenCalledOnce();
  expect(ask).toHaveBeenCalledWith({op:"reviewRoster"});
  expect(progress).not.toHaveBeenCalled();
});

it("keeps exact signed events in order and stops after the first failed group",async()=>{
  const items = Array.from({length:28},(_,i)=>({...item,title:"Item "+i}));
  const events = items.map((_,i)=>proposal(i));
  const commands = proposalCommands(events,roster.id);
  expect(commands.length).toBeGreaterThan(2);
  expect(commands.flatMap(c=>c.events)).toEqual(events);
  expect(commands.every(c=>c.events.length<=20 && JSON.stringify(c.events).length<=24000)).toBe(true);
  const progress = vi.fn();
  const sent:NostrEvent[][] = [];
  const ask = async (c:Record<string,unknown>)=>{
    if (c.op==="reviewRoster") return ok({event:roster});
    const chunk = c.events as NostrEvent[];
    sent.push(chunk);
    if (sent.length===2) return {...ok({}),ok:false};
    return ok({added:chunk.length-1,skipped:1});
  };
  await expect(publishBatch(owner,roster,items,ask,async()=>({events}),active,progress)).rejects.toThrow(/quota/);
  expect(sent).toEqual(commands.slice(0,2).map(c=>c.events));
  expect(progress).toHaveBeenCalledOnce();
  expect(progress).toHaveBeenCalledWith(sent[0]!.length,sent[0]!.length-1);
});
