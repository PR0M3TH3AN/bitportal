import * as THREE from "three";
import { describe, expect, it } from "vitest";
import { noteHit } from "nswp-sdk/three";
import { createHandAim, type AimedMenus } from "../src/shared/hand-pointer";
import { aimTargets } from "../src/walk/aim-targets";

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

const up = (p: ReturnType<typeof page>, i: number) => p.hands[i]!.dispatchEvent({ type: "selectend" } as never);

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

  it("keeps the line while both hands sway over the menu, on and off its buttons, and gives it to a press at once", () => {
    for (const [left, right] of [[50, 40], [40, 40], [45, 60]] as const) {
      const p = page();
      const at = (t: number) => {
        // Three degrees each way, a metre off: over the button's edge and back.
        p.point(0, 25, left + 5.2 * Math.sin(5 * t));
        p.point(1, 25, right + 5.2 * Math.sin(4 * t));
        return p.frames().hand;
      };
      at(0);
      p.down(1);
      at(0);
      up(p, 1);
      const had = new Set<number | null>();
      for (let t = 0; t < 20; t += 1 / 72) had.add(at(t));
      expect([...had]).toEqual([1]);
      p.down(0);
      expect(at(20)).toBe(0);
    }
  });

  it("gives it to the other hand, on a button, once this one rests on an empty place", () => {
    const p = page();
    p.point(0, 25, 50);
    p.point(1, 25, 50);
    p.frames(5);
    p.down(1);
    p.frames(5);
    up(p, 1);
    p.frames(5);
    p.point(1, 25, 55 + 12);
    expect(p.frames(72).hand).toBe(1);
    expect(p.frames(60).hand).toBe(0);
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
    // The room points at what this gives, asked anew each time.
    expect(await read("src/walk/main.ts")).toContain("const aimable = () => collect(clickables);");
    const { collect } = aimTargets<{ mesh: THREE.Object3D | null }>();
    const [room, board, other] = [new THREE.Group(), new THREE.Group(), new THREE.Group()];
    const [one, two, three] = [new THREE.Mesh(), new THREE.Mesh(), new THREE.Mesh()];
    room.add(board, other);
    board.add(one, two);
    other.add(three);
    const all = [{ mesh: one }, { mesh: two }, { mesh: null }, { mesh: three }];
    expect(collect(all)).toEqual([one, two, three]);
    board.visible = false;
    expect(collect(all)).toEqual([three]);
    board.visible = true;
    two.visible = false;
    expect(collect(all)).toEqual([one, three]);
    room.visible = false;
    expect(collect(all)).toEqual([]);
  });
});

describe("a hand at the keyboard", () => {
  it("types as its trigger goes down, and that press is nothing else's as it is let go", () => {
    const { menu, pressed } = board();
    const said: string[] = [];
    const began = new Set<number>();
    let on: string | null = "kb:g";
    const keyboard = {
      pick: () => on,
      down: (hit: string, hand: number) => (began.add(hand), said.push(`down ${hit}`), true),
      up: (hit: string | null, hand: number) => (began.has(hand) ? (said.push(`up ${hit}`), true) : false),
      drop: (hand: number) => void began.delete(hand),
    };
    const panels = { pick: () => on, aim() {}, press: (hit: string) => void pressed.push(hit), boards: () => [], keyboard };
    const hands = [new THREE.Group(), new THREE.Group()];
    const aim = createHandAim(new THREE.Scene(), hands, { console: menu, panels });
    // At the board's "open" button, a metre behind the key.
    const ray = new THREE.Raycaster(new THREE.Vector3(), new THREE.Vector3(-0.25, 0, -1).normalize());
    expect(aim.down(ray, 1)).toBe(true);
    on = null; // the hand slipped off the key as it was let go
    expect(aim.up(ray, 1)).toBe(true);
    aim.drop(1);
    expect(said).toEqual(["down kb:g", "up null"]);
    expect(pressed).toEqual([]);
    // The next press, begun off the keyboard, is the menu's.
    expect(aim.down(ray, 1)).toBe(false);
    expect(aim.up(ray, 1)).toBe(false);
    expect(aim.pick(ray)).toMatchObject({ of: "menu", id: "open" });
  });
});
