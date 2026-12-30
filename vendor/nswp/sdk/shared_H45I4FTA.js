import {
  markComingBack,
  stayedAfterAll
} from "./shared_CJDMDG76.js";
import {
  CHECKING_PAID,
  NOT_PAID,
  NOT_PAID_SOON,
  NO_RECEIPT_YET,
  ROW_GUARD_MS,
  VR_ASKS_TAB,
  arrival,
  askAnswerFirst,
  askOwn,
  askSoon,
  askWell,
  askWindowHeld,
  askWindowOpened,
  askedName,
  closedWord,
  controlsOf,
  createNoAnswer,
  namedHere,
  paymentClosed,
  portal,
  relaysOf,
  sendWell,
  showsPictures,
  signerRetry,
  surelyNone
} from "./shared_DTEHATQB.js";
import {
  askClientForSignIn,
  beforeLeaving,
  clientPanelOpen,
  clientSignsInAt,
  copiedRefused,
  leavingOnPurpose,
  onClientScreen,
  onClientSignIn
} from "./shared_KC445JCP.js";

// packages/sdk/src/in-vr.ts
var vrNow = () => false;
var sayWhetherInVr = (fn) => void (vrNow = fn);
var pageInVr = () => vrNow();
function windowsShownInVr() {
  try {
    return globalThis.nswp?.can?.("windows") === true;
  } catch {
    return false;
  }
}

// packages/sdk/src/window-gone.ts
var LOOK_EVERY_MS = 400;
var NOT_BEFORE_MS = 1e3;
var lastShown = null;
var askWindowShown = (win) => void (lastShown = win);
var askWindow = () => lastShown;
function watchWindowGone(win, gone) {
  const from = Date.now();
  let seenOpen = !win.closed;
  const look = setInterval(() => {
    if (!win.closed) seenOpen = true;
    else if (seenOpen && Date.now() - from >= NOT_BEFORE_MS) {
      clearInterval(look);
      gone();
    }
  }, LOOK_EVERY_MS);
  return () => clearInterval(look);
}

// packages/sdk/src/ui/vr-aside.ts
var VR_ASIDE = ["sign-in", "phone", "secure", "wallet", "files", "buy", "allow", "file"];
var hosts = /* @__PURE__ */ new WeakMap();
function hostVrAside(controls, host) {
  hosts.set(controlsOf(controls), host);
  sayWhetherInVr(() => host.presenting());
}
var VR_ASIDE_SAYS = {
  // BitLogin's sign-in, as a desk gets it, on this device: its panel over the world where the client draws one
  // (BitPortal), else its window. The line says neither: what they see is BitLogin, to sign in (2026-12-16).
  "sign-in": "Taking you out of VR to sign in with BitLogin. Press Back into VR when you're done.",
  // BitLogin's /headset/ page, pairing a phone (`signInFromPhone`, `createFromPhone`): the visitor finishes on the phone.
  phone: "Taking you out of VR to finish on your phone. You'll come back signed in: press Back into VR.",
  secure: "Taking you out of VR to secure your account on BitLogin's page. Press Back into VR when you're done.",
  wallet: "Taking you out of VR to BitLogin's page for your account. Press Back into VR when you're done.",
  files: "Taking you out of VR to your files on BitLogin's page. Press Back into VR when you're done.",
  buy: "Taking you out of VR to say yes to paying, on BitLogin's page. Press Back into VR when you're done.",
  allow: "Taking you out of VR to answer BitLogin about this world. Press Back into VR when you're done.",
  file: "Taking you out of VR to choose a file on this device. Press Back into VR when you're done."
};
var VR_WINDOW_SAYS = {
  "sign-in": "BitLogin is open, here in VR. Sign in there, and you stay where you are.",
  phone: "BitLogin's page is open, here in VR. Finish on your phone, then press Back into VR on it.",
  secure: "BitLogin's page is open, here in VR, to secure your account.",
  wallet: "BitLogin's page for your account is open, here in VR. Close it when you're done.",
  files: "Your files on BitLogin's page are open, here in VR. Close it when you're done.",
  buy: "BitLogin's page is open, here in VR, to say yes to paying.",
  allow: "BitLogin's page is open, here in VR, to answer about this world."
};
var VR_ASIDE_HOLD = { firstMs: 2500, laterMs: 1500 };
var TOLD_KEY = "nswp:vr-aside-told";
var toldBefore = () => {
  try {
    if (globalThis.localStorage?.getItem(TOLD_KEY)) return true;
    globalThis.localStorage?.setItem(TOLD_KEY, "1");
  } catch {
  }
  return false;
};
var OUTSIDE_END_LOOK_MS = 500;
var backAfterOutsideEnd = (host, gone) => {
  let offered = false;
  const offer = () => {
    if (offered) return;
    offered = true;
    host.back(gone);
  };
  const look = setInterval(() => {
    if (host.presenting()) return;
    clearInterval(look);
    offer();
  }, OUTSIDE_END_LOOK_MS);
  void gone.then(
    () => {
      clearInterval(look);
      if (!host.presenting()) offer();
    },
    () => clearInterval(look)
  );
};
var leaving = /* @__PURE__ */ new WeakMap();
function outOfVr(controls, open, why) {
  if (!VR_ASIDE.includes(why)) throw new Error(`outOfVr: ${why} is not one of VR_ASIDE`);
  const host = hosts.get(controlsOf(controls));
  if (!host || !host.presenting()) return open();
  const already = leaving.get(controlsOf(controls));
  if (already) return already;
  if (why !== "file" && windowsShownInVr()) {
    const opened = open();
    if (opened.shown) {
      setTimeout(() => controls.say(VR_WINDOW_SAYS[why]), 0);
      backAfterOutsideEnd(host, opened.gone);
      return opened;
    }
    setTimeout(() => controls.say(VR_ASIDE_SAYS[why]), 0);
    void host.end().then(() => host.openFromHere(open));
    return opened;
  }
  const hold = toldBefore() ? VR_ASIDE_HOLD.laterMs : VR_ASIDE_HOLD.firstMs;
  let gone = () => {
  };
  const going2 = { shown: true, gone: new Promise((done) => gone = done) };
  leaving.set(controlsOf(controls), going2);
  setTimeout(() => controls.say(VR_ASIDE_SAYS[why]), 0);
  setTimeout(() => {
    leaving.delete(controlsOf(controls));
    const opened = open();
    void opened.gone.then(gone, gone);
    void (host.presenting() ? host.end() : Promise.resolve()).then(() => opened.shown ? host.back(opened.gone) : host.openFromHere(open));
  }, hold);
  return going2;
}
function whenWindowGone(win) {
  if (!win) return Promise.resolve();
  return new Promise((done) => {
    const look = setInterval(() => {
      if (!win.closed) return;
      clearInterval(look);
      done();
    }, 400);
  });
}
function whenScreenGone(panel) {
  return new Promise((done) => {
    if (panel) {
      let seen = false;
      const finish = () => {
        stop2();
        clearTimeout(cap);
        done();
      };
      const stop2 = onClientSignIn((open) => {
        if (open) seen = true;
        else if (seen) finish();
      });
      const cap = setTimeout(finish, 6e5);
      return;
    }
    const win = askWindow();
    const stop = win && watchWindowGone(win, () => back());
    const back = () => {
      stop?.();
      removeEventListener("focus", back);
      done();
    };
    setTimeout(() => addEventListener("focus", back), 300);
  });
}

// packages/sdk/src/profiles.ts
import { cleanAbout, cleanName, cleanPicture, DEFAULT_RELAYS, isHex64, queryRelays, verifyEvent } from "@nswp/core";
var KEY = "nswp:profiles";
var MOST = 400;
var FRESH_MS = 24 * 3600 * 1e3;
var AT_ONCE = 60;
function readProfile(event) {
  let meta = {};
  try {
    const parsed = JSON.parse(event.content);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) meta = parsed;
  } catch {
  }
  let name = "";
  for (const v of [meta.display_name, meta.displayName, meta.name]) {
    if (!name && typeof v === "string") name = cleanName(v);
  }
  return { name, picture: cleanPicture(meta.picture), about: cleanAbout(meta.about), at: event.created_at };
}
function createProfiles(opts = {}) {
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays;
  const store = (() => {
    if (opts.storage !== void 0) return opts.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  })();
  const watchers = /* @__PURE__ */ new Set();
  const noAnswer = createNoAnswer(now);
  let kept2 = null;
  const all = () => {
    if (kept2) return kept2;
    kept2 = {};
    try {
      const read = JSON.parse(store?.getItem(KEY) ?? "{}");
      if (read && typeof read === "object" && !Array.isArray(read)) {
        for (const [k, v] of Object.entries(read)) {
          if (!isHex64(k) || !v || typeof v !== "object") continue;
          kept2[k] = { name: cleanName(typeof v.name === "string" ? v.name : ""), picture: cleanPicture(v.picture), about: cleanAbout(v.about), at: typeof v.at === "number" ? v.at : 0, asked: typeof v.asked === "number" ? v.asked : 0 };
        }
      }
    } catch {
    }
    return kept2;
  };
  const save = () => {
    const entries = Object.entries(all());
    if (entries.length > MOST) kept2 = Object.fromEntries(entries.sort((a, b) => b[1].asked - a[1].asked).slice(0, MOST));
    try {
      store?.setItem(KEY, JSON.stringify(kept2));
    } catch {
    }
  };
  return {
    get: (pubkey) => all()[pubkey] ?? null,
    async fetch(pubkeys, o = {}) {
      const book = all();
      const wanted = [...new Set(pubkeys)].filter((k) => isHex64(k) && !noAnswer.asking(k) && (o.fresh || now() - (book[k]?.asked ?? 0) > FRESH_MS && !noAnswer.held(k))).slice(0, AT_ONCE);
      if (wanted.length === 0) return;
      for (const k of wanted) noAnswer.ask(k);
      await askSoon({ kinds: [0], authors: wanted, limit: wanted.length * 2 }, { own: [], usual: opts.relays ?? DEFAULT_RELAYS, query, timeoutMs: 4e3, now }, (got, whole) => {
        const answered = !!got && Object.values(got.relays).some((said) => said === "eose");
        let changed = false;
        for (const e of got?.events ?? []) {
          if (e.kind !== 0 || !wanted.includes(e.pubkey) || !verifyEvent(e)) continue;
          const had = book[e.pubkey];
          if (had && had.at >= e.created_at) continue;
          book[e.pubkey] = { ...readProfile(e), asked: now() };
          changed = true;
        }
        if (whole) for (const k of wanted) {
          if (answered) {
            book[k] = { ...book[k] ?? { name: "", picture: "", about: "", at: 0 }, asked: now() };
            noAnswer.forget(k);
          } else noAnswer.noAnswer(k);
        }
        save();
        if (changed) for (const fn of watchers) fn();
      });
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    }
  };
}

// packages/sdk/src/ui/row-here.ts
function rowHere(controls, as, still) {
  const rows = controlsOf(controls).rowsNow;
  if (rows) return rows.here(as, still);
  const both = (words, small = "") => [words, small].filter(Boolean).join(" ");
  return { working: (words) => words, done: (words, said = words) => said, no: (words) => words, failed: (small, _again, said) => said ?? both("That didn't work.", small), unknown: (small, _look, said) => said ?? both("We don't know yet.", small), clear: () => {
  } };
}
function sayOfWindow(controls, words) {
  if (!controlsOf(controls).rowsNow?.asks()) controls.say(words);
}

// packages/sdk/src/ui/sign-in-here.ts
var offers = /* @__PURE__ */ new WeakMap();
function offerSignIn(controls, offer) {
  offers.set(controlsOf(controls), offer);
}
function signInHere(controls, section) {
  const offer = () => offers.get(controlsOf(controls));
  return {
    id: `sign-in-${section}`,
    section,
    icon: "key",
    tone: "primary",
    label: () => offer()?.guest() ? "Secure this account" : offer()?.label() ?? "Sign in",
    short: () => offer()?.guest() ? "Secure" : "Sign in",
    hidden: () => !offer()?.wanted(),
    act: () => {
      forgetWish(controls);
      if (offer()?.guest()) offer()?.secure();
      else offer()?.press();
    }
  };
}
var SIGN_IN_WISH_MS = 3e5;
var wishes = /* @__PURE__ */ new WeakMap();
var carriedOutAt = /* @__PURE__ */ new WeakMap();
var pageVisit = 0;
var leavingHeard = false;
function wishOnceSignedIn(controls, wish) {
  if (!leavingHeard && typeof addEventListener === "function") {
    leavingHeard = true;
    addEventListener("pagehide", () => void pageVisit++);
  }
  const offer = offers.get(controlsOf(controls));
  wishes.set(controlsOf(controls), { ...wish, at: Date.now(), guest: offer?.guest() ? offer.who() : null, visit: pageVisit, asked: false });
}
function signInStarts(controls) {
  return !!offers.get(controlsOf(controls))?.wanted();
}
function forgetWish(controls) {
  wishes.delete(controlsOf(controls));
}
var PANEL_WISH_MS = 3e3;
function forgetWishSoon(controls) {
  const c = controlsOf(controls);
  const wish = wishes.get(c);
  if (wish) setTimeout(() => wishes.get(c) === wish && wishes.delete(c), PANEL_WISH_MS);
}
function carryOutWish(controls) {
  const c = controlsOf(controls);
  const offer = offers.get(c);
  const wish = wishes.get(c);
  const me = offer?.who() ?? null;
  if (!wish || !offer || !me || offer.guest()) return null;
  wishes.delete(c);
  if (wish.visit !== pageVisit || Date.now() - wish.at >= SIGN_IN_WISH_MS) return null;
  carriedOutAt.set(c, Date.now());
  const done = wish.guest === me ? "This is your own account now." : "Signed in.";
  controls.say(done);
  return new Promise((ok) => setTimeout(ok, 0)).then(() => offer.who() === me ? wish.then(wish.asked) : void 0).then((said) => {
    if (typeof said !== "string" || !said || offer.who() !== me) return false;
    carriedOutAt.set(c, Date.now());
    controls.say(`${done} ${said}`);
    return true;
  }).catch(() => false);
}
function justCarriedOut(controls) {
  return Date.now() - (carriedOutAt.get(controlsOf(controls)) ?? -Infinity) < 1e4;
}
function signInFirst(controls, line, wish) {
  const offer = offers.get(controlsOf(controls));
  const guest = !!offer?.guest();
  controls.say(guest ? "Secure this account first." : line);
  if (!offer || !guest && !offer.wanted()) return;
  if (wish) wishOnceSignedIn(controls, wish);
  if (guest) return offer.secure();
  const asked = offer.press(wish?.more);
  const kept2 = wishes.get(controlsOf(controls));
  if (kept2 && wish) kept2.asked = asked;
}
function guestHere(controls) {
  return !!offers.get(controlsOf(controls))?.guest();
}

// packages/sdk/src/following.ts
import { decodeNpub, encodeNpub, shortNpub } from "@nswp/core";
var FOLLOW_NOT_LET = "This place may not change who you follow, so nothing was changed. Follow asks you again.";
var PAGE = 24;
function keyIn(text) {
  if (typeof text !== "string") return null;
  const found = /npub1[02-9ac-hj-np-z]{58}/.exec(text)?.[0] ?? /\b[0-9a-f]{64}\b/i.exec(text)?.[0];
  if (!found) return null;
  try {
    return decodeNpub(found);
  } catch {
    return null;
  }
}
function addFollowingControls(controls, opts) {
  const f = opts.follows;
  const profiles = opts.profiles ?? createProfiles(opts.relays ? { relays: opts.relays } : {});
  let shown = [];
  let chosen = null;
  let pages = 1;
  let wasMe = null;
  let looked = false;
  let looking = null;
  const nameOf = (pubkey) => profiles.get(pubkey)?.name || shortNpub(pubkey);
  const say = (text) => controls.say(text);
  const press = (pubkey, name, adding, still, row = rowHere(controls, void 0, still)) => {
    const now = async (tell) => {
      row.working(adding ? `Following ${name}\u2026` : `Unfollowing ${name}\u2026`);
      const done = await (adding ? f.people.follow(pubkey, name) : f.people.unfollow(pubkey, name));
      if (done.ok && adding) void profiles.fetch([pubkey], { fresh: true });
      refresh();
      let left = done.said;
      if (done.ok) left = row.done(adding ? `You follow ${name}.` : `You no longer follow ${name}.`, done.said);
      else if (done.why === "unreachable" || done.why === "failed") left = row.failed("Nothing was changed.", () => void now(say), done.said);
      else if (done.why === "not-sent") left = row.unknown("Look before you try again.", () => void f.people.load(true).then(refresh), done.said);
      else row.clear();
      tell?.(left);
      return done.said;
    };
    const go = (tell) => f.allowed() ? now(tell) : f.ask(() => void now(say));
    if (!f.pubkey() || guestHere(controls)) return signInFirst(controls, "Sign in to follow people.", { more: "follows", then: (asked) => asked && !f.allowed() ? FOLLOW_NOT_LET : go() });
    const said = go(say);
    if (typeof said === "string") say(said);
  };
  const byKey = async (typed) => {
    const me = f.pubkey();
    if (!me || guestHere(controls)) return signInFirst(controls, "Sign in to follow people.", { more: "follows", then: (asked) => asked && !f.allowed() ? FOLLOW_NOT_LET : byKey(typed) });
    const row = rowHere(controls, void 0, () => true);
    let text = typed ?? "";
    const keyboard = opts.presenting?.() ? opts.keyboard?.() ?? null : null;
    if (typed !== void 0) {
    } else if (keyboard) text = await keyboard.ask({ title: "Their key: npub1\u2026 Paste it, or type it. Done follows them.", fits: "plain", maxLength: 80 }).catch(() => null) ?? "";
    else {
      try {
        text = await (opts.copied ? opts.copied() : navigator.clipboard.readText());
      } catch {
        return say(copiedRefused("Copy their key (it starts npub1)"));
      }
    }
    const key = keyIn(text);
    if (!key) return say(keyboard ? "That isn't a key. A key starts npub1 and is 63 characters long." : "What you copied isn't a key. Copy their key (it starts npub1) and press again.");
    if (key === me) return say("That is your own key.");
    chosen = key;
    await profiles.fetch([key], { fresh: true });
    press(key, nameOf(key), true, void 0, row);
  };
  const refresh = () => {
    for (const id of shown) controls.remove(id);
    shown = [];
    const me = f.pubkey();
    if (me !== wasMe) {
      wasMe = me;
      chosen = null;
      pages = 1;
      looked = false;
      looking = null;
    }
    const allowed = !!me && f.allowed();
    const follows = allowed ? f.people.follows() : null;
    const add = (...actions) => {
      for (const a of actions) shown.push(a.id);
      controls.add(...actions.map((a) => ({ section: "following", ...a })));
    };
    controls.addSection({
      id: "following",
      label: "Following",
      icon: "list",
      note: () => !me ? "Sign in to see who you follow." : guestHere(controls) ? "Secure this account to follow people. Who you follow is yours, public, and the same in every Nostr app." : !allowed ? "Who you follow is yours, and the same in every Nostr app. This place hasn't been let see to it: say so below, and your sign-in address asks you once." : follows === null ? looking ? "" : "Your list couldn't be read just now." : follows.length === 0 ? "You follow nobody yet. Follow someone from their card in People, or by their key. Who you follow is public." : `You follow ${follows.length === 1 ? "1 person" : `${follows.length} people`}. Select one to see who they are. It is your own Nostr follow list, and it is public.`,
      card: () => {
        if (!chosen || !follows) return null;
        const p = profiles.get(chosen);
        const following = follows.includes(chosen);
        return {
          title: nameOf(chosen),
          tag: following ? "You follow them" : "Not followed",
          proven: false,
          sub: shortNpub(chosen),
          copy: encodeNpub(chosen),
          text: p?.about ?? "",
          picture: showsPictures() ? p?.picture ?? "" : "",
          color: "",
          // What they have done, as they say: where they stand here, what they show.
          now: opts.about?.lines(chosen) ?? []
        };
      }
    });
    if (!me) return;
    if (guestHere(controls)) return add(signInHere(controls, "following"));
    if (!allowed) {
      add({
        id: "following-let",
        icon: "check",
        tone: "primary",
        label: "Show who I follow, and let me change it here",
        act: () => say(
          f.ask(() => {
            looked = false;
            refresh();
          })
        )
      });
      return;
    }
    if (follows === null) {
      if (!looked) {
        looked = true;
        const mine = looking = {};
        const over = () => {
          if (looking === mine) looking = null;
          refresh();
        };
        void f.people.load().then(over, over);
      }
      if (looking) add({ id: "following-looking", kind: "line", icon: "list", label: "Getting your list\u2026", act: () => {
      } });
      else {
        add({
          id: "following-again",
          icon: "turn",
          label: "Look again",
          act: () => {
            looked = false;
            refresh();
          }
        });
      }
      return;
    }
    add({ id: "following-key", icon: "key", kind: "field", fits: "plain", about: "a key", label: "Follow by key (npub1\u2026)", short: "By key", act: (typed) => void byKey(typed) });
    if (chosen) {
      const them = chosen;
      const following = follows.includes(them);
      add({ id: "following-toggle", icon: "check", on: () => following, label: following ? `Unfollow ${nameOf(them)}` : `Follow ${nameOf(them)}`, act: () => press(them, nameOf(them), !following, () => chosen === them) });
      add(...opts.more?.({ pubkey: them, name: nameOf(them) }) ?? []);
    }
    const named = follows.filter((k) => profiles.get(k)?.name).sort((a, b) => nameOf(a).localeCompare(nameOf(b)));
    const rest = follows.filter((k) => !profiles.get(k)?.name);
    const listed = [...named, ...rest].slice(0, pages * PAGE);
    void profiles.fetch(follows.slice(0, pages * PAGE * 2));
    add(
      ...listed.map((k) => ({
        id: `following-${k.slice(0, 16)}`,
        kind: "swatch",
        color: `#${k.slice(0, 6)}`,
        on: () => chosen === k,
        label: () => nameOf(k),
        act: () => {
          chosen = chosen === k ? null : k;
          refresh();
        }
      }))
    );
    if (follows.length > listed.length) {
      add({
        id: "following-more",
        icon: "list",
        label: `Show more (${listed.length} of ${follows.length})`,
        act: () => {
          pages++;
          refresh();
        }
      });
    }
  };
  let drawing = false;
  const soon2 = () => {
    if (drawing) return;
    drawing = true;
    queueMicrotask(() => {
      drawing = false;
      refresh();
    });
  };
  profiles.onChange(soon2);
  f.people.onChange(soon2);
  opts.about?.onChange(soon2);
  refresh();
  return {
    refresh,
    choose(pubkey) {
      chosen = pubkey;
      void profiles.fetch([pubkey], { fresh: true });
      refresh();
    },
    press,
    profiles
  };
}

// packages/sdk/src/refused.ts
var FROM_YOUR_PHONE = "Do this from your phone.";
var ONE_MOMENT = "One moment, then try again.";
var PAYMENT_FIRST = "Finish the payment that's open first.";
var QUESTION_FIRST = "Answer the question that's open first.";
var PAYMENT_ON_ITS_WAY = "A payment is still on its way. Try again in a moment.";
var BUY_TOO_OFTEN = "Not paid. Your sats are still yours. Try again in a little while.";
var onDevice = false;
var askedToWait = false;
var toNothing = false;
var openWords = "";
var wordsFromSigner = "";
function tellRefused(o) {
  onDevice = o.device;
  if (o.words !== void 0) wordsFromSigner = o.words;
  if (!onDevice) wordsFromSigner = "";
}
function tellSlow(slow) {
  askedToWait = slow;
}
function tellFailed(failed) {
  toNothing = failed;
}
var cameToNothing = () => toNothing;
function tellOpen(words) {
  openWords = words;
}
var refusedForNow = () => askedToWait;
function refusedWords(otherwise) {
  if (openWords) return openWords;
  if (askedToWait) return ONE_MOMENT;
  return onDevice ? wordsFromSigner || FROM_YOUR_PHONE : otherwise;
}

// packages/sdk/src/own-files.ts
import { cleanFileBytes, cleanFileName, cleanOwnPut, FILE_LIMITS, fileHash, isOwnFile, isOwnKey, OWN_FILES } from "@nswp/core";
var OWN_FILES_WAIT = {
  /** With nothing heard at all of a save, it isn't known how it ended. */
  firstMs: 1e4,
  /** Between one word of a save and the next, and for a file to come. The signer says its step again every 20 s. */
  wordMs: 12e4,
  /** For a list. */
  askMs: 3e4,
  /** For a name, or putting one in the bin: another page of theirs may be changing the folder first. */
  changeMs: 6e4,
  /** For their yes, as long as the sign-in address keeps the question. */
  yesMs: 5 * 6e4,
  /** After its page has gone, for the signer to say how it stands. */
  graceMs: 3e3,
  /**
   * When the signer is asked again how it stands, after a sign-in whose Allow had the line, or a page that has gone: their
   * yes is written beside the sign-in, and it may be a few seconds before the signer reads it.
   */
  looksMs: [4e3, 1e4, 2e4, 4e4, 6e4],
  /** For a press in VR once they were told to allow it on their phone, and when in that time the signer is asked again: it may keep a no for 5 s. */
  phoneMs: 8e3,
  againMs: 5200
};
var allowOwnFilesWords = (site, saves = "") => `Allow ${site || "this world"} to save ${saves || "its work"} in your files, on your phone or outside VR. It sees only the files it made.`;
async function hashAside(bytes) {
  try {
    const hash = await crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    return fileHash(bytes);
  }
}
function createOwnFiles(line) {
  const W = OWN_FILES_WAIT;
  const waiting = /* @__PURE__ */ new Map();
  const named = /* @__PURE__ */ new Map();
  let whose = line.who();
  const refused = (why, more = {}) => ({ is: "refused", why, ...more });
  const UNKNOWN = { is: "unknown" };
  const send = (request, firstMs, nextMs, onStep) => new Promise((done2) => {
    const answer = (reply) => {
      clearTimeout(timer);
      waiting.delete(request.id);
      done2(reply);
    };
    let timer = setTimeout(() => answer(null), firstMs);
    waiting.set(request.id, {
      answer,
      step(reply) {
        clearTimeout(timer);
        timer = setTimeout(() => answer(null), nextMs);
        try {
          if (reply.t === "own-saving") onStep?.(reply.step);
        } catch {
        }
      }
    });
    line.post(request);
  });
  const noFrom = (reply) => {
    if (reply?.t !== "refused" || reply.why === "unclear") return UNKNOWN;
    if (reply.why === "not-allowed") line.look();
    const { t: _t, id: _id, why, ...says } = reply;
    return { is: "refused", ...why && why !== "failed" ? { why } : {}, ...says };
  };
  const barred = () => !line.who() ? refused("signed-out") : line.allowed() ? null : refused("not-allowed");
  let looks = [];
  const stopLooking = () => {
    for (const t of looks) clearTimeout(t);
    looks = [];
  };
  const lookForYes = () => {
    stopLooking();
    if (!line.allowed()) looks = W.looksMs.map((ms) => setTimeout(() => line.look(), ms));
  };
  let asking = null;
  let stands = null;
  const open = /* @__PURE__ */ new Set();
  let saidNo = false;
  let toldInVr = false;
  const wordsInVr = () => allowOwnFilesWords(line.site().name, line.site().saves);
  const canAsk = () => !pageInVr() || windowsShownInVr();
  let finding = null;
  let wayToldOf = false;
  const findInVr = () => finding ??= new Promise((done2) => {
    const end = (yes) => {
      clearTimeout(moment);
      clearTimeout(again);
      off();
      finding = null;
      wayToldOf = !yes;
      if (!yes) lookForYes();
      done2(yes ? { is: "done" } : refused("in-headset"));
    };
    stopLooking();
    const moment = setTimeout(() => end(false), wayToldOf ? W.phoneMs : W.graceMs);
    const again = wayToldOf ? setTimeout(() => line.look(), W.againMs) : void 0;
    const off = line.onChange(() => {
      if (line.allowed()) end(true);
    });
    line.look();
  });
  const ask = (inPut = false) => {
    if (line.allowed()) return Promise.resolve({ is: "done" });
    if (asking) return asking;
    if (!canAsk())
      return findInVr().then((how) => {
        if (how.is === "done" || inPut && toldInVr) return how;
        if (inPut) toldInVr = true;
        return { ...how, words: wordsInVr() };
      });
    const first = line.busy();
    if (first) return Promise.resolve(refused("open", { words: first }));
    const id = line.nextId();
    open.add(id);
    const page = line.show(id);
    if (!page) return Promise.resolve(refused("no-window"));
    asking = new Promise((done2) => {
      const nobody = () => {
        end(refused("unanswered"));
        lookForYes();
      };
      const end = (how) => {
        clearInterval(look);
        clearTimeout(cap);
        clearTimeout(grace);
        off();
        asking = stands = null;
        done2(how);
      };
      let grace;
      stands = { id, end, nobody };
      const cap = setTimeout(nobody, W.yesMs);
      const look = setInterval(() => {
        if (grace !== void 0 || page.still()) return;
        line.look();
        grace = setTimeout(nobody, W.graceMs);
      }, 400);
      const off = line.onChange(() => {
        if (line.allowed()) end({ is: "done" });
      });
    });
    return asking;
  };
  let saving = Promise.resolve();
  let fetching = 0;
  const turns = [];
  const turn = async (run) => {
    if (fetching < OWN_FILES.gets) fetching++;
    else await new Promise((go) => turns.push(go));
    try {
      return await run();
    } finally {
      const next = turns.shift();
      if (next) next();
      else fetching--;
    }
  };
  const put = async (v) => {
    let yes = null;
    if (v.ask === true && !line.allowed()) {
      if (!canAsk()) yes = ask(true);
      else if (!saidNo || asking) yes = ask();
    }
    if (yes) {
      const said = await yes;
      if (said.is !== "done") return said.is === "unknown" ? refused("unanswered") : said;
    }
    const no = barred();
    if (no) return no;
    const who = line.who();
    const mine = async () => {
      let given;
      try {
        given = await v.bytes;
      } catch {
        given = null;
      }
      if (line.who() !== who) return refused("signed-out");
      const now = barred();
      if (now) return now;
      if (given instanceof Uint8Array && given.length > FILE_LIMITS.bytes) return refused("too-big", { limit: FILE_LIMITS.bytes });
      const { ask: _ask, onStep, ...rest } = v;
      const asked = cleanOwnPut({ ...rest, bytes: cleanFileBytes(given) });
      if (!asked) return refused("not-sound");
      const hash = hashAside(asked.bytes);
      const reply = await send({ t: "own-put", id: line.nextId(), ...asked }, W.firstMs, W.wordMs, onStep);
      if (reply?.t !== "own-saved") return noFrom(reply);
      const sha256 = await hash;
      if (reply.sha256 !== sha256 || reply.size !== asked.bytes.length) return UNKNOWN;
      named.set(reply.file, sha256);
      const { t: _t, id: _id, ...saved } = reply;
      return { is: "saved", ...saved };
    };
    const turnOf = saving.then(mine);
    saving = turnOf.catch(() => {
    });
    return turnOf;
  };
  const list = async (key) => {
    const no = barred();
    if (no) return no;
    if (key !== void 0 && !isOwnKey(key)) return refused("not-sound");
    const reply = await send({ t: "own-list", id: line.nextId(), ...key !== void 0 ? { key } : {} }, W.askMs, W.askMs);
    if (key === void 0 ? reply?.t !== "own-worlds" : reply?.t !== "own-versions" || reply.key !== key) return noFrom(reply);
    const { t: _t, id: _id, ...said } = reply;
    if ("versions" in said) for (const f of said.versions) named.set(f.file, f.sha256);
    return { is: "done", ...said };
  };
  const done = async (request) => {
    const reply = await send(request, W.changeMs, W.changeMs);
    return reply?.t === "own-done" && reply.file === request.file ? { is: "done", file: reply.file } : noFrom(reply);
  };
  const dropAll = () => {
    for (const w of [...waiting.values()]) w.answer(null);
  };
  line.onChange(() => {
    const now = line.who();
    if (looks.length && (line.allowed() || !now)) stopLooking();
    if (line.allowed()) open.clear();
    if (now === whose) return;
    if (whose && now) saidNo = false;
    open.clear();
    whose = now;
    named.clear();
    dropAll();
  });
  return {
    get allowed() {
      return line.allowed();
    },
    get canAsk() {
      return canAsk();
    },
    ask: () => ask(),
    put,
    list,
    get: (file) => turn(async () => {
      const no = barred();
      if (no) return no;
      if (!isOwnFile(file)) return refused("not-sound");
      const reply = await send({ t: "own-get", id: line.nextId(), file }, W.wordMs, W.wordMs);
      if (reply?.t !== "file") return noFrom(reply);
      const hash = named.get(file);
      if (hash && await hashAside(reply.bytes) !== hash) return refused("not-these-bytes");
      return { is: "done", name: reply.name, type: reply.type, bytes: reply.bytes };
    }),
    async rename(file, name) {
      const no = barred();
      if (no) return no;
      const clean = cleanFileName(name);
      if (!isOwnFile(file) || name !== "" && !clean) return refused("not-sound");
      return done({ t: "own-name", id: line.nextId(), file, name: clean });
    },
    async remove(file) {
      const no = barred();
      if (no) return no;
      return isOwnFile(file) ? done({ t: "own-remove", id: line.nextId(), file }) : refused("not-sound");
    },
    heard(reply) {
      if (reply.t === "refused" && open.has(reply.id)) {
        if (reply.why === "open" || reply.why === "slow") {
          open.delete(reply.id);
          if (stands?.id === reply.id) stands.end(noFrom(reply));
          return false;
        }
        open.clear();
        if (reply.why === "declined") {
          saidNo = true;
          stands?.end(refused("not-allowed"));
        } else stands?.nobody();
        return false;
      }
      const w = "id" in reply && reply.id ? waiting.get(reply.id) : void 0;
      if (!w) return false;
      if (reply.t === "own-saving") w.step(reply);
      else w.answer(reply);
      return true;
    },
    lost() {
      stopLooking();
      open.clear();
      dropAll();
    },
    lookForYes
  };
}

// packages/sdk/src/receipts-kept.ts
var RECEIPTS_KEPT = {
  key: "nswp:receipts",
  /** So many things' receipts at most, the newest. */
  most: 64,
  /** A longer text than this isn't read, and isn't written. */
  chars: 4e5
};
var receiptStore = () => {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
};
function receiptsOf(me, store) {
  try {
    const text = store?.getItem(RECEIPTS_KEPT.key);
    if (!text || text.length > RECEIPTS_KEPT.chars) return [];
    const kept2 = JSON.parse(text);
    if (!me || kept2?.me !== me || !Array.isArray(kept2.things)) return [];
    return kept2.things.filter((e) => Array.isArray(e) && typeof e[0] === "string" && !!e[1] && typeof e[1] === "object" && (e[2] === null || typeof e[2] === "string")).slice(-RECEIPTS_KEPT.most);
  } catch {
    return [];
  }
}
var writeReceipts = (me, things, store) => {
  try {
    const text = JSON.stringify({ me, things: things.slice(-RECEIPTS_KEPT.most) });
    if (!things.length) store?.removeItem(RECEIPTS_KEPT.key);
    else if (text.length <= RECEIPTS_KEPT.chars) store?.setItem(RECEIPTS_KEPT.key, text);
  } catch {
  }
};
function readKeptReceipt(me, thing, store) {
  const got = receiptsOf(me, store).find((e) => e[0] === thing);
  return got ? { event: got[1], proof: got[2] } : null;
}
function keepReceipt(me, thing, got, store) {
  const all = receiptsOf(me, store);
  const had = all.find((e) => e[0] === thing);
  if (had && had[1].id === got.event.id && had[2] === got.proof) return;
  writeReceipts(me, [...all.filter((e) => e !== had), [thing, got.event, got.proof]], store);
}
function dropReceipt(me, thing, id, store) {
  const all = receiptsOf(me, store);
  const left = all.filter((e) => e[0] !== thing || e[1].id !== id);
  if (left.length < all.length) writeReceipts(me, left, store);
}
function forgetReceipts(except = null, store = receiptStore()) {
  try {
    if (!except || !receiptsOf(except, store).length) store?.removeItem(RECEIPTS_KEPT.key);
  } catch {
  }
}

// packages/sdk/src/signing-in.ts
var signingInWho = /* @__PURE__ */ new Set();
function markSigningIn(who, on) {
  if (on) signingInWho.add(who);
  else signingInWho.delete(who);
}
function signingIn() {
  return signingInWho.size > 0;
}

// packages/sdk/src/signer.ts
import { checkDestination, cleanLine, isBagAdded, itemCoordinate, isListSubject, isOwnerListAsked, isAchievementAsked, cleanFileBytes as cleanFileBytes2, cleanFileName as cleanFileName2, cleanFileType, cleanInvoice, cleanListing, cleanThingSold, cleanMessage, cleanTip, readReceipt, fileUrlNames, cleanMore, cleanWalletUri, PROPOSE_KINDS, provesPayment, cleanOrigin, cleanSlot, fitsInSave, isFollowAsked, isHex64 as isHex642, isReachAsked, isScoreAsked, isSealAsked, looksLikeWrap, isWhatWasAsked, looksLikeSave, readSignerReply, signerAddresses, signerAt, signerMessage, toLocal, verifyEvent as verifyEvent2, verifyRoomPass, WORLD_TAG } from "@nswp/core";
import { cleanBatchTitle, fileHash as fileHash2, FILE_BATCH, urlNamesHash } from "@nswp/core";
import { ITEM_REFUSALS, isItemAsked, itemAskOf } from "@nswp/core";
import { BAG_ADD_REFUSALS, isLookAsked, isLookAskModel, LOOK_ASK_PARTS, LOOK_REFUSALS, lookAskValue } from "@nswp/core";
import { VR_CONFIRM, VR_TOKEN } from "@nswp/core";
import { COMMENT_SESSION_REFUSALS, COMMENT_TO_SESSION, commentForSession, isCommentId, isCommentSession, readCommentBuild } from "@nswp/core";
import { cleanChallenge, cleanSessionsText, isSessionsAuthAsked, isSessionsSealAsked, readSessionsMessage } from "@nswp/core";
var vrMoney = (c) => c.what === "pay" || c.what === "buy" || c.what === "take";
var howAnswered = (c, reply) => {
  const how = (is, words = "") => ({ confirm: c.confirm, is, words });
  if (!reply) return how("unheard");
  if (reply.t !== "refused") return how("done");
  return reply.why === "unclear" || vrMoney(c) && !reply.words && reply.why !== "declined" ? how("unheard") : how("refused", reply.words);
};
var BAG_ADD_WAIT_MS = 2e4;
var NONE = {
  commentLine: null,
  state: "none",
  pubkey: null,
  name: null,
  picture: null,
  about: null,
  remembered: null,
  family: null,
  guest: null,
  device: false,
  vr: [],
  confirming: null,
  confirm: () => false,
  vrOff: () => {
  },
  allowInVr: false,
  askAllow: async () => "refused",
  onRefusedWords: () => () => {
  },
  walletState: async () => null,
  walletReceive: async () => null,
  walletClaim: async () => null,
  walletSend: async () => null,
  walletSendAnswer: async () => ({ is: "declined" }),
  walletTake: async () => null,
  filesList: async () => null,
  fileOpen: async () => null,
  fileSave: async () => null,
  host: null,
  more: [],
  offers: null,
  unanswered: false,
  asking: false,
  signingIn: false,
  retry: () => false,
  copy: null,
  unlock: () => false,
  signInFromPhone: () => ({ opened: false, done: Promise.resolve(false) }),
  createFromPhone: () => ({ opened: false, done: Promise.resolve(false) }),
  secureInWindow: () => false,
  paymentFirst: () => false,
  propose: () => Promise.resolve(null),
  wallet: () => Promise.resolve(null),
  pay: () => Promise.resolve(null),
  payAnswer: () => Promise.resolve({ is: "declined" }),
  saveFile: () => Promise.resolve(null),
  filesAtOnce: false,
  saveFiles: () => Promise.resolve(null),
  own: null,
  useOwnFiles() {
  },
  pickFile: () => Promise.resolve(null),
  tip: () => Promise.resolve(false),
  tipAnswer: () => Promise.resolve({ is: "declined" }),
  buy: () => Promise.resolve(null),
  buyAnswer: () => Promise.resolve({ is: "unanswered" }),
  have: () => Promise.resolve(null),
  haveAnswer: () => Promise.resolve({ is: "unanswered" }),
  panel: false,
  lock() {
  },
  sign: async () => null,
  pass: async () => null,
  passWithGrant: async () => null,
  save: async () => null,
  find: async () => null,
  open: async () => null,
  want: () => false,
  follow: async () => null,
  guests: async () => null,
  seal: async () => null,
  unwrap: async () => null,
  reach: async () => null,
  sessionsAuth: async () => null,
  sessionsSeal: async () => null,
  sessionsOpen: async () => null,
  canRelayPublish: false,
  relayRoom: null,
  relayPublish: async () => null,
  score: async () => null,
  achieve: async () => null,
  bagAdd: async () => ({ refused: null }),
  look: async () => ({ refused: null }),
  item: async () => ({ refused: null }),
  onChange: () => () => {
  },
  whenAnswered: async () => {
  },
  dispose() {
  }
};
function namedAddresses(at) {
  try {
    const signer = new URL(at.signer);
    const win = new URL(at.window);
    if (signer.protocol !== "https:" || win.origin !== signer.origin) return null;
    return { origin: signer.origin, signer: signer.href, window: win.href };
  } catch {
    return null;
  }
}
var ASK_PERSON_MS = 5 * 6e4;
var PUT_AWAY_MS = 2500;
var RAN_OUT_WITHIN_MS = 1e4;
var PAYING_MS = 1e5;
var PANEL_UP_MS = 1e4;
var SIGN_IN_GRACE_MS = 3e3;
var SIGN_IN_UNSEEN_MS = 6e4;
var CLOSED_GRACE_MS = 500;
var CLOSED_SAVING_MS = 1e4;
function createWorldSigner(opts) {
  const real = opts.at ? namedAddresses(opts.at) : signerAt(opts.under) ?? signerAddresses(opts.airlock);
  if (!real || typeof document === "undefined") return NONE;
  const test = new URLSearchParams(opts.search ?? location.search).get("signer") === "test";
  const watchers = /* @__PURE__ */ new Set();
  const pending = /* @__PURE__ */ new Map();
  const kept2 = /* @__PURE__ */ new Map();
  const shownFor = /* @__PURE__ */ new Set();
  let shownAt = null;
  const askAbout = (request, read, ms = 8e3) => new Promise((done) => {
    const timer = setTimeout(() => {
      kept2.delete(request.id);
      done(null);
    }, ms);
    kept2.set(request.id, { answer: (reply) => done(reply ? read(reply) : null), timer });
    tell(request);
  });
  const haveAnswer = async (listing) => {
    const asked = cleanListing(listing) || cleanThingSold(listing);
    if (state !== "unlocked" || !frame || !asked) return { is: "unanswered" };
    const answer = await askAbout({ t: "have", id: `h${++n}`, listing: asked }, (reply) => {
      if (reply.t === "none") return { is: "none" };
      if (reply.t !== "receipt") return null;
      const checked = readReceipt(reply.receipt, { listing: asked, buyer: pubkey ?? "" });
      return checked.ok ? { is: "yours", ...checked.receipt, event: reply.receipt, proof: reply.proof ?? null } : { is: "none" };
    });
    return answer ?? { is: "unanswered" };
  };
  const put = /* @__PURE__ */ new Map();
  let state = "none";
  let pubkey = null;
  let name = null;
  let picture = null;
  let about = null;
  let remembered = null;
  let family = null;
  let guest = null;
  let device = false;
  let passSlow = false;
  let passSilent = false;
  let makesPasses = false;
  let heardSince = true;
  let vr = [];
  let confirming = null;
  let allowInVr = false;
  let filesAtOnce = false;
  let relayAsThem = false;
  let relayRoom = null;
  let agentsHere = false;
  const lineHeard = /* @__PURE__ */ new Set();
  const answering = /* @__PURE__ */ new Map();
  const wordsHeard = /* @__PURE__ */ new Set();
  const answeredHeard = /* @__PURE__ */ new Set();
  const heard = (words) => {
    if (!words || !vr.length) return;
    for (const fn of [...wordsHeard]) fn(words);
  };
  const ownFamily = (() => {
    try {
      const here = new URL(location.origin);
      if (here.protocol !== "https:") return "";
      const seen = checkDestination(here.origin);
      const domain = seen.ok ? seen.value.registrableDomain : null;
      return domain ? `https://*.${domain}` : "";
    } catch {
      return "";
    }
  })();
  let familyAsked = false;
  let more = [];
  let offers2 = null;
  let origin = "";
  let windowAt = "";
  let frame = null;
  let disposed = false;
  const named = !!opts.at || !!signerAt(opts.under);
  let waited = false;
  let asking = false;
  let again = 0;
  let waiting;
  const signInToken = {};
  let signingInNow = false;
  let signInCap;
  let signInLook;
  let signInGrace;
  const endSignIn = () => {
    clearTimeout(signInCap);
    signInLook?.();
    clearTimeout(signInGrace);
    markSigningIn(signInToken, false);
    if (!signingInNow) return;
    signingInNow = false;
    changed();
  };
  const beginSignIn = (opened) => {
    if (disposed) return;
    endSignIn();
    signingInNow = true;
    markSigningIn(signInToken, true);
    signInCap = setTimeout(endSignIn, opened?.closed ? SIGN_IN_UNSEEN_MS : ASK_PERSON_MS);
    if (opened)
      signInLook = watchWindowGone(opened, () => void (signInGrace = setTimeout(endSignIn, SIGN_IN_GRACE_MS)));
    changed();
  };
  let signerUrl = "";
  const reload = () => {
    if (frame && signerUrl) frame.src = signerUrl;
  };
  const wait = () => {
    waited = false;
    clearTimeout(waiting);
    waiting = setTimeout(() => {
      if (state !== "none" || disposed) return;
      if (signingInNow) return wait();
      if (again === 0) {
        again = 1;
        if (opts.retry !== "in-place") {
          reload();
          return wait();
        }
        tell({ t: "state", id: `s${++n}` });
      }
      waited = true;
      asking = false;
      changed();
    }, 1e4);
  };
  wait();
  let answered = false;
  const firstAnswer = /* @__PURE__ */ new Set();
  let n = 0;
  const changed = () => {
    for (const fn of watchers) fn();
  };
  const tell = (message) => {
    tellSlow(false);
    tellFailed(false);
    tellOpen("");
    post(message);
  };
  const post = (message) => frame?.contentWindow?.postMessage(signerMessage(message), origin);
  let ownSite = null;
  let ownWanted = false;
  const ownOffered = () => offers2?.includes("own-files") === true;
  const wantOwn = () => {
    if (ownSite === null || ownWanted || !ownOffered() || !(state === "locked" || guest === true)) return;
    ownWanted = true;
    post({ t: "want", id: `w${++n}`, more: ["own-files"] });
  };
  const ownFiles = createOwnFiles({
    post,
    nextId: () => `of${++n}`,
    who: () => state === "unlocked" ? pubkey : null,
    allowed: () => state === "unlocked" && more.includes("own-files"),
    onChange: (fn) => (watchers.add(fn), () => void watchers.delete(fn)),
    show(id) {
      post({ t: "want", id, more: ["own-files"] });
      const page = showPage(true);
      if (!page) return null;
      let gone = false;
      page.whenGone(() => void (gone = true));
      return { still: () => !gone && (!!page.shut || page.still()) };
    },
    busy: () => paymentFirst() ? refusedWords(PAYMENT_FIRST) : questionUp() ? QUESTION_FIRST : null,
    look: () => post({ t: "state", id: `s${++n}` }),
    site: () => ownSite ?? { name: "", saves: "" }
  });
  const panelPage = () => {
    const asked = Date.now();
    let was = clientPanelOpen();
    let gone = false;
    const told = /* @__PURE__ */ new Set();
    const off = onClientSignIn((open, failed) => {
      if (open) was = true;
      else if (was || failed) {
        gone = true;
        off();
        for (const fn of [...told]) fn();
      }
    });
    return { still: () => !gone && (was || Date.now() - asked < PANEL_UP_MS), front: () => {
    }, whenGone: (fn) => (told.add(fn), () => void told.delete(fn)) };
  };
  const puttingAway = /* @__PURE__ */ new Map();
  const putAway = () => new Promise((done) => {
    const id = `nn${++n}`;
    const end = (how) => {
      clearTimeout(timer);
      puttingAway.delete(id);
      done(how);
    };
    const timer = setTimeout(() => end(null), PUT_AWAY_MS);
    puttingAway.set(id, end);
    post({ t: "notNow", id });
  });
  const shownForRow = (opened, money, question) => {
    askWindowShown(opened);
    const page = { still: () => !opened.closed, front: () => opened.focus?.(), shut: () => opened.close?.(), whenGone: (fn) => watchWindowGone(opened, fn) };
    askWindowOpened({ name: askedName(new URL(windowAt).host), money, front: windowsShownInVr() ? null : page.front, still: page.still, whenGone: page.whenGone, ...question ? { putAway } : {} });
    return page;
  };
  const showPage = (signIn = false, money = false, question = false) => {
    if (!windowAt) return null;
    if (!test && clientSignsInAt() === real.origin) {
      const up = panelPage();
      if (askClientForSignIn("ask")) {
        if (signIn) beginSignIn(null);
        return up;
      }
    }
    try {
      const opened = window.open(`${windowAt}${test ? "?signer=test" : ""}`, "nswp-connect", "popup,width=460,height=660");
      if (opened && signIn) beginSignIn(opened);
      if (!opened) return askWindowHeld(askedName(new URL(windowAt).host)), null;
      return shownForRow(opened, money, question);
    } catch {
      return null;
    }
  };
  const openPayment = () => {
    for (const [id, q] of put) {
      if (!q.money || q.past || q.no) continue;
      if (q.yes ? Date.now() - (q.since ?? 0) < PAYING_MS : q.at === "drawn" ? confirming?.ask === id : q.at === "page" ? q.up?.still() : true) return q;
    }
    return null;
  };
  let sayPaymentFirst;
  const paymentFirst = () => {
    const open = openPayment();
    if (!open) return false;
    try {
      open.up?.front();
    } catch {
    }
    const words = open.yes ? PAYMENT_ON_ITS_WAY : PAYMENT_FIRST;
    tellOpen(words);
    clearTimeout(sayPaymentFirst);
    sayPaymentFirst = setTimeout(() => {
      for (const fn of [...wordsHeard]) fn(words);
    }, 0);
    return true;
  };
  const questionUp = () => {
    const asked = shownAt && (kept2.has(shownAt.id) || pending.has(shownAt.id)) ? shownAt.page : [...put.values()].find((q) => !q.money && q.at === "page" && q.up?.still())?.up;
    if (!asked?.still()) return false;
    try {
      asked.front();
    } catch {
    }
    return true;
  };
  const letPast = () => {
    for (const q of put.values()) if (q.money) q.past = true;
  };
  const endBefore = (q) => {
    const before = q.before ?? [];
    delete q.before;
    for (const id of before) {
      const earlier = put.get(id);
      if (!earlier) continue;
      put.delete(id);
      clearTimeout(earlier.timer);
      earlier.finish(null);
      if (confirming?.ask === id) {
        confirming = null;
        changed();
      }
    }
  };
  const putToThem = (request, read, o = {}) => {
    if (paymentFirst()) return Promise.resolve(null);
    letPast();
    return new Promise((done) => {
      const before = [...put].filter(([, q]) => !q.money).map(([id]) => id);
      const timer = setTimeout(() => {
        put.delete(request.id);
        o.unanswered?.();
        done(null);
      }, o.within ?? 8e3);
      put.set(request.id, { shown: false, finish: (reply) => done(reply ? read(reply) : null), timer, before, ...o.whole ? { whole: true } : {}, ...o.money ? { money: true } : {}, ...o.drawn ? { drawn: o.drawn } : {}, ...o.progress ? { progress: o.progress } : {} });
      tell(request);
    });
  };
  const unlessClosed = (id, whole) => new Promise((done) => {
    void whole.then(done);
    const q = put.get(id);
    if (q) q.closed = () => done({ is: "unanswered", later: whole });
  });
  const pageGone = (id) => {
    const q = put.get(id);
    if (!q) return;
    if (q.money) return q.closed?.();
    put.delete(id);
    clearTimeout(q.timer);
    q.finish(null);
  };
  const putPayment = async (request) => {
    if (paymentFirst()) return { is: "refused", words: refusedWords(PAYMENT_FIRST) };
    const answered2 = putToThem(
      request,
      (reply) => {
        if (reply.t === "paid") {
          const preimage = reply.preimage ?? null;
          return { is: "paid", preimage, proven: !!preimage && request.t !== "tip" && provesPayment(request.invoice, preimage) };
        }
        if (reply.t !== "refused") return null;
        if (reply.why === "declined") return { is: "declined" };
        if (reply.why === "unclear") return { is: "unanswered" };
        if (reply.words) return { is: "refused", words: reply.words };
        if (asked?.yes || asked?.past || asked?.since !== void 0 && Date.now() - asked.since >= ASK_PERSON_MS - RAN_OUT_WITHIN_MS) return { is: "unanswered" };
        return { is: "refused", words: null };
      },
      { whole: true, money: true }
    );
    const asked = put.get(request.id);
    return unlessClosed(request.id, answered2.then((a) => a ?? (asked?.unpaid || asked?.no ? { is: "declined" } : { is: "unanswered" })));
  };
  const payAnswer = async (given) => {
    const invoice = cleanInvoice(given);
    return state === "unlocked" && frame && invoice ? putPayment({ t: "pay", id: `y${++n}`, invoice }) : { is: "declined" };
  };
  const walletSendAnswer = async (given) => {
    const invoice = cleanInvoice(given);
    return vrAsk("wallet") && invoice ? putPayment({ t: "walletSend", id: `wp${++n}`, invoice }) : { is: "declined" };
  };
  const tipAnswer = async (o) => {
    const sats = cleanTip(o.sats);
    if (state !== "unlocked" || !frame || sats === null || o.to !== void 0 && !isHex642(o.to)) return { is: "declined" };
    return putPayment({ t: "tip", id: `t${++n}`, sats, ...o.to ? { to: o.to } : {} });
  };
  const lineNo = (reply) => reply.t !== "refused" ? null : { refused: reply.why === "slow" ? "slow" : COMMENT_SESSION_REFUSALS.find((w) => w === reply.why) ?? "unanswered" };
  const YES_READ_MS = 5e3;
  const UNANSWERED = { refused: "unanswered" };
  const SENT_MS = 25e3;
  const LEAVE_TO_BUILD_MS = 5e3;
  const commentLine = {
    // The signer gives computers a moment to answer afresh, and may have relays to reach first.
    sessions: (o) => (agentsHere && frame ? askAbout({ t: "agents", id: `ag${++n}`, ...o?.check ? { check: o.check } : {} }, (reply) => reply.t === "agents" ? { asOf: reply.asOf, computers: reply.computers } : lineNo(reply), 15e3) : Promise.resolve(null)).then((got) => got ?? UNANSWERED),
    async allow(o) {
      if (!agentsHere || !frame) return false;
      const id = `aa${++n}`;
      const answer = putToThem({ t: "agentsAllow", id, ...o?.start ? { start: true } : {} }, (reply) => reply.t === "agents-allowed", { within: 15e3 });
      const asked = put.get(id);
      const yes = await answer ?? false;
      if (yes && asked?.up && Date.now() - (asked.since ?? 0) < YES_READ_MS) asked.up.shut?.();
      return yes;
    },
    async send(session, comment, build, o) {
      const fits = isCommentSession(session) ? await commentForSession(comment) : null;
      if (!fits) return { refused: "unreadable" };
      const leave2 = build === void 0 ? null : readCommentBuild(build);
      if (build !== void 0 && !leave2) return { refused: "build" };
      if (o?.after !== void 0 && !isCommentSession(o.after)) return { refused: "after" };
      if (!agentsHere || !frame) return UNANSWERED;
      const said = await askAbout({ t: "agentsSend", id: `as${++n}`, to: session, ...fits, ...leave2 ? { build: leave2 } : {}, ...o?.after !== void 0 ? { after: o.after } : {} }, (reply) => reply.t === "agents-sent" && reply.comment.id === fits.comment.id ? reply.comment : lineNo(reply), leave2 ? SENT_MS + LEAVE_TO_BUILD_MS : SENT_MS);
      if (!said) return UNANSWERED;
      return leave2 && !("refused" in said) ? { ...said, build: said.build === true } : said;
    },
    async standing(ids) {
      const asked = [...new Set(ids)].filter(isCommentId).slice(0, COMMENT_TO_SESSION.asked);
      if (!agentsHere || !frame || !asked.length) return null;
      return askAbout({ t: "agentsComments", id: `ac${++n}`, ids: asked }, (reply) => reply.t === "agents-comments" ? reply.comments.filter((c) => asked.includes(c.id)) : null, 15e3);
    },
    onChange(fn) {
      lineHeard.add(fn);
      return () => void lineHeard.delete(fn);
    }
  };
  const onMessage = (e) => {
    if (!frame || e.source !== frame.contentWindow || e.origin !== origin) return;
    const reply = readSignerReply(e.data);
    if (!reply) return;
    heardSince = true;
    if (ownFiles.heard(reply)) return;
    if (reply.t === "refused" && device) tellRefused({ device, words: reply.words ?? "" });
    if (reply.t === "refused" && !pending.get(reply.id)?.session) tellSlow(reply.why === "slow"), tellFailed(reply.why === "failed");
    if (reply.t === "refused" && reply.why === "open") tellOpen(reply.words || PAYMENT_FIRST);
    if (reply.t === "ready") {
      letPast();
      ownFiles.lost();
      ownWanted = false;
      asking = false;
      if (state === "none") state = "locked";
      if (ownFamily && !familyAsked) {
        familyAsked = true;
        tell({ t: "want", id: `w${++n}`, family: ownFamily, guest: true });
      }
      tell({ t: "state", id: `s${++n}` });
      return changed();
    }
    if (reply.t === "putAway") return puttingAway.get(reply.id)?.(reply.how);
    if (reply.t === "agents-changed") {
      for (const fn of [...lineHeard]) fn();
      return;
    }
    if (reply.t === "state") {
      answered = true;
      asking = false;
      if (!reply.unlocked || (reply.pubkey ?? null) !== pubkey) letPast();
      if (reply.unlocked || state === "unlocked") forgetReceipts(reply.unlocked ? reply.pubkey : null);
      const asThemselves = state === "unlocked" && guest !== true;
      state = reply.unlocked ? "unlocked" : "locked";
      pubkey = reply.unlocked ? reply.pubkey ?? null : null;
      name = reply.unlocked ? reply.name ?? null : null;
      picture = reply.unlocked ? reply.picture ?? null : null;
      about = reply.unlocked ? reply.about ?? null : null;
      remembered = reply.unlocked ? reply.remembered ?? null : null;
      more = reply.unlocked ? cleanMore(reply.more) : [];
      if (reply.offers) offers2 = reply.offers;
      if (typeof reply.familyTaken === "boolean") family = reply.familyTaken;
      guest = reply.unlocked && typeof reply.guest === "boolean" ? reply.guest : null;
      device = reply.unlocked && reply.device === true;
      if (state === "unlocked" && guest !== true) endSignIn();
      vr = reply.unlocked ? [...reply.vr ?? []] : [];
      allowInVr = reply.allowInVr === true;
      filesAtOnce = reply.unlocked && reply.supportsFileBatch === true;
      relayAsThem = reply.unlocked && reply.guest !== true && reply.supportsRelayPublish === true;
      agentsHere = reply.unlocked && reply.agents === true;
      wantOwn();
      if (ownWanted && !asThemselves && state === "unlocked" && guest !== true) ownFiles.lookForYes();
      if (confirming && !vr.length && !(allowInVr && confirming.what === "allow")) confirming = null;
      const pressed = reply.id ? answering.get(reply.id) : void 0;
      if (pressed !== void 0) {
        answering.delete(reply.id);
        const was = put.get(pressed);
        if (was) {
          put.delete(pressed);
          clearTimeout(was.timer);
          was.finish(reply);
        }
      }
      tellRefused({ device });
      for (const go of [...firstAnswer]) go();
      return changed();
    }
    const askedFor = answering.get(reply.id);
    if (askedFor !== void 0) answering.delete(reply.id);
    const forAsk = askedFor ?? reply.id;
    const personal = put.get(forAsk);
    if (personal) {
      const notPut = reply.t === "refused" && reply.why === "slow" && askedFor === void 0 && !personal.shown && personal.at === void 0;
      const lateSlow = reply.t === "refused" && (reply.why === "slow" || reply.why === "failed") && !!personal.money && !notPut;
      if (reply.t !== "refused" || reply.why !== "open" && !notPut) endBefore(personal);
      const end = (answer) => {
        put.delete(forAsk);
        clearTimeout(personal.timer);
        if (confirming?.ask === forAsk) {
          personal.unpaid = !personal.yes;
          confirming = null;
          changed();
        }
        personal.finish(answer);
      };
      if (reply.t === "files-saving" && askedFor === void 0) {
        clearTimeout(personal.timer);
        personal.saving = true;
        personal.timer = setTimeout(() => end(null), personal.up?.still() === false ? CLOSED_SAVING_MS : ASK_PERSON_MS);
        try {
          personal.progress?.(reply.done, reply.total);
        } catch {
        }
        return;
      }
      if (reply.t === "confirm" && askedFor === void 0) {
        const { t: _t, id: _id, ...asked } = reply;
        clearTimeout(personal.timer);
        personal.timer = setTimeout(() => {
          personal.unpaid = !personal.yes;
          end(null);
        }, VR_CONFIRM.withinMs);
        personal.at = "drawn";
        confirming = { ...asked, ask: forAsk, shown: Date.now() };
        personal.drawn?.();
        changed();
        return;
      }
      personal.heard = reply;
      if (reply.t === "refused" && reply.why !== "unclear" && !lateSlow) heard(reply.words);
      if (reply.t !== "asking" || askedFor !== void 0) return end(reply.t === "refused" && (!reply.why || reply.why === "failed") && !personal.whole || reply.t === "confirm" ? null : reply.t === "refused" && personal.no && reply.why !== "unclear" ? { ...reply, why: "declined" } : lateSlow ? { t: "refused", id: reply.id, why: "unclear" } : reply);
      if (personal.shown) return;
      personal.shown = true;
      clearTimeout(personal.timer);
      personal.since = Date.now();
      personal.timer = setTimeout(() => end(null), ASK_PERSON_MS);
      const page = showPage(false, personal.money, true);
      if (page) {
        personal.at = "page";
        personal.up = page;
        const stop = page.whenGone(() => {
          if (put.get(forAsk) !== personal) return;
          if (!personal.saving) return void setTimeout(() => put.get(forAsk) === personal && pageGone(forAsk), CLOSED_GRACE_MS);
          clearTimeout(personal.timer);
          personal.timer = setTimeout(() => end(null), CLOSED_SAVING_MS);
        });
        const finish = personal.finish;
        personal.finish = (reply2) => (stop(), finish(reply2));
      } else {
        personal.unpaid = true;
        end(null);
      }
      return;
    }
    if (reply.t === "asking") {
      const asked = kept2.get(reply.id) ?? pending.get(reply.id);
      if (!asked || shownFor.has(reply.id)) return;
      shownFor.add(reply.id);
      const giveUp = () => {
        shownFor.delete(reply.id);
        const q = kept2.get(reply.id);
        if (q) {
          kept2.delete(reply.id);
          return q.answer(null);
        }
        const p = pending.get(reply.id);
        if (p) {
          pending.delete(reply.id);
          p.done(null);
        }
      };
      clearTimeout(asked.timer);
      asked.timer = setTimeout(giveUp, ASK_PERSON_MS);
      const page = paymentFirst() ? null : showPage(false, false, true);
      const over = () => {
        if ((kept2.get(reply.id) ?? pending.get(reply.id)) !== asked) return;
        clearTimeout(asked.timer);
        giveUp();
      };
      if (!page) return over();
      shownAt = { id: reply.id, page };
      page.whenGone(() => void setTimeout(over, CLOSED_GRACE_MS));
      return;
    }
    shownFor.delete(reply.id);
    const question = kept2.get(reply.id);
    if (question) {
      kept2.delete(reply.id);
      clearTimeout(question.timer);
      if (reply.t === "refused") heard(reply.words);
      return question.answer(reply.t === "refused" && (!reply.why || reply.why === "failed") ? null : reply);
    }
    const waiting2 = pending.get(reply.id);
    if (!waiting2) return;
    pending.delete(reply.id);
    clearTimeout(waiting2.timer);
    if (waiting2.session) {
      makesPasses = true;
      passSlow = reply.t === "refused" && reply.why === "slow";
      passSilent = false;
    }
    if (reply.t !== "signed") return waiting2.done(null);
    const signed = reply.event;
    if (waiting2.session) {
      const grant = reply.device;
      const checked = verifyRoomPass(signed, { origin: location.origin, session: waiting2.session, ...grant ? { device: grant } : {} });
      const theirs = checked.ok && checked.value.pubkey === pubkey;
      return waiting2.done(theirs ? signed : null, theirs && grant && checked.value.device ? grant : void 0);
    }
    if (!waiting2.asked) return waiting2.done(null);
    const marked = Array.isArray(signed?.tags) && signed.tags.some((t) => t[0] === WORLD_TAG && t[1] === cleanOrigin(location.origin));
    waiting2.done(verifyEvent2(signed) && signed.pubkey === pubkey && marked && isWhatWasAsked(waiting2.asked, signed) ? signed : null);
  };
  void (async () => {
    try {
      const there = opts.at ? async (address) => address : toLocal;
      signerUrl = await there(real.signer);
      windowAt = await there(real.window);
      origin = new URL(signerUrl).origin;
      if (disposed) return;
      frame = document.createElement("iframe");
      frame.title = "Signer";
      frame.setAttribute("aria-hidden", "true");
      frame.tabIndex = -1;
      frame.setAttribute("allow", "");
      frame.referrerPolicy = "no-referrer";
      frame.style.cssText = "position:fixed;left:-10px;top:-10px;width:1px;height:1px;border:0;visibility:hidden;pointer-events:none";
      addEventListener("message", onMessage);
      frame.addEventListener("load", () => {
        for (const after of [0, 400, 1200, 3e3]) {
          setTimeout(() => {
            if (!answered && !disposed) tell({ t: "state", id: `s${++n}` });
          }, after);
        }
      });
      frame.src = signerUrl;
      document.body.append(frame);
    } catch {
    }
  })();
  const vrAsk = (part) => state === "unlocked" && !!frame && vr.includes(part);
  const walletOf = (r) => ({ balance: r.balance, mints: r.mints, ...r.claimed !== void 0 ? { claimed: r.claimed } : {} });
  const fromPhone = (mode, ok) => {
    const nothing = { opened: false, done: Promise.resolve(false) };
    if (!windowAt || paymentFirst()) return nothing;
    let win = null;
    try {
      win = window.open(`${new URL(windowAt).origin}/headset/${mode}`, "bitlogin-headset", "popup");
    } catch {
      win = null;
    }
    if (!win) return askWindowHeld(askedName(new URL(windowAt).host)), nothing;
    const opened = win;
    beginSignIn(opened);
    const done = new Promise((answer) => {
      const look = setInterval(() => {
        if (!opened.closed || disposed) return;
        clearInterval(look);
        tell({ t: "state", id: `s${++n}` });
        setTimeout(() => answer(ok()), 1500);
      }, 400);
    });
    return { opened: true, done };
  };
  const passWithGrant = (session) => {
    if (state !== "unlocked" || !frame) return Promise.resolve(null);
    const id = `p${++n}`;
    return new Promise((answer) => {
      const done = (pass, grant) => answer(pass ? { pass, ...grant ? { device: grant } : {} } : null);
      let timer = setTimeout(() => {
        const waiting2 = pending.get(id);
        if (!waiting2) return;
        heardSince = false;
        tell({ t: "state", id: `s${++n}` });
        waiting2.timer = timer = setTimeout(() => {
          pending.delete(id);
          passSlow = false;
          passSilent = makesPasses || !heardSince;
          done(null);
        }, 3e3);
      }, 5e3);
      pending.set(id, { session, done, timer });
      tell({ t: "pass", id, session });
    });
  };
  return {
    get state() {
      return state;
    },
    get pubkey() {
      return pubkey;
    },
    get name() {
      return name;
    },
    get picture() {
      return picture;
    },
    get about() {
      return about;
    },
    get family() {
      return family;
    },
    get device() {
      return device;
    },
    get passSlow() {
      return passSlow;
    },
    get passSilent() {
      return passSilent;
    },
    get guest() {
      return guest;
    },
    get remembered() {
      return remembered;
    },
    get more() {
      return more;
    },
    get offers() {
      return offers2;
    },
    get unanswered() {
      return named && waited && state === "none" && !disposed;
    },
    get asking() {
      return asking && state === "none" && !disposed;
    },
    get signingIn() {
      return signingInNow && !disposed;
    },
    retry() {
      if (!named || state !== "none" || disposed || !frame) return false;
      again++;
      asking = true;
      reload();
      wait();
      changed();
      return true;
    },
    get copy() {
      return origin && origin !== real.origin ? origin : null;
    },
    // The signer's real address, never a development server's copy of it: it is what the visitor should recognise.
    get host() {
      try {
        return new URL(real.origin).host;
      } catch {
        return null;
      }
    },
    get commentLine() {
      return agentsHere && state === "unlocked" && guest !== true ? commentLine : null;
    },
    get filesAtOnce() {
      return filesAtOnce;
    },
    get own() {
      return state !== "none" && frame && ownOffered() && guest !== true && !device ? ownFiles : null;
    },
    useOwnFiles(o = {}) {
      ownSite = { name: cleanLine(o.name, 48), saves: cleanLine(o.saves, 48) };
      wantOwn();
    },
    get panel() {
      return !test && clientSignsInAt() === real.origin;
    },
    get page() {
      return test || !windowAt ? null : windowAt;
    },
    unlock() {
      return state !== "none" && !paymentFirst() && !!showPage(true);
    },
    signInFromPhone() {
      if (state === "none" || state === "unlocked" && guest !== true || !windowAt) return { opened: false, done: Promise.resolve(false) };
      return fromPhone("", () => state === "unlocked" && guest !== true);
    },
    createFromPhone() {
      if (state !== "unlocked" || guest !== true || !windowAt) return { opened: false, done: Promise.resolve(false) };
      return fromPhone("#create", () => state === "unlocked" && guest !== true);
    },
    secureInWindow() {
      if (state !== "unlocked" || guest !== true || !windowAt || paymentFirst()) return false;
      try {
        const opened = window.open(`${windowAt}${test ? "?signer=test" : ""}#secure`, "nswp-connect", "popup,width=460,height=660");
        if (!opened) return askWindowHeld(askedName(new URL(windowAt).host)), false;
        shownForRow(opened, false, false);
        beginSignIn(opened);
        return true;
      } catch {
        return false;
      }
    },
    paymentFirst,
    get vr() {
      return vr;
    },
    get confirming() {
      if (!confirming) return null;
      const { ask: _ask, ...shown } = confirming;
      return shown;
    },
    confirm(yes, file, account) {
      const c = confirming;
      if (!c || !frame) return false;
      const age = Date.now() - c.shown;
      if (yes && age < VR_CONFIRM.guardMs || age > VR_CONFIRM.withinMs) return false;
      if (yes && c.what === "pick" && !c.files?.some((f) => f.id === file)) return false;
      const offered = c.what === "allow" && c.accounts?.some((a) => a.n === account);
      if (yes && c.what === "allow" && !offered) return false;
      confirming = null;
      changed();
      const id = `c${++n}`;
      answering.set(id, c.ask);
      const personal = put.get(c.ask);
      if (personal) {
        personal.no = !yes;
        if (yes) {
          personal.yes = true;
          const { finish } = personal;
          personal.finish = (reply) => {
            const how = howAnswered(c, personal.heard ?? null);
            for (const fn of [...answeredHeard]) fn(how);
            finish(reply);
          };
        }
        personal.since = Date.now();
        clearTimeout(personal.timer);
        personal.timer = setTimeout(() => {
          put.delete(c.ask);
          answering.delete(id);
          personal.finish(null);
        }, ASK_PERSON_MS);
      }
      tell({ t: "confirmed", id, confirm: c.confirm, yes, ...yes && file ? { file } : {}, ...c.what === "allow" ? { answer: yes ? "allow" : "no", ...offered ? { account } : {} } : {} });
      return true;
    },
    get allowInVr() {
      return allowInVr;
    },
    askAllow() {
      if (!allowInVr || !frame) return Promise.resolve("refused");
      return new Promise((done) => {
        void putToThem({ t: "allow", id: `al${++n}` }, (reply) => reply.t === "state" ? true : null, { within: 3e3, drawn: () => done("drawn") }).then(() => done("refused"));
      });
    },
    vrOff() {
      if (!vr.length) return;
      vr = [];
      confirming = null;
      changed();
      tell({ t: "vrOff", id: `o${++n}` });
    },
    onAnswered(fn) {
      answeredHeard.add(fn);
      return () => void answeredHeard.delete(fn);
    },
    onRefusedWords(fn) {
      wordsHeard.add(fn);
      return () => wordsHeard.delete(fn);
    },
    walletState() {
      if (!vrAsk("wallet")) return Promise.resolve(null);
      return askAbout({ t: "walletState", id: `ws${++n}` }, (reply) => reply.t === "wallet-state" ? walletOf(reply) : null);
    },
    walletReceive(sats, mint) {
      if (!vrAsk("wallet") || !Number.isSafeInteger(sats) || sats < 1) return Promise.resolve(null);
      return askAbout({ t: "walletReceive", id: `wr${++n}`, sats, ...mint ? { mint } : {} }, (reply) => reply.t === "invoice" ? { invoice: reply.invoice, quote: reply.quote, sats: reply.sats } : null);
    },
    walletClaim(quote) {
      if (!vrAsk("wallet") || !quote || quote.length > 200) return Promise.resolve(null);
      return askAbout({ t: "walletClaim", id: `wc${++n}`, quote }, (reply) => reply.t === "wallet-state" ? walletOf(reply) : null);
    },
    async walletSend(invoice) {
      const answer = await walletSendAnswer(invoice);
      return answer.is === "paid" ? { preimage: answer.preimage } : null;
    },
    walletSendAnswer,
    walletTake(token) {
      const asked = token.trim();
      if (!vrAsk("wallet") || !VR_TOKEN.test(asked)) return Promise.resolve(null);
      return putToThem({ t: "walletTake", id: `wt${++n}`, token: asked }, (reply) => reply.t === "wallet-state" ? walletOf(reply) : null);
    },
    filesList() {
      if (!vrAsk("files")) return Promise.resolve(null);
      return askAbout({ t: "filesList", id: `fl${++n}` }, (reply) => reply.t === "files" ? reply.files : null);
    },
    fileOpen(file) {
      if (!vrAsk("files") || !/^[A-Za-z0-9_-]{1,80}$/.test(file)) return Promise.resolve(null);
      return askAbout({ t: "fileOpen", id: `fo${++n}`, file }, (reply) => reply.t === "file" ? { name: reply.name, type: reply.type, bytes: reply.bytes } : null);
    },
    fileSave(file) {
      const name2 = cleanFileName2(file.name);
      const bytes = cleanFileBytes2(file.bytes);
      if (!vrAsk("files") || !name2 || !bytes) return Promise.resolve(null);
      return putToThem({ t: "fileSave", id: `fv${++n}`, name: name2, type: cleanFileType(file.type), bytes, private: file.private !== false }, (reply) => reply.t === "file-saved" ? { name: reply.name, size: reply.size, private: reply.private } : null);
    },
    propose(note) {
      const asked = { kind: note.kind, content: note.content, tags: note.tags ?? [] };
      if (state !== "unlocked" || !frame || !PROPOSE_KINDS.includes(asked.kind)) return Promise.resolve(null);
      return putToThem({ t: "propose", id: `r${++n}`, event: asked }, (reply) => {
        if (reply.t !== "signed") return null;
        const signed = reply.event;
        const marked = Array.isArray(signed?.tags) && signed.tags.some((t) => t[0] === WORLD_TAG && t[1] === cleanOrigin(location.origin));
        return verifyEvent2(signed) && signed.pubkey === pubkey && marked && isWhatWasAsked(asked, signed) ? signed : null;
      });
    },
    wallet() {
      if (state !== "unlocked" || !frame) return Promise.resolve(null);
      return putToThem({ t: "wallet", id: `v${++n}` }, (reply) => reply.t === "wallet" ? cleanWalletUri(reply.uri) || null : null);
    },
    saveFile(file) {
      const name2 = cleanFileName2(file.name);
      const bytes = cleanFileBytes2(file.bytes);
      if (state !== "unlocked" || !frame || !name2 || !bytes) return Promise.resolve(null);
      return putToThem(
        { t: "file-save", id: `fs${++n}`, name: name2, type: cleanFileType(file.type), bytes, private: file.private !== false },
        (reply) => (
          // An address is passed on only for a public file, and only if it names exactly the bytes that were offered.
          reply.t === "file-saved" ? { name: reply.name, size: reply.size, private: reply.private, url: !reply.private && reply.url && fileUrlNames(reply.url, bytes) ? reply.url : null } : null
        )
      );
    },
    saveFiles(batch, progress) {
      const title = cleanBatchTitle(batch?.title);
      const asked = Array.isArray(batch?.files) ? batch.files : [];
      const files = asked.map((f) => ({ name: cleanFileName2(f?.name), type: cleanFileType(f?.type), bytes: cleanFileBytes2(f?.bytes) }));
      const sound = files.length > 0 && files.length <= FILE_BATCH.files && files.every((f) => f.name && f.bytes) && files.reduce((sum, f) => sum + f.bytes.length, 0) <= FILE_BATCH.bytes;
      if (state !== "unlocked" || !frame || !filesAtOnce || !title || !sound) return Promise.resolve(null);
      const given = files;
      const hashes = given.map((f) => fileHash2(f.bytes));
      const request = { t: "file-save-batch", id: `fb${++n}`, title, files: given, ...batch.post === true ? { post: true } : {} };
      return putToThem(
        request,
        (reply) => {
          if (reply.t !== "files-saved") return null;
          const out = given.map(() => null);
          let stranger = false;
          for (const f of reply.files) {
            const at = hashes.findIndex((hash, i) => hash === f.sha256 && out[i] === null);
            if (at < 0 || !urlNamesHash(f.url, f.sha256)) stranger = true;
            else out[at] = { sha256: f.sha256, url: f.url, size: f.size, already: f.already === true };
          }
          const partial = reply.partial === true || out.some((f) => f === null);
          return { files: out, partial, reason: reply.reason ?? (partial ? stranger || reply.partial !== true ? "not-these-bytes" : null : null) };
        },
        progress ? { progress } : {}
      );
    },
    pickFile() {
      if (state !== "unlocked" || !frame) return Promise.resolve(null);
      return putToThem({ t: "file-pick", id: `fp${++n}` }, (reply) => reply.t === "file" ? { name: reply.name, type: reply.type, bytes: reply.bytes, url: reply.url && fileUrlNames(reply.url, reply.bytes) ? reply.url : null } : null);
    },
    async tip(o) {
      return (await tipAnswer(o)).is === "paid";
    },
    tipAnswer,
    async buy(listing) {
      const answer = await this.buyAnswer(listing);
      if (answer.is !== "bought") return null;
      const { is: _is, ...got } = answer;
      return got;
    },
    async buyAnswer(listing) {
      const asked = cleanListing(listing) || cleanThingSold(listing);
      if (state !== "unlocked" || !frame || !asked) return { is: "unanswered" };
      if (paymentFirst()) return { is: "refused", words: refusedWords(PAYMENT_FIRST) };
      const id = `b${++n}`;
      const answer = putToThem(
        { t: "buy", id, listing: asked },
        (reply) => {
          if (reply.t === "unconfirmed") return { is: "unconfirmed", order: reply.order ?? null };
          if (reply.t === "refused" && reply.why === "slow") return { is: "refused", words: BUY_TOO_OFTEN, why: "slow" };
          if (reply.t === "refused") return reply.why === "declined" ? { is: "declined" } : reply.why === "unclear" ? { is: "unanswered" } : reply.words ? { is: "refused", words: reply.words } : null;
          if (reply.t !== "bought") return null;
          const checked = readReceipt(reply.receipt, { listing: asked, buyer: pubkey ?? "" });
          return checked.ok ? { is: "bought", ...checked.receipt, event: reply.receipt, delivery: reply.delivery ?? null, proof: reply.proof ?? null } : { is: "unconfirmed", order: null };
        },
        { whole: true, money: true }
      );
      return unlessClosed(id, answer.then((a) => a ?? { is: "unanswered" }));
    },
    async have(listing) {
      const answer = await haveAnswer(listing);
      if (answer.is !== "yours") return null;
      const { is: _is, ...got } = answer;
      return got;
    },
    haveAnswer,
    async pay(invoice) {
      const answer = await payAnswer(invoice);
      return answer.is === "paid" ? { preimage: answer.preimage, proven: answer.proven } : null;
    },
    payAnswer,
    lock() {
      if (state === "unlocked") tell({ t: "lock", id: `l${++n}` });
    },
    sign(note) {
      if (state !== "unlocked" || !frame) return Promise.resolve(null);
      const asked = { kind: note.kind, content: note.content, tags: note.tags ?? [] };
      const id = `q${++n}`;
      return new Promise((done) => {
        const timer = setTimeout(() => {
          pending.delete(id);
          done(null);
        }, 8e3);
        pending.set(id, { asked, done, timer });
        tell({ t: "sign", id, event: asked });
      });
    },
    pass(session) {
      return passWithGrant(session).then((got) => got?.pass ?? null);
    },
    passWithGrant,
    save(slot, data) {
      if (state !== "unlocked" || !frame || !cleanSlot(slot) || !fitsInSave(data)) return Promise.resolve(null);
      return askAbout({ t: "save", id: `s${++n}`, slot, data }, (reply) => reply.t === "signed" && verifyEvent2(reply.event) && looksLikeSave(reply.event, pubkey) ? reply.event : null);
    },
    find(slot) {
      if (state !== "unlocked" || !frame || !cleanSlot(slot)) return Promise.resolve(null);
      return askAbout({ t: "find", id: `f${++n}`, slot }, (reply) => reply.t === "found" ? reply.d : null);
    },
    open(event) {
      if (state !== "unlocked" || !frame || !verifyEvent2(event) || !looksLikeSave(event, pubkey)) return Promise.resolve(null);
      return askAbout({ t: "open", id: `o${++n}`, event }, (reply) => reply.t === "opened" ? { slot: reply.slot, data: reply.data, at: reply.at } : null);
    },
    want(asked) {
      const wanted = cleanMore([...asked]).filter((name2) => offers2 ? offers2.includes(name2) : name2 !== "own-files");
      if (state === "none" || !frame || wanted.length === 0) return false;
      tell({ t: "want", id: `w${++n}`, more: wanted });
      return true;
    },
    follow(list, change) {
      const add = "add" in change ? change.add : void 0;
      const remove = "remove" in change ? change.remove : void 0;
      if (state !== "unlocked" || !frame || !more.includes("follows") || !isHex642(add ?? remove)) return Promise.resolve(null);
      return askAbout({ t: "follow", id: `w${++n}`, list, ...add ? { add } : { remove } }, (reply) => reply.t === "signed" && isFollowAsked(reply.event, { list, ...add ? { add } : { remove }, pubkey }) ? reply.event : null);
    },
    guests(o) {
      if (state !== "unlocked" || !frame || !pubkey || !isListSubject(o.world) || !isHex642(o.key)) return Promise.resolve(null);
      if (o.list === null && o.none !== true) return Promise.resolve(null);
      const asked = { list: o.list, subject: o.world, change: o.change, key: o.key, pubkey };
      return putToThem({ t: "guests", id: `g${++n}`, world: o.world, list: o.list, change: o.change, key: o.key, ...o.none === true ? { none: true } : {} }, (reply) => reply.t === "signed" && isOwnerListAsked(reply.event, asked) ? reply.event : null);
    },
    seal(to, text) {
      const words = cleanMessage(text);
      if (state !== "unlocked" || !frame || !more.includes("messages") || !isHex642(to) || !words) return Promise.resolve(null);
      return askAbout({ t: "seal", id: `m${++n}`, to, text: words }, (reply) => reply.t === "sealed" && isSealAsked(reply, { pubkey, to, text: words }) ? { message: reply.message, seals: reply.seals } : null);
    },
    unwrap(wrap) {
      if (state !== "unlocked" || !frame || !more.includes("messages") || !looksLikeWrap(wrap, pubkey ?? "")) return Promise.resolve(null);
      return askAbout({ t: "unwrap", id: `m${++n}`, event: wrap }, (reply) => reply.t === "message" && (reply.message.from === pubkey || reply.message.to.includes(pubkey ?? "")) ? reply.message : null);
    },
    reach(relays) {
      if (state !== "unlocked" || !frame || !more.includes("messages")) return Promise.resolve(null);
      return askAbout({ t: "reach", id: `m${++n}`, relays: [...relays] }, (reply) => reply.t === "signed" && isReachAsked(reply.event, { pubkey, relays }) ? reply.event : null);
    },
    get canRelayPublish() {
      return relayAsThem;
    },
    relayPublish(event) {
      if (state !== "unlocked" || !frame || !relayAsThem || event.pubkey !== pubkey) return Promise.resolve(null);
      return askAbout({ t: "relayPublish", id: `rp${++n}`, event }, (reply) => {
        if (reply.t !== "relayPublished") return null;
        if (reply.room !== void 0) relayRoom = { who: event.pubkey, share: reply.room };
        return { ok: reply.ok, ...reply.room === void 0 ? {} : { room: reply.room }, ...reply.said ? { said: reply.said } : {}, ...reply.why ? { why: reply.why } : {} };
      }, 6e4);
    },
    get relayRoom() {
      return state === "unlocked" && relayRoom?.who === pubkey ? relayRoom.share : null;
    },
    sessionsAuth(relay, challenge) {
      if (state !== "unlocked" || !frame || typeof relay !== "string" || relay.length > 300 || !cleanChallenge(challenge)) return Promise.resolve(null);
      return askAbout({ t: "sessionsAuth", id: `s${++n}`, relay, challenge }, (reply) => reply.t === "signed" && isSessionsAuthAsked(reply.event, { pubkey, relay, challenge }) ? reply.event : null);
    },
    sessionsSeal(to, text, replyTo) {
      const words = cleanSessionsText(text);
      if (state !== "unlocked" || !frame || !isHex642(to) || !words || replyTo !== void 0 && !isHex642(replyTo)) return Promise.resolve(null);
      const asked = { pubkey, to, text: words, ...replyTo ? { replyTo } : {} };
      return askAbout({ t: "sessionsSeal", id: `s${++n}`, to, text: words, ...replyTo ? { replyTo } : {} }, (reply) => reply.t === "sessionsSealed" && isSessionsSealAsked(reply, asked) ? { message: reply.message, seals: reply.seals } : null);
    },
    sessionsOpen(wrap) {
      if (state !== "unlocked" || !frame || !looksLikeWrap(wrap, pubkey ?? "")) return Promise.resolve(null);
      return askAbout({ t: "sessionsOpen", id: `s${++n}`, event: wrap }, (reply) => {
        if (reply.t === "refused") return reply.why === "not-sessions" ? "not-sessions" : null;
        return reply.t === "sessionsMessage" && pubkey ? readSessionsMessage(reply.message, pubkey) : null;
      });
    },
    score(world, board, score, said = {}) {
      if (state !== "unlocked" || !frame) return Promise.resolve(null);
      const more2 = { ...said.title ? { title: said.title } : {}, ...said.format === "time" ? { format: "time" } : {} };
      return askAbout({ t: "score", id: `c${++n}`, world, board, score, ...more2 }, (reply) => reply.t === "signed" && isScoreAsked(reply.event, { pubkey, world, board, score, ...more2, origin: location.origin }) ? reply.event : null);
    },
    bagAdd(item, bag) {
      const asked = itemCoordinate(item);
      if (state !== "unlocked" || !frame || !asked || !(guest === true || more.includes("items"))) return Promise.resolve({ refused: null });
      return askAbout(
        { t: "bagAdd", id: `ba${++n}`, item: asked, ...bag ? { bag } : {} },
        (reply) => reply.t === "bagAdded" ? isBagAdded(reply.event, { pubkey, item: asked }) ? { event: reply.event, had: reply.had === true } : { refused: null } : reply.t === "refused" ? { refused: BAG_ADD_REFUSALS.includes(reply.why) ? reply.why : null } : null,
        BAG_ADD_WAIT_MS
      ).then((got) => got ?? { refused: null });
    },
    look(parts, model) {
      if (state !== "unlocked" || !frame || !pubkey) return Promise.resolve({ refused: null });
      if (guest === true) return Promise.resolve({ refused: "guest" });
      const asked = {};
      for (const part of LOOK_ASK_PARTS) {
        if (parts?.[part] === void 0) continue;
        const value = lookAskValue(part, parts[part]);
        if (!value) return Promise.resolve({ refused: "parts" });
        asked[part] = value;
      }
      if (model !== void 0 && !isLookAskModel(model)) return Promise.resolve({ refused: "model" });
      const m = model && { url: model.url, format: model.format, sha256: model.sha256, ...model.height !== void 0 ? { height: model.height } : {}, ...model.thumb ? { thumb: { url: model.thumb.url, sha256: model.thumb.sha256 } } : {} };
      if (Object.keys(asked).length === 0 && !m) return Promise.resolve({ refused: "parts" });
      const who = pubkey;
      return putToThem(
        { t: "look", id: `l${++n}`, look: asked, ...m ? { model: m } : {} },
        (reply) => reply.t === "signed" ? verifyEvent2(reply.event) && isLookAsked(reply.event, { pubkey: who, parts: asked, ...m ? { model: m } : {} }) ? { event: reply.event } : { refused: null } : reply.t === "refused" ? { refused: LOOK_REFUSALS.includes(reply.why) ? reply.why : null } : null
      ).then((got) => got ?? { refused: null });
    },
    item(made) {
      if (state !== "unlocked" || !frame || !pubkey) return Promise.resolve({ refused: null });
      if (guest === true) return Promise.resolve({ refused: "guest" });
      if (!made?.item || !made.files?.model) return Promise.resolve({ refused: "item" });
      const who = pubkey;
      let unanswered = false;
      return putToThem(
        { t: "item", id: `i${++n}`, ...itemAskOf(made) },
        (reply) => {
          if (reply.t === "signed") {
            const files = verifyEvent2(reply.event) ? isItemAsked(reply.event, { pubkey: who, item: made.item, files: made.files }) : null;
            return files ? { event: reply.event, files } : { refused: null };
          }
          return reply.t === "refused" ? { refused: ITEM_REFUSALS.includes(reply.why) ? reply.why : null } : null;
        },
        { unanswered: () => unanswered = true }
      ).then((got) => got ?? (unanswered ? { refused: null, unanswered: true } : { refused: null }));
    },
    achieve(world, achievement, title) {
      if (state !== "unlocked" || !frame) return Promise.resolve(null);
      return askAbout({ t: "achieve", id: `a${++n}`, world, achievement, title }, (reply) => reply.t === "signed" && isAchievementAsked(reply.event, { pubkey, world, id: achievement, title, origin: location.origin }) ? reply.event : null);
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    },
    whenAnswered(ms) {
      if (answered || disposed) return Promise.resolve();
      return new Promise((done) => {
        const go = () => {
          clearTimeout(timer);
          firstAnswer.delete(go);
          done();
        };
        const timer = setTimeout(go, ms);
        firstAnswer.add(go);
      });
    },
    dispose() {
      endSignIn();
      disposed = true;
      ownFiles.lost();
      for (const go of [...firstAnswer]) go();
      clearTimeout(waiting);
      removeEventListener("message", onMessage);
      frame?.remove();
      frame = null;
      for (const w of pending.values()) {
        clearTimeout(w.timer);
        w.done(null);
      }
      pending.clear();
      for (const k of kept2.values()) {
        clearTimeout(k.timer);
        k.answer(null);
      }
      kept2.clear();
      state = "none";
    }
  };
}

// packages/sdk/src/ui/vr-way.ts
import { VR_CONFIRM as VR_CONFIRM2 } from "@nswp/core";

// packages/sdk/src/ui/identity.ts
import { encodeNpub as encodeNpub2, getPublicKey, shortNpub as shortNpub3, signerAt as signerAt2, verifyRoomPass as verifyRoomPass2 } from "@nswp/core";

// packages/sdk/src/front-room.ts
import { ACCESS_MOST, accessFor, cleanAccess, cleanListing as cleanListing2, DEFAULT_RELAYS as DEFAULT_RELAYS2, isHex64 as isHex643, LIST_KIND, listD, LISTING_KIND, listingSeller, OWNER_LIST_LIMITS, parseManifest, priceWords, readListing, readReceipt as readReceipt2, isOwnerListAsked as isOwnerListAsked2, resolveOwnerList, scopeOfChange, shortNpub as shortNpub2, worldSubject, WORLD_KIND } from "@nswp/core";
var GATE_TIMES = { grace: 120, look: 300, goodFor: 86400 };
var LISTS_KEY = "nswp:owner-lists";
function rememberedLists() {
  try {
    const kept2 = JSON.parse(globalThis.localStorage?.getItem(LISTS_KEY) ?? "{}");
    return kept2 && typeof kept2 === "object" && !Array.isArray(kept2) ? kept2 : {};
  } catch {
    return {};
  }
}
function rememberList(d, event) {
  try {
    const all = { ...rememberedLists(), [d]: event };
    const kept2 = Object.entries(all).sort((a, b) => (b[1]?.created_at ?? 0) - (a[1]?.created_at ?? 0)).slice(0, 24);
    globalThis.localStorage?.setItem(LISTS_KEY, JSON.stringify(Object.fromEntries(kept2)));
  } catch {
  }
}
var GOOD_KEY = "nswp:receipts:good";
function goodAt() {
  try {
    const kept2 = JSON.parse(globalThis.localStorage?.getItem(GOOD_KEY) ?? "{}");
    return kept2 && typeof kept2 === "object" && !Array.isArray(kept2) ? kept2 : {};
  } catch {
    return {};
  }
}
function keepGood(fulfillment, at) {
  try {
    const all = Object.entries({ ...goodAt(), [fulfillment]: at }).filter(([, t]) => typeof t === "number").sort((a, b) => b[1] - a[1]).slice(0, 40);
    globalThis.localStorage?.setItem(GOOD_KEY, JSON.stringify(Object.fromEntries(all)));
  } catch {
  }
}
async function askService(receipt) {
  if (typeof fetch !== "function") return "unknown";
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 6e3);
    const res = await fetch(`${receipt.issuer.service}/entitlements/${encodeURIComponent(receipt.fulfillment)}/status`, { credentials: "omit", cache: "no-store", redirect: "error", referrerPolicy: "no-referrer", signal: ctl.signal }).finally(() => clearTimeout(timer));
    if (!res.ok) return "unknown";
    const said = await res.json();
    if (!said || typeof said !== "object") return "unknown";
    return said.revokedAt === void 0 || said.revokedAt === null ? "stands" : "taken-back";
  } catch {
    return "unknown";
  }
}
function unreadWords(why) {
  switch (why) {
    case "no-relay":
      return "What it costs couldn't be read just now: no relay answered. It is being asked for again.";
    case "not-found":
      return "Its listing wasn't found on the relays asked, so it can't be bought here yet. It is being asked for again.";
    case "too-cheap":
      return "Its listing is priced under 500 sats, the least anything is sold for, so it isn't offered.";
    case "other-seller":
    case "not-signed":
      return "Its listing isn't signed by this world's own key, so it isn't offered.";
    case "not-for-sale":
      return "It isn't for sale just now.";
    case "unknown-service":
      return "It is sold through a service this world can't take a receipt from, so it isn't offered.";
    case "shared":
      return "Its price is divided between several people, which isn't switched on yet, so it isn't offered.";
    case "not-for-here":
      return "Its listing is for somewhere else, so it isn't offered here.";
    default:
      return "Its listing doesn't read, so it isn't offered.";
  }
}
function untilWords(until) {
  if (until === null) return "for good";
  try {
    return `until ${new Date(until * 1e3).toLocaleString(void 0, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}`;
  } catch {
    return "for now";
  }
}
function createPaidGate(opts) {
  const now = opts.now ?? (() => Date.now());
  const sec = () => Math.floor(now() / 1e3);
  const watchers = /* @__PURE__ */ new Set();
  let state = opts.listings && opts.listings.length === 0 ? "free" : "checking";
  let reason = "";
  let listings = [];
  let ownRelays = [];
  let worldName = "";
  const offers2 = /* @__PURE__ */ new Map();
  const unread = /* @__PURE__ */ new Map();
  let held = null;
  const takenBack = /* @__PURE__ */ new Set();
  const asked = /* @__PURE__ */ new Map();
  let endsAt = 0;
  let buying = false;
  let closedBuy = null;
  const closedIs = () => closedBuy && !isOpen() && closedBuy.me === (opts.signer()?.pubkey ?? null) ? closedBuy.is : "";
  const isOpen = () => state === "open";
  let refusal = "";
  let changing = false;
  let starting = null;
  let disposed = false;
  let round = 0;
  let endTimer;
  let graceTimer;
  let retryTimer;
  let lookTimer;
  let retries = 0;
  let unwatch = null;
  let seeking2 = 0;
  let seekTimer;
  let paid2 = false;
  let lists = null;
  let listState = "none";
  let ownerBlocked = [];
  let namedOnly = false;
  let takesGuests = true;
  let guestItems = true;
  let byInvitation = false;
  let inviteState = "none";
  let invited = [];
  let listRetries = 0;
  let listTimer;
  const changed = () => {
    for (const fn of [...watchers]) {
      try {
        fn();
      } catch {
      }
    }
  };
  const set = (next, why2) => {
    if (state === next && reason === why2) return;
    state = next;
    reason = why2;
    changed();
  };
  const shut = (why2) => {
    clearTimeout(endTimer);
    clearTimeout(graceTimer);
    endsAt = 0;
    held = null;
    set("shut", why2);
  };
  const believe = (event, listing, buyer) => {
    if (!buyer || !listings.includes(listing)) return null;
    const read = readReceipt2(event, { listing, buyer, now: sec() });
    return read.ok && !takenBack.has(read.receipt.fulfillment) ? { ...read.receipt, event } : null;
  };
  const lasts = (r) => r.expiresAt === null || r.expiresAt * 1e3 > now();
  const best = (all) => all.filter((r) => !!r && lasts(r)).sort((a, b) => a.expiresAt === null ? -1 : b.expiresAt === null ? 1 : b.expiresAt - a.expiresAt)[0] ?? null;
  const openUp = (r) => {
    held = r;
    clearTimeout(endTimer);
    clearTimeout(graceTimer);
    endsAt = 0;
    if (r.expiresAt !== null) endTimer = setTimeout(() => void look(true), Math.max(0, Math.min(r.expiresAt * 1e3 - now(), 2 ** 31 - 1)));
    const was = state;
    set("open", "");
    if (was === "open") changed();
  };
  const takeBought = (event, wanted) => {
    const receipt = event ? believe(event, wanted, opts.signer()?.state === "unlocked" ? opts.signer().pubkey : null) : null;
    if (!receipt || disposed) {
      changed();
      return false;
    }
    if (isBlocked(receipt.buyer)) {
      shut("blocked");
      return false;
    }
    keepGood(receipt.fulfillment, now());
    asked.set(receipt.fulfillment, now());
    round++;
    openUp(receipt);
    return true;
  };
  const ending = () => {
    held = null;
    clearTimeout(endTimer);
    clearTimeout(graceTimer);
    endsAt = now() + GATE_TIMES.grace * 1e3;
    graceTimer = setTimeout(() => {
      if (state === "ending") shut("run-out");
    }, GATE_TIMES.grace * 1e3);
    set("ending", "run-out");
  };
  const askAbout = async (r) => {
    asked.set(r.fulfillment, now());
    const said = await (opts.status ?? askService)(r).catch(() => "unknown");
    if (said === "stands") keepGood(r.fulfillment, now());
    if (said === "taken-back") takenBack.add(r.fulfillment);
    return said;
  };
  const take = async (r, mine) => {
    const last = Math.max(goodAt()[r.fulfillment] ?? 0, r.issuedAt * 1e3);
    const fresh = now() - last < GATE_TIMES.goodFor * 1e3;
    const due = now() - (asked.get(r.fulfillment) ?? 0) >= GATE_TIMES.look * 1e3;
    if (fresh) {
      openUp(r);
      if (!due) return;
      const said2 = await askAbout(r);
      if (disposed || held?.fulfillment !== r.fulfillment) return;
      if (said2 === "taken-back") return shut("taken-back");
      if (said2 === "unknown" && now() - Math.max(goodAt()[r.fulfillment] ?? 0, r.issuedAt * 1e3) >= GATE_TIMES.goodFor * 1e3) shut("unchecked");
      return;
    }
    const said = due ? await askAbout(r) : "unknown";
    if (disposed || mine !== round) return;
    if (said === "stands") return openUp(r);
    if (state !== "ending") shut(said === "taken-back" ? "taken-back" : "unchecked");
  };
  const look = async (ended = false) => {
    if (disposed || state === "free") return;
    const mine = ++round;
    const signer = opts.signer();
    if (signer && !unwatch) unwatch = signer.onChange(() => void look());
    const buyer = signer?.state === "unlocked" ? signer.pubkey : null;
    if (!signer && seeking2 < 10) {
      seeking2++;
      clearTimeout(seekTimer);
      seekTimer = setTimeout(() => void look(), 3e3);
    }
    if (isBlocked(buyer)) return shut("blocked");
    if (byInvitation) {
      if (!signer || !buyer) return shut(signer ? "signed-out" : "no-signer");
      if (inviteState === "reading" || listState === "reading") return;
      if (!isInvited(buyer)) return shut("not-invited");
      if (!paid2) return set("open", "");
    }
    if (!paid2) {
      if (lists && buyer && listState === "reading") return;
      return set("open", "");
    }
    if (!signer || !buyer) return shut(signer ? "signed-out" : "no-signer");
    if (held && held.buyer !== buyer) held = null;
    const got = await Promise.all(listings.map((l) => signer.have(l).then((r) => r ? believe(r.event, l, buyer) : null).catch(() => null)));
    if (disposed || mine !== round) return;
    const found = best([...got, held && !takenBack.has(held.fulfillment) ? held : null]);
    if (found) return take(found, mine);
    if (state === "ending") return;
    if (ended && state === "open") return ending();
    shut(reason === "taken-back" || reason === "unchecked" || reason === "run-out" ? reason : "nothing-held");
  };
  const readOffers = async () => {
    const want = listings.filter((l) => !offers2.has(l));
    if (!want.length || disposed) return;
    const name = (l) => l.slice(71);
    const filter = { kinds: [LISTING_KIND], authors: [...new Set(want.map(listingSeller))], "#d": want.map(name) };
    await askSoon(filter, { own: ownRelays, usual: opts.relays ?? DEFAULT_RELAYS2, ...opts.query ? { query: opts.query } : {}, now }, (got, whole) => {
      if (disposed) return;
      const answered = !!got && Object.values(got.relays).some((said) => said === "eose");
      for (const l of want) {
        const newest = (got?.events ?? []).filter((e) => e && e.kind === LISTING_KIND && e.pubkey === listingSeller(l) && Array.isArray(e.tags) && e.tags.some((t) => t[0] === "d" && t[1] === name(l))).sort((a, b) => b.created_at - a.created_at)[0];
        if (!newest) {
          if (whole) unread.set(l, answered ? "not-found" : "no-relay");
          continue;
        }
        const read = readListing(newest, l);
        offers2.delete(l);
        if (!read.ok) unread.set(l, read.why);
        else if (read.listing.for && worldName && read.listing.for !== `${WORLD_KIND}:${read.listing.seller}:${worldName}`) unread.set(l, "not-for-here");
        else {
          offers2.set(l, read.listing);
          unread.delete(l);
        }
      }
      changed();
      if (!whole) return;
      clearTimeout(retryTimer);
      if ([...unread.values()].some((w) => w === "no-relay" || w === "not-found")) retryTimer = setTimeout(() => void readOffers(), Math.min(2e4 * 2 ** retries++, GATE_TIMES.look * 1e3));
    });
  };
  const rootOf = (subject) => lists?.root ?? [subject.split(":")[1]];
  const isKeeper = (key) => !!lists && lists.subjects.some((s) => rootOf(s).includes(key));
  const isBlocked = (key) => !!lists && !!key && ownerBlocked.includes(key) && !isKeeper(key);
  const isInvited = (key) => isKeeper(key) || inviteState === "read" && invited.includes(key) || inviteState === "unanswered" && invited.includes(key);
  const chooseList = (scope, events, answered) => {
    const kept2 = rememberedLists();
    const people = /* @__PURE__ */ new Set();
    let state2 = "not-found";
    let found = false;
    for (const subject of lists.subjects) {
      const d = listD(scope, subject);
      const root = rootOf(subject);
      const all = [...events, ...kept2[d] ? [kept2[d]] : []];
      const r = resolveOwnerList(all, { scope, subject, root, now: sec() });
      const newest = all.filter((e) => e && e.kind === LIST_KIND && root.includes(e.pubkey) && e.created_at <= sec() + OWNER_LIST_LIMITS.ahead && Array.isArray(e.tags) && e.tags.some((t) => t[0] === "d" && t[1] === d)).sort((a, b) => b.created_at - a.created_at || (a.id < b.id ? -1 : 1))[0];
      if (newest && (!kept2[d] || newest.created_at > kept2[d].created_at || newest.created_at === kept2[d].created_at && newest.id < kept2[d].id)) rememberList(d, newest);
      if (r.ok) {
        for (const key of r.entries) people.add(key);
        state2 = "read";
        found = true;
      } else if (r.reason !== "not_found" && !found) state2 = "unreadable";
    }
    return { people: [...people].sort(), state: answered ? state2 : "unanswered" };
  };
  const applyLists = (events, answered = true) => {
    if (!lists) return;
    const blocks = chooseList("user-deny", events, answered);
    listState = blocks.state;
    let differs = blocks.people.join() !== ownerBlocked.join();
    ownerBlocked = blocks.people;
    if (byInvitation) {
      const invites = chooseList("user-allow", events, answered);
      differs ||= invites.people.join() !== invited.join() || invites.state !== inviteState;
      inviteState = invites.state;
      invited = invites.state === "read" || invites.state === "unanswered" ? invites.people : [];
    }
    if (differs) changed();
  };
  const readLists = async () => {
    if (!lists || disposed) return;
    const scopes = byInvitation ? ["user-deny", "user-allow"] : ["user-deny"];
    const filter = { kinds: [LIST_KIND], authors: [...new Set(lists.subjects.flatMap(rootOf))], "#d": lists.subjects.flatMap((s) => scopes.map((scope) => listD(scope, s))) };
    const got = await askWell(filter, { own: ownRelays, usual: opts.relays ?? DEFAULT_RELAYS2, ...opts.query ? { query: opts.query } : {}, now }).catch(() => null);
    if (disposed) return;
    const answered = !!got && Object.values(got.relays).some((said) => said === "eose");
    applyLists(got?.events ?? [], answered);
    clearTimeout(listTimer);
    if (answered) listRetries = 0;
    else listTimer = setTimeout(() => void readLists().then(() => look()), Math.min(2e4 * 2 ** listRetries++, GATE_TIMES.look * 1e3));
  };
  const begin = async () => {
    let access = null;
    let file = null;
    try {
      file = await (opts.manifest ?? (() => fetch("/.well-known/nswp.json", { cache: "no-cache", credentials: "omit" }).then((r) => r.ok ? r.json() : null)))();
      const parsed = parseManifest(file);
      if (parsed.ok) {
        const worlds = Object.values(parsed.value.worlds);
        access = accessFor(parsed.value, opts.url ?? `${location.origin}${location.pathname}`) ?? (worlds.length === 1 ? accessFor(parsed.value, worlds[0].entry.url) : null);
        ownRelays = parsed.value.relays;
      }
    } catch {
      access = null;
    }
    if (disposed) return;
    if (!access) {
      set("shut", "no-manifest");
      clearTimeout(retryTimer);
      retryTimer = setTimeout(() => void begin(), Math.min(15e3 * 2 ** retries++, GATE_TIMES.look * 1e3));
      return;
    }
    retries = 0;
    worldName = access.d;
    namedOnly = access.namedOnly;
    takesGuests = access.takesGuests;
    guestItems = access.guestItems;
    listings = cleanAccess(opts.listings ? [...opts.listings] : access.listings, access.sellers);
    const named = file?.worlds?.[access.d]?.access;
    const meant = opts.listings ? opts.listings.length > 0 : Array.isArray(named) ? named.length > 0 : named !== void 0;
    paid2 = meant;
    byInvitation = access.byInvitation;
    if ((access.keepers || byInvitation) && access.sellers.length) {
      lists = { root: access.keepers, subjects: access.sellers.map((key) => worldSubject(key, access.d)) };
      listState = "reading";
      if (byInvitation) inviteState = "reading";
    }
    if (!meant && !lists) return set("free", "");
    if (meant && listings.length === 0) return set("shut", "not-own");
    if (lists) {
      const remembered = lists.subjects.some((s) => rememberedLists()[listD("user-deny", s)] || byInvitation && rememberedLists()[listD("user-allow", s)]);
      if (remembered) {
        applyLists([]);
        void readLists().then(() => look());
      } else await readLists();
      if (disposed) return;
    }
    if (meant) void readOffers();
    const signer = opts.signer();
    if (signer) await signer.whenAnswered(4e3).catch(() => void 0);
    if (disposed) return;
    if (signer && !unwatch) unwatch = signer.onChange(() => void look());
    lookTimer = setInterval(() => void (lists ? readLists().then(() => look()) : look()), GATE_TIMES.look * 1e3);
    await look();
  };
  if (state !== "free") void begin();
  const offerList = () => listings.flatMap((l) => offers2.has(l) ? [{ listing: l, name: offers2.get(l).name, sats: offers2.get(l).sats, term: offers2.get(l).term, words: priceWords(offers2.get(l)) }] : []);
  const host = () => opts.signer()?.host ?? "your sign-in address";
  const signedIn = () => opts.signer()?.state === "unlocked";
  const why = () => {
    if (state === "free" || state === "open" || state === "checking") return "";
    if (state === "ending") return "Your time here has run out. This part closes in two minutes. Buy again to stay.";
    if (reason === "no-manifest") return "This world couldn't read its own list of what it is sold by, so the way stays shut. It is being read again.";
    if (reason === "not-own") return "What this world says it is sold by isn't its own to sell, so nothing here can be bought. That is the world's to put right.";
    if (reason === "blocked") return "The owner of this world has asked you not to come in.";
    if (reason === "not-invited") {
      if (inviteState === "not-found") return "This world is by invitation, and its owner's list of who is invited wasn't found. Only its owner may go in until it is.";
      if (inviteState === "unreadable") return "This world is by invitation, and its owner's list of who is invited doesn't read, so only its owner may go in.";
      if (inviteState === "unanswered" && !invited.length) return "This world is by invitation, and its owner's list of who is invited couldn't be read just now. It is being asked for again.";
      return "This world is by invitation, and its owner hasn't invited you.";
    }
    if (byInvitation && (reason === "signed-out" || reason === "no-signer") && !paid2) return reason === "signed-out" ? "This world is by invitation. Sign in, so it can see whether you are invited." : "This world is by invitation, and sign-in is done at a sign-in address: this world was given none for you.";
    const list = offerList();
    const firstUnread = [...unread.values()][0];
    const sale = list.length ? `Past here is for people who have bought it: ${list.map((o) => `${o.name}, ${o.words}`).join("; or ")}.` : `Past here is for people who have bought it. ${firstUnread ? unreadWords(firstUnread) : "What it costs is being read."}`;
    if (reason === "no-signer") return `${sale} Buying is done at a sign-in address, and this world was given none for you.`;
    if (reason === "signed-out") return `${sale} Sign in to buy, or to show what you already hold.`;
    if (reason === "taken-back") return `The pass you held was taken back by the service that sold it. ${sale}`;
    if (reason === "unchecked") return "The service that sold your pass couldn't be asked whether it still stands, and it was last checked more than a day ago. The way opens when it answers.";
    if (reason === "run-out") return `Your time here has run out. ${sale}`;
    return sale;
  };
  return {
    get state() {
      return state;
    },
    get open() {
      return state === "free" || state === "open" || state === "ending";
    },
    get reason() {
      return reason;
    },
    get why() {
      return why();
    },
    get offers() {
      return offerList();
    },
    get read() {
      return !paid2 || offers2.size > 0 || unread.size > 0;
    },
    get until() {
      return state === "open" && held ? held.expiresAt : null;
    },
    get signedIn() {
      return signedIn();
    },
    get ownerBlocked() {
      return ownerBlocked;
    },
    get namedOnly() {
      return namedOnly;
    },
    get takesGuests() {
      return takesGuests;
    },
    get guestItems() {
      return guestItems;
    },
    get lists() {
      return listState;
    },
    get byInvitation() {
      return byInvitation;
    },
    get invites() {
      return inviteState;
    },
    get invited() {
      return byInvitation && lists ? [.../* @__PURE__ */ new Set([...invited, ...lists.subjects.flatMap(rootOf)])].sort() : null;
    },
    get host() {
      return host();
    },
    get buying() {
      return buying;
    },
    get closedBuy() {
      return closedIs();
    },
    get keeper() {
      const signer = opts.signer();
      return signer && signer.state === "unlocked" && signer.pubkey && isKeeper(signer.pubkey) ? signer.pubkey : null;
    },
    get guests() {
      return byInvitation ? [...invited] : null;
    },
    async changeList(change, key) {
      const signer = opts.signer();
      const me = signer?.state === "unlocked" ? signer.pubkey : null;
      if (disposed || !lists || !signer || !me || !isKeeper(me)) return { ok: false, said: "Only one of this world's keepers, signed in here, can change who comes in." };
      if (!isHex643(key)) return { ok: false, said: "That isn't someone's key." };
      if (isKeeper(key)) return { ok: false, said: "That's one of this world's keepers: always let in, and never kept out." };
      const scope = scopeOfChange(change);
      if (scope === "user-allow" && !byInvitation) return { ok: false, said: "This world isn't by invitation, so there is no list of who is let in." };
      if (changing) return { ok: false, said: "One change at a time: the last is still with your sign-in address." };
      const subject = lists.subjects.find((s) => rootOf(s).includes(me));
      const d = listD(scope, subject);
      const found = rememberedLists()[d] ?? null;
      let none = false;
      if (!found) {
        const standing = scope === "user-deny" ? listState : inviteState;
        if (standing === "reading" || standing === "unanswered") return { ok: false, said: "The list couldn't be read just now, so it isn't changed: one started now could wipe a list a relay is holding. Try again in a moment." };
        const what = `${change} ${key}`;
        if (!starting || starting.what !== what || sec() - starting.at > 60) {
          starting = { what, at: sec() };
          return { ok: false, again: true, said: `No ${scope === "user-allow" ? "guest" : "block"} list for this world was found. Press again to start one, naming only them.` };
        }
        none = true;
      }
      starting = null;
      changing = true;
      changed();
      const signed = await signer.guests({ world: subject, list: found, change, key, ...none ? { none: true } : {} }).catch(() => null);
      changing = false;
      if (!signed || disposed || !isOwnerListAsked2(signed, { list: found, subject, change, key, pubkey: me })) {
        changed();
        return { ok: false, said: signed ? "Nothing changed: your sign-in window said no, or can't change this world's list yet." : refusedWords("Nothing changed: your sign-in window said no, or can't change this world's list yet.") };
      }
      rememberList(d, signed);
      applyLists([signed]);
      void look();
      const sent = await sendWell(signed, { own: ownRelays, usual: opts.relays ?? DEFAULT_RELAYS2, ...opts.publish ? { publish: opts.publish } : {}, ...opts.query ? { query: opts.query } : {}, now }).catch(() => null);
      const done = change === "allow" ? "Invited." : change === "unallow" ? "Taken off the list." : change === "block" ? "Kept out." : "No longer kept out.";
      if (!sent || sent.took === 0) return { ok: true, said: `${done} It holds here, but no relay took the list yet, so nobody else sees the change.` };
      return { ok: true, said: `${done} Anyone can read this list.` };
    },
    get refusal() {
      return refusal;
    },
    async buy(listing) {
      refusal = "";
      const wanted = cleanListing2(listing ?? offerList()[0]?.listing ?? "");
      const signer = opts.signer();
      if (disposed || buying || !wanted || !offers2.has(wanted) || !signer || signer.state !== "unlocked") return false;
      if (state === "free" || state === "open" || reason === "blocked" || isBlocked(signer.pubkey)) return false;
      if (closedIs() === "checking") return false;
      if (closedIs() === "unknown") {
        await look();
        closedBuy = null;
        changed();
        return isOpen();
      }
      closedBuy = null;
      const me = signer.pubkey;
      buying = true;
      changed();
      const answer = signer.buyAnswer ? await signer.buyAnswer(wanted).catch(() => null) : null;
      if (answer?.is === "refused" && answer.why === "slow") refusal = answer.words;
      const got = signer.buyAnswer ? answer?.is === "bought" ? answer : null : await signer.buy(wanted).catch(() => null);
      buying = false;
      if (answer?.is === "unanswered" && answer.later) {
        const mine = closedBuy = { me, is: "checking" };
        const still = () => !disposed && !isOpen() && opts.signer()?.pubkey === me;
        void closedWord(answer.later).then(async (word) => {
          if (word?.is === "declined" || word?.is === "bought" || !still()) return;
          await look();
          if (closedBuy !== mine || mine.is !== "checking" || !still()) return;
          mine.is = "unknown";
          changed();
        });
        void answer.later.then((after) => {
          if (!still()) return;
          if (after.is === "bought") return void takeBought(after.event, wanted);
          if (after.is !== "declined" || closedBuy !== mine) return;
          mine.is = "not-paid";
          changed();
        });
      }
      return takeBought(got?.event ?? null, wanted);
    },
    async check() {
      if (state === "free" || disposed) return;
      if (reason === "no-manifest") return begin();
      retries = 0;
      await Promise.all([readOffers(), readLists()]);
      await look();
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    },
    info() {
      return { state, open: state === "free" || state === "open" || state === "ending", reason, why: why(), offers: offerList(), unread: Object.fromEntries(unread), until: state === "open" && held ? held.expiresAt : null, endsAt: endsAt ? Math.round(endsAt / 1e3) : null, signedIn: signedIn(), buying, listings: [...listings], lists: listState, changing, ownerBlocked: ownerBlocked.length, namedOnly, takesGuests, guestItems, byInvitation, invites: inviteState, invited: invited.length };
    },
    dispose() {
      disposed = true;
      clearTimeout(endTimer);
      clearTimeout(graceTimer);
      clearTimeout(retryTimer);
      clearTimeout(seekTimer);
      clearTimeout(listTimer);
      clearInterval(lookTimer);
      unwatch?.();
      watchers.clear();
    }
  };
}
function addGateControls(controls, gate, opts = {}) {
  const section = opts.section ?? "travel";
  const signIn = opts.signIn ?? (() => controls.run("signer"));
  let saidFor = "";
  let waitsFor = null;
  let closedWas = "";
  let buyRow = null;
  const opened = (offer) => {
    waitsFor = null;
    buyRow?.clear();
    controls.say(`Bought: ${offer.name}. The way is open ${untilWords(gate.until)}.`);
  };
  const thenBuy = (listing) => async () => {
    const open = () => gate.state === "open" || gate.state === "free";
    const decided = () => open() || gate.signedIn && gate.state !== "checking" && gate.reason !== "signed-out";
    await new Promise((ok) => {
      if (decided()) return ok();
      const stop = gate.onChange(() => decided() && done());
      const late = setTimeout(() => done(), 15e3);
      const done = () => {
        stop();
        clearTimeout(late);
        ok();
      };
    });
    if (open()) return "The way is open.";
    const offer = gate.offers.find((o) => o.listing === listing);
    if (!offer || !showing()) return gate.why;
    controls.signal(`show:${section}`);
    return `${offer.name} is ${offer.words}. Buy is here, in the menu, and nothing is paid before you say yes.`;
  };
  const press = (listing) => {
    const offer = gate.offers.find((o) => o.listing === listing) ?? gate.offers[0];
    if (gate.signedIn && guestHere(controls)) return signInFirst(controls, "Sign in to buy.", offer ? { then: thenBuy(offer.listing) } : void 0);
    if (!gate.signedIn) {
      if (!signIn()) return controls.say("No sign-in address answered here, so nothing can be bought just now. Reload the page to try again.");
      if (offer) void Promise.resolve().then(() => wishOnceSignedIn(controls, { then: thenBuy(offer.listing) }));
      return;
    }
    if (!offer) {
      controls.say("Asking again what this costs.");
      return void gate.check();
    }
    if (gate.buying) return controls.say(`${gate.host} is still asking. Answer there.`);
    if (gate.closedBuy === "checking") return controls.say(CHECKING_PAID);
    const row = rowHere(controls, void 0, () => showing() && gate.offers.some((o) => o.listing === offer.listing));
    if (gate.closedBuy === "unknown") {
      waitsFor ??= offer;
      controls.say(row.working("Looking for your receipt\u2026"));
      return void gate.buy(offer.listing).then((theirs) => {
        row.clear();
        if (theirs) return void (waitsFor && opened(waitsFor));
        controls.say(NO_RECEIPT_YET);
      });
    }
    buyRow = row;
    if (row.working(`Asking ${askedName(gate.host)}\u2026`, `${offer.name}: ${offer.words}`)) controls.say(`${gate.host} is asking: ${offer.name}, ${offer.words}. Say yes there, and the way opens.`);
    vrOrAside(
      controls,
      "buy",
      () => {
        const buying = gate.buy(offer.listing).then((bought) => {
          if (bought) return opened(offer);
          if (gate.refusal) return controls.say(row.no(NOT_PAID, NOT_PAID_SOON, gate.refusal));
          if (gate.closedBuy) {
            waitsFor = offer;
            return controls.say(row.working(CHECKING_PAID));
          }
          row.clear();
          controls.say("That didn't finish, and the way is still shut. If you did pay, press Buy again: what you paid is looked for first, and you see what is left to pay before anything goes.");
        });
        return { shown: true, gone: buying };
      },
      "buy"
    );
  };
  const showing = () => (gate.state === "shut" || gate.state === "ending") && gate.reason !== "no-manifest" && gate.reason !== "not-own" && gate.reason !== "no-signer" && gate.reason !== "blocked" && gate.reason !== "not-invited";
  for (let i = 0; i < ACCESS_MOST; i++) {
    const offer = () => gate.offers[i];
    controls.add({
      id: i === 0 ? "gate-buy" : `gate-buy-${i + 1}`,
      section,
      icon: "key",
      tone: "primary",
      hotbar: i === 0,
      short: () => gate.closedBuy === "checking" ? "Checking\u2026" : gate.closedBuy === "unknown" ? "Look again" : gate.signedIn ? "Buy" : "Sign in",
      // With nothing that could be read, the first row is still a way to sign in and show what is held, or to ask again.
      label: () => {
        const o = offer();
        if (o && gate.closedBuy === "checking") return CHECKING_PAID;
        if (o && gate.closedBuy === "unknown") return `We don't know yet whether ${o.name} is paid. Look again`;
        if (o) return `${gate.signedIn && guestHere(controls) ? "Secure this account to buy" : gate.signedIn ? "Buy" : "Sign in to buy"} ${o.name}: ${o.words}`;
        if (gate.byInvitation && !gate.signedIn) return "Sign in, to show you are invited";
        return gate.signedIn ? "Ask again what this costs" : "Sign in, to show what you hold";
      },
      hidden: () => !showing() || !offer() && (i > 0 || gate.offers.length > 0),
      act: () => press(offer()?.listing)
    });
  }
  const refresh = () => {
    const closed = gate.state === "shut" || gate.state === "ending";
    if (!gate.signedIn) waitsFor = null;
    if (gate.state === "open" && waitsFor) opened(waitsFor);
    if (gate.closedBuy !== closedWas) {
      closedWas = gate.closedBuy;
      const offer = waitsFor;
      if (closedWas === "not-paid") controls.say(buyRow && offer ? buyRow.no(NOT_PAID, `${offer.name}: ${offer.words}`) : NOT_PAID);
      if (closedWas === "unknown" && offer) controls.say(buyRow ? buyRow.unknown(`Your ${offer.sats} sats may have gone.`, () => press(offer.listing), paymentClosed(offer.sats)) : paymentClosed(offer.sats));
      if (closedWas === "not-paid") waitsFor = null;
    }
    if (!closed) saidFor = "";
    else if (saidFor !== gate.state && (gate.state === "ending" || gate.read || !showing())) {
      saidFor = gate.state;
      controls.say(gate.why);
    }
    controls.signal("gate");
  };
  gate.onChange(refresh);
  refresh();
  addOwnersScreen(controls, gate, opts);
  return { refresh, press };
}
var SCREEN_MOST = 40;
function addOwnersScreen(controls, gate, opts) {
  let profiles = null;
  const nameOf = (key) => profiles?.get(key)?.name || shortNpub2(key);
  const typed = [];
  const rows = /* @__PURE__ */ new Set();
  const inHeadset = () => !!opts.presenting?.();
  const stepOut = "Take the headset off to change who comes in: your sign-in window can't be shown in here.";
  controls.addSection({
    id: "guests",
    label: "Who comes in",
    icon: "people",
    note: () => {
      if (!gate.keeper) return "";
      const lists = [];
      if (gate.byInvitation) lists.push(gate.invites === "read" ? `${count(gate.guests?.length ?? 0, "person", "people")} invited` : gate.invites === "not-found" ? "nobody invited yet" : "who is invited couldn't be read just now");
      lists.push(gate.lists === "read" || gate.lists === "not-found" ? `${count(gate.ownerBlocked.length, "person", "people")} kept out` : "who is kept out couldn't be read just now");
      return `Anyone can read this list. ${capital(lists.join(", "))}.${inHeadset() ? ` ${stepOut}` : ""}`;
    }
  });
  const listed = () => [...gate.guests ?? [], ...gate.ownerBlocked];
  const isGuest = (key) => (gate.guests ?? []).includes(key);
  const change = (key, what) => {
    if (inHeadset()) return controls.say(stepOut);
    const name = nameOf(key);
    const asking = what === "allow" ? `let ${name} in` : what === "unallow" ? `take ${name} off the list` : what === "block" ? `block ${name}` : `unblock ${name}`;
    controls.say(`${gate.host || "Your sign-in address"} is asking you to ${asking}. Say yes there.`);
    void gate.changeList(what, key).then((r) => {
      controls.say(r.ok ? `${name}: ${r.said}` : r.said);
      refresh();
    });
  };
  const people = () => {
    if (!gate.keeper) return [];
    const me = gate.keeper;
    const all = [...listed(), ...opts.here?.() ?? [], ...opts.follows?.() ?? [], ...typed];
    return [...new Set(all)].filter((k) => isHex643(k) && k !== me).slice(0, SCREEN_MOST);
  };
  const addRows = (key) => {
    controls.add(
      {
        id: `guests-allow-${key}`,
        section: "guests",
        icon: "door",
        hidden: () => !gate.keeper || !gate.byInvitation,
        label: () => isGuest(key) ? `${nameOf(key)}: invited. Take them off the list` : `Let ${nameOf(key)} in`,
        short: () => isGuest(key) ? "Take off" : "Let in",
        act: () => change(key, isGuest(key) ? "unallow" : "allow")
      },
      {
        id: `guests-block-${key}`,
        section: "guests",
        icon: "exit",
        tone: "warn",
        hidden: () => !gate.keeper,
        label: () => gate.ownerBlocked.includes(key) ? `${nameOf(key)}: kept out. Unblock them` : `Block ${nameOf(key)}`,
        short: () => gate.ownerBlocked.includes(key) ? "Unblock" : "Block",
        act: () => change(key, gate.ownerBlocked.includes(key) ? "unblock" : "block")
      }
    );
  };
  controls.add({
    id: "guests-copied",
    section: "guests",
    icon: "you",
    hidden: () => !gate.keeper,
    // A row typed into: the key is pasted or typed in the menu's own box and taken at the press. So it works in a
    // world shown in its client's frame, which a browser never lets read what was copied. Where the menu has no box
    // (a headset's console draws the row as a button), what was copied is read, as before.
    kind: "field",
    fits: "plain",
    about: "a key",
    label: "Add someone by key (npub1\u2026)",
    short: "By key",
    act: async (given) => {
      let text = given ?? "";
      if (given === void 0) {
        try {
          text = await (opts.copied ? opts.copied() : navigator.clipboard.readText());
        } catch {
          return controls.say(copiedRefused("Copy someone's key (npub1\u2026)"));
        }
      }
      const key = keyIn(text);
      if (!key) return controls.say("That isn't someone's key. Copy their npub1\u2026 and press again.");
      if (key === gate.keeper) return controls.say("That's your own key: you are always let in.");
      typed.unshift(key);
      refresh();
      controls.say(`${nameOf(key)} is in the list below: let them in, or block them.`);
    }
  });
  const refresh = () => {
    const now = people();
    if (now.length && !profiles) {
      profiles = createProfiles(opts.names ? { query: opts.names } : {});
      profiles.onChange(() => controls.signal("gate"));
    }
    if (now.length) void profiles?.fetch(now);
    for (const key of [...rows]) {
      if (now.includes(key)) continue;
      controls.remove(`guests-allow-${key}`);
      controls.remove(`guests-block-${key}`);
      rows.delete(key);
    }
    for (const key of now) {
      if (rows.has(key)) continue;
      addRows(key);
      rows.add(key);
    }
  };
  gate.onChange(refresh);
  refresh();
}
var count = (n, one, many) => `${n} ${n === 1 ? one : many}`;
var capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// packages/sdk/src/people.ts
import { DEFAULT_RELAYS as DEFAULT_RELAYS3, FOLLOWS_KIND, followsIn, isFollowAsked as isFollowAsked2, isHex64 as isHex644, newestFollows, publishEvent as publishEvent2, queryRelays as queryRelays2, verifyEvent as verifyEvent3 } from "@nswp/core";
var KEPT_MOST = 4e5;
var FRESH_MS2 = 6e4;
function createPeople(opts) {
  const { hand } = opts;
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays2;
  const publish = opts.publish ?? publishEvent2;
  const usual = () => opts.relays ?? DEFAULT_RELAYS3;
  const store = (() => {
    if (opts.storage !== void 0) return opts.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  })();
  const watchers = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of watchers) fn();
  };
  const keyFor = (who) => `nswp:follows:${who}`;
  const readKept = (who) => {
    try {
      const kept2 = JSON.parse(store?.getItem(keyFor(who)) ?? "null");
      return verifyEvent3(kept2) && kept2.kind === FOLLOWS_KIND && kept2.pubkey === who ? kept2 : null;
    } catch {
      return null;
    }
  };
  const keep = (list) => {
    try {
      const text = JSON.stringify(list);
      if (text.length <= KEPT_MOST) store?.setItem(keyFor(list.pubkey), text);
      else store?.removeItem(keyFor(list.pubkey));
    } catch {
    }
  };
  const ownRelays = (key) => relaysOf(key, { usual: usual(), mine: true, query, publish, now });
  let known = null;
  let looking = null;
  let offered = null;
  const look = async (who) => {
    const kept2 = readKept(who);
    const onNewer = (later) => {
      const newer = newestFollows(later.events.filter((e) => verifyEvent3(e)), who);
      if (!newer || !known || known.who !== who || known.list && newer.created_at <= known.list.created_at) return;
      keep(newer);
      known = { ...known, list: newer, answered: true };
      changed();
    };
    const got = await askOwn({ kinds: [FOLLOWS_KIND], authors: [who], limit: 4 }, who, { usual: usual(), mine: { kept: kept2 }, query, publish, timeoutMs: 4e3, now, onNewer }).catch(() => null);
    const answered = !!got && got.state !== "unreached";
    const own = got?.own ?? [];
    const found = newestFollows((got?.events ?? []).filter((e) => verifyEvent3(e)), who);
    const list = found && kept2 ? kept2.created_at > found.created_at ? kept2 : found : found ?? kept2;
    if (kept2 && list === kept2 && answered && (!found || found.id !== kept2.id)) void sendWell(kept2, { own, usual: usual(), publish, query, now }).catch(() => null);
    if (list && list !== kept2) keep(list);
    if (hand.pubkey() !== who) return;
    known = { who, list, answered, own, at: now() };
    changed();
  };
  const load = async (fresh = false) => {
    const who = hand.pubkey();
    if (!who) {
      if (known) {
        known = null;
        changed();
      }
      return null;
    }
    if (known && known.who !== who) known = null;
    if (!fresh && known && now() - known.at < FRESH_MS2) return followsIn(known.list);
    looking ??= look(who).finally(() => {
      looking = null;
    });
    await looking;
    return known && known.who === who ? followsIn(known.list) : null;
  };
  const change = async (pubkey, adding, name) => {
    const who = hand.pubkey();
    const them = name || "them";
    if (!who) return { ok: false, why: "signed-out", said: "Sign in to follow people." };
    if (!isHex644(pubkey) || pubkey === who) return { ok: false, why: "refused", said: "That isn't someone who can be followed." };
    if (!hand.ready()) return { ok: false, why: "not-allowed", said: "This place hasn't been let change who you follow." };
    await load(true);
    const at = known && known.who === who ? known : null;
    if (!at) return { ok: false, why: "unreachable", said: "Your follow list couldn't be looked for. Nothing was changed." };
    const list = at.list;
    if (!list) {
      if (!at.answered) return { ok: false, why: "unreachable", said: "No relay could be reached to find who you follow, so nothing was changed. Try again in a moment." };
      if (!adding) return { ok: false, why: "already", said: `You don't follow ${them}.` };
      if (!offered || offered.who !== pubkey || now() - offered.at > 12e4) {
        offered = { who: pubkey, at: now() };
        return { ok: false, why: "no-list", said: `No follow list of yours was found. If you follow nobody yet, press again to start one with ${them}.` };
      }
    }
    offered = null;
    const follows = followsIn(list).includes(pubkey);
    if (adding === follows) return { ok: true, why: "already", said: adding ? `You already follow ${them}.` : `You don't follow ${them}.` };
    const asked = adding ? { add: pubkey } : { remove: pubkey };
    const signed = await hand.change(list, asked).catch(() => null);
    if (!signed && cameToNothing()) return { ok: false, why: "failed", said: "That didn't work. Who you follow is as it was." };
    if (!signed || !isFollowAsked2(signed, { list, ...asked, pubkey: who })) return { ok: false, why: "refused", said: signed ? "It couldn't be signed. Who you follow is as it was." : refusedWords("It couldn't be signed. Who you follow is as it was.") };
    keep(signed);
    known = { who, list: signed, answered: true, own: known?.own ?? [], at: now() };
    changed();
    const sent = await sendWell(signed, { own: await ownRelays(who), usual: usual(), publish, query, now }).catch(() => null);
    if (!sent || sent.took === 0) return { ok: false, why: "not-sent", said: `Signed, but no relay took it. It is kept on this device and will be sent again.` };
    return { ok: true, said: adding ? `You follow ${them}. Anyone can see who you follow.` : `You no longer follow ${them}.` };
  };
  return {
    follows: () => known && known.who === hand.pubkey() ? followsIn(known.list) : null,
    isFollowing(pubkey) {
      return known && known.who === hand.pubkey() && (known.list || known.answered) ? followsIn(known.list).includes(pubkey) : null;
    },
    load,
    follow: (pubkey, name = "") => change(pubkey, true, name),
    unfollow: (pubkey, name = "") => change(pubkey, false, name),
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    }
  };
}

// packages/sdk/src/relay-room.ts
import { BITRELAY, cleanRelayUrl, DEFAULT_RELAYS as DEFAULT_RELAYS4, getTagValue, isHex64 as isHex645, publishEvent as publishEvent3, queryRelays as queryRelays3, RELAY_PICK, SAVE_KIND, verifyEvent as verifyEvent4, WRAP_KIND } from "@nswp/core";
var HAND_OVER_MS = 1e4;
var ASKED = "rejected: auth-required: sign in as the author";
var FULL = "rejected: restricted: your storage on BitRelay is full";
var NO_MORE_TODAY = "rejected: rate-limited: no more records today on BitRelay; more after 00:00 UTC";
var SAME_MOST = 3;
var ANSWER_MS = 9e4;
var REMEMBERED = 200;
var DAY_MS = 24 * 3600 * 1e3;
var handing = /* @__PURE__ */ new WeakMap();
var handedBy = (signer) => {
  let mine = handing.get(signer);
  if (!mine) {
    const made = { asked: null, words: ASKED, unclaimed: null, spent: null, records: /* @__PURE__ */ new Map(), last: Promise.resolve(), finished: null, given: Promise.resolve(), sending: 0, again: null };
    handing.set(signer, mine = made);
    signer.onChange(() => {
      if (made.asked !== signer.pubkey) made.asked = null;
      if (made.unclaimed !== signer.pubkey) made.unclaimed = null;
      if (made.spent?.who !== signer.pubkey) made.spent = null;
    });
  }
  return mine;
};
var pause = (ms) => new Promise((done) => setTimeout(() => done(null), ms));
var OWED_KEY = "nswp:bitrelay-owed";
var OWED = { most: 300, forMs: 30 * DAY_MS };
var deviceStore = () => {
  try {
    return globalThis.localStorage ?? null;
  } catch {
    return null;
  }
};
var readOwed = (store) => {
  const all = {};
  try {
    const kept2 = JSON.parse(store?.getItem(OWED_KEY) ?? "null");
    for (const [who, theirs] of Object.entries(kept2 && typeof kept2 === "object" ? kept2 : {})) {
      if (!isHex645(who) || !theirs || typeof theirs !== "object") continue;
      const good = Object.entries(theirs).filter((e) => Array.isArray(e[1]) && isHex645(e[1][0]) && Number.isFinite(e[1][1]) && Number.isFinite(e[1][2]));
      if (good.length) all[who] = Object.fromEntries(good);
    }
  } catch {
  }
  return all;
};
var changeOwed = (store, who, change) => {
  const all = readOwed(store);
  const theirs = all[who] ?? {};
  if (!store || !change(theirs)) return;
  const left = Object.entries(theirs).filter(([, o]) => Date.now() - o[2] < OWED.forMs).sort((a, b) => b[1][2] - a[1][2]).slice(0, OWED.most);
  if (left.length) all[who] = Object.fromEntries(left);
  else delete all[who];
  try {
    if (Object.keys(all).length) store.setItem(OWED_KEY, JSON.stringify(all));
    else store.removeItem(OWED_KEY);
  } catch {
  }
};
var owe = (store, e) => changeOwed(store, e.pubkey, (theirs) => {
  const d = getTagValue(e, "d") ?? "";
  const had = theirs[d];
  if (had && (had[0] === e.id || had[1] > e.created_at)) return false;
  theirs[d] = [e.id, e.created_at, Date.now()];
  return true;
});
var paid = (store, who, id) => changeOwed(store, who, (theirs) => {
  const d = Object.keys(theirs).find((k) => theirs[k][0] === id);
  if (d === void 0) return false;
  delete theirs[d];
  return true;
});
var TRIED_KEY = "nswp:bitrelay-tried";
var TRIED = { times: 2, most: 100, forMs: 30 * DAY_MS };
var readTried = (store) => {
  try {
    const kept2 = JSON.parse(store?.getItem(TRIED_KEY) ?? "null");
    return Object.fromEntries(Object.entries(kept2 && typeof kept2 === "object" ? kept2 : {}).filter((e) => isHex645(e[0]) && Array.isArray(e[1]) && Number.isFinite(e[1][0]) && Number.isFinite(e[1][1])));
  } catch {
    return {};
  }
};
var noteTried = (store, id, vainly) => {
  const all = readTried(store);
  if (!store || !vainly && !all[id]) return;
  if (vainly) all[id] = [(all[id]?.[0] ?? 0) + 1, Date.now()];
  else delete all[id];
  const left = Object.entries(all).filter(([, t]) => Date.now() - t[1] < TRIED.forMs).sort((a, b) => b[1][1] - a[1][1]).slice(0, TRIED.most);
  try {
    if (left.length) store.setItem(TRIED_KEY, JSON.stringify(Object.fromEntries(left)));
    else store.removeItem(TRIED_KEY);
  } catch {
  }
};
var triedLast = (store, ids) => {
  const all = readTried(store);
  const times = (id) => (all[id]?.[0] ?? 0) < TRIED.times ? 0 : all[id][0];
  return [...ids].sort((a, b) => times(a) - times(b));
};
var ownRoomFull = (said) => /^restricted: (your\b.*\bfull\b|storage-full\b)/i.test(said);
var settles = (said) => {
  const words = said.replace(/^rejected: /, "");
  return said === "ok" || ownRoomFull(words) || /^(blocked|invalid):/.test(words) && !/\btoday\b/i.test(words);
};
function savesOwed(who, store = deviceStore()) {
  return new Set(Object.values(readOwed(store)[who] ?? {}).map((o) => o[0]));
}
var FINISH_AFTER_MS = 15e3;
var AGAIN = { firstMs: 5 * 6e4, mostMs: 30 * 6e4, soonMs: 5e3, apartMs: 6e4 };
var FETCH = { saves: 6, relays: 4, most: 12, ms: 8e3 };
var savesFrom = async (who, publish, o) => {
  const own = await relaysOf(who, { usual: o.usual(), mine: true, query: o.query, publish }).catch(() => []);
  return [...new Set([...own, ...o.usual()].map((r) => cleanRelayUrl(r)).filter((r) => !!r && r !== BITRELAY))].slice(0, FETCH.most);
};
var fetchSaves = async (ids, from, who, query, goOn) => {
  const found = /* @__PURE__ */ new Map();
  const said = {};
  for (const urls of [from.slice(0, FETCH.relays), from.slice(FETCH.relays)]) {
    const left = ids.filter((id) => !found.has(id));
    if (!left.length || !urls.length || !goOn()) continue;
    const got = await query(urls, { ids: left, authors: [who], kinds: [SAVE_KIND], limit: left.length }, FETCH.ms).catch(() => null);
    for (const e of got?.events ?? []) if (left.includes(e.id) && e.pubkey === who && e.kind === SAVE_KIND && verifyEvent4(e)) found.set(e.id, e);
    Object.assign(said, got?.relays);
  }
  return { found, said };
};
var SWITCH_MS = 1e3;
var handOne = (s, mine, event, may, store, again = false) => {
  const turn = mine.last.then(async () => {
    if (!await may()) return "not-now";
    const before = mine.records.get(event.id);
    if (before && !(again && goesAgain(before))) return "elsewhere";
    const now = { times: (before?.times ?? 0) + 1, said: mine.words, open: Date.now() + ANSWER_MS };
    mine.records.set(event.id, now);
    const answer = await s.relayPublish(event).catch(() => null);
    now.open = 0;
    if (answer?.ok) now.said = "ok";
    if (answer?.why === "not-ours") await pause(SWITCH_MS);
    if (!answer?.ok && s.pubkey !== event.pubkey) return mine.records.delete(event.id), "not-now";
    if (!answer?.said?.startsWith("restricted:") && unclear(answer)) noteTried(store, event.id, true);
    else if (answer?.ok || answer?.why === "not-ours" || settles(`rejected: ${answer?.said}`)) noteTried(store, event.id, false);
    return answer;
  });
  mine.last = Promise.race([turn, pause(HAND_OVER_MS)]);
  return turn;
};
var goesAgain = (r) => Date.now() >= r.open && r.times < SAME_MOST && !settles(r.said);
var unclear = (a) => !a || !a.ok && (a.why === "offline" || (!a.why || a.why === "full" && !!a.said) && !settles(`rejected: ${a.said}`) && !/^rate-limited:|\btoday\b/i.test(a.said ?? ""));
var noMoreToday = (s, mine, who) => void (s.pubkey === who && (mine.spent = { who, until: (Math.floor(Date.now() / DAY_MS) + 1) * DAY_MS }));
async function finishSaves(s, publish, o, again = false) {
  const who = s.pubkey;
  if (!who || !s.canRelayPublish) return;
  const mine = handedBy(s);
  if (!again && mine.finished === who) return;
  mine.finished = who;
  const goOn = () => mayGoOn(s, mine, who) && !(again && mine.sending > 0);
  const ids = triedLast(o.store, [...savesOwed(who, o.store)].filter((id) => {
    const r = mine.records.get(id);
    return !r || again && goesAgain(r);
  }));
  if (!ids.length || !goOn()) return;
  let from = null;
  let unreached = 0;
  for (let i = 0; i < ids.length; i += FETCH.saves) {
    const still = again ? savesOwed(who, o.store) : null;
    const some = ids.slice(i, i + FETCH.saves).filter((id) => !still || still.has(id));
    if (again && some.length) {
      const there = await o.query([BITRELAY], { ids: some, authors: [who], kinds: [SAVE_KIND], limit: some.length }, FETCH.ms).catch(() => null);
      for (const e of there?.events ?? []) {
        const n = some.indexOf(e.id);
        if (n >= 0) paid(o.store, who, some.splice(n, 1)[0]);
      }
      if (there?.relays[BITRELAY] !== "eose") return;
    }
    if (!some.length) continue;
    from ??= await savesFrom(who, publish, o);
    if (!from.length) return;
    const { found, said } = await fetchSaves(some, from, who, o.query, goOn);
    for (const id of some) {
      if (!goOn()) return;
      const event = found.get(id);
      if (!event) {
        if (surelyNone(said, Date.now())) paid(o.store, who, id);
        continue;
      }
      const answer = await handOne(s, mine, event, goOn, o.store, again);
      if (!answer || answer === "not-now") return;
      if (answer === "elsewhere") continue;
      if (answer.ok || answer.why === "full" && (!answer.said || ownRoomFull(answer.said)) || answer.why === "not-ours") paid(o.store, who, id);
      else if (answer.why === "unclaimed") return void (s.pubkey === who && (mine.unclaimed = who));
      else if (answer.why === "limited") return noMoreToday(s, mine, who);
      else if (answer.said?.startsWith("rate-limited:")) return;
      else if (answer.why !== "offline" && answer.said && settles(`rejected: ${answer.said}`)) paid(o.store, who, id);
      else if (++unreached > 1) return;
    }
  }
}
var mayGoOn = (s, mine, who) => s.pubkey === who && s.canRelayPublish && mine.unclaimed !== who && !(mine.spent?.who === who && Date.now() < mine.spent.until);
async function aloneAtOwed(run) {
  let mineToDo = true;
  const locks = typeof navigator === "undefined" ? void 0 : navigator.locks;
  if (!locks) return await run(), true;
  let begun = false;
  try {
    await locks.request("nswp:bitrelay-owed", { ifAvailable: true }, async (lock) => {
      mineToDo = !!lock;
      if (lock) begun = true, await run();
    });
  } catch {
    if (!begun) await run().catch(() => {
    });
  }
  return mineToDo;
}
function askAgainLater(s, finish, store) {
  const mine = handedBy(s);
  const owed = () => s.pubkey ? savesOwed(s.pubkey, store).size : 0;
  const any = () => !!s.pubkey && mayGoOn(s, mine, s.pubkey) && [...savesOwed(s.pubkey, store)].some((id) => {
    const r = mine.records.get(id);
    return !r || Date.now() < r.open || goesAgain(r);
  });
  if (mine.again) return mine.again.arm();
  const stop = () => {
    if (a.timer) clearTimeout(a.timer);
    a.timer = null;
  };
  const wait = (ms) => {
    stop();
    a.timer = setTimeout(() => void look(), ms);
    a.timer.unref?.();
  };
  const arm = () => void (!a.timer && !a.running && any() && wait(a.waitMs));
  const a = mine.again = { timer: null, waitMs: AGAIN.firstMs, at: 0, running: false, arm };
  const look = async () => {
    a.timer = null;
    if (a.running || !any()) return;
    if (mine.sending || [...mine.records.values()].some((r) => Date.now() < r.open)) return wait(AGAIN.apartMs);
    const before = owed();
    a.running = true;
    a.at = Date.now();
    const alone = await aloneAtOwed(finish).catch(() => true);
    a.running = false;
    if (!any()) return void (a.waitMs = AGAIN.firstMs);
    if (!alone || mine.sending) return wait(AGAIN.apartMs);
    a.waitMs = owed() < before ? AGAIN.firstMs : Math.min(a.waitMs * 2, AGAIN.mostMs);
    wait(a.waitMs);
  };
  const soon2 = () => void (!a.running && any() && wait(Math.max(AGAIN.soonMs, a.at + AGAIN.apartMs - Date.now())));
  if (typeof document !== "undefined") document.addEventListener?.("visibilitychange", () => document.visibilityState === "visible" && soon2());
  if (typeof window !== "undefined") window.addEventListener?.("online", soon2);
  let known = s.pubkey;
  s.onChange(() => {
    if (s.pubkey === known) return;
    known = s.pubkey;
    stop();
    a.waitMs = AGAIN.firstMs;
    arm();
  });
  arm();
}
var NOT_NOW_MS = 5e3;
var OLDER_MOST = 40;
function handOverSaves(signer, ids, o = {}) {
  const who = signer.pubkey;
  const mine = handedBy(signer);
  const store = o.storage !== void 0 ? o.storage : deviceStore();
  const run = mine.given.then(() => giveSaves(signer, who, triedLast(store, [...new Set(ids)].filter(isHex645)), { store, may: o.may ?? (() => true), most: o.most ?? OLDER_MOST, publish: sendWithRoom(() => signer, o.publish ?? publishEvent3), query: o.query ?? queryRelays3, usual: o.usual ?? (() => DEFAULT_RELAYS4) }));
  mine.given = run.catch(() => {
  });
  return run;
}
async function giveSaves(s, who, ids, o) {
  const mine = handedBy(s);
  const left = new Set(ids);
  const gone = [];
  let done = 0;
  let sent = 0;
  let vain = 0;
  const end = (why) => ({ done, left: [...left], gone, ...why ? { why } : {} });
  const has = (id) => void (left.delete(id) && done++);
  const never = (id) => void (left.delete(id) && gone.push(id));
  const stop = () => !who || s.pubkey !== who ? "signed-out" : !s.canRelayPublish || mine.unclaimed === who ? "unclaimed" : mine.spent?.who === who && Date.now() < mine.spent.until ? "today" : null;
  const mayGo = async (id) => {
    try {
      return await o.may(id);
    } catch {
      return false;
    }
  };
  const letGo = async (id) => {
    while (!stop()) {
      const may = await mayGo(id);
      if (may === "never") left.delete(id);
      if (may) return may === true;
      await pause(NOT_NOW_MS);
    }
    return false;
  };
  if (!who || !ids.length || stop()) return end(ids.length ? stop() : null);
  let from = null;
  for (let i = 0; i < ids.length; i += FETCH.saves) {
    const some = [];
    for (const id of ids.slice(i, i + FETCH.saves)) if (await letGo(id)) some.push(id);
    if (stop()) return end(stop());
    if (!some.length) continue;
    const there = await o.query([BITRELAY], { ids: some, authors: [who], kinds: [SAVE_KIND], limit: some.length }, FETCH.ms).catch(() => null);
    for (const e of there?.events ?? []) if (some.includes(e.id)) has(e.id);
    if (some.every((id) => !left.has(id))) continue;
    if (there?.relays[BITRELAY] !== "eose") return end("offline");
    from ??= await savesFrom(who, o.publish, o);
    const { found, said } = await fetchSaves(some.filter((id) => left.has(id)), from, who, o.query, () => !stop());
    if (stop()) return end(stop());
    if (!Object.values(said).includes("eose") && !found.size) return end("offline");
    for (const id of some) {
      const event = found.get(id);
      if (!left.has(id)) continue;
      if (!event) {
        if (surelyNone(said, Date.now())) never(id);
        continue;
      }
      if (sent >= o.most) return end();
      let answer = "not-now";
      while (answer === "not-now" && await letGo(id)) answer = await handOne(s, mine, event, async () => await mayGo(id) === true && !stop(), o.store);
      if (answer === "not-now") {
        if (stop()) return end(stop());
        continue;
      }
      if (answer === "elsewhere") {
        if (mine.records.get(id)?.said === "ok") has(id);
        continue;
      }
      sent++;
      const words = answer?.said ?? "";
      if (!unclear(answer)) vain = 0;
      if (answer?.ok) has(id);
      else if (answer?.why === "not-ours") never(id);
      else if (ownRoomFull(words) || answer?.why === "full" && !words) return end("full");
      else if (answer?.why === "limited" || /\b(today|daily)\b/i.test(words)) return noMoreToday(s, mine, who), end("today");
      else if (/^(blocked|invalid):/.test(words)) never(id);
      else if (answer?.why === "unclaimed") return s.pubkey === who && (mine.unclaimed = who), end("unclaimed");
      else if (words.startsWith("rate-limited:")) return end("hour");
      else if (stop() || ++vain > 1) return end(stop() ?? "offline");
    }
  }
  return end();
}
function publishWithRoom(signer, publish = publishEvent3, room = {}) {
  const store = room.storage !== void 0 ? room.storage : deviceStore();
  const send = sendWithRoom(signer, publish);
  const asks = { query: room.query ?? queryRelays3, usual: room.usual ?? (() => DEFAULT_RELAYS4), store };
  const canAsk = !!room.query || typeof document !== "undefined";
  const askOwed = (s) => canAsk && askAgainLater(s, () => finishSaves(s, send, asks, true), store);
  if (canAsk && Object.keys(readOwed(store)).length) {
    const later = (fn) => void setTimeout(fn, FINISH_AFTER_MS).unref?.();
    later(() => {
      const s = signer();
      if (!s) return;
      const go = () => void finishSaves(s, send, asks).catch(() => {
      }).then(() => askOwed(s));
      go();
      let known = s.pubkey;
      s.onChange(() => {
        if (s.pubkey !== known && (known = s.pubkey)) later(go);
      });
    });
  }
  return async (relays, event, timeoutMs, o = {}) => {
    const s = signer();
    const url = relays.find((r) => cleanRelayUrl(r) === BITRELAY);
    if (!url || event.kind !== SAVE_KIND || !s?.canRelayPublish || s.pubkey !== event.pubkey) return send(relays, event, timeoutMs, o);
    owe(store, event);
    const hear = (said) => void (said[url] !== void 0 && settles(said[url]) && paid(store, event.pubkey, event.id));
    const mine = handedBy(s);
    mine.sending++;
    try {
      const sent = await send(relays, event, timeoutMs, { ...o, onLate: (late) => (hear(late), o.onLate?.(late)) });
      hear(sent.relays);
      return sent;
    } finally {
      mine.sending--;
      askOwed(s);
    }
  };
}
function sendWithRoom(signer, publish) {
  return async (relays, event, timeoutMs, o = {}) => {
    const url = relays.find((r) => cleanRelayUrl(r) === BITRELAY);
    const s = signer();
    if (!url || !s?.canRelayPublish || s.pubkey !== event.pubkey || event.kind === WRAP_KIND) return publish(relays, event, timeoutMs, o);
    const mine = handedBy(s);
    if (mine.unclaimed === event.pubkey) return publish(relays, event, timeoutMs, o);
    const spent = () => mine.spent?.who === event.pubkey && Date.now() < mine.spent.until;
    const handOver = (late) => {
      const read = async (answer) => {
        if (!answer) return mine.words;
        if (answer.ok) return "ok";
        if (answer.why === "full") return /^restricted: .*\bfull\b/i.test(answer.said ?? "") ? `rejected: ${answer.said}` : FULL;
        if (answer.said) return `rejected: ${answer.said}`;
        if (answer.why === "limited") {
          if (s.pubkey === event.pubkey) mine.spent = { who: event.pubkey, until: (Math.floor(Date.now() / DAY_MS) + 1) * DAY_MS };
          return NO_MORE_TODAY;
        }
        if (answer.why === "unclaimed" && s.pubkey === event.pubkey) mine.unclaimed = event.pubkey;
        if (answer.why === "offline") return (await publish([url], event, timeoutMs)).relays[url] ?? "timeout";
        return mine.words;
      };
      const turn = mine.last.then(async () => {
        if (s.pubkey !== event.pubkey || mine.unclaimed === event.pubkey) return mine.words;
        const before = mine.records.get(event.id) ?? { times: 0, said: mine.words, open: 0 };
        if (before.said === "ok" || before.times >= SAME_MOST) return before.said;
        if (spent()) return NO_MORE_TODAY;
        const now = { times: before.times + 1, said: before.said, open: Date.now() + ANSWER_MS };
        mine.records.delete(event.id);
        mine.records.set(event.id, now);
        if (mine.records.size > REMEMBERED) mine.records.delete(mine.records.keys().next().value);
        const answer = s.relayPublish(event).then(read).catch(() => mine.words).then((said) => (now.open = 0, now.said = said));
        const soon2 = await Promise.race([answer, pause(HAND_OVER_MS)]);
        if (soon2 !== null) return soon2;
        void answer.then((said) => said !== mine.words && said !== "timeout" && late(said));
        return mine.words;
      });
      mine.last = turn;
      return turn;
    };
    const tellLate = (said) => o.onLate?.({ [url]: said });
    const together = async (others2, handed) => {
      const said = await (Object.values(others2).includes("ok") ? Promise.race([handed, pause(RELAY_PICK.oneMoreMs)]) : handed);
      if (said !== null) return { relays: { ...others2, [url]: said } };
      void handed.then(tellLate);
      return { relays: others2 };
    };
    if (mine.asked === event.pubkey && !spent()) {
      const handed = handOver(tellLate);
      const rest = relays.filter((r) => r !== url);
      return together(rest.length ? (await publish(rest, event, timeoutMs, o)).relays : {}, handed);
    }
    const wants = (said) => {
      if (!said?.startsWith("rejected: auth-required:")) return false;
      mine.words = said;
      if (s.pubkey === event.pubkey) mine.asked = event.pubkey;
      return true;
    };
    const sent = await publish(relays, event, timeoutMs, {
      ...o,
      onLate: (late) => wants(late[url]) ? void handOver(tellLate).then(tellLate) : o.onLate?.(late)
    });
    if (!wants(sent.relays[url])) return sent;
    const { [url]: _refused, ...others } = sent.relays;
    return together(others, handOver(tellLate));
  };
}

// packages/sdk/src/saves.ts
import { cleanSlot as cleanSlot2, DEFAULT_RELAYS as DEFAULT_RELAYS5, fitsInSave as fitsInSave2, publishEvent as publishEvent4, queryRelays as queryRelays4, RELAY_PICK as RELAY_PICK2, SAVE_KIND as SAVE_KIND2, SAVE_LIMITS, SAVE_SLOT, verifyEvent as verifyEvent5 } from "@nswp/core";
var SAVE_NEWS = {
  away: "Your account couldn't be reached, so this is the save on this device. It may not be your newest.",
  awayNone: "Your account couldn't be reached. If you have a save there, it isn't here yet.",
  otherKept: "You have a save from another device too. It is kept: open the menu, then You, to use it.",
  hereKept: "A newer save came from another device. The one from here is kept: open the menu, then You, to use it."
};
var OTHER_SAVES = { most: 3, forMs: 30 * 24 * 3600 * 1e3 };
var LOOK_FRESH_MS = 6e4;
var LOOK_MOST_MS = 6e3;
function createSaves(opts = {}) {
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays4;
  const usual = () => opts.relays ?? DEFAULT_RELAYS5;
  const signer = () => (typeof opts.signer === "function" ? opts.signer() : opts.signer) ?? null;
  const store = (() => {
    if (opts.storage !== void 0) return opts.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  })();
  const publish = publishWithRoom(signer, opts.publish ?? publishEvent4, { ...opts.query ? { query } : {}, usual, storage: store });
  const keyFor = (who, slot) => `nswp:save:${who ?? "guest"}:${slot}`;
  const time = (v) => typeof v === "number" && Number.isFinite(v) ? v : void 0;
  const readLocal = (who, slot) => {
    try {
      const kept2 = JSON.parse(store?.getItem(keyFor(who, slot)) ?? "null");
      if (!kept2 || typeof kept2.data !== "string" || typeof kept2.at !== "number") return null;
      const local = { data: kept2.data, at: kept2.at };
      for (const k of ["sent", "agreed", "tried", "guest"]) {
        const v = time(kept2[k]);
        if (v !== void 0) local[k] = v;
      }
      if (kept2.mine === true) local.mine = true;
      const e = kept2.event;
      if (e && verifyEvent5(e) && e.kind === SAVE_KIND2 && e.pubkey === who && e.created_at === kept2.at) local.event = e;
      return local;
    } catch {
      return null;
    }
  };
  const writeLocal = (who, slot, kept2) => {
    if (!store) return false;
    const { event, ...plain } = kept2;
    for (const one of event ? [kept2, plain] : [plain]) {
      try {
        store.setItem(keyFor(who, slot), JSON.stringify(one));
        return true;
      } catch {
      }
    }
    return false;
  };
  const agreedOf = (l) => l ? l.agreed ?? (l.mine ? void 0 : l.at) : void 0;
  const asideHere = /* @__PURE__ */ new Map();
  const asideWatchers = /* @__PURE__ */ new Set();
  const asideKey = (who, slot) => `${keyFor(who, slot)}:others`;
  const aside = (who, slot) => {
    let list = asideHere.get(keyFor(who, slot)) ?? [];
    try {
      const kept2 = JSON.parse(store?.getItem(asideKey(who, slot)) ?? "null");
      if (Array.isArray(kept2)) list = kept2.filter((o) => o && typeof o.data === "string" && time(o.at) !== void 0 && time(o.kept) !== void 0);
    } catch {
    }
    return list.filter((o) => now() - o.kept < OTHER_SAVES.forMs);
  };
  const setAside = (who, slot, list) => {
    const next = list.sort((a, b) => b.at - a.at).slice(0, OTHER_SAVES.most);
    asideHere.set(keyFor(who, slot), next);
    try {
      if (next.length) store?.setItem(asideKey(who, slot), JSON.stringify(next));
      else store?.removeItem(asideKey(who, slot));
    } catch {
    }
    for (const fn of [...asideWatchers]) fn();
  };
  const putAside = (who, slot, copy) => {
    if (copy.data === "") return;
    setAside(who, slot, [...aside(who, slot).filter((o) => o.data !== copy.data), { data: copy.data, at: copy.at, kept: now() }]);
  };
  const notAside = (who, slot, data) => {
    const list = aside(who, slot);
    if (list.some((o) => o.data === data)) setAside(who, slot, list.filter((o) => o.data !== data));
  };
  const toldOf = /* @__PURE__ */ new Set();
  const tell = (what, who, slot) => {
    const once = `${what} ${keyFor(who, slot)}`;
    if (toldOf.has(once)) return;
    toldOf.add(once);
    try {
      opts.onNews?.(SAVE_NEWS[what]);
    } catch {
    }
  };
  const ownRelays = (key) => relaysOf(key, { usual: usual(), mine: true, query, publish, now });
  const looks = /* @__PURE__ */ new Map();
  const look = async (who, slot) => {
    const key = keyFor(who, slot);
    const s = signer();
    const nothing = (some = false) => ({ there: null, reached: false, some, when: now() });
    const answer = await (async () => {
      const d = s?.state === "unlocked" && s.pubkey === who ? await s.find(slot) : null;
      if (!s || !d) return nothing();
      const read = async (events) => {
        const newest = events.filter((e) => e.kind === SAVE_KIND2 && e.pubkey === who && e.tags.some((t) => t[0] === "d" && t[1] === d) && verifyEvent5(e)).sort((a, b) => b.created_at - a.created_at)[0];
        if (!newest) return void 0;
        const opened = await s.open(newest);
        return opened && opened.slot === slot ? { data: opened.data, at: opened.at } : null;
      };
      const onNewer = (later) => void read(later.events).catch(() => null).then((copy) => {
        const known = looks.get(key);
        if (copy && known && copy.at > (known.there?.at ?? -Infinity)) looks.set(key, { ...known, there: copy });
      });
      const got = await askOwn({ kinds: [SAVE_KIND2], authors: [who], "#d": [d], limit: 4 }, who, { usual: usual(), mine: { kept: null }, query, publish, timeoutMs: 3500, now, onNewer });
      const there = await read(got.events);
      const some = got.events.length > 0 || Object.values(got.relays).includes("eose");
      const reached = got.events.length > 0 || surelyNone(got.relays, now());
      return there === null ? nothing(some) : { there: there ?? null, reached, some, when: now() };
    })().catch(() => nothing());
    looks.set(key, answer);
    return answer;
  };
  const from = /* @__PURE__ */ new Map();
  const guestTaken = /* @__PURE__ */ new Map();
  const sentHere = /* @__PURE__ */ new Set();
  const isNews = (key, there, base, tried) => !!there && there.at > (base ?? -Infinity) && there.at !== tried && !sentHere.has(`${key} ${there.at}`);
  const enough = (seen, base) => !!seen && (base === void 0 ? seen.reached : seen.some);
  const used = /* @__PURE__ */ new Set();
  const chosen = /* @__PURE__ */ new Set();
  const load = async (slotIn) => {
    const slot = cleanSlot2(slotIn ?? SAVE_SLOT);
    if (!slot) return null;
    const s = signer();
    const who = s?.state === "unlocked" ? s.pubkey : null;
    if (!who) {
      const here2 = readLocal(null, slot);
      return here2 && here2.data !== "" ? { data: here2.data, at: here2.at, from: "device" } : null;
    }
    const key = keyFor(who, slot);
    used.add(slot);
    const { there, reached } = await look(who, slot);
    chosen.delete(key);
    const own = readLocal(who, slot);
    const g = readLocal(null, slot);
    const guest = g && g.data !== "" && g.at > (own?.at ?? -Infinity) && g.at > (own?.guest ?? -Infinity) ? g : null;
    const here = guest ? { data: guest.data, at: guest.at, mine: true } : own;
    const marks = { ...own?.sent !== void 0 ? { sent: own.sent } : {}, ...own?.tried !== void 0 ? { tried: own.tried } : {} };
    const taken = guest?.at ?? own?.guest;
    if (guest && own?.mine && own.data !== guest.data) putAside(who, slot, own);
    if (there && (!here || there.at >= here.at)) {
      if (here?.mine && here.data !== there.data) {
        putAside(who, slot, here);
        if (here.data !== "" && there.data !== "") tell("hereKept", who, slot);
      }
      const same = own?.at === there.at ? own.event : void 0;
      writeLocal(who, slot, { data: there.data, at: there.at, agreed: there.at, ...marks, ...taken !== void 0 ? { guest: taken } : {}, ...same ? { event: same } : {} });
      notAside(who, slot, there.data);
      from.set(key, there.at);
      guestTaken.delete(key);
      const old = waiting.get(key);
      if (old && !same) drop(old);
      if (same && !old) again(who, slot, same);
      return there.data !== "" ? { data: there.data, at: there.at, from: "account" } : null;
    }
    if (!here) {
      from.set(key, void 0);
      if (!reached) tell("awayNone", who, slot);
      return null;
    }
    let agreed = guest ? void 0 : agreedOf(own);
    if (here.mine && isNews(key, there, agreed, own?.tried)) {
      if (there.data !== here.data) {
        putAside(who, slot, there);
        if (here.data !== "" && there.data !== "") tell("otherKept", who, slot);
      }
      agreed = there.at;
      if (!guest) writeLocal(who, slot, { ...here, agreed });
    }
    from.set(key, agreed);
    if (guest) guestTaken.set(key, guest.at);
    if (!waiting.has(key) && !taking.has(key)) {
      if (here.event) again(who, slot, here.event);
      else if (here.mine && reached) {
        taking.add(key);
        writeLocal(who, slot, { data: here.data, at: here.at, mine: true, ...agreed !== void 0 ? { agreed } : {}, ...marks, ...taken !== void 0 ? { guest: taken } : {} });
        void toAccount(here.data, slot, who).catch(() => false).then(() => taking.delete(key));
      }
    }
    if (!reached && here.data !== "") tell("away", who, slot);
    return here.data !== "" ? { data: here.data, at: here.at, from: "device", ...reached ? {} : { away: true } } : null;
  };
  const taking = /* @__PURE__ */ new Set();
  const waiting = /* @__PURE__ */ new Map();
  const ownKnown = /* @__PURE__ */ new Map();
  const lastSent = /* @__PURE__ */ new Map();
  const sentAt = (who, slot) => {
    const at = Math.max(lastSent.get(keyFor(who, slot)) ?? -Infinity, readLocal(who, slot)?.sent ?? -Infinity);
    return at > now() ? -Infinity : at;
  };
  const page = opts.page !== void 0 ? opts.page : typeof document !== "undefined" ? document : null;
  const hidden = () => page?.visibilityState === "hidden";
  const onHidden = () => {
    if (hidden()) void flush();
  };
  const onOnline = () => {
    for (const w of [...waiting.values()]) void sendNow(w);
  };
  const flush = async () => {
    await Promise.all([...waiting.values()].map((w) => sendNow(w, true)));
  };
  let stopLeaving = null;
  const listen = () => {
    if (waiting.size > 0 && !stopLeaving) {
      page?.addEventListener("visibilitychange", onHidden);
      globalThis.addEventListener?.("online", onOnline);
      const stop = beforeLeaving(flush);
      stopLeaving = () => {
        page?.removeEventListener("visibilitychange", onHidden);
        globalThis.removeEventListener?.("online", onOnline);
        stop();
      };
    } else if (waiting.size === 0) {
      stopLeaving?.();
      stopLeaving = null;
    }
  };
  const drop = (w) => {
    clearTimeout(w.timer);
    const key = keyFor(w.who, w.slot);
    if (waiting.get(key) === w) waiting.delete(key);
    listen();
  };
  const wait = (w, ms) => {
    const key = keyFor(w.who, w.slot);
    const before = waiting.get(key);
    if (before) clearTimeout(before.timer);
    waiting.set(key, w);
    w.timer = setTimeout(() => void sendNow(w), ms);
    w.timer.unref?.();
    listen();
  };
  const again = (who, slot, event) => {
    const due = sentAt(who, slot) + SAVE_LIMITS.sendMs - now();
    wait({ who, slot, signed: Promise.resolve(event) }, Math.max(0, Math.min(due, SAVE_LIMITS.sendMs)));
  };
  const mayGo = async (w, event, leaving2) => {
    const key = keyFor(w.who, w.slot);
    let seen = looks.get(key);
    const here = readLocal(w.who, w.slot);
    const base = from.get(key) ?? agreedOf(here);
    if (leaving2 && !enough(seen, base)) return store || seen ? "no" : "yes";
    if (!enough(seen, base) || !leaving2 && now() - seen.when > LOOK_FRESH_MS) {
      const asking = look(w.who, w.slot);
      let timer;
      const late = new Promise((done) => timer = setTimeout(() => done(null), LOOK_MOST_MS));
      const got = await Promise.race([asking, late]);
      clearTimeout(timer);
      if (!got) void asking.then((l) => enough(l, base) && waiting.get(key) === w && void sendNow(w));
      if (!got || !enough(got, base)) return "no";
      seen = looks.get(key) ?? got;
    }
    const there = seen.there;
    if (!isNews(key, there, base, here?.tried) || there.at === event.created_at) return "yes";
    if (there.data !== here?.data) {
      putAside(w.who, w.slot, there);
      if (there.data !== "") tell("otherKept", w.who, w.slot);
    }
    from.set(key, there.at);
    if (there.at > event.created_at) return "behind";
    if (here) writeLocal(w.who, w.slot, { ...here, agreed: there.at });
    return "yes";
  };
  const sendNow = async (w, leaving2 = false) => {
    const key = keyFor(w.who, w.slot);
    clearTimeout(w.timer);
    const before = sentAt(w.who, w.slot);
    const failed = () => {
      lastSent.set(key, before);
      if (!waiting.has(key) || waiting.get(key) === w) wait(w, SAVE_LIMITS.sendMs);
      return false;
    };
    const signed = await w.signed;
    if (!signed) {
      drop(w);
      return false;
    }
    lastSent.set(key, now());
    const may = await mayGo(w, signed, leaving2);
    const newer = waiting.get(key);
    if (newer && newer !== w) {
      lastSent.set(key, before);
      return sendNow(newer, leaving2);
    }
    if (!newer) return readLocal(w.who, w.slot)?.mine !== true;
    if (may === "no") return failed();
    drop(w);
    sentHere.add(`${key} ${signed.created_at}`);
    if (may === "behind") {
      lastSent.set(key, before);
      return false;
    }
    const trying = readLocal(w.who, w.slot);
    if (trying) writeLocal(w.who, w.slot, { ...trying, tried: signed.created_at });
    const own = leaving2 && ownKnown.get(w.who) || await ownRelays(w.who);
    ownKnown.set(w.who, own);
    const sent = await sendWell(signed, { own, usual: usual(), publish, query, now }).catch(() => null);
    if (!sent || sent.took === 0) return failed();
    from.set(key, Math.max(from.get(key) ?? -Infinity, signed.created_at));
    const here = readLocal(w.who, w.slot);
    if (here) {
      const { mine, event, ...rest } = here;
      const isIt = here.at === signed.created_at;
      writeLocal(w.who, w.slot, {
        ...rest,
        sent: now(),
        agreed: Math.max(here.agreed ?? -Infinity, signed.created_at),
        ...!isIt && mine ? { mine } : {},
        // Kept signed until enough relays have it: sent again, as it is, when the world is next opened.
        ...event && (!isIt || sent.took < RELAY_PICK2.took) ? { event } : {}
      });
    }
    return true;
  };
  const toAccount = async (data, slot, who, atOnce = false) => {
    const s = signer();
    if (!s || s.state !== "unlocked" || s.pubkey !== who) return false;
    const signed = s.save(slot, data).then(
      (event) => {
        const here = readLocal(who, slot);
        if (event && here?.data === data) writeLocal(who, slot, { ...here, at: event.created_at, event });
        return event;
      },
      () => null
    );
    const w = { who, slot, signed };
    const due = sentAt(who, slot) + SAVE_LIMITS.sendMs - now();
    wait(w, Math.max(0, Math.min(due, SAVE_LIMITS.sendMs)));
    if (atOnce || hidden() || due <= 0) return await sendNow(w, hidden()) ? "sent" : false;
    if (await signed) return "waits";
    drop(w);
    return false;
  };
  const save = async (data, slotIn, how = {}) => {
    const slot = cleanSlot2(slotIn ?? SAVE_SLOT);
    if (!slot || !fitsInSave2(data)) return { kept: "nowhere", said: "That is too much to save, or not a slot's name." };
    const s = signer();
    const who = s?.state === "unlocked" ? s.pubkey : null;
    const at = Math.floor(now() / 1e3);
    if (who) used.add(slot);
    const key = keyFor(who, slot);
    if (chosen.has(key)) return { kept: "device", said: "You chose another save. Open the world again to go on from it." };
    const had = who ? readLocal(who, slot) : null;
    if (had && !had.mine && had.data === data && had.agreed === had.at && (!from.has(key) || from.get(key) === had.at)) return { kept: "account", said: "Saved to your account." };
    const agreed = from.has(key) ? from.get(key) : agreedOf(had);
    const guest = guestTaken.get(key) ?? had?.guest;
    const here = writeLocal(who, slot, {
      data,
      at,
      ...who ? {
        mine: true,
        ...agreed !== void 0 ? { agreed } : {},
        ...guest !== void 0 ? { guest } : {},
        ...had?.sent !== void 0 ? { sent: had.sent } : {},
        ...had?.tried !== void 0 ? { tried: had.tried } : {}
      } : {}
    });
    if (!s || !who) return here ? { kept: "device", said: "Saved on this device. Sign in to keep it with your account." } : { kept: "nowhere", said: "This browser wouldn't keep it." };
    const went = await toAccount(data, slot, who, how.now === true).catch(() => false);
    if (went === "sent") return { kept: "account", said: "Saved to your account." };
    if (went === "waits") return { kept: "device", later: true, said: "Saved. It reaches your account in a few minutes, or as you leave." };
    return here ? { kept: "device", said: "Saved on this device. It didn't reach your account this time." } : { kept: "nowhere", said: "That wasn't saved." };
  };
  const others = () => {
    if (!used.size) return [];
    const s = signer();
    const who = s?.state === "unlocked" ? s.pubkey : null;
    if (!who) return [];
    return [...used].flatMap((slot) => aside(who, slot).map(({ data, at }) => ({ slot, data, at }))).sort((a, b) => b.at - a.at);
  };
  const useOther = async (slot, at) => {
    const s = signer();
    const who = s?.state === "unlocked" ? s.pubkey : null;
    const other = who ? aside(who, slot).find((o) => o.at === at) : void 0;
    if (!who || !other) return { kept: "nowhere", said: "That save isn't here any more." };
    const now_ = readLocal(who, slot);
    if (now_ && now_.data !== other.data) putAside(who, slot, now_);
    const result = await save(other.data, slot, { now: true });
    if (result.kept !== "nowhere") {
      notAside(who, slot, other.data);
      chosen.add(keyFor(who, slot));
    }
    return result;
  };
  const onOthers = (fn) => {
    asideWatchers.add(fn);
    return () => void asideWatchers.delete(fn);
  };
  const looked = (slotIn) => {
    const who = signer()?.pubkey;
    const slot = cleanSlot2(slotIn ?? SAVE_SLOT);
    const seen = who && slot ? looks.get(keyFor(who, slot)) : void 0;
    return !seen ? null : !seen.reached ? "unreached" : seen.there ? "found" : "none";
  };
  return { load, save, flush, looked, clear: (slot) => save("", slot, { now: true }), others, useOther, onOthers };
}

// packages/sdk/src/ui/identity.ts
function signerNamed() {
  if (!signerAt2(arrival.signer())) return false;
  try {
    const airlock = portal.airlockFor();
    if (airlock && new URL(airlock).origin === location.origin) return false;
  } catch {
  }
  return true;
}
function hereAs() {
  const who = arrival.identity();
  if (!who) return void 0;
  const handed = signerNow !== null && !signerMadeHere;
  if (!signerNamed() && !handed) return void 0;
  const signer = worldSigner();
  return signer.state === "unlocked" && signer.pubkey === who.pubkey ? who : void 0;
}
var hereWatchers = /* @__PURE__ */ new Set();
function onHereAs(fn) {
  hereWatchers.add(fn);
  return () => void hereWatchers.delete(fn);
}
var seeking = null;
var seekAfter = 0;
var PASS_WAITS_MIN = [1, 2, 5, 15, 40];
var slowSoFar = 0;
var seekAgain;
var noMoreWaiting = () => {
  slowSoFar = 0;
  clearTimeout(seekAgain);
  waitingPass = null;
};
var waitingPass = null;
var waitWatchers = /* @__PURE__ */ new Set();
function passWait() {
  if (!waitingPass || !signerNamed() || hereAs()) return null;
  const signer = worldSigner();
  return signer.state === "unlocked" && signer.guest !== true && signer.pubkey === waitingPass.key ? waitingPass : null;
}
function onPassWait(fn) {
  waitWatchers.add(fn);
  return () => void waitWatchers.delete(fn);
}
function passWaitWords(wait, host) {
  const why = wait.why === "slow" ? `${host} is busy` : `${host} isn't answering`;
  return wait.over ? `The room sees you as a guest. ${why}. Load this page again later to be named.` : `The room sees you as a guest for a moment. ${why}, trying again.`;
}
var waitWordsNow = () => {
  const wait = passWait();
  return wait ? passWaitWords(wait, worldSigner().host ?? "Your sign-in address") : "";
};
function seekPass() {
  if (seeking) return seeking;
  if (!signerNamed()) return Promise.resolve();
  const signer = worldSigner();
  const key = signer.state === "unlocked" ? signer.pubkey : null;
  if (!key || arrival.identity()?.pubkey === key || Date.now() < seekAfter) return Promise.resolve();
  seekAfter = Date.now() + 6e4;
  const secret = crypto.getRandomValues(new Uint8Array(32));
  const sessionKey = [...secret].map((b) => b.toString(16).padStart(2, "0")).join("");
  seeking = signer.passWithGrant(getPublicKey(secret)).then((got) => {
    if (got && signer.state === "unlocked" && signer.pubkey === key && arrival.keepIdentity(got.pass, sessionKey, got.device)) {
      noMoreWaiting();
      for (const fn of [...hereWatchers]) fn();
    } else if (!got) {
      const why = signer.passSlow === true ? "slow" : signer.passSilent === true ? "silent" : null;
      const minutes = why ? PASS_WAITS_MIN[slowSoFar] : void 0;
      seekAfter = minutes === void 0 ? Infinity : Date.now() + minutes * 6e4;
      clearTimeout(seekAgain);
      const began = !!why && waitingPass?.key !== key;
      waitingPass = why ? { why, over: minutes === void 0, key } : null;
      for (const fn of [...waitWatchers]) fn(began);
      if (minutes === void 0) return;
      slowSoFar++;
      seekAgain = setTimeout(() => {
        seekAfter = 0;
        void seekPass();
      }, minutes * 6e4);
    }
  }).catch(() => {
  }).finally(() => {
    seeking = null;
  });
  return seeking;
}
var soon = (ms) => new Promise((done) => setTimeout(done, ms));
async function byName(identity) {
  if (!signerNamed()) return identity;
  const signer = worldSigner();
  await signer.whenAnswered(2500);
  if (signer.state !== "unlocked" || !signer.pubkey) return void 0;
  if (identity && signer.pubkey === identityKey(identity)) return identity;
  await Promise.race([seekPass(), soon(3e3)]);
  const who = arrival.identity();
  return who && who.pubkey === signer.pubkey ? { pass: who.pass, sessionKey: who.sessionKey, ...who.device ? { device: who.device } : {} } : void 0;
}
function identityKey(identity) {
  if (!identity.device) return identity.pass.pubkey;
  const checked = verifyRoomPass2(identity.pass, { origin: location.origin, device: identity.device });
  return checked.ok ? checked.value.pubkey : identity.pass.pubkey;
}
function identityWords() {
  const who = hereAs();
  const name = who ? who.name || shortNpub3(who.pubkey) : "";
  return who ? { signedIn: true, name, label: `Here as ${name}. Switch profile, or go as a guest`, short: "You" } : { signedIn: false, name: "", label: "You are a guest here. Sign in", short: "Sign in" };
}
function youCard() {
  const who = hereAs();
  const signer = signerNamed() ? worldSigner() : null;
  if (signer?.state === "unlocked" && signer.guest === true && signer.pubkey) {
    return { title: "Guest", tag: "Guest", proven: false, sub: "Saved on this device only", copy: encodeNpub2(signer.pubkey), text: "", picture: "", color: "", now: [], ...lookInCard() };
  }
  if (who) {
    const npub = encodeNpub2(who.pubkey);
    return { title: who.name || shortNpub3(who.pubkey), tag: "Signed in", proven: true, sub: shortNpub3(who.pubkey), copy: npub, text: who.about ?? "", picture: who.picture ?? "", color: "", now: [], ...lookInCard() };
  }
  if (signer?.state === "unlocked" && signer.pubkey) {
    return { title: signer.name ?? shortNpub3(signer.pubkey), tag: "Signed in", proven: false, sub: shortNpub3(signer.pubkey), copy: encodeNpub2(signer.pubkey), text: signer.about ?? "", picture: signer.picture ?? "", color: "", now: [], ...lookInCard() };
  }
  if (signer && signer.state !== "unlocked") {
    return { title: "Not signed in", tag: "", proven: false, sub: "Everyone here sees a guest", copy: "", text: "", picture: "", color: "", now: [] };
  }
  return null;
}
var lookInCard = () => identityHost() ? { acts: ["figure"] } : {};
function identityHost() {
  const airlock = portal.airlockFor();
  try {
    return airlock && namedHere(airlock) ? new URL(airlock).host : null;
  } catch {
    return null;
  }
}
var identitySection = () => ({
  id: "you",
  label: "You",
  icon: "you",
  card: youCard,
  // One short line: who keeps their things, said once (not in every row), and where changing their look takes them.
  note: () => {
    const host = identityHost();
    if (!signerNamed()) return host ? `Who you are and how you look are kept by ${host}, the same in every world. Changing either takes you there and back.` : "";
    const waits = waitWordsNow();
    if (waits) return waits;
    const at = worldSigner().host ?? "your sign-in address";
    const visit = worldSigner().state === "unlocked" && worldSigner().remembered === false ? ` For this visit: next time, ${at} asks again.` : "";
    if (worldSigner().state !== "unlocked") return `Signing in is done by ${at}, which asks you itself. This world never sees a password.`;
    return `Your things are kept by ${at}, and open here. This world never sees a password.${visit}`;
  }
});
var going = false;
var leave = async (controls, what, leaving2) => {
  if (going) return;
  going = true;
  const host = identityHost() ?? "your own client";
  controls.say(what === "look" ? `Taking you to ${host} to change how you look.` : `Taking you to ${host} to say who you are.`);
  let to = {};
  const stayed = (why) => {
    going = false;
    stayedAfterAll(why);
    to.stayed?.(why);
  };
  try {
    to = await leaving2({ title: what === "look" ? "Your look" : "Who you are", address: host });
    markComingBack();
    if (await portal.ask(what, { ...to, stayed })) return;
  } catch {
  }
  stayed("failed");
};
function identityAction(controls, leaving2 = () => ({})) {
  return {
    id: "identity",
    section: "you",
    icon: "you",
    label: () => identityWords().label,
    short: () => identityWords().short,
    // Where a signer was named there is one sign-in, and it is that one (signerAction): this row would be a second.
    // And only towards an Airlock on a site this page names (`namedHere`): it says "Sign in", and a page offers a
    // sign-in only where it names it (protocol/03-arrival.md, "What a page believes of an arrival").
    hidden: () => portal.airlockFor() === null || !namedHere(portal.airlockFor()) || signerNamed(),
    act: () => leave(controls, "identity", leaving2)
  };
}
function unansweredWords(signer) {
  const host = signer.host ?? "your signer";
  const copy = signer.copy ? ` On this development server its copy is at ${signer.copy}: open that address once in a tab, so your browser accepts its certificate, then reload this page.` : " Press this again to ask once more, or reload the page.";
  return `This world asked ${host} for your sign-in and got no answer. It may be unreachable from here, or your browser may have kept it out.${copy} Nothing is wrong with your sign-in.`;
}
var signerNow = null;
var signerMadeHere = false;
var signerChangeFns = /* @__PURE__ */ new Set();
var signerWordFns = /* @__PURE__ */ new Set();
var signerUnhook = null;
var attachSigner = (signer) => {
  signerUnhook?.();
  const offChange = signer.onChange(() => {
    if (signer.state !== "unlocked") {
      seekAfter = 0;
      noMoreWaiting();
    }
    void seekPass();
    for (const fn of [...signerChangeFns]) fn();
  });
  const offWords = typeof signer.onRefusedWords === "function" ? signer.onRefusedWords((words) => {
    for (const fn of [...signerWordFns]) fn(words);
  }) : () => {
  };
  signerUnhook = () => {
    offChange();
    offWords();
  };
};
function signerPlace() {
  const back = arrival.returnAirlock();
  return { under: arrival.signer(), airlock: back && namedHere(back) ? back : null };
}
var signerKeyNow = () => signerNow?.state === "unlocked" ? signerNow.pubkey : null;
var onSignerKey = (fn) => (signerChangeFns.add(fn), () => void signerChangeFns.delete(fn));
var signerInUse = () => {
  if (signerNow) return signerNow;
  signerNow = createWorldSigner({ ...signerPlace(), retry: signerRetry });
  signerMadeHere = true;
  attachSigner(signerNow);
  if (typeof document !== "undefined" && signerNamed()) setInterval(() => void seekPass(), 6e4);
  return signerNow;
};
var signerFace = new Proxy({}, {
  get(_, key) {
    if (key === "onChange") return (fn) => (signerChangeFns.add(fn), () => void signerChangeFns.delete(fn));
    if (key === "onRefusedWords") return (fn) => (signerWordFns.add(fn), () => void signerWordFns.delete(fn));
    const signer = signerInUse();
    const value = signer[key];
    return typeof value === "function" ? value.bind(signer) : value;
  }
});
function worldSigner() {
  signerInUse();
  return signerFace;
}
var signerWho = {
  heard: () => !signerNamed() || worldSigner().state !== "none",
  ask: () => {
    const signer = worldSigner();
    if (signerNamed() && signer.unanswered && !signer.asking && !signer.signingIn) signer.retry();
  },
  onChange: (fn) => signerNamed() ? worldSigner().onChange(fn) : () => {
  }
};
function useWorldSigner(signer) {
  if (signer === signerNow) return;
  const before = signerNow;
  const wasMadeHere = signerMadeHere;
  signerNow = signer;
  signerMadeHere = false;
  attachSigner(signer);
  if (before && wasMadeHere) before.dispose();
  if (before) for (const fn of [...signerChangeFns]) fn();
}
var kept = null;
function worldSaves() {
  return kept ??= createSaves({ signer: () => signerNamed() ? worldSigner() : null, onNews: (words) => savesSay ? savesSay(words) : void savesNews.push(words) });
}
function worldPublish() {
  return sends ??= publishWithRoom(() => signerNamed() ? worldSigner() : null);
}
var sends = null;
var savesNews = [];
var savesSay = null;
var USE_OTHER_MS = 2e4;
function addSavesControls(controls, opts = {}) {
  const saves = opts.saves ?? worldSaves;
  let sure = null;
  let busy = false;
  const one = (i) => saves().others()[i];
  const isSure = (o) => !!o && !!sure && sure.slot === o.slot && sure.at === o.at && Date.now() < sure.until;
  const when = (at) => new Date(at * 1e3).toLocaleString([], { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const reload = opts.reload ?? (() => {
    leavingOnPurpose();
    location.reload();
  });
  controls.add(
    ...Array.from({ length: OTHER_SAVES.most }, (_, i) => ({
      id: `other-save-${i}`,
      section: "you",
      icon: "turn",
      label: () => {
        const o = one(i);
        return !o ? "" : isSure(o) ? "Yes, use that save" : `Use your other save, ${when(o.at)}`;
      },
      hidden: () => !one(i),
      act: () => {
        const o = one(i);
        if (!o || busy) return;
        if (!isSure(o)) {
          sure = { slot: o.slot, at: o.at, until: Date.now() + USE_OTHER_MS };
          controls.say(`Use the save from ${when(o.at)}?`, `Press again to use it. The world opens again with it${opts.presenting?.() ? ", which leaves VR" : ""}. The save you have now is kept, so you can come back to it.`);
          controls.add();
          return;
        }
        busy = true;
        void saves().useOther(o.slot, o.at).catch(() => null).then((r) => {
          busy = false;
          sure = null;
          if (r && r.kept !== "nowhere") return reload();
          controls.say(r?.said ?? "That save couldn't be used just now.");
          controls.add();
        });
      }
    }))
  );
  saves().onOthers(() => controls.add());
  if (!opts.saves) {
    savesSay = (words) => controls.say(words);
    for (const words of savesNews.splice(0)) controls.say(words);
  }
}
function worldGate(opts = {}) {
  const gate = createPaidGate({ ...opts, signer: () => signerNamed() ? worldSigner() : null });
  if (!pageGate) {
    pageGate = gate;
    gate.onChange(() => {
      for (const fn of [...rulesWatchers]) fn();
    });
    for (const fn of [...rulesWatchers]) fn();
  }
  return gate;
}
var pageGate = null;
var rulesWatchers = /* @__PURE__ */ new Set();
function pageRules() {
  return pageGate ? { blocked: pageGate.ownerBlocked, namedOnly: pageGate.namedOnly, invited: pageGate.invited, takesGuests: pageGate.takesGuests, guestItems: pageGate.guestItems } : { blocked: [], namedOnly: false, invited: null, takesGuests: true, guestItems: true };
}
function onPageRules(fn) {
  rulesWatchers.add(fn);
  return () => void rulesWatchers.delete(fn);
}
var followed = null;
function worldPeople() {
  const signer = () => signerNamed() ? worldSigner() : null;
  return followed ??= createPeople({
    hand: {
      pubkey: () => signer()?.state === "unlocked" ? signer().pubkey : null,
      ready: () => !!signer()?.more.includes("follows"),
      change: (list, change) => signer()?.follow(list, change) ?? Promise.resolve(null)
    }
  });
}
var paymentIsOpen = (signer) => signer.paymentFirst?.() === true || askAnswerFirst();
function signInWanted(signer) {
  if (signer.state === "unlocked") return signer.guest === true;
  return !(signer.state === "none" && !signer.unanswered && !signer.asking);
}
function signerAction(controls, opts = {}) {
  const signer = worldSigner();
  let was = signer.state;
  let wasAsking = false;
  let wasSigningIn = signer.signingIn;
  const short = () => shortNpub3(signer.pubkey ?? "");
  signer.onChange(() => {
    const wished = carryOutWish(controls);
    if (wasSigningIn && !signer.signingIn) void Promise.resolve().then(() => !signer.signingIn && forgetWish(controls));
    wasSigningIn = signer.signingIn;
    if (signer.state === "unlocked" && was !== "unlocked") {
      let asked = true;
      const pass = seekPass().then(() => void (asked = false));
      const guestStill = () => ` In a room you are still a guest: ${signer.host ?? "your sign-in address"} gave no pass with your name on it.`;
      void Promise.race([pass, soon(4e3)]).then(async () => {
        if (wished && await wished) return;
        if (signer.state !== "unlocked" || passWait()) return;
        const who = hereAs();
        if (signer.guest === true) return controls.say(GUEST_WORDS);
        controls.say(
          who ? `You are signed in here as ${who.name || short()}${signer.remembered === false ? ", for this visit" : ""}. People in a room see your name and picture, and you can send out posts. Signing out is under You.` : `You are signed in here as ${signer.name ?? short()}, and can send out posts.${asked ? "" : guestStill()}`
        );
        if (!who && asked) void pass.then(() => signer.state === "unlocked" && !hereAs() && !passWait() && controls.say(guestStill().trim()));
      });
    }
    if (signer.state === "locked" && was === "unlocked") controls.say("You are signed out here. Everyone sees a guest, and nothing more can be signed as you.");
    if (wasAsking && !signer.asking && signer.unanswered) controls.say(unansweredWords(signer));
    if (wasAsking && !signer.asking && signer.state === "locked") controls.say(`${signer.host ?? "Your sign-in address"} answered. You can sign in now.`);
    wasAsking = signer.asking;
    was = signer.state;
    controls.signal("signer");
  });
  onClientSignIn((open, _failed, allowed) => void (!open && !allowed && forgetWishSoon(controls)));
  onHereAs(() => controls.signal("signer"));
  onPassWait((began) => {
    const words = began ? waitWordsNow() : "";
    if (words) controls.say(words);
    controls.signal("signer");
  });
  const signedOut = () => (
    // In a headset, signing in is from their phone (the owner's words for the press), or, where the browser shows
    // windows in VR (BitBrowser), in BitLogin's own window, as at a desk.
    opts.presenting?.() && !signer.asking && !signer.unanswered ? headsetSignInLabel() : signer.asking ? `Asking ${signer.host ?? "your signer"} again\u2026` : signer.unanswered ? `${signer.host ?? "Your signer"} didn't answer. Press to ask again` : `Sign in${signer.host ? `, at ${signer.host}` : ""}`
  );
  const alsoAsk = (more) => !!more && signer.want([.../* @__PURE__ */ new Set([...signer.more, more])]);
  const signIn = () => {
    const host = signer.host ?? "your own client";
    if (signer.asking) return;
    if (signer.unanswered) {
      if (signer.retry()) return controls.say(`Asking ${host} again. It has ten seconds to answer.`);
      return controls.say(unansweredWords(signer));
    }
    if (paymentIsOpen(signer)) return;
    if (opts.presenting?.() && windowsShownInVr()) {
      outOfVr(controls, () => ({ shown: signer.unlock(), gone: whenScreenGone(signer.panel) }), "sign-in");
      return;
    }
    if (opts.presenting?.()) {
      outOfVr(
        controls,
        () => {
          const phone = signer.signInFromPhone();
          return { shown: phone.opened, gone: phone.done.then(() => void 0) };
        },
        "phone"
      );
      return;
    }
    const here = signer.panel;
    if (signer.unlock()) sayOfWindow(controls, here ? `${host} is asking, here. Say yes there, and you are signed in.` : `A window from ${host} has opened. Say yes there, and you are signed in here.`);
    else sayOfWindow(controls, `Your browser held the window of ${host} back. Allow windows for this site. Nothing is typed in this world: ${host} asks.`);
  };
  const secure = () => {
    if (paymentIsOpen(signer)) return;
    if (opts.presenting?.()) {
      outOfVr(controls, () => askClientForSignIn("secure") ? { shown: true, gone: whenScreenGone(true) } : { shown: signer.secureInWindow(), gone: whenScreenGone(false) }, "secure");
      return;
    }
    if (askClientForSignIn("secure")) return controls.say(`${signer.host ?? "Your sign-in address"} is open on "Secure this account", here.`);
    if (signer.secureInWindow()) return sayOfWindow(controls, `A window from ${signer.host ?? "your sign-in address"} has opened, to secure this account.`);
    sayOfWindow(controls, `Secure this account from BitPortal's menu: only ${signer.host ?? "your sign-in address"}'s page there can see this guest.`);
  };
  const isGuest = () => signer.state === "unlocked" && signer.guest === true;
  offerSignIn(controls, {
    wanted: () => signInWanted(signer),
    label: signedOut,
    press: (more) => {
      if (signer.state === "unlocked") return false;
      const asked = alsoAsk(more);
      signIn();
      return asked;
    },
    guest: isGuest,
    secure,
    who: () => signer.state === "unlocked" ? signer.pubkey : null
  });
  const isAccount = () => signer.state === "unlocked" && signer.guest !== true;
  const stuck = () => signer.state !== "unlocked" && (signer.asking || signer.unanswered);
  return {
    id: "signer",
    section: "you",
    icon: () => isAccount() ? "leave" : stuck() ? "key" : "phone",
    label: () => isAccount() ? "Sign out" : stuck() ? signedOutStuck(signer) : "Sign in with your phone",
    detail: () => isAccount() ? "Here only: you become a guest in this world" : stuck() ? "" : "Scan a code with your phone, where you're signed in",
    short: () => isAccount() ? "Sign out" : "Sign in",
    tone: () => isAccount() || stuck() ? "normal" : "primary",
    // Nothing to offer where no signer was named. One that was named and doesn't answer is said so, not hidden:
    // a row that isn't there can't be asked about.
    hidden: () => signer.state === "none" && !signer.unanswered && !signer.asking,
    act: () => {
      forgetWish(controls);
      return isAccount() ? signer.lock() : stuck() ? signIn() : signInByPhone(controls, signer, opts);
    }
  };
}
function signedOutStuck(signer) {
  return signer.asking ? `Asking ${signer.host ?? "your signer"} again\u2026` : `${signer.host ?? "Your signer"} didn't answer. Press to ask again`;
}
function signInByPhone(controls, signer, opts) {
  if (paymentIsOpen(signer)) return;
  outOfVr(
    controls,
    () => {
      const phone = signer.signInFromPhone();
      void phone.done.then((signedIn) => signedIn && !justCarriedOut(controls) && controls.say(`You are signed in as ${signer.name ?? "your account"}.`));
      if (!phone.opened && !opts.presenting?.()) sayOfWindow(controls, `Your browser held ${signer.host ?? "your sign-in address"}'s page back. Allow windows for this site.`);
      return { shown: phone.opened, gone: phone.done.then(() => void 0) };
    },
    "phone"
  );
}
function otherSignInAction(controls, opts = {}) {
  const signer = worldSigner();
  return {
    id: "sign-in-other",
    section: "you",
    icon: "key",
    label: "Other ways to sign in",
    detail: "A passkey, a password, or a new account",
    short: "Sign in",
    hidden: () => signer.state === "none" || signer.state === "unlocked" && signer.guest !== true || signer.asking || signer.unanswered,
    act: () => {
      if (paymentIsOpen(signer)) return;
      forgetWish(controls);
      const host = signer.host ?? "your own client";
      if (opts.presenting?.()) {
        outOfVr(controls, () => ({ shown: signer.unlock(), gone: whenScreenGone(signer.panel) }), "sign-in");
        return;
      }
      const here = signer.panel;
      if (signer.unlock()) sayOfWindow(controls, here ? `${host} is asking, here. Say yes there, and you are signed in.` : `A window from ${host} has opened. Say yes there, and you are signed in here.`);
      else sayOfWindow(controls, `Your browser held the window of ${host} back. Allow windows for this site. Nothing is typed in this world: ${host} asks.`);
    }
  };
}
function keepGuestAction(controls, opts = {}) {
  const signer = worldSigner();
  return {
    id: "keep-guest",
    section: "you",
    icon: "keep",
    label: "Keep this guest as your account",
    detail: "It becomes a real account, with everything it has",
    short: "Keep",
    hidden: () => !(signer.state === "unlocked" && signer.guest === true),
    act: () => {
      if (paymentIsOpen(signer)) return;
      forgetWish(controls);
      const host = signer.host ?? "Your sign-in address";
      if (opts.presenting?.()) {
        if (windowsShownInVr()) {
          outOfVr(controls, () => ({ shown: signer.secureInWindow(), gone: whenScreenGone(signer.panel) }), "secure");
          return;
        }
        outOfVr(
          controls,
          () => {
            const phone = signer.createFromPhone();
            void phone.done.then((made) => made && !justCarriedOut(controls) && controls.say("Your account is made, with everything this guest had. You are signed in as it."));
            return { shown: phone.opened, gone: phone.done.then(() => void 0) };
          },
          "phone"
        );
        return;
      }
      if (askClientForSignIn("secure")) return controls.say(`${host} is open on keeping this guest as your account, here.`);
      if (signer.secureInWindow()) return sayOfWindow(controls, `A window from ${host} has opened, to keep this guest as your account.`);
      controls.say(`Keep this guest from BitPortal's menu: only ${host}'s page there can see this guest.`);
    }
  };
}
function switchAccountAction(controls, opts = {}) {
  const signer = worldSigner();
  return {
    id: "switch-account",
    section: "you",
    icon: "switch",
    label: "Switch account",
    detail: "Use another of your accounts here",
    short: "Switch",
    hidden: () => !(signer.state === "unlocked" && signer.guest !== true),
    act: () => {
      if (paymentIsOpen(signer)) return;
      forgetWish(controls);
      const host = signer.host ?? "your sign-in address";
      const shown = outOfVr(controls, () => ({ shown: askClientForSignIn("switch") || signer.unlock(), gone: whenScreenGone(signer.panel) }), "sign-in").shown;
      if (!shown && !opts.presenting?.()) controls.say(`${host} couldn't be shown here just now.`);
    }
  };
}
function headsetSignInLabel() {
  return windowsShownInVr() ? "Sign In" : "Sign In using Phone";
}
var GUEST_WORDS = "You're a guest, the same in every world, saved on this device only. To keep it, make it your account under You.";
var OWN_PAGE_WINDOWS = {
  account: { at: "", says: "Your account is opening over this world." },
  files: { at: "?in=menu#files", says: "Your files are opening over this world." },
  library: { at: "#purchases", says: "Your purchases are opening over this world." },
  wallet: { at: "?in=menu#wallet", says: "Your wallet is opening over this world." }
};
var ownPageWindow = (signer, which, presenting) => signer.page && signer.guest !== true && presenting?.() && windowsShownInVr() ? signer.page + OWN_PAGE_WINDOWS[which].at : null;
function openOwnPage(controls, signer, which, presenting) {
  const page = ownPageWindow(signer, which, presenting);
  if (!page) return false;
  window.open(page, "_blank", "noopener");
  controls.say(OWN_PAGE_WINDOWS[which].says);
  return true;
}
function accountAction(controls, opts = {}) {
  const signer = worldSigner();
  onClientScreen(() => controls.signal("signer"));
  return {
    id: "account",
    section: "you",
    icon: "account",
    // The host is said once, in the tab's note, not in every row (docs/backlog/you-menu-overhaul.md).
    label: "Account",
    short: "Account",
    // Their things are a signed-in visitor's or a guest's: signed out, "Other ways to sign in" is the way there.
    hidden: () => signer.state !== "unlocked" || !signer.panel && !ownPageWindow(signer, "account", opts.presenting),
    act: () => {
      if (paymentIsOpen(signer)) return;
      if (openOwnPage(controls, signer, "account", opts.presenting)) return;
      const host = signer.host ?? "your sign-in address";
      const shown = outOfVr(controls, () => ({ shown: askClientForSignIn("account"), gone: whenScreenGone(true) }), "wallet").shown;
      if (!shown && !opts.presenting?.()) controls.say(`${host} couldn't be shown here just now.`);
    }
  };
}
function filesAction(controls, opts = {}) {
  const signer = worldSigner();
  onClientScreen(() => controls.signal("signer"));
  return {
    id: "files",
    section: "you",
    icon: "folder",
    label: "Files",
    short: "Files",
    // Where they chose BitLogin inside VR for files, their files are a tab here (ui/vr-wallet.ts), panel or not.
    hidden: () => signer.state !== "unlocked" || !signer.panel && !signer.vr.includes("files") && !ownPageWindow(signer, "files", opts.presenting),
    act: () => {
      const overWorld = ownPageWindow(signer, "files", opts.presenting);
      if (!overWorld && signer.vr.includes("files")) return controls.signal("show:bl-files");
      if (paymentIsOpen(signer)) return;
      if (openOwnPage(controls, signer, "files", opts.presenting)) return;
      const host = signer.host ?? "your sign-in address";
      const shown = outOfVr(controls, () => ({ shown: askClientForSignIn("files"), gone: whenScreenGone(true) }), "files").shown;
      if (!shown && !opts.presenting?.()) controls.say(`${host} couldn't be shown here just now.`);
    }
  };
}
function libraryAction(controls, opts = {}) {
  const signer = worldSigner();
  onClientScreen(() => controls.signal("signer"));
  return {
    id: "library",
    section: "you",
    icon: "receipt",
    label: "Purchases",
    short: "Purchases",
    hidden: () => signer.state !== "unlocked" || !signer.panel && !ownPageWindow(signer, "library", opts.presenting),
    act: () => {
      if (paymentIsOpen(signer)) return;
      if (openOwnPage(controls, signer, "library", opts.presenting)) return;
      const host = signer.host ?? "your sign-in address";
      const shown = outOfVr(controls, () => ({ shown: askClientForSignIn("library"), gone: whenScreenGone(true) }), "wallet").shown;
      if (!shown && !opts.presenting?.()) controls.say(`${host} couldn't be shown here just now.`);
    }
  };
}
function walletAction(controls, opts = {}) {
  const signer = worldSigner();
  onClientScreen(() => controls.signal("signer"));
  return {
    id: "wallet",
    section: "you",
    icon: "coin",
    label: "Wallet",
    short: "Wallet",
    hidden: () => signer.state !== "unlocked" || !signer.panel && !signer.vr.includes("wallet") && !ownPageWindow(signer, "wallet", opts.presenting),
    act: () => {
      const overWorld = ownPageWindow(signer, "wallet", opts.presenting);
      if (!overWorld && signer.vr.includes("wallet")) return controls.signal("show:bl-wallet");
      if (paymentIsOpen(signer)) return;
      if (openOwnPage(controls, signer, "wallet", opts.presenting)) return;
      const host = signer.host ?? "your sign-in address";
      const shown = outOfVr(controls, () => ({ shown: askClientForSignIn("wallet"), gone: whenScreenGone(true) }), "wallet").shown;
      if (!shown && !opts.presenting?.()) controls.say(`${host} couldn't be shown here just now.`);
    }
  };
}
function figureAction(controls, leaving2 = () => ({})) {
  return {
    id: "figure",
    section: "you",
    icon: "look",
    label: "Change how you look",
    // Where it takes them, before they press: it leaves this world for a moment.
    detail: () => identityHost() ? `At ${identityHost()}, and back here` : "",
    short: "Look",
    // Only towards a client on a site this page names (`identityHost`).
    hidden: () => identityHost() === null,
    act: () => leave(controls, "look", leaving2)
  };
}

// packages/sdk/src/ui/vr-way.ts
var OWN_PAGE_WORDS = "Do this on BitLogin's own page.";
function vrHas(part) {
  return worldSigner().vr.includes(part);
}
function vrOrAside(controls, part, open, why) {
  return vrHas(part) ? open() : outOfVr(controls, open, why);
}
var satsWords = (n) => `${(n ?? 0).toLocaleString("en")} ${n === 1 ? "sat" : "sats"}`;
var sizeWords = (n) => {
  const v = n ?? 0;
  return v < 1024 ? `${v} bytes` : v < 1024 * 1024 ? `${Math.round(v / 1024)} KB` : `${(v / 1024 / 1024).toFixed(1)} MB`;
};
function vrQuestionTitle(c) {
  if (c.title) return c.title;
  if (c.what === "allow") return `Allow ${c.siteName ?? c.site ?? "this site"}?`;
  if (c.what === "pay") return `Pay ${satsWords(c.sats)}`;
  if (c.what === "take") return `Take ${satsWords(c.sats)}`;
  if (c.what === "save") return `Save ${c.name ?? "this file"} to your files`;
  if (c.what === "pick") return "Choose a file for this world";
  if (c.what === "buy" || c.what === "have") return "Buy this";
  if (c.what === "list") return c.starting ? "Start this world's list" : "Change this world's list";
  return "Sign this";
}
function vrQuestionAmounts(c) {
  const parts = [];
  if (c.what === "buy") {
    if (c.sats !== void 0) parts.push(c.total !== void 0 && c.total !== c.sats ? `${satsWords(c.sats)} to pay, of ${satsWords(c.total)}` : satsWords(c.sats));
    if (c.fee) parts.push(`at most ${satsWords(c.fee)} for routing`);
    if (c.seller) parts.push(`from ${c.seller}`);
    if (c.service) parts.push(`through ${c.service}`);
    if (c.lasts) parts.push(`lasts ${Math.max(1, Math.round(c.lasts / 86400))} ${Math.round(c.lasts / 86400) === 1 ? "day" : "days"}`);
  } else if (c.what === "pay") {
    parts.push(satsWords(c.sats));
    if (c.fee !== void 0) parts.push(`at most ${satsWords(c.fee)} for routing`);
  } else if (c.what === "take") {
    parts.push(satsWords(c.sats));
    if (c.mint) parts.push(`from ${c.mint}`);
  } else if (c.what === "save") {
    if (c.size !== void 0) parts.push(sizeWords(c.size));
    if (c.private !== void 0) parts.push(c.private ? "kept private" : "public: anyone with its address can fetch it");
  } else if (c.what === "allow") {
    if (c.site) parts.push(c.site);
    if (c.family) parts.push(c.family);
    if (c.lasts) parts.push(`for ${lastsWords(c.lasts)}`);
  }
  return parts.join(" \xB7 ");
}
var lastsWords = (s) => {
  const [n, unit] = s >= 86400 ? [Math.round(s / 86400), "day"] : s >= 3600 ? [Math.round(s / 3600), "hour"] : [Math.max(1, Math.round(s / 60)), "minute"];
  return `${n} ${unit}${n === 1 ? "" : "s"}`;
};
function vrAllowRows(c) {
  const rows = [];
  let group = null;
  const all = c.allows ?? [];
  for (const l of [...all.filter((x) => x.sensitive), ...all.filter((x) => !x.sensitive)]) {
    if (l.group !== group && l.group) rows.push({ heading: true, words: l.group, sensitive: l.sensitive });
    group = l.group;
    rows.push({ heading: false, words: l.sensitive ? `Sensitive: ${l.words}` : l.words, sensitive: l.sensitive });
  }
  return rows;
}
function vrQuestionLines(c) {
  return [
    ...c.warning ? [c.warning] : [],
    ...c.words ?? [],
    ...(c.lines ?? []).map((l) => `${l.label ?? l.role}: ${satsWords(l.sats)}${l.paid ? ", paid already" : ""}`)
  ];
}
function vrYesWords(c) {
  if (c.what === "allow") return "Allow";
  if (c.what === "pay") return `Pay ${satsWords(c.sats)}`;
  if (c.what === "take") return `Take ${satsWords(c.sats)}`;
  if (c.what === "save") return "Save it";
  if (c.what === "buy") return c.sats ? `Buy for ${satsWords(c.sats)}` : "Get it";
  if (c.what === "have") return "Show it to this world";
  if (c.what === "list") return c.starting ? "Start the list" : "Change the list";
  return "Sign it";
}
var vrNoWords = (c) => c.what === "pay" || c.what === "buy" ? "Don't pay" : c.what === "allow" ? "Not now" : "No";
var allowAs = null;
var allowingAs = (c) => allowAs?.confirm === c.confirm ? allowAs.n : c.chosen;
var faces = /* @__PURE__ */ new Map();
var decoding = /* @__PURE__ */ new Set();
function vrFace(picture, decoded) {
  if (!picture || typeof Image === "undefined") return null;
  if (faces.has(picture)) return faces.get(picture);
  if (decoding.has(picture)) return void 0;
  if (faces.size > 24) faces.clear();
  decoding.add(picture);
  const img = new Image();
  const done = (ok) => {
    decoding.delete(picture);
    faces.set(picture, ok && img.naturalWidth > 0 && img.naturalWidth <= VR_CONFIRM2.picturePx && img.naturalHeight <= VR_CONFIRM2.picturePx ? img : null);
    decoded?.();
  };
  img.onload = () => done(true);
  img.onerror = () => done(false);
  img.src = picture;
  return void 0;
}
var vrAsideFor = (what) => what === "pay" || what === "take" ? "wallet" : what === "save" || what === "pick" ? "files" : what === "buy" || what === "have" ? "buy" : "allow";
var vrStands = null;
var vrAsked = null;
var vrSeenAt = 0;
var VR_PLAIN_LINES = 2;
var VR_DONE_MS = [2e3, 3e3];
var VR_SILENT_MS = 2e4;
var VR_DOING = {
  allow: ["Allowing\u2026", "Allowed", "Nothing was allowed."],
  pay: ["Paying\u2026", "Paid", ""],
  buy: ["Paying\u2026", "Paid", ""],
  take: ["Taking it\u2026", "Taken", ""],
  save: ["Saving\u2026", "Saved", "Nothing was saved."],
  pick: ["Fetching it\u2026", "Chosen", "Nothing was given to this world."],
  have: ["Showing it\u2026", "Shown", "Nothing was shown."],
  list: ["Changing it\u2026", "Changed", "Nothing was changed."],
  sign: ["Signing\u2026", "Signed", "Nothing was signed."]
};
function vrStandsCard(s, told) {
  const { c } = s;
  const [doing, done, not] = VR_DOING[c.what] ?? VR_DOING.sign;
  const money = vrMoney(c);
  const about = told?.small || (money ? satsWords(c.sats) : "");
  const card = (title, sub, text = "") => ({ title, tag: "BitLogin", proven: false, sub, copy: "", text, picture: "", color: "", now: [], sign: s.is === "said" ? "failed" : s.is, acts: ["bitlogin-asks-close", "bitlogin-asks-again"] });
  if (s.is === "working") return card(doing, about);
  if (s.is === "done") return card(done, told?.is === "done" && told.at >= s.at ? told.words : about);
  if (s.is === "said") return card("BitLogin's answer", "", s.words);
  if (s.is === "failed") return card("That didn't work", "", s.words || `BitLogin didn't answer. ${not}`);
  return card("We don't know yet", about, money ? `Your ${satsWords(c.sats)} may have gone. Look before you try again.` : "It may have been saved. Look in your files before you try again.");
}
var vrWaySection = (redraw, told) => ({
  id: VR_ASKS_TAB,
  label: "BitLogin asks",
  icon: "key",
  card: () => {
    const up = worldSigner().confirming;
    if (!up && vrStands) return vrStandsCard(vrStands, told?.() ?? null);
    const c = up ?? vrAsked;
    if (!c) return null;
    const as = c.what === "allow" ? c.accounts?.find((a) => a.n === allowingAs(c)) : void 0;
    const face = as ? vrFace(as.picture, redraw) : null;
    return {
      title: vrQuestionTitle(c),
      tag: "BitLogin asks",
      proven: false,
      sub: vrQuestionAmounts(c),
      copy: "",
      text: as ? `As ${as.name}${as.short && as.short !== as.name ? ` \xB7 ${as.short}` : ""}` : "",
      picture: "",
      ...face ? { face } : {},
      color: as?.color ?? "#f2a33a",
      now: [],
      ...as ? {} : { sign: "ask" },
      acts: ["bitlogin-asks-no", "bitlogin-asks-yes"]
    };
  },
  note: () => {
    const signer = worldSigner();
    const what = signer.confirming?.what ?? vrStands?.c.what;
    if (!what) return "";
    if (what === "allow" && !signer.vr.length) return "In BitLogin's own words, asked inside VR, where BitLogin's own page can't be seen: a world could show you anything here.";
    return "In BitLogin's own words. You chose to answer BitLogin inside VR in this world: a world you let in could show you anything here.";
  }
});
function vrWayActions(controls, opts = {}) {
  const signer = worldSigner();
  let shown = null;
  let rows = [];
  let lastWhat = null;
  let ownPageUntil = 0;
  const up = () => signer.confirming;
  const moment = () => controls.say("A moment: press again.");
  let moreOpen = false;
  let again = null;
  const redraw = () => controls.signal("signer");
  const takes = () => Date.now() - Math.max(vrSeenAt, up()?.shown ?? 0, vrStands?.at ?? 0) >= ROW_GUARD_MS;
  const drawnReady = () => void setTimeout(redraw, ROW_GUARD_MS + 20);
  const stand = (is, c, words = "") => {
    const mine = { c, is, words, at: Date.now(), again };
    vrStands = mine;
    redraw();
    if (is !== "done") drawnReady();
    if (is === "done") setTimeout(() => vrStands === mine && leave2(), VR_DONE_MS[vrMoney(c) ? 1 : 0]);
    if (is === "working" && !vrMoney(c) && c.what !== "save") setTimeout(() => vrStands === mine && stand("failed", c), VR_SILENT_MS);
  };
  const leave2 = () => {
    controls.signal(`away:${VR_ASKS_TAB}`);
    vrStands = vrAsked = null;
    redraw();
  };
  const yes = (file) => {
    const c = up();
    if (!c || !takes()) return moment();
    if (signer.onAnswered) stand("working", c);
    if (signer.confirm(true, file, c.what === "allow" ? allowingAs(c) : void 0)) return signer.onAnswered ? void 0 : leave2();
    vrStands = null;
    redraw();
    moment();
  };
  const no = () => {
    const c = up();
    if (!c) return;
    const allowing = c.what === "allow";
    signer.confirm(false, void 0, allowing ? allowingAs(c) : void 0);
    if (!vrMoney(c)) controls.say(allowing ? "Nothing was allowed." : "Nothing was done.");
    else if (!again) controls.say(NOT_PAID);
    leave2();
  };
  signer.onAnswered?.((how) => {
    const s = vrStands;
    if (!s || s.c.confirm !== how.confirm || up()) return;
    if (how.is === "done") return stand("done", s.c);
    if (how.is === "unheard") return stand(vrMoney(s.c) || s.c.what === "save" ? "unknown" : "failed", s.c);
    if (how.words === OWN_PAGE_WORDS) return leave2();
    if (vrMoney(s.c) || how.words) return stand("said", s.c, how.words || NOT_PAID);
    stand("failed", s.c, `BitLogin said no. ${(VR_DOING[s.c.what] ?? VR_DOING.sign)[2]}`);
  });
  controls.onSignal((name) => {
    if (name === "menuOpen" && up()) {
      vrSeenAt = Date.now();
      redraw();
      drawnReady();
    }
    if (name !== `closed:${VR_ASKS_TAB}`) return;
    if (up()) no();
    else if (vrStands) leave2();
  });
  controls.rowsNow?.seenBy(() => !!vrStands);
  const lay = () => {
    const c = up();
    const now = c ? c.confirm : null;
    if (now === shown) return;
    shown = now;
    for (const id of rows) controls.remove(id);
    rows = [];
    if (!c) {
      if (vrAsked && !vrStands) {
        if (!vrMoney(vrAsked) && Date.now() - vrAsked.shown >= VR_CONFIRM2.withinMs - 1e3) controls.say(`BitLogin stopped asking. ${(VR_DOING[vrAsked.what] ?? VR_DOING.sign)[2]}`);
        leave2();
      }
      return;
    }
    vrAsked = c;
    vrStands = null;
    moreOpen = false;
    vrSeenAt = Date.now();
    again = controls.rowsNow?.again() ?? null;
    drawnReady();
    lastWhat = c.what;
    const lines = c.what === "allow" ? [] : vrQuestionLines(c);
    lines.forEach((words, i) => {
      const id = `bitlogin-asks-line-${i}`;
      rows.push(id);
      controls.add({ id, section: VR_ASKS_TAB, kind: "line", label: words, act: () => {
      } });
    });
    if (c.what === "allow") {
      allowAs = null;
      const accounts = c.accounts ?? [];
      if (accounts.length > 1) {
        accounts.forEach((a, i) => {
          const id = `bitlogin-asks-as-${i}`;
          rows.push(id);
          controls.add({
            id,
            section: VR_ASKS_TAB,
            icon: "you",
            label: `As ${a.name}${a.short && a.short !== a.name ? ` \xB7 ${a.short}` : ""}`,
            on: () => up() ? allowingAs(up()) === a.n : false,
            act: () => {
              const now2 = up();
              if (now2?.confirm !== c.confirm) return;
              allowAs = { confirm: c.confirm, n: a.n };
              controls.signal("signer");
            }
          });
        });
      }
      const all = vrAllowRows(c);
      const plain = all.filter((r) => !r.heading && !r.sensitive);
      const folded = new Set(plain.length > VR_PLAIN_LINES + 1 ? [...all.filter((r) => r.heading), ...plain.slice(VR_PLAIN_LINES)] : []);
      const allow = [...c.warning ? [{ heading: false, words: c.warning, sensitive: true }] : [], ...all, ...c.more ? [{ heading: false, words: c.more, sensitive: false }] : []];
      allow.forEach((r, i) => {
        const id = `bitlogin-asks-allow-${i}`;
        rows.push(id);
        controls.add({ id, section: VR_ASKS_TAB, kind: "line", icon: r.heading ? "list" : r.sensitive ? "key" : "check", ...r.sensitive ? { tone: "warn" } : {}, label: r.words, ...folded.has(r) ? { hidden: () => !moreOpen } : {}, act: () => {
        } });
      });
      if (folded.size) {
        rows.push("bitlogin-asks-more");
        controls.add({
          id: "bitlogin-asks-more",
          section: VR_ASKS_TAB,
          icon: "list",
          label: () => moreOpen ? "Less" : "More info",
          detail: () => moreOpen ? "" : `And ${plain.length - VR_PLAIN_LINES} more it could do`,
          act: () => {
            moreOpen = !moreOpen;
            redraw();
          }
        });
      }
    }
    (c.files ?? []).forEach((file, i) => {
      const id = `bitlogin-asks-file-${i}`;
      rows.push(id);
      controls.add({
        id,
        section: VR_ASKS_TAB,
        icon: "list",
        label: `${file.name} \xB7 ${sizeWords(file.size)}${file.folder ? ` \xB7 ${file.folder}` : ""}${file.private ? "" : " \xB7 public"}`,
        // A press sooner than 0.9 s after the question came up isn't taken: it may have been meant for what was there.
        waits: () => !takes(),
        act: () => yes(file.id)
      });
    });
    controls.signal(`show:${VR_ASKS_TAB}`);
  };
  signer.onChange(() => {
    lay();
    controls.signal("signer");
  });
  signer.onRefusedWords((words) => {
    controls.say(words);
    if (words === PAYMENT_FIRST && up()) controls.signal(`show:${VR_ASKS_TAB}`);
    if (words === OWN_PAGE_WORDS) {
      ownPageUntil = Date.now() + VR_CONFIRM2.withinMs;
      controls.signal("signer");
    }
  });
  return [
    // Both there from the first, each in its own place, so that neither answer moves: one coming in later would stand where the
    // other had been, under a press meant for that. The yes isn't taken sooner than 0.9 s after the question came up.
    {
      id: "bitlogin-asks-no",
      section: VR_ASKS_TAB,
      icon: "close",
      label: () => {
        const c = up();
        return c ? vrNoWords(c) : "";
      },
      hidden: () => !up(),
      act: no
    },
    {
      id: "bitlogin-asks-yes",
      section: VR_ASKS_TAB,
      // Allow and Not now are drawn alike: neither is the one to press.
      get tone() {
        return up()?.what === "allow" ? "normal" : "primary";
      },
      icon: "check",
      label: () => {
        const c = up();
        return c ? vrYesWords(c) : "";
      },
      hidden: () => !up() || up().what === "pick",
      waits: () => !takes(),
      act: () => yes()
    },
    {
      id: "bitlogin-asks-close",
      section: VR_ASKS_TAB,
      icon: "close",
      label: "Close",
      hidden: () => !!up() || !vrStands || vrStands.is === "done",
      waits: () => !takes(),
      act: () => takes() ? leave2() : moment()
    },
    {
      id: "bitlogin-asks-again",
      section: VR_ASKS_TAB,
      tone: "primary",
      icon: () => vrStands?.is === "unknown" ? "receipt" : "forward",
      label: () => vrStands?.is === "unknown" ? "Look again" : "Try again",
      // Never to pay once more: only to look. And only where what they pressed is known.
      hidden: () => !!up() || !vrStands || !(vrStands.is === "unknown" ? vrMoney(vrStands.c) : vrStands.is === "failed" && vrStands.again),
      waits: () => !takes(),
      act: () => {
        if (!takes() || !vrStands) return moment();
        const { is, again: press } = vrStands;
        leave2();
        if (is === "unknown") controls.rowsNow?.lookAgain();
        else press?.();
      }
    },
    {
      id: "bitlogin-own-page",
      section: "you",
      icon: "key",
      label: () => `Open ${signer.host ?? "BitLogin"}'s own page`,
      short: "BitLogin",
      // For a minute after BitLogin said that is where it is done.
      hidden: () => Date.now() > ownPageUntil,
      act: () => {
        if (paymentIsOpen(signer)) return;
        ownPageUntil = 0;
        outOfVr(controls, () => ({ shown: signer.unlock(), gone: whenScreenGone(signer.panel) }), vrAsideFor(lastWhat));
      }
    },
    {
      id: "vr-way",
      section: "you",
      icon: "vr",
      label: "Use BitLogin inside VR: on",
      short: "In VR",
      on: () => signer.vr.length > 0,
      hidden: () => signer.vr.length === 0,
      act: () => {
        signer.vrOff();
        controls.say(`BitLogin inside VR is off for this world: what it asks is on its own page again. Turning it back on is done on your phone, at a pairing.`);
      }
    }
  ];
}

export {
  windowsShownInVr,
  hostVrAside,
  outOfVr,
  whenWindowGone,
  whenScreenGone,
  readProfile,
  createProfiles,
  rowHere,
  signInHere,
  SIGN_IN_WISH_MS,
  wishOnceSignedIn,
  signInStarts,
  justCarriedOut,
  signInFirst,
  guestHere,
  keyIn,
  addFollowingControls,
  FROM_YOUR_PHONE,
  ONE_MOMENT,
  PAYMENT_FIRST,
  PAYMENT_ON_ITS_WAY,
  BUY_TOO_OFTEN,
  refusedForNow,
  refusedWords,
  signingIn,
  OWN_FILES_WAIT,
  allowOwnFilesWords,
  receiptStore,
  readKeptReceipt,
  keepReceipt,
  dropReceipt,
  forgetReceipts,
  BAG_ADD_WAIT_MS,
  createWorldSigner,
  OWN_PAGE_WORDS,
  vrHas,
  vrOrAside,
  vrWaySection,
  vrWayActions,
  GATE_TIMES,
  createPaidGate,
  addGateControls,
  createPeople,
  savesOwed,
  handOverSaves,
  publishWithRoom,
  SAVE_NEWS,
  OTHER_SAVES,
  createSaves,
  signerNamed,
  hereAs,
  onHereAs,
  passWait,
  passWaitWords,
  seekPass,
  byName,
  identityKey,
  identityWords,
  youCard,
  identityHost,
  identitySection,
  identityAction,
  unansweredWords,
  signerKeyNow,
  onSignerKey,
  worldSigner,
  signerWho,
  useWorldSigner,
  worldSaves,
  worldPublish,
  addSavesControls,
  worldGate,
  pageRules,
  onPageRules,
  worldPeople,
  paymentIsOpen,
  signerAction,
  otherSignInAction,
  keepGuestAction,
  switchAccountAction,
  accountAction,
  filesAction,
  libraryAction,
  walletAction,
  figureAction
};
