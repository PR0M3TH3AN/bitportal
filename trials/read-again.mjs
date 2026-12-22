// What a visitor's second and third visit save of reading the code (compiling it), which trials/enter-cyberspace-work.mjs
// can't say: there the trial hands the files over itself, and a browser so served keeps nothing.
//
// Here the build comes from a real server on this machine, over https and HTTP/2, brotli-packed, with the build's own rules
// for keeping (its vercel.json: chunks for good, pages and entries asked about each time, answered 304 when unchanged).
// A profile of its own is kept between visits and the browser is closed after each: Chrome usually writes compiled code
// at the second visit, so a gain shows at the third. The press is "Enter Cyberspace" on the front page, a guest, at a desk.
//
// For each visit it says how long until one can move, how long the page's thread spent reading code until then, and what
// the browser itself says of kept code: files it took from there, and files it wrote. The JavaScript profiler is off (it
// costs time, and can change what is kept). If no visit takes any kept code, it says so: then nothing was shown.
//
// Made up: relays (no name but these resolves), BitLogin (blank), the rooms' connection service (no servers). Not a phone.
//
//   npm run build && SLOW=6 GPU=vulkan npm run trial -- trials/read-again.mjs      (openssl makes the certificate)
import { execFileSync } from "node:child_process";
import { createHash, X509Certificate } from "node:crypto";
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { createSecureServer } from "node:http2";
import { tmpdir } from "node:os";
import { dirname, extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { brotliCompressSync, constants } from "node:zlib";
import { ICE_FROM, SIGN_IN_ORIGIN, TYPES } from "./served.mjs";
import { SEALED } from "./sealed.mjs";
import { selfTimes } from "./trace-work.mjs";

const PORTAL = "https://portal.bitblocks.network";
const DIST = normalize(process.env.ENTER_DIST ?? join(dirname(fileURLToPath(import.meta.url)), "..", "dist"));
if (!existsSync(join(DIST, "walk", "index.html"))) throw new Error("Build first: npm run build");
const SLOW = Number(process.env.SLOW ?? 1);
const VISITS = Number(process.env.VISITS ?? 3);
const ROUNDS = Number(process.env.ROUNDS ?? 3);
const work = mkdtempSync(join(tmpdir(), "read-again-"));

// ---- The server: the files as the build's host sends them.
const site = JSON.parse(readFileSync(join(DIST, "vercel.json"), "utf8"));
const rules = (site.headers ?? []).map((r) => ({ fits: new RegExp(`^${r.source}$`), headers: r.headers }));
const rewrites = (site.rewrites ?? []).map((r) => ({ fits: new RegExp(`^${r.source}/?$`), to: r.destination }));
const packed = new Map();
const fileAt = (path) => {
  const to = rewrites.find((r) => r.fits.test(path))?.to ?? path;
  const on = normalize(join(DIST, to.endsWith("/") ? `${to}index.html` : to));
  if (!on.startsWith(DIST) || !existsSync(on) || !statSync(on).isFile()) return null;
  if (!packed.has(on)) {
    const plain = readFileSync(on);
    const text = /\.(html|js|css|json|svg|md|webmanifest|wasm)$/.test(on);
    packed.set(on, { type: TYPES[extname(on)] ?? "application/octet-stream", etag: `W/"${createHash("md5").update(plain).digest("hex")}"`, br: text, body: text ? brotliCompressSync(plain, { params: { [constants.BROTLI_PARAM_QUALITY]: 5 } }) : plain });
  }
  return packed.get(on);
};
const counts = { sent: 0, unchanged: 0 };
const answer = (req, res) => {
  const host = req.headers[":authority"] ?? req.headers.host ?? "";
  if (host === new URL(SIGN_IN_ORIGIN).host) { res.writeHead(200, { "content-type": "text/html" }); return res.end("<!doctype html><title>stand-in</title>"); }
  if (host === new URL(ICE_FROM).host) {
    res.writeHead(200, { "content-type": "application/json", "access-control-allow-origin": "*", "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "*" });
    return res.end(JSON.stringify({ iceServers: [], ttl: 3600 }));
  }
  const path = decodeURIComponent(new URL(req.url, PORTAL).pathname);
  const file = fileAt(path);
  if (!file) { res.writeHead(404, { "content-type": "text/plain" }); return res.end("not here"); }
  const headers = {};
  for (const r of rules) if (r.fits.test(path)) for (const h of r.headers) headers[h.key.toLowerCase()] = h.value;
  Object.assign(headers, { "content-type": file.type, etag: file.etag, ...(file.br ? { "content-encoding": "br" } : {}) });
  if (req.headers["if-none-match"] === file.etag) { counts.unchanged++; res.writeHead(304, headers); return res.end(); }
  counts.sent++;
  res.writeHead(200, headers);
  res.end(file.body);
};
execFileSync("openssl", ["req", "-x509", "-newkey", "ec", "-pkeyopt", "ec_paramgen_curve:prime256v1", "-nodes", "-days", "2", "-subj", "/CN=portal.bitblocks.network", "-addext", "subjectAltName=DNS:portal.bitblocks.network", "-keyout", join(work, "key.pem"), "-out", join(work, "cert.pem")], { stdio: "ignore" });
const cert = readFileSync(join(work, "cert.pem"));
const server = createSecureServer({ key: readFileSync(join(work, "key.pem")), cert, allowHTTP1: true }, answer);
await new Promise((up) => server.listen(Number(process.env.PORT ?? 0), "127.0.0.1", up));
const { port } = server.address();
// The browser takes this one certificate as good, by its key. Told instead to pass over every certificate fault, it would
// load the pages and keep none of them.
const spki = createHash("sha256").update(new X509Certificate(cert).publicKey.export({ type: "spki", format: "der" })).digest("base64");
if (process.env.SERVE_ONLY) { console.log(`serving ${DIST} at 127.0.0.1:${port}`); await new Promise(() => {}); }

setTimeout(() => { console.log("FAIL not over in nine and a half minutes"); process.exit(1); }, 570000).unref();
const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const drawing = process.env.GPU ? ["--ignore-gpu-blocklist", "--enable-gpu", ...(process.env.GPU === "vulkan" ? ["--use-angle=vulkan", "--enable-features=Vulkan"] : [])] : ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"];
// Sealed as every trial, but for these three names, which are this server.
const ours = [PORTAL, SIGN_IN_ORIGIN, ICE_FROM].map((o) => `MAP ${new URL(o).host} 127.0.0.1:${port}`).join(", ");
const andOurs = (args) => args.map((a) => a.replace("--host-resolver-rules=", `--host-resolver-rules=${ours}, `));

const marks = () => {
  addEventListener("pointerdown", () => performance.mark("enter:pressed"), { capture: true, once: true });
  if (!location.pathname.startsWith("/walk/")) return;
  const look = () => {
    const t = globalThis.__bitportalTest;
    if (t?.state?.ready && t.state.place === "cyberspace" && ["opening", "none"].includes(t.crossing?.())) { performance.mark("enter:moves"); globalThis.__enterMoves = true; return; }
    requestAnimationFrame(look);
  };
  requestAnimationFrame(look);
};
const READING = /^(v8\.(compile|parse|produce|consume|deserialize)|V8\.(Compile|Parse|Deserialize|FinalizeDeserialization|CodeCache))/;

/** One visit in the profile kept at `dir`: the front page, the press, until they can move; then the browser is closed. */
async function visit(dir) {
  const ctx = await pw.chromium.launchPersistentContext(dir, { channel: "chrome", headless: true, viewport: { width: 1280, height: 800 }, args: [...andOurs(SEALED()), `--ignore-certificate-errors-spki-list=${spki}`, ...drawing] });
  try {
    await ctx.addInitScript(marks);
    const page = ctx.pages()[0] ?? (await ctx.newPage());
    const cdp = await ctx.newCDPSession(page);
    const card = await page.evaluate(() => { const gl = document.createElement("canvas").getContext("webgl2"); const x = gl?.getExtension("WEBGL_debug_renderer_info"); return gl ? String(x ? gl.getParameter(x.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER)) : "none"; });
    if (process.env.GPU && /swiftshader|llvmpipe|softpipe|software|^none$/i.test(card)) throw new Error(`GPU was asked for, but the page draws in software (${card}): nothing measured`);
    if (SLOW > 1) await cdp.send("Emulation.setCPUThrottlingRate", { rate: SLOW });
    Object.assign(counts, { sent: 0, unchanged: 0 });
    await page.goto(`${PORTAL}/`, { timeout: 60000, waitUntil: "load" });
    await page.waitForTimeout(1500);
    const events = [];
    cdp.on("Tracing.dataCollected", (e) => { for (const x of e.value) events.push(x); });
    await cdp.send("Tracing.start", { transferMode: "ReportEvents", traceConfig: { includedCategories: ["devtools.timeline", "v8", "v8.execute", "disabled-by-default-v8.compile", "blink.user_timing"], excludedCategories: ["*"] } });
    const box = await page.locator("#walk-in").boundingBox();
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    const there = () => Promise.any(page.frames().map((f) => f.evaluate(() => globalThis.__enterMoves === true || Promise.reject(new Error("not yet"))))).catch(() => false);
    let got = false;
    for (const end = Date.now() + 60000; !got && Date.now() < end; await page.waitForTimeout(200)) got = await there();
    // Time for the browser to write what it keeps, as a visitor who stays a moment gives it.
    await page.waitForTimeout(6000);
    const over = new Promise((done) => cdp.once("Tracing.tracingComplete", done));
    await cdp.send("Tracing.end");
    await over;
    if (!got) return { got };
    const mark = (n) => events.filter((e) => e.name === `enter:${n}`).sort((a, b) => a.ts - b.ts)[0];
    const [pressed, moves] = [mark("pressed"), mark("moves")];
    if (!pressed || !moves) return { got: false, why: "a mark is missing from the recording" };
    const thread = events.filter((e) => e.ph === "X" && e.dur && e.pid === moves.pid && e.tid === moves.tid);
    let reading = 0;
    for (const [name, t] of selfTimes(thread, pressed.ts, moves.ts)) if (READING.test(name)) reading += t;
    const compiled = events.filter((e) => /^v8\.compile(Module)?$/.test(e.name) && e.args?.data);
    const kept = (e) => e.args.data.consumedCacheSize ?? 0;
    return { got, moves: (moves.ts - pressed.ts) / 1000, reading: reading / 1000, files: compiled.length, taken: compiled.filter((e) => kept(e) > 0 && !e.args.data.cacheRejected).length, takenKb: Math.round(compiled.reduce((n, e) => n + kept(e), 0) / 1024), rejected: compiled.filter((e) => e.args.data.cacheRejected).length, wrote: events.filter((e) => /^v8\.produce(Module)?Cache$/.test(e.name)).length, asked: { ...counts } };
  } finally {
    await ctx.close();
  }
}

let failed = 0;
const middle = (l) => { const s = [...l].sort((a, b) => a - b); return Math.round(s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2); };
const all = Array.from({ length: VISITS }, () => []);
try {
  console.log(`the page's work slowed ${SLOW} times, ${ROUNDS} new profiles, ${VISITS} visits in each`);
  for (let r = 1; r <= ROUNDS; r++) {
    const dir = mkdtempSync(join(work, "profile-"));
    for (let n = 0; n < VISITS; n++) {
      const v = await visit(dir);
      if (!v.got) { failed++; console.log(`FAIL profile ${r}, visit ${n + 1}: ${v.why ?? "not there within a minute"}`); continue; }
      all[n].push(v);
      console.log(`profile ${r}, visit ${n + 1}: can move ${Math.round(v.moves)} ms, reading the code ${Math.round(v.reading)} ms; of ${v.files} files compiled, ${v.taken} from kept code (${v.takenKb} KB${v.rejected ? `, ${v.rejected} refused` : ""}), ${v.wrote} written; the server sent ${v.asked.sent}, unchanged ${v.asked.unchanged}`);
    }
  }
  console.log("\nthe middle of each:");
  all.forEach((l, n) => l.length && console.log(`visit ${n + 1}: can move ${middle(l.map((v) => v.moves))} ms, reading the code ${middle(l.map((v) => v.reading))} ms, files from kept code ${middle(l.map((v) => v.taken))}`));
  // Whether the trial could show anything at all: files kept by the browser, and compiled code taken from there.
  const later = all.slice(1).flat();
  if (!later.some((v) => v.asked.sent < (all[0][0]?.asked.sent ?? 0) / 2)) { failed++; console.log("FAIL the browser kept no files between visits: the trial's own fault, and nothing is shown"); }
  if (!later.some((v) => v.taken > 0)) console.log("NOTE no visit took any kept code: either Chrome keeps none here, or the trial doesn't see it");
} finally {
  server.close();
  rmSync(work, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
