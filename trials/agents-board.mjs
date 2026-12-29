// The board (src/agents/board.ts) with made-up requests: read from a sealed copy with every computer off, a new request
// and moves, Undo, and all of it still there after a reload. Nothing leaves the page: the relay, the computers and the
// sign-in are stand-ins. Run under scripts/heavy.sh from the repository root. SHOTS: a folder for pictures.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
import { SEALED } from "./sealed.mjs";
const nswp = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const { chromium } = await import(path.join(nswp, "node_modules/playwright-core/index.mjs"));
const SHOTS = process.env.SHOTS;
const bundle = await build({
  stdin: { contents: `export { threads } from "./src/agents/threads.ts"; export { boardDesk, readKeptBoard } from "./src/shared/board-desk.ts"; export { sealedBox } from "./src/shared/sealed-box.ts"; export { cardOf } from "./src/shared/board.ts";`, resolveDir: ".", loader: "ts" },
  bundle: true, write: false, globalName: "app", format: "iife",
  alias: { "@nswp/core": path.resolve("vendor/nswp/nswp-core.js"), "nswp-sdk/three": path.resolve("vendor/nswp/sdk/three.js"), "nswp-sdk/ui": path.resolve("vendor/nswp/sdk/ui.js"), bitfeed: path.resolve("vendor/bitfeed/bitfeed.js") },
});
const code = bundle.outputFiles[0].text;

/** In the page: made-up computers, a sign-in that seals nothing, and a copy in the helper's own form (nswp-agents D440). */
async function begin({ on, cards }) {
  const owner = "1".repeat(64), key = "2".repeat(64), now = Math.floor(Date.now() / 1000);
  const chat = { id: "a0000000-aaaa-4bbb-8ccc-123456789abc", kind: "codex", title: "Lantern light", folder: "/home/me/Lantern", can: ["send"], updated: now, state: "waiting" };
  const view = { host: { pubkey: key, owner, name: "Laptop", addedAt: 1 }, silent: !on, trouble: "", state: { host: "Laptop", sessions: [chat] }, backlog: { runner: true, agents: [] } };
  const packed = async (v) => {
    const s = new Blob([JSON.stringify(v)]).stream().pipeThrough(new CompressionStream("deflate-raw"));
    return btoa(String.fromCharCode(...new Uint8Array(await new Response(s).arrayBuffer())));
  };
  window.sent = JSON.parse(localStorage.getItem("trial-sent") ?? "[]");
  window.copy = async (list, taken = {}, at = now) => ({ id: String(at).padStart(64, "0"), pubkey: key, kind: 30078, created_at: at, tags: [["d", "bitportal/board"]], content: JSON.stringify({ v: 1, at, z: await packed({ cards: list, taken }) }) });
  const vault = async () => ({ pubkey: owner, sign: async (t) => ({ ...t, id: "e".repeat(64), pubkey: owner, sig: "" }), seal: async (t) => t, open: async (n) => n.content });
  window.note = cards && await copy(cards, {}, now - 47 * 60);
  window.relay = true;
  const agents = {
    onChange: () => () => {}, computers: () => [view], session: (_, id) => view.state.sessions.find((t) => t.id === id) ?? null, lines: () => [], open: async () => {}, close() {}, earlier: () => false,
    send: () => { throw Error("nothing is sent to a chat here"); },
    backlog: async () => ({ ok: true, answered: true, content: { ok: true, items: [], enough: true } }),
  };
  window.desk = app.boardDesk({
    me: () => window.who, vault, storage: localStorage, computers: () => [key], fetch: async () => (window.relay ? (note ? [note] : []) : null),
    box: () => app.sealedBox({ key: "bitportal:agents-board:trial", vault, mayKeep: () => true, keptMs: Infinity }, app.readKeptBoard, (k) => !k.entries.length),
    leave: async (c) => { if (!window.relay) return false; sent.push(c); localStorage.setItem("trial-sent", JSON.stringify(sent)); return true; },
  });
  window.who = owner;
  window.switchAccount = app.threads(agents, () => {}, document, undefined, undefined, desk);
  switchAccount(owner, true);
}

const sec = Math.floor(Date.now() / 1000), min = 60, hour = 3600;
let n = 0;
const card = (project, title, status, more = {}) => {
  const id = (0xa1b200000000 + ++n * 0x1357911).toString(16).padStart(12, "0");
  return { id, ref: `${project.toUpperCase()}-${id.slice(-3).toUpperCase()}`, title, area: "general", project, priority: 2, status, body: "", checks: [], requester: "owner", branch: "", pr: "", claim: null, created: sec - n * 2 * hour, updated: sec - n * hour, at: sec - n * hour, since: sec - n * hour, ...more };
};
const held = (provider, machine, ago) => ({ claim: { holder: `${provider}-${machine}`, machine, at: sec - 2 * hour, until: sec + 900, chat: "a0000000-aaaa-4bbb-8ccc-123456789abc", provider }, at: sec - ago * min });
const cards = [
  card("Garden", "A gate that closes by itself", "proposed", { said: "The gate always stands open. I want it to close by itself, but slowly, so that nobody gets hurt.", due: new Date((sec + 2 * 86400) * 1000).toISOString().slice(0, 10) }),
  card("Museum", "Old letters readable on a phone", "proposed", { said: "The letters are too small on my phone." }),
  card("Lantern", "Quieter wind at night", "proposed", { requester: "agent claude-laptop" }),
  card("Garden", "Ivy on the south wall", "ready", { said: "More ivy please.", checks: ["It covers the wall from the ground to the window"] }),
  card("Lantern", "Rain that wets the stones", "ready", { stopped: true, branch: "agents/rain", tried: [{ at: sec, who: "claude", says: "A second layer of paint. Too slow in a headset." }] }),
  card("Lantern", "Warm light inside the lantern, second look", "in progress", { ...held("codex", "Laptop", 4), said: "The light in the lantern is too white. Make it like a candle.\n\nAnd it should flicker a little, but not nervously.", body: "Change the colour to candlelight and add a slow flicker that never falls below 85 percent.", checks: ["Looks like your photo of the candle", "As fast as before on a Quest 3S"], progress: "Trying three flickers beside each other", branch: "agents/candle" }),
  card("Museum", "Find a letter by its year", "in progress", { ...held("claude", "Desktop", 11), asks: { id: "f".repeat(64), at: sec - 11 * min, by: "Claude", says: "Should letters without a year stand at the end?", choices: ["At the end", "Leave them out"] } }),
  card("Garden", "Path lights that follow you", "review", { waits: "tests", said: "Lights along the path." }),
  card("Lantern", "Hang it up with one hand", "review", { waits: "adam", said: "I can't hang it up while I hold something." }),
  card("Museum", "Turn a page by swiping", "done", { live: { at: sec - 3 * hour, version: "0.42.0", url: "https://museum.example/" } }),
  card("Garden", "Old seed lists cleared away", "done", { live: { at: sec - 5 * hour, proof: "41 lists, kept in the archive" } }),
];

const browser = await chromium.launch({ channel: "chrome", headless: true, args: SEALED() });
try {
  const errors = [];
  const visit = async (viewport, o) => {
    const context = await browser.newContext({ viewport, hasTouch: viewport.width < 500, deviceScaleFactor: 2 });
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    page.on("pageerror", (e) => { errors.push(e.message); console.error(e.stack); });
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== "https://example.test") return route.abort();
      if (url.pathname === "/") return route.fulfill({ path: "src/agents/index.html", contentType: "text/html" });
      if (url.pathname === "/agents/main.js") return route.fulfill({ body: "", contentType: "text/javascript" });
      const file = `public${url.pathname}`;
      if (/^\/[\w/.-]+\.(css|woff2)$/.test(url.pathname) && fs.existsSync(file)) return route.fulfill({ path: file });
      return route.abort();
    });
    const load = async (with_ = o) => {
      await page.goto("https://example.test/");
      await page.addScriptTag({ content: code });
      await page.evaluate(begin, with_);
    };
    await load();
    const press = (name) => page.locator("#board").getByRole("button", { name }).first().click();
    const shot = async (name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${name}.png`) }); };
    const board = async () => { await page.evaluate(() => document.getElementById("board-open").click()); await page.locator("#board[open]").waitFor(); };
    return { page, load, press, shot, board, close: () => context.close() };
  };

  // A computer's window: all five beside each other, with every computer off.
  const wide = await visit({ width: 1357, height: 760 }, { on: false, cards });
  await wide.board();
  await wide.page.locator(".board-card").nth(10).waitFor();
  assert.match(await wide.page.locator("#board .as-of").textContent(), /^As of (yesterday )?\d\d:\d\d\. No computer is on\.$/);
  assert.deepEqual(await wide.page.locator("#board .columns h3").allTextContents(), ["Requested3", "Next2", "Working2", "Testing2", "Live2"]);
  await wide.shot("board-computer");
  await wide.press(/Warm light inside/);
  await wide.shot("board-computer-card");
  assert.match(await wide.page.locator(".own-words").textContent(), /not nervously\.$/);
  assert.equal(await wide.page.locator(".card-sheet").getByRole("button", { name: "Move", exact: true }).count(), 0, "a card with an agent at work isn't moved from under it");
  await wide.close();

  // A phone: one stage at a time.
  const phone = await visit({ width: 375, height: 760 }, { on: false, cards }), { page } = phone;
  await phone.board();
  await page.locator(".board-card:visible").first().waitFor();
  await phone.shot("board-phone");
  await phone.press(/A gate that closes/);
  await phone.shot("board-phone-card");
  await phone.press("Move");
  await phone.shot("board-phone-move");
  await phone.press(/^Next/);
  await page.locator("#board .toast button").waitFor();
  await phone.press(/^3\s*Next/);
  assert.equal(await page.locator('[data-column="Next"] .board-card').count(), 3);
  await phone.shot("board-phone-moved");
  await phone.press("Undo");
  assert.equal(await page.locator('[data-column="Next"] .board-card').count(), 2);
  assert.equal(await page.evaluate(() => sent.length), 0, "what was taken back never went out");

  // A request with no relay either, then the page loaded again: it stands there, in their words, and goes by itself.
  await page.evaluate(() => { window.relay = false; });
  const text = "The bench by the pond wobbles. Can it stand still? My grandmother sits there every evening.";
  await page.locator("#board textarea").fill(text);
  await phone.shot("board-phone-writing");
  await phone.press("Add");
  await page.locator('[data-column="Requested"] .board-card', { hasText: "Not sent yet" }).waitFor();
  await phone.shot("board-phone-added");
  await phone.load();
  await phone.board();
  const mine = page.locator('[data-column="Requested"] .board-card', { hasText: "The bench by the pond wobbles" });
  await mine.waitFor();
  await page.waitForFunction(() => sent.length === 1);
  const went = await page.evaluate(() => sent[0]);
  assert.equal(went.op, "add");
  assert.equal(went.item.said, text);
  // The board's own copy says it was taken: one card, and nothing of it is left waiting here.
  await page.evaluate(async ([entry, list]) => {
    const id = await app.cardOf(entry);
    window.note = await copy([...list, { ...list[1], id, ref: "GARDEN-9F2", title: "A bench that stands still", said: "x" }], { [entry]: "done" });
    desk.open();
    await new Promise((r) => setTimeout(r, 5200));
    await desk.open();
  }, [went.entry, cards]);
  await page.locator('[data-column="Requested"] .board-card', { hasText: "A bench that stands still" }).waitFor();
  assert.equal(await mine.count(), 0);
  assert.equal(await page.evaluate(() => localStorage.getItem("bitportal:agents-board:trial")), null);
  await phone.close();

  const empty = await visit({ width: 375, height: 760 }, { on: false, cards: [] });
  await empty.board();
  await empty.page.locator("#board .welcome").waitFor();
  await empty.shot("board-phone-first");
  await empty.close();
  assert.deepEqual(errors, []);
  console.log("The board: read with every computer off, a card in full, moved and taken back, a request kept over a reload and counted once.");
} finally { await browser.close(); }
