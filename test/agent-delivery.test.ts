import { expect, it } from "vitest";
import { activeSteer, deliveryLabel } from "../src/shared/agent-delivery.js";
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
