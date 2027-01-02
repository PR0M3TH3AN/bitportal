import * as THREE from "three";
import { afterEach, expect, it, vi } from "vitest";
import { aimTargets } from "../src/walk/aim-targets.js";
import { createCyberspace, type CyberspaceDeps } from "../src/walk/cyberspace.js";

// Exercise the real boards and ray targets without any renderer, relays or kit halls.
vi.mock("nswp-sdk/three", async (original) => ({
  ...await original<typeof import("nswp-sdk/three")>(),
  createDoorHall: () => ({ group: new THREE.Group(), info: () => ({end:{at:10}}), onPage: () => () => {}, dispose() {} }),
  followHall: () => ({ stop() {} }),
}));
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks(); });
async function boards() {
  const pen = new Proxy({ measureText: () => ({width: 100}) }, {
    get: (o, k) => Reflect.get(o,k) ?? (() => {}),
  });
  vi.stubGlobal("document", { body:{ append() {} }, createElement: () => ({
    style:{}, getContext: () => pen, setAttribute() {}, addEventListener() {}, remove() {},
  }) });
  const scene = new THREE.Scene();
  const targets: THREE.Mesh[] = [];
  const cyber = createCyberspace({
    scene, camera: new THREE.PerspectiveCamera(), controls: {},
    addClickable: ({mesh}: {mesh:THREE.Mesh}) => targets.push(mesh),
    motion: () => true, presenting: () => true,
    worlds: () => ({ known:[], strangers:[], listedOnly:true }),
    feed: async () => [], allowed: async () => [], saved: () => ({stretches: [], hint:""}),
  } as unknown as CyberspaceDeps);
  await Promise.resolve();
  scene.updateMatrixWorld();
  return {scene, targets, cyber};
}

function random() {
  let seed = 17;
  return () => (seed = seed * 16807 % 2147483647) / 2147483647;
}

function visible(o: THREE.Object3D) {
  for (let p: THREE.Object3D | null = o; p; p = p.parent) if (!p.visible) return false;
  return true;
}

it("shares the ancestor check for neighboring buttons, with the same order and first hit", async () => {
  const {scene, targets, cyber} = await boards();
  const items = targets.map(mesh => ({mesh}));
  const aim = aimTargets<typeof items[number]>();
  let reads = 0;
  scene.traverse(o => {
    let value = o.visible;
    Object.defineProperty(o, "visible", {
      get() { reads++; return value; }, set(on) { value = on; },
    });
  });
  const expected = targets.filter(visible);
  expect(expected).toHaveLength(16);
  expect(reads).toBe(100);
  reads = 0;
  const actual = aim.collect(items);
  expect(reads).toBe(38);
  expect(actual.map(m => m.id)).toEqual(expected.map(m => m.id));

  const next = random();
  const ray = new THREE.Raycaster();
  for (let i = 0; i < 256; i++) {
    const m = targets[Math.floor(next()*targets.length)]!;
    m.visible = next() > 0.2;
    m.parent!.visible = i % 11 !== 0;
    if (i % 7 === 0) items.unshift({mesh:m});
    if (i % 3 === 0) items.pop();
    items.push({mesh:m});
    if (items.length > 32) items.shift();
    const wanted = items.map(t => t.mesh).filter(visible);
    const got = aim.collect(items);
    expect(got.map(o => o.id)).toEqual(wanted.map(o => o.id));
    for (const o of got) if (aim.byMesh.get(o) !== items.find(t => t.mesh === o)) throw Error("Changed first hit");
    const point = m.getWorldPosition(new THREE.Vector3());
    const normal = new THREE.Vector3(0,0,1).transformDirection(m.matrixWorld);
    ray.set(point.addScaledVector(normal, 2), normal.negate());
    const hits = (meshes: THREE.Object3D[]) => ray.intersectObjects(meshes, false).map(h => [h.object.id, h.distance, h.uv?.toArray()]);
    expect(hits(got)).toEqual(hits(wanted));
  }
  cyber.dispose();
});

it("reuses fixed local matrices while moving parents and live labels still update", async () => {
  const {scene, cyber, targets} = await boards();
  const update = vi.spyOn(THREE.Object3D.prototype, "updateMatrix");
  scene.updateMatrixWorld();
  const calls = update.mock.calls.length;
  update.mockRestore();
  const fixed: THREE.Object3D[] = [];
  cyber.group.traverse(o => { if (!o.matrixAutoUpdate) fixed.push(o); });
  const label = targets.at(-1)!;
  const next = random();
  for (let i = 0; i < 256; i++) {
    cyber.group.position.set(next()*10, i%2, 600 + next());
    cyber.group.rotation.y = next()*Math.PI*2;
    cyber.group.scale.set(i%2 ? -1 : 1, next()+1, i===0 ? 0 : next());
    label.position.x = next();
    scene.updateMatrixWorld(true);
    const before = fixed.map(o => o.matrixWorld.toArray());
    for (const o of fixed) o.matrixAutoUpdate = true;
    scene.updateMatrixWorld(true);
    const after = fixed.map(o => o.matrixWorld.toArray());
    for (const o of fixed) o.matrixAutoUpdate = false;
    expect(before).toEqual(after);
    expect(label.matrix.elements[12]).toBe(label.position.x);
  }
  expect(calls).toBe(35);
  expect(fixed.length).toBe(42);
  cyber.dispose();
});

it("rechecks parents on a stable list and forgets a dropped or replaced action", () => {
  const parent = new THREE.Group();
  const mesh = new THREE.Object3D();
  parent.add(mesh);
  const a = {mesh}, b = {mesh};
  const rows: {mesh:THREE.Object3D | null}[] = [{mesh:null}, a, b];
  const aim = aimTargets<typeof rows[number]>();
  const buffer = aim.collect(rows);
  expect(aim.byMesh.get(mesh)).toBe(a);
  parent.visible = false;
  expect(aim.collect(rows)).toBe(buffer);
  expect(buffer).toHaveLength(0);
  mesh.removeFromParent();
  expect(aim.collect(rows)).toHaveLength(2);
  rows[1] = b;
  aim.collect(rows);
  expect(aim.byMesh.get(mesh)).toBe(b);
  aim.collect([]);
  expect(aim.byMesh.size).toBe(0);
});
