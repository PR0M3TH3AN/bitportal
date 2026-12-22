// The Agents chat keeps the reader's place: a long thread, read in the middle, while replies arrive and grow, a refreshed
// snapshot brings new keys, older messages load and a picture above comes in. Its scroll bar is dragged by a real mouse. The real chat, its real styles and markup,
// in a real browser, on a thread made up in the page (trials/stand-ins/agents-place). It needs no build.
//
//   npm run trial -- trials/agents-place.mjs [--page <file.html>: only write the page, to open by hand]
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { SEALED } from "./sealed.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const made = await build({ entryPoints: [path.join(ROOT, "trials/stand-ins/agents-place/page.ts")], bundle: true, write: false, format: "iife",
  charset: "utf8", logLevel: "error", external: ["nswp-sdk/three"],
  alias: { "@nswp/core": path.join(ROOT, "vendor/nswp/nswp-core.js"), "nswp-sdk/ui": path.join(ROOT, "vendor/nswp/sdk/ui.js") } });
const script = made.outputFiles[0].text.replaceAll("<!--", "<\\!--").replaceAll("<script", "<\\script").replaceAll("</script", "<\\/script");
// A page opened from a file may have no storage: a plain one in memory does here.
const memory = `try{localStorage.length}catch{const m=new Map();Object.defineProperty(window,"localStorage",{value:{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k),key:i=>[...m.keys()][i]??null,get length(){return m.size}}})}`;
const css = ["bitportal.css", "agents.css", "agents-browser.css"].map((f) => read("public/" + f)).join("\n");
const html = read("src/agents/index.html").replace(/<link[^>]*>/g, "").replace(/<script[^>]*><\/script>/g, "")
  .replace("</head>", () => `<style>${css}</style></head>`)
  .replace("</body>", () => `<script>${memory}</script><script>${script}</script></body>`);
const only = process.argv.indexOf("--page");
if (only > 0) {
  fs.writeFileSync(process.argv[only + 1], html);
  process.exit(0);
}
const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "agents-place-")), "index.html");
fs.writeFileSync(file, html);
const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const { chromium } = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
setTimeout(() => { console.error("agents-place: over two minutes, stopped"); process.exit(2); }, 120_000).unref();
// Playwright hides scroll bars unless told not to.
const browser = await chromium.launch({ channel: "chrome", args: SEALED(), ignoreDefaultArgs: ["--hide-scrollbars"] });
let wrong = 0;
const tell = (name, what, ok, got) => {
  if (!ok) wrong++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${what}${ok ? "" : " " + JSON.stringify(got)}`);
};

/** The conversation's scroll bar, taken hold of with a real mouse on a fresh page. */
async function bars(page, name) {
  await page.reload();
  await page.waitForTimeout(500);
  const see = () => page.evaluate(() => {
    const r = document.getElementById("record"), box = r.getBoundingClientRect(), scale = box.height / r.offsetHeight;
    const least = parseFloat(getComputedStyle(r, "::-webkit-scrollbar-thumb").minHeight) || 0;
    const tall = Math.max(least * scale, box.height * r.clientHeight / r.scrollHeight);
    const first = [...document.querySelectorAll("#lines > article")].find((a) => a.getBoundingClientRect().bottom > box.top + 5);
    const list = document.getElementById("groups");
    return { bar: r.offsetWidth - r.clientWidth, thumb: getComputedStyle(r, "::-webkit-scrollbar-thumb").backgroundColor,
      list: getComputedStyle(list, "::-webkit-scrollbar-thumb").backgroundColor,
      x: box.right - (r.offsetWidth - r.clientWidth) * scale / 2, y: box.top + (box.height - tall) * r.scrollTop / (r.scrollHeight - r.clientHeight) + tall / 2, foot: box.bottom,
      end: Math.round(r.scrollHeight - r.scrollTop - r.clientHeight), arrow: document.getElementById("new-messages").getClientRects().length > 0,
      row: first.dataset.key, top: first.getBoundingClientRect().top };
  });
  const reply = async (words) => { await page.evaluate((w) => window.place.reply(w), words); await page.waitForTimeout(250); return see(); };
  const drag = async (from, to) => { await page.mouse.move(from.x, from.y); await page.mouse.down(); await page.mouse.move(from.x, to, { steps: 8 }); };
  let now = await see();
  if (name === "phone") return tell(name, "a phone keeps its own scroll bar, over the words", now.bar === 0, now);
  tell(name, "the scroll bars are the page's own: 12 px, in its colours", now.bar === 12 && now.thumb === "rgb(79, 102, 119)" && now.list === now.thumb, now);
  await drag(now, now.y - 150);
  await page.waitForTimeout(250);
  const held = await reply("A reply while the bar is held.");
  tell(name, "the bar dragged up and held: a reply isn't followed, and the arrow shows", held.end > 500 && held.arrow, held);
  await page.mouse.up();
  const loose = await see();
  now = await reply("One more, once it is let go.");
  tell(name, "let go: the next reply moves nothing", now.row === loose.row && Math.abs(now.top - loose.top) <= 2 && now.arrow, [loose, now]);
  await drag(now, now.foot + 60);
  await page.mouse.up();
  await page.waitForTimeout(250);
  const down = await see();
  now = await reply("Followed.");
  tell(name, "dragged to the end: the arrow goes, and the next reply is followed", down.end <= 2 && !down.arrow && now.end <= 2, [down, now]);
}
for (const [name, options] of [["desk", { viewport: { width: 1104, height: 608 } }], ["phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }]]) {
  const page = await (await browser.newContext(options)).newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("file://" + file);
  for (const { name: what, ok, got } of await page.evaluate(() => window.place.run())) tell(name, what, ok, got);
  await bars(page, name);
  if (errors.length) { wrong++; console.log(`FAIL ${name}: no page errors ${JSON.stringify(errors)}`); }
  if (process.env.SHOTS) {
    await page.evaluate(async () => { await window.place.middle(); window.place.reply("One more reply."); });
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(process.env.SHOTS, `place-${name}.png`) });
  }
}
// Someone speaking through their keyboard's microphone, who brings the list back: beside the list the box keeps the
// focus, so the keyboard stays up. A finger's press, as on a tablet or in a headset; a phone's list takes the chat's place.
for (const [name, width, height, stays] of [["a headset's panel", 1104, 608, true], ["a tablet", 820, 1180, true], ["a phone", 390, 844, false]]) {
  const context = await browser.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true });
  await context.addInitScript(() => { delete window.SpeechRecognition; delete window.webkitSpeechRecognition; });
  const page = await context.newPage();
  await page.goto("file://" + file);
  await page.waitForTimeout(500);
  const hide = page.getByRole("button", { name: "Hide threads" });
  if (await hide.count()) await hide.tap();
  await page.locator("#voice").tap();
  await page.keyboard.type("one ");
  await page.evaluate(() => { window.left = 0; document.getElementById("draft").addEventListener("blur", () => window.left++); });
  await page.getByRole("button", { name: "Show threads" }).tap();
  await page.waitForTimeout(400);
  await page.keyboard.type("two");
  const got = await page.evaluate(() => ({ words: document.getElementById("draft").value, left: window.left, list: document.getElementById("groups").getClientRects().length > 0 }));
  tell(name, stays ? "speaking, then Show threads: the message box never loses the focus" : "speaking, then Show threads: the message box lets go",
    got.list && (stays ? got.left === 0 && got.words === "one two" : got.left > 0 && got.words === "one "), got);
  await context.close();
}
await browser.close();
fs.rmSync(path.dirname(file), { recursive: true });
console.log(wrong ? `${wrong} wrong` : "all right");
process.exit(wrong ? 1 : 0);
