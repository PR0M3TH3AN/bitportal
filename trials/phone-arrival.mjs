// The view a phone arrives with in the room (src/walk/arrival-turn.ts; the owner, 2026-12-21: turned a little, so the
// ringed planet is in the picture beside the Cyberspace door). Sealed: this checkout's build, nobody signed in.
//   - an upright phone, in the page that keeps the screen: in front of the door, turned 15 degrees, the whole door in
//     view; and from the places they are put if someone stands there already;
//   - from each of eight spots a step round the middle, where joining the room can put them: the whole door still;
//   - after their first touch the view is theirs; a refresh leaves them as they were;
//   - a phone on its side, a desk, a tall window at a desk, and a headset: as they always were, facing the wall.
// Run: npm run build && SHOTS=<folder> npm run trial -- trials/phone-arrival.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
setTimeout(() => { console.log("FAIL the trial took more than five minutes"); process.exit(1); }, 300_000).unref();

const fail = [];
let count = 0;
const check = (name, ok, got) => {
  count++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 400)}`}`);
};
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 };

async function visit(options, path) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    return url.origin === PORTAL ? portal(route, url.pathname) : route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 20000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = (fn, a) => room().evaluate(fn, a);
  const up = () => until(() => ev(() => window.__bitportalTest?.state?.ready === true), 90000);
  const see = () => ev(() => { const t = window.__bitportalTest; return { turn: t.state.arrivalTurn ?? null, across: t.cyberDoor().across.map((n) => Math.round(n * 1000) / 1000), at: t.where(), door: t.thing("cyberspace-doorway").local.map((n) => Math.round(n * 100) / 100) }; });
  await page.goto(`${PORTAL}${path}`, { timeout: 90000 });
  await up();
  const notice = page.locator("dialog.notice[open] button").last();
  if (await notice.isVisible().catch(() => false)) await notice.click();
  await page.waitForTimeout(3000);
  const shot = async (name) => { if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `phone-arrival-${name}.png`) }); };
  return { ctx, page, ev, up, until, see, shot, errors };
}
/** Facing the wall as they always did: from the middle, the door's own place on it, a step left of straight ahead. */
const facingWall = (door) => Math.abs(door[0] + 1.28) < 0.1 && door[2] < -9.5;
/** The "Your doors" sign clear above the Cyberspace door's card, so both can be read; and under the page's top bar. */
const signsOf = (v) => v.ev(() => window.__bitportalTest.doorSigns());
const clear = (g) => !!g && g.card[1] > g.card[0] && g.sign[0] - g.card[1] > 0.5;
const whole = (s) => s.across[0] > 0.005 && s.across[1] < 0.995;

const upright = async () => {
  // The picture to put beside the owner's: in the page that keeps the screen, wherever they land by themselves.
  const kept = await visit(PHONE, "/walk/");
  const k = await kept.see();
  console.log(`     kept page: landed at ${JSON.stringify(k.at)}, turned ${k.turn} degrees, the door from ${k.across[0]} to ${k.across[1]} of the picture`);
  check("phone: lands in front of the Cyberspace door, turned 15 degrees, the whole door in the picture", Math.hypot(k.at[0] + 1.28, k.at[1]) < 0.1 && k.turn === 15 && whole(k), k);
  await kept.shot("landed");
  check("phone, kept page: no page errors", kept.errors.length === 0, kept.errors);
  await kept.ctx.close();

  const v = await visit(PHONE, "/walk/?plain=1");
  const stand = async (x, z) => { await v.ev(([x, z]) => window.__bitportalTest.teleport(x, z), [x, z]); await v.page.waitForTimeout(700); return v.see(); };
  const middle = await stand(0, 0);
  // The step to the middle is seen only where they had landed off it; from there, out and back is.
  await stand(1.2, 0);
  const back = await stand(0, 0);
  check("phone: from the middle, turned about ten degrees, the whole door in the picture", back.turn > 9 && back.turn < 12 && whole(back), { middle, back });
  await v.shot("middle");
  // Where the picture the owner chose was taken from: in front of the door, a step left of the middle.
  const chosen = await stand(-1.28, 0);
  check("phone: from in front of the door, the 15 degrees of the owner's picture", chosen.turn === 15 && whole(chosen), chosen);
  await v.shot("in-front-of-door");
  const phoneSigns = await signsOf(v);
  check("phone: from there, \"Your doors\" is clear above the Cyberspace card, and under the top bar", clear(phoneSigns) && phoneSigns.signTop > 100, phoneSigns);
  // Where they are put if someone stands there already: the kit's places in turn, the nearest view first.
  const places = await v.ev(() => window.__bitportalTest.entryPlaces());
  const next = [];
  for (const p of places.slice(1, 4)) next.push(await stand(p.at[0], p.at[1]));
  console.log(`     the next free places: ${places.slice(1, 4).map((p) => `[${p.at.map((x) => x.toFixed(2))}]`).join(" ")}, turned ${next.map((s) => s.turn).join(", ")} degrees`);
  check("phone: with that spot taken, the next places keep the whole door, the first of them turned the same", places.length >= 8 && Math.hypot(places[0].at[0] + 1.28, places[0].at[1]) < 0.1 && next.every(whole) && next[0].turn === 15, { places: places.slice(0, 4), next });
  const spots = [];
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; spots.push(await stand(Math.cos(a) * 1.3, Math.sin(a) * 1.3)); if (i === 0) await v.shot("right-of-middle"); }
  console.log(`     eight spots round the middle: turned ${spots.map((s) => s.turn).join(", ")} degrees`);
  check("phone: from eight spots round it, the whole door is still in the picture, and they are turned a little", spots.every((s) => whole(s) && s.turn > 0), spots);
  // Their first touch: a tap on the sky, which does nothing else. After it a step doesn't turn them.
  await stand(0, 0);
  await v.page.touchscreen.tap(195, 160);
  await v.page.waitForTimeout(400);
  const touched = await v.see();
  const stepped = await stand(1.3, 0);
  check("phone: after their first touch the view is theirs: a step turns nothing", stepped.turn === touched.turn, { touched, stepped });
  await stand(0, 0);
  const left = await v.see();
  await v.page.waitForTimeout(1200);
  await v.page.reload();
  await v.up();
  await v.page.waitForTimeout(1500);
  const again = await v.see();
  check("phone: a refresh leaves them facing as they were, and turns nothing itself", again.turn === null && Math.abs(again.across[0] - left.across[0]) < 0.03, { left, again });
  check("phone: no page errors", v.errors.length === 0, v.errors);
  await v.ctx.close();
};
const others = async () => {
  for (const [name, options] of [
    ["a phone on its side", { ...PHONE, viewport: { width: 844, height: 390 } }],
    ["a desk", { viewport: { width: 1280, height: 800 } }],
    ["a tall window at a desk", { viewport: { width: 500, height: 900 } }],
  ]) {
    const v = await visit(options, "/walk/?plain=1");
    const landed = await v.see();
    // (Joining the room early can put them a step off the middle, as it did before: join-after-first-picture ends that.)
    check(`${name}: lands in the middle, or the step off it that joining gives, as before`, Math.hypot(landed.at[0], landed.at[1]) < 1.4, landed);
    await v.ev(() => window.__bitportalTest.teleport(0, 0));
    await v.page.waitForTimeout(700);
    const s = await v.see();
    check(`${name}: not turned, facing the wall`, s.turn === null && facingWall(s.door), s);
    const signs = await signsOf(v);
    check(`${name}: "Your doors" is clear above the Cyberspace card, and in the picture`, clear(signs) && signs.signTop > 0, signs);
    await v.shot(name.replace(/^a /, "").replaceAll(" ", "-"));
    await v.ctx.close();
  }
  // A headset whose browser window is upright and says it is touched: turned on the page, and not in the session.
  const v = await visit({ viewport: { width: 700, height: 1000 }, hasTouch: true }, "/walk/?plain=1&xr=emulate");
  const flat = await v.see();
  await v.ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
  const pressed = await v.until(async () => {
    for (const b of [v.page.getByRole("button", { name: /Enter VR/ }).first(), v.page.locator("#nswp-enter-vr")]) {
      const box = (await b.isVisible().catch(() => false)) ? await b.boundingBox() : null;
      if (box) { await v.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; }
    }
    return false;
  });
  const inVr = await v.until(() => v.ev(() => window.__bitportalTest.state.xr === "presenting"), 30000);
  await v.page.waitForTimeout(1500);
  const stoodAt = await v.ev(() => window.__bitportalTest.where());
  check("a headset: in the middle of the room, as before", Math.hypot(stoodAt[0], stoodAt[1]) < 0.3, stoodAt);
  await v.ev(() => window.__bitportalTest.teleport(0, 0));
  await v.page.waitForTimeout(700);
  const door = await v.ev(() => window.__bitportalTest.thing("cyberspace-doorway").local);
  check("a headset: facing the wall in the session, though the page had been turned", flat.turn > 0 && !!pressed && !!inVr && facingWall(door), { flat, pressed, inVr, door });
  const vrSigns = await signsOf(v);
  check("a headset: \"Your doors\" is clear above the Cyberspace card", clear(vrSigns), vrSigns);
  await v.shot("headset");
  await v.ctx.close();
};
try {
  await Promise.all([upright(), others()]);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${count} checks failed: ${fail.join("; ")}` : `\nall ${count} checks passed`);
process.exit(fail.length ? 1 : 0);
