import { afterEach, expect, it, vi } from "vitest";
import { readInteraction, validAnswers } from "../src/shared/agents-format.js";
import { voiceNote } from "../src/agents/voice-note.js";

const permission = {
  id: "a".repeat(32), expires: 1797792000, kind: "permission", title: "Codex command approval",
  questions: [{ text: "Folder: /repo\nCommand: npm test", options: ["Allow once", "Deny"], free: false }],
};
it("accepts only a complete one-command choice and never a chat answer", () => {
  const request = readInteraction(permission)!;
  expect(request).toEqual(permission);
  for (const choice of [0, 1]) expect(validAnswers(request, [choice])).toBe(true);
  for (const words of [null, [], [2], [0, 0], ["Allow once"], ["I approve"]])
    expect(validAnswers(request, words)).toBe(false);
  expect(readInteraction({ ...permission, scope: "permanent" })).toBeUndefined();
  for (const patch of [{ options: ["Deny", "Allow once"] }, { free: true }, { text: "a\u202eb" },
    { text: "a".repeat(2049) }, { extra: true }])
    expect(readInteraction({ ...permission, questions: [{ ...permission.questions[0], ...patch }] })).toBeUndefined();
});
it("keeps choices and custom answers separate for multipart questions", () => {
  const request = readInteraction({ ...permission, kind: "question", questions: [
    { text: "Material?", options: ["Wood", "Steel"], free: false },
    { text: "Height?", options: [], free: true },
  ] })!;
  expect(validAnswers(request, null)).toBe(true);
  expect(validAnswers(request, [1, "2 metres"])).toBe(true);
  for (const answer of [[1], [1, 0], [1, " "], ["Wood", "2 metres"], [1, "a".repeat(1001)]])
    expect(validAnswers(request, answer)).toBe(false);
});

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });
function mic(delayed = false) {
  vi.useFakeTimers();
  const ready = vi.fn(), stopped = vi.fn(), say = vi.fn();
  const stream = { getTracks: () => [{ stop: stopped }] };
  const button = { setAttribute: vi.fn() } as unknown as HTMLButtonElement;
  let recorder!: Recorder;
  class Recorder {
    static isTypeSupported() { return true; }
    state = "inactive";
    ondataavailable = (_e: {data: Blob}) => {};
    onstop = () => {};
    constructor() { recorder = this; }
    start() { this.state = "recording"; }
    stop() { this.state = "inactive"; if (!delayed) this.onstop(); }
  }
  vi.stubGlobal("document", { hidden: false });
  vi.stubGlobal("navigator", { mediaDevices: { getUserMedia: async () => stream } });
  vi.stubGlobal("MediaRecorder", Recorder);
  const note = voiceNote(button, {} as HTMLButtonElement, ready, say, vi.fn());
  return { note, ready, stopped, say, finish: () => recorder.onstop(), chunk: (size = 8) => recorder.ondataavailable({ data: new Blob([new Uint8Array(size)]) }) };
}
it("stages one audio file for review only after stopping", async () => {
  const { note, ready, stopped, chunk } = mic();
  await note.press();
  chunk();
  expect(ready).not.toHaveBeenCalled();
  await note.press();
  expect(ready).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ type: "audio/webm", size: 8 }));
  expect(stopped).toHaveBeenCalledOnce();
  expect(note.busy()).toBe(false);
});
it("discards late permission, cancelled audio, oversized files and a microphone given while the page is hidden", async () => {
  const { note, ready, stopped, chunk } = mic();
  const pending = note.press();
  note.cancel();
  await pending;
  await note.press();
  chunk();
  note.cancel();
  await note.press();
  chunk(1_999_973);
  vi.stubGlobal("document", { hidden: true });
  await note.press();
  chunk();
  expect(ready).not.toHaveBeenCalled();
  expect(stopped).toHaveBeenCalledTimes(4);
  expect(note.busy()).toBe(false);
});
it("turns the mic off as the page is hidden, and keeps what was said until then for review", async () => {
  const { note, ready, stopped, say, chunk } = mic();
  await note.press();
  chunk();
  vi.stubGlobal("document", { hidden: true });
  note.leave();
  expect(stopped).toHaveBeenCalled();
  expect(note.busy()).toBe(false);
  expect(ready).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ type: "audio/webm", size: 8 }));
  expect(say).toHaveBeenLastCalledWith(expect.stringMatching(/stopped as this went out of sight/));
  // Nothing more is recorded.
  chunk();
  vi.advanceTimersByTime(120000);
  expect(ready).toHaveBeenCalledOnce();
});
it("a microphone still asked for as the page is hidden is let go", async () => {
  const { note, ready, stopped } = mic(), pending = note.press();
  note.leave();
  await pending;
  expect(stopped).toHaveBeenCalledOnce();
  expect(ready).not.toHaveBeenCalled();
  expect(note.busy()).toBe(false);
});
it("stops the mic at the two minute cap", async () => {
  const { note, ready, stopped, chunk } = mic();
  await note.press();
  chunk();
  vi.advanceTimersByTime(120000);
  expect(stopped).toHaveBeenCalledOnce();
  expect(ready).toHaveBeenCalledOnce();
});

it("a browser that never says the recording has stopped: what came until then is kept after three seconds", async () => {
  const { note, ready, stopped, chunk } = mic(true);
  await note.press();
  chunk(12);
  vi.stubGlobal("document", { hidden: true });
  note.leave();
  expect(stopped).toHaveBeenCalledOnce();
  const hide = vi.fn();
  expect(note.afterLeave(hide)).toBe(true);
  vi.advanceTimersByTime(3000);
  await Promise.resolve();
  expect(ready).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ size: 12 }));
  expect(hide).toHaveBeenCalledOnce();
  expect(note.busy()).toBe(false);
});
it("lets the room panel clear the selection only after a hidden recording's final data and stop", async () => {
  const { note, ready, stopped, chunk, finish } = mic(true);
  await note.press();
  vi.stubGlobal("document", { hidden: true });
  note.leave();
  const hide = vi.fn(() => note.cancel());
  if (!note.afterLeave?.(hide)) hide();
  expect(stopped).toHaveBeenCalledOnce();
  expect(hide).not.toHaveBeenCalled();
  chunk(12);
  finish();
  await Promise.resolve();
  expect(ready).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({size:12}));
  expect(hide).toHaveBeenCalledOnce();
  expect(ready.mock.invocationCallOrder[0]).toBeLessThan(hide.mock.invocationCallOrder[0]);
});
