// A world the operators block is shown nowhere and opened by nothing, and not knowing is not allowed (NSWP
// docs/backlog/blocked-world-still-shown.md; the owner, 2026-12-03: "the blocked world is still showing in the feed and
// is still accessible"). Before this, a fresh guest's Cyberspace filled its halls before the operators' block list was
// read, BitFeed let every stranger through while the list was `not_found`, the list was asked once and never again, and
// /go/ never looked at it.
//
// The block is the real one: the official key's worlds block (naming the Block-list test world) and its empty people
// block, and the test world's own announcement, read from public relays on 2026-12-04 (trials/fixtures/
// blocked-world.json; nothing is signed here). Beside it, a stranger's world made here, Open Garden, whose site vouches
// for it: what a stranger's world does when the lists allow it. A fresh guest each time, on stand-in relays that:
//   - answer the lists at once: the blocked world is in no search, no Feed, no wall, no lobby; Open Garden comes
//     through; /go/ by its world's link, and by its bare address, says "This door is blocked" with no way on;
//   - answer at once without the lists, and give them only after twenty seconds: known empty meanwhile (BitFeed 0.7.0,
//     two relays answered), so nothing is held or said unread and Open Garden comes through at once;
//   - connect and then say nothing to the lists: strangers' worlds stay held for as long as this watches; /go/ to a
//     stranger's world waits ("Waiting for this copy's block list", no way on), and to a starter world opens as always.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit in it, every press and key,
// the operators' lists and the blocked world's announcement. Made up: the relays (this script), the two sites' manifests
// (Open Garden's, and the test world's own, which vouches as its real site does), and BitLogin (blank pages: a guest).
//
//   npm run build && npm run trial -- trials/blocked-world.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const FIXTURE = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8"));
const LISTS = FIXTURE.lists;
const BLOCKED = FIXTURE.world;
const BLOCKED_TITLE = "Block-list test world";
const BLOCKED_URL = "https://block-list-test-world.vercel.app/";
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

// A stranger's world made here, whose site vouches for it.
const OPEN_KEY = Uint8Array.from({ length: 32 }, (_, i) => (i === 0 ? 3 : 11));
const OPEN = core.finalizeEvent(core.buildWorldEvent({ d: "open-garden", title: "Open Garden", summary: "Somewhere to walk about in.", url: "https://open-garden.example/", topics: ["walk", "garden"], createdAt: Math.floor(Date.now() / 1000) - 600 }), OPEN_KEY);
const POOL = [BLOCKED, OPEN];
const manifests = {
  "https://open-garden.example": { schema: "nswp/manifest/0.3", listing: "allow", publishers: { [OPEN.pubkey]: { worlds: ["open-garden"] } }, worlds: { "open-garden": { entry: { url: "https://open-garden.example/", modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] },
  "https://block-list-test-world.vercel.app": { schema: "nswp/manifest/0.3", listing: "allow", publishers: { [BLOCKED.pubkey]: { worlds: ["block-list-test-world"] } }, worlds: { "block-list-test-world": { entry: { url: BLOCKED_URL, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] },
};
const matches = (f, e) =>
  (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

/** A fresh guest, and relays that give the lists `now`, `late` (after `lateMs`), or never (`silent`: connected, saying nothing). */
async function open(lists, lateMs = 20000) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  const began = Date.now();
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      const filters = m.slice(2);
      const asksLists = filters.some((f) => f.kinds?.includes(30078));
      if (asksLists && lists === "silent") return;
      const give = asksLists && lists === "late" && Date.now() - began < lateMs ? [] : LISTS;
      for (const f of filters) {
        // The pool's one broad question (no authors): the strangers' worlds.
        const worlds = f.kinds?.includes(37300) && !f.authors && !f.ids && !f["#d"] ? POOL : [...POOL, ...STARTER.worlds];
        for (const e of [...give, ...worlds]) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      }
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  const elsewhere = new Set();
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (manifests[url.origin]) {
      const cors = { "access-control-allow-origin": "*" };
      if (url.pathname === "/.well-known/nswp.json") return route.fulfill({ status: 200, contentType: "application/json", headers: cors, body: JSON.stringify(manifests[url.origin]) });
      return route.fulfill({ status: 404, headers: cors, body: "" });
    }
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) {
      // The rooms' connection service, stood in (served.mjs): asked as a room is joined, since kit 0.138.0.
      if (url.origin === ICE_FROM) return iceStandIn(route);
      elsewhere.add(url.origin);
      return route.abort();
    }
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("crash", () => errors.push("the page crashed"));
  page.on("close", () => console.log(`  (the ${lists} page closed)`));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150).catch(() => null); if (page.isClosed()) return got; } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  const s = { ctx, page, errors, until, room, ev, elsewhere, began };
  s.cyber = () => ev(() => window.__bitportalTest.cyberspace?.() ?? null);
  /** Into Cyberspace by its own address, watching from the first moment what each place shows of strangers. */
  s.arrive = async () => {
    s.everSeen = new Set();
    s.said = new Set();
    await page.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 120000 });
    await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
    await until(async () => ((await s.cyber())?.inside ? true : null), 30000);
    s.watching = true;
    void (async () => {
      while (s.watching) {
        const now = await s.look().catch(() => null);
        if (now) {
          for (const t of [...now.feedStrangers, ...now.shown, ...now.feed, ...now.walls]) s.everSeen.add(t);
          if (now.said) s.said.add(now.said);
        }
        await page.waitForTimeout(400).catch(() => (s.watching = false));
      }
    })();
  };
  /** What shows strangers' worlds now: the Feed's strangers, the search's results and hall, the room's walls. */
  s.look = () =>
    ev(() => {
      const h = window.__bitportalTest;
      const c = h.cyberspace?.() ?? {};
      return { feedStrangers: c.feedStrangers ?? [], shown: c.shown ?? [], feed: c.feed ?? [], found: c.found ?? 0, foundOwn: c.foundOwn ?? 0, says: c.panelSays ?? "", walls: (h.doors?.() ?? []).map((d) => d.title), unread: h.state.listsUnread ?? null, said: h.state.said ?? "" };
    });
  /** A search typed into Cyberspace's box: a real press on it, real keys. */
  s.search = async (words) => {
    for (let i = 0; i < 10; i++) {
      await ev((n) => { const h = window.__bitportalTest; const at = h.thing?.(n)?.world; const [x, z] = h.where(); if (at) h.face?.((Math.atan2(-(at[0] - x), -(at[2] - z)) * 180) / Math.PI); }, "cyberspace-box");
      await page.waitForTimeout(500);
      const at = await ev((n) => window.__bitportalTest.screenOf?.(n) ?? null, "cyberspace-box");
      if (at && at[0] > 0 && at[0] < 1280 && at[1] > 0 && at[1] < 800) {
        await page.mouse.move(at[0], at[1], { steps: 3 });
        // Until the room shows the box itself is pointed at: a press anywhere else would take the keys elsewhere.
        if (!(await until(() => ev(() => /search for/i.test(String(window.__bitportalTest.state.pointed ?? ""))), 5000))) continue;
        await page.mouse.down();
        await page.mouse.up();
        break;
      }
    }
    await page.waitForTimeout(300);

    await page.keyboard.type(words);
    await page.keyboard.press("Enter");
    await until(async () => ((await s.cyber())?.query === words ? true : null), 8000);
    await page.waitForTimeout(1200);
    return { ...(await s.look()), query: (await s.cyber())?.query ?? null };
  };
  /** The Airlock by a link: a world's own (`naddr`), or a bare address. What it shows, and whether there is a way on. */
  s.airlock = async (to) => {
    const href = core.buildAirlockUrl(`${PORTAL}/go/`, to);
    const p = await ctx.newPage();
    p.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    await p.goto(href, { timeout: 60000 });
    // The Airlock is shown in the page that keeps the screen, in its frame: read where it is.
    const airlockFrame = () => p.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/go/"); } catch { return false; } });
    const got = await until(async () => {
      const f = airlockFrame();
      if (!f) return null;
      const t = await f.evaluate(() => ({ blocked: !!document.querySelector("#blocked-operator"), held: !!document.querySelector("#held-operator"), go: !!document.querySelector("#continue") || [...document.querySelectorAll("button, a")].some((b) => /^Continue\b/i.test((b.textContent ?? "").trim()) && b.offsetParent !== null), checking: !document.querySelector("#checking")?.hidden, heading: document.querySelector("main h1")?.textContent ?? "" }));
      return t.checking ? null : t;
    }, 30000);
    await p.close();
    return got;
  };
  return s;
}

const naddrOf = (e) => ({ naddr: core.encodeNaddr({ kind: e.kind, pubkey: e.pubkey, identifier: e.tags.find((t) => t[0] === "d")[1], relays: ["wss://nos.lol"] }), url: e.tags.find((t) => t[0] === "r")?.[1] ?? "" });

try {
  // ---------------------------------------------------------------- the lists answered at once
  {
    const s = await open("now");
    const n = (t) => `lists at once: ${t}`;
    await s.arrive();
    const read = await s.until(async () => { const l = await s.look(); return l.unread?.length === 0 && l.feedStrangers.includes("Open Garden") ? l : null; }, 30000);
    check(n("both of the operators' block lists are read, and a stranger's world they allow comes through to the Feed"), !!read, await s.look());
    const blockedSearch = await s.search("block-list test");
    check(n("the blocked world is found by no search: nothing of a stranger's is found for its own name"), blockedSearch.query === "block-list test" && blockedSearch.found - blockedSearch.foundOwn === 0 && !blockedSearch.shown.includes(BLOCKED_TITLE), blockedSearch);
    await s.page.waitForTimeout(2000);
    s.watching = false;
    check(n("the blocked world was never in the Feed, a search, a hall or a wall, from the first moment"), !s.everSeen.has(BLOCKED_TITLE), [...s.everSeen]);
    // The lobby's page, the same guest.
    const lobby = await s.ctx.newPage();
    await lobby.goto(`${PORTAL}/doors/`, { timeout: 60000 });
    await lobby.waitForTimeout(6000);
    check(n("the lobby's page names the blocked world nowhere"), !((await lobby.evaluate(() => document.body.innerText)) ?? "").includes(BLOCKED_TITLE), null);
    await lobby.close();
    const byLink = await s.airlock(naddrOf(BLOCKED));
    check(n("/go/ by the blocked world's own link: \"This door is blocked\", and no way on"), !!byLink?.blocked && !byLink.go, byLink);
    const byAddress = await s.airlock({ url: BLOCKED_URL });
    check(n("/go/ by its bare address: \"This door is blocked\", and no way on"), !!byAddress?.blocked && !byAddress.go, byAddress);
    const openGo = await s.airlock(naddrOf(OPEN));
    check(n("/go/ to a stranger's world the lists allow is neither blocked nor held"), !!openGo && !openGo.blocked && !openGo.held, openGo);
    check(n("no page errors"), s.errors.length === 0, s.errors);
    check(n("nothing was asked of anywhere else"), s.elsewhere.size === 0, [...s.elsewhere]);
    await s.ctx.close();
  }

  // ---------------------------------------------------------------- the lists late
  // Every relay answers at once, with no copy of either list, and has them only twenty seconds later. Since BitFeed
  // 0.7.0 (relaysAnswered, the orchestrator's order of 2026-12-10), two relays answering without a list is the operator
  // keeping none: known empty, read. So nothing is held, and the page says nothing is unread; the lists that come later
  // are a block made during the visit, which takes hold at the next reading (every five minutes once read).
  {
    const s = await open("late", 20000);
    const n = (t) => `lists twenty seconds late: ${t}`;
    await s.arrive();
    const early = await s.until(async () => { const l = await s.look(); return l.unread?.length === 0 && l.feedStrangers.includes("Open Garden") ? l : null; }, 15000);
    seen["late: when Open Garden came through, seconds after load"] = Math.round((Date.now() - s.began) / 1000);
    check(n("relays that answer without the lists make them known empty, read: nothing is said unread, and a stranger's world comes through"), !!early, early ?? (await s.look()));
    check(n("nothing is said of a block list to be read, on the search panel or over the view"), !/block list is read/.test(early?.says ?? "") && ![...s.said].some((t) => /block list is read/.test(t)), { says: early?.says, said: [...s.said] });
    s.watching = false;
    seen["late: the blocked world shown before its list was on any relay"] = s.everSeen.has(BLOCKED_TITLE);
    check(n("no page errors"), s.errors.length === 0, s.errors);
    await s.ctx.close();
  }

  // ---------------------------------------------------------------- relays that connect and then say nothing
  {
    const s = await open("silent");
    const n = (t) => `relays that say nothing of the lists: ${t}`;
    await s.arrive();
    await s.page.waitForTimeout(40000);
    const still = await s.look();
    s.watching = false;
    check(n("after forty seconds strangers' worlds are still held, the blocked one and Open Garden alike"), !s.everSeen.has(BLOCKED_TITLE) && !s.everSeen.has("Open Garden") && !still.feedStrangers.length, { still, ever: [...s.everSeen] });
    check(n("the starter set stands meanwhile"), still.feed.length > 0 || still.walls.length > 0, still);
    const openGo = await s.airlock(naddrOf(OPEN));
    check(n("/go/ to a stranger's world waits for the block list, with no way on"), !!openGo?.held && !openGo.go, openGo);
    const starterWorld = STARTER.worlds.find((w) => w.pubkey !== STARTER.curator) ?? STARTER.worlds[0];
    const starterGo = await s.airlock(naddrOf(starterWorld));
    check(n("/go/ to a starter world opens as always"), !!starterGo && !starterGo.held && !starterGo.blocked, starterGo);
    check(n("no page errors"), s.errors.length === 0, s.errors);
    await s.ctx.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
