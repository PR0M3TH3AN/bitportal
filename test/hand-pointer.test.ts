import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { noteHit } from "nswp-sdk/three";
import { createHandAim, type AimedMenus } from "../src/shared/hand-pointer";

// Read as the other tests read sources: node's fs, out of the browser's types.
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

type Menu = NonNullable<AimedMenus["console"]>;
/** A board a metre across, a metre off, with two buttons on it: "open" to the left, "leave" to the right, careful. */
const board = () => {
  const surface = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial());
  surface.position.z = -1;
  surface.updateMatrixWorld(true);
  const boxes = [{ id: "open", x: 10, y: 40, w: 30, h: 20 }, { id: "leave", x: 60, y: 40, w: 30, h: 20, careful: true }];
  const pressed: string[] = [];
  const state = { up: true, lit: null as string | null };
  const menu: Menu = {
    pick(raycaster) {
      const hit = state.up ? raycaster.intersectObject(surface)[0] : undefined;
      if (!hit?.uv) return null;
      noteHit(raycaster, hit);
      const [x, y] = [hit.uv.x * 100, (1 - hit.uv.y) * 100];
      return boxes.find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h)?.id ?? "pane";
    },
    aim: (hit) => void (state.lit = hit),
    press: (hit) => void pressed.push(hit),
    boards: () => (state.up ? [{ surface, width: 100, height: 100, boxes, menu: true }] : []),
  };
  return { menu, pressed, state };
};
/** Two hands at the eyes' place, each turned to a place on the board (in its hundredths), and the aim over it. */
const page = (as: "console" | "crossing" = "console") => {
  const { menu, pressed, state } = board();
  const hands = [new THREE.Group(), new THREE.Group()];
  const aim = createHandAim(new THREE.Scene(), hands, { [as]: menu });
  const camera = new THREE.PerspectiveCamera();
  const raycaster = new THREE.Raycaster();
  const ray = (i: number) => {
    raycaster.ray.origin.setFromMatrixPosition(hands[i]!.matrixWorld);
    raycaster.ray.direction.set(0, 0, -1).transformDirection(hands[i]!.matrixWorld);
    return raycaster;
  };
  const point = (i: number, x: number, y: number) => {
    // An object that isn't a camera looks along its own +z: turned the other way about.
    hands[i]!.lookAt(-(x / 100 - 0.5), -(0.5 - y / 100), 1);
  };
  const frames = (n = 1) => { for (let k = 0; k < n; k++) aim.update(1 / 72, camera, { ray, world: () => ({ what: "floor" }) }); return aim.seen(); };
  const press = (i: number) => { const on = aim.pick(ray(i)); if (on) aim.press(on); };
  const down = (i: number) => (hands[i] as THREE.Object3D<{ selectstart: object } & THREE.Object3DEventMap>).dispatchEvent({ type: "selectstart" });
  return { aim, hands, state, pressed, point, frames, press, down };
};

describe("a hand at a menu", () => {
  it("lights what a press then presses, with the line and dot on it", () => {
    const p = page();
    p.point(0, 25, 50);
    p.point(1, 50, -400);
    expect(p.frames(20)).toMatchObject({ hand: 0, shown: true, says: "button", line: true });
    expect(p.state.lit).toBe("open");
    p.press(0);
    expect(p.pressed).toEqual(["open"]);
  });

  it("just beside a button is that button's; just beside one that leaves or allows, nothing's", () => {
    const p = page();
    p.point(1, 50, -400);
    p.point(0, 41.5, 50); // 0.85 degrees off "open"
    p.frames(20);
    expect(p.state.lit).toBe("open");
    p.press(0);
    p.point(0, 58.5, 50); // as far off "leave"
    expect(p.frames(20)).toMatchObject({ says: "empty" });
    expect(p.state.lit).not.toBe("leave");
    p.press(0);
    expect(p.pressed.filter((id) => id !== "pane")).toEqual(["open"]);
    p.point(0, 65, 50);
    p.press(0);
    // Its matrix is this frame's: a press before the frame is of where the hand was last drawn.
    p.frames();
    p.press(0);
    expect(p.pressed.at(-1)).toBe("leave");
  });

  it("shows the way to a menu it points beside, and nothing once the menu is away", () => {
    const p = page();
    p.point(1, 50, -400);
    p.point(0, 108, 50);
    expect(p.frames(20)).toMatchObject({ shown: true, says: "near" });
    p.state.up = false;
    expect(p.frames(40)).toMatchObject({ hand: null, shown: false, says: null });
  });

  it("goes to the other hand by its press at once, and a hand that isn't shown has nothing", () => {
    const p = page();
    p.point(0, 25, 50);
    p.point(1, 75, 50);
    expect(p.frames(20).hand).toBe(0);
    p.down(1);
    expect(p.frames(2).hand).toBe(1);
    expect(p.state.lit).toBe("leave");
    p.hands[1]!.visible = false;
    expect(p.frames(2).hand).toBe(0);
    p.hands[0]!.visible = false;
    expect(p.frames(40)).toMatchObject({ hand: null, shown: false });
  });

  it("is drawn after the crossing's card while that is up, and in its usual place elsewhere", () => {
    const card = page("crossing");
    card.point(0, 25, 50);
    card.frames(5);
    // three.js sorts by a group's order before any mesh's: the kit's card is a mesh, in no group of its own.
    expect((card.aim.group as THREE.Group).isGroup).toBe(true);
    expect(card.aim.group.renderOrder).toBe(1);
    card.state.up = false;
    card.frames();
    expect(card.aim.group.renderOrder).toBe(0);
  });
});

describe("what the pages do with it", () => {
  it("finds nothing in what is hidden by the group it is in", async () => {
    const src = await read("src/walk/main.ts");
    expect(src).toContain("if (m && inSight(m)) showing.push(m)");
    expect(src).toContain("for (let at: THREE.Object3D | null = o; at; at = at.parent) if (!at.visible) return false;");
  });

  it("asks for an exact press where a row leaves, is public, or changes who they are", async () => {
    const [walk, you] = [await read("src/walk/main.ts"), await read("src/walk/you.ts")];
    expect(walk).toMatch(/label: "Home: your room",\n\s+short: "Home",\n\s+careful: true/);
    const star = walk.slice(walk.indexOf("id: `rate-${n}`"));
    expect(star.slice(0, star.indexOf("act:"))).toContain("careful: true");
    expect(you).toMatch(/id: "identity-another"[^\n]*careful: true/);
    expect(you).toMatch(/id: "back"[^\n]*careful: true/);
  });
});
