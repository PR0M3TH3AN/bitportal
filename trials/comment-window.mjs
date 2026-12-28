// "Send to an agent" over a world (src/shell/comment-window.ts and choose-session.ts): part of the comments' trial
// (trials/agents-comments.mjs), which makes the account, the relays, the computer and its sessions up.
//
// A comment goes up at a real press on the place in the frame, as a world's own Send does.

/** BitLogin's panel, stood in: it says who asks and what for (its title), and has a yes and a no. */
const PANEL = (portal) => `<!doctype html><meta name="viewport" content="width=device-width"><title>nobody has asked</title><h1>BitLogin, stood in</h1><button id="no">Not now</button> <button id="yes">Allow</button><script>
const say = (word) => parent.postMessage({ bitlogin: "bitlogin-panel", v: 1, ...word }, "${portal}");
addEventListener("message", (e) => {
  if (e.source !== parent || e.data?.bitlogin !== "bitlogin-panel" || (e.data.t !== "hello" && e.data.t !== "show")) return;
  document.title = e.data.mode + " for " + e.data.world;
  if (e.data.t === "hello") say({ t: "ready" });
  say({ t: "size", size: "menu", height: 240 });
});
document.getElementById("no").onclick = () => say({ t: "close" });
document.getElementById("yes").onclick = () => say({ t: "close", allowed: true });
</script>`;
export async function commentWindow({ over, room, made, check, press, until, wait, shot, titles, ids, turns, sheet, PORTAL, contextWith }) {
  const n = (t) => `comment, over the world: ${t}`, { page } = over;
  const place = { site: PORTAL, world: { name: "Your room" }, object: undefined };
  const choice = (p = page) => p.locator(".choose-session dialog.comment-sessions"), shown = (p = page) => choice(p).isVisible().catch(() => false);
  const pick = (title) => choice().locator(".comment-choices button").filter({ hasText: title });
  const close = (p = page) => choice(p).getByRole("button", { name: "Close", exact: true });
  /** The next press on the place sends `c` up; the answer is kept in the frame. */
  const sendByPress = async (c, p = page, frame = room()) => {
    await frame.evaluate((comment) => {
      window.__answer = null;
      const hear = (e) => { if (e.data?.nswp === "comment") (window.__answer = e.data), removeEventListener("message", hear); };
      addEventListener("message", hear);
      addEventListener("pointerdown", () => parent.postMessage({ nswp: "comment", t: "comment", comment }, "*"), { once: true, capture: true });
    }, c);
    const { width, height } = p.viewportSize();
    await p.mouse.click(width / 2, height * 0.4);
    await until(() => frame.evaluate(() => !!window.__answer), 8000);
    return frame.evaluate(() => window.__answer);
  };
  const keysInPlace = () => page.evaluate(() => document.activeElement === document.getElementById("view"));
  // In sight, with nothing squeezed or cut: only a long text of the comment and the exact message scroll in a place of their
  // own, all else with the window; and nothing lies under Close that can't be scrolled out from under it.
  const whole = (p) => choice(p).evaluate((d) => {
    const box = d.getBoundingClientRect(), foot = d.querySelector(".comment-actions").getBoundingClientRect(), rows = [...d.querySelectorAll(".comment-choices button")];
    const inside = (e, low) => { if (!e) return false; const b = e.getBoundingClientRect(); return b.height >= 43 && b.top >= box.top - 1 && b.bottom <= low + 1 && b.left >= box.left - 1 && b.right <= box.right + 1; };
    const cut = [...d.querySelectorAll("*")].filter((e) => e.clientHeight && !e.matches("pre, .comment-body > p") && e.scrollHeight > e.clientHeight + 1 && getComputedStyle(e).overflowY !== "visible").map((e) => e.className || e.tagName);
    // Close stands under the list, or beside the title where the window is low. What scrolls on under it must not show through.
    const top = foot.top < box.top + box.height / 2, low = top ? box.bottom : foot.top, solid = /^rgb\(/.test(getComputedStyle(d.querySelector(".comment-actions")).backgroundColor);
    const apart = rows.every((x) => { const b = x.getBoundingClientRect(); return solid || b.bottom <= foot.top + 1 || b.top >= foot.bottom - 1; });
    const shut = [...d.querySelectorAll(".comment-actions button")].find((b) => b.textContent === "Close"), at = shut.getBoundingClientRect(), root = d.getRootNode();
    const free = [[4, 4], [at.width - 4, 4], [4, at.height - 4], [at.width - 4, at.height - 4], [at.width / 2, at.height / 2]].every(([x, y]) => root.elementFromPoint(at.left + x, at.top + y) === shut);
    const points = /^\d+ points$/m.test(d.innerText);
    const first = inside(rows[0], low), was = d.scrollTop;
    d.scrollTop = d.scrollHeight;
    const end = d.querySelector(".comment-facts")?.getBoundingClientRect(), last = !!end && end.bottom <= low + 1;
    d.scrollTop = was;
    return { box: [box.left, box.top, box.right, box.bottom].map(Math.round), in: box.left >= 0 && box.top >= 0 && box.right <= innerWidth + 1 && box.bottom <= innerHeight + 1, close: inside(shut, box.bottom) && free, apart, points, first, last, cut, wide: d.scrollWidth - d.clientWidth };
  });

  let count = turns().length;
  /** "Sign in" in the window: no first, and then yes. */
  async function signsIn(name, ctx, p, frame) {
    await ctx.route(/\/connect\/panel\//, (route) => route.fulfill({ status: 200, contentType: "text/html", body: PANEL(PORTAL) }));
    await frame().evaluate(() => { window.__told = []; addEventListener("message", (e) => { if (e.data?.nswp === "sign-in") window.__told.push(e.data); }); });
    const step = choice(p).getByRole("button", { name: "Sign in", exact: true }), panel = () => p.frames().find((x) => x.url().includes("/connect/panel/"));
    const up = () => p.locator(".shell-panel:not([data-kept])").isVisible().catch(() => false), says = () => choice(p).innerText().catch(() => "");
    check(n(`${name}: Sign in stands beside Close`), await until(() => step.isEnabled().catch(() => false), 5000), await says());
    await press(step);
    check(n(`${name}: it opens the sign-in, for BitPortal and not for the world, and the window goes`), await until(async () => await up() && !(await shown(p)) && (await panel()?.title()) === `ask for ${PORTAL}`, 15000), await panel()?.title().catch(() => null));
    await shot(p, `window-${name}-asked`);
    await press(panel().locator("#no"));
    check(n(`${name}: not now, and the same comment is back in the window`), await until(async () => !(await up()) && (await says()).includes("Make this door taller.") && (await says()).includes("Sign in to send it."), 10000), await says());
    check(n(`${name}: with the button again`), await until(() => step.isEnabled().catch(() => false), 5000));
    await press(step);
    await until(up, 15000);
    await press(panel().locator("#yes"));
    await wait(300);
    for (const at of [p, frame()]) await at.evaluate(() => dispatchEvent(new Event("trial:login")));
    const mine = choice(p).locator(".comment-choices button").filter({ hasText: titles.cx });
    check(n(`${name}: signed in, the same comment is back, over their sessions`), await until(async () => (await says()).includes("Make this door taller.") && await mine.count() === 1, 40000), await says());
    check(n(`${name}: it is theirs now, and no longer kept in this page alone`), await until(async () => !(await says()).includes("Kept only while") && !(await says()).includes("Sign in"), 10000), await says());
    check(n(`${name}: the world was told nothing of a sign-in`), !(await frame().evaluate(() => window.__told)).length, await frame().evaluate(() => window.__told));
    check(n(`${name}: and nothing went by itself`), turns().length === count, turns().length - count);
    await until(() => mine.isEnabled(), 5000);
    await wait(700);
    await shot(p, `window-${name}-signed-in`);
    const exactly = await choice(p).locator("pre").textContent();
    await press(mine);
    check(n(`${name}: one press sends it there, once, as shown`), await until(() => turns().slice(count).some((c) => c.id === ids.cx && c.prompt === exactly), 30000) && turns().length === count + 1, turns().slice(count).map((c) => [c.id, c.prompt?.slice(0, 80)]));
    check(n(`${name}: it closes, and the place has the keys`), await until(async () => !(await shown(p)) && await p.evaluate(() => document.activeElement === document.getElementById("view")), 20000));
  }
  const first = await sendByPress(made("e1", { ...place, text: "Move this lamp to the left." }));
  check(n("a press on Send there opens it"), await until(() => shown(), 10000), first);
  check(n("the world hears that they choose, and nothing else"), JSON.stringify(first) === JSON.stringify({ nswp: "comment", t: "comment-kept", id: "e1".repeat(12), choose: true }), first);
  check(n("it shows the comment over the sessions"), await until(async () => (await choice().innerText()).includes("Move this lamp to the left.") && await pick(titles.cx).count() === 1, 40000), await choice().innerText().catch(() => ""));
  // A press that soon would be one meant for the world: they can be pressed a moment later.
  check(n("the sessions can be pressed"), await until(() => pick(titles.cx).isEnabled(), 5000));
  for (const [width, height, name] of [[1440, 900, "desk"], [1104, 608, "panel"], [390, 844, "phone"], [320, 568, "small"], [844, 390, "lying"]]) {
    await page.setViewportSize({ width, height });
    await wait(400);
    const at = await whole(page);
    check(n(`whole at ${width} by ${height}, with Close and the first session, nothing cut or lying over another`), at.in && at.close && at.apart && !at.points && at.first && at.last && !at.cut.length && at.wide <= 1, at);
    await shot(page, `window-${name}`);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  await wait(900);
  check(n("nothing goes by opening it"), turns().length === count);
  const exactly = await choice().locator("pre").textContent();
  await press(pick(titles.cx));
  const went = await until(() => turns().slice(count).find((c) => c.prompt === exactly), 30000);
  check(n("one press on a session sends it there, once, as shown"), !!went && went.id === ids.cx && turns().length === count + 1, turns().slice(count).map((c) => [c.id, c.prompt?.slice(0, 80)]));
  check(n("it closes, and the place has the keys"), await until(async () => !(await shown()) && await keysInPlace(), 20000), await page.evaluate(() => document.activeElement?.outerHTML.slice(0, 120)));

  // Two in a row: the next one the moment the window has gone, before the browser's next frame has said so. The first is
  // still on its way, as they shut the window over it.
  const opens = async (id, text, what) => {
    const said = await sendByPress(made(id, { ...place, text }));
    check(n(what), await until(async () => (await choice().innerText().catch(() => "")).includes(text), 10000) && said?.t === "comment-kept" && said.choose === true, said);
  };
  await opens("a7", "The first of two.", "a second one opens it again, right after the first has gone");
  await until(() => pick(titles.cx).isEnabled(), 5000);
  await wait(300);
  const before = turns().length;
  await pick(titles.cx).click();
  await page.keyboard.press("Escape");
  const under = turns().length === before;
  await until(async () => !(await shown()), 5000);
  await opens("a8", "The second of two.", "sent while the one before is still on its way, it opens too");
  check(n("the one before was still on its way"), under, turns().length - before);
  check(n("the one before arrives all the same, once"), await until(() => turns().length === before + 1, 30000), turns().length - before);
  check(n("and then the second can be sent"), await until(() => pick(titles.cx).isEnabled(), 10000));
  await wait(300);
  await press(pick(titles.cx));
  check(n("it goes too, once"), await until(() => turns().length === before + 2, 40000), [turns().length - before, await choice().innerText().catch(() => "no window")]);
  await until(async () => !(await shown()), 10000);
  count = turns().length - 1;

  // Escape is the window's: the menu doesn't come up, or go, with it.
  await opens("e2", "Another one, kept for later.", "a third one opens it as well");
  await wait(900);
  await page.keyboard.press("Enter");
  await page.keyboard.press("Space");
  await wait(400);
  check(n("an Enter or Space meant for the world doesn't close it"), await shown());
  await page.keyboard.press("Escape");
  check(n("Escape closes it"), await until(async () => !(await shown()), 5000));
  await wait(500);
  check(n("and leaves the menu down, with the keys in the place"), !(await sheet()) && await keysInPlace(), [await sheet(), await page.evaluate(() => document.activeElement?.outerHTML.slice(0, 120))]);
  await sendByPress(made("e3", { ...place, text: "And one more." }));
  check(n("and again"), await until(() => shown(), 10000));
  await wait(900);
  await press(close());
  await until(async () => !(await shown()), 5000);
  const third = await sendByPress(made("e4", { ...place, text: "One too many." }));
  await wait(2000);
  check(n("closed twice without sending, it stays away, and the comment is kept"), !(await shown()) && third?.t === "comment-kept" && !("choose" in third), third);
  check(n("nothing was sent by closing"), turns().length === count + 1, turns().length - count);

  // A guest, somebody who isn't signed in at all, and a headset's own flat browser.
  const { "bitportal:signed-in": _, ...known } = over.seed;
  for (const [name, seed, viewport, ua] of [["guest", { ...known, "trial:guest": "true", "trial:late": "true" }, { width: 1440, height: 900 }], ["nobody", { ...known, "trial:out": "true", "trial:late": "true" }, { width: 390, height: 844 }], ["headset", null, { width: 1280, height: 720 }, "Mozilla/5.0 (X11; Linux x86_64; Quest 3) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/43.0 Chrome/146.0 VR Safari/537.36"]]) {
    const ctx = await contextWith({ ...(seed ?? over.seed), "bitportal:fps": "0" }, viewport), p = await ctx.newPage(), threw = [];
    p.on("pageerror", (e) => threw.push(String(e).slice(0, 200)));
    if (ua) await ctx.addInitScript((agent) => Object.defineProperty(navigator, "userAgent", { get: () => agent }), ua);
    await p.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60000 });
    const frame = () => p.frames().find((x) => x.url().includes("/walk/"));
    await until(() => frame()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
    // What the room shows a newcomer first is the room's: put away as they would.
    await wait(1500);
    for (const f of [p, frame()]) for (const word of [/^Got it$/, /^Go on$/, /^Not now$/]) await f.getByRole("button", { name: word }).first().click({ timeout: 700 }).catch(() => {});
    count = turns().length;
    const answer = await sendByPress(made(name === "guest" ? "f1" : name === "nobody" ? "f2" : "f3", { ...place, text: "Make this door taller." }), p, frame());
    check(n(`${name}: it opens, and the world hears the same`), await until(() => shown(p), 10000) && answer?.choose === true, answer);
    if (name !== "headset") check(n(`${name}: it says that signing in is what is missing`), await until(async () => (await choice(p).innerText()).includes("Sign in to send it."), 5000), await choice(p).innerText().catch(() => ""));
    else check(n("headset: it is drawn larger"), await choice(p).evaluate((d) => d.getRootNode().querySelector("#threads").classList.contains("large")), null);
    await wait(700);
    const at = await whole(p);
    check(n(`${name}: whole, with Close, nothing cut or lying over another`), at.in && at.close && at.apart && !at.points && at.last && !at.cut.length && at.wide <= 1, at);
    await shot(p, `window-${name}`);
    if (name !== "headset") await signsIn(name, ctx, p, frame);
    check(n(`${name}: no error, and nothing refused`), !threw.length && !(await p.evaluate(() => window.__refused)).length, [threw, await p.evaluate(() => window.__refused)]);
    await ctx.close();
  }
}
