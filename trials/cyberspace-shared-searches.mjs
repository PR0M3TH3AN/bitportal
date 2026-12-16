// Searches shared in Cyberspace's room (docs/plans/cyberspace-shared-searches.md; the orchestrator, 2026-12-09: "their
// search laid into your search arm"). One visitor at a desk, every press a real one:
//   - they search "grove": what they would say to the room is "grove" and the doors it found;
//   - a companion's search is heard ("jazz", three worlds in an order of their own): the board over the search arm shows
//     it under their own row;
//   - pressing its row lays it into their search arm: the same doors in the same order, and the panel says whose;
//   - "Back to yours" (their own row) brings their own search back;
//   - into the companion's again, and a door pressed: their own Airlock, with ask=1 (someone else chose it).
//
// What is real: this checkout's build, the kit, a real Chrome, the presses. Made up: the relays, and the companion:
// the kit's room words aren't in the kit yet (the builder's next), so what the room would say is handed to the page
// (`cyberHear`), keeping the kit's limits.
//
//   npm run build && npm run trial -- trials/cyberspace-shared-searches.mjs
import { existsSync } from "node:fs";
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

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("cyberspace-shared-searches: over eight minutes, stopped");
  process.exit(2);
}, 8 * 60 * 1000).unref();

const COMPANION = "c".repeat(64);
// A world in the companion's search that this visitor's pool doesn't hold: only on the relays, asked for by id.
const AWAY = core.finalizeEvent(core.buildWorldEvent({ d: "far-hall", title: "The Far Hall", summary: "Only on the relays.", url: "https://far-hall.example/", topics: ["jazz"], createdAt: Math.floor(Date.now() / 1000) - 7200 }), new Uint8Array(32).fill(9));
const AWAY_ID = `${AWAY.kind}:${AWAY.pubkey}:far-hall`;
/** Every filter the page asked the relays with. */
const asked = [];
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] !== "REQ") return;
    const filters = m.slice(2);
    asked.push(...filters);
    // The far world, to a filter that names it by its coordinate (its author and its d).
    if (filters.some((f) => f.authors?.includes(AWAY.pubkey) && f["#d"]?.includes("far-hall"))) ws.send(JSON.stringify(["EVENT", m[1], AWAY]));
    ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  await page.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 120000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.cyberspace?.()?.inside === true), 120000);
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  await until(() => ev(() => typeof window.__bitportalTest.state.relays === "number"), 30000);
  await wait(1500);
  const cyber = () => ev(() => window.__bitportalTest.cyberspace());
  const frameAt = () => page.evaluate(() => { const f = document.querySelector("iframe"); const r = f?.getBoundingClientRect(); return r ? [r.x, r.y] : [0, 0]; });
  /** A real press on a named thing of the scene, where it is on the screen now. */
  const pressNamed = async (name) => {
    const at = await ev((n) => window.__bitportalTest.screenOf?.(n) ?? null, name);
    if (!at) return false;
    const f = await frameAt();
    await page.mouse.click(f[0] + at[0], f[1] + at[1]);
    await wait(500);
    return true;
  };
  const atCrossing = () => ev(() => { window.__bitportalTest.teleport(0, 602.4); window.__bitportalTest.face(0); });

  // Their own search, typed and searched by real presses.
  await atCrossing();
  await wait(600);
  const boxPressed = await pressNamed("cyberspace-box");
  for (let i = 0; i < 20; i++) await page.keyboard.press("Backspace");
  await page.keyboard.type("grove", { delay: 60 });
  await page.keyboard.press("Enter");
  const own = await until(async () => { const c = await cyber(); return c.query === "grove" && c.halls?.search?.doors > 0 ? c : null; }, 20000);
  check("their own search, by real presses, stands in the arm", boxPressed && !!own && own.shown.some((s) => /Grove/.test(s)), own && { shown: own.shown });
  check("and what they'd say to the room is that search and the doors it found", own?.saidHall?.words === "grove" && own.saidHall.doors.length === own.found && own.saidIn?.at === own.saidHall.at, own && { said: own.saidHall, in: own.saidIn });

  // A companion's search, heard: three worlds in an order of their own.
  const ids = await ev(() => window.__bitportalTest.cyberIds());
  const picked = ids.filter((i) => !i.stranger).slice(0, 3).reverse();
  check("the far world isn't here before", !ids.some((i) => i.id === AWAY_ID));
  const askedBefore = asked.length;
  await ev(([by, value]) => window.__bitportalTest.cyberHear("hall", by, value), [COMPANION, { words: "jazz", topic: "", doors: [...picked.map((p) => p.id), AWAY_ID], at: 1 }]);
  await wait(400);
  const listed = await cyber();
  check("the companion's search is listed on the board, under their own", listed.heard.length === 1 && /jazz/.test(listed.heard[0]), listed.heard);
  await atCrossing();
  await wait(400);
  const rowPressed = await pressNamed("cyberspace-searches-1");
  const theirs = await until(async () => { const c = await cyber(); return c.viewing && c.halls?.search?.doors >= picked.length ? c : null; }, 15000);
  check("pressed: their doors stand in the arm, in their order", rowPressed && !!theirs && JSON.stringify(theirs.shown.slice(0, picked.length)) === JSON.stringify(picked.map((p) => p.title)), theirs ? { shown: theirs.shown, want: picked.map((p) => p.title) } : { rowPressed });
  check("and the panel says whose", !!theirs && /jazz/.test(theirs.panelSays), theirs?.panelSays);
  // The door of theirs not here: asked for by its coordinate (never by what was searched), and now here.
  const byId = asked.slice(askedBefore).filter((f) => f.authors?.includes(AWAY.pubkey) && f["#d"]?.includes("far-hall"));
  const nowHere = await until(async () => (await ev(() => window.__bitportalTest.cyberIds())).find((i) => i.id === AWAY_ID), 10000);
  check("a door of theirs not in the pool is asked for by id, and is here after", byId.length > 0 && byId.every((f) => !JSON.stringify(f).includes("jazz") && !f.search) && !!nowHere, { byId, nowHere });
  check("they still say their own search: looking at another's doesn't change what they searched", theirs?.saidHall?.words === "grove" && theirs.saidIn?.by === COMPANION, theirs && { said: theirs.saidHall?.words, in: theirs.saidIn });

  // Back to their own.
  await atCrossing();
  await wait(400);
  const backPressed = await pressNamed("cyberspace-searches-0");
  const back = await until(async () => { const c = await cyber(); return !c.viewing && c.shown.some((s) => /Grove/.test(s)) ? c : null; }, 15000);
  check("their own row, pressed: their own search is back", backPressed && !!back, { backPressed });

  // Into the companion's again, and through a door of it: their own Airlock, told someone else chose it.
  await atCrossing();
  await wait(400);
  await pressNamed("cyberspace-searches-1");
  await until(async () => (await cyber()).viewing, 10000);
  await wait(2500);
  // The door, once it stands still: the arm lays its doors again as what was heard is checked, and a door read while
  // they move was pressed where it no longer stood (job 31b: two runs in three, "leaving" never set).
  const searchDoor = async () => (await cyber()).doorsAt.find((d) => d.arm === "search" && d.title === picked[0].title);
  let door = null;
  for (let tries = 0, last = null; tries < 40 && !door; tries++) {
    const now = await searchDoor().catch(() => null);
    if (now && last && now.object === last.object && Math.hypot(now.x - last.x, now.z - last.z) < 0.01) door = now;
    last = now;
    if (!door) await wait(300);
  }
  let pressedDoor = false;
  let pressedAt = null;
  if (door) {
    const sx = door.x + door.fx * 2.6;
    const sz = door.z + door.fz * 2.6;
    await ev(([x, z, deg]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(deg); }, [sx, sz, (Math.atan2(door.fx, door.fz) * 180) / Math.PI]);
    await wait(800);
    // Where its press area is on the screen now (the kit's gate target, as the other Cyberspace trials press it), not a
    // point guessed at a height on where it stood.
    const at = await ev(([title, x, z]) => window.__bitportalTest.gateOnScreen(title, [x, z]), [door.title, door.x, door.z]);
    pressedAt = at;
    if (at) {
      const f = await frameAt();
      // The mouse comes to the door first, as a hand does: the room aims at what is under it as it moves.
      await page.mouse.move(f[0] + at[0], f[1] + at[1], { steps: 4 });
      await wait(400);
      await page.mouse.click(f[0] + at[0], f[1] + at[1]);
      pressedDoor = true;
    }
  }
  // The room is the shell's frame here: the Airlock comes in the page, or in its frame.
  const went = await until(() => [page.url(), ...page.frames().map((f) => f.url())].find((u) => u.includes("/go/") && /[#&]ask=1(&|$)/.test(u)) ?? null, 25000);
  // On a miss, where that door is now and where they stand: whether it moved, or the press met something else.
  const after = went ? null : { doorNow: await searchDoor().catch(() => "gone"), where: await ev(() => window.__bitportalTest.where()).catch(() => "gone"), crossing: await ev(() => window.__bitportalTest.crossing()).catch(() => "gone") };
  check("a door of their search, pressed: through their own Airlock with ask=1", pressedDoor && !!went, { door, pressedAt, after, pressedDoor, urls: [page.url(), ...page.frames().map((f) => f.url().slice(0, 120))], leaving: await ev(() => window.__bitportalTest.state.leaving).catch(() => "gone") });
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
