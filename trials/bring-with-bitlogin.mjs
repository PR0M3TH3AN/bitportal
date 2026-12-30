// A whole backlog comes onto the board, with every part real but the network: BitLogin's own build (its signer frame, its
// window, its client), this build's Agents page, and the real helper of a computer. The account is made in BitLogin here
// and thrown away; the relay and BitRelay's import are on this machine; the 1,419 requests are made up.
//   1. "Who takes part": the roster, signed in BitLogin's window, is what the helper takes the board from.
//   2. "Bring in a list": BitLogin shows all of them, one press; stopped halfway; the page loaded again; gone on with.
//   3. On the board: each once, all under Requested, those on hold apart, and no agent was started.
//   4. The same file again: all there already, and nothing is asked.
// It takes about five minutes: BitLogin takes two reviews a minute, and a roster has to be a minute old.
//
//   BITLOGIN: a checkout of bitlogin with `npm run build:demo` done. AGENTS_CHECKOUT: one of nswp-agents. SHOTS: a folder.
//   npm run build && BITLOGIN=… AGENTS_CHECKOUT=… npm run trial -- trials/bring-with-bitlogin.mjs
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { SEALED } from "./sealed.mjs";
import { rulesOf, SIGN_IN_ORIGIN, TYPES } from "./served.mjs";
import { relayHere } from "./stand-ins/relay-here.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url)), DIST = path.join(HERE, "..", "dist"), { BITLOGIN, AGENTS_CHECKOUT, SHOTS } = process.env;
const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const THEIRS = path.join(BITLOGIN ?? "", "packages/demo/dist"), HELPER = path.join(AGENTS_CHECKOUT ?? "", "sessions-channel");
if (!BITLOGIN || !fs.existsSync(path.join(THEIRS, "vendor/bitlogin/bitlogin-client.js"))) throw Error("BITLOGIN: a checkout of bitlogin, after npm run build:demo.");
if (!AGENTS_CHECKOUT || !fs.existsSync(path.join(HELPER, "board-copy.mjs"))) throw Error("AGENTS_CHECKOUT: a checkout of nswp-agents.");
if (!fs.existsSync(path.join(DIST, "agents", "index.html"))) throw Error("Build first: npm run build");
const { chromium } = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const { WebSocketServer } = await import(`${NSWP}/node_modules/ws/wrapper.mjs`);
const core = await import(path.join(HERE, "..", "vendor", "nswp", "nswp-core.js"));
const PORTAL = "https://portal.bitblocks.network", BITRELAY = "wss://relay.bitblocks.network", IMPORT = "https://relay.bitblocks.network/v1/me/";
const step = (s) => console.log(`${new Date().toISOString().slice(11, 19)} ${s}`);
const sleep = (ms) => new Promise((ok) => setTimeout(ok, ms));
const until = async (what, ms, why) => { for (const end = Date.now() + ms; Date.now() < end; await sleep(200)) { const got = await Promise.resolve().then(what).catch(() => null); if (got) return got; } assert.fail(typeof why === "function" ? await why() : why); };
const closers = [];
const over = async (code) => { for (const c of closers.splice(0).reverse()) await Promise.resolve().then(c).catch(() => {}); process.exit(code); };
setTimeout(() => { console.error("bring-with-bitlogin: over twelve minutes, stopped"); void over(2); }, 12 * 60_000).unref();

const OUT = fs.mkdtempSync(path.join(os.tmpdir(), "bring-with-bitlogin-")), mk = (...p) => (fs.mkdirSync(path.join(OUT, ...p), { recursive: true }), path.join(OUT, ...p));
closers.push(() => fs.rmSync(OUT, { recursive: true, force: true }));
const relay = await relayHere({ WebSocketServer, verify: core.verifyEvent });
closers.push(() => relay.close());
// BitLogin makes an account only once two relays have kept its recovery copy. Everything else is read from the first.
const second = await relayHere({ WebSocketServer, verify: core.verifyEvent }), RELAYS = `${relay.url},${second.url}`;
closers.push(() => second.close());

// ---- The list: as many as the real one, and as long; one in six on hold ----
const AREAS = ["The Forge", "BitPortal", "BitLogin", "BitBrowser", "NSWP", "BitRoad", ""], TOTAL = 1419;
const items = Array.from({ length: TOTAL }, (_, i) => ({ title: `Made-up request ${i + 1}`, ...(AREAS[i % 7] ? { area: AREAS[i % 7] } : {}), priority: i % 6 === 5 ? 3 : i % 3,
  body: `What is wanted in number ${i + 1}, in words of nobody's.\n` + "The wall takes the slope in level rises. ".repeat(i % 40 === 0 ? 95 : i % 34) }));
const HOLD = items.filter((i) => i.priority === 3).length, list = path.join(OUT, "list.json");
fs.writeFileSync(list, JSON.stringify({ items }));

// ---- BitLogin at its own address: its build, under the rules its live site sends, and the relay on this machine ----
const live = JSON.parse(fs.readFileSync(path.join(BITLOGIN, "vercel.json"), "utf8")).headers.map((r) => ({ fits: new RegExp(`^${r.source}$`), headers: r.headers }));
const theirRules = (at) => {
  const out = {};
  for (const r of live) if (r.fits.test(at)) for (const { key, value } of r.headers) out[key] = value;
  if (out["Content-Security-Policy"]) out["Content-Security-Policy"] = out["Content-Security-Policy"].replace(/;?\s*upgrade-insecure-requests/, "").replace(/\bwss:/, `wss: ${relay.url} ${second.url}`);
  return out;
};
const OWN = `<!doctype html><meta charset="utf-8"><title>BitLogin's own widget</title><bitlogin-auth vault-relays="${RELAYS}" discovery-relays="${RELAYS}"></bitlogin-auth><script type="module" src="/vendor/bitlogin/bitlogin.js"></script>`;
const site = http.createServer((req, res) => {
  const at = new URL(req.url ?? "/", "http://x").pathname, name = at.endsWith("/") ? `${at}index.html` : at;
  if (at === "/connect/widget-test.html") return void res.writeHead(200, { "Content-Type": TYPES[".html"] }).end(OWN);
  const file = path.join(THEIRS, path.normalize(name));
  if (!file.startsWith(THEIRS) || !fs.existsSync(file) || !fs.statSync(file).isFile()) return void res.writeHead(404).end();
  let body = fs.readFileSync(file);
  if (name.endsWith(".html")) body = body.toString("utf8").replace('<html lang="en">', `<html lang="en" data-vault-relays="${RELAYS}" data-discovery-relays="${RELAYS}">`);
  res.writeHead(200, { ...theirRules(at), "Content-Type": TYPES[path.extname(file)] ?? "application/octet-stream", "Cache-Control": "no-store" }).end(body);
});
await new Promise((ok) => site.listen(0, "127.0.0.1", ok));
closers.push(() => (site.closeAllConnections(), site.close()));
const SIGN_IN = `http://localhost:${site.address().port}`;

// ---- The browser. One switch of each name counts, so all that is off stands in one. ----
const browser = await chromium.launch({ channel: "chrome", args: [...SEALED("127.0.0.1", "localhost"), "--disable-features=WebRtcHideLocalIpsWithMdns,LocalNetworkAccessChecks,ThirdPartyStoragePartitioning"] });
closers.push(() => browser.close());
const context = await browser.newContext({ viewport: { width: 1280, height: 800 } }), errors = [];
context.on("page", (p) => p.on("pageerror", (e) => errors.push(`${p.url().slice(0, 60)} ${String(e).slice(0, 300)}`)));
await context.routeWebSocket(/^wss?:\/\//, (ws) => {
  if ([relay, second].some((r) => ws.url().startsWith(r.url))) return void ws.connectToServer();
  if (!ws.url().startsWith(BITRELAY)) return void ws.onMessage((raw) => { // Any other relay has nothing.
    const m = JSON.parse(String(raw));
    if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""]));
    if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]]));
  });
  const up = new WebSocket(relay.url), held = [];
  up.onopen = () => { for (const m of held.splice(0)) up.send(m); };
  up.onmessage = (e) => ws.send(String(e.data));
  ws.onMessage((m) => (up.readyState === 1 ? up.send(String(m)) : held.push(String(m))));
  ws.onClose(() => up.close());
});
// This build, asking BitLogin where it is here instead of at its live address.
const rules = rulesOf(DIST), here = (s) => s.replaceAll(SIGN_IN_ORIGIN, SIGN_IN);
await context.route(`${PORTAL}/**`, (route) => {
  const at = new URL(route.request().url()).pathname, name = at.endsWith("/") ? `${at}index.html` : at, theirs = at.startsWith("/vendor/bitlogin/"), root = theirs ? THEIRS : DIST, file = path.join(root, path.normalize(name));
  if (!file.startsWith(root) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: "not here" });
  const type = TYPES[path.extname(file)] ?? "application/octet-stream", raw = fs.readFileSync(file);
  const headers = Object.fromEntries(Object.entries(rules(at)).map(([k, v]) => [k, here(v).replace(/;?\s*upgrade-insecure-requests/, "")]));
  return route.fulfill({ status: 200, contentType: type, headers, body: !theirs && /html|javascript|json/.test(type) ? here(raw.toString("utf8")) : raw });
});
// BitRelay's two addresses for a whole backlog.
const cors = { "Access-Control-Allow-Origin": SIGN_IN, "Access-Control-Allow-Headers": "Authorization,Content-Type", "Access-Control-Allow-Methods": "GET,POST" };
let batches = 0, slow = 0;
const cards = () => relay.kept().filter((e) => e.kind === 30442);
await context.route(`${IMPORT}**`, async (route) => {
  const req = route.request();
  if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors });
  if (req.url().endsWith("/usage")) return route.fulfill({ headers: cors, json: { live: { bytes: 0, limitBytes: 50_000_000 }, daily: { imports: 0, importLimit: 20_000 } } });
  if (slow) await sleep(slow);
  batches++;
  return route.fulfill({ headers: cors, json: { results: relay.bring(req.postDataJSON().events) } });
});

async function everything() {
  // ---- An account, made in BitLogin and thrown away ----
  step("an account in BitLogin");
  const own = await context.newPage(), w = own.locator("bitlogin-auth");
  await own.goto(`${SIGN_IN}/connect/widget-test.html`);
  await w.locator('[data-action="goto-create"]').first().click({ timeout: 60_000 });
  await w.locator('form[data-form="create-name"] input[name="loginName"]').fill(`bring-${Date.now().toString(36)}`);
  await w.locator('form[data-form="create-name"] button[type="submit"]').click();
  await until(() => w.locator("#generatedPassword").inputValue(), 30_000, "a password was made");
  await w.locator("#saved-check").check();
  await w.locator('form[data-form="create-credential"] button[type="submit"]').click();
  await w.locator(".phrase-word").first().waitFor({ timeout: 120_000 }).catch(async () => assert.fail(`the account was made\n${await w.evaluate((e) => (e.shadowRoot ?? e).textContent.slice(-1500))}\n${errors.join("\n")}`));
  const phrase = (await w.locator(".phrase-word").allTextContents()).map((c) => c.replace(/^\s*\d+\.\s*/u, "").trim());
  await w.locator('[data-action="goto-verify-phrase"]').click();
  const asked = w.locator('form[data-form="verify-phrase"] input');
  await asked.first().waitFor({ timeout: 30_000 });
  for (const one of await asked.all()) await one.fill(phrase[Number((await one.getAttribute("name")).replace("confirm-", ""))]);
  await w.locator('form[data-form="verify-phrase"] button[type="submit"]').click();
  await w.locator(".pubkey").waitFor({ timeout: 120_000 });
  const OWNER = await own.evaluate(() => window.bitlogin.activeSession().publicKey);
  await own.close();

  // ---- Their computer: the real helper, taking part in the board ----
  step("a computer with the real helper");
  await import(path.join(HERE, "stand-ins", "agents", "nostr-tools.mjs"));
  const { loadKey } = await import(path.join(HELPER, "thread.mjs"));
  const conf = mk("laptop", ".config", "nswp-sessions"), key = loadKey(path.join(conf, "host.key")), none = path.join(OUT, "no-such-program"), config = path.join(conf, "host.json");
  fs.writeFileSync(config, JSON.stringify({ name: "Workshop", owners: [core.encodeNpub(OWNER)], relays: [BITRELAY], claude: none, codex: none, backlog: {} }), { mode: 0o600 });
  let said = "";
  const host = spawn(process.execPath, ["--import", path.join(HELPER, "seal.mjs"), "--import", path.join(HERE, "stand-ins", "bitrelay-is-here.mjs"), "--import", path.join(HERE, "stand-ins", "agents", "nostr-tools.mjs"), path.join(HELPER, "host.mjs"), "--config", config],
    { env: { PATH: process.env.PATH, HOME: path.join(OUT, "laptop"), CLAUDE_CONFIG_DIR: mk("laptop", ".claude"), CODEX_HOME: mk("laptop", ".codex"), NSWP, HERE: relay.url }, stdio: ["ignore", "ignore", "pipe"] });
  host.stderr.on("data", (d) => (said += d));
  closers.push(() => { host.kill("SIGTERM"); });
  const helperSaid = () => `the helper: ${host.exitCode ?? "runs"}\n${said.slice(-3000)}`;

  // ---- The board on the Agents page, signed in by BitLogin alone ----
  await context.addInitScript(({ at, seed }) => {
    if (location.origin !== at || localStorage.getItem("trial-seeded")) return;
    localStorage.setItem("trial-seeded", "1");
    for (const [k, v] of Object.entries(seed)) localStorage.setItem(k, v);
  }, { at: PORTAL, seed: { "bitportal:asks": '["messages"]', "bitportal:agent-hosts": JSON.stringify([{ pubkey: key.me, owner: OWNER, name: "Workshop", relays: [BITRELAY], addedAt: Math.floor(Date.now() / 1000) }]) } });
  const page = await context.newPage(), board = page.locator("#board"), sheet = board.locator(".bring-sheet");
  const shot = async (p, name) => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, `bring-real-${name}.png`) }); };
  const looks = async () => { await shot(page, "stuck"); return `${await page.evaluate(() => document.body.innerText.slice(0, 1500))}\n${helperSaid()}\n${errors.join("\n")}`; };
  const toBoard = async () => {
    await page.goto(`${PORTAL}/agents/`);
    await until(() => page.locator("#board-open").isVisible(), 60_000, async () => `the page is signed in\n${await looks()}`);
    await page.locator("#board-open").click();
    await board.locator("header").first().waitFor();
  };
  step("the Agents page");
  await toBoard();
  await until(() => board.getByRole("button", { name: "Who takes part" }).first().isVisible(), 30_000, looks);
  /** BitLogin's window for the next review, as the press on this page opens it. */
  const review = async (press) => {
    const came = context.waitForEvent("page", { timeout: 30_000 });
    await press();
    const win = await came;
    await win.waitForLoadState();
    return win;
  };

  // ---- 1. Who takes part ----
  step("who takes part");
  const people = page.locator("#backlog-roster");
  await board.getByRole("button", { name: "Who takes part" }).first().click();
  const tick = people.locator('input[name="runner"]').first();
  await until(async () => { if (await tick.isVisible()) return true; const again = page.locator("#backlog").getByRole("button", { name: "Refresh" }).first(); if (await again.isVisible()) await again.click(); await sleep(2500); return false; }, 90_000, looks);
  await tick.check();
  await people.getByRole("button", { name: "Review roster" }).click();
  const toSign = people.getByRole("button", { name: "Review and sign in BitLogin" });
  await toSign.waitFor({ timeout: 30_000 });
  await shot(page, "1-who-takes-part");
  let win = await review(() => toSign.click());
  await win.locator("#confirm-yes").waitFor({ timeout: 60_000 });
  await shot(win, "2-roster-in-bitlogin");
  await sleep(1200);
  await win.locator("#confirm-yes").click();
  await people.getByText("Roster verified on BitRelay.").waitFor({ timeout: 60_000 }).catch(async () => assert.fail(await looks()));
  const roster = relay.kept().find((e) => e.kind === 30441);
  assert.equal(roster.pubkey, OWNER);
  await page.keyboard.press("Escape");

  // ---- 2. The list, stopped halfway, and gone on with after the page was loaded again ----
  const choose = async () => {
    await toBoard();
    const button = board.getByRole("button", { name: "Bring in a list" });
    await until(() => button.isVisible(), 60_000, async () => `this BitLogin can bring a list\n${await looks()}`);
    await until(async () => {
      if (!await sheet.isVisible()) await button.click();
      const choice = sheet.getByRole("button", { name: "Choose the file" });
      if (await choice.isVisible()) await sheet.locator("input[type=file]").setInputFiles(list);
      await sleep(3000);
      return await sheet.locator("footer button.main").isVisible() && !await choice.isVisible();
    }, 240_000, looks); // An empty board has no copy yet: opening this asks the computer for one.
  };
  step("the list is chosen");
  await choose();
  assert.match(await sheet.innerText(), /1,419 requests come in:/);
  assert.match(await sheet.innerText(), /You and the computer you chose can read them\. An agent working on it could read them too\./);
  await shot(page, "3-the-list");
  win = await review(() => sheet.getByRole("button", { name: "Review in BitLogin" }).click());
  await win.locator("#cards").waitFor({ timeout: 90_000 }).catch(async () => assert.fail(`BitLogin shows the cards\n${await win.evaluate(() => document.body.innerText).catch(() => "closed")}\n${await looks()}`));
  assert.match(await win.locator("#cards-title").innerText(), /1,419 cards/);
  await shot(win, "4-in-bitlogin");
  await win.setViewportSize({ width: 375, height: 676 });
  await shot(win, "4-in-bitlogin-375");
  assert.equal(cards().length, 0, "nothing before the press");
  slow = 150;
  await sleep(1200);
  await win.locator("#cards-yes").click();
  await until(() => cards().length >= 300, 120_000, looks);
  await win.locator("#cards-no").click();
  await sheet.getByRole("button", { name: "Go on in BitLogin" }).waitFor({ timeout: 60_000 }).catch(async () => assert.fail(await looks()));
  const half = cards().length, first = new Map(cards().map((e) => [e.tags.find((t) => t[0] === "d")[1], e.id]));
  assert.ok(half >= 300 && half < TOTAL, `stopped halfway: ${half}`);
  assert.match(await sheet.innerText(), /It was stopped, or the time ran out\./);
  await shot(page, "5-stopped");
  if (!win.isClosed()) await win.close();
  slow = 0;
  step(`stopped at ${half}; the page is loaded again`);
  await sleep(61_000); // BitLogin takes two reviews a minute.
  await choose();
  const left = Number(/([\d,]+) requests? comes? in/.exec(await sheet.innerText())?.[1].replace(",", ""));
  step(`the page offers ${left} of ${TOTAL}`);
  assert.ok(left >= TOTAL - half && left <= TOTAL, String(left));
  await shot(page, "6-gone-on-with");
  win = await review(() => sheet.locator("footer button.main").click());
  await win.locator("#cards").waitFor({ timeout: 90_000 });
  await sleep(1200);
  const began = Date.now();
  await win.locator("#cards-yes").click();
  await sheet.getByText("1,419 requests are on your board.").waitFor({ timeout: 300_000 }).catch(async () => assert.fail(await looks()));
  step(`all in; the second part took ${Math.round((Date.now() - began) / 1000)} seconds`);
  assert.equal(cards().length, TOTAL, "each once");
  for (const [d, id] of first) assert.equal(cards().find((e) => e.tags.some((t) => t[0] === "d" && t[1] === d))?.id, id, "what was in stayed as it was");
  assert.ok(!cards().some((e) => /Made-up|level rises/.test(JSON.stringify(e))), "no words of theirs in the clear");

  // ---- 3. On the board ----
  await until(async () => !/They show here/.test(await sheet.innerText()), 240_000, looks);
  await shot(page, "7-all-in");
  await sheet.getByRole("button", { name: "Done" }).click();
  const requested = board.locator('section[data-column="Requested"] .count');
  await until(async () => (await requested.innerText()) === (TOTAL - HOLD).toLocaleString("en-US"), 60_000, looks);
  for (const name of await board.locator("section[data-column]").evaluateAll((all) => all.map((e) => e.dataset.column)))
    if (name !== "Requested") assert.equal(await board.locator(`section[data-column="${name}"] .count`).innerText(), "0", name);
  assert.ok(await board.getByRole("button", { name: `On hold ${HOLD}` }).isVisible());
  await shot(page, "8-the-board");
  // One opened: its words came whole from the computer.
  await board.locator('input[type="search"]').fill("Made-up request 1201");
  await board.locator("[data-card]").first().click();
  await until(async () => /in words of nobody's/.test(await board.locator(".card-sheet[open], .card-sheet:visible").first().innerText()), 60_000, looks);
  await shot(page, "9-a-card");
  assert.ok(!relay.kept().some((e) => e.kind === 4442 && e.tags.some((t) => t[1] === "claim")), "no agent took one");

  // ---- 4. The same file again ----
  step("the same file again");
  const windows = context.pages().length, before = batches;
  await choose();
  assert.match(await sheet.innerText(), /All 1,419 requests are on your board\./);
  assert.equal(context.pages().length, windows);
  assert.equal(batches, before);
  assert.deepEqual(errors, []);
  assert.equal(host.exitCode, null, helperSaid());
  console.log(`Brought with BitLogin's own build: ${TOTAL} requests by one press and one more after a stop at ${half}, each once, all under Requested, ${HOLD} on hold; read by a real helper; the same file again brings nothing.`);
}
await everything().then(() => over(0), async (e) => { console.error(e); await over(1); });
