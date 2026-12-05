import {
  torsoAt
} from "./shared-4G6VFXMN.js";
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
  const open = clamp01(clamp01((e.intensity - 0.55) / 0.45) * e.swell * k);
  return { lift, lean, raise, open };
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
function handsFor(way, eyes, torso, raise = 0, open = 0, breath = 0) {
  const lift = 6e-3 * breath;
  const mirror = (p) => ({ at: v(-p.at.x, p.at.y, p.at.z), fingers: v(-p.fingers.x, p.fingers.y, p.fingers.z), palm: v(-p.palm.x, p.palm.y, p.palm.z) });
  const pair = (right) => ({ right, left: mirror(right) });
  switch (way) {
    case "front":
    case "low": {
      const y = eyes * (way === "front" ? 0.6 + 0.17 * raise : 0.5 + 0.12 * raise) + lift;
      const at = bodyAt(torso, y);
      const x = 0.04 + 0.2 * open;
      return pair({ at: v(-x, y, at.front + CLEAR + 0.12 * raise), fingers: v(0.5, -0.3, 0.6).normalize(), palm: v(1, 0, 0.2).normalize() });
    }
    case "open": {
      const y = eyes * (0.56 + 0.12 * raise) + lift;
      const at = bodyAt(torso, y);
      return pair({ at: v(-(at.halfX * 0.6 + 0.08 + 0.1 * open), y, at.front + CLEAR + 0.14 + 0.06 * raise), fingers: v(0.2, -0.1, 1).normalize(), palm: v(0.5, 0.8, 0).normalize() });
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
      const side = handsFor("sides", eyes, torso, raise, open, breath).left;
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

// packages/sdk/src/music-captions.ts
import * as THREE2 from "three";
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
var Captions = class {
  constructor(performer, parent = document.body, o = {}) {
    this.o = o;
    this.lines = captionLines(performer);
    this.box = document.createElement("div");
    this.box.setAttribute("aria-hidden", "true");
    Object.assign(this.box.style, {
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
    });
    this.said = document.createElement("div");
    this.said.setAttribute("aria-live", "polite");
    this.said.setAttribute("role", "status");
    Object.assign(this.said.style, { position: "fixed", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" });
    parent.append(this.box, this.said);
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
  /**
   * Each frame: the performance's time (null when it is not playing) and how far the visitor is from the singers. In a
   * headset, `xr`: where their head is and which way it faces, and the scene to draw the line in.
   */
  update(t, distance, xr) {
    const now = t === null || this.off ? null : captionAt(this.lines, t);
    const want = now ? captionStrength(distance, this.o.near, this.o.far) : 0;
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
    this.texture = new THREE2.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE2.SRGBColorSpace;
    this.material = new THREE2.MeshBasicMaterial({ map: this.texture, transparent: true, opacity: 0, depthWrite: false });
    this.mesh = new THREE2.Mesh(new THREE2.PlaneGeometry(IN_SCENE.width, IN_SCENE.width * 128 / 1024), this.material);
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
  head = new THREE2.Vector3();
  forward = new THREE2.Vector3();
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
    const flat = new THREE2.Vector3(view.forward.x, 0, view.forward.z);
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
export {
  BREATH_S,
  CHAT_LENGTH,
  CHAT_MOST,
  CHAT_TURN,
  CLEAR,
  Captions,
  IN_SCENE,
  InSceneCaption,
  LEAD_IN,
  LEAN_MOST,
  LIFT_MOST,
  LINGER,
  NOD_MOST,
  SINGING_WAYS,
  SWAY_MOST,
  VOWEL_FACES,
  beatAt,
  bodyAt,
  captionAt,
  captionLines,
  captionStrength,
  captionedPerformer,
  chatting,
  doingAt,
  expressionAt,
  favouriteSinging,
  gesture,
  handsFor,
  hash01,
  idleHandsAt,
  idlePose,
  idleTemper,
  keepOut,
  lastAtOrBefore,
  loudAt,
  moveHand,
  phraseAt,
  singHandsAt,
  singerPose,
  soundingAt,
  temperament,
  vowelShape,
  widestBetween
};
