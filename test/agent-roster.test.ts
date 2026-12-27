import { expect, it, vi } from "vitest";
import { finalizeEvent, getPublicKey, type NostrEvent } from "@nswp/core";
import { BITRELAY, rosterTemplate } from "../src/shared/agent-backlog.js";
import { readRoster, saveRoster } from "../src/shared/agent-roster.js";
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
