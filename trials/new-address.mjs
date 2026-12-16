// BitPortal at its new address, before anyone is sent there (docs/plans/move-to-bitportal-network.md, step 1; the
// owner, 2026-12-05: "bitportal.network is the main one going forward"). The build served as https://bitportal.network
// and a world of ours as https://grove.bitportal.network, sealed. Two visitors, Ada and Ben, in a real Chrome each, a
// guest each, every way in a real press:
//   1. Cyberspace comes up in the page that keeps the screen, at the new address;
//   2. a room with two people: both in Cyberspace's room together;
//   3. the panel: the room's own "Sign in, at …" brings the sign-in address's panel up over it;
//   4. the frame: through the Airlock to one of our worlds at its new name, shown in the frame as ours, its first word
//      heard, nothing covering it;
//   5. no page errors.
// What is real: this checkout's build under its built rules, the kit's rooms and their WebRTC between the two browsers.
// Made up: one stand-in relay both use, the operators' lists from trials/fixtures, the world at grove.bitportal.network
// (a stand-in page that speaks the menu and writes down what it is told), BitLogin (blank pages: guests).
//
//   npm run build && npm run trial -- trials/new-address.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://bitportal.network";
const WORLD = "https://grove.bitportal.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

// The world at its new name, announced (made up, a key of the trial's own) and vouched for by its own site.
const T = Math.floor(Date.now() / 1000) - 600;
const KEY = Uint8Array.from({ length: 32 }, (_, j) => (j === 0 ? 71 : j === 31 ? 5 : 9));
const GROVE = core.finalizeEvent(core.buildWorldEvent({ d: "grove-new", title: "Grove stand-in", summary: "Somewhere to walk about in.", url: `${WORLD}/`, topics: ["walk"], createdAt: T }), KEY);
const MANIFEST = { schema: "nswp/manifest/0.3", listing: "allow", publishers: { [GROVE.pubkey]: { worlds: ["grove-new"] } }, worlds: { "grove-new": { entry: { url: `${WORLD}/`, modes: ["inline-3d"] }, entry_points: [], capabilities: [] } }, relays: [] };
const AIRLOCK = core.buildAirlockUrl(`${PORTAL}/go/`, { naddr: core.encodeNaddr({ kind: 37300, pubkey: GROVE.pubkey, identifier: "grove-new", relays: ["wss://nos.lol"] }), url: `${WORLD}/` });
const worldPage = `<!doctype html><meta charset="utf-8"><title>Grove stand-in</title><h1>Grove stand-in</h1><script>
  window.told = [];
  addEventListener("message", (e) => { if (e.data?.nswp === "menu" && e.data.has === true) window.told.push(e.origin); });
  parent.postMessage({ nswp: "here", at: "/", menu: ${core.MENU_VERSION} }, "*");
</script>`;

// One stand-in relay for both: what one sends, the other's subscriptions are told (as a relay does).
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f.since || e.created_at >= f.since) && Object.entries(f).every(([k, v]) => !k.startsWith("#") || e.tags.some((t) => t[0] === k.slice(1) && v.includes(t[1])));
const relay = [...LISTS, GROVE];
const subs = new Set();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-features=WebRtcHideLocalIpsWithMdns", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", "--disable-site-isolation-trials"] });
async function visitor(name) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") {
        const e = m[1];
        if (!(e.kind >= 20000 && e.kind < 30000)) relay.push(e);
        ws.send(JSON.stringify(["OK", e.id, true, ""]));
        for (const s of subs) if (s.ws !== ws && s.filters.some((f) => matches(f, e))) try { s.ws.send(JSON.stringify(["EVENT", s.id, e])); } catch {}
      } else if (m[0] === "REQ") {
        const filters = m.slice(2);
        for (const e of relay) if (filters.some((f) => matches(f, e))) ws.send(JSON.stringify(["EVENT", m[1], e]));
        ws.send(JSON.stringify(["EOSE", m[1]]));
        subs.add({ ws, id: m[1], filters });
      } else if (m[0] === "CLOSE") for (const s of subs) if (s.ws === ws && s.id === m[1]) subs.delete(s);
    }),
  );
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === WORLD && url.pathname === "/.well-known/nswp.json") return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(MANIFEST) });
    if (url.origin === WORLD) return route.fulfill({ status: 200, contentType: "text/html", headers: { "content-security-policy": `frame-ancestors 'self' ${PORTAL} https://www.bitportal.network https://portal.bitblocks.network` }, body: worldPage });
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title><p>BitLogin stand-in</p>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(250); } };
  const room = () => page.frames().find((f) => { try { const u = new URL(f.url()); return u.origin === PORTAL && u.pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  const hud = page.locator(".shell-menu");
  /** A real press at the middle of something of the shell's, once its middle is on it. */
  const press = async (locator) => {
    const l = locator.first();
    await l.waitFor({ state: "visible", timeout: 15000 });
    const b = await l.boundingBox();
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    await page.waitForTimeout(400);
  };
  return { name, ctx, page, errors, until, room, ev, hud, press };
}
const others = (s) => (s && Array.isArray(s.members) ? s.members.length : 0);

try {
  const ada = await visitor("Ada");
  const ben = await visitor("Ben");
  // 1. Cyberspace at the new address, as a visitor arrives by its link.
  for (const v of [ada, ben]) {
    await v.page.goto(`${PORTAL}/walk/cyberspace/`, { timeout: 120000 });
    await v.until(() => v.room()?.evaluate(() => window.__bitportalTest?.cyberspace?.()?.inside === true), 120000);
  }
  const at = { top: new URL(ada.page.url()).origin + new URL(ada.page.url()).pathname, room: ada.room() ? new URL(ada.room().url()).origin : null };
  const inside = await ada.ev(() => window.__bitportalTest.cyberspace().inside);
  seen["1. Cyberspace"] = { ...at, inside };
  check("1. Cyberspace comes up in the page that keeps the screen, at the new address", at.top === `${PORTAL}/shell/` && at.room === PORTAL && inside === true, seen["1. Cyberspace"]);

  // 2. Two people in a room.
  const together = await ada.until(async () => { const x = await ada.ev(() => window.__bitportalTest.state.room ?? null); const y = await ben.ev(() => window.__bitportalTest.state.room ?? null); return others(x) >= 1 && others(y) >= 1 ? { ada: x?.name, ben: y?.name } : null; }, 45000);
  seen["2. a room with two people"] = together ?? { ada: await ada.ev(() => window.__bitportalTest.state.room ?? null), ben: await ben.ev(() => window.__bitportalTest.state.room ?? null) };
  check("2. a room with two people: Ada and Ben together in Cyberspace's room", !!together && together.ada === "cyberspace" && together.ben === "cyberspace", seen["2. a room with two people"]);

  // 3. The panel: the room's own "Sign in, at …", under You in the menu.
  await ada.press(ada.hud.getByRole("button", { name: /^Menu/ }));
  await ada.until(() => ada.hud.getByRole("button", { name: "Close", exact: true }).isVisible(), 10000);
  // A tab is chosen as the menu's own trial does it (trials/shell-menu.mjs, goTab): a real press on the chosen tab, then
  // the arrow keys, one at a time, until You is chosen.
  const chosen = () => ada.hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
  await ada.press(ada.hud.locator('[role="tab"][aria-selected="true"]:visible'));
  for (let n = 0; n < 24 && (await chosen()) !== "You"; n++) {
    const was = await chosen();
    await ada.page.keyboard.press("ArrowRight");
    for (let i = 0; i < 40 && (await chosen()) === was; i++) await ada.page.waitForTimeout(100);
  }
  const row = ada.hud.getByRole("button", { name: /^Sign in, at / });
  const hadRow = await ada.until(() => row.first().isVisible(), 8000);
  if (hadRow) await ada.press(row);
  const panel = await ada.until(async () => {
    const n = await ada.page.locator(".shell-panel:not([data-kept])").count();
    if (!n) return null;
    const src = await ada.page.locator(".shell-panel:not([data-kept]) iframe").first().getAttribute("src").catch(() => null);
    return { panels: n, from: src ? new URL(src).origin : null };
  }, 15000);
  const sheet = hadRow ? null : await ada.hud.evaluate((el) => {
    const out = [];
    const walk = (n) => { for (const c of n.children ?? []) { if (c.shadowRoot) walk(c.shadowRoot); if ((c.getAttribute?.("role") === "tab" || c.tagName === "BUTTON") && c.offsetParent !== null) out.push(`${c.getAttribute("role") ?? "button"}: ${(c.getAttribute("aria-label") || c.textContent || "").trim().slice(0, 40)}${c.getAttribute("aria-selected") === "true" ? " (chosen)" : ""}`); walk(c); } };
    walk(el);
    return out;
  }).catch((e) => String(e));
  seen["3. the panel"] = { hadRow: !!hadRow, panel, ...(sheet ? { sheet } : {}) };
  check("3. the panel: the room's own \"Sign in, at …\" brings the sign-in address's panel up over it", !!panel && panel.from === "https://login.bitportal.network", seen["3. the panel"]);
  await ada.page.keyboard.press("Escape");

  // 4. The frame: through the Airlock to one of our worlds at its new name.
  await ada.page.goto(AIRLOCK, { timeout: 120000 });
  const worldFrame = () => ada.page.frames().find((f) => { try { return new URL(f.url()).origin === WORLD; } catch { return false; } });
  for (let i = 0; i < 40 && !worldFrame(); i++) {
    for (const f of ada.page.frames()) {
      const go = f.locator("#continue");
      if (await go.isVisible().catch(() => false)) { const b = await go.boundingBox(); if (b) await ada.page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); }
    }
    await ada.page.waitForTimeout(700);
  }
  await ada.page.waitForTimeout(3000);
  const told = (await worldFrame()?.evaluate(() => window.told).catch(() => null)) ?? null;
  const covered = await ada.page.evaluate(() => { const c = document.querySelector(".shell-cover"); return !!c && !c.hidden; });
  const top = new URL(ada.page.url());
  seen["4. the frame"] = { top: top.origin + top.pathname, framed: !!worldFrame(), told: told?.length ?? null, from: told?.[0] ?? null, covered };
  check("4. the frame: through the Airlock to our world at its new name, shown in the frame, its first word heard, nothing covering it", top.origin === PORTAL && top.pathname === "/shell/" && !!told && told.length > 0 && told[0] === PORTAL && !covered, seen["4. the frame"]);

  check("5. no page errors", ada.errors.length === 0 && ben.errors.length === 0, { ada: ada.errors, ben: ben.errors });
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1).slice(0, 4000));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
