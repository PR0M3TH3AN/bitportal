// Your computers in the shell's menu, over every world (src/shell/computers-window.ts; NSWP
// docs/backlog/your-computers-in-every-world.md). Every press a real one: the mouse at a place on the screen.
//   - the shell over the room: its menu's "Your computers" tab, then "A terminal on <name>": the shell's own window
//     comes up beside the world, with /computers/ in it, and a terminal opens there;
//   - a door (the room's own "Go to Cyberspace"): the world in the other frame changes; the window and its terminal
//     are the same as they were;
//   - "Put away" on its bar: hidden, the terminal still open; the menu's "Show your computers": back; "Close": gone.
//     Each is pressed only once the menu is seen to be gone, and says how long it took and what lay on top.
//
// What is real: this checkout's build (trials/served.mjs), the kit, a real Chrome, every press. Made up: the visitor
// (a key made here, standing in for their sign-in), their computer (a key with nothing listening), the relays.
//
//   npm run build && npm run trial -- trials/shell-computers.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "computers", "index.html")) || !existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const core = await import(join(HERE, "..", "vendor", "nswp", "nswp-core.js"));

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("shell-computers: over eight minutes, stopped");
  process.exit(2);
}, 8 * 60 * 1000).unref();

const OWNER_KEY = new Uint8Array(32).fill(21);
const OWNER = core.getPublicKey(OWNER_KEY);
const BOX = core.getPublicKey(new Uint8Array(32).fill(22));
/** Without a computer in the list and so without a terminal (NO_TERMINAL=1), as the orchestrator pressed it on the live site. */
const NO_TERMINAL = process.env.NO_TERMINAL === "1";
const COMPUTERS = JSON.stringify(NO_TERMINAL ? [] : [{ pubkey: BOX, owner: OWNER, name: "Trial box", relays: [], addedAt: 1 }]);

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1440, height: 900 }, reducedMotion: "reduce" });
await ctx.addInitScript(([list, owner]) => {
  window.__refused = [];
  // Every part of a press, as each page hears it: what it landed on, and whether anything prevented it.
  window.__presses = [];
  for (const type of ["pointerdown", "mousedown", "pointerup", "mouseup", "click", "pointercancel"]) addEventListener(type, (e) => {
    const t = e.composedPath()[0];
    const one = { type, on: `${t?.tagName ?? "?"}.${t?.getAttribute?.("class") ?? ""} "${(t?.textContent ?? "").trim().slice(0, 16)}"`, x: Math.round(e.clientX), y: Math.round(e.clientY), at: Math.round(performance.now()) };
    window.__presses.push(one);
    setTimeout(() => (one.prevented = e.defaultPrevented), 0);
  }, { capture: true });
  addEventListener("securitypolicyviolation", (e) => window.__refused.push(`${e.violatedDirective} ${e.blockedURI}`.slice(0, 140)));
  try {
    if (location.origin === "https://portal.bitblocks.network" && !sessionStorage.getItem("seeded")) {
      sessionStorage.setItem("seeded", "1");
      localStorage.setItem("bitportal:computers", list);
      // Who the signer last said was signed in, as the shell reads it (session.ts, knownSignedIn): a key made here.
      localStorage.setItem("bitportal:signed-in", JSON.stringify({ pubkey: owner, until: 0 }));
    }
  } catch {}
}, [COMPUTERS, OWNER]);
await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
  let m;
  try { m = JSON.parse(String(raw)); } catch { return; }
  if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
  if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
}));
await ctx.route("**/*", async (route) => {
  const u = new URL(route.request().url());
  if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
  if (u.origin === PORTAL) return portal(route, u.pathname);
  return route.abort();
});
const page = await ctx.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
const wait = (ms) => page.waitForTimeout(ms);
const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
const hud = page.locator(".shell-menu");
/** A real press at the middle of something, once it stands still. */
const press = async (locator) => {
  const one = locator.first();
  if (!(await until(() => one.isVisible(), 20000))) return false;
  let b = await one.boundingBox();
  for (let i = 0; i < 20; i++) {
    await wait(120);
    const next = await one.boundingBox();
    if (b && next && Math.abs(next.x - b.x) < 0.5 && Math.abs(next.y - b.y) < 0.5) break;
    b = next;
  }
  if (!b) return false;
  await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
  await wait(350);
  return true;
};
const sheetOpen = () => hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
const openSheet = async () => {
  // Where a world holds the mouse, a press on the menu's button goes to that world: M, as a visitor would; and where
  // that does nothing either, let go by script and said so, only so that the rest can be tried.
  if (!(await sheetOpen()) && (await holder())) {
    await page.keyboard.press("m");
    if (!(await until(sheetOpen, 4000))) {
      console.log(`     the menu can't be had by a press or by M: ${JSON.stringify(await holder())}; let go by script`);
      for (const f of page.frames()) await f.evaluate(() => document.exitPointerLock()).catch(() => {});
      await wait(600);
    }
  }
  for (let n = 0; n < 3 && !(await sheetOpen()); n++) {
    await press(hud.getByRole("button", { name: /^Menu/ }));
    await until(sheetOpen, 12000);
  }
  return sheetOpen();
};
const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
/** A tab, by a real press on the chosen one and then the keyboard's arrows, wherever the bar has scrolled to. */
const goTab = async (name) => {
  for (let attempt = 0; attempt < 3; attempt++) {
    if (!(await openSheet())) continue;
    if ((await chosen()) === name) return true;
    await press(hud.locator('[role="tab"][aria-selected="true"]:visible'));
    for (let n = 0; n < 24 && (await chosen()) !== name; n++) {
      const was = await chosen();
      await page.keyboard.press("ArrowRight");
      for (let i = 0; i < 60 && (await chosen()) === was; i++) await wait(100);
    }
    if ((await chosen()) === name) return true;
  }
  return false;
};
/** Whether the menu is up, or the layer it lays over the page while it is: a press there only closes the menu. */
const outsideUp = () => page.evaluate(() => [...document.querySelectorAll("nswp-hud")].some((h) => [...(h.shadowRoot?.querySelectorAll(".outside") ?? [])].some((e) => e.getClientRects().length > 0 && getComputedStyle(e).pointerEvents !== "none" && getComputedStyle(e).display !== "none")));
/** The menu closed, and seen to be gone. By its own Close: Escape goes to whichever frame has the keys. */
const shutMenu = async () => {
  for (let n = 0; n < 4 && ((await sheetOpen()) || (await outsideUp())); n++) {
    await press(hud.getByRole("button", { name: "Close", exact: true }));
    await until(async () => !(await sheetOpen()) && !(await outsideUp()), 5000);
  }
  return !(await sheetOpen()) && !(await outsideUp());
};
/** What a press at the middle of something would land on: its name, inside the menu's own tree too. */
const onTop = async (locator) => {
  const b = await locator.first().boundingBox();
  if (!b) return "nothing there";
  return page.evaluate(([x, y]) => {
    const e = document.elementFromPoint(x, y);
    const inner = e?.shadowRoot?.elementFromPoint(x, y) ?? null;
    const said = (n) => `${n.tagName}.${n.getAttribute("class") ?? ""} "${(n.textContent ?? "").trim().slice(0, 30)}"`;
    return e ? (inner ? `${e.tagName} > ${said(inner)}` : said(e)) : "nothing there";
  }, [b.x + b.width / 2, b.y + b.height / 2]);
};
/** Which frame holds the mouse, if any: every press goes to it then, whatever the mouse is over. */
const holder = async () => {
  for (const f of page.frames()) {
    const on = await f.evaluate(() => (document.pointerLockElement ? document.pointerLockElement.tagName : null)).catch(() => null);
    if (on) return { frame: new URL(f.url()).pathname, on };
  }
  return null;
};
/** A press on a button of the window's bar with the menu gone, and what came of it: how long, and what lay on top. */
const pressBar = async (words, done) => {
  const button = page.locator(".shell-computers-bar button", { hasText: words });
  // The menu opened and closed first, over the window: the world asks for the mouse back as it closes.
  const got = { menuUp: await openSheet(), menuGone: await shutMenu(), before: await onTop(button) };
  // The world asks for the mouse a moment after the menu closes.
  await wait(600);
  got.held = await holder();
  got.keys = await page.evaluate(() => document.activeElement?.tagName + "#" + (document.activeElement?.id ?? ""));
  for (const f of page.frames()) await f.evaluate(() => void (window.__presses = [])).catch(() => {});
  got.pressed = await press(button);
  got.heard = {};
  for (const f of page.frames()) {
    const heard = await f.evaluate(() => window.__presses).catch(() => null);
    if (heard?.length) got.heard[new URL(f.url()).pathname] = heard;
  }
  const from = Date.now();
  got.ok = !!(await until(done, 15000));
  got.ms = Date.now() - from;
  if (!got.ok) Object.assign(got, { after: await onTop(button).catch(() => "gone"), menuBack: await outsideUp(), heldAfter: await holder() });
  // Not answered: the same press once more with no page able to hold the mouse (letting it go brings the menu up, which
  // is closed again first). This says why; it is no pass.
  if (!got.ok && got.heldAfter) {
    for (const f of page.frames()) await f.evaluate(() => { window.__lock = Element.prototype.requestPointerLock; Element.prototype.requestPointerLock = () => Promise.resolve(); document.exitPointerLock(); }).catch(() => {});
    await wait(600);
    const menuGone = await shutMenu();
    await wait(600);
    const heldThen = await holder();
    await press(button);
    got.mouseFree = { menuGone, heldThen, ok: !!(await until(done, 5000)) };
    // As it was, so that the next press meets the same world.
    for (const f of page.frames()) await f.evaluate(() => { if (window.__lock) Element.prototype.requestPointerLock = window.__lock; }).catch(() => {});
  }
  console.log(`     ${words}: ${JSON.stringify(got)}`);
  return got;
};
/** Who has the mouse once the menu has been opened and closed: a world moving the intense way takes it then. */
const heldAfterMenu = async () => {
  await openSheet();
  await shutMenu();
  return until(holder, 3000);
};
const row = (text) => hud.locator("button:visible").filter({ hasText: text });
const computersFrame = () => page.frames().find((f) => f.url().includes("/computers/"));
const worldUrl = () => page.evaluate(() => document.getElementById("view")?.contentWindow?.location?.href ?? document.getElementById("view")?.src ?? "");
const terminals = async () => { if (NO_TERMINAL) return 1; try { return await computersFrame()?.evaluate(() => window.__bitportalTest?.computers?.terminals().length ?? 0); } catch { return 0; } };

try {
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60000 });
  check("the shell, over the room, with its menu", await until(() => hud.getByRole("button", { name: /^Menu/ }).isVisible(), 60000));
  // The room's rows come a moment after it does.
  await until(() => page.evaluate(() => (window.__bitportalShell?.below?.world?.sections?.length ?? 0) > 3), 60000);
  console.log(`     with no window up, over the room: ${JSON.stringify(await heldAfterMenu())}`);
  check("its Your computers tab, pressed", await goTab("Your computers"), { tab: await chosen() });
  check("A terminal on Trial box is listed there, for the signed-in visitor", NO_TERMINAL || (await until(() => row(/^A terminal on Trial box/).first().isVisible(), 8000)));
  await press(row(NO_TERMINAL ? /^Add a computer/ : /^A terminal on Trial box/));
  const up = await until(() => page.locator(".shell-computers:not([data-kept])").isVisible(), 10000);
  const frame = await until(() => computersFrame(), 20000);
  check("the shell's own window comes up beside the world, with /computers/ in it", !!up && !!frame, { url: frame?.url() });
  // The visitor's sign-in, in that page: a key made here (its test aid), standing in for BitLogin's quiet signer.
  if (frame) {
    await until(() => frame.evaluate(() => window.__bitportalTest?.state?.ready), 30000);
    await frame.evaluate((k) => window.__bitportalTest.computers.useTestIdentity(Uint8Array.from(k)), [...OWNER_KEY]);
  }
  check("a terminal opens there on the computer pressed in the menu", await until(async () => (await terminals()) >= 1, 15000), { terminals: await terminals() });
  const before = await worldUrl();

  // ---- A door: the room's own row, "Go to Cyberspace".
  await goTab("Travel");
  await press(row(/^Go to Cyberspace/));
  const went = await until(async () => { const now = await worldUrl(); return now !== before && now.includes("cyberspace") ? now : null; }, 30000);
  check("through a door: the world in the other frame is another place", !!went, { before, now: await worldUrl() });
  await wait(1500);
  check("the window is where it was, and its terminal is still open", (await page.locator(".shell-computers:not([data-kept])").isVisible()) && computersFrame() === frame && (await terminals()) >= 1, { terminals: await terminals(), same: computersFrame() === frame });

  // ---- Put away, shown again, closed.
  const away = await pressBar("Put away", () => page.locator(".shell-computers[data-kept]").count().then((n) => n === 1));
  check("Put away: the menu closed over the window, and no world holds the mouse", away.menuUp && away.menuGone && !away.held, away.held);
  check("Put away, pressed: hidden, its terminal still open", away.ok && (await terminals()) >= 1, { ...away, terminals: await terminals() });
  await goTab("Your computers");
  await press(row(/^Show your computers/));
  check("Show your computers, pressed: back, as it was", (await until(() => page.locator(".shell-computers:not([data-kept])").isVisible(), 5000)) && computersFrame() === frame && (await terminals()) >= 1);
  const shut = await pressBar("Close", async () => (await page.locator(".shell-computers").count()) === 0 && !computersFrame());
  check("Close: the menu closed over the window, and no world holds the mouse", shut.menuUp && shut.menuGone && !shut.held, shut.held);
  check("the window's Close is not under anything of the menu's", shut.before.startsWith("BUTTON"), shut);
  check("Close, pressed: the window is gone, and its page with it", shut.ok, shut);
  // Without this the lines above would prove nothing: with no window up, this world does take the mouse.
  const taken = await heldAfterMenu();
  check("with the window gone, the same world takes the mouse as the menu closes", !!taken && taken.frame.includes("cyberspace"), taken);

  const refused = [];
  for (const f of page.frames()) refused.push(...(await f.evaluate(() => window.__refused ?? []).catch(() => [])));
  check("nothing refused by any page's rules (the page may be framed by this site)", refused.length === 0, refused);
  check("no page errors", errors.length === 0, errors);
} catch (e) {
  check("ran to the end", false, String(e).slice(0, 400));
} finally {
  await browser.close();
}
console.log(fail.length ? `${fail.length} of ${total} checks failed` : `all ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
