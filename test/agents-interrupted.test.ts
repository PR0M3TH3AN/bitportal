import { expect, it } from "vitest";
import { interruptedSends, type DeliveryStore } from "../src/shared/agents-interrupted.js";

const host = { owner: "a".repeat(64), pubkey: "b".repeat(64), addedAt: 10, relays: [], name: "home" };
const id = "c".repeat(64);
const thread = "test-thread-12345";
const queued = { ok:true, how:"queue", delivery:"queued", why:"" };
function memory() {
  const entries = new Map<string,string>();
  const store: DeliveryStore = {
    get length() { return entries.size; },
    key: i => Array.from(entries.keys())[i] ?? null,
    getItem: k => entries.get(k) ?? null,
    setItem: (k,v) => { entries.set(k,v); },
    removeItem: k => { entries.delete(k); },
  };
  return { store, entries };
}

it("isolates interrupted sends by account, computer, pairing, thread, route and exact request", () => {
  const { store, entries } = memory();
  const initial = interruptedSends(() => 100, store);
  expect(initial.remember(host,thread,"steer",id)).toBe(true);
  const saved = JSON.stringify([...entries]);
  for (const privateField of [host.pubkey,host.owner,host.name,thread,"steer"]) expect(saved).not.toContain(privateField);
  const reopened = interruptedSends(() => 105, store);
  reopened.restore();
  for (const other of [{...host,owner:"e".repeat(64)}, {...host,pubkey:"e".repeat(64)}, {...host,addedAt:11}]) {
    reopened.open(other,thread);
    expect(reopened.receive(other,id,queued,101)).toBe(false);
    expect(reopened.notes(other,thread)).toEqual([]);
  }
  reopened.open(host,"another");
  expect(reopened.notes(host,"another")).toEqual([]);
  reopened.open(host,thread);
  expect(reopened.receive(host,"d".repeat(64),queued,102)).toBe(false);
  expect(reopened.receive(host,id,queued,103)).toBe(false);
  expect(reopened.notes(host,thread)[0]?.text).toContain("Not sure it arrived");
  expect(entries.size).toBe(1);
  expect(reopened.receive(host,id,{...queued,delivery:"steered"},104)).toBe(true);
  expect(reopened.notes(host,thread)[0]?.text).toContain("On your computer");
  expect(entries.size).toBe(0);
  reopened.reset();
  expect(reopened.notes(host,thread)).toEqual([]);
});

it("keeps the journal bounded, ignores malformed data and expires after a day", () => {
  const { store, entries } = memory();
  let time = 100;
  const log = interruptedSends(() => time, store);
  for (let i = 0; i < 50; i++) log.remember(host,thread,"send",i.toString(16).padStart(64,"0"));
  expect(entries.size).toBe(32);
  entries.set([...entries.keys()][0]!, "junk");
  log.restore();
  log.open(host,thread);
  expect(log.notes(host,thread)).toHaveLength(31);
  time += 86400;
  expect(log.notes(host,thread)).toEqual([]);
  log.restore();
  expect(entries.size).toBe(0);
  expect(interruptedSends(() => time, null).remember(host, thread, "send", id)).toBe(false);
  store.setItem = () => { throw new Error("quota"); };
  expect(log.remember(host,thread,"send",id)).toBe(false);
});
