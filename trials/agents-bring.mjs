// "Bring in a list" on the board (src/agents/bring.ts) with a made-up BitLogin: the file read, what is in it shown, one
// approval, cut off halfway and gone on with, refused ones named, nothing twice after a reload. Nothing leaves the page.
// Run under scripts/heavy.sh from the repository root. SHOTS: a folder for pictures. LIST: a file of your own to read.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
import { SEALED } from "./sealed.mjs";
const nswp = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const { chromium } = await import(path.join(nswp, "node_modules/playwright-core/index.mjs"));
const SHOTS = process.env.SHOTS;
const bundle = await build({
  stdin: { contents: `export { boardView } from "./src/agents/board.ts"; export { boardDesk, readKeptBoard } from "./src/shared/board-desk.ts";`, resolveDir: ".", loader: "ts" },
  bundle: true, write: false, globalName: "app", format: "iife", logLevel: "error",
  alias: { "@nswp/core": path.resolve("vendor/nswp/nswp-core.js") },
});
const code = bundle.outputFiles[0].text;

/** In the page: a board whose cards are what the made-up BitLogin has published, and nothing else. */
function begin({ taken, roster }) {
  const ME = "1".repeat(64), PC = "2".repeat(64), now = () => Math.floor(Date.now() / 1000);
  const packed = async (v) => btoa(String.fromCharCode(...new Uint8Array(await new Response(new Blob([JSON.stringify(v)]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer())));
  const card = (it, i) => ({ id: i.toString(16).padStart(12, "0"), title: it.title, area: it.area ?? "general", project: it.area ?? "", priority: it.priority ?? 2, status: "proposed", body: "", checks: [], requester: "owner", branch: "", pr: "", claim: null, created: now(), updated: now(), at: now(), since: now() });
  window.published = JSON.parse(localStorage.getItem("trial-published") ?? "[]");
  window.requests = [];
  window.plan = [];
  const began = now() - 3600;
  // A copy is always later than the one before, as the helper's are, over a reload too.
  let made = published.length ? Math.max(now(), Number(localStorage.getItem("trial-made")) + 1) : 0;
  const desk = window.desk = app.boardDesk({
    me: () => ME, computers: () => [PC], leave: async () => true, storage: localStorage,
    vault: async () => ({ pubkey: ME, open: async (n) => n.content }),
    box: () => { let k = { entries: [] }; return { lock() {}, use: async (_, fn) => (fn?.(k), k) }; },
    ask: async (c) => { if (c.op !== "board") return null; made = Math.max(now(), made + 1); localStorage.setItem("trial-made", made); return { ok: true }; },
    fetch: async () => {
      if (!made) return [];
      const all = published.map((p) => p.item).map(card), shelves = Array.from({ length: 8 }, (_, k) => all.filter((_, i) => i % 8 === k)), note = async (d, v) => ({ id: `${d}${made}`.padEnd(64, "0"), pubkey: PC, kind: 30078, created_at: made, tags: [["d", d]], content: JSON.stringify({ v: 1, at: made, z: await packed(v) }) });
      return [await note("bitportal/board", { cards: [], taken: {}, shelved: all.length }), ...await Promise.all(shelves.map((cards, k) => note(`bitportal/board/${k}`, { shelf: k, cards })))];
    },
  });
  window.board = app.boardView(desk, {
    chat: () => false, people: () => { window.people = true; }, projects: () => [], on: () => true,
    bring: {
      can: () => true, me: () => ME, roster: async () => (roster ? { created_at: window.rosterAt ?? began, tags: [["p", "2".repeat(64), "runner"]] } : null),
      review: async (r) => {
        requests.push({ ...r, items: r.items.length });
        const how = plan.shift() ?? {};
        if (how.wait) await new Promise((ok) => { window.press = ok; });
        const results = how.early ? [] : r.items.map((item, i) => {
          if (i >= (how.after ?? Infinity)) return { id: "", status: "not-tried" };
          if (item.title === how.refuse) return { id: "", status: "rejected" };
          // As BitLogin does: the same card of the same run is the same card.
          const id = `${r.run}${r.at}${JSON.stringify(item)}`;
          if (published.some((p) => p.id === id)) return { id, status: "there" };
          published.push({ id, item });
          return { id, status: "stored" };
        });
        localStorage.setItem("trial-published", JSON.stringify(published));
        if (how.early) return { results: [], stopped: "roster" };
        if (how.lost) return null;
        return { results, ...(how.stopped ? { stopped: how.stopped } : {}) };
      },
    },
  });
  document.getElementById("threads").hidden = false;
  board.open();
}

const PROJECTS = ["Garden", "Lantern", "Museum", "Harbor", "Ice Rink"];
const items = process.env.LIST ? JSON.parse(fs.readFileSync(process.env.LIST, "utf8")).items : Array.from({ length: 1500 }, (_, i) => ({ title: `Old request ${i + 1}`, area: PROJECTS[i % 5], priority: i % 6 === 5 ? 3 : 2, body: `Written down long ago, number ${i + 1}.` }));
const count = items.length.toLocaleString("en-US");
const browser = await chromium.launch({ channel: "chrome", headless: true, args: SEALED() });
try {
  const errors = [];
  const visit = async (viewport, o = { roster: true }) => {
    const context = await browser.newContext({ viewport, deviceScaleFactor: 2 }), page = await context.newPage();
    page.setDefaultTimeout(8000);
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("**/*", (route) => {
      const url = new URL(route.request().url()), file = `public${url.pathname}`;
      if (url.origin !== "https://example.test") return route.abort();
      if (url.pathname === "/") return route.fulfill({ path: "src/agents/index.html", contentType: "text/html" });
      if (/^\/[\w/.-]+\.(css|woff2)$/.test(url.pathname) && fs.existsSync(file)) return route.fulfill({ path: file });
      return route.fulfill({ body: "", contentType: "text/javascript" });
    });
    const load = async () => { await page.goto("https://example.test/"); await page.addScriptTag({ content: code }); await page.evaluate(begin, o); };
    await load();
    const sheet = page.locator(".bring-sheet"), press = (name) => sheet.getByRole("button", { name }).click();
    const choose = (list, name = "backlog.json") => sheet.locator("input[type=file]").setInputFiles({ name, mimeType: "application/json", buffer: Buffer.from(typeof list === "string" ? list : JSON.stringify({ v: 1, items: list })) });
    const shot = async (name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${name}.png`) }); };
    return { page, load, sheet, press, choose, shot, begin: () => page.getByRole("button", { name: "Bring in a list" }).click(), close: () => context.close() };
  };

  const v = await visit({ width: 1280, height: 800 }), says = (t) => v.sheet.getByText(t).first().waitFor();
  await v.begin();
  await v.shot("bring-1-begin");
  await v.choose("not a list");
  await says("This file isn't a list of requests.");
  await v.choose(items);
  await says(`${count} requests come in:`);
  await says("You and the computer you chose can read them. An agent working on it could read them too.");
  await v.shot("bring-2-what-comes");
  assert.equal(await v.page.evaluate(() => requests.length), 0, "nothing is asked before the press");

  // Cut off after 600, gone on with, and one refused at the end.
  await v.page.evaluate((refuse) => { plan = [{ wait: true, after: 600, stopped: "unsure" }, { refuse }]; }, items.at(-1).title);
  await v.press("Review in BitLogin");
  await says("BitLogin has your list.");
  await v.shot("bring-3-waiting");
  await v.page.evaluate(() => press());
  await says(/It broke off/);
  await says(`${(items.length - 600).toLocaleString("en-US")} requests come in now:`);
  await v.shot("bring-4-broke-off");
  await v.press("Go on in BitLogin");
  await says("BitRelay refused 1 request:");
  await says(`${(items.length - 1).toLocaleString("en-US")} requests are on your board.`);
  // "In a minute or two" is said only until the board behind has them all.
  await v.sheet.getByText("They show here as soon as").waitFor({ state: "detached" });
  await v.shot("bring-5-done");
  const [one, two] = await v.page.evaluate(() => requests);
  assert.deepEqual([one.items, two.items, two.run, two.at], [items.length, items.length - 600, one.run, one.at], "the rest, in the same run");
  assert.equal(await v.page.evaluate(() => published.length), items.length - 1);
  await v.press("Done");
  await v.page.locator('[data-column="Requested"] h3 .count', { hasText: (items.slice(0, -1).filter((i) => i.priority !== 3).length).toLocaleString("en-US") }).waitFor();
  await v.shot("bring-6-board");

  // The page loaded again and the same file taken once more: only the one that is missing, still the same run.
  await v.load();
  await v.page.locator('[data-column="Requested"] h3 .count', { hasText: (items.slice(0, -1).filter((i) => i.priority !== 3).length).toLocaleString("en-US") }).waitFor();
  await v.begin();
  await v.choose(items);
  await says("1 request comes in now:");
  await v.press("Review in BitLogin");
  await says(`${count} requests are on your board.`);
  assert.deepEqual(await v.page.evaluate(() => [requests[0].items, requests[0].run, published.length]), [1, one.run, items.length]);
  await v.press("Done");
  await v.begin();
  await v.choose(items);
  await says(`All ${count} requests are on your board.`);
  await v.close();

  // An answer that got lost though all went in: going on makes no second card.
  const lost = await visit({ width: 1280, height: 800 });
  await lost.begin();
  await lost.choose(items.slice(0, 40));
  await lost.page.evaluate(() => { plan = [{ lost: true }]; });
  await lost.press("Review in BitLogin");
  await lost.sheet.getByText(/It broke off/).waitFor();
  assert.equal(await lost.page.evaluate(() => published.length), 40, "they are in, and this page doesn't know it");
  await lost.press("Go on in BitLogin");
  await lost.sheet.getByText("40 requests are on your board.").waitFor();
  assert.equal(await lost.page.evaluate(() => published.length), 40);
  await lost.close();

  // Broken off, and the computers signed anew since: what went in stays away, though a new run gives new addresses.
  const anew = await visit({ width: 1280, height: 800 });
  await anew.begin();
  await anew.choose(items.slice(0, 40));
  await anew.page.evaluate(() => { plan = [{ after: 25, lost: true }]; });
  await anew.press("Review in BitLogin");
  await anew.sheet.getByText(/It broke off/).waitFor();
  await anew.press("Close");
  await anew.page.evaluate(() => { window.rosterAt = Math.floor(Date.now() / 1000) - 55; });
  await anew.begin();
  await anew.choose(items.slice(0, 40));
  await anew.sheet.getByText(/You chose your computers just now/).waitFor();
  await anew.sheet.getByText(/^Part of a list may have come in before/).waitFor();
  assert.equal(await anew.page.evaluate(() => requests.length), 1, "a last batch may still land: nothing is asked for a minute");
  // That minute later.
  await anew.page.evaluate(() => { const k = "bitportal:agents-board-bring"; localStorage.setItem(k, JSON.stringify(JSON.parse(localStorage.getItem(k)).map((r) => ({ ...r, over: r.over - 70 })))); });
  await anew.choose(items.slice(0, 40));
  await anew.sheet.getByText("15 requests come in now:").waitFor();
  await anew.press("Review in BitLogin");
  await anew.sheet.getByText("40 requests are on your board.").waitFor();
  assert.deepEqual(await anew.page.evaluate(() => [published.length, requests[1].items, requests[0].run === requests[1].run]), [40, 15, false]);
  await anew.close();

  // Nobody keeps the board yet: that comes first, and nothing is asked in BitLogin.
  const none = await visit({ width: 1280, height: 800 }, { roster: false });
  await none.begin();
  await none.choose(items);
  await none.sheet.getByText(/First choose which of your computers/).waitFor();
  await none.shot("bring-who-first");
  await none.press("Who takes part");
  assert.deepEqual(await none.page.evaluate(() => [window.people, requests.length]), [true, 0]);
  await none.close();

  const phone = await visit({ width: 390, height: 844 });
  assert.equal(await phone.page.getByRole("button", { name: "Bring in a list" }).count(), 0, "a file and who takes part are for a computer's window");
  await phone.close();
  assert.deepEqual(errors, []);
  console.log(`Bring in a list: ${count} requests read, approved once, cut off and gone on with, nothing twice.`);
} finally {
  await browser.close();
}
