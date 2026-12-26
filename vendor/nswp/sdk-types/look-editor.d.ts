/**
 * "Your look" in the menu (docs/plans/docent-figure.md, "Phase 3: your look, in the game"): the visitor changes how
 * others see them, in the game, with their own body drawn live beside the choices. The visitor never sees their own
 * body in the world; they see it here.
 *
 *   addLookEditor(controls, { look: () => kept, save: (look) => keep(look) });
 *
 * - **What can be chosen:** the Docent's shell, trim and glow (the look's `color`, `accent`, `light`), its `finish`,
 *   what is on top (`accessory`), and what its eye and chest show (`eye`, `chest`: their picture, their banner, their
 *   mark, or one emoji). The look's other parts are left as they are.
 * - **Changes show at once** on the preview, and only there: nothing is kept or sent until "Keep this look", and "Back"
 *   puts it as it was.
 * - **Where it is kept is the page's** (`save`): a client's own store (BitPortal's, which hands it to every world through
 *   the Airlock), never a world's. A world's own page with no client above it doesn't offer this; it keeps "Change how
 *   you look", which leads to the client (NSWP-05, "Changing a look").
 * - **The preview** (`createLookPreview`) is one Docent in a small view of its own, drawn only while the section's card
 *   is shown (a card is drawn again many times a second while it is in sight, and never while it isn't), and let go a
 *   few seconds after: nothing at all while the menu is closed. Where they wear a model of their own and this world
 *   draws it (`model`), the preview is that model: the body others see.
 * - **In a headset** (`beside`) the card draws no small view. Their whole body stands instead half a metre to the side of
 *   the menu, away from its chat panel, facing them, at their own size: only while "Your look" is the section open
 *   there. The page steps it each frame with the console it draws.
 */
import { type Look, type PlayerSize } from "@nswp/core";
import * as THREE from "three";
import type { XrConsole } from "./console.js";
import type { Controls } from "./ui/model.js";
export interface LookEditorOptions {
    /** The look they keep now. */
    look(): Look;
    /** Keep this look: in the page's own store (a client's), never a world's. */
    save(look: Look): void | Promise<unknown>;
    /**
     * The model of their own this world would draw for them, where they wear one and the world allows it
     * (`chooseLooks`), or null: then the preview shows it, and the "Body" row says "Your own model".
     */
    model?(): THREE.Object3D | null;
    /** Their profile picture and banner, where they have them: for the preview's eye and chest. */
    pictures?(): {
        picture?: string;
        banner?: string;
    };
    /** Their size as read in a headset (`presence.sizeRead`), or null: the body beside the menu there is drawn to it. */
    size?(): PlayerSize | null;
    /**
     * Their hats (docs/plans/docent-figure.md, phase 3, "Hats"), or null where none are worn here: the "Hat" row lists
     * them, one press to wear, one to take off. A hat is worn, not part of the look: it goes on at the press, through
     * the page (the Bag's `wear`), with nothing to keep.
     */
    hats?(): LookHats | null;
}
/** The hats a visitor may put on from "Your look" (`LookEditorOptions.hats`). */
export interface LookHats {
    /**
     * The hats in their bag that can be worn here, by coordinate and name (the Bag's `hats()`). A hat for sale that isn't
     * theirs has its `price` in words: it is tried on the preview, and bought before it is worn (`buy`). A paid hat that
     * is theirs is `bought`. One for sale that this page can't sell is `elsewhere`: tried on the preview, and not worn.
     */
    list: readonly {
        item: string;
        title: string;
        price?: string;
        bought?: boolean;
        elsewhere?: boolean;
    }[];
    /**
     * Hats offered to everyone that aren't in their bag yet (the Bag's `hatsOffered(ours)`), listed after theirs (marked
     * `faint`, not theirs yet). One press puts one on and in their bag (`wear` does both).
     */
    offered?: readonly {
        item: string;
        title: string;
        price?: string;
        bought?: boolean;
        elsewhere?: boolean;
    }[];
    /** The one they wear now, by coordinate, or "". */
    wearing: string;
    /**
     * Whether they show others what they bought (`showsBought`, decision 14). False: a `bought` hat is said to be seen by
     * nobody but them, wherever it is named here. Left out, they do.
     */
    showsBought?: boolean;
    /** Put one on (and in their bag, where it is an offered one), or take it off with "" (the Bag's `wear`): what to say. */
    wear(item: string): Promise<{
        ok: boolean;
        said: string;
    }>;
    /** A copy of the hat they wear now, drawn on the preview and on the body beside the menu, or null. */
    model?(): THREE.Object3D | null;
    /** Buy a hat for sale, on their sign-in address's own panel (the Bag's `buy`): what to say. */
    buy?(item: string): Promise<{
        ok: boolean;
        said: string;
    }>;
    /** A copy of any hat, for trying one on the preview before it is theirs (the item store's model of it). */
    modelOf?(item: string): Promise<THREE.Object3D | null>;
}
/**
 * Their whole body beside the headset's menu while "Your look" is open there (docs/plans/docent-figure.md, phase 3,
 * slice 5): the one place a visitor in a headset sees their own body. Add `group` to the scene, and step it each frame
 * with the console the page draws.
 */
export interface LookBeside {
    /** Add this to the scene (not to the camera or the rig). */
    group: THREE.Group;
    /**
     * Each frame: stands their body beside `console` while it shows "Your look" in a headset, and takes it away
     * otherwise. `floor` is the height of the floor they stand on, in the scene (the rig's).
     */
    update(dt: number, console: XrConsole, camera: THREE.Camera, floor: number): void;
    /**
     * For tests and trials: whether it stands, which body, its shell colour where it is the Docent, where (in the scene),
     * and which way it faces (its turn about the up axis: its front, −Z, turned by that).
     */
    info(): {
        standing: boolean;
        body: "docent" | "model" | null;
        shell: string | null;
        hat: string;
        at: [number, number, number];
        facing: number;
    };
}
export interface LookPreview {
    /** The body others will see, turning, for a card to draw. Null while the Docent's file is coming, or with no view. */
    turning(look: Look, o?: {
        model?: THREE.Object3D | null;
        picture?: string;
        banner?: string;
        moving?: boolean;
        hat?: WornHat;
    }): HTMLCanvasElement | null;
    /** For tests and trials: how many times it has drawn, whether its view is held now, and the hat its Docent wears (or ""). */
    info(): {
        drawn: number;
        held: boolean;
        hat: string;
    };
    dispose(): void;
}
/** The hat a Docent of theirs wears: which (its coordinate, or "" for none), and a copy of it, asked for once per Docent and hat. */
export type WornHat = {
    item: string;
    model: () => THREE.Object3D | null;
};
/** How long after the look editor is made the Docent's file is asked for, unless the menu comes up first, in milliseconds. */
export declare const LOOK_DOCENT_EARLY_MS = 3000;
/** A turning picture of someone's body, in a small view of its own that is let go when it isn't being drawn. */
export declare function createLookPreview(): LookPreview;
/** How far beyond the headset menu's edge their body stands, in metres (the plan's "half a metre to the side"). */
export declare const LOOK_BESIDE_GAP = 0.5;
/**
 * "Your look", a section of the menu: the visitor's own body, live, and its choices. Saved only through `save`, the
 * page's own store. Returns a way to draw it again (where the look kept, or their model, changed under it).
 */
export declare function addLookEditor(controls: Controls, opts: LookEditorOptions): {
    refresh(): void;
    preview: LookPreview;
    beside: LookBeside;
};
