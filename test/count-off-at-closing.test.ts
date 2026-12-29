import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { follow } from "../src/agents/endings.js";
import type { AgentLine } from "../src/shared/agents.js";
import { countOutcome } from "../src/shared/usage.js";

vi.mock("../src/shared/usage-client.js", () => ({}));
const portal = "https://portal.bitblocks.network";
type Script = { bind(i: HTMLInputElement, o: { app: string }): () => void; noticeShown(): void; needsNotice(): boolean };
const store = new Map<string, string>();
const asked: { count: string; stopped: AbortSignal }[] = [];
let script: Script, box: { checked: boolean } & EventTarget;
/** The real script, on the Agents page, for somebody who was shown the words (`told`) or not yet. */
async function arrive(told: boolean) {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(p: URL, e: string): string };
  if (told) store.set("bitpulse.usage.words", "3");
  const kept = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
  const jar = new Map<string, string>();
  const page = { get cookie() { return [...jar].map(([k, v]) => `${k}=${v}`).join("; "); }, set cookie(c: string) { const [k, v] = c.split(";")[0]!.split("="); if (/Max-Age=0\b/i.test(c)) jar.delete(k!); else jar.set(k!, v!); } };
  const win = Object.assign(new EventTarget(), {}) as EventTarget & { top?: unknown; BitPulseUsage?: Script };
  win.top = win;
  const at = { origin: portal, href: portal + "/agents/", search: "" };
  vi.stubGlobal("window", win);
  vi.stubGlobal("location", at);
  vi.stubGlobal("localStorage", kept);
  vi.stubGlobal("sessionStorage", { getItem: () => null });
  new Function("window", "location", "localStorage", "document", "navigator", "fetch", readFileSync(new URL("../src/shared/usage-client.js", import.meta.url), "utf8"))(
    win, at, kept, page, {}, (_: string, o: { body: string; signal: AbortSignal }) => { asked.push({ count: JSON.parse(o.body).count, stopped: o.signal }); return new Promise(() => {}); });
  script = win.BitPulseUsage!;
  box = Object.assign(new EventTarget(), { type: "checkbox", checked: false, disabled: false });
  script.bind(box as unknown as HTMLInputElement, { app: "bitportal" });
}
const turn = (on: boolean) => { box.checked = on; box.dispatchEvent(new Event("change")); };
/** What the page tells the totals, as src/agents/main.ts wires it, with one message still open. */
function page() {
  const lines = [{ key: "a", who: "me", sent: "delivered" }] as unknown as AgentLine[];
  const told = follow({ lines: () => lines, onChange: () => () => {} } as never, {
    ended: (how, kind) => countOutcome("agents", "message", how, kind),
    answeredIn: () => {},
    used: () => countOutcome("agents", "used-today", "page", "desktop"),
  });
  return { told, send: () => told.sent({ host: "h", session: "s", kind: "codex", at: Date.now(), busy: false, result: { ok: true, line: "a" } as never }) };
}
beforeEach(() => { vi.useFakeTimers(); store.clear(); asked.length = 0; });
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

it("counts at closing while counting is on, so that the cases below could fail", async () => {
  await arrive(true);
  const { told, send } = page();
  send(); told.used(); told.leave();
  expect(asked.map((x) => x.count)).toEqual(["used-today", "message"]);
});

it("counts nothing at closing once counting is off, whatever was open before", async () => {
  await arrive(true);
  const { told, send } = page();
  send();
  turn(false);
  told.used(); told.leave();
  expect(asked).toEqual([]);
});

it("stops what was on its way when counting is switched off", async () => {
  await arrive(true);
  const { told } = page();
  told.used();
  expect(asked[0]!.stopped.aborted).toBe(false);
  turn(false);
  expect(asked[0]!.stopped.aborted).toBe(true);
});

it("drops what waited for the words when counting is switched off, also if it comes on again", async () => {
  await arrive(false);
  const { told, send } = page();
  send(); told.used();
  turn(false);
  told.leave();
  turn(true);
  script.noticeShown();
  expect(asked).toEqual([]);
});

it("counts nothing at closing when it was switched off in another tab", async () => {
  await arrive(true);
  const { told, send } = page();
  send();
  store.set("bitpulse.usage.v1", "off");
  told.used(); told.leave();
  expect(asked).toEqual([]);
});
