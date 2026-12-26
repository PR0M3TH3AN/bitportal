// Into Cyberspace by a press on the room's door, and how it went: a door that did nothing is a fault, a slow machine is
// not. Waits for Cyberspace's own sign that it is there and not for a set time, a minute and a half at most.
/**
 * `press` makes the press; `ev` runs a function in the room; `until` asks again until something is given, or its time is up.
 * `how` is "there"; "nothing" (ten seconds, and the room never set off); "turned back" (it set off, and the room stands
 * there again: a crossing not ready in 15 s is undone, src/walk/place-change.ts); or "still going".
 */
export async function intoCyberspace({ press, ev, until }) {
  const now = () => ev(() => { const t = window.__bitportalTest; return { inside: !!t.cyberspace?.()?.inside, crossing: t.crossing?.() ?? null }; });
  const pressed = await press();
  const from = Date.now();
  const seconds = () => Math.round((Date.now() - from) / 100) / 10;
  if (!pressed) return { how: "nothing", why: "the door was never on the screen to press", seconds: 0 };
  const away = (s) => s.inside || (s.crossing !== null && s.crossing !== "none");
  if (!(await until(async () => away(await now()), 10000))) return { how: "nothing", why: "pressed, and the room didn't set off in ten seconds", seconds: seconds() };
  const over = await until(async () => { const s = await now(); return s.inside ? "there" : s.crossing === "none" ? "turned back" : null; }, 90000);
  return { how: over || "still going", seconds: seconds() };
}
