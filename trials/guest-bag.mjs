// A fresh guest's bag, in the portal's own room inside the page that keeps the screen (/shell/), tried with real
// presses: from the menu closed to the dart blaster in hand.
//
// The fault this is for (the owner, live, 2026-11-30): a new guest's bag was never made. BitLogin signs a guest's bag
// with no press (its docs/guest-accounts.md G4), and marks it as it marks what it signs for a world, with
// `["nswp:world", <site>]`; the room took only the mark it gets for an application, `bitlogin:site`, and so refused
// the signature: "It couldn't be signed. No bag was started." Then "Put Dart blaster in my bag" found no bag.
//
//   - BitLogin stands in here as it answered on the live site: a guest of the family, unlocked, at once; asked to
//     sign, it signs with the guest's key and adds `["nswp:world", "https://portal.bitblocks.network"]`.
//   - Until the guest's key has come (late, here), the Bag says it is looking, and never that no bag is kept.
//   - The room starts the guest's bag with the starter items, by itself, and says so.
//   - Menu, Bag, Dart blaster (one press), and the press that lets its script run: in hand. Close: still in hand.
//
// What is real: this checkout's build of the site (the room in /shell/), the kit in it, a real Chrome, the dart
// blaster's own signed description and files from the kit's repository. Made up: BitLogin's signer page (a stand-in,
// signing with a key this script makes and forgets), and the relays (this script: it keeps what is sent to it and
// answers with it). Nothing reaches the network. No password anywhere.
//
//   npm run build && npm run trial -- trials/guest-bag.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, TYPES, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);

const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = SIGN_IN_ORIGIN;
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
// Served with the headers the live site sends (trials/served.mjs).
const portal = servedFrom(DIST);

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`);
};

// The guest: a key made here and gone with this script.
const key = crypto.getRandomValues(new Uint8Array(32));
const GUEST = core.getPublicKey(key);
// The starter items' own signed descriptions, and the dart blaster's coordinate.
const ITEMS = ["dart-blaster", "brass-lantern", "lantern-seedling", "old-book", "tin-mug", "paper-pinwheel"].map((n) => JSON.parse(readFileSync(join(NSWP, "sites", "items", `${n}.event.json`), "utf8")));
const BLASTER = ITEMS[0];
const COORD = `${BLASTER.kind}:${BLASTER.pubkey}:dart-blaster`;

/** BitLogin's signer page, stood in: this browser's family guest, at once, as the live one answered. */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const GUEST = ${JSON.stringify(GUEST)};
let wanted = false;
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
const state = (id, more) => wanted
  ? { t: "state", ...(id ? { id } : {}), unlocked: true, pubkey: GUEST, until: Math.floor(Date.now() / 1000) + 86400, remembered: false, guest: true, offers: ["follows", "messages"], ...more }
  : { t: "state", ...(id ? { id } : {}), unlocked: false, offers: ["follows", "messages"] };
addEventListener("message", async (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  if (d.t === "state") return say(state(d.id));
  if (d.t === "want") {
    // The guest's key comes a while after the room is up, as it can on a slow line: the Bag waits for it.
    if (d.guest) { await new Promise((r) => setTimeout(r, 1500)); wanted = true; return say(state(d.id, { familyTaken: true, guestTaken: true })); }
    return say(state(d.id, { taken: true }));
  }
  if (d.t === "sign" && wanted && d.event && d.event.kind === 37308) {
    // As BitLogin signs a guest's bag: with no press, and marked as for a world, naming the site that asked.
    const event = await window.__guestSign({ ...d.event, tags: [...d.event.tags, ["nswp:world", SITE]] });
    window.__signed(event);
    return say({ t: "signed", id: d.id, event });
  }
  say({ t: "refused", id: d.id });
});
say({ t: "ready" });
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  const signed = [];
  await ctx.exposeFunction("__guestSign", (t) => core.finalizeEvent({ kind: t.kind, created_at: t.created_at, tags: t.tags, content: t.content }, key));
  await ctx.exposeFunction("__signed", (e) => void signed.push(e));
  // The relays: this script. What is sent is kept, and given to whoever asks for it; the starter items are known.
  const kept = new Map();
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") {
        const e = m[1];
        if (core.verifyEvent(e)) { const d = e.tags.find((t) => t[0] === "d")?.[1] ?? e.id; const at = `${e.kind}:${e.pubkey}:${d}`; if (!kept.has(at) || kept.get(at).created_at <= e.created_at) kept.set(at, e); }
        return ws.send(JSON.stringify(["OK", e?.id, true, ""]));
      }
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2)) {
        for (const e of [...ITEMS, ...kept.values()]) {
          if (f.kinds && !f.kinds.includes(e.kind)) continue;
          if (f.authors && !f.authors.includes(e.pubkey)) continue;
          if (f["#d"] && !f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1])) continue;
          if (f.ids && !f.ids.includes(e.id)) continue;
          ws.send(JSON.stringify(["EVENT", m[1], e]));
        }
      }
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  const elsewhere = new Set();
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN) {
      if (url.pathname === "/signer/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: signerPage });
      return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: "<!doctype html><title>stand-in BitLogin page</title>" });
    }
    // The items' files, from the kit's repository, standing in for the file host their descriptions name.
    if (url.origin === "https://grove.bitblocks.network" && url.pathname.startsWith("/items/")) {
      const on = join(NSWP, "sites", "items", "models", url.pathname.slice("/items/".length).replace(/[^0-9a-f.a-z]/g, ""));
      return existsSync(on) ? route.fulfill({ status: 200, contentType: TYPES[extname(on)] ?? "application/octet-stream", headers: { "access-control-allow-origin": "*" }, body: readFileSync(on) }) : route.fulfill({ status: 404, headers: { "access-control-allow-origin": "*" }, body: "" });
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
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  await page.goto(`${PORTAL}/shell/`, { timeout: 60000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  // And what the Bag says of itself, read as it changes: the bag can be there before the room is ready.
  // Listened to as soon as the room's controls are there, not once it is ready: the room may start the guest's bag
  // and say so before it is (with the rooms' connection service answered at once, it does).
  await until(() => room()?.evaluate(() => { const c = window.__bitportalTest?.controls; if (!c?.onSay) return false; if (!window.__said) { window.__said = []; c.onSay((t) => window.__said.push(t)); window.__notes = []; setInterval(() => { const n = c.view().sections.find((s) => s.id === "bag")?.note ?? ""; if (n && window.__notes.at(-1)?.note !== n) window.__notes.push({ note: n, ready: window.__bitportalTest?.state?.ready === true }); }, 50); } return true; }), 90000);
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);

  const saidNow = () => room().evaluate(() => window.__said.slice());
  check("the room is inside the page that keeps the screen", new URL(page.url()).pathname.startsWith("/shell/"), page.url());
  // The room is under the content rules the live site sends (trials/served.mjs): a model's own pictures, read from
  // a blob: address as three's loader does in Chromium, are let through, and an address no rule names is refused.
  const reads = await room().evaluate(async () => {
    const tryFetch = (u) => fetch(u).then(() => "read", () => "refused");
    const blob = URL.createObjectURL(new Blob(["x"]));
    return { blob: await tryFetch(blob), data: await tryFetch("data:text/plain,x") };
  });
  check("the room is under its live rules: a model's pictures from blob: are read, and data: is refused", reads.blob === "read" && reads.data === "refused", reads);

  // ---- The guest's bag, started by the room, unasked.
  const started = await until(async () => (await saidNow()).find((t) => /^Your bag is started/.test(t)), 30000);
  check("the room starts a new guest's bag with the starter item, the dart blaster alone, and says so", started === "Your bag is started, with 1 thing in it. Anyone can see what is in it.", { said: await saidNow(), signed: signed.length });
  check("nothing says it couldn't be signed", !(await saidNow()).some((t) => /couldn't be signed/.test(t)), await saidNow());
  const notes = await room().evaluate(() => window.__notes.slice());
  check("while the guest's key is on its way, the Bag says it is looking, never that no bag is kept", notes.some((n) => n.note === "Looking for your bag.") && !notes.some((n) => /^No bag is kept|^Sign in to keep a bag/.test(n.note)), notes);
  const bag = [...kept.values()].find((e) => e.kind === core.BAG_KIND && e.pubkey === GUEST);
  check("the bag reached the relays as BitLogin signed it, marked for this site", !!bag && bag.tags.some((t) => t[0] === "nswp:world" && t[1] === PORTAL) && bag.tags.some((t) => t[0] === "a" && t[1] === COORD), bag ? bag.tags : null);

  // ---- From the menu closed: Menu, Bag, Dart blaster (one press), its script let run. Every press is the mouse at a place on the screen.
  const hud = page.locator(".shell-menu");
  const press = async (locator) => {
    await locator.first().waitFor({ state: "visible", timeout: 40000 });
    // Pressed only where its middle is on it, and once it stands still (as the shell-bag trial does).
    let seen = null;
    let was = "";
    for (let n = 0; n < 30; n++) {
      seen = await locator.first().evaluate((el) => {
        const r = el.getBoundingClientRect();
        const [x, y] = [r.x + r.width / 2, r.y + r.height / 2];
        let at = document.elementFromPoint(x, y);
        while (at?.shadowRoot) { const inner = at.shadowRoot.elementFromPoint(x, y); if (!inner || inner === at) break; at = inner; }
        return { x, y, placed: el.isConnected && r.width > 0 && r.height > 0, on: !!at && (at === el || el.contains(at) || at.contains(el)) };
      }).catch(() => null);
      const now = seen ? `${Math.round(seen.x)},${Math.round(seen.y)}` : "";
      if (seen?.placed && seen.on && now === was) break;
      was = now;
      await wait(150);
    }
    if (!seen?.placed || !seen.on) throw new Error(`nowhere to press ${locator}`);
    await page.mouse.click(seen.x, seen.y);
    await wait(400);
  };
  const sheetOpen = () => hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
  const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
  check("the menu is closed to begin with", !(await sheetOpen()), null);
  for (let n = 0; n < 3 && !(await sheetOpen()); n++) { await press(hud.getByRole("button", { name: /^Menu/ })); await until(sheetOpen, 12000); }
  check("Menu opens the sheet", await sheetOpen(), null);
  // To the Bag tab by its own arrows, from the chosen tab (as the shell-menu trial goes).
  await press(hud.locator('[role="tab"][aria-selected="true"]:visible'));
  for (let n = 0; n < 24 && (await chosen()) !== "Bag"; n++) { const was = await chosen(); await page.keyboard.press("ArrowRight"); for (let i = 0; i < 60 && (await chosen()) === was; i++) await wait(100); }
  check("the Bag tab is there, and chosen", (await chosen()) === "Bag", await chosen());
  const tile = hud.getByRole("button", { name: /^Dart blaster/ }).first();
  check("the dart blaster is in the guest's bag, by its own name", !!(await until(() => tile.isVisible(), 30000)), (await hud.locator("button:visible").allInnerTexts()).map((t) => t.replace(/\s+/g, " ").trim()).slice(0, 30));
  await press(tile);
  // One press on the thing takes it in hand (the kit's one press, NSWP PR 706). A thing with a script of its own is
  // asked about first, and nothing is held until the yes.
  // A thing with a script of its own is asked about first: the second press is the yes.
  const letIt = hud.getByRole("button", { name: /^Let it run, and hold Dart blaster/ }).first();
  if (await until(() => letIt.isVisible(), 5000)) await press(letIt);
  const held = () => room().evaluate(() => window.__bitportalTest.state.holding);
  check("the dart blaster is in hand", (await until(async () => (await held()) === COORD, 40000)) === true, { holding: await held(), said: (await saidNow()).slice(-4) });
  await press(hud.getByRole("button", { name: "Close", exact: true }));
  check("the sheet closes", !!(await until(async () => !(await sheetOpen()), 8000)), null);
  await wait(1500);
  check("and it is still in hand", (await held()) === COORD, await held());

  // ---- Only the blaster is offered now (the owner, 2026-12-02); what is already in a bag stays the visitor's own. The
  // guest's bag, as if it held the brass lantern from before (signed with their key, newer than the room's): the
  // room is opened again, and the Bag still shows the lantern as theirs.
  const bagTabItems = () => room().evaluate(() => window.__bitportalTest.controls.view().sections.find((s) => s.id === "bag")?.items.map((i) => i.label) ?? []);
  const LANTERN = `${ITEMS[1].kind}:${ITEMS[1].pubkey}:brass-lantern`;
  const older = core.finalizeEvent({ kind: core.BAG_KIND, created_at: Math.floor(Date.now() / 1000) + 5, content: bag?.content ?? "", tags: [...(bag?.tags ?? []).filter((t) => t[0] !== "a"), ["a", COORD], ["a", LANTERN]] }, key);
  kept.set(`${core.BAG_KIND}:${GUEST}:${core.BAG_D}`, older);
  await page.goto(`${PORTAL}/shell/`, { timeout: 60000 });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
  const theirs = await until(async () => { const labels = await bagTabItems(); return labels.some((l) => /Brass lantern/i.test(l)) ? labels : null; }, 30000);
  check("a bag that already holds the brass lantern still shows it as theirs: only the offer changed", !!theirs, await bagTabItems());

  check("nothing was asked of anywhere else", elsewhere.size === 0, [...elsewhere]);
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(JSON.stringify({ passed: Object.keys(results).length - fail.length, failed: fail }, null, 1));
process.exit(fail.length ? 1 : 0);
