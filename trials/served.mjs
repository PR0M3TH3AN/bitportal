// What a trial serves from a build, with the headers that build's own host would send: read from the build's own
// `vercel.json`, so a trial meets the content rules the live site sends and can't drift from them. A fault that a
// rule causes (2026-12-01: in Chromium the room couldn't read a figure's pictures from `blob:`, and every trial
// passed, because no trial sent a rule) then fails a trial too.
//
// Each rule that fits a path is applied, a later one over an earlier, as the host does; caching is left out
// (nothing is cached here). NSWP's scripts/serve-local.mjs does the same for the trials that go through it.
import { existsSync, readFileSync } from "node:fs";
import { extname, join, normalize } from "node:path";

export const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".json": "application/json", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml", ".glb": "model/gltf-binary", ".ogg": "audio/ogg", ".webp": "image/webp", ".wav": "audio/wav", ".mp3": "audio/mpeg", ".woff2": "font/woff2", ".jpg": "image/jpeg", ".wasm": "application/wasm", ".md": "text/markdown; charset=utf-8" };

/** The headers `dir`'s host sends for a path. A build with no `vercel.json` stops the trial: it would meet no rules. */
export function rulesOf(dir) {
  const written = join(dir, "vercel.json");
  if (!existsSync(written)) throw new Error(`${written} is missing: a trial served from this build would meet none of the live content rules. Build it again.`);
  const kept = (JSON.parse(readFileSync(written, "utf8")).headers ?? []).map((rule) => ({
    fits: new RegExp(`^${rule.source}$`),
    headers: Object.fromEntries((rule.headers ?? []).filter((h) => !/^cache-control$/i.test(h.key)).map((h) => [h.key, h.value])),
  }));
  return (path) => Object.assign({}, ...kept.filter((rule) => rule.fits.test(path)).map((rule) => rule.headers));
}

/** The build's own rewrites (a path served from another file), as its host follows them. */
function rewritesOf(dir) {
  const written = join(dir, "vercel.json");
  return (JSON.parse(readFileSync(written, "utf8")).rewrites ?? []).map((r) => ({ fits: new RegExp(`^${r.source}/?$`), to: r.destination })) // as the host reads a plain path: with or without its last slash;
}

/** A handler that answers a request for `path` from `dir`, with that build's headers (and any `extra`). */
export function servedFrom(dir) {
  const rules = rulesOf(dir);
  const rewrites = rewritesOf(dir);
  return (route, path, extra = {}) => {
    // Headers by the address asked for; the file by where the build's rewrite sends it, as the host does.
    const file = rewrites.find((r) => r.fits.test(path))?.to ?? path;
    const on = normalize(join(dir, file.endsWith("/") ? `${file}index.html` : file));
    if (!on.startsWith(dir) || !existsSync(on)) return route.fulfill({ status: 404, contentType: "text/plain", body: "not here" });
    return route.fulfill({ status: 200, contentType: TYPES[extname(on)] ?? "application/octet-stream", headers: { ...rules(path), ...extra }, body: readFileSync(on) });
  };
}
