// What is counted, told in a line over the place (src/shell/counting.ts) to somebody who came straight into the room or one
// of our worlds and never opens the menu. In a real Chrome, every press real, at a desk, on a phone, and on the smallest one:
//   - it comes over the room, in sight and to be pressed, and takes neither the keys nor the view; nothing is sent before it;
//   - twelve seconds in sight, or OK: told, it goes, what was held is sent, and it doesn't come again;
//   - gone sooner: not told, nothing sent, and it comes again the next time;
//   - the menu opened: it goes, and the menu's own sheet tells them; "More": the whole words with the switch;
//   - "Turn it off": off at once, nothing sent, said where to turn it on;
//   - over one of our worlds too; over somebody else's never; nor for who was told, is off, or asks not to be counted;
//   - it comes three seconds after the place, beside the menu's messages on arriving and never on one, stands clear of everything the menu has in sight, and
//     where there is no room for it (the smallest phone with large text, a phone lying on its side) nothing counts as told.
//   - somebody new in the room is told in the prototype's sheet, with the switch, by one press, and no line comes after it.
//
//   npm run build && npm run trial -- trials/counting-line.mjs        (SHOTS=<folder> for pictures)
//
// Real: this checkout's build, BitPulse's script in it. Made up: the collector (it writes down what it is sent: nothing
// reaches the real one), the relays, BitLogin (a blank page), the two worlds. Not tried: a headset, where it never comes.
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN, TYPES } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network", COLLECTOR = "https://collect.relay.bitblocks.network";
const OURS = "https://gallery.bitblocks.network", OTHER = "https://forge.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
// The real Gallery, as NSWP builds it (sites/gallery/dist), for what it says on arriving itself. Without a build of it: the empty page.
const GALLERY = process.env.GALLERY_DIST ?? join(NSWP, "sites/gallery/dist");
const portal = servedFrom(DIST), SHOTS = process.env.SHOTS;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
setTimeout(() => { console.error("counting-line: over twenty-five minutes, stopped"); process.exit(2); }, 25 * 60_000).unref();
let total = 0;
const fail = [];
const check = (name, ok, got) => { total++; if (!ok) fail.push(name); console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`); };
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
/** Asked over and over: true as soon as it is so, false after `ms`. */
const until = async (ask, ms) => { for (const end = Date.now() + ms; Date.now() < end; await wait(100)) if (await ask().catch(() => false)) return true; return false; };
const DESK = { viewport: { width: 1280, height: 800 } }, PHONE = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }, SMALL = { ...PHONE, viewport: { width: 320, height: 568 } };
const LYING = { ...PHONE, viewport: { width: 844, height: 390 } };
const WORDS = "BitPulse, our own counter";

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
async function visit(screen, { kept = {}, privacy = false, large = false, to = "/walk/", real = false, fresh = false } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...screen });
  const sent = [], errors = [];
  await ctx.addInitScript(([kept, privacy, large, fresh]) => {
    Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false });
    if (privacy) Object.defineProperty(Navigator.prototype, "globalPrivacyControl", { get: () => true });
    if (location.origin !== "https://portal.bitblocks.network" || window !== window.top) return;
    if (large) addEventListener("DOMContentLoaded", () => { document.documentElement.style.fontSize = "200%"; });
    if (localStorage.getItem("trial:kept")) return;
    for (const [k, v] of Object.entries({ ...kept, "trial:kept": "1", ...(fresh ? {} : { "bitportal:told-prototype": String(Date.now() - 60_000) }) })) localStorage.setItem(k, v);
  }, [kept, privacy, large, fresh]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch { /* not a request */ } }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === COLLECTOR) { sent.push(JSON.parse(route.request().postData() ?? "null")); return route.fulfill({ status: 204, headers: { "access-control-allow-origin": PORTAL } }); }
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (real && u.origin === OURS) {
      const file = normalize(join(GALLERY, u.pathname.endsWith("/") ? `${u.pathname}index.html` : u.pathname));
      return file.startsWith(GALLERY) && existsSync(file) ? route.fulfill({ status: 200, contentType: TYPES[extname(file)] ?? "application/octet-stream", body: readFileSync(file) }) : route.fulfill({ status: 404, body: "" });
    }
    if ((u.origin === OURS || u.origin === OTHER) && u.pathname === "/") return route.fulfill({ status: 200, contentType: "text/html", body: `<!doctype html><title>A world</title><body style="background:#fff"><script>parent.postMessage({ nswp: "here", at: "/" }, "*")</script>` });
    return route.abort();
  });
  // What a screen reader is told: words put into a status that is in place already, and whether the line stood there by then.
  await ctx.addInitScript(() => {
    if (window !== window.top) return;
    window.__aloud = [];
    new MutationObserver((all) => {
      for (const m of all) if (m.target.nodeType === 1 && m.target.classList.contains("shell-aloud") && m.target.isConnected && m.addedNodes.length) {
        const l = document.querySelector(".shell-counting");
        window.__aloud.push({ at: performance.now(), text: m.target.textContent, inSight: !!l && !l.hidden });
      }
    }).observe(document, { subtree: true, childList: true });
    // Each message of the menu's, as it is first in sight.
    window.__said = [];
    const seen = new WeakSet();
    setInterval(() => { for (const m of document.querySelector(".shell-menu > *")?.shadowRoot?.querySelectorAll(".says > *") ?? []) if (!seen.has(m)) { seen.add(m); window.__said.push(performance.now()); } }, 50);
  });
  const page = await ctx.newPage();
  // Said as it comes, once: a page that can't start at all fails every check after it, and only this says why.
  page.on("pageerror", (e) => { const said = String(e).slice(0, 200); if (!errors.includes(said)) console.log(`page error: ${said}`); errors.push(said); });
  const line = page.locator(".shell-counting"), menu = page.locator(".shell-menu"), sheet = page.locator("dialog.notice[open]");
  const press = async (locator) => { const b = await locator.first().boundingBox({ timeout: 8000 }); const at = [b.x + b.width / 2, b.y + b.height / 2]; await (screen.isMobile ? page.touchscreen.tap(...at) : page.mouse.click(...at)); };
  const v = {
    ctx, page, line, menu, sheet, sent, errors, press,
    go: () => page.goto(`${PORTAL}/shell/#to=${encodeURIComponent(to)}`, { timeout: 60000 }),
    /** Until it can be read, faded in whole (Playwright calls it visible at no opacity too): the room takes its time where a page is drawn in software. */
    comes: (ms = 60000) => until(() => page.evaluate(() => { const l = document.querySelector(".shell-counting"); return !!l && !l.hidden && getComputedStyle(l).opacity === "1"; }), ms),
    /** Where the frame is, whether the line stands there, and what is written down of it. */
    state: async () => ({ at: page.frames().map((f) => f.url()), menu: await menu.getByRole("button", { name: /^Menu/ }).first().isVisible(), line: await line.isVisible(), words: await v.words(), sent }),
    goes: (ms) => line.waitFor({ state: "hidden", timeout: ms }).then(() => true, () => false),
    /** The menu has come, and longer than the line would take after it. */
    settled: async () => { const up = await menu.getByRole("button", { name: /^Menu/ }).first().waitFor({ timeout: 90000 }).then(() => true, () => false); await wait(8000); return up; },
    daily: () => sent.filter((b) => b?.v === 2),
    words: () => page.evaluate(() => localStorage.getItem("bitpulse.usage.words")),
    /** Everything of it in sight with nothing over it, and who has the keys. */
    look: () => page.evaluate(() => {
      const l = document.querySelector(".shell-counting"), b = l.getBoundingClientRect();
      const over = [...l.querySelectorAll("button")].map((x) => { const r = x.getBoundingClientRect(); return { label: x.textContent, high: r.height, top: document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === x }; });
      return { text: l.querySelector("p").textContent, in: b.left >= 0 && b.right <= innerWidth && b.top >= 0 && b.bottom <= innerHeight, wide: l.scrollWidth <= l.clientWidth, share: b.height / innerHeight, over, keys: l.contains(document.activeElement),
        // The menu's own parts in sight that it stands on, and its messages still up.
        on: [...document.querySelector(".shell-menu > *").shadowRoot.querySelectorAll(".id, .menu, .as, .full, .bar, .world-tile, .says > *")].filter((x) => { const r = x.getBoundingClientRect(); return r.height && getComputedStyle(x).visibility !== "hidden" && r.right > b.left && r.left < b.right && r.bottom > b.top && r.top < b.bottom; }).map((x) => x.className),
        says: document.querySelector(".shell-menu > *").shadowRoot.querySelectorAll(".says > *").length, below: innerHeight - b.bottom };
    }),
  };
  return v;
}
const alone = (name, run) => run().catch((e) => check(`${name}: ran to its end`, false, String(e).slice(0, 400)));
try {
  // Without its menu the page has no line either: said at once, and nothing else is waited for (2026-12-24, twenty-five minutes).
  {
    const v = await visit(DESK);
    await v.go();
    const up = await v.menu.getByRole("button", { name: /^Menu/ }).first().waitFor({ timeout: 90000 }).then(() => true, () => false);
    check("the page above the places starts, with its menu", up && v.errors.length === 0, v.errors);
    await v.ctx.close();
    if (!up) { await browser.close(); process.exit(1); }
  }
  for (const [name, screen] of [["desk", DESK], ["phone", PHONE], ["smallest phone", SMALL]]) await alone(name, async () => {
    const v = await visit(screen);
    await v.go();
    check(`${name}: the line comes over the room`, await v.comes());
    const came = Date.now(), look = await v.look();
    check(`${name}: BitPulse's short words, with three presses a thumb high, all in sight`, look.text.startsWith(WORDS) && look.in && look.wide && look.over.map((b) => b.label).join() === "More,Turn it off,OK" && look.over.every((b) => b.top && b.high >= 44), look);
    check(`${name}: less than half the view, and the keys stay with the place`, look.share < 0.45 && !look.keys, look);
    check(`${name}: it stands on nothing of the menu's, none of its messages, and clear of the thumbs`, look.on.length === 0 && look.below >= 190, look);
    // Seconds after the menu's own greeting, which is read out first: the line may stand there silent until then.
    await until(() => v.page.evaluate(() => window.__aloud.length > 0), 10000);
    await wait(700);
    const { aloud, said } = await v.page.evaluate(() => ({ aloud: window.__aloud, said: window.__said }));
    check(`${name}: a screen reader is told the words once, as the line stands there, after the menu's greeting`, aloud.length === 1 && aloud[0].text === look.text && aloud[0].inSight && said.filter((t) => t < aloud[0].at).every((t) => aloud[0].at - t >= 2400), { aloud, said });
    check(`${name}: nothing sent, nothing remembered`, v.sent.length === 0 && (await v.words()) === null, v.sent);
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `counting-line-${name.replace(/ /g, "-")}.png`) });
    if (name === "desk") {
      await wait(Math.max(0, 9500 - (Date.now() - came)));
      check(`${name}: nine seconds on, still nothing sent and not told`, v.sent.length === 0 && (await v.words()) === null, v.sent);
      const gone = await v.goes(60000), after = Date.now() - came;
      check(`${name}: it goes by itself, after its twelve seconds`, gone && after >= 11_000, after);
    } else {
      await v.press(v.line.getByRole("button", { name: "OK" }));
      check(`${name}: OK puts it away`, await v.goes(3000));
    }
    await wait(1500);
    check(`${name}: told, and what was held goes`, (await v.words()) === "3" && v.daily().some((b) => b.count === "place"), [await v.words(), v.sent]);
    await v.go();
    check(`${name}: come again, the menu is there`, await v.settled(), await v.state());
    check(`${name}: it doesn't come again`, !(await v.line.isVisible()), await v.state());
    check(`${name}: no page errors`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  });
  await alone("gone sooner", async () => {
    const v = await visit(DESK);
    await v.go();
    await v.comes();
    await wait(3000);
    await v.page.goto("about:blank");
    check("gone sooner: nothing was sent", v.sent.length === 0, v.sent);
    await v.go();
    check("gone sooner: not told, so it comes again", (await v.words()) === null && await v.comes());
    await v.ctx.close();
  });
  await alone("pointed at", async () => {
    const v = await visit(DESK);
    await v.go();
    await v.comes();
    const b = await v.line.boundingBox();
    for (const end = Date.now() + 16000; Date.now() < end; await wait(500)) await v.page.mouse.move(b.x + 20 + (Date.now() % 40), b.y + 12);
    check("pointed at: it stays for as long as the mouse moves on it", (await v.line.isVisible()) && (await v.words()) === null);
    check("pointed at: left lying there, the mouse doesn't hold it", await v.goes(20000) && (await v.words()) === "3");
    await v.ctx.close();
  });
  await alone("a mouse at rest", async () => {
    const v = await visit(DESK);
    await v.go();
    // Where the line will come, long before it does, and never moved again.
    await v.page.mouse.move(DESK.viewport.width / 2, 110);
    check("a mouse at rest: the line comes under it", await v.comes());
    const came = Date.now(), b = await v.line.boundingBox();
    const gone = await v.goes(30000), after = Date.now() - came;
    check("a mouse at rest: and it goes after its twelve seconds all the same, told", b.y < 110 && b.y + b.height > 110 && gone && after < 20000 && (await v.words()) === "3", { b, after });
    await v.ctx.close();
  });
  await alone("the menu", async () => {
    const v = await visit(DESK);
    await v.go();
    await v.comes();
    await v.press(v.menu.getByRole("button", { name: /^Menu/ }));
    const told = await v.sheet.waitFor({ timeout: 8000 }).then(() => v.sheet.innerText(), () => "");
    check("the menu: opened, the line is gone and the sheet tells them", told.includes("BitPulse counts views") && await v.goes(2000), told);
    await v.press(v.sheet.locator(".notice-foot button"));
    await wait(500);
    await v.page.keyboard.press("Escape");
    await wait(6000);
    check("the menu: told there, the line doesn't come back", !(await v.line.isVisible()) && (await v.words()) === "3");
    await v.ctx.close();
  });
  // "Send to an agent" (src/shell/comment-window.ts) opens over the place at a press there, the line with it in sight.
  for (const [name, screen] of [["desk", DESK], ["phone", PHONE]]) await alone(`a comment's window, ${name}`, async () => {
    const v = await visit(screen, { kept: { "bitportal:fps": "0" } }), choice = v.page.locator(".choose-session dialog.comment-sessions"), n = (t) => `a comment's window, ${name}: ${t}`;
    await v.go();
    check(n("the line is there first"), await v.comes());
    const spot = [[-900, 900, -3000], [-900, 0, -3000]], room = v.page.frames().find((f) => f.url().includes("/walk/"));
    await room.evaluate((comment) => addEventListener("pointerdown", () => parent.postMessage({ nswp: "comment", t: "comment", comment }, "*"), { once: true, capture: true }), {
      type: "spatial-comment", version: 1, id: "c1".repeat(12), created: Math.floor(Date.now() / 1000), site: PORTAL, frame: "world-mm-y-up", world: { name: "Your room" },
      view: { positionMm: [0, 1200, 600], xyzw: [0, 0, 0, 1], projection: [1.08, 0, 0, 0, 0, 1.73, 0, 0, 0, 0, -1, -1, 0, 0, -0.2, 0], scale: 1, xr: false },
      color: "#ffbb32", weight: 2, text: "Move this lamp to the left.", marks: [{ mode: "surface", pointsMm: spot }], anchorMm: spot[0] });
    const { width, height } = screen.viewport, at = [width / 2, height * 0.4];
    await (screen.isMobile ? v.page.touchscreen.tap(...at) : v.page.mouse.click(...at));
    check(n("it opens"), await choice.waitFor({ timeout: 10000 }).then(() => true, () => false));
    check(n("the line goes at once, and doesn't stand under it"), await v.goes(1000));
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `counting-line-comment-${name}.png`) });
    await wait(14000);
    check(n("longer than its twelve seconds: it stays away, nothing sent, not told"), await choice.isVisible() && !(await v.line.isVisible()) && v.sent.length === 0 && (await v.words()) === null, v.sent);
    await v.press(choice.getByRole("button", { name: "Close", exact: true }));
    check(n("closed, the line comes back"), await choice.waitFor({ state: "hidden", timeout: 5000 }).then(() => true, () => false) && await v.comes(20000), await v.state());
    check(n("no page errors"), v.errors.length === 0, v.errors);
    await v.ctx.close();
  });
  for (const [name, screen] of [["desk", DESK], ["phone", PHONE]]) await alone(`More, ${name}`, async () => {
    const v = await visit(screen);
    await v.go();
    await v.comes();
    await v.press(v.line.getByRole("button", { name: "More" }));
    const told = await v.sheet.waitFor({ timeout: 8000 }).then(() => v.sheet.innerText(), () => "");
    check(`More, ${name}: the whole words, with the switch on`, told.includes("BitPulse counts views") && await v.sheet.locator("input[type=checkbox]").isChecked() && !(await v.line.isVisible()), told);
    check(`More, ${name}: still nothing sent`, v.sent.length === 0, v.sent);
    await v.press(v.sheet.locator("input[type=checkbox]"));
    await v.press(v.sheet.locator(".notice-foot button"));
    await wait(1500);
    check(`More, ${name}: switched off there, nothing is sent, and the place has the keys`, v.sent.length === 0 && await v.page.evaluate(() => localStorage.getItem("bitpulse.usage.v1") === "off" && document.activeElement?.id === "view"), v.sent);
    await v.ctx.close();
  });
  for (const [name, screen] of [["desk", DESK], ["phone", PHONE]]) await alone(`Turn it off, ${name}`, async () => {
    const v = await visit(screen);
    await v.go();
    await v.comes();
    await v.press(v.line.getByRole("button", { name: "Turn it off" }));
    await wait(300);
    check(`Turn it off, ${name}: off at once, and said where to turn it on`, (await v.line.innerText()).includes("in the menu, under View") && (await v.page.evaluate(() => localStorage.getItem("bitpulse.usage.v1"))) === "off");
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `counting-line-off-${name}.png`) });
    check(`Turn it off, ${name}: then it goes`, await v.goes(8000));
    await wait(12000);
    check(`Turn it off, ${name}: nothing is sent, and it wasn't taken for told`, v.sent.length === 0 && (await v.words()) === null, v.sent);
    await v.ctx.close();
  });
  let took = 60000;
  for (const [name, screen] of [["desk", DESK], ["phone", PHONE]]) await alone(`one of our worlds, ${name}`, async () => {
    const v = await visit(screen, { to: `${OURS}/` });
    await v.go();
    const from = Date.now(), came = await v.comes();
    if (came && name === "desk") took = Date.now() - from;
    check(`one of our worlds, ${name}: the line comes there too`, came);
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `counting-line-light-${name}.png`) });
    await v.press(v.line.getByRole("button", { name: "Turn it off" }));
    await wait(300);
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `counting-line-light-off-${name}.png`) });
    await v.ctx.close();
  });
  // With what the Gallery and its menu say on arriving: five seconds in, and as the line comes.
  if (!existsSync(join(GALLERY, "index.html"))) check("the real Gallery: there is a build of it (GALLERY_DIST, or sites/gallery/dist in NSWP)", false, GALLERY);
  else for (const [name, screen] of [["desk", DESK], ["phone", PHONE], ["phone on its side", LYING]]) await alone(`the real Gallery, ${name}`, async () => {
    const v = await visit(screen, { to: `${OURS}/`, real: true });
    await v.go();
    const said = () => v.page.evaluate(() => [...(document.querySelector(".shell-menu > *")?.shadowRoot?.querySelectorAll(".says > *") ?? [])].map((x) => x.textContent));
    let first = [];
    for (const end = Date.now() + 60000; Date.now() < end && !first.length && !(await v.line.isVisible()); await wait(200)) first = await said();
    console.log(`     the real Gallery, ${name}: said on arriving: ${JSON.stringify(first)}`);
    const from = Date.now();
    check(`the real Gallery, ${name}: the menu speaks first`, first.length > 0 && !(await v.line.isVisible()), first);
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `counting-line-gallery-${name.replace(/ /g, "-")}-arriving.png`) });
    const came = await v.comes(name === "phone on its side" ? 25000 : 90000), after = Date.now() - from;
    if (!came && name === "phone on its side") {
      // No room for it above the thumb controls: the menu's sheet tells them, and until then nothing counts as told.
      console.log(`     the real Gallery, ${name}: no room for the line`);
      check(`the real Gallery, ${name}: no room for the line, so nothing sent and not told`, v.sent.length === 0 && (await v.words()) === null, v.sent);
      if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `counting-line-gallery-phone-on-its-side.png`) });
      return void await v.ctx.close();
    }
    const look = await v.look();
    console.log(`     the real Gallery, ${name}: the line came ${after} ms after the first message`);
    // Three seconds, half a one between two looks, and what a page drawn in software takes: before, it waited ten more.
    check(`the real Gallery, ${name}: the line comes some three seconds after the place, not once the menu has done speaking`, came && after < 8000, { after, says: await said() });
    check(`the real Gallery, ${name}: on nothing of the menu's`, look.on.length === 0 && look.over.every((b) => b.top), look);
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `counting-line-gallery-${name.replace(/ /g, "-")}.png`) });
    await until(() => v.page.evaluate(() => window.__aloud.length > 0), 15000);
    const order = await v.page.evaluate(() => ({ aloud: window.__aloud.map((a) => a.at), said: window.__said }));
    check(`the real Gallery, ${name}: read out once, seconds after the last greeting before it`, order.aloud.length === 1 && order.said.length > 0 && order.said.filter((t) => t < order.aloud[0]).every((t) => order.aloud[0] - t >= 2400), order);
    await v.ctx.close();
  });
  // The same made-up world at an address that isn't on the list. It draws no menu, so there is none to wait for: the line has
  // the time it took over ours, and fifteen seconds more; and the visitor is still in that world then, not back in the room.
  await alone("a world not on BitPulse's list", async () => {
    const v = await visit(DESK, { to: `${OTHER}/` });
    await v.go();
    const came = await v.line.waitFor({ state: "visible", timeout: took + 15000 }).then(() => true, () => false), is = await v.state();
    console.log(`     a world not on BitPulse's list: ${JSON.stringify({ took, came, ...is })}`);
    check("a world not on BitPulse's list: the line never comes", !came && !is.line, is);
    check("a world not on BitPulse's list: and they are in it", is.at.some((u) => u.startsWith(`${OTHER}/`)), is.at);
    check("a world not on BitPulse's list: nothing sent, and not told", is.sent.length === 0 && is.words === null, is);
    await v.ctx.close();
  });
  // The line stands in the room, and they go on into such a world: it goes with the room. The frame goes there itself, as by a
  // world's own door: the page around it hears of it only as the world says it is there.
  await alone("from the room into a world not on the list", async () => {
    const v = await visit(DESK);
    await v.go();
    check("from the room into a world not on the list: the line stands in the room", await v.comes(), await v.state());
    await v.page.evaluate((other) => {
      window.__over = null;
      const l = document.querySelector(".shell-counting");
      // After the page's own hearing of the same word.
      addEventListener("message", (e) => { if (e.origin === other && e.data?.nswp === "here") setTimeout(() => { window.__over = l.isConnected && !l.hidden; }, 0); });
    }, OTHER);
    await v.page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }).evaluate((to) => { location.assign(to); }, `${OTHER}/`).catch(() => {});
    await until(() => v.page.evaluate(() => window.__over !== null), 30000);
    const over = await v.page.evaluate(() => window.__over);
    check("from the room into a world not on the list: gone as the world says it is there", over === false, { over, ...await v.state() });
    await wait(15000);
    const is = await v.state();
    check("from the room into a world not on the list: it stays away there, nothing sent, and not told", !is.line && is.sent.length === 0 && is.words === null && is.at.some((u) => u.startsWith(`${OTHER}/`)), is);
    await v.ctx.close();
  });
  for (const [name, o] of [["told before", { kept: { "bitpulse.usage.words": "3" } }], ["switched off before", { kept: { "bitpulse.usage.v1": "off" } }], ["a browser that asks for privacy", { privacy: true }]]) await alone(name, async () => {
    const v = await visit(DESK, o);
    await v.go();
    check(`${name}: the menu came`, await v.settled(), await v.state());
    check(`${name}: no line`, !(await v.line.isVisible()), await v.state());
    await v.ctx.close();
  });
  // A long message of the menu's while the line stands (put into the menu's own place for messages, as the kit does): on a
  // small window the two would touch, so the line steps back, its time stands still, and it comes again.
  for (const [name, screen] of [["smallest phone", SMALL], ["phone on its side", LYING]]) await alone(`a long message, ${name}`, async () => {
    const v = await visit(screen);
    await v.go();
    if (!(await v.comes(name === "phone on its side" ? 40000 : 60000))) {
      const is = await v.state();
      if (name === "phone on its side") check(`a long message, ${name}: no room for the line at all, so nothing sent and not told`, is.menu && is.words === null && is.sent.length === 0, is);
      else check(`a long message, ${name}: the line came first`, false, is);
      return void await v.ctx.close();
    }
    await wait(4000);
    const put = await v.page.evaluate(() => {
      const box = document.querySelector(".shell-menu > *").shadowRoot.querySelector(".says"), m = document.createElement("div");
      m.className = "say"; m.id = "trial-long"; m.textContent = "A long message of the menu's, as a place may say it. ".repeat(9);
      box.append(m);
      const a = m.getBoundingClientRect(), b = document.querySelector(".shell-counting").getBoundingClientRect();
      return { message: [a.top, a.bottom, a.left, a.right], line: [b.top, b.bottom, b.left, b.right], touch: a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom };
    });
    check(`a long message, ${name}: it reaches the line (else this tries nothing)`, put.touch, put);
    check(`a long message, ${name}: the line steps back`, await v.goes(1500), put);
    await wait(12000);
    check(`a long message, ${name}: twelve seconds behind it tell nobody anything`, (await v.words()) === null && v.sent.length === 0 && !(await v.line.isVisible()), v.sent);
    await v.page.evaluate(() => document.querySelector(".shell-menu > *").shadowRoot.querySelector("#trial-long").remove());
    check(`a long message, ${name}: it comes again`, await v.comes(15000), await v.state());
    const back = Date.now(), gone = await v.goes(30000), after = Date.now() - back;
    check(`a long message, ${name}: then the rest of its twelve seconds, and told`, gone && after >= 4000 && (await v.words()) === "3", after);
    await v.ctx.close();
  });
  // Somebody new, straight into the room: one sheet tells them of the prototype and, in short, of counting, and no line comes after it.
  for (const [name, screen] of [["desk", DESK], ["phone", PHONE], ["smallest phone", SMALL], ["phone on its side", LYING]]) await alone(`new in the room, ${name}`, async () => {
    const v = await visit(screen, { fresh: true });
    await v.go();
    const inRoom = v.page.frameLocator("#view").locator("dialog.notice[open]");
    const text = await inRoom.waitFor({ timeout: 60000 }).then(() => inRoom.innerText(), () => "");
    check(`new in the room, ${name}: one sheet with both, and the switch on`, text.includes("early prototype") && text.includes(WORDS) && text.includes("Share usage totals") && await inRoom.locator("input[type=checkbox]").isChecked(), text);
    const fits = await inRoom.evaluate((d) => { const w = d.ownerDocument.defaultView, inside = (e) => { const b = e.getBoundingClientRect(); return b.height > 0 && b.top >= 0 && b.bottom <= w.innerHeight && b.left >= 0 && b.right <= w.innerWidth; }; return { title: inside(d.querySelector("h2")), press: inside(d.querySelector(".notice-foot button")), box: inside(d.querySelector("input")), counting: (() => { const more = d.querySelector(".more"), said = more?.previousElementSibling, foot = d.querySelector(".notice-foot").getBoundingClientRect().top; return !!said && inside(said) && inside(more) && more.getBoundingClientRect().bottom <= foot + 1; })() }; });
    check(`new in the room, ${name}: its title, the words on counting with the press for all of them, the switch and its press are in sight without scrolling`, fits.title && fits.counting && fits.press && fits.box, fits);
    // The menu is this page's, above the frame: with it there, nothing of it may lie on the sheet, to the eye or to a press.
    await v.menu.locator(":scope > *").first().waitFor({ state: "attached", timeout: 90000 }).catch(() => {});
    await wait(3000);
    const boxes = await inRoom.evaluate((d) => [["title", "h2"], ["switch", ".notice-choice"], ["press", ".notice-foot button"]].map(([what, q]) => { const b = d.querySelector(q).getBoundingClientRect(); return [what, b.left, b.top, b.right, b.bottom]; }));
    const over = await v.page.evaluate((boxes) => {
      const bad = [], menu = document.querySelector(".shell-menu");
      for (const [what, l, t, r, b] of boxes) for (const x of [0.03, 0.5, 0.97]) for (const y of [0.05, 0.5, 0.95]) { const hit = document.elementFromPoint(l + (r - l) * x, t + (b - t) * y); if (hit?.id !== "view") bad.push([what, x, y, hit?.className || hit?.nodeName]); }
      return { bad, menu: !!menu?.firstElementChild, seen: menu ? getComputedStyle(menu).opacity : null };
    }, boxes);
    check(`new in the room, ${name}: nothing lies over its title, the switch or its press, with the menu there`, over.menu && over.seen === "0" && !over.bad.length, over);
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `counting-new-room-${name.replace(/ /g, "-")}.png`) });
    check(`new in the room, ${name}: nothing sent before the press, no line behind it`, v.sent.length === 0 && (await v.words()) === null && !(await v.line.isVisible()), v.sent);
    if (name === "phone") await v.press(inRoom.locator("input[type=checkbox]"));
    await v.press(inRoom.locator(".notice-foot button"));
    check(`new in the room, ${name}: the sheet gone, the menu is back`, await until(() => v.page.evaluate(() => { const m = document.querySelector(".shell-menu"); return !m.inert && getComputedStyle(m).opacity === "1"; }), 2000));
    check(`new in the room, ${name}: the menu came`, await v.settled(), await v.state());
    await wait(4000);
    const off = await v.page.evaluate(() => localStorage.getItem("bitpulse.usage.v1") === "off");
    if (name === "phone") check(`new in the room, ${name}: switched off there, it is off everywhere, nothing is sent, and no line comes`, off && v.sent.length === 0 && !(await v.line.isVisible()), v.sent);
    else check(`new in the room, ${name}: one press has told them, what was held goes, and no line comes`, !off && (await v.words()) === "3" && v.daily().some((b) => b.count === "place") && !(await v.line.isVisible()), [await v.words(), v.sent]);
    // On into one of our worlds, and that page loaded again: told is told, and off is off.
    const before = v.daily().filter((b) => b.count === "place").length;
    if (name !== "phone") check(`new in the room, ${name}: the room is counted once`, before === 1, v.sent);
    await v.page.goto("about:blank");
    for (const how of ["one of our worlds next", "loaded again"]) {
      if (how === "loaded again") await v.page.reload(); else await v.page.goto(`${PORTAL}/shell/#to=${encodeURIComponent(`${OURS}/`)}`, { timeout: 60000 });
      await wait(12000);
      const at = await v.state();
      check(`new in the room, ${name}, ${how}: no line and no sheet${name === "phone" ? ", nothing sent" : ""}`, !at.line && !(await v.sheet.isVisible()) && (name !== "phone" || v.sent.length === 0), at);
    }
    check(`new in the room, ${name}: no page errors`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  });
  for (const [name, screen, large] of [["large text on the smallest phone", SMALL, true], ["a phone on its side", { ...PHONE, viewport: { width: 844, height: 390 } }, false]]) await alone(name, async () => {
    const v = await visit(screen, { large });
    await v.go();
    const ready = await v.settled();
    await wait(14000);
    const up = await v.line.isVisible(), look = up ? await v.look() : null, words = await v.words();
    check(`${name}: shown only with room for it, and what wasn't shown isn't told`, ready && (up ? look.on.length === 0 && look.below >= 190 : words === null && v.sent.length === 0), { up, look, words, sent: v.sent });
    if (SHOTS) await v.page.screenshot({ path: join(SHOTS, `counting-line-${large ? "large-text" : "lying"}.png`) });
    await v.ctx.close();
  });
} finally {
  await browser.close();
}
console.log(fail.length ? `${fail.length} of ${total} failed: ${fail.join("; ")}` : `all ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
