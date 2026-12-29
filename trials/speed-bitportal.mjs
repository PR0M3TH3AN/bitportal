// node trials/speed-bitportal.mjs <dist> <out> desk|headset
// Compare the same build settings, machine and mode. Callback gaps are a
// browser diagnostic. They do not measure physical Quest CPU or GPU time.
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { SEALED } from "./sealed.mjs";
import { ICE_FROM, iceStandIn, SIGN_IN_ORIGIN, servedFrom } from "./served.mjs";
import { PORTAL, room } from "./room-checks.mjs";
import { pointRight, trigger } from "./arm-menu.mjs";

const [dist, out, mode] = process.argv.slice(2);
if (!dist || !out || !["desk", "headset"].includes(mode)) throw Error("Expected <dist> <out> desk|headset");
mkdirSync(out, {recursive:true});
const serve = servedFrom(resolve(dist));
const result = {mode, baseline:process.env.SPEED_BASELINE === "1", errors:[]};
const save = () => writeFileSync(join(out, mode + ".json"), JSON.stringify(result, null, 2));
const timer = setTimeout(() => {
  result.errors.push("Trial exceeded 185 seconds");
  save();
  process.exit(1);
}, 185000);
let browser;
try {
  const sdk = process.env.NSWP ?? process.env.HOME + "/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-";
  const { chromium } = await import(sdk + "/node_modules/playwright-core/index.mjs");
  browser = await chromium.launch({ channel:"chrome", headless:true, args:[...SEALED(), ...(process.env.GPU ? ["--ignore-gpu-blocklist", "--enable-gpu", ...(process.env.GPU === "vulkan" ? ["--use-angle=vulkan", "--enable-features=Vulkan"] : [])] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"])] });
  const ctx = await browser.newContext({viewport:{width:1280,height:800}, ignoreHTTPSErrors:true});
  await ctx.routeWebSocket(/^wss?:/, ws => ws.onMessage(raw => {
    const msg = JSON.parse(raw);
    if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE",msg[1]]));
    if (msg[0] === "EVENT") ws.send(JSON.stringify(["OK",msg[1].id,true,""]));
  }));
  await ctx.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({status:200,contentType:"text/html",body:"<!doctype html><title>Offline</title>"});
    if (url.origin === PORTAL) return serve(route,url.pathname);
    return route.abort();
  });
  await ctx.addInitScript(origin => {
    if (location.origin !== origin) return;
    localStorage.setItem("bitportal:fps","0");
    const gaps = window.speedGaps = [];
    let last;
    // How long the page's own code works in each frame, whatever the drawing then takes: every callback of a frame, summed.
    const work = window.speedWork = [];
    const real = window.requestAnimationFrame.bind(window);
    let frameAt = null, sum = 0;
    window.requestAnimationFrame = fn => real(t => {
      if (t !== frameAt) { if (frameAt !== null) work.push(sum); frameAt = t; sum = 0; }
      const from = performance.now();
      try { return fn(t); } finally { sum += performance.now()-from; }
    });
    requestAnimationFrame(function frame(t) {
      if (last && t > last) gaps.push(t-last);
      last = t;
      requestAnimationFrame(frame);
    });
  }, PORTAL);
  const page = await ctx.newPage();
  page.on("pageerror", e => result.errors.push(e.message));
  page.on("console", msg => { if (msg.type() === "error") result.errors.push(msg.text()); });
  const wait = ms => page.waitForTimeout(ms);
  const ev = (fn,arg) => room(page).evaluate(fn,arg);
  const until = async (what, read, ms = 15000) => {
    const end = Date.now()+ms;
    while (Date.now() < end) {
      const answer = await read();
      if (answer) return answer;
      await wait(125);
    }
    throw Error("Timed out waiting for " + what);
  };
  const shot = name => page.screenshot({path:join(out, mode + "-" + name + ".png")});
  const path = "/walk/cyberspace/" + (mode === "headset" ? "?xr=emulate" : "");
  await page.goto(PORTAL + path, {waitUntil:"domcontentloaded",timeout:45000});
  await until("Cyberspace", () => ev(() => {
    const h = window.__bitportalTest;
    return h?.state.ready && h.crossing() === "none" && h.cyberspace()?.inside && h.state.firstPicture?.picture != null;
  }),60000);
  result.arrival = await ev(() => {
    const first = window.__bitportalTest.state.firstPicture;
    const js = performance.getEntriesByType("resource").filter(r => r.startTime <= first.picture && new URL(r.name).pathname.endsWith(".js"));
    return {first, scriptsStarted:js.length, decodedBytes:js.reduce((sum,r) => sum+r.decodedBodySize,0)};
  });
  await shot("arrival");
  if (mode === "headset") {
    // Expose the View sheet as in room-behind-cyberspace. Press the rendered button.
    await ev(() => window.__bitportalTest.hud.setOpen(true,"view"));
    await until("Enter VR button", async () => {
      for (const frame of page.frames()) {
        for (const button of [frame.getByRole("button",{name:/Enter VR/}).first(),frame.locator("#nswp-enter-vr")]) {
          if (await button.isVisible()) { await button.click(); return true; }
        }
      }
    });
    await until("headset presentation", () => ev(() => window.__bitportalTest?.state.xr === "presenting" && window.__bitportalTest.cyberspace()?.inside),30000);
  }
  await wait(1000);
  const target = "cyberspace-search";
  if (mode === "desk") {
    await ev(name => {
      const h = window.__bitportalTest, [x,z] = h.where(), at = h.thing(name).world;
      h.face(Math.atan2(x-at[0], z-at[2])*180/Math.PI);
    },target);
    await wait(400);
    const [x,y] = await ev(name => window.__bitportalTest.screenOf(name),target);
    const offset = room(page) === page.mainFrame() ? {x:0,y:0} : await (await room(page).frameElement()).boundingBox();
    await page.mouse.move(offset.x+x,offset.y+y,{steps:5});
  } else {
    await pointRight(ev,await ev(name => window.__bitportalTest.thing(name).world,target));
  }
  await until("Search highlight", () => ev(() => window.__bitportalTest.state.pointed?.includes("|Search|")));
  await shot("point");
  const before = await ev(() => window.__bitportalTest.cyberspace().searched);
  if (mode === "desk") { await page.mouse.down(); await page.mouse.up(); }
  else await trigger(ev,wait);
  await until("Search response", () => ev(n => window.__bitportalTest.cyberspace().searched > n,before));
  await ev(() => { window.speedGaps.length = 0; window.speedWork.length = 0; });
  await wait(20000);
  result.standing = await ev(() => {
    const h = window.__bitportalTest;
    let scene = h.console.group;
    while (scene.parent) scene = scene.parent;
    const group = scene.getObjectByName("cyberspace");
    const board = group.getObjectByName("cyberspace-lectern");
    let fixed = 0;
    board.traverse(o => { if (!o.matrixAutoUpdate) fixed++; });
    const gaps = window.speedGaps.slice().sort((a,b) => a-b);
    const work = window.speedWork.slice().sort((a,b) => a-b), at = q => Math.round(work[Math.floor(q*work.length)]*1000)/1000;
    return {work:{frames:work.length, p50:at(.5), p75:at(.75), p95:at(.95)}, fixedLecternNodes:fixed, frames:gaps.length, p95:gaps[Math.floor(.95*gaps.length)], worst:gaps.at(-1),
      above50:gaps.filter(ms => ms>50).length, presses:h.pressables().length, renderer:h.renderInfo(), xr:h.state.xr};
  });
  await shot("search");
  if (result.standing.fixedLecternNodes !== (result.baseline ? 0 : 20)) throw Error("Unexpected number of fixed lectern transforms");
  if (!result.standing.frames || !result.standing.renderer.calls) throw Error("No frames to compare");
  if (mode === "headset" && result.standing.xr !== "presenting") throw Error("Lost headset presentation");
  if (result.errors.length) throw Error("Trial reported console or page errors");
} catch (e) {
  result.errors.push(String(e));
  throw e;
} finally {
  save();
  await browser?.close();
  clearTimeout(timer);
}
