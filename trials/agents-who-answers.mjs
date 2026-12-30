// Who answers next, on the Agents page: the button at the message box, what is said before Send, the two minutes of
// getting ready, and every way it can end. The real chat, its real styles and markup, in a real browser, with a made-up
// computer (trials/stand-ins/agents-who-answers). It needs no build.
//
//   SHOTS=<folder> npm run trial -- trials/agents-who-answers.mjs [--desk | --phone]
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
// Shares the device's storage with the page, and holds none of its script.
const blank = path.join(dir, "blank.html");
fs.writeFileSync(blank, "<!doctype html>");
const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const { chromium } = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
setTimeout(() => { console.error("agents-who-answers: over five minutes, stopped"); process.exit(2); }, 300_000).unref();
const browser = await chromium.launch({ channel: "chrome", args: SEALED() });
let wrong = 0, total = 0;

const WORDS = "Move the bench one metre east, then draw the third rise.";
for (const [size, options] of [["desk", { viewport: { width: 1104, height: 608 } }], ["phone", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }]].filter(([size]) => process.argv.includes("--" + size) || !process.argv.some((a) => a === "--desk" || a === "--phone"))) {
  const context = await browser.newContext(options);
  const check = (what, ok, got) => { total++; if (!ok) wrong++; console.log(`${ok ? "ok  " : "FAIL"} ${size}: ${what}${ok ? "" : " " + JSON.stringify(got ?? null).slice(0, 700)}`); };
  /** A fresh page with the thread open. */
  const begin = async (leaves) => {
    const page = await context.newPage();
    page.wrong = [];
    page.on("pageerror", (e) => page.wrong.push(e.message));
    // Emptied before the page opens: it reads what was kept as it loads, also what the page before it left there.
    await page.goto("file://" + blank);
    await page.evaluate(() => { localStorage.clear(); });
    await page.goto("file://" + file);
    if (leaves !== undefined) await page.evaluate((l) => window.who.leaves(l), leaves);
    await page.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({ hasText: "Garden wall" }).first().click();
    await page.locator("#who-answers").waitFor({ state: "visible", timeout: 5000 }).catch(() => {});
    return page;
  };
  /** Loaded again. A phone goes straight back to the conversation that was open; beside its list, it is pressed. */
  const again = async (page) => {
    await page.reload();
    const row = page.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({ hasText: "Garden wall" }).first();
    await row.or(page.locator("#draft:visible")).first().waitFor();
    if (await row.isVisible()) await row.click();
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
  /** What is said has the whole width; below it one row, "More" on the left and the presses on the right; what More opens comes last. */
  const laid = async (page, what) => {
    const got = await page.evaluate(() => {
      const of = (n) => { const r = n?.getBoundingClientRect(); return r && r.width && r.height ? { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom) } : null; };
      const note = document.getElementById("goes-next"), style = getComputedStyle(note), all = of(note);
      // The page is drawn at three quarters: a style tells its size before that, a box as it stands on the screen.
      const drawn = note.getBoundingClientRect().width / note.offsetWidth;
      return { left: all.l + (parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft)) * drawn, right: all.r - parseFloat(style.paddingRight) * drawn, words: of(note.firstElementChild),
        more: of(document.getElementById("goes-more")), rest: of(document.getElementById("goes-rest")), presses: ["goes-other", "goes-undo"].map((id) => of(document.getElementById(id))).filter(Boolean) };
    });
    const near = (a, b) => Math.abs(a - b) <= 2, full = (r) => near(r.l, got.left) && near(r.r, got.right), row = [...(got.more ? [got.more] : []), ...got.presses];
    check(what + ": the words have the whole width, More and the presses one row below", !!got.words && full(got.words) && row.every((r) => r.t >= got.words.b - 1) && (!got.more || near(got.more.l, got.left)) &&
      (!got.presses.length || near(Math.max(...got.presses.map((r) => r.r)), got.right)) && (!got.rest || full(got.rest) && row.every((r) => got.rest.t >= r.b - 1)), got);
  };
  const chooser = (page) => page.evaluate(() => Math.round(document.getElementById("who-answers").getBoundingClientRect().right));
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
  const stood = await chooser(page);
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
  check("before Send two sentences: the copy, and what goes to OpenAI", /^Codex goes on from here, in a copy of your folder, unsaved work included\. This chat, and the files Codex opens, go to OpenAI\./.test(await said(page)) && !/The Claude app still/.test(await said(page)), await said(page));
  check("the words typed stay", await page.locator("#draft").inputValue() === WORDS);
  await shot(page, "3-before-send");
  check("the button stays where it was, on the right", Math.abs(await chooser(page) - stood) <= 2, [stood, await chooser(page)]);
  await laid(page, "before Send");
  await fits(page, "before Send");
  await page.locator("#goes-more").click();
  check("the rest is behind More", /The Claude app still has this chat open, so it’s a copy\./.test(await said(page)) && /Files like \.env and installed programs aren’t in the copy\./.test(await said(page)), await said(page));
  await shot(page, "3b-more");
  await laid(page, "More, opened");
  await page.locator("#goes-more").click();
  check("More shuts again", !/The Claude app still/.test(await said(page)), await said(page));
  await page.locator("#goes-undo").click();
  check("Undo: Claude answers again, and nothing is said", /^Claude/.test(await page.locator("#who-answers").innerText()) && !(await said(page)), await said(page));

  // 2. Send, the two minutes, and Codex goes on in the same conversation.
  await choose(page, /^Codex/);
  await page.locator("#send").click();
  await page.waitForTimeout(150);
  check("one Send is one press at the computer, with the words", (await asked(page)).filter((c) => c.text === WORDS).length === 1, await asked(page));
  check("the computer hasn't answered yet: nobody is told that the page can be closed", /^Codex is taking over\. This can take two minutes\.$/.test(await said(page)), await said(page));
  await shot(page, "4-sent");
  await tell(page, "say", { ok: true, delivery: "preparing" });
  await page.waitForTimeout(700);
  check("under way: what it is doing, and that the page may be closed, as the words are kept", /^Codex is taking over\. This can take two minutes\. You can close this page\./.test(await said(page)), await said(page));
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
  const names = await page.locator("#lines article.user .message-heading b").allInnerTexts();
  check("their messages are still called theirs, the older ones and the one they pressed", names.length >= 2 && names.every((t) => t === "You"), names);
  const arrow = await page.evaluate(() => { const s = document.querySelector("#lines .turnover summary"), a = s?.querySelector("i")?.getBoundingClientRect(), w = s?.querySelector("b")?.getBoundingClientRect(); return a && w ? { a: [a.right, a.top, a.bottom], w: [w.left, w.top, w.bottom] } : null; });
  check("the arrow stands beside its words", !!arrow && arrow.a[0] <= arrow.w[0] && arrow.w[0] - arrow.a[0] < 24 && arrow.a[1] < arrow.w[2] && arrow.w[1] < arrow.a[2], arrow);
  await page.locator("#lines .turnover summary").first().click();
  const copy = await page.locator("#lines .turnover details p").first().innerText().catch(() => "");
  check("the copy's line opens to where its work goes", /^Codex works in a copy of your folder\. When Claude goes on, Codex’s work comes into your folder\. If that can’t be done, you’re told\./.test(copy), copy);
  await shot(page, "6b-copy-line");
  await page.locator("#lines .turnover summary").first().click();
  await tell(page, "leaves", { ok: true, folder: "copy", back: true, changed: 1 });
  await choose(page, /^Claude/);
  check("the way back says that Claude is told what Codex did", /^Claude goes on, and is told what Codex did\. Its work comes along\. This chat, and the files Claude opens, go to Anthropic\./.test(await said(page)), await said(page));
  await shot(page, "7-back-before-send");
  await end(page);

  // 3. Both have changed; something is in the way; a merge half done.
  for (const [n, name, leaves, words] of [[8, "both", { ok: false, why: "both", branch: "agents/a2222222" }, /Nothing is lost\..*Go on with Codex/], [9, "in-the-way", { ok: false, why: "in-the-way", file: ".env" }, /already has: \.env\. Neither was touched\..*Ask Codex to rename it/]]) {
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
    await laid(page, name);
    await fits(page, name);
    if (name === "in-the-way") {
      await page.locator("#goes-other").click();
      check("the press puts the words in the box beside theirs, and sends nothing", /^Now the gate, please\.\s+Please rename the file \.env\./.test(await page.locator("#draft").inputValue()) && await page.evaluate(() => window.who.sent.length) === 0 && /^Codex/.test(await page.locator("#who-answers").innerText()), await page.locator("#draft").inputValue());
    }
    await end(page);
  }

  // 4. The first turn never began: the words are back in the box. Or it had changed something: it stays.
  for (const [n, why, says, more] of [[10, "no-allowance", "You've hit your usage limit. Try again at 6:00 PM."], [11, "signed-out", ""], [12, "ended-early", ""], [13, "no-allowance", "Your workspace is out of credits. Add credits to continue.", { credits: true }], [18, "no-allowance", "Your workspace is out of credits. Add credits to continue.", { until: Math.floor(Date.now() / 1000) + 7200 }]]) {
    page = await begin();
    await go(page);
    await tell(page, "goes");
    await tell(page, "say", { ok: true, session: "a2222222-2222-4222-8222-222222222222", kind: "codex", folder: "copy", delivery: "started" });
    await page.waitForTimeout(300);
    await tell(page, "back");
    await tell(page, "say", { ok: false, kind: "codex", delivery: "failed", why, says, free: true, ...more });
    await page.waitForTimeout(400);
    check(`${n} ${why}: says so, that Claude's chat is as it was, and where their message is`, /Your chat with Claude is as it was\..*Your message is still in the box\./.test(await said(page)) && !(await said(page)).includes(why) && (more ? (more.until ? /^Codex can go on (at|from \S+,) .*\d.*\. Your chat/ : /^Codex is out of credits\./).test(await said(page)) && !/Add credits/.test(await said(page)) : (await said(page)).includes(says)), await said(page));
    check(`${why}: their words are back in the box, and Claude answers`, await page.locator("#draft").inputValue() === WORDS && /^Claude/.test(await page.locator("#who-answers").innerText()), [await page.locator("#draft").inputValue(), await page.locator("#who-answers").innerText()]);
    check(`${why}: they are back in Claude's chat`, /The first two rises are drawn/.test(await chat(page)) && !/Codex took over/.test(await chat(page)), await chat(page));
    await shot(page, `${n}-${more?.until ? "opens-again" : more ? "out-of-credits" : why}`);
    await end(page);
  }
  page = await begin();
  await go(page);
  await tell(page, "goes");
  await tell(page, "say", { ok: true, session: "a2222222-2222-4222-8222-222222222222", kind: "codex", folder: "copy", delivery: "started" });
  await page.waitForTimeout(300);
  await tell(page, "say", { ok: false, kind: "codex", delivery: "failed", why: "no-allowance", changed: true });
  await page.waitForTimeout(300);
  check("it stopped after changing something: it stays with Codex, and Go back is right there", /What it did so far is kept\./.test(await said(page)) && /Go back to Claude/.test(await said(page)), await said(page));
  await shot(page, "13-changed");
  await end(page);

  // The list tells of Codex before the answer does, and of Claude again before it is said why: the words are never lost,
  // never there twice, and the conversation stays open.
  page = await begin();
  await go(page);
  await tell(page, "goes");
  await page.waitForTimeout(300);
  check("the list was first: the words don't stand in Codex's box", /^Codex/.test(await page.locator("#who-answers").innerText()) && !(await page.locator("#draft").inputValue()), [await page.locator("#who-answers").innerText(), await page.locator("#draft").inputValue()]);
  await tell(page, "say", { ok: true, session: "a2222222-2222-4222-8222-222222222222", kind: "codex", folder: "copy", delivery: "started" });
  await tell(page, "back");
  await page.waitForTimeout(300);
  check("the list says first that it failed: Claude's chat is open, not the bare list", /The first two rises are drawn/.test(await chat(page)) && /^Claude/.test(await page.locator("#who-answers").innerText()), await chat(page));
  await tell(page, "say", { ok: false, kind: "codex", delivery: "failed", why: "no-allowance", free: true });
  await page.waitForTimeout(400);
  check("and then the words are back, once", await page.locator("#draft").inputValue() === WORDS, await page.locator("#draft").inputValue());
  await end(page);

  // They had begun the next message to Codex by then: both are in Claude's box, the first above.
  page = await begin();
  await go(page);
  await tell(page, "goes");
  await tell(page, "say", { ok: true, session: "a2222222-2222-4222-8222-222222222222", kind: "codex", folder: "copy", delivery: "started" });
  await page.waitForTimeout(300);
  await page.locator("#draft").fill("And the gate after that.");
  await tell(page, "back");
  await tell(page, "say", { ok: false, kind: "codex", delivery: "failed", why: "no-allowance", free: true });
  await page.waitForTimeout(400);
  check("begun the next message meanwhile: the first is back above it, and it says so", await page.locator("#draft").inputValue() === WORDS + "\n\nAnd the gate after that." && /Your message is still in the box\./.test(await said(page)), [await page.locator("#draft").inputValue(), await said(page)]);
  await shot(page, "17-both");
  await end(page);

  // 5. No answer: it looks, and there is never a second Send. Closed and opened again meanwhile, the same.
  page = await begin();
  await go(page);
  await page.waitForTimeout(21_000);
  check("no answer: it says that it checks, and Send stays shut", /Checking whether Codex has started…/.test(await said(page)) && !/close this page/.test(await said(page)) && await page.locator("#send").isDisabled(), await said(page));
  const l = await asked(page);
  check("and it asks with the same id, without the words", l.length >= 2 && l.every((c) => c.id === l[0].id) && l.slice(1).every((c) => c.text === undefined), l);
  await shot(page, "14-looking");
  await again(page);
  await page.waitForTimeout(500);
  check("opened again, it still looks after the same press", /Checking whether/.test(await said(page)) && (await asked(page)).every((c) => c.id === l[0].id && c.text === undefined), [await said(page), await asked(page)]);
  check("opened again, the words stand where they were, and Send stays shut while it isn't known", await page.locator("#draft").inputValue() === WORDS && await page.locator("#send").isDisabled(), await page.locator("#draft").inputValue());
  // Closed once more, and it fails with nothing changed: the words are there on the page opened after that.
  await again(page);
  await page.waitForTimeout(500);
  await tell(page, "say", { ok: false, kind: "codex", delivery: "failed", why: "no-allowance", free: true });
  await page.waitForTimeout(700);
  await again(page);
  await page.waitForTimeout(500);
  check("pressed, closed, failed, opened again: the words are there", await page.locator("#draft").inputValue() === WORDS, await page.locator("#draft").inputValue());
  await shot(page, "15-words-back");
  await end(page);

  // 6. Claude's allowance is used up: right there is who could go on. Nothing starts by it.
  page = await begin();
  await tell(page, "out", 0);
  check("out of allowance, no time known: none is said", /^Claude has no allowance left\. Let Codex go on$/.test(await said(page)), await said(page));
  await tell(page, "out", Math.floor(Date.now() / 1000) + 7200);
  check("with a time, it is said", /^Claude has no allowance left until .*\d.*\. Let Codex go on$/.test(await said(page)), await said(page));
  await shot(page, "16-out");
  await fits(page, "out of allowance");
  await page.locator("#goes-undo").click();
  await page.waitForTimeout(200);
  check("Let Codex go on opens the same choice, and starts nothing", /^Codex goes on from here/.test(await said(page)) && !(await asked(page)).length, [await said(page), await asked(page)]);
  await end(page);

  // Codex couldn't either: both are said, Claude's line with its time, and where the message is.
  page = await begin();
  await tell(page, "out", Math.floor(Date.now() / 1000) + 7200);
  await go(page);
  await tell(page, "say", { ok: false, kind: "codex", delivery: "failed", why: "no-allowance", free: true });
  await page.waitForTimeout(400);
  check("both have run out: each is said, and where the message is", /^Claude has no allowance left until .*\d.*\. Codex has no allowance left either\. Your message is still in the box\.$/.test(await said(page)), await said(page));
  await shot(page, "20-both-out");
  await laid(page, "both have run out");
  await fits(page, "both have run out");
  await end(page);

  // Claude has surely run out: the first press on Send keeps the words, and only "Send anyway" sends them.
  const sentNow = (p) => p.evaluate(() => window.who.sent.length), shows = (p, id) => p.locator(id).isVisible();
  /** The words alone, without the presses beside them. */
  const line = (p) => p.locator("#goes-next:visible > div").first().innerText({ timeout: 1000 }).then((t) => t.replace(/\s+/g, " ").trim()).catch(() => "");
  const holding = /^Claude can’t answer until .*\d.*\. Your message is still in the box\.$/;
  const soon = (s) => Math.floor(Date.now() / 1000) + s;
  for (const switches of [true, false]) {
    page = await begin();
    const what = switches ? "held" : "held, without another AI";
    await page.evaluate((on) => window.who.switches(on), switches);
    await tell(page, "out", soon(7200));
    await page.locator("#draft").fill(WORDS);
    check(what + ": before Send there is no Send anyway", !await shows(page, "#goes-other"));
    await page.locator("#send").click();
    await page.waitForTimeout(200);
    check(what + ": nothing goes, the words stay, and it says until when", !await sentNow(page) && await page.locator("#draft").inputValue() === WORDS && holding.test(await line(page)), [await sentNow(page), await line(page)]);
    check(what + ": the presses beside it", await page.locator("#goes-other").innerText() === "Send anyway" && await shows(page, "#goes-undo") === switches && (!switches || await page.locator("#goes-undo").innerText() === "Let Codex go on"));
    await shot(page, switches ? "21-held" : "22-held-without-switch");
    await laid(page, what);
    await fits(page, what);
    await page.locator("#send").click();
    await page.locator("#draft").press("End");
    await page.locator("#draft").press("Enter");
    check(what + ": neither Send again nor Enter is the second press", !await sentNow(page) && holding.test(await line(page)), [await sentNow(page), await line(page)]);
    await page.locator("#goes-other").click();
    await page.waitForTimeout(300);
    check(what + ": Send anyway sends it, once, and the box is empty", await sentNow(page) === 1 && !await page.locator("#draft").inputValue(), [await sentNow(page), await page.locator("#draft").inputValue()]);
    await page.locator("#draft").fill("And the hinges.");
    await page.locator("#send").click();
    await page.waitForTimeout(300);
    check(what + ": the next message goes at the first press", await sentNow(page) === 2, await sentNow(page));
    await end(page);
  }
  // The time passes with the page open; a refusal without a time holds nothing.
  page = await begin();
  await tell(page, "out", soon(5));
  await page.locator("#draft").fill(WORDS);
  await page.locator("#send").click();
  await page.waitForTimeout(200);
  check("the time passes: held until then", !await sentNow(page) && holding.test(await line(page)), await line(page));
  await page.waitForTimeout(6000);
  check("the time passes: the line goes by itself, and the words stay", !await line(page) && !await shows(page, "#goes-other") && await page.locator("#draft").inputValue() === WORDS, await line(page));
  await page.locator("#send").click();
  await page.waitForTimeout(300);
  check("the time passes: Send is Send again", await sentNow(page) === 1, await sentNow(page));
  await tell(page, "out", 0);
  await page.locator("#draft").fill("And the hinges.");
  await page.locator("#send").click();
  await page.waitForTimeout(300);
  check("nobody said until when: nothing is held", await sentNow(page) === 2, await sentNow(page));
  await end(page);

  // 7. A message waits in Codex's part while Claude has the chat again: Take back goes to Codex's part, not to the newest.
  page = await begin();
  const later = "Paint the gate white.";
  await tell(page, "waits", later);
  const waiting = page.locator("#lines article").filter({ hasText: later }), foot = waiting.locator(".waits-for");
  await waiting.waitFor({ state: "visible", timeout: 5000 }).catch(() => {});
  check("a message to Codex still waits, and says for what, above what was said to Claude since", /Codex gets this when you open this chat in ChatGPT on Workshop\./.test(await foot.innerText({ timeout: 1000 }).catch(() => "")) &&
    /^Claude/.test(await page.locator("#who-answers").innerText()) && ((t) => t.includes(later) && t.indexOf(later) < t.indexOf("Claude, now the hinges."))(await chat(page)), await chat(page));
  await waiting.scrollIntoViewIfNeeded({ timeout: 2000 }).catch(() => {});
  const stands = await foot.evaluate((f) => { const [w, b, all] = [f.querySelector("span"), f.querySelector("button"), f].map((e) => e.getBoundingClientRect()); return { below: b.top >= w.bottom - 1, left: Math.round(b.left - all.left) }; }).catch(() => null);
  check("Take back stands clear of the sentence: on the phone on a row of its own", !!stands && (size !== "phone" || stands.below && stands.left === 0), stands);
  await shot(page, "18-waits-in-codex");
  await foot.locator(".take-back").click({ timeout: 5000 });
  await page.waitForTimeout(300);
  const taken = await page.evaluate(() => window.who.taken);
  check("Take back asks Codex's part of the chat, once", JSON.stringify(taken) === JSON.stringify([["a2222222-2222-4222-8222-222222222222", "item-1"]]), taken);
  check("it is gone from the chat, and its words are in the box", !(await waiting.count()) && await page.locator("#draft").inputValue() === later, [await chat(page), await page.locator("#draft").inputValue()]);
  check("and it says so", /Taken back\. Its words are in the field\./.test(await page.locator("#status").innerText()), await page.locator("#status").innerText());
  await shot(page, "19-taken-back");
  await end(page);
  await context.close();
}
await browser.close();
fs.rmSync(dir, { recursive: true });
console.log(wrong ? `${wrong} of ${total} wrong` : `all ${total} right`);
process.exit(wrong ? 1 : 0);
