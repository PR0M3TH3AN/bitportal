/**
 * The place a world stands in: a sky, a ground ruled with light that runs to
 * the horizon, a skyline, and dust in the air.
 *
 * It is the look of the reference worlds, of a home drawn by `createHome`, and
 * of BitPortal's room: one place to change it for all of them. A dozen draw
 * calls, no textures, nothing fetched.
 *
 *   const environment = createEnvironment("#3df2a0");
 *   scene.add(environment.group);
 *   // each frame: environment.update(t)
 *
 * It needs a camera that sees a long way: set the far plane to 700 or more.
 */
import * as THREE from "three";
export interface Environment {
    group: THREE.Group;
    /** Call each frame with seconds since the start. Pass 0 always to keep it still. */
    update(t: number): void;
}
export interface EnvironmentOptions {
    /** The colour of the ground the grid is drawn on, and of the night above it. Dark by default. */
    ground?: THREE.ColorRepresentation;
    /** Metres round the middle that the nearest towers of the skyline keep well back from. */
    clear?: number;
    /** Draw the skyline. Default true. */
    skyline?: boolean;
    /** Draw dust drifting in the air near the middle. Default true. */
    dust?: boolean;
    /** Draw the constellations that come and go among the stars. Default true. */
    constellations?: boolean;
    /** Any number: it turns the sky, so two worlds don't share one. Taken from the colours when left out. */
    seed?: number;
    /**
     * Where the ringed world hangs, for a place that wants to say: degrees to
     * the right of the way in (negative for left), degrees above the horizon,
     * and how big it is next to its usual size.
     */
    planet?: {
        turn?: number;
        height?: number;
        size?: number;
    };
}
/** The ground colour this look is drawn on unless a place asks for another. */
export declare const GROUND = 263947;
/**
 * When the sky is drawn: after everything opaque, and before the Airlock chamber's own parts (`CHAMBER_ORDER`, 10,000,
 * drawn on a depth cleared for them). It lies at the far plane and is tested against what is already drawn, so it is
 * worked out only where it shows: through a hall's windows, not under its walls. Drawn first, it was worked out for
 * every pixel of both eyes and then covered: a fifth of the Cathedral's frame on the graphics card (2026-12-15).
 * Overlays that ignore depth are all transparent, so they are drawn after it whatever their order.
 */
export declare const SKY_ORDER = 9999;
/**
 * Shapes placed many times, as one geometry: each copy's positions turned by its placement, its normals by the
 * placement's own 3 × 3 (as the alloy's `mat3(modelMatrix * instanceMatrix) * normal` did, so it shades exactly as an
 * InstancedMesh of it did), and everything else copied. Every shape has the same attributes, and none is indexed.
 */
export declare function bakePlaced(parts: {
    geometry: THREE.BufferGeometry;
    at: THREE.Matrix4[];
}[]): THREE.BufferGeometry;
export declare function createEnvironment(accent: THREE.ColorRepresentation, opts?: EnvironmentOptions): Environment;
