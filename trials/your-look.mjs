// "Your look" in the portal's own room (the Docent's phase 3, slice 8: the kit's `addLookEditor`, with BitPortal's
// store). At a desk and on a phone, the room inside the page that keeps the screen (/shell/), every press the mouse or a
// tap at a place on the screen:
//   - Menu, then the "Your look" tab: its card draws the visitor's own Docent, turning (the room draws it; the shell's
//     sheet shows it);
//   - the shell's colour, chosen by its row and a swatch: nothing is kept until "Keep this look"; then it is kept on
//     this device (`bitportal:look`), and after a reload it is still the look;
//   - "Hat": the crown in their bag (a stand-in, below) and our own party hat offered to everyone (the real one, signed
//     by the official key and published, NSWP 957); one press on the offered one puts it on;
//   - no page errors.
// In a made-up Quest 3 (the room's `?xr=emulate`), into VR by a real press on Enter VR, the "Your look" tab pointed at
// and pressed with the trigger: their Docent stands beside the menu, and a colour chosen shows on it at once. The rows
// inside the headset are pressed by the room's own menu call (`controls.run`), as trials/headset-sign-in.mjs says of
// itself.
//
// Made up: BitLogin (a stand-in signer: this browser's guest, with a key this script makes and forgets), the relays
// (this script), and the crown: as NSWP's sites/items/hats.json describes it (at HATS_AT), signed here with a throwaway
// key, never the publisher's; the guest's bag already holds it and the dart blaster. The party hat is real: its event as
// the official key signed and published it (NSWP's sites/items/party.event.json, at REAL_AT), served by this script's
// relay as a real one would. Every file is read from NSWP's git objects at those commits (NSWP_REPO), never from
// anyone's working files. Real: this checkout's build under its built rules, and the kit in it. Nothing reaches the
// network.
//
//   npm run build && npm run trial -- trials/your-look.mjs
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom, TYPES } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const NSWP_REPO = process.env.NSWP_REPO ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const HATS_AT = process.env.HATS_AT ?? "2af35da";
const REAL_AT = process.env.REAL_AT ?? "9055fab";
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const core = await import(`${NSWP}/packages/core/dist/index.js`);
const PORTAL = "https://portal.bitblocks.network";
const SIGN_IN = SIGN_IN_ORIGIN;
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);
const SHOTS = process.env.SHOTS ?? ".shots";

const results = {};
const seen = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 700)}`}`);
};
const git = (path, encoding, at = HATS_AT) => execFileSync("git", ["-C", NSWP_REPO, "show", `${at}:${path}`], { encoding, maxBuffer: 1 << 26 });

// ---- The guest, the dart blaster, and the stand-in party hat in their bag.
const key = crypto.getRandomValues(new Uint8Array(32));
const GUEST = core.getPublicKey(key);
const BLASTER = JSON.parse(readFileSync(join(NSWP, "sites", "items", "dart-blaster.event.json"), "utf8"));
const COORD = `${BLASTER.kind}:${BLASTER.pubkey}:dart-blaster`;
const hatsJson = JSON.parse(git("sites/items/hats.json", "utf8"));
const crown = hatsJson.find((h) => h.d === "crown");
const party = hatsJson.find((h) => h.d === "party");
const MODELS = new Map([crown, party].map((h) => [`${h.model.sha256}.glb`, git(`sites/items/models/${h.model.sha256}.glb`)]));
const HAT_EVENT = core.finalizeEvent(core.buildItem({ ...crown, now: Math.floor(Date.now() / 1000) }), crypto.getRandomValues(new Uint8Array(32)));
const HAT = `37303:${HAT_EVENT.pubkey}:crown`;
const REAL_PARTY = JSON.parse(git("sites/items/party.event.json", "utf8", REAL_AT));
const OURS = "546f9f791aba0984777051d93605b66e87ce0dc88fb0053fbe8475eec19aa00c";
const REAL_HAT = `37303:${OURS}:party`;
if (REAL_PARTY.pubkey !== OURS || !core.verifyEvent(REAL_PARTY)) throw new Error("The real party hat isn't the official key's signed event");
const BAG = core.finalizeEvent({ kind: core.BAG_KIND, created_at: Math.floor(Date.now() / 1000) - 60, content: "", tags: [["d", core.BAG_D], ["a", COORD], ["a", HAT]] }, key);
const TEAL = "#1e6b6b";

const signerPage = `<!doctype html><meta charset="utf-8"><script>
const SITE = ${JSON.stringify(PORTAL)};
const GUEST = ${JSON.stringify(GUEST)};
const say = (m) => parent.postMessage({ nswp: "nswp-signer", v: 1, ...m }, SITE);
const state = (id, more) => ({ t: "state", ...(id ? { id } : {}), unlocked: true, pubkey: GUEST, until: Math.floor(Date.now() / 1000) + 86400, remembered: false, guest: true, offers: ["follows", "messages"], ...more });
addEventListener("message", async (e) => {
  const d = e.data;
  if (e.origin !== SITE || !d || d.nswp !== "nswp-signer") return;
  if (d.t === "state") return say(state(d.id));
  if (d.t === "want") return say(state(d.id, d.guest ? { familyTaken: true, guestTaken: true } : { taken: true }));
  if (d.t === "sign" && d.event && d.event.kind === 37308) return say({ t: "signed", id: d.id, event: await window.__guestSign({ ...d.event, tags: [...d.event.tags, ["nswp:world", SITE]] }) });
  say({ t: "refused", id: d.id });
});
say({ t: "ready" });
</script>`;

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const open = async (options) => {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, ...options });
  await ctx.exposeFunction("__guestSign", (t) => core.finalizeEvent({ kind: t.kind, created_at: t.created_at, tags: t.tags, content: t.content }, key));
  const kept = new Map([[`${core.BAG_KIND}:${GUEST}:${core.BAG_D}`, BAG]]);
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) =>
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") {
        const e = m[1];
        if (core.verifyEvent(e)) { const d = e.tags.find((t) => t[0] === "d")?.[1] ?? e.id; const at = `${e.kind}:${e.pubkey}:${d}`; if (!kept.has(at) || kept.get(at).created_at <= e.created_at) kept.set(at, e); }
        return ws.send(JSON.stringify(["OK", e?.id, true, ""]));
      }
      if (m[0] !== "REQ") return;
      for (const f of m.slice(2))
        for (const e of [BLASTER, HAT_EVENT, REAL_PARTY, ...kept.values()]) {
          if (f.kinds && !f.kinds.includes(e.kind)) continue;
          if (f.authors && !f.authors.includes(e.pubkey)) continue;
          if (f["#d"] && !f["#d"].includes(e.tags.find((t) => t[0] === "d")?.[1])) continue;
          if (f.ids && !f.ids.includes(e.id)) continue;
          ws.send(JSON.stringify(["EVENT", m[1], e]));
        }
      ws.send(JSON.stringify(["EOSE", m[1]]));
    }),
  );
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if (url.origin === SIGN_IN) return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: url.pathname === "/signer/" ? signerPage : "<!doctype html><title>stand-in BitLogin page</title>" });
    if (url.origin === "https://grove.bitblocks.network" && url.pathname.startsWith("/items/")) {
      const cors = { "access-control-allow-origin": "*" };
      const name = url.pathname.slice("/items/".length);
      if (MODELS.has(name)) return route.fulfill({ status: 200, contentType: "model/gltf-binary", headers: cors, body: MODELS.get(name) });
      const on = join(NSWP, "sites", "items", "models", name.replace(/[^0-9a-f.a-z]/g, ""));
      return existsSync(on) ? route.fulfill({ status: 200, contentType: TYPES[extname(on)] ?? "application/octet-stream", headers: cors, body: readFileSync(on) }) : route.fulfill({ status: 404, headers: cors, body: "" });
    }
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  const wait = (ms) => page.waitForTimeout(ms);
  const until = async (ask, ms = 20000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await wait(200); } };
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  const ev = async (fn, a) => (await until(() => room(), 10000)).evaluate(fn, a);
  return { ctx, page, errors, wait, until, room, ev };
};

/** Pressed only where its middle is on it, and once it stands still (as the shell-bag trial does). A tap on a phone. */
const pressOn = (page, wait, tap) => async (locator) => {
  await locator.first().waitFor({ state: "visible", timeout: 40000 });
  let seen = null;
  let was = "";
  for (let n = 0; n < 30; n++) {
    seen = await locator.first().evaluate((el) => {
      el.scrollIntoView({ block: "nearest", inline: "nearest" });
      const r = el.getBoundingClientRect();
      const [x, y] = [r.x + r.width / 2, r.y + r.height / 2];
      let at = document.elementFromPoint(x, y);
      while (at?.shadowRoot) { const inner = at.shadowRoot.elementFromPoint(x, y); if (!inner || inner === at) break; at = inner; }
      return { x, y, placed: el.isConnected && r.width > 0 && r.height > 0, on: !!at && (at === el || el.contains(at) || at.contains(el)) };
    }).catch(() => null);
    const now = seen ? `${Math.round(seen.x)},${Math.round(seen.y)}` : "";
    if (seen?.placed && seen.on && now === was) break;
    was = now;
    await wait(150);
  }
  if (!seen?.placed || !seen.on) throw new Error(`nowhere to press ${locator}`);
  if (tap) await page.touchscreen.tap(seen.x, seen.y);
  else await page.mouse.click(seen.x, seen.y);
  await wait(500);
};

try {
  // At a desk opened at /walk/, and on a phone at /shell/: either way the room is inside the page that keeps the
  // screen, which draws its menu (a desk at /walk/ is sent there too).
  for (const phone of [false, true]) {
    const where = phone ? "phone, in the shell" : "desk, in the shell (opened at /walk/)";
    const v = await open(phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 } : { viewport: { width: 1280, height: 800 } });
    const { page, wait, until, ev } = v;
    const press = pressOn(page, wait, phone);
    const path = phone ? "/shell/" : "/walk/";
    await page.goto(`${PORTAL}${path}`, { timeout: 60000 });
    await until(() => v.room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
    const info = () => ev(() => window.__bitportalTest.lookEditor?.() ?? null);
    const inShell = new URL(page.url()).pathname.startsWith("/shell/");
    const kept = () => ev(() => localStorage.getItem("bitportal:look"));
    check(`${where}: nothing is kept to begin with`, (await kept()) === null && (await info())?.kept === null, { kept: await kept() });
    const hud = inShell ? page.locator(".shell-menu") : (await until(() => v.room())).locator("nswp-hud");
    const sheetOpen = () => hud.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
    const chosen = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
    const openLook = async () => {
      for (let n = 0; n < 3 && !(await sheetOpen()); n++) { await press(hud.getByRole("button", { name: /^Menu/ })); await until(sheetOpen, 12000); }
      await press(hud.locator('[role="tab"][aria-selected="true"]:visible'));
      for (let n = 0; n < 24 && (await chosen()) !== "Your look"; n++) { const was = await chosen(); await page.keyboard.press("ArrowRight"); for (let i = 0; i < 60 && (await chosen()) === was; i++) await wait(100); }
      return (await chosen()) === "Your look";
    };
    const onTab = await openLook();
    const drawing = await until(async () => { const i = await info(); return i?.preview?.drawn > 5 ? i : null; }, 30000);
    if (inShell) {
      // The kit draws the card's picture in the room's own menu, which the shell's sheet stands in for: what the shell
      // shows of it is said here, and is the question put to the orchestrator (see the PR).
      seen[`${where}: the preview, drawn by the room while the shell's sheet shows "Your look"`] = (await info())?.preview;
      check(`${where}: Menu, then the "Your look" tab, in the shell's sheet`, onTab, { onTab });
    } else check(`${where}: Menu, then the "Your look" tab: its card draws their own Docent, turning`, onTab && !!drawing, { onTab, drawn: (await info())?.preview });
    await page.screenshot({ path: join(SHOTS, `your-look-${where}.png`) }).catch(() => {});
    // The shell's colour: its row, then the Teal swatch.
    const rows = async () => (await hud.locator("button:visible").allInnerTexts()).map((t) => t.replace(/\s+/g, " ").trim()).filter(Boolean);
    await press(hud.getByRole("button", { name: /^Shell/ }));
    results[`${where}: the shell's choices, as shown`] = (await rows()).slice(0, 30);
    await press(hud.getByRole("button", { name: /Teal/ }));
    const shown = await until(async () => (await ev(() => window.__bitportalTest.controls.view().sections.find((s) => s.id === "your-look")?.items.some((i) => i.label === "Keep this look"))) || null, 8000);
    check(`${where}: Teal chosen: nothing is kept yet, and "Keep this look" is offered`, !!shown && (await kept()) === null, { kept: await kept(), rows: (await rows()).slice(0, 20) });
    // Named with its place in the shell's sheet ("Keep this look, from Your room"), or without.
    await press(hud.getByRole("button", { name: /^Keep this look(, from .+)?$/ }));
    const keptNow = await until(async () => { const k = await kept(); return k && JSON.parse(k).choices?.color === TEAL ? k : null; }, 8000);
    check(`${where}: "Keep this look" keeps it on this device, as BitPortal keeps a look`, !!keptNow && (await info())?.kept?.choices?.color === TEAL, { kept: await kept() });
    // Reloaded: still the look.
    await page.reload({ timeout: 60000 });
    await until(() => v.room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
    const after = await until(async () => { const i = await info(); return i?.kept?.choices?.color === TEAL ? i : null; }, 20000);
    check(`${where}: after a reload, the look is still the one kept`, !!after, await info());
    // The Hat row: the crown in their bag, and our own party hat offered to everyone. One press on the offered one puts
    // it on (and in their bag); the crown, then, takes its place.
    await openLook();
    await press(hud.getByRole("button", { name: /^Hat/ }));
    const listed = await until(async () => { const r = await rows(); return r.some((t) => /Party hat/i.test(t)) && r.some((t) => /Crown/i.test(t)) ? r : null; }, 30000) ?? (await rows());
    await press(hud.getByRole("button", { name: /Party hat/i }));
    const onReal = await until(async () => { const i = await info(); return i?.wearing === REAL_HAT ? i : null; }, 30000);
    check(`${where}: "Hat" lists the crown in their bag and our own party hat offered to everyone; one press puts the party hat on`, listed.some((t) => /Crown/i.test(t)) && listed.some((t) => /Party hat/i.test(t)) && !!onReal, { listed: listed.slice(0, 24), info: await info() });
    await press(hud.getByRole("button", { name: /Crown/i }));
    const on = await until(async () => { const i = await info(); return i?.wearing === HAT ? i : null; }, 30000);
    check(`${where}: and the crown from their bag, pressed, takes its place`, !!on, await info());
    await page.screenshot({ path: join(SHOTS, `your-look-${where}-hat.png`) }).catch(() => {});
    check(`${where}: a hat is worn, not kept in the look`, !/37303:/.test((await kept()) ?? ""), await kept());
    check(`${where}: no page errors`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  }

  // ---- In a made-up headset: the room's own page, its console.
  {
    const where = "headset";
    const v = await open({ viewport: { width: 1280, height: 800 } });
    const { page, wait, until, ev } = v;
    await page.goto(`${PORTAL}/walk/?xr=emulate`, { timeout: 60000 });
    await until(() => v.room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
    const info = () => ev(() => window.__bitportalTest.lookEditor?.() ?? null);
    await ev(() => window.__bitportalTest.hud?.setOpen?.(true, "view"));
    const pressEnter = async () => {
      for (const f of [page.mainFrame(), ...page.frames()]) {
        const b = f.getByRole("button", { name: /Enter VR/ }).first();
        if (await b.isVisible().catch(() => false)) { const box = await b.boundingBox(); if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); return true; } }
      }
      return false;
    };
    await until(() => pressEnter(), 10000);
    check(`${where}: a real press on Enter VR starts a session in the made-up headset`, !!(await until(() => ev(() => window.__bitportalTest.state.xr === "presenting"), 30000)), null);
    await wait(800);
    /** Point the right controller at a place in the room, from just below and beside the eyes, and pull the trigger. */
    const aimAt = (target) => ev((target) => {
      const h = window.__bitportalTest;
      let top = h.console.group;
      while (top.parent) top = top.parent;
      let cam = null;
      top.traverse((o) => { if (!cam && o.isPerspectiveCamera && o.parent && o.parent !== top) cam = o; });
      const rig = cam.parent;
      rig.updateMatrixWorld(true);
      const eyes = cam.getWorldPosition(cam.position.clone());
      const a = rig.worldToLocal(eyes.clone().set(eyes.x + 0.15, eyes.y - 0.25, eyes.z));
      const b = rig.worldToLocal(eyes.clone().set(...target));
      const d = b.clone().sub(a).normalize();
      const vq = { x: d.y, y: -d.x, z: 0 };
      const w = 1 - d.z;
      const n = Math.hypot(vq.x, vq.y, vq.z, w) || 1;
      const ctl = h.device.controllers.right;
      ctl.position.x = a.x; ctl.position.y = a.y; ctl.position.z = a.z;
      ctl.quaternion.x = vq.x / n; ctl.quaternion.y = vq.y / n; ctl.quaternion.z = vq.z / n; ctl.quaternion.w = w / n;
    }, target);
    const trigger = async () => {
      await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 1));
      await wait(150);
      await ev(() => window.__bitportalTest.device.controllers.right.updateButtonValue("trigger", 0));
      await wait(350);
    };
    const whereIs = (label) => ev((label) => window.__bitportalTest.console.sheet?.whereIs(label) ?? null, label);
    const pressTab = async (label) => {
      for (let i = 0; i < 12; i++) {
        const at = await whereIs(label);
        if (at) { await aimAt(at); await wait(300); await trigger(); return true; }
        const arrow = await whereIs("tabs-right");
        if (!arrow) return false;
        await aimAt(arrow);
        await wait(250);
        await trigger();
      }
      return false;
    };
    await ev(() => { for (const side of ["left", "right"]) window.__bitportalTest.device.controllers[side].position.y = 0.6; });
    await ev(() => window.__bitportalTest.console.setOpen(true));
    await until(() => ev(() => window.__bitportalTest.console.open), 8000);
    await wait(700);
    check(`${where}: nothing stands beside the menu while another tab is up`, (await info())?.beside?.standing === false, (await info())?.beside);
    const pressed = await pressTab("Your look");
    const standing = await until(async () => { const i = await info(); return i?.beside?.standing ? i : null; }, 20000);
    check(`${where}: "Your look" pressed with the trigger stands their Docent beside the menu, and the card draws no small view`, pressed && standing?.beside?.body === "docent" && standing.preview.drawn === 0, { pressed, info: await info() });
    await page.screenshot({ path: join(SHOTS, "your-look-headset.png") }).catch(() => {});
    await ev(() => window.__bitportalTest.controls.run("your-look-part-color"));
    await wait(300);
    await ev(() => window.__bitportalTest.controls.run("your-look-color-1e6b6b"));
    const teal = await until(async () => { const i = await info(); return i?.beside?.shell === TEAL ? i : null; }, 8000);
    check(`${where}: Teal chosen shows on it at once, and nothing is kept yet`, !!teal && teal.kept === null, teal ?? (await info()));
    await ev(() => window.__bitportalTest.controls.run("your-look-done"));
    await pressTab("Sound");
    check(`${where}: another tab takes it away`, !!(await until(async () => (await info())?.beside?.standing === false, 6000)), (await info())?.beside);
    check(`${where}: no page errors`, v.errors.length === 0, v.errors);
    await v.ctx.close();
  }
} finally {
  await browser.close();
}
console.log(JSON.stringify({ results, seen }, null, 1));
const total = Object.keys(results).filter((k) => results[k] === "ok" || typeof results[k] === "object" && results[k]?.failed !== undefined).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
