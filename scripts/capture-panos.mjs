// Takes the 360° door picture (NSWP-04's `pano`) of each site the starter set lists that hasn't announced itself,
// from where a visitor arrives, by script. BitPortal hosts each one, named by its SHA-256 (public/previews/), and the
// listing names it (src/starter/listings.json `previews`), so `make-starter-set --inputs` carries it into what the
// owner signs.
//
//   NSWP=<an NSWP checkout at a pinned commit, with its packages installed> \
//     sh scripts/heavy.sh node scripts/capture-panos.mjs [<d> ...]        (left out: every listing with a recipe)
//
// How: the site is opened in Chrome (WebGL in software). Before its own code runs, `__THREE_DEVTOOLS__` is set, which
// three.js tells of each renderer it makes, and the renderer's `render` is watched for the scene and camera it draws
// to the screen. The six square 90° views are taken with the site's own renderer, from its camera's position, in the
// kit's order (`PANORAMA_VIEWS`), without fog, as `NSWP.previewFaces` asks of any engine. They are painted into the
// picture by the kit's own `paintPanorama` (packages/sdk/src/panorama.ts, built from $NSWP), as every world's is.
//
// The picture is the site's own scene: each site's licence is recorded in scripts/licences/starter-listings.md,
// and a site whose manifest says `"listing": "deny"` is not listed at all.
import { createHash } from "node:crypto";
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const NSWP = process.env.NSWP;
if (!NSWP) throw new Error("Set NSWP to an NSWP checkout at a pinned commit, with its packages installed (npm ci)");
const listingsPath = join(root, "src/starter/listings.json");
const indexPath = join(root, "src/starter/previews.json");
const outDir = join(root, "public/previews");
const PORTAL = "https://portal.bitblocks.network";
const WIDTH = 2048;

/**
 * What each site needs before its first view: how long to let it load, and what to leave out of the picture: A-Frame
 * entities by class, for glow (it is drawn facing each view, so it leaves seams) and for anything about one visitor
 * (their hands, a laser).
 *
 * Sites drawn with three.js (A-Frame is too) are taken as they run. The Immersive Web samples draw nothing to the page
 * outside a headset session ("The scene is not rendered to the page"), so `samples` names the sample's own scene, as
 * its source builds it, and it is drawn with the sample's own renderer and assets, on a canvas of this script's, from
 * where a visitor's head starts (the origin of the session's `local` space).
 */
const RECIPES = {
  "aframe-hello-world": { settle: 6000 },
  "threejs-roller-coaster": { settle: 4000 },
  "moon-rider": { settle: 12000, hide: ["merkababloom", "bladeHandle", "laser"] },
  // immersive-vr-session.html: scene.addNode(new Gltf2Node({url: 'media/gltf/space/space.gltf'})); scene.addNode(new SkyboxNode({url: 'media/textures/milky-way-4k.png'}));
  "immersive-web-vr-session": { settle: 2000, samples: { gltf: ["media/gltf/space/space.gltf"], skybox: "media/textures/milky-way-4k.png" } },
};

/** In an Immersive Web sample's own page: its scene, drawn by its renderer, as six square 90° views (PNG, base64). */
async function samplesViews({ views, size, samples }) {
  const at = (path) => new URL(path, location.href).href;
  const { Scene } = await import(at("js/render/scenes/scene.js"));
  const { Renderer, createWebGLContext } = await import(at("js/render/core/renderer.js"));
  const { Gltf2Node } = await import(at("js/render/nodes/gltf2.js"));
  const { SkyboxNode } = await import(at("js/render/nodes/skybox.js"));
  const scene = new Scene();
  for (const url of samples.gltf) scene.addNode(new Gltf2Node({ url }));
  if (samples.skybox) scene.addNode(new SkyboxNode({ url: samples.skybox }));
  const gl = createWebGLContext({ preserveDrawingBuffer: true });
  gl.canvas.width = size;
  gl.canvas.height = size;
  scene.setRenderer(new Renderer(gl));
  if (scene.waitForComplete) await scene.waitForComplete();
  await new Promise((ok) => setTimeout(ok, 1500));
  const near = 0.1;
  const far = 1000;
  // 90° wide and square; column-major, as gl-matrix keeps them.
  const projection = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0]);
  const flat = Object.assign(document.createElement("canvas"), { width: size, height: size });
  const paint = flat.getContext("2d");
  const out = [];
  for (const v of views) {
    // Looking along `forward` from the origin, `up` upward: the rows of the view matrix are right, up and back.
    const z = v.forward.map((n) => -n);
    const x = [v.up[1] * z[2] - v.up[2] * z[1], v.up[2] * z[0] - v.up[0] * z[2], v.up[0] * z[1] - v.up[1] * z[0]];
    const y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]];
    const view = new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, 0, 0, 0, 1]);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, size, size);
    gl.clearColor(0, 0, 0, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    scene.startFrame();
    scene.draw(projection, view);
    scene.endFrame();
    paint.fillStyle = "#000";
    paint.fillRect(0, 0, size, size);
    paint.drawImage(gl.canvas, 0, 0);
    out.push(flat.toDataURL("image/png").split(",")[1]);
  }
  return { faces: out, at: [0, 0, 0], hidden: 0, backdrop: "rgb(0, 0, 0)" };
}

const listings = JSON.parse(readFileSync(listingsPath, "utf8"));
const asked = process.argv.slice(2);
const todo = listings.listings.filter((l) => (asked.length ? asked.includes(l.d) : l.d in RECIPES));
for (const l of todo) if (!(l.d in RECIPES)) throw new Error(`${l.d}: no recipe (it hasn't been tried)`);

// The kit's painter, built from $NSWP: the six views in its order, and the painting.
const painter = (
  await build({
    stdin: {
      contents: `import * as THREE from "three";
        import { PANORAMA_VIEWS, paintPanorama } from "./src/panorama.ts";
        window.__views = PANORAMA_VIEWS;
        window.__paint = async (pngs, width) => {
          const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
          const painter = paintPanorama(renderer, width);
          const images = await Promise.all(pngs.map((png) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = "data:image/png;base64," + png; })));
          images.forEach((image, i) => {
            const t = new THREE.Texture(image);
            t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
            painter.paint(t, i);
          });
          const bytes = new Uint8Array(await (await painter.blob()).arrayBuffer());
          let s = ""; for (const b of bytes) s += String.fromCharCode(b);
          return btoa(s);
        };`,
      resolveDir: join(NSWP, "packages", "sdk"),
      loader: "ts",
    },
    bundle: true,
    format: "iife",
    write: false,
    logLevel: "silent",
  })
).outputFiles[0].text;

const pw = await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
const browser = await pw.chromium.launch({ channel: "chrome", headless: true, args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const paintPage = await browser.newPage();
await paintPage.addScriptTag({ content: painter });
const views = await paintPage.evaluate(() => window.__views);

const index = JSON.parse(readFileSync(indexPath, "utf8"));
for (const l of todo) {
  const recipe = RECIPES[l.d];
  const page = await browser.newPage({ viewport: { width: 1024, height: 768 } });
  // Before the site's own code: be told of each renderer, and watch what it draws to the screen.
  await page.addInitScript(() => {
    const seen = { renderers: [], last: null };
    window.__panoSeen = seen;
    const devtools = new EventTarget();
    devtools.addEventListener("observe", (e) => {
      const r = e.detail;
      if (!r?.isWebGLRenderer || seen.renderers.includes(r)) return;
      seen.renderers.push(r);
      const render = r.render;
      r.__panoRender = render;
      r.render = function (scene, camera) {
        if (!this.getRenderTarget() && camera?.isPerspectiveCamera) seen.last = { renderer: this, scene, camera };
        return render.call(this, scene, camera);
      };
    });
    window.__THREE_DEVTOOLS__ = devtools;
  });
  await page.goto(l.url, { waitUntil: "load", timeout: 90_000 });
  await page.waitForTimeout(recipe.settle);
  const faces = recipe.samples ? await page.evaluate(samplesViews, { views, size: WIDTH / 2, samples: recipe.samples }) : await page.evaluate(
    ({ views, size, hide }) => {
      const last = window.__panoSeen?.last;
      if (!last) return { error: "the page drew nothing with three.js to the screen" };
      const { renderer: r, scene, camera } = last;
      const Vec = camera.position.constructor;
      const at = camera.getWorldPosition(new Vec());
      const eye = new camera.constructor(90, 1, 0.05, Math.max(camera.far, 1000));
      eye.position.copy(at);
      const css = { w: r.domElement.clientWidth, h: r.domElement.clientHeight, ratio: r.getPixelRatio() };
      const fog = scene.fog;
      const xr = r.xr.enabled;
      const out = [];
      // What shows behind the canvas where the site draws nothing: the first colour behind it on the page. A picture
      // has no see-through parts, so each view is laid on it, as a visitor sees it.
      let backdrop = "rgb(255, 255, 255)";
      for (let el = r.domElement; el; el = el.parentElement) {
        const c = getComputedStyle(el).backgroundColor;
        if (c && c !== "transparent" && !/rgba\(.*,\s*0\)$/.test(c)) {
          backdrop = c;
          break;
        }
      }
      const flat = Object.assign(document.createElement("canvas"), { width: size, height: size });
      const paint = flat.getContext("2d");
      const hidden = [];
      scene.traverse((o) => {
        if (o.visible && hide.some((c) => o.el?.classList?.contains(c))) hidden.push(o);
      });
      try {
        for (const o of hidden) o.visible = false;
        scene.fog = null;
        r.xr.enabled = false;
        r.setPixelRatio(1);
        r.setSize(size, size, false);
        r.setRenderTarget(null);
        for (const v of views) {
          eye.up.set(...v.up);
          eye.lookAt(at.x + v.forward[0], at.y + v.forward[1], at.z + v.forward[2]);
          eye.updateMatrixWorld(true);
          r.__panoRender.call(r, scene, eye);
          paint.fillStyle = backdrop;
          paint.fillRect(0, 0, size, size);
          paint.drawImage(r.domElement, 0, 0, size, size);
          out.push(flat.toDataURL("image/png").split(",")[1]);
        }
      } finally {
        for (const o of hidden) o.visible = true;
        scene.fog = fog;
        r.xr.enabled = xr;
        r.setPixelRatio(css.ratio);
        r.setSize(css.w, css.h, false);
      }
      return { faces: out, at: [at.x, at.y, at.z], hidden: hidden.length, backdrop };
    },
    { views, size: WIDTH / 2, hide: recipe.hide ?? [] },
  );
  await page.close();
  if (faces.error) throw new Error(`${l.d}: ${faces.error}`);
  const bytes = Buffer.from(await paintPage.evaluate(({ pngs, width }) => window.__paint(pngs, width), { pngs: faces.faces, width: WIDTH }), "base64");
  if (bytes.length > 2 * 1024 * 1024) throw new Error(`${l.d}: ${bytes.length} bytes, over NSWP-04's 2 MB`);
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  const file = `${sha256}.webp`;
  writeFileSync(join(outDir, file), bytes);
  // The listing's old picture, if any, is no longer named.
  for (const p of l.previews ?? []) {
    if (p.sha256 === sha256 || index[p.sha256]?.world !== l.title) continue;
    rmSync(join(outDir, index[p.sha256].file), { force: true });
    delete index[p.sha256];
  }
  index[sha256] = { file, mime: "image/webp", bytes: bytes.length, world: l.title };
  l.previews = [{ url: `${PORTAL}/previews/${file}`, type: "pano", sha256, width: WIDTH, height: WIDTH / 2 }];
  console.log(`${l.d}: ${file}, ${bytes.length} bytes, taken at (${faces.at.map((n) => n.toFixed(2)).join(", ")}), ${faces.hidden} left out, on ${faces.backdrop}`);
}
await browser.close();
writeFileSync(listingsPath, `${JSON.stringify(listings, null, 2)}\n`);
writeFileSync(indexPath, `${JSON.stringify(index, null, 2)}\n`);
