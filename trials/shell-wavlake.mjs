// Wavlake in the shell's music (kit 0.149.0's addWavlakeControls; the owner's "Yes, allow them" of 2026-12-10 for
// https://stream.wavlake.com in media-src, the shell's rules only), tried with real presses and real keys.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit in it, every press and key.
// Made up: Wavlake's relay (one album of one free song, signed here by a throwaway key) and its stream host (two
// seconds of a quiet tone, made here), and every other relay (each answers nothing). Nothing else is reached. Nobody
// is signed in.
//
//   npm run build && npm run trial -- trials/shell-wavlake.mjs
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";
const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const portal = servedFrom(join(dirname(fileURLToPath(import.meta.url)), "..", "dist"));
const results = [];
const check = (name, ok, more) => { results.push({ name, ok: !!ok }); console.log(`${ok ? "ok  " : "FAIL"} ${name}${more === undefined ? "" : ` ${JSON.stringify(more)}`}`); };

// The catalog: an album and its one free song.
const sk = new Uint8Array(32).fill(41);
const pk = core.getPublicKey(sk);
const T = Math.floor(Date.now() / 1000) - 3600;
const TRACK_D = "trial-song-1";
const track = core.finalizeEvent({ kind: 36787, created_at: T, content: "", tags: [["d", TRACK_D], ["title", "Quiet Harbour"], ["artist", "The Stand-ins"], ["album", "Sealed Rooms"], ["duration", "2"], ["access_mode", "free"]] }, sk);
const album = core.finalizeEvent({ kind: 34139, created_at: T, content: "", tags: [["d", "trial-album-1"], ["title", "Sealed Rooms"], ["artist", "The Stand-ins"], ["released", "2026-12-01"], ["a", `36787:${pk}:${TRACK_D}`]] }, sk);
// Two seconds of a quiet tone: a WAV file, 8 kHz, 8 bit.
const n = 16000;
const wav = Buffer.alloc(44 + n);
wav.write("RIFF", 0); wav.writeUInt32LE(36 + n, 4); wav.write("WAVEfmt ", 8); wav.writeUInt32LE(16, 16); wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22); wav.writeUInt32LE(8000, 24); wav.writeUInt32LE(8000, 28); wav.writeUInt16LE(1, 32); wav.writeUInt16LE(8, 34); wav.write("data", 36); wav.writeUInt32LE(n, 40);
for (let i = 0; i < n; i++) wav[44 + i] = 128 + Math.round(20 * Math.sin(i / 6));

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--autoplay-policy=no-user-gesture-required"] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await ctx.addInitScript(() => {
  window.__refused = [];
  addEventListener("securitypolicyviolation", (e) => window.__refused.push(`${e.violatedDirective} ${e.blockedURI}`.slice(0, 140)));
});
const wavlakeAsked = [];
await ctx.routeWebSocket(/^wss?:\/\//, (ws) => {
  const wavlake = ws.url().startsWith("wss://relay.wavlake.com");
  ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] !== "REQ") return;
    if (wavlake) {
      wavlakeAsked.push(m.slice(2));
      for (const f of m.slice(2)) for (const e of [album, track]) if (!f.kinds || f.kinds.includes(e.kind)) if (!f.until || e.created_at <= f.until) ws.send(JSON.stringify(["EVENT", m[1], e]));
    }
    ws.send(JSON.stringify(["EOSE", m[1]]));
  });
});
const streamAsked = [];
const elsewhere = new Set();
await ctx.route("**/*", (route) => {
  const url = new URL(route.request().url());
  if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
  if (url.origin === "https://stream.wavlake.com") {
    streamAsked.push(url.pathname + url.search);
    return route.fulfill({ status: 200, contentType: "audio/wav", headers: { "access-control-allow-origin": "*", "accept-ranges": "none" }, body: wav });
  }
  if (url.origin === "https://bitlogin.network" || (url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
  if (url.origin === ICE_FROM) return iceStandIn(route);
  if (url.origin !== PORTAL) { elsewhere.add(url.origin); return route.abort(); }
  return portal(route, url.pathname);
});

const page = await ctx.newPage();
const faults = [];
page.on("pageerror", (e) => faults.push(String(e).slice(0, 200)));
const wait = (ms) => page.waitForTimeout(ms);
const until = async (so, ms = 15000) => { for (const end = Date.now() + ms; Date.now() < end; ) { if (await so().catch(() => false)) return true; await wait(150); } return false; };
const hud = page.locator(".shell-menu");
/** A real press at the middle of a thing of the shell's, once it stands still and its middle is on it. */
const press = async (locator) => {
  let at = "";
  for (let i = 0; i < 24; i++) {
    await locator.first().waitFor({ state: "visible", timeout: 30000 });
    const b = await locator.first().boundingBox();
    if (!b) { await wait(200); continue; }
    const [x, y] = [b.x + b.width / 2, b.y + b.height / 2];
    // What is on top there, into shadow roots, is the thing or inside it (trials/shell-menu.mjs's `lands`).
    const on = await locator.first().evaluate((el, [x, y]) => {
      let t = document.elementFromPoint(x, y);
      while (t?.shadowRoot) { const inner = t.shadowRoot.elementFromPoint(x, y); if (!inner || inner === t) break; t = inner; }
      return !!t && (t === el || el.contains(t) || t.contains(el) || el.getRootNode().host === t);
    }, [x, y]);
    const here = `${Math.round(x)},${Math.round(y)}`;
    if (on && here === at) { await page.mouse.click(x, y); await wait(350); return; }
    at = here;
    await wait(200);
  }
  throw new Error(`could not press ${locator}: its middle never stood on it`);
};
const sheetOpen = () => hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");

try {
  await page.goto(`${PORTAL}/shell/`, { timeout: 60000 });
  await wait(4000);
  for (let i = 0; i < 3 && !(await sheetOpen()); i++) {
    await press(hud.getByRole("button", { name: /^Menu/ }));
    await until(sheetOpen, 12000);
  }
  check("the menu opens", await sheetOpen());
  // The Wavlake tab, by the keyboard's arrows from the chosen tab, given the keys by a real press.
  await press(hud.locator('[role="tab"][aria-selected="true"]:visible'));
  for (let i = 0; i < 30 && (await chosen()) !== "Wavlake"; i++) {
    const was = await chosen();
    await page.keyboard.press("ArrowRight");
    for (let j = 0; j < 40 && (await chosen()) === was; j++) await wait(100);
  }
  const tabs = await hud.locator('[role="tab"]').allInnerTexts();
  check("Wavlake is a tab of its own in the shell's menu, with Sound", (await chosen()) === "Wavlake" && tabs.map((t) => t.trim()).includes("Sound"), tabs.map((t) => t.trim()));
  const field = hud.getByRole("textbox", { name: /Search Wavlake/ });
  await press(field);
  await page.keyboard.type("quiet harbour");
  await page.keyboard.press("Enter");
  const song = hud.getByRole("button", { name: /Quiet Harbour/ });
  check("a search finds the song in Wavlake's catalog, read from its relay", await until(() => song.first().isVisible(), 20000), { asked: wavlakeAsked.length });
  await press(song);
  const playing = await until(() => page.evaluate(() => window.__bitportalShell?.sounds?.jukebox?.playing === true), 10000);
  check("it plays through the visitor's own player, in the shell", playing, await page.evaluate(() => ({ current: window.__bitportalShell?.sounds?.jukebox?.current?.title ?? null, playing: window.__bitportalShell?.sounds?.jukebox?.playing ?? null })));
  check("from Wavlake's stream host, by the song's own name", streamAsked.some((p) => p.startsWith(`/v1/audio/${TRACK_D}`)), streamAsked);
  const refused = await page.evaluate(() => window.__refused);
  check("the shell's rules let it: nothing refused", refused.length === 0, refused);
  check("no page errors", faults.length === 0, faults);
  check("nothing was asked of anywhere else", elsewhere.size === 0, [...elsewhere]);
} finally {
  await browser.close();
}
const failed = results.filter((r) => !r.ok);
console.log(failed.length ? `\n${failed.length} of ${results.length} checks failed` : `\nall ${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
