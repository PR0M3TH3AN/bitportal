// A tab that was open before a new version went live, and what it needs only later: the door from one's own room to
// Cyberspace, and a door into a world. The host keeps one version's files at a time, so without anything more the tab's own
// files are gone by then. A release keeps the scripts of the ones before it (scripts/keep-chunks.mjs), run here as a deploy
// runs it, on this build and one before it.
//   - at a desk: walked into with W, the room's door leads to Cyberspace; and in Cyberspace a door leads into a world;
//   - in the made-up headset, by the right hand's trigger: the same two, from the room, and the headset stays on to the end;
//   - no page is loaded again on the way, but the one a door is.
// Real: the build under its own rules, the script, every press and key. Made up: the version before, which is this build with
// every hash changed; the moment of the release; the relays (nothing to say); BitLogin (blank pages); the worlds (stand-in
// pages, their own manifests vouching for them); the headset (iwer). Not here: what changed between two real versions.
// Run: npm run build && [KEEP=0] [ONLY=a,b] [SHOTS=<folder>] npm run trial -- trials/tab-over-a-release.mjs
//   KEEP=0: a release that keeps nothing, as before. The door to Cyberspace is red then, at a desk and in the headset.
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "./served.mjs";
import { intoCyberspace } from "./into-cyberspace.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.DIST ?? join(HERE, "..", "dist");
const KEEP = process.env.KEEP !== "0";
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
const worldsAt = (origin) => STARTER.worlds.filter((e) => { try { return new URL(tag(e, "r")).origin === origin; } catch { return false; } });
const TRY = ["tour", "nswp-reference-world-b", "nswp-reference-world-a", "observatory", "library", "workshop"];
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => { console.error("tab-over-a-release: over ten minutes, stopped"); process.exit(2); }, 600_000).unref();

// ---- The two versions: the one before, and the one that goes live, laid out as a deploy lays it out.
const made = mkdtempSync(join(tmpdir(), "tab-over-a-release-"));
process.on("exit", () => rmSync(made, { recursive: true, force: true }));
const [BEFORE, NOW] = [join(made, "before"), join(made, "now")];
cpSync(DIST, BEFORE, { recursive: true });
cpSync(DIST, NOW, { recursive: true });
const hashes = [...new Set(readdirSync(join(DIST, "chunks")).map((f) => /-([A-Z0-9]{8})\.js$/.exec(f)?.[1]).filter(Boolean))];
/** Another hash for the same file: as long, and of the same letters and digits. */
const other = (h) => `${h.slice(1)}${h[0]}` === h ? `${h.slice(0, 7)}${h[7] === "Z" ? "Y" : "Z"}` : `${h.slice(1)}${h[0]}`;
if (hashes.some((h) => hashes.includes(other(h)))) throw new Error("The made-up version before has a name of this build's");
const every = new RegExp(hashes.join("|"), "g");
for (const f of readdirSync(BEFORE, { recursive: true }).filter((f) => /\.(js|html|json)$/.test(f))) {
  const at = join(BEFORE, f);
  const text = readFileSync(at, "utf8");
  const changed = text.replace(every, other);
  const to = f.startsWith("chunks") ? join(BEFORE, f.replace(every, other)) : at;
  if (to !== at) rmSync(at);
  if (to !== at || changed !== text) writeFileSync(to, changed);
}
if (KEEP) console.log(`     ${execFileSync(process.execPath, [join(HERE, "..", "scripts", "keep-chunks.mjs"), BEFORE, NOW], { encoding: "utf8" }).trim()}`);
const before = servedFrom(BEFORE), now = servedFrom(NOW);
const theirs = new Set(readdirSync(join(BEFORE, "chunks")).filter((f) => f.endsWith(".js")).map((f) => `/chunks/${f}`));

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
/** A tab opened while the version before was live. `v.release()`: the new one goes live. */
async function tab(path) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  const saved = STARTER.worlds.filter((e) => TRY.includes(tag(e, "d"))).map((event, slot) => ({ id: `${event.kind}:${event.pubkey}:${tag(event, "d")}`, event, savedAt: 1, slot }));
  await ctx.addInitScript(([portal, saved]) => { try { if (location.origin === portal) for (const [k, v] of [["bitportal:told-prototype", String(Date.now())], ["bitpulse.usage.v1", "off"], ["bitpulse.usage.words", "3"], ["bitportal:settings", JSON.stringify({ doors: "through", doorsNoted: true })], ["bitportal:saved", saved]]) if (localStorage.getItem(k) === null) localStorage.setItem(k, v); } catch { /* a page with no storage */ } }, [PORTAL, JSON.stringify(saved)]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""])); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  const v = { ctx, live: false, own: [], gone: [], pages: [], worlds: [], errors: [] };
  await ctx.route("**/*", (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL) {
      if (!v.live) return before(route, url.pathname);
      if (req.resourceType() === "document") v.pages.push(url.pathname);
      if (theirs.has(url.pathname)) {
        v.own.push(url.pathname);
        if (!existsSync(join(NOW, url.pathname))) v.gone.push(url.pathname);
      }
      return now(route, url.pathname);
    }
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    const worlds = worldsAt(url.origin);
    if (worlds.length && url.pathname === "/.well-known/nswp.json") {
      const publishers = {};
      for (const e of worlds) (publishers[e.pubkey] ??= { worlds: [] }).worlds.push(tag(e, "d"));
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify({ schema: "nswp/manifest/0.3", listing: "allow", publishers, worlds: Object.fromEntries(worlds.map((e) => [tag(e, "d"), { entry: { url: tag(e, "r"), modes: ["inline-3d", "immersive-vr"] }, entry_points: [], capabilities: [] }])), relays: [] }) });
    }
    if (worlds.length && req.resourceType() === "document") {
      v.worlds.push(url.href);
      return route.fulfill({ status: 200, contentType: "text/html", body: '<!doctype html><title>stand-in world</title><h1>A stand-in world</h1><script>if (parent !== self) parent.postMessage({ nswp: "here", at: location.pathname }, "*");</script>' });
    }
    return worlds.length ? route.fulfill({ status: 404, body: "" }) : route.abort();
  });
  const page = (v.page = await ctx.newPage());
  page.on("pageerror", (e) => v.errors.push(String(e).slice(0, 200)));
  v.until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await sleep(150); } };
  v.room = () => page.frames().find((f) => { try { const u = new URL(f.url()); return u.origin === PORTAL && u.pathname.startsWith("/walk/"); } catch { return false; } });
  // A page whose next one is on its way answers nothing: each asking has an end.
  v.ev = async (fn, a) => { const asked = (await v.until(v.room)).evaluate(fn, a); asked.catch(() => {}); return Promise.race([asked, sleep(20000).then(() => { throw new Error("the page didn't answer in 20 s"); })]); };
  v.shot = (name) => (process.env.SHOTS ? page.screenshot({ path: join(process.env.SHOTS, `tab-over-a-release-${name}.png`) }).catch(() => {}) : null);
  v.inside = () => v.ev(() => !!window.__bitportalTest.cyberspace?.().inside);
  v.release = () => { v.live = true; };
  await page.goto(`${PORTAL}${path}`, { timeout: 120000 });
  if (!(await v.until(() => v.ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.crossing() === "none"), 120000))) throw new Error("the tab's first place never came up");
  // What it fetches by itself just after arriving is had from its own version.
  await sleep(4000);
  return v;
}
const stand = async (v, x, z, degrees) => { await v.ev(([x, z, a]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(a); }, [x, z, degrees]); await sleep(900); };
/** The turn that looks from one spot at another. */
const towards = (x, z, tx, tz) => (Math.atan2(-(tx - x), -(tz - z)) * 180) / Math.PI;
const cyberDoor = (v) => v.ev(() => window.__bitportalTest.thing("cyberspace-doorway").world);
/** The end of each case. */
const over = async (name, v, needs) => {
  console.log(`     ${name}: after the release the tab asked for ${v.own.length} of its own scripts, ${v.gone.length} gone ${JSON.stringify([...new Set(v.gone)].slice(0, 4))}; pages ${JSON.stringify(v.pages)}`);
  if (needs) check(`${name}: the tab did ask for a script of its own after the release (the trial's own condition)`, v.own.length > 0, v.own);
  check(`${name}: no page was loaded again`, v.pages.every((p) => p.startsWith("/go/")), v.pages);
  check(`${name}: no page errors`, v.errors.length === 0, v.errors);
  await v.shot(name);
  await v.ctx.close();
};
/** Into VR by a real press on Enter VR. */
const intoVr = async (v) => {
  await v.until(async () => {
    for (const f of v.page.frames()) for (const b of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) if (await b.isVisible().catch(() => false)) {
      const box = await b.boundingBox();
      if (box) { await v.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; }
    }
    return false;
  });
  const on = await v.until(() => v.ev(() => window.__bitportalTest.state.xr === "presenting"), 30000);
  await sleep(4000);
  return !!on;
};
/** The right hand pointed at a place in the world, and its trigger pressed and let go. */
const trigger = async (v, at) => {
  await v.ev((at) => {
    const h = window.__bitportalTest;
    let top = h.console.group;
    while (top.parent) top = top.parent;
    let cam = null;
    top.traverse((o) => { if (!cam && o.isPerspectiveCamera && o.parent && o.parent !== top) cam = o; });
    const rig = cam.parent;
    rig.updateMatrixWorld(true);
    const eyes = cam.getWorldPosition(cam.position.clone());
    for (const [side, dx] of [["left", -0.12], ["right", 0.12]]) {
      const a = rig.worldToLocal(eyes.clone().set(eyes.x + dx, eyes.y - 0.2, eyes.z));
      const n = rig.worldToLocal(eyes.clone().set(at[0], at[1], at[2])).sub(a).normalize();
      const w = 1 - n.z, len = Math.hypot(n.y, n.x, w) || 1;
      const ctl = h.device.controllers[side];
      ctl.position.x = a.x; ctl.position.y = a.y; ctl.position.z = a.z;
      ctl.quaternion.x = n.y / len; ctl.quaternion.y = -n.x / len; ctl.quaternion.z = 0; ctl.quaternion.w = w / len;
    }
  }, at);
  await sleep(400);
  await v.ev(() => { const t = (x) => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", x); t(1); setTimeout(() => t(0), 150); });
  await sleep(450);
};

const cases = {
  "desk-cyberspace": async (name) => {
    const v = await tab("/walk/");
    const [x, , z] = await cyberDoor(v);
    await stand(v, x, z + 2.4, 0);
    v.release();
    const went = await intoCyberspace({ press: async () => { await v.page.keyboard.down("w"); return true; }, ev: v.ev, until: v.until });
    await v.page.keyboard.up("w");
    check(`${name}: walked into, the room's door leads to Cyberspace`, went.how === "there", went);
    await over(name, v, true);
  },
  "desk-world": async (name) => {
    const v = await tab("/walk/cyberspace/");
    const door = await v.until(async () => (await v.ev(() => window.__bitportalTest.cyberspace().doorsAt.filter((d) => d.title && d.arm === "feed"))).filter((d) => Math.abs(d.fz) > 0.5).sort((a, b) => a.x - b.x)[0], 30000);
    // Before it, on the side it faces.
    const side = Math.sign(door.fz);
    await stand(v, door.x, door.z + side * 2.2, towards(door.x, door.z + side * 2.2, door.x, door.z));
    v.release();
    await v.page.keyboard.down("w");
    const there = await v.until(() => v.worlds.length > 0 || v.pages.some((p) => p.startsWith("/go/")), 20000);
    await v.page.keyboard.up("w");
    const card = v.page.frames().find((f) => f.url().includes("/go/"));
    if (!v.worlds.length && card) await card.locator("button, a").filter({ hasText: /^Continue to / }).first().click({ timeout: 15000 }).catch(() => {});
    check(`${name}: walked into, a door in Cyberspace leads into its world`, !!there && !!(await v.until(() => v.worlds.length > 0, 20000)), { door, worlds: v.worlds, pages: v.pages, at: await v.ev(() => window.__bitportalTest.where()).catch(() => null) });
    await over(name, v, false);
  },
  "headset-cyberspace": async (name) => {
    const v = await tab("/walk/?xr=emulate");
    check(`${name}: in the made-up headset`, await intoVr(v));
    const [x, , z] = await cyberDoor(v);
    await stand(v, x, z + 1.8, 0);
    v.release();
    const went = await intoCyberspace({ press: async () => { await trigger(v, [x, 1.3, z]); return true; }, ev: v.ev, until: v.until });
    check(`${name}: pressed with the trigger, the room's door leads to Cyberspace`, went.how === "there", went);
    check(`${name}: and the headset is still on`, (await v.ev(() => window.__bitportalTest.state.xr)) === "presenting", await v.ev(() => window.__bitportalTest.state.xr));
    await over(name, v, true);
  },
  "headset-world": async (name) => {
    const v = await tab("/walk/?xr=emulate");
    check(`${name}: in the made-up headset`, await intoVr(v));
    const ids = STARTER.worlds.filter((e) => TRY.includes(tag(e, "d"))).map((e) => `${e.kind}:${e.pubkey}:${tag(e, "d")}`);
    const door = (await v.ev(() => window.__bitportalTest.doors().map((d) => ({ id: d.id, position: d.position })))).find((d) => ids.includes(d.id));
    const [x, , z] = door.position, far = Math.hypot(x, z) || 1;
    const [sx, sz] = [x - (x / far) * 1.6, z - (z / far) * 1.6];
    await stand(v, sx, sz, towards(sx, sz, x, z));
    v.release();
    // Pressed again only while nothing has started.
    for (let i = 0; i < 3 && !v.worlds.length; i++) {
      if ((await v.ev(() => window.__bitportalTest.crossing()).catch(() => "leaving")) === "none") await trigger(v, [x, 1.3, z]).catch(() => {});
      await v.until(() => v.worlds.length > 0, 12000);
    }
    check(`${name}: pressed with the trigger, a door on the wall leads into its world`, v.worlds.length > 0, { door, pages: v.pages, own: v.own });
    check(`${name}: with no flat page of the Airlock on the way`, v.pages.length === 0, v.pages);
    await over(name, v, false);
  },
};
const only = process.env.ONLY?.split(",");
for (const [name, run] of Object.entries(cases)) if (!only || only.includes(name)) {
  try { await run(name); } catch (e) { check(`${name}: ran to its end`, false, String(e).slice(0, 500)); }
}
await browser.close();
console.log(fail.length ? `\n${fail.length} of ${total} FAILED:\n  ${fail.join("\n  ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
