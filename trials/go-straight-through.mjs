// Doors straight through in a browser that takes doors itself (src/go/through.ts; NSWP docs/backlog/doors-straight-through.md).
// A door known only by its Nostr address comes from BitBrowser to `/go/` to be found. Come from a headset, `/go/` finds
// it and, if it is clean, hands it to BitBrowser's `navigate` once the session BitBrowser grants is taken: no chamber.
//   - a clean door, granted: the session is taken at /go/, then navigate is handed the world's own address, from a
//     headset, saying "Finding <title>…" meanwhile;
//   - no grant: navigate is never called; the session is asked for once at /go/ on the arrival alone (the Airlock's
//     fragment says `immersive`: kit 0.159.3), held for the chamber;
//   - a door with a warning (its site has no manifest): navigate is never called;
//   - BitBrowser answers no: back to the page they came from.
//
// What is real: this checkout's build (trials/served.mjs), a real Chrome, /go/'s own code. Made up: BitBrowser
// (`window.nswp`, recording what it is handed), the headset (`navigator.xr`, granting or not), the relays (nothing to
// say: the starter set is bundled), the world's site and its manifest.
//
//   npm run build && npm run trial -- trials/go-straight-through.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "go", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const STARTER = JSON.parse(readFileSync(join(HERE, "..", "src", "starter", "starter-set.json"), "utf8"));
const tag = (e, k) => e.tags.find((t) => t[0] === k)?.[1];
/** The starter set's worlds, by their site: what each site's own manifest says of its publisher. */
const worldsAt = (origin) => STARTER.worlds.filter((e) => { try { return new URL(tag(e, "r")).origin === origin; } catch { return false; } });
/** A door to try: one of BitBlocks' worlds, made for a headset. */
const TRY = ["tour", "nswp-reference-world-b", "nswp-reference-world-a", "observatory", "library", "workshop"];

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("go-straight-through: over eight minutes, stopped");
  process.exit(2);
}, 8 * 60 * 1000).unref();

const core = await import(join(HERE, "..", "vendor", "nswp", "nswp-core.js"));
const world = TRY.map((d) => STARTER.worlds.find((e) => tag(e, "d") === d)).find(Boolean);
const address = new URL(tag(world, "r")).href;
const naddr = core.encodeNaddr({ kind: world.kind, pubkey: world.pubkey, identifier: tag(world, "d"), relays: [] });
const FROM = `${new URL(address).origin}/a-door-here/`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
/** One crossing from a world's door in a headset, in the made-up BitBrowser: what it was handed, and what the headset was asked. */
const cross = async ({ grant = true, answer, manifest = true, url = address, noted = true, screen }) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: screen ?? { width: 1280, height: 800 } });
  const log = [];
  const t0 = Date.now();
  await ctx.exposeFunction("__trialSaw", (what) => void log.push({ what, ms: Date.now() - t0 }));
  // A visitor who has seen the kit's note on their first door's card (`doorsNoted`): every door after it goes straight
  // through. A first-time visitor (noted: false) is shown the card, with its note, once.
  if (noted) await ctx.addInitScript(() => { if (location.origin === "https://portal.bitblocks.network" && !localStorage.getItem("bitportal:settings")) localStorage.setItem("bitportal:settings", JSON.stringify({ doors: "through", doorsNoted: true })); });
  await ctx.addInitScript(({ grant, answer }) => {
    window.nswp = {
      can: (name) => name === "navigate",
      navigate: (dest, carried) => {
        window.__trialSaw(`navigate ${JSON.stringify({ dest, carried: { immersive: carried?.immersive } })}`);
        return answer === undefined ? undefined : Promise.resolve(answer);
      },
    };
    const xr = new EventTarget();
    xr.isSessionSupported = async () => true;
    xr.requestSession = async (mode) => {
      window.__trialSaw(`session ${mode} at ${location.pathname}`);
      return { end: async () => {}, addEventListener() {}, removeEventListener() {}, requestReferenceSpace: async () => ({}), updateRenderState() {}, renderState: {}, inputSources: [], requestAnimationFrame() {} };
    };
    Object.defineProperty(navigator, "xr", { value: xr, configurable: true });
    // Granted as a browser grants it: to the page it carried, once that page has loaded.
    if (grant && location.pathname.startsWith("/go/")) addEventListener("load", () => setTimeout(() => xr.dispatchEvent(new Event("sessiongranted")), 50));
    // What the page says while it finds the door, each time it changes, from the start.
    if (location.pathname.startsWith("/go/")) {
      let said = "";
      new MutationObserver(() => {
        const now = document.getElementById("checking-text")?.textContent ?? "";
        if (now && now !== said) window.__trialSaw(`says ${(said = now)}`);
      }).observe(document, { subtree: true, characterData: true, childList: true });
    }
  }, { grant, answer });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  let allowManifest;
  const waiting = new Promise(resolve => { allowManifest = resolve; });
  await ctx.route("**/*", async (route) => {
    const req = route.request();
    const u = new URL(req.url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === ICE_FROM) return iceStandIn(route);
    const worlds = worldsAt(u.origin);
    if (worlds.length && u.pathname === "/.well-known/nswp.json") {
      if (screen) await waiting;
      if (!manifest) return route.fulfill({ status: 404, body: "" });
      const publishers = {};
      for (const e of worlds) (publishers[e.pubkey] ??= { worlds: [] }).worlds.push(tag(e, "d"));
      const m = { schema: "nswp/manifest/0.3", listing: "allow", publishers, worlds: Object.fromEntries(worlds.map((e) => [tag(e, "d"), { entry: { url: tag(e, "r"), modes: ["inline-3d", "immersive-vr"] }, entry_points: [], capabilities: [] }])), relays: [] };
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(m) });
    }
    if (worlds.length && req.resourceType() === "document") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in world</title><h1>A stand-in world</h1>" });
    if (worlds.length) return route.fulfill({ status: 404, body: "" });
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  // From a world's page, as a door there sends them: so "back" has somewhere to go.
  await page.goto(FROM, { timeout: 60000 });
  await page.goto(core.buildAirlockUrl(`${PORTAL}/go/`, { naddr, url }, { immersive: !screen }), { timeout: 60000 });
  if (screen) {
    try {
      await page.locator("#hold").waitFor({ state: "visible", timeout: 10000 });
      const field = await page.evaluate(() => {
        const bounds = document.querySelector(".transit-field")?.getBoundingClientRect();
        const box = document.querySelector("#checking").getBoundingClientRect();
        return bounds?.width === innerWidth && bounds.height === innerHeight &&
          document.querySelectorAll(".transit-field path").length === 3 &&
          document.querySelector(".top").getClientRects().length === 0 &&
          Math.abs(box.y + box.height / 2 - innerHeight / 2) < 2 &&
          document.documentElement.scrollWidth === innerWidth;
      });
      check(`flat ${screen.width}: tunnel surrounds the centered check before the destination answers`, field);
      if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, "checking-" + screen.width + ".png") });
      await page.locator("#hold").click();
    } finally {
      allowManifest();
    }
    await page.locator("#main .card:visible .host").first().waitFor({ timeout: 20000 });
    const actual = await page.locator("#main .card:visible .host").first().textContent();
    check(`flat ${screen.width}: Stop keeps the real host and a decision in the tunnel`, actual === new URL(address).host &&
      await page.locator(".transit-field").isVisible() && await page.locator("#main .card:visible button").count() > 0 &&
      !log.some(entry => entry.what.startsWith("navigate")) && !errors.length, { actual, errors });
    if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, "prompt-" + screen.width + ".png") });
    await ctx.close();
    return;
  }
  const end = Date.now() + 12000;
  while (Date.now() < end && !log.some((l) => l.what.startsWith("navigate")) && !page.url().startsWith(FROM)) await page.waitForTimeout(200);
  if (answer === false) await page.waitForURL((u) => u.href.startsWith(FROM), { timeout: 8000 }).catch(() => {});
  else await page.waitForTimeout(answer === undefined && log.some((l) => l.what.startsWith("navigate")) ? 300 : 0);
  const at = page.url();
  await ctx.close();
  return { log, at, errors };
};
const handed = (r) => r.log.filter((l) => l.what.startsWith("navigate ")).map((l) => JSON.parse(l.what.slice(9)));

try {
  for (const screen of [{ width: 1060, height: 720 }, { width: 390, height: 844 }]) await cross({ screen });
  const clean = await cross({});
  const n = handed(clean);
  const sessionAt = clean.log.findIndex((l) => l.what === "session immersive-vr at /go/");
  const navAt = clean.log.findIndex((l) => l.what.startsWith("navigate"));
  check("a clean door, granted: the session is taken at /go/ first, then BitBrowser is handed it", sessionAt >= 0 && navAt > sessionAt, clean.log);
  // The kit asks at the grant first thing (arriveImmersive, go/arrive.ts), and that session is the one passed on.
  check("the headset is asked for a session once at /go/, never twice", clean.log.filter((l) => l.what === "session immersive-vr at /go/").length === 1, clean.log);
  check("handed once: the world's own address, from a headset", n.length === 1 && n[0].dest.url === address && n[0].carried.immersive === true, n);
  check(`saying "Finding ${tag(world, "title")}…" while it is found`, clean.log.some((l) => l.what === `says Finding ${tag(world, "title")}…`), clean.log);
  check("and no page errors", clean.errors.length === 0, clean.errors);

  const first = await cross({ noted: false });
  check("a first-time visitor's first door: the card, with the kit's note, never handed to BitBrowser", handed(first).length === 0 && first.log.some((l) => l.what === "says Checking destination…"), first.log);

  const noGrant = await cross({ grant: false });
  check("no grant: BitBrowser is never handed it", handed(noGrant).length === 0, noGrant.log);
  // Asked on the arrival alone (kit 0.159.3, `immersive`): BitBrowser grants that first ask with no press, and the kit
  // holds it for the chamber. Once, and never again for the grant that never comes.
  check("no grant: the session is asked for once at /go/, on the arrival alone", noGrant.log.filter((l) => l.what === "session immersive-vr at /go/").length === 1, noGrant.log);

  const warned = await cross({ manifest: false });
  check("a door with a warning (no manifest at its site): BitBrowser is never handed it", handed(warned).length === 0, warned.log);

  const stayed = await cross({ answer: false });
  check("BitBrowser answers no: handed once, then back to the page they came from", handed(stayed).length === 1 && stayed.at.startsWith(FROM), { at: stayed.at, log: stayed.log });
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
