// Are the headers the portal serves the same? Asked of each kind of address the site has (its pages, the room, the
// Airlock, the shell, its pictures, the item box, the kit's files, chunks and their licences, fonts, previews, the
// redirects). Read only: it asks for pages, and deploys nothing.
//
//   node scripts/compare-headers.mjs https://before.example https://after.example
//       two deployments, address by address (a preview of each, say): every header but those that differ each time
//   node scripts/compare-headers.mjs --output dist/.vercel/output https://portal.bitblocks.network
//       a built output (prebuild, vendor/nswp/prebuilt.mjs), not yet deployed: the headers its routes set, and each redirect,
//       against what the deployment serves
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

/** Headers that differ each time, or by where it was asked from: never compared. */
export const VARYING = new Set(["date", "age", "x-vercel-id", "x-vercel-cache", "server", "etag", "last-modified", "content-length", "content-disposition", "accept-ranges", "set-cookie", "report-to", "nel", "alt-svc", "connection", "keep-alive", "transfer-encoding", "vary"]);

/** One address of each kind, from a built site (dist/, or an output's static/): the paths to ask for. */
export function pathsOf(dir) {
  const all = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.name === ".vercel" ? [] : e.isDirectory() ? all(join(d, e.name)) : [relative(dir, join(d, e.name))]));
  const files = all(dir).map((f) => `/${f}`);
  const first = (re) => files.find((f) => re.test(f));
  const pages = ["/", "/walk/", "/walk/cyberspace/", "/go/", "/shell/", "/computers/", "/item-box/", "/doors/", "/start/", "/account/"];
  const picked = [first(/^\/shell\/pictures\//), first(/^\/chunks\/.*\.js$/), first(/^\/chunks\/.*\.txt$/), first(/^\/fonts\//), first(/^\/previews\//), first(/^\/sounds\//), "/start.md", "/manifest.webmanifest", "/favicon.svg", "/bitportal.css", "/walk/main.js", "/go/airlock.js"];
  // The redirects the site makes of itself: a page without its slash, and an index.html.
  const redirects = ["/walk", "/go", "/doors/index.html"];
  return [...new Set([...pages, ...picked, ...redirects])].filter((p) => p && (redirects.includes(p) || p.endsWith("/") || existsSync(join(dir, p))));
}

async function headersAt(base, path) {
  const res = await fetch(new URL(path, base), { redirect: "manual", headers: { "user-agent": "bitportal-compare-headers" } });
  await res.body?.cancel();
  const h = {};
  for (const [k, v] of res.headers) if (!VARYING.has(k)) h[k] = v;
  return { status: res.status, headers: h };
}

/**
 * What a built output's routes say of `path`: Vercel's own order (Build Output API v3), up to the file system.
 * A redirect stops there, with its status and Location; a rule that goes on (`continue`) adds its headers, a later
 * one's over an earlier one's. `host` is the host asked of (for a rule that is only for one).
 */
export function routeHeaders(config, path, host) {
  const headers = {};
  for (const r of config.routes ?? []) {
    if (r.handle) break;
    const m = new RegExp(r.src).exec(path);
    if (!m) continue;
    if ((r.has ?? []).some((c) => c.type !== "host" || c.value !== host)) continue;
    const fill = (v) => v.replace(/\$(\d+)/g, (_, i) => m[Number(i)] ?? "");
    if (r.status && r.status >= 300 && r.status < 400) return { status: r.status, headers: { location: fill(r.headers.Location) } };
    if (r.headers) for (const [k, v] of Object.entries(r.headers)) headers[k.toLowerCase()] = fill(v);
    if (!r.continue) break;
  }
  return { status: null, headers };
}

async function main(argv) {
  const out = argv[0] === "--output" ? argv[1] : null;
  const [a, b] = out ? [null, argv[2]] : argv;
  if (!b) throw new Error("node scripts/compare-headers.mjs <before> <after>, or --output <dir> <deployment>");
  const config = out ? JSON.parse(readFileSync(join(out, "config.json"), "utf8")) : null;
  const paths = pathsOf(out ? join(out, "static") : "dist");
  const differ = [];
  const noted = [];
  for (const path of paths) {
    const got = await headersAt(b, path);
    if (config) {
      const want = routeHeaders(config, path, new URL(b).host);
      if (want.status && want.status !== got.status) differ.push(`${path}: the output redirects (${want.status}), the deployment answers ${got.status}`);
      for (const [k, v] of Object.entries(want.headers)) {
        // A type a rule sets is served with the charset Vercel adds itself, after the routes: said, not counted.
        if (k === "content-type" && got.headers[k] === `${v}; charset=utf-8`) { noted.push(`${path} content-type: the output says ${JSON.stringify(v)}; served with Vercel's own "; charset=utf-8"`); continue; }
        if (got.headers[k] !== v) differ.push(`${path} ${k}: the output says ${JSON.stringify(v)}, the deployment ${JSON.stringify(got.headers[k] ?? null)}`);
      }
    } else {
      const was = await headersAt(a, path);
      if (was.status !== got.status) differ.push(`${path}: ${was.status} before, ${got.status} after`);
      for (const k of new Set([...Object.keys(was.headers), ...Object.keys(got.headers)])) if (was.headers[k] !== got.headers[k]) differ.push(`${path} ${k}: ${JSON.stringify(was.headers[k] ?? null)} before, ${JSON.stringify(got.headers[k] ?? null)} after`);
    }
  }
  console.log(`${paths.length} addresses: ${paths.join(" ")}`);
  if (noted.length) console.log(`\nnoted:\n  ${noted.join("\n  ")}`);
  console.log(differ.length ? `\n${differ.length} differ:\n  ${differ.join("\n  ")}` : "\nthe same headers at every one");
  process.exit(differ.length ? 1 : 0);
}

if (import.meta.url === `file://${process.argv[1]}`) await main(process.argv.slice(2));
