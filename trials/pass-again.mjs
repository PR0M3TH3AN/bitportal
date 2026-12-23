// Signed in, and the pass that names them in their own room doesn't come: BitLogin is busy, or doesn't answer. What the
// visitor is told, and whether they are themselves again without loading the page (src/walk/pass-again.ts).
//
//   npm run build && npm run trial -- trials/pass-again.mjs        (about a minute and a half: the first wait is real)
//   SHOTS=<folder> …                                               pictures of the line, and of You
//
// Five visits side by side:
//   slow    the first pass is refused with `why: "slow"`, the next is signed; their microphone, turned on with a press
//           meanwhile (Chrome's made-up one), is still on after;
//   silent  signed in when last here, and BitLogin's frame says nothing at all; a frame made later answers;
//   no      the pass is refused with no reason: that is a no, and is never asked again;
//   late    the pass comes a moment after the room was joined: named by themselves, with nothing said of waiting;
//   guest   they chose to go about as a guest: no pass is asked for, and nothing is said.
//
// Real: this checkout's build, BitLogin's own client in it, a real Chrome, the minute's wait. Made up: BitLogin's signer
// page (a stand-in, signing with a key made here and forgotten), the relays. Nothing reaches the network.
import { existsSync } from "node:fs";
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
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => { console.error("pass-again: over four minutes, stopped"); process.exit(2); }, 4 * 60_000).unref();

/** BitLogin's signer page: signed in, with all that is asked for allowed. `__pass` says what comes of a pass. */
const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
let permissions;
const state = (id) => ({ t: "state", ...(id ? { id } : {}), unlocked: true, pubkey: ${JSON.stringify(ME)}, name: "Ada", guest: false, taken: true, familyTaken: true, canAsk: true, until: Math.floor(Date.now() / 1000) + 86400, remembered: true, ...(permissions ? { permissions } : {}) });
(async () => {
  // A frame that says nothing says nothing for good: only one made afresh, later, may answer.
  if (!(await window.__answers())) return;
  addEventListener("message", async (e) => {
    const d = e.data;
    if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
    if (d.t === "want" && d.permissions) permissions = d.permissions;
    if (d.t === "state" || d.t === "want") return say(state(d.id));
    if (d.t === "sign" && d.event && d.event.kind === ${PASS}) return say({ id: d.id, ...(await window.__pass({ ...d.event, tags: [...d.event.tags, ["bitlogin:site", SITE]] })) });
    say({ t: "refused", id: d.id });
  });
  say({ t: "ready" });
  say(state());
})();
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"] });
const visit = async (kind) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 760 } });
  await ctx.grantPermissions(["microphone"], { origin: PORTAL });
  let answers = kind !== "silent";
  const passes = [];
  let given = null;
  let inRoom = () => {};
  const joinedOnce = new Promise((done) => (inRoom = done));
  await ctx.exposeFunction("__answers", () => answers);
  await ctx.exposeFunction("__pass", async (t) => {
    passes.push(Date.now());
    // A second after they are in the room; and before the eight after which the room says that it waits.
    const sleep = (ms) => new Promise((done) => setTimeout(done, ms));
    if (kind === "late") await Promise.race([joinedOnce.then(() => sleep(1000)), sleep(7000)]);
    given = Date.now();
    if (kind === "no") return { t: "refused" };
    if (kind === "slow" && passes.length === 1) return { t: "refused", why: "slow" };
    return { t: "signed", event: core.finalizeEvent({ kind: t.kind, created_at: t.created_at, tags: t.tags, content: t.content }, key) };
  });
  await ctx.addInitScript(([me, guest]) => {
    if (location.origin !== "https://portal.bitblocks.network") return;
    if (!localStorage.getItem("trial")) {
      localStorage.setItem("trial", "1");
      localStorage.setItem("bitportal:signed-in", JSON.stringify({ pubkey: me, name: "Ada", until: 0 }));
      if (guest) localStorage.setItem("bitportal:as-guest", "1");
    }
    if (!location.pathname.startsWith("/walk/")) return;
    // Every line the room says, with when.
    window.__said = [];
    const look = () => {
      const c = window.__bitportalTest?.controls;
      if (!c) return setTimeout(look, 20);
      c.onSay((text, more) => window.__said.push({ at: Date.now(), text: [text, more].filter(Boolean).join(" ") }));
    };
    look();
  }, [ME, kind === "guest"]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""])); if (m[0] === "REQ") { if (theirs(m.slice(2))) ws.send(JSON.stringify(["EVENT", m[1], PROFILE])); ws.send(JSON.stringify(["EOSE", m[1]])); } } catch { /* not a relay's word */ } }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: u.pathname === "/signer/" ? signerPage : "<!doctype html>" });
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  let loads = 0;
  page.on("framenavigated", (f) => { if (new URL(f.url(), PORTAL).pathname.startsWith("/walk/")) loads++; });
  const opened = Date.now();
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60000 });
  const room = () => page.frames().find((f) => { try { return f !== page.mainFrame() && new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ask = (fn) => room()?.evaluate(fn).catch(() => null);
  const until = async (fn, ms) => { for (const end = Date.now() + ms; Date.now() < end; ) { const got = await fn(); if (got) return got; await new Promise((r) => setTimeout(r, 200)); } return null; };
  const said = async (re) => ((await ask(() => window.__said)) ?? []).find((s) => re.test(s.text));
  const you = () => ask(() => { const s = window.__bitportalTest.controls.view().sections.find((x) => x.id === "you"); return s?.note ?? ""; });
  const where = () => ask(() => window.__bitportalTest.where());
  const shot = async (name) => { if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `pass-${kind}-${name}.png`) }); };
  const all = async () => ((await ask(() => window.__said)) ?? []).map((s) => `${Math.round((s.at - opened) / 100) / 10}s ${s.text}`);
  const WAITS = /The room sees you as a guest for a moment/;
  const joined = await until(() => ask(() => window.__bitportalTest?.controls?.view().sections.flatMap((x) => x.items).some((i) => i.label === "Leave the room")), 50000);
  const joinedAt = Date.now();
  inRoom();
  check(`${kind}: in the room`, !!joined);
  if (kind === "slow" || kind === "silent") {
    const line = await until(() => said(WAITS), 40000);
    // Said is not yet seen: a line fades in over a moment on the page that keeps the screen. Counted once nothing it
    // stands in is see-through any more, and all of it is on the screen.
    const drawn = (words) => until(() => page.getByText(words).evaluateAll((els) => els.some((el) => {
      const r = el.getBoundingClientRect();
      if (!r.width || r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight) return false;
      for (let n = el; n; n = n.parentElement ?? n.getRootNode().host ?? null) if (Number(getComputedStyle(n).opacity) < 0.99 || getComputedStyle(n).visibility !== "visible") return false;
      return true;
    })).catch(() => false), 5000);
    check(`${kind}: the line is on the screen`, !!(await drawn(WAITS)));
    await shot("line");
    check(`${kind}: told at once that the room sees a guest, and why`, !!line && (kind === "slow" ? /is busy, trying again/ : /isn't answering, trying again/).test(line.text), { line, all: await all() });
    if (line) console.log(`     ${kind}: said ${Math.round((line.at - opened) / 100) / 10} s after the page was opened`);
    check(`${kind}: You says it too`, WAITS.test((await you()) ?? ""), await you());
    await ask(() => window.__bitportalTest.hud.setOpen(true, "you"));
    await new Promise((r) => setTimeout(r, 900));
    await shot("you");
    const mic = () => ask(() => window.__bitportalTest.controls.view().sections.flatMap((x) => x.items).find((i) => i.id === "room-mic")?.label ?? null);
    // Mic is pressed while the menu is up: as it closes, the mouse looks round again and presses are the room's.
    if (kind === "slow") {
      const button = page.locator(".shell-menu .hotbar button", { hasText: "Mic" }).first();
      const box = await button.boundingBox({ timeout: 10000 }).catch(() => null);
      if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      check("slow: the microphone on, by a press, while a guest", !!(await until(async () => (await mic()) === "Turn microphone off", 10000)), { box, mic: await mic() });
    }
    await ask(() => window.__bitportalTest.hud.setOpen(false));
    const [at, was] = [await where(), loads];
    answers = true;
    const back = await until(() => said(/The room sees you as Ada now/), 100000);
    if (back) await drawn(/The room sees you as Ada now/);
    await shot("named");
    check(`${kind}: named again in the room, by itself`, !!back, { passes: passes.map((p) => p - opened), all: await all() });
    if (kind === "slow") check("slow: asked again about a minute later, once", passes.length === 2 && passes[1] - passes[0] > 55000, passes.map((p) => p - opened));
    if (kind === "slow") {
      await until(async () => (await mic()) === "Turn microphone off", 5000);
      check("slow: the microphone is still on, once named", (await mic()) === "Turn microphone off" && !(await said(/microphone is off now/)), { mic: await mic(), all: await all() });
    }
    check(`${kind}: You no longer says it`, !WAITS.test((await you()) ?? "") && !!back, await you());
    check(`${kind}: in the same place, the page not loaded again`, loads === was && JSON.stringify(at) === JSON.stringify(await where()), { loads, was, at, now: await where() });
    check(`${kind}: told of the wait once`, ((await ask(() => window.__said)) ?? []).filter((s) => WAITS.test(s.text)).length === 1, await all());
  } else if (kind === "late") {
    const back = await until(() => said(/The room sees you as Ada now/), 20000);
    console.log(`     late: in the room ${joinedAt - opened} ms after the page was opened, the pass asked for at ${passes.map((p) => p - opened)} and given at ${given && given - opened}, named at ${back ? back.at - opened : "never"}`);
    check("late: the pass came after they were in the room", given !== null && given > joinedAt, { joined: joinedAt - opened, given: given && given - opened });
    check("late: named in the room, by itself", !!back, await all());
    check("late: once, and nothing said of waiting", ((await ask(() => window.__said)) ?? []).filter((s) => /The room sees you as/.test(s.text)).length === 1 && !(await said(WAITS)), await all());
    await shot("named");
  } else {
    await new Promise((r) => setTimeout(r, 75000));
    check(kind === "no" ? "no: asked once, never again" : "guest: no pass is asked for", passes.length === (kind === "no" ? 1 : 0), passes.map((p) => p - opened));
    check(`${kind}: nothing said of waiting`, !(await said(/as a guest for a moment/)) && !WAITS.test((await you()) ?? ""), await all());
  }
  console.log(`     ${kind}, all that was said: ${JSON.stringify(await all())}`);
  check(`${kind}: no page errors`, errors.length === 0, errors);
  await ctx.close();
};
try {
  await Promise.all(["slow", "silent", "no", "guest", "late"].map((k) => visit(k).catch((e) => check(`${k}: ran to its end`, false, String(e).slice(0, 300)))));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
