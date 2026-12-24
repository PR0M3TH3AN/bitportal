import {
  reloadedFromAround
} from "./shared-QJXX5VPY.js";

// packages/sdk/src/programs-running.ts
var programs = /* @__PURE__ */ new Set();
function addProgram(running) {
  programs.add(running);
  return () => void programs.delete(running);
}
var programsRunning = () => [...programs].some((running) => running());

// packages/sdk/src/stay.ts
var finite = (n) => typeof n === "number" && Number.isFinite(n);
function cleanStood(input, now, maxAgeSec = 12 * 3600) {
  if (!input || typeof input !== "object") return null;
  const s = input;
  if (!finite(s.x) || !finite(s.z) || !finite(s.yaw) || !finite(s.at)) return null;
  if (Math.abs(s.x) > 1e4 || Math.abs(s.z) > 1e4) return null;
  if (s.at > now + 60 || now - s.at > maxAgeSec) return null;
  const y = finite(s.y) && Math.abs(s.y) <= 1e3 ? { y: s.y } : {};
  return { x: s.x, ...y, z: s.z, yaw: (s.yaw % 360 + 360) % 360, headset: s.headset === true, at: s.at };
}
var STAY_BACK_SEC = 30 * 60;
var pathNow = () => typeof location === "undefined" ? "" : location.pathname;
var sessionOrNull = () => {
  try {
    return sessionStorage;
  } catch {
    return null;
  }
};
function markComingBack(o = {}) {
  const storage = o.storage === void 0 ? sessionOrNull() : o.storage;
  try {
    storage?.setItem(`nswp:stood-back:${o.name ?? pathNow()}`, String((o.now ?? (() => Math.floor(Date.now() / 1e3)))()));
  } catch {
  }
}
function wasRefreshed() {
  if (reloadedFromAround) return true;
  try {
    const nav = performance.getEntriesByType("navigation")[0];
    return nav?.type === "reload";
  } catch {
    return false;
  }
}
function createStay(o = {}) {
  const now = o.now ?? (() => Math.floor(Date.now() / 1e3));
  let storage = null;
  try {
    storage = o.storage === void 0 ? sessionStorage : o.storage;
  } catch {
  }
  const key3 = `nswp:stood:${o.name ?? pathNow()}`;
  const backKey = `nswp:stood-back:${o.name ?? pathNow()}`;
  let cameBack = false;
  try {
    const marked = Number(storage?.getItem(backKey));
    if (storage?.getItem(backKey) != null) storage.removeItem(backKey);
    cameBack = Number.isFinite(marked) && marked > 0 && marked <= now() + 60 && now() - marked <= STAY_BACK_SEC;
  } catch {
  }
  let before = null;
  if (cameBack || (o.refreshed ?? wasRefreshed())) {
    try {
      before = cleanStood(JSON.parse(storage?.getItem(key3) ?? "null"), now());
    } catch {
    }
  }
  if (!before) cameBack = false;
  return {
    before,
    cameBack,
    keep(s) {
      const stood = cleanStood({ ...s, at: now() }, now());
      if (!stood) return;
      try {
        storage?.setItem(key3, JSON.stringify(stood));
      } catch {
      }
    },
    clear() {
      try {
        storage?.removeItem(key3);
      } catch {
      }
    }
  };
}

// packages/sdk/src/listen.ts
var HEARD_RATE = 16e3;
var LISTEN_ORDER = ["here", "yours", "away"];
var LISTEN_WAITS = { ready: 300, silent: 4e3, settle: 1e4 };
var LISTEN_MOST_S = 118;
function cleanSpoken(text) {
  return text.normalize("NFC").replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff]/g, " ").replace(/\s+/g, " ").trim().slice(0, 2e3);
}
function soundTo16k(fromRate) {
  const step = fromRate > 0 ? fromRate / HEARD_RATE : 1;
  let left = new Float32Array(0);
  let phase = 0;
  return (samples) => {
    const all = new Float32Array(left.length + samples.length);
    all.set(left);
    all.set(samples, left.length);
    const n = Math.max(0, Math.floor((all.length - phase) / step));
    const out = new Int16Array(n);
    for (let i = 0; i < n; i++) {
      const from = Math.floor(phase + i * step);
      const to = Math.max(from + 1, Math.floor(phase + (i + 1) * step));
      let sum = 0;
      for (let j = from; j < to; j++) sum += all[j];
      out[i] = Math.round(Math.max(-1, Math.min(1, sum / (to - from))) * 32767);
    }
    const used = phase + n * step;
    const whole = Math.min(all.length, Math.floor(used));
    left = all.slice(whole);
    phase = used - whole;
    return out;
  };
}
function hearWith(o) {
  let sound = new Int16Array(HEARD_RATE * 8);
  let length = 0;
  let dropped = 0;
  let finished = false;
  let over = false;
  let heard = false;
  let failed = false;
  let turn = 0;
  let tried = [];
  let whyNot = null;
  let now = null;
  let given = 0;
  let timer;
  const drop = (to) => {
    const n = Math.min(length, Math.max(0, to - dropped));
    if (!n) return;
    sound.copyWithin(0, n, length);
    length -= n;
    dropped += n;
  };
  const stopNow = () => {
    turn++;
    clearTimeout(timer);
    now?.cancel();
    now = null;
  };
  const next = async () => {
    stopNow();
    const mine = turn;
    for (; ; ) {
      const l = LISTEN_ORDER.flatMap((s) => o.listeners().filter((x) => x.stays === s)).find((x) => !tried.includes(x));
      if (!l) {
        failed = true;
        o.onUnsettled?.("");
        return o.onFailed(whyNot);
      }
      tried.push(l);
      let wait;
      const can = await Promise.race([
        l.ready(o.lang).catch(() => ({ is: "no", why: "" })),
        new Promise((done) => wait = setTimeout(() => done({ is: "no", why: "" }), LISTEN_WAITS.ready))
      ]);
      clearTimeout(wait);
      if (over || mine !== turn) return;
      if (can.is === "no") {
        whyNot = cleanSpoken(can.why) || whyNot;
        continue;
      }
      return begin(l);
    }
  };
  const begin = (l) => {
    const mine = turn;
    const from = dropped;
    given = dropped;
    let settledTo = 0;
    let doneWith = from;
    const open = /* @__PURE__ */ new Map();
    const current = () => !over && mine === turn;
    const fail = () => current() && void next();
    const watch = () => {
      clearTimeout(timer);
      if (finished) timer = setTimeout(fail, LISTEN_WAITS.settle);
      else if (given > doneWith) timer = setTimeout(fail, LISTEN_WAITS.silent);
    };
    alive = watch;
    awaited = () => given > doneWith;
    o.onListener?.(l);
    if (!current()) return;
    try {
      const started = l.start({
        lang: o.lang,
        ...o.names?.length ? { names: o.names } : {},
        onWords(w) {
          if (!current() || !Number.isInteger(w.n) || w.n < settledTo) return;
          doneWith = Math.max(doneWith, Math.min(given, from + Math.max(0, Math.floor(w.upTo) || 0)));
          open.set(w.n, { ...w, text: cleanSpoken(w.text) });
          for (let first = open.get(settledTo); first?.settled; first = open.get(settledTo)) {
            open.delete(settledTo++);
            drop(Math.min(given, from + Math.max(0, Math.floor(first.upTo) || 0)));
            if (first.text) {
              heard = true;
              o.onText(first.text);
              if (!current()) return;
            }
          }
          o.onUnsettled?.([...open.values()].sort((a, b) => a.n - b.n).map((x) => x.text).filter(Boolean).join(" "));
          watch();
        },
        onEnd(e) {
          if (!current()) return;
          if (e.is === "failed" || !finished || [...open.values()].some((w) => w.text)) return fail();
          stopNow();
          over = true;
          length = 0;
          o.onUnsettled?.("");
          o.onDone(heard);
        }
      });
      if (!current()) return started.cancel();
      now = started;
      pass();
      if (finished) started.finish();
      watch();
    } catch {
      fail();
    }
  };
  let alive = () => {
  };
  let awaited = () => false;
  const pass = () => {
    while (now && given < dropped + length) {
      const at = given - dropped;
      const piece = sound.slice(at, Math.min(length, at + HEARD_RATE));
      given += piece.length;
      now.give(piece);
    }
  };
  void next();
  return {
    give(piece) {
      if (over || finished) return;
      if (length + piece.length > sound.length) {
        const more = new Int16Array(Math.max(sound.length * 2, length + piece.length));
        more.set(sound.subarray(0, length));
        sound = more;
      }
      sound.set(piece, length);
      length += piece.length;
      if (!now) return;
      const idle = !awaited();
      pass();
      if (idle) alive();
    },
    finish() {
      if (over || finished) return;
      finished = true;
      now?.finish();
      if (now) alive();
    },
    cancel() {
      over = true;
      stopNow();
      length = 0;
      sound = new Int16Array(0);
    },
    again() {
      if (over || !failed) return;
      failed = false;
      tried = [];
      whyNot = null;
      void next();
    },
    get kept() {
      return length / HEARD_RATE;
    }
  };
}
var CLIP_S = { least: 1.5, pause: 0.6, from: 5, to: 9, look: 0.1, most: 30, alive: 1.5 };
var loudness = (sound, from, to) => {
  let sum = 0;
  let n = 0;
  for (let i = Math.max(0, from); i < to; i += 4, n++) sum += Math.abs(sound[i]);
  return n ? sum / n : 0;
};
var endsQuiet = (sound) => {
  const tail = loudness(sound, sound.length - CLIP_S.pause * HEARD_RATE, sound.length);
  return tail < 40 || tail < loudness(sound, 0, sound.length) / 5;
};
function clipEnd(sound) {
  const look = Math.round(CLIP_S.look * HEARD_RATE);
  const last = Math.min(sound.length, CLIP_S.to * HEARD_RATE);
  let best = last;
  let least = Infinity;
  for (let at = CLIP_S.from * HEARD_RATE; at + look <= last; at += look / 2) {
    const loud = loudness(sound, at, at + look);
    if (loud <= least) [least, best] = [loud, at + look / 2];
  }
  return best;
}
var FAILURES = ["busy", "lost", "language", "refused", "broken"];
function clipListener(o) {
  let last = Promise.resolve();
  return {
    get name() {
      return o.name;
    },
    stays: o.stays,
    ready: o.ready ?? (async () => ({ is: "yes" })),
    start(s) {
      let rest = new Int16Array(0);
      let finished = false;
      let over = false;
      let working = false;
      let n = 0;
      let upTo = 0;
      let began = 0;
      const end = (e) => {
        if (over) return;
        over = true;
        clearInterval(alive);
        s.onEnd(e);
      };
      const alive = setInterval(() => {
        if (working && Date.now() - began > (o.most ?? CLIP_S.most) * 1e3) return end({ is: "failed", why: "lost" });
        s.onWords({ n, text: "", settled: false, upTo });
      }, CLIP_S.alive * 1e3);
      const work = () => {
        if (over || working) return;
        if (!rest.length && finished) return end({ is: "done" });
        const long = rest.length / HEARD_RATE;
        if (!finished && long < CLIP_S.to && !(long >= CLIP_S.least && endsQuiet(rest))) return;
        const cut = long <= CLIP_S.to ? rest.length : clipEnd(rest);
        const clip = rest.slice(0, cut);
        rest = rest.slice(cut);
        const settle = (text) => {
          working = false;
          if (over) return;
          upTo += clip.length;
          s.onWords({ n: n++, text, settled: true, upTo });
          work();
        };
        if (loudness(clip, 0, clip.length) < 12) return settle("");
        working = true;
        began = Date.now();
        const mine = last.catch(() => {
        }).then(() => over ? "" : o.transcribe(clip, s.lang, s.names));
        last = mine;
        mine.then(settle, (e) => end({ is: "failed", why: FAILURES.find((w) => w === e?.why) ?? "broken" }));
      };
      return {
        give(sound) {
          if (over || finished) return;
          const more = new Int16Array(rest.length + sound.length);
          more.set(rest);
          more.set(sound, rest.length);
          rest = more;
          work();
        },
        finish() {
          finished = true;
          work();
        },
        cancel() {
          over = true;
          clearInterval(alive);
          rest = new Int16Array(0);
        }
      };
    }
  };
}

// packages/sdk/src/keys.ts
var SHEET_KEYS = { back: "back", shift: "shift", layer: "layer", more: "layer", space: "space", enter: "enter", done: "done", close: "cancel", mic: "mic", paste: "paste", clear: "clear", system: "system", left: "left", right: "right" };
var kindOfKey = (id) => SHEET_KEYS[id] ?? "char";
var shifted = (c, byHand = false) => byHand && c === "," ? "!" : byHand && c === "." ? "?" : c === "\xDF" ? c : c.toUpperCase();
var chars = (row) => [...row].map((c) => ({ id: c, label: c, kind: "char", w: 1 }));
var key = (id, label, kind, w) => ({ id, label, kind, w });
function keyRows(layer, o = {}) {
  const bottom = [key("layer", layer === "letters" ? "123" : "ABC", "layer", 1.5), ...chars(","), key("space", "space", "space", 4.5), ...chars("."), key("enter", o.multiline ? "new line" : "done", "enter", 2)];
  const actions = [key("cancel", "Cancel", "cancel", 3), ...o.mic ? [key("mic", "Speak", "mic", 2.4)] : [], ...o.paste ? [key("paste", "Paste", "paste", 2.4)] : [], ...o.system ? [key("system", "Headset's keyboard", "system", 4)] : [], key("done", "Done", "done", 3)];
  if (layer === "letters") return [chars("qwertyuiop"), chars("asdfghjkl"), [key("shift", "shift", "shift", 1.5), ...chars("zxcvbnm"), key("back", "delete", "back", 1.5)], bottom, actions];
  return [chars("1234567890"), chars("-/:;()!?@"), [...chars(`'"_&#+=*`), key("back", "delete", "back", 2)], bottom, actions];
}
function placeKeys(layer, o = {}, rows = keyRows(layer, o)) {
  const gap = 0.012;
  const height = 1 / rows.length;
  return rows.flatMap((row, r) => {
    const total = row.reduce((sum, k) => sum + k.w, 0);
    const spread = r === rows.length - 1;
    const unit = spread ? 1 / total : 1 / 10;
    let x = spread ? 0 : (1 - total * unit) / 2;
    return row.map((k) => {
      const placed = { ...k, x: x + gap / 2, y: r * height + gap / 2, width: k.w * unit - gap, height: height - gap };
      x += k.w * unit;
      return placed;
    });
  });
}
function keyAt(keys, x, y) {
  return keys.find((k) => x >= k.x && x <= k.x + k.width && y >= k.y && y <= k.y + k.height) ?? null;
}
var endsWriting = (k) => ["cancel", "close", "done"].includes(k.kind) || k.kind === "enter" && k.label === "done";
function keyMeant(keys, x, y) {
  const on = keyAt(keys, x, y);
  if (on) return on;
  if (x < 0 || x > 1 || y < 0 || y > 1) return null;
  let [near, off, open, openOff] = [null, Infinity, null, Infinity];
  for (const k of keys) {
    const d = Math.hypot(Math.max(k.x - x, 0, x - k.x - k.width), Math.max(k.y - y, 0, y - k.y - k.height));
    if (d < off) [near, off] = [k, d];
    if (d < openOff && !endsWriting(k)) [open, openOff] = [k, d];
  }
  return near && endsWriting(near) ? openOff <= 0.015 ? open : null : near;
}
var TextEntry = class {
  value;
  /** Where the next letter goes, counted from the start as a string is. */
  caret;
  shift;
  /** Whether shift is on because a sentence begins here, and not by a press of it. */
  auto = false;
  layer = "letters";
  multiline;
  maxLength;
  fits;
  constructor(o = {}) {
    this.multiline = o.multiline ?? false;
    this.fits = o.fits;
    if (this.pad) this.layer = this.pad;
    this.maxLength = o.maxLength ?? 2e3;
    this.value = [...o.value ?? ""].slice(0, this.maxLength).join("");
    this.caret = this.value.length;
    this.shift = "off";
    this.sentence();
  }
  /** The pad of large keys it opens on, where a number or a color is asked for. */
  get pad() {
    return this.fits === "plain" ? void 0 : this.fits;
  }
  /** Whether the next letter begins a sentence, and so is a capital unless the visitor says otherwise. */
  startsSentence() {
    return !this.fits && /(^|[.!?]\s|\n)$/.test(this.before);
  }
  get before() {
    return this.value.slice(0, this.caret);
  }
  /** A capital where a sentence begins, unless shift is locked. */
  sentence() {
    if (this.shift === "lock") return;
    this.auto = this.startsSentence();
    this.shift = this.auto ? "once" : "off";
  }
  /** What stands before the caret, changed; what stands after it stays. */
  setBefore(text) {
    this.value = text + this.value.slice(this.caret);
    this.caret = text.length;
    this.sentence();
  }
  /** All of it anew, from a text box that holds it. */
  set(text) {
    this.value = "";
    this.caret = 0;
    this.type(text);
  }
  /** The caret somewhere else: never within a letter made of two. */
  moveTo(at) {
    const to = Math.max(0, Math.min(this.value.length, Math.round(at)));
    this.caret = /[\udc00-\udfff]/.test(this.value[to] ?? "") ? to - 1 : to;
    this.sentence();
  }
  /** One letter to the left or the right. */
  step(by) {
    const next = by < 0 ? [...this.before].at(-1) : [...this.value.slice(this.caret)][0];
    if (next) this.moveTo(this.caret + by * next.length);
  }
  /** Add text as it is: from a real keyboard, or pasted. */
  type(text) {
    const clean = this.multiline ? text.replace(/\r/g, "") : text.replace(/[\r\n]+/g, " ");
    const room = Math.max(0, this.maxLength - [...this.value].length);
    this.setBefore(this.before + [...clean].slice(0, room).join(""));
  }
  erase() {
    this.setBefore([...this.before].slice(0, -1).join(""));
  }
  /** The word before the caret, and the space after it: for a delete that is held down. */
  eraseWord() {
    this.setBefore(this.before.replace(/\S*\s*$/u, ""));
  }
  /** What a key shows now: a letter as a capital while shift is on. */
  label(k) {
    return k.kind === "char" && this.shift !== "off" ? k.label.toUpperCase() : k.label;
  }
  /** Press a key by its id. Returns what happened: still typing, finished, given up, or asked for the headset's own keyboard. */
  press(id, keys = keyRows(this.layer, { multiline: this.multiline, system: true, paste: true }).flat()) {
    const k = keys.find((x) => x.id === id);
    if (!k) return "typing";
    switch (k.kind) {
      case "char": {
        const was = this.shift;
        this.type(was === "off" ? k.id : shifted(k.id, !this.auto));
        return "typing";
      }
      case "space":
        this.type(" ");
        return "typing";
      case "back":
        this.erase();
        return "typing";
      case "shift":
        this.shift = this.shift === "off" ? "once" : this.shift === "once" ? "lock" : "off";
        this.auto = false;
        return "typing";
      case "layer":
        this.layer = k.id === "more" ? this.layer === "more" ? "symbols" : "more" : this.layer === "letters" ? "symbols" : this.layer === this.pad ? "letters" : this.pad ?? "letters";
        return "typing";
      case "enter":
        if (!this.multiline) return "done";
        this.type("\n");
        return "typing";
      case "clear":
        this.set("");
        return "typing";
      case "left":
        this.step(-1);
        return "typing";
      case "right":
        this.step(1);
        return "typing";
      case "done":
        return "done";
      case "cancel":
        return "cancel";
      case "system":
        return "system";
      case "mic":
        return "mic";
      case "paste":
        return "paste";
      default:
        return "typing";
    }
  }
};

// packages/sdk/src/term-keys.ts
var ESC = "\x1B";
function ctrlCode(ch) {
  if (/^[a-zA-Z]$/.test(ch)) return String.fromCharCode(ch.toUpperCase().charCodeAt(0) - 64);
  const others = { "@": 0, " ": 0, "[": 27, "\\": 28, "]": 29, "^": 30, _: 31, "?": 127 };
  return ch in others ? String.fromCharCode(others[ch]) : ch;
}
var NAMED = {
  Enter: "\r",
  Backspace: "\x7F",
  Tab: "	",
  Escape: ESC,
  ArrowUp: `${ESC}[A`,
  ArrowDown: `${ESC}[B`,
  ArrowRight: `${ESC}[C`,
  ArrowLeft: `${ESC}[D`,
  Home: `${ESC}[H`,
  End: `${ESC}[F`,
  Insert: `${ESC}[2~`,
  Delete: `${ESC}[3~`,
  PageUp: `${ESC}[5~`,
  PageDown: `${ESC}[6~`,
  F1: `${ESC}OP`,
  F2: `${ESC}OQ`,
  F3: `${ESC}OR`,
  F4: `${ESC}OS`
};
function keyBytes(e) {
  if (e.metaKey) return null;
  if (e.ctrlKey && e.shiftKey && /^[cv]$/i.test(e.key)) return null;
  if (e.ctrlKey && !e.altKey && /^v$/i.test(e.key)) return null;
  if (e.key === "Tab" && e.shiftKey) return `${ESC}[Z`;
  const named = NAMED[e.key];
  if (named !== void 0) return e.altKey ? ESC + named : named;
  if ([...e.key].length !== 1) return null;
  const ch = e.ctrlKey ? ctrlCode(e.key) : e.key;
  return e.altKey ? ESC + ch : ch;
}
function forApplication(bytes, applicationCursor) {
  return applicationCursor ? bytes.replace(/^\x1b\[([ABCDHF])$/, `${ESC}O$1`) : bytes;
}
function pasteBytes(text, bracketed) {
  const clean = text.replace(/\r?\n/g, "\r");
  return bracketed ? `${ESC}[200~${clean.replace(/\x1b\[20[01]~/g, "")}${ESC}[201~` : clean;
}
var chars2 = (row) => [...row].map((c) => ({ id: c, label: c, kind: "char", w: 1 }));
var key2 = (id, label, kind, w) => ({ id, label, kind, w });
function liveRows(layer, o = {}) {
  const top = [key2("esc", "esc", "esc", 1.4), key2("tab", "tab", "tab", 1.4), key2("ctrl", "ctrl", "ctrl", 1.4), key2("left", "\u2190", "left", 1), key2("down", "\u2193", "down", 1), key2("up", "\u2191", "up", 1), key2("right", "\u2192", "right", 1), ...chars2("/-").map((k, i) => ({ ...k, w: i ? 0.8 : 1 }))];
  const next = layer === "letters" ? "123" : layer === "symbols" ? "#+=" : "abc";
  const bottom = [key2("layer", next, "layer", 1.5), ...chars2(","), key2("space", "space", "space", 4.5), ...chars2("."), key2("enter", "enter", "enter", 2)];
  const away = o.mic ? [key2("mic", "Speak", "mic", 3), key2("close", "Put the keyboard away", "close", 7)] : [key2("close", "Put the keyboard away", "close", 10)];
  if (layer === "letters") return [top, ...keyRows("letters").slice(0, 3), bottom, away];
  if (layer === "symbols") return [top, chars2("1234567890"), chars2(`:;()$&@"'_`), [...chars2("|~<>{}[]\\"), key2("back", "del", "back", 1)], bottom, away];
  const pages = [key2("pgup", "page up", "pgup", 2.5), key2("pgdn", "page down", "pgdn", 2.5), key2("home", "home", "home", 1.5), key2("end", "end", "end", 1.5), key2("back", "delete", "back", 2)];
  return [top, chars2("!?`#+=*%^"), pages, bottom, away];
}
function placeLiveKeys(layer, o = {}) {
  return placeKeys("letters", {}, liveRows(layer, o));
}
var LiveKeys = class {
  shift = "off";
  /** Ctrl is pressed first, then the letter: there is one pointer, not ten fingers. */
  ctrl = false;
  layer = "letters";
  /** Whether a key should be drawn lit. */
  lit(k) {
    return k.kind === "shift" && this.shift !== "off" || k.kind === "ctrl" && this.ctrl;
  }
  label(k) {
    return k.kind === "char" && this.shift !== "off" ? k.label.toUpperCase() : k.label;
  }
  press(id, keys = liveRows(this.layer).flat()) {
    const k = keys.find((x) => x.id === id);
    if (!k) return null;
    const send = (bytes) => {
      const out = this.ctrl ? ctrlCode(bytes) : bytes;
      this.ctrl = false;
      return { send: out };
    };
    switch (k.kind) {
      case "char": {
        const ch = this.shift === "off" ? k.id : k.id.toUpperCase();
        if (this.shift === "once") this.shift = "off";
        return send(ch);
      }
      case "space":
        return send(" ");
      case "enter":
        return send("\r");
      case "back":
        return send("\x7F");
      case "tab":
        return send("	");
      case "esc":
        return send(ESC);
      case "up":
        return send(`${ESC}[A`);
      case "down":
        return send(`${ESC}[B`);
      case "right":
        return send(`${ESC}[C`);
      case "left":
        return send(`${ESC}[D`);
      case "pgup":
        return send(`${ESC}[5~`);
      case "pgdn":
        return send(`${ESC}[6~`);
      case "home":
        return send(`${ESC}[H`);
      case "end":
        return send(`${ESC}[F`);
      case "shift":
        this.shift = this.shift === "off" ? "once" : this.shift === "once" ? "lock" : "off";
        return null;
      case "ctrl":
        this.ctrl = !this.ctrl;
        return null;
      case "layer":
        this.layer = this.layer === "letters" ? "symbols" : this.layer === "symbols" ? "more" : "letters";
        return null;
      case "close":
        return { close: true };
      case "mic":
        return { mic: true };
      default:
        return null;
    }
  }
};

export {
  kindOfKey,
  shifted,
  endsWriting,
  keyMeant,
  TextEntry,
  addProgram,
  programsRunning,
  STAY_BACK_SEC,
  markComingBack,
  wasRefreshed,
  createStay,
  LISTEN_ORDER,
  LISTEN_MOST_S,
  cleanSpoken,
  soundTo16k,
  hearWith,
  clipListener,
  keyBytes,
  forApplication,
  pasteBytes,
  placeLiveKeys,
  LiveKeys
};
