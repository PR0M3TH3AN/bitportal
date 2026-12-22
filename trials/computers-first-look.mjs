// Your computers with none in it yet, as a visitor finds it. Every press a real one: the mouse at a place on the screen.
//   1. a guest, from the menu over the room: "Add a computer" brings the window up, and with the menu closed
//      the page says in its middle to sign in, with a button. Whether a first press reaches it is printed, not judged:
//      the world may have taken the mouse as the menu closed, which is the kit's to mend;
//   2. signed in, with none: the page says what it needs, and "Add a computer", pressed, says how;
//   3. on a phone: whole, and within the page.
// Pictures to SHOTS, never committed.
//
// What is real: this checkout's build (trials/served.mjs), the kit, a real Chrome, every press. Made up: the signed-in
// visitor of 2 (a key made here, by the page's own test aid), the relays (nothing to say). No sign-in address answers.
//
//   npm run build && npm run trial -- trials/computers-first-look.mjs
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "computers", "index.html")) || !existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp";
mkdirSync(SHOTS, { recursive: true });

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("computers-first-look: over six minutes, stopped");
  process.exit(2);
}, 6 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const visit = async (path, viewport) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport, reducedMotion: "reduce" });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  const press = async (locator, ms = 20000) => {
    const one = locator.first();
    if (!(await until(() => one.isVisible(), ms))) return false;
    let b = await one.boundingBox();
    for (let i = 0; i < 20; i++) {
      await page.waitForTimeout(120);
      const next = await one.boundingBox();
      if (b && next && Math.abs(next.x - b.x) < 0.5 && Math.abs(next.y - b.y) < 0.5) break;
      b = next;
    }
    if (!b) return false;
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    await page.waitForTimeout(350);
    return true;
  };
  await page.goto(`${PORTAL}${path}`, { timeout: 60000 });
  return { page, errors, until, press };
};
const words = (frame) => frame.locator("#none-yet").innerText({ timeout: 2000 }).then((t) => t.replace(/\s+/g, " ").trim()).catch(() => "");
const within = async (v, frame) => {
  const [b, size] = [await frame.locator("#none-yet").boundingBox(), v.page.viewportSize()];
  return !!b && b.width > 0 && b.x >= 0 && b.y >= 0 && b.x + b.width <= size.width && b.y + b.height <= size.height;
};

try {
  // ---- 1. A guest, from the menu over the room.
  {
    const v = await visit(`/shell/#to=${encodeURIComponent("/walk/")}`, { width: 1440, height: 900 });
    const hud = v.page.locator(".shell-menu");
    const sheet = () => hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
    const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
    await v.until(() => v.page.evaluate(() => (window.__bitportalShell?.below?.world?.sections?.length ?? 0) > 3), 60000);
    for (let n = 0; n < 3 && !(await sheet()); n++) { await v.press(hud.getByRole("button", { name: /^Menu/ })); await v.until(sheet, 8000); }
    await v.press(hud.locator('[role="tab"][aria-selected="true"]:visible'));
    for (let n = 0; n < 24 && (await chosen()) !== "Your computers"; n++) { const was = await chosen(); await v.page.keyboard.press("ArrowRight"); await v.until(async () => (await chosen()) !== was, 4000); }
    check("the menu's Your computers tab", (await chosen()) === "Your computers", await chosen());
    await v.press(hud.locator("button:visible").filter({ hasText: /^Add a computer/ }));
    check("Add a computer, pressed: the window is up", !!(await v.until(() => v.page.locator(".shell-computers:not([data-kept])").isVisible(), 10000)));
    for (let n = 0; n < 3 && (await sheet()); n++) { await v.press(hud.getByRole("button", { name: "Close", exact: true })); await v.until(async () => !(await sheet()), 5000); }
    const frame = await v.until(() => v.page.frames().find((f) => f.url().includes("/computers/")), 15000);
    const said = await v.until(() => words(frame).then((t) => (t.includes("Sign in to add a computer") ? t : null)), 20000);
    check("its page says to sign in, in the middle, whole", !!said && (await within(v, frame)), said ?? (await words(frame)));
    await v.page.screenshot({ path: join(SHOTS, "computers-guest.png") });
    // Whether a first press reaches it: heard by the page itself, whatever the sign-in then does (no address answers here).
    await frame.evaluate(() => { window.__heard = 0; document.querySelector("#none-yet button").addEventListener("click", () => window.__heard++, { capture: true }); });
    await v.page.waitForTimeout(600);
    const held = [];
    for (const f of v.page.frames()) if (await f.evaluate(() => !!document.pointerLockElement).catch(() => false)) held.push(new URL(f.url()).pathname);
    await v.press(frame.locator("#none-yet button"));
    console.log(`     its button, pressed once: ${JSON.stringify({ heard: await frame.evaluate(() => window.__heard).catch(() => "the page went on"), held })}`);
    check("no page errors, as a guest", v.errors.length === 0, v.errors);
  }
  // ---- 2 and 3. Signed in with none, at a desk and on a phone.
  for (const [name, viewport] of [["desk", { width: 1280, height: 800 }], ["phone", { width: 390, height: 844 }]]) {
    const v = await visit("/computers/", viewport);
    const frame = v.page.mainFrame();
    // How long the page has nothing to say: from its being there to its first words, and to what to do.
    const from = Date.now();
    const first = await v.until(() => words(frame), 30000);
    const waited = Date.now() - from;
    await v.until(async () => (await words(frame)).includes("Sign in to add a computer"), 30000);
    console.log(`     ${name}: first words after ${waited} ms: ${JSON.stringify(first)}; what to do after ${Date.now() - from} ms`);
    check(`${name}: signed out, it says so`, !!(await v.until(async () => (await words(frame)).includes("Sign in to add a computer"), 30000)), await words(frame));
    await frame.evaluate(() => void window.__bitportalTest.computers.useTestIdentity());
    check(`${name}: signed in with none, it says what it needs, whole`, !!(await v.until(async () => (await words(frame)).includes("It needs a small program, the Bridge"), 5000)) && (await within(v, frame)), await words(frame));
    await v.page.screenshot({ path: join(SHOTS, `computers-none-${name}.png`) });
    await v.press(frame.locator("#none-yet button"));
    check(`${name}: Add a computer, pressed: it says how`, !!(await v.until(async () => (await frame.locator("dialog#pair[open]").innerText()).includes("npm run bridge"), 5000)));
    const guide = await frame.locator("dialog#pair a", { hasText: "how to get and run it" }).evaluate((a) => ({ to: a.href, newTab: a.target === "_blank" })).catch(() => null);
    check(`${name}: and where to get it, in a tab of its own`, !!guide && guide.to.endsWith("/browser/bridge.md#running-it") && guide.newTab, guide);
    await v.page.screenshot({ path: join(SHOTS, `computers-how-${name}.png`) });
    check(`${name}: no page errors`, v.errors.length === 0, v.errors);
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
