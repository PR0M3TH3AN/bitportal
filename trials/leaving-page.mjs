// What Chrome does with the last words of a page that is going: a total asked for on `pagehide`, and a word to the page
// around. Two small pages from this machine, nothing of BitPortal's own. NSWP: a checkout with playwright-core.
//
//   NSWP=… node trials/leaving-page.mjs
import http from "node:http";
import { SEALED } from "./sealed.mjs";

const { chromium } = await import(`${process.env.NSWP}/node_modules/playwright-core/index.mjs`);
const reached = [];
const pages = {
  "/going": `<script>addEventListener("pagehide", () => fetch("/total", { method: "POST", keepalive: true, headers: { "Content-Type": "text/plain" }, body: "going" + location.search }).catch(() => {}))</script>`,
  "/around": `<iframe id="view" src="/inside"></iframe><script>window.heard = []; addEventListener("message", (e) => heard.push({ said: e.data, same: e.source === view.contentWindow, none: e.source === null, own: e.origin === location.origin }))</script>`,
  "/inside": `<script>parent.postMessage("came", location.origin); addEventListener("pagehide", () => parent.postMessage("went", location.origin))</script>`,
  "/next": "next",
};
const server = http.createServer((req, res) => {
  if (req.method === "POST") {
    let body = "";
    req.on("data", (d) => (body += d)).on("end", () => { reached.push(body); res.writeHead(204).end(); });
    return;
  }
  res.writeHead(200, { "Content-Type": "text/html" }).end(pages[new URL(req.url, "http://127.0.0.1").pathname] ?? "");
}).listen(0, "127.0.0.1");
await new Promise((up) => server.once("listening", up));
const at = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ channel: "chrome", headless: true, args: SEALED("127.0.0.1") });
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
try {
  console.log("Chrome", browser.version());
  for (const routed of [false, true]) {
    const ctx = await browser.newContext(), seen = [];
    if (routed) await ctx.route("**/total", (route) => { seen.push(route.request().postData()); return route.fulfill({ status: 204 }); });
    const page = await ctx.newPage(), how = `?routed=${routed}`;
    await page.goto(`${at}/going${how}`);
    await page.reload();
    await wait(1500);
    await page.goto(`${at}/next`);
    await wait(1500);
    console.log(`a total on the way out, ${routed ? "routed by the trial" : "not routed"}: of 2,`, reached.filter((b) => b.endsWith(how)).length, "reached the server and", seen.length, "the route");
    await ctx.close();
  }
  const page = await browser.newPage();
  await page.goto(`${at}/around`);
  await wait(500);
  await page.frames()[1].evaluate(() => { location.assign("/next"); }).catch(() => {});
  await wait(1500);
  console.log("a word to the page around, on arriving and on the way out:", JSON.stringify(await page.evaluate(() => window.heard)));
} finally {
  await browser.close();
  server.close();
}
