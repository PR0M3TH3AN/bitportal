/**
 * What a door shows of where it leads, handed to a browser that takes doors itself, for its Airlock's page about the
 * place (`window.nswp.navigate(destination, carried, card)`; docs/backlog/the-door-card.md). A browser reading only
 * two arguments takes no notice of it.
 *
 * Everything in it is what the page with the door says of the place: a browser shows it as "As <that page's host>
 * describes it". Only an `announcement` the browser verifies for the place's own origin (protocol/01-worlds.md,
 * "Verified": its `/.well-known/nswp.json` names the signing key under `publishers`, with this world, at this
 * address) may be shown as the place's own words, "As <the place> describes itself", and never with a badge.
 */
import { type NostrEvent } from "@nswp/core";
export declare const DOOR_CARD: {
    /** The title's most characters: a door's sign. */
    readonly title: 60;
    /** The summary's most characters. */
    readonly summary: 280;
    /** The most the card's JSON may be with its announcement in; past it the announcement is left out. */
    readonly bytes: number;
};
/** A picture checked against its hash: shown only where the bytes match `sha256` (lowercase hex). */
export interface CardPicture {
    url: string;
    sha256: string;
}
export interface DoorCard {
    /** What the door is called: its sign. 1 to 60 characters, plain text. */
    title: string;
    /** One line about the place, plain text, at most 280 characters. */
    summary?: string;
    /** The place's wide picture, https, hash-checked. */
    image?: CardPicture;
    /** A square mark, https, hash-checked. */
    logo?: CardPicture;
    /** The place's signed announcement (kind 37300), as the page has it: for the browser to verify, never to trust. */
    announcement?: NostrEvent;
}
/**
 * A door's card, cleaned as a browser will read it: plain text cut to size, pictures only https with a hash, the
 * announcement only an event's shape and only while the whole card stays within `DOOR_CARD.bytes`. Null without a
 * title: then the browser shows the door's address alone, as before.
 */
export declare function doorCard(o: {
    title?: unknown;
    summary?: unknown;
    image?: unknown;
    logo?: unknown;
    announcement?: unknown;
}): DoorCard | null;
