// A played world that a slip of the fingers can't close, under the page that keeps the screen (/shell/; NSWP
// docs/plans/keys-held-while-playing.md, section 5). The browser asks before leaving, and holds keys, only for the
// top page, so the shell does both with the kit's own code (`keepOpen`, nswp-sdk/keep-open) on the world's word that a
// round is being played. Over the Grove, at a desk, in Chrome and then in Playwright's Firefox and WebKit (WebKit is
// Safari's engine, not Safari):
//   - full screen from the shell's own "Full screen", by a real press: in Chrome the game's keys held with Escape and
//     never M; where Keyboard Lock isn't offered, the kit's one line, once, the first time Ctrl is pressed;
//   - with the round played and the shell's sheet up (the keys this page's own), Ctrl+S, Ctrl+D, Ctrl+F and Ctrl+R are
//     refused and the page isn't reloaded (typing in a box: see below, where it would be);
//   - while the round is played, leaving the page asks first (the browser's own question); through a door of the
//     world's it doesn't; once the round is over it doesn't;
//   - the world's frame is given nothing new.
//
// What is real: this checkout's build of the site under its built rules, the Grove's own build from the kit's
// repository (NSWP, at the release the site is on) under its own, every press and key, each browser's own full
// screen, Keyboard Lock and "Leave site?". Stand-ins: the world's code saying a round is played (one evaluate, as a
// world's code calls `setPlaying`), that the page has a mouse (a headless browser reports none), the relays (closed)
// and BitLogin (a blank page, at each address of its family, as the vendored client lists it). What a trial can't
// show: whether Ctrl+W really stays inside the page, since a scripted
// press never reaches the browser's own shortcuts. That is for the owner's own browser.
//
//   npm run build && npm run trial -- trials/shell-keep-open.mjs [chrome|firefox|webkit]
//   (NSWP: a checkout of the kit with its sites built; PW_OTHER: the folder of a playwright-core whose own Firefox and
//   WebKit are on this machine, as the kit's trials/keep-open.mjs takes it)
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED_LAUNCH } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const pwOther = process.env.PW_OTHER ? await import(`${process.env.PW_OTHER}/index.mjs`) : null;

const PORTAL = "https://portal.bitblocks.network";
const GROVE = "https://grove.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
// The Grove, and the world its first door leads to (the Airlock asks a world for its own files before it lets anyone
// through).
const WORLDS = Object.fromEntries(["grove", "gallery"].map((n) => [`https://${n}.bitblocks.network`, join(NSWP, "sites", n, "dist")]));
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
for (const [at, dir] of Object.entries(WORLDS)) if (!existsSync(join(dir, "index.html"))) throw new Error(`No build of ${at} in ${dir}: npm run build in the kit's checkout`);
// The kit's own list and line, read from the copy this site vendored.
const kit = readFileSync(join(DIST, "..", "vendor", "nswp", "sdk-types", "keep-open.d.ts"), "utf8");
const GAME_KEYS = [...kit.match(/GAME_KEYS: readonly \[([^\]]*)\]/)[1].matchAll(/"([A-Za-z0-9]+)"/g)].map((m) => m[1]);
const CANT_HOLD_KEYS = kit.match(/CANT_HOLD_KEYS = "([^"]+)"/)[1];
// BitLogin's family, read from the vendored client (public/vendor/bitlogin): the addresses that are one BitLogin, its
// passkeys' "bitlogin.network" (`const $ = "bitlogin.network", U = [...]`). Each is stood in for by a blank page: a
// world outside bitportal.network rightly asks bitlogin.network for its own signer (the kit's signer-site.ts
// `signerForPage`), the Grove's hidden "Signer" frame among them, and BitPortal asks login.bitportal.network. Anything
// outside the family is still "asked of anywhere else".
const BITLOGIN_FAMILY = (() => {
  const dir = join(DIST, "..", "public", "vendor", "bitlogin");
  const found = new Set();
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".js"))) {
    for (const m of readFileSync(join(dir, f), "utf8").matchAll(/=\s*"bitlogin\.network",\s*[\w$]+\s*=\s*\[([^\]]*)\]/g)) {
      for (const o of m[1].matchAll(/"(https:\/\/[^"]+)"/g)) found.add(o[1]);
    }
  }
  if (!found.has("https://bitlogin.network") || !found.has("https://login.bitportal.network")) {
    throw new Error(`BitLogin's family wasn't found in the vendored client as it was: ${JSON.stringify([...found])}`);
  }
  return [...found];
})();
const portal = servedFrom(DIST);
const worlds = Object.fromEntries(Object.entries(WORLDS).map(([at, dir]) => [at, servedFrom(dir)]));

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`);
};

const ENGINES = [
  { name: "chrome", type: pw.chromium, opts: { channel: "chrome", headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] } },
  { name: "firefox", type: (pwOther ?? pw).firefox, opts: { headless: true } },
  { name: "webkit", type: (pwOther ?? pw).webkit, opts: { headless: true } },
];
const only = process.argv[2];

for (const engine of ENGINES.filter((e) => !only || e.name === only)) {
  const n = (s) => `${engine.name}: ${s}`;
  const browser = await engine.type.launch(SEALED_LAUNCH(engine.type, engine.opts));
  try {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
    await ctx.addInitScript(() => {
      // A headless browser has no mouse to report. Each page is told it has one, as a desk does: a stand-in.
      const media = window.matchMedia.bind(window);
      window.matchMedia = (q) => (/pointer:\s*fine/.test(q) ? media("all") : media(q));
      if (window.top !== window) return;
      // The shell's page: what it asks of Keyboard Lock, and what became of each Ctrl press after its own listeners.
      window.__mark = Math.random();
      window.__asked = [];
      const kb = navigator.keyboard;
      if (kb?.lock) {
        const lock = kb.lock.bind(kb);
        kb.lock = (keys) => { window.__asked.push(`lock ${keys}`); return lock(keys).then(() => window.__asked.push("locked"), (e) => { window.__asked.push(`refused ${e?.name}`); throw e; }); };
      }
      window.__ctrl = [];
      addEventListener("keydown", (e) => { if (e.ctrlKey && e.code !== "ControlLeft") window.__ctrl.push([e.code, e.defaultPrevented]); });
    });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.close());
    const elsewhere = new Set();
    const navigations = [];
    await ctx.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      if (route.request().isNavigationRequest() && route.request().frame() === route.request().frame().page().mainFrame()) navigations.push(url.href);
      if (url.origin === PORTAL) return portal(route, url.pathname);
      if (worlds[url.origin]) return worlds[url.origin](route, url.pathname);
      if (BITLOGIN_FAMILY.includes(url.origin)) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      // The rooms' connection service, stood in (served.mjs): asked as a room is joined, since kit 0.138.0.
      if (url.origin === ICE_FROM) return iceStandIn(route);
      elsewhere.add(url.origin);
      return route.abort();
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    const dialogs = [];
    page.on("dialog", (d) => { dialogs.push(d.type()); void d.dismiss().catch(() => {}); });
    const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
    const ev = (fn, a) => page.evaluate(fn, a);
    await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent(`${GROVE}/`)}`, { timeout: 120000 });
    const world = () => page.frames().find((f) => f.url().startsWith(GROVE));
    const up = await until(() => ev(() => !!window.__bitportalShell?.below?.world?.sections?.length && !!window.__bitportalShell.kept), 120000);
    const ready = up && (await until(() => world()?.evaluate(() => window.__nswpTest?.state?.ready === true), 60000));
    if (!ready) {
      check(n("the Grove came up under the shell"), false, { up, frames: page.frames().map((f) => f.url().slice(0, 60)), errors });
      continue;
    }
    await ev(() => { window.__said = []; window.__bitportalShell.controls.onSay((t) => window.__said.push(t)); });
    seen[n("the shell's way of playing")] = await ev(() => window.__bitportalShell.controls.moving());
    const allow = await page.locator("iframe#view").getAttribute("allow");
    check(n("the world's frame is given nothing new"), allow === "xr-spatial-tracking *; microphone *; autoplay *; gamepad *; clipboard-write *; fullscreen 'none'", allow);

    // ---- Full screen, from the shell's own "Full screen": a real press where it is drawn.
    const hud = page.locator(".shell-menu");
    const full = hud.getByRole("button", { name: "Full screen" });
    const fullBox = (await until(() => full.isVisible(), 20000)) ? await full.boundingBox() : null;
    if (fullBox) await page.mouse.click(fullBox.x + fullBox.width / 2, fullBox.y + fullBox.height / 2);
    const filled = !!(await until(() => ev(() => !!document.fullscreenElement), 8000));
    const lockOffered = await ev(() => typeof navigator.keyboard?.lock === "function");
    seen[n("full screen")] = filled;
    seen[n("Keyboard Lock offered")] = lockOffered;
    check(n("the shell's own Full screen, pressed, fills the screen"), !!fullBox && filled, { fullBox, filled });
    if (lockOffered) {
      const asked = await until(() => ev(() => (window.__asked.includes("locked") && window.__asked.some((a) => a.startsWith("lock ") && a.includes("KeyW")) ? window.__asked.slice() : null)), 8000);
      const keys = ((asked ?? []).filter((a) => a.startsWith("lock ")).at(-1) ?? "").slice(5).split(",");
      check(n("in the shell's full screen at a desk the game's keys are held with Escape, never M"), filled && keys.includes("Escape") && !keys.includes("KeyM") && GAME_KEYS.every((k) => keys.includes(k)), { filled, asked: asked ?? (await ev(() => window.__asked.slice())) });
    }

    // ---- The world says a round is being played (its own code, as a game calls `setPlaying`).
    await world().evaluate(() => window.__nswpTest.controls.setPlaying(true));
    const heard = await until(() => ev(() => window.__bitportalShell.below.world?.playing === true), 8000);
    check(n("the shell hears the world say a round is being played"), !!heard, await ev(() => window.__bitportalShell.below.world?.playing ?? null));

    // ---- The sheet up, by a real press on Menu: the keys are this page's. Ctrl with a game key is refused here.
    const menuBox = await hud.getByRole("button", { name: /^Menu/ }).first().boundingBox();
    if (menuBox) await page.mouse.click(menuBox.x + menuBox.width / 2, menuBox.y + menuBox.height / 2);
    const sheetUp = await until(async () => (await page.locator('.shell-menu [role="tab"]:visible').count()) > 0, 8000);
    seen[n("the sheet up")] = !!sheetUp;
    await ev(() => (window.__ctrl.length = 0));
    await page.keyboard.down("Control");
    for (const k of ["s", "d", "f", "r"]) await page.keyboard.press(k);
    await page.keyboard.up("Control");
    await page.waitForTimeout(400);
    const refused = await ev(() => window.__ctrl.slice()).catch(() => null);
    const same = await ev(() => window.__mark).catch(() => null);
    check(n("with the round played, Ctrl+S, Ctrl+D, Ctrl+F and Ctrl+R are refused where the shell hears them, and the page isn't reloaded"), !!sheetUp && JSON.stringify(refused) === JSON.stringify([["KeyS", true], ["KeyD", true], ["KeyF", true], ["KeyR", true]]) && typeof same === "number", { sheetUp, refused, same });
    if (!lockOffered) {
      const said = await ev(() => window.__said.slice());
      check(n("where the keys can't be held, the kit's one line, once"), filled ? said.filter((t) => t === CANT_HOLD_KEYS).length === 1 : true, { filled, said });
    }

    // Typing isn't tried here: the shell has no box a visitor can type in until a room is joined (its one box is the
    // room's chat, drawn from the world's), and nobody joins with the relays closed. That a box being typed in gets
    // every key, Ctrl+A included, is the kit's own code, unchanged, and its trials/keep-open.mjs holds it.

    // ---- While the round is played, leaving the page asks first.
    await page.close({ runBeforeUnload: true });
    await page.waitForTimeout(1500);
    const open = !page.isClosed();
    check(n("while the round is played, leaving asks first (the browser's own question)"), dialogs.includes("beforeunload") && open, { dialogs: dialogs.slice(), open });
    if (open) {
      // Through a door of the world's, with the round still played: the frame goes on, this page stays, nothing asks.
      dialogs.length = 0;
      navigations.length = 0;
      const doors = await world().evaluate(() => window.__nswpTest.doors().length);
      await world().evaluate(() => void window.__nswpTest.goThrough(0));
      const onward = await until(() => page.frames().some((f) => { try { return new URL(f.url()).pathname.startsWith("/go/"); } catch { return false; } }), 20000);
      await page.waitForTimeout(800);
      check(n("through a door of the world's, with the round played, nothing asks and the page stays"), doors > 0 && !!onward && !dialogs.includes("beforeunload") && navigations.length === 0, { doors, onward, dialogs: dialogs.slice(), navigations: navigations.slice() });
      // Once no round is being played, nothing asks.
      dialogs.length = 0;
      const notPlayed = await until(() => ev(() => window.__bitportalShell.below.world?.playing !== true), 20000);
      await page.close({ runBeforeUnload: true });
      await new Promise((r) => setTimeout(r, 1500));
      check(n("once no round is being played, leaving doesn't ask"), !!notPlayed && !dialogs.includes("beforeunload") && page.isClosed(), { notPlayed, dialogs: dialogs.slice(), closed: page.isClosed() });
    }
    // WebKit reports a framed world asking about full screen where its frame may not fill it (`fullscreen 'none'`, as
    // always) as an error in that world: the world's, not this page's. Kept, and said apart.
    const worldsOwn = errors.filter((e) => /Permission policy 'Fullscreen' check failed for document with origin 'https: \/grove\./.test(e));
    if (worldsOwn.length) seen[n("the Grove's own errors (its frame may not fill the screen)")] = worldsOwn.length;
    check(n("no page errors of the shell's"), errors.length === worldsOwn.length, errors.filter((e) => !worldsOwn.includes(e)));
    check(n("nothing was asked of anywhere else"), elsewhere.size === 0, [...elsewhere]);
    await ctx.close();
  } finally {
    await browser.close();
  }
}
console.log(JSON.stringify({ results, seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
