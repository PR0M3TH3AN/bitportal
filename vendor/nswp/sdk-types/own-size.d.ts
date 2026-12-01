/**
 * "Drawn at my own size" (docs/plans/docent-figure.md, phase 2): the visitor's switch, and their size as their headset
 * read it, kept on this device. Nothing here measures anything or draws anything, so a client's own page can hold it.
 *
 * Their size is a measurement of their body said to a room, so it is theirs to keep back. On (as it starts, in a
 * headset), their headset reads their eye height and reach and the room is told them (`size-reader.ts`). Off, nothing
 * of it is measured, said or kept, and others see the standard Docent.
 *
 * Kept and carried:
 * - **On this device:** a world kept with no client keeps the reading under `nswp:size`, so a second visit starts at
 *   their size. Turned off, it is forgotten.
 * - **Through a door:** never on a link (the core leaves it off every link, and takes it from none). Their own client
 *   keeps it and says it to the next world in its first word, as it says the things on their bar (the setting `size`).
 */
import type { PlayerSize } from "@nswp/core";
import type { Controls, UiAction } from "./ui/model.js";
/** Where a site keeps a visitor's size, for a world opened with no client. */
export declare const SIZE_KEY = "nswp:size";
/** What is told to others, in one line beside the switch. */
export declare const OWN_SIZE_TOLD = "Others are told your eye height, your reach, and whether you are seated, so that your Docent is your size.";
/** Whether this visitor is drawn at their own size in a headset. On, unless they turned it off here or where they came from. */
export declare function drawnAtOwnSize(): boolean;
/** Turn it on or off. Off, the size kept here is forgotten, and nothing is read or said from now on. */
export declare function setDrawnAtOwnSize(on: boolean): void;
/** The visitor's size as last read: what their client said, else what this site kept, else null. Null while it is off. */
export declare function keptSize(): PlayerSize | null;
/** Keep a reading (or forget it with null): on this device, and for the next world through the client. */
export declare function keepSize(next: PlayerSize | null): void;
/** Called when the switch or the kept size changes. Returns how to stop. */
export declare function onOwnSizeChange(fn: () => void): () => void;
/** For tests: forget the switch and the size, so they are read afresh. */
export declare function forgetOwnSize(): void;
/**
 * The switch, in the visitor's look tab, with the one line beside it that says what is told to others. The visitor's
 * own rows: a world never describes them to a client, which draws its own.
 */
export declare const sizeSwitch: (controls: Pick<Controls, "say">) => UiAction[];
