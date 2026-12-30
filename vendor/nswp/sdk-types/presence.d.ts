import { type HeldLamps, type Lit } from "./held-lamp.js";
import * as THREE from "three";
import { type ItemLists, type EntryPlace, type Pose } from "@nswp/core";
import { type Figure, type FigureStyle } from "./figure.js";
import { docentStance } from "./docent.js";
import { type HowHeld } from "./held.js";
import { type HeldCover, type HeldPart, type ViewHold } from "./held-view.js";
import { type JoinOptions, type Member, type RoomSession } from "./room.js";
import type { DoorSurface } from "./portal-threshold.js";
import { type Items } from "./items.js";
import type { Play, PlayOptions } from "./play.js";
import type { PlayerSize } from "@nswp/core";
import type { ItemBoxOptions } from "./item-box.js";
import type { FileFault } from "./file-hosts.js";
import { type LookModels, type LookRefusal } from "./look-models.js";
import { type NostrEvent } from "@nswp/core";
import { type PaidShown } from "./paid-shown.js";
import { type LabelOptions } from "./label-atlas.js";
/**
 * How near the free hand's grip must be to what the other hand holds for its grip press to take it, in metres from the
 * thing's bounding ball: on it, or a finger's width off. A tracked hand's pinch takes it within the same, measured from
 * where it pinches (between the thumb's and index's tips).
 */
export declare const SWAP_REACH = 0.06;
/** How near the front grip of what the other hand holds a free hand is on it, in metres: its trigger is the lamp's then. */
export declare const FRONT_REACH = 0.16;
export interface PresenceOptions {
    /**
     * Where the visitor arrived, for stepping them aside if they join and find themselves inside someone (protocol/
     * 01-worlds.md, "Places to arrive"): the places of the entry point they came by (`entryPlaces`), where they may
     * stand, and whether they are stepping or turning now. Asked when they join, and again when they join another
     * room than the last: somebody who walks from their own room into a place many are in arrives there too, where they
     * stand at one of its places. Anywhere else in it they are left where they are. Only the one arriving is ever moved,
     * once, soon after they join, and never while they are stepping or turning; in a headset it is the same jump a
     * step is, never a slide, made through `jump` where it is given (the headset input's, which fades it for someone
     * whose `fade` is on). Left out, they are stepped a little way round their spot as before (`spawnOffset`).
     */
    arrival?: () => {
        places: readonly EntryPlace[];
        canStand?: (x: number, z: number) => boolean;
        moving?: () => boolean;
        jump?: (fn: () => void) => void;
    } | null;
    /**
     * A seat of this world's under (x, z), over the floor (docs/plans/seats.md, part 3): its top's height. Someone whose
     * size says they are seated over one is drawn sitting on it, on its height, with no small seat of their Docent's
     * own. Left out, every seated Docent sits on its own.
     */
    seatAt?: (x: number, z: number) => number | null;
    /**
     * The height of the floor everyone here stands on. The room is told only where a head is, so somebody crouched at a
     * desk is a head lower down: their figure is kept with its feet on this floor, not sunk into it. Left out, a figure
     * stands its eyes' height under the head, wherever that is. Not for a headset, whose hands say where the body is.
     */
    floor?: () => number;
    /**
     * The world's own rules for its rooms (protocol/10-identity.md, "A world's own lists"), as its gate last read
     * them: the identity keys its owner keeps out, and whether its rooms show only named people. Asked each time a
     * room is joined, and again when `rulesChanged()` is called. Left out, the page's own gate's (`pageRules` in
     * ui/identity.ts), taken again whenever that gate reads a change; with no gate, a room is as it always was.
     */
    worldRules?: () => {
        blocked: readonly string[];
        namedOnly: boolean;
        invited?: readonly string[] | null;
        takesGuests?: boolean;
        guestItems?: boolean;
    };
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    /** The object that moves the visitor around; the camera is inside it. */
    rig: THREE.Object3D;
    /**
     * What says whether the visitor is in a headset: a Three.js renderer, or for a world drawn by something else,
     * anything that answers the same two questions.
     */
    renderer: {
        xr: {
            readonly isPresenting: boolean;
            getSession(): XRSession | null;
            getControllerGrip?(i: number): THREE.Object3D;
            getFrame?(): XRFrame | null;
            getReferenceSpace?(): XRReferenceSpace | null;
        };
    };
    /** XR controller target-ray spaces, as from `renderer.xr.getController(i)`: where each hand points, for aiming. */
    controllers: THREE.Object3D[];
    /**
     * Where each hand grips, as from `renderer.xr.getControllerGrip(i)` (WebXR's grip space): what the room is told of
     * a hand, and what a visitor's reach is read from. Left out, the renderer's own, put beside the controllers.
     */
    grips?: THREE.Object3D[];
    /** CSS colour for name labels. */
    labelColor?: string;
    /**
     * What fetches and checks items (items.ts), for a world that lets visitors carry things in
     * (protocol/17-items.md). Left out, nothing anyone holds is drawn.
     */
    items?: Items | null;
    /** The lamps and lasers on held things (held-lamp.ts), where the page made the list itself; left out, it is made here. */
    lamps?: HeldLamps;
    /**
     * What this world does with items: "none", "allowed" or "play". Asked each time. Left out, allowed, as a world
     * that says nothing is. With no `items` to fetch them with, it is always none: nothing could be drawn.
     */
    itemsRule?: () => string;
    /**
     * This world's own lists of the items it takes (protocol/17-items.md, "A world's lists": `items_only`,
     * `items_refused`), from its world.json or announcement. Asked each time. An item they refuse isn't drawn on anyone,
     * does nothing, and its holder is told "Not allowed here" on it. Left out, every item its rule allows.
     */
    itemLists?: () => ItemLists;
    /**
     * Paid things others hold or wear (`createPaidShown`; protocol/10-identity.md, "A paid thing held or worn shows its
     * proof"): one is drawn on a member only beside a proof that checks out, and they are seen holding or wearing
     * nothing otherwise. Left out, the kit makes one from `items` and the selling services' own cancelled lists.
     */
    paid?: PaidShown;
    /**
     * This visitor's own paid things: for a thing, null where it is free, or the proof they show beside it (null where
     * none has come yet). A paid thing is said to the room only with its proof, and only where they show what they
     * bought (`showsBought`). Left out, a paid thing of theirs is never said to the room: there is no proof to show.
     */
    ownPaid?: (item: string) => {
        proof: string | null;
    } | null;
    /** Whether this visitor shows others what they bought (decision 14). Asked each time; left out, they do. */
    showsBought?: () => boolean;
    /**
     * Whether an item's own logic runs in this world, in its locked box (item-box.ts), and where the box's page is
     * served. Left out, items are shapes here and do nothing of their own.
     */
    itemScripts?: boolean | ItemBoxOptions;
    /**
     * For a trial only: what a held thing keeps clear of on a flat screen, in the page's pixels, in place of what the kit
     * knows covers the view (`viewCovers`: its bar, the thumb buttons, the touch pad, a client's menu). A page passes
     * nothing: the kit's own parts say themselves.
     */
    heldClearOf?: () => HeldCover[];
    /**
     * For a trial only: a hold in place of the kit's, or null for the kit's. The kit chooses it from the form it knows:
     * `HELD_HOLD_TOUCH` on a touch screen held upright (this page's own size: a frame's, under a client), else `HELD_HOLD`.
     */
    heldHold?: () => ViewHold | null;
    /** The world's sounds: an item's own sounds are played through them, at the visitor's own volume. */
    sounds?: PlayOptions["sounds"];
    /** Whether a shape of this world is solid to things items send out. Left out, every mesh that can be seen is. */
    solid?: PlayOptions["solid"];
    /** Be told when something an item sent out sticks to a shape of this world: what that means is the world's rule. */
    onStruck?: PlayOptions["onStruck"];
    /** Be told of every thing sent that comes to rest, on anything, and where on a person (`Landed`). */
    onLanded?: PlayOptions["onLanded"];
    /** Which bullets glow as they fly here: every one, every fourth and a magazine's last three (left out), or none. */
    tracers?: PlayOptions["tracers"];
    /** The world's own colour and whether things may move for the visitor, for what is drawn of how they are. */
    theme?: PlayOptions["theme"];
    /**
     * True for a world drawn by another engine: things in play are kept as places and directions, and that engine
     * draws them and says what each ran into (`play.snapshot()`, `play.met()`).
     */
    deferredPlay?: boolean;
    /**
     * Whether the item in hand is up at the visitor's eye, where something other than this draws it there. Left
     * out, this brings it up itself (`setSighting`).
     */
    sighting?: () => boolean;
    /**
     * The visitor's own look, in its inline form (spec §4.2), for the others in a
     * room to draw them by: usually `arrival.look()`. A function is asked each
     * time a room is joined. Left out, they are drawn as their session key generates.
     */
    look?: string | (() => string | undefined);
    /**
     * Be told when `look` says something new after the page came up (usually `arrival.onLook`: the visitor's client's
     * first word, under a client). The room they are in is told again; the next one is joined with it.
     */
    onLookChange?: (fn: () => void) => () => void;
    /**
     * Who the visitor is, if they came by name (protocol/10-identity.md):
     * usually `() => arrival.identity()`. Asked each time a room is joined.
     * Left out, they are a guest.
     */
    identity?: JoinOptions["identity"] | (() => JoinOptions["identity"] | undefined);
    /**
     * Draw other people in this world's own colours (spec §4.2, "What a world may change"): `palette`, each look's
     * colours the nearest of it, on the Docent. `material` and `omit` were the old figure's and are read and ignored
     * (one console line says so): people are the Docent in every world.
     */
    figureStyle?: FigureStyle;
    /**
     * What other people are drawn as, where they wear no model of their own (docs/plans/docent-figure.md): the Docent,
     * the kit's standard body, in each one's look's colours (and a world's `figureStyle.palette`), in every world. While
     * its file is on its way, or where it can't be had, a plain stand-in holds their place (stand-in.ts), never the old
     * figure of parts. `"simple"` is only for a world made with another engine, whose engine draws the old figure's
     * shapes until it draws the Docent (engine-presence.ts); a Three.js world doesn't set it.
     */
    figure?: "docent" | "simple";
    /**
     * Whether people's pictures are shown on the Docents' faces and chests here: their profile picture on the eye, their
     * banner (or picture) on the chest, as each one's look chooses (`eye`, `chest`). Left out, they are, for a visitor
     * who sees pictures at all; false, a face or a chest that would show a picture shows what their mark gives instead,
     * for everyone here (an emoji their look chose still shows). The visitor's own switch still turns pictures off
     * for them anywhere.
     */
    pictures?: boolean;
    /**
     * What this world draws of people's own models (protocol/05-looks.md, "A model of your own"): its manifest's
     * `avatar`, as `parseManifest` reads it. Asked each time it matters. Left out, or with no `vrm` or `glb` in its
     * `formats`, everyone is drawn as their simple look, as before; with `dress: "own"`, too, since the world dresses
     * everyone itself.
     */
    looks?: () => {
        formats: readonly string[];
        dress?: "own";
        height?: readonly [number, number];
        maxFileSizeMb?: number;
        maxTriangles?: number;
    } | null;
    /**
     * The visitor's own look note, signed by their own key, to hand to the room where it names a model of theirs.
     * Asked each time a room is joined. Left out, the one their arrival named (`ownLookNote`), in a world that draws
     * models; none in one that doesn't.
     */
    avatar?: NostrEvent | null | (() => NostrEvent | null | undefined | Promise<NostrEvent | null | undefined>);
    /** What fetches and checks people's models (look-models.ts). For tests; left out, the kit's own. */
    lookModels?: LookModels;
    /** Called whenever membership, status or the microphone changes. */
    onChange?: () => void;
    /** False where this world draws what people write in a way of its own: no line is drawn over anyone's head. */
    bubbles?: boolean;
}
/**
 * Where one of the room's other members is (`Presence.roomHeads`), for a world's own scene: its NPCs and bodies keeping
 * room from live players. `id` is this page's own name for them, the same for as long as the page is open (`m1`,
 * `m2`, ...), and never their key or their name: a scene is told where people are, not who.
 */
export interface RoomHead {
    id: string;
    /** Their head, in the world's own space: x, height, z (metres). */
    at: [number, number, number];
    /**
     * Where their head faces: its turn about up, in radians, in the world's own space (`headYaw`, -π to π), as three.js turns
     * things: 0 looking along -z, a quarter turn (π/2) looking along -x. Forward on the floor is
     * `[-Math.sin(yaw), -Math.cos(yaw)]` (x, z). From the head's rotation the room already sends; nothing more on the wire.
     */
    yaw: number;
    /**
     * Whether they are in a headset: the room's pose packet carries a hand (its float 21 isn't 0). At a desk or on a
     * phone it never does. In a headset with neither hand seen (both controllers put down and hands not tracked) it is
     * false until a hand is.
     */
    headset: boolean;
}
/**
 * Whether a member's latest pose says they are in a headset (`RoomHead.headset`): it carries a hand, which the room's
 * pose packet does only from a headset (its float 21 not 0). None yet, or at a desk or on a phone: false.
 */
export declare function inHeadset(pose: Pose | null | undefined): boolean;
/**
 * This page's own names for the room's members: `m1`, `m2`, ... in the order they were first seen, the same for each
 * while the page is open (one who leaves and comes back keeps theirs). Nothing of the key is in it.
 */
export declare function createRoomIds(): (key: string) => string;
export interface AvatarInfo {
    pubkey: string;
    name: string;
    visible: boolean;
    opacity: number;
    /** Seated on one of this world's seats: its top's height; else null. */
    onSeat: number | null;
    /** Whether their Docent shows the small seat of its own (seated on nothing of the world's); null for no Docent. */
    ownSeat: boolean | null;
    head: number[] | null;
    hands: [boolean, boolean];
    audioLevel: number;
    /** How they are being drawn. */
    look: Member["look"];
    /** What their figure is: the Docent; a stand-in while its file is coming, or where it can't be had; or the simple figure, in an engine's world only. */
    figure: "docent" | "stand-in" | "simple";
    /** Steps their Docent has taken here: for tests. */
    steps: number;
    /** How their Docent stands now (`docentStance`): for tests. Null for the simple figure. */
    stance: ReturnType<typeof docentStance>;
    /** What their Docent's screens show now (`DocentFigure.showing`): for tests. Null for the simple figure. */
    screens: {
        face: "picture" | "set" | "named";
        chest: "banner" | "mark" | "designation";
    } | null;
    /** The emoji their Docent's eye shows now (written alone in the room, set with `/face`, or their look's `eye`), or "": for tests. */
    faceEmoji: string;
    /** What their Docent's chest shows now (`docentScreens`): an emoji, or `banner`, `picture` or `mark`; "" before it is painted. For tests. */
    chestShows: string;
    /** True until their pass has checked out. */
    guest: boolean;
    /** The identity key behind them, if proven. */
    identity: string | null;
    /** What is written over their head now, or "". */
    saying: string;
    /** This visitor has stopped hearing them. */
    muted: boolean;
    /** They are offering their music to people nearby. */
    music: boolean;
    /** Their music is being asked for and played here. */
    hearing: boolean;
    /** How loud their music is being played here, after distance and ducking, from 0 to 1. */
    musicVolume: number;
    /** How loud their music is arriving, before any of that. */
    musicLevel: number;
}
/** How one person is being drawn: their own model, or their simple look and why. For tests and a person's card. */
export interface LookInfo {
    pubkey: string;
    /** The hash of the model they wear, or null for none. */
    model: string | null;
    drawn: "model" | "simple";
    /**
     * Why they are drawn simple: `none` (they wear no model), `world` (this world draws none of that format, or
     * dresses everyone), `off` (this visitor turned models off), `person` (this visitor chose their simple look),
     * `crowd` (more than `LOOK_MODELS_AT_ONCE` nearer), `loading`, or why the file was refused. Null when drawn.
     */
    why: "none" | "world" | "off" | "person" | "crowd" | "loading" | LookRefusal | null;
    /** How tall the model is drawn, in metres, or null. */
    height: number | null;
}
/**
 * What a world's own held thing does (`Presence.holdOwn`): the words of its two presses, as a Bag item's are said
 * ("Fire", "Reload"), and what its second press does. The first press is the world's own to take, from the holding
 * hand's trigger, as it does now.
 */
export interface OwnHeldDoes {
    /** The first press's word, for the tag over the holding hand: "Fire". None, and the tag doesn't say the trigger. */
    use?: string;
    /** The second press's word: "Reload". With it, B (Y on the left) on the holding hand is the second press. */
    second?: string;
    /** The second press: B or Y on the holding hand in a headset, as for a Bag item. */
    onSecond?(): void;
    /** The thing went into the other hand (the free hand took it, or "Swap hands"): draw it on that side at a desk. */
    onSide?(side: "left" | "right"): void;
}
/** A world's own thing held as a Bag item is (`Presence.holdOwn`). */
export interface OwnHold {
    /** The hand it is in now. */
    readonly side: "left" | "right";
    /** Let it go: the hand opens, and the thing is taken out of the palm (put it where you keep it). */
    release(): void;
}
export interface Presence {
    readonly session: RoomSession | null;
    /**
     * Whether a join is on its way with nobody in the room yet, whoever asked for it: true from `join` until the room is
     * joined, the join is refused, or `leave`. Going from one room to another counts: the room's keys keep their places on
     * the bar meanwhile (room-controls.ts).
     */
    readonly joining: boolean;
    /** Whether the visitor is in a headset now. */
    readonly presenting: boolean;
    /** The room's name where it was joined by one (a private room, or an open room by name), or null in a world's open room. */
    readonly roomName: string | null;
    /**
     * Whether the room is private: joined by a name that is its invitation (`#room=`), not the world's open room and not
     * an open room by name (`join(name, { open: true })`). A private room doesn't travel through doors.
     */
    readonly roomPrivate: boolean;
    readonly micOn: boolean;
    /**
     * Join the room. Refused, with plain words in the error, where the world's rules would keep this visitor out of
     * it: a guest in a world whose rooms show only named people, or someone the world's owner keeps out.
     */
    join(name: string | null, options?: {
        open?: boolean;
    }): Promise<void>;
    /**
     * Say a value of the world's own to everyone in the room, and to anyone who joins later (protocol/06-rooms.md, "A
     * world's own values"): `name` is `<world>:<word>` (a-z, 0-9 and -, 32 characters at most, never the kit's own
     * `juke:` or `room:`), `value` anything JSON of 4096 bytes at most; `null` holds it no more. Only the latest of each
     * name goes, at most one a second (said oftener, the latest goes at the second), over the room's own connections and
     * never a relay. Kept for the next room joined, and said there by itself. False, and nothing said, for a name or
     * value outside those limits, or with no room joined.
     */
    /** With roomOnly the value expires when leaving, before a new room can hear it. */
    say(name: string, value: unknown, options?: {
        roomOnly?: boolean;
    }): boolean;
    /**
     * Be told each member's value of `name` (their session key, and the value): at once for each held now, then each
     * new one, and `null` when they hold it no more, leave or drop (as `onGone`), or when this visitor leaves the room.
     * Of a name, the 64 most recent members' are held. Stays through `leave()` and the next `join`. Returns how to stop.
     */
    heard(name: string, fn: (sessionPubkey: string, value: unknown) => void): () => void;
    /** The world's rules for its rooms have changed (its gate read a newer list): the room here takes them at once. */
    rulesChanged(): void;
    leave(): void;
    setMicrophone(track: MediaStreamTrack | null): Promise<void>;
    /** For the keyboard's Speak (`voice.room`): the room doesn't hear them while they speak to it, whatever microphone it has then. */
    readonly speaking: {
        track(): MediaStreamTrack | null;
        hush(on: boolean): void;
    };
    /** A quiet test tone to use in place of a microphone. */
    testTone(): MediaStreamTrack;
    /** Tell the others you are recording what you see, or have stopped. They are shown a light on your figure. */
    setRecording(on: boolean): void;
    /** The item this visitor is holding, by its coordinate, or "". */
    readonly holding: string;
    /**
     * Take an item in hand, or put it away with "" (protocol/17-items.md). It is drawn for the visitor and said to
     * the room. Refused, with a few words why, where the world has no items, the item can't be held, or it has to
     * be granted.
     */
    setHolding(item: string, tints?: Record<string, string>): Promise<{
        ok: boolean;
        said: string;
    }>;
    /**
     * Choose the colours of what is in hand (protocol/17-items.md, "A holder's own colours"): for each of the item's
     * tints, a colour. It is recoloured at once, and the room is told. A tint left out is as its maker made it.
     */
    setTints(tints: Record<string, string>): void;
    /** The colours chosen for what is in hand now. */
    readonly tints: Record<string, string>;
    /** The lamps and the lasers on what anyone here holds, kept in step each frame: whoever makes their light reads this. */
    readonly lamps: HeldLamps;
    /**
     * Turn the lamp or the laser of what is in hand on or off (protocol/17-items.md, "A lamp and a laser"). The room is
     * told. What the thing hasn't got stays off; each thing begins with both off, and once put away and taken up again
     * in this visit it has on what it had.
     */
    setLit(lit: Partial<Lit>): void;
    /** Whether that controller is the free hand's, on the front grip of what the other hand holds, in a headset. */
    onFront(hand: number): boolean;
    /** The hat this visitor wears on their head, by its coordinate, or "". */
    readonly wearing: string;
    /**
     * Put a hat on, in the colours they chose for it, or take it off with "" (protocol/17-items.md, "Worn things").
     * One at a time: another takes the place of the one worn. The same hat again only recolours it. It is drawn on
     * their Docent for the others, in place of their look's accessory, and said to the room. Refused, with a few words
     * why, where the world has no items, the thing isn't a hat, or its file is over a hat's limits.
     */
    setWearing(item: string, tints?: Record<string, string>): Promise<{
        ok: boolean;
        said: string;
    }>;
    /**
     * Say again what this visitor holds and wears, and the proofs beside paid things: when a proof comes, or they turn
     * showing what they bought on or off (`ownPaid`, `showsBought`).
     */
    retellPaid(): void;
    /**
     * Items in play (play.ts): what the item in hand does on a press, the things sent out, and how this visitor is.
     * Null in a world that draws no items.
     */
    readonly play: Play | null;
    /** Which hand holds the item in a headset: the index of its controller, or -1 at a desk or with nothing held. */
    readonly holdingHand: number;
    /**
     * Which hand the item is in: "right" until they take it in the other. In a headset the free hand's grip pressed on
     * the thing takes it (`SWAP_REACH`), or a tracked free hand's pinch on it; everywhere, `swapHands`. At a desk and on a phone it is the side of the view the
     * thing is drawn on.
     */
    readonly heldSide: "left" | "right";
    /** Take what is held into the other hand (the "Swap hands" press): nothing is dropped between. */
    swapHands(): void;
    /**
     * Hold a thing of the world's own as a Bag item is held (docs/backlog/worlds-own-held-things.md): in a headset it is
     * put in the holding hand's palm by its grip (`how`, as `howHeld` works it out), aimed along that hand's ray, each
     * frame, and the hand closes round it; the free hand's grip or pinch takes it (`SWAP_REACH`), as "Swap hands" does at
     * a desk and on a phone; the room is told which hand (`hand:left`, NSWP-06); the tag over the hand says its presses;
     * and B (Y on the left) on the holding hand is its second press. A Bag item held is put away first, and taking one
     * from the Bag lets this go. At a desk and on a phone the world still draws it, on the side `OwnHold.side` says.
     */
    holdOwn(thing: THREE.Object3D, how: Pick<HowHeld, "grips" | "carry">, does?: OwnHeldDoes): OwnHold;
    /** Whether anything is held: a Bag item, or a world's own thing (`holdOwn`). */
    readonly holdsAnything: boolean;
    /** What the held thing's two presses are, a Bag item's or a world's own: null where nothing held does anything. */
    readonly heldDoes: {
        use: string;
        second: string;
    } | null;
    /** The held thing's second press (Reload), whichever holds it: a Bag item's logic, or a world's `onSecond`. */
    pressSecond(): void;
    /**
     * What they hold in their own hand in a headset, for tests: what it is, the palm it is in, how far its grip's point is from that
     * palm, how far its front is from the holding hand's ray and its up from the world's (degrees), how the kit's held
     * hand closes round it and whether its controller is drawn (null where no held hand is). Null at a desk or with
     * nothing held.
     */
    /**
     * The tag over the holding hand in a headset (held-tag.ts): which control does what ("Trigger Fire", "B Reload"),
     * the hand, and how far it has come in (0 away, 1 shown). For tests.
     */
    readonly heldTag: {
        lines: [string, string][];
        side: "left" | "right" | null;
        k: number;
    };
    readonly ownHeld: {
        item: string;
        palm: string;
        gripOff: number;
        offRay: number;
        tilt: number;
        inGrip: number[] | null;
        roll: number;
        hand: {
            pose: string;
            amount: number;
            clip: boolean;
        } | null;
        controllerShown: boolean | null;
        side: "left" | "right" | null;
        otherHand: {
            pose: string;
            amount: number;
            clip: boolean;
        } | null;
        otherControllerShown: boolean | null;
    } | null;
    /**
     * How what they hold sways as they walk, across and up, as shares of how far off it is drawn: for another
     * engine to add to where it draws the thing. Nought and nought while they stand, aim along it, or want no motion.
     */
    readonly heldBob: [number, number];
    /**
     * Where what they hold shows on a flat screen, in the page's pixels (its box's corners projected), or null with
     * nothing in hand or in a headset: for a trial to see it is clear of what is pressed.
     */
    heldOnView(): {
        x: number;
        y: number;
        w: number;
        h: number;
    } | null;
    /**
     * For tests: the held thing as it is drawn in a flat screen's view: the hash its model was made from (fetched and
     * checked against it), and where its parts that matter fall on the page, in pixels. Null with nothing in hand, or in
     * a headset.
     */
    heldDrawn(): {
        model: string;
        parts: {
            part: "sight" | "muzzle" | "counter";
            x: number;
            y: number;
        }[];
    } | null;
    /**
     * Aim along the sight of what is in hand, at a desk, or stop: it is brought up to the eye, and they see as much
     * narrower as the item asks (never narrower than a little under half). Nothing happens for an item with no sight.
     */
    setSighting(on: boolean): void;
    readonly sighting: boolean;
    /** Stop, or let again, what one person's items do from reaching this visitor. Nobody is told. For a place that only allows items. */
    muteItems(pubkey: string, on: boolean): void;
    isItemsMuted(pubkey: string): boolean;
    /** What this world does with items: "none", "allowed" or "play". */
    readonly itemsRule: string;
    /**
     * How this visitor's own Docent shows them to the others, for a selfie or a mirror: their picture and banner as their
     * pass says (in a room), and the emoji they set on their face. Null where this world draws people as the simple
     * figure, or the Docent's file couldn't be had.
     */
    selfDocent(): {
        picture?: string;
        banner?: string;
        face?: string;
        wearing?: string;
        hat?: () => THREE.Object3D | null;
        size?: PlayerSize;
    } | null;
    /**
     * This visitor's size as their headset has read it so far (docs/plans/docent-figure.md, phase 2), or what it began
     * from; null at a desk, before a reading, or with "Drawn at my own size" off.
     */
    readonly sizeRead: PlayerSize | null;
    /** How this visitor looks to the others: for a selfie, or a mirror. */
    selfLook(): Member["look"] | string;
    /** Show for a few seconds where one member is: a column of light over their head. */
    pointOut(pubkey: string): void;
    /**
     * Whose picture a ray is on, by their session key, or null. A picture over someone's head is a button: a world
     * asks this wherever it asks what a pointer is on. The ray's `camera` must be set, as for any sprite.
     */
    personAt(raycaster: THREE.Raycaster): string | null;
    /**
     * Where someone is from the visitor's own head: how far in metres, and how far to one side (-1 is hard left, 1
     * hard right). For a sound they made. Null for someone not drawn yet.
     */
    whereIs(pubkey: string): {
        distance: number;
        pan: number;
    } | null;
    /**
     * Be told when someone has gone from the room (their goodbye, or they dropped out), and where they last were in
     * the world: their head, from the place they last sent, or null where none was heard in the last 3 s, so a stale
     * place is never taken for where they went, and null while the others aren't drawn (`setHidden`). Not for anyone
     * the visitor blocked, nor for everyone at once when the visitor leaves the room themselves. Returns how to stop
     * being told.
     */
    onGone(fn: (pubkey: string, at: THREE.Vector3 | null) => void): () => void;
    /** Press whoever's picture the ray is on, as choosing them from the People list does. True if someone was. */
    pressAt(raycaster: THREE.Raycaster): boolean;
    /** What pressing a picture does. The room's controls set it. */
    onPerson(cb: (pubkey: string) => void): void;
    /** Everyone else in the room, as they are being drawn. */
    people(): Member[];
    /** How loud other people's voices are for this visitor, from 0 to 1. Theirs to set, and nobody else's. */
    setVolume(volume: number): void;
    /**
     * Stop drawing the others, or draw them again: for the moments a visitor is shut in the crossing's room, where
     * someone standing in the same spot would otherwise be in it with them. They are still there, and still heard.
     */
    setHidden(hidden: boolean): void;
    /** During a crossing, resend only a previously published head in this room. No arrival pose before release. */
    setTransit(held: boolean): void;
    /** After update and threshold sampling, before every drawing pass. */
    maskDoors(gates: readonly DoorSurface[]): void;
    /** Whether this visitor is offering their music to people nearby. */
    readonly musicOn: boolean;
    /** How many members their music is going to now. */
    readonly musicListeners: number;
    /**
     * Offer music to people nearby, or stop (null). It is sent only to members who are near and have turned on
     * hearing shared music. It ends when the visitor leaves the room.
     */
    shareMusic(track: MediaStreamTrack | null): Promise<void>;
    /** Whether to hear music people nearby share, and how loud. Off until the visitor turns it on. */
    setHearShared(on: boolean, volume: number): void;
    /** Stop hearing one member's music, or hear it again, whether or not they are sharing any now. Their voice is not affected. */
    muteMusic(pubkey: string, on: boolean): void;
    isMusicMuted(pubkey: string): boolean;
    /** Whether this visitor is offering their screen to the room. */
    readonly screenOn: boolean;
    /** How many members their screen is going to now. */
    readonly screenViewers: number;
    /**
     * Offer a screen to the room, or stop (null). It is sent only to members who ask to watch. It ends when the
     * visitor leaves the room, or stops it from the browser's own bar.
     */
    shareScreen(track: MediaStreamTrack | null): Promise<void>;
    /** Ask to be sent a member's screen, or stop. */
    watch(pubkey: string, on: boolean): void;
    isWatching(pubkey: string): boolean;
    /** The line a member's screen arrives on, or null before they are connected. It is empty unless watched. */
    screenOf(pubkey: string): MediaStream | null;
    /**
     * Stop hearing one member's voice, or hear it again. They are still seen, and still see and hear this
     * visitor. Their music, if they share any, is a separate choice (`muteMusic`). Nobody is told. It lasts while
     * they are here.
     */
    mute(pubkey: string, on: boolean): void;
    isMuted(pubkey: string): boolean;
    /** Draw one member as their simple look whatever model they wear, or as their own again. Nobody is told. It lasts while they are here. */
    showSimple(pubkey: string, on: boolean): void;
    isSimple(pubkey: string): boolean;
    /** Whether this world draws people's own models at all (its `looks`). */
    drawsModels(): boolean;
    /** How each member is being drawn: for tests. */
    lookInfo(): LookInfo[];
    /**
     * Why someone wearing a model of their own is drawn as their simple look because its file didn't come: its cause and
     * host, for their card (`fileFaultLine`). Null where it came, is on its way, or isn't drawn for another reason.
     */
    lookFault(pubkey: string): FileFault | null;
    /**
     * Stop being in a room with one member: the connection to them is closed and not made again. To them, this
     * visitor has left. Someone who came by name stays blocked on this site when they come back; a guest is a new
     * key each visit, so that block lasts this visit. Returns their name, or null if they aren't here.
     */
    block(pubkey: string): string | null;
    /** Let someone back, by the key `blocked()` lists them under. */
    unblock(key: string): void;
    /** Everyone this visitor has blocked: named people, kept on this site, and guests blocked this visit. */
    blocked(): {
        key: string;
        name: string;
        kept: boolean;
    }[];
    /**
     * People the visitor has blocked everywhere: their own client's list, as it arrived with them. Nobody on it
     * is connected to during this visit. It isn't kept here, and isn't undone here: it is their client's.
     */
    blockAlso(keys: string[]): void;
    /** How many people are blocked by the visitor's own client's list. */
    readonly blockedElsewhere: number;
    /**
     * The named people blocked here during this visit, by identity key: what a world reports to the visitor's
     * client as they leave, so the client can ask whether to block them everywhere.
     */
    newlyBlocked(): string[];
    /** Call once per frame with the seconds since the last one. */
    update(dt: number): void;
    /** What this visitor currently sees of each member (for tests and debugging). */
    info(): AvatarInfo[];
    /** Where everyone else's head is now, over the floor (x, z): for a seat already taken. */
    heads(): [number, number][];
    /**
     * Where each of the room's other members is now, for a world's own scene (the template's `ctx.presence.heads()`):
     * this page's own id for each (`RoomHead`), their head in the world's space, where it faces, and whether they are in a
     * headset. Read only. Only those drawn here (a
     * member arriving unseen isn't), never the visitor themselves, and nothing presence doesn't already show: no key, no
     * name.
     */
    roomHeads(): RoomHead[];
    /**
     * This visitor is seated on one of the world's seats, or has stood up: the room is told they are seated (their size
     * says `sitting`, with their own measurements where a headset read them, else the Docent's), whatever their headset
     * reads, so everyone sees them seated.
     */
    setSeated(seated: boolean): void;
    /**
     * Everyone who is being drawn, as what they are drawn with: for a world that draws people with something other
     * than Three.js (engine-people.ts). Their figures, names, pictures and words are made here whatever draws them,
     * so they look the same in every world, and nothing about who is where is worked out twice.
     */
    drawn(): PersonDrawn[];
}
/** One person as they are being drawn now. Every part is where it is in the world: read it, and change nothing. */
export interface PersonDrawn {
    pubkey: string;
    name: string;
    /** Between 0 and 1: less as they come very close, so that nobody fills another's view. */
    opacity: number;
    /** Their head, body and hands. A change of look, or a pass that checked out, makes a new one. */
    figure: Figure;
    /** Their name, over their head. */
    label: THREE.Sprite;
    /** Their own picture, over their name. */
    picture: THREE.Sprite | null;
    /** What they last wrote, for a few seconds. */
    bubble: THREE.Sprite | null;
    /** Lit while they say they are recording. */
    light: THREE.Sprite | null;
    /** A column of light while they are being pointed out. */
    beam: THREE.Sprite | null;
    /** The item they say they hold, by its coordinate, or "": the colours they chose for it, and where it is. */
    holding: string;
    tints: Record<string, string>;
    held: THREE.Object3D | null;
    /** The hat they say they wear, by its coordinate, or "": the colours they chose for it, and what is drawn for it. */
    wearing: string;
    wornTints: Record<string, string>;
    worn: THREE.Object3D | null;
}
/** A text panel that always faces the viewer. `width` is in metres. Drawn from the shared label atlas (label-atlas.ts): `{ atlas: false }` for a sprite of its own. */
export declare function textSprite(text: string, color: string, width: number, opts?: LabelOptions): THREE.Sprite;
/**
 * A few written words in a speech bubble, facing the viewer: light paper, dark ink, a small tail underneath. It is
 * as wide as its words need, up to `width` metres, and stands on its own bottom edge. The words are drawn as text
 * and as nothing else. Drawn from the shared label atlas, as `textSprite`.
 */
export declare function speechSprite(text: string, width?: number, opts?: LabelOptions): THREE.Sprite;
/**
 * The parts of a held thing that matter to whoever holds it, in its own space as the kit draws it (stood on the middle
 * of its base): the eye of its sight, its muzzle, and its counter's card above it. Kept clear of the bar and the thumb
 * buttons (held-view.ts, `clearParts`). `aspect`: of the view, where it is held at the shoulder. A thing with none of them keeps its middle top clear.
 */
export declare function heldParts(described: {
    aim?: {
        at: readonly number[];
    } | null;
    muzzle?: readonly number[] | null;
    does?: {
        use?: string;
    } | null;
    script?: unknown;
} | null, size: {
    tall: number;
}, aspect?: number | null): HeldPart[];
/**
 * Where the visitor's held thing sits in a flat screen's view, by the kit's one rule, in the camera's own space (x right,
 * y up, -z ahead): its base (`base`: a model stands on the middle of its base), its turn, how far off it is, and the hold
 * it came from. The hold is the kit's, by the form it knows: `HELD_HOLD_TOUCH` on a touch screen held upright (this
 * page's own size, which is a frame's under a client), `HELD_HOLD_SHOULDER` for a long gun, else `HELD_HOLD`. Only what matters on the thing (its sight, its
 * muzzle, its counter) is kept clear of what covers the view (`viewCovers`); a grip may run behind the bar (the owner,
 * 2026-12-03: "like cyberspace for the gun position"). `over` is a trial's alone.
 */
export declare function heldPlaceInView(view: {
    fov: number;
    aspect: number;
    width: number;
    height: number;
}, described: {
    size?: readonly number[];
    aim?: {
        at: readonly number[];
    } | null;
    muzzle?: readonly number[] | null;
    does?: {
        use?: string;
    } | null;
    script?: unknown;
} | null, over?: {
    hold?: ViewHold | null;
    covers?: HeldCover[] | null;
    side?: "left" | "right";
}): {
    base: [number, number, number];
    turn: [number, number, number];
    depth: number;
    hold: ViewHold;
};
/** How loud a meter's samples are: their root mean square. A plain loop, for it is read for every voice every frame. */
export declare function meterLevel(samples: Float32Array): number;
export declare function createPresence(d: PresenceOptions): Presence;
