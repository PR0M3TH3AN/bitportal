// A program runs in a terminal, a newer BitPortal goes out, and its owner goes to another tab and comes back. Does the
// program go on? The kit loads a newer version by itself as somebody comes back and isn't busy, and the Bridge ends a
// terminal's program as its page goes. Three visits, one after another, each its own browser profile:
//   - a terminal in the room: the program counts on, the same process, and the page says there is a newer version;
//   - a terminal in the window of your computers, over the room: the same;
//   - the room with no terminal: it renews by itself, as before.
//
// Real: this checkout's build under its built rules; every press; the kit's own Bridge (packages/bridge, from NSWP), made
// here for this trial with a key of its own, its terminals and the program in them, a shell that writes down a rising
// number; the direct connection between page and Bridge. Made up: the visitor (a key made here), the yes at the computer,
// the relay between them (the Bridge's test relay, on this machine), the newer version (another build's mark), and "going
// to another tab": a trial's browser never hides a page, so the pages are told they are hidden, and then not.
//
//   npm run build && npm run trial -- trials/terminal-kept.mjs     (NSWP: a checkout with npm ci, and @nswp/core built)
import os from "node:os";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

// The Bridge offers this machine's network addresses and never its loopback one. Here the loopback one is all there is to
// be: the trial stays on this machine, also where it has no network.
os.networkInterfaces = () => ({ eth0: [{ address: "127.0.0.1", netmask: "255.0.0.0", family: "IPv4", mac: "00:00:00:00:00:00", internal: false, cidr: "127.0.0.1/8" }] });

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const { tsImport } = await import(pathToFileURL(join(NSWP, "node_modules/tsx/dist/esm/api/index.mjs")).href);
// Without this folder's tsconfig, whose paths would send the Bridge's own imports to the types in vendor/.
const theirs = (path) => tsImport(pathToFileURL(join(NSWP, path)).href, { parentURL: import.meta.url, tsconfig: false });
const { createBridge } = await theirs("packages/bridge/src/bridge.ts");
const { startRelay } = await theirs("packages/bridge/test/relay.ts");

const PORTAL = "https://portal.bitblocks.network";
const RELAY = "wss://trial-relay.example/";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "nswp-build.json"))) throw new Error("Build first: npm run build");
const core = await import(join(HERE, "..", "vendor", "nswp", "nswp-core.js"));
const portal = servedFrom(DIST);
const OLD = JSON.parse(readFileSync(join(DIST, "nswp-build.json"), "utf8")).build;
const NEW = "0123456789abcdef".repeat(2);
const OWNER_KEY = new Uint8Array(32).fill(21);
const OWNER = core.getPublicKey(OWNER_KEY);
const BRIDGE_KEY = crypto.getRandomValues(new Uint8Array(32));

const fail = [];
let total = 0;
const check = (name, ok, got) => { total++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`); };
setTimeout(() => { console.error("terminal-kept: over ten minutes, stopped"); process.exit(2); }, 10 * 60_000).unref();

// The program: one file for each process, named by it, with a number that rises five times a second.
const dir = mkdtempSync(join(os.tmpdir(), "terminal-kept-"));
const counts = () => Object.fromEntries(readdirSync(dir).map((f) => [f, Number(readFileSync(join(dir, f), "utf8")) || 0]));
const relay = await startRelay();
const said = [];
const bridge = createBridge({
  key: BRIDGE_KEY, owner: OWNER, relays: [relay.url], name: "Trial box", iceServers: [], quietMs: 20_000,
  command: ["/bin/sh", "-c", `n=0; while :; do n=$((n+1)); echo $n > "${dir}/$$"; [ $((n % 5)) -eq 0 ] && echo "count $n"; sleep 0.2; done`],
  ask: async () => true, log: (l) => said.push(l),
});
bridge.start();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--allow-loopback-in-peer-connection"] });
const visit = async (kind, { path, inWindow = false, terminal = true }) => {
  const n = (t) => `${kind}: ${t}`;
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
  // Only so that Chrome offers this machine's own address for the direct connection, which it keeps from other pages.
  await ctx.grantPermissions(["microphone"], { origin: PORTAL });
  await ctx.addInitScript(([list, owner, alone]) => {
    if (alone) window.nswp = { can: (x) => x === "navigate" || x === "airlock", navigate: () => {}, home: () => {} };
    let away = false;
    Object.defineProperty(Document.prototype, "hidden", { configurable: true, get: () => away });
    Object.defineProperty(Document.prototype, "visibilityState", { configurable: true, get: () => (away ? "hidden" : "visible") });
    window.__away = (on) => { away = on; document.dispatchEvent(new Event("visibilitychange", { bubbles: true })); };
    if (location.origin !== "https://portal.bitblocks.network") return;
    localStorage.setItem("bitpulse.usage.v1", "off");
    if (sessionStorage.getItem("seeded")) return;
    sessionStorage.setItem("seeded", "1");
    localStorage.setItem("bitportal:computers", list);
    localStorage.setItem("bitportal:signed-in", JSON.stringify({ pubkey: owner, until: 0 }));
  }, [JSON.stringify([{ pubkey: bridge.pubkey, owner: OWNER, name: "Trial box", relays: [RELAY], addedAt: 1 }]), OWNER, !inWindow]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => {
    if (new URL(ws.url()).host === new URL(RELAY).host) {
      const up = new WebSocket(relay.url);
      const waiting = [];
      up.onopen = () => { for (const m of waiting.splice(0)) up.send(m); };
      up.onmessage = (m) => ws.send(String(m.data));
      ws.onMessage((raw) => (up.readyState === 1 ? up.send(String(raw)) : void waiting.push(String(raw))));
      ws.onClose(() => up.close());
      return;
    }
    ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch { /* not a word */ } });
  });
  let newer = false;
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) {
      if (!newer) return portal(route, u.pathname);
      return portal({ fulfill: (o) => route.fulfill(/html|json/.test(o.contentType ?? "") ? { ...o, body: String(o.body).replaceAll(OLD, NEW) } : o) }, u.pathname);
    }
    if (u.origin === ICE_FROM) return iceStandIn(route);
    return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15_000) => { for (const end = Date.now() + ms; ; await page.waitForTimeout(200)) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; } };
  /** A real press at the middle of something, once it stands still. */
  const press = async (locator) => {
    const one = locator.first();
    if (!(await until(() => one.isVisible(), 20_000))) return false;
    let b = await one.boundingBox();
    for (let i = 0; i < 20; i++) { await page.waitForTimeout(120); const next = await one.boundingBox(); if (b && next && Math.abs(next.x - b.x) < 0.5 && Math.abs(next.y - b.y) < 0.5) break; b = next; }
    if (!b) return false;
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    await page.waitForTimeout(400);
    return true;
  };
  const frame = (start) => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith(start); } catch { return false; } });
  const mark = (f) => f?.evaluate(() => document.querySelector('meta[name="nswp-build"]')?.content ?? "").catch(() => "");
  const room = () => frame("/walk/");
  /** The page with the terminal, and with the kit's watch for a newer version: the one that would load itself again. */
  const holder = () => (inWindow ? frame("/computers/") : room());
  const identity = () => holder().evaluate((k) => window.__bitportalTest.computers.useTestIdentity(Uint8Array.from(k)), [...OWNER_KEY]);

  await page.goto(`${PORTAL}${path}`, { timeout: 60_000 });
  check(n("the room comes up"), !!(await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90_000)), page.url());
  await page.waitForTimeout(3000);
  const began = Date.now();
  let mine = null;
  if (terminal) {
    const before = new Set(Object.keys(counts()));
    const menu = inWindow ? page.locator(".shell-menu") : page;
    if (!inWindow) await identity();
    const tab = () => menu.getByRole("tab", { name: "Your computers", exact: true }).first();
    const row = () => menu.getByRole("button", { name: /A terminal on Trial box/ }).first();
    if (!(await menu.getByRole("tab").first().isVisible().catch(() => false))) await press(menu.getByRole("button", { name: /^Menu/ }));
    // The room keeps its computers under Panels; the page around has a tab for them.
    for (const name of inWindow ? ["Your computers"] : ["Panels"]) {
      const chosen = () => menu.locator('[role="tab"][aria-selected="true"]:visible').first();
      await press(chosen());
      for (let i = 0; i < 26 && !(await row().isVisible().catch(() => false)) && !(await chosen().innerText().catch(() => "")).includes(name); i++) { await page.keyboard.press("ArrowRight"); await page.waitForTimeout(350); }
    }
    const pressed = await press(row());
    if (inWindow) { await until(() => holder()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 30_000); await identity(); }
    const status = () => holder().evaluate(() => window.__bitportalTest.computers.terminals().map((t) => t.status));
    const open = await until(async () => (await status()).some((s) => s.at === "open"), 40_000);
    check(n("a terminal opened by a press, on the trial's own Bridge"), pressed && !!open, { pressed, tab: await tab().isVisible().catch(() => null), status: await status().catch(() => null), said });
    mine = await until(() => Object.keys(counts()).find((f) => !before.has(f)), 10_000);
    check(n("its program counts"), !!mine && !!(await until(() => counts()[mine] > 5, 10_000)), counts());
    if (!open || !mine) return void (await ctx.close());
    // Out of the terminal and the menu, so that nothing is being written: a press on the empty view.
    if (await menu.getByRole("button", { name: "Close", exact: true }).first().isVisible().catch(() => false)) await press(menu.getByRole("button", { name: "Close", exact: true }));
    if (!inWindow) await page.mouse.click(1200, 160);
  }
  // The kit asks at most twice a minute, so the coming back has to be later than that.
  await page.waitForTimeout(Math.max(0, 35_000 - (Date.now() - began)));
  const writing = await holder().evaluate(() => document.activeElement?.tagName ?? "").catch(() => "");
  await holder().evaluate(() => { window.__sameLoad = true; });
  const away = async (on) => { for (const f of page.frames()) await f.evaluate((o) => window.__away?.(o), on).catch(() => {}); };
  await away(true);
  newer = true;
  await page.waitForTimeout(4000);
  const count = mine ? counts()[mine] : 0;
  await away(false);
  // What the kit says of it, wherever it is said: in the page itself, or in the menu of the page around.
  let line = false;
  for (const end = Date.now() + 12_000; Date.now() < end; await page.waitForTimeout(200)) for (const f of page.frames()) line ||= await f.getByText(/World update available/).filter({ visible: true }).first().isVisible().catch(() => false);
  // Long enough for the Bridge to notice that a page has gone, and for a program to be ended.
  await page.waitForTimeout(30_000);
  const same = await holder()?.evaluate(() => window.__sameLoad === true).catch(() => false);
  console.log(`     ${n(`the keys were in "${writing}" before; the page is ${same ? "the same one" : "another, loaded again"}, from the ${(await mark(holder())) === NEW ? "newer" : "older"} build`)}`);
  if (terminal) {
    const [a, b] = [counts()[mine], (await page.waitForTimeout(2000), counts()[mine])];
    check(n("the same program counts on"), a > count && b > a, { count, then: a, later: b, all: counts() });
    check(n("the page with the terminal didn't load itself again"), same === true, { same });
    check(n("and it says that there is a newer version"), line, { line });
    if (!inWindow) {
      // Refresh, pressed once: it asks, and says what becomes of the terminal. Nothing is loaded again by that.
      // The press on the view above took the mouse for looking round. A visitor's Escape has the browser let it go; a
      // trial's Escape never reaches the browser itself, so the page lets it go here.
      await holder().evaluate(() => document.exitPointerLock?.());
      await page.waitForTimeout(500);
      const pressed = await press(page.getByRole("button", { name: /refresh/i }).filter({ visible: true }));
      const words = /Refresh now\? This leaves VR and reconnects the world\. Your terminal closes, and its program may stop\. Choose Later to stay here\./;
      const asked = !!(await until(() => page.getByText(words).filter({ visible: true }).first().isVisible(), 5000));
      if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, "terminal-kept-asked.png") });
      const at = counts()[mine];
      await page.waitForTimeout(3000);
      check(n("Refresh, pressed once: the question says what becomes of the terminal, and the program counts on"), pressed && asked && counts()[mine] > at, { pressed, asked, at, now: counts()[mine] });
    }
  } else {
    check(n("the room loaded the newer version by itself"), !same && (await mark(holder())) === NEW, { same, mark: await mark(holder()) });
  }
  check(n("no page errors"), errors.length === 0, errors);
  await ctx.close();
};
try {
  for (const [kind, o] of [
    ["a terminal in the room", { path: "/walk/" }],
    ["a terminal in the window of your computers", { path: `/shell/#to=${encodeURIComponent("/walk/")}`, inWindow: true }],
    ["no terminal", { path: "/walk/", terminal: false }],
  ]) await visit(kind, o).catch((e) => check(`${kind}: ran to its end`, false, String(e).slice(0, 400)));
} finally {
  await browser.close();
  await bridge.stop();
  await relay.close();
  rmSync(dir, { recursive: true, force: true });
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
