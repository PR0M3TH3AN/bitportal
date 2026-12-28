import { expect, it } from "vitest";
import type { Agents } from "../src/shared/agents.js";
import { destinations } from "../src/agents/comment-sessions.js";
import { lastChat } from "../src/agents/comment-card.js";

const A = "a".repeat(64), B = "b".repeat(64);
const session = (id: string, updated: number, more = {}) => ({ id, title: "Title " + id, kind: "claude", state: "idle", updated, can: ["send"], ...more });
const computer = (pubkey: string, name: string, sessions: object[], more = {}) => ({ host: { pubkey, name: "A computer" }, state: { host: name, sessions }, trouble: "", silent: false, ...more });
const agents = (...views: object[]) => ({ computers: () => views }) as unknown as Pick<Agents, "computers">;

it("offers the sessions that take a message, the one used last first, by name, computer and what it does", () => {
  const list = agents(computer(A, "laptop", [session("1", 10), session("2", 30, { state: "working", kind: "codex", title: "" }), session("3", 99, { can: [] })]), computer(B, "desk", [session("4", 20)]));
  expect(destinations(list, { [`${B}/4`]: 5 }).map((d) => [d.host === A ? "A" : "B", d.session, d.title, d.about])).toEqual([
    ["B", "4", "Title 4", "desk · Claude Code · idle"], ["A", "2", "Untitled thread", "laptop · Codex · working"], ["A", "1", "Title 1", "laptop · Claude Code · idle"],
  ]);
  // The card's own guess is the first of them.
  expect(lastChat(list, { [`${B}/4`]: 5 })).toEqual({ host: B, session: "4", title: "Title 4", why: "" });
});
it("offers none on a computer that doesn't answer", () => {
  const list = agents(computer(A, "laptop", [session("1", 10)], { silent: true }), computer(B, "desk", [session("4", 20)], { trouble: "No answer" }));
  expect(destinations(list, {})).toEqual([]);
  expect(lastChat(list, {})).toBeNull();
});
