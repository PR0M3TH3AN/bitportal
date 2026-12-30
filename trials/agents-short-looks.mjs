// A window that is hidden and shown again many times a minute (a phone's lock, another tab, a window carried on the arm)
// loses nothing: the place in the thread, unsent words and where the cursor stood in them, a voice note being recorded,
// why a message wasn't sent, and words meant for another agent. With a keyboard in the lower part of the window the box
// stays at the foot, and the last lines above it. The real chat in a real browser, with a made-up computer and Chrome's made-up microphone.
//
//   SHOTS=<folder> npm run trial -- trials/agents-short-looks.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { SEALED } from "./sealed.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), SHOTS = process.env.SHOTS;
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const made = await build({ entryPoints: [path.join(ROOT, "trials/stand-ins/agents-who-answers/page.ts")], bundle: true, write: false, format: "iife", charset: "utf8", logLevel: "error",
  external: ["nswp-sdk/three"], alias: { "@nswp/core": path.join(ROOT, "vendor/nswp/nswp-core.js"), "nswp-sdk/ui": path.join(ROOT, "vendor/nswp/sdk/ui.js") } });
const css = ["bitportal.css", "agents.css", "agents-browser.css"].map((f) => read("public/" + f)).join("\n");
const html = read("src/agents/index.html").replace(/<link[^>]*>/g, "").replace(/<script[^>]*><\/script>/g, "")
  .replace("</head>", () => `<style>${css}</style></head>`).replace("</body>", () => `<script src="/page.js"></script></body>`);
/** As high as BitBrowser's window on the arm leaves the page while its keys are up. */
const LOW = 268;
const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const { chromium } = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
setTimeout(() => { console.error("agents-short-looks: over two minutes, stopped"); process.exit(2); }, 120_000).unref();
async function prepare(one) {
  await one.addInitScript(() => {
    let away = false;
    Object.defineProperty(document, "hidden", { get: () => away });
    Object.defineProperty(document, "visibilityState", { get: () => away ? "hidden" : "visible" });
    window.shown = (on) => { away = !on; document.dispatchEvent(new Event("visibilitychange", { bubbles: true })); };
    // Every microphone this page was given, to see that none is left on.
    window.mics = [];
    const get = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = async (o) => { const s = await get(o); window.mics.push(s); return s; };
  });
  await one.route("**/*", (route) => {
    const at = new URL(route.request().url()).pathname;
    return at === "/" ? route.fulfill({ contentType: "text/html", body: html }) :
      at === "/page.js" ? route.fulfill({ contentType: "text/javascript", body: made.outputFiles[0].text }) : route.abort();
  });
}
const browser = await chromium.launch({ channel: "chrome", args: [...SEALED(), "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"] });
try {
  // The second is as a headset has it: its pointer is coarse, so the type and the presses are larger.
  const context = await browser.newContext({ viewport: { width: 700, height: 760 } }), headset = await browser.newContext({ hasTouch: true }), errors = [];
  for (const one of [context, headset]) await prepare(one);
  const page = await context.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("http://short-looks.localhost/");
  const does = (what, ...a) => page.evaluate(([what, a]) => window.who[what](...a), [what, a]);
  const shown = (on) => page.evaluate((on) => window.shown(on), on);
  const glance = async (ms = 60) => { await shown(false); await page.waitForTimeout(ms); await shown(true); await page.waitForTimeout(ms); };
  const micsOn = () => page.evaluate(() => window.mics.filter((s) => s.getTracks().some((t) => t.readyState === "live")).length);
  const shot = async (name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `short-looks-${name}.png`) }); };
  await page.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({ hasText: "Garden wall" }).first().click();
  await does("files");
  for (let i = 0; i < 14; i++) await does("answers", `Paragraph ${i}. ` + "The slope drops and the wall takes it in level rises. ".repeat(8 + i));
  await page.waitForTimeout(400);

  // The place in the thread, and unsent words.
  const record = page.locator("#record"), at = () => record.evaluate((e) => Math.round(e.scrollTop)), draft = page.locator("#draft");
  await draft.fill("Half a thought");
  const box = await record.boundingBox();
  await page.mouse.move(box.x + 200, box.y + 200);
  await page.mouse.wheel(0, -1500);
  await page.waitForTimeout(500);
  const before = await at();
  assert.ok(before > 100, "in the middle of the thread");
  for (let i = 0; i < 20; i++) await glance();
  await shown(false);
  await does("answers", "New while nobody looked. " + "More of it here. ".repeat(60));
  await shown(true);
  await page.waitForTimeout(200);
  assert.equal(await at(), before, "the same place, with a new answer too");
  assert.equal(await draft.inputValue(), "Half a thought");
  await draft.fill("");

  // A voice note: off at once when the page goes, and what was said so far is there.
  await page.locator("#voice-note").click();
  await page.getByText(/Recording voice note · 0:02/).waitFor();
  assert.equal(await micsOn(), 1);
  await shown(false);
  assert.equal(await micsOn(), 0, "nobody is recorded out of sight");
  await page.waitForTimeout(300);
  await shown(true);
  const note = page.getByText("The recording stopped as this went out of sight. What you said until then is here.");
  await note.waitFor();
  for (let i = 0; i < 3; i++) await glance();
  await page.waitForFunction(() => { const a = document.querySelector("#attachment audio, form audio"); return a && a.readyState > 0; });
  await shot("voice-note");
  // Discarded by hand it is gone, as ever.
  await page.reload();
  await page.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({ hasText: "Garden wall" }).first().click();
  await does("files");
  await page.locator("#voice-note").click();
  await page.getByText(/Recording voice note · 0:01/).waitFor();
  await page.locator("#discard-note").click();
  await page.waitForTimeout(300);
  assert.equal(await micsOn(), 0);
  assert.equal(await page.locator("form audio").count(), 0);

  // Why a message wasn't sent stays until it is read.
  await does("refuses", "Not sent: Workshop didn’t answer.");
  await draft.fill("Move the bench");
  await page.locator("#send").click();
  const why = page.getByText("Not sent: Workshop didn’t answer.").first();
  await why.waitFor();
  await glance();
  assert.ok(await why.isVisible(), "still there");
  assert.equal(await draft.inputValue(), "Move the bench");
  await shot("not-sent");

  // Words meant for another agent.
  await page.locator("button.peer").last().evaluate((b) => b.click());
  const sheet = page.locator("#consult");
  await sheet.locator("textarea").fill("Does the hinge hold oak?");
  await sheet.locator("select").selectOption({ index: 1 });
  await glance();
  assert.ok(await sheet.isVisible());
  assert.equal(await sheet.locator("textarea").inputValue(), "Does the hinge hold oak?");
  assert.notEqual(await sheet.locator("select").inputValue(), "");
  await shot("another-agent");
  await page.close();

  // On a computer they write on where they were; where they weren't writing, nothing takes the keys.
  const cursor = (p) => p.locator("#draft").evaluate((e) => e === document.activeElement ? [e.selectionStart, e.selectionEnd] : null);
  const open = async (init, where = context) => {
    const p = await where.newPage();
    p.on("pageerror", (e) => errors.push(String(e)));
    await p.setViewportSize({ width: 1104, height: 620 });
    if (init) await p.addInitScript(init);
    await p.goto("http://short-looks.localhost/");
    if (init) await p.evaluate(() => { document.body.dataset.agentsSurface = "bitbrowser"; });
    await p.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({ hasText: "Garden wall" }).first().click();
    for (let i = 0; i < 9; i++) await p.evaluate((i) => window.who.answers(`Paragraph ${i}. ` + "The slope drops and the wall takes it in level rises. ".repeat(4 + i)), i);
    await p.locator("#draft").fill("Move the bench");
    await p.waitForTimeout(300);
    return p;
  };
  const away = async (p, first = [], then = []) => {
    for (const h of first) { await p.setViewportSize({ width: 1104, height: h }); await p.waitForTimeout(60); }
    await p.evaluate(() => window.shown(false));
    for (const h of then) { await p.waitForTimeout(60); await p.setViewportSize({ width: 1104, height: h }); }
    await p.waitForTimeout(200);
    assert.equal(await cursor(p), null, "out of sight the box lets go");
    await p.evaluate(() => window.shown(true));
    await p.waitForTimeout(100);
  };
  const desk = await open();
  await desk.locator("#draft").evaluate((e) => e.setSelectionRange(5, 8));
  await away(desk);
  assert.deepEqual(await cursor(desk), [5, 8], "where they were");
  await desk.locator("#draft").evaluate((e) => e.blur());
  await away(desk);
  assert.equal(await cursor(desk), null);
  await desk.close();

  // BitBrowser: with its keyboard before the eyes nothing comes up by itself; with the keys in the window it goes on.
  const arm = await open(() => { window.nswp = { navigate() {} }; }, headset);
  await away(arm);
  assert.equal(await cursor(arm), null, "no keyboard at a look");
  const foot = () => arm.evaluate(() => { const r = document.getElementById("record"), box = (id) => document.getElementById(id).getBoundingClientRect(), last = [...document.querySelectorAll("#lines article:last-child .prose")].at(-1).getBoundingClientRect(), at = r.getBoundingClientRect();
    return { top: Math.round(r.scrollTop), end: Math.round(r.scrollHeight - r.scrollTop - r.clientHeight), send: box("send").bottom <= innerHeight, draft: box("draft").bottom <= innerHeight && box("draft").height > 35, lines: Math.round(Math.min(last.bottom, at.bottom) - Math.max(last.top, at.top)), field: +((document.getElementById("draft").clientHeight - 10) / parseFloat(getComputedStyle(document.getElementById("draft")).lineHeight)).toFixed(1),
      coarse: matchMedia("(pointer: coarse)").matches }; });
  for (const [first, then] of [[[620], []], [[], [620]]]) {
    await arm.setViewportSize({ width: 1104, height: 620 });
    await arm.locator("#draft").click();
    await arm.locator("#draft").evaluate((e) => e.setSelectionRange(5, 5));
    await arm.setViewportSize({ width: 1104, height: LOW });
    await arm.waitForTimeout(200);
    const low = await foot();
    assert.ok(low.send && low.draft && low.end < 3 && low.lines >= 90 && low.field === 2 && low.coarse, "low: the box at the foot, the last lines above it: " + JSON.stringify(low));
    if (then.length) await arm.locator("#draft").fill("Line one\nLine two\nLine three\nLine four"), await arm.locator("#draft").evaluate((e) => e.setSelectionRange(5, 5));
    if (SHOTS) await arm.screenshot({ path: path.join(SHOTS, `short-looks-keys-${then.length ? "long" : "short"}.png`) });
    for (let i = 0; i < 3; i++) {
      await away(arm, first, then);
      assert.deepEqual(await cursor(arm), [5, 5], "writes on, the window whole again " + (first.length ? "before" : "after") + " it was hidden");
      assert.ok((await foot()).end < 3, "still at the end");
      await arm.setViewportSize({ width: 1104, height: LOW });
      await arm.waitForTimeout(60);
    }
  }
  // Keys that take more of it (Thai): the same, with less of the answer.
  await arm.setViewportSize({ width: 1104, height: 220 });
  await arm.waitForTimeout(200);
  const lower = await foot();
  assert.ok(lower.send && lower.draft && lower.end < 3 && lower.lines >= 40 && lower.field === 2, "lower still: " + JSON.stringify(lower));
  // Reading further up while the keys come and go: the same place each time.
  await arm.setViewportSize({ width: 1104, height: 620 });
  const at2 = await arm.locator("#record").boundingBox();
  await arm.mouse.move(at2.x + 200, at2.y + 100);
  await arm.mouse.wheel(0, -500);
  await arm.waitForTimeout(400);
  const place = (await foot()).top;
  for (const [first, then] of [[[LOW, 620], []], [[LOW], [620]]]) { await away(arm, first, then); assert.equal((await foot()).top, place, "the same place"); }
  assert.deepEqual(errors, []);
  console.log("Short looks: the place, the words, a voice note, why it wasn't sent and words for another agent all stay; writing goes on where it was, with the keys in the window too.");
} finally { await browser.close(); }
