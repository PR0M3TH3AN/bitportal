// The Feed's doors stay as they were laid out (the owner, 2026-12-08: "the feed in the cyberspace seems to refresh and
// load all the doors again when i press to walk forward or move in the world. Can we make sure this shutter or refresh
// only happens in the initial load unless the user clicks a refresh button on the feed controls? (add a refresh button
// as well)"). NSWP docs/backlog/cyberspace.md.
//
// What did it: the Feed's hall was thrown away and made again, every door arriving anew, whenever anything it weighs
// arrived after the visitor did: the pool's answer, the operators' block lists, newer announcements, friends' lists,
// ratings (src/walk/main.ts, each calling the Feed again). Those arrive in the first seconds in Cyberspace, as a visitor
// starts to walk.
//
// At a desk and on a phone, a guest, arriving as the owner does: the page that keeps the screen, at
// /shell/#to=/walk/cyberspace/. Then:
//   - once the Feed stands, a 10 s walk, by real keys: forward, a turn, forward, a turn back, forward. While they walk,
//     the stand-in relays answer what was asked on arrival (the pool, the block lists), as real relays answer late;
//   - over the walk, the Feed's hall is not made again: the same hall, the doors it stood still standing in the same
//     order (more may stand after them), and no question about worlds or lists of them asked of a relay;
//   - a late answer that ranks a standing world out without blocking it: its door stays, the same object;
//   - a standing door blocked late (the room's trial aid stands in for a block list, which only the operators can sign):
//     gone at once where it stood, the doors round it the same objects in the same places, nothing laid out again, and
//     walking into where it stood leads nowhere (the same walk into a door that stands does lead on);
//   - Refresh, on the Feed's own board, pressed for real: one round of the pool's question (once to each relay), and
//     the Feed laid out anew.
// It prints what was asked over the walk: requests to sites, relay questions, and the Feed's hall made, for the PR.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit in it, every press and key.
// Made up: the relays (this script) and BitLogin (blank pages: a guest). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/feed-stays.mjs
import { existsSync, readFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.FEED_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const DEVICES = (process.env.FEED_DEVICES ?? "desk,phone").split(",").map((s) => s.trim()).filter(Boolean);
// Pictures from the trial, for the pull request: never committed.
const SHOTS = process.env.SHOTS ?? null;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("feed-stays: over six minutes, stopped: something waited with no end");
  process.exit(2);
}, 6 * 60 * 1000).unref();

// The pool: strangers' worlds, answered to the pool's broad question.
const T = Math.floor(Date.now() / 1000) - 3600;
const keys = Array.from({ length: 40 }, (_, i) => new Uint8Array(32).fill(0).map((_, j) => (j === 0 ? 1 + i : j === 31 ? 9 : 5)));
const POOL = Array.from({ length: 120 }, (_, i) =>
  core.finalizeEvent(core.buildWorldEvent({ d: `f${i}`, title: `Late world ${i}`, summary: "Somewhere to walk about in.", url: `https://f${i}.example/`, topics: ["walk"], createdAt: T - i * 60 }), keys[i % keys.length]),
);
// The operators' real block lists (read from public relays, trials/fixtures/blocked-world.json).
const LISTS = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "fixtures", "blocked-world.json"), "utf8")).lists;
const listsFor = (f) => LISTS.filter((e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1])));
const isPoolQuestion = (f) => !!f.kinds?.includes(37300) && !f.authors && !f.ids && !f["#d"];
/**
 * A question about doors: worlds (37300) or lists of them (30004). Not the operators' own lists, asked by their address
 * (`#d`: the block lists, 30078, and the allow list, 30004): those are asked again after 5, 10, 20 and 40 seconds and
 * then each minute until read, whatever the visitor does (src/walk/main.ts, `readListsOnce`).
 */
const aboutDoors = (f) => !f["#d"] && !!f.kinds?.some((k) => k === 37300 || k === 30004);

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const numbers = {};
try {
  for (const device of DEVICES) {
    const phone = device === "phone";
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...(phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 } : { viewport: { width: 1280, height: 800 } }) });
    // Every relay question, with when it was asked and on which socket. Answers to the pool and the lists are held until
    // the Feed stands (`late`), then given as a quick relay gives them, 300 ms on, while they walk. Never later than
    // that: the page waits for a relay from when it asks, and one whose socket opened late gets 1.5 s from its REQ
    // (the kit's `queryRelays`, `RELAY_ANSWER_MS`), so on a busy machine an answer held longer finds the question
    // closed. Each answer let go says whether the page had closed it first (`CLOSE`), so a miss says why.
    const asked = [];
    let late = null;
    const held = [];
    const closed = [];
    const letGo = [];
    let sockets = 0;
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => {
      const me = ++sockets;
      ws.onMessage((raw) => {
        let m;
        try { m = JSON.parse(String(raw)); } catch { return; }
        if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
        if (m[0] === "CLOSE") closed.push({ at: Date.now(), socket: me, sub: m[1] });
        if (m[0] !== "REQ") return;
        const send = (x) => { try { ws.send(JSON.stringify(x)); } catch {} };
        const found = [];
        let slow = false;
        for (const f of m.slice(2)) {
          asked.push({ at: Date.now(), socket: me, sub: m[1], f });
          const lists = listsFor(f);
          if (lists.length) slow = true;
          found.push(...lists);
          if (isPoolQuestion(f)) {
            slow = true;
            found.push(...POOL.slice(0, f.limit ?? POOL.length));
          }
        }
        const answer = () => { for (const e of found) send(["EVENT", m[1], e]); send(["EOSE", m[1]]); };
        if (!slow) return answer();
        if (late) setTimeout(answer, 300);
        else held.push({ answer, socket: me, sub: m[1], pool: m.slice(2).some(isPoolQuestion) });
      });
    });
    const fetched = [];
    await ctx.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      fetched.push({ at: Date.now(), url: url.href });
      if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      if (url.origin !== PORTAL) return route.fulfill({ status: 404, contentType: "text/plain", headers: { "access-control-allow-origin": "*" }, body: "" });
      return portal(route, url.pathname);
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
    await page.goto(`${PORTAL}/shell/#to=/walk/cyberspace/`, { timeout: 120000 });
    const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
    const cyber = () => ev(() => window.__bitportalTest?.cyberspace?.() ?? null).catch(() => null);
    // The Feed's hall made: the room counts it (`feedMade`); a build before this change counted only halls of any arm.
    const made = (c) => c?.feedMade ?? c?.hallsMade ?? null;
    const frameAt = async () => { const el = await room()?.frameElement().catch(() => null); return el ? ((await el.boundingBox()) ?? { x: 0, y: 0 }) : { x: 0, y: 0 }; };
    const press = async (name) => {
      const at = await ev((n) => window.__bitportalTest.screenOf?.(n) ?? null, name);
      if (!at) return false;
      const f = await frameAt();
      if (phone) {
        await page.touchscreen.tap(f.x + at[0], f.y + at[1]);
        return true;
      }
      // As a hand does: to it first, so the room has seen what is under the pointer, then the press.
      await page.mouse.move(f.x + at[0], f.y + at[1], { steps: 4 });
      await until(() => ev(() => !!window.__bitportalTest.state.pointed), 5000);
      await page.mouse.down();
      await page.mouse.up();
      return true;
    };
    const turnTo = async (name) => {
      for (let i = 0; i < 10; i++) {
        await ev((n) => {
          const h = window.__bitportalTest;
          const at = h.thing?.(n)?.world;
          const [x, z] = h.where();
          if (at) h.face?.((Math.atan2(-(at[0] - x), -(at[2] - z)) * 180) / Math.PI);
        }, name);
        await page.waitForTimeout(500);
        const on = await ev((n) => window.__bitportalTest.screenOf?.(n) ?? null, name);
        const vw = page.viewportSize();
        if (on && on[0] > 0 && on[0] < vw.width && on[1] > 0 && on[1] < vw.height) return true;
      }
      return false;
    };

    // ---- Arrived, and the Feed stands.
    const stood = await until(async () => { const c = await cyber(); return c?.inside && c.feed?.length > 0 ? c : null; }, 120000);
    check(`${device}: arrived in Cyberspace by the page that keeps the screen, and the Feed stands`, !!stood, await cyber());
    if (!stood) { await ctx.close(); continue; }
    const before = stood;

    // ---- A 10 s walk by real keys, begun as the Feed stands, while the late answers come in.
    const t0 = Date.now();
    late = t0;
    for (const h of held.splice(0))
      setTimeout(() => {
        const q = asked.find((r) => r.socket === h.socket && r.sub === h.sub);
        letGo.push({ pool: h.pool, closedFirst: closed.some((c) => c.socket === h.socket && c.sub === h.sub), msAfterREQ: q ? Date.now() - q.at : null });
        h.answer();
      }, 300);
    if (SHOTS) await page.screenshot({ path: join(SHOTS, `${device}-1-feed-stands.png`) });
    const madeSeen = [made(before)];
    const watch = setInterval(() => void cyber().then((c) => { if (c) madeSeen.push(made(c)); }), 200);
    const hold = async (key, ms) => { await page.keyboard.down(key); await page.waitForTimeout(ms); await page.keyboard.up(key); };
    await hold("w", 3000);
    await hold("ArrowRight", 600);
    await hold("w", 2500);
    await hold("ArrowLeft", 600);
    await hold("w", Math.max(0, 10000 - (Date.now() - t0)));
    clearInterval(watch);
    await page.waitForTimeout(500);
    const after = await cyber();
    const walkEnd = Date.now();
    if (SHOTS) await page.screenshot({ path: join(SHOTS, `${device}-2-after-walk.png`) });
    const inWalk = (x) => x.at >= t0 && x.at <= walkEnd;
    const reqs = asked.filter(inWalk);
    const doorReqs = reqs.filter((r) => aboutDoors(r.f));
    const fetches = fetched.filter(inWalk);
    const rebuilt = madeSeen.filter((n, i) => i > 0 && n !== madeSeen[i - 1]).length;
    numbers[device] = {
      walk: {
        feedHallMade: made(after) - made(before),
        relayQuestions: reqs.length,
        relayBy: Object.entries(reqs.reduce((m, r) => { const k = (r.f.kinds ?? ["any"]).join("+"); m[k] = (m[k] ?? 0) + 1; return m; }, {})),
        aboutDoors: doorReqs.length,
        requests: fetches.length,
        bySort: Object.entries(fetches.reduce((m, x) => { const u = new URL(x.url); const k = u.origin === PORTAL ? (u.pathname.split("/")[1] || "/") : `elsewhere ${u.pathname.startsWith("/.well-known/") ? "manifest" : (u.pathname.split(".").pop() || "page")}`; m[k] = (m[k] ?? 0) + 1; return m; }, {})),
      },
    };
    check(`${device}: over a 10 s walk while late answers come in, the Feed's hall is not made again`, made(after) === made(before) && rebuilt === 0, { before: made(before), after: made(after), seen: [...new Set(madeSeen)] });
    check(`${device}: the doors that stood still stand, in the same order (more may stand after them)`, JSON.stringify(after?.feed?.slice(0, before.feed.length)) === JSON.stringify(before.feed), { before: before.feed.slice(0, 6), after: after?.feed?.slice(0, 6) });
    check(`${device}: no question about worlds or lists of them asked of a relay while they walk`, doorReqs.length === 0, doorReqs.slice(0, 4).map((r) => r.f));
    check(`${device}: the late answers did arrive while they walked (the pool was counted)`, (after?.pool ?? 0) > (before.pool ?? 0), { before: before.pool, after: after?.pool, poolAnswers: letGo.filter((g) => g.pool) });

    // ---- A late answer that ranks a standing world out of the Feed but doesn't block it: it stays where it stands, the
    // same object (the room's trial aid `cyberRankOut`: the ranking leaves it out from now on, the access check still
    // allows it). Then a door blocked late, where it stands: taken away at once, the doors round it left as they are (a
    // gap is fine), and it can't be entered. A block list must be signed by the operators, so the room's trial aid
    // stands in for one read late (`cyberBlockLate`: refused by the access check from now on).
    const board = await ev(() => window.__bitportalTest.thing?.("cyberspace-feed-board")?.world ?? null);
    if (board) await ev(([x, z]) => window.__bitportalTest.teleport(x, z), [board[0] + 4, board[2]]);
    const feedDoors = (c) => (c?.doorsAt ?? []).filter((d) => d.arm === "feed");
    const standingNow = await until(async () => { const d = feedDoors(await cyber()); return d.length >= 4 ? d : null; }, 15000);
    const victim = standingNow?.[1] ?? null;
    const rankedOut = standingNow?.[2] ?? null;
    const madeAtRank = made(await cyber());
    const rankAid = await ev(() => typeof window.__bitportalTest.cyberRankOut === "function");
    if (rankAid && rankedOut) await ev((t) => window.__bitportalTest.cyberRankOut(t), rankedOut.title);
    await page.waitForTimeout(500);
    const ranked = await cyber();
    const stillThere = feedDoors(ranked).find((d) => d.object === rankedOut?.object);
    check(`${device}: a late answer that ranks a standing world out, without blocking it, leaves its door standing, the same object in the same place`, rankAid && !!rankedOut && !!stillThere && Math.abs(stillThere.x - rankedOut.x) < 1e-3 && Math.abs(stillThere.z - rankedOut.z) < 1e-3 && made(ranked) === madeAtRank && !(ranked?.feedTakenAway ?? []).length, { rankAid, rankedOut: rankedOut?.title, stillThere: !!stillThere, made: [madeAtRank, made(ranked)], takenAway: ranked?.feedTakenAway });
    const others = feedDoors(ranked).filter((d) => d.object !== victim?.object);
    const madeAtBlock = made(ranked);
    const aid = await ev(() => typeof window.__bitportalTest.cyberBlockLate === "function");
    if (aid && victim) await ev((t) => window.__bitportalTest.cyberBlockLate(t), victim.title);
    const blocked = await cyber();
    const left = feedDoors(blocked);
    const same = others.every((o) => left.some((d) => d.object === o.object && Math.abs(d.x - o.x) < 1e-3 && Math.abs(d.z - o.z) < 1e-3));
    check(`${device}: a standing door blocked late is gone at once; the others are the same objects in the same places, and nothing is laid out again`, aid && !!victim && !left.some((d) => d.title === victim.title) && same && made(blocked) === madeAtBlock, { aid, victim: victim?.title, left: left.map((d) => d.title), same, made: [madeAtBlock, made(blocked)] });
    // Walked into where it stood, from in front of it, facing it: nothing happens. The key is held until the visitor
    // stands in the doorway, by where they are and never by a time, so a slow machine walks it as a fast one does;
    // then a door that stands has sent them on (`state.leaving`, set the frame they step in: a door walked into
    // brings no crossing's room up, it goes), and a door taken away has not, a dozen frames on.
    const walkInto = async (d) => {
      const span = () => ev(([x, z, fx, fz]) => { const [ex, ez] = window.__bitportalTest.where(); return (ex - x) * fx + (ez - z) * fz; }, [d.x, d.z, d.fx, d.fz]).catch(() => null);
      const sent = () => ev(() => ({ leaving: window.__bitportalTest.state.leaving ?? null, left: window.__bitportalTest.state.left ?? null })).catch(() => ({ leaving: "gone", left: "gone" }));
      await ev(([x, z, fx, fz]) => {
        const h = window.__bitportalTest;
        h.teleport(x + fx * 1.5, z + fz * 1.5);
        h.face((Math.atan2(fx, fz) * 180) / Math.PI);
      }, [d.x, d.z, d.fx, d.fz]);
      await page.keyboard.down("w");
      // In the doorway (within its 0.25 m), or already sent on. The limit only ends a walk that can't get there.
      // The doorway is the 0.25 m before the door's face that the walk-in asks of (cyberspace.ts, `local.z`).
      let closest = Infinity;
      const reached = await until(async () => { const s = await sent(); if (s.leaving) return { s }; const at = await span(); if (at !== null) closest = Math.min(closest, at); return at !== null && at < 0.25 ? { at } : null; }, 60000);
      await page.keyboard.up("w");
      // A dozen frames for the doorway to be noticed, counted in the page, then what it did.
      await ev(() => new Promise((done) => { let n = 12; const f = () => (--n ? requestAnimationFrame(f) : done()); requestAnimationFrame(f); })).catch(() => {});
      const s = await sent();
      return { reached: !!reached, closest: Math.round(closest * 100) / 100, ...s, crossing: await ev(() => window.__bitportalTest.crossing?.() ?? null).catch(() => "gone"), inside: (await cyber())?.inside ?? false };
    };
    const intoBlocked = victim ? await walkInto(victim) : null;
    check(`${device}: walked into where the blocked door stood, it can't be entered`, !!intoBlocked && intoBlocked.reached && !intoBlocked.leaving && intoBlocked.crossing === "none" && intoBlocked.inside && !feedDoors(await cyber()).some((d) => d.title === victim.title), intoBlocked);
    if (!intoBlocked?.inside) {
      // Through it and away (a build where the door wasn't taken away): there is no Feed here to refresh.
      check(`${device}: Refresh on the Feed's board, pressed: the pool's question asked once of each relay, and the Feed laid out anew`, false, "left Cyberspace through the blocked door");
      await ctx.close();
      continue;
    }

    // ---- Refresh, on the Feed's own board, pressed for real.
    await ev(() => window.__bitportalTest.teleport(-1.5, 600)).catch(() => {});
    await ev(() => {
      const h = window.__bitportalTest;
      const board = h.thing?.("cyberspace-feed-board")?.world;
      if (board) h.teleport(board[0] - 6, board[2]);
    });
    const facing = await turnTo("cyberspace-feed-refresh");
    if (SHOTS) await page.screenshot({ path: join(SHOTS, `${device}-3-board.png`) });
    const madeBefore = made(await cyber());
    const pressedAt = Date.now();
    const pressed = facing && (await press("cyberspace-feed-refresh"));
    const anew = await until(async () => { const c = await cyber(); return c && made(c) === madeBefore + 1 && c.feed?.length > 0 ? c : null; }, 15000);
    await page.waitForTimeout(800);
    const pool = asked.filter((r) => r.at >= pressedAt && isPoolQuestion(r.f));
    const perSocket = Object.values(pool.reduce((m, r) => ((m[r.socket] = (m[r.socket] ?? 0) + 1), m), {}));
    if (SHOTS) await page.screenshot({ path: join(SHOTS, `${device}-4-refreshed.png`) });
    check(`${device}: Refresh on the Feed's board, pressed: the pool's question asked once of each relay, and the Feed laid out anew`, !!pressed && !!anew && pool.length > 0 && perSocket.every((n) => n === 1) && made(await cyber()) === madeBefore + 1, { facing, pressed, made: [madeBefore, made(await cyber())], poolQuestions: pool.length, perSocket });
    // And the same walk into a door that stands does lead on: the walk above could enter a door.
    // A door of the Feed laid out anew: its doors stand a moment after its list does.
    const open = await until(async () => feedDoors(await cyber()).find((d) => d.title !== victim?.title) ?? null, 15000);
    const intoOpen = open ? await walkInto(open) : null;
    check(`${device}: (the same walk into a door that stands does start the way through it)`, !!intoOpen && intoOpen.reached && (intoOpen.left === "walked" || intoOpen.leaving === "gone"), { open: open?.title ?? null, ...intoOpen });
    check(`${device}: no page errors`, errors.length === 0, errors);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ numbers }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
