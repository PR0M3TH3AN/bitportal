// A window that is hidden and shown again many times a minute (a phone's lock, another tab, a window carried on the arm)
// loses nothing: the place in the thread, unsent words, a voice note being recorded, why a message wasn't sent, and
// words meant for another agent. The real chat in a real browser, with a made-up computer and Chrome's made-up microphone.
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
const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const { chromium } = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
setTimeout(() => { console.error("agents-short-looks: over two minutes, stopped"); process.exit(2); }, 120_000).unref();
const browser = await chromium.launch({ channel: "chrome", args: [...SEALED(), "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"] });
try {
  const page = await browser.newPage({ viewport: { width: 700, height: 760 } }), errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.addInitScript(() => {
    let away = false;
    Object.defineProperty(document, "hidden", { get: () => away });
    Object.defineProperty(document, "visibilityState", { get: () => away ? "hidden" : "visible" });
    window.shown = (on) => { away = !on; document.dispatchEvent(new Event("visibilitychange", { bubbles: true })); };
    // Every microphone this page was given, to see that none is left on.
    window.mics = [];
    const get = navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
    navigator.mediaDevices.getUserMedia = async (o) => { const s = await get(o); window.mics.push(s); return s; };
  });
  await page.route("**/*", (route) => {
    const at = new URL(route.request().url()).pathname;
    return at === "/" ? route.fulfill({ contentType: "text/html", body: html }) :
      at === "/page.js" ? route.fulfill({ contentType: "text/javascript", body: made.outputFiles[0].text }) : route.abort();
  });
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
  assert.deepEqual(errors, []);
  console.log("Short looks: the place, the words, a voice note, why it wasn't sent and words for another agent all stay.");
} finally { await browser.close(); }
