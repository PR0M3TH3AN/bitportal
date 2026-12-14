// Signing in without reading the room again (docs/plans/sign-in-without-reading-again.md), in the room, in a made-up
// headset, with BitLogin's client stood in so it can say `remembered` (BitLogin PR 185, not vendored yet) and so the
// trial can say when each sign-in answers.
//   1. A sign-in BitLogin says is for this visit only (`remembered: false`) is taken in place: the room is not read
//      again, its pass is signed for the new person, and the room they are in sees them by it (the kit's rejoin).
//   2. An answer to an earlier sign-in, arriving after a later press began another, is let go (488).
//   3. A sign-in that is kept (`remembered: true`) is taken in place too: a headset visitor stays in VR and in the room.
//   4. A sign-in whose client says nothing of `remembered` (BitLogin's client as vendored) reads the room again.
// Sealed (trials/sealed.mjs): nothing leaves the machine. Run: npm run build && node trials/sign-in-in-place.mjs

import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn } from "./served.mjs";
import { SEALED } from "./sealed.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);

const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = "https://login.bitportal.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);

/** The person who signs in: a made-up key, signed for here in node. */
const KEY = Uint8Array.from({ length: 32 }, (_, i) => (i === 0 ? 7 : 29));
const WHO = core.getPublicKey(KEY);
/** How the room names them while their profile is unknown: their npub, shortened as the kit shortens it. */
const WHO_SHORT = core.shortNpub(WHO);

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
};

/**
 * BitLogin's client, stood in, for every page of this site that loads it (the room, and the page that keeps the
 * screen). One state per window, shared by every client made in it. Nobody is signed in at first. Each signIn() waits
 * until the trial answers it (`__standIn.answer`), so the trial says when, and as whom, with or without `remembered`.
 * Signing is done in node, with the made-up key, through `__signAs`.
 */
const standInClient = `const S = (window.__standIn ??= { state: { signedIn: false }, heard: new Set(), waiting: [] });
S.set ??= (state) => { S.state = state; for (const f of [...S.heard]) f(S.state); };
S.answer ??= (i, state) => { S.set(state); const w = S.waiting[i]; if (w) { S.waiting[i] = null; w(true); } };
export function createBitLoginClient() {
  return {
    ready: async () => S.state,
    state: () => S.state,
    onChange(f) { S.heard.add(f); return () => void S.heard.delete(f); },
    signIn: () => new Promise((done) => void S.waiting.push(done)),
    async signOut() { S.set({ signedIn: false }); },
    signEvent: (e) => window.__signAs(e),
    nip44: { encrypt: async () => { throw new Error("not stood in"); } },
    decryptEvent: async () => { throw new Error("not stood in"); },
    destroy() {},
  };
}
`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });

/** One visit to the room, in the made-up headset. */
const visit = async () => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1100, height: 700 } });
  const signed = [];
  await ctx.exposeFunction("__signAs", (e) => {
    signed.push(e.kind);
    return core.finalizeEvent({ kind: e.kind, content: e.content ?? "", tags: e.tags ?? [], created_at: e.created_at ?? Math.floor(Date.now() / 1000) }, KEY);
  });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((m) => { let msg; try { msg = JSON.parse(String(m)); } catch { return; } if (msg[0] === "REQ") ws.send(JSON.stringify(["EOSE", msg[1]])); }));
  const elsewhere = new Set();
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === PORTAL && url.pathname === "/vendor/bitlogin/bitlogin-client.js") return route.fulfill({ status: 200, contentType: "text/javascript; charset=utf-8", body: standInClient });
    // BitLogin's own pages (the kit's world signer, its window): blank, saying nothing.
    if (url.origin === SIGN_IN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: "<!doctype html><title>stand-in BitLogin</title>" });
    if (url.origin !== PORTAL) {
      if (url.origin === ICE_FROM) return iceStandIn(route);
      elsewhere.add(url.origin);
      return route.abort();
    }
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const consoleLines = [];
  page.on("console", (m) => consoleLines.push(`${m.type()}: ${m.text().slice(0, 160)}`));
  const until = async (ask, ms = 15000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(150); } };
  await page.goto(`${PORTAL}/walk/?xr=emulate`, { timeout: 60000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } }) ?? page.mainFrame();
  await until(() => room().evaluate(() => window.__bitportalTest?.state?.ready === true), 60000);
  await room().evaluate(() => { window.__said = []; window.__bitportalTest.controls.onSay((t) => window.__said.push(t)); window.__notReadAgain = true; });
  // What the room has said since this visit began; nothing, once it has been read again (a new window).
  const said = () => room().evaluate(() => window.__said?.slice() ?? []).catch(() => []);
  const presenting = () => room().evaluate(() => window.__bitportalTest.state.xr === "presenting");
  const pressButton = async (name) => {
    for (const f of [page.mainFrame(), room()]) {
      const b = f.getByRole("button", { name }).first();
      if (await b.isVisible().catch(() => false)) {
        const box = await b.boundingBox();
        if (box) {
          await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
          return true;
        }
      }
    }
    return false;
  };
  const offer = () => room().evaluate(() => { const go = document.getElementById("nswp-enter-vr"); return go ? { go: go.textContent, disabled: go.disabled } : null; });
  const pressOffer = async () => { const box = await room().locator("#nswp-enter-vr").boundingBox(); if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return !!box; };
  const intoVr = async () => {
    await room().evaluate(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
    const enter = await until(async () => ((await pressButton(/Enter VR|Back into VR/)) ? true : null), 10000);
    if (!enter) await pressOffer();
    return until(presenting, 30000);
  };
  const waiting = () => room().evaluate(() => window.__standIn?.waiting.length ?? 0);
  const answer = (i, state) => room().evaluate(([i, state]) => window.__standIn.answer(i, state), [i, state]);
  /** Who You says is signed in: its card's title, or null. */
  const youSays = () => room().evaluate(() => window.__bitportalTest.controls.view().sections.find((s) => s.id === "you")?.items.find((i) => /^Signed in as/.test(i.label))?.label ?? null);
  const readAgain = () => room().evaluate(() => window.__notReadAgain !== true).catch(() => true);
  /** Who the room they are in sees them as (the kit's room state): their key there, or null while in no room. */
  const roomSelf = () => room().evaluate(() => window.__bitportalTest.state.room?.self ?? null).catch(() => null);
  const joined = () => until(roomSelf, 30000);
  return { ctx, page, room, until, said, presenting, intoVr, offer, pressOffer, waiting, answer, youSays, readAgain, joined, roomSelf, signed, errors, elsewhere, consoleLines };
};

try {
  // ---- 1 and 2: a sign-in for this visit only, after one whose answer came late.
  const v = await visit();
  check("a real press starts a session in the made-up headset", !!(await v.intoVr()), await v.room().evaluate(() => window.__bitportalTest.state.xr));
  const firstSelf = await v.joined();
  check("and the room is joined, as the headset's arrival joins it, by someone not yet them", !!firstSelf && firstSelf !== WHO, firstSelf);
  // The first sign-in: BitLogin's window, out of VR, and no answer yet.
  await v.room().evaluate(() => window.__bitportalTest.controls.run("identity"));
  check("Sign in, in the headset, asks BitLogin's client, out of VR", !!(await v.until(async () => ((await v.waiting()) >= 1 && !(await v.presenting()) ? true : null), 20000)), { waiting: await v.waiting(), xr: await v.room().evaluate(() => window.__bitportalTest.state.xr) });
  // A second press of Sign in, on the flat page, while the first is still out: a later turn.
  const before = (await v.said()).length;
  await v.room().evaluate(() => window.__bitportalTest.controls.run("identity"));
  await v.until(async () => ((await v.said()).length > before ? true : null), 12000);
  // Now the first answers, late: signed in, for this visit only. It is let go.
  await v.answer(0, { signedIn: true, pubkey: WHO, remembered: false });
  await v.page.waitForTimeout(3000);
  const lateWords = (await v.said()).slice(before);
  check("an answer to the first sign-in, after a later press, is let go: nobody is taken for it", (await v.youSays()) === null && !lateWords.some((w) => /^You're signed in as|^The room sees you as/.test(w)) && (await v.roomSelf()) !== WHO, { you: await v.youSays(), words: lateWords, room: await v.roomSelf() });
  check("and the room isn't read again for it", !(await v.readAgain()));
  // Back into VR, and Sign in once more: this one is answered at once, for this visit only.
  await v.until(async () => { const o = await v.offer(); return o && !o.disabled ? o : null; }, 15000);
  if ((await v.offer())?.go === "Back into VR") await v.pressOffer();
  await v.until(v.presenting, 15000);
  const asked = await v.waiting();
  await v.room().evaluate(() => window.__bitportalTest.controls.run("identity"));
  await v.until(async () => ((await v.waiting()) > asked ? true : null), 10000);
  const passesBefore = v.signed.filter((k) => k === 27300).length;
  await v.answer(asked, { signedIn: true, pubkey: WHO, remembered: false });
  const took = await v.until(async () => ((await v.youSays()) ? true : null), 15000);
  check("a sign-in for this visit only is taken in place: You says who is signed in", !!took, await v.youSays());
  check("and the room is not read again, which would throw it away", !(await v.readAgain()));
  const rejoined = await v.until(async () => ((await v.said()).some((w) => w.startsWith(`The room sees you as ${WHO_SHORT}`)) ? true : null), 20000);
  check("the room they are in is joined again, and says it sees them as themselves", !!rejoined, { want: WHO_SHORT, words: (await v.said()).slice(-6) });
  const nowSelf = await v.roomSelf();
  check("in a new session of the same room: left and joined again", !!nowSelf && nowSelf !== firstSelf, { firstSelf, nowSelf });
  check("a pass is signed for them, by them", v.signed.filter((k) => k === 27300).length > passesBefore, v.signed);
  check("nothing went wrong on the page", v.errors.length === 0, v.errors);
  check("nothing was asked of anywhere else", v.elsewhere.size === 0, [...v.elsewhere]);
  if (fail.length) console.log("console, last lines:\n" + v.consoleLines.slice(-12).join("\n"));
  await v.ctx.close();

  // ---- 3: a kept sign-in, taken in place too.
  const k = await visit();
  check("(kept) a real press starts a session in the made-up headset", !!(await k.intoVr()));
  const keptSelf = await k.joined();
  await k.room().evaluate(() => window.__bitportalTest.controls.run("identity"));
  await k.until(async () => ((await k.waiting()) >= 1 ? true : null), 20000);
  await k.answer(0, { signedIn: true, pubkey: WHO, remembered: true });
  check("a kept sign-in is taken in place too: You says who is signed in", !!(await k.until(async () => ((await k.youSays()) ? true : null), 15000)), await k.youSays());
  check("(kept) and the room is not read again", !(await k.readAgain()));
  const keptRejoined = await k.until(async () => ((await k.said()).some((w) => w.startsWith(`The room sees you as ${WHO_SHORT}`)) ? true : null), 20000);
  const keptNow = await k.roomSelf();
  check("(kept) the room is joined again, in a new session that names them", !!keptRejoined && !!keptSelf && !!keptNow && keptNow !== keptSelf, { keptSelf, keptNow, words: (await k.said()).slice(-4) });
  check("(kept) nothing went wrong on the page", k.errors.length === 0, k.errors);
  check("(kept) nothing was asked of anywhere else", k.elsewhere.size === 0, [...k.elsewhere]);
  await k.ctx.close();

  // ---- 4: a sign-in that says nothing of `remembered` (the client as vendored) reads the room again.
  const w = await visit();
  check("(again) a real press starts a session in the made-up headset", !!(await w.intoVr()));
  await w.room().evaluate(() => window.__bitportalTest.controls.run("identity"));
  await w.until(async () => ((await w.waiting()) >= 1 ? true : null), 20000);
  await w.answer(0, { signedIn: true, pubkey: WHO });
  check("a sign-in that says nothing of remembered reads the room again, as always", !!(await w.until(w.readAgain, 15000)));
  check("(again) nothing was asked of anywhere else", w.elsewhere.size === 0, [...w.elsewhere]);
  await w.ctx.close();
} finally {
  await browser.close();
}

console.log(JSON.stringify(results, null, 2));
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
