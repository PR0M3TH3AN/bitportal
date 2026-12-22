// Cyberspace's own address (`/walk/cyberspace/`; NSWP docs/backlog/enter-cyberspace.md, approved 2026-12-02), from the
// landing page, by real presses and taps, at a desk, on a phone held upright, and in a made-up headset:
//   - the landing's "Enter Cyberspace", pressed, arrives in Cyberspace in the page that keeps the screen, titled
//     Cyberspace, and the room is never drawn on the way (the view stays dark until Cyberspace stands);
//   - a refresh there comes back there;
//   - Home (a guest has no home of their own) leads to the room, the address follows to /walk/, and a refresh there
//     comes back to the room;
//   - the room's doorway leads in again, and the address follows back;
//   - in a made-up headset (the room's `?xr=emulate`, added to the room's address in the landing's own link, which opens
//     the shell with it in `#to=`, as a headset's browser would follow it), a real press on Enter VR in Cyberspace starts
//     a session.
// Every press waits for what it presses to stand still (a bar still settling moves under the press).
//
// What is real: this checkout's build under its built rules and rewrites (trials/served.mjs), the kit in it, every
// press and tap. Made up: the relays (they say nothing), BitLogin (blank pages: a guest), and the headset.
//
//   npm run build && npm run trial -- trials/cyberspace-address.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`);
};

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const open = async (name, options) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  // In the room's page, how its view stands every tenth of a second, from its first: whether the room was ever shown.
  await ctx.addInitScript(() => {
    if (!location.pathname.startsWith("/walk/")) return;
    window.__views = [];
    const look = () => {
      const canvas = document.querySelector("#stage canvas");
      const place = window.__bitportalTest?.state?.place ?? "";
      if (canvas) window.__views.push(`${getComputedStyle(canvas).visibility}:${place}`);
    };
    setInterval(look, 100);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = (fn, a) => room().evaluate(fn, a);
  const roomPath = () => { try { return new URL(room().url()).pathname; } catch { return null; } };
  const cyber = () => ev(() => window.__bitportalTest?.cyberspace?.() ?? null);
  const title = () => ev(() => window.__bitportalTest?.controls?.view?.().title ?? null);
  const card = () => page.evaluate(() => { const h = document.querySelector(".shell-menu nswp-hud"); return (h?.shadowRoot ?? h)?.textContent ?? ""; }).catch(() => "");
  const settled = () => until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.crossing?.() === "none"), 120000);
  return { name, ctx, page, errors, until, room, ev, roomPath, cyber, title, card, settled };
};
/** Where something stands, once it stands still: the same box twice, 300 ms apart (as your-look's pressOn waits). */
const stillBox = async (v, loc, ms = 15000) => {
  let was = null;
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const box = await loc.boundingBox().catch(() => null);
    if (box && was && ["x", "y", "width", "height"].every((k) => Math.abs(box[k] - was[k]) < 0.5)) return box;
    was = box;
    await v.page.waitForTimeout(300);
  }
  return null;
};
const pressAt = async (v, box, touch) => {
  if (!box) return false;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  if (touch) await v.page.touchscreen.tap(x, y);
  else {
    await v.page.mouse.move(x, y, { steps: 3 });
    await v.page.waitForTimeout(150);
    await v.page.mouse.down();
    await v.page.mouse.up();
  }
  return true;
};

/** From the landing page into Cyberspace, and what is true there. */
const enterFromLanding = async (v, touch) => {
  const n = (s) => `${v.name}: ${s}`;
  await v.page.goto(`${PORTAL}/`, { timeout: 120000 });
  const link = v.page.getByRole("link", { name: "Enter Cyberspace" });
  const box = (await v.until(() => link.isVisible(), 20000)) ? await link.boundingBox() : null;
  check(n("the landing page's way in says Enter Cyberspace"), !!box, { box });
  await pressAt(v, box, touch);
  await v.until(() => v.room(), 60000);
  await v.settled();
  const inside = await v.until(async () => ((await v.cyber())?.inside ? await v.cyber() : null), 30000);
  const shellAt = new URL(v.page.url()).pathname;
  check(n("pressed, it arrives in Cyberspace, at its own address, in the page that keeps the screen"), !!inside && shellAt === "/shell/" && v.roomPath() === "/walk/cyberspace/", { inside: !!inside, shellAt, roomAt: v.roomPath() });
  const title = await v.title();
  const words = await v.card();
  check(n("titled Cyberspace, on the title card too"), title === "Cyberspace" && words.includes("Cyberspace") && !words.includes("Your room"), { title, words: words.slice(0, 120) });
  const views = await v.ev(() => window.__views.slice());
  const roomShown = views.filter((x) => x.startsWith("visible") && !x.endsWith(":cyberspace"));
  seen[n("the view, until inside")] = [...new Set(views)];
  check(n("the room is never drawn on the way: the view stays dark until Cyberspace stands"), views.length > 0 && roomShown.length === 0, { roomShown: roomShown.slice(0, 3), seen: [...new Set(views)] });
};

// Run all by default. A single slow simulated device can have its own turn on the shared runner.
const device = process.env.ADDRESS_DEVICE;
try {
  if (device && !["desk", "phone", "press", "key"].includes(device)) throw new Error("Unknown ADDRESS_DEVICE");
  // ---- At a desk.
  if (!device || device === "desk") {
    const v = await open("desk", { viewport: { width: 1280, height: 800 } });
    await enterFromLanding(v, false);
    // A refresh there comes back there.
    await v.page.reload({ timeout: 120000 });
    await v.until(() => v.room(), 60000);
    await v.settled();
    const again = await v.until(async () => ((await v.cyber())?.inside ? await v.cyber() : null), 30000);
    check("desk: a refresh in Cyberspace comes back to Cyberspace", !!again && v.roomPath() === "/walk/cyberspace/", { inside: !!again, roomAt: v.roomPath() });
    // Home, on the bar (a guest has no home of their own): the room; the address follows; a refresh stays there.
    const home = v.page.locator(".shell-menu").getByRole("button", { name: /^Home/ }).first();
    // Pressed where it stands once the bar has settled: the bar may still be moving just after a refresh.
    const homeBox = (await v.until(() => home.isVisible(), 10000)) ? await stillBox(v, home) : null;
    await pressAt(v, homeBox, false);
    const inRoom = await v.until(async () => ((await v.cyber()) && !(await v.cyber()).inside && v.roomPath() === "/walk/" ? true : null), 10000);
    const roomTitle = await v.title();
    check("desk: Home, pressed on the bar, leads to the room; the address and the title follow", !!homeBox && !!inRoom && roomTitle === "Your room", { homeBox: !!homeBox, roomAt: v.roomPath(), roomTitle });
    await v.page.reload({ timeout: 120000 });
    await v.until(() => v.room(), 60000);
    await v.settled();
    await v.page.waitForTimeout(1500);
    const stayed = await v.cyber();
    check("desk: a refresh in the room comes back to the room", v.roomPath() === "/walk/" && !!stayed && !stayed.inside, { roomAt: v.roomPath(), inside: stayed?.inside });
    // In again by the room's own doorway: the address follows.
    for (let i = 0; i < 3 && !(await v.cyber())?.inside; i++) {
      for (let k = 0; k < 10; k++) {
        await v.ev((n) => { const h = window.__bitportalTest; const at = h.thing?.(n)?.world; if (at && n.startsWith("cyberspace-doorway")) h.teleport(at[0] * 0.78, at[2] * 0.78); const [x, z] = h.where(); if (at) h.face?.((Math.atan2(-(at[0] - x), -(at[2] - z)) * 180) / Math.PI); }, "cyberspace-doorway");
        await v.page.waitForTimeout(500);
        const on = await v.ev(() => window.__bitportalTest.screenOf("cyberspace-doorway-press"));
        if (on && on[0] > 0 && on[0] < 1280 && on[1] > 0 && on[1] < 800) {
          await v.page.mouse.move(on[0], on[1], { steps: 3 });
          await v.until(() => v.ev(() => !!window.__bitportalTest.state.pointed), 5000);
          await v.page.mouse.down();
          await v.page.mouse.up();
          break;
        }
      }
      await v.until(async () => ((await v.cyber())?.inside ? true : null), 10000);
    }
    check("desk: the room's doorway leads in again, and the address follows", !!(await v.cyber())?.inside && v.roomPath() === "/walk/cyberspace/", { roomAt: v.roomPath() });
    check("desk: no page errors", v.errors.length === 0, v.errors);
    await v.ctx.close();
  }

  // ---- On a phone held upright, by real taps.
  if (!device || device === "phone") {
    const v = await open("phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 });
    await enterFromLanding(v, true);
    check("phone: no page errors", v.errors.length === 0, v.errors);
    await v.ctx.close();
  }

  // ---- In a made-up headset: from the landing page into Cyberspace, then into VR by a real press on Enter VR; and
  // again, in a fresh browser, by Enter VR's number on the bar (the first key there: it must keep its press, since the
  // screen fills at the first press, and filling uses up the press for every page in the tab).
  for (const by of ["press", "key"]) {
    if (device && device !== by) continue;
    const where = by === "press" ? "headset" : "headset, by its key";
    const v = await open(where, { viewport: { width: 1280, height: 800 } });
    // The made-up headset is the room's own `?xr=emulate`, read from its address alone. The landing's link opens the
    // shell with the room's address in `#to=`; so the link is read, and followed with that added to the room's address
    // in it: a stand-in for a headset's browser following it.
    await v.page.goto(`${PORTAL}/`, { timeout: 120000 });
    const href = await v.page.getByRole("link", { name: "Enter Cyberspace" }).getAttribute("href");
    const link = new URL(href, PORTAL);
    const said = new URLSearchParams(link.hash.slice(1));
    const to = said.get("to");
    said.set("to", `${to}?xr=emulate`);
    link.hash = said.toString();
    await v.page.goto(link.href, { timeout: 120000 });
    await v.until(() => v.room(), 60000);
    await v.settled();
    const inside = await v.until(async () => ((await v.cyber())?.inside ? true : null), 30000);
    check(`${where}: the landing's address, followed in the made-up headset, arrives in Cyberspace`, link.pathname === "/shell/" && to === "/walk/cyberspace/" && !!inside && v.roomPath() === "/walk/cyberspace/", { href, roomAt: v.roomPath() });
    const pressEnter = async () => {
      for (const f of v.page.frames()) {
        for (const loc of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) {
          if (await loc.isVisible().catch(() => false)) return pressAt(v, await stillBox(v, loc), false);
        }
      }
      return false;
    };
    let pressed;
    if (by === "press") {
      await v.ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
      pressed = await v.until(() => pressEnter(), 10000);
    } else {
      // Enter VR's number, read from the bar as it stands at the press (the bar's keys, by their words; nothing run in
      // the page), then the key itself.
      await v.page.waitForTimeout(3000);
      const keys = await v.page.locator(".shell-menu .hotbar button").allTextContents();
      const num = keys.map((t) => t.replace(/\s+/g, "")).find((t) => /^VR\d$/.test(t))?.slice(-1) ?? null;
      seen[`${where}: the bar`] = { keys, num };
      if (num) await v.page.keyboard.press(num);
      pressed = !!num;
    }
    const presenting = await v.until(() => v.ev(() => window.__bitportalTest.state.xr === "presenting"), 30000);
    seen[`${where}: xr`] = await v.ev(() => window.__bitportalTest.state.xr);
    check(by === "press" ? "headset: in Cyberspace from the landing, a real press on Enter VR starts a session in the made-up headset" : `${where}: in Cyberspace from the landing, Enter VR's number on the bar, the first key, starts a session in the made-up headset`, !!pressed && !!presenting && !!(await v.cyber())?.inside, { pressed, presenting, xr: seen[`${where}: xr`] });
    check(`${where}: no page errors`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ results, seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
