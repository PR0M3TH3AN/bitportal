import { expect, it, vi } from "vitest";
import { answerHolds, HOLDS } from "../src/agents/holds.js";

const asked = (change: object = {}) => {
  const port = { postMessage: vi.fn(), close: vi.fn() };
  return { port, event: { isTrusted: true, data: HOLDS, origin: "https://menu.bitbrowser.invalid", source: null, ports: [port], ...change } as unknown as MessageEvent };
};

it("answers BitBrowser once, at once, and begins to keep words that aren't kept yet", () => {
  for (const what of ["", "words", "file", "voice", "sending", "answer"]) {
    const { port, event } = asked(), save = vi.fn();
    answerHolds(event, () => what, save);
    expect(port.postMessage.mock.calls).toEqual([[what]]);
    expect(port.close).toHaveBeenCalledTimes(1);
    expect(save).toHaveBeenCalledTimes(what === "words" ? 1 : 0);
  }
});

it("answers nobody else, and no other question", () => {
  for (const change of [{ origin: "https://portal.bitblocks.network" }, { isTrusted: false }, { source: {} }, { data: "page-actions/1" }, { ports: [] }]) {
    const { port, event } = asked(change), holds = vi.fn(() => "");
    answerHolds(event, holds, () => {});
    expect(holds).not.toHaveBeenCalled();
    expect(port.postMessage).not.toHaveBeenCalled();
  }
});

it("never says that nothing would be lost where it can't tell", () => {
  const { port, event } = asked();
  expect(() => answerHolds(event, () => { throw Error("fault"); }, () => {})).toThrow("fault");
  expect(port.postMessage).not.toHaveBeenCalled();
  expect(port.close).toHaveBeenCalledTimes(1);
});
