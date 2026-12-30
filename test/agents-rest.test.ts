import { describe, expect, it } from "vitest";
import { readMessages } from "../src/shared/agents-format.js";
import { cutNote, restOf, withoutNote } from "../src/shared/agents-rest.js";
import { xrHistory } from "../src/shared/agents-xr-history.js";
import type { AgentLine, HostAnswer } from "../src/shared/agents.js";

const SESSION = "b1111111-1111-4111-8111-111111111111";
const whole = Array.from({ length: 60 }, (_, i) => `Part ${i}: the frame stays as it is.`).join("\n\n");
const HAS = whole.indexOf("\n\nPart 9:");
const line = (more: Partial<AgentLine> = {}): AgentLine => ({ key: "k", who: "agent", at: 5, text: cutNote(whole.slice(0, HAS), whole.length - HAS), rest: { at: 700, from: HAS, left: whole.length - HAS }, ...more });
/** A computer that has the whole message, and gives `size` characters at a time. */
const computer = (size = 300) => {
  const asked: { at: number; from: number }[] = [];
  return { asked, ask: async (_h: string, _s: string, r: { at: number; from: number }): Promise<HostAnswer> => {
    asked.push(r);
    const words = whole.slice(r.from, r.from + size), next = r.from + words.length;
    return { answered: true, ok: true, why: "", content: { ok: true, rest: { ...r, words, next, left: whole.length - next } } };
  } };
};

describe("Show the rest", () => {
  it("brings a cut message whole, part by part, into the same line", async () => {
    const c = computer(), said: string[] = [];
    const rests = restOf({ ask: c.ask, changed: () => { const l = rests.dress("h", SESSION, one); said.push(`${l.rest!.asking ? "asking" : "rests"} ${l.rest!.left}`); } });
    const one = line();
    expect(rests.dress("h", SESSION, one).text).toBe(one.text);
    await rests.show("h", SESSION, rests.dress("h", SESSION, one));
    const got = rests.dress("h", SESSION, one);
    expect(got.text).toBe(whole);
    expect(got.rest).toEqual({ at: 700, from: HAS, left: 0, first: one.text });
    expect(said[0]).toBe(`asking ${whole.length - HAS}`);
    expect(said.at(-1)).toBe("rests 0");
    expect(rests.dress("h", SESSION, one)).toBe(got); // the same line, as long as nothing came
    expect(rests.dress("h", SESSION, line({ rest: undefined })).rest).toBeUndefined();
    // Another chat, or the same place cut elsewhere, has nothing of it.
    expect(rests.dress("h", "other", line()).text).toBe(one.text);
    rests.clear();
    expect(rests.dress("h", SESSION, line()).text).toBe(one.text);
  });

  it("stops after ten parts until they press again, and goes on where it was", async () => {
    const c = computer(100), rests = restOf({ ask: c.ask, changed: () => {} }), one = line();
    await rests.show("h", SESSION, rests.dress("h", SESSION, one));
    expect(c.asked.length).toBe(10);
    const half = rests.dress("h", SESSION, one);
    expect(half.rest!.left).toBe(whole.length - HAS - 1000);
    expect(half.text).toBe(cutNote(whole.slice(0, HAS + 1000), half.rest!.left));
    while (rests.dress("h", SESSION, one).rest!.left) await rests.show("h", SESSION, rests.dress("h", SESSION, one));
    expect(rests.dress("h", SESSION, one).text).toBe(whole);
  });

  it("a message that grew says how much is missing now, and gets that alone", async () => {
    const c = computer(5000), rests = restOf({ ask: c.ask, changed: () => {} });
    const short = line({ rest: { at: 700, from: HAS, left: 200 } });
    const early = { ...c, ask: async (h: string, s: string, r: { at: number; from: number }) => { const a = await c.ask(h, s, r); return r.from === HAS ? { ...a, content: { ok: true, rest: { ...r, words: whole.slice(HAS, HAS + 200), next: HAS + 200, left: 0 } } } : a; } };
    const growing = restOf({ ask: early.ask, changed: () => {} });
    await growing.show("h", SESSION, short);
    expect(growing.dress("h", SESSION, short).rest!.left).toBe(0);
    const later = growing.dress("h", SESSION, line());
    expect(later.rest!.left).toBe(whole.length - HAS - 200);
    await growing.show("h", SESSION, later);
    expect(growing.dress("h", SESSION, line()).text).toBe(whole);
    expect(rests.dress("h", SESSION, line()).rest!.left).toBe(whole.length - HAS);
  });

  it("says why nothing came, keeps what did, and never mixes in an answer that doesn't fit", async () => {
    const c = computer(100);
    let n = 0, how = "silent";
    const rests = restOf({ changed: () => {}, ask: async (h, s, r) => {
      if (++n < 3) return c.ask(h, s, r);
      if (how === "silent") return { answered: false, ok: false, why: "", content: {} };
      if (how === "no") return { answered: true, ok: false, why: "This message has changed on the computer. Open the chat again.", content: { ok: false } };
      return { answered: true, ok: true, why: "", content: { ok: true, rest: { at: r.at, from: 0, next: 9000, left: 0, words: "another place" } } };
    } }), one = line();
    await rests.show("h", SESSION, one);
    expect(rests.dress("h", SESSION, one).rest).toMatchObject({ why: "Your computer didn’t answer.", left: whole.length - HAS - 200 });
    how = "no";
    await rests.show("h", SESSION, rests.dress("h", SESSION, one));
    expect(rests.dress("h", SESSION, one).rest!.why).toMatch(/Open the chat again/);
    how = "wrong";
    await rests.show("h", SESSION, rests.dress("h", SESSION, one));
    expect(withoutNote(rests.dress("h", SESSION, one).text)).toBe(whole.slice(0, HAS + 200));
  });

  it("nothing that comes after signing out is kept", async () => {
    let go = () => {};
    const gate = new Promise<void>((ok) => (go = ok)), c = computer(5000);
    const rests = restOf({ changed: () => {}, ask: async (h, s, r) => (await gate, c.ask(h, s, r)) });
    const asked = rests.show("h", SESSION, line());
    rests.clear();
    go();
    await asked;
    expect(rests.dress("h", SESSION, line()).rest!.left).toBe(whole.length - HAS);
  });

  it("takes a place from the computer only where one makes sense", () => {
    const rest = (r: unknown, cut = 9) => readMessages({ session: SESSION, turns: [{ who: "agent", words: "Cut", cut, rest: r }] })!.turns[0]!.rest;
    expect(rest({ at: 0, from: 3, more: "x" })).toEqual({ at: 0, from: 3 });
    for (const bad of [undefined, null, 1, {}, { at: -1, from: 3 }, { at: 1.5, from: 3 }, { at: 1, from: 0 }, { at: "1", from: 3 }]) expect(rest(bad)).toBeUndefined();
    expect(rest({ at: 0, from: 3 }, 0)).toBeUndefined();
  });

  it("in a headset it stands on the message's last page, and only there", () => {
    const pressed: string[] = [], base = { at: 1, who: "Claude", agent: true, format: false, outgoing: false };
    const lines = [{ ...base, key: "a", text: "Short." }, { ...base, key: "b", text: "w ".repeat(200), more: "Show the rest", showMore: () => void pressed.push("b") }];
    const target = { host: "h", session: SESSION, paneLines: () => lines } as never;
    const history = xrHistory({ session: () => null, earlier: () => false } as never, () => {});
    history.begin(target);
    const labels = () => history.rows("x", target)!.map((r) => r.label);
    expect(labels()).not.toContain("Show the rest");
    history.rows("x", target)!.find((r) => r.label === "Next page")!.act();
    void history.rows("x", target)!.find((r) => r.label === "Show the rest")!.act();
    expect(pressed).toEqual(["b"]);
    history.rows("x", target)!.find((r) => r.label === "Previous message")!.act();
    expect(labels()).not.toContain("Show the rest");
  });
});
