// The one fault log, read as a visitor would (src/shell/fault-log.ts, the kit's rows), in a real Chrome at a desk: from
// the front, through the Airlock to a made-up world, and then the menu's Help over the room:
//   - Read shows the room's lines and BitPortal's, under its name; there is one switch, one Read and no row of our own;
//   - Copy takes both: how the menu, each place and the last door went, in listed words, with the build's mark;
//   - it names no world, no address and nobody;
//   - Clear empties it, the last door's too; "Keep a fault log" off does the same for both pages, and Read goes;
//   - in a headset the world asks for BitPortal's part: a page on one of our own sites gets it, with nothing of BitLogin's
//     panel, and may clear it and turn it off; the same page on a stranger's site, saying the same words, gets nothing
//     and changes nothing;
//   - and the room itself, in a made-up headset (iwer), shows both parts when Read is pressed with the trigger;
//   - nothing was asked of any address the crossing didn't need: the log sends nothing.
// Made up: the world, the relays, BitLogin (a blank page). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/debug-log.mjs      (SHOTS=<folder> keeps pictures)
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { openArmMenu, pointRight, squareTo, trigger, whereIs } from "./arm-menu.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const NAMED = "https://forge.bitblocks.network";
const STRANGER = "https://slow-world.example";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const LISTS = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "fixtures", "blocked-world.json"), "utf8")).lists;
// Someone's announced world, its own site vouching for it, for the crossing.
const MOSS = "https://moss-world.example";
const WORLD = core.finalizeEvent(core.buildWorldEvent({ d: "moss", title: "Moss Hollow", summary: "Somewhere to walk about in.", url: `${MOSS}/`, topics: ["walk"], createdAt: Math.floor(Date.now() / 1000) - 600 }), Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? 40 : j === 31 ? 3 : 7)));
const MANIFEST = { schema: "nswp/manifest/0.3", listing: "allow", publishers: { [WORLD.pubkey]: { worlds: ["moss"] } }, worlds: { moss: { entry: { url: `${MOSS}/`, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] };
const AIRLOCK = core.buildAirlockUrl(`${PORTAL}/go/`, { naddr: core.encodeNaddr({ kind: 37300, pubkey: WORLD.pubkey, identifier: "moss", relays: ["wss://nos.lol"] }), url: `${MOSS}/` });
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));
const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("debug-log: over eight minutes, stopped");
  process.exit(2);
}, 8 * 60 * 1000).unref();

const html = (body) => ({ status: 200, contentType: "text/html; charset=utf-8", body: `<!doctype html><title>a world</title><body style="margin:0;background:#fff">${body}` });
const never = () => new Promise(() => {});
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--disable-site-isolation-trials"] });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const DESK = { viewport: { width: 1100, height: 760 } };
/** A tab in the room (or at `start`), with `world` stood in by `answer` (its page) and `script` (its scripts). */
const visit = async (name, world, { answer, script = never, how = DESK, start = "/walk/", seed = null }) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, reducedMotion: "reduce", ...how });
  const v = { ctx, slowRoom: 0 };
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] !== "REQ") return;
    for (const f of m.slice(2)) for (const e of [...LISTS, WORLD]) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
    ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", async (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) {
      if (v.slowRoom && u.pathname === "/walk/") await sleep(v.slowRoom);
      return portal(route, u.pathname);
    }
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill(html(""));
    if (u.origin === MOSS && u.pathname === "/.well-known/nswp.json") return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(MANIFEST) });
    if (u.origin === world) return (route.request().resourceType() === "document" ? answer : script)(route);
    return route.abort();
  });
  // Someone else's world is shown in the frame once the Airlock has let them through to it, in this tab.
  await ctx.addInitScript((o) => { try { if (!sessionStorage.getItem("bitportal:shell-shown")) sessionStorage.setItem("bitportal:shell-shown", JSON.stringify([o])); } catch { /* a page with no storage */ } }, world);
  // When the page that keeps the screen was told they were leaving, and when it first said so, by its own clock.
  await ctx.addInitScript(() => {
    if (window !== window.top) return;
    addEventListener("message", (e) => { if (e.data?.nswp === "send") { window.__leftAt ??= performance.now(); look(); } });
    const look = () => { const c = document.querySelector(".shell-cover"); if (c && !c.hidden) window.__saidAt ??= performance.now(); else setTimeout(look, 20); };
  });
  // What earlier pages left behind, as they leave it: put there before this page's first file reads it.
  if (seed) await ctx.addInitScript(({ portal, seed }) => {
    if (window !== window.top || location.origin !== portal || sessionStorage.getItem("trial:seeded")) return;
    sessionStorage.setItem("trial:seeded", "1");
    const kept = (report) => JSON.stringify({ at: Date.now(), report });
    sessionStorage.setItem("bitpulse.debug.bitportal", kept(seed.before));
    localStorage.setItem("bitpulse.debug.bitportal-door", kept(seed.door));
  }, { portal: PORTAL, seed });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await sleep(80); } };
  const room = () => page.frames().find((f) => f !== page.mainFrame() && f.url().startsWith(`${PORTAL}/walk/`));
  const ready = () => room().evaluate(() => window.__bitportalTest?.state?.ready === true);
  const cover = () => page.evaluate(() => {
    const c = document.querySelector(".shell-cover");
    if (!c || c.hidden) return null;
    const b = c.querySelector("button");
    const r = c.getBoundingClientRect();
    return { words: c.querySelector("p").textContent, address: c.querySelector(".shell-cover-address").textContent, line: c.classList.contains("line"), back: !b.hidden, keys: document.activeElement === b, top: r.top, bottom: r.bottom, left: r.left, right: r.right };
  });
  /** The name at the head of the menu, as the shell draws it now. */
  const head = () => page.evaluate(() => { const h = window.__bitportalShell ? document.querySelector(".shell-menu nswp-hud, .shell-menu > *") : null; return (h?.shadowRoot ?? h)?.textContent ?? ""; });
  /** In the room's call, by its own menu: Leave is there where Join was. */
  const inCall = () => room().evaluate(() => window.__bitportalTest.controls.view().sections.flatMap((s) => s.items).some((i) => /^Leave\b/.test(i.label)));
  const shot = (what = "") => (process.env.SHOTS ? page.screenshot({ path: join(process.env.SHOTS, `slow-${name}${what}.png`) }) : null);
  Object.assign(v, { page, errors, until, room, ready, cover, head, inCall, shot });
  v.wentWhole = new Promise((done) => page.on("console", (m) => /shell: the whole tab goes to/.test(m.text()) && done(Date.now())));
  await page.goto(start.startsWith("http") ? start : `${PORTAL}/shell/#to=${encodeURIComponent(start)}`, { timeout: 60000 });
  return v;
};
const report = (app, events) => ({ v: 2, app, build: null, ran: null, events, seconds: [], load: [] });
/** The page before this one, with BitLogin's panel used in it, and the last door. */
const SEED = { before: report("bitportal", [[20, 1, "panel", "window", 900], [30, 1, "place", "room", "came-up", 1200]]), door: report("bitportal-door", [[40, 1, "door", "headset", "no-session", 9000]]) };
/** A page that says it is a world in a headset, and says what it is told to: the same on whichever site it is. */
const ASKS = `<h1>A world</h1><script>
  window.told = []; window.up = false;
  const say = (word) => parent.postMessage({ nswp: "menu", ...word }, "*");
  addEventListener("message", (e) => {
    if (e.data?.nswp !== "menu") return;
    told.push(e.data);
    if (e.data.has !== true || up) return;
    up = true;
    say({ world: { title: "A world", level: "full", keys: true, state: { headset: { supported: true, presenting: true } }, target: [], loading: null, sections: [], log: { open: true } } });
  });
  parent.postMessage({ nswp: "here", at: "/", menu: ${core.MENU_VERSION} }, "*");
</script>`;
const said = (parts) => JSON.stringify(parts ?? null);
const NO_PANEL = /panel|never-ready|made-again|"allowed"|"window"/;
try {
  for (const [whose, site, ours] of [["one of our own worlds", NAMED, true], ["a stranger's world", STRANGER, false]]) {
    const v = await visit(ours ? "ours" : "stranger", site, {
      start: `${PORTAL}/shell/#to=${encodeURIComponent(`${site}/`)}`, seed: SEED, script: (r) => r.abort(),
      answer: (r) => r.fulfill({ ...html(ASKS), headers: { "content-security-policy": `frame-ancestors 'self' ${PORTAL}` } }),
    });
    const world = () => v.page.frames().find((f) => f.url().startsWith(site));
    const say = (word) => world().evaluate((word) => { window.told.length = 0; parent.postMessage({ nswp: "menu", ...word }, "*"); }, word);
    const told = (key) => world().evaluate((key) => window.told.find((w) => w[key] !== undefined)?.[key] ?? null, key);
    const kept = () => v.page.evaluate(() => ({ switch: localStorage.getItem("nswp:debug-log"), door: !!localStorage.getItem("bitpulse.debug.bitportal-door") }));
    // Heard for certain: any world that asks for the microphone is answered by the same end of the menu's words.
    const heard = async () => { await say({ mic: "wanted" }); return v.until(async () => (await told("mic")) !== null, 6000); };
    check(`${whose}, in a headset: up, and the menu's end hears it`, (await v.until(() => world()?.evaluate(() => window.up), 60000)) === true && (await v.until(heard, 30000)) === true);
    await say({ log: "wanted" });
    const parts = await v.until(() => told("log"), ours ? 6000 : 2500);
    if (ours) {
      check(`${whose} is given this page's log, the one before it and the last door's`, said(parts?.map((p) => p.which)) === '["now","before","door"]' && /came-up/.test(said(parts)) && /no-session/.test(said(parts)), parts);
      check(`${whose} is told nothing of BitLogin's panel, in the lines or in the words`, !!parts && !NO_PANEL.test(said(parts)), parts);
    } else check(`${whose}, asking in the same words, is given nothing`, parts === null && (await heard()) === true, parts);
    // Clear, then the switch: taken from a place of ours, and from nobody else.
    await say({ log: "clear" });
    await heard();
    const cleared = await kept();
    check(`${whose} ${ours ? "may clear it" : "can't clear it"}`, cleared.door === !ours, cleared);
    await say({ settings: { faultLog: false } });
    await heard();
    const off = await kept();
    check(`${whose} ${ours ? "may turn it off" : "can't turn it off"}`, off.switch === (ours ? "0" : null), off);
    check(`${whose}: no page errors`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  }

  const v = await visit("debug", MOSS, { start: AIRLOCK, how: DESK, answer: (r) => r.fulfill({ ...html(`<h1>Moss Hollow</h1><script>parent.postMessage({ nswp: "here", at: "/" }, "*")</script>`), headers: { "content-security-policy": `frame-ancestors 'self' ${PORTAL}` } }) });
  const { page, until } = v;
  await v.ctx.grantPermissions(["clipboard-read", "clipboard-write"], { origin: PORTAL });
  const asked = [];
  const up = await until(async () => {
    for (const f of page.frames()) { const go = f.locator("#continue"); if (await go.isVisible().catch(() => false)) await go.click({ timeout: 2000 }).catch(() => {}); }
    return page.frames().some((f) => f.url().startsWith(MOSS)) && (await v.cover()) === null;
  }, 60000);
  check("the world is up", up === true, page.frames().map((f) => f.url().slice(0, 80)));
  // Home, where the menu is this page's over a page that speaks its words.
  await page.goto("about:blank");
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`);
  check("the room is up", (await until(v.ready, 90000)) === true);
  const notice = page.frameLocator("#view").locator("dialog.notice[open] button").last();
  if (await notice.isVisible().catch(() => false)) await notice.click();
  page.on("request", (r) => asked.push(new URL(r.url()).origin));
  const hud = page.locator(".shell-menu");
  await hud.getByRole("button", { name: /^Menu/ }).click();
  const tab = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText().then((x) => x.trim());
  await hud.locator('[role="tab"][aria-selected="true"]:visible').first().click();
  for (let n = 0; n < 24 && (await tab()) !== "Help"; n++) { await page.keyboard.press("ArrowRight"); await sleep(400); }
  const row = (name) => hud.getByRole("button", { name });
  const [READ, CLOSE, COPY, CLEAR, KEEP] = [/^Read the fault log/, /^Close the fault log/, /^Copy the fault log/, /^Clear the fault log/, /^Keep a fault log/];
  const line = (text) => hud.getByText(text).first();
  const count = (name) => row(name).count();
  check("Help has one log: one Read, one switch, and no row of our own", (await until(() => row(READ).isVisible(), 8000)) === true && (await count(READ)) === 1 && (await count(KEEP)) === 1 && (await count(/^Debug log/)) === 0, [await count(READ), await count(KEEP), await count(/^Debug log/)]);
  await row(READ).click();
  check("Read shows BitPortal's lines", (await until(() => line(/ s ago · menu · result ready · ms \d+/).isVisible(), 8000)) === true);
  const room = v.room;
  const roomOpen = () => room().evaluate(() => window.__bitportalTest.controls.view().sections.flatMap((s) => s.items).some((i) => i.id === "log-copy" && !i.hidden));
  check("and the room's log is open with it", (await until(roomOpen, 5000)) === true);
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, "fault-log.png") });
  /** What Copy takes now. */
  const copied = async () => {
    await page.evaluate(() => navigator.clipboard.writeText("-"));
    await row(COPY).click();
    return until(() => page.evaluate(() => navigator.clipboard.readText()).then((c) => (c !== "-" && c) || null), 5000);
  };
  const text = (await copied()) ?? "";
  console.log(text.replace(/^/gm, "     "));
  const ours = text.slice(text.search(/^BitPortal$/m));
  check("Copy takes the room's own lines, then BitPortal's under its name", text.search(/^BitPortal$/m) > 0, text.slice(0, 400));
  check("it says how the menu and the room came up", /menu · result ready · ms \d+/.test(ours) && /place · what room · result came-up · ms \d+/.test(ours), ours);
  check("and the page before it: the door page, and the world", /BitPortal, the page before this one[\s\S]*place · what (listed-world|other) · result came-up/.test(ours), ours);
  check("and the last door's steps", /BitPortal, the last door[\s\S]*asked · from screen · for world[\s\S]*check · by nostr · result ready[\s\S]*door · way page · result went/.test(ours), ours);
  const mark = await page.evaluate(() => document.querySelector('meta[name="nswp-build"]')?.content.slice(0, 8) ?? null);
  check("each of the three names the build every page is marked with", !!mark && ours.split(`· build ${mark} ·`).length === 4, { mark, ours });
  check("it names no world, address or person", !/moss|hollow|example|https?:|wss?:|npub|naddr|[0-9a-f]{16}/i.test(text), text);
  const heldNow = () => page.evaluate(() => ({ switch: localStorage.getItem("nswp:debug-log"), door: localStorage.getItem("bitpulse.debug.bitportal-door") }));
  await row(CLEAR).click();
  check("Clear closes it, and the last door's is gone", (await until(async () => (await row(READ).isVisible()) && !(await row(COPY).isVisible()) && (await heldNow()).door === null, 5000)) === true, await heldNow());
  await row(READ).click();
  await until(() => row(CLOSE).isVisible(), 5000);
  const cleared = (await copied()) ?? "";
  const roomsOwn = (all) => all.slice(0, all.search(/^BitPortal$/m)).split("\n").filter((l) => / s ago · /.test(l));
  check("read again, the room's own lines from before are gone too", /open · step ready/.test(roomsOwn(text).join("\n")) && !/open · step ready/.test(roomsOwn(cleared).join("\n")), { before: roomsOwn(text), after: roomsOwn(cleared) });
  check("read again, nothing from before is in BitPortal's", cleared.includes("BitPortal") && !/place ·|door ·|menu ·|the last door|the page before/.test(cleared.slice(cleared.search(/^BitPortal$/m))), cleared);
  // Something for the switch to take away: the last door's, as the door page leaves it.
  await page.evaluate(() => localStorage.setItem("bitpulse.debug.bitportal-door", "{}"));
  await row(KEEP).click();
  check("turned off: Read and Copy go, what was kept goes, and the room has it off too", (await until(async () => !(await row(READ).isVisible()) && !(await row(COPY).isVisible()) && (await heldNow()).switch === "0" && (await heldNow()).door === null, 5000)) === true && (await count(KEEP)) === 1, await heldNow());
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, "fault-log-off.png") });
  const off = await page.reload().then(() => until(v.ready, 90000));
  check("off, it stays off over this page loaded again", off === true && (await heldNow()).switch === "0" && (await page.evaluate(() => Object.keys(sessionStorage).filter((k) => k.startsWith("bitpulse.debug.")).length)) === 0, await heldNow());
  check("nothing was asked of anywhere for it", asked.every((o) => o === PORTAL || o === "null" || o === SIGN_IN_ORIGIN || o === ICE_FROM), [...new Set(asked)]);
  check("no page errors", v.errors.length === 0, v.errors);
  await v.ctx.close();

  // ---- The room in a made-up headset: Read pressed with the trigger, on the menu the room draws there.
  {
    const v = await visit("headset", MOSS, { start: "/walk/?xr=emulate", seed: SEED, answer: (r) => r.abort() });
    const ev = (fn, a) => v.room().evaluate(fn, a);
    check("headset: the room is up", (await v.until(v.ready, 90000)) === true);
    const notice = v.page.frameLocator("#view").locator("dialog.notice[open] button").last();
    if (await notice.isVisible().catch(() => false)) await notice.click();
    await ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
    const enter = async () => {
      for (const f of v.page.frames()) { const b = f.getByRole("button", { name: /Enter VR/ }).first(); const box = (await b.isVisible().catch(() => false)) ? await b.boundingBox() : null; if (box) { await v.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
      return false;
    };
    await v.until(enter, 20000);
    check("headset: a real press on Enter VR starts a session", (await v.until(() => ev(() => window.__bitportalTest.state.xr === "presenting"), 30000)) === true);
    await sleep(1500);
    const opener = await openArmMenu(ev, sleep, v.until);
    check("headset: the Menu on the arm, pressed, opens", !!opener && (await v.until(() => ev(() => window.__bitportalTest.console.open), 8000)) === true, { opener });
    await sleep(700);
    const press = async (label, more) => {
      for (let i = 0; i < 12; i++) {
        const at = await whereIs(ev, label);
        const aim = at ?? (await whereIs(ev, more));
        if (!aim) return false;
        await pointRight(ev, aim, [0.15, -0.25]);
        await sleep(300);
        await trigger(ev, sleep);
        if (at) return true;
      }
      return false;
    };
    await ev(() => { window.__told = []; addEventListener("message", (e) => { if (e.data?.nswp === "menu" && e.data.log) window.__told.push(e.data.log); }); });
    const lines = () => ev(() => window.__bitportalTest.controls.view().sections.find((s) => s.id === "help").items.filter((i) => /^log-line-/.test(i.id) && !i.hidden).map((i) => i.label));
    check("headset: Help and Read, pressed with the trigger", (await press("Help", "tabs-right")) && (await v.until(async () => (await whereIs(ev, "Read the fault log")) !== null, 5000)) === true && (await press("Read the fault log", "none")), await ev(() => window.__bitportalTest.console.describe?.() ?? null));
    const shown = await v.until(async () => { const l = await lines(); return l.some((x) => /^From portal\.bitblocks\.network:/.test(x)) ? l : null; }, 6000);
    const given = await ev(() => window.__told[0] ?? null);
    check("headset: the room is given BitPortal's part, with nothing of BitLogin's panel", Array.isArray(given) && /came-up/.test(said(given)) && !NO_PANEL.test(said(given)), given);
    check("headset: and shows it under its own lines", !!shown && shown.some((l) => /door · way headset · result no-session/.test(l)) && !shown.some((l) => /panel/.test(l)), await lines());
    check("headset: no page errors", v.errors.length === 0, v.errors);
    // Last, as it moves things: the arm's menu square in front, about as sharp as a Quest 3S shows it, and the flat menu
    // out of the way. The eye is a little off the head's middle, so the second time puts it right.
    if (process.env.SHOTS) {
      await v.page.evaluate(() => { for (const el of document.body.children) if (el.id !== "view") el.style.visibility = "hidden"; });
      // From three distances: the nearest is as sharp as the headset, the farthest is a person's own. Each says how the
      // menu lay to the eyes as it was taken, since a picture without the menu once said nothing of why.
      const words = ["Close the fault log", "Copy the fault log", "Help", "Close"];
      for (const near of [0.45, 0.25, 0.157]) {
        for (let i = 0; i < 2; i++) {
          if (!(await squareTo(ev, words.slice(0, 2), words.slice(2), near))) console.log(`     (at ${near} m the arm's menu isn't whole)`);
          await sleep(300);
        }
        const at = [];
        for (const w of words) at.push(await whereIs(ev, w));
        const lay = await ev((at) => {
          const h = window.__bitportalTest;
          let top = h.console.group, camera = null;
          while (top.parent) top = top.parent;
          top.traverse((o) => { if (!camera && o.isPerspectiveCamera && o.parent && o.parent !== top) camera = o; });
          camera.updateWorldMatrix(true, false);
          let shown = true;
          for (let o = h.console.group; o; o = o.parent) shown &&= o.visible;
          const r = (n) => Math.round(n * 1000) / 1000;
          return { open: h.console.open, shown, near: camera.near, words: at.map((p) => p && camera.worldToLocal(camera.position.clone().set(...p)).toArray().map(r)) };
        }, at);
        console.log(`     fault-log-headset-${near}: ${JSON.stringify(lay)} (each word by the eyes: right, up, and ahead as less than nothing)`);
        await v.page.screenshot({ path: join(process.env.SHOTS, `fault-log-headset-${near}.png`) });
      }
    }
    await v.ctx.close();
  }
} catch (e) {
  check("ran to its end", false, String(e).slice(0, 400));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
