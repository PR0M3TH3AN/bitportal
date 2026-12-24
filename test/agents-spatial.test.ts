import { describe, expect, it } from "vitest";
import { describeDrawing, readDrawing, projectedInk } from "../src/agents/spatial.js";
const data = {
  type: "forge-review", version: 1, frame: "recipe-mm-y-up", id: "b".repeat(24), root: "a".repeat(64), world: "c".repeat(24),
  created: 1, text: "Raise this arch", weight: 1, color: "#40ff86", anchorMm: [-100, 1600, -2000],
  view: { positionMm: [0, 1600, 0], xyzw: [0, 0, 0, 1], projection: Array(16).fill(0), scale: 0.5, xr: true },
  marks: [{ mode: "surface", pointsMm: [[-100, 1600, -2000], [0, 1700, -2000], [100, 1600, -2000], [0, 1500, -2000], [-100, 1600, -2000]] }],
};
describe("spatial notes", () => {
  it("keeps the exact level, revision, ink, view and samples without guessing the circled object", () => {
    const parsed = readDrawing(JSON.stringify({ ...data, unrelated: "other draft" }));
    const { strokes, facing, message } = describeDrawing(parsed);
    expect(facing).toEqual([0, 0, -1]);
    expect(strokes[0]).toMatchObject({ shape: "near-closed stroke", centre: [0, 1600, -2000], ray: [0, 0, -1] });
    expect(JSON.parse(message.split("\n").at(-1)!)).toEqual(data);
    expect(message).not.toContain("other draft");
    expect(message).toContain("estimates");
  });
  it("refuses bad revision, inconsistent anchor, wrong frame, malformed quaternion or oversized marks", () => {
    for (const change of [{ root: "latest" }, { anchorMm: [0, 0, 0] }, { frame: "metres" }, { view: { ...data.view, xyzw: [1, 0, 1, 0] } }, { marks: Array(13).fill(data.marks[0]) }])
      expect(() => readDrawing(JSON.stringify({ ...data, ...change }))).toThrow();
  });
});

it("takes a drawing with no words, and places as far as a world reaches", () => {
  const far = [[1_000_000_000, 0, -1_000_000_000], [0, 0, 0]];
  expect(readDrawing(JSON.stringify({ ...data, text: "", anchorMm: far[0], marks: [{ mode: "tip", pointsMm: far }] })).marks[0]!.pointsMm).toEqual(far);
  expect(() => readDrawing(JSON.stringify({ ...data, text: "", anchorMm: far[1], marks: [{ mode: "tip", pointsMm: [far[1]] }] }))).toThrow();
  expect(() => readDrawing(JSON.stringify({ ...data, anchorMm: [1_000_000_001, 0, 0], marks: [{ mode: "tip", pointsMm: [[1_000_000_001, 0, 0]] }] }))).toThrow();
});

it("projects the exact samples, respecting the stored view and omitting points behind it", () => {
  const d = readDrawing(JSON.stringify(data));
  d.view.projection = [1,0,0,0, 0,1,0,0, 0,0,-1,-1, 0,0,-0.2,0];
  d.marks[0]!.pointsMm.push([0,1600,2000]);
  const path = projectedInk(d)[0]!;
  expect(path[0]?.x).toBeCloseTo(-.05);
  expect(path[1]?.y).toBeCloseTo(.05);
  expect(path.at(-1)).toBeNull();
  d.view.xyzw = [0, Math.SQRT1_2, 0, Math.SQRT1_2];
  d.marks[0]!.pointsMm = [[-2000,1600,0]];
  expect(projectedInk(d)[0]![0]?.x).toBeCloseTo(0);
});
