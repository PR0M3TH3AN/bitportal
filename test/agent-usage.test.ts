import { expect, it } from "vitest";
import { readUsage, allowance, backAt } from "../src/shared/agent-usage.js";
import { readMessages, deliveryWords } from "../src/shared/agents-format.js";
it("shows provider limits and removes windows after reset",()=>{
  const u = readUsage({at:10,windows:[{minutes:300,used:100,reset:100},{minutes:10080,used:10,reset:500}]});
  expect(allowance(u,11).text).toContain("Limit reached");
  expect(allowance(u,101).text).toContain("7d · 90% left");
  expect(allowance(u,101).limited).toBe(false);
  expect(allowance(u,502)).toEqual(allowance(undefined));
  expect(readUsage({at:1,windows:[{minutes:1,used:-2,reset:42}]})).toBeUndefined();
});
it("accepts explicit limits and steering only on the current turn",()=>{
  const m = {session:"00000000-0000-4000-8000-000000000000",turns:[],state:"working",steerTurn:"turn-123",usage:{at:30,windows:[],exhausted:true}};
  expect(readMessages(m)?.steerTurn).toBe("turn-123");
  expect(allowance(readMessages(m)?.usage,31).limited).toBe(true);
  expect(readMessages({...m,state:"idle"})?.steerTurn).toBeUndefined();
  expect(deliveryWords({ok:true,how:"steer",delivery:"steered",why:""})).toBe("On your computer. Codex took it into the step it is on.");
});

it("says when a used-up allowance comes back, and nothing where nobody said", () => {
  const now = 1_798_000_000, week = { minutes: 10080, used: 40, reset: now + 300_000 };
  expect(backAt({ at: now, windows: [{ minutes: 300, used: 100, reset: now + 3600 }, week] }, now)).toBe(now + 3600);
  expect(backAt({ at: now, windows: [], exhausted: true, reset: now + 7200 }, now)).toBe(now + 7200);
  expect(backAt({ at: now, windows: [], exhausted: true }, now)).toBe(0);
  expect(backAt({ at: now, windows: [week] }, now)).toBe(0);
  expect(backAt(undefined, now)).toBe(0);
});
