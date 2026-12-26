// Unsent words are one thing on a device: the Agents page and the menu over a world show the same ones (src/agents/drafts.ts).
import path from "node:path";

/** The page and the room under the shell, two tabs of one browser, signed in and kept. `turns`: what the computer was asked. */
export async function sameWords({ contextWith, check, press, until, wait, PORTAL, seed, title, turns }) {
  const ctx = await contextWith({ ...seed, "trial:kept": "true", "bitportal:fps": "0" }, { width: 1440, height: 900 });
  const n = (t) => `same words: ${t}`, wrong = [];
  const rowOf = (chat) => chat.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({ hasText: title }).first();
  const openThread = async (chat) => {
    for (let i = 0; i < 4; i++) {
      await rowOf(chat).waitFor({ timeout: 20000 }).catch(() => {});
      await wait(700);
      await press(rowOf(chat));
      if (await until(async () => (await chat.locator("#title").innerText()).includes(title.slice(0, 20)) && await chat.locator("#draft").isVisible(), 5000)) return true;
    }
    return false;
  };
  const watch = (page) => page.on("pageerror", (e) => wrong.push(String(e).slice(0, 200)));
  const openPage = async () => {
    const page = await ctx.newPage(), chat = page.locator("#threads");
    watch(page);
    await page.goto(PORTAL + "/agents/");
    return { page, chat, draft: chat.locator("#draft"), ok: await openThread(chat) };
  };
  const openMenu = async () => {
    const page = await ctx.newPage(), hud = page.locator(".shell-menu"), chat = hud.locator(".agent-workspace #threads");
    watch(page);
    await page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60000 });
    await until(() => page.frames().find((f) => f !== page.mainFrame() && f.url().includes("/walk/"))?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
    const tabNow = () => hud.locator('[role="tab"][aria-selected="true"]:visible').first().innerText({ timeout: 1500 }).then((t) => t.trim()).catch(() => "");
    await press(hud.getByRole("button", { name: /^Menu/ }));
    if (!/^BitAgents/.test(await tabNow())) await press(hud.locator('[role="tab"][aria-selected="true"]:visible'));
    for (let i = 0; i < 30 && !/^BitAgents/.test(await tabNow()); i++) { await page.keyboard.press("ArrowRight"); await wait(400); }
    await until(() => chat.isVisible(), 40000);
    return { page, chat, draft: chat.locator("#draft"), ok: await openThread(chat) };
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
    check(n("no page errors"), wrong.length === 0, wrong);
  } finally { await ctx.close(); }
}
