// What a guest holds and what they keep on the bar, through doors: from the portal's own room, through the Airlock,
// into the Arcade, from the Arcade into the Grove, and home again by the bar's Home, all inside the page that keeps
// the screen (/shell/). The owner, 2026-11-30: "why dont items stay in my hand when i move from world to world?" and
// "user pinned items traveling across worlds seamlessly. Same for items in hand".
//
//   - A fresh guest: the room starts their bag with the starter items (BitPortal PR 275 made that possible).
//   - Menu, Bag, Dart blaster (one press), and the yes to its script: in hand. Bag, "Keep this tab on your bar": Bag is on the bar.
//   - Travel, Every door, The Arcade, Travel here; the Airlock's Continue. In the Arcade the guest is named, the
//     dart blaster is in hand by the world's own word (a world takes up what a door says only where it is in the
//     visitor's own bag), and Bag is on the bar, in the shell's bar and in what the world was told. What is held
//     is said to it by the link the Airlock built (with its script's mark); the shell's first word says nothing of it.
//   - Travel, The Grove (the Arcade's own door); the Airlock. The same in the Grove.
//   - The dart blaster kept on the bar too, from its card ("Keep this on your bar", NSWP PR 710): on the shell's bar in
//     the room, the Arcade and the Grove, where one press on it puts it away and one more takes it in hand again.
//   - Home, on the bar: in the room, still in hand, and Bag and the dart blaster still on the bar.
//
// What is real: this checkout's build of the site, the kit in it, the kit's own builds of the Arcade and the Grove,
// the starter items' own signed descriptions and files from the kit's repository, a real Chrome. Made up: BitLogin's
// signer page (a stand-in for this browser's family guest, signing with a key this script makes and forgets, for
// the room and for each world that asks), and the relays (this script: it keeps what is sent and answers with it).
// Nothing reaches the network. No password anywhere. Every press is the mouse at a place on the screen.
//
//   npm run build && npm run trial -- trials/carry-through.mjs     (NSWP: a checkout of the kit with its sites built)
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, TYPES, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);

const PORTAL = "https://portal.bitblocks.network";
// The worlds, from the kit's own builds of them (npm run build in its checkout).
const WORLDS = Object.fromEntries(["arcade", "grove", "gallery", "tour", "observatory", "workshop", "library"].map((n) => [`https://${n}.bitblocks.network`, join(NSWP, "sites", n, "dist")]));
const SIGN_IN = SIGN_IN_ORIGIN;
// The kit's own worlds still name BitLogin's own address for their signer: both are stood in, the same page.
const SIGN_INS = [SIGN_IN, "https://bitlogin.network"];
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const SHOTS = process.env.SHOTS;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
// Each build served with the headers its own host sends (trials/served.mjs).
const portal = servedFrom(DIST);
const worlds = Object.fromEntries(Object.entries(WORLDS).map(([at, dir]) => [at, servedFrom(dir)]));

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

/** BitLogin's signer page, stood in: this browser's family guest, for the room and for every world that asks. */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const GUEST = ${JSON.stringify(GUEST)};
let wanted = false;
const say = (m, to) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, to);
const state = (id, more) => wanted
  ? { t: "state", ...(id ? { id } : {}), unlocked: true, pubkey: GUEST, until: Math.floor(Date.now() / 1000) + 86400, remembered: false, guest: true, offers: ["follows", "messages"], ...more }
  : { t: "state", ...(id ? { id } : {}), unlocked: false, offers: ["follows", "messages"] };
addEventListener("message", async (e) => {
  const d = e.data;
  if (e.source !== parent || !d || d.nswp !== "nswp-signer") return;
  const to = e.origin;
  if (d.t === "state") return say(state(d.id), to);
  if (d.t === "want") {
    if (d.guest) { wanted = true; return say(state(d.id, { familyTaken: true, guestTaken: true }), to); }
    return say(state(d.id, { taken: true }), to);
  }
  // A guest's signer signs what a guest may with no press, marked for the site that asked; and makes its passes.
  if (d.t === "pass" && wanted) return say({ t: "signed", id: d.id, event: await window.__guestPass(d.session, to) }, to);
  if (d.t === "sign" && wanted && d.event) {
    const event = await window.__guestSign({ ...d.event, tags: [...d.event.tags, ["nswp:world", to]] });
    window.__signed(event);
    return say({ t: "signed", id: d.id, event }, to);
  }
  say({ t: "refused", id: d.id }, to);
});
say({ t: "ready" }, "*");
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  const signed = [];
  await ctx.exposeFunction("__guestSign", (t) => core.finalizeEvent({ kind: t.kind, created_at: t.created_at, tags: t.tags, content: t.content }, key));
  await ctx.exposeFunction("__signed", (e) => void signed.push(e));
  await ctx.exposeFunction("__guestPass", (session, origin) => core.finalizeEvent(core.buildRoomPass({ session, origin, name: "Guest" }), key));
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
    if (SIGN_INS.includes(url.origin)) {
      if (url.pathname === "/signer/") return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: signerPage });
      return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: "<!doctype html><title>stand-in BitLogin page</title>" });
    }
    // The items' files, from the kit's repository, standing in for the file host their descriptions name.
    if (url.origin === "https://grove.bitblocks.network" && url.pathname.startsWith("/items/")) {
      const on = join(NSWP, "sites", "items", "models", url.pathname.slice("/items/".length).replace(/[^0-9a-f.a-z]/g, ""));
      return existsSync(on) ? route.fulfill({ status: 200, contentType: TYPES[extname(on)] ?? "application/octet-stream", headers: { "access-control-allow-origin": "*" }, body: readFileSync(on) }) : route.fulfill({ status: 404, headers: { "access-control-allow-origin": "*" }, body: "" });
    }
    if (WORLDS[url.origin]) {
      return worlds[url.origin](route, url.pathname);
    }
    if (url.origin !== PORTAL) {
      // The rooms' connection service, stood in (served.mjs): asked as a room is joined, since kit 0.138.0.
      if (url.origin === ICE_FROM) return iceStandIn(route);
      elsewhere.add(url.origin);
      return route.abort();
    }
    return portal(route, url.pathname);
  });
  // In each world's page: what its link said was in hand, as it loaded, and what the shell said in its first word
  // (the kit's client end says what is held there, NSWP PR 708), with when each was heard.
  await ctx.addInitScript(() => {
    if (!/^https:\/\/(arcade|grove)\.bitblocks\.network$/.test(location.origin)) return;
    window.__heard = [{ from: "link", at: performance.now(), said: location.href }];
    addEventListener("message", (e) => {
      const d = e.data;
      if (e.source !== parent || !d || d.nswp !== "menu") return;
      window.__heard.push({ from: "shell", at: performance.now(), said: JSON.stringify(d) });
    });
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(150); } };
  await page.goto(`${PORTAL}/shell/`, { timeout: 60000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  // Listened to as soon as the room's controls are there, not once it is ready: the room may start the guest's bag
  // and say so before it is (with the rooms' connection service answered at once, it does).
  await until(() => room()?.evaluate(() => { const c = window.__bitportalTest?.controls; if (!c?.onSay) return false; if (!window.__said) { window.__said = []; c.onSay((t) => window.__said.push(t)); } return true; }), 90000);
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);

  const saidNow = () => room().evaluate(() => window.__said.slice());
  check("the room is inside the page that keeps the screen", new URL(page.url()).pathname.startsWith("/shell/"), page.url());

  // ---- The guest's bag, started by the room, unasked.
  const started = await until(async () => (await saidNow()).find((t) => /^Your bag is started/.test(t)), 30000);
  check("the room starts a new guest's bag with the starter item, the dart blaster alone, and says so", started === "Your bag is started, with 1 thing in it. Anyone can see what is in it.", { said: await saidNow(), signed: signed.length });
  check("nothing says it couldn't be signed", !(await saidNow()).some((t) => /couldn't be signed/.test(t)), await saidNow());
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
  // At a desk, moving the intense way (as everybody starts), the room takes the mouse back as the menu closes: no pointer
  // is left to press Menu with, so a key brings the menu. Pressed on the keyboard, with a picture before and after.
  const picture = (name) => (SHOTS ? page.screenshot({ path: join(SHOTS, `carry-through-${name.replace(/ /g, "-")}.png`) }).catch(() => {}) : null);
  const mouseHeld = () => room().evaluate(() => !!document.pointerLockElement).catch(() => null);
  const byKeys = async (hand) => {
    for (const key of ["m", "Escape"]) {
      if (await sheetOpen()) await press(hud.getByRole("button", { name: "Close", exact: true }));
      const shut = await until(async () => !(await sheetOpen()) && (await mouseHeld()) === true, 8000);
      check(`${hand}: the menu closed, the room holds the mouse again`, !!shut, { open: await sheetOpen(), mouse: await mouseHeld() });
      await wait(1500);
      await picture(`${hand}-${key}-before`);
      await page.keyboard.press(key);
      const up = await until(sheetOpen, 8000);
      check(`${hand}: ${key === "m" ? "M" : key} opens the menu while the room holds the mouse`, !!up, { open: await sheetOpen(), mouse: await mouseHeld() });
      check(`${hand}: and the pointer is free again`, !!(await until(async () => (await mouseHeld()) === false, 5000)), await mouseHeld());
      await wait(500);
      await picture(`${hand}-${key}-after`);
    }
  };
  await byKeys("empty hand");
  check("on Bag again", (await chosen()) === "Bag", await chosen());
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
  const openSheet = async () => { for (let n = 0; n < 3 && !(await sheetOpen()); n++) { await press(hud.getByRole("button", { name: /^Menu/ })); await until(sheetOpen, 12000); } };
  const goTab = async (name, first = "ArrowLeft") => {
    await openSheet();
    if ((await chosen()) === name) return true;
    await press(hud.locator('[role="tab"][aria-selected="true"]:visible'));
    for (let n = 0; n < 24 && (await chosen()) !== name; n++) { const was = await chosen(); await page.keyboard.press(n < 12 ? first : first === "ArrowLeft" ? "ArrowRight" : "ArrowLeft"); for (let i = 0; i < 60 && (await chosen()) === was; i++) await wait(100); }
    return (await chosen()) === name;
  };
  await byKeys("blaster in hand");
  check("and it is in hand still", (await held()) === COORD, await held());
  await picture("bag-opened-again");
  // The dart blaster kept on the bar, from its card in the Bag (NSWP PR 710): "Keep this on your bar".
  await press(hud.getByRole("button", { name: /^Keep this on your bar/ }).first());
  const keptKey = hud.getByRole("button", { name: /kept on your bar/ }).first();
  check("the dart blaster is kept on the shell's bar, in the room", !!(await until(() => keptKey.isVisible(), 10000)), await page.evaluate(() => window.__bitportalShell.below.port.view().hotbar.map((h) => h.id)));
  // From here on the casual way, by the menu's own switch: the bar and Menu are pressed with a pointer that shows.
  check("on Moving", await goTab("Moving", "ArrowRight"), await chosen());
  await press(hud.getByRole("button", { name: /^Desk controls: intense/ }));
  check("the casual way is chosen", !!(await until(() => hud.getByRole("button", { name: /^Desk controls: casual/ }).first().isVisible(), 8000)), null);
  await press(hud.getByRole("button", { name: "Close", exact: true }));
  await until(async () => !(await sheetOpen()), 8000);
  /** One press on the thing kept on the bar puts away the one held, and another takes it up again: read by `isHeld`. */
  const barPresses = async (where, isHeld) => {
    await press(keptKey);
    const away = await until(async () => (await isHeld()) === false, 20000);
    await press(keptKey);
    const back = await until(async () => (await isHeld()) === true, 40000);
    check(`${where}: one press on the dart blaster on the bar puts it away, and one more takes it in hand again`, away === true && back === true, { away, back });
  };
  check("the room tells the shell truly what is in hand", !!(await until(() => page.evaluate((c) => window.__bitportalShell.below.world?.state.holding === c, COORD), 8000)), await page.evaluate(() => window.__bitportalShell.below.world?.state.holding));
  await barPresses("in the room", async () => (await held()) === COORD);

  // ---- Through doors, with it in hand and Bag kept on the bar.
  const view = () => page.evaluate(() => { const v = window.__bitportalShell.below.port.view(); return { pins: v.pins, bar: v.hotbar.map((h) => h.id), origin: window.__bitportalShell.below.origin, holding: window.__bitportalShell.below.world?.state.holding ?? null, named: window.__bitportalShell.below.world?.state.named ?? null }; });
  // A tab kept on the bar: Bag, by its own "Keep this tab on your bar".
  check("on Bag", await goTab("Bag"), await chosen());
  await press(hud.getByRole("button", { name: /Keep this tab on your bar/ }));
  check("Bag is kept on the bar", !!(await until(async () => (await view()).pins?.some((p) => p.id === "bag"), 8000)), await view());
  // Through a door: the Arcade, from the room's list of every door.
  check("on Travel", await goTab("Travel"), await chosen());
  // The shell's sheet names a world's own rows with their place ("…, from Your room"): matched with or without it.
  await press(hud.getByRole("button", { name: "Every door, as a list" }));
  await press(hud.getByRole("button", { name: /^The Arcade(, from .+)?$/ }));
  await press(hud.getByRole("button", { name: /^Travel here(, from .+)?$/ }));
  // The Airlock, between: "Continue", pressed.
  const gof = await until(() => page.frames().find((f) => f.url().includes("/go/")), 20000);
  /** A press on something in a frame: the mouse at the middle of its box on the page. */
  const pressThere = async (loc) => { await loc.first().waitFor({ state: "visible", timeout: 30000 }); await wait(400); const b = await loc.first().boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); await wait(400); };
  const going = gof ? await gof.locator("#going-as").innerText({ timeout: 15000 }).catch(() => "") : "";
  check("the Airlock says what goes with them: what they hold and keep on their bar, and not \"nothing of yours\"", going.includes("What you hold and keep on your bar goes with you.") && !/nothing of yours/i.test(going), going);
  if (gof) await pressThere(gof.getByRole("button", { name: /^Continue to/ }).or(gof.getByRole("link", { name: /^Continue to/ })));
  const own = (origin) => page.frames().find((f) => f.url().startsWith(`${origin}/`))?.evaluate(() => ({ holding: window.__nswpTest?.state?.holding ?? null, pins: (window.__nswpTest?.controls?.view?.().pins ?? []).map((p) => p.id) })).catch(() => null);
  const arrived = async (origin, title) => {
    const there = await until(async () => { const v = await view(); return v.origin === origin && v.named && v.holding === COORD && (await own(origin))?.holding === COORD ? v : null; }, 60000);
    const v = there ?? (await view());
    check(`in ${title}: named, as this browser's guest`, v.origin === origin && v.named === true, v);
    check(`in ${title}: the dart blaster in hand, by the world's own word`, v.holding === COORD && (await own(origin))?.holding === COORD, { said: v.holding, own: await own(origin) });
    // Who says it: the link the Airlock built, as the page loads (base64 JSON in #nswp=). The shell's first word says
    // nothing of what is held (its settings leave it out), so the two can't disagree.
    const heard = await page.frames().find((f) => f.url().startsWith(`${origin}/`))?.evaluate(() => window.__heard).catch(() => null);
    const linkSaid = (() => { try { const h = new URL(heard.find((x) => x.from === "link").said).hash; return JSON.parse(atob(new URLSearchParams(h.slice(1)).get("nswp").replace(/-/g, "+").replace(/_/g, "/"))).settings?.holding ?? null; } catch { return null; } })();
    const shellSaid = (heard ?? []).filter((x) => x.from === "shell").map((x) => { try { return JSON.parse(x.said).settings?.holding; } catch { return undefined; } }).filter((x) => x !== undefined);
    check(`in ${title}: the Airlock's link says it, with its script's mark, as the page loads; the shell's words say nothing else`, linkSaid?.item === COORD && /^[0-9a-f]{64}$/.test(linkSaid?.script ?? "") && shellSaid.every((h) => (h?.item ?? h) === COORD), { link: linkSaid, shell: shellSaid });
    check(`in ${title}: the dart blaster still kept on the shell's bar`, !!(await until(() => keptKey.isVisible(), 15000)), await page.evaluate(() => window.__bitportalShell.below.port.view().hotbar.map((h) => h.id)));
    await barPresses(`in ${title}`, async () => (await view()).holding === COORD && (await own(origin))?.holding === COORD ? true : (await view()).holding === "" || (await view()).holding === null ? false : null);
    check(`in ${title}: Bag still kept on the bar, in the shell's bar and in what the world was told`, v.pins?.some((p) => p.id === "bag") && !!(await own(origin))?.pins.includes("bag"), { shell: v.pins, own: await own(origin) });
  };
  await arrived("https://arcade.bitblocks.network", "the Arcade");
  // From the Arcade to the Grove, by the Arcade's own door in Travel.
  check("on Travel in the Arcade", await goTab("Travel"), await chosen());
  await press(hud.getByRole("button", { name: /^The Grove(, from .+)?$/ }));
  await wait(1500);
  if (await hud.getByRole("button", { name: /^Travel here(, from .+)?$/ }).isVisible().catch(() => false)) await press(hud.getByRole("button", { name: /^Travel here(, from .+)?$/ }));
  const go2 = await until(() => page.frames().find((f) => f.url().includes("/go/")), 20000);
  // The Airlock's card shows once (kit 0.148.0's `atTheDoor`, with its note), and a door that checks out goes straight
  // through after that: "Continue" is pressed only if it is there, before the Grove is.
  if (go2) {
    const cont = go2.getByRole("button", { name: /^Continue to/ }).or(go2.getByRole("link", { name: /^Continue to/ }));
    await until(async () => ((await cont.first().isVisible().catch(() => false)) || (await view()).origin === "https://grove.bitblocks.network" ? true : null), 30000);
    if (await cont.first().isVisible().catch(() => false)) await pressThere(cont);
  }
  await arrived("https://grove.bitblocks.network", "the Grove");
  // And home, by the bar's Home.
  await press(hud.getByRole("button", { name: /^Home/ }));
  const home = await until(async () => { const r = room(); if (!r || (await view()).origin !== PORTAL) return null; return (await r.evaluate(() => window.__bitportalTest?.state?.ready === true && window.__bitportalTest.state.holding)) === COORD; }, 60000);
  check("home again, by the bar's Home: the dart blaster still in hand", home === true, { origin: (await view()).origin, holding: await room()?.evaluate(() => window.__bitportalTest?.state?.holding).catch(() => null) });
  check("and Bag still on the bar", (await view()).pins?.some((p) => p.id === "bag"), await view());
  check("and the dart blaster still kept on the bar", !!(await until(() => keptKey.isVisible(), 15000)), null);
  check("nothing was asked of anywhere else", elsewhere.size === 0, [...elsewhere]);
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
console.log(JSON.stringify({ passed: Object.keys(results).length - fail.length, failed: fail }, null, 1));
process.exit(fail.length ? 1 : 0);
