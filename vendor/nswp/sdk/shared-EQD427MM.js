import {
  DEFAULT_THEME,
  LOOK_CONTRAST,
  readableOn,
  rgb
} from "./shared-WKG76TKC.js";

// packages/sdk/src/ui/mark.ts
var MARK = {
  /** The tile: its size, the round of its top corners and of its bottom ones, and its edge. */
  tile: { w: 44, h: 48, top: 22, bottom: 8, edge: 1 },
  /** The arch: its size, where it stands in the tile, the round of its top (a half circle) and of its foot. */
  arch: { w: 18, h: 24, x: 13, y: 11, top: 9, bottom: 2 },
  /** The line it stands on: how far it reaches past the arch on each side, how thick, and how far below its foot. */
  sill: { over: 3, h: 2, below: 3 },
  /** How far the arch's glow reaches. */
  glow: 14,
  /** The arch's fill: the accent at the top, and at the foot. */
  fill: { top: 0.95, foot: 0.25 },
  /** The glow's strength, the tile's glass, and its edge when it isn't lit. */
  glowAlpha: 0.55,
  glass: 0.7,
  edgeAlpha: 0.34
};
var sillBox = () => {
  const { arch, sill } = MARK;
  return [arch.x - sill.over, arch.y + arch.h + sill.below - sill.h, arch.w + sill.over * 2, sill.h];
};
var roundedPath = (c, x, y, w, h, top, bottom) => {
  c.beginPath();
  c.moveTo(x + top, y);
  c.lineTo(x + w - top, y);
  c.arcTo(x + w, y, x + w, y + top, top);
  c.lineTo(x + w, y + h - bottom);
  c.arcTo(x + w, y + h, x + w - bottom, y + h, bottom);
  c.lineTo(x + bottom, y + h);
  c.arcTo(x, y + h, x, y + h - bottom, bottom);
  c.lineTo(x, y + top);
  c.arcTo(x, y, x + top, y, top);
  c.closePath();
};
function paintMark(c, o) {
  const s = o.scale;
  const { tile, arch } = MARK;
  const accent = rgb(o.accent);
  if (o.tile !== false) {
    roundedPath(c, o.x, o.y, tile.w * s, tile.h * s, tile.top * s, tile.bottom * s);
    c.fillStyle = `rgba(${rgb(o.glass)}, ${o.glassAlpha ?? MARK.glass})`;
    c.fill();
    c.lineWidth = Math.max(1, tile.edge * s);
    c.strokeStyle = o.lit ? `rgb(${accent})` : `rgba(${accent}, ${MARK.edgeAlpha})`;
    c.stroke();
  }
  const ax = o.x + arch.x * s;
  const ay = o.y + arch.y * s;
  const fill = c.createLinearGradient(0, ay, 0, ay + arch.h * s);
  fill.addColorStop(0, `rgba(${accent}, ${MARK.fill.top})`);
  fill.addColorStop(1, `rgba(${accent}, ${MARK.fill.foot})`);
  c.save();
  c.shadowColor = `rgba(${accent}, ${MARK.glowAlpha})`;
  c.shadowBlur = MARK.glow * s;
  roundedPath(c, ax, ay, arch.w * s, arch.h * s, arch.top * s, arch.bottom * s);
  c.fillStyle = fill;
  c.fill();
  c.restore();
  const [lx, ly, lw, lh] = sillBox();
  roundedPath(c, o.x + lx * s, o.y + ly * s, lw * s, lh * s, lh / 2 * s, lh / 2 * s);
  c.fillStyle = o.ink;
  c.fill();
}
var colourOr = (value, fallback) => typeof value === "string" && /^#[0-9a-fA-F]{6}$/.test(value) ? value.toLowerCase() : fallback;
function markSvg(o = {}) {
  const accent = colourOr(o.accent, DEFAULT_THEME.accent);
  const ink = colourOr(o.ink, DEFAULT_THEME.ink);
  const glass = colourOr(o.glass, DEFAULT_THEME.glass);
  const { tile, arch, sill } = MARK;
  const tiled = o.tile !== false;
  const pad = MARK.glow;
  const box = tiled ? { x: 0, y: 0, w: tile.w, h: tile.h } : { x: arch.x - sill.over, y: arch.y, w: arch.w + sill.over * 2, h: arch.h + sill.below };
  const vx = box.x - (tiled ? 0 : pad);
  const vy = box.y - (tiled ? 0 : pad);
  const vw = box.w + (tiled ? 0 : pad * 2);
  const vh = box.h + (tiled ? 0 : pad * 2);
  const rounded = (x, y, w, h, top, bottom) => `M${x + top} ${y}H${x + w - top}A${top} ${top} 0 0 1 ${x + w} ${y + top}V${y + h - bottom}A${bottom} ${bottom} 0 0 1 ${x + w - bottom} ${y + h}H${x + bottom}A${bottom} ${bottom} 0 0 1 ${x} ${y + h - bottom}V${y + top}A${top} ${top} 0 0 1 ${x + top} ${y}Z`;
  const [lx, ly, lw, lh] = sillBox();
  const half = tile.edge / 2;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vx} ${vy} ${vw} ${vh}" width="${vw}" height="${vh}">`,
    `<defs><linearGradient id="nswp-mark-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${accent}" stop-opacity="${MARK.fill.top}"/><stop offset="1" stop-color="${accent}" stop-opacity="${MARK.fill.foot}"/></linearGradient>`,
    `<filter id="nswp-mark-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="${MARK.glow / 2}"/></filter></defs>`,
    tiled ? `<path d="${rounded(half, half, tile.w - tile.edge, tile.h - tile.edge, tile.top - half, tile.bottom - half)}" fill="${glass}" stroke="${accent}" stroke-opacity="${MARK.edgeAlpha}" stroke-width="${tile.edge}"/>` : "",
    `<path d="${rounded(arch.x, arch.y, arch.w, arch.h, arch.top, arch.bottom)}" fill="${accent}" opacity="${MARK.glowAlpha}" filter="url(#nswp-mark-glow)"/>`,
    `<path d="${rounded(arch.x, arch.y, arch.w, arch.h, arch.top, arch.bottom)}" fill="url(#nswp-mark-fill)"/>`,
    `<path d="${rounded(lx, ly, lw, lh, lh / 2, lh / 2)}" fill="${ink}"/>`,
    `</svg>`
  ].join("");
}

// packages/sdk/src/ui/sheet-look.ts
var SHEET_LOOK = {
  /** The menu's words: 13 px, 1.35 lines apart. An icon is 1.55 times the words, drawn with lines 1.6 wide (of 24). */
  text: { size: 13, line: 1.35, icon: 1.55, iconLine: 1.6, family: 'ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", sans-serif', mono: 'ui-monospace, "SF Mono", "Cascadia Mono", Menlo, Consolas, monospace' },
  /** Glass: its fill and its edge. */
  glass: { fill: 0.7, edge: 0.34 },
  /**
   * The sheet. At a desk (`desk`, at least that wide and high) it is `wide` across, in two columns; else `narrow`,
   * in one. It is at most `tall` high, or that share of the screen. Its top edge is lit by a line, glowing.
   */
  sheet: { wide: 780, narrow: 480, desk: { width: 900, height: 560 }, side: 20, deskSide: 40, tall: { desk: 780, deskShare: 74, narrow: 640, narrowShare: 70 }, corners: [22, 22, 12, 12], top: { line: 2, glow: 16 } },
  /** The strip of tabs: its room, and each tab. A tab brought into sight is kept `clear` of the arrows at the ends. */
  tabs: { pad: [12, 12, 0], gap: 4, clear: 46, more: { width: 40, inset: 9, fade: 45 }, tab: { pad: [9, 13, 8], gap: 7, corners: 14, under: 2, ink: 0.72, on: 0.1 } },
  /** The list of rows under the strip: its gap, its room, and the line over it. */
  /** The list of rows; where more of it is above or below what shows, that edge fades into the glass over `fade`. */
  rows: { gap: 6, pad: 12, line: 0.22, fade: 28 },
  /**
   * What a hand points at in a headset, whatever it is (a tab, a row, a key): a light in the colour of the words, round
   * it and over it, as the pointer's own dot is. Never in the accent, which says what is open or on.
   */
  aimed: { fill: 0.2, edge: 0.95, line: 2 },
  /** A row to press. */
  row: { height: 46, pad: [8, 12], corners: 10, gap: 12, edge: 0.12, fill: 0.03, hoverFill: 0.13, hoverEdge: 0.7, onEdge: 0.8, primaryFill: 0.26, primaryEdge: 0.85, primaryWeight: 650, state: 0.86, stateInk: 0.6, detail: 0.82, detailAt: 2, detailInk: 0.68 },
  /** A line to read. */
  line: { pad: [4, 12], gap: 12, dim: 0.55, iconDim: 0.55, iconAt: 1 },
  /** A row typed into: a box and its button, and a line under them. */
  field: { pad: [8, 12], gap: [6, 8], box: 40, boxPad: [6, 10], boxCorners: 8, boxEdge: 0.25, boxGlass: 0.6, buttonPad: [6, 14], to: 0.86, toInk: 0.6 },
  /** A song's bar: its words, the bar, and where it is. */
  slide: { pad: [8, 12], gap: [4, 12], bar: 28, time: 0.86, timeInk: 0.7, onEdge: 0.5 },
  /** A row that takes a file, and the line under it. */
  takes: { gap: 4, to: 0.86, toInk: 0.6 },
  /** Choices of colour: small doorways in a row. */
  swatches: { gap: [6, 4], pad: [4, 2, 8] },
  swatch: { width: 66, gap: 6, text: 0.86, ink: 0.8, arch: [38, 44], corners: [19, 5], sill: [46, 2], sillAt: -3, sillInk: 0.25 },
  /** Things with pictures, side by side: each at least `min` wide at a desk, `narrowMin` on a phone. */
  tiles: { min: 112, narrowMin: 104, gap: 8, pad: [2, 0, 4] },
  tile: { pad: [8, 6, 9], gap: 4, corners: [14, 8], text: 0.9, line: 1.2, ink: 0.85, glow: 0.13, letter: 1.9, mark: { size: 24, inset: 6, corners: 8, icon: 15, glass: 0.85, edge: 0.55 } },
  /** A card at the head of a tab: who, or what, it is about. */
  card: { pad: 12, corners: [16, 8], face: 56, gap: [3, 12], edge: 0.45, fill: 0.07, title: 1.15, tag: 0.76, keyline: 0.9, quote: 7, thing: 200 },
  /** A world's own part of a tab, under its name. */
  from: { top: 6, padX: 12, text: 0.82, ink: 0.55 },
  /** A tab's note. */
  note: { pad: [4, 12, 0, 12], inset: 12, text: 0.95, edge: 0.6, ink: 0.78 },
  /** The strip a said line has in the sheet, above its foot: `before`, one line high and `pad` more, then `after`. */
  says: { before: 6, pad: 18, after: 8 },
  /** The foot: keep this tab on the bar, and Close. */
  foot: { pad: [0, 12, 12], gap: 10, pin: { pad: [7, 12], corners: 10, text: 0.93, icon: 16, gap: 7, edge: 0.22, ink: 0.82 }, close: { height: 38, padX: 14, corners: 10, edge: 0.22 } },
  /** The bar of things at hand: its keys, each a small doorway on a sill. */
  bar: { corners: [20, 10], pad: [12, 14, 8], gap: 10, more: 30, theirs: 0.2 },
  key: { width: 62, gap: 7, arch: [52, 54], corners: [26, 7], sill: [60, 2], sillAt: -4, name: 0.84, line: 1.2, ink: 0.82, fill: 0.08, edge: 0.42, sillInk: 0.28, hoverFill: 0.2, onFill: 0.26 }
};
var alpha = (a) => String(a).replace(/^0\./, ".");
var lengths = (p) => p.map((n) => n ? `${n}px` : "0").join(" ");
var FAINT_KEY = 0.45;
var scrollMore = (scroll, room, content) => {
  const most = Math.max(0, content - room);
  return { above: most > 0.5 && scroll > 0.5, below: most > 0.5 && scroll < most - 0.5 };
};

// packages/sdk/src/ui/tabs-whole.ts
function wholeTabsBand(tabs, scroll, width, more, arrow) {
  let from = 0;
  let to = width;
  for (const t of tabs) {
    const x = t.x - scroll;
    if (more.left && x < arrow && x + t.w > from) from = Math.min(width, x + t.w);
    if (more.right && x + t.w > width - arrow && x < to) to = Math.max(0, x);
  }
  if (from < 0) from = 0;
  const whole = tabs.some((t) => t.x - scroll >= from && t.x - scroll + t.w <= to);
  return whole ? { from, to } : { from: 0, to: width };
}
function wholeTabShown(t, scroll, band) {
  const x = t.x - scroll;
  return x >= band.from - 0.5 && x + t.w <= band.to + 0.5;
}

// packages/sdk/src/ui/skin.ts
import { UI_TYPE_STACKS } from "@nswp/core";
var skinnable = (css) => css.replace(
  /(border(?:-[a-z]+)*-radius:\s*)([^;}]+)/g,
  (_all, at, value) => /%|inherit/.test(value) ? at + value : at + value.replace(/(\d+(?:\.\d+)?)px/g, (_px, n) => n === "0" ? "0px" : `calc(${n}px * var(--r, 1))`)
);
var CORNER_ROUNDNESS = { round: 1, soft: 0.5, square: 0 };
var ICON_WEIGHT = { line: 1, bold: 1.6 };
var PIECE_SELECTORS = {
  bar: ".bar, .hotbar, .id, .menu, .quiet, .full",
  console: ".sheet",
  panels: ".chat",
  prompts: ".says, .as",
  meters: ".loading, .target"
};
function skinValues(look, theme) {
  const glass = look.glass ?? theme.glass;
  const colours = {};
  if (look.glass) colours.glass = look.glass;
  for (const k of ["accent", "ink", "warn"]) if (look[k]) colours[k] = readableOn(look[k], glass, LOOK_CONTRAST[k]);
  if (look.glass && !look.ink) colours.ink = readableOn(theme.ink, glass, LOOK_CONTRAST.ink);
  return {
    ...look.corners ? { roundness: CORNER_ROUNDNESS[look.corners] } : {},
    ...look.type ? { font: UI_TYPE_STACKS[look.type] } : {},
    ...look.icons ? { iconWeight: ICON_WEIGHT[look.icons] } : {},
    ...look.size !== void 0 ? { size: look.size } : {},
    colours
  };
}
function declarations(look, theme) {
  const v = skinValues(look, theme);
  const out = [];
  if (v.roundness !== void 0) out.push(`--r: ${v.roundness}`);
  if (v.font) out.push(`--font: ${v.font}`);
  if (v.iconWeight !== void 0) out.push(`--icon-w: ${v.iconWeight}`);
  if (v.size !== void 0) out.push(`--s: ${Math.round(theme.scale * v.size * 1e3) / 1e3}`);
  for (const [k, c] of Object.entries(v.colours)) out.push(`--${k}: ${rgb(c)}`);
  return out.join("; ");
}
function skinCss(looks, theme) {
  const { size: _size, ...whole } = looks.whole;
  const rules = [];
  const host = declarations(whole, theme);
  if (host) rules.push(`:host { ${host}; }`);
  for (const [piece, look] of Object.entries(looks.pieces)) {
    const d = declarations(look, theme);
    if (d) rules.push(`:is(${PIECE_SELECTORS[piece]}) { ${d}; }`);
  }
  return rules.join("\n");
}
function skinOf(looks, piece, theme) {
  return skinValues({ ...looks.whole, ...looks.pieces[piece] ?? {} }, theme);
}

export {
  SHEET_LOOK,
  alpha,
  lengths,
  FAINT_KEY,
  scrollMore,
  wholeTabsBand,
  wholeTabShown,
  skinnable,
  PIECE_SELECTORS,
  skinCss,
  skinOf,
  MARK,
  paintMark,
  markSvg
};
