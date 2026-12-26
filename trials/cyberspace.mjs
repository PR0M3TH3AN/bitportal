// Cyberspace's first step (docs/plans/cyberspace.md, step 1): its doorway in the room, its panel, and search on a
// fixed stretch of doors. In a real Chrome, a desk, a guest, by real presses where things are drawn:
//   - the doorway in the room, pressed, leads into Cyberspace; with nothing typed, the search hall is empty, its end arch
//     up close and the panel saying what it is for; a search stands its doors along it, and clearing empties it again;
//   - the box, pressed, takes the keys: typing doesn't walk the visitor; Enter searches; what is found is the
//     visitor's own (lists, curator), and a stranger's world that matches is left out;
//   - strangers' worlds are part of what is shown (the owner, 2026-12-02: block-list based): the pool's one broad
//     question is asked, and a stranger's world whose site doesn't vouch is never shown
//     (trials/cyberspace-strangers.mjs holds the vouched, the caps, and what is asked of a site);
//   - no stranger's site is asked anything, and nothing typed reaches a relay: no word, tag or relay search in any
//     question asked;
//   - how long a search takes over a full pool of 500, with the CPU slowed four times (about a mid phone);
//   - the way back, pressed, is the room again.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit in it, every press and key.
// Made up: the relays (this script: they answer the pool's question with 500 signed announcements made here, and
// keep what is sent), and BitLogin (blank pages: the visitor stays a guest). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/cyberspace.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
// Pictures from the trial, for the pull request: never committed.
const SHOTS = process.env.SHOTS ?? "/tmp";
const innerWidthOf = 1280;

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

// The pool: 500 announcements by 100 strangers, a handful about gardens.
const T = Math.floor(Date.now() / 1000) - 3600;
const keys = Array.from({ length: 100 }, (_, i) => new Uint8Array(32).fill(0).map((_, j) => (j === 0 ? 1 + i : j === 31 ? 7 : 3)));
const POOL = Array.from({ length: 500 }, (_, i) =>
  core.finalizeEvent(
    core.buildWorldEvent({
      d: `w${i}`,
      title: i === 7 ? "Garden Maze" : i === 8 ? "Neon Gardens of the Deep" : `Stranger's world ${i}`,
      summary: i % 50 === 3 ? "Paths between hedges." : "Somewhere to walk about in.",
      url: `https://w${i}.example/`,
      topics: ["walk", `t${i % 20}`, ...(i === 7 || i === 8 ? ["garden"] : [])],
      createdAt: T - i * 60,
    }),
    keys[i % keys.length],
  ),
);
// The Feed's worlds: the starter set's, every one (14 since the Agent Playground joined it, PR 333).
const FEED_WORLDS = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "src", "starter", "starter-set.json"), "utf8")).worlds.length;
// The operators' real block lists (read from public relays, trials/fixtures/blocked-world.json), given only once the
// visitor is inside.
const LISTS = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "fixtures", "blocked-world.json"), "utf8")).lists;
let listsOpen = false;
const STRANGER_GARDENS = ["Garden Maze", "Neon Gardens of the Deep"];

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  // The casual way at a desk, where what the pointer is on is what is pressed. A desk starts the other way.
  await ctx.addInitScript(() => { try { localStorage.setItem("bitportal:fps", "0"); } catch { /* a page with no storage */ } });
  const asked = [];
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) {
        asked.push(f);
        // The operators' block lists: held unanswered until the visitor is in Cyberspace (`listsOpen`), so the waiting
        // line is met on purpose, never by luck.
        if (listsOpen) for (const e of LISTS.filter((e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1])))) ws.send(JSON.stringify(["EVENT", m[1], e]));
        if (!f.kinds?.includes(37300) || f.authors || f.ids || f["#d"]) continue;
        for (const e of POOL.slice(0, f.limit ?? POOL.length)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      }
      // An empty, completed response is a real answer. Two such relays mark
      // an unpublished list as known empty. Simulate a pending request instead.
      if (!listsOpen && m.slice(2).some((f) => f.kinds?.includes(30078))) return;
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  const elsewhere = [];
  /** BitPortal's own copies of pictures, asked for from this page's own site. */
  const ownPictures = [];
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL && url.pathname.startsWith("/previews/")) ownPictures.push(url.pathname);
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) {
      elsewhere.push(url.href);
      return route.abort();
    }
    return portal(route, url.pathname);
  });
  // A stand-in for a choice the visitor made earlier, on the lobby page: they asked for more of #game.
  await ctx.addInitScript((portal) => {
    if (location.origin === portal && !localStorage.getItem("bitportal:hashtags")) localStorage.setItem("bitportal:hashtags", JSON.stringify({ like: ["game"], dislike: [] }));
  }, PORTAL);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  await page.goto(`${PORTAL}/walk/`, { timeout: 120000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? page.mainFrame();
  await until(() => room().evaluate(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.crossing?.() === "none"), 120000);
  seen["the room in the page that keeps the screen"] = new URL(page.url()).pathname;
  const ev = (fn, a) => room().evaluate(fn, a);
  const cyber = () => ev(() => window.__bitportalTest.cyberspace?.() ?? null);
  // Where something is on the screen: the room's own reading, moved by where its frame is in the page.
  const frameAt = async () => { const el = await room().frameElement().catch(() => null); return el ? ((await el.boundingBox()) ?? { x: 0, y: 0 }) : { x: 0, y: 0 }; };
  const press = async (name) => {
    const at = await ev((n) => window.__bitportalTest.screenOf?.(n) ?? null, name);
    if (!at) return false;
    const f = await frameAt();
    // As a hand does: to it first, so the room has seen what is under the pointer, then the press.
    await page.mouse.move(f.x + at[0], f.y + at[1], { steps: 4 });
    // Until the room shows it is pointed at (it lights up): a frame can be slow while the scene is still loading.
    await until(() => ev(() => !!window.__bitportalTest.state.pointed), 5000);
    await page.mouse.down();
    await page.mouse.up();
    return true;
  };
  const turnTo = async (name) => {
    // Face something: the room's own test aid for which way they look (it moves nothing). Again until it is on the
    // screen: the room's arrival can still be turning them as it settles.
    for (let i = 0; i < 10; i++) {
      await ev((n) => {
        const h = window.__bitportalTest;
        const at = h.thing?.(n)?.world;
        if (at && n.startsWith("cyberspace-doorway")) h.teleport(at[0] * 0.78, at[2] * 0.78);
        const [x, z] = h.where();
        if (at) h.face?.((Math.atan2(-(at[0] - x), -(at[2] - z)) * 180) / Math.PI);
      }, name);
      await page.waitForTimeout(500);
      const on = await ev((n) => window.__bitportalTest.screenOf?.(n) ?? null, name);
      if (on && on[0] > 0 && on[0] < innerWidthOf && on[1] > 0 && on[1] < 800) return true;
    }
    return false;
  };

  // ---- In, through the doorway: a real press on it.
  await turnTo("cyberspace-doorway");
  const pressedDoorway = await press("cyberspace-doorway-press");
  const inside = await until(async () => ((await cyber())?.inside ? await cyber() : null), 20000);
  check("the doorway in the room, pressed, leads into Cyberspace", pressedDoorway && !!inside, { pressedDoorway, inside: await cyber() });
  // Walked in from the room with the block lists still unread: the search panel says why strangers' worlds wait, on
  // itself, and no line is said over the view (BitPortal 376: on a phone those stood over the panel).
  const shellText = () => page.evaluate(() => { const h = document.querySelector(".shell-menu nswp-hud"); return (h?.shadowRoot ?? h)?.textContent ?? ""; }).catch(() => "");
  const waiting = await until(async () => { const c = await cyber(); return c?.panelSays === "Strangers' worlds come once the block list is read." ? c.panelSays : null; }, 10000);
  check("walked in from the room with the block lists unread, the search panel says why strangers' worlds wait, and no line over the view does", !!waiting && !/block list is read/.test(await shellText()), { waiting, line: (await shellText()).slice(0, 200) });
  listsOpen = true;
  // The bar under the shell: Home first, as in every world (the kit's BAR_FIRST: the main place, Home, Join), which it
  // can only be where the room's Home row has the kit's own id, `home`.
  const barWords = await until(async () => {
    const words = await page.evaluate(() => {
      const out = [];
      const walk = (root) => { for (const el of root.querySelectorAll("button")) { const r = el.getBoundingClientRect(); if (r.width > 0 && r.bottom > innerHeight - 140) out.push({ x: r.x, t: (el.textContent ?? "").replace(/\s+/g, " ").trim() }); } for (const el of root.querySelectorAll("*")) if (el.shadowRoot) walk(el.shadowRoot); };
      walk(document.querySelector(".shell-menu") ?? document.body);
      return out.sort((a, b) => a.x - b.x).map((b) => b.t);
    });
    return words.some((w) => /Home/.test(w)) ? words : null;
  }, 10000);
  const homeAt = barWords?.findIndex((w) => /Home/.test(w)) ?? -1;
  const joinAt = barWords?.findIndex((w) => /Join/.test(w)) ?? -1;
  check("in Cyberspace the bar's first key is Home, before Join", homeAt === 0 && (joinAt === -1 || joinAt > homeAt), barWords);
  // With nothing typed the search hall is empty (the owner, 2026-12-04: "can we have the search hall be empty until the
  // user searches for something?"): no doors, its end arch at its mouth under "Search above", and the panel saying what
  // the hall is for, or, while the operators' block list is still unread (as it stays here), that strangers' worlds wait
  // for it.
  const SAYS_EMPTY = ["Search, and what is found stands along this hall.", "Strangers' worlds come once the block list is read."];
  const browsing = await until(async () => { const c = await cyber(); return c?.searched > 0 && c.halls?.search ? c : null; }, 20000);
  const emptyHall = browsing && { found: browsing.found, hall: browsing.halls.search, says: browsing.panelSays, arch: browsing.searchEnd, pool: browsing.pool };
  seen["with nothing typed"] = emptyHall;
  check(
    "with nothing typed, the search hall is empty: no doors, its end arch at its mouth (within 6 m of the box), and the panel says what it is for",
    !!emptyHall && emptyHall.found === 0 && emptyHall.hall.doors === 0 && emptyHall.hall.gates === 0 && !!emptyHall.arch && emptyHall.arch[1] < 600 && Math.hypot(emptyHall.arch[0], emptyHall.arch[1] - 600) < 6 && SAYS_EMPTY.includes(emptyHall.says) && emptyHall.hall.says === "Search above",
    emptyHall,
  );
  // This copy shows only the worlds its operator lists (src/shared/instance.ts): what is searched is those.
  seen["the worlds searched on this copy"] = browsing?.pool ?? null;

  // ---- The box, pressed, takes the keys; typing doesn't walk; Enter searches.
  await turnTo("cyberspace-panel");
  const before = await ev(() => window.__bitportalTest.where());
  await press("cyberspace-box");
  await page.waitForTimeout(300);
  await page.keyboard.type("garden");
  await page.waitForTimeout(300);
  const typed = await cyber();
  const after = await ev(() => window.__bitportalTest.where());
  check("the box, pressed, takes the keys, and typing W, A, S and D in it doesn't walk", typed?.query === "garden" && Math.hypot(after[0] - before[0], after[1] - before[1]) < 0.05, { query: typed?.query, before, after });
  // How long a search takes over the full pool, with the CPU slowed four times (about a mid phone).
  const searchedBefore = typed?.searched ?? 0;
  await page.keyboard.press("Enter");
  const searched = await until(async () => { const c = await cyber(); return c && c.searched > searchedBefore ? c : null; }, 10000);
  check("Enter searches what is typed", !!searched && searched.query === "garden", searched);
  // What a search found is said on the panel, and not again in front of the visitor.
  await page.waitForTimeout(500);
  const toastAfterSearch = await ev(() => window.__bitportalTest.state.said ?? "");
  check("what a search found is said on the panel only, not again in front of the visitor", !!searched && !/found/.test(toastAfterSearch), { found: searched?.found, toastAfterSearch });
  // How long one search takes over a full pool of 500, the CPU slowed four times (about a mid phone): the room's own
  // search, over its worlds copied to 500.
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  const took = await ev(() => window.__bitportalTest.cyberspaceBench?.(500, "garden walk") ?? null);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  seen["one search over 500 worlds, CPU slowed 4x, ms (middle of five)"] = took === null ? null : Math.round(took * 100) / 100;
  check("a search over 500 worlds takes under 50 ms with the CPU slowed four times", typeof took === "number" && took < 50, took);
  const own = searched?.shown ?? [];
  // These strangers' sites don't vouch here (this script answers none of them): their worlds are never shown.
  // (trials/cyberspace-strangers.mjs holds what is shown where a site does vouch, and the caps.)
  await page.waitForTimeout(2000);
  const shownNow = (await cyber())?.shown ?? own;
  check("a stranger's world whose site doesn't vouch for it is never shown", !!searched && !shownNow.some((t) => STRANGER_GARDENS.includes(t)), { shown: shownNow, found: searched?.found });
  // The search's doors stand along the hall, and its arch has gone back past them; clearing empties it, the arch up close.
  // "garden" finds only strangers' worlds here, rightly not shown: the hall's doors are tried with "grove", one of ours,
  // and waited for, since doors arrive and settle (kit 0.135.0).
  await turnTo("cyberspace-panel");
  await press("cyberspace-box");
  await page.waitForTimeout(300);
  await page.keyboard.press("Control+A");
  await page.keyboard.type("grove");
  await page.keyboard.press("Enter");
  const afterSearch = await until(async () => { const c = await cyber(); return c?.query === "grove" && c.halls?.search?.settled && c.halls.search.gates > 0 ? c : null; }, 20000);
  seen["the hall, searched"] = { doors: afterSearch?.halls?.search?.doors, gates: afterSearch?.halls?.search?.gates, arch: afterSearch?.searchEnd };
  check("a search stands its doors along the hall, and the end arch stands back past them", (afterSearch?.halls?.search?.gates ?? 0) > 0 && !!afterSearch?.searchEnd && !!emptyHall?.arch && afterSearch.searchEnd[1] < emptyHall.arch[1] - 2, seen["the hall, searched"]);
  await turnTo("cyberspace-panel");
  await press("cyberspace-box");
  await page.waitForTimeout(300);
  await page.keyboard.press("Control+A");
  await page.keyboard.press("Backspace");
  await page.keyboard.press("Enter");
  const cleared = await until(async () => { const c = await cyber(); return c?.query === "" && c.halls?.search?.doors === 0 && c.halls.search.settled ? c : null; }, 15000);
  seen["the hall, cleared"] = cleared && { doors: cleared.halls.search.doors, arch: cleared.searchEnd, says: cleared.panelSays };
  check("clearing the search empties the hall again, its arch back up close, and the panel says what it is for", !!cleared && cleared.halls.search.gates === 0 && !!cleared.searchEnd && Math.abs(cleared.searchEnd[1] - emptyHall.arch[1]) < 0.01 && SAYS_EMPTY.includes(cleared.panelSays), seen["the hall, cleared"]);

  // A bundled Forge door must work on the first visit, before any relay supplies an update.
  const editor = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "src", "starter", "announcements", "forge.event.json"), "utf8"));
  const softHash = editor.tags.find((t) => t[0] === "preview" && t[2] === "pano-soft")[3];
  await turnTo("cyberspace-panel");
  await press("cyberspace-box");
  await page.waitForTimeout(300);
  await page.keyboard.type("forge.bitblocks.network");
  await page.keyboard.press("Enter");
  const forge = await until(async () => {
    const c = await cyber();
    return c?.query === "forge.bitblocks.network" && c.shown.includes("The Forge · Alpha") &&
      c.halls.search.settled && c.halls.search.softs > 0 && ownPictures.includes("/previews/" + softHash + ".webp") ? c : null;
  }, 20000);
  check("Forge stands in the search hall with the current mirrored soft panorama", !!forge, { softHash, shown: forge?.shown });
  await turnTo("cyberspace-panel");
  await press("cyberspace-box");
  await page.waitForTimeout(300);
  await page.keyboard.press("Control+A");
  await page.keyboard.press("Backspace");
  await page.keyboard.press("Enter");
  await until(async () => (await cyber())?.query === "", 10000);

  // ---- What the place is called, and what it says: "Cyberspace", once.
  const title = await ev(() => window.__bitportalTest.controls?.view?.().title ?? null);
  // The title card and the lines, as the page that keeps the screen draws them (in its menu's own shadow root).
  const shellWords = await page.evaluate(() => { const h = document.querySelector(".shell-menu nswp-hud"); return (h?.shadowRoot ?? h)?.textContent ?? ""; }).catch(() => "");
  check("the title card says Cyberspace inside, and its lines don't begin Your room", title === "Cyberspace" && shellWords.includes("Cyberspace") && !/Your room:/.test(shellWords), { title, shellWords: shellWords.slice(0, 300) });

  // ---- Saved Doors, for a guest who has saved nothing: empty, and how to save one (the owner, 2026-12-07: "These should
  // be empty until the user actualy saves some doors"). Nothing pre-filled: the starter set is the Feed's.
  const emptySaved = await until(async () => { const c = await cyber(); return c?.halls?.saved?.settled ? c : null; }, 15000);
  check("Saved Doors, with nothing saved: empty, nothing pre-filled, and how to save a door", !!emptySaved && emptySaved.savedHint === "Save a door and it is kept here" && emptySaved.saved.length === 0 && emptySaved.savedStretches.length === 0 && emptySaved.halls.saved.doors === 0 && emptySaved.halls.saved.says === "Save a door and it goes here", emptySaved && { hint: emptySaved.savedHint, stretches: emptySaved.savedStretches, saved: emptySaved.saved.slice(0, 3), hall: emptySaved.halls?.saved });

  // ---- The Feed arm: every world there is to show, in one of three sorts, each door saying why.
  await ev(() => window.__bitportalTest.teleport(-1.5, 600));
  const fedTags = await until(async () => { const c = await cyber(); return c?.feed?.length ? c : null; }, 10000);
  seen["the Feed, by hash tags"] = fedTags ? fedTags.feed.map((t, i) => `${t}${fedTags.feedWhy[i] ? ` (${fedTags.feedWhy[i]})` : ""}`) : null;
  check("the Feed arm is a hall of the listed worlds, sorted by hash tags to begin with", !!fedTags && fedTags.sort === "tags" && fedTags.feed.length === FEED_WORLDS, fedTags && { sort: fedTags.sort, feed: fedTags.feed.length });
  check("by hash tags, a world tagged #game (liked) comes first and says why", !!fedTags && ["The Arcade", "Moon Rider"].includes(fedTags.feed[0]) && fedTags.feedWhy[0] === "Here because it is tagged #game, which you like.", fedTags && { first: fedTags.feed[0], why: fedTags.feedWhy[0] });
  await turnTo("cyberspace-feed-board");
  await press("cyberspace-feed-rating");
  const byRating = await until(async () => { const c = await cyber(); return c?.sort === "rating" && c.feed.length === FEED_WORLDS ? c : null; }, 8000);
  check("User rating on the Feed's board, pressed, makes the Feed's hall again in that sort", !!byRating, (await cyber())?.sort);
  await press("cyberspace-feed-friends");
  const byFriends = await until(async () => { const c = await cyber(); return c?.sort === "friends" && c.feed.length === FEED_WORLDS ? c : null; }, 8000);
  // A guest follows nobody: no door gives a friend as its reason.
  check("Friends saves, pressed: a guest follows nobody, so no door gives a friend as its reason", !!byFriends && byFriends.feedWhy.every((w) => !/follow/.test(w)), byFriends && byFriends.feedWhy);

  // ---- Save, from a door in the Feed: a real press on the bar's Save, with words for here.
  // Where to stand at a hall's doorway: a step and a half in front of it (a stand-in move to where walking would take them).
  const standAt = async (arm, title) => {
    const d = await until(async () => (await cyber())?.doorsAt?.find((x) => x.arm === arm && x.title === title) ?? null, 8000);
    if (d) await ev(([x, z]) => window.__bitportalTest.teleport(x, z), [d.x + d.fx * 1.5, d.z + d.fz * 1.5]);
    return !!d;
  };
  const firstDoor = await ev(() => { const c = window.__bitportalTest.cyberspace(); return c.feed[0]; });
  await standAt("feed", firstDoor);
  await page.waitForTimeout(800);
  // The owner, 2026-12-04: "the 360 images are not loading in anymore". The Feed's worlds are the starter set's, whose
  // pictures BitPortal keeps a copy of (src/starter/previews.json): standing among them, the hall's doors show them, on
  // the picture's texture, fetched from /previews/ on this page's own site. Nothing failed when they didn't, until now.
  const pictured = await until(async () => { const h = (await cyber())?.halls?.feed; return h?.pictures > 0 ? h : null; }, 20000);
  seen["the Feed's pictures, BitPortal's own copies"] = { hall: pictured ?? (await cyber())?.halls?.feed ?? null, fetched: ownPictures.slice(0, 6) };
  check("a hall's doors show their pictures: BitPortal's own copies, fetched from /previews/ on this page's own site", !!pictured && pictured.pictures > 0 && ownPictures.length > 0, seen["the Feed's pictures, BitPortal's own copies"]);
  const saveKey = page.locator(".shell-menu").getByRole("button", { name: /^Save/ }).first();
  const saveBox = (await until(() => saveKey.isVisible(), 6000)) ? await saveKey.boundingBox() : null;
  if (saveBox) {
    await page.mouse.move(saveBox.x + saveBox.width / 2, saveBox.y + saveBox.height / 2);
    await page.waitForTimeout(150);
    await page.mouse.down();
    await page.mouse.up();
  }
  const savedSaid = await until(async () => { const w = await ev(() => window.__bitportalTest.state.said ?? ""); return /^Saved /.test(w) ? w : null; }, 6000);
  // Since the Room is home (docs/plans/the-room-is-home.md), a saved door stands in one of its frames.
  check("Save, from a door here, says where it is kept: in a frame in their room", !!savedSaid && savedSaid.includes("It's in a frame in your room") && !savedSaid.includes("opposite"), { firstDoor, saveBox: !!saveBox, savedSaid });
  // Said once, as the line at the foot, each part a sentence; no card in front of the visitor as well.
  const line = await until(async () => { const t = await page.evaluate(() => { const h = document.querySelector(".shell-menu nswp-hud"); return (h?.shadowRoot ?? h)?.textContent ?? ""; }); return t.includes(`Saved ${firstDoor}.`) ? t : null; }, 4000);
  const card = await ev(() => window.__bitportalTest.state.card ?? "");
  check("Save's words are said once, as the line: \"Saved <place>. It's in a frame in your room\"", !!line && line.includes(`Saved ${firstDoor}. It's in a frame in your room`) && !/^Saved /.test(card), { line: line ? line.slice(line.indexOf("Saved"), line.indexOf("Saved") + 80) : null, card });

  // ---- Saved Doors after that: the place saved first, under "Your saved places", in their wall's order.
  const keptNow = await until(async () => { const c = await cyber(); return c?.saved?.[0] === firstDoor ? c : null; }, 8000);
  check("Saved Doors then shows the place saved, first, as their own", !!keptNow && keptNow.savedStretches[0] === "Your saved places" && keptNow.savedHint === "" && keptNow.saved.length === 1, keptNow && { saved: keptNow.saved, stretches: keptNow.savedStretches, hint: keptNow.savedHint });
  // Remove, pressed on the bar at that door in Saved Doors: it goes, and the curator's list is back.
  await standAt("saved", firstDoor);
  await page.waitForTimeout(800);
  const removeKey = page.locator(".shell-menu").getByRole("button", { name: /^Remove/ }).first();
  const removeBox = (await until(() => removeKey.isVisible(), 6000)) ? await removeKey.boundingBox() : null;
  if (removeBox) {
    await page.mouse.move(removeBox.x + removeBox.width / 2, removeBox.y + removeBox.height / 2);
    await page.waitForTimeout(150);
    await page.mouse.down();
    await page.mouse.up();
  }
  const emptyAgain = await until(async () => { const c = await cyber(); return c?.savedHint ? c : null; }, 8000);
  const keptOnDevice = await ev(() => { try { return JSON.parse(localStorage.getItem("bitportal:saved") ?? "[]").length; } catch { return null; } });
  check("Remove, pressed at that door, takes it out of Saved Doors, and the hall is empty again", !!removeBox && !!emptyAgain && keptOnDevice === 0 && emptyAgain.saved.length === 0 && emptyAgain.savedStretches.length === 0, { removeBox: !!removeBox, keptOnDevice, state: emptyAgain && { saved: emptyAgain.saved.slice(0, 3), stretches: emptyAgain.savedStretches } });

  // ---- Nothing typed reached a relay.
  const leaks = asked.filter((f) => JSON.stringify(f).toLowerCase().includes("garden") || "search" in f || "#t" in f);
  const pools = asked.filter((f) => !f.authors && !f.ids && !f["#d"] && f.kinds?.length === 1 && f.kinds[0] === 37300);
  seen["questions asked of the relays"] = asked.length;
  check("nothing typed reached a relay: no word, no tag and no relay search in any question", leaks.length === 0, leaks.slice(0, 3));
  // Strangers' worlds are part of what is shown: the pool's one question is asked, and it is the broad one alone.
  // The stand-ins hold 500, so the pool comes back full and a search asks further back too (src/shared/cyberspace.ts,
  // FURTHER_PAGES): the same question older than the oldest held, `until` and nothing else added.
  const shape = (f) => JSON.stringify(Object.keys(f).sort());
  check("the pool's one question is the broad one: kinds 37300, limit 500, and nothing else (further back, `until` too)", pools.filter((f) => f.limit === 500 && !("until" in f)).length >= 1 && pools.filter((f) => f.limit === 500).every((f) => shape(f) === JSON.stringify(["kinds", "limit"]) || shape(f) === JSON.stringify(["kinds", "limit", "until"])), pools.filter((f) => shape(f) !== JSON.stringify(["kinds", "limit"])).slice(0, 3));


  // ---- The panel from behind: its other face reads the right way and does the same (a real press on its Search).
  // From the search arm's side of the lectern at the crossing's middle, a step and a bit back from it.
  await ev(() => window.__bitportalTest.teleport(0, 600 - 2.4));
  await turnTo("cyberspace-panel-back");
  const searchedBefore2 = (await cyber())?.searched ?? 0;
  await press("cyberspace-search-back");
  const fromBehind = await until(async () => { const c = await cyber(); return c && c.searched > searchedBefore2 ? c : null; }, 6000);
  check("the panel works from behind too: its other face, pressed, searches", !!fromBehind, { before: searchedBefore2, after: (await cyber())?.searched });

  // ---- What it costs: at the spawn, then each hall walked to its end (stand-in moves, two metres at a time, the
  // hall updating as it goes), and at the spawn again. On this copy each hall has 13 doors, so each ends soon.
  const cost = () => ev(() => window.__bitportalTest.renderInfo());
  await ev(() => window.__bitportalTest.teleport(0, 609));
  await page.waitForTimeout(1500);
  const atSpawn = await cost();
  // Twice round: walk each hall to its end and come back. The first time round, every door of a hall this short has
  // stood and nearby pictures have loaded; the second time round must cost what the first did, or something is kept.
  const circuit = async () => {
    const walked = {};
    for (const [arm, dx, dz] of [["search", 0, -1], ["feed", 1, 0], ["saved", -1, 0]]) {
      let most = { calls: 0, triangles: 0, geometries: 0, textures: 0 };
      let ended = null;
      for (let m = 4; m <= 60; m += 2) {
        await ev(([x, z]) => window.__bitportalTest.teleport(x, z), [dx * m, 600 + dz * m]);
        await page.waitForTimeout(120);
        const c = await cost();
        most = Object.fromEntries(Object.keys(most).map((k) => [k, Math.max(most[k], c[k])]));
        const h = (await cyber())?.halls?.[arm];
        if (h?.state === "done") ended = { m, says: h.says, gates: h.gates };
      }
      walked[arm] = { most, ended };
    }
    await ev(() => window.__bitportalTest.teleport(0, 609));
    await page.waitForTimeout(1500);
    return { walked, back: await cost() };
  };
  const first = await circuit();
  const second = await circuit();
  seen["costs at a desk"] = { atSpawn, first, second };
  // An empty hall's arch says how to fill it: the search hall with nothing searched, Saved Doors with nothing saved.
  const endsIn = (a) => (first.walked[a].ended?.gates ?? 0) > 0 ? "That's all for now" : a === "search" ? "Search above" : a === "saved" ? "Save a door and it goes here" : "That's all for now";
  check("each hall, walked to its end, ends in the kit's lit arch: That's all for now, or, empty, how to fill it", ["search", "feed", "saved"].every((a) => first.walked[a].ended?.says === endsIn(a)), first.walked);
  check("twice round every hall and back, the second costs what the first did: nothing is kept that should go", second.back.geometries <= first.back.geometries + 4 && second.back.textures <= first.back.textures + 4, { first: first.back, second: second.back });

  // ---- Nothing behind the arrival (the owner, 2026-12-16: your room is its own place): no way back stands there, and
  // your room is the menu's Home row: a real press on the bar's Home key.
  const behind = await ev(() => { const h = window.__bitportalTest; return { wayBack: !!h.thing?.("cyberspace-way-back"), sign: !!h.thing?.("cyberspace-sign-back") }; });
  check("nothing stands behind the arrival: no way back, no sign", !behind.wayBack && !behind.sign, behind);
  const homeKey = await page.evaluate(() => {
    let at = null;
    const walk = (root) => { for (const el of root.querySelectorAll("button")) { const r = el.getBoundingClientRect(); if (!at && r.width > 0 && r.bottom > innerHeight - 140 && /Home/.test(el.textContent ?? "")) at = [r.x + r.width / 2, r.y + r.height / 2]; } for (const el of root.querySelectorAll("*")) if (el.shadowRoot) walk(el.shadowRoot); };
    walk(document.querySelector(".shell-menu") ?? document.body);
    return at;
  });
  if (homeKey) {
    await page.mouse.move(homeKey[0], homeKey[1], { steps: 3 });
    await page.mouse.down();
    await page.mouse.up();
  }
  const home = await until(async () => { const c = await cyber(); return c && !c.inside ? c : null; }, 8000);
  // They are out of Cyberspace a moment before the room is the place: that is said once it has been drawn, under the stars.
  const place = await until(async () => ((await ev(() => window.__bitportalTest.state.place)) === "room" ? "room" : null), 15000) ?? (await ev(() => window.__bitportalTest.state.place));
  check("the bar's Home key, pressed, is your room again", !!homeKey && !!home && place === "room", { homeKey, cyber: await cyber(), place });
  check("no page errors", errors.length === 0, errors);

  // ---- A phone held upright, and a made-up headset: each in a context of its own, the relays saying nothing.
  const open = async (options, path) => {
    const c = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
    await c.addInitScript(() => { try { localStorage.setItem("bitportal:fps", "0"); } catch { /* a page with no storage */ } });
    await c.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""])); }));
    await c.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      if (url.origin !== PORTAL) return route.abort();
      return portal(route, url.pathname);
    });
    const p = await c.newPage();
    const errs = [];
    p.on("pageerror", (e) => errs.push(String(e).slice(0, 200)));
    await p.goto(`${PORTAL}${path}`, { timeout: 120000 });
    const r = () => p.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? p.mainFrame();
    const wait = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await p.waitForTimeout(150); } };
    await wait(() => r().evaluate(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.crossing?.() === "none"), 120000);
    const e = (fn, a) => r().evaluate(fn, a);
    const face = async (name) => {
      for (let i = 0; i < 10; i++) {
        await e((n) => { const h = window.__bitportalTest; const at = h.thing?.(n)?.world; if (at && n.startsWith("cyberspace-doorway")) h.teleport(at[0] * 0.78, at[2] * 0.78); const [x, z] = h.where(); if (at) h.face?.((Math.atan2(-(at[0] - x), -(at[2] - z)) * 180) / Math.PI); }, name);
        await p.waitForTimeout(500);
        const on = await e((n) => window.__bitportalTest.screenOf?.(n) ?? null, name);
        if (on && on[0] > 0 && on[1] > 0 && on[0] < (options.viewport?.width ?? 1280) && on[1] < (options.viewport?.height ?? 800)) return on;
      }
      return null;
    };
    return { c, p, errs, e, wait, face, cyber: () => e(() => window.__bitportalTest.cyberspace?.() ?? null) };
  };

  // A phone held upright: in by a real tap on the doorway; how much of the view the panel covers on arriving and after
  // one tap on the floor ahead; the halls standing as many doors as a phone may.
  {
    const phone = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 }, "/walk/");
    // A tap on the doorway; again if the room was still settling from its arrival (it can turn the visitor as it does).
    let inside = null;
    let at = null;
    for (let i = 0; i < 3 && !inside; i++) {
      at = await phone.face("cyberspace-doorway-press");
      if (at) await phone.p.touchscreen.tap(at[0], at[1]);
      inside = await phone.wait(async () => ((await phone.cyber())?.inside ? await phone.cyber() : null), 10000);
    }
    check("phone: a real tap on the doorway leads into Cyberspace", !!inside, { at, inside });
    await phone.p.waitForTimeout(2500);
    const arriving = await phone.e(() => window.__bitportalTest.coverOf("cyberspace-panel"));
    await phone.p.screenshot({ path: `${SHOTS}/cyberspace-phone-arriving.png` }).catch(() => {});
    // One tap on the floor ahead, as a visitor's first step.
    await phone.p.touchscreen.tap(195, 640);
    await phone.p.waitForTimeout(3500);
    const stepped = await phone.e(() => window.__bitportalTest.coverOf("cyberspace-panel"));
    const where = await phone.e(() => window.__bitportalTest.where());
    await phone.p.screenshot({ path: `${SHOTS}/cyberspace-phone-first-step.png` }).catch(() => {});
    seen["phone: share of the view the panel covers"] = { arriving, stepped, where };
    check("phone: the panel is beside the view, never filling it: under a third of it on arriving and after a first step", arriving !== null && stepped !== null && arriving < 0.34 && stepped < 0.34, { arriving, stepped, where });
    const halls = (await phone.cyber())?.halls;
    check("phone: each hall stands at most 16 doorways, as the kit allows a phone", !!halls && halls.feed?.gates > 0 && ["search", "feed", "saved"].every((a) => halls[a] && halls[a].gates <= 16 && halls[a].pictures <= 4), halls);
    check("phone: no page errors", phone.errs.length === 0, phone.errs);
    await phone.c.close();
  }

  // A made-up headset (the room's `?xr=emulate`): in by a real press on the doorway, then into VR by a real press on
  // Enter VR; the halls stand as many doors as a headset may, and show at most four pictures.
  {
    const vr = await open({ viewport: { width: 1280, height: 800 } }, "/walk/?xr=emulate");
    // As at a desk: to the doorway, until the room shows it pointed at, and pressed. Again if the room was still
    // settling from its arrival (it can turn the visitor as it does).
    let inside = null;
    for (let i = 0; i < 3 && !inside; i++) {
      const at = await vr.face("cyberspace-doorway-press");
      if (at) {
        await vr.p.mouse.move(at[0], at[1], { steps: 3 });
        await vr.wait(() => vr.e(() => !!window.__bitportalTest.state.pointed), 5000);
        await vr.p.mouse.down();
        await vr.p.mouse.up();
      }
      inside = await vr.wait(async () => ((await vr.cyber())?.inside ? await vr.cyber() : null), 10000);
    }
    const pressEnter = async () => {
      for (const f of [vr.p.mainFrame(), ...vr.p.frames()]) {
        const b = f.getByRole("button", { name: /Enter VR/ }).first();
        if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await vr.p.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
        const offer = f.locator("#nswp-enter-vr");
        if (await offer.isVisible().catch(() => false)) { const box = await offer.boundingBox(); if (box) { await vr.p.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
      }
      return false;
    };
    await vr.e(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
    const pressed = await vr.wait(() => pressEnter(), 10000);
    const presenting = await vr.wait(() => vr.e(() => window.__bitportalTest.state.xr === "presenting"), 30000);
    // The halls stand again for a headset's counts: in the made-up headset a frame comes slowly, so this may take a while.
    // The kit trims a hall's pictures to the device's most on a frame: until a headset frame has run, a hall can still
    // show the desk's eight. So this waits for one, as long as it waits for the doorways.
    const fits = (h) => !!h && ["search", "feed", "saved"].every((a) => h[a]?.gates > 0 && h[a].gates <= 16 && h[a].pictures <= 4);
    const halls = (await vr.wait(async () => { const h = (await vr.cyber())?.halls; return fits(h) ? h : null; }, 20000)) ?? (await vr.cyber())?.halls;
    seen["headset: halls"] = halls;
    check("headset: in Cyberspace, a real press on Enter VR starts a session in the made-up headset", !!inside && !!pressed && !!presenting, { inside: !!inside, pressed, presenting });
    check("headset: each hall stands at most 16 doorways and shows at most four pictures", !!halls && halls.feed?.gates > 0 && ["search", "feed", "saved"].every((a) => halls[a] && halls[a].gates <= 16 && halls[a].pictures <= 4), halls);
    check("headset: no page errors", vr.errs.length === 0, vr.errs);
    await vr.c.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ results, seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
