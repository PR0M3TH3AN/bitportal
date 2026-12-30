import { expect, it, vi } from "vitest";
import type { PanelAsk, PanelAnswer } from "nswp-sdk/ui";
import { panelFields, writingRoom } from "../src/walk/agentsPanel";
import { liveWords } from "../src/agents/land-words";
import { askAgent, menuInUse } from "../src/walk/menu-ask";

const question = {title:"Message",value:"",multiline:true,maxLength:4000};
function setup() {
  let owner="me", front="wall", visible=true;
  const drafts:Record<string,string>={wall:"",gate:""};
  let asked:PanelAsk, finish!:(answer:PanelAnswer|null)=>void;
  const kit={ask:vi.fn((o:PanelAsk)=>new Promise<PanelAnswer|null>(done=>{asked=o;finish=done;}))};
  const fallback=vi.fn(async()=>"plain");
  const fields=panelFields(fallback,()=>owner);
  const accept=vi.fn();
  function begin(message=true,integrated=true) {
    return fields.write(integrated?kit:undefined,()=>{
      if(!visible) return;
      const key=front, merge=liveWords();
      return {question:{...question,value:drafts[key]},who:owner,accept,
        land:message?(was:string,text:string,cancel:boolean)=>{
          drafts[key]=merge(drafts[key],was,text,false,cancel).words;
        }:undefined};
    });
  }
  return {begin,kit,drafts,accept,fallback,letter:(s:string)=>asked.onText!(s),end:(answer:PanelAnswer|null)=>finish(answer),
    away:()=>{visible=false;fields.leave();}, switchChat:()=>{front="gate";}, switchUser:()=>{owner="other";}};
}

it("lands each letter once and Done never submits",async()=>{
  const x=setup(), writing=x.begin();
  for(const s of ["a","ab","abc"]) { x.letter(s); expect(x.drafts.wall).toBe(s); }
  x.end({text:"abc",by:"done"}); await writing;
  expect(x.drafts.wall).toBe("abc");
  expect(x.accept).not.toHaveBeenCalled();
  expect(x.fallback).not.toHaveBeenCalled();
});
it("keeps an unfinished message in its own chat even after the panel leaves",async()=>{
  const x=setup(), writing=x.begin();
  x.letter("a"); x.switchChat(); x.letter("ab"); x.away(); x.end({text:"abc",by:"left"}); await writing;
  expect(x.drafts).toEqual({wall:"abc",gate:""});
});
it("undoes live changes on explicit cancel, preserving independent edits",async()=>{
  const x=setup(); x.drafts.wall="old";
  const writing=x.begin(); x.letter("new"); x.end(null); await writing;
  expect(x.drafts.wall).toBe("old");
  const next=x.begin(); x.letter("a"); x.drafts.wall="phone"; x.letter("ab"); x.letter("abc");
  expect(x.drafts.wall).toBe("phone\n\nabc");
  x.end(null); await next; expect(x.drafts.wall).toBe("phone");
});
it("does not write into another account",async()=>{
  const x=setup(), writing=x.begin();
  x.switchUser(); x.letter("a"); x.end({text:"abc",by:"left"}); await writing;
  expect(x.drafts.wall).toBe("");
});
it("waits for the first answer before reading the next field and only accepts Done there",async()=>{
  const x=setup(), first=x.begin(), second=x.begin(false);
  expect(x.kit.ask).toHaveBeenCalledTimes(1);
  x.end({text:"one",by:"left"}); await first;
  expect(x.kit.ask.mock.calls[1][0].value).toBe("one");
  x.end({text:"half",by:"left"}); await second;
  expect(x.accept).not.toHaveBeenCalled();
  const third=x.begin(false); x.end({text:"two",by:"done"}); await third;
  expect(x.accept).toHaveBeenCalledWith("two");
  await x.begin(true,false); expect(x.drafts.wall).toBe("plain");
});
it("returns the sticks while lowered, with no change to the writing or its room",async()=>{
  const x=setup(), writing=x.begin(), menu={open:true,lowered:false};
  const record={scrollHeight:700,scrollTop:91}, groups={scrollTop:18};
  const room=writingRoom(record,groups,vi.fn());
  room(240); expect(record.scrollTop).toBe(700);
  x.letter("a"); menu.lowered=true; expect(menuInUse(menu)).toBe(false);
  menu.lowered=false; expect(menuInUse(menu)).toBe(true);
  room(165); x.letter("ab"); groups.scrollTop=66; record.scrollTop=150;
  room(null); expect([record.scrollTop,groups.scrollTop]).toEqual([91,18]);
  x.end({text:"abc",by:"done"}); await writing; expect(x.drafts.wall).toBe("abc");
});
it("asks plain rows on the wrist too, falling back only for a put-away menu",async()=>{
  const fallback=vi.fn(async()=>"plain");
  for(const by of ["done","left"] as const)
    expect(await askAgent({ask:async()=>({text:"edit",by})},fallback,question)).toBe(by==="done"?"edit":null);
  expect(await askAgent({ask:async()=>null},fallback,question)).toBeNull();
  expect(fallback).not.toHaveBeenCalled();
  expect(await askAgent({ask:()=>null},fallback,question)).toBe("plain");
});

it("warns of an intervening clear during typing and does not restore the cleared draft on cancel",()=>{
  const merge=liveWords();
  expect(merge("move","move","move a").words).toBe("move a");
  expect(merge("","move a","move an").notice).toMatch(/sent or cleared/);
  expect(merge("move an","move an","move",false,true).words).toBe("");
});
