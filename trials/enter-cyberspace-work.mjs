// What the page is busy with from the press on "Enter Cyberspace" until the visitor can move there: which functions, which
// source files, and how much goes to compiling, drawing set-up and tidying memory. Nothing is waited for on a line here (the
// files come at once), so what is left is work. For how long a visitor waits, see trials/enter-cyberspace-time.mjs.
//
// Read it with care: watching costs time itself, so the shares say more than the seconds. The page's files come from this
// trial and not over the network, so the browser may not keep compiled code between visits as it can for a real visitor: the
// compiling of a second visit may be smaller than it says here.
//
//   BITPORTAL_MINIFY=0 npm run build && SLOW=6 GPU=vulkan npm run trial -- trials/enter-cyberspace-work.mjs
//
// Without BITPORTAL_MINIFY=0 the functions have no names worth reading. KEEP=<a folder> keeps the browser's own recordings.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { report } from "./trace-work.mjs";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.ENTER_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const drawing = process.env.GPU ? ["--ignore-gpu-blocklist", "--enable-gpu", ...(process.env.GPU === "vulkan" ? ["--use-angle=vulkan", "--enable-features=Vulkan"] : [])] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
const SLOW = Number(process.env.SLOW ?? 1);
const ROUNDS = Number(process.env.ROUNDS ?? 2);
setTimeout(() => { console.log("FAIL not over in nine minutes"); process.exit(1); }, 540000).unref();

/** Marks in the browser's own recording: the press, the room ready, Cyberspace the place, and when they can move. */
const marks = () => {
  addEventListener("pointerdown", () => performance.mark("enter:pressed"), { capture: true, once: true });
  if (!location.pathname.startsWith("/walk/")) return;
  const done = new Set();
  const mark = (name) => { if (!done.has(name)) { done.add(name); performance.mark(`enter:${name}`); } };
  const look = () => {
    const t = globalThis.__bitportalTest;
    if (t?.state?.ready) mark("ready");
    if (t?.state?.place === "cyberspace") mark("place");
    if (done.has("place") && ["opening", "none"].includes(t.crossing?.())) { mark("moves"); globalThis.__enterMoves = true; return; }
    requestAnimationFrame(look);
  };
  requestAnimationFrame(look);
};

let failed = 0;
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), ...drawing] });
try {
  const about = await browser.newPage();
  const card = await about.evaluate(() => { const gl = document.createElement("canvas").getContext("webgl2"); const x = gl?.getExtension("WEBGL_debug_renderer_info"); return gl ? String(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) : "none"; });
  await about.close();
  const software = /swiftshader|llvmpipe|softpipe|software|^none$/i.test(card);
  console.log(`the page's work slowed ${SLOW} times; drawn by: ${card}${software ? " (SOFTWARE: the drawing steps are slower than a visitor's)" : ""}`);
  if (process.env.GPU && software) throw new Error("GPU was asked for, but the page draws in software: nothing measured");
  for (let n = 1; n <= ROUNDS; n++) {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
    await ctx.addInitScript(marks);
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
    await ctx.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      if (url.origin === ICE_FROM) return iceStandIn(route);
      if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      if (url.origin !== PORTAL) return route.abort();
      return portal(route, url.pathname);
    });
    const page = await ctx.newPage();
    if (SLOW > 1) await (await ctx.newCDPSession(page)).send("Emulation.setCPUThrottlingRate", { rate: SLOW });
    await page.goto(`${PORTAL}/`, { timeout: 60000, waitUntil: "load" });
    await page.waitForTimeout(1500);
    const box = await page.locator("#walk-in").boundingBox();
    await browser.startTracing(page, { categories: ["-*", "devtools.timeline", "v8", "v8.execute", "disabled-by-default-v8.compile", "disabled-by-default-v8.cpu_profiler", "blink.user_timing", "toplevel"] });
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    let there = false;
    for (const end = Date.now() + 60000; !there && Date.now() < end; await page.waitForTimeout(200)) there = await Promise.resolve().then(() => room()?.evaluate(() => globalThis.__enterMoves === true)).catch(() => false);
    const trace = await browser.stopTracing();
    if (process.env.KEEP) writeFileSync(join(process.env.KEEP, `enter-work-${n}.json`), trace);
    console.log(`\n==== visit ${n}`);
    if (!there) { failed++; console.log("FAIL not there within a minute"); }
    else for (const line of report(JSON.parse(trace.toString()), (url) => { try { return readFileSync(join(DIST, new URL(url).pathname), "utf8"); } catch { return null; } })) console.log(line);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(failed ? `\n${failed} never got there` : "\nevery visit got there");
process.exit(failed ? 1 : 0);
