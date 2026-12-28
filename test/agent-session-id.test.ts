import { afterEach, expect, it, vi } from "vitest";
import { copySessionId } from "../src/shared/agent-session-id.js";

const id = "019a7b92-1d2b-701f-8774-0ee820849f91";
afterEach(() => vi.unstubAllGlobals());

it("copies just the full ID for a thread even when it cannot receive a reply", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined), show = vi.fn();
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  await copySessionId(id, () => true, show);
  expect(writeText).toHaveBeenCalledExactlyOnceWith(id);
  expect(show).toHaveBeenCalledExactlyOnceWith(true, id);
});

it("does not copy a machine reference, a title or a stale session", async () => {
  const writeText = vi.fn(), show = vi.fn();
  vi.stubGlobal("navigator", { clipboard: { writeText } });
  for (const value of ["a".repeat(64) + "/" + id, "Forge", id.slice(0, 8), ""])
    await copySessionId(value, () => true, show);
  await copySessionId(id, () => false, show);
  expect(writeText).not.toHaveBeenCalled();
  expect(show).not.toHaveBeenCalled();
});

it("shows the full value for manual copying on denial or without a clipboard", async () => {
  for (const clipboard of [undefined, { writeText: vi.fn().mockRejectedValue(Error("Denied")) }]) {
    const show = vi.fn();
    vi.stubGlobal("navigator", { clipboard });
    await copySessionId(id, () => true, show);
    expect(show).toHaveBeenCalledExactlyOnceWith(false, id);
  }
});

it("keeps a delayed result out of a different chat or account", async () => {
  const show = vi.fn();
  let current = true;
  vi.stubGlobal("navigator", { clipboard: { writeText: async () => { current = false; } } });
  await copySessionId(id, () => current, show);
  expect(show).not.toHaveBeenCalled();
});
