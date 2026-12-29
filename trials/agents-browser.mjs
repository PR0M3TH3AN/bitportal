// Exercise the shipped /agents/ page, never a preview made from a copy of its markup.
import path from "node:path";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const sizes = [{ width: 1104, height: 608 }, { width: 1024, height: 576 }];

async function capture(page, name) {
  if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, name + ".png") });
}

async function snapshot(page, selectors) {
  return page.evaluate(async selectors => {
    await document.fonts.ready;
    const styles = {};
    for (const selector of selectors) {
      const el = document.querySelector(selector);
      if (!el) throw Error("Missing workspace element " + selector);
      const s = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      styles[selector] = [s.color, s.backgroundColor, s.backgroundImage, s.fontFamily, s.fontSize,
        s.borderRadius, s.borderColor, s.clipPath, Math.round(rect.x), Math.round(rect.width)];
    }
    return styles;
  }, selectors);
}

export async function checkPanel(page, check) {
  await page.locator("#draft").waitFor({ state:"visible" });
  for (const size of sizes) {
    await page.setViewportSize(size);
    const layout = await page.evaluate(() => {
      const targets = ["new-thread", "new-group", "search", "toggle", "continue-in", "attach", "voice", "send",
        "refresh-groups", "computers", "hardware", "backlog-open"];
      const missed = targets.filter(id => {
        const button = document.getElementById(id);
        if (!button) return true;
        const { x, y, width, height } = button.getBoundingClientRect();
        return width < 42 || height < 42 || x < 0 || y < 0 || x + width > innerWidth || y + height > innerHeight ||
          !button.contains(document.elementFromPoint(x + width / 2, y + height / 2));
      });
      const sidebar = document.querySelector("#threads aside").getBoundingClientRect();
      const chat = document.querySelector("#chat").getBoundingClientRect();
      return { panel: document.body.dataset.agentsSurface === "bitbrowser",
        columns: sidebar.width > 0 && chat.left === sidebar.right && chat.right <= innerWidth + 1,
        history: document.querySelector("#record").clientHeight, missed };
    });
    check("panel: side-by-side threads and conversation at " + size.width, layout.panel && layout.columns && layout.history > 100, layout);
    check("panel: navigation and composer are reachable at " + size.width, !layout.missed.length, layout.missed);
  }
}

// Same disposable owner on independent profiles. Compare the web workspace against the
// panel, including the signed-out, empty, selected and new conversation states.
export async function compareWorkspace({ contextWith, check, url, hosts, title, hasRunner }) {
  const render = async panel => {
    const profile = await contextWith({ "trial:out":"true", "trial:visit":"true", "trial:auth":"true",
      "trial:cancel-login":"true", "bitportal:asks":'["messages"]', "bitportal:agent-hosts":JSON.stringify(hosts) }, sizes[0]);
    try {
      const p = await profile.newPage();
      p.setDefaultTimeout(15000);
      if (panel) await p.addInitScript(() => { window.nswp = { navigate() {} }; });
      const name = panel ? "panel" : "site";
      const res = await p.goto(url);
      const sign = p.locator('[data-action="agents-sign-in"]');
      await sign.waitFor();
      check(name + ": top-level Agents only", p.url() === url && await p.evaluate(() =>
        top === self && !opener && (document.body.dataset.agentsSurface === "bitbrowser") === !!window.nswp) &&
        /frame-ancestors 'none'/.test(res.headers()["content-security-policy"]));
      const login = await snapshot(p, ["#setup","#setup section","#actions button"]);
      await capture(p, name + "-login");
      const approval = p.waitForEvent("popup");
      await sign.click();
      const child = await approval;
      await child.waitForURL(SIGN_IN_ORIGIN + "/connect/");
      check(name + ": approval has the signer origin and retains its opener", await child.opener() === p && p.url() === url);
      await child.close();
      await p.locator("#feedback:not(:empty)").waitFor();
      check(name + ": cancel leaves sign-in available and sessions private", await sign.isVisible() &&
        await p.locator("#threads").isHidden() && !await p.locator("[data-thread]").count());
      await sign.click();
      const saved = p.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({ hasText:title }).first();
      await saved.waitFor();
      await p.mouse.move(1, 1);
      const list = await snapshot(p, ["#threads aside", "#new-thread", "#threads nav button", "#search", "#chat", "#start-here"]);
      await capture(p, name + "-threads");
      let start = {};
      if (hasRunner) {
        await p.locator("#new-thread").click();
        const dialog = p.locator("#new-thread-dialog");
        await capture(p, name + "-new-thread-short");
        await dialog.locator(".new-thread-change").click();
        await dialog.locator("#new-thread-computer").selectOption(hosts[0].pubkey);
        await dialog.locator("#new-thread-provider").selectOption("codex");
        await dialog.locator("#new-thread-project").selectOption({ label:"Cathedral" });
        await dialog.locator("#new-thread-prompt").fill("Review the west entrance.");
        start = await snapshot(p, ["#new-thread-dialog", "#new-thread-computer", "#new-thread-provider",
          "#new-thread-project", "#new-thread-model", "#new-thread-prompt", ".new-thread-start"]);
        await capture(p, name + "-new-thread");
        check(name + ": computer, agent, folder and model can each be reached in the dialog",
          await dialog.locator("select:visible").evaluateAll(fields => fields.length >= 4 && fields.every(field => {
            field.scrollIntoView({ block:"center" });
            const r = field.getBoundingClientRect();
            return r.height >= 42 && field === document.elementFromPoint(r.x + r.width/2, r.y + r.height/2);
          })));
        await dialog.locator(".new-thread-close").click();
      }
      await saved.click();
      await p.locator("#draft").fill("How should we light the entrance?");
      await p.locator("#lines article.agent").first().waitFor();
      await p.mouse.move(1, 1);
      const chat = await snapshot(p, ["#threads aside", "#threads #groups button[aria-current=true]",
        "#chat header", "#record", "#lines article.agent .message-heading b", "#chat form", "#draft", "#attach", "#send"]);
      await capture(p, name + "-chat");
      if (panel) {
        // This browser says its pointer is a mouse, as a headset may: the panel is sized for its controller all the same.
        const menu = p.locator(".context-menu"), more = p.locator("#lines article.agent .message-more").last();
        await more.scrollIntoViewIfNeeded();
        const button = await more.boundingBox();
        await more.click();
        await menu.waitFor();
        const rows = await menu.getByRole("menuitem").evaluateAll(all => all.map(r => [r.textContent, r.getBoundingClientRect().height]));
        check("panel: a message's ••• and its menu are big enough for the controller", await p.evaluate(() => matchMedia("(pointer: fine)").matches) &&
          button.width >= 42 && button.height >= 42 && rows.length > 3 && rows.every(r => r[1] >= 42), { button, rows });
        check("panel: no Select text where chosen words can't be copied", !rows.some(r => r[0] === "Select text"), rows);
        await p.keyboard.press("Escape");
      }
      const chooser = p.waitForEvent("filechooser");
      await p.locator("#attach").click();
      if (!hasRunner) await p.getByRole("button", { name:"Choose a text file" }).click();
      await (await chooser).setFiles([]);
      check(name + ": cancelling attachment leaves the draft intact", await p.locator("#draft").inputValue() === "How should we light the entrance?");
      if (hasRunner) {
        const choose = p.waitForEvent("filechooser");
        await p.locator("#attach").click();
        const png = await p.evaluate(() => document.createElement("canvas").toDataURL().split(",")[1]);
        await (await choose).setFiles({ name:"arch.png", mimeType:"image/png", buffer:Buffer.from(png,"base64") });
        await p.locator("#outgoing img").waitFor();
        check(name + ": local image can be reviewed before requesting a file signature", await p.evaluate(() =>
          !JSON.parse(localStorage.getItem("trial:signer") || "[]").some(entry => entry.includes("24242"))));
        await p.locator("#outgoing button").click();
        await p.locator("#outgoing").waitFor({state:"hidden"});
      }
      return { login, list, ...(hasRunner ? {start} : {}), chat };
    } finally { await profile.close(); }
  };
  const site = await render(false);
  const panel = await render(true);
  for (const view of Object.keys(site)) {
    const mismatches = Object.keys(site[view]).filter(key => JSON.stringify(site[view][key]) !== JSON.stringify(panel[view][key]));
    check("panel: " + view + " matches website typography, colors, shapes and horizontal layout", !mismatches.length, mismatches);
  }
}
