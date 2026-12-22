import { describe, expect, it } from "vitest";
import { addressIn, askAgain } from "../src/shared/ask-again.js";

// A load as the build writes it: its text holds the built address. What it gives is up to the test.
const written = <T>(give: () => Promise<T>, text = '()=>import("../chunks/later-ABC.js")'): (() => Promise<T>) => Object.assign(() => give(), { toString: () => text });

describe("a file loaded when it is wanted, asked for again (src/shared/ask-again.ts)", () => {
  it("asks plainly first, and under a new address each time after a failure", async () => {
    const asked: string[] = [];
    let good = false;
    const load = askAgain(written(async () => { asked.push("plain"); throw new Error("offline"); }), "https://portal.test/walk/main.js", async (a) => { asked.push(a); if (!good) throw new Error("offline"); return "there"; });
    await expect(load()).rejects.toThrow("offline");
    await expect(load()).rejects.toThrow("offline");
    good = true;
    expect(await load()).toBe("there");
    expect(asked).toEqual(["plain", "https://portal.test/chunks/later-ABC.js?again=2", "https://portal.test/chunks/later-ABC.js?again=3"]);
  });

  it("asks the plain way every time while nothing has failed", async () => {
    let plain = 0;
    const load = askAgain(written(async () => ++plain), "https://portal.test/walk/main.js", async () => { throw new Error("not this way"); });
    await load();
    expect(await load()).toBe(2);
  });

  it("reads the address as the build and the source write it, and makes none up", () => {
    expect(addressIn('()=>import("./chunks/cyberspace-H7DM.js")')).toBe("./chunks/cyberspace-H7DM.js");
    expect(addressIn("() => import('./later.js')")).toBe("./later.js");
    expect(addressIn("() => __vite_ssr_dynamic_import__(x)")).toBeNull();
  });

  it("asks the plain way again where no address can be read", async () => {
    let plain = 0;
    const load = askAgain(written(async () => { plain++; throw new Error("offline"); }, "() => other()"), "https://portal.test/", async () => { throw new Error("not this way"); });
    await load().catch(() => {});
    await load().catch(() => {});
    expect(plain).toBe(2);
  });
});
