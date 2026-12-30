/**
 * The keyboard's own sheet (key-sheet.ts says when), with the menu's look: made with the keyboard, and in its file.
 */
import * as THREE from "three";
import { type KeySheet } from "./key-sheet.js";
/** The keyboard's own sheet, for words asked for with no menu up. Its middle, sideways, and where its field meets its keys are at 0. */
export declare function createKeySheet(o: {
    accent: string;
    ink: string;
}): KeySheet & {
    mesh: THREE.Mesh;
    title: string;
    dispose(): void;
};
