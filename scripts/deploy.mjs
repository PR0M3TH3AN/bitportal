// Deploys the BitPortal site to its Vercel project (production), built here and sent as it is published: Vercel
// builds nothing (the owner, 2026-12-15: "We should always build the sites ourselves. And send vercel only the
// publish version."). Run `npm run build` first. Needs the Vercel CLI, logged in.
//   1. dist/ is checked, as it always was;
//   2. dist/.vercel/output is built from it here (scripts/vercel-output.mjs: `vercel build`, checked against dist/);
//   3. that, and only that, is sent: `vercel deploy --prebuilt --prod`.
import { execFileSync } from "node:child_process";
import { shellMenuMissing } from "./check-shell-menu.mjs";
import { keptForGoodFaults } from "./kept-for-good.mjs";
import { buildOutput } from "./vercel-output.mjs";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const project = JSON.parse(readFileSync(join(root, "vercel-project.json"), "utf8"));
const dist = join(root, "dist");
if (!existsSync(join(dist, "index.html"))) throw new Error("dist/ is missing; run npm run build");
// Never a trial's comparison build: the client's menu is all there in anything that is deployed.
const menuMissing = shellMenuMissing(dist);
if (menuMissing.length) throw new Error(`This build hasn't all of the client's menu, and is not to be deployed:\n  ${menuMissing.join("\n  ")}\nRun npm run build, without BITPORTAL_SHELL_MENU=0.`);
// Nothing unhashed kept for good by a browser (scripts/kept-for-good.mjs): the build checks it, and so does this.
const chunkFaults = keptForGoodFaults(dist);
if (chunkFaults.length) throw new Error(`This build keeps a file for good that is not named by its content, and is not to be deployed:\n  ${chunkFaults.join("\n  ")}`);
buildOutput(dist);
console.log(`deploying BitPortal, built here → ${project.url}`);
execFileSync("vercel", ["deploy", "--prebuilt", "--prod", "--yes"], {
  cwd: dist,
  stdio: ["ignore", "inherit", "inherit"],
  env: { ...process.env, VERCEL_ORG_ID: project.orgId, VERCEL_PROJECT_ID: project.projectId, VERCEL_TELEMETRY_DISABLED: "1" },
});
