/** Independent of the plate fonts. Even reading navigator.xr can fail. */
export async function supportsVr(): Promise<boolean> {
  try {
    return navigator.xr ? await navigator.xr.isSessionSupported("immersive-vr") : false;
  } catch {
    return false;
  }
}

/** The direct visit already needs the module. Start it while the room is built.
 * Only code gets a head start. The trip still reads current data on entry.
 * A failed early request leaves the normal askAgain loader available. */
export function onArrival<T>(direct: boolean, load: () => Promise<T>): () => Promise<T> {
  if (!direct) return load;
  let first: Promise<T> | undefined = load();
  void first.catch(() => { first = undefined; });
  return () => first ?? load();
}
