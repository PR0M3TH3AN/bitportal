// The visitor's own computers, a page of their own (src/computers/main.ts; NSWP docs/backlog/your-computers-in-every-world.md).
// Every press a real one: a mouse at a desk, the made-up headset's trigger, pointed, in VR.
//   - at a desk: the menu's "Your computers" tab, then "A terminal on <name>": a terminal panel opens on the page;
//   - in the made-up headset: Enter VR, the console's Menu, its "Your computers" tab, the terminal row: one opens there;
//   - then a computer's link opened in the headset: its key whole on the menu, and Add this computer, pressed there.
//
// What is real: this checkout's build (trials/served.mjs), the kit, a real Chrome, every press. Made up: the visitor
// (a key made here, standing in for their sign-in), their computer (a key with nothing listening: the panel opens and
// waits for it), the relays (nothing to say), the headset (iwer).
//
//   npm run build && npm run trial -- trials/computers-page.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "computers", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const core = await import(join(HERE, "..", "vendor", "nswp", "nswp-core.js"));

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("computers-page: over eight minutes, stopped");
  process.exit(2);
}, 8 * 60 * 1000).unref();

const OWNER_KEY = new Uint8Array(32).fill(21);
const OWNER = core.getPublicKey(OWNER_KEY);
const BOX = core.getPublicKey(new Uint8Array(32).fill(22));
const COMPUTERS = JSON.stringify([{ pubkey: BOX, owner: OWNER, name: "Trial box", relays: [], addedAt: 1 }]);

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const visit = async (path) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await ctx.addInitScript((list) => { try { if (location.origin === "https://portal.bitblocks.network") localStorage.setItem("bitportal:computers", list); } catch {} }, COMPUTERS);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", async (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(`${PORTAL}${path}`, { timeout: 60000 });
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const ev = (fn, a) => page.evaluate(fn, a);
  await until(() => ev(() => window.__bitportalTest?.state?.ready), 30000);
  // The visitor, signed in: a key made here, standing in for their sign-in (the page's test aid, as the room's).
  await ev((k) => window.__bitportalTest.computers.useTestIdentity(Uint8Array.from(k)), [...OWNER_KEY]);
  /** A real press in the middle of what a locator finds. */
  const click = async (locator) => {
    if (!(await until(() => locator.isVisible(), 10000))) return false;
    const box = await locator.boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await wait(300);
    return true;
  };
  return { ctx, page, errors, wait, until, ev, click };
};

try {
  // ---- At a desk.
  {
    const v = await visit("/computers/");
    const menu = v.page.getByRole("button", { name: /^Menu/ }).first();
    check("at a desk: the page's menu is there", await v.click(menu), null);
    const tab = v.page.getByRole("tab", { name: "Your computers" });
    check("its Your computers tab, pressed", (await v.click(tab)) && (await tab.getAttribute("aria-selected")) === "true", await v.page.getByRole("tab").allInnerTexts().catch(() => []));
    const row = v.page.getByRole("button", { name: /A terminal on Trial box/ }).first();
    check("A terminal on Trial box, pressed", await v.click(row), await v.page.getByRole("button").allInnerTexts().catch(() => []));
    const opened = await v.until(() => v.ev(() => window.__bitportalTest.computers.terminals().length === 1), 15000);
    check("a terminal panel opens on the page, waiting for the computer", !!opened, await v.ev(() => window.__bitportalTest.computers.terminals().map((t) => t.status)));
    check("no page errors at a desk", v.errors.length === 0, v.errors);
    await v.ctx.close();
  }

  // ---- In the made-up headset.
  {
    const v = await visit("/computers/?xr=emulate");
    const describe = () => v.ev(() => window.__bitportalTest.console.describe());
    // Into VR by a real press: the kit's own way in, where the page offers one, or the menu's row.
    let launched = await v.click(v.page.locator("#nswp-enter-vr"));
    if (!launched) {
      await v.click(v.page.getByRole("button", { name: /^Menu/ }).first());
      launched = await v.click(v.page.getByRole("button", { name: /Enter VR|Into VR|VR/ }).first());
    }
    const presenting = await v.until(() => v.ev(() => window.__bitportalTest.state.xr === "presenting"), 30000);
    check("Enter VR, by a real press: presenting", !!launched && !!presenting, await v.ev(() => window.__bitportalTest.state));
    const pointAndPress = async (at) => {
      await v.ev((at) => {
        const h = window.__bitportalTest;
        const { rig, camera: cam } = h.view;
        rig.updateMatrixWorld(true);
        const eyes = cam.getWorldPosition(cam.position.clone());
        // The right hand points and presses; the left stays palm up, holding the menu on its forearm (below).
        for (const [side, dx] of [["right", 0.12]]) {
          const a = rig.worldToLocal(eyes.clone().set(eyes.x + dx, eyes.y - 0.2, eyes.z));
          const b = rig.worldToLocal(eyes.clone().set(at[0], at[1], at[2]));
          const d = b.clone().sub(a).normalize();
          const q = { x: d.y, y: -d.x, z: 0 };
          const w = 1 - d.z;
          const len = Math.hypot(q.x, q.y, q.z, w) || 1;
          const ctl = h.device.controllers[side];
          ctl.position.x = a.x; ctl.position.y = a.y; ctl.position.z = a.z;
          ctl.quaternion.x = q.x / len; ctl.quaternion.y = q.y / len; ctl.quaternion.z = q.z / len; ctl.quaternion.w = w / len;
        }
      }, at);
      await v.wait(400);
      await v.ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 1));
      await v.wait(150);
      await v.ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 0));
      await v.wait(300);
    };
    // The Menu is on the forearm (kit 0.159.0 and later): with hands tracked, its arch is drawn only while a palm is
    // turned up toward the eyes. So the visitor looks down a little and turns the left palm up, as the kit's own
    // arm-menu-still trial does; then the arch is where the kit says (whereIs, NSWP 1812, by its words).
    await v.ev(() => {
      const h = window.__bitportalTest;
      const s = Math.sin(Math.PI / 12);
      const c = Math.cos(Math.PI / 12);
      h.device.quaternion.x = -s; h.device.quaternion.y = 0; h.device.quaternion.z = 0; h.device.quaternion.w = c;
    });
    await v.wait(300);
    await v.ev(() => {
      const h = window.__bitportalTest;
      const { rig, camera: cam } = h.view;
      rig.updateMatrixWorld(true);
      const eyes = cam.getWorldPosition(cam.position.clone());
      const at = rig.worldToLocal(eyes.clone().set(eyes.x - 0.06, eyes.y - 0.3, eyes.z - 0.32));
      const ctl = h.device.controllers.left;
      ctl.position.x = at.x; ctl.position.y = at.y; ctl.position.z = at.z;
      ctl.quaternion.x = 0; ctl.quaternion.y = 0; ctl.quaternion.z = Math.SQRT1_2; ctl.quaternion.w = Math.SQRT1_2;
    });
    const opener = await v.until(() => v.ev(() => window.__bitportalTest.console.sheet?.whereIs("Menu") ?? null), 10000);
    if (opener) await pointAndPress(opener);
    check("the console's Menu, pointed at and pressed: the menu opens", !!opener && !!(await v.until(async () => (await describe()).open, 8000)), { opener, d: await describe() });
    const pressOnMenu = async (label) => {
      const at = await v.until(() => v.ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, label), 8000);
      if (!at) return false;
      await pointAndPress(at);
      return true;
    };
    for (let n = 0; n < 12 && !(await v.ev(() => window.__bitportalTest.console.sheet?.whereIs("Your computers") ?? null)); n++) {
      if (!(await pressOnMenu("tabs-right"))) break;
    }
    check("its Your computers tab, pressed", (await pressOnMenu("Your computers")) && !!(await v.until(async () => (await describe()).section === "computers", 8000)), await describe());
    const row = await v.until(async () => (await describe()).buttons.find((b) => b.startsWith("A terminal on Trial box")) ?? null, 8000);
    if (row) await pressOnMenu(row);
    const opened = await v.until(() => v.ev(() => window.__bitportalTest.computers.terminals().length === 1), 15000);
    check("A terminal on Trial box, pressed in VR: a terminal opens there", !!row && !!opened, { row, d: await describe() });
    // ---- A computer's link, opened in the headset: its key whole on the menu, read and added there.
    const NEW = core.getPublicKey(new Uint8Array(32).fill(23));
    const npub = core.encodeNpub(NEW);
    await v.ev((h) => { location.hash = h; }, `#bridge=${npub}`);
    const asked = await v.until(async () => { const d = await describe(); return d.open && d.buttons.includes("Add this computer") ? d : null; }, 10000);
    const groups = npub.match(/.{1,4}/g);
    const shown = (asked?.lines ?? []).join(" ");
    check("a computer's link in the headset: the menu asks, with its key whole in groups of four", !!asked && groups.every((g) => shown.includes(g)), { d: await describe() });
    if (asked) await pressOnMenu("Add this computer");
    const added = await v.until(() => v.ev((k) => window.__bitportalTest.computers.list().some((c) => c.pubkey === k), NEW), 8000);
    check("Add this computer, pointed at and pressed in VR: it is one of theirs, and the asking rows are gone", !!added && !(await describe()).buttons.includes("Add this computer"), { list: await v.ev(() => window.__bitportalTest.computers.list().map((c) => c.name)), d: await describe() });
    check("no page errors in VR", v.errors.length === 0, v.errors);
    await v.ctx.close();
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
