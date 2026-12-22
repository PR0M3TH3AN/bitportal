import { expect, it } from "vitest";
import { fitted, isPicture, photoToSend, plainPng } from "../src/agents/photo.js";
import { readSession, whyNoFiles } from "../src/shared/agents-format.js";

const computer = { temporaryFiles: true, version: "1", trouble: "" };
const app = { id: "a1111111-1111-4111-8111-111111111111", kind: "claude", where: "app", title: "Wall", state: "idle", can: ["send"], remote: "https://claude.ai/code/session_01TestDesktopThread" };

it("offers files to a Claude app thread only where its computer says so", () => {
  expect(whyNoFiles(readSession({ ...app, files: true }), computer)).toBe("");
  expect(whyNoFiles(readSession(app), computer)).toMatch(/needs an update/);
  expect(whyNoFiles(readSession({ ...app, files: "yes" }), computer)).toMatch(/needs an update/);
  expect(readSession({ ...app, files: true, can: [] })?.files).toBeUndefined();
});
it("keeps offering them to other threads by their computer, and says why not", () => {
  const saved = readSession({ ...app, where: "saved", remote: undefined });
  expect(whyNoFiles(saved, computer)).toBe("");
  expect(whyNoFiles(saved, { ...computer, trouble: "offline" })).toMatch(/can’t be reached/);
  expect(whyNoFiles(saved, { version: "", trouble: "" })).toMatch(/Still checking/);
  expect(whyNoFiles(saved, { version: "", outdated: true, trouble: "" })).toMatch(/needs an update/);
  expect(whyNoFiles(null, computer)).toBeTruthy();
});
it("fits a photo's long side and never makes it larger", () => {
  expect(fitted(4032, 3024)).toEqual({ width: 2000, height: 1500 });
  expect(fitted(3024, 4032)).toEqual({ width: 1500, height: 2000 });
  expect(fitted(640, 480)).toEqual({ width: 640, height: 480 });
  expect(fitted(9000, 2)).toEqual({ width: 2000, height: 1 });
});
it("takes out what is written beside a screenshot and leaves the picture as it was", () => {
  const part = (type: string, size = 0) => [0, 0, 0, size, ...[...type].map((c) => c.charCodeAt(0)), ...new Array(size + 4).fill(7)];
  const png = (...parts: number[][]) => Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10, ...parts.flat()]);
  const plain = png(part("IHDR", 13), part("IDAT", 9), part("IEND"));
  expect(plainPng(plain)).toEqual(plain);
  for (const type of ["eXIf", "iTXt", "tEXt", "zTXt"]) expect(plainPng(png(part("IHDR", 13), part(type, 5), part("IDAT", 9), part("IEND")))).toEqual(plain);
  expect(plainPng(png(part("IHDR", 13), part("IDAT", 9), part("IEND"), [1, 2, 3]))).toEqual(plain);
  expect(plainPng(plain.slice(0, -4))).toBeNull();
  expect(plainPng(new Uint8Array(40))).toBeNull();
});
it("leaves what isn't a still picture alone", async () => {
  const clip = new File(["x"], "note.webm", { type: "audio/webm" });
  expect(await photoToSend(clip, 10)).toEqual({ file: clip, said: "" });
  expect(isPicture({ name: "dance.gif", type: "image/gif" })).toBe(false);
  expect(isPicture({ name: "IMG_1.HEIC", type: "" })).toBe(true);
  await expect(photoToSend(new File([], "a.jpg"), 10)).rejects.toThrow("under 80 MB");
});
