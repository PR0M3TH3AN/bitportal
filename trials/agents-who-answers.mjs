// Who answers next, on the Agents page: the button at the message box, what is said before Send, the two minutes of
// getting ready, and every way it can end. The real chat, its real styles and markup, in a real browser, with a made-up
// computer (trials/stand-ins/agents-who-answers). It needs no build.
//
//   SHOTS=<folder> npm run trial -- trials/agents-who-answers.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { SEALED } from "./sealed.mjs";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const made = await build({ entryPoints: [path.join(ROOT, "trials/stand-ins/agents-who-answers/page.ts")], bundle: true, write: false, format: "iife",
  charset: "utf8", logLevel: "error", external: ["nswp-sdk/three"],
  alias: { "@nswp/core": path.join(ROOT, "vendor/nswp/nswp-core.js"), "nswp-sdk/ui": path.join(ROOT, "vendor/nswp/sdk/ui.js") } });
const script = made.outputFiles[0].text.replaceAll("<!--", "<\\!--").replaceAll("<script", "<\\script").replaceAll("</script", "<\\/script");
const css = ["bitportal.css", "agents.css", "agents-browser.css"].map((f) => read("public/" + f)).join("\n");
const html = read("src/agents/index.html").replace(/<link[^>]*>/g, "").replace(/<script[^>]*><\/script>/g, "")
  .replace("</head>", () => `<style>${css}</style></head>`)
  .replace("</body>", () => `<script>${script}</script></body>`);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "who-answers-")), file = path.join(dir, "index.html");
fs.writeFileSync(file, html);
const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const { chromium } = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
setTimeout(() => { console.error("agents-who-answers: over four minutes, stopped"); process.exit(2); }, 240_000).unref();
const browser = await chromium.launch({ channel: "chrome", args: SEALED() });
let wrong = 0, total = 0;

const WORDS = "Move the bench one metre east, then draw the third rise.";
for (const [size, options] of [["desk", { viewport: { width: 1104, height: 608 } }], ["phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }]]) {
  const context = await browser.newContext(options);
  const check = (what, ok, got) => { total++; if (!ok) wrong++; console.log(`${ok ? "ok  " : "FAIL"} ${size}: ${what}${ok ? "" : " " + JSON.stringify(got ?? null).slice(0, 700)}`); };
  /** A fresh page with the thread open. */
  const begin = async (leaves) => {
    const page = await context.newPage();
    page.wrong = [];
    page.on("pageerror", (e) => page.wrong.push(e.message));
    await page.goto("file://" + file);
    await page.evaluate(() => { localStorage.clear(); });
    if (leaves !== undefined) await page.evaluate((l) => window.who.leaves(l), leaves);
    await page.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({ hasText: "Garden wall" }).first().click();
    await page.locator("#who-answers").waitFor({ state: "visible", timeout: 5000 }).catch(() => {});
    return page;
  };
  const shot = async (page, name) => { await page.waitForTimeout(250); if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, `who-${name}-${size}.png`) }); };
  const said = (page) => page.locator("#goes-next:visible").innerText({ timeout: 1000 }).then((t) => t.replace(/\s+/g, " ").trim()).catch(() => "");
  const chat = (page) => page.locator("#lines").innerText().then((t) => t.replace(/\s+/g, " "));
  const tell = (page, name, arg) => page.evaluate(([n, a]) => window.who[n](a), [name, arg]);
  const asked = (page) => page.evaluate(() => window.who.asked);
  /** Nothing hangs over the edge, and the box is in sight with the button. */
  const fits = async (page, what) => {
    const got = await page.evaluate(() => {
      const box = (id) => { const r = document.getElementById(id).getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); };
      return { wide: document.documentElement.scrollWidth, w: innerWidth, h: innerHeight, draft: box("draft"), who: box("who-answers"), send: box("send"), record: box("record") };
    });
    check(what + ": all of it is in sight, the conversation too", got.wide <= got.w && [got.draft, got.who, got.send].every((b) => b[0] >= 0 && b[2] <= got.w && b[3] <= got.h) && got.record[3] - got.record[1] >= 120, got);
  };
  const choose = async (page, name) => {
    await page.locator("#who-answers").click();
    await page.locator("dialog.who-sheet .who-row").filter({ hasText: name }).first().click();
    await page.waitForTimeout(150);
  };
  const go = async (page) => { await page.locator("#draft").fill(WORDS); await choose(page, /^Codex/); await page.locator("#send").click(); await page.waitForTimeout(150); };
  const end = async (page) => { check("no page errors", page.wrong.length === 0, page.wrong); await page.close(); };

  // 1. The button, the sheet, the words before Send, and Undo.
  let page = await begin();
  check("the button says who answers", /^Claude/.test(await page.locator("#who-answers").innerText()), await page.locator("#who-answers").innerText().catch(() => ""));
  await shot(page, "1-button");
  await fits(page, "the button");
  await page.locator("#draft").fill(WORDS);
  await page.locator("#who-answers").click();
  check("the sheet asks who answers next", await page.getByRole("dialog", { name: "Who answers next?" }).isVisible());
  const rows = await page.locator("dialog.who-sheet .who-row").evaluateAll((l) => l.map((b) => ({ t: b.innerText, h: b.getBoundingClientRect().height })));
  check("with Claude, Codex, and another computer last; rows a finger can hit", rows.length >= 3 && /^Claude/.test(rows[0].t) && rows.some((r) => /^Codex/.test(r.t)) && rows.every((r) => r.h >= (size === "phone" ? 44 : 32)), rows);
  await shot(page, "2-sheet");
  await page.keyboard.press("Escape");
  await choose(page, /^Codex/);
  check("choosing starts nothing", (await asked(page)).length === 0, await asked(page));
  check("before Send: the copy, why, and that the chat goes to OpenAI too", /The Claude app still has this chat open, so Codex goes on in a copy of the folder\./.test(await said(page)) && /What was said in this chat goes to OpenAI too\./.test(await said(page)), await said(page));
  check("the words typed stay", await page.locator("#draft").inputValue() === WORDS);
  await shot(page, "3-before-send");
  await fits(page, "before Send");
  await page.locator("#goes-undo").click();
  check("Undo: Claude answers again, and nothing is said", /^Claude/.test(await page.locator("#who-answers").innerText()) && !(await said(page)), await said(page));

  // 2. Send, the two minutes, and Codex goes on in the same conversation.
  await choose(page, /^Codex/);
  await page.locator("#send").click();
  await page.waitForTimeout(150);
  check("one Send is one press at the computer, with the words", (await asked(page)).filter((c) => c.text === WORDS).length === 1, await asked(page));
  await shot(page, "4-sent");
  await tell(page, "say", { ok: true, delivery: "preparing" });
  check("getting ready has its own words, and says the page may be closed", /Claude is writing down where things stand\. That can take two minutes\. You can close this page meanwhile\./.test(await said(page)), await said(page));
  check("Send can't be pressed again meanwhile", await page.locator("#send").isDisabled());
  await shot(page, "5-preparing");
  await tell(page, "goes");
  await tell(page, "say", { ok: true, session: "a2222222-2222-4222-8222-222222222222", kind: "codex", folder: "copy", delivery: "started" });
  await tell(page, "answers", "The bench is one metre further east, and the third rise is drawn at 1.20 m. Oak for the gate, as you said.");
  await page.waitForTimeout(400);
  const all = await chat(page);
  check("one conversation: the old messages, the line, the new answer", ["How high should the wall be", "Codex took over", "The bench is one metre further east"].every((w, i, l) => all.includes(w) && (!i || all.indexOf(w) > all.indexOf(l[i - 1]))), all);
  check("the box is empty, and Codex answers", !(await page.locator("#draft").inputValue()) && /^Codex/.test(await page.locator("#who-answers").innerText()), [await page.locator("#draft").inputValue(), await page.locator("#who-answers").innerText()]);
  check("one row in the list", await page.locator("#groups button[data-thread]").filter({ hasText: "Garden wall" }).count() <= 1, await page.locator("#groups").innerText().catch(() => ""));
  await shot(page, "6-took-over");
  await tell(page, "leaves", { ok: true, folder: "copy", back: true, changed: 1 });
  await choose(page, /^Claude/);
  check("the way back says that Claude is told what Codex did", /Claude goes on in its own chat, and is told what Codex did\./.test(await said(page)), await said(page));
  await shot(page, "7-back-before-send");
  await end(page);

  // 3. Both have changed; something is in the way; a merge half done.
  for (const [n, name, leaves, words] of [[8, "both", { ok: false, why: "both", branch: "agents/a2222222" }, /branch agents\/a2222222/], [9, "in-the-way", { ok: false, why: "in-the-way" }, /./]]) {
    // It is on the way back that two folders can have gone apart.
    page = await begin();
    await go(page);
    await tell(page, "goes");
    await tell(page, "say", { ok: true, session: "a2222222-2222-4222-8222-222222222222", kind: "codex", folder: "copy", delivery: "started" });
    await tell(page, "say", { ok: true, how: "app-server", delivery: "completed" });
    await tell(page, "answers", "The third rise is drawn.");
    await page.waitForTimeout(400);
    await tell(page, "leaves", leaves);
    await page.locator("#draft").fill("Now the gate, please.");
    await choose(page, /^Claude/);
    check(`${name}: says why before Send, and Send stays shut`, words.test(await said(page)) && await page.locator("#send").isDisabled() && !(await said(page)).includes("in-the-way"), await said(page));
    await shot(page, `${n}-${name}`);
    await fits(page, name);
    await end(page);
  }

  // 4. The first turn never began: the words are back in the box. Or it had changed something: it stays.
  for (const [n, why, says] of [[10, "no-allowance", "You've hit your usage limit. Try again at 6:00 PM."], [11, "signed-out", ""], [12, "ended-early", ""]]) {
    page = await begin();
    await go(page);
    await tell(page, "goes");
    await tell(page, "say", { ok: true, session: "a2222222-2222-4222-8222-222222222222", kind: "codex", folder: "copy", delivery: "started" });
    await page.waitForTimeout(300);
    await tell(page, "back");
    await tell(page, "say", { ok: false, kind: "codex", delivery: "failed", why, says, free: true });
    await page.waitForTimeout(400);
    check(`${why}: says so, and that Claude's chat is as it was`, /Claude’s chat is as it was\./.test(await said(page)) && !(await said(page)).includes(why) && (await said(page)).includes(says), await said(page));
    check(`${why}: their words are back in the box, and Claude answers`, await page.locator("#draft").inputValue() === WORDS && /^Claude/.test(await page.locator("#who-answers").innerText()), [await page.locator("#draft").inputValue(), await page.locator("#who-answers").innerText()]);
    check(`${why}: they are back in Claude's chat`, /The first two rises are drawn/.test(await chat(page)) && !/Codex took over/.test(await chat(page)), await chat(page));
    await shot(page, `${n}-${why}`);
    await end(page);
  }
  page = await begin();
  await go(page);
  await tell(page, "goes");
  await tell(page, "say", { ok: true, session: "a2222222-2222-4222-8222-222222222222", kind: "codex", folder: "copy", delivery: "started" });
  await page.waitForTimeout(300);
  await tell(page, "say", { ok: false, kind: "codex", delivery: "failed", why: "no-allowance", changed: true });
  await page.waitForTimeout(300);
  check("it stopped after changing something: it stays with Codex, and Go back is right there", /It had changed something already/.test(await said(page)) && /Go back to Claude/.test(await said(page)), await said(page));
  await shot(page, "13-changed");
  await end(page);

  // 5. No answer: it looks, and there is never a second Send. Closed and opened again meanwhile, the same.
  page = await begin();
  await go(page);
  await page.waitForTimeout(21_000);
  check("no answer: it says that it may have started, and Send stays shut", /Codex may have started\. Looking…/.test(await said(page)) && await page.locator("#send").isDisabled(), await said(page));
  const l = await asked(page);
  check("and it asks with the same id, without the words", l.length >= 2 && l.every((c) => c.id === l[0].id) && l.slice(1).every((c) => c.text === undefined), l);
  await shot(page, "14-looking");
  await page.reload();
  await page.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({ hasText: "Garden wall" }).first().click();
  await page.waitForTimeout(500);
  check("opened again, it still looks after the same press", /Looking…/.test(await said(page)) && (await asked(page)).every((c) => c.id === l[0].id && c.text === undefined), [await said(page), await asked(page)]);
  await end(page);
  await context.close();
}
await browser.close();
fs.rmSync(dir, { recursive: true });
console.log(wrong ? `${wrong} of ${total} wrong` : `all ${total} right`);
process.exit(wrong ? 1 : 0);
