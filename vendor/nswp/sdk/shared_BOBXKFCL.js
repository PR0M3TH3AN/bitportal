import {
  heldCounter,
  itemLightNow,
  onSceneFrame,
  paintHealth,
  runInBox
} from "./shared_K6ECSQ7Q.js";
import {
  allowScript,
  mayHold,
  scriptAllowed,
  showsItems
} from "./shared_XI6EGEZE.js";
import "./shared_GIGW6D57.js";
import "./shared_VSBXP4I7.js";
import "./shared_SVWJED46.js";
import "./shared_QDREWCLE.js";

// packages/sdk/src/play.ts
import {
  hypot3,
  bulletAt,
  bulletTakes,
  BULLET_LIMITS,
  buildDid,
  buildHit,
  buildShot,
  buildState,
  cleanItemsRule,
  itemAllowed,
  isPose,
  createRate,
  flownAs,
  GRAVITY,
  HEALTH,
  howHeld,
  meetsPerson,
  parseDid,
  parseHit,
  parseShot,
  parseState,
  PERSON_SHAPE,
  PLAY_LIMITS,
  shotAt as shotAt2,
  struck
} from "@nswp/core";
import * as THREE4 from "three";

// packages/sdk/src/first-shape.ts
import * as THREE from "three";
var SHAPE_SMALL = 200;
var COPIES_FEW = 64;
var RUN_COPIES = 64;
var RUN_TRIANGLES = 64;
var runsKnown = /* @__PURE__ */ new WeakMap();
var runsMaking = /* @__PURE__ */ new WeakMap();
var copiesKnown = /* @__PURE__ */ new WeakMap();
var copiesMaking = /* @__PURE__ */ new WeakMap();
var copiesAsked = /* @__PURE__ */ new WeakMap();
var listsKnown = /* @__PURE__ */ new WeakMap();
var shapeInverse = new THREE.Matrix4();
var shapeRay = new THREE.Ray();
var oneCopy = new THREE.Mesh();
var copyAt = new THREE.Matrix4();
var copySphere = new Float64Array(4);
var versionOf = (a) => a.version ?? a.data?.version ?? 0;
var isPlain = (position) => !position.isInterleavedBufferAttribute && !position.normalized && !position.isFloat16BufferAttribute;
function runsOf(from, geometry, position) {
  const { index } = geometry;
  const known = from.get(geometry);
  return known && known.position === position && known.index === index && known.of[0] === versionOf(position) && known.of[1] === (index?.version ?? -1) && known.of[2] === position.count && known.of[3] === (index?.count ?? -1) ? known : null;
}
function makeRuns(geometry, position, until = Infinity) {
  const ready = runsOf(runsKnown, geometry, position);
  if (ready) return ready;
  const { index } = geometry;
  const count = index?.count ?? position.count;
  const step = RUN_TRIANGLES * 3;
  let runs = runsOf(runsMaking, geometry, position);
  if (!runs) {
    runs = { position, index, of: [versionOf(position), index?.version ?? -1, position.count, index?.count ?? -1], boxes: new Float64Array(Math.ceil(count / step) * 6), whole: new Float64Array([Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]), made: 0 };
    runsMaking.set(geometry, runs);
  }
  const { boxes, whole } = runs;
  const plain = isPlain(position);
  const [points, size, order] = [position.array, position.itemSize, index?.array];
  const begun = runs.made;
  for (let b = begun; b < boxes.length; b += 6) {
    if (b / 6 % 4 === 3 && b > begun && performance.now() > until) return null;
    const at = b / 6 * step;
    let x0 = Infinity;
    let y0 = Infinity;
    let z0 = Infinity;
    let x1 = -Infinity;
    let y1 = -Infinity;
    let z1 = -Infinity;
    for (let i = at, end = Math.min(count, at + step); i < end; i++) {
      const p = order ? order[i] : i;
      const x = plain ? points[p * size] : position.getX(p);
      const y = plain ? points[p * size + 1] : position.getY(p);
      const z = plain ? points[p * size + 2] : position.getZ(p);
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
      if (z < z0) z0 = z;
      if (z > z1) z1 = z;
    }
    const hair = 1e-6 * (1 + Math.max(x1 - x0, y1 - y0, z1 - z0));
    boxes[b] = x0 - hair;
    boxes[b + 1] = y0 - hair;
    boxes[b + 2] = z0 - hair;
    boxes[b + 3] = x1 + hair;
    boxes[b + 4] = y1 + hair;
    boxes[b + 5] = z1 + hair;
    for (let k = 0; k < 3; k++) {
      whole[k] = Math.min(whole[k], boxes[b + k]);
      whole[k + 3] = Math.max(whole[k + 3], boxes[b + k + 3]);
    }
    runs.made = b + 6;
  }
  runsMaking.delete(geometry);
  runsKnown.set(geometry, runs);
  return runs;
}
var inRuns = (mesh) => !!mesh.geometry?.attributes.position && (mesh.raycast === THREE.Mesh.prototype.raycast || mesh.raycast === THREE.InstancedMesh.prototype.raycast) && !mesh.isSkinnedMesh && !mesh.geometry.morphAttributes.position?.length;
function quickOf(shapes) {
  let quick = listsKnown.get(shapes);
  if (!quick || quick.length !== shapes.length) listsKnown.set(shapes, quick = Uint8Array.from(shapes, (s) => Number(inRuns(s))));
  return quick;
}
function readyShapes(shapes, from, ms) {
  const until = performance.now() + ms;
  const quick = quickOf(shapes);
  for (let i = from; i < shapes.length; i++) {
    const mesh = shapes[i];
    if (!mesh.geometry) continue;
    if (!mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere();
    if (mesh.isSkinnedMesh && !mesh.boundingSphere) mesh.computeBoundingSphere();
    if (quick[i]) {
      const position = mesh.geometry.attributes.position;
      const begun = [runsMaking.get(mesh.geometry), copiesMaking.get(mesh)];
      const done = ((mesh.geometry.index?.count ?? position.count) < SHAPE_SMALL * 3 || !!makeRuns(mesh.geometry, position, until)) && (!mesh.isInstancedMesh || !!makeCopies(mesh, mesh.geometry.boundingSphere, until));
      const again = begun[0] && runsMaking.has(mesh.geometry) && runsMaking.get(mesh.geometry) !== begun[0] || begun[1] && copiesMaking.has(mesh) && copiesMaking.get(mesh) !== begun[1];
      if (!done && !again) return i;
    }
    if (performance.now() > until) return i + 1;
  }
  return shapes.length;
}
var corner = new Float64Array(9);
function mayMeet({ index }, position, i, far) {
  const c = corner;
  const plain = isPlain(position);
  const { array, itemSize } = position;
  for (let k = 0; k < 3; k++) {
    const n = index ? index.array[i + k] : i + k;
    c[k * 3] = plain ? array[n * itemSize] : position.getX(n);
    c[k * 3 + 1] = plain ? array[n * itemSize + 1] : position.getY(n);
    c[k * 3 + 2] = plain ? array[n * itemSize + 2] : position.getZ(n);
  }
  const { origin: o, direction: d } = shapeRay;
  const ax = c[3] - c[0];
  const ay = c[4] - c[1];
  const az = c[5] - c[2];
  const bx = c[6] - c[0];
  const by = c[7] - c[1];
  const bz = c[8] - c[2];
  const px = d.y * bz - d.z * by;
  const py = d.z * bx - d.x * bz;
  const pz = d.x * by - d.y * bx;
  const over = ax * px + ay * py + az * pz;
  const size = (Math.abs(ax) + Math.abs(ay) + Math.abs(az)) * (Math.abs(bx) + Math.abs(by) + Math.abs(bz)) * (Math.abs(d.x) + Math.abs(d.y) + Math.abs(d.z));
  if (!(Math.abs(over) > size * 1e-7)) return true;
  const sx = o.x - c[0];
  const sy = o.y - c[1];
  const sz = o.z - c[2];
  const u = (sx * px + sy * py + sz * pz) / over;
  if (u < -1e-3 || u > 1.001) return false;
  const qx = sy * az - sz * ay;
  const qy = sz * ax - sx * az;
  const qz = sx * ay - sy * ax;
  const v = (d.x * qx + d.y * qy + d.z * qz) / over;
  if (v < -1e-3 || u + v > 1.001) return false;
  const t = (bx * qx + by * qy + bz * qz) / over;
  return !(t < -1e-3 * (1 + far) || t > far + 1e-3 * (1 + far));
}
function entersAt(boxes, b, far) {
  const { origin: o, direction: d } = shapeRay;
  let from = 0;
  let to = far;
  for (let k = 0; k < 3; k++) {
    const at = k === 0 ? o.x : k === 1 ? o.y : o.z;
    const way = k === 0 ? d.x : k === 1 ? d.y : d.z;
    const least = boxes[b + k];
    const most = boxes[b + k + 3];
    if (way === 0) {
      if (at < least || at > most) return -1;
      continue;
    }
    const p = (least - at) / way;
    const q = (most - at) / way;
    from = Math.max(from, Math.min(p, q));
    to = Math.min(to, Math.max(p, q));
    if (from > to) return -1;
  }
  return from;
}
function intoShape(ray, matrixWorld) {
  const e = shapeInverse.copy(matrixWorld).invert().elements;
  shapeRay.origin.copy(ray.ray.origin).applyMatrix4(shapeInverse);
  const { x, y, z } = ray.ray.direction;
  shapeRay.direction.set(e[0] * x + e[4] * y + e[8] * z, e[1] * x + e[5] * y + e[9] * z, e[2] * x + e[6] * y + e[10] * z);
}
function roundCopy(m, a, { center: { x, y, z }, radius }, into, s) {
  for (let k = 0; k < 3; k++) into[s + k] = m[a + k] * x + m[a + 4 + k] * y + m[a + 8 + k] * z + m[a + 12 + k];
  into[s + 3] = radius * Math.sqrt(m[a] ** 2 + m[a + 1] ** 2 + m[a + 2] ** 2 + m[a + 4] ** 2 + m[a + 5] ** 2 + m[a + 6] ** 2 + m[a + 8] ** 2 + m[a + 9] ** 2 + m[a + 10] ** 2);
}
function copiesOf(from, mesh, ball) {
  const known = from.get(mesh);
  return known && known.version === mesh.instanceMatrix.version && known.count === mesh.count && known.ball.equals(ball) ? known : null;
}
var COPIES_TURN = 32;
var COPY_STEPS = 32;
var stepBits = Float64Array.from({ length: COPY_STEPS }, (_, n) => (n & 1) + (n & 2) * 4 + (n & 4) * 16 + (n & 8) * 64 + (n & 16) * 256);
function* copiesInTurns(copies, m) {
  const { count, ball } = copies;
  const spheres = new Float64Array(count * 4);
  const least = [Infinity, Infinity, Infinity];
  const most = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < count; i++) {
    if (i % COPIES_TURN === COPIES_TURN - 1) yield;
    roundCopy(m, i * 16, ball, spheres, i * 4);
    for (let k = 0; k < 3; k++) {
      const at = spheres[i * 4 + k];
      if (at < least[k]) least[k] = at;
      if (at > most[k]) most[k] = at;
    }
  }
  yield;
  const order = new Float64Array(count);
  const steps = (COPY_STEPS - 1e-6) / Math.max(1e-9, most[0] - least[0], most[1] - least[1], most[2] - least[2]);
  const step = (i, k) => stepBits[Math.floor((spheres[i * 4 + k] - least[k]) * steps)] ?? 0;
  for (let i = 0; i < count; i++) order[i] = (step(i, 0) + step(i, 1) * 2 + step(i, 2) * 4) * 2 ** 32 + i;
  order.sort();
  const { which, boxes, places, whole } = copies;
  for (let j = 0; j < count; j++) {
    if (j % COPIES_TURN === 0) yield;
    const i = order[j] % 2 ** 32;
    which[j] = i;
    for (let k = 0; k < 16; k++) places[j * 16 + k] = m[i * 16 + k];
    const r = spheres[i * 4 + 3];
    copies.spheres[j * 4 + 3] = r;
    const b = Math.floor(j / RUN_COPIES) * 6;
    for (let k = 0; k < 3; k++) {
      const at = spheres[i * 4 + k];
      copies.spheres[j * 4 + k] = at;
      const reach = r + 1e-6 * (1 + r);
      if (j % RUN_COPIES === 0 || at - reach < boxes[b + k]) boxes[b + k] = at - reach;
      if (j % RUN_COPIES === 0 || at + reach > boxes[b + k + 3]) boxes[b + k + 3] = at + reach;
      if (at - reach < whole[k]) whole[k] = at - reach;
      if (at + reach > whole[k + 3]) whole[k + 3] = at + reach;
    }
  }
}
function makeCopies(mesh, ball, until = Infinity) {
  const ready = copiesOf(copiesKnown, mesh, ball);
  if (ready) return ready;
  const { count } = mesh;
  let copies = copiesOf(copiesMaking, mesh, ball);
  if (!copies) {
    copies = { version: mesh.instanceMatrix.version, count, ball: ball.clone(), spheres: new Float64Array(count * 4), places: new Float32Array(count * 16), whole: new Float64Array([Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]), which: new Uint32Array(count), boxes: new Float64Array(Math.ceil(count / RUN_COPIES) * 6), making: null };
    copies.making = copiesInTurns(copies, mesh.instanceMatrix.array);
    copiesMaking.set(mesh, copies);
  }
  while (!copies.making.next().done) if (performance.now() > until) return null;
  copies.making = null;
  copiesMaking.delete(mesh);
  copiesKnown.set(mesh, copies);
  return copies;
}
function runsMade(geometry, position) {
  const known = runsKnown.get(geometry);
  return known && known.index === geometry.index && known.of[2] === position.count && known.of[3] === (geometry.index?.count ?? -1) ? known : null;
}
function firstShape(shapes, ray, likely, ready = false) {
  const { far } = ray;
  let first;
  const met = [];
  const ask = (shape) => {
    met.length = 0;
    shape.raycast(ray, met);
    for (const hit of met) if (hit.distance <= far && (!first || hit.distance < first.distance)) first = hit;
    if (first) ray.far = first.distance;
  };
  const passes = (matrixWorld, { center: { x, y, z }, radius: reach }) => {
    const m = matrixWorld.elements;
    const { origin: o, direction: d } = ray.ray;
    const cx = m[0] * x + m[4] * y + m[8] * z + m[12] - o.x;
    const cy = m[1] * x + m[5] * y + m[9] * z + m[13] - o.y;
    const cz = m[2] * x + m[6] * y + m[10] * z + m[14] - o.z;
    const r2 = reach * reach * (m[0] ** 2 + m[1] ** 2 + m[2] ** 2 + m[4] ** 2 + m[5] ** 2 + m[6] ** 2 + m[8] ** 2 + m[9] ** 2 + m[10] ** 2);
    const t = Math.min(ray.far, Math.max(0, cx * d.x + cy * d.y + cz * d.z));
    return (cx - d.x * t) ** 2 + (cy - d.y * t) ** 2 + (cz - d.z * t) ** 2 <= r2;
  };
  const near = [];
  const askRuns = (mesh) => {
    const position = mesh.geometry.attributes.position;
    const triangles = (mesh.geometry.index?.count ?? position.count) / 3;
    if (triangles < SHAPE_SMALL) return ask(mesh);
    const runs = ready ? runsMade(mesh.geometry, position) : makeRuns(mesh.geometry, position);
    if (!runs) return;
    intoShape(ray, mesh.matrixWorld);
    if (entersAt(runs.whole, 0, ray.far) < 0) return;
    near.length = 0;
    for (let run = 0; run * 6 < runs.boxes.length; run++) {
      const at = entersAt(runs.boxes, run * 6, ray.far);
      if (at >= 0) near.push({ run, at });
    }
    if (!near.length) return;
    near.sort((a, b) => a.at - b.at);
    const { drawRange } = mesh.geometry;
    const [start, count] = [drawRange.start, drawRange.count];
    try {
      for (const { run, at } of near) {
        if (at > ray.far) break;
        const from = run * RUN_TRIANGLES * 3;
        const end = Math.min(start + count, from + RUN_TRIANGLES * 3, triangles * 3);
        for (let i = Math.max(start, from); i < end; i += 3) {
          if (!mayMeet(mesh.geometry, position, i, ray.far)) continue;
          [drawRange.start, drawRange.count] = [i, 3];
          ask(mesh);
        }
      }
    } finally {
      [drawRange.start, drawRange.count] = [start, count];
    }
  };
  const quick = quickOf(shapes);
  const askShape = (shape, i) => {
    if (!shape.visible || !shape.layers.test(ray.layers)) return;
    const mesh = shape;
    if (ready && mesh.geometry && !mesh.geometry.boundingSphere) return;
    if (!quick[i]) return ready && shape.isSkinnedMesh && !shape.boundingSphere ? void 0 : ask(shape);
    if (!mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere();
    const ball = mesh.geometry.boundingSphere;
    if (!mesh.isInstancedMesh) return passes(mesh.matrixWorld, ball) ? askRuns(mesh) : void 0;
    const { version } = mesh.instanceMatrix;
    let copies = ready ? copiesKnown.get(mesh) ?? null : copiesOf(copiesKnown, mesh, ball);
    if (!copies && !ready && mesh.count > COPIES_FEW && copiesAsked.get(mesh) === version) copies = makeCopies(mesh, ball);
    if (!copies && ready && mesh.count > COPIES_FEW) return;
    if (!copies) copiesAsked.set(mesh, version);
    const spheres = copies?.spheres ?? copySphere;
    const places = copies?.places ?? mesh.instanceMatrix.array;
    intoShape(ray, mesh.matrixWorld);
    if (copies && entersAt(copies.whole, 0, ray.far) < 0) return;
    const { x: ox, y: oy, z: oz } = shapeRay.origin;
    const { x: dx, y: dy, z: dz } = shapeRay.direction;
    const long = dx * dx + dy * dy + dz * dz;
    [oneCopy.geometry, oneCopy.material] = [mesh.geometry, mesh.material];
    for (let i2 = 0, count = copies?.count ?? mesh.count; i2 < count; i2++) {
      if (copies && i2 % RUN_COPIES === 0 && entersAt(copies.boxes, i2 / RUN_COPIES * 6, ray.far) < 0) {
        i2 += RUN_COPIES - 1;
        continue;
      }
      const s = copies ? i2 * 4 : 0;
      if (!copies) roundCopy(places, i2 * 16, ball, spheres, 0);
      const x = spheres[s] - ox;
      const y = spheres[s + 1] - oy;
      const z = spheres[s + 2] - oz;
      const r = spheres[s + 3];
      const t = Math.min(ray.far, Math.max(0, (x * dx + y * dy + z * dz) / long));
      if ((x - dx * t) ** 2 + (y - dy * t) ** 2 + (z - dz * t) ** 2 > r * r) continue;
      oneCopy.matrixWorld.multiplyMatrices(mesh.matrixWorld, copyAt.fromArray(places, i2 * 16));
      const before = first;
      askRuns(oneCopy);
      shapeRay.origin.set(ox, oy, oz);
      shapeRay.direction.set(dx, dy, dz);
      if (first && first !== before) Object.assign(first, { object: mesh, instanceId: copies ? copies.which[i2] : i2, ...ready ? { turned: oneCopy.matrixWorld.clone() } : {} });
    }
  };
  const begin = likely ? shapes.indexOf(likely) : -1;
  if (begin >= 0) askShape(shapes[begin], begin);
  for (let i = 0; i < shapes.length; i++) if (i !== begin) askShape(shapes[i], i);
  ray.far = far;
  return first;
}

// packages/sdk/src/laser.ts
import * as THREE3 from "three";

// packages/sdk/src/bullets.ts
import { shotAt } from "@nswp/core";
import * as THREE2 from "three";
var BULLET_STREAK = { seconds: 1 / 50, width: 0.015, dots: 1.5 };
var MADE_OF = ["concrete", "metal", "wood", "ground", "water", "glass"];
var throughFog = (fog, far) => {
  if (!fog) return 1;
  if (fog.isFogExp2) return Math.exp(-((fog.density * far) ** 2));
  return 1 - THREE2.MathUtils.smoothstep(far, fog.near, fog.far);
};
var dotAt = (camera, presenting) => {
  if (presenting || typeof innerHeight === "undefined" || !innerHeight) return 1 / 900;
  return 2 * Math.tan(THREE2.MathUtils.degToRad(camera.fov / 2)) / (camera.zoom * innerHeight * Math.min(2, devicePixelRatio || 1));
};
var STREAK_STEPS = 14;
var STREAK_ACROSS = [-1, -0.45, 0, 0.45, 1];
var STREAK_CORE = new THREE2.Color(1, 0.93, 0.78);
var STREAK_EDGE = new THREE2.Color(1, 0.24, 0.05);
function createBulletStreak(chosen) {
  const edge = chosen ? new THREE2.Color(chosen) : STREAK_EDGE;
  const across = STREAK_ACROSS.length;
  const geometry = new THREE2.BufferGeometry();
  const position = new THREE2.BufferAttribute(new Float32Array((STREAK_STEPS + 1) * across * 3), 3);
  const color = new THREE2.BufferAttribute(new Float32Array((STREAK_STEPS + 1) * across * 3), 3);
  geometry.setAttribute("position", position);
  geometry.setAttribute("color", color);
  const index = [];
  for (let i = 0; i < STREAK_STEPS; i++) for (let k = 0; k < across - 1; k++) {
    const a = i * across + k;
    index.push(a, a + 1, a + across, a + 1, a + across + 1, a + across);
  }
  geometry.setIndex(index);
  const mesh = new THREE2.Mesh(geometry, new THREE2.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE2.AdditiveBlending, depthWrite: false, side: THREE2.DoubleSide, toneMapped: false, fog: false }));
  mesh.frustumCulled = false;
  mesh.userData.nswpNoHit = true;
  mesh.raycast = () => {
  };
  const [eye, p, q, side] = [new THREE2.Vector3(), new THREE2.Vector3(), new THREE2.Vector3(), new THREE2.Vector3()];
  const streak = {
    mesh,
    width: BULLET_STREAK.width,
    draw(shot, head, tail, camera, presenting, fog, aside) {
      camera.getWorldPosition(eye);
      const dot = dotAt(camera, presenting) * BULLET_STREAK.dots;
      for (let i = 0; i <= STREAK_STEPS; i++) {
        const f = i / STREAK_STEPS;
        const t = head - (head - tail) * f;
        p.fromArray(shotAt(shot, t));
        q.fromArray(shotAt(shot, t + 1e-4)).sub(p);
        aside?.(p);
        const far = p.distanceTo(eye);
        side.copy(eye).sub(p).cross(q).normalize().multiplyScalar(Math.max(BULLET_STREAK.width, far * dot) / 2);
        const bright = (1 - f) ** 1.4 * throughFog(fog, far);
        STREAK_ACROSS.forEach((x, k) => {
          const at = i * across + k;
          position.setXYZ(at, p.x + side.x * x, p.y + side.y * x, p.z + side.z * x);
          const c = x === 0 ? STREAK_CORE : edge;
          const b = Math.abs(x) === 1 ? 0 : bright * (x === 0 ? 1 : 0.8);
          color.setXYZ(at, c.r * b, c.g * b, c.b * b);
        });
      }
      position.needsUpdate = color.needsUpdate = true;
    },
    points() {
      return Array.from({ length: STREAK_STEPS + 1 }, (_, i) => {
        const at = i * across + 2;
        return [position.getX(at), position.getY(at), position.getZ(at), color.getX(at)];
      });
    },
    dispose() {
      mesh.removeFromParent();
      geometry.dispose();
      mesh.material.dispose();
    }
  };
  return streak;
}
var NAMES = [
  [/water|sea|river|pond/i, "water"],
  [/glass|window|pane/i, "glass"],
  [/concrete|plaster|brick|stone|rock|porcelain|tile/i, "concrete"],
  [/metal|steel|iron|brass|rust|enamel|pipe|locker|radiator/i, "metal"],
  [/wood|plank|timber|crate|tree|bark|\boak|walnut/i, "wood"],
  // What is soft takes one as the ground does.
  [/grass|soil|dirt|earth|ground|terrain|sand|mud|snow|cloth|linen/i, "ground"]
];
function madeOf(hit) {
  for (let o = hit.object; o; o = o.parent) {
    const said = o.userData.nswpMadeOf;
    const kind = typeof said === "function" ? said(hit) : said;
    if (MADE_OF.includes(kind)) return kind;
  }
  const material = struckMaterial(hit);
  for (const words of [material?.name, hit.object.name]) if (words) {
    for (const [word, kind] of NAMES) if (word.test(words)) return kind;
  }
  if (material && !material.metalnessMap && (material.metalness ?? 0) > 0.6) return "metal";
  if (material?.transparent && material.opacity < 0.7) return "glass";
  return "concrete";
}
var struckMaterial = (hit) => {
  const m = hit.object.material;
  return (Array.isArray(m) ? m[hit.face?.materialIndex ?? 0] : m) ?? null;
};
var STRIKES = { marks: 32, bits: 128 };
var STRUCK = {
  concrete: { mark: 0.07, rim: [0.5, 0.48, 0.45], bits: [{ n: 6, color: "#a8a198", own: true, size: 0.1, speed: 1.6, falls: 0.4, life: 0.75, wide: 0.5 }, { n: 5, color: "#8d867c", own: true, size: 7e-3, speed: 4, falls: 9.8, life: 0.6, wide: 0.9 }] },
  metal: { mark: 0.045, rim: [0.95, 1, 1], bits: [{ n: 9, color: "#ffb35a", glow: 1, size: 4e-3, speed: 7, falls: 9.8, life: 0.32, wide: 0.9 }, { n: 1, color: "#ffe2b0", glow: 1, size: 0.09, speed: 0, falls: 0, life: 0.06, wide: 0 }] },
  wood: { mark: 0.05, rim: [0.65, 0.5, 0.35], bits: [{ n: 4, color: "#8f6d47", own: true, size: 0.07, speed: 1.2, falls: 0.4, life: 0.6, wide: 0.5 }, { n: 6, color: "#a9794a", size: 8e-3, speed: 3.4, falls: 9.8, life: 0.7, wide: 0.9 }] },
  ground: { mark: 0.085, rim: [-0.45, -0.45, -0.45], bits: [{ n: 7, color: "#7a6146", own: true, size: 0.14, speed: 2.2, falls: 2.5, life: 0.8, wide: 0.35 }, { n: 5, color: "#4d3b29", size: 0.012, speed: 4.2, falls: 9.8, life: 0.8, wide: 0.6 }] },
  water: { mark: 0, rim: [0, 0, 0], bits: [{ n: 5, color: "#dfe9ee", size: 0.1, speed: 2.6, falls: 7, life: 0.55, wide: 0.15 }, { n: 8, color: "#eef5f8", size: 0.012, speed: 3.6, falls: 9.8, life: 0.7, wide: 0.45 }] },
  glass: { mark: 0.07, rim: [0.9, 0.95, 1], bits: [{ n: 8, color: "#e6f3f5", size: 7e-3, speed: 3.2, falls: 9.8, life: 0.7, wide: 0.9 }, { n: 2, color: "#d9e6e8", size: 0.06, speed: 0.8, falls: 0.5, life: 0.4, wide: 0.6 }] }
};
var markPicture = () => {
  const size = 64;
  const data = new Uint8Array(size * size * 4);
  const ease = THREE2.MathUtils.smoothstep;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const [dx, dy] = [(x + 0.5) / 32 - 1, (y + 0.5) / 32 - 1];
    const [far, a] = [Math.hypot(dx, dy), Math.atan2(dy, dx)];
    const edge = 0.66 + 0.11 * Math.sin(a * 3 + 1) + 0.09 * Math.sin(a * 5 + 4) + 0.08 * Math.sin(a * 11);
    const grain = 0.75 + 0.25 * Math.sin(a * 17 + far * 21) * Math.sin(a * 7 - far * 33);
    data.set([255 * (1 - ease(far, edge - 0.3, edge)) * grain, 255 * (1 - ease(far, 0.2, 0.36 + 0.04 * Math.sin(a * 4))), 0, 255], (y * size + x) * 4);
  }
  const map = new THREE2.DataTexture(data, size, size);
  [map.magFilter, map.minFilter, map.generateMipmaps, map.needsUpdate] = [THREE2.LinearFilter, THREE2.LinearMipmapLinearFilter, true, true];
  return map;
};
var markInk = () => {
  const ink = new THREE2.MeshBasicMaterial({
    map: markPicture(),
    transparent: true,
    depthWrite: false,
    fog: false,
    toneMapped: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
    // Twice this times what is there: a half leaves it as it is.
    blending: THREE2.CustomBlending,
    blendSrc: THREE2.DstColorFactor,
    blendDst: THREE2.SrcColorFactor,
    blendSrcAlpha: THREE2.ZeroFactor,
    blendDstAlpha: THREE2.OneFactor
  });
  ink.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", "vec3 markRim=1.+diffuseColor.r*vColor.rgb; float markHole=1.-.94*diffuseColor.g;").replace("#include <opaque_fragment>", "gl_FragColor=vec4(.5*markRim*markHole,1.);").replace("#include <colorspace_fragment>", "");
  };
  ink.customProgramCacheKey = () => "nswp-mark";
  return ink;
};
function createStrikes(scene) {
  const marks = new THREE2.InstancedMesh(new THREE2.PlaneGeometry(1, 1), markInk(), STRIKES.marks);
  const put = Array.from({ length: STRIKES.marks }, () => null);
  const nowhere = new THREE2.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < STRIKES.marks; i++) marks.setMatrixAt(i, nowhere);
  marks.instanceColor = new THREE2.InstancedBufferAttribute(new Float32Array(STRIKES.marks * 3), 3);
  let nextMark = 0;
  const quad = new THREE2.PlaneGeometry(1, 1);
  const bits = new THREE2.InstancedBufferGeometry();
  bits.index = quad.index;
  bits.setAttribute("position", quad.getAttribute("position"));
  const spread = (size) => new THREE2.InstancedBufferAttribute(new Float32Array(STRIKES.bits * size), size);
  const [from, go, color, how] = [spread(3), spread(3), spread(4), spread(4)];
  bits.setAttribute("bitFrom", from);
  bits.setAttribute("bitGo", go);
  bits.setAttribute("bitColor", color);
  bits.setAttribute("bitHow", how);
  bits.instanceCount = STRIKES.bits;
  for (let i = 0; i < STRIKES.bits; i++) how.setXYZW(i, -100, 1, 0, 0);
  const now = { value: 0 };
  const air = new THREE2.Mesh(bits, new THREE2.ShaderMaterial({
    uniforms: THREE2.UniformsUtils.merge([THREE2.UniformsLib.fog, {}]),
    vertexShader: `
attribute vec3 bitFrom,bitGo;attribute vec4 bitColor,bitHow;
uniform float bitNow;varying vec4 vBit;varying vec2 vAt;
#include <fog_pars_vertex>
void main(){
	float t=bitNow-bitHow.x,k=t/bitHow.y;
	float puff=step(.02,bitHow.z);
	float drag=mix(1.2,5.,puff);
	vec3 go=bitGo*exp(-drag*t)-vec3(0.,bitHow.w*t,0.);
	vec3 at=bitFrom+bitGo*(1.-exp(-drag*t))/drag-vec3(0.,.5*bitHow.w*t*t,0.);
	vec4 mvPosition=viewMatrix*vec4(at,1.);
	float size=k<0.||k>1.?0.:bitHow.z*mix(1.,.35+1.4*sqrt(max(k,0.)),puff);
	vec2 along=(viewMatrix*vec4(go,0.)).xy;
	float speed=length(along);
	along=speed>.01?along/speed:vec2(1.,0.);
	float stretch=size*(1.+(1.-puff)*min(10.,speed*1.6)*bitColor.a);
	mvPosition.xy+=along*position.x*stretch+vec2(-along.y,along.x)*position.y*size;
	vBit=vec4(bitColor.rgb,mix(1.,.42,puff)*(1.-smoothstep(mix(.6,.0,puff),1.,k)));
	vAt=position.xy*2.;
	gl_Position=projectionMatrix*mvPosition;
	#include <fog_vertex>
}`,
    fragmentShader: `
varying vec4 vBit;varying vec2 vAt;
#include <common>
#include <fog_pars_fragment>
void main(){
	float a=vBit.a*(1.-smoothstep(.1,1.,dot(vAt,vAt)));
	if(a<.004)discard;
	gl_FragColor=vec4(vBit.rgb,1.);
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#ifdef USE_FOG
		#ifdef FOG_EXP2
			a*=exp(-fogDensity*fogDensity*vFogDepth*vFogDepth);
		#else
			a*=1.-smoothstep(fogNear,fogFar,vFogDepth);
		#endif
	#endif
	gl_FragColor.a=a;
}`,
    transparent: true,
    depthWrite: false,
    fog: true
  }));
  air.material.uniforms.bitNow = now;
  let nextBit = 0;
  let quietAt = 0;
  for (const mesh of [marks, air]) {
    mesh.frustumCulled = false;
    mesh.visible = false;
    mesh.userData.nswpNoHit = true;
    mesh.raycast = () => {
    };
    scene.add(mesh);
  }
  const info = { marks: 0, bits: 0, last: null };
  const [normal, side, up, m, c, v] = [new THREE2.Vector3(), new THREE2.Vector3(), new THREE2.Vector3(), new THREE2.Matrix4(), new THREE2.Color(), new THREE2.Vector3()];
  const lit = () => Math.min(1.1, itemLightNow() ?? 0.9);
  return {
    info,
    hit(hit, way) {
      const kind = madeOf(hit);
      info.last = kind;
      const what = STRUCK[kind];
      hit.object.updateWorldMatrix(true, false);
      normal.copy(hit.face?.normal ?? v.copy(way).negate());
      const many = hit.object;
      if (hit.face && many.isInstancedMesh && hit.instanceId !== void 0) {
        many.getMatrixAt(hit.instanceId, m);
        normal.transformDirection(m);
      }
      if (hit.face) normal.transformDirection(hit.object.matrixWorld);
      if (normal.dot(way) > 0) normal.negate();
      side.set(0, 1, 0).cross(normal);
      if (side.lengthSq() < 1e-4) side.set(1, 0, 0).cross(normal);
      side.normalize();
      if (what.mark) {
        const turn = Math.random() * Math.PI * 2;
        const size = what.mark * (0.85 + Math.random() * 0.3);
        side.applyAxisAngle(normal, turn);
        up.crossVectors(normal, side);
        m.makeBasis(side, up, normal).scale(v.setScalar(size)).setPosition(v.copy(hit.point).addScaledVector(normal, 2e-3));
        const i = nextMark++ % STRIKES.marks;
        put[i] = { on: hit.object, at: new THREE2.Matrix4().copy(hit.object.matrixWorld).invert().multiply(m) };
        marks.setMatrixAt(i, m);
        marks.instanceColor.setXYZ(i, ...what.rim);
        marks.instanceMatrix.needsUpdate = true;
        marks.instanceColor.needsUpdate = true;
        marks.visible = true;
        info.marks = Math.min(STRIKES.marks, info.marks + 1);
      }
      const own = struckMaterial(hit);
      const light = lit();
      for (const b of what.bits) for (let n = 0; n < b.n; n++) {
        const i = nextBit++ % STRIKES.bits;
        c.set(b.color);
        if (b.own && own?.color && !own.map && own.color.getHex() !== 16777215) c.lerp(own.color, 0.6);
        c.multiplyScalar(b.glow ? 2 : light * (0.85 + Math.random() * 0.3));
        v.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(b.wide).add(normal).normalize().multiplyScalar(b.speed * (0.4 + Math.random() * 0.8));
        from.setXYZ(i, hit.point.x + normal.x * 0.01, hit.point.y + normal.y * 0.01, hit.point.z + normal.z * 0.01);
        go.setXYZ(i, v.x, v.y, v.z);
        color.setXYZW(i, c.r, c.g, c.b, b.glow ?? 0);
        const life = b.life * (0.7 + Math.random() * 0.5);
        how.setXYZW(i, now.value, life, b.size * (0.75 + Math.random() * 0.5), b.falls);
        quietAt = Math.max(quietAt, now.value + life);
        info.bits++;
      }
      for (const a of [from, go, color, how]) a.needsUpdate = true;
      air.visible = true;
      return kind;
    },
    update(dt) {
      now.value += dt;
      if (air.visible && now.value > quietAt) {
        air.visible = false;
        now.value = quietAt = 0;
        for (let i = 0; i < STRIKES.bits; i++) how.setX(i, -100);
        how.needsUpdate = true;
      }
      if (!marks.visible) return;
      let moved = false;
      put.forEach((p, i) => {
        if (!p) return;
        let top = p.on;
        let seen = top.visible;
        while (top.parent) seen = (top = top.parent).visible && seen;
        if (top !== scene) put[i] = null;
        m.multiplyMatrices(p.on.matrixWorld, p.at);
        if (top !== scene || !seen) m.copy(nowhere);
        const was = marks.instanceMatrix.array;
        for (let k = 0; k < 16; k++) if (Math.abs(was[i * 16 + k] - m.elements[k]) > 1e-5) {
          marks.setMatrixAt(i, m);
          moved = true;
          break;
        }
      });
      if (moved) marks.instanceMatrix.needsUpdate = true;
    },
    dispose() {
      for (const mesh of [marks, air]) {
        mesh.removeFromParent();
        mesh.geometry.dispose();
        mesh.material.dispose();
      }
      marks.material.map?.dispose();
      marks.dispose();
    }
  };
}

// packages/sdk/src/laser.ts
var LASER = { dot: 3e-3, least: 1.5, beam: 16e-4, far: 300, others: 60, pieces: [60, 130, 210], clear: 0.02, most: 4, looks: 3, cost: 0.25, apart: 170, aside: 0.87 };
var laserWait = (search, picture) => Math.max(LASER.looks, Math.min(Math.ceil(search / LASER.cost), Math.floor(LASER.apart / Math.max(1, picture))));
var laserTurn = (off) => THREE3.MathUtils.smoothstep(THREE3.MathUtils.radToDeg(off), 2, 8);
var ROUND = 16;
var RINGS = [
  [0, 0.75, 1],
  [0.7, 0.25, 1],
  [1, 0, 0.8],
  [1.5, 0, 0.16],
  [3.4, 0, 0]
];
var RED = [1, 0.035, 0.02];
var dotShape = null;
function roundDot() {
  if (dotShape) return dotShape;
  const at = [];
  const color = [];
  const index = [];
  RINGS.forEach(([far, white, there], r) => {
    for (let k = 0; k < ROUND; k++) {
      const a = k / ROUND * Math.PI * 2;
      at.push(Math.cos(a) * far, Math.sin(a) * far, 0);
      color.push(...RED.map((c) => c + (1 - c) * white), there);
      if (!r) continue;
      const [p, q] = [(r - 1) * ROUND, r * ROUND];
      const n = (k + 1) % ROUND;
      index.push(p + k, q + k, q + n, p + k, q + n, p + n);
    }
  });
  dotShape = new THREE3.BufferGeometry();
  dotShape.setAttribute("position", new THREE3.Float32BufferAttribute(at, 3));
  dotShape.setAttribute("color", new THREE3.Float32BufferAttribute(color, 4));
  dotShape.setIndex(index);
  return dotShape;
}
var unseenByRays = (mesh) => {
  mesh.frustumCulled = false;
  mesh.userData.nswpNoHit = true;
  mesh.raycast = () => {
  };
  mesh.visible = false;
  return mesh;
};
function createLaserSeen(scene) {
  const ink = { vertexColors: true, transparent: true, depthWrite: false, toneMapped: false, fog: false };
  const dot = unseenByRays(new THREE3.Mesh(roundDot(), new THREE3.MeshBasicMaterial({ ...ink })));
  dot.renderOrder = 6;
  const shape = new THREE3.BufferGeometry();
  const ALONG = 6;
  const position = new THREE3.BufferAttribute(new Float32Array(ALONG * 3 * 3), 3);
  const color = new THREE3.BufferAttribute(new Float32Array(ALONG * 3 * 3), 3);
  shape.setAttribute("position", position);
  shape.setAttribute("color", color);
  shape.setIndex([0, 1, 2, 3, 4].flatMap((i) => [0, 1].flatMap((k) => [i * 3 + k, i * 3 + k + 1, i * 3 + k + 3, i * 3 + k + 1, i * 3 + k + 4, i * 3 + k + 3])));
  const beam = unseenByRays(new THREE3.Mesh(shape, new THREE3.MeshBasicMaterial({ ...ink, blending: THREE3.AdditiveBlending, side: THREE3.DoubleSide })));
  scene.add(dot, beam);
  const [eye, p, side, way] = [new THREE3.Vector3(), new THREE3.Vector3(), new THREE3.Vector3(), new THREE3.Vector3()];
  return {
    dot,
    beam,
    draw(lens, to, lands, camera, presenting, world) {
      camera.getWorldPosition(eye);
      const one = dotAt(camera, presenting);
      const far = eye.distanceTo(to);
      dot.visible = lands;
      if (lands) {
        dot.position.copy(to).addScaledVector(p.copy(eye).sub(to).normalize(), Math.min(0.02, 2e-3 + far * 8e-4));
        dot.lookAt(eye);
        dot.scale.setScalar(Math.max(LASER.dot, far * one * LASER.least) / 2);
        dot.updateMatrixWorld();
        dot.material.opacity = throughFog(world.fog, far);
      }
      const said = Number(world.userData.nswpBeams) || 0;
      const air = Math.min(1, LASER.clear + (1 - throughFog(world.fog, 10)) * 2.5 + said * 0.5) * 0.6;
      beam.visible = true;
      way.copy(to).sub(lens);
      const length = way.length();
      const by = Math.min(length, Math.max(0, p.copy(eye).sub(lens).dot(way) / (length || 1)));
      const off = p.copy(lens).addScaledVector(way, by / (length || 1)).distanceTo(eye);
      const along = [0, Math.min(0.5, length / 2), by - off, by, by + off, length].map((x) => Math.min(length, Math.max(0, x)) / (length || 1)).sort((a, b) => a - b);
      along.forEach((f, i) => {
        p.copy(lens).addScaledVector(way, f);
        const far2 = p.distanceTo(eye);
        const wide = Math.max(LASER.beam, far2 * one * 1.2);
        side.copy(eye).sub(p).cross(way).normalize().multiplyScalar(wide);
        const bright = air * Math.min(1, LASER.beam / wide * 3) * (i === ALONG - 1 && !lands ? 0 : throughFog(world.fog, far2));
        for (const k of [-1, 0, 1]) {
          const at = i * 3 + k + 1;
          position.setXYZ(at, p.x + side.x * k, p.y + side.y * k, p.z + side.z * k);
          const b = k ? 0 : bright;
          color.setXYZ(at, RED[0] * b, RED[1] * b, RED[2] * b);
        }
      });
      position.needsUpdate = color.needsUpdate = true;
    },
    hide() {
      dot.visible = beam.visible = false;
    },
    dispose() {
      dot.removeFromParent();
      beam.removeFromParent();
      dot.material.dispose();
      shape.dispose();
      beam.material.dispose();
    }
  };
}

// packages/sdk/src/made-sound.ts
var madeNoise = (seed) => {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 2147483648 - 1;
  };
};
var second = (kind, hz, rate, q = Math.SQRT1_2) => {
  const w = 2 * Math.PI * Math.min(hz, rate * 0.45) / rate;
  const [c, a] = [Math.cos(w), Math.sin(w) / (2 * q)];
  const b1 = kind === "low" ? 1 - c : -(1 + c);
  const b0 = Math.abs(b1) / 2;
  const n = 1 + a;
  let [x1, x2, y1, y2] = [0, 0, 0, 0];
  return (x) => {
    const y = (b0 * x + b1 * x1 + b0 * x2 + 2 * c * y1 - (1 - a) * y2) / n;
    [x2, x1, y2, y1] = [x1, x, y1, y];
    return y;
  };
};
var between = (from, to, rate) => {
  const [lo, hi] = [second("high", from, rate), second("low", to, rate)];
  return (x) => hi(lo(x));
};
function madeAtOnce(making) {
  for (; ; ) {
    const step = making.next();
    if (step.done) return step.value;
  }
}
var PIECE = 256;
function madeSound(seconds, seed, rate = 48e3) {
  const wave = new Float32Array(Math.round(seconds * rate));
  const chance = madeNoise(seed);
  const asked = [];
  function* each(at, long, f) {
    const from = Math.round(at * rate);
    const n = Math.min(wave.length - from, Math.round(long * rate));
    for (let i = Math.max(0, -from); i < n; ) {
      for (const piece = Math.min(n, i + PIECE); i < piece; i++) wave[from + i] += f(i / rate);
      yield;
    }
  }
  function* all(f) {
    for (let i = 0; i < wave.length; ) {
      for (const piece = Math.min(wave.length, i + PIECE); i < piece; i++) wave[i] = f(wave[i], i);
      yield;
    }
  }
  function* noise(at, { from, to, fade, gain, rise = 3e-4 }) {
    const through = between(from, to, rate);
    yield* each(at, rise + fade * 7, (t) => through(chance()) * gain * Math.min(1, t / rise) * Math.exp(-Math.max(0, t - rise) / fade));
  }
  function* ring(at, tones, gain = 1) {
    for (const [hz, loud, fade] of tones) {
      const start = chance() * Math.PI;
      yield* each(at, fade * 7, (t) => Math.sin(2 * Math.PI * hz * t + start) * gain * loud * Math.min(1, t / 25e-5) * Math.exp(-t / fade));
    }
  }
  const then = (making) => (asked.push(making), me);
  const me = {
    blast: (at, { long, gain }) => then(() => each(at, long * 9, (t) => gain * (1 - t / long) * Math.exp(-1.1 * t / long))),
    noise: (at, o) => then(() => noise(at, o)),
    drop: (at, { from, to, slide, fade, gain, rise = 8e-4 }) => then(() => {
      let turn = 0;
      return each(at, fade * 7, (t) => {
        turn += 2 * Math.PI * (to + (from - to) * Math.exp(-t / slide)) / rate;
        return Math.sin(turn) * gain * Math.min(1, t / rise) * Math.exp(-t / fade);
      });
    }),
    ring: (at, tones, gain) => then(() => ring(at, tones, gain)),
    clack: (at, { pitch, gain, fade = 0.018, dull = 1 }) => then(function* () {
      yield* ring(at, [1, 1.62, 2.41, 3.77, 5.2].map((k, i) => [pitch * k, 0.5 * Math.exp(-i * 0.35 * dull), fade / (1 + i * 0.7)]), gain);
      yield* noise(at, { from: pitch * 0.7, to: 9e3 / dull, fade: 35e-4, gain: gain * 1.5 });
    }),
    slide: (at, long, { from, to, gain, grain = 90 }) => then(() => {
      const through = between(from, to, rate);
      return each(at, long, (t) => through(chance()) * gain * Math.sin(Math.PI * t / long) ** 0.7 * (0.7 + 0.3 * Math.sin(2 * Math.PI * grain * t)));
    }),
    crumbs: (from, to, n, { low, high, gain, fade = 4e-3, ring: rings }) => then(function* () {
      for (let i = 0; i < n; i++) {
        const f = ((i + 0.5 + chance() * 0.45) / n) ** 1.5;
        const hz = low * (high / low) ** ((chance() + 1) / 2);
        const loud = gain * (1 - 0.8 * f) * (0.6 + 0.4 * chance());
        if (rings) yield* ring(from + (to - from) * f, [[hz, 1, fade], [hz * 1.71, 0.5, fade * 0.6]], loud);
        else yield* noise(from + (to - from) * f, { from: hz * 0.6, to: hz * 1.6, fade, gain: loud * 2 });
      }
    }),
    back: (echoes) => then(function* () {
      const first = wave.slice();
      for (const [later, gain, top] of echoes) {
        const through = second("low", top, rate, 0.6);
        yield* each(Math.round(later * rate) / rate, wave.length / rate, (t) => gain * through(first[Math.round(t * rate)]));
      }
    }),
    press: (drive) => then(() => all((x) => Math.tanh(x * drive))),
    only: (from, to) => then(() => {
      const through = between(from, to, rate);
      return all(through);
    }),
    *steps(peak) {
      for (const making of asked) yield* making();
      let most = 1e-9;
      yield* all((x) => (most = Math.max(most, Math.abs(x)), x));
      const last = rate * 0.01;
      yield* all((x, i) => x * (peak / most * Math.min(1, (wave.length - 1 - i) / last)));
      return wave;
    },
    done: (peak) => madeAtOnce(me.steps(peak))
  };
  return me;
}

// packages/sdk/src/bullet-sounds.ts
var other = (take, a, b) => take ? b : a;
var MAKE = {
  // ---- what it strikes: the blow itself, what the thing is, and what falls off it
  concrete: (n, rate) => madeSound(0.55, 510 + n, rate).blast(0, { long: 4e-4, gain: 1.1 }).noise(0, { from: 900, to: 8e3, fade: other(n, 6e-3, 8e-3), gain: 2.2 }).noise(1e-3, { from: other(n, 260, 220), to: 1900, fade: 0.024, gain: 3 }).drop(0, { from: other(n, 230, 200), to: 110, slide: 0.012, fade: 0.018, gain: 0.45 }).press(1.3).crumbs(0.05, 0.48, 16, { low: 1800, high: 6500, gain: 0.16, fade: 35e-4 }).steps(0.62),
  metal: (n, rate) => {
    const k = other(n, 1, 1.19);
    return madeSound(0.75, 520 + n, rate).blast(0, { long: 3e-4, gain: 1 }).noise(0, { from: 1800, to: 11e3, fade: 5e-3, gain: 2 }).ring(0, [[412 * k, 0.5, 0.05], [873 * k, 0.55, 0.11], [1467 * k, 0.5, 0.16], [2318 * k, 0.42, 0.13], [3391 * k, 0.3, 0.09], [4987 * k, 0.2, 0.06], [7120 * k, 0.12, 0.035]], 0.62).press(1.2).crumbs(0.03, 0.3, 7, { low: 4e3, high: 9e3, gain: 0.05, fade: 3e-3 }).steps(0.58);
  },
  wood: (n, rate) => {
    const k = other(n, 1, 0.87);
    return madeSound(0.42, 530 + n, rate).noise(0, { from: 500, to: 5200, fade: 5e-3, gain: 2 }).ring(0, [[214 * k, 0.55, 0.026], [402 * k, 0.8, 0.026], [771 * k, 0.5, 0.017], [1322 * k, 0.3, 0.01]], 1).noise(3e-3, { from: 1200, to: 4200, fade: 0.024, gain: 0.5 }).press(1.3).crumbs(0.03, 0.32, 9, { low: 900, high: 3200, gain: 0.12, fade: 5e-3 }).steps(0.55);
  },
  ground: (n, rate) => madeSound(0.55, 540 + n, rate).drop(0, { from: other(n, 175, 155), to: 72, slide: 0.02, fade: 0.035, gain: 0.8 }).noise(0, { from: 130, to: 1100, fade: 0.035, gain: 4 }).noise(2e-3, { from: 900, to: 3600, fade: 0.014, gain: 1.4 }).press(1.1).crumbs(0.07, 0.5, 18, { low: 500, high: 2400, gain: 0.1, fade: 6e-3 }).steps(0.5),
  water: (n, rate) => madeSound(0.7, 550 + n, rate).noise(0, { from: 900, to: 9e3, fade: 0.014, gain: 1.5 }).noise(8e-3, { from: 350, to: 3200, fade: 0.075, gain: 1.4, rise: 0.012 }).drop(0.055, { from: other(n, 240, 280), to: other(n, 820, 960), slide: 0.035, fade: 0.03, gain: 0.8, rise: 6e-3 }).press(1.1).crumbs(0.16, 0.62, 12, { low: 900, high: 2600, gain: 0.09, fade: 0.012, ring: true }).steps(0.5),
  glass: (n, rate) => {
    const k = other(n, 1, 1.13);
    return madeSound(0.75, 560 + n, rate).blast(0, { long: 3e-4, gain: 0.7 }).noise(0, { from: 2600, to: 13e3, fade: 0.012, gain: 2 }).ring(0, [[2210 * k, 0.5, 0.035], [3630 * k, 0.45, 0.05], [5470 * k, 0.35, 0.045], [7930 * k, 0.25, 0.03]], 0.7).press(1.1).crumbs(0.03, 0.66, 22, { low: 3200, high: 9500, gain: 0.13, fade: 0.018, ring: true }).steps(0.52);
  },
  // ---- going past: the hard double snap of something faster than sound, and the air after it
  past: (n, rate) => madeSound(0.22, 570 + n, rate).blast(0, { long: 16e-5, gain: 1.6 }).blast(other(n, 5e-4, 7e-4), { long: 18e-5, gain: -1.4 }).noise(0, { from: 2200, to: 14e3, fade: 28e-4, gain: 1.9 }).press(1.5).noise(4e-3, { from: 1100, to: 5200, fade: 0.032, gain: 0.28, rise: 4e-3 }).steps(0.7),
  // ---- the case: three bounces and a roll on something hard, two dull ones on the ground
  case: (n, rate) => {
    const k = other(n, 1, 1.08);
    const tones = [[3140 * k, 0.6, 0.05], [4730 * k, 0.5, 0.042], [6890 * k, 0.4, 0.03], [9210 * k, 0.25, 0.018]];
    const made = madeSound(0.6, 580 + n, rate);
    for (const [at, gain] of n ? [[0, 1], [0.128, 0.62], [0.212, 0.4], [0.262, 0.25], [0.292, 0.16]] : [[0, 1], [0.104, 0.55], [0.169, 0.42], [0.207, 0.22]]) made.ring(at, tones, gain).noise(at, { from: 3500, to: 12e3, fade: 2e-3, gain: gain * 0.7 });
    return made.slide(0.3, 0.2, { from: 3e3, to: 8e3, gain: 0.05, grain: 34 }).steps(0.2);
  },
  "case-soft": (n, rate) => madeSound(0.2, 590 + n, rate).noise(0, { from: 500, to: 2600, fade: 7e-3, gain: 1 }).noise(other(n, 0.09, 0.11), { from: 600, to: 2200, fade: 6e-3, gain: 0.5 }).ring(0, [[3140, 0.12, 8e-3]]).steps(0.09),
  // ---- the shot from far off: its thump, and the land's rumble after it
  far: (n, rate) => madeSound(1.7, 600 + n, rate).drop(0, { from: 150, to: 66, slide: 0.045, fade: 0.08, gain: 0.8, rise: 4e-3 }).noise(0, { from: 80, to: other(n, 420, 380), fade: 0.1, gain: 4.5, rise: 4e-3 }).noise(0, { from: 300, to: 1500, fade: 0.05, gain: 2, rise: 3e-3 }).press(1.2).back([[0.13, 0.4, 620], [0.29, 0.3, 480], [0.52, 0.22, 380], [0.83, 0.13, 300]]).steps(0.6),
  // ---- the place's answer where it says none of its own: far slopes and trees outside, near walls inside
  open: (n, rate) => madeSound(2.6, 610 + n, rate).noise(0.02, { from: 160, to: 2300, fade: 0.11, gain: 1.3, rise: 0.03 }).noise(other(n, 0.17, 0.2), { from: 130, to: 1500, fade: 0.17, gain: 1, rise: 0.05 }).noise(other(n, 0.43, 0.39), { from: 110, to: 950, fade: 0.25, gain: 0.85, rise: 0.09 }).noise(other(n, 0.86, 0.92), { from: 90, to: 620, fade: 0.36, gain: 0.6, rise: 0.16 }).steps(0.34),
  closed: (n, rate) => {
    const made = madeSound(0.75, 620 + n, rate).noise(4e-3, { from: 220, to: 3600, fade: 0.012, gain: 1.6 }).noise(4e-3, { from: 90, to: 260, fade: 0.03, gain: 1.6 });
    return made.back([[0.011, 0.7, 4200], [0.017, -0.62, 3600], [0.026, 0.55, 3100], [0.037, 0.46, 2700]]).back([[0.041, 0.6, 2400], [0.067, -0.5, 2e3], [0.103, 0.42, 1700], [0.149, -0.33, 1400]]).back([[0.19, 0.4, 1200], [0.27, 0.26, 1e3]]).steps(0.36);
  },
  // ---- the two on the front rail: a rubber switch, and a small firm button
  switch: (n, rate) => madeSound(0.1, 630 + n, rate).clack(2e-3, { pitch: 1450, gain: 0.7, fade: 6e-3, dull: 1.4 }).clack(0.021, { pitch: 2050, gain: 0.45, fade: 5e-3 }).steps(0.2),
  laser: (n, rate) => madeSound(0.06, 640 + n, rate).clack(1e-3, { pitch: 2700, gain: 0.6, fade: 4e-3 }).clack(0.012, { pitch: 3500, gain: 0.3, fade: 3e-3 }).steps(0.14)
};
var BULLET_SOUNDS = Object.keys(MAKE);
var BULLET_MAKING = { ms: 1.5, rest: 8 };
var FIRST = ["switch", "laser", "closed", "case", "concrete", "open"];
function createBulletSounds(context) {
  const kept = /* @__PURE__ */ new Map();
  const last = /* @__PURE__ */ new Map();
  let going = false;
  return {
    get(name) {
      const other2 = last.has(name) ? 1 - last.get(name) : 0;
      const take = kept.has(`${name}-${other2}`) ? other2 : 1 - other2;
      const got = kept.get(`${name}-${take}`) ?? null;
      if (got) last.set(name, take);
      return got;
    },
    ready() {
      if (going) return;
      going = true;
      const names = [...FIRST, ...BULLET_SOUNDS.filter((name) => !FIRST.includes(name))];
      const waiting = [0, 1].flatMap((take) => names.map((name) => [name, take]));
      let making = null;
      const work = () => {
        const until = performance.now() + BULLET_MAKING.ms;
        do {
          making ??= MAKE[waiting[0][0]](waiting[0][1], context.sampleRate);
          const step = making.next();
          if (!step.done) continue;
          const buffer = context.createBuffer(1, step.value.length, context.sampleRate);
          buffer.copyToChannel(step.value, 0);
          kept.set(waiting.shift().join("-"), { buffer, gain: 1 });
          making = null;
        } while (waiting.length && performance.now() < until);
        if (waiting.length) setTimeout(work, BULLET_MAKING.rest);
      };
      setTimeout(work, BULLET_MAKING.rest);
    }
  };
}

// packages/sdk/src/bullet-heard.ts
var SOUND_SPEED = 343;
var PASSING = { near: 5, from: 8 };
var SHOT_CARRIES = { shot: 700, strikes: 70, case: 9 };
var smooth = (x, from, to) => {
  const k = Math.min(1, Math.max(0, (x - from) / (to - from)));
  return k * k * (3 - 2 * k);
};
function shotFrom(metres) {
  const d = Math.max(0, metres);
  return {
    near: 1 / (1 + (d / 22) ** 1.4) * (1 - smooth(d, 90, 220)),
    far: smooth(d, 18, 70) * (0.5 / (1 + d / 150)) * (1 - smooth(d, 450, SHOT_CARRIES.shot)),
    cutoff: Math.round(18e3 * Math.exp(-d / 48) + 700),
    after: d / SOUND_SPEED
  };
}
function createBulletHeard(sounds, random = Math.random) {
  const set = createBulletSounds(sounds.context);
  const said = [];
  const play = (name, from, how) => {
    const sound = set.get(name);
    if (!sound) return;
    said.push(name);
    if (said.length > 24) said.shift();
    sounds.playForeign(sound, from ?? void 0, { rate: anyRate(), ...how });
  };
  const anyRate = () => 1 + (random() * 2 - 1) * 0.03;
  return {
    said,
    ready: () => set.ready(),
    shot(sound, from, place) {
      const d = from?.distance ?? 0;
      if (d > SHOT_CARRIES.shot) return;
      const { near, far, cutoff, after } = shotFrom(d);
      if (near > 0.02) {
        said.push("shot");
        sounds.playForeign(sound, from ?? void 0, { rate: anyRate(), after, crowd: true, ...from ? { gain: near, cutoff } : {} });
      }
      if (far > 0.02) play("far", from, { gain: far, cutoff: Math.max(500, 2600 - d * 4), after, crowd: true });
      if (place && d < 160) play(place, from, { gain: from ? 1 / (1 + d / 60) : 1, cutoff: Math.max(700, 9e3 - d * 60), after, crowd: true });
    },
    falls(on, from) {
      const d = from?.distance ?? 1.6;
      if (on === "water" || d > SHOT_CARRIES.case) return;
      play(on === "ground" ? "case-soft" : "case", from, { gain: 1 / (1 + (d / 3) ** 2), cutoff: on === "wood" ? 4200 : 14e3, after: 0.5 + random() * 0.2 });
    },
    strikes(on, from) {
      const d = from.distance;
      if (d > SHOT_CARRIES.strikes) return;
      play(on, from, { gain: 1 / (1 + (d / 9) ** 1.5) * (1 - smooth(d, 40, SHOT_CARRIES.strikes)), cutoff: Math.round(14e3 * Math.exp(-d / 30) + 900), after: d / SOUND_SPEED, crowd: true });
    },
    passes(from) {
      play("past", from, { gain: 1 / (1 + (from.distance / 3) ** 2) + 0.12, cutoff: 16e3, after: from.distance / SOUND_SPEED, crowd: true });
    },
    clicks: (what) => play(what, null, {})
  };
}

// packages/sdk/src/play.ts
var HEAD_BALL = { radius: 0.14, back: 0.06, up: 0.04 };
var HIT_MARGIN = { metres: 1, seconds: 0.5 };
var LEAD = { far: 8, seconds: 0.25, most: 0.6 };
var BULLET_KICK = { climbs: 0.0105, seconds: 0.15 };
function drawn(width, height, paint, later) {
  if (typeof document === "undefined") {
    const blank = new THREE4.Sprite(new THREE4.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false }));
    blank.userData.nswpNoHit = true;
    return blank;
  }
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const map = new THREE4.CanvasTexture(canvas);
  const draw = () => {
    const g = canvas.getContext("2d");
    g?.clearRect(0, 0, width, height);
    if (g) paint(g);
    map.needsUpdate = true;
  };
  if (later) later.push(draw);
  else draw();
  map.colorSpace = THREE4.SRGBColorSpace;
  const sprite = new THREE4.Sprite(new THREE4.SpriteMaterial({ map, transparent: true, depthTest: false, depthWrite: false }));
  sprite.renderOrder = 999;
  sprite.userData.nswpNoHit = true;
  return sprite;
}
var repaint = (sprite, paint) => {
  const map = sprite.material.map;
  if (!map) return;
  const canvas = map.image;
  const g = canvas.getContext("2d");
  if (!g) return;
  g.clearRect(0, 0, canvas.width, canvas.height);
  paint(g, canvas.width, canvas.height);
  map.needsUpdate = true;
};
function viaOf(shot, t0, t1) {
  const pieces = Math.min(24, Math.ceil((t1 - t0) / 0.03 - 1e-9));
  if (!(pieces > 1)) return {};
  return { via: Array.from({ length: pieces - 1 }, (_, i) => shotAt2(shot, t0 + (t1 - t0) * (i + 1) / pieces)) };
}
function createPlay(o) {
  const things = [];
  const pending = /* @__PURE__ */ new Set();
  const heardShots = /* @__PURE__ */ new Map();
  const rates = /* @__PURE__ */ new Map();
  const bars = /* @__PURE__ */ new Map();
  const countsOf = /* @__PURE__ */ new Map();
  const blinking = /* @__PURE__ */ new Set();
  const mixers = /* @__PURE__ */ new Map();
  const movedOf = /* @__PURE__ */ new Map();
  const stopMoving = (who) => {
    const model2 = movedOf.get(who);
    movedOf.delete(who);
    if (!model2) return;
    const mixer = mixers.get(model2);
    mixer?.stopAllAction();
    mixer?.uncacheRoot(model2);
    mixers.delete(model2);
  };
  const soundsOf = /* @__PURE__ */ new Map();
  const ray = new THREE4.Raycaster();
  const v = new THREE4.Vector3();
  const w = new THREE4.Vector3();
  let clock = 0;
  let lastAt = null;
  let sent = 0;
  let landed = 0;
  let taken = 0;
  let nextId = Math.floor(Math.random() * 1e3);
  const active = () => cleanItemsRule(o.rule()) !== "none" && showsItems();
  const muted = (pubkey) => cleanItemsRule(o.rule()) === "allowed" && !!o.itemsMuted?.(pubkey);
  const hud = new THREE4.Group();
  const unpainted = [];
  hud.userData.nswpNoHit = true;
  if (!o.deferred) o.camera.add(hud);
  const cross = drawn(64, 64, (g) => {
    g.strokeStyle = "rgba(255,255,255,0.9)";
    g.lineWidth = 3;
    g.beginPath();
    g.arc(32, 32, 9, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = "rgba(255,255,255,0.9)";
    g.fillRect(31, 31, 2, 2);
  }, unpainted);
  cross.position.set(0, 0, -1);
  cross.scale.setScalar(0.035);
  cross.visible = false;
  const mark = drawn(64, 64, (g) => {
    g.strokeStyle = "#ffffff";
    g.lineWidth = 6;
    g.lineCap = "round";
    for (const [a, b, c, e] of [[10, 10, 24, 24], [54, 10, 40, 24], [10, 54, 24, 40], [54, 54, 40, 40]]) {
      g.beginPath();
      g.moveTo(a, b);
      g.lineTo(c, e);
      g.stroke();
    }
  }, unpainted);
  mark.position.set(0, 0, -1);
  mark.scale.setScalar(0.07);
  mark.visible = false;
  let markUntil = 0;
  const accent = () => o.theme?.().accent ?? "#7be495";
  const lively = () => (o.theme?.().motion ?? true) && !isPresenting();
  const own = { value: HEALTH.full, full: HEALTH.full, struckAt: -1e9, downUntil: 0, shownUntil: 0, regenAt: 0, flash: 0, painted: -1, shown: 0 };
  const ownBar = drawn(384, 64, (g) => paintHealth(g, 384, 64, { value: own.value, full: own.full, accent: accent() }), unpainted);
  ownBar.scale.set(0.3, 0.05, 1);
  ownBar.material.opacity = 0;
  ownBar.visible = false;
  const edge = drawn(256, 256, (g) => {
    const fade = g.createRadialGradient(128, 128, 70, 128, 128, 180);
    fade.addColorStop(0, "rgba(255,70,60,0)");
    fade.addColorStop(1, "rgba(255,70,60,0.95)");
    g.fillStyle = fade;
    g.fillRect(0, 0, 256, 256);
  }, unpainted);
  edge.position.set(0, 0, -0.6);
  edge.renderOrder = 997;
  edge.visible = false;
  const glitch = drawn(8, 128, (g) => {
    for (let y = 0; y < 128; ) {
      const tall = 1 + Math.floor(Math.random() * 7);
      const kind = Math.random();
      g.fillStyle = kind < 0.55 ? "rgba(0,0,0,0)" : kind < 0.75 ? "rgba(255,255,255,0.5)" : kind < 0.9 ? "rgba(80,240,255,0.45)" : "rgba(255,70,160,0.45)";
      g.fillRect(0, y, 8, tall);
      y += tall;
    }
  }, unpainted);
  if (glitch.material.map) glitch.material.map.wrapT = THREE4.RepeatWrapping;
  glitch.position.set(0, 0, -0.58);
  glitch.renderOrder = 998;
  glitch.visible = false;
  hud.add(cross, mark, ownBar, edge, glitch);
  const paintOwn = () => {
    const down = own.downUntil > 0;
    const growing = own.regenAt ? (clock - own.regenAt) / HEALTH.regenSeconds : 0;
    repaint(ownBar, (g, cw, ch) => paintHealth(g, cw, ch, { value: own.value, full: own.full, accent: accent(), growing, down }));
    own.painted = clock;
  };
  const sayState = () => {
    const said = buildState({ name: "health", value: own.value, full: own.full });
    if (said && o.me()) o.tell(said);
    paintOwn();
    own.shownUntil = clock + 2.5;
    o.onChange?.();
  };
  const soundOf = (item2, name) => {
    const named = item2.sounds[name];
    if (!named || !o.sounds) return Promise.resolve(null);
    let got = soundsOf.get(named.sha256);
    if (!got) {
      got = o.items.sound(item2, name).then((bytes) => bytes && o.sounds ? o.sounds.decode(bytes) : null);
      soundsOf.set(named.sha256, got);
    }
    return got;
  };
  const lastTake = /* @__PURE__ */ new Map();
  const take = (item2, name) => {
    const takes = [name, ...[2, 3, 4].map((n) => `${name}-${n}`)].filter((n) => item2.sounds[n]);
    if (takes.length < 2) return name;
    const others = takes.filter((n) => n !== lastTake.get(`${item2.id}:${name}`));
    const chosen = others[Math.floor(Math.random() * others.length)];
    lastTake.set(`${item2.id}:${name}`, chosen);
    return chosen;
  };
  const heardAt = (at) => {
    const to = at.clone().sub(o.camera.getWorldPosition(new THREE4.Vector3()));
    const distance = to.length();
    const right = new THREE4.Vector3(1, 0, 0).applyQuaternion(o.camera.getWorldQuaternion(new THREE4.Quaternion()));
    return { distance, pan: distance < 0.01 ? 0 : THREE4.MathUtils.clamp(to.normalize().dot(right), -1, 1) * Math.min(1, distance / 1.5) };
  };
  let bulletHeard = null;
  const bulletEars = () => o.sounds?.context ? bulletHeard ??= createBulletHeard(o.sounds) : null;
  const readyBullets = (holds) => {
    if (holds?.sends.some((s) => s.bullet)) bulletEars()?.ready();
  };
  const over = (at, up, far) => {
    if (o.deferred) return void 0;
    ray.set(at, new THREE4.Vector3(0, up, 0));
    ray.far = far;
    return firstShape(worldShapes(), ray);
  };
  const looksFor = /* @__PURE__ */ new Map();
  const mayLook = (who) => {
    let rate = looksFor.get(who);
    if (!rate) looksFor.set(who, rate = createRate(PLAY_LIMITS.perSecond, PLAY_LIMITS.perSecond));
    return rate.take(clock * 1e3);
  };
  const shotHeard = (item2, name, at, who = "") => {
    const ears = bulletEars();
    if (!ears) return;
    const from = at ? heardAt(at) : null;
    if (from && from.distance > SHOT_CARRIES.shot) return;
    const where = at?.clone() ?? o.camera.getWorldPosition(new THREE4.Vector3());
    const looks = !who || mayLook(who);
    const place = !looks || o.sounds?.room?.reverb ? null : over(where, 1, 14) ? "closed" : "open";
    void soundOf(item2, take(item2, name)).then((sound) => sound && ears.shot(sound, from, place));
    if (!looks || from && from.distance > SHOT_CARRIES.case) return;
    const floor = over(where, -1, 4);
    if (floor) ears.falls(madeOf(floor), from);
  };
  const hear = (item2, said, at, who = "") => {
    if (!said || !o.sounds || !active()) return;
    if (o.sounds.context && item2.plays.use && said.replace(/-[2-4]$/, "") === item2.plays.use && item2.sends.some((s) => s.bullet)) return shotHeard(item2, item2.plays.use, at, who);
    const name = take(item2, said);
    void soundOf(item2, name).then((sound) => {
      if (!sound || !o.sounds) return;
      if (!at) return o.sounds.playForeign(sound);
      o.camera.getWorldPosition(v);
      const to = w.copy(at).sub(v);
      const distance = to.length();
      const right = new THREE4.Vector3(1, 0, 0).applyQuaternion(o.camera.getWorldQuaternion(new THREE4.Quaternion()));
      const pan = distance < 0.01 ? 0 : THREE4.MathUtils.clamp(to.normalize().dot(right), -1, 1) * Math.min(1, distance / 1.5);
      o.sounds.playForeign(sound, { distance, pan });
    });
  };
  const poses = /* @__PURE__ */ new WeakMap();
  let clipsSaid = [];
  const animate = (item2, model2, name, who = "") => {
    if (o.deferred && clipsSaid.length < 16) clipsSaid.push({ who, name });
    if (!model2) return;
    const clip = o.items.clips(item2).find((c) => c.name === name);
    if (!clip) return;
    if (who && movedOf.get(who) !== model2) stopMoving(who), movedOf.set(who, model2);
    let mixer = mixers.get(model2);
    if (!mixer) {
      mixer = new THREE4.AnimationMixer(model2);
      mixers.set(model2, mixer);
    }
    const action = mixer.clipAction(clip);
    const pose = isPose(name);
    if (pose) {
      const was = poses.get(model2);
      if (was && was !== action) was.stop();
      poses.set(model2, action);
    }
    action.reset();
    action.setLoop(THREE4.LoopOnce, 1);
    action.clampWhenFinished = pose;
    action.play();
  };
  let solids = [];
  let solidsAt = -1e9;
  let solidsReady = 0;
  let solidsMade = false;
  let readied = false;
  const worldShapes = () => {
    if (clock - solidsAt < 1.5) return solids;
    solidsAt = clock;
    const found = [];
    const walk = (node) => {
      if (node === o.rig || node === o.camera || node.userData.nswpNoHit || !node.visible && !node.userData.nswpComesAndGoes) return;
      const mesh = node;
      if (mesh.isMesh && mesh.geometry) {
        const material = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
        const shape = material && material.side !== THREE4.BackSide && !(material.transparent && material.opacity < 0.35) && material.blending !== THREE4.AdditiveBlending;
        if (shape && (o.solid ? o.solid(mesh) : true)) found.push(mesh);
      }
      for (const child of node.children) walk(child);
    };
    walk(o.scene);
    solids = found;
    solidsReady = 0;
    return solids;
  };
  const floorUnder = (at) => {
    ray.set(w.set(at.x, at.y + 0.05, at.z), new THREE4.Vector3(0, -1, 0));
    ray.far = 60;
    const hit = firstShape(worldShapes(), ray);
    return hit ? hit.point.y : o.rig.getWorldPosition(new THREE4.Vector3()).y;
  };
  const drop = (thing) => {
    if (thing.state === "falling" || thing.state === "lying") return;
    if (thing.shot.slows) return gone(thing);
    o.scene.attach(thing.object);
    thing.state = "falling";
    thing.fall = 0;
    thing.floor = o.deferred ? o.rig.getWorldPosition(new THREE4.Vector3()).y : floorUnder(thing.object.getWorldPosition(new THREE4.Vector3()));
  };
  const TRAIL_STEPS = 14;
  const TRAIL_WIDTH = 0.026;
  const makeTrail = (color) => {
    const geometry = new THREE4.BufferGeometry();
    geometry.setAttribute("position", new THREE4.BufferAttribute(new Float32Array((TRAIL_STEPS + 1) * 6), 3));
    geometry.setAttribute("color", new THREE4.BufferAttribute(new Float32Array((TRAIL_STEPS + 1) * 6), 3));
    const index = [];
    for (let i = 0; i < TRAIL_STEPS; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    geometry.setIndex(index);
    const mesh = new THREE4.Mesh(geometry, new THREE4.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE4.AdditiveBlending, depthWrite: false, side: THREE4.DoubleSide, toneMapped: false }));
    mesh.frustumCulled = false;
    mesh.userData.nswpNoHit = true;
    mesh.userData.base = new THREE4.Color(color);
    o.scene.add(mesh);
    return mesh;
  };
  const dropTrail = (thing) => {
    thing.streak?.dispose();
    thing.streak = null;
    if (!thing.trail) return;
    thing.trail.removeFromParent();
    thing.trail.geometry.dispose();
    thing.trail.material.dispose();
    thing.trail = null;
  };
  const eye = new THREE4.Vector3();
  const asideOf = (thing) => {
    const { lead, shot } = thing;
    if (!lead || lead.lengthSq() < 1e-8) return void 0;
    const from = new THREE4.Vector3().fromArray(shot.from);
    const most = Math.min(LEAD.far, Math.hypot(...shot.velocity) * LEAD.seconds);
    const over2 = thing.landedAt === null ? most : Math.min(most, from.distanceTo(w.fromArray(shotAt2(shot, thing.landedAt))));
    return (at) => void at.addScaledVector(lead, Math.max(0, 1 - at.distanceTo(from) / (over2 || 1)));
  };
  const showSent = () => {
    for (const thing of things) {
      if (!thing.muzzle) continue;
      if (!thing.lead) {
        const now = thing.item === item ? muzzleNow() : null;
        thing.lead = (now ?? thing.muzzle).clone().sub(thing.muzzle);
        if (thing.lead.length() > LEAD.most) thing.lead.set(0, 0, 0);
      }
      const aside = asideOf(thing);
      if (!aside) {
        thing.muzzle = null;
        continue;
      }
      drawTrail(thing);
      if (thing.state !== "flying") continue;
      aside(thing.object.position.fromArray(shotAt2(thing.shot, thing.t)));
      thing.object.updateMatrixWorld();
    }
  };
  const drawTrail = (thing) => {
    if (thing.streak) {
      const head2 = thing.landedAt ?? thing.t;
      const tail2 = Math.max(0, thing.t - BULLET_STREAK.seconds);
      thing.streak.mesh.visible = tail2 < head2 - 1e-5;
      if (thing.streak.mesh.visible) thing.streak.draw(thing.shot, head2, tail2, o.camera, isPresenting(), o.scene.fog, asideOf(thing));
      else if (thing.landedAt !== null) dropTrail(thing);
      return;
    }
    const mesh = thing.trail;
    if (!mesh) return;
    const head = thing.landedAt ?? thing.t;
    const tail = Math.max(0, thing.t - thing.trailSeconds);
    if (tail >= head - 1e-4) return thing.landedAt === null ? void (mesh.visible = false) : dropTrail(thing);
    mesh.visible = true;
    o.camera.getWorldPosition(eye);
    const position = mesh.geometry.getAttribute("position");
    const color = mesh.geometry.getAttribute("color");
    const base = mesh.userData.base;
    const left = Math.min(1, (head - tail) / thing.trailSeconds);
    const p = new THREE4.Vector3();
    const q = new THREE4.Vector3();
    const side = new THREE4.Vector3();
    const aside = asideOf(thing);
    for (let i = 0; i <= TRAIL_STEPS; i++) {
      const f = i / TRAIL_STEPS;
      const t = head - (head - tail) * f;
      p.fromArray(shotAt2(thing.shot, t));
      q.fromArray(shotAt2(thing.shot, Math.max(0, t - 0.01)));
      aside?.(p);
      aside?.(q);
      side.copy(p).sub(q).cross(w.copy(eye).sub(p)).normalize().multiplyScalar(TRAIL_WIDTH / 2 * (1 - f * 0.85));
      position.setXYZ(i * 2, p.x + side.x, p.y + side.y, p.z + side.z);
      position.setXYZ(i * 2 + 1, p.x - side.x, p.y - side.y, p.z - side.z);
      const bright = (1 - f) ** 1.6 * (0.35 + 0.65 * left);
      color.setXYZ(i * 2, base.r * bright, base.g * bright, base.b * bright);
      color.setXYZ(i * 2 + 1, base.r * bright, base.g * bright, base.b * bright);
    }
    position.needsUpdate = true;
    color.needsUpdate = true;
  };
  const goneThings = /* @__PURE__ */ new Map();
  const gone = (thing) => {
    dropTrail(thing);
    thing.object.removeFromParent();
    const at = things.indexOf(thing);
    if (at >= 0) things.splice(at, 1);
    if (!thing.agreed) {
      goneThings.set(`${thing.by}:${thing.shot.id}`, { thing, at: clock });
      for (const [key, g] of goneThings) if (goneThings.size > 64 || clock - g.at > 10) goneThings.delete(key);
    }
  };
  const launch = async (by, item2, asSaid, muzzle = null) => {
    const send = item2.sends.find((s) => s.name === asSaid.name);
    if (!send || !active()) return;
    const shot = flownAs(asSaid, send.bullet);
    const born = clock;
    pending.add(`${by}:${shot.id}`);
    const tints = o.tintsOf?.(by === (o.me() ?? "") ? null : by) ?? {};
    const inner = send.bullet ? new THREE4.Group() : await o.items.sent(item2, shot.name, tints);
    if (!active()) return void pending.delete(`${by}:${shot.id}`);
    inner.position.y -= send.size[1] / 2;
    const object = new THREE4.Group();
    object.userData.nswpNoHit = true;
    object.add(inner);
    object.position.fromArray(shot.from);
    o.scene.add(object);
    const fromSender = things.filter((t) => t.by === by);
    if (fromSender.length >= PLAY_LIMITS.flownEach) gone(fromSender[0]);
    const worldCeiling = typeof o.flownMost === "number" && Number.isFinite(o.flownMost) ? Math.floor(o.flownMost) : PLAY_LIMITS.flown;
    const ceiling = Math.max(1, Math.min(PLAY_LIMITS.flownTop, worldCeiling));
    while (things.length >= ceiling) gone(things[0]);
    const trailSeconds = send.trail ?? 0;
    const trailColor = tints[send.name] ?? item2.tints.find((t) => t.slot === send.name)?.color ?? "#ffffff";
    const thing = { by, shot, send, item: item2, object, t: 0, state: "flying", on: "", agreeBy: null, agreed: false, until: 0, fall: 0, floor: 0, trail: trailSeconds > 0 && !send.bullet ? makeTrail(trailColor) : null, trailSeconds, streak: null, muzzle: o.deferred ? null : muzzle, lead: null, passed: false, landedAt: null, tints, steps: [], stepNo: 0, late: null, ref: "", flooredAt: false, refused: /* @__PURE__ */ new Map() };
    if (send.bullet && (o.tracers === "every" || o.tracers !== "none" && shot.id % 4 === 0)) o.scene.add((thing.streak = createBulletStreak(tints[send.name])).mesh);
    things.push(thing);
    pending.delete(`${by}:${shot.id}`);
    const late = Math.min(PLAY_LIMITS.life, clock - born);
    while (thing.state === "flying" && things.includes(thing) && thing.t < late) fly(thing, Math.min(0.03, late - thing.t + 1e-6));
  };
  const goingAt = ({ shot, t }) => shot.slows ? new THREE4.Vector3().fromArray(shotAt2(shot, t + 1e-3)).sub(w.fromArray(shotAt2(shot, t))).multiplyScalar(1e3) : new THREE4.Vector3(shot.velocity[0], shot.velocity[1] - GRAVITY * t, shot.velocity[2]);
  const stick = (thing, at, onto, on) => {
    thing.object.position.copy(at);
    const going = goingAt(thing);
    if (going.lengthSq() > 1e-6) thing.object.lookAt(w.copy(at).add(going));
    if (onto && !thing.shot.slows) onto.attach(thing.object);
    thing.state = "stuck";
    thing.on = on;
    thing.until = thing.t + thing.shot.stick;
  };
  const self = () => {
    const head = o.camera.getWorldPosition(new THREE4.Vector3());
    const floor = o.rig.getWorldPosition(new THREE4.Vector3()).y;
    return { feet: new THREE4.Vector3(head.x, floor, head.z), height: THREE4.MathUtils.clamp(head.y - floor + 0.12, 0.6, 2.4) };
  };
  const shapeOf = (p) => ({ feet: new THREE4.Vector3(p.head.x, p.head.y - 1.5, p.head.z), height: 1.62 });
  const landedFns = /* @__PURE__ */ new Set();
  const landings = [];
  const hitsSeen = { kept: 0, dropped: 0, late: 0, again: 0, away: 0, muted: 0, unknown: 0 };
  const toldLanded = (came) => {
    landings.push({ ...came, object: came.object ? `${came.object.type}:${came.object.name}` : null });
    if (landings.length > 16) landings.shift();
    o.onLanded?.(came);
    for (const fn of landedFns) fn(came);
  };
  const headMiddle = (eyes, turn) => eyes.clone().add(new THREE4.Vector3(0, HEAD_BALL.up, HEAD_BALL.back).applyQuaternion(turn ?? new THREE4.Quaternion()));
  const partOf = (thing, middle) => {
    const at = thing.landedAt ?? thing.t;
    const speed = thing.shot.slows ? Math.max(1, goingAt(thing).length()) : 0;
    const [before, after, every] = speed ? [2 / speed, 2 / speed, 0.05 / speed] : [0.25, 0.1, 1 / 240];
    for (let t = Math.max(0, at - before); t <= at + after; t += every) {
      if (v.fromArray(shotAt2(thing.shot, t)).distanceTo(middle) <= HEAD_BALL.radius) return "head";
    }
    return "body";
  };
  const passedNear = (thing, person) => {
    const shape = shapeOf(person);
    const lo = shape.feet.y + PERSON_SHAPE.radius;
    const hi = Math.max(lo, shape.feet.y + shape.height - PERSON_SHAPE.radius);
    const most = PERSON_SHAPE.radius + HIT_MARGIN.metres;
    const end = Math.min(PLAY_LIMITS.life, thing.t + HIT_MARGIN.seconds);
    const every = thing.shot.slows ? 0.5 / hypot3(...thing.shot.velocity) : 1 / 60;
    for (let t = 0; t <= end; t += every) {
      const [x, y, z] = shotAt2(thing.shot, t);
      const dy = y < lo ? lo - y : y > hi ? y - hi : 0;
      if (hypot3(x - shape.feet.x, dy, z - shape.feet.z) <= most) return true;
    }
    return false;
  };
  const REFUSED_MOST = 3;
  const reached = (thing, at) => {
    const me = self();
    taken++;
    const effect = thing.item.effects.find((e) => e.of === thing.shot.name && e.state === "health");
    const said = buildHit({ by: thing.by, id: thing.shot.id, at: [at.x - me.feet.x, at.y - me.feet.y, at.z - me.feet.z] });
    if (said) o.tell(said);
    thing.landedAt ??= thing.t;
    toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: at.toArray(), on: o.me() ?? "", object: null, part: partOf(thing, headMiddle(o.camera.getWorldPosition(new THREE4.Vector3()), o.camera.getWorldQuaternion(new THREE4.Quaternion()))), how: "said" });
    hear(thing.item, thing.send.strikes, null);
    if (effect && clock >= own.downUntil) {
      own.value = struck(own.value, effect.take);
      own.struckAt = clock;
      own.regenAt = 0;
      own.flash = 1;
      if (own.value === 0) own.downUntil = clock + HEALTH.downSeconds;
      sayState();
    }
    gone(thing);
  };
  let strikes = null;
  const firstOn = (a, b, likely, whose = "", ready = false) => {
    const way = b.clone().sub(a);
    const length = way.length();
    if (length < 1e-6) return null;
    ray.set(a, way.clone().divideScalar(length));
    ray.far = length;
    const hit = o.deferred ? void 0 : firstShape(ready ? solids : worldShapes(), ray, likely, ready);
    let f = hit ? hit.distance / length : 1.0001;
    let onWorld = !!hit;
    const shapes = [...o.people().filter((p) => p.pubkey !== whose).map(shapeOf), ...bodies.size ? bodyShapes().filter((s) => s.id !== whose) : []];
    for (const shape of shapes) {
      const t = meetsPerson(a.toArray(), b.toArray(), shape.feet.toArray(), shape.height, PERSON_SHAPE.radius);
      if (t !== null && t < f) [f, onWorld] = [t, false];
    }
    return f > 1 ? null : { f, at: a.clone().addScaledVector(way, f), hit: onWorld ? hit : null };
  };
  const fly = (thing, dt) => {
    const a = new THREE4.Vector3().fromArray(shotAt2(thing.shot, thing.t));
    const b = new THREE4.Vector3().fromArray(shotAt2(thing.shot, thing.t + dt));
    const step = b.clone().sub(a);
    const length = step.length();
    let first = 1.0001;
    let done = null;
    if (o.deferred && thing.late) {
      const late = thing.late;
      thing.late = null;
      thing.landedAt = late.t;
      thing.ref = late.ref;
      stick(thing, late.point, null, "world");
      hear(thing.item, thing.send.lands, late.point);
      toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: late.point.toArray(), on: "world", object: null, part: null, how: "flown" });
      return;
    }
    if (!o.deferred && length > 1e-6) {
      ray.set(a, step.clone().divideScalar(length));
      ray.far = length;
      const hit = firstShape(worldShapes(), ray);
      if (hit) {
        first = hit.distance / length;
        done = () => {
          stick(thing, hit.point, hit.object, "world");
          if (thing.shot.slows) {
            const on = (strikes ??= createStrikes(o.scene)).hit(hit, step);
            bulletEars()?.strikes(on, heardAt(hit.point));
          } else hear(thing.item, thing.send.lands, hit.point);
          o.onStruck?.({ object: hit.object, point: hit.point.clone(), by: thing.by, name: thing.shot.name });
          toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: hit.point.toArray(), on: "world", object: hit.object, part: null, how: "flown" });
        };
      }
    }
    const me = o.me();
    const reach = length + PERSON_SHAPE.radius;
    const beyond = (x, z) => (x - a.x) ** 2 + (z - a.z) ** 2 > reach * reach;
    if (me && thing.by !== me && !muted(thing.by)) {
      const mine = self();
      const t = meetsPerson(a.toArray(), b.toArray(), mine.feet.toArray(), mine.height, PERSON_SHAPE.radius);
      if (t !== null && t < first) {
        first = t;
        done = () => reached(thing, a.clone().addScaledVector(step, t));
      }
    }
    for (const p of o.people()) {
      if (p.pubkey === thing.by || beyond(p.head.x, p.head.z)) continue;
      const shape = shapeOf(p);
      const t = meetsPerson(a.toArray(), b.toArray(), shape.feet.toArray(), shape.height, PERSON_SHAPE.radius);
      if (t !== null && t < first) {
        first = t;
        done = () => {
          stick(thing, a.clone().addScaledVector(step, t), p.body, p.pubkey);
          thing.agreeBy = thing.t + PLAY_LIMITS.agree;
        };
      }
    }
    for (const shape of bodies.size ? bodyShapes() : []) {
      if (shape.id === thing.by || beyond(shape.feet.x, shape.feet.z)) continue;
      const t = meetsPerson(a.toArray(), b.toArray(), shape.feet.toArray(), shape.height, PERSON_SHAPE.radius);
      if (t !== null && t < first) {
        first = t;
        done = () => {
          const at = a.clone().addScaledVector(step, t);
          stick(thing, at, shape.body.head, shape.id);
          thing.agreed = true;
          hear(thing.item, thing.send.strikes, at);
          toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: at.toArray(), on: shape.id, object: shape.body.head, part: partOf(thing, headMiddle(bodyAt(shape.body), shape.body.head.getWorldQuaternion(new THREE4.Quaternion()))), how: "flown" });
          if (thing.by === o.me()) {
            hear(thing.item, thing.send.tells, null);
            landed++;
            mark.visible = true;
            markUntil = clock + 0.22;
            o.onChange?.();
          }
        };
      }
    }
    if (thing.shot.slows && !thing.passed && thing.by !== me && o.sounds && !muted(thing.by)) {
      const ears = o.camera.getWorldPosition(new THREE4.Vector3());
      const f = THREE4.MathUtils.clamp(ears.clone().sub(a).dot(step) / (length * length || 1), 0, Math.min(1, first));
      const near = a.clone().addScaledVector(step, f);
      if (f > 0 && f < 1 && near.distanceTo(ears) < PASSING.near && length / dt > SOUND_SPEED && ears.distanceTo(w.fromArray(thing.shot.from)) > PASSING.from) {
        thing.passed = true;
        bulletEars()?.passes(heardAt(near));
      }
    }
    const before = thing.t;
    thing.t += dt;
    if (done) {
      thing.landedAt = before + dt * Math.min(1, first);
      if (thing.shot.slows) thing.t = thing.landedAt;
      return done();
    }
    thing.object.position.copy(b);
    const going = goingAt(thing);
    thing.object.lookAt(w.copy(b).add(going));
    if (thing.shot.slows ? thing.t > BULLET_LIMITS.life || b.distanceTo(w.fromArray(thing.shot.from)) > BULLET_LIMITS.way : thing.t > PLAY_LIMITS.life) gone(thing);
  };
  let item = null;
  let model = null;
  let box = null;
  let scriptState = "none";
  let stoppedBecause = "";
  let words = "";
  let wordsSprite = null;
  let holdingNo = 0;
  const loads = /* @__PURE__ */ new Map();
  const supplies = /* @__PURE__ */ new Map();
  const sentCount = /* @__PURE__ */ new Map();
  const countSent = (who) => void sentCount.set(who, (sentCount.get(who) ?? 0) + 1);
  let scriptWords = "";
  const countWords = () => {
    if (!item) return "";
    const r = item.rounds[0];
    const heldLoad = r ? loads.get(r.of) : void 0;
    const stock = supplies.get(r?.of ?? item.sends[0]?.name ?? "");
    const more = stock ? ` \xB7 ${stock.carried}` : "";
    if (!r || !heldLoad) return stock ? `${stock.carried}` : "";
    return (heldLoad.until ? "Reloading" : `${heldLoad.left} / ${r.count}`) + more;
  };
  const paintWords = () => showWords(scriptWords, true);
  const showWords = (text, fromKit = false) => {
    if (!fromKit) scriptWords = text;
    text = [countWords(), scriptWords].filter((t) => t).join(" \xB7 ");
    words = text;
    if (wordsSprite) {
      repaint(wordsSprite, (g, cw, ch) => {
        if (!text) return;
        g.font = "600 44px system-ui, sans-serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        const wide = Math.min(cw - 8, g.measureText(text).width + 36);
        g.fillStyle = "rgba(8,10,14,0.72)";
        g.beginPath();
        g.roundRect((cw - wide) / 2, 6, wide, ch - 12, 18);
        g.fill();
        g.fillStyle = "#ffffff";
        g.fillText(text, cw / 2, ch / 2 + 2, cw - 24);
      });
    }
    o.onChange?.();
  };
  let pointed = null;
  const wall = () => typeof performance !== "undefined" ? performance.now() : Date.now();
  const aim = (lift, spread = 0) => {
    const said = o.aim?.();
    let from;
    let to;
    const tapped = pointed && wall() < pointed.until ? pointed.to : null;
    pointed = null;
    if (said) ({ from, to } = said);
    else if (tapped || o.sighting?.()) {
      const q = o.camera.getWorldQuaternion(new THREE4.Quaternion());
      const eye2 = o.camera.getWorldPosition(new THREE4.Vector3());
      from = eye2.clone().add(new THREE4.Vector3(tapped ? 0.14 : 0, tapped ? -0.12 : -0.05, -0.35).applyQuaternion(q));
      to = tapped ?? eye2.clone().add(new THREE4.Vector3(0, 0, -18).applyQuaternion(q));
    } else {
      const q = o.camera.getWorldQuaternion(new THREE4.Quaternion());
      const eye2 = o.camera.getWorldPosition(new THREE4.Vector3());
      from = eye2.clone().add(new THREE4.Vector3(0.14, -0.12, -0.35).applyQuaternion(q));
      to = eye2.clone().add(new THREE4.Vector3(0, 0, -18).applyQuaternion(q));
    }
    const muzzle = muzzleNow();
    if (muzzle) from = muzzle;
    return { from, dir: wayTo(from, to, lift, spread) };
  };
  const outOfBarrel = (muzzle, drawn2, thing, whose = "", eyes) => {
    const inHand = drawn2.worldToLocal(muzzle.clone());
    const butt = drawn2.localToWorld(new THREE4.Vector3(inHand.x, inHand.y, thing.size[2] / 2));
    const before = eyes && firstOn(eyes, butt);
    if (eyes && before) return before.at.addScaledVector(butt.sub(eyes).normalize(), -0.02);
    const way = muzzle.clone().sub(butt);
    let f = firstOn(butt, muzzle, null, whose)?.f ?? null;
    if (whose && o.me() && !muted(whose)) {
      const mine = self();
      const t = meetsPerson(butt.toArray(), muzzle.toArray(), mine.feet.toArray(), mine.height, PERSON_SHAPE.radius);
      if (t !== null && (f === null || t < f)) f = t;
    }
    return f === null ? muzzle : butt.addScaledVector(way, f).addScaledVector(way.normalize(), -0.02);
  };
  const bulletAim = (bullet) => {
    const tapped = pointed && wall() < pointed.until ? pointed.to : null;
    const hand = o.aim?.();
    const q = o.camera.getWorldQuaternion(new THREE4.Quaternion());
    const eyeNow = o.camera.getWorldPosition(new THREE4.Vector3());
    const muzzle = muzzleNow();
    let from = muzzle ?? hand?.from.clone() ?? eyeNow.clone().add(new THREE4.Vector3(0.14, -0.12, -0.35).applyQuaternion(q));
    if (muzzle && model && item) from = outOfBarrel(muzzle, model, item, "", hand ? void 0 : eyeNow);
    const ahead = (turn) => new THREE4.Vector3(0, 0, -1).applyQuaternion(turn);
    if (hand || o.sighting?.()) {
      const along = !hand ? ahead(q) : muzzle && model ? ahead(model.getWorldQuaternion(new THREE4.Quaternion())) : hand.to.clone().sub(hand.from).normalize();
      return { from, dir: wayTo(from, from.clone().add(along), bullet.lift, bullet.spread) };
    }
    const looks = tapped ? tapped.clone().sub(eyeNow).normalize() : ahead(q);
    const to = tapped ?? firstOn(eyeNow, eyeNow.clone().addScaledVector(looks, 300))?.at ?? eyeNow.clone().addScaledVector(looks, 300);
    if (to.clone().sub(from).dot(looks) < 0.25) to.copy(from).add(looks);
    const far = Math.min(50, Math.max(0.1, from.distanceTo(to)));
    return { from, dir: wayTo(from, to, liftFor(bullet, far), bullet.spread) };
  };
  const lasersSeen = /* @__PURE__ */ new Map();
  const lasersSpare = [];
  const hideLaser = (one) => {
    one.search = null;
    if (!one.seen) return;
    one.seen.hide();
    lasersSpare.push(one.seen);
    one.seen = null;
  };
  const bulletOf = (thing) => thing?.sends.find((s) => s.bullet)?.bullet ?? null;
  const LEVEL = new THREE4.Vector3(0, 0, -1);
  const laserLine = (one, thing) => {
    const seen = lasersSeen.get(one.who);
    if (seen?.turn) {
      const turn = new THREE4.Quaternion().slerp(one.turned, seen.turn);
      return new THREE4.Ray(one.at.clone(), seen.level.clone().lerp(LEVEL, seen.turn).applyQuaternion(turn).applyQuaternion(one.model.getWorldQuaternion(new THREE4.Quaternion())).normalize());
    }
    if (one.own && !isPresenting() && !o.sighting?.())
      return new THREE4.Ray(o.camera.getWorldPosition(new THREE4.Vector3()), new THREE4.Vector3(0, 0, -1).applyQuaternion(o.camera.getWorldQuaternion(new THREE4.Quaternion())));
    const bullet = bulletOf(thing);
    const from = bullet && muzzleOn(thing, one.model) || one.at.clone();
    const ahead = one.own && !isPresenting() ? new THREE4.Vector3(0, 0, -1).applyQuaternion(o.camera.getWorldQuaternion(new THREE4.Quaternion())) : one.way.clone();
    return new THREE4.Ray(from, bullet ? wayTo(from, from.clone().add(ahead), bullet.lift, 0) : ahead);
  };
  const turnLaser = (x, one) => {
    const was = one.turn;
    const now = laserTurn(LEVEL.angleTo(LEVEL.clone().applyQuaternion(x.turned)));
    if (now && !was) {
      one.level.copy(LEVEL);
      if (one.seen) one.level.copy(one.to).sub(x.at).applyQuaternion(x.model.getWorldQuaternion(new THREE4.Quaternion()).invert()).normalize();
    }
    one.turn = now;
    if (!now === !was) return;
    Object.assign(one, { search: null, began: -1e9, far: one.seen ? one.to.distanceTo(laserLine(x, lampThing(x)).origin) : 0, off: new THREE4.Vector3() });
  };
  function* firstAlong(way, likely, whose) {
    for (let i = 1; i < way.length; i++) {
      yield;
      const met = firstOn(way[i - 1], way[i], likely, whose, true);
      if (met) return met;
    }
    return null;
  }
  const laserPieces = (far) => [...LASER.pieces.filter((x) => x < far), far];
  const straightOn = (from, way, far) => [0, ...laserPieces(far)].map((x) => from.clone().addScaledVector(way, x));
  function* laserSearch(one, thing, likely, nothing) {
    const turned = !!lasersSeen.get(one.who)?.turn;
    const bullet = turned ? null : bulletOf(thing);
    const line = laserLine(one, thing);
    const flatOwn = one.own && !isPresenting();
    const byRing = flatOwn && !turned && !o.sighting?.();
    const far = one.own ? LASER.far : LASER.others;
    let way = straightOn(line.origin, line.direction, far);
    let under = null;
    if (bullet) {
      let from = line.origin;
      let dir = line.direction;
      if (byRing) {
        from = muzzleOn(thing, one.model) ?? one.at.clone();
        under = yield* firstAlong(way, likely, one.who);
        if (!under) nothing();
        const to = under?.at.clone() ?? way.at(-1);
        if (to.clone().sub(from).dot(line.direction) < 0.25) to.copy(from).add(line.direction);
        dir = wayTo(from, to, liftFor(bullet, Math.min(50, Math.max(0.1, from.distanceTo(to)))), 0);
        likely = under?.hit?.object ?? likely;
      }
      const shot = { id: 0, name: "", from: from.toArray(), velocity: dir.clone().multiplyScalar(bullet.speed).toArray(), stick: 0, slows: bullet.slows };
      way = [from];
      for (const piece of laserPieces(far)) {
        const takes = Math.min(BULLET_LIMITS.life, bulletTakes(bullet.speed, bullet.slows, piece));
        way.push(new THREE4.Vector3().fromArray(shotAt2(shot, takes)));
        if (takes >= BULLET_LIMITS.life) break;
      }
    }
    const met = yield* firstAlong(way, likely, one.who);
    const end = way.at(-1);
    if (!met) return { line, to: one.own ? end : end.clone().addScaledVector(line.direction, LASER.far - far), hit: null, lands: false, clear: false };
    let clear = false;
    if (flatOwn) {
      const eye2 = o.camera.getWorldPosition(new THREE4.Vector3());
      const off = met.at.clone().sub(eye2);
      const long = off.length();
      clear = byRing && !bullet || under && under.at.distanceTo(met.at) < 0.02 || !(yield* firstAlong(straightOn(eye2, off.divideScalar(long || 1), Math.max(0, long - 0.02)), met.hit?.object ?? null, one.who));
    }
    return { line, to: met.at, hit: met.hit, lands: true, clear };
  }
  const lasersEach = [];
  const lasersTook = [];
  const LOOKS_KEPT = 31;
  const lookUsual = () => [...lasersTook].sort((a, b) => a - b)[lasersTook.length >> 1] ?? 0;
  let pictureEvery = 16;
  let pictureAt = 0;
  let picture = 0;
  const laserAlong = (line, flat, far) => {
    const at = flat ? line.intersectPlane(flat, new THREE4.Vector3()) : null;
    return at && Math.abs(at.distanceTo(line.origin) - far) < 0.5 + far * 0.3 ? at : line.at(far, new THREE4.Vector3());
  };
  const lampThing = (x) => x.own ? item : bodies.get(x.who)?.item ?? o.items.known(o.people().find((p) => p.pubkey === x.who)?.holding ?? "");
  let lasersNear = [];
  const showLasers = () => {
    for (const x of lasersNear) {
      const one = lasersSeen.get(x.who);
      if (!one) continue;
      turnLaser(x, one);
      if (!one.seen) continue;
      one.seen.draw(x.at, one.to.copy(laserAlong(laserLine(x, lampThing(x)), one.flat, one.far)).add(one.off), one.lands, o.camera, isPresenting(), o.scene);
      const ahead = one.to.clone().sub(x.at);
      if (ahead.dot(LEVEL.clone().applyQuaternion(x.turned).applyQuaternion(x.model.getWorldQuaternion(new THREE4.Quaternion()))) < ahead.length() * LASER.aside) one.seen.beam.visible = false;
    }
  };
  let playGone = false;
  if (!o.deferred)
    onSceneFrame(o.scene, (renderer, _scene, camera) => {
      if (playGone || !(lasersNear.length || things.length)) return;
      if (renderer.xr.isPresenting ? camera !== renderer.xr.getCamera() : renderer.getRenderTarget()) return;
      showSent();
      if (!lasersNear.length) return;
      o.lamps.update();
      showLasers();
    });
  const drawLasers = (rests) => {
    lasersNear = [];
    if (!o.lamps || o.deferred || !o.lamps.lasers.length && !lasersSeen.size) return;
    const nowMs = performance.now();
    pictureEvery += (Math.min(100, Math.max(1, nowMs - pictureAt)) - pictureEvery) * 0.1;
    pictureAt = nowMs;
    picture++;
    const on = o.lamps.lasers.filter((x) => x.on && (x.own || !muted(x.who)));
    const eyeNow = o.camera.getWorldPosition(new THREE4.Vector3());
    const near = on.length <= LASER.most ? on : [...on].sort((a, b) => Number(b.own) - Number(a.own) || a.at.distanceTo(eyeNow) - b.at.distanceTo(eyeNow)).slice(0, LASER.most);
    const lamps = new Map(o.lamps.lasers.map((x) => [x.who, x]));
    for (const [who, one] of lasersSeen) {
      const lamp = lamps.get(who);
      if (!lamp || lamp !== one.lamp || !near.includes(lamp)) hideLaser(one);
      if (lamp) one.lamp = lamp;
      else lasersSeen.delete(who);
    }
    for (const x of near) if (!lasersSeen.has(x.who)) lasersSeen.set(x.who, { lamp: x, seen: null, far: 0, lands: false, search: null, took: 0, began: -1e9, every: LASER.looks, asked: 0, flat: null, on: null, off: new THREE4.Vector3(), clear: false, to: new THREE4.Vector3(), turn: 0, level: new THREE4.Vector3(0, 0, -1) });
    let next = null;
    for (const x of rests ? [] : near) {
      const one = lasersSeen.get(x.who);
      if ((one.search || picture - one.began >= one.every) && (!next || one.asked < next.asked)) next = one;
    }
    if (next) {
      const from = performance.now();
      next.asked = picture;
      if (!next.search) {
        const own2 = next;
        next.search = laserSearch(next.lamp, lampThing(next.lamp), next.on, () => Object.assign(own2, { lands: false, flat: null, far: LASER.far, off: new THREE4.Vector3() }));
        Object.assign(next, { began: picture, took: 0 });
        next.search.next();
      }
      const { done, value: met } = next.search.next();
      const took = performance.now() - from;
      next.took += took;
      lasersTook.push(took);
      if (lasersTook.length > LOOKS_KEPT) lasersTook.shift();
      if (done) {
        const { line, to, hit, lands, clear } = met;
        const normal = hit?.face ? hit.face.normal.clone().transformDirection(hit.turned ?? hit.object.matrixWorld) : null;
        const flat = normal && new THREE4.Plane().setFromNormalAndCoplanarPoint(normal, to);
        const far = to.distanceTo(line.origin);
        Object.assign(next, { search: null, far, flat, lands, clear, every: laserWait(next.took, pictureEvery), on: hit?.object ?? null, off: to.clone().sub(laserAlong(line, flat, far)) });
        next.seen ??= lasersSpare.pop() ?? createLaserSeen(o.scene);
      }
    }
    lasersNear = near;
    showLasers();
  };
  const liftFor = (bullet, far) => {
    const t = bulletTakes(bullet.speed, bullet.slows, far);
    return t < BULLET_LIMITS.life ? bulletAt(bullet.speed, bullet.slows, t).fall / far : bullet.lift;
  };
  const numberFor = (send, load, count) => {
    if (send.bullet && load) {
      const glows = load.left <= 3 || (count - load.left) % 4 === 3;
      while (nextId % 4 === 0 !== glows) nextId++;
    }
    return nextId++;
  };
  const wayTo = (from, to, lift, spread) => {
    const dir = to.clone().sub(from).normalize();
    if (lift) dir.applyAxisAngle(new THREE4.Vector3().crossVectors(dir, new THREE4.Vector3(0, 1, 0)).normalize(), lift);
    if (spread > 0) {
      const across = new THREE4.Vector3().crossVectors(dir, new THREE4.Vector3(0, 1, 0));
      if (across.lengthSq() < 1e-6) across.set(1, 0, 0);
      across.normalize();
      const over2 = new THREE4.Vector3().crossVectors(across, dir).normalize();
      const off = spread * Math.sqrt(Math.random());
      const round = Math.random() * Math.PI * 2;
      dir.applyAxisAngle(over2, off * Math.cos(round)).applyAxisAngle(across, off * Math.sin(round)).normalize();
    }
    return dir;
  };
  const muzzleNow = () => muzzleOn(item, model);
  const muzzleOn = (thing, drawn2) => {
    if (!thing || !drawn2) return null;
    let top = drawn2;
    while (top.parent) top = top.parent;
    if (top !== o.scene) return null;
    const at = howHeld(thing).muzzle;
    if (!at) return null;
    drawn2.updateWorldMatrix(true, false);
    return drawn2.localToWorld(new THREE4.Vector3(...at));
  };
  const asked = (ask) => {
    if (!item || !active()) return;
    if (ask.ask === "show") return showWords(ask.text);
    if (ask.ask === "reload") return void reloadSoon();
    if (ask.ask === "play") {
      if (!item.sounds[ask.name]) return;
      hear(item, ask.name, null);
      const said2 = buildDid({ kind: "sound", name: ask.name });
      if (said2 && o.me()) o.tell(said2);
      return;
    }
    if (ask.ask === "clip") {
      animate(item, model, ask.name);
      const said2 = buildDid({ kind: "clip", name: ask.name });
      if (said2 && o.me()) o.tell(said2);
      return;
    }
    const sends = ask.ask === "send" ? item.sends.find((s) => s.name === ask.name) : void 0;
    if (ask.ask !== "send" || !sends) return;
    const r = item.rounds.find((x) => x.of === ask.name);
    const heldLoad = r ? loads.get(r.of) : void 0;
    if (r && heldLoad) {
      if (heldLoad.until) return;
      if (heldLoad.left <= 0) {
        box?.tell("empty");
        moment("empty");
        return void reloadSoon();
      }
      if (r.every !== void 0 && clock - heldLoad.lastAt < r.every) return;
    }
    const stock = !r ? supplies.get(ask.name) : void 0;
    if (stock && stock.carried <= 0) {
      box?.tell("empty");
      moment("empty");
      return;
    }
    const bullet = sends.bullet;
    const { from, dir } = bullet ? bulletAim(bullet) : aim(sends.lift ?? ask.lift, sends.spread ?? ask.spread);
    if (bullet) pointed = null;
    const shot = { id: numberFor(sends, heldLoad, r?.count ?? 0), name: ask.name, from: from.toArray(), velocity: dir.multiplyScalar(bullet?.speed ?? sends.speed ?? ask.speed).toArray(), stick: sends.stick ?? ask.stick, ...bullet ? { slows: bullet.slows } : {} };
    const said = buildShot(shot);
    const read = said ? parseShot(said, BULLET_LIMITS.speed) : null;
    if (!said || !read) return;
    sent++;
    if (bullet) kickedAt = clock;
    void launch(o.me() ?? "", item, read, muzzleNow());
    if (o.me()) o.tell(said);
    moment("use");
    countSent(o.me() ?? "");
    if (stock) {
      stock.carried -= 1;
      paintWords();
    }
    if (r && heldLoad) {
      heldLoad.left -= 1;
      heldLoad.lastAt = clock;
      box?.tell("sent", heldLoad.left);
      countClip(heldLoad.left);
      paintWords();
      if (heldLoad.left <= 0) reloadSoon();
    }
  };
  const moment = (name) => {
    if (!item) return;
    const sound = item.plays[name];
    if (sound && item.sounds[sound]) {
      hear(item, sound, null);
      const didWord = buildDid({ kind: "sound", name: sound });
      if (didWord && o.me()) o.tell(didWord);
    }
    const clip = item.clips[name];
    if (clip) {
      animate(item, model, clip);
      const didWord = buildDid({ kind: "clip", name: clip });
      if (didWord && o.me()) o.tell(didWord);
    }
  };
  let countSaidAt = -1e9;
  const countClip = (left, always = false) => {
    const countClipName = item?.clips.rounds;
    if (!item || !countClipName) return;
    const clip = countClipName.replace("#", String(left));
    animate(item, model, clip);
    if (!always && clock - countSaidAt < 1) return;
    countSaidAt = clock;
    const didWord = buildDid({ kind: "clip", name: clip });
    if (didWord && o.me()) o.tell(didWord);
  };
  const reloadSoon = () => {
    if (!item) return;
    for (const r of item.rounds) {
      const heldLoad = loads.get(r.of);
      if (!heldLoad || heldLoad.until || heldLoad.left >= r.count) continue;
      const stock = supplies.get(r.of);
      if (stock && stock.carried <= 0) continue;
      heldLoad.taking = stock ? Math.min(r.count - heldLoad.left, stock.carried) : r.count - heldLoad.left;
      if (stock) stock.carried -= heldLoad.taking;
      heldLoad.until = clock + (r.reload ?? 1);
      box?.tell("reloading");
      moment("reload");
      countClip(r.count, true);
      paintWords();
      return;
    }
  };
  const tendLoads = () => {
    if (!item) return;
    for (const r of item.rounds) {
      const heldLoad = loads.get(r.of);
      if (!heldLoad?.until || clock < heldLoad.until) continue;
      heldLoad.until = 0;
      heldLoad.left = Math.min(r.count, heldLoad.left + heldLoad.taking);
      heldLoad.taking = 0;
      box?.tell("reloaded");
      moment("reloaded");
      if (heldLoad.left < r.count) countClip(heldLoad.left, true);
      paintWords();
    }
  };
  const countSeen = (person, holding, name) => {
    const r = holding.rounds.find((x) => x.of === name);
    if (!r || !holding.clips.rounds) return;
    const was = countsOf.get(person.pubkey);
    const left = Math.max(0, (was?.item === holding.id ? was.left : r.count) - 1);
    countsOf.set(person.pubkey, { item: holding.id, left });
    animate(holding, person.held, holding.clips.rounds.replace("#", String(left)), person.pubkey);
  };
  const countSaid = (from, holding, clip) => {
    const [head, tail] = (holding.clips.rounds ?? "").split("#");
    if (tail === void 0 || !clip.startsWith(head) || !clip.endsWith(tail)) return;
    const left = clip.slice(head.length, clip.length - tail.length);
    if (/^\d{1,4}$/.test(left)) countsOf.set(from, { item: holding.id, left: Number(left) });
  };
  const bodies = /* @__PURE__ */ new Map();
  const bodySupplies = /* @__PURE__ */ new Map();
  const bodyAt = (b) => b.head.getWorldPosition(new THREE4.Vector3());
  const bodyMoment = (e, name) => {
    const sound = e.item.plays[name];
    if (sound && e.item.sounds[sound]) hear(e.item, sound, bodyAt(e.body));
    const clip = e.item.clips[name];
    if (clip) animate(e.item, e.body.held, clip, e.body.id);
  };
  const bodyCountClip = (e, left) => {
    const named = e.item.clips.rounds;
    if (named) animate(e.item, e.body.held, named.replace("#", String(left)), e.body.id);
  };
  const bodyReload = (e) => {
    const r = e.item.rounds[0];
    const load = e.load;
    if (!r || !load || load.until || load.left >= r.count) return;
    const stock = bodySupplies.get(e.body.id)?.get(r.of);
    if (stock && stock.carried <= 0) return;
    load.taking = stock ? Math.min(r.count - load.left, stock.carried) : r.count - load.left;
    if (stock) stock.carried -= load.taking;
    load.until = clock + (r.reload ?? 1);
    bodyMoment(e, "reload");
    bodyCountClip(e, r.count);
  };
  const tendBodies = () => {
    for (const e of bodies.values()) {
      const load = e.load;
      if (!load?.until || clock < load.until) continue;
      load.left = Math.min(e.item.rounds[0].count, load.left + load.taking);
      load.taking = 0;
      load.until = 0;
      bodyMoment(e, "reloaded");
    }
  };
  let bodiesShaped = null;
  const bodyShapes = () => bodiesShaped ??= [...bodies.values()].map(({ body }) => {
    const eyes = bodyAt(body);
    const eye2 = body.eye ?? 1.5;
    return { id: body.id, body, feet: new THREE4.Vector3(eyes.x, eyes.y - eye2, eyes.z), height: eye2 + 0.12 };
  });
  let kickedAt = -1e9;
  const kick = () => {
    const k = (clock - kickedAt) / BULLET_KICK.seconds;
    if (k < 0 || k >= 1 || isPresenting() || o.deferred || !(o.theme?.().motion ?? true) || typeof queueMicrotask === "undefined") return;
    const was = o.camera.rotation.x;
    const kicked = was + BULLET_KICK.climbs * (k < 0.2 ? k / 0.2 : ((1 - k) / 0.8) ** 2);
    o.camera.rotation.x = kicked;
    queueMicrotask(() => {
      const now = o.camera.rotation.x;
      o.camera.rotation.x = now === kicked ? was : now - (kicked - was);
    });
  };
  const ownDotSeen = () => {
    const one = item && !isPresenting() ? lasersSeen.get("") : null;
    if (!one?.seen || !one.lands || !one.clear) return false;
    if (one.seen.dot.material.opacity < 0.2) return false;
    const { x, y, z } = one.seen.dot.position.clone().project(o.camera);
    return Math.abs(x) < 1 && Math.abs(y) < 1 && z < 1;
  };
  const refreshOwn = () => {
    cross.visible = !!item && !!box && !!item.does.use && active() && !isPresenting() && !o.sighting?.() && !ownDotSeen();
  };
  const isPresenting = () => !!o.presenting?.();
  return {
    async held(next, drawnFor) {
      const no = ++holdingNo;
      if (item && item !== next) moment("away");
      if (box) {
        box.tell("away");
        const old = box;
        box = null;
        setTimeout(() => old.stop(), 250);
      }
      if (model) mixers.delete(model);
      wordsSprite?.removeFromParent();
      wordsSprite = null;
      item = next;
      model = drawnFor;
      scriptState = "none";
      stoppedBecause = "";
      words = "";
      scriptWords = "";
      loads.clear();
      for (const r of next?.rounds ?? []) loads.set(r.of, { left: r.count, until: 0, lastAt: -1e9, taking: 0 });
      refreshOwn();
      o.onChange?.();
      if (!next || !drawnFor || !active()) return;
      if (next.does.use || next.script) {
        wordsSprite = drawn(256, 72, () => {
        });
        wordsSprite.scale.set(0.1, 0.028, 1);
        wordsSprite.position.set(...o.counterAt?.() ?? heldCounter({ tall: next.size[1] }));
        drawnFor.add(wordsSprite);
      }
      for (const s of next.sends) void o.items.sent(next, s.name);
      for (const name of Object.keys(next.sounds)) void soundOf(next, name);
      readyBullets(next);
      moment("held");
      if (next.rounds.length) paintWords();
      if (!next.script || !o.scripts || !scriptAllowed(next.script.sha256)) return;
      const text = await o.items.script(next);
      if (!text || no !== holdingNo) return;
      const run = await runInBox(
        text,
        {
          ask: (ask) => void (no === holdingNo && asked(ask)),
          stopped: (why) => {
            if (no !== holdingNo) return;
            scriptState = "stopped";
            stoppedBecause = why;
            box = null;
            showWords("");
          }
        },
        typeof o.scripts === "object" ? o.scripts : {}
      );
      if (no !== holdingNo) return run?.stop();
      box = run;
      scriptState = run ? "running" : "stopped";
      if (!run) stoppedBecause = "no box";
      run?.tell("held");
      o.onChange?.();
    },
    use(toward) {
      if (!active() || !box) return;
      pointed = toward ? { to: toward.clone(), until: wall() + 1e4 } : null;
      box.tell("use");
    },
    second() {
      pointed = null;
      if (!active()) return;
      box?.tell("second");
      if (box && item?.rounds.length) reloadSoon();
    },
    get does() {
      return item && box && (item.does.use || item.does.second) ? { use: item.does.use ?? "", second: item.does.second ?? "" } : null;
    },
    get words() {
      return words;
    },
    get health() {
      return { value: own.value, full: own.full };
    },
    heard(from, said) {
      const hitWord = said.startsWith("hit:");
      if (!active() || muted(from)) {
        if (hitWord) hitsSeen[active() ? "muted" : "away"]++;
        return;
      }
      const person = o.people().find((p) => p.pubkey === from);
      if (!person) {
        if (hitWord) hitsSeen.unknown++;
        return;
      }
      const state = parseState(said);
      if (state) {
        let shown = bars.get(from);
        if (!shown) {
          const sprite = drawn(320, 56, () => {
          });
          sprite.scale.set(0.44, 0.077, 1);
          sprite.position.set(0, 0.62, 0);
          shown = { value: state.value, full: state.full, sprite, until: 0 };
          bars.set(from, shown);
        }
        shown.value = state.value;
        shown.full = Math.min(state.full, 12);
        shown.until = clock + (state.value < state.full ? 30 : 2);
        person.over.add(shown.sprite);
        repaint(shown.sprite, (g, cw, ch) => paintHealth(g, cw, ch, { value: Math.min(shown.value, shown.full), full: shown.full, accent: accent(), down: shown.value === 0, heart: false }));
        return;
      }
      const hit = parseHit(said);
      if (hit) {
        const here = things.find((t) => t.by === hit.by && t.shot.id === hit.id);
        const thing = here ?? goneThings.get(`${hit.by}:${hit.id}`)?.thing;
        if (thing?.agreed) {
          hitsSeen.again++;
          return;
        }
        if (!thing) {
          hitsSeen.late++;
          return;
        }
        const fell = !here || thing.state === "falling" || thing.state === "lying";
        const refused = thing.refused.get(from) ?? 0;
        if (refused >= REFUSED_MOST || !passedNear(thing, person)) {
          thing.refused.set(from, refused + 1);
          hitsSeen.dropped++;
          return;
        }
        hitsSeen.kept++;
        thing.agreed = true;
        const feet = shapeOf(person).feet;
        const at = new THREE4.Vector3(feet.x + hit.at[0], feet.y + hit.at[1], feet.z + hit.at[2]);
        if (!fell && thing.on !== from) stick(thing, at, person.body, from);
        thing.agreeBy = null;
        hear(thing.item, thing.send.strikes, at);
        toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: at.toArray(), on: from, object: person.body, part: partOf(thing, headMiddle(person.head, person.turn)), how: "said" });
        if (hit.by === o.me()) {
          hear(thing.item, thing.send.tells, null);
          landed++;
          mark.visible = true;
          markUntil = clock + 0.22;
          o.onChange?.();
        }
        return;
      }
      if (!person.holding) return;
      if (!itemAllowed({ items: o.rule(), ...o.itemLists?.() }, person.holding)) return;
      const did = parseDid(said);
      const shot = did ? null : parseShot(said, BULLET_LIMITS.speed);
      if (!did && !shot) return;
      if (shot) {
        let rate = rates.get(from);
        if (!rate) rates.set(from, rate = createRate(PLAY_LIMITS.burst, PLAY_LIMITS.perSecond));
        if (pending.has(`${from}:${shot.id}`) || heardShots.has(`${from}:${shot.id}`) || things.some((t) => t.by === from && t.shot.id === shot.id)) return;
        if (!rate.take(clock * 1e3)) return;
        if (person.head.distanceTo(v.fromArray(shot.from)) > 3) return;
      }
      if (shot) {
        heardShots.set(`${from}:${shot.id}`, clock);
        countSent(from);
        if (heardShots.size > 256) {
          for (const [key, at] of heardShots) if (clock - at > 10) heardShots.delete(key);
        }
      }
      const does = (holding) => {
        if (!holding) return;
        if (did?.kind === "sound") hear(holding, holding.sounds[did.name] ? did.name : void 0, person.head, from);
        else if (did) countSaid(from, holding, did.name), animate(holding, person.held, did.name, from);
        else if (shot) countSeen(person, holding, shot.name), void launch(from, holding, shot);
      };
      const known = o.items.known(person.holding);
      if (known) does(known);
      else {
        if (shot) pending.add(`${from}:${shot.id}`);
        const born = clock;
        const holdingNow = person.holding;
        queueMicrotask(() => void o.items.describe(holdingNow).then((found) => {
          if (shot) pending.delete(`${from}:${shot.id}`);
          if (found && (shot ? clock - born < 2 : clock - born < 0.3)) does(found);
        }));
      }
    },
    left(pubkey) {
      for (const thing of [...things]) if (thing.by === pubkey || thing.on === pubkey) gone(thing);
      bars.get(pubkey)?.sprite.removeFromParent();
      bars.delete(pubkey);
      rates.delete(pubkey);
      countsOf.delete(pubkey);
      looksFor.delete(pubkey);
      stopMoving(pubkey);
      for (const key of heardShots.keys()) if (key.startsWith(`${pubkey}:`)) heardShots.delete(key);
    },
    update(frame) {
      const at = typeof performance === "undefined" ? null : performance.now();
      const dt = at === null || lastAt === null ? frame : Math.min(1, Math.max(0, (at - lastAt) / 1e3));
      lastAt = at;
      clock += dt;
      unpainted.shift()?.();
      bodiesShaped = null;
      if (movedOf.size) {
        const here = new Map(o.people().map((p) => [p.pubkey, p.held]));
        for (const [who, was] of movedOf) if ((bodies.get(who)?.body.held ?? here.get(who)) !== was) stopMoving(who);
      }
      for (const mixer of mixers.values()) mixer.update(dt);
      tendLoads();
      tendBodies();
      if (mark.visible && clock > markUntil) mark.visible = false;
      refreshOwn();
      if (own.downUntil) {
        if (clock >= own.downUntil) {
          own.value = own.full;
          own.downUntil = 0;
          own.regenAt = 0;
          sayState();
        }
      } else if (own.value < own.full && clock - own.struckAt >= HEALTH.restSeconds) {
        if (!own.regenAt) own.regenAt = clock;
        if (clock - own.regenAt >= HEALTH.regenSeconds) {
          own.value += 1;
          own.regenAt = own.value < own.full ? clock : 0;
          sayState();
        }
      }
      const on = active();
      const down = own.downUntil > 0;
      if (wordsSprite) {
        wordsSprite.visible = !o.sighting?.();
        const at2 = o.counterAt?.();
        if (at2) wordsSprite.position.set(...at2);
      }
      const tall = Math.tan(THREE4.MathUtils.degToRad(o.camera.fov / 2));
      const wide = tall * o.camera.aspect;
      ownBar.position.set(0, isPresenting() ? -0.3 : -tall * (o.camera.aspect < 1 ? 0.5 : 0.66), -1);
      const scale = Math.min(0.3, wide * 0.62);
      ownBar.scale.set(scale, scale / 6, 1);
      const want = on && (own.value < own.full || clock < own.shownUntil) ? 1 : 0;
      own.shown += (want - own.shown) * Math.min(1, dt * 9);
      ownBar.visible = own.shown > 0.02;
      ownBar.material.opacity = own.shown * (down && lively() ? 0.55 + 0.45 * Math.abs(Math.sin(clock * 9)) : 1);
      if (ownBar.visible && (own.regenAt || down) && clock - own.painted > 0.08) paintOwn();
      own.flash = Math.max(0, own.flash - dt / 0.55);
      const low = !down && own.value < own.full && own.value <= 1;
      const red = on && !isPresenting() ? Math.max(own.flash * 0.8, down ? 0.5 : low ? 0.2 + (lively() ? 0.1 * Math.abs(Math.sin(clock * 3.2)) : 0) : 0) : 0;
      edge.visible = red > 0.01;
      edge.material.opacity = red;
      edge.scale.set(wide * 1.2 * 1.02, tall * 1.2 * 1.02, 1);
      glitch.visible = on && down && lively() && Math.random() < 0.8;
      if (glitch.visible) {
        glitch.scale.set(wide * 1.16 * 1.02, tall * 1.16 * 1.02 * (0.6 + Math.random() * 0.8), 1);
        glitch.position.y = (Math.random() - 0.5) * tall * 0.5;
        glitch.material.opacity = 0.18 + Math.random() * 0.3;
        if (glitch.material.map) glitch.material.map.offset.y = Math.random();
      }
      const people = o.people();
      for (const [who, shown] of bars) {
        shown.sprite.visible = on && clock < shown.until && !muted(who);
        const person = people.find((x) => x.pubkey === who);
        const out = on && shown.value === 0 && clock < shown.until && !muted(who);
        if (person?.root) {
          if (out && lively()) {
            person.root.visible = person.root.visible && Math.random() > 0.3;
            person.root.scale.set(1 + (Math.random() - 0.5) * 0.14, 1, 1);
            blinking.add(who);
          } else if (blinking.delete(who)) person.root.scale.set(1, 1, 1);
        }
      }
      for (const thing of [...things]) {
        if (thing.state === "flying") {
          let left = Math.min(dt, 0.5);
          const from2 = thing.t;
          while (left > 1e-6 && thing.state === "flying" && things.includes(thing)) {
            const step = Math.min(0.03, left);
            fly(thing, step);
            left -= step;
          }
          if (o.deferred && thing.state === "flying" && thing.t > from2) {
            thing.steps.push({ n: ++thing.stepNo, t0: from2, t1: thing.t });
            if (thing.steps.length > 6) thing.steps.shift();
          }
          drawTrail(thing);
        } else if (thing.state === "stuck") {
          thing.t += dt;
          drawTrail(thing);
          if (thing.agreeBy !== null && thing.t > thing.agreeBy) drop(thing);
          else if (thing.t > thing.until) drop(thing);
          else if (thing.on !== "world" && !bodies.has(thing.on) && !o.people().some((p) => p.pubkey === thing.on)) gone(thing);
        } else if (thing.state === "falling") {
          thing.t += dt;
          drawTrail(thing);
          thing.fall += GRAVITY * dt;
          thing.object.position.y -= thing.fall * dt;
          thing.object.rotation.x += dt * 5;
          if (thing.object.position.y <= thing.floor + 0.02) {
            thing.object.position.y = thing.floor + 0.02;
            thing.state = "lying";
            thing.until = 0.6;
            hear(thing.item, thing.send.drops, thing.object.position);
          }
        } else {
          thing.until -= dt;
          thing.object.scale.setScalar(Math.max(0.01, thing.until / 0.6));
          if (thing.until <= 0) gone(thing);
        }
      }
      strikes?.update(dt);
      const from = performance.now();
      const lasersOn = !!o.lamps?.lasers.some((x) => x.on);
      let busy = false;
      if (!o.deferred && (lasersOn || item?.sends.length)) {
        if (clock - solidsAt > (lasersOn && solidsReady >= solids.length ? 1.5 : 10)) worldShapes(), busy = true;
        else if (solidsReady < solids.length) {
          busy = !solidsMade || !readied;
          if (busy) solidsReady = readyShapes(solids, solidsReady, solidsMade ? 0.3 : 1);
        }
        solidsMade ||= solidsReady >= solids.length;
      }
      readied = busy;
      kick();
      if (clock - kickedAt < BULLET_KICK.seconds) o.lamps?.update();
      drawLasers(busy || !solidsMade);
      if (lasersSeen.size) {
        lasersEach.push(performance.now() - from);
        if (lasersEach.length > 240) lasersEach.shift();
      } else lasersEach.length = 0;
    },
    snapshot() {
      const clips = clipsSaid;
      clipsSaid = [];
      const q = new THREE4.Quaternion();
      const at = new THREE4.Vector3();
      const three = (x) => [x.x, x.y, x.z];
      return {
        things: things.map((t) => {
          t.object.getWorldPosition(at);
          t.object.getWorldQuaternion(q);
          const last = t.state === "flying" ? t.steps[t.steps.length - 1] : void 0;
          return {
            key: `${t.by}:${t.shot.id}`,
            model: t.send.model.sha256,
            size: t.send.size,
            tints: t.tints,
            state: t.state,
            on: t.on,
            ref: t.ref,
            at: three(at),
            turn: [q.x, q.y, q.z, q.w],
            scale: t.object.scale.x,
            test: last ? { step: last.n, a: shotAt2(t.shot, last.t0), b: shotAt2(t.shot, last.t1), ...viaOf(t.shot, last.t0, last.t1) } : null,
            down: t.state === "falling" && !t.flooredAt
          };
        }),
        trails: things.flatMap((t) => {
          if (t.streak?.mesh.visible) return [{ key: `${t.by}:${t.shot.id}`, color: "#ffb27a", width: t.streak.width, points: t.streak.points() }];
          const mesh = t.trail;
          if (!mesh || !mesh.visible) return [];
          const position = mesh.geometry.getAttribute("position");
          const color = mesh.geometry.getAttribute("color");
          const base = mesh.userData.base;
          const most = Math.max(base.r, base.g, base.b, 1e-6);
          const points = [];
          for (let i = 0; i < position.count; i += 2) {
            points.push([(position.getX(i) + position.getX(i + 1)) / 2, (position.getY(i) + position.getY(i + 1)) / 2, (position.getZ(i) + position.getZ(i + 1)) / 2, Math.max(color.getX(i), color.getY(i), color.getZ(i)) / most]);
          }
          return [{ key: `${t.by}:${t.shot.id}`, color: `#${base.getHexString()}`, width: TRAIL_WIDTH, points }];
        }),
        own: {
          cross: cross.visible,
          mark: mark.visible,
          health: { value: own.value, full: own.full, growing: own.regenAt ? Math.min(1, (clock - own.regenAt) / HEALTH.regenSeconds) : 0, down: own.downUntil > 0, shown: own.shown },
          red: edge.visible ? edge.material.opacity : 0,
          glitch: glitch.visible,
          words
        },
        clips
      };
    },
    met(key, step, fraction, point, ref = "") {
      const thing = things.find((t) => `${t.by}:${t.shot.id}` === key);
      const tested = thing?.steps.find((s) => s.n === step);
      if (!thing || !tested || thing.state !== "flying" || thing.late || !point.every((x) => Number.isFinite(x))) return;
      const f = Number.isFinite(fraction) ? Math.min(1, Math.max(0, fraction)) : 0;
      thing.late = { t: tested.t0 + (tested.t1 - tested.t0) * f, point: new THREE4.Vector3().fromArray(point), ref: String(ref).slice(0, 120) };
    },
    floored(key, y) {
      const thing = things.find((t) => `${t.by}:${t.shot.id}` === key);
      if (!thing || !Number.isFinite(y) || thing.flooredAt) return;
      thing.flooredAt = true;
      thing.floor = y;
    },
    info() {
      const count = (state) => things.filter((t) => t.state === state).length;
      return {
        flying: count("flying"),
        stuck: count("stuck"),
        falling: count("falling") + count("lying"),
        things: things.map((t) => ({ by: t.by, id: t.shot.id, state: t.state, on: t.on, onto: `${t.object.parent?.type ?? ""}:${t.object.parent?.name ?? ""}`, at: t.object.getWorldPosition(new THREE4.Vector3()).toArray().map((n) => Math.round(n * 100) / 100), from: t.shot.from.map((n) => Math.round(n * 1e3) / 1e3) })),
        // What it has left of each thing it holds a count of, whether it is reloading (seconds left), by the kit's clock.
        loads: Object.fromEntries([...loads].map(([name, l]) => [name, { left: l.left, reloading: l.until ? Math.max(0, Math.round((l.until - clock) * 100) / 100) : 0 }])),
        // Where what they hold sends things from now, in the world: its muzzle on its model as drawn.
        muzzle: muzzleNow()?.toArray().map((n) => Math.round(n * 1e3) / 1e3) ?? null,
        sent,
        landed,
        taken,
        health: { value: own.value, full: own.full },
        words,
        script: scriptState,
        stoppedBecause,
        marked: mark.visible,
        bars: Object.fromEntries([...bars].map(([who, b]) => [who, { value: b.value, full: b.full }])),
        landings: landings.map((l) => ({ ...l })),
        supply: Object.fromEntries([...supplies].map(([name, c]) => [name, { ...c }])),
        bodies: [...bodies.values()].map((e) => ({ id: e.body.id, item: e.item.id, left: e.load ? e.load.left : null, reloading: !!e.load?.until })),
        hits: { ...hitsSeen },
        strikes: strikes ? { ...strikes.info } : null,
        lasers: [...lasersSeen].flatMap(([who, { seen, lands }]) => seen ? [{ who, lands, at: seen.dot.position.toArray().map((x) => Math.round(x * 1e3) / 1e3), wide: seen.dot.scale.x * 2 }] : []),
        lasersTake: { usual: Math.round(lookUsual() * 100) / 100, most: Math.round(Math.max(0, ...lasersTook) * 100) / 100, each: Math.round(lasersEach.reduce((a, b) => a + b, 0) / (lasersEach.length || 1) * 100) / 100, longest: Math.round(Math.max(0, ...lasersEach) * 100) / 100 },
        heard: bulletHeard ? [...bulletHeard.said] : []
      };
    },
    on(_event, fn) {
      landedFns.add(fn);
      return () => void landedFns.delete(fn);
    },
    supply(name, given, body) {
      const kept = body === void 0 ? supplies : bodySupplies.get(body) ?? bodySupplies.set(body, /* @__PURE__ */ new Map()).get(body);
      if (!given) kept.delete(name);
      else {
        const most = Math.max(0, Math.floor(given.most));
        kept.set(name, { most, carried: Math.max(0, Math.min(most, Math.floor(given.carried))) });
      }
      paintWords();
    },
    refill(name, n, body) {
      const stock = (body === void 0 ? supplies : bodySupplies.get(body))?.get(name);
      if (!stock || !(n > 0)) return;
      stock.carried = Math.min(stock.most, stock.carried + Math.floor(n));
      paintWords();
    },
    get laserDotSeen() {
      return ownDotSeen();
    },
    clicked(what) {
      if (active()) bulletEars()?.clicks(what);
    },
    sentBy(pubkey) {
      return sentCount.get(pubkey) ?? 0;
    },
    seen: (seenItem) => readyBullets(seenItem),
    bodyHolds(body, holding) {
      bodiesShaped = null;
      o.lamps?.hold(body.id, holding ? body.held : null);
      if (!holding) return void bodies.delete(body.id);
      const r = holding.rounds[0];
      const e = { body, item: holding, load: r ? { left: r.count, until: 0, lastAt: -1e9, taking: 0 } : null };
      bodies.set(body.id, e);
      for (const s of holding.sends) void o.items.sent(holding, s.name);
      readyBullets(holding);
      bodyMoment(e, "held");
    },
    sendFor(id, { at, name }) {
      const e = bodies.get(id);
      if (!e || !active()) return false;
      const send = name ? e.item.sends.find((x) => x.name === name) : e.item.sends[0];
      if (!send) return false;
      const r = e.item.rounds.find((x) => x.of === send.name);
      const load = r ? e.load : null;
      if (r && load) {
        if (load.until) return false;
        if (load.left <= 0) {
          bodyMoment(e, "empty");
          bodyReload(e);
          return false;
        }
        if (r.every !== void 0 && clock - load.lastAt < r.every) return false;
      }
      const stock = !r ? bodySupplies.get(id)?.get(send.name) : void 0;
      if (stock && stock.carried <= 0) {
        bodyMoment(e, "empty");
        return false;
      }
      const bullet = send.bullet;
      const muzzle = muzzleOn(e.item, e.body.held);
      const from = muzzle && bullet ? outOfBarrel(muzzle, e.body.held, e.item, id) : muzzle ?? bodyAt(e.body);
      const dir = bullet ? wayTo(from, at, liftFor(bullet, Math.max(0.1, from.distanceTo(at))), bullet.spread) : wayTo(from, at, send.lift ?? 0, send.spread ?? 0);
      const said = buildShot({ id: numberFor(send, load, r?.count ?? 0), name: send.name, from: from.toArray(), velocity: dir.multiplyScalar(bullet?.speed ?? send.speed ?? 12).toArray(), stick: send.stick ?? 3, ...bullet ? { slows: bullet.slows } : {} });
      const read = said ? parseShot(said, BULLET_LIMITS.speed) : null;
      if (!read) return false;
      void launch(id, e.item, read);
      countSent(id);
      bodyMoment(e, "use");
      if (stock) stock.carried -= 1;
      if (r && load) {
        load.left -= 1;
        load.lastAt = clock;
        bodyCountClip(e, load.left);
        if (load.left <= 0) bodyReload(e);
      }
      return true;
    },
    dispose() {
      box?.stop();
      for (const thing of [...things]) gone(thing);
      for (const b of bars.values()) b.sprite.removeFromParent();
      strikes?.dispose();
      playGone = true;
      lasersSeen.forEach(hideLaser);
      for (const seen of lasersSpare.splice(0)) seen.dispose();
      lasersSeen.clear();
      hud.removeFromParent();
    }
  };
}
export {
  BULLET_KICK,
  HEAD_BALL,
  HIT_MARGIN,
  allowScript,
  createPlay,
  mayHold,
  scriptAllowed
};
