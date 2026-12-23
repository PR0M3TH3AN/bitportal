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
var PAIRS = ["gpuPct", "cpuPct", "gpuMHz", "gpuMs"];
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
  const unit = 10 ** Math.max(0, Math.floor(Math.log10(n || 1)) - 1);
  return Math.round(n / unit) * unit;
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
function checkLoad(l, ran) {
  if (l === null) return true;
  const o = l;
  return canTellLoad(ran) && keys(l, "seconds," + LOADS.map(([name]) => name).join()) && isWhole(o.seconds, 600) && o.seconds > 1 && LOADS.some(([name]) => o[name] !== null) && LOADS.every(([name]) => {
    const v = o[name];
    if (v === null || !PAIRS.includes(name)) return isReading(name, v);
    return Array.isArray(v) && v.length === 2 && v.every((n) => n !== null && isReading(name, n)) && v[0] <= v[1];
  });
}
var browserName = (r) => r ? browsers[r.browser] + (r.browserVersion ? " " + r.browserVersion : "") + (r.browserBuild ? ` (${r.browserBuild})` : "") : "Browser not recorded";
var noLoad = (r) => r?.browser === "quest-browser" ? "The Quest's own browser doesn't tell pages how hard the headset is working" : canTellLoad(r ?? null) ? "No figures for how hard the headset was working: BitBrowser gave none, or the app didn't ask" : "";
function loadWords(l) {
  const both = (v, unit, by = 1) => Array.isArray(v) ? `${v[0] / by}${unit}, ${v[1] / by}${unit} in the highest second` : v / by + unit;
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
    const first = s[1] === 0;
    s[1] = now;
    if (first || !(gap >= 0 && gap < AWAY_MS)) {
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
      // A page that draws no world has no seconds to count.
      r.seconds.length ? `${smooth} of ${r.seconds.length} seconds smooth` : ""
    ].filter(Boolean).join(" \xB7 "),
    ...noLoad(r.ran) && !r.load.length ? [noLoad(r.ran)] : [],
    ...lines.reverse().sort((a, b) => b[0] - a[0]).map(([t, text]) => `${when(t)} \xB7 ${text}`)
  ].join("\n");
}

export {
  browsers,
  devices,
  heats,
  about,
  checkRan,
  canTellLoad,
  checkLoad,
  browserName,
  noLoad,
  loadWords,
  checkSchema,
  DebugLog,
  forgetKept,
  readKept,
  checkReport,
  describe
};
