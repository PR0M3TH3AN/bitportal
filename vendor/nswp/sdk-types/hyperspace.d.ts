/**
 * Hyperspace between two worlds: the streaks and stars round a visitor from the door they go into to the one they come out
 * of (docs/wormhole-crossing.md, "The same stars all the way"). Several pages draw it one after the other: the world being
 * left (wormhole.ts), the browser between the two (BitBrowser), and the world arrived at, before its own scene is there
 * (arrive.ts). So that they show one thing, the pattern, its pace and its moment are written here once, with no
 * three.js. A page that draws it by itself takes stars.ts.
 *
 * Its moment is the clock of the day: two pages agree with nothing passed on about the visitor.
 */
/** How the streaks move: always at this pace, waiting or not. */
export declare const HYPERSPACE: {
    /** The pattern's time for each second of the day's: streaks pass at 4 to 5 metres a second, about half as fast as in the main door. */
    readonly pace: 0.5;
    /** The pattern's time starts again at 0 here, for the shader's precision (each 68 minutes, a single step). */
    readonly loop: 2048;
    /** The streaks' own blue: the main door's (`MAIN_DOOR_HYPERSPACE`, gate-size.ts; a test holds them the same). */
    readonly blue: "#5aa8ff";
    /** Walls of streaks drawn in a headset. */
    readonly layers: 2;
    /** The pattern's own ground, as sRGB: drawn plain until its program is ready, so that nothing goes dark. */
    readonly ground: readonly [30, 64, 100];
    /** The most a drawing's own clock may be from the day's before it goes there at once: after a pause, say. */
    readonly slack: 0.05;
};
/** The pattern's time (`uTime`) at a moment of the day, in milliseconds since 1970. */
export declare const hyperspaceTime: (ms: number) => number;
/**
 * A drawing's own clock, for each frame's `uTime`: moved on evenly by the frame's own seconds, and kept to the day's.
 * Asking the day alone for each frame would show in the streaks how late in its turn each frame was drawn.
 * Someone who asked for less motion has them stand still, at 0 on every page.
 */
export declare function hyperspaceClock(day?: () => number): (seconds: number, moving: boolean) => number;
/** Both the main doorway and the view inside its particle field use this exact distribution.
 * The opening casts from the pane, the surrounding view from each tracked eye. */
export declare const hyperspaceField = "\n      float hash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }\n      vec3 hyperspace(vec3 D, vec2 o, float axial, bool surrounding){\n        float into = abs(D.z) + 1e-4;\n        vec2 dxy = D.xy;\n        vec3 c = uBlue * 0.05;\n        float a = dot(dxy, dxy) + 1e-6;\n        for (int i = 0; i < 3; i++) {\n          if (float(i) >= uLayers) break;\n          float fi = float(i);\n          float R = 1.5 + fi * 0.75;\n          float b = dot(o, dxy);\n          float cc = dot(o, o) - R * R;\n          float t = (-b + sqrt(max(b * b - a * cc, 0.0))) / a;\n          vec2 q = o + dxy * t;\n          // Signed distance keeps the same particles continuous through the side view.\n          float w = surrounding ? axial + t * D.z : t * into;\n          float ang = atan(q.y, q.x) / 6.2831853 + 0.5;\n          float N = 70.0 + fi * 40.0;\n          float cell = floor(ang * N);\n          float h = hash(cell + fi * 101.0);\n          float across = abs(fract(ang * N) - 0.5);\n          float line = 1.0 - smoothstep(0.0, 0.18, across);\n          float seg = fract(w * (0.07 + 0.05 * h) + uTime * (0.55 + 0.6 * h) + h * 9.0);\n          float streak = (1.0 - smoothstep(0.0, 0.42, seg)) * smoothstep(0.0, 0.03, seg) * step(0.35, h);\n          float fade = exp(-abs(w) * 0.045);\n          if (!surrounding) fade *= smoothstep(0.0, 1.2, w);\n          vec3 tint = mix(uBlue * 1.25, vec3(0.85, 0.94, 1.0), streak * streak * 0.6 + 0.1 * h);\n          c += tint * line * streak * fade * (1.1 - fi * 0.22);\n          // Diffuse blue light only. No opaque surface at the particle radii.\n          c += uBlue * 0.05 * fade * (1.0 - fi * 0.3);\n        }\n        // Far away, down the axis: a dark heart with a few still stars.\n        float far = 1.0 - smoothstep(0.0, 0.35, length(dxy) / into);\n        vec2 sp = D.xy / into * 45.0;\n        vec2 sc = floor(sp);\n        float star = step(0.9, hash(sc.x + sc.y * 57.0)) * (1.0 - smoothstep(0.0, 0.12, length(fract(sp) - 0.5)));\n        c = mix(c, vec3(0.0, 0.005, 0.02) + star * vec3(0.55, 0.7, 1.0) * 0.5, far * 0.85);\n        return c;\n      }";
