// Somebody's microphone, over a press on Refresh that loads the page around the room again and the room with it. In
// their own room, and in Cyberspace, each its own browser profile:
//   - it was on: it is on again without a press, and the button says so as it opens, not later;
//   - they turned it off, and press Refresh again: it stays off, and no page so much as asks the browser for it;
//   - it was on, and they go through a door and come back, and reload the tab: no old note opens it.
// "Nobody is to be heard who didn't switch it on themselves" (the orchestrator, 2026-12-23).
//
// Real: this checkout's build under its built rules, every press, and the kit's own opening of the microphone. Made up:
// the microphone (Chrome's stand-in for a device, a beep, allowed without a question), the relays (empty), BitLogin
// (blank: a guest), the newer version (another build's mark). "Asked for" is counted at getUserMedia itself.
//
//   npm run build && npm run trial -- trials/refresh-keeps-mic.mjs        SHOTS=<folder> for the pictures
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "nswp-build.json"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const OLD = JSON.parse(readFileSync(join(DIST, "nswp-build.json"), "utf8")).build;
const marks = ["1", "2"].map((n) => n.repeat(32));

const fail = [];
let total = 0;
const check = (name, ok, got) => { total++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`); };
setTimeout(() => { console.error("refresh-keeps-mic: over fifteen minutes, stopped"); process.exit(2); }, 15 * 60_000).unref();
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const until = async (ask, ms) => { for (const end = Date.now() + ms; ; await pause(200)) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; } };

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"] });
const visit = async (kind, path) => {
  const n = (t) => `${kind}: ${t}`;
  let mark = OLD;
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await ctx.grantPermissions(["microphone"], { origin: PORTAL });
  await ctx.addInitScript(() => {
    if (location.origin !== "https://portal.bitblocks.network") return;
    localStorage.setItem("bitpulse.usage.v1", "off");
    // Every asking for the microphone, and when it was given, by whichever page.
    window.__asked = [];
    const real = navigator.mediaDevices?.getUserMedia?.bind(navigator.mediaDevices);
    if (real) navigator.mediaDevices.getUserMedia = async (c) => {
      const one = { asked: Date.now(), open: 0, tracks: [] };
      if (c?.audio) window.__asked.push(one);
      const stream = await real(c);
      one.open = Date.now();
      one.tracks = stream.getAudioTracks();
      return stream;
    };
    if (window !== top) return;
    // When the button on the bar first says that the microphone is on: looked for twenty times a second, in the page.
    window.__shown = 0;
    const buttons = (root) => [...root.querySelectorAll("*")].flatMap((e) => [...(e.matches("button") ? [e] : []), ...(e.shadowRoot ? buttons(e.shadowRoot) : [])]);
    setInterval(() => {
      if (window.__shown || !document.body) return;
      const on = buttons(document).some((b) => /Turn microphone off/i.test(`${b.getAttribute("aria-label") ?? ""} ${b.title} ${b.textContent}`) && b.getClientRects().length > 0);
      if (on) window.__shown = Date.now();
    }, 50);
  });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1].id, true, ""])); } catch { /* not a word */ } }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal({ fulfill: (o) => route.fulfill(mark !== OLD && /html|json/.test(o.contentType ?? "") ? { ...o, body: String(o.body).replaceAll(OLD, mark) } : o) }, u.pathname);
    if (u.origin === ICE_FROM) return iceStandIn(route);
    return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const room = () => page.frames().find((f) => { try { return f !== page.mainFrame() && new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const markOf = (f) => f.evaluate(() => document.querySelector('meta[name="nswp-build"]')?.content ?? "");
  const up = (at = path, m = mark) => until(async () => new URL(room().url()).pathname === at && (await room().evaluate(() => window.__bitportalTest?.state?.ready === true)) && (await markOf(room())) === m && (await markOf(page.mainFrame())) === m, 90_000);
  const said = () => page.evaluate(() => window.__bitportalShell?.below?.world?.state?.room ?? null);
  const joined = () => until(async () => (await said())?.joined === true, 20_000);
  /** What the browser was asked for in both pages since they were loaded, and whether a track is still open. */
  const asked = async () => { let all = []; for (const f of page.frames()) all = all.concat(await f.evaluate(() => (window.__asked ?? []).map((a) => ({ asked: a.asked, open: a.open, live: a.tracks.some((t) => t.readyState === "live" && t.enabled) }))).catch(() => [])); return all; };
  const button = (name) => page.locator(".shell-menu").getByRole("button", { name }).filter({ visible: true }).first();
  const press = async (name, ms = 15_000) => {
    const key = button(name);
    if (!(await until(() => key.isVisible(), ms))) return false;
    await page.waitForTimeout(400);
    const b = await key.boundingBox();
    if (!b) return false;
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    await page.waitForTimeout(900);
    return true;
  };
  /** A newer version, and Refresh pressed twice, as its question asks: true once both pages are the newer ones. */
  const refresh = async (to) => {
    mark = to;
    // The room asks once a minute whether there is a newer version.
    const lit = await press(/refresh/i, 100_000);
    const again = lit && (await press(/refresh/i));
    return again && !!(await up());
  };
  const shot = async (name) => { if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `mic-${kind.replace(/\W+/g, "-")}-${name}.png`) }); };

  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent(path)}`, { timeout: 60_000 });
  check(n("they are in the room, the microphone off, and nothing has asked for it"), !!(await up()) && !!(await joined()) && (await said())?.mic !== true && (await asked()).length === 0, { said: await said(), asked: await asked() });
  if (await button("Close").isVisible().catch(() => false)) await page.keyboard.press("Escape");

  const on = await press(/Turn microphone on/i);
  check(n("turned on by a press on the bar"), on && !!(await until(async () => (await said())?.mic === true && (await asked()).some((a) => a.live), 15_000)), { on, said: await said(), asked: await asked() });

  check(n("Refresh, pressed: both pages are the new ones"), await refresh(marks[0]), { around: await markOf(page.mainFrame()).catch(() => null), room: room()?.url() });
  const back = await until(async () => (await said())?.mic === true && (await asked()).some((a) => a.live), 30_000);
  const [first, shown] = [(await asked())[0], await until(() => page.evaluate(() => window.__shown), 10_000)];
  check(n("it was on, and it is on again, without a press"), !!back, { said: await said(), asked: await asked() });
  console.log(`     ${n(first && shown ? `the button said so ${shown - first.open} ms after the microphone was open` : "no time to give")}`);
  check(n("the button shows it within a second of its opening"), !!first?.open && !!shown && shown - first.open < 1000, { first, shown });
  await shot("on-again");

  const off = await press(/Turn microphone off/i);
  check(n("turned off by a press"), off && !!(await until(async () => (await said())?.mic !== true && !(await asked()).some((a) => a.live), 10_000)), { off, said: await said(), asked: await asked() });
  const second = await refresh(marks[1]);
  await joined();
  await page.waitForTimeout(6000);
  check(n("Refresh again: it stays off, and nothing asked the browser for it"), second && (await said())?.joined === true && (await said())?.mic !== true && (await asked()).length === 0, { second, said: await said(), asked: await asked() });
  await shot("still-off");

  // On, through a door without it, back, and the tab loaded again: the note of the first visit opens nothing.
  await press(/Turn microphone on/i);
  const onAgain = !!(await until(async () => (await said())?.mic === true, 15_000));
  const other = path === "/walk/" ? "/walk/cyberspace/" : "/walk/";
  const go = async (to) => { await page.evaluate((p) => { document.getElementById("view").contentWindow.location.href = p; }, to); await page.waitForTimeout(1500); const there = await up(to); await joined(); return !!there; };
  const there = await go(other);
  if ((await said())?.mic === true) await press(/Turn microphone off/i);
  const returned = await go(path);
  await page.waitForTimeout(4000);
  const offNow = (await said())?.mic !== true;
  await page.reload({ timeout: 60_000 });
  await up();
  await joined();
  await page.waitForTimeout(6000);
  check(n("on, away through a door and off there, back, and the tab loaded again: it stays off"), onAgain && there && returned && offNow && (await said())?.mic !== true && (await asked()).length === 0, { onAgain, there, returned, offNow, said: await said(), asked: await asked() });
  check(n("no page errors"), errors.length === 0, errors);
  await ctx.close();
};
try {
  for (const [kind, path] of [["their room", "/walk/"], ["Cyberspace", "/walk/cyberspace/"]]) await visit(kind, path).catch((e) => check(`${kind}: ran to its end`, false, String(e).slice(0, 400)));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
