// Deploys the BitPortal site to its Vercel project (production), built here and sent as it is published: Vercel
// builds nothing (the owner, 2026-12-15: "We should always build the sites ourselves. And send vercel only the
// publish version."). Run `npm run build` first. Needs the Vercel CLI, logged in.
//   1. dist/ is checked, as it always was;
//   2. it is laid out as Vercel's Build Output here, in a folder of its own (vendor/nswp/prebuilt.mjs: the NSWP repo's
//      scripts/prebuilt.mjs, vendored with the kit, which release:all deploys BitPortal with too: `vercel build`,
//      offline, checked to keep every header and redirect of vercel.json);
//   3. that, and only that, is sent: `vercel deploy --prebuilt --prod`. The folder is removed after.
import { shellMenuMissing } from "./check-shell-menu.mjs";
import { keptForGoodFaults } from "./kept-for-good.mjs";
import * as kit from "../vendor/nswp/prebuilt.mjs";
import { deployPrebuilt, prebuild } from "../vendor/nswp/prebuilt.mjs";
import { existsSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { dirname, join, relative } from "node:path";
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
console.log(`deploying BitPortal, built here → ${project.url}`);
const stage = prebuild(dist, { orgId: project.orgId, projectId: project.projectId });
try {
  // Every file of the site's in the output. The kit's prebuild checks it itself once it has `filesKept` (asked of the
  // NSWP builder, 2026-12-15, with these lines); until then, here, the same way.
  if (typeof kit.filesKept !== "function") {
    const filesUnder = (dir, base = dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.name === ".vercel" ? [] : e.isDirectory() ? filesUnder(join(dir, e.name), base) : [relative(base, join(dir, e.name))]));
    const sent = new Set(filesUnder(join(stage, ".vercel", "output", "static")));
    const missing = filesUnder(dist).filter((f) => f !== "vercel.json" && !sent.has(f));
    if (missing.length) throw new Error(`The Build Output for ${dist} is missing ${missing.length} of its files, and is not to be deployed:\n  ${missing.slice(0, 10).join("\n  ")}`);
  }
  console.log(deployPrebuilt(stage));
} finally {
  rmSync(stage, { recursive: true, force: true });
}
