// Somebody opens BitPortal in the seconds a new version goes live: the page they got is the old one, and the files it asks
// for next are gone. The host keeps one version's files at a time, so each of them answers "not found".
//   - the place's own page, by its address; the page that keeps the screen; the place in its frame; Cyberspace's own file,
//     asked for once the page runs; the Airlock, on the way through a door: each loads itself again once, by itself, and
//     they come to where they were going, the door's address included;
//   - the files stay gone: loaded again once and never a second time; then it is said, with "Try again", which opens it;
//   - the site doesn't answer at all: nothing is loaded again (the browser's own error page would take the sign's place);
//   - in a headset's browser: nothing is loaded again without a press, since that would end the headset's session.
// Real: this build's pages under their own rules, real taps. Made up: the old version, which is this build with its files
// under other names; the moment the new one goes live; the headset, which is only a browser's name for itself.
// Run: npm run build && [DIST=<another build>] [ONLY=a,b] [SHOTS=<folder>] npm run trial -- trials/release-while-loading.mjs
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, rulesOf, SIGN_IN_ORIGIN, TYPES } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const WORLD = "https://world.example";
const DIST = process.env.DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "opening.js"))) throw new Error("Build first: npm run build");
setTimeout(() => { console.log("FAIL the trial took more than eight minutes"); process.exit(1); }, 480_000).unref();
const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
const until = async (ask, ms = 45000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await sleep(80); } };

const fail = [];
let count = 0;
const check = (name, ok, got) => {
  count++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 1200)}`}`);
};

/** The version now live, and the one before it: the same files, each chunk under another name wherever it is written. */
const now = servedFrom(DIST);
const rules = rulesOf(DIST);
const chunks = readdirSync(join(DIST, "chunks")).filter((f) => f.endsWith(".js"));
const everyName = new RegExp(chunks.map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g");
const before = (route, path) => {
  const file = join(DIST, path.replace("/chunks/old-", "/chunks/"));
  if (extname(path) !== ".js" || !existsSync(file)) return now(route, path);
  return route.fulfill({ status: 200, contentType: TYPES[".js"], headers: rules(path), body: readFileSync(file, "utf8").replace(everyName, (f) => `old-${f}`) });
};

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 };

/** What is seen of a sign that says it failed, in one page. */
const failedSign = () => {
  const box = document.getElementById("opening");
  if (!box || box.hidden || !box.classList.contains("failed") || getComputedStyle(box).position !== "fixed") return null;
  const words = box.querySelector(".opening-failed"), again = box.querySelector(".opening-again");
  const seen = (e) => !!e?.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
  return seen(words) ? { words: words.textContent.trim(), button: seen(again) } : null;
};

/**
 * One visit. The new version goes live once `last(path, inFrame)` has been answered from the old one; `afterwards(path)`
 * says what the site then answers for a path: nothing said (the new version), "gone", or "silent".
 */
async function visit(path, last, { how = {}, afterwards = () => null, at = "after" } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...PHONE, ...how });
  await ctx.addInitScript(() => { try { localStorage.setItem("bitpulse.usage.v1", "off"); localStorage.setItem("bitpulse.usage.words", "3"); localStorage.setItem("bitportal:told-prototype", String(Date.now())); } catch { /* a page with no storage */ } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  const v = { ctx, live: false, gone: [], pages: [], signs: [], afterwards };
  await ctx.route("**/*", async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin !== PORTAL) return route.abort();
    const inFrame = (() => { try { return request.frame() !== v.page.mainFrame(); } catch { return false; } })();
    if (request.isNavigationRequest()) v.pages.push(`${inFrame ? "frame " : ""}${url.pathname}`);
    const turns = !v.live && last(url.pathname, inFrame);
    if (turns && at === "before") v.live = true;
    if (!v.live) {
      if (turns) v.live = true;
      return before(route, url.pathname).catch(() => {});
    }
    const what = v.afterwards(url.pathname);
    if (what === "silent") return route.abort("failed");
    if (url.pathname.startsWith("/chunks/old-")) v.gone.push(url.pathname);
    if (what === "gone") return route.fulfill({ status: 404, contentType: "text/plain", body: "not here" }).catch(() => {});
    return now(route, url.pathname).catch(() => {});
  });
  v.page = await ctx.newPage();
  const each = async (ask) => (await Promise.all(v.page.frames().filter((f) => f.url().startsWith(PORTAL)).map((f) => Promise.race([f.evaluate(ask).catch(() => null), sleep(1500).then(() => null)])))).find(Boolean) ?? null;
  v.each = each;
  /** The place that is up, by its own word. */
  v.place = () => each(() => { const t = window.__bitportalTest; return t?.state?.ready === true ? { path: location.pathname, place: t.state.place } : null; });
  /** Looked for all along: a sign that says it failed, however short. */
  let looking = true;
  v.looks = (async () => { while (looking) { const s = await each(failedSign); if (s && v.signs.at(-1)?.words !== s.words) v.signs.push(s); await sleep(80); } })();
  v.over = async () => { looking = false; await v.looks; await ctx.close(); };
  v.shot = (name) => (process.env.SHOTS ? v.page.screenshot({ path: join(process.env.SHOTS, `release-${name}.png`) }).catch(() => {}) : null);
  await v.page.goto(`${PORTAL}${path}`, { waitUntil: "commit", timeout: 60000 }).catch(() => {});
  return v;
}

const inCyberspace = (p) => p?.path === "/walk/cyberspace/" && p.place === "cyberspace";
/** Cyberspace drawn, and nothing of the loading picture left over it: neither the page's own nor the one around it. */
const inSight = (v) => until(async () => (await v.each(() => location.pathname === "/walk/cyberspace/" && document.body.dataset.inSight !== undefined && !document.getElementById("opening"))) && !(await v.each(() => { const c = document.querySelector(".shell-cover"); return !!c && !c.hidden; })), 20000);
/** The menu of the page around it is theirs: its button and the bar are in sight with nothing over them, and the place's name stands above. */
const menuThere = (v) => until(() => v.page.mainFrame().evaluate(() => {
  const root = document.querySelector(".shell-menu nswp-hud")?.shadowRoot;
  const top = (b) => { const r = b.getBoundingClientRect(); const at = r.width && root.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!at && (at === b || b.contains(at)); };
  const named = (words) => [...(root?.querySelectorAll("button") ?? [])].some((b) => words.test((b.getAttribute("aria-label") || b.textContent).trim()) && top(b));
  const plate = [...(root?.querySelectorAll("*") ?? [])].some((e) => !e.children.length && e.textContent.trim() === "Cyberspace" && e.checkVisibility() && e.getBoundingClientRect().width > 0 && e.getBoundingClientRect().bottom < innerHeight / 4);
  return named(/^Menu/) && named(/^Home/) && plate;
}), 8000);
/** The new version goes live as the page loads: they come to Cyberspace by themselves, and see nothing of it. */
const byItself = async (name, path, last, how) => {
  const v = await visit(path, last, how);
  const there = await until(async () => { const p = await v.place(); return inCyberspace(p) ? p : null; });
  const seen = !!there && (await inSight(v));
  if (seen) await sleep(1000);
  await v.shot(name);
  check(`${name}: files of the old version were asked for and gone (the trial's own condition)`, v.gone.length > 0, v.pages);
  check(`${name}: they come to Cyberspace with no press`, !!there, { place: await v.place(), pages: v.pages, signs: v.signs });
  check(`${name}: Cyberspace is what they see, and the loading picture is gone`, !!seen, { place: await v.place(), pages: v.pages });
  check(`${name}: the menu, its bar and the name plate are there`, !!(await menuThere(v)), await v.each(() => !!document.querySelector(".shell-menu")));
  check(`${name}: nothing tells them it didn't load`, v.signs.length === 0, v.signs);
  console.log(`     ${name}: pages asked for ${JSON.stringify(v.pages)}, said ${JSON.stringify(v.signs)}`);
  await v.over();
};
const LINK = "/shell/#to=%2Fwalk%2Fcyberspace%2F&fill=1";

const cases = {
  "own-page": (name) => byItself(name, "/walk/cyberspace/", (p, inFrame) => p === "/walk/main.js" && !inFrame),
  keeper: (name) => byItself(name, LINK, (p) => p === "/shell/main.js"),
  frame: (name) => byItself(name, LINK, (p, inFrame) => p === "/walk/main.js" && inFrame),
  // The page runs, and Cyberspace's own file is the first that is gone.
  "cyberspace-file": (name) => byItself(name, LINK, (p) => /^\/chunks\/old-cyberspace-/.test(p), { at: "before" }),
  // On the way through a door: the Airlock's page has the address of the world in its own.
  airlock: async (name) => {
    const v = await visit(`/go/#to=${encodeURIComponent(`${WORLD}/a/room?x=1`)}`, (p) => p === "/go/airlock.js");
    const card = await until(() => v.each(() => { const c = document.querySelector("#main section.card:not(#landing)"); return c && c.offsetParent && /world\.example/.test(c.innerText) && /Continue to/.test(c.innerText) ? c.innerText.slice(0, 300) : null; }), 25000);
    await v.shot(name);
    check(`${name}: files of the old version were asked for and gone (the trial's own condition)`, v.gone.length > 0, v.pages);
    check(`${name}: the card comes with no press, and names the world they were going to`, !!card, { pages: v.pages, url: v.page.url(), seen: await v.each(() => document.body.innerText.slice(0, 200)) });
    console.log(`     ${name}: pages asked for ${JSON.stringify(v.pages)}`);
    await v.over();
  },
  // It isn't only for the moment: once is all it does by itself.
  "stays-gone": async (name) => {
    const v = await visit(LINK, (p, inFrame) => p === "/walk/main.js" && inFrame, { afterwards: (p) => (p === "/walk/main.js" ? "gone" : null) });
    const said = await until(() => v.signs.at(-1));
    await sleep(6000);
    const asked = v.pages.filter((p) => p === "frame /walk/cyberspace/").length;
    await v.shot(name);
    check(`${name}: loaded again once, and never a second time`, asked === 2, v.pages);
    check(`${name}: then it is said, with "Try again"`, said?.button === true, v.signs);
    v.afterwards = () => null;
    for (const f of v.page.frames()) { const b = f.locator(".opening-again"); if (await b.isVisible().catch(() => false)) { await b.tap().catch(() => {}); break; } }
    const there = await until(async () => inCyberspace(await v.place()));
    check(`${name}: "Try again" opens it once the files are there`, !!there, { place: await v.place(), pages: v.pages });
    check(`${name}: and the menu, its bar and the name plate are there`, !!there && !!(await inSight(v)) && !!(await menuThere(v)), v.pages);
    await v.shot(`${name}-again`);
    await v.over();
  },
  // A guard: up as ever, and then loaded again in the frame, with no release: the menu stays theirs.
  "frame-reloaded": async (name) => {
    const v = await visit(LINK, () => false);
    const up = !!(await until(async () => inCyberspace(await v.place()))) && !!(await inSight(v));
    check(`${name}: Cyberspace is up, with the menu, its bar and the name plate`, up && !!(await menuThere(v)), v.pages);
    const frame = v.page.frames().find((f) => new URL(f.url(), PORTAL).pathname === "/walk/cyberspace/");
    await frame.evaluate(() => { window.__before = true; setTimeout(() => location.reload(), 50); });
    const again = await until(() => v.each(() => location.pathname === "/walk/cyberspace/" && !window.__before && window.__bitportalTest?.state?.ready === true));
    check(`${name}: loaded again in the frame, they are there with the menu, its bar and the name plate`, !!again && !!(await inSight(v)) && !!(await menuThere(v)), v.pages);
    await v.shot(name);
    await v.over();
  },
  // A guard: nothing loads itself again into the browser's own error page.
  "no-answer": async (name) => {
    const v = await visit("/walk/cyberspace/", (p, inFrame) => p === "/walk/main.js" && !inFrame, { afterwards: () => "silent" });
    const said = await until(() => v.signs.at(-1), 15000);
    await sleep(3000);
    check(`${name}: the page isn't loaded again`, v.pages.length === 1, v.pages);
    check(`${name}: it is said, with "Try again"`, said?.button === true, v.signs);
    await v.over();
  },
  // A guard: whatever the page can't know about the headset, it never ends its session by itself.
  headset: async (name) => {
    const v = await visit("/walk/cyberspace/", (p, inFrame) => p === "/walk/main.js" && !inFrame, { how: { isMobile: false, viewport: { width: 1024, height: 640 }, userAgent: "Mozilla/5.0 (X11; Linux x86_64; Quest 3) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/36.0 Chrome/140.0.0.0 VR Safari/537.36" } });
    const said = await until(() => v.signs.at(-1), 15000);
    await sleep(4000);
    check(`${name}: the page isn't loaded again without a press`, v.pages.length === 1 && v.gone.length > 0, { pages: v.pages, gone: v.gone.length });
    check(`${name}: it is said, with "Try again"`, said?.button === true, v.signs);
    await v.over();
  },
};

const only = process.env.ONLY?.split(",");
for (const [name, run] of Object.entries(cases)) if (!only || only.includes(name)) {
  try { await run(name); } catch (e) { check(`${name}: ran to its end`, false, String(e).slice(0, 400)); }
}
await browser.close();
console.log(fail.length ? `\n${fail.length} of ${count} FAILED:\n  ${fail.join("\n  ")}` : `\nall ${count} checks passed`);
process.exit(fail.length ? 1 : 0);
