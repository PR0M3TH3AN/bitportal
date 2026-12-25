// A payment under way in BitLogin's panel when the visitor closes it and goes to another world: the panel's frame stays
// in the page, hidden, until the payment is over (src/shell/panel.ts, `busy`). In a real Chrome at a desk:
//   - paying: Sign in, a real press on Pay, a real press outside the panel, on to another world; the payment, seven
//     seconds long, reaches its end after that world has come up, and the frame then goes;
//   - back: the same, longer, and they are back in the room before it is over: the old frame stays hidden and finishes, and
//     the panel opened there is a new frame with nothing under way in it;
//     (Home is the menu's, so the stand-in world says it speaks the menu's words: over one that doesn't there is no menu.)
//   - idle: the same with nothing under way: the frame is gone as the world comes up.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit. Made up: the relays, the world,
// and BitLogin: its panel is a stand-in that says `busy` as BitLogin's does and asks for one address when it has "paid".
// No money, no account. Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/panel-busy.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const AT = SIGN_IN_ORIGIN;
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => {
  console.error("panel-busy: over three minutes, stopped: something waited with no end");
  process.exit(2);
}, 3 * 60 * 1000).unref();

const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f["#d"] || f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1]));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const WORLD = "https://forge.bitblocks.network";
const panelPage = (payMs) => `<!doctype html><meta charset="utf-8"><title>stand-in panel</title><button id="pay" type="button">Pay</button>
<script>
const P = { bitlogin: "bitlogin-panel", v: 1 };
let above = "";
const say = (m) => parent.postMessage({ ...P, ...m }, above);
addEventListener("message", (e) => {
  if (e.source !== parent || e.data?.bitlogin !== "bitlogin-panel") return;
  above = e.origin;
  if (e.data.t === "hello") { say({ t: "ready" }); say({ t: "size", size: "menu", height: 260 }); }
});
document.getElementById("pay").addEventListener("click", () => {
  document.body.dataset.paying = "";
  say({ t: "busy", busy: true });
  setTimeout(async () => { await fetch("/paid").catch(() => {}); say({ t: "busy", busy: false }); }, ${payMs});
});
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const visit = async (name, payMs, back = false) => {
  const pays = payMs > 0;
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  let paidAt = 0;
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] !== "REQ") return;
    for (const f of m.slice(2)) for (const e of LISTS) if (matches(f, e)) ws.send(JSON.stringify(["EVENT", m[1], e]));
    ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === AT && url.pathname === "/connect/panel/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", headers: { "content-security-policy": `frame-ancestors ${PORTAL}` }, body: panelPage(payMs) });
    if (url.origin === AT && url.pathname === "/paid") { paidAt = Date.now(); return route.fulfill({ status: 200, body: "" }); }
    if (url.origin === WORLD && route.request().resourceType() === "document") return route.fulfill({ status: 200, contentType: "text/html", body: '<!doctype html><title>stand-in world</title><script>parent.postMessage({ nswp: "here", at: "/", menu: 1 }, "*"); addEventListener("message", (e) => { if (e.data?.nswp === "menu" && e.data.has === true) parent.postMessage({ nswp: "menu", world: { title: "Stand-in world", level: "full", state: {}, sections: [] } }, "*"); })</script>' });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  await ctx.addInitScript((o) => { try { if (!sessionStorage.getItem("bitportal:shell-shown")) sessionStorage.setItem("bitportal:shell-shown", JSON.stringify([o])); } catch { /* a page with no storage */ } }, WORLD);
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await sleep(80); } };
  const panels = () => page.locator(".shell-panel").count();
  await page.goto(`${PORTAL}/`, { timeout: 60000 });
  await until(() => page.locator("#account-link").isVisible());
  await page.locator("#account-link").click();
  const pay = page.frameLocator(".shell-panel iframe").locator("#pay");
  check(`${name}: Sign in brings the panel up`, !!(await until(() => pay.isVisible(), 60000)));
  // The room, ready under the panel, so that going on from it is a crossing like any other.
  const room = () => page.frames().find((f) => f.url().startsWith(`${PORTAL}/walk/`));
  await until(() => room().evaluate(() => window.__bitportalTest?.state?.ready === true), 60000);
  // The panel ignores a press in its first moments, as BitLogin's does.
  await sleep(1000);
  if (pays) await pay.click();
  const pressed = Date.now();
  await page.mouse.click(20, 400);
  if (pays) {
    // While something is under way in it, a press beside it changes nothing; its own Close puts it away.
    await sleep(600);
    check(`${name}: a press beside it leaves it up while it pays`, (await page.locator(".shell-scrim").count()) === 1 && (await page.locator(".shell-panel:not([data-kept])").count()) === 1);
    await pay.evaluate((_, to) => parent.postMessage({ bitlogin: "bitlogin-panel", v: 1, t: "close", allowed: false }, to), PORTAL);
  }
  check(`${name}: ${pays ? "its own Close" : "a press outside"} closes it, its frame kept hidden`, !!(await until(async () => (await page.locator(".shell-panel[data-kept]").count()) === 1 && (await page.locator(".shell-scrim").count()) === 0, 5000)));
  await room().evaluate((to) => parent.postMessage({ nswp: "send", to, real: to }, location.origin), `${WORLD}/`);
  const up = await until(() => page.frames().some((f) => f.url().startsWith(WORLD)), 15000);
  const upAt = Date.now();
  await sleep(500);
  const beside = await panels();
  if (pays) {
    check(`${name}: the world is up, the payment not yet over, and the panel's frame still there, hidden`, !!up && paidAt === 0 && beside === 1 && (await page.locator(".shell-panel[data-kept]").count()) === 1, { up: !!up, paid: paidAt && paidAt - pressed, frames: beside, upMs: upAt - pressed });
    if (back) {
      await page.locator(".shell-menu nswp-hud").getByRole("button", { name: /^Home/ }).last().click({ timeout: 10000 });
      await until(() => !!room(), 15000);
      await until(() => room().evaluate(() => window.__bitportalTest?.state?.ready === true), 60000);
      // A real press in the room, which the shell asks for before it shows a panel; then the room asks, as its own row does.
      await page.mouse.click(20, 400);
      await room().evaluate(() => parent.postMessage({ nswp: "sign-in", mode: "account" }, location.origin));
      const fresh = page.frameLocator(".shell-panel:not([data-kept]) iframe");
      const upAgain = await until(() => fresh.locator("#pay").isVisible(), 10000);
      const now = { frames: await panels(), hidden: await page.locator(".shell-panel[data-kept]").count(), paying: await fresh.locator("body[data-paying]").count(), paid: paidAt && paidAt - pressed };
      check(`${name}: in the room again, the panel opened is a new frame, and the busy one is still there, hidden`, !!upAgain && now.frames === 2 && now.hidden === 1 && now.paying === 0 && now.paid === 0, now);
    }
    const paid = await until(() => paidAt, payMs + 5000);
    check(`${name}: the payment reaches its end, after the world came up`, !!paid && paid > upAt, { paid: paid && paid - pressed, up: upAt - pressed });
    const left = back ? 1 : 0;
    check(`${name}: then its frame goes${back ? ", and the new panel stays up" : ""}`, !!(await until(async () => (await panels()) === left && (await page.locator(".shell-panel[data-kept]").count()) === 0, 5000)), await panels());
  } else check(`${name}: the world is up and the panel's frame is gone at once`, !!up && beside === 0, { up: !!up, frames: beside });
  check(`${name}: no page errors`, errors.length === 0, errors);
  await ctx.close();
};
try {
  for (const [name, ...how] of [["paying", 7000], ["back", 30000, true], ["idle", 0]]) await visit(name, ...how).catch((e) => check(`${name}: ran to its end`, false, String(e).slice(0, 300)));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
