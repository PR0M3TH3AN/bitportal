import { expect, it, vi } from "vitest";
import { finalizeEvent, getConversationKey, getPublicKey, nip44Decrypt, nip44Encrypt, type NostrEvent } from "@nswp/core";
import { groupOf, requestBook, type RequestIO, type Destination } from "../src/shared/agent-requests.js";
import { readSession } from "../src/shared/agents-format.js";
import type { Vault } from "../src/shared/sync.js";

const secret=new Uint8Array(32).fill(8), owner=getPublicKey(secret), key=getConversationKey(secret,owner);
const vault:Vault={pubkey:owner, sign:async t=>finalizeEvent(t,secret), seal:async s=>nip44Encrypt(s,key), open:async e=>nip44Decrypt(e.content,key)};
const session="12345678-aaaa-4000-8000-0000000000aa", ticket="b".repeat(64);
const target:Destination={host:"a".repeat(64),paired:123,machine:"Desk",project:"Shed",folder:"/work/shed",kind:"codex"};
const words="  Make the shed door\nopen inward.  ";
function fixture() {
  const device=new Map<string,string>(), relay=new Map<string,NostrEvent>();
  const start=vi.fn<RequestIO["start"]>(async(w,note)=>{
    note(ticket);
    return {answered:true,ok:true,why:"",content:{kind:w.target!.kind,session}};
  });
  const publish=vi.fn(async(e:NostrEvent)=>{relay.set(e.tags[0]![1]!,e);return true;});
  const io:RequestIO={owner,current:()=>true,now:()=>123000,ready:()=>true,lookup:()=>undefined,
    store:{get length(){return device.size;},key:i=>[...device.keys()][i]??null,
      getItem:k=>device.get(k)??null,setItem:(k,v)=>void device.set(k,v)},
    exclusive:async(_key,work)=>work(),changed:()=>{},vault:async()=>vault,
    start,publish,fetch:async()=>[...relay.values()]};
  return {io,start,publish,device,relay,b:requestBook(io)};
}

it("keeps the exact words sealed before the first write and recovers a lost relay acknowledgement",async()=>{
  const {b,start,device,relay,io,publish}=fixture();
  publish.mockImplementationOnce(async e=>{relay.set(e.tags[0]![1]!,e);return false;});
  const id=await b.add(words,target);
  await b.flush(id);
  expect(start).not.toHaveBeenCalled();
  expect(b.rows.get(id)?.pending).toBe(true);
  for (const values of [device.values(),relay.values()]) {
    const raw=JSON.stringify([...values]);
    expect(raw).not.toContain("shed");
    expect(raw).not.toContain(target.host);
  }
  const next=requestBook(io);
  await next.restore();
  expect(next.rows.get(id)?.wish.words).toBe(words);
  await next.pull();
  await next.flush(id);
  await next.flush(id);
  expect(start).toHaveBeenCalledTimes(1);
  expect(next.rows.get(id)?.wish.session).toBe(session);
  expect(relay.size).toBe(1);
  expect(publish).toHaveBeenCalledTimes(2);
});

it("only the sending device can dispatch, even when another one sees the queue first",async()=>{
  const {io,b,relay,start}=fixture();
  io.ready=()=>false;
  const id=await b.add(words,target);
  await b.flush(id);
  const phone=fixture();
  phone.io.fetch=async()=>[...relay.values()];
  await phone.b.pull();
  await phone.b.flush(id);
  expect(phone.start).not.toHaveBeenCalled();
  expect(phone.b.rows.get(id)?.wish.words).toEqual(words);
  io.ready=()=>true;
  await b.flush(id);
  expect(start).toHaveBeenCalledTimes(1);
  await phone.b.pull();
  expect(phone.b.rows.get(id)?.wish.session).toBe(session);
  await phone.b.done(phone.b.rows.get(id)!);
  await phone.b.flush(id);
  io.fetch=async()=>[...phone.relay.values()];
  await b.pull();
  expect(b.rows.get(id)?.wish.phase).toBe("done");
  await b.done(b.rows.get(id)!);
  await b.flush(id);
  expect(b.rows.get(id)?.wish.phase).toBe("linked");
  expect(start).toHaveBeenCalledTimes(1);
});

it("after a missing runner answer looks up the signed receipt but never starts twice",async()=>{
  const {b,start,io}=fixture();
  start.mockImplementationOnce(async(_,note)=>{note(ticket);throw Error("connection dropped");});
  const id=await b.add(words,target);
  await expect(b.flush(id)).rejects.toThrow();
  const next=requestBook(io);
  await next.restore();
  await next.flush(id);
  expect(next.rows.get(id)?.wish.phase).toBe("checking");
  io.lookup=(t,id)=>id===ticket && t.host===target.host ? session : undefined;
  await next.flush(id);
  expect(next.rows.get(id)?.wish.session).toBe(session);
  expect(start).toHaveBeenCalledTimes(1);
});

it("asks for the project in the row and disallows a stale second choice",async()=>{
  const {b,start}=fixture();
  const id=await b.add(words);
  await b.flush(id);
  const first=b.rows.get(id)!;
  expect(groupOf(first.wish)).toBe("Needs you");
  expect(start).not.toHaveBeenCalled();
  await b.choose(first,{...target,kind:"claude"});
  await expect(b.choose(first,target)).rejects.toThrow();
  await b.flush(id);
  expect(start.mock.calls[0]?.[0].target?.kind).toBe("claude");
  expect(start).toHaveBeenCalledTimes(1);
});

it("a tab with an old saved queue cannot start again after the original tab",async()=>{
  const {b,start,io}=fixture();
  const id=await b.add(words,target);
  const other=requestBook(io);
  await other.restore();
  await b.flush(id);
  await other.flush(id);
  expect(start).toHaveBeenCalledTimes(1);
});

it("losing sign-in or device storage before dispatch never starts the request",async()=>{
  const {b,start,io,publish}=fixture();
  const id=await b.add(words,target);
  publish.mockImplementationOnce(async()=>{io.current=()=>false;return true;});
  await expect(b.flush(id)).rejects.toThrow();
  io.current=()=>true;
  io.store.setItem=()=>{throw Error("full");};
  await expect(b.flush(id)).rejects.toThrow();
  expect(start).not.toHaveBeenCalled();
});

it("rejects edited ciphertext and notes from other accounts before opening them",async()=>{
  const {b,io,relay}=fixture();
  const id=await b.add(words);
  await b.flush(id);
  const note=[...relay.values()][0]!;
  const open=vi.fn(vault.open);
  io.vault=async()=>({...vault,open});
  io.fetch=async()=>[{...note,content:note.content+"x"},{...note,pubkey:target.host}];
  const fresh=requestBook(io);
  await fresh.pull();
  expect(fresh.rows.size).toBe(0);
  expect(open).not.toHaveBeenCalled();
});

it("never infers done from silence, idle, a stopped turn or an offline host",async()=>{
  const {b}=fixture();
  const id=await b.add(words,target);
  await b.flush(id);
  const w=b.rows.get(id)!.wish;
  for (const state of ["idle","unknown","stopped","asks","working"]) {
    const s=readSession({id:session,kind:"codex",state,updated:123})!;
    expect(groupOf(w,s,true)).toBe("Working");
    expect(groupOf(w,s)).toBe(["working","unknown"].includes(state)?"Working":"Needs you");
    expect(groupOf(w)).toBe("Working");
  }
});

it("stays queued if the computer goes away while the signer is working",async()=>{
  const {b,io,start,publish}=fixture();
  const id=await b.add(words,target);
  let online=true;
  io.ready=()=>online;
  io.vault=async()=>({...vault,sign:async t=>{online=false;return vault.sign(t);}});
  await b.flush(id);
  expect(b.rows.get(id)?.wish.phase).toBe("queued");
  expect(start).not.toHaveBeenCalled();
  io.vault=async()=>vault;
  online=true;
  await b.flush(id);
  expect(start).toHaveBeenCalledTimes(1);
  for (let i=0;i<20;i++) await b.flush(id);
  expect(publish).toHaveBeenCalledTimes(2);
});

it("accepts an explicit version check only after marking finished",async()=>{
  const {b}=fixture();
  const id=await b.add(words,target);
  await b.flush(id);
  const row=()=>b.rows.get(id)!;
  expect(()=>b.finished(row(),"abc")).toThrow();
  await b.finished(row());
  expect(row().wish.verifiedVersion).toBeUndefined();
  await b.finished(row(),"abc");
  expect(row().wish.verifiedVersion).toBe("abc");
  await b.done(row());
  await b.done(row());
  expect(row().wish.verifiedVersion).toBeUndefined();
});

it("keeps a refusal visible and accepts a manual link without a second start",async()=>{
  const {b,start}=fixture();
  start.mockResolvedValueOnce({answered:true,ok:false,why:"Project unavailable",content:{}});
  const id=await b.add(words,target);
  await b.flush(id);
  const row=b.rows.get(id)!;
  expect(row.wish.declined).toBe("Project unavailable");
  expect(groupOf(row.wish,null,false,true,123001)).toBe("Needs you");
  await b.flush(id);
  await b.link(row,session);
  await b.flush(id);
  expect(b.rows.get(id)?.wish.session).toBe(session);
  expect(start).toHaveBeenCalledTimes(1);
});

it("waits through a disconnect during the main check and times from dispatch",async()=>{
  const {b,io,start}=fixture();
  const id=await b.add(words,target);
  let online=true, clock=123000;
  io.ready=()=>online;
  io.newestMain=async()=>{online=false;return true;};
  await b.flush(id);
  expect(groupOf(b.rows.get(id)!.wish,null,true)).toBe("Next");
  expect(start).not.toHaveBeenCalled();
  online=true;
  io.newestMain=async()=>true;
  clock+=100000;
  io.now=()=>clock;
  const resumed=requestBook(io);
  await resumed.restore();
  start.mockImplementationOnce(async(w,_,main)=>{
    expect(main).toBe(true);
    expect(groupOf(w,null,false,true,clock+44999)).toBe("Working");
    expect(groupOf(w,null,false,true,clock+45000)).toBe("Needs you");
    expect(groupOf(w,null,true,true,clock+49000)).toBe("Working");
    clock+=50000;
    return {answered:true,ok:true,why:"",content:{session}};
  });
  await resumed.flush(id);
  expect(resumed.rows.get(id)?.wish.session).toBe(session);
  expect(start).toHaveBeenCalledTimes(1);
});

it("keeps an initial list sealed, ordered and dormant across a repeat, another device and a restart",async()=>{
  const desk=fixture(), phone=fixture();
  const list="Open the door\r\nfrom inside.\r\n \r\nAdd a latch.\r\n\r\nAdd a latch.";
  await desk.b.bringIn(list);
  await desk.b.bringIn(list);
  const ids=[...desk.b.rows.keys()];
  expect(ids).toHaveLength(3);
  expect([...desk.b.rows.values()].map(r=>r.wish.words)).toEqual(["Open the door\nfrom inside.","Add a latch.","Add a latch."]);
  for (const id of ids) await desk.b.flush(id);
  expect(desk.start).not.toHaveBeenCalled();
  expect(JSON.stringify([...desk.relay.values()])).not.toContain("latch");
  phone.io.now=()=>125000;
  const second=requestBook(phone.io);
  await second.bringIn(list);
  expect([...second.rows.keys()]).toEqual(ids);
  phone.io.fetch=async()=>[...desk.relay.values()];
  await second.pull();
  for (const id of ids) await second.flush(id);
  expect(phone.start).not.toHaveBeenCalled();
  const restored=requestBook(phone.io);
  await restored.restore();
  const rows=[...restored.rows.values()];
  expect(rows.map(r=>groupOf(r.wish))).toEqual(["Next","Next","Next"]);
  await restored.choose(rows[1]!,target);
  await restored.flush(ids[1]!);
  await restored.bringIn(list);
  expect(restored.rows.get(ids[1]!)?.wish.session).toBe(session);
  expect(phone.start).toHaveBeenCalledTimes(1);
  expect(phone.start.mock.calls[0]![0].words).toBe("Add a latch.");
  expect(restored.rows.size).toBe(3);
  desk.io.fetch=async()=>[...phone.relay.values()];
  await desk.b.pull();
  expect(desk.b.rows.get(ids[1]!)?.wish.session).toBe(session);
  await expect(restored.bringIn("Different list")).rejects.toThrow();
});

it("resumes a partial list without dispatching and rejects unsupported permissions",async()=>{
  const {b,io,start}=fixture();
  const write=io.store.setItem;
  io.store.setItem=(k,v)=>{if (b.rows.size===1) throw Error("full"); write(k,v);};
  await expect(b.bringIn("a\n\nb")).rejects.toThrow();
  io.store.setItem=write;
  await b.bringIn("a\n\nb");
  expect(b.rows.size).toBe(2);
  const first=[...b.rows.values()][0]!;
  for (const autonomy of ["plan","auto"] as const) {
    await expect(b.choose(first,{...target,autonomy} as Destination)).rejects.toThrow();
  }
  expect(start).not.toHaveBeenCalled();
});

it("refreshes a stale Start on a second device before it can queue an imported request",async()=>{
  const desk=fixture(), phone=fixture();
  await desk.b.bringIn("Make the shed door open inward.");
  const row=[...desk.b.rows.values()][0]!;
  await desk.b.flush(row.wish.id);
  phone.io.fetch=async()=>[...desk.relay.values()];
  await phone.b.pull();
  const stale=phone.b.rows.get(row.wish.id)!;
  await desk.b.choose(row,target);
  await desk.b.flush(row.wish.id);
  await expect(phone.b.choose(stale,target)).rejects.toThrow();
  await phone.b.flush(row.wish.id);
  expect(phone.b.rows.get(row.wish.id)?.wish.session).toBe(session);
  expect(desk.start).toHaveBeenCalledTimes(1);
  expect(phone.start).not.toHaveBeenCalled();
});

it("a missing choice on another device stays under Next without an alert",async()=>{
  const desk=fixture(), phone=fixture();
  const id=await desk.b.add(words);
  await desk.b.flush(id);
  phone.io.fetch=async()=>[...desk.relay.values()];
  await phone.b.pull();
  const row=phone.b.rows.get(id)!;
  expect(groupOf(row.wish,null,false,row.local)).toBe("Next");
  await expect(phone.b.choose(row,target)).rejects.toThrow();
  expect(phone.start).not.toHaveBeenCalled();
});
