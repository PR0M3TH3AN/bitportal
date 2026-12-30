import {
  MARK,
  createChatBox,
  createClock,
  onTheMinute,
  readersOf
} from "./shared_HA4CJN3T.js";
import {
  PIECE_SELECTORS,
  keepPresses,
  skinCss,
  skinnable,
  tabMovedAway,
  wholeTabShown,
  wholeTabsBand
} from "./shared_7AIE7N3L.js";
import {
  barWheel,
  edgesCovered,
  menuKeySaid,
  overWorld,
  pageHoldsMouse,
  watchCover
} from "./shared_KRSKEGKP.js";
import {
  createHoldWatch,
  headsetBrowser,
  isSummons
} from "./shared_AU6HJ4RZ.js";
import {
  addViewCover,
  viewCovers
} from "./shared_5WQJYRBA.js";
import {
  signerKeyNow
} from "./shared_CYB66FR6.js";
import {
  loadPicture
} from "./shared_WKX4CVEF.js";
import {
  FAINT_KEY,
  ICONS,
  SHEET_LOOK,
  VR_ASKS_TAB,
  ago,
  alpha,
  archSwaps,
  chatParts,
  createListHold,
  lengths,
  plainPress,
  rgb,
  sayStays,
  sayWhole,
  scrollMore
} from "./shared_YB3HQIRI.js";
import {
  escapeDoes,
  escapeHeld,
  fullPlace,
  fullscreenButton,
  leaveFullscreen,
  onBrowserLeftFullscreen,
  onClientSignIn,
  setMenuPlace,
  startingForm
} from "./shared_SVWJED46.js";

// packages/sdk/src/ui/port.ts
function portHere(controls) {
  return {
    view: () => controls.view(),
    subscribe: (fn) => controls.subscribe(fn),
    run: (id, typed, file) => controls.run(id, typed, file),
    say: (text, more) => controls.say(text, more),
    onSay: (fn) => controls.onSay(fn),
    onUnsay: (fn) => controls.onUnsay(fn),
    signal: (name) => controls.signal(name),
    onSignal: (fn) => controls.onSignal(fn),
    setPinned: (tab, pinned) => controls.setPinned(tab, pinned),
    get menuOf() {
      return controls.menuOf;
    },
    set menuOf(next) {
      controls.menuOf = next;
    },
    pressWorld: () => controls.worldTile?.press?.(),
    get presence() {
      return controls.presence;
    },
    get theme() {
      return controls.theme;
    },
    get chat() {
      return controls.chat;
    },
    get feed() {
      return controls.feed;
    },
    get letters() {
      return controls.letters;
    },
    get rowsNow() {
      return controls.rowsNow;
    }
  };
}

// packages/sdk/src/ui/hud.ts
import { MENU_LIMITS, MENU_SHOW_KEEP_MS, menuFileKind } from "@nswp/core";

// packages/sdk/src/ui/rows-kept.ts
function rowsKept() {
  let last = /* @__PURE__ */ new Map();
  let now = /* @__PURE__ */ new Map();
  return {
    begin() {
      now = /* @__PURE__ */ new Map();
    },
    keep(key, make) {
      const had = now.has(key) ? void 0 : last.get(key);
      const made = had ?? make();
      if (!now.has(key)) now.set(key, made);
      return made;
    },
    end() {
      last = now;
    }
  };
}
function placeAll(parent, want) {
  const wanted = new Set(want);
  for (let i = parent.childNodes.length - 1; i >= 0; i--) {
    const child = parent.childNodes[i];
    if (!wanted.has(child)) parent.removeChild(child);
  }
  let moved = 0;
  for (let i = 0; i < want.length; i++) {
    const node = want[i];
    const at = parent.childNodes[i] ?? null;
    if (at === node) continue;
    parent.insertBefore(node, at);
    moved++;
  }
  while (parent.childNodes.length > want.length) parent.removeChild(parent.childNodes[parent.childNodes.length - 1]);
  return moved;
}

// packages/sdk/src/ui/bar-keys.ts
function keysKept(keyOf, make, patch) {
  let nodes = /* @__PURE__ */ new Map();
  let slotsNow = /* @__PURE__ */ new Map();
  let held = /* @__PURE__ */ new Set();
  return {
    lay(parent, slots) {
      const next = /* @__PURE__ */ new Map();
      const nextSlots = /* @__PURE__ */ new Map();
      const order = [];
      for (const slot of slots) {
        const base = keyOf(slot);
        let key = base;
        for (let n = 2; next.has(key); n++) key = `${base}\0${n}`;
        const node = nodes.get(key) ?? make(key);
        patch(node, slot);
        next.set(key, node);
        nextSlots.set(key, slot);
        order.push(node);
      }
      nodes = next;
      slotsNow = nextSlots;
      held = new Set(order);
      return placeAll(parent, order);
    },
    now: (key) => slotsNow.get(key),
    holds: (node) => held.has(node)
  };
}

// packages/sdk/src/ui/bar-stays.ts
import { hypot } from "@nswp/core";
var BAR_STAYS = { ms: 1500, most: 8e3, frame: 250, pressed: 1e3 };
function createNearing() {
  let last = null;
  return (at, box) => {
    if (!at) return false;
    const far = hypot(Math.max(box.left - at.x, 0, at.x - box.right), Math.max(box.top - at.y, 0, at.y - box.bottom));
    const nearer = last !== null && far < last;
    last = far;
    return nearer;
  };
}
function createVrMay(headset, xr) {
  let may = headset && typeof xr?.isSessionSupported === "function";
  if (may)
    void Promise.resolve().then(() => xr.isSessionSupported("immersive-vr")).then((yes) => void (may = yes), () => void (may = false));
  return (keyOnBar) => keyOnBar || may;
}
function createBarStays() {
  let was = false;
  let staying = false;
  let gone = 0;
  let all = 0;
  return {
    drawn(shown, sincePress, vrMay) {
      if (shown || !vrMay) staying = false;
      else if (was && sincePress > BAR_STAYS.pressed) {
        staying = true;
        gone = all = 0;
      }
      was = shown;
      return shown || staying;
    },
    frame(ms, pointed) {
      if (!staying) return false;
      const counted = Math.min(ms, BAR_STAYS.frame);
      all += counted;
      gone = pointed ? 0 : gone + counted;
      if (gone < BAR_STAYS.ms && all < BAR_STAYS.most) return false;
      staying = false;
      return true;
    },
    pressedWorld() {
      const it = staying;
      staying = false;
      return it;
    },
    get staying() {
      return staying;
    }
  };
}

// packages/sdk/src/ui/sheet-box.ts
var sheets = /* @__PURE__ */ new WeakMap();
function keepSheet(menu, now) {
  sheets.set(menu, now);
}
function sheetOf(menu) {
  return menu && sheets.get(menu)?.() || { box: null, moving: false };
}

// packages/sdk/src/ui/as-place.ts
var AS_PLACE = {
  /** Between the line and what it keeps clear of, in CSS pixels. */
  gap: 8,
  /** Its foot never stands lower than this share of the view's height: further down it is in the way of the view itself. */
  most: 0.45,
  /** Something pressable that covers more of the view than this is the view (a world that is pressed anywhere), not a button on it. */
  whole: 0.4
};
function asPlace(home, buttons, view) {
  const { gap, most, whole } = AS_PLACE;
  if (![home.x, home.y, home.w, home.h, view.w, view.h].every(Number.isFinite) || !(home.w > 0 && home.h > 0 && view.w > 0 && view.h > 0)) return 0;
  const beside = buttons.filter((b) => b.w > 0 && b.h > 0 && b.w * b.h < view.w * view.h * whole && b.x < home.x + home.w + gap && b.x + b.w > home.x - gap);
  let y = home.y;
  for (; ; ) {
    const under = beside.filter((b) => b.y < y + home.h + gap / 2 && b.y + b.h > y - gap / 2);
    if (!under.length) return Math.ceil(y - home.y);
    y = Math.max(...under.map((b) => b.y + b.h)) + gap;
    if (y + home.h > view.h * most) return null;
  }
}
var AS_PRESSED = 'button,a[href],input,select,textarea,summary,[role="button"],[role="tab"],[role="switch"],[role="slider"],[role="checkbox"],[role="radio"],[role="menuitem"],[role="toolbar"]';
function pressedOnPage(own) {
  const out = [];
  const look = (root) => {
    for (const e of root.querySelectorAll(AS_PRESSED)) {
      const r = e.getBoundingClientRect();
      if (r.width > 0 && r.height > 0 && e.checkVisibility?.({ visibilityProperty: true, opacityProperty: true }) !== false) out.push({ x: r.x, y: r.y, w: r.width, h: r.height });
    }
    for (const e of root.querySelectorAll("*")) if (e.shadowRoot && e !== own) look(e.shadowRoot);
  };
  if (typeof document !== "undefined" && typeof document.querySelectorAll === "function") look(document);
  return out;
}

// packages/sdk/src/ui/says-place.ts
var SAYS_LIFT_MOST = 0.5;
function saysOverPage(lines, covers) {
  return lines.w > 0 && lines.h > 0 && covers.some((c) => c.x < lines.x + lines.w && c.x + c.w > lines.x && c.y < lines.y + lines.h && c.y + c.h > lines.y);
}
var SAYS_LIFT_CARD = 0.8;
function saysLift(buttons, view, from, most = SAYS_LIFT_MOST) {
  if (!buttons.length || !(view.h > 0)) return null;
  const left = Math.min(...buttons.map((b) => b.x));
  const top = Math.min(...buttons.map((b) => b.y));
  const wide = Math.min(view.w * 0.8, 360);
  if (left - from - 8 >= wide) return null;
  const lift = Math.ceil(view.h - top + 8);
  if (!Number.isFinite(lift) || lift <= 0 || lift > view.h * most) return null;
  return lift;
}

// packages/sdk/src/ui/hud.ts
var T = MARK.tile;
var A = MARK.arch;
var L = MARK.sill;
var CSS = skinnable(`
:host { position: fixed; inset: 0; z-index: 2147483000; pointer-events: none; display: block;
  --s: 1; --accent: 255, 182, 92; --ink: 238, 245, 251; --glass: 10, 16, 24; --warn: 255, 117, 102;
  font: 500 calc(${SHEET_LOOK.text.size}px * var(--s)) / ${SHEET_LOOK.text.line} var(--font, ${SHEET_LOOK.text.family});
  color: rgb(var(--ink)); -webkit-font-smoothing: antialiased; }
:host([hidden]) { display: none; }
* { box-sizing: border-box; }
button { font: inherit; color: inherit; background: none; border: 0; padding: 0; margin: 0; cursor: pointer; -webkit-tap-highlight-color: transparent; }
button:focus-visible { outline: 2px solid rgb(var(--ink)); outline-offset: 3px; }
svg { width: ${SHEET_LOOK.text.icon}em; height: ${SHEET_LOOK.text.icon}em; fill: none; stroke: currentColor; stroke-width: calc(${SHEET_LOOK.text.iconLine} * var(--icon-w, 1)); stroke-linecap: round; stroke-linejoin: round; flex: none; }
.glass { background: rgba(var(--glass), ${alpha(SHEET_LOOK.glass.fill)}); border: 1px solid rgba(var(--accent), ${alpha(SHEET_LOOK.glass.edge)});
  -webkit-backdrop-filter: blur(12px) saturate(1.25); backdrop-filter: blur(12px) saturate(1.25); }
.mono { font-family: ${SHEET_LOOK.text.mono}; font-weight: 400; }
/* A piece of the HUD with a type of its own (a world's skin): set where its elements are, so it is theirs. */
:is(${Object.values(PIECE_SELECTORS).join(", ")}) { font-family: var(--font, ${SHEET_LOOK.text.family}); }

/* ---- the corners of the view, marked lightly: this is a HUD, laid over a place */
.corner { position: absolute; width: 22px; height: 22px; border: 0 solid rgba(var(--accent), .5); }
.corner.a { left: 6px; bottom: 6px; border-left-width: 1px; border-bottom-width: 1px; border-bottom-left-radius: 6px; }
.corner.b { right: 6px; bottom: 6px; border-right-width: 1px; border-bottom-width: 1px; border-bottom-right-radius: 6px; }
@media (max-width: 640px) { .corner { display: none; } }

/* ---- who and where: top left */
.id { position: absolute; top: max(12px, env(safe-area-inset-top)); left: max(12px, env(safe-area-inset-left));
  display: flex; align-items: center; gap: 10px; max-width: min(60vw, 420px); padding: 8px 14px 8px 10px; border-radius: 6px 14px 14px 6px;
  border-left: 2px solid rgb(var(--accent)); }
/* The mark: a lit doorway. The arch is this kit's one shape, borrowed from the doors it leads to. */
.mark { width: ${A.w}px; height: ${A.h}px; border-radius: ${A.top}px ${A.top}px ${A.bottom}px ${A.bottom}px; flex: none; position: relative;
  background: linear-gradient(rgba(var(--accent), ${MARK.fill.top}), rgba(var(--accent), ${MARK.fill.foot})); box-shadow: 0 0 ${MARK.glow}px rgba(var(--accent), ${MARK.glowAlpha}); }
.mark::after { content: ""; position: absolute; left: -${L.over}px; right: -${L.over}px; bottom: -${L.below}px; height: ${L.h}px; background: rgb(var(--ink)); border-radius: ${L.h / 2}px; }
/* Without this a long name was as wide as its words, out of its box and under the menu's tile, never cut short. */
.id > div { min-width: 0; }
.id b { display: block; font-weight: 650; font-size: 1.12em; letter-spacing: .005em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.id .mono { display: block; font-size: .86em; color: rgba(var(--ink), .68); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* ---- the menu button: top right */
.menu { position: absolute; top: max(12px, env(safe-area-inset-top)); right: max(12px, env(safe-area-inset-right));
  pointer-events: auto; display: grid; place-items: center; width: ${T.w}px; height: ${T.h}px; padding: 0; border-radius: ${T.top}px ${T.top}px ${T.bottom}px ${T.bottom}px; }
.menu .mark { margin-bottom: ${T.h - A.h - 2 * A.y}px; }
.menu:hover, .menu[aria-expanded="true"] { border-color: rgb(var(--accent)); }
/* The arch as a toggle: while BitPortal's menu is open, its spot wears the game's face, in the game's colour. */
.back-face { display: none; place-items: center; width: ${Math.round(T.w * 0.6)}px; height: ${Math.round(T.w * 0.6)}px; border-radius: 7px; overflow: hidden; color: rgb(var(--world)); }
.back-face svg { width: 78%; height: 78%; }
:is(.menu, .quiet).back .mark { display: none; }
:is(.menu, .quiet).back .back-face { display: grid; }
:is(.menu, .quiet).back { border-color: rgb(var(--world)); }
/* The hint: on hover with a mouse, and nowhere else. Below the tile, or above it in a bottom corner; its own corner's side. */
.hint { display: none; position: absolute; top: calc(100% + 6px); right: 0; white-space: nowrap; pointer-events: none;
  padding: 4px 8px; border-radius: 7px; font-size: .82em; font-weight: 600; letter-spacing: .01em;
  background: rgba(var(--glass), .94); color: rgb(var(--ink)); border: 1px solid rgba(var(--ink), .14); }
@media (hover: hover) and (pointer: fine) { :is(.menu, .quiet):hover .hint { display: block; } }
/* Its key, while the page holds the mouse and nothing can be pointed at: on the corner, as the bar's keys have theirs. */
:is(.menu, .quiet) .num { position: absolute; top: -6px; right: -2px; background: rgba(var(--glass), .94); pointer-events: none; }
:is(.menu, .quiet) .num:empty { display: none; }
:host([data-corner^="bottom"]) .quiet .hint { top: auto; bottom: calc(100% + 6px); }
:host([data-corner$="left"]) .quiet .hint { right: auto; left: 0; }
/* Fill the screen: small, top centre, on a desk while it isn't filled. */
.full { position: absolute; top: max(12px, env(safe-area-inset-top)); left: 50%; translate: -50% 0; pointer-events: auto;
  display: flex; align-items: center; gap: 6px; min-height: 32px; padding: 0 12px 0 9px; border-radius: 10px; font-size: .9em; }
.full svg { width: 16px; height: 16px; }
.full:hover, .full:focus-visible { border-color: rgb(var(--accent)); color: rgb(var(--accent)); }
.full[hidden] { display: none; }
/* Where the middle would be over the place's name (\`placeFull\`): the icon alone, a tile like the menu's, beside the menu's;
   and where the name takes that room too, under it. The words are still its name, for a screen reader and on hover. */
.full:is([data-at="beside"], [data-at="under"]) { left: auto; right: var(--full-right, 12px); translate: none; justify-content: center; gap: 0;
  width: ${T.w}px; height: ${T.h}px; padding: 0; border-radius: ${T.top}px ${T.top}px ${T.bottom}px ${T.bottom}px; }
.full:is([data-at="beside"], [data-at="under"]) span { display: none; }
.full:is([data-at="beside"], [data-at="under"]) svg { width: 18px; height: 18px; }
.full[data-at="under"] { top: calc(max(12px, env(safe-area-inset-top)) + ${T.h + 8}px); }
/* The hints of the tiles above it are read over it. */
:is(.menu, .world-tile):hover { z-index: 1; }
kbd { font: inherit; font-size: .82em; min-width: 1.6em; padding: 1px 5px; text-align: center; border-radius: 5px;
  border: 1px solid rgba(var(--ink), .3); color: rgba(var(--ink), .75); }

/* ---- the bottom: what you point at, then the hotbar */
.low { position: absolute; left: 0; right: 0; bottom: max(10px, env(safe-area-inset-bottom)); display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 0 12px; }
.target { max-width: min(92vw, 640px); padding: 6px 14px; border-radius: 999px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.target:empty { visibility: hidden; }
.target[hidden] { display: none; }
/* Still loading, though they are in (controls.setLoading): the world's words, how far, and a line that fills. Above
   what is pointed at, and pressing nothing. */
.loading { position: relative; overflow: hidden; max-width: min(92vw, 520px); padding: 6px 16px 8px; border-radius: 999px;
  display: flex; gap: 10px; align-items: baseline; white-space: nowrap; font-size: .92em; }
.loading[hidden] { display: none; }
.loading .what { overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.loading .much { flex: none; color: rgb(var(--accent)); font-variant-numeric: tabular-nums; }
.loading .fill { position: absolute; left: 0; bottom: 0; height: 2px; width: 100%; transform-origin: left; transform: scaleX(var(--f, 0));
  background: rgb(var(--accent)); box-shadow: 0 0 8px rgb(var(--accent)); }
/* How far isn't known: a short light runs along the line. */
.loading.unknown .fill { width: 30%; transform: none; animation: loading-run 1.6s ease-in-out infinite; }
:host(:not(.moving)) .loading.unknown .fill { animation: none; width: 100%; opacity: .5; }
@keyframes loading-run { from { translate: -100% 0; } to { translate: 340% 0; } }
/* What is pointed at, with a few lines about it: a small card, always this size, never in the way of the thing itself. */
.target.card { max-width: min(92vw, 460px); padding: 10px 16px; border-radius: 14px; white-space: normal; text-align: left; display: grid; gap: 3px; }
.target.card b { font-weight: 650; }
.target.card span { opacity: 0.86; font-size: 0.93em; line-height: 1.35; }
.target.card span:last-child { opacity: 1; color: rgb(var(--accent)); }
/* The bar: as wide as its keys, and no wider than the screen. Wider than that (tabs pinned to it on a phone), the
   keys slide along it, with an arrow at each end like the menu's tabs. The arrows stand beside the keys, never over
   them, and while it is too wide both places are kept, so the keys don't jump as one comes and goes. */
.bar { pointer-events: auto; position: relative; display: flex; align-items: stretch; max-width: 100%; border-radius: ${SHEET_LOOK.bar.corners[0]}px ${SHEET_LOOK.bar.corners[0]}px ${SHEET_LOOK.bar.corners[1]}px ${SHEET_LOOK.bar.corners[1]}px; }
.bar[hidden] { display: none; }
.hotbar { display: flex; align-items: flex-start; justify-content: flex-start; gap: ${SHEET_LOOK.bar.gap}px; padding: ${SHEET_LOOK.bar.pad[0]}px ${SHEET_LOOK.bar.pad[1]}px ${SHEET_LOOK.bar.pad[2]}px; min-width: 0;
  overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none; }
.hotbar::-webkit-scrollbar { display: none; }
.bar .more { display: none; flex: none; width: ${SHEET_LOOK.bar.more}px; place-items: center; font-size: 1.55em; line-height: 1;
  color: rgb(var(--accent)); text-shadow: 0 0 10px rgb(var(--accent)); }
.bar.over .more { display: grid; }
.bar .more.left { border-radius: 20px 0 0 10px; }
.bar .more.right { border-radius: 0 20px 10px 0; }
/* Nothing more that way: its place is kept, empty, and it takes no press. */
.bar .more.spent { visibility: hidden; pointer-events: none; }
.bar .more:hover { color: rgb(var(--ink)); }
.key { position: relative; flex: none; width: ${SHEET_LOOK.key.width}px; min-width: min-content; display: grid; justify-items: center; gap: ${SHEET_LOOK.key.gap}px; text-align: center; }
/* Between the place's own keys and the tabs the visitor pinned: a line, so it is plain which are theirs. */
.hotbar .theirs { flex: none; align-self: stretch; width: 1px; margin: 2px 2px 8px; background: rgba(var(--ink), ${alpha(SHEET_LOOK.bar.theirs)}); }
.key.pin .arch { border-style: dashed; }
/* A thing they keep on their bar: its own picture in the arch. Dimmed where it can't be held here, never dropped. */
.key.kept .arch canvas { width: 100%; height: 100%; border-radius: inherit; image-rendering: auto; }
/* A key that is there but waiting (a kept thing that can't be held here; the room's keys while it is joined): dimmed,
   arch, picture and words alike, and still in its place. The headset's bar draws it the same (menu-drawing.ts). */
.key.faint { opacity: ${FAINT_KEY}; }
/* A key is a small doorway: an arch, standing on a sill that lights when it is on. A name wraps between its words
   only: a word wider than the key (larger text, or a world's wider type) widens the key, never breaks. */
.key .arch { width: ${SHEET_LOOK.key.arch[0]}px; height: ${SHEET_LOOK.key.arch[1]}px; display: grid; place-items: center; border-radius: ${SHEET_LOOK.key.corners[0]}px ${SHEET_LOOK.key.corners[0]}px ${SHEET_LOOK.key.corners[1]}px ${SHEET_LOOK.key.corners[1]}px;
  background: rgba(var(--accent), ${alpha(SHEET_LOOK.key.fill)}); border: 1px solid rgba(var(--accent), ${alpha(SHEET_LOOK.key.edge)}); transition: background .15s, border-color .15s, transform .15s; }
.key .sill { width: ${SHEET_LOOK.key.sill[0]}px; height: ${SHEET_LOOK.key.sill[1]}px; margin-top: ${SHEET_LOOK.key.sillAt}px; border-radius: 1px; background: rgba(var(--ink), ${alpha(SHEET_LOOK.key.sillInk)}); transition: background .2s, box-shadow .2s; }
.key .name { font-size: ${alpha(SHEET_LOOK.key.name)}em; line-height: ${SHEET_LOOK.key.line}; color: rgba(var(--ink), ${alpha(SHEET_LOOK.key.ink)}); max-width: 100%; overflow-wrap: break-word; }
.key .num { position: absolute; top: -6px; right: -2px; }
.key:hover .arch, .key:focus-visible .arch { background: rgba(var(--accent), ${alpha(SHEET_LOOK.key.hoverFill)}); border-color: rgb(var(--accent)); transform: translateY(-2px); }
.key:hover .sill, .key[aria-pressed="true"] .sill { background: rgb(var(--accent)); box-shadow: 0 0 12px rgba(var(--accent), .8); }
.key[aria-pressed="true"] .arch { background: rgba(var(--accent), ${alpha(SHEET_LOOK.key.onFill)}); color: rgb(var(--accent)); border-color: rgb(var(--accent)); }
.key.primary .arch { background: rgb(var(--accent)); color: rgb(var(--glass)); border-color: rgb(var(--accent)); box-shadow: 0 0 18px rgba(var(--accent), .45); }
.key.warn .arch { border-color: rgba(var(--warn), .7); color: rgb(var(--warn)); background: rgba(var(--warn), .08); }
.key[aria-current="true"] .arch { outline: 3px solid rgb(var(--accent)); outline-offset: 2px; transform: translateY(-2px); }
.key[aria-current="true"] .num { background: rgb(var(--accent)); color: rgb(var(--glass)); }
.key[aria-current="true"] .name { color: rgb(var(--accent)); }
.key:disabled { opacity: .5; cursor: default; }

/* ---- a few words for a moment: bottom left */
.says { position: absolute; left: max(12px, env(safe-area-inset-left)); bottom: calc(max(10px, env(safe-area-inset-bottom)) + 128px * var(--s)); display: grid; gap: 6px; max-width: min(80vw, 360px); }
.say { padding: 8px 12px; border-radius: 4px 12px 12px 4px; border-left: 2px solid rgb(var(--accent)); }
/* A line said over the view stands over whatever the world draws there (its own labels, signs): near-opaque, so a
   world's words behind it can't be read through it and the two never read as one (the orchestrator, 2026-12-09). */
.says .say { background: rgba(var(--glass), .94); }
/* Something held in the left hand is drawn low on the left of the view: the lines stand on the right instead, mirrored,
   so a message the visitor needs to read never lies over what they hold (the orchestrator, 2026-12-09). What is held
   stays where it is: it never moves for a line said (BitPortal's measure, 2026-12-04). */
.says.right { left: auto; right: max(12px, env(safe-area-inset-right)); justify-items: end; }
.says.right .say { border-radius: 12px 4px 4px 12px; border-left: 0; border-right: 2px solid rgb(var(--accent)); }
/* Only a line newly said comes in. One that is moved with the others (below) is simply there. */
.say.coming { animation: say-in .22s ease-out both; }
.say.going { opacity: 0; transition: opacity .5s; }
/* While the menu is up they are in a strip of the sheet's own, between its rows and its foot: the sheet lies over
   where they otherwise stand on all but the widest screens, and a press in the menu is what most of them answer.
   A said line never lies over anything that can be pressed: not a row, not a tab, not the foot's buttons. So the
   strip is always there while the menu is up, one line high when nothing is said or what is said fits, and nothing
   in the sheet moves as a line comes or goes. One line shows at a time, the newest.
   Words too long for one line are shown whole, on up to four: what a visitor most needs to read is often long (that
   others can see they are recording, that pressing Buy again charges nothing). The strip grows for them and the
   sheet is kept the size it was (fitSays, below), so the room comes from the bottom of the rows' own scrolling
   area: no row moves, and the last of them are out of sight while the words show. A press on a line puts it away. */
.sheet > .says { position: static; display: block; flex: none; max-width: none; min-height: calc(${SHEET_LOOK.text.line}em + ${SHEET_LOOK.says.pad}px); margin: ${SHEET_LOOK.says.before}px ${SHEET_LOOK.rows.pad}px ${SHEET_LOOK.says.after}px; }
.sheet > .says.one { height: calc(${SHEET_LOOK.text.line}em + ${SHEET_LOOK.says.pad}px); overflow: hidden; }
.sheet > .says .say { line-height: 1.35; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 4; overflow: hidden; pointer-events: auto; cursor: pointer; }
.sheet > .says .say:not(:last-child), .says.over-page .say:not(:last-child) { display: none; }
/* The sign-in address is asking, and the row it asks for isn't in sight: said here for as long as it does. */
.says .say.asks, .sheet > .says .say.asks:last-child { display: flex; flex-wrap: wrap; align-items: center; gap: 6px ${SHEET_LOOK.row.gap}px; }
.sheet > .says .say.asks { cursor: default; }
/* More, beside a line that has the rest of its words behind it: pressed, the rest shows in place. */
.say-more { margin-left: .35em; padding: 0 .25em; border: 0; background: none; color: rgb(var(--accent)); font: inherit; font-weight: 600; text-decoration: underline; cursor: pointer; pointer-events: auto; }
.sheet > .says .say.opened { -webkit-line-clamp: 8; }

/* ---- what the room writes: at the right-hand side. Put away, the newest lines pass by; open, a list and a place to write. */
.chat { position: absolute; right: max(12px, env(safe-area-inset-right)); top: calc(max(12px, env(safe-area-inset-top)) + 54px);
  bottom: calc(max(10px, env(safe-area-inset-bottom)) + 128px * var(--s)); width: min(340px, calc(100vw - 24px));
  display: flex; flex-direction: column; justify-content: flex-end; pointer-events: none; }
.chat[data-state="closed"] { display: none; }
.chat:focus { outline: none; }
.chat [hidden] { display: none !important; }
.chat .frame { display: flex; flex-direction: column; min-height: 0; max-height: 100%; }
.chat[data-state="open"] .frame { pointer-events: auto; border-radius: 14px 6px 6px 14px; border-right: 2px solid rgb(var(--accent)); overflow: hidden; }
.chat[data-state="peek"] .frame { background: none; border: 0; -webkit-backdrop-filter: none; backdrop-filter: none; }
.chat header { display: flex; align-items: center; gap: 8px; padding: 9px 8px 8px 14px; border-bottom: 1px solid rgba(var(--accent), .22); }
.chat header b { flex: 1; font-weight: 650; }
.chat .whose { margin: 0; padding: 8px 14px 0; font-size: .86em; color: rgba(var(--ink), .6); }
.chat header button { width: 30px; height: 30px; display: grid; place-items: center; border-radius: 8px; color: rgba(var(--ink), .7); }
.chat header button:hover { color: rgb(var(--ink)); background: rgba(var(--ink), .1); }
.chat header svg { width: 1.2em; height: 1.2em; }
.chat ol { list-style: none; margin: 0; padding: 10px 14px; display: grid; gap: 7px; align-content: end; overflow-y: auto; min-height: 0;
  scrollbar-width: thin; scrollbar-color: rgba(var(--accent), .5) transparent; overflow-wrap: anywhere; }
.chat li b { font-weight: 650; margin-right: .45em; color: var(--who, rgb(var(--accent))); }
.chat li.mine b { color: rgba(var(--ink), .62); }
.chat li.aside { color: rgba(var(--ink), .6); font-size: .93em; }
.chat li .link { color: rgb(var(--accent)); text-decoration: underline; text-underline-offset: 2px; word-break: break-all; }
.chat li a.link { cursor: pointer; }
.chat .empty { margin: 0; padding: 14px; color: rgba(var(--ink), .7); }
.chat form { display: flex; gap: 6px; padding: 8px; border-top: 1px solid rgba(var(--accent), .22); }
.chat input { flex: 1; min-width: 0; font: inherit; font-size: max(16px, 1em); color: rgb(var(--ink)); background: rgba(var(--ink), .07);
  border: 1px solid rgba(var(--ink), .22); border-radius: 9px; padding: 8px 10px; outline: none; }
.chat input::placeholder { color: rgba(var(--ink), .5); }
.chat input:focus { border-color: rgb(var(--accent)); }
.chat form button { padding: 0 13px; border-radius: 9px; background: rgba(var(--accent), .18); border: 1px solid rgba(var(--accent), .7); }
.chat form button:hover { background: rgb(var(--accent)); color: rgb(var(--glass)); }
.chat .tells { margin: 0; padding: 0 12px 8px; font-size: .9em; color: rgb(var(--warn)); }
.chat .tells:empty { display: none; }
/* Three sides may be up at once: the strip slides under a finger sooner than run under the button that puts the panel away. */
.chat header .tabs2 { flex: 1; display: flex; gap: 4px; min-width: 0; overflow-x: auto; scrollbar-width: none; }
.chat header .tabs2::-webkit-scrollbar { display: none; }
.chat header .tabs2 .tab { flex: 0 0 auto; white-space: nowrap; }
.chat header .tab { width: auto; height: 30px; padding: 0 10px; font-weight: 650; white-space: nowrap; border-bottom: 2px solid transparent; border-radius: 8px 8px 0 0; }
.chat header .tab[aria-selected="true"] { color: rgb(var(--ink)); border-bottom-color: rgb(var(--accent)); }
.chat .lead, .chat .said { margin: 0; padding: 8px 14px 0; font-size: .9em; color: rgba(var(--ink), .7); }
.chat .said { padding: 0 12px 8px; }
.chat .said:empty { display: none; }
/* The feed reads the other way up from the chat: where to write is at the top, and the newest post under it. */
.chat[data-tab="feed"] form { order: 1; border-top: 0; flex-wrap: wrap; }
.chat[data-tab="feed"] form input { flex: 1 1 100%; min-height: 38px; }
.chat[data-tab="feed"] form button { margin-left: auto; min-height: 34px; font-weight: 650; }
.chat[data-tab="feed"] :is(.tells, .said) { order: 2; }
.chat[data-tab="feed"] :is(ol, .empty) { order: 3; border-top: 1px solid rgba(var(--accent), .22); }
.chat[data-tab="feed"] ol { align-content: start; gap: 0; padding: 0 14px; }
.chat li.post { padding: 10px 0; border-bottom: 1px solid rgba(var(--ink), .12); overflow-wrap: anywhere; }
.chat li.post:last-child { border-bottom: 0; }
.chat li.letter { white-space: pre-wrap; overflow-wrap: anywhere; }
.chat li.letter.sending { opacity: .6; }
.chat li.letter.failed small { color: rgb(var(--warn)); opacity: 1; }
.chat li.letter small, .chat li.post small { display: block; margin-top: 3px; font-size: .86em; color: rgba(var(--ink), .55); }
.chat li.post.failed small { color: rgb(var(--warn)); }
.chat li.post.sending, .chat li.post.removing { opacity: .7; }
.chat li.post .post-remove { font: inherit; color: rgba(var(--ink), .8); text-decoration: underline; text-underline-offset: 3px; padding: 6px 2px; margin: -6px 0; pointer-events: auto; }
.chat li.post .post-remove:hover { color: rgb(var(--warn)); }
.chat[data-state="peek"] :is(header, form, .tells, .empty, .lead, .said) { display: none; }
.chat[data-state="peek"] ol { padding: 0; overflow: hidden; justify-items: end; }
.chat[data-state="peek"] li { padding: 7px 12px; border-radius: 12px 4px 4px 12px; border-right: 2px solid rgb(var(--accent)); max-width: 100%;
  background: rgba(var(--glass), .7); -webkit-backdrop-filter: blur(12px) saturate(1.25); backdrop-filter: blur(12px) saturate(1.25); animation: chat-in .22s ease-out both; }
.chat[data-state="peek"].going { opacity: 0; transition: opacity .6s; }
:host([data-presence="hidden"]) .chat { display: none; }
:host(:not([data-bar])) .chat { bottom: max(72px, env(safe-area-inset-bottom)); }

/* ---- the sheet: everything else, by section */
.sheet { position: absolute; left: 50%; bottom: calc(max(10px, env(safe-area-inset-bottom)) + 122px * var(--s)); transform: translateX(-50%);
  width: min(${SHEET_LOOK.sheet.narrow}px, calc(100vw - ${SHEET_LOOK.sheet.side}px)); max-height: min(${SHEET_LOOK.sheet.tall.narrowShare}vh, ${SHEET_LOOK.sheet.tall.narrow}px); display: flex; flex-direction: column; pointer-events: auto;
  border-radius: ${lengths(SHEET_LOOK.sheet.corners)}; overflow: hidden; }
.sheet[hidden] { display: none; }
/* One size on every tab: what a short tab leaves is here, above the foot. A tab that isn't up is measured in a box nobody sees. */
.sheet > .room { flex: 1 1 0; min-height: 0; }
/* It stands beside the sheet and not in it, as wide as the sheet is, so that tabs can be measured while the sheet is down. */
.measure { position: absolute; left: 0; top: 0; width: min(${SHEET_LOOK.sheet.narrow}px, calc(100vw - ${SHEET_LOOK.sheet.side}px)); border: 1px solid transparent; visibility: hidden; pointer-events: none; }
.measure > .rows { overflow: visible; }
/* Everything outside the sheet while it is up: a press there closes the menu, and is nothing else. */
.outside { position: absolute; inset: 0; pointer-events: auto; background: none; }
.outside[hidden] { display: none; }
/* Where there is room, at a desk, the menu is larger: more of a list at once, and rows side by side. */
@media (min-width: ${SHEET_LOOK.sheet.desk.width}px) and (min-height: ${SHEET_LOOK.sheet.desk.height}px) {
  .sheet { width: min(${SHEET_LOOK.sheet.wide}px, calc(100vw - ${SHEET_LOOK.sheet.deskSide}px)); max-height: min(${SHEET_LOOK.sheet.tall.deskShare}vh, ${SHEET_LOOK.sheet.tall.desk}px); }
  .measure { width: min(${SHEET_LOOK.sheet.wide}px, calc(100vw - ${SHEET_LOOK.sheet.deskSide}px)); }
  .rows { grid-template-columns: 1fr 1fr; align-content: start; }
  .rows > .person, .rows > .swatches, .rows > .tiles, .rows > .row.primary { grid-column: 1 / -1; }
  .rows > .person.thing { grid-template-columns: ${SHEET_LOOK.card.thing}px 1fr; grid-template-areas: "face about" "face acts"; grid-template-rows: auto 1fr; }
  .rows > .person.with-acts:not(.thing) { grid-template-columns: auto 1fr minmax(0, 46%); }
  .rows > .person.with-acts:not(.thing) > .acts { grid-column: 3; grid-row: 1 / span 2; }
  .rows > .tiles { grid-template-columns: repeat(auto-fill, minmax(${SHEET_LOOK.tiles.min}px, 1fr)); }
}
.sheet::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: ${SHEET_LOOK.sheet.top.line}px; pointer-events: none;
  background: linear-gradient(90deg, transparent, rgb(var(--accent)), transparent); box-shadow: 0 0 ${SHEET_LOOK.sheet.top.glow}px rgb(var(--accent)); }
.tabs { position: relative; display: flex; gap: ${SHEET_LOOK.tabs.gap}px; padding: ${lengths(SHEET_LOOK.tabs.pad)}; overflow-x: auto; scrollbar-width: none; }
.tabs::-webkit-scrollbar { display: none; }
/* There are more sections than fit: an arrow at the side they are on, over a fade, and it takes them there. */
.tabbar { position: relative; }
.tabbar .more { position: absolute; top: 2px; bottom: 0; width: ${SHEET_LOOK.tabs.more.width}px; display: grid; align-items: center; z-index: 1; font-size: 1.55em; line-height: 1;
  color: rgb(var(--accent)); text-shadow: 0 0 10px rgb(var(--accent)); }
.tabbar .more.left { left: 0; justify-items: start; padding-left: ${SHEET_LOOK.tabs.more.inset}px; border-radius: ${SHEET_LOOK.sheet.corners[0]}px 0 0 0; background: linear-gradient(90deg, rgb(var(--glass)) ${SHEET_LOOK.tabs.more.fade}%, rgba(var(--glass), 0)); }
.tabbar .more.right { right: 0; justify-items: end; padding-right: ${SHEET_LOOK.tabs.more.inset}px; border-radius: 0 ${SHEET_LOOK.sheet.corners[1]}px 0 0; background: linear-gradient(270deg, rgb(var(--glass)) ${SHEET_LOOK.tabs.more.fade}%, rgba(var(--glass), 0)); }
.tabbar .more[hidden] { display: none; }
.tabbar .more:hover { color: rgb(var(--ink)); }
.tab { display: flex; align-items: center; gap: ${SHEET_LOOK.tabs.tab.gap}px; padding: ${SHEET_LOOK.tabs.tab.pad[0]}px ${SHEET_LOOK.tabs.tab.pad[1]}px ${SHEET_LOOK.tabs.tab.pad[2]}px; border-radius: ${SHEET_LOOK.tabs.tab.corners}px ${SHEET_LOOK.tabs.tab.corners}px 0 0; color: rgba(var(--ink), ${alpha(SHEET_LOOK.tabs.tab.ink)}); border-bottom: ${SHEET_LOOK.tabs.tab.under}px solid transparent; white-space: nowrap; }
.tab:hover { color: rgb(var(--ink)); }
.tab[aria-selected="true"] { color: rgb(var(--accent)); background: rgba(var(--accent), ${alpha(SHEET_LOOK.tabs.tab.on)}); border-bottom-color: rgb(var(--accent)); }
/* Each row keeps its own height whatever room the list is given: when long words take room from the list's foot,
   the rows are scrolled out of sight there, and none is squeezed (a squeezed row moves every row under it). */
.rows { display: grid; gap: ${SHEET_LOOK.rows.gap}px; grid-auto-rows: max-content; padding: ${SHEET_LOOK.rows.pad}px; overflow-y: auto; border-top: 1px solid rgba(var(--accent), ${alpha(SHEET_LOOK.rows.line)});
  scrollbar-width: thin; scrollbar-color: rgba(var(--accent), .5) transparent; }
/* More of the list above or below what shows: that edge fades into the glass, as the tab strip's ends do. */
.rows.more-above { --above: ${SHEET_LOOK.rows.fade}px; }
.rows.more-below { --below: ${SHEET_LOOK.rows.fade}px; }
.rows.more-above, .rows.more-below {
  -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 var(--above, 0px), #000 calc(100% - var(--below, 0px)), transparent 100%);
  mask-image: linear-gradient(to bottom, transparent 0, #000 var(--above, 0px), #000 calc(100% - var(--below, 0px)), transparent 100%); }
/* A choice of colour is a row of small doorways, each lit in its own. */
.swatches { display: flex; flex-wrap: wrap; gap: ${SHEET_LOOK.swatches.gap[0]}px ${SHEET_LOOK.swatches.gap[1]}px; padding: ${lengths(SHEET_LOOK.swatches.pad)}; }
.swatch { width: ${SHEET_LOOK.swatch.width}px; display: grid; justify-items: center; gap: ${SHEET_LOOK.swatch.gap}px; font-size: ${alpha(SHEET_LOOK.swatch.text)}em; color: rgba(var(--ink), ${alpha(SHEET_LOOK.swatch.ink)}); }
.swatch i { width: ${SHEET_LOOK.swatch.arch[0]}px; height: ${SHEET_LOOK.swatch.arch[1]}px; border-radius: ${SHEET_LOOK.swatch.corners[0]}px ${SHEET_LOOK.swatch.corners[0]}px ${SHEET_LOOK.swatch.corners[1]}px ${SHEET_LOOK.swatch.corners[1]}px; background: linear-gradient(var(--c), color-mix(in srgb, var(--c) 30%, transparent)); border: 1px solid var(--c); transition: transform .15s, box-shadow .15s; }
.swatch u { width: ${SHEET_LOOK.swatch.sill[0]}px; height: ${SHEET_LOOK.swatch.sill[1]}px; margin-top: ${SHEET_LOOK.swatch.sillAt}px; border-radius: 1px; background: rgba(var(--ink), ${alpha(SHEET_LOOK.swatch.sillInk)}); }
.swatch:hover i { transform: translateY(-2px); }
.swatch[aria-pressed="true"] i { box-shadow: 0 0 16px var(--c); }
.swatch[aria-pressed="true"] u { background: var(--c); box-shadow: 0 0 10px var(--c); }
.swatch[aria-pressed="true"] { color: rgb(var(--ink)); }
/* Things with pictures of themselves, side by side: what is in a bag. Each is a small plinth the thing stands on. */
.tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(${SHEET_LOOK.tiles.narrowMin}px, 1fr)); gap: ${SHEET_LOOK.tiles.gap}px; padding: ${lengths(SHEET_LOOK.tiles.pad)}; }
.tile { display: grid; grid-template-rows: auto auto; justify-items: center; gap: ${SHEET_LOOK.tile.gap}px; padding: ${lengths(SHEET_LOOK.tile.pad)}; border-radius: ${SHEET_LOOK.tile.corners[0]}px ${SHEET_LOOK.tile.corners[0]}px ${SHEET_LOOK.tile.corners[1]}px ${SHEET_LOOK.tile.corners[1]}px; text-align: center;
  border: 1px solid rgba(var(--ink), ${alpha(SHEET_LOOK.row.edge)}); background: radial-gradient(120% 90% at 50% 100%, rgba(var(--accent), ${alpha(SHEET_LOOK.tile.glow)}), rgba(var(--ink), ${alpha(SHEET_LOOK.row.fill)}) 70%);
  font-size: ${alpha(SHEET_LOOK.tile.text)}em; line-height: ${SHEET_LOOK.tile.line}; color: rgba(var(--ink), ${alpha(SHEET_LOOK.tile.ink)}); transition: background .12s, border-color .12s, transform .12s; }
.tile .shown { width: 100%; aspect-ratio: 1; display: grid; place-items: center; font-weight: 700; font-size: ${SHEET_LOOK.tile.letter}em; color: rgba(var(--ink), .35); }
.tile canvas { width: 100%; height: 100%; display: block; }
.tile:hover { border-color: rgba(var(--accent), .7); transform: translateY(-2px); }
.tile[aria-pressed="true"] { border-color: rgb(var(--accent)); color: rgb(var(--ink)); box-shadow: 0 0 0 1px rgb(var(--accent)), 0 0 18px rgba(var(--accent), .35); }
.tile span { overflow-wrap: anywhere; }
/* A tile's mark, in its corner: the bag's says the thing is in your bag. Drawn in the accent, on the glass. */
.tile { position: relative; }
.tile .corner-mark { position: absolute; top: ${SHEET_LOOK.tile.mark.inset}px; right: ${SHEET_LOOK.tile.mark.inset}px; width: ${SHEET_LOOK.tile.mark.size}px; height: ${SHEET_LOOK.tile.mark.size}px; display: grid; place-items: center; border-radius: ${SHEET_LOOK.tile.mark.corners}px;
  background: rgba(var(--glass), ${alpha(SHEET_LOOK.tile.mark.glass)}); border: 1px solid rgba(var(--accent), ${alpha(SHEET_LOOK.tile.mark.edge)}); color: rgb(var(--accent)); }
.tile .corner-mark svg { width: ${SHEET_LOOK.tile.mark.icon}px; height: ${SHEET_LOOK.tile.mark.icon}px; }
/* Faint: not theirs yet. Greyed, and still pressable: it brightens under the pointer, as any tile does. */
.tile.faint { color: rgba(var(--ink), .55); background: rgba(var(--ink), .03); border-style: dashed; }
.tile.faint .shown { filter: grayscale(1); opacity: .5; }
.tile.faint:hover { color: rgba(var(--ink), .85); }
.tile.faint:hover .shown { opacity: .8; }
.row { display: flex; align-items: center; gap: ${SHEET_LOOK.row.gap}px; min-height: ${SHEET_LOOK.row.height}px; padding: ${SHEET_LOOK.row.pad[0]}px ${SHEET_LOOK.row.pad[1]}px; border-radius: ${SHEET_LOOK.row.corners}px; text-align: left;
  border: 1px solid rgba(var(--ink), ${alpha(SHEET_LOOK.row.edge)}); background: rgba(var(--ink), ${alpha(SHEET_LOOK.row.fill)}); transition: background .12s, border-color .12s; }
.row:hover { background: rgba(var(--accent), ${alpha(SHEET_LOOK.row.hoverFill)}); border-color: rgba(var(--accent), ${alpha(SHEET_LOOK.row.hoverEdge)}); }
/* A line is read and not pressed: no edge, no hover, nothing that looks like a button. Lit is the accent; dark is dim. */
.line { grid-column: 1 / -1; display: flex; align-items: flex-start; gap: ${SHEET_LOOK.line.gap}px; margin: 0; padding: ${SHEET_LOOK.line.pad[0]}px ${SHEET_LOOK.line.pad[1]}px; line-height: ${SHEET_LOOK.text.line}; color: rgba(var(--ink), ${alpha(SHEET_LOOK.line.dim)}); }
.line svg { flex: none; margin-top: ${SHEET_LOOK.line.iconAt}px; opacity: ${alpha(SHEET_LOOK.line.iconDim)}; }
.line.on { color: rgb(var(--ink)); }
.line.on svg { opacity: 1; color: rgb(var(--accent)); }
/* How far something is: a bar under the words, only to be seen. */
.line.far { flex-wrap: wrap; row-gap: ${SHEET_LOOK.far.gap}px; }
.line.far > span { flex: 1; min-width: 0; }
.line.far .track { flex: 0 0 100%; height: ${SHEET_LOOK.far.bar}px; border-radius: ${SHEET_LOOK.far.bar / 2}px; overflow: hidden; background: rgba(var(--ink), ${alpha(SHEET_LOOK.far.track)}); }
.line.far .track i { display: block; height: 100%; width: calc(var(--f, 0) * 100%); border-radius: inherit; background: rgb(var(--accent)); transition: width .3s ease-out; }
.line.far.unknown .track i { width: 30%; animation: loading-run 4s ease-in-out infinite; }
:host(:not(.moving)) .line.far.unknown .track i { width: 100%; border-radius: 0; opacity: ${SHEET_LOOK.far.still}; background: repeating-linear-gradient(90deg, rgb(var(--accent)) 0 ${SHEET_LOOK.far.dash[0]}px, transparent ${SHEET_LOOK.far.dash[0]}px ${SHEET_LOOK.far.dash[0] + SHEET_LOOK.far.dash[1]}px); }
/* The chat's pane and nothing else, for a world whose client has the menu. */
:host(.chat-only) :is(.corner, .id, .menu, .quiet, .as, .full, .says, .sheet, .clock, .low) { display: none !important; }
.row .grow { flex: 1; min-width: 0; }
.row .detail { display: block; margin-top: ${SHEET_LOOK.row.detailAt}px; font-size: ${alpha(SHEET_LOOK.row.detail)}em; line-height: ${SHEET_LOOK.text.line}; color: rgba(var(--ink), ${alpha(SHEET_LOOK.row.detailInk)}); }
/* A row typed into: a box and its button, and under them where what is typed goes. */
.field { grid-column: 1 / -1; display: grid; grid-template-columns: 1fr auto; gap: ${SHEET_LOOK.field.gap[0]}px ${SHEET_LOOK.field.gap[1]}px; margin: 0; padding: ${SHEET_LOOK.field.pad[0]}px ${SHEET_LOOK.field.pad[1]}px; border-radius: ${SHEET_LOOK.row.corners}px;
  border: 1px solid rgba(var(--ink), ${alpha(SHEET_LOOK.row.edge)}); background: rgba(var(--ink), ${alpha(SHEET_LOOK.row.fill)}); }
.field input { min-width: 0; min-height: ${SHEET_LOOK.field.box}px; padding: ${SHEET_LOOK.field.boxPad[0]}px ${SHEET_LOOK.field.boxPad[1]}px; border-radius: ${SHEET_LOOK.field.boxCorners}px; font: inherit; color: inherit;
  border: 1px solid rgba(var(--ink), ${alpha(SHEET_LOOK.field.boxEdge)}); background: rgba(var(--glass), ${alpha(SHEET_LOOK.field.boxGlass)}); }
.field input:focus-visible { outline: 2px solid rgb(var(--ink)); outline-offset: 2px; }
.field button { min-height: ${SHEET_LOOK.field.box}px; padding: ${SHEET_LOOK.field.buttonPad[0]}px ${SHEET_LOOK.field.buttonPad[1]}px; border-radius: ${SHEET_LOOK.field.boxCorners}px; border: 1px solid rgba(var(--accent), ${alpha(SHEET_LOOK.row.hoverEdge)}); background: rgba(var(--accent), ${alpha(SHEET_LOOK.row.hoverFill)}); }
.field .to { grid-column: 1 / -1; margin: 0; font-size: ${alpha(SHEET_LOOK.field.to)}em; color: rgba(var(--ink), ${alpha(SHEET_LOOK.field.toInk)}); }
/* A bar that is moved along: what it is of, the bar, and where it is in words. */
.slide { grid-column: 1 / -1; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: ${SHEET_LOOK.slide.gap[0]}px ${SHEET_LOOK.slide.gap[1]}px; margin: 0; padding: ${SHEET_LOOK.slide.pad[0]}px ${SHEET_LOOK.slide.pad[1]}px;
  border-radius: ${SHEET_LOOK.row.corners}px; border: 1px solid rgba(var(--ink), ${alpha(SHEET_LOOK.row.edge)}); background: rgba(var(--ink), ${alpha(SHEET_LOOK.row.fill)}); }
.slide.on { border-color: rgba(var(--accent), ${alpha(SHEET_LOOK.slide.onEdge)}); }
.slide.on svg { color: rgb(var(--accent)); }
.slide .name { min-width: 0; grid-column: 2 / -1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.slide input { grid-column: 1 / 3; width: 100%; min-height: ${SHEET_LOOK.slide.bar}px; margin: 0; accent-color: rgb(var(--accent)); }
.slide input:focus-visible { outline: 2px solid rgb(var(--ink)); outline-offset: 2px; }
.slide .time { font-size: ${alpha(SHEET_LOOK.slide.time)}em; color: rgba(var(--ink), ${alpha(SHEET_LOOK.slide.timeInk)}); white-space: nowrap; }
/* A row that takes a file: its button, and under it where the file goes. */
.takes { grid-column: 1 / -1; display: grid; gap: ${SHEET_LOOK.takes.gap}px; }
.takes .to { margin: 0; padding: 0 ${SHEET_LOOK.row.pad[1]}px; font-size: ${alpha(SHEET_LOOK.takes.to)}em; color: rgba(var(--ink), ${alpha(SHEET_LOOK.takes.toInk)}); }
.row .state { font-size: ${alpha(SHEET_LOOK.row.state)}em; color: rgba(var(--ink), ${alpha(SHEET_LOOK.row.stateInk)}); }
.row[aria-pressed="true"] { border-color: rgba(var(--accent), ${alpha(SHEET_LOOK.row.onEdge)}); }
.row[aria-pressed="true"] .state { color: rgb(var(--accent)); }
.row.warn { color: rgb(var(--warn)); }
/* A row that waits, or says what came of it (row-now.ts): in the row's own place, at the height it had. */
.now { --edge: var(--accent); }
.now.done { --edge: 79, 209, 139; }
.now.unknown { --edge: 255, 180, 84; }
.now.failed { --edge: var(--warn); }
.row.now { flex-wrap: wrap; padding-block: ${SHEET_LOOK.now.pad}px; }
.row.now, .row.now:hover { background: rgba(var(--ink), ${alpha(SHEET_LOOK.row.fill)}); border-color: rgba(var(--edge), ${alpha(SHEET_LOOK.row.hoverEdge)}); }
.row.now:is(.working, .no), .row.now:is(.working, .no):hover { border-color: rgba(var(--ink), ${alpha(SHEET_LOOK.row.edge)}); }
.now .grow { flex: 1 1 ${SHEET_LOOK.now.words}px; min-width: 0; font-weight: 400; }
.now .grow.two { font-weight: ${SHEET_LOOK.now.weight}; }
.now .grow small { display: block; font-size: ${alpha(SHEET_LOOK.row.detail)}em; font-weight: 400; color: rgba(var(--ink), ${alpha(SHEET_LOOK.row.detailInk)}); }
.now .does { display: flex; gap: ${SHEET_LOOK.now.button.gap}px; margin-left: auto; }
.now .does button { position: relative; min-height: ${SHEET_LOOK.now.button.height}px; padding: 0 ${SHEET_LOOK.now.button.padX}px; border-radius: ${SHEET_LOOK.now.button.corners}px; border: 1px solid rgba(var(--ink), ${alpha(SHEET_LOOK.foot.close.edge)}); background: rgba(var(--ink), ${alpha(SHEET_LOOK.row.fill)}); pointer-events: auto; }
.now .does button.main { background: rgba(var(--accent), ${alpha(SHEET_LOOK.row.primaryFill)}); border-color: rgba(var(--accent), ${alpha(SHEET_LOOK.row.primaryEdge)}); font-weight: ${SHEET_LOOK.row.primaryWeight}; }
.now .does button:not(:disabled):hover { border-color: rgba(var(--accent), ${alpha(SHEET_LOOK.row.hoverEdge)}); background: rgba(var(--accent), ${alpha(SHEET_LOOK.row.hoverFill)}); }
.row.waits { opacity: ${alpha(SHEET_LOOK.now.off)}; }
.now .does button:disabled { opacity: ${alpha(SHEET_LOOK.now.off)}; cursor: default; }
/* A finger's press just beside it is its own. */
.now .does button::after { content: ""; position: absolute; inset: -6px -3px; }
.now .stands { flex: none; box-sizing: border-box; width: ${alpha(SHEET_LOOK.text.icon)}em; height: ${alpha(SHEET_LOOK.text.icon)}em; display: grid; place-items: center; border-radius: 50%; border: 2px solid rgb(var(--edge)); color: rgb(var(--edge)); font-weight: 800; font-size: 1em; line-height: 1; }
.now .stands svg { width: 1.05em; height: 1.05em; stroke-width: 3; }
.now.done .stands { background: rgb(var(--edge)); color: rgb(var(--glass)); }
.now:is(.asking, .working) .stands { border-color: rgba(var(--ink), .25); border-top-color: rgb(var(--accent)); }
:host(.moving) .now:is(.asking, .working) .stands { animation: now-turns 1.1s linear infinite; }
@keyframes now-turns { to { rotate: 1turn; } }
.row.primary { background: rgba(var(--accent), ${alpha(SHEET_LOOK.row.primaryFill)}); border-color: rgba(var(--accent), ${alpha(SHEET_LOOK.row.primaryEdge)}); }
.row.primary .grow { font-weight: ${SHEET_LOOK.row.primaryWeight}; }
.row.primary .detail { font-weight: 400; }
/* Who a section is about: a face, a name, how they are known, and what they say of themselves, set apart as theirs. */
/* A person: the card at the head of a section. Its own name, so it is never taken for the card about what is pointed at. */
.person { display: grid; grid-template-columns: auto 1fr; gap: ${SHEET_LOOK.card.gap[0]}px ${SHEET_LOOK.card.gap[1]}px; align-items: center; padding: ${SHEET_LOOK.card.pad}px; border-radius: ${SHEET_LOOK.card.corners[0]}px ${SHEET_LOOK.card.corners[0]}px ${SHEET_LOOK.card.corners[1]}px ${SHEET_LOOK.card.corners[1]}px;
  border: 1px solid rgba(var(--accent), ${alpha(SHEET_LOOK.card.edge)}); background: rgba(var(--accent), ${alpha(SHEET_LOOK.card.fill)}); }
.person .face { grid-row: span 2; width: ${SHEET_LOOK.card.face}px; height: ${SHEET_LOOK.card.face}px; border-radius: 50%; display: grid; place-items: center; overflow: hidden;
  background: var(--c, rgba(var(--ink), .2)); color: rgb(var(--glass)); font-weight: 700; font-size: 1.5em; }
.person .face canvas { width: 100%; height: 100%; display: block; }
/* A card about a thing: the thing itself, large, on a lit plinth, where a person's card has a face. */
.person.with-acts > .acts { grid-column: 1 / -1; display: grid; gap: 8px; }
.person.thing { grid-template-columns: minmax(112px, 30%) 1fr; grid-template-areas: "face about" "acts acts"; align-items: start; gap: 10px 14px; }
.person.thing .about { grid-area: about; display: grid; gap: 5px; min-width: 0; align-content: start; }
.person.thing .about blockquote { margin: 3px 0 0; }
/* What to do with the thing: side by side where they fit, and one under another where they don't. */
.person.thing .acts { grid-area: acts; display: flex; flex-wrap: wrap; gap: 8px; align-items: stretch; align-content: start; min-width: 0; }
.person.thing .acts > .row { flex: 1 1 210px; min-width: 0; }
.person.thing .acts > .swatches { flex: 1 1 100%; }
.person.thing .face { grid-area: face; width: 100%; height: auto; aspect-ratio: 1; border-radius: 14px;
  background: radial-gradient(90% 70% at 50% 92%, rgba(var(--accent), .3), transparent 70%), rgba(var(--ink), .05); color: rgba(var(--ink), .4); }
.person h3 { margin: 0; font-size: ${SHEET_LOOK.card.title}em; font-weight: 650; display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 8px; overflow-wrap: anywhere; }
.person .tag { font-size: ${alpha(SHEET_LOOK.card.tag)}em; font-weight: 500; padding: 1px 8px; border-radius: 999px; border: 1px solid rgba(var(--ink), .3); color: rgba(var(--ink), .75); white-space: nowrap; }
.person .tag.proven { border-color: rgba(var(--accent), .8); color: rgb(var(--accent)); }
.person .keyline { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 8px; color: rgba(var(--ink), .7); font-size: ${alpha(SHEET_LOOK.card.keyline)}em; }
.person .keyline button { padding: 2px 10px; border-radius: 7px; border: 1px solid rgba(var(--ink), .25); color: rgb(var(--ink)); }
.person .keyline button:hover { border-color: rgb(var(--accent)); color: rgb(var(--accent)); }
.person blockquote { grid-column: 1 / -1; margin: ${SHEET_LOOK.card.quote}px 0 0; padding: 1px 0 1px 10px; border-left: 2px solid rgba(var(--accent), .6); overflow-wrap: anywhere; }
.person .now { grid-column: 1 / -1; margin: 5px 0 0; font-size: .9em; color: rgb(var(--accent)); }

/* A row or a key a world described, in a menu its client draws: a look of its own, apart from the client's (a broken
   edge and a lighter face), so that it is never taken for the client's, whatever its words. */
.row.world { border-left: 2px dashed rgba(var(--ink), .7); background: rgba(var(--ink), .04); }
.key.world .arch { outline: 1.5px dashed rgba(var(--ink), .7); outline-offset: -3px; }
.key.world .name { font-style: italic; }
.swatch.world, .tile.world { outline: 1px dashed rgba(var(--ink), .5); outline-offset: 1px; }
.person.world { border-left: 2px dashed rgba(var(--ink), .5); }
/* A world's part of a tab its client draws: the world's name over its rows, and before its words. */
.from { grid-column: 1 / -1; margin: ${SHEET_LOOK.from.top}px 0 0; padding: 0 ${SHEET_LOOK.from.padX}px; font-size: ${alpha(SHEET_LOOK.from.text)}em; font-weight: 650; letter-spacing: .04em; text-transform: uppercase; color: rgba(var(--ink), ${alpha(SHEET_LOOK.from.ink)}); }
.note.said { border-left-color: rgba(var(--ink), .3); }
.note.said b { color: rgba(var(--ink), .9); margin-right: .45em; }
.note { margin: 0; padding: ${lengths(SHEET_LOOK.note.pad)}; color: rgba(var(--ink), ${alpha(SHEET_LOOK.note.ink)}); border-left: 2px solid rgba(var(--accent), ${alpha(SHEET_LOOK.note.edge)}); margin-left: ${SHEET_LOOK.note.inset}px; font-size: ${alpha(SHEET_LOOK.note.text)}em; }
.note:empty { display: none; }
.foot { display: flex; justify-content: space-between; align-items: center; gap: ${SHEET_LOOK.foot.gap}px; padding: ${lengths(SHEET_LOOK.foot.pad)}; }
/* Keeping this tab on the bar: a quiet button, opposite Close. */
.pin-it { display: inline-flex; align-items: center; gap: ${SHEET_LOOK.foot.pin.gap}px; padding: ${SHEET_LOOK.foot.pin.pad[0]}px ${SHEET_LOOK.foot.pin.pad[1]}px; border-radius: ${SHEET_LOOK.foot.pin.corners}px; border: 1px solid rgba(var(--ink), ${alpha(SHEET_LOOK.foot.pin.edge)}); color: rgba(var(--ink), ${alpha(SHEET_LOOK.foot.pin.ink)}); font-size: ${alpha(SHEET_LOOK.foot.pin.text)}em; }
.pin-it svg { width: ${SHEET_LOOK.foot.pin.icon}px; height: ${SHEET_LOOK.foot.pin.icon}px; }
/* Its own display would otherwise show it while hidden; and with it away, Close stays where it was, at the right. */
.pin-it[hidden] { display: none; }
.foot .close { margin-left: auto; }
.pin-it:hover:not(:disabled), .pin-it:focus-visible { border-color: rgb(var(--accent)); color: rgb(var(--accent)); }
.pin-it[aria-pressed="true"] { border-color: rgba(var(--accent), .8); color: rgb(var(--accent)); background: rgba(var(--accent), .12); }
.pin-it:disabled { opacity: .5; cursor: default; }
.close { min-height: ${SHEET_LOOK.foot.close.height}px; padding: 0 ${SHEET_LOOK.foot.close.padX}px; border-radius: ${SHEET_LOOK.foot.close.corners}px; border: 1px solid rgba(var(--ink), ${alpha(SHEET_LOOK.foot.close.edge)}); }
.close:hover { border-color: rgb(var(--ink)); }

/* ---- the clock (ui/clock.ts): over the sheet's top right corner, or in its foot beside Close where nothing fits above.
   Read, never pressed: a press on it is a press on what is behind it. */
.clock { position: absolute; right: 0; bottom: 0; display: flex; align-items: baseline; gap: ${SHEET_LOOK.clock.between}px; padding: ${lengths(SHEET_LOOK.clock.pad)}; border-radius: ${SHEET_LOOK.clock.corners}px;
  white-space: nowrap; font-variant-numeric: tabular-nums; pointer-events: none; }
.clock[hidden] { display: none; }
.clock.no-room { visibility: hidden; }
:is(.clock, .clock-in) span { font-size: ${alpha(SHEET_LOOK.clock.day)}em; color: rgba(var(--ink), ${alpha(SHEET_LOOK.clock.dayInk)}); }
:is(.clock, .clock-in) b { font-size: ${alpha(SHEET_LOOK.clock.time)}em; line-height: ${SHEET_LOOK.clock.line}; font-weight: ${SHEET_LOOK.clock.weight}; }
/* In the foot, the date goes to a second line, out of sight, where there is room for the time alone: the time is laid
   first, at the right, and is never made narrower than it is. */
.clock-in { flex: 0 1 auto; min-width: min-content; margin-left: auto; display: flex; flex-flow: row-reverse wrap; justify-content: flex-start; align-content: flex-start; align-items: baseline; column-gap: ${SHEET_LOOK.clock.between}px;
  height: ${alpha(SHEET_LOOK.clock.inside * SHEET_LOOK.clock.line)}em; overflow: hidden; white-space: nowrap; font-variant-numeric: tabular-nums; pointer-events: none; }
.clock-in[hidden] { display: none; }
.clock-in b { order: -1; font-size: ${alpha(SHEET_LOOK.clock.inside)}em; }
.clock-in:not([hidden]) + .close { margin-left: 0; }

/* ---- the world's own tile, just left of the menu's (controls.worldMenu): the same glass tile, in the world's colour,
   whatever look the visitor chose. A picture of the world's own is drawn inside its frame, never in place of it; its
   place is the kit's, and no world moves it. */
.world-tile { --accent: var(--world); position: absolute; top: max(12px, env(safe-area-inset-top)); right: calc(max(12px, env(safe-area-inset-right)) + ${T.w + 8}px);
  pointer-events: auto; display: grid; place-items: center; width: ${T.w}px; height: ${T.h}px; padding: 0; border-radius: ${T.top}px ${T.top}px ${T.bottom}px ${T.bottom}px; }
.world-tile .face { display: grid; place-items: center; width: ${Math.round(T.w * 0.6)}px; height: ${Math.round(T.w * 0.6)}px; border-radius: 7px; overflow: hidden; color: rgb(var(--accent)); }
.world-tile .face svg { width: 78%; height: 78%; }
.world-tile .face canvas { width: 100%; height: 100%; display: block; }
.world-tile:hover, .world-tile[aria-expanded="true"] { border-color: rgb(var(--accent)); }
.world-tile[hidden] { display: none; }
.world-tile .hint { right: 0; }
/* The world's own menu in the sheet: the same sheet in the same place, in the world's colour. */
:is(.sheet, .clock).world { --accent: var(--world); }
/* The way to the other menu, at the head of the tabs: the arch in the world's menu, the world's tile in BitPortal's. */
.tab.switch { gap: 8px; }
.tab.switch .mark { width: ${Math.round(A.w * 0.62)}px; height: ${Math.round(A.h * 0.62)}px; border-radius: ${Math.round(A.top * 0.62)}px ${Math.round(A.top * 0.62)}px ${Math.round(A.bottom * 0.62)}px ${Math.round(A.bottom * 0.62)}px; }
.tab.switch .mark::after { display: none; }
.tab.switch.to-world { color: rgb(var(--world)); }
.tab.switch.to-world svg { color: rgb(var(--world)); }
.tab.switch + .tab { margin-left: 10px; }
/* BitPortal's menu, chosen, is drawn over everything: the world's own panels too. */
:host([data-over]) { z-index: 2147483647; }

/* ---- quiet: one mark in a corner, and everything else behind it. A world's HUD of its own may dim it, never hide it. */
.quiet { opacity: var(--mark-dim, 1); transition: opacity .2s; }
.quiet:hover, .quiet:focus-visible, .quiet[aria-expanded="true"] { opacity: 1; }
.quiet { position: absolute; pointer-events: auto; display: none; width: ${T.w}px; height: ${T.h}px; place-items: center; border-radius: ${T.top}px ${T.top}px ${T.bottom}px ${T.bottom}px; }
.quiet .mark { margin-bottom: ${T.h - A.h - 2 * A.y}px; }
.quiet:hover, .quiet[aria-expanded="true"] { border-color: rgb(var(--accent)); }
:host([data-presence="quiet"]) .quiet { display: grid; }
/* On a phone the mark floats by itself, smaller, with no tile behind it: a tap brings the HUD up. */
:host([data-touch]) .quiet { background: none; border-color: transparent; -webkit-backdrop-filter: none; backdrop-filter: none; scale: .72; }
:host([data-touch]) .quiet .mark { box-shadow: 0 0 ${MARK.glow * 1.6}px rgba(var(--accent), ${MARK.glowAlpha}), 0 0 1px rgba(0, 0, 0, .6); }
/* Quiet where the visitor plays by touch keeps the bar: there is no keyboard to keep for play, and nothing else to press for what it carries. */
:host([data-presence="quiet"][data-bar]) .bar { display: flex; }
:host([data-pad]) .bar { display: none !important; }
:host([data-presence="quiet"]) :is(.id, .menu, .world-tile, .bar, .target, .corner),
:host([data-presence="hidden"]) :is(.id, .menu, .world-tile, .bar, .target, .corner, .says, .loading) { display: none; }
:host([data-corner="top-left"]) .quiet { top: max(12px, env(safe-area-inset-top)); left: max(12px, env(safe-area-inset-left)); }
:host([data-corner="top-right"]) .quiet { top: max(12px, env(safe-area-inset-top)); right: max(12px, env(safe-area-inset-right)); }
:host([data-corner="bottom-left"]) .quiet { bottom: max(12px, env(safe-area-inset-bottom)); left: max(12px, env(safe-area-inset-left)); }
:host([data-corner="bottom-right"]) .quiet { bottom: max(12px, env(safe-area-inset-bottom)); right: max(12px, env(safe-area-inset-right)); }
/* With no hotbar under it, the sheet opens in the middle of the bottom edge, clear of the corners. */
:host(:not([data-bar])) .sheet, :host([data-bar-top]) .sheet { bottom: max(72px, env(safe-area-inset-bottom)); }
:host(:not([data-bar])) .says, :host([data-bar-top]) .says { bottom: max(72px, env(safe-area-inset-bottom)); }
/* A world's skin with the bar on top: the bar, what is pointed at and what is loading, along the top edge, under the
   world's name and the menu's mark where the screen is narrow. */
:host([data-bar-top]) .low { bottom: auto; top: max(10px, env(safe-area-inset-top)); flex-direction: column-reverse; }
@media (max-width: 760px) { :host([data-bar-top]) .low { top: calc(max(12px, env(safe-area-inset-top)) + 60px * var(--s)); }
  :host([data-bar-top]) .full[data-at="under"]:not([hidden]) ~ .low { top: calc(max(12px, env(safe-area-inset-top)) + ${2 * (T.h + 8) + 4}px); } }
/* A touch screen's stick and buttons up (touch-pad.ts): what is said stands over the stick, left of the buttons. */
:host([data-pad]) .says { bottom: calc(max(18px, env(safe-area-inset-bottom)) + 160px); max-width: min(calc(100vw - 150px), 360px); }
/* Keys the world has switched off aren't advertised. */
:host(.no-hotbar-keys) :is(.key .num, .row kbd) { display: none; }

/* Who they are signed in as, said once when it becomes so: top centre, just below what can be pressed there
   (ui/as-place.ts), in one place, and gone again. It can't be clicked, and what is under it can. */
.as { position: absolute; top: max(12px, env(safe-area-inset-top)); left: 50%; translate: -50% 0; display: flex; align-items: center; gap: 10px;
  padding: 6px 18px 6px 6px; border-radius: 999px; max-width: min(72vw, 380px); opacity: 0; visibility: hidden; pointer-events: none; }
.as.plain { padding-left: 18px; }
.as .face { flex: none; width: calc(36px * var(--s)); height: calc(36px * var(--s)); border-radius: 50%; display: grid; place-items: center; overflow: hidden;
  background: rgba(var(--accent), .16); color: rgb(var(--accent)); font-weight: 650; box-shadow: 0 0 0 2px rgba(var(--accent), .75); }
.as.plain .face { display: none; }
.as .face canvas { width: 100%; height: 100%; display: block; }
.as .who { min-width: 0; }
.as small { display: block; font-size: .8em; line-height: 1.15; color: rgba(var(--ink), .72); white-space: nowrap; }
.as b { display: block; font-weight: 650; font-size: 1.06em; line-height: 1.2; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.as.shown { opacity: 1; visibility: visible; }
/* It comes into focus where it stands and goes out the same way: nothing slides across the view. */
:host(.moving) .as { transform: scale(.9); filter: blur(8px); transition: opacity .4s ease, transform .5s cubic-bezier(.2, .8, .2, 1), filter .4s ease, visibility 0s linear .5s; }
:host(.moving) .as.shown { transform: none; filter: none; transition: opacity .4s ease, transform .5s cubic-bezier(.2, .8, .2, 1), filter .4s ease, visibility 0s; }
:host(.moving) .as.shown .face { animation: as-ring 1.2s ease-out .15s both; }
:host(.moving) .as.shown b { animation: as-name .5s ease-out .12s both; }
@keyframes as-ring { from { box-shadow: 0 0 0 2px rgba(var(--accent), .95), 0 0 0 0 rgba(var(--accent), .55); } to { box-shadow: 0 0 0 2px rgba(var(--accent), .75), 0 0 0 14px rgba(var(--accent), 0); } }
@keyframes as-name { from { opacity: 0; letter-spacing: .08em; } }
/* On a narrow screen the place's name and the menu take the top row: it stands just under them. */
@media (max-width: 760px) { .as { top: calc(max(12px, env(safe-area-inset-top)) + 60px * var(--s)); } }

/* ---- one moment of motion: things arrive. Nothing loops, but the light on a bar that can't say how far (.loading, .far). */
@keyframes say-in { from { opacity: 0; transform: translateX(-8px); } }
@keyframes chat-in { from { opacity: 0; transform: translateX(8px); } }
@keyframes rise { from { opacity: 0; transform: translateY(8px); } }
/* The menu's motion (the owner, 2026-11-24: "menu opens and closes as fine lines that fill in"; rows come in). Its
   outline first, as fine lines drawn out from the top, then the glass and what it holds; closed, the lines draw back.
   Nothing that can be pressed moves: motion is in how things are seen, never where they are, and all of it can be
   pressed from the first frame. A fraction of a second, and off with less motion (the rule below).
   Its words are seen from the first frame too: they brighten from three quarters seen (a row coming in within a part
   coming in is still over half), and never wait behind a delay. A page whose one thread stalls just as the menu opens
   (a world starting up behind it) keeps showing that first frame: it showed empty glass for up to 2 s while they
   faded in from nothing (BitPortal, 2026-12-16). */
@keyframes trace { from { clip-path: inset(0 50% 100% 50%); } 45% { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 0 0 0); } }
@keyframes trace-settle { to { opacity: 0; } }
@keyframes untrace { from { clip-path: inset(0 0 0 0); opacity: .9; } 55% { clip-path: inset(0 0 100% 0); } to { clip-path: inset(0 50% 100% 50%); opacity: 0; } }
@keyframes fill-in { from { background-color: transparent; } }
@keyframes hold-in { from { opacity: .75; } }
:host(.moving.arriving) .key { animation: rise .32s cubic-bezier(.2, .8, .2, 1) both; animation-delay: calc(var(--i) * 45ms + 120ms); }
:host(.moving.arriving) .id, :host(.moving.arriving) .menu { animation: rise .32s cubic-bezier(.2, .8, .2, 1) both; }
:host(.moving) .sheet:not([hidden]) { animation: fill-in .16s ease-out both; }
:host(.moving) :is(.sheet:not([hidden]) > :not(.room), .clock:not([hidden])) { animation: hold-in .16s ease-out both; }
:host(.moving) .sheet:not([hidden])::after { content: ""; position: absolute; inset: 0; border: 1px solid rgba(var(--accent), .9); border-radius: inherit; pointer-events: none;
  animation: trace .14s ease-out both, trace-settle .3s ease-out .14s both; }
/* Rows come in, when a tab is chosen or the menu comes up: by how they are seen, a few at a time, never where they are. */
:host(.moving) .rows.arriving > * { animation: hold-in .16s ease-out both; animation-delay: calc(min(var(--n, 0), 8) * 18ms); }
/* The lines left where the sheet was as it goes, drawing back: pressed through, and gone in a moment. */
.trace { position: fixed; pointer-events: none; display: none; border: 1px solid rgba(var(--accent), .9); border-radius: 22px 22px 12px 12px; }
:host(.moving) .trace.leaving { display: block; animation: untrace .16s ease-in both; }
:host(:not(.moving)) * { transition: none !important; animation: none !important; }

/* ---- a phone: the same things, closer together */
@media (max-width: 640px) {
  .id { max-width: calc(100vw - 86px); padding: 6px 10px 6px 8px; }
  /* The world's own tile beside the menu's: the name ends before it. */
  .id:has(~ .world-tile:not([hidden])) { max-width: calc(100vw - ${86 + T.w + 8}px); }
  .key .num { display: none; }
  .hotbar { gap: 4px; padding: 10px 8px 6px; }
  .bar .more { width: 26px; }
  .key { width: 54px; }
  .key .arch { width: 46px; height: 46px; border-radius: 23px 23px 6px 6px; }
  .key .sill { width: 50px; }
  .key .name { font-size: .76em; }
  .sheet { bottom: calc(max(10px, env(safe-area-inset-bottom)) + 108px * var(--s)); }
  .says { bottom: calc(max(10px, env(safe-area-inset-bottom)) + 116px * var(--s)); }
  /* The chat is across the bottom, over the hotbar's shoulder, and no taller than half the screen. */
  .chat { left: 8px; right: 8px; width: auto; top: auto; max-height: 46vh; bottom: calc(max(10px, env(safe-area-inset-bottom)) + 108px * var(--s)); }
  .chat[data-state="peek"] { max-height: 30vh; }
}
/* A keyboard on the glass covers the bottom of the page: the place to write stands on top of it. */
:host(.keys-up) .chat[data-state="open"] { top: auto; bottom: calc(var(--kb, 0px) + 8px); max-height: calc(100vh - var(--kb, 0px) - 24px); }
@media (hover: none) { kbd { display: none; } }
`);
function icon(name) {
  if (!name) return null;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", ICONS[name]);
  svg.append(path);
  return svg;
}
function el(tag, attrs = {}, ...children) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  for (const c of children) if (c) e.append(c);
  return e;
}
function mountMenu(port, opts = {}) {
  const controls = port;
  const host = document.createElement("nswp-hud");
  const chatOnly = opts.only === "chat";
  if (chatOnly) host.classList.add("chat-only");
  const root = host.attachShadow({ mode: "open" });
  const stopPresses = keepPresses(root);
  let style = "";
  let skinSheet = null;
  let skinStyle = null;
  try {
    const sheet2 = new CSSStyleSheet();
    sheet2.replaceSync(CSS);
    skinSheet = new CSSStyleSheet();
    root.adoptedStyleSheets = [sheet2, skinSheet];
  } catch {
    style = document.createElement("style");
    style.textContent = CSS;
    skinStyle = document.createElement("style");
  }
  let skinSaid = "";
  const drawSkin = (css) => {
    if (css === skinSaid) return;
    skinSaid = css;
    if (skinSheet) skinSheet.replaceSync(css);
    else if (skinStyle) skinStyle.textContent = css;
  };
  const title = el("b");
  const address = el("span", { class: "mono" });
  const id = el("div", { class: "id glass" }, el("span", { class: "mark", "aria-hidden": "true" }), el("div", {}, title, address));
  const barShown = (presence, pad = false) => !pad && presence === "full";
  const hint = () => el("span", { class: "hint", "aria-hidden": "true" }, "Menu, M");
  const backFace = () => el("span", { class: "back-face", "aria-hidden": "true" });
  const keyTag = () => el("kbd", { class: "num mono", "aria-hidden": "true" });
  const menu = el("button", { class: "menu glass", type: "button", "aria-label": "Menu", "aria-haspopup": "dialog", "aria-expanded": "false" }, el("span", { class: "mark", "aria-hidden": "true" }), backFace(), hint(), keyTag());
  const quiet = el("button", { class: "quiet glass", type: "button", "aria-label": "Menu", "aria-haspopup": "dialog", "aria-expanded": "false" }, el("span", { class: "mark", "aria-hidden": "true" }), backFace(), hint(), keyTag());
  const worldFace = el("span", { class: "face", "aria-hidden": "true" });
  const worldHint = el("span", { class: "hint", "aria-hidden": "true" });
  const worldTile = el("button", { class: "world-tile glass", type: "button", "aria-haspopup": "dialog", "aria-expanded": "false", hidden: "" }, worldFace, worldHint);
  const target = el("div", { class: "target glass", "aria-live": "polite" });
  const loadingWhat = el("span", { class: "what", "aria-live": "polite" });
  const loadingMuch = el("span", { class: "much" });
  const loadingFill = el("i", { class: "fill", "aria-hidden": "true" });
  const loadingLine = el("div", { class: "loading glass", hidden: "" }, loadingWhat, loadingMuch, loadingFill);
  const hotbar = el("nav", { class: "hotbar", "aria-label": "Controls" });
  const barBack = el("button", { class: "more left spent", type: "button", "aria-label": "Earlier keys", tabindex: "-1" }, "\u2039");
  const barOn = el("button", { class: "more right spent", type: "button", "aria-label": "More keys", tabindex: "-1" }, "\u203A");
  const bar = el("div", { class: "bar glass" }, barBack, hotbar, barOn);
  const says = el("div", { class: "says", role: "status" });
  let heldLeft = false;
  let saysPlace = "";
  let chatPlace = "";
  const asFace = el("span", { class: "face", "aria-hidden": "true" });
  const asLead = el("small");
  const asName = el("b");
  const asWho = el("div", { class: "as glass", role: "status" }, asFace, el("span", { class: "who" }, asLead, asName));
  const full = el("button", { class: "full glass", type: "button", "aria-label": fullscreenButton.label, hidden: "" }, icon("full"), el("span", {}, fullscreenButton.label));
  const FULL_GAP = 8;
  let fullAt = "middle";
  const placeFull = () => {
    if (full.hidden || !full.isConnected) return;
    const all = host.getBoundingClientRect();
    full.removeAttribute("data-at");
    const own = full.getBoundingClientRect();
    const tiles = [menu, worldTile, quiet].map((t) => t.getBoundingClientRect()).filter((t) => t.width > 0 && t.top < own.bottom && t.left > all.left + all.width / 2);
    const name = [id, quiet].map((t) => t.getBoundingClientRect()).filter((t) => t.width > 0 && t.top < own.bottom && t.left <= all.left + all.width / 2);
    const from = Math.max(all.left, ...name.map((t) => t.right));
    const to = Math.min(all.right, ...tiles.map((t) => t.left));
    fullAt = fullPlace({ from, to, left: own.left, right: own.right, tile: T.w, gap: FULL_GAP });
    if (fullAt === "middle") return void full.removeAttribute("title");
    full.dataset.at = fullAt;
    full.title = fullscreenButton.label;
    const edge = fullAt === "beside" ? to - FULL_GAP : Math.max(all.left, ...tiles.map((t) => t.right));
    full.style.setProperty("--full-right", `${Math.round(all.right - edge)}px`);
    if (open && fullAt === "under") full.hidden = true;
  };
  const tabs = el("div", { class: "tabs", role: "tablist" });
  tabs.addEventListener("click", (e) => {
    const b = e.target?.closest?.("button[data-tab]");
    const id2 = b?.dataset.tab;
    if (!b || id2 === void 0 || !tabs.contains(b)) return;
    wanted = null;
    section = id2;
    chose = true;
    draw();
    tabs.querySelector('[aria-selected="true"]')?.focus();
  });
  const tabsBack = el("button", { class: "more left", type: "button", "aria-label": "Earlier sections", hidden: "" }, "\u2039");
  const tabsOn = el("button", { class: "more right", type: "button", "aria-label": "More sections", hidden: "" }, "\u203A");
  const tabbar = el("div", { class: "tabbar" }, tabsBack, tabs, tabsOn);
  let tabsShowing = "";
  let cardShown = "";
  let tabStood = null;
  const openTab = () => tabs.querySelector('[aria-selected="true"]');
  const bringTab = (chosen) => {
    const clear = SHEET_LOOK.tabs.clear;
    const left = chosen.offsetLeft - clear;
    const right = chosen.offsetLeft + chosen.offsetWidth + clear - tabs.clientWidth;
    if (tabs.scrollLeft > left) tabs.scrollLeft = Math.max(0, left);
    else if (tabs.scrollLeft < right) tabs.scrollLeft = right;
  };
  const tendTabs = () => {
    const band = markTabs();
    const chosen = openTab();
    if (!chosen || !tabs.clientWidth) return;
    const at = { x: chosen.offsetLeft, w: chosen.offsetWidth };
    const stands = (band2) => ({
      id: chosen.dataset.tab ?? "",
      ...at,
      wide: tabs.clientWidth,
      at: tabs.scrollLeft,
      end: tabs.scrollLeft >= tabs.scrollWidth - tabs.clientWidth - 1,
      seen: wholeTabShown(at, tabs.scrollLeft, band2)
    });
    const now = stands(band);
    const away = tabMovedAway(tabStood, now);
    tabStood = now;
    if (!away) return;
    bringTab(chosen);
    tabStood = stands(markTabs());
  };
  const markTabs = () => {
    const most = tabs.scrollWidth - tabs.clientWidth;
    tabsBack.hidden = tabs.scrollLeft <= 6;
    tabsOn.hidden = most <= 6 || tabs.scrollLeft >= most - 6;
    const more = { left: !tabsBack.hidden, right: !tabsOn.hidden };
    if (!more.left && !more.right) {
      tabs.style.removeProperty("mask-image");
      tabs.style.removeProperty("-webkit-mask-image");
      return { from: 0, to: tabs.clientWidth };
    }
    const all = [...tabs.children].filter((c) => c instanceof HTMLElement && c.classList.contains("tab"));
    const band = wholeTabsBand(all.map((c) => ({ x: c.offsetLeft, w: c.offsetWidth })), tabs.scrollLeft, tabs.clientWidth, more, SHEET_LOOK.tabs.more.width);
    const mask = `linear-gradient(90deg, transparent ${band.from}px, #000 ${band.from}px, #000 ${band.to}px, transparent ${band.to}px)`;
    tabs.style.setProperty("mask-image", mask);
    tabs.style.setProperty("-webkit-mask-image", mask);
    return band;
  };
  const slideTabs = (by) => tabs.scrollBy({ left: by * Math.max(120, tabs.clientWidth * 0.6), behavior: controls.theme.motion ? "smooth" : "auto" });
  tabsBack.addEventListener("click", () => slideTabs(-1));
  tabsOn.addEventListener("click", () => slideTabs(1));
  tabs.addEventListener("scroll", tendTabs, { passive: true });
  const tabsWatch = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => tendTabs());
  tabsWatch?.observe(tabs);
  tabbar.addEventListener(
    "wheel",
    (e) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || tabs.scrollWidth <= tabs.clientWidth) return;
      e.preventDefault();
      tabs.scrollLeft += e.deltaY;
    },
    { passive: false }
  );
  const arrowsTake = () => bar.classList.contains("over") ? barBack.offsetWidth + barOn.offsetWidth : 0;
  const tendBar = () => {
    const over = hotbar.scrollWidth > hotbar.clientWidth + arrowsTake() + 1;
    if (bar.classList.contains("over") !== over) bar.classList.toggle("over", over);
    const most = hotbar.scrollWidth - hotbar.clientWidth;
    barBack.classList.toggle("spent", !over || hotbar.scrollLeft <= 6);
    barOn.classList.toggle("spent", !over || most <= 6 || hotbar.scrollLeft >= most - 6);
  };
  let sliding = 0;
  const stopSliding = () => {
    if (sliding) cancelAnimationFrame(sliding);
    sliding = 0;
  };
  const slideBar = (by) => {
    stopSliding();
    const from = hotbar.scrollLeft;
    const to = Math.max(0, Math.min(hotbar.scrollWidth - hotbar.clientWidth, from + by * Math.max(110, hotbar.clientWidth * 0.6)));
    if (!controls.theme.motion || typeof requestAnimationFrame !== "function") {
      hotbar.scrollLeft = to;
      return void tendBar();
    }
    const began = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - began) / 240);
      hotbar.scrollLeft = from + (to - from) * (1 - (1 - k) ** 3);
      sliding = k < 1 ? requestAnimationFrame(step) : 0;
      if (!sliding) tendBar();
    };
    sliding = requestAnimationFrame(step);
  };
  for (const type of ["pointerdown", "wheel", "touchstart"]) hotbar.addEventListener(type, stopSliding, { passive: true });
  barBack.addEventListener("click", () => slideBar(-1));
  barOn.addEventListener("click", () => slideBar(1));
  hotbar.addEventListener("scroll", tendBar, { passive: true });
  const barWatch = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => tendBar());
  barWatch?.observe(hotbar);
  bar.addEventListener(
    "wheel",
    (e) => {
      if (startingForm() === "desk" && !open && !chatOnly && !host.classList.contains("no-hotbar-keys")) return;
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX) || hotbar.scrollWidth <= hotbar.clientWidth) return;
      e.preventDefault();
      hotbar.scrollLeft += e.deltaY;
    },
    { passive: false }
  );
  let barLed = "";
  let barDrawn = "";
  const barFaces = /* @__PURE__ */ new WeakMap();
  const setAttr = (e, name, v) => {
    if (v === null) e.removeAttribute(name);
    else if (e.getAttribute(name) !== v) e.setAttribute(name, v);
  };
  const setText = (e, v) => {
    if (e && e.textContent !== v) e.textContent = v;
  };
  const patchKey = (b, s) => {
    const item = s.item;
    const pin = s.pin;
    if (!item && !pin) return;
    setAttr(b, "class", item ? `key ${item.tone}${item.kept ? " kept" : ""}${item.faint ? " faint" : ""}${item.world ? " world" : ""}` : "key pin normal");
    setAttr(b, "aria-label", item ? item.world ? `${item.label}, from ${item.world}` : item.label : `${pin.label}: a tab you keep on your bar`);
    setAttr(b, "data-press", item ? item.id : `pin ${pin.id}`);
    setAttr(b, "data-means", item ? item.label : pin.label);
    setAttr(b, "aria-pressed", item ? item.on === null ? null : String(item.on) : String(!!s.on));
    if (b.style.getPropertyValue("--i") !== String(s.at)) b.style.setProperty("--i", String(s.at));
    setText(b.querySelector(".name"), item ? item.short : pin.label);
    setText(b.querySelector("kbd"), item ? item.key : pin.key);
    const arch = b.querySelector(".arch");
    if (!arch) return;
    const picture = item?.kept ? item.picture?.() ?? null : null;
    const name = item ? item.icon ?? "door" : pin.icon ?? "menu";
    const drawnFrom = picture ? `picture ${markOf(picture)}` : `icon ${name}`;
    if (barFaces.get(arch) === drawnFrom) return;
    barFaces.set(arch, drawnFrom);
    let face = icon(name);
    if (picture) {
      const c = document.createElement("canvas");
      c.width = c.height = 96;
      try {
        c.getContext("2d")?.drawImage(picture, 0, 0, 96, 96);
        face = c;
      } catch {
      }
    }
    arch.replaceChildren(...face ? [face] : []);
  };
  const barKeys = keysKept(
    (s) => s.key,
    (key) => {
      if (key.startsWith("|")) return el("i", { class: "theirs", "aria-hidden": "true" });
      const b = el("button", { class: "key", type: "button" }, el("span", { class: "arch" }), el("span", { class: "sill" }), el("span", { class: "name" }), el("kbd", { class: "num mono" }));
      b.addEventListener("click", () => {
        const s = barKeys.now(key);
        if (s?.item) press(s.item);
        else if (s?.pin) openPin(s.pin.id);
      });
      return b;
    },
    (node, s) => patchKey(node, s)
  );
  const rows = el("div", { class: "rows" });
  const cue = () => {
    const more = scrollMore(rows.scrollTop, rows.clientHeight, rows.scrollHeight);
    rows.classList.toggle("more-above", more.above);
    rows.classList.toggle("more-below", more.below);
  };
  rows.addEventListener("scroll", cue, { passive: true });
  const rowsSized = typeof ResizeObserver === "function" ? new ResizeObserver(cue) : null;
  rowsSized?.observe(rows);
  const note = el("p", { class: "note" });
  const said = el("p", { class: "note said", hidden: "" });
  const close = el("button", { class: "close", type: "button" }, "Close");
  const pinWords = el("span");
  const pinIt = el("button", { class: "pin-it", type: "button", "aria-pressed": "false" }, icon("pin"), pinWords);
  const clockPlate = el("div", { class: "clock glass", hidden: "" }, el("span"), el("b"));
  const clockInFoot = el("div", { class: "clock-in", hidden: "" }, el("span"), el("b"));
  const foot = el("div", { class: "foot" }, pinIt, clockInFoot, close);
  const room = el("div", { class: "room", "aria-hidden": "true" });
  const measure = el("div", { class: "measure", "aria-hidden": "true", inert: "" });
  const sheet = el("section", { class: "sheet glass", role: "dialog", "aria-label": "Menu", hidden: "" }, tabbar, rows, note, said, room, foot);
  const chatTitle = el("b");
  const chatWhose = el("p", { class: "whose", hidden: "" });
  const tabRoom = el("button", { type: "button", class: "tab", role: "tab" }, "Room chat");
  const tabFeed = el("button", { type: "button", class: "tab", role: "tab" }, "My public feed");
  const tabLetters = el("button", { type: "button", class: "tab", role: "tab" }, "Private messages");
  const chatTabs = el("div", { class: "tabs2", role: "tablist" }, tabRoom, tabLetters, tabFeed);
  const feedLead = el("p", { class: "lead" });
  const feedSaid = el("p", { class: "said", role: "status" });
  const chatClose = el("button", { type: "button", "aria-label": "Put this away" }, icon("close"));
  const chatLines = el("ol", { "aria-live": "polite" });
  const ROOM_EMPTY = "Nobody has written anything yet. What is written here goes to the people in this room, and is kept nowhere.";
  const chatEmpty = el("p", { class: "empty" }, ROOM_EMPTY);
  const chatField = el("input", { type: "text", autocomplete: "off", enterkeyhint: "send", "aria-label": "Write to the room", placeholder: "Write to the room" });
  const chatHint = el("p", { class: "tells", role: "status" });
  const chatSend = el("button", { type: "submit" }, "Send");
  const chatForm = el("form", {}, chatField, chatSend);
  const chat = el("section", { class: "chat", tabindex: "-1", "aria-label": "Room chat", "data-state": "closed", "data-tab": "room" }, el("div", { class: "frame glass" }, chatWhose, el("header", {}, chatTitle, chatTabs, chatClose), feedLead, chatEmpty, chatLines, chatHint, feedSaid, chatForm));
  const outside = el("div", { class: "outside", "aria-hidden": "true", hidden: "" });
  const trace = el("div", { class: "trace", "aria-hidden": "true" });
  let rowsFor = "";
  let rowsOpen = false;
  let arrivingTimer = null;
  root.append(style, skinStyle ?? "", outside, trace, el("i", { class: "corner a", "aria-hidden": "true" }), el("i", { class: "corner b", "aria-hidden": "true" }), id, worldTile, menu, quiet, asWho, full, says, chat, clockPlate, sheet, measure, el("div", { class: "low" }, loadingLine, target, bar));
  (opts.parent ?? document.body).append(host);
  let open = false;
  let section = "";
  let up = false;
  let wholeView = null;
  const ofSheet = (v) => ({ ...v, sections: v.sections.filter((x) => controls.menuOf === "world" ? !!x.world : !x.world) });
  let worldDrawn = "";
  const drawWorldTile = (whole) => {
    const w = whole.world;
    host.style.setProperty("--world", rgb(w?.accent ?? whole.theme.accent));
    worldTile.hidden = !w || whole.presence === "hidden" || archSwaps(whole);
    worldTile.setAttribute("aria-expanded", String(open && controls.menuOf === "world"));
    menu.setAttribute("aria-expanded", String(open && controls.menuOf === "kit"));
    const back = backToGame(whole);
    for (const b of [menu, quiet]) {
      b.classList.toggle("back", back);
      b.setAttribute("aria-label", back && w ? `Back to ${w.name}` : "Menu");
      if (back && w) {
        const words = b.querySelector(".hint");
        if (words) words.textContent = `Back to ${w.name}`;
        const face2 = b.querySelector(".back-face");
        if (face2 && face2.getAttribute("data-icon") !== (w.icon ?? "list")) {
          face2.setAttribute("data-icon", w.icon ?? "list");
          face2.replaceChildren(...[icon(w.icon ?? "list")].filter((x) => !!x));
        }
      }
    }
    if (!w) return void (worldDrawn = "");
    const picture = w.picture?.() ?? null;
    const said2 = JSON.stringify([w.name, w.icon, w.press, picture ? markOf(picture) : 0]);
    if (said2 === worldDrawn) return;
    worldDrawn = said2;
    worldTile.setAttribute("aria-label", `${w.name}: this world's menu`);
    worldHint.textContent = w.name;
    let face = icon(w.icon ?? "list");
    if (picture) {
      const c = document.createElement("canvas");
      c.width = c.height = 96;
      try {
        c.getContext("2d")?.drawImage(picture, 0, 0, 96, 96);
        face = c;
      } catch {
      }
    }
    worldFace.replaceChildren(...face ? [face] : []);
  };
  const switchTab = (whole) => {
    const w = whole.world;
    if (!w || w.press || !w.tabs.length || archSwaps(whole)) return [];
    const toKit = controls.menuOf === "world";
    const b = el("button", { class: `tab switch ${toKit ? "to-kit" : "to-world"}`, type: "button", role: "tab", "aria-selected": "false", tabindex: "-1", "data-switch": "" }, toKit ? el("span", { class: "mark", "aria-hidden": "true" }) : icon(w.icon ?? "list"), toKit ? "BitPortal" : w.name);
    b.setAttribute("aria-label", toKit ? "BitPortal's menu" : `${w.name}: this world's menu`);
    b.addEventListener("click", () => toKit ? openKit() : openWorld());
    return [b];
  };
  const FOUND_ARCH = "nswp.hud.found-arch";
  const tellOfArch = () => {
    try {
      if (localStorage.getItem(FOUND_ARCH)) return;
      localStorage.setItem(FOUND_ARCH, "1");
    } catch {
    }
    controls.say("BitPortal's menu: the arch, or \u2190 then Enter.");
  };
  const backToGame = (whole) => archSwaps(whole) && open && controls.menuOf === "kit";
  const goBack = () => {
    if (up) stepOut();
    else setOpen(false);
  };
  const openWorld = (first = false) => {
    const w = controls.view().world;
    if (!w) return;
    if (w.press) {
      controls.pressWorld();
      return;
    }
    const was = controls.menuOf;
    controls.menuOf = "world";
    if (!open || was !== "world") {
      section = w.tabs[0] ?? "";
      chose = true;
    }
    if (open) draw();
    else setOpen(true);
    focusTab();
    if (first && !archSwaps(controls.view())) tellOfArch();
  };
  const openKit = () => {
    const was = controls.menuOf;
    controls.menuOf = "kit";
    if (was !== "kit") {
      chose = false;
      section = "";
    }
    if (open) {
      draw();
      focusTab();
    } else setOpen(true);
  };
  const focusTab = () => tabs.querySelector('[aria-selected="true"]')?.focus();
  const openFirst = () => {
    const w = controls.view().world;
    if (w) openWorld(true);
    else openKit();
  };
  const stepIn = (then = openFirst) => {
    if (up) return;
    up = true;
    try {
      if (document.pointerLockElement) document.exitPointerLock();
    } catch {
    }
    draw();
    then();
  };
  const stepOut = () => {
    if (!up) return;
    up = false;
    if (open) setOpen(false);
    draw();
  };
  const summon = (desk = false) => {
    if (up) return stepOut();
    if (desk && controls.view().world?.deskArch) {
      if (open) return setOpen(false);
      if (archSwaps(controls.view())) return stepIn(openKit);
      return openKit();
    }
    const v = controls.view();
    if (v.presence === "quiet" && (!archSwaps(v) || v.world?.press)) return stepIn();
    if (open) return setOpen(false);
    openFirst();
  };
  let toldTab = "";
  let chose = false;
  let drawn = "";
  const marks = /* @__PURE__ */ new WeakMap();
  let marked = 0;
  const markOf = (picture) => {
    if (!picture || typeof picture !== "object") return 0;
    let n = marks.get(picture);
    if (!n) marks.set(picture, n = ++marked);
    return n;
  };
  const kindsWords = (accept) => accept.length === 1 ? accept[0] === "image" ? "pictures" : "video" : "pictures and video";
  const fileRow = (item) => {
    const accept = item.accept ?? [];
    const picker = el("input", { type: "file", accept: accept.map((k) => `${k}/*`).join(","), hidden: "" });
    picker.addEventListener("cancel", () => picker.remove());
    picker.addEventListener("change", () => {
      const file = picker.files?.[0];
      picker.remove();
      if (!file) return;
      const kind = menuFileKind(file.type);
      if (!kind || !accept.includes(kind)) return controls.say(`Only ${kindsWords(accept)} can go here.`);
      if (file.size > MENU_LIMITS.file) return controls.say("That file is too large to hand over: 64 MB at most.");
      if (file.size < 1) return controls.say("That file is empty.");
      controls.run(item.id, void 0, file);
    });
    root.append(picker);
    picker.click();
    return true;
  };
  const press = (item) => item.kind === "file" ? fileRow(item) : controls.run(item.id);
  const copyRow = (item) => {
    const text = item.copy ?? "";
    void (text && navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject(new Error("nothing to copy with"))).then(
      () => controls.say("Copied."),
      () => controls.say(text ? `It couldn't be copied here. It is: ${text}`.slice(0, 200) : "There is nothing to copy.")
    );
    press(item);
  };
  const fields = /* @__PURE__ */ new Map();
  const typingNow = () => {
    let at = document.activeElement;
    while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement;
    return [...fields.values()].find((f) => f.input === at);
  };
  let measuringOnly = false;
  const kept = rowsKept();
  const keepRow = (item, make, also = "") => measuringOnly ? make() : kept.keep(JSON.stringify([item.kind, item.id, item.label, item.icon, item.on, item.tone, item.key, item.copy ?? "", item.accept ?? [], item.world ?? "", item.from ?? "", item.now ?? 0, item.waits ?? 0, also]), make);
  const rowTall = /* @__PURE__ */ new Map();
  let waitsFor = "";
  let nowPressed = false;
  const listHold = createListHold();
  rows.addEventListener("click", (e) => {
    if (!listHold.held) return;
    e.stopPropagation();
    e.preventDefault();
  }, { capture: true });
  const ALONE = /* @__PURE__ */ new Set(["button", "copy", "save", "file", "field"]);
  const stopSeen = controls.rowsNow?.seenBy((id2) => open && !host.hidden && !!controls.view().sections.find((s) => s.id === section)?.items.some((i) => i.id === id2 && ALONE.has(i.kind)));
  const signOf = (is, own) => is === "held" || is === "no" ? icon(own) : el("span", { class: "stands", "aria-hidden": "true" }, is === "done" ? icon("check") : is === "failed" ? "!" : is === "unknown" ? "?" : "");
  const nowParts = (id2, now, own) => {
    const sign = signOf(now.is, own);
    const does = now.buttons.map((button, n) => {
      const b = el("button", { type: "button", ...button.main && now.is !== "asking" ? { class: "main" } : {}, ...now.ready ? {} : { disabled: "" } }, button.label);
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        nowPressed = true;
        controls.rowsNow?.press(id2, n);
      });
      return b;
    });
    return [sign, el("span", { class: `grow${now.small ? " two" : ""}` }, now.words, now.small ? el("small", {}, now.small) : null), does.length ? el("span", { class: "does" }, ...does) : null];
  };
  let asksLine = null;
  let asksDrawn = "";
  const drawAsks = (waits, view) => {
    const at = view.sections.find((s) => s.id === section);
    const asks = waits && !(open && at?.items.some((i) => i.id === waits.row && ALONE.has(i.kind))) ? waits : null;
    const now = asks ? JSON.stringify(asks) : "";
    if (now === asksDrawn) return;
    asksDrawn = now;
    asksLine?.remove();
    asksLine = asks && el("div", { class: `say glass asks now ${asks.is}` }, ...nowParts(asks.row, asks, "key"));
    if (asksLine) says.prepend(asksLine);
    fitSays();
    keepSaysClear();
  };
  const drawField = (item, whose) => {
    if (measuringOnly) return el("form", { class: "field" }, el("input", { type: "text" }), el("button", { type: "submit" }, item.label), el("p", { class: "to" }, whose ? `What you type here goes to ${whose}.` : ""));
    let f = fields.get(item.id);
    if (!f) {
      const input = el("input", { type: "text", maxlength: String(MENU_LIMITS.field), autocomplete: "off", autocapitalize: "off", autocorrect: "off", spellcheck: "false", enterkeyhint: "done" });
      const button = el("button", { type: "submit" });
      const to = el("p", { class: "to" });
      const form = el("form", { class: "field" }, input, button, to);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value;
        if (!text.trim()) return;
        input.value = "";
        controls.run(item.id, text);
      });
      f = { form, input, button, to };
      fields.set(item.id, f);
    }
    f.input.setAttribute("aria-label", item.label);
    f.button.textContent = item.label;
    f.to.textContent = whose ? `What you type here goes to ${whose}.` : "";
    return f.form;
  };
  const clearFields = () => {
    for (const f of fields.values()) f.input.value = "";
    fields.clear();
    sliders.clear();
    if (looking) clearInterval(looking);
    looking = null;
  };
  const sliders = /* @__PURE__ */ new Map();
  let looking = null;
  const showSlider = (s) => {
    const max = s.item.slider?.max() ?? 0;
    s.range.max = String(Math.max(1, Math.floor(max)));
    s.range.disabled = !(max > 0);
    if (s.held) return;
    s.range.value = String(Math.floor(s.item.slider?.value() ?? 0));
    s.time.textContent = s.item.slider?.text?.() ?? "";
  };
  const drawSlider = (item) => {
    if (measuringOnly) return el("label", { class: item.on === true ? "slide on" : "slide" }, icon(item.icon), el("span", { class: "name" }, item.label), el("input", { type: "range", min: "0", step: "1", value: "0" }), el("span", { class: "time mono" }, "0:00 of 0:00"));
    let s = sliders.get(item.id);
    if (!s) {
      const range = el("input", { type: "range", min: "0", step: "1", value: "0" });
      const name = el("span", { class: "name" });
      const time = el("span", { class: "time mono" });
      const box2 = el("label", { class: "slide" }, icon(item.icon), name, range, time);
      const made = { box: box2, name, range, time, item, held: false };
      s = made;
      const letGo = () => made.held = false;
      range.addEventListener("pointerdown", () => made.held = true);
      range.addEventListener("input", () => made.held = true);
      range.addEventListener("change", () => {
        letGo();
        controls.run(made.item.id, range.value);
        setTimeout(() => showSlider(made), 150);
      });
      range.addEventListener("pointerup", () => setTimeout(letGo, 0));
      range.addEventListener("blur", letGo);
      sliders.set(item.id, s);
    }
    s.item = item;
    s.name.textContent = item.label;
    s.range.setAttribute("aria-label", item.label);
    s.box.classList.toggle("on", item.on === true);
    showSlider(s);
    looking ??= setInterval(() => {
      let seen = false;
      for (const each of sliders.values()) {
        if (!each.box.isConnected) continue;
        seen = true;
        showSlider(each);
      }
      if (!seen && looking) {
        clearInterval(looking);
        looking = null;
      }
    }, 500);
    return s.box;
  };
  const openPin = (id2) => {
    controls.signal("press");
    if (open && section === id2) setOpen(false);
    else setOpen(true, id2);
  };
  const drawCard = (card, acts = [], onlyMeasured = false) => {
    const face = card.sign ? el("span", { class: `face now ${card.sign}`, "aria-hidden": "true" }, card.sign === "ask" ? icon("key") : signOf(card.sign, null)) : el("span", { class: "face", "aria-hidden": "true" }, [...card.title][0]?.toUpperCase() ?? "");
    if (card.color) face.style.setProperty("--c", card.color);
    onlyMeasured ||= measuringOnly;
    const paint = onlyMeasured ? void 0 : card.draw;
    if (paint) {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 256;
      const g = canvas.getContext("2d");
      let had = false;
      const tick2 = () => {
        if (had && (!canvas.isConnected || sheet.hidden || !open)) return;
        const now2 = paint();
        if (now2 && g) {
          g.clearRect(0, 0, 256, 256);
          g.drawImage(now2, 0, 0, 256, 256);
          if (!had) face.replaceChildren(canvas);
          had = true;
        }
        if (canvas.isConnected || !had) requestAnimationFrame(tick2);
      };
      let tries = 0;
      const begin = () => {
        if (!face.isConnected && ++tries < 3) return void requestAnimationFrame(begin);
        tick2();
      };
      requestAnimationFrame(begin);
    }
    if (card.face && !card.draw && !onlyMeasured) {
      const from = card.face;
      const copy = document.createElement("canvas");
      copy.width = Math.max(1, Math.min(256, Math.round(from.width ?? 128)));
      copy.height = Math.max(1, Math.min(256, Math.round(from.height ?? 128)));
      try {
        copy.getContext("2d")?.drawImage(card.face, 0, 0, copy.width, copy.height);
        face.replaceChildren(copy);
      } catch {
      }
    }
    if (card.picture && !onlyMeasured) {
      void loadPicture(card.picture).then((drawn2) => {
        if (!drawn2 || !face.isConnected) return;
        const copy = document.createElement("canvas");
        copy.width = drawn2.width;
        copy.height = drawn2.height;
        copy.getContext("2d")?.drawImage(drawn2, 0, 0);
        face.replaceChildren(copy);
      });
    }
    const copyKey = card.copy ? el("button", { type: "button" }, "Copy key") : null;
    copyKey?.addEventListener("click", () => {
      void (navigator.clipboard?.writeText(card.copy) ?? Promise.reject(new Error("no clipboard"))).then(
        () => controls.say("The key is copied, in full."),
        () => controls.say(`The key: ${card.copy}`)
      );
    });
    const head = el("h3", {}, card.title, card.tag && el("span", { class: card.proven ? "tag proven" : "tag" }, card.tag));
    const key = el("div", { class: "keyline" }, el("span", { class: card.copy ? "mono" : "" }, card.sub), copyKey);
    const words = card.text && el("blockquote", {}, card.text);
    const now = card.now.length > 0 && el("p", { class: "now" }, card.now.join(", "));
    if (card.draw) {
      return el(
        "div",
        { class: `person thing${card.world ? " world" : ""}`, role: "group", "aria-label": card.world ? `About ${card.title}, from ${card.world}` : `About ${card.title}` },
        card.world ? el("p", { class: "from" }, card.world) : null,
        face,
        el("div", { class: "about" }, head, key, words, now),
        acts.length > 0 && el("div", { class: "acts" }, ...acts)
      );
    }
    return el("div", { class: `person${card.world ? " world" : ""}${acts.length ? " with-acts" : ""}`, role: "group", "aria-label": card.world ? `About ${card.title}, from ${card.world}` : `About ${card.title}` }, card.world ? el("p", { class: "from" }, card.world) : null, face, head, key, words, now, acts.length > 0 && el("div", { class: "acts" }, ...acts));
  };
  let chatState = "closed";
  let dockTab = "room";
  let chatDrawn = "";
  const box = createChatBox(signerKeyNow, controls);
  const sideUp = () => chatState === "open" ? dockTab : "room";
  const turnBox = () => {
    if (box.anotherTypist()) chatField.value = "";
    chatField.value = box.turn(readersOf(controls, sideUp()), chatField.value);
  };
  const readyNow = (side) => (side === "feed" ? controls.feed : side === "letters" ? controls.letters : controls.chat).view().ready;
  const turnedByItself = (gone) => {
    const writing = focused() === chatField;
    const had = !!chatField.value.trim();
    const other = box.anotherTypist();
    if (other) chatField.value = "";
    if (!other && gone === null && readersOf(controls, sideUp()) === box.for) return false;
    const side = sideUp();
    turnBox();
    if (!writing && !had) return true;
    const words = `${other ? "Who is signed in here has changed." : gone === "letters" ? "That conversation was closed." : gone === "feed" ? "Your feed was closed." : gone === "room" ? "You are no longer in that room." : side === "letters" ? "Another conversation is open now." : side === "feed" ? "Another feed is open now." : "This is another room now."}${had ? " What you were writing wasn't sent." : ""}`;
    if (chatState !== "open") controls.say(words);
    else {
      if (writing) chat.focus({ preventScroll: true });
      chatHint.textContent = words;
    }
    return true;
  };
  let putBack = "";
  let chatNewest = "";
  let peekTimer;
  let goingTimer;
  const PEEK_LINES = 4;
  const PEEK_MS = 9e3;
  const setChatState = (next) => {
    clearTimeout(peekTimer);
    clearTimeout(goingTimer);
    chat.classList.remove("going");
    chatState = next;
    if (next === "peek") {
      goingTimer = setTimeout(() => chat.classList.add("going"), PEEK_MS - 700);
      peekTimer = setTimeout(() => {
        if (chatState === "peek") setChatState("closed");
        draw();
      }, PEEK_MS);
    }
  };
  const drawChat = (view) => {
    const c = view.chat;
    const f = view.feed;
    const l = view.letters;
    const readyOf = (tab) => tab === "feed" ? f.ready : tab === "letters" ? l.ready : c.ready;
    const gone = chatState === "open" && !readyOf(dockTab) ? dockTab : null;
    if (gone) {
      const other = ["room", "letters", "feed"].find(readyOf);
      if (other) dockTab = other;
      else setChatState("closed");
    }
    if (chatState === "peek" && !c.ready) setChatState("closed");
    turnedByItself(gone);
    const newest = c.lines[c.lines.length - 1]?.key ?? "";
    if (c.ready && newest && newest !== chatNewest && chatState !== "open" && !c.lines[c.lines.length - 1].mine) setChatState("peek");
    chatNewest = newest;
    const showing = chatState === "open" ? dockTab : "room";
    if (chatOnly) {
      chatWhose.hidden = false;
      chatWhose.textContent = controls.view().title;
    }
    const now = JSON.stringify([chatState, showing, c.version, c.ready, f.version, f.ready, l.version, l.ready, l.suggestion, showing === "feed" ? [Math.floor(Date.now() / 6e4), f.lead] : showing === "letters" ? [Math.floor(Date.now() / 6e4), l.title] : 0]);
    if (now === chatDrawn) return;
    chatDrawn = now;
    chat.dataset.state = chatState;
    chat.dataset.tab = showing;
    chat.setAttribute("aria-label", showing === "feed" ? f.title : showing === "letters" ? l.title : "Room chat");
    const both = [c.ready, f.ready, l.ready].filter(Boolean).length > 1;
    chatTabs.hidden = !both;
    chatTitle.hidden = both;
    chatTitle.textContent = showing === "feed" ? f.title : showing === "letters" ? l.title : c.title;
    tabRoom.hidden = !c.ready;
    tabFeed.hidden = !f.ready;
    tabLetters.hidden = !l.ready;
    tabLetters.textContent = l.title;
    tabLetters.setAttribute("aria-selected", String(showing === "letters"));
    tabRoom.textContent = c.unread && showing !== "room" ? `Room chat: ${c.unread} new` : "Room chat";
    tabRoom.setAttribute("aria-selected", String(showing === "room"));
    tabFeed.setAttribute("aria-selected", String(showing === "feed"));
    feedLead.hidden = showing === "room";
    feedSaid.hidden = showing === "room";
    chatField.maxLength = showing === "feed" ? f.limit : showing === "letters" ? l.limit : c.limit;
    const words = showing === "feed" ? "Write a post" : showing === "letters" ? `Write to ${l.with}, privately` : "Write to the room";
    const suggestion = showing === "letters" ? l.suggestion : "";
    chatField.placeholder = suggestion || words;
    chatField.setAttribute("aria-label", suggestion ? `${words}. Suggested: ${suggestion}. Tab or Send sends it.` : words);
    chatSend.textContent = showing === "feed" ? "Send out a post" : "Send";
    if (showing === "feed") {
      feedLead.textContent = f.lead;
      feedSaid.textContent = f.said;
      if (f.unsent && f.unsent !== putBack && !chatField.value) chatField.value = f.unsent;
      putBack = f.unsent;
      const nowSec = Math.floor(Date.now() / 1e3);
      chatLines.replaceChildren(
        ...f.posts.map((p) => {
          const when = el("small", {}, p.state === "sending" ? "Sending\u2026" : p.state === "failed" ? "Not sent" : p.state === "removing" ? "Deleting\u2026" : ago(p.at, nowSec));
          if (f.removable && p.id && p.state === "out") {
            const remove = el("button", { type: "button", class: "post-remove" }, "Delete");
            remove.addEventListener("click", () => {
              const trouble = controls.feed.remove(p.key);
              if (trouble) controls.say(trouble);
            });
            when.append(" \xB7 ", remove);
          }
          return el("li", { class: `post ${p.state}` }, p.text, when);
        })
      );
      chatEmpty.textContent = f.loading ? "Fetching your posts\u2026" : "Nothing here yet. What you send out appears here, and on Nostr for anyone to read.";
      chatEmpty.hidden = f.posts.length > 0;
      chatLines.hidden = f.posts.length === 0;
      return;
    }
    if (showing === "letters") {
      feedLead.textContent = l.lead;
      feedSaid.textContent = l.said;
      const nowSec = Math.floor(Date.now() / 1e3);
      const wasAtEnd = chatLines.scrollHeight - chatLines.scrollTop - chatLines.clientHeight < 40;
      chatLines.replaceChildren(
        ...l.lines.map(
          (line) => el("li", { class: `letter ${line.mine ? "mine" : ""} ${line.state}` }, el("b", {}, line.mine ? "You" : line.who), " ", line.text, el("small", {}, line.state === "sending" ? "Sending\u2026" : line.state === "failed" ? "Not sent" : ago(line.at, nowSec)))
        )
      );
      chatEmpty.textContent = `Nothing yet. What you write here is for ${l.with} alone.`;
      chatEmpty.hidden = l.lines.length > 0;
      chatLines.hidden = l.lines.length === 0;
      if (wasAtEnd || l.lines[l.lines.length - 1]?.mine) chatLines.scrollTop = chatLines.scrollHeight;
      controls.letters.seen();
      return;
    }
    const lines = chatState === "peek" ? c.lines.slice(-PEEK_LINES) : c.lines;
    const atEnd = chatLines.scrollHeight - chatLines.scrollTop - chatLines.clientHeight < 40;
    const linked = (text) => chatParts(text).map((p) => {
      if (!p.link) return p.text;
      if (!c.follows) return el("span", { class: "link" }, p.text);
      const a = el("a", { class: "link", href: p.link, rel: "noreferrer" }, p.text);
      a.addEventListener("click", (e) => {
        e.preventDefault();
        controls.chat.follow(p.link);
      });
      return a;
    });
    chatLines.replaceChildren(
      ...lines.map((line) => {
        const li = el("li", { class: line.note ? "aside" : line.mine ? "mine" : "" }, !line.note && el("b", {}, line.mine ? "You" : line.who), line.note ? "" : " ", ...line.note ? [line.text] : linked(line.text));
        if (line.color && !line.mine) li.style.setProperty("--who", line.color);
        return li;
      })
    );
    chatEmpty.textContent = ROOM_EMPTY;
    chatEmpty.hidden = lines.length > 0;
    chatLines.hidden = lines.length === 0;
    if (chatState === "open" && (atEnd || lines[lines.length - 1]?.mine)) chatLines.scrollTop = chatLines.scrollHeight;
    if (chatState === "open") controls.chat.seen();
  };
  const setChatOpen = (next, tab) => {
    if (next) {
      const c = controls.chat.view();
      const f = controls.feed.view();
      const l = controls.letters.view();
      const want = tab ?? (chatState === "open" ? dockTab : c.ready ? "room" : l.ready ? "letters" : "feed");
      if (!(want === "feed" ? f.ready : want === "letters" ? l.ready : c.ready) || host.hidden || controls.view().presence === "hidden") return;
      const was = chatState === "open";
      if (was && want === dockTab) return;
      dockTab = want;
      if (was) turnBox();
      if (want === "feed") controls.feed.opened();
      chatHint.textContent = "";
      if (!was) {
        if (open) setOpen(false);
        chatCameFrom = focused();
        setChatState("open");
      }
      turnBox();
      draw();
      chatLines.scrollTop = want === "feed" ? 0 : chatLines.scrollHeight;
      chatField.focus({ preventScroll: true });
      controls.signal(want === "feed" ? "feedOpen" : "chatOpen");
      return;
    }
    if (chatState !== "open") return;
    setChatState("closed");
    turnBox();
    draw();
    controls.signal("chatClose");
    const back = chatCameFrom;
    chatCameFrom = null;
    if (back?.isConnected && back !== document.body && !chat.contains(back) && getComputedStyle(back).display !== "none") back.focus({ preventScroll: true });
    else focused()?.blur();
  };
  let chatCameFrom = null;
  chatClose.addEventListener("click", () => setChatOpen(false));
  tabRoom.addEventListener("click", () => setChatOpen(true, "room"));
  tabFeed.addEventListener("click", () => setChatOpen(true, "feed"));
  tabLetters.addEventListener("click", () => setChatOpen(true, "letters"));
  const boxStands = () => {
    if (readyNow(dockTab) && !turnedByItself(null)) return true;
    draw();
    return false;
  };
  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!boxStands()) return;
    const text = chatField.value;
    if (!text.trim() && dockTab === "letters" && controls.letters.view().suggestion) {
      chatHint.textContent = controls.letters.take() ?? "";
      return chatField.focus({ preventScroll: true });
    }
    if (!text.trim()) return focused() === chatField ? setChatOpen(false) : void 0;
    const trouble = dockTab === "feed" ? controls.feed.send(text) : dockTab === "letters" ? controls.letters.send(text) : controls.chat.send(text);
    chatHint.textContent = trouble ?? "";
    if (!trouble) chatField.value = "";
    if (!trouble && dockTab === "feed") putBack = "";
    if (!trouble && dockTab === "feed") chatLines.scrollTop = 0;
    chatField.focus({ preventScroll: true });
  });
  chatField.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Escape") {
      e.preventDefault();
      setChatOpen(false);
    }
    if (e.key === "Tab" && !e.shiftKey && !chatField.value.trim() && dockTab === "letters" && controls.letters.view().suggestion) {
      e.preventDefault();
      if (boxStands()) chatHint.textContent = controls.letters.take() ?? "";
    }
  });
  chat.addEventListener("keydown", (e) => {
    if (e.target !== chat) return;
    e.stopPropagation();
    if (e.key !== "Escape") return;
    e.preventDefault();
    setChatOpen(false);
  });
  chatField.addEventListener("keypress", (e) => e.stopPropagation());
  const vv = typeof visualViewport === "undefined" ? null : visualViewport;
  const onViewport = () => {
    if (!vv) return;
    const covered = Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop));
    host.classList.toggle("keys-up", covered > 80 && chatState === "open");
    host.style.setProperty("--kb", `${covered}px`);
  };
  vv?.addEventListener("resize", onViewport);
  vv?.addEventListener("scroll", onViewport);
  let asKey = null;
  let asPicture = "";
  let asTimer;
  const AS_SHOWN_MS = 5200;
  const sayWho = (card) => {
    const key = card ? card.copy || card.title : "";
    const first = asKey === null;
    const changed = key !== asKey;
    asKey = key;
    if (card) {
      asLead.textContent = "Signed in as";
      asName.textContent = card.title;
      if (changed || card.picture !== asPicture) {
        asPicture = card.picture;
        asFace.replaceChildren([...card.title][0]?.toUpperCase() ?? "");
        const want = card.picture;
        if (want) {
          void loadPicture(want).then((drawn2) => {
            if (!drawn2 || asPicture !== want) return;
            const copy = document.createElement("canvas");
            copy.width = drawn2.width;
            copy.height = drawn2.height;
            copy.getContext("2d")?.drawImage(drawn2, 0, 0);
            asFace.replaceChildren(copy);
          });
        }
      }
    }
    if (!changed || first && !card) return;
    if (!card) {
      asPicture = "";
      asLead.textContent = "Signed out";
      asName.textContent = "You are a guest here";
    }
    const words = card ? `Signed in as ${card.title}.` : "Signed out. You are a guest here.";
    const sayIt = () => queueMicrotask(() => controls.say(words));
    if (host.hidden) return sayIt();
    asWho.classList.toggle("plain", !card);
    asSaid = sayIt;
    asAt = Infinity;
    asDown = 0;
    asWho.style.marginTop = "";
    keepAsClear();
    if (!asSaid) return;
    asWho.classList.add("shown");
    asAt = performance.now();
    clearTimeout(asTimer);
    asTimer = setTimeout(asGone, AS_SHOWN_MS);
  };
  let asSaid = null;
  let asDown = 0;
  let asAt = Infinity;
  const AS_READ_MS = 1500;
  const asGone = () => {
    clearTimeout(asTimer);
    asSaid = null;
    asWho.classList.remove("shown");
  };
  function keepAsClear() {
    if (!asSaid) return;
    const all = host.getBoundingClientRect();
    const [w, h] = [asWho.offsetWidth, asWho.offsetHeight];
    const home = { x: all.left + asWho.offsetLeft - w / 2, y: all.top + asWho.offsetTop - asDown, w, h };
    const covers = [...pressedOnPage(host), ...viewCovers(["buttons", "card", "page"])];
    const down = asPlace({ ...home, y: home.y + asDown }, covers, { w: innerWidth, h: innerHeight });
    const toStand = down === null ? null : asDown + down;
    if (toStand === null || open && toStand > 0) {
      const say = asAt === Infinity || performance.now() - asAt < AS_READ_MS ? asSaid : () => {
      };
      asGone();
      asDown = 0;
      asWho.style.marginTop = "";
      return say();
    }
    if (toStand === asDown) return;
    asDown = toStand;
    asWho.style.marginTop = `${toStand}px`;
  }
  const measured = /* @__PURE__ */ new Map();
  let heldFor = "";
  let heldTall = 0;
  const tallOf = (r, n, w) => r.scrollHeight + (r.offsetHeight - r.clientHeight) + n.getBoundingClientRect().height + w.getBoundingClientRect().height;
  const placeOf = (wide) => `${wide}|${host.style.getPropertyValue("--s")}|`;
  const keyOf = (at, s) => `${at}${s.id}|${JSON.stringify([s.note ?? "", s.said ?? null, s.card ? [s.card.title, s.card.sub, s.card.text, s.card.now, !!s.card.draw, s.card.acts ?? []] : null, s.items.map((i) => [i.id, i.kind, i.label, i.short, i.on, i.from ?? "", i.tone])])}`;
  const measureTab = (s, layOut) => {
    let made;
    measuringOnly = true;
    try {
      made = layOut(s);
    } finally {
      measuringOnly = false;
    }
    const r = el("div", { class: "rows" }, ...made);
    r.hidden = !s.items.length && !s.card;
    const n = el("p", { class: "note" }, s.note ?? "");
    const w = el("p", { class: "note said" }, ...s.said ? [el("b", {}, s.said.from), s.said.note] : []);
    w.hidden = !s.said;
    measure.replaceChildren(r, n, w);
    return tallOf(r, n, w);
  };
  let lastView = null;
  let lastLayOut = null;
  let aheadWaiting = false;
  let lastInput = -Infinity;
  let downs = 0;
  const AHEAD_ROOM_MS = 5;
  const AHEAD_QUIET_MS = 500;
  const onInput = (e) => {
    if (e.type === "pointermove" && !e.buttons) return;
    lastInput = performance.now();
    if (e.type === "keydown" && !e.repeat) downs++;
    if (e.type === "keyup") downs = Math.max(0, downs - 1);
  };
  const INPUTS = ["keydown", "keyup", "pointerdown", "pointerup", "pointermove", "wheel"];
  for (const type of INPUTS) addEventListener(type, onInput, { capture: true, passive: true });
  const onBlurKeys = () => void (downs = 0);
  addEventListener("blur", onBlurKeys);
  const doing = () => downs > 0 || document.pointerLockElement !== null || performance.now() - lastInput < AHEAD_QUIET_MS;
  const idle = (fn) => {
    const ask = globalThis.requestIdleCallback;
    if (typeof ask === "function") ask((d) => fn(() => d.timeRemaining()));
    else setTimeout(() => fn(() => AHEAD_ROOM_MS + 1), 250);
  };
  const measureAhead = () => {
    if (aheadWaiting) return;
    aheadWaiting = true;
    idle((left) => {
      aheadWaiting = false;
      if (!lastView || !lastLayOut || !sheet.hidden || host.hidden) return;
      measure.style.width = "";
      const at = placeOf(Math.round(measure.getBoundingClientRect().width));
      const next = lastView.sections.find((s) => !measured.has(keyOf(at, s)));
      if (!next) return;
      if (doing() || left() < AHEAD_ROOM_MS) return void setTimeout(measureAhead, doing() ? AHEAD_QUIET_MS : 50);
      measured.set(keyOf(at, next), measureTab(next, lastLayOut));
      measure.replaceChildren();
      if (lastView.sections.some((s) => !measured.has(keyOf(at, s)))) measureAhead();
    });
  };
  const TOP_GAP = 10;
  const SHEET_LEAST = 240;
  const tucked = /* @__PURE__ */ new Set();
  const untuck = () => {
    for (const thing of tucked) thing.style.visibility = "";
    tucked.clear();
  };
  const roomFor = (across) => {
    untuck();
    sheet.style.maxHeight = "";
    const ruled = parseFloat(getComputedStyle(sheet).maxHeight);
    const all = host.getBoundingClientRect();
    const foot2 = all.bottom - parseFloat(getComputedStyle(sheet).bottom);
    const left = all.left + all.width / 2 - across / 2;
    const over = [];
    let lowest = -Infinity;
    for (const thing of [id, menu, quiet, asWho, full]) {
      let r = thing.getBoundingClientRect();
      if (thing === asWho && asDown) r = new DOMRect(r.x, r.y - asDown, r.width, r.height);
      if (!(r.width > 0 && r.height > 0) || r.right + TOP_GAP <= left || r.left - TOP_GAP >= left + across || r.top >= foot2) continue;
      over.push(thing);
      lowest = Math.max(lowest, r.bottom);
    }
    if (!over.length) return ruled;
    const room2 = foot2 - lowest - TOP_GAP;
    if (room2 >= SHEET_LEAST) return Math.min(ruled, room2);
    for (const thing of over) {
      thing.style.visibility = "hidden";
      tucked.add(thing);
    }
    return Math.min(ruled, Math.max(SHEET_LEAST, foot2 - all.top - TOP_GAP));
  };
  const roomUnderClock = (across) => {
    const all = host.getBoundingClientRect();
    const foot2 = all.bottom - parseFloat(getComputedStyle(sheet).bottom);
    const right = all.left + (all.width + across) / 2;
    const left = right - clockPlate.offsetWidth;
    let top = all.top + 4 - TOP_GAP;
    for (const thing of [id, menu, worldTile, quiet, asWho, full]) {
      const r = thing.getBoundingClientRect();
      const low = thing === asWho ? r.bottom - asDown : r.bottom;
      if (r.width > 0 && r.right + TOP_GAP > left && r.left - TOP_GAP < right && low < foot2) top = Math.max(top, low);
    }
    return foot2 - top - TOP_GAP - clockPlate.offsetHeight - SHEET_LOOK.clock.gap;
  };
  const standClock = () => {
    if (sheet.hidden || !clockPlate.isConnected) return;
    clockPlate.style.right = `${(host.clientWidth - sheet.offsetWidth) / 2}px`;
    clockPlate.style.bottom = `${parseFloat(getComputedStyle(sheet).bottom) + sheet.offsetHeight + SHEET_LOOK.clock.gap}px`;
  };
  const clockWatch = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(standClock);
  clockWatch?.observe(sheet);
  const clockNow = createClock();
  const sayClock = () => {
    const { day, time } = clockNow();
    for (const [span, b] of [clockPlate.children, clockInFoot.children]) setText(span, day), setText(b, time);
  };
  let stopClock = null;
  const tendClock = () => {
    clockPlate.hidden = !open;
    if (!open) return void (stopClock?.(), stopClock = null);
    clockPlate.classList.toggle("world", controls.menuOf === "world");
    sayClock();
    stopClock ??= onTheMinute(sayClock);
  };
  const sizeSheet = (view, layOut) => {
    lastView = view;
    lastLayOut = layOut;
    const scrolled = rows.scrollTop;
    sheet.style.height = "";
    says.classList.remove("one");
    if (sheet.hidden) {
      untuck();
      sheet.style.maxHeight = "";
      heldFor = "";
      heldTall = 0;
      measureAhead();
      return;
    }
    const inSheet = says.parentElement === sheet;
    if (inSheet) says.classList.add("one");
    const across = sheet.getBoundingClientRect().width;
    let tallest = roomFor(across);
    sheet.style.maxHeight = "none";
    const wide = Math.round(across);
    measure.style.width = `${across}px`;
    const here = tallOf(rows, note, said);
    let around = sheet.getBoundingClientRect().height - here;
    const at = placeOf(wide);
    let most = here;
    const still = /* @__PURE__ */ new Set();
    for (const s of view.sections) {
      const key = keyOf(at, s);
      still.add(key);
      if (s.id === section) {
        measured.set(key, here);
        continue;
      }
      let tall = measured.get(key);
      if (tall === void 0) {
        tall = measureTab(s, layOut);
        measured.set(key, tall);
      }
      most = Math.max(most, tall);
    }
    measure.replaceChildren();
    for (const key of [...measured.keys()]) if (!still.has(key)) measured.delete(key);
    const under = tucked.size ? 0 : roomUnderClock(across);
    const above = under >= Math.min(tallest, around + most, SHEET_LOOK.clock.keeps);
    if (above) tallest = Math.min(tallest, under);
    clockPlate.classList.toggle("no-room", !above);
    if (clockInFoot.hidden !== above) {
      clockInFoot.hidden = above;
      around = sheet.getBoundingClientRect().height - here;
    }
    sheet.style.maxHeight = `${tallest}px`;
    if (heldFor !== at) {
      heldFor = at;
      heldTall = 0;
    }
    heldTall = Math.max(heldTall, Math.ceil(around + most));
    sheet.style.height = `${heldTall}px`;
    if (inSheet) says.classList.remove("one");
    rows.scrollTop = scrolled;
    cue();
    standClock();
  };
  let resized = null;
  const onWindowSize = () => {
    if (sheet.hidden) return void measureAhead();
    sheet.style.height = "";
    sheet.style.maxHeight = "";
    untuck();
    heldFor = "";
    heldTall = 0;
    standClock();
    if (resized) clearTimeout(resized);
    resized = setTimeout(() => {
      resized = null;
      if (open && !sheet.hidden && lastView && lastLayOut) sizeSheet(lastView, lastLayOut);
    }, 120);
  };
  addEventListener("resize", onWindowSize);
  const topWatch = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(placeFull);
  for (const thing of [host, id, menu, worldTile, quiet]) topWatch?.observe(thing);
  const fitSays = () => {
    if (!sheet.hidden && heldTall > 0) return;
    sheet.style.height = "";
    if (says.parentElement !== sheet || sheet.hidden) return void says.classList.remove("one");
    says.classList.add("one");
    const size = sheet.getBoundingClientRect().height;
    const one = says.getBoundingClientRect().height;
    says.classList.remove("one");
    if (says.getBoundingClientRect().height > one + 0.5) sheet.style.height = `${size}px`;
  };
  const PRESS_MS = 1200;
  const DRAG_MS = 8e3;
  let pressedAt = -Infinity;
  let waitFor = PRESS_MS;
  let owed = false;
  const pressing = () => performance.now() - pressedAt < waitFor;
  const pressBegan = (e) => {
    const at = e.composedPath()[0];
    waitFor = at instanceof HTMLInputElement && at.type === "range" ? DRAG_MS : PRESS_MS;
    pressedAt = performance.now();
  };
  const pressOver = () => {
    if (pressedAt === -Infinity) return;
    pressedAt = -Infinity;
    if (!owed) return;
    owed = false;
    setTimeout(draw, 0);
  };
  const onSpace = (e) => void (e.key === " " && (e.type === "keyup" ? pressOver() : e.repeat || pressBegan(e)));
  root.addEventListener("pointerdown", pressBegan, true);
  root.addEventListener("keydown", onSpace, true);
  root.addEventListener("keyup", onSpace, true);
  const PRESS_ENDS = ["pointerup", "pointercancel", "blur"];
  for (const type of PRESS_ENDS) addEventListener(type, pressOver, true);
  document.addEventListener("visibilitychange", pressOver);
  const barStays = createBarStays();
  const vrMay = createVrMay(headsetBrowser(), navigator.xr);
  let lastPress = -Infinity;
  let stayFrame = 0;
  let stayAt = 0;
  const stayOn = (now) => {
    stayFrame = 0;
    const ms = stayAt ? now - stayAt : 0;
    stayAt = now;
    const coming = nearing(pointerAt, bar.getBoundingClientRect());
    if (barStays.frame(ms, coming || bar.matches(":hover"))) draw();
    if (barStays.staying) stayFrame = requestAnimationFrame(stayOn);
    else stayAt = 0;
  };
  const onAnyPress = (e) => {
    lastPress = performance.now();
    if (e.type === "pointerdown" && !e.composedPath().includes(host) && barStays.pressedWorld()) draw();
  };
  const nearing = createNearing();
  let pointerAt = null;
  const onPointerAt = (e) => {
    if (e.pointerType !== "touch") pointerAt = { x: e.clientX, y: e.clientY };
  };
  addEventListener("pointermove", onPointerAt, { capture: true, passive: true });
  const PRESSES = ["pointerdown", "keydown"];
  for (const type of PRESSES) addEventListener(type, onAnyPress, { capture: true, passive: true });
  const draw = () => {
    if (pressing()) return void (owed = true);
    owed = false;
    const whole = controls.view();
    wholeView = whole;
    if (!whole.world && controls.menuOf === "world") controls.menuOf = "kit";
    const view = ofSheet(whole);
    if (up && view.presence !== "quiet") up = false;
    if (up) view.presence = "full";
    else if (barStays.drawn(view.presence === "full", view.presence === "quiet" && view.hud !== "own" ? performance.now() - lastPress : 0, vrMay(view.hotbar.some((i) => i.id === "vr"))) && view.presence === "quiet") {
      view.presence = "full";
      if (!stayFrame) stayFrame = requestAnimationFrame(stayOn);
    }
    const t = view.theme;
    host.style.setProperty("--accent", rgb(t.accent));
    host.style.setProperty("--ink", rgb(t.ink));
    host.style.setProperty("--glass", rgb(t.glass));
    host.style.setProperty("--warn", rgb(t.warn));
    host.style.setProperty("--s", String(Math.round(t.scale * (view.looks.whole.size ?? 1) * 1e3) / 1e3));
    drawSkin(skinCss(view.looks, t));
    host.toggleAttribute("data-bar-top", view.barTop);
    host.style.setProperty("--mark-dim", String(view.hud === "own" ? view.skin.mark.dim : 1));
    host.dataset.hud = view.hud;
    host.classList.toggle("moving", t.motion);
    host.dataset.presence = view.presence;
    host.toggleAttribute("data-up", up);
    host.toggleAttribute("data-touch", startingForm() === "touch");
    host.toggleAttribute("data-over", open && controls.menuOf === "kit");
    drawWorldTile(whole);
    sheet.classList.toggle("world", controls.menuOf === "world");
    host.toggleAttribute("data-bar", view.hud !== "own" && barShown(view.presence, view.pad));
    host.toggleAttribute("data-pad", view.pad);
    host.dataset.corner = view.corner;
    if (heldLeft !== (view.heldSide === "left")) {
      heldLeft = view.heldSide === "left";
      keepSaysClear();
    }
    host.classList.toggle("no-menu-key", view.keys.menu === null);
    host.classList.toggle("no-hotbar-keys", !view.keys.hotbar);
    const hintWords = up ? "BitPortal's menu. ~ puts it all away" : view.keys.menu ? `Menu, ${view.keys.menu.toUpperCase()}` : "Menu";
    const quietWords = "Menu, ~";
    for (const [b, w] of [[menu, hintWords], [quiet, quietWords]]) {
      const words = b.querySelector(".hint");
      if (!b.classList.contains("back") && words && words.textContent !== w) words.textContent = w;
    }
    const byKey = menuKeySaid(view, { mouse: view.mouse === true || pageHoldsMouse(), open, up });
    for (const [b, k] of [[menu, byKey.menu], [quiet, byKey.quiet]]) setText(b.querySelector(".num"), k);
    setText(title, view.title);
    setText(address, view.address);
    const you = whole.sections.find((section2) => section2.id === "you")?.card ?? null;
    sayWho(you && you.copy && you.tag !== "Guest" ? you : null);
    const noFull = view.presence === "quiet" && !whole.world?.press && archSwaps(whole) || !fullscreenButton.shown() || view.presence === "hidden" || asWho.classList.contains("shown");
    if (full.hidden && !noFull) {
      full.hidden = false;
      placeFull();
    }
    full.hidden = noFull || open && fullAt === "under";
    const loads = view.loading;
    loadingLine.hidden = !loads || open;
    if (loads) {
      loadingWhat.textContent = loads.words || "Still loading";
      loadingMuch.textContent = loads.fraction === null ? "" : `${Math.floor(loads.fraction * 100)}%`;
      loadingLine.classList.toggle("unknown", loads.fraction === null);
      loadingFill.style.setProperty("--f", String(loads.fraction ?? 0));
    }
    target.hidden = open;
    const shown = [view.target, ...view.detail].join("\n");
    if (target.dataset.shown !== shown) {
      target.dataset.shown = shown;
      target.classList.toggle("card", view.detail.length > 0);
      if (view.detail.length) target.replaceChildren(el("b", {}, view.target), ...view.detail.map((line) => el("span", {}, line)));
      else target.textContent = view.target;
    }
    drawChat(view);
    if (wanted) {
      if (!open || performance.now() > wanted.until) wanted = null;
      else if (view.sections.some((s) => s.id === wanted.id)) {
        section = wanted.id;
        chose = true;
        wanted = null;
      }
    }
    if (!view.sections.some((s) => s.id === section)) section = view.sections[0]?.id ?? "";
    if (open && section !== toldTab) {
      toldTab = section;
      controls.signal("menuTab");
    } else if (!open) toldTab = "";
    if (chatOnly || host.hidden) {
      drawn = "";
      return;
    }
    const inSight = open ? view.sections.find((s) => s.id === section) : void 0;
    const pictured = inSight ? [inSight.card?.face ? markOf(inSight.card.face) : 0, ...inSight.items.map((i) => i.picture ? markOf(i.picture()) : 0)] : [];
    const now = JSON.stringify([view.hotbar, view.pins, view.pinsFull, view.sections, section, open, view.presence, pictured, controls.menuOf, whole.world?.name ?? "", whole.world?.tabs ?? []]);
    drawAsks(whole.asks ?? null, view);
    if (now === drawn) return;
    drawn = now;
    const here = view.sections.find((s) => s.id === section);
    pinIt.hidden = !here || !barShown(view.presence, view.pad);
    pinIt.setAttribute("aria-pressed", String(!!here?.pinned));
    pinIt.disabled = !here?.pinned && view.pinsFull;
    pinWords.textContent = here?.pinned ? "On your bar. Take it off" : view.pinsFull ? "Your bar is full" : "Keep this tab on your bar";
    pinIt.title = here?.pinned ? "" : view.pinsFull ? "Take a tab off your bar to keep another on it." : "It stays on your bar in every world that has this tab.";
    const barNow = JSON.stringify([view.hotbar, view.pins, open ? section : "", view.hotbar.map((i) => i.kept && i.picture ? markOf(i.picture()) : 0)]);
    if (barNow !== barDrawn) {
      barDrawn = barNow;
      const firstKept = view.hotbar.findIndex((i) => i.kept);
      const firstWorld = view.hotbar.findIndex((i) => !!i.world && !i.kept);
      const slots = [];
      view.hotbar.forEach((item, i) => {
        if (i === firstWorld && i > 0) slots.push({ key: "|world", at: i });
        else if (i === firstKept && i > 0) slots.push({ key: "|kept", at: i });
        slots.push({ key: `key ${item.id}`, at: i, item });
      });
      if (view.pins.length && view.hotbar.length) slots.push({ key: "|pins", at: view.hotbar.length });
      view.pins.forEach((pin, i) => slots.push({ key: `pin ${pin.id}`, at: view.hotbar.length + i, pin, on: open && section === pin.id }));
      barKeys.lay(hotbar, slots);
      if (choice && !barKeys.holds(choice)) clearChoice();
      bar.hidden = view.hotbar.length === 0 && view.pins.length === 0;
      const led = view.hotbar[0]?.id ?? "";
      if (led !== barLed && led) {
        stopSliding();
        hotbar.scrollLeft = 0;
      }
      barLed = led;
      barWatch?.disconnect();
      barWatch?.observe(hotbar);
      for (const k of hotbar.children) barWatch?.observe(k);
      requestAnimationFrame(tendBar);
    }
    tabs.replaceChildren(
      ...switchTab(whole),
      ...view.sections.map((s) => {
        return el("button", { class: "tab", type: "button", role: "tab", "data-tab": s.id, "data-press": `tab ${s.id}`, "aria-selected": String(s.id === section), tabindex: s.id === section ? "0" : "-1" }, icon(s.icon), s.label);
      })
    );
    const showing = open ? section : "";
    const bring = showing !== tabsShowing;
    tabsShowing = showing;
    requestAnimationFrame(() => {
      const chosen = openTab();
      if (bring && open && chosen) bringTab(chosen);
      tendTabs();
    });
    const current = view.sections.find((s) => s.id === section);
    const drawSwatch = (item) => {
      const b = el("button", { "data-press": item.id, "data-means": item.label, class: `swatch${item.world ? " world" : ""}`, type: "button", "aria-label": item.world ? `${item.label}, from ${item.world}` : item.label, "aria-pressed": String(item.on === true) }, el("i"), el("u"), item.label);
      b.style.setProperty("--c", item.color);
      b.addEventListener("click", () => press(item));
      return b;
    };
    const drawTile = (item) => {
      const shown2 = el("span", { class: "shown", "aria-hidden": "true" }, [...item.short][0]?.toUpperCase() ?? "");
      const picture = measuringOnly ? null : item.picture?.();
      if (picture) {
        const canvas = document.createElement("canvas");
        canvas.width = canvas.height = 192;
        canvas.getContext("2d")?.drawImage(picture, 0, 0, 192, 192);
        shown2.replaceChildren(canvas);
      }
      const b = el(
        "button",
        { "data-press": item.id, "data-means": item.label, class: `tile${item.faint ? " faint" : ""}${item.world ? " world" : ""}`, type: "button", "aria-label": item.world ? `${item.label}, from ${item.world}` : item.label, "aria-pressed": String(item.on === true) },
        shown2,
        el("span", {}, item.label),
        ...item.mark ? [el("i", { class: "corner-mark", "aria-hidden": "true" }, icon(item.mark))] : []
      );
      b.addEventListener("click", () => press(item));
      return b;
    };
    const drawNow = (item, now2) => {
      const b = el("div", { class: `row now ${now2.is}${item.world ? " world" : ""}`, role: "group", tabindex: "-1", "data-row": item.id, "aria-label": item.world ? `${item.label}, from ${item.world}` : item.label }, ...nowParts(item.id, now2, item.icon));
      const was = measuringOnly ? null : [...rows.querySelectorAll("[data-row]")].find((r) => r.dataset.row === item.id && !r.classList.contains("now"));
      if (was) rowTall.set(item.id, was.offsetHeight);
      const tall = rowTall.get(item.id);
      if (tall) b.style.minHeight = `${tall}px`;
      return b;
    };
    const drawRow = (item) => {
      const b = el(
        "button",
        // A world's row says whose it is to someone who can't see its look.
        { "data-row": item.id, "data-press": item.id, "data-means": item.label, class: `row ${item.tone}${item.waits ? " waits" : ""}${item.world ? " world" : ""}`, type: "button", ...item.waits ? { "aria-disabled": "true" } : {}, ...item.world ? { "aria-label": `${item.label}, from ${item.world}` } : {}, ...item.on === null ? {} : { "aria-pressed": String(item.on) } },
        icon(item.icon),
        el("span", { class: "grow" }, item.label, item.detail ? el("small", { class: "detail" }, item.detail) : null),
        item.on !== null && el("span", { class: "state" }, item.on ? "On" : "Off"),
        item.key ? el("kbd", { class: "mono" }, item.key) : null
      );
      b.addEventListener("click", () => item.kind === "copy" ? copyRow(item) : press(item));
      return b;
    };
    const drawFile = (item, whose) => el("div", { class: "takes" }, drawRow(item), whose ? el("p", { class: "to" }, `The file you choose goes to ${whose}.`) : null);
    const drawLine = (item) => el("p", { class: `line ${item.on ? "on" : "off"}` }, icon(item.icon), el("span", {}, item.label));
    const drawFar = (item, at2) => {
      const make = () => el("div", { class: "line", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": "100" }, icon(item.icon), el("span"), el("div", { class: "track" }, el("i")));
      const row = measuringOnly ? make() : kept.keep(JSON.stringify(["far", item.id, item.icon]), make);
      row.className = `line far ${item.on ? "on" : "off"}${at2 === null ? " unknown" : ""}`;
      row.setAttribute("aria-label", item.label);
      if (at2 === null) row.removeAttribute("aria-valuenow");
      else row.setAttribute("aria-valuenow", String(Math.round(at2 * 100)));
      row.style.setProperty("--f", String(at2 ?? 0));
      const words = row.querySelector("span");
      if (words.textContent !== item.label) words.textContent = item.label;
      return row;
    };
    const lay = (items) => {
      const laid2 = [];
      let run = null;
      let whose = "";
      for (const item of items) {
        if ((item.from ?? "") !== whose) {
          whose = item.from ?? "";
          run = null;
          if (whose) laid2.push(el("p", { class: "from" }, whose));
        }
        const { now: now2 } = item;
        const alone = now2 && ALONE.has(item.kind) ? keepRow(item, () => drawNow(item, now2)) : ((kind) => {
          switch (kind) {
            case "line":
              return item.progress !== void 0 ? drawFar(item, item.progress) : keepRow(item, () => drawLine(item));
            case "field":
              return drawField(item, view.title);
            case "file":
              return keepRow(item, () => drawFile(item, view.title), view.title);
            case "slider":
              return drawSlider(item);
            case "button":
            case "copy":
            case "save":
              return keepRow(item, () => drawRow(item));
            case "swatch":
            case "tile":
              return null;
            default: {
              const never = kind;
              throw new Error(`the menu doesn't draw a row of kind ${String(never)}`);
            }
          }
        })(item.kind);
        if (alone) {
          run = null;
          laid2.push(alone);
          continue;
        }
        if (run?.kind !== item.kind) {
          run = { kind: item.kind, box: el("div", { class: item.kind === "tile" ? "tiles" : "swatches" }) };
          laid2.push(run.box);
        }
        run.box.append(item.kind === "tile" ? drawTile(item) : drawSwatch(item));
      }
      return laid2;
    };
    const inCard = new Set(current?.card?.acts ?? []);
    kept.begin();
    const laid = lay((current?.items ?? []).filter((item) => !inCard.has(item.id)));
    const beside = lay((current?.items ?? []).filter((item) => inCard.has(item.id)));
    kept.end();
    const about = current?.card ? `${section}:${current.card.title}` : "";
    const fresh = about !== cardShown;
    cardShown = about;
    const typingIn = typingNow();
    const at = typingIn ? [typingIn.input.selectionStart, typingIn.input.selectionEnd] : null;
    const scrolled = rows.scrollTop;
    const anotherTab = section !== rowsFor || !rowsOpen;
    const waits = JSON.stringify([section, ...(current?.items ?? []).flatMap((i) => i.now ? [i.id, i.now.is] : [])]);
    const tallWas = !anotherTab && waits !== waitsFor ? rows.scrollHeight : null;
    waitsFor = waits;
    const keysOn = root.activeElement?.closest("[data-row]")?.dataset.row;
    placeAll(rows, [...current?.card ? [drawCard(current.card, beside)] : [], ...laid].filter((n) => typeof n !== "string"));
    rows.scrollTop = anotherTab ? 0 : scrolled;
    if (tallWas !== null && !nowPressed && Math.abs(rows.scrollHeight - tallWas) > 1) listHold.moved();
    nowPressed = false;
    if (keysOn && !root.activeElement) [...rows.querySelectorAll("[data-row]")].find((r) => r.dataset.row === keysOn)?.focus({ preventScroll: true });
    cue();
    if (open && (section !== rowsFor || !rowsOpen) && controls.theme.motion) {
      [...rows.children].forEach((row, n) => row.style.setProperty("--n", String(n)));
      rows.classList.remove("arriving");
      void rows.offsetWidth;
      rows.classList.add("arriving");
      if (arrivingTimer) clearTimeout(arrivingTimer);
      arrivingTimer = setTimeout(() => rows.classList.remove("arriving"), 400);
    }
    rowsFor = open ? section : "";
    rowsOpen = open;
    if (typingIn?.form.isConnected) {
      typingIn.input.focus();
      if (at && at[0] !== null && at[1] !== null) typingIn.input.setSelectionRange(at[0], at[1]);
    }
    const still = new Set((wholeView ?? view).sections.flatMap((s) => s.items.filter((i) => i.kind === "field").map((i) => i.id)));
    for (const id2 of [...fields.keys()]) if (!still.has(id2)) fields.delete(id2);
    const bars = new Set((wholeView ?? view).sections.flatMap((s) => s.items.filter((i) => i.kind === "slider").map((i) => i.id)));
    for (const id2 of [...sliders.keys()]) if (!bars.has(id2)) sliders.delete(id2);
    if (fresh && about) rows.scrollTop = 0;
    rows.hidden = !current?.items.length && !current?.card;
    note.textContent = current?.note ?? "";
    said.hidden = !current?.said;
    said.replaceChildren(...current?.said ? [el("b", {}, current.said.from), current.said.note] : []);
    sheet.hidden = !open;
    outside.hidden = !open;
    tendClock();
    if (open ? says.parentElement !== sheet : says.parentElement === sheet) {
      for (const line of says.children) line.classList.remove("coming");
      if (open) sheet.insertBefore(says, foot);
      else root.insertBefore(says, chat);
    }
    sizeSheet(view, (s) => {
      const within = new Set(s.card?.acts ?? []);
      return [s.card ? drawCard(s.card, lay(s.items.filter((i) => within.has(i.id))), true) : "", ...lay(s.items.filter((i) => !within.has(i.id)))];
    });
    menu.setAttribute("aria-expanded", String(open));
    quiet.setAttribute("aria-expanded", String(open));
  };
  const focused = () => {
    let at = document.activeElement;
    while (at?.shadowRoot?.activeElement) at = at.shadowRoot.activeElement;
    return at;
  };
  const keysElsewhere = () => {
    const at = focused();
    return !!at && at !== document.body && at !== document.documentElement && at !== host && at.getRootNode() !== root;
  };
  let cameFrom = null;
  let wanted = null;
  let cameBy = null;
  const setOpen = (next, at) => {
    if (chatOnly) return;
    if (!next) {
      wanted = null;
      if (up && archSwaps(controls.view())) up = false;
      cameBy = null;
      if (open && section === VR_ASKS_TAB) controls.signal(`closed:${VR_ASKS_TAB}`);
    }
    if (next && at) {
      const tab = controls.view().sections.find((s) => s.id === at);
      if (tab) controls.menuOf = tab.world ? "world" : "kit";
      if (tab) {
        wanted = null;
        section = at;
        chose = true;
        if (open) return void draw();
      } else {
        wanted = { id: at, until: performance.now() + MENU_SHOW_KEEP_MS };
        if (open) return;
      }
    }
    if (open === next) return;
    if (next) {
      if (chatState === "open") setChatOpen(false);
      cameFrom = focused();
      if (!chose) section = "";
    }
    if (!next && open && controls.theme.motion && !sheet.hidden) {
      const was = sheet.getBoundingClientRect();
      Object.assign(trace.style, { left: `${was.left}px`, top: `${was.top}px`, width: `${was.width}px`, height: `${was.height}px` });
      trace.classList.remove("leaving");
      void trace.offsetWidth;
      trace.classList.add("leaving");
      setTimeout(() => trace.classList.remove("leaving"), 260);
    }
    open = next;
    if (!open) clearFields();
    controls.signal(open ? "menuOpen" : "menuClose");
    const givenAway = !open && keysElsewhere();
    draw();
    if (open) return void tabs.querySelector('[aria-selected="true"]')?.focus();
    const back = cameFrom;
    cameFrom = null;
    if (givenAway) return;
    if (back?.isConnected && back !== document.body && getComputedStyle(back).display !== "none") back.focus({ preventScroll: true });
    else focused()?.blur();
  };
  outside.addEventListener("click", () => {
    setOpen(false);
    stepOut();
  });
  setMenuPlace(() => {
    if (!open || sheet.hidden) return null;
    const r = sheet.getBoundingClientRect();
    return r.width > 0 ? { left: Math.round(r.left), width: Math.round(r.width), bottom: Math.round(innerHeight - r.bottom) } : null;
  });
  let asideFor = null;
  onClientSignIn((up2, failed) => {
    if (failed) controls.say("The sign-in panel didn't come up. Press that again, and a window opens instead.");
    if (up2) {
      asideFor = open ? section : null;
      if (open) setOpen(false);
    } else if (asideFor !== null) {
      const back = asideFor;
      asideFor = null;
      setOpen(true, back);
    }
  });
  menu.addEventListener("click", () => backToGame(controls.view()) ? goBack() : open && controls.menuOf === "kit" ? setOpen(false) : openKit());
  worldTile.addEventListener("click", () => open && controls.menuOf === "world" ? setOpen(false) : openWorld());
  quiet.addEventListener("click", () => backToGame(controls.view()) ? goBack() : up ? stepOut() : archSwaps(controls.view()) ? stepIn(openKit) : stepIn());
  let markRest = null;
  quiet.addEventListener("pointerenter", (e) => {
    if (e.pointerType !== "mouse" || document.pointerLockElement) return;
    if (archSwaps(controls.view())) return;
    markRest = setTimeout(() => {
      markRest = null;
      stepIn();
    }, 260);
  });
  quiet.addEventListener("pointerleave", () => {
    if (markRest) clearTimeout(markRest);
    markRest = null;
  });
  const onGamePress = (e) => {
    if (!up || e.composedPath().includes(host)) return;
    stepOut();
  };
  addEventListener("pointerdown", onGamePress, true);
  close.addEventListener("click", () => setOpen(false));
  pinIt.addEventListener("click", () => {
    const here = controls.view().sections.find((s) => s.id === section);
    if (!here) return;
    if (!controls.setPinned(here.id, !here.pinned)) return controls.say("Your bar is full. Take a tab off it to keep another on it.");
    controls.say(here.pinned ? `${here.label} is off your bar.` : `${here.label} is on your bar, here and in every world that has it.`);
  });
  let choice, choiceTimer = 0;
  function clearChoice() {
    if (!choice) return;
    choice.removeAttribute("aria-current");
    choice = void 0;
    clearTimeout(choiceTimer);
  }
  const canBrowse = () => !host.hidden && (up || host.dataset.presence === "full") && !chatOnly && !open && chatState !== "open" && !bar.hidden && host.hasAttribute("data-bar") && !host.classList.contains("no-hotbar-keys") && startingForm() === "desk";
  const browse = (dir) => {
    if (!canBrowse()) return;
    const keys = Array.from(hotbar.querySelectorAll("button.key:not(:disabled)"));
    if (!keys.length) return;
    let i = choice ? keys.indexOf(choice) : -1;
    if (i < 0) i = dir > 0 ? -1 : 0;
    clearChoice();
    choice = keys[(i + dir + keys.length) % keys.length];
    choice.setAttribute("aria-current", "true");
    stopSliding();
    choice.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
    choiceTimer = window.setTimeout(clearChoice, 2500);
  };
  const choose = () => {
    const b = choice;
    clearChoice();
    if (!b || !canBrowse() || !hotbar.contains(b)) return;
    b.click();
  };
  const notch = barWheel();
  const wheel = (e) => {
    if (e.defaultPrevented || !overWorld(e) && !e.composedPath().includes(bar) || !canBrowse()) return;
    const dir = notch(e);
    if (!dir) return;
    e.preventDefault();
    browse(dir);
  };
  addEventListener("wheel", wheel, { passive: false });
  addEventListener("pointerdown", clearChoice, true);
  addEventListener("blur", clearChoice);
  const pressKey = (key) => {
    if (host.hidden || chatOnly) return;
    if (key === "bar-next" || key === "bar-prev") return browse(key === "bar-next" ? 1 : -1);
    if (key === "bar-choose") return choose();
    clearChoice();
    if (key === "summon") return summon(true);
    if (key === "escape" && up && !open) return stepOut();
    if (key === "escape") {
      const does = escapeDoes({ menuOpen: open, held: escapeHeld() });
      if (does === "close-menu") return setOpen(false);
      if (does === "open-menu") return setOpen(true);
      if (does === "leave-fullscreen") return void leaveFullscreen();
      return;
    }
    const view = controls.view();
    if (key === "menu") return void (view.keys.menu && view.presence !== "hidden" && setOpen(!open));
    if (!/^[1-9]$/.test(key) || !(view.keys.hotbar && view.presence === "full" || up)) return;
    const item = view.hotbar.find((i) => i.key === key);
    if (item) return void press(item);
    const pin = view.pins.find((p) => p.key && p.key === key);
    if (pin) openPin(pin.id);
  };
  let escapeOurs = false;
  const onKey = (e) => {
    if (host.hidden || !plainPress(e)) return;
    const at = e.composedPath()[0];
    if (at && (at.tagName === "INPUT" || at.tagName === "TEXTAREA" || at.tagName === "SELECT" || at.isContentEditable)) return clearChoice();
    if (choice && e.key === "Enter" && !e.repeat && !e.ctrlKey && !e.shiftKey && canBrowse()) {
      e.preventDefault();
      return choose();
    }
    clearChoice();
    if (e.repeat) return;
    if (e.key === "Escape" && !chatOnly && up && !open) {
      e.preventDefault();
      escapeOurs = true;
      return stepOut();
    }
    if (e.key === "Escape" && !chatOnly) {
      const does = escapeDoes({ menuOpen: open, held: escapeHeld() });
      if (does !== "nothing") e.preventDefault(), escapeOurs = true;
      if (does === "close-menu") return setOpen(false);
      if (does === "open-menu") return setOpen(true);
      if (does === "leave-fullscreen") return void leaveFullscreen();
    }
    const view = controls.view();
    if (!chatOnly && view.keys.menu && e.key.toLowerCase() === view.keys.menu && view.presence !== "hidden") return setOpen(!open);
    if (view.keys.chat && view.chat.ready && view.presence !== "hidden" && !open && (e.key.toLowerCase() === view.keys.chat || e.key === "Enter" && at?.tagName !== "BUTTON" && at?.tagName !== "A")) {
      e.preventDefault();
      return setChatOpen(true);
    }
    if (chatOnly || !(view.keys.hotbar && view.presence === "full" || up)) return;
    const item = view.hotbar.find((i) => i.key === e.key);
    if (item) return press(item);
    const pin = view.pins.find((p) => p.key && p.key === e.key);
    if (pin) openPin(pin.id);
  };
  addEventListener("keydown", onKey);
  const onEscapeFirst = (e) => {
    if (e.key !== "Escape") return;
    if (e.repeat) {
      if (escapeOurs) e.preventDefault(), e.stopImmediatePropagation();
      return;
    }
    escapeOurs = false;
    if (!open || chatOnly || host.hidden || !plainPress(e)) return;
    const at = e.composedPath()[0];
    if (at && (at.tagName === "INPUT" || at.tagName === "TEXTAREA" || at.isContentEditable)) return;
    if (escapeDoes({ menuOpen: open, held: escapeHeld() }) !== "close-menu") return;
    e.preventDefault();
    e.stopImmediatePropagation();
    escapeOurs = true;
    setOpen(false);
  };
  addEventListener("keydown", onEscapeFirst, true);
  full.addEventListener("click", () => {
    void fullscreenButton.press(controls).then(draw);
  });
  const stopLeft = onBrowserLeftFullscreen(() => {
    if (!open && !host.hidden) setOpen(true);
    draw();
  });
  document.addEventListener("fullscreenchange", draw);
  document.addEventListener("pointerlockchange", draw);
  const onTabKey = (e) => {
    if (!open || host.hidden || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    const at = e.composedPath()[0];
    const onStrip = !!at && typeof at.tagName === "string" && tabs.contains(at);
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step && e.key !== "Home" && e.key !== "End") return;
    if (at && !onStrip && (at.tagName === "INPUT" || at.tagName === "TEXTAREA" || at.tagName === "SELECT" || at.isContentEditable)) return;
    const toOther = tabs.querySelector("[data-switch]");
    if (toOther && at === toOther) {
      if (e.key === "ArrowLeft" || e.key === "Home") return void (e.preventDefault(), e.stopImmediatePropagation());
      if (e.key === "ArrowRight") {
        e.preventDefault();
        e.stopImmediatePropagation();
        return focusTab();
      }
    }
    const ids = ofSheet(controls.view()).sections.map((x) => x.id);
    const now = Math.max(0, ids.indexOf(section));
    if (toOther && (e.key === "Home" || e.key === "ArrowLeft" && now === 0)) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return toOther.focus();
    }
    if (ids.length < 2) return;
    const to = step ? (now + step + ids.length) % ids.length : e.key === "Home" ? 0 : ids.length - 1;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (to === now) return;
    wanted = null;
    section = ids[to];
    chose = true;
    draw();
    tabs.querySelector('[aria-selected="true"]')?.focus();
  };
  addEventListener("keydown", onTabKey, true);
  const onSummonKey = (e) => {
    if (chatOnly || host.hidden || !isSummons(e, plainPress)) return;
    const at = e.composedPath()[0];
    if (at && (at.tagName === "INPUT" || at.tagName === "TEXTAREA" || at.isContentEditable)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    if (!e.repeat) summon(true);
  };
  const swallow = (e) => {
    if (!chatOnly && !host.hidden && isSummons(e, plainPress)) e.stopImmediatePropagation();
  };
  const hold = createHoldWatch({
    onHeld: () => {
      if (!host.hidden) summon();
    }
  });
  const onTouch = (e) => hold.touches([...e.touches].map((t) => ({ x: t.clientX, y: t.clientY })));
  const listening = { capture: true };
  const watching = { capture: true, passive: true };
  addEventListener("keydown", onSummonKey, listening);
  addEventListener("keyup", swallow, listening);
  for (const type of ["touchstart", "touchmove", "touchend", "touchcancel"]) addEventListener(type, onTouch, watching);
  const saysUp = /* @__PURE__ */ new Map();
  const stopSay = controls.onSay((text, more) => {
    const key = JSON.stringify([text, more ?? ""]);
    const up2 = saysUp.get(key);
    if (up2) return up2.again();
    const line = el("div", { class: "say glass coming" }, text);
    line.addEventListener("animationend", () => line.classList.remove("coming"), { once: true });
    const whole = sayWhole(text, more);
    line.title = whole;
    let going;
    let gone;
    const away = () => {
      clearTimeout(going);
      clearTimeout(gone);
      line.remove();
      saysUp.delete(key);
      fitSays();
      keepSaysClear();
    };
    const stay = (words) => {
      clearTimeout(going);
      clearTimeout(gone);
      line.classList.remove("going");
      const stays = sayStays(words);
      going = setTimeout(() => line.classList.add("going"), stays - 600);
      gone = setTimeout(away, stays);
    };
    const again = () => {
      if (says.lastElementChild !== line) {
        saysUp.delete(key);
        saysUp.set(key, { again, away });
        says.append(line);
        fitSays();
        keepSaysClear();
      }
      stay(whole);
    };
    saysUp.set(key, { again, away });
    line.addEventListener("click", (e) => {
      e.stopPropagation();
      away();
    });
    if (more) {
      const words = el("span", {}, text);
      const open2 = el("button", { class: "say-more", type: "button" }, "More");
      open2.addEventListener("click", (e) => {
        e.stopPropagation();
        words.textContent = whole;
        open2.remove();
        line.classList.add("opened");
        fitSays();
        keepSaysClear();
        stay(whole);
      });
      line.replaceChildren(words, " ", open2);
    }
    says.append(line);
    for (const old of [...saysUp.values()].slice(0, -3)) old.away();
    fitSays();
    keepSaysClear();
    stay(whole);
  });
  const stopUnsay = controls.onUnsay?.((text) => {
    for (const [key, up2] of [...saysUp]) if (JSON.parse(key)[0] === text) up2.away();
  });
  let framed;
  let queued = false;
  const drawSoon = () => {
    if (framed) return void (queued = true);
    framed = setTimeout(() => {
      framed = void 0;
      if (!queued) return;
      queued = false;
      drawSoon();
    }, 16);
    draw();
  };
  const stop = controls.subscribe(drawSoon);
  const onPageFocus = () => {
    if (chatState === "open" && !host.hidden && (document.activeElement === document.body || document.activeElement === null)) chatField.focus({ preventScroll: true });
  };
  addEventListener("focus", onPageFocus);
  const stopAsking = controls.onSignal((name) => {
    if (name.startsWith("hush:")) return saysUp.get(JSON.stringify([name.slice(5), ""]))?.away();
    if (name === `show:${VR_ASKS_TAB}` && !(open && section === VR_ASKS_TAB)) cameBy = { open, section, chose, at: rows.scrollTop };
    if (name === `away:${VR_ASKS_TAB}` && cameBy) {
      const by = cameBy;
      cameBy = null;
      if (open && section === VR_ASKS_TAB) {
        section = by.section;
        chose = by.chose;
        if (by.open) {
          draw();
          rows.scrollTop = by.at;
        } else setOpen(false);
      }
    }
    if (name.startsWith("show:") && !host.hidden) setOpen(true, name.slice(5));
    if (name === "openMenu" && !host.hidden && !open) setOpen(true);
    if (name === "closeMenu" && open) setOpen(false);
    if (name === "toggle:chat" && !host.hidden) setChatOpen(!(chatState === "open" && dockTab === "room"), "room");
    if (name === "toggle:feed" && !host.hidden) setChatOpen(!(chatState === "open" && dockTab === "feed"), "feed");
    if (name === "open:letters" && !host.hidden) setChatOpen(true, "letters");
  });
  const tick = setInterval(draw, 400);
  host.classList.add("arriving");
  setTimeout(() => host.classList.remove("arriving"), 1200);
  draw();
  let stopCover = () => {
  };
  const hud = {
    element: host,
    get tab() {
      return open ? section : "";
    },
    get open() {
      return open;
    },
    setOpen,
    get chatOpen() {
      return chatState === "open";
    },
    get chatTab() {
      return dockTab;
    },
    setChatOpen,
    bounds() {
      if (host.hidden) return [];
      return [id, menu, quiet, bar, target, loadingLine, sheet, ...chatState === "open" ? [chat] : []].map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0 && r.height > 0).map((r) => ({ x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) }));
    },
    cover() {
      if (host.hidden || !barShown(controls.presence, controls.view().pad)) return { top: 0, bottom: 0, left: 0, right: 0 };
      const [markBox, barBox] = [id.getBoundingClientRect(), bar.getBoundingClientRect()];
      if (!markBox.width || !markBox.height) coverWatch.unsized(id);
      if (!barBox.width || !barBox.height) coverWatch.unsized(bar);
      return edgesCovered(markBox, barBox, innerHeight);
    },
    pressKey,
    setHidden(hidden) {
      const was = host.hidden;
      host.hidden = hidden;
      if (hidden) {
        setOpen(false);
        setChatOpen(false);
      } else if (was) draw();
    },
    remove() {
      clearInterval(tick);
      if (looking) clearInterval(looking);
      clearTimeout(asTimer);
      tabsWatch?.disconnect();
      barWatch?.disconnect();
      stopSliding();
      clearTimeout(peekTimer);
      clearTimeout(goingTimer);
      vv?.removeEventListener("resize", onViewport);
      vv?.removeEventListener("scroll", onViewport);
      stop();
      clearTimeout(framed);
      framed = void 0;
      queued = false;
      stopAsking();
      stopPresses();
      removeEventListener("focus", onPageFocus);
      removeEventListener("resize", onWindowSize);
      topWatch?.disconnect();
      coverWatch.stop();
      for (const type of INPUTS) removeEventListener(type, onInput, { capture: true });
      removeEventListener("blur", onBlurKeys);
      if (resized) clearTimeout(resized);
      for (const type of PRESS_ENDS) removeEventListener(type, pressOver, true);
      document.removeEventListener("visibilitychange", pressOver);
      stopSay();
      stopUnsay?.();
      stopSeen?.();
      if (saysClear) clearInterval(saysClear);
      clearChoice();
      removeEventListener("wheel", wheel);
      removeEventListener("pointerdown", clearChoice, true);
      removeEventListener("blur", clearChoice);
      removeEventListener("keydown", onKey);
      removeEventListener("keydown", onEscapeFirst, true);
      stopLeft();
      document.removeEventListener("fullscreenchange", draw);
      document.removeEventListener("pointerlockchange", draw);
      removeEventListener("keydown", onSummonKey, listening);
      removeEventListener("pointerdown", onGamePress, true);
      for (const type of PRESSES) removeEventListener(type, onAnyPress, true);
      removeEventListener("pointermove", onPointerAt, true);
      cancelAnimationFrame(stayFrame);
      rowsSized?.disconnect();
      clockWatch?.disconnect();
      stopClock?.();
      removeEventListener("keydown", onTabKey, true);
      removeEventListener("keyup", swallow, listening);
      for (const type of ["touchstart", "touchmove", "touchend", "touchcancel"]) removeEventListener(type, onTouch, watching);
      hold.cancel();
      host.remove();
      stopCover();
    }
  };
  const coverWatch = watchCover(hud, [bar, id]);
  stopCover = addViewCover(() => {
    if (host.hidden || !barShown(controls.presence, controls.view().pad)) return [];
    const r = bar.getBoundingClientRect();
    return r.width > 0 && r.height > 0 ? [{ x: r.x, y: r.y, width: r.width, height: r.height }] : [];
  }, "bar");
  function keepSaysClear() {
    const right = heldLeft && says.parentElement !== sheet;
    says.classList.toggle("right", right);
    if (says.parentElement === sheet || typeof innerWidth !== "number") return;
    const r = says.getBoundingClientRect();
    const over = (kind, most) => {
      const covers = viewCovers([kind]);
      return right ? saysLift(covers.map((c) => ({ ...c, x: innerWidth - c.x - c.w })), { w: innerWidth, h: innerHeight }, innerWidth - r.right || 12, most) : saysLift(covers, { w: innerWidth, h: innerHeight }, r.left || 12, most);
    };
    const lift = Math.max(over("buttons") ?? 0, over("card", SAYS_LIFT_CARD) ?? 0) || null;
    const place = lift === null ? "" : `${lift}`;
    if (place !== saysPlace) {
      saysPlace = place;
      says.style.bottom = place ? `${place}px` : "";
    }
    says.classList.remove("over-page");
    const panels = says.children.length > 1 ? viewCovers(["page"]) : [];
    if (panels.length) {
      const all = says.getBoundingClientRect();
      if (saysOverPage({ x: all.left, y: all.top, w: all.width, h: all.height }, panels)) says.classList.add("over-page");
    }
    const chatOver = right && says.children.length > 0 ? `${Math.ceil(innerHeight - says.getBoundingClientRect().top + 6)}` : "";
    if (chatOver !== chatPlace) {
      chatPlace = chatOver;
      chat.style.bottom = chatOver ? `${chatOver}px` : "";
    }
  }
  const saysClear = typeof setInterval === "function" ? setInterval(() => (keepSaysClear(), keepAsClear()), 250) : null;
  keepSheet(hud, () => {
    if (host.hidden || !open) return { box: null, moving: false };
    const r = sheet.getBoundingClientRect();
    const moving = typeof sheet.getAnimations === "function" && sheet.getAnimations().some((a) => a.playState === "running");
    return { box: r.width > 0 && r.height > 0 ? { x: r.x, y: r.y, width: r.width, height: r.height } : null, moving };
  });
  return hud;
}
function mountHud(controls, opts = {}) {
  return mountMenu(portHere(controls), opts);
}

export {
  portHere,
  sheetOf,
  mountMenu,
  mountHud
};
