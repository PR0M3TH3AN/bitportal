import {afterEach,beforeEach,expect,it,vi} from "vitest";
import type { Agents } from "../src/shared/agents.js";
import type { Selection } from "../src/shared/agents-pane.js";
import { xrVoice } from "../src/shared/agents-xr-voice.js";

const mocks = vi.hoisted(()=>({allow:vi.fn(),vault:vi.fn(),open:vi.fn(),upload:vi.fn()}));
vi.mock("../src/shared/session.js",()=>({askFor:mocks.allow,quietVault:mocks.vault,stillOpenWords:mocks.open}));
vi.mock("../src/agents/attachments.js",()=>({upload:mocks.upload}));
class Recorder {
  static isTypeSupported=()=>true;
  state="inactive";
  ondataavailable?:(e:{data:Blob})=>void;
  onstop?:()=>void;
  start(){this.state="recording";}
  stop(){
    this.state="inactive";
    this.ondataavailable?.({data:new Blob(["sample"])});
    this.onstop?.();
  }
}
function fixture(){
  const stop=vi.fn(),media=vi.fn().mockResolvedValue({getTracks:()=>[{stop}]});
  const ask=vi.fn().mockResolvedValue({ok:true,content:{transcript:"Test this doorway."}});
  const send=vi.fn().mockResolvedValue({ok:true,said:"Sent"});
  const host={name:"PC",pubkey:"computer",owner:"user",addedAt:12};
  const thread={host:"computer",session:"thread",conversation:{send}} as unknown as Selection;
  const state={visible:true,owner:"user",target:thread};
  const a={ask,session:()=>({title:"Demo",can:["send"]}),computers:()=>[{host,temporaryFiles:true,dictation:true}]} as unknown as Agents;
  vi.stubGlobal("MediaRecorder",Recorder);
  vi.stubGlobal("navigator",{mediaDevices:{getUserMedia:media}});
  vi.stubGlobal("window",new EventTarget());
  vi.stubGlobal("document",Object.assign(new EventTarget(),{hidden:false,
    createElement:()=>{const attrs=new Map();return {getAttribute:(k:string)=>attrs.get(k),setAttribute:(k:string,v:string)=>attrs.set(k,v)};}}));
  const say=vi.fn(),edit=vi.fn().mockResolvedValue("Reviewed");
  const v=xrVoice({agents:a,current:()=>state.target,owner:()=>state.owner,visible:()=>state.visible,edit,say,refresh:vi.fn()});
  const choose=(id:string)=>v.choices(thread,"").find(row=>row.id===id)!.act();
  const find=(id:string)=>v.rows("")?.find(row=>row.id===id);
  const press=(id:string)=>find(id)!.act();
  return {state,host,thread,say,media,stop,ask,send,v,choose,find,press};
}
beforeEach(()=>{
  vi.useFakeTimers();
  mocks.allow.mockResolvedValue("allowed");
  mocks.vault.mockResolvedValue({});
  mocks.upload.mockResolvedValue("sealed attachment");
});
afterEach(()=>{vi.unstubAllGlobals();vi.useRealTimers();vi.resetAllMocks();});

it("records only after explanation and requires a separate send after transcript review",async()=>{
  const x=fixture();
  await x.choose("text");
  expect(x.media).not.toHaveBeenCalled();
  await x.press("mic");
  await x.press("mic");
  await vi.advanceTimersByTimeAsync(5);
  expect(x.ask).toHaveBeenCalledWith(expect.anything(),"dictate",{audio:btoa("sample")},55000);
  expect(x.send).not.toHaveBeenCalled();
  const stale=x.find("send")!;
  await x.press("edit");
  await stale.act();
  expect(x.send).not.toHaveBeenCalled();
  const send=x.find("send")!;
  await Promise.all([send.act(),send.act()]);
  expect(x.send).toHaveBeenCalledExactlyOnceWith("Reviewed");
  expect(mocks.allow).not.toHaveBeenCalled();
});
it("stops recording when the wrist menu closes and never sends the abandoned clip",async()=>{
  const x=fixture();
  await x.choose("file");
  await x.press("audio");
  x.state.visible=false;
  await vi.advanceTimersByTimeAsync(300);
  expect(x.stop).toHaveBeenCalledOnce();
  expect(x.v.active()).toBe(false);
  expect(mocks.allow).not.toHaveBeenCalled();
  expect(x.send).not.toHaveBeenCalled();
});
it("separates a voice file from dictation and asks BitLogin only on explicit sharing",async()=>{
  const x=fixture();
  await x.choose("file");
  await x.press("audio");
  await x.press("audio");
  expect(x.ask).not.toHaveBeenCalled();
  expect(mocks.allow).not.toHaveBeenCalled();
  expect(mocks.upload).not.toHaveBeenCalled();
  await x.press("send");
  expect(mocks.allow).toHaveBeenCalledExactlyOnceWith("agent-files");
  expect(mocks.upload).toHaveBeenCalledExactlyOnceWith(expect.any(File),"computer","thread",{},expect.any(Function));
  expect(x.send).toHaveBeenCalledExactlyOnceWith("sealed attachment");
});
it("refuses a voice handoff after an unlink and re-pair during file approval",async()=>{
  const x=fixture();
  await x.choose("file");
  await x.press("audio");
  await x.press("audio");
  mocks.allow.mockImplementationOnce(async()=>{x.host.addedAt++;return "allowed";});
  await x.press("send");
  expect(mocks.vault).not.toHaveBeenCalled();
  expect(mocks.upload).not.toHaveBeenCalled();
  expect(x.send).not.toHaveBeenCalled();
});
it("keeps the clip and says so while a tip is still open at BitLogin",async()=>{
  const x=fixture();
  await x.choose("file");
  await x.press("audio");
  await x.press("audio");
  mocks.allow.mockResolvedValue("open");
  mocks.open.mockReturnValue("Your tip is still open there.");
  await x.press("send");
  expect(x.say).toHaveBeenLastCalledWith("Your tip is still open there.");
  mocks.open.mockReturnValue("");
  await x.press("send");
  expect(x.say).toHaveBeenLastCalledWith(expect.stringContaining("needs BitLogin approval"));
  expect(mocks.upload).not.toHaveBeenCalled();
  expect(x.send).not.toHaveBeenCalled();
  mocks.allow.mockResolvedValue("allowed");
  await x.press("send");
  expect(x.send).toHaveBeenCalledExactlyOnceWith("sealed attachment");
});
