/**
 * Every frame the browser really drew of a page, across a change of page too, which a look now and then or a screenshot
 * can miss or bring about itself. `film(ctx, page)` starts it; `stop()` gives the frames, each with the time and the
 * scale the browser says it was drawn at. `litBox(ctx, frames)` gives the box round what is light in each, measured in
 * a page of its own.
 */
export async function film(ctx, page) {
  const cdp = await ctx.newCDPSession(page);
  const frames = [], from = Date.now();
  cdp.on("Page.screencastFrame", (f) => {
    frames.push({ at: Date.now() - from, scale: f.metadata.pageScaleFactor, png: f.data });
    cdp.send("Page.screencastFrameAck", { sessionId: f.sessionId }).catch(() => {});
  });
  await cdp.send("Page.startScreencast", { format: "png", everyNthFrame: 1 });
  return { stop: async () => { await cdp.send("Page.stopScreencast").catch(() => {}); return frames; } };
}

/** For each frame `{ w, h }` of what is lighter than the dark ground, or null where nothing is. */
export async function litBox(ctx, frames) {
  const page = await ctx.newPage();
  const boxes = [];
  for (const f of frames) {
    boxes.push(await page.evaluate(async (png) => {
      const bytes = Uint8Array.from(atob(png), (c) => c.charCodeAt(0));
      const image = await createImageBitmap(new Blob([bytes], { type: "image/png" }));
      const g = new OffscreenCanvas(image.width, image.height).getContext("2d", { willReadFrequently: true });
      g.drawImage(image, 0, 0);
      const { data, width, height } = g.getImageData(0, 0, image.width, image.height);
      let l = width, r = -1, t = height, b = -1;
      for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        if (Math.max(data[i], data[i + 1], data[i + 2]) < 90) continue;
        l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y);
      }
      return r < 0 ? null : { w: r - l + 1, h: b - t + 1 };
    }, f.png));
  }
  await page.close();
  return boxes;
}
