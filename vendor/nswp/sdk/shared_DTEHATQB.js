import {
  CLIENT_WORD_MS,
  arriveAs,
  arriveWith,
  arrivedSettings,
  currentForm,
  currentSettings,
  framed,
  leavingOnPurpose,
  onClientHas,
  reportSettings,
  resumeFullscreen,
  sayLeaving,
  sayWorldLook,
  sendLastWords
} from "./shared_KC445JCP.js";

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
var altWalking = /* @__PURE__ */ new Set();
var walkOnAlt = (who, on2) => void (on2 ? altWalking.add(who) : altWalking.delete(who));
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
var scrollMore = (scroll, room2, content) => {
  const most = Math.max(0, content - room2);
  return { above: most > 0.5 && scroll > 0.5, below: most > 0.5 && scroll < most - 0.5 };
};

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
    const own2 = i === -1 && s.id.startsWith("lent:") ? sections.findIndex((x) => x.id === s.id.slice(5)) : -1;
    if (own2 !== -1) sections.splice(own2 + 1, 0, { ...s });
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
    setTheme(patch, keep6 = false) {
      if (keep6) {
        visitor = { ...visitor, ...patch };
        saveVisitorTheme(visitor);
      }
      worldPatch = keep6 ? {} : patch;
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
      const own2 = pressable.filter((a) => !a.kept);
      const bar = [...barInOrder(own2.filter((a) => a.hotbar)).slice(0, 6), ...pressable.filter((a) => a.kept).slice(0, 6)];
      const item = (a) => {
        const slot = bar.indexOf(a);
        const now = rowsNow.of(a.id);
        return { id: a.id, label: now ? [now.words, now.small, now.buttons.find((b) => b.main)?.label ?? ""].filter(Boolean).reduce((all, next) => all + (/[.…]$/.test(all) ? " " : " \xB7 ") + next) : read(a.label), ...now ? { now } : {}, icon: (typeof a.icon === "function" ? a.icon() : a.icon) ?? null, on: a.on ? a.on() : null, tone: (typeof a.tone === "function" ? a.tone() : a.tone) ?? "normal", key: slot === -1 ? "" : String(slot + 1), short: read(a.short) || read(a.label), ...!now && a.detail && read(a.detail) ? { detail: read(a.detail) } : {}, kind: a.kind ?? "button", ...a.kind === "copy" ? { copy: read(a.copy) } : {}, ...a.kind === "field" && a.holds !== void 0 ? { holds: read(a.holds) } : {}, ...a.kind === "field" && a.fits ? { fits: a.fits } : {}, ...a.kind === "field" && a.does !== void 0 ? { does: read(a.does) } : {}, ...a.kind === "field" && a.about !== void 0 ? { about: read(a.about) } : {}, ...a.kind === "file" ? { accept: a.accept ?? [] } : {}, ...a.kind === "slider" && a.slider ? { slider: a.slider } : {}, ...a.kind === "line" && a.progress ? { progress: cleanProgress(a.progress()) } : {}, color: read(a.color), ...a.picture ? { picture: a.picture } : {}, mark: (typeof a.mark === "function" ? a.mark() : a.mark) ?? null, faint: a.faint?.() === true, ...a.waits?.() ? { waits: true } : {}, ...a.careful !== void 0 ? { careful: a.careful } : {}, ...a.kept ? { kept: true } : {}, ...a.lead && a.hotbar && !a.kept ? { lead: true } : {} };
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
  const keep5 = (patch) => controls.setTheme(patch, true);
  controls.add(
    ...UI_PRESETS.map(
      (p) => ({ id: `look-${p.id}`, careful: false, section: "look", kind: "swatch", color: p.accent, label: p.label, on: () => theme.accent === p.accent, act: () => keep5({ accent: p.accent }) })
    ),
    { id: "look-size", section: "look", icon: "size", label: () => theme.scale > 1 ? "Text: larger" : "Text: normal", on: () => theme.scale > 1, act: () => keep5({ scale: theme.scale > 1 ? 1 : 1.25 }) },
    { id: "look-motion", section: "look", icon: "motion", label: () => theme.motion ? "Motion: on" : "Motion: off", on: () => theme.motion, act: () => keep5({ motion: !theme.motion }) },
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
      act: () => keep5({ wrist: theme.wrist === "off" ? "left" : "off" })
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

// packages/sdk/src/no-answer.ts
var NO_ANSWER_HOLD = { first: 30, most: 600 };
function createNoAnswer(now, hold = NO_ANSWER_HOLD) {
  const kept = /* @__PURE__ */ new Map();
  return {
    held: (key) => {
      const k = kept.get(key);
      return !!k && now() < k.until;
    },
    due: (key) => {
      const k = kept.get(key);
      return !!k && now() >= k.until;
    },
    has: (key) => kept.has(key),
    asking: (key) => kept.get(key)?.until === Number.POSITIVE_INFINITY,
    ask(key) {
      const k = kept.get(key);
      kept.set(key, { until: Number.POSITIVE_INFINITY, hold: k?.hold ?? 0 });
    },
    noAnswer(key) {
      const last = kept.get(key)?.hold ?? 0;
      const next = last ? Math.min(hold.most, last * 2) : hold.first;
      kept.set(key, { until: now() + next * 1e3, hold: next });
    },
    forget: (key) => void kept.delete(key)
  };
}

// packages/sdk/src/relay-book.ts
import { BITRELAY, cleanRelayUrl, DISCOVERY, DISCOVERY_RELAYS, learnRelays, pickDiscovered, pickRelays, publishEvent, queryRelays, readRelayList, RELAY_DISCOVERY_KIND, RELAY_LIST_KIND, RELAY_PICK, usualBeside, verifyEvent, WRAP_KIND } from "@nswp/core";
var KEY3 = "nswp:relays";
var notes = null;
var read2 = () => {
  if (notes) return notes;
  try {
    const kept = JSON.parse(globalThis.localStorage?.getItem(KEY3) ?? "{}");
    notes = kept && typeof kept === "object" && !Array.isArray(kept) ? kept : {};
  } catch {
    notes = {};
  }
  return notes;
};
function learnFrom(results, now = Date.now()) {
  notes = learnRelays(read2(), results, now);
  try {
    globalThis.localStorage?.setItem(KEY3, JSON.stringify(notes));
  } catch {
  }
}
function relaysWell(o, now = Date.now()) {
  return pickRelays({ ...o, notes: withMonitors(read2()), now });
}
var openOf = (urls, to, at) => {
  const notes2 = withMonitors(read2());
  return [...new Set(urls.map(cleanRelayUrl).filter(Boolean))].filter((u) => pickRelays({ own: [u], usual: [], notes: notes2, now: at, for: to }).relays.includes(u));
};
var withMonitors = (kept) => {
  if (!found?.closed.length) return kept;
  const next = { ...kept };
  for (const url of found.closed) next[url] = { ...next[url] ?? { ok: 0, failed: 0, at: found.at }, closed: { ...next[url]?.closed ?? {}, write: found.at } };
  return next;
};
async function sendWell(event, o) {
  const publish = o.publish ?? publishEvent;
  const now = o.now ?? (() => Date.now());
  const wrapped = event.kind === WRAP_KIND;
  const first = relaysWell({ own: o.own, usual: o.usual, for: "write", ...wrapped ? {} : { usualAtLeast: RELAY_PICK.usual } }, now());
  const onLate = (late) => learnFrom(late, now());
  const sent = await publish(first.relays, event, void 0, { onLate }).catch(() => ({ relays: Object.fromEntries(first.relays.map((r) => [r, "error: not sent"])) }));
  learnFrom(sent.relays, now());
  let took = 0;
  let others = 0;
  const count = (relays) => {
    for (const [url, said] of Object.entries(relays)) {
      if (said !== "ok") continue;
      took++;
      if (cleanRelayUrl(url) !== BITRELAY) others++;
    }
  };
  count(sent.relays);
  const tried = [...first.relays];
  if (others < RELAY_PICK.took && !(wrapped && took > 0)) {
    const rest = openOf(usualBeside(o.own, o.usual).filter((r) => !tried.includes(cleanRelayUrl(r))), "write", now());
    if (rest.length) {
      const again = await publish(rest, event).catch(() => ({ relays: Object.fromEntries(rest.map((r) => [r, "error: not sent"])) }));
      learnFrom(again.relays, now());
      count(again.relays);
      tried.push(...rest);
    }
  }
  if (others === 0 && maySendBackUp(tried, o) && event.kind !== WRAP_KIND) {
    const more = (await foundRelays({ not: tried, now, ...o.query ? { query: o.query } : {} })).open;
    for (let round = 0; round < BACKUP_ROUNDS && others === 0; round++) {
      const batch = more.slice(round * BACKUP_AT_ONCE, (round + 1) * BACKUP_AT_ONCE);
      if (!batch.length) break;
      const last = await publish(batch, event).catch(() => ({ relays: Object.fromEntries(batch.map((r) => [r, "error: not sent"])) }));
      learnFrom(last.relays, now());
      count(last.relays);
      tried.push(...batch);
    }
  }
  return { took, relays: tried, own: first.own };
}
async function askWell(filter, o) {
  const now = o.now ?? (() => Date.now());
  const asked = relaysWell(o, now()).relays;
  return queryBacked(asked, filter, o.timeoutMs ?? 4e3, { ...o.query ? { query: o.query } : {}, now, ...o.onEvent ? { onEvent: o.onEvent } : {}, ...soonOf(o) });
}
var soonOf = (o) => ({ ...o.soonMs !== void 0 ? { soonMs: o.soonMs } : {}, ...o.onRest ? { onRest: o.onRest } : {} });
async function askSoon(filter, o, use) {
  let first = false;
  let rest = null;
  const got = await askWell(filter, { ...o, soonMs: RELAY_PICK.soonMs, onRest: (all) => first ? use(all, true) : void (rest = all) }).catch(() => null);
  first = true;
  use(rest ?? got, !!rest || !got?.early);
}
var LIST_KEY = "nswp:relays:list";
var MENDED_KEY = "nswp:relays:mended";
var MENDED_FOR_MS = 24 * 3600 * 1e3;
var lists = /* @__PURE__ */ new Map();
var keptList = (who) => {
  try {
    const kept = JSON.parse(globalThis.localStorage?.getItem(LIST_KEY) ?? "null");
    return verifyEvent(kept) && kept.kind === RELAY_LIST_KIND && kept.pubkey === who ? kept : null;
  } catch {
    return null;
  }
};
var keepList = (list) => {
  try {
    globalThis.localStorage?.setItem(LIST_KEY, JSON.stringify(list));
  } catch {
  }
};
var mendedHere = {};
var mended = () => {
  try {
    const kept = JSON.parse(globalThis.localStorage?.getItem(MENDED_KEY) ?? "null");
    return kept && typeof kept === "object" && !Array.isArray(kept) ? kept : mendedHere;
  } catch {
    return mendedHere;
  }
};
var refusedReading = (said) => /^closed: (auth-required|restricted):/.test(said);
var ASK_WIDER = 2;
var askEach = async (urls, filter, ms, query, now, into, events) => {
  await Promise.all(
    urls.map(async (url) => {
      const got = await query([url], filter, ms).catch(() => ({ events: [], relays: { [url]: "error: not asked" } }));
      learnFrom(got.relays, now());
      const ids = /* @__PURE__ */ new Set();
      for (const e of got.events) {
        if (!verifyEvent(e)) continue;
        ids.add(e.id);
        events.set(e.id, e);
      }
      into.set(url, { said: got.relays[url] ?? Object.values(got.relays)[0] ?? "timeout", ids });
    })
  );
};
var newest = (events) => events.slice().sort((x, y) => y.created_at - x.created_at || (x.id < y.id ? -1 : 1))[0] ?? null;
var putBack = (note, asked, o) => {
  if (!o.publish && typeof document === "undefined") return;
  if (note.kind === WRAP_KIND) return;
  const done = mended();
  const at = o.now();
  const missing = [...asked.entries()].filter(([url, a]) => a.said === "eose" && !a.ids.has(note.id) && !(at - (done[`${url} ${note.id}`] ?? -Infinity) < MENDED_FOR_MS)).map(([url]) => url);
  const ownFirst = [...missing.filter((u) => o.first?.includes(u)), ...missing.filter((u) => !o.first?.includes(u))];
  const to = openOf(ownFirst, "write", at).slice(0, RELAY_PICK.mend);
  if (!to.length) return;
  const next = Object.fromEntries(Object.entries(done).filter(([, when]) => at - when < MENDED_FOR_MS));
  for (const url of to) next[`${url} ${note.id}`] = at;
  mendedHere = next;
  try {
    globalThis.localStorage?.setItem(MENDED_KEY, JSON.stringify(next));
  } catch {
  }
  void (o.publish ?? publishEvent)(to, note).then((sent) => learnFrom(sent.relays, o.now())).catch(() => null);
};
var askFirst = (urls, filter, most, grace, query, now, into, events, pending) => new Promise((done) => {
  let left = urls.length;
  let graceTimer = null;
  let oneMore = null;
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (graceTimer) clearTimeout(graceTimer);
    if (oneMore) clearTimeout(oneMore);
    clearTimeout(cap);
    done();
  };
  const cap = setTimeout(finish, most);
  if (!left) return finish();
  for (const url of urls) {
    const asking = askEach([url], filter, most, query, now, into, events).then(() => {
      left--;
      if (events.size && !graceTimer) graceTimer = setTimeout(finish, grace);
      if (left === 0) finish();
      else if (left === 1 && !oneMore && urls.includes(BITRELAY) && !into.has(BITRELAY) && urls.some((u) => into.get(u)?.said === "eose")) oneMore = setTimeout(finish, RELAY_PICK.oneMoreMs);
    });
    pending?.push(asking);
  }
});
var listOf = async (who, o) => {
  const asked = /* @__PURE__ */ new Map();
  const events = /* @__PURE__ */ new Map();
  const best = relaysWell({ own: [], usual: o.usual, for: "read" }, o.now()).relays;
  await askFirst(best, { kinds: [RELAY_LIST_KIND], authors: [who], limit: 4 }, RELAY_PICK.listWaitMs, RELAY_PICK.graceMs, o.query, o.now, asked, events);
  const had = o.mine ? keptList(who) : lists.get(who) ?? null;
  const list = newest([...events.values(), ...had ? [had] : []].filter((e) => e.kind === RELAY_LIST_KIND && e.pubkey === who));
  if (!list) return null;
  if (o.mine) {
    keepList(list);
    putBack(list, asked, o);
  } else lists.set(who, list);
  return list;
};
async function relaysOf(who, o) {
  const known = o.mine ? keptList(who) : lists.get(who) ?? null;
  const coming = listOf(who, { usual: o.usual, mine: !!o.mine, query: o.query ?? queryRelays, ...o.publish ? { publish: o.publish } : {}, now: o.now ?? (() => Date.now()) }).catch(() => null);
  const list = known ?? await coming;
  return readRelayList(list ? [list] : [], who)?.write ?? [];
}
async function askOwn(filter, who, o) {
  const query = o.query ?? queryRelays;
  const now = o.now ?? (() => Date.now());
  const mine = !!o.mine;
  const first = o.timeoutMs ?? 4e3;
  const asked = /* @__PURE__ */ new Map();
  const events = /* @__PURE__ */ new Map();
  const pending = [];
  let bitrelay = false;
  const ask = (urls, ms) => {
    const next = urls.filter((u) => !asked.has(u) && !(bitrelay && u === BITRELAY));
    bitrelay ||= next.includes(BITRELAY);
    return askFirst(next, filter, ms, RELAY_PICK.graceMs, query, now, asked, events, pending);
  };
  const spare = /* @__PURE__ */ new Set();
  const telling = () => [...asked.entries()].filter(([url]) => !spare.has(url) && (url !== BITRELAY || asked.size === 1)).map(([, a]) => a);
  const answered = () => telling().filter((a) => a.said === "eose").length;
  const counted = () => telling().filter((a) => !refusedReading(a.said)).length;
  const known = mine ? keptList(who) : lists.get(who) ?? null;
  const coming = listOf(who, { usual: o.usual, mine, query, ...o.publish ? { publish: o.publish } : {}, now });
  const ownOf = (list2) => readRelayList(list2 ? [list2] : [], who)?.write ?? [];
  const firstPick = relaysWell({ own: ownOf(known), usual: o.usual, for: "read", usualAtLeast: 1 }, now()).relays;
  const list = await Promise.all([ask(firstPick, first), coming]).then(([, l]) => l ?? known);
  const own2 = ownOf(list);
  await ask(relaysWell({ own: own2, usual: [], for: "read" }, now()).relays, first);
  if (mine && events.size === 0) {
    const rest = openOf(own2, "read", now()).filter((u) => !asked.has(u));
    const askedOfOwn = () => own2.filter((u) => asked.has(u)).length;
    for (let i = 0, wave = 1; i < rest.length && events.size === 0; i += RELAY_PICK.wave, wave++) {
      const batch = rest.slice(i, i + RELAY_PICK.wave);
      o.onWave?.(wave, askedOfOwn() + batch.length, own2.length);
      await ask(batch, RELAY_PICK.waveMs);
    }
    if (events.size === 0 && answered() < Math.max(RELAY_PICK.least, moreThanHalf(counted()))) {
      const wider = openOf(usualBeside(own2, o.usual), "read", now()).filter((u) => !asked.has(u)).slice(0, ASK_WIDER);
      if (wider.length) await ask(wider, RELAY_PICK.waveMs);
    }
    const late = [...asked.entries()].filter(([url, a]) => a.said === "timeout" && (url !== BITRELAY || asked.size === 1)).map(([url]) => url);
    for (let i = 0, wave = 1; i < late.length && events.size === 0; i += RELAY_PICK.wave, wave++) {
      o.onWave?.(wave, askedOfOwn(), own2.length);
      await askFirst(late.slice(i, i + RELAY_PICK.wave), filter, RELAY_PICK.lateMs, RELAY_PICK.graceMs, query, now, asked, events, pending);
    }
  }
  if (answered() === 0 && events.size === 0 && mayAskBackUp([...asked.keys()], o)) {
    const more = (await foundRelays({ not: [...asked.keys()], ...o.query ? { query: o.query } : {}, now })).open.slice(0, BACKUP_AT_ONCE);
    for (const url of more) spare.add(url);
    if (more.length) await ask(more, first);
  }
  const all = [...events.values()];
  const saidBy = () => Object.fromEntries([...asked.entries()].filter(([url, a]) => a.ids.size > 0 || !spare.has(url) && (url !== BITRELAY || asked.size === 1)).map(([url, a]) => [url, a.said]));
  const relays = saidBy();
  let state = "found";
  if (!all.length) {
    const n = counted();
    const everyOne = !mine || openOf(own2, "read", now()).every((u) => asked.has(u) || bitrelay && u === BITRELAY);
    const enough = mine ? surelyNone(relays, now()) : n > 0 && answered() >= Math.min(n, Math.max(3, Math.ceil(n / 2)));
    state = enough && everyOne ? "none" : "unreached";
  }
  const ownDevice = o.mine;
  const shown3 = newest(all);
  void Promise.all(pending).then(() => {
    const everything = [...events.values()];
    const latest = newest(everything);
    if (latest && shown3 && latest.id !== shown3.id && latest.created_at > shown3.created_at && o.onNewer)
      o.onNewer({ events: everything, state: "found", relays: saidBy(), own: own2 });
    if (ownDevice) {
      const note = newest([...everything, ...ownDevice.kept ? [ownDevice.kept] : []]);
      if (note && note.pubkey === who) putBack(note, asked, { ...o.publish ? { publish: o.publish } : {}, now, first: own2 });
    }
  });
  return { events: all, state, relays, own: own2 };
}
var FOUND_KEY = "nswp:relays:found";
var FOUND_FOR_MS = 24 * 3600 * 1e3;
var backup = true;
var found = null;
var finding = null;
var discoveryNow = () => Date.now();
var discoveryMiss = createNoAnswer(() => discoveryNow());
function relayBackup(on2) {
  if (on2 !== void 0) backup = on2;
  return backup;
}
function foundRelays(o = {}) {
  const now = o.now ?? (() => Date.now());
  const without = (all) => ({ open: all.open.filter((r) => !(o.not ?? []).includes(r)), closed: all.closed });
  if (!found) {
    try {
      const kept = JSON.parse(globalThis.localStorage?.getItem(FOUND_KEY) ?? "null");
      const list = (v) => Array.isArray(v) ? v.filter((r) => typeof r === "string" && /^wss:\/\//.test(r)).slice(0, 400) : [];
      if (kept && typeof kept.at === "number") found = { at: kept.at, open: list(kept.open), closed: list(kept.closed) };
    } catch {
    }
  }
  if (found && now() - found.at < FOUND_FOR_MS) return Promise.resolve(without(found));
  discoveryNow = now;
  if (!finding && discoveryMiss.held("discovery")) return Promise.resolve(without(found ?? { open: [], closed: [] }));
  finding ??= (async () => {
    discoveryMiss.ask("discovery");
    const since = Math.floor(now() / 1e3) - DISCOVERY.freshSec;
    const got = await (o.query ?? queryRelays)([...DISCOVERY_RELAYS], { kinds: [RELAY_DISCOVERY_KIND], since, limit: 500 }, 5e3).catch(() => null);
    const picked = pickDiscovered(got?.events ?? [], { now: Math.floor(now() / 1e3), most: 24 });
    if (!picked.open.length && !picked.closed.length) discoveryMiss.noAnswer("discovery");
    else {
      discoveryMiss.forget("discovery");
      found = { at: now(), ...picked };
      try {
        globalThis.localStorage?.setItem(FOUND_KEY, JSON.stringify(found));
      } catch {
      }
    }
    return picked;
  })().finally(() => {
    finding = null;
  });
  return finding.then(without);
}
var BACKUP_AT_ONCE = 4;
var BACKUP_ROUNDS = 3;
var mayAskBackUp = (relays, o) => backup && relays.length > 0 && (!!o.query || typeof document !== "undefined");
var maySendBackUp = (relays, o) => backup && relays.length > 0 && (o.publish ? !!o.query : !o.query && typeof document !== "undefined");
var answeredWell = (got) => {
  const all = Object.entries(got.relays);
  return all.some(([url, said]) => said === "eose" && (url !== BITRELAY || got.events.length > 0 || all.length === 1));
};
var withoutBareWord = (got) => answeredWell(got) || !(BITRELAY in got.relays) ? got : { ...got, relays: Object.fromEntries(Object.entries(got.relays).filter(([url]) => url !== BITRELAY)) };
async function queryBacked(relays, filter, timeoutMs = 4e3, o = {}) {
  const query = o.query ?? queryRelays;
  const now = o.now ?? (() => Date.now());
  const each = { ...o.onEvent ? { onEvent: o.onEvent } : {}, onLate: (late) => learnFrom(late, now()) };
  let known = {};
  const onRest = (whole) => {
    learnFrom(Object.fromEntries(Object.entries(whole.relays).filter(([url]) => known[url] === void 0)), now());
    o.onRest?.(withoutBareWord(whole));
  };
  const all = await query(relays, filter, timeoutMs, o.soonMs === void 0 ? each : { ...each, soonMs: o.soonMs, onRest });
  known = all.relays;
  learnFrom(all.relays, now());
  const got = withoutBareWord(all);
  if (!mayAskBackUp(relays, o) || answeredWell(got)) return got;
  const more = (await foundRelays({ not: relays, ...o })).open.slice(0, BACKUP_AT_ONCE);
  if (!more.length) return got;
  const again = await query(more, filter, timeoutMs, each).catch(() => null);
  if (!again) return got;
  learnFrom(again.relays, now());
  const byId = new Map([...got.events, ...again.events].map((e) => [e.id, e]));
  return { events: [...byId.values()], relays: { ...got.relays, ...again.relays } };
}
async function publishBacked(relays, event, o = {}) {
  const publish = o.publish ?? publishEvent;
  const now = o.now ?? (() => Date.now());
  const sent = await publish(relays, event, void 0, { onLate: (late) => learnFrom(late, now()) });
  learnFrom(sent.relays, now());
  if (!maySendBackUp(relays, o) || event.kind === WRAP_KIND || Object.values(sent.relays).some((said) => said === "ok")) return sent;
  const more = (await foundRelays({ not: relays, ...o.query ? { query: o.query } : {}, now })).open;
  const all = { ...sent.relays };
  for (let round = 0; round < BACKUP_ROUNDS; round++) {
    const batch = more.slice(round * BACKUP_AT_ONCE, (round + 1) * BACKUP_AT_ONCE);
    if (!batch.length) break;
    const again = await publish(batch, event).catch(() => null);
    if (!again) continue;
    learnFrom(again.relays, now());
    Object.assign(all, again.relays);
    if (Object.values(again.relays).some((said) => said === "ok")) break;
  }
  return { relays: all };
}
var SILENT_KEY = "nswp:relays:silent";
var SILENT_GONE = { times: 3, overMs: 24 * 3600 * 1e3, apartMs: 3600 * 1e3 };
var silentHere = {};
var silences = () => {
  let kept = null;
  try {
    kept = JSON.parse(globalThis.localStorage?.getItem(SILENT_KEY) ?? "null");
  } catch {
  }
  if (!kept || typeof kept !== "object" || Array.isArray(kept)) return { ...silentHere };
  const when = (n) => typeof n === "number" && Number.isFinite(n) && n > 0;
  const out = {};
  for (const [url, v] of Object.entries(kept)) {
    if (when(v)) out[url] = { since: v, last: v, times: 1 };
    else if (v && typeof v === "object") {
      const { since, last, times } = v;
      if (when(since) && when(last) && since <= last && Number.isInteger(times) && times > 0) out[url] = { since, last, times };
    }
  }
  return out;
};
var moreThanHalf = (n) => Math.floor(n / 2) + 1;
function surelyNone(relays, now, own2) {
  const said = new Map(Object.entries(relays).map(([url, word]) => [cleanRelayUrl(url) || url, word]));
  const all = own2 ? [...new Set(own2.map((url) => cleanRelayUrl(url) || url))] : [...said.keys()];
  const counting = all.length > 1 ? all.filter((url) => url !== BITRELAY) : all;
  if (counting.some((url) => !said.has(url))) return false;
  const asked = counting.map((url) => [url, said.get(url)]).filter(([, word]) => !refusedReading(word));
  const answered = asked.filter(([, said2]) => said2 === "eose").length;
  if (!answered) return false;
  const silent = silences();
  for (const [url, said2] of asked) {
    const had = silent[url];
    if (said2 === "eose") delete silent[url];
    else if (!had || had.last > now) silent[url] = { since: now, last: now, times: 1 };
    else if (now - had.last >= SILENT_GONE.apartMs) silent[url] = { since: had.since, last: now, times: had.times + 1 };
  }
  silentHere = Object.fromEntries(Object.entries(silent).sort((a, b) => b[1].last - a[1].last).slice(0, RELAY_PICK.kept));
  try {
    globalThis.localStorage?.setItem(SILENT_KEY, JSON.stringify(silentHere));
  } catch {
  }
  const gone = (s) => !!s && s.times >= SILENT_GONE.times && now - s.since >= SILENT_GONE.overMs;
  const n = asked.filter(([url, said2]) => said2 === "eose" || !gone(silent[url])).length;
  return answered >= (own2 ? n : Math.min(n, Math.max(3, moreThanHalf(n))));
}

// packages/sdk/src/noted.ts
var noteTaker = null;
function takeNotes(taker) {
  noteTaker = taker;
}
var noteWorld = (event, values) => {
  try {
    noteTaker?.(event, values);
  } catch {
  }
};

// packages/sdk/src/unasked.ts
import { isTryingHost, publicAddressProblem } from "@nswp/core";
var pageHost = () => {
  try {
    return globalThis.location?.hostname ?? "";
  } catch {
    return "";
  }
};
var pageHref = () => {
  try {
    return globalThis.location?.href ?? "";
  } catch {
    return "";
  }
};
var pageBase = () => {
  try {
    return globalThis.document?.baseURI || pageHref();
  } catch {
    return pageHref();
  }
};
function mayFetchUnasked(url, host = pageHost(), page = pageHref(), base = page ? pageBase() || page : "") {
  if (typeof url !== "string" || !url) return false;
  let resolved;
  try {
    resolved = base ? new URL(url, base) : new URL(url);
  } catch {
    return false;
  }
  try {
    if (page && resolved.origin !== "null" && resolved.origin === new URL(page).origin) return !resolved.username && !resolved.password;
  } catch {
  }
  const problem = publicAddressProblem(resolved.href);
  if (!problem) return true;
  return problem !== "address" && !!host && isTryingHost(host);
}

// packages/sdk/src/lead-hand.ts
var LEAD_HAND = { degrees: 10, metres: 0.08, withinS: 0.5, restS: 1 };
var angleBetween = (a, b) => {
  const la = Math.hypot(a[0], a[1], a[2]);
  const lb = Math.hypot(b[0], b[1], b[2]);
  if (la === 0 || lb === 0) return 0;
  const cos = (a[0] * b[0] + a[1] * b[1] + a[2] * b[2]) / (la * lb);
  return Math.acos(Math.min(1, Math.max(-1, cos))) * 180 / Math.PI;
};
function createLeadHand(o = {}) {
  const degrees = o.degrees ?? LEAD_HAND.degrees;
  const metres = o.metres ?? LEAD_HAND.metres;
  const withinS = o.withinS ?? LEAD_HAND.withinS;
  const restS = o.restS ?? LEAD_HAND.restS;
  let lead = null;
  const since = /* @__PURE__ */ new Map();
  const before = /* @__PURE__ */ new Map();
  let tookAt = -Infinity;
  let pressedNow = false;
  let next = null;
  const apart = (a, b) => Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1], a.at[2] - b.at[2]);
  const take = (hand, now) => {
    [lead, tookAt, next] = [hand, now, null];
    since.clear();
    before.clear();
  };
  return {
    pressed(hand) {
      take(hand, tookAt);
      pressedNow = true;
    },
    given(hand) {
      if (hand !== lead) take(hand, tookAt);
    },
    order(hands, now) {
      const shown3 = hands.flatMap((p, i) => p ? [i] : []);
      for (const i of [...since.keys()]) if (!hands[i]) since.delete(i), before.delete(i);
      if (pressedNow) [tookAt, pressedNow] = [now, false];
      if (lead !== null && !hands[lead]) lead = next = null;
      if (next !== null && !hands[next]) next = null;
      if (lead === null && shown3.length > 0) lead = shown3[shown3.length - 1];
      const its = lead === null ? null : hands[lead];
      for (const i of shown3) {
        if (i === lead) continue;
        const pose = hands[i];
        let was = since.get(i);
        if (was && now - was.t > withinS) was = before.get(i);
        if (!was || now - was.t > withinS) was = { pose, of: its, t: now };
        since.set(i, was);
        before.set(i, { pose, of: its, t: now });
        if (apart(pose, was.pose) <= metres && angleBetween(pose.toward, was.pose.toward) <= degrees) continue;
        const carried2 = its && was.of && (apart(its, was.of) > metres / 2 || angleBetween(its.toward, was.of.toward) > degrees / 2) && Math.abs(apart(pose, its) - apart(was.pose, was.of)) < metres && Math.abs(pose.at[1] - its.at[1] - was.pose.at[1] + was.of.at[1]) < metres && Math.abs(angleBetween(pose.toward, its.toward) - angleBetween(was.pose.toward, was.of.toward)) < degrees;
        if (!carried2) next = i;
      }
      if (next !== null && now - tookAt >= restS) take(next, now);
      return lead === null ? shown3 : [lead, ...shown3.filter((i) => i !== lead)];
    },
    get lead() {
      return lead;
    }
  };
}

// packages/sdk/src/index.ts
import {
  arrivalParam,
  buildAirlockUrl,
  buildArrivalUrl,
  buildWayUrl,
  checkDestination as checkDestination2,
  signerAt,
  readMainPlace,
  decodeArrival,
  doorFor,
  fromLocal,
  KIT_VERSION,
  localMap,
  parseManifest,
  stripArrivalParam,
  toLocal,
  verifyRoomPass as verifyRoomPass2,
  WELL_KNOWN_PATH
} from "@nswp/core";

// packages/sdk/src/devices-out.ts
import { DEFAULT_RELAYS, DEVICES_OUT_D, DEVICES_OUT_KIND, isHex64, parseDevicesOut } from "@nswp/core";
var DEVICES_OUT_EVERY_MS = 24 * 3600 * 1e3;
var DEVICES_OUT_RETRY_MS = 3600 * 1e3;
var DEVICES_OUT_KEPT = 200;
var KEY4 = "nswp:devices-out";
function createDevicesOut(opts = {}) {
  const now = opts.now ?? (() => Date.now());
  const store = () => {
    if (opts.storage !== void 0) return opts.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  };
  let kept = null;
  const read3 = () => {
    if (kept) return kept;
    try {
      const got = JSON.parse(store()?.getItem(KEY4) ?? "{}");
      kept = got && typeof got === "object" && !Array.isArray(got) ? got : {};
    } catch {
      kept = {};
    }
    return kept;
  };
  const write = () => {
    const all = read3();
    const names = Object.keys(all);
    if (names.length > DEVICES_OUT_KEPT) {
      for (const name of names.sort((a, b) => all[a].at - all[b].at).slice(0, names.length - DEVICES_OUT_KEPT)) delete all[name];
    }
    try {
      store()?.setItem(KEY4, JSON.stringify(all));
    } catch {
    }
  };
  const tried = /* @__PURE__ */ new Map();
  const asking = /* @__PURE__ */ new Map();
  const known = (identity) => {
    const entry = read3()[identity];
    if (!entry || !Array.isArray(entry.out)) return void 0;
    return new Map(entry.out.filter((e) => Array.isArray(e) && isHex64(e[0]) && Number.isSafeInteger(e[1])));
  };
  return {
    known,
    ask(identity) {
      if (!isHex64(identity)) return Promise.resolve(void 0);
      const at = now();
      if (at - (read3()[identity]?.at ?? 0) < DEVICES_OUT_EVERY_MS || at - (tried.get(identity) ?? -Infinity) < DEVICES_OUT_RETRY_MS) return Promise.resolve(known(identity));
      const already = asking.get(identity);
      if (already) return already;
      const going = askOwn({ kinds: [DEVICES_OUT_KIND], authors: [identity], "#d": [DEVICES_OUT_D] }, identity, { usual: opts.relays ?? DEFAULT_RELAYS, ...opts.query ? { query: opts.query } : {}, now }).then((got) => {
        if (got.state === "unreached") {
          tried.set(identity, at);
          return known(identity);
        }
        const newest2 = got.events.filter((e) => e.pubkey === identity).sort((a, b) => b.created_at - a.created_at);
        let out = /* @__PURE__ */ new Map();
        for (const e of newest2) {
          const parsed = parseDevicesOut(e, identity);
          if (parsed.ok) {
            out = parsed.value;
            break;
          }
        }
        read3()[identity] = { at, out: [...out] };
        write();
        return out;
      }).catch(() => {
        tried.set(identity, at);
        return known(identity);
      }).finally(() => asking.delete(identity));
      asking.set(identity, going);
      return going;
    }
  };
}
var shared = null;
function devicesOut() {
  return shared ??= createDevicesOut();
}

// packages/sdk/src/why-stayed.ts
function whyStayed(error) {
  try {
    return error?.name === "NetworkError" ? "unreachable" : "failed";
  } catch {
    return "failed";
  }
}
function stayedLine(why, what = "door") {
  if (why === "dealt") return null;
  if (why === "unreachable") return "That world couldn't be reached. Try again in a moment.";
  if (what === "link") return "That link didn't open. Press it again to try.";
  return what === "row" ? "That didn't open. Press it again to try." : "That door didn't open. Walk in or press it to try again.";
}

// packages/sdk/src/file-hosts.ts
import { DEFAULT_RELAYS as DEFAULT_RELAYS2, FILE_HOST_LIST_KIND, FILE_HOSTS, fileAt, onceEachHost, hintProblem, isTryingHost as isTryingHost2, onFileHost, parseFileHostList } from "@nswp/core";

// node_modules/@noble/hashes/_u64.js
var fromNumH = (n) => n / 2 ** 32 | 0;
var fromNumL = (n) => n >>> 0;
function setU64FromNum(view, byteOffset, n, isLE) {
  const h = fromNumH(n);
  const l = fromNumL(n);
  view.setUint32(byteOffset, isLE ? l : h, isLE);
  view.setUint32(byteOffset + 4, isLE ? h : l, isLE);
}

// node_modules/@noble/hashes/utils.js
function isBytes(a) {
  return a instanceof Uint8Array || ArrayBuffer.isView(a) && a.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a && a.BYTES_PER_ELEMENT === 1;
}
var atitle = (title) => title ? `"${title}" ` : "";
function anumber(n, title = "") {
  if (typeof n !== "number")
    throw new TypeError(atitle(title) + "expected number, got " + typeof n);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new RangeError(atitle(title) + "expected integer >= 0, got " + n);
  return n;
}
function abytes(value, length, title = "") {
  if (isBytes(value) && (length === void 0 || value.length === length))
    return value;
  if (length !== void 0)
    anumber(length, "length");
  const bytes = isBytes(value);
  const ofLen = length !== void 0 ? ` of length ${length}` : "";
  const got = bytes ? `length=${value.length}` : `type=${typeof value}`;
  const message = atitle(title) + "expected Uint8Array" + ofLen + ", got " + got;
  if (!bytes)
    throw new TypeError(message);
  throw new RangeError(message);
}
var aobject = (value, label) => {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new TypeError((label === "object" ? "" : `"${label}" `) + "expected object, got type=" + typeof value);
};
var aopts = (value, label) => {
  aobject(value, label);
  const proto = Object.getPrototypeOf(value);
  if (proto !== Object.prototype && proto !== null)
    throw new TypeError(`"${label}" expected plain object`);
  if (Object.hasOwn(value, "__proto__"))
    throw new TypeError(`"${label}.__proto__" is not allowed`);
};
function aexists(instance, checkFinished = true) {
  if (instance.destroyed)
    throw new Error("hash was destroyed");
  if (checkFinished && instance.finished)
    throw new Error("digest() was already called");
}
function aoutput(out, instance) {
  abytes(out, void 0, "output");
  const min = instance.outputLen;
  if (!(out.length >= min)) {
    throw new RangeError('"output" expected length >= ' + min);
  }
}
function clean(...arrays) {
  for (let i = 0; i < arrays.length; i++) {
    arrays[i].fill(0);
  }
}
function createView(arr) {
  return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
}
function rotr(word, shift) {
  return word << 32 - shift | word >>> shift;
}
var hasHexBuiltin = /* @__PURE__ */ (() => (
  // @ts-ignore
  typeof Uint8Array.from([]).toHex === "function" && typeof Uint8Array.fromHex === "function"
))();
var hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_, i) => i.toString(16).padStart(2, "0"));
function bytesToHex(bytes) {
  abytes(bytes);
  if (hasHexBuiltin)
    return bytes.toHex();
  let hex = "";
  for (let i = 0; i < bytes.length; i++) {
    hex += hexes[bytes[i]];
  }
  return hex;
}
function asciiToBase16(ch) {
  return ch >= 48 && ch <= 57 ? ch - 48 : ch >= 65 && ch <= 70 ? ch - (65 - 10) : ch >= 97 && ch <= 102 ? ch - (97 - 10) : void 0;
}
function hexToBytes(hex) {
  if (typeof hex !== "string")
    throw new TypeError("hex string expected, got " + typeof hex);
  if (hasHexBuiltin) {
    try {
      return Uint8Array.fromHex(hex);
    } catch (error) {
      if (error instanceof SyntaxError)
        throw new RangeError(error.message);
      throw error;
    }
  }
  const hl = hex.length;
  const al = hl / 2;
  if (hl % 2)
    throw new RangeError("hex string expected, got unpadded hex of length " + hl);
  const array = new Uint8Array(al);
  for (let ai = 0, hi = 0; ai < al; ai++, hi += 2) {
    const n1 = asciiToBase16(hex.charCodeAt(hi));
    const n2 = asciiToBase16(hex.charCodeAt(hi + 1));
    if (n1 === void 0 || n2 === void 0) {
      const char = hex[hi] + hex[hi + 1];
      throw new RangeError('hex string expected, got non-hex character "' + char + '" at index ' + hi);
    }
    array[ai] = n1 * 16 + n2;
  }
  return array;
}
function concatBytes(...arrays) {
  let sum = 0;
  for (let i = 0; i < arrays.length; i++) {
    const a = arrays[i];
    abytes(a);
    sum += a.length;
  }
  const res = new Uint8Array(sum);
  for (let i = 0, pad = 0; i < arrays.length; i++) {
    const a = arrays[i];
    res.set(a, pad);
    pad += a.length;
  }
  return res;
}
function checkOpts(defaults, opts, title = "opts") {
  aopts(defaults, "defaults");
  if (opts !== void 0)
    aopts(opts, title);
  const merged = Object.assign(/* @__PURE__ */ Object.create(null), defaults, opts);
  return merged;
}
function createHasher(hashCons, info = {}) {
  if (typeof hashCons !== "function")
    throw new TypeError('"hashCons" expected function, got type=' + typeof hashCons);
  info = checkOpts({}, info, "info");
  const hashC = (msg, opts) => hashCons(opts).update(msg).digest();
  const tmp = hashCons(void 0);
  hashC.outputLen = tmp.outputLen;
  hashC.blockLen = tmp.blockLen;
  hashC.canXOF = tmp.canXOF;
  hashC.create = (opts) => hashCons(opts);
  Object.assign(hashC, info);
  return Object.freeze(hashC);
}
function randomBytes(bytesLength = 32) {
  anumber(bytesLength, "bytesLength");
  const cr = typeof globalThis === "object" ? globalThis.crypto : null;
  if (typeof cr?.getRandomValues !== "function")
    throw new Error("crypto.getRandomValues must be defined");
  if (bytesLength > 65536)
    throw new RangeError(`"bytesLength" expected <= 65536, got ${bytesLength}`);
  return cr.getRandomValues(new Uint8Array(bytesLength));
}
var oidNist = (suffix) => ({
  // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
  // Larger suffix values would need base-128 OID encoding and a different length byte.
  oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, suffix])
});

// node_modules/@noble/hashes/_md.js
function Chi(a, b, c) {
  return a & b ^ ~a & c;
}
function Maj(a, b, c) {
  return a & b ^ a & c ^ b & c;
}
var HashMD = class {
  blockLen;
  outputLen;
  canXOF = false;
  padOffset;
  isLE;
  // For partial updates less than block size
  buffer;
  view;
  finished = false;
  length = 0;
  pos = 0;
  destroyed = false;
  constructor(blockLen, outputLen, padOffset, isLE) {
    this.blockLen = blockLen;
    this.outputLen = outputLen;
    this.padOffset = padOffset;
    this.isLE = isLE;
    this.buffer = new Uint8Array(blockLen);
    this.view = createView(this.buffer);
  }
  update(data) {
    aexists(this);
    abytes(data);
    const { view, buffer, blockLen } = this;
    const len = data.length;
    let processed = false;
    for (let pos = 0; pos < len; ) {
      const take = Math.min(blockLen - this.pos, len - pos);
      if (take === blockLen) {
        const dataView = createView(data);
        for (; blockLen <= len - pos; pos += blockLen)
          this.process(dataView, pos);
        processed = true;
        continue;
      }
      buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos);
      this.pos += take;
      pos += take;
      if (this.pos === blockLen) {
        this.process(view, 0);
        this.pos = 0;
        processed = true;
      }
    }
    this.length += data.length;
    if (processed)
      this.roundClean();
    return this;
  }
  digestInto(out) {
    aexists(this);
    aoutput(out, this);
    this.finished = true;
    const { buffer, view, blockLen, isLE } = this;
    let { pos } = this;
    buffer[pos++] = 128;
    buffer.fill(0, pos);
    if (this.padOffset > blockLen - pos) {
      this.process(view, 0);
      buffer.fill(0);
    }
    setU64FromNum(view, blockLen - 8, this.length * 8, isLE);
    this.process(view, 0);
    this.roundClean();
    const oview = out === buffer ? view : createView(out);
    const len = this.outputLen;
    const outLen = len / 4;
    const state = this.get();
    if (len % 4 || outLen > state.length)
      throw new Error("invalid outputLen");
    for (let i = 0; i < outLen; i++)
      oview.setUint32(4 * i, state[i], isLE);
  }
  digest() {
    const { buffer, outputLen } = this;
    this.digestInto(buffer);
    const res = buffer.slice(0, outputLen);
    this.destroy();
    return res;
  }
  _cloneIntoMeta(to) {
    const { buffer, length, finished, destroyed, pos } = this;
    to.destroyed = destroyed;
    to.finished = finished;
    to.length = length;
    to.pos = pos;
    if (pos)
      to.buffer.set(buffer);
    return to;
  }
  clone() {
    return this._cloneInto();
  }
};
var SHA256_IV = /* @__PURE__ */ Uint32Array.from([
  1779033703,
  3144134277,
  1013904242,
  2773480762,
  1359893119,
  2600822924,
  528734635,
  1541459225
]);

// node_modules/@noble/hashes/sha2.js
var SHA256_K = /* @__PURE__ */ Uint32Array.from([
  1116352408,
  1899447441,
  3049323471,
  3921009573,
  961987163,
  1508970993,
  2453635748,
  2870763221,
  3624381080,
  310598401,
  607225278,
  1426881987,
  1925078388,
  2162078206,
  2614888103,
  3248222580,
  3835390401,
  4022224774,
  264347078,
  604807628,
  770255983,
  1249150122,
  1555081692,
  1996064986,
  2554220882,
  2821834349,
  2952996808,
  3210313671,
  3336571891,
  3584528711,
  113926993,
  338241895,
  666307205,
  773529912,
  1294757372,
  1396182291,
  1695183700,
  1986661051,
  2177026350,
  2456956037,
  2730485921,
  2820302411,
  3259730800,
  3345764771,
  3516065817,
  3600352804,
  4094571909,
  275423344,
  430227734,
  506948616,
  659060556,
  883997877,
  958139571,
  1322822218,
  1537002063,
  1747873779,
  1955562222,
  2024104815,
  2227730452,
  2361852424,
  2428436474,
  2756734187,
  3204031479,
  3329325298
]);
var SHA256_W = /* @__PURE__ */ new Uint32Array(64);
var SHA2_32B = class extends HashMD {
  // We cannot use array here since array allows indexing by variable
  // which means optimizer/compiler cannot use registers.
  // Numeric initializers matter: starting the fields as `undefined` changes
  // V8's field representation and makes sha256 3x slower (measured).
  A = 0;
  B = 0;
  C = 0;
  D = 0;
  E = 0;
  F = 0;
  G = 0;
  H = 0;
  constructor(outputLen, IV) {
    super(64, outputLen, 8, false);
    this.A = IV[0] | 0;
    this.B = IV[1] | 0;
    this.C = IV[2] | 0;
    this.D = IV[3] | 0;
    this.E = IV[4] | 0;
    this.F = IV[5] | 0;
    this.G = IV[6] | 0;
    this.H = IV[7] | 0;
  }
  get() {
    const { A, B, C, D, E, F, G, H } = this;
    return [A, B, C, D, E, F, G, H];
  }
  // prettier-ignore
  set(A, B, C, D, E, F, G, H) {
    this.A = A | 0;
    this.B = B | 0;
    this.C = C | 0;
    this.D = D | 0;
    this.E = E | 0;
    this.F = F | 0;
    this.G = G | 0;
    this.H = H | 0;
  }
  _cloneInto(to) {
    (to ||= new this.constructor()).set(...this.get());
    return this._cloneIntoMeta(to);
  }
  process(view, offset) {
    for (let i = 0; i < 16; i++, offset += 4)
      SHA256_W[i] = view.getUint32(offset, false);
    for (let i = 16; i < 64; i++) {
      const W15 = SHA256_W[i - 15];
      const W2 = SHA256_W[i - 2];
      const s0 = rotr(W15, 7) ^ rotr(W15, 18) ^ W15 >>> 3;
      const s1 = rotr(W2, 17) ^ rotr(W2, 19) ^ W2 >>> 10;
      SHA256_W[i] = s1 + SHA256_W[i - 7] + s0 + SHA256_W[i - 16] | 0;
    }
    let { A, B, C, D, E, F, G, H } = this;
    for (let i = 0; i < 64; i++) {
      const sigma1 = rotr(E, 6) ^ rotr(E, 11) ^ rotr(E, 25);
      const T1 = H + sigma1 + Chi(E, F, G) + SHA256_K[i] + SHA256_W[i] | 0;
      const sigma0 = rotr(A, 2) ^ rotr(A, 13) ^ rotr(A, 22);
      const T2 = sigma0 + Maj(A, B, C) | 0;
      H = G;
      G = F;
      F = E;
      E = D + T1 | 0;
      D = C;
      C = B;
      B = A;
      A = T1 + T2 | 0;
    }
    A = A + this.A | 0;
    B = B + this.B | 0;
    C = C + this.C | 0;
    D = D + this.D | 0;
    E = E + this.E | 0;
    F = F + this.F | 0;
    G = G + this.G | 0;
    H = H + this.H | 0;
    this.set(A, B, C, D, E, F, G, H);
  }
  roundClean() {
    clean(SHA256_W);
  }
  destroy() {
    this.destroyed = true;
    this.set(0, 0, 0, 0, 0, 0, 0, 0);
    clean(this.buffer);
  }
};
var _SHA256 = class extends SHA2_32B {
  constructor() {
    super(32, SHA256_IV);
  }
};
var sha256 = /* @__PURE__ */ createHasher(
  () => new _SHA256(),
  /* @__PURE__ */ oidNist(1)
);

// packages/sdk/src/file-hosts.ts
var OWN_HOSTS_KEY = "nswp:files-own-hosts";
var watchers3 = /* @__PURE__ */ new Set();
var ownOnly = null;
var keep3 = (on2) => {
  try {
    if (on2) globalThis.localStorage?.setItem(OWN_HOSTS_KEY, "on");
    else globalThis.localStorage?.removeItem(OWN_HOSTS_KEY);
  } catch {
  }
};
function ownHostsOnly() {
  if (ownOnly !== null) return ownOnly;
  const came = arrivedSettings().filesOwnHosts;
  let kept = null;
  try {
    kept = globalThis.localStorage?.getItem(OWN_HOSTS_KEY) ?? null;
  } catch {
  }
  ownOnly = came === true || kept === "on";
  if (came === true) keep3(true);
  reportSettings(
    "files-own-hosts",
    () => ownHostsOnly() ? { filesOwnHosts: true } : {},
    (now) => void (now.filesOwnHosts === true && ownOnly !== true && setOwnHostsOnly(true))
  );
  return ownOnly;
}
function setOwnHostsOnly(on2) {
  const was = ownHostsOnly();
  ownOnly = on2;
  keep3(on2);
  if (was !== on2) for (const fn of watchers3) fn();
}
function onFileHostsChange(fn) {
  watchers3.add(fn);
  return () => void watchers3.delete(fn);
}
var own = null;
function learnFileHosts(pubkey, opts = {}) {
  if (!pubkey || !/^[0-9a-f]{64}$/.test(pubkey)) {
    own = null;
    return Promise.resolve([]);
  }
  if (own?.pubkey === pubkey) return own.asked;
  let heard = false;
  const mine = {
    pubkey,
    hosts: [],
    // Used as soon as a relay has given it; a newer one from a slower relay takes its place.
    asked: askSoon({ kinds: [FILE_HOST_LIST_KIND], authors: [pubkey], limit: 4 }, { own: [], usual: opts.relays ?? DEFAULT_RELAYS2, ...opts.query ? { query: opts.query } : {}, timeoutMs: 4e3, ...opts.now ? { now: opts.now } : {} }, (got) => {
      const hosts = parseFileHostList(got?.events ?? [], pubkey);
      const same = heard && hosts.join() === mine.hosts.join();
      heard = true;
      mine.hosts = hosts;
      if (own === mine && !same) for (const fn of watchers3) fn();
    }).then(() => mine.hosts)
  };
  own = mine;
  return mine.asked;
}
function fileHosts() {
  return [.../* @__PURE__ */ new Set([...own?.hosts ?? [], ...FILE_HOSTS])];
}
var pageHostName = () => {
  try {
    return globalThis.location?.hostname ?? "";
  } catch {
    return "";
  }
};
var pageOrigin = () => {
  try {
    const at = globalThis.location?.origin;
    return at && at !== "null" ? at : "";
  } catch {
    return "";
  }
};
function hintAsked(hint, sha2562, origin = pageOrigin()) {
  const problem = hintProblem(hint, sha2562);
  if (!problem) return true;
  if (problem !== "name" && problem !== "port") return false;
  try {
    const u = new URL(hint);
    return !!origin && u.origin === origin && isTryingHost2(u.hostname);
  } catch {
    return false;
  }
}
function keptElsewhere(hint) {
  return ownHostsOnly() && !onFileHost(hint, fileHosts());
}
var FETCH_MS = 3e4;
async function fetchWithin(url, most) {
  try {
    const res = await fetch(url, { credentials: "omit", referrerPolicy: "no-referrer", redirect: "error", signal: AbortSignal.timeout(FETCH_MS) });
    if (!res.ok) return null;
    const stated = Number(res.headers.get("content-length") ?? 0);
    if (stated > most) return null;
    const bytes = new Uint8Array(await res.arrayBuffer());
    return bytes.length <= most ? bytes : null;
  } catch {
    return null;
  }
}
function addressesFor(sha2562, hint, hosts = fileHosts(), own2 = ownHostsOnly(), origin = pageOrigin()) {
  const at = hosts.map((host) => fileAt(host, sha2562, hint));
  const useHint = !!hint && hintAsked(hint, sha2562, origin) && (!own2 || onFileHost(hint, hosts));
  return onceEachHost(useHint ? [hint, ...at] : at);
}
var hostOf = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
};
function fileFaultLine(fault) {
  const at = fault.host || "where its maker keeps it";
  switch (fault.cause) {
    case "elsewhere":
      return `Kept at ${at}, and you load files only from hosts you use. "Only load files from hosts I use", under People, turned off would fetch it.`;
    case "not-own":
      return "Its maker named its file at an address that isn't the file's own, so it isn't fetched from there.";
    case "missing":
      return `Its file didn't come from ${at} just now. Its site may be down, or may not let other worlds read it.`;
    case "wrong":
      return `The file at ${at} isn't the one its maker signed.`;
  }
}
function faultOf(sha2562, hint, origin) {
  const host = hostOf(hint);
  if (hint && !hintAsked(hint, sha2562, origin)) return { cause: "not-own", host };
  if (keptElsewhere(hint)) return { cause: "elsewhere", host };
  return { cause: "missing", host };
}
async function fetchByHashSaying(sha2562, hint, opts = {}) {
  if (!/^[0-9a-f]{64}$/.test(sha2562)) return { bytes: null, wrong: false, fault: { cause: "not-own", host: hostOf(hint) } };
  const most = opts.most ?? Infinity;
  if (opts.viewer !== void 0) await learnFileHosts(opts.viewer, opts.hosts);
  const get = opts.fetchBytes ?? ((url) => fetchWithin(url, most));
  let wrongAt = "";
  for (const url of addressesFor(sha2562, hint)) {
    const bytes = await get(url).catch(() => null);
    if (bytes && bytes.length <= most && bytesToHex(sha256(bytes)) === sha2562) return { bytes, wrong: false, fault: null };
    if (bytes && !wrongAt) wrongAt = url;
  }
  if (wrongAt) return { bytes: null, wrong: true, fault: { cause: "wrong", host: hostOf(wrongAt) } };
  return { bytes: null, wrong: false, fault: faultOf(sha2562, hint, pageOrigin()) };
}
async function fetchAtByHash(sha2562, url, opts = {}) {
  if (!/^[0-9a-f]{64}$/.test(sha2562)) return { bytes: null, wrong: false, fault: { cause: "not-own", host: "" } };
  const most = opts.most ?? Infinity;
  const bytes = await (opts.fetchBytes ?? ((u) => fetchWithin(u, most)))(url).catch(() => null);
  if (bytes && bytes.length <= most && bytesToHex(sha256(bytes)) === sha2562) return { bytes, wrong: false, fault: null };
  const host = hostOf(url) || pageHostName();
  return { bytes: null, wrong: !!bytes, fault: { cause: bytes ? "wrong" : "missing", host } };
}

// node_modules/@noble/curves/utils.js
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
function aarray(item, title, inner = () => {
}) {
  if (!Array.isArray(item))
    throw new TypeError(`"${title}" expected array, got type=${typeof item}`);
  for (let i = 0; i < item.length; i++)
    inner(item[i], `${title}[${i}]`);
  return item;
}
var abytes2 = (value, length, title) => abytes(value, length, title);
var anumber2 = anumber;
function aobject2(value, title = "object") {
  if (value === null || typeof value !== "object" || Array.isArray(value))
    throw new TypeError(title === "object" ? "expected valid options object" : `"${title}" expected object, got type=${typeof value}`);
  return value;
}
function afunction(value, title) {
  if (typeof value !== "function")
    throw new TypeError(`"${title}" is invalid: expected function, got ${typeof value}`);
  return value;
}
var bytesToHex2 = bytesToHex;
var concatBytes2 = (...arrays) => concatBytes(...arrays);
var hexToBytes2 = (hex) => hexToBytes(hex);
var isBytes2 = isBytes;
var randomBytes2 = (bytesLength) => randomBytes(bytesLength);
var _0n = /* @__PURE__ */ BigInt(0);
var _1n = /* @__PURE__ */ BigInt(1);
var atitle2 = (title) => title ? `"${title}" ` : "";
function abool(value, title = "") {
  if (typeof value !== "boolean")
    throw new TypeError(atitle2(title) + "expected boolean, got type=" + typeof value);
  return value;
}
function abignumber(n) {
  if (typeof n === "bigint") {
    if (!isPosBig(n))
      throw new RangeError("positive bigint expected, got " + n);
  } else
    anumber2(n);
  return n;
}
function asafenumber(value, title = "") {
  if (typeof value !== "number") {
    const prefix = title && `"${title}" `;
    throw new TypeError(prefix + "expected number, got type=" + typeof value);
  }
  if (!Number.isSafeInteger(value)) {
    const prefix = title && `"${title}" `;
    throw new RangeError(prefix + "expected safe integer, got " + value);
  }
}
function hexToNumber(hex) {
  if (typeof hex !== "string")
    throw new TypeError("hex string expected, got " + typeof hex);
  return hex === "" ? _0n : BigInt("0x" + hex);
}
function bytesToNumberBE(bytes) {
  return hexToNumber(bytesToHex(bytes));
}
function bytesToNumberLE(bytes) {
  return hexToNumber(bytesToHex(copyBytes(abytes(bytes)).reverse()));
}
function numberToBytesBE(n, len) {
  anumber(len);
  if (len === 0)
    throw new Error("zero output length is invalid");
  n = abignumber(n);
  const expectedLen = len * 2;
  const hex = n.toString(16);
  if (hex.length > expectedLen)
    throw new RangeError("number is too large");
  return hexToBytes(hex.padStart(expectedLen, "0"));
}
function numberToBytesLE(n, len) {
  return numberToBytesBE(n, len).reverse();
}
function copyBytes(bytes) {
  return Uint8Array.from(abytes2(bytes));
}
function asciiToBytes(ascii) {
  if (typeof ascii !== "string")
    throw new TypeError("ascii string expected, got " + typeof ascii);
  return Uint8Array.from(ascii, (c, i) => {
    const charCode = c.charCodeAt(0);
    if (c.length !== 1 || charCode > 127) {
      throw new RangeError(`string contains non-ASCII character "${ascii[i]}" with code ${charCode} at position ${i}`);
    }
    return charCode;
  });
}
function isPosBig(n) {
  return typeof n === "bigint" && _0n <= n;
}
function inRange(n, min, max) {
  return isPosBig(n) && isPosBig(min) && isPosBig(max) && min <= n && n < max;
}
function aInRange(title, n, min, max) {
  if (!inRange(n, min, max))
    throw new RangeError("expected valid " + title + ": " + min + " <= n < " + max + ", got " + n);
}
function bitLen(n) {
  if (n < _0n)
    throw new Error("expected non-negative bigint, got " + n);
  return n === _0n ? 0 : n.toString(2).length;
}
var bitMask = (n) => {
  asafenumber(n, "n");
  return (_1n << BigInt(n)) - _1n;
};
function validateObject(object, fields = {}, optFields = {}, title = "object") {
  aobject2(object, title);
  aobject2(fields, "fields");
  aobject2(optFields, "optFields");
  function checkField(fieldName, expectedType, isOpt) {
    const label = title === "object" ? `param "${String(fieldName)}"` : `"${title}.${String(fieldName)}"`;
    const val = object[fieldName];
    if (!Object.hasOwn(object, fieldName) && (isOpt ? val !== void 0 : expectedType !== "function")) {
      throw new TypeError(`${label} is invalid: expected own property`);
    }
    if (isOpt && val === void 0)
      return;
    const current = typeof val;
    if (current !== expectedType || val === null)
      throw new TypeError(`${label} is invalid: expected ${expectedType}, got ${current}`);
  }
  const iter = (f, isOpt) => Object.entries(f).forEach(([k, v]) => checkField(k, v, isOpt));
  iter(fields, false);
  iter(optFields, true);
}

// node_modules/@noble/curves/abstract/modular.js
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var _0n2 = /* @__PURE__ */ BigInt(0);
var _1n2 = /* @__PURE__ */ BigInt(1);
var _2n = /* @__PURE__ */ BigInt(2);
var _3n = /* @__PURE__ */ BigInt(3);
var _4n = /* @__PURE__ */ BigInt(4);
var _5n = /* @__PURE__ */ BigInt(5);
var _7n = /* @__PURE__ */ BigInt(7);
var _8n = /* @__PURE__ */ BigInt(8);
var _9n = /* @__PURE__ */ BigInt(9);
var _15n = /* @__PURE__ */ BigInt(15);
var _16n = /* @__PURE__ */ BigInt(16);
var POW_WINDOWED_MIN = /* @__PURE__ */ BigInt("0x10000000000000000");
function mod(a, b) {
  if (b <= _0n2)
    throw new Error("mod: expected positive modulus, got " + b);
  const result = a % b;
  return result >= _0n2 ? result : b + result;
}
function pow(num2, power, modulo) {
  if (modulo <= _1n2)
    throw new Error("pow: expected modulus > 1, got " + modulo);
  if (typeof power !== "bigint")
    throw new TypeError("invalid exponent: expected bigint, got " + typeof power);
  if (power < _0n2)
    throw new Error("invalid exponent, negatives unsupported");
  if (power === _0n2)
    return _1n2;
  if (power === _1n2)
    return num2;
  let d = num2 % modulo;
  if (d < _0n2)
    d += modulo;
  if (power < POW_WINDOWED_MIN) {
    let p2 = _1n2;
    while (power > _0n2) {
      if (power & _1n2)
        p2 = p2 * d % modulo;
      d = d * d % modulo;
      power >>= _1n2;
    }
    return p2;
  }
  const digits = [];
  while (power > _0n2) {
    digits.push(Number(power & _15n));
    power >>= _4n;
  }
  const table = new Array(16);
  table[0] = _1n2;
  table[1] = d;
  for (let i = 2; i < 16; i++)
    table[i] = table[i - 1] * d % modulo;
  let p = table[digits[digits.length - 1]];
  for (let w = digits.length - 2; w >= 0; w--) {
    p = p * p % modulo;
    p = p * p % modulo;
    p = p * p % modulo;
    p = p * p % modulo;
    const digit = digits[w];
    if (digit !== 0)
      p = p * table[digit] % modulo;
  }
  return p;
}
function pow2(x, power, modulo) {
  if (modulo <= _1n2)
    throw new Error("pow2: expected modulus > 1, got " + modulo);
  if (power < _0n2)
    throw new Error("pow2: expected non-negative exponent, got " + power);
  let res = x;
  while (power-- > _0n2) {
    res *= res;
    res %= modulo;
  }
  return res;
}
function invert(number, modulo) {
  if (number === _0n2)
    throw new Error("invert: expected non-zero number");
  if (modulo <= _1n2)
    throw new Error("invert: expected modulus > 1, got " + modulo);
  let a = mod(number, modulo);
  let b = modulo;
  let x = _0n2, u = _1n2;
  while (a !== _0n2) {
    const q = b / a;
    const r = b - a * q;
    const m = x - u * q;
    b = a, a = r, x = u, u = m;
  }
  const gcd = b;
  if (gcd !== _1n2)
    throw new Error("invert: does not exist");
  return mod(x, modulo);
}
function assertIsSquare(Fp, root, n) {
  const F = Fp;
  if (!F.eql(F.sqr(root), n))
    throw new Error("Cannot find square root");
}
function aoddModulus(order, fnName) {
  if ((order & _1n2) === _0n2)
    throw new Error(fnName + ": expected odd modulus, got " + order);
}
function sqrt3mod4(Fp, n) {
  const F = Fp;
  const p1div4 = (F.ORDER + _1n2) / _4n;
  const root = F.pow(n, p1div4);
  assertIsSquare(F, root, n);
  return root;
}
function sqrt5mod8(Fp, n) {
  const F = Fp;
  const p5div8 = (F.ORDER - _5n) / _8n;
  const n2 = F.mul(n, _2n);
  const v = F.pow(n2, p5div8);
  const nv = F.mul(n, v);
  const i = F.mul(F.mul(nv, _2n), v);
  const root = F.mul(nv, F.sub(i, F.ONE));
  assertIsSquare(F, root, n);
  return root;
}
function sqrt9mod16(P) {
  const Fp_ = Field(P);
  const tn = tonelliShanks(P);
  const c1 = tn(Fp_, Fp_.neg(Fp_.ONE));
  const c2 = tn(Fp_, c1);
  const c3 = tn(Fp_, Fp_.neg(c1));
  const c4 = (P + _7n) / _16n;
  return ((Fp, n) => {
    const F = Fp;
    let tv1 = F.pow(n, c4);
    let tv2 = F.mul(tv1, c1);
    const tv3 = F.mul(tv1, c2);
    const tv4 = F.mul(tv1, c3);
    const e1 = F.eql(F.sqr(tv2), n);
    const e2 = F.eql(F.sqr(tv3), n);
    tv1 = F.cmov(tv1, tv2, e1);
    tv2 = F.cmov(tv4, tv3, e2);
    const e3 = F.eql(F.sqr(tv2), n);
    const root = F.cmov(tv1, tv2, e3);
    assertIsSquare(F, root, n);
    return root;
  });
}
function tonelliShanks(P) {
  if (P < _3n)
    throw new Error("sqrt is not defined for small field");
  aoddModulus(P, "tonelliShanks");
  let Q = P - _1n2;
  let S = 0;
  while (Q % _2n === _0n2) {
    Q /= _2n;
    S++;
  }
  let Z = _2n;
  const _Fp = Field(P);
  while (FpLegendre(_Fp, Z) === 1) {
    if (Z++ > 1e3)
      throw new Error("Cannot find square root: probably non-prime P");
  }
  if (S === 1)
    return sqrt3mod4;
  let cc = _Fp.pow(Z, Q);
  const Q1div2 = (Q + _1n2) / _2n;
  return function tonelliSlow(Fp, n) {
    const F = Fp;
    if (F.is0(n))
      return n;
    if (FpLegendre(F, n) !== 1)
      throw new Error("Cannot find square root");
    let M = S;
    let c = F.mul(F.ONE, cc);
    let t = F.pow(n, Q);
    let R = F.pow(n, Q1div2);
    while (!F.eql(t, F.ONE)) {
      if (F.is0(t))
        throw new Error("Cannot find square root: probably non-prime P");
      let i = 1;
      let t_tmp = F.sqr(t);
      while (!F.eql(t_tmp, F.ONE)) {
        i++;
        t_tmp = F.sqr(t_tmp);
        if (i === M)
          throw new Error("Cannot find square root");
      }
      const exponent = _1n2 << BigInt(M - i - 1);
      const b = F.pow(c, exponent);
      M = i;
      c = F.sqr(b);
      t = F.mul(t, c);
      R = F.mul(R, b);
    }
    return R;
  };
}
function FpSqrt(P) {
  aoddModulus(P, "Fp.sqrt");
  if (P % _4n === _3n)
    return sqrt3mod4;
  if (P % _8n === _5n)
    return sqrt5mod8;
  if (P % _16n === _9n)
    return sqrt9mod16(P);
  return tonelliShanks(P);
}
var FIELD_FIELDS = [
  "create",
  "isValid",
  "is0",
  "neg",
  "inv",
  "sqrt",
  "sqr",
  "eql",
  "add",
  "sub",
  "mul",
  "pow",
  "div",
  "addN",
  "subN",
  "mulN",
  "sqrN"
];
function validateField(field) {
  aobject2(field, "field");
  if (typeof field.ORDER !== "bigint")
    throw new TypeError('param "ORDER" is invalid: expected bigint, got ' + typeof field.ORDER);
  asafenumber(field.BYTES, "BYTES");
  asafenumber(field.BITS, "BITS");
  for (const name of FIELD_FIELDS)
    afunction(field[name], "field." + name);
  if (field.BYTES < 1 || field.BITS < 1)
    throw new Error("invalid field: expected BYTES/BITS > 0");
  if (field.ORDER <= _1n2)
    throw new Error("invalid field: expected ORDER > 1, got " + field.ORDER);
  return field;
}
function FpInvertBatch(Fp, nums, passZero = false) {
  validateField(Fp);
  aarray(nums, "nums");
  abool(passZero, "passZero");
  const F = Fp;
  const inverted = new Array(nums.length).fill(passZero ? F.ZERO : void 0);
  const multipliedAcc = nums.reduce((acc, num2, i) => {
    if (F.is0(num2))
      return acc;
    inverted[i] = acc;
    return F.mul(acc, num2);
  }, F.ONE);
  const invertedAcc = F.inv(multipliedAcc);
  nums.reduceRight((acc, num2, i) => {
    if (F.is0(num2))
      return acc;
    inverted[i] = F.mul(acc, inverted[i]);
    return F.mul(acc, num2);
  }, invertedAcc);
  return inverted;
}
function FpLegendre(Fp, n) {
  validateField(Fp);
  const F = Fp;
  aoddModulus(F.ORDER, "FpLegendre");
  const p1mod2 = (F.ORDER - _1n2) / _2n;
  const powered = F.pow(n, p1mod2);
  const yes = F.eql(powered, F.ONE);
  const zero = F.eql(powered, F.ZERO);
  const no = F.eql(powered, F.neg(F.ONE));
  if (!yes && !zero && !no)
    throw new Error("invalid Legendre symbol result");
  return yes ? 1 : zero ? 0 : -1;
}
function nLength(n, nBitLength) {
  if (nBitLength !== void 0)
    anumber2(nBitLength);
  if (n <= _0n2)
    throw new Error("invalid n length: expected positive n, got " + n);
  if (nBitLength !== void 0 && nBitLength < 1)
    throw new Error("invalid n length: expected positive bit length, got " + nBitLength);
  const bits = bitLen(n);
  if (nBitLength !== void 0 && nBitLength < bits)
    throw new Error(`invalid n length: expected nBitLength (${nBitLength}) >= bitLen(n) (${bits})`);
  const _nBitLength = nBitLength !== void 0 ? nBitLength : bits;
  const nByteLength = Math.ceil(_nBitLength / 8);
  return { nBitLength: _nBitLength, nByteLength };
}
var FIELD_SQRT = /* @__PURE__ */ new WeakMap();
var _Field = class {
  ORDER;
  BITS;
  BYTES;
  isLE;
  ZERO = _0n2;
  ONE = _1n2;
  _lengths;
  _mod;
  constructor(ORDER, opts = {}) {
    if (ORDER <= _1n2)
      throw new Error("invalid field: expected ORDER > 1, got " + ORDER);
    let _nbitLength = void 0;
    this.isLE = false;
    if (opts != null && typeof opts === "object") {
      if (typeof opts.BITS === "number")
        _nbitLength = opts.BITS;
      if (typeof opts.sqrt === "function")
        Object.defineProperty(this, "sqrt", { value: opts.sqrt, enumerable: true });
      if (typeof opts.isLE === "boolean")
        this.isLE = opts.isLE;
      if (opts.allowedLengths)
        this._lengths = Object.freeze(opts.allowedLengths.slice());
      if (typeof opts.modFromBytes === "boolean")
        this._mod = opts.modFromBytes;
    }
    const { nBitLength, nByteLength } = nLength(ORDER, _nbitLength);
    if (nByteLength > 2048)
      throw new Error("invalid field: expected ORDER of <= 2048 bytes");
    this.ORDER = ORDER;
    this.BITS = nBitLength;
    this.BYTES = nByteLength;
    Object.freeze(this);
  }
  create(num2) {
    return mod(num2, this.ORDER);
  }
  isValid(num2) {
    if (typeof num2 !== "bigint")
      throw new TypeError("invalid field element: expected bigint, got " + typeof num2);
    return _0n2 <= num2 && num2 < this.ORDER;
  }
  is0(num2) {
    return num2 === _0n2;
  }
  // is valid and invertible
  isValidNot0(num2) {
    return !this.is0(num2) && this.isValid(num2);
  }
  isOdd(num2) {
    return (num2 & _1n2) === _1n2;
  }
  neg(num2) {
    return mod(-num2, this.ORDER);
  }
  eql(lhs, rhs) {
    return lhs === rhs;
  }
  sqr(num2) {
    return mod(num2 * num2, this.ORDER);
  }
  add(lhs, rhs) {
    return mod(lhs + rhs, this.ORDER);
  }
  sub(lhs, rhs) {
    return mod(lhs - rhs, this.ORDER);
  }
  mul(lhs, rhs) {
    return mod(lhs * rhs, this.ORDER);
  }
  pow(num2, power) {
    return pow(num2, power, this.ORDER);
  }
  div(lhs, rhs) {
    return mod(lhs * invert(rhs, this.ORDER), this.ORDER);
  }
  // Same as above, but doesn't normalize
  sqrN(num2) {
    return num2 * num2;
  }
  addN(lhs, rhs) {
    return lhs + rhs;
  }
  subN(lhs, rhs) {
    return lhs - rhs;
  }
  mulN(lhs, rhs) {
    return lhs * rhs;
  }
  inv(num2) {
    return invert(num2, this.ORDER);
  }
  sqrt(num2) {
    let sqrt = FIELD_SQRT.get(this);
    if (!sqrt)
      FIELD_SQRT.set(this, sqrt = FpSqrt(this.ORDER));
    return sqrt(this, num2);
  }
  toBytes(num2) {
    return this.isLE ? numberToBytesLE(num2, this.BYTES) : numberToBytesBE(num2, this.BYTES);
  }
  fromBytes(bytes, skipValidation = false) {
    abytes2(bytes);
    const { _lengths: allowedLengths, BYTES, isLE, ORDER, _mod: modFromBytes } = this;
    if (allowedLengths) {
      if (bytes.length < 1 || !allowedLengths.includes(bytes.length) || bytes.length > BYTES) {
        throw new Error("Field.fromBytes: expected " + allowedLengths + " bytes, got " + bytes.length);
      }
      const padded = new Uint8Array(BYTES);
      padded.set(bytes, isLE ? 0 : padded.length - bytes.length);
      bytes = padded;
    }
    if (bytes.length !== BYTES)
      throw new Error("Field.fromBytes: expected " + BYTES + " bytes, got " + bytes.length);
    let scalar = isLE ? bytesToNumberLE(bytes) : bytesToNumberBE(bytes);
    if (modFromBytes)
      scalar = mod(scalar, ORDER);
    if (!skipValidation) {
      if (!this.isValid(scalar))
        throw new Error("invalid field element: outside of range 0..ORDER");
    }
    return scalar;
  }
  // TODO: we don't need it here, move out to separate fn
  invertBatch(lst) {
    return FpInvertBatch(this, lst, true);
  }
  // We can't move this out because Fp6, Fp12 implement it
  // and it's unclear what to return in there.
  cmov(a, b, condition) {
    abool(condition, "condition");
    return condition ? b : a;
  }
};
function Field(ORDER, opts = {}) {
  Object.freeze(_Field.prototype);
  return new _Field(ORDER, opts);
}
function getFieldBytesLength(fieldOrder) {
  if (typeof fieldOrder !== "bigint")
    throw new Error("field order must be bigint");
  if (fieldOrder <= _1n2)
    throw new Error("field order must be greater than 1");
  const bitLength = bitLen(fieldOrder - _1n2);
  return Math.ceil(bitLength / 8);
}
function getMinHashLength(fieldOrder) {
  const length = getFieldBytesLength(fieldOrder);
  return length + Math.ceil(length / 2);
}
function mapHashToField(key, fieldOrder, isLE = false) {
  abytes2(key);
  const len = key.length;
  const fieldLen = getFieldBytesLength(fieldOrder);
  const minLen = Math.max(getMinHashLength(fieldOrder), 16);
  if (len < minLen || len > 1024)
    throw new Error("expected " + minLen + "-1024 bytes of input, got " + len);
  const num2 = isLE ? bytesToNumberLE(key) : bytesToNumberBE(key);
  const reduced = mod(num2, fieldOrder - _1n2) + _1n2;
  return isLE ? numberToBytesLE(reduced, fieldLen) : numberToBytesBE(reduced, fieldLen);
}

// node_modules/@noble/curves/abstract/curve.js
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var _0n3 = /* @__PURE__ */ BigInt(0);
var _1n3 = /* @__PURE__ */ BigInt(1);
var _4n2 = /* @__PURE__ */ BigInt(4);
var BLIND_BYTES = 16;
var BLIND_BITS = 128;
var FW_WINDOW = 5;
var TABLE_BYTES_MAX = /* @__PURE__ */ (() => 2 ** 31)();
function validatePointCons(Point) {
  const pc = Point;
  if (typeof pc !== "function")
    throw new TypeError('"Point" expected constructor, got type=' + typeof Point);
  afunction(pc.fromAffine, "Point.fromAffine");
  afunction(pc.fromBytes, "Point.fromBytes");
  afunction(pc.fromHex, "Point.fromHex");
  aobject2(pc.BASE, "Point.BASE");
  aobject2(pc.ZERO, "Point.ZERO");
  validateField(pc.Fp);
  validateField(pc.Fn);
}
function normalizeZ(c, points) {
  validatePointCons(c);
  validateMSMPoints(points, c);
  const invertedZs = FpInvertBatch(c.Fp, points.map((p) => p.Z));
  return points.map((p, i) => c.fromAffine(p.toAffine(invertedZs[i])));
}
function validateW(W, bits, min = 1) {
  if (!Number.isSafeInteger(W) || W < min || W > bits)
    throw new Error("invalid window size, expected [" + min + ".." + bits + "], got W=" + W);
}
function validateTableBytes(numPoints, fpBytes) {
  const bytes = numPoints * (4 * fpBytes + 128);
  if (bytes > TABLE_BYTES_MAX)
    throw new Error("invalid window size: table would need ~" + Math.ceil(bytes / 2 ** 20) + " MiB, max " + TABLE_BYTES_MAX / 2 ** 20 + " MiB");
}
function probeRandomBytes(randomBytes3, length) {
  if (randomBytes3 === void 0)
    return void 0;
  afunction(randomBytes3, "randomBytes");
  try {
    const probe = randomBytes3(length);
    if (!isBytes2(probe) || probe.length !== length)
      return void 0;
  } catch {
    return void 0;
  }
  return randomBytes3;
}
function validateMSMPoints(points, c) {
  aarray(points, "points");
  points.forEach((p, i) => {
    if (!(p instanceof c))
      throw new Error("invalid point at index " + i);
  });
}
function validateMSMScalars(scalars, field, maxScalar) {
  if (!Array.isArray(scalars))
    throw new Error("array of scalars expected");
  scalars.forEach((s, i) => {
    const ok = maxScalar === void 0 ? field.isValid(s) : isPosBig(s) && s < maxScalar;
    if (!ok)
      throw new Error("invalid scalar at index " + i);
  });
}
var pointWindowSizes = /* @__PURE__ */ new WeakMap();
function getWindowSize(P) {
  return pointWindowSizes.get(P) || 1;
}
function oddMultiples(p, size) {
  const dbl = p.double();
  const t = [p];
  for (let j = 1; j < size; j++)
    t.push(t[j - 1].add(dbl));
  return t;
}
function wnafDigits(n, W) {
  const size = 2 ** W;
  const half = size / 2;
  const mask = BigInt(size - 1);
  const d = [];
  while (n > _0n3) {
    let w = 0;
    if (n & _1n3) {
      w = Number(n & mask);
      if (w >= half)
        w -= size;
      n -= BigInt(w);
    }
    d.push(w);
    n >>= _1n3;
  }
  return d;
}
function signedWindowDigits(n, W, windows) {
  const size = 2 ** W;
  const half = size / 2;
  const mask = BigInt(size - 1);
  const shiftBy = BigInt(W);
  const d = [];
  for (let w = 0; w < windows; w++) {
    let v = Number(n & mask);
    n >>= shiftBy;
    if (v > half) {
      v -= size;
      n += _1n3;
    }
    d.push(v);
  }
  if (n !== _0n3)
    throw new Error("invalid wnaf");
  return d;
}
function wnafWalk(zero, tables, digits) {
  let max = 0;
  for (const d of digits)
    max = Math.max(max, d.length);
  let acc = zero;
  for (let bit = max - 1; bit >= 0; bit--) {
    if (bit !== max - 1)
      acc = acc.double();
    for (let i = 0; i < digits.length; i++) {
      const w = digits[i][bit];
      if (w) {
        const item = tables[i][Math.abs(w) - 1 >> 1];
        acc = acc.add(w < 0 ? item.negate() : item);
      }
    }
  }
  return acc;
}
var ScalarMultiplier = class {
  Point;
  BASE;
  ZERO;
  randomBytes;
  wnafPrecomputes = /* @__PURE__ */ new WeakMap();
  baseCanBeBlinded;
  bits;
  // Parametrized with a given Point class (not individual point)
  constructor(Point, randomBytes3) {
    validatePointCons(Point);
    this.randomBytes = probeRandomBytes(randomBytes3, BLIND_BYTES);
    this.Point = Point;
    this.BASE = Point.BASE;
    this.ZERO = Point.ZERO;
    this.bits = Point.Fn.BITS;
  }
  /**
   * Creates a signed fixed-window wNAF precomputation table: for every window w, the
   * multiples `[1..2^(W−1)]⋅2^(w⋅W)⋅P`, flattened. All doublings are baked into the table,
   * so cached multiplication is additions-only. `windows = ceil(bits/W) + 1`: the extra
   * window absorbs the final carry of signed-digit recoding.
   * For a 256-bit curve and W=6, the table is 44⋅32 = 1408 points.
   * @param point - Point instance
   * @param W - window size
   * @param bits - scalar bitlength the table must cover
   */
  buildWnafTable(point, W, bits) {
    const windows = Math.ceil(bits / W) + 1;
    const half = 2 ** (W - 1);
    const comp = [];
    let base = point;
    for (let w = 0; w < windows; w++) {
      let acc = base;
      for (let i = 0; i < half; i++) {
        comp.push(acc);
        acc = acc.add(base);
      }
      base = comp[comp.length - 1].double();
    }
    return { W, bits, windows, comp };
  }
  /**
   * Implements ec multiplication using precomputed signed fixed-window wNAF tables.
   * Constant-time: fixed window count with one table addition per window — zero digits feed
   * the fake accumulator — and no doublings; the lookup scans the whole window slice.
   * Scalar bounds are validated by the public entry points ({@link ScalarMultiplier.mulCT},
   * {@link ScalarMultiplier.mulCTBlinded}, {@link ScalarMultiplier.mulUnsafe});
   * signedWindowDigits throws if `n` exceeds the table.
   * @returns real and fake (for const-time) points
   */
  wnafCachedCT(precomputes, n) {
    const { W, windows, comp } = precomputes;
    const half = 2 ** (W - 1);
    const digits = signedWindowDigits(n, W, windows);
    let p = this.ZERO;
    let f = this.BASE;
    for (let w = 0; w < windows; w++) {
      const digit = digits[w];
      const start = w * half;
      const idx = Math.abs(digit) - 1;
      let sel = comp[start];
      for (let i = 1; i < half; i++)
        sel = i === idx ? comp[start + i] : sel;
      const neg = sel.negate();
      if (digit === 0)
        f = f.add(comp[start]);
      else
        p = p.add(digit < 0 ? neg : sel);
    }
    return { p, f };
  }
  // Cache key is point identity plus (W, bits); at most two entries exist per point (public-width
  // `Fn.BITS` and blinded `Fn.BITS + BLIND_BITS`). Callers must not reuse the same point with
  // incompatible `transform(...)` layouts and expect a separate cache entry.
  getWnafPrecomputes(W, point, bits, transform) {
    let entries = this.wnafPrecomputes.get(point);
    let comp = entries?.find((entry) => entry.W === W && entry.bits === bits);
    if (!comp) {
      comp = this.buildWnafTable(point, W, bits);
      if (typeof transform === "function")
        comp = { ...comp, comp: transform(comp.comp) };
      if (!entries) {
        entries = [];
        this.wnafPrecomputes.set(point, entries);
      }
      entries.push(comp);
    }
    return comp;
  }
  assertPoint(point) {
    if (!(point instanceof this.Point))
      throw new TypeError('"point" expected Point instance, got type=' + typeof point);
  }
  // Shared prologue of the constant-time entry points. Rejects scalar 0: in key/signature-style
  // callers a zero scalar means broken upstream plumbing, and concrete Points already reject it.
  // Uses inRange instead of Fn.isValidNot0: validateField() only certifies the arithmetic subset.
  validateMulInput(point, scalar) {
    this.assertPoint(point);
    if (!inRange(scalar, _1n3, this.Point.Fn.ORDER))
      throw new Error("invalid scalar");
  }
  // Constant-time dispatch shared by mulCT / mulCTBlinded. Un-precomputed points (W===1, e.g.
  // ECDH peer keys) skip building a throwaway cached table in favor of a small fixed-window
  // multiply. `n` must be < 2^bits.
  runCT(point, n, bits, transform) {
    const W = getWindowSize(point);
    if (W === 1)
      return this.fixedWindowCT(point, n, bits);
    return this.wnafCachedCT(this.getWnafPrecomputes(W, point, bits, transform), n);
  }
  mulCT(point, scalar, transform) {
    this.validateMulInput(point, scalar);
    return this.runCT(point, scalar, this.bits, transform);
  }
  mulCTBlinded(point, scalar, transform) {
    this.validateMulInput(point, scalar);
    if (this.randomBytes === void 0)
      throw new Error("randomBytes is required for scalar blinding");
    const bits = this.Point.Fn.BITS + BLIND_BITS;
    const blind = this.randomBytes(BLIND_BYTES);
    if (!isBytes2(blind) || blind.length !== BLIND_BYTES)
      throw new Error("randomBytes returned invalid byte array");
    blind[0] = blind[0] & 63 | 128;
    const n = scalar + bytesToNumberBE(blind) * this.Point.Fn.ORDER;
    return this.runCT(point, n, bits, transform);
  }
  /**
   * Constant-time multiplication `n*point` for an un-precomputed point, via a small fixed window.
   * A cached wNAF table only pays off when reused; a flat 2^FW_WINDOW table (`size-1` adds) is
   * far cheaper to build for a single use. The point-operation sequence is independent of `n`:
   * build the table, then per window exactly FW_WINDOW doublings, a data-oblivious scan over
   * every table entry, and one addition (adds the identity when the window digit is 0 — never
   * skipped).
   *
   * `n` must be `< 2^bits`. Assumes complete addition (adding the identity costs the same as any
   * add), which holds for the Weierstrass/Edwards point types used here. The table is left in
   * projective form (no normalizeZ): normalizing this small a table costs more than the
   * mixed-add savings it would buy for a single multiply.
   * @returns real point `p`; `f` duplicates it only to match {@link wnafCachedCT}'s return shape
   * (this path needs no fake accumulator — its op-count is already scalar-independent).
   */
  fixedWindowCT(point, n, bits) {
    const W = FW_WINDOW;
    const size = 1 << W;
    const mask = bitMask(W);
    const table = new Array(size);
    table[0] = this.ZERO;
    for (let i = 1; i < size; i++)
      table[i] = table[i - 1].add(point);
    const windows = Math.ceil(bits / W);
    let acc = this.ZERO;
    for (let window2 = windows - 1; window2 >= 0; window2--) {
      if (window2 !== windows - 1)
        for (let d = 0; d < W; d++)
          acc = acc.double();
      const digit = Number(n >> BigInt(window2 * W) & mask);
      let sel = table[0];
      for (let i = 1; i < size; i++)
        sel = i === digit ? table[i] : sel;
      acc = acc.add(sel);
    }
    return { p: acc, f: acc };
  }
  shouldBlind(point, cofactor) {
    if (this.randomBytes === void 0)
      return false;
    if (cofactor === _1n3)
      return true;
    if (point !== this.BASE)
      return false;
    if (this.baseCanBeBlinded === void 0)
      this.baseCanBeBlinded = this.mulUnsafe(this.BASE, this.Point.Fn.ORDER).is0();
    return this.baseCanBeBlinded;
  }
  mulSecret(point, scalar, cofactor, transform) {
    return this.shouldBlind(point, cofactor) ? this.mulCTBlinded(point, scalar, transform) : this.mulCT(point, scalar, transform);
  }
  mulUnsafe(point, scalar, transform) {
    this.assertPoint(point);
    if (!isPosBig(scalar))
      throw new Error("invalid scalar");
    const W = getWindowSize(point);
    if (W === 1 || scalar >= this.Point.Fn.ORDER)
      return mulAddUnsafe(this.Point, [point], [scalar], true);
    const precomputes = this.getWnafPrecomputes(W, point, this.bits, transform);
    return this.wnafCachedCT(precomputes, scalar).p;
  }
  // Remembers the window size used for precomputed wNAF multiplication of the given point
  // and drops any previously built tables. Usually only the base point is precomputed.
  // W=1 resets the point to the un-precomputed (table-less) paths.
  // W is additionally capped so tables stay under ~2 GiB ({@link TABLE_BYTES_MAX}).
  setWindowSize(point, W) {
    this.assertPoint(point);
    validateW(W, this.bits);
    const windows = Math.ceil((this.bits + BLIND_BITS) / W) + 1;
    validateTableBytes(windows * 2 ** (W - 1), this.Point.Fp.BYTES);
    pointWindowSizes.set(point, W);
    this.wnafPrecomputes.delete(point);
  }
  // True when a window size is set: tables themselves are built lazily on first multiply.
  hasWindowSize(point) {
    return getWindowSize(point) !== 1;
  }
};
function mulAddUnsafe(c, points, scalars, allowOversized = false) {
  validatePointCons(c);
  validateMSMPoints(points, c);
  abool(allowOversized, "allowOversized");
  validateMSMScalars(scalars, c.Fn, allowOversized ? c.Fn.ORDER ** _4n2 : void 0);
  if (points.length !== scalars.length)
    throw new Error("arrays of points and scalars must have equal length");
  const tables = points.map((p) => oddMultiples(p, 4));
  const digits = scalars.map((n) => wnafDigits(n, 4));
  return wnafWalk(c.ZERO, tables, digits);
}
function createField(order, field, isLE) {
  if (field) {
    if (field.ORDER !== order)
      throw new Error("Field.ORDER must match order: Fp == p, Fn == n");
    validateField(field);
    return field;
  } else {
    return Field(order, { isLE });
  }
}
function createCurveFields(type, CURVE, curveOpts = {}, FpFnLE) {
  if (type !== "weierstrass" && type !== "edwards")
    throw new Error('expected curve type "weierstrass" or "edwards"');
  if (FpFnLE === void 0)
    FpFnLE = type === "edwards";
  if (!CURVE || typeof CURVE !== "object")
    throw new Error(`expected valid ${type} CURVE object`);
  validateObject(curveOpts);
  for (const p of ["p", "n", "h"]) {
    const val = CURVE[p];
    if (!(isPosBig(val) && val !== _0n3))
      throw new Error(`CURVE.${p} must be positive bigint`);
  }
  const Fp = createField(CURVE.p, curveOpts.Fp, FpFnLE);
  const Fn = createField(CURVE.n, curveOpts.Fn, FpFnLE);
  const _b = type === "weierstrass" ? "b" : "d";
  const params = ["Gx", "Gy", "a", _b];
  for (const p of params) {
    if (!Fp.isValid(CURVE[p]))
      throw new Error(`CURVE.${p} must be valid field element of CURVE.Fp`);
  }
  CURVE = Object.freeze(Object.assign({}, CURVE));
  return { CURVE, Fp, Fn };
}
function createKeygen(randomSecretKey, getPublicKey2) {
  return function keygen(seed) {
    const secretKey = randomSecretKey(seed);
    return { secretKey, publicKey: getPublicKey2(secretKey) };
  };
}

// node_modules/@noble/curves/abstract/weierstrass.js
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var divNearest = (num2, den) => (num2 + (num2 >= 0 ? den : -den) / _2n2) / den;
function _splitEndoScalar(k, basis, n) {
  aInRange("scalar", k, _0n4, n);
  const [[a1, b1], [a2, b2]] = basis;
  const c1 = divNearest(b2 * k, n);
  const c2 = divNearest(-b1 * k, n);
  let k1 = k - c1 * a1 - c2 * a2;
  let k2 = -c1 * b1 - c2 * b2;
  const k1neg = k1 < _0n4;
  const k2neg = k2 < _0n4;
  if (k1neg)
    k1 = -k1;
  if (k2neg)
    k2 = -k2;
  const MAX_NUM = bitMask(Math.ceil(bitLen(n) / 2)) + _1n4;
  if (k1 < _0n4 || k1 >= MAX_NUM || k2 < _0n4 || k2 >= MAX_NUM) {
    throw new Error("splitScalar (endomorphism): failed for k");
  }
  return { k1neg, k1, k2neg, k2 };
}
var _0n4 = /* @__PURE__ */ BigInt(0);
var _1n4 = /* @__PURE__ */ BigInt(1);
var _2n2 = /* @__PURE__ */ BigInt(2);
var _3n2 = /* @__PURE__ */ BigInt(3);
var _4n3 = /* @__PURE__ */ BigInt(4);
function weierstrass(params, extraOpts = {}) {
  const validated = createCurveFields("weierstrass", params, extraOpts);
  const Fp = validated.Fp;
  const Fn = validated.Fn;
  let CURVE = validated.CURVE;
  const { h: cofactor, n: CURVE_ORDER } = CURVE;
  validateObject(extraOpts, {}, {
    allowInfinityPoint: "boolean",
    clearCofactor: "function",
    isTorsionFree: "function",
    fromBytes: "function",
    toBytes: "function",
    endo: "object",
    randomBytes: "function"
  });
  const { endo: endoOpts, allowInfinityPoint, clearCofactor, isTorsionFree, fromBytes, toBytes } = extraOpts;
  const randomBytes3 = extraOpts.randomBytes === void 0 ? randomBytes2 : extraOpts.randomBytes;
  if (endoOpts) {
    if (!Fp.is0(CURVE.a) || typeof endoOpts.beta !== "bigint" || !Array.isArray(endoOpts.basises)) {
      throw new Error('invalid endo: expected "beta": bigint and "basises": array');
    }
  }
  const endo = endoOpts ? {
    beta: endoOpts.beta,
    basises: endoOpts.basises.map((basis) => [...basis])
  } : void 0;
  const lengths2 = getWLengths(Fp, Fn);
  function assertCompressionIsSupported() {
    if (!Fp.isOdd)
      throw new Error("compression is not supported: Field does not have .isOdd()");
  }
  function pointToBytes2(_c, point, isCompressed) {
    if (point.is0()) {
      if (!allowInfinityPoint)
        throw new Error("bad point: ZERO");
      return Uint8Array.of(0);
    }
    const { x, y } = point.toAffine();
    const bx = Fp.toBytes(x);
    abool(isCompressed, "isCompressed");
    if (isCompressed) {
      assertCompressionIsSupported();
      const hasEvenY = !Fp.isOdd(y);
      return concatBytes2(pprefix(hasEvenY), bx);
    } else {
      return concatBytes2(Uint8Array.of(4), bx, Fp.toBytes(y));
    }
  }
  function pointFromBytes(bytes) {
    abytes2(bytes, void 0, "Point");
    const { publicKey: comp, publicKeyUncompressed: uncomp } = lengths2;
    const length = bytes.length;
    const head = bytes[0];
    const tail = bytes.subarray(1);
    if (allowInfinityPoint && length === 1 && head === 0)
      return { x: Fp.ZERO, y: Fp.ZERO };
    if (length === comp && (head === 2 || head === 3)) {
      const x = Fp.fromBytes(tail);
      if (!Fp.isValid(x))
        throw new Error("bad point: is not on curve, wrong x");
      const y2 = weierstrassEquation(x);
      let y;
      try {
        y = Fp.sqrt(y2);
      } catch (sqrtError) {
        const err = sqrtError instanceof Error ? ": " + sqrtError.message : "";
        throw new Error("bad point: is not on curve, sqrt error" + err);
      }
      assertCompressionIsSupported();
      const evenY = Fp.isOdd(y);
      const evenH = (head & 1) === 1;
      if (evenH !== evenY)
        y = Fp.neg(y);
      return { x, y };
    } else if (length === uncomp && head === 4) {
      const L = Fp.BYTES;
      const x = Fp.fromBytes(tail.subarray(0, L));
      const y = Fp.fromBytes(tail.subarray(L, L * 2));
      if (!isValidXY(x, y))
        throw new Error("bad point: is not on curve");
      return { x, y };
    } else {
      throw new Error(`bad point: got length ${length}, expected compressed=${comp} or uncompressed=${uncomp}`);
    }
  }
  const encodePoint = toBytes === void 0 ? pointToBytes2 : toBytes;
  const decodePoint = fromBytes === void 0 ? pointFromBytes : fromBytes;
  const b3 = Fp.mul(CURVE.b, _3n2);
  const mulA = Fp.is0(CURVE.a) ? (_) => Fp.ZERO : (x) => Fp.mul(CURVE.a, x);
  function weierstrassEquation(x) {
    const x2 = Fp.sqr(x);
    const x3 = Fp.mul(x2, x);
    return Fp.add(Fp.add(x3, Fp.mul(x, CURVE.a)), CURVE.b);
  }
  function isValidXY(x, y) {
    const left = Fp.sqr(y);
    const right = weierstrassEquation(x);
    return Fp.eql(left, right);
  }
  if (!isValidXY(CURVE.Gx, CURVE.Gy))
    throw new Error("bad curve params: generator point");
  const _4a3 = Fp.mul(Fp.pow(CURVE.a, _3n2), _4n3);
  const _27b2 = Fp.mul(Fp.sqr(CURVE.b), BigInt(27));
  if (Fp.is0(Fp.add(_4a3, _27b2)))
    throw new Error("bad curve params: a or b");
  function acoord(title, n, banZero = false) {
    if (!Fp.isValid(n) || banZero && Fp.is0(n))
      throw new Error(`bad point coordinate ${title}`);
    return typeof n === "object" && n !== null ? Fp.create(n) : n;
  }
  function aprjpoint(other) {
    if (!(other instanceof Point))
      throw new Error("Weierstrass Point expected");
  }
  function splitEndoScalarN(k) {
    if (!endo || !endo.basises)
      throw new Error("no endo");
    return _splitEndoScalar(k, endo.basises, Fn.ORDER);
  }
  function pushWnafPair(points, scalars, p, k) {
    if (!Fn.isValid(k))
      throw new RangeError("invalid scalar: out of range");
    if (endo) {
      const { k1neg, k1, k2neg, k2 } = splitEndoScalarN(k);
      const psi = new Point(Fp.mul(p.X, endo.beta), p.Y, p.Z);
      points.push(k1neg ? p.negate() : p, k2neg ? psi.negate() : psi);
      scalars.push(k1, k2);
    } else {
      points.push(p);
      scalars.push(k);
    }
  }
  const validityCache = /* @__PURE__ */ new WeakSet();
  class Point {
    static BASE = new Point(CURVE.Gx, CURVE.Gy, Fp.ONE);
    static ZERO = new Point(Fp.ZERO, Fp.ONE, Fp.ZERO);
    static Fp = Fp;
    static Fn = Fn;
    X;
    Y;
    Z;
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    constructor(X, Y, Z) {
      this.X = acoord("x", X);
      this.Y = acoord("y", Y, true);
      this.Z = acoord("z", Z);
      Object.freeze(this);
    }
    static CURVE() {
      return CURVE;
    }
    /** Does NOT validate if the point is valid. Use `.assertValidity()`. */
    static fromAffine(p) {
      const { x, y } = p || {};
      if (!p || !Fp.isValid(x) || !Fp.isValid(y))
        throw new Error("invalid affine point");
      if (p instanceof Point)
        throw new Error("projective point not allowed");
      if (Fp.is0(x) && Fp.is0(y))
        return Point.ZERO;
      return new Point(x, y, Fp.ONE);
    }
    static fromBytes(bytes) {
      const P = Point.fromAffine(decodePoint(abytes2(bytes, void 0, "point")));
      P.assertValidity();
      return P;
    }
    static fromHex(hex) {
      return Point.fromBytes(hexToBytes2(hex));
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    /**
     * @param isLazy - true will defer table computation until the first multiplication
     */
    precompute(windowSize = 6, isLazy = true) {
      wnaf.setWindowSize(this, windowSize);
      if (!isLazy)
        this.multiply(_3n2);
      return this;
    }
    // TODO: return `this`
    /** A point on curve is valid if it conforms to equation. */
    assertValidity() {
      const p = this;
      if (p.is0()) {
        if (allowInfinityPoint && Fp.is0(p.X) && Fp.eql(p.Y, Fp.ONE) && Fp.is0(p.Z))
          return;
        throw new Error("bad point: ZERO");
      }
      if (validityCache.has(p))
        return;
      const { x, y } = p.toAffine();
      if (!Fp.isValid(x) || !Fp.isValid(y))
        throw new Error("bad point: x or y not field elements");
      if (!isValidXY(x, y))
        throw new Error("bad point: equation left != right");
      if (!p.isTorsionFree())
        throw new Error("bad point: not in prime-order subgroup");
      validityCache.add(p);
    }
    hasEvenY() {
      const { y } = this.toAffine();
      if (!Fp.isOdd)
        throw new Error("Field doesn't support isOdd");
      return !Fp.isOdd(y);
    }
    /** Compare one point to another. */
    equals(other) {
      aprjpoint(other);
      const { X: X1, Y: Y1, Z: Z1 } = this;
      const { X: X2, Y: Y2, Z: Z2 } = other;
      const U1 = Fp.eql(Fp.mul(X1, Z2), Fp.mul(X2, Z1));
      const U2 = Fp.eql(Fp.mul(Y1, Z2), Fp.mul(Y2, Z1));
      return U1 && U2;
    }
    /** Flips point to one corresponding to (x, -y) in Affine coordinates. */
    negate() {
      return new Point(this.X, Fp.neg(this.Y), this.Z);
    }
    // Renes-Costello-Batina exception-free doubling formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 3
    // Cost: 8M + 3S + 3*a + 2*b3 + 15add.
    double() {
      const { X: X1, Y: Y1, Z: Z1 } = this;
      let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
      let t0 = Fp.mul(X1, X1);
      let t1 = Fp.mul(Y1, Y1);
      let t2 = Fp.mul(Z1, Z1);
      let t3 = Fp.mul(X1, Y1);
      t3 = Fp.add(t3, t3);
      Z3 = Fp.mul(X1, Z1);
      Z3 = Fp.add(Z3, Z3);
      X3 = mulA(Z3);
      Y3 = Fp.mul(b3, t2);
      Y3 = Fp.add(X3, Y3);
      X3 = Fp.sub(t1, Y3);
      Y3 = Fp.add(t1, Y3);
      Y3 = Fp.mul(X3, Y3);
      X3 = Fp.mul(t3, X3);
      Z3 = Fp.mul(b3, Z3);
      t2 = mulA(t2);
      t3 = Fp.sub(t0, t2);
      t3 = mulA(t3);
      t3 = Fp.add(t3, Z3);
      Z3 = Fp.add(t0, t0);
      t0 = Fp.add(Z3, t0);
      t0 = Fp.add(t0, t2);
      t0 = Fp.mul(t0, t3);
      Y3 = Fp.add(Y3, t0);
      t2 = Fp.mul(Y1, Z1);
      t2 = Fp.add(t2, t2);
      t0 = Fp.mul(t2, t3);
      X3 = Fp.sub(X3, t0);
      Z3 = Fp.mul(t2, t1);
      Z3 = Fp.add(Z3, Z3);
      Z3 = Fp.add(Z3, Z3);
      return new Point(X3, Y3, Z3);
    }
    // Renes-Costello-Batina exception-free addition formula.
    // There is 30% faster Jacobian formula, but it is not complete.
    // https://eprint.iacr.org/2015/1060, algorithm 1
    // Cost: 12M + 0S + 3*a + 3*b3 + 23add.
    add(other) {
      aprjpoint(other);
      const { X: X1, Y: Y1, Z: Z1 } = this;
      const { X: X2, Y: Y2, Z: Z2 } = other;
      let X3 = Fp.ZERO, Y3 = Fp.ZERO, Z3 = Fp.ZERO;
      let t0 = Fp.mul(X1, X2);
      let t1 = Fp.mul(Y1, Y2);
      let t2 = Fp.mul(Z1, Z2);
      let t3 = Fp.add(X1, Y1);
      let t4 = Fp.add(X2, Y2);
      t3 = Fp.mul(t3, t4);
      t4 = Fp.add(t0, t1);
      t3 = Fp.sub(t3, t4);
      t4 = Fp.add(X1, Z1);
      let t5 = Fp.add(X2, Z2);
      t4 = Fp.mul(t4, t5);
      t5 = Fp.add(t0, t2);
      t4 = Fp.sub(t4, t5);
      t5 = Fp.add(Y1, Z1);
      X3 = Fp.add(Y2, Z2);
      t5 = Fp.mul(t5, X3);
      X3 = Fp.add(t1, t2);
      t5 = Fp.sub(t5, X3);
      Z3 = mulA(t4);
      X3 = Fp.mul(b3, t2);
      Z3 = Fp.add(X3, Z3);
      X3 = Fp.sub(t1, Z3);
      Z3 = Fp.add(t1, Z3);
      Y3 = Fp.mul(X3, Z3);
      t1 = Fp.add(t0, t0);
      t1 = Fp.add(t1, t0);
      t2 = mulA(t2);
      t4 = Fp.mul(b3, t4);
      t1 = Fp.add(t1, t2);
      t2 = Fp.sub(t0, t2);
      t2 = mulA(t2);
      t4 = Fp.add(t4, t2);
      t0 = Fp.mul(t1, t4);
      Y3 = Fp.add(Y3, t0);
      t0 = Fp.mul(t5, t4);
      X3 = Fp.mul(t3, X3);
      X3 = Fp.sub(X3, t0);
      t0 = Fp.mul(t3, t1);
      Z3 = Fp.mul(t5, Z3);
      Z3 = Fp.add(Z3, t0);
      return new Point(X3, Y3, Z3);
    }
    subtract(other) {
      aprjpoint(other);
      return this.add(other.negate());
    }
    is0() {
      return this.equals(Point.ZERO);
    }
    /**
     * Constant time multiplication.
     * Uses precomputed tables (signed fixed-window wNAF) when available.
     * Uses scalar blinding and avoids endomorphism splitting in the secret-scalar path.
     * @param scalar - by which the point would be multiplied
     * @returns New point
     */
    multiply(scalar) {
      if (!Fn.isValidNot0(scalar))
        throw new RangeError("invalid scalar: out of range");
      const { p, f } = wnaf.mulSecret(this, scalar, cofactor, normalize);
      return normalize([p, f])[0];
    }
    /**
     * Non-constant-time multiplication. Uses width-4 wNAF with GLV endomorphism splitting
     * when available (two half-width scalars sharing one halved doubling chain).
     * It's faster, but should only be used when you don't care about
     * an exposed secret key e.g. sig verification, which works over *public* keys.
     */
    multiplyUnsafe(scalar) {
      const p = this;
      const sc = scalar;
      if (!Fn.isValid(sc))
        throw new RangeError("invalid scalar: out of range");
      if (sc === _0n4 || p.is0())
        return Point.ZERO;
      if (sc === _1n4)
        return p;
      if (wnaf.hasWindowSize(this))
        return wnaf.mulUnsafe(p, sc, normalize);
      const points = [];
      const scalars = [];
      pushWnafPair(points, scalars, p, sc);
      return mulAddUnsafe(Point, points, scalars);
    }
    /**
     * Non-constant-time double-scalar multiplication `a⋅this + b⋅other` (Strauss–Shamir).
     * Both walks share one doubling chain via {@link mulAddUnsafe}, and GLV endomorphism
     * (when available) halves the chain again by splitting each scalar into two half-width
     * parts. Used by ECDSA verification and public-key recovery for `R = u1⋅G + u2⋅P`.
     * Only for public scalars.
     */
    mulAddUnsafe(a, other, b) {
      aprjpoint(other);
      const points = [];
      const scalars = [];
      pushWnafPair(points, scalars, this, a);
      pushWnafPair(points, scalars, other, b);
      return mulAddUnsafe(Point, points, scalars);
    }
    /**
     * Converts Projective point to affine (x, y) coordinates.
     * (X, Y, Z) ∋ (x=X/Z, y=Y/Z).
     * @param invertedZ - Z^-1 (inverted zero) - optional, precomputation is useful for invertBatch
     */
    toAffine(invertedZ) {
      const p = this;
      let iz = invertedZ;
      if (iz != null && !Fp.isValid(iz))
        throw new RangeError('"invertedZ" expected valid field element');
      const { X, Y, Z } = p;
      if (Fp.eql(Z, Fp.ONE))
        return { x: X, y: Y };
      const is0 = p.is0();
      if (iz == null)
        iz = is0 ? Fp.ONE : Fp.inv(Z);
      const x = Fp.mul(X, iz);
      const y = Fp.mul(Y, iz);
      const zz = Fp.mul(Z, iz);
      if (is0)
        return { x: Fp.ZERO, y: Fp.ZERO };
      if (!Fp.eql(zz, Fp.ONE))
        throw new Error("invZ was invalid");
      return { x, y };
    }
    /**
     * Checks whether Point is free of torsion elements (is in prime subgroup).
     * Always torsion-free for cofactor=1 curves.
     */
    isTorsionFree() {
      if (cofactor === _1n4)
        return true;
      if (isTorsionFree)
        return isTorsionFree(Point, this);
      return wnaf.mulUnsafe(this, CURVE_ORDER).is0();
    }
    clearCofactor() {
      if (cofactor === _1n4)
        return this;
      if (clearCofactor)
        return clearCofactor(Point, this);
      return this.multiplyUnsafe(cofactor);
    }
    isSmallOrder() {
      if (cofactor === _1n4)
        return this.is0();
      return this.clearCofactor().is0();
    }
    toBytes(isCompressed = true) {
      abool(isCompressed, "isCompressed");
      this.assertValidity();
      return encodePoint(Point, this, isCompressed);
    }
    toHex(isCompressed = true) {
      return bytesToHex2(this.toBytes(isCompressed));
    }
    toString() {
      return `<Point ${this.is0() ? "ZERO" : this.toHex()}>`;
    }
  }
  const normalize = (points) => normalizeZ(Point, points);
  const wnaf = new ScalarMultiplier(Point, randomBytes3);
  if (wnaf.bits >= 6)
    Point.BASE.precompute(6);
  Object.freeze(Point.prototype);
  Object.freeze(Point);
  return Point;
}
function pprefix(hasEvenY) {
  return Uint8Array.of(hasEvenY ? 2 : 3);
}
function getWLengths(Fp, Fn) {
  return {
    secretKey: Fn.BYTES,
    publicKey: 1 + Fp.BYTES,
    publicKeyUncompressed: 1 + 2 * Fp.BYTES,
    publicKeyHasPrefix: true,
    // Raw compact `(r || s)` signature width; DER and recovered signatures use
    // different lengths outside this helper.
    signature: 2 * Fn.BYTES
  };
}

// node_modules/@noble/curves/secp256k1.js
/*! noble-curves - MIT License (c) 2022 Paul Miller (paulmillr.com) */
var secp256k1_CURVE = {
  p: BigInt("0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2f"),
  n: BigInt("0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141"),
  h: BigInt(1),
  a: BigInt(0),
  b: BigInt(7),
  Gx: BigInt("0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798"),
  Gy: BigInt("0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8")
};
var secp256k1_ENDO = {
  beta: BigInt("0x7ae96a2b657c07106e64479eac3434e99cf0497512f58995c1396c28719501ee"),
  basises: [
    [BigInt("0x3086d221a7d46bcde86c90e49284eb15"), -BigInt("0xe4437ed6010e88286f547fa90abfe4c3")],
    [BigInt("0x114ca50f7a8e2f3f657c1108d9d44cfd8"), BigInt("0x3086d221a7d46bcde86c90e49284eb15")]
  ]
};
var _0n5 = /* @__PURE__ */ BigInt(0);
var _2n3 = /* @__PURE__ */ BigInt(2);
function sqrtMod(y) {
  const P = secp256k1_CURVE.p;
  const _3n3 = BigInt(3), _6n = BigInt(6), _11n = BigInt(11), _22n = BigInt(22);
  const _23n = BigInt(23), _44n = BigInt(44), _88n = BigInt(88);
  const b2 = y * y * y % P;
  const b3 = b2 * b2 * y % P;
  const b6 = pow2(b3, _3n3, P) * b3 % P;
  const b9 = pow2(b6, _3n3, P) * b3 % P;
  const b11 = pow2(b9, _2n3, P) * b2 % P;
  const b22 = pow2(b11, _11n, P) * b11 % P;
  const b44 = pow2(b22, _22n, P) * b22 % P;
  const b88 = pow2(b44, _44n, P) * b44 % P;
  const b176 = pow2(b88, _88n, P) * b88 % P;
  const b220 = pow2(b176, _44n, P) * b44 % P;
  const b223 = pow2(b220, _3n3, P) * b3 % P;
  const t1 = pow2(b223, _23n, P) * b22 % P;
  const t2 = pow2(t1, _6n, P) * b2 % P;
  const root = pow2(t2, _2n3, P);
  if (!Fpk1.eql(Fpk1.sqr(root), y))
    throw new Error("Cannot find square root");
  return root;
}
var Fpk1 = /* @__PURE__ */ Field(secp256k1_CURVE.p, { sqrt: sqrtMod });
var Pointk1 = /* @__PURE__ */ weierstrass(secp256k1_CURVE, {
  Fp: Fpk1,
  endo: secp256k1_ENDO
});
var TAGGED_HASH_PREFIXES = /* @__PURE__ */ Object.create(null);
function taggedHash(tag, ...messages) {
  let tagP = TAGGED_HASH_PREFIXES[tag];
  if (tagP === void 0) {
    const tagH = sha256(asciiToBytes(tag));
    tagP = concatBytes2(tagH, tagH);
    TAGGED_HASH_PREFIXES[tag] = tagP;
  }
  return sha256(concatBytes2(tagP, ...messages));
}
var pointToBytes = (point) => point.toBytes(true).slice(1);
var affineXToBytes = ({ x }) => Fpk1.toBytes(x);
var hasEven = (y) => !Fpk1.isOdd(y);
function schnorrGetExtPubKey(priv) {
  const { Fn, BASE } = Pointk1;
  const d_ = Fn.fromBytes(abytes2(priv, 32, "secretKey"));
  const p = BASE.multiply(d_);
  const affine = p.toAffine();
  const scalar = hasEven(affine.y) ? d_ : Fn.neg(d_);
  return { scalar, bytes: affineXToBytes(affine) };
}
function lift_x(x) {
  const Fp = Fpk1;
  if (!Fp.isValidNot0(x))
    throw new Error("invalid x: Fail if x \u2265 p");
  const xx = Fp.sqr(x);
  const c = Fp.add(Fp.mulN(xx, x), BigInt(7));
  let y = Fp.sqrt(c);
  if (!hasEven(y))
    y = Fp.neg(y);
  const p = Pointk1.fromAffine({ x, y });
  p.assertValidity();
  return p;
}
var num = bytesToNumberBE;
function challenge(...args) {
  return Pointk1.Fn.create(num(taggedHash("BIP0340/challenge", ...args)));
}
function schnorrGetPublicKey(secretKey) {
  return schnorrGetExtPubKey(secretKey).bytes;
}
function schnorrSign(message, secretKey, auxRand = randomBytes(32)) {
  const { Fn, BASE } = Pointk1;
  const m = copyBytes(abytes2(message, void 0, "message"));
  const { bytes: px, scalar: d } = schnorrGetExtPubKey(secretKey);
  const a = abytes2(auxRand, 32, "auxRand");
  const t = Fn.toBytes(d ^ num(taggedHash("BIP0340/aux", a)));
  const rand = taggedHash("BIP0340/nonce", t, px, m);
  const k_ = Fn.create(num(rand));
  if (k_ === _0n5)
    throw new Error("sign failed: k is zero");
  const p = BASE.multiply(k_);
  const affine = p.toAffine();
  const k = hasEven(affine.y) ? k_ : Fn.neg(k_);
  const rx = affineXToBytes(affine);
  const e = challenge(rx, px, m);
  const sig = new Uint8Array(64);
  sig.set(rx, 0);
  sig.set(Fn.toBytes(Fn.create(k + e * d)), 32);
  if (!schnorrVerify(sig, m, px))
    throw new Error("sign: Invalid signature produced");
  return sig;
}
function schnorrVerify(signature, message, publicKey) {
  const { Fp, Fn, BASE } = Pointk1;
  const sig = abytes2(signature, 64, "signature");
  const m = abytes2(message, void 0, "message");
  const pub = abytes2(publicKey, 32, "publicKey");
  try {
    const P = lift_x(num(pub));
    const rBytes = sig.subarray(0, 32);
    const r = num(rBytes);
    if (!Fp.isValidNot0(r))
      return false;
    const s = num(sig.subarray(32, 64));
    if (!Fn.isValidNot0(s))
      return false;
    const e = challenge(rBytes, pointToBytes(P), m);
    const R = BASE.mulAddUnsafe(s, P, Fn.neg(e));
    const { x, y } = R.toAffine();
    if (R.is0() || !hasEven(y) || !Fp.eql(x, r))
      return false;
    return true;
  } catch (error) {
    return false;
  }
}
var schnorr = /* @__PURE__ */ (() => {
  const size = 32;
  const seedLength = 48;
  const randomSecretKey = (seed) => {
    seed = seed === void 0 ? randomBytes(seedLength) : seed;
    return mapHashToField(abytes2(seed, seedLength, "seed"), secp256k1_CURVE.n);
  };
  return Object.freeze({
    keygen: createKeygen(randomSecretKey, schnorrGetPublicKey),
    getPublicKey: schnorrGetPublicKey,
    sign: schnorrSign,
    verify: schnorrVerify,
    Point: Pointk1,
    utils: Object.freeze({
      randomSecretKey,
      taggedHash,
      lift_x,
      pointToBytes
    }),
    lengths: Object.freeze({
      secretKey: size,
      publicKey: size,
      publicKeyHasPrefix: false,
      signature: size * 2,
      seed: seedLength
    })
  });
})();

// packages/sdk/src/room.ts
import {
  buildHello,
  isLocalHost,
  buildSay,
  buildSignal,
  CHAT_LIMITS as CHAT_LIMITS3,
  createChatGate,
  emojiOnly,
  parseSay,
  liveRelays,
  ROOM_RELAYS,
  getPublicKey,
  guestColor,
  guestName,
  openSignal,
  packPose,
  ROOM_LIMITS,
  ROOM_SIGNAL_KIND,
  lobbyName,
  roomTopic,
  shouldInitiate,
  unpackPose,
  claimsKey,
  decodeLook,
  generatedLook,
  markFor,
  PASS_LIMITS,
  DEVICE_GRANT_KIND,
  DEVICE_LIMITS,
  hasEventShape,
  shortNpub,
  verifyRoomPass,
  createRate,
  itemCoordinate,
  isTryingItem,
  buildTints,
  buildWear,
  parseWear,
  parseProofWord,
  buildSize,
  parseSize,
  buildHands,
  handsClosedAny,
  parseHands,
  AVATAR_KIND,
  LOOK_NOTE_LIMIT,
  readLookModel,
  verifyEvent as verifyEvent2
} from "@nswp/core";

// packages/sdk/src/room-values.ts
var VALUE_NAME = /^([a-z0-9-]+):[a-z0-9-]+$/;
var VALUE_NAME_LONGEST = 32;
var VALUE_NAMES_KEPT = ["juke", "room"];
var VALUE_BYTES = 4096;
var VALUE_EVERY_MS = 1e3;
var VALUE_MEMBERS = 64;
var VALUE_NAMES_PER_MEMBER = 16;
var VALUE_SAID = { burst: 4, perSecond: 1 };
var encoder = new TextEncoder();
function valueName(name) {
  if (typeof name !== "string" || name.length > VALUE_NAME_LONGEST) return false;
  const m = VALUE_NAME.exec(name);
  return !!m && !VALUE_NAMES_KEPT.includes(m[1]);
}
function valueJson(value) {
  let json;
  try {
    json = JSON.stringify(value);
  } catch {
    return null;
  }
  if (typeof json !== "string") return null;
  if (json.length * 3 > VALUE_BYTES && encoder.encode(json).length > VALUE_BYTES) return null;
  return json;
}
function valueWord(seq, name, json) {
  return `val:${seq}:${name}=${json}`;
}
var WORD = /^val:(\d{1,12}):([a-z0-9:-]{3,32})=/;
function readValueWord(word) {
  if (word.length > VALUE_BYTES + 64) return null;
  const m = WORD.exec(word);
  if (!m || !valueName(m[2])) return null;
  const json = word.slice(m[0].length);
  if (json.length * 3 > VALUE_BYTES && encoder.encode(json).length > VALUE_BYTES) return null;
  try {
    return { seq: Number(m[1]), name: m[2], value: JSON.parse(json) };
  } catch {
    return null;
  }
}

// packages/sdk/src/room.ts
var PLAY_WORD = /^(shot|hit|did|st|tint):/;
var PLAY_SAID = { burst: 40, perSecond: 30 };
var JUKE_WORD = /^juke:(here|now|ping|pong):/;
var JUKE_SAID = { burst: 8, perSecond: 1, longest: 200 };
var JUKE_TIME_WORD = /^juke:(ping|pong):/;
var JUKE_TIME_SAID = { burst: 4, perSecond: 1 };
var DEFAULT_ICE = [{ urls: ["stun:stun.cloudflare.com:3478", "stun:stun.l.google.com:19302"] }];
var ICE_FROM = "https://bitblocks-ice.bitunlock.workers.dev/";
function trialAsksNoIce() {
  if (typeof window === "undefined" || typeof location === "undefined") return false;
  const host = String(location.hostname ?? "").toLowerCase();
  return window.__nswpTrial?.iceFrom === null && (isLocalHost(host) || host.endsWith(".test"));
}
var ICE_FROM_WAIT_MS = 3e3;
async function askIce(url) {
  try {
    const res = await fetch(url, { credentials: "omit", cache: "no-store", signal: AbortSignal.timeout(ICE_FROM_WAIT_MS) });
    if (!res.ok) return null;
    const got = await res.json();
    if (!Array.isArray(got.iceServers) || typeof got.ttl !== "number" || !(got.ttl >= 60)) return null;
    const servers = [];
    for (const s of got.iceServers.slice(0, 8)) {
      const urls = (Array.isArray(s?.urls) ? s.urls : []).filter((u) => typeof u === "string" && u.length < 200 && /^(stun|turns?):[^\s]+$/.test(u)).slice(0, 8);
      if (!urls.length) continue;
      const turn = urls.some((u) => u.startsWith("turn"));
      if (turn && (typeof s.username !== "string" || typeof s.credential !== "string")) continue;
      servers.push(turn ? { urls, username: s.username, credential: s.credential } : { urls });
    }
    return servers.length ? { servers, ttl: Math.min(got.ttl, 86400) } : null;
  } catch {
    return null;
  }
}
var HELLO_EVERY_MS = 2e4;
var RECORDING_HOLD_MS = 6e3;
var CONNECT_TIMEOUT_MS = 25e3;
var RETRY_AT_MS = 15e3;
var FULL_WINDOW_S = 15;
var SILENT_TIMEOUT_MS = 8e3;
var NAMED_WAIT_MS = 7e3;
var GATHER_TIMEOUT_MS = 2500;
var hexToBytes3 = (hex) => {
  if (!/^[0-9a-f]{64}$/.test(hex)) throw new Error("not a key");
  return Uint8Array.from(hex.match(/../g).map((b) => parseInt(b, 16)));
};
var AVATAR_EVERY_MS = 3e3;
var FACE_EVERY_MS = 2e3;
var PROOFS_SAID = { kept: 2, burst: 2, everyMs: 2e3 };
var SIZE_EVERY_MS = 1e3;
var HANDS_SAID = { everyMs: 100, againMs: 2e3 };
var HAND_SAID_MS = 250;
function modelOf(note, author) {
  if (!verifyEvent2(note) || note.kind !== AVATAR_KIND || note.pubkey !== author) return void 0;
  return readLookModel(note) ?? void 0;
}
function modelFrom(text, author) {
  try {
    return modelOf(JSON.parse(text), author);
  } catch {
    return void 0;
  }
}
function seenLook(member, said) {
  const look = said?.look ?? generatedLook(member.pubkey);
  if (member.identity) return { ...look, mark: markFor(member.identity) };
  if (said && claimsKey(said.seed)) return { ...look, mark: markFor(member.pubkey) };
  return look;
}
var PASS_TRIES = 4;
var RoomSession = class {
  self;
  /** The room's name. For the default room it changes as a full lobby sends this visitor on: "lobby", "lobby-2", … */
  name;
  /** Where its handshake happens (`roomTopic`): changes with the name. */
  topic;
  status = "connecting";
  key;
  /** The relays this room's handshake goes through: the world's own, or `ROOM_RELAYS`. */
  relays;
  /** Keys this visitor won't be in a room with: session keys, and the identity keys behind names. */
  blocked = /* @__PURE__ */ new Set();
  /** Identity keys the world's owner keeps out. Never the visitor's own: never kept or carried on. */
  ownerBlocked = /* @__PURE__ */ new Set();
  /** Session keys let go this visit for the world's rules (the owner's list, or no pass where one is needed): not answered again. */
  turnedAway = /* @__PURE__ */ new Set();
  /** Whether this room shows only people whose pass checks out: so where it is by invitation, too. */
  namedOnly;
  /** Whether guest accounts may be in this room (`JoinOptions.takesGuests`). */
  takesGuests;
  devicesOut;
  /** Where the world is by invitation, who may be in its rooms; null where it isn't. */
  invited = null;
  /** In a room that shows only named people: the members shown, by session key, and what arrived for each before. */
  announced = /* @__PURE__ */ new Set();
  waiting = /* @__PURE__ */ new Map();
  maxMembers;
  iceServers;
  /** Where TURN servers are asked for (`JoinOptions.iceFrom`), or null. */
  iceFrom;
  iceTimer;
  sockets = /* @__PURE__ */ new Map();
  peers = /* @__PURE__ */ new Map();
  seen = /* @__PURE__ */ new Set();
  listeners = {
    member: /* @__PURE__ */ new Set(),
    leave: /* @__PURE__ */ new Set(),
    pose: /* @__PURE__ */ new Set(),
    look: /* @__PURE__ */ new Set(),
    identity: /* @__PURE__ */ new Set(),
    recording: /* @__PURE__ */ new Set(),
    holding: /* @__PURE__ */ new Set(),
    hand: /* @__PURE__ */ new Set(),
    wearing: /* @__PURE__ */ new Set(),
    size: /* @__PURE__ */ new Set(),
    hands: /* @__PURE__ */ new Set(),
    face: /* @__PURE__ */ new Set(),
    proofs: /* @__PURE__ */ new Set(),
    play: /* @__PURE__ */ new Set(),
    juke: /* @__PURE__ */ new Set(),
    value: /* @__PURE__ */ new Set(),
    screen: /* @__PURE__ */ new Set(),
    video: /* @__PURE__ */ new Set(),
    tune: /* @__PURE__ */ new Set(),
    music: /* @__PURE__ */ new Set(),
    audio: /* @__PURE__ */ new Set(),
    said: /* @__PURE__ */ new Set(),
    status: /* @__PURE__ */ new Set(),
    unreached: /* @__PURE__ */ new Set()
  };
  look;
  /** The world's origin: the only place a pass shown here may have been made for. */
  origin;
  /** The world's address, which the room's topic is made from. */
  world;
  /** Which lobby this is, where it is the world's default room ("lobby" is 1); null for a room by name. */
  lobby = null;
  /** The name its lobbies are counted from: "lobby", or an open room's own name. */
  base = "lobby";
  /** Whose hello this visitor has heard in this lobby: a "full" is taken only from one of them. */
  heardHello = /* @__PURE__ */ new Set();
  /** Who said "full" before their hello was heard: taken if their hello comes while it still may be. */
  fullBefore = /* @__PURE__ */ new Set();
  /** When each member's joining hello was signed, in seconds: who joined before whom, for a full lobby. */
  joinedAtOf = /* @__PURE__ */ new Map();
  /** This visitor's own pass, as it is said to the others, and when it stops. */
  pass = null;
  /** The grant behind it, as it is said to the others, where a headset's own key made the pass. */
  grant = null;
  /** This visitor's own look note, as it is handed to each member: only where it is their pass's key's. */
  avatar = null;
  /** The item this visitor says they are holding, by its coordinate, or "". */
  held = "";
  /** The hand this visitor holds things in, as said: the right unless they said otherwise. */
  heldSide = "right";
  /** The emoji this visitor shows on their face until they change it, or "". */
  face = "";
  /** What this visitor wears on their head, as it is said ("wear:…"), or "" for nothing said yet. */
  worn = "";
  /** The proofs this visitor shows beside paid things held or worn, as said ("proof:…"): two at most. */
  proofs = [];
  /** This visitor's size, as it is said ("size:…"), or "" for nothing said yet. */
  sized = "";
  /** How closed this visitor's hands are: as last said ("hands:…", or "" for nothing yet), as wanted, and when. */
  handsSaid = "";
  handsWant = "";
  handsSaidAt = 0;
  handsSoon;
  handsAgain;
  /** The colours this visitor chose for what they hold, as they are said ("tint:…"), or "". */
  tints = "";
  passUntil = 0;
  recordingTimer;
  /** This visitor's shared screen, while they share one. */
  screen = null;
  screenTimer;
  /** This visitor's music, while they share it. */
  tune = null;
  tuneTimer;
  /** Whose music this visitor is listening to. */
  heard = /* @__PURE__ */ new Set();
  hearTimer;
  /** Whose screens this visitor is watching. */
  watched = /* @__PURE__ */ new Set();
  watchTimer;
  mic = null;
  /** This visitor's own words, counted as everyone's are. */
  words = createChatGate();
  timers = [];
  closed = false;
  /** When this visitor joined, in unix seconds, and who has joined since (by a joining hello signed after it). */
  joinedAt = Math.floor(Date.now() / 1e3);
  newer = /* @__PURE__ */ new Set();
  /** How many tries at connecting to each member there have been since they were last connected (`Peer.attempt`). */
  attempts = /* @__PURE__ */ new Map();
  constructor(opts = {}) {
    const world = opts.world ?? `${location.origin}${location.pathname}`;
    this.origin = new URL(world).origin;
    let key = schnorr.utils.randomSecretKey();
    let proven = null;
    if (opts.identity) {
      try {
        const named = hexToBytes3(opts.identity.sessionKey);
        const device = opts.identity.device;
        const checked = verifyRoomPass(opts.identity.pass, { origin: this.origin, session: getPublicKey(named), ...device ? { device } : {} });
        const text = JSON.stringify(opts.identity.pass);
        const grant = device ? JSON.stringify(device) : null;
        if (checked.ok && text.length <= PASS_LIMITS.chars && (!grant || grant.length <= DEVICE_LIMITS.chars)) {
          key = named;
          proven = checked.value;
          this.pass = text;
          this.grant = grant;
          this.passUntil = checked.value.expiresAt;
        }
      } catch {
      }
    }
    this.key = key;
    const pubkey = getPublicKey(this.key);
    const mine = opts.look ? decodeLook(opts.look) : null;
    this.look = mine?.ok ? opts.look : null;
    this.self = { pubkey, guest: true, name: guestName(pubkey), color: guestColor(pubkey), look: generatedLook(pubkey), recording: false };
    if (proven) Object.assign(this.self, { guest: false, identity: proven.pubkey, name: proven.name || (proven.guest ? guestName(proven.pubkey) : shortNpub(proven.pubkey)), ...proven.guest ? { guestAccount: true } : {}, ...proven.picture ? { picture: proven.picture } : {}, ...proven.banner ? { banner: proven.banner } : {}, ...proven.about ? { about: proven.about } : {} });
    this.self.look = seenLook(this.self, mine?.ok ? mine.value : void 0);
    if (proven && opts.avatar) {
      const text = JSON.stringify(opts.avatar);
      const model = text.length <= LOOK_NOTE_LIMIT ? modelOf(opts.avatar, proven.pubkey) : void 0;
      if (model) {
        this.avatar = text;
        this.self.model = model;
      }
    }
    this.name = (opts.name ?? "lobby").slice(0, ROOM_LIMITS.maxNameChars);
    this.base = this.name;
    this.world = world;
    this.lobby = this.name === "lobby" || opts.open === true && lobbyName(1, this.name) !== null ? 1 : null;
    this.topic = roomTopic(world, this.name);
    this.relays = liveRelays(opts.relays, ROOM_RELAYS);
    this.maxMembers = opts.maxMembers ?? ROOM_LIMITS.defaultMaxMembers;
    this.iceServers = opts.iceServers ?? DEFAULT_ICE;
    this.iceFrom = trialAsksNoIce() ? null : opts.iceFrom === void 0 ? ICE_FROM : opts.iceFrom;
    for (const k of opts.blocked ?? []) if (/^[0-9a-f]{64}$/.test(k)) this.blocked.add(k);
    for (const k of opts.ownerBlocked ?? []) if (/^[0-9a-f]{64}$/.test(k)) this.ownerBlocked.add(k);
    this.invited = opts.invited ? new Set([...opts.invited].filter((k) => /^[0-9a-f]{64}$/.test(k))) : null;
    this.namedOnly = opts.namedOnly === true || this.invited !== null;
    this.takesGuests = opts.takesGuests !== false;
    this.devicesOut = opts.devicesOut ?? null;
  }
  /** Who may be in this world's rooms, as its gate last read the owner's allow list. Anyone here not on it is let go at once. */
  setInvited(keys) {
    if (keys === null || this.invited === null) return;
    this.invited = new Set([...keys].filter((k) => /^[0-9a-f]{64}$/.test(k)));
    for (const peer of [...this.peers.values()]) if (peer.member.identity && !this.invited.has(peer.member.identity)) this.turnAway(peer.member.pubkey);
  }
  /**
   * The keys the world's owner keeps out, as the world's gate last read them. Anyone here whose pass names one is
   * let go at once: to them, this visitor has left. Nobody is told, and nothing is kept.
   */
  setOwnerBlocked(keys) {
    this.ownerBlocked = new Set([...keys].filter((k) => /^[0-9a-f]{64}$/.test(k)));
    for (const peer of [...this.peers.values()]) if (peer.member.identity && this.ownerBlocked.has(peer.member.identity)) this.turnAway(peer.member.pubkey);
  }
  /** Let someone go for the world's rules, and answer them no more this visit. */
  turnAway(pubkey) {
    this.turnedAway.add(pubkey);
    try {
      this.publish(buildSignal(this.topic, this.key, pubkey, { t: "bye" }));
    } catch {
    }
    this.drop(pubkey, true);
  }
  /**
   * Stop being in a room with someone. The connection to them is closed and
   * no new one is made, by their session key and, if they came by name, by
   * the key behind the name: so it holds when they come back. It is this
   * visitor's decision alone and nobody else is told; to the blocked person,
   * this visitor has left. Returns what was blocked, or null if they aren't
   * here.
   */
  block(pubkey) {
    const peer = this.peers.get(pubkey);
    if (!peer) return null;
    const { identity, name } = peer.member;
    this.blocked.add(pubkey);
    if (identity) this.blocked.add(identity);
    try {
      this.publish(buildSignal(this.topic, this.key, pubkey, { t: "bye" }));
    } catch {
    }
    this.drop(pubkey, true);
    return { session: pubkey, ...identity ? { identity } : {}, name };
  }
  /** Let someone back: they are connected to again the next time either side announces itself. */
  unblock(key) {
    this.blocked.delete(key);
  }
  isBlocked(key) {
    return this.blocked.has(key);
  }
  on(event, fn) {
    this.listeners[event].add(fn);
    return () => this.listeners[event].delete(fn);
  }
  emit(event, ...args) {
    const about = args[0];
    if (this.namedOnly && about && typeof about === "object" && about !== this.self && !this.announced.has(about.pubkey)) {
      if (event === "audio" || event === "music" || event === "video") {
        const kept = this.waiting.get(about.pubkey) ?? [];
        this.waiting.set(about.pubkey, [...kept.filter((w) => w.kind !== event), { kind: event, stream: args[1] }]);
      }
      return;
    }
    for (const fn of this.listeners[event]) {
      try {
        fn(...args);
      } catch (err) {
        console.error("nswp-sdk room listener failed", err);
      }
    }
  }
  get members() {
    return [...this.peers.values()].filter((p) => p.open && (!this.namedOnly || this.announced.has(p.member.pubkey))).map((p) => p.member);
  }
  /** How many relays are currently connected. */
  get relayCount() {
    return [...this.sockets.values()].filter((s) => s.readyState === WebSocket.OPEN).length;
  }
  start() {
    this.joinedAt = Math.floor(Date.now() / 1e3);
    for (const url of this.relays) this.connectRelay(url);
    this.timers.push(
      setInterval(() => this.announce(), HELLO_EVERY_MS),
      setInterval(() => this.sweep(), 2e3)
    );
    addEventListener("pagehide", this.onPageHide);
    setTimeout(() => {
      if (!this.closed && this.relayCount === 0) this.setStatus("no-relays");
    }, 8e3);
  }
  onPageHide = () => this.leave();
  setStatus(s) {
    if (this.status === s) return;
    this.status = s;
    noteWorld("room", { state: s, people: this.peers.size, ms: Date.now() - this.joinedAt * 1e3 });
    this.emit("status", s);
  }
  connectRelay(url) {
    if (this.closed) return;
    let ws;
    try {
      ws = new WebSocket(url);
    } catch {
      return;
    }
    this.sockets.set(url, ws);
    ws.onopen = () => {
      ws.send(JSON.stringify(["REQ", "room", { kinds: [ROOM_SIGNAL_KIND], "#x": [this.topic], since: Math.floor(Date.now() / 1e3) - 5 }]));
      ws.send(JSON.stringify(["EVENT", buildHello(this.topic, this.key, void 0, { first: Math.floor(Date.now() / 1e3) - this.joinedAt < 15 })]));
      this.setStatus("open");
    };
    ws.onmessage = (msg) => {
      let data;
      try {
        data = JSON.parse(String(msg.data));
      } catch {
        return;
      }
      if (Array.isArray(data) && data[0] === "EVENT" && data[1] === "room") void this.onEvent(data[2]);
    };
    ws.onclose = () => {
      if (this.sockets.get(url) === ws) this.sockets.delete(url);
      if (!this.closed) setTimeout(() => this.connectRelay(url), 5e3);
    };
    ws.onerror = () => {
    };
  }
  publish(event) {
    const frame = JSON.stringify(["EVENT", event]);
    for (const ws of this.sockets.values()) if (ws.readyState === WebSocket.OPEN) ws.send(frame);
  }
  announce() {
    if (!this.closed && this.peers.size < this.maxMembers - 1) this.publish(buildHello(this.topic, this.key));
  }
  async onEvent(raw) {
    const id = raw?.id;
    if (typeof id !== "string" || this.seen.has(id)) return;
    this.seen.add(id);
    if (this.seen.size > 2e3) this.seen.clear();
    const opened = openSignal(raw, this.key, this.topic);
    if (!opened || this.closed) return;
    const { from, message } = opened;
    if (this.blocked.has(from) || this.turnedAway.has(from)) return;
    const existing = this.peers.get(from);
    try {
      switch (message.t) {
        case "hello":
        case "welcome": {
          if (message.t === "hello") {
            if (this.heardHello.size > 500) this.heardHello.clear();
            this.heardHello.add(from);
            if (this.fullBefore.has(from) && this.mayMoveOn()) return this.moveOn(this.lobby + 1);
          }
          if (existing) return;
          const at = raw.created_at;
          if (message.t === "hello" && message.first === true && typeof at === "number") {
            if (this.joinedAtOf.size > 500) this.joinedAtOf.clear();
            this.joinedAtOf.set(from, at);
          }
          if (this.peers.size >= this.maxMembers - 1) {
            if (message.t === "hello" && message.first === true && typeof at === "number" && this.answersForFull()) this.tellFull(from, at);
            if (this.peers.size >= this.maxMembers - 1) return;
          }
          if (message.t === "hello" && message.first === true && typeof at === "number" && (at > this.joinedAt || at === this.joinedAt && from > this.self.pubkey)) this.newer.add(from);
          if (shouldInitiate(this.self.pubkey, from)) await this.offerTo(from);
          else if (message.t === "hello") this.publish(buildSignal(this.topic, this.key, from, { t: "welcome" }));
          return;
        }
        case "offer": {
          if (existing?.open) return;
          if (shouldInitiate(this.self.pubkey, from)) return;
          if (!existing && this.peers.size >= this.maxMembers - 1) return;
          if (existing) this.drop(from, false);
          await this.answerTo(from, message.sdp);
          return;
        }
        case "answer": {
          if (!existing || existing.pc.signalingState !== "have-local-offer") return;
          await existing.pc.setRemoteDescription({ type: "answer", sdp: message.sdp });
          return;
        }
        case "bye":
          this.attempts.delete(from);
          this.drop(from, true);
          return;
        case "full":
          if (!this.mayMoveOn()) return;
          if (this.heardHello.has(from)) {
            noteWorld("room", { state: "full", people: this.peers.size });
            return this.moveOn(this.lobby + 1);
          }
          if (this.fullBefore.size < 50) this.fullBefore.add(from);
          return;
      }
    } catch (err) {
      console.warn("nswp-sdk room handshake failed", err);
      this.drop(from, false);
    }
  }
  createPeer(pubkey) {
    const pc = new RTCPeerConnection({ iceServers: this.iceServers });
    const peer = {
      member: { pubkey, guest: true, name: guestName(pubkey), color: guestColor(pubkey), look: generatedLook(pubkey), recording: false, ...this.newer.has(pubkey) ? { joinedAfterYou: true } : {} },
      pc,
      refused: 0,
      words: createChatGate(),
      plays: createRate(PLAY_SAID.burst, PLAY_SAID.perSecond),
      jukes: createRate(JUKE_SAID.burst, JUKE_SAID.perSecond),
      jukeTimes: createRate(JUKE_TIME_SAID.burst, JUKE_TIME_SAID.perSecond),
      open: false,
      lastSeen: Date.now(),
      startedAt: Date.now(),
      attempt: (this.attempts.get(pubkey) ?? 0) + 1
    };
    if (this.attempts.size > 500) this.attempts.clear();
    this.attempts.set(pubkey, peer.attempt);
    this.peers.set(pubkey, peer);
    pc.ontrack = (e) => {
      const stream = e.streams[0] ?? new MediaStream([e.track]);
      if (e.track.kind === "video") this.emit("video", peer.member, stream);
      else this.emit(e.transceiver && e.transceiver === this.musicTransceiver(pc) ? "music" : "audio", peer.member, stream);
    };
    pc.onconnectionstatechange = () => {
      if (this.peers.get(pubkey) !== peer) return;
      if (pc.connectionState === "failed" && !peer.open) this.notOpened(pubkey, peer);
      else if (pc.connectionState === "failed" || pc.connectionState === "closed") this.drop(pubkey, peer.open);
    };
    return peer;
  }
  wirePoseChannel(peer, ch) {
    ch.binaryType = "arraybuffer";
    peer.pose = ch;
    ch.onopen = () => {
      if (peer.open || this.peers.get(peer.member.pubkey) !== peer) return;
      peer.open = true;
      peer.lastSeen = Date.now();
      peer.openedAt = Date.now();
      this.attempts.delete(peer.member.pubkey);
      this.emit("member", peer.member);
      this.introduce(ch);
    };
    ch.onmessage = (e) => {
      if (e.data === "scr:1" || e.data === "scr:0") {
        peer.sharingUntil = e.data === "scr:1" ? Date.now() + RECORDING_HOLD_MS : 0;
        this.markSharing(peer);
        return;
      }
      if (e.data === "mus:1" || e.data === "mus:0") {
        peer.tuneUntil = e.data === "mus:1" ? Date.now() + RECORDING_HOLD_MS : 0;
        this.markTune(peer);
        return;
      }
      if (e.data === "hear:1" || e.data === "hear:0") {
        peer.hearingUntil = e.data === "hear:1" ? Date.now() + RECORDING_HOLD_MS : 0;
        void this.feedTune(peer);
        return;
      }
      if (e.data === "watch:1" || e.data === "watch:0") {
        peer.watchingUntil = e.data === "watch:1" ? Date.now() + RECORDING_HOLD_MS : 0;
        void this.feed(peer);
        return;
      }
      if (e.data === "rec:1" || e.data === "rec:0") {
        peer.recordingUntil = e.data === "rec:1" ? Date.now() + RECORDING_HOLD_MS : 0;
        this.markRecording(peer);
        return;
      }
      if (typeof e.data === "string") {
        if (e.data.startsWith("avatar:")) {
          const text = e.data.slice(7);
          const now = Date.now();
          if (text.length <= LOOK_NOTE_LIMIT && text !== peer.avatar && now - (peer.avatarAt ?? -AVATAR_EVERY_MS) >= AVATAR_EVERY_MS) {
            peer.avatar = text;
            peer.avatarAt = now;
            this.redraw(peer);
          }
        } else if (e.data.startsWith("look:")) {
          if (e.data === "look:") {
            if (peer.said) {
              delete peer.said;
              this.redraw(peer);
            }
          } else {
            const said = decodeLook(e.data.slice(5));
            if (said.ok) {
              peer.said = said.value;
              this.redraw(peer);
            }
          }
        } else if (e.data.startsWith("id:")) this.checkPass(peer, e.data.slice(3));
        else if (e.data.startsWith("device:")) this.takeGrant(peer, e.data.slice(7));
        else if (e.data.startsWith("face:")) {
          const emoji = emojiOnly(e.data.slice(5))?.[0] ?? "";
          const now = Date.now();
          if ((peer.member.face ?? "") !== emoji && now - (peer.faceAt ?? -FACE_EVERY_MS) >= FACE_EVERY_MS) {
            peer.faceAt = now;
            if (emoji) peer.member.face = emoji;
            else delete peer.member.face;
            this.emit("face", peer.member, emoji);
          }
        } else if (e.data.startsWith("size:")) {
          const said = parseSize(e.data);
          const now = Date.now();
          const was = peer.member.size;
          const same = said === "" ? !was : !!said && !!was && said.eye === was.eye && said.reach === was.reach && said.sitting === was.sitting;
          if (said !== null && !same && now - (peer.sizeAt ?? -SIZE_EVERY_MS) >= SIZE_EVERY_MS) {
            peer.sizeAt = now;
            if (said) peer.member.size = said;
            else delete peer.member.size;
            this.emit("size", peer.member, said || null);
          }
        } else if (e.data.startsWith("hands:")) {
          const said = parseHands(e.data);
          const now = Date.now();
          const was = buildHands(peer.member.hands ?? null);
          if (said && e.data !== was && now - (peer.handsAt ?? -HANDS_SAID.everyMs) >= HANDS_SAID.everyMs / 2) {
            peer.handsAt = now;
            if (handsClosedAny(said)) peer.member.hands = said;
            else delete peer.member.hands;
            this.emit("hands", peer.member, said);
          }
        } else if (e.data.startsWith("wear:")) {
          const worn = parseWear(e.data);
          const was = peer.member.wearing;
          if (worn && (worn.item !== (was?.item ?? "") || buildTints(worn.tints) !== buildTints(was?.tints ?? {}))) {
            if (worn.item) peer.member.wearing = worn;
            else delete peer.member.wearing;
            this.emit("wearing", peer.member, worn);
          }
        } else if (e.data.startsWith("proof:")) {
          const word = e.data.slice(6);
          const had = peer.member.proofs ?? [];
          if (!had.includes(word) && parseProofWord(word)) {
            const now = Date.now();
            const gate = peer.proofsLeft ??= { left: PROOFS_SAID.burst, at: now };
            const steps = Math.floor((now - gate.at) / PROOFS_SAID.everyMs);
            gate.left = Math.min(PROOFS_SAID.burst, gate.left + steps);
            gate.at = gate.left === PROOFS_SAID.burst ? now : gate.at + steps * PROOFS_SAID.everyMs;
            if (gate.left > 0) {
              gate.left--;
              peer.member.proofs = [word, ...had].slice(0, PROOFS_SAID.kept);
              this.emit("proofs", peer.member, peer.member.proofs);
            }
          }
        } else if (e.data === "hand:left" || e.data === "hand:right") {
          const side = e.data === "hand:left" ? "left" : "right";
          const now = Date.now();
          if ((peer.member.heldSide ?? "right") !== side && now - (peer.handAt ?? -HAND_SAID_MS) >= HAND_SAID_MS) {
            peer.handAt = now;
            if (side === "left") peer.member.heldSide = "left";
            else delete peer.member.heldSide;
            this.emit("hand", peer.member, side);
          }
        } else if (e.data.startsWith("hold:")) {
          const named = itemCoordinate(e.data.slice(5));
          const item = isTryingItem(named) ? "" : named;
          if ((peer.member.holding ?? "") !== item) {
            if (item) peer.member.holding = item;
            else delete peer.member.holding;
            this.emit("holding", peer.member, item);
          }
        } else if (PLAY_WORD.test(e.data)) {
          if (peer.plays.take(Date.now())) this.emit("play", peer.member, e.data);
        } else if (JUKE_WORD.test(e.data)) {
          if (e.data.length <= JUKE_SAID.longest && (JUKE_TIME_WORD.test(e.data) ? peer.jukeTimes : peer.jukes).take(Date.now())) this.emit("juke", peer.member, e.data);
        } else if (e.data.startsWith("val:")) {
          const got = readValueWord(e.data);
          if (got) {
            const values = peer.values ??= /* @__PURE__ */ new Map();
            let had = values.get(got.name);
            if (!had && values.size < VALUE_NAMES_PER_MEMBER) values.set(got.name, had = { seq: -1, gate: createRate(VALUE_SAID.burst, VALUE_SAID.perSecond) });
            if (had && got.seq > had.seq && had.gate.take(Date.now())) {
              had.seq = got.seq;
              if (this.namedOnly && !this.announced.has(peer.member.pubkey)) (peer.valuesWaiting ??= /* @__PURE__ */ new Map()).set(got.name, got.value);
              else this.emit("value", peer.member, got.name, got.value);
            }
          }
        } else if (e.data.startsWith("say:")) {
          const line = parseSay(e.data);
          const now = Date.now();
          if (line && peer.words.take(line.id, now)) this.emit("said", peer.member, { ...line, at: now });
        }
        return;
      }
      if (!(e.data instanceof ArrayBuffer)) return;
      const pose = unpackPose(e.data);
      if (!pose) return;
      peer.lastSeen = Date.now();
      this.emit("pose", peer.member, pose);
    };
    ch.onclose = () => {
      if (this.peers.get(peer.member.pubkey) === peer) this.drop(peer.member.pubkey, peer.open);
    };
  }
  /** Draw a member again if what is known about them changes how they look. */
  redraw(peer) {
    const look = seenLook(peer.member, peer.said);
    let model;
    if (peer.member.identity && peer.avatar) {
      if (peer.avatarRead?.text !== peer.avatar || peer.avatarRead.author !== peer.member.identity) peer.avatarRead = { text: peer.avatar, author: peer.member.identity, model: modelFrom(peer.avatar, peer.member.identity) };
      model = peer.avatarRead.model;
    }
    if (JSON.stringify(look) === JSON.stringify(peer.member.look) && JSON.stringify(model) === JSON.stringify(peer.member.model)) return;
    peer.member.look = look;
    if (model) peer.member.model = model;
    else delete peer.member.model;
    this.emit("look", peer.member, look);
  }
  /**
   * A member has shown a pass. It counts only if it checks out for this site
   * and names the session key they are speaking with, which they have already
   * proved they hold: the handshake was signed with it.
   */
  checkPass(peer, text) {
    if (text === peer.shown || text.length > PASS_LIMITS.chars || peer.refused >= PASS_TRIES) return;
    peer.shown = text;
    let event;
    try {
      event = JSON.parse(text);
    } catch {
      peer.refused++;
      return;
    }
    const out = peer.grant ? this.devicesOut?.known(peer.grant.pubkey) : void 0;
    const checked = verifyRoomPass(event, { origin: this.origin, session: peer.member.pubkey, ...peer.grant ? { device: peer.grant } : {}, ...out ? { devicesOut: out } : {} });
    if (!checked.ok) {
      peer.refused++;
      return;
    }
    if (this.blocked.has(checked.value.pubkey)) {
      this.blocked.add(peer.member.pubkey);
      try {
        this.publish(buildSignal(this.topic, this.key, peer.member.pubkey, { t: "bye" }));
      } catch {
      }
      this.drop(peer.member.pubkey, true);
      return;
    }
    if (this.invited && !this.invited.has(checked.value.pubkey) && !peer.grant && !this.ownerBlocked.has(checked.value.pubkey)) return;
    if (this.ownerBlocked.has(checked.value.pubkey) || this.invited && !this.invited.has(checked.value.pubkey)) return this.turnAway(peer.member.pubkey);
    if (checked.value.guest && !this.takesGuests) return this.turnAway(peer.member.pubkey);
    peer.passUntil = checked.value.expiresAt;
    Object.assign(peer.member, { guest: false, identity: checked.value.pubkey, name: checked.value.name || (checked.value.guest ? guestName(checked.value.pubkey) : shortNpub(checked.value.pubkey)) });
    if (checked.value.device) peer.member.device = checked.value.device;
    else delete peer.member.device;
    if (checked.value.device && peer.grant) this.askDevicesOut(peer, peer.grant);
    if (checked.value.guest) peer.member.guestAccount = true;
    else delete peer.member.guestAccount;
    if (this.namedOnly && !this.announced.has(peer.member.pubkey)) {
      this.announced.add(peer.member.pubkey);
      if (peer.open) this.emit("member", peer.member);
      for (const w of this.waiting.get(peer.member.pubkey) ?? []) this.emit(w.kind, peer.member, w.stream);
      this.waiting.delete(peer.member.pubkey);
      if (peer.open) {
        for (const [name, value] of peer.valuesWaiting ?? []) if (value !== null) this.emit("value", peer.member, name, value);
      }
      delete peer.valuesWaiting;
    }
    if (checked.value.picture) peer.member.picture = checked.value.picture;
    else delete peer.member.picture;
    if (checked.value.banner) peer.member.banner = checked.value.banner;
    else delete peer.member.banner;
    if (checked.value.about) peer.member.about = checked.value.about;
    else delete peer.member.about;
    this.emit("identity", peer.member);
    this.redraw(peer);
  }
  /** A pass that has run out leaves a guest behind. */
  expire(now) {
    for (const peer of [...this.peers.values()]) {
      if (!peer.passUntil || now < peer.passUntil) continue;
      if (this.namedOnly) {
        this.turnAway(peer.member.pubkey);
        continue;
      }
      delete peer.passUntil;
      delete peer.shown;
      delete peer.member.identity;
      delete peer.member.picture;
      delete peer.member.banner;
      delete peer.member.about;
      delete peer.member.guestAccount;
      delete peer.member.device;
      Object.assign(peer.member, { guest: true, name: guestName(peer.member.pubkey) });
      this.emit("identity", peer.member);
      this.redraw(peer);
    }
    if (this.pass && now >= this.passUntil) {
      this.pass = null;
      delete this.self.identity;
      delete this.self.picture;
      delete this.self.banner;
      delete this.self.about;
      delete this.self.model;
      delete this.self.guestAccount;
      this.avatar = null;
      Object.assign(this.self, { guest: true, name: guestName(this.self.pubkey) });
      const mine = this.look ? decodeLook(this.look) : null;
      this.self.look = seenLook(this.self, mine?.ok ? mine.value : void 0);
      this.emit("identity", this.self);
    }
  }
  /**
   * Ask for the list of devices this member's identity signed out, at most once a day (`DevicesOut.ask`). Where it
   * names their device from after its grant was made, their pass no longer counts: they are let go in a room that
   * shows only named people, and a guest anywhere else, and their pass isn't read again this visit.
   */
  askDevicesOut(peer, grant) {
    const reader = this.devicesOut;
    if (!reader) return;
    void reader.ask(grant.pubkey).then((out) => {
      const device = peer.member.device;
      if (this.closed || !out || !device || this.peers.get(peer.member.pubkey) !== peer || peer.grant !== grant) return;
      const before = out.get(device);
      if (before === void 0 || grant.created_at >= before) return;
      peer.refused = PASS_TRIES;
      if (this.namedOnly) return this.turnAway(peer.member.pubkey);
      delete peer.passUntil;
      delete peer.member.identity;
      delete peer.member.picture;
      delete peer.member.banner;
      delete peer.member.about;
      delete peer.member.guestAccount;
      delete peer.member.device;
      delete peer.member.model;
      Object.assign(peer.member, { guest: true, name: guestName(peer.member.pubkey) });
      this.emit("identity", peer.member);
      this.redraw(peer);
    });
  }
  /**
   * A member has said the grant behind their pass (`device:`, NSWP-06): kept to check their pass with. A new one
   * has the pass they showed checked again with it, the next time they say it. Only the pass says who they are.
   */
  takeGrant(peer, text) {
    if (text === peer.grantText || text.length > DEVICE_LIMITS.chars || peer.refused >= PASS_TRIES) return;
    peer.grantText = text;
    let event;
    try {
      event = JSON.parse(text);
    } catch {
      peer.refused++;
      return;
    }
    if (!hasEventShape(event) || event.kind !== DEVICE_GRANT_KIND) {
      peer.refused++;
      return;
    }
    peer.grant = event;
    const shown3 = peer.shown;
    peer.shown = void 0;
    if (shown3) this.checkPass(peer, shown3);
  }
  /**
   * Tell one member how you look and, if you came by name, who you are. The
   * channel drops what it can't deliver at once, so each is said a few times
   * over the first seconds.
   */
  introduce(ch) {
    if (!this.look && !this.pass && !this.held && this.heldSide === "right" && !this.face && !this.worn && !this.sized && !this.handsSaid && !this.proofs.length) return;
    const avatar = this.pass ? this.avatar : null;
    let left = 4;
    const say = () => {
      if (this.closed || ch.readyState !== "open") return;
      try {
        if (this.look) ch.send(`look:${this.look}`);
        if (this.pass && this.grant) ch.send(`device:${this.grant}`);
        if (this.pass) ch.send(`id:${this.pass}`);
        if (avatar) ch.send(`avatar:${avatar}`);
        if (this.held) ch.send(`hold:${this.held}`);
        if (this.heldSide === "left") ch.send("hand:left");
        if (this.held && this.tints) ch.send(this.tints);
        if (this.face) ch.send(`face:${this.face}`);
        if (this.worn && this.worn !== "wear:") ch.send(this.worn);
        for (const proof of this.proofs) ch.send(`proof:${proof}`);
        if (this.sized && this.sized !== "size:") ch.send(this.sized);
        if (this.handsSaid && this.handsSaid !== "hands:0000") ch.send(this.handsSaid);
      } catch {
      }
      if (--left > 0) setTimeout(say, 1500);
    };
    say();
  }
  async gathered(pc) {
    if (pc.iceGatheringState !== "complete") {
      await new Promise((resolve) => {
        const timer = setTimeout(resolve, GATHER_TIMEOUT_MS);
        pc.addEventListener("icegatheringstatechange", () => {
          if (pc.iceGatheringState === "complete") {
            clearTimeout(timer);
            resolve();
          }
        });
      });
    }
    return pc.localDescription.sdp;
  }
  audioTransceiver(pc) {
    return pc.getTransceivers().find((t) => t.receiver.track.kind === "audio");
  }
  /** The second sound line: music. Voice is the first. */
  musicTransceiver(pc) {
    return pc.getTransceivers().filter((t) => t.receiver.track.kind === "audio")[1];
  }
  videoTransceiver(pc) {
    return pc.getTransceivers().find((t) => t.receiver.track.kind === "video");
  }
  async offerTo(pubkey) {
    const peer = this.createPeer(pubkey);
    const audio = peer.pc.addTransceiver("audio", { direction: "sendrecv" });
    if (this.mic) await audio.sender.replaceTrack(this.mic);
    peer.pc.addTransceiver("video", { direction: "sendrecv" });
    peer.pc.addTransceiver("audio", { direction: "sendrecv" });
    this.wirePoseChannel(peer, peer.pc.createDataChannel("pose", { ordered: false, maxRetransmits: 0 }));
    await peer.pc.setLocalDescription(await peer.pc.createOffer());
    const sdp = await this.gathered(peer.pc);
    if (this.peers.get(pubkey) === peer) this.publish(buildSignal(this.topic, this.key, pubkey, { t: "offer", sdp }));
  }
  async answerTo(pubkey, sdp) {
    const peer = this.createPeer(pubkey);
    peer.pc.ondatachannel = (e) => {
      if (e.channel.label === "pose") this.wirePoseChannel(peer, e.channel);
    };
    await peer.pc.setRemoteDescription({ type: "offer", sdp });
    const audio = this.audioTransceiver(peer.pc);
    if (audio) {
      audio.direction = "sendrecv";
      if (this.mic) await audio.sender.replaceTrack(this.mic);
    }
    const video = this.videoTransceiver(peer.pc);
    if (video) video.direction = "sendrecv";
    const music = this.musicTransceiver(peer.pc);
    if (music) music.direction = "sendrecv";
    await peer.pc.setLocalDescription(await peer.pc.createAnswer());
    const answer = await this.gathered(peer.pc);
    if (this.peers.get(pubkey) === peer) this.publish(buildSignal(this.topic, this.key, pubkey, { t: "answer", sdp: answer }));
  }
  markRecording(peer) {
    const on2 = (peer.recordingUntil ?? 0) > Date.now();
    if (on2 === peer.member.recording) return;
    peer.member.recording = on2;
    this.emit("recording", peer.member, on2);
  }
  markSharing(peer) {
    const on2 = (peer.sharingUntil ?? 0) > Date.now();
    if (on2 === !!peer.member.sharing) return;
    peer.member.sharing = on2;
    if (!on2) this.watched.delete(peer.member.pubkey);
    this.emit("screen", peer.member, on2);
  }
  /** Send this visitor's screen to a member who is watching it, and stop when they aren't or there is none. */
  async feed(peer) {
    const wants = !!this.screen && (peer.watchingUntil ?? 0) > Date.now();
    if (wants === !!peer.fed) return;
    peer.fed = wants;
    try {
      const sender = this.videoTransceiver(peer.pc)?.sender;
      await sender?.replaceTrack(wants ? this.screen : null);
      if (wants && sender) {
        const params = sender.getParameters();
        params.degradationPreference = "maintain-resolution";
        for (const e of params.encodings ?? []) e.maxBitrate = 25e5;
        await sender.setParameters(params).catch(() => {
        });
      }
    } catch {
    }
  }
  markTune(peer) {
    const on2 = (peer.tuneUntil ?? 0) > Date.now();
    if (on2 === !!peer.member.music) return;
    peer.member.music = on2;
    if (!on2) this.heard.delete(peer.member.pubkey);
    this.emit("tune", peer.member, on2);
  }
  /** Send this visitor's music to a member who is listening to it, and stop when they aren't or there is none. */
  async feedTune(peer) {
    const wants = !!this.tune && (peer.hearingUntil ?? 0) > Date.now();
    if (wants === !!peer.tuned) return;
    peer.tuned = wants;
    try {
      await this.musicTransceiver(peer.pc)?.sender.replaceTrack(wants ? this.tune : null);
    } catch {
    }
  }
  /**
   * Offer music to the room, or stop. Like a screen, offering sends nothing
   * by itself: it goes only to members who ask to hear it, and they ask only
   * while they are near and have said they want to hear shared music at all.
   */
  async setMusic(track) {
    this.tune = track;
    this.self.music = !!track;
    clearInterval(this.tuneTimer);
    const say = () => this.tellAll(this.tune ? "mus:1" : "mus:0");
    say();
    if (track) this.tuneTimer = setInterval(say, 2e3);
    else setTimeout(say, 400);
    await Promise.all(
      [...this.peers.values()].map(async (peer) => {
        peer.tuned = false;
        await this.feedTune(peer).catch(() => {
        });
        if (!track) await this.musicTransceiver(peer.pc)?.sender.replaceTrack(null).catch(() => {
        });
      })
    );
  }
  /** How many members this visitor's music is going to now. */
  get musicListeners() {
    return this.tune ? [...this.peers.values()].filter((p) => p.open && p.tuned).length : 0;
  }
  /** Ask to be sent a member's music, or to stop being sent it. Asked again every couple of seconds while listening. */
  listen(pubkey, on2) {
    if (on2 === this.heard.has(pubkey)) return;
    if (on2) this.heard.add(pubkey);
    else this.heard.delete(pubkey);
    const peer = this.peers.get(pubkey);
    if (peer?.open && peer.pose?.readyState === "open") {
      try {
        peer.pose.send(on2 ? "hear:1" : "hear:0");
      } catch {
      }
    }
    clearInterval(this.hearTimer);
    if (this.heard.size) this.hearTimer = setInterval(() => this.tellAll("hear:1", (p) => this.heard.has(p.member.pubkey)), 2e3);
  }
  isListening(pubkey) {
    return this.heard.has(pubkey);
  }
  tellAll(word, to) {
    for (const peer of this.peers.values()) {
      if (!peer.open || peer.pose?.readyState !== "open" || to && !to(peer)) continue;
      try {
        peer.pose.send(word);
      } catch {
      }
    }
  }
  /**
   * Offer a screen to the room, or stop. Offering sends nothing by itself:
   * each member is told it is there, and it goes only to those who ask to
   * watch. Stopping takes it from everyone at once.
   */
  async setScreen(track) {
    this.screen = track;
    this.self.sharing = !!track;
    clearInterval(this.screenTimer);
    const say = () => this.tellAll(this.screen ? "scr:1" : "scr:0");
    say();
    if (track) this.screenTimer = setInterval(say, 2e3);
    else setTimeout(say, 400);
    await Promise.all(
      [...this.peers.values()].map(async (peer) => {
        peer.fed = false;
        await this.feed(peer).catch(() => {
        });
        if (!track) await this.videoTransceiver(peer.pc)?.sender.replaceTrack(null).catch(() => {
        });
      })
    );
  }
  /** Whether this visitor is offering their screen. */
  get sharing() {
    return !!this.screen;
  }
  /** How many members this visitor's screen is going to now. */
  get screenViewers() {
    return this.screen ? [...this.peers.values()].filter((p) => p.open && p.fed).length : 0;
  }
  /**
   * Ask to be sent a member's screen, or to stop being sent it. Nothing
   * arrives unless they are sharing. It is asked again every couple of
   * seconds while watching, so a member who stops being asked stops sending.
   */
  watch(pubkey, on2) {
    if (on2) this.watched.add(pubkey);
    else this.watched.delete(pubkey);
    const peer = this.peers.get(pubkey);
    if (peer?.open && peer.pose?.readyState === "open") {
      try {
        peer.pose.send(on2 ? "watch:1" : "watch:0");
      } catch {
      }
    }
    clearInterval(this.watchTimer);
    if (this.watched.size) this.watchTimer = setInterval(() => this.tellAll("watch:1", (p) => this.watched.has(p.member.pubkey)), 2e3);
  }
  isWatching(pubkey) {
    return this.watched.has(pubkey);
  }
  /**
   * Say that you are recording what you see, or have stopped. The others are
   * shown a light on your figure while it is true. An honest client says so
   * whenever it records other people; nothing can make a dishonest one.
   */
  /**
   * Say what this visitor is holding, or "" for nothing (protocol/17-items.md). The others are told its
   * coordinate and nothing else: each fetches and checks the item for themselves, or draws nothing.
   */
  setHolding(item) {
    const named = itemCoordinate(item);
    const next = isTryingItem(named) ? "" : named;
    if (next === this.held) return;
    this.held = next;
    if (next) this.self.holding = next;
    else delete this.self.holding;
    let left = 3;
    const say = () => {
      if (this.closed || this.held !== next) return;
      for (const peer of this.peers.values()) {
        if (!peer.open || peer.pose?.readyState !== "open") continue;
        try {
          peer.pose.send(`hold:${next}`);
        } catch {
        }
      }
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Say which hand this visitor holds things in (protocol/06-rooms.md, `hand`): the others draw what they hold there.
   * The right is what nothing said means. Said a few times, because the channel doesn't try again, and to anyone who
   * comes in later where it is the left.
   */
  setHeldSide(side) {
    if (side === this.heldSide) return;
    this.heldSide = side;
    let left = 3;
    const say = () => {
      if (this.closed || this.heldSide !== side) return;
      this.tellAll(`hand:${side}`);
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Say how this visitor looks now, or null for plain (protocol/05-looks.md, "Your look goes with you"): where their
   * client's word came after they had joined. Said a few times, and to anyone who comes in later. A page from before
   * this kit ignores a plain one, and keeps the look it had until they join again.
   */
  setLook(look) {
    const mine = look ? decodeLook(look) : null;
    const next = mine?.ok ? look : null;
    if (next === this.look) return;
    this.look = next;
    this.self.look = seenLook(this.self, mine?.ok ? mine.value : void 0);
    let left = 3;
    const say = () => {
      if (this.closed || this.look !== next) return;
      this.tellAll(`look:${next ?? ""}`);
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Say this visitor's size, or null for none (docs/plans/docent-figure.md, phase 2): their standing eye height, their
   * reach and whether they are seated, and nothing else. Said a few times, and to anyone who comes in later.
   */
  setSize(size) {
    const next = buildSize(size);
    if (next === this.sized || next === "size:" && !this.sized) return;
    this.sized = next;
    const said = parseSize(next);
    if (said) this.self.size = said;
    else delete this.self.size;
    let left = 3;
    const say = () => {
      if (this.closed || this.sized !== next) return;
      this.tellAll(next);
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Say how closed this visitor's hands are, or null for none tracked (docs/plans/docent-figure.md, phase 2, slice
   * 3): four numbers in tenths and nothing else. Said on a change, ten times a second at most, again every 2 seconds
   * while either is closed, and to anyone who comes in later.
   */
  setHands(hands) {
    const next = buildHands(hands);
    if (next === this.handsWant) return;
    this.handsWant = next;
    const said = parseHands(next);
    if (handsClosedAny(said)) this.self.hands = said;
    else delete this.self.hands;
    this.sayHands();
  }
  sayHands() {
    if (this.closed || this.handsWant === this.handsSaid || this.handsWant === "hands:0000" && !this.handsSaid) return;
    const wait = HANDS_SAID.everyMs - (Date.now() - this.handsSaidAt);
    if (wait > 0) {
      this.handsSoon ??= setTimeout(() => {
        this.handsSoon = void 0;
        this.sayHands();
      }, wait);
      return;
    }
    this.handsSaid = this.handsWant;
    this.handsSaidAt = Date.now();
    this.tellAll(this.handsSaid);
    clearInterval(this.handsAgain);
    clearTimeout(this.handsAgain);
    this.handsAgain = this.handsSaid === "hands:0000" ? setTimeout(() => this.handsSaid === "hands:0000" && this.tellAll(this.handsSaid), HANDS_SAID.againMs) : setInterval(() => this.tellAll(this.handsSaid), HANDS_SAID.againMs);
  }
  /**
   * Say what this visitor wears on their head, and in which colours, or "" for nothing (protocol/17-items.md, "Worn
   * things"). The others are told its coordinate and its colours and nothing else: each fetches and checks the hat
   * for themselves, or draws none.
   */
  setWearing(item, tints = {}) {
    const next = buildWear(item, tints);
    if (next === this.worn || next === "wear:" && !this.worn) return;
    this.worn = next;
    const said = parseWear(next);
    if (said?.item) this.self.wearing = said;
    else delete this.self.wearing;
    let left = 3;
    const say = () => {
      if (this.closed || this.worn !== next) return;
      this.tellAll(next);
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Show the proofs beside the paid things this visitor holds or wears, or none (protocol/10-identity.md, "A proof's
   * form"): `<end>.<mark>.<signature>` each, as the service signed it; two at most, one held and one worn. The others
   * are told nothing more: each checks a proof against the thing, the pass and the cancelled list, or draws the thing
   * on nobody. Said a few times when one is new, and to anyone who comes in later; never otherwise. Anything not in a
   * proof's form is never said.
   */
  setProofs(proofs) {
    const next = [...new Set(proofs.filter((p) => parseProofWord(p)))].slice(0, PROOFS_SAID.kept);
    const fresh = next.filter((p) => !this.proofs.includes(p));
    if (!fresh.length && next.length === this.proofs.length) return;
    this.proofs = next;
    if (next.length) this.self.proofs = next;
    else delete this.self.proofs;
    if (!fresh.length) return;
    let left = 3;
    const say = () => {
      if (this.closed) return;
      for (const proof of fresh) if (this.proofs.includes(proof)) this.tellAll(`proof:${proof}`);
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Show an emoji on this visitor's face until they change it (the chat's `/face`), or "" to clear it. The others are
   * told the emoji and nothing else, now and as anyone comes in later. Anything that isn't one emoji is "".
   */
  setFace(emoji) {
    const next = emojiOnly(emoji)?.[0] ?? "";
    if (next === this.face) return;
    this.face = next;
    if (next) this.self.face = next;
    else delete this.self.face;
    let left = 3;
    const say = () => {
      if (this.closed || this.face !== next) return;
      this.tellAll(`face:${next}`);
      if (--left > 0) setTimeout(say, 700);
    };
    say();
  }
  /**
   * Say something of an item in play to everyone: a thing sent out, a hit, a sound, this visitor's state
   * (`buildShot`, `buildHit`, `buildDid`, `buildState` in the core). Anything that isn't one of those is not sent.
   */
  tellPlay(said) {
    if (this.closed || typeof said !== "string" || said.length > 200 || !PLAY_WORD.test(said)) return;
    if (said.startsWith("tint:")) this.tints = said;
    this.tellAll(said);
    if (!said.startsWith("did:")) setTimeout(() => !this.closed && this.tellAll(said), 90);
  }
  /**
   * Say something of the room's jukebox (NSWP-18, "A jukebox"): to everyone, or to one member by their key (a newcomer
   * told what plays). Anything that isn't a jukebox's word is not sent. Said twice, as the channel doesn't try again;
   * `once`, said once (the host's time: a copy 90 ms later would only read its round trip wrong).
   */
  tellJuke(said, to, o = {}) {
    if (this.closed || typeof said !== "string" || said.length > JUKE_SAID.longest || !JUKE_WORD.test(said)) return;
    const who = to ? (peer) => peer.member.pubkey === to : void 0;
    this.tellAll(said, who);
    if (!o.once) setTimeout(() => !this.closed && this.tellAll(said, who), 90);
  }
  /**
   * Say a value of the world's own (`val:`, room-values.ts): a word made by `valueWord`, to everyone, or to one member
   * by their key (a newcomer told what this visitor holds). Said twice to everyone, as the channel doesn't try again;
   * once to a newcomer, whose channel has just opened. Anything that isn't such a word is not sent.
   */
  tellValue(word, to) {
    if (this.closed || typeof word !== "string" || !readValueWord(word)) return;
    const who = to ? (peer) => peer.member.pubkey === to : void 0;
    this.tellAll(word, who);
    if (!to) setTimeout(() => !this.closed && this.tellAll(word), 90);
  }
  /** When this visitor joined this room (its lobby), in unix seconds, as its joining hello says. */
  get joinedSince() {
    return this.joinedAt;
  }
  setRecording(on2) {
    if (on2 === this.self.recording) return;
    this.self.recording = on2;
    clearInterval(this.recordingTimer);
    const say = () => {
      for (const peer of this.peers.values()) {
        if (!peer.open || peer.pose?.readyState !== "open") continue;
        try {
          peer.pose.send(on2 ? "rec:1" : "rec:0");
        } catch {
        }
      }
    };
    say();
    if (on2) this.recordingTimer = setInterval(say, 2e3);
    else setTimeout(say, 400);
  }
  drop(pubkey, announce) {
    const peer = this.peers.get(pubkey);
    if (!peer) return;
    this.peers.delete(pubkey);
    this.waiting.delete(pubkey);
    try {
      peer.pc.close();
    } catch {
    }
    if (announce && peer.open) this.emit("leave", peer.member);
    this.announced.delete(pubkey);
  }
  /**
   * A try at connecting to someone that failed, or never opened. A first try is made again at once, afresh, by the
   * one who makes the offer; the other answers the new offer as it comes. A later one is given up, and said
   * (`unreached`): the room tries again at the next hello.
   */
  notOpened(pubkey, peer) {
    if (this.peers.get(pubkey) !== peer || peer.open) return;
    this.drop(pubkey, false);
    if (this.closed) return;
    if (peer.attempt === 1 && shouldInitiate(this.self.pubkey, pubkey)) {
      void this.offerTo(pubkey).catch(() => this.drop(pubkey, false));
      return;
    }
    if (peer.attempt >= 2) this.emit("unreached", pubkey);
  }
  /**
   * Whether this visitor is the one who tells a newcomer that this full room is full: the member with the lowest
   * session key of those it is connected to, so a newcomer hears it once, not from everyone here.
   */
  /** Whether a "full" may still send this visitor on: in a lobby before the last, and only just joined it. */
  mayMoveOn() {
    return this.lobby !== null && this.lobby < ROOM_LIMITS.lobbies && Math.floor(Date.now() / 1e3) - this.joinedAt <= FULL_WINDOW_S;
  }
  answersForFull() {
    for (const p of this.peers.values()) if (p.open && p.member.pubkey < this.self.pubkey) return false;
    return true;
  }
  /**
   * A newcomer (`from`, who signed their joining hello at `at`) finds this room full. Who stays is who joined first,
   * then the lower key: where someone here joined after them, only a moment ago, it is that one who is told to go
   * on, and the newcomer takes their place. Otherwise the newcomer is told.
   */
  tellFull(from, at) {
    const now = Math.floor(Date.now() / 1e3);
    const later = (k, t) => t > at || t === at && k > from;
    let last = null;
    for (const p of this.peers.values()) {
      const t = this.joinedAtOf.get(p.member.pubkey);
      if (t === void 0 || now - t > FULL_WINDOW_S || !later(p.member.pubkey, t)) continue;
      if (!last || t > last.at || t === last.at && p.member.pubkey > last.pubkey) last = { pubkey: p.member.pubkey, at: t };
    }
    const go = last ? last.pubkey : from;
    this.publish(buildHello(this.topic, this.key));
    this.publish(buildSignal(this.topic, this.key, go, { t: "full" }));
    if (last) this.drop(last.pubkey, true);
  }
  /**
   * Told that this lobby is full: say goodbye to anyone here, and go to lobby `n` on the same relays, as someone
   * just joining it. The sockets stay open; only what they listen for changes.
   */
  moveOn(n) {
    const name = lobbyName(n, this.base);
    if (!name || this.closed) return;
    for (const pubkey of [...this.peers.keys()]) {
      try {
        this.publish(buildSignal(this.topic, this.key, pubkey, { t: "bye" }));
      } catch {
      }
      this.drop(pubkey, true);
    }
    this.newer.clear();
    this.attempts.clear();
    this.joinedAtOf.clear();
    this.heardHello.clear();
    this.fullBefore.clear();
    this.lobby = n;
    this.name = name;
    this.topic = roomTopic(this.world, name);
    this.joinedAt = Math.floor(Date.now() / 1e3);
    for (const ws of this.sockets.values()) {
      if (ws.readyState !== WebSocket.OPEN) continue;
      ws.send(JSON.stringify(["REQ", "room", { kinds: [ROOM_SIGNAL_KIND], "#x": [this.topic], since: Math.floor(Date.now() / 1e3) - 5 }]));
      ws.send(JSON.stringify(["EVENT", buildHello(this.topic, this.key, void 0, { first: true })]));
    }
    this.emit("status", this.status);
  }
  /**
   * Ask for TURN servers (`iceFrom`), and use them beside the room's own STUN: for connections made from now on, and,
   * when they are asked for again before they run out, for those already made (`setConfiguration`). Where none come,
   * what the room had is kept, and nothing more is asked. Asked again at four fifths of what they are good for.
   *
   * @internal Called by `room.join`; not for a world.
   */
  async askForIce() {
    if (!this.iceFrom || this.closed) return;
    const got = await askIce(this.iceFrom);
    if (this.closed) return;
    if (got) {
      const own2 = this.iceServers.filter((s) => !s.username);
      const stun = own2.length ? own2 : DEFAULT_ICE;
      this.iceServers = [...stun, ...got.servers.filter((s) => s.username)];
      for (const peer of this.peers.values()) {
        try {
          peer.pc.setConfiguration({ iceServers: this.iceServers });
        } catch {
        }
      }
    }
    clearTimeout(this.iceTimer);
    if (got) this.iceTimer = setTimeout(() => void this.askForIce(), got.ttl * 800);
  }
  sweep() {
    const now = Date.now();
    for (const [pubkey, peer] of this.peers) {
      this.markRecording(peer);
      this.markSharing(peer);
      void this.feed(peer);
      this.markTune(peer);
      void this.feedTune(peer);
      if (!peer.open && peer.attempt === 1 && now - peer.startedAt > RETRY_AT_MS && shouldInitiate(this.self.pubkey, pubkey)) this.notOpened(pubkey, peer);
      else if (!peer.open && now - peer.startedAt > CONNECT_TIMEOUT_MS) this.notOpened(pubkey, peer);
      else if (this.namedOnly && peer.open && !this.announced.has(pubkey) && now - (peer.openedAt ?? now) > NAMED_WAIT_MS) this.turnAway(pubkey);
      else if (peer.open && now - peer.lastSeen > SILENT_TIMEOUT_MS) this.drop(pubkey, true);
    }
    this.expire(Math.floor(now / 1e3));
  }
  /** Send your pose to everyone. Call 10–20 times a second, from a timer rather than the render loop. */
  /**
   * Write a few words to the room. They go straight to each member, as poses do: no relay sees them and nothing
   * keeps them. They are sent a few times over, because the channel doesn't try again, and each reader takes the
   * first. Returns "said" (and `said` fires here too, with `self`), "nothing" if there was nothing to say, or
   * "slow" if this visitor has said too much in a short while: nothing is sent then.
   */
  say(text) {
    const word = buildSay(text);
    const line = word ? parseSay(word) : null;
    if (!word || !line || this.closed) return "nothing";
    const now = Date.now();
    if (!this.words.take(line.id, now)) return "slow";
    this.tellAll(word);
    for (let i = 1; i < CHAT_LIMITS3.repeats; i++) setTimeout(() => !this.closed && this.tellAll(word), i * CHAT_LIMITS3.repeatGapMs);
    this.emit("said", this.self, { ...line, at: now });
    return "said";
  }
  sendPose(pose) {
    if (this.closed) return;
    let packet;
    for (const peer of this.peers.values()) {
      if (peer.open && peer.pose?.readyState === "open" && peer.pose.bufferedAmount < 4096) {
        packet ??= packPose(pose);
        peer.pose.send(packet);
      }
    }
  }
  /** Start or stop sending a microphone track to everyone. */
  async setMicrophone(track) {
    this.mic = track;
    await Promise.all(
      [...this.peers.values()].map(async (peer) => {
        try {
          await this.audioTransceiver(peer.pc)?.sender.replaceTrack(track);
        } catch {
        }
      })
    );
  }
  leave() {
    if (this.closed) return;
    for (const pubkey of this.peers.keys()) {
      try {
        this.publish(buildSignal(this.topic, this.key, pubkey, { t: "bye" }));
      } catch {
      }
    }
    this.closed = true;
    clearTimeout(this.iceTimer);
    clearInterval(this.screenTimer);
    clearInterval(this.watchTimer);
    clearInterval(this.tuneTimer);
    clearInterval(this.hearTimer);
    clearInterval(this.handsAgain);
    clearTimeout(this.handsSoon);
    for (const t of this.timers) clearInterval(t);
    removeEventListener("pagehide", this.onPageHide);
    for (const pubkey of [...this.peers.keys()]) this.drop(pubkey, true);
    for (const ws of this.sockets.values()) {
      try {
        ws.close();
      } catch {
      }
    }
    this.sockets.clear();
    this.setStatus("closed");
  }
};
async function prepareRoom(opts) {
  if (typeof RTCPeerConnection === "undefined") throw new Error("nswp-sdk: this browser has no WebRTC support");
  const session2 = new RoomSession(opts);
  await session2.askForIce();
  return session2;
}

// packages/sdk/src/index.ts
import { guestName as guestName2 } from "@nswp/core";

// packages/sdk/src/bring.ts
import { readBrought } from "@nswp/core";

// packages/sdk/src/door-card.ts
import { hasEventShape as hasEventShape2 } from "@nswp/core";
var DOOR_CARD = {
  /** The title's most characters: a door's sign. */
  title: 60,
  /** The summary's most characters. */
  summary: 280,
  /** The most the card's JSON may be with its announcement in; past it the announcement is left out. */
  bytes: 12 * 1024
};

// packages/sdk/src/index.ts
var RETURN_KEY = "nswp:return-airlock";
var SIGNER_KEY = "nswp:signer";
var MAIN_KEY = "nswp:main-place";
var LOOK_KEY = "nswp:look";
var AVATAR_KEY = "nswp:avatar";
var lookWatchers = /* @__PURE__ */ new Set();
function seenAs(look, avatar) {
  let was = null;
  let wasAvatar = null;
  try {
    was = session()?.getItem(LOOK_KEY) ?? null;
    wasAvatar = session()?.getItem(AVATAR_KEY) ?? null;
    if (look) session()?.setItem(LOOK_KEY, look);
    else session()?.removeItem(LOOK_KEY);
    if (look && avatar) session()?.setItem(AVATAR_KEY, avatar);
    else session()?.removeItem(AVATAR_KEY);
  } catch {
  }
  if (was === (look || null) && wasAvatar === (look && avatar ? avatar : null)) return;
  for (const fn of [...lookWatchers]) {
    try {
      fn();
    } catch (err) {
      console.error("nswp-sdk look watcher failed", err);
    }
  }
}
function waitForClientLook(held) {
  let decided = false;
  const late = held ? setTimeout(() => {
    if (decided) return;
    decided = true;
    seenAs(held.look, held.avatar);
  }, CLIENT_WORD_MS) : void 0;
  onClientHas((word, origin) => {
    if (word.said && clientBelieved(origin)) {
      decided = true;
      clearTimeout(late);
      return seenAs(word.look, word.avatar);
    }
    if (!decided && held) {
      decided = true;
      clearTimeout(late);
      seenAs(held.look, held.avatar);
    }
  });
}
var PASS_KEY = "nswp:pass";
var HOME_KEY = "nswp:at-home";
var defaultAirlock;
var defaultSigner;
var defaultMain;
var trustedClients = [];
var cached;
var signerRetry = "reload";
function namedHere(address) {
  if (!address) return false;
  let site;
  try {
    site = new URL(address).origin;
  } catch {
    return false;
  }
  const own2 = [defaultSigner, defaultAirlock].flatMap((a) => {
    try {
      return a ? [new URL(a).origin] : [];
    } catch {
      return [];
    }
  });
  return [...own2, ...trustedClients].includes(site);
}
function clientBelieved(origin) {
  if (!origin) return false;
  return namedHere(origin) || /^https?:\/\//.test(origin) && typeof location !== "undefined" && origin === location.origin;
}
function session() {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}
var arrival = {
  /**
   * Read the arrival context once, then remove it from the URL so it doesn't
   * linger in history or reach third-party scripts. Call this before loading
   * any third-party code. Later calls return the same result.
   */
  read() {
    if (cached) return cached;
    try {
      document.documentElement.dataset.nswpKit = KIT_VERSION;
    } catch {
    }
    void localMap();
    const raw = arrivalParam(location.hash);
    if (!raw) {
      cached = { context: null, warnings: [] };
      arriveAs(void 0);
      if (framed()) waitForClientLook(null);
      return cached;
    }
    history.replaceState(history.state, "", `${location.pathname}${location.search}${stripArrivalParam(location.hash)}`);
    const r = decodeArrival(raw);
    cached = r.ok ? { context: r.value, warnings: r.warnings } : { context: null, warnings: [...r.errors, ...r.warnings] };
    arriveAs(cached.context?.form);
    arriveWith(cached.context?.settings);
    resumeFullscreen();
    try {
      if (cached.context?.home) session()?.setItem(HOME_KEY, "1");
      else if (cached.context) session()?.removeItem(HOME_KEY);
    } catch {
    }
    if (cached.context?.airlock) {
      try {
        session()?.setItem(RETURN_KEY, cached.context.airlock);
      } catch {
      }
    }
    if (cached.context) {
      try {
        if (cached.context.main) session()?.setItem(MAIN_KEY, JSON.stringify(cached.context.main));
        else session()?.removeItem(MAIN_KEY);
        if (cached.context.signer) session()?.setItem(SIGNER_KEY, cached.context.signer);
        else session()?.removeItem(SIGNER_KEY);
      } catch {
      }
    }
    const viaAirlock = cached.context?.airlock ? { look: cached.context.look, avatar: cached.context.avatar } : null;
    if (framed()) waitForClientLook(viaAirlock);
    else if (viaAirlock) seenAs(viaAirlock.look, viaAirlock.avatar);
    if (cached.context) {
      try {
        const { pass, sessionKey, device } = cached.context;
        if (pass && sessionKey && verifyRoomPass2(pass, { origin: location.origin, ...device ? { device } : {} }).ok) session()?.setItem(PASS_KEY, JSON.stringify({ pass, sessionKey, ...device ? { device } : {} }));
        else session()?.removeItem(PASS_KEY);
      } catch {
      }
    }
    return cached;
  },
  /**
   * The look this visitor arrived wearing, in its inline form (spec §4.2), or
   * undefined if they came plain. Hand it to a room so others see them as
   * they chose to be seen. Kept for this tab's session only.
   */
  look() {
    try {
      return session()?.getItem(LOOK_KEY) ?? void 0;
    } catch {
      return void 0;
    }
  },
  /**
   * Be told when how this visitor is seen changes after the page came up (`look`, `avatar`): their client's first word,
   * under a client, said after the page had begun (protocol/05-looks.md, "Your look goes with you"). Returns how to
   * stop. Whoever draws them, or told a room how they look, says it again.
   */
  onLook(fn) {
    lookWatchers.add(fn);
    return () => void lookWatchers.delete(fn);
  },
  /**
   * Their look note (kind 37301), as the arrival named it (an `naddr`), where they came as themselves with one: it
   * may name a model of their own (protocol/05-looks.md). Undefined if they came plain or have none. Kept for this
   * tab's session only. It counts only if its author is the key their pass names: `ownLookNote` checks that.
   */
  avatar() {
    try {
      return session()?.getItem(AVATAR_KEY) ?? void 0;
    } catch {
      return void 0;
    }
  },
  /**
   * Who this visitor chose to be here, if they came by name
   * (protocol/10-identity.md): their public key, the name on their pass, and
   * the pass and session key to hand to a room. Checked against this site and
   * the clock each time; undefined for a guest, and once the pass has run out.
   * The world never sees their own key, only this throwaway one. Where a headset's own key made the pass,
   * `device` is the grant behind it (protocol/10-identity.md, "A device's own key"), to hand to a room with it,
   * and `pubkey` is still the identity's.
   */
  identity() {
    try {
      const kept = JSON.parse(session()?.getItem(PASS_KEY) ?? "null");
      if (!kept?.pass || typeof kept.sessionKey !== "string") return void 0;
      const out = kept.device ? devicesOut().known(kept.device.pubkey) : void 0;
      const checked = verifyRoomPass2(kept.pass, { origin: location.origin, ...kept.device ? { device: kept.device } : {}, ...out ? { devicesOut: out } : {} });
      if (!checked.ok) {
        session()?.removeItem(PASS_KEY);
        return void 0;
      }
      const { pubkey, name, picture, about } = checked.value;
      return { pubkey, name, ...picture ? { picture } : {}, ...about ? { about } : {}, pass: kept.pass, sessionKey: kept.sessionKey, ...kept.device && checked.value.device ? { device: kept.device } : {} };
    } catch {
      return void 0;
    }
  },
  /**
   * Keep a pass made for this site after arriving: the one the visitor's signer made when they signed in here
   * (protocol/10-identity.md, "A pass from the signer"), with the grant behind it where a headset's own key made it.
   * It is checked as an arrival's is, and kept the same way, for this tab. False if it doesn't check out.
   */
  keepIdentity(pass, sessionKey, device) {
    try {
      if (!/^[0-9a-f]{64}$/.test(sessionKey) || !verifyRoomPass2(pass, { origin: location.origin, ...device ? { device } : {} }).ok) return false;
      session()?.setItem(PASS_KEY, JSON.stringify({ pass, sessionKey, ...device ? { device } : {} }));
      return true;
    } catch {
      return false;
    }
  },
  /** The Airlock this visitor came from, for this tab's session only. */
  /**
   * Whether this world is where the visitor starts: their own client brought
   * them home (NSWP-07). Remembered for the tab, so a refresh at home is
   * still at home. From here the way home leads nowhere new.
   */
  atHome() {
    try {
      return session()?.getItem(HOME_KEY) === "1";
    } catch {
      return false;
    }
  },
  /**
   * Where the visitor's signer is. Their client's word first. A client that
   * brought them and named none keeps its own beside its Airlock
   * (protocol/10-identity.md, "Signing from a world"): undefined. And for
   * someone no client brought, who opened this world's address themselves,
   * the one this world offers (`configure({ defaultSigner })`), so that
   * signing in is the same however they came ("One sign-in").
   */
  signer() {
    try {
      const named = session()?.getItem(SIGNER_KEY);
      if (named && namedHere(named)) return named;
      const back = session()?.getItem(RETURN_KEY);
      if (!named && back && namedHere(back)) return void 0;
    } catch {
    }
    return defaultSigner;
  },
  /**
   * The visitor's client's main place, the first row of the Travel tab: as their client's arrival said it, kept for
   * this tab. A client that brought them and named none has none here. Someone no client brought is offered this
   * world's home client's (`configure({ defaultMain })`).
   */
  mainPlace() {
    try {
      const kept = session()?.getItem(MAIN_KEY);
      const back = session()?.getItem(RETURN_KEY) ?? void 0;
      if (kept && back && namedHere(back)) {
        const main = readMainPlace(JSON.parse(kept), back);
        if (main) return main;
      }
      if (back) return void 0;
    } catch {
    }
    return defaultMain;
  },
  returnAirlock() {
    try {
      return session()?.getItem(RETURN_KEY) ?? void 0;
    } catch {
      return void 0;
    }
  }
};
var carried = (opts, immersive) => ({
  ...opts.ask ? { ask: true } : {},
  immersive,
  ...opts.joined ? { joined: true, ...opts.mic ? { mic: true } : {} } : {},
  ...opts.blocked?.length ? { blocked: opts.blocked } : {},
  ...opts.moving === "intense" ? { moving: "intense" } : {},
  form: opts.form ?? currentForm(),
  // Their settings as they are now, so the next place needn't be set up again.
  settings: currentSettings()
});
var GO_UNANSWERED_S = 10;
var noteDoor = (how) => {
  const began = performance.now();
  let told = false;
  return (result) => {
    if (told) return;
    told = true;
    const word = result === "dealt" ? "stayed" : result === "refused" ? "failed" : result;
    noteWorld("door", { ...how ? { how } : {}, result: word, ms: performance.now() - began });
  };
};
var listenForStaying = (answer, stayed, session2, saysWhy, went) => {
  let over = false;
  let timer;
  const stop = () => {
    over = true;
    if (timer !== void 0) clearInterval(timer);
    removeEventListener("pagehide", gone);
  };
  const no = saysWhy ? "dealt" : "refused";
  const once = (why) => {
    if (over) return;
    stop();
    stayed(why);
  };
  const gone = () => {
    if (!over) went();
    stop();
  };
  addEventListener("pagehide", gone);
  if (answer === false) {
    once(no);
    return;
  }
  if (answer && typeof answer.then === "function") {
    answer.then(
      (opened) => opened === false && once(no),
      (error) => once(whyStayed(error))
    );
    return;
  }
  let inSession = session2;
  inSession?.addEventListener("end", () => inSession = null, { once: true });
  let seen = 0;
  const STEP = 250;
  timer = setInterval(() => {
    if (document.visibilityState === "visible" && (!inSession || inSession.visibilityState === "visible")) seen += STEP;
    if (seen >= GO_UNANSWERED_S * 1e3) once("unanswered");
  }, STEP);
};
var lastWayOut = null;
var leaveFor = (to, stayed, went = () => {
}) => {
  lastWayOut?.();
  if (typeof addEventListener !== "function" || typeof document === "undefined") return leavingOnPurpose(), location.assign(to);
  let over = false;
  let seen = 0;
  const STEP = 250;
  const navigation = globalThis.navigation;
  const stop = () => {
    over = true;
    if (lastWayOut === stop) lastWayOut = null;
    clearInterval(timer);
    removeEventListener("pagehide", gone);
    navigation?.removeEventListener?.("navigate", hear);
  };
  const still = () => {
    if (over) return;
    stop();
    sayLeaving(false);
    stayed("unanswered");
  };
  const gone = () => {
    if (over) return;
    stop();
    went();
  };
  const hear = (e) => {
    const { destination, signal } = e;
    if (destination?.url !== new URL(to, location.href).href) return;
    navigation?.removeEventListener("navigate", hear);
    signal?.addEventListener("abort", () => setTimeout(still, STEP), { once: true });
  };
  const timer = setInterval(() => {
    if (document.visibilityState === "visible") seen += STEP;
    if (seen >= GO_UNANSWERED_S * 1e3) still();
  }, STEP);
  lastWayOut = stop;
  addEventListener("pagehide", gone);
  navigation?.addEventListener?.("navigate", hear);
  leavingOnPurpose();
  sayLeaving(true);
  location.assign(to);
};
var leaveNoted = (how, way, opts) => {
  const note = noteDoor(how);
  leaveFor(way, (why) => (note(why), opts.stayed?.(why)), () => note("went"));
};
var portal = {
  /** Which Airlock `go()` would use right now, or null for the built-in screen. */
  airlockFor(opts = {}) {
    return opts.airlock ?? arrival.returnAirlock() ?? defaultAirlock ?? null;
  },
  async go(dest, opts = {}) {
    if (!dest.naddr && !dest.url) throw new Error("nswp-sdk: portal destination needs an naddr or a url");
    if (dest.url) {
      const chk = checkDestination2(dest.url);
      if (!chk.ok) throw new Error(`nswp-sdk: refusing portal destination (${chk.error.code})`);
    }
    const immersive = opts.immersive ?? !!opts.xrSession;
    const lastWords = sendLastWords();
    const browser = window.nswp;
    const note = noteDoor(opts.ask ? "link" : void 0);
    const stay = (why) => {
      note(why);
      opts.stayed?.(why);
    };
    if (typeof browser?.navigate === "function") {
      const handed = carried(opts, immersive);
      await new Promise((done) => setTimeout(done, 0));
      let answer;
      try {
        answer = opts.card ? browser.navigate(dest, handed, opts.card) : browser.navigate(dest, handed);
      } catch (error) {
        answer = Promise.reject(error);
        answer.catch(() => {
        });
      }
      let saysWhy = false;
      try {
        saysWhy = browser.can?.("navigateReason") === true;
      } catch {
      }
      listenForStaying(answer, stay, opts.xrSession ?? null, saysWhy, () => note("went"));
      if (answer === void 0) opts.unanswered?.();
      return;
    }
    if (opts.xrSession) {
      try {
        await opts.xrSession.end();
      } catch {
      }
    }
    const airlock = portal.airlockFor(opts);
    if (airlock) {
      const to = await toLocal(buildAirlockUrl(airlock, dest, carried(opts, immersive)));
      if (lastWords) await lastWords;
      leaveFor(to, stay, () => note("went"));
      return;
    }
    showFallback(dest, stay);
  },
  /**
   * Take the visitor back to their own client's start place (spec §6.3): the
   * Airlock they came through, opened with no destination. Returns false, and
   * does nothing, when there is no Airlock to go back to.
   */
  async home(opts = {}) {
    const airlock = portal.airlockFor(opts);
    if (!airlock) return false;
    const immersive = opts.immersive ?? !!opts.xrSession;
    if (opts.xrSession) {
      try {
        await opts.xrSession.end();
      } catch {
      }
    }
    const way = await toLocal(buildWayUrl(airlock, carried(opts, immersive)));
    await sendLastWords();
    leaveNoted("home", way, opts);
    return true;
  },
  /**
   * To the visitor's client's main place (`arrival.mainPlace()`), the same way as `home`: a headset session ended
   * first, and what they carry (their settings, that they were in a headset) said to it. False where there is none.
   */
  async main(opts = {}) {
    const main = arrival.mainPlace();
    if (!main) return false;
    const immersive = opts.immersive ?? !!opts.xrSession;
    if (opts.xrSession) {
      try {
        await opts.xrSession.end();
      } catch {
      }
    }
    const way = await toLocal(buildWayUrl(main.url, carried(opts, immersive)));
    await sendLastWords();
    leaveNoted("main", way, opts);
    return true;
  },
  /**
   * This world's own door: the announcement its manifest lists for this page,
   * and its address. It is what sends a visitor back here through their own
   * client, which checks it like any other door. With no manifest, or none
   * that names this page, the door is the address alone.
   */
  async here() {
    const url = await fromLocal(new URL(location.pathname, location.origin).href);
    try {
      const res = await fetch(WELL_KNOWN_PATH, { signal: AbortSignal.timeout(2500), credentials: "omit" });
      const parsed = res.ok ? parseManifest(await res.json()) : null;
      if (parsed?.ok) return doorFor(parsed.value, url);
    } catch {
    }
    return { url };
  },
  /**
   * The visitor asked to say who they are: to sign in, switch to another
   * profile, or go on as a guest. A world never asks that itself
   * (protocol/09-what-a-world-owes.md), so this leaves for their own client
   * with a door back here and the request (`who=1`). Their client asks them
   * in its own way and brings them back, by name if they chose that
   * (protocol/10-identity.md, "Signing in from inside a world"). Returns
   * false, and does nothing, when they came through no client.
   */
  async signIn(opts = {}) {
    return portal.ask("identity", opts);
  },
  /**
   * The visitor asked to change how they look. A look is theirs, kept by
   * their own client, and a world never edits one or sends one back: a look
   * a world could write would be a mark it could follow them by
   * (protocol/05-looks.md). So, like signing in, this leaves for their own
   * client with a door back here (`who=look`). Returns false, and does
   * nothing, when they came through no client.
   */
  async changeLook(opts = {}) {
    return portal.ask("look", opts);
  },
  /**
   * To the visitor's own client for something that is theirs, and back here: only a client on a site this page names
   * (`namedHere`), since who they are and how they look are offered only where the page names it
   * (protocol/03-arrival.md, "What a page believes of an arrival"). False, and nothing done, for any other. Any Airlock
   * may still be their way home.
   */
  async ask(what, opts = {}) {
    const airlock = portal.airlockFor(opts);
    if (!airlock || !opts.airlock && !namedHere(airlock)) return false;
    const immersive = opts.immersive ?? !!opts.xrSession;
    const item = cached?.context?.item;
    const here = { ...await portal.here(), ...item ? { item } : {} };
    if (opts.xrSession) {
      try {
        await opts.xrSession.end();
      } catch {
      }
    }
    const to = await toLocal(buildAirlockUrl(airlock, here, { ...carried(opts, immersive), who: what === "identity" ? true : what }));
    await sendLastWords();
    leaveFor(to, (why) => opts.stayed?.(why));
    return true;
  },
  /**
   * Take the visitor to their doors: their client's own place for them. For
   * most visitors that is where home is too. It is a different place for one
   * whose home is a world of their own, and a world that can be a home
   * offers this wherever it offers the way home (protocol/07-homes.md).
   */
  async doors(opts = {}) {
    const airlock = portal.airlockFor(opts);
    if (!airlock) return false;
    const immersive = opts.immersive ?? !!opts.xrSession;
    if (opts.xrSession) {
      try {
        await opts.xrSession.end();
      } catch {
      }
    }
    const doors = await toLocal(buildWayUrl(airlock, { ...carried(opts, immersive), doors: true }));
    await sendLastWords();
    leaveFor(doors, (why) => opts.stayed?.(why));
    return true;
  }
};
function showFallback(dest, stayed) {
  const chk = dest.url ? checkDestination2(dest.url) : null;
  const host = document.createElement("div");
  host.setAttribute("role", "dialog");
  host.setAttribute("aria-modal", "true");
  host.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:grid;place-items:center;background:rgba(0,0,0,.72);font:16px/1.4 system-ui,sans-serif;color:#fff";
  const card = document.createElement("div");
  card.style.cssText = "background:#16181d;border:1px solid #333;border-radius:12px;padding:24px;max-width:min(92vw,480px)";
  const h = document.createElement("p");
  h.textContent = "This portal leads to:";
  h.style.margin = "0 0 8px";
  const where = document.createElement("p");
  where.style.cssText = "margin:0 0 16px;font-size:1.6em;word-break:break-all";
  if (chk?.ok) {
    const pre = document.createElement("span");
    pre.textContent = chk.value.hostPrefix;
    pre.style.opacity = "0.6";
    const dom = document.createElement("strong");
    dom.textContent = chk.value.registrableDomain ?? chk.value.hostname;
    where.append(pre, dom);
  } else where.textContent = "A world this page can't look up without an Airlock.";
  const row = document.createElement("div");
  row.style.cssText = "display:flex;gap:12px;justify-content:flex-end";
  const cancel = document.createElement("button");
  cancel.textContent = "Stay here";
  const go = document.createElement("button");
  go.textContent = "Continue";
  for (const b of [cancel, go]) b.style.cssText = "font:inherit;padding:10px 18px;border-radius:8px;border:1px solid #555;background:#23262d;color:#fff;cursor:pointer";
  go.style.background = "#2f6df6";
  go.disabled = !chk?.ok;
  let cancelled = false;
  cancel.onclick = () => {
    cancelled = true;
    cancel.onclick = null;
    host.remove();
    stayed?.("dealt");
  };
  go.onclick = () => {
    if (!chk?.ok || go.disabled || cancelled) return;
    go.disabled = true;
    void toLocal(buildArrivalUrl(chk.value.url, { ...dest.entryPoint ? { entry: dest.entryPoint } : {}, ...dest.item ? { item: dest.item } : {} })).then((to) => {
      if (cancelled) return;
      leaveFor(to, () => go.disabled = false);
    }).catch(() => {
      go.disabled = false;
    });
  };
  row.append(cancel, go);
  card.append(h, where, row);
  host.append(card);
  document.body.append(host);
  go.focus();
}

// packages/sdk/src/picture.ts
import { cleanPicture } from "@nswp/core";
var PICTURES_KEY = "nswp:pictures";
var PICTURE_LIMITS = { bytes: 3e6, size: 128, waitMs: 9e3 };
var shown2 = null;
var watchers4 = /* @__PURE__ */ new Set();
function showsPictures() {
  if (shown2 !== null) return shown2;
  const came = arrivedSettings().pictures;
  let kept = null;
  try {
    kept = localStorage.getItem(PICTURES_KEY);
  } catch {
  }
  shown2 = came ?? kept !== "0";
  if (came !== void 0) keep4(shown2);
  reportSettings("pictures", () => ({ pictures: showsPictures() }), (now) => void (now.pictures !== void 0 && now.pictures !== shown2 && setShowsPictures(now.pictures)));
  return shown2;
}
var keep4 = (on2) => {
  try {
    if (on2) localStorage.removeItem(PICTURES_KEY);
    else localStorage.setItem(PICTURES_KEY, "0");
  } catch {
  }
};
function setShowsPictures(on2) {
  showsPictures();
  shown2 = on2;
  keep4(on2);
  for (const w of watchers4) w();
}
function onPicturesChange(cb) {
  watchers4.add(cb);
  return () => void watchers4.delete(cb);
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

export {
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
  SHEET_LOOK,
  alpha,
  lengths,
  FAINT_KEY,
  scrollMore,
  litProgress,
  CLICKED_MEANINGS,
  MEAN_REACH,
  MEANT_THINGS_MOST,
  walkOnAlt,
  crouchOnCtrl,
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
  NO_ANSWER_HOLD,
  createNoAnswer,
  learnFrom,
  relaysWell,
  sendWell,
  askWell,
  askSoon,
  relaysOf,
  askOwn,
  relayBackup,
  foundRelays,
  queryBacked,
  publishBacked,
  surelyNone,
  devicesOut,
  takeNotes,
  noteWorld,
  stayedLine,
  mayFetchUnasked,
  bytesToHex,
  sha256,
  ownHostsOnly,
  setOwnHostsOnly,
  onFileHostsChange,
  fileFaultLine,
  fetchByHashSaying,
  fetchAtByHash,
  VALUE_EVERY_MS,
  VALUE_MEMBERS,
  valueName,
  valueJson,
  valueWord,
  prepareRoom,
  LEAD_HAND,
  createLeadHand,
  signerRetry,
  namedHere,
  clientBelieved,
  arrival,
  portal,
  PICTURES_KEY,
  PICTURE_LIMITS,
  showsPictures,
  setShowsPictures,
  onPicturesChange,
  loadPicture,
  loadPictureDots
};
