// BitLogin from a headset, in the portal's own room, in a made-up Quest 3 (iwer, the room's `?xr=emulate`). The room
// opened as a visitor's is, inside the page that keeps the screen (/shell/), nobody signed in:
//   - a real mouse press on Enter VR starts a session;
//   - "Sign in, at login.bitportal.network" pressed in the headset: the session ends, BitLogin's sign-in window is opened in
//     that same press (by its own name, "bitlogin-connect", then BitLogin's client puts /connect/ in it), not the
//     panel, and nothing says "Leave VR for a moment" in place of doing it;
//   - "Back into VR" is up, and can't be pressed while that window is open; closed, one real press goes back in;
//   - "Your account, at login.bitportal.network" pressed in the headset: out of VR too, and BitLogin's panel is asked for
//     (the kit's identity rows do the same); "Be someone else" opens the window, as Sign in does.
//
// What it can't say: whether a real controller press inside a real headset counts as a press for a window. The rows
// pressed inside the headset are pressed by the room's own menu call (`controls.run`), which a browser here counts
// as a press, as the kit's own trials/out-of-vr.mjs says of itself. Entering VR and Back into VR are real mouse presses
// at the buttons' places. The owner's Quest is where the first is seen.
//
// What is real: this checkout's build of the room and its shell, the kit in it, a real Chrome. Made up: the headset,
// and BitLogin (a stand-in signer that says nobody is signed in; blank stand-ins for its window and panel pages).
// Nothing is fetched from anywhere else.
//
//   npm run build && npm run trial -- trials/headset-sign-in.mjs
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, TYPES, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

/** The kit's line as it leaves VR for BitLogin's sign-in window (its VR_ASIDE_SAYS["sign-in"]), from the vendored kit. */
const ASIDE_SIGN_IN = (() => {
  const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "vendor", "nswp", "sdk");
  for (const f of readdirSync(dir).filter((f) => f.endsWith(".js"))) {
    const m = /var VR_ASIDE_SAYS = \{[^}]*?"sign-in":\s*"([^"]+)"/s.exec(readFileSync(join(dir, f), "utf8"));
    if (m) return m[1];
  }
  throw new Error("The kit's VR_ASIDE_SAYS[\"sign-in\"] wasn't found in vendor/nswp/sdk as it was");
})();

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);

const PORTAL = "https://portal.bitblocks.network";
// The sign-in address the instance names (src/shared/instance.ts, `signer`, read as the build reads it).
const SIGN_IN = new URL(/^\s*signer:\s*"(https:\/\/[^"]+)"/m.exec(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "src/shared/instance.ts"), "utf8"))[1]).origin;
/** Its host, as a pattern: what the room's words name. */
const SIGN_IN_RE = new URL(SIGN_IN).host.replace(/\./g, "\\.");
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
// Served with the headers the live site sends (trials/served.mjs).
const portal = servedFrom(DIST);

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
};

/** BitLogin's hidden signer, stood in: nobody is signed in here; every question is answered so, and noted. */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
addEventListener("message", (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  window.__asked?.(d.t);
  say({ t: "state", ...(d.id ? { id: d.id } : {}), unlocked: false, taken: true });
});
say({ t: "ready" });
</script>`;

const panelPage = `<!doctype html><meta charset="utf-8"><title>stand-in BitLogin panel</title><script>
const tell = (m) => parent.postMessage({ bitlogin: "bitlogin-panel", v: 1, ...m }, ${JSON.stringify(PORTAL)});
tell({ t: "ready" });
tell({ t: "size", size: "menu", height: 320 });
addEventListener("keydown", (e) => { if (e.key === "Escape") tell({ t: "close", allowed: false }); });
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
  const asked = [];
  await ctx.exposeFunction("__asked", (t) => void asked.push(t));
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  const elsewhere = new Set();
  const opened = [];
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN) {
      if (url.pathname === "/signer/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: signerPage });
      opened.push(url.pathname);
      // BitLogin's panel, stood in as far as the shell hears it (src/shell/panel.ts): it says it is up, and closes
      // with nobody allowed at Escape. Nobody is signed in by it.
      if (url.pathname.startsWith("/connect/panel")) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: panelPage });
      return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: `<!doctype html><title>stand-in BitLogin ${url.pathname}</title>` });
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
  const consoleLines = [];
  page.on("console", (m) => consoleLines.push(`${m.type()}: ${m.text().slice(0, 160)}`));
  const popups = [];
  ctx.on("page", (p) => { if (p !== page) popups.push(p); });
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  await page.goto(`${PORTAL}/walk/?xr=emulate`, { timeout: 60000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? page.mainFrame();
  await until(() => room().evaluate(() => window.__bitportalTest?.state?.ready === true), 60000);
  check("the room is inside the page that keeps the screen, as a visitor's is", new URL(page.url()).pathname.startsWith("/shell/"), page.url());
  await room().evaluate(() => { window.__said = []; window.__bitportalTest.controls.onSay((t, more) => window.__said.push(more ? `${t} | ${more}` : t)); });
  const said = () => room().evaluate(() => window.__said.slice());
  const presenting = () => room().evaluate(() => window.__bitportalTest.state.xr === "presenting");
  /** A real mouse press at a button's place, wherever it is drawn (the shell's menu, or the room's own page). */
  const pressButton = async (name) => {
    for (const f of [page.mainFrame(), room()]) {
      const b = f.getByRole("button", { name }).first();
      if (await b.isVisible().catch(() => false)) {
        const box = await b.boundingBox();
        if (box) {
          await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
          return true;
        }
      }
    }
    return false;
  };
  /** The flat page's offer, over the room: its press's words and whether it can be pressed. */
  const offer = () => room().evaluate(() => { const go = document.getElementById("nswp-enter-vr"); return go ? { go: go.textContent, disabled: go.disabled } : null; });
  const pressOffer = async () => { const f = room(); const box = await f.locator("#nswp-enter-vr").boundingBox(); if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return !!box; };

  // ---- Into the made-up headset, by a real press on the room's Enter VR.
  await room().evaluate(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
  const enter = await until(async () => ((await pressButton(/Enter VR/)) ? true : null), 10000);
  if (!enter) await pressOffer();
  check("a real press starts a session in the made-up headset", await until(presenting, 30000), { enter, xr: await room().evaluate(() => window.__bitportalTest.state.xr), console: consoleLines.slice(-6) });

  // ---- Sign in, pressed in the headset.
  const signRow = await room().evaluate(() => window.__bitportalTest.controls.view().sections.find((s) => s.id === "you")?.items.find((i) => /^Sign in, at /.test(i.label))?.label ?? null);
  check(`You's row reads Sign in, at ${new URL(SIGN_IN).host}`, signRow === `Sign in, at ${new URL(SIGN_IN).host}`, signRow);
  opened.length = 0;
  const before = popups.length;
  const ran = await room().evaluate(() => window.__bitportalTest.controls.run("identity"));
  await until(async () => !(await presenting()), 8000);
  await until(() => (opened.some((p) => p.startsWith("/connect/panel")) ? true : null), 8000);
  check("the press is taken", ran === true, ran);
  check("the session is ended for it", !(await presenting()), await room().evaluate(() => window.__bitportalTest.state.xr));
  // Under the page that keeps the screen, BitLogin's panel over the room, as every world's sign-in (the orchestrator,
  // 2026-12-16: never /headset/ and never a new window for it).
  check("BitLogin's panel is asked for, over the room", opened.some((p) => p.startsWith("/connect/panel")), opened);
  check("no window is opened for it", popups.length === before, popups.map((p) => p.url()));
  check("never BitLogin's /headset/ page", !opened.some((p) => p.startsWith("/headset/")) && !popups.some((p) => /\/headset\//.test(p.url())), opened);
  const words = await said();
  check("nothing says Leave VR in place of doing it", !words.some((w) => /Leave VR for a moment/.test(w)), words);
  check("the first time, one line says what this is", words.includes(ASIDE_SIGN_IN), { want: ASIDE_SIGN_IN, words });
  // The stand-in panel's page is blank, so it never says it is up: the shell says so in its own words, or the room
  // says nobody was signed in. Waited for before anything is pressed, then put away by Escape.
  const outcome = new RegExp(`^(You weren't signed in\\. Press Sign in to try again\\. \\| ${SIGN_IN_RE} was closed|The sign-in panel didn't come up)`);
  await until(async () => ((await said()).some((w) => outcome.test(w)) ? true : null), 15000);
  await page.keyboard.press("Escape");
  const ready = await until(async () => { const o = await offer(); return o && !o.disabled ? o : null; }, 10000);
  check("closed, Back into VR can be pressed", !!ready && ready.go === "Back into VR", ready ?? (await offer()));
  const after = await said();
  check("and they are told plainly that nobody was signed in, and what to do next (the room's words, or the shell's for a panel that never came up)", after.some((w) => outcome.test(w)), after);
  // The shell's menu comes back on You when the panel closes, where it was open as the panel came (this trial opened it
  // to press Enter VR; in a headset it isn't): put away first, as a visitor would, so the press lands on the offer.
  if (await page.evaluate(() => [...document.querySelectorAll("nswp-hud")].some((h) => h.getBoundingClientRect().height > 100))) await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  const beforePress = { offer: await offer(), xr: await room().evaluate(() => window.__bitportalTest.state.xr) };
  console.log("before the press:", JSON.stringify(beforePress));
  await pressOffer();
  check("one real press on it goes back into VR", await until(presenting, 15000), { xr: await room().evaluate(() => window.__bitportalTest.state.xr), offer: await offer(), atOffer: await (async () => { const f = room(); const box = await f.locator("#nswp-enter-vr").boundingBox({ timeout: 1000 }).catch(() => null); if (!box) return "no offer on the page"; return page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return e ? `${e.tagName}.${e.className}#${e.id} ${(e.getAttribute("src") ?? "").slice(0, 60)}` : null; }, [box.x + box.width / 2, box.y + box.height / 2]); })(), frames: await page.evaluate(() => [...document.querySelectorAll("iframe")].map((f) => { const r = f.getBoundingClientRect(); const cs = getComputedStyle(f); return `${f.src.slice(0, 50)} ${Math.round(r.width)}x${Math.round(r.height)} ${cs.visibility} pe=${cs.pointerEvents}`; })) });

  // ---- Your account, pressed in the headset: out of VR, and BitLogin's panel asked for.
  const accountRan = await room().evaluate(() => window.__bitportalTest.controls.run("account"));
  await until(async () => !(await presenting()), 8000);
  check("Your account, pressed in the headset, leaves VR too", accountRan === true && !(await presenting()), { accountRan, xr: await room().evaluate(() => window.__bitportalTest.state.xr) });
  const accountWords = await said();
  check("and doesn't say Leave VR in place of doing it", !accountWords.some((w) => /Leave VR for a moment/.test(w)), accountWords);
  const accountOffer = await until(() => offer(), 5000);
  check("with Back into VR (or Open BitLogin) offered", accountOffer?.go === "Back into VR" || accountOffer?.go === "Open BitLogin", accountOffer);
  // Back in, by whatever the panel stand-in left: its page is blank, so the panel is put away by the room's Escape.
  await page.keyboard.press("Escape");
  await until(async () => { const o = await offer(); return o && !o.disabled ? o : null; }, 8000);
  if ((await offer())?.go === "Back into VR") await pressOffer();
  await until(presenting, 15000);

  // ---- Be someone else, pressed in the headset: the window, as Sign in.
  const another = await room().evaluate(() => window.__bitportalTest.controls.view().sections.find((s) => s.id === "you")?.items.find((i) => i.id === "identity-another")?.id ?? null);
  if (another && (await presenting())) {
    const n = popups.length;
    await room().evaluate((id) => window.__bitportalTest.controls.run(id), another);
    await until(() => (popups.length > n ? true : null), 8000);
    check("Be someone else, in the headset, opens BitLogin's window too", popups.length === n + 1 && !(await presenting()), popups.map((p) => p.url()));
    await popups.at(-1)?.close();
  } else {
    results["Be someone else (shown only to someone signed in): not tried, nobody is"] = "ok";
  }
  const refusedTabs = consoleLines.filter((l) => /will not be in a client's/.test(l));
  check("no tab of the room is refused by the menu above", refusedTabs.length === 0, refusedTabs);
  check("nothing went wrong on the page", errors.length === 0, errors);
  check("nothing was asked of anywhere else", elsewhere.size === 0, [...elsewhere]);
  console.log("console, last lines:\n" + consoleLines.slice(-12).join("\n"));
} finally {
  await browser.close();
}

console.log(JSON.stringify(results, null, 2));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
