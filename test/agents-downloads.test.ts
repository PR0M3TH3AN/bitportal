import {expect,it,vi} from "vitest";
import {exportActions,fileOffer,receiveExport,rasterType} from "../src/agents/downloads.js";
import {hashOf} from "../src/agents/attachments.js";
import type { Agents } from "../src/shared/agents.js";

const id="a".repeat(32),transfer="b".repeat(32),session="saved";
const offer={id,name:"Prototype.html"};
it("only parses safe export handles, never a path or URL",()=>{
  expect(fileOffer("agent-file:"+id+"/Prototype.html")).toEqual(offer);
  expect(fileOffer("agent-file:"+id+"/Design%20review.pdf")?.name).toBe("Design review.pdf");
  for (const value of ["../design.pdf","%2E%2E%2Fdesign.pdf","foo%5Cfile.zip",".ssh","x%00.pdf","bad%","foo.exe","a.zip?x"]) {
    expect(fileOffer("agent-file:"+id+"/"+value)).toBeUndefined();
  }
  for(const value of ["file:///tmp/local.html","https://example.org/design.pdf","agent-file:123/a.zip"])
    expect(fileOffer(value)).toBeUndefined();
});

async function fixture(mode:string) {
  const data=new TextEncoder().encode("<script>bad()</script>");
  const raw=crypto.getRandomValues(new Uint8Array(32));
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const key=await crypto.subtle.importKey("raw",raw,"AES-GCM",false,["encrypt"]);
  const body=new Uint8Array(data.length+28);
  body.set(iv);
  body.set(new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv},key,data)),12);
  const hash=await hashOf(body.buffer);
  const file={...offer,transfer,size:data.length,sha256:await hashOf(data.buffer),part:0,total:1,
    hash,key:Array.from(raw,b=>b.toString(16).padStart(2,"0")).join(""),expires:Math.floor(Date.now()/1000)+3600};
  if(mode==="expired")file.expires=1;
  if(mode==="name")file.name="other.html";
  if(mode==="digest")file.sha256="1".repeat(64);
  if(mode==="corrupt")body[12]^=1;
  if(mode==="oversize")file.size=32000001;
  if(mode==="order")file.part=1;
  const asks:Record<string,unknown>[]=[];
  let paired=true,visible=true,reads=0;
  const result=receiveExport(session,offer,async payload=>{
    asks.push(payload);
    if(mode==="unpair") paired=false;
    if(mode==="cancel") visible=false;
    return {answered:true,ok:true,why:"",content:payload.ack ? {done:mode!=="cleanup"} : {file}};
  },()=>paired,()=>visible,()=>{},async(url,init)=>{
    expect(url).toBe("https://blossom.bitblocks.network/"+hash);
    expect(init).toMatchObject({credentials:"omit",redirect:"error",cache:"no-store"});
    reads++;
    return new Response(body,{headers:{"Content-Length":String(body.length)}});
  });
  return {asks,result,hash,reads:()=>reads};
}
it("requires acknowledgement and offers the original bytes as an inert file",async()=>{
  const {result,asks,hash}=await fixture("ok");
  const file=await result;
  expect(file.type).toBe("application/octet-stream");
  expect(file.name).toBe(offer.name);
  expect(await file.text()).toBe("<script>bad()</script>");
  expect(asks).toEqual([{id,session},{id,session,transfer,ack:hash}]);
});
it.each(["name","order","expired","oversize","corrupt","digest","cancel","unpair","cleanup"])("fails closed on %s",async mode=>{
  const {result,asks,hash,reads}=await fixture(mode);
  await expect(result).rejects.toThrow();
  if(!["digest","corrupt","cleanup"].includes(mode))expect(reads()).toBe(0);
  if(mode==="unpair")expect(asks).toEqual([{id,session}]);
  else expect(asks.at(-1)).toEqual({id,session,transfer,ack:hash,cancel:true});
});

it("keeps a started headset request ahead of new links, then withdraws it on cancellation", async () => {
  let finish!:()=>void;
  const host="laptop",owner="visitor";
  const calls:unknown[]=[];
  const agents={
    computers:()=>[{host:{pubkey:host,owner}}],session:()=>({}),
    ask:async (_h:unknown,_verb:string,payload:unknown)=>{
      calls.push(payload);
      await new Promise<void>(done=>{finish=done;});
      return {answered:true,ok:false,why:"File unavailable"};
    },
  } as unknown as Agents;
  const files=exportActions(agents,owner,host,session,()=>true);
  const original=files.headset("[HTML](agent-file:"+id+"/Prototype.html)").get(id)!;
  original.press();
  const incoming=Array.from({length:15},(_,i)=>"[PDF](agent-file:"+String(i).padStart(32,"0")+"/Design.pdf)").join("\n");
  const controls=files.headset(incoming);
  expect(controls.size).toBe(12);
  expect(controls.get(id)).toBe(original);
  expect(original.label).toContain("Cancel");
  original.press();
  finish();
  await vi.waitFor(()=>expect(files.headset(incoming).has(id)).toBe(false));
  expect(calls).toEqual([{session,id}]);
});

it("only previews raster signatures that match the exported filename",()=>{
  for (const [name,mime,head] of [
    ["landforms.preview.PNG","image/png",[137,80,78,71,13,10,26,10]],
    ["landforms.jpg","image/jpeg",[255,216,255]],
    ["photo.jpeg","image/jpeg",[255,216,255]],
    ["loop.gif","image/gif",[71,73,70,56,57,97]],
    ["sample.webp","image/webp",[82,73,70,70,9,0,0,0,87,69,66,80]]
  ] as const) {
    expect(rasterType(name,new Uint8Array(head))).toBe(mime);
    expect(rasterType("gallery.html",new Uint8Array(head))).toBeUndefined();
    expect(rasterType(name,new TextEncoder().encode("<svg onload='alert()'>"))).toBeUndefined();
    expect(rasterType(name,new Uint8Array())).toBeUndefined();
  }
});
