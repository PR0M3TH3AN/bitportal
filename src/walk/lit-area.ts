/**
 * A button painted on one of Cyberspace's boards has no mesh of its own to grow when it is pointed at, only the place a
 * ray meets, which is never drawn (`hitArea`, cyberspace.ts): made larger, nothing was to be seen. So its place lights
 * instead, in the button's own shape, with a mouse as with a hand. Drawn only while it is lit: one plane, by the same
 * program as the boards, its picture made the first time.
 */
import * as THREE from "three";

/** How much light: enough to see which button it is, and still to read its words. */
export const LIT = 0.22;

interface Shape { w: number; h: number; round: number }
const pictures = new Map<string, THREE.CanvasTexture>();
const pictureOf = ({ w, h, round }: Shape): THREE.CanvasTexture => {
  const key = `${w}:${h}:${round}`;
  let map = pictures.get(key);
  if (!map) {
    const c = document.createElement("canvas");
    [c.width, c.height] = [Math.ceil(w / 2), Math.ceil(h / 2)];
    const x = c.getContext("2d")!;
    x.fillStyle = "#fff";
    x.beginPath();
    x.roundRect(0, 0, c.width, c.height, round / 2);
    x.fill();
    map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    pictures.set(key, map);
  }
  return map;
};

/** `mesh` stands over a button painted this large, in its board's pixels, its corners this round. */
export function litAs<M extends THREE.Mesh>(mesh: M, w: number, h: number, round = 0): M {
  mesh.userData.litAs = { w, h, round } satisfies Shape;
  return mesh;
}

/** Lights the button `mesh` stands over, or puts its light out. False where it stands over none: it is a thing itself. */
export function light(mesh: THREE.Object3D, on: boolean): boolean {
  const shape = mesh.userData.litAs as Shape | undefined;
  if (!shape) return false;
  const m = (mesh as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>).material;
  if (on && !m.map) {
    Object.assign(m, { map: pictureOf(shape), transparent: true, opacity: LIT, depthWrite: false, fog: false });
    m.needsUpdate = true;
    mesh.renderOrder = 1;
  }
  m.visible = on;
  return true;
}
