// Typing into Cyberspace's search box (the owner, 2026-12-07: "in Cyberspace on mobile, the text filed for the search box
// enters the text in the reverse order"). The box takes its keys in an unseen field of the page; at 1 px across, a phone's
// keyboard, which commits each letter as it is typed, put every letter before the last: "grove" came out "evorg". At an
// upright phone and at a desk, a real tap (or press: at a desk in Intense, the dot aimed at the box) on the box, then "grove":
//   1. by key presses;
//   2. one letter at a time as a phone's keyboard commits them (the browser's own text input, as an on-screen keyboard
//      gives it);
// and each time "grove" is read back from the field and from the box as it is drawn, and Enter searches it.
//
// What is real: the build under its built rules (trials/served.mjs), the kit, every tap and key. Made up: the relays
// (nothing but the starter set), BitLogin (blank pages: a guest).
//
//   npm run build && npm run trial -- trials/cyberspace-typing.mjs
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
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 6000)}`}`);
};

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  for (const [device, options] of [
    ["upright phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }],
    ["desk", { viewport: { width: 1280, height: 800 } }],
  ]) {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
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
    const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
    await page.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 120000 });
    const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    await until(() => room()?.evaluate(() => window.__bitportalTest?.cyberspace?.()?.inside === true), 120000);
    const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
    await until(() => ev(() => typeof window.__bitportalTest.state.relays === "number"), 30000);
    await page.waitForTimeout(1500);
    const cdp = await ctx.newCDPSession(page);
    // Pressed only once the stars have gone, as a visitor would who sees what they press.
    await until(() => ev(() => window.__bitportalTest.crossing() === "none"), 30000);
    // Who had the keys and when, for a check that fails: the field's own focus, every key and what it did, the mouse held.
    await ev(() => {
      const input = document.querySelector(".cyberspace-input");
      const kept = (window.__keysSeen = []);
      const note = (what, more = "") => { if (kept.length < 160) kept.push(`${Math.round(performance.now())} ${what}${more && ` ${more}`}`); };
      for (const type of ["focus", "blur"]) input.addEventListener(type, () => note(type));
      input.addEventListener("input", (e) => note("input", `${e.inputType} "${input.value}"`));
      window.addEventListener("mousedown", (e) => setTimeout(() => note("mousedown", e.defaultPrevented ? "its default not done" : "")), { capture: true });
      window.addEventListener("keydown", (e) => note("key", `${e.key} at ${document.activeElement?.className || document.activeElement?.tagName}`), { capture: true });
      for (const type of ["pointerdown", "touchend"]) window.addEventListener(type, (e) => note(type, String(e.target?.tagName ?? "")), { capture: true });
      document.addEventListener("pointerlockchange", () => note(document.pointerLockElement ? "mouse held" : "mouse let go"));
    });
    const keysSeen = () => ev(() => { const s = window.__keysSeen.splice(0); return s; });
    const hasKeys = () => ev(() => document.activeElement?.className === "cyberspace-input");

    // From where Cyberspace is arrived at, on a phone, the lectern is small: its box sits a few pixels above # Tags
    // (UX walk, 2026-12-16, item 4). A tap on # Tags from there is for typing: the field takes the keys, and no hashtag
    // is chosen.
    if (options.hasTouch) {
      const tags = await ev(() => window.__bitportalTest.screenOf?.("cyberspace-topic") ?? null);
      const frame0 = await page.evaluate(() => { const f = document.querySelector("iframe"); const r = f?.getBoundingClientRect(); return r ? [r.x, r.y] : [0, 0]; });
      if (tags) await page.touchscreen.tap(frame0[0] + tags[0], frame0[1] + tags[1]);
      await until(hasKeys, 5000);
      const far = await ev(() => { const i = document.querySelector(".cyberspace-input"); const r = i?.getBoundingClientRect(); return { focused: document.activeElement === i, topic: window.__bitportalTest.cyberspace().topic, top: r ? Math.round(r.top) : null, seen: i ? getComputedStyle(i).opacity : null }; });
      check(`${device}: from the arrival, a tap on the small lectern's # Tags is for typing, not a hashtag`, !!tags && far.focused && far.topic === "", { tags, ...far, crossing: await ev(() => window.__bitportalTest.crossing()), keys: await keysSeen() });
      // Out of the box again; only from it, as Escape anywhere else is the menu's.
      if (far.focused) await page.keyboard.press("Escape");
    }

    /** A real tap (a press at a desk) on the box, standing at it, and the field emptied by the keys as a visitor would. */
    const pressBox = async () => {
      await ev(() => { window.__bitportalTest.teleport(0, 602.4); window.__bitportalTest.face(0); });
      await page.waitForTimeout(600);
      const box = await ev(() => window.__bitportalTest.screenOf?.("cyberspace-box") ?? null);
      const frame = await page.evaluate(() => { const f = document.querySelector("iframe"); const r = f?.getBoundingClientRect(); return r ? [r.x, r.y] : [0, 0]; });
      if (!box) return false;
      const [x, y] = [frame[0] + box[0], frame[1] + box[1]];
      if (options.hasTouch) await page.touchscreen.tap(x, y);
      else {
        // At a desk the kit starts in Intense (its VISITOR_DEFAULTS.deskIntense, adopted with kit 0.170.1, PR 591): the
        // first click takes the mouse, and a press is where the dot in the middle points. So the box is pressed as such a
        // visitor presses it: a click, the mouse moved until the dot is on the box, and a click.
        await page.mouse.click(x, y);
        await page.waitForTimeout(600);
        if (await ev(() => !!document.pointerLockElement)) {
          let [mx, my] = [x, y];
          for (let k = 0; k < 40; k++) {
            const b = await ev(() => window.__bitportalTest.screenOf?.("cyberspace-box") ?? null);
            const c = await ev(() => [innerWidth / 2, innerHeight / 2]);
            if (!b) break;
            const [dx, dy] = [b[0] - c[0], b[1] - c[1]];
            if (Math.abs(dx) < 6 && Math.abs(dy) < 6) break;
            mx += Math.sign(dx) * Math.min(20, Math.abs(dx) / 2);
            my += Math.sign(dy) * Math.min(20, Math.abs(dy) / 2);
            await page.mouse.move(mx, my);
            await page.waitForTimeout(120);
          }
          await page.mouse.down();
          await page.mouse.up();
        }
      }
      // The box lights when it has the keys, and a visitor types then: how long that takes is said. What stood in it from
      // before is taken out key by key until it is empty.
      const from = Date.now();
      const has = await until(hasKeys, 5000);
      await page.waitForTimeout(200);
      console.log(`     ${device}: the box ${has ? `had the keys ${Date.now() - from - 200} ms after the press` : "never had the keys"}`);
      for (let i = 0; i < 40 && (await ev(() => document.querySelector(".cyberspace-input").value)) !== ""; i++) await page.keyboard.press("Backspace");
      return !!has;
    };
    /** What was typed, as the field holds it and as the box is drawn from it. */
    const typed = () => ev(() => ({ field: document.querySelector(".cyberspace-input")?.value ?? null, box: window.__bitportalTest.cyberspace().query, focused: document.activeElement?.className === "cyberspace-input" }));

    for (const [how, type] of [
      ["by key presses", async () => page.keyboard.type("grove", { delay: 90 })],
      ["one letter at a time as a phone's keyboard commits them", async () => { for (const ch of "grove") { await cdp.send("Input.insertText", { text: ch }); await page.waitForTimeout(120); } }],
    ]) {
      const pressed = await pressBox();
      await type();
      await page.waitForTimeout(400);
      const got = await typed();
      seen[`${device}, ${how}`] = got;
      check(`${device}: "grove" typed ${how} reads "grove" in the field and on the box`, pressed && got.field === "grove" && got.box === "grove" && got.focused, { pressed, ...got, keys: await keysSeen() });
      await keysSeen();
    }
    await page.keyboard.press("Enter");
    const searched = await until(async () => { const c = await ev(() => window.__bitportalTest.cyberspace()); return c?.query === "grove" && c.halls?.search?.doors > 0 ? c.shown : null; }, 15000);
    check(`${device}: and Enter searches it: The Grove stands in the hall`, !!searched && searched.some((s) => /Grove/.test(s)), searched);
    check(`${device}: no page errors`, errors.length === 0, errors);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
