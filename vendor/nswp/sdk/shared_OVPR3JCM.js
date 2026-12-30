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

export {
  LISTEN_ORDER,
  LISTEN_MOST_S,
  cleanSpoken,
  soundTo16k,
  hearWith,
  clipListener
};
