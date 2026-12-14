// The way home from a world in a headset, through `/go/`, with the headset session passed on (src/shared/carry-session.ts).
// BitBrowser carries a move made while a session is held, and grants the page it carried a session with no press.
// `/go/` only passes the visitor on to the room, so it takes the granted session and moves while holding it:
//   - in BitBrowser, granted: the session is asked for at `/go/`, before the room is;
//   - in BitBrowser, with no grant: nothing is asked for, and the room comes within the wait (well inside 3 s);
//   - in any other browser: nothing is asked for, and the room comes at once, as before.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), a real Chrome, `/go/`'s own code.
// Made up: the headset (`navigator.xr`, which grants and records what it is asked, and tells a grant again to a page that
// listens after it came, as BitBrowser does), BitBrowser (`window.nswp`), and the room (a stand-in page: only that it
// was asked for, and when, matters here).
//
//   npm run build && npm run trial -- trials/way-home-carried.mjs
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
if (!existsSync(join(DIST, "go", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("way-home-carried: over four minutes, stopped");
  process.exit(2);
}, 4 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED()] });
/** One visitor's way home: what the made-up headset was asked, and when the room was asked for, in one log. */
const wayHome = async ({ bitBrowser, grant, hash = "#xr=1" }) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true });
  const log = [];
  const t0 = Date.now();
  await ctx.exposeFunction("__trialSaw", (what) => void log.push({ what, ms: Date.now() - t0 }));
  await ctx.addInitScript(({ bitBrowser, grant }) => {
    if (bitBrowser) window.nswp = { navigate: () => {} };
    const xr = new EventTarget();
    // As BitBrowser does (patches/chromium/0001, XRSystem::AddedEventListener): a grant that came before the page
    // listened for it is told again when it does, so a page whose code loads after the grant still hears it.
    let granted = false;
    const listen = xr.addEventListener.bind(xr);
    xr.addEventListener = (type, ...rest) => {
      listen(type, ...rest);
      if (type === "sessiongranted" && granted) setTimeout(() => xr.dispatchEvent(new Event("sessiongranted")), 0);
    };
    xr.isSessionSupported = async () => true;
    xr.requestSession = async (mode) => {
      window.__trialSaw(`session ${mode} at ${location.pathname}`);
      return { end: async () => {}, addEventListener() {} };
    };
    Object.defineProperty(navigator, "xr", { value: xr, configurable: true });
    if (grant && location.pathname.startsWith("/go/")) setTimeout(() => { granted = true; xr.dispatchEvent(new Event("sessiongranted")); }, 100);
  }, { bitBrowser, grant });
  await ctx.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== PORTAL) return route.abort();
    if (url.pathname.startsWith("/walk/") && route.request().resourceType() === "document") {
      log.push({ what: "room asked for", ms: Date.now() - t0 });
      return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in room</title>" });
    }
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  await page.goto(`${PORTAL}/go/${hash}`, { timeout: 60000 });
  await page.waitForURL((u) => u.pathname.startsWith("/walk/"), { timeout: 20000 }).catch(() => {});
  const at = page.url();
  await ctx.close();
  return { log, at };
};

try {
  const granted = await wayHome({ bitBrowser: true, grant: true });
  const sessionAt = granted.log.findIndex((l) => l.what === "session immersive-vr at /go/");
  const roomAt = granted.log.findIndex((l) => l.what === "room asked for");
  check("BitBrowser, granted: the session is taken at /go/ before the room is asked for", sessionAt >= 0 && roomAt > sessionAt, granted.log);
  check("and the room is told they came from a headset", new URL(granted.at).hash === "#back&xr=1", granted.at);

  const notGranted = await wayHome({ bitBrowser: true, grant: false });
  const room2 = notGranted.log.find((l) => l.what === "room asked for");
  check("BitBrowser, no grant: nothing is asked of the headset, and the room comes within the wait", !notGranted.log.some((l) => l.what.startsWith("session")) && !!room2 && room2.ms < 6000, notGranted.log);

  const other = await wayHome({ bitBrowser: false, grant: true });
  check("another browser: nothing is asked of the headset, and the room comes as before", !other.log.some((l) => l.what.startsWith("session")) && other.log.some((l) => l.what === "room asked for"), other.log);

  const desk = await wayHome({ bitBrowser: true, grant: true, hash: "#back" });
  check("from a desk (no xr=1), in BitBrowser: nothing is asked of the headset", !desk.log.some((l) => l.what.startsWith("session")), desk.log);
} finally {
  await browser.close();
}
console.log(fail.length ? `${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `all ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
