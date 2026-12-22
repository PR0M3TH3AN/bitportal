import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { whenStopped } from "../src/shared/stopped.js";

describe("a move stopped before the next page came", () => {
  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());
  /** A tab whose browser speaks as Chromium does: a new move ends the one before it, then says its own `navigate`. */
  const tab = () => {
    const navigation = new EventTarget();
    const w = Object.assign(new EventTarget(), { navigation }) as unknown as Window;
    let n = 0;
    let under = true;
    const error = () => { if (under) navigation.dispatchEvent(new Event("navigateerror")); under = false; };
    return {
      w,
      count: () => (vi.advanceTimersByTime(50), n),
      stopped: () => void n++,
      stop: error,
      move: (sameDocument: boolean) => {
        error();
        navigation.dispatchEvent(Object.assign(new Event("navigate"), { destination: { sameDocument } }));
        // A write of the address is over at once: the browser has no move under way to speak of after it.
        under = !sameDocument;
      },
    };
  };
  const headset = () => {
    const s = Object.assign(new EventTarget(), { visibilityState: "visible" });
    return { s: s as unknown as XRSession, turns: (v: string) => { s.visibilityState = v; s.dispatchEvent(new Event("visibilitychange")); } };
  };

  it("is said once", () => {
    const t = tab();
    whenStopped(t.stopped, t.w);
    expect(t.count()).toBe(0);
    t.stop();
    expect(t.count()).toBe(1);
    t.move(false);
    t.stop();
    expect(t.count()).toBe(1);
  });
  it("isn't said once it is let go, or of a page that went and was brought back", () => {
    const a = tab();
    whenStopped(a.stopped, a.w)();
    a.stop();
    expect(a.count()).toBe(0);
    const b = tab();
    whenStopped(b.stopped, b.w);
    b.w.dispatchEvent(new Event("pagehide"));
    b.stop();
    expect(b.count()).toBe(0);
  });
  it("isn't taken from this page writing its own address on the way, or moving again", () => {
    const t = tab();
    whenStopped(t.stopped, t.w);
    t.move(false);
    expect(t.count()).toBe(0);
    t.move(true);
    expect(t.count()).toBe(0);
  });
  it("is still said when a second move is the one stopped", () => {
    const t = tab();
    whenStopped(t.stopped, t.w);
    t.move(false);
    expect(t.count()).toBe(0);
    t.stop();
    expect(t.count()).toBe(1);
  });
  it("after a write of the address, is taken from the session being seen again, and only then", () => {
    const t = tab();
    const h = headset();
    whenStopped(t.stopped, t.w, () => h.s);
    h.turns("visible-blurred");
    h.turns("visible");
    expect(t.count()).toBe(0);
    t.move(true);
    expect(t.count()).toBe(0);
    h.turns("visible-blurred");
    expect(t.count()).toBe(0);
    h.turns("visible");
    expect(t.count()).toBe(1);
  });
  it("asks nothing of a browser without the Navigation API", () => {
    expect(() => whenStopped(() => {}, {} as Window)()).not.toThrow();
  });
});
