import { expect, it } from "vitest";
import { clearOf, shiftFor, staysPut } from "../src/walk/view-clear.js";

const NONE = { top: 0, bottom: 0 };

it("makes way for the bar as told, on a phone 844 high: 61 above and 100 below is 20 up", () => {
  const clear = clearOf({ top: 61, bottom: 100 }, 844, NONE);
  expect(clear).toEqual({ top: 61, bottom: 100 });
  expect(shiftFor(clear, 844)).toBe(20);
  expect(shiftFor(NONE, 844)).toBe(0);
  expect(shiftFor({ top: 90, bottom: 40 }, 844)).toBe(0);
});

it("a bar not laid out yet, told as the whole height, moves nothing: the picture stays as it was", () => {
  expect(clearOf({ top: 67, bottom: 844 }, 844, NONE)).toEqual(NONE);
  const last = { top: 61, bottom: 100 };
  expect(clearOf({ top: 50, bottom: 844 }, 844, last)).toEqual(last);
});

it("the room looks before each of its first pictures, and when it is told, not only every half second", async () => {
  const { readFileSync } = (await import(["node", "fs"].join(":"))) as { readFileSync(path: string, as: string): string };
  const room = readFileSync("src/walk/main.ts", "utf8");
  expect(room).toContain("controls.onCover(makeWay);");
  const look = room.indexOf("if (!firstPicture.info.by) makeWay();");
  expect(look).toBeGreaterThan(0);
  expect(look).toBeLessThan(room.indexOf("crossing.renderFrame(renderer, drawWorld);"));
});

it("stays where it is for a label's second line, 6 pixels, and not for the bar itself", () => {
  const [one, two] = [100, 112].map((bottom) => shiftFor({ top: 61, bottom }, 844)) as [number, number];
  expect([one, two]).toEqual([20, 26]);
  expect([staysPut(one, two), staysPut(two, one), staysPut(0, one)]).toEqual([true, true, false]);
});
