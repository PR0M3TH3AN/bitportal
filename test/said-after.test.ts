import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { saidAfter } from "../src/shell/menu.js";

describe("messages wait for the first visit's note to be closed", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  it("says at once when nothing is open", () => {
    const said: string[] = [];
    saidAfter((t: string) => void said.push(t), () => false)("a");
    expect(said).toEqual(["a"]);
  });
  it("keeps them, in order and whole, until it closes, then says each once", () => {
    const said: unknown[][] = [];
    let open = true;
    const say = saidAfter((...a: [string, string?]) => void said.push(a), () => open);
    say("a", "more");
    say("b");
    vi.advanceTimersByTime(5000);
    expect(said).toEqual([]);
    open = false;
    // Said after it closed, before the kept ones are: still last.
    say("c");
    vi.advanceTimersByTime(200);
    expect(said).toEqual([["a", "more"], ["b"], ["c"]]);
    vi.advanceTimersByTime(5000);
    expect(said).toHaveLength(3);
    say("d");
    expect(said).toHaveLength(4);
  });
});
