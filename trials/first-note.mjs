// The first visit's note ("This is an early prototype") on a narrow screen, in a real Chrome: the page that keeps the
// screen draws its messages above the frame, so they must wait until the note in it is closed.
//   - with the note open, none is drawn, neither the room's own ("You are in the room", the first hint) nor this page's,
//     and the note's button is what is under its middle;
//   - pressed there, the note goes, and both are said.
// Made up: the relays and BitLogin (a blank page). Nothing reaches the network.
//
//   npm run build && npm run trial -- trials/first-note.mjs      (SHOTS=<folder> keeps pictures)
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
setTimeout(() => { console.error("first-note: over two minutes, stopped"); process.exit(2); }, 120_000).unref();
const LINE = "A line said by the trial";
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
const visit = async (name, viewport) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, reducedMotion: "reduce", viewport });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); } catch { /* not ours */ } }));
  await ctx.route("**/*", (route) => {
    const u = new URL(route.request().url());
    if (u.protocol === "data:" || u.protocol === "blob:") return route.continue();
    if (u.origin === PORTAL) return portal(route, u.pathname);
    if (u.origin === ICE_FROM) return iceStandIn(route);
    if (u.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html>" });
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await sleep(100); } };
  // A browser driven by a script isn't shown the note unless it asks (shared/notice.ts).
  await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/?notice=1")}`, { timeout: 60000 });
  const go = page.frameLocator("#view").locator("dialog.notice[open] button");
  check(`${name}: the note is up`, await until(() => go.isVisible(), 60000));
  check(`${name}: the menu is up`, await until(() => page.evaluate(() => !!window.__bitportalShell), 60000));
  const room = () => page.frames().find((f) => f.url().startsWith(`${PORTAL}/walk/`));
  await until(() => room().evaluate(() => window.__bitportalTest?.state?.ready === true), 60000);
  await page.evaluate((t) => window.__bitportalShell.controls.say(t), LINE);
  // Past the room's own first words: its hint comes 2.5 s after it is ready.
  await sleep(4000);
  /** The messages alone, whoever said them. */
  const lines = () => page.evaluate(() => { const h = document.querySelector(".shell-menu nswp-hud, .shell-menu > *"); return [...(h?.shadowRoot ?? h).querySelectorAll(".say")].map((l) => l.textContent); });
  const box = await go.boundingBox();
  const under = await page.evaluate(([x, y]) => document.elementFromPoint(x, y)?.id, [box.x + box.width / 2, box.y + box.height / 2]);
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `first-note-${name}.png`) });
  check(`${name}: no message is drawn while it is open, the room's or this page's`, (await lines()).length === 0, await lines());
  check(`${name}: its button is the frame's, with nothing of this page's over it`, under === "view", under);
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  check(`${name}: pressed, it goes, and the waiting messages are said, the room's too`, await until(async () => { const l = await lines(); return !(await go.isVisible()) && l.some((t) => t.includes(LINE)) && l.some((t) => t.startsWith("You are in the room")); }, 8000), await lines());
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `first-note-${name}-after.png`) });
  check(`${name}: no page errors`, errors.length === 0, errors);
};
try {
  await Promise.all([["phone", { width: 390, height: 780 }], ["narrow", { width: 517, height: 800 }]].map(([n, v]) => visit(n, v).catch((e) => check(`${n}: ran to its end`, false, String(e).slice(0, 300)))));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
