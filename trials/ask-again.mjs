// A file loaded only when it is wanted, refused and then served: a second press has to work without opening the page again
// (src/shared/ask-again.ts; found by BitLogin, 2026-12-22: browsers remember a failed `import()` and don't ask twice).
//   - the front page's "Your doors": its file refused while nobody asked, nothing is said; refused at a press, the words;
//     pressed again, the list opens, fetched under a new address;
//   - the same with a file which THAT file imports refused once: the list opens, or a Reload is offered, and works. It
//     prints which: what a browser remembers there was not measured before;
//   - Cyberspace from the room, and by its own address: refused once, the words, and the door's row pressed again leads in.
// Every request for each file is counted and printed.
// Not tried here: the Agents chat and its headset panel, which need a computer's stand-in (trials/agents.mjs).
//
// What is real: the build under its built rules, every press. Made up: the relays (empty), BitLogin (blank).
//   npm run build && npm run trial -- trials/ask-again.mjs          BROWSER=firefox or webkit, for the front page alone
import { existsSync, mkdirSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED_LAUNCH } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp";
mkdirSync(SHOTS, { recursive: true });
const WHICH = process.env.BROWSER ?? "chromium";
setTimeout(() => { console.log("FAIL not over in nine minutes"); process.exit(1); }, 540000).unref();

let failed = 0;
const check = (name, ok, got) => { if (!ok) failed++; console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`); };
const importsOf = (file) => [...readFileSync(join(DIST, file), "utf8").matchAll(/(?:from|import)\s*"(?:\.\/|\/)?(?:chunks\/)?(chunk-[^"/]+\.js)"/g)].map((m) => m[1]);
const chunk = (name) => { const f = readdirSync(join(DIST, "chunks")).find((x) => x.startsWith(`${name}-`) && x.endsWith(".js")); if (!f) throw new Error(`no ${name} file in this build`); return f; };

const drawing = WHICH === "chromium" ? { channel: "chrome", args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] } : {};
const browser = await pw[WHICH].launch(SEALED_LAUNCH(pw[WHICH], { headless: true, ...drawing }));
try {
  /** A page of the site, with `file` refused the first `times` times it is asked for. `asked` lists every request for it. */
  const open = async (path, file, times) => {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
    const asked = [];
    await ctx.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      if (url.origin === ICE_FROM) return iceStandIn(route);
      if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
      if (url.origin !== PORTAL) return route.abort();
      if (url.pathname.endsWith(`/${file}`)) {
        asked.push(`${url.search || "plain"}${asked.length < times ? " refused" : ""}`);
        if (asked.length <= times) return route.abort("connectionfailed");
      }
      return portal(route, url.pathname);
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    const until = async (ask, ms = 20000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(100); } };
    await page.goto(`${PORTAL}${path}`, { timeout: 120000 });
    return { ctx, page, asked, errors, until };
  };
  const press = async (page, locator) => { await locator.waitFor({ state: "visible", timeout: 30000 }); const b = await locator.boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); };

  // ---- "Your doors", its own file: refused as the page idles, and at the first press.
  const listOpen = (v) => v.page.locator('dialog[open][aria-label="Your doors"]').isVisible();
  const words = (v) => v.page.locator("#doors-failed").textContent({ timeout: 300 }).catch(() => null);
  {
    const v = await open("/", chunk("later"), 2);
    const doors = v.page.locator("#jump-button");
    await v.until(() => v.asked.length >= 1);
    await v.page.waitForTimeout(500);
    check("Your doors: refused before anyone asked, nothing is said", (await words(v)) === null, await words(v));
    await press(v.page, doors);
    const said = await v.until(() => words(v));
    check("refused at a press: it says so, and to press again", /couldn’t load\. Check your connection, then press Your doors again/.test(said ?? ""), said);
    await v.page.screenshot({ path: join(SHOTS, "ask-again-doors.png") });
    await press(v.page, doors);
    check("pressed again: the list opens, and the words are gone", !!(await v.until(() => listOpen(v))) && (await words(v)) === null, { words: await words(v), asked: v.asked });
    check("asked for three times, each time under a new address", v.asked.length === 3 && new Set(v.asked.map((a) => a.replace(" refused", ""))).size === 3, v.asked);
    console.log(`     asked: ${v.asked.join(", ")}`);
    check("no errors", v.errors.length === 0, v.errors);
    await v.ctx.close();
  }

  // ---- The same, where a file it imports was refused once.
  {
    const here = new Set(importsOf("landing.js"));
    const inner = importsOf(`chunks/${chunk("later")}`).filter((f) => !here.has(f)).sort((a, b) => readFileSync(join(DIST, "chunks", b)).length - readFileSync(join(DIST, "chunks", a)).length)[0];
    const v = await open("/", inner, 1);
    const doors = v.page.locator("#jump-button");
    await v.until(() => v.asked.length >= 1);
    await v.page.waitForTimeout(500);
    const reload = v.page.locator("#doors-failed button");
    let presses = 0;
    for (; presses < 3 && !(await listOpen(v)) && !(await reload.isVisible()); ) { presses++; await press(v.page, doors); await v.until(async () => (await listOpen(v)) || (await words(v)) !== null, 8000); await v.page.waitForTimeout(500); }
    const opened = await listOpen(v);
    console.log(`     a file it imports, refused once (${inner}): ${opened ? "the list opened" : "it stayed failed"} after ${presses} presses; asked: ${v.asked.join(", ")}`);
    if (!opened) {
      check("a file it imports stays failed: Reload is offered", await reload.isVisible(), await words(v));
      await v.page.screenshot({ path: join(SHOTS, "ask-again-reload.png") });
      await press(v.page, reload);
      await v.until(async () => (await words(v)) === null);
      await press(v.page, doors);
      check("Reload, and pressed again: the list opens", !!(await v.until(() => listOpen(v))), { words: await words(v), asked: v.asked });
    } else check("a file it imports, refused once: a press opens the list", true);
    await v.ctx.close();
  }

  // ---- Cyberspace, from the room and by its own address.
  if (WHICH === "chromium") for (const [from, path] of [["the room", "/walk/"], ["its own address", "/walk/cyberspace/"]]) {
    const v = await open(path, chunk("cyberspace"), 1);
    const room = () => v.page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    const ev = (fn) => room()?.evaluate(fn);
    const inRoom = () => ev(() => { const h = window.__bitportalTest; return h?.state?.ready === true && h.crossing() === "none" && !h.cyberspace().inside; });
    const said = () => v.page.evaluate(() => { const find = (n) => { for (const e of n.querySelectorAll("*")) { const i = e.shadowRoot && find(e.shadowRoot); if (i) return i; if (!e.children.length && e.textContent.includes("Cyberspace didn’t open")) return e.textContent.trim(); } return null; }; return find(document); });
    const row = v.page.locator(".shell-menu").getByRole("button", { name: /Cyberspace/ }).first();
    if (path === "/walk/") { await v.until(inRoom, 90000); await press(v.page, row); }
    check(`Cyberspace, from ${from}, refused once: it says so`, !!(await v.until(said, 90000)), { asked: v.asked });
    await v.page.screenshot({ path: join(SHOTS, `ask-again-cyberspace-${path === "/walk/" ? "room" : "address"}.png`) });
    check(`from ${from}: they are in the room`, !!(await v.until(inRoom, 30000)));
    await press(v.page, row);
    check(`from ${from}: pressed again, they are in Cyberspace`, !!(await v.until(() => ev(() => window.__bitportalTest.cyberspace().inside), 60000)), { asked: v.asked });
    check(`from ${from}: asked for twice, the second time under a new address`, v.asked.length === 2 && v.asked[1] === "?again=2", v.asked);
    console.log(`     asked: ${v.asked.join(", ")}`);
    check(`from ${from}: no errors`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  }
} finally {
  await browser.close();
}
console.log(failed ? `\n${failed} FAILED` : "\nall as it should be");
process.exit(failed ? 1 : 0);
