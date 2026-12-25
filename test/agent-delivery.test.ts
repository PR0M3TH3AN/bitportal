import { expect, it } from "vitest";
import { activeSteer, askedThere, cantReply, closedToReplies, deliveryLabel, deliveryStep, typedBy } from "../src/shared/agent-delivery.js";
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
  // In the queue there, and not sent from here: it may be another agent's.
  expect(word({who:"user",sent:"queued"})).toBe("On your computer");
  expect(word({who:"user",sent:"queued",mine:"y"})).toBe("You · On your computer");
  // Answered, or only ever from the record: nothing to say.
  for (const o of [{sent:"delivered",replied:true},{who:"user",sent:undefined,via:"queued"},{who:"agent",sent:undefined}]) expect(deliveryStep({...mine,...o} as never)).toBeNull();
});

it("a question of Claude's is answered at the computer, one of Codex's here",()=>{
  const asks={kind:"claude" as const,state:"asks" as const};
  expect([askedThere(asks),askedThere({...asks,kind:"codex"}),askedThere({...asks,state:"working"})]).toEqual([true,false,false]);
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
