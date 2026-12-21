import { expect, it } from "vitest";
import { activeSteer, cantReply, closedToReplies, deliveryLabel, messageStep, STEP_WORDS, UNHEARD } from "../src/shared/agent-delivery.js";
import { computerWords } from "../src/shared/agents-controls.js";
import { readSession, readMessages, readState } from "../src/shared/agents-format.js";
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
  expect(deliveryLabel({key:"k",who:"user",text:"x",at:1,sent:"accepted"},open)).toBe("Delivered to its inbox");
});

it("says where a message to a desktop session is, and only takes a step it knows", () => {
  const app=readSession({id:session,kind:"claude",where:"app",state:"idle",can:["send"]})!;
  const mine={key:"k",who:"you" as const,text:"x",at:1,sent:"waiting" as const};
  expect(messageStep(mine,app)).toBe("sent");
  expect(messageStep({...mine,via:"queued"},app)).toBe("kept");
  expect(messageStep({...mine,delivery:"failed"},app)).toBe("");
  expect(messageStep(mine,{...app,kind:"codex",where:"desktop"})).toBe("");
  expect(messageStep({key:"k",who:"user",text:"x",at:1,sent:"accepted"},app)).toBe("");
  expect(messageStep({key:"k",who:"user",text:"x",at:1,step:"unheard"},app)).toBe("unheard");
  expect(STEP_WORDS.unheard).toMatch(/Kept on the computer.*isn’t listening/);
  const m=readMessages({session,turns:[{who:"user",words:"a",inbox:{sent:5,step:"read"}},{who:"user",words:"b",inbox:{sent:5,step:"lost"}},
    {who:"user",words:"c",inbox:{sent:"5"}},{who:"agent",words:"d",inbox:{sent:5,step:"read"}}],
    pending:[{id:"a",at:1000,words:"a",receipt:true,inbox:"unheard"},{id:"b",at:1000,words:"b",receipt:true,inbox:"gone"}]})!;
  expect(m.turns.map(t=>t.inbox)).toEqual([{sent:5,step:"read"},{sent:5},undefined,undefined]);
  expect(m.pending?.map(p=>p.inbox)).toEqual(["unheard",undefined]);
});

it("says by the computer's name that no desktop session is listening, and nothing for a host that doesn't say", () => {
  const view=(o:object)=>({host:{pubkey:"a",owner:"b",name:"Laptop",relays:[],addedAt:1},state:readState({host:"laptop",at:1,sessions:[],...o})!,
    trouble:"",silent:false,seenAt:0,heardAt:1000}) as unknown as Parameters<typeof computerWords>[0];
  expect(computerWords(view({inboxesUnheard:true}),1000)).toContain(UNHEARD);
  for (const o of [{},{inboxesUnheard:"yes"}]) expect(computerWords(view(o),1000)).not.toContain(UNHEARD);
});
