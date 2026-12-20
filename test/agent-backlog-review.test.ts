import { expect, it, vi } from "vitest";
import { finalizeEvent, getPublicKey, type EventTemplate, type NostrEvent } from "@nswp/core";
import { rosterTemplate } from "../src/shared/agent-backlog.js";
import { bitRelayOnly, preflightImport, stageImport, importSigned, confirmImport, proposalBatch, proposalCommands, publishBatch, saveRoster } from "../src/shared/agent-backlog-review.js";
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

it("restricts dedicated imports to one exact BitRelay destination and blocks stale duplicate checks",async()=>{
  const other = sign({...event,tags:[...event.tags,["relay","wss://other.test"]]});
  expect(bitRelayOnly(roster)).toBe(true);
  expect(bitRelayOnly(other)).toBe(false);
  const ask = vi.fn(async()=>ok({rosterId:"old",matches:[]}));
  const review = vi.fn(async()=>({events:[proposal(7)]}));
  await expect(stageImport(owner,other,[item],ask,review,active)).rejects.toThrow(/roster/);
  expect(review).not.toHaveBeenCalled();
  await expect(preflightImport(roster,[item],ask,active)).rejects.toThrow(/verify/);
  const checks:Record<string,unknown>[]=[];
  const duplicate = async (c:Record<string,unknown>)=>{
    checks.push(c);
    return ok({rosterId:roster.id,matches:c.keys});
  };
  expect(await preflightImport(roster,[item],duplicate,active)).toEqual([]);
  await expect(stageImport(owner,roster,[item],duplicate,review,active)).rejects.toThrow(/already/);
  expect(checks[1]!.addresses).toEqual(["000000000007"]);
  expect(JSON.stringify(checks)).not.toContain(item.title);
  expect(review).toHaveBeenCalledOnce();
});

it("requires separate import approval and verifies ordered receipts and decrypted readback",async()=>{
  const items = [item,{...item,title:"Different"}], events=[proposal(1),proposal(2)];
  const fingerprints = await Promise.all(items.map(async p=>{
    const payload=new TextEncoder().encode(JSON.stringify([p.area,p.title,p.priority,p.body]));
    return [...new Uint8Array(await crypto.subtle.digest("SHA-256",payload))].map(b=>b.toString(16).padStart(2,"0")).join("");
  }));
  const ask=vi.fn(async (request:Record<string,unknown>)=>ok({rosterId:roster.id,...(request.op==="preflightImport"?{matches:[]}:{fingerprints})}));
  const signed = await stageImport(owner,roster,items,ask,async()=>({events}),active);
  const statuses = [{id:events[0]!.id,status:"stored"},{id:events[1]!.id,status:"duplicate"}];
  const review = vi.fn(async (request:unknown)=>({results:statuses}));
  expect(ask).toHaveBeenCalledOnce();
  expect(await importSigned(signed,ask,review,active)).toEqual({added:1,skipped:1});
  expect(review.mock.calls[0]![0]).toEqual({owner,roster,events,op:"import"});
  expect(ask.mock.calls[1]![0]).toEqual({op:"confirmImport",rosterId:roster.id,ids:events.map(e=>e.id)});
  await expect(confirmImport(signed,async()=>ok({rosterId:roster.id,fingerprints:[...fingerprints].reverse()}),active)).rejects.toThrow(/confirm/);
  await expect(importSigned({...signed,checkedAt:0},ask,review,active)).rejects.toThrow(/expired/);
  await expect(importSigned(signed,ask,review,()=>false)).rejects.toThrow(/account/);
  expect(review).toHaveBeenCalledOnce();
  ask.mockClear();
  for(const value of [null,{results:[...statuses].reverse()},{results:statuses.slice(1)},
      ...["unknown","rejected","superseded","not-tried","other"].map(status=>({results:[statuses[0],{...statuses[1],status}]}))]){
    const send = vi.fn(async()=>value);
    await expect(importSigned(signed,ask,send,active)).rejects.toThrow(/unconfirmed|Stopped/);
    expect(send).toHaveBeenCalledOnce();
  }
  expect(ask).not.toHaveBeenCalled();
});
