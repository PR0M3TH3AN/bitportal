// The site as Vercel serves it, built here: dist/.vercel/output (Vercel's Build Output API, version 3), for
// `vercel deploy --prebuilt` (scripts/deploy.mjs). Vercel is sent only what is published, and builds nothing itself:
// the owner, 2026-12-15, "We should always build the sites ourselves. And send vercel only the publish version."
// (Vercel's own builds ran up the bill and paused every site.)
//
// `vercel build` does it, here, from dist/ and its vercel.json: the same static build Vercel ran on its own machines,
// with the project's settings as they are on Vercel (all left to their defaults: no framework, no build or install
// command, no output folder), written here so nothing is fetched to build. It reads no keys and deploys nothing.
//
//   npm run build && npm run vercel-output     builds it, and checks it (below)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** The project's settings on Vercel, as its deployments record them (`projectSettings`): every one left to Vercel's default. */
export const PROJECT_SETTINGS = { framework: null, buildCommand: null, installCommand: null, outputDirectory: null, devCommand: null, rootDirectory: null };

const files = (dir, base = dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.name === ".vercel" ? [] : e.isDirectory() ? files(join(dir, e.name), base) : [relative(base, join(dir, e.name))]));

/**
 * What is wrong with a built output, against the dist/ it was built from: every file there, and every rule of
 * vercel.json's (its redirect, its headers) carried into the output's routes, header for header. Empty if nothing.
 */
export function outputFaults(dist) {
  const out = join(dist, ".vercel", "output");
  if (!existsSync(join(out, "config.json"))) return [`${relative(root, out)}/config.json is missing: run npm run vercel-output`];
  const faults = [];
  const config = JSON.parse(readFileSync(join(out, "config.json"), "utf8"));
  if (config.version !== 3) faults.push(`config.json is version ${config.version}, not 3`);
  const sent = new Set(existsSync(join(out, "static")) ? files(join(out, "static")) : []);
  // vercel.json is what Vercel is told of the site, not a file of it: it becomes the routes, checked below.
  const missing = files(dist).filter((f) => f !== "vercel.json" && !sent.has(f));
  if (missing.length) faults.push(`not in the output: ${missing.slice(0, 5).join(", ")}${missing.length > 5 ? ` and ${missing.length - 5} more` : ""}`);
  const vercel = JSON.parse(readFileSync(join(dist, "vercel.json"), "utf8"));
  const routes = config.routes ?? [];
  const same = (a, b) => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(b).sort());
  for (const rule of vercel.headers ?? []) {
    const want = Object.fromEntries(rule.headers.map((h) => [h.key, h.value]));
    if (!routes.some((r) => r.continue && r.headers && same(r.headers, want))) faults.push(`the headers for ${rule.source} aren't in the output's routes as they are in vercel.json`);
  }
  for (const r of vercel.redirects ?? []) {
    if (!routes.some((x) => x.status === (r.permanent ? 308 : 307) && x.headers?.Location === r.destination && JSON.stringify(x.has) === JSON.stringify(r.has))) faults.push(`the redirect to ${r.destination} isn't in the output's routes`);
  }
  if (routes.filter((r) => r.continue && r.headers).length !== (vercel.headers ?? []).length) faults.push("the output has a different number of header rules than vercel.json");
  return faults;
}

/** Builds dist/.vercel/output from dist/, and checks it. Throws, saying what, where it isn't right. */
export function buildOutput(dist = join(root, "dist")) {
  if (!existsSync(join(dist, "index.html"))) throw new Error("dist/ is missing; run npm run build");
  const project = JSON.parse(readFileSync(join(root, "vercel-project.json"), "utf8"));
  mkdirSync(join(dist, ".vercel"), { recursive: true });
  writeFileSync(join(dist, ".vercel", "project.json"), `${JSON.stringify({ projectId: project.projectId, orgId: project.orgId, settings: PROJECT_SETTINGS }, null, 2)}\n`);
  execFileSync("vercel", ["build", "--prod", "--yes"], {
    cwd: dist,
    stdio: ["ignore", "inherit", "inherit"],
    env: { ...process.env, VERCEL_ORG_ID: project.orgId, VERCEL_PROJECT_ID: project.projectId, VERCEL_TELEMETRY_DISABLED: "1" },
  });
  const faults = outputFaults(dist);
  if (faults.length) throw new Error(`The built output isn't the site, and is not to be deployed:\n  ${faults.join("\n  ")}`);
  return join(dist, ".vercel", "output");
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(`built ${relative(root, buildOutput())}: every file, and every header and redirect of vercel.json`);
