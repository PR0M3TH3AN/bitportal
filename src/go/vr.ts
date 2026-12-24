/**
 * The Airlock in a headset, for a world's own doors (docs/plans/airlock-in-vr.md, step 4). A world isn't BitPortal's to
 * draw in, so its doors come here, to `/go/`, as a page. Arrived at from a headset (the request's `immersive`), this
 * page puts up the same crossing chamber and card as the room's doors (`walk/vr-airlock.ts`), and the visitor crosses
 * there without taking the headset off.
 *
 * It is loaded only for such a visitor: three.js and the kit's chamber are the shared 3D chunk, which a desk or phone
 * visitor's `/go/` never fetches. The session starts with no press where the browser grants one (`sessiongranted`,
 * which BitBrowser gives a page it carried); otherwise the kit offers "Back into VR", and staying on the screen is the
 * flat Airlock, as it always was.
 */
import * as THREE from "three";
import { addViewControls, createCrossing, createLeadHand } from "nswp-sdk/three";
import { poseOf } from "../shared/hand-pose.js";
import { createHandPointer } from "../shared/hand-pointer.js";
import type { Controls } from "nswp-sdk/ui";
import type { AirlockRequest, Issue } from "@nswp/core";
import { crossInVr, moveWhileHeld, type HeldMove, type VrCrossingResult } from "../walk/vr-airlock.js";
import type { DoorAssessment } from "../shared/airlock-core.js";

const ACCENT = 0x3df2a0;
const INK = "#f2f3f6";
/** How long the browser is given to grant a session, or the visitor to answer the offer, before the flat page goes on. */
const OFFER_MS = 120_000;

/** What the headset path came to: the visitor went, went back, or the flat page goes on (and why). */
export type HeadsetOutcome = { went: true } | { back: true } | { flat: string };

export interface GoTestHooks {
  state: { xr: string; moved?: HeldMove; outcome?: HeadsetOutcome };
  card?: { read(): unknown; whereIs(target: string): [number, number, number] | null };
  /** The line and dot: which hand, whether shown, where the dot is (trials/hand-pointer.mjs). */
  pointing?: () => { hand: number | null; shown: boolean; dot: number[] };
  device?: unknown;
  /** The visitor's rig and eyes, for a trial to point the made-up controllers from. */
  view?: { rig: unknown; camera: unknown };
}

/**
 * Cross in the headset, if there is one to be in. Resolves `{ flat }` where the flat page should go on: no headset
 * session came (declined, refused, or the browser can't), or the door is one the card doesn't draw. The session is
 * ended first then, and the page is asked, not gone straight through: they stopped.
 */
export async function crossInHeadset(o: {
  controls: Controls;
  req: AirlockRequest;
  assessing: Promise<DoorAssessment | { fatal: Issue }>;
  self: string;
  entry?: string;
  emulate: boolean;
}): Promise<HeadsetOutcome> {
  const hooks: GoTestHooks = { state: { xr: "idle" } };
  (window as unknown as { __bitportalTest?: GoTestHooks }).__bitportalTest = hooks;
  if (o.emulate) {
    // Test aid for people without a headset: pretend to be a Meta Quest 3, as the room does.
    const { XRDevice, metaQuest3 } = await import("iwer");
    const device = new XRDevice(metaQuest3, { stereoEnabled: false });
    device.installRuntime({ forceInstall: true });
    hooks.device = device;
  }
  if (!navigator.xr || !(await navigator.xr.isSessionSupported("immersive-vr").catch(() => false))) return { flat: "no-headset" };

  // ------------------------------------------------------------- the scene: the chamber, and the visitor's hands
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.xr.enabled = true;
  // Only the headset draws it: the screen goes on showing the page underneath.
  renderer.domElement.hidden = true;
  document.body.append(renderer.domElement);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07080b);
  const camera = new THREE.PerspectiveCamera(70, 1, 0.05, 100);
  const rig = new THREE.Group();
  rig.add(camera);
  scene.add(rig);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x223344, 1.2));
  const handPointer = createHandPointer(scene);
  const crossing = createCrossing({ style: "wormhole", scene, camera, accent: ACCENT, textColor: INK, keep: [rig, handPointer.group], session: () => renderer.xr.getSession() });
  hooks.view = { rig, camera };
  hooks.pointing = () => ({ hand: handPointer.hand, shown: handPointer.group.visible, dot: handPointer.group.getObjectByName("nswp-press-dot")!.getWorldPosition(new THREE.Vector3()).toArray() });
  hooks.card = { read: () => crossing.read(), whereIs: (t) => crossing.whereIs(t) };

  const raycaster = new THREE.Raycaster();
  // With both hands pointing, the card's lit row is the pressing hand's (the kit's lead hand, kit 0.164.0).
  const lead = createLeadHand();
  const hands = [0, 1].map((i) => {
    const hand = renderer.xr.getController(i);
    rig.add(hand);
    hand.addEventListener("selectstart", () => lead.pressed(i));
    handPointer.watch(hand, i);
    // A press on the card: the trigger, or a pinch.
    hand.addEventListener("select", () => {
      raycaster.setFromXRController(hand);
      const hit = crossing.pick(raycaster);
      if (hit) crossing.press(hit);
    });
    return hand;
  });

  const started = performance.now();
  let lastT = 0;
  crossing.warm(renderer);
  const drawWorld = () => renderer.render(scene, camera);
  renderer.setAnimationLoop(() => {
    const t = (performance.now() - started) / 1000;
    const dt = Math.min(t - lastT, 0.1);
    lastT = t;
    let aimed: string | null = null;
    // The lead hand first, the other only where the lead points at nothing: one row lit, the first found.
    for (const i of lead.order(hands.map(poseOf), t)) {
      raycaster.setFromXRController(hands[i]!);
      aimed = crossing.pick(raycaster);
      if (aimed) {
        handPointer.on(raycaster, i, true);
        break;
      }
    }
    handPointer.draw(dt, camera);
    crossing.aim(aimed);
    crossing.update(t, dt);
    crossing.renderFrame(renderer, drawWorld);
  });

  // ------------------------------------------------------------- the session: granted, or offered
  const session = await new Promise<XRSession | null>((resolve) => {
    let done = false;
    const finish = (s: XRSession | null) => {
      if (done) return;
      done = true;
      resolve(s);
    };
    renderer.xr.addEventListener("sessionstart", () => finish(renderer.xr.getSession()));
    setTimeout(() => finish(null), OFFER_MS);
    void addViewControls(o.controls, {
      renderer,
      rig,
      camera,
      arrived: { title: "The Airlock" },
      onState: (s) => (hooks.state.xr = s),
      // The offer answered with no session: they would rather see the page.
      onOffer: (showing) => {
        if (!showing) setTimeout(() => finish(renderer.xr.getSession()), 0);
      },
    }).then((supported) => {
      if (!supported) finish(null);
    });
  });
  const end = async (outcome: HeadsetOutcome): Promise<HeadsetOutcome> => {
    try {
      await renderer.xr.getSession()?.end();
    } catch {
      /* already ended */
    }
    renderer.setAnimationLoop(null);
    renderer.domElement.remove();
    hooks.state.outcome = outcome;
    return outcome;
  };
  if (!session) return end({ flat: "no-session" });

  // ------------------------------------------------------------- the crossing
  const address = o.req.url ?? "";
  let host = address;
  try {
    host = new URL(address).host;
  } catch {
    /* said as given */
  }
  await crossing.leave({ title: host, address });
  let result: VrCrossingResult;
  try {
    result = await crossInVr({
      crossing,
      airlock: location.href,
      self: o.self,
      assess: () => o.assessing,
      ...(o.entry ? { entry: o.entry } : {}),
      move: (arrival, real, a) => moveWhileHeld(arrival, real, a, () => renderer.xr.getSession(), (m) => (hooks.state.moved = m), () => {
        // They went back while the world was still on its way: back to the world they came from, as at the card's Back.
        hooks.state.outcome = { back: true };
        history.back();
      }),
    });
  } catch {
    return end({ flat: "failed" });
  }
  if ("went" in result) {
    hooks.state.outcome = result;
    return result;
  }
  if ("back" in result) {
    // Back to the world they came from, with the session still held: BitBrowser carries it there.
    hooks.state.outcome = result;
    history.back();
    return result;
  }
  return end(result);
}
