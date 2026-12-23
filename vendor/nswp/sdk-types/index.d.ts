/**
 * nswp-sdk — the world-side library (spec §6.6).
 *
 *   import { arrival, portal } from "nswp-sdk";
 *   const ctx = arrival.read();          // reads, validates and scrubs #nswp=
 *   portal.go({ naddr, url, entryPoint }); // sends the user through an Airlock
 *
 * Which Airlock (spec §6.3): the return address from the arrival context,
 * else the world's configured default, else a built-in confirmation screen.
 */
import { type Arrival, type MainPlace, type Issue, type NostrEvent, type AirlockUrlOptions, type PortalDestination } from "@nswp/core";
import { type Form } from "./form.js";
import type { DoorCard } from "./door-card.js";
import { type StayedWhy } from "./why-stayed.js";
export { arrivedSettings, arriveWith, currentSettings, reportSettings, type TravelSettings } from "./settings.js";
export { mayFetchUnasked } from "./unasked.js";
export { stayedLine, whyStayed, type StayedWhy } from "./why-stayed.js";
export { BITLOGIN, BITLOGIN_ON_BITPORTAL, signerForPage, underBitPortal } from "./signer-site.js";
export { addressesFor, fetchByHash, fetchByHashSaying, fileFaultLine, fileHosts, filesAnywhere, forgetFileHosts, hintAsked, keptElsewhere, learnFileHosts, onFileHostsChange, ownHostsOnly, setFilesAnywhere, setOwnHostsOnly, type FetchByHashOptions, type Fetched, type FileCause, type FileFault, type FileHostsOptions } from "./file-hosts.js";
export type { Arrival, PortalDestination } from "@nswp/core";
export { currentForm, startingForm, type Form } from "./form.js";
export { room, RoomSession, type JoinOptions, type Member, type RoomStatus } from "./room.js";
export { createDevicesOut, devicesOut, DEVICES_OUT_EVERY_MS, type DevicesOut, type DevicesOutOptions } from "./devices-out.js";
export type { Pose, Transform } from "@nswp/core";
export { guestName } from "@nswp/core";
export { dropBrought, somethingBrought, takeBrought, watchBrought, type Brought } from "./bring.js";
export { createLeadHand, LEAD_HAND, type HandPose, type LeadHand } from "./lead-hand.js";
export { doorCard, DOOR_CARD, type CardPicture, type DoorCard } from "./door-card.js";
/** Retry policy for the kit's signer, read when the world first asks for it. */
export declare let signerRetry: "reload" | "in-place";
export declare function configure(opts: {
    /** In a real-time scene, re-ask for state without navigating the frame. A press still retries the full load. */
    signerRetry?: "reload" | "in-place";
    defaultAirlock?: string;
    /**
     * Where the signer is that this world offers someone who opened its address themselves, with no client to
     * say where theirs is: an https address with `signer/` and `connect/` under it. Null or "" for none. A
     * visitor a client brought is never given this one: their client's word stands, whatever it was. BitLogin's own
     * address (bitlogin.network) is taken as login.bitportal.network on a page under bitportal.network
     * (`signerForPage`).
     */
    defaultSigner?: string | null;
    /**
     * The main place of this world's home client, for someone who opened its address themselves: the first row of the
     * Travel tab ("Go to Cyberspace"), as a client's arrival says it for the visitors it brings. A title and an https
     * address on the site of `defaultAirlock`. Null for none.
     */
    defaultMain?: {
        title: string;
        url: string;
    } | null;
    /**
     * The sites of clients this page names, whose word in an arrival it believes for a sign-in address and a main place's
     * name, beside its own signer's site and its default Airlock's (protocol/03-arrival.md, "What a page believes of an
     * arrival"). https addresses; each is taken as its site. Empty unless a page sets it: a trial's stand-in, or a
     * client's second address (a beta), named by the page and never by an arrival. Null for none.
     */
    trustedClients?: readonly string[] | null;
}): void;
/**
 * Whether this page names the site of `address` itself: its own signer's, its default Airlock's, or a client's in
 * `trustedClients`. An arrival is written by a link, and anyone can write a link: what it says of where to sign in, or
 * of a main place's name, is believed only from a site the page names (protocol/03-arrival.md, "What a page believes
 * of an arrival").
 */
export declare function namedHere(address: string | null | undefined): boolean;
/**
 * Whether the page above this one is believed, by its origin as the browser gave it with a message: a client this page
 * names (`namedHere`), or a page on this page's own site, as BitPortal's shell is above BitPortal's own room, which
 * names nobody. A page of the same site above can reach into this one anyway, so believing it gives nothing away.
 *
 * Only a web address is a site. A sandboxed page's origin is the text "null", and so is every other sandboxed page's;
 * a file's or a data page's may be too: those are never each other's own. Never for an address an arrival gives, which
 * a link writes: that is `namedHere`.
 */
export declare function clientBelieved(origin: string | null | undefined): boolean;
export declare const arrival: {
    /**
     * Read the arrival context once, then remove it from the URL so it doesn't
     * linger in history or reach third-party scripts. Call this before loading
     * any third-party code. Later calls return the same result.
     */
    read(): {
        context: Arrival | null;
        warnings: Issue[];
    };
    /**
     * The look this visitor arrived wearing, in its inline form (spec §4.2), or
     * undefined if they came plain. Hand it to a room so others see them as
     * they chose to be seen. Kept for this tab's session only.
     */
    look(): string | undefined;
    /**
     * Be told when how this visitor is seen changes after the page came up (`look`, `avatar`): their client's first word,
     * under a client, said after the page had begun (protocol/05-looks.md, "Your look goes with you"). Returns how to
     * stop. Whoever draws them, or told a room how they look, says it again.
     */
    onLook(fn: () => void): () => void;
    /**
     * Their look note (kind 37301), as the arrival named it (an `naddr`), where they came as themselves with one: it
     * may name a model of their own (protocol/05-looks.md). Undefined if they came plain or have none. Kept for this
     * tab's session only. It counts only if its author is the key their pass names: `ownLookNote` checks that.
     */
    avatar(): string | undefined;
    /**
     * Who this visitor chose to be here, if they came by name
     * (protocol/10-identity.md): their public key, the name on their pass, and
     * the pass and session key to hand to a room. Checked against this site and
     * the clock each time; undefined for a guest, and once the pass has run out.
     * The world never sees their own key, only this throwaway one. Where a headset's own key made the pass,
     * `device` is the grant behind it (protocol/10-identity.md, "A device's own key"), to hand to a room with it,
     * and `pubkey` is still the identity's.
     */
    identity(): {
        pubkey: string;
        name: string;
        picture?: string;
        about?: string;
        pass: NostrEvent;
        sessionKey: string;
        device?: NostrEvent;
    } | undefined;
    /**
     * Keep a pass made for this site after arriving: the one the visitor's signer made when they signed in here
     * (protocol/10-identity.md, "A pass from the signer"), with the grant behind it where a headset's own key made it.
     * It is checked as an arrival's is, and kept the same way, for this tab. False if it doesn't check out.
     */
    keepIdentity(pass: NostrEvent, sessionKey: string, device?: NostrEvent): boolean;
    /** The Airlock this visitor came from, for this tab's session only. */
    /**
     * Whether this world is where the visitor starts: their own client brought
     * them home (NSWP-07). Remembered for the tab, so a refresh at home is
     * still at home. From here the way home leads nowhere new.
     */
    atHome(): boolean;
    /**
     * Where the visitor's signer is. Their client's word first. A client that
     * brought them and named none keeps its own beside its Airlock
     * (protocol/10-identity.md, "Signing from a world"): undefined. And for
     * someone no client brought, who opened this world's address themselves,
     * the one this world offers (`configure({ defaultSigner })`), so that
     * signing in is the same however they came ("One sign-in").
     */
    signer(): string | undefined;
    /**
     * The visitor's client's main place, the first row of the Travel tab: as their client's arrival said it, kept for
     * this tab. A client that brought them and named none has none here. Someone no client brought is offered this
     * world's home client's (`configure({ defaultMain })`).
     */
    mainPlace(): MainPlace | undefined;
    returnAirlock(): string | undefined;
};
export interface GoOptions {
    /** End this immersive session before leaving (recommended in XR). */
    xrSession?: XRSession | null;
    /**
     * The door didn't open and the visitor is still here: they pressed Stay here on the fallback, or a browser taking the door
     * answered no, failed, or gave no answer and the page has been in front of them `GO_UNANSWERED_S` seconds since; or, in
     * any browser, the page this one was sent to was stopped, or hasn't come in as long. Let them go on: the door should
     * work again. A page still on its way is never called off by it, and may come yet. `why` says what to tell them (`stayedLine(why)`: nothing where the browser
     * has dealt with it). Never called once the page has gone.
     */
    stayed?: (why: StayedWhy) => void;
    /** A legacy browser returned no answer at all. It may still refuse by timeout. Never evidence of departure. */
    unanswered?: () => void;
    /** Override the Airlock choice (tests, dedicated browsers). */
    airlock?: string;
    /**
     * Someone other than the visitor chose this door: a link written in a room's chat. Their Airlock shows the whole
     * card whatever "Ask at each door" says (`ask=1`; protocol/02-doors.md, "Doors straight through"), and a browser
     * that takes doors itself is handed `ask: true` to do the same.
     */
    ask?: boolean;
    /**
     * The visitor is in a headset session as they leave. Their Airlock passes
     * it on, so the next place can offer the way back in at once. Left out, it
     * is taken from whether `xrSession` was given.
     */
    immersive?: boolean;
    /**
     * The visitor is in this world's open room as they leave (`addRoomControls(...).travelling()`). Their Airlock
     * may pass it on, so they stay among people where they arrive (protocol/02-doors.md, "Staying joined").
     */
    joined?: boolean;
    /** Their microphone is on. Passed only with `joined`, and only kept by a client they have told it may be. */
    mic?: boolean;
    /**
     * Named people the visitor blocked here during this visit, by identity key (`travelling().blocked`). Their own
     * client asks whether to block them everywhere (protocol/02-doors.md, "Blocks that travel").
     */
    blocked?: string[];
    /**
     * What the visitor is using a flat screen with: their fingers or a mouse and keys. Left out, it is what they
     * last used here, which is nearly always right. It goes with them through a door, never on the way home.
     */
    form?: Form;
    /** The visitor is moving the intense way here (`fps.enabled` at a desk, `input.intense` in a headset), and would go on doing so where they arrive. */
    moving?: "intense" | "casual";
    /**
     * What the door shows of where it leads (`doorCard(…)`), for a browser that takes doors itself to show on its
     * Airlock's page, as this page's description: its third argument to `navigate`. An Airlock page isn't given it.
     */
    card?: DoorCard | null;
}
/**
 * Seconds a page waits on a browser that takes doors itself but gives no answer (its `navigate` returns no Promise)
 * before it lets the visitor go on, counted only while the page and its headset session are "visible". A browser that
 * draws its own panels over a page marks the session "visible-blurred" meanwhile (browser/spec.md section 4; BitBrowser
 * since its door-answer build), so time spent reading them isn't counted (docs/backlog/door-didnt-open.md).
 */
export declare const GO_UNANSWERED_S = 10;
export declare const portal: {
    /** Which Airlock `go()` would use right now, or null for the built-in screen. */
    airlockFor(opts?: GoOptions): string | null;
    go(dest: PortalDestination, opts?: GoOptions): Promise<void>;
    /**
     * Take the visitor back to their own client's start place (spec §6.3): the
     * Airlock they came through, opened with no destination. Returns false, and
     * does nothing, when there is no Airlock to go back to.
     */
    home(opts?: GoOptions): Promise<boolean>;
    /**
     * To the visitor's client's main place (`arrival.mainPlace()`), the same way as `home`: a headset session ended
     * first, and what they carry (their settings, that they were in a headset) said to it. False where there is none.
     */
    main(opts?: GoOptions): Promise<boolean>;
    /**
     * This world's own door: the announcement its manifest lists for this page,
     * and its address. It is what sends a visitor back here through their own
     * client, which checks it like any other door. With no manifest, or none
     * that names this page, the door is the address alone.
     */
    here(): Promise<PortalDestination>;
    /**
     * The visitor asked to say who they are: to sign in, switch to another
     * profile, or go on as a guest. A world never asks that itself
     * (protocol/09-what-a-world-owes.md), so this leaves for their own client
     * with a door back here and the request (`who=1`). Their client asks them
     * in its own way and brings them back, by name if they chose that
     * (protocol/10-identity.md, "Signing in from inside a world"). Returns
     * false, and does nothing, when they came through no client.
     */
    signIn(opts?: GoOptions): Promise<boolean>;
    /**
     * The visitor asked to change how they look. A look is theirs, kept by
     * their own client, and a world never edits one or sends one back: a look
     * a world could write would be a mark it could follow them by
     * (protocol/05-looks.md). So, like signing in, this leaves for their own
     * client with a door back here (`who=look`). Returns false, and does
     * nothing, when they came through no client.
     */
    changeLook(opts?: GoOptions): Promise<boolean>;
    /**
     * To the visitor's own client for something that is theirs, and back here: only a client on a site this page names
     * (`namedHere`), since who they are and how they look are offered only where the page names it
     * (protocol/03-arrival.md, "What a page believes of an arrival"). False, and nothing done, for any other. Any Airlock
     * may still be their way home.
     */
    ask(what: "identity" | "look" | "agents", opts?: GoOptions): Promise<boolean>;
    /**
     * Take the visitor to their doors: their client's own place for them. For
     * most visitors that is where home is too. It is a different place for one
     * whose home is a world of their own, and a world that can be a home
     * offers this wherever it offers the way home (protocol/07-homes.md).
     */
    doors(opts?: GoOptions): Promise<boolean>;
};
declare global {
    interface Window {
        /**
         * A browser made for this may take a door itself (browser/spec.md, section 4). It is found by asking, never
         * by which browser it is. `navigate` is handed the destination and what the visitor carries, and may answer with
         * a Promise that settles false when the visitor stays and it has dealt with it, rejects when the door failed and
         * it showed nothing (`can("navigateReason")` says it does both), and never settles if they go; `can` says whether
         * it offers something by name. There is no identity on it, and nothing that pays: a browser holds no key
         * (browser/spec.md, section 2a).
         */
        nswp?: {
            navigate?: (dest: PortalDestination, carried?: AirlockUrlOptions, card?: DoorCard) => void | Promise<boolean>;
            can?: (name: string) => boolean;
        };
    }
}
