import { expect, it, vi } from "vitest";
import { collectSnapshot, saveSnapshot, splitForDrive } from "../src/agents/backlog-export.js";
import { canReviewBacklog, reviewBacklog } from "../src/shared/session.js";

const OWNER = "a".repeat(64);
const item = { id: "0123456789ab", title: "Arch", area: "Forge", status: "ready", history: [], body: "☀".repeat(3600) };
const entries = Array.from({length: 8}, (_,i) => ({...item, id: "0123456789a" + i}));
const json = (items = entries) => JSON.stringify({v:1,exported:"2026-12-19T11:22:33Z",items});
const active = () => true;
const noop = () => undefined;
const page = async (items = entries) => {
  const bytes = new TextEncoder().encode(json(items));
  const snapshot = Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)), n=>n.toString(16).padStart(2,"0")).join("");
  return async (req: Record<string, unknown>) => {
    const offset = Number(req.offset ?? 0);
    expect(req).toEqual({op:"driveSnapshot", ...(offset ? {snapshot,offset} : {})});
    return {
      answered:true, ok:true, why:"",
      content: {v:1, ok:true, offset, count:items.length, snapshot, size:bytes.length, relays:3, answered:2,
        data:btoa(String.fromCharCode(...bytes.subarray(offset,offset+24*1024)))},
    };
  };
};

it("assembles full descriptions including multibyte text across immutable pages before asking to save", async () => {
  const progress:number[] = [];
  const snapshot = await collectSnapshot(await page(), active, p => progress.push(p));
  expect(progress.length).toBeGreaterThan(2);
  expect(progress.at(-1)).toBe(100);
  expect(snapshot).toMatchObject({ count:8, relays:3, answered:2 });
  const name = await saveSnapshot(OWNER,snapshot,active,async request => {
    expect(Object.keys(request).sort()).toEqual(["bytes","name","op","owner"]);
    expect(request).toMatchObject({op:"export",owner:OWNER,name:"backlog.json"});
    expect(new TextDecoder().decode(request.bytes as Uint8Array)).toBe(json());
    return { saved: { private:true,name:"backlog (2).json",size:snapshot.bytes.length } };
  });
  expect(name).toBe("backlog (2).json");
  expect(snapshot.bytes.every(b=>b===0)).toBe(true);
});

it("refuses a short page, wrong digest, oversized transfer or mismatched counts, offsets and snapshots", async () => {
  const read = await page();
  for (const change of [{offset:1},{count:9},{snapshot:"c".repeat(64)},{size:999_000_000},{data:"abcd"},{answered:1},{v:2}]) {
    await expect(collectSnapshot(async r=>{
      const reply = await read(r);
      return {...reply,content:{...reply.content,...change}};
    },active,noop)).rejects.toThrow();
  }
  await expect(collectSnapshot(async r=>{
    const reply = await read(r);
    return r.offset ? {...reply,content:{...reply.content,snapshot:"c".repeat(64)}} : reply;
  },active,noop)).rejects.toThrow();
  await expect(collectSnapshot(await page([item,item]),active,noop)).rejects.toThrow();
});

it("stops reading immediately on close or account change",async()=>{
  let present = true;
  const read = vi.fn(await page());
  await expect(collectSnapshot(read,()=>present,()=>{present=false;})).rejects.toThrow();
  expect(read).toHaveBeenCalledTimes(1);
  const snapshot = await collectSnapshot(await page([item]),active,noop);
  const review = vi.fn(async ()=>null);
  expect(await saveSnapshot(OWNER,snapshot,()=>false,review)).toBeNull();
  expect(review).not.toHaveBeenCalled();
  expect(snapshot.bytes.every(b=>b===0)).toBe(true);
});

it("accepts only an explicit private Drive receipt of the right size for the current account",async()=>{
  for (const bad of [null,{private:false},{url:"https://example.com"},{size:1},{name:""}]) {
    const snapshot = await collectSnapshot(await page([item]),active,noop);
    expect(await saveSnapshot(OWNER,snapshot,active,async()=>bad && {saved:{name:"backlog.json",size:snapshot.bytes.length,private:true,...bad}})).toBeNull();
    expect(snapshot.bytes.every(b=>b===0)).toBe(true);
  }
  const snapshot = await collectSnapshot(await page([item]),active,noop);
  let present = true;
  expect(await saveSnapshot(OWNER,snapshot,()=>present,async()=>{
    present = false;
    return {saved:{name:"backlog.json",size:snapshot.bytes.length,private:true}};
  })).toBeNull();
  expect(canReviewBacklog(OWNER)).toBe(false);
  expect(await reviewBacklog({op:"export",owner:OWNER,name:"backlog.json",bytes:snapshot.bytes})).toBeNull();
});

it("splits large snapshots between whole items within BitRelay's encrypted upload limit", () => {
  const all = Array.from({length:688}, (_,i)=>({...item,id:i.toString(16).padStart(12,"0"),body:"☀".repeat(1900)}));
  const bytes = new TextEncoder().encode(json(all));
  const parts = splitForDrive({ bytes, count:all.length, at:new Date(), answered:1, relays:1 });
  expect(parts.length).toBeGreaterThan(1);
  expect(bytes.every(b=>b===0)).toBe(true);
  const unpacked = parts.flatMap((p,i)=>{
    expect(p.bytes.length+28).toBeLessThanOrEqual(2_000_000);
    const value = JSON.parse(new TextDecoder().decode(p.bytes));
    expect(value).toMatchObject({v:1,part:i+1,parts:parts.length,total:688});
    return value.items;
  });
  expect(unpacked).toEqual(all);
});
