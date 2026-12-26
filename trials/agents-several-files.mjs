// Up to ten files in one message (nswp-agents D406), in the thread the Claude app holds, whose inbox is open.
import fs from "node:fs";

/** `page` is signed in with that thread open and BitLogin's yes held; `inbox(verb)` runs the session's own inbox command. */
export async function severalFiles({ page, hud, row, press, until, check, shot, inbox }) {
  const n = (t) => `several files: ${t}`, outgoing = hud.locator("#outgoing"), rows = outgoing.locator("li"), said = () => outgoing.innerText();
  const picture = async (hue) => Buffer.from(await page.evaluate((h) => {
    const canvas = Object.assign(document.createElement("canvas"), { width: 640, height: 400 }), g = canvas.getContext("2d");
    for (let i = 0; i < 8; i++) (g.fillStyle = `hsl(${h} 70% ${20 + i * 8}%)`), g.fillRect(i * 80, 0, 81, 400);
    return canvas.toDataURL("image/png").split(",")[1];
  }, hue), "base64");
  const pictures = [];
  for (let i = 0; i < 12; i++) pictures.push({ name: `view ${i + 1}.png`, mimeType: "image/png", buffer: await picture(i * 30) });
  const clip = { name: "said.mp3", mimeType: "audio/mpeg", buffer: Buffer.from("not really a clip") };
  const choose = async (files) => {
    const chooser = page.waitForEvent("filechooser", { timeout: 15000 });
    await press(hud.locator("#attach"));
    const c = await chooser;
    const many = c.isMultiple();
    await c.setFiles(files);
    return many;
  };
  // Beside the button, or not there at all: never cut off.
  const room = () => hud.locator("#attach-room").evaluate((e) => {
    const box = e.getBoundingClientRect(), t = e.firstElementChild, b = t.getBoundingClientRect();
    return { words: t.textContent, whole: b.top < box.bottom - 2 && b.right <= box.right + 1, gone: b.top >= box.bottom - 2 };
  });
  const names = () => rows.locator("a").allInnerTexts();
  const drawn = () => rows.locator("img").evaluateAll((all) => all.filter((i) => i.complete && i.naturalWidth > 0 && i.getBoundingClientRect().width > 40).length);
  await until(() => hud.locator("#attach").isEnabled(), 15000);
  check(n("the attach button says how many, for a pointer and for a screen reader"), await until(async () => /up to 10 files/i.test(await hud.locator("#attach").getAttribute("aria-label")) && /up to 10 files/i.test(await hud.locator("#attach").getAttribute("title")), 5000));
  await page.setViewportSize({ width: 1104, height: 608 });
  check(n("in BitBrowser's panel the words stand beside the button, whole"), await until(async () => { const r = await room(); return r.words === "Up to 10 files" && r.whole; }, 5000), await room());
  const opening = page.waitForEvent("filechooser", { timeout: 15000 });
  await press(hud.locator("#attach"));
  await opening;
  check(n("and a line says so as the picker opens"), await until(async () => (await hud.locator("#status").innerText()).includes("Choose up to 10 files."), 5000), await hud.locator("#status").innerText());
  await shot("several-choose.png");
  check(n("the picker takes several at once"), await choose([...pictures.slice(0, 4), clip]));
  check(n("five chosen together stand there, each picture drawn"), await until(async () => /5 files ready/.test(await said()) && await rows.count() === 5 && await drawn() === 4, 20000), [await said(), await drawn()]);
  await hud.locator("#draft").fill("Which of these is best?");
  for (const [width, height, name] of [[1104, 608, "panel"], [390, 844, "phone"], [320, 568, "small"], [480, 760, "middle"]]) {
    await page.setViewportSize({ width, height });
    const at = await until(async () => {
      const b = await hud.locator("#send").boundingBox(), o = await outgoing.evaluate((e) => [e.scrollWidth - e.clientWidth, e.getBoundingClientRect().right - innerWidth]);
      return !!b && b.y >= 0 && b.y + b.height <= height && b.x + b.width <= width && o[0] <= 1 && o[1] <= 0;
    }, 5000);
    check(n(`Send is whole and nothing runs off the side at ${width} by ${height}`), at, [await hud.locator("#send").boundingBox(), await outgoing.boundingBox()]);
    const r = await room();
    check(n(`how many are there stands whole or not at all at ${width} by ${height}`), r.words === "5 of 10 files" && (r.whole || r.gone) && (name !== "panel" || r.whole), r);
    const under = await rows.evaluateAll((all) => {
      const box = document.querySelector("#outgoing").getBoundingClientRect(), first = all[0].getBoundingClientRect().top;
      document.querySelector("#outgoing").scrollTop = 0;
      return all.filter((li) => Math.abs(li.getBoundingClientRect().top - first) < 4).map((li) => {
        const b = li.querySelector("button"), r = document.createRange();
        r.selectNodeContents(b);
        const words = r.getBoundingClientRect(), x = words.x + words.width / 2;
        return { seen: words.height > 0 && words.bottom <= box.bottom && document.elementFromPoint(x, words.y + words.height / 2) === b, high: b.getBoundingClientRect().height };
      });
    });
    check(n(`Remove is in sight under each file of the first row, and high enough to press, at ${width} by ${height}`), under.length >= 2 && under.every((u) => u.seen && u.high >= 43), under);
    await shot(`several-ready-${name}.png`);
  }
  await press(rows.nth(1).locator("button"));
  check(n("one is taken out, the others stay in their order"), await until(async () => (await names()).join() === "view 1.png,view 3.png,view 4.png,said.mp3", 5000), await names());
  await choose(pictures.slice(4, 12));
  check(n("more are added to them, ten at most, and it says how many weren't"), await until(async () => await rows.count() === 10 && /10 files ready/.test(await said()) && /takes 10 files\. 2 weren’t added/.test(await said()), 20000), await said());
  await page.setViewportSize({ width: 1104, height: 608 });
  check(n("in BitBrowser's panel it is seen without scrolling that some weren't added"), await until(async () => outgoing.evaluate((e) => {
    const line = [...e.querySelectorAll("*")].find((x) => !x.children.length && /weren’t added/.test(x.textContent)), b = line?.getBoundingClientRect(), box = e.getBoundingClientRect();
    return !!b && b.top >= box.top - 1 && b.bottom <= box.bottom + 1;
  }), 5000), await said());
  await shot("several-ten.png");
  const before = Number(inbox("count").trim());
  await press(hud.locator("#send"));
  check(n("they go as one message"), await until(() => Number(inbox("count").trim()) === before + 1, 60000), [inbox("count").trim(), await hud.locator("#status").innerText()]);
  const words = inbox("read"), files = [...words.matchAll(/^Private attachment [0-9a-f]{64} \(([^,]+), expires [^)]+\) (.+)$/gm)].map((m) => ({ mime: m[1], file: m[2] }));
  const sent = [0, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => pictures[i].buffer);
  sent.splice(3, 0, clip.buffer);
  check(n("the computer has all ten, whole and in order, under the words"), words.includes("Which of these is best?") && files.length === 10 && files.every((f, i) => fs.readFileSync(f.file).equals(sent[i])), files.map((f) => f.mime));
  const mine = hud.locator("#lines article").filter({ hasText: "Which of these is best?" });
  const clean = async () => !/agent-transfers|Private attachment|bitagentsFile/.test(await hud.locator("#lines").innerText());
  check(n("the chat shows them once, in one message, with no path"), await until(async () => await mine.count() === 1 && await mine.locator(".file-card").count() === 1 && await mine.locator("li").count() === 10 && await clean(), 15000), await mine.allInnerTexts());
  check(n("nothing is left beside the next message"), !(await outgoing.isVisible()) && await hud.locator("#draft").inputValue() === "");
  await mine.first().scrollIntoViewIfNeeded().catch(() => {});
  await shot("several-sent.png");
  // As on another device: only their computer has them. The page went right after the message did.
  await page.reload();
  await press(row);
  check(n("the words that were sent aren't in the box again"), await until(() => hud.locator("#draft").isEnabled(), 15000) && !(await until(async () => await hud.locator("#draft").inputValue() !== "", 4000)), await hud.locator("#draft").inputValue());
  check(n("after a reload all nine pictures stand in the message, and the clip has its card"), await until(async () => await mine.count() === 1 && await mine.locator(".own-pictures img").evaluateAll((all) => all.filter((i) => i.complete && i.naturalWidth > 0).length) === 9 &&
    await mine.locator(".file-card").count() === 1 && /Audio attachment/.test(await mine.locator(".file-card").innerText()) && await clean(), 60000), await mine.allInnerTexts());
  await mine.first().scrollIntoViewIfNeeded().catch(() => {});
  await shot("several-own.png");
  await page.setViewportSize({ width: 480, height: 760 });
}
