// A newer BitPortal is said once, in one line, to somebody in a world that isn't ours, and nothing loads itself again.
// Five visits side by side in a real Chrome, each over two minutes (the page looks once a minute, newer-said.ts):
//   - somebody else's world in the page that keeps the screen: that page says it (no kit there watches BitPortal);
//   - our own room in it: that page says nothing, since the room's kit says "World update available" itself;
//   - somebody else's world, and the site serving the same version still: nothing is said;
//   - the first again with "More" pressed, at a desk and on a phone: the rest of the line stands whole on the screen.
//
// Real: this checkout's build under its built rules, with its own mark; the Airlock and its Continue, pressed. Made up:
// the mark the site answers later, the relays, the world and its site, BitLogin (blank).
//
//   npm run build && npm run trial -- trials/newer-said.mjs        SHOTS=<folder> for the pictures
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "nswp-build.json"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const OURS = JSON.parse(readFileSync(join(DIST, "nswp-build.json"), "utf8"));
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;
const LINE = /A newer version of BitPortal is ready/;
const KITS = /World update available/;

// Somebody else's world: announced by a key made here, its own site vouching for it, on no kit.
const MOSS = "https://moss-world.example";
const WORLD = core.finalizeEvent(core.buildWorldEvent({ d: "moss", title: "Moss Hollow", summary: "Somewhere to walk about in.", url: `${MOSS}/`, topics: ["walk"], createdAt: Math.floor(Date.now() / 1000) - 600 }), Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? 40 : j === 31 ? 3 : 7)));
const MANIFEST = { schema: "nswp/manifest/0.3", listing: "allow", publishers: { [WORLD.pubkey]: { worlds: ["moss"] } }, worlds: { moss: { entry: { url: `${MOSS}/`, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] };
const TO_MOSS = core.buildAirlockUrl(`${PORTAL}/go/`, { naddr: core.encodeNaddr({ kind: 37300, pubkey: WORLD.pubkey, identifier: "moss", relays: ["wss://nos.lol"] }), url: `${MOSS}/` });
const PAGE = `<!doctype html><meta charset="utf-8"><title>Moss Hollow</title><body style="margin:0;background:#123;color:#fff"><h1>Moss Hollow</h1><script>
  parent.postMessage({ nswp: "here", at: "/", menu: ${core.MENU_VERSION} }, "*");
  addEventListener("message", (e) => { if (e.data?.nswp === "menu" && e.data.has === true) parent.postMessage({ nswp: "menu", world: { title: "Moss Hollow", state: {}, sections: [] } }, "*"); });
</script>`;
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));

const fail = [];
let total = 0;
const check = (name, ok, got) => { total++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`); };
setTimeout(() => { console.error("newer-said: over seven minutes, stopped"); process.exit(2); }, 7 * 60_000).unref();

// Site isolation's trials off, as in stranger-framed.mjs, so that every page's scripts are answered from this build.
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-site-isolation-trials"] });
const visit = async (kind, { ours = false, same = false, more = false, phone = false } = {}) => {
  const n = (t) => `${kind}: ${t}`;
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...(phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: 1280, height: 800 } }) });
  await ctx.addInitScript(() => { if (location.origin === "https://portal.bitblocks.network") localStorage.setItem("bitpulse.usage.v1", "off"); });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] !== "REQ") return;
    for (const f of m.slice(2)) for (const e of [...LISTS, WORLD]) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
    ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  const asked = [];
  const began = Date.now();
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL && u.pathname === "/nswp-build.json") {
      asked.push(Math.round((Date.now() - began) / 1000));
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(same ? OURS : { ...OURS, build: "0123456789abcdef".repeat(2) }) });
    }
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin === MOSS && u.pathname === "/.well-known/nswp.json") return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(MANIFEST) });
    if (u.origin === MOSS) return route.fulfill({ status: 200, contentType: "text/html", headers: { "content-security-policy": `frame-ancestors 'self' ${PORTAL}` }, body: PAGE });
    return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms) => { for (const end = Date.now() + ms; Date.now() < end; await page.waitForTimeout(200)) { const got = await Promise.resolve().then(ask).catch(() => null); if (got) return got; } return null; };
  const at = (test) => page.frames().find((f) => { try { return test(new URL(f.url())); } catch { return false; } });
  const there = () => at((u) => (ours ? u.pathname.startsWith("/walk/") : u.origin === MOSS));
  await page.goto(ours ? `${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}` : TO_MOSS, { timeout: 60000 });
  if (!ours) await until(async () => { for (const f of page.frames()) { const go = f.locator("#continue"); if (await go.isVisible().catch(() => false)) await go.click({ timeout: 2000 }).catch(() => {}); } return there(); }, 60000);
  const up = !!(await until(() => there() && page.locator(".shell-menu").getByRole("button", { name: /^Menu/ }).isVisible(), 90000));
  check(n("the place is shown in the page that keeps the screen, with its menu"), up && new URL(page.url()).pathname === "/shell/", page.url());
  await page.evaluate(() => { window.__sameLoad = true; });
  /** Whether a line stands now in the page that keeps the screen, or in the place. */
  const stands = (frame, words) => frame?.getByText(words).filter({ visible: true }).first().isVisible().catch(() => false) ?? false;
  let times = 0, last = false, kits = false;
  for (const end = Date.now() + 150_000; Date.now() < end; await page.waitForTimeout(150)) {
    const now = await stands(page.mainFrame(), LINE);
    if (now && !last) { times++; if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `newer-${kind.replace(/[^a-z]+/g, "-")}.png`) }); }
    last = now;
    if (now && more) break;
    if (ours && !kits) kits = (await stands(there(), KITS)) || (await stands(page.mainFrame(), KITS));
  }
  console.log(`     ${n(`the site was asked for its version at ${asked.join(", ") || "no time"} s`)}`);
  if (more) {
    // "More" is pressed for real, and what is behind it is read whole on the screen.
    const key = page.getByText("More", { exact: true }).filter({ visible: true }).first();
    const b = await key.boundingBox().catch(() => null);
    if (b) await (phone ? page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2) : page.mouse.click(b.x + b.width / 2, b.y + b.height / 2));
    const rest = page.getByText(/Load the page again when it suits you/).filter({ visible: true }).first();
    const shown = !!(await until(() => rest.isVisible(), 5000));
    const box = await rest.boundingBox().catch(() => null);
    const view = page.viewportSize();
    await page.waitForTimeout(600);
    if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `newer-${kind.replace(/[^a-z]+/g, "-")}-more.png`) });
    check(n("the line is there, and More, pressed, says the rest within the screen"), times === 1 && !!b && shown && !!box && box.x >= 0 && box.y >= 0 && box.x + box.width <= view.width && box.y + box.height <= view.height, { times, more: b, shown, box, view });
  } else if (ours) check(n("the kit says it, and BitPortal's own line isn't said over it"), kits && times === 0, { kits, times });
  else {
    check(n("the site was asked for its version, once"), asked.length === 1, asked);
    check(n(same ? "nothing is said" : "one line, once"), times === (same ? 0 : 1), times);
  }
  check(n("the page that keeps the screen didn't load itself again"), (await page.evaluate(() => window.__sameLoad === true)) === true);
  check(n("no page errors"), errors.length === 0, errors);
  await ctx.close();
};
try {
  await Promise.all([["somebody else's world"], ["our own room", { ours: true }], ["the same version", { same: true }], ["more", { more: true }], ["on a phone", { more: true, phone: true }]].map(([k, o]) => visit(k, o).catch((e) => check(`${k}: ran to its end`, false, String(e).slice(0, 300)))));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
