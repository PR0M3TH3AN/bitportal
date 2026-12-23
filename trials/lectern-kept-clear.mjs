// A line said in a headset while Cyberspace's lectern is read: it hangs over the lectern's top edge, never over its words.
//   - standing and seated, at the lectern and looking at its face: the line's drawn part is above the lectern's top edge
//     as the eyes see it, and within 20 degrees over level;
//   - looking away from it, the line hangs where it always did, in front of the eyes and a little below them.
// Pictures of each to SHOTS, never committed. LECTERN_DIST: another build (main's, for the "before").
//
// What is real: the build under its built rules (trials/served.mjs), the kit in it, the press on Enter VR. Made up: the
// relays (nothing to say), BitLogin (blank pages: a guest), the headset (iwer), and the line, said by the trial.
//
//   npm run build && npm run trial -- trials/lectern-kept-clear.mjs
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = process.env.LECTERN_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp";
const TAG = process.env.LECTERN_TAG ?? "after";
mkdirSync(SHOTS, { recursive: true });

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network") return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  await page.goto(`${PORTAL}/walk/cyberspace/?xr=emulate`, { timeout: 120000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  await until(async () => ((await ev(() => window.__bitportalTest.cyberspace?.()))?.inside ? true : null), 30000);
  await page.waitForTimeout(2500);
  await ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
  await until(async () => {
    for (const f of page.frames()) {
      const b = f.getByRole("button", { name: /Enter VR/ }).first();
      const box = (await b.isVisible().catch(() => false)) ? await b.boundingBox() : null;
      if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; }
    }
    return false;
  }, 10000);
  check("presenting in the made-up headset", !!(await until(() => ev(() => window.__bitportalTest.state.xr === "presenting"), 30000)));
  await ev(() => window.__bitportalTest.hud?.setOpen?.(false));
  await page.waitForTimeout(800);
  const lectern = await ev(() => window.__bitportalTest.thing("cyberspace-lectern")?.world ?? null);
  check("the lectern stands in Cyberspace", !!lectern, lectern);

  /**
   * The line and the lectern as the eyes at height `eye` see them, in degrees over level: the line's drawn part (the
   * rows of its canvas with anything on them), and the lectern's top edge. Null while no line shows.
   */
  const measure = (eye) => ev((eye) => {
    const h = window.__bitportalTest;
    const said = h.console.group.getObjectByName("nswp-said");
    const board = h.console.group.parent.getObjectByName("cyberspace-lectern");
    if (!said?.visible || said.material.opacity < 0.9 || !board) return null;
    const canvas = said.material.map.image;
    const pixels = canvas.getContext("2d").getImageData(0, 0, canvas.width, canvas.height).data;
    let last = 0;
    for (let y = 0; y < canvas.height; y++) for (let x = 0; x < canvas.width; x += 2) if (pixels[(y * canvas.width + x) * 4 + 3] > 20) { last = y; break; }
    const [ex, ez] = h.where();
    const over = (p) => (Math.atan2(p.y - eye, Math.hypot(p.x - ex, p.z - ez)) * 180) / Math.PI;
    const tall = said.geometry.parameters.height;
    said.updateWorldMatrix(true, false);
    const at = (object, x, y, z) => object.localToWorld(object.position.clone().set(x, y, z));
    const faces = board.getObjectByName("cyberspace-panel-faces");
    faces.geometry.computeBoundingBox();
    const top = at(faces, 0, faces.geometry.boundingBox.max.y, 0);
    const lineTop = at(said, 0, tall / 2, 0), lineFoot = at(said, 0, tall / 2 - (tall * (last + 1)) / canvas.height, 0);
    const round = (n) => Math.round(n * 10) / 10;
    return { saying: h.console.saying, lineTop: round(over(lineTop)), lineFoot: round(over(lineFoot)), lecternTop: round(over(top)), metres: round(Math.hypot(lineTop.x - ex, lineTop.z - ez)) };
  }, eye);
  /** Stand 1.6 m from the lectern, looking `down` degrees below level and `turned` degrees aside, with a line said. */
  const said = async (what, eye, down, turned, words) => {
    await ev(([eye, x, z, down, turned]) => {
      const h = window.__bitportalTest;
      const r = Math.PI / 360;
      h.device.position.y = eye;
      h.face(0);
      h.teleport(x, z);
      const [a, b] = [-down * r, turned * r];
      const q = h.device.quaternion;
      q.x = Math.sin(a) * Math.cos(b); q.y = Math.cos(a) * Math.sin(b); q.z = -Math.sin(a) * Math.sin(b); q.w = Math.cos(a) * Math.cos(b);
    }, [eye, lectern[0], lectern[2] + 1.6, down, turned]);
    await page.waitForTimeout(1200);
    await ev((words) => window.__bitportalTest.controls.say(words), words);
    await page.waitForTimeout(700);
    const got = await until(() => measure(eye), 5000);
    await page.screenshot({ path: join(SHOTS, `lectern-${TAG}-${what.replace(/\W+/g, "-")}.png`) });
    console.log(`     ${what}: ${JSON.stringify(got)}`);
    return got;
  };
  const LINE = "Nothing found for that yet. Try another word, a hashtag, or a world's address.";
  for (const [how, eye, down] of [["standing", 1.6, 25], ["seated", 1.2, 12]]) {
    const at = await said(`reading, ${how}`, eye, down, 0, LINE);
    check(`${how}, reading the lectern: the line is over its top edge, clear of its words`, !!at && at.saying === LINE && at.lineFoot > at.lecternTop, at);
    check(`${how}, reading the lectern: the line is no higher than 20 degrees over level at its foot`, !!at && at.lineFoot <= 20.5, at);
  }
  const away = await said("looking away", 1.6, 0, 120, LINE);
  check("looking away from it: the line hangs in front of the eyes and below them, as ever", !!away && away.lineTop < -15 && Math.abs(away.metres - 0.8) < 0.15, away);
  check("no page errors", errors.length === 0, errors);
  await ctx.close();
} finally {
  await browser.close();
}
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
