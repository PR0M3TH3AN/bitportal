// Agents from inside a world, in a headset (NSWP docs/plans/agents-panel-in-every-worlds-vr.md, way 3; NSWP 1726): a
// world's "BitAgents · opens in your room" takes the visitor through the Airlock (`who=agents`) to BitPortal's own room,
// whose menu comes up on Agents, in VR with no press; "Back to <world>", pressed on the menu's bar with the trigger,
// takes them through the Airlock to the same door, still asking for a headset session.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the Airlock's and the room's own code,
// the kit in it, a real Chrome, every press. Made up: the headset (iwer, installed before the room's code, as
// trials/arrive-in-vr.mjs has it come home from a headset), BitLogin's signer (nobody signed in), the relays (nothing
// to say), and the world: one of BitBlocks' worlds in the starter set, its own manifest vouching for it, with a stand-in
// page whose one button goes where the kit's row goes. The row itself is the kit's from its next release; its link is
// the core's `buildAirlockUrl(..., { who: "agents" })`, written out here, and this checkout's core (0.160.2) doesn't
// read `who=agents`, which the Airlock reads itself until it does. Where the world puts them back where they stood is
// the world's page (`createStay().cameBack`), not this one: this checks that the same door, with the same state on it,
// is what the Airlock is asked for on the way back.
//
//   npm run build && npm run trial -- trials/agents-from-a-world.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = SIGN_IN_ORIGIN;
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const IWER = readFileSync(join(NSWP, "node_modules", "iwer", "build", "iwer.min.js"), "utf8");
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
const WORLD = STARTER.worlds.find((e) => tag(e, "d") === "tour");
if (!WORLD) throw new Error("The starter set has no tour world");
const WORLD_URL = tag(WORLD, "r");
const WORLD_ORIGIN = new URL(WORLD_URL).origin;
const worldsAt = (origin) => STARTER.worlds.filter((e) => { try { return new URL(tag(e, "r")).origin === origin; } catch { return false; } });
const { nip19 } = await import(`${NSWP}/node_modules/nostr-tools/lib/esm/index.js`);
/** The world by its address on Nostr, as its own page names itself to the kit (`naddr`, with its URL). */
const NADDR = nip19.naddrEncode({ kind: WORLD.kind, pubkey: WORLD.pubkey, identifier: tag(WORLD, "d") });
/** The kit's row's link (core `buildAirlockUrl(airlock, { naddr, url }, { who: "agents", immersive: true })`), written out. */
const ROW_LINK = `${PORTAL}/go/#to=${encodeURIComponent(NADDR)}&url=${encodeURIComponent(WORLD_URL)}&who=agents&xr=1`;

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("agents-from-a-world: over six minutes, stopped");
  process.exit(2);
}, 6 * 60 * 1000).unref();

/** BitLogin's hidden signer, stood in: nobody is signed in here. */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
addEventListener("message", (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  say({ t: "state", ...(d.id ? { id: d.id } : {}), unlocked: false, taken: true });
});
say({ t: "ready" });
</script>`;
/** The world, stood in: its one button goes where the kit's "BitAgents · opens in your room" goes. */
const worldPage = `<!doctype html><meta charset="utf-8"><title>stand-in world</title>
<button id="agents" style="position:fixed;left:40px;top:40px;width:320px;height:80px">BitAgents · opens in your room</button>
<script>document.getElementById("agents").addEventListener("click", () => location.assign(${JSON.stringify(ROW_LINK)}));</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 }, reducedMotion: "reduce" });
  // The made-up headset, in the room before its code: come home from a headset (`xr=1`), the room asks on arrival.
  await ctx.addInitScript(`if (location.origin === ${JSON.stringify(PORTAL)} && location.pathname.startsWith("/walk/")) {
${IWER};
window.__xr = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: false });
window.__xr.installRuntime({ forceInstall: true });
}`);
  // Doors straight through, the note seen (the kit's default for a known world): the way back isn't held at a card.
  await ctx.addInitScript((portal) => {
    try {
      if (location.origin === portal && !localStorage.getItem("bitportal:settings")) localStorage.setItem("bitportal:settings", JSON.stringify({ doors: "through", doorsNoted: true }));
    } catch {}
  }, PORTAL);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  const goAsked = [];
  const worldAsked = [];
  const elsewhere = new Set();
  await ctx.route("**/*", (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL) {
      if (url.pathname.startsWith("/go/") && req.resourceType() === "document") goAsked.push(url.href);
      return portal(route, url.pathname);
    }
    if (url.origin === SIGN_IN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: url.pathname === "/signer/" ? signerPage : "<!doctype html>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === WORLD_ORIGIN) {
      const worlds = worldsAt(url.origin);
      if (url.pathname === "/.well-known/nswp.json") {
        const publishers = {};
        for (const e of worlds) (publishers[e.pubkey] ??= { worlds: [] }).worlds.push(tag(e, "d"));
        const manifest = { schema: "nswp/manifest/0.3", listing: "allow", publishers, worlds: Object.fromEntries(worlds.map((e) => [tag(e, "d"), { entry: { url: tag(e, "r"), modes: ["inline-3d", "immersive-vr"] }, entry_points: [], capabilities: [] }])), relays: [] };
        return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(manifest) });
      }
      if (req.resourceType() === "document") {
        worldAsked.push({ url: req.url(), top: req.frame() === req.frame().page().mainFrame() });
        return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: worldPage });
      }
      return route.fulfill({ status: 404, body: "" });
    }
    elsewhere.add(url.origin);
    return route.abort();
  });

  const page = await ctx.newPage();
  // Where each page went, fragment and all (a route never sees the fragment), the whole page's and its frames' alike:
  // under BitPortal's shell the Airlock and the room are in its frame.
  const went = [];
  page.on("framenavigated", (f) => went.push(f.url()));
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const room = () => page.frames().find((f) => { try { const u = new URL(f.url()); return u.origin === PORTAL && u.pathname.startsWith("/walk/"); } catch { return false; } }) ?? null;
  const ev = async (fn, a) => { const r = room(); if (!r) throw new Error("no room"); return r.evaluate(fn, a); };
  const presenting = () => ev(() => window.__bitportalTest.state.xr === "presenting");

  // ---- In the world: its Agents row, a real press.
  await page.goto(WORLD_URL, { timeout: 60000 });
  const row = page.locator("#agents");
  const box = await row.boundingBox();
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  check("the world's Agents row, pressed: the Airlock is asked, with who=agents and the headset on the link", await until(() => (went.some((u) => u.startsWith(`${PORTAL}/go/#`) && u.includes("who=agents") && u.includes("xr=1")) ? true : null), 30000), went);

  // ---- The room, its menu on Agents, in VR with no press.
  const made = await until(() => ev(() => window.__bitportalTest?.state?.ready === true), 90000);
  check("on to BitPortal's own room", !!made && !!room(), page.frames().map((f) => f.url()));
  await ev(() => { window.__bitportalTest.device = window.__xr; });
  check("in VR at once, with no press: come home from a headset", await until(presenting, 30000), await ev(() => window.__bitportalTest.state.xr).catch(() => null));
  check("the Airlock kept the world's door for the way back", await until(() => ev(() => window.__bitportalTest.state.whoDoor ?? null), 10000) === new URL(WORLD_URL).host, await ev(() => window.__bitportalTest.state.whoDoor ?? null));
  const menu = () => ev(() => window.__bitportalTest.console.describe());

  /** The made-up hands (trials/arrive-in-vr.mjs's): the left palm up before the eyes; the right pointed at a place. */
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
  const pressOnMenu = async (label) => {
    let was = "";
    const at = await until(async () => {
      const here = await ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, label);
      const key = here ? here.map((v) => v.toFixed(3)).join(",") : "";
      const still = !!here && key === was;
      was = key;
      return still ? here : null;
    }, 8000);
    if (!at) return false;
    await pointAndPress(at);
    return true;
  };

  // The left palm up shows the menu where it is: on Agents, as they came for, with nothing pressed.
  await placeHands(null);
  const onAgents = await until(async () => { const m = await menu(); return m.open && m.section === "agents" ? m : null; }, 20000);
  check("the room's menu is up on Agents, with nothing pressed", !!onAgents, await menu());
  check("Agents says what it is for, for nobody signed in", /Sign in to see the Claude Code and Codex sessions on your computers/.test(onAgents?.note ?? ""), onAgents);

  // ---- Back to the world: the bar's key, pointed at and pressed with the trigger.
  const host = new URL(WORLD_URL).host;
  const key = await until(async () => {
    for (const k of [`bar:Back to ${host}`, "bar:Back"]) if (await ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, k)) return k;
    return null;
  }, 15000);
  check(`"Back to ${host}" is on the menu's bar`, !!key, await menu());
  const goBefore = went.length;
  const worldBefore = worldAsked.length;
  if (key) await pressOnMenu(key).catch(() => false);
  // Checked in the chamber, in VR (src/walk/main.ts, `goBack`; trials/back-keeps-vr.mjs has the whole of it), so no
  // Airlock page is opened: the world's own arrival says where they came from.
  const back = await until(() => went.slice(goBefore).find((u) => u.startsWith(WORLD_ORIGIN) && u.includes("nswp=")) ?? null, 30000);
  const said = (() => { try { return JSON.parse(Buffer.from(new URLSearchParams(new URL(back).hash.slice(1)).get("nswp"), "base64url").toString("utf8")); } catch { return null; } })();
  check("pressed: back to the same world with no Airlock page in between, still asking for a headset", said?.immersive === true && !went.slice(goBefore).some((u) => u.startsWith(`${PORTAL}/go/`)), { back, said, went: went.slice(goBefore) });
  check("and on to the world", await until(() => (worldAsked.slice(worldBefore).some((w) => w.url.startsWith(WORLD_URL.split("#")[0])) ? true : null), 30000), worldAsked.slice(worldBefore));

  check("no page errors", errors.length === 0, errors);
  check("nothing was asked of anywhere else", elsewhere.size === 0, [...elsewhere]);
  await ctx.close();
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
