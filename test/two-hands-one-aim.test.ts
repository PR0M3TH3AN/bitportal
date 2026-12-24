import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { createLeadHand } from "nswp-sdk/three";
import { createSteadyLead, poseOf } from "../src/shared/hand-pose";

// Read as the other tests read sources: node's fs, out of the browser's types.
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("a hand's pose, for the kit's lead hand", () => {
  it("is where it is in the world, pointing along its own -z, and null while it isn't shown", () => {
    const rig = new THREE.Group();
    rig.position.set(1, 0, 2);
    const hand = new THREE.Group();
    hand.position.set(0, 1.2, 0);
    hand.rotation.y = Math.PI / 2; // turned left: -z becomes -x
    rig.add(hand);
    const pose = poseOf(hand)!;
    expect(pose.at.map((n) => +n.toFixed(5))).toEqual([1, 1.2, 2]);
    expect(pose.toward.map((n) => +n.toFixed(5) || 0)).toEqual([-1, 0, 0]);
    hand.visible = false;
    expect(poseOf(hand)).toBeNull();
  });

  it("leads the way the kit says: the hand that pressed comes first", () => {
    const lead = createLeadHand();
    const still = { at: [0, 1, 0] as const, toward: [0, 0, -1] as const };
    lead.pressed(0);
    expect(lead.order([still, still], 1)).toEqual([0, 1]);
    lead.pressed(1);
    expect(lead.order([still, still], 2)).toEqual([1, 0]);
    // A hand not shown is left out.
    expect(lead.order([still, null], 3)).toEqual([0]);
  });
});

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

  it("doesn't change hands while they only sway, where the kit's own rule changed it dozens of times", () => {
    expect(changes(createLeadHand(), 3).length).toBeGreaterThan(30);
    for (const sway of [1, 3, 4, 6]) expect(changes(createSteadyLead(), sway)).toEqual([]);
  });

  it("changes at most once a second, however much both move", () => {
    const at = changes(createSteadyLead(), 15);
    expect(at.length).toBeGreaterThan(0);
    for (let i = 1; i < at.length; i++) expect(at[i]! - at[i - 1]!).toBeGreaterThanOrEqual(0.99);
  });

  it("goes over by a clear movement within half a second, and by a press at once, even just after another change", () => {
    const lead = createSteadyLead();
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

describe("every page that points with two hands aims with the lead hand first and lights one thing", () => {
  for (const [page, loop] of [
    ["src/walk/main.ts", "for (const i of hands)"],
    ["src/go/vr.ts", "for (const i of lead.order(hands.map(poseOf), t))"],
    ["src/computers/main.ts", "for (const i of lead.order(hands.map(poseOf), t))"],
  ] as const) {
    it(page, async () => {
      const src = await read(page);
      expect(src).toContain("createSteadyLead()");
      expect(src).toMatch(/addEventListener\("selectstart", \(\) => lead\.pressed\(i\)\)/);
      expect(src).toContain(loop);
      expect(src).toMatch(/lead\.order\((controllers|hands)\.map\(poseOf\), t\)/);
      // The first found is lit, and the loop stops there.
      const at = src.indexOf(loop);
      const indent = src.slice(src.lastIndexOf("\n", at) + 1, at);
      const whole = src.slice(at, src.indexOf(`\n${indent}}`, at));
      // Only there: a hand at the floor, swaying at the visitor's side, doesn't keep the other from being asked.
      expect(whole.match(/\bbreak;/g)).toHaveLength(1);
      expect(whole).toMatch(new RegExp(`\\n${indent}  if \\(\\w+\\) \\{[^]*?\\n${indent}    break;\\n${indent}  \\}`));
    });
  }
});
