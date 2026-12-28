import { describe, expect, it } from "vitest";
import { createMenuAsk } from "../src/walk/menu-ask";

type Asked = Parameters<ReturnType<typeof createMenuAsk>["ask"]>[0];
/** One at a time, as the kit's: `end` closes it at once, and whoever asked hears of it a moment later. */
const keyboard = () => {
  let done: ((words: string | null) => void) | null = null;
  const got: Asked[] = [];
  return {
    got,
    get open() { return !!done; },
    ask: (o: Asked) => (got.push(o), new Promise<string | null>((resolve) => void (done = resolve))),
    end(words: string | null) { const was = done; done = null; was?.(words); },
  };
};

describe("words asked for by the headset's menu", () => {
  it("are asked for with the whole question, and the answer comes back", async () => {
    const keys = keyboard();
    const menu = createMenuAsk(() => keys);
    const question = { title: "A number", value: "12", fits: "number", id: "row", about: "it", does: "Set" } as Asked;
    const words = menu.ask(question);
    expect(keys.got[0]).toBe(question);
    expect(menu.typing).toBe(true);
    keys.end("127");
    expect(await words).toBe("127");
    expect(menu.typing).toBe(false);
  });

  it("still count as being typed when one press ends a field and asks for the next", async () => {
    const keys = keyboard();
    const menu = createMenuAsk(() => keys);
    const first = menu.ask({ title: "Add a computer" });
    keys.end(null);
    const second = menu.ask({ title: "A draft" });
    expect(await first).toBeNull();
    await Promise.resolve();
    expect(menu.typing).toBe(true);
    keys.end("Hello");
    expect(await second).toBe("Hello");
    expect(menu.typing).toBe(false);
  });

  it("are not asked for over a keyboard that is up, nor before there is one", async () => {
    const keys = keyboard();
    void keys.ask({ title: "Somebody else's" });
    expect(await createMenuAsk(() => keys).ask({ title: "Mine" })).toBeNull();
    expect(keys.got).toHaveLength(1);
    expect(await createMenuAsk(() => undefined).ask({ title: "Mine" })).toBeNull();
  });
});
