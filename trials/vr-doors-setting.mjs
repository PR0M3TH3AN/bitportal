// "Ask at each door" in the room's headset menu, by the kit's one rule for every Airlock (`atTheDoor`, protocol/02-doors.md,
// "Doors straight through"). In the made-up headset, every press a real one (the left hand's Y brings the menu up;
// the trigger, pointed, presses its tab, its row, the door and the card):
//   - the row is there in a headset, in the kit's own words, off;
//   - pressed, it is on: kept as the lobby keeps it, and a door that checks out stops at the card;
//   - off again: the first door that checks out shows the card once, with the kit's note, and the note is kept as seen;
//   - and the next goes straight through, with no card.
//
// What is real: this checkout's build (trials/served.mjs), the kit, a real Chrome, every press. Made up: the relays,
// the doors the visitor saved, a place they have been before (the Airlock's own note of it), the headset (iwer).
//
//   npm run build && npm run trial -- trials/vr-doors-setting.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.AIRLOCK_VR_DIST ?? join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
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
  console.error("vr-doors-setting: over fourteen minutes, stopped: something waited with no end");
  process.exit(2);
}, 14 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  // BitBrowser, stood in: it puts `window.nswp` in every page. Its own Airlock (`navigate`) is never to be used by a
  // door the chamber cleared: a call is kept, and is a failure.
  await ctx.addInitScript(() => {
    window.nswp = { navigate: (to) => { (window.__navigated ??= []).push(String(to)); } };
  });
  // A visitor who saved these doors, so they stand on the room's walls (as trials/every-door-alike.mjs has them).
  const saved = STARTER.worlds.filter((e) => TRY.includes(tag(e, "d"))).map((event, slot) => ({ id: `${event.kind}:${event.pubkey}:${tag(event, "d")}`, event, savedAt: 1, slot }));
  await ctx.addInitScript((saved) => { try { if (location.origin === "https://portal.bitblocks.network" && !localStorage.getItem("bitportal:saved")) localStorage.setItem("bitportal:saved", saved); } catch {} }, JSON.stringify(saved));
  // How the room stands at the moment it moves (its test aid's `state.moved`, set just before the page is moved):
  // presenting still, or not, where to, and what the chamber's card shows. Said by the page itself as it happens.
  const reports = [];
  await ctx.exposeFunction("__trialSaw", (r) => void reports.push(r));
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  /** Every page of the Airlock asked for, every world page asked for, and the world's answer held until let go. */
  const goAsked = [];
  const worldAsked = [];
  await ctx.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL) {
      if (url.pathname.startsWith("/go/") && req.resourceType() === "document") goAsked.push(url.href);
      return portal(route, url.pathname);
    }
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === "https://login.bitportal.network") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    const worlds = worldsAt(url.origin);
    if (worlds.length && url.pathname === "/.well-known/nswp.json") {
      const publishers = {};
      for (const e of worlds) (publishers[e.pubkey] ??= { worlds: [] }).worlds.push(tag(e, "d"));
      const manifest = { schema: "nswp/manifest/0.3", listing: "allow", publishers, worlds: Object.fromEntries(worlds.map((e) => [tag(e, "d"), { entry: { url: tag(e, "r"), modes: ["inline-3d", "immersive-vr"] }, entry_points: [], capabilities: [] }])), relays: [] };
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(manifest) });
    }
    if (worlds.length && req.resourceType() === "document") {
      worldAsked.push({ url: req.url(), top: req.frame() === req.frame().page().mainFrame() });
      return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in world</title><h1>A stand-in world</h1>" });
    }
    if (worlds.length) return route.fulfill({ status: 404, body: "" });
    return route.abort();
  });

  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = async (fn, a) => (await until(() => room(), 15000)).evaluate(fn, a);

  /** The room, in the made-up headset, presenting: by a real press on Enter VR. */
  const intoVr = async (address) => {
    await page.goto(address, { timeout: 120000 });
    await until(() => ev(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.doors().length > 0), 90000);
    const pressEnter = async () => {
      for (const f of page.frames()) {
        for (const b of [f.getByRole("button", { name: /Enter VR/ }).first(), f.locator("#nswp-enter-vr")]) {
          if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
        }
      }
      return false;
    };
    await until(() => pressEnter(), 15000);
    return !!(await until(() => ev(() => window.__bitportalTest.state.xr === "presenting"), 30000));
  };
  /** Both controllers just below the eyes, pointed at a place in the world; then the right hand's trigger. */
  const pointAndPress = async (at) => {
    await ev((at) => {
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
    await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 0));
    await wait(300);
  };
  /** Stand 1.6 m in front of the door, facing it, and press it. */
  const pressDoor = async (door) => {
    const [x, , z] = door.position;
    const len = Math.hypot(x, z) || 1;
    const sx = x - (x / len) * 1.6;
    const sz = z - (z / len) * 1.6;
    await ev(([sx, sz, a]) => { window.__bitportalTest.teleport(sx, sz); window.__bitportalTest.face(a); }, [sx, sz, (Math.atan2(-(x - sx), -(z - sz)) * 180) / Math.PI]);
    await wait(700);
    await pointAndPress([x, 1.3, z]);
  };
  const card = () => ev(() => window.__bitportalTest.card.read());
  /** A button on the card, pressed with the trigger once the card's guard has let go. */
  const pressCard = async (target) => {
    await until(async () => { const c = await card(); return c && c.asking && !c.guarded; }, 10000);
    const at = await ev((t) => window.__bitportalTest.card.whereIs(t), target);
    if (!at) return false;
    await pointAndPress(at);
    return true;
  };
  /** Have the room say how it stands the moment it moves, from now on (until its page goes). */
  const watchMove = () => ev(() => {
    const t = window.__bitportalTest;
    let moved = t.state.moved;
    Object.defineProperty(t.state, "moved", {
      configurable: true,
      get: () => moved,
      set: (v) => {
        moved = v;
        window.__trialSaw({ xr: t.state.xr, moved: v, card: t.card.read(), navigated: window.__navigated ?? [] });
      },
    });
  });
  /** The room's report as it moved, once a world page has been asked for after `n` were. */
  const leftFor = async (n, at, ms = 30000) => {
    const asked = await until(() => worldAsked.length > n, ms);
    return asked ? await until(() => (reports.length > at ? reports.at(-1) : null), 10000) : null;
  };
  const arrivalSaid = (to) => { try { return JSON.parse(Buffer.from(new URLSearchParams(new URL(to).hash.slice(1)).get("nswp") ?? "", "base64url").toString("utf8")); } catch { return null; } };

  // ---- Into the room, presenting.
  check("Enter VR, by a real press: presenting in the made-up headset", await intoVr(`${PORTAL}/walk/?xr=emulate`), null);
  const doors = await ev(() => window.__bitportalTest.doors());
  const idOf = (e) => `${e.kind}:${e.pubkey}:${tag(e, "d")}`;
  const door = TRY.map((d) => STARTER.worlds.find((e) => tag(e, "d") === d)).filter(Boolean).map((e) => doors.find((x) => x.id === idOf(e))).find(Boolean);
  const world = door && STARTER.worlds.find((e) => idOf(e) === door.id);
  check("a door to one of BitBlocks' worlds is on the room's walls", !!door && !!world, doors.map((d) => d.id));
  // A place they have been: the Airlock's own note that it saw this site's publisher there.
  await ev(([origin, pubkey]) => localStorage.setItem("bitportal:publisher-pins", JSON.stringify({ [origin]: pubkey })), [new URL(tag(world, "r")).origin, world.pubkey]);

  const LABEL = "Ask at each door";
  const NOTE = "Doors that check out now take you straight through. To see this card at every door, turn on Ask at each door.";
  const menu = () => ev(() => window.__bitportalTest.console.describe());
  const kept = () => ev(() => JSON.parse(localStorage.getItem("bitportal:settings") ?? "{}"));
  const setting = async () => (await kept()).doors ?? "through";
  /** The menu up, or away, by the left hand's Y: a real press of the made-up controller. */
  const pressY = async () => {
    await ev(() => window.__bitportalTest.device.controllers.left.updateButtonValue("y-button", 1));
    await wait(150);
    await ev(() => window.__bitportalTest.device.controllers.left.updateButtonValue("y-button", 0));
  };
  const menuUp = async () => (await pressY(), !!(await until(async () => (await menu()).open, 8000)));
  const menuAway = async () => (await pressY(), !!(await until(async () => !(await menu()).open, 8000)));
  /** A thing on the menu with these words, pointed at and pressed with the trigger. */
  const pressOnMenu = async (label) => {
    const at = await until(() => ev((l) => window.__bitportalTest.console.sheet?.whereIs(l) ?? null, label), 8000);
    if (!at) return false;
    await pointAndPress(at);
    return true;
  };
  /** The door pressed, and the card it brings, if it brings one. */
  const cardAtDoor = async () => {
    await pressDoor(door);
    return until(async () => { const c = await card(); return c && c.title ? c : null; }, 30000);
  };
  const back = async () => {
    await pressCard("button:back");
    await until(() => ev(() => window.__bitportalTest.crossing() === "none"), 15000);
  };

  check("the menu comes up at the left hand's Y", await menuUp(), await menu());
  check("its Travel tab, pressed", (await pressOnMenu("Travel")) && !!(await until(async () => (await menu()).section === "travel", 8000)), await menu());
  const before = await menu();
  check("Ask at each door, the kit's own words, is a row there, in a headset", before.buttons.some((b) => b.includes(LABEL)), before.buttons);
  check("and it starts off: a door that checks out goes straight through", (await setting()) === "through", await kept());
  check("pressed: on, kept as the lobby keeps it", (await pressOnMenu(LABEL)) && (await until(async () => (await setting()) === "ask", 8000)), await kept());
  check("the menu goes at the left hand's Y again", await menuAway(), await menu());

  // ---- With it on: the whole card, no note and no countdown.
  const asked = await cardAtDoor();
  check("with Ask at each door on, a door that checks out stops at the card", !!asked && asked.title === tag(world, "title") && !asked.countdown && !(asked.lines ?? []).some((l) => (l.text ?? l) === NOTE), asked && { title: asked.title, countdown: asked.countdown, lines: asked.lines });
  await back();

  // ---- Off again, and nothing noted yet: the first door that checks out shows the card once, with the kit's note.
  await menuUp();
  await pressOnMenu("Travel");
  check("pressed again: off", (await pressOnMenu(LABEL)) && (await until(async () => (await setting()) === "through", 8000)), await kept());
  await menuAway();
  const first = await cardAtDoor();
  check("then the first door that checks out shows the card once, with the kit's note on it", !!first && (first.lines ?? []).some((l) => (l.text ?? l) === NOTE), first && first.lines);
  check("and the note is kept as seen", (await kept()).doorsNoted === true, await kept());
  await back();

  // ---- After the note: straight through, no card.
  const n = worldAsked.length;
  await pressDoor(door);
  const went = await until(() => worldAsked.length > n, 30000);
  // Gone through, the room's page has left: no card is what that is.
  const carded = await card().catch(() => null);
  check("and the next goes straight through, with no card", !!went && !(carded && carded.title && carded.asking), { went, card: carded && { title: carded.title, asking: carded.asking } });

  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
