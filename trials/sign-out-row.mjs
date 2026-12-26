// Signing out from You, in the room, under the page that keeps the screen: one row does it, and it does it.
//
//   npm run build && npm run trial -- trials/sign-out-row.mjs        (half a minute)
//   SHOTS=<folder> …                                                 pictures of You, before and after the press
//
// A real mouse and keyboard. Every row under You that says "Sign out" is pressed, each on a visit of its own: after any
// of them BitLogin has been told, and You offers signing in.
//
// Real: this checkout's build, BitLogin's own client in it, a real Chrome. Made up: BitLogin's signer page (a stand-in,
// signing with a key made here and forgotten), the relays. Nothing reaches the network.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const PASS = 27300;
const key = crypto.getRandomValues(new Uint8Array(32));
const ME = core.getPublicKey(key);
/** Their own profile, as a relay has it: a pass carries the name from here, and from nowhere else. */
const PROFILE = core.finalizeEvent({ kind: 0, created_at: Math.floor(Date.now() / 1000) - 3600, tags: [], content: JSON.stringify({ name: "Ada" }) }, key);
const theirs = (filters) => filters.some((f) => f?.kinds?.includes(0) && f.authors?.includes(ME));

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => { console.error("sign-out-row: over two minutes, stopped"); process.exit(2); }, 2 * 60_000).unref();

/** BitLogin's signer page: signed in until it is told to lock, in every frame of it at once, as BitLogin's is. */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
const beside = new BroadcastChannel("trial");
let permissions, locked = localStorage.getItem("locked") === "1";
const state = (id) => locked ? { t: "state", ...(id ? { id } : {}), unlocked: false } : { t: "state", ...(id ? { id } : {}), unlocked: true, pubkey: ${JSON.stringify(ME)}, name: "Ada", guest: false, taken: true, familyTaken: true, canAsk: true, until: Math.floor(Date.now() / 1000) + 86400, remembered: true, ...(permissions ? { permissions } : {}) };
beside.onmessage = () => { locked = true; say(state()); };
addEventListener("message", async (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  if (d.t === "want" && d.permissions) permissions = d.permissions;
  if (d.t === "state" || d.t === "want") return say(state(d.id));
  if (d.t === "lock") { locked = true; localStorage.setItem("locked", "1"); await window.__locked(); beside.postMessage(1); return say(state(d.id)); }
  if (!locked && d.t === "sign" && d.event && d.event.kind === ${PASS}) return say({ t: "signed", id: d.id, event: await window.__pass({ ...d.event, tags: [...d.event.tags, ["bitlogin:site", SITE]] }) });
  say({ t: "refused", id: d.id });
});
say({ t: "ready" });
say(state());
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
/** One visit: You opened with the keyboard and the mouse, and the `nth` row that signs out pressed. Says how many there are. */
const visit = async (nth) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 760 } });
  let locks = 0;
  await ctx.exposeFunction("__locked", () => void locks++);
  await ctx.exposeFunction("__pass", (t) => core.finalizeEvent({ kind: t.kind, created_at: t.created_at, tags: t.tags, content: t.content }, key));
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""])); if (m[0] === "REQ") { if (theirs(m.slice(2))) ws.send(JSON.stringify(["EVENT", m[1], PROFILE])); ws.send(JSON.stringify(["EOSE", m[1]])); } } catch { /* not a relay's word */ } }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: u.pathname === "/signer/" ? signerPage : "<!doctype html>" });
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60000 });
  const room = () => page.frames().find((f) => { try { return f !== page.mainFrame() && new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ask = (fn) => room()?.evaluate(fn).catch(() => null);
  const until = async (fn, ms) => { for (const end = Date.now() + ms; Date.now() < end; ) { const got = await fn(); if (got) return got; await new Promise((r) => setTimeout(r, 200)); } return null; };
  const rows = () => ask(() => window.__bitportalTest?.controls?.view().sections.find((x) => x.id === "you")?.items.map((i) => i.label) ?? []);
  const shot = async (name) => { if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `sign-out-${nth + 1}-${name}.png`) }); };
  const n = `row ${nth + 1}: `;
  check(`${n}signed in, in the room`, !!(await until(async () => ((await rows()) ?? []).some((l) => /Sign out/.test(l)), 50000)), await rows());
  // The menu, by its key; then the tab, by the mouse.
  const you = page.locator(".shell-menu").getByRole("tab", { name: "You", exact: true });
  await until(async () => { if (await you.isVisible()) return true; await page.keyboard.press("m"); await new Promise((r) => setTimeout(r, 700)); return you.isVisible(); }, 10000);
  await you.click({ timeout: 5000 });
  const outs = page.locator(".shell-menu button:visible", { hasText: /Sign out/ });
  await until(async () => (await outs.count()) > 0, 5000);
  await new Promise((r) => setTimeout(r, 600));
  const count = await outs.count();
  const says = (await outs.allInnerTexts()).map((t) => t.replace(/\s+/g, " ").trim());
  await shot("before");
  if (nth === 0) check("one row signs out, and says so", count === 1, says);
  const box = await outs.nth(nth).boundingBox({ timeout: 5000 }).catch(() => null);
  if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  const out = await until(async () => ((await rows()) ?? []).some((l) => /^Sign in, at /.test(l)) && !((await rows()) ?? []).some((l) => /Sign out/.test(l)), 10000);
  check(`${n}pressed ("${says[nth] ?? ""}"), BitLogin is told`, locks > 0, { locks, box });
  check(`${n}and they are signed out: You offers signing in`, !!out, await rows());
  check(`${n}nothing on the screen says Sign out any more`, (await until(async () => (await outs.count()) === 0, 5000)) === true, await outs.allInnerTexts());
  await shot("after");
  check(`${n}no page errors`, errors.length === 0, errors);
  await ctx.close();
  return count;
};
try {
  const count = await visit(0);
  for (let i = 1; i < count; i++) await visit(i);
} catch (e) {
  check("ran to its end", false, String(e).slice(0, 400));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
