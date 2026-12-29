// A comment made in a world, waiting on its card above the message box and sent from there by a press: on the page, in the
// menu over a world, and what a second device sees of it. The account, the comments and the relays are made up; every
// relay but the computer's is a small one in this process, so nothing here reaches the internet.
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";

const ROOT = path.join(import.meta.dirname, "..");
const INBOX = "wss://inbox.comments.test";

/**
 * A relay in memory: keeps what is published, answers by kind, author, tag and time, and tells who still listens. Their
 * inbox hands over private messages as BitRelay does: only to somebody signed in, and to nobody while `refuse` is on.
 */
function memoryRelay() {
  const events = [], open = new Set();
  const fits = (f, e) => (!f.kinds || f.kinds.includes(e.kind)) && (!f.authors || f.authors.includes(e.pubkey)) && (!f.ids || f.ids.includes(e.id)) && (!f.since || e.created_at >= f.since) &&
    Object.entries(f).every(([k, v]) => k[0] !== "#" || e.tags.some((t) => t[0] === k[1] && v.includes(t[1])));
  const add = (e) => { events.push(e); for (const s of open) if (s.filters.some((f) => fits(f, e))) s.ws.send(JSON.stringify(["EVENT", s.sub, e])); };
  const here = { events, add, refuse: false, asked: 0, serve };
  function serve(ws) {
    const shut = ws.url().startsWith(INBOX), challenge = `trial-${Math.random()}`;
    let signed = false;
    ws.onMessage((raw) => {
      let m;
      try { m = JSON.parse(String(raw)); } catch { return; }
      if (m[0] === "EVENT") add(m[1]), ws.send(JSON.stringify(["OK", m[1].id, true, ""]));
      if (m[0] === "CLOSE") for (const s of open) if (s.ws === ws && s.sub === m[1]) open.delete(s);
      if (m[0] === "AUTH") {
        const e = m[1], tag = (k) => e?.tags?.find((t) => t[0] === k)?.[1];
        signed = !here.refuse && e?.kind === 22242 && tag("challenge") === challenge && new URL(tag("relay")).host === new URL(INBOX).host;
        ws.send(JSON.stringify(["OK", e?.id ?? "", signed, signed ? "" : "restricted: not signed in"]));
      }
      if (m[0] !== "REQ") return;
      if (shut && !signed && m.slice(2).some((f) => f.kinds?.includes(1059))) {
        here.asked++;
        ws.send(JSON.stringify(["AUTH", challenge]));
        return ws.send(JSON.stringify(["CLOSED", m[1], "auth-required: sign in to read private messages"]));
      }
      const filters = m.slice(2);
      for (const e of [...events].sort((a, b) => b.created_at - a.created_at).slice(0, 200)) if (filters.some((f) => fits(f, e))) ws.send(JSON.stringify(["EVENT", m[1], e]));
      ws.send(JSON.stringify(["EOSE", m[1]]));
      open.add({ ws, sub: m[1], filters });
    });
    ws.onClose(() => { for (const s of open) if (s.ws === ws) open.delete(s); });
  }
  return here;
}

/** The sheet put away again, as they would. */
async function putAway(page, menu) {
  await menu.getByRole("button", { name: "Close", exact: true }).first().click({ timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(600);
}

export async function comments({ contextWith, check, press, until, wait, core, PORTAL, RELAY, OWNER_KEY, seed, titles, ids, turns, calls, goAgents }) {
  const out = path.join(process.env.TMPDIR ?? "/tmp", `spatial-comment-${process.pid}.mjs`);
  await build({ entryPoints: [path.join(ROOT, "src/shared/spatial-comment.ts")], bundle: true, format: "esm", platform: "neutral", outfile: out, alias: { "@nswp/core": path.join(ROOT, "vendor/nswp/nswp-core.js") }, logLevel: "error" });
  const form = await import(out);
  fs.rmSync(out);
  const n = (t) => `comment: ${t}`, OWNER = core.getPublicKey(OWNER_KEY), nowS = () => Math.floor(Date.now() / 1000);
  const relay = memoryRelay();
  relay.add(core.finalizeEvent({ kind: 10050, created_at: nowS() - 100, tags: [["relay", INBOX]], content: "" }, OWNER_KEY));
  const f = 1 / Math.tan(Math.PI / 6);
  const arch = (count, lift = 0) => Array.from({ length: count }, (_, i) => { const t = Math.PI * i / (count - 1); return [Math.round(-900 * Math.cos(t)), Math.round(900 + lift + 900 * Math.sin(t)), -3000]; });
  const made = (id, change = {}) => {
    const marks = change.marks ?? [{ mode: "surface", pointsMm: arch(24) }, { mode: "surface", pointsMm: [[-900, 900, -3000], [-900, 0, -3000]] }, { mode: "surface", pointsMm: [[900, 900, -3000], [900, 0, -3000]] }];
    return { type: "spatial-comment", version: 1, id: id.repeat(24 / id.length), created: nowS() - 60, site: "https://bellwater.example", frame: "world-mm-y-up",
      world: { name: "Bellwater", id: "bellwater-quay", address: `37300:${"ab".repeat(32)}:bellwater`, revision: "8d1f20c" }, object: { name: "West arch", id: "arch-west" },
      view: { positionMm: [0, 1200, 600], xyzw: [0, 0, 0, 1], projection: [f / 1.6, 0, 0, 0, 0, f, 0, 0, 0, 0, -1, -1, 0, 0, -0.2, 0], scale: 1, xr: false },
      color: "#ffbb32", weight: 2, text: "Make this arch wider, so that two people fit through beside each other.", ...change, marks, anchorMm: marks[0].pointsMm[0] };
  };
  /** As the kit sends one from a world: sealed by the person to the comments' address, only their own copy published. */
  const fromWorld = async (c) => {
    for (const text of await form.commentParts(c)) {
      const sealed = core.sealMessage({ secretKey: OWNER_KEY, to: form.COMMENTS_ADDRESS, text, now: nowS() }), once = crypto.getRandomValues(new Uint8Array(32));
      relay.add(core.finalizeEvent({ kind: 1059, created_at: nowS() - 3600, tags: [["p", OWNER], ["L", form.COMMENTS_LABEL], ["expiration", String(nowS() + 7 * 86400)]],
        content: core.nip44Encrypt(JSON.stringify(sealed.seals[1]), core.getConversationKey(once, OWNER)) }, once));
    }
  };
  const device = async (viewport, more = {}) => {
    const ctx = await contextWith({ ...seed, ...more }, viewport);
    await ctx.routeWebSocket((u) => !String(u).startsWith(RELAY), (ws) => relay.serve(ws));
    const page = await ctx.newPage(), threw = [];
    page.on("pageerror", (e) => threw.push(String(e).slice(0, 200)));
    return { ctx, page, threw };
  };
  const shot = async (page, name) => { if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, `comment-${name}.png`) }); };
  const openThread = async (hud, title) => {
    const row = hud.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({ hasText: title }).first();
    await row.waitFor({ timeout: 40000 });
    await press(row);
    await until(async () => await hud.locator("#lines article").count() > 0, 15000);
  };

  // ---- On BitAgents' own page.
  await fromWorld(made("a1"));
  const { ctx, page, threw } = await device({ width: 1104, height: 608 });
  await page.goto(PORTAL + "/agents/");
  const hud = page.locator("#threads"), card = hud.locator(".comment-card"), sendHere = card.getByRole("button", { name: "Send here" });
  const words = () => card.innerText().catch(() => "");
  check(n("one from the inbox stands on its card, with no chat open"), await until(() => card.isVisible(), 40000), await words());
  const line = hud.locator(".comments-waiting"), choice = hud.locator("dialog.comment-sessions"), pick = (d, title) => d.locator(".comment-choices button").filter({ hasText: title });
  check(n("and one line over the list of threads says that it waits"), await until(async () => (await line.innerText()) === "1 comment waiting", 5000), await line.innerText().catch(() => null));
  check(n("their relay asked for a sign-in before it handed it over"), relay.asked > 0, relay.asked);
  await shot(page, "no-chat-open");
  const before = turns().length;
  await openThread(hud, titles.saved);
  await hud.locator("#draft").fill("Half a thought of mine");
  check(n("it says what the world is only by its own word, and where it would go"), /Comment that says it is from https:\/\/bellwater\.example · Bellwater/.test(await words()) && (await words()).includes(`To: ${titles.saved}`), await words());
  check(n("nothing in it is a link"), await card.locator("a").count() === 0);
  for (const [width, height, name] of [[1104, 608, "panel"], [390, 844, "phone"], [320, 568, "small"], [600, 800, "middle"]]) {
    await page.setViewportSize({ width, height });
    await wait(400);
    const at = await page.evaluate(() => {
      const root = document.querySelector("#threads").shadowRoot ?? document, whole = (e) => {
        if (!e) return null;
        const b = e.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2, hit = root.elementFromPoint(x, y);
        return { ok: b.width > 0 && b.top >= 0 && b.left >= 0 && b.right <= innerWidth + 1 && b.bottom <= innerHeight + 1 && (hit === e || e.contains(hit)), box: [b.left, b.top, b.right, b.bottom].map(Math.round) };
      };
      const c = root.querySelector(".comment-card"), buttons = [...c.querySelectorAll(".comment-actions button")].filter((b) => !b.hidden);
      return { buttons: buttons.map((b) => [b.textContent, whole(b)]), to: whole(c.querySelector(".comment-to")), send: whole(root.querySelector("#send")), draft: whole(root.querySelector("#draft")), wide: c.scrollWidth - c.clientWidth, lines: root.querySelector("#record").getBoundingClientRect().height, body: c.querySelector(".comment-body").getBoundingClientRect().height };
    });
    check(n(`its buttons and the message box are whole at ${width} by ${height}`), at.buttons.length === 3 && at.to?.ok && at.buttons.every(([, b]) => b?.ok) && (at.send?.ok || name === "small") && at.draft?.ok && at.wide <= 1, at);
    check(n(`the chat still has room to be read at ${width} by ${height}`), at.lines >= 80, at);
    await shot(page, `card-${name}`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await press(card.locator("summary"));
  const exact = await card.locator("pre").textContent();
  const inSight = await card.locator("pre").evaluate((p) => { const b = p.getBoundingClientRect(), box = p.closest(".comment-body").getBoundingClientRect(); return Math.min(b.bottom, box.bottom) - Math.max(b.top, box.top); });
  check(n("opened, the message itself is in sight"), inSight >= 100, inSight);
  await shot(page, "exactly-phone");
  await press(card.locator("summary"));
  // Writing on a phone: the card gives way, and one press brings it back. A focus the page gives by itself doesn't.
  for (const [width, height, name] of [[320, 568, "small"], [390, 844, "phone"]]) {
    await page.setViewportSize({ width, height });
    await hud.locator("#draft").evaluate((d) => (d.blur(), d.focus()));
    await wait(200);
    const stays = await sendHere.isVisible();
    await press(hud.locator("#draft"));
    const folded = await until(async () => (await words()).trim() === "1 comment waiting", 3000), send = await hud.locator("#send").boundingBox();
    check(n(`writing at ${width} by ${height}, it waits behind one line and Send is in sight`), stays && folded && send.y + send.height <= height, [stays, await words(), send]);
    await shot(page, `writing-${name}`);
    await press(card.getByRole("button", { name: "1 comment waiting" }));
    check(n(`and one press brings it back at ${width} by ${height}`), await until(() => sendHere.isVisible(), 3000), await words());
  }
  await page.setViewportSize({ width: 1104, height: 608 });
  let chosen = false;
  if (await hud.locator("#attach").isEnabled().catch(() => false)) {
    const chooser = page.waitForEvent("filechooser", { timeout: 8000 }).catch(() => null);
    await press(hud.locator("#attach"));
    const c = await chooser;
    if (c) await c.setFiles([{ name: "plan.png", mimeType: "image/png", buffer: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=", "base64") }]), (chosen = await until(async () => /plan\.png/.test(await hud.locator("#outgoing").innerText()), 8000));
  }
  check(n("a file is chosen beside it"), chosen, await hud.locator("#outgoing").innerText().catch(() => null));
  check(n("with a file chosen too there is no room for both in the panel: the card gives way, and Send is in sight"), await until(async () => { const b = await hud.locator("#send").boundingBox(); return (await words()).trim() === "1 comment waiting" && b.y + b.height <= 608; }, 5000), [await words(), await hud.locator("#send").boundingBox()]);
  await shot(page, "file-panel");
  await press(card.getByRole("button", { name: "1 comment waiting" }));
  check(n("one press brings it back"), await until(() => sendHere.isVisible(), 3000), await words());
  await wait(700);
  check(n("nothing has gone to an agent before the press"), turns().length === before && !relay.events.some((e) => e.kind === 30078 && e.tags.some((t) => t[1] === "bitportal/agents-comments")), turns().slice(before));
  await press(sendHere);
  const went = await until(() => turns().slice(before).find((c) => c.prompt?.startsWith("Spatial comment ")), 30000);
  check(n("the press sends exactly what the card showed, once"), went?.prompt === exact && turns().length === before + 1, { sent: went?.prompt?.slice(0, 300), shown: exact?.slice(0, 300), turns: turns().length - before });
  check(n("the card says so and goes"), await until(async () => !(await sendHere.isVisible()), 20000), await words());
  await shot(page, "sent");
  check(n("the words typed and the file chosen are as they were"), await hud.locator("#draft").inputValue() === "Half a thought of mine" && (!chosen || /plan\.png/.test(await hud.locator("#outgoing").innerText())), [await hud.locator("#draft").inputValue(), await hud.locator("#outgoing").innerText().catch(() => null)]);
  check(n("in the chat it is drawn, not raw"), await until(() => hud.locator("#lines .sent-comment canvas").first().isVisible(), 20000), await hud.locator("#lines").innerText().then((t) => t.slice(-400)));

  // ---- They choose the session themselves, with another one open: from the line over the list, at every size.
  const had = turns().length;
  await fromWorld(made("e5", { text: "Send this one somewhere else." }));
  check(n("the line is there with a chat open too"), await until(async () => (await line.innerText()) === "1 comment waiting", 40000), await line.innerText().catch(() => null));
  await press(line);
  check(n("it opens the comment over the sessions it can go to"), await until(() => choice.isVisible(), 5000) && (await choice.innerText()).includes("Send this one somewhere else.") && await pick(choice, titles.cx).count() === 1, await choice.innerText().catch(() => ""));
  check(n("and none that takes no message just now: the Claude app holds this one, and its inbox is shut"), await pick(choice, titles.app).count() === 0, await choice.innerText().catch(() => ""));
  const about = await pick(choice, titles.cx).innerText().catch(() => "");
  check(n("each session says its computer and what it is doing"), /laptop · Codex · (working|idle|stopped)/.test(about), about);
  for (const [width, height, name] of [[1104, 608, "panel"], [390, 844, "phone"], [320, 568, "small"], [844, 390, "lying"]]) {
    await page.setViewportSize({ width, height });
    await wait(400);
    // Nothing squeezed or cut: only a long text and the exact message scroll in a place of their own, all else with the
    // window, and nothing lies under Close that can't be scrolled out from under it.
    const at = await choice.evaluate((d) => {
      const box = d.getBoundingClientRect(), foot = d.querySelector(".comment-actions").getBoundingClientRect();
      const inside = (e, low) => { const b = e.getBoundingClientRect(); return b.height >= 43 && b.top >= box.top && b.bottom <= low + 1 && b.left >= box.left && b.right <= box.right + 1; };
      const cut = [...d.querySelectorAll("*")].filter((e) => e.clientHeight && !e.matches("pre, .comment-body > p") && e.scrollHeight > e.clientHeight + 1 && getComputedStyle(e).overflowY !== "visible").map((e) => e.className || e.tagName);
      // Close stands under the list, or beside the title on a phone held sideways.
      const top = foot.top < box.top + box.height / 2, low = top ? box.bottom : foot.top, count = /^\d+ points$/m.test(d.innerText);
      const first = inside(d.querySelector(".comment-choices button"), low), was = d.scrollTop;
      d.scrollTop = d.scrollHeight;
      const last = d.querySelector(".comment-facts").getBoundingClientRect().bottom <= low + 1;
      d.scrollTop = was;
      return { box: [box.left, box.top, box.right, box.bottom].map(Math.round), top, count, first, last, cut, close: inside([...d.querySelectorAll(".comment-actions button")].find((b) => !b.hidden), box.bottom), wide: d.scrollWidth - d.clientWidth, words: d.querySelector(".comment-body > p").getBoundingClientRect().height };
    });
    check(n(`the first session and Close are whole at ${width} by ${height}, nothing cut`), at.top === (name === "lying") && !at.count && at.first && at.last && !at.cut.length && at.close && at.wide <= 1 && at.words >= 14 && at.box[0] >= 0 && at.box[1] >= 0 && at.box[2] <= width && at.box[3] <= height, at);
    await shot(page, `choose-${name}`);
  }
  await page.setViewportSize({ width: 1104, height: 608 });
  await wait(900);
  check(n("nothing goes by opening it"), turns().length === had);
  const exactly = await choice.locator("pre").textContent();
  await press(pick(choice, titles.cx));
  // That chat isn't open here, and its Codex may only read: said as it goes, as nobody could see it before.
  check(n("it says that Codex will only read there"), await until(async () => (await choice.innerText()).includes("Codex will only read in this chat."), 30000), await choice.innerText().catch(() => ""));
  const there = await until(() => turns().slice(had).find((c) => c.prompt === exactly), 30000);
  check(n("one press on a session sends it there, once, and not to the open one"), !!there && turns().length === had + 1 && there.id === ids.cx, turns().slice(had).map((c) => [c.id, c.prompt?.slice(0, 80)]));
  // A closed read-only chat goes on read-only: what the helper told Codex, not what the page says of it.
  const resumed = calls().filter((c) => c.step === "thread/resume" && c.id === ids.cx).map((c) => [c.params?.sandbox, c.params?.approvalPolicy]);
  check(n("and that chat went on with just what it had: reading only"), resumed.length > 0 && resumed.every(([box, asks]) => box === "read-only" && asks === "never"), resumed);
  check(n("it says so, closes, and the line goes"), await until(async () => !(await choice.isVisible()) && !(await line.isVisible()), 20000), await choice.innerText().catch(() => ""));
  check(n("the open chat stayed as it was"), (await hud.locator("#title").innerText()).includes(titles.saved));

  // ---- A second device of theirs, and the page loaded again: the same wrap is still at the relay.
  const second = await device({ width: 390, height: 844 });
  await second.page.goto(PORTAL + "/agents/");
  const hud2 = second.page.locator("#threads"), card2 = hud2.locator(".comment-card");
  await hud2.locator("button[data-thread]:visible,button[data-shortcut]:visible").first().waitFor({ timeout: 40000 });
  await wait(6000);
  check(n("another device never offers it again"), !(await card2.isVisible()), await card2.innerText().catch(() => ""));

  // ---- A long drawing, thinned to one message; Not now, more than one, Remove on both.
  await fromWorld(made("b2", { text: "The whole railing leans.", object: undefined, marks: [0, 150, 300].map((lift) => ({ mode: "surface", pointsMm: arch(300, lift).map(([x, y, z], i) => [x, y + (i % 7) * 9, z]) })) }));
  check(n("a long drawing says how many of its points fit"), await until(async () => /\d+ of 900 points/.test(await card2.innerText()), 30000), await card2.innerText().catch(() => ""));
  await shot(second.page, "long-phone");
  await fromWorld(made("c3", { text: "Too dark here at night. \u202Eevil <b>bold</b> [link](https://x.example)", marks: [{ mode: "tip", pointsMm: [[200, 1500, -2000]] }] }));
  check(n("a second one waits behind the first"), await until(async () => /1 more/.test(await card2.innerText()), 30000), await card2.innerText());
  await press(card2.getByRole("button", { name: "1 more" }));
  check(n("a spot alone is shown as text, with nothing hidden in it"), await until(async () => (await card2.innerText()).includes("evil <b>bold</b> [link](https://x.example)"), 5000) && !(await card2.innerText()).includes("\u202E") && await card2.locator("a, p b").count() === 0, await card2.innerText());
  await shot(second.page, "spot-phone");
  await wait(800);
  await press(card2.getByRole("button", { name: "Remove" }));
  check(n("removed here, it goes on the other device too"), await until(async () => !(await card2.innerText()).includes("Too dark"), 10000) && await (async () => {
    await wait(3000);
    await page.reload();
    await until(() => card.isVisible(), 40000);
    await wait(4000);
    return !(await words()).includes("Too dark") && !/more/.test(await words());
  })(), await words());
  await press(card2.getByRole("button", { name: "Not now" }));
  check(n("put by, it waits behind one line"), await until(async () => /^1 comment waiting$/.test((await card2.innerText()).trim()), 5000), await card2.innerText());
  await shot(second.page, "put-by-phone");
  // ---- A relay that takes nobody's sign-in: said, and tried again by itself.
  relay.refuse = true;
  const third = await device({ width: 1104, height: 608 });
  await third.page.goto(PORTAL + "/agents/");
  const trouble = third.page.locator("#threads .comments-trouble");
  check(n("where their inbox can't be read, one line says why"), await until(async () => /^Comments from worlds may be missing: .+\. Trying again…$/.test(await trouble.innerText()), 60000), await trouble.innerText().catch(() => null));
  await shot(third.page, "trouble");
  relay.refuse = false;
  check(n("and it goes by itself once it can"), await until(async () => !(await trouble.isVisible()), 60000), await trouble.innerText().catch(() => null));
  await third.ctx.close();
  check(n("no error on either page"), !threw.length && !second.threw.length, [threw, second.threw]);
  await second.ctx.close();
  await ctx.close();

  // ---- Laid ready by a place in the shell's frame, whose origin the browser gives.
  const over = await device({ width: 1440, height: 900 }, { "bitportal:fps": "0" });
  await over.page.goto(`${PORTAL}/shell/#to=${encodeURIComponent("/walk/")}`, { timeout: 60000 });
  const room = () => over.page.frames().find((x) => x.url().includes("/walk/"));
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);
  const say = (c) => room().evaluate((comment) => new Promise((done) => {
    const hear = (e) => { if (e.data?.nswp === "comment") done([e.origin, e.data]); };
    addEventListener("message", hear);
    parent.postMessage({ nswp: "comment", t: "comment", comment }, "*");
    setTimeout(() => done(null), 8000);
  }), c);
  const id = "d4".repeat(12), here = made("d4", { site: PORTAL, world: { name: "Your room" }, object: undefined, text: "Hang the picture a little lower." });
  check(n("one that says another site made it gets no answer"), await say({ ...here, site: "https://elsewhere.example" }) === null);
  const kept = await say(here);
  // A script's word counts as a press here (the trial's driver gives it one), so the window over the world opens too.
  check(n("the page above says it is kept, and nothing of who they are"), JSON.stringify(kept) === JSON.stringify([PORTAL, { nswp: "comment", t: "comment-kept", id, choose: true }]), kept);
  const menu = over.page.locator(".shell-menu"), sheet = () => menu.getByRole("button", { name: "Close", exact: true }).isVisible().catch(() => false);
  check(n("no menu opens for it"), !(await sheet()));
  const above = over.page.locator(".choose-session dialog.comment-sessions");
  check(n("the window for it does"), await until(() => above.isVisible(), 10000));
  await press(above.getByRole("button", { name: "Close", exact: true }));
  check(n("closed, it waits on"), await until(async () => !(await above.isVisible()), 5000));
  const count = turns().length;
  await goAgents(over.page);
  const card3 = menu.locator(".agent-workspace #threads .comment-card");
  check(n("it waits in the menu's BitAgents, its site confirmed"), await until(async () => (await card3.innerText()).includes(`Comment from ${PORTAL} · Your room`), 40000), await card3.innerText().catch(() => ""));
  await shot(over.page, "menu-no-chat");
  await openThread(menu.locator(".agent-workspace #threads"), titles.saved);
  await wait(900);
  await shot(over.page, "menu");
  // A chat's controls come in as it loads, and the message box grows with them: made to grow here, to be sure of it.
  const shows = () => card3.getByRole("button", { name: "Send here" }).isVisible();
  const grown = await menu.locator(".agent-workspace #threads #draft").evaluate(async (d) => {
    const form = d.closest("form"), foot = form.parentElement, before = form.clientHeight;
    form.style.paddingBottom = "60px";
    await new Promise((done) => setTimeout(done, 300));
    const over = foot.scrollHeight > foot.clientHeight + 4;
    form.style.paddingBottom = "";
    return { by: form.clientHeight - before, over };
  });
  await wait(300);
  check(n("in the menu the message box growing by itself puts no comment away"), grown.over && await shows(), [grown, await card3.innerText()]);
  const box = await menu.locator(".agent-workspace #threads").evaluate((t) => { const s = t.querySelector("#send").getBoundingClientRect(), b = t.getBoundingClientRect(); return [s.top, s.bottom, b.bottom]; });
  check(n("in the menu the message box's own Send is in sight under it"), box[1] <= box[2] + 1, box);
  const text = await card3.locator("pre").textContent();
  await press(card3.getByRole("button", { name: "Send here" }));
  const sent = await until(() => turns().slice(count).find((c) => c.prompt === text), 30000);
  check(n("sent from the menu by the press, as shown"), !!sent && turns().length === count + 1, turns().slice(count).map((c) => c.prompt?.slice(0, 200)));
  await putAway(over.page, menu);
  const { commentWindow } = await import("./comment-window.mjs");
  await commentWindow({ over: { ...over, seed }, room, made, check, press, until, wait, shot, titles, ids, turns, sheet, PORTAL, contextWith });
  check(n("the site's own rules refused nothing"), !(await over.page.evaluate(() => window.__refused)).length && !over.threw.length, [await over.page.evaluate(() => window.__refused), over.threw]);
  await over.ctx.close();
}
