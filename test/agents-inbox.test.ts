import { expect, it } from "vitest";
import { finalizeEvent, getPublicKey, type NostrEvent } from "@nswp/core";
import type { AgentsSocket } from "../src/shared/agents.js";
import { BITRELAY, checkInboxes } from "../src/shared/agents-inbox.js";

const owner = new Uint8Array(32).fill(14);
const runner = new Uint8Array(32).fill(24);
const list = (key: Uint8Array, url = BITRELAY) => finalizeEvent({
  kind: 10050, created_at: 123, content: "", tags: [["relay", url]],
}, key);
async function check(events: NostrEvent[]) {
  const sent: string[] = [];
  let closed = false;
  const socket: AgentsSocket = {
    send: value => { sent.push(value); }, close: () => { closed = true; },
    readyState: 1, onopen: null, onclose: null, onmessage: null, onerror: null,
  };
  const result = checkInboxes(getPublicKey(owner), getPublicKey(runner), url => {
    expect(url).toBe(BITRELAY);
    return socket;
  });
  socket.onopen?.();
  expect(sent).toHaveLength(1);
  const [verb, id, query] = JSON.parse(sent[0]!);
  expect(verb).toBe("REQ");
  expect(query.kinds).toEqual([10050]);
  for (const event of events) socket.onmessage?.({ data: JSON.stringify(["EVENT", id, event]) });
  socket.onmessage?.({ data: JSON.stringify(["EOSE", id]) });
  expect(closed).toBe(true);
  expect(sent).toHaveLength(1);
  return result;
}
it("checks signed lists without sending a pairing secret, even if the account has no inbox", async () => {
  expect(await check([list(owner), list(runner, BITRELAY + "/")])).toBe("");
  expect(await check([list(runner)])).toContain("this account");
  expect(await check([list(owner), list(runner, "wss://elsewhere.example")])).toContain("computer");
  expect(await check([{ ...list(owner), content: "forged" }, list(runner)])).toContain("Couldn’t check");
});
