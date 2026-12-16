// The visitor's HUD the same in every world, in the page that keeps the screen (/shell/): the Arcade, which says it
// is a "quiet" world (a game), is drawn as the Grove is, with the title card, the bar with Home and Leave, and the
// sheet's "Keep this tab on your bar" (the owner, 2026-11-30: "all worlds should have the same HUD"). A page of this
// site's own keeps the level it says: through a door of the Grove's, the Airlock, which says "quiet" on purpose, is
// still one small mark, with no bar.
//
// What is real: this checkout's build of the site, the Arcade's and the Grove's own builds from the kit's
// repository (NSWP, at the release the site is on), a real Chrome. Made up: the relays (this script, which answers
// "that is all"), and BitLogin (a blank page: nobody signs in). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/same-hud.mjs     (NSWP: a checkout of the kit with its sites built)
import { existsSync, readFileSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);

const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
// The worlds, from the kit's own builds: the two compared, and the two the Grove's doors lead to (the Airlock asks
// a world for its manifest before it lets anyone through).
const WORLDS = Object.fromEntries(["arcade", "grove", "gallery", "observatory"].map((n) => [`https://${n}.bitblocks.network`, join(NSWP, "sites", n, "dist")]));
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
for (const [at, dir] of Object.entries(WORLDS)) if (!existsSync(join(dir, "index.html"))) throw new Error(`No build of ${at} in ${dir}: npm run build in the kit's checkout`);

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`);
};
// Each build served with the headers its own host sends (trials/served.mjs).
const builds = new Map();
const serve = (route, dir, path) => {
  if (!builds.has(dir)) builds.set(dir, servedFrom(dir));
  return builds.get(dir)(route, path);
};

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
/** What the visitor sees over one world, the menu closed and then open: read from the screen, by role and words. */
const look = async (world, title, throughDoor = false, playRound = false) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); if (msg[0] === "EVENT") ws.send(JSON.stringify(["OK", msg[1]?.id, true, ""])); }));
  const elsewhere = new Set();
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL) return serve(route, DIST, url.pathname);
    if (WORLDS[url.origin]) return serve(route, WORLDS[url.origin], url.pathname);
    // Ours is login.bitportal.network; the worlds still sign in at bitlogin.network until the kit points them here.
    if (url.origin === "https://login.bitportal.network" || url.origin === "https://bitlogin.network" || url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    // The rooms' connection service, stood in (served.mjs): asked as a room is joined, since kit 0.138.0.
    if (url.origin === ICE_FROM) return iceStandIn(route);
    elsewhere.add(url.origin);
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent(`${world}/`)}`, { timeout: 60000 });
  const hud = page.locator(".shell-menu");
  await until(() => page.evaluate(() => (window.__bitportalShell?.below?.world?.sections.length ?? 0) > 3), 90000);
  await page.waitForTimeout(2000);
  const level = await page.evaluate(() => window.__bitportalShell.below.world?.level);
  const titleCard = !!(await until(() => hud.getByText(title, { exact: true }).first().isVisible(), 10000));
  const home = !!(await until(() => hud.getByRole("button", { name: /^Home/ }).first().isVisible(), 10000));
  // Arriving, the visitor is in the world's room already (kit 0.132.0, "Arrive in the room"): Leave stands where Join was.
  const leave = !!(await until(() => hud.getByRole("button", { name: /^Leave/ }).first().isVisible(), 10000));
  const join = await hud.getByRole("button", { name: /^Join/ }).first().isVisible().catch(() => false);
  // The sheet, by a real press on Menu.
  const menu = hud.getByRole("button", { name: /^Menu/ }).first();
  const box = await menu.boundingBox();
  if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  const pinRow = !!(await until(() => hud.getByRole("button", { name: /Keep this tab on your bar/ }).first().isVisible(), 10000));
  const tabs = (await hud.locator('[role="tab"]:visible').allInnerTexts()).map((t) => t.replace(/\s+/g, " ").trim()).filter(Boolean);
  // In the Arcade, a round: begun as a visitor begins it, by walking into a lantern (stepped about where it drifts,
  // by the world's own test hook, as the kit's own trial of the Arcade's bar does). While it is played the bar and the
  // title card step aside and one mark is left; "Start the run again", pressed in the menu, ends it, and the bar is
  // back at once.
  let round = null;
  if (playRound) {
    const pressIt = async (loc) => { await loc.first().waitFor({ state: "visible", timeout: 20000 }); await page.waitForTimeout(400); const b = await loc.first().boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(400); };
    if (await hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false)) await pressIt(hud.getByRole("button", { name: "Close", exact: true }));
    const arcade = page.frames().find((f) => f.url().startsWith(`${world}/`));
    const home = await arcade.evaluate(() => window.__nswpTest.state.lantern0);
    const spots = [];
    for (let dx = -1.4; dx <= 1.41; dx += 0.7) for (let dz = -1.4; dz <= 1.41; dz += 0.7) spots.push([home[0] + dx, home[1] + dz]);
    let caught = false;
    for (const end = Date.now() + 30000; !caught && Date.now() < end; ) {
      for (const [x, z] of spots) {
        await arcade.evaluate(([x, z]) => window.__nswpTest.teleport(x, z), [x, z]);
        await page.waitForTimeout(60);
        if ((await arcade.evaluate(() => window.__nswpTest.state.caught)) >= 1) { caught = true; break; }
      }
    }
    const said = () => page.evaluate(() => { const v = window.__bitportalShell.below.world; return { level: v?.level ?? null, playing: v?.playing === true }; });
    await until(async () => (await said()).playing === true, 5000);
    await page.waitForTimeout(600);
    round = { caught, during: { ...(await said()), title: await hud.getByText(title, { exact: true }).first().isVisible().catch(() => false), home: await hud.getByRole("button", { name: /^Home/ }).first().isVisible().catch(() => false), mark: await hud.getByRole("button", { name: /^Menu/ }).first().isVisible().catch(() => false) } };
    // Ended by the visitor, in the menu: the mark, the Play tab, "Start the run again".
    await pressIt(hud.getByRole("button", { name: /^Menu/ }));
    const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
    await pressIt(hud.locator('[role="tab"][aria-selected="true"]:visible'));
    for (let n = 0; n < 24 && !/^Play/.test(await chosen()); n++) { const was = await chosen(); await page.keyboard.press("ArrowLeft"); for (let i = 0; i < 40 && (await chosen()) === was; i++) await page.waitForTimeout(100); }
    await pressIt(hud.getByRole("button", { name: /^Start the run again/ }));
    await until(async () => (await said()).playing !== true, 5000);
    if (await hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false)) await pressIt(hud.getByRole("button", { name: "Close", exact: true }));
    await page.waitForTimeout(600);
    round.after = { ...(await said()), title: await hud.getByText(title, { exact: true }).first().isVisible().catch(() => false), home: await hud.getByRole("button", { name: /^Home/ }).first().isVisible().catch(() => false) };
  }
  // From the Grove, through one of its doors to the Airlock, a page of this site's own that says "quiet" on purpose:
  // over it the menu stays one small mark, with no bar.
  let airlock = null;
  if (throughDoor) {
    const pressIt = async (loc) => { await loc.first().waitFor({ state: "visible", timeout: 20000 }); await page.waitForTimeout(400); const b = await loc.first().boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(400); };
    const door = hud.locator("button:visible").filter({ hasText: /^The (Gallery|Observatory)$/ }).first();
    await until(() => door.isVisible(), 20000);
    await pressIt(door);
    await pressIt(hud.getByRole("button", { name: "Travel here" }));
    await until(() => page.frames().some((f) => new URL(f.url()).pathname.startsWith("/go/")) && page.evaluate(() => window.__bitportalShell.below.world?.title === "The Airlock"), 45000);
    await page.waitForTimeout(1500);
    airlock = await page.evaluate(() => { const b = window.__bitportalShell.below; return { own: b.origin === location.origin, title: b.world?.title ?? null, level: b.world?.level ?? null }; });
    airlock.home = await hud.getByRole("button", { name: /^Home/ }).first().isVisible().catch(() => false);
    airlock.sheet = await hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
  }
  await ctx.close();
  return { level, titleCard, home, leave, join, pinRow, tabs, airlock, round, elsewhere: [...elsewhere], errors };
};
try {
  const grove = await look("https://grove.bitblocks.network", "The Grove", true);
  const arcade = await look("https://arcade.bitblocks.network", "The Arcade", false, true);
  check("the Arcade chose quiet, and the Grove full (so this tries what it means to)", arcade.level === "quiet" && grove.level === "full", { arcade: arcade.level, grove: grove.level });
  for (const [name, w] of [["the Grove", grove], ["the Arcade", arcade]]) {
    check(`${name}: the title card`, w.titleCard, w);
    check(`${name}: the bar, with Home and Leave (in the room as they arrive), no Join`, w.home && w.leave && !w.join, w);
    check(`${name}: the sheet's "Keep this tab on your bar"`, w.pinRow, w);
    check(`${name}: nothing asked of anywhere else`, w.elsewhere.length === 0, w.elsewhere);
  }
  const r = arcade.round;
  check("in the Arcade, a lantern caught: the world says a round is being played", r?.caught === true && r?.during.playing === true, r);
  check("while it is played, the bar and the title card step aside, and one mark is left", r?.during.home === false && r?.during.title === false && r?.during.mark === true, r);
  check("Start the run again, pressed: the round over, the bar and the title card are back at once", r?.after.playing !== true && r?.after.home === true && r?.after.title === true, r);
  const a = grove.airlock;
  check("through a door of the Grove's, the Airlock: a page of this site's own that says quiet", a?.own === true && a?.title === "The Airlock" && a?.level === "quiet", a);
  check("over the Airlock the menu stays one small mark: no bar with Home, the sheet down", a?.home === false && a?.sheet === false, a);
  check("the Arcade's tabs are the Grove's, in the same order, with its own among them", arcade.tabs.filter((t) => grove.tabs.includes(t)).join("|") === grove.tabs.filter((t) => !/^Room chat|^Private messages|^My public feed/.test(t)).filter((t) => arcade.tabs.includes(t)).join("|") && ["Scores", "Achievements"].every((t) => arcade.tabs.includes(t)), { arcade: arcade.tabs, grove: grove.tabs });
} finally {
  await browser.close();
}
console.log(JSON.stringify({ passed: Object.keys(results).length - fail.length, failed: fail }, null, 1));
process.exit(fail.length ? 1 : 0);
