import {
  KEY_SHEET,
  KEY_SHEET_SCALE,
  LH,
  S,
  corners,
  createInFront,
  fieldPart,
  font,
  groundOf,
  iconAt,
  inPart,
  keyLookOfPage,
  keyRound,
  lightAimed,
  paintOn,
  sheetPlaces,
  skinNow,
  useSkin,
  wrapWords,
  writeWith
} from "./shared_TUOW66LW.js";
import {
  PASTE_SAID,
  createVoice,
  kitBoard,
  noteHit
} from "./shared_WWDKFZVK.js";
import {
  LiveKeys,
  TextEntry,
  endsWriting,
  keyMeant,
  kindOfKey,
  placeLiveKeys,
  shifted
} from "./shared_2KRZ4QWN.js";
import "./shared_OVPR3JCM.js";
import "./shared_7AIE7N3L.js";
import {
  pageInVr
} from "./shared_VE3CIOSI.js";
import {
  DEFAULT_THEME,
  SHEET_LOOK,
  rgb
} from "./shared_YB3HQIRI.js";
import "./shared_SVWJED46.js";
import {
  __export
} from "./shared_QDREWCLE.js";

// packages/sdk/src/keyboard.ts
import * as THREE3 from "three";

// packages/sdk/src/key-marks.ts
import * as THREE from "three";
var MARKS_MOST = 4;
var MARK_CORNER = 5;
var MARK_PRESSED = 0.62;
function createKeyMarks() {
  const round = MARK_CORNER * 4;
  const each = round * 3 + 1;
  const place = new THREE.BufferAttribute(new Float32Array(MARKS_MOST * each * 3), 3).setUsage(THREE.DynamicDrawUsage);
  const colour = new THREE.BufferAttribute(new Float32Array(MARKS_MOST * each * 4), 4).setUsage(THREE.DynamicDrawUsage);
  const index = [];
  for (let m = 0; m < MARKS_MOST; m++)
    for (let i = 0; i < round; i++) {
      const at = m * each;
      const next = (i + 1) % round;
      index.push(at + round * 3, at + round * 2 + i, at + round * 2 + next);
      index.push(at + i, at + next, at + round + i, at + next, at + round + next, at + round + i);
    }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", place).setAttribute("color", colour).setIndex(index);
  const material = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.name = "nswp-key-marks";
  mesh.renderOrder = 0.5;
  mesh.frustumCulled = false;
  mesh.visible = false;
  mesh.raycast = () => {
  };
  let shown = "";
  return {
    mesh,
    show(marks, { round: keyRound2, edge: keyEdge } = { round: 0, edge: 0 }) {
      const some = marks.slice(0, MARKS_MOST);
      const now = some.map((k) => `${k.x},${k.y},${k.w},${k.h},${k.pressed}`).join(" ") + keyRound2;
      if (now === shown) return;
      shown = now;
      mesh.visible = some.length > 0;
      some.forEach((k, m) => {
        const ring = (from, inset, [r, g, b], a) => {
          const radius = Math.max(1, keyRound2 - inset);
          for (let i = 0; i < round; i++) {
            const corner = Math.floor(i / MARK_CORNER);
            const angle = (corner + i % MARK_CORNER / (MARK_CORNER - 1)) * Math.PI / 2;
            const cx = corner === 0 || corner === 3 ? k.x + k.w - inset - radius : k.x + inset + radius;
            const cy = corner < 2 ? k.y - inset - radius : k.y - k.h + inset + radius;
            const v = m * each + from + i;
            place.setXYZ(v, cx + radius * Math.cos(angle), cy + radius * Math.sin(angle), 0);
            colour.setXYZW(v, r, g, b, a);
          }
        };
        const L = SHEET_LOOK.aimed;
        const face = k.pressed ? MARK_PRESSED : L.fill;
        ring(0, 0, [1, 1, 1], L.edge);
        ring(round, keyEdge, [1, 1, 1], L.edge);
        ring(round * 2, 0, [1, 1, 1], face);
        const middle = m * each + round * 3;
        place.setXYZ(middle, k.x + k.w / 2, k.y - k.h / 2, 0);
        colour.setXYZW(middle, 1, 1, 1, face);
      });
      geometry.setDrawRange(0, some.length * round * 9);
      place.needsUpdate = colour.needsUpdate = true;
    },
    dispose() {
      geometry.dispose();
      material.dispose();
    }
  };
}

// packages/sdk/src/keys-told.ts
var up = /* @__PURE__ */ new Set();
var told = null;
function tell(on) {
  told = on;
  try {
    const browser = globalThis.nswp;
    if (browser?.can?.("keys") === true) browser.keys?.(on);
  } catch {
  }
}
function keysAreUp(whose, on) {
  if (on === up.has(whose)) return;
  if (on) up.add(whose);
  else up.delete(whose);
  const now = up.size > 0;
  if (now !== (told ?? false)) tell(now);
}
function keysToldAgain() {
  if (told !== null) tell(up.size > 0);
}

// packages/sdk/src/menu-writing.ts
var menu_writing_exports = {};
__export(menu_writing_exports, {
  caretAt: () => caretAt,
  drawAsk: () => drawAsk,
  drawKeys: () => drawKeys,
  drawWriting: () => drawWriting,
  layAsk: () => layAsk,
  layAsks: () => layAsks,
  layKeys: () => layKeys,
  placesOn: () => placesOn,
  writingBox: () => writingBox,
  writingPlaces: () => writingPlaces,
  writingTall: () => writingTall
});
function writingBox(m, scale, w, o) {
  const W2 = SHEET_LOOK.writing;
  const f = font(scale, W2.text);
  const most = o.most ?? W2.most;
  const key = `${w} ${f} ${most} ${o.words}`;
  if (wrapped?.key === key && wrapped.m === m) return wrapped.box;
  const room = w - 2 - 2 * W2.pad[1] - 4;
  const lines = [];
  let from = 0;
  let last = -1;
  for (let i = 0; i < o.words.length; i++) {
    if (o.words[i] === "\n") {
      lines.push({ from, text: o.words.slice(from, i) });
      from = i + 1;
      last = -1;
      continue;
    }
    if (o.words[i] === " ") last = i;
    if (m(o.words.slice(from, i + 1), f) <= room || i === from) continue;
    const to = last > from ? last + 1 : i;
    lines.push({ from, text: o.words.slice(from, to) });
    from = to;
    last = -1;
  }
  lines.push({ from, text: o.words.slice(from) });
  const box = { lines, h: 2 + 2 * W2.pad[0] + Math.min(most, lines.length) * W2.text * S * scale * LH };
  wrapped = { key, m, box };
  return box;
}
var wrapped = null;
function writingLines(lines, o) {
  const caret = Math.max(0, Math.min(o.words.length, o.caret ?? o.words.length));
  const at = lines.reduce((n, l, i) => l.from <= caret ? i : n, 0);
  const most = o.most ?? SHEET_LOOK.writing.most;
  return { caret, at, from: Math.max(0, Math.min(lines.length - most, at - most + 1)) };
}
function caretAt(view, piece, m, words, o, x, y) {
  useSkin(view, piece);
  const scale = (view.theme.scale || 1) * skinNow.size;
  const W2 = SHEET_LOOK.writing;
  const { lines } = writingBox(m, scale, words.w, o);
  const shown = writingLines(lines, o).from;
  const line = lines[Math.max(0, Math.min(lines.length - 1, shown + Math.floor((y - words.y - 1 - W2.pad[0]) / (W2.text * S * scale * LH))))];
  const f = font(scale, W2.text);
  let [near, off] = [0, Infinity];
  for (let i = 0; i <= line.text.length; i++) {
    const d = Math.abs(words.x + 1 + W2.pad[1] + m(line.text.slice(0, i), f) - x);
    if (d < off) [near, off] = [i, d];
  }
  return line.from + near;
}
var writingTall = (m, view, w, o) => (useSkin(view, "console"), writingBox(m, (view.theme.scale || 1) * skinNow.size, w, o).h);
function layKeys(width, top, o) {
  const K = SHEET_LOOK.keys;
  const unit = (width - 2 - 2 * K.pad[1] + K.gap) / K.across;
  const height = K.pad[0] + 5 * (K.height + K.gap) - K.gap + K.pad[2];
  if (o.layer === "number" || o.layer === "color") return { keys: layPad(unit, top, o.layer, o.does), height };
  const each = (s) => [...s].map((c) => [`kb:${c}`, o.shift ? shifted(c, o.byHand) : c]);
  const act = ["kb:done", o.does, 2];
  const last = [["kb:layer", (o.layer ?? "letters") === "letters" ? "#+=" : o.pad ? PADS[o.pad].name : "ABC", 1.5], ["kb:mic", "Speak", 2.5], ["kb:space", "space", o.lines ? 3 : 4], ...o.lines ? [["kb:enter", "", 1]] : [], ["kb:left", ""], ["kb:right", ""], ["kb:close", ""]];
  const rows = o.layer === "more" ? [[...each("1234567890"), ["kb:back", ""]], each("\xE9\xE8\xEA\xEB\xE0\xE2\xE4\xE1\xE3\xE5\xE6"), [...each("\xFC\xF9\xFB\xFA\xF6\xF4\xF3\xF2\xF5"), act], [["kb:more", "#+=", 2], ...each("\xE7\xF1\xDF\u20AC\xA3\xA5\xB0\u2026\u2013")], last] : o.layer === "symbols" ? [[...each("1234567890"), ["kb:back", ""]], each("@#$%&*-+=/\\"), [...each("()[]{}<>|"), act], [["kb:more", "\xE9 \xFC \u20AC", 2], ...each(':;"_~^`!?')], last] : [[...each("1234567890"), ["kb:back", ""]], each("qwertyuiop'"), [...each("asdfghjkl"), act], [["kb:shift", "", 2], ...each("zxcvbnm,.")], last];
  const keys = rows.flatMap((row, r) => {
    let x = 1 + K.pad[1];
    return row.map(([id, words, wide = 1]) => {
      const b = { id, kind: "typekey", x, y: top + K.pad[0] + r * (K.height + K.gap), w: wide * unit - K.gap, h: K.height, lines: [words] };
      x += wide * unit;
      return b;
    });
  });
  return { keys, height };
}
var PADS = {
  number: { name: "123", rows: ["789", "456", "123", ".0-"] },
  color: { name: "0\u2013F", rows: ["cdef", "89ab", "4567", "0123"] }
};
function layPad(unit, top, pad, does) {
  const K = SHEET_LOOK.keys;
  const tall = (5 * K.height + 4 * K.gap - 3 * K.gap) / 4;
  const at = (id, words, x, wide, r, rows2 = 1) => ({
    id,
    kind: "typekey",
    x: 1 + K.pad[1] + x * unit,
    y: top + K.pad[0] + r * (tall + K.gap),
    w: wide * unit - K.gap,
    h: rows2 * (tall + K.gap) - K.gap,
    lines: [words]
  });
  const { rows } = PADS[pad];
  const each = 6 / rows[0].length;
  return [
    ...pad === "color" ? [at("kb:layer", "ABC", 0, 1.5, 0), at("kb:#", "#", 1.5, 1, 0)] : [at("kb:layer", "ABC", 0, 2.5, 0)],
    at("kb:mic", "Speak", 0, 2.5, 1, 2),
    at("kb:close", "", 0, 2.5, 3),
    ...rows.flatMap((row, r) => [...row].map((c, i) => at(`kb:${c}`, c.toUpperCase(), 2.5 + i * each, each, r))),
    at("kb:back", "", 8.5, 2.5, 0),
    at("kb:done", does, 8.5, 2.5, 1, 2),
    at("kb:left", "", 8.5, 1.25, 3),
    at("kb:right", "", 9.75, 1.25, 3)
  ];
}
var writingWords = (o) => o.says ? [] : [["kb:clear", "Clear"], ...o.paste === false ? [] : [["kb:paste", "Paste"]], ...o.system ? [["kb:system", "Headset's keys"]] : []];
function writingButtons(m, scale, x, y, w, o) {
  const B = SHEET_LOOK.writing.button;
  let right = x + w;
  return writingWords(o).map(([id, words]) => {
    const bw = 2 + 2 * B.padX + m(words, font(scale, B.text));
    right -= bw;
    const b = { id, kind: "typekey", x: right, y: y + (SHEET_LOOK.writing.head - B.height) / 2 - 1, w: bw, h: B.height, lines: [words] };
    right -= SHEET_LOOK.rows.gap;
    return b;
  });
}
function writingPlaces(m, scale, keys, field, x, y, w, o) {
  return { keys, field, buttons: writingButtons(m, scale, x, y, w, o), words: { x, y: y + SHEET_LOOK.writing.head + SHEET_LOOK.writing.gap, w, h: writingBox(m, scale, w, o).h } };
}
function drawWriting(g, label, o, p, x, y, w) {
  const W2 = SHEET_LOOK.writing;
  const { ink, acc, glass, textAt, scale } = p;
  const m = (t, f2) => (g.font = f2, g.measureText(t).width);
  const spare = w - writingWords(o).reduce((n, [, t]) => n + 2 + 2 * W2.button.padX + m(t, font(scale, W2.button.text)) + SHEET_LOOK.rows.gap, 0);
  const short = (words, f2) => {
    while (words.length > 1 && m(words, f2) > spare) words = `${words.replace(/…$/, "").slice(0, -1).trimEnd()}\u2026`;
    return words;
  };
  if (o.says) {
    const small = font(scale, W2.says);
    const said = wrapWords(m, o.says, small, spare);
    if (m(o.says, font(scale)) <= spare) textAt(o.says, x, y + W2.head / 2 - 1, font(scale), ink(1));
    else [said[0] ?? "", short(said.slice(1).join(" "), small)].forEach((line, i) => textAt(line, x, y + W2.head * (0.22 + 0.5 * i), small, ink(1)));
  } else textAt(short(label, font(scale)), x, y + W2.head / 2 - 1, font(scale), ink(SHEET_LOOK.row.detailInk));
  const { lines, h } = writingBox(m, scale, w, o);
  const top = y + W2.head + W2.gap;
  p.box(x, top, w, h, SHEET_LOOK.field.boxCorners);
  g.fillStyle = glass(SHEET_LOOK.field.boxGlass);
  g.fill();
  g.strokeStyle = acc(SHEET_LOOK.row.onEdge);
  g.stroke();
  const f = font(scale, W2.text);
  const each = W2.text * S * scale * LH;
  const { caret, at, from } = writingLines(lines, o);
  lines.slice(from, from + (o.most ?? W2.most)).forEach((l, i) => textAt(l.text, x + 1 + W2.pad[1], top + 1 + W2.pad[0] + (i + 0.5) * each, f, ink(1)));
  g.fillStyle = acc(1);
  g.fillRect(x + 1 + W2.pad[1] + m(o.words.slice(lines[at].from, caret), f) + 0.5, top + 1 + W2.pad[0] + (at - from) * each + 1.5, 2, each - 3);
}
var KEY_SIGNS = {
  "kb:back": "M9 6h11v12H9l-6-6zM12 9.5l5 5M17 9.5l-5 5",
  "kb:shift": "M12 4l8 8h-4.5v7h-7v-7H4z",
  "kb:left": "M20 12H4M10 6l-6 6 6 6",
  "kb:right": "M4 12h16M14 6l6 6-6 6",
  "kb:enter": "M20 6v7H5M10 8l-5 5 5 5",
  "kb:close": "M5 9l7 7 7-7"
};
function drawKeys(g, L, draw, p, width) {
  const o = draw.writing;
  const { ink, acc, box, textAt, scale } = p;
  const K = SHEET_LOOK.keys;
  const R = SHEET_LOOK.row;
  g.lineWidth = 1;
  g.fillStyle = acc(SHEET_LOOK.rows.line);
  g.fillRect(1, L.keys[0].y - K.pad[0], width - 2, 1);
  g.textAlign = "center";
  for (const b of [...L.buttons, ...L.keys]) {
    if (!inPart(draw, b)) continue;
    const small = L.buttons.includes(b);
    const main = b.id === "kb:done";
    const on = b.id === "kb:mic" && !!o.listening || b.id === "kb:shift" && !!o.shift;
    const round = small ? SHEET_LOOK.writing.button.corners : K.corners;
    box(b.x, b.y, b.w, b.h, round);
    g.fillStyle = main ? acc(R.primaryFill) : on ? acc(R.hoverFill) : ink(small ? 0 : 0.06);
    g.fill();
    g.strokeStyle = main ? acc(R.primaryEdge) : on ? acc(R.onEdge) : ink(small ? SHEET_LOOK.foot.close.edge : R.edge);
    g.stroke();
    if (o.aimed?.includes(b.id)) lightAimed(g, box, ink, b, round);
    const mid = b.y + b.h / 2;
    const words = b.id === "kb:mic" && o.listening ? "Listening" : b.lines?.[0] ?? "";
    const color = on ? acc(1) : ink(b.id === "kb:mic" && o.deaf ? 0.4 : 1);
    const f = font(scale, small ? SHEET_LOOK.writing.button.text : [...words].length === 1 ? K.letter : K.word, main ? R.primaryWeight : 500);
    if (KEY_SIGNS[b.id]) {
      const size = SHEET_LOOK.text.icon * S * scale;
      g.save();
      g.translate(b.x + (b.w - size) / 2, mid - size / 2);
      g.scale(size / 24, size / 24);
      g.lineWidth = SHEET_LOOK.text.iconLine * skinNow.iconWeight;
      g.lineCap = g.lineJoin = "round";
      g.strokeStyle = color;
      g.stroke(new Path2D(KEY_SIGNS[b.id]));
      g.restore();
    } else if (b.id === "kb:mic") {
      const size = SHEET_LOOK.text.icon * S * scale;
      g.font = f;
      const wide = size + 6 + g.measureText(words).width;
      iconAt(g, "mic", b.x + (b.w - wide) / 2, mid - size / 2, size, color);
      g.textAlign = "left";
      textAt(words, b.x + (b.w - wide) / 2 + size + 6, mid, f, color);
      g.textAlign = "center";
    } else textAt(words, b.x + b.w / 2, mid, f, color);
    const second = !o.byHand && o.layer !== "number" && { "kb:,": "!", "kb:.": "?" }[b.id];
    if (second) textAt(second, b.x + b.w - 9, b.y + 11, font(scale, K.second), ink(0.6));
  }
  g.textAlign = "left";
}
function layAsk(view, o) {
  useSkin(view, "console");
  const scale = (view.theme.scale || 1) * skinNow.size;
  const pad = 1 + SHEET_LOOK.rows.pad;
  const x = pad + SHEET_LOOK.field.pad[1];
  const w = o.width - 2 * x;
  const { says: _said, ...quiet } = o.writing;
  const beside = writingButtons(o.measure, scale, x, 0, w, quiet).reduce((n, b) => Math.min(n, b.x), x + w) - x - SHEET_LOOK.rows.gap;
  const label = o.measure(o.title, font(scale)) <= beside ? o.title : "";
  const title = label ? [] : wrapWords(o.measure, o.title, font(scale, 1, 600), w).slice(0, 3);
  const y = pad + 4 + (title.length ? title.length * S * scale * LH + 4 : 0);
  const h = SHEET_LOOK.writing.head + SHEET_LOOK.writing.gap + writingBox(o.measure, scale, w, o.writing).h;
  const top = y + h + SHEET_LOOK.rows.pad;
  const { keys, height } = layKeys(o.width, top, o.writing);
  return { width: o.width, height: Math.ceil(top + height + 1), title, label, writing: writingPlaces(o.measure, scale, keys, { x, y, w, h }, x, y, w, o.writing) };
}
var ASK_ACROSS = 790;
var layAsks = (view, panel, title, writing, measure) => {
  const L = layAsk(view, { measure, width: ASK_ACROSS, title, writing });
  const by = Math.min(panel.width / ASK_ACROSS, panel.height / L.height);
  return { y: Math.floor(panel.height - L.height * by), by, L };
};
var placesOn = ({ y, by, L: { writing: w } }) => {
  const on = (b) => ({ ...b, x: b.x * by, y: y + b.y * by, w: b.w * by, h: b.h * by });
  return { keys: w.keys.map(on), buttons: w.buttons.map(on), words: on(w.words), field: on(w.field) };
};
function drawAsk(g, view, L, o) {
  const C0 = useSkin(view, "console");
  const scale = (view.theme.scale || 1) * skinNow.size;
  const [A, I, Gl, Wn] = [C0.accent, C0.ink, C0.glass, C0.warn].map(rgb);
  const p = {
    acc: (a) => `rgba(${A}, ${a})`,
    ink: (a) => `rgba(${I}, ${a})`,
    glass: (a) => `rgba(${Gl}, ${a})`,
    warn: (a) => `rgba(${Wn}, ${a})`,
    scale,
    box(x, y, w, h, r) {
      g.beginPath();
      g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, corners(r));
    },
    textAt(words, x, y, f, color, middle = true) {
      g.font = f;
      g.fillStyle = color;
      g.textBaseline = middle ? "middle" : "top";
      g.fillText(words, x, y);
    }
  };
  g.setTransform(o.scale, 0, 0, o.scale, -(o.part?.x ?? 0) * o.scale, -(o.part?.y ?? 0) * o.scale);
  g.clearRect(0, 0, L.width, L.height);
  g.textAlign = "left";
  p.box(0, 0, L.width, L.height, o.joined ? [0, 0, SHEET_LOOK.sheet.corners[2], SHEET_LOOK.sheet.corners[3]] : SHEET_LOOK.sheet.corners);
  g.fillStyle = p.glass(groundOf(o));
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = p.acc(SHEET_LOOK.glass.edge);
  g.stroke();
  const { field } = L.writing;
  L.title.forEach((line, i) => p.textAt(line, field.x, field.y - 4 - (L.title.length - i - 0.5) * S * scale * LH, font(scale, 1, 600), p.ink(1)));
  drawWriting(g, L.label, o.writing, p, field.x, field.y, field.w);
  drawKeys(g, L.writing, o, p, L.width);
}

// packages/sdk/src/own-key-sheet.ts
import * as THREE2 from "three";
function createKeySheet(o) {
  const plain = { title: "", sections: [], theme: { ...DEFAULT_THEME, accent: o.accent, ink: o.ink } };
  const material = new THREE2.MeshBasicMaterial({ transparent: true, toneMapped: false, depthTest: false, depthWrite: false });
  const mesh = new THREE2.Mesh(new THREE2.PlaneGeometry(1, 1), material);
  mesh.name = "keyboard-sheet";
  mesh.renderOrder = 32;
  mesh.visible = false;
  const [words] = sheetPlaces(mesh);
  const canvas = document.createElement("canvas");
  const small = document.createElement("canvas");
  const pen = document.createElement("canvas").getContext("2d");
  const measure = (text, f) => (pen.font = f, pen.measureText(text).width);
  let L = null;
  let last = null;
  let drawn = "";
  let view = plain;
  const sheet = {
    mesh,
    title: "",
    write(w) {
      last = w;
      mesh.visible = !!w;
      if (!w) return void (drawn = "");
      view = keyLookOfPage() ?? plain;
      L = layAsk(view, { measure, width: KEY_SHEET.width, title: sheet.title, writing: w });
      const { words: _w, caret: _c, ...rest } = w;
      const sig = JSON.stringify([rest, !!w.says, sheet.title, view.theme, view.looks, L.height]);
      if (sig !== drawn) {
        drawn = sig;
        canvas.width = L.width * KEY_SHEET_SCALE;
        canvas.height = L.height * KEY_SHEET_SCALE;
        drawAsk(canvas.getContext("2d"), view, L, { scale: KEY_SHEET_SCALE, writing: w });
        paintOn(mesh, canvas);
        words.clear();
        const keysTall = L.height - L.writing.keys[0].y;
        mesh.scale.set(L.width * KEY_SHEET.perPx, L.height * KEY_SHEET.perPx, 1);
        mesh.position.set(0, (L.height / 2 - keysTall) * KEY_SHEET.perPx, 0);
        return;
      }
      const part = fieldPart(L.writing.field);
      small.width = part.w * KEY_SHEET_SCALE;
      small.height = part.h * KEY_SHEET_SCALE;
      drawAsk(small.getContext("2d"), view, L, { scale: KEY_SHEET_SCALE, writing: w, part });
      words.show(small, part, L);
    },
    get keys() {
      const at = L;
      const w = last;
      if (!at || !w) return null;
      return { ...at.writing, surface: mesh, width: at.width, height: at.height, round: keyRound(view), caretAt: (x, y) => caretAt(view, "console", measure, at.writing.words, w, x, y) };
    },
    dispose() {
      mesh.geometry.dispose();
      material.map?.dispose();
      material.dispose();
    }
  };
  return sheet;
}

// packages/sdk/src/keyboard.ts
var ENDING_SAID = "Working out what you said\u2026 Press again to go on without it.";
var W = 1024;
var SHOW = 300;
var KEYS = 520;
var LIVE_STRIP = 92;
var WIDTH = 0.8;
var WORDS = "words";
var HOLD = { quick: 0.4, waits: 0.45, every: 0.09, wordsAfter: 1.7, wordEvery: 0.24, shown: 0.12 };
var REPEATS = /* @__PURE__ */ new Set(["back", "up", "down", "left", "right", "pgup", "pgdn"]);
var AT_THE_END = /* @__PURE__ */ new Set(["mic", "paste", "system", "clear"]);
var BOARD_KEY = { round: 16, edge: 5 };
function createKeys(o) {
  writeWith(menu_writing_exports);
  const accent = `#${new THREE3.Color(o.accent ?? 16758364).getHexString()}`;
  const ink = o.textColor ?? "#eef5fb";
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = SHOW + KEYS;
  const g = canvas.getContext("2d");
  const texture = new THREE3.CanvasTexture(canvas);
  texture.colorSpace = THREE3.SRGBColorSpace;
  texture.anisotropy = 8;
  const board = new THREE3.Mesh(new THREE3.PlaneGeometry(WIDTH, WIDTH * canvas.height / W), new THREE3.MeshBasicMaterial({ map: texture, toneMapped: false, transparent: true }));
  board.name = "keyboard";
  const group = o.group ?? new THREE3.Group();
  group.name = "keyboard";
  group.add(board);
  const marks = createKeyMarks();
  group.add(marks.mesh);
  const own = createKeySheet({ accent, ink });
  group.add(own.mesh);
  const front = createInFront();
  group.visible = false;
  o.scene.add(group);
  const unread = kitBoard(group);
  let entry = new TextEntry();
  let title = "";
  let keys = [];
  let keptKeys = null;
  let seat = null;
  let laid = null;
  let onWords = { x: 0, y: 0 };
  let unsettled = "";
  let ending = false;
  let leaving = false;
  let unworn = null;
  const over = /* @__PURE__ */ new Map();
  const held = /* @__PURE__ */ new Map();
  const lately = /* @__PURE__ */ new Map();
  let clock = 0;
  let done = null;
  let gaveUp;
  let stale = true;
  let field = null;
  let live = null;
  const voice = o.voice ?? createVoice({ session: o.session });
  let notice = "";
  const say = (message) => {
    notice = message;
    stale = true;
  };
  const canPaste = () => typeof navigator !== "undefined" && typeof navigator.clipboard?.readText === "function";
  const systemOffered = () => !!o.session?.()?.isSystemKeyboardSupported;
  const deaf = () => voice.state === "idle" && !voice.source;
  const lay = () => {
    if (live) keys = placeLiveKeys(live.keys.layer, { mic: true });
    stale = true;
  };
  const surfaceNow = () => laid ? { surface: laid.surface, width: laid.width, height: laid.height, area: keyArea(laid), round: laid.round, edge: SHEET_LOOK.aimed.line } : { surface: board, width: W, height: canvas.height, area: { x: 0, y: SHOW, w: W, h: KEYS }, ...BOARD_KEY };
  const keyArea = (L) => {
    const y = L.keys[0].y - SHEET_LOOK.keys.pad[0];
    return { x: 0, y, w: L.width, h: L.height - y };
  };
  const boxOf = (k, { area } = surfaceNow()) => ({ x: area.x + k.x * area.w, y: area.y + k.y * area.h, w: k.width * area.w, h: k.height * area.h });
  const spaced = (text) => {
    const [before, after] = [entry.value.slice(0, entry.caret), entry.value.slice(entry.caret)];
    return `${before && !/\s$/.test(before) ? " " : ""}${text}${after && !/^\s/.test(after) ? " " : ""}`;
  };
  const tellSheet = () => {
    if (!seat) return;
    const more = unsettled ? spaced(unsettled) : "";
    const caret = entry.caret + more.length;
    const byHand = entry.shift !== "off" && !entry.auto;
    seat.sheet.write(
      {
        id: seat.id,
        words: entry.value.slice(0, entry.caret) + more + entry.value.slice(entry.caret),
        caret,
        does: seat.does,
        layer: entry.layer,
        ...entry.pad ? { pad: entry.pad } : {},
        shift: entry.shift !== "off",
        byHand,
        paste: canPaste(),
        system: systemOffered(),
        lines: entry.multiline,
        listening: voice.state === "listening",
        ...deaf() ? { deaf: true } : {},
        ...notice ? { says: notice } : {}
      },
      // The headset gone, the menu goes too: the words still on their way are waited for (`putAway`).
      () => {
        if (leaving) return;
        tellSheet();
        finish(null);
      }
    );
  };
  const write = () => {
    tellSheet();
    if (!seat) return;
    const L = seat.sheet.keys;
    if (!L) {
      if (rests()) return;
      if (seat.sheet !== own) sitOnOwn();
      return;
    }
    if (laid && laid.keys === L.keys && laid.buttons === L.buttons) return void (laid = L);
    laid = L;
    const area = keyArea(L);
    keys = [...L.keys, ...L.buttons].map((b) => {
      const id = b.id.slice(3);
      return { id, label: b.lines?.[0] ?? id, kind: kindOfKey(id), w: 1, x: (b.x - area.x) / area.w, y: (b.y - area.y) / area.h, width: b.w / area.w, height: b.h / area.h };
    });
  };
  const rests = () => !!done && !!seat?.sheet.waits;
  let rested = false;
  const sitOnOwn = () => {
    own.title = title;
    seat = { sheet: own, id: "", does: seat?.does ?? "Done" };
    laid = null;
    group.visible = true;
    front.begin(false);
    front.update(0, o.camera, group);
    write();
  };
  const paint = () => {
    stale = false;
    if (!live) return write();
    g.clearRect(0, 0, W, canvas.height);
    const top = SHOW - LIVE_STRIP;
    g.fillStyle = "rgba(10, 16, 24, 0.94)";
    g.beginPath();
    g.roundRect(0, top, W, SHOW - 16 - top, 26);
    g.fill();
    g.textBaseline = "top";
    g.fillStyle = accent;
    g.font = "bold 30px system-ui, sans-serif";
    g.fillText(notice || (live.keys.ctrl ? `${title}. Ctrl is on for the next key.` : title), 36, top + 22, W - 72);
    for (const k of keys) {
      const [x, y, w, h] = [k.x * W, SHOW + k.y * KEYS, k.width * W, k.height * KEYS];
      const shift = live.keys.shift;
      const on = k.kind === "shift" && shift !== "off" || k.kind === "ctrl" && live.keys.ctrl || k.kind === "mic" && voice.state !== "idle";
      g.fillStyle = on ? accent : k.kind === "char" || k.kind === "space" ? "#162231" : k.kind === "done" ? "#24384c" : "#0e1722";
      g.beginPath();
      g.roundRect(x, y, w, h, 16);
      g.fill();
      if (k.kind === "shift" && shift === "lock") {
        g.fillStyle = "#04070b";
        g.fillRect(x + w / 2 - 22, y + h - 16, 44, 5);
      }
      g.fillStyle = on ? "#04070b" : ink;
      g.globalAlpha = k.kind === "mic" && deaf() ? 0.4 : 1;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.font = k.kind === "char" ? "44px system-ui, sans-serif" : "bold 28px system-ui, sans-serif";
      g.fillText(live.keys.label(k), x + w / 2, y + h / 2 + 2, w - 12);
      g.globalAlpha = 1;
      g.textAlign = "left";
    }
    texture.needsUpdate = true;
  };
  const tellBrowser = () => keysAreUp(group, api.open && !leaving && (o.session ? !!o.session() : pageInVr()));
  const awake = () => document.visibilityState === "visible" && keysToldAgain();
  document.addEventListener?.("visibilitychange", awake);
  const whileWorn = () => {
    takenOff();
    const session = o.session?.();
    if (!session?.addEventListener) return;
    const back = () => session.visibilityState === "visible" && keysToldAgain();
    const gone = () => {
      removeEventListener("keydown", onKey, true);
      removeEventListener("paste", onPaste, true);
      group.visible = false;
      leaving = true;
      tellBrowser();
      putAway();
      setTimeout(() => leaving && voice.state === "listening" && strike("mic"));
    };
    session.addEventListener("end", gone);
    session.addEventListener("visibilitychange", back);
    unworn = () => {
      session.removeEventListener("end", gone);
      session.removeEventListener("visibilitychange", back);
    };
  };
  const takenOff = () => {
    unworn?.();
    unworn = null;
    leaving = false;
  };
  const putAway = () => {
    if (!leaving || ["listening", "working"].includes(voice.state)) return;
    if (done) tellSheet();
    finish(null);
    closeLive();
  };
  const finish = (value) => {
    if (!done) return;
    voice.cancel();
    notice = unsettled = "";
    ending = false;
    takenOff();
    const resolve = done;
    const was = seat;
    done = null;
    seat = laid = null;
    keys = [];
    held.clear();
    marks.show([]);
    group.visible = false;
    was?.sheet.write(null);
    over.clear();
    lately.clear();
    field?.remove();
    field = null;
    removeEventListener("keydown", onKey, true);
    removeEventListener("paste", onPaste, true);
    tellBrowser();
    resolve(value);
  };
  const giveUp = () => {
    gaveUp?.();
    finish(null);
  };
  const end = () => {
    if (ending || !["listening", "working"].includes(voice.state)) return finish(entry.value);
    ending = true;
    if (voice.state === "listening") speak();
    if (ending) say(ENDING_SAID);
  };
  const speak = () => {
    const into = entry;
    voice.toggle({
      onText(text) {
        unsettled = "";
        if (into === entry) into.type(spaced(text));
        stale = true;
      },
      onWords(text) {
        unsettled = into === entry ? text : "";
        stale = true;
      },
      say
    });
  };
  const onKey = (e) => {
    if (e.target === field) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    let handled = true;
    if (e.key === "Escape") giveUp();
    else if (e.key === "Backspace") entry.erase();
    else if (e.key === "Enter") {
      if (entry.multiline && !e.shiftKey) entry.type("\n");
      else end();
    } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") entry.step(e.key === "ArrowLeft" ? -1 : 1);
    else if (e.key === "Home" || e.key === "End") entry.moveTo(e.key === "Home" ? 0 : entry.value.length);
    else if (e.key.length === 1 || [...e.key].length === 1) entry.type(e.key);
    else handled = e.key.length > 1 && !/^F\d+$/.test(e.key);
    if (handled) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
    stale = true;
  };
  const onPaste = (e) => {
    if (e.target === field) return;
    const text = e.clipboardData?.getData("text/plain");
    if (!text) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    entry.type(text);
    stale = true;
  };
  const pasteInto = async (into) => {
    let text;
    try {
      text = await navigator.clipboard.readText();
    } catch {
      text = null;
    }
    if (into !== entry || !done) return;
    if (text) {
      into.type(text);
      notice = "";
      lay();
      return;
    }
    if (text === "") return say(PASTE_SAID.empty);
    if (systemOffered()) {
      say(PASTE_SAID.toSystem);
      useSystem();
    } else say(PASTE_SAID.refused());
  };
  const useSystem = () => {
    if (field) return;
    field = document.createElement("textarea");
    Object.assign(field.style, { position: "fixed", left: "0", bottom: "0", width: "1px", height: "1px", opacity: "0" });
    field.maxLength = entry.maxLength;
    field.value = entry.value;
    field.addEventListener("input", () => {
      entry.set(field.value);
      stale = true;
    });
    document.body.append(field);
    field.focus();
  };
  const unheard = voice.subscribe(() => {
    if (!done && !live) return;
    lay();
    if (voice.state === "idle") unsettled = "";
    if (leaving) return queueMicrotask(putAway);
    if (!ending) return;
    if (voice.state === "kept") ending = false;
    else if (voice.state === "idle") queueMicrotask(() => ending && finish(entry.value));
  });
  const at = new THREE3.Vector3();
  const facing = new THREE3.Vector3();
  const local = new THREE3.Vector3();
  const putUnder = () => {
    o.camera.getWorldPosition(at);
    o.camera.getWorldDirection(facing);
    facing.y = 0;
    if (facing.lengthSq() < 1e-6) facing.set(0, 0, -1);
    facing.normalize();
    group.position.set(at.x + facing.x * 0.62, Math.max(0.42, at.y - 0.58), at.z + facing.z * 0.62);
    group.rotation.set(-42 * (Math.PI / 180), Math.atan2(-facing.x, -facing.z), 0, "YXZ");
    group.visible = true;
  };
  const closeLive = () => {
    if (!live) return;
    const was = live;
    live = null;
    takenOff();
    over.clear();
    lately.clear();
    voice.cancel();
    notice = "";
    if (!done) group.visible = false;
    tellBrowser();
    was.o.onClose?.();
  };
  const keyOf = (hit) => {
    const id = hit?.startsWith("kb:") ? hit.slice(3) : "";
    if (live) return id || null;
    return id === "cancel" ? "close" : id === "enter" && !entry.multiline ? "done" : id || null;
  };
  const strike = (id) => {
    if (live) {
      const what2 = live.keys.press(id, keys);
      if (what2 && "close" in what2) return closeLive();
      const to = live.o;
      if (what2 && "mic" in what2) voice.toggle({ onText: (text) => to.onKey(`${text} `), say });
      lay();
      if (what2 && "send" in what2) live.o.onKey(what2.send);
      return;
    }
    if (!done) return;
    if (id === WORDS) {
      if (laid) entry.moveTo(laid.caretAt(onWords.x, onWords.y));
      return lay();
    }
    const what = entry.press(id, keys);
    if (what === "mic") speak();
    if (what === "done") return end();
    if (what === "cancel") return giveUp();
    if (what === "system") useSystem();
    if (what === "paste") void pasteInto(entry);
    lay();
  };
  const api = {
    group,
    get open() {
      return !!done && !rests() || !!live;
    },
    get inMenu() {
      return !!done && !!seat && seat.sheet !== own;
    },
    get isLive() {
      return !!live;
    },
    live(l) {
      if (done) finish(null);
      closeLive();
      live = { keys: new LiveKeys(), o: l };
      title = l.title;
      lay();
      board.visible = true;
      putUnder();
      whileWorn();
      tellBrowser();
      voice.warm?.();
    },
    closeLive,
    ask(a) {
      if (done) finish(null);
      closeLive();
      entry = new TextEntry({ ...a.value !== void 0 ? { value: a.value } : {}, ...a.multiline !== void 0 ? { multiline: a.multiline } : {}, ...a.maxLength !== void 0 ? { maxLength: a.maxLength } : {}, ...a.fits ? { fits: a.fits } : {} });
      title = a.title;
      board.visible = false;
      const text = new Promise((resolve) => done = resolve);
      gaveUp = a.gaveUp;
      seat = { sheet: a.on ?? own, id: a.id ?? "", does: a.does || "Done" };
      if (a.on) write();
      else sitOnOwn();
      whileWorn();
      tellBrowser();
      voice.warm?.();
      addEventListener("keydown", onKey, true);
      addEventListener("paste", onPaste, true);
      return text;
    },
    cancel() {
      finish(null);
      closeLive();
    },
    pick(raycaster) {
      if (!done && !live || rests()) return null;
      const on = surfaceNow();
      const hit = raycaster.intersectObject(on.surface, false)[0];
      if (!hit?.uv) return null;
      const x = hit.uv.x * on.width;
      const y = (1 - hit.uv.y) * on.height;
      const { area } = on;
      const inside = (b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
      const onKeys = inside(area);
      if (laid) {
        if (!onKeys && !inside(laid.field) && seat.sheet !== own) return null;
      } else if (y < SHOW - LIVE_STRIP) return null;
      noteHit(raycaster, hit);
      if (onKeys) return `kb:${keyMeant(keys.filter((k) => k.y >= 0), (x - area.x) / area.w, (y - area.y) / area.h)?.id ?? ""}`;
      const small = laid && keys.find((k) => k.y < 0 && inside(boxOf(k, on)));
      if (small) return `kb:${small.id}`;
      if (!laid || !inside(laid.words)) return "kb:";
      onWords = { x, y };
      return `kb:${WORDS}`;
    },
    boards() {
      if (!done && !live || rests()) return [];
      const worn = seat?.sheet.worn;
      if (keptKeys?.keys !== keys || keptKeys.worn !== worn) {
        const on = surfaceNow();
        const boxes = keys.map((k) => ({ id: `kb:${k.id}`, ...boxOf(k, on), ...endsWriting(k) || k.kind === "clear" ? { careful: true } : {} }));
        if (laid) boxes.push({ id: `kb:${WORDS}`, x: laid.words.x, y: laid.words.y, w: laid.words.w, h: laid.words.h });
        const areas = live ? [{ x: 0, y: SHOW - LIVE_STRIP, w: W, h: KEYS + LIVE_STRIP }] : seat?.sheet !== own && laid ? [on.area, laid.field] : null;
        keptKeys = { keys, worn, boards: [{ surface: on.surface, width: on.width, height: on.height, boxes, ...areas ? { areas } : {}, ...worn ? { worn } : {}, menu: true }] };
      }
      return keptKeys.boards;
    },
    aim(hit, hand = -1) {
      const id = keyOf(hit);
      if (id) over.set(hand, id);
      else over.delete(hand);
    },
    down(hit, hand) {
      const id = keyOf(hit);
      if (id === WORDS && done) {
        held.set(hand, { id: "", since: clock, next: Infinity, late: false });
        strike(id);
        return true;
      }
      const k = id && (done || live) ? keys.find((x) => x.id === id) : void 0;
      const late = !!k && (endsWriting(k) || AT_THE_END.has(k.kind));
      held.set(hand, { id: k?.id ?? "", since: clock, next: k && REPEATS.has(k.kind) ? clock + HOLD.waits : Infinity, late });
      if (!k) return false;
      over.set(hand, k.id);
      if (!late) strike(k.id);
      return true;
    },
    up(hit, hand) {
      const was = held.get(hand);
      if (!was) return false;
      held.delete(hand);
      if (was.id) lately.set(was.id, Math.max(clock, was.since + HOLD.shown));
      if (was.late && (keyOf(hit) === was.id || clock - was.since <= HOLD.quick)) strike(was.id);
      return true;
    },
    drop(hand) {
      held.delete(hand);
      over.delete(hand);
    },
    press(hit) {
      const id = keyOf(hit);
      if (id) strike(id);
    },
    pointOf(hit) {
      if (!done && !live) return null;
      if (stale) paint();
      const id = keyOf(hit);
      const k = keys.find((x) => x.id === id);
      const on = surfaceNow();
      const box = k ? boxOf(k, on) : id === WORDS && laid ? laid.words : null;
      if (!box) return null;
      const size = on.surface.geometry.parameters;
      local.set(((box.x + box.w / 2) / on.width - 0.5) * size.width, (0.5 - (box.y + box.h / 2) / on.height) * size.height, 0);
      on.surface.updateWorldMatrix(true, false);
      return on.surface.localToWorld(local.clone());
    },
    voice,
    info: () => ({ voice: voice.state, notice, open: !!done || !!live, live: !!live, title, value: live ? "" : entry.value, layer: live ? live.keys.layer : entry.layer, shift: live ? live.keys.shift : entry.shift, ctrl: !!live?.keys.ctrl, keys: keys.map((k) => k.id) }),
    update(t) {
      const sincePut = Math.max(0, Math.min(0.1, t - clock));
      clock = t;
      if (!done && !live || leaving) return;
      tellBrowser();
      if (rests()) {
        rested = true;
        held.clear();
        over.clear();
        return marks.show([]);
      }
      if (rested) stale = true;
      rested = false;
      if (seat?.sheet === own) front.update(sincePut, o.camera, group);
      else if (seat && !seat.sheet.keys) sitOnOwn();
      for (const [hand, h] of held) {
        if (clock < h.next || over.get(hand) !== h.id) continue;
        const words = !live && clock - h.since > HOLD.wordsAfter;
        h.next = clock + (words ? HOLD.wordEvery : HOLD.every);
        if (words) {
          entry.eraseWord();
          stale = true;
        } else strike(h.id);
      }
      if (stale) paint();
      for (const [id, until] of lately) if (clock >= until) lately.delete(id);
      const on = surfaceNow();
      const lit = /* @__PURE__ */ new Map();
      const mark = (id, pressed) => {
        const k = keys.find((x) => x.id === id);
        if (!k) return;
        const b = boxOf(k, on);
        lit.set(id, { x: b.x - on.width / 2, y: on.height / 2 - b.y, w: b.w, h: b.h, pressed: pressed || !!lit.get(id)?.pressed });
      };
      for (const id of over.values()) mark(id, false);
      for (const h of held.values()) mark(h.id, true);
      for (const id of lately.keys()) mark(id, true);
      const { mesh } = marks;
      const { surface } = on;
      if (mesh.parent !== surface.parent) surface.parent?.add(mesh);
      mesh.quaternion.copy(surface.quaternion);
      mesh.scale.setScalar(surface.geometry.parameters.width * surface.scale.x / on.width);
      mesh.position.set(0, 0, 15e-4).applyQuaternion(surface.quaternion).add(surface.position);
      mesh.renderOrder = surface.renderOrder + 0.5;
      mesh.material.depthTest = surface.material.depthTest;
      marks.show([...lit.values()], on);
    },
    dispose() {
      finish(null);
      closeLive();
      document.removeEventListener?.("visibilitychange", awake);
      unheard();
      unread();
      o.scene.remove(group);
      marks.mesh.removeFromParent();
      marks.dispose();
      own.dispose();
      board.geometry.dispose();
      board.material.dispose();
      texture.dispose();
    }
  };
  return api;
}
export {
  createKeys
};
