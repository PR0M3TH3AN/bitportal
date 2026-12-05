// packages/sdk/src/held.ts
import * as THREE from "three";
import { howHeld, HELD_CLOSED, HELD_ONE_HAND } from "@nswp/core";
function heldTurn(grip) {
  const p = new THREE.Vector3(...grip.palm).normalize();
  const f = new THREE.Vector3(...grip.fingers).projectOnPlane(p);
  if (f.lengthSq() < 1e-9) f.set(0, 0, -1).projectOnPlane(p);
  f.normalize();
  const nodeInThing = new THREE.Matrix4().makeBasis(p.clone().cross(f), p.clone().negate(), f.clone().negate());
  return new THREE.Quaternion().setFromRotationMatrix(nodeInThing).invert();
}
function mirroredGrip(grip) {
  const flip = (way) => [-way[0], way[1], way[2]];
  return { ...grip, at: flip(grip.at), palm: flip(grip.palm), fingers: flip(grip.fingers), ...grip.trigger ? { trigger: flip(grip.trigger) } : {} };
}
var inPalmQ = new THREE.Quaternion();
var inPalmP = new THREE.Vector3();
var inPalmS = new THREE.Vector3();
function heldInPalm(thing, palm, grip, o = {}) {
  palm.updateWorldMatrix(true, false);
  palm.matrixWorld.decompose(inPalmP, inPalmQ, inPalmS);
  let turn = inPalmQ.clone().multiply(heldTurn(grip));
  if (o.along && o.along.lengthSq() > 1e-9) {
    const front = new THREE.Vector3(0, 0, -1).applyQuaternion(turn);
    turn = new THREE.Quaternion().setFromUnitVectors(front, o.along.clone().normalize()).multiply(turn);
  } else if (o.facing && Math.hypot(o.facing.x, o.facing.z) > 1e-6) {
    turn = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-o.facing.x, -o.facing.z));
  }
  const at = inPalmP.clone().sub(new THREE.Vector3(...grip.at).applyQuaternion(turn));
  thing.quaternion.copy(inPalmQ.clone().invert().multiply(turn));
  thing.position.copy(palm.worldToLocal(at));
  thing.scale.set(1 / inPalmS.x, 1 / inPalmS.y, 1 / inPalmS.z);
}
function palmOnGrip(side) {
  const palm = new THREE.Group();
  palm.name = "nswp-palm-on-grip";
  const s = side === "right" ? 1 : -1;
  palm.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, s), new THREE.Vector3(s, 0, 0), new THREE.Vector3(0, 1, 0)));
  return palm;
}

// packages/sdk/src/docent-screens.ts
import * as THREE3 from "three";
import { markGrid } from "@nswp/core";

// packages/sdk/src/docent-paint.ts
import * as THREE2 from "three";
var DOCENT_FINISHES = {
  matte: { metalness: 0, roughness: 0.78, clearcoat: 0, clearcoatRoughness: 0.5, sheen: 0 },
  gloss: { metalness: 0, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.04, sheen: 0 },
  sheen: { metalness: 0, roughness: 0.5, clearcoat: 0, clearcoatRoughness: 0.5, sheen: 1 }
};
function docentPaint(look) {
  return { shell: new THREE2.Color(look.color), trim: new THREE2.Color(look.accent), glow: new THREE2.Color(look.light), finish: Object.hasOwn(DOCENT_FINISHES, look.finish) ? look.finish : "gloss" };
}
function inPalette(look, palette) {
  const colours = palette.map((c) => new THREE2.Color(c));
  const near = (hex) => {
    const c = new THREE2.Color(hex);
    let best = colours[0] ?? c;
    let far = Infinity;
    for (const p of colours) {
      const d = (p.r - c.r) ** 2 + (p.g - c.g) ** 2 + (p.b - c.b) ** 2;
      if (d < far) [best, far] = [p, d];
    }
    return `#${best.getHexString()}`;
  };
  return { ...look, color: near(look.color), accent: near(look.accent), light: near(look.light) };
}
var plainPicture = null;
function docentPlainPicture() {
  if (!plainPicture) {
    plainPicture = new THREE2.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
    plainPicture.needsUpdate = true;
  }
  return plainPicture;
}
function paintedBody(body, paint) {
  const f = DOCENT_FINISHES[paint.finish];
  const m = new THREE2.MeshPhysicalMaterial({
    map: body.map ?? docentPlainPicture(),
    metalnessMap: body.metalnessMap,
    roughnessMap: body.roughnessMap,
    aoMap: body.aoMap,
    normalMap: body.normalMap,
    emissive: new THREE2.Color(16777215),
    emissiveMap: body.emissiveMap,
    metalness: 1,
    roughness: 1,
    clearcoat: f.clearcoat,
    clearcoatRoughness: f.clearcoatRoughness,
    // A soft fabric-like sheen in a pale of the shell's own colour.
    sheen: f.sheen,
    sheenRoughness: 0.35,
    sheenColor: paint.shell.clone().lerp(new THREE2.Color(16777215), 0.5)
  });
  m.name = "body";
  const u = {
    pShell: { value: paint.shell.clone() },
    pTrim: { value: paint.trim.clone() },
    pGlow: { value: paint.glow.clone() },
    pMetal: { value: f.metalness },
    pRough: { value: f.roughness }
  };
  m.userData.paint = u;
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 pShell, pTrim, pGlow; uniform float pMetal, pRough;").replace(
      "#include <map_fragment>",
      `#include <map_fragment>
int region = int(step(0.5, vMapUv.x)) + 2 * int(step(0.5, vMapUv.y)); // 0 shell, 1 trim, 2 and 3 glow
if (region == 0) diffuseColor.rgb = pShell;
else if (region == 1) diffuseColor.rgb = pTrim;
else diffuseColor.rgb = pGlow * 0.3;`
    ).replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nif (region == 0) metalnessFactor = pMetal; else if (region >= 2) metalnessFactor = 0.0;").replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nif (region == 0) roughnessFactor = pRough; else if (region >= 2) roughnessFactor = 0.25;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance = region >= 2 ? pGlow * 0.7 : vec3(0.0);");
  };
  m.customProgramCacheKey = () => "nswp-docent-body";
  return m;
}

// packages/sdk/src/docent-screens.ts
var PERSON_FACES = ["idle", "smile", "happy", "curious", "thoughtful", "wink", "ok", "star"];
var EYE_DOTS = [24, 24];
var CHEST_DOTS = [36, 24];
function ledPanel(material, dots, faceU = 1, rim = null) {
  const u = {
    ledAtlas: { value: null },
    ledGrid: { value: new THREE3.Vector2(dots[0], dots[1]) },
    ledCols: { value: 1 },
    ledTile: { value: 0 },
    ledFaceU: { value: faceU },
    ledRim: { value: rim ? rim.clone() : new THREE3.Color(0, 0, 0) },
    ledRimOn: { value: rim ? 1 : 0 }
  };
  material.userData.led = u;
  material.map ??= docentPlainPicture();
  material.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.fragmentShader = s.fragmentShader.replace(
      "#include <common>",
      `#include <common>
uniform sampler2D ledAtlas; uniform vec2 ledGrid; uniform float ledCols, ledTile, ledFaceU, ledRimOn; uniform vec3 ledRim;
vec4 ledTexel(vec2 cell) {
  vec2 t = vec2(mod(ledTile, ledCols), floor(ledTile / ledCols));
  vec2 uv = (t + (cell + 0.5) / ledGrid) / vec2(ledCols);
  return texture2D(ledAtlas, uv);
}`
    ).replace(
      "#include <emissivemap_fragment>",
      `vec2 fuv = vec2(vMapUv.x / ledFaceU, vMapUv.y);
if (fuv.x <= 1.0) {
  vec2 p = fuv * ledGrid;
  vec2 cell = floor(p);
  vec4 c = ledTexel(cell);
  float dot_ = 1.0 - smoothstep(0.36, 0.48, length(fract(p) - 0.5));
  vec3 led = c.rgb * c.a * (0.25 + 0.75 * dot_);
  diffuseColor.rgb = led * 0.35;
  totalEmissiveRadiance = led * dot_ * 1.6;
} else {
  diffuseColor.rgb = mix(vec3(0.05), ledRim, ledRimOn);
  totalEmissiveRadiance = ledRim * ledRimOn * 1.2;
}`
    );
  };
  material.customProgramCacheKey = () => "nswp-docent-led";
  const show = (texture, columns, tile) => {
    const first = u.ledAtlas.value === null;
    u.ledAtlas.value = texture;
    u.ledCols.value = columns;
    u.ledTile.value = tile;
    if (first) material.needsUpdate = true;
  };
  return {
    tile: (atlas, columns, tile) => show(atlas, columns, tile),
    picture: (texture) => show(texture, 1, 0)
  };
}
function dotsTexture(canvas) {
  const t = new THREE3.CanvasTexture(canvas);
  t.magFilter = t.minFilter = THREE3.NearestFilter;
  t.generateMipmaps = false;
  t.colorSpace = THREE3.SRGBColorSpace;
  t.flipY = false;
  return t;
}
function personFace(mark) {
  const n = Number.parseInt(mark, 16);
  return PERSON_FACES[(Number.isFinite(n) ? n : 0) % PERSON_FACES.length];
}
function drawMark(g, mark, colour, x, y, cell) {
  g.fillStyle = colour;
  markGrid(mark).forEach((row, r) => row.forEach((on, c) => on && g.fillRect(x + c * cell, y + r * cell, cell, cell)));
}
function chestPicture(mark, light, banner, designation = "") {
  const canvas = document.createElement("canvas");
  [canvas.width, canvas.height] = CHEST_DOTS;
  const g = canvas.getContext("2d");
  g.fillStyle = "#0a0f15";
  g.fillRect(0, 0, canvas.width, canvas.height);
  if (designation) {
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = `20px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
    g.fillText(designation, canvas.width / 2, canvas.height / 2 + 1);
  } else if (banner) {
    g.drawImage(banner, 0, 0, canvas.width, canvas.height);
    g.fillStyle = "#0a0f15";
    g.fillRect(canvas.width - 7, canvas.height - 7, 7, 7);
    drawMark(g, mark, light, canvas.width - 6, canvas.height - 6, 1);
  } else drawMark(g, mark, light, (canvas.width - 20) / 2, (canvas.height - 20) / 2, 4);
  return canvas;
}
var atlases = /* @__PURE__ */ new Map();
function faceAtlas(at) {
  let got = atlases.get(at);
  if (!got) {
    got = Promise.all([
      fetch(`${at}docent-faces.json`, { credentials: "omit" }).then((r) => r.ok ? r.json() : null),
      new THREE3.TextureLoader().loadAsync(`${at}docent-faces.png`)
    ]).then(([data, texture]) => {
      const faces = data?.faces;
      if (!faces) return null;
      texture.magFilter = texture.minFilter = THREE3.NearestFilter;
      texture.generateMipmaps = false;
      texture.colorSpace = THREE3.SRGBColorSpace;
      texture.flipY = false;
      const first = Object.fromEntries(Object.entries(faces).flatMap(([name, f]) => typeof f.tiles?.[0] === "number" ? [[name, f.tiles[0]]] : []));
      return { texture, columns: data.columns ?? 16, first };
    }).catch(() => null);
    atlases.set(at, got);
  }
  return got;
}
function emojiDots(emoji, dots = EYE_DOTS) {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  [canvas.width, canvas.height] = dots;
  const g = canvas.getContext("2d");
  if (!g) return null;
  g.fillStyle = "#0a0f15";
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.font = `${Math.round(dots[1] * (20 / 24))}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
  g.fillText(emoji, canvas.width / 2, canvas.height / 2 + 1);
  return canvas;
}

// packages/sdk/src/docent.ts
import * as THREE5 from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";
import { emojiOnly, generatedLook } from "@nswp/core";

// packages/sdk/src/docent-walk.ts
import * as THREE4 from "three";
var NECK = { turn: 80, up: 45, down: 60 };
var WALK_STANDING = 0.995;
var WALK_BOB = 0.018;
var vAdd = (a, b) => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
var vSub = (a, b) => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
var vMul = (a, k) => ({ x: a.x * k, y: a.y * k, z: a.z * k });
var vLen = (a) => Math.hypot(a.x, a.y, a.z);
var vMix = (a, b, t) => vAdd(a, vMul(vSub(b, a), t));
var walkClamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
var walkSmooth = (lo, hi, v) => {
  const t = walkClamp((v - lo) / (hi - lo), 0, 1);
  return t * t * (3 - 2 * t);
};
function twoBone(root, end, upper, lower, bendsToward) {
  const reach = upper + lower - 1e-4;
  const least = Math.abs(upper - lower) + 1e-4;
  let to = vSub(end, root);
  const far = vLen(to);
  let short = 0;
  let d = far;
  if (far > reach) {
    short = far - reach;
    d = reach;
  } else if (far < least) d = least;
  to = far > 1e-6 ? vMul(to, d / far) : { x: 0, y: -d, z: 0 };
  const at = vAdd(root, to);
  const along = (upper * upper - lower * lower + d * d) / (2 * d);
  const out = Math.sqrt(Math.max(0, upper * upper - along * along));
  const dir = vMul(to, 1 / d);
  const dot = bendsToward.x * dir.x + bendsToward.y * dir.y + bendsToward.z * dir.z;
  let bend = vSub(bendsToward, vMul(dir, dot));
  const bendLen = vLen(bend);
  bend = bendLen > 1e-6 ? vMul(bend, 1 / bendLen) : { x: 0, y: 0, z: 1 };
  return { mid: vAdd(vAdd(root, vMul(dir, along)), vMul(bend, out)), end: at, short };
}
function gaitAt(speed, legLength) {
  const scale = Math.sqrt(0.92 / legLength);
  const frequency = (0.7 + 0.4 * speed) * scale;
  const duty = walkClamp(0.62 - 0.24 * walkSmooth(1.6, 3, speed * scale * scale), 0.3, 0.75);
  return { frequency, duty, travel: speed * duty / frequency };
}
var Walker = class {
  shape;
  /** Steps taken since the start: for tests. */
  steps = 0;
  position;
  heading;
  velocity = { x: 0, y: 0, z: 0 };
  phase = 0;
  height;
  legs;
  /** How fast the hips swing round as the body turns, in metres a second. */
  spin = 0;
  armSwing = [0, 0];
  armReach = 0;
  leanNow = 0;
  last = null;
  constructor(at, heading, shape) {
    this.shape = shape;
    this.position = { x: at.x, y: 0, z: at.z };
    this.heading = heading;
    this.height = this.standing;
    const leg = (side, offset) => {
      const home = this.homeOf(side);
      return { side, offset, planted: true, at: home, from: { ...home }, swing: 0 };
    };
    this.legs = [leg(-1, 0), leg(1, 0.5)];
  }
  get reach() {
    return this.shape.thigh + this.shape.shin;
  }
  /** The height of the hips, standing: a little short of straight. */
  get standing() {
    return this.reach * WALK_STANDING;
  }
  get forward() {
    return { x: Math.sin(this.heading), y: 0, z: Math.cos(this.heading) };
  }
  /** To the body's left (+x when it faces +z, as the model's axes are). */
  get left() {
    return { x: Math.cos(this.heading), y: 0, z: -Math.sin(this.heading) };
  }
  homeOf(side) {
    return vAdd(this.position, vMul(this.left, side * this.shape.hipWidth));
  }
  get speed() {
    return Math.hypot(this.velocity.x, this.velocity.z);
  }
  /** Whether both feet are on the ground under their hips: standing still. */
  get settled() {
    return this.legs.every((l) => {
      const home = this.homeOf(l.side);
      return l.planted && Math.hypot(l.at.x - home.x, l.at.z - home.z) <= 0.07;
    });
  }
  /** The body is here now, facing this way: where its legs are, `dt` seconds on. */
  follow(at, heading, dt) {
    if (dt > 0) {
      const now = { x: (at.x - this.position.x) / dt, y: 0, z: (at.z - this.position.z) / dt };
      this.velocity = vMix(this.velocity, now, walkClamp(dt / 0.12, 0, 1));
      const turned = Math.atan2(Math.sin(heading - this.heading), Math.cos(heading - this.heading));
      const spin = Math.min(1.4, Math.abs(turned) / dt * this.shape.hipWidth);
      this.spin += (spin - this.spin) * walkClamp(dt / 0.12, 0, 1);
    }
    this.position = { x: at.x, y: 0, z: at.z };
    this.heading = heading;
    const speed = Math.max(this.speed, this.spin);
    const moving = speed > 0.08;
    const gait = gaitAt(speed, this.reach);
    if (moving) this.phase = (this.phase + gait.frequency * dt) % 1;
    const half = gait.travel / 2;
    const reachable = Math.sqrt(Math.max(0.01, this.reach ** 2 - half ** 2));
    const want = moving ? Math.min(this.standing, reachable * 0.95 - WALK_BOB) : this.standing;
    this.height += (want - this.height) * walkClamp(dt / 0.15, 0, 1);
    const swingTime = moving ? (1 - gait.duty) / gait.frequency : 0.28;
    const outOfReach = Math.sqrt(Math.max(0, (this.reach * 0.98) ** 2 - (this.height + WALK_BOB) ** 2)) - 0.05;
    for (const leg of this.legs) {
      const home = this.homeOf(leg.side);
      const other = this.legs.find((l) => l !== leg);
      let local = (this.phase + leg.offset) % 1;
      if (moving) {
        if (leg.planted && other.planted && local < gait.duty && Math.hypot(leg.at.x - home.x, leg.at.z - home.z) > Math.min(half + 0.12, outOfReach)) {
          this.phase = (gait.duty - leg.offset + 1) % 1;
          local = gait.duty;
        }
        const onGround = local < gait.duty;
        if (leg.planted && !onGround) this.lift(leg);
        if (!leg.planted) {
          leg.swing = onGround ? 1 : (local - gait.duty) / (1 - gait.duty);
          const left = (1 - leg.swing) * swingTime;
          const direction = vMul(this.velocity, 1 / Math.max(speed, 1e-6));
          const target = vAdd(vAdd(home, vMul(this.velocity, left)), vMul(direction, half));
          if (onGround) this.plant(leg, target);
          else leg.at = this.arc(leg.from, target, leg.swing);
        }
      } else if (leg.planted) {
        if (Math.hypot(leg.at.x - home.x, leg.at.z - home.z) > 0.06 && other.planted) this.lift(leg);
      } else {
        leg.swing = Math.min(1, leg.swing + dt / swingTime);
        if (leg.swing >= 1) this.plant(leg, home);
        else leg.at = this.arc(leg.from, home, leg.swing);
      }
    }
    const bob = moving ? Math.cos(this.phase * 4 * Math.PI) * WALK_BOB * Math.min(1, speed) : 0;
    const sway = moving ? Math.sin(this.phase * 2 * Math.PI) * 0.02 : 0;
    const pelvis = vAdd({ x: this.position.x, y: this.height + bob, z: this.position.z }, vMul(this.left, sway));
    const legs = this.legs.map((leg) => {
      const hip = vAdd(pelvis, vMul(this.left, leg.side * this.shape.hipWidth));
      const solved = twoBone(hip, leg.at, this.shape.thigh, this.shape.shin, this.forward);
      return { hip, knee: solved.mid, foot: solved.end, planted: leg.planted };
    });
    this.swingArms(moving, speed, gait.duty, dt);
    this.leanNow += ((moving ? Math.min(0.14, 0.035 * speed) : 0) - this.leanNow) * walkClamp(dt / 0.12, 0, 1);
    this.last = { pelvis, heading: this.heading, lean: this.leanNow, legs };
    return this.last;
  }
  /** Each arm swings against the leg on its own side: forward as that foot is behind, back as it is ahead. */
  swingArms(moving, speed, duty, dt) {
    if (dt <= 0) return;
    const reach = Math.max(0, Math.min(0.7, moving ? 0.2 + 0.12 * speed : 0));
    this.armReach += (reach - this.armReach) * walkClamp(dt / 0.25, 0, 1);
    this.legs.forEach((leg, i) => {
      const local = (this.phase + leg.offset) % 1;
      const want = -this.armReach * Math.cos(2 * Math.PI * (local - (duty - 0.5) / 2));
      this.armSwing[i] += (want - this.armSwing[i]) * walkClamp(dt / 0.05, 0, 1);
    });
  }
  /**
   * Where the arms are, for the last pose, right then left: hanging from the shoulders and swung forward or back,
   * the elbow bending a little more as the arm comes forward and never backward.
   */
  arms(shape) {
    const pose = this.last;
    if (!pose) return [];
    const forward = this.forward;
    const way = (a) => ({ x: forward.x * Math.sin(a), y: -Math.cos(a), z: forward.z * Math.sin(a) });
    return this.legs.map((leg, i) => {
      const swing = this.armSwing[i];
      const shoulder = vAdd(
        vAdd(pose.pelvis, { x: forward.x * Math.sin(pose.lean) * shape.shoulderHeight, y: shape.shoulderHeight * Math.cos(pose.lean), z: forward.z * Math.sin(pose.lean) * shape.shoulderHeight }),
        vMul(this.left, leg.side * shape.shoulderWidth)
      );
      const bend = 0.12 + 0.6 * Math.max(0, swing);
      const elbow = vAdd(shoulder, vMul(way(swing), shape.upper));
      const hand = vAdd(elbow, vMul(way(swing + bend), shape.fore));
      return { shoulder, elbow, hand, swing };
    });
  }
  lift(leg) {
    leg.planted = false;
    leg.from = { ...leg.at };
    leg.swing = 0;
  }
  plant(leg, at) {
    leg.planted = true;
    leg.at = { x: at.x, y: 0, z: at.z };
    leg.swing = 0;
    this.steps++;
  }
  /** Through the air from one spot to another: slow off the ground, slow onto it. */
  arc(from, to, t) {
    const at = vMix(from, to, t * t * (3 - 2 * t));
    return { x: at.x, y: Math.sin(Math.PI * t) * this.shape.lift, z: at.z };
  }
};
function torsoAt(p, t) {
  const sl = t.slices;
  if (!sl?.length) {
    if (p.y < t.minY || p.y > t.maxY) return null;
    return { a: t.halfX, b: t.halfZ };
  }
  if (p.y < sl[0].y || p.y > sl[sl.length - 1].y) return null;
  let i = 0;
  while (i < sl.length - 2 && sl[i + 1].y < p.y) i++;
  const lo = sl[i];
  const hi = sl[Math.min(i + 1, sl.length - 1)];
  const k = hi.y > lo.y ? (p.y - lo.y) / (hi.y - lo.y) : 0;
  const mix = (x, y) => x + (y - x) * k;
  return { a: mix(lo.halfX, hi.halfX), b: p.z >= 0 ? mix(lo.front, hi.front) : mix(lo.back, hi.back) };
}
var LIMB_DEG = Math.PI / 180;
var MOST_BEND = 150 * LIMB_DEG;
var limbA = new THREE4.Vector3();
var limbB = new THREE4.Vector3();
var limbC = new THREE4.Vector3();
function limbAtLength(from, p, length) {
  limbA.subVectors(p, from);
  if (limbA.lengthSq() < 1e-12) limbA.set(0, -1, 0);
  p.copy(from).addScaledVector(limbA.normalize(), length);
}
function insideTorso(p, t, gap = 0.03) {
  const at = torsoAt(p, t);
  if (!at) return false;
  return (p.x / (at.a + gap)) ** 2 + (p.z / (at.b + gap)) ** 2 < 1;
}
function outOfTorsoAt(p, side, t, gap = 0.03) {
  if (!insideTorso(p, t, gap)) return false;
  const at = torsoAt(p, t);
  const a = at.a + gap;
  const b = at.b + gap;
  if (Math.abs(p.x) < 1e-6 && Math.abs(p.z) < 1e-6) p.x = side * 1e-3;
  const k = 1 / Math.sqrt((p.x / a) ** 2 + (p.z / b) ** 2);
  p.x *= k * 1.001;
  p.z *= k * 1.001;
  return true;
}
function reElbow(shoulder, elbow, hand, upper, fore, toward) {
  const to = limbA.subVectors(hand, shoulder);
  const d = to.length();
  if (d >= upper + fore - 1e-4 || d <= Math.abs(upper - fore) + 1e-4) return false;
  const dir = to.clone().divideScalar(d);
  const along = (upper * upper - fore * fore + d * d) / (2 * d);
  const out = Math.sqrt(Math.max(0, upper * upper - along * along));
  const bend = toward.clone().sub(shoulder);
  bend.addScaledVector(dir, -bend.dot(dir));
  if (bend.lengthSq() < 1e-9) return false;
  bend.normalize();
  elbow.copy(shoulder).addScaledVector(dir, along).addScaledVector(bend, out);
  return true;
}
function limbHinge(root, mid, end, lower, bendsToward) {
  const up = limbB.subVectors(mid, root).normalize();
  const down = limbC.subVectors(end, mid);
  if (down.lengthSq() < 1e-12) return;
  down.normalize();
  let bend = Math.acos(THREE4.MathUtils.clamp(up.dot(down), -1, 1));
  const across = new THREE4.Vector3().subVectors(end, root);
  const fromRoot = new THREE4.Vector3().subVectors(mid, root);
  const off = fromRoot.clone().sub(across.clone().multiplyScalar(fromRoot.dot(across) / Math.max(1e-9, across.lengthSq())));
  const wrongWay = off.lengthSq() > 1e-6 && off.dot(bendsToward) < 0;
  if (!wrongWay && bend <= MOST_BEND) return;
  if (bend > MOST_BEND) bend = MOST_BEND;
  const axis = new THREE4.Vector3().crossVectors(up, bendsToward);
  if (axis.lengthSq() < 1e-9) axis.set(1, 0, 0);
  axis.normalize();
  end.copy(mid).addScaledVector(up.clone().applyAxisAngle(axis, -bend), lower);
}
function limitArm(side, shoulder, elbow, hand, upper, fore, torso) {
  if (elbow.x * side < 0.04) elbow.x = side * 0.04;
  if (hand.x * side < -0.2) hand.x = side * -0.2;
  const pushed = elbow.clone();
  if (outOfTorsoAt(pushed, side, torso)) {
    if (!reElbow(shoulder, elbow, hand, upper, fore, pushed) || insideTorso(elbow, torso, 0.02)) elbow.copy(pushed);
  }
  limbAtLength(shoulder, elbow, upper);
  const bendsToward = new THREE4.Vector3(side * 0.6, -0.4, -0.7).normalize();
  for (let n = 0; n < 3; n++) {
    if (outOfTorsoAt(hand, side, torso)) {
      const before = elbow.clone();
      if (!reElbow(shoulder, elbow, hand, upper, fore, before) || insideTorso(elbow, torso, 0.02)) elbow.copy(before);
    }
    limbAtLength(elbow, hand, fore);
    limbHinge(shoulder, elbow, hand, fore, bendsToward);
  }
  for (let n = 0; n < 6; n++) {
    const push = forearmInside(elbow, hand, side, torso);
    if (!push) break;
    const toward = elbow.clone().addScaledVector(push, 3);
    if (n === 5 || !reElbow(shoulder, elbow, hand, upper, fore, toward)) {
      hand.add(push);
      elbow.add(push);
      limbAtLength(shoulder, elbow, upper);
      limbAtLength(elbow, hand, fore);
    }
  }
  limbHinge(shoulder, elbow, hand, fore, bendsToward);
}
function forearmInside(elbow, hand, side, torso) {
  let most = null;
  for (const f of [0.15, 0.3, 0.45, 0.6, 0.75, 0.9]) {
    const p = elbow.clone().lerp(hand, f);
    const q = p.clone();
    if (!outOfTorsoAt(q, side, torso, 0.02)) continue;
    const d = q.sub(p);
    if (!most || d.lengthSq() > most.lengthSq()) most = d;
  }
  return most && most.lengthSq() > 1e-8 ? most.multiplyScalar(1.05) : null;
}
function limitLeg(side, hip, knee, foot, thigh, shin) {
  const d = new THREE4.Vector3().subVectors(knee, hip);
  if (d.lengthSq() > 1e-12) {
    d.normalize();
    const forward = Math.atan2(d.z, -d.y);
    const out = Math.atan2(d.x * side, -d.y);
    const f = THREE4.MathUtils.clamp(forward, -40 * LIMB_DEG, 125 * LIMB_DEG);
    const o = THREE4.MathUtils.clamp(out, -20 * LIMB_DEG, 50 * LIMB_DEG);
    if (f !== forward || o !== out) knee.copy(hip).addScaledVector(new THREE4.Vector3(Math.tan(o) * side, -1, Math.tan(f)).normalize(), thigh);
  }
  limbAtLength(hip, knee, thigh);
  limbHinge(hip, knee, foot, shin, new THREE4.Vector3(0, 0, 1));
  limbAtLength(knee, foot, shin);
}

// packages/sdk/src/docent.ts
var DOCENT_LIMITS = { rigs: 16, lod1: 4, lod2: 12, glide: 30, farHz: 5 };
var DOCENT_HAND_REST = { pose: "relaxed", amount: 0.5 };
function docentHandPose(c, holdsTrigger = false) {
  const t = Math.min(1, Math.max(0, c.trigger / 0.9));
  const q = Math.min(1, Math.max(0, c.squeeze / 0.9));
  if (holdsTrigger) return { pose: "trigger", amount: t };
  if (q > 0 && t > 0) return { pose: "wrap", amount: q };
  if (q > 0) return { pose: "point", amount: q };
  if (t > 0) return { pose: "pinch", amount: t };
  return { ...DOCENT_HAND_REST };
}
var DOCENT_PERFORM_MOST = { sway: 0.25, breath: 1, nod: 0.3, lean: 0.3 };
var clampTo = (v, most) => Math.max(-most, Math.min(most, Number.isFinite(v) ? v : 0));
var DOCENT_STANDING_EYES = 1.6;
var DOCENT_EASE = 0.02;
var DOCENT_NECK_SHARE = 0.3;
var DOCENT_TURN_AT = 45 * Math.PI / 180;
var DOCENT_SEAT = { radius: 0.17, belowHips: 0.06, feetForward: 0.9 };
var DOCENT_AIMED_AT = { out: 0.1, down: 0.4, before: 0.08 };
var DOCENT_HANG_FORWARD = 0.05;
var DOCENT_HANG_PLUMB = 0.7;
var DOCENT_DOWN = new THREE5.Vector3(0, -1, 0);
var DOCENT_HANG_DOWN = Math.cos(Math.PI / 6);
var DOCENT_TURNED_ROUND = new THREE5.Quaternion().setFromAxisAngle(new THREE5.Vector3(0, 1, 0), Math.PI);
var DOCENT_RAY_IN_GRIP = [-0.1219, -0.7018, -0.7018];
var DOCENT_RAY_IN_PALM = new THREE5.Vector3(DOCENT_RAY_IN_GRIP[2], DOCENT_RAY_IN_GRIP[0], DOCENT_RAY_IN_GRIP[1]).normalize();
var DOCENT_JUMP = 1.5;
var DOCENT_LIMBS = {
  legs: [
    { side: 1, up: "leftUpperLeg", low: "leftLowerLeg", end: "leftFoot" },
    { side: -1, up: "rightUpperLeg", low: "rightLowerLeg", end: "rightFoot" }
  ],
  arms: [
    { side: 1, up: "leftUpperArm", low: "leftLowerArm", end: "leftHand" },
    { side: -1, up: "rightUpperArm", low: "rightLowerArm", end: "rightHand" }
  ]
};
var DOCENT_RANGES = {
  upper_arm: { kmin: 0.8, kmax: 1.25, moves: ["<side>LowerArm", "<side>UpperArmSlide"] },
  forearm: { kmin: 0.8, kmax: 1.341, moves: ["<side>Hand", "<side>LowerArmSlide"] },
  thigh: { kmin: 0.78, kmax: 1.294, moves: ["<side>LowerLeg", "<side>UpperLegSlide"] },
  shin: { kmin: 0.78, kmax: 1.22, moves: ["<side>Foot", "<side>LowerLegSlide"] }
};
var DOCENT_BODY_SCALE = [0.92, 1.075];
function docentRanges(extras) {
  const limbs = extras?.bitportal?.limbs;
  const one = (name) => {
    const r = limbs?.[name];
    const ok = r && typeof r.kmin === "number" && typeof r.kmax === "number" && r.kmin > 0 && r.kmin <= 1 && r.kmax >= 1 && r.kmax < 3 && Array.isArray(r.moves) && r.moves.length === 2 && r.moves.every((m) => typeof m === "string" && /^<side>[A-Za-z]+$/.test(m));
    return ok ? { kmin: r.kmin, kmax: r.kmax, moves: r.moves } : DOCENT_RANGES[name];
  };
  return { upper_arm: one("upper_arm"), forearm: one("forearm"), thigh: one("thigh"), shin: one("shin") };
}
function docentFit(file, size) {
  const fitWithin = (k, r) => Math.min(r.kmax, Math.max(r.kmin, k));
  const share = (want, a, ra, b, rb) => {
    const k = 1 + want / (a + b);
    let ka = fitWithin(k, ra);
    let kb = fitWithin(k, rb);
    const left = want - (ka - 1) * a - (kb - 1) * b;
    if (Math.abs(left) > 1e-9) {
      if (ka === fitWithin(ka + left / a, ra)) kb = fitWithin(kb + left / b, rb);
      else ka = fitWithin(ka + left / a, ra);
    }
    return [ka, kb];
  };
  const eye = Number.isFinite(size.eye) && size.eye > 0 ? size.eye : file.eyes;
  const [thigh, shin] = share((eye - file.eyes) / WALK_STANDING, file.legs.thigh, file.ranges.thigh, file.legs.shin, file.ranges.shin);
  const legsEye = file.eyes + ((thigh - 1) * file.legs.thigh + (shin - 1) * file.legs.shin) * WALK_STANDING;
  const body = Math.min(DOCENT_BODY_SCALE[1], Math.max(DOCENT_BODY_SCALE[0], eye / legsEye));
  const built = file.arms.upper + file.arms.fore;
  const reach = Number.isFinite(size.reach) && size.reach > 0 ? size.reach : built * body;
  const [upperArm, forearm] = share(reach / body - built, file.arms.upper, file.ranges.upper_arm, file.arms.fore, file.ranges.forearm);
  return { legs: { thigh, shin }, upperArm, forearm, body, eye: legsEye * body, reach: (upperArm * file.arms.upper + forearm * file.arms.fore) * body };
}
var docentLoader = null;
var docentFiles = /* @__PURE__ */ new Map();
var docentLoaded = /* @__PURE__ */ new Map();
var docentFolder = (at) => {
  const a = at ?? "/docent/kit/";
  return a.endsWith("/") ? a : `${a}/`;
};
function docentFile(at) {
  const base = docentFolder(at);
  let got = docentFiles.get(base);
  if (!got) {
    got = (docentLoader ??= new GLTFLoader()).loadAsync(`${base}docent.glb`).then((gltf) => measureDocent(gltf.scene, gltf.animations, gltf.userData)).catch(() => null).then((file) => {
      docentLoaded.set(base, file);
      return file;
    });
    docentFiles.set(base, got);
  }
  return got;
}
function docentFileNow(at) {
  return docentLoaded.get(docentFolder(at));
}
function docentTorso(model) {
  let mesh = null;
  let most = 0;
  model.traverse((o) => {
    const m = o;
    if (m.isSkinnedMesh && m.geometry.attributes.position.count > most) {
      most = m.geometry.attributes.position.count;
      mesh = m;
    }
  });
  const skinned = mesh;
  if (!skinned) return null;
  const torsoBones = new Set(skinned.skeleton.bones.flatMap((b, i) => /^(hips|spine|chest|upperChest)$/i.test(b.name) ? [i] : []));
  const geo = skinned.geometry;
  const pos = geo.attributes.position;
  const si = geo.attributes.skinIndex;
  const sw = geo.attributes.skinWeight;
  if (!torsoBones.size || !si || !sw) return null;
  const toModel = new THREE5.Matrix4().copy(model.matrixWorld).invert().multiply(skinned.matrixWorld).multiply(skinned.bindMatrix);
  const pts = [];
  for (let i = 0; i < pos.count; i++) {
    let best = -1;
    let w = 0;
    for (let k = 0; k < 4; k++)
      if (sw.getComponent(i, k) > w) {
        w = sw.getComponent(i, k);
        best = si.getComponent(i, k);
      }
    if (torsoBones.has(best)) pts.push(new THREE5.Vector3().fromBufferAttribute(pos, i).applyMatrix4(toModel));
  }
  if (pts.length < 20) return null;
  const halfX = Math.max(...pts.map((p) => Math.abs(p.x)));
  const ys = pts.filter((p) => Math.abs(p.x) >= halfX * 0.85).map((p) => p.y);
  const [lo, hi] = [Math.min(...ys), Math.max(...ys)];
  const fronts = pts.filter((p) => p.y >= lo && p.y <= hi).map((p) => p.z).sort((a, b) => b - a);
  const halfZ = fronts[Math.min(fronts.length - 1, Math.floor(fronts.length * 0.02))];
  const bottom = Math.min(...pts.map((p) => p.y));
  const BANDS = 10;
  const near = (q, f) => q.sort((a, b) => b - a)[Math.min(q.length - 1, Math.floor(q.length * f))];
  const slices = [];
  for (let i = 0; i <= BANDS; i++) {
    const y = bottom + (hi - bottom) * i / BANDS;
    const h = (hi - bottom) / BANDS * 0.75;
    const band = pts.filter((p) => Math.abs(p.y - y) <= h);
    if (band.length < 6) continue;
    slices.push({ y, halfX: near(band.map((p) => Math.abs(p.x)), 0.02), front: Math.max(0.02, near(band.map((p) => p.z), 0.02)), back: Math.max(0.02, near(band.map((p) => -p.z), 0.02)) });
  }
  return { halfX, minY: lo, maxY: hi, halfZ, ...slices.length >= 2 ? { slices } : {} };
}
function measureDocent(scene, clips, extras) {
  const names = [...DOCENT_LIMBS.legs, ...DOCENT_LIMBS.arms].flatMap((l) => [l.up, l.low, l.end]);
  names.push("hips", "spine", "neck", "head");
  if (names.some((n) => !scene.getObjectByName(n))) return null;
  const hipsBone = scene.getObjectByName("hips");
  if (typeof hipsBone.userData.nswpRestY === "number") hipsBone.position.y = hipsBone.userData.nswpRestY;
  else hipsBone.userData.nswpRestY = hipsBone.position.y;
  scene.updateMatrixWorld(true);
  const at = (name) => scene.worldToLocal(scene.getObjectByName(name).getWorldPosition(new THREE5.Vector3()));
  const hipY = at("leftUpperLeg").y;
  const ankleY = at("leftFoot").y;
  const thigh = at("leftUpperLeg").distanceTo(at("leftLowerLeg"));
  const shin = at("leftLowerLeg").distanceTo(at("leftFoot"));
  const legs = { thigh, shin, hipWidth: Math.abs(at("leftUpperLeg").x), lift: 0.08 };
  const arms = {
    upper: at("leftUpperArm").distanceTo(at("leftLowerArm")),
    fore: at("leftLowerArm").distanceTo(at("leftHand")),
    shoulderWidth: Math.abs(at("leftUpperArm").x),
    shoulderHeight: at("leftUpperArm").y - hipY
  };
  const hips = scene.getObjectByName("hips");
  hips.position.y -= hipY - ((thigh + shin) * WALK_STANDING + ankleY);
  scene.userData.ankleY = ankleY;
  scene.updateMatrixWorld(true);
  const shoulder = at("leftUpperArm");
  const torso = docentTorso(scene) ?? {
    halfX: Math.abs(shoulder.x) * 0.72,
    minY: hipY - (hipY - ankleY) * 0.15,
    maxY: shoulder.y + 0.06,
    halfZ: Math.max(0.12, Math.abs(shoulder.x) * 0.62)
  };
  const eye = scene.getObjectByName("eye") ? at("eye") : at("head");
  return { scene, clips, legs, arms, torso, ankleY, eyes: eye.y, eyeZ: Math.max(0, eye.z), ranges: docentRanges(extras) };
}
function docentPlan(distances, limits = DOCENT_LIMITS) {
  const order = distances.map((d, i) => [d, i]).sort((a, b) => a[0] - b[0]);
  const plan = new Array(distances.length);
  let full = 0;
  for (const [d, i] of order) {
    if (d < limits.lod2 && full < limits.rigs) {
      full++;
      plan[i] = { level: d < limits.lod1 ? 0 : 1, moves: "full" };
    } else plan[i] = { level: 2, moves: d < limits.glide ? "far" : "glide" };
  }
  return plan;
}
var docQ = new THREE5.Quaternion();
var docP = new THREE5.Vector3();
var docD = new THREE5.Vector3();
var headEuler = new THREE5.Euler();
var wrapTurn = (a) => Math.atan2(Math.sin(a), Math.cos(a));
var docVec = (v) => new THREE5.Vector3(v.x, v.y, v.z);
var docS = new THREE5.Vector3();
var docentPlaceOf = (o, v = new THREE5.Vector3()) => v.setFromMatrixPosition(o.matrixWorld);
var docentTurnOf = (o, q = new THREE5.Quaternion()) => (o.matrixWorld.decompose(docP, q, docS), q);
function aimBone(bone, rest, target) {
  docD.subVectors(target, docentPlaceOf(bone, new THREE5.Vector3()));
  if (docD.lengthSq() < 1e-10) return;
  docD.normalize().applyQuaternion(docentTurnOf(bone.parent, docQ).invert());
  bone.quaternion.setFromUnitVectors(rest, docD);
  bone.updateMatrixWorld(true);
}
var heldWay = (way) => new THREE5.Vector3(-way[0], way[1], -way[2]).normalize();
var hangsAtSide = (how) => how.carry === "side" || how.carry === "shoulder";
function carriedGrip(side, grip, inPalm, shoulder, b, model, scale, socket) {
  if (side === 1) {
    socket.updateWorldMatrix(false, true);
    const toModel = docentTurnOf(model, new THREE5.Quaternion()).invert();
    const way = (wayIn) => new THREE5.Vector3(...wayIn).transformDirection(inPalm.thing.matrixWorld).applyQuaternion(toModel);
    return { at: model.worldToLocal(inPalm.thing.localToWorld(new THREE5.Vector3(...grip.at))), fingers: way(grip.fingers), palm: way(grip.palm) };
  }
  const fingers = heldWay(grip.fingers);
  const palm = heldWay(grip.palm);
  const { upper } = b.arms;
  if (inPalm.how.carry === "front") {
    const depth = (inPalm.box.max.z - inPalm.box.min.z) / scale;
    const place = new THREE5.Vector3(0, shoulder.y - upper - 0.06, b.file.torso.halfZ + 0.04 + depth * 0.25);
    return { at: place.add(new THREE5.Vector3(-grip.at[0], grip.at[1], -grip.at[2]).divideScalar(scale)), fingers, palm };
  }
  return { at: new THREE5.Vector3(shoulder.x * DOCENT_AIMED_AT.out, shoulder.y - upper * DOCENT_AIMED_AT.down, b.file.torso.halfZ + DOCENT_AIMED_AT.before), fingers, palm };
}
var DOCENT_UNSEEN = new THREE5.MeshBasicMaterial({ visible: false });
var docentPlace = () => {
  const m = new THREE5.Mesh(new THREE5.BufferGeometry(), DOCENT_UNSEEN);
  m.userData.nswpNoHit = true;
  return m;
};
function makeDocentBody(file, look) {
  const model = cloneSkinned(file.scene);
  model.name = "docent";
  model.userData.nswpNoHit = true;
  const bone = (name) => model.getObjectByName(name);
  model.updateMatrixWorld(true);
  const at = (name) => model.worldToLocal(docentPlaceOf(bone(name)));
  const limb = (l) => ({
    side: l.side,
    up: bone(l.up),
    low: bone(l.low),
    end: bone(l.end),
    upRest: at(l.low).sub(at(l.up)).normalize(),
    lowRest: at(l.end).sub(at(l.low)).normalize()
  });
  const own = /* @__PURE__ */ new Map();
  const paint = docentPaint(look);
  model.traverse((o) => {
    const mesh = o;
    if (!mesh.isMesh) return;
    mesh.userData.nswpNoHit = true;
    if (Array.isArray(mesh.material)) return;
    const name = mesh.material.name;
    if (!own.has(name)) own.set(name, name === "body" ? paintedBody(mesh.material, paint) : mesh.material.clone());
    mesh.material = own.get(name);
  });
  const fingerTracks = { 1: {}, [-1]: {} };
  for (const [sideNum, side] of [[1, "left"], [-1, "right"]]) {
    for (const pose of ["relaxed", "wrap", "pinch", "point", "trigger", "flat"]) {
      const clip = file.clips.find((c) => c.name === `hand-${pose}-${side}`);
      if (!clip) continue;
      fingerTracks[sideNum][pose] = clip.tracks.flatMap((t) => {
        const [name, path] = t.name.split(".");
        const b = name ? model.getObjectByName(name) : void 0;
        return b && path === "quaternion" ? [{ bone: b, at: t.createInterpolant(), duration: clip.duration }] : [];
      });
    }
  }
  const fingerWant = new THREE5.Quaternion();
  const closeHand = (side, pose, amount, k) => {
    const tracks = fingerTracks[side]?.[pose] ?? fingerTracks[side]?.relaxed ?? [];
    for (const t of tracks) {
      fingerWant.fromArray(t.at.evaluate(t.duration * Math.min(1, Math.max(0, amount))));
      if (k >= 1) t.bone.quaternion.copy(fingerWant);
      else t.bone.quaternion.slerp(fingerWant, k);
    }
  };
  closeHand(1, DOCENT_HAND_REST.pose, DOCENT_HAND_REST.amount, 1);
  closeHand(-1, DOCENT_HAND_REST.pose, DOCENT_HAND_REST.amount, 1);
  const hands = { 1: bone("leftHand"), [-1]: bone("rightHand") };
  const palmOf = (side, name) => {
    const node = model.getObjectByName(name);
    if (!node) return { along: 0.0635, out: 0.03 };
    const off = at(name).sub(at(side === 1 ? "leftHand" : "rightHand"));
    return { along: off.x * side, out: -off.y };
  };
  const palms = { 1: palmOf(1, "leftPalm"), [-1]: palmOf(-1, "rightPalm") };
  const palmNodes = {};
  for (const [side, name] of [[1, "leftPalm"], [-1, "rightPalm"]]) {
    let node = model.getObjectByName(name);
    if (!node) {
      node = new THREE5.Group();
      node.name = name;
      node.position.set(side * palms[side].along, -palms[side].out, 0);
      node.rotation.y = -side * Math.PI / 2;
      hands[side].add(node);
    }
    palmNodes[side] = node;
  }
  const limbs = { legs: DOCENT_LIMBS.legs.map(limb), arms: DOCENT_LIMBS.arms.map(limb) };
  let accessory = null;
  model.traverse((o) => {
    if (!/^accessory-[a-z]+$/.test(o.name)) return;
    o.visible = o.name === `accessory-${look.accessory}`;
    if (o.visible) accessory = o;
  });
  const legs = { ...file.legs };
  const arms = { ...file.arms };
  const hipsBone = bone("hips");
  const hipsRest = hipsBone.position.y;
  const rests = /* @__PURE__ */ new Map();
  const moved = (r) => ["left", "right"].flatMap((side) => r.moves.map((m) => model.getObjectByName(m.replace("<side>", side))).filter((o) => !!o));
  for (const r of Object.values(file.ranges)) for (const o of moved(r)) rests.set(o, o.position.clone());
  return {
    model,
    file,
    limbs,
    legs,
    arms,
    fit(f) {
      const set = (r, k) => {
        for (const o of moved(r)) o.position.copy(rests.get(o)).multiplyScalar(k);
      };
      set(file.ranges.thigh, f?.legs.thigh ?? 1);
      set(file.ranges.shin, f?.legs.shin ?? 1);
      set(file.ranges.upper_arm, f?.upperArm ?? 1);
      set(file.ranges.forearm, f?.forearm ?? 1);
      hipsBone.position.y = hipsRest + (f ? ((f.legs.thigh - 1) * file.legs.thigh + (f.legs.shin - 1) * file.legs.shin) * WALK_STANDING : 0);
      model.scale.setScalar(f?.body ?? 1);
      model.updateMatrixWorld(true);
    },
    // A segment's length is how far its next joint sits along it: the translation phase 2 sets.
    measure() {
      legs.thigh = limbs.legs[0].low.position.length();
      legs.shin = limbs.legs[0].end.position.length();
      arms.upper = limbs.arms[0].low.position.length();
      arms.fore = limbs.arms[0].end.position.length();
    },
    spine: bone("spine"),
    neck: bone("neck"),
    head: bone("head"),
    lods: ["LOD0", "LOD1", "LOD2"].map((n) => model.getObjectByName(n)),
    palms,
    palmNodes,
    closeHand,
    accessory,
    materials: [...own.values()],
    // Its eye, a face in its ring that glows the look's light; its chest, 36 by 24 dots.
    eye: own.get("eye") ? ledPanel(own.get("eye"), EYE_DOTS, 0.75, new THREE5.Color(look.light)) : null,
    chest: own.get("screen") ? ledPanel(own.get("screen"), CHEST_DOTS) : null,
    // At rest a left hand's fingers run along +x and a right hand's along -x, the palms down.
    turnHand(side, fingers, palm) {
      const f = fingers.clone().normalize();
      const p = palm.clone().sub(f.clone().multiplyScalar(palm.dot(f)));
      if (p.lengthSq() < 1e-9) return;
      p.normalize();
      const restX = new THREE5.Vector3(side, 0, 0);
      const rest = new THREE5.Matrix4().makeBasis(restX, new THREE5.Vector3(0, -1, 0), restX.clone().cross(new THREE5.Vector3(0, -1, 0)));
      const want = new THREE5.Matrix4().makeBasis(f, p, f.clone().cross(p));
      const inModel = new THREE5.Quaternion().setFromRotationMatrix(want.multiply(rest.transpose()));
      const h = hands[side];
      const world = docentTurnOf(model).multiply(inModel);
      h.quaternion.copy(docentTurnOf(h.parent).invert().multiply(world));
      h.updateMatrixWorld(true);
    }
  };
}
function createDocent(look, options = {}) {
  const wearing = typeof look === "string" ? generatedLook(look) : look;
  const group = new THREE5.Group();
  const head = new THREE5.Group();
  const torso = docentPlace();
  const hands = [docentPlace(), docentPlace()];
  hands.forEach((h) => h.visible = false);
  const holder = new THREE5.Group();
  holder.userData.nswpNoHit = true;
  const headSocket = new THREE5.Group();
  headSocket.name = "head-socket";
  group.add(head, torso, ...hands, holder);
  let body = null;
  let walker = null;
  let heading = 0;
  let turning = false;
  let wait = 0;
  let posed = false;
  const walkedAt = new THREE5.Vector3();
  let disposed = false;
  const materials = [];
  let sized = null;
  let floorSaid = null;
  let seatSaid = null;
  const seatUnder = new THREE5.Mesh(new THREE5.CylinderGeometry(DOCENT_SEAT.radius, DOCENT_SEAT.radius * 1.15, 1, 24), new THREE5.MeshStandardMaterial({ color: new THREE5.Color(wearing.light), emissive: new THREE5.Color(wearing.light), emissiveIntensity: 0.25, roughness: 0.6 }));
  seatUnder.name = "seat-under";
  seatUnder.userData.nswpNoHit = true;
  seatUnder.visible = false;
  group.add(seatUnder);
  let handsSaid = null;
  let triggerIn = null;
  const closing = { left: { ...DOCENT_HAND_REST }, right: { ...DOCENT_HAND_REST } };
  let inPalm = null;
  const socketBy = (turnedBy) => {
    if (!inPalm) return;
    heldSocket.quaternion.copy(turnedBy);
    heldSocket.position.copy(inPalm.at).applyQuaternion(turnedBy).negate().divideScalar(scale);
    heldSocket.scale.setScalar(1 / scale);
  };
  const heldSocket = new THREE5.Group();
  heldSocket.name = "held-socket";
  heldSocket.userData.nswpNoHit = true;
  let fitted = null;
  let scale = 1;
  let easingTo = null;
  const refit = () => {
    fitted = sized && body ? docentFit(body.file, sized) : null;
    scale = fitted?.body ?? 1;
    body?.fit(fitted);
  };
  const worldLegs = { thigh: 0, shin: 0, hipWidth: 0, lift: 0 };
  const worldArms = { upper: 0, fore: 0, shoulderWidth: 0, shoulderHeight: 0 };
  const toWorld = (b) => {
    worldLegs.thigh = b.legs.thigh * scale;
    worldLegs.shin = b.legs.shin * scale;
    worldLegs.hipWidth = b.legs.hipWidth * scale;
    worldLegs.lift = b.legs.lift * scale;
    worldArms.upper = b.arms.upper * scale;
    worldArms.fore = b.arms.fore * scale;
    worldArms.shoulderWidth = b.arms.shoulderWidth * scale;
    worldArms.shoulderHeight = b.arms.shoulderHeight * scale;
  };
  let hat = null;
  let hatMoves = null;
  let hatStill = () => false;
  let drawnAt = 0;
  const showWorn = (level) => {
    if (body?.accessory) body.accessory.visible = level < 2 && !hat;
    if (hat) hat.visible = level < 2;
  };
  let faceWanted = null;
  let faceNamed = null;
  let bannerWanted = null;
  const designated = emojiOnly(options.designation?.emoji ?? "")?.[0] ?? "";
  const shown = { face: null, chest: null };
  const swap = (which, next) => {
    shown[which]?.dispose();
    shown[which] = next;
  };
  const showFace = () => {
    const b = body;
    if (!b?.eye) return;
    if (faceNamed) {
      const named = faceNamed;
      swap("face", null);
      void faceAtlas(docentFolder(options.at)).then((atlas) => {
        if (!atlas || body !== b || faceNamed !== named || disposed) return;
        b.eye.tile(atlas.texture, atlas.columns, atlas.first[named] ?? atlas.first.idle ?? 0);
      });
      return;
    }
    if (faceWanted) {
      const t = dotsTexture(faceWanted);
      swap("face", t);
      return b.eye.picture(t);
    }
    swap("face", null);
    void faceAtlas(docentFolder(options.at)).then((atlas) => {
      if (!atlas || body !== b || faceWanted || faceNamed || disposed) return;
      b.eye.tile(atlas.texture, atlas.columns, atlas.first[personFace(wearing.mark)] ?? atlas.first.idle ?? 0);
    });
  };
  const showChest = () => {
    const b = body;
    if (!b?.chest || typeof document === "undefined") return;
    const t = dotsTexture(chestPicture(wearing.mark, wearing.light, bannerWanted, designated));
    swap("chest", t);
    b.chest.picture(t);
  };
  const dress = (file) => {
    if (!file || disposed) return false;
    body = makeDocentBody(file, wearing);
    (body.model.getObjectByName("headTop") ?? body.head).add(headSocket);
    body.palmNodes[-1].add(heldSocket);
    showWorn(drawnAt);
    if (sized) refit();
    holder.add(body.model);
    materials.push(...body.materials);
    figure.metal = body.materials.find((m) => m.name === "body") ?? body.materials[0];
    showFace();
    showChest();
    return true;
  };
  const now = docentFileNow(options.at);
  const ready = now !== void 0 ? Promise.resolve(now !== null) : docentFile(options.at).then(dress);
  const local = (v, at, rise) => docVec(v).sub(at).setY(v.y - rise).applyAxisAngle(THREE5.Object3D.DEFAULT_UP, -heading).divideScalar(scale);
  let performWant = null;
  const performNow = { sway: 0, breath: 0, nod: 0, lean: 0 };
  let performBones = null;
  const performOn = (b, dt, seated) => {
    const want = performWant && !seated ? performWant : { sway: 0, breath: 0, nod: 0, lean: 0 };
    const k = 1 - Math.exp(-Math.max(0, dt) / 0.08);
    for (const key of ["sway", "breath", "nod", "lean"]) {
      performNow[key] += (want[key] - performNow[key]) * k;
      if (Math.abs(want[key] - performNow[key]) < 1e-4) performNow[key] = want[key];
    }
    if (!performBones || performBones.body !== b) {
      const bones = ["chest", "upperChest", "leftShoulder", "rightShoulder"].flatMap((name) => {
        const bone = b.model.getObjectByName(name);
        return bone ? [{ bone, rest: bone.quaternion.clone(), name }] : [];
      });
      performBones = { body: b, bones };
    }
    const turn = new THREE5.Quaternion();
    const upper = performBones.bones.some((x) => x.name === "upperChest");
    for (const { bone, rest, name } of performBones.bones) {
      const e = name === "chest" ? new THREE5.Euler(upper ? 0 : -0.08 * performNow.breath, 0, performNow.sway) : name === "upperChest" ? new THREE5.Euler(-0.08 * performNow.breath, 0, 0) : new THREE5.Euler(0, 0, (name === "leftShoulder" ? 1 : -1) * 0.1 * performNow.breath);
      bone.quaternion.copy(rest).multiply(turn.setFromEuler(e));
    }
    b.neck.rotation.x += performNow.nod;
    b.spine.rotation.x += performNow.lean;
  };
  const step = (dt, level = 0, moves = "full") => {
    const b = body;
    if (!b) return;
    const { file, model } = b;
    b.lods.forEach((l, i) => l && (l.visible = i === level));
    drawnAt = level;
    showWorn(level);
    if (hatMoves && level < 2 && !hatStill()) hatMoves.update(dt);
    if (easingTo && sized) {
      const by = DOCENT_EASE * dt;
      const toward = (from, to) => from + Math.max(-by, Math.min(by, to - from));
      sized = { eye: toward(sized.eye, easingTo.eye), reach: toward(sized.reach, easingTo.reach), sitting: easingTo.sitting };
      if (sized.eye === easingTo.eye && sized.reach === easingTo.reach) easingTo = null;
      refit();
    }
    b.measure();
    toWorld(b);
    headEuler.setFromQuaternion(head.quaternion, "YXZ");
    const want = headEuler.y + Math.PI;
    const turned = wrapTurn(want - heading);
    const moving = (walker?.speed ?? 0) > 0.3;
    if (!walker) heading = want;
    else if (moving) heading += turned * (1 - Math.exp(-dt * 6));
    else {
      if (Math.abs(turned) > DOCENT_TURN_AT) turning = true;
      if (turning) heading += turned * (1 - Math.exp(-dt * 5));
      if (Math.abs(turned) < 0.08) turning = false;
    }
    heading = wrapTurn(heading);
    const eyes = sized ? sized.eye : DOCENT_STANDING_EYES;
    const at = new THREE5.Vector3(head.position.x - Math.sin(heading) * file.eyeZ * scale, head.position.y - eyes, head.position.z - Math.cos(heading) * file.eyeZ * scale);
    if (!walker || Math.hypot(at.x - walkedAt.x, at.z - walkedAt.z) > DOCENT_JUMP) {
      walker = new Walker({ x: at.x, z: at.z }, heading, worldLegs);
      walkedAt.copy(at);
    }
    if (!posed) moves = "full";
    if (moves === "glide") {
      model.position.copy(at);
      model.rotation.set(0, heading, 0);
      return;
    }
    if (moves === "far") {
      wait += dt;
      if (wait < 1 / DOCENT_LIMITS.farHz) {
        model.position.set(at.x, model.position.y, at.z);
        model.rotation.set(0, heading, 0);
        return;
      }
      dt = wait;
    }
    wait = 0;
    posed = true;
    const pose = walker.follow({ x: at.x, z: at.z }, heading, dt);
    walkedAt.copy(at);
    const seated = sized?.sitting === true;
    const rise = seated ? 0 : pose.pelvis.y - walker.standing;
    model.position.set(at.x, at.y + rise, at.z);
    model.rotation.set(0, heading, 0);
    b.spine.rotation.x = seated ? 0 : pose.lean;
    model.updateWorldMatrix(true, true);
    const ground = new THREE5.Vector3(at.x, 0, at.z);
    const lift = new THREE5.Vector3(0, file.ankleY, 0);
    const jointAt = (o) => model.worldToLocal(docentPlaceOf(o));
    seatUnder.visible = seated && seatSaid === null;
    if (seated) {
      let hipsWorld = docentPlaceOf(b.limbs.legs[0].up).add(docentPlaceOf(b.limbs.legs[1].up)).multiplyScalar(0.5);
      if (seatSaid !== null) {
        model.position.y += seatSaid - (hipsWorld.y - DOCENT_SEAT.belowHips * scale);
        model.updateWorldMatrix(true, true);
        hipsWorld = docentPlaceOf(b.limbs.legs[0].up).add(docentPlaceOf(b.limbs.legs[1].up)).multiplyScalar(0.5);
      }
      const seatTop = hipsWorld.y - DOCENT_SEAT.belowHips * scale;
      const natural = seatTop - (b.legs.shin + file.ankleY) * scale;
      const floor = Math.min(seatTop - 0.05 * scale, floorSaid ?? natural);
      const floorLocal = (floor - at.y) / scale;
      b.limbs.legs.forEach((m) => {
        const hip = jointAt(m.up);
        const foot = new THREE5.Vector3(hip.x, Math.min(hip.y - 0.05, floorLocal + file.ankleY), hip.z + b.legs.thigh * DOCENT_SEAT.feetForward);
        const solved = twoBone(hip, foot, b.legs.thigh, b.legs.shin, { x: 0, y: 1, z: 1 });
        aimBone(m.up, m.upRest, model.localToWorld(docVec(solved.mid)));
        aimBone(m.low, m.lowRest, model.localToWorld(docVec(solved.end)));
        m.end.quaternion.copy(docentTurnOf(m.low, docQ).invert()).multiply(docentTurnOf(model));
      });
      const tall = Math.max(0.05, seatTop - floor);
      seatUnder.scale.set(scale, tall, scale);
      seatUnder.position.copy(group.worldToLocal(new THREE5.Vector3(hipsWorld.x, floor + tall / 2, hipsWorld.z)));
      seatUnder.rotation.set(0, heading, 0);
    } else pose.legs.forEach((l, i) => {
      const m = b.limbs.legs.find((x) => x.side === (i === 0 ? -1 : 1));
      const knee = local(l.knee, ground, rise).add(lift);
      const foot = local(l.foot, ground, rise).add(lift);
      limitLeg(m.side, jointAt(m.up), knee, foot, b.legs.thigh, b.legs.shin);
      aimBone(m.up, m.upRest, model.localToWorld(knee.clone()));
      aimBone(m.low, m.lowRest, model.localToWorld(foot.clone()));
      m.end.quaternion.copy(docentTurnOf(m.low, docQ).invert()).multiply(docentTurnOf(model));
    });
    const swung = walker.arms(worldArms);
    if (inPalm) socketBy(hands[1].visible && inPalm.how.carry === "aimed" ? inPalm.aimTurn : inPalm.turn);
    swung.forEach((a, i) => {
      const m = b.limbs.arms.find((x) => x.side === (i === 0 ? -1 : 1));
      const tracked = hands[m.side === 1 ? 0 : 1];
      const shoulder = jointAt(m.up);
      let elbow;
      let hand;
      let gripped = null;
      let hangsPalm = null;
      let hangsFingers = null;
      const grip = inPalm ? inPalm.how.grips[m.side === -1 ? 0 : 1] ?? null : null;
      const carrying = grip && inPalm && !tracked.visible && (m.side === -1 || !hands[1].visible && level < 2) ? { grip, inPalm } : null;
      if (carrying && !(m.side === -1 && hangsAtSide(carrying.inPalm.how))) {
        const palmTo = carriedGrip(m.side, carrying.grip, carrying.inPalm, shoulder, b, model, scale, heldSocket);
        const reach = b.palms[m.side];
        const to = palmTo.at.clone().addScaledVector(palmTo.fingers, -reach.along).addScaledVector(palmTo.palm, -reach.out);
        const solved = twoBone(shoulder, to, b.arms.upper, b.arms.fore, { x: m.side * 0.3, y: -1, z: -0.3 });
        elbow = docVec(solved.mid);
        hand = docVec(solved.end);
        gripped = { fingers: palmTo.fingers, palm: palmTo.palm };
      } else if (tracked.visible) {
        const toModel = docentTurnOf(model, new THREE5.Quaternion()).invert().multiply(docentTurnOf(group)).multiply(tracked.quaternion);
        const fingers = new THREE5.Vector3(0, -1, 0).applyQuaternion(toModel);
        const palm = new THREE5.Vector3(m.side, 0, 0).applyQuaternion(toModel);
        gripped = { fingers, palm };
        const reach = b.palms[m.side];
        const to = model.worldToLocal(group.localToWorld(tracked.position.clone())).addScaledVector(fingers, -reach.along).addScaledVector(palm, -reach.out);
        const elbowAt = to.clone().addScaledVector(fingers, -b.arms.fore).sub(shoulder);
        const solved = twoBone(shoulder, to, b.arms.upper, b.arms.fore, { x: elbowAt.x + m.side * 0.035, y: Math.min(elbowAt.y, 0) - 0.05, z: elbowAt.z - 0.02 });
        elbow = docVec(solved.mid);
        hand = docVec(solved.end);
      } else {
        elbow = local(a.elbow, ground, rise).add(lift);
        hand = local(a.hand, ground, rise).add(lift);
        elbow.x += m.side * 0.03;
        hand.x += m.side * 0.05;
        hand.z += b.arms.fore * (carrying ? DOCENT_HANG_FORWARD : 0.3);
        if (carrying) {
          const out = Math.max(0, (carrying.inPalm.box.max.x - carrying.inPalm.box.min.x) / 2 - 0.03) / scale;
          hand.x += m.side * out;
          elbow.x += m.side * out * 0.5;
          hangsPalm = heldWay(carrying.grip.palm);
          hangsFingers = heldWay(carrying.grip.fingers);
        }
      }
      limitArm(m.side, shoulder, elbow, hand, b.arms.upper, b.arms.fore, file.torso);
      aimBone(m.up, m.upRest, model.localToWorld(elbow.clone()));
      aimBone(m.low, m.lowRest, model.localToWorld(hand.clone()));
      if (gripped) b.turnHand(m.side, gripped.fingers, gripped.palm);
      else if (hangsPalm && hangsFingers) {
        const fingers = hangsFingers.dot(DOCENT_DOWN) > DOCENT_HANG_DOWN ? hand.clone().sub(elbow).normalize().lerp(hangsFingers, DOCENT_HANG_PLUMB) : hangsFingers;
        b.turnHand(m.side, fingers, hangsPalm);
      } else b.turnHand(m.side, hand.clone().sub(elbow), new THREE5.Vector3(-m.side, 0, -0.35));
    });
    if (inPalm && hands[1].visible && inPalm.how.carry !== "aimed") {
      const palm = b.palmNodes[-1];
      palm.updateWorldMatrix(true, false);
      const upright = docentTurnOf(model, new THREE5.Quaternion()).multiply(DOCENT_TURNED_ROUND);
      const place = docentPlaceOf(palm).sub(inPalm.at.clone().applyQuaternion(upright));
      heldSocket.quaternion.copy(docentTurnOf(palm, new THREE5.Quaternion()).invert().multiply(upright));
      heldSocket.position.copy(palm.worldToLocal(place));
      heldSocket.updateMatrixWorld(true);
    }
    const closeBy = 1 - Math.exp(-dt * 14);
    const leftOn = !!inPalm?.how.grips[1] && !hands[0].visible && !hands[1].visible && level < 2;
    for (const [side, name] of [[1, "left"], [-1, "right"]]) {
      const grip = inPalm ? name === "right" ? inPalm.how.grips[0] : leftOn ? inPalm.how.grips[1] : void 0 : void 0;
      const saidHand = handsSaid?.[name];
      let handPose = saidHand ? docentHandPose(saidHand, triggerIn === name || !!grip?.trigger) : { ...DOCENT_HAND_REST };
      if (grip) {
        const gripPose = { pose: grip.trigger ? "trigger" : grip.close, amount: grip.closed };
        const pressing = !!saidHand && (saidHand.trigger > 0 || saidHand.squeeze > 0);
        handPose = !pressing ? gripPose : handPose.pose === gripPose.pose ? { pose: gripPose.pose, amount: Math.max(gripPose.amount, handPose.amount) } : handPose;
      }
      closing[name] = handPose;
      if (level < 2) b.closeHand(side, handPose.pose, handPose.amount, closeBy);
    }
    const yaw = THREE5.MathUtils.clamp(wrapTurn(want - heading), -NECK.turn * Math.PI / 180, NECK.turn * Math.PI / 180);
    const pitch = THREE5.MathUtils.clamp(headEuler.x, -NECK.down * Math.PI / 180, NECK.up * Math.PI / 180);
    b.neck.rotation.set(-pitch * DOCENT_NECK_SHARE, yaw * DOCENT_NECK_SHARE, 0);
    b.head.rotation.set(-pitch * (1 - DOCENT_NECK_SHARE), yaw * (1 - DOCENT_NECK_SHARE), 0);
    if (performWant || performNow.sway || performNow.breath || performNow.nod || performNow.lean) performOn(b, dt, seated);
  };
  const figure = {
    group,
    head,
    torso,
    hands,
    metal: DOCENT_UNSEEN,
    look: wearing,
    options,
    ready,
    headSocket,
    get model() {
      return holder;
    },
    get materials() {
      return materials;
    },
    get steps() {
      return walker?.steps ?? 0;
    },
    step,
    setSeat(top) {
      seatSaid = top !== null && Number.isFinite(top) ? top : null;
    },
    setFloor(y) {
      floorSaid = y;
    },
    get seatUnder() {
      return seatUnder;
    },
    setHands(next, o = {}) {
      handsSaid = next;
      triggerIn = o.trigger ?? null;
    },
    get closing() {
      return { left: { ...closing.left }, right: { ...closing.right } };
    },
    hold(thing, how) {
      if (inPalm && inPalm.thing !== thing && inPalm.thing.parent === heldSocket) heldSocket.remove(inPalm.thing);
      inPalm = null;
      if (!thing || !how?.grips.length) return;
      thing.removeFromParent();
      thing.position.set(0, 0, 0);
      thing.quaternion.identity();
      thing.scale.setScalar(1);
      thing.updateMatrixWorld(true);
      const box = new THREE5.Box3().setFromObject(thing);
      const turn = heldTurn(how.grips[0]);
      const front = new THREE5.Vector3(0, 0, -1).applyQuaternion(turn);
      const aimTurn = new THREE5.Quaternion().setFromUnitVectors(front, DOCENT_RAY_IN_PALM).multiply(turn);
      heldSocket.add(thing);
      inPalm = { thing, how, box, at: new THREE5.Vector3(...how.grips[0].at), turn, aimTurn };
      socketBy(turn);
    },
    get held() {
      return inPalm ? { thing: inPalm.thing, how: inPalm.how } : null;
    },
    setSize(next, o = {}) {
      if (o.ease && next) {
        sized ??= { eye: DOCENT_STANDING_EYES, reach: body ? body.file.arms.upper + body.file.arms.fore : 0.5, sitting: false };
        easingTo = { ...next };
        refit();
        return;
      }
      easingTo = null;
      sized = next ? { ...next } : null;
      refit();
    },
    get size() {
      return sized;
    },
    get fit() {
      return fitted;
    },
    wear(next, o = {}) {
      if (hat === next) return;
      hatMoves?.stopAllAction();
      hatMoves = null;
      hat?.removeFromParent();
      hat = next;
      if (next) {
        headSocket.add(next);
        hatStill = o.still ?? (() => false);
        const idle = o.clips?.find((c) => c.name === (o.idle ?? "idle"));
        if (idle) {
          hatMoves = new THREE5.AnimationMixer(next);
          hatMoves.clipAction(idle).play();
        }
      }
      showWorn(drawnAt);
    },
    get worn() {
      return hat;
    },
    get showing() {
      return {
        face: faceNamed ? "named" : faceWanted ? "picture" : "set",
        chest: designated ? "designation" : bannerWanted ? "banner" : "mark",
        head: hat?.visible ? "hat" : body?.accessory?.visible ? "accessory" : "none"
      };
    },
    setFace(picture) {
      faceWanted = picture;
      showFace();
    },
    showFace(name) {
      if (name === faceNamed) return;
      faceNamed = name;
      showFace();
    },
    perform(p) {
      performWant = p ? { sway: clampTo(p.sway, DOCENT_PERFORM_MOST.sway), breath: Math.max(0, Math.min(1, p.breath)), nod: clampTo(p.nod, DOCENT_PERFORM_MOST.nod), lean: clampTo(p.lean, DOCENT_PERFORM_MOST.lean) } : null;
    },
    setChest(banner) {
      bannerWanted = banner;
      showChest();
    },
    tick() {
    },
    dispose() {
      disposed = true;
      hatMoves?.stopAllAction();
      hat?.removeFromParent();
      swap("face", null);
      swap("chest", null);
      for (const m of materials) m.dispose();
      materials.length = 0;
      holder.clear();
      body = null;
      torso.geometry.dispose();
      for (const h of hands) h.geometry.dispose();
    }
  };
  if (now) dress(now);
  return figure;
}
function docentStance(figure) {
  const model = figure.model.getObjectByName("docent");
  if (!model) return null;
  model.updateWorldMatrix(true, true);
  const at = (name) => docentPlaceOf(model.getObjectByName(name));
  const deg = (r) => Math.round(r * 1800 / Math.PI) / 10;
  const knee = (side) => {
    const [hip, knee2, foot] = [at(`${side}UpperLeg`), at(`${side}LowerLeg`), at(`${side}Foot`)];
    return deg(knee2.clone().sub(hip).angleTo(foot.clone().sub(knee2)));
  };
  const arm = (side) => {
    const d = at(`${side}LowerArm`).sub(at(`${side}UpperArm`)).normalize();
    return deg(Math.asin(THREE5.MathUtils.clamp(d.y, -1, 1)));
  };
  const feet = at("rightFoot").add(at("leftFoot")).multiplyScalar(0.5);
  const hips = at("hips");
  const floor = figure.group.localToWorld(figure.head.position.clone()).y - (figure.size?.eye ?? DOCENT_STANDING_EYES);
  const eye = model.getObjectByName("eye") ?? model.getObjectByName("head");
  return {
    knees: [knee("right"), knee("left")],
    arms: [arm("right"), arm("left")],
    hipsOff: Math.round(Math.hypot(hips.x - feet.x, hips.z - feet.z) * 1e3) / 1e3,
    feetUp: Math.round((Math.min(at("rightFoot").y, at("leftFoot").y) - (Number(model.userData.ankleY) || 0) * model.scale.y - floor) * 1e3) / 1e3,
    // How high its eye is above that floor: its own height, as drawn.
    eye: Math.round((docentPlaceOf(eye).y - floor) * 1e3) / 1e3,
    // How far each of its palms is from the grip it reaches for, [left, right] (its wrist, where the file has no
    // palm): null where no hand is tracked.
    handsOff: ["left", "right"].map((side, i) => {
      const h = figure.hands[i];
      const palm = model.getObjectByName(`${side}Palm`) ? `${side}Palm` : `${side}Hand`;
      return h.visible ? Math.round(figure.group.localToWorld(h.position.clone()).distanceTo(at(palm)) * 1e3) / 1e3 : null;
    }),
    // Each hand's angle off its forearm, [left, right], in degrees: how far its fingers run from the line of the
    // forearm. Measured in the world, so a hand turned by the body's own turn twice over would show here.
    handAngle: ["left", "right"].map((side, i) => {
      const hand = model.getObjectByName(`${side}Hand`);
      const fingers = new THREE5.Vector3(i === 0 ? 1 : -1, 0, 0).applyQuaternion(docentTurnOf(hand, new THREE5.Quaternion()));
      return deg(fingers.angleTo(at(`${side}Hand`).sub(at(`${side}LowerArm`))));
    }),
    // How far its body is turned from where its head faces, in degrees: the neck takes a turn up to 45° before the
    // body follows.
    bodyOffHead: (() => {
      const body = new THREE5.Vector3(0, 0, 1).applyQuaternion(docentTurnOf(model, new THREE5.Quaternion())).setY(0);
      const look = new THREE5.Vector3(0, 0, -1).applyQuaternion(figure.head.getWorldQuaternion(new THREE5.Quaternion())).setY(0);
      return body.lengthSq() && look.lengthSq() ? deg(body.angleTo(look)) : 0;
    })(),
    // The seat under it, while seated: whether it shows, and the world heights of its top and its foot, of its hips
    // (between the two hip joints) and of its lower sole.
    seat: (() => {
      const box = new THREE5.Box3().setFromObject(figure.seatUnder);
      const r = (n) => Math.round(n * 1e3) / 1e3;
      const hipJoints = at("leftUpperLeg").add(at("rightUpperLeg")).multiplyScalar(0.5);
      return { shown: figure.seatUnder.visible, top: r(box.max.y), bottom: r(box.min.y), hips: r(hipJoints.y), feet: r(Math.min(at("rightFoot").y, at("leftFoot").y) - (Number(model.userData.ankleY) || 0) * model.scale.y) };
    })(),
    held: (() => {
      const h = figure.held;
      if (!h) return null;
      const r = (n) => Math.round(n * 1e3) / 1e3;
      h.thing.updateWorldMatrix(true, true);
      const turn = h.thing.getWorldQuaternion(new THREE5.Quaternion());
      const up = new THREE5.Vector3(0, 1, 0).applyQuaternion(turn);
      const front = new THREE5.Vector3(0, 0, -1).applyQuaternion(turn).setY(0);
      const body = new THREE5.Vector3(0, 0, 1).applyQuaternion(docentTurnOf(model, new THREE5.Quaternion())).setY(0);
      const gripAt = (i) => h.thing.localToWorld(new THREE5.Vector3(...h.how.grips[i].at));
      const second = h.how.grips[1] ? gripAt(1).distanceTo(at("leftPalm")) : null;
      const ahead = new THREE5.Vector3(0, 0, -1).applyQuaternion(turn);
      return {
        front: [r(ahead.x), r(ahead.y), r(ahead.z)],
        tilt: deg(up.angleTo(new THREE5.Vector3(0, 1, 0))),
        facing: front.lengthSq() && body.lengthSq() ? deg(front.angleTo(body)) : 0,
        lowest: r(new THREE5.Box3().setFromObject(h.thing).min.y - floor),
        palmOff: r(gripAt(0).distanceTo(at("rightPalm"))),
        support: second === null ? null : r(second)
      };
    })(),
    // For each tracked hand: how far it is from its shoulder, and how long the arm is as drawn, in metres.
    reaching: ["left", "right"].flatMap((side, i) => {
      const h = figure.hands[i];
      if (!h.visible) return [];
      const shoulder = at(`${side}UpperArm`);
      const r = (n) => Math.round(n * 1e3) / 1e3;
      return [{ to: r(figure.group.localToWorld(h.position.clone()).distanceTo(shoulder)), arm: r(shoulder.distanceTo(at(`${side}LowerArm`)) + at(`${side}LowerArm`).distanceTo(at(`${side}Hand`))) }];
    })
  };
}
function isDocent(figure) {
  return typeof figure.step === "function";
}

export {
  inPalette,
  torsoAt,
  mirroredGrip,
  heldInPalm,
  palmOnGrip,
  howHeld,
  HELD_CLOSED,
  HELD_ONE_HAND,
  PERSON_FACES,
  EYE_DOTS,
  CHEST_DOTS,
  emojiDots,
  DOCENT_LIMITS,
  DOCENT_STANDING_EYES,
  docentFile,
  docentFileNow,
  docentPlan,
  createDocent,
  docentStance,
  isDocent
};
