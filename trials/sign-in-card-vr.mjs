// The large Sign in, and a headset session that starts by itself (the orchestrator, 2026-12-21). Someone in BitBrowser
// presses Sign in on the front page and comes to the room, where one large card asks them. BitBrowser can start a
// session with no press (`sessiongranted`), and a page's card can't be seen in one. So the card goes, with nothing said
// of having put it off, and the headset's own menu comes up on You. Sealed, in a made-up Quest 3 (iwer), nobody signed in:
//   - late: the session starts while the card is up.
//   - carried: it starts as the room loads. Whether or not the card came first, the same end.
//   - flat: no session at all: the card stays, and "Not now" says where Sign in is.
// The front page's Sign in and the card's Not now are real presses. The grant is the browser's word, said by the trial.
// Run: npm run build && npm run trial -- trials/sign-in-card-vr.mjs      (SHOTS=<folder> keeps pictures)
// AS=guest: the same as a guest (trials/visitor.mjs). Run both.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "./served.mjs";
import { NOT_SIGNED_IN } from "./visitor.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const IWER = readFileSync(join(NSWP, "node_modules", "iwer", "build", "iwer.min.js"), "utf8");
setTimeout(() => { console.log("FAIL the trial took more than four minutes"); process.exit(1); }, 240_000).unref();

const fail = [];
let count = 0;
const check = (name, ok, got) => {
  count++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 400)}`}`);
};
/** BitLogin's hidden signer, stood in: nobody is signed in here. */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
addEventListener("message", (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  say({ t: "state", ...(d.id ? { id: d.id } : {}), ${NOT_SIGNED_IN} });
});
say({ t: "ready" });
</script>`;
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

async function visit(name, when) {
  const n = (t) => `${name}: ${t}`;
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
  await ctx.addInitScript(`if (location.pathname.startsWith("/walk/")) {
${IWER};
window.__xr = new IWER.XRDevice(IWER.metaQuest3, { stereoEnabled: false });
window.__xr.installRuntime({ forceInstall: true });
${when === "carried" ? 'document.addEventListener("DOMContentLoaded", () => navigator.xr.dispatchEvent(new Event("sessiongranted")));' : ""}
}`);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: url.pathname === "/signer/" ? signerPage : "<!doctype html>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  const cards = () => page.locator("dialog.sign-in-card").count();
  const now = () => page.evaluate(() => {
    const t = window.__bitportalTest;
    const d = t.console.describe();
    // Drawn, not only told to open: its sheet and all it hangs from visible, in the scene, and before the visitor's eyes.
    let sheet = null;
    t.console.group.traverse((o) => { if (o.name === "nswp-menu-sheet") sheet = o; });
    let top = sheet, shown = !!sheet;
    for (let o = sheet; o; o = o.parent) { shown &&= o.visible; top = o; }
    let cam = null;
    top?.traverse((o) => { if (!cam && o.isPerspectiveCamera && o.parent && o.parent !== top) cam = o; });
    let degrees = null, metres = null;
    if (sheet && cam) {
      const eyes = cam.getWorldPosition(cam.position.clone());
      const to = sheet.getWorldPosition(cam.position.clone()).sub(eyes);
      metres = Math.round(to.length() * 100) / 100;
      degrees = Math.round((to.normalize().angleTo(cam.getWorldDirection(cam.position.clone())) * 180) / Math.PI);
    }
    return { xr: t.state.xr, open: t.console.open, drawn: shown && top?.isScene === true && d.showing, degrees, metres, section: d.section, first: d.buttons[0] ?? null, said: window.__said ?? [] };
  });
  const onYou = (s) => s.open && s.drawn && s.section === "you" && s.degrees !== null && s.degrees < 45 && s.metres < 4;

  await page.goto(`${PORTAL}/?plain=1`, { timeout: 60000 });
  const notice = page.locator("dialog.notice[open] button").last();
  if (await notice.isVisible().catch(() => false)) await notice.click();
  await page.locator("#account-link").click();
  await until(() => page.evaluate(() => !!window.__bitportalTest?.controls), 90000);
  await page.evaluate(() => { window.__said = []; window.__bitportalTest.controls.onSay((t) => window.__said.push(t)); });
  await until(() => page.evaluate(() => window.__bitportalTest.state.ready === true), 90000);

  if (when !== "carried") {
    check(n("the card asks them in the room"), await until(() => page.locator("dialog.sign-in-card[open]").isVisible(), 20000), await now());
    if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `sign-in-card-vr-${name}.png`) });
  }
  if (when === "flat") {
    await page.locator("dialog.sign-in-card").getByRole("button", { name: "Not now" }).click();
    check(n("Not now, and it says where Sign in is"), await until(async () => (await cards()) === 0 && (await now()).said.some((t) => t.startsWith("Sign in is in the menu"))), await now());
    // A session later on is their own business: no menu comes up for a card they put away themselves.
    await page.evaluate(() => navigator.xr.dispatchEvent(new Event("sessiongranted")));
    check(n("a session after that starts"), await until(async () => (await now()).xr === "presenting", 30000), await now());
    await page.waitForTimeout(2500);
    check(n("and brings no menu up"), (await now()).open === false, await now());
  } else {
    if (when === "late") await page.evaluate(() => navigator.xr.dispatchEvent(new Event("sessiongranted")));
    check(n("a session starts with no press"), await until(async () => (await now()).xr === "presenting", 30000), await now());
    check(n("the headset's menu is drawn before them, on You"), await until(async () => onYou(await now()), 20000), await now());
    check(n("with Sign in the first thing there, naming BitLogin's address"), (await now()).first === `Sign in, at ${new URL(SIGN_IN_ORIGIN).host}`, await now());
    await page.waitForTimeout(2500);
    const s = await now();
    console.log(`     ${name}: the menu is ${s.metres} m away, ${s.degrees} degrees from straight ahead`);
    if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `sign-in-card-vr-${name}-menu.png`) });
    check(n("no card is left on the page"), (await cards()) === 0, await cards());
    check(n("the menu stays, and nothing says they put Sign in off"), onYou(s) && !s.said.some((t) => t.startsWith("Sign in is in the menu")), s);
  }
  check(n("nothing went wrong on the page"), errors.length === 0, errors);
  await ctx.close();
}
try {
  for (const when of ["late", "carried", "flat"]) await visit(when, when);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${count} checks failed: ${fail.join("; ")}` : `\nall ${count} checks passed`);
process.exit(fail.length ? 1 : 0);
