// packages/sdk/src/docent-walk.ts
import * as THREE from "three";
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
var limbA = new THREE.Vector3();
var limbB = new THREE.Vector3();
var limbC = new THREE.Vector3();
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
  let bend = Math.acos(THREE.MathUtils.clamp(up.dot(down), -1, 1));
  const across = new THREE.Vector3().subVectors(end, root);
  const fromRoot = new THREE.Vector3().subVectors(mid, root);
  const off = fromRoot.clone().sub(across.clone().multiplyScalar(fromRoot.dot(across) / Math.max(1e-9, across.lengthSq())));
  const wrongWay = off.lengthSq() > 1e-6 && off.dot(bendsToward) < 0;
  if (!wrongWay && bend <= MOST_BEND) return;
  if (bend > MOST_BEND) bend = MOST_BEND;
  const axis = new THREE.Vector3().crossVectors(up, bendsToward);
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
  const bendsToward = new THREE.Vector3(side * 0.6, -0.4, -0.7).normalize();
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
  const d = new THREE.Vector3().subVectors(knee, hip);
  if (d.lengthSq() > 1e-12) {
    d.normalize();
    const forward = Math.atan2(d.z, -d.y);
    const out = Math.atan2(d.x * side, -d.y);
    const f = THREE.MathUtils.clamp(forward, -40 * LIMB_DEG, 125 * LIMB_DEG);
    const o = THREE.MathUtils.clamp(out, -20 * LIMB_DEG, 50 * LIMB_DEG);
    if (f !== forward || o !== out) knee.copy(hip).addScaledVector(new THREE.Vector3(Math.tan(o) * side, -1, Math.tan(f)).normalize(), thigh);
  }
  limbAtLength(hip, knee, thigh);
  limbHinge(hip, knee, foot, shin, new THREE.Vector3(0, 0, 1));
  limbAtLength(knee, foot, shin);
}

export {
  NECK,
  WALK_STANDING,
  twoBone,
  Walker,
  torsoAt,
  limitArm,
  limitLeg
};
