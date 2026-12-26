import { describe, expect, it, vi } from "vitest";
import { createPlaceChange, GIVES_UP_AFTER, WORDS_AFTER } from "../src/walk/place-change.js";

function fixture() {
  const events: string[] = [];
  const log = (name: string) => () => { events.push(name); };
  let prepared = () => {};
  const pass = createPlaceChange({
    cover: log("cover"), recover: log("recover"),
    probe: (done) => { events.push("probe"); prepared = done; },
  });
  return { events, pass, prepared: () => prepared(), log };
}

describe("Room and Cyberspace share one reversible crossing (P01)", () => {
  it("covers synchronously, denies a second trigger and commits only after the first concealed frame", async () => {
    const { events, pass, prepared, log } = fixture();
    const a = pass.begin(log("rollback"))!;
    expect(events).toEqual(["cover"]);
    expect(pass.begin(log("second"))).toBeNull();
    a.ready(log("join"));
    expect(events).toEqual(["cover", "probe"]);
    prepared();
    prepared();
    expect(events).toEqual(["cover", "probe", "join"]);
    expect(pass.pending).toBe(false);
  });
  it("restores the source when the destination fails and ignores its late callbacks (A01)", () => {
    const { events, pass, prepared, log } = fixture();
    const a = pass.begin(log("restore"))!;
    a.ready(log("wrong room"));
    pass.fail();
    const b = pass.begin(log("unwanted rollback"))!;
    prepared();
    a.ready(log("stale"));
    a.fail();
    expect(pass.pending).toBe(true);
    b.ready(log("right room"));
    prepared();
    expect(events).toEqual(["cover", "probe", "restore", "recover", "cover", "probe", "right room"]);
  });
  it("a stalled preparation cannot strand the visitor or replace a subsequent attempt", () => {
    vi.useFakeTimers();
    try {
      const { events, pass, log } = fixture();
      const a = pass.begin(log("restore"))!;
      vi.advanceTimersByTime(16000);
      expect(a.current()).toBe(false);
      expect(events).toEqual(["cover", "restore", "recover"]);
    } finally { vi.useRealTimers(); }
  });
  it("says what they wait for once it takes a moment, never in an ordinary crossing or after it is over", () => {
    vi.useFakeTimers();
    try {
      const said: string[] = [];
      const pass = createPlaceChange({ cover: () => {}, waiting: () => said.push("waiting"), probe: (done) => done(), recover: () => said.push("recover") });
      const quick = pass.begin(() => {})!;
      vi.advanceTimersByTime(WORDS_AFTER - 100);
      quick.ready(() => {});
      vi.advanceTimersByTime(GIVES_UP_AFTER * 2);
      expect(said).toEqual([]);
      const failed = pass.begin(() => {})!;
      failed.fail();
      vi.advanceTimersByTime(GIVES_UP_AFTER);
      expect(said).toEqual(["recover"]);
      const slow = pass.begin(() => {})!;
      vi.advanceTimersByTime(GIVES_UP_AFTER);
      expect(said).toEqual(["recover", "waiting", "recover"]);
      // What was missing comes after all: nobody is carried off by it, and the next try starts afresh.
      slow.ready(() => said.push("carried off"));
      const again = pass.begin(() => {})!;
      again.ready(() => said.push("there"));
      expect(said).toEqual(["recover", "waiting", "recover", "there"]);
      expect(pass.pending).toBe(false);
    } finally { vi.useRealTimers(); }
  });
});
