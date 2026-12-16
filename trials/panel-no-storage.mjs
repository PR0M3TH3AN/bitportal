// BitLogin's panel in a browser that keeps nothing for its frame (BitLogin PR 136, 2026-12-09: third-party cookies or
// site data blocked, some private windows). The panel shows its own plain screen, one button that opens BitLogin's own
// window, and says nothing; at the visitor's press the window opens, and only then the panel says
// { t: "no-storage", opened: true }. The shell's part (src/shell/panel.ts): leave the panel up until then, close it
// then, keep nothing of it, and open no window of its own. So, in a real Chrome at a desk, a guest, every press real:
//   - the front page's "Sign in", then the menu's Sign in row: the panel comes up and shows its button;
//   - it stays up, with no window opened, until its button is pressed;
//   - the press opens BitLogin's window (one, by its own name), and the panel then closes and is not kept;
//   - the tab is still at the portal, and no page errors.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit. Made up: the relays, and
// BitLogin: its panel is a stand-in that says what BitLogin's says when its frame has no storage (finding that out is
// BitLogin's, and tested there), and its window a blank page. Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/panel-no-storage.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const AT = SIGN_IN_ORIGIN;
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.PANEL_DIST ?? join(HERE, "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("panel-no-storage: over four minutes, stopped: something waited with no end");
  process.exit(2);
}, 4 * 60 * 1000).unref();

const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));
// The stand-in panel: hears hello, says ready and its size, draws its plain screen. Its button opens BitLogin's window
// by name, and says no-storage only once that window is open.
const panelPage = `<!doctype html><meta charset="utf-8"><title>stand-in panel</title>
<p>Sign in in BitLogin's own window</p><button id="open-window" type="button">Open BitLogin's window</button>
<script>
const P = { bitlogin: "bitlogin-panel", v: 1 };
let world = "";
addEventListener("message", (e) => {
  if (e.source !== parent || !e.data || e.data.bitlogin !== "bitlogin-panel") return;
  if (e.data.t === "hello") { world = e.data.world || ""; parent.postMessage({ ...P, t: "ready" }, e.origin); parent.postMessage({ ...P, t: "size", size: "menu", height: 220 }, e.origin); }
});
document.getElementById("open-window").addEventListener("click", () => {
  const w = open("${AT}/connect/" + (world ? "#panel=" + encodeURIComponent(world) : ""), "bitlogin-connect");
  if (w) parent.postMessage({ ...P, t: "no-storage", opened: true }, "${PORTAL}");
});
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] !== "REQ") return;
    for (const f of m.slice(2)) for (const e of LISTS) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
    ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === AT && url.pathname === "/connect/panel/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", headers: { "content-security-policy": `frame-ancestors ${PORTAL}` }, body: panelPage });
    if (url.origin === AT) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in BitLogin window</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const opened = [];
  ctx.on("page", (p) => opened.push(p));
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const hud = page.locator(".shell-menu nswp-hud");
  /** A real press at the middle of a thing, once it stands still there. */
  const press = async (locator) => {
    let was = "";
    let box = null;
    for (let n = 0; n < 24; n++) {
      box = await locator.boundingBox().catch(() => null);
      const at = box ? `${Math.round(box.x)},${Math.round(box.y)}` : "";
      if (box && at === was) break;
      was = at;
      await wait(200);
    }
    if (!box) throw new Error(`${locator} isn't there to press`);
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await wait(350);
  };

  // ---- The front page's Sign in, then the menu's Sign in row: the panel, showing its plain screen.
  await page.goto(`${PORTAL}/`, { timeout: 120000 });
  await press(page.locator("#account-link"));
  const row = hud.getByRole("button", { name: /^Sign in/ }).first();
  const rowThere = await until(() => row.isVisible(), 90000);
  if (rowThere) await press(row);
  const up = page.locator(".shell-panel:not([data-kept])");
  const button = page.frameLocator(".shell-panel iframe").locator("#open-window");
  const shown = await until(async () => (await up.count()) === 1 && (await button.isVisible()), 15000);
  check("the menu's Sign in: the panel comes up and shows its one button", !!rowThere && !!shown, { rowThere, shown });

  // ---- Before the press it says nothing, and stays up: still there, still showing the button, no window.
  await wait(1500);
  check("before the press: the panel stays up with its button, and no window is opened", (await up.count()) === 1 && (await button.isVisible().catch(() => false)) && opened.length === 0, { up: await up.count(), opened: opened.map((p) => p.url()) });

  // ---- The press: BitLogin's window opens, then the panel closes and nothing of it is kept.
  // The press, not waited on: the panel's frame, where the press lands, is taken away in answer to it, and Chrome
  // never acknowledges the release to a frame that's gone. What follows waits on what the press did instead.
  if (shown) {
    const box = await button.boundingBox();
    if (box) void page.mouse.click(box.x + box.width / 2, box.y + box.height / 2).catch(() => {});
  }
  const win = await until(() => opened[0], 10000);
  const winAt = win ? await until(() => (win.url().startsWith(AT) ? win.url() : null), 5000) : null;
  check("the press opens BitLogin's window, at its own address", !!winAt, opened.map((p) => p.url()));
  const closed = await until(async () => (await page.locator(".shell-panel").count()) === 0 && (await page.locator(".shell-scrim").count()) === 0, 10000);
  check("then the panel closes, and its frame is not kept", !!closed, { panels: await page.locator(".shell-panel").count(), scrims: await page.locator(".shell-scrim").count() });

  // ---- After: one window only (none of the shell's own), the tab at the portal, no errors.
  await wait(1000);
  check("one window only: the shell opens none of its own", opened.length === 1, opened.map((p) => p.url()));
  check("the tab is still at the portal, and no page errors", new URL(page.url()).origin === PORTAL && errors.length === 0, { tab: page.url(), errors });
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
