import {
  DOCENT_LIMITS,
  DOCENT_STANDING_EYES,
  createDocent,
  docentFileNow,
  docentPlan,
  torsoAt
} from "./shared-XIJXA3R2.js";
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
  const b = Math.max(0, lastAtOrBefore(tl.barStarts, (x) => x, t));
  const seg = tl.tempo[Math.max(0, lastAtOrBefore(tl.tempo, (x) => x[1], t))];
  const spb = seg[2];
  const since = Math.max(0, t - (tl.barStarts[b] ?? 0));
  const beats = since / spb;
  return { bar: b + 1, beat: Math.min(tl.beatsPerBar, Math.floor(beats) + 1), phase: beats - Math.floor(beats) };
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

// packages/sdk/src/music-instruments.ts
import * as THREE2 from "three";
var INSTRUMENTS = {
  "church-organ": { id: "church-organ", kind: "keys", keys: [36, 96], keyboard: { width: 0.9, y: 0.95, z: 0.42 } }
};
var instrumentFor = (sound) => INSTRUMENTS[sound] ?? { id: sound, kind: "stand" };
function keyX(d, key) {
  const [lo, hi] = d.keys ?? [36, 96];
  const w = d.keyboard?.width ?? 0.9;
  return (0.5 - (Math.max(lo, Math.min(hi, key)) - lo) / (hi - lo)) * w;
}
function instrumentModel(d) {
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
    for (let i = -5; i <= 5; i++) {
      const h = 1.2 + (5 - Math.abs(i)) * 0.18;
      const pipe = new THREE2.Mesh(new THREE2.CylinderGeometry(0.035, 0.035, h, 10), metal);
      pipe.position.set(i * 0.1, kb.y + 0.25 + h / 2, kb.z + 0.52);
      g.add(pipe);
    }
  } else {
    const stand = new THREE2.Mesh(new THREE2.CylinderGeometry(0.015, 0.015, 1.05, 8), new THREE2.MeshStandardMaterial({ color: 2236962 }));
    stand.position.set(0, 0.525, 0.5);
    g.add(stand);
    const desk = new THREE2.Mesh(new THREE2.BoxGeometry(0.45, 0.32, 0.02), new THREE2.MeshStandardMaterial({ color: 2236962 }));
    desk.position.set(0, 1.1, 0.5);
    desk.rotation.x = -0.4;
    g.add(desk);
  }
  return g;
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
  }
  dispose() {
    this.stop();
    this.osc.stop();
    this.panner.disconnect();
  }
};

// packages/sdk/src/music-choir.ts
import * as THREE4 from "three";
import { generatedLook } from "@nswp/core";

// packages/sdk/src/music-captions.ts
import * as THREE3 from "three";
var LEAD_IN = 0.8;
var LINGER = 1.2;
function captionedPerformer(p, part) {
  const parts = p.parts.filter((x) => x.kind === "singer" && (part === void 0 || x.id === part));
  for (const x of parts) for (const f of x.performers) if (f.syllables.length) return f;
  return null;
}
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
  toldAt = 0;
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
    this.toldAt = performance.now();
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
   * at a tenth): toward what it was last told, a quarter-second ease, and toward nothing if not told for over half a
   * second (the place stopped, or the visitor went too far for it to be asked).
   */
  last = 0;
  xr = null;
  scene = null;
  now = null;
  fade(ms, loop = true) {
    const dt = this.last ? Math.min(0.5, (ms - this.last) / 1e3) : 1 / 60;
    this.last = ms;
    const want = ms - this.toldAt > 500 ? 0 : this.want;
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
    this.texture = new THREE3.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE3.SRGBColorSpace;
    this.material = new THREE3.MeshBasicMaterial({ map: this.texture, transparent: true, opacity: 0, depthWrite: false });
    this.mesh = new THREE3.Mesh(new THREE3.PlaneGeometry(IN_SCENE.width, IN_SCENE.width * 128 / 1024), this.material);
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
  head = new THREE3.Vector3();
  forward = new THREE3.Vector3();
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
    const flat = new THREE3.Vector3(view.forward.x, 0, view.forward.z);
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

// packages/sdk/src/music-choir.ts
var LONG_REST = 6;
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
var at0 = () => ({ at: new THREE4.Vector3(), fingers: new THREE4.Vector3(0, -1, 0.2).normalize(), palm: new THREE4.Vector3(1, 0, 0) });
var Choir = class {
  constructor(performance2, layout = SATB_LAYOUT, o = {}) {
    this.performance = performance2;
    this.room = layout.acoustics ?? ACOUSTICS.open;
    this.docentAt = o.at;
    const cap = o.captions === false ? null : typeof o.captions === "object" ? o.captions : {};
    const words = cap && typeof document !== "undefined" ? captionedPerformer(performance2, cap.part) : null;
    this.captions = words && cap ? new Captions(words, document.body, cap) : null;
    layout.rows.forEach((r, i) => {
      if (r.up <= 0) return;
      const spans = Object.values(layout.parts).filter((p) => p.row === i);
      if (!spans.length) return;
      const from = Math.min(...spans.map((p) => p.from)) - 0.7;
      const to = Math.max(...spans.map((p) => p.to)) + 0.7;
      const riser = new THREE4.Mesh(new THREE4.BoxGeometry(to - from, r.up, 1.2), new THREE4.MeshStandardMaterial({ color: 3813189, roughness: 0.8 }));
      riser.position.set((from + to) / 2, r.up / 2, -r.back);
      this.group.add(riser);
    });
    const own = new Set(performance2.parts.map((p) => `${p.kind}:${p.id}`));
    const quiet = (o.waiting ?? []).filter((p) => !own.has(`${p.kind}:${p.id}`)).map((p) => ({ ...p, performers: p.performers.map((f) => ({ ...f, notes: [], syllables: [] })), dynamics: void 0 }));
    let n = 0;
    for (const part of [...performance2.parts, ...quiet]) {
      const waits = quiet.includes(part);
      const look = o.look ?? performerLook;
      if (part.kind === "instrument") {
        const performer = part.performers[0];
        if (!performer) continue;
        const decl = instrumentFor(part.sound);
        const spot = layout.players?.[part.id] ?? { x: -5.2, z: 0.4, facing: Math.PI / 2 };
        const model = instrumentModel(decl);
        model.position.set(spot.x, 0, spot.z);
        model.rotation.y = spot.facing;
        this.group.add(model);
        this.add(part, performer, look(part, performer), { emoji: "\u{1F3B9}", title: part.label }, new THREE4.Vector3(spot.x, 0, spot.z), spot.facing, "player", decl, n++, waits, o.at);
        continue;
      }
      const at = layout.parts[part.id];
      if (!at) continue;
      const row = layout.rows[at.row] ?? { back: 0, up: 0 };
      part.performers.forEach((performer, k) => {
        const x = part.performers.length === 1 ? (at.from + at.to) / 2 : at.from + (at.to - at.from) * k / (part.performers.length - 1);
        this.add(part, performer, look(part, performer), { emoji: "\u{1F3B5}", title: `${part.label} ${k + 1}` }, new THREE4.Vector3(x, row.up, -row.back), 0, "singer", null, n++, waits, o.at);
      });
    }
  }
  performance;
  /** Put this in the scene where the stage is: its +z faces the audience. */
  group = new THREE4.Group();
  performers = [];
  /** Its words on the visitor's screen, unless the world said not. */
  captions;
  /** The room it performs in. */
  room;
  carry = ACOUSTICS.open;
  startAt = null;
  level = 1;
  audio = null;
  heardFrom = null;
  rows = null;
  world = new THREE4.Vector3();
  /** Where the world serves the kit's Docent files. */
  docentAt;
  add(part, performer, look, designation, place, facing, kind, instrument, n, waits, at) {
    const figure = createDocent(look, { designation, ...at ? { at } : {} });
    this.group.add(figure.group);
    const seed = performer.seed ?? n + 1;
    this.performers.push({ kind, instrument, ...waits ? { waits } : {}, part: part.id, performer, figure, place, facing, dynamics: part.dynamics, temper: temperament(seed), now: { lift: 0, lean: 0, raise: 0, open: 0 }, hands: { right: at0(), left: at0() }, face: "", side: n % 2 ? 1 : -1, voice: null, made: null, playing: null, idle: idleTemper(seed), around: { left: null, right: null } });
  }
  /** Where the performance is now, in its seconds; null when it is not playing. */
  get at() {
    return this.startAt === null || !this.audio ? null : this.audio.ctx.currentTime - this.startAt;
  }
  /**
   * Starts `from` seconds into the performance. `ctx` and `out` are the world's: on the kit, `ctx.audio.context` and
   * `ctx.audio.music`, so it is heard at the visitor's music level, rings with the place's echo, goes quiet at "All
   * sound off" and passes the kit's limiter (do not also `setLevel` it then). It brings no echo of its own. `echo`: the
   * world's echo is on here, and its voices carry twice as far, as the kit's echo follows each one's fall-off.
   */
  start(ctx, out, from = 0, o = {}) {
    this.stop();
    const gain = ctx.createGain();
    gain.gain.value = this.level;
    gain.connect(out);
    this.carry = o.echo ? { ...this.room, heardTo: this.room.heardTo * 2 } : this.room;
    this.audio = { ctx, out: gain };
    this.startAt = ctx.currentTime + 0.15 - from;
    this.group.updateMatrixWorld(true);
    for (const s of this.performers) {
      if (s.waits) continue;
      if (s.made) this.playPart(s);
      else if (s.kind === "player") continue;
      else {
        s.voice = new StandInVoice(ctx, gain, { room: this.carry });
        this.voiceAt(s);
        s.voice.at(this.world.x, this.world.y, this.world.z);
        s.voice.play(sungNotes(s.performer, FORMANT_SCALE[s.part] ?? 1, Math.max(0, from)), this.startAt);
      }
    }
  }
  /** A performer's own part, made from the score (mono, from the performance's second 0), in place of its stand-in. */
  useSamples(performer, samples, rate) {
    const s = this.performers.find((x) => x.performer.id === performer && !x.waits);
    if (!s) return false;
    s.made = { buffer: null, samples, rate };
    if (this.audio && this.startAt !== null) {
      s.voice?.dispose();
      s.voice = null;
      this.playPart(s);
    }
    return true;
  }
  /** How loud the loudest of its performers is at `from` (a gain, 1 near them), by the room's fall-off for its voices. */
  heardLevel(from) {
    let most = 0;
    const at = new THREE4.Vector3();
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
    return s ? s.figure.group.getWorldPosition(new THREE4.Vector3()).distanceTo(from) : Number.POSITIVE_INFINITY;
  }
  /** Its level, 0 to 1, for a world playing it on its own output. On the kit's `ctx.audio.music` leave it at 1. */
  setLevel(v2) {
    this.level = Math.max(0, Math.min(1, v2));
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
    this.world.copy(s.place).add(new THREE4.Vector3(0, DOCENT_STANDING_EYES, 0));
    this.group.localToWorld(this.world);
  }
  playPart(s) {
    if (!this.audio || this.startAt === null || !s.made) return;
    const { ctx, out } = this.audio;
    s.playing?.source.stop();
    if (!s.made.buffer) {
      s.made.buffer = ctx.createBuffer(1, s.made.samples.length, s.made.rate);
      s.made.buffer.copyToChannel(s.made.samples, 0);
    }
    const source = ctx.createBufferSource();
    source.buffer = s.made.buffer;
    const panner = ctx.createPanner();
    panner.panningModel = "HRTF";
    placeInRoom(panner, this.carry);
    this.voiceAt(s);
    panner.positionX.value = this.world.x;
    panner.positionY.value = this.world.y;
    panner.positionZ.value = this.world.z;
    source.connect(panner).connect(out);
    const into = ctx.currentTime - this.startAt;
    if (into < 0) source.start(this.startAt, 0);
    else if (into < s.made.buffer.duration) source.start(ctx.currentTime, into);
    s.playing = { source, panner };
  }
  stop() {
    for (const s of this.performers) {
      s.voice?.dispose();
      s.voice = null;
      try {
        s.playing?.source.stop();
      } catch {
      }
      s.playing?.panner.disconnect();
      s.playing = null;
    }
    this.audio?.out.disconnect();
    this.audio = null;
    this.startAt = null;
  }
  /**
   * Each frame: every performer from the music (or waiting), and the listener where the visitor's head is. `head` is
   * the visitor's eyes and the way they face, in the world; `immersive` in a headset (the words are then drawn in the
   * scene).
   */
  update(dt, head) {
    const t = this.at;
    if (head) this.heardFrom = (this.heardFrom ?? new THREE4.Vector3()).copy(head.at);
    let root = this.group;
    while (root.parent) root = root.parent;
    const xr = head?.immersive && root !== this.group ? { at: head.at, forward: head.forward, root } : null;
    if (this.captions) this.captions.update(this.heardFrom ? t : null, this.heardFrom ? this.heardFrom.distanceTo(this.group.getWorldPosition(new THREE4.Vector3())) : Infinity, xr, this.heardFrom ? this.heardLevel(this.heardFrom) : 0);
    if (head && this.audio) {
      const l = this.audio.ctx.listener;
      l.positionX.value = head.at.x;
      l.positionY.value = head.at.y;
      l.positionZ.value = head.at.z;
      l.forwardX.value = head.forward.x;
      l.forwardY.value = head.forward.y;
      l.forwardZ.value = head.forward.z;
    }
    const file = docentFileNow(this.docentAt);
    const beat = t === null ? null : beatAt(this.performance.timeline, Math.max(0, t));
    const waiting = t === null || !beat || t > this.performance.seconds + 1;
    const now = Date.now() / 1e3 % 86400;
    const talks = waiting ? this.talking(now) : null;
    this.group.updateMatrixWorld(true);
    const eyes = this.performers.map((s) => this.group.localToWorld(s.place.clone().add(new THREE4.Vector3(0, DOCENT_STANDING_EYES, 0))));
    const plan = docentPlan(eyes.map((e) => this.heardFrom ? e.distanceTo(this.heardFrom) : 0), DOCENT_LIMITS);
    this.performers.forEach((s, i) => {
      const rest = waiting ? 0 : s.waits ? Infinity : s.kind === "singer" ? doingAt(s.performer, t).next : 0;
      const idle = waiting || rest > LONG_REST ? idlePose(s.idle, now, s.around, talks?.get(s) ?? null, !waiting) : null;
      let gaze = { yaw: 0, pitch: 4 };
      let to = null;
      let k = 1 - Math.exp(-dt / 0.45);
      const torso = file?.torso;
      const bodyEyes = file?.eyes ?? DOCENT_STANDING_EYES;
      if (idle) {
        gaze = idle.gaze;
        if (s.face !== null) s.figure.showFace(null);
        s.face = null;
        s.figure.perform({ sway: idle.sway, breath: 0.5 * idle.breath, nod: idle.nod, lean: 0 });
        if (torso) to = handsFor(idle.hands, bodyEyes, torso, 0, 0, idle.breath);
      } else if (t !== null && beat && s.kind === "player" && s.instrument?.kind === "keys" && s.instrument.keyboard) {
        const notes = soundingAt(s.performer, t);
        const kb = s.instrument.keyboard;
        const down = { fingers: new THREE4.Vector3(0, -0.6, 1).normalize(), palm: new THREE4.Vector3(0, -1, 0.1).normalize() };
        const place = (x, y) => ({ at: new THREE4.Vector3(x, y, kb.z), fingers: down.fingers.clone(), palm: down.palm.clone() });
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
      s.figure.head.position.copy(s.place).add(new THREE4.Vector3(0, DOCENT_STANDING_EYES, 0));
      s.figure.head.quaternion.setFromEuler(new THREE4.Euler(gaze.pitch * Math.PI / 180, s.facing + Math.PI + gaze.yaw * Math.PI / 180, 0, "YXZ"));
      const p = plan[i] ?? { level: 0, moves: "full" };
      s.figure.step(dt, p.level, p.moves);
      if (to && torso) {
        moveHand(s.hands.right, to.right, k, torso, -1);
        moveHand(s.hands.left, to.left, k, torso, 1);
        this.reachFor(s, torso);
      }
    });
  }
  /**
   * Its hands' places, in its body's own space, given to its arms as tracked hands (the kit's Docent reaches for a
   * hand made visible; its fingers along the grip's -Y, its palm along ±X), in its figure's group's space.
   */
  reachFor(s, _torso) {
    const model = s.figure.model.getObjectByName("docent") ?? s.figure.model;
    model.updateWorldMatrix(true, false);
    s.figure.group.updateWorldMatrix(true, false);
    const modelTurn = new THREE4.Quaternion();
    const groupTurn = new THREE4.Quaternion();
    const v2 = new THREE4.Vector3();
    model.matrixWorld.decompose(v2, modelTurn, v2.clone());
    s.figure.group.matrixWorld.decompose(v2, groupTurn, v2.clone());
    const toGroup = groupTurn.clone().invert().multiply(modelTurn);
    [[s.figure.hands[0], s.hands.left, 1], [s.figure.hands[1], s.hands.right, -1]].forEach(([tracked, h, side]) => {
      const y = h.fingers.clone().negate().normalize();
      const x = h.palm.clone().multiplyScalar(side);
      x.addScaledVector(y, -x.dot(y));
      if (x.lengthSq() < 1e-9) x.set(side, 0, 0);
      x.normalize();
      const z = new THREE4.Vector3().crossVectors(x, y);
      const inModel = new THREE4.Quaternion().setFromRotationMatrix(new THREE4.Matrix4().makeBasis(x, y, z));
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
    this.stop();
    this.captions?.dispose();
    for (const s of this.performers) s.figure.dispose();
    this.group.removeFromParent();
  }
};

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
    const v2 = Math.max(-1, Math.min(1, sum / n));
    out[o] = Math.round(v2 * 32767);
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

// packages/sdk/src/music-served.ts
import { nextPart, parseMadeParts } from "@nswp/core";
var SERVED_AT_ONCE = 3;
var hex = (b) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, "0")).join("");
async function decode(bytes) {
  const Offline = globalThis.OfflineAudioContext ?? globalThis.webkitOfflineAudioContext;
  if (!Offline) throw new Error("no Web Audio here");
  const ctx = new Offline(1, 1, 48e3);
  const b = await new Promise((ok, no) => {
    const p = ctx.decodeAudioData(bytes.slice(0), ok, no);
    if (p && typeof p.then === "function") p.then(ok, no);
  });
  return b.getChannelData(0);
}
async function fetchServedParts(workBase, onPart, o = {}) {
  const r = { listed: false, total: 0, got: /* @__PURE__ */ new Set(), fromKept: 0, fetchedBytes: 0, keptBytes: 0, keptHere: true, failed: [] };
  const get = o.fetch ?? fetch;
  const base = new URL(workBase, globalThis.location?.href ?? "http://localhost/");
  let parts;
  try {
    const res = await get(new URL("parts.json", base).href, { cache: "no-cache" });
    if (!res.ok) return r;
    const read = parseMadeParts(await res.json());
    if (!read.ok) return r;
    parts = read.value.parts;
  } catch {
    return r;
  }
  r.listed = true;
  r.total = parts.length;
  const tell = () => o.onEach?.({ ...r, got: new Set(r.got), failed: [...r.failed] });
  const left = [];
  for (const p of parts) {
    const kept = await recall(`served:${p.sha256}`);
    if (kept && kept.codec === "webm") {
      try {
        onPart(p.singer, await decode(kept.data), 48e3);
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
  const one = async () => {
    for (; ; ) {
      const p = nextPart(left, begun, o.distance);
      if (!p) return;
      left.splice(left.indexOf(p), 1);
      begun.push(p);
      try {
        const res = await get(new URL(p.file, base).href);
        if (!res.ok) throw new Error(`the world answered ${res.status}`);
        const bytes = await res.arrayBuffer();
        if (bytes.byteLength !== p.bytes || hex(await crypto.subtle.digest("SHA-256", bytes)) !== p.sha256) throw new Error("not the file its pin names");
        const samples = await decode(bytes);
        onPart(p.singer, samples, 48e3);
        r.got.add(p.singer);
        r.fetchedBytes += bytes.byteLength;
        const ok = await keep(`served:${p.sha256}`, { codec: "webm", rate: 48e3, frames: samples.length, data: bytes });
        r.keptHere &&= ok;
        if (ok) r.keptBytes += bytes.byteLength;
      } catch (e) {
        r.failed.push({ singer: p.singer, why: e instanceof Error ? e.message : String(e) });
      }
      tell();
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, o.atOnce ?? SERVED_AT_ONCE) }, one));
  return r;
}

// packages/sdk/src/music-make-parts.ts
var WORKERS_DEFAULT = 2;
var WORKERS_MOST = 4;
async function makeSingerParts(from, onPart, onProgress = () => {
}) {
  const state = { made: 0, total: 0, fromKept: 0, fromWorld: 0, keptBytes: 0, codec: null, keptHere: true };
  const tell = () => onProgress({ ...state });
  const served = from.served === false ? null : await fetchServedParts(from.workBase, onPart, {
    ...from.distance ? { distance: from.distance } : {},
    onEach: (r2) => {
      Object.assign(state, { made: r2.got.size, total: Math.max(state.total, r2.total), fromWorld: r2.got.size, keptBytes: r2.keptBytes, codec: r2.got.size ? "webm" : state.codec, keptHere: r2.keptHere });
      tell();
    }
  });
  const got = served?.got ?? /* @__PURE__ */ new Set();
  if (served?.listed && !served.failed.length && got.size === served.total) return;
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
  const r = await lib.Renderer.open({ workBase: from.workBase, engineBase: from.engineBase, store: await store.StemStore.open({ memory: true }) });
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
    if (!kept) {
      todo.push(one);
      continue;
    }
    const { samples, rate } = await expand(kept);
    onPart(one.s.id, samples, rate);
    Object.assign(state, { made: state.made + 1, fromKept: state.fromKept + 1, keptBytes: state.keptBytes + keptBytes(kept), codec: kept.codec });
    tell();
  }
  tell();
  if (!todo.length) return;
  const mod = await r._chimeraModule();
  const workerPool = new pool.WorkerPool(Math.max(1, Math.min(WORKERS_MOST, threads - 1)));
  try {
    await inOrder(todo, budget, async ({ s, voice }) => {
      const inp = await r._input(s);
      const jsonText = core.applyOverrides(inp.text, inp.json, ctx.voice);
      const res = await workerPool.run("chimera", (wm) => {
        const msg = { jsonText, voice };
        if (!wm.module) {
          msg.module = mod;
          wm.module = true;
        }
        return { msg };
      });
      onPart(s.id, res.samples, res.rate);
      state.made++;
      tell();
      const kept = await compress(res.samples, res.rate);
      const ok = await keep(ctx.K.singer[s.id], kept);
      state.keptHere &&= ok;
      if (ok) state.keptBytes += keptBytes(kept);
      state.codec = kept.codec;
      tell();
    });
  } finally {
    workerPool.cancel();
  }
}
function sectionsFirst(parts) {
  const out = [];
  const most = Math.max(0, ...parts.map((p) => p.singerList.length));
  for (let i = 0; i < most; i++) for (const part of parts) if (i < part.singerList.length) out.push({ part, singer: part.singerList[i] });
  return out;
}
function inOrder(jobs, budget, make) {
  return new Promise((done, fail) => {
    let next = 0;
    let running = 0;
    let failed = false;
    let waiting = null;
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
            failed = true;
            if (waiting) clearTimeout(waiting);
            fail(e);
          }
        );
      }
      if (next >= jobs.length) {
        if (!running) done();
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

// packages/sdk/src/music-make-instruments.ts
function toMono(stereo) {
  const out = new Float32Array(stereo.length >> 1);
  for (let i = 0; i < out.length; i++) out[i] = 0.5 * (stereo[2 * i] + stereo[2 * i + 1]);
  return out;
}
async function makeInstrumentParts(from, onPart) {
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

// packages/sdk/src/music-jukebox.ts
import * as THREE5 from "three";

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
  /** How many of the queue the board shows; the menu lists them all. */
  shown: 3,
  /** The longest word the room carries. */
  longest: 200
};
var WORK = /^[a-z0-9-]{3,120}$/;
var SECONDS = /^\d{1,12}$/;
var MS = /^\d{1,15}$/;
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
function roomJukeboxChannel(room) {
  return {
    me: () => room.self.pubkey,
    since: () => room.joinedSince,
    send: (word, to) => room.tellJuke(word, to),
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
  /** The room, or null out of one (the visitor alone is their own host). Again whenever the room changes. */
  setChannel(channel) {
    this.unlisten?.();
    this.unlisten = null;
    this.channel = channel;
    this.members.clear();
    this.nowOf.clear();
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
  /** What plays, what comes next, and this visitor's own ask. */
  get board() {
    const titled = (q) => ({ work: q.work, title: this.titleOf(q.work), askedBy: q.askers.map((k) => this.nameOf(k)) });
    const queue = this.queue().map(titled);
    const next = queue.length || !this.hostNext.length ? queue.slice(0, JUKE.shown) : this.hostNext.slice(0, JUKE.shown).map((w) => ({ work: w, title: this.titleOf(w), askedBy: [] }));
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
  electedHost() {
    const all = [...this.members].map(([key, m]) => ({ key, since: m.since }));
    all.push({ key: this.me(), since: this.mySince() });
    return jukeboxHost(all) ?? this.me();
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
    if (!lead) {
      const word = this.nowOf.get(this.electedHost());
      if (word) this.follow(word);
    } else if (this.begun && !this.runner.playing && (!this.current || became)) {
      if (this.current && !this.runner.playing) this.current = null;
      this.runner.next();
    }
    this.changed();
  }
  heard(from, said) {
    const w = readJukeWord(said);
    if (!w || this.disposed) return;
    if (w.t === "here") {
      const after = this.channel?.members().find((m) => m.pubkey === from)?.joinedAfterYou;
      const since = after && w.since <= this.mySince() ? this.mySince() + 1 : w.since;
      this.members.set(from, { since, ask: w.ask });
      this.elect();
      return;
    }
    this.nowOf.set(from, w);
    if (!this.members.has(from)) return;
    if (from === this.electedHost() && from !== this.me()) this.follow(w);
  }
  came(key) {
    this.later(Math.random() * 600, () => this.channel?.send(this.hereWord(), key));
    const c = this.current;
    if (this.leading() && c && (this.runner.playing === c.work || c.start > this.clock())) this.channel?.send(jukeNow(c.work, c.start, this.queue().map((q) => q.work)), key);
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
    this.channel?.send(jukeNow(work, start, this.queue().map((q) => q.work)));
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
    const start = this.current?.work === work ? this.current.start : this.clock();
    const wait = start - this.clock();
    if (wait > 0) {
      this.startTimer = setTimeout(() => {
        this.startTimer = null;
        if (!this.disposed && this.runner.playing === work) this.o.begin(work, 0);
      }, wait);
    } else this.o.begin(work, Math.max(0, -wait) / 1e3);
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
function jukeboxBoard(juke, o = {}) {
  const width = o.width ?? 2.4;
  const W = 1024;
  const H = 576;
  const geometry = new THREE5.PlaneGeometry(width, width * H / W);
  if (typeof document === "undefined") return new THREE5.Mesh(geometry, new THREE5.MeshBasicMaterial({ color: 1776162 }));
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const texture = new THREE5.CanvasTexture(canvas);
  texture.colorSpace = THREE5.SRGBColorSpace;
  const mesh = new THREE5.Mesh(geometry, new THREE5.MeshBasicMaterial({ map: texture, toneMapped: false }));
  mesh.name = "jukebox-board";
  const g = canvas.getContext("2d");
  const fit = (text, max) => {
    let t = text;
    while (t.length > 1 && g.measureText(t).width > max) t = `${t.slice(0, -2)}\u2026`;
    return t;
  };
  const draw = () => {
    const board = juke.board;
    g.fillStyle = "#1b1a22";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#c9b98a";
    g.font = "600 34px system-ui, sans-serif";
    g.fillText("Playing now", 48, 70);
    g.fillStyle = "#ffffff";
    g.font = "600 52px Georgia, serif";
    g.fillText(fit(board.now?.title ?? "In a moment", W - 96), 48, 140);
    g.fillStyle = "#c9b98a";
    g.font = "600 34px system-ui, sans-serif";
    g.fillText("Next", 48, 230);
    g.font = "40px Georgia, serif";
    if (!board.next.length) {
      g.fillStyle = "#a8a4b4";
      g.fillText("Nobody has asked: the music chooses.", 48, 290);
    }
    board.next.forEach((q, i) => {
      const y = 290 + i * 86;
      g.fillStyle = "#ffffff";
      g.font = "40px Georgia, serif";
      g.fillText(fit(`${i + 1}. ${q.title}`, W - 96), 48, y);
      if (q.askedBy.length) {
        g.fillStyle = "#a8a4b4";
        g.font = "28px system-ui, sans-serif";
        g.fillText(fit(`asked by ${q.askedBy.join(", ")}`, W - 140), 92, y + 36);
      }
    });
    const more = board.queue.length - board.next.length;
    if (more > 0) {
      g.fillStyle = "#a8a4b4";
      g.font = "28px system-ui, sans-serif";
      g.fillText(`and ${more} more: "Ask for the next piece" in the menu`, 48, H - 30);
    }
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
  FORMANT_SCALE,
  HOST_LINES,
  INSTRUMENTS,
  IN_SCENE,
  InSceneCaption,
  JUKE,
  Jukebox,
  KEEP_DB,
  LEAD_IN,
  LEAN_MOST,
  LIFT_MOST,
  LINGER,
  LONG_REST,
  MUSIC_CALLS,
  MUSIC_EVENTS,
  NEAR,
  NOD_MOST,
  PCM_RATE,
  ProgrammeRunner,
  SATB_LAYOUT,
  SERVED_AT_ONCE,
  SINGING_WAYS,
  SWAY_MOST,
  StandInVoice,
  VOWEL_FACES,
  WORKERS_DEFAULT,
  WORKERS_MOST,
  beatAt,
  bodyAt,
  canOpus,
  captionAt,
  captionLines,
  captionStrength,
  captionStrengthOfLevel,
  captionedPerformer,
  chatting,
  compress,
  doingAt,
  expand,
  expressionAt,
  favouriteSinging,
  fetchServedParts,
  forgetAll,
  fromPcm16,
  gesture,
  handsFor,
  hash01,
  hostProgramme,
  idleHandsAt,
  idlePose,
  idleTemper,
  inOrder,
  instrumentFor,
  instrumentModel,
  jukeHere,
  jukeNow,
  jukeboxBoard,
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
  levelAt,
  loudAt,
  makeInstrumentParts,
  makeSingerParts,
  moveHand,
  performerLook,
  phraseAt,
  placeInRoom,
  readJukeWord,
  recall,
  rolloffFor,
  roomJukeboxChannel,
  sectionsFirst,
  singHandsAt,
  singerPose,
  soundingAt,
  sungNotes,
  temperament,
  toMono,
  toPcm16,
  vowelShape,
  widestBetween
};
