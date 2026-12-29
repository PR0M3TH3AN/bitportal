/**
 * "brisk": a livelier way to move at a desk, for a world that asks for it (docs/controls-kit.md, "A brisk world").
 *
 * A world says `feel: () => "brisk"`, and at a desk the walk, the run and the jump are quicker, crouching goes lower,
 * crouching in the air pulls the feet up onto things, Alt walks slowly, and the right mouse button or Z looks closer.
 * It is the same in both desk ways, casual and intense. A phone and a headset move as they always do, and so does every
 * world that doesn't ask: `WALK_SPEED`, `JUMP_HEIGHT`, `CROUCH_DROP` and the rest are untouched.
 *
 * Every number is in `BRISK`. Below it are the parts, none of which knows of a page: the body (jumping, crouching,
 * falling, landing), the pace, a step made in parts, and the closer look. `createBrisk` puts them to keys and a camera.
 */
import { type Controls } from "./ui/model.js";
/** What a world may ask for. */
export type Feel = "brisk";
/** Metres, seconds, and metres a second. */
export declare const BRISK: {
    readonly walk: 3.6;
    /** Shift held. */
    readonly sprint: 6.5;
    /** Alt held. */
    readonly slow: 2.4;
    readonly crouched: 1.2;
    /** Swimming, whatever else is held. */
    readonly swim: 2.4;
    /** How quickly the pace changes on the ground, and in the air, in metres a second each second: a tenth of a second or so. */
    readonly grip: 50;
    readonly airGrip: 20;
    /** In water: whoever comes in at a sprint is down to a swimmer's pace in half a second. */
    readonly waterGrip: 8;
    /** The eye over the feet while crouched, and how long going down and getting up take. */
    readonly crouchEye: 0.75;
    readonly crouchDown: 0.4;
    readonly crouchUp: 0.2;
    /** How high a jump goes, and how hard it is pulled back. */
    readonly jump: 0.75;
    readonly gravity: 15.2;
    /** How far crouching in the air pulls the feet up, and how long that takes. */
    readonly tuck: 0.65;
    readonly tuckTime: 0.2;
    /** The most a fall speeds up to. */
    readonly fall: 40;
    /** Ground this far below the feet is fallen to; nearer, it is walked down to. */
    readonly ledge: 0.5;
    /** How many times closer the closer look is, and how long it takes to come and go. */
    readonly zoom: 3.5;
    readonly zoomIn: 0.4;
    readonly zoomOut: 0.2;
    /** The longest step made without asking whether one may stand there. */
    readonly part: 0.1;
    /** A page with Ctrl shortcuts of its own: Ctrl alone crouches after this long, so a quick shortcut never dips the view. */
    readonly ctrlWait: 0.35;
};
/**
 * What a world with ground of its own answers. Every height is measured from where the visitor last stood: 0 is that
 * floor, 1.3 the top of a crate that high beside it. Left out, the floor is flat and nothing is overhead.
 */
export interface BriskGround {
    /** The highest floor at or below feet at this height, where the visitor is now. */
    floor(feet: number): number;
    /** Whether a body fits there: its feet at this height and its eye `tall` above them. */
    fits(feet: number, tall: number): boolean;
    /** Whether something solid that `floor` doesn't know (the top of a wall) is right at feet at this height, to stand on. */
    holds?(feet: number): boolean;
    /** The least height of the eye over the feet that keeps it out of the water they stand in. 0 or less: any. */
    lowest?(): number;
    /** They stand at this height now, and it is 0 from here on. The view has already come to rest: move nothing twice. */
    land(feet: number): void;
}
export interface BriskBody {
    /** Leave the floor. False in the air. */
    jump(): boolean;
    /** The frame's step. `crouch`: whether crouch is held. `afloat`: the page has them swim, so nothing falls, lands or jumps. */
    step(dt: number, crouch: boolean, afloat?: boolean): void;
    /** Stop where they are, standing on nothing if need be, and count from there. */
    plant(): void;
    /** The feet over the floor they left, in metres: below 0 while falling past it. */
    readonly feet: number;
    /** The eye over the feet now. */
    readonly tall: number;
    /** The eye against where it is when standing on that floor: what the camera's parent is raised by. */
    readonly raised: number;
    /** Crouched, or held low by what is overhead. */
    readonly down: boolean;
    readonly airborne: boolean;
    /** How fast they rise in the air, in metres a second: below 0 while falling, and 0 on the ground. */
    readonly speed: number;
}
/**
 * Jumping, crouching and falling. A jump takes the same time and height at any frame rate: each stretch of it is worked
 * out, not added up. Landing counts from the feet, and is looked for from where the feet were, so a long frame can't
 * carry anyone through a floor.
 */
export declare function createBriskBody(o: {
    eye: number;
    ground?: () => BriskGround | undefined;
    onJump?: () => void;
    onLand?: () => void;
}): BriskBody;
/** What is held to walk with. */
export interface BriskHeld {
    forward?: boolean;
    back?: boolean;
    left?: boolean;
    right?: boolean;
    sprint?: boolean;
    slow?: boolean;
}
/** How fast they mean to go. In the air crouching slows nobody: a jump carries on as it began. */
export declare const briskPace: (held: Pick<BriskHeld, "sprint" | "slow">, down: boolean, airborne?: boolean) => number;
export interface BriskWalk {
    /** How far they go in this time, wanting this speed over the floor (metres a second along x and z). */
    step(dt: number, x: number, z: number, airborne: boolean, afloat?: boolean): [number, number];
    stop(): void;
}
/** Getting up to a pace and coming to a stop, a tenth of a second or so, the same distance at any frame rate. */
export declare function createBriskWalk(): BriskWalk;
/** The speed over the floor that the held keys mean, for somebody facing `yaw`: [x, z]. */
export declare function briskWant(held: BriskHeld, yaw: number, pace: number): [number, number];
/**
 * Move by (dx, dz) in parts no longer than `BRISK.part`, asking at each: a sprint on a slow machine goes a third of a
 * metre in a frame, and would step over a thin wall. Each part whole, then each direction alone, so they slide along a
 * wall. False where something stopped them altogether.
 */
export declare function moveInParts(o: {
    where(): readonly [number, number];
    canStand(x: number, z: number): boolean;
    move(dx: number, dz: number): void;
}, dx: number, dz: number): boolean;
/** A field of view seen `times` closer, in degrees. */
export declare const closerFov: (fov: number, times: number) => number;
export type BriskZoomBy = "right" | "left" | "key";
export interface BriskZoom {
    hold(by: BriskZoomBy, on: boolean): void;
    /** Let every key and button go. The view eases back out. */
    release(): void;
    /** The frame's step: how many times closer the view is, from 1. `allowed` false ends it at once and lets go. */
    step(dt: number, allowed: boolean): number;
    readonly times: number;
    readonly held: boolean;
}
/** Looking closer while something is held. */
export declare function createBriskZoom(): BriskZoom;
/** Whether a press is plain for the kit's keys in a brisk world: Alt there is the slow walk, and stops nothing. */
export declare const briskPress: (e: Pick<KeyboardEvent, "ctrlKey" | "metaKey" | "altKey">) => boolean;
export interface BriskOptions {
    controls: Controls;
    /** The canvas. */
    dom: HTMLElement;
    camera: {
        fov: number;
        updateProjectionMatrix(): void;
    };
    /** The eye over the feet, standing. */
    eye: number;
    /** Whether the world asks for it now, at a desk, on foot, out of a headset. */
    asked(): boolean;
    /** The menu is open, or a panel has the keys: nothing is walked, crouched or looked closer at. */
    covered(): boolean;
    /** What they hold uses the right mouse button, or has its sight up. */
    sight(): {
        button: boolean;
        up: boolean;
    };
    /** The page has Ctrl shortcuts of its own just now (undo while building). */
    shortcuts?(): boolean;
    /** Deep water has them: the page moves them up and down, and jumping, falling, landing and crouching rest. */
    swims?(): boolean;
    /** Not on foot just now (a map seen from above): nobody is kept low there. */
    above?(): boolean;
    /** They crouched on Ctrl. The page may tell them once what else Ctrl does (`tellOfCtrlW`). */
    onCtrlCrouch?(): void;
    ground?(): BriskGround | undefined;
    where(): readonly [number, number];
    canStand(x: number, z: number): boolean;
    move(dx: number, dz: number): void;
    onBlocked?(): void;
    onJump?(): void;
    onLand?(): void;
}
export interface Brisk {
    /** Whether it has the visitor's movement now. */
    readonly on: boolean;
    /** Once a frame, before anything walks: how far the camera's parent is raised, or null while it isn't on. */
    update(dt: number): number | null;
    /** The keys' walk for this frame. */
    walk(dt: number, held: BriskHeld, yaw: number): void;
    /** Come to a stop at once: something else moves them now. */
    halt(): void;
    jump(): boolean;
    /** Stop in the air or on the ground, before a page puts them somewhere else. */
    plant(): void;
    /** The left button was pressed on nothing: held on, it looks closer. */
    left(): void;
    endZoom(): void;
    /** The share by which the mouse turns the view, slowed with the closer look. */
    readonly look: number;
    readonly zoom: number;
    readonly slow: boolean;
    readonly afloat: boolean;
    /** Crouch is held while they swim, and was pressed in the water: down. */
    readonly dives: boolean;
    readonly body: Pick<BriskBody, "feet" | "tall" | "raised" | "down" | "airborne" | "speed">;
    /** Ended under something low: how far the eye is still kept down, until there is room to stand up. Otherwise 0. */
    readonly stoop: number;
    dispose(): void;
}
/** Said once on a device, the first time someone crouches on Ctrl where W with it closes the tab. */
export declare const CTRL_W_WORDS = "C also crouches. Ctrl+W would close this tab.";
/** Say it, unless it was said here before, the page is in full screen, or this is a Mac (its key for that is Cmd). */
export declare function tellOfCtrlW(say: (words: string) => void): void;
export declare function createBrisk(o: BriskOptions): Brisk;
