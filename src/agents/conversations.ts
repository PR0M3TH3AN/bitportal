import type { Agents } from "../shared/agents.js";
import type { AgentSession } from "../shared/agents-format.js";

type Provider = Pick<Agents,"computers"|"lines"|"open"|"menuSession"|"send"|"asks"|"onChange">;
type Row = { host:string; id:string; kind:AgentSession["kind"]; remote?:string; added:number; state:string };
const same = (a:Row, b:Row) => a.host===b.host && a.id===b.id && a.kind===b.kind &&
  a.remote===b.remote && a.added===b.added;

export function nativeRequest(e:MessageEvent) {
  return e.isTrusted && e.source===null && e.origin==="https://menu.bitbrowser.invalid" &&
    e.data==="conversation/1" && e.ports.length===1;
}

// One ephemeral view, scoped to the current account. Never send keys, labels from prompts or host identifiers.
export function connectConversation(port:MessagePort, agents:Provider, visible:()=>boolean, authorized:()=>string|null) {
  let owner:string|null=null, rows:Row[]=[], selected:Row|undefined;
  let live=true, revision=0, previous="", result="ready";
  let deadline=Date.now()+300000;
  const stop=()=>{
    if(!live) return;
    live=false;
    clearInterval(poll);
    off();
    selected=undefined;
    rows=[];
    port.onmessage=null;
    try { port.postMessage(""); } finally { port.close(); }
  };
  function current(){
    if(!live) return false;
    const now=authorized();
    if(!visible() || (owner && now!==owner) || Date.now()>=deadline) { stop(); return false; }
    owner=now;
    return true;
  }
  function list(){
    const found:Row[]=[];
    if(!owner) return found;
    for(const c of agents.computers()){
      if(c.host.owner!==owner || c.silent || c.trouble) continue;
      const host=c.host.pubkey;
      for(const s of c.state?.sessions ?? []){
        if(agents.menuSession?.(owner,host,s.id)!==s || s.unavailable) continue;
        found.push({host,id:s.id,kind:s.kind,remote:s.remote,added:c.host.addedAt,state:s.state});
        if(found.length===24) return found;
      }
    }
    return found;
  }
  function canSend(r:Row){
    const s=owner && agents.menuSession?.(owner,r.host,r.id);
    return !!s && s.kind===r.kind && s.remote===r.remote && s.state!=="asks" &&
      !agents.asks(r.host,r.id) && s.can.includes("send") && result!=="pending";
  }
  function draw(){
    if(!current()) return;
    const fresh=list(), r=selected;
    if(r && !fresh.some(x=>same(r,x))) return stop();
    const changed=rows.length!==fresh.length || rows.some((x,i)=>!same(x,fresh[i]));
    rows=fresh;
    let data:unknown[];
    if(!r) data=["list",rows.map(x=>[x.kind,x.state])];
    else {
      const lines=agents.lines(r.host,r.id).slice(-64)
        .filter(l=>!l.command && !/bitagentsFile|Private attachment |bitagentsInk/i.test(l.text) && (l.who==="agent" || l.who==="user" || l.who==="you"))
        .slice(-16).map(l=>[l.who,l.text.length>2048?l.text.slice(0,2046).replace(/[\uD800-\uDBFF]$/u,"")+"…":l.text]);
      data=["chat",r.kind,canSend(r),result,lines];
    }
    const signature=JSON.stringify(data);
    if(signature===previous && (!changed || r)) return;
    previous=signature;
    port.postMessage(JSON.stringify([data[0],++revision,...data.slice(1)]));
  }
  const poll=setInterval(draw,500);
  const off=agents.onChange(draw);
  port.onmessage=({data})=>{
    if(!current() || typeof data!=="string" || data.length>12500) return;
    let cmd:unknown;
    try { cmd=JSON.parse(data); } catch { return; }
    draw();
    if(!live || !Array.isArray(cmd) || cmd[1]!==revision || !owner || result==="pending") return;
    const arg:unknown=cmd[2];
    const r=selected;
    if(!r && cmd[0]==="open" && cmd.length===3 && typeof arg==="number" && Number.isInteger(arg) && rows[arg]){
      const target=selected=rows[arg];
      deadline=Date.now()+300000;
      draw();
      if(live) void agents.open(target.host,target.id).catch(stop);
    } else if(r && cmd[0]==="back" && cmd.length===2){
      selected=undefined;
      result="ready";
      draw();
    } else if(r && cmd[0]==="send" && cmd.length===3 && typeof arg==="string" &&
      arg.length<=2000 && arg.trim() && !arg.trim().startsWith("/") &&
      !/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069\p{Cs}]/u.test(arg) && canSend(r)){
      deadline=Date.now()+300000;
      result="pending";
      draw();
      if(!live) return;
      void agents.send(r.host,r.id,arg).then(reply=>reply.ok,()=>false).then(ok=>{
        if(live && selected===r){ result=ok?"accepted":"uncertain"; draw(); }
      });
    }
  };
  draw();
  return stop;
}

export function conversations(agents:Provider, authorized:()=>string|null) {
  let cancel=()=>{};
  const visible=()=>window.top===window && !window.opener && !document.hidden &&
    location.href==="https://portal.bitblocks.network/agents/";
  window.addEventListener("message",e=>{
    if(!visible() || !nativeRequest(e)) return;
    cancel();
    cancel=connectConversation(e.ports[0],agents,visible,authorized);
  });
  document.addEventListener("visibilitychange",()=>{if(!visible()) cancel();});
  window.addEventListener("pagehide",()=>cancel());
  return ()=>cancel();
}
