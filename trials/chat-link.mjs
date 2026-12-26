// A link someone wrote in the room's chat, pressed at a desk (kit 0.148.0's `controls.chat.onFollow`; protocol/02-doors.md,
// "Doors straight through"). Someone else chose that door, so it goes through the visitor's own Airlock with `ask=1`:
//   - the room says its chat's links can be followed, and draws the link;
//   - pressed (a real mouse press), it goes to /go/ with ask=1;
//   - /go/ hears it, and shows the whole card, though this visitor goes straight through doors that check out.
// (A door given by its address alone, as a link is, has no announcement to prove its publisher against, so it shows
// the card anyway today; the rule for `ask` itself is test/crossing.test.ts and test/vr-airlock.test.ts.)
//
// What is real: this checkout's build (trials/served.mjs), the kit, a real Chrome, the press. Made up: the relays,
// the world's site (its manifest, from the starter set), and the other member who wrote the line.
//
//   npm run build && npm run trial -- trials/chat-link.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = process.env.AIRLOCK_VR_DIST ?? join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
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
  console.error("chat-link: over eight minutes, stopped: something waited with no end");
  process.exit(2);
}, 8 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  // BitBrowser, stood in: it puts `window.nswp` in every page. Its own Airlock (`navigate`) is never to be used by a
  // door the chamber cleared: a call is kept, and is a failure.
  await ctx.addInitScript(() => {
    window.nswp = { navigate: (to) => { (window.__navigated ??= []).push(String(to)); } };
  });
  // A visitor who goes straight through doors that check out, and has seen the note: so the card at /go/ is there only
  // because someone else chose the door.
  await ctx.addInitScript(() => { try { if (location.origin === "https://portal.bitblocks.network" && !localStorage.getItem("bitportal:settings")) localStorage.setItem("bitportal:settings", JSON.stringify({ doors: "through", doorsNoted: true })); } catch {} });
  // A visitor who saved these doors, so they stand on the room's walls (as trials/every-door-alike.mjs has them).
  const saved = STARTER.worlds.filter((e) => TRY.includes(tag(e, "d"))).map((event, slot) => ({ id: `${event.kind}:${event.pubkey}:${tag(event, "d")}`, event, savedAt: 1, slot }));
  await ctx.addInitScript((saved) => { try { if (location.origin === "https://portal.bitblocks.network" && !localStorage.getItem("bitportal:saved")) localStorage.setItem("bitportal:saved", saved); } catch {} }, JSON.stringify(saved));
  // How the room stands at the moment it moves (its test aid's `state.moved`, set just before the page is moved):
  // presenting still, or not, where to, and what the chamber's card shows. Said by the page itself as it happens.
  const reports = [];
  await ctx.exposeFunction("__trialSaw", (r) => void reports.push(r));
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    if (m[0] === "EVENT") return ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
  }));
  /** Every page of the Airlock asked for, every world page asked for, and the world's answer held until let go. */
  const goAsked = [];
  const worldAsked = [];
  await ctx.route("**/*", async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL) {
      if (url.pathname.startsWith("/go/") && req.resourceType() === "document") goAsked.push(url.href);
      return portal(route, url.pathname);
    }
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    const worlds = worldsAt(url.origin);
    if (worlds.length && url.pathname === "/.well-known/nswp.json") {
      const publishers = {};
      for (const e of worlds) (publishers[e.pubkey] ??= { worlds: [] }).worlds.push(tag(e, "d"));
      const manifest = { schema: "nswp/manifest/0.3", listing: "allow", publishers, worlds: Object.fromEntries(worlds.map((e) => [tag(e, "d"), { entry: { url: tag(e, "r"), modes: ["inline-3d", "immersive-vr"] }, entry_points: [], capabilities: [] }])), relays: [] };
      return route.fulfill({ status: 200, contentType: "application/json", headers: { "access-control-allow-origin": "*" }, body: JSON.stringify(manifest) });
    }
    if (worlds.length && req.resourceType() === "document") {
      worldAsked.push({ url: req.url(), top: req.frame() === req.frame().page().mainFrame() });
      return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in world</title><h1>A stand-in world</h1>" });
    }
    if (worlds.length) return route.fulfill({ status: 404, body: "" });
    return route.abort();
  });

  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  const ev = (fn, a) => page.evaluate(fn, a);
  const world = TRY.map((d) => STARTER.worlds.find((e) => tag(e, "d") === d)).find(Boolean);
  const address = tag(world, "r");

  await page.goto(`${PORTAL}/walk/`, { timeout: 120000 });
  check("the room, at a desk", !!(await until(() => ev(() => window.__bitportalTest?.state?.ready === true), 90000)));
  // The room is joined by itself, and joining it gives the menu its chat, empty: a line put there sooner is gone with
  // it, and "Chat" pressed sooner does nothing. Nobody's line can come before that, so the trial waits for it too.
  const chatNow = () => ev(() => { const c = window.__bitportalTest.controls.chat.view(); return { ready: c.ready, title: c.title, lines: c.lines.map((l) => l.text) }; });
  check("the room is joined, and its own chat is there", !!(await until(async () => (await chatNow()).ready, 60000)), await chatNow().catch(() => null));
  // Someone else in the room writes a link, in the room's own chat: a stand-in for a member (nobody else is here).
  await ev((text) => window.__bitportalTest.controls.chat.add({ who: "Alex", text }), `Come and see ${address} with me`);
  check("the room says links in its chat can be followed", await ev(() => window.__bitportalTest.controls.chat.view().follows === true));
  // The link, where the menu draws it: found in the HUD's own page, and pressed at its middle by the mouse.
  const findLink = () => ev((href) => {
    const all = [];
    const walk = (root) => { for (const e of root.querySelectorAll("*")) { all.push(e); if (e.shadowRoot) walk(e.shadowRoot); } };
    walk(document);
    const hit = all.find((e) => (e.tagName === "A" || e.tagName === "BUTTON" || e.getAttribute("role") === "link") && (e.textContent ?? "").includes(href.replace(/\/$/, "")) && e.getClientRects().length > 0);
    if (!hit) return null;
    // Its first row: the middle of a link that runs over two rows can be beside its words.
    const r = hit.getClientRects()[0];
    return { x: r.left + r.width / 2, y: r.top + r.height / 2, tag: hit.tagName };
  }, address);
  // The chat, opened as a visitor opens it: its mark on the bar ("Chat: 1 new"), pressed.
  const opener = page.getByRole("button", { name: /^Chat: 1 new/ }).first();
  let opened = false;
  if (await until(() => opener.isVisible(), 10000)) {
    const b = await opener.boundingBox();
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    opened = true;
    await wait(800);
  }
  check("the chat, opened by its mark on the bar", opened);
  /** Where the link is, if it is the thing under the mouse there: a press on it lands on it. */
  const reachable = async () => {
    const got = await findLink();
    if (!got) return null;
    const under = await ev(([x, y]) => { let e = document.elementFromPoint(x, y); while (e?.shadowRoot) { const inner = e.shadowRoot.elementFromPoint(x, y); if (!inner || inner === e) break; e = inner; } return e?.tagName ?? null; }, [got.x, got.y]);
    return under === "A" ? got : null;
  };
  const at = await until(() => reachable(), 8000);
  check("the link someone wrote is drawn in the chat, to press", !!at, { at, drawn: await findLink(), chat: await chatNow().catch(() => null) });
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, "chat-link.png") });
  if (at) await page.mouse.click(at.x, at.y);
  // The fragment is the page's own, never sent in a request: read from where the page is.
  const went = await until(() => { const u = page.url(); return u.includes("/go/") && /[#&]ask=1(&|$)/.test(u) ? u : null; }, 20000);
  check("pressed: the visitor's own Airlock, told someone else chose this door (ask=1)", !!went, { now: page.url(), goAsked });
  const crossingIs = await until(() => page.evaluate(() => document.body?.dataset.crossing ?? null).catch(() => null), 30000);
  await wait(3000);
  const chosenFor = await page.evaluate(() => document.body?.dataset.chosenFor ?? null).catch(() => null);
  check("and /go/ heard someone else chose it, and shows the whole card, though this visitor goes straight through doors that check out", crossingIs === "ask" && chosenFor === "1" && worldAsked.length === 0, { crossingIs, chosenFor, worldAsked });
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
