// BitPortal signing in at login.bitportal.network (BitLogin docs/one-site-login.md; the owner, 2026-12-09: "one login
// across all bitportal"): BitLogin's frames under bitportal.network, so first-party to it, with no storage-access press.
// At a desk in a real Chrome, a guest, every press real, BitLogin's side sending its live headers by path:
//   - BitPortal's built rules let its pages frame login.bitportal.network, and nothing of bitlogin.network but the shell's
//     own `https:` (kept for what it frames, as ever);
//   - the room's signer frame loads from login.bitportal.network, under its live headers;
//   - the menu's Sign in brings up login.bitportal.network's panel, which its live frame-ancestors let the shell frame;
//   - the panel's "Already have a BitLogin account?" opens BitLogin's own window at bitlogin.network (#bring), as its
//     press: the carry is BitLogin's, between that window and the panel;
//   - BitPortal's own pages ask nothing of bitlogin.network.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit, BitLogin's headers (its
// vercel.json at 80eb9ed, BitLogin PR 166: the same at both addresses). Made up: the relays, and BitLogin's pages: a
// panel that answers as BitLogin's does, a blank signer, a blank window.
//
//   npm run build && npm run trial -- trials/sign-in-at-login-bitportal.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://bitportal.network";
const AT = "https://login.bitportal.network";
const OLD = "https://bitlogin.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
/** BitLogin's headers by path, as its vercel.json sends them at both addresses (80eb9ed). */
const LIVE = {
  "signer": {
    "Content-Security-Policy": "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self'; connect-src 'self' wss: https:; base-uri 'none'; form-action 'none'; frame-ancestors https:; object-src 'none'; upgrade-insecure-requests",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    "Cross-Origin-Resource-Policy": "same-origin"
  },
  "panel": {
    "Content-Security-Policy": "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self'; connect-src 'self' wss: https:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors https://portal.bitblocks.network https://bitportal.network https://www.bitportal.network; object-src 'none'; upgrade-insecure-requests",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=(), publickey-credentials-get=(self), publickey-credentials-create=(self)",
    "Cross-Origin-Resource-Policy": "same-origin"
  },
  "window": {
    "Content-Security-Policy": "default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; worker-src 'self'; connect-src 'self' wss: https:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https:; font-src 'self'; manifest-src 'self'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'; object-src 'none'; upgrade-insecure-requests",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    "Cross-Origin-Resource-Policy": "same-origin",
    "X-Frame-Options": "DENY"
  }
};

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("sign-in-at-login-bitportal: over five minutes, stopped");
  process.exit(2);
}, 5 * 60 * 1000).unref();

// The stand-in panel: hears hello, says ready and its size; where nobody is signed in there, BitLogin's line to bring
// a sign-in over, whose press opens BitLogin's window at its other address.
// Its script is a file of its own at its own address: BitLogin's live rules (script-src 'self') run no inline script.
const panelPage = `<!doctype html><meta charset="utf-8"><title>stand-in panel</title>
<p>Already have a BitLogin account?</p><button id="bring" type="button">Bring your BitLogin sign-in</button>
<script src="/connect/panel/stand-in.js"></script>`;
const panelScript = `const P = { bitlogin: "bitlogin-panel", v: 1 };
addEventListener("message", (e) => {
  if (e.source !== parent || !e.data || e.data.bitlogin !== "bitlogin-panel") return;
  if (e.data.t === "hello") { parent.postMessage({ ...P, t: "ready" }, e.origin); parent.postMessage({ ...P, t: "size", size: "menu", height: 220 }, e.origin); }
});
document.getElementById("bring").addEventListener("click", () => void open("${OLD}/connect/#bring", "bitlogin-bring"));`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  /** Every request to BitLogin's addresses: where from (the page that asked), and what. */
  const toLogin = [];
  /** The rules each of BitPortal's pages was served with. */
  const rules = {};
  await ctx.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === AT || url.origin === OLD) {
      toLogin.push({ url: url.href, type: req.resourceType(), from: (() => { try { return new URL(req.frame().parentFrame()?.url() ?? req.frame().url()).origin; } catch { return ""; } })() });
      const html = (body, h) => route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", headers: h, body });
      if (url.pathname === "/connect/panel/stand-in.js") return route.fulfill({ status: 200, contentType: "text/javascript", body: panelScript });
      if (url.pathname.startsWith("/connect/panel/")) return html(panelPage, LIVE.panel);
      if (url.pathname.startsWith("/signer/")) return html("<!doctype html><title>stand-in signer</title>", LIVE.signer);
      if (url.pathname.startsWith("/connect/")) return html("<!doctype html><title>stand-in BitLogin window</title>", LIVE.window);
      return route.fulfill({ status: 404, body: "" });
    }
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  // The rules as served: read from each page's own response.
  ctx.on("response", (r) => {
    try {
      const u = new URL(r.url());
      if (u.origin === PORTAL && r.request().resourceType() === "document") rules[u.pathname] = r.headers()["content-security-policy"] ?? "";
    } catch {}
  });
  const page = await ctx.newPage();
  const opened = [];
  ctx.on("page", (p) => opened.push(p));
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const hud = page.locator(".shell-menu nswp-hud");
  const press = async (locator) => {
    let was = "";
    let box = null;
    for (let n = 0; n < 24; n++) {
      box = await locator.boundingBox().catch(() => null);
      const at = box ? `${Math.round(box.x)},${Math.round(box.y)}` : "";
      if (box && at === was) break;
      was = at;
      await wait(200);
    }
    if (!box) throw new Error(`${locator} isn't there to press`);
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await wait(350);
  };

  await page.goto(`${PORTAL}/`, { timeout: 120000 });
  await press(page.locator("#account-link"));
  const row = hud.getByRole("button", { name: /^Sign in/ }).first();
  const rowThere = await until(() => row.isVisible(), 90000);

  // ---- The rules, as served.
  const frameSrc = (csp) => (/frame-src ([^;]*)/.exec(csp ?? "")?.[1] ?? "").split(/\s+/);
  const walk = frameSrc(rules["/walk/"]);
  const shell = frameSrc(rules["/shell/"]);
  check("the room's rules frame login.bitportal.network, and not bitlogin.network", walk.includes(AT) && !walk.includes(OLD), { walk: rules["/walk/"] });
  check("the shell's rules frame login.bitportal.network, and keep https: for what it frames", shell.includes(AT) && shell.includes("https:"), { shell: rules["/shell/"] });

  // ---- The room's signer frame, from the new address.
  const signer = await until(() => page.frames().find((f) => f.url().startsWith(`${AT}/signer/`)), 30000);
  check("the room's signer frame loads from login.bitportal.network, under its live headers", !!signer && !!(await signer.title().catch(() => "")), toLogin);

  // ---- The menu's Sign in: login.bitportal.network's panel, framed by the shell under the panel's own frame-ancestors.
  if (rowThere) await press(row);
  const bring = page.frameLocator(".shell-panel iframe").locator("#bring");
  const shown = await until(async () => (await page.locator(".shell-panel:not([data-kept])").count()) === 1 && (await bring.isVisible()), 15000);
  const panelAt = await page.locator(".shell-panel iframe").getAttribute("src").catch(() => null);
  check("the menu's Sign in brings up login.bitportal.network's panel", !!rowThere && !!shown && (panelAt ?? "").startsWith(`${AT}/connect/panel/`), { rowThere, shown, panelAt });

  // ---- Bringing a sign-in over: BitLogin's own window at its other address, at the panel's press.
  if (shown) {
    const box = await bring.boundingBox();
    if (box) void page.mouse.click(box.x + box.width / 2, box.y + box.height / 2).catch(() => {});
  }
  const win = await until(() => opened[0], 10000);
  const winAt = win ? await until(() => (win.url().startsWith(OLD) ? win.url() : null), 5000) : null;
  check("its press opens BitLogin's window at bitlogin.network, to bring the sign-in over", !!winAt && winAt.endsWith("#bring"), opened.map((p) => p.url()));

  // ---- Nothing else of bitlogin.network.
  const old = toLogin.filter((r) => r.url.startsWith(OLD) && r.type !== "document");
  const oldFrames = toLogin.filter((r) => r.url.startsWith(OLD) && r.type === "document" && !r.url.includes("#bring") && !r.url.startsWith(`${OLD}/connect/`));
  check("BitPortal's pages ask nothing else of bitlogin.network", old.length === 0 && oldFrames.length === 0, { old, oldFrames });
  check("the tab is still at the portal, and no page errors", new URL(page.url()).origin === PORTAL && errors.length === 0, { tab: page.url(), errors });
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
