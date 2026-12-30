import {
  CLIENT_LOG_LINES,
  OWN_SIZE_TOLD,
  WAVLAKE,
  addSoundControls,
  addWavlakeControls,
  clientLogShown,
  createSounds,
  createWavlake,
  download,
  drawnAtOwnSize,
  keptSize,
  setDrawnAtOwnSize,
  sizeSwitch,
  soundNoteAbove
} from "./shared_63LJEBB3.js";
import "./shared_7YLG773I.js";
import "./shared_FYINY5NL.js";
import {
  mountMenu,
  portHere,
  sheetOf
} from "./shared_N55BH5UN.js";
import "./shared_HA4CJN3T.js";
import "./shared_7AIE7N3L.js";
import {
  VISITOR_SWITCHES,
  addDeskControls,
  arrivesUnseen,
  askDeskMoving,
  chatSwitch,
  deskMovingSwitch,
  modelsSwitch,
  picturesSwitch,
  setArrivesUnseen,
  unseenSwitch
} from "./shared_ZSFWSLWF.js";
import "./shared_PHZUXQL2.js";
import {
  onCoverChange
} from "./shared_KRSKEGKP.js";
import "./shared_AU6HJ4RZ.js";
import {
  addViewCover
} from "./shared_5WQJYRBA.js";
import "./shared_CYB66FR6.js";
import "./shared_VE3CIOSI.js";
import "./shared_CJDMDG76.js";
import "./shared_WKX4CVEF.js";
import {
  BAR_FIRST,
  ICONS,
  STANDARD_TABS,
  coloursFromLook,
  helpReadsLog,
  helpWords,
  mixHex,
  standardTab
} from "./shared_YB3HQIRI.js";
import "./shared_GIGW6D57.js";
import "./shared_RQ4ZPILV.js";
import "./shared_VSBXP4I7.js";
import {
  arriveWith,
  changeSettings,
  currentSettings,
  fullscreenAction,
  watchEscape
} from "./shared_SVWJED46.js";
import "./shared_QDREWCLE.js";

// packages/sdk/src/ui/port-below.ts
import { cleanMenuSettings, cleanUi, UI_SKIN, LEAVE_MS, MENU_CARD_PICTURE, menuFileKind, menuFileName, MENU_LIMITS as MENU_LIMITS2, MENU_MAKING_MS, MENU_SAVE_MS, menuVersionOf, readMenuWordUp } from "@nswp/core";

// packages/sdk/src/ui/client-log.ts
var INSTEAD = ["log-read", "log-copy", "log-clear", "log-on"];
function clientLogRows(controls, log, now) {
  let read = null;
  const reading = () => log.on() ? read : read = null;
  const rowOf = (world, id) => world?.sections.find((s) => s.id === "help")?.rows.find((r) => r.id === id);
  const worldTo = (open) => {
    const world = now.world();
    if (!rowOf(world, "log-read")) return;
    if ((world.log?.open ?? !!rowOf(world, "log-copy")) !== open) now.say({ press: "log-read" });
  };
  const set = (on) => {
    log.setOn(on);
    read = null;
    controls.add();
  };
  controls.add(
    {
      id: "log-read",
      section: "help",
      label: () => reading() ? "Close the fault log" : "Read the fault log",
      hidden: () => !log.on(),
      act: () => {
        read = reading() ? null : clientLogShown(log.name, log.parts(false));
        worldTo(!!read);
        controls.add();
      }
    },
    { id: "log-copy", section: "help", kind: "copy", label: "Copy the fault log", copy: () => [rowOf(now.world(), "log-copy")?.copy, reading()?.copy].filter(Boolean).join("\n\n"), hidden: () => !reading(), act: () => {
    } },
    ...Array.from({ length: CLIENT_LOG_LINES }, (_, i) => ({
      id: `log-line-${i}`,
      section: "help",
      kind: "line",
      label: () => reading()?.lines[i]?.slice(0, 120) ?? "",
      hidden: () => !reading()?.lines[i],
      act: () => {
      }
    })),
    {
      id: "log-clear",
      section: "help",
      label: "Clear the fault log",
      hidden: () => !reading(),
      act: () => {
        log.clear();
        worldTo(false);
        now.say({ log: "clear" });
        read = null;
        controls.add();
        controls.say("The fault log is empty now.");
      }
    },
    {
      id: "log-on",
      section: "help",
      label: "Keep a fault log",
      on: () => log.on(),
      act: () => {
        const on = !log.on();
        if (!on && !now.world()?.log) worldTo(false);
        set(on);
        controls.say(on ? "What loads, what is late and what fails is noted on this device. Nothing is sent." : "The fault log is off, and what it held is gone.");
      }
    }
  );
  return {
    lay(view, world) {
      const instead = new Set(INSTEAD.filter((id) => id !== "log-on" || world?.log).map((id) => now.worldsId + id));
      return {
        ...view,
        sections: view.sections.map((s) => {
          if (s.id !== "help") return s;
          const rows = s.items.filter((i) => !instead.has(i.id) && (reading() || !i.id.startsWith(`${now.worldsId}log-line-`)));
          const mine = (id) => id.startsWith("log-line-");
          return { ...s, items: [...rows.filter((i) => !mine(i.id)), ...rows.filter((i) => mine(i.id)).map((i) => ({ ...i, from: log.name }))] };
        })
      };
    },
    setOn: set,
    close: () => void (read = null)
  };
}

// packages/sdk/src/ui/lend-tab.ts
import { MENU_LIMITS } from "@nswp/core";
var LEND_EVERY_MS = 125;
var LENT_KINDS = /* @__PURE__ */ new Set(["button", "line", "field", "copy"]);
function createLending(say, controls) {
  let lent = null;
  let pressable = /* @__PURE__ */ new Map();
  let lastText = "";
  let lastAt = -Infinity;
  let timer = null;
  const conversations = /* @__PURE__ */ new Map();
  const lettersId = (section, about) => {
    if (!conversations.has(about)) conversations.set(about, conversations.size + 1);
    return `${section}-letters-${conversations.get(about)}`;
  };
  let couldnt = "";
  const describe = () => {
    if (!lent) return null;
    const view = lent.from.view();
    const s = view.sections.find((x) => x.id === lent.section);
    if (!s) return null;
    const next = /* @__PURE__ */ new Map();
    const rows = s.items.filter((i) => LENT_KINDS.has(i.kind)).slice(0, MENU_LIMITS.rows).map((i) => {
      if (i.kind === "button" || i.kind === "field") next.set(i.id, i.kind);
      return {
        id: i.id,
        label: i.label,
        kind: i.kind,
        ...i.short && i.short !== i.label ? { short: i.short } : {},
        ...i.icon ? { icon: i.icon } : {},
        ...i.on === null ? {} : { on: i.on },
        ...i.tone === "normal" ? {} : { tone: i.tone },
        ...i.kind === "copy" ? { copy: i.copy ?? "" } : {}
      };
    });
    const tab = { id: s.id, label: s.label, ...s.icon ? { icon: s.icon } : {}, ...s.note ? { note: s.note } : {}, rows };
    const l = view.letters;
    if (l.ready && lent.letters()) {
      const id = lettersId(s.id, lent.from.letters.about());
      next.set(id, "letters");
      tab.letters = {
        id,
        with: l.with,
        title: l.title,
        lead: l.lead,
        said: couldnt || l.said,
        suggestion: l.suggestion,
        limit: Math.min(l.limit, MENU_LIMITS.letter),
        lines: l.lines.slice(-MENU_LIMITS.letterLines).map((x) => ({ key: x.key, mine: x.mine, who: x.who, text: x.text, at: x.at, ...x.state === "out" ? {} : { state: x.state } }))
      };
    }
    pressable = next;
    return tab;
  };
  const sayNow = () => {
    timer = null;
    if (!lent) return;
    const tab = describe();
    const text = JSON.stringify(tab);
    if (text === lastText) return;
    lastText = text;
    lastAt = performance.now();
    say({ clientTab: tab });
  };
  const changed = () => {
    if (!lent || timer) return;
    const wait = LEND_EVERY_MS - (performance.now() - lastAt);
    if (wait <= 0) sayNow();
    else timer = setTimeout(sayNow, wait);
  };
  const stopLending = (tell) => {
    if (timer) clearTimeout(timer);
    timer = null;
    const had = !!lent;
    lent?.stop();
    lent = null;
    pressable = /* @__PURE__ */ new Map();
    couldnt = "";
    if (had && tell && lastText !== "null") say({ clientTab: null });
    lastText = "";
    lastAt = -Infinity;
  };
  return {
    lend(section, o = {}) {
      stopLending(section === null);
      if (section === null) return;
      const from = o.from ?? controls;
      const stop = from.subscribe(changed);
      lent = { section, from, letters: o.letters ?? (() => false), stop };
      sayNow();
    },
    press(id, typed) {
      if (lent && typed !== void 0 && lent.letters() && id.startsWith(`${lent.section}-letters-`) && id !== lettersId(lent.section, lent.from.letters.about())) {
        couldnt = "Not sent: another conversation is open now.";
        changed();
        return false;
      }
      const kind = lent ? pressable.get(id) : void 0;
      if (!lent || !kind) return false;
      if (kind === "button") {
        if (typed !== void 0) return false;
        lent.from.run(id);
      } else if (kind === "field") {
        if (typed === void 0 || [...typed].length > MENU_LIMITS.field) return false;
        lent.from.run(id, typed);
      } else {
        if (typed === void 0 || !lent.letters()) return false;
        const letters = lent.from.letters;
        const words = typed === letters.view().suggestion ? letters.take() : letters.send(typed);
        couldnt = words ?? "";
      }
      changed();
      return true;
    },
    drop() {
      stopLending(false);
    }
  };
}

// packages/sdk/src/ui/port-below.ts
var WORLDS = "world:";
var KEPT_ABOVE = ["sound-delay"];
var HOLD_MS = 4e3;
var BAR_MOST = 6;
var iconOf = (name) => name && Object.prototype.hasOwnProperty.call(ICONS, name) ? name : null;
var MIC_ROW = "room-mic";
var MIC_PRESS_MS = 3e3;
var itemOf = (row, sent, from, micLent = true, world) => ({
  ...from ? { from } : {},
  ...world ? { world } : {},
  id: `${WORLDS}${row.id}`,
  label: row.id === MIC_ROW ? row.on && micLent ? "Turn microphone off" : "Turn microphone on" : row.label,
  icon: row.id === MIC_ROW ? row.on && micLent ? "mic" : "micOff" : iconOf(row.icon),
  on: row.id === MIC_ROW ? row.on === true && micLent : row.on ?? null,
  tone: row.id === MIC_ROW ? "normal" : row.tone ?? "normal",
  key: "",
  short: row.id === MIC_ROW ? "Mic" : row.short ?? row.label,
  kind: row.id === MIC_ROW ? "button" : row.kind,
  ...row.kind === "copy" ? { copy: row.copy ?? "" } : {},
  ...row.kind === "file" ? { accept: row.accept ?? [] } : {},
  ...row.kind === "line" && row.progress !== void 0 ? { progress: row.progress } : {},
  color: row.color ?? "",
  mark: iconOf(row.mark),
  faint: row.faint === true,
  ...(sent ?? row.picture) !== void 0 ? { picture: () => sent ?? row.picture } : {}
});
var cardOf = (card, sent, latest) => ({
  title: card.title,
  tag: card.tag ?? "",
  // Only ever so for a page of the client's own: the core's reader drops it from any other world.
  proven: card.proven === true,
  sub: card.sub ?? "",
  copy: card.copy ?? "",
  text: card.text ?? "",
  // An address a world names is never fetched: a world's picture crosses as a bitmap, or not at all.
  picture: "",
  color: card.color ?? "",
  now: card.now ?? [],
  // A turning card is a thing, drawn large and again each frame from the newest picture the world sent of it (several
  // a second, while its tab is shown): nothing in the menu is laid out again for each one.
  ...card.turning && latest ? { draw: () => latest() ?? null } : (sent ?? card.picture) !== void 0 ? { face: sent ?? card.picture } : {},
  ...card.acts ? { acts: card.acts.map((id) => `${WORLDS}${id}`) } : {}
});
function mergeView(base, world, from) {
  if (!world) return base;
  const order = (id) => {
    const i = STANDARD_TABS.indexOf(id);
    return i === -1 ? STANDARD_TABS.length : i;
  };
  const sections = base.sections.map((s) => ({ ...s, items: [...s.items] }));
  const own = [];
  const onBar = [];
  for (const said of world.sections) {
    const standard = standardTab(said.id);
    const whose = world.title || from.address;
    const there = sections.find((s) => s.id === said.id);
    if (there && said.id === "agents") continue;
    const rows = there ? said.rows.filter((row) => !(KEPT_ABOVE.includes(row.id) && there.items.some((i) => i.id === row.id))) : said.rows;
    const items = rows.map((row) => itemOf(row, from.pictures?.get(row.id), standard ? whose : void 0, from.micLent !== false, whose));
    for (const [i, row] of rows.entries()) if (row.bar) onBar.push(items[i]);
    const cardKey = `${MENU_CARD_PICTURE}${said.id}`;
    const card = said.card ? { ...cardOf(said.card, from.pictures?.get(cardKey), () => from.pictures?.get(cardKey)), world: whose } : null;
    if (there) {
      there.items.push(...items);
      there.card ??= card;
      if (there.id === "help" && (helpReadsLog(there.items) || helpReadsLog(said.rows))) {
        there.note = "";
      } else if (said.note && there.id === "sound") {
        const split = soundNoteAbove(there.note, said.note);
        there.note = split.clients;
        if (split.worlds) there.said = { from: whose, note: split.worlds };
      } else if (said.note) there.said = { from: whose, note: said.note };
      continue;
    }
    const section = {
      id: said.id,
      // A tab of the world's own carries the world's name, so that it is never taken for one of the visitor's.
      label: standard ? standard.label : `${said.label ?? said.id} \xB7 ${world.title || from.address}`.slice(0, MENU_LIMITS2.label),
      icon: standard ? standard.icon : iconOf(said.icon),
      // In a tab of the world's own the name is on the tab, and its note is plainly its own.
      note: standard ? "" : said.note ?? "",
      ...standard && said.note ? { said: { from: whose, note: said.note } } : {},
      card,
      items,
      pinned: from.pins.includes(said.id)
    };
    if (standard) sections.push(section);
    else own.push(section);
  }
  ;
  const ownKeys = base.hotbar.filter((i) => !i.kept);
  const ownIcons = new Set(ownKeys.flatMap((i) => i.icon ? [i.icon] : []));
  const ownWords = [base.title, ...ownKeys.flatMap((i) => [i.label, i.short])].map((w) => w.trim()).filter((w) => w.length >= 2);
  const says = (text, word) => new RegExp(`(^|[^\\p{L}\\p{N}])${word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^\\p{L}\\p{N}])`, "iu").test(text);
  const passesForOwn = (row) => !!row.icon && ownIcons.has(row.icon) || [row.label, row.short ?? ""].some((text) => ownWords.some((word) => says(text, word)));
  const hand = (world.hand ?? []).filter((row) => !passesForOwn(row)).map((row) => itemOf(row, from.pictures?.get(row.id), world.title || from.address, true, world.title || from.address));
  sections.find((s) => s.id === "bag")?.items.push(...hand);
  const shown = [...sections.map((s, i) => ({ s, i })).sort((a, b) => order(a.s.id) - order(b.s.id) || a.i - b.i).map((x) => x.s), ...own];
  const placeKeys = base.hotbar.filter((i) => !i.kept);
  const bare = (id) => id.startsWith(WORLDS) ? id.slice(WORLDS.length) : id;
  const leadOf = (keys) => BAR_FIRST.flatMap((id) => {
    const key = keys.find((i) => bare(i.id) === id);
    return key ? [key] : [];
  });
  const clientLead = leadOf(placeKeys);
  const worldLead = leadOf(onBar);
  const worldRest = onBar.filter((i) => !worldLead.includes(i));
  const room = Math.max(0, BAR_MOST - hand.length - placeKeys.length - worldLead.length);
  const bar = [...clientLead, ...placeKeys.filter((i) => !clientLead.includes(i)), ...worldLead, ...hand, ...worldRest.slice(0, room), ...base.hotbar.filter((i) => i.kept)];
  const keyOf = new Map(bar.map((item, i) => [item.id, String(i + 1)]));
  for (const s of shown) s.items = s.items.map((item) => ({ ...item, key: keyOf.get(item.id) ?? "" }));
  const tile = world.tile;
  const tileTabs = tile && !tile.press ? (tile.tabs ?? []).filter((id) => own.some((s) => s.id === id)) : [];
  for (const s of shown) if (tileTabs.includes(s.id)) s.world = true;
  return {
    ...base,
    world: tile && (tile.press || tileTabs.length) ? { name: tile.name, icon: iconOf(tile.icon), accent: from.accent ?? base.theme.accent, tabs: tileTabs, press: !!tile.press, toggle: !!tile.press && tile.toggle === true } : null,
    title: world.title || base.title,
    address: from.address,
    target: world.target[0] ?? "",
    detail: world.target.slice(1),
    loading: world.loading,
    // Drawn as every world is (spec §21.3): hidden where it chose that, quiet while a round is played, else full.
    presence: world.level === "hidden" ? "hidden" : world.playing ? "quiet" : "full",
    level: world.level,
    playing: world.playing === true,
    mouse: world.mouse === true,
    // Held in the world's left, drawn low on the left of its view: this page's lines stand on the right (ui/hud.ts).
    heldSide: world.state.heldSide === "left" ? "left" : base.heldSide,
    corner: world.corner ?? base.corner,
    keys: world.keys ? base.keys : { menu: null, hotbar: false, chat: null },
    sections: shown,
    hotbar: bar.map((item) => ({ ...item, key: keyOf.get(item.id) ?? "" })),
    pins: from.pins.flatMap((id, i) => {
      const tab = shown.find((x) => x.id === id);
      const n = bar.length + i + 1;
      return tab ? [{ id, label: tab.label, icon: tab.icon, key: n <= 9 ? String(n) : "" }] : [];
    })
  };
}
var ENDING = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "video/webm": "webm", "video/mp4": "mp4" };
var savedName = (world, kind, type, at) => `${world.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "world"}-${kind === "clip" ? "clip-" : ""}${at.toISOString().slice(0, 19).replace(/[T:]/g, "-")}.${ENDING[type]}`;
var MAKING_SAID_MS = 1500;
var isBitmap = (value) => typeof ImageBitmap !== "undefined" && value instanceof ImageBitmap && value.width <= MENU_LIMITS2.picture && value.height <= MENU_LIMITS2.picture;
var LOOK_WAIT_MS = 1e3;
var LOOK_FADE_MS = 400;
var LOOK_STEPS = 8;
function portBelow(frame, opts) {
  const { controls } = opts;
  const ownColours = controls.worldColours;
  let drawnColours = ownColours;
  let coloursAre = "";
  let fading = null;
  let coloursBack = null;
  const showColours = (to) => {
    if (coloursBack) clearTimeout(coloursBack);
    coloursBack = null;
    const key = to ? JSON.stringify(to) : "";
    if (key === coloursAre) return;
    coloursAre = key;
    if (fading) clearTimeout(fading);
    fading = null;
    const from = drawnColours;
    const goal = to ?? ownColours;
    const land = () => {
      drawnColours = goal;
      controls.setTheme(to ?? {});
      if (!to) showSkin(void 0);
    };
    if (!controls.theme.motion) return land();
    let step = 0;
    const next = () => {
      step += 1;
      if (step >= LOOK_STEPS) {
        fading = null;
        return land();
      }
      const t = step / LOOK_STEPS;
      drawnColours = { accent: mixHex(from.accent, goal.accent, t), ink: mixHex(from.ink, goal.ink, t), glass: mixHex(from.glass, goal.glass, t), warn: mixHex(from.warn, goal.warn, t) };
      controls.setTheme(drawnColours);
      fading = setTimeout(next, LOOK_FADE_MS / LOOK_STEPS);
    };
    next();
  };
  let skinAre = "";
  const showSkin = (ui) => {
    const cleaned = ui === void 0 ? null : cleanUi(ui);
    if (cleaned) for (const k of UI_SKIN.colours) delete cleaned.skin[k];
    const key = cleaned ? JSON.stringify(cleaned) : "";
    if (key === skinAre) return;
    skinAre = key;
    controls.setSkin(cleaned ?? void 0, { drawnNow: true });
  };
  const coloursMayGo = () => {
    if (opts.worldColours === false || coloursBack || !coloursAre) return;
    coloursBack = setTimeout(() => showColours(null), LOOK_WAIT_MS);
  };
  const hear = opts.hear ?? {
    addEventListener: (type, fn) => window.addEventListener(type, fn),
    removeEventListener: (type, fn) => window.removeEventListener(type, fn)
  };
  const self = opts.origin ?? location.origin;
  const settingsNow = () => {
    const { filesAnywhere: _notSaid, holding: _saidAtAPress, ...rest } = cleanMenuSettings(opts.settings ? opts.settings() : currentSettings());
    return opts.log ? { ...rest, faultLog: opts.log.on() } : rest;
  };
  let heldAsTheyLeft = void 0;
  const watchers = /* @__PURE__ */ new Set();
  const viewers = /* @__PURE__ */ new Set();
  const sayers = /* @__PURE__ */ new Set();
  const unsayers = /* @__PURE__ */ new Set();
  let origin = "";
  let speaks = false;
  let world = null;
  let worldText = "";
  let saving = null;
  const now = opts.now ?? (() => performance.now());
  let slow = null;
  let overdue = null;
  const forget = () => {
    saving = null;
    if (slow) clearTimeout(slow);
    if (overdue) clearTimeout(overdue);
    slow = overdue = null;
  };
  let saidPlaying = false;
  const sayPlaying = () => {
    const on = speaks && opts.playing?.() === true;
    if (on === saidPlaying) return;
    saidPlaying = on;
    if (speaks) say({ playing: on });
  };
  const pictures = /* @__PURE__ */ new Map();
  let menu = null;
  let open = false;
  const tabNow = () => open && menu?.tab ? { tab: menu.tab } : {};
  let saidSettings = "";
  let leaving = null;
  const changed = () => {
    for (const fn of [...viewers]) fn();
    for (const fn of [...watchers]) fn();
    coversMayHaveChanged();
  };
  const COVERS_MS = 125;
  const clock = opts.now ?? (() => performance.now());
  let saidCovers = "";
  let coversAt = -Infinity;
  let coversTimer = null;
  const coversNow = () => {
    if (!menu?.cover || typeof frame.getBoundingClientRect !== "function") return null;
    const f = frame.getBoundingClientRect();
    if (!(f.width > 0 && f.height > 0)) return null;
    const win = opts.view?.() ?? { w: innerWidth, h: innerHeight };
    const scale = frame.offsetWidth > 0 ? f.width / frame.offsetWidth : 1;
    const px = (n, most) => Math.min(MENU_LIMITS2.covers, Math.round(Math.max(0, Math.min(n, most)) / scale));
    const c = menu.cover();
    const covers = {
      top: px(c.top - f.top, f.height),
      bottom: px(f.bottom - (win.h - c.bottom), f.height),
      left: px((c.left ?? 0) - f.left, f.width),
      right: px(f.right - (win.w - (c.right ?? 0)), f.width)
    };
    const sheet = sheetOf(menu);
    if (sheet.moving) return "moving";
    if (sheet.box) {
      const x0 = Math.max(sheet.box.x, f.left);
      const y0 = Math.max(sheet.box.y, f.top);
      const x1 = Math.min(sheet.box.x + sheet.box.width, f.right);
      const y1 = Math.min(sheet.box.y + sheet.box.height, f.bottom);
      if (x1 > x0 && y1 > y0) covers.sheet = { x: px(x0 - f.left, f.width), y: px(y0 - f.top, f.height), width: px(x1 - x0, f.width), height: px(y1 - y0, f.height) };
    }
    return covers;
  };
  const sayCovers = () => {
    coversTimer = null;
    if (!speaks) return;
    const covers = coversNow();
    if (covers === "moving") return void (coversTimer = setTimeout(sayCovers, COVERS_MS));
    if (!covers) return;
    const text = JSON.stringify(covers);
    if (text === saidCovers) return;
    saidCovers = text;
    coversAt = clock();
    say({ covers });
  };
  const coversMayHaveChanged = () => {
    if (coversTimer || !speaks) return;
    coversTimer = setTimeout(sayCovers, Math.max(50, coversAt + COVERS_MS - clock()));
  };
  const stopButtons = addViewCover(() => {
    const boxes = speaks ? world?.buttons : void 0;
    if (!boxes?.length || typeof frame.getBoundingClientRect !== "function") return [];
    const f = frame.getBoundingClientRect();
    if (!(f.width > 0 && f.height > 0)) return [];
    const scale = frame.offsetWidth > 0 ? f.width / frame.offsetWidth : 1;
    return boxes.flatMap((b) => {
      const x0 = Math.max(f.left, f.left + b.x * scale);
      const y0 = Math.max(f.top, f.top + b.y * scale);
      const x1 = Math.min(f.right, f.left + (b.x + b.width) * scale);
      const y1 = Math.min(f.bottom, f.top + (b.y + b.height) * scale);
      return x1 > x0 && y1 > y0 ? [{ x: x0, y: y0, width: x1 - x0, height: y1 - y0 }] : [];
    });
  }, "buttons");
  let stopMenuCover = () => {
  };
  const onResize = () => coversMayHaveChanged();
  if (typeof addEventListener === "function") addEventListener("resize", onResize);
  const watchFrame = typeof ResizeObserver === "function" && typeof frame.getBoundingClientRect === "function" ? new ResizeObserver(onResize) : null;
  watchFrame?.observe(frame);
  const SHOW_AFTER_PRESS_MS = 1e3;
  const SHOW_REST_MS = 2e3;
  const SHOW_REST_MOST_MS = 6e4;
  let pressedAt = -Infinity;
  const micLentNow = () => {
    try {
      return opts.mic ? opts.mic.lent() : true;
    } catch {
      return false;
    }
  };
  let micPressedAt = -Infinity;
  let showRestUntil = -Infinity;
  let showStrikes = 0;
  let broughtByShow = false;
  let usedSinceShow = false;
  const shown = (tab) => {
    if (!menu?.setOpen) return;
    const at = tab;
    if (open) {
      if (clock() - pressedAt > SHOW_AFTER_PRESS_MS) return;
      pressedAt = -Infinity;
      if (at) menu.setOpen(true, at);
      return;
    }
    if (clock() < showRestUntil) return;
    broughtByShow = true;
    usedSinceShow = false;
    menu.setOpen(true, at);
  };
  const pressed = () => {
    pressedAt = clock();
    usedSinceShow = true;
    showStrikes = 0;
  };
  const showKnows = (up) => {
    if (up) return;
    showStrikes = broughtByShow && !usedSinceShow ? Math.min(showStrikes + 1, 8) : 0;
    showRestUntil = clock() + Math.min(SHOW_REST_MOST_MS, SHOW_REST_MS * 2 ** showStrikes);
    broughtByShow = false;
  };
  const micAnswer = async () => {
    const lender = opts.mic;
    if (!lender) return "no";
    try {
      if (lender.lent()) return "yours";
      const pressedMic = now() - micPressedAt <= MIC_PRESS_MS;
      const active = opts.activation ? opts.activation() : globalThis.navigator?.userActivation?.isActive === true;
      if (!pressedMic || !active) return "no";
      micPressedAt = -Infinity;
      await lender.lend();
      return "again";
    } catch {
      return "no";
    }
  };
  const say = (word) => {
    if (!speaks || !origin) return;
    try {
      frame.contentWindow?.postMessage({ ...word, nswp: "menu" }, origin);
    } catch {
    }
  };
  const lending = createLending(say, controls);
  const logRows = opts.log ? clientLogRows(controls, opts.log, { world: () => speaks ? world : null, worldsId: WORLDS, say }) : null;
  const logOurs = () => opts.log?.ours?.(origin) === true;
  const drop = () => {
    lending.drop();
    logRows?.close();
    coloursMayGo();
    const had = !!world || speaks || !!origin;
    origin = "";
    speaks = false;
    world = null;
    worldText = "";
    forget();
    saidPlaying = false;
    pictures.clear();
    saidSettings = "";
    saidCovers = "";
    if (had) changed();
  };
  let awaiting = opts.loaded === true;
  let early = false;
  const onLoad = () => {
    if (leaving) clearTimeout(leaving);
    leaving = null;
    if (early) {
      early = false;
      awaiting = false;
      return;
    }
    awaiting = true;
    drop();
    try {
      frame.contentWindow?.postMessage({ nswp: "here", ask: true }, "*");
    } catch {
    }
  };
  frame.addEventListener("load", onLoad);
  const onMessage = (e) => {
    if (e.source !== frame.contentWindow || !e.data || typeof e.data !== "object") return;
    const data = e.data;
    if (data.nswp === "look") {
      if (opts.worldColours === false || !speaks || e.origin !== origin) return;
      const colours = coloursFromLook(data);
      if (colours) {
        worldAccent = colours.accent;
        showColours(colours);
        showSkin(data.ui);
      }
      return;
    }
    if (data.nswp === "here") {
      const again = data.again === true && speaks && !awaiting && e.origin === origin && menuVersionOf(data) > 0;
      if (!again) {
        coloursMayGo();
        menuOf = "kit";
        worldAccent = void 0;
        if (awaiting) awaiting = false;
        else early = true;
        world = null;
        worldText = "";
        forget();
        saidPlaying = false;
        pictures.clear();
        lending.drop();
        logRows?.close();
        origin = typeof e.origin === "string" ? e.origin : "";
        speaks = menuVersionOf(data) > 0 && !!origin && origin !== "null";
      }
      if (speaks) {
        const settings = settingsNow();
        saidSettings = JSON.stringify(settings);
        const held = again ? void 0 : heldAsTheyLeft;
        if (!again) heldAsTheyLeft = void 0;
        const place = { origin, path: typeof data.at === "string" ? data.at ?? "" : "" };
        let room = null;
        try {
          room = opts.room?.(place) ?? null;
        } catch {
          room = null;
        }
        let seen;
        try {
          seen = opts.look?.(place);
        } catch {
          seen = void 0;
        }
        const looks = seen && (seen.look === null || typeof seen.look === "string") ? seen.look === null ? { look: null, avatar: null } : { look: seen.look, ...typeof seen.avatar === "string" ? { avatar: seen.avatar } : {} } : {};
        say({ has: true, v: menuVersionOf(data), settings: held === void 0 ? settings : { ...settings, holding: held }, ...room?.joined === true && room.mic === true ? { room: { joined: true, mic: true } } : {}, ...looks });
        saidCovers = "";
        if (coversTimer) clearTimeout(coversTimer);
        sayCovers();
        if (open) say({ open: true, ...tabNow() });
        sayPlaying();
      }
      return changed();
    }
    if (data.nswp !== "menu" || !speaks || e.origin !== origin) return;
    const word = readMenuWordUp(data, { own: origin === self, ...opts.also ? { also: opts.also } : {}, picture: opts.picture ?? isBitmap });
    if (!word) return;
    if (word.what === "world") {
      const pictured = word.world.sections.some((s) => s.card?.picture !== void 0 || s.rows.some((r) => r.picture !== void 0));
      const text = pictured ? "" : JSON.stringify(word.world);
      if (world && text && text === worldText) return;
      worldText = text;
      if (world && world.state.headset.presenting !== word.world.state.headset.presenting) logRows?.close();
      world = word.world;
      heldAsTheyLeft = cleanMenuSettings(opts.settings ? opts.settings() : currentSettings()).holding;
      const still = new Set(world.sections.flatMap((s) => [...s.rows.map((r) => r.id), ...s.card ? [`${MENU_CARD_PICTURE}${s.id}`] : []]));
      for (const key of [...pictures.keys()]) if (!still.has(key)) pictures.delete(key);
      return changed();
    }
    if (word.what === "key") return void menu?.pressKey(word.key);
    if (word.what === "tabPress") return void lending.press(word.id, word.typed);
    if (word.what === "show") return void shown(word.show);
    if (word.what === "mic") {
      const asked = origin;
      void micAnswer().then((answer) => {
        if (origin === asked) say({ mic: answer });
      });
      return;
    }
    const under = (words) => `${world?.title || new URL(origin).host}: ${words}`;
    if (word.what === "say") {
      const text = under(word.say);
      for (const fn of [...sayers]) fn(text, word.more);
      return;
    }
    if (word.what === "unsay") {
      const text = under(word.unsay);
      for (const fn of [...unsayers]) fn(text);
      return;
    }
    if (word.what === "settings") {
      if (!world?.state.headset.presenting) return;
      const { faultLog, ...rest } = word.settings;
      if (faultLog !== void 0 && opts.log && logOurs() && faultLog !== opts.log.on()) logRows.setOn(faultLog);
      return void (opts.onReported ?? changeSettings)(rest);
    }
    if (word.what === "log") {
      if (!world?.state.headset.presenting || !logOurs()) return;
      if (word.log === "clear") return void opts.log.clear();
      return say({ log: opts.log.on() ? opts.log.parts(true) : [] });
    }
    if (word.what === "making") {
      if (!saving || saving.id !== word.id || saving.making || saving.left < MENU_LIMITS2.saves || now() > saving.until) return;
      const held = saving;
      held.making = true;
      held.until = held.at + MENU_MAKING_MS;
      const from = world?.title || host();
      const waiting = () => saving === held && held.left === MENU_LIMITS2.saves;
      slow = setTimeout(() => {
        slow = null;
        if (waiting()) controls.say(`${from} is making it. It will be saved when it is ready.`);
      }, MAKING_SAID_MS);
      overdue = setTimeout(() => {
        overdue = null;
        if (!waiting()) return;
        saving = null;
        controls.say(`Nothing came from ${from} to save. Press again to try once more.`);
      }, Math.max(0, held.until - now()));
      return;
    }
    if (word.what === "save") {
      if (!saving || saving.id !== word.id || now() > saving.until || saving.left < 1) return;
      saving.left--;
      const kind = word.type.startsWith("video/") ? "clip" : "picture";
      const from = world?.title || host();
      const name = savedName(from, kind, word.type, /* @__PURE__ */ new Date());
      const own = opts.onSave ? opts.onSave(word.save, { name, world: from, kind, type: word.type }) : download(word.save, name);
      controls.say(typeof own === "string" && own ? own.slice(0, MENU_LIMITS2.say) : `${kind === "clip" ? "A clip" : "A picture"} from ${from} was saved${opts.onSave ? "" : " to this device"}.`);
      return;
    }
    if (word.what === "picture" && world) {
      const there = world.sections.some((s) => s.card && `${MENU_CARD_PICTURE}${s.id}` === word.id || s.rows.some((r) => r.id === word.id));
      if (!there) return;
      const before = pictures.get(word.id);
      pictures.set(word.id, word.picture);
      const turning = world.sections.some((s) => s.card?.turning && `${MENU_CARD_PICTURE}${s.id}` === word.id);
      if (turning) {
        if (before && before !== word.picture) before.close?.();
        return;
      }
      changed();
    }
  };
  hear.addEventListener("message", onMessage);
  const stopControls = controls.subscribe(() => {
    sayPlaying();
    if (speaks) {
      const settings = settingsNow();
      const text = JSON.stringify(settings);
      if (text !== saidSettings) {
        saidSettings = text;
        say({ settings });
      }
    }
    for (const fn of [...viewers]) fn();
    coversMayHaveChanged();
  });
  const rowOf = (id) => {
    if (!world || !id.startsWith(WORLDS)) return null;
    const rowId = id.slice(WORLDS.length);
    for (const s of world.sections) for (const row of s.rows) if (row.id === rowId) return row;
    return world.hand?.find((row) => row.id === rowId) ?? null;
  };
  const host = () => {
    try {
      return origin ? new URL(origin).host : "";
    } catch {
      return "";
    }
  };
  let menuOf = "kit";
  let worldAccent;
  const port = {
    // Whether the frame has the microphone, as this client lent it: only a client that lends it can say it hasn't. One
    // that has no way to lend it never lends on a press, so it takes the world's word for its row.
    view: () => {
      const view = mergeView(controls.view(), speaks ? world : null, { address: host(), pins: controls.pins, pictures, micLent: micLentNow(), ...worldAccent ? { accent: worldAccent } : {} });
      return logRows ? logRows.lay(view, speaks ? world : null) : view;
    },
    get menuOf() {
      return menuOf === "world" && speaks && world?.tile ? "world" : "kit";
    },
    set menuOf(next) {
      const to = next === "world" && speaks && world?.tile ? "world" : "kit";
      if (to === menuOf) return;
      menuOf = to;
      for (const fn of [...viewers]) fn();
    },
    // The world's tile, where it is a press of the world's own: said down to the one world that described it.
    pressWorld() {
      if (!speaks || !world?.tile?.press) return;
      if (!open) setTimeout(() => !open && frame.focus(), 0);
      controls.signal("press");
      say({ tile: true });
    },
    subscribe(fn) {
      viewers.add(fn);
      return () => void viewers.delete(fn);
    },
    run(id, typed, file) {
      if (!open) setTimeout(() => !open && frame.focus(), 0);
      if (!id.startsWith(WORLDS)) return controls.run(id, typed, file);
      const row = rowOf(id);
      if (!row || row.kind === "line") return false;
      if (row.kind === "file") {
        const kind = file ? menuFileKind(file.type) : null;
        if (!file || !kind || !row.accept?.includes(kind) || file.size < 1 || file.size > MENU_LIMITS2.file) return false;
        controls.signal("press");
        const name = file.name;
        pressed();
        say({ press: row.id, file: name === void 0 || menuFileName(name) ? file : file.slice(0, file.size, file.type) });
        return true;
      }
      if (row.kind === "save") {
        forget();
        const at = now();
        saving = { id: row.id, at, until: at + MENU_SAVE_MS, left: MENU_LIMITS2.saves, making: false };
      }
      controls.signal("press");
      pressed();
      if (row.id === MIC_ROW) micPressedAt = now();
      say({ press: row.id, ...row.kind === "field" && typed !== void 0 ? { field: typed.slice(0, MENU_LIMITS2.field) } : {} });
      return true;
    },
    say: (text, more) => controls.say(text, more),
    onSay(fn) {
      sayers.add(fn);
      const stop = controls.onSay(fn);
      return () => {
        sayers.delete(fn);
        stop();
      };
    },
    onUnsay(fn) {
      unsayers.add(fn);
      const stop = controls.onUnsay(fn);
      return () => {
        unsayers.delete(fn);
        stop();
      };
    },
    signal(name) {
      controls.signal(name);
      if (name === "menuTab") return void (open && say({ open: true, ...tabNow() }));
      if (name !== "menuOpen" && name !== "menuClose") return;
      open = name === "menuOpen";
      showKnows(open);
      say(open ? { open, ...tabNow() } : { open });
      coversMayHaveChanged();
      if (!open) frame.focus();
    },
    onSignal: (fn) => controls.onSignal(fn),
    setPinned: (tab, pinned) => controls.setPinned(tab, pinned),
    get presence() {
      return speaks && world ? world.level === "hidden" ? "hidden" : world.playing ? "quiet" : "full" : controls.presence;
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
    }
  };
  return {
    port,
    get origin() {
      return origin;
    },
    get speaks() {
      return speaks;
    },
    get world() {
      return world;
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    },
    attach(next) {
      menu = next;
      stopMenuCover();
      stopMenuCover = onCoverChange(next, coversMayHaveChanged);
      coversMayHaveChanged();
    },
    leave() {
      if (leaving) return;
      const from = origin;
      say({ go: "home" });
      if (!speaks) return void opts.home?.(false);
      leaving = setTimeout(() => {
        leaving = null;
        if (origin === from) opts.home?.(true);
      }, LEAVE_MS);
    },
    signOut() {
      say({ sign: "out" });
    },
    lendTab(section, o) {
      if (!speaks && section !== null) return;
      lending.lend(section, o);
    },
    hold(item, how = {}) {
      if (!speaks) return Promise.resolve(false);
      say({ settings: { holding: item ? { item, ...how.tints && Object.keys(how.tints).length ? { tints: how.tints } : {}, ...how.script ? { script: how.script } : {} } : "" } });
      const held = () => (world?.state.holding ?? "") === item;
      if (held()) return Promise.resolve(true);
      return new Promise((resolve) => {
        const done = (ok) => {
          clearTimeout(giveUp);
          watchers.delete(look);
          resolve(ok);
        };
        const look = () => void (held() && done(true));
        const giveUp = setTimeout(() => done(held()), HOLD_MS);
        watchers.add(look);
      });
    },
    dispose() {
      if (leaving) clearTimeout(leaving);
      if (fading) clearTimeout(fading);
      if (coloursBack) clearTimeout(coloursBack);
      if (coloursAre) controls.setTheme({});
      if (skinAre) controls.setSkin(void 0);
      forget();
      lending.drop();
      frame.removeEventListener("load", onLoad);
      hear.removeEventListener("message", onMessage);
      stopControls();
      if (coversTimer) clearTimeout(coversTimer);
      if (typeof removeEventListener === "function") removeEventListener("resize", onResize);
      watchFrame?.disconnect();
      stopMenuCover();
      stopButtons();
      watchers.clear();
      viewers.clear();
      sayers.clear();
      unsayers.clear();
      menu = null;
    }
  };
}
function signInRows(below, opts) {
  const state = () => below.world?.state;
  const where = () => below.world?.title || "this world";
  const guest = () => !!state()?.named && !!state()?.guest;
  return [
    {
      id: "world-sign-in",
      section: "you",
      icon: "key",
      hidden: () => !state() || state().named && !guest() || state().signIn === "none",
      label: () => state()?.signIn === "asking" ? "Asking your sign-in address\u2026" : state()?.signIn === "unanswered" ? "Your sign-in address didn't answer. Press to try again." : guest() ? "Other ways to sign in" : `Sign in to ${where()}`,
      detail: () => guest() && state()?.signIn === "ready" ? "A passkey, a password, or a new account" : "",
      short: "Sign in",
      act: () => opts.ask()
    },
    {
      id: "world-secure",
      section: "you",
      icon: "keep",
      hidden: () => !guest() || !opts.secure,
      label: "Keep this guest as your account",
      detail: "It becomes a real account, with everything it has",
      short: "Keep",
      act: () => opts.secure?.()
    },
    {
      id: "world-sign-out",
      section: "you",
      icon: "leave",
      hidden: () => !state()?.named || guest() || state()?.signOut === false,
      label: "Sign out",
      detail: () => `Here only: you become a guest in ${where()}`,
      short: "Sign out",
      act: () => below.signOut()
    }
  ];
}
export {
  LOOK_FADE_MS,
  LOOK_WAIT_MS,
  OWN_SIZE_TOLD,
  VISITOR_SWITCHES,
  WAVLAKE,
  addDeskControls,
  addSoundControls,
  addWavlakeControls,
  arriveWith,
  arrivesUnseen,
  askDeskMoving,
  changeSettings,
  chatSwitch,
  createSounds,
  createWavlake,
  currentSettings,
  deskMovingSwitch,
  drawnAtOwnSize,
  fullscreenAction,
  helpWords,
  keptSize,
  mergeView,
  modelsSwitch,
  mountMenu,
  picturesSwitch,
  portBelow,
  portHere,
  setArrivesUnseen,
  setDrawnAtOwnSize,
  signInRows,
  sizeSwitch,
  unseenSwitch,
  watchEscape
};
