// What the room says of a tip that didn't go, and that signing in still works, with BitLogin's own client as this site
// carries it (public/vendor/bitlogin). Ada and Ben, each in a real Chrome at a desk, in the room together by name:
//   1. Ada signs in from the front page, in BitLogin's panel; loads the page again and is still signed in;
//   2. Ada lets BitPortal read private messages, and opens one Ben wrote;
//   3. Ada tips Ben and says no: "The tip to Ben didn't go.";
//   4. Ada tips Ben again, and how it ends isn't known: "We didn't hear whether your tip to Ben was paid. …";
//   5. Ada signs out by the row under You.
// Pictures of 2, 3 and 4 to SHOTS, never committed.
//
// What is real: this checkout's build under its built rules (trials/served.mjs), BitLogin's client, the kit, the room
// between the two (WebRTC), the seals, wraps and signatures (keys made here), every press on a row, a tab's arrow keys.
// Made up: BitLogin's signer and panel (a stand-in in its words: it signs, seals and opens with those keys, and answers
// a tip as the button pressed says), and one relay for both. There is no wallet, and no money anywhere.
//
// The two meet by WebRTC, so the machine needs a network address besides 127.0.0.1: where it has none, a made-up one on
// a dummy interface will do. Without it they never see each other.
//
//   npm run build && npm run trial -- trials/tip-says-why.mjs
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { ICE_FROM, iceStandIn, servedFrom, SIGN_IN_ORIGIN as SIGN_IN } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { buildMessageRelays, finalizeEvent, getConversationKey, getPublicKey, nip44Decrypt, nip44Encrypt, sealMessage, wrapSeal } from "../vendor/nswp/nswp-core.js";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? "/tmp";
mkdirSync(SHOTS, { recursive: true });

const fail = [];
let total = 0;
const check = (name, ok, got) => {
  total++;
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 900)}`}`);
};
setTimeout(() => {
  console.error("tip-says-why: over ten minutes, stopped");
  process.exit(2);
}, 10 * 60 * 1000).unref();

const keyOf = (n) => new Uint8Array(32).fill(n);
const KEYS = { Ada: keyOf(7), Ben: keyOf(9) };
const pub = (name) => getPublicKey(KEYS[name]);
const nowS = () => Math.floor(Date.now() / 1000);

// One relay for both, holding what each is called (the name in their pass is their profile's), where Ada's messages
// reach them, and the one Ben wrote.
const WROTE = "The lanterns are lit by the north door.";
const relay = [...Object.keys(KEYS).map((name) => finalizeEvent({ kind: 0, created_at: nowS() - 3600, tags: [], content: JSON.stringify({ name }) }, KEYS[name])), finalizeEvent(buildMessageRelays(["wss://relay.bitblocks.network"], nowS() - 60), KEYS.Ada), wrapSeal(sealMessage({ secretKey: KEYS.Ben, to: pub("Ada"), text: WROTE, now: nowS() - 30 }).seals[0], pub("Ada"), { now: nowS() - 30 })];
const matches = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f.since || e.created_at >= f.since) && Object.entries(f).every(([k, v]) => !k.startsWith("#") || e.tags.some((t) => t[0] === k.slice(1) && v.includes(t[1])));
const subs = new Set();

/** What the stand-in signer does with a key, done here: the page of it never holds one. */
const signed = { Ada: [], Ben: [] };
const handOf = (name) => (what, m) => {
  const me = KEYS[name];
  try {
    if (what === "sign") signed[name].push(m.event.kind);
    if (what === "sign") return finalizeEvent({ kind: m.event.kind, content: m.event.content, tags: m.event.tags, created_at: m.event.created_at ?? nowS() }, me);
    if (what === "encrypt") return nip44Encrypt(m.text, getConversationKey(me, m.peer));
    if (what === "decrypt") return nip44Decrypt(m.text, getConversationKey(me, m.peer));
    if (what === "read") return nip44Decrypt(m.event.content, getConversationKey(me, m.event.pubkey));
  } catch {
    /* refused */
  }
  return null;
};
/** BitLogin's hidden signer, stood in. All its frames hear one another; a tip waits for what is pressed in the panel. */
const signerPage = (name) => `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)}, ME = ${JSON.stringify(pub(name))}, NAME = ${JSON.stringify(name)};
let asked = null, tip = null;
const inNow = () => localStorage.getItem("trial:in") === "1";
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
const state = (id) => say({ t: "state", ...(id ? { id } : {}), taken: true, familyTaken: false, ...(inNow() ? { unlocked: true, pubkey: ME, name: NAME, permissions: asked ?? { sign: [], read: [], appData: [], proofs: [], peers: [] }, until: 0 } : { unlocked: false }) });
const line = new BroadcastChannel("trial-signer");
line.onmessage = (e) => {
  if (e.data === "state") return state();
  if (!tip) return;
  const id = tip;
  tip = null;
  say({ t: "refused", id, why: e.data });
};
addEventListener("message", async (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  if (d.t === "want" || d.t === "state") { if (d.permissions) asked = d.permissions; return state(d.id); }
  if (d.t === "lock") { localStorage.setItem("trial:in", "0"); line.postMessage("state"); return state(d.id); }
  if (!inNow()) return say({ t: "refused", id: d.id });
  if (d.t === "tip") { tip = d.id; localStorage.setItem("trial:tip", JSON.stringify({ to: d.to, sats: d.sats })); return say({ t: "asking", id: d.id }); }
  if (!["sign", "encrypt", "decrypt", "read"].includes(d.t)) return say({ t: "refused", id: d.id });
  const got = await window.trialHand(d.t, d);
  if (got === null) return say({ t: "refused", id: d.id });
  say(d.t === "sign" ? { t: "signed", id: d.id, event: got } : { t: "text", id: d.id, text: got });
});
say({ t: "ready" });
</script>`;
/** BitLogin's panel, stood in: Allow signs in, No refuses with nothing paid, Lost ends with nobody knowing. */
const panelPage = `<!doctype html><meta charset="utf-8"><title>stand-in BitLogin panel</title>
<body style="margin:0;font:18px sans-serif;background:#123;color:#fff"><button id="allow">Allow</button> <button id="declined">No</button> <button id="unclear">Lost</button>
<style>button{font:inherit;margin:24px;width:120px;height:60px}</style>
<script>
const tell = (m) => parent.postMessage({ bitlogin: "bitlogin-panel", v: 1, ...m }, ${JSON.stringify(PORTAL)});
const line = new BroadcastChannel("trial-signer");
const size = () => tell({ t: "size", size: "menu", height: 320 });
document.getElementById("allow").onclick = () => { localStorage.setItem("trial:in", "1"); line.postMessage("state"); tell({ t: "close", allowed: true }); };
for (const why of ["declined", "unclear"]) document.getElementById(why).onclick = () => { line.postMessage(why); tell({ t: "close", allowed: false }); };
addEventListener("message", (e) => { if (e.origin === ${JSON.stringify(PORTAL)} && e.data?.bitlogin === "bitlogin-panel" && e.data.t === "show") size(); });
tell({ t: "ready" });
size();
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--allow-loopback-in-peer-connection", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
async function visitor(name, signedIn) {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  await ctx.exposeFunction("trialHand", handOf(name));
  await ctx.addInitScript(({ signIn, signedIn }) => {
    // A headless browser has no mouse to report: each page is told it has one, as a desk does (a stand-in).
    const media = window.matchMedia.bind(window);
    window.matchMedia = (q) => (/pointer:\s*fine/.test(q) ? media("all") : media(q));
    try {
      if (location.origin === signIn && signedIn && localStorage.getItem("trial:in") === null) localStorage.setItem("trial:in", "1");
    } catch {
      /* a page with no storage */
    }
  }, { signIn: SIGN_IN, signedIn });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") {
        const e = m[1];
        if (!(e.kind >= 20000 && e.kind < 30000)) relay.push(e);
        ws.send(JSON.stringify(["OK", e.id, true, ""]));
        for (const s of subs) if (s.ws !== ws && s.filters.some((f) => matches(f, e))) try { s.ws.send(JSON.stringify(["EVENT", s.id, e])); } catch { /* gone */ }
      } else if (m[0] === "REQ") {
        const filters = m.slice(2);
        for (const e of relay) if (filters.some((f) => matches(f, e))) ws.send(JSON.stringify(["EVENT", m[1], e]));
        ws.send(JSON.stringify(["EOSE", m[1]]));
        subs.add({ ws, id: m[1], filters });
      } else if (m[0] === "CLOSE") for (const s of subs) if (s.ws === ws && s.id === m[1]) subs.delete(s);
    }),
  );
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: url.pathname === "/signer/" ? signerPage(name) : url.pathname.startsWith("/connect/panel") ? panelPage : "<!doctype html><title>stand-in</title>" });
    if (url.origin === PORTAL) return portal(route, url.pathname);
    if (url.origin === ICE_FROM) return iceStandIn(route);
    return route.abort();
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const until = async (ask, ms = 20000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(200); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = async (fn, a) => (await until(room)).evaluate(fn, a);
  /** The room up, and from now on every line it says is kept. */
  const ready = async () => {
    const up = await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 120000);
    await ev(() => { if (window.__said) return; window.__said = []; window.__bitportalTest.controls.onSay((t) => void window.__said.push(String(t))); });
    return !!up;
  };
  const said = () => ev(() => window.__said);
  const rows = (section) => ev((s) => window.__bitportalTest.controls.view().sections.find((x) => x.id === s)?.items.map((i) => ({ id: i.id, label: i.label })) ?? [], section);
  const hud = page.locator(".shell-menu");
  const press = async (locator, ms = 20000) => {
    const one = locator.first();
    if (!(await until(() => one.isVisible(), ms))) return false;
    await one.scrollIntoViewIfNeeded().catch(() => {});
    // Once it stands still: BitLogin's panel is drawn tall and then fitted to what is in it, and a press beside it closes it.
    let b = await one.boundingBox().catch(() => null);
    for (let n = 0, still = 0; n < 40 && still < 3; n++) {
      await page.waitForTimeout(100);
      const next = await one.boundingBox().catch(() => null);
      still = b && next && Math.abs(next.x - b.x) < 0.5 && Math.abs(next.y - b.y) < 0.5 ? still + 1 : 0;
      b = next;
    }
    if (!b) return false;
    await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
    await page.waitForTimeout(400);
    return true;
  };
  const row = (words, ms) => press(hud.getByRole("button", { name: words }), ms);
  const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
  /** The menu up on this tab, as a visitor with keys goes there. */
  const tab = async (to) => {
    const open = () => hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
    const how = [];
    // A menu that closes on a press gives the mouse back to the room, and a press on Menu is then the room's. Escape
    // lets it go (and leaves a line being written), and M opens the menu: as a visitor with keys does it.
    for (let n = 0; n < 3 && !(await open()); n++) {
      const held = await ev(() => !!document.pointerLockElement);
      how.push(held ? "the room held the mouse" : "the mouse was free");
      if (held || n) { await page.keyboard.press("Escape"); await page.waitForTimeout(500); if (await until(open, 1000)) break; await page.keyboard.press("m"); }
      else await row(/^Menu/, 5000);
      await until(open, 4000);
    }
    if (how.length) console.log(`     ${name}, the menu for ${to}: ${how.join(", then ")}; ${(await open()) ? "open" : "NOT open"}`);
    if (!(await open())) return false;
    await press(hud.locator('[role="tab"][aria-selected="true"]:visible'), 5000);
    for (let n = 0; n < 30 && !(await chosen()).startsWith(to); n++) {
      const was = await chosen();
      await page.keyboard.press("ArrowRight");
      await until(async () => (await chosen()) !== was, 4000);
    }
    return (await chosen()).startsWith(to);
  };
  /** What the menu and the chat's pane say, as they are drawn: this page's own, and the pane the room draws for itself. */
  const hudText = async () => {
    const read = () => {
      const out = [];
      const walk = (n) => {
        if (n.nodeType === 3) return void out.push(n.textContent);
        if (n.nodeType !== 1 && n.nodeType !== 11) return;
        if (n.nodeType === 1 && (["STYLE", "SCRIPT"].includes(n.tagName) || getComputedStyle(n).display === "none" || getComputedStyle(n).visibility === "hidden")) return;
        if (n.shadowRoot) walk(n.shadowRoot);
        for (const c of n.childNodes) walk(c);
      };
      for (const m of document.querySelectorAll("nswp-hud")) walk(m);
      return out.join(" ").replace(/\s+/g, " ");
    };
    const all = [];
    for (const f of [page.mainFrame(), room()]) if (f) all.push(await f.evaluate(read).catch(() => ""));
    return all.join(" | ");
  };
  const panelUp = () => page.evaluate(() => { const p = document.querySelector(".shell-panel"); return !!p && !p.hasAttribute("data-kept") && !p.hasAttribute("data-waiting"); });
  /** A real press on a button of the panel, once it is up. */
  const inPanel = async (id) => {
    if (!(await until(panelUp, 30000))) return false;
    const frame = page.frames().find((f) => f.url().startsWith(`${SIGN_IN}/connect/panel`));
    if (!frame) return false;
    await frame.evaluate(() => { window.__heard = []; if (window.__hears) return; window.__hears = true; addEventListener("click", (e) => window.__heard.push(e.target.id || e.target.tagName), true); });
    const pressed = await press(frame.locator(`#${id}`));
    const heard = await frame.evaluate(() => ({ heard: window.__heard, in: localStorage.getItem("trial:in") })).catch(() => "the panel's page is gone");
    const signer = [];
    for (const f of page.frames()) if (f.url().startsWith(`${SIGN_IN}/signer/`)) signer.push(await f.evaluate(() => localStorage.getItem("trial:in")).catch(() => "gone"));
    console.log(`     ${name}, ${id} in the panel: ${JSON.stringify({ pressed, ...(typeof heard === "string" ? { heard } : heard), stillUp: await panelUp().catch(() => null), signer })}`);
    // A page taken away by the press has answered it as well.
    return pressed && (typeof heard === "string" || heard.heard.includes(id));
  };
  /** Signed in, under this name: You has its one way out, and the card at its head says who. */
  const signedIn_ = async () => (await rows("you")).some((r) => r.id === "identity-out") && (await ev(() => window.__bitportalTest.controls.view().sections.find((x) => x.id === "you")?.card?.title)) === name;
  return { page, until, ev, ready, said, rows, row, tab, hudText, panelUp, inPanel, signedIn: signedIn_, errors, shot: (what) => page.screenshot({ path: join(SHOTS, `tip-${what}.png`) }) };
}

try {
  // ---- 1. Signing in, from the front page, and the page loaded again.
  const ada = await visitor("Ada", false);
  await ada.page.goto(`${PORTAL}/`, { timeout: 60000 });
  const notice = ada.page.locator("dialog.notice[open] button").last();
  if (await notice.isVisible().catch(() => false)) await notice.click();
  await ada.page.locator("#account-link").click();
  await ada.ready();
  check("Sign in pressed on the front page: BitLogin's panel is up over the room", !!(await ada.until(ada.panelUp, 60000)), ada.page.url());
  check("nobody is signed in before the press on Allow", !(await ada.signedIn()), await ada.rows("you"));
  check("Allow, pressed there: the panel heard it", await ada.inPanel("allow"));
  const isIn = !!(await ada.until(ada.signedIn, 30000));
  check("allowed there: the room says who is signed in", isIn, await ada.rows("you"));
  // Nothing after this can be read without it.
  if (!isIn) {
    await ada.shot("not-signed-in");
    throw new Error("Ada isn't signed in: stopped here");
  }
  await ada.page.reload();
  await ada.ready();
  check("the page loaded again: still signed in, with nothing pressed", !!(await ada.until(ada.signedIn, 40000)) && !(await ada.panelUp()), await ada.rows("you"));

  // ---- 2. One private message, opened.
  check("the menu goes to Messages", await ada.tab("Messages"));
  await ada.row(/^Let me send and read private messages here/);
  await ada.inPanel("allow");
  const requests = await ada.until(async () => (await ada.rows("messages")).some((r) => r.id === "messages-requests"), 40000);
  check("allowed once more there: the message from someone they don't follow is found", !!requests, { rows: await ada.rows("messages"), said: await ada.said() });
  await ada.tab("Messages");
  await ada.row(/^From people you don't follow: 1/);
  const from = (await ada.rows("messages")).find((r) => r.id === `messages-${pub("Ben").slice(0, 16)}`)?.label ?? "";
  if (from) await ada.row(from);
  check("pressed, it opens, and its words are read", !!(await ada.until(async () => (await ada.hudText()).includes(WROTE), 15000)), { from, text: (await ada.hudText()).slice(0, 700) });
  await ada.shot("message");

  // ---- Ben comes in, by name.
  const ben = await visitor("Ben", true);
  await ben.page.goto(`${PORTAL}/walk/`, { timeout: 120000 });
  await ben.ready();
  check("Ben is signed in, in the room", !!(await ben.until(ben.signedIn, 40000)), await ben.rows("you"));
  const benId = await ada.until(async () => (await ada.rows("people")).find((r) => /^person-[0-9a-f]{12}$/.test(r.id) && r.label.startsWith("Ben")) ?? null, 60000);
  check("Ada sees Ben in the room, by name", !!benId, await ada.rows("people"));
  console.log(`     kinds signed: ${JSON.stringify(signed)} (27300 is the pass that names them in the room)`);
  check("and Ben sees Ada, by name", !!(await ben.until(async () => (await ben.rows("people")).some((r) => /^person-[0-9a-f]{12}$/.test(r.id) && r.label.startsWith("Ada")), 30000)), await ben.rows("people"));
  if (!benId) throw new Error("Ada doesn't see Ben: stopped here");

  // ---- 3 and 4. A tip, refused; and a tip nobody can say the end of.
  const tip = async (answer, words, shot) => {
    /** Each step said as it is done; the first that can't be is the end, with its picture, and not ten minutes of waiting. */
    const step = async (what, done) => {
      console.log(`     ${shot}: ${what}: ${done ? "yes" : "NO"}`);
      if (done) return;
      await ada.shot(`${shot}-stopped`);
      throw new Error(`${shot}: ${what}: stopped here. People: ${JSON.stringify(await ada.rows("people"))}; said: ${JSON.stringify((await ada.said()).slice(-4))}`);
    };
    await step("People is open", await ada.tab("People"));
    const tipRow = async () => (await ada.rows("people")).some((r) => r.id === "person-tip");
    for (let n = 0; n < 2 && !(await tipRow()); n++) { await ada.row(benId.label, 8000); await ada.until(tipRow, 5000); }
    await step("Ben chosen, and a tip offered", await tipRow());
    await step("Send Ben a tip, pressed", await ada.row(/^Send Ben a tip/, 8000));
    const before = (await ada.said()).length;
    await step("21 sats, pressed", await ada.row(/^21 sats to Ben/, 8000));
    const up = await ada.inPanel(answer);
    const line = await ada.until(async () => (await ada.said()).slice(before).find((t) => /tip to Ben|Something is still open|Nothing was sent/.test(t)) ?? null, 20000);
    await ada.shot(shot);
    check(`a tip, ${shot}: "${words}"`, up && line === words, { up, line, said: (await ada.said()).slice(before), rows: await ada.rows("people") });
    console.log(`     ${shot}: ${JSON.stringify(line)}`);
  };
  await tip("declined", "The tip to Ben didn't go.", "said-no");
  await tip("unclear", "We didn't hear whether your tip to Ben was paid. Check your wallet before you send it again.", "not-known");

  // ---- 5. Signing out.
  await ada.tab("You");
  await ada.row(/^Sign out here and be a guest/);
  check("signed out by its row: Sign in is there again", !!(await ada.until(async () => !(await ada.signedIn()) && (await ada.rows("you")).some((r) => r.id === "identity"), 30000)), await ada.rows("you"));
  check("no page errors", ada.errors.length === 0 && ben.errors.length === 0, { ada: ada.errors, ben: ben.errors });
} catch (e) {
  check("the trial went to its end", false, String(e).slice(0, 300));
} finally {
  await browser.close();
}
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
