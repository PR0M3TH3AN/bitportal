// The Agents chat keeps the reader's place: a long thread, read in the middle, while replies arrive and grow, a refreshed
// snapshot brings new keys, older messages load and a picture above comes in. The real chat, its real styles and markup,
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
const browser = await chromium.launch({ channel: "chrome", args: SEALED() });
let wrong = 0;
for (const [name, options] of [["desk", { viewport: { width: 1104, height: 608 } }], ["phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }]]) {
  const page = await (await browser.newContext(options)).newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("file://" + file);
  for (const { name: what, ok, got } of await page.evaluate(() => window.place.run())) {
    if (!ok) wrong++;
    console.log(`${ok ? "ok  " : "FAIL"} ${name}: ${what}${ok ? "" : " " + JSON.stringify(got)}`);
  }
  if (errors.length) { wrong++; console.log(`FAIL ${name}: no page errors ${JSON.stringify(errors)}`); }
  if (process.env.SHOTS) {
    await page.evaluate(async () => { await window.place.middle(); window.place.reply("One more reply."); });
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(process.env.SHOTS, `place-${name}.png`) });
  }
}
await browser.close();
fs.rmSync(path.dirname(file), { recursive: true });
console.log(wrong ? `${wrong} wrong` : "all right");
process.exit(wrong ? 1 : 0);
