import { expect, it, vi } from "vitest";
import { buildCommand } from "../src/shared/agents-format.js";
import { readRoster } from "../src/shared/agent-roster.js";
import type { Agents } from "../src/shared/agents.js";
import { sessionAccess, listNames } from "../src/agents/session-access.js";
it("says which computers have yet to confirm session access",()=>{
  expect(listNames([["Desktop",true],["Laptop",false],["Studio",undefined]])).toBe("Desktop · trusted / Laptop · off / Studio · unconfirmed, check again when online");
});
it("the access choice names a specific computer and agent and leaves private details out of tags",()=>{
  const from="a".repeat(64),to="b".repeat(64),agent="c".repeat(64);
  const content={op:"allow",agent,revision:"",roster:"r1"};
  const event=buildCommand({from,to,verb:"session-access",content,now:100,nonce:"d".repeat(32)});
  expect(JSON.parse(event!.content)).toEqual(content);
  expect(event!.tags).toContainEqual(["p",to]);
  expect(event!.tags).toContainEqual(["verb","session-access"]);
  expect(JSON.stringify(event!.tags)).not.toContain(agent);
});

vi.mock("../src/shared/agent-roster.js",()=>({readRoster:vi.fn()}));

it("one trust choice covers responding runners and an offline machine stays unconfirmed",async()=>{
  const elements:Box[]=[];
  class Box {
    textContent="";
    value="";
    isConnected=true;
    onclick?:()=>Promise<void>;
    add(option:{value:string}) { if (!this.value) this.value=option.value; }
    append() {}
    setAttribute() {}
    replaceChildren() {}
  }
  vi.stubGlobal("document",{createElement:()=>{const el=new Box(); elements.push(el); return el;}});
  vi.stubGlobal("Option",class {constructor(public label:string,public value:string){}});
  try {
    const computers=["Laptop","Desktop","Sleeping"];
    const roster={id:"one",tags:[["p","builder","agent","Builder"],...computers.map(k=>["p",k,"runner"])]};
    vi.mocked(readRoster).mockResolvedValue(roster as Awaited<ReturnType<typeof readRoster>>);
    const trusted=new Set<string>();
    const changes:string[]=[];
    const agents={
      computers:()=>computers.map(name=>({host:{name,pubkey:name}})),
      ask:async(host:{name:string},verb:string,content:{op:string,agent:string})=>{
        if (host.name==="Sleeping") return {ok:false};
        if (content.op!=="check") {
          changes.push([verb,content.op,content.agent,host.name].join("/"));
          if (content.op==="allow") trusted.add(host.name);
          else trusted.delete(host.name);
        }
        return {ok:true,content:{enabled:trusted.has(host.name),revision:"a"}};
      }
    } as unknown as Agents;
    sessionAccess(agents,()=>"owner",{open:true} as HTMLDialogElement);
    const press=async(text:string)=>[...elements].reverse().find(e=>e.textContent===text)!.onclick!();
    await press("Check session access");
    expect(changes).toEqual([]);
    await press("Trust on responding computers");
    expect(changes).toEqual(["session-access/allow/builder/Laptop","session-access/allow/builder/Desktop"]);
    expect(elements.some(e=>e.textContent.includes("Desktop · trusted") && e.textContent.includes("Sleeping · unconfirmed"))).toBe(true);
    vi.mocked(readRoster).mockResolvedValue({...roster,id:"two"} as Awaited<ReturnType<typeof readRoster>>);
    await press("Remove access on responding computers");
    expect(changes).toHaveLength(2);
    expect(elements.some(e=>e.textContent.includes("Roster changed"))).toBe(true);
  } finally { vi.unstubAllGlobals(); }
});
