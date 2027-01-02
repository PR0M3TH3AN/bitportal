import { expect, it, vi } from "vitest";
import { type EventTemplate, verifyEvent, finalizeEvent, getPublicKey, type NostrEvent } from "@nswp/core";
import { BITRELAY, rosterTemplate } from "../src/shared/agent-backlog.js";
import { publishRoster, readRoster, saveRoster } from "../src/shared/agent-roster.js";
import type { AgentsSocket } from "../src/shared/agents.js";
import { permissionsFor } from "../src/shared/session.js";

const key = new Uint8Array(32).fill(22);
const runner = new Uint8Array(32).fill(33);
const owner = getPublicKey(key);
const event = rosterTemplate({runners:[getPublicKey(runner)], agents:[], relays:[BITRELAY],
  leaseMinutes:30, settleSeconds:10, mostClaims:1}, Date.now()/1000);
const request = {owner, op:"roster" as const, event};
const signed = finalizeEvent(event,key);
const older = finalizeEvent({...event, created_at:event.created_at-1},key);
const review = async () => ({events:[signed]});
const active = () => true;

it("keeps roster and proposal signing outside every ordinary permission", () => {
  const perms = permissionsFor(true, ["people","messages","agent-files","report","bag"]);
  for (const k of [30441,30442]) expect(perms.sign).not.toContain(k);
});

function read(messages:unknown[][]) {
  const send = vi.fn(), close = vi.fn();
  const socket: AgentsSocket = {readyState:1,send,close,onopen:null,onerror:null,onclose:null,onmessage:null};
  const result = readRoster(owner,url => { expect(url).toBe(BITRELAY); return socket; });
  socket.onopen!();
  expect(send).toHaveBeenCalledOnce();
  const [verb,id,query] = JSON.parse(send.mock.calls[0]![0]);
  expect(verb).toBe("REQ");
  expect(query).toEqual({authors:[owner], kinds:[30441], "#d":["bitblocks.backlog.roster"], limit:1});
  for (const [type,data] of messages) socket.onmessage?.({data:JSON.stringify([type,id,data])});
  expect(close).toHaveBeenCalledOnce();
  return result;
}
it("only trusts a complete scoped read, including a confirmed empty reply", async () => {
  await expect(read([["EOSE"]])).resolves.toBeNull();
  await expect(read([["EVENT", signed],["EOSE"]])).resolves.toEqual(signed);
  await expect(read([["CLOSED"]])).rejects.toThrow();
  await expect(read([["EVENT",signed],["EVENT",older],["EOSE"]])).rejects.toThrow();
  await expect(read([["EVENT",finalizeEvent(event,runner)],["EOSE"]])).rejects.toThrow();
  await expect(read([["EVENT",{...signed,content:"altered"}],["EOSE"]])).rejects.toThrow();
});

it("sends only the exact signed review and verifies the winning id",async()=>{
  let stored:NostrEvent|null = older;
  const send = vi.fn(async(e:NostrEvent)=>{stored=e;return true;});
  const read = vi.fn(async()=>stored);
  await saveRoster(request,older,review,send,active,read);
  expect(send).toHaveBeenCalledExactlyOnceWith(signed);
  expect(read).toHaveBeenCalledTimes(2);
  await expect(saveRoster(request,null,review,send,active,async()=>null)).rejects.toThrow(/confirm/);
});
it("never forwards cancellation, an altered selection, a stale signature or the wrong signer",async()=>{
  const send = vi.fn(async()=>true);
  for(const answer of [null,{events:[]},{events:[signed,signed]},{events:[finalizeEvent(event,runner)]},
    {events:[finalizeEvent({...event,created_at:event.created_at-1200},key)]},
    {events:[finalizeEvent({...event,tags:[...event.tags,["another"]]},key)]}]) {
    await expect(saveRoster(request,null,async()=>answer,send,active,async()=>null)).rejects.toThrow();
  }
  expect(send).not.toHaveBeenCalled();
});
it("stops on account changes and concurrent replacements before forwarding",async()=>{
  const send = vi.fn(async()=>true);
  await expect(saveRoster(request,null,review,send,active,async()=>older)).rejects.toThrow(/changed/);
  let live = true;
  await expect(saveRoster(request,null,async()=>{live=false;return review();},send,()=>live,async()=>null)).rejects.toThrow();
  live=true;
  await expect(saveRoster(request,null,review,send,()=>live,async()=>{live=false;return null;})).rejects.toThrow();
  expect(send).not.toHaveBeenCalled();
});

it("publishes the reviewed roster with the owner's allowance on the same BitRelay connection", async () => {
  const sent: [string,NostrEvent][] = [];
  let stored: NostrEvent|null = null;
  const addresses: string[] = [];
  class Relay {
    onopen?: () => void;
    onmessage?: (m:{data:string}) => void;
    constructor(url: string) { addresses.push(url); queueMicrotask(()=>this.onopen?.()); }
    deliver(frame:unknown[]) { queueMicrotask(()=>this.onmessage?.({data:JSON.stringify(frame)})); }
    close() {}
    send(raw:string) {
      const [verb,note] = JSON.parse(raw);
      sent.push([verb,note]);
      if (sent.length===1) {
        this.deliver(["AUTH","proof-for-this-connection"]);
        this.deliver(["OK",note.id,false,"auth-required: sign in as the author"]);
      } else if (verb==="AUTH") {
        this.deliver(["OK",note.id,note.pubkey===owner && verifyEvent(note),""]);
      } else {
        stored=note;
        this.deliver(["OK",note.id,true,""]);
      }
    }
  }
  const sign=vi.fn(async(t:EventTemplate)=>finalizeEvent(t,key));
  vi.stubGlobal("WebSocket",Relay);
  try {
    const reviewOnce=vi.fn(review);
    await saveRoster(request,null,reviewOnce,e=>publishRoster(e,{pubkey:owner,sign},active),active,async()=>stored);
    expect(addresses).toEqual([BITRELAY]);
    expect(reviewOnce).toHaveBeenCalledOnce();
    expect(sign).toHaveBeenCalledOnce();
    expect(sent.map(([verb,e])=>[verb,e.kind])).toEqual([["EVENT",30441],["AUTH",22242],["EVENT",30441]]);
    expect(sent[0]![1]).toEqual(signed);
    expect(sent[2]![1]).toEqual(signed);
    expect(sent[1]![1].tags).toEqual([["relay",BITRELAY],["challenge","proof-for-this-connection"]]);
  } finally { vi.unstubAllGlobals(); }
});
it("never sends a roster through another account or an inactive review",async()=>{
  const socket=vi.fn();
  vi.stubGlobal("WebSocket",socket);
  try {
    const sign=vi.fn(async(t:EventTemplate)=>finalizeEvent(t,key));
    await expect(publishRoster(signed,{pubkey:getPublicKey(runner),sign},active)).rejects.toThrow(/account/);
    await expect(publishRoster(signed,{pubkey:owner,sign},()=>false)).rejects.toThrow(/account/);
    expect(socket).not.toHaveBeenCalled();
    expect(sign).not.toHaveBeenCalled();
  } finally {vi.unstubAllGlobals();}
});
it("stops if the account changes while answering a challenge and reports a full signed-in allowance",async()=>{
  for(const mode of ["switched","other","full"]) {
    let live=true;
    const frames:string[]=[];
    class Relay {
      onopen?:()=>void;
      onmessage?:(m:{data:string})=>void;
      constructor(){ queueMicrotask(()=>this.onopen?.()); }
      close(){}
      send(raw:string) {
        const [verb,note]=JSON.parse(raw);
        frames.push(verb);
        const receive=(frame:unknown[])=>queueMicrotask(()=>this.onmessage?.({data:JSON.stringify(frame)}));
        receive(["AUTH","check"]);
        receive(["OK",note.id,false,mode==="full"?"restricted: storage-full":"auth-required: please sign in"]);
      }
    }
    vi.stubGlobal("WebSocket",Relay);
    try {
      const sign=vi.fn(async(t:EventTemplate)=>{
        if(mode==="switched")live=false;
        return finalizeEvent(t,mode==="other"?runner:key);
      });
      await expect(publishRoster(signed,{pubkey:owner,sign},()=>live)).rejects.toThrow(mode==="full"?/storage is full/:/sign-in/);
      expect(frames).toEqual(["EVENT"]);
      expect(sign).toHaveBeenCalledTimes(mode==="full"?0:1);
    } finally { vi.unstubAllGlobals(); }
  }
});
