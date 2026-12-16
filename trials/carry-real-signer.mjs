// LIVE: run on the ThinkPad only, not the desktop runner (it refuses public hosts). Sealed but for one host, the
// sign-in address the instance names (src/shared/instance.ts, `signer`: bitlogin.network since 2026-12-16), which it
// reaches live; every other name fails to resolve and every other address is refused
// by its routes.
//
// The move's hand-over with BitLogin's real signer (the sign-in address's own, live), not a stand-in. A framed sign-in
// address keeps its storage apart by the top site, so its guest at the old portal is not the new portal's until carried: a guest made at the old address is the same guest at the new one (docs/plans/move-to-bitportal-network.md, "The carry"; BitLogin's guest
// carry, its PR 105, released 31ed501). At a desk and on an upright phone:
//   0. this Chrome keeps a framed site's storage apart by the top site, as browsers do (Playwright turns that off by
//      default; here it is on again), so the new address starts with no guest of its own;
//   1. BitLogin makes a guest at the old address;
//   2. by the old address, the visitor arrives at the new one in Cyberspace, by BitPortal's /carry/;
//   3. at the new address BitLogin's guest is the same key, and the old address still has it;
//   4. no page errors.
// What is real: this checkout's build (served at both addresses with the switch on), BitLogin's signer and client as
// the sign-in address serves them, the browser's storage kept by site. Made up: the relays (nothing but the starter set,
// and no event kept), and a probe page the trial serves to ask BitLogin's client for the family's guest.
//
//   BITPORTAL_MOVED_TO=https://bitportal.network npm run build && npm run trial -- trials/carry-real-signer.mjs
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { CARRY_CSP, CARRY_HTML, carryScript } from "../vendor/nswp/nswp-core.js";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const OLD = "https://portal.bitblocks.network";
const NEW = "https://bitportal.network";
// The sign-in address the instance names, read as the build reads it.
const SIGN_IN = new URL(/^\s*signer:\s*"(https:\/\/[^"]+)"/m.exec(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "..", "src/shared/instance.ts"), "utf8"))[1]).origin;
const STAND_IN = "https://partition-probe.example";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "carry", "index.html"))) throw new Error("Build first: BITPORTAL_MOVED_TO=https://bitportal.network npm run build");
// The switch is set when the site is built, where `movedTo` (src/shared/moved.ts) tests it: a plain build tests "" there.
const builtWith = [join(DIST, "carry", "main.js"), ...readdirSync(join(DIST, "chunks")).map((f) => join(DIST, "chunks", f))].some((f) => readFileSync(f, "utf8").includes(`.test("${NEW}")`));
if (!builtWith) throw new Error("This build has no switch: BITPORTAL_MOVED_TO=https://bitportal.network npm run build");
const portal = servedFrom(DIST);
// Our worlds at both names, each with the kit's own carry, as the switch builds them: the first carry goes through them
// after BitPortal's own (trials/carry.mjs holds that part).
const CHAINED = ["tour", "gallery", "grove", "arcade", "observatory", "workshop", "library", "cathedral"];
const ON_THEIR_OWN = ["playground", "starter"];
const worldNew = (n) => `https://${n}.bitportal.network`;
const worldOld = (n) => `https://${n}.bitblocks.network`;
const carryJs = Object.fromEntries([...CHAINED, ...ON_THEIR_OWN].map((n) => [n, carryScript({ to: worldNew(n), from: [worldOld(n)], chain: CHAINED.includes(n) ? Object.fromEntries(CHAINED.map((m) => [m, worldNew(m)])) : {}, home: [NEW] })]));
const worldOf = (origin) => [...CHAINED, ...ON_THEIR_OWN].find((n) => origin === worldNew(n) || origin === worldOld(n)) ?? null;

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

// Playwright starts Chrome with its own list of features turned off, storage partitioning among them (its issue
// 32230). The same list, less that one: a framed site's storage is then kept by the top site, as in any browser.
const bundle = readFileSync(`${NSWP}/node_modules/playwright-core/lib/coreBundle.js`, "utf8");
const listed = /disabledFeatures = \[([\s\S]*?)\];/.exec(bundle)?.[1] ?? "";
const disabled = [...listed.matchAll(/"([A-Za-z0-9]+)"/g)].map((m) => m[1]);
if (!disabled.includes("ThirdPartyStoragePartitioning")) throw new Error("Playwright's list of features it turns off wasn't found as expected");
const browser = await pw.chromium.launch({
  channel: "chrome",
  headless: true,
  ignoreDefaultArgs: [`--disable-features=${disabled.join(",")}`],
  // Sealed but for BitLogin's live signer, the one host let through (the orchestrator, 2026-12-11), with the seal's own
  // feature in this list: Chrome keeps only one --disable-features. The routes still fail anything else.
  args: [...SEALED(new URL(SIGN_IN).hostname).filter((a) => !a.startsWith("--disable-features=")), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", `--disable-features=${[...disabled.filter((f) => f !== "ThirdPartyStoragePartitioning"), "WebRtcHideLocalIpsWithMdns"].join(",")}`],
});

/** A page of the trial's own at an address: BitLogin's client there, asked for the family's guest, as BitPortal asks. */
const probePage = (origin) => `<!doctype html><meta charset="utf-8"><title>probe</title><body><script type="module">
  const { createBitLoginClient } = await import("/vendor/bitlogin/bitlogin-client.js");
  const family = "https://*." + new URL(${JSON.stringify(origin)}).hostname.split(".").slice(-2).join(".");
  window.guest = async () => {
    const c = createBitLoginClient({ at: ${JSON.stringify(SIGN_IN)}, permissions: { name: "BitPortal", sign: [1, 30004, 30078, 37300, 37305], appData: ["bitportal/"], read: [30078] }, family, guest: true });
    await c.ready().catch(() => {});
    const end = Date.now() + 25000;
    while (Date.now() < end) { const s = c.state(); if (s.guest && s.pubkey) return s.pubkey; await new Promise((r) => setTimeout(r, 300)); }
    return null;
  };
  /** A third party's storage, framed here: what it keeps, and what it keeps from now. */
  window.thirdParty = (set) => new Promise((done) => {
    const f = document.createElement("iframe"); f.src = ${JSON.stringify(`${STAND_IN}/`)} + "#" + (set ?? "");
    addEventListener("message", (e) => { if (e.source === f.contentWindow) done(e.data); });
    document.body.append(f);
  });
  window.ready = true;
</script>`;
const thirdPartyPage = `<!doctype html><script>const was = localStorage.getItem("x"); const set = location.hash.slice(1); if (set) localStorage.setItem("x", set); parent.postMessage(was, "*");</script>`;

try {
  for (const [device, options] of [
    ["desk", { viewport: { width: 1280, height: 800 } }],
    ["upright phone", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }],
  ]) {
    const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
    await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""])); }));
    const elsewhere = new Set();
    await ctx.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
      // BitLogin's own site, live: its signer and its client's files, as it serves them.
      if (url.origin === SIGN_IN) return route.continue();
      const world = worldOf(url.origin);
      if (world && url.pathname === "/carry/") return route.fulfill({ status: 200, contentType: "text/html", headers: { "content-security-policy": CARRY_CSP }, body: CARRY_HTML });
      if (world && url.pathname === "/carry/carry.js") return route.fulfill({ status: 200, contentType: "text/javascript", body: carryJs[world] });
      if (world) return route.fulfill({ status: 200, contentType: "text/html", body: `<!doctype html><title>${world}</title>` });
      if (url.origin === STAND_IN) return route.fulfill({ status: 200, contentType: "text/html", body: thirdPartyPage });
      if ((url.origin === OLD || url.origin === NEW) && url.pathname === "/__probe/") return route.fulfill({ status: 200, contentType: "text/html", body: probePage(url.origin) });
      if (url.origin !== OLD && url.origin !== NEW) {
        elsewhere.add(url.origin);
        return route.abort();
      }
      return portal(route, url.pathname);
    });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
    const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(250); } };
    const at = async (origin, fn, a) => {
      await page.goto(`${origin}/__probe/`);
      await until(() => page.evaluate(() => window.ready === true), 10000);
      return page.evaluate(fn, a);
    };

    // 0. Storage kept by the top site.
    await at(OLD, () => window.thirdParty("kept-under-old"));
    const fromNew = await at(NEW, () => window.thirdParty());
    check(`${device} 0. a framed site's storage is kept apart by the top site, as browsers keep it`, fromNew === null, { fromNew });

    // 1. A guest at the old address, made by BitLogin.
    const oldGuest = await at(OLD, () => window.guest());
    check(`${device} 1. BitLogin makes a guest at the old address`, typeof oldGuest === "string" && /^[0-9a-f]{64}$/.test(oldGuest), { oldGuest });

    // 2. By the old address.
    await page.goto(`${OLD}/walk/cyberspace/`, { timeout: 120000 });
    const inside = await until(() => page.frames().find((f) => { try { return new URL(f.url()).origin === NEW && new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } })?.evaluate(() => window.__bitportalTest?.cyberspace?.()?.inside === true), 120000);
    const arrived = new URL(page.url());
    check(`${device} 2. by the old address, they arrive at the new one, in Cyberspace`, arrived.origin === NEW && arrived.pathname === "/shell/" && !!inside, { at: arrived.href, inside: !!inside });

    // 3. The same guest.
    const newGuest = await at(NEW, () => window.guest());
    const stillOld = await at(OLD, () => window.guest());
    seen[device] = { oldGuest, newGuest, stillOld, elsewhere: [...elsewhere] };
    check(`${device} 3. at the new address BitLogin's guest is the same key, and the old address still has it`, !!oldGuest && newGuest === oldGuest && stillOld === oldGuest, seen[device]);
    check(`${device} 4. no page errors`, errors.length === 0, errors);
    await ctx.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
