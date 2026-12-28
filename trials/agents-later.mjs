// BitAgents is fetched after the first step (src/shared/agents-later.ts). Sealed: this checkout's build, nobody real.
//   - a first visit: its file isn't asked for before the place is in sight, and is asked for by itself after it;
//   - its tab pressed before it has come: "Opening BitAgents…", and then the tab fills with no second press;
//   - no network: the tab says so, and "Try again" brings it; and the same by itself when the network is back;
//   - somebody with a computer paired here: asked for at once, before the place is in sight.
// At a desk and on a phone, in the menu over the room; and in the room's own menu, with no menu above it.
// In a headset: trials/agents.mjs --headset-only.
// Run: npm run build && SHOTS=<folder> npm run trial -- trials/agents-later.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "shell", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const FILE = /^\/chunks\/agentsHome-[A-Z0-9]{8}\.js$/;
setTimeout(() => { console.log("FAIL the trial took more than ten minutes"); process.exit(1); }, 600_000).unref();
const fail = [];
let count = 0;
const check = (name, ok, got) => {
  count++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
const DEVICES = {
  desk: { viewport: { width: 1280, height: 800 } },
  phone: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 },
};
const ME = "a".repeat(63) + "1", HOST = "b".repeat(63) + "2";
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

/** `answer(n)`: what the nth ask for the file gets: "comes", "gone", or a promise it waits for. */
async function visit({ device = "desk", alone = false, paired = false, answer = () => "comes" }) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...DEVICES[device] });
  await ctx.addInitScript(({ paired, me, host }) => {
    try {
      localStorage.setItem("bitpulse.usage.v1", "off"); localStorage.setItem("bitpulse.usage.words", "3"); localStorage.setItem("bitportal:told-prototype", String(Date.now()));
      if (paired) {
        localStorage.setItem("bitportal:signed-in", JSON.stringify({ pubkey: me, name: "Ada", until: 0 }));
        localStorage.setItem("bitportal:agent-hosts", JSON.stringify([{ pubkey: host, owner: me, name: "desk", relays: ["wss://relay.bitblocks.network"], addedAt: 1 }]));
      }
    } catch { /* a page with no storage */ }
  }, { paired, me: ME, host: HOST });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  /** Each ask for the file: by which page, and whether the place was in sight then. */
  const asked = [], page = await ctx.newPage();
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const inSight = () => room()?.evaluate(() => typeof window.__bitportalTest?.state?.firstPicture?.opened === "number").catch(() => false) ?? false;
  await ctx.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin !== PORTAL) return route.abort();
    if (FILE.test(url.pathname)) {
      const one = { again: url.search, inSight: null };
      asked.push(one);
      one.inSight = await Promise.race([inSight(), new Promise((r) => setTimeout(() => r("no answer"), 3000))]);
      if ((await answer(asked.length)) === "gone") return route.abort("internetdisconnected").catch(() => {});
    }
    return portal(route, url.pathname).catch(() => {});
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 20000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(100); } };
  // `?plain=1`: the room by itself, with the menu it draws where no page above it has one.
  await page.goto(`${PORTAL}/walk/${alone ? "?plain=1" : ""}`, { timeout: 90000 });
  const touch = !!DEVICES[device].hasTouch;
  const press = async (locator) => {
    const one = locator.first();
    if (!(await until(() => one.isVisible()))) return false;
    await one.scrollIntoViewIfNeeded().catch(() => {});
    const b = await one.boundingBox();
    if (!b) return false;
    const at = [b.x + b.width / 2, b.y + b.height / 2];
    await (touch ? page.touchscreen.tap(...at) : page.mouse.click(...at));
    await page.waitForTimeout(300);
    return true;
  };
  const menuUp = () => page.getByRole("tab", { name: /^BitAgents/ }).first().isVisible().catch(() => false);
  const v = { ctx, page, asked, errors, until, room, inSight, press, menuUp,
    ready: () => until(() => room().evaluate(() => window.__bitportalTest?.state?.ready === true), 90000),
    async openTab() {
      for (let n = 0; n < 3 && !(await menuUp()); n++) await press(page.getByRole("button", { name: /^Menu/ }));
      // Once: a second press is what nobody should need.
      return press(page.getByRole("tab", { name: /^BitAgents/ }));
    },
    onTab: () => page.getByRole("tab", { name: /^BitAgents/, selected: true }).first().isVisible().catch(() => false),
    says: (words) => page.getByText(words).first().isVisible().catch(() => false),
    shot: (name) => (process.env.SHOTS ? page.screenshot({ path: join(process.env.SHOTS, `agents-later-${name}.png`) }) : null) };
  return v;
}
const over = async (name, v) => { check(`${name}: no page errors`, v.errors.length === 0, v.errors); await v.ctx.close(); };
const OPENING = "Opening BitAgents…", GONE = /BitAgents couldn’t be loaded/, FILLED = /Sign in to see the Claude Code and Codex sessions on your computers/;

try {
  for (const alone of [false, true]) {
    const name = alone ? "a first visit, the room by itself" : "a first visit";
    const v = await visit({ alone });
    check(`${name}: the room comes up`, !!(await v.ready()));
    check(`${name}: BitAgents is asked for by itself`, !!(await v.until(() => v.asked.length, 30000)), v.asked);
    check(`${name}: and not before the place is in sight`, v.asked.length > 0 && v.asked.every((a) => a.inSight === true), v.asked);
    await over(name, v);
  }

  for (const [device, alone] of [["desk", false], ["phone", false], ["desk", true]]) {
    const name = `${device}${alone ? ", the room by itself" : ""}: pressed before it has come`;
    let come;
    const held = new Promise((r) => (come = r));
    const v = await visit({ device, alone, answer: () => held });
    await v.ready();
    check(`${name}: the tab is there to press`, await v.openTab());
    check(`${name}: it says that it opens`, !!(await v.until(() => v.says(OPENING), 5000)));
    check(`${name}: and stays on that tab`, await v.onTab());
    await v.shot(`${device}${alone ? "-alone" : ""}-opening`);
    come("comes");
    check(`${name}: then it fills, with no second press`, !!(await v.until(() => v.says(FILLED), 15000)));
    check(`${name}: still on that tab, and "Opening" is gone`, (await v.onTab()) && !(await v.says(OPENING)));
    await v.shot(`${device}${alone ? "-alone" : ""}-filled`);
    await over(name, v);
  }

  for (const [device, back] of [["desk", "Try again"], ["phone", "Try again"], ["desk", "the network"]]) {
    const name = `${device}, no network, then ${back}`;
    let up = false;
    const v = await visit({ device, answer: () => (up ? "comes" : "gone") });
    await v.ready();
    await v.openTab();
    check(`${name}: the tab says so`, !!(await v.until(() => v.says(GONE), 15000)));
    const before = v.asked.length;
    await v.page.waitForTimeout(3500);
    check(`${name}: looked at, it isn't asked for again and again`, v.asked.length - before <= 1, v.asked);
    await v.shot(`${device}-${back === "Try again" ? "gone" : "gone-network"}`);
    up = true;
    if (back === "Try again") await v.press(v.page.getByRole("button", { name: "Try again", exact: true }));
    else await v.page.evaluate(() => dispatchEvent(new Event("online")));
    check(`${name}: it comes, and the tab fills`, !!(await v.until(() => v.says(FILLED), 15000)), v.asked);
    check(`${name}: still on that tab`, await v.onTab());
    await over(name, v);
  }

  const v = await visit({ paired: true });
  check("a computer paired here: asked for at once, before the place is in sight", !!(await v.until(() => v.asked.length, 30000)) && v.asked[0].inSight !== true, v.asked);
  await v.ready();
  await over("a computer paired here", v);
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${count} checks failed: ${fail.join("; ")}` : `\nall ${count} checks passed`);
process.exit(fail.length ? 1 : 0);
