// Unsent words, the thread in front and the reading place are one thing on a device: the Agents page and the menu over a
// world show the same ones (src/agents/drafts.ts).
import path from "node:path";

/** The page and the room under the shell, two tabs of one browser, signed in and kept. `turns`: what the computer was asked. */
export async function sameWords({ contextWith, check, press, until, wait, PORTAL, seed, title, other, turns }) {
  const ctx = await contextWith({ ...seed, "trial:kept": "true", "bitportal:fps": "0" }, { width: 1440, height: 900 });
  const n = (t) => `same words: ${t}`, wrong = [];
  const rowOf = (chat, title) => chat.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({ hasText: title }).first();
  const titled = (chat, title, ms) => until(async () => (await chat.locator("#title").innerText()).includes(title.slice(0, 20)) && await chat.locator("#draft").isVisible(), ms);
  const openThread = async (chat, name = title) => {
    for (let i = 0; i < 4; i++) {
      await rowOf(chat, name).waitFor({ timeout: 20000 }).catch(() => {});
      await wait(700);
      await press(rowOf(chat, name));
      if (await titled(chat, name, 5000)) return true;
    }
    return false;
  };
  const watch = (page) => page.on("pageerror", (e) => wrong.push(String(e).slice(0, 200)));
  /** `pick`: they press the thread themselves. Without it, what opens by itself is what is looked at. */
  const openPage = async (pick = true, size) => {
    const page = await ctx.newPage(), chat = page.locator("#threads");
    watch(page);
    if (size) await page.setViewportSize(size);
    await page.goto(PORTAL + "/agents/");
    return { page, chat, draft: chat.locator("#draft"), ok: !pick || await openThread(chat) };
  };
  const openMenu = async (pick = true) => {
    const page = await ctx.newPage(), hud = page.locator(".shell-menu"), chat = hud.locator(".agent-workspace #threads");
    watch(page);
    await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60000 });
    await until(() => page.frames().find((f) => f !== page.mainFrame() && f.url().includes("/walk/"))?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
    const tabNow = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
    await press(hud.getByRole("button", { name: /^Menu/ }));
    if (!/^BitAgents/.test(await tabNow())) await press(hud.locator('[role="tab"][aria-selected="true"]:visible'));
    for (let i = 0; i < 30 && !/^BitAgents/.test(await tabNow()); i++) { await page.keyboard.press("ArrowRight"); await wait(400); }
    await until(() => chat.isVisible(), 40000);
    return { page, chat, draft: chat.locator("#draft"), ok: !pick || await openThread(chat) };
  };
  const has = (place, words) => until(async () => await place.draft.inputValue() === words, 10000);
  const now = async (...places) => Promise.all(places.map((p) => p.draft.inputValue().catch(() => null)));
  try {
    const page = await openPage();
    await page.draft.fill("Begun on the page");
    await wait(1500);
    const menu = await openMenu();
    check(n("begun on the page, they are in the menu over a world"), page.ok && menu.ok && !!(await has(menu, "Begun on the page")), [page.ok, menu.ok, await now(page, menu)]);
    await menu.draft.fill("Begun on the page, gone on in the menu");
    check(n("gone on in the menu, the open page shows it by itself"), !!(await has(page, "Begun on the page, gone on in the menu")), await now(page, menu));
    if (process.env.SHOTS) await menu.page.screenshot({ path: path.join(process.env.SHOTS, "same-words-menu.png") });
    // A door may take the page away at any time.
    await menu.draft.fill("The last of it, just before a door");
    await wait(900);
    await menu.page.close();
    check(n("written just before the world is left, they are not lost"), !!(await has(page, "The last of it, just before a door")), await now(page));
    const again = await openMenu();
    check(n("and are there in the next world"), again.ok && !!(await has(again, "The last of it, just before a door")), await now(page, again));
    const before = turns().length;
    await until(() => again.chat.locator("#send").isEnabled(), 10000);
    await press(again.chat.locator("#send"));
    const sent = await until(() => turns().length > before, 15000);
    check(n("sent from the menu, they are gone from the page too"), !!sent && !!(await has(page, "")), [turns().length - before, await now(page, again)]);
    await page.page.close();
    const last = await openPage();
    await wait(3000);
    check(n("and don't come back to be sent twice"), last.ok && await last.draft.inputValue() === "" && turns().length === before + 1, [turns().length - before, await now(last)]);
    // The thread in front, and where they were reading it.
    /** The message at the top of what they see, and whether that is the end of the thread. */
    const reading = (place) => place.chat.locator("#record").evaluate((r) => {
      const top = r.getBoundingClientRect().top + 1, row = [...r.querySelectorAll("#lines > article")].find((a) => a.getBoundingClientRect().bottom > top);
      const words = row?.cloneNode(true);
      words?.querySelectorAll("time,button,small").forEach((e) => e.remove());
      return { top: words?.textContent.replace(/\s+/g, " ").trim().slice(0, 80) ?? "", end: r.scrollHeight - r.scrollTop - r.clientHeight < 3 };
    }).catch(() => null);
    const box = await last.chat.locator("#record").boundingBox();
    await last.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await last.page.mouse.wheel(0, -420);
    await wait(2500);
    const read = await reading(last);
    check(n("a thread can be read somewhere before its end"), !!read && !read.end && !!read.top, read);
    const world = await openMenu(false);
    const same = await titled(world.chat, title, 20000) && await until(async () => { const r = await reading(world); return r && !r.end && r.top === read.top; }, 15000);
    check(n("the thread in front opens by itself in the menu over a world, at the message they were reading"), !!same, [await world.chat.locator("#title").innerText(), read, await reading(world)]);
    if (process.env.SHOTS) await world.page.screenshot({ path: path.join(process.env.SHOTS, "same-place-menu.png") });
    const moved = await openThread(world.chat, other);
    await wait(2500);
    check(n("another thread chosen there doesn't move the open page"), moved && !!(await titled(last.chat, title, 1000)) && (await reading(last)).top === read.top, [moved, await reading(last)]);
    await world.page.close();
    const next = await openPage(false);
    check(n("a page opened next has the thread last in front"), !!(await titled(next.chat, other, 20000)), await next.chat.locator("#title").innerText());
    await next.page.close();
    // On a phone: straight into the thread, and into the list where they had gone back to it.
    const phone = { width: 390, height: 844 }, hand = await openPage(false, phone);
    check(n("on a phone it opens on the thread itself"), !!(await titled(hand.chat, other, 20000)) && await hand.chat.evaluate((c) => c.classList.contains("expanded")));
    if (process.env.SHOTS) await hand.page.screenshot({ path: path.join(process.env.SHOTS, "same-place-phone.png") });
    await press(hand.chat.locator("#toggle"));
    await until(() => rowOf(hand.chat, other).isVisible(), 5000);
    await wait(2500);
    await hand.page.close();
    const list = await openPage(false, phone);
    await rowOf(list.chat, other).waitFor({ timeout: 20000 }).catch(() => {});
    await wait(3000);
    check(n("and on the list where they had gone back to it"), await rowOf(list.chat, other).isVisible() && !(await list.chat.evaluate((c) => c.classList.contains("expanded"))));
    check(n("no page errors"), wrong.length === 0, wrong);
  } finally { await ctx.close(); }
}
