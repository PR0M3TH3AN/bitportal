// The Airlock drawn in a headset for a world's own doors (docs/plans/airlock-in-vr.md, step 4; src/go/vr.ts). A world
// sends a visitor in a headset to `/go/` as a page; there, in the made-up headset, in BitBrowser (stood in:
// `window.nswp`), every press a real one (Launch, Look around on this screen, and the trigger pointed at the card):
//   - `/go/` from a headset offers Launch; pressed, the chamber's card stands there, with where the door leads and
//     the real address whole, and nothing of the flat Airlock is decided underneath;
//   - Back on the card goes back to the world they came from;
//   - Go: the world is asked for while the session is still presenting, at an arrival address that says it comes
//     from a headset, by the page's own move (BitBrowser carries it), never by BitBrowser's own Airlock;
//   - one Back from the world leads to the world they came from, never to `/go/`, which would send them on again; and
//     so does BitBrowser's Go back while the world is still on its way (stood in: Chrome's own Stop);
//   - a known world goes straight through, with only Stop;
//   - "Look around on this screen" instead: the flat Airlock, as it always was;
//   - from a desk (no `xr=1`), `/go/` loads none of the headset's scene;
//   - a broken door, and one waiting for this copy's block list: a card that says why, with only Back.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit in it, a real Chrome, every
// press. Made up: the relays (nothing to say), the world's site (its own manifest vouching for the starter set's
// announcement, and a page), the headset (iwer). Stand-ins: BitBrowser (`window.nswp`), where a controller points.
//
//   npm run build && npm run trial -- trials/airlock-vr-go.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.AIRLOCK_VR_DIST ?? join(HERE, "..", "dist");
if (!existsSync(join(DIST, "go", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
/** The starter set's worlds, by their site: what each site's own manifest says of its publisher. */
const worldsAt = (origin) => STARTER.worlds.filter((e) => { try { return new URL(tag(e, "r")).origin === origin; } catch { return false; } });
/** A door to try: one of BitBlocks' worlds, made for a headset. */
const TRY = ["tour", "nswp-reference-world-b", "nswp-reference-world-a", "observatory", "library", "workshop"];

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("airlock-vr-go: over fourteen minutes, stopped: something waited with no end");
  process.exit(2);
}, 14 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  // BitBrowser, stood in: it puts `window.nswp` in every page. Its own Airlock (`navigate`) is never to be used by a
  // door the chamber cleared: a call is kept, and is a failure.
  await ctx.addInitScript(() => {
    window.nswp = { navigate: (to) => { (window.__navigated ??= []).push(String(to)); } };
  });
  // A visitor who saved these doors, so they stand on the room's walls (as trials/every-door-alike.mjs has them).
  const saved = STARTER.worlds.filter((e) => TRY.includes(tag(e, "d"))).map((event, slot) => ({ id: `${event.kind}:${event.pubkey}:${tag(event, "d")}`, event, savedAt: 1, slot }));
  // "Ask at each door" (the kit's one rule since 0.148.0, `atTheDoor`): the card at every door, as these checks are of the
  // card itself. Without it a door shows the card once, then goes straight through (trials/vr-doors-setting.mjs has that).
  await ctx.addInitScript(() => { try { if (location.origin === "https://portal.bitblocks.network" && !localStorage.getItem("bitportal:settings")) localStorage.setItem("bitportal:settings", JSON.stringify({ doors: "ask" })); } catch {} });
  await ctx.addInitScript((saved) => { try { if (location.origin === "https://portal.bitblocks.network" && !localStorage.getItem("bitportal:saved")) localStorage.setItem("bitportal:saved", saved); } catch {} }, JSON.stringify(saved));
  // How the room stands at the moment it moves (its test aid's `state.moved`, set just before the page is moved):
  // presenting still, or not, where to, and what the chamber's card shows. Said by the page itself as it happens.
  const reports = [];
  await ctx.exposeFunction("__trialSaw", (r) => void reports.push(r));
  // The relays answer every ask with nothing (EOSE), until `relaysQuiet`: then none answers at all.
  let relaysQuiet = false;
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] === "REQ" && !relaysQuiet) ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  /** Every page of the Airlock asked for, every world page asked for, and the world's answer held until let go. */
  const goAsked = [];
  const worldAsked = [];
  let holdWorld = false;
  await ctx.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL) {
      if (url.pathname.startsWith("/go/") && req.resourceType() === "document") goAsked.push(url.href);
      return portal(route, url.pathname);
    }
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    const worlds = worldsAt(url.origin);
    if (worlds.length && url.pathname === "/.well-known/nswp.json") {
      const publishers = {};
      for (const e of worlds) (publishers[e.pubkey] ??= { worlds: [] }).worlds.push(tag(e, "d"));
      const manifest = { schema: "nswp/manifest/0.3", listing: "allow", publishers, worlds: Object.fromEntries(worlds.map((e) => [tag(e, "d"), { entry: { url: tag(e, "r"), modes: ["inline-3d", "immersive-vr"] }, entry_points: [], capabilities: [] }])), relays: [] };
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(manifest) });
    }
    if (worlds.length && req.resourceType() === "document") {
      worldAsked.push({ url: req.url(), top: req.frame() === req.frame().page().mainFrame() });
      // Held: this one world page never answers, until the page stops asking.
      if (holdWorld) { holdWorld = false; return; }
      return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in world</title><h1>A stand-in world</h1>" });
    }
    if (worlds.length) return route.fulfill({ status: 404, body: "" });
    return route.abort();
  });

  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const scripts = [];
  page.on("request", (r) => { if (r.resourceType() === "script") scripts.push(r.url()); });
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  /** Back to the kit's default (doors straight through, the note already seen): set at the portal's own address. */
  const doorsThrough = async () => {
    await page.goto(`${PORTAL}/version.json`, { timeout: 60000 });
    await page.evaluate(() => localStorage.setItem("bitportal:settings", JSON.stringify({ ...JSON.parse(localStorage.getItem("bitportal:settings") ?? "{}"), doors: "through", doorsNoted: true })));
  };
  const ev = (fn, a) => page.evaluate(fn, a);
  const core = await import(join(HERE, "..", "vendor", "nswp", "nswp-core.js"));

  const world = TRY.map((d) => STARTER.worlds.find((e) => tag(e, "d") === d)).find(Boolean);
  const address = new URL(tag(world, "r")).href;
  /** The Airlock, as a world's door in a headset sends a visitor to it. */
  // Named as a world's door names it: its announcement, and its address.
  const naddr = core.encodeNaddr({ kind: world.kind, pubkey: world.pubkey, identifier: tag(world, "d"), relays: [] });
  const airlockFromHeadset = core.buildAirlockUrl(`${PORTAL}/go/?xr=emulate`, { naddr, url: address }, { immersive: true });
  const card = () => ev(() => window.__bitportalTest?.card?.read() ?? null);
  /** A real press on what the kit's offer puts up. */
  const pressOffer = async (sel) => {
    const b = page.locator(sel);
    if (!(await until(() => b.isVisible(), 30000))) return false;
    const box = await b.boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    return true;
  };
  /** From the world's page, by its door: the Airlock, Launch, presenting. */
  const intoGo = async () => {
    await page.goto(address, { timeout: 60000 });
    await page.goto(airlockFromHeadset, { timeout: 60000 });
    const launched = await pressOffer("#nswp-enter-vr");
    return launched && !!(await until(() => ev(() => window.__bitportalTest?.state?.xr === "presenting"), 30000));
  };
  /** Both controllers just below the eyes, pointed at a place; then the right hand's trigger. */
  const pointAndPress = async (at) => {
    await ev((at) => {
      const h = window.__bitportalTest;
      const { rig, camera: cam } = h.view;
      rig.updateMatrixWorld(true);
      const eyes = cam.getWorldPosition(cam.position.clone());
      for (const [side, dx] of [["left", -0.12], ["right", 0.12]]) {
        const a = rig.worldToLocal(eyes.clone().set(eyes.x + dx, eyes.y - 0.2, eyes.z));
        const b = rig.worldToLocal(eyes.clone().set(at[0], at[1], at[2]));
        const v = b.clone().sub(a).normalize();
        const vq = { x: v.y, y: -v.x, z: 0 };
        const w = 1 - v.z;
        const len = Math.hypot(vq.x, vq.y, vq.z, w) || 1;
        const ctl = h.device.controllers[side];
        ctl.position.x = a.x; ctl.position.y = a.y; ctl.position.z = a.z;
        ctl.quaternion.x = vq.x / len; ctl.quaternion.y = vq.y / len; ctl.quaternion.z = vq.z / len; ctl.quaternion.w = w / len;
      }
    }, at);
    await wait(400);
    await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 1));
    await wait(150);
    await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 0)).catch(() => {});
    await wait(300);
  };
  const pressCard = async (target) => {
    await until(async () => { const c = await card(); return c && c.asking && !c.guarded; }, 15000);
    const at = await ev((t) => window.__bitportalTest.card.whereIs(t), target);
    if (!at) return false;
    // A press that moves the page ends this one: not waited on past the move.
    await pointAndPress(at).catch(() => {});
    return true;
  };
  /** Have the page say how it stood the moment it moved (`state.moved`), from now on. */
  const watchMove = () => ev(() => {
    const s = window.__bitportalTest.state;
    let moved = s.moved;
    Object.defineProperty(s, "moved", { configurable: true, get: () => moved, set: (v) => { moved = v; window.__trialSaw({ xr: s.xr, moved: v, card: window.__bitportalTest.card.read(), navigated: window.__navigated ?? [] }); } });
  });
  const leftFor = async (n, at, ms = 30000) => {
    const asked = await until(() => worldAsked.length > n, ms);
    return asked ? await until(() => (reports.length > at ? reports.at(-1) : null), 10000) : null;
  };
  const arrivalSaid = (to) => { try { return JSON.parse(Buffer.from(new URLSearchParams(new URL(to).hash.slice(1)).get("nswp") ?? "", "base64url").toString("utf8")); } catch { return null; } };
  // The flat Airlock's own cards, as it draws them: not its landing, which is hidden.
  const flatCard = () => page.locator("#main section.card:not(#landing)").count();

  // ---- From a desk: none of the headset's scene.
  scripts.length = 0;
  await page.goto(core.buildAirlockUrl(`${PORTAL}/go/`, { naddr, url: address }, {}), { timeout: 60000 });
  await until(async () => (await flatCard()) > 0, 30000);
  check("from a desk: the flat Airlock, and no headset scene loaded", (await flatCard()) > 0 && !scripts.some((u) => /\/chunks\/vr-/.test(u)), scripts.filter((u) => /chunks/.test(u)).map((u) => u.split("/").pop()));
  await ev(() => localStorage.clear());

  // ---- A first crossing from a world's door, in the headset.
  check("from a headset: Launch is offered, and pressed, the page is presenting", await intoGo(), null);
  const first = await until(async () => { const c = await card(); return c && c.title ? c : null; }, 30000);
  check("the chamber's card: where the door leads, the real address whole, Back, and Go naming the whole host", !!first && first.address === address && first.title === tag(world, "title") && first.buttons.map((b) => b.id).join() === "back,go" && first.buttons[1].label === `Go to ${new URL(address).host}`, first && { title: first.title, address: first.address, buttons: first.buttons });
  check("the flat Airlock decides nothing underneath meanwhile, and no world is asked for", (await flatCard()) === 0 && worldAsked.length === 1, { flat: await flatCard(), worldAsked });

  // ---- Back: to the world they came from.
  const before = worldAsked.length;
  const backPressed = await pressCard("button:back");
  const backAt = await until(() => (new URL(page.url()).origin === new URL(address).origin ? page.url() : null), 20000);
  check("Back: to the world they came from", backPressed && !!backAt, { url: page.url(), asked: worldAsked.slice(before) });

  // ---- Go: moves while presenting, carried, never by BitBrowser's own Airlock.
  check("the door again: presenting", await intoGo(), null);
  await until(async () => { const c = await card(); return c && c.title ? c : null; }, 30000);
  await watchMove();
  const n1 = worldAsked.length;
  const r1 = reports.length;
  const goPressed = await pressCard("button:go");
  const went = await leftFor(n1, r1);
  const said = went?.moved?.to ? arrivalSaid(went.moved.to) : null;
  check("Go: the page moves to the world while still presenting", goPressed && went?.xr === "presenting" && went?.moved?.presenting === true && went?.moved?.carried === true, went);
  check("to its arrival address, told it comes from a headset, never by BitBrowser's own Airlock", !!said && said.immersive === true && new URL(went.moved.to).origin === new URL(address).origin && went.navigated.length === 0, { said: said && { immersive: said.immersive }, navigated: went?.navigated });
  await page.waitForURL((u) => u.origin === new URL(address).origin, { timeout: 30000 }).catch(() => {});
  /** One Back, as the browser's own: where it leads, and whether the Airlock was on the way. */
  const oneBack = async () => {
    const from = page.url(), asked = goAsked.length;
    await ev(() => { history.back(); }).catch(() => {});
    await until(() => page.url() !== from, 15000);
    await wait(3000);
    return { from: from.replace(/#.*/, "#…"), to: page.url(), go: goAsked.length - asked };
  };
  const cameFrom = (b) => b.to === address && b.go === 0;
  const back1 = await oneBack();
  check("one Back from the world: the world they came from, not the Airlock", new URL(back1.from).origin === new URL(address).origin && cameFrom(back1), back1);

  // ---- A known world: straight through, with only Stop. The doors set straight through again (the kit's default), as
  // a visitor who never turned "Ask at each door" on has them.
  await doorsThrough();
  // The tunnel can clear a familiar door before the first poll after Launch.
  // Capture the XR state and Stop card at navigation, before the next page takes over.
  await page.goto(address, { timeout: 60000 });
  await page.goto(airlockFromHeadset, { timeout: 60000 });
  await page.locator("#nswp-enter-vr").waitFor({ state: "visible", timeout: 30000 });
  await watchMove();
  const n2 = worldAsked.length;
  const r2 = reports.length;
  const launchedAgain = await pressOffer("#nswp-enter-vr");
  const straight = await leftFor(n2, r2);
  check("again, a known world: presenting", launchedAgain && straight?.xr === "presenting", straight);
  check("a known world goes straight through: no card, only Stop, while presenting", straight?.moved?.presenting === true && straight?.card?.stop === "Stop" && !straight?.card?.title, straight);
  await page.waitForURL((u) => u.origin === new URL(address).origin, { timeout: 30000 }).catch(() => {});
  const back2 = await oneBack();
  check("the same after a known world, gone straight through to", new URL(back2.from).origin === new URL(address).origin && cameFrom(back2), back2);

  // ---- Stopped while the world is still on its way (BitBrowser's Go back): the world they came from.
  await page.goto(address, { timeout: 60000 });
  await page.goto(airlockFromHeadset, { timeout: 60000 });
  await page.locator("#nswp-enter-vr").waitFor({ state: "visible", timeout: 30000 });
  await watchMove();
  const n3 = worldAsked.length, r3 = reports.length, g3 = goAsked.length;
  holdWorld = true;
  const launchedThird = await pressOffer("#nswp-enter-vr");
  const onItsWay = await leftFor(n3, r3);
  const waiting = page.url();
  // The browser's own Stop: while the move is pending, nothing run in the page from here is answered, `window.stop()` neither.
  await (await ctx.newCDPSession(page)).send("Page.stopLoading");
  await until(() => page.url() === address, 15000);
  await wait(3000);
  check("stopped while the world is on its way: the world they came from, and they stay there", launchedThird && !!onItsWay && !holdWorld && waiting.startsWith(`${PORTAL}/go/`) && page.url() === address && goAsked.length === g3, { waiting: waiting.replace(/#.*/, "#…"), to: page.url(), go: goAsked.length - g3 });
  holdWorld = false;

  // ---- "Look around on this screen": the flat Airlock, as it always was (a first visit again, so it asks).
  await page.goto(`${PORTAL}/go/`, { timeout: 60000 });
  await ev(() => localStorage.clear());
  await page.goto(address, { timeout: 60000 });
  await page.goto(airlockFromHeadset, { timeout: 60000 });
  const stayed = await pressOffer("#nswp-enter-flat");
  await until(async () => (await flatCard()) > 0, 30000);
  check("Look around on this screen: the flat Airlock, with its card", stayed && (await flatCard()) > 0 && (await ev(() => window.__bitportalTest.state.xr)) !== "presenting", { stayed, flat: await flatCard(), url: page.url(), state: await ev(() => JSON.stringify(window.__bitportalTest?.state)).catch((e) => String(e)), main: (await page.locator("#main").innerText().catch(() => "")).slice(0, 300), offer: await page.locator("#nswp-enter").isVisible().catch(() => null) });

  // ---- A door that goes nowhere, and a site that hasn't adopted the protocol: said on the card, never a flat dead end.
  const intoGoFor = async (url) => {
    await page.goto(address, { timeout: 60000 });
    await page.goto(core.buildAirlockUrl(`${PORTAL}/go/?xr=emulate`, { url }, { immersive: true }), { timeout: 60000 });
    const launched = await pressOffer("#nswp-enter-vr");
    return launched && !!(await until(() => ev(() => window.__bitportalTest?.state?.xr === "presenting"), 30000));
  };
  check("a broken door (a plain http address): presenting", await intoGoFor("http://plain.example/"), null);
  const broken = await until(async () => { const c = await card(); return c && c.title ? c : null; }, 30000);
  check("its card says the door is blocked and why, with only Back, and no flat page", broken?.title === "This door is blocked" && broken.buttons.map((b) => b.id).join() === "back" && broken.lines.some((l) => l.text.startsWith("Reason: ")) && (await flatCard()) === 0, broken && { title: broken.title, lines: broken.lines.map((l) => l.text), buttons: broken.buttons.map((b) => b.id), flat: await flatCard() });
  const brokenBack = await pressCard("button:back");
  check("its Back: to the world they came from", brokenBack && !!(await until(() => (new URL(page.url()).origin === new URL(address).origin ? page.url() : null), 20000)), page.url());
  // A site nobody lists, with no relay answering: it waits for this copy's block list, as on `/go/` (a site that hasn't
  // adopted the protocol is past that list, and is the unit tests': vr-airlock.test.ts).
  // Since BitFeed 0.8.0 two relays that answer with nothing make a list known empty, which is read: here none answers,
  // and what this copy kept of lists known empty before is gone.
  relaysQuiet = true;
  await page.goto(`${PORTAL}/version.json`, { timeout: 60000 });
  await page.evaluate(() => localStorage.removeItem("bitportal:access-known-empty"));
  check("a site nobody lists, with the block list unread: presenting", await intoGoFor("https://plain.example/"), null);
  const held = await until(async () => { const c = await card(); return c && c.title ? c : null; }, 30000);
  check("its card says it waits for this copy's block list, with only Back, and no flat page", held?.title === "Waiting for this copy's block list" && held.buttons.map((b) => b.id).join() === "back" && held.lines.at(-1)?.text === "Reason: block_list_unread" && (await flatCard()) === 0, held && { title: held.title, lines: held.lines.map((l) => l.text), buttons: held.buttons.map((b) => b.id) });

  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(fail.length ? `${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `all ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
