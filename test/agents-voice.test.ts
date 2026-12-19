import { expect, it } from "vitest";
import { phrases, profiles, threadVoice } from "../src/agents/read-aloud.js";

it("gives the two providers different bodies and pitches", () => {
  expect(profiles.codex.pitch).toBeLessThan(profiles.claude.pitch);
  expect(threadVoice("codex","desk/a")).toEqual(threadVoice("codex","desk/a"));
  expect(threadVoice("codex","desk/a")).not.toEqual(threadVoice("codex","desk/b"));
  expect(profiles.codex.shape).not.toBe(profiles.claude.shape);
});
it("bounds speech, keeps long words and excludes spatial data", () => {
  const text = "Reply. " + "Example ".repeat(15) + "x".repeat(140);
  const parts = phrases(text + '\n{"type":"forge-review","secret":1}');
  expect(phrases('Here.\n{"bitagentsFile":{"content":"private"}}')).toEqual(["Here."]);
  expect(parts.every(s => s.length <= 60)).toBe(true);
  expect(parts.join("").replaceAll(" ", "")).toBe(text.replaceAll(" ", ""));
});

it("reads technical prose sentence by sentence without speaking link destinations", () => {
  expect(phrases("**BitPortal** is ready. Open [the UI](https://host/path?secret=a) in VR.\n- Test AI."))
    .toEqual(["Bit Portal is ready.", "Open the U I in V R.", "Test A I."]);
  expect(phrases("  {\"bitagentsFile\":{\"secret\":12}}")).toEqual([]);
  expect(phrases("Wait by the open door, then walk slowly through the entrance into the room.")[0]).toBe("Wait by the open door,");
  for (const kind of ["claude","codex"] as const) {
    const voice = threadVoice(kind,"test");
    expect(voice.pace).toBeLessThanOrEqual(92);
    expect(voice.roughness + voice.breath).toBeLessThanOrEqual(4);
  }
});
