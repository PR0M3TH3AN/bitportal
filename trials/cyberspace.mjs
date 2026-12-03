// Cyberspace's first step (docs/plans/cyberspace.md, step 1): its doorway in the room, its panel, and search on a
// fixed stretch of doors. In a real Chrome, a desk, a guest, by real presses where things are drawn:
//   - the doorway in the room, pressed, leads into Cyberspace; with nothing typed, the arm shows worlds to walk to;
//   - the box, pressed, takes the keys: typing doesn't walk the visitor; Enter searches; what is found is the
//     visitor's own (lists, curator), and a stranger's world that matches is left out;
//   - this copy shows only the worlds its operator lists (src/shared/instance.ts, `allowListOnly`): the strangers
//     switch includes nothing here and says so, and the pool's broad question isn't asked, since nothing it brought
//     could be shown (on a copy that shows more, src/shared/cyberspace.ts's tests hold the switch and the pool);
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
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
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
const STRANGER_GARDENS = ["Garden Maze", "Neon Gardens of the Deep"];

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  const asked = [];
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) {
        asked.push(f);
        if (!f.kinds?.includes(37300) || f.authors || f.ids || f["#d"]) continue;
        for (const e of POOL.slice(0, f.limit ?? POOL.length)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      }
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  const elsewhere = [];
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === "https://bitlogin.network") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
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
  const browsing = await until(async () => { const c = await cyber(); return c?.found > 0 ? c : null; }, 20000);
  seen["with nothing typed"] = browsing ? { found: browsing.found, shown: browsing.shown.length, pool: browsing.pool } : null;
  check("with nothing typed, the arm shows worlds to walk to, a fixed stretch of at most 12", !!browsing && browsing.shown.length > 0 && browsing.shown.length <= 12, browsing);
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
  // On this copy "garden" finds nothing: that is said on the panel, and not again in front of the visitor.
  await page.waitForTimeout(500);
  const toastAfterNothing = await ev(() => window.__bitportalTest.state.said ?? "");
  check("Nothing found is said on the panel only, not again in front of the visitor", searched?.found === 0 && !/Nothing found/.test(toastAfterNothing), { found: searched?.found, toastAfterNothing });
  // How long one search takes over a full pool of 500, the CPU slowed four times (about a mid phone): the room's own
  // search, over its worlds copied to 500.
  const cdp = await ctx.newCDPSession(page);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  const took = await ev(() => window.__bitportalTest.cyberspaceBench?.(500, "garden walk") ?? null);
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 1 });
  seen["one search over 500 worlds, CPU slowed 4x, ms (middle of five)"] = took === null ? null : Math.round(took * 100) / 100;
  check("a search over 500 worlds takes under 50 ms with the CPU slowed four times", typeof took === "number" && took < 50, took);
  const own = searched?.shown ?? [];
  check("what is found is the visitor's own: a stranger's world that matches is left out", !!searched && !own.some((t) => STRANGER_GARDENS.includes(t)), { shown: own, found: searched?.found });

  // ---- Strangers: this copy shows only its operator's list, so there are none to include, and the switch says so.
  const manifestsBefore = elsewhere.filter((u) => /\.example\//.test(u)).length;
  await press("cyberspace-strangers");
  await page.waitForTimeout(800);
  const afterSwitch = await cyber();
  const keptSwitch = await ev(() => localStorage.getItem("bitportal:cyberspace-strangers"));
  const said = await ev(() => window.__bitportalTest.state.said ?? null);
  seen["the switch, pressed, on this copy"] = said;
  check("on a copy that shows only its operator's list, the strangers switch includes nothing, and isn't turned on", !!afterSwitch && !afterSwitch.strangers && !afterSwitch.shown.some((t) => STRANGER_GARDENS.includes(t)) && keptSwitch === null, { afterSwitch, keptSwitch });
  await page.waitForTimeout(1500);
  const manifestsAfter = elsewhere.filter((u) => /\.example\//.test(u)).length;
  check("no stranger's site is asked anything while the visitor stands at the panel, away from its door", manifestsAfter === manifestsBefore, elsewhere.slice(-5));

  // ---- What the place is called, and what it says: "Cyberspace", once.
  const title = await ev(() => window.__bitportalTest.controls?.view?.().title ?? null);
  // The title card and the lines, as the page that keeps the screen draws them (in its menu's own shadow root).
  const shellWords = await page.evaluate(() => { const h = document.querySelector(".shell-menu nswp-hud"); return (h?.shadowRoot ?? h)?.textContent ?? ""; }).catch(() => "");
  check("the title card says Cyberspace inside, and its lines don't begin Your room", title === "Cyberspace" && shellWords.includes("Cyberspace") && !/Your room:/.test(shellWords), { title, shellWords: shellWords.slice(0, 300) });

  // ---- Saved Doors, for a guest who has saved nothing: the curator's list, and how to save one.
  const emptySaved = await until(async () => { const c = await cyber(); return c?.saved?.length ? c : null; }, 8000);
  check("Saved Doors, with nothing saved: the curator's list, and how to save a door", !!emptySaved && emptySaved.savedHint === "Save a door and it is kept here" && /^Picked by /.test(emptySaved.savedStretches[0] ?? ""), emptySaved && { hint: emptySaved.savedHint, stretches: emptySaved.savedStretches, saved: emptySaved.saved.slice(0, 3) });

  // ---- The Feed arm: every world there is to show, in one of three sorts, each door saying why.
  await ev(() => window.__bitportalTest.teleport(-1.5, 600));
  const fedTags = await until(async () => { const c = await cyber(); return c?.feed?.length ? c : null; }, 10000);
  seen["the Feed, by hash tags"] = fedTags ? fedTags.feed.map((t, i) => `${t}${fedTags.feedWhy[i] ? ` (${fedTags.feedWhy[i]})` : ""}`) : null;
  check("the Feed arm shows the listed worlds, a page of 12, sorted by hash tags to begin with", !!fedTags && fedTags.sort === "tags" && fedTags.feed.length === 12, fedTags);
  check("by hash tags, a world tagged #game (liked) comes first and says why", !!fedTags && ["The Arcade", "Moon Rider"].includes(fedTags.feed[0]) && fedTags.feedWhy[0] === "Here because it is tagged #game, which you like.", fedTags && { first: fedTags.feed[0], why: fedTags.feedWhy[0] });
  await turnTo("cyberspace-feed-board");
  await press("cyberspace-feed-rating");
  const byRating = await until(async () => { const c = await cyber(); return c?.sort === "rating" ? c : null; }, 8000);
  check("User rating on the Feed's board, pressed, sorts it so", !!byRating && byRating.feed.length === 12, byRating && { sort: byRating.sort, feed: byRating.feed.slice(0, 3) });
  await press("cyberspace-feed-friends");
  const byFriends = await until(async () => { const c = await cyber(); return c?.sort === "friends" ? c : null; }, 8000);
  // A guest follows nobody: no door gives a friend as its reason.
  check("Friends saves, pressed: a guest follows nobody, so no door gives a friend as its reason", !!byFriends && byFriends.feedWhy.every((w) => !/follow/.test(w)), byFriends && byFriends.feedWhy);

  // ---- Save, from a door in the Feed: a real press on the bar's Save, with words for here.
  const firstDoor = await ev(() => { const c = window.__bitportalTest.cyberspace(); return c.feed[0]; });
  await ev(() => window.__bitportalTest.teleport(4.5, 600 - 1.2));
  await page.waitForTimeout(800);
  const saveKey = page.locator(".shell-menu").getByRole("button", { name: /^Save/ }).first();
  const saveBox = (await until(() => saveKey.isVisible(), 6000)) ? await saveKey.boundingBox() : null;
  if (saveBox) {
    await page.mouse.move(saveBox.x + saveBox.width / 2, saveBox.y + saveBox.height / 2);
    await page.waitForTimeout(150);
    await page.mouse.down();
    await page.mouse.up();
  }
  const savedSaid = await until(async () => { const w = await ev(() => window.__bitportalTest.state.said ?? ""); return /^Saved /.test(w) ? w : null; }, 6000);
  check("Save, from a door here, says where it is kept: on their wall in the room", !!savedSaid && savedSaid.includes("kept on your wall in your room") && !savedSaid.includes("opposite"), { firstDoor, saveBox: !!saveBox, savedSaid });
  // Said once, as the line at the foot, each part a sentence; no card in front of the visitor as well.
  const line = await until(async () => { const t = await page.evaluate(() => { const h = document.querySelector(".shell-menu nswp-hud"); return (h?.shadowRoot ?? h)?.textContent ?? ""; }); return t.includes(`Saved ${firstDoor}.`) ? t : null; }, 4000);
  const card = await ev(() => window.__bitportalTest.state.card ?? "");
  check("Save's words are said once, as the line: \"Saved <place>. It's kept on your wall in your room\"", !!line && line.includes(`Saved ${firstDoor}. It's kept on your wall in your room`) && !/^Saved /.test(card), { line: line ? line.slice(line.indexOf("Saved"), line.indexOf("Saved") + 80) : null, card });

  // ---- Saved Doors after that: the place saved first, under "Your saved places", in their wall's order.
  const keptNow = await until(async () => { const c = await cyber(); return c?.saved?.[0] === firstDoor ? c : null; }, 8000);
  check("Saved Doors then shows the place saved, first, as their own", !!keptNow && keptNow.savedStretches[0] === "Your saved places" && keptNow.savedHint === "" && keptNow.saved.length === 1, keptNow && { saved: keptNow.saved, stretches: keptNow.savedStretches, hint: keptNow.savedHint });
  // Remove, pressed on the bar at that door in Saved Doors: it goes, and the curator's list is back.
  await ev(() => window.__bitportalTest.teleport(-4.5, 600 - 1.2));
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
  check("Remove, pressed at that door, takes it out of Saved Doors, and the curator's list is back", !!removeBox && !!emptyAgain && keptOnDevice === 0 && /^Picked by /.test(emptyAgain.savedStretches[0] ?? ""), { removeBox: !!removeBox, keptOnDevice, state: emptyAgain && { saved: emptyAgain.saved.slice(0, 3), stretches: emptyAgain.savedStretches } });

  // ---- Nothing typed reached a relay.
  const leaks = asked.filter((f) => JSON.stringify(f).toLowerCase().includes("garden") || "search" in f || "#t" in f);
  const pools = asked.filter((f) => !f.authors && !f.ids && !f["#d"] && f.kinds?.length === 1 && f.kinds[0] === 37300);
  seen["questions asked of the relays"] = asked.length;
  check("nothing typed reached a relay: no word, no tag and no relay search in any question", leaks.length === 0, leaks.slice(0, 3));
  // On this copy the pool isn't asked for at all: nothing it brought could be shown.
  check("on a copy that shows only its operator's list, the pool's broad question isn't asked", pools.filter((f) => f.limit === 500).length === 0, pools.slice(0, 3));


  // ---- Back to the room, by the way back: a real press.
  await ev(() => window.__bitportalTest.teleport(0, 600 + 11));
  await turnTo("cyberspace-way-back");
  await press("cyberspace-way-back");
  const home = await until(async () => { const c = await cyber(); return c && !c.inside ? c : null; }, 8000);
  const place = await ev(() => window.__bitportalTest.state.place);
  check("the way back, pressed, is the room again", !!home && place === "room", { cyber: await cyber(), place });
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(JSON.stringify({ results, seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
