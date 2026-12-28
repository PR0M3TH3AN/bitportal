// What BitPulse counts, told to somebody who has never been on the front page or in the lobby: they came straight into the
// room, and are told the first time they open the menu, with the switch in the sheet. In a real Chrome, every press real,
// at a desk and on a phone:
//   - nothing before they open the menu, and nothing sent until the sheet is closed; then what was held goes;
//   - the sheet's keys are its own: Escape puts it away and not the menu behind it;
//   - once only; the box switched off there, by mouse, touch and keyboard: nothing is sent, and the row in View says so;
//   - told before, switched off, or a browser that asks for privacy: no sheet. Switched on in View by somebody with
//     such a browser: told at once, by the sheet; nothing from before is sent.
//
//   npm run build && npm run trial -- trials/words-in-a-world.mjs        (SHOTS=<folder> for pictures)
//
// Real: this checkout's build, BitPulse's script in it, a real Chrome. Made up: the collector (it only writes down what it
// is sent: nothing reaches the real one), the relays, BitLogin (a blank page). Not tried: a headset, where no sheet comes.
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network", COLLECTOR = "https://collect.relay.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST), SHOTS = process.env.SHOTS;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
setTimeout(() => { console.error("words-in-a-world: over eight minutes, stopped"); process.exit(2); }, 8 * 60_000).unref();
let total = 0;
const fail = [];
const check = (name, ok, got) => { total++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`); };
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const NEW = "BitPulse counts views. It may also count what kind of page";
const DESK = { viewport: { width: 1280, height: 800 } }, PHONE = { viewport: { width: 375, height: 667 }, hasTouch: true, isMobile: true };
// The smallest phone still about, and the same with the browser's text at twice its size.
const SMALL = { ...PHONE, viewport: { width: 320, height: 568 } };

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
async function visit(screen, kept = {}, privacy = false, large = false) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...screen });
  const sent = [], errors = [];
  // A browser driven by a script is told nothing: this one says it isn't. What it keeps is put there once.
  await ctx.addInitScript(([kept, privacy]) => {
    Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false });
    if (privacy) Object.defineProperty(Navigator.prototype, "globalPrivacyControl", { get: () => true });
    if (location.origin !== "https://portal.bitblocks.network" || window !== window.top || localStorage.getItem("trial:kept")) return;
    for (const [k, v] of Object.entries({ ...kept, "trial:kept": "1", "bitportal:told-prototype": String(Date.now() - 60_000) })) localStorage.setItem(k, v);
  }, [kept, privacy]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch { /* not a request */ } }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === COLLECTOR) { sent.push(JSON.parse(route.request().postData() ?? "null")); return route.fulfill({ status: 204, headers: { "access-control-allow-origin": PORTAL } }); }
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
    return route.abort();
  });
  if (large) await ctx.addInitScript(() => addEventListener("DOMContentLoaded", () => { if (window === window.top) document.documentElement.style.fontSize = "200%"; }));
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const menu = page.locator(".shell-menu"), sheet = page.locator("dialog.notice[open]");
  // The menu draws its tabs anew now and then: one asked for in that moment has no box, and is asked for again.
  const at = async (locator) => {
    for (const end = Date.now() + 8000; ; await wait(100)) {
      const b = await locator.first().boundingBox({ timeout: 8000 });
      if (b) return [b.x + b.width / 2, b.y + b.height / 2];
      if (Date.now() > end) throw new Error(`not in sight for eight seconds: ${locator}`);
    }
  };
  const press = async (locator) => { const [x, y] = await at(locator); await (screen.isMobile ? page.touchscreen.tap(x, y) : page.mouse.click(x, y)); await wait(400); };
  const button = menu.getByRole("button", { name: /^Menu/ });
  const go = async () => {
    await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60000 });
    const up = await button.first().waitFor({ timeout: 90000 }).then(() => true, () => false);
    await wait(4000);
    return up;
  };
  const open = () => press(button);
  const told = (ms = 5000) => sheet.waitFor({ timeout: ms }).then(() => sheet.innerText(), () => null);
  const daily = () => sent.filter((b) => b?.v === 2);
  const words = () => page.evaluate(() => localStorage.getItem("bitpulse.usage.words"));
  // The menu makes its tabs and rows anew whenever something in it changes: one replaced while it slides is asked for again.
  const bring = async (locator) => {
    for (const end = Date.now() + 8000; ; await wait(100)) {
      const gone = await locator.scrollIntoViewIfNeeded({ timeout: 8000 }).then(() => null, (e) => e);
      if (!gone) return;
      if (!/not attached/.test(String(gone)) || Date.now() > end) throw gone;
    }
  };
  return { ctx, page, menu, sheet, at, press, bring, go, open, told, daily, words, sent, errors };
}
/** The box in the sheet, and whether everything to press is in sight. */
const seen = (v) => v.page.evaluate(() => {
  const d = document.querySelector("dialog.notice[open]"), box = d?.querySelector("input[type=checkbox]"), go = d?.querySelector(".notice-foot button");
  if (!d || !box || !go) return null;
  const b = go.getBoundingClientRect(), c = box.getBoundingClientRect(), t = d.querySelector("h2").getBoundingClientRect();
  return { on: box.checked, title: t.top >= 0, go: b.top >= 0 && b.bottom <= innerHeight,
    // In sight, with nothing over it: what a finger there would press.
    box: c.top >= 0 && document.elementFromPoint(c.x + c.width / 2, c.y + c.height / 2) === box, wide: d.scrollWidth <= d.clientWidth };
});

const alone = (name, run) => run().catch((e) => check(`${name}: ran to its end`, false, String(e).slice(0, 400)));
try {
  for (const [name, screen] of [["desk", DESK], ["phone", PHONE]]) await alone(name, async () => {
    const v = await visit(screen);
    check(`${name}: the room is up, with its menu`, await v.go());
    check(`${name}: no sheet and nothing sent before they open the menu`, (await v.told(2000)) === null && v.daily().length === 0, v.daily());
    await v.open();
    const text = await v.told(), look = await seen(v);
    check(`${name}: as they open it, BitPulse's words, with the switch on and where it stays`, !!text?.includes(NEW) && text.includes("later in the menu, under View") && look?.on === true, { text, look });
    check(`${name}: its title, its switch and its press are in sight, and nothing is cut off at the side`, !!look?.title && look.box && look.go && look.wide, look);
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `words-in-a-world-${name}.png`) });
    check(`${name}: still nothing sent, nothing remembered`, v.daily().length === 0 && (await v.words()) === null, v.daily());
    await v.press(v.sheet.locator(".notice-foot button"));
    await wait(1500);
    check(`${name}: closed, it is remembered, and what was held goes`, (await v.words()) === "3" && v.daily().some((b) => b.count === "place"), [await v.words(), v.daily()]);
    check(`${name}: the menu is still up behind it`, await v.menu.locator('[role="tab"]:visible').first().isVisible().catch(() => false));
    await v.go();
    await v.open();
    check(`${name}: not told again`, (await v.told(3000)) === null);
    check(`${name}: no page errors`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  });
  await alone("by the keys", async () => {
    const v = await visit(DESK);
    await v.go();
    await v.open();
    await v.told();
    const tabs = v.menu.locator('[role="tab"]:visible'), chosen = () => v.menu.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 3000 }).catch(() => "");
    const before = await chosen();
    await v.page.keyboard.press("ArrowRight");
    await v.page.keyboard.press("m");
    await wait(400);
    check("keys: an arrow and M do nothing to the menu behind the sheet", (await v.sheet.isVisible()) && before !== "" && (await chosen()) === before, [before, await chosen()]);
    await v.page.keyboard.press("Shift+Tab");
    await v.page.keyboard.press("Space");
    check("keys: Tab goes to the box and Space switches it", (await seen(v))?.on === false, await seen(v));
    await v.page.keyboard.press("Space");
    await v.page.keyboard.press("Escape");
    await wait(600);
    check("keys: Escape puts the sheet away, the menu stays, and they were told", !(await v.sheet.isVisible()) && (await tabs.first().isVisible()) && (await v.words()) === "3", await v.words());
    await v.page.keyboard.press("Escape");
    await wait(600);
    check("keys: and the next Escape puts the menu away, as ever", !(await tabs.first().isVisible().catch(() => false)));
    await v.ctx.close();
  });
  // Whoever wants to say no sees the no without looking for it, and a thumb on the one never presses the other.
  for (const [name, large] of [["320 x 568", false], ["320 x 568, large text", true]]) await alone(name, async () => {
    const v = await visit(SMALL, {}, false, large);
    await v.go();
    await v.open();
    await v.told();
    const look = await seen(v);
    check(`${name}: its title, its switch and its press are in sight, nothing cut off at the side`, !!look?.title && look.box && look.go && look.wide, look);
    const far = await v.page.evaluate(() => {
      const d = document.querySelector("dialog.notice[open]"), l = d.querySelector(".notice-choice").getBoundingClientRect(), g = d.querySelector(".notice-foot button").getBoundingClientRect(), h = d.querySelector("h2").getBoundingClientRect(), foot = d.querySelector(".notice-foot").getBoundingClientRect();
      return { choice: l.height, between: g.top - l.bottom, button: g.height, words: foot.top - h.bottom, text: parseFloat(getComputedStyle(d.querySelector("p")).fontSize) };
    });
    check(`${name}: the switch's line and the button are each a thumb high, with a gap, and words are left to read above`, far.choice >= 44 && far.button >= 44 && far.between >= 12 && far.words >= 60 && (!large || far.text > 28), far);
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `words-in-a-world-${large ? "small-large-text" : "small"}.png`) });
    // The lower edge of the switch's line, where a thumb meaning the switch lands nearest the button.
    const [x, y] = await v.page.evaluate(() => { const l = document.querySelector("dialog.notice[open] .notice-choice").getBoundingClientRect(); return [l.x + l.width / 2, l.bottom - 3]; });
    await v.page.touchscreen.tap(x, y);
    await wait(500);
    check(`${name}: a tap at the lower edge of the switch's line switches it, and the sheet stays`, (await seen(v))?.on === false, await seen(v));
    await v.press(v.sheet.locator(".notice-foot button"));
    await wait(1200);
    check(`${name}: then Go on, and nothing is sent`, !(await v.sheet.isVisible()) && v.daily().length === 0, v.daily());
    await v.ctx.close();
  });
  // The page keeps presses and keys from the menu while the sheet is up: the sheet's own must still work, each way.
  for (const [how, screen] of [["mouse", DESK], ["touch", PHONE], ["keyboard", DESK]]) await alone(`switched off by ${how}`, async () => {
    const v = await visit(screen), keys = how === "keyboard", foot = v.sheet.locator(".notice-foot button"), box = v.sheet.locator("input[type=checkbox]");
    const flip = async () => { await (keys ? v.page.keyboard.press("Space") : v.press(box)); await wait(300); return (await seen(v))?.on; };
    await v.go();
    await v.open();
    await v.told();
    if (keys) await v.page.keyboard.press("Shift+Tab");
    const went = [await flip(), await flip(), await flip()];
    check(`${how}: the switch in the sheet goes off, on and off, a press each`, went.join() === "false,true,false", went);
    if (keys) { await v.page.keyboard.press("Tab"); await v.page.keyboard.press("Enter"); } else await v.press(foot);
    await wait(1500);
    check(`${how}: the closing button puts the sheet away, and the menu stays`, !(await v.sheet.isVisible()) && (await v.menu.locator('[role="tab"]:visible').first().isVisible().catch(() => false)));
    check(`${how}: switched off in the sheet, nothing is sent`, v.daily().length === 0 && (await v.page.evaluate(() => localStorage.getItem("bitpulse.usage.v1"))) === "off", v.daily());
    // And the menu has its presses back.
    // On a phone the tabs are wider than the screen and slide sideways: View is brought in first, as a finger would.
    const view = v.menu.getByRole("tab", { name: "View" }).first();
    await v.bring(view);
    await wait(400);
    const [vx] = await v.at(view);
    check(`${how}: View's tab is on the screen to press`, vx > 0 && vx < screen.viewport.width, vx);
    await v.press(view);
    check(`${how}: and View opens`, (await view.getAttribute("aria-selected")) === "true");
    const row = v.menu.getByRole("button", { name: /Share usage totals/ }).or(v.menu.getByRole("switch", { name: /Share usage totals/ }));
    const state = await row.first().evaluate((e) => [e.getAttribute("aria-pressed"), e.getAttribute("aria-checked")], null, { timeout: 8000 }).catch((e) => String(e).slice(0, 200));
    check(`${how}: and the row in View says off`, Array.isArray(state) && state.includes("false"), state);
    await v.ctx.close();
  });
  for (const [name, kept, privacy] of [["told before", { "bitpulse.usage.words": "3" }], ["switched off before", { "bitpulse.usage.v1": "off" }], ["a browser that asks for privacy", {}, true]]) await alone(name, async () => {
    const v = await visit(DESK, kept, privacy);
    const up = await v.go();
    await v.open();
    check(`${name}: no sheet`, up && (await v.told(4000)) === null && await v.menu.locator('[role="tab"]:visible').first().isVisible());
    if (privacy) {
      const view = v.menu.getByRole("tab", { name: "View" }).first();
      await v.press(view);
      const row = v.menu.getByRole("button", { name: /Share usage totals/ }).or(v.menu.getByRole("switch", { name: /Share usage totals/ })).first();
      check(`${name}: the row in View says why it is off`, (await v.menu.getByText(/so counting is off here/).first().isVisible().catch(() => false)));
      await v.bring(row);
      await v.press(row);
      const text = await v.told();
      check(`${name}: switched on in View, they are told at once, with the switch on`, !!text?.includes(NEW) && (await seen(v))?.on === true, { text, seen: await seen(v) });
      check(`${name}: and nothing is sent before they press on`, v.sent.length === 0, v.sent);
      if (text) await v.press(v.sheet.locator(".notice-foot button"));
      // What came before they switched it on is not counted afterwards. (On a slow machine a page view, ten seconds on, may be.)
      check(`${name}: then they have been told, and what comes next may be counted`, (await v.words()) === "3" && v.daily().length === 0, { sent: v.sent, words: await v.words() });
    }
    await v.ctx.close();
  });
} finally {
  await browser.close();
}
console.log(fail.length ? `${fail.length} of ${total} failed: ${fail.join("; ")}` : `all ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
