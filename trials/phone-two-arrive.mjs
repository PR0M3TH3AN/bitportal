// Two phones arriving in the room (src/walk/arrival-turn.ts): every upright phone lands on the one spot in front of the
// Cyberspace door, so whoever comes later is stepped to the next free place with that view, and nobody stands inside
// anybody. Two rounds, two real Chromes each, joined through the kit's own room:
//   - one there already, then the second;
//   - both opened at the same moment.
// In each: at least the kit's metre between them, both turned 15 degrees, and the whole Cyberspace door in both pictures.
//
// What is real: this checkout's build, the kit's room and its WebRTC between the two. Made up: one stand-in relay both
// use (nothing reaches the network; the two may join over this computer's own loopback address), the operators' lists from trials/fixtures, BitLogin (blank pages: guests).
//
//   npm run build && SHOTS=<folder> npm run trial -- trials/phone-two-arrive.mjs
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const HERE = dirname(fileURLToPath(import.meta.url));
const DIST = join(HERE, "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const LISTS = JSON.parse(readFileSync(join(HERE, "fixtures", "blocked-world.json"), "utf8")).lists;

const fail = [];
let count = 0;
const check = (name, ok, got) => {
  count++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 600)}`}`);
};
setTimeout(() => { console.log("FAIL the trial took more than four minutes"); process.exit(1); }, 240_000).unref();
// One stand-in relay for both: what one sends, the other's subscriptions are told (as a relay does).
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f.since || e.created_at >= f.since) && Object.entries(f).every(([k, v]) => !k.startsWith("#") || e.tags.some((t) => t[0] === k.slice(1) && v.includes(t[1])));
let relay = [...LISTS];
const subs = new Set();
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--allow-loopback-in-peer-connection", "--disable-features=WebRtcHideLocalIpsWithMdns", "--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"] });
/** A phone's visit, from the page's opening until it has company in the room and has stood still a while. */
async function phone() {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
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
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    return url.origin === PORTAL ? portal(route, url.pathname) : route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  await page.goto(`${PORTAL}/walk/`, { timeout: 120000 });
  const until = async (ask, ms) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(200); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const joined = await until(() => room()?.evaluate(() => { const t = window.__bitportalTest; return t?.state?.ready === true && t.controls.view().sections.flatMap((s) => s.items).some((i) => i.label === "Leave the room"); }), 90000);
  /** Where they stand, once that hasn't changed for two seconds. */
  const settled = async () => {
    let last = null;
    let since = Date.now();
    await until(async () => {
      const at = await room().evaluate(() => window.__bitportalTest.where());
      if (!last || Math.hypot(at[0] - last[0], at[1] - last[1]) > 0.02) { last = at; since = Date.now(); }
      return Date.now() - since > 2000;
    }, 20000);
    return room().evaluate(() => { const t = window.__bitportalTest; return { at: t.where(), turn: t.state.arrivalTurn ?? null, across: t.cyberDoor().across, by: t.state.firstPicture?.by ?? null }; });
  };
  return { ctx, page, joined, settled, errors, until, room };
}
const others = (s) => (s && Array.isArray(s.members) ? s.members.length : 0);
const apart = (a, b) => Math.hypot(a.at[0] - b.at[0], a.at[1] - b.at[1]);
const whole = (s) => s.across[0] >= 0 && s.across[1] <= 1;
/** The Cyberspace door on the floor: its middle, and half its width with the feet (src/shared/wall.ts, src/walk/arrival-turn.ts). */
const DOOR = { at: [-1.25, -9.92], half: 1.25 };
/** Whether `b`, 0.45 m to each side, stands before any of the door as `a` sees it. */
const before = (a, b) => {
  const seen = (at, half) => { const x = at[0] - a.at[0]; const z = a.at[1] - at[1]; const far = Math.hypot(x, z); return { far, mid: Math.atan2(x, z), half: Math.asin(Math.min(1, half / far)) }; };
  const [door, body] = [seen(DOOR.at, DOOR.half), seen(b.at, 0.45)];
  return body.far < door.far && Math.abs(body.mid - door.mid) < body.half + door.half;
};
async function round(name, open) {
  const [a, b] = await open();
  check(`${name}: both have joined the room`, !!a.joined && !!b.joined, [a.joined, b.joined]);
  const company = (v) => v.room().evaluate(() => window.__bitportalTest.state.room ?? null);
  const met = await a.until(async () => others(await company(a)) >= 1 && others(await company(b)) >= 1, 40000);
  check(`${name}: each has the other in the room`, !!met, [await company(a), await company(b)]);
  // The kit steps the later one aside once each is drawn for the other, within six seconds.
  await a.page.waitForTimeout(7000);
  const [one, two] = await Promise.all([a.settled(), b.settled()]);
  console.log(`     ${name}: ${JSON.stringify(one)} and ${JSON.stringify(two)}, ${apart(one, two).toFixed(2)} m apart`);
  check(`${name}: they stand at least a metre apart`, apart(one, two) >= 1, { one, two });
  check(`${name}: both are turned 15 degrees, with the whole Cyberspace door in the picture`, [one, two].every((s) => s.turn === 15 && whole(s)), { one, two });
  check(`${name}: neither stands before the Cyberspace door in the other's picture`, !before(one, two) && !before(two, one), { one, two });
  check(`${name}: one of them stands in front of the door`, [one, two].some((s) => Math.hypot(s.at[0] + 1.28, s.at[1]) < 0.1), { one, two });
  if (process.env.SHOTS) for (const [i, v] of [a, b].entries()) await v.page.screenshot({ path: join(process.env.SHOTS, `phone-two-${name.replace(/ /g, "-")}-${i + 1}.png`) });
  check(`${name}: no page errors`, a.errors.length + b.errors.length === 0, [...a.errors, ...b.errors]);
  await Promise.all([a.ctx.close(), b.ctx.close()]);
  subs.clear();
  relay = [...LISTS];
}
try {
  await round("one after the other", async () => { const first = await phone(); await first.settled(); return [first, await phone()]; });
  await round("at the same moment", () => Promise.all([phone(), phone()]));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${count} checks failed: ${fail.join("; ")}` : `\nall ${count} checks passed`);
process.exit(fail.length ? 1 : 0);
