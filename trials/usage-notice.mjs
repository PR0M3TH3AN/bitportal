// What BitPulse counts is said once, before any daily count can be sent. In a real Chrome, every press real, on the front
// page and in the lobby:
//   - a new visitor: one sheet, the prototype's, with BitPulse's own words in it; its press remembers both;
//   - someone told about the prototype last week: in the lobby a small sheet with the words, on the front page the worlds'
//     line in a place of its own, on no word and no press, once, and never again;
//   - told on another page of bitblocks.network: nothing here; told the words before these: the small sheet, once more;
//   - relays of their own: told as anybody is;
//   - usage off, here or on another page of bitblocks.network, or Global Privacy Control: the older sentence or no sheet, and nothing remembered;
//   - the script coming late, or not at all: the prototype's sheet goes up all the same, with the older sentence;
//   - Settings says the words beside the switch;
//   - a browser that asks for privacy: the switch in Settings is off and says why; pressed, it is on and says so, and
//     they count as told, since the whole words stand beside it; pressed again, off;
//   - on small phones the sheet opens at its title, with its press in sight, and its last words can be reached.
//
// What is real: this checkout's build under its built rules (trials/served.mjs). Made up: the relays (empty), BitLogin
// (blank). Nothing reaches the network: what would have gone to BitPulse's collector is noted and dropped.
//
//   npm run build && npm run trial -- trials/usage-notice.mjs
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
setTimeout(() => { console.log("FAIL not over in twelve minutes"); process.exit(1); }, 720000).unref();
let count = 0;
const fail = [];
const check = (name, ok, got) => { count++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`); };
const WEEK = 7 * 24 * 3600 * 1000;
const NEW = "BitPulse counts views. It may also count what kind of page";
const SHORT = "BitPulse, our own counter";
const OLD = "BitPulse can count public visits without names";

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: SEALED() });
async function visitor({ kept = {}, gpc = false, noScript = false, late = 0, phone = false, cookies = {} } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...(phone ? { viewport: phone === true ? { width: 390, height: 844 } : phone, hasTouch: true, isMobile: true } : { viewport: { width: 1280, height: 800 } }) });
  const put = Object.entries(cookies).map(([name, value]) => ({ name, value, domain: ".bitblocks.network", path: "/", secure: true, sameSite: "Strict" }));
  if (put.length) await ctx.addCookies(put);
  // A browser driven by a script is told nothing: this one says it isn't. What it keeps is put there once.
  await ctx.addInitScript(([kept, gpc]) => {
    Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false });
    if (gpc) Object.defineProperty(Navigator.prototype, "globalPrivacyControl", { get: () => true });
    if (!localStorage.getItem("trial:kept")) { localStorage.setItem("trial:kept", "1"); for (const [k, v] of Object.entries(kept)) localStorage.setItem(k, v); }
  }, [kept, gpc]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  const sent = [];
  await ctx.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.hostname.startsWith("collect.")) { sent.push(route.request().postData()); return route.abort(); }
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    // The front page fetches its code for the words as a file of its own; the lobby has it in its page's.
    if (noScript && url.pathname.startsWith("/chunks/usage")) return route.abort();
    if (late && url.pathname.startsWith("/chunks/usage")) await new Promise((done) => setTimeout(done, late));
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const go = async (path) => { await page.goto(`${PORTAL}${path}`, { timeout: 60000, waitUntil: "load" }); };
  const sheet = async (ms = 6000) => { const d = page.locator("dialog.notice[open]"); try { await d.waitFor({ state: "visible", timeout: ms }); } catch { return null; } return { sheets: await d.count(), text: await d.first().innerText() }; };
  const line = page.locator(".shell-counting");
  const press = async (what = page.locator("dialog.notice[open] button")) => { const b = await what.boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await page.waitForTimeout(300); };
  const remembered = () => page.evaluate(() => ({ words: localStorage.getItem("bitpulse.usage.words"), prototype: !!localStorage.getItem("bitportal:told-prototype") }));
  const shot = async (name) => { if (SHOTS) await page.screenshot({ path: join(SHOTS, `usage-notice-${name}.png`) }); };
  return { ctx, page, line, go, sheet, press, remembered, sent, errors, shot };
}
const told = () => ({ "bitportal:told-prototype": String(Date.now() - WEEK) });

/** One case, on a page of its own; cases don't share anything, so they run side by side. */
const cases = [];
for (const [place, path] of [["front page", "/"], ["lobby", "/doors/"]]) {
  cases.push(async () => {
    const v = await visitor({ phone: place === "lobby" });
    await v.go(path);
    const s = await v.sheet();
    check(`${place}, new: one sheet, the prototype's, with BitPulse's short words and the switch`, s?.sheets === 1 && s.text.includes("early prototype") && s.text.includes(SHORT) && s.text.includes("Everything it may count") && s.text.includes("Share usage totals") && !s.text.includes(OLD), s);
    check(`${place}, new: nothing remembered before the press`, (await v.remembered()).words === null, await v.remembered());
    await v.shot(`new-${place.replace(" ", "-")}`);
    await v.press();
    const r = await v.remembered();
    check(`${place}, new: pressed, both are remembered`, r.words === "3" && r.prototype, r);
    await v.go(path);
    check(`${place}, new: not told again`, (await v.sheet(4500)) === null, null);
    check(`${place}, new: no page errors`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  }, async () => {
    if (place === "front page") return;
    const v = await visitor({ kept: told() });
    await v.go(path);
    const s = await v.sheet();
    check(`${place}, told last week: the small sheet, with the short words and not the prototype's`, s?.sheets === 1 && s.text.includes(SHORT) && !s.text.includes("early prototype"), s);
    await v.shot(`told-${place.replace(" ", "-")}`);
    const button = await v.page.evaluate(() => { const b = document.querySelector("dialog.notice[open] button")?.getBoundingClientRect(); return b ? { top: b.top, bottom: b.bottom, high: innerHeight } : null; });
    check(`${place}, told last week: its button is in sight without scrolling`, !!button && button.top >= 0 && button.bottom <= button.high, button);
    if (s) await v.press();
    check(`${place}, told last week: pressed, the words are remembered`, (await v.remembered()).words === "3", await v.remembered());
    await v.go(path);
    check(`${place}, told last week: once only`, (await v.sheet(4500)) === null, null);
    await v.ctx.close();
  }, async () => {
    for (const [why, o] of [["usage off", { kept: { ...told(), "bitpulse.usage.v1": "off" } }], ["Global Privacy Control", { kept: told(), gpc: true }], ["usage off on another page of bitblocks.network", { kept: told(), cookies: { "__Secure-bpWorldsOff": "1" } }], ["told on another page of bitblocks.network", { kept: told(), cookies: { "__Secure-bpTold": "3" } }]]) {
      const v = await visitor(o);
      await v.go(path);
      const s = await v.sheet(4500);
      check(`${place}, ${why}: no sheet and no line, nothing remembered`, s === null && !(await v.line.isVisible()) && (await v.remembered()).words === null, { s, r: await v.remembered() });
      if (why === "usage off") {
        const off = (await v.ctx.cookies(PORTAL)).find((c) => c.name === "__Secure-bpWorldsOff");
        check(`${place}, usage off since before there was one switch: off on all of bitblocks.network`, off?.value === "1" && off.domain === ".bitblocks.network", off);
      }
      await v.ctx.close();
    }
  }, async () => {
    for (const [why, kept] of [["told the words before these", { "bitpulse.usage.words": "2" }], ["relays of their own", { "bitportal:settings": JSON.stringify({ relays: ["wss://relay.example"] }) }]]) {
      const v = await visitor({ kept: { ...told(), ...kept } });
      await v.go(path);
      if (place === "front page") {
        check(`${place}, ${why}: the line, and no sheet`, await v.line.waitFor({ timeout: 15000 }).then(() => true, () => false) && (await v.page.locator("dialog.notice[open]").count()) === 0, null);
        await v.press(v.line.getByRole("button", { name: "OK" }));
      } else {
        const s = await v.sheet();
        check(`${place}, ${why}: the small sheet, with the short words`, s?.sheets === 1 && s.text.includes(SHORT), s);
        if (s) await v.press();
      }
      const cookie = (await v.ctx.cookies(PORTAL)).find((c) => c.name === "__Secure-bpTold");
      check(`${place}, ${why}: pressed, it is remembered for all of bitblocks.network`, (await v.remembered()).words === "3" && cookie?.value === "3" && cookie.domain === ".bitblocks.network", { r: await v.remembered(), cookie });
      await v.ctx.close();
    }
  });
}
// The longest sheet on the smallest phones: it opens at its title with its press in sight, and every word can be reached.
for (const [width, height] of [[375, 667], [320, 568], [667, 375]]) cases.push(async () => {
  const v = await visitor({ phone: { width, height } });
  await v.go("/");
  await v.sheet();
  const seen = () => v.page.evaluate(() => {
    const d = document.querySelector("dialog.notice[open]");
    if (!d) return null;
    const box = (e) => { const b = e.getBoundingClientRect(); return [Math.round(b.top), Math.round(b.bottom)]; };
    const foot = d.querySelector(".notice-foot button"), words = [...d.querySelectorAll("p, summary")].filter((e) => e.checkVisibility());
    return { title: box(d.querySelector("h2")), button: box(foot), last: box(words.at(-1)), high: innerHeight, scrolls: d.scrollHeight > d.clientHeight, focused: document.activeElement === foot };
  });
  const at = await seen();
  check(`a phone of ${width} by ${height}: the sheet opens with its title and its button both in sight`, !!at && at.title[0] >= 0 && at.title[1] <= at.high && at.button[0] >= at.title[1] && at.button[1] <= at.high && at.focused, at);
  await v.shot(`small-${width}x${height}`);
  await v.page.evaluate(() => document.querySelector("dialog.notice[open]")?.scrollTo(0, 1e6));
  const end = await seen();
  check(`a phone of ${width} by ${height}: scrolled down, the last words stand clear above the button`, !!end && end.last[1] <= end.button[0] && end.button[1] <= end.high, end);
  await v.shot(`small-${width}x${height}-end`);
  // Where the short words stand, the whole text is one press away, and its end can be reached too.
  const more = v.page.locator("dialog.notice[open] details.more > summary");
  if (await more.count()) {
    await v.press(more);
    await v.page.evaluate(() => document.querySelector("dialog.notice[open]")?.scrollTo(0, 1e6));
    const whole = await seen();
    check(`a phone of ${width} by ${height}: opened, the whole text's last words stand clear above the button`, (await v.page.locator("dialog.notice[open] details.more[open]").count()) === 1 && !!whole && whole.last[1] <= whole.button[0] && whole.button[1] <= whole.high, whole);
    await v.shot(`small-${width}x${height}-whole`);
  }
  await v.press();
  check(`a phone of ${width} by ${height}: its press puts it away`, (await v.page.locator("dialog.notice[open]").count()) === 0, null);
  await v.ctx.close();
});
// Told about the prototype last week, on the front page: the line has its own place in the page. It stands on no word and no
// press, everything can be pressed while it stands, and nothing in sight moves as it comes or goes. `arrives`: in sight
// without scrolling. `text`: the browser's text size (16 is the ordinary one). `mayMiss`: no screen shows the words whole.
const FRONT = [
  ["desk", false, { arrives: true, once: true }], ["headset panel", { width: 1104, height: 608 }, { arrives: true }],
  ["phone", true, { arrives: true, then: "More" }], ["430 wide", { width: 430, height: 932 }, { arrives: true }],
  ["375 wide", { width: 375, height: 667 }], ["360 wide", { width: 360, height: 740 }], ["320 wide", { width: 320, height: 568 }, { then: "Turn it off" }],
  ["568 lying", { width: 568, height: 320 }], ["740 lying", { width: 740, height: 360 }], ["844 lying", { width: 844, height: 390 }], ["932 lying", { width: 932, height: 430 }],
  ["430 wide, larger text", { width: 430, height: 932 }, { text: 24 }], ["375 wide, larger text", { width: 375, height: 667 }, { text: 24 }],
  ["320 wide, text at twice its size", { width: 320, height: 568 }, { text: 32, mayMiss: true }], ["740 lying, larger text", { width: 740, height: 360 }, { text: 24, mayMiss: true }],
];
for (const [name, phone, { arrives = false, once = false, then = "", text = 16, mayMiss = false } = {}] of FRONT) cases.push(async () => {
  const n = (t) => `front page's line, ${name}: ${t}`, v = await visitor({ kept: told(), phone }), file = name.replace(/[ ,]+/g, "-");
  if (text !== 16) await (await v.ctx.newCDPSession(v.page)).send("Page.setFontSizes", { fontSizes: { standard: text } });
  await v.go("/");
  await v.page.waitForTimeout(400);
  if (text !== 16) check(n("the browser's text is larger"), (await v.page.evaluate(() => parseFloat(getComputedStyle(document.documentElement).fontSize))) === text, null);
  // What moves in sight from here on, by the browser's own account. The line itself comes; it doesn't move.
  await v.page.evaluate(() => { window.__moved = []; new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__moved.push([e.value, ...e.sources.map((s) => s.node?.className || s.node?.nodeName)]); }).observe({ type: "layout-shift" }); });
  await v.page.waitForTimeout(6500);
  await v.shot(`line-${file}-arriving`);
  const way = await v.page.evaluate(() => { const b = document.querySelector("#walk-in").getBoundingClientRect(), hit = document.elementFromPoint(b.left + b.width / 2, Math.min(b.top + b.height / 2, innerHeight - 4)); return { top: b.top, bottom: b.bottom, high: innerHeight, under: hit?.closest(".shell-counting") ? "the line" : "" }; });
  check(n("Enter Cyberspace isn't under it on arriving"), !way.under, way);
  const inSight = () => v.page.evaluate(() => { const l = document.querySelector(".shell-counting:not([hidden])")?.getBoundingClientRect(); return !!l && l.height > 0 && l.top >= 0 && l.bottom <= innerHeight; });
  const there = await v.line.isVisible();
  if (arrives) check(n("in sight on arriving"), await inSight(), null);
  if (mayMiss && !there) check(n("no screen shows it whole: it isn't there, and leaves no gap"), (await v.page.locator(".counting-place").count()) === 0, null);
  else {
    // Down the page to it, as they would.
    const { width, height } = v.page.viewportSize();
    await v.page.mouse.move(width / 2, height / 2);
    for (let i = 0; i < 30 && !(await inSight()); i++) { await v.page.mouse.wheel(0, 60); await v.page.waitForTimeout(120); }
    check(n("it can be read whole"), await inSight(), null);
    await v.shot(`line-${file}`);
    const at = await v.page.evaluate(async () => {
      const line = document.querySelector(".shell-counting"), l = line.getBoundingClientRect(), was = [scrollX, scrollY];
      const over = [...document.querySelectorAll("h1, h2, h3, p, dt, dd, a, button")].filter((e) => !line.contains(e) && !e.classList.contains("hero-actions") && !e.classList.contains("shell-aloud") && e.checkVisibility()).filter((e) => { const r = document.createRange(); r.selectNodeContents(e); return [...r.getClientRects()].some((b) => b.width && b.height && b.right > l.left && b.left < l.right && b.bottom > l.top && b.top < l.bottom); }).map((e) => e.textContent.slice(0, 40));
      const bad = [];
      let tried = 0;
      for (const e of document.querySelectorAll("a, button")) {
        if (!e.checkVisibility()) continue;
        e.scrollIntoView({ block: "center", behavior: "instant" });
        const b = e.getClientRects()[0], points = [[b.left + b.width / 2, b.top + b.height / 2], [b.left + 2, b.top + 2], [b.right - 2, b.top + 2], [b.left + 2, b.bottom - 2], [b.right - 2, b.bottom - 2]];
        points.forEach(([x, y], i) => {
          tried++;
          const hit = document.elementFromPoint(x, y);
          // A button's cut corner isn't its own; whatever is hit there, it is never the line. Its middle is the button.
          if ((!line.contains(e) && line.contains(hit)) || (i === 0 && !e.contains(hit))) bad.push([e.textContent.slice(0, 30), i, hit?.className || hit?.nodeName]);
        });
      }
      scrollTo({ left: was[0], top: was[1], behavior: "instant" });
      return { over, bad, tried, sheet: !!document.querySelector("dialog[open]"), wide: document.documentElement.scrollWidth - innerWidth };
    });
    check(n("it stands on no word"), !at.over.length && !at.sheet && at.wide <= 0, at);
    check(n("middle and corners of everything to press are free while it stands"), at.tried > 40 && !at.bad.length, at);
    check(n("nothing remembered while it stands"), (await v.remembered()).words === null, await v.remembered());
    if (then === "More") {
      await v.press(v.line.getByRole("button", { name: "More" }));
      const s = await v.sheet();
      check(n("More: the whole words with the switch"), !!s && s.text.includes(NEW) && s.text.includes("Share usage totals"), s);
    } else if (then) {
      await v.press(v.line.getByRole("button", { name: then }));
      check(n("Turn it off: off, and it says where to turn it on"), (await v.page.evaluate(() => localStorage.getItem("bitpulse.usage.v1"))) === "off" && (await v.line.innerText()).includes("lobby's Settings"), await v.line.innerText());
    } else {
      const gone = await v.line.waitFor({ state: "hidden", timeout: 25000 }).then(() => true, () => false);
      check(n("after its twelve seconds in sight it goes, told"), gone && (await v.remembered()).words === "3", await v.remembered());
      await v.shot(`line-${file}-gone`);
    }
    if (once) {
      await v.go("/");
      await v.page.waitForTimeout(6000);
      check(n("once only"), !(await v.line.isVisible()) && (await v.sheet(500)) === null, null);
    }
  }
  if (!once) check(n("nothing in sight moved as it came or went"), !(await v.page.evaluate(() => window.__moved)).length, await v.page.evaluate(() => window.__moved));
  check(n("no page errors"), v.errors.length === 0, v.errors);
  await v.ctx.close();
});
// What they press in the line goes with them to the lobby, in the same visit: off is off there, and nothing is sent, not even
// as they leave a page. And the other press, so that "nothing" means something: there the same way sends.
for (const [how, phone] of [["desk", false], ["phone", true]]) for (const button of ["Turn it off", "OK"]) cases.push(async () => {
  const off = button === "Turn it off", n = (t) => `front page, "${button}", then the lobby, ${how}: ${t}`, v = await visitor({ kept: told(), phone });
  await v.go("/");
  await v.line.waitFor({ state: "visible", timeout: 12000 });
  await v.page.waitForTimeout(800);
  check(n("nothing had been sent before the press"), v.sent.length === 0, v.sent);
  await v.press(v.line.getByRole("button", { name: button, exact: true }));
  await v.page.waitForTimeout(1500);
  const link = v.page.locator('a[href="/doors/"]').first();
  await link.evaluate((e) => e.scrollIntoView({ block: "center", behavior: "instant" }));
  await v.press(link);
  await v.page.waitForURL("**/doors/", { timeout: 30000 });
  check(n("no sheet there"), (await v.sheet(4500)) === null, null);
  // A view is counted after ten seconds with nothing open over the page (usage-client.js): only past that does nothing mean "off".
  await v.page.waitForTimeout(10000);
  await v.press(v.page.locator("#open-settings"));
  const box = v.page.locator("#set-usage");
  await box.waitFor({ state: "attached", timeout: 10000 });
  await box.evaluate((e) => e.scrollIntoView({ block: "center" }));
  check(n(`the switch in Settings is ${off ? "off" : "on"}`), (await box.isChecked()) === !off, await v.page.locator("#set-usage-note").innerText().catch(() => null));
  await v.shot(`then-lobby-${off ? "off" : "on"}-${how}`);
  await v.page.waitForTimeout(3000);
  await v.go("/");
  await v.page.waitForTimeout(3000);
  check(n(off ? "nothing was sent, there or as they left" : "counts were sent"), off ? v.sent.length === 0 : v.sent.length > 0, v.sent);
  if (off) check(n("and the line doesn't come again"), !(await v.line.isVisible()), null);
  check(n("no page errors"), v.errors.length === 0, v.errors);
  await v.ctx.close();
});
cases.push(async () => {
  const v = await visitor({ kept: { "bitpulse.usage.v1": "off" } });
  await v.go("/");
  const s = await v.sheet();
  check("front page, new with usage off: the prototype's sheet with the older sentence", !!s && s.text.includes("early prototype") && s.text.includes(OLD) && !s.text.includes(NEW), s);
  if (s) await v.press();
  check("and the words aren't remembered as shown", (await v.remembered()).words === null, await v.remembered());
  await v.ctx.close();
}, async () => {
  const v = await visitor({ noScript: true });
  await v.go("/");
  const s = await v.sheet();
  check("front page, the words' script not coming: the prototype's sheet all the same", !!s && s.text.includes("early prototype") && s.text.includes(OLD), s);
  if (s) await v.press();
  check("and the words aren't remembered then", (await v.remembered()).words === null, await v.remembered());
  await v.ctx.close();
}, async () => {
  const v = await visitor({ late: 3000 });
  await v.go("/");
  const s = await v.sheet();
  check("front page, the words' script three seconds late: the prototype's sheet, with the older sentence", !!s && s.text.includes("early prototype") && s.text.includes(OLD) && !s.text.includes(NEW), s);
  // Pressed only once the script has come, when a wrong call could be made.
  const came = await v.page.waitForFunction(() => !!window.BitPulseUsage, null, { timeout: 10000 }).then(() => true, () => false);
  if (s) await v.press();
  check("pressed after it came, the words still aren't remembered as shown", came && (await v.remembered()).words === null, { came, r: await v.remembered() });
  await v.go("/");
  check("and on the next visit they get the line", await v.line.waitFor({ timeout: 15000 }).then(() => true, () => false) && (await v.line.innerText()).includes(SHORT), null);
  await v.ctx.close();
}, async () => {
  const v = await visitor({ kept: { ...told(), "bitpulse.usage.words": "3" } });
  await v.go("/doors/");
  await v.page.locator("#open-settings").click();
  const text = await v.page.locator("dialog[open]").first().innerText();
  check("Settings says the words beside the switch, and that the choice takes effect at once", text.includes(NEW) && text.includes("This choice takes effect immediately.") && text.includes("Share usage totals across bitblocks.network"), text.slice(0, 400));
  await v.shot("settings");
  await v.page.waitForTimeout(500);
  const daily = v.sent.filter((b) => { try { return JSON.parse(b).v === 2; } catch { return true; } });
  check("nothing but view counts was meant for the collector", daily.length === 0, v.sent);
  await v.ctx.close();
}, async () => {
  const v = await visitor({ kept: told(), gpc: true });
  const settings = async () => {
    await v.go("/doors/");
    await v.page.locator("#open-settings").click();
    await v.page.locator("#set-usage").waitFor({ state: "visible" });
  };
  const said = () => v.page.evaluate(() => { const [box, note] = [document.getElementById("set-usage"), document.getElementById("set-usage-note")]; return { on: box.checked, stuck: box.disabled, note: note.hidden ? "" : note.textContent }; });
  await settings();
  const off = await said();
  check("asks for privacy: nothing is remembered as told, and nothing sent", (await v.remembered()).words === null && v.sent.length === 0, v.sent);
  check("asks for privacy: the switch is off, can be pressed, and says why", !off.on && !off.stuck && off.note.includes("so counting is off here"), off);
  await v.shot("privacy-off");
  await v.page.locator("#set-usage").click();
  const on = await said();
  check("pressed: it is on, and says it was their choice", on.on && on.note.includes("You turned counting on for this site"), on);
  await v.shot("privacy-on");
  const inSight = await v.page.evaluate((words) => { const p = [...document.querySelectorAll("dialog[open] p")].find((p) => p.textContent.includes(words)); const b = p?.getBoundingClientRect(); return !!b && b.top >= 0 && b.bottom <= innerHeight; }, NEW);
  check("the whole words are in sight beside it, and so they have been told", inSight && (await v.remembered()).words === "3", { inSight, r: await v.remembered() });
  await v.go("/doors/");
  check("the next time they come: no sheet", (await v.sheet(4500)) === null, null);
  await settings();
  check("still on", (await said()).on, await said());
  await v.page.locator("#set-usage").click();
  const again = await said();
  check("pressed again: off", !again.on && again.note.includes("so counting is off here"), again);
  await v.ctx.close();
});
try {
  // The first by itself: beside others on a busy machine the words could take longer than the page waits for them (1.5 s),
  // and then it is the late script's case, which has its own below.
  const alone = (c) => c().catch((e) => check("a case ran to its end", false, String(e).slice(0, 400)));
  await alone(cases.shift());
  const next = cases[Symbol.iterator]();
  await Promise.all([1, 2, 3].map(async () => { for (const c of next) await alone(c); }));
} finally {
  await browser.close();
}
console.log(fail.length ? `${fail.length} of ${count} failed: ${fail.join("; ")}` : `all ${count} checks passed`);
process.exit(fail.length ? 1 : 0);
