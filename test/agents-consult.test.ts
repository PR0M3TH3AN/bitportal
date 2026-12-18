import { expect, it } from "vitest";
import { answerAfter, sameThread, peerWords, writable } from "../src/agents/consult.js";
import type { AgentLine, Agents } from "../src/shared/agents.js";

const source = { host: "desk", id: "one", kind: "codex" as const };
const peer = { host: "laptop", id: "one", kind: "claude" as const };
const question = peerWords(source, "Please check this.", "Review.", "unique");
const sent: AgentLine = { key: "q", text: question, who: "user", sent: "here", at: 1 };
const reply: AgentLine = { key: "r", text: "OK", who: "agent", at: 2 };
it("requires an exact acknowledged question and just its own answer", () => {
  expect(answerAfter([reply, sent, reply], question)).toBe("OK");
  expect(answerAfter([sent, reply], question + "other")).toBeNull();
  expect(answerAfter([{ ...sent, sent: "waiting" }, reply], question)).toBeNull();
  expect(answerAfter([sent, { ...sent, text: "different" }, reply], question)).toBeNull();
  expect(answerAfter([sent, reply, reply], question)).toBeNull();
});
it("scopes identical session ids by owner, computer and route", () => {
  expect(sameThread(peer, source)).toBe(false);
  const agents = { computers: () => [{ host: { pubkey: peer.host, owner: "me" } }],
    session: () => ({ kind: "claude", state: "idle", can: ["send"] }) } as unknown as Agents;
  expect(writable(agents, peer, "me")).toBe(true);
  expect(writable(agents, peer, "other")).toBe(false);
  expect(writable(agents, { ...peer, remote: "different" }, "me")).toBe(false);
  expect(writable(agents, source, "me")).toBe(false);
});

import { getEventHash } from "@nswp/core";
import { peerCopy } from "../src/shared/agents-format.js";
it("only shows unexpired agent copies bound to the sender and account", () => {
  const me = "a".repeat(64), from = "b".repeat(64), to = "c".repeat(64);
  const r = { kind: 14, created_at: 1, pubkey: from, tags: [["p", me], ["nswp-cc", to, "d".repeat(64)]], content: "Review" };
  const rumor = { ...r, id: getEventHash(r) };
  expect(peerCopy(rumor, me, from, 20, 10)?.text).toBe("Review");
  expect(peerCopy(rumor, me, from, 20, 20)).toBeNull();
  expect(peerCopy({ ...rumor, content: "changed" }, me, from, 20, 10)).toBeNull();
  expect(peerCopy(rumor, to, from, 20, 10)).toBeNull();
  expect(peerCopy(rumor, me, to, 20, 10)).toBeNull();
});
