/**
 * Ask the visitor to let this world do one thing more (protocol/10-identity.md, "Asking for more"): say what is
 * wanted, and open their sign-in address's window, from the press that needed it. What they pressed is done when
 * their answer comes back. One for each controls: the room's following and messages, and the Bag's `items`. In a
 * headset, where the sign-in address says `allowInVr`, it is asked inside VR instead (NSWP-10, "The VR way").
 */
import type { SignerMore } from "@nswp/core";
import { type Controls } from "./ui/model.js";
export type SignerAsk = (what: SignerMore, to: string, then: () => void) => string;
/** The asking for these controls, made once. `presenting` says whether the visitor is in a headset now. Kit-internal. */
export declare function askWorldSigner(controls: Controls, opts: {
    presenting: () => boolean;
}): SignerAsk;
