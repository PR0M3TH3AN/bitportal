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
/** Both the main doorway and the view inside its particle field use this exact distribution.
 * The opening casts from the pane, the surrounding view from each tracked eye. */
export declare const hyperspaceField = "\n      float hash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }\n      vec3 hyperspace(vec3 D, vec2 o, float axial, bool surrounding){\n        float into = abs(D.z) + 1e-4;\n        vec2 dxy = D.xy;\n        vec3 c = uBlue * 0.05;\n        float a = dot(dxy, dxy) + 1e-6;\n        for (int i = 0; i < 3; i++) {\n          if (float(i) >= uLayers) break;\n          float fi = float(i);\n          float R = 1.5 + fi * 0.75;\n          float b = dot(o, dxy);\n          float cc = dot(o, o) - R * R;\n          float t = (-b + sqrt(max(b * b - a * cc, 0.0))) / a;\n          vec2 q = o + dxy * t;\n          // Signed distance keeps the same particles continuous through the side view.\n          float w = surrounding ? axial + t * D.z : t * into;\n          float ang = atan(q.y, q.x) / 6.2831853 + 0.5;\n          float N = 70.0 + fi * 40.0;\n          float cell = floor(ang * N);\n          float h = hash(cell + fi * 101.0);\n          float across = abs(fract(ang * N) - 0.5);\n          float line = 1.0 - smoothstep(0.0, 0.18, across);\n          float seg = fract(w * (0.07 + 0.05 * h) + uTime * (0.55 + 0.6 * h) + h * 9.0);\n          float streak = (1.0 - smoothstep(0.0, 0.42, seg)) * smoothstep(0.0, 0.03, seg) * step(0.35, h);\n          float fade = exp(-abs(w) * 0.045);\n          if (!surrounding) fade *= smoothstep(0.0, 1.2, w);\n          vec3 tint = mix(uBlue * 1.25, vec3(0.85, 0.94, 1.0), streak * streak * 0.6 + 0.1 * h);\n          c += tint * line * streak * fade * (1.1 - fi * 0.22);\n          // Diffuse blue light only. No opaque surface at the particle radii.\n          c += uBlue * 0.05 * fade * (1.0 - fi * 0.3);\n        }\n        // Far away, down the axis: a dark heart with a few still stars.\n        float far = 1.0 - smoothstep(0.0, 0.35, length(dxy) / into);\n        vec2 sp = D.xy / into * 45.0;\n        vec2 sc = floor(sp);\n        float star = step(0.9, hash(sc.x + sc.y * 57.0)) * (1.0 - smoothstep(0.0, 0.12, length(fract(sp) - 0.5)));\n        c = mix(c, vec3(0.0, 0.005, 0.02) + star * vec3(0.55, 0.7, 1.0) * 0.5, far * 0.85);\n        return c;\n      }";
/** Shared only while the physical gate is alive. Carry its exact phase into the crossing. */
export declare const hyperspaceClocks: WeakMap<THREE.Object3D<THREE.Object3DEventMap>, () => number>;
/**
 * Hyperspace, for the opening (a plane `PORTAL_WIDTH` by `MAIN_DOOR_HEIGHT`, centred on its own origin): streaks of
 * light on the inside of a tunnel behind it, found along the eye's line through each point, so the tunnel turns as the
 * visitor walks round and runs away from whichever side they look from. Its uniforms: `uTime` (held while the visitor
 * wants things still), `uAim`, and `uLayers`, how many walls of streaks (3 full, 2 light).
 */
export declare function hyperspaceMaterial(detail?: MainDoorDetail): THREE.ShaderMaterial;
/**
 * The frame with its neon and the opening, as one geometry, so the door is drawn in one call where it was two (the
 * orchestrator, 2026-12-15: a door the kit stands in every world should cost as little as it can). A vertex attribute,
 * `part`, says which: 0 the frame, 1 the opening (a plane `PORTAL_WIDTH` by `MAIN_DOOR_HEIGHT`, standing on the floor).
 * Drawn in `mainDoorMaterial`. Built once and shared.
 */
export declare function mainDoorGeometry(): THREE.BufferGeometry;
/**
 * The main place's door in one material: the frame in alloy (alloy.ts, lit warm, its neon pulsing), the opening in
 * hyperspace (`hyperspaceMaterial`), chosen by `part` (`mainDoorGeometry`). Its uniforms are both of theirs, the
 * hyperspace's clock as `uHyperTime` (held while the visitor wants things still) beside the alloy's `uTime`, and one
 * `uAim` for both. Drawn on both sides, as the opening is.
 */
export declare function mainDoorMaterial(detail?: MainDoorDetail): THREE.ShaderMaterial;
/** Whether the visitor wants things still (`prefers-reduced-motion`, or the motion setting in their look): asked a few times a second at most. */
export declare function mainDoorStill(): () => boolean;
/** The warm neon, as a colour. */
export declare const mainDoorNeon: () => THREE.Color;
