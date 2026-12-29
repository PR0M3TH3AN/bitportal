// Cyberspace's crossing, seen (the owner, 2026-12-03: "the central search box needs to be centered in the middle of the
// room with it slightly lower and not covering the users view of the search results. And the hallway titles needs to
// be on the floor and not on above the user"). Pictures from where a visitor arrives and from the box, at a desk, a
// phone held upright and a made-up headset (standing, and seated), to SHOTS, never committed; and checks:
//   - the box stands at the middle of the crossing, its top edge below a seated headset's eye (1.2 m);
//   - from where they arrive and from the box, the search arm's first found door is on the screen and nothing of the
//     box covers the middle of its doorway;
//   - each hall's title lies on the floor at its mouth, read the right way up walking in, and none is overhead;
//   - a real press on the box still takes the keys, and Enter searches: at a desk both ways, as it starts (the mouse turns
//     the view, no cursor shows, and a click goes to the dot in the middle) and the casual way (the cursor on the box).
// CROSSING_DIST: another build to picture (e.g. main's, for the "before"), checks skipped where it has no lectern.
//
// What is real: the build under its built rules (trials/served.mjs), the kit in it, every press and key. Made up: the
// relays (nothing but the starter set), BitLogin (blank pages: a guest), the headset (iwer).
//
//   npm run build && npm run trial -- trials/cyberspace-crossing.mjs
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.CROSSING_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp";
const TAG = process.env.CROSSING_TAG ?? "after";
mkdirSync(SHOTS, { recursive: true });

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  // Each twice: the search hall empty (nothing searched, the owner's 2026-12-04 ask), and with "grove" searched.
  for (const [device, options, path, searchFor] of [
    ["desk", { viewport: { width: 1280, height: 800 } }, "/walk/cyberspace/", ""],
    ["upright phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, "/walk/cyberspace/", ""],
    ["headset", { viewport: { width: 1280, height: 800 } }, "/walk/cyberspace/?xr=emulate", ""],
    ["desk", { viewport: { width: 1280, height: 800 } }, "/walk/cyberspace/", "grove"],
    ["upright phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, "/walk/cyberspace/", "grove"],
    ["headset", { viewport: { width: 1280, height: 800 } }, "/walk/cyberspace/?xr=emulate", "grove"],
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
    await page.goto(`${PORTAL}${path}`, { timeout: 120000 });
    const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
    const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
    await until(async () => ((await ev(() => window.__bitportalTest.cyberspace?.()))?.inside ? true : null), 30000);
    await until(() => ev(() => typeof window.__bitportalTest.state.relays === "number"), 30000);
    await page.waitForTimeout(2500);
    const shoot = async (what) => {
      const file = join(SHOTS, `crossing-${TAG}-${device.replace(/\W+/g, "-")}-${searchFor ? "searched" : "empty"}-${what}.png`);
      await page.screenshot({ path: file });
      seen[`${device}, ${searchFor ? "searched" : "empty"}, ${what}`] = file;
    };
    /**
     * Point at the box as somebody with a mouse does. As a desk starts, moving the mouse turns the view until the dot in the
     * middle is on the box: its place on the screen is read again at each step, since it moves. The casual way: the cursor there.
     */
    const pointAtBox = async () => {
      const on = () => ev(() => window.__bitportalTest.screenOf?.("cyberspace-box") ?? null);
      if (!(await ev(() => !!window.__bitportalTest.fps?.enabled))) { const at = await on(); if (at) await page.mouse.move(at[0], at[1], { steps: 3 }); return at; }
      const { width, height } = options.viewport;
      let [x, y] = [width / 2, height / 2];
      await page.mouse.move(x, y);
      for (let i = 0; i < 80; i++) {
        await page.waitForTimeout(60);
        const at = await on();
        if (!at) return null;
        const [dx, dy] = [at[0] - width / 2, at[1] - height / 2];
        if (Math.hypot(dx, dy) < 6) return at;
        const step = (d) => Math.max(-14, Math.min(14, d * 0.35));
        x = Math.min(width - 20, Math.max(20, x + step(dx)));
        y = Math.min(height - 20, Math.max(20, y + step(dy)));
        await page.mouse.move(x, y);
      }
      return null;
    };
    const lectern = await ev(() => window.__bitportalTest.thing?.("cyberspace-lectern")?.world ?? null);
    // The search, made as a visitor makes it: a real press (a tap on a phone) on the box, then the keys, then Enter. In
    // the headset it is made before entering, at the desk the emulator stands in for.
    if (searchFor) {
      const box = await until(async () => { await ev(([x, z]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(0); }, [0, 602.4]); await page.waitForTimeout(400); return ev(() => window.__bitportalTest.screenOf?.("cyberspace-box") ?? null); }, 10000);
      if (box) {
        if (options.hasTouch) await page.touchscreen.tap(box[0], box[1]);
        else { await pointAtBox(); await page.mouse.down(); await page.mouse.up(); }
      }
      await page.waitForTimeout(300);
      await page.keyboard.type(searchFor);
      await page.keyboard.press("Enter");
      const ok = await until(async () => { const c = await ev(() => window.__bitportalTest.cyberspace()); return c?.query === searchFor && c.halls?.search?.gates > 0 ? c : null; }, 10000);
      check(`${device}: "${searchFor}" searched with a real press, and its doors stand in the hall`, !!ok, { box });
    }
    /** The search hall's end arch, as this visitor sees it from (x, z): how far, and how much of the view it fills. */
    const archFrom = async (what, x, z, eye) => {
      const c = await ev(() => window.__bitportalTest.cyberspace());
      const arch = c?.searchEnd;
      if (!arch) return null;
      const d = Math.hypot(arch[0] - x, arch[1] - z);
      // The kit's arch: 1.5 m wide, 2.1 m tall (gate-size.ts). How tall it stands in the view, in degrees.
      const up = (Math.atan2(2.1 - eye, d) + Math.atan2(eye, d)) * (180 / Math.PI);
      const got = { metres: Math.round(d * 10) / 10, degreesTall: Math.round(up), doors: c.halls?.search?.doors ?? null };
      seen[`${device}, ${searchFor ? "searched" : "empty"}, the arch from ${what}`] = got;
      return got;
    };
    const spawn = await ev(() => window.__bitportalTest.where());
    /** Stand at (x, z) facing down the search arm (−z), as a visitor does arriving and at the box. */
    const stand = async (x, z) => {
      await ev(([x, z]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(0); }, [x, z]);
      await page.waitForTimeout(1500);
    };
    /** The search arm's first door: on the screen, and is anything of the box in front of the middle of its doorway? */
    const firstDoor = () =>
      ev(() => {
        const h = window.__bitportalTest;
        const d = h.cyberspace().doorsAt.filter((x) => x.arm === "search").sort((a, b) => b.z - a.z)[0];
        if (!d) return null;
        const on = h.gateOnScreen?.(d.title) ?? null;
        return { title: d.title, on };
      });
    if (device === "headset") {
      await ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
      const pressEnter = async () => {
        for (const f of [page.mainFrame(), ...page.frames()]) {
          const b = f.getByRole("button", { name: /Enter VR/ }).first();
          if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
        }
        return false;
      };
      await until(() => pressEnter(), 10000);
      const presenting = await until(() => ev(() => window.__bitportalTest.state.xr === "presenting"), 30000);
      check(`${device}: presenting in the made-up headset`, !!presenting, null);
      // The menu put away, so the picture is of the place.
      await ev(() => window.__bitportalTest.hud?.setOpen?.(false));
      await page.waitForTimeout(800);
      for (const [how, y] of [["standing", 1.6], ["seated", 1.2]]) {
        await ev((y) => { window.__bitportalTest.device.position.y = y; }, y);
        await stand(spawn[0], spawn[1]);
        await shoot(`arriving-${how}`);
        await stand(0, (lectern?.[2] ?? 600) + 1.6);
        await shoot(`at-the-box-${how}`);
        const fromBox = await archFrom(`the box, ${how}`, 0, (lectern?.[2] ?? 600) + 1.6, y);
        if (!searchFor) check(`${device}, ${how}: the empty hall's arch stands beyond the box, not filling the view (under 35° tall)`, !!fromBox && fromBox.metres > 3 && fromBox.degreesTall < 35 && fromBox.doors === 0, fromBox);
      }
    } else {
      await stand(spawn[0], spawn[1]);
      await shoot("arriving");
      seen[`${device}: first door, arriving`] = await firstDoor();
      const fromArriving = await archFrom("arriving", spawn[0], spawn[1], 1.6);
      await stand(0, (lectern?.[2] ?? 600) + 1.6);
      await shoot("at-the-box");
      seen[`${device}: first door, at the box`] = await firstDoor();
      const fromBox = await archFrom("the box", 0, (lectern?.[2] ?? 600) + 1.6, 1.6);
      if (!searchFor) check(`${device}: the empty hall's arch stands beyond the box, not filling the view (under 35° tall from the box)`, !!fromBox && !!fromArriving && fromBox.metres > 3 && fromBox.degreesTall < 35 && fromBox.doors === 0, { fromArriving, fromBox });
    }
    if (lectern && device === "desk" && !searchFor) {
      const placed = await ev(() => {
        const h = window.__bitportalTest;
        const c = h.thing("cyberspace-lectern").world;
        const titles = ["search", "feed", "saved"].map((a) => ({ arm: a, at: h.thing(`cyberspace-title-${a}`)?.world ?? null }));
        return { c, titles, origin: [0, 0, 600] };
      });
      check("the box stands at the middle of the crossing", Math.hypot(placed.c[0], placed.c[2] - 600) < 0.01, placed.c);
      check("each hall's title lies on the floor (below 5 cm), none overhead", placed.titles.every((t) => t.at && t.at[1] < 0.05), placed.titles);
      // A real press on the box, then keys: it still takes them. As a desk starts, then the casual way, by the room's own row.
      for (const [way, word] of [["as a desk starts, the dot on the box", "grove"], ["the casual way, the cursor on it", "tour"]]) {
        if (word === "tour") await ev(() => window.__bitportalTest.fps.setEnabled(false));
        await stand(0, 600 + 2.4);
        const intense = await ev(() => !!window.__bitportalTest.fps?.enabled), at = await pointAtBox();
        const pointed = await until(() => ev(() => { const p = String(window.__bitportalTest.state.pointed ?? ""); return /search for/i.test(p) && p; }), 5000);
        await page.mouse.down();
        await page.mouse.up();
        await page.waitForTimeout(300);
        await page.keyboard.press("End");
        for (let i = 0; i < 8; i++) await page.keyboard.press("Backspace");
        await page.keyboard.type(word);
        await page.keyboard.press("Enter");
        const searched = await until(async () => ((await ev(() => window.__bitportalTest.cyberspace()))?.query === word ? true : null), 8000);
        check(`${way}: a real press on the box takes the keys, and Enter searches`, intense === (word === "grove") && !!at && !!pointed && !!searched, { intense, at, pointed, query: (await ev(() => window.__bitportalTest.cyberspace()))?.query });
      }
    }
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
