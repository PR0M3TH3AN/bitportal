import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { createLeadHand } from "nswp-sdk/three";
import { poseOf } from "../src/shared/hand-pose";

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

describe("every page that points with two hands aims with the lead hand first and lights one thing", () => {
  for (const [page, loop] of [
    ["src/walk/main.ts", "for (const i of hands)"],
    ["src/go/vr.ts", "for (const i of lead.order(hands.map(poseOf), t))"],
    ["src/computers/main.ts", "for (const i of lead.order(hands.map(poseOf), t))"],
  ] as const) {
    it(page, async () => {
      const src = await read(page);
      expect(src).toContain("createLeadHand()");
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
