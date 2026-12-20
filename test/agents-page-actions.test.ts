import { expect, it } from "vitest";
import { fromBrowser, labels } from "../src/agents/page-actions.js";

it("requires the top-level native notification instead of another page or synthetic event", () => {
  const valid = { isTrusted: true, data: "page-actions/1", origin: "https://menu.bitbrowser.invalid", source: null, ports: [{}] };
  expect(fromBrowser(valid as unknown as MessageEvent)).toBe(true);
  for (const change of [{origin:"null"},{source:{}},{data:"pay"},{isTrusted:false},{ports:[]},{ports:[{},{}]}])
    expect(fromBrowser({...valid,...change} as unknown as MessageEvent)).toBe(false);
});
it("exposes only bounded plain labels, never identifiers or previews", () => {
  const rows = Array.from({length:40},() => ({title:"Task\tA\n\u202e", detail:"B".repeat(80), preview:"private", id:"internal", open() { throw Error(); }}));
  const list=labels(rows).split("\n");
  expect(list).toHaveLength(24);
  expect(list[0]).toBe("Task A\t"+"B".repeat(56));
  expect(labels([])).toBe("");
});

import { vi } from "vitest";
import { offer } from "../src/agents/page-actions.js";
import { threadChoices } from "../src/agents/thread-choices.js";
import type { AgentSession } from "../src/shared/agents-format.js";

function port() {
  return { postMessage:vi.fn(), close:vi.fn(), onmessage:null } as unknown as MessagePort;
}
it("withdraws before closing and ignores queued picks after an account round trip or removal", () => {
  for (const reason of ["owner","removed","hidden","valid"]) {
    const p=port();
    const open=vi.fn();
    let current=true;
    const cancel=offer(p,[{title:"Thread",detail:"",open,current:()=>current}],()=>reason!=="hidden" || current);
    const pick=p.onmessage!.bind(p);
    if (reason==="owner") { current=false; cancel(); current=true; }
    if (reason==="removed" || reason==="hidden") current=false;
    pick({data:"0"} as MessageEvent);
    pick({data:"0"} as MessageEvent);
    cancel();
    expect(open).toHaveBeenCalledTimes(reason==="valid"?1:0);
    if (reason!=="valid") {
      expect(p.postMessage).toHaveBeenLastCalledWith("");
      expect(vi.mocked(p.postMessage).mock.invocationCallOrder.at(-1)!).toBeLessThan(vi.mocked(p.close).mock.invocationCallOrder[0]!);
    }
    expect(p.close).toHaveBeenCalledOnce();
  }
});
it("offers only reachable rows, never a prompt, preview, host, id or previous session",()=>{
  const click=vi.fn();
  const row=(id:string,hidden=false,covered=false) => {
    const item={dataset:{thread:id},title:"private title",isConnected:true,click,
      closest:()=>hidden, matches:()=>false, querySelector:()=>null, checkVisibility:()=>true,
      getBoundingClientRect:()=>({width:40,height:50,top:10,left:20,right:60,bottom:60}),
      contains:()=>!covered};
    return item as unknown as HTMLButtonElement;
  };
  const toggle=row("toggle");
  const rows=[row("secret-id",true),row("covered",false,true),row("history"),row("secret-id"),row("secret-id")];
  const groups={querySelectorAll:()=>rows,contains:()=>true} as unknown as HTMLElement;
  let session={kind:"codex",state:"idle",title:"sensitive",preview:"private"} as AgentSession;
  const choices=(expanded=false)=>threadChoices(groups,expanded,toggle,()=>true,k=>k==="history"?null:session);
  vi.stubGlobal("document",{elementFromPoint:()=>({})});
  vi.stubGlobal("innerWidth",600);
  vi.stubGlobal("innerHeight",800);
  try {
    const list=choices();
    expect(labels(list)).toBe("Codex thread 1\tIdle");
    expect(list[0]!.current!()).toBe(true);
    session={...session};
    expect(list[0]!.current!()).toBe(false);
    expect(labels(choices(true))).toBe("Show thread list\tIn BitPortal");
    vi.stubGlobal("innerHeight",40);
    expect(choices()).toEqual([]);
  } finally { vi.unstubAllGlobals(); }
});
