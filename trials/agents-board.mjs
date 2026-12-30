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
async function begin({ on, cards, shelves }) {
  const owner = "1".repeat(64), key = "2".repeat(64), now = Math.floor(Date.now() / 1000);
  const chat = { id: "a0000000-aaaa-4bbb-8ccc-123456789abc", kind: "codex", title: "Lantern light", folder: "/home/me/Lantern", can: ["send"], updated: now, state: "waiting" };
  const view = { host: { pubkey: key, owner, name: "Laptop", addedAt: 1 }, silent: !on, trouble: "", state: { host: "Laptop", sessions: [chat] }, backlog: { runner: true, agents: [] } };
  const packed = async (v) => {
    const s = new Blob([JSON.stringify(v)]).stream().pipeThrough(new CompressionStream("deflate-raw"));
    return btoa(String.fromCharCode(...new Uint8Array(await new Response(s).arrayBuffer())));
  };
  window.sent = JSON.parse(localStorage.getItem("trial-sent") ?? "[]");
  window.copy = async (list, taken = {}, at = now, shelved = undefined) => ({ id: String(at).padStart(64, "0"), pubkey: key, kind: 30078, created_at: at, tags: [["d", "bitportal/board"]], content: JSON.stringify({ v: 1, at, z: await packed({ cards: list, taken, ...(shelved ? { shelved } : {}) }) }) });
  const vault = window.vault = async () => ({ pubkey: owner, sign: async (t) => ({ ...t, id: "e".repeat(64), pubkey: owner, sig: "" }), seal: async (t) => t, open: async (n) => n.content });
  window.note = cards && await copy(cards, {}, now - 47 * 60, shelves && shelves.reduce((n, s) => n + s.length, 0));
  window.shelfNotes = await Promise.all((shelves ?? []).map(async (list, k) => ({ id: `5${k}`.padEnd(64, "0"), pubkey: key, kind: 30078, created_at: now - 47 * 60, tags: [["d", `bitportal/board/${k}`]], content: JSON.stringify({ v: 1, at: now - 47 * 60, z: await packed({ shelf: k, cards: list }) }) })));
  window.relay = true;
  const agents = {
    onChange: () => () => {}, computers: () => [view], session: (_, id) => view.state.sessions.find((t) => t.id === id) ?? null, lines: () => [], open: async () => {}, close() {}, earlier: () => false,
    send: () => { throw Error("nothing is sent to a chat here"); },
    backlog: async () => ({ ok: true, answered: true, content: { ok: true, items: [], enough: true } }),
  };
  window.desk = app.boardDesk({
    me: () => window.who, vault, storage: localStorage, computers: () => [key], fetch: async () => (window.relay ? [...shelfNotes, ...(note ? [note] : [])] : null),
    ask: async (c) => { (window.asked ??= []).push(c); const it = (shelves ?? []).flat().find((x) => x.id === c.id); return it ? { ok: true, item: { ...it, body: `${it.body.replace("…", "")} and here is the end.`, cut: undefined } } : null; },
    box: () => app.sealedBox({ key: "bitportal:agents-board:trial", vault, mayKeep: () => true, keptMs: Infinity }, app.readKeptBoard, (k) => !k.entries.length && !k.project),
    leave: async (c) => { if (!window.relay) return false; sent.push(c); localStorage.setItem("trial-sent", JSON.stringify(sent)); return true; },
  });
  window.who = owner;
  window.switchAccount = app.threads(agents, () => {}, document, undefined, undefined, desk);
  switchAccount(owner, true);
}

// As the copy has them, which is 47 minutes old.
const sec = Math.floor(Date.now() / 1000) - 47 * 60, min = 60, hour = 3600;
let n = 0;
const card = (project, title, status, more = {}) => {
  const id = (0xa1b200000000 + ++n * 0x1357911).toString(16).padStart(12, "0");
  return { id, ref: `${project.replace(/ /g, "").toUpperCase()}-${id.slice(-3).toUpperCase()}`, title, area: "general", project, priority: 2, status, body: "", checks: [], requester: "owner", branch: "", pr: "", claim: null, created: sec - n * 2 * hour, updated: sec - n * hour, at: sec - n * hour, since: sec - n * hour, ...more };
};
const held = (provider, machine, ago) => ({ claim: { holder: `${provider}-${machine}`, machine, at: sec - 2 * hour, until: sec + 900, chat: "a0000000-aaaa-4bbb-8ccc-123456789abc", provider }, at: sec - ago * min });
const cards = [
  card("Garden", "A gate that closes by itself", "proposed", { said: "The gate always stands open. I want it to close by itself, but slowly, so that nobody gets hurt.", due: new Date((sec + 2 * 86400) * 1000).toISOString().slice(0, 10) }),
  card("Museum", "Old letters readable on a phone", "proposed", { said: "The letters are too small on my phone." }),
  card("Lantern", "Quieter wind at night", "proposed", { requester: "agent claude-laptop" }),
  card("Garden", "Ivy on the south wall", "ready", { said: "More ivy please.", checks: ["It covers the wall from the ground to the window"] }),
  card("Lantern", "Rain that wets the stones", "ready", { stopped: true, branch: "agents/rain", tried: [{ at: sec, who: "claude", says: "A second layer of paint. Too slow in a headset." }] }),
  card("Lantern", "Warm light inside the lantern, second look", "in progress", { ...held("codex", "Laptop", 4), said: "The light in the lantern is too white. Make it like a candle.\n\nAnd it should flicker a little, but not nervously.", body: "Change the color to candlelight and add a slow flicker that never falls below 85 percent.", checks: ["Looks like your photo of the candle", "As fast as before on a Quest 3S"], progress: "Trying three flickers beside each other", branch: "agents/candle" }),
  card("Museum", "Find a letter by its year", "in progress", { ...held("claude", "Desktop", 11), asks: { id: "f".repeat(64), at: sec - 11 * min, by: "Claude", says: "Should letters without a year stand at the end?", choices: ["At the end", "Leave them out"] } }),
  card("Garden", "Path lights that follow you", "review", { waits: "tests", said: "Lights along the path." }),
  card("Lantern", "Hang it up with one hand", "review", { ...held("claude", "Desktop", 30), waits: "adam", said: "I can't hang it up while I hold something.", progress: "Take the lantern in one hand and let go near the hook: https://lantern.example/hook" }),
  card("Museum", "Turn a page by swiping", "done", { live: { at: sec - 3 * hour, version: "0.42.0", url: "https://museum.example/" } }),
  card("Garden", "Old seed lists cleared away", "done", { live: { at: sec - 5 * hour, proof: "41 lists, kept in the archive" } }),
];

const PROJECTS = ["Aquarium", "Bakery", "Cathedral", "Darkroom", "Embassy", "Ferry", "Garden", "Harbor", "Ice Rink", "Junction"];
const LONG = "The lighthouse stairs should turn the other way because everybody who carries something heavy walks into the lamp on the third landing and then has to go all the way back";
const many = [
  ...Array.from({ length: 60 }, (_, i) => card(PROJECTS[i % 10], i % 7 === 1 ? LONG.slice(0, 160) : i % 11 === 3 ? "https://example.com/a-very-long-address-without-any-place-to-break-it-that-somebody-pasted" : `Request number ${i + 1}, of the usual length`, "proposed", { said: "As written." })),
  ...Array.from({ length: 21 }, (_, i) => card(PROJECTS[i % 10], i % 5 === 2 ? LONG.slice(0, 160) : `Something for later, ${i + 1}`, "ready")),
  card("Ice Rink", LONG.slice(0, 160), "in progress", { claim: { ...held("codex", "Laptop", 3).claim, until: sec - 5 * hour, quiet: sec + 9 * hour }, at: sec - 6 * hour }),
  card("Cathedral", LONG.slice(0, 160), "review", { ...held("claude", "Desktop", 30), waits: "adam", progress: "Walk up to the third landing with the box in both arms, turn at the lamp and come down again: https://lighthouse.example/stairs/third-landing?with=box" }),
  ...Array.from({ length: 30 }, (_, i) => card(PROJECTS[i % 10], `Finished, ${i + 1}`, "done", { live: { at: sec - i * 9 * hour, version: `1.${30 - i}.0` } })),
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
  const wide = await visit({ width: 1280, height: 800 }, { on: false, cards });
  await wide.board();
  await wide.page.locator(".board-card").nth(10).waitFor();
  assert.match(await wide.page.locator("#board .as-of").textContent(), /^As of (yesterday )?\d\d:\d\d\. No computer is on\.$/);
  assert.deepEqual(await wide.page.locator("#board .columns h3").allTextContents(), ["Requested3", "Next2", "Working2", "Testing2", "Live2"]);
  await wide.shot("board-computer");
  const sheet = wide.page.locator("#board");
  assert.equal(await sheet.locator(".at-work").count(), 0, "with no computer on nothing is shown at work");
  assert.match(await sheet.locator(".board-card", { hasText: "Warm light" }).textContent(), /Codex on Laptop, last news (yesterday )?\d\d:\d\d/);
  const test = sheet.locator(".board-card", { hasText: "Hang it up" });
  assert.match(await test.textContent(), /let go near the hook/);
  assert.equal(await test.locator("a").getAttribute("href"), "https://lantern.example/hook");

  // With the mouse: taken, seen where it may go, and put there; back again with Undo.
  const middle = async (l) => { let b; while (!(b = await l.boundingBox())) await wide.page.waitForTimeout(20); return [b.x + b.width / 2, b.y + Math.min(b.height, 300) / 2]; };
  const col = (name) => sheet.locator(`[data-column="${name}"]`), mouse = wide.page.mouse;
  const carry = async (title, to) => {
    await mouse.move(...await middle(sheet.locator(".board-card", { hasText: title }).first()));
    await mouse.down();
    await mouse.move(...await middle(col(to)), { steps: 8 });
  };
  await carry("A gate that closes", "Next");
  await wide.shot("board-computer-drag");
  assert.deepEqual(await sheet.locator(".takes").evaluateAll((all) => all.map((s) => s.dataset.column)), ["Next", "Live"]);
  assert.equal(await sheet.locator(".over").getAttribute("data-column"), "Next");
  // Under the pointer, not beside it.
  const at = await middle(col("Next")), g = await sheet.locator(".carried").boundingBox();
  assert.ok(at[0] > g.x && at[0] < g.x + g.width && at[1] > g.y && at[1] < g.y + g.height, "the card is where the hand is");
  await mouse.up();
  await col("Next").getByText("A gate that closes").waitFor();
  assert.equal(await sheet.locator(".card-sheet[open]").count(), 0, "letting go doesn't open it");
  await wide.press("Undo");
  await col("Requested").getByText("A gate that closes").waitFor();
  await carry("A gate that closes", "Working");
  await mouse.up();
  assert.equal(await col("Requested").getByText("A gate that closes").count(), 1, "a column that takes nothing takes nothing");
  await carry("A gate that closes", "Next");
  await wide.page.keyboard.press("Escape");
  await mouse.up();
  assert.equal(await sheet.locator(".carried, .carrying").count(), 0);
  assert.equal(await col("Requested").getByText("A gate that closes").count(), 1, "Escape puts it back");
  assert.equal(await wide.page.locator("#board[open]").count(), 1, "and the board stays");
  await carry("Warm light inside", "Next");
  assert.equal(await sheet.locator(".carried").count(), 0, "one with an agent at work stays where it is");
  await sheet.locator(".toast", { hasText: "Codex is working on this" }).waitFor();
  await mouse.up();
  await wide.press(/Warm light inside/);
  await wide.shot("board-computer-card");
  assert.match(await wide.page.locator(".own-words").textContent(), /not nervously\.$/);
  assert.equal(await wide.page.locator(".card-sheet").getByRole("button", { name: "Move", exact: true }).count(), 0, "a card with an agent at work isn't moved from under it");
  await wide.close();
  const lit = await visit({ width: 1280, height: 800 }, { on: true, cards });
  await lit.board();
  await lit.page.locator(".at-work").waitFor();
  assert.match(await lit.page.locator(".at-work").textContent(), /^Codex on Laptop, last news \d+ min ago$/);
  await lit.close();

  // In BitBrowser's panel: everything large enough for a finger or a controller, the way in as well.
  const panel = await visit({ width: 1104, height: 608 }, { on: true, cards });
  await panel.page.evaluate(() => { document.body.dataset.agentsSurface = "bitbrowser"; });
  const small = (where) => panel.page.locator(where).locator("button:visible, select:visible, textarea:visible, input:visible").evaluateAll((all) => all.map((e) => [e.textContent.trim().slice(0, 20), e.getBoundingClientRect()]).filter(([, b]) => b.width < 42 || b.height < 42).map(([says, b]) => `${says} ${b.width}x${b.height}`));
  assert.ok((await panel.page.locator("#board-open").boundingBox()).height >= 42, "the way to the board");
  await panel.board();
  await panel.page.locator(".board-card").first().waitFor();
  assert.deepEqual(await small("#board"), []);
  await panel.shot("board-panel");
  await panel.close();

  // A lot of it: sixty in one column, long titles, ten projects.
  for (const [name, size] of [["computer", { width: 1280, height: 800 }], ["phone", { width: 390, height: 844 }], ["small-phone", { width: 375, height: 667 }]]) {
    const v = await visit(size, { on: false, cards: many });
    await v.board();
    await v.page.locator(".board-card").first().waitFor();
    await v.shot(`board-many-${name}`);
    const wider = await v.page.evaluate(() => [...document.querySelectorAll("#board .board-card, #board .columns > section")].filter((e) => e.offsetParent && e.scrollWidth > e.clientWidth + 1).length);
    assert.equal(wider, 0, "nothing sticks out of its card");
    const ask = await v.page.locator("#board .ask textarea").boundingBox();
    assert.ok(ask && ask.y + ask.height <= size.height, "the box for a new request stays on the screen");
    await v.press("45 more");
    assert.equal(await v.page.locator('[data-column="Requested"] .board-card').count(), 60);
    if (name === "computer") {
      await v.page.locator('[data-column="Requested"] .board-card').first().getByRole("button").click();
      await v.press("Move");
      await v.press(/^Next/);
      await v.page.locator('[data-column="Next"] .landed').waitFor();
      const seen = await v.page.locator('[data-column="Next"] .landed').boundingBox();
      assert.ok(seen.y > 100 && seen.y + seen.height < size.height - 60, "where it went is in view, also behind a long column");
      const undo = await v.page.locator("#board .toast").boundingBox();
      assert.ok(undo.height > 40 && undo.height < 80, "Undo has its own line");
      await v.shot("board-many-computer-moved");
    } else {
      await v.press(/^1\s*Testing/);
      await v.shot(`board-many-${name}-testing`);
    }
    await v.close();
  }

  // Everything there ever was: 1,500 requests on eight shelves, found by a word, and the whole of a card from a computer.
  const shelves = Array.from({ length: 8 }, (_, k) => Array.from({ length: 188 }, (_, i) => card(PROJECTS[(i + k) % 10], i === 90 ? `The heron number ${k}` : `Old request ${k * 188 + i + 1}`, "proposed", { body: "It begins like this…", cut: true, ...(i % 6 === 5 ? { priority: 3 } : {}) })));
  for (const [name, size] of [["computer", { width: 1280, height: 800 }], ["phone", { width: 390, height: 844 }], ["small-phone", { width: 375, height: 667 }]]) {
    const v = await visit(size, { on: true, cards, shelves }), b = v.page.locator("#board"), requested = b.locator('[data-column="Requested"] .board-card');
    const began = Date.now();
    await v.board();
    await requested.first().waitFor();
    console.log(`1,504 requests on a ${name}: ${Date.now() - began} ms until they stand`);
    assert.ok(!/on the way/.test(await b.locator(".as-of").textContent()), "none is missing");
    await v.shot(`board-everything-${name}`);
    // What is on hold stays away until its button is pressed, and stands alone then.
    const count = b.locator(name === "computer" ? '[data-column="Requested"] h3 .count' : '.stages [data-stage="Requested"] .count'), onHold = b.getByRole("button", { name: /^On hold/ });
    assert.deepEqual([await count.textContent(), await onHold.textContent(), await onHold.getAttribute("aria-pressed")], ["1,259", "On hold 248", "false"]);
    await onHold.click();
    assert.equal(await count.textContent(), "248");
    assert.equal(await b.locator('[data-column="Requested"] .board-card .state').first().textContent(), "On hold");
    await v.shot(`board-everything-${name}-on-hold`);
    await onHold.click();
    await v.press("100 more of 1,244");
    assert.equal(await requested.count(), 115);
    const find = b.getByLabel("Search the board");
    await find.click();
    await v.page.keyboard.type("heron");
    await v.page.waitForFunction(() => document.querySelectorAll('[data-column="Requested"] .board-card').length === 8);
    assert.equal(await find.inputValue(), "heron", "the field keeps its place while the board is drawn anew");
    const field = await find.boundingBox();
    assert.ok(field.x >= 0 && field.x + field.width <= size.width && (name === "computer" || field.height >= 42), "the field is on the screen, on a phone large enough for a finger");
    assert.ok((await requested.first().boundingBox()).y > field.y + field.height, "what was found begins at the top");
    await v.shot(`board-everything-${name}-found`);
    await v.press(/The heron number 3/);
    await b.locator(".whole", { hasText: "It begins like this and here is the end." }).waitFor();
    assert.equal(await v.page.evaluate(() => asked.filter((c) => c.op === "get").length), 1, "asked for once");
    await v.press("Close");
    await find.press("Escape");
    assert.equal(await b.evaluate((e) => e.open), true, "Escape empties the field and the board stays");
    assert.equal(await requested.count(), 15);
    await v.close();
  }

  // A phone: one stage at a time.
  const phone = await visit({ width: 390, height: 844 }, { on: false, cards }), { page } = phone;
  await phone.board();
  await page.locator(".board-card:visible").first().waitFor();
  await phone.shot("board-phone");
  await phone.press(/A gate that closes/);
  await phone.shot("board-phone-card");
  await phone.press("Move");
  await phone.shot("board-phone-move");
  assert.deepEqual(await page.locator(".move-row strong").allTextContents(), ["Next", "Live"], "only where it can go");
  await page.getByText("Working and Testing come by themselves.").waitFor();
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
  await page.getByLabel("Project of the new request").selectOption("Garden");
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
  assert.equal(went.item.project, "Garden");
  // The next one begins with that project, and with the one they look at where they look at one.
  const next = page.getByLabel("Project of the new request");
  assert.equal(await next.inputValue(), "Garden");
  await phone.press("Lantern");
  assert.equal(await next.inputValue(), "Lantern");
  await phone.press("All projects");
  assert.equal(await next.inputValue(), "Garden");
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
  assert.deepEqual(await page.evaluate(async () => (await app.sealedBox({ key: "bitportal:agents-board:trial", vault, mayKeep: () => true, keptMs: Infinity }, app.readKeptBoard, () => false).use(who)).entries), []);
  await phone.close();

  const empty = await visit({ width: 390, height: 844 }, { on: false, cards: [] });
  await empty.board();
  await empty.page.locator("#board .welcome").waitFor();
  await empty.shot("board-phone-first");
  await empty.close();
  assert.deepEqual(errors, []);
  console.log("The board: read with every computer off, a card in full, moved and taken back, a request kept over a reload and counted once.");
} finally { await browser.close(); }
