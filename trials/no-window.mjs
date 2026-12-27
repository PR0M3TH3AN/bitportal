// Your bag, following and private messages with the sign-in alone (src/shared/session.ts, `held`; the owner, 2026-12-25: "just
// the users profile logged into bitportal and no extra stepps"), in the portal's own room: somebody signed in at BitLogin,
// who never allowed BitPortal any of the three on this device, presses each one's row, at a desk and in a made-up Quest 3.
// No window of BitLogin's opens, nobody is sent out of VR, the thing is done, and "Asking…" isn't the last word said.
// And where BitLogin holds them for less: at a desk its window opens at the press; in the headset a button says that it steps out, and what they wanted is done after it.
//
// What is real: this checkout's build of the room and its shell, the kit in it, a real Chrome; the presses are the mouse
// at a place, and in the headset the right hand's trigger pointed at the row (the helpers are trials/headset-sign-in-press.mjs's).
// Made up: BitLogin's client (it signs with a key made here), the headset, and the relays (this script).
//
//   npm run build && npm run trial -- trials/no-window.mjs            (ONLY=desk or ONLY=headset for one half)
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const CORE = join(HERE, "..", "vendor", "nswp", "nswp-core.js");
const core = await import(CORE);
const PORTAL = "https://portal.bitblocks.network";
setTimeout(() => { console.log("FAIL the trial took more than fifteen minutes"); process.exit(1); }, 900_000).unref();

const fail = [];
let count = 0;
const check = (name, ok, got) => {
  count++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

const KEY = new Uint8Array(32).fill(9);
const ME = core.getPublicKey(KEY);
const LANTERN = JSON.parse(readFileSync(join(NSWP, "sites", "items", "brass-lantern.event.json"), "utf8"));
// Their bag as it is on the relays: one thing in it, to take out.
const BAG = core.finalizeEvent({ kind: core.BAG_KIND, created_at: Math.floor(Date.now() / 1000) - 600, content: "", tags: [["d", core.BAG_D], ["a", `${LANTERN.kind}:${LANTERN.pubkey}:brass-lantern`]] }, KEY);
// Each thing: its tab, the row that asks for it, the kind it is told by among what a frame asks to sign.
const THINGS = [
  { what: "people", tab: "Following", row: /^Show who I follow, and let me change it here/, kind: 3 },
  { what: "messages", tab: "Messages", row: /^Let me send and read private messages here/, kind: 13 },
  { what: "bag", tab: "Bag", first: /^Brass lantern/, row: /^Take Brass lantern out of my bag/, kind: 37308 },
];
const APART = THINGS.map((t) => t.kind);

// "trial:less": BitLogin keeps an older yes for them, without the three, until its window gave each.
const STAND_IN = `import * as core from "/trial/nswp-core.js";
const SK = Uint8Array.from(${JSON.stringify([...KEY])});
const ME = core.getPublicKey(SK);
const kept = (k) => { try { return JSON.parse(localStorage.getItem(k) ?? "null"); } catch { return null; } };
const note = (what) => localStorage.setItem("trial:signer", JSON.stringify([...(kept("trial:signer") ?? []), what]));
export function createBitLoginClient({ permissions }) {
  const asked = ${JSON.stringify(APART)}.filter((k) => permissions.sign.includes(k));
  const short = () => !!kept("trial:less") && asked.some((k) => !(kept("trial:given") ?? []).includes(k));
  const state = short() ? { signedIn: false, needsMore: true, canAsk: true } : { signedIn: true, pubkey: ME, canAsk: true };
  const fns = new Set();
  note("asked for " + asked.join(","));
  const gave = () => {
    note("window for " + asked.join(","));
    localStorage.setItem("trial:given", JSON.stringify(asked));
    Object.assign(state, { signedIn: true, pubkey: ME, needsMore: false });
    for (const fn of fns) fn(state);
  };
  // Asked in BitLogin's panel over the room, the yes is given there: BitLogin's frames tell one another, and here the
  // trial tells this one ("/trial/given").
  let over = false;
  const hears = setInterval(async () => {
    if (over || !short()) return clearInterval(hears);
    if (await fetch("/trial/given").then((a) => a.text()).catch(() => "") !== "yes" || over || !short()) return;
    clearInterval(hears);
    gave();
  }, 200);
  return {
    ready: async () => state,
    state: () => state,
    onChange: (fn) => (fns.add(fn), () => fns.delete(fn)),
    signIn: async () => {
      gave();
      return true;
    },
    signOut: async () => {},
    destroy: () => { over = true; fns.clear(); },
    signEvent: async (t) => {
      if (!permissions.sign.includes(t.kind)) { note("refused " + t.kind); throw new Error("not allowed"); }
      note("signed " + t.kind);
      return core.finalizeEvent({ kind: t.kind, created_at: t.created_at, tags: t.tags, content: t.content }, SK);
    },
    decryptEvent: async () => { throw new Error("nothing to open"); },
    nip44: { encrypt: async (_to, text) => "sealed:" + btoa(unescape(encodeURIComponent(text))), decrypt: async () => { throw new Error("nothing to open"); } },
  };
}
`;
/** BitLogin's panel, stood in as far as the page that keeps the screen hears it: up, a yes, and gone. */
const PANEL = `<!doctype html><meta charset="utf-8"><title>stand-in BitLogin panel</title><script>
const tell = (m) => parent.postMessage({ bitlogin: "bitlogin-panel", v: 1, ...m }, ${JSON.stringify(PORTAL)});
tell({ t: "ready" });
tell({ t: "size", size: "menu", height: 320 });
setTimeout(() => tell({ t: "close", allowed: true }), 1200);
</script>`;
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

/** The room with one of the three things' rows pressed. `inVr`: in the made-up headset. `less`: BitLogin holds them for less. */
async function pressed(thing, inVr, less) {
  const name = `${inVr ? "headset" : "desk"}, ${thing.tab}${less ? ", an older yes for less" : ""}`;
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
  await ctx.addInitScript(([me, less]) => { try {
    if (localStorage.getItem("trial:begun")) return;
    localStorage.setItem("trial:begun", "1");
    localStorage.setItem("bitportal:signed-in", JSON.stringify({ pubkey: me, until: 0 }));
    localStorage.setItem("bitportal:fps", "0");
    localStorage.setItem("bitportal:told-prototype", String(Date.now()));
    localStorage.setItem("bitpulse.usage.v1", "off");
    localStorage.setItem("bitpulse.usage.words", "3");
    if (less) localStorage.setItem("trial:less", "true");
  } catch { /* a page with no storage */ } }, [ME, less]);
  const sent = [];
  let panels = 0;
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") { sent.push(m[1]); return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""])); }
    if (m[0] !== "REQ") return;
    for (const f of m.slice(2)) for (const e of [LANTERN, BAG]) if (f.kinds?.includes(e.kind) && (!f.authors || f.authors.includes(e.pubkey))) ws.send(JSON.stringify(["EVENT", m[1], e]));
    ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL && u.pathname === "/vendor/bitlogin/bitlogin-client.js") return route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: STAND_IN });
    if (u.origin === PORTAL && u.pathname === "/trial/nswp-core.js") return route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: readFileSync(CORE) });
    if (u.origin === PORTAL && u.pathname === "/trial/given") return route.fulfill({ status: 200, contentType: "text/plain", body: panels ? "yes" : "no" });
    if (u.origin === SIGN_IN_ORIGIN && u.pathname.startsWith("/connect/panel")) {
      panels++;
      return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: PANEL });
    }
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (u.origin === ICE_FROM) return iceStandIn(route);
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  let windows = 0;
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  ctx.on("page", () => windows++);
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? page.mainFrame();
  const ev = (fn, a) => room().evaluate(fn, a);
  const kept = (key) => page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? "null"), key);
  await page.goto(`${PORTAL}/walk/${inVr ? "?xr=emulate" : ""}`, { timeout: 90000 });
  await until(() => ev(() => window.__bitportalTest?.state?.ready === true), 90000);
  // Only the line itself: a longer one has its rest behind More (src/shared/one-line.ts), and what to do mustn't be there.
  await ev(() => { window.__said = []; window.__bitportalTest.controls.onSay((t) => window.__said.push(t)); });
  const said = () => ev(() => window.__said.slice());
  /** The label a row of this tab has now, by its first words. */
  const labelled = (re) => until(() => ev(([id, src]) => {
    const tab = window.__bitportalTest.controls.view().sections.find((s) => s.label === id);
    return tab?.items.map((i) => i.label).find((l) => new RegExp(src).test(l)) ?? null;
  }, [thing.tab, re.source]), 30000);
  const presenting = () => ev(() => window.__bitportalTest.state.xr === "presenting");
  let press;
  if (inVr) {
    const enter = async () => {
      for (const f of [page.mainFrame(), room()]) for (const b of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) {
        if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
      }
      return false;
    };
    await ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
    await until(enter, 15000);
    check(`${name}: in VR`, await until(presenting, 30000));
  const placeHands = async (at) => {
      await ev((at) => {
        const h = window.__bitportalTest;
        let top = h.console.group;
        while (top.parent) top = top.parent;
        let cam = null;
        top.traverse((o) => { if (!cam && o.isPerspectiveCamera && o.parent && o.parent !== top) cam = o; });
        const rig = cam.parent;
        rig.updateMatrixWorld(true);
        const eyes = cam.getWorldPosition(cam.position.clone());
        const ahead = cam.getWorldDirection(cam.position.clone()).setY(0).normalize();
        const left = h.device.controllers.left;
        const l = rig.worldToLocal(eyes.clone().addScaledVector(ahead, 0.35).setY(eyes.y - 0.18));
        left.position.x = l.x; left.position.y = l.y; left.position.z = l.z;
        left.quaternion.x = 0; left.quaternion.y = 0; left.quaternion.z = Math.SQRT1_2; left.quaternion.w = Math.SQRT1_2;
        if (!at) return;
        const right = h.device.controllers.right;
        // A press on the arm, from out in front of the face it is drawn on, straight at it: since kit 0.153.0 the arch,
        // and the menu opened from it, lie flat on the forearm (its arm-up.ts \`armPlace\`), small, and a ray from the
        // height of the hands grazes them and misses. Anything else (a door, out in the room) is pointed at as before.
        const target = eyes.clone().set(at[0], at[1], at[2]);
        let face = null;
        for (const name of ["nswp-menu-sheet", "nswp-arch"]) {
          let o = null;
          h.console.group.traverse((n) => { if (n.name === name && n.visible) o = n; });
          if (!o || o.getWorldPosition(eyes.clone()).distanceTo(target) > 0.4) continue;
          face = eyes.clone().set(0, 0, 1).applyQuaternion(o.getWorldQuaternion(top.quaternion.clone())).normalize();
          if (face.dot(eyes.clone().sub(target)) < 0) face.negate();
          break;
        }
        const a = rig.worldToLocal(face ? target.clone().addScaledVector(face, 0.3) : eyes.clone().set(eyes.x + 0.15, eyes.y - 0.2, eyes.z));
        const b = rig.worldToLocal(target.clone());
        const v = b.clone().sub(a).normalize();
        const vq = { x: v.y, y: -v.x, z: 0 };
        const w = 1 - v.z;
        const len = Math.hypot(vq.x, vq.y, vq.z, w) || 1;
        right.position.x = a.x; right.position.y = a.y; right.position.z = a.z;
        right.quaternion.x = vq.x / len; right.quaternion.y = vq.y / len; right.quaternion.z = vq.z / len; right.quaternion.w = w / len;
      }, at ?? null);
    };
    // The kit reads a controller once a frame, and a busy machine with software drawing gives a frame every 170 ms to 1 s
    // (the desktop runner's measure, 2026-12-14): a trigger let go 150 ms after it was pulled can fall between two
    // frames and never be seen. So each step waits for frames, not for time: the aim, drawn; the trigger held through two
    // frames; let go, and drawn again. iwer draws the session's frames on the page's own.
    const frames = (n) => ev((n) => new Promise((done) => { const next = (k) => (k ? requestAnimationFrame(() => next(k - 1)) : done(true)); next(n); }), n);
    const pointAndPress = async (at) => {
      await placeHands(at);
      await wait(400);
      await frames(2);
      await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 1));
      await wait(150);
      await frames(2);
      await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 0));
      await frames(2);
      await wait(400);
    };
  const archAt = () => ev(() => {
      let top = window.__bitportalTest.console.group;
      while (top.parent) top = top.parent;
      const arch = top.getObjectByName("nswp-arch");
      let shown = !!arch;
      for (let o = arch; o && shown; o = o.parent) shown = o.visible;
      if (!shown) return null;
      const p = arch.getWorldPosition(arch.position.clone());
      return [p.x, p.y, p.z];
    });
    const menu = () => ev(() => window.__bitportalTest.console.describe());
    /** Pressed once its place stands still (the same place twice, a moment apart): just after a tab is pressed, the sheet
     * can still be settling, and a press there lands nowhere. */
    const pressOnMenu = async (label) => {
      let was = "";
      const at = await until(async () => {
        const got = await ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, label);
        const here = got ? got.map((v) => v.toFixed(3)).join(",") : "";
        const still = got && here === was;
        was = here;
        if (!still) await wait(250);
        return still ? got : null;
      }, 8000);
      if (!at) return false;
      await pointAndPress(at);
      return true;
    };
  
    await placeHands(null);
    for (let tries = 0, up = false; tries < 3 && !up; tries++) {
      let was = "";
      const at = await until(async () => { const got = await archAt(); const here = got ? got.map((v) => v.toFixed(3)).join(",") : ""; const still = got && here === was; was = here; return still ? got : null; }, 8000);
      if (at) await pointAndPress(at);
      up = !!(await until(async () => (await menu()).open, 4000));
    }
    // The wrist's strip shows a few tabs at a time, and the later ones are behind its arrow: since kit 0.184.0 BitAgents
    // stands right after Travel, and Bag is one of them.
    const whereTab = () => ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, thing.tab);
    let arrows = 0;
    while (arrows < 6 && !(await until(whereTab, 2000)) && (await pressOnMenu("tabs-right"))) arrows++;
    await pressOnMenu(thing.tab);
    const onTab = () => ev((l) => { const h = window.__bitportalTest; const at = h.console.section; return h.controls.view().sections.find((x) => x.id === at)?.label === l ? true : null; }, thing.tab);
    check(`${name}: its tab is chosen`, !!(await until(onTab, 5000)), { arrows, section: await ev(() => window.__bitportalTest.console.section ?? null) });
    if (arrows) console.log(`     ${name}: behind the strip's arrow, pressed ${arrows} time(s)`);
    press = async (re) => { const label = await labelled(re); return !!label && (await pressOnMenu(label)); };
  } else {
    const hud = page.locator(".shell-menu");
    const at = async (locator) => {
      const one = locator.first();
      if (!(await until(() => one.isVisible(), 20000))) return false;
      await one.scrollIntoViewIfNeeded().catch(() => {});
      await wait(400);
      const b = await one.boundingBox();
      if (!b) return false;
      await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
      await wait(400);
      return true;
    };
    const open = () => hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
    for (let n = 0; n < 3 && !(await open()); n++) { await at(hud.getByRole("button", { name: /^Menu/ })); await until(open, 8000); }
    const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
    await at(hud.locator('[role="tab"][aria-selected="true"]:visible'));
    for (let n = 0; n < 30 && (await chosen()) !== thing.tab; n++) {
      // A strip being redrawn has no chosen tab for a moment: that is no change, or the next press steps past the one wanted.
      const was = await until(chosen, 5000);
      if (was === thing.tab) break;
      await page.keyboard.press("ArrowRight");
      await until(async () => { const now = await chosen(); return !!now && now !== was; }, 5000);
    }
    check(`${name}: its tab is chosen`, (await chosen()) === thing.tab, await chosen());
    press = (re) => at(hud.getByRole("button", { name: re }));
  }
  if (thing.first) check(`${name}: the thing in the bag, pressed`, await press(thing.first), await said());
  const before = (await said()).length;
  check(`${name}: the row, pressed`, await press(thing.row), await said());
  const asks = async () => (await kept("bitportal:asks")) ?? [];
  const notes = async () => (await kept("trial:signer")) ?? [];
  if (less && inVr) {
    const STEP = /^Step out and allow$/;
    check(`${name}: a button says it steps out, and nothing is let and nobody has left VR yet`, !!(await labelled(STEP)) && !(await asks()).includes(thing.what) && (await presenting()), [await said(), await asks()]);
    check(`${name}: nobody is told to press again`, !(await said()).some((t) => /press (this|it)? ?again/i.test(t)), await said());
    check(`${name}: that button, pressed`, await press(STEP), await said());
  }
  {
    check(`${name}: it may be done now`, await until(async () => (await asks()).includes(thing.what), 15000), [await asks(), await notes(), await said()]);
    if (thing.what === "bag") check(`${name}: and the bag is changed`, await until(() => sent.some((e) => e.kind === core.BAG_KIND && e.pubkey === ME && !e.tags.some((t) => t[0] === "a")), 15000), [sent.map((e) => e.kind), await said()]);
    else check(`${name}: and its row is gone`, await until(() => ev(([id, src]) => !window.__bitportalTest.controls.view().sections.find((s) => s.label === id)?.items.some((i) => new RegExp(src).test(i.label)), [thing.tab, thing.row.source]), 15000), await said());
  }
  const opened = (await notes()).filter((n) => n.startsWith("window"));
  if (less) check(`${name}: BitLogin's window is asked for once`, opened.length === 1 && panels + windows <= 1, { notes: await notes(), panels, windows });
  else check(`${name}: no window of BitLogin's`, opened.length === 0 && windows === 0 && panels === 0, { opened, windows, panels });
  const after = (await said()).slice(before);
  check(`${name}: "Asking" is said, and isn't the last word`, after.some((t) => t.startsWith("Asking ")) && !after.at(-1).startsWith("Asking "), after);
  if (inVr) check(less ? `${name}: out of VR by their own press` : `${name}: still in VR`, (await presenting()) !== less);
  if (less) check(`${name}: the button has gone`, !(await ev(() => window.__bitportalTest.controls.view().sections.some((s) => s.items.some((i) => i.id === "one-button")))));
  check(`${name}: no page errors`, errors.length === 0, errors);
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `no-window-${inVr ? "headset" : "desk"}-${thing.what}${less ? "-less" : ""}.png`) }).catch(() => {});
  await ctx.close();
}

try {
  for (const inVr of [false, true]) {
    if (process.env.ONLY && process.env.ONLY !== (inVr ? "headset" : "desk")) continue;
    for (const thing of THINGS) {
      try { await pressed(thing, inVr, false); } catch (e) { check(`${inVr ? "headset" : "desk"}, ${thing.tab}: the visit ran to its end`, false, String(e).slice(0, 300)); }
    }
    try { await pressed(THINGS[0], inVr, true); } catch (e) { check(`${inVr ? "headset" : "desk"}, an older yes: the visit ran to its end`, false, String(e).slice(0, 300)); }
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${count} failed:\n  ${fail.join("\n  ")}` : `\nall ${count} passed`);
process.exit(fail.length ? 1 : 0);
