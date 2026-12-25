// Changing a world that is announced already, on "Announce a world": what the page's form doesn't show stays as it was.
//
//   npm run build && npm run trial -- trials/announce-again.mjs      (under a minute)
//   SHOTS=<folder> …                                                 a picture of the page after each case
//
// A paid world, entered by invitation and found through doors only, with a picture. Its maker mends its name here, with
// "Check this site" pressed first and without. Then relays that don't answer, and a world that is new.
//
// Real: this checkout's build, BitLogin's own client in it, a real Chrome, a real mouse and keyboard. Made up: BitLogin's
// signer page (a stand-in, signing with a key made here and forgotten), the relays, the world's site. Nothing reaches
// the network.
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "publish", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const key = crypto.getRandomValues(new Uint8Array(32));
const ME = core.getPublicKey(key);
const now = Math.floor(Date.now() / 1000);

const SITE = "https://museum.example";
const LISTING = `30078:${ME}:ticket`;
/** What the form doesn't show, as the announcement has it. */
const REST = [["image", `${SITE}/a.png`], ["a", LISTING, "", "access"], ["by-invitation"], ["discovery", "doors"], ["items", "none"], ["published_at", "1700000000"], ["a-later-word", "x"]];
const OUT = core.finalizeEvent({ kind: core.WORLD_KIND, created_at: now - 86400, content: "Short", tags: [["d", "museum"], ["title", "Old name"], ["summary", "Short"], ["r", `${SITE}/`], ["mode", "inline-3d"], ["capability", "webxr"], ["audience", "general"], ["status", "beta"], ["t", "gallery"], ["alt", "Spatial world listing: Old name"], ...REST] }, key);
const FILE = { schema: core.SCHEMAS.manifest, listing: "allow", publishers: { [ME]: { worlds: ["museum"] } }, worlds: { museum: { entry: { url: `${SITE}/`, modes: ["inline-3d"] }, capabilities: ["webxr"], named_only: true, access: [LISTING], a_later_word: 1 } }, relays: ["wss://kept.example"], another: [1, 2] };

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => { console.error("announce-again: over four minutes, stopped"); process.exit(2); }, 4 * 60_000).unref();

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
  if (d.t === "lock") { locked = true; localStorage.setItem("locked", "1"); beside.postMessage(1); return say(state(d.id)); }
  if (!locked && d.t === "sign" && d.event && d.event.kind === ${core.WORLD_KIND}) return say({ t: "signed", id: d.id, event: await window.__sign(d.event) });
  say({ t: "refused", id: d.id });
});
say({ t: "ready" });
say(state());
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: SEALED() });
const until = async (fn, ms) => { for (const end = Date.now() + ms; Date.now() < end; ) { const got = await fn(); if (got) return got; await new Promise((r) => setTimeout(r, 100)); } return null; };

/** One visit. `out`: whether the relays have the announcement. `silent`: all relays but the first never answer about it. */
async function visit(name, { out = true, silent = false }, act) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 900 } });
  const sent = new Map();
  let first = null;
  await ctx.exposeFunction("__sign", (t) => core.finalizeEvent({ kind: t.kind, created_at: t.created_at, tags: t.tags, content: t.content }, key));
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") { if (m[1].kind === core.WORLD_KIND) sent.set(m[1].id, m[1]); return ws.send(JSON.stringify(["OK", m[1].id, true, ""])); }
    if (m[0] !== "REQ") return;
    const about = m.slice(2).some((f) => f?.kinds?.includes(core.WORLD_KIND) && f.authors?.includes(ME));
    if (about) first ??= ws.url();
    if (about && silent && ws.url() !== first) return;
    if (about && out) ws.send(JSON.stringify(["EVENT", m[1], OUT]));
    ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === SITE && u.pathname === "/.well-known/nswp.json") return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(FILE) });
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: u.pathname === "/signer/" ? signerPage : "<!doctype html>" });
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(`${PORTAL}/publish/`, { timeout: 60000 });
  const text = (id) => page.locator(id).innerText();
  const publish = async () => { const before = await text("#publish-result"); await page.locator("#publish").click({ timeout: 20000 }); return until(async () => { const t = await text("#publish-result"); return t && t !== before && !/^Looking for/.test(t) && (await page.locator("#publish").isEnabled()) ? t : null; }, 25000); };
  const byHand = async (id) => { await page.locator("#f-url").fill(`${SITE}/`); await page.locator("#f-title").fill("New name"); await page.locator("#f-id").fill(id); await page.locator("#f-audience").selectOption("general"); };
  check(`${name}: signed in`, !!(await until(async () => /^Announcing as/.test(await text("#who")), 30000)), await text("#who"));
  await act({ page, text, publish, byHand, sent: () => [...sent.values()] });
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `announce-again-${name.replace(/\W+/g, "-")}.png`), fullPage: true });
  check(`${name}: no page errors`, errors.length === 0, errors);
  await ctx.close();
}
const kept = (e) => !!e && REST.every((t) => e.tags.some((x) => JSON.stringify(x) === JSON.stringify(t)));
const title = (e) => e?.tags.find((t) => t[0] === "title")?.[1];

try {
  await visit("checked first", {}, async ({ page, text, publish, sent }) => {
    await page.locator("#f-url").fill(`${SITE}/`);
    await page.locator("#check").click();
    check("checked first: the form shows what is out", !!(await until(async () => (await page.locator("#f-title").inputValue()) === "Old name", 15000)), await text("#check-result"));
    await page.locator("#f-title").fill("New name");
    const file = await until(async () => { try { return JSON.parse(await page.locator("#manifest-json").textContent()); } catch { return null; } }, 5000);
    check("checked first: the site's file keeps every word it had", file?.worlds?.museum?.named_only === true && file.worlds.museum.access?.[0] === LISTING && file.worlds.museum.a_later_word === 1 && file.another?.length === 2 && file.relays?.[0] === "wss://kept.example", file);
    const said = await publish();
    check("checked first: one announcement goes out, with the new name", sent().length === 1 && title(sent()[0]) === "New name", { said, sent: sent() });
    check("checked first: with everything the form doesn't show", kept(sent()[0]), sent()[0]?.tags);
    check("checked first: later than the one it replaces, and the page says what was kept", sent()[0]?.created_at > OUT.created_at && /was kept as it was/.test(said ?? ""), said);
  });
  await visit("typed by hand", {}, async ({ page, text, publish, byHand, sent }) => {
    await byHand("museum");
    check("typed by hand: the page says to check first, before the site's file is replaced", /press .Check this site. first/.test(await text("#manifest-intro")), await text("#manifest-intro"));
    const first = await publish();
    check("typed by hand: nothing goes out at first, and what was left out is filled in", sent().length === 0 && /what you left out is filled in/.test(first ?? "") && (await page.locator("#f-summary").inputValue()) === "Short" && (await page.locator("#f-topics").inputValue()) === "gallery" && (await page.locator("#f-status").inputValue()) === "beta" && (await page.locator("#f-title").inputValue()) === "New name", { first, n: sent().length });
    await page.locator("#f-topics").fill("");
    const said = await publish();
    const tag = (k) => sent()[0]?.tags.find((t) => t[0] === k)?.[1];
    check("typed by hand: pressed again, the description goes over, and hashtags emptied by hand stay empty", tag("summary") === "Short" && tag("status") === "beta" && tag("t") === undefined, sent()[0]?.tags);
    check("typed by hand: kept all the same", sent().length === 1 && title(sent()[0]) === "New name" && kept(sent()[0]), { said, tags: sent()[0]?.tags });
  });
  await visit("silent relays", { out: false, silent: true }, async ({ publish, byHand, sent }) => {
    await byHand("museum");
    const said = await publish();
    check("silent relays: nothing goes out at first, and the page says why", sent().length === 0 && /Nothing is published yet/.test(said ?? ""), { said, n: sent().length });
    const again = await publish();
    check("silent relays: pressed again, it is published", sent().length === 1 && /Published to/.test(again ?? ""), { again, n: sent().length });
  });
  await visit("a new world", { out: false }, async ({ publish, byHand, sent }) => {
    await byHand("another");
    const said = await publish();
    check("a new world: one press, and nothing is said to be kept", sent().length === 1 && /Published to/.test(said ?? "") && !/was kept/.test(said ?? ""), { said, n: sent().length });
  });
} catch (e) {
  check("ran to its end", false, String(e).slice(0, 500));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
