import { olderIn } from "./agents-one-chat.js";
import { plainReply } from "../agents/markdown.js";
import type { UiAction } from "nswp-sdk/ui";
import type { Selection } from "./agents-pane.js";
import type { Agents } from "./agents.js";

// The adjacent chat only fits a few lines. Anchor by message key so an incoming
// reply or another page of older messages doesn't move the text under the reader.
export function xrHistory(a: Agents, refresh: () => void) {
  let cursor: {target:Selection; key:string; page:number} | undefined;
  const clear = () => { cursor=undefined; };
  function rows(id:string,target:Selection): UiAction[] | null {
    const read = (key:string,page=0) => { cursor={target,key,page}; refresh(); };
    if (cursor?.target!==target) return null;
    const messages=target.paneLines();
    const index=messages.findIndex(m=>m.key===cursor!.key);
    const line=messages[index];
    if (!line) { clear(); return null; }
    const text=line.format ? plainReply(line.text) || line.text : line.text;
    const chars=[...text];
    const size=320;
    const pages=Math.max(1,Math.ceil(chars.length/size));
    const page=Math.min(cursor.page,pages-1);
    const result: UiAction[]=[
      {id:id+"-back",icon:"chat",label:"Thread tools",act:()=>{clear();refresh();}},
      {id:id+"-latest",icon:"turn",label:"Latest",act:()=>read(messages.at(-1)!.key)},
    ];
    const before=messages[index-1], after=messages[index+1];
    if (before) result.push({id:id+"-prev",icon:"list",label:"Previous message",act:()=>read(before.key)});
    else if (olderIn(a,target.host,target.session)) result.push({id:id+"-older",icon:"list",label:"Show earlier",
      act:()=>void a.showEarlier(target.host,olderIn(a,target.host,target.session) || target.session)});
    if (after) result.push({id:id+"-next",icon:"list",label:"Next message",act:()=>read(after.key)});
    if (page>0) result.push({id:id+"-up",icon:"list",label:"Previous page",act:()=>read(line.key,page-1)});
    if (page+1<pages) result.push({id:id+"-down",icon:"list",label:"Next page",act:()=>read(line.key,page+1)});
    if (line.showMore && page+1===pages) result.push({id:id+"-rest",icon:"list",label:line.more!,act:line.showMore});
    result.push({id:id+"-who",kind:"line",label:line.who+(pages>1 ? " · "+(page+1)+" / "+pages : ""),act:()=>{}},
      {id:id+"-text",kind:"line",label:chars.slice(page*size,(page+1)*size).join(""),act:()=>{}});
    return result;
  }
  function begin(target:Selection) {
    const line=target.paneLines().at(-1);
    if (line) { cursor={target,key:line.key,page:0}; refresh(); }
  }
  return {clear,rows,begin};
}
