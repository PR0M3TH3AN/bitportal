import { expect, it } from "vitest";
import { activeSteer, cantReply, closedToReplies, deliveryLabel, takenBack, typedBy, waitsFor } from "../src/shared/agent-delivery.js";
import { readSession, readMessages } from "../src/shared/agents-format.js";
const session="a4444444-4444-4444-8444-444444444444";

it("only offers steering on an active, writable Desktop turn",()=>{
  const live=readSession({id:session,kind:"codex",where:"desktop",state:"working",can:["send"]})!;
  expect(activeSteer(live,"current")).toBe("current");
  expect(activeSteer({...live,where:"runner"},"current")).toBe("current");
  expect(activeSteer(live)).toBe("");
  expect(activeSteer({...live,state:"idle"},"old")).toBe("");
  expect(activeSteer({...live,where:"cli"},"x")).toBe("");
  expect(activeSteer({...live,kind:"claude"},"x")).toBe("");
  expect(activeSteer({...live,can:[]},"x")).toBe("");
});

it("distinguishes confirmed routes from pending intent and ignores actor and command mismatches",()=>{
  const user={who:"user",words:"hello",via:"steered"};
  const m=readMessages({session,turns:[user,{...user,via:"queued"},{...user,via:"bad"},
    {...user,who:"agent"},{...user,command:true}],pending:[{id:"one",at:1000,words:"go",steered:true}]})!;
  expect(m.turns.map(t=>t.via)).toEqual(["steered","queued",undefined,undefined,undefined]);
  expect(m.pending?.[0]?.steered).toBe(false);
  const line={who:"you" as const,key:"x",text:"hello",at:1,sent:"waiting" as const,steering:true};
  expect(deliveryLabel(line)).toContain("awaiting");
  expect(deliveryLabel({...line,via:"steered"})).toBe("Steered");
  expect(deliveryLabel({...line,who:"user",via:"queued"})).toBe("Delivered from queue");
});

it("says what a message waits for only where they have to do something, and what came of taking it back",()=>{
  const line={who:"user" as const,key:"x",text:"hello",at:1,sent:"queued" as const};
  expect([deliveryLabel(line),waitsFor(line,"laptop")]).toEqual(["Queued on your computer",""]);
  const waits={...line,waitsFor:"chatgpt" as const};
  expect([deliveryLabel(waits),waitsFor(waits,"laptop")]).toEqual(["Waiting","Codex gets this when you open this chat in ChatGPT on laptop."]);
  const said=(answered:boolean,ok:boolean,content={})=>takenBack({answered,ok,content},"Its words are in the field.");
  expect(said(true,true)).toBe("Taken back. Its words are in the field.");
  expect(said(true,false)).toBe("Too late to take it back: it has gone on.");
  for (const lost of [said(false,false),said(true,false,{delivery:"unknown"})]) expect(lost).toContain("didn’t say");
});

it("says in a few words why a session can't be answered from here, and only lasting reasons in the list", () => {
  const read=(o:object)=>readSession({id:"a4444444-4444-4444-8444-444444444444",kind:"claude",where:"app",state:"working",can:[],...o})!;
  const open=read({can:["send"]});
  expect([cantReply(open),closedToReplies(open)]).toEqual(["",false]);
  expect(cantReply(read({}))).toBe("it isn’t taking messages yet");
  expect(closedToReplies(read({}))).toBe(true);
  expect(cantReply(read({where:"terminal"}))).toBe("it’s open in a terminal");
  expect(cantReply(read({state:"unknown",can:["send"]}))).toContain("can’t tell");
  const busy=read({kind:"codex",where:"runner"});
  expect([cantReply(busy),closedToReplies(busy)]).toEqual(["its computer is finishing a turn",false]);
  expect(cantReply(read({kind:"codex",where:"saved",state:"idle"}))).toBe("its computer can’t go on with this chat by itself");
  for (const o of [{},{state:"stopped"},{where:"cli"},{state:"unknown"}]) expect(cantReply(read(o))).not.toMatch(/remote-control|run |close /i);
});

it("names the person only where the record is sure they typed it",()=>{
  const claude=readSession({id:session,kind:"claude",where:"app",state:"idle",can:[]})!;
  expect(typedBy(claude)).toBe("You");
  // A script or another agent may have begun these with the same record.
  for (const where of ["cli","terminal","runner","unknown"]) expect(typedBy({...claude,where})).toBe("Sent in");
  expect(typedBy({...claude,kind:"codex",where:"desktop"})).toBe("Sent in");
  expect(typedBy(null)).toBe("Sent in");
});

it("shows a command whole, or no request at all",()=>{
  const text="Run once on this computer?\nFolder: /door\nCommand: echo "+"x".repeat(1900)+" end\nReason: Quick check";
  const read=(text:string)=>readMessages({session,turns:[],interaction:{id:"a".repeat(32),expires:9e9,kind:"permission",title:"Codex command approval",
    questions:[{text,options:["Allow once","Deny"],free:false}]}})!.interaction;
  expect(read(text)?.questions[0]?.text).toBe(text);
  expect(read(text+"x".repeat(200))).toBeUndefined();
});
