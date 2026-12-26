// The Agents tab learns of a sign-in the moment it happens, with no reload (the owner, 2026-12-16: "after logging in and
// going over to the agents tab i still see "Sign in to see the Claude Code and Codex sessions on your computers."").
//   - Over a world, at a desk, the shell's menu shows Agents. Nobody is signed in, so it says to sign in.
//   - The visitor signs in at BitLogin, in another tab of this site, by a real press. BitLogin's frames tell one
//     another, and BitPortal's own client on the shell's page hears it.
//   - The tab, still open and never reloaded, now says whose computers they are (Signed in as npub…).
//   - The Agents page (/agents/, as BitBrowser opens it) is titled "BitAgents · Sign in" before, and "BitAgents" after.
//   - Signed out the same way, the tab says to sign in again, and the page's title says so.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), BitLogin's own client as vendored, the
// kit, a real Chrome, every press. Made up: BitLogin's signer frame (it tells its other frames of a sign-in through
// a BroadcastChannel, as BitLogin's does, and grants what was asked), the visitor's key, the relays (nothing to
// say), and that the page has a mouse. The world is the Grove's own build from the kit's checkout.
//
//   npm run build && npm run trial -- trials/agents-signed-in.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = SIGN_IN_ORIGIN;
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
// The world: the Grove's own build from the kit's checkout, as trials/shell-keep-open.mjs serves it. A world that
// speaks the kit's words, so the shell's menu stands over it.
const WORLD_ORIGIN = "https://grove.bitblocks.network";
const WORLD_URL = `${WORLD_ORIGIN}/`;
const GROVE_DIST = join(NSWP, "sites", "grove", "dist");
if (!existsSync(join(GROVE_DIST, "index.html"))) throw new Error(`No build of the Grove in ${GROVE_DIST}: npm run build in the kit's checkout`);
const grove = servedFrom(GROVE_DIST);
// BitLogin's other addresses (the Grove asks bitlogin.network for its own signer): blank pages.
const FAMILY = ["https://bitlogin.network", "https://login.bitportal.network", "https://login.bitblocks.network"];
const { nip19, generateSecretKey, getPublicKey } = await import(`${NSWP}/node_modules/nostr-tools/lib/esm/index.js`);
const ME = getPublicKey(generateSecretKey());
const NPUB = nip19.npubEncode(ME);

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("agents-signed-in: over five minutes, stopped");
  process.exit(2);
}, 5 * 60 * 1000).unref();

/**
 * BitLogin's hidden signer, stood in. Signed out until a frame of its own says otherwise; then every frame of it says
 * so to its page at once, through the channel they share (as BitLogin's frames do), granting what its page asked.
 */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITES = ${JSON.stringify([PORTAL])};
const ME = ${JSON.stringify(ME)};
let site = null;
let asked = null;
let signedIn = false;
try { signedIn = localStorage.getItem("trial:in") === "1"; } catch {}
const state = (id) => ({ t: "state", ...(id ? { id } : {}), taken: true, ...(signedIn ? { unlocked: true, pubkey: ME, permissions: asked ?? { sign: [], read: [], appData: [], proofs: [], peers: [] }, until: 0 } : { unlocked: false }) });
const say = (m) => site && parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, site);
addEventListener("message", (e) => {
  const d = e.data;
  if (!SITES.includes(e.origin) || !d || d.nswp !== "nswp-signer") return;
  site = e.origin;
  if (d.t === "want" && d.permissions) asked = d.permissions;
  say(state(d.id));
});
new BroadcastChannel("trial-signer").onmessage = (e) => {
  signedIn = e.data === "in";
  say(state());
};
for (const s of SITES) parent.postMessage({ nswp: "nswp-signer", v: 1, t: "ready" }, s);
</script>`;
/** BitLogin's own page, stood in: one button that signs in (or out), telling every frame of it. */
const pressPage = `<!doctype html><meta charset="utf-8"><title>stand-in sign-in</title>
<button id="in" style="position:fixed;left:40px;top:40px;width:300px;height:80px">Sign in</button>
<button id="out" style="position:fixed;left:40px;top:160px;width:300px;height:80px">Sign out</button>
<script>
const tell = (what) => { localStorage.setItem("trial:in", what === "in" ? "1" : "0"); new BroadcastChannel("trial-signer").postMessage(what); };
document.getElementById("in").onclick = () => tell("in");
document.getElementById("out").onclick = () => tell("out");
</script>`;
/** A page of this site's that holds BitLogin's page, as BitLogin's panel is held by a page of the site. */
const holderPage = `<!doctype html><meta charset="utf-8"><title>holder</title><iframe src="${SIGN_IN}/trial-press/" style="border:0;width:400px;height:300px"></iframe>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  // A headless browser has no mouse to report: each page is told it has one, as a desk does (a stand-in).
  await ctx.addInitScript(() => {
    const media = window.matchMedia.bind(window);
    window.matchMedia = (q) => (/pointer:\s*fine/.test(q) ? media("all") : media(q));
  });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  await ctx.route("**/*", (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL && url.pathname === "/trial-holder/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: holderPage });
    if (url.origin === PORTAL) return portal(route, url.pathname);
    if (url.origin === SIGN_IN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: url.pathname === "/signer/" ? signerPage : url.pathname === "/trial-press/" ? pressPage : "<!doctype html>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === WORLD_ORIGIN) return grove(route, url.pathname);
    if (FAMILY.includes(url.origin)) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    return route.abort();
  });

  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms, p = page) => p.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const hud = page.locator(".shell-menu");
  const press = async (locator, p = page) => {
    const one = locator.first();
    if (!(await until(() => one.isVisible(), 20000))) return false;
    await one.scrollIntoViewIfNeeded().catch(() => {});
    const b = await one.boundingBox();
    if (!b) return false;
    await p.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    await wait(350, p);
    return true;
  };
  const menuText = () =>
    page.evaluate(() => {
      const out = [];
      const walk = (n) => {
        if (n.nodeType === 3) return void out.push(n.textContent);
        if (n.nodeType !== 1 && n.nodeType !== 11) return;
        if (n.nodeType === 1 && (getComputedStyle(n).display === "none" || getComputedStyle(n).visibility === "hidden")) return;
        if (n.shadowRoot) walk(n.shadowRoot);
        for (const c of n.childNodes) walk(c);
      };
      const m = document.querySelector(".shell-menu");
      if (m) walk(m);
      return out.join(" ").replace(/\s+/g, " ");
    }).catch(() => "");
  const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
  let loads = 0;
  page.on("load", () => loads++);

  // ---- Over a world, at a desk: the shell's menu, on Agents.
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent(WORLD_URL)}`, { timeout: 60000 });
  const inWorld = await until(() => page.frames().some((f) => { try { return new URL(f.url()).origin === WORLD_ORIGIN; } catch { return false; } }), 60000);
  check("the shell holds the world in its frame", !!inWorld, page.frames().map((f) => f.url()));
  await until(() => hud.getByRole("button", { name: /^Menu/ }).isVisible(), 60000);
  for (let n = 0; n < 3 && !(await hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false)); n++) await press(hud.getByRole("button", { name: /^Menu/ }));
  await press(hud.locator('[role="tab"][aria-selected="true"]:visible'));
  for (let n = 0; n < 30 && !/^BitAgents/.test(await chosen()); n++) {
    const was = await chosen();
    await page.keyboard.press("ArrowRight");
    for (let i = 0; i < 60 && (await chosen()) === was; i++) await wait(100);
  }
  check("over the world, the menu is on Agents", /^BitAgents/.test(await chosen()), await chosen());
  check("nobody is signed in: Agents says to sign in", await until(async () => /Sign in to see the Claude Code and Codex sessions on your computers\./.test(await menuText()), 20000), (await menuText()).slice(0, 400));
  const loadsBefore = loads;
  // The shell's own client of the sign-in address, up and asked (agents-home.ts asks it as Agents is made): its frame,
  // and a moment for its first answer, as a visitor takes more than that to sign in.
  // Its own: a frame of the shell's page itself, not the world's (the Grove has its own client of bitlogin.network).
  const clientUp = await until(() => page.frames().some((f) => f.parentFrame() === page.mainFrame() && f.url().startsWith(`${SIGN_IN}/signer/`)), 20000);
  check("over the world, the shell's page has BitPortal's own client of the sign-in address", !!clientUp, page.frames().map((f) => f.url()));
  await wait(3000);

  // ---- Signed in at BitLogin, in another tab of this site: a real press.
  const other = await ctx.newPage();
  await other.goto(`${PORTAL}/trial-holder/`, { timeout: 30000 });
  const frame = await until(() => other.frames().find((f) => f.url().startsWith(`${SIGN_IN}/trial-press/`)) ?? null, 15000);
  // A real press on BitLogin's Sign in, until BitLogin's page says it took (its own note of it), then back to the
  // shell's tab, as the visitor goes back to it.
  const signedAt = async (what) => {
    for (let n = 0; n < 3; n++) {
      await press(frame.locator(`#${what}`), other);
      if (await until(() => frame.evaluate((w) => localStorage.getItem("trial:in") === (w === "in" ? "1" : "0"), what), 5000)) break;
    }
    await page.bringToFront();
  };
  await signedAt("in");
  check("BitLogin's page took the press", (await frame.evaluate(() => localStorage.getItem("trial:in"))) === "1");
  const signedNote = await until(async () => { const t = await menuText(); return /Signed in as npub/.test(t) && !/Sign in to see the Claude Code/.test(t) ? t : null; }, 20000);
  check("signed in elsewhere, the open Agents tab says so at once, without a reload", !!signedNote && loads === loadsBefore, { note: (signedNote ?? (await menuText())).slice(0, 400), reloaded: loads - loadsBefore });
  check("it names the key Agents is for: the one signed in", (signedNote ?? "").includes(`${NPUB.slice(0, 10)}…${NPUB.slice(-4)}`), { npub: NPUB, note: (signedNote ?? "").slice(0, 400) });

  // ---- The Agents page, as BitBrowser opens it: its title says whether they are signed in.
  const agentsPage = await ctx.newPage();
  await agentsPage.bringToFront();
  await agentsPage.setViewportSize({ width: 480, height: 760 });
  await agentsPage.goto(`${PORTAL}/agents/`, { timeout: 60000 });
  check("the Agents page, signed in: titled BitAgents", !!(await until(async () => (await agentsPage.title()) === "BitAgents", 20000)), await agentsPage.title());

  // ---- Signed out the same way: the tab and the page's title both follow, with nothing reloaded.
  await signedAt("out");
  await page.bringToFront();
  const outNote = await until(async () => { const t = await menuText(); return /Sign in to see the Claude Code and Codex sessions on your computers\./.test(t) ? t : null; }, 20000);
  check("signed out elsewhere, the Agents tab says to sign in again, without a reload", !!outNote && loads === loadsBefore, (await menuText()).slice(0, 400));
  check("the Agents page, signed out: titled BitAgents · Sign in", !!(await until(async () => (await agentsPage.title()) === "BitAgents · Sign in", 20000)), await agentsPage.title());
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(fail.length ? `${fail.length} of ${total} checks failed` : `all ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
