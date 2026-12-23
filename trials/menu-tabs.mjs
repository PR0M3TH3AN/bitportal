// Every tab of the room's menu reaches the page that draws it. That page takes sixteen tabs from a place (the kit's
// MENU_LIMITS.sections) and leaves the rest out, with a line in the console that no visitor sees. "Rate" was a tab of
// its own at a door, one too many for somebody signed in, and the last, "Your look", went. It is in that door's details
// under Doors now: opened from Rate on the bar, given with one press on the stars; a guest is offered to secure first.
//
//   npm run build && npm run trial -- trials/menu-tabs.mjs        SHOTS=<folder> for the pictures
//
// Three visits side by side: BitLogin's guest, somebody signed in, and the same person with their VR way on. Each: the
// menu where they arrive; then stood in front of the nearest door (put there: W went to the menu's page and not to the
// room, 2026-12-22), the menu again, You, and a real press on "Change how you look".
//
// Real: this checkout's build, the kit in it, every press and key. Made up: BitLogin's signer page, the relays, and three doors saved.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const PASS = 27300;
/** A room begins with no doors but places to save one: three of the starter set, saved, so that there is one to stand at. */
const SAVED = JSON.stringify(JSON.parse(readFileSync(join(DIST, "..", "src", "starter", "starter-set.json"), "utf8")).worlds.slice(0, 3)
  .map((event, slot) => ({ id: `${event.kind}:${event.pubkey}:${event.tags.find((t) => t[0] === "d")?.[1] ?? ""}`, event, savedAt: 1, slot })));
const key = crypto.getRandomValues(new Uint8Array(32));
const ME = core.getPublicKey(key);
/** Their own profile, as a relay has it: a pass carries the name from here, and from nowhere else. */
const PROFILE = core.finalizeEvent({ kind: 0, created_at: Math.floor(Date.now() / 1000) - 3600, tags: [], content: JSON.stringify({ name: "Ada" }) }, key);
const theirs = (filters) => filters.some((f) => f?.kinds?.includes(0) && f.authors?.includes(ME));

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => { console.error("menu-tabs: over four minutes, stopped"); process.exit(2); }, 4 * 60_000).unref();

/** BitLogin's signer page: signed in, with all that is asked for allowed. `__pass` says what comes of a pass. */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
let permissions;
const state = (id) => ({ t: "state", ...(id ? { id } : {}), unlocked: true, pubkey: ${JSON.stringify(ME)}, name: "Ada", guest: false, taken: true, familyTaken: true, canAsk: true, until: Math.floor(Date.now() / 1000) + 86400, remembered: true, ...(permissions ? { permissions } : {}) });
(async () => {
  addEventListener("message", async (e) => {
    const d = e.data;
    if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
    if (d.t === "want" && d.permissions) permissions = d.permissions;
    if (d.t === "state" || d.t === "want") return say(state(d.id));
    if (d.t === "sign" && d.event && d.event.kind === 37305) { const e = await window.__pass(d.event); window.__rated(e.event); return say({ id: d.id, ...e }); }
    if (d.t === "sign" && d.event && d.event.kind === ${PASS}) return say({ id: d.id, ...(await window.__pass({ ...d.event, tags: [...d.event.tags, ["bitlogin:site", SITE]] })) });
    say({ t: "refused", id: d.id });
  });
  say({ t: "ready" });
  say(state());
})();
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const visit = async (kind) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  await ctx.exposeFunction("__pass", (t) => ({ t: "signed", event: core.finalizeEvent({ kind: t.kind, created_at: t.created_at, tags: t.tags, content: t.content }, key) }));
  const rated = [];
  await ctx.exposeFunction("__rated", (e) => void rated.push(e));
  await ctx.addInitScript(([me, guest, saved]) => {
    if (location.origin !== "https://portal.bitblocks.network" || localStorage.getItem("trial")) return;
    localStorage.setItem("trial", "1");
    localStorage.setItem("bitportal:saved", saved);
    if (!guest) localStorage.setItem("bitportal:signed-in", JSON.stringify({ pubkey: me, name: "Ada", until: 0 }));
  }, [ME, kind === "guest", SAVED]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""])); if (m[0] === "REQ") { if (theirs(m.slice(2))) ws.send(JSON.stringify(["EVENT", m[1], PROFILE])); ws.send(JSON.stringify(["EOSE", m[1]])); } } catch { /* not a relay's word */ } }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: u.pathname === "/signer/" ? signerPage.replace('name: "Ada", guest: false,', kind === "guest" ? 'name: "", guest: true, guestTaken: true,' : 'name: "Ada", guest: false,').replace('guest: false,', kind === "vr way" ? 'guest: false, vr: ["wallet", "files"],' : "guest: false,") : "<!doctype html>" });
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  const leftOut = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("console", (m) => { if (/these are left out/.test(m.text())) leftOut.push(m.text().replace(/^.*left out: /, "")); });
  const n = (t) => `${kind}: ${t}`;
  const room = () => page.frames().find((f) => { try { return f !== page.mainFrame() && new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ask = (fn, a) => Promise.resolve(room()?.evaluate(fn, a)).catch(() => null);
  const until = async (fn, ms) => { for (const end = Date.now() + ms; Date.now() < end; ) { const got = await fn(); if (got) return got; await page.waitForTimeout(50); } return null; };
  const hud = page.locator(".shell-menu");
  const shot = async (what) => { if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `tabs-${kind.replace(" ", "-")}-${what}.png`) }); };
  const isOpen = () => hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
  const menu = async (up) => { for (let i = 0; i < 4 && (await isOpen()) !== up; i++) { await page.keyboard.press(up ? "m" : "Escape"); await until(async () => (await isOpen()) === up, 3000); } return (await isOpen()) === up; };
  const drawn = () => hud.locator('[role="tab"]').evaluateAll((els) => els.map((e) => (e.getAttribute("aria-label") || e.textContent || "").trim()));
  const roomsOwn = () => ask(() => window.__bitportalTest.controls.view().sections.filter((s) => s.items.length > 0 || s.card).map((s) => s.id));
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60000 });
  await until(() => ask(() => window.__bitportalTest?.state?.ready === true), 90000);
  const who = await until(() => ask((guest) => { const s = window.__bitportalTest.controls.view().sections.find((x) => x.id === "you"); const out = s?.items.some((i) => i.id === "identity-out"); return guest ? !out : out; }, kind === "guest"), 40000);
  check(n(kind === "guest" ? "not signed in" : "signed in"), !!who, await roomsOwn());
  await page.waitForTimeout(3000);
  console.log(`     ${kind}, on arriving: at a door ${JSON.stringify(await ask(() => window.__bitportalTest.state.atDoor))}; the room has ${(await roomsOwn())?.length}: ${(await roomsOwn())?.join(" ")}; left out: ${JSON.stringify(leftOut)}`);
  check(n("the menu comes up"), await menu(true));
  check(n("on arriving, Your look is one of its tabs"), (await drawn()).some((t) => /look/i.test(t)), await drawn());
  await menu(false);
  check(n("the room has doors to stand at"), !!(await until(() => ask(() => window.__bitportalTest.doors().length > 0), 30000)), await ask(() => localStorage.getItem("bitportal:saved")?.length ?? null));
  // To the nearest door: 2.2 m in front of it, on the side of the room's middle, facing it.
  await ask(() => {
    const h = window.__bitportalTest;
    const [mx, mz] = h.where();
    const d = h.doors().map((x) => x.position).sort((a, b) => Math.hypot(a[0] - mx, a[2] - mz) - Math.hypot(b[0] - mx, b[2] - mz))[0];
    const r = Math.hypot(d[0], d[2]) || 1;
    h.teleport(d[0] - (d[0] / r) * 2.2, d[2] - (d[2] / r) * 2.2);
    h.face((Math.atan2(-d[0], -d[2]) * 180) / Math.PI);
  });
  const at = await until(() => ask(() => window.__bitportalTest.state.atDoor), 8000);
  check(n("stands at a door"), !!at, await ask(() => [window.__bitportalTest.where(), window.__bitportalTest.doors().map((x) => x.position)]));
  check(n("and Rate has no tab of its own there"), (await roomsOwn())?.includes("rate") === false, await roomsOwn());
  await page.waitForTimeout(1500);
  console.log(`     ${kind}, at a door: the room has ${(await roomsOwn())?.length}: ${(await roomsOwn())?.join(" ")}; left out: ${JSON.stringify(leftOut)}`);
  check(n("the menu comes up there"), await menu(true));
  await shot("at-a-door");
  check(n("at a door, Your look is one of the tabs drawn"), (await drawn()).some((t) => /look/i.test(t)), await drawn());
  check(n("at a door, no tab is left out"), leftOut.length === 0, { leftOut, drawn: await drawn() });
  const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
  await hud.locator('[role="tab"][aria-selected="true"]:visible').first().click({ timeout: 5000 }).catch(() => {});
  for (let i = 0; i < 24 && !/^You$/.test(await chosen()); i++) { const was = await chosen(); await page.keyboard.press("ArrowRight"); await until(async () => (await chosen()) !== was, 2000); }
  const row = hud.getByRole("button", { name: /^Change how you look/ }).first();
  const box = (await until(() => row.isVisible().catch(() => false), 8000)) ? await row.boundingBox() : null;
  check(n('"Change how you look" is on You'), !!box, { chosen: await chosen() });
  if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  const look = await until(async () => /look/i.test(await chosen()), 8000);
  await shot("look-pressed");
  check(n("pressed there, Your look opens"), !!look, { chosen: await chosen(), open: await isOpen() });
  // Rating the place, by real presses: signed in, from the bar; a guest, from the door's row in the list.
  await menu(false);
  const press = async (name, ms = 8000) => {
    const b = hud.getByRole("button", { name }).filter({ visible: true }).first();
    const at = (await until(() => b.isVisible().catch(() => false), ms)) ? (await b.scrollIntoViewIfNeeded().catch(() => {}), await b.boundingBox()) : null;
    if (at) await page.mouse.click(at.x + at.width / 2, at.y + at.height / 2);
    return !!at;
  };
  const rows = () => hud.getByRole("button").filter({ visible: true }).evaluateAll((els) => els.map((e) => (e.getAttribute("aria-label") || e.textContent || "").trim().slice(0, 60)));
  const door = await ask(() => { const h = window.__bitportalTest; return h.doors().find((d) => d.id === h.state.atDoor)?.title ?? null; });
  if (kind === "guest") {
    await menu(true);
    await hud.locator('[role="tab"][aria-selected="true"]:visible').first().click({ timeout: 5000 }).catch(() => {});
    for (let i = 0; i < 24 && !/^Doors$/.test(await chosen()); i++) { const was = await chosen(); await page.keyboard.press("ArrowRight"); await until(async () => (await chosen()) !== was, 2000); }
    check(n("the door they stand at is in Doors"), door !== null && (await press(door)), { door, rows: await rows() });
    check(n("its details offer to rate it"), await press(/^Rate this place/), await rows());
    check(n("and there, to secure their account first, with no stars to press"), !!(await until(() => hud.getByRole("button", { name: /^Secure this account/ }).filter({ visible: true }).first().isVisible().catch(() => false), 5000)) && !(await rows()).some((t) => t.includes("★")), await rows());
    await shot("rate");
  } else {
    check(n("Rate is on the bar at a door"), await press(/^Rate/), await rows());
    const stars = hud.getByRole("button", { name: /★★★★☆/ }).filter({ visible: true }).first();
    check(n("and opens that door's details, on its stars"), !!(await until(() => stars.isVisible().catch(() => false), 8000)) && (await rows()).some((t) => /^Travel here/.test(t)), await rows());
    check(n("which say that a rating is public"), /A rating is public/.test(await hud.innerText().catch(() => "")), await rows());
    await shot("rate");
    await press(/★★★★☆/);
    await until(() => rated.length > 0, 10000);
    check(n("four stars pressed: one rating of that door is signed"), rated.length === 1 && rated[0].tags.some((t) => t[0] === "d" && t[1] === at), rated.map((e) => e.tags));
    check(n("and it says so"), !!(await until(() => ask((t) => window.__bitportalTest.state.said?.startsWith(`You gave ${t} 4 of 5`), door), 8000)), await ask(() => window.__bitportalTest.state.said));
  }
  check(n("no page errors"), errors.length === 0, errors);
  await ctx.close();
};
try {
  await Promise.all(["guest", "signed in", "vr way"].map((k) => visit(k).catch((e) => check(`${k}: ran to its end`, false, String(e).slice(0, 300)))));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
