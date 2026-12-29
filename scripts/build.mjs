// Builds BitPortal into dist/ as plain static files.
import { build } from "esbuild";
import { particleField } from "./particle-field.mjs";
import { withOpening } from "./opening.mjs";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { gzipSync } from "node:zlib";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { CHUNK_LICENCES, keepForGood, keptForGoodFaults } from "./kept-for-good.mjs";
import { loadedAtStart, nameCode } from "./named-code.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// `node scripts/build.mjs --weigh` builds nothing that stays: it says how much code each page asks for as it starts, in
// packed kilobytes (test/first-download.test.ts holds the room's to a limit).
const weigh = process.argv.includes("--weigh");
const out = weigh ? mkdtempSync(join(tmpdir(), "bitportal-weigh-")) : join(root, "dist");
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));

// One version number everywhere (BitBlocks convention D6).
const versionFile = readFileSync(join(root, "src/shared/version.ts"), "utf8");
if (!versionFile.includes(`"${pkg.version}"`)) throw new Error("src/shared/version.ts does not match package.json's version");

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "go"), { recursive: true });
mkdirSync(join(out, "walk"), { recursive: true });

/** The room's page as Cyberspace's own: its title, its description, and what it is in plain words for a fetch with no script. */
function cyberspacePage(room) {
  const said = [
    "<noscript><main class=\"page\">",
    "<h1>Cyberspace</h1>",
    "<p>Cyberspace is BitPortal's main place: a crossing of three halls of doors to other people's 3D and VR worlds. Search finds worlds by name, address or hashtag; the Feed shows every world there is to show; Saved Doors holds the ones you keep. A door shows a 360° picture of where it leads, and opens through BitPortal's Airlock, which checks the world first.</p>",
    "<p>It needs JavaScript and WebGL, at a desk, on a phone or in a VR headset.</p>",
    "<p>Have a world? <a href=\"/doors/\">How a world gets a door</a>, and the <a href=\"https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/docs/add-your-site.md\">three steps for a site you run</a>.</p>",
    "</main></noscript>",
  ].join("\n");
  const page = room
    .replace(/<title>[^<]*<\/title>/, "<title>Cyberspace · BitPortal</title>")
    .replace(/<meta name="description" content="[^"]*">/, '<meta name="description" content="Cyberspace, BitPortal\'s main place: halls of doors to other people\'s 3D and VR worlds, with search, a feed and your saved doors.">')
    .replace('<div id="stage"></div>', `<div id="stage"></div>\n${said}`);
  if (!page.includes("<title>Cyberspace · BitPortal</title>") || !page.includes("<noscript>")) throw new Error("build: Cyberspace's page couldn't be made from the room's");
  return page;
}

// The visitor's menu, drawn by the page that keeps the screen (src/shell/menu.ts), is on: the last change of the
// client's menu's step 2, on the owner's word. It was behind one switch while it was built, off in every build that
// went out. The switch stays, the other way round, for one thing only: a trial's comparison of the shell without
// the menu. Such a build is never deployed (scripts/check-shell-menu.mjs, run by the gate and the deploy). It is set
// here, by whoever runs the build; never by a visitor, a link or anything a page reads.
//
//   npm run build                             the site, with the menu
//   BITPORTAL_SHELL_MENU=0 npm run build      a trial's comparison without it: never deployed
const shellMenu = process.env.BITPORTAL_SHELL_MENU !== "0";
// Where BitPortal has moved to (docs/plans/move-to-bitportal-network.md): empty until the switch, when the old address
// starts handing visitors over (src/shared/moved.ts). Set here by whoever builds, never by a visitor or a page; a trial
// sets it to try the hand-over before the switch.
const movedTo = process.env.BITPORTAL_MOVED_TO ?? "";
if (movedTo && !/^https:\/\/[a-z0-9.-]+$/.test(movedTo)) throw new Error("BITPORTAL_MOVED_TO must be an https origin, such as https://bitportal.network");

const built = await build({
  define: { SHELL_MENU: JSON.stringify(shellMenu), MOVED_TO: JSON.stringify(movedTo) },
  entryPoints: {
    lobby: join(root, "src/lobby/main.ts"),
    landing: join(root, "src/landing/main.ts"),
    "feed-worker": join(root, "src/lobby/feed-worker.ts"),
    "go/airlock": join(root, "src/go/airlock.ts"),
    "walk/main": join(root, "src/walk/main.ts"),
    "account/main": join(root, "src/account/main.ts"),
    // The Library (src/library/main.ts): every world as a cover, and a page for each.
    "library/main": join(root, "src/library/main.ts"),
    "publish/main": join(root, "src/publish/main.ts"),
    "shell/main": join(root, "src/shell/main.ts"),
    // The visitor's own computers, a page of their own (src/computers/main.ts).
    "computers/main": join(root, "src/computers/main.ts"),
    // Agents, a page of its own (src/agents/main.ts): what BitBrowser opens as its trusted panel over anything.
    "agents/main": join(root, "src/agents/main.ts"),
    // Reporting a world (src/report/main.ts): BitBrowser's "Report this world".
    "report/main": join(root, "src/report/main.ts"),
    // The move's hand-over, at both addresses (src/carry/main.ts).
    "carry/main": join(root, "src/carry/main.ts"),
    // The visitor's menu, for the page that keeps the screen (src/shell/menu.ts): a file of its own, which that page
    // loads by its address after the frame is on its way. Only where the switch is on.
    ...(shellMenu ? { "shell/menu": join(root, "src/shell/menu.ts") } : {}),
    // The page that draws the things in the visitor's Bag for that menu (src/shell/pictures/main.ts): it has the
    // renderer, which the menu's own page never loads, and is framed by it unseen. Only where the switch is on.
    ...(shellMenu ? { "shell/pictures/main": join(root, "src/shell/pictures/main.ts") } : {}),
  },
  bundle: true,
  splitting: true, // keeps the headset emulator out of the page until asked for
  chunkNames: "chunks/[name]-[hash]",
  format: "esm",
  target: "es2022",
  // BITPORTAL_MINIFY=0 keeps names, for a trial that says which function a long frame spent its time in (trials/cyberspace-soak.mjs).
  minify: process.env.BITPORTAL_MINIFY !== "0",
  outdir: out,
  // BitLogin is served as its own static files and loaded by URL at run time.
  // And the shell's menu, where a build has it, is a file of its own (an entry above), loaded by its address.
  external: ["/vendor/bitlogin/*", "/shell/menu.js"],
  legalComments: "linked",
  logLevel: "warning",
  metafile: true,
  alias: {
    "@nswp/core": join(root, "vendor/nswp/nswp-core.js"),
    // Its access lists, beside it: their own import of ./bitfeed.js is the same file, so there is one engine.
    "bitfeed/access": join(root, "vendor/bitfeed/bitfeed-access.js"),
    // And its Nostr providers (the Feed's friends and ratings sorts), beside it for the same reason.
    "bitfeed/nostr": join(root, "vendor/bitfeed/bitfeed-nostr.js"),
    bitfeed: join(root, "vendor/bitfeed/bitfeed.js"),
    "nswp-sdk/three": join(root, "vendor/nswp/sdk/three.js"),
    "nswp-sdk/home": join(root, "vendor/nswp/sdk/home.js"),
    "nswp-sdk/ui": join(root, "vendor/nswp/sdk/ui.js"),
    "nswp-sdk/terminal": join(root, "vendor/nswp/sdk/terminal.js"),
    "nswp-sdk/menu": join(root, "vendor/nswp/sdk/menu.js"),
    "nswp-sdk/menu-above": join(root, "vendor/nswp/sdk/menu-above.js"),
    // What the shell's first file says of the visitor's settings: the reader where the menu is on, nothing where
    // it is off (src/shell/settings-off.ts says why).
    "shell-first-settings": join(root, shellMenu ? "src/shell/settings.ts" : "src/shell/settings-off.ts"),
    "nswp-sdk/bag": join(root, "vendor/nswp/sdk/bag-entry.js"),
    // Keeping a game open (ask before leaving, the game's keys held in full screen): the shell's half of the keys plan.
    "nswp-sdk/keep-open": join(root, "vendor/nswp/sdk/keep-open.js"),
    "nswp-sdk/music": join(root, "vendor/nswp/sdk/music.js"),
    "nswp-sdk/debug-log": join(root, "vendor/nswp/sdk/debug-log.js"),
  },
});

if (weigh) {
  const outputs = built.metafile.outputs;
  const said = Object.fromEntries(["walk/main.js", "shell/main.js"].map((entry) => {
    const start = Object.keys(outputs).find((f) => resolve(f) === join(out, entry));
    const files = [start, ...loadedAtStart(outputs, start)];
    return [entry, Math.round(files.reduce((sum, f) => sum + gzipSync(readFileSync(f)).length, 0) / 1024)];
  }));
  rmSync(out, { recursive: true, force: true });
  console.log(JSON.stringify(said));
  process.exit(0);
}

// The menu's file is built with the rest, so what it shares with the shell's first file (the kit's core, above all)
// is loaded once. Built by itself it carried its own copy of the core: 184 KB of 356, measured. It was built by
// itself because, split with the room, it once shared a file with it that names the renderer, and the page that
// only frames a world then loaded all of Three.js to draw a menu (610 KB, measured). So that is checked here every
// time, over everything the menu's file loads as it starts: no part of the renderer, or the build stops.
if (shellMenu) {
  const outputs = built.metafile.outputs;
  const start = Object.keys(outputs).find((f) => f.endsWith("dist/shell/menu.js"));
  if (!start) throw new Error("The shell's menu was not built as dist/shell/menu.js");
  const loaded = new Set();
  const follow = (f) => {
    if (loaded.has(f) || !outputs[f]) return;
    loaded.add(f);
    for (const i of outputs[f].imports) if (i.kind === "import-statement" && !i.external) follow(i.path);
  };
  follow(start);
  const three = [...loaded].flatMap((f) => Object.entries(outputs[f].inputs).filter(([src, part]) => src.includes("node_modules/three/") && part.bytesInOutput > 0).map(([src]) => `${src} (in ${f})`));
  if (three.length) throw new Error(`The shell's menu must not load the renderer, and now does: ${three.slice(0, 3).join(", ")}`);
}

cpSync(join(root, "public"), out, { recursive: true });
// The kit's own sounds, served from this site like everything else: nothing is fetched from anywhere else.
cpSync(join(root, "vendor/nswp/sounds"), join(out, "sounds/kit"), { recursive: true, filter: (f) => !/\.md$/.test(f) });
// And its held hands, for a headset's controllers (`createXrInput({ handsAt: "/hands/kit/" })`), with their licence
// and where they came from, as each reference world serves them.
cpSync(join(root, "vendor/chimera"), join(out, "agent-voice"), { recursive: true });
cpSync(join(root, "vendor/nswp/hands"), join(out, "hands/kit"), { recursive: true });
// And the Docent, everyone's body where they wear no model of their own (kit 0.116.0): the kit loads it from the page's
// own /docent/kit/ (docent.glb, and the faces its eye shows). Without it everyone is a plain stand-in.
cpSync(join(root, "vendor/nswp/docent"), join(out, "docent/kit"), { recursive: true });
// And the kit's early listener (kit 0.159.1), first in the head of /walk/ and /go/, before any module: a headset
// session the browser grants before the page's modules load is still heard, and the kit asks for it when it loads.
// A file at the root, so `script-src 'self'` runs it; asked for each time, like the pages (the no-cache rule below).
cpSync(join(root, "vendor/nswp/sdk/early.js"), join(out, "early.js"));
// The front page is the way in, and only that (landing-01, the owner's "keeping users on the landing is not
// necessary"). The lobby has a page of its own: every door as a list, search, lists, Settings, announcing a world.
cpSync(join(root, "src/landing/index.html"), join(out, "index.html"));
mkdirSync(join(out, "computers"), { recursive: true });
cpSync(join(root, "src/computers/index.html"), join(out, "computers/index.html"));
mkdirSync(join(out, "agents"), { recursive: true });
cpSync(join(root, "src/agents/index.html"), join(out, "agents/index.html"));
// The page a computer's host opens to be added (nswp-agents A1): the Agents page itself, which reads the link and goes
// back to /agents/.
mkdirSync(join(out, "agents/add"), { recursive: true });
cpSync(join(root, "src/agents/index.html"), join(out, "agents/add/index.html"));
mkdirSync(join(out, "report"), { recursive: true });
cpSync(join(root, "src/report/index.html"), join(out, "report/index.html"));
mkdirSync(join(out, "carry"), { recursive: true });
cpSync(join(root, "src/carry/index.html"), join(out, "carry/index.html"));
mkdirSync(join(out, "doors"), { recursive: true });
cpSync(join(root, "src/lobby/index.html"), join(out, "doors/index.html"));
// How to make a world (landing-02): the kit's own docs/start.md, vendored, shown as a page for a person and served as
// it is for an agent. One text, written once, in the kit: never a copy of BitPortal's own that could drift.
const startDoc = join(root, "vendor/nswp/docs/start.md");
if (existsSync(startDoc)) {
  const { markdownToHtml } = await import("./markdown.mjs");
  const text = readFileSync(startDoc, "utf8");
  cpSync(startDoc, join(out, "start.md"));
  mkdirSync(join(out, "start"), { recursive: true });
  writeFileSync(join(out, "start/index.html"), readFileSync(join(root, "src/start/index.html"), "utf8").replace("<!-- doc -->", markdownToHtml(text)));
} else console.warn("No vendor/nswp/docs/start.md yet: /start/ is not built. `npm run vendor -- --only nswp` brings it.");
writeFileSync(join(out, "go/index.html"), readFileSync(join(root, "src/go/index.html"), "utf8").replace("<!-- particle-field -->", particleField()));
// The kit's locked box, as the kit writes it, for the room (the owner's decision is in AGENTS.md, "Items").
const { ITEM_BOX_HTML, ITEM_BOX_CSP } = await import(join(root, "vendor/nswp/nswp-core.js"));
mkdirSync(join(out, "item-box"), { recursive: true });
writeFileSync(join(out, "item-box/index.html"), ITEM_BOX_HTML);
const walkPage = readFileSync(join(root, "src/walk/index.html"), "utf8");
writeFileSync(join(out, "walk/index.html"), withOpening(walkPage, "Opening your room…"));
// Cyberspace's own address is the room's page, which opens straight into it there, with a title and a few plain lines
// of its own: what a fetch without a browser reads of it (the stranger's walk, NSWP docs/plans/strangers-walk-1.md,
// stop 2). A file of its own, so no rewrite is needed for it.
mkdirSync(join(out, "walk", "cyberspace"), { recursive: true });
writeFileSync(join(out, "walk/cyberspace/index.html"), withOpening(cyberspacePage(walkPage), "Opening Cyberspace…", true));
for (const page of ["account", "publish", "look", "library"]) {
  mkdirSync(join(out, page), { recursive: true });
  cpSync(join(root, `src/${page}/index.html`), join(out, page, "index.html"));
}
mkdirSync(join(out, "shell"), { recursive: true });
writeFileSync(join(out, "shell/index.html"), withOpening(readFileSync(join(root, "src/shell/index.html"), "utf8"), "Opening…"));
// What those pages show while a place opens, told which place it is (src/opening/opening.ts): one small plain file at the
// root, no module, so it runs as the page is read and waits for none of the page's code. Asked for each time, as the pages are.
// And the one for the Airlock, which has no such sign: only that a page whose files are gone loads itself again, once.
await build({ entryPoints: { opening: join(root, "src/opening/opening.ts"), "page-again": join(root, "src/opening/page-again.ts") }, bundle: true, format: "iife", target: "es2022", minify: process.env.BITPORTAL_MINIFY !== "0", outdir: out, logLevel: "warning" });

if (shellMenu) {
  mkdirSync(join(out, "shell/pictures"), { recursive: true });
  cpSync(join(root, "src/shell/pictures/index.html"), join(out, "shell/pictures/index.html"));
}

// The trusted menu gets an inert copy of the standalone chat markup only.
// No page entry point, second signer, nested frame or scripts in a world.
const workspace = readFileSync(join(root, "src/agents/index.html"), "utf8")
  .match(/<main id="threads" hidden>[\s\S]*?<\/main>/)?.[0];
if (!workspace || /<(script|iframe)\b/i.test(workspace)) throw Error("Missing or invalid BitAgents workspace");
for (const page of ["walk", "walk/cyberspace", ...(shellMenu ? ["shell"] : [])]) {
  const file = join(out, page, "index.html");
  const html = readFileSync(file, "utf8");
  if (!html.includes("</body>")) throw Error("Missing body in " + page);
  writeFileSync(file, html.replace("</body>", () => '<template id="agent-workspace">' + workspace + '</template></body>'));
}

// The room and the page that keeps the screen name their code files themselves, so a browser asks for them with the page
// (scripts/named-code.mjs).
for (const [page, entry] of [["walk", "walk/main.js"], ["walk/cyberspace", "walk/main.js"], ["shell", "shell/main.js"]]) {
  const file = join(out, page, "index.html");
  const at = (f) => relative(out, resolve(f)).split(sep).join("/");
  const start = Object.keys(built.metafile.outputs).find((f) => at(f) === entry);
  if (!start) throw new Error(`Not built: ${entry}`);
  writeFileSync(file, nameCode(readFileSync(file, "utf8"), `/${entry}`, loadedAtStart(built.metafile.outputs, start).map((f) => `/${at(f)}`)));
}

// Everything is same-origin except what the visitor asks for: relays (wss)
// and, on opening a door or at the Airlock, a world's manifest (https).
// The one other site a page of BitPortal may embed: the sign-in address, whose signer runs unseen in a frame and
// signs what the visitor allowed in that address's own window (src/shared/session.ts). It is read from the
// instance's own settings, so the two can't drift; a test pins that nothing else is ever named here.
const instance = readFileSync(join(root, "src/shared/instance.ts"), "utf8");
const named = /^\s*signer:\s*"(https:\/\/[^"]+)"/m.exec(instance)?.[1] ?? "https://bitlogin.network/";
const signInOrigin = new URL(named).origin;
/**
 * A page's content rules. Every page of BitPortal may embed the one sign-in address and nothing else, and may be
 * embedded by nobody: with two exceptions, both for the page that keeps the screen filled from world to world
 * (src/shared/shell.ts; on the owner's word of 2026-11-20; the way in at a desk since 2026-11-21).
 *
 * - `/shell/` may also frame this site's own room and Airlock, and any https world: on the owner's word of 2026-12-04
 *   ("Yes open it so any supported announced world … Bitportal is 1 place"; docs/plans/full-screen-in-every-world.md).
 *   What stands in its frame is decided by the page itself, not by this rule: only a world BitPortal shows a door to,
 *   whose own rules let BitPortal frame it, proven by the browser's word for where it came from, and anything else
 *   cleared (src/shell/main.ts). Only `/shell/`: every other page frames what it framed before.
 * - `/walk/`, `/go/` and `/computers/` may be framed by this site itself, which is `/shell/` framing them. By nobody else.
 */
const shellWorlds = JSON.parse(readFileSync(join(root, "src/shared/shell-worlds.json"), "utf8"));
if (!Array.isArray(shellWorlds) || shellWorlds.some((o) => typeof o !== "string" || new URL(o).origin !== o || !o.startsWith("https://"))) throw new Error("src/shared/shell-worlds.json must be a list of https origins, each written as an origin and nothing more.");
const rulesFor = ({ frames = [], framedBy = "'none'", models = false, media = [] } = {}) =>
  [
    "default-src 'self'",
    // No page of BitPortal runs WebAssembly or takes a password: signing in is done at the sign-in address.
    "script-src 'self'",
    "worker-src 'self'",
    `frame-src ${[...frames, signInOrigin].join(" ")}`,
    "style-src 'self'",
    "font-src 'self'",
    "img-src 'self' data: blob:",
    ["media-src 'self' blob: mediastream:", ...media].join(" "),
    // A page that draws a model reads the pictures packed inside it by `fetch(blob:)` in Chromium (three's model
    // loader). A blob: address is made by the page's own script from bytes it already holds, so this opens no new
    // place to reach: without it, other people's figures are not drawn at all, only what they hold (2026-12-01).
    `connect-src 'self'${models ? " blob:" : ""} https: wss:`,
    "base-uri 'none'",
    "form-action 'none'",
    `frame-ancestors ${framedBy}`,
  ].join("; ");
// The lobby, the look (the visitor's own figure) and the account's booth draw 3D scenes; the pages under the same
// rules that draw none (the landing, start, starter, publish) are given the same, as one set of rules for all.
const csp = rulesFor({ models: true });
const cspFramed = rulesFor({ framedBy: "'self'" });
// Your computers (`/computers/`): the landing's rules, but for who may frame it, which is this site itself: the page
// that keeps the screen, beside a world (src/shell/computers-window.ts). By nobody else.
const cspComputers = rulesFor({ framedBy: "'self'", models: true });
// The Airlock (`/go/`) draws no model, and is left as it was.
// The room alone frames a page of this site: the kit's locked box, where what an item does of its own runs, with
// nothing to reach (`ITEM_BOX_CSP`). Nothing else of BitPortal's is ever framed by it.
const cspRoom = rulesFor({ frames: ["'self'"], framedBy: "'self'", models: true });
// The visitor's music is played by this page, so it doesn't stop at a door; Wavlake's songs (the kit's
// addWavlakeControls, kit 0.149.0) come from Wavlake's stream host, which this page alone may play from. The owner,
// through the orchestrator, 2026-12-10: "Yes, allow them" (https://stream.wavlake.com in media-src, the shell's
// rules only). Its catalog is read from its relay, wss://relay.wavlake.com, which connect-src already lets.
const WAVLAKE_STREAM = "https://stream.wavlake.com";
const cspShell = rulesFor({ frames: ["'self'", "https:"], media: [WAVLAKE_STREAM] });
// The page that keeps the screen is trusted by name by the sign-in address, and draws the visitor's menu over other
// people's worlds. Its rules are written out here a second time, word for word, and the build stops if what
// `rulesFor` made differs: a change to the rules every page shares can't loosen this page's without being made here
// too, where it is seen (NSWP docs/plans/the-clients-menu.md, 17.1). Only whom it frames comes from elsewhere: this
// site, the worlds named in shell-worlds.json, and the sign-in address.
const cspShellWritten = `default-src 'self'; script-src 'self'; worker-src 'self'; frame-src 'self' https: ${signInOrigin}; style-src 'self'; font-src 'self'; img-src 'self' data: blob:; media-src 'self' blob: mediastream: https://stream.wavlake.com; connect-src 'self' https: wss:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'`;
if (cspShell !== cspShellWritten) throw new Error(`The rules for /shell/ differ from the ones written out for it in scripts/build.mjs.\n  made:    ${cspShell}\n  written: ${cspShellWritten}\nIf the change is meant, it needs the owner's word: that page frames the sign-in address's panel.`);
/**
 * The page that draws the Bag's things for `/shell/` (src/shell/pictures/main.ts), under rules of its own and no
 * others, written out whole. It is framed by this site and nobody else. Its scripts are this site's, and none
 * inline. It frames nothing and starts no worker. It reaches out only for a thing's model, over https (and reads
 * the pictures inside a model it has already been given, which is what `blob:` and `data:` are for): no relay, and
 * nothing of this site's but its own scripts. It may use nothing of the device.
 */
const cspPictures = "default-src 'none'; script-src 'self'; connect-src https: blob: data:; img-src blob: data:; frame-src 'none'; worker-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'self'";
const picturesGuards = [
  { key: "Content-Security-Policy", value: cspPictures },
  // A maker's host is told nothing of where the visitor is.
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Permissions-Policy", value: "xr-spatial-tracking=(), microphone=(), camera=(), geolocation=()" },
];
/**
 * What a page may use, and hand on to what it frames: `/shell/` hands the headset (`xr: "*"`) and the microphone
 * (`mic: "*"`) to any world it frames, since entering VR in someone else's world is part of moving freely, and "if a
 * user turns on their mic, it should not matter what world they go to" (the owner, 2026-12-04). Which frame gets
 * either is said by the frame's own `allow`, set for each crossing: the microphone only while the visitor's own
 * switch is on, never because a world asked (src/shell/main.ts, `dressFor`, `lendMic`).
 */
const handsOn = (to = [], { xr, mic } = {}) => `xr-spatial-tracking=${xr === "*" ? "*" : `(self${to.map((o) => ` "${o}"`).join("")})`}, microphone=${mic === "*" ? "*" : `(self${to.map((o) => ` "${o}"`).join("")})`}, camera=(), geolocation=()`;
/**
 * And `/shell/` alone hands the use and the making of a passkey to the sign-in address, whose panel it shows over
 * the world (src/shell/panel.ts): to that one address. The page has to be named too (`self`), because a browser
 * lets a page hand on only what it may use itself; no page of BitPortal asks for a passkey, here or anywhere.
 */
const passkeysTo = (origin) => `publickey-credentials-get=(self "${origin}"), publickey-credentials-create=(self "${origin}")`;
const guards = (policy, to, passkeys, hands) => [
  { key: "Content-Security-Policy", value: policy },
  { key: "Referrer-Policy", value: "no-referrer" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Permissions-Policy", value: passkeys ? `${handsOn(to, hands)}, ${passkeysTo(passkeys)}` : handsOn(to, hands) },
];
writeFileSync(
  join(out, "vercel.json"),
  `${JSON.stringify(
    {
      cleanUrls: true,
      trailingSlash: true,
      // BitPortal's first address sends visitors on to the one it lives at now.
      redirects: [
        { source: "/(.*)", has: [{ type: "host", value: "bitportal.vercel.app" }], destination: "https://portal.bitblocks.network/$1", permanent: false },
        // One origin for BitLogin permissions and the existing encrypted computer list.
        { source: "/(.*)", has: [{ type: "host", value: "agents.bitblocks.network" }], destination: "https://portal.bitblocks.network/agents/", permanent: false },
      ],
      // Cyberspace has an address of its own: a file of its own, walk/cyberspace/index.html (the room's page with its
      // own title and words), so no rewrite: with trailingSlash the host sends /walk/cyberspace on to /walk/cyberspace/,
      // and that is the file. It is a page under /walk/, so the rules for /walk/ are its rules.
      headers: [
        // One set of rules for each path, and no path under two: where two rules set the same header a browser
        // holds a page to both, and the page that frames worlds would be held to the rule that frames none.
        { source: "/((?!agent-voice/worker[.]js$|(?:walk|go|shell|item-box|computers)(?:/|$)).*)", headers: guards(csp) },
        // The dedicated speech worker alone compiles the kit's WASM. It cannot load external scripts or open a relay.
        { source: "/agent-voice/worker.js", headers: guards("default-src 'none'; script-src 'wasm-unsafe-eval'; connect-src 'self'; frame-ancestors 'none'") },
        { source: "/computers(/.*)?", headers: guards(cspComputers) },
        { source: "/walk(/.*)?", headers: guards(cspRoom) },
        { source: "/go(/.*)?", headers: guards(cspFramed) },
        // The kit's locked box for what an item does of its own, under the kit's own rules and no others: it reaches
        // nothing, and only this site may be above it (the room, and the page that keeps the screen above that).
        { source: "/item-box(/.*)?", headers: [{ key: "Content-Security-Policy", value: ITEM_BOX_CSP }, { key: "Referrer-Policy", value: "no-referrer" }, { key: "X-Content-Type-Options", value: "nosniff" }] },
        // With the menu on, the page that draws the Bag's things is under `/shell/` and has rules of its own: the
        // rule for `/shell/` then leaves that one path out, so that no path is under two. With the menu off there is
        // no such page, and the rule is as it always was.
        { source: shellMenu ? "/shell(/(?!pictures(?:/|$)).*)?" : "/shell(/.*)?", headers: guards(cspShell, shellWorlds, signInOrigin, { xr: "*", mic: "*" }) },
        ...(shellMenu ? [{ source: "/shell/pictures(/.*)?", headers: picturesGuards }] : []),
        // Always the latest (NSWP-09): a browser asks before it uses a copy of a page or a script it kept. Said
        // outright, and not left to the host's habit. Not for the fonts, previews and chunks, which have rules of their own.
        { source: "/((?!fonts/|previews/|chunks/).*)", headers: [{ key: "Cache-Control", value: "no-cache" }] },
        // The build's own chunks are named by what is in them, so a changed one is a new name: kept for good (the
        // owner's yes, 2026-12-08). Their licence files are not named by their words, and are asked for each time.
        // scripts/kept-for-good.mjs, run below, stops the build if anything kept for good there has no hash in its name.
        // Each rule names the files that are in this build, so a missing one is never kept (keepForGood).
        ...keepForGood(out, "chunks", (name) => name.endsWith(".js")),
        { source: CHUNK_LICENCES, headers: [{ key: "Cache-Control", value: "no-cache" }] },
        ...keepForGood(out, "fonts"),
        // Mirrored previews are named by their hash, so a file never changes.
        ...keepForGood(out, "previews"),
        // How to make a world, as plain text for an agent (landing-02): read as text by anything that fetches it.
        { source: "/start.md", headers: [{ key: "Content-Type", value: "text/markdown; charset=utf-8" }] },
        // The web app manifest (BitPortal can be added to a home screen, opening full screen): its own type. Its cache is
        // the rule for everything else here, asked for each time, so a change reaches an installed copy.
        { source: "/manifest.webmanifest", headers: [{ key: "Content-Type", value: "application/manifest+json" }] },
        { source: "/agents.webmanifest", headers: [{ key: "Content-Type", value: "application/manifest+json" }] },
        // The operators' block lists as a file (scripts/blocked-lists.mjs): for any page or tool to read, so any origin.
        // Asked for each time, by the rule above, so a reader holding an ETag gets a 304 until the lists change.
        { source: "/lists/(.*)", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] },
      ],
    },
    null,
    2,
  )}\n`,
);
// What this build carries, for anyone asking which kit the portal is on (the NSWP repo's `npm run kits`): the
// kit's version and the commits of what was vendored. All of it is public already.
const vendored = JSON.parse(readFileSync(join(root, "vendor/integrity.json"), "utf8")).packages;
const kit = /KIT_VERSION = "([^"]+)"/.exec(readFileSync(join(root, "vendor/nswp/nswp-core.js"), "utf8"))?.[1] ?? null;
writeFileSync(
  join(out, "version.json"),
  `${JSON.stringify({ bitportal: pkg.version, kit, nswp: vendored["@nswp/core"]?.source?.commit ?? null, bitlogin: vendored["@bitlogin/widget"]?.source?.commit ?? null }, null, 1)}\n`,
);
// Every page is marked with the kit, this BitPortal and everything it is served with, so that a page changes
// whenever any of them does. A host answers "not modified" for a page whose HTML is the same, and a browser then
// keeps the content rules it first had with that page: a change to the rules above would never reach anyone who
// had been here before (NSWP-09; the kit's `stampPage`).
// BitBrowser's place file: the origins that share a browser's permissions with this one (scripts/place-file.mjs), made
// afresh from the starter set's signed worlds on every build.
{
  const core = await import(join(root, "vendor/nswp/nswp-core.js"));
  const { placeFile, PLACE_FILE } = await import("./place-file.mjs");
  const { text } = placeFile(JSON.parse(readFileSync(join(root, "src/starter/starter-set.json"), "utf8")), core);
  mkdirSync(join(out, ".well-known"), { recursive: true });
  writeFileSync(join(out, PLACE_FILE), text);
}
// The operators' block lists, read from relays now (scripts/blocked-lists.mjs). Where no relay answers, the file the
// site has now is kept as it is, its own `updated` with it; where there is none, none is written. Never an empty list
// that looks fresh. BITPORTAL_LISTS=off leaves it out (a build that must not reach the network).
{
  const { BLOCKED_PATH, readBlocked } = await import("./blocked-lists.mjs");
  const file = join(out, BLOCKED_PATH);
  let lists = process.env.BITPORTAL_LISTS === "off" ? null : await readBlocked().catch(() => null);
  let from = "relays";
  if (!lists && process.env.BITPORTAL_LISTS !== "off") {
    from = "the live file, kept as it was";
    lists = await fetch(`https://portal.bitblocks.network${BLOCKED_PATH}`, { signal: AbortSignal.timeout(8000) })
      .then((r) => (r.ok ? r.json() : null))
      .then((j) => (j?.v === 1 && Array.isArray(j.signedEvents) && Number.isInteger(j.updated) ? j : null))
      .catch(() => null);
  }
  if (lists) {
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, `${JSON.stringify(lists)}\n`);
    console.log(`block lists: ${lists.worlds.length} world(s), ${lists.makers.length} maker(s), from ${from} (updated ${new Date(lists.updated * 1000).toISOString()})`);
  } else console.log(`block lists: not written (${process.env.BITPORTAL_LISTS === "off" ? "BITPORTAL_LISTS=off" : "no relay answered and the site has none"})`);
}
const { stampBuild, stampPage } = await import(join(root, "vendor/nswp/nswp-core.js"));
const served = readFileSync(join(out, "vercel.json"), "utf8");
const pages = (dir) => readdirSync(dir).flatMap((name) => (statSync(join(dir, name)).isDirectory() ? pages(join(dir, name)) : name.endsWith(".html") ? [join(dir, name)] : []));
for (const page of pages(out)) writeFileSync(page, stampPage(readFileSync(page, "utf8"), `${kit ?? "0"} bitportal ${pkg.version}`, served));
stampBuild(readdirSync(out, { recursive: true }), n => readFileSync(join(out, n)), (n, data) => writeFileSync(join(out, n), data));
// Nothing unhashed is kept for good: every file under /chunks/ is under one caching rule, and each kept for good is
// named by its content (scripts/kept-for-good.mjs).
const chunkFaults = keptForGoodFaults(out);
if (chunkFaults.length) throw new Error(`Kept for good, and must not be:\n${chunkFaults.join("\n")}`);
if (!shellMenu) console.log("\nThe shell's menu is OFF in this build (BITPORTAL_SHELL_MENU=0). It is a trial's comparison build and must not be deployed: `npm run deploy` refuses it.\n");
console.log(`built dist/ (BitPortal ${pkg.version})`);
// Everything is written, so it ends here, with the code it has. A relay that never answers the closing of its connection
// (the block lists, above) would keep it standing, with the machine's lock in hand (2026-12-25). A fault above has thrown.
process.exit();
