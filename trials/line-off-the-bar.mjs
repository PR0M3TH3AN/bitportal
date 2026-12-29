// The line said once in somebody else's world ("BitPortal never asks you to sign in or pay inside a world.") lies over
// nothing of the menu: not the bar's keys, not the name plate, not the menu's button. At a desk, on a phone upright and on
// its side, and on a small phone. Looked at every 50 ms for as long as it stands. While a world says a headset is
// presenting, its time stands still: nobody would see it, and a world that only says so can't keep it from anybody.
// Real: this build under its own rules, the kit's own files in the world's page. Made up: the world's site, and its word
// that a headset is presenting.
// Run: npm run build && [DIST=<another build>] [ONLY=desk,phone] [SHOTS=<folder>] npm run trial -- trials/line-off-the-bar.mjs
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
const WORDS = "BitPortal never asks you to sign in or pay inside a world.";
const kit = (await build({
  stdin: { resolveDir: ROOT, contents: `
    import { createControls } from "nswp-sdk/ui";
    import { portAbove } from "nswp-sdk/menu-above";
    const controls = createControls({ title: "Moss Hollow" });
    for (const [i, name] of ["Light the lamp", "Ring the bell", "Open the gate"].entries()) controls.add({ id: "moss-" + i, section: "main", icon: "door", label: name, hotbar: true, act: () => {} });
    window.__vr = location.hash === "#vr";
    window.__above = portAbove(controls, { state: () => ({ headset: { supported: true, presenting: window.__vr } }) });` },
  bundle: true, write: false, format: "esm", target: "es2022",
  alias: { "@nswp/core": join(ROOT, "vendor/nswp/nswp-core.js"), "nswp-sdk/ui": join(ROOT, "vendor/nswp/sdk/ui.js"), "nswp-sdk/menu-above": join(ROOT, "vendor/nswp/sdk/menu-above.js") },
})).outputFiles[0].text;
const world = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Moss Hollow</title><style>body{margin:0;background:#134}</style><script type="module" src="/world.js"></script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

async function visit(o, hash = "") {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...o });
  await ctx.addInitScript((shown) => {
    try {
      localStorage.setItem("bitpulse.usage.v1", "off"); localStorage.setItem("bitpulse.usage.words", "3"); localStorage.setItem("bitportal:told-prototype", String(Date.now()));
      sessionStorage.setItem("bitportal:shell-shown", JSON.stringify(shown));
    } catch { /* a page with no storage */ }
    if (window !== window.top) return;
    // Every look at the line while it stands, with whatever of the menu it lies over.
    const seen = (window.__line = { looks: 0, over: {}, words: "", bar: 0, first: 0, last: 0, box: null });
    setInterval(() => {
      const line = document.querySelector(".shell-line");
      if (!line || line.hidden) return;
      const a = line.getBoundingClientRect(), root = document.querySelector(".shell-menu nswp-hud")?.shadowRoot;
      seen.looks++; seen.words = line.textContent; seen.last = Date.now(); seen.first ||= seen.last;
      seen.box = [a.left, a.top, a.right, a.bottom].map(Math.round);
      seen.bar = Math.max(seen.bar, [...(root?.querySelectorAll(".hotbar button") ?? [])].filter((k) => k.getBoundingClientRect().width).length);
      for (const part of root?.querySelectorAll(".hotbar button, .hotbar, .id, .menu, .full") ?? []) {
        const b = part.getBoundingClientRect();
        if (!b.width || !b.height || getComputedStyle(part).visibility === "hidden") continue;
        if (a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom) { const n = part.getAttribute("aria-label") || part.className; seen.over[n] = (seen.over[n] ?? 0) + 1; }
      }
    }, 50);
  }, [MOSS]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  const v = { ctx, errors: [] };
  await ctx.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === MOSS && url.pathname === "/world.js") return route.fulfill({ status: 200, contentType: "text/javascript", body: kit });
    if (url.origin === MOSS && url.pathname === "/") return route.fulfill({ status: 200, contentType: "text/html", headers: { "content-security-policy": `frame-ancestors ${PORTAL}` }, body: world });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname).catch(() => {});
  });
  v.page = await ctx.newPage();
  v.page.on("pageerror", (e) => v.errors.push(String(e).slice(0, 200)));
  v.line = () => v.page.evaluate(() => window.__line);
  v.world = () => v.page.frames().find((f) => f.url().startsWith(`${MOSS}/`));
  await v.page.goto(`${PORTAL}/shell/#to=${encodeURIComponent(`${MOSS}/${hash}`)}&fill=1`, { waitUntil: "commit", timeout: 60000 });
  return v;
}
const flat = (o) => async (name) => {
  const v = await visit(o);
  check(`${name}: the line is said, with the bar's keys there`, !!(await until(async () => { const l = await v.line(); return l.words === WORDS && l.bar >= 3; })), await v.line());
  await sleep(1500);
  if (process.env.SHOTS) await v.page.screenshot({ path: join(process.env.SHOTS, `line-off-the-bar-${name}.png`) }).catch(() => {});
  await until(async () => { const l = await v.line(); return l.last && Date.now() - l.last > 1500; });
  const l = await v.line();
  console.log(`     ${name}: ${l.looks} looks in ${l.last - l.first} ms, at ${l.box}`);
  check(`${name}: it lay over nothing of the menu, not for a moment`, l.looks > 40 && Object.keys(l.over).length === 0, l);
  check(`${name}: whole in the view`, l.box && l.box[0] >= 0 && l.box[1] >= 0 && l.box[2] <= o.viewport.width && l.box[3] <= o.viewport.height, l.box);
  check(`${name}: gone after its eight seconds`, l.last - l.first > 6500 && l.last - l.first < 12000, l.last - l.first);
  return v;
};
const phone = { isMobile: true, hasTouch: true };
const cases = {
  desk: flat({ viewport: { width: 1280, height: 800 } }),
  phone: flat({ viewport: { width: 375, height: 812 }, ...phone }),
  side: flat({ viewport: { width: 812, height: 375 }, ...phone }),
  small: flat({ viewport: { width: 320, height: 568 }, ...phone }),
  headset: async (name) => {
    const v = await visit({ viewport: { width: 1280, height: 800 } }, "#vr");
    const up = await until(() => v.page.evaluate(() => window.__bitportalShell?.below.world?.state.headset.presenting === true));
    check(`${name}: the world says a headset is presenting`, !!up);
    await sleep(12000);
    const kept = () => v.page.evaluate(() => localStorage.getItem("bitportal:stranger-line"));
    const l = await v.line();
    check(`${name}: longer than its eight seconds, the line is still up`, Date.now() - l.last < 1500 && l.last - l.first > 9000, l);
    if (process.env.SHOTS) await v.page.screenshot({ path: join(process.env.SHOTS, `line-off-the-bar-${name}.png`) }).catch(() => {});
    await v.world().evaluate(() => { window.__vr = false; });
    const out = Date.now();
    check(`${name}: once they are out it goes after its time, and is kept as said`, !!(await until(async () => { const n = await v.line(); return n.last - out > 4000 && Date.now() - n.last > 1500; })) && (await kept()) === "1", { line: await v.line(), out });
    check(`${name}: over nothing of the menu`, Object.keys((await v.line()).over).length === 0, await v.line());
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
