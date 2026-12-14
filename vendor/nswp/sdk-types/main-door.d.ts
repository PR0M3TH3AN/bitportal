/**
 * The door to the visitor's main place, drawn as no other door is (docs/plans/the-cyberspace-door.md). The owner,
 * 2026-12-08: "a cyber art-deco hyperspace door", "with the warm neon".
 *
 * Which door: the one whose address is the main place the kit already offers as the Travel tab's first row
 * (`arrival.mainPlace()`: the client's, as its arrival said, or this world's own `configure({ defaultMain })`). The kit
 * never names a client: whatever a client's main place is gets this door, wherever a door leads there.
 *
 * What it is: a round arch of brushed metal, 1.25 times as tall as a standard door (`MAIN_DOOR_SCALE`), with a lower
 * arch standing either side of it like wings and three stepped spires on its crown, every edge a line of warm neon.
 * Inside, hyperspace: streaks of blue-white light rushing out of a dark centre. The tunnel is drawn as depth behind the
 * opening, found along each eye's own line through it, so walking round the door turns the tunnel, and in a headset
 * the depth is each eye's own.
 */
import * as THREE from "three";
import { leadsToMainPlace } from "./main-place.js";
export { leadsToMainPlace };
export { MAIN_DOOR_HEIGHT, MAIN_DOOR_HYPERSPACE, MAIN_DOOR_NEON, MAIN_DOOR_SCALE, MAIN_DOOR_SIGN_HEIGHT, MAIN_DOOR_SPRING } from "./gate-size.js";
/** How much of the tunnel is drawn: `full` at a desk and in a headset, `light` on a phone (fewer streaks, the same look). */
export type MainDoorDetail = "full" | "light";
/** A phone's touch screen with nothing to hover: the lighter tunnel, unless in a headset. */
export declare function mainDoorDetail(presenting?: boolean): MainDoorDetail;
/**
 * The main place's door frame, built once and shared (`addMainDoorFrame`, models.ts): one shape, with its neon as the
 * alloy's lights, so the whole frame is one draw. Draw it in alloy (alloy.ts), lit warm.
 */
export declare function mainDoorFrameGeometry(): THREE.BufferGeometry;
/**
 * Hyperspace, for the opening (a plane `PORTAL_WIDTH` by `MAIN_DOOR_HEIGHT`, centred on its own origin): streaks of
 * light on the inside of a tunnel behind it, found along the eye's line through each point, so the tunnel turns as the
 * visitor walks round and runs away from whichever side they look from. Its uniforms: `uTime` (held while the visitor
 * wants things still), `uAim`, and `uLayers`, how many walls of streaks (3 full, 2 light).
 */
export declare function hyperspaceMaterial(detail?: MainDoorDetail): THREE.ShaderMaterial;
/** Whether the visitor wants things still (`prefers-reduced-motion`, or the motion setting in their look): asked a few times a second at most. */
export declare function mainDoorStill(): () => boolean;
/** The warm neon, as a colour. */
export declare const mainDoorNeon: () => THREE.Color;
