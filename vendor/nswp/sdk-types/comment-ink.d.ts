/**
 * How comments look in the world they were made in (comment-tool.ts): the lines of the one in hand, and a pin for each
 * that waits. All of it is one mesh with one plain material, so it is one draw, and none at all with no comments. The
 * shape is made again only when something changes; a line being drawn adds its own few numbers to it. Nothing is
 * done for it in a frame.
 *
 * Seen by its maker alone: it is in this page's scene and nothing of it is said to anyone.
 */
import * as THREE from "three";
import type { SpatialComment } from "@nswp/core";
/** A few plain colours, the Forge's own first four. */
export declare const COMMENT_COLOURS: readonly {
    name: string;
    hex: string;
}[];
/** A line's width as a share of how far off it was drawn from, and its least and most, in metres. A pin's height, likewise. */
export declare const COMMENT_INK: {
    readonly width: {
        readonly of: 0.005;
        readonly least: 0.005;
        readonly most: 0.4;
    };
    readonly pin: {
        readonly of: 0.05;
        readonly least: 0.09;
        readonly most: 3;
    };
};
type InkSeen = Pick<SpatialComment, "view" | "anchorMm" | "weight">;
/** How wide a comment's lines are, in metres. It follows from the comment alone, so it is the same whenever it is drawn. */
export declare const commentWidth: (c: InkSeen) => number;
export declare const commentPinHeight: (c: InkSeen) => number;
/** Where a waiting comment's pin has its head, in the world: what a press on it meets, and how large that is. */
export declare function commentPinHead(c: InkSeen, into: THREE.Sphere): THREE.Sphere;
export interface CommentInk {
    readonly mesh: THREE.Mesh;
    /** Show these: a pin for each of `waiting`, and the lines of the one in `hand`. */
    show(waiting: readonly SpatialComment[], hand: SpatialComment | null): void;
    /** One more point of the line being drawn, the last of `hand`'s. */
    add(point: THREE.Vector3): void;
    /** Beneath the keyboard while it is up, also where it was drawn nearer than that: no line lies over the keys. */
    beneath(on: boolean): void;
    dispose(): void;
}
export declare function createCommentInk(): CommentInk;
export {};
