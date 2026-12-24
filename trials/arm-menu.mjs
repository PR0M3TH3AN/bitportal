// The Menu on the forearm, reached as a visitor in a headset reaches it (kit 0.159.0 and later). With hands tracked, the
// console draws its Menu arch only while a palm is turned up toward the eyes, and the opened menu closes if that arm
// drops. So a trial looks down a little, turns the left palm up and keeps it there, finds the arch where the kit says
// (`whereIs`, NSWP 1812, by its words), and points the right hand at it and pulls the trigger: a press, not
// `setOpen(true)`.
//
// Every function takes `ev(fn, arg)`, which runs `fn(arg)` in the page that has `window.__bitportalTest` (the room's
// frame, or the page), and `wait(ms)`.

/** Looks down a little (15°) and turns the left palm up in front of the eyes, where it stays. */
export async function palmUp(ev, wait) {
  await ev(() => {
    const h = window.__bitportalTest;
    const s = Math.sin(Math.PI / 12);
    const c = Math.cos(Math.PI / 12);
    h.device.quaternion.x = -s; h.device.quaternion.y = 0; h.device.quaternion.z = 0; h.device.quaternion.w = c;
  });
  await wait(300);
  await ev(() => {
    const h = window.__bitportalTest;
    // The page's camera and the rig it stands in: `hooks.view` where the page gives it, or found under the console.
    let { rig, camera } = h.view ?? {};
    if (!camera || !rig) {
      let top = h.console.group;
      while (top.parent) top = top.parent;
      top.traverse((o) => { if (!camera && o.isPerspectiveCamera && o.parent && o.parent !== top) camera = o; });
      rig = camera.parent;
    }
    rig.updateMatrixWorld(true);
    const eyes = camera.getWorldPosition(camera.position.clone());
    const at = rig.worldToLocal(eyes.clone().set(eyes.x - 0.06, eyes.y - 0.3, eyes.z - 0.32));
    const ctl = h.device.controllers.left;
    ctl.position.x = at.x; ctl.position.y = at.y; ctl.position.z = at.z;
    ctl.quaternion.x = 0; ctl.quaternion.y = 0; ctl.quaternion.z = Math.SQRT1_2; ctl.quaternion.w = Math.SQRT1_2;
  });
}

/** Points the right controller at `at` ([x, y, z] in the world), from just below and beside the eyes. */
export async function pointRight(ev, at, from = [0.12, -0.2]) {
  await ev(([at, from]) => {
    const h = window.__bitportalTest;
    // The page's camera and the rig it stands in: `hooks.view` where the page gives it, or found under the console.
    let { rig, camera } = h.view ?? {};
    if (!camera || !rig) {
      let top = h.console.group;
      while (top.parent) top = top.parent;
      top.traverse((o) => { if (!camera && o.isPerspectiveCamera && o.parent && o.parent !== top) camera = o; });
      rig = camera.parent;
    }
    rig.updateMatrixWorld(true);
    const eyes = camera.getWorldPosition(camera.position.clone());
    const a = rig.worldToLocal(eyes.clone().set(eyes.x + from[0], eyes.y + from[1], eyes.z + (from[2] ?? 0)));
    const b = rig.worldToLocal(eyes.clone().set(at[0], at[1], at[2]));
    const d = b.clone().sub(a).normalize();
    const q = { x: d.y, y: -d.x, z: 0 };
    const w = 1 - d.z;
    const len = Math.hypot(q.x, q.y, q.z, w) || 1;
    const ctl = h.device.controllers.right;
    ctl.position.x = a.x; ctl.position.y = a.y; ctl.position.z = a.z;
    ctl.quaternion.x = q.x / len; ctl.quaternion.y = q.y / len; ctl.quaternion.z = q.z / len; ctl.quaternion.w = w / len;
  }, [at, from]);
}

/** A trigger, the right one's unless said, pulled and let go. */
export async function trigger(ev, wait, side = "right") {
  await ev((side) => window.__bitportalTest.device.controllers[side].updateButtonValue("trigger", 1), side);
  await wait(150);
  await ev((side) => window.__bitportalTest.device.controllers[side].updateButtonValue("trigger", 0), side);
  await wait(300);
}

/** Where the console's sheet draws `label` now ([x, y, z]), or null while it isn't drawn. */
export const whereIs = (ev, label) => ev((label) => window.__bitportalTest.console.sheet?.whereIs(label) ?? null, label);

/**
 * The Menu, opened by a press: the palm turned up, the arch found, pointed at and pressed. Gives where the arch was
 * (null if it never showed). `until(ask, ms)` asks again until it answers.
 */
export async function openArmMenu(ev, wait, until) {
  await palmUp(ev, wait);
  const opener = await until(() => whereIs(ev, "Menu"), 10000);
  if (!opener) return null;
  await pointRight(ev, opener);
  await wait(400);
  await trigger(ev, wait);
  return opener;
}

/** The made-up head, turned to look straight at `at` from `near` metres off: for a picture of the menu as it is read. */
export async function lookAt(ev, at, near = 0.55) {
  await ev(([at, near]) => {
    const h = window.__bitportalTest;
    // Found as `pointRight` finds them.
    let { rig, camera } = h.view ?? {};
    if (!camera || !rig) {
      let top = h.console.group;
      while (top.parent) top = top.parent;
      top.traverse((o) => { if (!camera && o.isPerspectiveCamera && o.parent && o.parent !== top) camera = o; });
      rig = camera.parent;
    }
    rig.updateMatrixWorld(true);
    const eyes = camera.getWorldPosition(camera.position.clone());
    const from = rig.worldToLocal(eyes.clone());
    const d = rig.worldToLocal(eyes.clone().set(at[0], at[1], at[2])).sub(from);
    const step = Math.max(0, d.length() - near);
    d.normalize();
    const head = h.device.position;
    head.x += d.x * step; head.y += d.y * step; head.z += d.z * step;
    const [yaw, pitch] = [Math.atan2(-d.x, -d.z) / 2, Math.asin(d.y) / 2];
    const q = h.device.quaternion;
    q.x = Math.cos(yaw) * Math.sin(pitch); q.y = Math.sin(yaw) * Math.cos(pitch); q.z = -Math.sin(yaw) * Math.sin(pitch); q.w = Math.cos(yaw) * Math.cos(pitch);
  }, [at, near]);
}
