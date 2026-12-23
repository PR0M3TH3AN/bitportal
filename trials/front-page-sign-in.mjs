// "Sign in" on the front page, pressed once with a real mouse or a tap: BitLogin's panel comes up over the room with no
// second press. At a desk and on a phone, in this checkout's build, nobody signed in:
//   - the panel is up after the one press, and the menu isn't over it;
//   - closed without signing in, the menu is on You with "Sign in" first, bright, and saying neither On nor Off, and no
//     "Your account", "Your files" or "Your purchases" there;
//   - a link to /walk/#you with no press on this site's page brings up the menu, never the panel;
//   - in a tab without the page that keeps the screen (as BitBrowser is), where no panel can come, the same press
//     brings one large Sign in as soon as the room is up, with no window until it is pressed; pressed, BitLogin's window
//     opens; put off (Escape), it goes, and the menu doesn't come up in its place;
//   - loading the page again after the press doesn't bring the panel back.
// BitLogin is stood in (its panel says it is up and closes at Escape); nothing is fetched from anywhere else. It can't
// show BitLogin's own page, or anyone signing in.
//
//   npm run build && npm run trial -- trials/front-page-sign-in.mjs      (SHOTS=<folder> keeps pictures)
// AS=guest: the same as a guest (trials/visitor.mjs). Run both.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, TYPES, ICE_FROM, iceStandIn } from "./served.mjs";
import { NOT_SIGNED_IN } from "./visitor.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);

const PORTAL = "https://portal.bitblocks.network";
// The sign-in address the instance names (src/shared/instance.ts, `signer`, read as the build reads it).
const SIGN_IN = new URL(/^\s*signer:\s*"(https:\/\/[^"]+)"/m.exec(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "src/shared/instance.ts"), "utf8"))[1]).origin;
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
// Served with the headers the live site sends (trials/served.mjs).
const portal = servedFrom(DIST);

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
};

/** BitLogin's hidden signer, stood in: nobody is signed in here; every question is answered so, and noted. */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
addEventListener("message", (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  window.__asked?.(d.t);
  say({ t: "state", ...(d.id ? { id: d.id } : {}), ${NOT_SIGNED_IN} });
});
say({ t: "ready" });
</script>`;

const panelPage = `<!doctype html><meta charset="utf-8"><title>stand-in BitLogin panel</title><script>
const tell = (m) => parent.postMessage({ bitlogin: "bitlogin-panel", v: 1, ...m }, ${JSON.stringify(PORTAL)});
tell({ t: "ready" });
tell({ t: "size", size: "menu", height: 320 });
addEventListener("keydown", (e) => { if (e.key === "Escape") tell({ t: "close", allowed: false }); });
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const walk = async (name, how) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...how });
  const elsewhere = new Set();
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: url.pathname === "/signer/" ? signerPage : panelPage });
    if (url.origin === PORTAL) return portal(route, url.pathname);
    if (url.origin === ICE_FROM) return iceStandIn(route);
    elsewhere.add(url.origin);
    return route.abort();
  });
  const until = async (ask, ms = 40000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await new Promise((r) => setTimeout(r, 150)); } };
  const roomOf = (page) => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ready = (page) => until(() => roomOf(page).evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
  const panelUp = (page) => page.evaluate(() => { const p = document.querySelector(".shell-panel"); return !!p && !p.hasAttribute("data-kept") && !p.hasAttribute("data-waiting"); });
  // The sheet is drawn in its own root: open, it stands well taller than the bar.
  const sheetUp = (page) => page.evaluate(() => [...document.querySelectorAll("nswp-hud")].some((h) => [...(h.shadowRoot?.querySelectorAll("[role=tab]") ?? [])].some((t) => t.getClientRects().length > 0 && t.checkVisibility({ visibilityProperty: true }))));
  const you = (page) => roomOf(page).evaluate(() => window.__bitportalTest.controls.view().sections.find((s) => s.id === "you")?.items.map((i) => ({ id: i.id, label: i.label, on: i.on, tone: i.tone })) ?? []);
  const shot = (page, what) => process.env.SHOTS ? page.screenshot({ path: join(process.env.SHOTS, `sign-in-${name}-${what}.png`) }) : null;

  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(`${PORTAL}/`, { timeout: 60000 });
  // The arrival notice first, where there is one, put away as a visitor would.
  const notice = page.locator("dialog.notice[open] button").last();
  if (await notice.isVisible().catch(() => false)) await notice.click();
  const link = page.locator("#account-link");
  await (how.hasTouch ? link.tap() : link.click());
  await until(() => roomOf(page));
  check(`${name}: one press brings BitLogin's panel up`, await until(() => panelUp(page), 90000), page.url());
  check(`${name}: with the menu not over it`, !(await sheetUp(page)));
  await shot(page, "panel");
  // Closed without signing in, by Escape in the panel's own page, as BitLogin's closes.
  await page.frames().find((f) => f.url().startsWith(`${SIGN_IN}/connect/panel`))?.locator("html").press("Escape");
  check(`${name}: closed, the panel goes`, await until(async () => !(await panelUp(page)), 10000));
  check(`${name}: and the menu is there in its place`, await until(() => sheetUp(page), 10000));
  const rows = await you(page);
  check(`${name}: Sign in is the first row, bright, with no On or Off`, /^Sign in, at /.test(rows[0]?.label ?? "") && rows[0].on === null && rows[0].tone === "primary", rows);
  check(`${name}: no Your account, Your files or Your purchases`, !rows.some((r) => ["account", "files", "library"].includes(r.id)), rows.map((r) => r.id));
  await shot(page, "closed");
  await page.reload();
  await ready(page);
  await page.waitForTimeout(6000);
  check(`${name}: loading the page again doesn't bring the panel back`, !(await panelUp(page)));

  const linked = await ctx.newPage();
  await linked.goto(`${PORTAL}/walk/#you`, { timeout: 60000 });
  await ready(linked);
  check(`${name}: a link alone brings up the menu`, await until(() => sheetUp(linked), 15000));
  await linked.waitForTimeout(5000);
  check(`${name}: and never the panel`, !(await panelUp(linked)));

  const plain = await ctx.newPage();
  const windows = [];
  plain.on("popup", (p) => windows.push(p.url()));
  await plain.goto(`${PORTAL}/?plain=1`, { timeout: 60000 });
  const plainNotice = plain.locator("dialog.notice[open] button").last();
  if (await plainNotice.isVisible().catch(() => false)) await plainNotice.click();
  const plainLink = plain.locator("#account-link");
  await (how.hasTouch ? plainLink.tap() : plainLink.click());
  await until(() => plain.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
  const upAt = Date.now();
  const card = plain.locator("dialog.sign-in-card[open]");
  const go = card.locator("button.primary");
  const plainCard = await until(() => go.isVisible(), 10000);
  const took = Date.now() - upAt;
  check(`${name}: with no page that keeps the screen, one large Sign in comes with the room, not after a wait`, plainCard && took < 2500, { plainCard, took, at: plain.url() });
  const box = await go.boundingBox();
  check(`${name}: on the screen, large, naming BitLogin's address, with the menu not up behind it`, !!box && box.height >= 48 && box.x >= 0 && box.x + box.width <= how.viewport.width && box.y + box.height <= how.viewport.height && (await go.innerText()) === `Sign in, at ${new URL(SIGN_IN).host}` && !(await sheetUp(plain)), { box, says: await go.innerText().catch(() => null) });
  await shot(plain, "card");
  check(`${name}: and no window or panel is tried before a press`, windows.length === 0 && (await plain.locator(".shell-panel").count()) === 0, windows);
  await (how.hasTouch ? go.tap() : go.click());
  check(`${name}: pressed, BitLogin's window opens, and the card is away`, (await until(() => windows.length === 1, 10000)) === true && (await card.count()) === 0, { windows, cards: await card.count() });
  // And put off: the room, with a word on where to find it.
  const later = await ctx.newPage();
  await later.goto(`${PORTAL}/?plain=1`, { timeout: 60000 });
  const laterNotice = later.locator("dialog.notice[open] button").last();
  if (await laterNotice.isVisible().catch(() => false)) await laterNotice.click();
  await (how.hasTouch ? later.locator("#account-link").tap() : later.locator("#account-link").click());
  check(`${name}: the card comes again`, await until(() => later.locator("dialog.sign-in-card[open]").isVisible(), 90000));
  // The harder case: a press beside the card's buttons first, after which none of them has the keys.
  await later.evaluate(() => document.activeElement?.blur());
  const menuBefore = await sheetUp(later);
  await later.keyboard.press("Escape");
  const escaped = Date.now();
  // Given time to go on a busy machine, and then a moment for anything that would come up in its place.
  await until(async () => (await later.locator("dialog.sign-in-card").count()) === 0, 10000);
  console.log(`     ${name}: menu up behind the card before Escape: ${menuBefore}; the card gone, or given up on, after ${Date.now() - escaped} ms`);
  await later.waitForTimeout(1500);
  check(`${name}: put off, the card goes and nothing comes in its place`, (await later.locator("dialog.sign-in-card").count()) === 0 && !(await sheetUp(later)) && later.url().includes("/walk/"), { cards: await later.locator("dialog.sign-in-card").count(), menuUp: await sheetUp(later), at: later.url() });
  check(`${name}: nothing went wrong on the page`, errors.length === 0, errors);
  check(`${name}: nothing was asked of anywhere else`, elsewhere.size === 0, [...elsewhere]);
  await ctx.close();
};
try {
  await walk("desk", { viewport: { width: 1280, height: 800 } });
  await walk("phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
} finally {
  await browser.close();
}
console.log(JSON.stringify(results, null, 2));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
