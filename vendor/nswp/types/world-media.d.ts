import { type ModelBudget } from "./glb.js";
import { Collector } from "./result.js";
export declare const LOGO_TYPES: readonly ["png", "webp", "glb"];
export type LogoType = (typeof LOGO_TYPES)[number];
export declare const MEDIA_TYPES: readonly ["webp", "jpeg", "png", "mp4", "webm"];
export type MediaType = (typeof MEDIA_TYPES)[number];
/** Which of a world's media are clips; the rest are pictures. */
export declare const MEDIA_VIDEO_TYPES: readonly MediaType[];
/** The ceilings (docs/plans/door-title-and-world-details.md): sizes as the longer side and the shorter, and bytes. */
export declare const WORLD_FILE_LIMITS: {
    /** A 2D logo, transparency allowed. */
    readonly logo: {
        readonly long: 1024;
        readonly short: 512;
        readonly bytes: number;
    };
    /** A picture of the world. */
    readonly picture: {
        readonly long: 1920;
        readonly short: 1080;
        readonly bytes: number;
    };
    /** A clip of the world: 1080p, checked whole before it plays. */
    readonly video: {
        readonly long: 1920;
        readonly short: 1080;
        readonly bytes: number;
    };
};
/** A 3D logo: read and counted as an item's model is (glb.ts), within 1 MB. */
export declare const LOGO_MODEL_BUDGET: ModelBudget;
/** The most pictures and clips a world shows, in the order its announcement gives them. */
export declare const WORLD_MEDIA_MOST = 12;
/** The longest a picture's or a clip's words for those who can't see it may be; longer is cut. */
export declare const MEDIA_ALT_MOST = 300;
/** A world's logo: a 2D picture with its size, or a 3D model (`glb`), with no size until it is read. */
export interface WorldLogo {
    url: string;
    type: LogoType;
    /** SHA-256 of the file, lowercase hex. Readers check the bytes against it. */
    sha256: string;
    width?: number;
    height?: number;
}
/** One of a world's pictures or clips. */
export interface WorldMedia {
    url: string;
    type: MediaType;
    sha256: string;
    width: number;
    height: number;
    /** What it shows, for those who can't see it. "" where its maker said nothing. */
    alt: string;
}
/** Whether one of a world's media is a clip. */
export declare const isVideo: (m: Pick<WorldMedia, "type">) => boolean;
/** A world's logos from its tags: at most one 2D (`logo`) and one 3D (`logoModel`). What doesn't hold up is left out, said. */
export declare function readLogos(c: Collector, tags: string[][]): {
    logo?: WorldLogo;
    logoModel?: WorldLogo;
};
/** A world's pictures and clips from its tags, in its order, at most `WORLD_MEDIA_MOST`. What doesn't hold up is left out, said. */
export declare function readMedia(c: Collector, tags: string[][]): WorldMedia[];
/** The tags for a world's logos and media, as `buildWorldEvent` writes them. */
export declare function worldMediaTags(w: {
    logo?: WorldLogo;
    logoModel?: WorldLogo;
    media?: readonly WorldMedia[];
}): string[][];
/**
 * What a reader would leave out of a world's logos and media, in words, for whoever signs it (`nswp sign-world`
 * refuses to sign one a reader would drop). Null where all of it holds up.
 */
export declare function worldMediaIssue(w: {
    logo?: WorldLogo;
    logoModel?: WorldLogo;
    media?: readonly WorldMedia[];
}): string | null;
export type WorldFileCheck = {
    ok: true;
} | {
    ok: false;
    code: string;
    message: string;
};
/**
 * A logo's or a picture's or a clip's bytes, as fetched, against its tag (`use`: which tag it came from): within its
 * ceiling, with its hash, and a 3D logo read and counted as an item's model is (`readGlb`, `LOGO_MODEL_BUDGET`). A clip
 * is checked whole before it plays. Where it fails, it is not shown.
 */
export declare function checkWorldFileBytes(file: {
    type: LogoType | MediaType;
    sha256: string;
}, bytes: Uint8Array, use: "logo" | "media"): WorldFileCheck;
