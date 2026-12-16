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
  await until(() => (popups.length > before ? true : null), 5000);
  const win = popups.at(-1);
  await until(() => (win && new URL(win.url()).pathname === "/connect/" ? true : null), 8000);
  check("the press is taken", ran === true, ran);
  check("the session is ended for it", !(await presenting()), await room().evaluate(() => window.__bitportalTest.state.xr));
  check("BitLogin's sign-in window is opened, one window, in that press", popups.length === before + 1, popups.map((p) => p.url()));
  check("and BitLogin's client puts its /connect/ page in it", !!win && win.url() === `${SIGN_IN}/connect/`, win?.url());
  check("not the panel", !opened.some((p) => p.startsWith("/connect/panel")), opened);
  const words = await said();
  check("nothing says Leave VR in place of doing it", !words.some((w) => /Leave VR for a moment/.test(w)), words);
  // The kit's own line for it (VR_ASIDE_SAYS["sign-in"], since kit 0.145.0), read from the vendored kit so the trial
  // can't keep an old wording: BitLogin's own window, since the window sign-in left the phone's way; other lines may be
  // said beside it.
  check("the first time, one line says what this is", words.includes(ASIDE_SIGN_IN), { want: ASIDE_SIGN_IN, words });
  const dimmed = await offer();
  check("Back into VR is up, and can't be pressed while the window is open", dimmed?.go === "Back into VR" && dimmed.disabled === true, dimmed);
  await win?.close();
  await page.bringToFront();
  const ready = await until(async () => { const o = await offer(); return o && !o.disabled ? o : null; }, 10000);
  check("closed, Back into VR can be pressed", !!ready && ready.go === "Back into VR", ready ?? (await offer()));
  const after = await said();
  check("and the room says nobody was signed in, plainly, and what to do next; why behind More", after.some((w) => new RegExp(`^You weren't signed in\\. Press Sign in to try again\\. \\| The window at ${SIGN_IN_RE} was closed`).test(w)), after);
  await pressOffer();
  check("one real press on it goes back into VR", await until(presenting, 15000), await room().evaluate(() => window.__bitportalTest.state.xr));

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
