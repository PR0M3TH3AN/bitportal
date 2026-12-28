import {
  LOOK_CONTRAST,
  readableOn,
  rgb
} from "./shared_HACYA4NO.js";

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
function tabMovedAway(was, now) {
  const slid = !!was && (now.at > was.at + 1 || now.at < was.at - 1 && !now.end);
  return !!was && !slid && was.seen && !now.seen && was.id === now.id && (was.x !== now.x || was.w !== now.w || was.wide !== now.wide);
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
  wholeTabsBand,
  tabMovedAway,
  wholeTabShown,
  skinnable,
  PIECE_SELECTORS,
  skinCss,
  skinOf
};
