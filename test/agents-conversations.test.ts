import { expect, it, vi } from "vitest";
import { connectConversation, nativeRequest } from "../src/agents/conversations.js";
import type { Agents } from "../src/shared/agents.js";

const make=()=>{
  const out:string[]=[];
  let authorized:string|null="owner", visible=true, fresh=true, blocked=false;
  const s={kind:"codex",id:"session-key",title:"sensitive",state:"idle",can:["send"],remote:undefined as string|undefined};
  const host={owner:"owner",pubkey:"computer",addedAt:123};
  const port={postMessage:(text:string)=>out.push(text),close:vi.fn()} as unknown as MessagePort;
  const open=vi.fn(async()=>{}), send=vi.fn(async()=>({ok:true,said:""}));
  const a={open,send,onChange:()=>()=>{},computers:()=>[{host,state:{sessions:[s]}}],
    menuSession:()=>fresh?s:null,asks:()=>blocked?{}:null,
    lines:()=>[{who:"user",text:"Private attachment hidden"},{who:"note",text:"tool"},{who:"agent",text:"hello"}]};
  const stop=connectConversation(port,a as unknown as Agents,()=>visible,()=>authorized);
  const press=(...v:unknown[])=>port.onmessage?.({data:JSON.stringify(v)} as MessageEvent);
  return {out,s,host,stop,open,send,press,port,hide:()=>{visible=false;},change:()=>{authorized="other";},
    unlink:()=>{host.addedAt++;},expire:()=>{fresh=false;},block:()=>{blocked=true;}};
};
it("requires the browser's reserved source, one port and an explicit request",()=>{
  const event={origin:"https://menu.bitbrowser.invalid",data:"conversation/1",isTrusted:true,source:null,ports:[{}]};
  expect(nativeRequest(event as unknown as MessageEvent)).toBe(true);
  for(const diff of [{origin:"https://portal.bitblocks.network"},{data:"page-actions/1"},{isTrusted:false},{source:{}},{ports:[]}]){
    expect(nativeRequest({...event,...diff} as unknown as MessageEvent)).toBe(false);
  }
});
it("exposes generic rows, then text only for an explicitly selected session and consumes a press once",async()=>{
  const t=make();
  try{
    expect(t.out).toEqual(['["list",1,[["codex","idle"]]]']);
    t.press("open",1,2);expect(t.open).not.toHaveBeenCalled();
    t.press("open",1,0);expect(t.open).toHaveBeenCalledTimes(1);
    expect(t.out.at(-1)).toBe('["chat",2,"codex",true,"ready",[["agent","hello"]]]');
    for(const value of [" "," /wake","x".repeat(2001),false,"\u0000"]) t.press("send",2,value);
    t.press("send",1,"old");
    expect(t.send).not.toHaveBeenCalled();
    t.press("send",2,"message");t.press("send",2,"message");
    expect(t.send).toHaveBeenCalledTimes(1);
    expect(t.send).toHaveBeenCalledWith("computer","session-key","message");
    await Promise.resolve();await Promise.resolve();
    expect(t.out.at(-1)).toContain("accepted");
    t.press("back",4);expect(t.out.at(-1)).toContain("list");
  }finally{t.stop();}
});
it("withdraws the transcript across access and generation changes",()=>{
  for(const reason of ["expire","unlink","change","hide"] as const){
    const t=make();
    t.press("open",1,0); t[reason](); t.press("send",2,"stale");
    expect(t.send).not.toHaveBeenCalled();expect(t.out.at(-1)).toBe("");expect(t.port.onmessage).toBeNull();
  }
});
it("blocks a changed destination and pending approval",()=>{
  const t=make();t.press("open",1,0);t.block();t.press("send",2,"test");
  expect(t.send).not.toHaveBeenCalled();expect(t.out.at(-1)).toContain("false");
  t.s.remote="new";t.press("send",3,"test");expect(t.out.at(-1)).toBe("");
});
