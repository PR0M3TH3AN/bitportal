// BitLogin inside VR, "the VR way", in the portal's own room (BitLogin's docs/vr-way.md; the kit's addVrWayControls),
// with a stand-in for BitLogin's signer page that says the visitor chose it at a pairing (`state.vr`):
//   - the room's second frame (the kit's world signer on <sign-in address>/signer/) hears it, beside BitPortal's own
//     client, and You says "Use BitLogin inside VR: on";
//   - the Wallet tab shows what it holds, and the Files tab lists the files;
//   - the kit's own "Create an account using Phone" is not added: the room keeps its own;
//   - a note put to the person comes back as BitLogin's question, on its own tab, "BitLogin asks"; No answers it,
//     and a no stays a no: nothing goes to BitLogin's own page after it;
//   - where BitLogin says "Do this on BitLogin's own page." (what it says today once BitPortal's set is allowed, until
//     its restore rule changes), the note goes to the page after all, and nothing waits;
//   - "Use BitLogin inside VR: on" pressed tells the signer `vrOff`, and the tabs go.
//
// What is real: this checkout's build of the room, the kit in it, a real Chrome. Made up: BitLogin (a stand-in signer
// page, answering as docs/vr-way.md says; its other pages are blank, so BitPortal's own client never signs anyone in).
// The note is put by the trial through the room's own path (`__bitportalTest.propose`). Nothing is fetched from
// anywhere else.
//
//   npm run build && npm run trial -- trials/vr-way.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);

const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = "https://bitlogin.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml", ".glb": "model/gltf-binary", ".ogg": "audio/ogg", ".webp": "image/webp", ".wav": "audio/wav", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".jpg": "image/jpeg", ".wasm": "application/wasm" };
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
};

const ME = "ab".repeat(32);
/** BitLogin's signer page, stood in: BitPortal as a plain family site, unlocked, with the VR way chosen. */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
let vr = ["wallet", "files", "buy", "post", "lists"];
let ownPage = false;
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
const state = (id) => ({ t: "state", ...(id ? { id } : {}), unlocked: true, pubkey: ${JSON.stringify(ME)}, name: "Ada", ...(vr.length ? { vr } : {}) });
let n = 0;
const put = new Map();
addEventListener("message", (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  window.__asked?.(d.t, d.t === "confirmed" ? { yes: d.yes } : null);
  if (d.t === "state") return say(state(d.id));
  if (d.t === "vrOff") { vr = []; return say(state(d.id)); }
  if (d.t === "propose") {
    if (ownPage) return say({ t: "refused", id: d.id, words: "Do this on BitLogin's own page." });
    const confirm = (++n).toString(16).padStart(24, "0");
    put.set(confirm, true);
    return say({ t: "confirm", id: d.id, confirm, what: "sign", title: "Delete a post", words: ["hello from the room"] });
  }
  if (d.t === "confirmed") {
    put.delete(d.confirm);
    return say({ t: "refused", id: d.id, words: "Nothing was done." });
  }
  if (d.t === "walletState") return say({ t: "wallet-state", id: d.id, balance: 1200, mints: [{ mint: "https://mint.example", sats: 1200 }] });
  if (d.t === "filesList") return say({ t: "files", id: d.id, files: [{ id: "f1", name: "notes.txt", size: 11, type: "text/plain", private: true, folder: "Notes" }] });
  say({ t: "refused", id: d.id });
});
addEventListener("message", (e) => { if (e.data === "trial-own-page") ownPage = true; });
say({ t: "ready" });
say(state());
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
  const asked = [];
  await ctx.exposeFunction("__asked", (t, more) => void asked.push({ t, ...(more ?? {}) }));
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  const elsewhere = new Set();
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN) {
      if (url.pathname === "/signer/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: signerPage });
      return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: "<!doctype html><title>stand-in BitLogin page</title>" });
    }
    if (url.origin !== PORTAL) {
      elsewhere.add(url.origin);
      return route.abort();
    }
    const on = normalize(join(DIST, url.pathname.endsWith("/") ? `${url.pathname}index.html` : url.pathname));
    if (!on.startsWith(DIST) || !existsSync(on)) return route.fulfill({ status: 404, contentType: "text/plain", body: "not here" });
    return route.fulfill({ status: 200, contentType: TYPES[extname(on)] ?? "application/octet-stream", body: readFileSync(on) });
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const dropped = [];
  page.on("console", (m) => { if (/drop|will not be in a client's/i.test(m.text())) dropped.push(m.text().slice(0, 200)); });
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  await page.goto(`${PORTAL}/walk/`, { timeout: 60000 });
  const room = () => page.frames().find((f) => new URL(f.url()).pathname.startsWith("/walk/")) ?? page.mainFrame();
  await until(() => room().evaluate(() => window.__bitportalTest?.state?.ready === true), 60000);
  const said = [];
  await room().evaluate(() => { window.__said = []; window.__bitportalTest.controls.onSay((t) => window.__said.push(t)); });
  const saidNow = () => room().evaluate(() => window.__said.slice());
  const view = () => room().evaluate(() => window.__bitportalTest.controls.view().sections.map((s) => ({ id: s.id, card: s.card ? { title: s.card.title, sub: s.card.sub, tag: s.card.tag } : null, items: s.items.map((i) => i.label) })));
  const section = async (id) => (await view()).find((s) => s.id === id) ?? null;

  const you = await until(async () => { const s = await section("you"); return s?.items.includes("Use BitLogin inside VR: on") ? s : null; }, 20000);
  check("the second frame hears the VR way: You says Use BitLogin inside VR: on", !!you, await section("you"));
  check("the kit's own Create an account using Phone is not added", !(await room().evaluate(() => window.__bitportalTest.controls.has("create-from-phone"))), null);
  const wallet = await until(async () => { const s = await section("bl-wallet"); return s?.card?.title === "1,200 sats" ? s : null; }, 10000);
  check("the Wallet tab shows what it holds", !!wallet, await section("bl-wallet"));
  const files = await until(async () => { const s = await section("bl-files"); return s?.items.some((l) => l.startsWith("notes.txt")) ? s : null; }, 10000);
  check("the Files tab lists the files", !!files, await section("bl-files"));
  const shownTabs = (await view()).filter((s) => s.items.length > 0 || s.card);
  check("within the kit's limit of tabs, with the VR way's", shownTabs.length <= 16 && !dropped.length, { tabs: shownTabs.map((s) => s.id), dropped });

  // ---- Above, in the page that keeps the screen (/shell/), on a flat screen: the kit sends up only "BitLogin asks",
  // and never the VR way's Wallet and Files (the client's own Wallet and Files rows are its own).
  const inShell = new URL(page.url()).pathname.startsWith("/shell/");
  check("the room is inside the page that keeps the screen", inShell, page.url());
  const shellTabs = async () => {
    // The sheet opened once, by its Menu button, and read as it stands after that: pressing Menu again would close it.
    const open = await page.locator(".shell-menu").getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
    if (!open) { await page.locator(".shell-menu").getByRole("button", { name: /^Menu/ }).first().click({ timeout: 3000 }).catch(() => {}); await page.waitForTimeout(400); }
    return page.locator(".shell-menu [role=\"tab\"]:visible").allInnerTexts().then((t) => t.map((x) => x.replace(/\s+/g, " ").trim()));
  };
  const tabsBefore = await shellTabs();
  check("the shell's menu has no VR Wallet or Files tab", !tabsBefore.some((t) => /^(Wallet|Files)$/.test(t)), tabsBefore);
  // ---- A note, put to the person: BitLogin's question on its own tab, and No is a no.
  await room().evaluate(() => { window.__proposed = window.__bitportalTest.propose({ kind: 5, content: "", tags: [["e", "cd".repeat(32)]] }).then((r) => ({ done: true, signed: !!r })); });
  const q = await until(async () => { const s = await section("bl-asks"); return s?.card ? s : null; }, 8000);
  check("a note comes back as BitLogin's question, on BitLogin asks", q?.card?.tag === "BitLogin asks", q ?? (await view()).map((s) => s.id));
  const tabsAsking = await until(async () => { const t = await shellTabs(); return t.includes("BitLogin asks") ? t : null; }, 6000);
  check("the question arrives in the shell's menu, as BitLogin asks", !!tabsAsking, tabsAsking ?? (await shellTabs()));
  results["(seen) where the shell draws BitLogin asks among the tabs"] = { at: tabsAsking ? tabsAsking.indexOf("BitLogin asks") + 1 : null, of: tabsAsking?.length ?? null };
  const chosenAbove = () => page.locator('.shell-menu [role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
  results["(seen) the tab the shell's sheet is on when the question comes"] = await chosenAbove();
  // Answered there, by real presses: its tab, then No (the kit's press guard is 0.9 s).
  // As the shell-menu trial reaches a tab the bar has scrolled away: a real press on the chosen tab, then arrows.
  if ((await chosenAbove()) !== "BitLogin asks") {
    const sel = page.locator('.shell-menu [role="tab"][aria-selected="true"]:visible').first();
    const sb = await sel.boundingBox().catch(() => null);
    if (sb) await page.mouse.click(sb.x + sb.width / 2, sb.y + sb.height / 2);
    for (let n = 0; n < 24 && (await chosenAbove()) !== "BitLogin asks"; n++) {
      await page.keyboard.press("ArrowRight");
      await page.waitForTimeout(120);
    }
  }
  await page.waitForTimeout(1200);
  const noAbove = page.locator(".shell-menu").getByRole("button", { name: /^(No|Don't pay)$/ }).first();
  const noBox = (await until(() => noAbove.isVisible(), 3000)) ? await noAbove.boundingBox() : null;
  if (noBox) await page.mouse.click(noBox.x + noBox.width / 2, noBox.y + noBox.height / 2);
  else await room().evaluate(() => window.__bitportalTest.controls.run("bitlogin-asks-no"));
  check("and is answered there, by a real press on No in the shell's menu", !!noBox, { tabs: await shellTabs() });
  const no = await until(() => asked.find((a) => a.t === "confirmed"), 5000);
  check("No answers it", no?.yes === false, asked);
  const outcome = await until(() => room().evaluate(() => window.__proposed), 8000);
  check("and a no stays a no: nothing signed, nothing waits", outcome?.done === true && outcome.signed === false, outcome);
  check("the question's tab goes once answered", (await section("bl-asks")) === null, await section("bl-asks"));

  // ---- Where BitLogin says it is done on its own page (today, once BitPortal's set is allowed): there after all.
  const signerFrame = page.frames().find((f) => f.url().startsWith(`${SIGN_IN}/signer/`));
  await signerFrame?.evaluate(() => { window.postMessage("trial-own-page", "*"); });
  asked.length = 0;
  await room().evaluate(() => { window.__proposed2 = window.__bitportalTest.propose({ kind: 5, content: "", tags: [["e", "ef".repeat(32)]] }).then((r) => ({ done: true, signed: !!r })); });
  const outcome2 = await until(() => room().evaluate(() => window.__proposed2), 8000);
  check("where BitLogin says Do this on BitLogin's own page, nothing waits", outcome2?.done === true, outcome2);
  check("and BitLogin's words are said", (await until(async () => ((await saidNow()).includes("Do this on BitLogin's own page.") ? true : null), 4000)) === true, await saidNow());
  check("no question was drawn for it", !asked.some((a) => a.t === "confirmed"), asked);

  // ---- Turned off from a press: the signer is told, and the tabs go.
  asked.length = 0;
  await room().evaluate(() => window.__bitportalTest.controls.run("vr-way"));
  await until(() => asked.find((a) => a.t === "vrOff"), 5000);
  check("Use BitLogin inside VR: on, pressed, tells the signer vrOff", asked.some((a) => a.t === "vrOff"), asked);
  const gone = await until(async () => { const v = await view(); return !v.some((s) => s.id === "bl-wallet" || s.id === "bl-files") && !v.find((s) => s.id === "you")?.items.includes("Use BitLogin inside VR: on") ? v : null; }, 5000);
  check("and the tabs go", !!gone, (await view()).map((s) => s.id));
  check("nothing went wrong on the page", errors.length === 0, errors);
  check("nothing was asked of anywhere else", elsewhere.size === 0, [...elsewhere]);
} finally {
  await browser.close();
}

console.log(JSON.stringify(results, null, 2));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
