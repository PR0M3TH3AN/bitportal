/**
 * Cyberspace's walls (the owner, 2026-12-04: "can we have the boundary walls of the cyberspace world have a glowing
 * transparent blue gradient go from the floor up to fade out into nothing with some like animated digital traces.
 * Shodan style. And lets take a pass at the entire level adding more subtle detail while keeping its current
 * astetic"; NSWP docs/backlog/cyberspace-glowing-walls-and-detail.md). "Shodan style" is his word for the mood: cold,
 * electric, a machine's own space. Nothing here is taken from any game.
 *
 * Where a visitor can walk ends at a wall: each hall's two sides, behind its rows of doors (the kit stands doors
 * `SIDE` 2.2 m out and lets a visitor walk 2.05 m out: the wall is at `WALL_X`, so it is never in front of a door),
 * the way in's sides and its far end behind the way back, and the crossing's four corners. A hall's walls run to its
 * end arch and a little beyond, and follow it as it travels back, so an empty search hall is a short one that opens
 * as what is found arrives.
 *
 * Each wall is a glow rising from a bright line on the floor and fading to nothing by `WALL_HEIGHT`, with thin traces
 * on it, some climbing. And, as detail: slow motes rising along the walls, and a faint pool of light under the
 * crossing's rings. All of it is light only: nothing here is pointed at, pressed or stood on (the room's pointing
 * asks only what it is given, and the floor). With motion turned down, the traces and motes stop where they are and
 * the glow stays.
 *
 * Costs: one material for every wall (one draw each, a quad), one for the motes (a single draw of `MOTES` points,
 * moved in the vertex shader, nothing per frame on the processor but a clock), and one plane under the crossing.
 */
import * as THREE from "three";

/** How far out from an arm's middle its walls stand: behind the kit's doors (2.2 m), past where a visitor walks. */
export const WALL_X = 2.75;
/** How high the glow reaches before it has faded into nothing. */
export const WALL_HEIGHT = 3.2;
/** The walls' blue. */
const WALL_COLOR = new THREE.Color("#1f9dff");
/** How many motes rise along the walls. */
export const MOTES = 220;
/** How far past a hall's end arch its walls run, so the arch never stands at a wall's raw edge. */
export const PAST_END = 2.5;
/** The shortest a hall's walls are, its arch up close (an empty search hall). */
const SHORTEST = 3;

const wallVertex = /* glsl */ `
  uniform float uLength;
  varying vec2 vAt;
  varying float vDepth;
  void main() {
    vAt = vec2(uv.x * uLength, uv.y);
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    vDepth = -view.z;
    gl_Position = projectionMatrix * view;
  }
`;
const wallFragment = /* glsl */ `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uHeight;
  uniform vec2 uFade;
  varying vec2 vAt;
  varying float vDepth;
  float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
  void main() {
    float v = vAt.y;
    float m = vAt.x;
    // The glow: brightest at the floor, gone by the top.
    float glow = pow(1.0 - v, 3.0) * 0.2;
    float foot = smoothstep(0.035, 0.0, v * uHeight) * 0.9;
    // Traces: lanes every 0.6 m, some lit. A lit lane is a thin line, faint where nothing runs on it.
    float lane = floor(m / 0.6);
    float r = hash(lane);
    float lit = step(0.55, r);
    float dx = abs(fract(m / 0.6) - 0.5) * 0.6;
    float line = smoothstep(0.018, 0.004, dx) * lit;
    // What runs up it: a short bright stretch climbing, at the lane's own pace.
    float p = fract(v * (1.2 + r) - uTime * (0.08 + 0.22 * r) + r * 7.0);
    float run = smoothstep(0.0, 0.05, p) * smoothstep(0.22, 0.05, p);
    // Steps across: a short level stretch from some lit lanes into the next, at the lane's own height.
    float h = 0.08 + 0.5 * hash(lane + 11.0);
    float across = smoothstep(0.012, 0.0, abs(v * uHeight - h * uHeight)) * step(0.5, fract(m / 0.6)) * lit * step(0.7, hash(lane + 3.0));
    float traces = (line * (0.18 + 0.9 * run) + across * 0.35) * pow(1.0 - v, 0.8);
    // Faint level lines across the whole wall, as a grid's, low down.
    float rows = smoothstep(0.01, 0.0, abs(fract(v * uHeight * 2.0) - 0.5) - 0.48) * 0.06 * (1.0 - v);
    float a = glow + foot + traces + rows;
    // Gone into the dark with distance, as the fog takes everything else.
    a *= 1.0 - smoothstep(uFade.x, uFade.y, vDepth);
    gl_FragColor = vec4(uColor * (0.7 + 1.6 * (traces + foot)), a);
  }
`;
const moteVertex = /* glsl */ `
  uniform float uTime;
  uniform float uHeight;
  attribute float aSeed;
  varying float vA;
  void main() {
    float rise = fract(aSeed * 13.7 + uTime * (0.03 + 0.05 * fract(aSeed * 7.3)));
    vec3 at = position + vec3(0.0, rise * uHeight, 0.0);
    vec4 view = modelViewMatrix * vec4(at, 1.0);
    vA = sin(rise * 3.14159) * (1.0 - smoothstep(20.0, 60.0, -view.z));
    gl_PointSize = clamp(42.0 / -view.z, 1.0, 4.0);
    gl_Position = projectionMatrix * view;
  }
`;
const moteFragment = /* glsl */ `
  uniform vec3 uColor;
  varying float vA;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = 1.0 - smoothstep(0.1, 0.5, length(c));
    gl_FragColor = vec4(uColor, d * vA * 0.7);
  }
`;
const poolFragment = /* glsl */ `
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - 0.5) * 2.0;
    gl_FragColor = vec4(uColor, (1.0 - smoothstep(0.0, 1.0, d)) * 0.16);
  }
`;
const poolVertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
`;

/** An arm's frame: where it begins (x, z in Cyberspace's own space) and its turn; its walls run along its local −z. */
export interface WallArm {
  at: [number, number];
  turn: number;
  /** How far along its walls run now: a hall's end arch, read each frame; the way in's own length. */
  length(): number;
  /** Whether a wall closes its far end (the way in, behind the way back). */
  closed?: boolean;
  /** How far along its motes rise: within what its walls always reach. */
  motes: number;
}

export interface CyberspaceWalls {
  group: THREE.Group;
  /** Each frame: the clock moves only with motion on, and each hall's walls follow its end arch. */
  update(dt: number): void;
  /** For trials: how many walls stand, how far each arm's run, the traces' clock, and whether it moves. */
  info(): { walls: number; lengths: number[]; time: number; moving: boolean; motes: number; pointable: number };
  dispose(): void;
}

/** A ray finds nothing here: light only. */
const NOWHERE = (): void => {};

export function createCyberspaceWalls(o: { arms: WallArm[]; half: number; motion: () => boolean; fade?: [number, number] }): CyberspaceWalls {
  const group = new THREE.Group();
  group.name = "cyberspace-walls";
  const time = { value: 0 };
  const fade = new THREE.Vector2(...(o.fade ?? [30, 140]));
  const made: THREE.Material[] = [];
  const geos: THREE.BufferGeometry[] = [];
  // A unit wall: 1 m along +x, WALL_HEIGHT tall, its foot on the floor. Each wall is this, scaled along x.
  const unit = new THREE.PlaneGeometry(1, WALL_HEIGHT);
  unit.translate(0.5, WALL_HEIGHT / 2, 0);
  geos.push(unit);
  const material = (length: number) => {
    const m = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: WALL_COLOR }, uTime: time, uHeight: { value: WALL_HEIGHT }, uFade: { value: fade }, uLength: { value: length } },
      vertexShader: wallVertex,
      fragmentShader: wallFragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    made.push(m);
    return m;
  };
  /** A wall from (x0, z0) to (x1, z1) in `parent`'s space. Light only: never a target for a ray. */
  const wall = (parent: THREE.Object3D, x0: number, z0: number, x1: number, z1: number) => {
    const length = Math.hypot(x1 - x0, z1 - z0);
    const mesh = new THREE.Mesh(unit, material(length));
    mesh.position.set(x0, 0, z0);
    mesh.rotation.y = Math.atan2(-(z1 - z0), x1 - x0);
    mesh.scale.x = length;
    mesh.raycast = NOWHERE;
    mesh.renderOrder = -1;
    mesh.name = "cyberspace-wall";
    parent.add(mesh);
    return mesh;
  };
  let walls = 0;
  const runs: { arm: WallArm; sides: THREE.Mesh[]; end?: THREE.Mesh }[] = [];
  for (const arm of o.arms) {
    const frame = new THREE.Group();
    frame.position.set(arm.at[0], 0, arm.at[1]);
    frame.rotation.y = arm.turn;
    group.add(frame);
    const L = Math.max(SHORTEST, arm.length());
    const sides = [wall(frame, -WALL_X, 0, -WALL_X, -L), wall(frame, WALL_X, -L, WALL_X, 0)];
    const end = arm.closed ? wall(frame, -WALL_X, -L, WALL_X, -L) : undefined;
    walls += sides.length + (end ? 1 : 0);
    runs.push({ arm, sides, ...(end ? { end } : {}) });
  }
  // The crossing's corners: from each arm's wall out to the crossing's edge, both ways.
  for (const sx of [-1, 1])
    for (const sz of [-1, 1]) {
      wall(group, sx * WALL_X, sz * o.half, sx * o.half, sz * o.half);
      wall(group, sx * o.half, sz * o.half, sx * o.half, sz * WALL_X);
      walls += 2;
    }
  /** A run's length into its walls: the sides scaled along their own length, the end moved to it. */
  const lay = (run: (typeof runs)[number], L: number) => {
    const [left, right] = run.sides as [THREE.Mesh, THREE.Mesh];
    for (const m of [left, right]) {
      m.scale.x = L;
      (m.material as THREE.ShaderMaterial).uniforms.uLength!.value = L;
    }
    // The left runs from the mouth away; the right from the far end back, so both read the same way round.
    right.position.z = -L;
    if (run.end) run.end.position.z = -L;
  };
  for (const run of runs) lay(run, Math.max(SHORTEST, run.arm.length()));

  // Motes: rising slowly along the walls' feet, near the crossing and down the arms' first stretch.
  const motePos = new Float32Array(MOTES * 3);
  const moteSeed = new Float32Array(MOTES);
  for (let i = 0; i < MOTES; i++) {
    const arm = o.arms[i % o.arms.length]!;
    const side = (i >> 2) % 2 ? 1 : -1;
    const along = -((i * 0.61803) % 1) * arm.motes;
    const out = side * (WALL_X - 0.15 - ((i * 0.3819) % 1) * 0.35);
    // Into Cyberspace's space through the arm's frame.
    const c = Math.cos(arm.turn);
    const s = Math.sin(arm.turn);
    motePos[i * 3] = arm.at[0] + out * c + along * s;
    motePos[i * 3 + 1] = 0;
    motePos[i * 3 + 2] = arm.at[1] - out * s + along * c;
    moteSeed[i] = (i * 0.7548776662) % 1;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
  moteGeo.setAttribute("aSeed", new THREE.BufferAttribute(moteSeed, 1));
  geos.push(moteGeo);
  const moteMat = new THREE.ShaderMaterial({ uniforms: { uTime: time, uHeight: { value: WALL_HEIGHT }, uColor: { value: new THREE.Color("#7fd8ff") } }, vertexShader: moteVertex, fragmentShader: moteFragment, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  made.push(moteMat);
  const motes = new THREE.Points(moteGeo, moteMat);
  motes.frustumCulled = false;
  motes.raycast = NOWHERE;
  motes.name = "cyberspace-motes";
  group.add(motes);

  // A faint pool of light under the crossing's rings.
  const poolGeo = new THREE.PlaneGeometry(9, 9);
  geos.push(poolGeo);
  const poolMat = new THREE.ShaderMaterial({ uniforms: { uColor: { value: WALL_COLOR } }, vertexShader: poolVertex, fragmentShader: poolFragment, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  made.push(poolMat);
  const pool = new THREE.Mesh(poolGeo, poolMat);
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = 0.005;
  pool.raycast = NOWHERE;
  pool.name = "cyberspace-pool";
  group.add(pool);

  /** How many of its parts a ray could find: none. */
  const pointable = () => {
    let n = 0;
    group.traverse((x) => {
      if ((x as THREE.Mesh).isMesh || (x as THREE.Points).isPoints) if (x.raycast !== NOWHERE) n++;
    });
    return n;
  };
  let since = 0;
  return {
    group,
    update: (dt) => {
      if (o.motion()) time.value = (time.value + Math.max(0, Math.min(dt, 0.1))) % 1000;
      // A hall's end arch is read a few times a second, not every frame: it travels over seconds.
      since += dt;
      if (since < 0.2) return;
      since = 0;
      for (const run of runs) lay(run, Math.max(SHORTEST, run.arm.length()));
    },
    info: () => ({ walls, lengths: runs.map((r) => Math.round((r.sides[0]!.scale.x) * 100) / 100), time: time.value, moving: o.motion(), motes: MOTES, pointable: pointable() }),
    dispose: () => {
      for (const m of made) m.dispose();
      for (const g of geos) g.dispose();
      group.removeFromParent();
    },
  };
}
