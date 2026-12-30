// The Room is home (docs/plans/the-room-is-home.md; the owner, 2026-12-03: "Make the "Room" the new home. And have
// frames for door shortcuts with cyberspace as the only one populated. The others can be blank and ready to save when
// the user wants"). In a real Chrome, a guest, every press real:
//   - arriving in the Room: six frames on the wall ahead, Cyberspace's doorway the first, at the middle; the other five
//     blank; no other door stands (the half circle of suggested doors is gone);
//   - a door saved in Cyberspace (the bar's Save, at a Feed door), and Home pressed: it stands in the next frame;
//   - Home is the Room, one row: on the bar in Cyberspace, not in the Room; no Room row anywhere;
//   - pictures of the Room from a desk, an upright phone and a made-up headset (standing and seated) to SHOTS, never
//     committed.
//
// What is real: this checkout's build under its built rules, the kit in it, every press. Made up: the relays (the
// operators' real lists from trials/fixtures, nothing else), BitLogin (its signer answers that nobody
// is signed in; its other pages are blank), the headset (iwer).
//
//   npm run build && npm run trial -- trials/room-frames.mjs     (DIST=<another build's dist>: the same on that build)
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { intoCyberspace } from "./into-cyberspace.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.DIST ?? join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp";
mkdirSync(SHOTS, { recursive: true });
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));

/**
 * BitLogin's hidden signer, stood in: nobody is signed in, and it says so at once. A page that never answers is another case:
 * the room then waits some twenty seconds before it takes it that nobody is, and says nothing of signing in meanwhile.
 */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
addEventListener("message", (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  say({ t: "state", ...(d.id ? { id: d.id } : {}), taken: true, unlocked: false });
});
say({ t: "ready" });
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
async function open(options, path = "/walk/") {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
  // The casual way at a desk, where what the pointer is on is what is pressed. A desk starts the other way, with the
  // mouse held: trials/room-cyberspace-door.mjs has that one.
  await ctx.addInitScript(() => { try { localStorage.setItem("bitportal:fps", "0"); } catch { /* a page with no storage */ } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) for (const e of LISTS) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN && url.pathname === "/signer/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: signerPage });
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
  return { ctx, page, errors, until, room, ev };
}

try {
  // ---- At a desk: the Room, a door saved in Cyberspace, and Home.
  const d = await open({ viewport: { width: 1280, height: 800 } });
  const frames = await d.until(() => d.ev(() => window.__bitportalTest.state.frames ?? null), 15000);
  const doorway = await d.ev(() => window.__bitportalTest.thing?.("cyberspace-doorway")?.world ?? null);
  const roomDoors = await d.ev(() => window.__bitportalTest.doors?.() ?? []);
  seen["the Room, arriving"] = { frames, doorway, roomDoors: roomDoors.length };
  check("arriving in the Room: six frames, Cyberspace's the first, the other five blank", !!frames && frames.count === 6 && frames.cyberspace === 1 && frames.saved.length === 0 && frames.blank === 5 && frames.home === null, frames);
  // The wall's places pair round its middle (src/shared/saved.ts, wallSlot): the first is half a step from the middle.
  check("Cyberspace's doorway stands in the first frame, the nearest the middle of the wall ahead", !!doorway && Math.abs(doorway[0]) < 1.5 && doorway[2] < -9 && doorway[2] > -11, doorway);
  check("no other door stands in the Room: the half circle of suggested doors is gone", roomDoors.length === 0, roomDoors.slice(0, 3));
  await d.page.waitForTimeout(1500);
  await d.page.screenshot({ path: join(SHOTS, "room-desk.png") });
  const shellView = () => d.page.evaluate(() => { const v = window.__bitportalShell?.below?.port?.view?.(); return v ? { bar: v.hotbar.map((h) => h.id), travel: (v.sections.find((s) => s.id === "travel")?.items ?? []).map((i) => i.id) } : null; });
  const inRoom = await d.until(shellView, 10000);
  // Ids as the shell's view has them: the shell's own, or the place's with the kit's `world:` before them.
  const isHome = (id) => /(^|:)home$/.test(id);
  check("in the Room, Home isn't offered (they are home), and no menu row is a Room row", !!inRoom && !inRoom.bar.some(isHome) && !inRoom.travel.some((id) => /cyberspace-back/.test(id)), inRoom);
  // Into Cyberspace, by a real press on its frame.
  const pressThing = async (name) => {
    for (let i = 0; i < 10; i++) {
      await d.ev((n) => { const h = window.__bitportalTest; const at = h.thing?.(n)?.world; if (at && n.startsWith("cyberspace-doorway")) h.teleport(at[0] * 0.78, at[2] * 0.78); const [x, z] = h.where(); if (at) h.face?.((Math.atan2(-(at[0] - x), -(at[2] - z)) * 180) / Math.PI); }, name);
      await d.page.waitForTimeout(500);
      const at = await d.ev((n) => window.__bitportalTest.screenOf?.(n) ?? null, name);
      if (at && at[0] > 0 && at[0] < 1280 && at[1] > 0 && at[1] < 800) {
        await d.page.mouse.move(at[0], at[1], { steps: 4 });
        await d.until(() => d.ev(() => !!window.__bitportalTest.state.pointed), 5000);
        await d.page.mouse.down();
        await d.page.mouse.up();
        return true;
      }
    }
    return false;
  };
  const went = await intoCyberspace({ press: () => pressThing("cyberspace-doorway-press"), ev: d.ev, until: d.until });
  check("a press on Cyberspace's frame takes them into Cyberspace", went.how === "there", went);
  console.log(`     ${JSON.stringify(went)}`);
  const inside = went.how === "there";
  const inCyber = await d.until(async () => { const v = await shellView(); return v?.bar.some(isHome) ? v : null; }, 10000);
  check("in Cyberspace, Home is on the bar once, and there is no Room row", !!inside && !!inCyber && inCyber.bar.filter(isHome).length === 1 && inCyber.travel.filter(isHome).length <= 1 && !inCyber.travel.some((id) => /cyberspace-back/.test(id)), inCyber);
  // A Feed door, stood at, and the bar's Save pressed.
  const first = await d.until(async () => { const c = await d.ev(() => window.__bitportalTest.cyberspace()); return c?.feed?.[0] ?? null; }, 15000);
  const door = await d.until(async () => (await d.ev(() => window.__bitportalTest.cyberspace().doorsAt)).find((x) => x.arm === "feed" && x.title === first) ?? null, 8000);
  if (door) await d.ev(([x, z]) => window.__bitportalTest.teleport(x, z), [door.x + door.fx * 1.5, door.z + door.fz * 1.5]);
  await d.page.waitForTimeout(800);
  const saveKey = d.page.locator(".shell-menu").getByRole("button", { name: /^Save/ }).first();
  const box = (await d.until(() => saveKey.isVisible(), 6000)) ? await saveKey.boundingBox() : null;
  if (box) { await d.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2); await d.page.waitForTimeout(150); await d.page.mouse.down(); await d.page.mouse.up(); }
  const savedSaid = await d.until(async () => { const w = await d.ev(() => window.__bitportalTest.state.said ?? ""); return /^Saved /.test(w) ? w : null; }, 6000);
  check("a Feed door, saved with the bar's Save, is said to go in a frame in the Room", !!savedSaid && /in a frame in your room/.test(savedSaid), { first, savedSaid });
  // Home, by its key on the bar.
  const homeKey = d.page.locator(".shell-menu").getByRole("button", { name: /^Home/ }).first();
  const hb = (await d.until(() => homeKey.isVisible(), 6000)) ? await homeKey.boundingBox() : null;
  if (hb) { await d.page.mouse.move(hb.x + hb.width / 2, hb.y + hb.height / 2); await d.page.waitForTimeout(150); await d.page.mouse.down(); await d.page.mouse.up(); }
  const after = await d.until(async () => { const f = await d.ev(() => (window.__bitportalTest.cyberspace?.()?.inside ? null : window.__bitportalTest.state.frames)); return f?.saved?.length ? f : null; }, 15000);
  const shortcut = (await d.ev(() => window.__bitportalTest.doors?.() ?? [])).find((x) => x.title === first);
  seen["the Room, after saving"] = { after, shortcut };
  check("Home leads back to the Room, where the saved door stands in the next frame, and one blank fewer", !!after && after.saved[0] === first && after.blank === 4 && shortcut?.wall === "shortcuts", { after, shortcut });
  // With a door saved here they may still have others elsewhere: the first blank frame goes on saying where.
  const stillSaid = await d.until(async () => ((await d.ev(() => window.__bitportalTest.state.firstBlank)) === "sign-in" ? true : null), 10000);
  check("not signed in, the next blank frame still says where doors saved on another device are", !!stillSaid, await d.ev(() => window.__bitportalTest.state.firstBlank ?? null));
  // The stars may still be up over the room: its picture is taken once they are gone.
  await d.until(async () => (await d.ev(() => window.__bitportalTest.crossing())) === "none", 10000);
  await d.page.waitForTimeout(300);
  await d.page.screenshot({ path: join(SHOTS, "room-desk-saved.png") });
  check("no page errors at a desk", d.errors.length === 0, d.errors);
  await d.ctx.close();

  // ---- An upright phone: the Room, arriving.
  const p = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  await p.until(() => p.ev(() => window.__bitportalTest.state.frames ?? null), 15000);
  await p.page.waitForTimeout(1500);
  await p.page.screenshot({ path: join(SHOTS, "room-phone.png") });
  check("no page errors on a phone", p.errors.length === 0, p.errors);
  await p.ctx.close();

  // ---- A made-up headset, standing and seated.
  const h = await open({ viewport: { width: 1280, height: 800 } }, "/walk/?xr=emulate");
  await h.ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
  const pressEnter = async () => {
    for (const f of [h.page.mainFrame(), ...h.page.frames()]) {
      const b = f.getByRole("button", { name: /Enter VR/ }).first();
      if (await b.isVisible().catch(() => false)) { const bb = await b.boundingBox(); if (bb) { await h.page.mouse.click(bb.x + bb.width / 2, bb.y + bb.height / 2); return true; } }
    }
    return false;
  };
  await h.until(() => pressEnter(), 10000);
  const presenting = await h.until(() => h.ev(() => window.__bitportalTest.state.xr === "presenting"), 30000);
  await h.ev(() => window.__bitportalTest.hud?.setOpen?.(false));
  for (const [how, y] of [["standing", 1.6], ["seated", 1.2]]) {
    await h.ev((y) => { window.__bitportalTest.device.position.y = y; }, y);
    await h.page.waitForTimeout(1200);
    await h.page.screenshot({ path: join(SHOTS, `room-headset-${how}.png`) });
  }
  check("in the made-up headset, presenting in the Room", !!presenting, null);
  check("no page errors in the headset", h.errors.length === 0, h.errors);
  await h.ctx.close();
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1).slice(0, 3000));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
