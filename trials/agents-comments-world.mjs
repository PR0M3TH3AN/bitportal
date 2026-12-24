// Both halves of a comment together: made with the kit's own tool in a real world (the Gallery, built from the kit's
// branch, its folder in GALLERY), and landing on BitAgents' card: over the frame, and by the person's own private inbox.
// Every press is real. Made up: the account, its signer's page for the world (it really seals), and the relays.
import fs from "node:fs";
import path from "node:path";
import { servedFrom, SIGN_IN_ORIGIN } from "./served.mjs";
import { memoryRelay } from "./agents-comments.mjs";

const WORLD = "https://gallery.bitblocks.network", INBOX = "wss://inbox.comments.test", ROW = "Comment to an agent";
const CORE = path.join(import.meta.dirname, "..", "vendor", "nswp", "nswp-core.js");
const signerPage = (key, site) => `<!doctype html><meta charset="utf-8"><script type="module">
import * as core from "/trial-core.js";
const SK = Uint8Array.from(${JSON.stringify([...key])}), SITE = ${JSON.stringify(site)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
const state = { unlocked: true, pubkey: core.getPublicKey(SK), name: "Made-up Person", guest: false, taken: true, more: ["messages"] };
addEventListener("message", (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  if (d.t === "seal") return say({ t: "sealed", id: d.id, ...core.sealMessage({ secretKey: SK, to: d.to, text: d.text, now: Math.floor(Date.now() / 1000) }) });
  if (d.t === "state" || d.t === "want") return say({ t: "state", ...(d.id ? { id: d.id } : {}), ...state });
  if (d.id) say({ t: "refused", id: d.id });
});
say({ t: "ready" });
say({ t: "state", ...state });
</script>`;

export async function commentsWorld({ contextWith, check, press, until, wait, core, PORTAL, RELAY, OWNER_KEY, seed, titles, turns, goAgents }) {
  const gallery = servedFrom(process.env.GALLERY), n = (t) => `both halves: ${t}`, relay = memoryRelay();
  relay.add(core.finalizeEvent({ kind: 10050, created_at: Math.floor(Date.now() / 1000) - 100, tags: [["relay", INBOX]], content: "" }, OWNER_KEY));
  const shot = async (page, name) => { if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, `together-${name}.png`) }); };
  const device = async (viewport, more = {}) => {
    const ctx = await contextWith({ ...seed, ...more }, viewport), threw = [];
    await ctx.addInitScript(() => {
      if (location.origin === "https://gallery.bitblocks.network") try { localStorage.setItem("nswp:fps", "0"); localStorage.setItem("nswp:mouse-noted", "1"); } catch { /* it keeps nothing */ }
    });
    await ctx.routeWebSocket((u) => !String(u).startsWith(RELAY), (ws) => relay.serve(ws));
    await ctx.route((u) => u.origin === WORLD, (route) => gallery(route, new URL(route.request().url()).pathname));
    await ctx.route((u) => u.origin === SIGN_IN_ORIGIN && ["/signer/", "/trial-core.js"].includes(u.pathname), (route) => {
      const { pathname } = new URL(route.request().url());
      return pathname === "/signer/" ? route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: signerPage(OWNER_KEY, WORLD) })
        : route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: fs.readFileSync(CORE) });
    });
    const page = await ctx.newPage();
    page.on("pageerror", (e) => threw.push(String(e).slice(0, 200)));
    return { ctx, page, threw };
  };
  const openThread = async (hud) => {
    const row = hud.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({ hasText: titles.saved }).first();
    await row.waitFor({ timeout: 40000 });
    await press(row);
    await until(async () => await hud.locator("#lines article").count() > 0, 15000);
    await wait(900);
  };
  /** The pen, a line across the floor, Done, the words, Send. `menu`: who draws the menu there. */
  const comment = async (page, world, menu, words, name) => {
    await until(() => world().evaluate(() => window.__nswpTest?.state?.ready === true && window.__nswpTest.crossing?.() === "none"), 90000);
    await wait(1500);
    await world().evaluate(() => window.__nswpTest.face(0, -20));
    await press(menu.getByRole("button", { name: /^Menu/ }));
    await press(menu.getByRole("tab", { name: /Travel/ }));
    await press(menu.getByRole("button", { name: ROW }));
    const card = world().locator("[data-nswp-comment] section");
    check(n(`${name}: the world's own pen is out, from the menu`), await until(() => card.isVisible(), 10000));
    const { width, height } = page.viewportSize();
    await page.mouse.move(width * 0.42, height * 0.42);
    await page.mouse.down();
    for (let i = 1; i <= 16; i++) { await page.mouse.move(width * (0.42 + i * 0.01), height * (0.42 + Math.sin(i / 3) * 0.02)); await wait(25); }
    await page.mouse.up();
    await wait(300);
    await shot(page, `${name}-drawn`);
    await press(card.getByRole("button", { name: "Done", exact: true }));
    await card.locator("textarea").waitFor({ timeout: 8000 });
    await page.keyboard.type(words, { delay: 25 });
    const kept = await until(() => world().evaluate((t) => Object.keys(localStorage).filter((k) => k.startsWith("nswp:comments:v1:")).flatMap((k) => JSON.parse(localStorage.getItem(k))).find((c) => c.text === t), words), 5000);
    const at = Date.now();
    await press(card.getByRole("button", { name: "Send to an agent", exact: true }));
    return { card, kept, at };
  };
  /** The card has the very comment the world made; pressed, the agent gets exactly what it showed. */
  const lands = async (page, hud, made, words, from, name) => {
    const card = hud.locator(".comment-card");
    check(n(`${name}: it lands on BitAgents' card, saying where it is from`), await until(async () => { const t = await card.innerText(); return t.includes(`${from} ${WORLD} · `) && t.includes(words); }, 40000), await card.innerText().catch(() => ""));
    await openThread(hud);
    await shot(page, `${name}-card`);
    const shown = await card.locator("pre").textContent(), data = JSON.parse(shown.split("\n").at(-1)), before = turns().length;
    check(n(`${name}: the same id, spot and lines as the world made`), !!made && data.id === made.id && JSON.stringify(data.marks) === JSON.stringify(made.marks) && JSON.stringify(data.view) === JSON.stringify(made.view) && data.marks[0].pointsMm.length > 4, { made, data });
    await press(card.getByRole("button", { name: "Send here" }));
    check(n(`${name}: a press there, and the agent has exactly that, once`), !!(await until(() => turns().slice(before).find((c) => c.prompt === shown), 30000)) && turns().length === before + 1, turns().slice(before).map((c) => c.prompt?.slice(0, 200)));
    await until(async () => !(await card.getByRole("button", { name: "Send here" }).isVisible()), 15000);
    await shot(page, `${name}-sent`);
  };

  // ---- The first way: the Gallery in BitPortal's frame.
  const a = await device({ width: 1440, height: 900 }, { "bitportal:fps": "0" });
  await a.page.goto(`${PORTAL}/shell/#to=${encodeURIComponent(WORLD + "/")}`, { timeout: 60000 });
  const frame = () => a.page.frames().find((f) => f.url().startsWith(WORLD)), menu = a.page.locator(".shell-menu");
  await until(() => menu.getByRole("button", { name: /^Menu/ }).isVisible(), 60000);
  const one = await comment(a.page, frame, menu, "A step here, please.", "frame");
  check(n("frame: the world says it waits in BitAgents"), await until(async () => (await Promise.all([a.page, frame()].map((f) => f.getByText("Waiting in BitAgents").first().isVisible().catch(() => false)))).some(Boolean), 6000));
  await shot(a.page, "frame-said");
  check(n("frame: nothing went by a relay, and no menu opened"), !relay.events.some((e) => e.kind === 1059) && !(await menu.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false)));
  await goAgents(a.page);
  await lands(a.page, menu.locator(".agent-workspace #threads"), one.kept, "A step here, please.", "Comment from", "frame");
  check(n("frame: no fault on the page, and its rules refused nothing"), !a.threw.length && !(await a.page.evaluate(() => window.__refused)).length, [a.threw, await a.page.evaluate(() => window.__refused)]);
  await a.ctx.close();

  // ---- The second way: the Gallery at its own address, and BitAgents open on their phone.
  const b = await device({ width: 390, height: 844 });
  await b.page.goto(PORTAL + "/agents/");
  const hud = b.page.locator("#threads");
  await hud.locator("button[data-thread]:visible,button[data-shortcut]:visible").first().waitFor({ timeout: 40000 });
  const w = await device({ width: 1280, height: 800 });
  await w.page.goto(WORLD + "/", { timeout: 60000 });
  const two = await comment(w.page, () => w.page.mainFrame(), w.page.locator("nswp-hud"), "This wall is too dark.", "relay");
  const said = await until(async () => await w.page.getByText("Waiting in BitAgents").first().isVisible() || null, 15000);
  check(n("relay: the world says it waits in BitAgents"), said, await two.card.innerText().catch(() => ""));
  await shot(w.page, "relay-said");
  const wraps = relay.events.filter((e) => e.kind === 1059);
  check(n("relay: only their own copy went out, with nothing of it to read"), wraps.length > 0 && wraps.every((e) => e.tags.find((t) => t[0] === "p")[1] === core.getPublicKey(OWNER_KEY) && !JSON.stringify(e).includes("too dark") && !JSON.stringify(e).includes("gallery")), wraps.map((e) => e.tags));
  await lands(b.page, hud, two.kept, "This wall is too dark.", "Comment that says it is from", "relay");
  check(n("relay: no fault on either page"), !b.threw.length && !w.threw.length, [b.threw, w.threw]);
  await w.ctx.close();
  await b.ctx.close();
}
