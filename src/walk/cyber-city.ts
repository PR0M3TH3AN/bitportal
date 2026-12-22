/**
 * The city on Cyberspace's horizon, behind where a visitor arrives (the owner, 2026-12-21, from three pictures: the
 * city, a ringed planet or a setting sun). That way there is no hall, and nothing stood there: only the floor's lines.
 *
 * Lines alone, one draw, with nothing to press and nothing that moves. It stands past where the fog ends, so it keeps
 * its own colours; looking away from it, it isn't drawn at all.
 */
import * as THREE from "three";

const BLUE = "#2a9ad8";
const AMBER = "#ffb65c";
/** Metres from the middle of the crossing to the nearest towers. */
export const CITY_AT = 135;

/** The towers as pairs of points, each with its colour: the same city for everyone, every time. */
export function cityLines(): { at: number[]; colour: number[] } {
  const at: number[] = [];
  const colour: number[] = [];
  const line = (a: [number, number, number], b: [number, number, number], c: THREE.Color, k: number): void => {
    at.push(...a, ...b);
    for (let i = 0; i < 2; i++) colour.push(c.r * k, c.g * k, c.b * k);
  };
  let seed = 7;
  const some = (): number => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const blue = new THREE.Color(BLUE);
  const amber = new THREE.Color(AMBER);
  // Tallest in the middle, and one lit in the amber of the way in.
  for (let i = -11; i <= 11; i++) {
    const w = 5 + some() * 4;
    const x = i * 9.5 + some() * 3;
    const z = some() * 22;
    const h = (9 + some() * 16) * (1.7 - Math.abs(i) / 9);
    const lit = i === 1;
    const c = lit ? amber : blue;
    const k = lit ? 1 : 0.75;
    const l = x - w / 2;
    const r = x + w / 2;
    const d = z + w;
    for (const side of [l, r]) {
      line([side, 0, z], [side, h, z], c, k);
      line([side, h, z], [side, h, d], c, k * 0.6);
    }
    line([l, h, z], [r, h, z], c, k);
    line([l, h, d], [r, h, d], c, k * 0.6);
    // Lit floors, here and there.
    for (let y = 3; y < h - 1; y += 3) if (some() > 0.35) line([l + 1, y, z], [l + 1 + some() * (w - 2), y, z], c, k * 0.55);
    if (Math.abs(i) % 4 === 1) line([x, h, z], [x, h + 7, z], c, k);
  }
  return { at, colour };
}

export function cyberCity(): THREE.LineSegments {
  const { at, colour } = cityLines();
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colour, 3));
  const city = new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ vertexColors: true, fog: false }));
  city.name = "cyberspace-city";
  city.position.z = CITY_AT;
  city.raycast = () => {};
  return city;
}
