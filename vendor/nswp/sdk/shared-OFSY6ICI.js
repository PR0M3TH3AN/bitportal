import {
  heardLatency,
  saidLatency,
  setSoundNudge
} from "./shared-FS7S2K2X.js";
import {
  arrivedSettings,
  handUp,
  reportSettings
} from "./shared-KHPXV2L6.js";

// packages/sdk/src/debug-log.ts
var browsers = {
  "quest-browser": "Quest Browser",
  bitbrowser: "BitBrowser",
  chrome: "Chrome",
  brave: "Brave",
  edge: "Edge",
  firefox: "Firefox",
  safari: "Safari",
  other: "Another browser"
};
var devices = {
  quest_3s: "Quest 3S",
  quest_3: "Quest 3",
  quest_pro: "Quest Pro",
  quest_2: "Quest 2",
  phone: "Phone",
  desktop: "Desktop",
  unspecified: "Device not given"
};
var heats = [
  "none",
  "light",
  "moderate",
  "severe",
  "critical"
];
var LOAD = {
  gpuPct: 100,
  cpuPct: 100,
  gpuMHz: 2e3,
  gpuMs: 6e4,
  ramUsedMiB: 65536,
  ramFreeMiB: 65536,
  heat: heats,
  slowed: 1,
  battery: 100,
  charging: 1,
  stale: 1e5,
  dropped: 1e5
};
var LOADS = Object.entries(LOAD);
var MAX_FIELDS = 8;
var EVENT_ROWS = 256;
var EVENT_SIZE = 3 + MAX_FIELDS;
var SECOND_ROWS = 600;
var SECOND_SIZE = 8;
var LOAD_ROWS = 60;
var LOAD_SIZE = 1 + LOADS.length;
var LOAD_EVERY_MS = 9500;
var KEEP_MS = 6e5;
var AWAY_MS = 1e4;
var MAX_BYTES = 8192;
var LIMIT = 2147483647;
var NAME = /^[a-z][a-z0-9]*(?:[-_][a-z0-9]+)*$/;
var whole = (n, max) => typeof n === "number" && n >= 0 ? Math.min(Math.round(n), max) : -1;
var about = (n) => {
  const unit2 = 10 ** Math.max(0, Math.floor(Math.log10(n || 1)) - 1);
  return Math.round(n / unit2) * unit2;
};
var listed = (mask, words) => words.filter((_, i) => mask & 1 << i);
var VERSION = /^\d{1,5}(?:\.\d{1,5}){0,3}$/;
var DAY = /^20\d\d-\d\d-\d\d$/;
var BUILD = /^(20\d\d-\d\d-\d\d)(?:[a-z]{1,2}|-[a-z]{1,12})?$/;
var isDay = (s) => {
  if (typeof s !== "string" || !DAY.test(s)) return false;
  const t = Date.parse(s);
  return t > 0 && new Date(t).toISOString().slice(0, 10) === s;
};
var isVersion = (s) => s === null || typeof s === "string" && VERSION.test(s);
var has = (names, s) => typeof s === "string" && Object.hasOwn(names, s);
var keys = (o, names) => !!o && typeof o === "object" && !Array.isArray(o) && Object.keys(o).join() === names;
function checkRan(r) {
  const o = r;
  return keys(
    r,
    "browser,browserVersion,engineVersion,browserBuild,device,deviceFrom,os,kit,day"
  ) && has(browsers, o.browser) && isVersion(o.browserVersion) && (o.engineVersion === null || isWhole(o.engineVersion, 999) && o.engineVersion > 0) && (o.browserBuild === null || o.browser === "bitbrowser" && typeof o.browserBuild === "string" && isDay(BUILD.exec(o.browserBuild)?.[1])) && has(devices, o.device) && (o.device === "unspecified" ? o.deviceFrom === null : o.deviceFrom === "browser" || o.deviceFrom === "person") && isVersion(o.os) && isVersion(o.kit) && isDay(o.day);
}
var canTellLoad = (r) => r?.browser === "bitbrowser" && r.device.startsWith("quest");
function isReading(name, v) {
  if (v === null) return true;
  if (name === "heat") return heats.includes(v);
  if (name === "slowed" || name === "charging") return typeof v === "boolean";
  return isWhole(v, LOAD[name]) && (name !== "battery" || v % 10 === 0) && (name !== "gpuMs" || v > 0);
}
var browserName = (r) => r ? browsers[r.browser] + (r.browserVersion ? " " + r.browserVersion : "") + (r.browserBuild ? ` (${r.browserBuild})` : "") : "Browser not recorded";
var noLoad = (r) => r?.browser === "quest-browser" ? "The Quest's own browser doesn't tell pages how hard the headset is working" : canTellLoad(r ?? null) ? "No figures for how hard the headset was working: BitBrowser gave none, or the app didn't ask" : "";
function loadWords(l) {
  const both = (v, unit2, by = 1) => Array.isArray(v) ? `${v[0] / by}${unit2}, ${v[1] / by}${unit2} in the highest second` : v / by + unit2;
  return [
    l.gpuPct === null ? "" : "graphics chip " + both(l.gpuPct, "%"),
    l.cpuPct === null ? "" : "processor " + both(l.cpuPct, "%"),
    l.gpuMHz === null ? "" : Array.isArray(l.gpuMHz) ? `graphics clock ${l.gpuMHz[1]} MHz, ${l.gpuMHz[0]} MHz at its lowest` : `graphics clock ${l.gpuMHz} MHz`,
    l.gpuMs === null ? "" : "graphics time " + both(l.gpuMs, " ms", 100),
    l.ramUsedMiB === null ? "" : `browser's memory ${l.ramUsedMiB} MiB`,
    l.ramFreeMiB === null ? "" : `memory free ${l.ramFreeMiB} MiB`,
    l.heat === null ? "" : `heat ${l.heat}`,
    l.slowed === null ? "" : l.slowed ? "slowed down to cool" : "not slowed by heat",
    l.battery === null ? "" : `battery ${l.battery}%`,
    l.charging === null ? "" : l.charging ? "charging" : "not charging",
    l.stale === null ? "" : `${l.stale} frames shown twice`,
    l.dropped === null ? "" : `${l.dropped} frames missed`
  ].filter(Boolean);
}
function checkSchema({ app, causes, events }) {
  const words = (list) => {
    if (!list.length || new Set(list).size !== list.length)
      throw Error("Empty or repeated words");
    for (const w of list)
      if (!NAME.test(w)) throw Error("Not a fixed name: " + w);
  };
  words([app]);
  if (causes.length > 30) throw Error("Too many causes");
  if (causes.length) words(causes);
  words(Object.keys(events));
  for (const fields of Object.values(events)) {
    const names = Object.keys(fields);
    if (names.length > MAX_FIELDS) throw Error("Too many fields");
    if (names.length) words(names);
    for (const f of Object.values(fields)) {
      if (typeof f === "number") {
        if (!Number.isSafeInteger(f) || f < 1 || f > LIMIT)
          throw Error("Bad limit");
      } else if ("any" in f) {
        if (f.any.length > 30) throw Error("Too many words");
        words(f.any);
      } else words(f);
    }
  }
}
function pack(r) {
  const size = () => JSON.stringify(r).length;
  while (size() > MAX_BYTES && r.seconds.length + r.load.length) {
    r.seconds.length = Math.floor(r.seconds.length * 0.8);
    r.load.length = Math.floor(r.load.length * 0.8);
  }
  while (size() > MAX_BYTES)
    r.events.length = Math.floor(r.events.length * 0.8);
  return r;
}
var DebugLog = class {
  rows = new Int32Array(EVENT_ROWS * EVENT_SIZE);
  secs = new Int32Array(SECOND_ROWS * SECOND_SIZE);
  written = 0;
  seconds = 0;
  // This second so far: start, last frame, frames, slow, worst, its causes,
  // level, draws, triangles, slow limit. In place, so a frame makes no garbage.
  now = new Float64Array(10);
  /** Set false to stop all recording, for a before and after on a headset. */
  on = true;
  marked = 0;
  before = 0;
  // The last frame's causes: an upload often lands a frame late.
  names;
  lists;
  loads = new Int32Array(LOAD_ROWS * LOAD_SIZE);
  loaded = 0;
  earlier;
  schema;
  about_;
  clock;
  store;
  constructor(schema, about2, clock = () => performance.now(), store) {
    this.schema = schema;
    this.about_ = about2;
    this.clock = clock;
    this.store = store;
    checkSchema(schema);
    this.names = Object.keys(schema.events);
    this.lists = Object.values(schema.events).map((f) => Object.entries(f));
    this.setHz(72);
    this.earlier = this.takeEarlier();
  }
  /** A frame is slow when it takes over one and a half refreshes. */
  setHz(hz) {
    if (hz > 0) this.now[9] = 1500 / hz;
  }
  /** The number for a cause, looked up once and kept for `cause`. */
  causeId(name) {
    return this.schema.causes.indexOf(name);
  }
  /** Something heavy happened in this frame. Safe while drawing. */
  cause(id) {
    if (id >= 0) this.marked |= 1 << id;
  }
  /** Once a frame, after the picture is drawn. Writes numbers in place, and one row a second. */
  frame(now, level = -1, draws = -1, triangles = -1) {
    if (!this.on) {
      this.now[1] = 0;
      return;
    }
    const s = this.now;
    const gap = now - s[1];
    const first2 = s[1] === 0;
    s[1] = now;
    if (first2 || !(gap >= 0 && gap < AWAY_MS)) {
      s[0] = now;
      s[2] = s[3] = s[4] = s[5] = 0;
      this.marked = this.before = 0;
      return;
    }
    s[2]++;
    if (gap > s[9]) s[3]++;
    if (gap > s[4]) {
      s[4] = gap;
      s[5] = this.marked | this.before;
    }
    this.before = this.marked;
    this.marked = 0;
    s[6] = level;
    s[7] = draws;
    s[8] = triangles;
    if (now - s[0] < 1e3) return;
    const at = this.seconds++ % SECOND_ROWS * SECOND_SIZE;
    this.secs[at] = now;
    this.secs[at + 1] = s[2];
    this.secs[at + 2] = s[3];
    this.secs[at + 3] = s[4] + 0.5;
    this.secs[at + 4] = s[5];
    this.secs[at + 5] = level;
    this.secs[at + 6] = draws;
    this.secs[at + 7] = triangles;
    s[0] = now;
    s[2] = s[3] = s[4] = s[5] = 0;
  }
  /** What BitBrowser said about the headset, every ten seconds. Sooner is ignored,
   * and so is any figure from a browser that can't know. */
  load(reading) {
    if (!this.on || !canTellLoad(this.about_.ran)) return;
    try {
      const now = this.clock();
      const last = (this.loaded - 1) % LOAD_ROWS * LOAD_SIZE;
      if (this.loaded && now - this.loads[last] < LOAD_EVERY_MS) return;
      const row = [now];
      for (const [name] of LOADS) {
        const v = reading[name] ?? null;
        row.push(
          v === null || !isReading(name, v) ? -1 : name === "heat" ? heats.indexOf(v) : Number(v)
        );
      }
      if (row.every((n, i) => !i || n < 0)) return;
      this.loads.set(row, this.loaded++ % LOAD_ROWS * LOAD_SIZE);
    } catch {
    }
  }
  /** One thing that happened. Anything not on the list is kept as unknown. */
  add(event, values = {}) {
    if (!this.on) return;
    try {
      const id = this.names.indexOf(event);
      if (id < 0) return;
      const row = new Int32Array(EVENT_SIZE);
      row[0] = this.clock();
      row[1] = 1;
      row[2] = id;
      this.lists[id].forEach(([name, field], i) => {
        const v = values[name];
        row[3 + i] = typeof field === "number" ? whole(v, field) : "any" in field ? Array.isArray(v) ? field.any.reduce(
          (m, w, b) => v.includes(w) ? m | 1 << b : m,
          0
        ) : -1 : field.indexOf(v);
      });
      const last = (this.written - 1) % EVENT_ROWS * EVENT_SIZE;
      if (this.written && row.every((n, i) => i < 2 || n === this.rows[last + i])) {
        this.rows[last] = row[0];
        this.rows[last + 1]++;
        return;
      }
      this.rows.set(row, this.written++ % EVENT_ROWS * EVENT_SIZE);
    } catch {
    }
  }
  /** What is on the device now, newest first. Not for use while drawing. */
  report() {
    const now = this.clock();
    const { app, causes } = this.schema;
    const events = [];
    const seconds = [];
    const ago = (t) => Math.max(0, Math.round((now - t) / 100));
    for (let i = this.written - 1; i >= 0 && i >= this.written - EVENT_ROWS; i--) {
      const at = i % EVENT_ROWS * EVENT_SIZE;
      const [t, times, id, ...cells] = this.rows.subarray(at, at + EVENT_SIZE);
      if (now - t > KEEP_MS) break;
      events.push([
        ago(t),
        times,
        this.names[id],
        ...this.lists[id].map(([, field], c) => {
          const n = cells[c];
          if (n < 0) return null;
          if (typeof field === "number") return n;
          return "any" in field ? listed(n, field.any) : field[n];
        })
      ]);
    }
    for (let i = this.seconds - 1; i >= 0 && i >= this.seconds - SECOND_ROWS; i--) {
      const at = i % SECOND_ROWS * SECOND_SIZE;
      const [t, frames, slow, worst, mask, level, draws, triangles] = this.secs.subarray(at, at + SECOND_SIZE);
      if (now - t > KEEP_MS) break;
      const known = (n) => n < 0 ? null : n;
      seconds.push([
        ago(t),
        frames,
        slow,
        worst,
        listed(mask, causes),
        known(level),
        draws < 0 ? null : about(draws),
        triangles < 0 ? null : about(triangles)
      ]);
    }
    const load = [];
    for (let i = this.loaded - 1; i >= 0 && i >= this.loaded - LOAD_ROWS; i--) {
      const at = i % LOAD_ROWS * LOAD_SIZE;
      const [t, ...cells] = this.loads.subarray(at, at + LOAD_SIZE);
      if (now - t > KEEP_MS) break;
      load.push([
        ago(t),
        ...LOADS.map(([name], c) => {
          const n = cells[c];
          if (n < 0) return null;
          if (name === "heat") return heats[n];
          return name === "slowed" || name === "charging" ? n === 1 : n;
        })
      ]);
    }
    const { ran, build } = this.about_;
    return {
      v: 2,
      app,
      build: /^[0-9a-f]{8}$/.test(build ?? "") ? build : null,
      ran: checkRan(ran) ? { ...ran } : null,
      events,
      seconds,
      load
    };
  }
  /** The report, cut to its size limit. Events stay; the oldest seconds go first. */
  packed() {
    return pack(this.report());
  }
  /** The page before this one, as a copy: checked when it was read, and cut to the
   * same limit. Its times count back from when that page closed, so describe it
   * with "before it closed". */
  previous() {
    return this.earlier && pack(structuredClone(this.earlier));
  }
  /** For a person to read or copy: this page, then the one before it. */
  text() {
    const now = describe(this.report(), this.schema);
    return this.earlier ? `${now}

The page before this one
${describe(this.earlier, this.schema, "before it closed")}` : now;
  }
  /** Keep the log for the next page, or for another page of the same site. For
   * `pagehide` and failures, never while drawing. */
  keep(store = this.store) {
    try {
      store?.setItem(
        keyOf(this.schema),
        JSON.stringify({ at: Date.now(), report: this.packed() })
      );
    } catch {
    }
  }
  /** Forget everything, here and in the tab. */
  clear() {
    this.written = this.seconds = this.loaded = 0;
    this.earlier = void 0;
    if (this.store) forgetKept(this.schema, this.store);
  }
  takeEarlier() {
    if (!this.store) return;
    const kept = readKept(this.schema, this.store);
    forgetKept(this.schema, this.store);
    return kept?.report;
  }
};
var keyOf = (schema) => "bitpulse.debug." + schema.app;
var DAY_MS = 864e5;
function forgetKept(schema, store) {
  try {
    store.removeItem(keyOf(schema));
  } catch {
  }
}
function readKept(schema, store, now = Date.now()) {
  try {
    const kept = JSON.parse(store.getItem(keyOf(schema)) ?? "null");
    const age = now - kept?.at;
    if (age >= 0 && age < DAY_MS && checkReport(kept.report, schema))
      return { at: kept.at, report: kept.report };
  } catch {
  }
  return;
}
var isWhole = (n, max = LIMIT) => Number.isSafeInteger(n) && n >= 0 && n <= max;
var isSet = (v, words) => Array.isArray(v) && new Set(v).size === v.length && v.every((w) => words.includes(w));
function checkReport(r, schema) {
  const o = r;
  return !!o && typeof o === "object" && Object.keys(o).join() === "v,app,build,ran,events,seconds,load" && o.v === 2 && o.app === schema.app && (o.build === null || typeof o.build === "string" && /^[0-9a-f]{8}$/.test(o.build)) && (o.ran === null || checkRan(o.ran)) && Array.isArray(o.events) && o.events.length <= EVENT_ROWS && o.events.every((row) => {
    if (!Array.isArray(row)) return false;
    const [ago, times, name, ...cells] = row;
    if (typeof name !== "string" || !Object.hasOwn(schema.events, name))
      return false;
    const fields = Object.values(schema.events[name]);
    return isWhole(ago, KEEP_MS / 100) && isWhole(times) && cells.length === fields.length && fields.every((f, i) => {
      const v = cells[i];
      if (v === null) return true;
      if (typeof f === "number") return isWhole(v, f);
      return "any" in f ? isSet(v, f.any) : f.includes(v);
    });
  }) && Array.isArray(o.seconds) && o.seconds.length <= SECOND_ROWS && o.seconds.every(
    (row) => Array.isArray(row) && row.length === SECOND_SIZE && isWhole(row[0], KEEP_MS / 100) && row.slice(1, 4).every((n) => isWhole(n)) && isSet(row[4], schema.causes) && row.slice(5).every((n) => n === null || isWhole(n))
  ) && Array.isArray(o.load) && o.load.length <= (canTellLoad(o.ran) ? LOAD_ROWS : 0) && o.load.every(
    (row) => Array.isArray(row) && row.length === LOAD_SIZE && isWhole(row[0], KEEP_MS / 100) && LOADS.every(([name], i) => isReading(name, row[i + 1]))
  );
}
function describe(r, schema, since = "ago") {
  const when = (tenths) => `${(tenths / 10).toFixed(1)} s ${since}`;
  const lines = [];
  for (const [ago, times, name, ...cells] of r.events) {
    const parts = Object.keys(schema.events[name]).flatMap((f, i) => {
      const v = cells[i];
      if (v === null || v === void 0) return [];
      return `${f} ${Array.isArray(v) ? v.join("+") || "none" : v}`;
    });
    const again = times > 1 ? ` \xD7${times}` : "";
    lines.push([ago, [name + again, ...parts].join(" \xB7 ")]);
  }
  for (const [
    ago,
    frames,
    slow,
    worst,
    causes,
    level,
    draws,
    tris
  ] of r.seconds) {
    if (!slow) continue;
    lines.push([
      ago,
      [
        `slow second \xB7 ${slow} of ${frames} frames late \xB7 worst ${worst} ms`,
        causes.length ? `with ${causes.join("+")}` : "",
        level === null ? "" : `level ${level}`,
        draws === null ? "" : `${draws} draws`,
        tris === null ? "" : `${tris} triangles`
      ].filter(Boolean).join(" \xB7 ")
    ]);
  }
  for (const [ago, ...cells] of r.load)
    lines.push([
      ago,
      [
        "headset",
        ...loadWords(
          Object.fromEntries(
            LOADS.map(([name], i) => [name, cells[i]])
          )
        )
      ].join(" \xB7 ")
    ]);
  const smooth = r.seconds.filter(([, , slow]) => !slow).length;
  return [
    [
      r.app,
      `build ${r.build ?? "?"}`,
      browserName(r.ran),
      ...r.ran ? [
        r.ran.engineVersion === null ? "" : `engine ${r.ran.engineVersion}`,
        devices[r.ran.device],
        r.ran.os === null ? "" : `headset software ${r.ran.os}`,
        r.ran.kit === null ? "" : `kit ${r.ran.kit}`,
        `${r.ran.day} UTC`
      ] : [],
      `${smooth} of ${r.seconds.length} seconds smooth`
    ].filter(Boolean).join(" \xB7 "),
    ...noLoad(r.ran) && !r.load.length ? [noLoad(r.ran)] : [],
    ...lines.reverse().sort((a, b) => b[0] - a[0]).map(([t, text]) => `${when(t)} \xB7 ${text}`)
  ].join("\n");
}

// packages/sdk/src/save-file.ts
function download(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.rel = "noopener";
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3e4);
}
function saveFile(blob, name) {
  if (handUp(blob)) return true;
  download(blob, name);
  return false;
}
var keptAt = null;
function setKeptElsewhere(to) {
  keptAt = to;
}
function keepsElsewhere() {
  return keptAt?.here() === true;
}
function keepElsewhere(blob, name) {
  return keepsElsewhere() ? keptAt.keep(blob, name).catch(() => false) : Promise.resolve(false);
}

// packages/sdk/src/sound-store.ts
import { cleanSoundNudge, SOUND_NUDGE } from "@nswp/core";
var CUES = [
  "step",
  // a footstep, walking
  "land",
  // arriving at the end of a jump: a step in a headset, or one taken at once
  "bump",
  // walking into something that can't be walked through
  "grab",
  "drop",
  "hover",
  "press",
  "menuOpen",
  "menuClose",
  "cross",
  // leaving through a door
  "arrive",
  // coming out of one
  "join",
  // someone is in the room who wasn't: the visitor, or another person
  "leave",
  "micOn",
  "micOff",
  "notice",
  // the kit has something to say
  "chat",
  // someone in the room wrote something: heard from where they stand
  "error"
];
var DRY_CUES = ["hover", "press", "menuOpen", "menuClose", "join", "leave", "micOn", "micOff", "notice", "error"];
var tone = (from, to, at, dur, gain, wave = "sine") => ({
  kind: "tone",
  wave,
  from,
  ...to === void 0 ? {} : { to },
  at,
  dur,
  gain
});
var noise = (band, at, dur, gain) => ({ kind: "noise", band, at, dur, gain });
var RECIPES = {
  step: [noise(850, 0, 0.06, 0.2), tone(120, 70, 0, 0.07, 0.16)],
  land: [tone(190, 62, 0, 0.16, 0.3), noise(480, 0, 0.11, 0.2)],
  bump: [tone(96, 58, 0, 0.12, 0.28, "triangle"), noise(260, 0, 0.05, 0.14)],
  grab: [tone(520, 780, 0, 0.07, 0.16, "triangle")],
  drop: [tone(700, 420, 0, 0.08, 0.16, "triangle")],
  hover: [tone(1400, void 0, 0, 0.025, 0.05)],
  press: [tone(880, 1320, 0, 0.05, 0.15, "triangle")],
  menuOpen: [tone(660, void 0, 0, 0.05, 0.12), tone(990, void 0, 0.05, 0.07, 0.12)],
  menuClose: [tone(990, void 0, 0, 0.05, 0.12), tone(660, void 0, 0.05, 0.07, 0.12)],
  cross: [tone(196, 784, 0, 0.5, 0.22), noise(1400, 0.05, 0.45, 0.07), tone(392, 1568, 0.1, 0.4, 0.08)],
  arrive: [tone(784, 392, 0, 0.42, 0.2), tone(1176, 588, 0.04, 0.38, 0.08), noise(900, 0, 0.2, 0.05)],
  join: [tone(523.25, void 0, 0, 0.09, 0.14), tone(783.99, void 0, 0.09, 0.14, 0.14)],
  leave: [tone(783.99, void 0, 0, 0.09, 0.12), tone(523.25, void 0, 0.09, 0.14, 0.12)],
  micOn: [tone(600, 900, 0, 0.08, 0.14)],
  micOff: [tone(900, 600, 0, 0.08, 0.14)],
  notice: [tone(1046.5, void 0, 0, 0.08, 0.09), tone(1318.5, void 0, 0.08, 0.12, 0.08)],
  // Two soft syllables, low and falling at the end, with a breath in front: somebody said something. It is two
  // octaves under the kit's own notice, which is high, clean and rises, so the two are never taken for each other.
  chat: [noise(1900, 0, 0.03, 0.06), tone(360, 440, 5e-3, 0.07, 0.15, "triangle"), tone(330, 262, 0.1, 0.11, 0.13, "triangle")],
  error: [tone(220, void 0, 0, 0.11, 0.13, "square"), tone(185, void 0, 0.14, 0.14, 0.13, "square")]
};
function cueRecipe(cue) {
  return RECIPES[cue];
}
var SOUND_LIMITS = {
  /** A world's own cue: a file this size at most, this long at most. Longer ones aren't sounds for something that happened. */
  cueBytes: 512 * 1024,
  cueSeconds: 3,
  /** Kinds of file a world may name. */
  extensions: ["ogg", "oga", "opus", "mp3", "m4a", "aac", "wav", "webm", "flac"],
  /** Files for one cue: one is chosen each time, so a sound heard often isn't the same sound every time. */
  variants: 6,
  /** Pieces of music for one place: they play in turn. */
  tracks: 8,
  /** The visitor's own songs: this many, each this size at most. */
  songs: 60,
  songBytes: 40 * 1024 * 1024,
  titleChars: 80
};
function ownSound(address, base) {
  if (typeof address !== "string" || address.length > 2e3) return null;
  let u;
  let b;
  try {
    b = new URL(base);
    u = new URL(address, b);
  } catch {
    return null;
  }
  if (u.origin !== b.origin || u.protocol !== "https:" && u.protocol !== "http:") return null;
  const ext = u.pathname.split(".").pop()?.toLowerCase() ?? "";
  if (!SOUND_LIMITS.extensions.includes(ext)) return null;
  u.hash = "";
  return u.href;
}
function ownSounds(value, base, limit) {
  const out = [];
  for (const v of Array.isArray(value) ? value : [value]) {
    const address = ownSound(v, base);
    if (address && !out.includes(address)) out.push(address);
    if (out.length >= limit) break;
  }
  return out;
}
function cleanTheme(input, base) {
  const out = { cues: {} };
  if (!input || typeof input !== "object") return out;
  const { cues, music, hum } = input;
  if (cues && typeof cues === "object") {
    for (const cue of CUES) {
      const v = cues[cue];
      if (v === null) out.cues[cue] = null;
      else if (v !== void 0) {
        const files2 = ownSounds(v, base, SOUND_LIMITS.variants);
        if (files2.length) out.cues[cue] = files2;
      }
    }
  }
  if (music === null) out.music = null;
  else if (music !== void 0) {
    const tracks = ownSounds(music, base, SOUND_LIMITS.tracks);
    if (tracks.length) out.music = tracks;
  }
  if (hum === null) out.hum = null;
  else if (hum !== void 0) {
    const address = ownSound(hum, base);
    if (address) out.hum = address;
  }
  return out;
}
function cleanKit(input, folder, playsOgg) {
  const out = { cues: {} };
  if (!input || typeof input !== "object") return out;
  const pick = (entry) => {
    if (!entry || typeof entry !== "object") return entry;
    const { ogg, mp3 } = entry;
    return playsOgg ? ogg ?? mp3 : mp3 ?? ogg;
  };
  const many = (value, limit) => ownSounds((Array.isArray(value) ? value : [value]).map(pick), folder, limit);
  const { cues, music, hum } = input;
  if (cues && typeof cues === "object") {
    for (const cue of CUES) {
      const files2 = many(cues[cue], SOUND_LIMITS.variants);
      if (files2.length) out.cues[cue] = files2;
    }
  }
  const tracks = many(music, SOUND_LIMITS.tracks);
  if (tracks.length) out.music = tracks;
  const h = ownSound(pick(hum), folder);
  if (h) out.hum = h;
  return out;
}
function pieceName(address) {
  let name = address;
  try {
    name = decodeURIComponent(new URL(address, "https://x.invalid/").pathname.split("/").pop() ?? "");
  } catch {
    name = address.split(/[/?#]/).filter(Boolean).pop() ?? "";
  }
  name = name.replace(/\.[a-z0-9]{2,5}$/i, "").replace(/[\u0000-\u001f]/g, "").trim();
  return name.slice(0, 60) || "a piece with no name";
}
var STEP_LEVEL = 0.45;
var JUMP_STEPS = { louder: 1.35, gap: 0.09 };
var STRIDE = 0.75;
var HEARD = { near: 2, far: 25, floor: 0.14, fall: 6 };
function heardFrom(place) {
  const d = Number.isFinite(place.distance) ? Math.max(0, place.distance) : HEARD.far;
  const beyond = Math.max(0, d - HEARD.near);
  const gain = Math.max(HEARD.floor, 1 / (1 + (beyond / HEARD.fall) ** 2));
  const along = Math.min(1, beyond / (HEARD.far - HEARD.near));
  const cutoff = Math.round(7e3 * (1100 / 7e3) ** along);
  const side = Number.isFinite(place.pan) ? Math.max(-1, Math.min(1, place.pan)) : 0;
  return { gain: Math.round(gain * 1e3) / 1e3, cutoff, pan: Math.round(side * 0.8 * 100) / 100, rate: 1 };
}
function stepShape(foot, random = Math.random) {
  const right = Math.abs(Math.trunc(foot)) % 2 === 1;
  const side = right ? 1 : -1;
  return {
    // Between a little over half and all of the step's level: a light tread now and then.
    gain: STEP_LEVEL * (0.6 + 0.4 * random()),
    // One foot falls a touch lower than the other, and each step is up to a semitone and a half either way.
    rate: (1 + side * 0.025) * Math.pow(2, (random() * 2 - 1) * (1.5 / 12)),
    cutoff: 1600 + random() * 3400,
    pan: side * (0.08 + random() * 0.1)
  };
}
var OTHERS_STEPS = { most: 4, far: 15, pace: 0.4, settle: 0.25 };
function stepsHeard(distances, most = OTHERS_STEPS.most, far = OTHERS_STEPS.far) {
  return distances.map((d, i) => ({ d, i })).filter((x) => Number.isFinite(x.d) && x.d <= far).sort((a, b) => a.d - b.d).slice(0, Math.max(0, most)).map((x) => x.i);
}
function stepHeardFrom(step, place) {
  const there = heardFrom(place);
  return { gain: Math.round(step.gain * there.gain * 1e3) / 1e3, rate: step.rate, cutoff: Math.min(step.cutoff, there.cutoff), pan: there.pan };
}
function createHolds(changed = () => {
}) {
  const holders = /* @__PURE__ */ new Map();
  return {
    set(name, on) {
      const key = `set:${name}`;
      if (on === holders.has(key)) return;
      if (on) holders.set(key, name);
      else holders.delete(key);
      changed();
    },
    hold(reason) {
      const token = Symbol(reason);
      holders.set(token, String(reason).slice(0, 60) || "held");
      changed();
      return () => {
        if (holders.delete(token)) changed();
      };
    },
    get held() {
      return holders.size > 0;
    },
    get reasons() {
      return [...holders.values()];
    }
  };
}
function nextVariant(count, last, random = Math.random) {
  if (count <= 1) return 0;
  if (last < 0 || last >= count) return Math.min(count - 1, Math.floor(random() * count));
  const i = Math.floor(random() * (count - 1));
  return i >= last ? i + 1 : i;
}
var DEFAULT_LEVELS = { off: false, effects: 0.7, music: 0.45, voices: 1, hearShared: false, shared: 0.7, hum: true, echo: true, words: true, nudge: 0 };
var LEVEL_STEPS = [0, 0.35, 0.7, 1];
var LEVEL_WORDS = ["off", "low", "medium", "high"];
var unit = (v, fallback) => typeof v === "number" && Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : fallback;
function cleanLevels(input) {
  const i = input && typeof input === "object" ? input : {};
  return {
    off: i.off === true,
    effects: unit(i.effects, DEFAULT_LEVELS.effects),
    music: unit(i.music, DEFAULT_LEVELS.music),
    voices: unit(i.voices, DEFAULT_LEVELS.voices),
    hearShared: i.hearShared === true,
    shared: unit(i.shared, DEFAULT_LEVELS.shared),
    hum: i.hum !== false,
    echo: i.echo !== false,
    words: i.words !== false,
    nudge: cleanSoundNudge(i.nudge) ?? 0
  };
}
function nextNudge(ms) {
  const { least, most, step } = SOUND_NUDGE;
  const now = cleanSoundNudge(ms) ?? 0;
  return now >= most ? least : now + step;
}
function nudgeWords(ms) {
  return ms > 0 ? `+${ms} ms` : ms < 0 ? `\u2212${-ms} ms` : "0 ms";
}
function levelStep(v) {
  let best = 0;
  LEVEL_STEPS.forEach((s, i) => {
    if (Math.abs(s - v) < Math.abs(LEVEL_STEPS[best] - v)) best = i;
  });
  return best;
}
function nextLevel(v) {
  return LEVEL_STEPS[(levelStep(v) + 1) % LEVEL_STEPS.length];
}
var MUSIC_RANGE = 12;
var MUSIC_SOURCES = 2;
var MUSIC_DUCK = 0.35;
function musicToHear(sharing, hear) {
  if (!hear) return [];
  return sharing.filter((s) => !s.refused && Number.isFinite(s.metres) && s.metres <= MUSIC_RANGE).sort((a, b) => a.metres - b.metres || a.pubkey.localeCompare(b.pubkey)).slice(0, MUSIC_SOURCES).map((s) => s.pubkey);
}
function musicFade(metres) {
  if (!(metres >= 0)) return 0;
  const near = 2;
  if (metres <= near) return 1;
  if (metres >= MUSIC_RANGE) return 0;
  const t = (metres - near) / (MUSIC_RANGE - near);
  return (1 - t) * (1 - t);
}
function seeded(seed) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  let a = h >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
var ROOTS = [98, 110, 116.54, 130.81, 146.83, 155.56];
var SCALES = [
  [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3],
  // major pentatonic: open, bright
  [1, 6 / 5, 4 / 3, 3 / 2, 9 / 5],
  // minor pentatonic: darker
  [1, 9 / 8, 4 / 3, 3 / 2, 16 / 9],
  // suspended: unresolved, still
  [1, 5 / 4, 3 / 2, 15 / 8, 9 / 4]
  // major seventh: warm
];
function ambiencePlan(seed) {
  const r = seeded(`ambience:${seed}`);
  const root = ROOTS[Math.floor(r() * ROOTS.length)];
  const scale = SCALES[Math.floor(r() * SCALES.length)];
  const fifth = scale.includes(3 / 2) ? 3 / 2 : scale[3];
  const drones = [1, fifth, 2, scale[2] * 2].map((m) => ({ hz: root * m, detune: (r() - 0.5) * 14, swell: 11 + r() * 18 }));
  const least = 3.5 + r() * 3;
  return { root, scale, drones, colour: 500 + r() * 900, gap: [least, least + 3 + r() * 4] };
}
function songTitle(fileName) {
  const raw = typeof fileName === "string" ? fileName : "";
  const cleaned = raw.split(/[\\/]/).pop().replace(/\.[a-z0-9]{1,5}$/i, "").normalize("NFC").replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff]/g, " ").replace(/[_\s]+/g, " ").trim();
  return [...cleaned].slice(0, SOUND_LIMITS.titleChars).join("").trim() || "A song";
}
function cleanSongs(input) {
  if (!Array.isArray(input)) return [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const s of input) {
    if (!s || typeof s !== "object") continue;
    const { id, title, size, at } = s;
    if (typeof id !== "string" || !/^[a-z0-9-]{4,40}$/.test(id) || seen.has(id)) continue;
    seen.add(id);
    out.push({ id, title: songTitle(title), size: typeof size === "number" && size > 0 ? Math.floor(size) : 0, at: typeof at === "number" && at > 0 ? Math.floor(at) : 0 });
    if (out.length >= SOUND_LIMITS.songs) break;
  }
  return out;
}
var JUKE_REPEATS = ["off", "all", "one"];
var DEFAULT_HOW = { shuffle: false, repeat: "all", bar: false };
var SKIP_SECONDS = 15;
var RESTART_AFTER = 3;
function cleanHow(input) {
  const h = input && typeof input === "object" ? input : {};
  return { shuffle: h.shuffle === true, repeat: JUKE_REPEATS.includes(h.repeat) ? h.repeat : DEFAULT_HOW.repeat, bar: h.bar === true };
}
function songClock(seconds) {
  const s = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const two = (n) => String(n).padStart(2, "0");
  const [h, m, sec] = [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60];
  return h ? `${h}:${two(m)}:${two(sec)}` : `${m}:${two(sec)}`;
}
function shuffledSongs(ids, first2, random = Math.random) {
  const rest = ids.filter((id) => id !== first2);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return first2 !== null && ids.includes(first2) ? [first2, ...rest] : rest;
}
function songBeside(order, current, step, round) {
  if (order.length === 0) return null;
  const at = current === null ? -1 : order.indexOf(current);
  if (at === -1) return order[0];
  const to = at + step;
  if (to >= 0 && to < order.length) return order[to];
  return round ? order[(to + order.length) % order.length] : null;
}
function songRefusal(file, have) {
  const ext = (file.name ?? "").split(".").pop()?.toLowerCase() ?? "";
  const isSound = (file.type ?? "").startsWith("audio/") || SOUND_LIMITS.extensions.includes(ext);
  if (!isSound) return "That isn't a sound file.";
  if (!file.size) return "That file is empty.";
  if (file.size > SOUND_LIMITS.songBytes) return `That file is over ${Math.round(SOUND_LIMITS.songBytes / 1024 / 1024)} MB, which is more than is kept here.`;
  if (have >= SOUND_LIMITS.songs) return `${SOUND_LIMITS.songs} songs are kept here at most. Take one out first.`;
  return null;
}

// packages/sdk/src/own-size.ts
var SIZE_KEY = "nswp:size";
var OWN_SIZE_KEY = "nswp:own-size";
var OWN_SIZE_TOLD = "Others are told your eye height, your reach, and whether you are seated, so that your Docent is your size.";
var ownSizeOn = null;
var ownSizeKept;
var ownSizeWatchers = /* @__PURE__ */ new Set();
var ownSizeTell = () => {
  for (const fn of [...ownSizeWatchers]) fn();
};
var ownSizeStore = (key, value) => {
  try {
    if (value === null) globalThis.localStorage?.removeItem(key);
    else globalThis.localStorage?.setItem(key, value);
  } catch {
  }
};
var ownSizeStored = (key) => {
  try {
    return globalThis.localStorage?.getItem(key) ?? null;
  } catch {
    return null;
  }
};
function drawnAtOwnSize() {
  if (ownSizeOn !== null) return ownSizeOn;
  const came = arrivedSettings().ownSize;
  ownSizeOn = came ?? ownSizeStored(OWN_SIZE_KEY) !== "off";
  if (came !== void 0) ownSizeStore(OWN_SIZE_KEY, came ? null : "off");
  reportSettings(
    "ownSize",
    () => ownSizeOn === false ? { ownSize: false } : {},
    (said) => void (typeof said.ownSize === "boolean" && said.ownSize !== ownSizeOn && setDrawnAtOwnSize(said.ownSize))
  );
  reportSettings(
    "size",
    () => ownSizeOn === false ? { size: "" } : keptSize() ? { size: keptSize() } : {},
    // Their own client says their size: from a reading in the world before, or another of its pages.
    (said) => {
      if (said.size === "") return void keepSize(null);
      if (said.size && ownSizeOn !== false) keepSize(said.size);
    }
  );
  return ownSizeOn;
}
function setDrawnAtOwnSize(on) {
  drawnAtOwnSize();
  ownSizeOn = on;
  ownSizeStore(OWN_SIZE_KEY, on ? null : "off");
  if (!on) keepSize(null);
  ownSizeTell();
}
function keptSize() {
  if (!drawnAtOwnSize()) return null;
  if (ownSizeKept !== void 0) return ownSizeKept;
  const came = arrivedSettings().size;
  if (came && typeof came === "object") return ownSizeKept = came;
  try {
    const kept = JSON.parse(ownSizeStored(SIZE_KEY) ?? "null");
    ownSizeKept = kept && typeof kept.eye === "number" && typeof kept.reach === "number" ? { eye: kept.eye, reach: kept.reach, sitting: kept.sitting === true } : null;
  } catch {
    ownSizeKept = null;
  }
  return ownSizeKept;
}
function keepSize(next) {
  ownSizeKept = next;
  ownSizeStore(SIZE_KEY, next ? JSON.stringify(next) : null);
  ownSizeTell();
}
function onOwnSizeChange(fn) {
  ownSizeWatchers.add(fn);
  return () => void ownSizeWatchers.delete(fn);
}
var sizeSwitch = (controls) => [
  {
    id: "look-size",
    section: "look",
    icon: "you",
    on: () => drawnAtOwnSize(),
    label: () => drawnAtOwnSize() ? "Drawn at my own size: on" : "Drawn at my own size: off, the standard Docent",
    short: "My size",
    act: () => {
      setDrawnAtOwnSize(!drawnAtOwnSize());
      controls.say(drawnAtOwnSize() ? `In a headset your Docent is drawn at your size. ${OWN_SIZE_TOLD}` : "Your size is not measured or told to anyone, here or in the next world: others see the standard Docent.");
    }
  },
  { id: "look-size-told", section: "look", kind: "line", icon: "you", on: () => drawnAtOwnSize(), label: OWN_SIZE_TOLD, act: () => {
  } }
];

// packages/sdk/src/sound.ts
import { VISITOR_DEFAULTS } from "@nswp/core";
import { cleanAcoustics } from "@nswp/core";

// packages/sdk/src/sound-note.ts
var SOUND_PLACE_WORDS = {
  none: "This place has no music of its own.",
  world: "This place plays its own music.",
  kit: "This place plays the music every world starts with.",
  made: "This place's music is made by your browser, from its name."
};
var SOUND_OWN_WORDS = "Your own music is kept in this browser, for this site, and only you hear it.";
var SOUND_OFF_WORDS = "All sound is off.";
function soundNote(music, off) {
  return `${off ? `${SOUND_OFF_WORDS} ` : ""}${SOUND_PLACE_WORDS[music]} ${SOUND_OWN_WORDS}`;
}
var without = (note, words) => words.reduce((n, w) => n.split(w).join(""), note).replace(/\s+/g, " ").trim();
function soundNoteAbove(clients, worlds) {
  return {
    clients: without(clients, Object.values(SOUND_PLACE_WORDS)),
    worlds: without(worlds, [SOUND_OWN_WORDS, SOUND_OFF_WORDS])
  };
}

// packages/sdk/src/file-store.ts
var DB = "nswp-panels";
function files() {
  return new Promise((resolve, reject) => {
    const open = indexedDB.open(DB, 1);
    open.onupgradeneeded = () => open.result.createObjectStore("files");
    open.onsuccess = () => resolve(open.result);
    open.onerror = () => reject(open.error);
  });
}
async function fileStore(mode, run) {
  try {
    const db = await files();
    return await new Promise((resolve, reject) => {
      const request = run(db.transaction("files", mode).objectStore("files"));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  } catch {
    return void 0;
  }
}

// packages/sdk/src/room-echo.ts
import { roomImpulse } from "@nswp/core";
var BUTTERWORTH_DB = -3.0103;
var NETWORK_DELAYS = [0.0297, 0.0371, 0.0411, 0.0437];
function createRoomBus(ctx, reverb = null) {
  const input = ctx.createGain();
  const output = ctx.createGain();
  const dry = ctx.createGain();
  input.connect(dry).connect(output);
  let made = null;
  let now = null;
  let heard = true;
  const wetLevel = () => now && heard ? now.wet : 0;
  const build = (r) => {
    const pre = ctx.createDelay(1);
    pre.delayTime.value = r.predelay;
    const dull = ctx.createBiquadFilter();
    dull.type = "lowpass";
    dull.frequency.value = r.tone;
    dull.Q.value = BUTTERWORTH_DB;
    const wet = ctx.createGain();
    wet.gain.value = 0;
    const nodes = [pre, dull, wet];
    input.connect(pre);
    if (r.way === "room") {
      const echo = ctx.createConvolver();
      echo.normalize = false;
      const [left, right] = roomImpulse(ctx.sampleRate, r);
      const buffer = ctx.createBuffer(2, left.length, ctx.sampleRate);
      buffer.copyToChannel(left, 0);
      buffer.copyToChannel(right, 1);
      echo.buffer = buffer;
      pre.connect(echo).connect(dull);
      nodes.push(echo);
    } else {
      const a = Math.exp(-2 * Math.PI * r.tone / ctx.sampleRate);
      const shared = ctx.createGain();
      shared.gain.value = -2 / NETWORK_DELAYS.length;
      nodes.push(shared);
      const lines = NETWORK_DELAYS.map((d) => {
        const delay = ctx.createDelay(0.1);
        delay.delayTime.value = d;
        const back = ctx.createGain();
        back.gain.value = Math.pow(10, -3 * d / r.decay);
        const damp = ctx.createIIRFilter([1 - a], [1, -a]);
        pre.connect(delay);
        delay.connect(damp).connect(back);
        back.connect(delay);
        back.connect(shared);
        nodes.push(delay, back, damp);
        return { delay, back };
      });
      for (const l of lines) shared.connect(l.delay);
      const sum = ctx.createGain();
      sum.gain.value = 0.25;
      for (const l of lines) l.back.connect(sum);
      sum.connect(dull);
      nodes.push(sum);
    }
    dull.connect(wet).connect(output);
    return { nodes, wet };
  };
  const takeApart = (m) => {
    for (const n of m.nodes) {
      try {
        n.disconnect();
      } catch {
      }
    }
    try {
      input.disconnect(m.nodes[0]);
    } catch {
    }
  };
  const fadeTo = (m, level) => {
    const t = ctx.currentTime;
    m.wet.gain.cancelScheduledValues(t);
    m.wet.gain.setTargetAtTime(level, t, 0.15);
  };
  const bus = {
    input,
    output,
    get reverb() {
      return now;
    },
    get heard() {
      return heard;
    },
    set(r) {
      const old = made;
      now = r;
      made = r ? build(r) : null;
      if (made) fadeTo(made, wetLevel());
      if (old) {
        fadeTo(old, 0);
        setTimeout(() => takeApart(old), 1e3);
      }
    },
    setHeard(on) {
      heard = on;
      if (made) fadeTo(made, wetLevel());
    },
    dispose() {
      if (made) takeApart(made);
      made = null;
      input.disconnect();
      dry.disconnect();
      output.disconnect();
    }
  };
  if (reverb) bus.set(reverb);
  return bus;
}

// packages/sdk/src/sound.ts
var KIT_LIMITER = { threshold: -14, knee: 10, ratio: 12, attack: 3e-3, release: 0.25 };
var FOREIGN_SOUND = { seconds: 4, peak: 0.7, fades: 25, gone: 45 };
function signalCue(name) {
  if (name === "message") return "notice";
  if (!VISITOR_DEFAULTS.notificationSounds && ["notice", "leave", "chat", "arrive", "error"].includes(name)) return;
  return CUES.includes(name) ? name : void 0;
}
var GAP = { step: 0.14, hover: 0.08, bump: 0.5, land: 0.2, notice: 0.25, chat: 0.3 };
var JUMP = 1.2;
function createSounds(o = {}) {
  const ctx = o.context ?? new AudioContext();
  const base = o.base ?? location.href;
  const theme = cleanTheme(o.theme, base);
  const levelsKey = o.keep?.levels ?? "nswp:sound";
  const songsKey = o.keep?.songs ?? "nswp:jukebox";
  const howKey = o.keep?.how ?? "nswp:jukebox:how";
  const read = (key) => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "null");
    } catch {
      return null;
    }
  };
  const write = (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  };
  const came = arrivedSettings().sound;
  let levels = cleanLevels({ ...read(levelsKey), ...came });
  let songs = cleanSongs(read(songsKey));
  let how = cleanHow(read(howKey));
  let disposed = false;
  if (came) write(levelsKey, levels);
  const stopReporting = reportSettings(
    "sound",
    () => ({ sound: { off: levels.off, effects: levels.effects, music: levels.music, voices: levels.voices, hum: levels.hum, echo: levels.echo, words: levels.words, nudge: levels.nudge } }),
    // Their client's menu changed a volume (settings.ts, `changeSettings`): as their own hand on it here would.
    (now) => {
      if (!now.sound || disposed) return;
      levels = cleanLevels({ ...levels, ...now.sound });
      write(levelsKey, levels);
      apply();
      changed();
    }
  );
  const master = ctx.createGain();
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = KIT_LIMITER.threshold;
  limiter.knee.value = KIT_LIMITER.knee;
  limiter.ratio.value = KIT_LIMITER.ratio;
  limiter.attack.value = KIT_LIMITER.attack;
  limiter.release.value = KIT_LIMITER.release;
  const meter = ctx.createAnalyser();
  meter.fftSize = 1024;
  master.connect(limiter);
  limiter.connect(meter);
  limiter.connect(ctx.destination);
  const effects = ctx.createGain();
  let voices;
  const placeMusic = ctx.createGain();
  const ownMusic = ctx.createGain();
  const placeOut = ctx.createGain();
  const room = createRoomBus(ctx, cleanAcoustics(o.acoustics).reverb);
  const ui = ctx.createGain();
  effects.connect(placeOut);
  placeMusic.connect(placeOut);
  placeOut.connect(room.input);
  room.output.connect(limiter);
  ownMusic.connect(master);
  ui.connect(master);
  const humGain = ctx.createGain();
  humGain.connect(placeMusic);
  const listeners = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of listeners) {
      try {
        fn(levels);
      } catch (err) {
        console.error("nswp-sdk sound listener failed", err);
      }
    }
  };
  const holds = createHolds(() => apply());
  const juke = { audio: null, url: "", current: null, playing: false, tap: null };
  const apply = () => {
    const t = ctx.currentTime;
    master.gain.setTargetAtTime(levels.off ? 0 : 1, t, 0.05);
    placeOut.gain.setTargetAtTime(levels.off ? 0 : 1, t, 0.05);
    effects.gain.setTargetAtTime(levels.effects, t, 0.05);
    voices?.gain.setTargetAtTime(levels.voices, t, 0.05);
    ui.gain.setTargetAtTime(levels.effects, t, 0.05);
    room.setHeard(levels.echo);
    setSoundNudge(levels.nudge);
    placeMusic.gain.setTargetAtTime(levels.music * (juke.playing || holds.held ? 0.1 : 1), t, 0.4);
    ownMusic.gain.setTargetAtTime(levels.music, t, 0.05);
    humGain.gain.setTargetAtTime(levels.hum ? 1 : 0, t, 0.3);
  };
  apply();
  let noiseBuffer = null;
  const noise2 = () => {
    if (noiseBuffer) return noiseBuffer;
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    return noiseBuffer;
  };
  const playPart = (p, when, to = effects, rate = 1) => {
    const start = when + p.at;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(p.gain, start + Math.min(6e-3, p.dur / 3));
    gain.gain.exponentialRampToValueAtTime(8e-4, start + p.dur);
    gain.connect(to);
    if (p.kind === "tone") {
      const osc = ctx.createOscillator();
      osc.type = p.wave;
      osc.frequency.setValueAtTime(p.from * rate, start);
      if (p.to !== void 0) osc.frequency.exponentialRampToValueAtTime(p.to * rate, start + p.dur);
      osc.connect(gain);
      osc.start(start);
      osc.stop(start + p.dur + 0.02);
    } else {
      const src = ctx.createBufferSource();
      src.buffer = noise2();
      const band = ctx.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = p.band * rate;
      band.Q.value = 1.1;
      src.connect(band);
      band.connect(gain);
      src.start(start, Math.random() * 0.5);
      src.stop(start + p.dur + 0.02);
    }
  };
  const CUE_LOUDNESS = 0.14;
  const loudnessOf = (buffer) => {
    let sum = 0;
    let n = 0;
    for (let c = 0; c < buffer.numberOfChannels; c++) {
      const data = buffer.getChannelData(c);
      for (let i = 0; i < data.length; i += 4) {
        sum += data[i] * data[i];
        n++;
      }
    }
    return n ? Math.sqrt(sum / n) : 0;
  };
  const loadCue = async (address) => {
    try {
      const res = await fetch(address);
      if (!res.ok) return null;
      const bytes = await res.arrayBuffer();
      if (bytes.byteLength > SOUND_LIMITS.cueBytes) return null;
      const buffer = await ctx.decodeAudioData(bytes);
      if (buffer.duration > SOUND_LIMITS.cueSeconds || disposed) return null;
      const loud = loudnessOf(buffer);
      return { buffer, gain: loud > CUE_LOUDNESS ? CUE_LOUDNESS / loud : 1 };
    } catch {
      return null;
    }
  };
  const own = /* @__PURE__ */ new Map();
  const fromKit = /* @__PURE__ */ new Map();
  const loadInto = (into, files2) => {
    for (const [cue, addresses] of Object.entries(files2)) {
      for (const address of addresses ?? []) {
        void loadCue(address).then((loaded) => {
          if (loaded) into.set(cue, [...into.get(cue) ?? [], loaded]);
        });
      }
    }
  };
  let kit = { cues: {} };
  const kitReady = o.kit ? (async () => {
    try {
      const folder = new URL(o.kit.endsWith("/") ? o.kit : `${o.kit}/`, base).href;
      const res = await fetch(new URL("sounds.json", folder).href);
      if (!res.ok) return;
      const playsOgg = new Audio().canPlayType('audio/ogg; codecs="opus"') !== "";
      kit = cleanKit(await res.json(), folder, playsOgg);
    } catch {
    }
  })() : Promise.resolve();
  const fetchesMay = o.fetchAfter ? Promise.resolve(o.fetchAfter).then(() => {
  }, () => {
  }) : Promise.resolve();
  let cuesAsked = false;
  const loadCues = () => {
    if (cuesAsked || disposed) return;
    cuesAsked = true;
    void fetchesMay.then(() => {
      if (!disposed) loadInto(own, theme.cues);
    });
    void Promise.all([kitReady, fetchesMay]).then(() => {
      if (disposed) return;
      const rest = Object.fromEntries(Object.entries(kit.cues).filter(([cue]) => theme.cues[cue] === void 0));
      loadInto(fromKit, rest);
    });
  };
  const last = /* @__PURE__ */ new Map();
  const lastVariant = /* @__PURE__ */ new Map();
  let foot = 0;
  const shaped = (shape) => {
    const soft = ctx.createBiquadFilter();
    soft.type = "lowpass";
    soft.frequency.value = shape.cutoff;
    soft.Q.value = 0.5;
    const level = ctx.createGain();
    level.gain.value = shape.gain;
    soft.connect(level);
    if (typeof ctx.createStereoPanner === "function") {
      const side = ctx.createStereoPanner();
      side.pan.value = shape.pan;
      level.connect(side);
      side.connect(effects);
    } else level.connect(effects);
    return soft;
  };
  let foreignPlayed = 0;
  const play = (cue, from) => {
    if (!VISITOR_DEFAULTS.notificationSounds && (cue === "arrive" || cue === "leave" || cue === "chat")) return;
    if (disposed || levels.off || levels.effects <= 0 || ctx.state !== "running") return;
    if (theme.cues[cue] === null) return;
    const now = ctx.currentTime;
    if (now - (last.get(cue) ?? -1) < (GAP[cue] ?? 0.03)) return;
    last.set(cue, now);
    sound(cue, now, from);
  };
  const sound = (cue, at, from, louder = 1) => {
    const now = at;
    const stepped = cue === "step" ? stepShape(foot++) : null;
    const shape = stepped ? from ? stepHeardFrom(stepped, from) : { ...stepped, gain: stepped.gain * louder } : from ? heardFrom(from) : null;
    const out = shape ? shaped(shape) : DRY_CUES.includes(cue) ? ui : effects;
    const files2 = own.get(cue) ?? fromKit.get(cue);
    if (files2?.length) {
      const which = nextVariant(files2.length, lastVariant.get(cue) ?? -1);
      lastVariant.set(cue, which);
      const src = ctx.createBufferSource();
      src.buffer = files2[which].buffer;
      if (shape) src.playbackRate.value = shape.rate;
      const level = ctx.createGain();
      level.gain.value = files2[which].gain;
      src.connect(level);
      level.connect(out);
      src.start(now);
      return;
    }
    for (const part of cueRecipe(cue)) playPart(part, now + 5e-3, out, shape?.rate ?? 1);
  };
  const jumped = () => {
    if (disposed || levels.off || levels.effects <= 0 || ctx.state !== "running") return;
    if (theme.cues.step === null) return;
    const now = ctx.currentTime;
    sound("step", now, void 0, JUMP_STEPS.louder);
    sound("step", now + JUMP_STEPS.gap, void 0, JUMP_STEPS.louder);
    last.set("step", now + JUMP_STEPS.gap);
  };
  const landed = () => {
    if (typeof theme.cues.land === "string") return play("land");
    if (theme.cues.land === null) return;
    if (disposed || levels.off || levels.effects <= 0 || ctx.state !== "running") return;
    const now = ctx.currentTime;
    if (now - (last.get("land") ?? -1) < (GAP.land ?? 0.03)) return;
    last.set("land", now);
    jumped();
  };
  let walked = 0;
  let stepsFrom = 0;
  const moved = (metres) => {
    if (!(metres > 5e-4)) return;
    if (metres > JUMP) {
      walked = 0;
      return landed();
    }
    walked += metres;
    if (walked >= STRIDE) {
      walked = 0;
      play("step");
    }
  };
  const loopPlayer = (tracks, into, opts = {}) => {
    const fade = opts.fade ?? 2;
    const out = ctx.createGain();
    out.gain.value = opts.gain ?? 1;
    out.connect(into);
    const deck = () => {
      const audio = new Audio();
      audio.preload = "auto";
      const gain = ctx.createGain();
      gain.gain.value = 0;
      ctx.createMediaElementSource(audio).connect(gain);
      gain.connect(out);
      return { audio, gain };
    };
    const decks = [deck(), deck()];
    let active = 0;
    let index = 0;
    let heard = 0;
    let turning = false;
    let stopped = false;
    const curve = (rising) => Float32Array.from({ length: 32 }, (_, k) => (rising ? Math.sin : Math.cos)(k / 31 * Math.PI / 2));
    const turn = () => {
      if (turning || stopped) return;
      turning = true;
      const from = decks[active];
      const to = decks[1 - active];
      index = (index + 1) % tracks.length;
      to.audio.src = tracks[index];
      to.audio.currentTime = 0;
      void to.audio.play().then(
        () => {
          const t = ctx.currentTime + 0.02;
          from.gain.gain.cancelScheduledValues(t);
          to.gain.gain.cancelScheduledValues(t);
          from.gain.gain.setValueCurveAtTime(curve(false), t, fade);
          to.gain.gain.setValueCurveAtTime(curve(true), t, fade);
          active = 1 - active;
          heard = index;
          opts.onTurn?.();
          setTimeout(() => {
            from.audio.pause();
            turning = false;
          }, (fade + 0.1) * 1e3);
        },
        () => {
          turning = false;
        }
      );
    };
    for (const d of decks) {
      d.audio.addEventListener("timeupdate", () => {
        if (d !== decks[active] || !Number.isFinite(d.audio.duration)) return;
        if (d.audio.duration - d.audio.currentTime <= fade + 0.35) turn();
      });
      d.audio.addEventListener("ended", () => {
        if (d === decks[active]) turn();
      });
      d.audio.addEventListener("error", () => {
        if (stopped || d !== decks[active] || turning) return;
        stopped = true;
        opts.onFail?.();
      });
    }
    const first2 = decks[0];
    first2.audio.src = tracks[0];
    void first2.audio.play().then(
      () => first2.gain.gain.setTargetAtTime(1, ctx.currentTime, 0.8),
      () => {
      }
    );
    return {
      stop() {
        stopped = true;
        for (const d of decks) {
          d.audio.pause();
          d.audio.removeAttribute("src");
        }
        out.disconnect();
      },
      /** How many times one piece has handed on to the next. For tests. */
      get index() {
        return index;
      },
      /** Where the piece that is heard now is kept. */
      get now() {
        return tracks[heard];
      },
      get count() {
        return tracks.length;
      },
      /** Hand on to the next piece now. */
      next() {
        if (tracks.length < 2 || turning || stopped) return false;
        turn();
        return true;
      }
    };
  };
  let kind = theme.music === null ? "none" : theme.music ? "world" : "made";
  let stopMusic = null;
  let pieces = null;
  let stopHum = null;
  let humAddress = null;
  let musicAsked = false;
  const startMusic = () => {
    if (musicAsked || disposed) return;
    musicAsked = true;
    loadCues();
    void Promise.all([kitReady, fetchesMay]).then(() => {
      if (disposed) return;
      humAddress = theme.hum === null ? null : theme.hum ?? kit.hum ?? null;
      if (humAddress) stopHum = loopPlayer([humAddress], humGain, { gain: 0.55 }).stop;
      readyForPlaylist = true;
      if (!o.manualMusic || requested) startPlaylist();
    });
  };
  let readyForPlaylist = false, requested = false;
  const startPlaylist = () => {
    const tracks = theme.music === null ? null : theme.music ?? kit.music ?? null;
    if (theme.music) kind = "world";
    else if (theme.music === void 0 && kit.music) kind = "kit";
    changed();
    if (theme.music === null) return;
    if (tracks) {
      const player2 = loopPlayer(tracks, placeMusic, {
        gain: 0.6,
        onTurn: () => changed(),
        onFail: () => {
          stopMusic?.();
          pieces = null;
          kind = "made";
          stopMusic = madeMusic();
          changed();
        }
      });
      pieces = player2;
      stopMusic = player2.stop;
      changed();
      return;
    }
    stopMusic = madeMusic();
  };
  const madeMusic = () => {
    const plan = ambiencePlan(o.seed ?? location.host);
    const bed = ctx.createGain();
    bed.gain.value = 0.12;
    const colour = ctx.createBiquadFilter();
    colour.type = "lowpass";
    colour.frequency.value = plan.colour;
    colour.connect(bed);
    bed.connect(placeMusic);
    const running = [];
    plan.drones.forEach((d, i) => {
      const osc = ctx.createOscillator();
      osc.type = i < 2 ? "sine" : "triangle";
      osc.frequency.value = d.hz;
      osc.detune.value = d.detune;
      const swell = ctx.createGain();
      swell.gain.value = i < 2 ? 0.3 : 0.14;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 1 / d.swell;
      const depth = ctx.createGain();
      depth.gain.value = swell.gain.value * 0.8;
      lfo.connect(depth);
      depth.connect(swell.gain);
      osc.connect(swell);
      swell.connect(colour);
      osc.start();
      lfo.start();
      running.push(osc, lfo);
    });
    const random = seeded(`notes:${o.seed ?? location.host}`);
    let timer;
    const note = () => {
      if (disposed) return;
      if (ctx.state === "running" && !levels.off && levels.music > 0) {
        const hz = plan.root * plan.scale[Math.floor(random() * plan.scale.length)] * (random() < 0.5 ? 2 : 4);
        const t = ctx.currentTime + 0.05;
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.value = hz;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.11, t + 0.5);
        g.gain.exponentialRampToValueAtTime(8e-4, t + 4.5);
        osc.connect(g);
        g.connect(bed);
        osc.start(t);
        osc.stop(t + 4.6);
      }
      timer = setTimeout(note, (plan.gap[0] + random() * (plan.gap[1] - plan.gap[0])) * 1e3);
    };
    timer = setTimeout(note, 1500);
    return () => {
      clearTimeout(timer);
      for (const n of running) {
        try {
          n.stop();
        } catch {
        }
      }
      bed.disconnect();
    };
  };
  const wake = () => {
    void ctx.resume().then(startMusic, () => {
    });
    if (ctx.state === "running") startMusic();
  };
  const onTouch = () => wake();
  addEventListener("pointerdown", onTouch, true);
  addEventListener("keydown", onTouch, true);
  if (ctx.state === "running") startMusic();
  const keepSongs = () => write(songsKey, songs);
  const stopOwn = () => {
    juke.audio?.pause();
    juke.playing = false;
    apply();
    changed();
  };
  const player = () => {
    if (!juke.audio || !juke.tap) {
      juke.audio = new Audio();
      juke.audio.crossOrigin = "anonymous";
      const source = ctx.createMediaElementSource(juke.audio);
      source.connect(ownMusic);
      juke.tap = ctx.createMediaStreamDestination();
      source.connect(juke.tap);
      juke.audio.addEventListener("ended", () => {
        if (how.repeat === "one") return void jukebox.play(juke.current?.id);
        const after = songBeside(order(), juke.current?.id ?? null, 1, how.repeat === "all");
        if (after) return void jukebox.play(after);
        juke.audio.currentTime = 0;
        stopOwn();
      });
      juke.audio.addEventListener("durationchange", () => changed());
    }
    return { audio: juke.audio, tap: juke.tap };
  };
  let chance = [];
  let queue = [];
  const streamed = (s) => !!s && typeof s === "object" && typeof s.id === "string" && /^[a-z0-9-]{4,48}$/.test(s.id) && typeof s.src === "string" && s.src.startsWith("https://");
  const heardSong = (s) => ({ id: s.id, title: songTitle(s.title), size: 0, at: 0, src: s.src, ...s.by ? { by: songTitle(s.by) } : {}, ...s.preview ? { preview: true } : {}, ...s.preview && typeof s.whole === "string" && s.whole.startsWith("https://") ? { whole: s.whole } : {} });
  const order = () => {
    const ids = (juke.current?.src ? queue : songs).map((s) => s.id);
    if (!how.shuffle) return ids;
    if (chance.length !== ids.length || ids.some((id) => !chance.includes(id))) chance = shuffledSongs(ids, juke.current?.id ?? null);
    return chance;
  };
  const jukebox = {
    list: () => [...songs],
    queued: () => [...queue],
    async listen(list, from) {
      const heard = list.filter(streamed).slice(0, 200).map(heardSong);
      if (!heard.length) return false;
      queue = heard.filter((s, i) => heard.findIndex((x) => x.id === s.id) === i);
      chance = [];
      changed();
      return jukebox.play(from && queue.some((s) => s.id === from) ? from : queue[0].id);
    },
    queueUp(list) {
      const heard = list.filter(streamed).map(heardSong).filter((s) => !queue.some((q) => q.id === s.id));
      if (!heard.length) return;
      queue = [...queue, ...heard].slice(0, 200);
      changed();
    },
    async add(file) {
      const refusal = songRefusal({ type: file.type, size: file.size, ...file.name ? { name: file.name } : {} }, songs.length);
      if (refusal) return refusal;
      const id = `song-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      const kept = await fileStore("readwrite", (s) => s.put(file, `song:${id}`));
      if (kept === void 0) return "This browser couldn't keep that file.";
      songs = cleanSongs([...songs, { id, title: songTitle(file.name ?? ""), size: file.size, at: Math.floor(Date.now() / 1e3) }]);
      keepSongs();
      changed();
      return null;
    },
    async remove(id) {
      if (juke.current?.id === id) {
        stopOwn();
        juke.current = null;
      }
      songs = songs.filter((s) => s.id !== id);
      keepSongs();
      await fileStore("readwrite", (s) => s.delete(`song:${id}`));
      changed();
    },
    async play(id) {
      const song = id ? songs.find((s) => s.id === id) ?? queue.find((s) => s.id === id) : juke.current ?? songs[0] ?? queue[0];
      if (!song || disposed) return false;
      player();
      if (juke.current?.id !== song.id || !juke.url) {
        let url = song.src ?? "";
        if (!url) {
          const file = await fileStore("readonly", (s) => s.get(`song:${song.id}`));
          if (!file) return false;
          url = URL.createObjectURL(file);
        }
        if (juke.url.startsWith("blob:")) URL.revokeObjectURL(juke.url);
        juke.url = url;
        juke.audio.src = juke.url;
        juke.current = song;
      }
      try {
        await ctx.resume();
        await juke.audio.play();
      } catch {
        juke.playing = false;
        apply();
        changed();
        return false;
      }
      juke.playing = true;
      apply();
      changed();
      return true;
    },
    pause: stopOwn,
    // Asked for by a press, both go round: the last song's "next" is the first, whatever happens at a song's own end.
    async next() {
      const to = songBeside(order(), juke.current?.id ?? null, 1, true);
      return to ? jukebox.play(to) : false;
    },
    async previous() {
      if (juke.current && (juke.audio?.currentTime ?? 0) >= RESTART_AFTER) {
        jukebox.seek(0);
        return juke.playing ? true : jukebox.play();
      }
      const to = songBeside(order(), juke.current?.id ?? null, -1, true);
      return to ? jukebox.play(to) : false;
    },
    seek(seconds) {
      if (!juke.audio || !juke.current || !Number.isFinite(seconds)) return;
      const most = Number.isFinite(juke.audio.duration) ? juke.audio.duration : seconds;
      juke.audio.currentTime = Math.max(0, Math.min(seconds, most));
      changed();
    },
    get playing() {
      return juke.playing;
    },
    get current() {
      return juke.current;
    },
    get position() {
      return juke.current ? juke.audio?.currentTime ?? 0 : 0;
    },
    get duration() {
      const d = juke.current ? juke.audio?.duration ?? 0 : 0;
      return Number.isFinite(d) && d > 0 ? d : 0;
    },
    get how() {
      return how;
    },
    setHow(patch) {
      const was = how.shuffle;
      how = cleanHow({ ...how, ...patch });
      if (how.shuffle && !was) chance = [];
      write(howKey, how);
      changed();
    },
    output: () => player().tap.stream.getAudioTracks()[0]
  };
  const samples = new Float32Array(meter.fftSize);
  return {
    play,
    moved,
    bump: () => play("bump"),
    stepFrom(from) {
      if (disposed || levels.off || levels.effects <= 0 || ctx.state !== "running") return;
      if (theme.cues.step === null) return;
      stepsFrom++;
      sound("step", ctx.currentTime, from);
    },
    get stepsFrom() {
      return stepsFrom;
    },
    jumped,
    landed,
    get levels() {
      return levels;
    },
    setLevels(patch) {
      levels = cleanLevels({ ...levels, ...patch });
      write(levelsKey, levels);
      apply();
      changed();
    },
    jukebox,
    onChange(fn) {
      listeners.add(fn);
      fn(levels);
      return () => listeners.delete(fn);
    },
    get music() {
      return kind;
    },
    get piece() {
      return pieces ? { name: pieceName(pieces.now), of: pieces.count } : null;
    },
    nextPiece() {
      if (disposed) return false;
      if (o.manualMusic && !requested && ctx.state === "running" && theme.music !== null) {
        requested = true;
        if (readyForPlaylist) startPlaylist();
        else startMusic();
        return true;
      }
      return pieces?.next() ?? false;
    },
    stopPlaylist() {
      if (!o.manualMusic || !requested) return;
      requested = false;
      stopMusic?.();
      stopMusic = pieces = null;
      changed();
    },
    stepBack: (on) => holds.set("music elsewhere", on),
    holdBack: (reason) => holds.hold(reason),
    get steppedBack() {
      return holds.held;
    },
    get heldBackBy() {
      return holds.reasons;
    },
    get hasHum() {
      return !!humAddress;
    },
    room,
    context: ctx,
    input(layer) {
      if (layer !== "voices") return layer === "music" ? placeMusic : effects;
      if (!voices) {
        voices = ctx.createGain();
        voices.gain.value = levels.voices;
        voices.connect(placeOut);
      }
      return voices;
    },
    setAcoustics(acoustics) {
      room.set(cleanAcoustics(acoustics).reverb);
      changed();
    },
    async decode(bytes) {
      try {
        const buffer = await ctx.decodeAudioData(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength));
        if (!(buffer.duration > 0) || buffer.duration > FOREIGN_SOUND.seconds) return null;
        let peak = 0;
        for (let c = 0; c < buffer.numberOfChannels; c++) for (const x of buffer.getChannelData(c)) peak = Math.max(peak, Math.abs(x));
        return { buffer, gain: peak > 0 ? Math.min(1, FOREIGN_SOUND.peak / peak) : 1 };
      } catch {
        return null;
      }
    },
    playForeign(sound2, from) {
      if (disposed || levels.off || levels.effects <= 0 || ctx.state !== "running") return;
      const far = from && Number.isFinite(from.distance) ? Math.max(0, from.distance) : 0;
      const reach = far <= FOREIGN_SOUND.fades ? 1 : Math.max(0, 1 - (far - FOREIGN_SOUND.fades) / (FOREIGN_SOUND.gone - FOREIGN_SOUND.fades));
      if (reach <= 0) return;
      const src = ctx.createBufferSource();
      src.buffer = sound2.buffer;
      const level = ctx.createGain();
      level.gain.value = sound2.gain * reach;
      src.connect(level);
      level.connect(from ? shaped(heardFrom(from)) : effects);
      src.start();
      foreignPlayed++;
    },
    get foreignPlayed() {
      return foreignPlayed;
    },
    loudness() {
      meter.getFloatTimeDomainData(samples);
      return Math.sqrt(samples.reduce((s, x) => s + x * x, 0) / samples.length);
    },
    dispose() {
      stopReporting();
      disposed = true;
      removeEventListener("pointerdown", onTouch, true);
      removeEventListener("keydown", onTouch, true);
      stopMusic?.();
      stopHum?.();
      juke.audio?.pause();
      if (juke.url.startsWith("blob:")) URL.revokeObjectURL(juke.url);
      master.disconnect();
      voices?.disconnect();
      placeOut.disconnect();
      ui.disconnect();
      room.dispose();
    }
  };
}
function addSoundControls(controls, sounds, opts = {}) {
  const word = (v) => LEVEL_WORDS[levelStep(v)];
  let listed2 = [];
  const picker = document.createElement("input");
  picker.type = "file";
  picker.accept = "audio/*";
  picker.multiple = true;
  picker.hidden = true;
  document.body.append(picker);
  picker.addEventListener("change", async () => {
    let added = 0;
    let refused = "";
    for (const file of [...picker.files ?? []]) {
      const no = await sounds.jukebox.add(file);
      if (no) refused = no;
      else added++;
    }
    picker.value = "";
    controls.say(added ? `${added === 1 ? "1 song" : `${added} songs`} added. Only you hear your music.${refused ? ` ${refused}` : ""}` : refused || "Nothing was added.");
    refresh();
  });
  const juke = sounds.jukebox;
  const clock = () => juke.duration ? `${songClock(juke.position)} of ${songClock(juke.duration)}` : songClock(juke.position);
  const REPEAT_WORDS = { off: "Repeat: off", all: "Repeat: all your songs", one: "Repeat: this song" };
  const none = () => juke.list().length === 0 && juke.queued().length === 0;
  const going = () => juke.current?.src ? juke.queued() : juke.list();
  const playingNow = () => {
    const c = juke.current;
    return c ? `${c.title}${c.by ? `, by ${c.by}` : ""}${c.preview ? " (a preview)" : ""}` : "";
  };
  const playRow = () => ({
    id: "juke-play",
    section: "sound",
    icon: () => juke.playing ? "pause" : "play",
    on: () => juke.playing,
    hidden: none,
    hotbar: juke.how.bar && !none(),
    label: () => juke.playing ? "Pause your music" : "Play your music",
    short: () => juke.current?.title ?? "Your music",
    act: async () => {
      if (juke.playing) return juke.pause();
      if (!await juke.play()) controls.say("Your music couldn't be played.");
    }
  });
  let barWas = juke.how.bar && !none();
  const refresh = () => {
    const bar = juke.how.bar && !none();
    if (bar !== barWas) {
      barWas = bar;
      controls.add(playRow());
    }
    for (const id of listed2) controls.remove(id);
    const songs = sounds.jukebox.list();
    listed2 = songs.map((s) => `song-${s.id}`);
    controls.addSection({
      id: "sound",
      label: "Sound",
      icon: "sound",
      // Under a client's menu, the client's own page and the world each keep only their own part (sound-note.ts).
      note: () => soundNote(sounds.music, sounds.levels.off)
    });
    songs.forEach(
      (s, i) => controls.add({
        id: listed2[i],
        section: "sound",
        icon: "note",
        on: () => sounds.jukebox.playing && sounds.jukebox.current?.id === s.id,
        label: () => sounds.jukebox.playing && sounds.jukebox.current?.id === s.id ? `Playing: ${s.title}` : s.title,
        act: async () => {
          if (sounds.jukebox.playing && sounds.jukebox.current?.id === s.id) sounds.jukebox.pause();
          else if (!await sounds.jukebox.play(s.id)) controls.say(`${s.title} couldn't be played.`);
        }
      })
    );
  };
  const level = (id, name, key) => ({
    id,
    section: "sound",
    label: () => `${name}: ${word(sounds.levels[key])}`,
    on: () => sounds.levels[key] > 0,
    act: () => sounds.setLevels({ [key]: nextLevel(sounds.levels[key]) })
  });
  controls.addSection({ id: "sound", label: "Sound", icon: "sound" });
  controls.add(
    {
      id: "sound-all",
      section: "sound",
      icon: () => sounds.levels.off ? "soundOff" : "sound",
      on: () => !sounds.levels.off,
      label: () => sounds.levels.off ? "All sound: off" : "All sound: on",
      act: () => sounds.setLevels({ off: !sounds.levels.off })
    },
    level("sound-effects", "Effects", "effects"),
    level("sound-music", "Music", "music"),
    {
      // What the place is playing, by name, so a visitor can say which piece they mean. Pressing goes on to the next.
      id: "sound-piece",
      section: "sound",
      icon: "note",
      hidden: () => sounds.music === "none" || sounds.music === "made" || !sounds.piece,
      label: () => {
        const p = sounds.piece;
        if (!p) return "This place's music";
        return `Playing here: ${p.name}${p.of > 1 ? `. Next of ${p.of}` : ""}`;
      },
      act: () => {
        const p = sounds.piece;
        if (!p) return;
        if (sounds.nextPiece()) controls.say(`Going on from ${p.name} to this place's next piece.`);
        else controls.say(`${p.name} is the only piece this place has. Music: off, above, silences it.`);
      }
    },
    level("sound-voices", "Voices", "voices"),
    {
      // How long sound takes to reach this visitor's ears, as their browser says (Bluetooth adds much) and with their
      // nudge: one number they can read to us. The kit's figures already wait for it; pressing says so.
      id: "sound-delay",
      section: "sound",
      icon: "sound",
      label: () => `Sound reaches you after: ${Math.round(heardLatency(sounds.context) * 1e3)} ms`,
      act: () => {
        const said = Math.round(saidLatency(sounds.context) * 1e3);
        const all = Math.round(heardLatency(sounds.context) * 1e3);
        const nudge = sounds.levels.nudge;
        controls.say(
          nudge ? `Your browser says sound takes ${said} ms to reach you, and you nudged it ${nudgeWords(nudge)}: ${all} ms. Singers' mouths and hands wait that long, so you see them as you hear them.` : `Your browser says sound takes ${said} ms to reach you. Singers' mouths and hands wait that long, so you see them as you hear them.`
        );
      }
    },
    {
      // For a browser that says too little (Bluetooth headphones, often): the visitor's own nudge on top of what it
      // says, a step a press, round to the least after the most. Kept in this browser, and it goes with them.
      id: "sound-nudge",
      section: "sound",
      icon: "sound",
      label: () => `Sound comes late? Nudge: ${nudgeWords(sounds.levels.nudge)}`,
      act: () => {
        sounds.setLevels({ nudge: nextNudge(sounds.levels.nudge) });
        controls.say(`Sound nudged ${nudgeWords(sounds.levels.nudge)}: singers' mouths and hands now wait ${Math.round(heardLatency(sounds.context) * 1e3)} ms.`);
      }
    },
    {
      id: "sound-nudge-hint",
      section: "sound",
      kind: "line",
      icon: "sound",
      label: "Mouths and hands move before you hear them? Nudge until they match.",
      act: () => {
      }
    },
    {
      id: "sound-hum",
      section: "sound",
      icon: "sound",
      on: () => sounds.levels.hum,
      hidden: () => !(opts.hasHum ? opts.hasHum() : sounds.hasHum),
      label: () => sounds.levels.hum ? "The room's hum: on" : "The room's hum: off",
      act: () => sounds.setLevels({ hum: !sounds.levels.hum })
    },
    // The room's echo, where this place has one: the visitor's own to turn off, whatever the world says.
    {
      id: "sound-echo",
      section: "sound",
      icon: "sound",
      on: () => sounds.levels.echo,
      hidden: () => !(opts.hasEcho ? opts.hasEcho() : !!sounds.room?.reverb),
      label: () => sounds.levels.echo ? "Room echo: on" : "Room echo: off",
      act: () => sounds.setLevels({ echo: !sounds.levels.echo })
    },
    // "Words of what is sung" (protocol/18-performances.md, "The words on screen"): the visitor's own, and it travels.
    {
      id: "sound-words",
      section: "sound",
      icon: "note",
      on: () => sounds.levels.words,
      label: () => sounds.levels.words ? "Words of what is sung: on" : "Words of what is sung: off",
      act: () => {
        sounds.setLevels({ words: !sounds.levels.words });
        controls.say(sounds.levels.words ? "The words of what is sung are shown as they are sung, near the singers." : "No words of what is sung are shown, here or in the next world.");
      }
    },
    // ---- The visitor's own music. What is playing and where in it, with a bar to move along; the song before, play
    // and pause, the song after; a little way back and on, for a menu that draws no bar (a headset's console); how it
    // goes; then adding, taking out, and the songs themselves. The same rows wherever this is drawn.
    {
      id: "juke-place",
      section: "sound",
      icon: "music",
      kind: "slider",
      hidden: () => !juke.current,
      on: () => juke.playing,
      // "Your music", since the place may be playing a piece of its own, named in the row above.
      label: () => `${juke.playing ? "Your music" : "Your music, paused"}: ${playingNow()}`,
      slider: { value: () => juke.position, max: () => juke.duration, text: clock },
      act: (to) => juke.seek(Number(to))
    },
    {
      id: "juke-previous",
      section: "sound",
      icon: "previous",
      hidden: () => !juke.current,
      label: "Previous song",
      short: "Previous",
      act: async () => void await juke.previous()
    },
    playRow(),
    {
      id: "juke-next",
      section: "sound",
      icon: "next",
      hidden: () => going().length < 2,
      label: "Next song",
      short: "Next",
      act: () => void juke.next()
    },
    {
      id: "juke-back",
      section: "sound",
      icon: "rewind",
      hidden: () => !juke.current,
      label: `Back ${SKIP_SECONDS} seconds`,
      act: () => juke.seek(juke.position - SKIP_SECONDS)
    },
    {
      id: "juke-forward",
      section: "sound",
      icon: "forward",
      hidden: () => !juke.current,
      label: `Forward ${SKIP_SECONDS} seconds`,
      act: () => juke.seek(juke.position + SKIP_SECONDS)
    },
    {
      id: "juke-shuffle",
      section: "sound",
      icon: "shuffle",
      on: () => juke.how.shuffle,
      hidden: () => going().length < 2,
      label: () => juke.how.shuffle ? "Shuffle: on" : "Shuffle: off",
      act: () => juke.setHow({ shuffle: !juke.how.shuffle })
    },
    {
      id: "juke-repeat",
      section: "sound",
      icon: "repeat",
      on: () => juke.how.repeat !== "off",
      hidden: none,
      label: () => REPEAT_WORDS[juke.how.repeat],
      act: () => juke.setHow({ repeat: JUKE_REPEATS[(JUKE_REPEATS.indexOf(juke.how.repeat) + 1) % JUKE_REPEATS.length] })
    },
    {
      id: "juke-bar",
      section: "sound",
      icon: "pin",
      on: () => juke.how.bar,
      hidden: none,
      label: () => juke.how.bar ? "Play and pause on your bar: on" : "Play and pause on your bar: off",
      act: () => juke.setHow({ bar: !juke.how.bar })
    },
    {
      id: "juke-add",
      section: "sound",
      icon: "save",
      label: "Add music from this device",
      act: () => picker.click()
    },
    {
      id: "juke-remove",
      section: "sound",
      icon: "exit",
      // Only a song kept in this browser can be taken out of it: one heard from a service was never kept.
      hidden: () => !sounds.jukebox.current || !!sounds.jukebox.current.src,
      label: () => `Take out ${sounds.jukebox.current?.title ?? "this song"}`,
      act: async () => {
        const song = sounds.jukebox.current;
        if (!song) return;
        await sounds.jukebox.remove(song.id);
        controls.say(`${song.title} was taken out of this browser.`);
        refresh();
      }
    }
  );
  refresh();
  controls.onSignal((name) => {
    const cue = signalCue(name);
    if (cue && (name === "message" || !opts.quiet?.(cue))) sounds.play(cue);
  });
  if (VISITOR_DEFAULTS.notificationSounds) controls.onSay(() => void (opts.quiet?.("notice") || sounds.play("notice")));
  sounds.onChange(() => refresh());
  return { refresh };
}

// packages/sdk/src/wavlake-store.ts
var WAVLAKE = {
  /** Wavlake's relay: its catalog, signed. Reads are open, writes are Wavlake's (NIP-11 `restricted_writes`). */
  relay: "wss://relay.wavlake.com",
  /** Where its tracks are played from: the one host a world's content rules let for it (`media-src`). */
  stream: "https://stream.wavlake.com",
  /** Its own site: a track's page is `/track/<d>` there (it answers with the track's page, 2026-12-09). */
  site: "https://wavlake.com",
  kinds: { release: 34139, track: 36787 },
  /** How long a paywalled track's preview plays (its events say `preview_duration` 40). */
  previewSeconds: 40,
  /** How many a page of the relay's answer holds at most (its NIP-11 `max_limit`). */
  page: 100,
  /** How many pages of each kind are read at most: far beyond its catalog today (8 of releases, 18 of tracks). */
  pages: 60,
  /** How many of each are shown for a search. */
  shown: 8,
  /** The longest words a search is made with. */
  searchChars: 80
};
var HEX64 = /^[0-9a-f]{64}$/;
var D = /^[A-Za-z0-9-]{1,64}$/;
function wavlakeWords(v, most = 120) {
  if (typeof v !== "string") return "";
  const one = v.normalize("NFC").replace(/[\u0000-\u001f\u007f-\u009f\u00ad\u061c\u115f\u1160\u17b4\u17b5\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\u3164\ufe00-\ufe0f\ufeff\uffa0\ufff0-\ufffb]/g, " ").replace(/\s+/g, " ").trim();
  return one.length > most ? `${one.slice(0, most - 1).trimEnd()}\u2026` : one;
}
var tagsOf = (e) => Array.isArray(e.tags) ? e.tags.filter((t) => Array.isArray(t) && t.every((x) => typeof x === "string")) : [];
var first = (tags, name) => tags.find((t) => t[0] === name)?.[1] ?? "";
function cleanRelease(e) {
  if (!e || typeof e !== "object") return null;
  const ev = e;
  if (ev.kind !== WAVLAKE.kinds.release || typeof ev.pubkey !== "string" || !HEX64.test(ev.pubkey)) return null;
  const tags = tagsOf(ev);
  const d = first(tags, "d");
  const title = wavlakeWords(first(tags, "title"));
  if (!D.test(d) || !title) return null;
  const tracks = [];
  for (const t of tags) {
    if (t[0] !== "a") continue;
    const [kind, pubkey, td] = (t[1] ?? "").split(":");
    const key = `${pubkey}:${td}`;
    if (kind === String(WAVLAKE.kinds.track) && HEX64.test(pubkey ?? "") && D.test(td ?? "") && !tracks.includes(key)) tracks.push(key);
    if (tracks.length >= 200) break;
  }
  const released = first(tags, "released");
  return { key: `${ev.pubkey}:${d}`, title, artist: wavlakeWords(first(tags, "artist")), released: /^\d{4}-\d{2}-\d{2}$/.test(released) ? released : "", tracks };
}
function cleanTrack(e) {
  if (!e || typeof e !== "object") return null;
  const ev = e;
  if (ev.kind !== WAVLAKE.kinds.track || typeof ev.pubkey !== "string" || !HEX64.test(ev.pubkey)) return null;
  const tags = tagsOf(ev);
  const d = first(tags, "d");
  const title = wavlakeWords(first(tags, "title"));
  if (!D.test(d) || !title) return null;
  const free = first(tags, "access_mode") === "free";
  const seconds = Number(first(tags, "duration"));
  return {
    key: `${ev.pubkey}:${d}`,
    d,
    title,
    artist: wavlakeWords(first(tags, "artist")),
    album: wavlakeWords(first(tags, "album")),
    seconds: Number.isFinite(seconds) && seconds > 0 && seconds < 86400 ? Math.round(seconds) : 0,
    free,
    src: `${WAVLAKE.stream}/v1/audio/${d}${free ? "" : "?preview=true"}`,
    page: `${WAVLAKE.site}/track/${d}`
  };
}
function wavlakeSong(t) {
  return { id: `wl-${t.d.toLowerCase()}`, title: t.title, size: 0, at: 0, src: t.src, by: t.artist, ...t.free ? {} : { preview: true, whole: t.page } };
}
function wavlakeFold(s) {
  return s.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}
function wavlakeMatch(name, typed, artist = "") {
  const want = wavlakeFold(typed).split(" ").filter(Boolean);
  if (!want.length) return 0;
  const own = wavlakeFold(name);
  const words = `${own} ${wavlakeFold(artist)}`.split(" ").filter(Boolean);
  if (!want.every((w) => words.some((x) => x.startsWith(w)))) return 0;
  const joined = want.join(" ");
  return own === joined ? 3 : own.startsWith(joined) ? 2 : 1;
}
function searchWavlake(typed, releases, tracks, most = WAVLAKE.shown) {
  const words = wavlakeWords(typed, WAVLAKE.searchChars);
  const rank = (all, score, name) => all.map((x) => ({ x, s: score(x) })).filter((m) => m.s > 0).sort((a, b) => b.s - a.s || name(a.x).localeCompare(name(b.x))).slice(0, most).map((m) => m.x);
  const ofRelease = (r) => Math.max(wavlakeMatch(r.title, words, r.artist), wavlakeMatch(r.artist, words));
  const ofTrack = (t) => Math.max(wavlakeMatch(t.title, words, t.artist), wavlakeMatch(t.artist, words) - 1);
  return { releases: rank(releases, ofRelease, (r) => r.title), tracks: rank(tracks, ofTrack, (t) => t.title) };
}
function releaseTracks(r, byKey) {
  return r.tracks.map((k) => byKey.get(k)).filter((t) => !!t);
}
function wavlakeClock(seconds) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

// packages/sdk/src/wavlake.ts
import { queryRelays } from "@nswp/core";
function createWavlake(o = {}) {
  const relay = o.relay ?? WAVLAKE.relay;
  const query = o.query ?? ((relays, filter, ms) => queryRelays(relays, filter, ms));
  const releases = /* @__PURE__ */ new Map();
  const tracks = /* @__PURE__ */ new Map();
  let reading = null;
  let busy = false;
  const readKind = async (kind, take) => {
    const seen = /* @__PURE__ */ new Set();
    let until;
    for (let page = 0; page < WAVLAKE.pages; page++) {
      let got;
      try {
        got = (await query(
          [relay],
          {
            kinds: [kind],
            limit: WAVLAKE.page,
            ...until !== void 0 ? { until } : {}
          },
          6e3
        )).events;
      } catch {
        return false;
      }
      const fresh = got.filter((e) => e.kind === kind && !seen.has(e.id));
      if (!fresh.length) return page > 0 || got.length === 0;
      for (const e of fresh) {
        seen.add(e.id);
        take(e);
      }
      const oldest = Math.min(...fresh.map((e) => e.created_at));
      if (got.length < WAVLAKE.page / 2 || until === oldest) return true;
      until = oldest;
    }
    return true;
  };
  const read = () => {
    if (reading) return reading;
    busy = true;
    reading = Promise.all([
      readKind(WAVLAKE.kinds.release, (e) => {
        const r = cleanRelease(e);
        if (r && (releases.get(r.key)?.at ?? -1) < e.created_at) releases.set(r.key, { at: e.created_at, r });
      }),
      readKind(WAVLAKE.kinds.track, (e) => {
        const t = cleanTrack(e);
        if (t && (tracks.get(t.key)?.at ?? -1) < e.created_at) tracks.set(t.key, { at: e.created_at, t });
      })
    ]).then(([a, b]) => {
      busy = false;
      const done = {
        releases: releases.size,
        tracks: tracks.size,
        whole: a && b
      };
      if (!releases.size && !tracks.size) reading = null;
      return done;
    });
    return reading;
  };
  const trackMap = () => new Map([...tracks].map(([k, v]) => [k, v.t]));
  return {
    read,
    get reading() {
      return busy;
    },
    get releases() {
      return [...releases.values()].map((v) => v.r);
    },
    search: (words) => searchWavlake(
      words,
      [...releases.values()].map((v) => v.r).filter((r) => r.tracks.length > 0),
      [...tracks.values()].map((v) => v.t)
    ),
    tracksOf: (r) => releaseTracks(r, trackMap())
  };
}
var WAVLAKE_PREVIEW_SAID = `Wavlake asks a cent a play for that song. Here, its first ${WAVLAKE.previewSeconds} seconds play. The whole song is on Wavlake: its link is in the Wavlake tab while the preview plays.`;
function addWavlakeControls(controls, sounds, opts = {}) {
  const catalog = opts.catalog ?? createWavlake();
  const section = opts.section ?? "wavlake";
  const juke = sounds.jukebox;
  let shown = { t: "none" };
  let listed2 = [];
  let toldPreview = false;
  const playingThis = (t) => juke.playing && juke.current?.id === wavlakeSong(t).id;
  const trackWords = (t, n) => `${n ? `${n}. ` : ""}${t.title}${n ? "" : t.artist ? `, by ${t.artist}` : ""}${t.seconds ? ` (${wavlakeClock(t.free ? t.seconds : Math.min(t.seconds, WAVLAKE.previewSeconds))}${t.free ? "" : ", a preview"})` : t.free ? "" : " (a preview)"}`;
  const played = (ok, t) => {
    if (!ok) controls.say(`${t.title} couldn't be played. Wavlake may be out of reach; try again in a moment.`);
  };
  const press = async (t, withThese) => {
    const song = wavlakeSong(t);
    if (playingThis(t)) return juke.pause();
    const queued = juke.queued().some((s) => s.id === song.id);
    if (queued) return played(await juke.play(song.id), t);
    if (juke.playing && juke.current?.src) {
      juke.queueUp([song]);
      return controls.say(`${t.title} plays after what is queued. Press it again to play it now.`);
    }
    played(await juke.listen(withThese.map(wavlakeSong), song.id), t);
  };
  const trackRow = (id, t, withThese, n) => ({
    id,
    section,
    icon: () => playingThis(t) ? "pause" : "note",
    on: () => playingThis(t),
    label: () => playingThis(t) ? `Playing: ${trackWords(t, n)}` : trackWords(t, n),
    act: () => press(t, withThese)
  });
  const away = () => opts.hidden?.() === true;
  sounds.onChange(() => {
    if (toldPreview || away() || !juke.playing || !juke.current?.src || !juke.current.preview) return;
    toldPreview = true;
    controls.say(WAVLAKE_PREVIEW_SAID);
  });
  const gated = (row) => ({
    ...row,
    hidden: () => away() || row.hidden?.() === true
  });
  const refresh = () => {
    for (const id of listed2) controls.remove(id);
    const rows = [];
    if (shown.t === "found") {
      const { found } = shown;
      found.releases.forEach(
        (r, i) => rows.push({
          id: `wavlake-release-${i}`,
          section,
          icon: "music",
          label: `${r.title}${r.artist ? `, by ${r.artist}` : ""}: ${r.tracks.length === 1 ? "1 song" : `${r.tracks.length} songs`}`,
          act: () => {
            if (shown.t !== "found") return;
            shown = {
              t: "release",
              words: shown.words,
              found: shown.found,
              release: r,
              tracks: catalog.tracksOf(r)
            };
            refresh();
          }
        })
      );
      found.tracks.forEach((t, i) => rows.push(trackRow(`wavlake-track-${i}`, t, [t])));
    } else if (shown.t === "release") {
      const { release: r, tracks: list, words } = shown;
      rows.push(
        {
          id: "wavlake-back",
          section,
          icon: "previous",
          label: `Back to what Wavlake has for \u201C${words}\u201D`,
          act: () => {
            if (shown.t !== "release") return;
            shown = { t: "found", words: shown.words, found: shown.found };
            refresh();
          }
        },
        {
          id: "wavlake-all",
          section,
          icon: "play",
          hidden: () => list.length === 0,
          label: `Play ${r.title}${r.artist ? `, by ${r.artist}` : ""}, in order`,
          act: async () => {
            const firstOne = list[0];
            if (firstOne) played(await juke.listen(list.map(wavlakeSong)), firstOne);
          }
        },
        {
          id: "wavlake-after",
          section,
          icon: "list",
          hidden: () => list.length === 0 || !(juke.playing && juke.current?.src),
          label: `Play ${r.title} after what is queued`,
          act: () => {
            juke.queueUp(list.map(wavlakeSong));
            controls.say(`${r.title} plays after what is queued.`);
          }
        }
      );
      list.forEach((t, i) => rows.push(trackRow(`wavlake-track-${i}`, t, list.slice(i), i + 1)));
    }
    listed2 = rows.map((r) => r.id);
    if (rows.length) controls.add(...rows.map(gated));
  };
  const search = async (typed) => {
    const words = wavlakeWords(typed ?? "", WAVLAKE.searchChars);
    if (!words) return controls.say("Type an artist, an album or a song to look for on Wavlake.");
    if (!catalog.releases.length) controls.say("Looking on Wavlake\u2026");
    const read = await catalog.read();
    if (!read.releases && !read.tracks) return controls.say("Wavlake couldn't be reached. Try again in a moment.");
    const found = catalog.search(words);
    shown = { t: "found", words, found };
    refresh();
    const n = found.releases.length + found.tracks.length;
    controls.say(
      n ? `Wavlake has ${[found.releases.length && (found.releases.length === 1 ? "1 album" : `${found.releases.length} albums`), found.tracks.length && (found.tracks.length === 1 ? "1 song" : `${found.tracks.length} songs`)].filter(Boolean).join(" and ")} for \u201C${words}\u201D, below.` : `Nothing on Wavlake for \u201C${words}\u201D.${read.whole ? "" : " Not all of it could be read: try again in a moment."}`
    );
  };
  if (!opts.section)
    controls.addSection({
      id: "wavlake",
      label: "Wavlake",
      icon: "music",
      // No note while it is left out, so the tab isn't shown with nothing in it.
      note: () => away() ? "" : `Music from Wavlake, heard only by you, as your own music is. A song Wavlake asks a cent a play for plays its first ${WAVLAKE.previewSeconds} seconds here; the whole song is on Wavlake.`
    });
  const fromHere = () => !!juke.current?.src;
  const own = [
    {
      id: "wavlake-search",
      section,
      kind: "field",
      icon: "music",
      label: "Search Wavlake: an artist, an album or a song",
      short: "Wavlake",
      act: (typed) => search(typed)
    },
    // What plays from Wavlake now, to pause and play again, and the next of what is queued: here as well as in Sound.
    {
      id: "wavlake-playing",
      section,
      icon: () => juke.playing ? "pause" : "play",
      on: () => juke.playing,
      hidden: () => !fromHere(),
      label: () => {
        const c = juke.current;
        const what = c ? `${c.title}${c.by ? `, by ${c.by}` : ""}${c.preview ? " (a preview)" : ""}` : "";
        return juke.playing ? `Pause: ${what}` : `Play: ${what}`;
      },
      act: async () => {
        if (juke.playing) return juke.pause();
        if (!await juke.play()) controls.say("That couldn't be played. Wavlake may be out of reach; try again in a moment.");
      }
    },
    {
      id: "wavlake-next",
      section,
      icon: "next",
      hidden: () => !fromHere() || juke.queued().length < 2,
      label: "Next song",
      act: () => void juke.next()
    },
    // A preview playing: the page where the whole song is, on Wavlake, to copy. Copied, not opened: nobody is taken
    // out of the world to a flat page.
    {
      id: "wavlake-whole",
      section,
      kind: "copy",
      icon: "link",
      hidden: () => !fromHere() || !juke.current?.whole,
      label: () => `The whole of ${juke.current?.title ?? "this song"} is on Wavlake: copy its link`,
      copy: () => juke.current?.whole ?? "",
      act: () => controls.say("The link to the whole song on Wavlake is copied.")
    }
  ];
  controls.add(...own.map(gated));
  return {
    refresh,
    get shown() {
      return shown;
    }
  };
}

// packages/sdk/src/log-lines.ts
import { MENU_LOG_PARTS } from "@nswp/core";
var newestLines = (part, most) => part.split("\n").slice(1).filter((l) => /^\d/.test(l)).reverse().slice(0, most).map((l) => l.replace(/ · \d+ draws( · \d+ triangles)?$/, ""));
var PARTS = {
  now: { title: "", copied: "", most: 4 },
  before: { title: "The page before this one:", copied: ", the page before this one", most: 3 },
  door: { title: "The last door:", copied: ", the last door", most: 3 }
};
var CLIENT_LOG_LINES = PARTS.now.most + PARTS.before.most + PARTS.door.most + 2;
function clientLogShown(name, parts) {
  const lines = [];
  const copy = [];
  for (const { which, words, report } of parts) {
    const { title, copied, most } = PARTS[which];
    const text = describe(report, words, which === "now" ? "ago" : "before it closed");
    const newest = newestLines(text, most);
    if (newest.length) lines.push(...title ? [title] : [], ...newest);
    copy.push(`${name}${copied}
${text}`);
  }
  return { lines: lines.length ? lines : ["Nothing has been noted yet."], copy: copy.join("\n\n") };
}
function checkedParts(said) {
  const parts = said.flatMap(({ which, words, report }) => {
    try {
      const schema = words;
      checkSchema(schema);
      return checkReport(report, schema) ? [{ which, words: schema, report }] : [];
    } catch {
      return [];
    }
  });
  return MENU_LOG_PARTS.flatMap((which) => parts.filter((p) => p.which === which));
}

export {
  checkSchema,
  DebugLog,
  forgetKept,
  readKept,
  checkReport,
  describe,
  newestLines,
  CLIENT_LOG_LINES,
  clientLogShown,
  checkedParts,
  download,
  saveFile,
  setKeptElsewhere,
  keepsElsewhere,
  keepElsewhere,
  CUES,
  STRIDE,
  OTHERS_STEPS,
  stepsHeard,
  LEVEL_WORDS,
  levelStep,
  nextLevel,
  MUSIC_RANGE,
  MUSIC_DUCK,
  musicToHear,
  musicFade,
  OWN_SIZE_TOLD,
  drawnAtOwnSize,
  setDrawnAtOwnSize,
  keptSize,
  keepSize,
  onOwnSizeChange,
  sizeSwitch,
  fileStore,
  soundNoteAbove,
  createSounds,
  addSoundControls,
  WAVLAKE,
  cleanRelease,
  cleanTrack,
  wavlakeSong,
  wavlakeMatch,
  searchWavlake,
  releaseTracks,
  createWavlake,
  WAVLAKE_PREVIEW_SAID,
  addWavlakeControls
};
