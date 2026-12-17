import {
  DOCENT_LIMITS,
  DOCENT_STANDING_EYES,
  MeshBuilder,
  addBench,
  addStool,
  createAlloy,
  createDocent,
  docentFileNow,
  docentPlan,
  torsoAt
} from "./shared-D2I4EASO.js";
import {
  LATENCY_MOST_S,
  heardLatency,
  saidLatency,
  setSoundNudge,
  soundNudge
} from "./shared-FS7S2K2X.js";
import "./shared-QLSLERQ3.js";

// packages/sdk/src/music-performance.ts
function lastAtOrBefore(items, start, t) {
  let lo = 0;
  let hi = items.length - 1;
  let found = -1;
  while (lo <= hi) {
    const mid = lo + hi >> 1;
    if (start(items[mid]) <= t) {
      found = mid;
      lo = mid + 1;
    } else hi = mid - 1;
  }
  return found;
}
function beatAt(tl, t) {
  const seg = tl.tempo[Math.max(0, lastAtOrBefore(tl.tempo, (x) => x[1], t))];
  const spb = seg[2];
  if (!tl.barStarts.length && tl.beatsPerBar) {
    const at = seg[0] + Math.max(0, t - seg[1]) / spb;
    const whole = Math.floor(at + 1e-9);
    return { bar: Math.floor(whole / tl.beatsPerBar) + 1, beat: whole % tl.beatsPerBar + 1, phase: at - Math.floor(at) };
  }
  const b = Math.max(0, lastAtOrBefore(tl.barStarts, (x) => x, t));
  const since = Math.max(0, t - (tl.barStarts[b] ?? 0));
  const beats = since / spb;
  const own = tl.barBeats?.[b];
  const beat = own !== void 0 ? Math.min(Math.ceil(own), Math.floor(beats) + 1) : Math.min(tl.beatsPerBar ?? 1, Math.floor(beats) + 1);
  return { bar: b + 1, beat, phase: beats - Math.floor(beats) };
}
var BREATH_S = 0.6;
function doingAt(f, t) {
  const i = lastAtOrBefore(f.notes, (n2) => n2[0], t);
  const n = i >= 0 ? f.notes[i] : null;
  const sounding = n && t < n[0] + n[1] ? n : null;
  const nextNote = f.notes[i + 1];
  const next = nextNote ? nextNote[0] - t : Infinity;
  const s = lastAtOrBefore(f.syllables, (x) => x.start, t);
  const syl = s >= 0 && t < f.syllables[s].end ? f.syllables[s] : null;
  const restLeft = sounding ? 0 : next;
  const breath = sounding || !Number.isFinite(restLeft) ? 0 : Math.max(0, Math.min(1, 1 - restLeft / BREATH_S));
  return { note: sounding, through: sounding ? (t - sounding[0]) / sounding[1] : 0, syllable: syl, breath, next };
}
function soundingAt(f, t, within = 8) {
  const out = [];
  for (let i = lastAtOrBefore(f.notes, (n) => n[0], t); i >= 0; i--) {
    const n = f.notes[i];
    if (n[0] < t - within) break;
    if (t < n[0] + n[1]) out.push(n);
  }
  return out;
}

// packages/sdk/src/music-sing.ts
function vowelShape(ipa) {
  for (const ch of ipa) {
    if ("a\u0251\xE6\u0250\u0252".includes(ch)) return "open";
    if ("o\u0254u\u028A\u0275\xF8\u0153y".includes(ch)) return "rounded";
    if ("i\u026Ae\u025B".includes(ch)) return "spread";
    if ("\u0259\u028C\u025C\u0258\u0268".includes(ch)) return "neutral";
  }
  return "neutral";
}
var VOWEL_FACES = {
  open: "shouting",
  rounded: "surprised",
  spread: "happy",
  neutral: "smile",
  rest: "music"
};
var SWAY_MOST = 0.06;
var NOD_MOST = 0.05;
function singerPose(d, beat, loud = 1, side = 1) {
  const singing = d.note !== null;
  const face = singing && d.syllable ? VOWEL_FACES[vowelShape(d.syllable.vowel)] : VOWEL_FACES.rest;
  const moving = singing ? 1 : Math.max(0, Math.min(1, 1 - (d.next - 0.5) / 2));
  const swing = Math.sin(Math.PI * (beat.beat - 1 + beat.phase));
  const strong = beat.beat === 1 ? 1 : 0.6;
  const sway = side * SWAY_MOST * moving * (0.5 + 0.5 * loud) * swing;
  const nod = NOD_MOST * moving * strong * Math.max(0, Math.cos(Math.PI * beat.phase)) ** 3;
  return { face, breath: d.breath, sway, nod };
}
var shapes = /* @__PURE__ */ new WeakMap();
function shapeOf(f) {
  let s = shapes.get(f);
  if (s) return s;
  const pitches = f.notes.map((n) => n[2]);
  const lo = Math.min(...pitches);
  const hi = Math.max(...pitches);
  const ends = new Set(f.syllables.filter((x) => x.phraseEnd).map((x) => x.end));
  const phraseTop = [];
  let start = 0;
  for (let i = 0; i < f.notes.length; i++) {
    const end = f.notes[i][0] + f.notes[i][1];
    if (ends.has(Math.round(end * 1e4) / 1e4) || i === f.notes.length - 1) {
      const top = Math.max(...pitches.slice(start, i + 1));
      for (let k = start; k <= i; k++) phraseTop[k] = top;
      start = i + 1;
    }
  }
  s = { lo, hi, phraseTop };
  shapes.set(f, s);
  return s;
}
function loudAt(dynamics, t) {
  if (!dynamics?.length) return 0.8;
  const i = lastAtOrBefore(dynamics, (x) => x[0], t);
  if (i < 0) return dynamics[0][1];
  if (i >= dynamics.length - 1) return dynamics[dynamics.length - 1][1];
  const [t0, v0] = dynamics[i];
  const [t1, v1] = dynamics[i + 1];
  return t1 > t0 ? v0 + (v1 - v0) * (t - t0) / (t1 - t0) : v1;
}
var clamp01 = (x) => Math.max(0, Math.min(1, x));
function expressionAt(f, d, t, dynamics) {
  const loud = loudAt(dynamics, t);
  if (!d.note) return { height: 0, loud, stress: 0, climax: 0, long: 0, intensity: 0, swell: 0 };
  const shape = shapeOf(f);
  const i = lastAtOrBefore(f.notes, (n) => n[0], d.note[0] + 1e-6);
  const height = shape.hi > shape.lo ? (d.note[2] - shape.lo) / (shape.hi - shape.lo) : 0.5;
  const stress = d.syllable?.stress === 1 ? 1 : 0;
  const climax = i >= 0 && d.note[2] >= shape.phraseTop[i] ? 1 : 0;
  const long = clamp01((d.note[1] - 0.5) / 1.5);
  const intensity = clamp01((0.4 * height + 0.2 * stress + 0.25 * climax + 0.15 * long) * (0.55 + 0.6 * loud));
  const swell = long > 0 ? Math.sin(Math.PI * clamp01(d.through)) : 1;
  return { height, loud, stress, climax, long, intensity, swell };
}
function temperament(seed = 1) {
  let s = seed * 2654435761 >>> 0 || 1;
  const r = () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 4294967296;
  };
  return { scale: 0.6 + 0.8 * r(), phase: r() * 0.25 };
}
var LIFT_MOST = 0.14;
var LEAN_MOST = 0.06;
function gesture(e, temper) {
  const k = temper.scale;
  const lift = LIFT_MOST * (e.height - 0.35) * k * (e.intensity > 0 ? 1 : 0);
  const lean = LEAN_MOST * e.intensity * e.swell * k;
  const raise = clamp01(e.intensity * e.swell * k * 0.9);
  const open2 = clamp01(clamp01((e.intensity - 0.55) / 0.45) * e.swell * k);
  return { lift, lean, raise, open: open2 };
}

// packages/sdk/src/music-idle.ts
function hash01(...n) {
  let h = 2166136261 >>> 0;
  for (const x of n) {
    h ^= Math.floor(x) >>> 0;
    h = Math.imul(h, 16777619) >>> 0;
    h ^= h >>> 13;
    h = Math.imul(h, 2246822519) >>> 0;
    h ^= h >>> 16;
  }
  return (h >>> 0) / 4294967296;
}
function idleTemper(seed) {
  const r = (k) => hash01(seed, 9173, k);
  const h = r(3);
  return {
    glance: 2.5 + 4.5 * r(1),
    restless: 0.3 + 0.7 * r(2),
    hands: h < 0.5 ? "front" : h < 0.8 ? "behind" : "sides",
    sociable: 0.15 + 0.4 * r(4),
    handsEvery: 8 + 14 * r(6),
    phase: r(5),
    seed
  };
}
var HANDS = ["front", "sides", "behind"];
function idleHandsAt(temper, t) {
  const slot = Math.floor((t + temper.phase * 53) / temper.handsEvery);
  const r = hash01(temper.seed, slot, 11);
  if (r < 0.5) return temper.hands;
  const others = HANDS.filter((h) => h !== temper.hands);
  return others[r < 0.78 ? 0 : 1];
}
var CHAT_TURN = 9;
var CHAT_LENGTH = 4;
var CHAT_MOST = 0.45;
function chatting(pairSeed, sociable, t, attentive = false) {
  if (attentive) return false;
  const off = hash01(pairSeed, 77) * CHAT_TURN;
  const turn = Math.floor((t + off) / CHAT_TURN);
  const into = t + off - turn * CHAT_TURN;
  return into < CHAT_LENGTH && hash01(pairSeed, turn) < CHAT_MOST * Math.min(1, sociable * 2);
}
function idlePose(temper, t, around, talking = null, attentive = false) {
  const tt = t + temper.phase * 31;
  const breath = 0.5 + 0.5 * Math.sin(2 * Math.PI * tt / (4 + 1.5 * temper.phase));
  const sway = 0.035 * temper.restless * Math.sin(2 * Math.PI * tt / (7 + 4 * temper.phase)) + 0.01 * temper.restless * Math.sin(2 * Math.PI * tt / 2.3);
  if (talking && around[talking] !== null) {
    const yaw = around[talking];
    const nod = 0.05 * Math.max(0, Math.sin(2 * Math.PI * tt * 0.7)) ** 4;
    return { gaze: { yaw, pitch: -2 }, sway: sway * 0.5, breath, nod, talking, hands: idleHandsAt(temper, t) };
  }
  const slot = Math.floor(tt / temper.glance);
  const r = hash01(temper.seed, slot, 1);
  const side = hash01(temper.seed, slot, 2) < 0.5 ? 1 : -1;
  const how = hash01(temper.seed, slot, 3);
  const neighbour = side > 0 ? around.left : around.right;
  let gaze;
  if (attentive) {
    gaze = r < 0.7 ? { yaw: side * 12 * how, pitch: 2 } : { yaw: side * 6 * how, pitch: -22 };
  } else if (r < temper.sociable && neighbour !== null) {
    gaze = { yaw: neighbour * (0.7 + 0.3 * how), pitch: -3 };
  } else if (r < temper.sociable + 0.3) {
    gaze = { yaw: side * (8 + 15 * how), pitch: 3 };
  } else if (r < temper.sociable + 0.5) {
    gaze = { yaw: side * (35 + 40 * how), pitch: 8 + 18 * how };
  } else if (r < temper.sociable + 0.65) {
    gaze = { yaw: side * 10 * how, pitch: -28 };
  } else {
    gaze = { yaw: side * (20 + 30 * how), pitch: -4 };
  }
  return { gaze, sway, breath, nod: 0, talking: null, hands: attentive ? "front" : idleHandsAt(temper, t) };
}

// packages/sdk/src/music-hands.ts
import * as THREE from "three";
var CLEAR = 0.06;
function widestBetween(torso, y0, y1) {
  let most = 0;
  for (let y = y0; y <= y1 + 1e-6; y += 0.02) most = Math.max(most, bodyAt(torso, y).halfX);
  return most;
}
function bodyAt(torso, y) {
  const sl = torso.slices;
  const yy = sl?.length ? Math.max(sl[0].y, Math.min(sl[sl.length - 1].y, y)) : Math.max(torso.minY, Math.min(torso.maxY, y));
  const f = torsoAt(new THREE.Vector3(0, yy, 1), torso);
  const b = torsoAt(new THREE.Vector3(0, yy, -1), torso);
  return { halfX: f?.a ?? torso.halfX, front: f?.b ?? torso.halfZ, back: b?.b ?? torso.halfZ };
}
var v = (x, y, z) => new THREE.Vector3(x, y, z);
function handsFor(way, eyes, torso, raise = 0, open2 = 0, breath = 0) {
  const lift = 6e-3 * breath;
  const mirror = (p) => ({ at: v(-p.at.x, p.at.y, p.at.z), fingers: v(-p.fingers.x, p.fingers.y, p.fingers.z), palm: v(-p.palm.x, p.palm.y, p.palm.z) });
  const pair = (right) => ({ right, left: mirror(right) });
  switch (way) {
    case "front":
    case "low": {
      const y = eyes * (way === "front" ? 0.6 + 0.17 * raise : 0.5 + 0.12 * raise) + lift;
      const at = bodyAt(torso, y);
      const x = 0.04 + 0.2 * open2;
      return pair({ at: v(-x, y, at.front + CLEAR + 0.12 * raise), fingers: v(0.5, -0.3, 0.6).normalize(), palm: v(1, 0, 0.2).normalize() });
    }
    case "open": {
      const y = eyes * (0.56 + 0.12 * raise) + lift;
      const at = bodyAt(torso, y);
      return pair({ at: v(-(at.halfX * 0.6 + 0.08 + 0.1 * open2), y, at.front + CLEAR + 0.14 + 0.06 * raise), fingers: v(0.2, -0.1, 1).normalize(), palm: v(0.5, 0.8, 0).normalize() });
    }
    case "behind": {
      const y = eyes * 0.5 + lift;
      const at = bodyAt(torso, y);
      return pair({ at: v(-0.06, y, -(at.back + CLEAR)), fingers: v(0.6, -0.6, 0).normalize(), palm: v(0, 0, -1) });
    }
    case "chest": {
      const y = eyes * 0.72 + lift;
      const at = bodyAt(torso, y);
      const right = { at: v(-0.05, y, at.front + CLEAR * 0.6), fingers: v(1, 0.2, 0).normalize(), palm: v(0, 0, -1) };
      const side = handsFor("sides", eyes, torso, raise, open2, breath).left;
      return { right, left: side };
    }
    case "sides":
    default: {
      const y = eyes * (0.43 + 0.08 * raise) + lift;
      const x = widestBetween(torso, y, y + eyes * 0.3) + CLEAR * 0.6;
      return pair({ at: v(-x, y, 0.02 + 0.12 * raise), fingers: v(0, -1, 0.15).normalize(), palm: v(1, 0, 0) });
    }
  }
}
var SINGING_WAYS = ["front", "low", "sides", "chest", "open"];
var phraseEnds = /* @__PURE__ */ new WeakMap();
function phraseAt(f, t) {
  let ends = phraseEnds.get(f);
  if (!ends) {
    ends = f.syllables.filter((s) => s.phraseEnd).map((s) => s.end);
    phraseEnds.set(f, ends);
  }
  let n = 0;
  while (n < ends.length && ends[n] <= t) n++;
  return n;
}
function favouriteSinging(seed) {
  return SINGING_WAYS[Math.floor(hash01(seed, 313) * SINGING_WAYS.length)];
}
function singHandsAt(seed, f, t) {
  const phrase = phraseAt(f, t);
  const fav = favouriteSinging(seed);
  const r = hash01(seed, phrase, 17);
  if (r < 0.6) return fav;
  const others = SINGING_WAYS.filter((w) => w !== fav);
  return others[Math.floor((r - 0.6) / 0.4 * others.length) % others.length];
}
function moveHand(hand, to, k, torso, side) {
  hand.at.lerp(to.at, k);
  hand.fingers.lerp(to.fingers, k).normalize();
  hand.palm.lerp(to.palm, k).normalize();
  keepOut(hand.at, torso, side);
}
function keepOut(p, torso, side, clear = CLEAR) {
  const at = torsoAt(p, torso);
  if (!at) return false;
  const a = at.a + clear;
  const b = at.b + clear;
  const d = (p.x / a) ** 2 + (p.z / b) ** 2;
  if (d >= 1) return false;
  if (Math.abs(p.x) < 1e-4 && Math.abs(p.z) < 1e-4) p.x = side * 1e-3;
  const k = 1 / Math.sqrt(d);
  p.x *= k * 1.001;
  p.z *= k * 1.001;
  return true;
}

// packages/sdk/src/music-acoustics.ts
var ACOUSTICS = {
  open: { reverbSeconds: 0, wet: 0, heardTo: 25 },
  room: { reverbSeconds: 0.8, wet: 0.15, heardTo: 15 },
  hall: { reverbSeconds: 2.2, wet: 0.3, heardTo: 40 },
  cathedral: { reverbSeconds: 5.5, wet: 0.45, heardTo: 80 }
};
var NEAR = 2;
var AT_HEARD_TO = 10 ** (-12 / 20);
function rolloffFor(heardTo) {
  const d = Math.max(NEAR + 1, heardTo);
  return NEAR * (1 / AT_HEARD_TO - 1) / (d - NEAR);
}
var levelAt = (a, d) => NEAR / (NEAR + rolloffFor(a.heardTo) * (Math.max(NEAR, d) - NEAR));
function placeInRoom(p, a) {
  p.distanceModel = "inverse";
  p.refDistance = NEAR;
  p.rolloffFactor = rolloffFor(a.heardTo);
  p.maxDistance = Math.max(1e3, a.heardTo * 4);
}
function kitAcoustics(a) {
  return a.reverbSeconds > 0 && a.wet > 0 ? { reverb: { decay: a.reverbSeconds, wet: a.wet } } : null;
}

// packages/sdk/src/music-loudness.ts
function kWeighting(rate) {
  let K = Math.tan(Math.PI * 1681.974450955533 / rate);
  let Q = 0.7071752369554196;
  const Vh = 10 ** (3.999843853973347 / 20);
  const Vb = Vh ** 0.4996667741545416;
  let a0 = 1 + K / Q + K * K;
  const shelf = {
    b: [(Vh + Vb * K / Q + K * K) / a0, 2 * (K * K - Vh) / a0, (Vh - Vb * K / Q + K * K) / a0],
    a: [2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0]
  };
  K = Math.tan(Math.PI * 38.13547087602444 / rate);
  Q = 0.5003270373238773;
  a0 = 1 + K / Q + K * K;
  const pass = { b: [1, -2, 1], a: [2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0] };
  return [shelf, pass];
}
var LoudnessMeter = class {
  /** How many of the part's samples are measured so far. */
  fed = 0;
  step;
  k;
  f = { x1: 0, x2: 0, y1: 0, y2: 0, z1: 0, z2: 0 };
  /** Each whole 100 ms step's sum of K-weighted squares, and the step being filled. */
  steps = [];
  sum = 0;
  inStep = 0;
  top = 0;
  rate;
  constructor(rate) {
    this.rate = rate;
    this.step = Math.max(1, Math.round(rate / 10));
    this.k = kWeighting(rate);
  }
  /** Measures `samples` from `fed` up to `upTo` (left out, its end). The same part each time: only longer. */
  feed(samples, upTo = samples.length) {
    const end = Math.min(upTo, samples.length);
    this.run(samples, this.fed, end);
    this.fed = Math.max(this.fed, end);
  }
  /** Measures the part's next samples, those after the ones fed so far (a window of it at a time, as it is decoded). */
  next(samples) {
    this.run(samples, 0, samples.length);
    this.fed += samples.length;
  }
  run(samples, from, end) {
    const [{ b: b1, a: a1 }, { b: b2, a: a2 }] = this.k;
    let { x1, x2, y1, y2, z1, z2 } = this.f;
    let { sum, inStep, top } = this;
    for (let i = from; i < end; i++) {
      const x = samples[i];
      if (Math.abs(x) > top) top = Math.abs(x);
      const y = b1[0] * x + b1[1] * x1 + b1[2] * x2 - a1[0] * y1 - a1[1] * y2;
      x2 = x1;
      x1 = x;
      const z = b2[0] * y + b2[1] * y1 + b2[2] * y2 - a2[0] * z1 - a2[1] * z2;
      y2 = y1;
      y1 = y;
      z2 = z1;
      z1 = z;
      sum += z * z;
      if (++inStep === this.step) {
        this.steps.push(sum);
        sum = 0;
        inStep = 0;
      }
    }
    Object.assign(this.f, { x1, x2, y1, y2, z1, z2 });
    Object.assign(this, { sum, inStep, top });
  }
  /** What is measured so far: 400 ms blocks overlapping by 75%, gated at -70 LUFS and then 10 LU under their mean. */
  get now() {
    const { steps, step } = this;
    const peak = this.top ? 20 * Math.log10(this.top) : Number.NEGATIVE_INFINITY;
    const lufsOf = (ms) => -0.691 + 10 * Math.log10(ms);
    const loud = [];
    for (let s = 0; s + 4 <= steps.length; s++) {
      const z = (steps[s] + steps[s + 1] + steps[s + 2] + steps[s + 3]) / (4 * step);
      if (lufsOf(z) > -70) loud.push(z);
    }
    if (!loud.length) return { lufs: Number.NEGATIVE_INFINITY, peak };
    const mean = (xs) => xs.reduce((n, x) => n + x, 0) / xs.length;
    const gate = lufsOf(mean(loud)) - 10;
    return { lufs: lufsOf(mean(loud.filter((z) => lufsOf(z) > gate))), peak };
  }
};
function partLoudness(samples, rate) {
  const m = new LoudnessMeter(rate);
  m.feed(samples);
  return m.now;
}
var SINGER_LEVEL = -6;
function singerLevel(n) {
  if (!(n > 0)) return 0;
  return Math.min(0, SINGER_LEVEL - 10 * Math.log10(n / 12));
}
var PLAYER_LOUDNESS = -17;
var PLAYER_LEVEL_MOST = 40;
function playerLevel(l) {
  if (!Number.isFinite(l.lufs)) return 0;
  return Math.min(PLAYER_LEVEL_MOST, PLAYER_LOUDNESS - l.lufs);
}

// packages/sdk/src/music-instruments.ts
import * as THREE2 from "three";
var BENCH_TOP = 0.485;
var seatTop = (d) => !d.seat ? null : d.seat.kind === "stool" ? d.seat.height : BENCH_TOP;
var INSTRUMENTS = {
  // Its organist sits on a bench, the manual at a seated player's height, as a church organ's console is.
  "church-organ": { id: "church-organ", kind: "keys", keys: [36, 96], keyboard: { width: 0.9, y: 0.78, z: 0.42 }, seat: { kind: "bench", length: 0.9 } },
  // The archive's strings and oboe (its soundfonts, MuseScore General): seated on chairs, the double bass on a stool.
  // Each held as its player holds it, its sizes a full-size instrument's, its strings as tuned (the bass's sounding).
  violin: { id: "violin", kind: "stand", seat: { kind: "chair" }, held: { on: "chin", length: 0.6, strings: [55, 62, 69, 76], bow: 0.75 } },
  viola: { id: "viola", kind: "stand", seat: { kind: "chair" }, held: { on: "chin", length: 0.68, strings: [48, 55, 62, 69], bow: 0.74 } },
  cello: { id: "cello", kind: "stand", seat: { kind: "chair" }, held: { on: "floor", length: 1.5, spike: 0.3, strings: [36, 43, 50, 57], bow: 0.72 } },
  contrabass: { id: "contrabass", kind: "stand", seat: { kind: "stool", height: 0.72 }, held: { on: "floor", length: 2, spike: 0.25, strings: [28, 33, 38, 43], bow: 0.7 } },
  oboe: { id: "oboe", kind: "stand", seat: { kind: "chair" }, held: { on: "mouth", length: 0.65, range: [58, 91] } }
};
var instrumentFor = (sound) => INSTRUMENTS[sound] ?? { id: sound, kind: "stand" };
function keyX(d, key) {
  const [lo, hi] = d.keys ?? [36, 96];
  const w = d.keyboard?.width ?? 0.9;
  return (0.5 - (Math.max(lo, Math.min(hi, key)) - lo) / (hi - lo)) * w;
}
function addOrchestraChair(b, soft) {
  b.box([0.6, 0.07, 0.46], [0, 0.45, 0], { color: soft });
  b.line([-0.26, 0.412, 0.2], [0.26, 0.412, 0.2], 0.018, [0, -1, 0], { glow: 0.9 });
  b.box([0.5, 0.3, 0.03], [0, 0.69, -0.2], { color: soft });
  for (const x of [-0.24, 0.24]) {
    b.box([0.05, 0.86, 0.05], [x, 0.45, -0.2], {});
    b.box([0.05, 0.42, 0.05], [x, 0.21, 0.18], {});
  }
}
function instrumentSeat(d, material) {
  if (!d.seat) return null;
  const b = new MeshBuilder().at();
  if (d.seat.kind === "stool") addStool(b, "#3a2f45", { height: d.seat.height });
  else if (d.seat.kind === "chair") addOrchestraChair(b, "#3a2f45");
  else addBench(b, "#3a2f45", { length: d.seat.length, back: false });
  const bench = b.build(material);
  bench.name = `seat-${d.id}`;
  return bench;
}
function instrumentModel(d, o = {}) {
  const g = new THREE2.Group();
  const wood = new THREE2.MeshStandardMaterial({ color: 4861727, roughness: 0.7 });
  if (d.kind === "keys") {
    const kb = d.keyboard ?? { width: 0.9, y: 0.95, z: 0.42 };
    const body = new THREE2.Mesh(new THREE2.BoxGeometry(kb.width + 0.3, kb.y - 0.05, 0.55), wood);
    body.position.set(0, (kb.y - 0.05) / 2, kb.z + 0.3);
    g.add(body);
    const keys = new THREE2.Mesh(new THREE2.BoxGeometry(kb.width, 0.04, 0.16), new THREE2.MeshStandardMaterial({ color: 15921126, roughness: 0.4 }));
    keys.position.set(0, kb.y, kb.z);
    g.add(keys);
    const metal = new THREE2.MeshStandardMaterial({ color: 13222576, metalness: 0.8, roughness: 0.3 });
    const pipes = new THREE2.Group();
    pipes.name = "pipes";
    pipes.position.set(0, 0, kb.z + 0.52);
    pipes.rotation.y = o.front ?? 0;
    for (let i = -5; i <= 5; i++) {
      const h = 1.2 + (5 - Math.abs(i)) * 0.18;
      const pipe = new THREE2.Mesh(new THREE2.CylinderGeometry(0.035, 0.035, h, 10), metal);
      pipe.position.set(i * 0.1, kb.y + 0.25 + h / 2, 0);
      pipes.add(pipe);
    }
    g.add(pipes);
  } else {
    const top = seatTop(d);
    const deskY = top === null ? 1.1 : top + 0.5;
    const black = new THREE2.MeshStandardMaterial({ color: 2236962 });
    const stand = new THREE2.Mesh(new THREE2.CylinderGeometry(0.015, 0.015, deskY - 0.05, 8), black);
    stand.position.set(0, (deskY - 0.05) / 2, 0.5);
    g.add(stand);
    const desk = new THREE2.Mesh(new THREE2.BoxGeometry(0.45, 0.32, 0.02), black);
    desk.position.set(0, deskY, 0.5);
    desk.rotation.x = -0.4;
    g.add(desk);
  }
  return oneStandIn(g);
}
var BOWED = { bridge: 0.27, nut: 0.8, tail: 0.08, lowerBout: 0.17, upperBout: 0.43, board: 0.45 };
var bodyLength = (h) => h.length - (h.spike ?? 0);
var DEPTH = { chin: 0.075, floor: 0.11, mouth: 0 };
var bowedTop = (h) => DEPTH[h.on] * bodyLength(h) / 2;
var stringsOver = (h) => 0.03 * bodyLength(h);
var stringX = (h, k) => {
  const n = h.strings?.length ?? 4;
  return (k - (n - 1) / 2) * 0.013 * bodyLength(h);
};
function heldModel(d) {
  const h = d.held;
  if (!h) return null;
  const g = new THREE2.Group();
  g.name = `held-${d.id}`;
  const dark = new THREE2.MeshStandardMaterial({ color: 1380622, roughness: 0.45 });
  if (h.on === "mouth") {
    const L = h.length;
    const reed = new THREE2.Mesh(new THREE2.CylinderGeometry(3e-3, 5e-3, 0.06, 8), new THREE2.MeshStandardMaterial({ color: 13150570, roughness: 0.6 }));
    reed.position.y = 0.03;
    g.add(reed);
    const bore = new THREE2.Mesh(new THREE2.CylinderGeometry(9e-3, 0.014, L - 0.12, 12), dark);
    bore.position.y = 0.06 + (L - 0.12) / 2;
    g.add(bore);
    const bell = new THREE2.Mesh(new THREE2.CylinderGeometry(0.014, 0.03, 0.06, 16), dark);
    bell.position.y = L - 0.03;
    g.add(bell);
    const silver = new THREE2.MeshStandardMaterial({ color: 14278114, metalness: 0.9, roughness: 0.25 });
    for (let i = 0; i < 7; i++) {
      const key = new THREE2.Mesh(new THREE2.BoxGeometry(0.012, 0.01, 6e-3), silver);
      key.position.set(0, 0.14 + i * 0.055, 0.012);
      g.add(key);
    }
    return oneStandIn(g);
  }
  const e = h.spike ?? 0;
  const B = bodyLength(h);
  const top = bowedTop(h);
  const depth = 2 * top;
  const wood = new THREE2.MeshStandardMaterial({ color: 9063198, roughness: 0.45, metalness: 0.05 });
  if (e > 0) {
    const spike = new THREE2.Mesh(new THREE2.CylinderGeometry(6e-3, 4e-3, e, 8), new THREE2.MeshStandardMaterial({ color: 10133670, metalness: 0.8, roughness: 0.3 }));
    spike.position.y = e / 2;
    g.add(spike);
  }
  const bout = (r, at) => {
    const m = new THREE2.Mesh(new THREE2.CylinderGeometry(r, r, depth, 24), wood);
    m.rotation.x = Math.PI / 2;
    m.position.y = e + at * B;
    g.add(m);
  };
  bout(0.2 * B * 0.62, BOWED.lowerBout + 0.02);
  bout(0.16 * B * 0.62, BOWED.upperBout - 0.03);
  const waist = new THREE2.Mesh(new THREE2.BoxGeometry(0.15 * B, 0.18 * B, depth), wood);
  waist.position.y = e + 0.3 * B;
  g.add(waist);
  const neck = new THREE2.Mesh(new THREE2.BoxGeometry(0.04 * B, (1 - BOWED.upperBout) * B, 0.04 * B), wood);
  neck.position.set(0, e + (BOWED.upperBout + 1) / 2 * B, top - 0.02 * B);
  g.add(neck);
  const scroll = new THREE2.Mesh(new THREE2.SphereGeometry(0.035 * B, 12, 8), wood);
  scroll.position.set(0, e + 0.97 * B, top - 0.01 * B);
  g.add(scroll);
  const board = new THREE2.Mesh(new THREE2.BoxGeometry(0.05 * B, (BOWED.nut - BOWED.board) * B, 0.012 * B), dark);
  board.position.set(0, e + (BOWED.board + BOWED.nut) / 2 * B, top + 0.012 * B);
  g.add(board);
  const bridge = new THREE2.Mesh(new THREE2.BoxGeometry(0.07 * B, 6e-3 * B, stringsOver(h)), new THREE2.MeshStandardMaterial({ color: 14861455, roughness: 0.6 }));
  bridge.position.set(0, e + BOWED.bridge * B, top + stringsOver(h) / 2);
  g.add(bridge);
  const tail = new THREE2.Mesh(new THREE2.BoxGeometry(0.05 * B, 0.15 * B, 0.01 * B), dark);
  tail.position.set(0, e + (BOWED.tail + 0.075) * B, top + 0.01 * B);
  g.add(tail);
  const gut = new THREE2.MeshStandardMaterial({ color: 15656656, metalness: 0.4, roughness: 0.35 });
  const run = (BOWED.nut - BOWED.tail) * B;
  (h.strings ?? [0, 0, 0, 0]).forEach((_, k) => {
    const st = new THREE2.Mesh(new THREE2.CylinderGeometry(12e-4, 12e-4, run, 4), gut);
    st.position.set(stringX(h, k), e + (BOWED.tail + BOWED.nut) / 2 * B, top + stringsOver(h) * 0.9);
    g.add(st);
  });
  return oneStandIn(g);
}
function bowModel(d) {
  const len = d.held?.bow;
  if (!len) return null;
  const g = new THREE2.Group();
  g.name = `bow-${d.id}`;
  const stick = new THREE2.Mesh(new THREE2.CylinderGeometry(4e-3, 3e-3, len, 6), new THREE2.MeshStandardMaterial({ color: 5975060, roughness: 0.5 }));
  stick.position.y = len / 2;
  g.add(stick);
  const hair = new THREE2.Mesh(new THREE2.BoxGeometry(8e-3, len - 0.04, 1e-3), new THREE2.MeshStandardMaterial({ color: 15986660, roughness: 0.8 }));
  hair.position.set(0, len / 2, -0.014);
  g.add(hair);
  const frog = new THREE2.Mesh(new THREE2.BoxGeometry(0.012, 0.04, 0.018), new THREE2.MeshStandardMaterial({ color: 1118481, roughness: 0.4 }));
  frog.position.set(0, 0.01, -8e-3);
  g.add(frog);
  return oneStandIn(g);
}
var STAND_IN_SLOTS = 64;
var palette = null;
function standInPalette() {
  if (palette) return palette;
  const texture = (space) => {
    const t = new THREE2.DataTexture(new Uint8Array(STAND_IN_SLOTS * 4), STAND_IN_SLOTS, 1, THREE2.RGBAFormat);
    t.magFilter = t.minFilter = THREE2.NearestFilter;
    t.generateMipmaps = false;
    t.colorSpace = space;
    t.needsUpdate = true;
    return t;
  };
  const color = texture(THREE2.SRGBColorSpace);
  const surface = texture(THREE2.NoColorSpace);
  const material = new THREE2.MeshStandardMaterial({ map: color, roughnessMap: surface, metalnessMap: surface, roughness: 1, metalness: 1 });
  material.name = "stand-ins";
  palette = { material, color, surface, slots: /* @__PURE__ */ new Map() };
  return palette;
}
var isStandInMaterial = (m) => m === palette?.material;
function paletteU(m) {
  const p = standInPalette();
  const hex2 = m.color.getHex(THREE2.SRGBColorSpace);
  const key = `${hex2}:${Math.round(m.roughness * 255)}:${Math.round(m.metalness * 255)}`;
  let slot = p.slots.get(key);
  if (slot === void 0) {
    slot = p.slots.size;
    if (slot >= STAND_IN_SLOTS) throw new Error("the stand-ins' palette is full");
    p.slots.set(key, slot);
    p.color.image.data.set([hex2 >> 16 & 255, hex2 >> 8 & 255, hex2 & 255, 255], slot * 4);
    p.surface.image.data.set([0, Math.round(m.roughness * 255), Math.round(m.metalness * 255), 255], slot * 4);
    p.color.needsUpdate = p.surface.needsUpdate = true;
  }
  return (slot + 0.5) / STAND_IN_SLOTS;
}
function oneStandIn(g) {
  g.traverse((o) => {
    const m = o;
    if (!m.isMesh || !(m.material instanceof THREE2.MeshStandardMaterial)) return;
    const u = paletteU(m.material);
    const n = m.geometry.attributes.position.count;
    const uv = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) uv.set([u, 0.5], i * 2);
    m.geometry.setAttribute("uv", new THREE2.BufferAttribute(uv, 2));
    m.material.dispose();
    m.material = standInPalette().material;
  });
  return onePerMaterial(g);
}
function onePerMaterial(g) {
  g.updateMatrixWorld(true);
  const toG = new THREE2.Matrix4().copy(g.matrixWorld).invert();
  const byMaterial = /* @__PURE__ */ new Map();
  g.traverse((o) => {
    const m = o;
    if (!m.isMesh || Array.isArray(m.material) || !m.geometry.attributes.position) return;
    byMaterial.set(m.material, [...byMaterial.get(m.material) ?? [], m]);
  });
  const many = [...byMaterial].filter(([, list]) => list.length > 1);
  if (!many.length) return g;
  for (const [material, pieces] of many) {
    const matrices = pieces.map((m) => new THREE2.Matrix4().multiplyMatrices(toG, m.matrixWorld));
    for (const m of pieces) m.removeFromParent();
    const names = Object.keys(pieces[0].geometry.attributes).filter((a) => pieces.every((m) => m.geometry.attributes[a]?.itemSize === pieces[0].geometry.attributes[a].itemSize));
    let vertices = 0;
    let indices = 0;
    for (const m of pieces) {
      vertices += m.geometry.attributes.position.count;
      indices += m.geometry.index ? m.geometry.index.count : m.geometry.attributes.position.count;
    }
    const out = new Map(names.map((a) => [a, new Float32Array(vertices * pieces[0].geometry.attributes[a].itemSize)]));
    const index = vertices > 65535 ? new Uint32Array(indices) : new Uint16Array(indices);
    const v3 = new THREE2.Vector3();
    const normals = new THREE2.Matrix3();
    let at = 0;
    let ai = 0;
    pieces.forEach((m, k) => {
      const geo = m.geometry;
      const count = geo.attributes.position.count;
      normals.getNormalMatrix(matrices[k]);
      for (const a of names) {
        const src = geo.attributes[a];
        const dst = out.get(a);
        const size = src.itemSize;
        for (let i = 0; i < count; i++) {
          if (a === "position") v3.fromBufferAttribute(src, i).applyMatrix4(matrices[k]), dst.set([v3.x, v3.y, v3.z], (at + i) * 3);
          else if (a === "normal") v3.fromBufferAttribute(src, i).applyMatrix3(normals).normalize(), dst.set([v3.x, v3.y, v3.z], (at + i) * 3);
          else for (let c = 0; c < size; c++) dst[(at + i) * size + c] = src.getComponent(i, c);
        }
      }
      if (geo.index) for (let i = 0; i < geo.index.count; i++) index[ai + i] = geo.index.getX(i) + at;
      else for (let i = 0; i < count; i++) index[ai + i] = at + i;
      ai += geo.index ? geo.index.count : count;
      at += count;
      geo.dispose();
    });
    const geometry = new THREE2.BufferGeometry();
    for (const a of names) geometry.setAttribute(a, new THREE2.BufferAttribute(out.get(a), pieces[0].geometry.attributes[a].itemSize));
    geometry.setIndex(new THREE2.BufferAttribute(index, 1));
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    const mesh = new THREE2.Mesh(geometry, material);
    mesh.userData.names = pieces.map((m) => m.name).filter(Boolean);
    g.add(mesh);
  }
  const empty = [];
  g.traverse((o) => o !== g && !o.isMesh && o.children.length === 0 && empty.push(o));
  for (const o of empty) o.removeFromParent();
  return g;
}

// packages/sdk/src/music-orchestra.ts
import { hypot } from "@nswp/core";
var ORCHESTRA = { apart: 1.2, firstRing: 2.3, ringsApart: 1.2, spread: 61 * Math.PI / 180, widest: 88 * Math.PI / 180, clearOfChoir: 0.8, hidden: 0.4 };
var STRINGS = ["violin", "viola", "cello", "contrabass"];
var family = (d) => d.kind === "keys" ? 2 : STRINGS.includes(d.id) ? 0 : 1;
function choirFront(stage) {
  const used = new Set(Object.values(stage.parts).map((p) => p.row));
  let front = -Infinity;
  stage.rows.forEach((r, i) => {
    if (!used.has(i)) return;
    front = Math.max(front, -r.back + (r.up > 0 ? 0.6 : 0.3));
  });
  return Number.isFinite(front) ? front : 0;
}
function orchestraLayout(stage, parts) {
  const own = stage.players ?? {};
  const todo = parts.filter((p) => !own[p.id]);
  const out = {};
  if (!todo.length) return out;
  const clear = choirFront(stage) + ORCHESTRA.clearOfChoir;
  const c = stage.conductor ?? { x: 0, z: clear + ORCHESTRA.firstRing + 1 };
  const facingConductor = (x, z) => Math.atan2(c.x - x, c.z - z);
  const byName = (a, b) => family(a.instrument) - family(b.instrument) || (STRINGS.indexOf(a.instrument.id) + 1 || 99) - (STRINGS.indexOf(b.instrument.id) + 1 || 99) || a.instrument.id.localeCompare(b.instrument.id) || a.label.localeCompare(b.label, "en", { numeric: true }) || a.id.localeCompare(b.id, "en", { numeric: true });
  const sorted = [...todo].sort(byName);
  const seated = sorted.filter((p) => p.instrument.kind !== "keys");
  const keys = sorted.filter((p) => p.instrument.kind === "keys");
  const taken = [...Object.values(own)];
  const free = (x, z) => taken.every((t) => hypot(t.x - x, t.z - z) >= ORCHESTRA.apart - 1e-9);
  const placesOn = (r) => {
    for (const span of [ORCHESTRA.spread, ORCHESTRA.widest]) {
      const step = 2 * Math.asin(Math.min(1, ORCHESTRA.apart / (2 * r)));
      const n = Math.floor(2 * span / step + 1e-9);
      const at = [];
      for (let k = 0; k <= n; k++) {
        const a = -(n * step) / 2 + k * step;
        const x = c.x + r * Math.sin(a);
        const z = c.z - r * Math.cos(a);
        if (z >= clear && free(x, z)) at.push({ x, z });
      }
      if (at.length) return at;
    }
    return [];
  };
  const centredOn = (r, k) => {
    const step = 2 * Math.asin(Math.min(1, ORCHESTRA.apart / (2 * r)));
    const placed = (shift) => Array.from({ length: k }, (_, i) => {
      const a = -((k - 1) * step) / 2 + i * step + shift;
      return { x: c.x + r * Math.sin(a), z: c.z - r * Math.cos(a) };
    });
    const fits = (at) => at.every((p) => p.z >= clear && free(p.x, p.z));
    const behind = (at) => at.some((p) => taken.some((t) => t.z > p.z && Math.abs(t.x - p.x) < ORCHESTRA.hidden));
    const even = placed(0);
    if (fits(even) && !behind(even)) return even;
    const half = placed(-step / 2);
    if (fits(half) && !behind(half)) return half;
    return fits(even) ? even : null;
  };
  let ring = 0;
  for (const fam of [0, 1]) {
    const players = seated.filter((p) => family(p.instrument) === fam);
    const chosen = [];
    while (chosen.length < players.length) {
      const r = ORCHESTRA.firstRing + ring * ORCHESTRA.ringsApart;
      ring++;
      if (ring > 40) throw new Error("orchestraLayout: no room for every player");
      const at = placesOn(r);
      const want = Math.min(at.length, players.length - chosen.length);
      const from = Math.floor((at.length - want) / 2);
      chosen.push(...want < at.length && centredOn(r, want) || at.slice(from, from + want));
    }
    chosen.sort((a, b) => a.x - b.x);
    players.forEach((p, i) => {
      const { x, z } = chosen[i];
      out[p.id] = { x, z, facing: facingConductor(x, z) };
      taken.push({ x, z });
    });
  }
  const leftmost = Math.min(c.x, ...taken.map((t) => t.x), ...Object.values(stage.parts).map((p) => p.from));
  keys.forEach((p, i) => {
    const x = leftmost - 1.6 - i * 1.8;
    out[p.id] = { x, z: clear + 0.4, facing: 2 * Math.PI / 3 };
    taken.push({ x, z: clear + 0.4 });
  });
  return out;
}

// packages/sdk/src/music-held.ts
import * as THREE3 from "three";
var HELD_REST = 3;
var HELD_BREATH = 0.6;
var HELD_PHRASE_GAP = 0.25;
var HELD_SHAPE = {
  chin: { toShoulder: 0.25, ahead: 0.06, along: [0.4, -0.1, 0.9], top: [-0.45, 0.89, 0] },
  // A bass before a short arm: nearer the middle, its neck between the head and the left shoulder, bowed higher up.
  floor: { ahead: 0.02, aheadBig: 0.05, left: 0.03, leftBig: -0.12, over: 0.12, overBig: 0.15, topAhead: 0.2, topAheadBig: 0.2, bowPast: 0.12, bowPastBig: 0.27, side: 1, sideBig: 0.75 },
  bowPast: 0.07,
  /** How far past its reach (shoulder to wrist) its palm is, metres. */
  palm: 0.04,
  /** How far up the neck its left hand goes, as a share of its reach: higher, and it stops lower on the neck. */
  leftReach: 1,
  /** Less of its bow than this in reach, and its hand draws a stroke this long (metres) this share of its reach out. */
  strokeLeast: 0.3,
  stroke: 0.3,
  strokeAt: 0.85
};
var v2 = (x, y, z) => new THREE3.Vector3(x, y, z);
var RIGHT = v2(-1, 0, 0);
function bowThrough(frog, contact, top, length, unit) {
  const toward = contact.clone().sub(frog);
  if (toward.length() > length * unit || toward.lengthSq() < 1e-9) return null;
  const by = toward.normalize();
  const bz = top.clone().addScaledVector(by, -top.dot(by)).normalize();
  const bx = new THREE3.Vector3().crossVectors(by, bz).normalize();
  const at = frog.clone().addScaledVector(bz, 0.014 * unit);
  return { at, turn: turnOf(bx, by, bz) };
}
var turnOf = (x, y, z) => new THREE3.Quaternion().setFromRotationMatrix(new THREE3.Matrix4().makeBasis(x, y, z));
function axes(y, front) {
  const yy = y.clone().normalize();
  const z = front.clone().addScaledVector(yy, -front.dot(yy)).normalize();
  return { x: new THREE3.Vector3().crossVectors(yy, z).normalize(), y: yy, z };
}
function stringFor(h, key) {
  const open2 = h.strings ?? [];
  let k = 0;
  open2.forEach((o, i) => {
    if (o <= key) k = i;
  });
  return { string: k, up: Math.max(0, key - (open2[k] ?? key)) };
}
function stopAlong(h, up) {
  const e = h.spike ?? 0;
  const B = h.length - e;
  const speaking = (BOWED.nut - BOWED.bridge) * B;
  return e + BOWED.nut * B - speaking * (1 - Math.pow(2, -Math.min(up, 24) / 12));
}
function heldMoment(f, t) {
  const notes = f.notes;
  let i = -1;
  let lo = 0;
  let hi = notes.length - 1;
  while (lo <= hi) {
    const m = lo + hi >> 1;
    if (notes[m][0] <= t) {
      i = m;
      lo = m + 1;
    } else hi = m - 1;
  }
  let note = null;
  for (let j = i; j >= 0 && notes[j][0] > t - 8; j--) {
    const n = notes[j];
    if (t < n[0] + n[1] && (!note || n[2] > note[2])) note = n;
  }
  const last = i >= 0 ? notes[i] : null;
  const since = last ? t - (last[0] + last[1]) : Infinity;
  const next = notes[i + 1] ? notes[i + 1][0] - t : Infinity;
  let phraseIn = Infinity;
  for (let j = i + 1; j < notes.length && notes[j][0] - t < HELD_BREATH + 1; j++) {
    const prev = notes[j - 1];
    if (!prev || notes[j][0] - (prev[0] + prev[1]) >= HELD_PHRASE_GAP) {
      phraseIn = notes[j][0] - t;
      break;
    }
  }
  let phraseFor = Infinity;
  for (let j = i; j >= 0; j--) {
    const prev = notes[j - 1];
    if (!prev || notes[j][0] - (prev[0] + prev[1]) >= HELD_PHRASE_GAP) {
      phraseFor = t - notes[j][0];
      break;
    }
  }
  return { note, index: i, since, next, phraseIn, phraseFor };
}
function heldPose(h, body, f, t) {
  const u = body.unit;
  const m = f && t !== null ? heldMoment(f, t) : null;
  const up = v2(0, 1, 0);
  const ahead = v2(0, 0, 1);
  const leftward = v2(1, 0, 0);
  const resting = !m || !m.note && m.since > 0.4 && m.next > HELD_REST || !m.note && m.index < 0 && m.next > HELD_BREATH + 0.4;
  const thigh = (side, back = 0.08) => (side === 1 ? body.knee.left : body.knee.right).clone().addScaledVector(up, 0.07 * u).addScaledVector(ahead, -back * u);
  if (h.on === "mouth") {
    const L = h.length;
    if (resting) {
      const ax3 = axes(v2(0, -1, -0.45), v2(0, 0, 1));
      const at3 = thigh(-1, 0.1).addScaledVector(ax3.y, -(L - 0.02) * u);
      const right2 = { at: at3.clone().addScaledVector(ax3.y, 0.42 * L * u).addScaledVector(ax3.z, -0.03 * u), fingers: RIGHT.clone().negate(), palm: ax3.z.clone() };
      const left2 = { at: thigh(1, 0.1).addScaledVector(up, 0.03 * u), fingers: v2(0, -0.2, 1).normalize(), palm: v2(0, -1, 0) };
      return { instrument: { at: at3, turn: turnOf(ax3.x, ax3.y, ax3.z) }, bow: null, left: left2, right: right2, breath: 0.3, gaze: { yaw: 0, pitch: 0 }, doing: "resting", string: null, key: null, bowReach: 1, contact: null };
    }
    const [lo, hi] = h.range ?? [58, 91];
    const share2 = m.note ? Math.max(0, Math.min(1, (m.note[2] - lo) / (hi - lo))) : 0.5;
    const down = (50 - 12 * share2) * Math.PI / 180;
    const ax2 = axes(v2(0, -Math.sin(down), Math.cos(down)), v2(0, Math.cos(down), Math.sin(down)));
    const breath = m.phraseIn <= HELD_BREATH ? 1 - m.phraseIn / HELD_BREATH : Math.max(0, 1 - m.phraseFor / 4) * 0.4;
    const off = m.phraseIn <= HELD_BREATH && !m.note ? 0.02 : 0;
    const at2 = body.eye.clone().addScaledVector(up, -0.075 * u).addScaledVector(ahead, 0.07 * u).addScaledVector(ax2.y, -off * u);
    const hand = (along2, side) => ({
      at: at2.clone().addScaledVector(ax2.y, along2 * L * u).addScaledVector(ax2.z, -0.028 * u),
      // From its own side, its fingers over the keys across the front.
      fingers: RIGHT.clone().multiplyScalar(side).addScaledVector(ax2.z, 0.6).normalize(),
      palm: ax2.z.clone()
    });
    return { instrument: { at: at2, turn: turnOf(ax2.x, ax2.y, ax2.z) }, bow: null, left: hand(0.3, 1), right: hand(0.52, -1), breath, gaze: { yaw: 0, pitch: -6 }, doing: m.note ? "playing" : "up", string: null, key: m.note?.[2] ?? null, bowReach: 1, contact: null };
  }
  const e = h.spike ?? 0;
  const B = h.length - e;
  const big = h.length > 1.7;
  const restUp = resting && h.on === "chin";
  let ax;
  let at;
  if (h.on === "floor") {
    const knees = body.knee.left.clone().add(body.knee.right).multiplyScalar(0.5);
    const F = HELD_SHAPE.floor;
    at = knees.addScaledVector(leftward, (big ? F.leftBig : F.left) * u).addScaledVector(ahead, (big ? F.aheadBig : F.ahead) * u);
    at.y = body.floor;
    const top2 = body.neck.clone().lerp(body.shoulder.left, big ? F.sideBig : F.side).addScaledVector(up, (big ? F.overBig : F.over) * u).addScaledVector(leftward, 0.06 * u).addScaledVector(ahead, (big ? F.topAheadBig : F.topAhead) * u);
    ax = axes(top2.sub(at), v2(0, 0, 1));
  } else if (restUp) {
    at = thigh(1, 0.06);
    ax = axes(v2(0, 1, 0.18), v2(0, 0, 1));
  } else {
    at = body.neck.clone().lerp(body.shoulder.left, HELD_SHAPE.chin.toShoulder).addScaledVector(ahead, HELD_SHAPE.chin.ahead * u);
    ax = axes(v2(...HELD_SHAPE.chin.along), v2(...HELD_SHAPE.chin.top));
  }
  const toRight = ax.x.dot(RIGHT) >= 0 ? ax.x.clone() : ax.x.clone().negate();
  const local = (x, y, z) => at.clone().addScaledVector(ax.x, x * u).addScaledVector(ax.y, y * u).addScaledVector(ax.z, z * u);
  const top = bowedTop(h) + stringsOver(h);
  const note = m?.note ?? null;
  const pick = note ? stringFor(h, note[2]) : null;
  const wanted = restUp ? e + 0.6 * B : pick ? stopAlong(h, pick.up) : stopAlong(h, 0);
  const leftAt = (y) => local(0, y, bowedTop(h) - 0.01).addScaledVector(toRight, -0.035 * u);
  let along = wanted;
  const leftReach = HELD_SHAPE.leftReach * body.reach;
  if (leftAt(along).distanceTo(body.shoulder.left) > leftReach) {
    let lo = e + (BOWED.board + 0.05) * B;
    let hi = along;
    if (leftAt(lo).distanceTo(body.shoulder.left) <= leftReach) {
      for (let i = 0; i < 12; i++) {
        const mid = (lo + hi) / 2;
        if (leftAt(mid).distanceTo(body.shoulder.left) <= leftReach) lo = mid;
        else hi = mid;
      }
      along = lo;
    }
  }
  const left = { at: leftAt(along), fingers: ax.z.clone(), palm: toRight.clone() };
  const bowLen = h.bow ?? 0.7;
  if (resting) {
    const frog2 = thigh(-1, 0.12).addScaledVector(up, 0.02 * u);
    const bax = axes(v2(0.35, -0.12, 1), v2(0, 1, 0));
    const right2 = { at: frog2.clone(), fingers: bax.x.clone(), palm: bax.z.clone().negate() };
    return { instrument: { at, turn: turnOf(ax.x, ax.y, ax.z) }, bow: { at: frog2, turn: turnOf(bax.x, bax.y, bax.z) }, left, right: right2, breath: 0, gaze: { yaw: 0, pitch: 0 }, doing: "resting", string: null, key: null, bowReach: 1, contact: null };
  }
  const n = h.strings?.length ?? 4;
  const k = pick ? pick.string : (n - 1) / 2;
  const sx = pick ? stringX(h, k) : 0;
  const arch = 0.045 * B;
  const tilt = Math.asin(Math.max(-0.9, Math.min(0.9, sx / arch)));
  const across = toRight.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(ax.z, -Math.sin(tilt) * Math.sign(ax.x.dot(toRight)));
  const lifted = note ? 0 : 0.025;
  const contact = local(sx, e + (BOWED.bridge + (h.on === "floor" ? big ? HELD_SHAPE.floor.bowPastBig : HELD_SHAPE.floor.bowPast : HELD_SHAPE.bowPast)) * B, top + 2e-3 + lifted);
  let share = 0.5;
  if (m && m.index >= 0) {
    const cur = f.notes[m.index];
    const span = Math.max(0.25, Math.min(0.75, cur[1] / 1.6));
    const p = Math.max(0, Math.min(1, (t - cur[0]) / Math.max(0.15, cur[1])));
    const down = m.index % 2 === 0;
    share = down ? 0.5 - span / 2 + span * p : 0.5 + span / 2 - span * p;
  }
  const most = (() => {
    const within = (sh) => contact.clone().addScaledVector(across, (0.08 + 0.8 * sh) * bowLen * u).distanceTo(body.shoulder.right) <= body.reach + HELD_SHAPE.palm * body.unit;
    if (within(1)) return 1;
    let lo = 0;
    let hi = 1;
    for (let i = 0; i < 12; i++) {
      const mid = (lo + hi) / 2;
      if (within(mid)) lo = mid;
      else hi = mid;
    }
    return lo;
  })();
  let frog = contact.clone().addScaledVector(across, (0.08 + 0.8 * share * most) * bowLen * u);
  if (most < HELD_SHAPE.strokeLeast) {
    const toward = contact.clone().sub(body.shoulder.right).setLength(HELD_SHAPE.strokeAt * body.reach);
    frog = body.shoulder.right.clone().add(toward).addScaledVector(across, (share - 0.5) * HELD_SHAPE.stroke * u);
  }
  const by = across.clone().negate();
  const bz = ax.z.clone().addScaledVector(by, -ax.z.dot(by)).normalize();
  const bx = new THREE3.Vector3().crossVectors(by, bz).normalize();
  const bowAt = frog.clone().addScaledVector(bz, 0.014 * u);
  const right = { at: bowAt.clone().addScaledVector(bz, 0.02 * u), fingers: bx.clone(), palm: bz.clone().negate() };
  const gaze = h.on === "chin" ? { yaw: 14, pitch: -12 } : { yaw: 8, pitch: -6 };
  return { instrument: { at, turn: turnOf(ax.x, ax.y, ax.z) }, bow: { at: bowAt, turn: turnOf(bx, by, bz) }, left, right, breath: 0, gaze, doing: note ? "playing" : "up", string: pick?.string ?? null, key: note?.[2] ?? null, bowReach: most, contact };
}

// packages/sdk/src/music-stand-in-voice.ts
var FORMANTS = {
  i: [270, 2290, 3010],
  \u026A: [390, 1990, 2550],
  e: [400, 2e3, 2600],
  \u025B: [530, 1840, 2480],
  \u00E6: [660, 1720, 2410],
  a: [730, 1090, 2440],
  \u0251: [730, 1090, 2440],
  \u0252: [600, 900, 2400],
  \u0254: [570, 840, 2410],
  o: [450, 800, 2600],
  \u028A: [440, 1020, 2240],
  u: [300, 870, 2240],
  \u028C: [640, 1190, 2390],
  \u0259: [500, 1500, 2500],
  \u025C: [490, 1350, 1690]
};
var FORMANT_SCALE = { S: 1.2, A: 1.12, T: 1.04, B: 1 };
function formantsOf(ipa, scale = 1) {
  for (const ch of ipa) {
    const f2 = FORMANTS[ch];
    if (f2) return [f2[0] * scale, f2[1] * scale, f2[2] * scale];
  }
  const f = FORMANTS.\u0259;
  return [f[0] * scale, f[1] * scale, f[2] * scale];
}
var midiHz = (m) => 440 * 2 ** ((m - 69) / 12);
function sungNotes(f, scale = 1, from = 0) {
  const out = [];
  let s = 0;
  for (const [start, len, midi] of f.notes) {
    if (start + len <= from) continue;
    while (s + 1 < f.syllables.length && f.syllables[s + 1].start <= start + 1e-6) s++;
    const syl = f.syllables[s];
    out.push({ start, end: start + len, hz: midiHz(midi), formants: formantsOf(syl?.vowel ?? "\u0259", scale) });
  }
  return out;
}
var ATTACK = 0.06;
var RELEASE = 0.12;
var LEVEL = 0.07;
var StandInVoice = class {
  constructor(ctx, out, o = {}) {
    this.ctx = ctx;
    this.osc = ctx.createOscillator();
    this.osc.type = "sawtooth";
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 5 + Math.random() * 0.6;
    const depth = ctx.createGain();
    depth.gain.value = 3;
    lfo.connect(depth).connect(this.osc.detune);
    lfo.start();
    this.gain = ctx.createGain();
    this.gain.gain.value = 0;
    this.panner = ctx.createPanner();
    this.panner.panningModel = o.hrtf === false ? "equalpower" : "HRTF";
    placeInRoom(this.panner, o.room ?? ACOUSTICS.open);
    this.bands = [0, 1, 2].map((i) => {
      const b = ctx.createBiquadFilter();
      b.type = "bandpass";
      b.Q.value = [6, 9, 12][i];
      this.osc.connect(b);
      const g = ctx.createGain();
      g.gain.value = [1, 0.5, 0.25][i];
      b.connect(g).connect(this.gain);
      return b;
    });
    this.gain.connect(this.panner).connect(out);
    this.osc.start();
  }
  ctx;
  panner;
  osc;
  gain;
  bands;
  at(x, y, z) {
    this.panner.positionX.value = x;
    this.panner.positionY.value = y;
    this.panner.positionZ.value = z;
  }
  /** Schedules each note: its pitch, its vowel's formants, its gain in and out. Notes already past are left out. */
  play(notes, startAt) {
    const now = this.ctx.currentTime;
    for (const n of notes) {
      const t0 = startAt + n.start;
      const t1 = startAt + n.end;
      if (t1 <= now) continue;
      const s = Math.max(now, t0);
      this.osc.frequency.setValueAtTime(n.hz, s);
      n.formants.forEach((f, i) => this.bands[i].frequency.setValueAtTime(f, s));
      this.gain.gain.setValueAtTime(0, s);
      this.gain.gain.linearRampToValueAtTime(LEVEL, Math.min(t1, s + ATTACK));
      this.gain.gain.setValueAtTime(LEVEL, Math.max(s + ATTACK, t1 - RELEASE));
      this.gain.gain.linearRampToValueAtTime(0, t1);
    }
  }
  /** Silent at once, and every scheduled note dropped. */
  stop() {
    const t = this.ctx.currentTime;
    this.gain.gain.cancelScheduledValues(t);
    this.gain.gain.setValueAtTime(0, t);
    this.osc.frequency.cancelScheduledValues(t);
    for (const b of this.bands) b.frequency.cancelScheduledValues(t);
  }
  dispose() {
    this.stop();
    this.osc.stop();
    this.panner.disconnect();
  }
};

// packages/sdk/src/music-choir.ts
import * as THREE6 from "three";
import { castMisfits, generatedLook } from "@nswp/core";

// packages/sdk/src/music-captions.ts
import * as THREE4 from "three";
var LEAD_IN = 0.8;
var LINGER = 1.2;
function captionedPerformer(p, part) {
  const parts = p.parts.filter((x) => x.kind === "singer" && (part === void 0 || x.id === part));
  for (const x of parts) for (const f of x.performers) if (f.syllables.length) return f;
  return null;
}
var HELD_SYLLABLE = "~";
function captionLines(f) {
  const lines = [];
  let words = [];
  let word = null;
  const endLine = () => {
    if (word) words.push(word);
    word = null;
    if (words.length) lines.push({ words, start: words[0].start, end: words[words.length - 1].end });
    words = [];
  };
  for (const s of f.syllables) {
    if (s.text.trim() === HELD_SYLLABLE) {
      const line = !word && !words.length ? lines.at(-1) : void 0;
      const on = word ?? words.at(-1) ?? line?.words.at(-1);
      if (on) {
        on.end = Math.max(on.end, s.end);
        const last = on.syllables.at(-1);
        if (last) last.end = Math.max(last.end, s.end);
        if (line) line.end = Math.max(line.end, s.end);
      }
      if (s.wordEnd && word) {
        words.push(word);
        word = null;
      }
      if (s.phraseEnd) endLine();
      continue;
    }
    if (!word) word = { text: "", syllables: [], start: s.start, end: s.end };
    word.text += s.text;
    word.syllables.push({ start: s.start, end: s.end });
    word.end = s.end;
    if (s.wordEnd) {
      words.push(word);
      word = null;
    }
    if (s.phraseEnd) endLine();
  }
  endLine();
  return lines;
}
function captionAt(lines, t) {
  const line = lines.find((l) => t >= l.start && t < l.end) ?? lines.find((l) => t >= l.start - LEAD_IN && t < l.start) ?? [...lines].reverse().find((l) => t >= l.end && t < l.end + LINGER);
  if (!line) return null;
  return {
    line,
    words: line.words.map((w) => {
      if (t >= w.end) return { text: w.text, state: "sung", through: 1 };
      if (t < w.start) return { text: w.text, state: "coming", through: 0 };
      const n = w.syllables.length;
      const i = w.syllables.findIndex((s2) => t < s2.end);
      const s = w.syllables[Math.max(0, i)];
      const part = s.end > s.start ? Math.min(1, Math.max(0, (t - s.start) / (s.end - s.start))) : 1;
      return { text: w.text, state: "now", through: (Math.max(0, i) + part) / n };
    })
  };
}
function captionStrength(distance, near = 10, far = 24) {
  if (distance <= near) return 1;
  if (distance >= far) return 0;
  const x = 1 - (distance - near) / (far - near);
  return x * x * (3 - 2 * x);
}
var CAPTION_FULL_DB = -12;
var CAPTION_GONE_DB = -36;
function captionStrengthOfLevel(level) {
  if (!(level > 0)) return 0;
  const db = 20 * Math.log10(level);
  if (db >= CAPTION_FULL_DB) return 1;
  if (db <= CAPTION_GONE_DB) return 0;
  const x = (db - CAPTION_GONE_DB) / (CAPTION_FULL_DB - CAPTION_GONE_DB);
  return x * x * (3 - 2 * x);
}
var ToldEvery = class {
  at = null;
  gaps = [];
  /** Told at `ms` (the page's clock). */
  tell(ms) {
    if (this.at !== null) {
      this.gaps.push(Math.min(3e3, Math.max(0, ms - this.at)));
      if (this.gaps.length > 8) this.gaps.shift();
    }
    this.at = ms;
  }
  /** Untold long enough, at `ms`, to let go (and never told). */
  stale(ms) {
    return this.at === null || ms - this.at > Math.max(1e3, 2 * Math.max(0, ...this.gaps));
  }
};
var CAPTION_BOX = {
  position: "fixed",
  left: "50%",
  bottom: "112px",
  transform: "translateX(-50%)",
  maxWidth: "min(86vw, 760px)",
  padding: "10px 18px",
  borderRadius: "12px",
  background: "rgba(8, 12, 16, 0.62)",
  color: "#f2f3f6",
  font: "600 clamp(17px, 2.4vw, 26px)/1.35 system-ui, sans-serif",
  textAlign: "center",
  letterSpacing: "0.01em",
  textShadow: "0 1px 2px rgba(0,0,0,0.6)",
  pointerEvents: "none",
  opacity: "0",
  zIndex: "5"
};
var Captions = class {
  constructor(performer, parent = document.body, o = {}) {
    this.o = o;
    this.lines = captionLines(performer);
    this.box = document.createElement("div");
    this.box.setAttribute("aria-hidden", "true");
    Object.assign(this.box.style, CAPTION_BOX);
    this.said = document.createElement("div");
    this.said.setAttribute("aria-live", "polite");
    this.said.setAttribute("role", "status");
    Object.assign(this.said.style, { position: "fixed", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" });
    parent.append(this.box, this.said);
    if (o.sounds) {
      this.setOff(!o.sounds.levels.words);
      this.unfollow = o.sounds.onChange((levels) => this.setOff(!levels.words));
    }
  }
  o;
  box;
  said;
  lines;
  shown = null;
  spans = [];
  strength = 0;
  /** What it is fading toward, and when it was last told (a place far off is told less often, or not at all). */
  want = 0;
  told = new ToldEvery();
  frame = 0;
  unfollow = null;
  /**
   * Each frame: the performance's time (null when it is not playing) and how far the visitor is from the singers. In a
   * headset, `xr`: where their head is and which way it faces, and the scene to draw the line in. `level`: how loud the
   * singers are where the visitor is (a gain, 1 near them), as a choir says it; given, the words follow it
   * (`captionStrengthOfLevel`), and `near` and `far`, where a world set them, only ever show the words further.
   */
  update(t, distance, xr, level) {
    const now = t === null || this.off ? null : captionAt(this.lines, t);
    const byDistance = level === void 0 || this.o.near !== void 0 || this.o.far !== void 0 ? captionStrength(distance, this.o.near, this.o.far) : 0;
    const want = now ? Math.max(byDistance, level === void 0 ? 0 : captionStrengthOfLevel(level)) : 0;
    this.want = want;
    this.told.tell(performance.now());
    this.xr = xr ?? null;
    this.now = now;
    if (xr) {
      if (this.frame) cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.scene ??= new InSceneCaption(() => {
        this.fade(performance.now(), false);
        return { strength: this.strength, now: this.now };
      });
      this.scene.into(xr.root);
      return;
    }
    this.scene?.into(null);
    if (!this.frame && (want > 0 || this.strength > 0)) this.frame = requestAnimationFrame((ms) => this.fade(ms));
    if (!now) return;
    if (now.line !== this.shown) {
      this.shown = now.line;
      this.box.replaceChildren();
      this.spans = now.line.words.map((w, i) => {
        const s = document.createElement("span");
        s.textContent = w.text;
        this.box.append(s);
        if (i < now.line.words.length - 1) this.box.append(" ");
        return s;
      });
      if (want > 0.5) this.said.textContent = now.line.words.map((w) => w.text).join(" ");
    }
    now.words.forEach((w, i) => {
      const s = this.spans[i];
      if (!s) return;
      const pct = Math.round(w.through * 100);
      s.style.color = w.state === "coming" ? "rgba(242,243,246,0.45)" : w.state === "sung" ? "#f2f3f6" : "transparent";
      s.style.backgroundImage = w.state === "now" ? `linear-gradient(90deg, #7ff5c4 ${pct}%, rgba(242,243,246,0.45) ${pct}%)` : "none";
      s.style.backgroundClip = w.state === "now" ? "text" : "";
      s.style.setProperty("-webkit-background-clip", w.state === "now" ? "text" : "");
    });
  }
  /**
   * Its own fade, each frame of the page while it shows (told only now and then by a place far off, it was once left
   * at a tenth): toward what it was last told, a quarter-second ease, and toward nothing once the place has stopped
   * telling it (`ToldEvery`: not half a second, which a far place's turns outlast on a slow device).
   */
  last = 0;
  xr = null;
  scene = null;
  now = null;
  fade(ms, loop = true) {
    const dt = this.last ? Math.min(0.5, (ms - this.last) / 1e3) : 1 / 60;
    this.last = ms;
    const want = this.told.stale(ms) ? 0 : this.want;
    this.strength += (want - this.strength) * (1 - Math.exp(-dt / 0.25));
    if (Math.abs(this.strength - want) < 0.01) this.strength = want;
    const page = this.xr ? 0 : this.strength;
    this.box.style.opacity = page.toFixed(3);
    this.box.style.visibility = page > 0 ? "visible" : "hidden";
    if (!loop) return;
    if (this.strength > 0 || want > 0) this.frame = requestAnimationFrame((m) => this.fade(m));
    else {
      this.frame = 0;
      this.last = 0;
    }
  }
  /**
   * Another work's words, from its performer (`captionedPerformer`), or none: what is shown is hidden at once, and the
   * visitor's switch (`setOff`) and the world's distances stay as they were. A choir calls it as it changes works
   * (`Choir.perform`).
   */
  follow(performer) {
    this.lines = performer ? captionLines(performer) : [];
    this.shown = null;
    this.hide();
  }
  /** The visitor's switch (`sound.words`): off hides the words at once and keeps them hidden until it is on again. */
  setOff(off) {
    this.off = off;
    if (off) this.hide();
  }
  off = false;
  /** Hidden at once (the visitor left the place, or the world took the singers away). */
  hide() {
    this.strength = 0;
    this.box.style.opacity = "0";
    this.box.style.visibility = "hidden";
  }
  dispose() {
    this.unfollow?.();
    this.unfollow = null;
    if (this.frame) cancelAnimationFrame(this.frame);
    this.scene?.dispose();
    this.box.remove();
    this.said.remove();
  }
};
var IN_SCENE = { ahead: 1.6, below: 0.42, width: 1.3 };
var InSceneCaption = class {
  /** `step`: the fade stepped to now, and the line to show; asked once each frame it is drawn. */
  constructor(step) {
    this.step = step;
    this.canvas.width = 1024;
    this.canvas.height = 128;
    this.g = this.canvas.getContext("2d");
    this.texture = new THREE4.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE4.SRGBColorSpace;
    this.material = new THREE4.MeshBasicMaterial({ map: this.texture, transparent: true, opacity: 0, depthWrite: false });
    this.mesh = new THREE4.Mesh(new THREE4.PlaneGeometry(IN_SCENE.width, IN_SCENE.width * 128 / 1024), this.material);
    this.mesh.visible = false;
    this.mesh.name = "captions-in-scene";
    this.mesh.frustumCulled = false;
    this.mesh.onBeforeRender = (renderer, _scene, camera) => {
      const frame = renderer.info.render.frame;
      if (frame === this.lastFrame) return;
      this.lastFrame = frame;
      const eyes = renderer.xr.isPresenting ? renderer.xr.getCamera() : camera;
      this.head.setFromMatrixPosition(eyes.matrixWorld);
      this.forward.set(0, 0, -1).transformDirection(eyes.matrixWorld);
      const { strength, now } = this.step();
      this.show({ at: this.head, forward: this.forward, root: this.mesh.parent ?? this.mesh }, now, strength);
    };
  }
  step;
  canvas = document.createElement("canvas");
  g;
  texture;
  material;
  mesh;
  drawn = "";
  placed = false;
  lastMs = 0;
  lastFrame = -1;
  head = new THREE4.Vector3();
  forward = new THREE4.Vector3();
  /** In the scene (a headset), drawn each frame while it is: or, given null, out of it. */
  into(root) {
    if (!root) {
      this.mesh.visible = false;
      this.mesh.removeFromParent();
      this.placed = false;
      return;
    }
    if (this.mesh.parent !== root) root.add(this.mesh);
    this.mesh.visible = true;
  }
  /** Placed and drawn for this frame, at this strength (0: drawn at nothing, and placed afresh when it comes up). */
  show(view, now, strength) {
    this.material.opacity = strength;
    if (strength <= 0) {
      this.placed = false;
      return;
    }
    const ms = performance.now();
    const dt = this.lastMs ? Math.min(0.5, (ms - this.lastMs) / 1e3) : 0;
    this.lastMs = ms;
    const flat = new THREE4.Vector3(view.forward.x, 0, view.forward.z);
    if (flat.lengthSq() < 1e-6) flat.set(0, 0, -1);
    flat.normalize();
    const want = view.at.clone().addScaledVector(flat, IN_SCENE.ahead);
    want.y = view.at.y - IN_SCENE.below;
    const local = view.root.worldToLocal(want.clone());
    if (!this.placed) this.mesh.position.copy(local);
    else this.mesh.position.lerp(local, 1 - Math.exp(-dt / 0.5));
    this.placed = true;
    this.mesh.lookAt(view.at);
    if (now) this.draw(now);
  }
  draw(now) {
    const key = now.words.map((w) => `${w.state[0]}${Math.round(w.through * 20)}`).join("") + now.line.start;
    if (key === this.drawn) return;
    this.drawn = key;
    const { g, canvas } = this;
    const W = canvas.width;
    const H = canvas.height;
    g.clearRect(0, 0, W, H);
    g.fillStyle = "rgba(8, 12, 16, 0.72)";
    g.beginPath();
    g.roundRect(4, 4, W - 8, H - 8, 28);
    g.fill();
    let size = 56;
    const text = now.words.map((w) => w.text).join(" ");
    g.font = `600 ${size}px system-ui, sans-serif`;
    while (g.measureText(text).width > W - 64 && size > 24) g.font = `600 ${size -= 2}px system-ui, sans-serif`;
    const space = g.measureText(" ").width;
    let x = (W - g.measureText(text).width) / 2;
    const y = H / 2 + size * 0.36;
    for (const w of now.words) {
      const width = g.measureText(w.text).width;
      if (w.state === "now") {
        g.fillStyle = "rgba(242,243,246,0.45)";
        g.fillText(w.text, x, y);
        g.save();
        g.beginPath();
        g.rect(x, 0, width * w.through, H);
        g.clip();
        g.fillStyle = "#7ff5c4";
        g.fillText(w.text, x, y);
        g.restore();
      } else {
        g.fillStyle = w.state === "coming" ? "rgba(242,243,246,0.45)" : "#f2f3f6";
        g.fillText(w.text, x, y);
      }
      x += width + space;
    }
    this.texture.needsUpdate = true;
  }
  dispose() {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    this.material.dispose();
    this.texture.dispose();
  }
};

// packages/sdk/src/music-in-step.ts
var IN_STEP_WITHIN_S = 0.05;
var IN_STEP_SAMPLES = 4;
var InStep = class {
  where;
  within;
  samples;
  gaps = [];
  /** Moves made, and their sum in seconds (+: the player was ahead and was moved later). */
  moves = 0;
  moved = 0;
  /** The last reading, in seconds (the player's position less the timeline's), or null before the first. */
  gap = null;
  /**
   * `where`: where the shared timeline is now, in the same seconds as the player's position (for a work, its seconds
   * since its start by the room's clock); null while there is none to keep to.
   */
  constructor(where, o = {}) {
    this.where = where;
    this.within = o.within ?? IN_STEP_WITHIN_S;
    this.samples = Math.max(1, o.samples ?? IN_STEP_SAMPLES);
  }
  /** Where the timeline is now, or null. */
  get now() {
    const w = this.where();
    return w === null || !Number.isFinite(w) ? null : w;
  }
  /**
   * One look, `at` the player's position now (null: not playing). Returns how far the player is to move, in seconds
   * (its position less the timeline's: add it to the clock time of its second 0), or null to stay.
   */
  look(at) {
    const w = this.now;
    if (at === null || w === null) {
      this.gaps = [];
      return null;
    }
    this.gaps.push(at - w);
    if (this.gaps.length < this.samples) return null;
    const sorted = [...this.gaps].sort((a, b) => a - b);
    this.gaps = [];
    const m = sorted.length % 2 ? sorted[(sorted.length - 1) / 2] : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
    this.gap = m;
    if (Math.abs(m) <= this.within) return null;
    this.moves++;
    this.moved += m;
    return m;
  }
  /** Forgets what it has noted (a player started again, or moved: the next reading is of where it is now). */
  reset() {
    this.gaps = [];
  }
};

// packages/sdk/src/music-windows.ts
import { madePartIndex, madePartWindow, webmOpus } from "@nswp/core";

// packages/sdk/src/music-keep.ts
var KEEP_DB = "nswp-music";
var STORE = "parts";
var PCM_RATE = 24e3;
var keptBytes = (k) => k.codec === "opus" ? k.chunks.reduce((n, c) => n + c.data.byteLength, 0) + (k.description?.byteLength ?? 0) : k.data.byteLength;
function toPcm16(samples, rate) {
  const step = Math.max(1, Math.round(rate / PCM_RATE));
  const out = new Int16Array(Math.ceil(samples.length / step));
  for (let i = 0, o = 0; i < samples.length; i += step, o++) {
    let sum = 0;
    let n = 0;
    for (let k = 0; k < step && i + k < samples.length; k++, n++) sum += samples[i + k];
    const v3 = Math.max(-1, Math.min(1, sum / n));
    out[o] = Math.round(v3 * 32767);
  }
  return { rate: rate / step, data: out };
}
function fromPcm16(data) {
  const out = new Float32Array(data.length);
  for (let i = 0; i < data.length; i++) out[i] = data[i] / 32767;
  return out;
}
async function canOpus(rate) {
  const AE = globalThis.AudioEncoder;
  if (!AE || !globalThis.AudioDecoder) return false;
  try {
    return (await AE.isConfigSupported({ codec: "opus", sampleRate: rate, numberOfChannels: 1, bitrate: 48e3 })).supported === true;
  } catch {
    return false;
  }
}
async function compress(samples, rate) {
  if (await canOpus(rate)) {
    const chunks = [];
    let description = null;
    const enc = new AudioEncoder({
      output: (chunk, meta) => {
        const data = new ArrayBuffer(chunk.byteLength);
        chunk.copyTo(data);
        chunks.push({ t: chunk.timestamp, d: chunk.duration ?? 0, data });
        const desc = meta?.decoderConfig?.description;
        if (desc && !description) description = desc instanceof ArrayBuffer ? desc.slice(0) : new Uint8Array(desc.buffer).slice().buffer;
      },
      error: (e) => {
        throw e;
      }
    });
    enc.configure({ codec: "opus", sampleRate: rate, numberOfChannels: 1, bitrate: 48e3 });
    const block = rate;
    for (let i = 0; i < samples.length; i += block) {
      const part = samples.subarray(i, Math.min(samples.length, i + block));
      const data = new AudioData({ format: "f32-planar", sampleRate: rate, numberOfFrames: part.length, numberOfChannels: 1, timestamp: Math.round(i / rate * 1e6), data: part.slice() });
      enc.encode(data);
      data.close();
    }
    await enc.flush();
    enc.close();
    return { codec: "opus", rate, frames: samples.length, description, chunks };
  }
  const p = toPcm16(samples, rate);
  return { codec: "pcm16", rate: p.rate, frames: p.data.length, data: p.data.buffer };
}
async function expand(k) {
  if (k.codec === "pcm16") return { samples: fromPcm16(new Int16Array(k.data)), rate: k.rate };
  if (k.codec === "webm") {
    const b = await new OfflineAudioContext(1, 1, k.rate).decodeAudioData(k.data.slice(0));
    return { samples: b.getChannelData(0), rate: b.sampleRate };
  }
  const out = new Float32Array(k.frames);
  let at = 0;
  const dec = new AudioDecoder({
    output: (d) => {
      const n = Math.min(d.numberOfFrames, out.length - at);
      if (n > 0) {
        const tmp = new Float32Array(d.numberOfFrames);
        d.copyTo(tmp, { planeIndex: 0, format: "f32-planar" });
        out.set(tmp.subarray(0, n), at);
        at += n;
      }
      d.close();
    },
    error: (e) => {
      throw e;
    }
  });
  dec.configure({ codec: "opus", sampleRate: k.rate, numberOfChannels: 1, ...k.description ? { description: k.description } : {} });
  for (const c of k.chunks) dec.decode(new EncodedAudioChunk({ type: "key", timestamp: c.t, duration: c.d, data: c.data }));
  await dec.flush();
  dec.close();
  return { samples: out, rate: k.rate };
}
var open = () => new Promise((ok, no) => {
  const r = indexedDB.open(KEEP_DB, 1);
  r.onupgradeneeded = () => r.result.createObjectStore(STORE);
  r.onsuccess = () => ok(r.result);
  r.onerror = () => no(r.error);
});
async function recall(key) {
  try {
    const db = await open();
    return await new Promise((ok) => {
      const q = db.transaction(STORE).objectStore(STORE).get(key);
      q.onsuccess = () => ok(q.result ?? null);
      q.onerror = () => ok(null);
    });
  } catch {
    return null;
  }
}
async function keep(key, k) {
  try {
    const db = await open();
    return await new Promise((ok) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).put(k, key);
      tx.oncomplete = () => ok(true);
      tx.onerror = () => ok(false);
      tx.onabort = () => ok(false);
    });
  } catch {
    return false;
  }
}
async function forgetAll() {
  try {
    const db = await open();
    await new Promise((ok) => {
      const tx = db.transaction(STORE, "readwrite");
      tx.objectStore(STORE).clear();
      tx.oncomplete = () => ok();
      tx.onerror = () => ok();
    });
  } catch {
  }
}

// packages/sdk/src/music-windows.ts
var WINDOW_PRE_MS = 1e3;
var WINDOW_POST_MS = 100;
var SAMPLES_WINDOW_S = 5;
var Offline = () => {
  const O = globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
  if (!O) throw new Error("no Web Audio here");
  return O;
};
async function decodeAt(bytes, rate) {
  const ctx = new (Offline())(1, 1, rate);
  return new Promise((ok, no) => {
    const p = ctx.decodeAudioData(bytes, ok, no);
    if (p && typeof p.then === "function") p.then(ok, no);
  });
}
function bufferOf(length, rate) {
  if (typeof AudioBuffer === "function") {
    try {
      return new AudioBuffer({ length: Math.max(1, length), sampleRate: rate, numberOfChannels: 1 });
    } catch {
    }
  }
  return new (Offline())(1, 1, rate).createBuffer(1, Math.max(1, length), rate);
}
var Held = class {
  told = /* @__PURE__ */ new Set();
  listen(told) {
    this.told.add(told);
    return () => this.told.delete(told);
  }
  grew() {
    for (const t of [...this.told]) t();
  }
};
var WebmPart = class extends Held {
  form = "webm";
  index;
  upTo;
  all;
  playable = [];
  /** Its first window, decoded at `WINDOW_RATE` and lined up, kept while the part is held (`prime`). */
  primed = null;
  file;
  /** `file` holds the whole part's bytes (those past `upTo` not yet come); throws where it isn't a made part. */
  constructor(file, upTo = file.length, whole = upTo === file.length) {
    super();
    this.file = file;
    const index = madePartIndex(file.subarray(0, upTo));
    if (!index) throw new Error("not a made part");
    this.index = index;
    this.upTo = upTo;
    this.all = whole;
    this.place();
  }
  get whole() {
    return this.all;
  }
  get bytes() {
    return this.file.byteLength;
  }
  get windows() {
    return this.playable;
  }
  /** Its bytes so far as a file a browser decodes whole (the start of it, or all). */
  get soFar() {
    return this.file.subarray(0, this.upTo);
  }
  /** More of it has come: its bytes now checked to `upTo` (where a piece ends), and whether that is all. */
  grow(upTo, whole = upTo === this.file.length) {
    if (upTo < this.upTo || upTo === this.upTo && whole === this.all) return;
    const index = madePartIndex(this.file.subarray(0, upTo));
    if (!index) throw new Error("not a made part");
    this.index = index;
    this.upTo = upTo;
    this.all = whole;
    this.place();
    this.grew();
  }
  place() {
    const c = this.index.clusters;
    const n = this.all ? c.length : c.length - 1;
    this.playable = Array.from({ length: Math.max(0, n) }, (_, i) => ({ start: c[i].ms / 1e3, end: c[i + 1] ? c[i + 1].ms / 1e3 : null }));
  }
  /**
   * Its first window decoded now and kept while the part is held (about 1 MB), so a work begins as soon as it is asked
   * to, every part's first window ready, as when parts were held decoded whole. Once its first two clusters are here.
   */
  prime() {
    if (this.primed || this.index.clusters.length < (this.all ? 1 : 2)) return;
    const primed = this.decode(0, WINDOW_RATE);
    this.primed = primed;
    primed.catch(() => {
      if (this.primed === primed) this.primed = null;
    });
  }
  async decode(i, rate) {
    if (i === 0 && rate === WINDOW_RATE && this.primed) return this.primed;
    const got = this.decodeAsIs(i, rate);
    if (i !== 0 || this.index.clusters.length < 2) return got;
    const short = madePartWindow(this.file, this.index, 1, { preMs: WINDOW_PRE_MS, postMs: 0, ownMs: WINDOW_POST_MS });
    const second = short ? decodeAt(short.bytes.buffer, rate).then((buffer) => ({ buffer, skip: short.skip }), () => null) : Promise.resolve(null);
    const [first, d] = await Promise.all([got, second]);
    const late = d ? lineUp(first, d, (this.index.clusters[1].ms - this.index.clusters[0].ms) / 1e3) : 0;
    if (late > 0) return { ...first, late };
    if (late < 0) return { ...first, skip: first.skip - late };
    return first;
  }
  /** Window `i` decoded as it is, the first not lined up with the second: to see that a browser decodes windows at all. */
  async decodeAsIs(i, rate) {
    const w = madePartWindow(this.file, this.index, i, { preMs: WINDOW_PRE_MS, postMs: WINDOW_POST_MS });
    if (!w) throw new Error("not a made part");
    return { buffer: await decodeAt(w.bytes.buffer, rate), skip: w.skip };
  }
};
var LINE_UP_SAMPLES = 64;
function lineUp(first, second, join) {
  const rate = first.buffer.sampleRate;
  if (second.buffer.sampleRate !== rate || second.skip < 0.5) return 0;
  const a = first.buffer.getChannelData(0);
  const b = second.buffer.getChannelData(0);
  const n = Math.round(0.1 * rate);
  let back = 0.5;
  let loud = 0;
  for (const s of [0.5, 0.4, 0.3, 0.2, 0.1]) {
    const from2 = Math.round((second.skip - s) * rate);
    let l = 0;
    for (let i = 0; i < n && from2 + i < b.length; i++) l = Math.max(l, Math.abs(b[from2 + i]));
    if (l > loud) {
      loud = l;
      back = s;
    }
  }
  const at = Math.round((join - back + first.skip) * rate);
  const from = Math.round((second.skip - back) * rate);
  if (at - LINE_UP_SAMPLES < 0 || at + LINE_UP_SAMPLES + n > a.length || from + n > b.length) return 0;
  let best = Number.POSITIVE_INFINITY;
  let shift = 0;
  for (let off = -LINE_UP_SAMPLES; off <= LINE_UP_SAMPLES && best > 0; off++) {
    let d = 0;
    for (let i = 0; i < n && d < best; i++) d = Math.max(d, Math.abs(a[at + off + i] - b[from + i]));
    if (d < best || d === best && Math.abs(off) < Math.abs(shift)) {
      best = d;
      shift = off;
    }
  }
  if (loud < 1e-3 || best > loud * 1e-3) return 0;
  return -shift / rate;
}
var SamplesPart = class extends Held {
  whole = true;
  windows;
  form;
  rate;
  samples;
  constructor(samples, rate) {
    super();
    this.samples = samples;
    this.rate = rate;
    this.form = samples instanceof Int16Array ? "pcm16" : "float";
    const seconds = samples.length / rate;
    const n = Math.max(1, Math.ceil(seconds / SAMPLES_WINDOW_S));
    this.windows = Array.from({ length: n }, (_, i) => ({ start: i * SAMPLES_WINDOW_S, end: i === n - 1 ? null : (i + 1) * SAMPLES_WINDOW_S }));
  }
  get bytes() {
    return this.samples.byteLength;
  }
  /** At its own rate whatever `rate` is asked (a buffer plays at any rate), from a little before the window to a little after. */
  async decode(i) {
    const w = this.windows[i];
    if (!w) throw new Error("no such window");
    const margin = Math.round(WINDOW_POST_MS / 1e3 * this.rate);
    const first = Math.max(0, Math.round(w.start * this.rate) - margin);
    const last = Math.min(this.samples.length, (w.end === null ? this.samples.length : Math.round(w.end * this.rate)) + margin);
    const buffer = bufferOf(last - first, this.rate);
    const out = buffer.getChannelData(0);
    const s = this.samples;
    if (s instanceof Int16Array) for (let k = first; k < last; k++) out[k - first] = s[k] / 32767;
    else out.set(s.subarray(first, last));
    return { buffer, skip: w.start - first / this.rate };
  }
};
function heldFromKept(k) {
  if (k.codec === "webm") return new WebmPart(new Uint8Array(k.data));
  if (k.codec === "pcm16") return new SamplesPart(new Int16Array(k.data), k.rate);
  const file = webmOpus({
    head: k.description ? new Uint8Array(k.description) : null,
    channels: 1,
    rate: k.rate,
    frames: k.frames,
    packets: k.chunks.map((c) => ({ timestamp: c.t, data: new Uint8Array(c.data) }))
  });
  return new WebmPart(file);
}
async function holdMade(samples, rate) {
  if (await canOpus(rate)) {
    const kept = await compress(samples, rate);
    if (kept.codec === "opus") return { held: heldFromKept(kept), kept };
  }
  const pcm = new Int16Array(samples.length);
  for (let i = 0; i < samples.length; i++) pcm[i] = Math.round(Math.max(-1, Math.min(1, samples[i])) * 32767);
  return { held: new SamplesPart(pcm, rate), kept: await compress(samples, rate) };
}
var PLAY_AHEAD_S = 4;
var SWITCH_AHEAD_S = 0.1;
var SWITCH_FADE_S = 0.02;
var WINDOW_RATE = 48e3;
var EARLY_S = 0.05;
var RUN_ON_S = 0.02;
var MOVE_DIP_S = 4e-3;
var PartPlayer = class {
  ctx;
  out;
  origin;
  now = null;
  constructor(ctx, out, startAt) {
    this.ctx = ctx;
    this.out = out;
    this.origin = startAt;
  }
  /** The audio clock's time at the work's second 0. */
  get startAt() {
    return this.origin;
  }
  /**
   * Plays on from a new `startAt` (a part kept to a timeline it has slipped from: `InStep`): from a moment
   * `SWITCH_AHEAD_S` ahead, past this render's audio, every window placed is placed again on the new clock from what it
   * decoded (nothing waits on a decode), dipping for `MOVE_DIP_S` either side so the jump makes no click. Moved later, a
   * little of the music is heard again (from each window's pre-roll); moved earlier, a little is left out. Returns that
   * moment on the clock, or null when nothing sounds.
   */
  moveTo(startAt) {
    this.origin = startAt;
    const sd = this.now;
    if (!sd) return null;
    const { ctx } = this;
    const cut = Math.max(ctx.currentTime + SWITCH_AHEAD_S, sd.from);
    if (cut >= sd.until) return null;
    const again = [];
    for (const [i, w] of sd.windows) {
      if (w.last <= cut) continue;
      try {
        w.source.stop(cut);
      } catch {
      }
      sd.windows.delete(i);
      again.push([i, w.d]);
    }
    sd.from = cut;
    const g = sd.fade.gain;
    g.setValueAtTime(1, Math.max(ctx.currentTime, cut - MOVE_DIP_S));
    g.linearRampToValueAtTime(0, cut);
    g.linearRampToValueAtTime(1, cut + MOVE_DIP_S);
    const firstOf = (i, d) => startAt + sd.part.windows[i].start + (d.late ?? 0);
    const spans = again.some(([i, d]) => firstOf(i, d) <= cut);
    const fill = spans ? -1 : again.reduce((b, [i, d]) => b < 0 || firstOf(i, d) < firstOf(b, again.find(([j]) => j === b)[1]) ? i : b, -1);
    for (const [i, d] of again) this.place(sd, i, d, i === fill);
    void this.look();
    return cut;
  }
  /** The part it plays now. */
  get part() {
    return this.now?.part ?? null;
  }
  /** Windows decoded and held now (placed on the clock, not yet played). */
  get held() {
    return this.now?.windows.size ?? 0;
  }
  /**
   * Plays `part`. Given the part it plays, it looks ahead again (more of it may have come); another takes over at one
   * moment a little ahead, at the same sample, each fading over `SWITCH_FADE_S`.
   */
  play(part) {
    if (this.now?.part === part) return this.look();
    const { ctx } = this;
    const was = this.now;
    const at = was ? ctx.currentTime + SWITCH_AHEAD_S : Number.NEGATIVE_INFINITY;
    const fade = ctx.createGain();
    if (was) {
      was.fade.gain.setValueAtTime(1, at);
      was.fade.gain.linearRampToValueAtTime(0, at + SWITCH_FADE_S);
      this.end(was, at + SWITCH_FADE_S);
      fade.gain.setValueAtTime(0, at);
      fade.gain.linearRampToValueAtTime(1, at + SWITCH_FADE_S);
    }
    fade.connect(this.out);
    this.now = { part, fade, windows: /* @__PURE__ */ new Map(), decoding: /* @__PURE__ */ new Set(), from: at, until: Number.POSITIVE_INFINITY };
    return this.look();
  }
  /** Stops at once, letting every window go. */
  stop() {
    if (this.now) this.end(this.now);
    this.now = null;
  }
  /** Its next windows, from where the music is to `PLAY_AHEAD_S` ahead, each decoded and placed on the clock. */
  async look() {
    const sd = this.now;
    if (!sd) return;
    const { ctx, startAt } = this;
    const now = Math.max(ctx.currentTime, sd.from);
    const ahead = now - startAt + PLAY_AHEAD_S;
    const asked = [];
    sd.part.windows.forEach((w, i) => {
      if (w.start > ahead || sd.windows.has(i) || sd.decoding.has(i)) return;
      if (w.end !== null && startAt + w.end <= now) return;
      sd.decoding.add(i);
      asked.push(
        sd.part.decode(i, WINDOW_RATE).then(
          (d) => {
            sd.decoding.delete(i);
            if (this.now === sd) this.place(sd, i, d);
          },
          () => {
            sd.decoding.delete(i);
          }
        )
      );
    });
    await Promise.all(asked);
  }
  /**
   * A window decoded, placed on the clock: from its first sample to the next window's (the last: to the end of what
   * decoded). Where it comes late (decoded after its time), the rest of it from now on, still on the music's clock.
   */
  place(sd, i, d, fill = false) {
    const { ctx, startAt } = this;
    const w = sd.part.windows[i];
    const rate = d.buffer.sampleRate;
    const on = rate === ctx.sampleRate ? (t) => Math.round(t * rate) / rate : (t) => t;
    const first = on(startAt + w.start + (d.late ?? 0));
    const toEnd = w.end === null && sd.until === Number.POSITIVE_INFINITY;
    const last = Math.min(sd.until, w.end === null ? first + (d.buffer.length - Math.round(d.skip * rate)) / rate : on(startAt + w.end));
    const soonest = ctx.currentTime + 0.01;
    let begin = Math.max(first, sd.from, soonest);
    if (fill && first > sd.from && first - sd.from <= d.skip && i > 0) begin = Math.max(sd.from, soonest);
    if (begin >= last) return;
    const from = d.skip + (begin - first);
    const source = ctx.createBufferSource();
    source.buffer = d.buffer;
    let gate = null;
    let early = 0;
    let runOn = 0;
    if (rate !== ctx.sampleRate) {
      early = Math.max(0, Math.min(EARLY_S, from, begin - soonest));
      runOn = toEnd ? 0 : RUN_ON_S;
      gate = ctx.createGain();
      gate.gain.value = 0;
      gate.gain.setValueAtTime(1, begin);
      if (!toEnd) gate.gain.setValueAtTime(0, last);
      source.connect(gate);
      gate.connect(sd.fade);
    } else source.connect(sd.fade);
    source.start(begin - early, from - early);
    if (!toEnd) source.stop(last + runOn);
    sd.windows.set(i, { source, gate, d, last });
    source.onended = () => {
      source.disconnect();
      gate?.disconnect();
      if (sd.windows.get(i)?.source === source) sd.windows.delete(i);
    };
  }
  /** A part's windows stopped at `at` on the clock (at once, if left out), its fade let go after. */
  end(sd, at) {
    const now = this.ctx.currentTime;
    sd.until = Math.min(sd.until, at ?? now);
    for (const [i, { source, gate }] of sd.windows) {
      try {
        source.stop(at ?? now);
      } catch {
      }
      if (at === void 0) {
        source.disconnect();
        gate?.disconnect();
        sd.windows.delete(i);
      }
    }
    if (at === void 0) sd.fade.disconnect();
    else setTimeout(() => sd.fade.disconnect(), (Math.max(0, at - now) + 0.25) * 1e3);
  }
};

// packages/sdk/src/music-held-batch.ts
import * as THREE5 from "three";
function heldInOneDraw(models, under) {
  const meshes = [];
  let names = null;
  let indexed = null;
  for (const model of models)
    model.traverse((o) => {
      const m = o;
      if (!m.isMesh || !m.parent || Array.isArray(m.material) || !isStandInMaterial(m.material)) return;
      const own = Object.keys(m.geometry.attributes).sort().join(",");
      if ((names ??= own) !== own || (indexed ??= !!m.geometry.index) !== !!m.geometry.index) return;
      meshes.push(m);
    });
  if (meshes.length < 2) return null;
  let vertices = 0;
  let indices = 0;
  for (const m of meshes) {
    vertices += m.geometry.attributes.position.count;
    indices += m.geometry.index?.count ?? 0;
  }
  const batch = new THREE5.BatchedMesh(meshes.length, vertices, indices, meshes[0].material);
  batch.name = "held-batch";
  batch.frustumCulled = false;
  batch.perObjectFrustumCulled = true;
  batch.sortObjects = false;
  const held = [];
  for (const m of meshes) {
    const copy = batch.addInstance(batch.addGeometry(m.geometry));
    batch.setVisibleAt(copy, false);
    const at = new THREE5.Object3D();
    at.name = m.name;
    at.position.copy(m.position);
    at.quaternion.copy(m.quaternion);
    at.scale.copy(m.scale);
    at.visible = m.visible;
    const parent = m.parent;
    parent.children.splice(parent.children.indexOf(m), 1, at);
    at.parent = parent;
    m.parent = null;
    m.geometry.dispose();
    held.push({ at, copy });
  }
  const toUnder = new THREE5.Matrix4();
  const place = new THREE5.Matrix4();
  const draw = batch.onBeforeRender.bind(batch);
  batch.onBeforeRender = (renderer, scene, camera, geometry, material, group) => {
    toUnder.copy(under.matrixWorld).invert();
    for (const h of held) {
      let shown = true;
      let o = h.at;
      for (; o && o !== under; o = o.parent) if (!o.visible) shown = false;
      if (o !== under) shown = false;
      if (batch.getVisibleAt(h.copy) !== shown) batch.setVisibleAt(h.copy, shown);
      if (shown) batch.setMatrixAt(h.copy, place.multiplyMatrices(toUnder, h.at.matrixWorld));
    }
    draw(renderer, scene, camera, geometry, material, group);
  };
  return batch;
}

// packages/sdk/src/music-choir.ts
var LONG_REST = 6;
var MEASURE_AT_ONCE_S = 10;
var PLAY_LOOK_S = 0.5;
var LEVEL_RAMP_S = 1;
var SATB_LAYOUT = {
  // The back row stands between the front row's singers, so every face is seen from the front.
  parts: { S: { row: 0, from: -3, to: -0.5 }, A: { row: 0, from: 0.5, to: 3 }, T: { row: 1, from: -3.6, to: -1.1 }, B: { row: 1, from: 1.1, to: 3.6 } },
  rows: [
    { back: 0, up: 0 },
    { back: 1.4, up: 0.6 }
  ],
  conductor: { x: 0, z: 2 },
  audience: { x: 0, z: 7, depth: 8 }
};
function performerLook(part, performer) {
  const base = generatedLook(`performer:${performer.seed ?? performer.id}`);
  const accent = part.kind === "instrument" ? "#ffd27f" : part.id === "S" || part.id === "T" ? "#b48cff" : "#7ff5c4";
  return { ...base, color: "#e8e2f2", accent, light: accent, accessory: "halo", body: "robe", finish: "matte" };
}
var at0 = () => ({ at: new THREE6.Vector3(), fingers: new THREE6.Vector3(0, -1, 0.2).normalize(), palm: new THREE6.Vector3(1, 0, 0) });
var Stage = class extends THREE6.Group {
  updateMatrixWorld(force) {
    for (let o = this; o; o = o.parent) {
      if (o.visible) continue;
      if (this.matrixAutoUpdate) this.updateMatrix();
      if (this.matrixWorldAutoUpdate) {
        if (this.parent) this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix);
        else this.matrixWorld.copy(this.matrix);
      }
      this.matrixWorldNeedsUpdate = true;
      return;
    }
    super.updateMatrixWorld(force);
  }
};
var Choir = class {
  /** Put this in the scene where the stage is: its +z faces the audience. */
  group = new Stage();
  performers = [];
  /** Its words on the visitor's screen, unless the world said not; null while its work has none. */
  get captions() {
    return this.words;
  }
  words;
  /** How its words are shown (the world's `captions`), for a work it changes to; null where the world said not. */
  wordsAs;
  /** The work it performs now (`perform` changes it). */
  get performance() {
    return this.work;
  }
  work;
  /** Whether it was seen last frame: a hidden choir's figures are posed by nothing (and three.js walks none: `Stage`). */
  seen = true;
  /** The room it performs in. */
  room;
  carry = ACOUSTICS.open;
  startAt = null;
  level = 1;
  audio = null;
  looking = null;
  /** The timeline it is kept to, while it plays (`start(…, { keep })`), and how it has kept to it. */
  keeping = null;
  /** Disposed: a part handed on later (a fetch still on its way) is not held. */
  disposed = false;
  heardFrom = null;
  rows = null;
  world = new THREE6.Vector3();
  /** Where the world serves the kit's Docent files. */
  docentAt;
  /** What its players' seats are drawn in: the world's, or its own alloy (made at its first seat). */
  furniture;
  ownFurniture = null;
  /** Every held instrument and bow, in one draw (`music-held-batch.ts`). */
  heldBatch = null;
  levels;
  constructor(performance2, layout = SATB_LAYOUT, o = {}) {
    this.work = performance2;
    this.furniture = o.furniture ?? null;
    this.room = layout.acoustics ?? ACOUSTICS.open;
    this.levels = { ...layout.levels };
    this.docentAt = o.at;
    const cap = o.captions === false ? null : typeof o.captions === "object" ? o.captions : {};
    this.wordsAs = cap;
    const words = cap && typeof document !== "undefined" ? captionedPerformer(performance2, cap.part) : null;
    this.words = words && cap ? new Captions(words, document.body, cap) : null;
    const still = new THREE6.Group();
    still.name = "stage";
    const riserPaint = new THREE6.MeshStandardMaterial({ color: 3813189, roughness: 0.8 });
    layout.rows.forEach((r, i) => {
      if (r.up <= 0) return;
      const spans = Object.values(layout.parts).filter((p) => p.row === i);
      if (!spans.length) return;
      const from = Math.min(...spans.map((p) => p.from)) - 0.7;
      const to = Math.max(...spans.map((p) => p.to)) + 0.7;
      const riser = new THREE6.Mesh(new THREE6.BoxGeometry(to - from, r.up, 1.2), riserPaint);
      riser.position.set((from + to) / 2, r.up / 2, -r.back);
      still.add(riser);
    });
    const own = new Set(performance2.parts.map((p) => `${p.kind}:${p.id}`));
    const quiet = (o.waiting ?? []).filter((p) => !own.has(`${p.kind}:${p.id}`)).map((p) => ({ ...p, performers: p.performers.map((f) => ({ ...f, notes: [], syllables: [] })), dynamics: void 0 }));
    let n = 0;
    const placed = orchestraLayout(layout, [...performance2.parts, ...quiet].filter((p) => p.kind === "instrument" && p.performers[0]).map((p) => ({ id: p.id, label: p.label, instrument: instrumentFor(p.sound) })));
    for (const part of [...performance2.parts, ...quiet]) {
      const waits = quiet.includes(part);
      const look = o.look ?? performerLook;
      if (part.kind === "instrument") {
        const performer = part.performers[0];
        if (!performer) continue;
        const decl = instrumentFor(part.sound);
        const spot = layout.players?.[part.id] ?? placed[part.id];
        const model = instrumentModel(decl, { front: -spot.facing });
        model.position.set(spot.x, 0, spot.z);
        model.rotation.y = spot.facing;
        still.add(model);
        const seat = instrumentSeat(decl, this.furniture ?? (this.ownFurniture ??= createAlloy("#ffd27f", { gloss: 0.5 })));
        if (seat) {
          seat.position.set(spot.x, 0, spot.z);
          seat.rotation.y = spot.facing;
          still.add(seat);
        }
        this.add(part, performer, look(part, performer), { emoji: decl.kind === "keys" ? "\u{1F3B9}" : ["violin", "viola", "cello", "contrabass"].includes(decl.id) ? "\u{1F3BB}" : "\u{1F3B5}", title: part.label }, new THREE6.Vector3(spot.x, 0, spot.z), spot.facing, "player", decl, n++, waits, o.at);
        const top = seatTop(decl);
        if (seat && top !== null) this.performers.at(-1).seat = top;
        continue;
      }
      const at = layout.parts[part.id];
      if (!at) continue;
      const row = layout.rows[at.row] ?? { back: 0, up: 0 };
      part.performers.forEach((performer, k) => {
        const x = part.performers.length === 1 ? (at.from + at.to) / 2 : at.from + (at.to - at.from) * k / (part.performers.length - 1);
        this.add(part, performer, look(part, performer), { emoji: "\u{1F3B5}", title: `${part.label} ${k + 1}` }, new THREE6.Vector3(x, row.up, -row.back), 0, "singer", null, n++, waits, o.at);
      });
    }
    this.group.add(onePerMaterial(still));
    for (const s of this.performers) {
      const h = s.kind === "player" && s.instrument?.held ? heldModel(s.instrument) : null;
      if (h) s.heldModels = { instrument: h, bow: bowModel(s.instrument) };
    }
    this.heldBatch = heldInOneDraw(this.performers.flatMap((s) => s.heldModels ? [s.heldModels.instrument, ...s.heldModels.bow ? [s.heldModels.bow] : []] : []), this.group);
    if (this.heldBatch) this.group.add(this.heldBatch);
    this.singersLeveled();
  }
  /**
   * Its singers at the kit's level for a choir of their number (`singerLevel`): so many voices summed sit over the
   * place's own sounds, not into the one limiter. Those waiting through the work are not counted.
   */
  singersLeveled() {
    const singers = this.performers.filter((s) => s.kind === "singer" && !s.waits);
    for (const s of singers) s.loud.kit = singerLevel(singers.length);
  }
  /**
   * Changes works in place: the figures stay where they stand, and each takes the new work's notes, words and dynamics
   * by its part and its place in it (the first soprano the first soprano's). It stops, and lets every part go first
   * (`forget`): give it the new work's parts (`makeSingerParts(from, choir)`), then `start`, as for the first. A
   * performer with nothing in the new work stands and waits through it, as one the choir was built waiting does
   * (`o.waiting`). A part the new work has that this choir has no place for (a part it wasn't built with, more singers
   * in a part than it has, or another instrument in a player's place) is refused, by its name, and nothing is changed:
   * build a choir with every work's cast (`o.waiting`) to change between them.
   */
  perform(next) {
    if (this.disposed) throw new Error("This choir is disposed: build another.");
    const kindOf = (p) => p.kind === "instrument" ? "player" : "singer";
    const places = /* @__PURE__ */ new Map();
    for (const s of this.performers) places.set(`${s.kind}:${s.part}`, [...places.get(`${s.kind}:${s.part}`) ?? [], s]);
    const misfit = castMisfits(this.performers.map((s) => ({ kind: s.kind, part: s.part, instrument: s.instrument?.id })), next, (sound) => instrumentFor(sound).id)[0];
    if (misfit) throw new Error(`${misfit}: build it with every work's cast (o.waiting).`);
    this.forget();
    const parts = new Map(next.parts.map((p) => [`${kindOf(p)}:${p.id}`, p]));
    for (const [key, list] of places) {
      const part = parts.get(key);
      list.forEach((s, k) => {
        const performer = part?.performers[k];
        if (performer && part) {
          s.performer = performer;
          s.dynamics = part.dynamics;
          delete s.waits;
          if (performer.seed !== void 0) s.temper = temperament(performer.seed);
        } else {
          s.performer = { ...s.performer, notes: [], syllables: [] };
          s.dynamics = void 0;
          s.waits = true;
        }
        s.now = { lift: 0, lean: 0, raise: 0, open: 0 };
        s.face = "";
      });
    }
    this.work = next;
    this.singersLeveled();
    const words = this.wordsAs && typeof document !== "undefined" ? captionedPerformer(next, this.wordsAs.part) : null;
    if (this.words) this.words.follow(words);
    else if (words && this.wordsAs) this.words = new Captions(words, document.body, this.wordsAs);
  }
  add(part, performer, look, designation, place, facing, kind, instrument, n, waits, at) {
    const figure = createDocent(look, { designation, ...at ? { at } : {} });
    this.group.add(figure.group);
    const seed = performer.seed ?? n + 1;
    this.performers.push({ kind, instrument, ...waits ? { waits } : {}, part: part.id, performer, figure, place, facing, dynamics: part.dynamics, temper: temperament(seed), now: { lift: 0, lean: 0, raise: 0, open: 0 }, hands: { right: at0(), left: at0() }, face: "", side: n % 2 ? 1 : -1, voice: null, made: null, unlisten: null, playing: null, panner: null, loud: { kit: 0, world: Number.isFinite(this.levels[part.id]) ? this.levels[part.id] : 0, of: null, meter: null, measured: 0, ready: false, gain: null, measuring: null }, idle: idleTemper(seed), around: { left: null, right: null } });
  }
  /** Its players' parts, by their performers' ids, as `makeParts` takes them (`instruments`): the instruments of this work. */
  get players() {
    return this.performers.filter((s) => s.kind === "player" && !s.waits).map((s) => s.performer.id);
  }
  /** Where the performance is now, in its seconds; null when it is not playing. */
  get at() {
    return this.startAt === null || !this.audio ? null : this.audio.ctx.currentTime - this.startAt;
  }
  /**
   * Where the performance is as the visitor hears it: `at` less the time a sound takes to reach their ears
   * (`heardLatency`: about 50 ms on a desk's speakers, 150 to 250 ms more over Bluetooth). Each frame's figures (mouths,
   * hands, keys, bows) and the words on screen go by this, so they are seen with the sound, not before it. Null when it
   * is not playing.
   */
  get heardAt() {
    const at = this.at;
    return at === null ? null : at - heardLatency(this.audio?.ctx);
  }
  /**
   * Starts `from` seconds into the performance. `ctx` and `out` are the world's: on the kit, `ctx.audio.context` and
   * `ctx.audio.music`, so it is heard at the visitor's music level, rings with the place's echo, goes quiet at "All
   * sound off" and passes the kit's limiter (do not also `setLevel` it then). It brings no echo of its own. `echo`: the
   * world's echo is on here, and its voices carry twice as far, as the kit's echo follows each one's fall-off.
   */
  start(ctx, out, from = 0, o = {}) {
    this.stop();
    this.keeping = o.keep ? new InStep(o.keep) : null;
    const there = this.keeping?.now ?? null;
    const gain = ctx.createGain();
    gain.gain.value = this.level;
    gain.connect(out);
    this.carry = o.echo ? { ...this.room, heardTo: this.room.heardTo * 2 } : this.room;
    this.audio = { ctx, out: gain };
    const begins = there !== null ? ctx.currentTime - there : ctx.currentTime + 0.15 - from;
    this.startAt = ctx.sampleRate > 0 ? Math.round(begins * ctx.sampleRate) / ctx.sampleRate : begins;
    this.group.updateMatrixWorld(true);
    if (!("startRendering" in ctx)) this.looking = setInterval(() => void this.look(), PLAY_LOOK_S * 1e3);
    for (const s of this.performers) {
      if (s.waits) continue;
      if (s.made) this.playPart(s);
      else if (s.kind === "player") continue;
      else {
        s.voice = new StandInVoice(ctx, this.gainOf(s), { room: this.carry });
        this.voiceAt(s);
        s.voice.at(this.world.x, this.world.y, this.world.z);
        s.voice.play(sungNotes(s.performer, FORMANT_SCALE[s.part] ?? 1, Math.max(0, there ?? from)), this.startAt);
      }
    }
  }
  /**
   * How it has kept to the timeline it was started on (`start(…, { keep })`): its last reading (its position less the
   * timeline's, in seconds), and the moves it made and their sum. Null when it keeps to none.
   */
  get inStep() {
    const k = this.keeping;
    return k ? { gap: k.gap, moves: k.moves, moved: k.moved } : null;
  }
  /**
   * Moved `by` seconds on the audio clock (its position less the timeline's): its second 0 that much later, every part
   * placed again from a moment a little ahead (`PartPlayer.moveTo`), every stand-in's notes again from where it is now.
   */
  moveBy(by) {
    if (!this.audio || this.startAt === null) return;
    const { ctx } = this.audio;
    const to = this.startAt + by;
    this.startAt = ctx.sampleRate > 0 ? Math.round(to * ctx.sampleRate) / ctx.sampleRate : to;
    const at = Math.max(0, ctx.currentTime - this.startAt);
    for (const s of this.performers) {
      s.playing?.moveTo(this.startAt);
      if (s.voice) {
        s.voice.stop();
        s.voice.play(sungNotes(s.performer, FORMANT_SCALE[s.part] ?? 1, at), this.startAt);
      }
    }
  }
  /**
   * A performer's own part (mono, from the performance's second 0), in place of its stand-in: as `makeParts` and
   * `fetchServedParts` hand each (pass the choir itself), held as it came and decoded a window at a time as it is due.
   * As more of it comes (a served part's opening, then the rest) it plays on. Another part given in its place (made here
   * after a served one failed) takes over at one moment, at the same sample. Once the choir is disposed, nothing is held
   * (false).
   */
  usePart(performer, part) {
    if (this.disposed) return false;
    const s = this.performers.find((x) => x.performer.id === performer && !x.waits);
    if (!s) return false;
    if (s.made !== part) {
      s.unlisten?.();
      s.made = part;
      s.unlisten = part.listen(() => {
        if (s.made !== part) return;
        if (s.kind === "player") this.measure(s);
        if (s.playing?.part === part) void s.playing.look();
      });
      if (s.kind === "player") this.measure(s);
    }
    part.prime?.();
    if (this.audio && this.startAt !== null) {
      s.voice?.dispose();
      s.voice = null;
      this.playPart(s);
    }
    return true;
  }
  /**
   * A performer's own part as samples (mono, from the performance's second 0): held as given (the caller's own copy, not
   * copied again) and played a window at a time. Given again, longer, it carries on from the same sample.
   */
  useSamples(performer, samples, rate) {
    return this.usePart(performer, new SamplesPart(samples, rate));
  }
  /**
   * A part's own level, in dB, on top of the kit's: every performer of the part (its id) is brought to it over about a
   * second. As `StageLayout.levels`, while it plays.
   */
  setPartLevel(part, db) {
    if (!Number.isFinite(db)) return;
    this.levels[part] = db;
    for (const s of this.performers) if (s.part === part) this.leveled(s, true);
  }
  /** The level a performer is played at now, in dB (the kit's and the world's): 0 for a singer the world left as made. */
  levelOf(performer) {
    const s = this.performers.find((x) => x.performer.id === performer && !x.waits);
    return s ? s.loud.kit + s.loud.world : null;
  }
  /**
   * A player's part measured (`LoudnessMeter`) a window at a time, each decoded, measured and let go: its first
   * `MEASURE_AT_ONCE_S` before it is first heard, so it is heard at its level from its first note; the rest as it comes.
   * Each time more is measured, its level follows (`leveled`), over about a second.
   */
  measure(s) {
    const part = s.made;
    const l = s.loud;
    if (!part) return;
    if (l.of !== part) Object.assign(l, { of: part, meter: null, measured: 0, ready: false, measuring: null });
    if (l.measuring) return;
    const run = {};
    l.measuring = run;
    const mine = () => s.made === part && l.of === part && l.measuring === run;
    const more = async () => {
      while (mine() && l.measured < part.windows.length) {
        const i = l.measured;
        const w = part.windows[i];
        let d;
        try {
          d = await part.decode(i, WINDOW_RATE);
        } catch {
          break;
        }
        if (!mine()) break;
        const rate = d.buffer.sampleRate;
        l.meter ??= new LoudnessMeter(rate);
        const from = Math.round(d.skip * rate);
        const to = w.end === null ? d.buffer.length : Math.min(d.buffer.length, from + Math.round((w.end - w.start) * rate));
        l.meter.next(d.buffer.getChannelData(0).subarray(from, to));
        l.measured = i + 1;
        l.kit = playerLevel(l.meter.now);
        const first = !l.ready;
        if (first && (w.end === null || w.end >= MEASURE_AT_ONCE_S || part.whole && l.measured === part.windows.length)) {
          l.ready = true;
          this.leveled(s, false);
          if (this.audio && this.startAt !== null) this.playPart(s);
        } else if (l.ready) this.leveled(s, true);
      }
      if (l.measuring !== run) return;
      l.measuring = null;
      if (s.made === part && l.of === part && l.measured < part.windows.length) this.measure(s);
    };
    void more();
  }
  /** A performer's own gain, at its level, into the choir's output: made the first time it is heard in a start. */
  gainOf(s) {
    if (!s.loud.gain) {
      const { ctx, out } = this.audio;
      s.loud.gain = ctx.createGain();
      s.loud.gain.connect(out);
      this.leveled(s, false);
    }
    return s.loud.gain;
  }
  /** Its gain to its level now: at once (before it is heard), or over about a second. */
  leveled(s, ramp) {
    s.loud.world = Number.isFinite(this.levels[s.part]) ? this.levels[s.part] : 0;
    const g = s.loud.gain;
    if (!g || !this.audio) return;
    const to = 10 ** ((s.loud.kit + s.loud.world) / 20);
    if (ramp) g.gain.setTargetAtTime(to, this.audio.ctx.currentTime, LEVEL_RAMP_S / 3);
    else {
      g.gain.cancelScheduledValues(this.audio.ctx.currentTime);
      g.gain.value = to;
    }
  }
  /** How loud the loudest of its performers is at `from` (a gain, 1 near them), by the room's fall-off for its voices. */
  heardLevel(from) {
    let most = 0;
    const at = new THREE6.Vector3();
    for (const s of this.performers) {
      if (s.waits) continue;
      most = Math.max(most, levelAt(this.carry, s.figure.group.getWorldPosition(at).distanceTo(from)));
    }
    return most;
  }
  /**
   * How far a performer stands from `from` (a point in the world), in metres: for `makeSingerParts`' `distance`, so the
   * nearest singers' parts are fetched first. Infinity for one this choir hasn't.
   */
  distanceTo(performer, from) {
    const s = this.performers.find((x) => x.performer.id === performer);
    return s ? s.figure.group.getWorldPosition(new THREE6.Vector3()).distanceTo(from) : Number.POSITIVE_INFINITY;
  }
  /** Its level, 0 to 1, for a world playing it on its own output. On the kit's `ctx.audio.music` leave it at 1. */
  setLevel(v3) {
    this.level = Math.max(0, Math.min(1, v3));
    if (this.audio) this.audio.out.gain.setTargetAtTime(this.level, this.audio.ctx.currentTime, 0.05);
  }
  /** How many perform their own part (the rest stand-ins), and how many have a part in this work. */
  get partsReady() {
    return this.performers.filter((s) => s.made).length;
  }
  get partsTotal() {
    return this.performers.filter((s) => !s.waits).length;
  }
  /** Where a performer's voice comes from: its head, in the world. */
  voiceAt(s) {
    this.world.copy(s.place).add(new THREE6.Vector3(0, DOCENT_STANDING_EYES, 0));
    this.group.localToWorld(this.world);
  }
  /**
   * A performer's own part, sounding from where the music is (`PartPlayer`): its windows placed on the audio clock from
   * now on. A part in another's place (made here after a served one failed) takes over at one moment a little ahead, at
   * the same sample, so the bar is the one everyone hears.
   */
  playPart(s) {
    if (!this.audio || this.startAt === null || !s.made) return;
    if (s.kind === "player" && !s.loud.ready) return;
    const { ctx } = this.audio;
    if (!s.playing) {
      const panner = ctx.createPanner();
      panner.panningModel = "HRTF";
      placeInRoom(panner, this.carry);
      this.voiceAt(s);
      panner.positionX.value = this.world.x;
      panner.positionY.value = this.world.y;
      panner.positionZ.value = this.world.z;
      panner.connect(this.gainOf(s));
      s.panner = panner;
      s.playing = new PartPlayer(ctx, panner, this.startAt);
    }
    void s.playing.play(s.made);
  }
  /**
   * Every playing part's next windows decoded and placed on the clock. Asked every `PLAY_LOOK_S` while it plays; an
   * offline render asks for it itself (at each `suspend`), and awaits it.
   */
  async look() {
    const at = this.at;
    const by = this.keeping?.look(at !== null && at >= 0 && at <= this.performance.seconds ? at : null) ?? null;
    if (by !== null) this.moveBy(by);
    await Promise.all(this.performers.map((s) => s.playing?.look()));
  }
  stop() {
    if (this.looking !== null) clearInterval(this.looking);
    this.looking = null;
    for (const s of this.performers) {
      s.voice?.dispose();
      s.voice = null;
      s.playing?.stop();
      s.playing = null;
      s.panner?.disconnect();
      s.panner = null;
      s.loud.gain?.disconnect();
      s.loud.gain = null;
    }
    this.audio?.out.disconnect();
    this.audio = null;
    this.startAt = null;
    this.keeping = null;
  }
  /**
   * Lets every performer's own part go (what it holds, as it came, and any window decoded), after stopping: the figures
   * stay where they stand. Each is a stand-in again until it is given its part once more (`usePart`).
   */
  forget() {
    this.stop();
    for (const s of this.performers) {
      s.unlisten?.();
      s.unlisten = null;
      s.made = null;
      Object.assign(s.loud, { of: null, meter: null, measured: 0, ready: false, measuring: null });
      if (s.kind === "player") s.loud.kit = 0;
    }
  }
  /**
   * Each frame: every performer from the music (or waiting), and the listener where the visitor's head is. `head` is
   * the visitor's eyes and the way they face, in the world; `immersive` in a headset (the words are then drawn in the
   * scene).
   */
  update(dt, head) {
    const t = this.heardAt;
    if (head) this.heardFrom = (this.heardFrom ?? new THREE6.Vector3()).copy(head.at);
    let shown = true;
    for (let o = this.group; o; o = o.parent) if (!o.visible) shown = false;
    if (shown !== this.seen) {
      this.seen = shown;
      if (!shown) this.captions?.hide();
    }
    if (!shown) {
      this.heard(head);
      return;
    }
    this.ownFurniture?.tick(performance.now() / 1e3);
    let root = this.group;
    while (root.parent) root = root.parent;
    const xr = head?.immersive && root !== this.group ? { at: head.at, forward: head.forward, root } : null;
    if (this.captions) this.captions.update(this.heardFrom ? t : null, this.heardFrom ? this.heardFrom.distanceTo(this.group.getWorldPosition(new THREE6.Vector3())) : Infinity, xr, this.heardFrom ? this.heardLevel(this.heardFrom) : 0);
    this.heard(head);
    const file = docentFileNow(this.docentAt);
    const beat = t === null ? null : beatAt(this.performance.timeline, Math.max(0, t));
    const waiting = t === null || !beat || t > this.performance.seconds + 1;
    const now = Date.now() / 1e3 % 86400;
    const talks = waiting ? this.talking(now) : null;
    this.group.updateWorldMatrix(true, false);
    const eyes = this.performers.map((s) => this.group.localToWorld(s.place.clone().add(new THREE6.Vector3(0, DOCENT_STANDING_EYES, 0))));
    const plan = docentPlan(eyes.map((e) => this.heardFrom ? e.distanceTo(this.heardFrom) : 0), DOCENT_LIMITS);
    this.performers.forEach((s, i) => {
      const rest = waiting ? 0 : s.waits ? Infinity : s.kind === "singer" ? doingAt(s.performer, t).next : 0;
      const idle = waiting || rest > LONG_REST ? idlePose(s.idle, now, s.around, talks?.get(s) ?? null, !waiting) : null;
      let gaze = { yaw: 0, pitch: 4 };
      let to = null;
      let k = 1 - Math.exp(-dt / 0.45);
      const torso = file?.torso;
      const bodyEyes = file?.eyes ?? DOCENT_STANDING_EYES;
      const held = s.kind === "player" && s.instrument?.held && s.heldModels && file ? s.instrument.held : null;
      if (held && file) {
        const body = s.figure.model.getObjectByName("docent") ?? s.figure.model;
        const unit = 1 / (body.scale.y || 1);
        body.updateWorldMatrix(true, true);
        if (s.joints?.body !== body) s.joints = { body, byName: /* @__PURE__ */ new Map() };
        const byName = s.joints.byName;
        const joint = (name) => {
          if (!byName.has(name)) byName.set(name, body.getObjectByName(name) ?? null);
          const b = byName.get(name);
          return b ? body.worldToLocal(new THREE6.Vector3().setFromMatrixPosition(b.matrixWorld)) : new THREE6.Vector3();
        };
        const floor = body.worldToLocal(this.group.localToWorld(s.place.clone())).y;
        const heldBody = { neck: joint("neck"), eye: joint("eye"), shoulder: { left: joint("leftUpperArm"), right: joint("rightUpperArm") }, knee: { left: joint("leftLowerLeg"), right: joint("rightLowerLeg") }, reach: file.arms.upper + file.arms.fore, floor, unit };
        const pose = heldPose(held, heldBody, s.waits ? null : s.performer, waiting ? null : t);
        if (!s.held) {
          const { instrument, bow } = s.heldModels;
          body.add(instrument);
          if (bow) body.add(bow);
          s.held = { instrument, bow, pose: null };
          instrument.position.copy(pose.instrument.at);
          instrument.quaternion.copy(pose.instrument.turn);
        }
        const ki = 1 - Math.exp(-dt / 0.25);
        s.held.instrument.position.lerp(pose.instrument.at, ki);
        s.held.instrument.quaternion.slerp(pose.instrument.turn, ki);
        s.held.instrument.scale.setScalar(unit);
        if (s.held.bow) {
          s.held.bow.visible = !!pose.bow;
          if (pose.bow) {
            s.held.bow.position.copy(pose.bow.at);
            s.held.bow.quaternion.copy(pose.bow.turn);
            s.held.bow.scale.setScalar(unit);
          }
        }
        s.held.pose = pose;
        s.held.body = heldBody;
        to = { left: pose.left, right: pose.right };
        k = 1 - Math.exp(-dt / (pose.doing === "resting" ? 0.3 : 0.06));
        gaze = pose.gaze;
        const face = pose.doing === "playing" && held.on !== "mouth" ? "happy" : null;
        if (face !== s.face) s.figure.showFace(face);
        s.face = face;
        s.figure.perform({ sway: pose.doing === "resting" || !beat ? 0 : 0.02 * Math.sin(Math.PI * (beat.beat - 1 + beat.phase)), breath: pose.breath, nod: 0, lean: pose.doing === "resting" ? 0 : 0.05 });
      } else if (idle) {
        gaze = idle.gaze;
        if (s.face !== null) s.figure.showFace(null);
        s.face = null;
        s.figure.perform({ sway: idle.sway, breath: 0.5 * idle.breath, nod: idle.nod, lean: 0 });
        if (torso) to = handsFor(idle.hands, bodyEyes, torso, 0, 0, idle.breath);
      } else if (t !== null && beat && s.kind === "player" && s.instrument?.kind === "keys" && s.instrument.keyboard) {
        const notes = soundingAt(s.performer, t);
        const kb = s.instrument.keyboard;
        const down = { fingers: new THREE6.Vector3(0, -0.6, 1).normalize(), palm: new THREE6.Vector3(0, -1, 0.1).normalize() };
        const body = s.figure.model.getObjectByName("docent") ?? s.figure.model;
        const ownY = (y) => s.seat === void 0 ? y : (s.place.y + y - body.position.y) / (body.scale.y || 1);
        const place = (x, y) => ({ at: new THREE6.Vector3(x, ownY(y), kb.z), fingers: down.fingers.clone(), palm: down.palm.clone() });
        if (notes.length) {
          const lo = notes.reduce((a, b) => b[2] < a[2] ? b : a);
          const hi = notes.reduce((a, b) => b[2] > a[2] ? b : a);
          const press = (nt) => t - nt[0] < 0.12 ? 0.02 : 0;
          const lx = keyX(s.instrument, lo[2]);
          const rx = Math.min(lx - 0.12, keyX(s.instrument, hi[2]));
          to = { left: place(lx, kb.y + 0.05 - press(lo)), right: place(rx, kb.y + 0.05 - press(hi)) };
        } else to = { left: place(0.12, kb.y + 0.1), right: place(-0.12, kb.y + 0.1) };
        k = 1 - Math.exp(-dt / 0.08);
        gaze = { yaw: 0, pitch: -20 };
        const face = notes.length ? "happy" : null;
        if (face !== s.face) s.figure.showFace(face);
        s.face = face;
        s.figure.perform({ sway: notes.length ? 0.03 * Math.sin(Math.PI * (beat.beat - 1 + beat.phase)) : 0, breath: 0, nod: 0, lean: 0.04 });
      } else if (t !== null && beat) {
        const doing = doingAt(s.performer, t);
        const e = expressionAt(s.performer, doing, t, s.dynamics);
        const g = gesture(e, s.temper);
        const kk = 1 - Math.exp(-dt / 0.2);
        s.now.lift += (g.lift - s.now.lift) * kk;
        s.now.lean += (g.lean - s.now.lean) * kk;
        s.now.raise += (g.raise - s.now.raise) * kk;
        s.now.open += (g.open - s.now.open) * kk;
        const pose = singerPose(doing, { beat: beat.beat, phase: (beat.phase + s.temper.phase) % 1 }, e.loud * (0.6 + 0.4 * s.temper.scale), s.side);
        if (pose.face !== s.face) s.figure.showFace(pose.face);
        s.face = pose.face;
        gaze = { yaw: 0, pitch: 4 + s.now.lift * 180 / Math.PI };
        s.figure.perform({ sway: pose.sway, breath: pose.breath, nod: pose.nod, lean: s.now.lean });
        const way = singHandsAt(s.performer.seed ?? s.idle.seed, s.performer, t);
        if (torso) to = handsFor(way, bodyEyes, torso, s.now.raise, s.now.open, pose.breath);
        k = 1 - Math.exp(-dt / 0.18);
      }
      if (s.seat !== void 0 && file) {
        if (!s.figure.size?.sitting) s.figure.setSize({ eye: DOCENT_STANDING_EYES, reach: file.arms.upper + file.arms.fore, sitting: true });
        s.figure.setSeat(this.group.localToWorld(new THREE6.Vector3(s.place.x, s.place.y + s.seat, s.place.z)).y);
        s.figure.setFloor(this.group.localToWorld(s.place.clone()).y);
      }
      s.figure.head.position.copy(s.place).add(new THREE6.Vector3(0, DOCENT_STANDING_EYES, 0));
      s.figure.head.quaternion.setFromEuler(new THREE6.Euler(gaze.pitch * Math.PI / 180, s.facing + Math.PI + gaze.yaw * Math.PI / 180, 0, "YXZ"));
      const p = plan[i] ?? { level: 0, moves: "full" };
      s.figure.step(dt, p.level, p.moves, p.onScreen);
      if (to && torso) {
        moveHand(s.hands.right, to.right, k, torso, -1);
        moveHand(s.hands.left, to.left, k, torso, 1);
        this.reachFor(s, torso);
      }
      const bowing = s.held?.pose?.contact && s.held.bow && s.instrument?.held?.bow;
      if (bowing) {
        const body = s.figure.model.getObjectByName("docent") ?? s.figure.model;
        const palm = body.getObjectByName("rightPalm");
        if (palm) {
          body.updateWorldMatrix(true, true);
          const frog = body.worldToLocal(palm.getWorldPosition(new THREE6.Vector3()));
          const top = new THREE6.Vector3(0, 0, 1).applyQuaternion(s.held.instrument.quaternion);
          const unit = 1 / (body.scale.y || 1);
          const placed = bowThrough(frog, s.held.pose.contact, top, s.instrument.held.bow, unit);
          if (placed) {
            s.held.bow.position.copy(placed.at);
            s.held.bow.quaternion.copy(placed.turn);
          }
        }
      }
    });
  }
  /** The listener where the visitor's head is, while it plays. */
  heard(head) {
    if (!head || !this.audio) return;
    const l = this.audio.ctx.listener;
    l.positionX.value = head.at.x;
    l.positionY.value = head.at.y;
    l.positionZ.value = head.at.z;
    l.forwardX.value = head.forward.x;
    l.forwardY.value = head.forward.y;
    l.forwardZ.value = head.forward.z;
  }
  /**
   * Its hands' places, in its body's own space, given to its arms as tracked hands (the kit's Docent reaches for a
   * hand made visible; its fingers along the grip's -Y, its palm along ±X), in its figure's group's space.
   */
  reachFor(s, _torso) {
    const model = s.figure.model.getObjectByName("docent") ?? s.figure.model;
    model.updateWorldMatrix(true, false);
    s.figure.group.updateWorldMatrix(true, false);
    const modelTurn = new THREE6.Quaternion();
    const groupTurn = new THREE6.Quaternion();
    const v3 = new THREE6.Vector3();
    model.matrixWorld.decompose(v3, modelTurn, v3.clone());
    s.figure.group.matrixWorld.decompose(v3, groupTurn, v3.clone());
    const toGroup = groupTurn.clone().invert().multiply(modelTurn);
    [[s.figure.hands[0], s.hands.left, 1], [s.figure.hands[1], s.hands.right, -1]].forEach(([tracked, h, side]) => {
      const y = h.fingers.clone().negate().normalize();
      const x = h.palm.clone().multiplyScalar(side);
      x.addScaledVector(y, -x.dot(y));
      if (x.lengthSq() < 1e-9) x.set(side, 0, 0);
      x.normalize();
      const z = new THREE6.Vector3().crossVectors(x, y);
      const inModel = new THREE6.Quaternion().setFromRotationMatrix(new THREE6.Matrix4().makeBasis(x, y, z));
      tracked.quaternion.copy(toGroup).multiply(inModel);
      tracked.position.copy(s.figure.group.worldToLocal(model.localToWorld(h.at.clone())));
      tracked.visible = true;
    });
  }
  /** Who stands beside whom: the singers row by row, and each one's neighbours as a turn of its head. */
  neighbours() {
    if (this.rows) return this.rows;
    const byRow = /* @__PURE__ */ new Map();
    for (const s of this.performers) {
      if (s.kind !== "singer") continue;
      const key = `${s.place.z.toFixed(2)}:${s.place.y.toFixed(2)}`;
      byRow.set(key, [...byRow.get(key) ?? [], s]);
    }
    this.rows = [...byRow.values()].map((row) => row.sort((a, b) => a.place.x - b.place.x));
    const turn = (dx) => Math.atan2(dx, 0.35) * 180 / Math.PI;
    for (const row of this.rows)
      row.forEach((s, i) => {
        const left = row[i + 1];
        const right = row[i - 1];
        s.around = { left: left ? turn(left.place.x - s.place.x) : null, right: right ? turn(right.place.x - s.place.x) : null };
      });
    return this.rows;
  }
  /** Which waiting singers are turned to a neighbour and talking now: both of a pair at once, never both ways. */
  talking(now) {
    const out = /* @__PURE__ */ new Map();
    for (const row of this.neighbours()) {
      let before = false;
      for (let i = 0; i + 1 < row.length; i++) {
        const a = row[i];
        const b = row[i + 1];
        const talk = !before && chatting(hash01(a.idle.seed, b.idle.seed), (a.idle.sociable + b.idle.sociable) / 2, now);
        if (talk) {
          out.set(a, "left");
          out.set(b, "right");
        }
        before = talk;
      }
    }
    return out;
  }
  dispose() {
    this.disposed = true;
    this.forget();
    this.captions?.dispose();
    for (const s of this.performers) {
      for (const o of [s.heldModels?.instrument, s.heldModels?.bow])
        o?.traverse((m) => {
          if (!(m instanceof THREE6.Mesh)) return;
          m.geometry.dispose();
          (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => !isStandInMaterial(x) && x.dispose());
        });
      s.figure.dispose();
    }
    this.ownFurniture?.dispose();
    this.heldBatch?.dispose();
    this.group.removeFromParent();
  }
};

// packages/sdk/src/music-served.ts
import { madePartSoFar, nextPart, parseMadeParts } from "@nswp/core";
var SERVED_AT_ONCE = 3;
var SERVED_AT_ONCE_MOST = 6;
function askServedList(workBase, o = {}) {
  const get = o.fetch ?? fetch;
  const base = new URL(workBase, globalThis.location?.href ?? "http://localhost/");
  return (async () => {
    try {
      if (o.signal?.aborted) return null;
      const res = await get(new URL("parts.json", base).href, { cache: "no-cache", ...o.signal ? { signal: o.signal } : {} });
      if (!res.ok) return null;
      const read = parseMadeParts(await res.json());
      return read.ok ? read.value : null;
    } catch {
      return null;
    }
  })();
}
function leadFor(bytes, bytesPerSecond, least = 60) {
  if (!(bytes > 0) || !bytesPerSecond || !(bytesPerSecond > 0) || !Number.isFinite(bytesPerSecond)) return least;
  return Math.max(least, 1.5 * bytes / bytesPerSecond);
}
function servedBytes(list, kind) {
  let n = 0;
  for (const p of list?.parts ?? []) if (!kind || (p.kind ?? "singer") === kind) n += p.bytes;
  return n;
}
var hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
var sha256 = async (b) => hex(await crypto.subtle.digest("SHA-256", b));
var decodesSoFar = true;
async function readInPieces(res, p, told) {
  const file = new Uint8Array(p.bytes);
  const reader = res.body.getReader();
  let have = 0;
  let checked = 0;
  let piece = 0;
  try {
    for (; ; ) {
      const { done, value } = await reader.read();
      if (done) break;
      if (have + value.byteLength > p.bytes) throw new Error("not the file its pin names");
      file.set(value, have);
      have += value.byteLength;
      let grew = false;
      while (piece < p.pieces.length && have >= checked + p.pieces[piece].bytes) {
        const end = checked + p.pieces[piece].bytes;
        if (await sha256(file.slice(checked, end)) !== p.pieces[piece].sha256) throw new Error("not the file its pin names");
        checked = end;
        piece++;
        grew = true;
      }
      if (grew && checked < p.bytes) told(file, checked);
    }
  } catch (e) {
    void reader.cancel().catch(() => {
    });
    throw e;
  }
  if (have !== p.bytes || checked !== p.bytes) throw new Error("not the file its pin names");
  return file;
}
function openingsDecoded(early) {
  let checked = 0;
  let all = false;
  let file = null;
  let decoding = false;
  let decodedTo = 0;
  const decodeNewest = async () => {
    if (decoding || !decodesSoFar) return;
    decoding = true;
    try {
      while (decodedTo < checked && !all && file && decodesSoFar) {
        const upTo = checked;
        const soFar = madePartSoFar(file.subarray(0, upTo));
        if (!soFar) {
          decodesSoFar = false;
          break;
        }
        try {
          const samples = await decode(soFar.buffer);
          if (!all) early(samples);
        } catch {
          decodesSoFar = false;
        }
        decodedTo = upTo;
      }
    } finally {
      decoding = false;
    }
  };
  return {
    told: (f, upTo) => {
      file = f;
      checked = upTo;
      void decodeNewest();
    },
    whole: () => {
      all = true;
    }
  };
}
async function decode(bytes) {
  return (await decodeAt(bytes.slice(0), 48e3)).getChannelData(0);
}
var windowsDecode = false;
async function decodesWindows(part) {
  if (windowsDecode) return true;
  try {
    windowsDecode = (await part.decodeAsIs(0, 48e3)).buffer.length > 0;
  } catch {
  }
  return windowsDecode;
}
async function heldOf(file, upTo, whole) {
  let part = null;
  try {
    part = new WebmPart(file, upTo, whole);
  } catch {
  }
  if (part && await decodesWindows(part)) return part;
  return whole ? new SamplesPart(await decode(file.subarray(0, upTo).slice().buffer), 48e3) : null;
}
async function fetchServedParts(workBase, onPart, o = {}) {
  let opened = false;
  const openings = () => {
    if (opened) return;
    opened = true;
    o.onOpenings?.();
  };
  const r = await fetchAll(workBase, onPart, o, openings);
  openings();
  return r;
}
async function fetchAll(workBase, onPart, o, openings) {
  const r = { listed: false, total: 0, got: /* @__PURE__ */ new Set(), fromKept: 0, fetchedBytes: 0, keptBytes: 0, keptHere: true, failed: [], begunEarly: /* @__PURE__ */ new Set() };
  const get = o.fetch ?? fetch;
  const signal = o.signal;
  const asked = signal ? { signal } : {};
  const halt = () => {
    if (signal?.aborted) throw signal.reason ?? new Error("aborted");
  };
  const base = new URL(workBase, globalThis.location?.href ?? "http://localhost/");
  if (signal?.aborted) return r;
  const list = await (o.list ?? askServedList(workBase, { fetch: get, ...asked }));
  if (!list || signal?.aborted) return r;
  const parts = o.kind ? list.parts.filter((p) => (p.kind ?? "singer") === o.kind) : list.parts;
  r.listed = true;
  r.total = parts.length;
  const tell = () => o.onEach?.({ ...r, got: new Set(r.got), failed: [...r.failed], begunEarly: new Set(r.begunEarly) });
  const taker = typeof onPart === "function" ? null : onPart;
  const samplesTo = typeof onPart === "function" ? onPart : null;
  const left = [];
  for (const p of parts) {
    const kept = await recall(`served:${p.sha256}`);
    if (signal?.aborted) return r;
    if (kept && kept.codec === "webm") {
      try {
        if (taker) {
          const held = await heldOf(new Uint8Array(kept.data), kept.data.byteLength, true);
          if (!held) throw new Error("won't decode here");
          if (signal?.aborted) return r;
          taker.usePart(p.singer, held);
        } else {
          const samples = await decode(kept.data);
          if (signal?.aborted) return r;
          samplesTo(p.singer, samples, 48e3);
        }
        r.got.add(p.singer);
        r.fromKept++;
        r.keptBytes += kept.data.byteLength;
        tell();
        continue;
      } catch {
      }
    }
    left.push(p);
  }
  const begun = parts.filter((p) => r.got.has(p.singer));
  const sections = new Set(left.map((p) => p.section)).size;
  const atOnce = Math.max(1, o.atOnce ?? Math.min(SERVED_AT_ONCE_MOST, Math.max(SERVED_AT_ONCE, sections)));
  const round = Math.min(atOnce, left.length);
  const first = /* @__PURE__ */ new Set();
  const heard = /* @__PURE__ */ new Set();
  const heardFrom = (singer) => {
    if (!first.has(singer) || heard.has(singer)) return;
    heard.add(singer);
    if (heard.size === round) openings();
  };
  if (!round) openings();
  const one = async () => {
    for (; ; ) {
      if (signal?.aborted) return;
      const p = nextPart(left, begun, o.distance);
      if (!p) return;
      left.splice(left.indexOf(p), 1);
      begun.push(p);
      if (first.size < round) first.add(p.singer);
      try {
        const res = await get(new URL(p.file, base).href, asked);
        if (!res.ok) throw new Error(`the world answered ${res.status}`);
        const pieces = p.pieces;
        const opened = () => {
          r.begunEarly.add(p.singer);
          heardFrom(p.singer);
          tell();
        };
        let held = null;
        let holding = Promise.resolve();
        const toPlayer = (file, checked) => {
          holding = holding.then(async () => {
            if (signal?.aborted) return;
            if (held instanceof WebmPart) return held.grow(checked, false);
            if (held) return;
            held = await heldOf(file, checked, false);
            if (!held || signal?.aborted) return;
            taker.usePart(p.singer, held);
            opened();
          });
        };
        const toFunction = samplesTo ? openingsDecoded((samples) => {
          if (signal?.aborted) return;
          samplesTo(p.singer, samples, 48e3, true);
          opened();
        }) : null;
        const bytes = pieces && pieces.length > 1 && res.body && decodesSoFar ? await readInPieces(res, { ...p, pieces }, taker ? toPlayer : toFunction.told) : new Uint8Array(await res.arrayBuffer());
        toFunction?.whole();
        if (bytes.byteLength !== p.bytes || await sha256(bytes) !== p.sha256) throw new Error("not the file its pin names");
        let frames = 0;
        if (taker) {
          await holding;
          halt();
          const was = held;
          if (was instanceof WebmPart) was.grow(p.bytes, true);
          else {
            held = await heldOf(bytes, p.bytes, true);
            if (!held) throw new Error("won't decode here");
          }
          halt();
          taker.usePart(p.singer, held);
        } else {
          const samples = await decode(bytes.buffer);
          halt();
          frames = samples.length;
          samplesTo(p.singer, samples, 48e3);
        }
        heardFrom(p.singer);
        r.got.add(p.singer);
        r.fetchedBytes += bytes.byteLength;
        const ok = await keep(`served:${p.sha256}`, { codec: "webm", rate: 48e3, frames, data: bytes.buffer });
        r.keptHere &&= ok;
        if (ok) r.keptBytes += bytes.byteLength;
      } catch (e) {
        if (signal?.aborted) return;
        r.failed.push({ singer: p.singer, why: e instanceof Error ? e.message : String(e) });
        heardFrom(p.singer);
      }
      tell();
    }
  };
  await Promise.all(Array.from({ length: atOnce }, one));
  return r;
}

// packages/sdk/src/music-make-instruments.ts
function toMono(stereo) {
  const out = new Float32Array(stereo.length >> 1);
  for (let i = 0; i < out.length; i++) out[i] = 0.5 * (stereo[2 * i] + stereo[2 * i + 1]);
  return out;
}
async function makeInstrumentParts(from, onPart, o = {}) {
  const base = from.library.replace(/[^/]*$/, "");
  const [lib, pool, store] = await Promise.all([
    import(
      /* @vite-ignore */
      from.library
    ),
    import(
      /* @vite-ignore */
      `${base}pool.js`
    ),
    import(
      /* @vite-ignore */
      `${base}store.js`
    )
  ]);
  const r = await lib.Renderer.open({ workBase: from.workBase, engineBase: from.engineBase, store: await store.StemStore.open({ memory: true }) });
  if (!r.orchParts.length || !r.events) return 0;
  const ctx = r._ctx(void 0, r.orchParts.map((p) => p.id));
  const workerPool = new pool.WorkerPool(1);
  let bytes = 0;
  try {
    for (const p of r.orchParts) {
      if (o.skip?.has(p.id)) continue;
      const key = ctx.K.orch[p.id];
      const kept = await recall(key);
      if (kept) {
        const { samples, rate } = await expand(kept);
        onPart(p.id, samples, rate);
        bytes += keptBytes(kept);
        continue;
      }
      const [wasm, sf2s] = await Promise.all([r._fluidWasm(), Promise.all(p.instruments.map((i) => r._sf2(i)))]);
      const ev = r.events.parts[p.evIndex];
      const res = await workerPool.run("fluid", (meta) => {
        meta.sent = meta.sent ?? /* @__PURE__ */ new Set();
        const sf2 = {};
        p.instruments.forEach((i, k) => {
          if (!meta.sent.has(i)) {
            sf2[i] = sf2s[k];
            meta.sent.add(i);
          }
        });
        const msg = { engineJs: r.engineBase + r.engines.fluidsynth.js, sf2, instruments: p.instruments, events: ev.events, nFrames: r.events.n_frames, rate: r.rate, synth: r.render.orchestra?.synth ?? {} };
        if (!meta.init) {
          msg.wasm = wasm;
          meta.init = true;
        }
        return { msg };
      });
      const mono = toMono(res.stem);
      onPart(p.id, mono, r.rate);
      const small = await compress(mono, r.rate);
      if (await keep(key, small)) bytes += keptBytes(small);
    }
  } finally {
    workerPool.cancel();
  }
  return bytes;
}

// packages/sdk/src/music-make-parts.ts
async function handMade(to, id, samples, rate, signal) {
  to.usePart(id, new SamplesPart(samples, rate));
  const { held, kept } = await holdMade(samples, rate);
  if (!signal?.aborted) to.usePart(id, held);
  return kept;
}
var WORKERS_DEFAULT = 2;
var WORKERS_MOST = 4;
async function makeSingerParts(from, onPart, onProgress = () => {
}, o = {}) {
  const signal = o.signal;
  const halt = () => {
    if (signal?.aborted) throw signal.reason ?? new Error("aborted");
  };
  halt();
  const state = { made: 0, total: 0, fromKept: 0, fromWorld: 0, keptBytes: 0, fetchedBytes: 0, codec: null, keptHere: true };
  const tell = () => onProgress({ ...state });
  if (from.served === false) o.onOpenings?.();
  const served = from.served === false ? null : await fetchServedParts(from.workBase, onPart, {
    kind: "singer",
    ...o.onOpenings ? { onOpenings: o.onOpenings } : {},
    ...from.distance ? { distance: from.distance } : {},
    ...from.servedList ? { list: from.servedList } : {},
    ...signal ? { signal } : {},
    onEach: (r2) => {
      Object.assign(state, { made: r2.got.size, total: Math.max(state.total, r2.total), fromWorld: r2.got.size, keptBytes: r2.keptBytes, fetchedBytes: r2.fetchedBytes, codec: r2.got.size ? "webm" : state.codec, keptHere: r2.keptHere });
      tell();
    }
  });
  halt();
  const got = served?.got ?? /* @__PURE__ */ new Set();
  if (served?.listed && served.total > 0 && !served.failed.length && got.size === served.total) return;
  await o.beforeMaking?.();
  halt();
  const base = from.library.replace(/[^/]*$/, "");
  const [lib, core, pool, store] = await Promise.all([
    import(
      /* @vite-ignore */
      from.library
    ),
    import(
      /* @vite-ignore */
      `${base}core.js`
    ),
    import(
      /* @vite-ignore */
      `${base}pool.js`
    ),
    import(
      /* @vite-ignore */
      `${base}store.js`
    )
  ]);
  halt();
  const r = await lib.Renderer.open({ workBase: from.workBase, engineBase: from.engineBase, store: await store.StemStore.open({ memory: true }) });
  halt();
  const ids = r.choirParts.map((p) => p.id);
  const ctx = r._ctx(void 0, ids);
  const all = sectionsFirst(r.choirParts).map(({ part, singer }) => ({ s: singer, voice: part.voice }));
  const singers = all.filter((x) => !got.has(x.s.id));
  const threads = globalThis.navigator?.hardwareConcurrency ?? 2;
  const budget = () => {
    const asked = typeof from.workers === "function" ? from.workers() : from.workers ?? WORKERS_DEFAULT;
    return Math.max(0, Math.min(WORKERS_MOST, threads - 1, Math.floor(asked)));
  };
  state.total = all.length;
  const todo = [];
  for (const one of singers) {
    const kept = await recall(ctx.K.singer[one.s.id]);
    halt();
    if (!kept) {
      todo.push(one);
      continue;
    }
    if (typeof onPart === "function") {
      const { samples, rate } = await expand(kept);
      halt();
      onPart(one.s.id, samples, rate);
    } else onPart.usePart(one.s.id, heldFromKept(kept));
    Object.assign(state, { made: state.made + 1, fromKept: state.fromKept + 1, keptBytes: state.keptBytes + keptBytes(kept), codec: kept.codec });
    tell();
  }
  tell();
  if (!todo.length) return;
  const mod = await r._chimeraModule();
  halt();
  const workerPool = new pool.WorkerPool(Math.max(1, Math.min(WORKERS_MOST, threads - 1)));
  try {
    await inOrder(todo, budget, async ({ s, voice }) => {
      halt();
      const inp = await r._input(s);
      halt();
      const jsonText = core.applyOverrides(inp.text, inp.json, ctx.voice);
      const res = await workerPool.run("chimera", (wm) => {
        const msg = { jsonText, voice };
        if (!wm.module) {
          msg.module = mod;
          wm.module = true;
        }
        return { msg };
      });
      halt();
      let kept;
      if (typeof onPart === "function") {
        onPart(s.id, res.samples, res.rate);
        state.made++;
        tell();
        kept = await compress(res.samples, res.rate);
      } else {
        const made = handMade(onPart, s.id, res.samples, res.rate, signal);
        state.made++;
        tell();
        kept = await made;
      }
      halt();
      const ok = await keep(ctx.K.singer[s.id], kept);
      state.keptHere &&= ok;
      if (ok) state.keptBytes += keptBytes(kept);
      state.codec = kept.codec;
      tell();
    }, signal);
  } finally {
    workerPool.cancel();
  }
}
async function makeParts(from, onPart, onProgress = () => {
}, o = {}) {
  const signal = o.signal;
  let singers = { made: 0, total: 0, fromKept: 0, fromWorld: 0, keptBytes: 0, fetchedBytes: 0, codec: null, keptHere: true };
  const players = { made: 0, total: from.instruments?.length ?? 0 };
  const tell = () => onProgress({ ...singers, players: { ...players } });
  const had = /* @__PURE__ */ new Set();
  const got = (id) => {
    had.add(id);
    players.made = had.size;
    players.total = Math.max(players.total, had.size);
    tell();
  };
  const take = typeof onPart === "function" ? (id, samples, rate, early) => {
    if (had.has(id)) return;
    if (early) return onPart(id, samples, rate, true);
    onPart(id, samples, rate);
    got(id);
  } : {
    usePart: (id, part) => {
      if (had.has(id)) return false;
      const ok = onPart.usePart(id, part);
      if (part.whole) got(id);
      return ok;
    }
  };
  const made = (id, samples, rate) => {
    if (had.has(id) || signal?.aborted) return;
    got(id);
    if (typeof onPart === "function") onPart(id, samples, rate);
    else void handMade(onPart, id, samples, rate);
  };
  let failed = null;
  let playing = null;
  const play = () => playing ??= (async () => {
    if (from.instruments !== void 0 && !from.instruments.length || signal?.aborted) return;
    const served = from.served === false ? null : await fetchServedParts(from.workBase, take, { kind: "instrument", ...from.servedList ? { list: from.servedList } : {}, ...signal ? { signal } : {} });
    if (signal?.aborted) return;
    if (served) players.total = Math.max(players.total, served.total);
    const all = from.instruments ? from.instruments.every((id) => had.has(id)) : !!served?.listed && served.total > 0 && !served.failed.length && had.size === served.total;
    if (!all) {
      try {
        await makeInstrumentParts({ library: from.library, engineBase: from.engineBase, workBase: from.workBase }, made, { skip: had });
      } catch (e) {
        failed = e;
      }
    }
    tell();
  })();
  try {
    await makeSingerParts(
      from,
      onPart,
      (p) => {
        singers = p;
        tell();
      },
      { onOpenings: () => void play(), beforeMaking: play, ...signal ? { signal } : {} }
    );
  } finally {
    await play();
  }
  if (signal?.aborted) throw signal.reason ?? new Error("aborted");
  if (failed) throw failed;
}
function sectionsFirst(parts) {
  const out = [];
  const most = Math.max(0, ...parts.map((p) => p.singerList.length));
  for (let i = 0; i < most; i++) for (const part of parts) if (i < part.singerList.length) out.push({ part, singer: part.singerList[i] });
  return out;
}
function inOrder(jobs, budget, make, signal) {
  return new Promise((done, fail) => {
    let next = 0;
    let running = 0;
    let failed = false;
    let waiting = null;
    const stop = () => {
      if (failed) return;
      failed = true;
      if (waiting) clearTimeout(waiting);
      fail(signal.reason ?? new Error("aborted"));
    };
    if (signal?.aborted) return stop();
    signal?.addEventListener("abort", stop, { once: true });
    const pump = () => {
      if (failed) return;
      while (next < jobs.length && running < budget()) {
        const job = jobs[next++];
        running++;
        make(job).then(
          () => {
            running--;
            pump();
          },
          (e) => {
            if (failed) return;
            failed = true;
            if (waiting) clearTimeout(waiting);
            signal?.removeEventListener("abort", stop);
            fail(e);
          }
        );
      }
      if (next >= jobs.length) {
        if (!running) {
          signal?.removeEventListener("abort", stop);
          done();
        }
        return;
      }
      if (!waiting) {
        waiting = setTimeout(() => {
          waiting = null;
          pump();
        }, 500);
      }
    };
    pump();
  });
}

// packages/sdk/src/music-jukebox.ts
import * as THREE7 from "three";

// packages/sdk/src/music-programme.ts
var MUSIC_EVENTS = ["music.generating", "music.ready", "music.begun", "music.ended", "music.waiting", "music.interval", "music.finished"];
var MUSIC_CALLS = ["music.next"];
var HOST_LINES = { interval: "Thank you. We will be back in a moment.", waiting: "We will be back in a moment.", finished: "That is the end of our programme. Thank you for listening." };
var ProgrammeRunner = class {
  /**
   * `pick`, where a world chooses what comes next itself (a jukebox, `music-jukebox.ts`): given the works ready now, in
   * the programme's order, the one to begin, or null to wait. Works are then played again as often as they are picked,
   * and the programme never finishes.
   */
  constructor(programme, o) {
    this.programme = programme;
    this.o = o;
    this.entries = programme.works.map((id) => ({ id, ready: false, played: false }));
  }
  programme;
  o;
  entries;
  listeners = [];
  /** The work playing now, if any. */
  playing = null;
  /** Hear each event as it happens (a host does). Returns how to stop. */
  listen(fn) {
    this.listeners.push(fn);
    return () => {
      const i = this.listeners.indexOf(fn);
      if (i >= 0) this.listeners.splice(i, 1);
    };
  }
  /** Raise an event: to `happen`, then to each listener. */
  raise(e) {
    this.o.happen?.(e);
    for (const fn of [...this.listeners]) fn(e);
  }
  /** A work's parts: the share made (0 to 1). At 1 it is ready. */
  progress(work, share) {
    const e = this.entries.find((x) => x.id === work);
    if (!e || e.ready) return;
    this.raise({ name: "music.generating", who: work, value: Math.round(share * 100) });
    if (share >= 1) {
      e.ready = true;
      this.raise({ name: "music.ready", who: work });
    }
  }
  /** The call `music.next`: begin the first work in order that is ready and not yet played. */
  next() {
    if (this.playing) return;
    if (this.o.pick) {
      const chosen = this.o.pick(this.entries.filter((x) => x.ready).map((x) => x.id));
      if (chosen && this.play(chosen)) return;
      this.raise({ name: "music.waiting" });
      return;
    }
    const e = this.entries.find((x) => x.ready && !x.played);
    if (e) {
      this.playing = e.id;
      e.played = true;
      this.o.begin(e.id);
      this.raise({ name: "music.begun", who: e.id });
      return;
    }
    if (this.entries.every((x) => x.played)) {
      if (this.programme.loop && this.entries.length) {
        for (const x of this.entries) x.played = false;
        return this.next();
      }
      this.raise({ name: "music.finished" });
      return;
    }
    this.raise({ name: "music.waiting" });
  }
  /** Whether a work's parts are all made. */
  isReady(work) {
    return this.entries.some((x) => x.id === work && x.ready);
  }
  /** Begin this work now, whatever the order: a work of the programme, ready, while nothing plays. Whether it began. */
  play(work) {
    const e = this.entries.find((x) => x.id === work);
    if (this.playing || !e || !e.ready) return false;
    this.playing = e.id;
    e.played = true;
    this.o.begin(e.id);
    this.raise({ name: "music.begun", who: e.id });
    return true;
  }
  /** The playing work has ended. */
  ended() {
    if (!this.playing) return;
    const who = this.playing;
    this.playing = null;
    this.raise({ name: "music.ended", who });
  }
  /** What each work is: for a programme board. */
  get board() {
    return this.entries.map((e) => ({ ...e, playing: e.id === this.playing }));
  }
};
function hostProgramme(runner, o = {}) {
  const lines = { ...HOST_LINES, ...runner.programme.lines, ...o.lines };
  const interval = Math.max(0, o.intervalSec ?? runner.programme.interval ?? 8) * 1e3;
  let waiting = false;
  let timer = null;
  let line = null;
  let disposed = false;
  const later = [];
  const shown = hostLine();
  const say = (text) => {
    line = text;
    shown.say(text);
  };
  const after = (ms, fn) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      timer = null;
      if (!disposed) fn();
    }, ms);
  };
  const stop = runner.listen((e) => {
    if (disposed) return;
    if (o.onEvent?.(e) === "mine") return;
    switch (e.name) {
      case "music.begun":
        waiting = false;
        say(null);
        break;
      case "music.ended": {
        const words = (LINGER + 0.4) * 1e3;
        const said = setTimeout(() => !disposed && !runner.playing && say(lines.interval), Math.min(words, interval));
        later.push(said);
        after(interval, () => runner.raise({ name: "music.interval" }));
        break;
      }
      case "music.waiting":
        waiting = true;
        say(lines.waiting);
        after(interval, () => runner.raise({ name: "music.interval" }));
        break;
      case "music.interval":
        runner.next();
        break;
      case "music.ready":
        if (waiting && !runner.playing) {
          waiting = false;
          if (timer) clearTimeout(timer);
          timer = null;
          runner.next();
        }
        break;
      case "music.finished":
        say(lines.finished);
        break;
    }
  });
  return {
    begin() {
      if (!disposed) runner.next();
    },
    get line() {
      return line;
    },
    update(view) {
      shown.update(view);
    },
    dispose() {
      disposed = true;
      if (timer) clearTimeout(timer);
      for (const t of later) clearTimeout(t);
      stop();
      shown.dispose();
    }
  };
}
function hostLine() {
  if (typeof document === "undefined") return { say() {
  }, update() {
  }, dispose() {
  } };
  const box = document.createElement("div");
  box.setAttribute("role", "status");
  box.setAttribute("aria-live", "polite");
  Object.assign(box.style, CAPTION_BOX, { transition: "opacity 0.4s linear", visibility: "hidden" });
  document.body.append(box);
  let text = null;
  let xr = false;
  const scene = new InSceneCaption(() => ({
    strength: text ? 1 : 0,
    now: text ? { line: { words: [], start: 0, end: 0 }, words: text.split(" ").map((w) => ({ text: w, state: "sung", through: 1 })) } : null
  }));
  const show = () => {
    const on = !!text && !xr;
    box.style.opacity = on ? "1" : "0";
    box.style.visibility = on ? "visible" : "hidden";
  };
  return {
    say(t) {
      text = t;
      if (t) box.textContent = t;
      show();
    },
    update(view) {
      xr = !!view;
      scene.into(view ? view.root : null);
      show();
    },
    dispose() {
      box.remove();
      scene.dispose();
    }
  };
}

// packages/sdk/src/music-jukebox.ts
var JUKE = {
  /** How far ahead the host sets a work's start, so its word reaches everyone before it begins. */
  leadMs: 1500,
  /**
   * How long a visitor just come into a room listens before choosing as its host: long enough for the channels to
   * those already there to open (a second or two here). One opening later still is followed as soon as it does.
   */
  settleMs: 3e3,
  /** How many the board shows next: the queue's first, then the music's own choices. The menu lists the whole queue. */
  shown: 3,
  /** The longest word the room carries. */
  longest: 200,
  /** How many times a member asks the host's time on choosing a host, how far apart, and then how often. */
  pings: 3,
  pingApartMs: 100,
  pingEveryMs: 2e4,
  /** How many answers a member keeps (the one that came back soonest is its reading), and the longest round trip taken. */
  pongsKept: 8,
  longestTripMs: 5e3,
  /**
   * How long a member holds the host's word for its first answers (all of the first few: one round trip can be slow one
   * way, and the work is begun by what is read then), at most.
   */
  holdForTimeMs: 1e3
};
var WORK = /^[a-z0-9-]{3,120}$/;
var SECONDS = /^\d{1,12}$/;
var MS = /^\d{1,15}$/;
function jukePing(sent) {
  return `juke:ping:${Math.max(0, Math.floor(sent))}`;
}
function jukePong(sent, host) {
  return `juke:pong:${Math.max(0, Math.floor(sent))}:${Math.max(0, Math.floor(host))}`;
}
function jukeHere(since, ask) {
  return `juke:here:${Math.max(0, Math.floor(since))}:${ask ? `${ask.work}@${Math.floor(ask.at)}` : ""}`;
}
function jukeNow(work, start, next = []) {
  let out = `juke:now:${work}@${Math.floor(start)}`;
  let sep = ";";
  for (const w of next) {
    if (out.length + sep.length + w.length > JUKE.longest) break;
    out += sep + w;
    sep = ",";
  }
  return out;
}
function readJukeWord(said) {
  if (typeof said !== "string" || said.length > JUKE.longest) return null;
  let m = /^juke:here:([^:]*):(.*)$/.exec(said);
  if (m) {
    if (!SECONDS.test(m[1])) return null;
    if (!m[2]) return { t: "here", since: Number(m[1]), ask: null };
    const a = /^([^@]+)@([^@]+)$/.exec(m[2]);
    if (!a || !WORK.test(a[1]) || !MS.test(a[2])) return null;
    return { t: "here", since: Number(m[1]), ask: { work: a[1], at: Number(a[2]) } };
  }
  m = /^juke:ping:(\d+)$/.exec(said);
  if (m) return MS.test(m[1]) ? { t: "ping", sent: Number(m[1]) } : null;
  m = /^juke:pong:(\d+):(\d+)$/.exec(said);
  if (m) return MS.test(m[1]) && MS.test(m[2]) ? { t: "pong", sent: Number(m[1]), host: Number(m[2]) } : null;
  m = /^juke:now:([^@]+)@(\d+)(?:;(.*))?$/.exec(said);
  if (m) {
    if (!WORK.test(m[1]) || !MS.test(m[2])) return null;
    const next = m[3] ? m[3].split(",") : [];
    if (next.some((w) => !WORK.test(w))) return null;
    return { t: "now", work: m[1], start: Number(m[2]), next };
  }
  return null;
}
function jukeboxHost(members) {
  let best = null;
  for (const m of members) if (!best || m.since < best.since || m.since === best.since && m.key < best.key) best = m;
  return best?.key ?? null;
}
function jukeboxQueue(asks, lastStart, works) {
  const by = /* @__PURE__ */ new Map();
  for (const { key, ask } of asks) {
    if (!ask || !works.includes(ask.work) || ask.at <= (lastStart.get(ask.work) ?? -Infinity)) continue;
    const q = by.get(ask.work) ?? { work: ask.work, at: ask.at, askers: [] };
    q.at = Math.min(q.at, ask.at);
    q.askers.push({ key, at: ask.at });
    by.set(ask.work, q);
  }
  return [...by.values()].sort((a, b) => a.at - b.at || (a.work < b.work ? -1 : 1)).map((q) => ({ work: q.work, at: q.at, askers: q.askers.sort((a, b) => a.at - b.at || (a.key < b.key ? -1 : 1)).map((x) => x.key) }));
}
function jukeboxPick(queue, ready, lastStart, works) {
  for (const q of queue) if (ready.includes(q.work)) return q.work;
  let best = null;
  for (const w of works) {
    if (!ready.includes(w)) continue;
    if (best === null || (lastStart.get(w) ?? -Infinity) < (lastStart.get(best) ?? -Infinity)) best = w;
  }
  return best;
}
function jukeboxChoices(works, lastStart, leave, ready) {
  const out = new Set(leave);
  const when = (w) => lastStart.get(w) ?? -Infinity;
  const left = works.filter((w) => !out.has(w));
  const oldest = (a, b) => when(a) < when(b) ? -1 : when(a) > when(b) ? 1 : 0;
  return [...left.filter((w) => ready.includes(w)).sort(oldest), ...left.filter((w) => !ready.includes(w)).sort(oldest)];
}
function roomJukeboxChannel(room) {
  return {
    me: () => room.self.pubkey,
    since: () => room.joinedSince,
    send: (word, to, o) => room.tellJuke(word, to, o),
    members: () => room.members,
    listen(o) {
      const offs = [room.on("juke", (m, said) => o.heard(m.pubkey, said)), room.on("member", (m) => o.came(m.pubkey)), room.on("leave", (m) => o.gone(m.pubkey))];
      return () => offs.forEach((off) => off());
    }
  };
}
var Jukebox = class {
  constructor(programme, o) {
    this.programme = programme;
    this.o = o;
    this.clock = o.now ?? (() => Date.now());
    this.works = programme.works;
    this.runner = new ProgrammeRunner(programme, {
      begin: (work) => this.beginNow(work),
      pick: (ready) => this.pick(ready)
    });
    this.host = hostProgramme(this.runner, {
      lines: o.lines,
      intervalSec: o.intervalSec,
      onEvent: (e) => {
        if (o.onEvent?.(e) === "mine") return "mine";
        if ((e.name === "music.interval" || e.name === "music.waiting") && !this.leading()) return "mine";
        if (e.name === "music.begun" || e.name === "music.ended") this.changed();
      }
    });
  }
  programme;
  o;
  runner;
  host;
  channel = null;
  unlisten = null;
  members = /* @__PURE__ */ new Map();
  /** Each member's last `now`, so a newly chosen host's word is followed at once. */
  nowOf = /* @__PURE__ */ new Map();
  lastStart = /* @__PURE__ */ new Map();
  mine = null;
  /** What plays, or is about to, and when it begins. */
  current = null;
  hostNext = [];
  startTimer = null;
  timers = /* @__PURE__ */ new Set();
  settledAt = 0;
  wasLeading = false;
  begun = false;
  disposed = false;
  changeFns = [];
  clock;
  works;
  /** The host whose time this member reads (null: it hosts, or is alone), and what it has heard of it. */
  timeOf = null;
  timeRound = 0;
  pongs = [];
  asked = /* @__PURE__ */ new Set();
  /** The host's clock less this one's, in milliseconds, by its quickest answer; null before the first. */
  offsetMs = null;
  /** The host gave no answer in time (an older kit): its word is followed at once, by this member's own clock. */
  unanswered = false;
  /** The first few answers are in (or the time to wait for them is up): the host's word is followed at once. */
  settledTime = false;
  /** The host's word, held for a first answer. */
  held = null;
  /** The room, or null out of one (the visitor alone is their own host). Again whenever the room changes. */
  setChannel(channel) {
    this.unlisten?.();
    this.unlisten = null;
    this.channel = channel;
    this.members.clear();
    this.nowOf.clear();
    this.timeOf = null;
    this.timeRound++;
    this.offsetMs = null;
    this.pongs = [];
    this.asked.clear();
    this.held = null;
    this.settledAt = this.clock() + (channel ? JUKE.settleMs : 0);
    if (channel) {
      this.unlisten = channel.listen({
        heard: (from, said) => this.heard(from, said),
        came: (key) => this.came(key),
        gone: (key) => this.gone(key)
      });
      channel.send(this.hereWord());
    }
    if (this.settledAt > this.clock()) this.later(JUKE.settleMs, () => this.elect());
    else this.elect();
    this.changed();
  }
  /** Begin: the host chooses at once (alone) or once it has listened to the room; anyone else waits for its word. */
  begin() {
    this.begun = true;
    this.elect();
  }
  /** A work's parts: the share made (0 to 1), as `ProgrammeRunner.progress`. */
  progress(work, share) {
    this.runner.progress(work, share);
    if (share >= 1 && this.current?.work === work && !this.runner.playing) this.runner.play(work);
  }
  /** The playing work has ended. */
  ended() {
    this.runner.ended();
  }
  /** Ask for a work to be played next, or take the ask back (null). One ask each: a new one takes the last's place. */
  ask(work) {
    if (work !== null && !this.works.includes(work)) return;
    if ((this.mine?.work ?? null) === work) return;
    this.mine = work === null ? null : { work, at: this.clock() };
    this.channel?.send(this.hereWord());
    this.changed();
    if (this.leading() && !this.runner.playing && !this.current && this.begun) this.runner.next();
  }
  /** Be told when what plays, the queue or the host changed. Returns how to stop. */
  onChange(fn) {
    this.changeFns.push(fn);
    return () => {
      const i = this.changeFns.indexOf(fn);
      if (i >= 0) this.changeFns.splice(i, 1);
    };
  }
  /** Whether this visitor chooses for the room now. */
  get hosting() {
    return this.leading();
  }
  /**
   * Where `work` is now by the room's time (the host's clock, as this member reads it), in seconds; null unless it is
   * the one playing here. For a performer kept to the room (`Choir.start(…, { keep })`): it follows each new reading.
   */
  position(work) {
    const c = this.current;
    if (!c || c.work !== work || this.runner.playing !== work) return null;
    return (this.roomNow() - c.start) / 1e3;
  }
  /**
   * The host's time as this member reads it: its clock less this one's (ms; 0 hosting or alone), the round trip of the
   * answer that says so, and whether the host has answered at all (null: nothing to read).
   */
  get time() {
    if (this.timeOf === null) return this.channel ? { offsetMs: 0, tripMs: null, answered: true } : null;
    const best = this.pongs.length ? this.pongs.reduce((a, b) => b.trip < a.trip ? b : a) : null;
    return { offsetMs: this.offsetMs ?? 0, tripMs: best?.trip ?? null, answered: this.offsetMs !== null };
  }
  /** What plays, what comes next, and this visitor's own ask. */
  get board() {
    const titled = (q) => ({ work: q.work, title: this.titleOf(q.work), askedBy: q.askers.map((k) => this.nameOf(k)), chosen: "asked" });
    const queue = this.queue().map(titled);
    const leave = new Set(queue.map((q) => q.work));
    const playing = this.current?.work ?? this.runner.playing;
    if (playing) leave.add(playing);
    const said = this.leading() ? [] : this.hostNext.filter((w) => !leave.has(w));
    const music = said.length ? said : this.choices(leave);
    const next = [...queue, ...music.map((w) => ({ work: w, title: this.titleOf(w), askedBy: [], chosen: "music" }))].slice(0, JUKE.shown);
    return {
      now: this.runner.playing ? { work: this.runner.playing, title: this.titleOf(this.runner.playing) } : null,
      next,
      queue,
      mine: this.mine && this.mine.at > (this.lastStart.get(this.mine.work) ?? -Infinity) ? this.mine.work : null
    };
  }
  titleOf(work) {
    return this.o.titles?.[work] ?? work;
  }
  dispose() {
    this.disposed = true;
    this.timeRound++;
    this.unlisten?.();
    if (this.startTimer) clearTimeout(this.startTimer);
    for (const t of this.timers) clearTimeout(t);
    this.host.dispose();
  }
  // ---
  me() {
    return this.channel?.me() ?? "";
  }
  mySince() {
    return this.channel?.since() ?? 0;
  }
  hereWord() {
    return jukeHere(this.mySince(), this.mine);
  }
  nameOf(key) {
    if (key === this.me()) return "you";
    const name = this.channel?.members().find((m) => m.pubkey === key)?.name ?? "someone";
    return name.length > 24 ? `${name.slice(0, 23)}\u2026` : name;
  }
  queue() {
    const asks = [...this.members].map(([key, m]) => ({ key, ask: m.ask }));
    asks.push({ key: this.me(), ask: this.mine });
    return jukeboxQueue(asks, this.lastStart, this.works);
  }
  /** What the music would choose next, by the rule, leaving out `leave`. */
  choices(leave) {
    return jukeboxChoices(this.works, this.lastStart, leave, this.works.filter((w) => this.runner.isReady(w)));
  }
  /** The host's next few, for its word: the queue, then the music's own choices after `work`. */
  nextWords(work) {
    const asked = this.queue().map((q) => q.work);
    return [...asked, ...this.choices([...asked, work])];
  }
  electedHost() {
    const all = [...this.members].map(([key, m]) => ({ key, since: m.since }));
    all.push({ key: this.me(), since: this.mySince() });
    return jukeboxHost(all) ?? this.me();
  }
  /** Now by the room's time: the host's clock, as this member reads it. */
  roomNow() {
    return this.clock() + (this.timeOf !== null && this.offsetMs !== null ? this.offsetMs : 0);
  }
  /**
   * The host whose time to read: on choosing another, everything heard of the last is let go, and its time is asked a
   * few times and then every `pingEveryMs`, each to it alone and said once.
   */
  watchTime() {
    const host = this.channel && !this.leading() && this.electedHost() !== this.me() ? this.electedHost() : null;
    if (host === this.timeOf) return;
    this.timeOf = host;
    this.pongs = [];
    this.asked.clear();
    this.offsetMs = null;
    this.unanswered = false;
    this.settledTime = false;
    const round = ++this.timeRound;
    if (host === null) {
      this.release();
      return;
    }
    const ask = () => {
      if (round !== this.timeRound) return;
      const t = Math.floor(this.clock());
      this.asked.add(t);
      if (this.asked.size > JUKE.pongsKept * 2) this.asked.delete(this.asked.values().next().value);
      this.channel?.send(jukePing(t), host, { once: true });
    };
    for (let i = 0; i < JUKE.pings; i++) this.later(i * JUKE.pingApartMs, ask);
    const every = () => {
      if (round !== this.timeRound) return;
      ask();
      this.later(JUKE.pingEveryMs, every);
    };
    this.later(JUKE.pingEveryMs, every);
    this.later(JUKE.holdForTimeMs, () => {
      if (round !== this.timeRound) return;
      if (this.offsetMs === null) this.unanswered = true;
      this.settledTime = true;
      this.release();
    });
  }
  /** The host's word: followed now, or held for a first reading of its time (`holdForTimeMs` at most). */
  followSoon(w) {
    if (this.timeOf !== null && !this.settledTime) {
      this.held = w;
      return;
    }
    this.held = null;
    this.follow(w);
  }
  /** A held word followed, if it is still the host's last. */
  release() {
    const w = this.held;
    this.held = null;
    if (w && !this.leading() && this.nowOf.get(this.electedHost()) === w) this.follow(w);
  }
  leading() {
    if (!this.channel) return true;
    return this.electedHost() === this.me() && this.clock() >= this.settledAt;
  }
  /** Who hosts now: a newly chosen host follows on; anyone else follows the host's last word. */
  elect() {
    if (this.disposed) return;
    const lead = this.leading();
    const became = lead && !this.wasLeading;
    this.wasLeading = lead;
    this.watchTime();
    if (!lead) {
      const word = this.nowOf.get(this.electedHost());
      if (word) this.followSoon(word);
    } else if (this.begun && !this.runner.playing && (!this.current || became)) {
      if (this.current && !this.runner.playing) this.current = null;
      this.runner.next();
    } else if (became && this.current && this.runner.playing === this.current.work) {
      const c = this.current;
      this.channel?.send(jukeNow(c.work, c.start, this.nextWords(c.work)));
    }
    this.changed();
  }
  heard(from, said) {
    const w = readJukeWord(said);
    if (!w || this.disposed) return;
    if (w.t === "ping") {
      this.channel?.send(jukePong(w.sent, this.clock()), from, { once: true });
      return;
    }
    if (w.t === "pong") {
      if (from !== this.timeOf || !this.asked.delete(w.sent)) return;
      const now = this.clock();
      const trip = now - w.sent;
      if (trip < 0 || trip > JUKE.longestTripMs) return;
      this.pongs.push({ trip, offset: w.host + trip / 2 - now });
      if (this.pongs.length > JUKE.pongsKept) this.pongs.shift();
      this.offsetMs = this.pongs.reduce((a, b) => b.trip < a.trip ? b : a).offset;
      if (!this.settledTime && this.pongs.length >= JUKE.pings) {
        this.settledTime = true;
        this.release();
      }
      return;
    }
    if (w.t === "here") {
      const after = this.channel?.members().find((m) => m.pubkey === from)?.joinedAfterYou;
      const since = after && w.since <= this.mySince() ? this.mySince() + 1 : w.since;
      this.members.set(from, { since, ask: w.ask });
      this.elect();
      return;
    }
    this.nowOf.set(from, w);
    if (!this.members.has(from)) return;
    if (from === this.electedHost() && from !== this.me()) this.followSoon(w);
  }
  came(key) {
    this.later(this.leading() ? 0 : Math.random() * 600, () => this.channel?.send(this.hereWord(), key));
    const c = this.current;
    if (this.leading() && c && (this.runner.playing === c.work || c.start > this.roomNow())) this.channel?.send(jukeNow(c.work, c.start, this.nextWords(c.work)), key);
  }
  gone(key) {
    this.members.delete(key);
    this.nowOf.delete(key);
    this.elect();
  }
  /** The host chose `work` to begin at `start`: every ask for it from before is spent. */
  spend(work, start) {
    this.lastStart.set(work, Math.max(this.lastStart.get(work) ?? -Infinity, start));
  }
  /** The host's pick, at the interval or when something is asked for while nothing plays. */
  pick(ready) {
    if (!this.leading()) return null;
    const work = jukeboxPick(this.queue(), ready, this.lastStart, this.works);
    if (!work) return null;
    const alone = !this.channel || !this.channel.members().length;
    const start = this.clock() + (alone ? 0 : JUKE.leadMs);
    this.spend(work, start);
    this.current = { work, start };
    this.hostNext = [];
    this.channel?.send(jukeNow(work, start, this.nextWords(work)));
    return work;
  }
  /** The host's word: begin that work at its start, or join it where it has got to; stop anything else first. */
  follow(w) {
    this.spend(w.work, w.start);
    this.hostNext = w.next;
    if (this.current && this.current.work === w.work && this.current.start === w.start) return this.changed();
    if (this.startTimer) clearTimeout(this.startTimer);
    this.startTimer = null;
    const was = this.runner.playing;
    if (was) {
      this.o.stop(was);
      this.runner.ended();
    }
    this.current = { work: w.work, start: w.start };
    if (this.runner.isReady(w.work)) this.runner.play(w.work);
    this.changed();
  }
  /** The runner began a work: the performers begin at its start, or now, as far into it as it has got. */
  beginNow(work) {
    const start = this.current?.work === work ? this.current.start : this.roomNow();
    const wait = start - this.roomNow();
    const keep2 = () => this.position(work);
    if (wait > 0) {
      this.startTimer = setTimeout(() => {
        this.startTimer = null;
        if (!this.disposed && this.runner.playing === work) this.o.begin(work, Math.max(0, this.roomNow() - start) / 1e3, keep2);
      }, wait);
    } else this.o.begin(work, Math.max(0, -wait) / 1e3, keep2);
  }
  later(ms, fn) {
    const t = setTimeout(() => {
      this.timers.delete(t);
      if (!this.disposed) fn();
    }, ms);
    this.timers.add(t);
  }
  changed() {
    for (const fn of [...this.changeFns]) {
      try {
        fn();
      } catch (err) {
        console.error("nswp-sdk jukebox listener failed", err);
      }
    }
  }
};
var MENU_LINES = 16;
function jukeboxMenu(juke, controls, o = {}) {
  const section = o.section ?? "jukebox";
  controls.addSection({ id: section, label: "Ask for the next piece", icon: "music", note: "Anyone here may ask for one piece at a time. With nobody asking, the music chooses for itself." });
  const b = () => juke.board;
  controls.add({ id: `${section}-now`, section, kind: "line", icon: "music", label: () => b().now ? `Playing now: ${b().now.title}` : "Nothing is playing just now.", act: () => {
  } });
  for (let i = 0; i < MENU_LINES; i++) {
    controls.add({
      id: `${section}-q${i}`,
      section,
      kind: "line",
      icon: "list",
      hidden: () => !b().queue[i],
      label: () => {
        const q = b().queue[i];
        return q ? `${i + 1}. ${q.title}, asked by ${q.askedBy.join(", ")}` : "";
      },
      act: () => {
      }
    });
  }
  for (const work of juke.programme.works) {
    controls.add({
      id: `${section}-ask-${work}`,
      section,
      icon: "play",
      on: () => b().mine === work,
      label: () => b().mine === work ? `Your ask: ${juke.titleOf(work)}. Press to take it back` : `Ask for ${juke.titleOf(work)}`,
      act: () => juke.ask(b().mine === work ? null : work)
    });
  }
}
var BOARD_READS = { px: 13, tall: 720, fov: 70 };
function boardLetterHeight(readFrom) {
  return readFrom * 2 * Math.tan(BOARD_READS.fov / 2 * Math.PI / 180) * BOARD_READS.px / BOARD_READS.tall;
}
function pixelsAt(em, distance, tall, fov = BOARD_READS.fov) {
  return em / (2 * distance * Math.tan(fov / 2 * Math.PI / 180)) * tall;
}
var LINE = 1.2;
function fitWords(text, width, measure, o) {
  const words = text.split(/\s+/).filter(Boolean);
  const wrap = (size) => {
    const lines2 = [];
    let line2 = "";
    for (const w of words) {
      const next = line2 ? `${line2} ${w}` : w;
      if (measure(next, size) <= width) line2 = next;
      else {
        if (!line2 || measure(w, size) > width) return null;
        lines2.push(line2);
        line2 = w;
      }
    }
    if (line2) lines2.push(line2);
    return lines2.length <= o.most ? lines2 : null;
  };
  for (let size = o.size; size >= o.least - 1e-9; size -= 0.05) {
    const lines2 = wrap(size);
    if (lines2) return { lines: lines2, size };
  }
  const lines = [];
  let line = "";
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (measure(lines.length === o.most - 1 ? `${next} \u2026` : next, o.least) <= width) line = next;
    else if (lines.length < o.most - 1 && line) {
      lines.push(line);
      line = w;
    } else break;
  }
  lines.push(line ? `${line} \u2026` : "\u2026");
  return { lines, size: o.least };
}
function boardLayout(board, width, measure, next = JUKE.shown) {
  const lines = [];
  let y = 1;
  const put = (text, size, kind, indent = 0) => {
    y += size * LINE;
    lines.push({ text, size, y: y - size * 0.25, kind, indent });
  };
  put("Playing now", 1, "heading");
  const now = fitWords(board.now?.title ?? "In a moment", width, measure, { size: 1.7, least: 1, most: 2 });
  for (const l of now.lines) put(l, now.size, "title");
  y += 0.5;
  put("Next", 1, "heading");
  if (!board.next.length) put("Nobody has asked: the music chooses.", 1, "quiet");
  const asked = board.next.slice(0, next).filter((q) => q.chosen !== "music").length;
  board.next.slice(0, next).forEach((q, i) => {
    const t = fitWords(`${i + 1}. ${q.title}`, width, measure, { size: 1.3, least: 1, most: 2 });
    for (const l of t.lines) put(l, t.size, "next");
    if (q.askedBy.length) {
      const a = fitWords(`asked by ${q.askedBy.join(", ")}`, width - 1, measure, { size: 1, least: 1, most: 1 });
      put(a.lines[0], 1, "asked", 1);
    } else if (q.chosen === "music") put("the music's own choice", 1, "quiet", 1);
    y += 0.25;
  });
  const more = board.queue.length - asked;
  if (more > 0) for (const l of fitWords(`and ${more} more: "Ask for the next piece" in the menu`, width, measure, { size: 1, least: 1, most: 2 }).lines) put(l, 1, "quiet");
  const tallest = 1 + 1 * LINE + 2 * 1.7 * LINE + 0.5 + 1 * LINE + next * (2 * 1.3 * LINE + LINE + 0.25) + 2 * LINE + 1;
  return { lines, height: y + 1, tallest };
}
function jukeboxBoard(juke, o = {}) {
  const em = o.readFrom ? boardLetterHeight(o.readFrom) : (o.width ?? 2.4) / 24;
  const width = o.width ?? 24 * em;
  const widthEm = width / em;
  const next = o.next ?? JUKE.shown;
  const heightEm = boardLayout({ now: null, next: [], queue: [], mine: null }, widthEm - 2, () => 0, next).tallest;
  const height = heightEm * em;
  const geometry = new THREE7.PlaneGeometry(width, height);
  const size = { width, height, letters: em };
  if (typeof document === "undefined") {
    const blank = new THREE7.Mesh(geometry, new THREE7.MeshBasicMaterial({ color: 1776162 }));
    blank.userData.size = size;
    return blank;
  }
  const perEm = Math.max(16, Math.min(48, Math.floor(4096 / Math.max(widthEm, heightEm))));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(widthEm * perEm);
  canvas.height = Math.round(heightEm * perEm);
  const texture = new THREE7.CanvasTexture(canvas);
  texture.colorSpace = THREE7.SRGBColorSpace;
  texture.anisotropy = 4;
  const mesh = new THREE7.Mesh(geometry, new THREE7.MeshBasicMaterial({ map: texture, toneMapped: false, alphaTest: 0.5 }));
  mesh.name = "jukebox-board";
  mesh.userData.size = size;
  const raycast = mesh.raycast.bind(mesh);
  mesh.raycast = (caster, hits) => {
    const mine = [];
    raycast(caster, mine);
    for (const h of mine) if (!h.uv || h.uv.y * height <= (mesh.userData.shown ?? height)) hits.push(h);
  };
  const g = canvas.getContext("2d");
  const font = (kind, size2) => `${kind === "heading" || kind === "title" ? 600 : 400} ${size2 * perEm}px ${kind === "title" || kind === "next" ? "Georgia, serif" : "system-ui, sans-serif"}`;
  const measureAs = (kind) => (t, size2) => {
    g.font = font(kind, size2);
    return g.measureText(t).width / perEm;
  };
  const colour = { heading: "#c9b98a", title: "#ffffff", next: "#ffffff", asked: "#b8b4c4", quiet: "#b8b4c4" };
  const draw = () => {
    const serif = measureAs("title");
    const plain = measureAs("asked");
    const { lines, height: used } = boardLayout(juke.board, widthEm - 2, (t, s) => /^(Playing now|Next|asked by|the music|and \d|Nobody|"Ask|in the menu)/.test(t) ? plain(t, s) : serif(t, s), next);
    const top = Math.max(0, heightEm - used);
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.fillStyle = "#1b1a22";
    g.fillRect(0, top * perEm, canvas.width, canvas.height);
    for (const l of lines) {
      g.font = font(l.kind, l.size);
      g.fillStyle = colour[l.kind];
      g.fillText(l.text, (1 + l.indent) * perEm, (top + l.y) * perEm);
    }
    mesh.userData.shown = Math.min(heightEm, used) * em;
    texture.needsUpdate = true;
  };
  draw();
  const off = juke.onChange(draw);
  mesh.userData.dispose = () => {
    off();
    texture.dispose();
    geometry.dispose();
    mesh.material.dispose();
  };
  return mesh;
}
export {
  ACOUSTICS,
  AT_HEARD_TO,
  BENCH_TOP,
  BOARD_READS,
  BOWED,
  BREATH_S,
  CAPTION_BOX,
  CAPTION_FULL_DB,
  CAPTION_GONE_DB,
  CHAT_LENGTH,
  CHAT_MOST,
  CHAT_TURN,
  CLEAR,
  Captions,
  Choir,
  EARLY_S,
  FORMANT_SCALE,
  HELD_BREATH,
  HELD_PHRASE_GAP,
  HELD_REST,
  HELD_SHAPE,
  HOST_LINES,
  INSTRUMENTS,
  IN_SCENE,
  IN_STEP_SAMPLES,
  IN_STEP_WITHIN_S,
  InSceneCaption,
  InStep,
  JUKE,
  Jukebox,
  KEEP_DB,
  LATENCY_MOST_S,
  LEAD_IN,
  LEAN_MOST,
  LIFT_MOST,
  LINGER,
  LONG_REST,
  LoudnessMeter,
  MOVE_DIP_S,
  MUSIC_CALLS,
  MUSIC_EVENTS,
  NEAR,
  NOD_MOST,
  ORCHESTRA,
  PCM_RATE,
  PLAYER_LEVEL_MOST,
  PLAYER_LOUDNESS,
  PLAY_AHEAD_S,
  PartPlayer,
  ProgrammeRunner,
  SAMPLES_WINDOW_S,
  SATB_LAYOUT,
  SERVED_AT_ONCE,
  SINGER_LEVEL,
  SINGING_WAYS,
  STAND_IN_SLOTS,
  SWAY_MOST,
  SWITCH_AHEAD_S,
  SWITCH_FADE_S,
  SamplesPart,
  StandInVoice,
  VOWEL_FACES,
  WINDOW_POST_MS,
  WINDOW_PRE_MS,
  WINDOW_RATE,
  WORKERS_DEFAULT,
  WORKERS_MOST,
  WebmPart,
  addOrchestraChair,
  askServedList,
  beatAt,
  boardLayout,
  boardLetterHeight,
  bodyAt,
  bowModel,
  bowThrough,
  bowedTop,
  canOpus,
  captionAt,
  captionLines,
  captionStrength,
  captionStrengthOfLevel,
  captionedPerformer,
  chatting,
  choirFront,
  compress,
  decodeAt,
  doingAt,
  expand,
  expressionAt,
  favouriteSinging,
  fetchServedParts,
  fitWords,
  forgetAll,
  fromPcm16,
  gesture,
  handsFor,
  hash01,
  heardLatency,
  heldFromKept,
  heldModel,
  heldMoment,
  heldPose,
  holdMade,
  hostProgramme,
  idleHandsAt,
  idlePose,
  idleTemper,
  inOrder,
  instrumentFor,
  instrumentModel,
  instrumentSeat,
  isStandInMaterial,
  jukeHere,
  jukeNow,
  jukePing,
  jukePong,
  jukeboxBoard,
  jukeboxChoices,
  jukeboxHost,
  jukeboxMenu,
  jukeboxPick,
  jukeboxQueue,
  keep,
  keepOut,
  keptBytes,
  keyX,
  kitAcoustics,
  lastAtOrBefore,
  leadFor,
  levelAt,
  loudAt,
  makeInstrumentParts,
  makeParts,
  makeSingerParts,
  moveHand,
  onePerMaterial,
  orchestraLayout,
  partLoudness,
  performerLook,
  phraseAt,
  pixelsAt,
  placeInRoom,
  playerLevel,
  readJukeWord,
  recall,
  rolloffFor,
  roomJukeboxChannel,
  saidLatency,
  seatTop,
  sectionsFirst,
  servedBytes,
  setSoundNudge,
  singHandsAt,
  singerLevel,
  singerPose,
  soundNudge,
  soundingAt,
  stopAlong,
  stringFor,
  stringX,
  stringsOver,
  sungNotes,
  temperament,
  toMono,
  toPcm16,
  vowelShape,
  widestBetween
};
