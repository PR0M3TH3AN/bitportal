// The Docent in the portal's own room (kit 0.116.0: everyone's body where they wear no model of their own). The live
// fault this is for (2026-12-03): the kit loads the Docent from the page's own /docent/kit/, BitPortal served nothing
// there, and so the room drew everyone as a plain stand-in. In a real Chrome, the room inside the page that keeps the
// screen, as a visitor opens it, under the rules the built site sends (trials/served.mjs):
//   - /docent/kit/docent.glb and the faces its eye shows are served, as a model and as data;
//   - the room loads the Docent's file, and a Docent made in it gets its body (`docentDraws`): it is drawn;
//   - nothing is refused by the page's own rules, and no page errors.
//
// Made up: the relays (this script: they answer with nothing). Real: this checkout's build, and the kit in it.
//
//   npm run build && npm run trial -- trials/docent.mjs
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { servedFrom } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { SIGN_IN_ORIGIN } from "./served.mjs";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const PORTAL = "https://portal.bitblocks.network";
const DIST = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const portal = servedFrom(DIST);

const results = {};
const fail = [];
const check = (name, ok, got) => {
  results[name] = ok ? "ok" : { failed: got ?? null };
  if (!ok) fail.push(name);
  console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : ` ${JSON.stringify(got ?? null).slice(0, 500)}`}`);
};

const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: [...SEALED(), "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
try {
  const ctx = await browser.newContext({ ignoreHTTPSErrors: true, viewport: { width: 1280, height: 800 } });
  await ctx.routeWebSocket(/^wss?:\/\//, (ws) => ws.onMessage((raw) => { try { const m = JSON.parse(String(raw)); if (m[0] === "REQ") ws.send(JSON.stringify(["EOSE", m[1]])); if (m[0] === "EVENT") ws.send(JSON.stringify(["OK", m[1]?.id, true, ""])); } catch {} }));
  await ctx.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.protocol === "data:" || url.protocol === "blob:") return route.continue();
    if ((url.origin === SIGN_IN_ORIGIN || url.origin === "https://login.bitportal.network")) return route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>stand-in</title>" });
    if (url.origin !== PORTAL) return route.abort();
    return portal(route, url.pathname);
  });
  const page = await ctx.newPage();
  const errors = [];
  const refused = [];
  const docentFiles = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("console", (m) => /Refused to|Content Security Policy/i.test(m.text()) && refused.push(m.text().slice(0, 200)));
  page.on("response", (r) => { if (new URL(r.url()).pathname.startsWith("/docent/kit/")) docentFiles.push({ path: new URL(r.url()).pathname, status: r.status(), type: r.headers()["content-type"] ?? "" }); });
  const until = async (ask, ms = 20000) => { const end = Date.now() + ms; for (;;) { const got = await Promise.resolve().then(ask).catch(() => null); if (got || Date.now() > end) return got; await page.waitForTimeout(200); } };
  await page.goto(`${PORTAL}/walk/`, { timeout: 60000 });
  const room = () => page.frames().find((f) => { try { return new URL(f.url()).pathname.startsWith("/walk/"); } catch { return false; } });
  await until(() => room()?.evaluate(() => window.__bitportalTest?.state?.ready === true), 90000);

  const served = await room().evaluate(async () => {
    const get = async (path) => { const r = await fetch(path); const bytes = new Uint8Array(await r.arrayBuffer()); return { status: r.status, type: r.headers.get("content-type") ?? "", bytes: bytes.length, head: new TextDecoder().decode(bytes.slice(0, 4)) }; };
    return { glb: await get("/docent/kit/docent.glb"), faces: await get("/docent/kit/docent-faces.json") };
  });
  check("/docent/kit/docent.glb is served, a glTF model", served.glb.status === 200 && served.glb.type === "model/gltf-binary" && served.glb.head === "glTF" && served.glb.bytes > 100000, served.glb);
  check("and the faces its eye shows, as data", served.faces.status === 200 && /json/.test(served.faces.type), served.faces);
  const draws = await room().evaluate(() => window.__bitportalTest.docentDraws());
  check("a Docent made in the room gets its body: the room draws the Docent, not a stand-in", draws === true, { draws, docentFiles });
  check("the room asked for the Docent's file itself, and it came", docentFiles.some((f) => f.path === "/docent/kit/docent.glb" && f.status === 200), docentFiles);
  check("nothing is refused by the page's own rules", refused.length === 0, refused);
  check("no page errors", errors.length === 0, errors);
} finally {
  await browser.close();
}
const total = Object.keys(results).length;
console.log(fail.length ? `\n${fail.length} of ${total} checks failed: ${fail.join("; ")}` : `\nall ${total} checks passed`);
process.exit(fail.length ? 1 : 0);
