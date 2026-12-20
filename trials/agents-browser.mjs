// Called by --panel-resume with the BitBrowser bridge injected before page load.
// Exercise the real workspace. A second, decorative mock-up cannot satisfy these checks.
export async function checkPanel(page, check) {
  await page.locator("#draft").waitFor({ state: "visible" });
  const layout = await page.evaluate(() => {
    const targets = ["new-thread", "search", "toggle", "continue-in", "attach", "voice", "send"];
    const missed = targets.filter(id => {
      const button = document.getElementById(id);
      if (!button) return true;
      const { x, y, width, height } = button.getBoundingClientRect();
      return width < 42 || height < 42 || x < 0 || y < 0 || x + width > innerWidth || y + height > innerHeight ||
        !button.contains(document.elementFromPoint(x + width / 2, y + height / 2));
    });
    return {
      panel: document.body.dataset.agentsSurface === "bitbrowser",
      styled: getComputedStyle(document.querySelector("#new-thread")).clipPath.startsWith("polygon("),
      missed,
    };
  });
  check("BitBrowser panel uses Portal styling on the shared thread controls", layout.panel && layout.styled, layout);
  check("panel: thread, transfer and message controls are reachable at 1024 × 576", !layout.missed.length, layout.missed);
}
