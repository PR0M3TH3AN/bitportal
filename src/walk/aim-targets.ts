import type { Object3D } from "three";

/** Rebuild the first-hit lookup only when doors change. Both hands use the same
 * ordered list. Visibility is live, including when the room itself is hidden. */
export function aimTargets<T extends { readonly mesh: Object3D | null }>() {
  const byMesh = new Map<Object3D, T>();
  const showing: Object3D[] = [];
  const previous: T[] = [];

  function collect(targets: readonly T[]) {
    showing.length = 0;
    let changed = previous.length !== targets.length;
    let parent: Object3D | null = null;
    let visible = true;
    for (let i = 0; i < targets.length; i++) {
      const target = targets[i]!;
      if (target !== previous[i]) changed = true;
      const mesh = target.mesh;
      if (!mesh?.visible) continue;
      // The buttons of a board share all ancestors. Never reuse this result
      // across calls, even when the list has not changed.
      if (mesh.parent !== parent) {
        parent = mesh.parent;
        visible = true;
        for (let at = parent; at; at = at.parent) {
          if (!at.visible) { visible = false; break; }
        }
      }
      if (visible) showing.push(mesh);
    }
    if (changed) {
      byMesh.clear();
      previous.length = targets.length;
      for (let i = 0; i < targets.length; i++) {
        const target = previous[i] = targets[i]!;
        if (target.mesh && !byMesh.has(target.mesh)) byMesh.set(target.mesh, target);
      }
    }
    return showing;
  }

  return { byMesh, showing, collect };
}
