import { describe, expect, it } from "vitest";
import { createLeadHand } from "nswp-sdk/three";

// Read as the other tests read sources: node's fs, out of the browser's types.
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

// The kit's own rule since 0.179.0, with the figures BitPortal asked for: held here, as the pages count on it.
describe("with both hands on something, the line", () => {
  const pose = (deg: number, x = 0) => ({ at: [x, 1, 0] as const, toward: [0, -Math.sin((deg * Math.PI) / 180), -Math.cos((deg * Math.PI) / 180)] as const });
  /** Two arms that sway by `sway` degrees each way, 20 seconds at 72 frames a second: when the lead changed. */
  const changes = (lead: ReturnType<typeof createLeadHand>, sway: number) => {
    lead.pressed(0);
    const at: number[] = [];
    let was = 0;
    for (let t = 0; t < 20; t += 1 / 72) {
      const first = lead.order([pose(10 + sway * Math.sin(5 * t), 0.02 * Math.sin(3 * t)), pose(60 + sway * Math.sin(4 * t), 0.02 * Math.sin(2.5 * t))], t)[0]!;
      if (first !== was) at.push(t);
      was = first;
    }
    return at;
  };

  it("doesn't change hands while they only sway", () => {
    for (const sway of [1, 3, 4, 6]) expect(changes(createLeadHand(), sway)).toEqual([]);
  });

  it("changes at most once a second, however much both move", () => {
    const at = changes(createLeadHand(), 15);
    expect(at.length).toBeGreaterThan(0);
    for (let i = 1; i < at.length; i++) expect(at[i]! - at[i - 1]!).toBeGreaterThanOrEqual(0.99);
  });

  it("goes over by a clear movement within half a second, and by a press at once, even just after another change", () => {
    const lead = createLeadHand();
    lead.pressed(0);
    let when = -1;
    for (let t = 0; t < 3 && when < 0; t += 1 / 72) if (lead.order([pose(10), pose(60 - 30 * Math.min(1, Math.max(0, t - 1.5) / 0.8))], t)[0] === 1) when = t - 1.5;
    expect(when).toBeGreaterThan(0);
    expect(when).toBeLessThan(0.5);
    lead.pressed(0);
    expect(lead.order([pose(10), pose(30)], 2)).toEqual([0, 1]);
    expect(lead.lead).toBe(0);
    lead.pressed(1);
    expect(lead.order([pose(10), pose(30)], 2.02)).toEqual([1, 0]);
    // A hand no longer shown gives it up at once.
    expect(lead.order([pose(10), null], 2.04)).toEqual([0]);
  });
});

describe("every page that points with two hands lights and presses by the kit's one rule", () => {
  for (const page of ["src/walk/main.ts", "src/go/vr.ts", "src/computers/main.ts"])
    it(page, async () => {
      const src = await read(page);
      expect(src).toContain("createHandAim(scene, ");
      expect(src).toContain("handAim.update(dt, camera, {");
      // A press asks what was lit, before anything of the page's own.
      const select = src.slice(src.indexOf('addEventListener("select", () => {'));
      expect(select.indexOf("handAim.pick(raycaster)")).toBeGreaterThan(0);
      expect(select.indexOf("handAim.pick(raycaster)")).toBeLessThan(select.indexOf("handAim.press(on)"));
      // No second rule of its own beside it.
      expect(src).not.toContain("createLeadHand");
      expect(src).not.toContain("createPressPointer");
    });
});
