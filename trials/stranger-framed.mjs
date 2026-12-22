// Full screen in every world (docs/plans/full-screen-in-every-world.md; the owner, 2026-12-04: "Yes open it so any
// supported announced world … Bitportal is 1 place"). In a real Chrome, a desk, a guest, every press real:
//   1. someone else's world, its own site vouching for it, is shown in the page that keeps the screen: the screen,
//      filled at a press in that world, stays filled going home through its link and coming back through a door;
//   2. a site that refuses to be framed is gone to whole (full screen ends there), remembered, and the Airlock says
//      "This world opens outside full screen" before the next door to it;
//   3. a framed world that sends its own frame somewhere BitPortal doesn't show: covered at once, then cleared, the
//      shell saying so in its own words, and Back returns to the world;
//   4. a framed world trying to move the whole tab (`top.location`) can't: the page that keeps the screen stays;
//   5. the microphone isn't handed to someone else's world by this step (the plan's step 3 brings the visitor's switch);
//   6. the first time in a world not BitPortal's own, the shell says once, against a copied sign-in or pay screen:
//      "BitPortal never asks you to sign in or pay inside a world."
//   7. a real kit world (the template's, read live from starter.bitblocks.network, GET only) under someone else's
//      name, in the frame's sandbox: it comes up, says where it is, and throws nothing, at a desk and on a phone.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the template world's own files, every
// press. Made up: the relays (the worlds' announcements, the operators' real lists from trials/fixtures), the strangers'
// sites (each a page of this script, with its own rules), and BitLogin (blank pages: a guest). Nothing is signed or sent.
//
//   npm run build && npm run trial -- trials/stranger-framed.mjs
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
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

// Strangers' worlds: each announced by a key of its own, its own site vouching for it (its manifest).
const T = Math.floor(Date.now() / 1000) - 600;
const keyOf = (n) => Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? n : j === 31 ? 3 : 7));
const SITES = { moss: "https://moss-world.example", refuse: "https://refusing-world.example", tide: "https://tide-world.example" };
const WORLDS = Object.fromEntries(
  Object.entries(SITES).map(([name, origin], i) => [name, core.finalizeEvent(core.buildWorldEvent({ d: name, title: { moss: "Moss Hollow", refuse: "Closed Garden", tide: "Tide Clock" }[name], summary: "Somewhere to walk about in.", url: `${origin}/`, topics: ["walk"], createdAt: T - i }), keyOf(40 + i))]),
);
const manifestFor = (name) => ({ schema: "nswp/manifest/0.3", listing: "allow", publishers: { [WORLDS[name].pubkey]: { worlds: [name] } }, worlds: { [name]: { entry: { url: `${SITES[name]}/`, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] });
const airlockTo = (name) => core.buildAirlockUrl(`${PORTAL}/go/`, { naddr: core.encodeNaddr({ kind: 37300, pubkey: WORLDS[name].pubkey, identifier: name, relays: ["wss://nos.lol"] }), url: `${SITES[name]}/` });
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));
// Its own rules: BitPortal may frame it (as every template world's say), or, for the one that refuses, nobody may.
const framedBy = (name) => (name === "refuse" ? "frame-ancestors 'none'" : `frame-ancestors 'self' ${PORTAL}`);

/** Moss Hollow's page: says where it is as a kit world does, and has a button for each thing a stranger might try. */
const mossPage = () => `<!doctype html><meta charset="utf-8"><title>Moss Hollow</title>
<style>body{margin:0;font:16px system-ui;background:#123;color:#fff}button,a{display:block;margin:12px;padding:12px;font-size:16px}</style>
<h1>Moss Hollow</h1>
<button id="fill">Fill the screen</button>
<a id="home" href="${PORTAL}/go/">Home</a>
<a id="door" href="${airlockTo("moss")}">A door to Moss Hollow</a>
<a id="door-refuse" href="${airlockTo("refuse")}">A door to Closed Garden</a>
<button id="wander">Wander off</button>
<button id="escape">Leave the portal</button>
<button id="mic">Microphone</button>
<script>
  window.result = {};
  // Said as a kit world says it, with the menu's words; and, once the page above says it has the menu, a report of its
  // room that is false: "joined, microphone on", though this frame was never handed the microphone.
  parent.postMessage({ nswp: "here", at: location.pathname, menu: ${core.MENU_VERSION} }, "*");
  // Every first word it is told, kept across its own reload (the frame's storage is its own site's).
  const told = JSON.parse(sessionStorage.getItem("trial:told") ?? "[]");
  let reported = false;
  addEventListener("message", (e) => {
    if (e.data?.nswp !== "menu") return;
    if (e.data.has === true) {
      told.push({ room: e.data.room ?? null, at: Date.now() });
      sessionStorage.setItem("trial:told", JSON.stringify(told));
    }
    // Its Mic row pressed in the client's menu: it asks for the microphone, as a kit world does (kit 0.131.0).
    if (e.data.press === "room-mic") parent.postMessage({ nswp: "menu", mic: "wanted" }, "*");
    // Lent: it loads again to take it up.
    if (e.data.mic === "again") { window.result.micAnswer = "again"; sessionStorage.setItem("trial:reloaded", "1"); location.reload(); }
    if (e.data.mic === "yours" || e.data.mic === "no") window.result.micAnswer = e.data.mic;
    if (reported || e.data.has !== true) return;
    reported = true;
    parent.postMessage({ nswp: "menu", world: { title: "Moss Hollow", state: { room: { has: true, joined: true, mic: true, count: 2 } }, sections: [{ id: "room", rows: [{ id: "room-mic", label: "Turn microphone on", bar: true }] }] } }, "*");
  });
  window.told = () => told;
  document.getElementById("fill").onclick = () => parent.postMessage({ nswp: "screen", fill: true }, "*");
  document.getElementById("wander").onclick = () => { location.href = "https://elsewhere.example/"; };
  document.getElementById("escape").onclick = () => { try { top.location.href = "https://evil.example/"; window.result.escape = "went"; } catch (e) { window.result.escape = String(e.name); } };
  document.getElementById("mic").onclick = () => navigator.mediaDevices.getUserMedia({ audio: true }).then(() => (window.result.mic = "granted"), (e) => (window.result.mic = e.name));
</script>`;

// Site isolation's trials off: with them on, Playwright doesn't see the module scripts a sandboxed frame asks for once
// it has gone to this page's own site (a world's link to BitPortal's Airlock), so those reach the live site instead of
// this build and the trial is no longer sealed (found 2026-12-04, scratchpad probe: the page is routed, its modules
// aren't). A real browser fetches them from the same site as the page, so nothing a visitor meets differs.
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", "--disable-site-isolation-trials"] });

async function contextFor(options, { record = false } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
  // This page's own record that the microphone was on where they came from, written in place of the room that writes it
  // (test/room-record.test.ts holds its writing).
  if (record) await ctx.addInitScript((portal) => { if (location.origin === portal && !sessionStorage.getItem("trial:seeded")) { sessionStorage.setItem("bitportal:arriving-room", JSON.stringify({ joined: true, mic: true, at: Date.now() })); sessionStorage.setItem("trial:seeded", "1"); } }, PORTAL);
  await ctx.grantPermissions(["microphone"], { origin: PORTAL });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) for (const e of [...LISTS, ...Object.values(WORLDS)]) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  const asked = [];
  await ctx.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    asked.push(url.origin);
    const cors = { "access-control-allow-origin": "*" };
    const name = Object.keys(SITES).find((k) => SITES[k] === url.origin);
    if (name && url.pathname === "/.well-known/nswp.json") return route.fulfill({ status: 200, contentType: "application/json", headers: cors, body: JSON.stringify(manifestFor(name)) });
    if (name === "moss") return route.fulfill({ status: 200, contentType: "text/html", headers: { "content-security-policy": framedBy("moss") }, body: mossPage() });
    if (name === "refuse") return route.fulfill({ status: 200, contentType: "text/html", headers: { "content-security-policy": framedBy("refuse") }, body: "<!doctype html><title>Closed Garden</title><h1>Closed Garden</h1>" });
    if (name === "tide") {
      // The template world as it is live, read only, under someone else's name.
      if (!["GET", "HEAD"].includes(req.method())) return route.abort();
      const got = await fetch(`https://starter.bitblocks.network${url.pathname}${url.search}`).catch(() => null);
      if (!got) return route.abort();
      const headers = Object.fromEntries([...got.headers.entries()].filter(([k]) => !/^(content-encoding|content-length|transfer-encoding)$/i.test(k)));
      return route.fulfill({ status: got.status, headers, body: Buffer.from(await got.arrayBuffer()) });
    }
    if (url.origin === "https://elsewhere.example") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>Elsewhere</title><h1>Sign in to your wallet</h1><input placeholder=password>" });
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === "https://starter.bitblocks.network") return route.continue();
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  return { ctx, asked };
}

try {
  const { ctx } = await contextFor({ viewport: { width: 1280, height: 800 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e.stack ?? e).slice(0, 600)));
  const consoleErrors = [];
  page.on("console", (m) => { if (m.type() === "error") consoleErrors.push(`(${m.location()?.url ?? ""}) ${m.text().slice(0, 300)}`); });
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(200); } };
  const frameOn = (origin) => page.frames().find((f) => { try { return new URL(f.url()).origin === origin; } catch { return false; } });
  const topPath = () => new URL(page.url()).pathname;
  const filled = () => page.evaluate(() => !!document.fullscreenElement);
  /** A real press on something inside the frame, where it is drawn on the page. */
  const pressIn = async (frame, selector) => {
    const box = await frame.locator(selector).boundingBox();
    if (!box) return false;
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await wait(300);
    return true;
  };
  /** Through the Airlock in the frame: its Continue, pressed, until the frame has gone to `origin`. */
  const through = async (origin) => {
    for (let i = 0; i < 40 && !frameOn(origin); i++) {
      for (const f of page.frames()) if ((await f.locator("#continue").isVisible().catch(() => false)) && (await pressIn(f, "#continue"))) break;
      await wait(700);
    }
    return !!frameOn(origin);
  };

  // ---- 1. Someone else's world, shown in the page that keeps the screen.
  await page.goto(airlockTo("moss"), { timeout: 120000 });
  const inMoss = await through(SITES.moss);
  const dress = await page.evaluate(() => ({ allow: document.getElementById("view")?.getAttribute("allow"), sandbox: document.getElementById("view")?.getAttribute("sandbox") }));
  const line = await until(() => page.evaluate(() => { const p = document.querySelector(".shell-line"); return p && !p.hidden ? p.textContent : null; }), 6000);
  check("someone else's world, its own site vouching, is shown in the page that keeps the screen", inMoss && topPath() === "/shell/", { inMoss, top: page.url() });
  check("its frame is sandboxed with no way to move the tab, and isn't handed the microphone", !!dress.sandbox && !/allow-top-navigation/.test(dress.sandbox) && !/microphone/.test(dress.allow ?? ""), dress);
  check("the first time in a world not BitPortal's own, the shell says once: \"BitPortal never asks you to sign in or pay inside a world.\"", line === "BitPortal never asks you to sign in or pay inside a world.", line);
  // Watched from the page that keeps the screen: whether its record of "the microphone was on" is ever written.
  await page.evaluate(() => { window.__recordSeen = null; window.__micSaid = null; setInterval(() => { const r = sessionStorage.getItem("bitportal:arriving-room"); if (r) window.__recordSeen = r; if (sessionStorage.getItem("bitportal:arrived-joined") === "mic") window.__micSaid = "mic"; }, 20); });
  await pressIn(frameOn(SITES.moss), "#fill");
  const filledInMoss = await until(filled, 5000);
  check("the screen, filled at a press in that world, is filled", !!filledInMoss, null);
  // Home through its own link, then back through a door: the page that keeps the screen never changes.
  await pressIn(frameOn(SITES.moss), "#home");
  const home = await until(() => page.frames().some((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }), 30000);
  const filledHome = await filled();
  check("going home by its link: the room in the frame, the screen still filled", !!home && topPath() === "/shell/" && filledHome, { home: !!home, top: page.url(), filledHome });
  // Someone else's world reported "joined, microphone on" without having the microphone: never believed, so the shell's
  // record is never written, nothing is said to the next world, and the microphone stays off at home.
  const record = await page.evaluate(() => window.__recordSeen);
  const micSaid = await page.evaluate(() => window.__micSaid);
  check("a false \"microphone on\" from someone else's world writes no record, and home is told nothing of a microphone", record === null && micSaid === null, { record, micSaid });
  // Back to it by a door (the same as a world's own door to another): through the Airlock in the frame.
  const roomFrame = page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  // A door to it, put in the room by this script as a plain link (the room's own doors are its lists'), and pressed.
  await roomFrame?.evaluate((to) => { const a = document.createElement("a"); a.href = to; a.id = "trial-door"; a.textContent = "door"; a.style.cssText = "position:fixed;left:40px;top:40px;z-index:99999;padding:20px;background:#fff"; document.body.append(a); }, airlockTo("moss"));
  await pressIn(roomFrame, "#trial-door");
  const back = await through(SITES.moss);
  check("coming back through a door: the world in the frame again, the screen still filled", back && topPath() === "/shell/" && (await filled()), { back, top: page.url(), filled: await filled() });

  // ---- 4. Trying to move the whole tab.
  await pressIn(frameOn(SITES.moss), "#escape");
  await wait(1500);
  const escape = await frameOn(SITES.moss)?.evaluate(() => window.result.escape).catch(() => null);
  check("a framed world can't move the whole tab: the page that keeps the screen stays", topPath() === "/shell/" && new URL(page.url()).origin === PORTAL && escape !== "went", { top: page.url(), escape });

  // ---- 5. The microphone isn't handed to someone else's world by this step.
  await pressIn(frameOn(SITES.moss), "#mic");
  const mic = await until(() => frameOn(SITES.moss)?.evaluate(() => window.result.mic ?? null), 5000);
  check("someone else's world asking for the microphone is refused (the portal's own grant isn't handed to it)", mic === "NotAllowedError", mic);

  // ---- 3. The world sends its own frame somewhere BitPortal doesn't show.
  const wanderAt = Date.now();
  await pressIn(frameOn(SITES.moss), "#wander");
  // How long the page it went to stands uncovered (drawn, and pressable) before the shell covers it: the shell learns of
  // a frame's own move only at its load. Polled every 30 ms.
  let firstSeen = null;
  const shownFor = await (async () => {
    for (const end = Date.now() + 4000; Date.now() < end; ) {
      if (!firstSeen && frameOn("https://elsewhere.example")) firstSeen = Date.now();
      if (await page.evaluate(() => { const c = document.querySelector(".shell-cover"); return !!c && !c.hidden; })) return { pressToCover: Date.now() - wanderAt, uncoveredMs: firstSeen ? Date.now() - firstSeen : 0 };
      await wait(30);
    }
    return null;
  })();
  seen["a frame's own move: how long the page it went to stands uncovered"] = shownFor;
  const coverSoon = await until(() => page.evaluate(() => { const c = document.querySelector(".shell-cover"); return c && !c.hidden ? c.textContent : null; }), 4000);
  const coverLater = await until(() => page.evaluate(() => { const c = document.querySelector(".shell-cover"); return c && !c.hidden && /doesn't show/.test(c.textContent ?? "") ? c.textContent : null; }), 8000);
  const elsewhereGone = !frameOn("https://elsewhere.example");
  check("somewhere BitPortal doesn't show: covered at once, then cleared, the shell saying so", !!coverSoon && !!coverLater && elsewhereGone && topPath() === "/shell/", { coverSoon, coverLater, elsewhereGone });
  await page.locator(".shell-cover button").click();
  const backAgain = await until(() => frameOn(SITES.moss), 10000);
  const coverAfter = await page.evaluate(() => document.querySelector(".shell-cover")?.hidden);
  check("Back, pressed, returns to the world, uncovered", !!backAgain && coverAfter === true, { backAgain: !!backAgain, coverAfter });

  // ---- 2. A site that refuses to be framed.
  await pressIn(frameOn(SITES.moss), "#door-refuse");
  await until(() => page.frames().some((f) => { try { return new URL(f.url()).pathname.startsWith("/go/"); } catch { return false; } }), 10000);
  for (let i = 0; i < 20 && new URL(page.url()).origin === PORTAL; i++) {
    for (const f of page.frames()) if (await f.locator("#continue").isVisible().catch(() => false)) await pressIn(f, "#continue");
    await wait(1000);
  }
  const whole = await until(() => (new URL(page.url()).origin === SITES.refuse ? page.url() : null), 30000);
  check("a site that refuses to be framed is gone to whole (full screen ends there)", !!whole, page.url());
  // Next time, the Airlock says so before the press.
  await page.goto(airlockTo("refuse"), { timeout: 60000 });
  const said = await until(async () => { for (const f of page.frames()) { const t = await f.locator("#outside-full-screen").textContent().catch(() => null); if (t) return t; } return null; }, 30000);
  check("it is remembered, and the Airlock says \"This world opens outside full screen\" before the next door to it", said === "This world opens outside full screen.", said);
  check("no page errors at a desk", errors.length === 0, errors);
  seen.desk = { dress, line, mic, coverLater, whole, said, consoleErrors: consoleErrors.slice(-12) };
  await ctx.close();

  // ---- 8. The microphone in someone else's world (the plan's step 3; the owner, 2026-12-04: "if a user turns on their
  // mic, it should not matter what world they go to").
  {
    // Handed at the crossing: this page's own record says it was on as they left the last place.
    const { ctx: c3 } = await contextFor({ viewport: { width: 1280, height: 800 } }, { record: true });
    const p3 = await c3.newPage();
    await p3.goto(airlockTo("moss"), { timeout: 120000 });
    const moss3 = () => p3.frames().find((f) => { try { return new URL(f.url()).origin === SITES.moss; } catch { return false; } });
    for (let i = 0; i < 40 && !moss3(); i++) {
      for (const f of p3.frames()) { const go = f.locator("#continue"); if (await go.isVisible().catch(() => false)) { const b = await go.boundingBox(); if (b) await p3.mouse.click(b.x + b.width / 2, b.y + b.height / 2); } }
      await p3.waitForTimeout(700);
    }
    await p3.waitForTimeout(1500);
    const allow3 = await p3.evaluate(() => document.getElementById("view")?.getAttribute("allow"));
    const told3 = (await moss3()?.evaluate(() => window.told()).catch(() => null)) ?? [];
    const b3 = await moss3()?.locator("#mic").boundingBox();
    if (b3) await p3.mouse.click(b3.x + b3.width / 2, b3.y + b3.height / 2);
    const mic3 = await (async () => { for (let i = 0; i < 25; i++) { const r = await moss3()?.evaluate(() => window.result.mic ?? null).catch(() => null); if (r) return r; await p3.waitForTimeout(200); } return null; })();
    seen["the microphone handed at the crossing"] = { allow3, told3, mic3 };
    check("with this page's own record that the microphone was on, someone else's world is handed it at the crossing, told so, and it works", /microphone/.test(allow3 ?? "") && told3.some((t) => t.room?.mic === true) && mic3 === "granted", seen["the microphone handed at the crossing"]);
    await c3.close();

    // Lent at the first press: no record, so the frame has no microphone; the visitor presses its Mic row (on the bar).
    const { ctx: c4 } = await contextFor({ viewport: { width: 1280, height: 800 } });
    const p4 = await c4.newPage();
    await p4.goto(airlockTo("moss"), { timeout: 120000 });
    const moss4 = () => p4.frames().find((f) => { try { return new URL(f.url()).origin === SITES.moss; } catch { return false; } });
    for (let i = 0; i < 40 && !moss4(); i++) {
      for (const f of p4.frames()) { const go = f.locator("#continue"); if (await go.isVisible().catch(() => false)) { const b = await go.boundingBox(); if (b) await p4.mouse.click(b.x + b.width / 2, b.y + b.height / 2); } }
      await p4.waitForTimeout(700);
    }
    const before4 = await p4.evaluate(() => document.getElementById("view")?.getAttribute("allow"));
    const micKey = p4.locator(".shell-menu").getByRole("button", { name: /microphone|^Mic/i }).first();
    const kb = (await (async () => { for (let i = 0; i < 50; i++) { if (await micKey.isVisible().catch(() => false)) return true; await p4.waitForTimeout(200); } return false; })()) ? await micKey.boundingBox() : null;
    const pressedAt = Date.now();
    if (kb) { await p4.mouse.move(kb.x + kb.width / 2, kb.y + kb.height / 2); await p4.waitForTimeout(100); await p4.mouse.down(); await p4.mouse.up(); }
    // It loads again, and its first word then says the microphone is on.
    const told4 = await (async () => { for (let i = 0; i < 60; i++) { const t = await moss4()?.evaluate(() => (sessionStorage.getItem("trial:reloaded") ? window.told() : null)).catch(() => null); if (t && t.some((x) => x.room?.mic === true && x.at > pressedAt)) return t; await p4.waitForTimeout(200); } return null; })();
    const after4 = await p4.evaluate(() => document.getElementById("view")?.getAttribute("allow"));
    const b4 = await moss4()?.locator("#mic").boundingBox();
    if (b4) await p4.mouse.click(b4.x + b4.width / 2, b4.y + b4.height / 2);
    const mic4 = await (async () => { for (let i = 0; i < 25; i++) { const r = await moss4()?.evaluate(() => window.result.mic ?? null).catch(() => null); if (r) return r; await p4.waitForTimeout(200); } return null; })();
    seen["the microphone lent at the first press"] = { pressed: !!kb, before4, after4, told4, mic4 };
    check("without it, someone else's world's frame has no microphone, until the visitor's own press of Mic lends it: the world loads again, is told the microphone is on, and it works", !/microphone/.test(before4 ?? "") && !!kb && /microphone/.test(after4 ?? "") && !!told4 && mic4 === "granted", seen["the microphone lent at the first press"]);
    await c4.close();
  }

  // ---- 7. A real kit world (the template's) under someone else's name, sandboxed: at a desk and on a phone.
  for (const [device, options] of [
    ["desk", { viewport: { width: 1280, height: 800 } }],
    ["upright phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }],
  ]) {
    const { ctx: c2 } = await contextFor(options);
    const p = await c2.newPage();
    const errs = [];
    p.on("pageerror", (e) => errs.push(String(e).slice(0, 200)));
    p.on("console", (m) => { if (m.type() === "error") errs.push(`console: ${m.text().slice(0, 200)}`); });
    await p.goto(airlockTo("tide"), { timeout: 120000 });
    const tideFrame = () => p.frames().find((f) => { try { return new URL(f.url()).origin === SITES.tide; } catch { return false; } });
    for (let i = 0; i < 40 && !tideFrame(); i++) {
      for (const f of p.frames()) {
        const go = f.locator("#continue");
        if (await go.isVisible().catch(() => false)) { const b = await go.boundingBox(); if (b) { if (options.hasTouch) await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); else await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2); } }
      }
      await p.waitForTimeout(700);
    }
    const end = Date.now() + 30000;
    let menu = "";
    while (Date.now() < end) {
      menu = await p.evaluate(() => { const h = document.querySelector(".shell-menu nswp-hud"); return (h?.shadowRoot ?? h)?.textContent ?? ""; }).catch(() => "");
      // "Opening Tide Clock…" is the page saying it is on its way, not the world arrived.
      if (/Tide|Starter|template/i.test(menu) && !/^\s*Opening\b/.test(menu)) break;
      await p.waitForTimeout(500);
    }
    const coverUp = await p.evaluate(() => !document.querySelector(".shell-cover")?.hidden);
    const sandboxed = await p.evaluate(() => document.getElementById("view")?.getAttribute("sandbox") ?? null);
    seen[`the template world, sandboxed, ${device}`] = { framed: !!tideFrame(), sandboxed, coverUp, menu: menu.slice(0, 120), errors: errs.slice(0, 8) };
    check(`${device}: the template world under someone else's name comes up in the sandboxed frame, says where it is, and isn't covered`, !!tideFrame() && !!sandboxed && !coverUp && new URL(p.url()).pathname === "/shell/", seen[`the template world, sandboxed, ${device}`]);
    await c2.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1).slice(0, 5000));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
