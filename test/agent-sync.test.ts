import { afterEach, expect, it, vi } from "vitest";
import { computerSync } from "../src/shared/agent-sync.js";

afterEach(() => { vi.useRealTimers(); });
function setup() {
  vi.useFakeTimers();
  const state = { account:null as string | null, available:true, computers:false, why:"" };
  const sync = vi.fn(async (_wait: boolean) => ({ took:[], sent:false, wanted:null, why:state.why }));
  const controller = computerSync({
    me: () => state.account,
    available: () => state.available,
    hasComputers: () => state.computers,
    sync, changed:vi.fn(),
  });
  return {state, sync, controller};
}

it("starts once on a late sign-in and stops checking as soon as the computer appears", async () => {
  const {state, sync, controller} = setup();
  controller.accountChanged();
  expect(sync).not.toHaveBeenCalled();
  state.account = "owner";
  controller.accountChanged();
  controller.accountChanged();
  expect(controller.checking()).toBe(true);
  await vi.advanceTimersByTimeAsync(100);
  expect(sync).toHaveBeenCalledTimes(1);
  state.computers = true;
  await vi.advanceTimersByTimeAsync(60000);
  expect(sync).toHaveBeenCalledTimes(2);
  expect(controller.checking()).toBe(false);
});
it("bounds retries, pauses while hidden and rechecks on return", async () => {
  const {state, sync, controller} = setup();
  state.account = "owner";
  controller.accountChanged();
  await vi.advanceTimersByTimeAsync(90000);
  expect(sync).toHaveBeenCalledTimes(4);
  state.available = false;
  controller.resume();
  expect(sync).toHaveBeenCalledTimes(4);
  state.available = true;
  controller.resume();
  expect(sync).toHaveBeenCalledTimes(5);
  state.account = null;
  controller.accountChanged();
  await vi.advanceTimersByTimeAsync(60000);
  expect(sync).toHaveBeenCalledTimes(5);
});
it("retries a failed pairing write even when the computer is already present locally", async () => {
  const {state, sync, controller} = setup();
  state.account = "owner";
  state.computers = true;
  controller.accountChanged();
  state.why = "unsent";
  await controller.edit();
  expect(sync).toHaveBeenLastCalledWith(true);
  state.why = "";
  await vi.advanceTimersByTimeAsync(60000);
  expect(sync).toHaveBeenCalledTimes(3);
});
it("ignores the previous account's pending attempt after a switch", async () => {
  const {state, sync, controller} = setup();
  state.account = "a";
  state.why = "locked";
  controller.accountChanged();
  state.account = "b";
  state.computers = true;
  state.why = "";
  controller.accountChanged();
  await vi.advanceTimersByTimeAsync(60000);
  expect(sync.mock.calls).toEqual([[false],[true]]);
});
it("says why the list and the account differ from the second failure on, until a round goes well", async () => {
  const {state, controller} = setup();
  state.account = "owner";
  state.computers = true;
  state.why = "locked";
  controller.accountChanged();
  await vi.advanceTimersByTimeAsync(100);
  expect(controller.trouble()).toBe("");
  await vi.advanceTimersByTimeAsync(2500);
  expect(controller.trouble()).toBe("locked");
  await vi.advanceTimersByTimeAsync(60000);
  controller.resume();
  expect(controller.checking()).toBe(true);
  expect(controller.trouble()).toBe("locked");
  state.why = "";
  await vi.advanceTimersByTimeAsync(3000);
  expect(controller.trouble()).toBe("");
});
it("says at once what no retry can mend, and never another account's trouble", async () => {
  const {state, controller} = setup();
  state.account = "a";
  state.computers = true;
  state.why = "capacity";
  controller.accountChanged();
  await vi.advanceTimersByTimeAsync(10);
  expect(controller.trouble()).toBe("capacity");
  state.account = "b";
  expect(controller.trouble()).toBe("");
  state.why = "";
  controller.accountChanged();
  await vi.advanceTimersByTimeAsync(10);
  expect(controller.trouble()).toBe("");
});
