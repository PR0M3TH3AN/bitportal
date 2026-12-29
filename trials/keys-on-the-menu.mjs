// Writing in a headset (kit 0.182.0; src/walk/main.ts): a field of the menu is written in on the menu itself, with its
// keys under it, and a keyboard for anything else still puts the menu away.
//   - a field of the menu, pressed: the menu stays, and the keys are on it; a key is typed as the trigger goes down;
//   - another field pressed while the keys are up: it takes the first one's place, whose words wait and go nowhere;
//   - its words sent with Done: they reach that field alone, and the menu is still there; the first one's are there again;
//   - a field for a number, holding one: it opens with what it holds, on the number keys, on the menu;
//   - a keyboard that isn't the menu's: the open menu goes away, and its keys are on a sheet of their own;
//   - Cyberspace's search box, pressed: the same sheet, and what is typed is searched for.
//
// What is real: this checkout's build (trials/served.mjs), the kit, a real Chrome, the room's rays and frame loop, every
// press a trigger on what is pointed at. Made up: the headset (iwer), the relays (nothing to say), BitLogin (a blank
// page). Set by the room's test aid: the menu put up, a tab "Trial" with three fields in it (the room has no tab of its own
// with more than one for somebody not signed in), and the one keyboard asked for by nobody's press.
//
//   npm run build && SHOTS=/some/folder npm run trial -- trials/keys-on-the-menu.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { pointRight, whereIs } from "./arm-menu.mjs";
import { SEALED } from "./sealed.mjs";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS;
const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => { console.error("keys-on-the-menu: over eight minutes, stopped"); process.exit(2); }, 8 * 60_000).unref();

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const errors = [];
const visit = async (path) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  await ctx.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL) return portal(route, url.pathname);
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    return route.abort();
  });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(100); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? page.mainFrame();
  const at = (fn, a) => room().evaluate(fn, a);
  await page.goto(`${PORTAL}${path}`, { timeout: 120000 });
  await until(() => at(() => window.__bitportalTest?.state?.ready === true), 120000);
  await until(async () => {
    for (const f of page.frames()) for (const b of [f.locator("#nswp-enter-vr"), f.getByRole("button", { name: /Enter VR/ }).first()]) {
      const box = (await b.isVisible().catch(() => false)) ? await b.boundingBox() : null;
      if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; }
    }
    return false;
  }, 30000);
  const presenting = !!(await until(() => at(() => window.__bitportalTest.state.xr === "presenting"), 30000));
  /** How the keyboard and the menu stand. */
  const now = () => at(() => {
    const { panels, console: menu } = window.__bitportalTest;
    const k = panels.keyboard;
    return { open: k.open, inMenu: k.inMenu, value: k.info().value, keys: k.info().keys, ownSheet: k.group.visible, menuOpen: menu.open, menuSeen: menu.group.visible, wrote: window.__wrote ?? null };
  });
  const pull = (down) => at((down) => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", down), down);
  /** The right hand on a thing that may still be moving into place: pointed at until it has stood still. */
  const aim = async (where) => {
    let last = null;
    const still = await until(async () => {
      const to = await where();
      if (!to) return null;
      const same = last && Math.hypot(...to.map((n, i) => n - last[i])) < 0.001;
      last = to;
      await pointRight(at, to);
      await wait(200);
      return same ? to : null;
    }, 10000);
    return still;
  };
  /** A whole press there; what stood while the trigger was down. */
  const press = async (where) => {
    if (!(await aim(where))) return null;
    await pull(1);
    await wait(150);
    const held = await now();
    await pull(0);
    await wait(300);
    return held;
  };
  const row = (label) => press(() => whereIs(at, label));
  const key = (id) => press(() => at((id) => window.__bitportalTest.panels.pointOf(`kb:${id}`)?.toArray() ?? null, id));
  const type = async (...ids) => { for (const id of ids) if (!(await key(id))) check(`the key ${id} is there`, false, await now()); };
  // The headset's view alone. On a computer's screen a flat menu stands over it: the shell's, in the page around the room (the
  // room has one of its own, unseen there). Both are taken away for the picture, by the element's own style: a sheet of styles
  // put in from outside (Playwright's `style`) is refused by the pages' rules.
  const flat = async (shown) => {
    for (const f of page.frames()) await f.evaluate((shown) => {
      for (const h of document.querySelectorAll("nswp-hud")) if (shown) h.style.removeProperty("display"); else h.style.setProperty("display", "none", "important");
    }, shown).catch(() => {});
  };
  /** What stands in sight at the places the flat menu, its bar and its head take, from the outermost page inwards. */
  const inSight = async () => {
    const seen = [];
    for (const f of page.frames()) if (f === page.mainFrame() || f === room()) seen.push(...await f.evaluate(() => [[0.5, 0.35], [0.5, 0.9], [0.05, 0.05], [0.5, 0.04]].map(([x, y]) => document.elementFromPoint(innerWidth * x, innerHeight * y)?.tagName ?? "nothing")));
    return seen;
  };
  const shot = async (name) => {
    if (!SHOTS) return;
    await flat(false);
    await wait(500);
    const seen = await inSight();
    check(`picture ${name}: nothing of the page stands over the headset's view`, seen.every((t) => t === "IFRAME" || t === "CANVAS"), seen);
    await page.screenshot({ path: join(SHOTS, `keys-on-the-menu-${name}.png`) });
    await flat(true);
  };
  return { ctx, at, wait, until, presenting, now, row, key, type, press, shot };
};

try {
  const v = await visit("/walk/?xr=emulate");
  check("in the made-up headset: presenting", v.presenting);
  await v.until(() => v.at(() => window.__bitportalTest.crossing() === "none"), 30000);
  await v.at(() => {
    const h = window.__bitportalTest;
    window.__wrote = [];
    h.controls.addSection({ id: "trial", label: "Trial", icon: "chat" });
    for (const [id, label] of [["trial-first", "First words"], ["trial-second", "Second words"]])
      h.controls.add({ id, section: "trial", kind: "field", about: "the trial", label, act: (typed) => void window.__wrote.push([id, typed ?? null]) });
    h.controls.add({ id: "trial-number", section: "trial", kind: "field", fits: "number", holds: () => "12", label: "A number", act: (typed) => void window.__wrote.push(["trial-number", typed ?? null]) });
    h.teleport(0, 0);
    h.console.setOpen(true, "here");
    h.controls.signal("show:trial");
  });
  await v.wait(900);

  // The lower field first: while it is written in, the rows above it stay on the menu.
  check("a field of the menu is there to press", !!(await v.row("Second words")), await v.now());
  let s = await v.now();
  check("pressed: the keys are up on the menu, which stays", s.open && s.inMenu && !s.ownSheet && s.menuOpen && s.menuSeen, s);
  const held = await v.key("o");
  check("a key is typed as the trigger goes down", /^o$/i.test(held?.value ?? ""), held);
  s = await v.now();
  check("and once, not again as it is let go", /^o$/i.test(s.value), s);
  await v.type("w", "l");
  s = await v.now();
  check("the words are what was typed", /^owl$/i.test(s.value), s);
  await v.shot("written-in");

  check("the other field can be pressed with the keys up", !!(await v.row("First words")), await v.now());
  s = await v.now();
  check("it takes the keys, empty, on the menu still there", s.open && s.inMenu && s.value === "" && s.menuOpen && s.menuSeen, s);
  check("and the first one's words went nowhere", s.wrote.length === 0, s);
  await v.type("h", "i");
  await v.key("done");
  s = await v.now();
  check("sent with Done: they reach that field alone", s.wrote.length === 1 && s.wrote[0][0] === "trial-first" && /^hi$/i.test(s.wrote[0][1]), s);
  check("the keys are gone, and the menu is there", !s.open && s.menuOpen && s.menuSeen, s);
  await v.shot("sent");
  await v.row("Second words");
  s = await v.now();
  check("the words not sent are there again in their field", s.open && /^owl$/i.test(s.value), s);
  await v.key("close");
  s = await v.now();
  check("closed: nothing more was sent", !s.open && s.wrote.length === 1 && s.menuOpen, s);

  // What a row says of its field comes all the way to the keyboard (`consoleAsk` hands the question on whole).
  await v.row("A number");
  s = await v.now();
  check("a field for a number: on the menu, opened with what it holds", s.open && s.inMenu && s.menuOpen && s.value === "12", s);
  check("and on the number keys: digits, and no letters", s.keys.includes("7") && !s.keys.includes("q"), s.keys);
  await v.shot("a-number");
  await v.type("7");
  await v.key("done");
  s = await v.now();
  check("a digit typed and sent: the number reaches that field", s.wrote.length === 2 && s.wrote[1][0] === "trial-number" && s.wrote[1][1] === "127", s);

  // Not the menu's own, with the menu open: as the room's list of doors asks for words.
  await v.at(() => void window.__bitportalTest.panels.keyboard.ask({ title: "Not the menu's" }).then((words) => (window.__other = words)));
  await v.wait(900);
  s = await v.now();
  check("a keyboard that isn't the menu's: the menu goes away, and the keys are on a sheet of their own", s.open && !s.inMenu && s.ownSheet && !s.menuOpen && !s.menuSeen, s);
  await v.shot("not-the-menus");
  await v.type("o", "k");
  await v.key("done");
  check("and what is typed there comes to who asked", /^ok$/i.test((await v.until(() => v.at(() => window.__other ?? null), 5000)) ?? ""), await v.now());
  await v.ctx.close();

  const c = await visit("/walk/cyberspace/?xr=emulate");
  check("Cyberspace, in the made-up headset: presenting", c.presenting);
  check("inside", !!(await c.until(() => c.at(() => !!window.__bitportalTest.cyberspace?.()?.inside && window.__bitportalTest.crossing() === "none"), 60000)));
  await c.wait(3000);
  const box = () => c.at(() => window.__bitportalTest.pressables().find((x) => x.say.startsWith("Type what to search for")) ?? null);
  const found = await c.until(box, 15000);
  check("the search box is there", !!found);
  if (found) {
    await c.at((x) => {
      const l = Math.hypot(x.facing[0], x.facing[2]) || 1;
      const [sx, sz] = [x.at[0] + (x.facing[0] / l) * 1.2, x.at[2] + (x.facing[2] / l) * 1.2];
      window.__bitportalTest.teleport(sx, sz);
      window.__bitportalTest.face((Math.atan2(-(x.at[0] - sx), -(x.at[2] - sz)) * 180) / Math.PI);
    }, found);
    await c.wait(900);
    await c.press(async () => (await box())?.at ?? null);
    await c.until(async () => (await c.now()).open, 5000);
    s = await c.now();
    check("pressed: its keys are on a sheet of their own, with no menu beside them", s.open && !s.inMenu && s.ownSheet && !s.menuSeen, s);
    await c.type("o", "w", "l");
    await c.key("done");
    const query = await c.until(() => c.at(() => (/^owl$/i.test(window.__bitportalTest.cyberspace().query ?? "") ? window.__bitportalTest.cyberspace().query : null)), 5000);
    check("and what was typed is searched for", !!query, await c.at(() => window.__bitportalTest.cyberspace().query ?? null));
    await c.shot("cyberspace");
  }
  await c.ctx.close();
  check("no page errors", errors.length === 0, errors);
} catch (e) {
  check("ran to the end", false, String(e).slice(0, 600));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
