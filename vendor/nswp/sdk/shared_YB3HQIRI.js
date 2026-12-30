import {
  arrivedSettings,
  reportSettings,
  sayWorldLook
} from "./shared_SVWJED46.js";

// packages/sdk/src/ui/theme.ts
var DEFAULT_THEME = { accent: "#ffb65c", ink: "#eef5fb", glass: "#0a1018", warn: "#ff7566", motion: true, scale: 1, wrist: "left" };
var UI_PRESETS = [
  { id: "lantern", label: "Lantern", accent: "#ffb65c" },
  { id: "ion", label: "Ion", accent: "#62d9ff" },
  { id: "verdant", label: "Verdant", accent: "#4fd08b" },
  { id: "rose", label: "Rose", accent: "#ff8fb1" },
  { id: "paper", label: "Paper", accent: "#f2f3f6" }
];
var KEY = "nswp:ui";
var HEX = /^#[0-9a-f]{6}$/i;
function cleanTheme(input) {
  const out = {};
  if (!input || typeof input !== "object") return out;
  const t = input;
  for (const k of ["accent", "ink", "glass", "warn"]) if (typeof t[k] === "string" && HEX.test(t[k])) out[k] = t[k].toLowerCase();
  if (typeof t.motion === "boolean") out.motion = t.motion;
  if (typeof t.scale === "number" && Number.isFinite(t.scale)) out.scale = Math.min(1.5, Math.max(0.85, t.scale));
  if (t.wrist === "left" || t.wrist === "right" || t.wrist === "off") out.wrist = t.wrist;
  return out;
}
function loadVisitorTheme() {
  try {
    return cleanTheme(JSON.parse(globalThis.localStorage?.getItem(KEY) ?? "{}"));
  } catch {
    return {};
  }
}
function saveVisitorTheme(theme) {
  try {
    globalThis.localStorage?.setItem(KEY, JSON.stringify(cleanTheme(theme)));
  } catch {
  }
}
function prefersStill() {
  try {
    return globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  } catch {
    return false;
  }
}
function resolveTheme(world = {}, visitor = loadVisitorTheme()) {
  return { ...DEFAULT_THEME, ...prefersStill() ? { motion: false } : {}, ...cleanTheme(world), ...cleanTheme(visitor) };
}
function rgb(hex) {
  const n = Number.parseInt(hex.slice(1), 16);
  return `${n >> 16 & 255}, ${n >> 8 & 255}, ${n & 255}`;
}
var LOOK_CONTRAST = { ink: 4.5, accent: 3, warn: 3 };
var channel = (v) => {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
var parts = (hex) => {
  const n = Number.parseInt(hex.slice(1), 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
};
var luminance = (hex) => {
  const [r, g, b] = parts(hex);
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};
function contrastRatio(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}
function mixHex(a, b, t) {
  const p = parts(a);
  const q = parts(b);
  return `#${p.map((v, i) => Math.round(v + (q[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}
function readableOn(colour, glass, floor) {
  return readable(colour, glass, floor);
}
function readable(colour, glass, floor) {
  if (contrastRatio(colour, glass) >= floor) return colour;
  const away = contrastRatio("#ffffff", glass) >= contrastRatio("#000000", glass) ? "#ffffff" : "#000000";
  for (let t = 0.05; t < 1; t += 0.05) {
    const moved = mixHex(colour, away, t);
    if (contrastRatio(moved, glass) >= floor) return moved;
  }
  return away;
}
function coloursFromLook(word) {
  if (!word || typeof word !== "object") return null;
  const w = word;
  const said = {};
  for (const k of ["accent", "ink", "glass", "warn"]) {
    const v = w[k];
    if (typeof v !== "string" || !HEX.test(v)) return null;
    said[k] = v.toLowerCase();
  }
  const glass = said.glass;
  return { glass, ink: readable(said.ink, glass, LOOK_CONTRAST.ink), accent: readable(said.accent, glass, LOOK_CONTRAST.accent), warn: readable(said.warn, glass, LOOK_CONTRAST.warn) };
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
  /**
   * A row that waits, or says what came of it (row-now.ts): its words closer to its edges, so that two lines and two
   * buttons fit the height the row had. The buttons go under the words where less than `words` is left for those.
   */
  now: { pad: 5, words: 140, weight: 650, line: 0.45, done: "#4fd18b", unknown: "#ffb454", off: 0.4, button: { height: 32, padX: 10, gap: 6, under: 6, corners: 9 } },
  /** A line to read. */
  line: { pad: [4, 12], gap: 12, dim: 0.55, iconDim: 0.55, iconAt: 1 },
  /** The bar under a line that says how far something is: `gap` under its words, `bar` high, its unlit part in `track` of the ink. */
  far: { gap: 6, bar: 4, track: 0.2, dash: [8, 8], still: 0.7 },
  /** A row typed into: a box and its button, and a line under them. */
  field: { pad: [8, 12], gap: [6, 8], box: 40, boxPad: [6, 10], boxCorners: 8, boxEdge: 0.25, boxGlass: 0.6, buttonPad: [6, 14], to: 0.86, toInk: 0.6 },
  /**
   * A field while it is written in, in a headset: what it is for and two small buttons over it (`head`), then its box
   * across the whole row, its words `text` large, `most` lines of them.
   */
  writing: { head: 30, gap: 6, says: 0.8, text: 1.4, pad: [9, 12], most: 4, button: { height: 28, padX: 11, corners: 8, text: 0.93 } },
  /** The keys under it, on the same sheet: eleven across, each a row to press; `letter` for a single letter or sign. */
  keys: { pad: [10, 10, 12], gap: 5, across: 11, height: 40, corners: 9, letter: 1.5, word: 1, second: 0.86 },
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
  /**
   * The clock (ui/clock.ts): a plate `gap` over the sheet, its right edge the sheet's, with the date and the time
   * `between` apart. A flat sheet gives it that room while `keeps` is left to it; with less, the clock stands in the
   * foot beside Close, its time at `inside`.
   */
  clock: { gap: 8, pad: [6, 14], corners: 14, between: 10, day: 1.08, dayInk: 0.72, time: 1.7, weight: 700, line: 1.25, keeps: 330, inside: 1.38 },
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

// packages/sdk/src/pay-answer.ts
var PAY_UNHEARD = "We didn't hear whether this was paid. Check your wallet before you send it again.";
var NO_RECEIPT_YET = "No receipt yet. If you did pay, press Buy again: what you paid is looked for first, and you see what is left to pay before anything goes.";
var CHECKING_PAID = "Checking whether anything was paid\u2026";
var NOT_PAID = "Not paid.";
var NOT_PAID_SOON = "Your sats are still yours. Try again in a little while.";
var CLOSED_WORD_MS = 3e3;
var certain = (a) => !a || a.is === "unanswered" || a.is === "refused" && !a.words ? null : a;
var closedWord = (later) => new Promise((done) => {
  setTimeout(() => done(null), CLOSED_WORD_MS);
  void later.then(
    (a) => done(certain(a)),
    () => done(null)
  );
});
var paymentClosed = (sats) => `We don't know yet. If you pressed Pay, your ${sats.toLocaleString("en-US")} sat${sats === 1 ? "" : "s"} may have gone. If you didn't, nothing was paid. Press "Look again".`;
function tipEnded(answer, sats, name) {
  const is = answer === true ? "paid" : answer === false ? "refused" : answer.is;
  if (is === "paid") return `${sats} sats went to ${name}.`;
  if (is === "declined") return `The tip to ${name} didn't go.`;
  if (is === "unanswered") return `We didn't hear whether your tip to ${name} was paid. Check your wallet before you send it again.`;
  return typeof answer === "object" && answer.is === "refused" && answer.words || `The tip to ${name} wasn't finished.`;
}

// packages/sdk/src/ui/icons.ts
var ICONS = {
  home: "M4 11.5 12 4l8 7.5M6 10v10h12V10M10 20v-5h4v5",
  turn: "M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5",
  room: "M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM2.5 20a6 6 0 0 1 12 0M16.5 11.5a2.5 2.5 0 1 0 0-5M17.5 14.6A5 5 0 0 1 21.5 20",
  leave: "M10 4H5v16h5M14 8l4 4-4 4M18 12H9",
  mic: "M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6",
  micOff: "M9 9v2a3 3 0 0 0 4.6 2.5M15 10.5V6a3 3 0 0 0-5.7-1.3M6 11a6 6 0 0 0 9.6 4.8M18 11a6 6 0 0 1-.4 2.2M12 17v4M9 21h6M4 4l16 16",
  list: "M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01",
  vr: "M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-3.5l-2-2.5h-3L8.5 17H5a2 2 0 0 1-2-2V9ZM8 12h.01M16 12h.01",
  exit: "M18 6 6 18M6 6l12 12",
  look: "M12 3s6 6.3 6 11a6 6 0 0 1-12 0c0-4.7 6-11 6-11ZM9 14a3 3 0 0 0 3 3",
  help: "M9.2 9a3 3 0 1 1 4.6 2.5c-1 .7-1.8 1.4-1.8 2.7M12 18h.01M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z",
  menu: "M4 7h16M4 12h16M4 17h10",
  /** An arched doorway: this project's mark for a way through. */
  door: "M7 21V10a5 5 0 0 1 10 0v11M5 21h14M14.5 14h.01",
  link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3A4 4 0 0 0 11 18.700l1-1",
  save: "M7 4h10v17l-5-3.5L7 21V4Z",
  /** For the visitor's own music: play, pause, the song after and before, a little way on and back, and how it goes. */
  play: "M7 4.5v15l12-7.5Z",
  pause: "M8 5v14M16 5v14",
  next: "M6 5.5v13l10-6.5ZM19 5v14",
  previous: "M18 5.5v13L8 12ZM5 5v14",
  rewind: "M11 7v10l-7-5ZM20 7v10l-7-5Z",
  forward: "M13 7v10l7-5ZM4 7v10l7-5Z",
  shuffle: "M3 7h4l8 10h5M3 17h4l2.5-3.1M12.5 10.100 15 7h5M17 4l3 3-3 3M17 14l3 3-3 3",
  repeat: "M17 3l3 3-3 3M4 11V9a3 3 0 0 1 3-3h13M7 21l-3-3 3-3M20 13v2a3 3 0 0 1-3 3H4",
  music: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  pin: "M9 4h6l-1 6 3 3H7l3-3-1-6ZM12 13v7",
  step: "M12 21s-6-5.2-6-10a6 6 0 0 1 12 0c0 4.800-6 10-6 10ZM12 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z",
  size: "M4 18 9 6l5 12M5.700 14h6.600M15 18l3.500-8 3.500 8M16 15.700h5",
  /** Filling the screen: four corners drawn out. */
  full: "M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5",
  motion: "M3 12h4l3-7 4 14 3-7h4",
  check: "M5 12.500 10 17.500 19 7",
  camera: "M4 8h3l1.5-2h7L17 8h3v11H4ZM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z",
  selfie: "M4 5h16v14H4ZM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM7.5 19a4.5 4.5 0 0 1 9 0",
  record: "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16ZM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  /** A panel: a frame with a bar along its top. */
  panel: "M4 5h16v14H4ZM4 9h16M15 7h.01M17.5 7h.01",
  note: "M6 3h9l4 4v14H6ZM14 3v5h5M9 13h7M9 17h5",
  /** A loudspeaker, sounding and crossed out. */
  sound: "M4 9.500v5h3.500L13 19V5L7.500 9.500ZM16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11",
  soundOff: "M4 9.500v5h3.500L13 19V5L7.500 9.500ZM16.500 9.500l4.500 5M21 9.500l-4.500 5",
  you: "M12 11.5a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5ZM5 20.5a7 7 0 0 1 14 0",
  close: "M6 6l12 12M18 6 6 18",
  key: "M14.5 9.5a3.5 3.5 0 1 0-3.4 3.5L4 20v-3h3v-3h3l1.6-1.6M16 8h.01",
  chat: "M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM8 10h8M8 13h5",
  people: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3 20a6 6 0 0 1 12 0M16 11a2.5 2.5 0 1 0 0-5M21 20a5 5 0 0 0-4-4.9",
  // What a door says its world offers (door-offers.ts), where no drawing above already says it.
  bag: "M6 8h12l1.2 12H4.8L6 8ZM9 8V6.5a3 3 0 0 1 6 0V8",
  trophy: "M8 4h8v5a4 4 0 0 1-8 0V4ZM8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4",
  tip: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z",
  // An envelope: a world that is by invitation (the eighth thing a door shows).
  invite: "M4 6h16v12H4ZM4 7l8 6 8-6",
  /** A seat seen from the side, and someone getting up from one (docs/plans/seats.md, part 3). */
  sit: "M7 3v10h10v8M7 13v8M7 9h9",
  stand: "M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM12 9v7M9 21l3-5 3 5M8 12h8",
  coin: "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM14.6 9.6c-.5-1-1.4-1.6-2.6-1.6-1.5 0-2.6.8-2.6 2s1 1.7 2.6 2 2.6.8 2.6 2-1.1 2-2.6 2c-1.2 0-2.1-.6-2.6-1.6M12 6.5V8M12 16v1.5",
  /** Ground made: a mound with a plus over it, and ground dug: a shovel (a world's sculpting, the Forge's two brushes). */
  raise: "M3 20h18M5.5 20a6.5 6 0 0 1 13 0M12 3.5v6M9 6.5h6",
  dig: "M16 3l5 5M18.5 5.5 11 13M8.5 10.5l5 5-2.8 2.8a3.54 3.54 0 0 1-5-5Z",
  /** The You tab's own (docs/backlog/you-menu-overhaul.md): signing in with a phone, an account's card, its files, what was bought, keeping a guest, another account. */
  phone: "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM11 18h2",
  account: "M3 6h18v12H3V6ZM9 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6 16a3 3 0 0 1 6 0M14 10h4M14 14h3",
  folder: "M3 7a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7Z",
  receipt: "M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21V3ZM9 8h6M9 12h6M9 16h3",
  keep: "M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3ZM9 12l2 2 4-4",
  switch: "M4 8h13l-3-3M20 16H7l3 3",
  /** On a held thing: its flashlight, shining to the right, and its laser, a line to a dot. */
  lamp: "M3 9.500h8l3-2.500v10l-3-2.500H3ZM17 12h4M16.500 8l3-2M16.500 16l3 2",
  laser: "M3 10h5v4H3ZM8 12h8M18.500 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z"
};

// packages/sdk/src/ui/chat.ts
import { CHAT_LIMITS, checkDestination, cleanChat } from "@nswp/core";
var CHAT_KEY = "nswp:chat";
var shown = null;
var watchers = /* @__PURE__ */ new Set();
function showsChat() {
  if (shown !== null) return shown;
  const came = arrivedSettings().chat;
  let kept = null;
  try {
    kept = localStorage.getItem(CHAT_KEY);
  } catch {
  }
  shown = came ?? kept !== "0";
  if (came !== void 0) keep(shown);
  reportSettings("chat", () => ({ chat: showsChat() }), (now) => void (now.chat !== void 0 && now.chat !== shown && setShowsChat(now.chat)));
  return shown;
}
var keep = (on2) => {
  try {
    if (on2) localStorage.removeItem(CHAT_KEY);
    else localStorage.setItem(CHAT_KEY, "0");
  } catch {
  }
};
function setShowsChat(on2) {
  showsChat();
  shown = on2;
  keep(on2);
  for (const w of watchers) w();
}
function onChatChange(cb) {
  watchers.add(cb);
  return () => void watchers.delete(cb);
}
var LINK = /https:\/\/[^\s<>"'`]+/g;
function chatParts(text) {
  const out = [];
  let at = 0;
  for (const m of text.matchAll(LINK)) {
    let url = m[0];
    for (; ; ) {
      const last = url.at(-1);
      const opens = { ")": "(", "]": "[", "}": "{" }[last];
      if (/[.,;:!?]/.test(last)) url = url.slice(0, -1);
      else if (opens && url.split(opens).length - 1 < url.split(last).length - 1) url = url.slice(0, -1);
      else break;
    }
    if (!checkDestination(url).ok) continue;
    if (m.index > at) out.push({ text: text.slice(at, m.index) });
    out.push({ text: url, link: url });
    at = m.index + url.length;
  }
  if (at < text.length) out.push({ text: text.slice(at) });
  return out;
}
function createUiChat(changed) {
  let send = null;
  let company = () => true;
  let follow = null;
  let title = "Room chat";
  let lines = [];
  let unread = 0;
  let version = 0;
  let count = 0;
  let ups = 0;
  const bump = () => {
    version++;
    changed();
  };
  onChatChange(() => {
    if (!showsChat()) {
      lines = [];
      unread = 0;
    }
    bump();
  });
  return {
    attach(fn, opts = {}) {
      send = fn;
      ups++;
      title = opts.title ?? "Room chat";
      company = opts.company ?? (() => true);
      lines = [];
      unread = 0;
      bump();
    },
    detach() {
      if (!send && !lines.length) return;
      send = null;
      lines = [];
      unread = 0;
      bump();
    },
    add(line) {
      if (!send || !showsChat()) return;
      const text = cleanChat(line.text);
      if (!text) return;
      lines.push({ key: `${line.id ?? "n"}-${++count}`, who: line.note ? "" : cleanChat(line.who ?? "").slice(0, 48), text, mine: !!line.mine, note: !!line.note, color: line.color ?? "", at: Date.now() });
      if (lines.length > CHAT_LIMITS.kept) lines = lines.slice(-CHAT_LIMITS.kept);
      if (!line.mine && !line.note) unread++;
      bump();
    },
    send(text) {
      if (!send || !showsChat()) return "There is nobody to write to: join the room first.";
      if (!cleanChat(text)) return null;
      return send(text) ?? null;
    },
    seen() {
      if (!unread) return;
      unread = 0;
      bump();
    },
    about: () => send ? ups : 0,
    follow(url) {
      const chk = checkDestination(url);
      if (follow && chk.ok) follow(chk.value.url);
    },
    onFollow(fn) {
      follow = fn;
      bump();
    },
    view() {
      return { ready: !!send && showsChat(), company: !!send && company(), title, lines, unread, limit: CHAT_LIMITS.chars, follows: !!follow, version };
    }
  };
}
function wrapWords(text, measure, width, rows) {
  const out = [];
  let row = "";
  const push = (word) => {
    let rest = [...word];
    while (rest.length) {
      let n = rest.length;
      while (n > 1 && measure(rest.slice(0, n).join("")) > width) n--;
      const piece = rest.slice(0, n).join("");
      rest = rest.slice(n);
      if (rest.length) out.push(piece);
      else row = piece;
    }
  };
  for (const word of text.split(" ").filter(Boolean)) {
    const tried = row ? `${row} ${word}` : word;
    if (measure(tried) <= width) row = tried;
    else {
      if (row) out.push(row);
      row = "";
      if (measure(word) <= width) row = word;
      else push(word);
    }
  }
  if (row) out.push(row);
  if (out.length <= rows) return out;
  const kept = out.slice(0, rows);
  let last = [...kept[rows - 1]];
  while (last.length > 1 && measure(`${last.join("")}\u2026`) > width) last.pop();
  kept[rows - 1] = `${last.join("").trimEnd()}\u2026`;
  return kept;
}

// packages/sdk/src/means.ts
import { CHOOSE_KEYS, isMeaning, MEANINGS, meaningsOfKey, PRESS } from "@nswp/core";
var CLICKED_MEANINGS = ["use", "interact", "take", "let-go", "fire", "strike", "choose"];
var MEAN_REACH = PRESS.meanReach;
var MEANT_THINGS_MOST = 200;
var ctrlCrouching = /* @__PURE__ */ new Set();
var altWalking = /* @__PURE__ */ new Set();
var walkOnAlt = (who, on2) => void (on2 ? altWalking.add(who) : altWalking.delete(who));
var plainAtAnyPace = (e) => plainPress(altWalking.size ? { ctrlKey: e.ctrlKey, metaKey: e.metaKey, altKey: false } : e);
var usingOnE = /* @__PURE__ */ new Set();
var useOnE = (who, on2) => void (on2 ? usingOnE.add(who) : usingOnE.delete(who));
var usesThings = (code) => code === "KeyF" || code === "KeyE" && usingOnE.size > 0;
var isCtrl = (code) => code === "ControlLeft" || code === "ControlRight";
var crouchOnCtrl = () => ctrlCrouching.size > 0;
var plainPress = (e) => !e.metaKey && !e.altKey && (!e.ctrlKey || crouchOnCtrl());
function createMeansHub(o) {
  const sets = /* @__PURE__ */ new Set();
  const meant = () => [...new Set([...sets].flatMap((s) => s.said.map((m) => m.meaning)))];
  const tell = (meaning, value) => {
    for (const s of [...sets]) {
      if (!s.said.some((m) => m.meaning === meaning)) continue;
      const kind = MEANINGS[meaning];
      if (kind === "hold" || kind === "amount") {
        if (s.held.get(meaning) === value || !s.held.has(meaning) && (value === false || value === 0)) continue;
        if (value === false || value === 0) s.held.delete(meaning);
        else s.held.set(meaning, value);
      }
      for (const fn of [...s.fns.get(meaning) ?? []]) {
        try {
          fn(value);
        } catch {
        }
      }
    }
  };
  let listening = false;
  let barPaused = false;
  const down = /* @__PURE__ */ new Map();
  const keyWay = () => {
    const way = o.way();
    return way === "intense" || way === "casual" ? way : null;
  };
  const onDown = (e) => {
    if (e.repeat || e.ctrlKey && !isCtrl(e.code) && !crouchOnCtrl() || e.metaKey || e.altKey && !altWalking.size || e.code === "Escape" || o.quiet(e)) return;
    const way = keyWay();
    if (!way) return;
    const gives = meaningsOfKey(usesThings(e.code) ? "KeyF" : e.code, way, meant());
    if (!gives.length) return;
    down.set(e.code, gives);
    if (isCtrl(e.code) && gives.includes("crouch")) ctrlCrouching.add(down);
    for (const m of gives) {
      if (m === "choose") tell(m, CHOOSE_KEYS.indexOf(e.code) + 1);
      else tell(m, true);
    }
  };
  const onUp = (e) => {
    const gave = down.get(e.code);
    if (!gave) return;
    down.delete(e.code);
    if (![...down].some(([code, ms]) => isCtrl(code) && ms.includes("crouch"))) ctrlCrouching.delete(down);
    const still = new Set([...down.values()].flat());
    for (const m of gave) if ((MEANINGS[m] === "hold" || MEANINGS[m] === "release") && !still.has(m)) tell(m, false);
  };
  const letAllUp = () => {
    for (const [code] of down) onUp({ code });
  };
  const tend = () => {
    const want = sets.size > 0 && typeof addEventListener === "function";
    if (want && !listening) {
      addEventListener("keydown", onDown);
      addEventListener("keyup", onUp);
      addEventListener("blur", letAllUp);
      listening = true;
    } else if (!want && listening) {
      letAllUp();
      removeEventListener("keydown", onDown);
      removeEventListener("keyup", onUp);
      removeEventListener("blur", letAllUp);
      listening = false;
    }
    const choosing = meant().includes("choose");
    if (choosing !== barPaused) {
      barPaused = choosing;
      o.pauseBar(choosing);
    }
  };
  let saidTooMany = false;
  const thingsOf = (m) => {
    const all = [...m.things ?? []];
    if (all.length > MEANT_THINGS_MOST && !saidTooMany) {
      saidTooMany = true;
      console.warn(`[nswp] means: "${m.meaning}" was said of ${all.length} things; the first ${MEANT_THINGS_MOST} are taken, and a click on the rest gives nothing.`);
    }
    return all.slice(0, MEANT_THINGS_MOST);
  };
  return {
    meant,
    held(meaning) {
      for (const s of sets) {
        const v = s.held.get(meaning);
        if (v !== void 0 && v !== false && v !== 0) return true;
      }
      return false;
    },
    things() {
      const out = [];
      const seen = /* @__PURE__ */ new Set();
      for (const s of sets)
        for (const m of s.said) {
          if (!m.things || !CLICKED_MEANINGS.includes(m.meaning)) continue;
          for (const thing of m.things) {
            if (thing == null || seen.has(thing)) continue;
            seen.add(thing);
            out.push({ meaning: m.meaning, ...m.says ? { says: m.says } : {}, thing });
          }
        }
      return out;
    },
    give(meaning, value) {
      if (!isMeaning(meaning) || typeof value !== "boolean" && !Number.isFinite(value)) return;
      tell(meaning, value);
    },
    meanOn(meaning, thing) {
      if (!isMeaning(meaning) || !CLICKED_MEANINGS.includes(meaning)) return;
      for (const s of [...sets]) {
        if (!s.said.some((m) => m.meaning === meaning && m.things?.includes(thing))) continue;
        const values = MEANINGS[meaning] === "hold" ? [true, false] : [true];
        for (const value of values)
          for (const fn of [...s.fns.get(meaning) ?? []]) {
            try {
              fn(value, thing);
            } catch {
            }
          }
      }
    },
    means(list) {
      const said = (Array.isArray(list) ? list : []).filter((m) => m && isMeaning(m.meaning)).map((m) => ({ meaning: m.meaning, ...typeof m.says === "string" && m.says ? { says: m.says.slice(0, 60) } : {}, ...Array.isArray(m.things) && m.things.length ? { things: thingsOf(m) } : {} }));
      const set = { said, fns: /* @__PURE__ */ new Map(), held: /* @__PURE__ */ new Map() };
      sets.add(set);
      tend();
      let gone = false;
      return {
        said,
        on(meaning, fn) {
          if (!isMeaning(meaning) || gone) return () => {
          };
          let fns = set.fns.get(meaning);
          if (!fns) set.fns.set(meaning, fns = /* @__PURE__ */ new Set());
          fns.add(fn);
          return () => void fns.delete(fn);
        },
        is(meaning) {
          return set.held.has(meaning);
        },
        mean(meaning, value = true) {
          if (gone || !isMeaning(meaning) || typeof value !== "boolean" && !Number.isFinite(value)) return;
          tell(meaning, value);
        },
        done() {
          if (gone) return;
          for (const [m] of set.held) for (const fn of [...set.fns.get(m) ?? []]) fn(MEANINGS[m] === "amount" ? 0 : false);
          gone = true;
          sets.delete(set);
          tend();
        }
      };
    }
  };
}

// packages/sdk/src/offer.ts
var OFFER_WORDS = { pad: "Show game controls", padShort: "Controls", intense: "Play the intense way", notNow: "Not now" };
var wordsOf = (kind) => kind === "pad" ? { label: OFFER_WORDS.pad, short: OFFER_WORDS.padShort } : { label: OFFER_WORDS.intense, short: OFFER_WORDS.intense };
var OFFER_ROW = "offer-";
var OFFER_WAITS_MS = 2e3;
var OFFER_AFTER_TABS = ["how-you-move-desk", "how-you-move", "bl-asks"];
function createOffers(host, now = () => Date.now()) {
  const startedAt = now();
  const queue = [];
  const said = /* @__PURE__ */ new Set();
  const declined = /* @__PURE__ */ new Set();
  let next = 1;
  const padsTaken = /* @__PURE__ */ new Set();
  const tellPad = () => host.setPad?.(padsTaken.size > 0);
  let timer = null;
  let stopWatching = null;
  const ids = (e) => ({ show: `${OFFER_ROW}${e.n}-show`, notNow: `${OFFER_ROW}${e.n}-not-now` });
  const answer = (e, taken) => {
    e.taken = taken;
    for (const fn of [...e.fns]) {
      try {
        fn(taken);
      } catch {
      }
    }
  };
  const take = (e) => {
    if (e.kind === "intense" && host.moving() === "casual" && !host.run("fps")) return;
    const id = ids(e);
    host.remove(id.show);
    host.remove(id.notNow);
    if (e.kind) declined.delete(e.kind);
    if (e.kind === "pad") {
      padsTaken.add(e.n);
      tellPad();
    }
    answer(e, true);
    settle(e);
  };
  const askRow = (e) => host.add({ id: ids(e).show, section: "moving", icon: "play", label: wordsOf(e.kind ?? "pad").label, act: () => take(e) });
  const decline = (e) => {
    host.remove(ids(e).notNow);
    askRow(e);
    if (e.kind) declined.add(e.kind);
    answer(e, false);
    settle(e);
  };
  const settle = (e) => {
    const i = queue.indexOf(e);
    if (i >= 0 && (e.gone || e.taken !== null)) queue.splice(i, 1);
    tend();
  };
  const show = (e) => {
    e.up = true;
    const id = ids(e);
    const words = wordsOf(e.kind);
    host.add(
      // In Moving, and leading the bar where the kit draws the menu (menu-above.ts never says it upward as the bar's).
      { id: id.show, section: "moving", icon: "play", tone: "primary", hotbar: true, lead: true, label: words.label, short: words.short, act: () => take(e) },
      { id: id.notNow, section: "moving", icon: "close", label: OFFER_WORDS.notNow, act: () => decline(e) }
    );
    const key = `${e.kind}
${e.o.says}`;
    if (!said.has(key)) {
      said.add(key);
      host.say(e.o.says);
    }
  };
  const askingFirst = () => now() - startedAt < OFFER_WAITS_MS || host.showing().some((t) => OFFER_AFTER_TABS.includes(t));
  const tend = () => {
    const first = queue[0];
    if (first && !first.up && !askingFirst()) show(first);
    const waiting = queue.length > 0 && !queue[0].up;
    if (waiting && !stopWatching) stopWatching = host.subscribe(() => tend());
    if (!waiting && stopWatching) {
      stopWatching();
      stopWatching = null;
    }
    if (waiting && !timer && now() - startedAt < OFFER_WAITS_MS) {
      timer = setTimeout(() => {
        timer = null;
        tend();
      }, OFFER_WAITS_MS - (now() - startedAt) + 10);
    }
  };
  return (o) => {
    const e = { n: next++, o: { ...o, says: String(o?.says ?? "").slice(0, 200) }, kind: null, taken: null, up: false, gone: false, fns: /* @__PURE__ */ new Set() };
    const way = host.moving();
    e.kind = way === "touch" && o?.pad ? "pad" : way === "casual" && o?.intense ? "intense" : null;
    const made = {
      get taken() {
        return e.taken;
      },
      onAnswer(fn) {
        e.fns.add(fn);
        return () => void e.fns.delete(fn);
      },
      done() {
        if (e.gone) return;
        e.gone = true;
        const id = ids(e);
        host.remove(id.show);
        host.remove(id.notNow);
        if (e.taken === null) answer(e, false);
        if (padsTaken.delete(e.n)) tellPad();
        settle(e);
      }
    };
    if (!e.kind) {
      const taken = way === "intense" && !!o?.intense;
      queueMicrotask(() => !e.gone && answer(e, taken));
      e.taken = taken;
      return made;
    }
    if (declined.has(e.kind)) {
      askRow(e);
      e.taken = false;
      queueMicrotask(() => !e.gone && answer(e, false));
      return made;
    }
    queue.push(e);
    tend();
    return made;
  };
}

// packages/sdk/src/ui/help.ts
function helpWords(whose, brisk = false) {
  const keys = brisk ? "Shift sprints, Alt walks slowly, Space jumps, and Ctrl or C crouches: jump and crouch together to climb onto things. E or F uses what is in front of you. Hold the right mouse button or Z to look closer." : "Shift runs and Space jumps.";
  const how = `Drag to look around. Walk with W, A, S, D or the up and down arrows; the left and right arrows turn you. Or point at the floor and select to step there: twice to run. ${keys} The key left of 1 brings these controls up in any world, whatever is on screen; on a touch screen, hold two fingers still. Select a doorway to see where it leads before you go.`;
  return whose === "world" ? `${how} These controls are this world's own: your headset's or browser's own controls always get you out.` : `${how} This menu is the same in every world. Home always takes you home, whatever a world does.`;
}
var helpReadsLog = (rows) => rows.some((r) => r.id === "log-copy");

// packages/sdk/src/ui/feed.ts
import { CHAT_LIMITS as CHAT_LIMITS2, cleanChat as cleanChat2, cleanLine } from "@nswp/core";
var FEED_LIMITS = { shown: 420, kept: 30 };
function createUiFeed(changed, now = () => Date.now()) {
  let opts = null;
  let posts = [];
  let loading = false;
  let said = "";
  let unsent = "";
  let version = 0;
  let count = 0;
  let asked = 0;
  let ups = 0;
  const bump = () => {
    version++;
    changed();
  };
  const sort = () => {
    posts.sort((a, b) => b.at - a.at);
    const kept = posts.filter((p, i) => p.state !== "out" || i < FEED_LIMITS.kept);
    posts = kept;
  };
  return {
    attach(next) {
      opts = next;
      ups++;
      posts = [];
      unsent = "";
      loading = false;
      said = "";
      asked = 0;
      bump();
    },
    detach() {
      if (!opts) return;
      opts = null;
      posts = [];
      unsent = "";
      loading = false;
      said = "";
      bump();
    },
    opened() {
      const mine = opts;
      if (!mine?.load || loading || asked && now() - asked < 6e4) return;
      asked = now();
      loading = true;
      bump();
      void mine.load().catch(() => null).then((got) => {
        if (opts !== mine) return;
        loading = false;
        if (!got) said = "Your earlier posts couldn't be fetched just now.";
        else {
          const seen = new Set(posts.map((p) => p.key));
          for (const p of got) {
            const text = cleanLine(p.text, FEED_LIMITS.shown);
            if (!text || seen.has(p.id) || !Number.isFinite(p.at)) continue;
            seen.add(p.id);
            posts.push({ key: p.id, text, at: p.at, state: "out", id: p.id });
          }
          sort();
        }
        bump();
      });
    },
    send(text) {
      const mine = opts;
      if (!mine) return "There is nothing to post with: sign in first.";
      const words = cleanChat2(text);
      if (!words) return null;
      const post = { key: `new-${++count}`, text: words, at: Math.floor(now() / 1e3), state: "sending" };
      if (unsent === words) posts = posts.filter((p) => p.state !== "failed" || p.text !== words);
      posts.unshift(post);
      said = "";
      unsent = "";
      bump();
      void mine.send(words).catch(() => ({ ok: false, said: "That wasn't sent." })).then((how) => {
        if (opts !== mine) return;
        post.state = how.ok ? "out" : "failed";
        if (how.ok && how.id) post.id = how.id;
        said = how.said;
        if (!how.ok && how.again) unsent = words;
        bump();
      });
      return null;
    },
    remove(key) {
      const mine = opts;
      const post = posts.find((p) => p.key === key);
      if (!mine?.remove || !post?.id || post.state !== "out") return "That post can't be deleted from here.";
      const id = post.id;
      post.state = "removing";
      said = "";
      bump();
      void mine.remove(id).catch(() => ({ ok: false, said: "That wasn't deleted." })).then((how) => {
        if (opts !== mine) return;
        if (how.ok) posts = posts.filter((p) => p !== post);
        else post.state = "out";
        said = how.said;
        bump();
      });
      return null;
    },
    about: () => opts ? ups : 0,
    view() {
      const who = typeof opts?.who === "function" ? opts.who() : opts?.who ?? "";
      const back = opts?.remove ? "and deleting it later only asks relays to drop it: copies may remain" : "and it can't be taken back";
      const lead = `Public, like a tweet: anyone can read what you send out here, as ${who}, ${back}.${opts?.marked ? ` Each post is marked as sent from ${opts.marked}.` : ""}`;
      return { ready: !!opts, title: "My public feed", who, posts, loading, said, lead, unsent, limit: CHAT_LIMITS2.chars, removable: !!opts?.remove, version };
    }
  };
}
function ago(at, nowSec) {
  const s = Math.max(0, nowSec - at);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  const days = Math.floor(s / 86400);
  if (days < 30) return days === 1 ? "1 day ago" : `${days} days ago`;
  return new Date(at * 1e3).toISOString().slice(0, 10);
}

// packages/sdk/src/ui/how-far.ts
var FAR_STEP_MS = 600;
var FAR_STEPS = 8;
var FAR_WIDE = 0.3;
function cleanProgress(at) {
  return typeof at === "number" && Number.isFinite(at) ? Math.floor(Math.min(1, Math.max(0, at)) * 100 + 1e-9) / 100 : null;
}
function litProgress(progress, motion, now = Date.now()) {
  if (progress !== null) return { from: 0, to: progress, strength: 1 };
  if (!motion) return { from: 0, to: 1, strength: SHEET_LOOK.far.still, dashed: true };
  const from = Math.floor(now / FAR_STEP_MS) % FAR_STEPS / (FAR_STEPS - 1) * (1 - FAR_WIDE);
  return { from, to: from + FAR_WIDE, strength: 1 };
}

// packages/sdk/src/ui/model.ts
import { cleanMenuWorld, cleanSettings, cleanUi, PINS_MOST, UI_SKIN, uiHudNow } from "@nswp/core";

// packages/sdk/src/ui/letters.ts
import { cleanMessage, MESSAGE_LIMITS } from "@nswp/core";
function createUiLetters(changed, now = () => Date.now()) {
  let opts = null;
  let waiting = [];
  let said = "";
  let version = 0;
  let count = 0;
  let about = "";
  let ups = 0;
  let taken = "";
  const suggested = () => {
    const mine = opts;
    if (!mine?.suggestion) return "";
    let words = "";
    try {
      words = cleanMessage(mine.suggestion(), mine.limit ?? MESSAGE_LIMITS.chars);
    } catch {
      return "";
    }
    return words && words !== taken ? words : "";
  };
  const bump = () => {
    version++;
    changed();
  };
  const ui = {
    attach(next) {
      opts = next;
      about = next.key ? `key ${next.key}` : `no ${++ups}`;
      waiting = [];
      said = "";
      taken = "";
      bump();
    },
    detach() {
      if (!opts) return;
      opts = null;
      about = "";
      waiting = [];
      said = "";
      bump();
    },
    touch: bump,
    seen() {
      opts?.seen?.();
    },
    take() {
      const words = suggested();
      if (!words) return null;
      taken = words;
      return ui.send(words);
    },
    send(text) {
      const mine = opts;
      if (!mine) return "There is nobody to write to: choose someone first.";
      const words = cleanMessage(text, mine.limit ?? MESSAGE_LIMITS.chars);
      if (!words) return null;
      const line = { key: `new-${++count}`, mine: true, who: "You", text: words, at: Math.floor(now() / 1e3), state: "sending" };
      waiting.push(line);
      said = "";
      bump();
      void mine.send(words).catch(() => ({ ok: false, said: "That wasn't sent." })).then((how) => {
        if (opts !== mine) return;
        if (how.ok) waiting = waiting.filter((l) => l !== line);
        else line.state = "failed";
        said = how.said;
        bump();
      });
      return null;
    },
    about: () => about,
    view() {
      const name = typeof opts?.with === "function" ? opts.with() : opts?.with ?? "";
      const given = opts ? opts.lines().map((l) => ({ ...l, state: l.state ?? "out" })) : [];
      let lines;
      if (opts?.ordered) {
        lines = given;
        for (const w of waiting) {
          let i = lines.length;
          while (i > 0 && lines[i - 1].at > w.at) i--;
          lines.splice(i, 0, w);
        }
      } else lines = opts ? [...given, ...waiting].sort((a, b) => a.at - b.at) : [];
      return {
        ready: !!opts,
        title: name && opts?.title ? opts.title(name) : name ? `${name}, privately` : "Private messages",
        with: name,
        lines,
        said: said || (opts?.said?.() ?? ""),
        lead: name && opts?.lead ? opts.lead(name) : name ? `Private: only you and ${name} can read what is written here. A relay is told who it is for, and nothing more.` : "",
        limit: opts?.limit ?? MESSAGE_LIMITS.chars,
        suggestion: suggested(),
        version
      };
    }
  };
  return ui;
}

// packages/sdk/src/ui/row-now.ts
var VR_ASKS_TAB = "bl-asks";
var ROW_GUARD_MS = 900;
var ROW_DONE_MS = 4e3;
var ROW_PRESS_MS = 8e3;
var ROW_HELD_MS = 6e4;
var ROW_CHECK_MS = 15e3;
var ROW_WORKS_MS = 6e4;
var ROW_LAST_WORD_MS = 700;
var askedName = (host) => /^bitlogin\./.test(host) ? "BitLogin" : host;
var askedOf = null;
var rowsAsked = (rows) => void (rows && (askedOf = rows));
var askWindowOpened = (win) => askedOf?.asked(win);
var askWindowHeld = (name) => askedOf?.held(name) ?? false;
var askAnswerFirst = () => askedOf?.answerFirst() ?? false;
function createRowsNow(changed, tellThem = () => {
}, after = (fn, ms) => setTimeout(fn, ms)) {
  const standing = /* @__PURE__ */ new Map();
  const viewers = /* @__PURE__ */ new Set();
  let acting = null;
  let last = null;
  let open = null;
  let lastTold = null;
  const here = (id) => {
    const s = standing.get(id);
    return s && s.still() ? s : null;
  };
  const ready = (s) => Date.now() - s.since >= ROW_GUARD_MS;
  const put = (id, s, stays) => {
    const made = { ...s, since: Date.now() };
    standing.set(id, made);
    changed();
    if (s.buttons.length) after(() => standing.get(id) === made && changed(), ROW_GUARD_MS + 20);
    if (stays) after(() => drop(id, made), stays);
    return made;
  };
  const drop = (id, only) => {
    if (only ? standing.get(id) !== only : !standing.has(id)) return;
    standing.delete(id);
    changed();
  };
  const view = (s) => ({ is: s.is, words: s.words, small: s.small ?? "", buttons: s.buttons.map(({ label, main }) => ({ label, ...main ? { main } : {} })), ready: ready(s), was: s.was });
  const seen = (id) => !!here(id) && [...viewers].some((fn) => fn(id));
  const recent = () => last && Date.now() - last.at < ROW_PRESS_MS ? last : null;
  const button = (id, label, act, main = false) => ({ label, ...main ? { main: true } : {}, act: () => (drop(id), act()) });
  const rows = {
    of(id) {
      const s = here(id);
      return s && view(s);
    },
    asks() {
      for (const [row, s] of standing) if ((s.is === "asking" || s.is === "held") && (row === "" || s.still())) return { ...view(s), row };
      return null;
    },
    takes(id) {
      const s = here(id);
      if (!s) return false;
      if (!ready(s)) return true;
      if (s.is === "asking" && open?.id === id && !open.win.money && !open.win.still()) return drop(id, s), false;
      if (s.is === "done" || s.is === "no") return drop(id, s), false;
      (s.buttons.find((b) => b.main) ?? s.buttons[0])?.act();
      return true;
    },
    press(id, n) {
      const s = here(id) ?? (id === "" ? standing.get("") : null);
      if (s && ready(s)) s.buttons[n]?.act();
    },
    get pressing() {
      return acting;
    },
    running(id, by, again, label, act) {
      const outer = acting;
      if (by === null && !id.startsWith("bitlogin-asks-")) {
        const was = label();
        last = { id, again, at: Date.now(), was, still: () => label() === was };
        rowsAsked(rows);
        for (const [row, s] of standing) if (s.is === "held" && row !== id) standing.delete(row);
      }
      acting = by ?? id;
      try {
        return act();
      } finally {
        acting = outer;
      }
    },
    seenBy(fn) {
      viewers.add(fn);
      return () => void viewers.delete(fn);
    },
    asked(win) {
      const by = recent();
      const id = by?.id ?? "";
      const before = standing.get(id);
      for (const [row, s] of standing) if (s.is === "asking" || s.is === "held") standing.delete(row);
      const { front } = win;
      const asks = (words2, buttons) => put(id, { is: "asking", words: words2, was: by?.was ?? "", still: by?.still ?? (() => true), buttons });
      const show = front ? [{ label: "Show it", main: true, act: front }] : [];
      const words = `${win.name} is asking`;
      const away = () => {
        const waits = made = asks(words, []);
        void win.putAway().then((how) => {
          if (standing.get(id) !== waits || !win.still()) return;
          if (how === "paying") made = asks("Still being checked.", show);
          else if (how === "closed") after(() => drop(id, waits), ROW_LAST_WORD_MS);
          else {
            made = asks(words, show);
            front();
          }
        });
      };
      let made = asks(words, front && win.putAway ? [{ label: win.money ? "Don't pay" : "Not now", act: away }, ...show] : show);
      const mine = { id, win };
      open = mine;
      win.whenGone(() => {
        if (open === mine) open = null;
        if (standing.get(id) !== made) return;
        if (win.money) return void put(id, { is: "working", words: CHECKING_PAID, was: made.was, still: made.still, buttons: [] }, ROW_CHECK_MS);
        after(() => before?.is === "working" && standing.get(id) === made ? void put(id, { ...before }, ROW_WORKS_MS) : drop(id, made), ROW_LAST_WORD_MS);
      });
    },
    held(name) {
      const by = recent();
      if (!by) return false;
      put(by.id, { is: "held", words: by.was, small: "The browser held the window back.", was: by.was, still: by.still, buttons: [button(by.id, `Open ${name}`, by.again, true)] }, ROW_HELD_MS);
      return true;
    },
    answerFirst() {
      const by = recent();
      if (!open || !open.win.front || !open.win.still() || standing.get(open.id)?.is !== "asking" || !by || by.id === open.id) return false;
      const { win } = open;
      win.front();
      after(() => tellThem(`Answer ${win.name} first.`), 60);
      return true;
    },
    here(as, still) {
      const id = as ?? acting ?? "";
      const mine = last && (last.id === id || last.id === acting) ? last : null;
      const about = still ?? (last?.id === id ? last.still : () => true);
      const was = mine?.was ?? "";
      if (last && last.id === acting) last = { ...last, id, still: about };
      const tell = (s, said, stays) => {
        lastTold = { is: s.is, words: s.words, small: s.small ?? "", at: Date.now() };
        if (id) put(id, { ...s, was, still: about }, stays);
        return id && seen(id) ? "" : said;
      };
      const ok = button(id, "OK", () => {
      });
      const heldBack = () => standing.get(id)?.is === "held";
      const both = (words, small = "") => [words, small].filter(Boolean).join(" ");
      return {
        working: (words, small) => tell({ is: "working", words, ...small ? { small } : {}, buttons: [] }, words, ROW_WORKS_MS),
        done: (words, said = words) => tell({ is: "done", words, buttons: [] }, said, ROW_DONE_MS),
        // The browser held the window back, and so whoever asked heard no yes: the row goes on offering to open it.
        no: (words, small, said = words) => heldBack() ? seen(id) ? "" : said : tell({ is: "no", words, ...small ? { small } : {}, buttons: [] }, said, ROW_DONE_MS),
        failed: (small, again, said) => tell({ is: "failed", words: "That didn't work.", small, buttons: [ok, ...again ? [button(id, "Try again", again, true)] : []] }, said ?? both("That didn't work.", small)),
        unknown: (small, look, said) => tell({ is: "unknown", words: "We don't know yet.", small, buttons: [ok, button(id, "Look again", look, true)] }, said ?? both("We don't know yet.", small)),
        clear: () => void (heldBack() || drop(id))
      };
    },
    waits: "",
    told: () => lastTold,
    // Not from inside the press that asks for it: what it opens and says is the row's own.
    again: () => {
      const by = recent();
      return by && (() => void setTimeout(by.again, 0));
    },
    lookAgain() {
      const s = [...standing.values()].reverse().find((one) => one.is === "unknown" && one.still());
      s?.buttons.find((b) => b.main)?.act();
      return !!s;
    }
  };
  return rows;
}
function createListHold() {
  let until = 0;
  return {
    moved: () => void (until = Date.now() + ROW_GUARD_MS),
    get held() {
      return Date.now() < until;
    }
  };
}

// packages/sdk/src/ui/own-look.ts
var KEY2 = "nswp:own-look";
var watchers2 = /* @__PURE__ */ new Set();
var on = null;
var keep2 = (yes) => {
  try {
    if (yes) globalThis.localStorage?.setItem(KEY2, "on");
    else globalThis.localStorage?.removeItem(KEY2);
  } catch {
  }
};
function ownLookOn() {
  if (on !== null) return on;
  const came = arrivedSettings().ownLook;
  let kept = null;
  try {
    kept = globalThis.localStorage?.getItem(KEY2) ?? null;
  } catch {
  }
  on = came === true || kept === "on";
  if (came === true) keep2(true);
  reportSettings(
    "own-look",
    () => ownLookOn() ? { ownLook: true } : {},
    (now) => void (now.ownLook === true && on !== true && setOwnLook(true))
  );
  return on;
}
function setOwnLook(yes) {
  const was = ownLookOn();
  on = yes;
  keep2(yes);
  if (was !== yes) for (const fn of watchers2) fn();
}
function onOwnLookChange(fn) {
  watchers2.add(fn);
  return () => void watchers2.delete(fn);
}

// packages/sdk/src/ui/model.ts
var KIT_QUESTION_TABS = ["how-you-move-desk", "how-you-move"];
var WORLD_TILE_REFUSED = { names: ["bitportal", "menu", "bitportal's menu", "bitportal menu"], icons: ["menu", "door"], nameMost: 24 };
var worldTileRefusal = (m, standard) => {
  const name = typeof m?.name === "string" ? m.name.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, "").trim() : "";
  if (!name) return "a world's tile needs a name";
  if (WORLD_TILE_REFUSED.names.includes(name.toLowerCase().replace(/\s+/g, " "))) return `"${name}" is BitPortal's menu's name, and a world's tile can't take it`;
  if (m.icon && WORLD_TILE_REFUSED.icons.includes(m.icon)) return `the "${m.icon}" icon is the arch's, and a world's tile can't take it`;
  const taken = (m.tabs ?? []).filter((t) => standard.includes(t));
  if (taken.length) return `${taken.map((t) => `"${t}"`).join(", ")} ${taken.length === 1 ? "is" : "are"} BitPortal's own tab${taken.length === 1 ? "" : "s"}, and stay${taken.length === 1 ? "s" : ""} behind the arch`;
  if (!m.press && !(m.tabs ?? []).length) return "a world's tile needs tabs of its own, or a press";
  return "";
};
var CONTROLS_MOVING = ["headset", "intense", "casual", "touch"];
var PRESENCES = ["full", "quiet", "hidden"];
var CORNERS = ["top-left", "top-right", "bottom-left", "bottom-right"];
function cleanKeys(now, k) {
  const out = { ...now };
  if (k && (k.menu === null || typeof k.menu === "string" && k.menu.length === 1)) out.menu = k.menu === null ? null : k.menu.toLowerCase();
  if (k && typeof k.hotbar === "boolean") out.hotbar = k.hotbar;
  if (k && (k.chat === null || typeof k.chat === "string" && k.chat.length === 1)) out.chat = k.chat === null ? null : k.chat.toLowerCase();
  return out;
}
var read = (t) => typeof t === "function" ? t() : t ?? "";
var STANDARD = [
  { id: "travel", label: "Travel", icon: "door" },
  // Their own agents, beside Travel in every world (ui/agents-row.ts): the owner looked for them there (2026-12-25). In a
  // client's own menu its BitAgents tab, by the same id, stands here too. Empty, and not shown, with no client to ask.
  { id: "agents", label: "BitAgents", icon: "chat" },
  // Who the visitor is here. It has something in it only for one who came through a client (ui/identity.ts).
  { id: "you", label: "You", icon: "you" },
  // How other people see them. A visitor's own client fills this in, in its own place: a look is changed there and
  // nowhere else (ui/identity.ts, protocol/05-looks.md). In a world it is empty, and isn't shown.
  { id: "figure", label: "Your look", icon: "look" },
  { id: "room", label: "Room", icon: "room" },
  { id: "people", label: "People", icon: "people" },
  // Who the visitor follows (following.ts). Empty, and not shown, for a guest.
  { id: "following", label: "Following", icon: "list" },
  // Their private messages (messaging.ts). Empty, and not shown, for a guest.
  { id: "messages", label: "Messages", icon: "chat" },
  // The owner's Claude Code sessions (sessions-tab.ts): only where this page's own server carries his Sessions relay.
  { id: "sessions", label: "Sessions", icon: "chat" },
  // A world's boards, where it keeps score (scoring.ts). Added by the world; empty, and not shown, otherwise.
  { id: "scores", label: "Scores", icon: "list" },
  // What a world marks, and which of it the visitor has earned (achieving.ts). Added by the world, like Scores.
  { id: "achievements", label: "Achievements", icon: "check" },
  // The items a visitor has, and the one in their hand (bagging.ts). Empty, and not shown, for a guest.
  { id: "bag", label: "Bag", icon: "save" },
  { id: "camera", label: "Camera", icon: "camera" },
  { id: "panels", label: "Panels", icon: "panel" },
  { id: "view", label: "View", icon: "vr" },
  { id: "moving", label: "Moving", icon: "step" },
  { id: "sound", label: "Sound", icon: "sound" },
  // How the controls themselves look. Called "Display", since "your look" is how other people see you.
  { id: "look", label: "Display", icon: "look", note: "How these controls look to you: their colour, the size of their text, whether things move. They go with you from world to world." },
  { id: "help", label: "Help", icon: "help" }
];
var KEEPERS = { id: "guests", label: "Who comes in", icon: "people" };
var STANDARD_TABS = STANDARD.flatMap((s) => s.id === "people" ? [s.id, KEEPERS.id] : [s.id]);
var standardTab = (id) => {
  const s = id === KEEPERS.id ? KEEPERS : STANDARD.find((x) => x.id === id);
  return s ? { label: s.label, icon: s.icon ?? null } : null;
};
var STANDARD_ORDER = ["back", "main", "home", "go-home", "doors", "list", "vr", "room-join", "room-everyone", "room-mic", "room-chat", "jump"];
var rank = (id) => {
  const i = STANDARD_ORDER.indexOf(id);
  return i === -1 ? STANDARD_ORDER.length : i;
};
var inOrder = (list) => list.map((a, i) => [a, i]).sort((x, y) => rank(x[0].id) - rank(y[0].id) || x[1] - y[1]).map((x) => x[0]);
var PINS_KEY = "nswp:ui:pins";
function loadPins() {
  try {
    const kept = globalThis.localStorage?.getItem(PINS_KEY);
    return kept === null || kept === void 0 ? null : cleanSettings({ pins: JSON.parse(kept) }).pins ?? null;
  } catch {
    return null;
  }
}
function savePins(pins) {
  try {
    globalThis.localStorage?.setItem(PINS_KEY, JSON.stringify(pins));
  } catch {
  }
}
var LOADING_WORDS = 80;
var SAY_STAYS = { least: 4200, most: 1e4, easy: 60, each: 70 };
var sayWhole = (text, more) => {
  const line = String(text ?? "").trimEnd();
  const rest = String(more ?? "").trim();
  if (!rest) return line;
  if (!line) return rest;
  return /[.!?…:;,]["'”’»)\]]*$/u.test(line) ? `${line} ${rest}` : `${line}. ${rest}`;
};
var sayStays = (text) => Math.min(SAY_STAYS.most, SAY_STAYS.least + Math.max(0, [...text].length - SAY_STAYS.easy) * SAY_STAYS.each);
function cleanLoading(state) {
  if (!state || typeof state !== "object") return null;
  const raw = typeof state.words === "string" ? state.words : "";
  const words = [...raw.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim()].slice(0, LOADING_WORDS).join("").trim();
  const f = state.fraction;
  const fraction = typeof f === "number" && Number.isFinite(f) ? Math.min(1, Math.max(0, f)) : null;
  return { fraction, words };
}
var SELF = /* @__PURE__ */ Symbol("nswp-controls");
var controlsOf = (controls) => controls[SELF] ?? controls;
var hubs = /* @__PURE__ */ new WeakMap();
function padMeanings(controls) {
  return hubs.get(controlsOf(controls)) ?? { give: () => {
  }, meant: () => [] };
}
function heldMeaning(controls, meaning) {
  return hubs.get(controlsOf(controls))?.held(meaning) ?? false;
}
var BAR_FIRST = ["main", "home", "go-home", "room-join", "room-mic"];
function barInOrder(keys) {
  const first = BAR_FIRST.flatMap((id) => keys.filter((k) => k.id === id && !k.lead));
  const hand = keys.filter((k) => k.lead);
  return [...first, ...hand, ...keys.filter((k) => !first.includes(k) && !k.lead)];
}
function createControls(opts) {
  const sections = STANDARD.map((s) => ({ ...s }));
  for (const s of opts.sections ?? []) addSection(s);
  const actions = [];
  const listeners = /* @__PURE__ */ new Set();
  const sayers = /* @__PURE__ */ new Set();
  const unsayers = /* @__PURE__ */ new Set();
  const signals = /* @__PURE__ */ new Set();
  let covered = { top: 0, bottom: 0, left: 0, right: 0 };
  let movingAs = "casual";
  let barKeysBefore = null;
  let menuUp = false;
  const typingIn = (e) => {
    const t = e?.composedPath?.()[0] ?? e?.target;
    return !!t && (t.isContentEditable || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT");
  };
  const meansHub = createMeansHub({
    way: () => movingAs,
    quiet: (e) => menuUp || typingIn(e),
    pauseBar: (paused) => {
      if (paused) {
        barKeysBefore = keys.hotbar;
        keys = cleanKeys(keys, { hotbar: false });
      } else {
        keys = cleanKeys(keys, { hotbar: barKeysBefore ?? keys.hotbar });
        barKeysBefore = null;
      }
      changed();
    }
  });
  const movingFns = /* @__PURE__ */ new Set();
  const coverFns = /* @__PURE__ */ new Set();
  let visitor = loadVisitorTheme();
  const came = arrivedSettings();
  const brought = { ...came.text !== void 0 ? { scale: came.text } : {}, ...came.motion !== void 0 ? { motion: came.motion } : {}, ...came.wrist !== void 0 ? { wrist: came.wrist } : {} };
  if (Object.keys(brought).length) {
    visitor = { ...visitor, ...brought };
    saveVisitorTheme(visitor);
  }
  reportSettings(
    "look",
    () => ({ ...visitor.scale !== void 0 ? { text: visitor.scale } : {}, ...visitor.motion !== void 0 ? { motion: visitor.motion } : {}, ...visitor.wrist !== void 0 ? { wrist: visitor.wrist } : {} }),
    // Their client's menu changed one (settings.ts, `changeSettings`): as their own hand on it here would.
    (now) => {
      const patch = { ...now.text !== void 0 ? { scale: now.text } : {}, ...now.motion !== void 0 ? { motion: now.motion } : {}, ...now.wrist !== void 0 ? { wrist: now.wrist } : {} };
      if (!Object.keys(patch).length) return;
      visitor = { ...visitor, ...patch };
      saveVisitorTheme(visitor);
      theme = resolveTheme(opts.theme, visitor);
      changed();
    }
  );
  let pins = loadPins();
  if (came.pins !== void 0) {
    pins = [...came.pins];
    savePins(pins);
  }
  reportSettings(
    "pins",
    () => pins ? { pins } : {},
    (now) => {
      if (now.pins === void 0) return;
      pins = [...now.pins];
      savePins(pins);
      changed();
    }
  );
  let skin = cleanUi(opts.ui);
  const skinColours = () => {
    const out = {};
    for (const k of UI_SKIN.colours) if (skin.skin[k]) out[k] = skin.skin[k];
    return out;
  };
  let worldPatch = {};
  const worldAsk = () => ({ ...opts.theme, ...skinColours(), ...worldPatch });
  const drawnAsk = () => {
    const ask = worldAsk();
    if (!ownLookOn()) return ask;
    const { accent: _a, ink: _i, glass: _g, warn: _w, ...rest } = ask;
    return rest;
  };
  let theme = resolveTheme(drawnAsk(), visitor);
  const worldColours = () => {
    const w = resolveTheme(worldAsk(), {});
    return { accent: w.accent, ink: w.ink, glass: w.glass, warn: w.warn };
  };
  let hudGiven = false;
  const hudNow = () => hudGiven ? skin.hud : uiHudNow(skin, meansHub.meant().length);
  let toldOfOwnHud = false;
  const tellOfOwnHud = () => {
    if (toldOfOwnHud || hudGiven || skin.hud !== "own") return;
    setTimeout(() => {
      if (toldOfOwnHud || skin.hud !== "own" || meansHub.meant().length > 0) return;
      toldOfOwnHud = true;
      console.warn(`NSWP: this world's ui.hud is "own", but it means no action (controls.means), so the client's bar stays, drawn in its skin: the bar is then the only place a visitor finds its keys. Say what a player can do with controls.means, and the bar steps aside.`);
    }, 4e3);
  };
  tellOfOwnHud();
  const looksNow = () => {
    if (ownLookOn()) return { whole: {}, pieces: {} };
    const h = hudNow();
    const visitorColours = UI_SKIN.colours.some((k) => visitor[k] !== void 0);
    const pick = (l, colours) => {
      const out2 = {};
      for (const [k, v] of Object.entries(l ?? {})) {
        const colour = UI_SKIN.colours.includes(k);
        if (colour ? colours && !visitorColours : h !== "full") out2[k] = v;
      }
      return out2;
    };
    const { pieces, bar: _bar, ...whole } = skin.skin;
    const out = { whole: pick(whole, false), pieces: {} };
    for (const p of UI_SKIN.pieces) {
      const one = pick(pieces?.[p], true);
      if (Object.keys(one).length) out.pieces[p] = one;
    }
    return out;
  };
  const skinSaid = () => skin.hud === "full" && !Object.keys(skin.skin).length && skin.mark.dim === 1 && skin.mark.corner === "top-right" ? void 0 : { ...skin, hud: hudNow() };
  sayWorldLook(worldColours(), skinSaid());
  let target = "";
  let detail = [];
  let loading = null;
  let presence = PRESENCES.includes(opts.presence) ? opts.presence : "full";
  let playing = false;
  let padUp = false;
  let heldSide = "right";
  const drawnAs = () => presence === "hidden" ? "hidden" : playing || hudNow() === "own" ? "quiet" : "full";
  let corner = CORNERS.includes(opts.corner) ? opts.corner : "top-left";
  let keys = cleanKeys({ menu: "m", hotbar: true, chat: "t" }, opts.keys);
  let claimed = false;
  const changed = () => {
    for (const fn of listeners) fn();
  };
  const rowsNow = createRowsNow(changed, (words) => controls.say(words));
  const chat = createUiChat(changed);
  const feed = createUiFeed(changed);
  const letters = createUiLetters(changed);
  const toldOfTabs = /* @__PURE__ */ new Set();
  const tellOfTab = (id) => {
    if (toldOfTabs.has(id) || KIT_QUESTION_TABS.includes(id)) return;
    toldOfTabs.add(id);
    if (cleanMenuWorld({ sections: [{ id, label: "a tab", rows: [] }] }, { own: true })?.sections.length) return;
    console.warn(`NSWP: the tab "${id}" is in this world's own menu, but will not be in a client's (BitPortal's): a tab's id is a lowercase word of letters, digits and hyphens, beginning with a letter, twelve at most. Its rows go with it.`);
  };
  function addSection(s) {
    tellOfTab(s.id);
    const i = sections.findIndex((x) => x.id === s.id);
    const own = i === -1 && s.id.startsWith("lent:") ? sections.findIndex((x) => x.id === s.id.slice(5)) : -1;
    if (own !== -1) sections.splice(own + 1, 0, { ...s });
    else if (i === -1) sections.push({ ...s });
    else sections[i] = { ...sections[i], ...s };
  }
  let worldTile = null;
  let menuOf = "kit";
  const worldTabs = () => worldTile && !worldTile.press ? worldTile.tabs ?? [] : [];
  let offers = null;
  const controls = {
    get theme() {
      return theme;
    },
    get worldColours() {
      return worldColours();
    },
    add(...more) {
      for (const a of more) {
        const i = actions.findIndex((x) => x.id === a.id);
        if (i === -1) actions.push(a);
        else actions[i] = a;
      }
      changed();
    },
    has: (id) => actions.some((x) => x.id === id),
    remove(id) {
      const i = actions.findIndex((x) => x.id === id);
      if (i === -1) return;
      actions.splice(i, 1);
      changed();
    },
    worldMenu(m) {
      if (m === null) {
        if (!worldTile) return true;
        worldTile = null;
        menuOf = "kit";
        changed();
        return true;
      }
      const why = worldTileRefusal(m, STANDARD_TABS);
      if (why) {
        console.warn(`NSWP: controls.worldMenu refused: ${why}. The arch beside it is the visitor's way out of any world, and nothing may pass for it.`);
        return false;
      }
      const name = m.name.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2060-\u206f\ufeff]/g, "").trim().slice(0, WORLD_TILE_REFUSED.nameMost);
      const known = m.icon === void 0 || Object.hasOwn(ICONS, m.icon);
      if (!known) console.warn(`NSWP: controls.worldMenu: there is no icon "${String(m.icon)}"; the tile goes without one. The kit's icons: ${Object.keys(ICONS).join(", ")}.`);
      worldTile = { ...m, name, ...known ? {} : { icon: void 0 }, ...m.tabs ? { tabs: [...new Set(m.tabs)] } : {} };
      for (const id of worldTile.tabs ?? []) tellOfTab(id);
      changed();
      return true;
    },
    get worldTile() {
      return worldTile;
    },
    get menuOf() {
      return menuOf;
    },
    set menuOf(next) {
      const to = next === "world" && worldTile ? "world" : "kit";
      if (to === menuOf) return;
      menuOf = to;
      changed();
    },
    addSection(s) {
      addSection(s);
      changed();
    },
    get presence() {
      return drawnAs();
    },
    get skin() {
      return skin;
    },
    get hud() {
      return hudNow();
    },
    setSkin(ui, how) {
      skin = cleanUi(ui);
      hudGiven = how?.drawnNow === true;
      theme = resolveTheme(drawnAsk(), visitor);
      sayWorldLook(worldColours(), skinSaid());
      tellOfOwnHud();
      changed();
    },
    openMenu() {
      controls.signal("openMenu");
    },
    setPlaying(on2) {
      if (on2 === playing) return;
      playing = on2;
      if (on2 && presence !== "hidden") for (const fn of sayers) fn("Playing: your controls are behind the mark.");
      changed();
    },
    setPresence(next) {
      if (!PRESENCES.includes(next) || next === presence) return;
      presence = next;
      changed();
    },
    setCorner(next) {
      if (!CORNERS.includes(next) || next === corner) return;
      corner = next;
      changed();
    },
    setTitle(title, sub) {
      if (typeof title !== "string" || sub !== void 0 && typeof sub !== "string") return;
      if (title === opts.title && (sub === void 0 || sub === (opts.address ?? ""))) return;
      opts.title = title;
      if (sub !== void 0) opts.address = sub;
      changed();
    },
    setKeys(next) {
      keys = cleanKeys(keys, next);
      changed();
    },
    claimInput(next) {
      if (claimed === next) return;
      claimed = next;
      changed();
    },
    setLoading(state) {
      const next = cleanLoading(state);
      if (JSON.stringify(next) === JSON.stringify(loading)) return;
      loading = next;
      changed();
    },
    setTarget(text, more = []) {
      const next = text ? more.filter((line) => typeof line === "string" && line.trim()).slice(0, 4) : [];
      if (text === target && next.join("\n") === detail.join("\n")) return;
      target = text;
      detail = next;
      changed();
    },
    say(text, more) {
      if (!text) return;
      for (const fn of sayers) fn(text, more || void 0);
    },
    unsay(text) {
      if (text) for (const fn of unsayers) fn(text);
    },
    rowsNow,
    run(id, typed, file) {
      const a = actions.find((x) => x.id === id);
      if (!a || a.hidden?.() || a.kind === "line") return false;
      for (const fn of signals) fn("press");
      if (rowsNow.takes(id)) return true;
      const by = rowsNow.pressing;
      void Promise.resolve().then(() => rowsNow.running(id, by, () => void controls.run(id, typed, file), () => read(a.label), () => a.kind === "file" ? a.act(void 0, file) : a.act(a.kind === "field" || a.kind === "slider" ? typed : void 0))).catch(() => {
      }).finally(changed);
      return true;
    },
    setTheme(patch, keep4 = false) {
      if (keep4) {
        visitor = { ...visitor, ...patch };
        saveVisitorTheme(visitor);
      }
      worldPatch = keep4 ? {} : patch;
      theme = resolveTheme(drawnAsk(), visitor);
      sayWorldLook(worldColours(), skinSaid());
      changed();
    },
    get pins() {
      return pins ?? [];
    },
    setPinned(section, pinned) {
      const now = pins ?? [];
      if (pinned === now.includes(section)) return true;
      if (pinned && (now.length >= PINS_MOST || cleanSettings({ pins: [section] }).pins?.length !== 1)) return false;
      pins = pinned ? [...now, section] : now.filter((id) => id !== section);
      savePins(pins);
      changed();
      return true;
    },
    view() {
      const showing = inOrder(actions.filter((a) => !a.hidden?.()));
      const pressable = showing.filter((a) => a.kind !== "line" && a.kind !== "slider");
      const own = pressable.filter((a) => !a.kept);
      const bar = [...barInOrder(own.filter((a) => a.hotbar)).slice(0, 6), ...pressable.filter((a) => a.kept).slice(0, 6)];
      const item = (a) => {
        const slot = bar.indexOf(a);
        const now = rowsNow.of(a.id);
        return { id: a.id, label: now ? [now.words, now.small, now.buttons.find((b) => b.main)?.label ?? ""].filter(Boolean).reduce((all, next) => all + (/[.…]$/.test(all) ? " " : " \xB7 ") + next) : read(a.label), ...now ? { now } : {}, icon: (typeof a.icon === "function" ? a.icon() : a.icon) ?? null, on: a.on ? a.on() : null, tone: (typeof a.tone === "function" ? a.tone() : a.tone) ?? "normal", key: slot === -1 ? "" : String(slot + 1), short: read(a.short) || read(a.label), ...!now && a.detail && read(a.detail) ? { detail: read(a.detail) } : {}, kind: a.kind ?? "button", ...a.kind === "copy" ? { copy: read(a.copy) } : {}, ...a.kind === "field" && a.holds !== void 0 ? { holds: read(a.holds) } : {}, ...a.kind === "field" && a.fits ? { fits: a.fits } : {}, ...a.kind === "field" && a.does !== void 0 ? { does: read(a.does) } : {}, ...a.kind === "field" && a.about !== void 0 ? { about: read(a.about) } : {}, ...a.kind === "file" ? { accept: a.accept ?? [] } : {}, ...a.kind === "slider" && a.slider ? { slider: a.slider } : {}, ...a.kind === "line" && a.progress ? { progress: cleanProgress(a.progress()) } : {}, color: read(a.color), ...a.picture ? { picture: a.picture } : {}, mark: (typeof a.mark === "function" ? a.mark() : a.mark) ?? null, faint: a.faint?.() === true, ...a.waits?.() ? { waits: true } : {}, ...a.careful !== void 0 ? { careful: a.careful } : {}, ...a.kept ? { kept: true } : {}, ...a.lead && a.hotbar && !a.kept ? { lead: true } : {} };
      };
      const known = new Set(sections.map((s) => s.id));
      const extra = [...new Set(showing.filter((a) => !a.kept).map((a) => a.section ?? "travel").filter((id) => !known.has(id)))].map((id) => ({ id, label: id }));
      const shown2 = [...sections, ...extra].map((s) => ({ id: s.id, label: s.label, icon: s.icon ?? null, note: read(s.note), ...s.toolRail ? { toolRail: true } : {}, ...s.workspace && worldTabs().includes(s.id) ? { workspace: s.workspace } : {}, card: s.card?.() ?? null, items: showing.filter((a) => !a.kept && (a.section ?? "travel") === s.id).map(item), pinned: (pins ?? []).includes(s.id), ...worldTabs().includes(s.id) ? { world: true } : {} })).filter((s) => s.items.length > 0 || s.note || s.card).map((s) => s.id === "help" && helpReadsLog(s.items) ? { ...s, note: "" } : s);
      return {
        title: opts.title,
        address: opts.address ?? "",
        target,
        detail,
        loading,
        sections: shown2,
        hotbar: bar.map(item),
        // Only tabs this place has: a tab pinned in another world that isn't here is kept, and not shown.
        pins: (pins ?? []).flatMap((id, i) => {
          const tab = shown2.find((x) => x.id === id);
          const n = bar.length + i + 1;
          return tab ? [{ id, label: tab.label, icon: tab.icon, key: n <= 9 ? String(n) : "" }] : [];
        }),
        pinsFull: (pins ?? []).length >= PINS_MOST,
        theme,
        presence: drawnAs(),
        level: presence,
        playing,
        hud: hudNow(),
        skin,
        looks: looksNow(),
        barTop: !ownLookOn() && hudNow() === "restyled" && skin.skin.bar === "top",
        pad: padUp,
        heldSide,
        // A HUD of its own: the mark in the corner its skin says.
        corner: hudNow() === "own" ? skin.mark.corner : corner,
        // Claimed, or a quiet world's: the keyboard is the world's (the summons is the visitor's still).
        keys: claimed || presence === "quiet" ? { menu: null, hotbar: false, chat: null } : keys,
        world: worldTile ? { name: worldTile.name, ...worldTile.deskArch ? { deskArch: true } : {}, icon: worldTile.icon ?? null, ...worldTile.picture ? { picture: worldTile.picture } : {}, accent: worldColours().accent, tabs: worldTabs().filter((id) => shown2.some((x) => x.id === id)), press: !!worldTile.press, toggle: !!worldTile.press && worldTile.toggle === true } : null,
        chat: chat.view(),
        feed: feed.view(),
        letters: letters.view(),
        asks: rowsNow.asks()
      };
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    offer(o) {
      offers ??= createOffers({
        add: (...a) => controls.add(...a),
        remove: (id) => controls.remove(id),
        say: (text) => controls.say(text),
        run: (id) => controls.run(id),
        moving: () => movingAs,
        showing: () => controls.view().sections.map((x) => x.id),
        subscribe: (fn) => controls.subscribe(fn),
        setPad: (on2) => controls.setPad(on2)
      });
      return offers(o);
    },
    means(list) {
      const m = meansHub.means(list);
      sayWorldLook(worldColours(), skinSaid());
      changed();
      return {
        ...m,
        done() {
          m.done();
          sayWorldLook(worldColours(), skinSaid());
          changed();
        }
      };
    },
    meantThings() {
      return meansHub.things();
    },
    setPad(on2) {
      if (on2 === padUp) return;
      padUp = on2;
      changed();
    },
    setHeldSide(side) {
      const next = side === "left" ? "left" : "right";
      if (next === heldSide) return;
      heldSide = next;
      changed();
    },
    get pad() {
      return padUp;
    },
    meanOn(meaning, thing) {
      meansHub.meanOn(meaning, thing);
    },
    signal(name) {
      if (name === "menuOpen") menuUp = true;
      else if (name === "menuClose") menuUp = false;
      for (const fn of signals) {
        try {
          fn(name);
        } catch {
        }
      }
    },
    onSignal(fn) {
      signals.add(fn);
      return () => signals.delete(fn);
    },
    cover() {
      return { ...covered };
    },
    onCover(fn) {
      coverFns.add(fn);
      return () => coverFns.delete(fn);
    },
    moving() {
      return movingAs;
    },
    onMoving(fn) {
      movingFns.add(fn);
      return () => movingFns.delete(fn);
    },
    setMoving(next) {
      if (!CONTROLS_MOVING.includes(next) || next === movingAs) return;
      movingAs = next;
      for (const fn of movingFns) fn(movingAs);
    },
    setCover(next) {
      const was = covered;
      const px = (n) => typeof n === "number" && Number.isFinite(n) ? Math.max(0, Math.round(n)) : 0;
      covered = { top: px(next?.top), bottom: px(next?.bottom), left: px(next?.left), right: px(next?.right) };
      if (covered.top === was.top && covered.bottom === was.bottom && covered.left === was.left && covered.right === was.right) return;
      const root = typeof document === "undefined" ? null : document.documentElement;
      if (root?.style) for (const edge of ["top", "bottom", "left", "right"]) root.style.setProperty(`--nswp-cover-${edge}`, `${covered[edge]}px`);
      for (const fn of coverFns) fn({ ...covered });
    },
    onSay(fn) {
      sayers.add(fn);
      return () => sayers.delete(fn);
    },
    onUnsay(fn) {
      unsayers.add(fn);
      return () => unsayers.delete(fn);
    },
    chat,
    feed,
    letters
  };
  onOwnLookChange(() => {
    theme = resolveTheme(drawnAsk(), visitor);
    changed();
  });
  const keep3 = (patch) => controls.setTheme(patch, true);
  controls.add(
    ...UI_PRESETS.map(
      (p) => ({ id: `look-${p.id}`, careful: false, section: "look", kind: "swatch", color: p.accent, label: p.label, on: () => theme.accent === p.accent, act: () => keep3({ accent: p.accent }) })
    ),
    { id: "look-size", section: "look", icon: "size", label: () => theme.scale > 1 ? "Text: larger" : "Text: normal", on: () => theme.scale > 1, act: () => keep3({ scale: theme.scale > 1 ? 1 : 1.25 }) },
    { id: "look-motion", section: "look", icon: "motion", label: () => theme.motion ? "Motion: on" : "Motion: off", on: () => theme.motion, act: () => keep3({ motion: !theme.motion }) },
    // Every world's console in the client's own look (D2): theirs, and on goes with them.
    { id: "look-own", section: "look", icon: "look", short: "Own look", label: () => ownLookOn() ? "Use BitPortal's look in every world: on" : "Use BitPortal's look in every world: off", on: () => ownLookOn(), act: () => setOwnLook(!ownLookOn()) },
    {
      id: "look-wrist",
      section: "look",
      icon: "menu",
      // In a headset the menu is on the arm, on either hand turned palm up (console.ts): on, or off. "left" and
      // "right" are both on, as they are kept in every world's settings (settings.ts).
      label: () => theme.wrist === "off" ? "Menu on your arm: off" : "Menu on your arm: on",
      on: () => theme.wrist !== "off",
      act: () => keep3({ wrist: theme.wrist === "off" ? "left" : "off" })
    },
    { id: "look-reset", section: "look", icon: "turn", label: "Back to this world's look", hidden: () => Object.keys(visitor).length === 0, act: () => {
      visitor = {};
      saveVisitorTheme({});
      theme = resolveTheme(drawnAsk(), visitor);
    } }
  );
  hubs.set(controls, meansHub);
  Object.defineProperty(controls, SELF, { value: controls });
  return controls;
}
var archSwaps = (v) => !!v.world && (v.world.toggle || v.presence === "quiet" && v.level === "quiet" && v.world.tabs.length > 0);

export {
  DEFAULT_THEME,
  UI_PRESETS,
  cleanTheme,
  loadVisitorTheme,
  resolveTheme,
  rgb,
  LOOK_CONTRAST,
  contrastRatio,
  mixHex,
  readableOn,
  coloursFromLook,
  SHEET_LOOK,
  alpha,
  lengths,
  FAINT_KEY,
  scrollMore,
  PAY_UNHEARD,
  NO_RECEIPT_YET,
  CHECKING_PAID,
  NOT_PAID,
  NOT_PAID_SOON,
  certain,
  closedWord,
  paymentClosed,
  tipEnded,
  VR_ASKS_TAB,
  ROW_GUARD_MS,
  askedName,
  askWindowOpened,
  askWindowHeld,
  askAnswerFirst,
  createListHold,
  ICONS,
  CHAT_KEY,
  showsChat,
  setShowsChat,
  onChatChange,
  chatParts,
  wrapWords,
  litProgress,
  CLICKED_MEANINGS,
  MEAN_REACH,
  MEANT_THINGS_MOST,
  walkOnAlt,
  plainAtAnyPace,
  useOnE,
  usesThings,
  crouchOnCtrl,
  plainPress,
  OFFER_WORDS,
  OFFER_ROW,
  helpWords,
  helpReadsLog,
  FEED_LIMITS,
  ago,
  KIT_QUESTION_TABS,
  STANDARD_TABS,
  standardTab,
  sayWhole,
  sayStays,
  controlsOf,
  padMeanings,
  heldMeaning,
  BAR_FIRST,
  createControls,
  archSwaps
};
