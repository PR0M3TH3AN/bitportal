// People in Cyberspace, step 1 (docs/plans/cyberspace-company.md; the owner, 2026-12-04, "Take your picks"): Cyberspace
// has a room of its own on this site, the kit's room named `cyberspace` (8 a lobby, no server). Two visitors, Ada and
// Ben, in a real Chrome each, a guest each, every way in and out a real press:
//   - both arrive in the Room and are in its room together (the kit's "Arrive in the room");
//   - Ada walks into Cyberspace: she is in Cyberspace's room, and no longer in the Room's with Ben;
//   - Ada leaves and rejoins alone. Her old connection must never come back as a second visitor.
//   - Ben follows: the two are in Cyberspace's room together;
//   - Ada goes Home: back in the Room's room, and no longer in Cyberspace's with Ben;
//   - Ben turns his microphone on in Cyberspace and goes through a door out of it (The Grove's, found by a search): the
//     Airlock is told he was in the room with his microphone on (`joined=1`, `mic=1`), so he arrives in the next
//     world's room with it still on. Cyberspace's room is open (the kit's `presence.join(name, { open: true })`), so it
//     travels as the Room's does.
// What is real: this checkout's build under its built rules, the kit's rooms and their WebRTC between the two browsers.
// Made up: one stand-in relay both use, carrying the rooms' handshakes (nothing reaches the network), the operators'
// real lists from trials/fixtures, BitLogin (blank pages: guests).
//
//   npm run build && npm run trial -- trials/cyberspace-people.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { intoCyberspace } from "./into-cyberspace.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;

const results = {};
const fail = [];
const seen = {};
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
// One stand-in relay for both: what one sends, the other's subscriptions are told (as a relay does).
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f.since || e.created_at >= f.since) && Object.entries(f).every(([k, v]) => !k.startsWith("#") || e.tags.some((t) => t[0] === k.slice(1) && v.includes(t[1])));
const relay = [...LISTS];
const subs = new Set();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--allow-loopback-in-peer-connection", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--disable-features=WebRtcHideLocalIpsWithMdns", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"] });
async function visitor(name) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  // The casual way at a desk, where what the pointer is on is what is pressed. A desk starts the other way, with the
  // mouse held: trials/room-cyberspace-door.mjs has that one.
  await ctx.addInitScript(() => { try { localStorage.setItem("bitportal:fps", "0"); } catch { /* a page with no storage */ } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") {
        const e = m[1];
        if (!(e.kind >= 20000 && e.kind < 30000)) relay.push(e);
        ws.send(JSON.stringify(["OK", e.id, true, ""]));
        for (const s of subs) if (s.ws !== ws && s.filters.some((f) => matches(f, e))) try { s.ws.send(JSON.stringify(["EVENT", s.id, e])); } catch {}
      } else if (m[0] === "REQ") {
        const filters = m.slice(2);
        for (const e of relay) if (filters.some((f) => matches(f, e))) ws.send(JSON.stringify(["EVENT", m[1], e]));
        ws.send(JSON.stringify(["EOSE", m[1]]));
        subs.add({ ws, id: m[1], filters });
      } else if (m[0] === "CLOSE") for (const s of subs) if (s.ws === ws && s.id === m[1]) subs.delete(s);
    }),
  );
  const airlock = [];
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    // The Airlock: a door was opened. A stand-in page; what the door tells it is in the address's hash, which a request
    // never carries, so it is read from the page's address once there (below).
    if (url.pathname.startsWith("/go/")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>Airlock stand-in</title>" });
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  page.on("framenavigated", (f) => { try { if (new URL(f.url()).pathname.startsWith("/go/")) airlock.push(f.url()); } catch {} });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(250); } };
  await page.goto(`${PORTAL}/walk/`, { timeout: 120000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  /** The room as the page reports it: which room, and how many are in it with them. */
  const company = () => ev(() => window.__bitportalTest.state.room ?? null);
  const pressThing = async (thing) => {
    for (let i = 0; i < 10; i++) {
      await ev((n) => { const h = window.__bitportalTest; const at = h.thing?.(n)?.world; if (at && n.startsWith("cyberspace-doorway")) h.teleport(at[0] * 0.78, at[2] * 0.78); const [x, z] = h.where(); if (at) h.face?.((Math.atan2(-(at[0] - x), -(at[2] - z)) * 180) / Math.PI); }, thing);
      await page.waitForTimeout(500);
      const at = await ev((n) => window.__bitportalTest.screenOf?.(n) ?? null, thing);
      if (at && at[0] > 0 && at[0] < 1280 && at[1] > 0 && at[1] < 800) {
        await page.mouse.move(at[0], at[1], { steps: 4 });
        await until(() => ev(() => !!window.__bitportalTest.state.pointed), 5000);
        await page.mouse.down();
        await page.mouse.up();
        return true;
      }
    }
    return false;
  };
  const pressBar = async (label) => {
    const key = page.locator(".shell-menu").getByRole("button", { name: label }).first();
    if (!(await until(() => key.isVisible(), 8000))) return false;
    const b = await key.boundingBox();
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.waitForTimeout(150);
    await page.mouse.down();
    await page.mouse.up();
    return true;
  };
  const inside = () => ev(() => !!window.__bitportalTest.cyberspace?.()?.inside);
  /** Search as a visitor does: stand at the box, a real press on it, the keys, Enter. */
  const search = async (words) => {
    const box = await until(async () => { await ev(([x, z]) => { window.__bitportalTest.teleport(x, z); window.__bitportalTest.face(0); }, [0, 602.4]); await page.waitForTimeout(400); return ev(() => window.__bitportalTest.screenOf?.("cyberspace-box") ?? null); }, 10000);
    if (!box) return false;
    await page.mouse.move(box[0], box[1], { steps: 3 });
    await page.mouse.down();
    await page.mouse.up();
    await page.waitForTimeout(300);
    await page.keyboard.type(words);
    await page.keyboard.press("Enter");
    // Doors arrive and settle before they can be pressed (kit 0.135.0): waited for.
    return !!(await until(async () => { const c = await ev(() => window.__bitportalTest.cyberspace()); return c?.query === words && c.halls?.search?.gates > 0 && c.halls.search.settled; }, 20000));
  };
  /** Walk up to a hall door by its title, face it, and press its middle. */
  const pressDoor = async (title) => {
    const d = await ev((t) => window.__bitportalTest.cyberspace().doorsAt.find((x) => x.title === t) ?? null, title);
    if (!d) return null;
    for (let i = 0; i < 10; i++) {
      await ev(([x, z]) => { const h = window.__bitportalTest; const near = [x * 0.3, z]; h.teleport(near[0], near[1]); h.face((Math.atan2(-(x - near[0]), -(z - near[1])) * 180) / Math.PI); }, [d.x, d.z]);
      await page.waitForTimeout(600);
      const at = await ev(([t, x, z]) => window.__bitportalTest.gateOnScreen?.(t, [x, z]) ?? null, [title, d.x, d.z]);
      if (at && at[0] > 0 && at[0] < 1280 && at[1] > 0 && at[1] < 800) {
        await page.mouse.move(at[0], at[1], { steps: 4 });
        // Pressed once the room shows the door pointed at, as a visitor sees it lit.
        if (!(await until(() => ev(() => !!window.__bitportalTest.state.pointed), 5000))) continue;
        await page.mouse.down();
        await page.mouse.up();
        return at;
      }
    }
    return null;
  };
  return { name, ctx, page, errors, until, ev, company, pressThing, pressBar, inside, airlock, search, pressDoor };
}

/** How many others someone is with: the room's state lists them (`members`), and names the room (`name`). */
const others = (s) => (s && Array.isArray(s.members) ? s.members.length : 0);

try {
  const ada = await visitor("Ada");
  const ben = await visitor("Ben");
  const together = async (a, b, ms = 40000) => a.until(async () => { const x = await a.company(); const y = await b.company(); return others(x) >= 1 && others(y) >= 1 ? { a: x, b: y } : null; }, ms);
  const apart = async (a, b, ms = 40000) => a.until(async () => { const x = await a.company(); const y = await b.company(); return (!x || others(x) === 0) && (!y || others(y) === 0) ? { a: x, b: y } : null; }, ms);
  const roomFirst = await together(ada, ben);
  seen["both in the Room"] = roomFirst ?? { ada: await ada.company(), ben: await ben.company() };
  check("both arrive in the Room and are in its room together", !!roomFirst && roomFirst.a.name === "lobby" && roomFirst.b.name === "lobby", seen["both in the Room"]);

  // Ada into Cyberspace, by a real press on its doorway.
  const adaWent = await intoCyberspace({ press: () => ada.pressThing("cyberspace-doorway-press"), ev: ada.ev, until: ada.until });
  check("Ada's press on the door takes them into Cyberspace", adaWent.how === "there", adaWent);
  console.log(`     Ada: ${JSON.stringify(adaWent)}`);
  const split = await apart(ada, ben);
  seen["Ada in Cyberspace, Ben in the Room"] = split ?? { ada: await ada.company(), ben: await ben.company() };
  check("Ada walks into Cyberspace: in Cyberspace's room, no longer in the Room's with Ben", !!split && (await ada.company())?.name === "cyberspace" && (await ben.company())?.name === "lobby", seen["Ada in Cyberspace, Ben in the Room"]);

  // Closing the default room during a redirect used to start a second Cyberspace join.
  // A lone visitor saw a delayed copy of their own pose and whatever they had in hand.
  const left = await ada.pressBar(/^Leave the room/) && await ada.until(async () => !(await ada.company()));
  const rejoined = left && await ada.pressBar(/^Join the room/) && await ada.until(async () => (await ada.company())?.name === "cyberspace");
  check("Ada can leave and rejoin Cyberspace", !!rejoined, await ada.company());

  // Ben follows.
  const benWent = await intoCyberspace({ press: () => ben.pressThing("cyberspace-doorway-press"), ev: ben.ev, until: ben.until });
  check("Ben's press on the door takes them into Cyberspace", benWent.how === "there", benWent);
  console.log(`     Ben: ${JSON.stringify(benWent)}`);
  const cyberTogether = await together(ada, ben);
  seen["both in Cyberspace"] = cyberTogether ?? { ada: await ada.company(), ben: await ben.company() };
  check("Ben follows: the two are in Cyberspace's room together", !!cyberTogether && cyberTogether.a.name === "cyberspace" && cyberTogether.b.name === "cyberspace", seen["both in Cyberspace"]);

  // Wait for a real peer rather than passing immediately before a second sender connects.
  const paired = await ada.until(async () => {
    const a = await ada.company(), b = await ben.company();
    return a?.members.includes(b?.self) && b?.members.includes(a?.self);
  });
  const only = async (who, other) => {
    const ids = await who.ev(() => window.__bitportalTest.roomInfo().map(a => a.pubkey));
    const s = await who.company();
    const id = (await other.company())?.self;
    return !!id && s?.members.length === 1 && s.members[0] === id && ids.length === 1 && ids[0] === id;
  };
  check("after rejoining each sees exactly the other visitor", paired && await only(ada, ben) && await only(ben, ada),
    { ada: await ada.company(), ben: await ben.company() });

  // Ada goes Home, by the bar's key.
  await ada.pressBar(/^Home/);
  await ada.until(async () => !(await ada.inside()), 15000);
  const home = await apart(ada, ben);
  seen["Ada home, Ben in Cyberspace"] = home ?? { ada: await ada.company(), ben: await ben.company() };
  check("Ada goes Home: back in the Room's room, no longer in Cyberspace's with Ben", !!home && (await ada.company())?.name === "lobby" && (await ben.company())?.name === "cyberspace", seen["Ada home, Ben in Cyberspace"]);

  // Ben, alone in Cyberspace's room now: his microphone on, then through a door out.
  const micPressed = await ben.pressBar(/Turn microphone on/);
  const micOn = await ben.until(async () => (await ben.company())?.mic === true, 10000);
  await ben.page.waitForTimeout(1500);
  const searched = await ben.search("grove");
  const company = await ben.company();
  const door = searched ? await ben.pressDoor("The Grove") : null;
  const went = await ben.until(() => ben.airlock[0] ?? null, 15000);
  const told = went ? Object.fromEntries(new URLSearchParams(new URL(went).hash.slice(1))) : null;
  seen["Ben through The Grove's door, mic on"] = { micPressed, micOn, searched, door, told, company };
  check("Cyberspace's room is open, not \"Private room\"", seen["Ben through The Grove's door, mic on"].company?.private === false, seen["Ben through The Grove's door, mic on"].company);
  check("Ben, mic on in Cyberspace, goes through a door: the Airlock is told he was in the room with his microphone on", micOn && !!told && told.joined === "1" && told.mic === "1", seen["Ben through The Grove's door, mic on"]);

  check("no page errors", ada.errors.length === 0 && ben.errors.length === 0, { ada: ada.errors, ben: ben.errors });
} finally {
  await browser.close();
}
console.log(JSON.stringify({ seen }, null, 1).slice(0, 4000));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
