// The dart blaster's phone buttons and the blaster itself, clear of the bar at the foot of the screen, in the room and
// in Cyberspace, on a phone held upright and on its side (NSWP docs/backlog/one-dart-gun-everywhere.md; the owner,
// 2026-12-03: "the dart guns mobile controls are hidden behind the HUB bar at the bottom of the screen").
//
// On a touch screen the blaster's presses are two round buttons by the thumb, drawn by the kit inside the room's
// page (`addItemControls`, thumb-presses). The bar is drawn by the page that keeps the screen (/shell/), over the
// room's frame. Measured here, each in the page's own pixels: the buttons' boxes, the bar's (what the shell's menu
// says it covers of the room, the kit's `cover()`, and each of its parts, `bounds()`), and whether any button
// overlaps the bar. A picture of each, to SHOTS (never committed).
//
// What is real: this checkout's build under its built rules (trials/served.mjs), the kit in it, a real Chrome as a
// phone, the blaster taken in hand by real presses in the menu. Made up: BitLogin's signer page (this browser's
// guest, signing with a key this script makes and forgets), the relays (this script).
//
//   npm run build && npm run trial -- trials/held-clear-of-bar.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, TYPES, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = SIGN_IN_ORIGIN;
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp";

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};

const key = crypto.getRandomValues(new Uint8Array(32));
const GUEST = core.getPublicKey(key);
const ITEMS = ["dart-blaster"].map((n) => JSON.parse(readFileSync(join(NSWP, "sites", "items", `${n}.event.json`), "utf8")));
const COORD = `${ITEMS[0].kind}:${ITEMS[0].pubkey}:dart-blaster`;
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const GUEST = ${JSON.stringify(GUEST)};
let wanted = false;
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
const state = (id, more) => wanted
  ? { t: "state", ...(id ? { id } : {}), unlocked: true, pubkey: GUEST, until: Math.floor(Date.now() / 1000) + 86400, remembered: false, guest: true, offers: ["follows", "messages"], ...more }
  : { t: "state", ...(id ? { id } : {}), unlocked: false, offers: ["follows", "messages"] };
addEventListener("message", async (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  if (d.t === "state") return say(state(d.id));
  if (d.t === "want") {
    if (d.guest) { wanted = true; return say(state(d.id, { familyTaken: true, guestTaken: true })); }
    return say(state(d.id, { taken: true }));
  }
  if (d.t === "sign" && wanted && d.event && d.event.kind === 37308) {
    const event = await window.__guestSign({ ...d.event, tags: [...d.event.tags, ["nswp:world", SITE]] });
    return say({ t: "signed", id: d.id, event });
  }
  say({ t: "refused", id: d.id });
});
say({ t: "ready" });
</script>`;

const kept = new Map();
const elsewhere = new Set();
const overlap = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  // First a desk, where the blaster is taken in hand by real presses in the menu (as trials/guest-bag.mjs does); then
  // each phone, which starts with what was in hand there (`nswp:holding`, a stand-in for having held it on this device).
  let heldMark = null;
  for (const [form, viewport] of [["desk", { width: 1280, height: 800 }], ["upright phone", { width: 390, height: 844 }], ["phone on its side", { width: 844, height: 390 }]]) {
    const desk = form === "desk";
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport, ...(desk ? {} : { hasTouch: true, isMobile: true, deviceScaleFactor: 2 }) });
    if (heldMark) await ctx.addInitScript(({ portal, mark }) => { try { if (location.origin === portal && !localStorage.getItem("nswp:holding")) localStorage.setItem("nswp:holding", mark); } catch {} }, { portal: PORTAL, mark: heldMark });
    await ctx.exposeFunction("__guestSign", (t) => core.finalizeEvent({ kind: t.kind, created_at: t.created_at, tags: t.tags, content: t.content }, key));
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
      ws.onMessage((raw) => {
        let m;
        try { m = JSON.parse(String(raw)); } catch { return; }
        if (m[0] === "EVENT") {
          const e = m[1];
          if (core.verifyEvent(e)) { const d = e.tags.find((t) => t[0] === "d")?.[1] ?? e.id; const at = `${e.kind}:${e.pubkey}:${d}`; if (!kept.has(at) || kept.get(at).created_at <= e.created_at) kept.set(at, e); }
          return ws.send(JSON.stringify(["OK", e?.id, true, ""]));
        }
        if (m[0] !== "REQ") return;
        for (const f of m.slice(2)) {
          for (const e of [...ITEMS, ...kept.values()]) {
            if (f.kinds && !f.kinds.includes(e.kind)) continue;
            if (f.authors && !f.authors.includes(e.pubkey)) continue;
            if (f["#d"] && !f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1])) continue;
            if (f.ids && !f.ids.includes(e.id)) continue;
            ws.send(JSON.stringify(["EVENT", m[1], e]));
          }
        }
        ws.send(JSON.stringify(["EOSE", m[1]]));
      }),
    );
    await ctx.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      if (url.origin === SIGN_IN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: url.pathname === "/signer/" ? signerPage : "<!doctype html><title>stand-in</title>" });
      if (url.origin === "https://grove.bitblocks.network" && url.pathname.startsWith("/items/")) {
        const on = join(NSWP, "sites", "items", "models", url.pathname.slice("/items/".length).replace(/[^0-9a-f.a-z]/g, ""));
        return existsSync(on) ? route.fulfill({ status: 200, contentType: TYPES[extname(on)] ?? "application/octet-stream", headers: { "access-control-allow-origin": "*" }, body: readFileSync(on) }) : route.fulfill({ status: 404, headers: { "access-control-allow-origin": "*" }, body: "" });
      }
      if (url.origin !== PORTAL) {
        // The rooms' connection service, stood in (served.mjs): asked as a room is joined, since kit 0.138.0.
        if (url.origin === ICE_FROM) return iceStandIn(route);
        elsewhere.add(url.origin);
        return route.abort();
      }
      return portal(route, url.pathname);
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    const wait = (ms) => page.waitForTimeout(ms);
    const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
    const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
    const hud = page.locator(".shell-menu");
    const press = async (locator) => {
      await locator.first().waitFor({ state: "visible", timeout: 40000 });
      let at = null;
      let was = "";
      for (let n = 0; n < 30; n++) {
        at = await locator.first().evaluate((el) => {
          const r = el.getBoundingClientRect();
          const [x, y] = [r.x + r.width / 2, r.y + r.height / 2];
          let on = document.elementFromPoint(x, y);
          while (on?.shadowRoot) { const inner = on.shadowRoot.elementFromPoint(x, y); if (!inner || inner === on) break; on = inner; }
          return { x, y, placed: el.isConnected && r.width > 0 && r.height > 0, on: !!on && (on === el || el.contains(on) || on.contains(el)) };
        }).catch(() => null);
        const now = at ? `${Math.round(at.x)},${Math.round(at.y)}` : "";
        if (at?.placed && at.on && now === was) break;
        was = now;
        await wait(150);
      }
      if (!at?.placed || !at.on) throw new Error(`nowhere to press ${locator}`);
      if (desk) await page.mouse.click(at.x, at.y);
      else await page.touchscreen.tap(at.x, at.y);
      await wait(400);
    };
    const sheetOpen = () => hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
    const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");

    for (const [where, path] of desk ? [["the room", "/walk/"]] : [["the room", "/walk/"], ["Cyberspace", "/walk/cyberspace/"]]) {
      const n = (t) => `${form}, ${where}: ${t}`;
      await page.goto(`${PORTAL}${path}`, { timeout: 120000 });
      await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
      if (where === "Cyberspace") await until(() => ev(() => window.__bitportalTest.cyberspace?.()?.inside), 30000);
      // In hand: by real presses the first time (Menu, Bag, Dart blaster, Let it run, Close); the room keeps it after.
      // Kept from the page before (what was in hand comes back with the room), so a while before taking it again.
      let held = await until(() => ev((c) => window.__bitportalTest.state.holding === c, COORD), where === "the room" ? 8000 : 30000);
      if (!held && !desk) held = await until(() => ev((c) => window.__bitportalTest.state.holding === c, COORD), 40000);
      if (!held && desk) {
        for (let i = 0; i < 3 && !(await sheetOpen()); i++) { await press(hud.getByRole("button", { name: /^Menu/ })); await until(sheetOpen, 12000); }
        for (let i = 0; i < 24 && (await chosen()) !== "Bag"; i++) {
          const was = await chosen();
          const next = hud.getByRole("button", { name: /next tab|More tabs|›/i }).first();
          if (await next.isVisible().catch(() => false)) await press(next);
          else { await press(hud.locator('[role="tab"][aria-selected="true"]:visible')); await page.keyboard.press("ArrowRight"); }
          for (let j = 0; j < 40 && (await chosen()) === was; j++) await wait(100);
        }
        const tile = hud.getByRole("button", { name: /^Dart blaster/ }).first();
        await until(() => tile.isVisible(), 30000);
        await press(tile);
        const letIt = hud.getByRole("button", { name: /^Let it run, and hold Dart blaster/ }).first();
        if (await until(() => letIt.isVisible(), 5000)) await press(letIt);
        held = await until(() => ev((c) => window.__bitportalTest.state.holding === c, COORD), 40000);
        if (await sheetOpen()) await press(hud.getByRole("button", { name: "Close", exact: true }));
        await until(async () => !(await sheetOpen()), 8000);
      }
      held = held || (await until(() => ev((c) => window.__bitportalTest.state.holding === c, COORD), 20000));
      check(n("the dart blaster is in hand"), !!held, await ev(() => window.__bitportalTest.state.holding));
      if (desk) {
        heldMark = await page.evaluate(() => localStorage.getItem("nswp:holding"));
        continue;
      }
      const shown = await until(async () => { const t = await ev(() => window.__bitportalTest.thumbs?.() ?? null); return t?.buttons?.length ? t : null; }, 30000);
      await wait(1500);
      const frame = (await (await room().frameElement()).boundingBox()) ?? { x: 0, y: 0, width: viewport.width, height: viewport.height };
      const measured = await ev(() => {
        const h = window.__bitportalTest;
        const css = getComputedStyle(document.documentElement);
        const varOf = (edge) => css.getPropertyValue(`--nswp-cover-${edge}`).trim();
        return { thumbs: h.thumbs?.() ?? null, cover: h.hud.cover(), bounds: h.hud.bounds(), coverVar: { top: varOf("top"), bottom: varOf("bottom") } };
      });
      const buttons = (measured.thumbs?.buttons ?? []).map((b) => ({ label: b.label, x: b.x + frame.x, y: b.y + frame.y, w: b.w, h: b.h }));
      // The bar, as the shell draws it over the frame: each part of its menu that shows, in this page's pixels.
      const bar = await page.evaluate(() => {
        const out = [];
        const walk = (root) => {
          for (const el of root.querySelectorAll("*")) {
            const r = el.getBoundingClientRect();
            const style = getComputedStyle(el);
            if (r.width > 0 && r.height > 0 && style.visibility !== "hidden" && style.display !== "none" && el.matches?.("button, [role=tab], [role=toolbar], nav") && r.bottom >= innerHeight - 200) out.push({ what: el.getAttribute("aria-label") || el.textContent.trim().slice(0, 24), x: r.x, y: r.y, w: r.width, h: r.height });
            if (el.shadowRoot) walk(el.shadowRoot);
          }
        };
        walk(document.querySelector(".shell-menu") ?? document.body);
        return out;
      });
      const under = buttons.filter((b) => bar.some((p) => overlap(b, p)) || b.y + b.h > viewport.height - measured.cover.bottom);
      seen[n("measured")] = { frame, cover: measured.cover, buttons, barTop: bar.length ? Math.min(...bar.map((p) => p.y)) : null, barParts: bar.length, under: under.map((b) => b.label) };
      const shot = join(SHOTS, `held-clear-${form.replace(/\W+/g, "-")}-${where.replace(/\W+/g, "-")}.png`);
      await page.screenshot({ path: shot });
      seen[n("picture")] = shot;
      // What the shell says it covers (`covers`, kept by the kit as --nswp-cover-bottom on the room's root), against the
      // bar's real height over the frame, in the frame's own pixels.
      const barTop = bar.length ? Math.min(...bar.map((p) => p.y)) : null;
      const realBottom = barTop === null ? 0 : Math.max(0, Math.round(frame.y + frame.height - barTop));
      seen[n("covers")] = { coverVar: measured.coverVar, cover: measured.cover, realBottom, barTop };
      check(n("the room is told how much the bar covers: --nswp-cover-bottom is the bar's real height over the frame (within 4 px)"), Math.abs(Number.parseFloat(measured.coverVar.bottom || "NaN") - realBottom) <= 4, seen[n("covers")]);
      check(n("the blaster's phone buttons are up"), !!shown && buttons.length > 0, measured.thumbs);
      check(n("no button of the blaster's is under the bar at the foot of the screen"), buttons.length > 0 && under.length === 0, seen[n("measured")]);
    }
    check(`${form}: no page errors`, errors.length === 0, errors);
    await ctx.close();
  }
  check("nothing was asked of anywhere else", elsewhere.size === 0, [...elsewhere]);
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
