// Two hands pointing, one thing lit: the hand that presses is the hand whose target is lit (the kit's lead hand, kit
// 0.164.0, `createLeadHand`; NSWP docs/backlog/two-hands-one-aim.md). BitPortal's room, the Airlock's chamber and the
// computers' page all aim with it (src/shared/hand-pointer.ts); this is the computers' page, where a press on one of its
// menu's tabs changes nothing but the tab.
//
// In the made-up headset, the menu open: the left hand at one tab, the right at another, each pressing in turn with
// its own trigger, the other still pointing at its own tab meanwhile:
//   - the left presses: what is lit is the tab the left points at; then the right: the right's; then the left again;
//   - and each press took its own hand's tab.
//
// What is real: this checkout's build (trials/served.mjs), the kit, a real Chrome, the page's rays, select and frame
// loop, every press a trigger. Made up: the headset (iwer), the relays (nothing to say). Nothing is fetched elsewhere.
//
//   npm run build && npm run trial -- trials/two-hands-one-aim.mjs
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

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("two-hands-one-aim: over five minutes, stopped");
  process.exit(2);
}, 5 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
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
  await page.goto(`${PORTAL}/computers/?xr=emulate`, { timeout: 60000 });
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const ev = (fn, a) => page.evaluate(fn, a);
  await until(() => ev(() => window.__bitportalTest?.state?.ready), 30000);
  const click = async (locator) => {
    if (!(await until(() => locator.isVisible(), 10000))) return false;
    const box = await locator.boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await wait(300);
    return true;
  };
  const describe = () => ev(() => window.__bitportalTest.console.describe());
  const aimed = () => ev(() => window.__bitportalTest.aimed ?? null);

  // Into VR by a real press.
  let launched = await click(page.locator("#nswp-enter-vr"));
  if (!launched) {
    await click(page.getByRole("button", { name: /^Menu/ }).first());
    launched = await click(page.getByRole("button", { name: /Enter VR|Into VR|VR/ }).first());
  }
  check("Enter VR, by a real press: presenting", !!launched && !!(await until(() => ev(() => window.__bitportalTest.state.xr === "presenting"), 30000)), await ev(() => window.__bitportalTest.state));

  /** Each hand at its own point, held apart below the eyes: { left: [x, y, z], right: [x, y, z] }, in the world. */
  const point = async (at) => {
    await ev((at) => {
      const h = window.__bitportalTest;
      const { rig, camera: cam } = h.view;
      rig.updateMatrixWorld(true);
      const eyes = cam.getWorldPosition(cam.position.clone());
      for (const [side, dx] of [["left", -0.15], ["right", 0.15]]) {
        const a = rig.worldToLocal(eyes.clone().set(eyes.x + dx, eyes.y - 0.2, eyes.z));
        const b = rig.worldToLocal(eyes.clone().set(...at[side]));
        const d = b.clone().sub(a).normalize();
        const q = { x: d.y, y: -d.x, z: 0 };
        const w = 1 - d.z;
        const len = Math.hypot(q.x, q.y, q.z, w) || 1;
        const ctl = h.device.controllers[side];
        ctl.position.x = a.x; ctl.position.y = a.y; ctl.position.z = a.z;
        ctl.quaternion.x = q.x / len; ctl.quaternion.y = q.y / len; ctl.quaternion.z = q.z / len; ctl.quaternion.w = w / len;
      }
    }, at);
    // Longer than the second in which a movement can't take the lead again (kit 0.179.0), so the move has settled before
    // anything is read or pressed.
    await wait(1300);
  };
  const trigger = async (side) => {
    await ev((s) => window.__bitportalTest.device.controllers[s].updateButtonValue("trigger", 1), side);
    await wait(150);
    await ev((s) => window.__bitportalTest.device.controllers[s].updateButtonValue("trigger", 0), side);
    await wait(500);
  };

  // The menu opened: setup only (the presses this trial is of are the tabs' below). By a trigger at its Menu where the
  // console says where that is; where the kit wears it on a forearm, for the other hand alone to press, by its test aid.
  const opener = await ev(() => window.__bitportalTest.console.sheet?.whereIs("Menu") ?? null);
  if (opener) {
    await point({ left: opener, right: opener });
    await trigger("right");
  }
  let openedBy = "a trigger at its Menu";
  if (!(await until(async () => (await describe()).open, opener ? 6000 : 10))) {
    openedBy = "the kit's test aid (setup; the Menu is on a forearm)";
    await ev(() => window.__bitportalTest.console.setOpen(true, "here"));
  }
  const open = await until(async () => (await describe()).open && (await describe()).sections.length > 1, 8000);
  check(`the menu open, by ${openedBy}`, !!open, { opener, d: await describe() });

  // Two of its tabs, a little apart: asked for until the opened menu has laid them out (on a loaded machine its state
  // says open a moment before its sheet has places for them: runner job 29, tabs []).
  let tabs = [];
  await until(async () => {
    tabs = [];
    for (const label of (await describe()).sections) {
      const at = await ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, label);
      if (at && tabs.every((t) => Math.hypot(t.at[0] - at[0], t.at[1] - at[1], t.at[2] - at[2]) > 0.04)) tabs.push({ label, at });
      if (tabs.length === 2) break;
    }
    return tabs.length === 2;
  }, 10000);
  check("two of the menu's tabs, apart, to point at", tabs.length === 2, { sections: (await describe()).sections, tabs });
  if (tabs.length === 2) {
    const [A, B] = tabs;
    // What each tab is, lit, and the section it opens: both hands at it, and a press.
    await point({ left: A.at, right: A.at });
    const litA = (await aimed())?.console ?? null;
    await trigger("right");
    const secA = (await describe()).section;
    await point({ left: B.at, right: B.at });
    const litB = (await aimed())?.console ?? null;
    await trigger("right");
    const secB = (await describe()).section;
    check("each tab, pointed at by both hands, is lit, and opens its own section", !!litA && !!litB && litA !== litB && !!secA && !!secB && secA !== secB, { litA, litB, secA, secB });
    const sectionOf = new Map([[A.label, secA], [B.label, secB]]);

    // Apart: the left at A, the right at B, from here to the end.
    await point({ left: A.at, right: B.at });
    for (const [side, tab, lit] of [["left", A, litA], ["right", B, litB], ["left", A, litA]]) {
      const other = side === "left" ? "right" : "left";
      await trigger(side);
      const now = await aimed();
      check(`the ${side} presses, the ${other} pointing elsewhere: what is lit is the ${side}'s tab (${tab.label})`, now?.console === lit && now?.panel === null, { now, wanted: lit });
      check(`and the ${side}'s press took its own tab`, !!(await until(async () => (await describe()).section === sectionOf.get(tab.label), 4000)), { section: (await describe()).section, wanted: sectionOf.get(tab.label) });
    }
  }
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
