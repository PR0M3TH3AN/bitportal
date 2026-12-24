// "Ask at each door" in the room's headset menu, by the kit's one rule for every Airlock (`atTheDoor`, protocol/02-doors.md,
// "Doors straight through"). In the made-up headset, every press a real one (the left palm turned up shows the menu's
// arch on its wrist, and the right trigger, pointed, presses the arch, its tab, its row, the door and the card; the
// palm turned down puts the menu away: kit 0.149.0, where the Y button no longer brings it). The hands are placed from
// the camera's world position, never the head's (iwer's camera sits 3.15 cm off the head):
//   - the row is there in a headset, in the kit's own words, off;
//   - pressed, it is on: kept as the lobby keeps it, and a door that checks out stops at the card;
//   - off again: the first door that checks out shows the card once, with the kit's note, and the note is kept as seen;
//   - and the next goes straight through, with no card;
//   - the wrist's Doors has the door they stand at, its details open, and a row to the panel with every door.
//
// What is real: this checkout's build (trials/served.mjs), the kit, a real Chrome, every press. Made up: the relays,
// the doors the visitor saved, a place they have been before (the Airlock's own note of it), the headset (iwer).
//
//   npm run build && npm run trial -- trials/vr-doors-setting.mjs        SHOTS=<folder> for the pictures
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
  /**
   * The made-up hands, from the camera's world position. The left: held before the eyes palm up while the menu is
   * wanted (its grip's +X up: the kit's `palmOf`), which shows the arch on its wrist and keeps a wrist menu up; else
   * just below the eyes, palm down. The right: just below and beside the eyes, pointed at a place, its trigger pressed.
   */
  let palmUp = false;
  const placeHands = async (at) => {
    await ev(([at, palmUp]) => {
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
      const l = rig.worldToLocal(palmUp ? eyes.clone().addScaledVector(ahead, 0.35).setY(eyes.y - 0.18) : eyes.clone().set(eyes.x - 0.12, eyes.y - 0.2, eyes.z));
      left.position.x = l.x; left.position.y = l.y; left.position.z = l.z;
      left.quaternion.x = 0; left.quaternion.y = 0; left.quaternion.z = palmUp ? Math.SQRT1_2 : 0; left.quaternion.w = palmUp ? Math.SQRT1_2 : 1;
      const right = h.device.controllers.right;
      if (at === "rest") {
        // Down by the side, pointing ahead, as the left: a right hand left where it last pressed, over the menu, can turn
        // its wrist to the eyes enough for the kit to put the menu on it (runner job 44: "arm":"right" as the left dropped).
        const r = rig.worldToLocal(eyes.clone().set(eyes.x + 0.12, eyes.y - 0.2, eyes.z));
        right.position.x = r.x; right.position.y = r.y; right.position.z = r.z;
        right.quaternion.x = 0; right.quaternion.y = 0; right.quaternion.z = 0; right.quaternion.w = 1;
        return;
      }
      if (!at) return;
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
      const a = rig.worldToLocal(face ? target.clone().addScaledVector(face, 0.3) : eyes.clone().set(eyes.x + 0.12, eyes.y - 0.2, eyes.z));
      const b = rig.worldToLocal(target.clone());
      const v = b.clone().sub(a).normalize();
      const vq = { x: v.y, y: -v.x, z: 0 };
      const w = 1 - v.z;
      const len = Math.hypot(vq.x, vq.y, vq.z, w) || 1;
      right.position.x = a.x; right.position.y = a.y; right.position.z = a.z;
      right.quaternion.x = vq.x / len; right.quaternion.y = vq.y / len; right.quaternion.z = vq.z / len; right.quaternion.w = w / len;
    }, [at ?? null, palmUp]);
  };
  const pointAndPress = async (at) => {
    await placeHands(at);
    await wait(400);
    await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 1));
    await wait(150);
    await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 0));
    await wait(300);
  };
  /** Where the menu's arch is drawn now, on the wrist of the hand turned up; null while it isn't shown. */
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
  /**
   * The menu up: the left palm turned up, and the arch on its wrist pressed with the right trigger once it stands still
   * there (the same place twice, a moment apart), again if the menu didn't come. Away: the palm turned down.
   */
  const menuUp = async () => {
    palmUp = true;
    await placeHands(null);
    for (let tries = 0; tries < 3; tries++) {
      let was = "";
      const arch = await until(async () => { const at = await archAt(); const here = at ? at.map((v) => v.toFixed(3)).join(",") : ""; const still = at && here === was; was = here; return still ? at : null; }, 8000);
      if (arch) await pointAndPress(arch);
      if (await until(async () => (await menu()).open, 4000)) return true;
    }
    return false;
  };
  const menuAway = async () => {
    palmUp = false;
    // Both hands down: the left turned over, and the right that pressed, back from over the menu.
    await placeHands("rest");
    return !!(await until(async () => { const m = await menu(); return !m.open && !m.arm; }, 8000));
  };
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

  check("the menu comes up: the left palm turned up, its arch pressed with the right trigger", await menuUp(), await menu());
  check("its Travel tab, pressed", (await pressOnMenu("Travel")) && !!(await until(async () => (await menu()).section === "travel", 8000)), await menu());
  const before = await menu();
  check("Ask at each door, the kit's own words, is a row there, in a headset", before.buttons.some((b) => b.includes(LABEL)), before.buttons);
  check("and it starts off: a door that checks out goes straight through", (await setting()) === "through", await kept());
  check("pressed: on, kept as the lobby keeps it", (await pressOnMenu(LABEL)) && (await until(async () => (await setting()) === "ask", 8000)), await kept());
  check("the menu goes as the palm turns down", await menuAway(), await menu());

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

  // ---- The wrist's Doors: the door they stand at, with its details open, and from there the panel with every door.
  check("standing at a door still", !!(await ev(() => window.__bitportalTest.state.atDoor)), null);
  await menuUp();
  check("the wrist's Doors tab, pressed", (await pressOnMenu("Doors")) && !!(await until(async () => (await menu()).section === "doors", 8000)), await menu());
  const rows = async () => (await menu()).buttons;
  const has = async (label) => (await rows()).some((b) => b.includes(label));
  check("it has that door's details open: to travel there, and to rate it", (await has("Travel here")) && (await has("Rate this place")), await rows());
  check("and no way back to a list of that one door", !(await has("Back to every door")) && (await has("Every door, as a list")), await rows());
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, "vr-doors-details.png") });
  check("Rate this place, pressed: signed out, no stars to press", (await pressOnMenu("Rate this place")) && !(await rows()).some((b) => b.includes("★")), await rows());
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, "vr-doors-rate.png") });
  check("Every door, as a list, pressed: the panel with them all", (await pressOnMenu("Every door, as a list")) && !!(await until(() => ev(() => window.__bitportalTest.everyDoor.showing), 8000)), await rows());
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, "vr-doors-panel.png") });
  await ev(() => window.__bitportalTest.everyDoor.close());
  await menuAway();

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
