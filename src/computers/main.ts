/**
 * The visitor's own computers, a page of their own (NSWP docs/backlog/your-computers-in-every-world.md): a terminal on
 * each, in a panel, at a desk and in a headset. The same rows and the same code as the room's (walk/computers.ts),
 * here with a tab of their own, "Your computers".
 *
 * A page of its own so it can be opened over any world by the visitor's own client, never by the world:
 * BitBrowser opens it in a tab of its own, which no world can reach (BitBrowser docs/your-computers.md). The signer
 * is BitLogin's quiet one and the list is this site's, as in the room. Nothing here is told to any world.
 *
 * The scene is the least there can be for a panel to hang in: a dark room, the visitor's eyes, their hands in a
 * headset. At a desk a press on a panel is a ray from the mouse; in a headset, from a hand.
 */
import * as THREE from "three";
import { addViewControls, createConsole, createLeadHand, createPanels } from "nswp-sdk/three";
import { createHandPointer } from "../shared/hand-pointer.js";
import { poseOf } from "../shared/hand-pose.js";
import { createControls } from "nswp-sdk/ui";
import { mountMenu, portHere } from "nswp-sdk/menu";
import { addComputers } from "../walk/computers.js";
import { loadSettings } from "../shared/settings.js";
import { signIn } from "../shared/session.js";

const ACCENT = 0x3df2a0;
const INK = "#f2f3f6";
const SECTION = "computers";

interface ComputersTestHooks {
  state: { xr: string; ready: boolean };
  /** What the hands lit last frame, in a headset, and which hand leads (the kit's lead hand): for a trial. */
  aimed?: { console: string | null; panel: string | null; lead: number | null };
  /** The line and dot: which hand, whether shown, where the dot is (trials/hand-pointer.mjs). */
  pointing?: { hand: number | null; shown: boolean; dot: number[] };
  computers?: ReturnType<typeof addComputers>;
  panels?: unknown;
  console?: unknown;
  device?: unknown;
  view?: { rig: unknown; camera: unknown };
}
const hooks: ComputersTestHooks = { state: { xr: "idle", ready: false } };
(window as unknown as { __bitportalTest?: ComputersTestHooks }).__bitportalTest = hooks;

async function start(): Promise<void> {
  if (new URLSearchParams(location.search).get("xr") === "emulate") {
    // Test aid for people without a headset: pretend to be a Meta Quest 3, as the room does.
    const { XRDevice, metaQuest3 } = await import("iwer");
    const device = new XRDevice(metaQuest3, { stereoEnabled: false });
    device.installRuntime({ forceInstall: true });
    hooks.device = device;
  }
  const settings = loadSettings();
  const controls = createControls({ title: "Your computers", address: location.host, theme: { accent: `#${ACCENT.toString(16).padStart(6, "0")}` } });
  mountMenu(portHere(controls));

  // ------------------------------------------------------------- the scene
  const stage = document.getElementById("stage")!;
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.xr.enabled = true;
  stage.append(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07080b);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 1.2));
  const floor = new THREE.Mesh(new THREE.CircleGeometry(6, 48), new THREE.MeshStandardMaterial({ color: 0x0d1016, roughness: 1 }));
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);
  const camera = new THREE.PerspectiveCamera(60, 1, 0.05, 100);
  camera.position.set(0, 1.6, 0);
  const rig = new THREE.Group();
  rig.add(camera);
  scene.add(rig);
  hooks.view = { rig, camera };
  const fit = () => {
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / Math.max(1, innerHeight);
    camera.updateProjectionMatrix();
  };
  fit();
  addEventListener("resize", fit);

  // Not kept: a terminal hangs where it is opened, and comes back after a refresh by the computers' own record.
  const panels = createPanels({ scene, camera, accent: ACCENT, textColor: INK, session: () => renderer.xr.getSession() });
  hooks.panels = panels;
  const xrConsole = createConsole(controls, { renderer, rig });
  scene.add(xrConsole.group);
  hooks.console = xrConsole;

  const computers = addComputers({
    controls,
    section: SECTION,
    empty: document.getElementById("none-yet")!,
    panels: () => panels,
    presenting: () => renderer.xr.isPresenting,
    relays: () => settings.relays,
    accent: ACCENT,
    // Signed in, the page is read again: who they are decides which computers are theirs.
    signIn: () => void signIn().then((ok) => (ok ? location.reload() : controls.say("You weren't signed in. Press Sign in to try again."))),
  });
  hooks.computers = computers;
  // Asked by the page that keeps the screen, which has this page in a window over a world: only whether, never which.
  (window as unknown as { terminalOpen?: () => boolean }).terminalOpen = () => computers.running();
  // A link its Bridge printed: offered to add, never added by the link alone.
  /**
   * `#open=<key>`, from the shell's menu over a world (src/shell/computers-window.ts): a terminal on that computer,
   * only one of theirs already on the list, by its own row, once the list is drawn (it waits for who is signed
   * in). The address is put back without it, so the same computer named again is heard again.
   */
  const openFrom = (hash: string): boolean => {
    const key = new URLSearchParams(hash.replace(/^#/, "")).get("open");
    if (key === null) return false;
    history.replaceState(null, "", location.pathname + location.search);
    if (!/^[0-9a-f]{64}$/.test(key)) return true;
    const id = `terminal-${key.slice(0, 12)}`;
    const until = Date.now() + 8000;
    const tryIt = (): void => {
      if (controls.has(id)) void controls.run(id);
      else if (Date.now() < until) setTimeout(tryIt, 150);
    };
    tryIt();
    return true;
  };
  if (location.hash && !openFrom(location.hash)) computers.fromAddress(location.hash);
  // And an address said while the page is up: a computer's link (in a headset, from the browser's own list of
  // links, say), or the shell's menu naming a computer to open a terminal on.
  addEventListener("hashchange", () => void (openFrom(location.hash) || computers.fromAddress(location.hash)));

  // ------------------------------------------------------------- presses: a mouse at a desk, a hand in a headset
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const pick = (): { on: "console" | "panel"; hit: string } | null => {
    const c = renderer.xr.isPresenting ? xrConsole.pick(raycaster) : null;
    if (c) return { on: "console", hit: c };
    const p = panels.pick(raycaster);
    return p ? { on: "panel", hit: p } : null;
  };
  const press = (h: ReturnType<typeof pick>) => {
    if (!h) return;
    if (h.on === "console") xrConsole.press(h.hit);
    else panels.press(h.hit);
  };
  const fromMouse = (e: PointerEvent) => {
    const r = renderer.domElement.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
  };
  let aimedByMouse: string | null = null;
  renderer.domElement.addEventListener("pointermove", (e) => {
    fromMouse(e);
    const h = pick();
    aimedByMouse = h?.on === "panel" ? h.hit : null;
  });
  renderer.domElement.addEventListener("pointerdown", (e) => {
    fromMouse(e);
    press(pick());
  });
  // With both hands pointing, what is lit is the pressing hand's (the kit's lead hand, kit 0.164.0).
  const lead = createLeadHand();
  const handPointer = createHandPointer(scene);
  const hands = [0, 1].map((i) => {
    const hand = renderer.xr.getController(i);
    rig.add(hand);
    hand.addEventListener("selectstart", () => lead.pressed(i));
    handPointer.watch(hand, i);
    hand.addEventListener("select", () => {
      raycaster.setFromXRController(hand);
      press(pick());
    });
    return hand;
  });

  const started = performance.now();
  let lastT = 0;
  renderer.setAnimationLoop(() => {
    const t = (performance.now() - started) / 1000;
    const dt = Math.min(t - lastT, 0.1);
    lastT = t;
    const presenting = renderer.xr.isPresenting;
    let aimedPanel: string | null = presenting ? null : aimedByMouse;
    let aimedConsole: string | null = null;
    // The lead hand first, the other only where the lead points at nothing: one thing lit, the console's or a panel's.
    if (presenting)
      for (const i of lead.order(hands.map(poseOf), t)) {
        raycaster.setFromXRController(hands[i]!);
        const h = pick();
        if (h?.on === "console") aimedConsole = h.hit;
        else if (h?.on === "panel") aimedPanel = h.hit;
        if (h) {
          handPointer.on(raycaster, i);
          break;
        }
      }
    if (presenting) handPointer.draw(dt, camera);
    else handPointer.hide();
    xrConsole.aim(aimedConsole);
    panels.aim(aimedPanel);
    if (presenting) hooks.pointing = { hand: handPointer.hand, shown: handPointer.group.visible, dot: handPointer.group.getObjectByName("nswp-press-dot")!.getWorldPosition(new THREE.Vector3()).toArray() };
    if (presenting) hooks.aimed = { console: aimedConsole, panel: aimedPanel, lead: lead.lead };
    xrConsole.update(dt, camera, presenting);
    panels.update(t, dt);
    renderer.render(scene, camera);
  });

  // ------------------------------------------------------------- the headset: granted with no press, or offered
  void addViewControls(controls, { renderer, rig, camera, arrived: { title: "Your computers" }, onState: (s) => (hooks.state.xr = s) });
  hooks.state.ready = true;
}

void start();
