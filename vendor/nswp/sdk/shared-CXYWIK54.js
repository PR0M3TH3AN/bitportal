import {
  mayFetchUnasked
} from "./shared-4O3XN2CF.js";
import {
  arrivedSettings,
  reportSettings,
  sayWorldLook
} from "./shared-2HFAELR6.js";

// packages/sdk/src/view-covers.ts
var sources = /* @__PURE__ */ new Map();
function addViewCover(source, kind = "page") {
  sources.set(source, kind);
  return () => void sources.delete(source);
}
function barsAtFoot() {
  if (typeof innerHeight !== "number") return 0;
  return Math.max(0, ...viewCovers(["bar"]).filter((c) => c.y + c.h >= innerHeight - 24 && c.y > innerHeight / 2).map((c) => Math.ceil(innerHeight - c.y)));
}
function keepAboveBars(apply) {
  let last = -1;
  const look = () => {
    const foot = barsAtFoot();
    if (foot !== last) apply(last = foot);
  };
  look();
  const every = typeof setInterval === "function" ? setInterval(look, 250) : null;
  return () => void (every && clearInterval(every));
}
function viewCovers(kinds) {
  const out = [];
  for (const [source, kind] of sources) {
    if (kinds ? !kinds.includes(kind) : kind === "card") continue;
    let boxes = [];
    try {
      boxes = source();
    } catch {
      boxes = [];
    }
    for (const b of boxes) if ([b.x, b.y, b.width, b.height].every(Number.isFinite) && b.width > 0 && b.height > 0) out.push({ x: b.x, y: b.y, w: b.width, h: b.height });
  }
  return out;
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
  switch: "M4 8h13l-3-3M20 16H7l3 3"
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
    if (e.repeat || e.ctrlKey && !isCtrl(e.code) && !crouchOnCtrl() || e.metaKey || e.altKey || e.code === "Escape" || o.quiet(e)) return;
    const way = keyWay();
    if (!way) return;
    const gives = meaningsOfKey(e.code, way, meant());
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
function helpWords(whose) {
  const how = "Drag to look around. Walk with W, A, S, D or the up and down arrows; the left and right arrows turn you. Or point at the floor and select to step there: twice to run. Shift runs and Space jumps. The key left of 1 brings these controls up in any world, whatever is on screen; on a touch screen, hold two fingers still. Select a doorway to see where it leads before you go.";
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
var STANDARD_ORDER = ["back", "main", "home", "go-home", "doors", "list", "vr", "room-join", "room-mic", "room-chat", "jump"];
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
      for (const fn of sayers) fn(text, more || void 0);
    },
    run(id, typed, file) {
      const a = actions.find((x) => x.id === id);
      if (!a || a.hidden?.() || a.kind === "line") return false;
      for (const fn of signals) fn("press");
      void Promise.resolve().then(() => a.kind === "file" ? a.act(void 0, file) : a.act(a.kind === "field" || a.kind === "slider" ? typed : void 0)).catch(() => {
      }).finally(changed);
      return true;
    },
    setTheme(patch, keep5 = false) {
      if (keep5) {
        visitor = { ...visitor, ...patch };
        saveVisitorTheme(visitor);
      }
      worldPatch = keep5 ? {} : patch;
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
        return { id: a.id, label: read(a.label), icon: (typeof a.icon === "function" ? a.icon() : a.icon) ?? null, on: a.on ? a.on() : null, tone: (typeof a.tone === "function" ? a.tone() : a.tone) ?? "normal", key: slot === -1 ? "" : String(slot + 1), short: read(a.short) || read(a.label), ...a.detail && read(a.detail) ? { detail: read(a.detail) } : {}, kind: a.kind ?? "button", ...a.kind === "copy" ? { copy: read(a.copy) } : {}, ...a.kind === "field" && a.holds !== void 0 ? { holds: read(a.holds) } : {}, ...a.kind === "field" && a.fits ? { fits: a.fits } : {}, ...a.kind === "field" && a.does !== void 0 ? { does: read(a.does) } : {}, ...a.kind === "field" && a.about !== void 0 ? { about: read(a.about) } : {}, ...a.kind === "file" ? { accept: a.accept ?? [] } : {}, ...a.kind === "slider" && a.slider ? { slider: a.slider } : {}, color: read(a.color), ...a.picture ? { picture: a.picture } : {}, mark: (typeof a.mark === "function" ? a.mark() : a.mark) ?? null, faint: a.faint?.() === true, ...a.careful !== void 0 ? { careful: a.careful } : {}, ...a.kept ? { kept: true } : {}, ...a.lead && a.hotbar && !a.kept ? { lead: true } : {} };
      };
      const known = new Set(sections.map((s) => s.id));
      const extra = [...new Set(showing.filter((a) => !a.kept).map((a) => a.section ?? "travel").filter((id) => !known.has(id)))].map((id) => ({ id, label: id }));
      const shown3 = [...sections, ...extra].map((s) => ({ id: s.id, label: s.label, icon: s.icon ?? null, note: read(s.note), ...s.toolRail ? { toolRail: true } : {}, ...s.workspace && worldTabs().includes(s.id) ? { workspace: s.workspace } : {}, card: s.card?.() ?? null, items: showing.filter((a) => !a.kept && (a.section ?? "travel") === s.id).map(item), pinned: (pins ?? []).includes(s.id), ...worldTabs().includes(s.id) ? { world: true } : {} })).filter((s) => s.items.length > 0 || s.note || s.card).map((s) => s.id === "help" && helpReadsLog(s.items) ? { ...s, note: "" } : s);
      return {
        title: opts.title,
        address: opts.address ?? "",
        target,
        detail,
        loading,
        sections: shown3,
        hotbar: bar.map(item),
        // Only tabs this place has: a tab pinned in another world that isn't here is kept, and not shown.
        pins: (pins ?? []).flatMap((id, i) => {
          const tab = shown3.find((x) => x.id === id);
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
        world: worldTile ? { name: worldTile.name, ...worldTile.deskArch ? { deskArch: true } : {}, icon: worldTile.icon ?? null, ...worldTile.picture ? { picture: worldTile.picture } : {}, accent: worldColours().accent, tabs: worldTabs().filter((id) => shown3.some((x) => x.id === id)), press: !!worldTile.press, toggle: !!worldTile.press && worldTile.toggle === true } : null,
        chat: chat.view(),
        feed: feed.view(),
        letters: letters.view()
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
    chat,
    feed,
    letters
  };
  onOwnLookChange(() => {
    theme = resolveTheme(drawnAsk(), visitor);
    changed();
  });
  const keep4 = (patch) => controls.setTheme(patch, true);
  controls.add(
    ...UI_PRESETS.map(
      (p) => ({ id: `look-${p.id}`, careful: false, section: "look", kind: "swatch", color: p.accent, label: p.label, on: () => theme.accent === p.accent, act: () => keep4({ accent: p.accent }) })
    ),
    { id: "look-size", section: "look", icon: "size", label: () => theme.scale > 1 ? "Text: larger" : "Text: normal", on: () => theme.scale > 1, act: () => keep4({ scale: theme.scale > 1 ? 1 : 1.25 }) },
    { id: "look-motion", section: "look", icon: "motion", label: () => theme.motion ? "Motion: on" : "Motion: off", on: () => theme.motion, act: () => keep4({ motion: !theme.motion }) },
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
      act: () => keep4({ wrist: theme.wrist === "off" ? "left" : "off" })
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

// packages/sdk/src/picture.ts
import { cleanPicture } from "@nswp/core";
var PICTURES_KEY = "nswp:pictures";
var PICTURE_LIMITS = { bytes: 3e6, size: 128, waitMs: 9e3 };
var shown2 = null;
var watchers3 = /* @__PURE__ */ new Set();
function showsPictures() {
  if (shown2 !== null) return shown2;
  const came = arrivedSettings().pictures;
  let kept = null;
  try {
    kept = localStorage.getItem(PICTURES_KEY);
  } catch {
  }
  shown2 = came ?? kept !== "0";
  if (came !== void 0) keep3(shown2);
  reportSettings("pictures", () => ({ pictures: showsPictures() }), (now) => void (now.pictures !== void 0 && now.pictures !== shown2 && setShowsPictures(now.pictures)));
  return shown2;
}
var keep3 = (on2) => {
  try {
    if (on2) localStorage.removeItem(PICTURES_KEY);
    else localStorage.setItem(PICTURES_KEY, "0");
  } catch {
  }
};
function setShowsPictures(on2) {
  showsPictures();
  shown2 = on2;
  keep3(on2);
  for (const w of watchers3) w();
}
function onPicturesChange(cb) {
  watchers3.add(cb);
  return () => void watchers3.delete(cb);
}
function badge(image, width, height) {
  const size = PICTURE_LIMITS.size;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const g = canvas.getContext("2d");
  g.beginPath();
  g.arc(size / 2, size / 2, size / 2 - 1, 0, Math.PI * 2);
  g.closePath();
  g.clip();
  const side = Math.min(width, height);
  g.drawImage(image, (width - side) / 2, (height - side) / 2, side, side, 0, 0, size, size);
  return canvas;
}
function cropToDots(width, height) {
  return (image, w, h) => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const g = canvas.getContext("2d");
    const scale = Math.min(w / width, h / height);
    const [sw, sh] = [width * scale, height * scale];
    g.imageSmoothingQuality = "high";
    g.drawImage(image, (w - sw) / 2, (h - sh) / 2, sw, sh, 0, 0, width, height);
    return canvas;
  };
}
async function byFetch(url, shape = badge) {
  const res = await fetch(url, { mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", redirect: "follow", signal: AbortSignal.timeout(PICTURE_LIMITS.waitMs) });
  if (!res.ok) return null;
  const type = res.headers.get("content-type") ?? "";
  if (!/^image\/(png|jpeg|webp|gif|avif)\b/i.test(type)) return null;
  if (Number(res.headers.get("content-length") ?? 0) > PICTURE_LIMITS.bytes) return null;
  const blob = await res.blob();
  if (blob.size > PICTURE_LIMITS.bytes) return null;
  const bitmap = await createImageBitmap(blob);
  try {
    return shape(bitmap, bitmap.width, bitmap.height);
  } finally {
    bitmap.close();
  }
}
function byImage(url, shape = badge) {
  return new Promise((done) => {
    const img = new Image();
    const timer = setTimeout(() => done(null), PICTURE_LIMITS.waitMs);
    img.crossOrigin = "anonymous";
    img.referrerPolicy = "no-referrer";
    img.decoding = "async";
    img.onload = () => {
      clearTimeout(timer);
      try {
        done(img.naturalWidth > 0 && img.naturalWidth <= 8192 && img.naturalHeight <= 8192 ? shape(img, img.naturalWidth, img.naturalHeight) : null);
      } catch {
        done(null);
      }
    };
    img.onerror = () => {
      clearTimeout(timer);
      done(null);
    };
    img.src = url;
  });
}
var loaded = /* @__PURE__ */ new Map();
function loadPicture(address) {
  const url = cleanPicture(address);
  if (!url || !showsPictures() || typeof document === "undefined" || !mayFetchUnasked(url)) return Promise.resolve(null);
  let asked = loaded.get(url);
  if (!asked) {
    asked = byFetch(url).catch(() => null).then((got) => got ?? byImage(url)).catch(() => null);
    loaded.set(url, asked);
  }
  return asked;
}
function loadPictureDots(address, width, height) {
  const url = cleanPicture(address);
  const [w, h] = [Math.max(1, Math.min(64, Math.round(width))), Math.max(1, Math.min(64, Math.round(height)))];
  if (!url || !showsPictures() || typeof document === "undefined" || !mayFetchUnasked(url)) return Promise.resolve(null);
  const key = `${w}x${h} ${url}`;
  let asked = loaded.get(key);
  if (!asked) {
    asked = byFetch(url, cropToDots(w, h)).catch(() => null).then((got) => got ?? byImage(url, cropToDots(w, h))).catch(() => null);
    loaded.set(key, asked);
  }
  return asked;
}

// packages/sdk/src/ui/summon.ts
import { hypot } from "@nswp/core";
var SUMMON_KEY = "Backquote";
var isSummons = (e, plain) => e.code === SUMMON_KEY && !e.shiftKey && plain(e);
var SUMMON_HOLD = 600;
var SUMMON_SLOP = 18;
function createHoldWatch(o) {
  const hold = o.hold ?? SUMMON_HOLD;
  const slop = o.slop ?? SUMMON_SLOP;
  let from = null;
  let timer = null;
  const cancel = () => {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    from = null;
  };
  return {
    touches(points) {
      if (points.length !== 2) return cancel();
      if (!from) {
        from = points.map((p) => ({ x: p.x, y: p.y }));
        timer = setTimeout(() => {
          cancel();
          o.onHeld();
        }, hold);
        return;
      }
      if (points.some((p, i) => hypot(p.x - from[i].x, p.y - from[i].y) > slop)) cancel();
    },
    cancel
  };
}
function createHeldButton(hold = SUMMON_HOLD) {
  let held = 0;
  let fired = false;
  return (down, dt) => {
    if (!down) {
      held = 0;
      fired = false;
      return false;
    }
    held += Math.max(0, dt) * 1e3;
    if (fired || held < hold) return false;
    fired = true;
    return true;
  };
}

// packages/sdk/src/headset-browser.ts
import { HEADSET_BROWSERS } from "@nswp/core";
function headsetBrowser(agent = typeof navigator === "undefined" ? "" : navigator.userAgent ?? "") {
  return HEADSET_BROWSERS.test(agent);
}

export {
  addViewCover,
  keepAboveBars,
  viewCovers,
  ICONS,
  CHAT_KEY,
  showsChat,
  setShowsChat,
  onChatChange,
  chatParts,
  wrapWords,
  CLICKED_MEANINGS,
  MEAN_REACH,
  MEANT_THINGS_MOST,
  plainPress,
  OFFER_WORDS,
  OFFER_ROW,
  helpWords,
  helpReadsLog,
  FEED_LIMITS,
  ago,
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
  archSwaps,
  PICTURES_KEY,
  PICTURE_LIMITS,
  showsPictures,
  setShowsPictures,
  onPicturesChange,
  loadPicture,
  loadPictureDots,
  headsetBrowser,
  SUMMON_KEY,
  isSummons,
  SUMMON_HOLD,
  SUMMON_SLOP,
  createHoldWatch,
  createHeldButton
};
