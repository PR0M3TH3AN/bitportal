import { expect, it } from "vitest";
import { beforehand, everywhere, lastAgent, noChatYet, projectOf, startLine } from "../src/shared/agents-short-start.js";
import type { BeforeStart } from "../src/shared/agents-before-start.js";
import type { HostView } from "../src/shared/agents.js";

const laptop = "a".repeat(64), desktop = "b".repeat(64);
type P = { name: string; folder: string; used?: number; of?: string };
const chat = (folder: string, updated: number, kind = "codex") => ({ id: "x", kind, folder, updated, where: "saved", state: "idle", title: "", can: [] });
const view = (pubkey: string, name: string, projects: P[] | null, sessions: ReturnType<typeof chat>[] = [], more: Partial<HostView> = {}): HostView =>
  ({ host: { pubkey, owner: "o", name, relays: [], addedAt: 1 }, state: { host: name, sessions }, resources: projects && { projects, repos: [] }, resourcesAt: 1, silent: false, trouble: "", outdated: false, ...more }) as unknown as HostView;
const A = { name: "Cathedral", folder: "/l/Cathedral" }, B = { name: "Doors", folder: "/l/Doors" }, C = { name: "Cathedral", folder: "/d/Cathedral" }, D = { name: "Tower", folder: "/d/Tower" };

it("the chat they are in goes before the project used last, with its own computer and agent", () => {
  const views = [view(laptop, "laptop", [A, B], [chat("/l/Cathedral", 1, "claude")]), view(desktop, "desktop", [C, D], [chat("/d/Tower", 9)])];
  expect(beforehand(views)).toEqual({ host: desktop, folder: "/d/Tower", kind: "codex" });
  expect(beforehand(views, { chat: { host: laptop, folder: "/l/Cathedral/src", kind: "claude" } })).toEqual({ host: laptop, folder: "/l/Cathedral", kind: "claude" });
  // A chat in no project of theirs: the one used last.
  expect(beforehand(views, { chat: { host: laptop, folder: "/elsewhere", kind: "claude" } })?.folder).toBe("/d/Tower");
  // They look at one computer's chats only.
  expect(beforehand(views, { only: laptop })).toEqual({ host: laptop, folder: "/l/Cathedral", kind: "claude" });
});
it("a computer that isn't answering gives way to one that is awake and has the project; else its project stays in sight", () => {
  const off = { silent: true }, there = { chat: { host: laptop, folder: "/l/Cathedral", kind: "codex" } };
  expect(beforehand([view(laptop, "laptop", [A], [chat("/l/Cathedral", 9)], off), view(desktop, "desktop", [C, D])], there)).toEqual({ host: desktop, folder: "/d/Cathedral", kind: "codex", instead: laptop });
  expect(beforehand([view(laptop, "laptop", [A], [], off), view(desktop, "desktop", [D], [chat("/d/Tower", 1)])], there)).toEqual({ host: laptop, folder: "/l/Cathedral", kind: "codex" });
  // Used last there: the same project where it is awake, else what was used last on one that is.
  expect(beforehand([view(laptop, "laptop", [A], [chat("/l/Cathedral", 9)], off), view(desktop, "desktop", [C, D], [chat("/d/Tower", 1)])])).toEqual({ host: desktop, folder: "/d/Cathedral", kind: "codex", instead: laptop });
  expect(beforehand([view(laptop, "laptop", [B], [chat("/l/Doors", 9)], off), view(desktop, "desktop", [D], [chat("/d/Tower", 1)])])?.folder).toBe("/d/Tower");
  expect(beforehand([view(laptop, "laptop", [B], [chat("/l/Doors", 9)], off)])?.folder).toBe("/l/Doors");
});
it("waits for a list that could change it, and says nothing where there is nothing to go by", () => {
  const late = view(desktop, "desktop", null), here = view(laptop, "laptop", [A], [chat("/l/Cathedral", 1)]);
  expect(beforehand([here, late])).toBeNull();
  expect(beforehand([here, late], { chat: { host: laptop, folder: "/l/Cathedral", kind: "codex" } })?.folder).toBe("/l/Cathedral");
  expect(beforehand([here, late], { chat: { host: desktop, folder: "/d/Tower", kind: "codex" } })).toBeNull();
  // One that never says it, or isn't there, holds nobody up.
  for (const more of [{ silent: true }, { outdated: true }, { noCompute: true }, { trouble: "No relay" }]) expect(beforehand([here, view(desktop, "desktop", null, [], more)])?.folder).toBe("/l/Cathedral");
  expect(beforehand([view(laptop, "laptop", [A, B])])).toBeNull();
  expect(beforehand([])).toBeNull();
});
it("a chat in a working copy, or in the copy BitAgents made for it, belongs to its project", () => {
  const v = view(laptop, "laptop", [A, { name: "try", folder: "/l/try", of: "Cathedral" }, B], [chat("/home/x/.local/share/nswp-host/worktrees/Cathedral-1a2b3c4d", 9, "claude"), chat("/l/Cathedral", 5)]);
  expect(["/l/try/src", "/w/worktrees/Cathedral-1a2b3c4d/src", "/w/worktrees/Gone-1a2b3c4d", "/l/Cathedral-other"].map((f) => projectOf(v, f)?.folder)).toEqual(["/l/Cathedral", "/l/Cathedral", undefined, undefined]);
  expect([lastAgent(v, "/l/Cathedral"), lastAgent(v, "/l/Doors")]).toEqual(["claude", undefined]);
  // Two projects of that name: it can't be told.
  v.resources!.projects!.push({ name: "Cathedral", folder: "/old/Cathedral" });
  expect(projectOf(v, "/l/try")).toBeUndefined();
});
it("the project used last is known though every chat begun here works in the copy made for it, which no list holds", () => {
  const made = "/home/x/.local/share/nswp-host/worktrees/", v = (...more: P[]) => view(laptop, "laptop", [A, B, ...more], [chat("/l/Doors", 5), chat(made + "Cathedral-1a2b3c4d", 9, "claude")]);
  expect(beforehand([v()])).toEqual({ host: laptop, folder: "/l/Cathedral", kind: "claude" });
  // Two projects of that name: it can't be told whose copy it is.
  expect(beforehand([v({ name: "Cathedral", folder: "/old/Cathedral" })])?.folder).toBe("/l/Doors");
  // A folder that only looks like one, or one that is listed itself.
  expect(beforehand([view(laptop, "laptop", [A, B], [chat("/l/Doors", 5), chat(made + "Cathedral-later", 9)])])?.folder).toBe("/l/Doors");
  expect(beforehand([v({ name: "mine", folder: made + "Cathedral-1a2b3c4d" })])?.folder).toBe(made + "Cathedral-1a2b3c4d");
});
it("lists the projects of all computers, each computer named only where that tells them apart or it is away", () => {
  const views = [view(laptop, "laptop", [A, B]), view(desktop, "desktop", [C, D, { name: "try", folder: "/d/try", of: "Cathedral" }], [], { silent: true })];
  const used = { at: new Map([[laptop, [{ folder: "/l/Doors", at: 1 }]], [desktop, [{ folder: "/d/Tower", at: 5 }]]]), copies: new Map() };
  expect(everywhere(views, used).map((p) => [p.group, p.label])).toEqual([["first", "Tower · desktop · not answering"], ["first", "Doors"], ["rest", "Cathedral · desktop · not answering"], ["rest", "Cathedral · laptop"], ["copy", "try · copy of Cathedral · desktop · not answering"]]);
});
it("the line names the computer, the agent, the version and the permissions, and whatever differs", () => {
  const now = 1_700_000_000, from = (branch: string, behind: number, own: number | null, fetched = now): BeforeStart => ({ from: { at: 1, branch, left: 0, main: { name: "main", behind, own, fetched } } });
  const version = (before: BeforeStart | null, main = false) => startLine({ machine: "laptop", kind: "codex", before, main, folder: "/a", may: "ask", now }).split(" · ")[2];
  expect(startLine({ machine: "laptop", kind: "codex", before: from("main", 2, 0), main: true, folder: "/a", may: "ask", now })).toBe("laptop · Codex · newest version · asks before untrusted commands");
  expect([version(from("main", 0, 0)), version(from("main", 2, 0)), version(from("main", 1, null)), version(from("beta", 0, 1)), version(from("", 3, 0)), version(from("main", 0, 0, now - 9 * 86400)), version(null)])
    .toEqual(["newest version", "2 commits older", "1 commit older", "branch beta, 1 commit of its own", "a fixed commit, 3 commits older", "this folder's last commit", "this folder's last commit"]);
  expect(startLine({ machine: "", kind: "claude", may: "plan" })).toBe("Claude Code · plans only");
  expect(startLine({ machine: "PC", kind: "codex", effort: "xhigh", may: "edits" })).toBe("PC · Codex, extra high effort · asks when Codex requests approval");
  expect(startLine({ machine: "PC", kind: "codex", model: "gpt-6.3-astra", effort: "high", may: "ask" })).toContain("Codex, gpt-6.3-astra, high · asks");
});
it("knows that they have no chat at all only once every computer that is awake has said so", () => {
  const none = view(laptop, "laptop", [A]), late = view(desktop, "desktop", [C], [], { state: null });
  expect([noChatYet([none]), noChatYet([none, late]), noChatYet([none, { ...late, silent: true }]), noChatYet([{ ...none, silent: true }]), noChatYet([])]).toEqual([true, false, true, false, false]);
  expect(noChatYet([none, view(desktop, "desktop", [C], [chat("/elsewhere", 1)])])).toBe(false);
});
