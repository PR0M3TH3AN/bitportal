// Reporting a world (src/report/main.ts; the orchestrator, 2026-12-16, for BitBrowser's "Report this world"), in a real
// Chrome, sealed, every press real:
//   - /report/?world=<a world's address> finds the world's publisher in its own manifest, and its announcement on the
//     relays, and says what it is;
//   - nobody signed in: a reason is picked and Send pressed; they sign in at the sign-in address, are asked once to let
//     BitPortal sign reports, and the report is signed by their key: kind 1984, the reason on the publisher's `p` and
//     the announcement's `e`, their words as content;
//   - where BitLogin holds reports for them already, no window of its opens at all;
//   - it reaches BitRelay and the public relays, and the page says how many took it;
//   - an address that isn't https, and a site with no manifest, say so, with nothing to send.
//
// What is real: this checkout's build (trials/served.mjs), the kit, a real Chrome, every press. Made up: the world's site
// (its manifest, a copy of the Grove's with another publisher), the relays (each answers with the world's announcement
// and takes what is sent), and BitLogin (a stand-in client that signs with a key made here, only what BitPortal asked).
//
//   npm run build && npm run trial -- trials/report.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "report", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const CORE = join(HERE, "..", "vendor", "nswp", "nswp-core.js");
const core = await import(CORE);
const PORTAL = "https://portal.bitblocks.network";
const WORLD = "https://grove.example";
const BARE = "https://bare.example";
const BITRELAY = "wss://relay.bitblocks.network";

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => { console.error("report: over five minutes, stopped"); process.exit(2); }, 5 * 60 * 1000).unref();

// The world's publisher, and the visitor.
const PUB_KEY = new Uint8Array(32).fill(7);
const PUB = core.getPublicKey(PUB_KEY);
const ME_KEY = new Uint8Array(32).fill(9);
const ME = core.getPublicKey(ME_KEY);
// Its manifest: the Grove's own (as NSWP builds it), naming this site and this publisher.
const grove = JSON.parse(readFileSync(join(NSWP, "sites", "grove", "dist", ".well-known", "nswp.json"), "utf8"));
const [d] = Object.keys(grove.worlds);
grove.publishers = { [PUB]: { worlds: [d] } };
grove.worlds[d].entry.url = `${WORLD}/`;
delete grove.items_offered;
const MANIFEST = JSON.stringify(grove);
const ANNOUNCEMENT = core.finalizeEvent({ kind: 37300, created_at: Math.floor(Date.now() / 1000) - 60, tags: [["d", d], ["title", "The Test Grove"], ["url", `${WORLD}/`]], content: "" }, PUB_KEY);

const STAND_IN_CLIENT = `import * as core from "/trial/nswp-core.js";
const SK = Uint8Array.from(${JSON.stringify([...ME_KEY])});
const ME = core.getPublicKey(SK);
const kept = (k) => { try { return JSON.parse(localStorage.getItem(k) ?? "null"); } catch { return null; } };
const note = (what) => { const l = kept("trial:signer") ?? []; l.push(what); localStorage.setItem("trial:signer", JSON.stringify(l)); };
export function createBitLoginClient({ permissions }) {
  // Reports are held for them only once they allowed them, or where "trial:holds" says BitLogin has them already.
  const held = !permissions.sign.includes(1984) || kept("trial:holds") || kept("trial:reports");
  const state = !kept("trial:in") ? { signedIn: false, canAsk: true } : held ? { signedIn: true, pubkey: ME, canAsk: true } : { signedIn: false, needsMore: true, canAsk: true };
  const fns = new Set();
  note("asked to sign " + permissions.sign.join(","));
  return {
    ready: async () => state,
    state: () => state,
    onChange: (fn) => (fns.add(fn), () => fns.delete(fn)),
    signIn: async () => {
      note("allowed " + permissions.sign.join(","));
      localStorage.setItem("trial:in", "true");
      if (permissions.sign.includes(1984)) localStorage.setItem("trial:reports", "true");
      delete state.needsMore;
      Object.assign(state, { signedIn: true, pubkey: ME });
      for (const fn of fns) fn(state);
      return true;
    },
    signOut: async () => {},
    destroy: () => fns.clear(),
    signEvent: async (t) => {
      if (!permissions.sign.includes(t.kind)) { note("refused " + t.kind); throw new Error("not allowed"); }
      note("signed " + t.kind);
      return core.finalizeEvent({ kind: t.kind, created_at: t.created_at, tags: t.tags, content: t.content }, SK);
    },
  };
}
`;

const sent = [];
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 900, height: 900 }, reducedMotion: "reduce" });
  await ctx.addInitScript(() => {
    window.__refused = [];
    addEventListener("securitypolicyviolation", (e) => window.__refused.push(`${e.violatedDirective} ${e.blockedURI}`.slice(0, 140)));
  });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") {
      sent.push({ relay: ws.url(), event: m[1] });
      return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    }
    if (m[0] !== "REQ") return;
    for (const f of m.slice(2)) if (f.kinds?.includes(37300) && (!f.authors || f.authors.includes(PUB))) ws.send(JSON.stringify(["EVENT", m[1], ANNOUNCEMENT]));
    ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  await ctx.route("**/*", async (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL && u.pathname === "/vendor/bitlogin/bitlogin-client.js") return route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: STAND_IN_CLIENT });
    if (u.origin === PORTAL && u.pathname === "/trial/nswp-core.js") return route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: readFileSync(CORE) });
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === WORLD && u.pathname === "/.well-known/nswp.json") return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: MANIFEST });
    if (u.origin === BARE) return route.fulfill({ status: 404, headers: { "access-control-allow-origin": "*" }, body: "" });
    if (u.hostname.endsWith("bitlogin.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const press = async (locator) => {
    const one = locator.first();
    if (!(await until(() => one.isVisible(), 15000))) return false;
    await one.scrollIntoViewIfNeeded().catch(() => {});
    const b = await one.boundingBox();
    if (!b) return false;
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    await wait(300);
    return true;
  };
  const text = (id) => page.locator(`#${id}`).innerText().catch(() => "");

  // ---- Not a world's address.
  await page.goto(`${PORTAL}/report/?world=${encodeURIComponent("http://grove.example")}`);
  check("an address that isn't https: it says so, with nothing to send", await until(async () => /needs a world's https address/.test(await text("about")), 15000) && !(await page.locator("#form").isVisible()), await text("about"));

  // ---- A site with no manifest.
  await page.goto(`${PORTAL}/report/?world=${encodeURIComponent(BARE)}`);
  check("a site that names no publisher: it says there is nobody to report, with nothing to send", await until(async () => /doesn't say who publishes it/.test(await text("about")), 20000) && !(await page.locator("#form").isVisible()), await text("about"));

  // ---- The world.
  await page.goto(`${PORTAL}/report/?world=${encodeURIComponent(`${WORLD}/somewhere/`)}`);
  check("the world is found: its title, by its own announcement", await until(async () => (await text("title")) === "Report The Test Grove", 20000), { title: await text("title"), about: await text("about") });
  check("the reasons are NIP-56's, each one to pick", (await page.locator('input[name="reason"]').count()) === 7);
  check("nobody signed in: the button says to sign in", /^Sign in to send$/.test((await text("send")).trim()), await text("send"));
  await press(page.locator("#send"));
  check("Send with no reason picked: it asks for one, and nothing is sent", await until(async () => /Pick what's wrong/.test(await text("said")), 5000) && sent.length === 0, { said: await text("said"), sent: sent.length });
  await press(page.locator('label[for="reason-spam"]'));
  await press(page.locator("#words"));
  await page.keyboard.type("It sends me somewhere else.");
  await press(page.locator("#send"));
  check("one press: they sign in, are asked once to let BitPortal sign reports, and it is sent", await until(async () => /^Reported\. \d+ of \d+ relays took it\./.test(await text("said")), 30000), { said: await text("said"), signer: await page.evaluate(() => JSON.parse(localStorage.getItem("trial:signer") ?? "[]")) });
  const notes = await page.evaluate(() => JSON.parse(localStorage.getItem("trial:signer") ?? "[]"));
  check("signing reports was asked for only at the report: never at sign-in", notes.some((n) => /^allowed .*\b1984\b/.test(n)) && !notes.filter((n) => n.startsWith("asked to sign")).slice(0, 1).some((n) => /\b1984\b/.test(n)), notes);
  const reports = sent.filter((s) => s.event?.kind === 1984);
  const e = reports[0]?.event;
  check("the report is kind 1984, by the visitor's own key, and valid", !!e && e.pubkey === ME && core.verifyEvent(e), e);
  check("the reason on the publisher's p and on the announcement's e, with its coordinate and address", !!e && JSON.stringify(e.tags) === JSON.stringify([["p", PUB, "spam"], ["e", ANNOUNCEMENT.id, "spam"], ["a", `37300:${PUB}:${d}`], ["r", `${WORLD}/`]]), e?.tags);
  check("their words are its content", e?.content === "It sends me somewhere else.", e?.content);
  const relays = [...new Set(reports.map((s) => s.relay.replace(/\/$/, "")))];
  check("it went to BitRelay, and to public relays besides", relays.includes(BITRELAY) && relays.length >= 3, relays);
  check("nothing else was signed", notes.filter((n) => n.startsWith("signed")).every((n) => n === "signed 1984"), notes);
  check("the form is put away once it is sent", !(await page.locator("#form").isVisible()));

  // ---- Signed in, never asked for reports on this device, and BitLogin holds them: no window.
  await page.evaluate(() => { for (const k of ["bitportal:asks", "trial:reports", "trial:signer"]) localStorage.removeItem(k); localStorage.setItem("trial:holds", "true"); });
  sent.length = 0;
  await page.goto(`${PORTAL}/report/?world=${encodeURIComponent(`${WORLD}/`)}`);
  check("signed in: the button says to send", await until(async () => /^Send report$/.test((await text("send")).trim()), 20000), await text("send"));
  await press(page.locator('label[for="reason-spam"]'));
  await press(page.locator("#send"));
  check("where BitLogin holds reports already: one press sends it", await until(async () => /^Reported\. /.test(await text("said")), 30000) && sent.some((x) => x.event?.kind === 1984 && x.event.pubkey === ME), { said: await text("said"), sent: sent.length });
  const quiet = await page.evaluate(() => JSON.parse(localStorage.getItem("trial:signer") ?? "[]"));
  check("and no window of BitLogin's opened for it", quiet.length > 0 && !quiet.some((n) => n.startsWith("allowed")), quiet);
  const refused = await page.evaluate(() => window.__refused ?? []);
  check("nothing refused by the page's rules", refused.length === 0, refused);
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
