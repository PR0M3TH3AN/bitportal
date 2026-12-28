// The first press a visitor makes, the moment they can see the place: it does what the same press does later (the
// orchestrator's rule, 2026-12-22: from the first moment a visitor can see a door, a press on it counts). By the ways visitors
// come, all through the page that keeps the screen: a link to the room, a link to Cyberspace, and "Enter Cyberspace" on the
// front page, where that first press also asks to fill the screen. On an upright phone by a tap, at a desk by a click.
//
// Nobody is moved: each stands where they arrived. "Can see": the room's own mark of the first picture with the place in it
// (src/walk/first-picture.ts), not the crossing over it. Every early press has a twin, four seconds later, by another new
// visitor: what the late one does is what is right, so nothing here has to be told what a press means (at a desk a door this
// far off is walked to and not clicked; a tap opens Cyberspace's from anywhere). The tap on that door is held to more: it goes in.
//
// Said for each: what the press landed on, in the page and in the room, so a cover left over a room in sight shows.
//
// What is real: this checkout's build under its own rules, every press. Made up: the relays (empty), BitLogin (a guest).
//   npm run build && ROUNDS=2 node trials/first-press.mjs     (every second round with the page's work slowed four times)
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
/** WHY=1: only the phone's taps in the middle, none slowed, and what stood before them at the press (never merged). */
const WHY = process.env.WHY === "1";
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const ROUNDS = Number(process.env.ROUNDS ?? 2);
setTimeout(() => { console.log("FAIL not over in nine minutes"); process.exit(1); }, 540_000).unref();

const fail = [];
let count = 0;
const check = (name, ok, got) => {
  count++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
// Drawn in software a page is too busy with its first pictures to be pressed soon after them (a tap came 0.8 to 2.4 s after,
// 22 December 2026). GPU=vulkan draws with the machine's card, so the press comes sooner.
const DRAWING = process.env.GPU ? ["--ignore-gpu-blocklist", "--enable-gpu", ...(process.env.GPU === "vulkan" ? ["--use-angle=vulkan", "--enable-features=Vulkan"] : [])] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), ...DRAWING] });
if (process.env.GPU) {
  const about = await browser.newPage();
  const card = await about.evaluate(() => { const gl = document.createElement("canvas").getContext("webgl2"); const x = gl?.getExtension("WEBGL_debug_renderer_info"); return gl ? String(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) : "none"; });
  await about.close();
  console.log(`drawn by: ${card}`);
  if (/swiftshader|llvmpipe|softpipe|software|^none$/i.test(card)) { console.log("FAIL GPU was asked for, but the page draws in software"); process.exit(1); }
}
const DEVICES = {
  phone: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 },
  desk: { viewport: { width: 1280, height: 800 } },
};

/** In every page: what a press landed on; and in the room, the press asked for `late` ms after the first picture. */
const watch = ({ late, on }) => {
  const seen = (window.__press = { landed: null, at: null, picture: null, crossing: null });
  addEventListener("pointerdown", (e) => {
    if (seen.landed) return;
    seen.landed = `${e.target?.tagName ?? "?"}${e.target?.className && typeof e.target.className === "string" ? `.${e.target.className}` : ""}`;
    seen.at = Math.round(performance.now());
    seen.crossing = window.__bitportalTest?.crossing?.() ?? null;
    // Asked only once the press is over: asking where they stand brings the camera up to date, which a press doesn't.
    addEventListener("pointerup", () => setTimeout(() => { seen.stood = window.__bitportalTest?.where?.() ?? null; seen.why = window.__why?.() ?? null; }, 0), { once: true });
  }, { capture: true });
  if (window.top === window || !location.pathname.startsWith("/walk/")) return;
  // What a tap in the middle could meet, and when the first door stood: asked by itself every 20 ms, from the first picture.
  const things = () => {
    const h = window.__bitportalTest;
    const all = h.pressables();
    const at = h.where();
    const ahead = (x) => { const p = h.screenAt(...x.at); return p && Math.abs(p[0] - innerWidth / 2) < 60 && Math.abs(p[1] - innerHeight / 2) < 160; };
    return { at: Math.round(performance.now()), doors: all.filter((x) => x.kind === "door").length, others: all.filter((x) => x.kind !== "door").length, ahead: all.filter(ahead).map((x) => `${x.kind}: ${String(x.say).slice(0, 40)}, ${Math.round(Math.hypot(x.at[0] - at[0], x.at[2] - at[1]) * 10) / 10} m`).slice(0, 6), steps: h.state.steps ?? 0, path: h.path().length, pointed: h.state.pointed, turn: h.state.cyberTurn, shift: h.state.shift ?? null, high: innerHeight, room: h.state.room?.status ?? null };
  };
  window.__why = things;
  // The picture's shift clear of the menu, and what the page above said it covers: each change, by this page's clock.
  const shifts = (seen.shifts = []);
  const told = (seen.told = []);
  addEventListener("message", (e) => { if (e.data?.nswp === "menu" && e.data.covers) told.push([Math.round(performance.now()), e.data.covers.top, e.data.covers.bottom]); });
  const eachFrame = () => {
    const now = window.__bitportalTest?.state?.shift;
    if (typeof now === "number" && shifts.at(-1)?.[1] !== now) shifts.push([Math.round(performance.now()), now]);
    requestAnimationFrame(eachFrame);
  };
  requestAnimationFrame(eachFrame);
  const doorsCome = setInterval(() => {
    const h = window.__bitportalTest;
    if (typeof h?.state?.firstPicture?.picture !== "number") return;
    const now = things();
    if (!now.ahead.some((x) => x.startsWith("door"))) return;
    clearInterval(doorsCome);
    seen.doorAhead = now;
  }, 20);
  const look = setInterval(() => {
    const h = window.__bitportalTest;
    const picture = h?.state?.firstPicture?.picture;
    if (typeof picture !== "number") return;
    clearInterval(look);
    seen.picture = Math.round(picture);
    setTimeout(() => {
      // Read as the last picture has it: `screenAt` leaves the camera as it was drawn.
      const door = on === "door" ? h.thing("cyberspace-doorway")?.world : null;
      const spot = door ? h.screenAt(door[0], 1.2, door[2]) : [innerWidth / 2, innerHeight / 2];
      const frame = window.frameElement?.getBoundingClientRect() ?? { left: 0, top: 0 };
      seen.spot = spot;
      window.__pressNow(spot ? [spot[0] + frame.left, spot[1] + frame.top] : null);
    }, late);
  }, 2);
};

async function visit({ device, way, late, on, slow }) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...DEVICES[device] });
  try {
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
    let made;
    const pressed = new Promise((done) => (made = done));
    const touch = !!DEVICES[device].hasTouch;
    await page.exposeFunction("__pressNow", (spot) => {
      if (!spot) return made("the door was not in the picture");
      void (touch ? page.touchscreen.tap(...spot) : page.mouse.click(...spot)).then(() => made("pressed"), (e) => made(String(e).slice(0, 200)));
    });
    await page.addInitScript(watch, { late, on });
    if (slow > 1) await (await ctx.newCDPSession(page)).send("Emulation.setCPUThrottlingRate", { rate: slow });
    if (way === "front page") {
      await page.goto(`${PORTAL}/`, { timeout: 60000, waitUntil: "load" });
      await page.waitForTimeout(1500);
      const box = await page.locator("#walk-in").boundingBox();
      const at = [box.x + box.width / 2, box.y + box.height / 2];
      await (touch ? page.touchscreen.tap(...at) : page.mouse.click(...at));
    } else await page.goto(`${PORTAL}${way}`, { timeout: 60000, waitUntil: "commit" });
    const how = await Promise.race([pressed, page.waitForTimeout(90000).then(() => "no picture of the place in a minute and a half")]);
    if (how !== "pressed") return { how, errors };
    const room = () => page.frames().find((f) => f !== page.mainFrame() && new URL(f.url()).pathname.startsWith("/walk/"));
    const before = way === "/walk/" ? "room" : "cyberspace";
    // Watched for five seconds: a door gone into, a walk begun, a box given the keys, the mouse held.
    const did = { went: false, walked: false, typing: false, holds: false };
    for (const end = Date.now() + 5000 * Math.max(1, slow / 2); Date.now() < end; await page.waitForTimeout(100)) {
      const now = await room()?.evaluate(() => {
        const h = window.__bitportalTest;
        return { inside: !!h.cyberspace?.()?.inside, crossing: h.crossing(), at: h.where(), path: h.path().length, typing: /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName ?? ""), holds: !!document.pointerLockElement, press: window.__press };
      }).catch(() => null);
      if (!now) continue;
      did.last = now.press;
      if (now.inside !== (before === "cyberspace") || (now.crossing !== "none" && now.crossing !== "opening")) did.went = true;
      const from = now.press.stood;
      if (!did.went && (now.path > 0 || (from && Math.hypot(now.at[0] - from[0], now.at[1] - from[1]) > 0.5))) did.walked = true;
      did.typing ||= now.typing;
      did.holds ||= now.holds;
    }
    const top = await page.evaluate(() => ({ landed: window.__press.landed, cover: (() => { const c = document.querySelector(".shell-cover"); return c && !c.hidden ? c.className : null; })(), filled: !!document.fullscreenElement })).catch(() => null);
    if (!did.last) return { how: "pressed, and the room's page was gone or never answered", errors };
    const { last, ...does } = did;
    return { how, does, room: last, top, errors };
  } finally {
    await ctx.close();
  }
}

const CASES = [
  { device: "phone", way: "/walk/", on: "door", name: "phone, a link to the room, a tap on the Cyberspace door" },
  { device: "phone", way: "/walk/cyberspace/", on: "middle", name: "phone, a link to Cyberspace, a tap in the middle" },
  { device: "phone", way: "front page", on: "middle", name: "phone, Enter Cyberspace on the front page, a tap in the middle" },
  { device: "desk", way: "/walk/", on: "door", name: "desk, a link to the room, a click on the Cyberspace door from where they arrive" },
  { device: "desk", way: "/walk/cyberspace/", on: "middle", name: "desk, a link to Cyberspace, a click in the middle" },
  { device: "desk", way: "front page", on: "middle", name: "desk, Enter Cyberspace on the front page, a click in the middle" },
];
/** How soon after the first picture each device's early presses came. */
const soon = { phone: [], desk: [] };
try {
  for (let n = 1; n <= ROUNDS; n++) {
    const slow = !WHY && n % 2 === 0 ? 4 : 1;
    for (const c of CASES) {
      if (WHY && !(c.device === "phone" && c.on === "middle")) continue;
      const late = await visit({ ...c, late: 4000, slow });
      const early = await visit({ ...c, late: 0, slow });
      const name = `${c.name}, round ${n}${slow > 1 ? `, slowed ${slow} times` : ""}`;
      const say = (v) => (v.does ? `${Object.keys(v.does).filter((k) => v.does[k]).join("+") || "nothing"}; ${v.room.at - v.room.picture} ms after the first picture; landed on ${v.top?.landed ?? "nothing in the page"} and ${v.room.landed ?? "nothing in the room"}, the crossing "${v.room.crossing}"${v.top?.cover ? `, ${v.top.cover} up` : ""}` : v.how);
      console.log(`     ${name}\n       early: ${say(early)}\n       late:  ${say(late)}`);
      if (WHY) for (const [when, v] of [["early", early], ["late", late]]) console.log(`     why, ${when}: picture ${v.room?.picture}, pressed ${v.room?.at}, shifts ${JSON.stringify(v.room?.shifts)}, told covers ${JSON.stringify(v.room?.told)}, a door ahead first seen ${v.room?.doorAhead?.at ?? "never"}\n       at the press ${JSON.stringify(v.room?.why ?? null)}\n       at that door ${JSON.stringify(v.room?.doorAhead ?? null)}`);
      if (early.room?.at) soon[c.device].push(early.room.at - early.room.picture);
      check(`${name}: pressed as soon as it can be seen, it lands in the room, under no cover`, early.how === "pressed" && early.room?.landed?.startsWith("CANVAS"), early);
      check(`${name}: and does what the same press does later`, !!early.does && !!late.does && JSON.stringify(early.does) === JSON.stringify(late.does), { early, late });
      if (c.device === "phone" && c.on === "door") check(`${name}: it takes them in`, early.does?.went === true, early);
      check(`${name}: no page errors`, !early.errors.length && !late.errors.length, [early.errors, late.errors]);
    }
  }
} finally {
  await browser.close();
}
for (const [device, ms] of Object.entries(soon)) console.log(`${device}: the early presses came ${[...ms].sort((a, b) => a - b).join(", ")} ms after the first picture`);
console.log(fail.length ? `\n${fail.length} of ${count} failed:\n- ${fail.join("\n- ")}` : `\nall ${count} passed`);
process.exit(fail.length ? 1 : 0);
