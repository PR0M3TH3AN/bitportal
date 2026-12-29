import { expect, it } from "vitest";
import { activeSteer, askedThere, cantReply, closedToReplies, deliveryLabel, deliveryStep, overField, takenBack, typedBy, waitsFor } from "../src/shared/agent-delivery.js";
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
  expect(deliveryLabel(line)).toBe("You · Sending…");
  expect(deliveryLabel({...line,via:"steered"})).toBe("You · On your computer");
});

it("says one of three words for where a message is, Read only once the conversation has it, and one word for doubt",()=>{
  const mine={who:"you" as const,key:"x",text:"hello",at:1,sent:"waiting" as const};
  const word=(o:object)=>deliveryLabel({...mine,...o});
  expect(word({out:"sent"})).toBe("You · Sent");
  for (const o of [{via:"queued"},{delivery:"started"},{delivery:"completed"},{sent:"queued"},{sent:"accepted"},{sent:"steered"},{sent:"delivered"}])
    expect(word({out:"sent",...o})).toBe("You · On your computer");
  expect(word({who:"user",sent:"here"})).toBe("You · Read");
  expect(word({who:"user",sent:"here",via:"steered"})).toBe("You · Read");
  // This device's doubt ends with the computer's word. A turn that broke off had begun: never "Not sent".
  expect(word({out:"unsure",delivery:"unknown"})).toBe("You · Not sure it arrived");
  expect(word({out:"unsure",delivery:"started"})).toBe("You · On your computer");
  expect(word({out:"sent",delivery:"failed"})).toBe("You · On your computer");
  expect(word({out:"not",delivery:"unknown"})).toBe("You · Not sent");
  // It waited there, and what came of it counts more than that it waited.
  const now=(o:object)=>deliveryStep({...mine,out:"sent",via:"queued",...o} as never);
  expect(now({delivery:"queued"})).toEqual({step:"there",exact:"It waits its turn there."});
  expect(now({delivery:"started"})?.exact).toBe("Your computer has it. The conversation doesn’t show it yet.");
  expect(now({delivery:"failed"})?.exact).toBe("The line below says how it ended.");
  expect(now({out:"not",delivery:"failed"})?.step).toBe("not");
  // In the queue there, and not sent from here: it may be another agent's.
  expect(word({who:"user",sent:"queued"})).toBe("On your computer");
  expect(word({who:"user",sent:"queued",mine:"y"})).toBe("You · On your computer");
  // Answered, or only ever from the record: nothing to say.
  for (const o of [{sent:"delivered",replied:true},{who:"user",sent:undefined,via:"queued"},{who:"agent",sent:undefined}]) expect(deliveryStep({...mine,...o} as never)).toBeNull();
});

it("a question of Claude's is answered at the computer, one of Codex's here",()=>{
  const asks={kind:"claude" as const,state:"asks" as const,where:"terminal" as const};
  expect([askedThere(asks),askedThere({...asks,where:"app"}),askedThere({...asks,kind:"codex"}),askedThere({...asks,state:"working"})]).toEqual([true,true,false,false]);
  // Its own helper runs that turn: the question is answered here.
  expect(askedThere({...asks,where:"runner"})).toBe(false);
});

it("says what a message waits for only where they have to do something, and what came of taking it back",()=>{
  const line={who:"user" as const,key:"x",text:"hello",at:1,sent:"queued" as const};
  expect([deliveryLabel(line),waitsFor(line,"laptop")]).toEqual(["On your computer",""]);
  const waits={...line,waitsFor:"chatgpt" as const};
  expect([deliveryLabel(waits),waitsFor(waits,"laptop")]).toEqual(["On your computer","Codex gets this when you open this chat in ChatGPT on laptop."]);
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

it("says over the field where the message just sent is by now, and nothing old", () => {
  const mine = { who: "you" as const, key: "send-1", text: "Run the gate", at: 1, of: "a", sent: "waiting" as const, out: "sent" as const };
  const note = { who: "note" as const, key: "n", text: "It couldn't go in: the chat is open elsewhere.", at: 2, of: "a" };
  const says = (...lines: object[]) => overField(lines as never, 0);
  expect(says({ ...mine, out: undefined })).toBe("Sending…");
  expect(says(mine)).toBe("Sent. It has left here. Your computer hasn’t said yet that it has it.");
  expect(says({ ...mine, sent: "queued" })).toBe("On your computer. It waits its turn there.");
  expect(says({ ...mine, sent: "queued", waitsFor: "allowance" })).toBe("");
  expect(says(mine, { ...note, of: "b" }, note)).toBe(note.text);
  // Read: neither the old word nor the computer's line about it stays.
  expect(says({ ...mine, sent: "here" }, note)).toBe("Read");
  expect(says({ ...mine, sent: "delivered", replied: true })).toBe("");
});
