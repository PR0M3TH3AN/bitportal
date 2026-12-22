import { describe, expect, it } from "vitest";
import { whenStopped } from "../src/shared/stopped.js";

describe("a move stopped before the next page came", () => {
  const tab = () => {
    const navigation = new EventTarget();
    const w = Object.assign(new EventTarget(), { navigation }) as unknown as Window;
    return { w, stop: () => navigation.dispatchEvent(new Event("navigateerror")) };
  };
  it("is said once", () => {
    const { w, stop } = tab();
    let n = 0;
    whenStopped(() => n++, w);
    expect(n).toBe(0);
    stop();
    stop();
    expect(n).toBe(1);
  });
  it("isn't said once it is let go", () => {
    const { w, stop } = tab();
    let n = 0;
    whenStopped(() => n++, w)();
    stop();
    expect(n).toBe(0);
  });
  it("isn't said of a page that went, and was brought back", () => {
    const { w, stop } = tab();
    let n = 0;
    whenStopped(() => n++, w);
    w.dispatchEvent(new Event("pagehide"));
    stop();
    expect(n).toBe(0);
  });
  it("asks nothing of a browser without the Navigation API", () => {
    expect(() => whenStopped(() => {}, {} as Window)()).not.toThrow();
  });
});
