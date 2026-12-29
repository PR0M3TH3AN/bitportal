// A world comes up after a page that never said a word: its menu is there, and nothing of it is left over the next page.
// From kit 0.187.0 on, the client's end of the menu asks the page in the frame where it lets go of one at a load, and a
// page on that kit says `here` again and describes itself again (src/shell/whose-word.ts, `isUp`).
//   - back: a world, a silent page that BitPortal clears, and Back: the world has its menu again, and is in sight;
//   - on: a silent page that goes on to a world by itself within its time: the world has its menu, and is in sight;
//   - after either, another silent page: covered, cleared and said, with none of the world's rows.
// Real: this build under its own rules, the kit's own files in the worlds' pages, real clicks. Made up: the worlds' sites.
// Run: npm run build && [DIST=<another build>] [ONLY=back,on] [SHOTS=<folder>] npm run trial -- trials/answers-here.mjs
import { build } from "esbuild";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = process.env.DIST ?? join(ROOT, "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
setTimeout(() => { console.log("FAIL the trial took more than four minutes"); process.exit(1); }, 240_000).unref();
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const until = async (ask, ms = 20000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await sleep(60); } };

const fail = [];
let count = 0;
const check = (name, ok, got) => {
  count++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};

const MOSS = "https://moss-world.example";
const SILENT = "https://silent-page.example";
const OTHER = "https://other-silent.example";
/** The world's own code: a menu of one row, handed to the client above by the kit this checkout carries. */
const kit = (await build({
  stdin: { resolveDir: ROOT, contents: `
    import { createControls } from "nswp-sdk/ui";
    import { portAbove } from "nswp-sdk/menu-above";
    const controls = createControls({ title: "Moss Hollow" });
    controls.add({ id: "moss-lamp", section: "main", icon: "door", label: "Light the lamp", act: () => {} });
    window.__above = portAbove(controls);` },
  bundle: true, write: false, format: "esm", target: "es2022",
  alias: { "@nswp/core": join(ROOT, "vendor/nswp/nswp-core.js"), "nswp-sdk/ui": join(ROOT, "vendor/nswp/sdk/ui.js"), "nswp-sdk/menu-above": join(ROOT, "vendor/nswp/sdk/menu-above.js") },
})).outputFiles[0].text;
const looks = "<style>body{margin:0;font:20px system-ui;background:#134;color:#fff}a{display:block;margin:120px 40px;padding:20px;background:#256;color:#fff}</style>";
const pages = {
  [MOSS]: `<!doctype html><meta charset="utf-8"><title>Moss Hollow</title>${looks}<h1>Moss Hollow</h1><a id="on" href="${OTHER}/">Go on</a><script type="module" src="/world.js"></script>`,
  // Goes on to the world by itself, once, where it was asked to.
  [SILENT]: `<!doctype html><title>Silent</title>${looks}<h1>Says nothing</h1><script>if (location.hash === "#on") setTimeout(() => location.assign("${MOSS}/"), 1500);</script>`,
  [OTHER]: `<!doctype html><title>Other</title>${looks}<h1>Says nothing either</h1>`,
};

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

async function visit(to) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  await ctx.addInitScript((shown) => {
    try {
      localStorage.setItem("bitpulse.usage.v1", "off"); localStorage.setItem("bitpulse.usage.words", "3"); localStorage.setItem("bitportal:told-prototype", String(Date.now()));
      sessionStorage.setItem("bitportal:shell-shown", JSON.stringify(shown));
    } catch { /* a page with no storage */ }
  }, [MOSS, SILENT]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  const v = { ctx, errors: [], pages: [] };
  await ctx.route("**/*", async (route) => {
    const request = route.request(), url = new URL(request.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (request.isNavigationRequest()) v.pages.push(url.origin === PORTAL ? url.pathname : url.origin);
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === MOSS && url.pathname === "/world.js") return route.fulfill({ status: 200, contentType: "text/javascript", body: kit });
    if (pages[url.origin] && url.pathname === "/") return route.fulfill({ status: 200, contentType: "text/html", headers: { "content-security-policy": `frame-ancestors ${PORTAL}` }, body: pages[url.origin] });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname).catch(() => {});
  });
  v.page = await ctx.newPage();
  v.page.on("pageerror", (e) => v.errors.push(String(e).slice(0, 200)));
  /** What stands now: the world's row as the menu has it, the cover over the frame and its words, the page in the frame. */
  v.now = async () => ({
    ...(await v.page.evaluate(() => {
      const cover = document.querySelector(".shell-cover");
      const rows = window.__bitportalShell?.below.port.view().sections.flatMap((s) => s.items.map((i) => i.label)) ?? null;
      return { row: rows?.includes("Light the lamp") ?? null, covered: !!cover && !cover.hidden, words: cover && !cover.hidden ? cover.innerText.trim().slice(0, 200) : "" };
    })),
    frame: v.page.frames().filter((f) => f.parentFrame() === v.page.mainFrame()).map((f) => { try { return new URL(f.url()).origin; } catch { return f.url(); } }),
  });
  v.world = () => v.page.frames().find((f) => f.url().startsWith(`${MOSS}/`));
  v.shot = (name) => (process.env.SHOTS ? v.page.screenshot({ path: join(process.env.SHOTS, `answers-here-${name}.png`) }).catch(() => {}) : null);
  await v.page.goto(`${PORTAL}/shell/#to=${encodeURIComponent(to)}&fill=1`, { waitUntil: "commit", timeout: 60000 });
  return v;
}
/** The world is in sight with its row in the menu, and stays so: longer than a silent page is given. */
const upWithMenu = async (name, v) => {
  const up = await until(async () => { const n = await v.now(); return n.row && !n.covered && v.world() ? n : null; });
  check(`${name}: the world is in sight, with its row in the menu`, !!up, { now: await v.now(), pages: v.pages });
  await sleep(6000);
  const still = await v.now();
  await v.shot(`${name}-world`);
  check(`${name}: and six seconds later`, still.row === true && !still.covered, still);
};
/** Its link to a page that never says a word: covered, then cleared and said, and the world's row is gone. */
const silentAfter = async (name, v) => {
  await v.world().click("#on", { timeout: 10000 });
  await until(() => v.pages.includes(OTHER));
  const covered = await until(async () => (await v.now()).covered, 3000);
  check(`${name}: the silent page after it is covered`, !!covered, await v.now());
  const said = await until(async () => /somewhere BitPortal doesn't show/.test((await v.now()).words), 9000);
  const now = await v.now();
  await v.shot(`${name}-silent`);
  check(`${name}: and it is said that BitPortal doesn't show it`, !!said, now);
  check(`${name}: nothing of the world's menu is left over it`, now.row === false, now);
};

const cases = {
  back: async (name) => {
    const v = await visit(`${MOSS}/`);
    await upWithMenu(`${name}, first`, v);
    await silentAfter(`${name}, first`, v);
    v.pages.length = 0;
    await v.page.locator(".shell-cover").getByRole("button", { name: "Back", exact: true }).click({ timeout: 5000 });
    await upWithMenu(`${name}, again`, v);
    await silentAfter(`${name}, again`, v);
    return v;
  },
  on: async (name) => {
    const v = await visit(`${SILENT}/#on`);
    await upWithMenu(name, v);
    await silentAfter(name, v);
    return v;
  },
};
const only = process.env.ONLY?.split(",");
for (const [name, run] of Object.entries(cases)) if (!only || only.includes(name)) {
  try {
    const v = await run(name);
    check(`${name}: no page errors`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  } catch (e) { check(`${name}: ran to its end`, false, String(e).slice(0, 400)); }
}
await browser.close();
console.log(fail.length ? `\n${fail.length} of ${count} FAILED:\n  ${fail.join("\n  ")}` : `\nall ${count} checks passed`);
process.exit(fail.length ? 1 : 0);
