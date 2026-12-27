import type { Agents, HostView } from "./agents.js";
import type { AgentSession } from "./agents-format.js";
import { projects, unavailable } from "./agents-launch-options.js";

const phases=["proposal","asked","started","stopping","uncertain","finished","failed","busy","stopped","expired","released"] as const;
type Phase=typeof phases[number];
export interface ReaderSummary {id:string; phase:Phase; busy:boolean}
export interface Reader extends ReaderSummary {
  kind:"claude"|"codex"; turn:string; question:string; target?:string; folder?:string;
  answer?:string; late:boolean; shared:boolean; reset?:number;
}
export type ReaderChoice={target:string;name:string;folder:string;paired:number};
export type ReaderAction="start"|"stop"|"detach"|"retry";
const key=(s:unknown):s is string=>typeof s==="string" && /^[0-9a-f]{64}$/.test(s);
const line=(s:unknown,max:number):s is string=>typeof s==="string" && !!s && s.length<=max &&
  s===s.trim() && !/[\p{C}\p{Zl}\p{Zp}]/u.test(s);

export function readerSummary(value:unknown):ReaderSummary|undefined {
  const r=value as Reader;
  if (typeof r?.id!=="string" || !/^[0-9a-f]{32}$/.test(r.id) || !phases.includes(r.phase)) return;
  return {id:r.id,phase:r.phase,busy:["asked","started","stopping","uncertain"].includes(r.phase)};
}
export function readReader(value:unknown):Reader|undefined {
  const r=value as Reader, summary=readerSummary(r);
  if (!summary || !line(r.turn,128) || !line(r.question,400) || !["claude","codex"].includes(r.kind)) return;
  if (r.phase!=="proposal" && (!key(r.target) || !line(r.folder,512))) return;
  if (r.phase==="finished" && (typeof r.answer!=="string" || !r.answer.trim() || r.answer.length>4000)) return;
  return {...summary,kind:r.kind,turn:r.turn,question:r.question,late:r.late===true,shared:r.shared===true,
    ...(r.phase==="finished" ? {answer:r.answer} : {}),target:r.target,folder:r.folder,
    reset:Number.isSafeInteger(r.reset) ? r.reset : undefined};
}

export function choices(views:readonly HostView[],host:string,s:AgentSession,r:Reader,now:number) {
  const lead=views.find(v=>v.host.pubkey===host);
  if (!lead?.readers || !lead.state || lead.silent || lead.trouble || s.kind!==r.kind || r.phase!=="proposal") return [];
  const source=lead.resources?.projects?.find(p=>p.folder===s.folder);
  const project=source?.of ?? s.folder.split("/").at(-1)?.replace(/-[0-9a-f]{8}$/i,"");
  const options:ReaderChoice[]=[];
  for (const v of views) {
    const target=v.host.pubkey, local=target===host;
    if (!v.readers || !v.state || !v.heardAt || v.heardAt>now || v.host.owner!==lead.host.owner || unavailable(v,now) ||
        !local && r.reset) continue;
    const folders=projects(v).filter(p=>local ? p.folder===s.folder : p.name===project && p.group!=="copy");
    if (local && !folders.length && s.folder.startsWith("/") && s.folder.length<300 && !s.folder.endsWith("…"))
      folders.push({folder:s.folder,name:"",label:"",group:"copy"});
    for (const p of folders) if (line(p.folder,512) && p.folder.startsWith("/"))
      options.push({target,folder:p.folder,name:v.host.name,paired:v.host.addedAt});
  }
  return options.sort((a,b)=>Number(a.target===host)-Number(b.target===host));
}
export const resetWords=(at:number)=>"Helpers can start again at "+
  new Date(at*1000).toLocaleTimeString(undefined,{hour:"numeric",minute:"2-digit"})+".";
/** The mark an agent ends its reply with is for its computer. A person reads what it means. */
export const plainAsk=(words:string)=>words.replace(/(^|\n)BITAGENTS_HELPER: (?=[^\n]+\s*$)/u,"$1Question for a helper: ");
/** Short: it stands in a thread's row, in place of its state. */
export const helperLabel=(r:ReaderSummary)=>r.phase==="proposal" ? "Helper offered" :
  r.phase==="finished" ? "Helper answered" : r.busy ? "Helper · "+(r.phase==="started" ? "reading" : "waiting") :
  r.phase==="expired" ? "No answer" : r.phase==="released" ? "Stopped waiting" : r.phase==="busy" ? "Computer busy" :
  r.phase==="stopped" ? "Helper stopped" : "Helper failed";

export function helperCard(a:Agents,refresh:()=>void,say:(words:string)=>void,now=Date.now) {
  let selected:ReaderChoice|undefined, last="", pending="",note="";
  return (host:string,session:string,live:()=>boolean)=>{
    const r=a.detail?.(host,session)?.helper, s=a.session(host,session);
    const lines:string[]=[],buttons:{label:string;press:()=>void}[]=[];
    if (!r || !s || r.kind!==s.kind || !a.reader) return {lines,buttons};
    const views=a.computers(), items=choices(views,host,s,r,now());
    const about=host+session+r.id+r.phase;
    if (last!==about) { last=about;selected=undefined;note=""; }
    const current=()=>live() && a.detail?.(host,session)?.helper?.id===r.id && last===about;
    const button=(label:string,run:()=>void)=>buttons.push({label,press:()=>{if (current() && pending!==about) run();}});
    const act=async(op:ReaderAction,pick?:ReaderChoice)=>{
      pending=about;
      refresh();
      try {
        const words=await a.reader!(host,session,r,op,pick);
        if (current()) { note=words; say(words); }
      } finally { if (pending===about) pending="";refresh(); }
    };
    const check=()=>{void a.open(host,session); if (r.phase==="proposal") void a.refreshCompute?.();};
    const provider=r.kind==="claude" ? "Claude" : "Codex";
    const pick=selected ?? items.find(x=>x.target===r.target && x.folder===r.folder) ?? items[0];
    const name=views.find(v=>v.host.pubkey===r.target)?.host.name ?? "That computer";
    lines.push(provider+" helper · Read only",r.question);
    if (r.phase==="proposal") {
      if (r.reset) button("Look again",check);
      if (r.reset) lines.push(resetWords(r.reset));
      lines.push("Read the question first. Part of it may come from a file or web page.");
      if (pick) {
        lines.push(pick.name+" · "+pick.folder);
        if (items.some(x=>sameChoice(x,pick)) && ["idle","stopped"].includes(s.state))
          button("Start helper",()=>void act("start",pick));
        else {lines.push("Check the computer and lead chat.");button("Look again",check);}
        if (items.length>1 || items.length===1 && !sameChoice(items[0],pick))
          button("Change computer",()=>{selected=items[(items.findIndex(x=>sameChoice(x,pick))+1)%items.length];refresh();});
      } else if (!r.reset) {lines.push("Waiting for a computer with this project.");button("Look again",check);}
    } else {
      lines.push(name+" · "+r.folder);
      if (r.answer) {
        lines.push("Helper’s answer",r.answer);
        if (!r.shared) lines.push("Your next message sends this answer along.");
      } else if (r.busy) {
        lines.push(r.late ? name+" hasn't answered." : r.phase==="stopping" ? "Stopping…" : r.phase==="asked" ? "Asked" : "Reading…");
        if (r.phase!=="stopping" && r.phase!=="uncertain" && !a.detail?.(host,session)?.stopTurn) button("Stop",()=>void act("stop"));
        if (r.late || r.phase==="uncertain") {
          button("Look again",check);
          button("Stop waiting",()=>void act("detach"));
        }
      } else {
        lines.push(r.phase==="expired" ? name+" didn't answer." : r.phase==="busy" ? name+" is busy." :
          r.phase==="failed" ? "The helper couldn't finish." : helperLabel(r));
        if (["busy","failed","expired","released"].includes(r.phase)) button("Ask again",()=>void act("retry"));
      }
    }
    if (pending===about) {lines.push("Checking…");buttons.length=0;}
    else if (note) lines.push(note);
    return {lines,buttons};
  };
}
export const sameChoice=(a:ReaderChoice,b:ReaderChoice)=>a.target===b.target && a.folder===b.folder && a.name===b.name && a.paired===b.paired;
