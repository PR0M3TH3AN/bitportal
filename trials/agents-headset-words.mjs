// Words written on a headset's keyboard always end in the box they were begun for: the headset's real panel of chats, in
// a real browser, with a made-up computer and keyboard (trials/stand-ins/agents-headset-words). It needs no build and no
// headset: how the keys themselves are pressed there is trials/agents.mjs's (--headset-only).
//
//   SHOTS=<folder> npm run trial -- trials/agents-headset-words.mjs
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { SEALED } from "./sealed.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), PAGE = "http://headset-words.localhost/", SHOTS = process.env.SHOTS;
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const made = await build({ entryPoints: [path.join(ROOT, "trials/stand-ins/agents-headset-words/page.ts")], bundle: true, write: false, format: "iife", charset: "utf8", logLevel: "error",
  external: ["nswp-sdk/three"], alias: { "@nswp/core": path.join(ROOT, "vendor/nswp/nswp-core.js"), "nswp-sdk/ui": path.join(ROOT, "vendor/nswp/sdk/ui.js") } });
const workspace = /<main id="threads"[\s\S]*?<\/main>/.exec(read("src/agents/index.html"))[0];
const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const { chromium } = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
setTimeout(() => { console.error("agents-headset-words: over two minutes, stopped"); process.exit(2); }, 120_000).unref();
const browser = await chromium.launch({ channel: "chrome", args: [...SEALED(), "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream"] });
try {
  const page = await browser.newPage({ viewport: { width: 1120, height: 738 } }), errors = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  // BitBrowser offers the microphone on its keyboard, without Web Speech.
  await page.addInitScript(()=>{ delete window.SpeechRecognition; delete window.webkitSpeechRecognition; });
  await page.route("**/*", (route) => {
    const at = new URL(route.request().url()).pathname;
    if (at === "/") return route.fulfill({ contentType: "text/html", body: `<!doctype html><meta charset="utf-8"><body style="margin:0"><template id="agent-workspace">${workspace}</template><script src="/page.js"></script>` });
    if (at === "/page.js") return route.fulfill({ contentType: "text/javascript", body: made.outputFiles[0].text });
    return /^\/[\w-]+\.css$/.test(at) ? route.fulfill({ contentType: "text/css", body: read("public" + at) }) : route.abort();
  });
  const does = (what, ...a) => page.evaluate(([what, a]) => window.words[what](...a), [what, a]);
  const until = async (what, wants, ...a) => { for (let i = 0; ; i++) { const got = await does(what, ...a); if (JSON.stringify(got) === JSON.stringify(wants)) return; if (i > 60) assert.deepEqual(got, wants, what); await page.waitForTimeout(50); } };
  const press = async (label) => { for (let i = 0; !(await does("press", label)); i++) { if (i > 60) assert.fail(`${label} isn't on the sheet: ${await does("labels")}`); await page.waitForTimeout(50); } };
  const chat = async (title) => { await does("open", title); await until("title", title); };
  /** The keys come up for the message in front, with what stands there. */
  const begin = async (value) => { await press("Message"); await until("typing", true); assert.equal((await does("asked")).value, value); };
  const end = async (text) => { await does("done", text); await page.waitForTimeout(150); };
  const start = async () => { await page.goto(PAGE); for (let i = 0; !(await does("labels")).length; i++) { assert.ok(i < 100, "the panel is drawn"); await page.waitForTimeout(50); } };
  const WALL = "Garden wall", GATE = "The gate's hinges";

  await start();
  await chat(WALL);
  await press("Keyboard mic");
  await until("typing",true);
  assert.match((await does("asked")).title,/^Message/);
  await end(null);
  await begin("");
  await end("Move the bench");
  assert.equal(await does("draft"), "Move the bench");
  await begin("Move the bench");
  await end(null);
  assert.equal(await does("draft"), "Move the bench", "given up: as it was");

  // Another chat comes to the front meanwhile: each keeps its own.
  await begin("Move the bench");
  await chat(GATE);
  await end("Move the bench one metre");
  assert.equal(await does("draft"), "", "nothing in a box it wasn't written for");
  await chat(WALL);
  assert.equal(await does("draft"), "Move the bench one metre");

  // Words of another device come in meanwhile: both stand there, and it is said.
  await begin("Move the bench one metre");
  await does("elsewhere", "From the phone");
  await end("Move the bench one metre east");
  assert.equal(await does("draft"), "From the phone\n\nMove the bench one metre east");
  assert.match(await does("text"), /Other words came in while you wrote\. Both are here\./);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "headset-words-both.png") });

  // The menu is put away in the middle of a word.
  await begin("From the phone\n\nMove the bench one metre east");
  await does("menu", false);
  await end("Only this");
  await does("menu", true);
  await chat(WALL);
  assert.equal(await does("draft"), "Only this");

  // A new thread's first message, with the form gone by then.
  await does("newThread", true);
  await press("new-thread-prompt");
  await until("typing", true);
  await does("newThread", false);
  await end("Paint the gate");
  await does("newThread", true);
  await until("prompt", "Paint the gate");
  await does("newThread", false);

  // A voice note as the headset goes to sleep: the microphone off at once, and what was said is there, once and not sent.
  await press("Record a voice note");
  for (let i = 0; !/Recording voice note · 0:02/.test(await does("text")); i++) { assert.ok(i < 100, await does("text")); await page.waitForTimeout(50); }
  assert.equal(await does("mics"), 1);
  await does("sleeps", true);
  assert.equal(await does("mics"), 0, "off at once");
  await page.waitForTimeout(300);
  await does("sleeps", false);
  await chat(WALL);
  for (let i = 0; !/Voice-note/.test(await does("text")); i++) { assert.ok(i < 60, `the recording is there: ${await does("text")}`); await page.waitForTimeout(50); }
  assert.equal(await does("draft"), "Only this");
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, "headset-words-voice-note.png") });

  // Somebody else is signed in by then: nothing of it is shown to them.
  await begin("Only this");
  await does("account", "other");
  await end("Only this, and a secret");
  assert.ok(!(await does("text")).includes("secret") && !(await does("draft")).includes("secret"));
  await does("account", "me");
  assert.deepEqual(errors, []);
  console.log("Words written in a headset: always back in their own box, with another chat in front, other words come in, the menu put away or the form closed, and never shown to somebody else; a voice note outlives the look away.");
} finally {
  await browser.close();
}
