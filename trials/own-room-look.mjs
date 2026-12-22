// The buttons over your own room are drawn as BitPortal's own (src/shell/own-labels.ts), not as a stranger's world's: no
// broken edge, no slanted name, and no "from Your room" to a screen reader. On an upright phone and at a desk, in the
// page that keeps the screen. Its messages come without "Your room:" in front. A stranger's world that calls itself
// "Your room" keeps all of it: the edge, the slanted name, "from", and its name in front of what it says.
// Sealed: this checkout's build, nobody signed in. The stranger's site is a page of this script.
// Run: npm run build && SHOTS=<folder> npm run trial -- trials/own-room-look.mjs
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
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const STRANGER = "https://copycat-world.example";
const STRANGERS_PAGE = `<!doctype html><meta charset="utf-8"><title>Your room</title><h1>A stranger's</h1><script>
  parent.postMessage({ nswp: "here", at: "/", menu: ${core.MENU_VERSION} }, "*");
  let told = false;
  addEventListener("message", (e) => {
    if (e.data?.nswp !== "menu" || e.data.has !== true || told) return;
    told = true;
    parent.postMessage({ nswp: "menu", world: { title: "Your room", level: "full", state: {}, sections: [{ id: "travel", rows: [{ id: "cyber", label: "Cyberspace", short: "Cyberspace", icon: "door", kind: "button", bar: true }] }] } }, "*");
    setTimeout(() => parent.postMessage({ nswp: "menu", say: "Tap here to sign in" }, "*"), 500);
  });
</script>`;
setTimeout(() => { console.log("FAIL the trial took more than three minutes"); process.exit(1); }, 180_000).unref();
const fail = [];
let count = 0;
const check = (name, ok, got) => {
  count++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 500)}`}`);
};
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const visit = async (name, options) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { let m; try { m = JSON.parse(String(raw)); } catch { return; } if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN_ORIGIN) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin === ICE_FROM) return iceStandIn(route);
    if (url.origin === STRANGER) return route.fulfill({ status: 200, contentType: "text/html", body: STRANGERS_PAGE });
    return url.origin === PORTAL ? portal(route, url.pathname) : route.abort();
  });
  // As the Airlock writes it once it has let the visitor through to that world.
  await ctx.addInitScript(([portal, stranger]) => { if (location.origin === portal) sessionStorage.setItem("bitportal:shell-shown", JSON.stringify([stranger])); }, [PORTAL, STRANGER]);
  const page = await ctx.newPage();
  await page.goto(`${PORTAL}/walk/`, { timeout: 90000 });
  // The bar as the page that keeps the screen draws it, once the room's own buttons are on it.
  const bar = () => page.evaluate(() => {
    const root = document.querySelector(".shell-menu")?.firstElementChild?.shadowRoot;
    if (!root) return null;
    return [...root.querySelectorAll(".bar .key")].filter((k) => k.getClientRects().length).map((k) => ({
      name: k.querySelector(".name")?.textContent ?? "",
      said: k.getAttribute("aria-label"),
      slanted: getComputedStyle(k.querySelector(".name") ?? k).fontStyle,
      edge: getComputedStyle(k.querySelector(".arch") ?? k).outlineStyle,
    }));
  }).catch(() => null);
  let keys = null;
  for (const end = Date.now() + 90000; Date.now() < end; await page.waitForTimeout(250)) {
    keys = await bar();
    if (keys?.some((k) => k.name.startsWith("Cyberspace"))) break;
  }
  // Every message drawn over the page, kept as it comes: each is gone again in a few seconds.
  const said = new Set();
  const lines = async () => {
    for (const t of await page.evaluate(() => [...(document.querySelector(".shell-menu")?.firstElementChild?.shadowRoot?.querySelectorAll(".say") ?? [])].map((l) => l.textContent)).catch(() => [])) said.add(t);
    return [...said];
  };
  const heard = async (words, ms) => { for (const end = Date.now() + ms; Date.now() < end; await page.waitForTimeout(200)) if ((await lines()).some((t) => t.includes(words))) return true; return false; };
  await heard("leads before you go", 20000);
  keys = await bar();
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `own-room-look-${name.replace(/ /g, "-")}.png`) });
  check(`${name}: the room's buttons are on the bar`, (keys?.length ?? 0) >= 4, keys);
  check(`${name}: none has the broken edge or the slanted name of somebody else's world`, !!keys?.length && keys.every((k) => k.edge === "none" && k.slanted === "normal"), keys);
  check(`${name}: none is said to be "from" the room`, !!keys?.length && keys.every((k) => !/, from /.test(k.said ?? "")), keys);
  check(`${name}: the room's messages come without its name in front`, said.size > 0 && [...said].some((t) => t.startsWith("You are in the room")) && ![...said].some((t) => t.startsWith("Your room:")), [...said]);
  // A stranger's world with the room's name. The frame goes there itself, as it does from a door. One of the room's
  // messages is up as they go.
  const drawn = () => page.evaluate(() => [...(document.querySelector(".shell-menu")?.firstElementChild?.shadowRoot?.querySelectorAll(".say") ?? [])].map((l) => l.textContent)).catch(() => []);
  await page.frames().find((f) => f.url().startsWith(`${PORTAL}/walk/`))?.evaluate(() => parent.postMessage({ nswp: "menu", say: "A line of the room's" }, location.origin));
  await heard("A line of the room's", 5000);
  const upAsTheyGo = (await drawn()).some((t) => t.includes("A line of the room's"));
  said.clear();
  await page.frames().find((f) => f.url().startsWith(`${PORTAL}/walk/`))?.evaluate((to) => { setTimeout(() => (location.href = to), 0); }, `${STRANGER}/`);
  const named = await heard("Tap here to sign in", 30000);
  const left = await drawn();
  check(`${name}: over the stranger's world, nothing of the room's is still up without a name`, upAsTheyGo && named && left.every((t) => t.startsWith("Your room: ")), { upAsTheyGo, named, left });
  const theirs = (await bar())?.filter((k) => / from Your room$/.test(k.said ?? "")) ?? [];
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `own-room-look-${name.replace(/ /g, "-")}-strangers.png`) });
  check(`${name}: a stranger's world called "Your room" keeps the broken edge, the slanted name and "from"`, theirs.length === 1 && theirs[0].edge === "dashed" && theirs[0].slanted === "italic", await bar());
  check(`${name}: and its name stays in front of what it says`, named && [...said].some((t) => t.startsWith("Your room: Tap here to sign in")), [...said]);
  await ctx.close();
};
await Promise.all([visit("an upright phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }), visit("a desk", { viewport: { width: 1280, height: 800 } })]);
await browser.close();
console.log(fail.length ? `${fail.length} of ${count} checks failed:\n- ${fail.join("\n- ")}` : `all ${count} checks passed`);
process.exit(fail.length ? 1 : 0);
