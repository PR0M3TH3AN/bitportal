// The room knows someone the kit's world signer knows, where BitPortal's own client knows nobody (the owner,
// 2026-12-16: "the signin issue seems to be with cyberspace now. other worlds sign me in correctly").
//
//   npm run build
//   npm run trial -- trials/room-knows-world-signer.mjs
//
// Everything is on this machine. The sign-in address is stood in: its /signer/ answers the kit's world signer
// ("nswp-signer") as BitLogin does for a world under No-Allow, unlocked as a made-up account, not a guest; BitPortal's
// own client is answered nothing, as when BitPortal's larger set isn't granted there. Run twice: KNOWN=0 stands in a
// signer that knows nobody, and the room must stay as it was (no one named, no Allow row).
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const HERE = dirname(fileURLToPath(import.meta.url));
const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = new URL(/^\s*signer:\s*"(https:\/\/[^"]+)"/m.exec(readFileSync(join(HERE, "..", "src/shared/instance.ts"), "utf8"))[1]).origin;
const portal = servedFrom(join(HERE, "..", "dist"));
const KEY = "a".repeat(63) + "1";

const results = {};
const fail = [];
const check = (name, ok, got) => { results[name] = ok ? "ok" : { failed: got ?? null }; if (!ok) fail.push(name); };

const signerPage = (known, as) => `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
const state = ${known ? JSON.stringify({ unlocked: true, pubkey: KEY, name: "Made-up Person", guest: false, taken: true }) : JSON.stringify(as === "guest" ? { unlocked: true, guest: true, pubkey: KEY, remembered: false, taken: true } : { unlocked: false, taken: true })};
addEventListener("message", (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  say({ t: "state", ...(d.id ? { id: d.id } : {}), ...state });
});
say({ t: "ready" });
say({ t: "state", ...state });
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  for (const tag of ["known", "nobody", "guest"]) {
    const known = tag === "known";
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
    await ctx.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      if (url.origin === SIGN_IN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: url.pathname === "/signer/" ? signerPage(known, tag) : `<!doctype html><title>stand-in ${url.pathname}</title>` });
      if (url.origin === ICE_FROM) return iceStandIn(route);
      if (url.origin !== PORTAL) return route.abort();
      return portal(route, url.pathname);
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(200); } };
    await page.goto(`${PORTAL}/walk/`, { timeout: 60000 });
    const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? page.mainFrame();
    await until(() => room().evaluate(() => window.__bitportalTest?.state?.ready === true), 60000);
    const you = () => room().evaluate(() => { const s = window.__bitportalTest.controls.view().sections.find((x) => x.id === "you"); return { note: s?.note ?? "", rows: (s?.items ?? []).map((i) => i.id ?? i.label) }; });
    let y0 = null;
    if (known) {
      const got = await until(async () => { const y = await you(); return y.rows.includes("identity-allow") ? y : null; }, 20000);
      const y = got ?? (await you());
      check("known: You's first row is Allow BitPortal, one more press", y.rows.includes("identity-allow"), y);
      check("known: You says they are signed in and known here", /known here/.test(y.note), y.note);
      check("known: no guest is made beside them", !/You are .* here\. Signing in to an account of your own/.test(y.note), y.note);
    } else {
      await page.waitForTimeout(6000);
      const y = await you();
      y0 = y.rows;
      check(`${tag}: no Allow row`, !y.rows.includes("identity-allow"), y);
      check(`${tag}: You doesn't say they are known`, !/known here/.test(y.note), y.note);
    }
    if (tag === "guest") check("guest: You offers Sign in, and to secure this account", ["identity", "identity-secure"].every((id) => (y0 ?? []).includes(id)), y0);
    check(`${tag}: no page error`, errors.length === 0, errors);
    check(`${tag}: read once, not over and over`, (await page.evaluate(() => performance.getEntriesByType("navigation").length)) <= 1);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify(results, null, 1));
console.log(`\n${Object.keys(results).length - fail.length} of ${Object.keys(results).length} checks passed`);
process.exit(fail.length ? 1 : 0);
