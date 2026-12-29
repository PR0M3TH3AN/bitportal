// The buttons stay still while somebody arrives in Cyberspace (2026-12-28: a real press on VR started nothing, twice in
// 11 runs of arrive-in-vr.mjs; the bar had moved under it). At a desk with a made-up headset, a guest who opens
// Cyberspace's own address:
//   - watched: from the bar's first sight until 3 s after they are in the room, every key is where it was first seen, with
//     the number it had, and the bar is never gone. Looked at in every frame the page draws, by the page itself. On an
//     upright phone too, which has no VR;
//   - the first key is Home from the start, as it is once they are there;
//   - pressed: VR is seen, and pressed a quarter of a second later where it was seen, as a person does it: with the mouse
//     in one round, with its number key in the next, begun 0 to 3 s after its first sight. Every press starts VR and does
//     nothing else.
// All of it with relays that answer at once, and with relays that answer after 5 s. And a link with a room of its own in it
// (`#room=`): they are asked, the bar has all its places before Join, and the room holds in Cyberspace, at Home and over a
// refresh; until "Join everyone here", in the Room tab, and from then on it is the open room, over the same.
//   - walked: from Cyberspace to the room and back, no page is loaded, and in every frame of it each key that both places
//     have is where it was, and the bar is never gone. While the old bar still stands (the new place's words are held
//     back for that), a press on the key only the old place has does nothing, begun there and ended on what came in its
//     place neither, and one on Chat opens Chat where they are. Then a page that says nothing has no key of the room's.
//
// What is real: a build under its built rules (trials/served.mjs), the kit, the mouse and the keys. Made up: the relays
// (say yes, keep nothing), BitLogin (blank pages: a guest) and the headset (iwer). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/cyberspace-bar-still.mjs        (DIST= another build, SHOTS= pictures, ONLY=walk)
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SEEN_TO_PRESS_MS = 250;

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 1500)}`}`);
};
setTimeout(() => {
  console.error("cyberspace-bar-still: over thirty minutes, stopped: something waited with no end");
  process.exit(2);
}, 30 * 60 * 1000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

/** In the page that draws the bar: each change of it, and where each key stands, looked at in every frame. */
const watchBar = () => {
  if (window.top !== window) return;
  const seen = (window.__bar = []);
  let was = "";
  const look = () => {
    requestAnimationFrame(look);
    const hud = document.querySelector(".shell-menu nswp-hud");
    const root = hud?.shadowRoot ?? hud;
    const keys = [...(root?.querySelectorAll(".hotbar button") ?? [])].filter((b) => b.checkVisibility()).map((b) => {
      const r = b.getBoundingClientRect();
      return { label: (b.getAttribute("aria-label") ?? "").trim(), number: b.querySelector("kbd")?.textContent ?? "", x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) };
    });
    const now = JSON.stringify(keys.map((k) => [k.label, k.number, k.x]));
    if (now === was) return;
    was = now;
    seen.push({ ms: Math.round(performance.now()), keys });
  };
  requestAnimationFrame(look);
};
/** In every frame: what is asked of the browser for sound or a camera, counted. */
const watchAsks = () => {
  window.__media = 0;
  const m = navigator.mediaDevices;
  if (!m?.getUserMedia) return;
  const own = m.getUserMedia.bind(m);
  m.getUserMedia = (...a) => { window.__media++; return own(...a); };
};

/** In the page that draws the bar: with `__hold` set, what the place says of its rows waits until `__letGo`. */
const holdWords = () => {
  if (window.top !== window) return;
  const held = [];
  addEventListener("message", (e) => {
    if (!window.__hold || e.data?.nswp !== "menu" || e.data.world === undefined) return;
    e.stopImmediatePropagation();
    held.push(e);
  });
  window.__letGo = () => {
    window.__hold = false;
    for (const e of held.splice(0)) dispatchEvent(new MessageEvent("message", { data: e.data, origin: e.origin, source: e.source }));
  };
};
/** In the page that draws the bar: how often a held key was heard there again. */
const countRepeats = () => {
  if (window.top === window) addEventListener("keydown", (e) => { if (e.repeat) window.__repeats = (window.__repeats ?? 0) + 1; }, true);
};
const SILENT = "https://silent.example";

async function open(answerAfter, { hash = "", phone = false } = {}) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...(phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1100, height: 700 } }) });
  await ctx.addInitScript(watchBar);
  await ctx.addInitScript(watchAsks);
  await ctx.addInitScript(holdWords);
  await ctx.addInitScript(countRepeats);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => {
    let m;
    try { m = JSON.parse(String(raw)); } catch { return; }
    const say = (words) => setTimeout(() => { try { ws.send(JSON.stringify(words)); } catch { /* closed meanwhile */ } }, answerAfter);
    if (m[0] === "EVENT") say(["OK", m[1]?.id, true, ""]);
    else if (m[0] === "REQ") say(["EOSE", m[1]]);
  }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === SILENT) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>says nothing</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(20); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const bar = () => page.evaluate(() => window.__bar?.at(-1)?.keys ?? []);
  const vr = async () => (await bar()).find((k) => /^(Enter VR|VR)/.test(k.label)) ?? null;
  const state = () => room().evaluate(() => { const s = window.__bitportalTest?.state; return { xr: s?.xr ?? null, room: s?.room ?? null, media: window.__media }; });
  const others = async () => ({
    // The room draws its own chat, in the frame, over which this page has only the bar.
    chat: await room().evaluate(() => [...document.querySelectorAll("nswp-hud")].map((hud) => (hud.shadowRoot ?? hud).querySelector(".chat")?.getAttribute("data-state")).find((x) => x) ?? null),
    media: (await state()).media,
  });
  await page.goto(`${PORTAL}/walk/cyberspace/${phone ? "" : "?xr=emulate"}${hash}`, { timeout: 120000 });
  return { ctx, page, errors, until, bar, vr, state, others };
}

try {
  if (process.env.ONLY !== "walk") {
  for (const [relays, answerAfter, delays] of [["relays that answer", 0, [0, 150, 400, 800, 1500, 3000]], ["slow relays", 5000, [0, 800, 3000]]]) {
    for (const phone of [false, true]) {
      const n = `${relays}, ${phone ? "a phone" : "a desk with a headset"}`;
      const v = await open(answerAfter, { phone });
      const first = await v.until(async () => (await v.bar()).length > 0, 90000);
      check(`${n}: the bar is seen${phone ? "" : ", with VR on it"}`, !!first && (phone || !!(await v.until(v.vr, 30000))), await v.bar());
      const joined = await v.until(async () => (await v.state()).room, 60000);
      check(`${n}: they come to be in the room`, !!joined, await v.state());
      await v.page.waitForTimeout(3000);
      const seen = await v.page.evaluate(() => window.__bar);
      const from = seen.findIndex((s) => s.keys.length > 0);
      const places = (s) => JSON.stringify(s.keys.map((k) => [k.number, k.x]));
      const came = seen.map((s) => ({ ms: s.ms, keys: s.keys.map((k) => `${k.number} ${k.label} ${k.x}`) }));
      check(`${n}: every key stays where it was first seen, with its number, and the bar is never gone`, from >= 0 && seen.slice(from).every((s) => places(s) === places(seen[from])), came);
      check(`${n}: the first key is Home from the start`, from >= 0 && seen.slice(from).every((s) => /^Home/.test(s.keys[0]?.label ?? "")), came);
      console.log(`     ${n}: the bar as it came ${JSON.stringify(came)}; the room ${JSON.stringify(joined).slice(0, 200)}`);
      check(`${n}: no error on the page`, v.errors.length === 0, v.errors);
      await v.ctx.close();
    }

    for (const how of ["the mouse", "its number key"]) {
      for (const delay of delays) {
        const n = `${relays}, VR by ${how}, ${delay} ms after its first sight`;
        const p = await open(answerAfter);
        await p.until(p.vr, 90000);
        await p.page.waitForTimeout(delay);
        const at = await p.vr();
        const before = await p.others().catch(() => null);
        await p.page.waitForTimeout(SEEN_TO_PRESS_MS);
        if (at && how === "the mouse") await p.page.mouse.click(at.x, at.y);
        else if (at) await p.page.keyboard.press(at.number);
        const started = await p.until(async () => (await p.state()).xr === "presenting", 15000);
        // At its first sight of the key the room may not have drawn its chat yet (null). It has by now: waited for, so that "closed" is read and not guessed.
        await p.until(async () => (await p.others()).chat !== null, 10000);
        const after = await p.others().catch(() => null);
        check(`${n}: VR starts, and nothing else is done`, !!at && !!started && !!before && !!after && before.chat !== "open" && after.chat === "closed" && before.media === after.media, { at, before, after, xr: (await p.state()).xr, bar: await p.bar() });
        if (!started && process.env.SHOTS) await p.page.screenshot({ path: join(process.env.SHOTS, `bar-${n.replace(/\W+/g, "-")}.png`) }).catch(() => {});
        await p.ctx.close();
      }
    }
  }

  // A link with a room of its own in it: asked, joined at their own press, and theirs from then on.
  for (const phone of [false, true]) {
    const n = `a link with a room in it, ${phone ? "a phone" : "a desk with a headset"}`;
    const NAME = "trial-room-1";
    const v = await open(0, { hash: `#room=${NAME}`, phone });
    const { page } = v;
    const key = async (label) => (await v.bar()).find((k) => label.test(k.label)) ?? null;
    const press = async (label) => { const k = await key(label); if (k) await (phone ? page.touchscreen.tap(k.x, k.y) : page.mouse.click(k.x, k.y)); return !!k; };
    const place = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    const now = () => place().evaluate(() => { const h = window.__bitportalTest; return { name: h.state.room?.name ?? null, private: h.state.room?.private ?? null, place: h.state.place ?? null, hash: location.hash, path: location.pathname, xr: h.state.xr ?? null }; });
    const stands = async (where) => v.until(async () => (await now()).place === where && (await place().evaluate(() => window.__bitportalTest.crossing())) === "none", 60000);
    await v.until(() => key(/^Join the room/), 90000);
    if (!phone) await v.until(v.vr, 30000);
    await stands("cyberspace");
    await page.waitForTimeout(6000);
    check(`${n}: nobody is joined before they press Join`, (await now()).name === null, await now());
    await press(/^Chat/);
    await page.waitForTimeout(600);
    check(`${n}: a press on a key that waits for it does nothing else`, (await now()).name === null && (await v.others()).chat !== "open" && (await v.others()).media === 0, { ...(await now()), ...(await v.others()) });
    const pressed = await press(/^Join the room/);
    const joined = await v.until(async () => { const s = await now(); return s.name?.startsWith(NAME) ? s : null; }, 30000);
    await page.waitForTimeout(3000);
    const after = await now();
    check(`${n}: Join puts them in the link's room, and they stay in it`, pressed && !!joined && !!after.name?.startsWith(NAME) && after.private === true, after);
    const seen = await page.evaluate(() => window.__bar);
    const from = seen.findIndex((s) => s.keys.length > 0);
    const places = (s) => JSON.stringify(s.keys.map((k) => [k.number, k.x]));
    check(`${n}: every key stays where it was first seen, over Join too`, from >= 0 && seen.slice(from).every((s) => places(s) === places(seen[from])), seen.map((s) => ({ ms: s.ms, keys: s.keys.map((k) => `${k.number} ${k.label} ${k.x}`) })));
    // Home, which is the Room; and the page loaded again there.
    await press(/^Home/);
    await stands("room");
    await page.waitForTimeout(3000);
    const home = await now();
    check(`${n}: Home, in the Room, they are in it still, and the address says so`, !!home.name?.startsWith(NAME) && home.private === true && home.path === "/walk/" && home.hash === `#room=${NAME}`, home);
    await page.reload({ timeout: 120000 });
    const again = await v.until(async () => { const s = await now(); return s.name ? s : null; }, 60000);
    await page.waitForTimeout(3000);
    const last = await now();
    check(`${n}: and after a refresh`, !!again && !!last.name?.startsWith(NAME) && last.private === true, { again, last });
    // Into Cyberspace with it, said on arriving; and then everyone's room, from the Room tab. A desk's room holds the mouse
    // once the menu has closed, so from here its keys are pressed by their numbers.
    const byKey = async (label) => { const k = await v.until(() => key(label), 15000); if (k) await (phone ? page.touchscreen.tap(k.x, k.y) : page.keyboard.press(k.number)); return !!k; };
    const hears = () => place().evaluate(() => { window.__said = []; window.__bitportalTest.controls.onSay((text) => window.__said.push(text)); });
    await hears();
    await byKey(/^Go to Cyberspace/);
    await stands("cyberspace");
    await page.waitForTimeout(2000);
    const walked = { ...(await now()), said: await place().evaluate(() => window.__said) };
    check(`${n}: walking into Cyberspace they are in it still, and are told so`, !!walked.name?.startsWith(NAME) && walked.private === true && walked.said.includes("You're still in your private room. Only people with its link are here."), walked);
    const hud = page.locator(".shell-menu");
    if (phone) await hud.getByRole("button", { name: /^Menu/ }).tap({ timeout: 10000 }).catch(() => {});
    else await page.keyboard.press("m");
    const chosen = hud.locator('[role="tab"][aria-selected="true"]:visible').first();
    await chosen.click({ timeout: 10000 }).catch(() => {});
    const tab = () => chosen.innerText({ timeout: 3000 }).then((x) => x.trim(), () => "");
    for (let i = 0; i < 24 && (await tab()) !== "Room"; i++) { await page.keyboard.press("ArrowRight"); await page.waitForTimeout(300); }
    // The room's line stays about five seconds, less than the way to this tab may take: said again, so that it is up here.
    await place().evaluate(() => window.__bitportalTest.controls.say("You're still in your private room. Only people with its link are here."));
    await page.waitForTimeout(300);
    if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `bar-link-${phone ? "phone" : "desk"}-room-tab.png`) }).catch(() => {});
    // Right after Leave, the microphone and Chat, which the kit puts first, and in sight as the tab opens: nothing of the row is under the menu's edge or under the note.
    const sight = await hud.getByRole("button", { name: "Join everyone here" }).first().evaluate((el) => {
      const r = el.getBoundingClientRect(), root = el.getRootNode();
      const shown = [...root.querySelectorAll("button")].filter((b) => b.getBoundingClientRect().height > 0);
      const at = [r.top + 4, r.bottom - 4].map((y) => el.contains(root.elementFromPoint(r.left + r.width / 2, y)));
      return { at, top: Math.round(r.top), bottom: Math.round(r.bottom), after: shown.slice(0, shown.indexOf(el)).slice(-3).map((b) => b.textContent?.trim().slice(0, 40) ?? "") };
    }, null, { timeout: 5000 }).catch((e) => ({ at: [false], error: String(e).slice(0, 160) }));
    const note = await hud.getByText("You're still in your private room").first().isVisible().catch(() => false);
    check(`${n}: "Join everyone here" comes directly after the room's own keys (Leave, Mic, Chat), in sight without scrolling${phone ? ", with the note up" : ""}`, sight.at.every(Boolean) && ["Leave the room", "Turn microphone", "Chat"].every((t, i) => sight.after?.[i]?.startsWith(t)) && (!phone || note), { ...sight, note });
    const everyone = await hud.getByRole("button", { name: "Join everyone here" }).first().click({ timeout: 10000 }).then(() => true, (e) => String(e).slice(0, 200));
    const isOpen = (at) => at.name !== null && !at.name.startsWith(NAME) && at.private === false && at.hash === "";
    const inOpen = async () => { await v.until(async () => isOpen(await now()), 30000); await page.waitForTimeout(2000); return now(); };
    const all = await inOpen();
    check(`${n}: "Join everyone here" puts them in Cyberspace's open room, and the link's is gone from the address`, everyone === true && isOpen(all), { everyone, tab: await tab(), all });
    check(`${n}: and the row goes with it`, (await hud.getByRole("button", { name: "Join everyone here" }).count()) === 0);
    await page.keyboard.press("Escape");
    await page.waitForTimeout(800);
    await byKey(/^Leave the room/);
    const left = await v.until(async () => (await now()).name === null, 10000);
    await byKey(/^Join the room/);
    const back = await inOpen();
    check(`${n}: Leave and Join: the open room`, !!left && isOpen(back), { left, back });
    await byKey(/^Home/);
    await stands("room");
    const homeOpen = await inOpen();
    check(`${n}: Home: the open room`, isOpen(homeOpen) && homeOpen.path === "/walk/", homeOpen);
    await page.reload({ timeout: 120000 });
    await v.until(async () => (await now()).name, 60000);
    const afresh = await inOpen();
    check(`${n}: and after a refresh, the open room`, isOpen(afresh), afresh);
    check(`${n}: no error on the page`, v.errors.length === 0, v.errors);
    if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `bar-link-${phone ? "phone" : "desk"}.png`) }).catch(() => {});
    await v.ctx.close();
  }
  }

  // From Cyberspace to the room and back, on foot as it were: no page is loaded.
  for (const phone of [false, true]) {
    const n = `walked, ${phone ? "a phone" : "a desk with a headset"}`;
    const v = await open(0, { phone });
    const { page } = v;
    const place = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
    const now = () => place().evaluate(() => { const h = window.__bitportalTest; return { place: h.state.place ?? null, crossing: h.crossing(), room: h.state.room?.name ?? null }; });
    const stands = (where) => v.until(async () => { const s = await now(); return s.place === where && s.crossing === "none" && s.room !== null; }, 60000);
    const key = async (label) => (await v.bar()).find((k) => label.test(k.label)) ?? null;
    // The desk's room holds the mouse, so its keys are pressed by their numbers.
    const press = async (k) => { if (k) await (phone ? page.touchscreen.tap(k.x, k.y) : page.keyboard.press(k.number)); return !!k; };
    /** The keys both places have, by what they are and not by what they say now. */
    const ids = [["room", /(the room|room…)$/], ["mic", /microphone/i], ["chat", /^Chat/], ["vr", /VR/], ["jump", /^Jump/]];
    const kept = (s) => Object.fromEntries(ids.map(([id, label]) => [id, s.keys.find((k) => label.test(k.label))]).filter(([, k]) => k).map(([id, k]) => [id, `${k.number} ${k.x}`]));
    const walk = async (to, label) => {
      await page.waitForTimeout(3000);
      const from = await page.evaluate(() => window.__bar.length - 1);
      const colour = () => page.evaluate(() => { const hud = document.querySelector(".shell-menu nswp-hud"); return hud ? getComputedStyle(hud).getPropertyValue("--accent").trim() : ""; });
      const before = await colour();
      const loads = await place().evaluate(() => performance.timeOrigin);
      const pressed = await press(await v.until(() => key(label), 15000));
      const there = await stands(to);
      await page.waitForTimeout(3000);
      const seen = (await page.evaluate(() => window.__bar)).slice(from);
      const first = kept(seen[0]), last = kept(seen.at(-1));
      const both = Object.keys(first).filter((id) => id in last);
      const moved = seen.filter((s) => { const k = kept(s); return both.some((id) => k[id] !== first[id]); });
      const came = seen.map((s) => ({ ms: s.ms, keys: s.keys.map((k) => `${k.number} ${k.label} ${k.x}`) }));
      check(`${n}, to ${to}: they come there, and no page is loaded`, pressed && !!there && loads === (await place().evaluate(() => performance.timeOrigin)), await now());
      check(`${n}, to ${to}: the room's keys, Chat and the microphone are in both`, ["room", "mic", "chat"].every((id) => both.includes(id)), came);
      check(`${n}, to ${to}: every key both places have stays where it is, and the bar is never gone`, moved.length === 0, came);
      const after = await colour();
      check(`${n}, to ${to}: the menu keeps the room's colour`, before !== "" && after === before, { before, after });
      console.log(`     ${n}, to ${to}: the bar as it came ${JSON.stringify(came).slice(0, 1200)}`);
    };
    await stands("cyberspace");
    if (!phone) await v.until(v.vr, 30000);
    await walk("room", /^Home/);
    await walk("cyberspace", /^Go to Cyberspace/);

    // The old bar, held: they stand in Cyberspace, and it still shows the room's.
    await press(await key(/^Home/));
    await stands("room");
    await page.waitForTimeout(3000);
    const old = await key(/^Go to Cyberspace/);
    await page.evaluate(() => { window.__hold = true; });
    await press(old);
    await stands("cyberspace");
    const still = await key(/^Go to Cyberspace/);
    check(`${n}, the old bar held: it stands in Cyberspace too`, !!still && still.x === old?.x, await v.bar());
    const walks = () => place().evaluate(() => { window.__went = []; const look = () => { const h = window.__bitportalTest, s = `${h.state.place} ${h.crossing()}`; if (window.__went.at(-1) !== s) window.__went.push(s); requestAnimationFrame(look); }; look(); });
    const went = () => place().evaluate(() => window.__went);
    await walks();
    if (still) await press(still);
    await page.waitForTimeout(2500);
    check(`${n}, the old bar held: a press on the key only the room has does nothing`, !!still && JSON.stringify(await went()) === JSON.stringify(["cyberspace none"]), await went());
    const holdAgain = async (next) => {
      await press(next);
      await stands("room");
      await page.waitForTimeout(3000);
      await page.evaluate(() => { window.__hold = true; });
      await press(await key(/^Go to Cyberspace/));
      await stands("cyberspace");
    };
    if (!phone) {
      // Its number held down in the page that draws the bar, over the change: it repeats, and the new key has that number.
      const focus = (label) => page.evaluate((l) => { const hud = document.querySelector(".shell-menu nswp-hud"); [...(hud?.shadowRoot ?? hud).querySelectorAll(".hotbar button")].find((b) => b.getAttribute("aria-label")?.startsWith(l))?.focus(); }, label);
      await page.evaluate(() => { window.__repeats = 0; });
      await focus("Go to Cyberspace");
      if (still) await page.keyboard.down(still.number);
      await page.evaluate(() => window.__letGo());
      const next = await v.until(() => key(/^Home/), 10000);
      await focus("Home");
      if (still) { await page.keyboard.down(still.number); await page.keyboard.up(still.number); }
      await page.waitForTimeout(2500);
      const repeats = await page.evaluate(() => window.__repeats);
      check(`${n}: a number key held from the old key to the one that came there does nothing`, !!still && next?.number === still.number && repeats === 1 && JSON.stringify(await went()) === JSON.stringify(["cyberspace none"]), { still, next, repeats, went: await went() });
      await holdAgain(next);
    } else {
      // Begun on the old key, ended on the one that came in its place.
      const cdp = await v.ctx.newCDPSession(page);
      if (still) await cdp.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: still.x, y: still.y }] });
      await page.evaluate(() => window.__letGo());
      const next = await v.until(() => key(/^Home/), 10000);
      if (still) await cdp.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await page.waitForTimeout(2500);
      check(`${n}: a press begun on the old key and ended on the one that came there does nothing`, !!still && !!next && Math.abs(next.x - still.x) < 30 && JSON.stringify(await went()) === JSON.stringify(["cyberspace none"]), { still, next, went: await went() });
      await holdAgain(next);
    }
    const chat = await key(/^Chat/);
    const closed = (await v.others()).chat;
    await press(chat);
    await page.waitForTimeout(500);
    await page.evaluate(() => window.__letGo());
    const opened = await v.until(async () => (await v.others()).chat === "open", 10000);
    check(`${n}, the old bar held: Chat opens Chat, in Cyberspace`, !!chat && closed === "closed" && !!opened && (await now()).place === "cyberspace", { closed, ...(await v.others()), ...(await now()) });
    if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `bar-walked-${phone ? "phone" : "desk"}.png`) }).catch(() => {});

    // A page that never says a word, put in the frame as a door would: nothing of the room's menu over it.
    await page.evaluate((to) => { document.getElementById("view").src = to; }, SILENT);
    const gone = await v.until(async () => !(await v.bar()).some((k) => ids.slice(0, 3).some(([, label]) => label.test(k.label))), 10000);
    check(`${n}: over a page that says nothing, none of the room's keys stay`, page.frames().some((f) => f.url().startsWith(SILENT)) && !!gone, await v.bar());
    check(`${n}: no error on the page`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  }
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
