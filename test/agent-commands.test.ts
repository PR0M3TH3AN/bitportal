import { expect,it,vi } from "vitest";
import { commands,runCommand,slash,type CommandContext } from "../src/shared/agent-commands.js";
import { readSession } from "../src/shared/agents-format.js";

function context(): CommandContext {
  const session=readSession({id:"a4444444-4444-4444-8444-444444444444",kind:"codex",where:"desktop",state:"working",can:["send"]})!;
  return {session,detail:{model:"current",steerTurn:"verified"},writable:true,earlier:true,
    refresh:vi.fn(),previous:vi.fn(),delivery:vi.fn(),select:vi.fn(),refreshUsage:vi.fn()};
}
const names=(c:CommandContext)=>commands(c).items.map(i=>i.name);

it("binds Steer to the current Codex turn and checks availability again on selection",()=>{
  const c=context();
  expect(commands(c).title).toContain("Codex Desktop · current");
  expect(names(c)).toContain("/usage refresh");
  runCommand(commands(c),"/steer");
  expect(c.delivery).toHaveBeenCalledWith("verified");
  for (const change of [{attachment:true},{model:"x"},{writable:false},{detail:{}}]) {
    expect(runCommand(commands({...c,...change}),"/steer").ok).toBe(false);
  }
  expect(c.delivery).toHaveBeenCalledTimes(1);
  runCommand(commands(c),"/queue");
  expect(c.delivery).toHaveBeenLastCalledWith("");
});
it("offers only models reported for this thread and never claims Codex capabilities in Claude",()=>{
  const c=context();
  c.session={...c.session,kind:"claude",where:"saved"};
  c.detail={model:"small",models:["small","large","large"]};
  expect(names(c)).not.toContain("/steer");
  expect(names(c)).not.toContain("/usage refresh");
  expect(names(c).filter(x=>x.startsWith("/model "))).toEqual(["/model small","/model large"]);
  expect(runCommand(commands(c),"/model large").ok).toBe(true);
  expect(c.select).toHaveBeenCalledWith("large");
  expect(runCommand(commands({...c,detail:{}}),"/model large").ok).toBe(false);
  expect(runCommand(commands(c),"/model large\nmore").ok).toBe(false);
  expect(c.select).toHaveBeenCalledTimes(1);
});
it("keeps commands local and its read-only menu useful without model or quota data",()=>{
  const c={...context(),detail:{},writable:false,refreshUsage:undefined,earlier:false};
  expect(names(c)).toEqual(["/status","/model","/refresh","/help"]);
  expect(runCommand(commands(c),"/status").said).toContain("Model not reported");
  expect(runCommand(commands(c),"/unknown").ok).toBe(false);
  expect(c.refresh).not.toHaveBeenCalled();
  expect(c.previous).not.toHaveBeenCalled();
  expect(slash("  /model large ")).toBe("/model large");
  expect(slash("/")).toBe("/");
  expect(slash("/plugin:action")).toBe("/plugin:action");
  expect(slash("/unknown\nmore")).toBeTruthy();
  for(const text of ["see /model","/home/me/file","https://example.org","// comment"]) expect(slash(text)).toBe("");
});
