import * as THREE from "three";
import { type PerformanceMonitor } from "./performance.js";
export { createPerformanceMonitor, type PerformanceMonitor, type MonitorOptions, type MonitorDetail, type MonitorReading } from "./performance.js";
export { faceAsMeant, headYaw, turnAbout, turnVisitor } from "./turn.js";
export { createChimera, speechVoice, voiceRanges, type SpeechVoice, type SpeechLine } from "./chimera.js";
export { createGameHud, type GameButton } from "./game-hud.js";
export { createConsole, type XrConsole } from "./console.js";
export { readingPlace } from "./board-read.js";
export { createLeadHand, LEAD_HAND, type HandPose, type LeadHand } from "./lead-hand.js";
export { createGrabMark, GRAB_MARK, type GrabMark } from "./grab-mark.js";
export { createPressPointer, lastHit, noteHit, pointsTo, PRESS_POINTER, type PointedAt, type PointingFacts, type PressPointer, type RayHit } from "./press-pointer.js";
export { besideButton, boardPoint, createMenuAim, MENU_AIM, offEdge, type Aimable, type AimedMenus, type AimingHand, type MenuAim, type MenuAimFrame, type MenuOn, type MenuSeen } from "./menu-aim.js";
export { SAID_MORE } from "./said-line.js";
export { carefulRow, type PressBoard, type PressBox } from "./press-boxes.js";
export { pressMeans } from "./ui/same-press.js";
import type { Controls } from "./ui/model.js";
import { agentsAction, AGENTS_ROW } from "./ui/agents-row.js";
import type { CommentToolWorld } from "./comment-tool.js";
import { type GoOptions } from "./index.js";
export { AtlasLabel, ATLAS_PAGE, labelAtlas, setLabelText, type LabelOptions } from "./label-atlas.js";
export { createPresence, createRoomIds, speechSprite, textSprite, type AvatarInfo, type OwnHeldDoes, type OwnHold, type Presence, type PresenceOptions, type RoomHead } from "./presence.js";
export { createHeldTag, heldTagLines, HELD_TAG, type HeldDoes, type HeldTag } from "./held-tag.js";
export { addRoomControls, type RoomFollows, type RoomNotes, type Travelling } from "./room-controls.js";
export { addDoorControls, vouchedWords, type DoorControls, type DoorControlsOptions, type MenuDoor } from "./door-controls.js";
export { CLICKED_MEANINGS, MEAN_REACH, MEANT_THINGS_MOST, type Means, type MeaningSaid, type MeantThing, type MeantValue } from "./means.js";
export { OFFER_WORDS, type PlaceOffer, type PlaceOffered } from "./offer.js";
export { createControls, type Controls, type ControlsCover, type ControlsMoving, type ControlsOptions } from "./ui/model.js";
export interface CaptureOptions {
    /** Width of the panorama in pixels; the height is half of it. Default 2048, at most 4096. */
    width?: number;
    /** Objects to leave out, such as text that is specific to one visitor. */
    hide?: THREE.Object3D[];
    /** WebP quality from 0 to 1. Default 0.82. */
    quality?: number;
}
/**
 * Capture a world's preview (spec §5.8): a 360° still, twice as wide as tall,
 * taken from `position` (use the default entry point, at eye height). The
 * centre of the image is the view along -Z from there.
 *
 * Returns a WebP file. Publish it by hash; the announcement's `preview` tag
 * carries the address, the type `pano`, the SHA-256 and the dimensions.
 */
export declare function capturePanorama(renderer: THREE.WebGLRenderer, scene: THREE.Scene, position: THREE.Vector3, opts?: CaptureOptions): Promise<Blob>;
/**
 * A panorama's file made ready for a portal window, decoded off the page's own thread where the browser can
 * (`createImageBitmap`), and at `size` where given (a hall's windows take `HALL_PICTURE_SIZE`). Handing three.js a
 * plain `<img>` instead has it flipped and colour-converted at upload, which decodes the whole picture again on the
 * main thread: 60 to 350 ms for a 2048x1024 panorama (BitPortal's soak trial, 2026-12-03). The bitmap is already the
 * right way up, so the texture is uploaded as it is, and closed when the texture is disposed.
 *
 * Where there is no `createImageBitmap`, an `<img>` as before.
 */
export declare function decodePanorama(file: Blob | Uint8Array, size?: {
    width: number;
    height: number;
}): Promise<THREE.Texture>;
export { pictureAverage } from "./picture-average.js";
/** Prepare a loaded panorama image for use in a portal window. */
export declare function panoramaTexture(image: TexImageSource): THREE.Texture;
export interface PortalWindowOptions {
    /** An alpha texture that cuts the window's shape (an arch, say) out of the geometry. */
    mask?: THREE.Texture;
    /**
     * How far back, at most, the view is taken from, in metres (default 1.5).
     * A true window seen from across a room shows only a sliver of what is
     * behind it, which for a preview is usually nothing recognisable. So the
     * view is worked out as if the viewer stood no further away than this:
     * from a distance they see a wide view, and close up it behaves like a real
     * window. `Infinity` gives a true window at every distance.
     */
    reach?: number;
    /**
     * What the window's surface is. `"glass"`, the default: the 360 picture still and sharp, seen as through a doorway
     * (the owner, 2026-12-16: "Can we go back to our original doors 360 images? I decided that i no longer like that
     * shader over the door images"; docs/backlog/doors-clear-again.md). `"water"`, asked for: what is behind is bent by
     * slow ripples, with a faint shimmer and a soft glow at the edge, calm until touched (`ripplePortal`), and finer,
     * deeper water over a soft picture (`PORTAL_SOFT_WATER`).
     */
    surface?: "water" | "glass";
    /**
     * What the texture is. `"pano"`, the default: a 360 panorama, seen as through a doorway. `"flat"`: a flat picture
     * or a door's own art, laid across the window as it is, for a world with no panorama.
     */
    picture?: "pano" | "flat";
    /**
     * Whether things may move, asked as it is drawn: the kit's own Motion setting (`controls.theme.motion`). Off, the
     * surface is still and a ripple is a brief brightening where it touched. Left out, the browser's own
     * reduced-motion preference.
     */
    motion?: () => boolean;
    /**
     * What shows under the water where there is no picture yet, or none at all (docs/plans/doors-come-to-be-seen.md,
     * "Every door is water at once"): a soft field of this colour, darker at the window's edges and lighter where the
     * arch glows. Left out, a dim blue. A picture fades up over it (`setPortalPicture`).
     */
    field?: THREE.ColorRepresentation;
}
/** How long a picture takes to fade up under a window's water, and back down, in seconds (`setPortalPicture`). */
export declare const PORTAL_PICTURE_FADE_S = 0.4;
/** How many ripples a window holds at once, and how long each takes to spread and fade, in seconds. */
export declare const PORTAL_WATER: {
    readonly ripples: 8;
    readonly rippleS: 2.5;
};
/**
 * On a window of water only (`surface: "water"`; glass, the default since 2026-12-16, has none): the deeper water over
 * a soft picture (`pano-soft`) with no full one over it (the owner, 2026-12-05: "can we make the
 * water shader more pronounced to hide the lower quality?", then "a smaller pattern so we can see the liquid and not
 * notice the blured 360 image so much"): fine ripples, three short wave trains crossing (each a fifth to a tenth of
 * the door's height), bending what is seen along their slope (`bend`, in the picture's own measure, at the most about
 * three times this), shading it with their rise and fall (`light`), and gathering light where the surface lies level
 * into thin lines curving round uneven cells, as at the bottom of a pool (`sparkle`). The eye goes to the liquid, not to the blur; the place still reads through it. Under reduced motion it
 * stands still, as strong.
 */
export declare const PORTAL_SOFT_WATER: {
    readonly bend: 0.0045;
    readonly light: 0.04;
    readonly sparkle: 0.12;
};
/**
 * Give a window its picture, or take it away (null): it fades up under the water over `fade` seconds (default
 * `PORTAL_PICTURE_FADE_S`), and back down; 0 is at once. `layer: "soft"` is the small, soft picture (`pano-soft`),
 * which lies under the full one: the full one fades in over it, and back down to it. The texture stays the caller's.
 * Nothing happens on a mesh that isn't a window.
 */
export declare function setPortalPicture(window: THREE.Object3D, pano: THREE.Texture | null, o?: {
    fade?: number;
    layer?: "full" | "soft";
}): void;
/**
 * How much of a window's picture shows now, 0 (its field, or its soft picture, alone) to 1, or of its soft picture
 * (`layer: "soft"`): for tests and trials. Null for a mesh that isn't a window.
 */
export declare function portalPictureShown(window: THREE.Object3D, layer?: "full" | "soft"): number | null;
/**
 * A ripple on a portal window, from the point nearest `at` (a point in the world): rings that spread from there and
 * fade over `PORTAL_WATER.rippleS`. `strength` scales them (1 for someone walking through). Under reduced motion it
 * is a brief brightening where it touched. Nothing happens on a window of glass, or a mesh that isn't a window.
 */
export declare function ripplePortal(window: THREE.Object3D, at: THREE.Vector3, strength?: number): void;
/** A confirmed passage through this particular pane. Ordinary water touches never disturb glass. */
export declare function glassPassage(window: THREE.Object3D, at: THREE.Vector3, motion?: boolean): void;
/**
 * A portal window's fragment shader: its own (`batched` false), with its uniforms, or the batch's (window-batch.ts),
 * where what is a window's own comes from its instance (`v…` varyings), its soft picture is a layer of one texture
 * array, and there is no full picture and no ripple (a window showing either draws itself). One body, so both draw
 * the same water.
 */
export declare function windowFragment(batched: boolean): string;
/**
 * A window into a panorama: the mesh shows the part of the destination that
 * lies behind it from where the viewer stands, so the view shifts as they
 * move, like looking through a doorway. The mesh's local -Z is "into" the
 * destination and lines up with the centre of the panorama. Its surface is
 * glass unless asked for water (`surface`), and a flat picture can be shown
 * instead of a panorama (`picture`).
 *
 * One material and one pass; its time is kept by the mesh itself as it is
 * drawn, so no world has to tick it.
 */
export declare function createPortalWindow(geometry: THREE.BufferGeometry, pano: THREE.Texture | null, opts?: PortalWindowOptions): THREE.Mesh;
type WindowDrawn = (renderer: THREE.WebGLRenderer, scene: THREE.Scene, window: THREE.Mesh) => void;
/** For the windows' shared draw (window-batch.ts): told each time a window draws itself, and in which scene. */
export declare function whenWindowDrawn(fn: WindowDrawn): void;
/** What a window shows now, for the windows' shared draw (window-batch.ts). Null for a mesh that isn't a window. */
export interface PortalWindowNow {
    material: THREE.ShaderMaterial;
    /** Its full picture, shown or still fading: 0 only where none is, nor is coming or going. */
    full: number;
    soft: THREE.Texture | null;
    softAmount: number;
    time: number;
    still: boolean;
    rippling: boolean;
}
/** Whether this is a window `createPortalWindow` made. */
export declare const isPortalWindow: (o: THREE.Object3D) => o is THREE.Mesh;
export declare function portalWindowNow(window: THREE.Object3D): PortalWindowNow | null;
export declare function addViewControls(controls: Controls, d: {
    renderer: THREE.WebGLRenderer;
    rig: THREE.Object3D;
    camera: THREE.Camera;
    hud?: {
        setHidden(hidden: boolean): void;
    };
    onState?: (state: string) => void;
    /**
     * The visitor left a headset session to come here (`arrival.read().context?.immersive`,
     * or however a client knows). They are offered the way back in before anything else.
     */
    arrived?: {
        title: string;
    };
    /**
     * The offer above has gone up, or been answered. `false` also comes whenever a session starts with no offer up
     * (one asked for at once on arrival, `arriveImmersive`, or a grant), so a world holding its doors for the offer
     * (`crossing.arrive({ hold })`) lets them open: a visitor back in VR is waiting on nothing.
     */
    onOffer?: (showing: boolean) => void;
    /**
     * The visitor's state as they leave to say who they are (in a room, their microphone on, moving the intense
     * way), so they come back as they left. The headset session is added here.
     */
    leaving?: (to: {
        title: string;
        address: string;
    }) => GoOptions | Promise<GoOptions>;
    /** False for a world that sets its camera's width itself, and so applies the visitor's own (`watchFov`, `visitorFov`). */
    fov?: boolean;
    /** Share a monitor with world controls, or opt out in a custom render pipeline. */
    monitor?: PerformanceMonitor | false;
    /** A session carried through a door was turned to face the room, by this many degrees (`faceAsMeant`). */
    onFaced?: (degrees: number) => void;
    /** "Comment to an agent" (comment-tool.ts): in every world unless this is false. Or what the world says of itself in one. */
    comments?: false | CommentToolWorld;
    /**
     * When this world says it is ready, for what the kit fetches afterwards (late.ts). Unless said, that waits until
     * the page has loaded and has drawn in peace for a few seconds.
     */
    settled?: PromiseLike<unknown>;
}): Promise<boolean>;
export { createFigure, type Figure, type FigureFacts, type FigureStyle } from "./figure.js";
export { addLookEditor, createLookPreview, LOOK_BESIDE_GAP, type LookBeside, type LookEditorOptions, type LookHats, type LookPreview, type WornHat } from "./look-editor.js";
export { createDocent, DOCENT_LIMITS, DOCENT_MESH, DOCENT_SPEAKING, DOCENT_STANDING_EYES, docentMeshBySize, type DocentDesignation, type DocentFigure, type DocentMoves, type DocentOptions } from "./docent.js";
export { shareSkeletons } from "./skeletons.js";
export { skipWhileHidden } from "./hidden-skip.js";
export { keepStill, STILL_CHECK_EVERY, type KeptStill } from "./still.js";
export { floorIsClear, type FloorClearOptions } from "./floor-clear.js";
export { PERSON_FACES } from "./docent-screens.js";
export { heldModelOn, type HeldModel, type HeldSide } from "./held-hands.js";
export { heldInPalm, heldTurn, holdInHand, howHeld, mirroredGrip, palmOnGrip, HELD_CLOSED, HELD_ONE_HAND, type HowHeld, type HeldCarry, type HeldClose, type HeldGrip } from "./held.js";
export { HELD_HOLD, HELD_HOLD_SHOULDER, HELD_HOLD_TOUCH, HELD_NUDGE_MOST, HELD_SMALLEST, clearParts, partOnView, type HeldCover, type HeldPart, type ViewHold } from "./held-view.js";
export { drawnOver, HELD_OVER, isDrawnOver } from "./held-over.js";
export { addViewCover, viewCovers, type ViewBox } from "./view-covers.js";
export { createTouchPad, PAD_SIZES, RUN_PAST, STICK_REST, type PadButtons, type TouchPad } from "./touch-pad.js";
export { BRISK, closerFov, createBrisk, createBriskBody, createBriskWalk, createBriskZoom, briskPace, briskPress, briskWant, CTRL_W_WORDS, moveInParts, tellOfCtrlW, type Brisk, type BriskBody, type BriskGround, type BriskHeld, type BriskOptions, type Feel } from "./brisk.js";
export { createCrouch, CROUCH_DROP, CROUCH_EASE_S, CROUCH_PACE, type Crouch } from "./crouch.js";
export { createDoorHall, hallMayShow, hallPicturesInfo, HALL_DOORS_MOST, HALL_GATES_KEPT, HALL_WALL_X, HALL_WALLS_PAST_END, HALL_PICTURE_SIZE, HALL_PICTURES_KEPT, HALL_PICTURES_MOST, HALL_WORDS, type DoorHall, type DoorHallOptions, type HallDevice, type HallDoor, type HallPage } from "./door-hall.js";
export { checkHallDoor, followHall, HALL_SECTION, SITE_CHECK_KEPT_MS, type FollowedHall, type HallChecked, type HallPageHooks } from "./follow-hall.js";
export { padMeanings } from "./ui/model.js";
export { createEarlyGrabs, type EarlyGrabs } from "./grab-early.js";
export { createXrInput, type Carried, type GrabOptions, type XrInput, type XrInputInfo, type XrInputOptions } from "./input.js";
export { createFrameGuard, FRAME_GUARD_SAYS, WORLD_PART_STOPPED, type FrameGuard } from "./frame-guard.js";
export { worldPlay, WORLD_BODIES_MOST, type WorldBody, type WorldLanded, type WorldPlay } from "./world-play.js";
export { handsOff, heardPad, keepHandsOff } from "./hands-off.js";
export { CASUAL_COMFORT, DEFAULT_COMFORT, INTENSE_COMFORT, isIntense, readPad, type Comfort, type PadState } from "./actions.js";
export { addPanelControls, createPanels, type Panel, type PanelButton, type PanelContent, type PanelInfo, type Panels, type PanelsOptions } from "./panels.js";
export { LIBRARY_LIMITS, PANEL_LIMITS, PANEL_LOOKS, type LibraryItem, type PanelLook, type PanelPlace, type PanelRecord, type PanelSource } from "./panel-store.js";
export { markReloaded } from "./reloaded.js";
export { createStay, goingToComeBack, markComingBack, STAY_BACK_SEC, wasRefreshed, type Stay, type Stood } from "./stay.js";
export { runningBuild, watchFresh, type Fresh, type FreshOptions } from "./fresh.js";
export { freshAction } from "./ui/fresh.js";
export { worldLog, type WorldLog } from "./world-log.js";
export { noteWorld } from "./noted.js";
export { arrivalWaits, onArrivalTimed, type ArrivalFigure } from "./arrival-time.js";
export { DebugLog, checkReport, checkSchema, describe as describeLog, forgetKept, readKept, type Report as LogReport, type Schema } from "./debug-log.js";
export { drawCauses, watchFrames } from "./debug-frames.js";
export { createDragLook, createStepPace, createStroll, dotsBetween, DOUBLE_TAP, DRAG_LOOK, dragTurn, FACE_RATE, LEVEL_RATE, levelled, TILT_LIMIT, KEY_TURN, PATH_MOST, reachOf, RUN, stepAlong, TAP_REACH, TOP_SPEED, WALK_SPEED, type StepPace, type Stroll } from "./stroll.js";
export { createFloorMarks, type FloorMarks } from "./floor-mark.js";
export { DOOR_REACH, DOOR_SPACING } from "./gate-size.js";
export { hyperspaceMaterial, leadsToMainPlace, mainDoorDetail, mainDoorFrameGeometry, MAIN_DOOR_HEIGHT, MAIN_DOOR_HYPERSPACE, MAIN_DOOR_NEON, MAIN_DOOR_SCALE, MAIN_DOOR_SIGN_HEIGHT, MAIN_DOOR_SPRING, type MainDoorDetail } from "./main-door.js";
export { centrepieceSetting, mainDoorCandidates, mainDoorSetting, mainDoorSpot, mainDoorTries, MAIN_DOOR_ROOM, MAIN_DOOR_SPOTS, type Centrepiece, type MainDoorCandidate, type MainDoorSpot, type MainDoorSpotOptions, type MainDoorTry, type MainDoorWhy } from "./main-door-spot.js";
export { doorArcStep, doorRow, doorsOnArc, doorsTooClose, type DoorPlace } from "./door-layout.js";
export { addJump, createJump, JUMP_GRAVITY, JUMP_HEIGHT, JUMP_SPEED, type AddJumpOptions, type Jump } from "./jump.js";
export { viewScale } from "./sign.js";
export { arrivedSettings, arriveWith, currentSettings, reportSettings, type TravelSettings } from "./settings.js";
export { fullscreenState, fullscreenWaiting, prefersFullscreen, resumeFullscreen } from "./ui/fullscreen.js";
export { DOOR_STAYED, fromDoorway, stepOutOfDoor } from "./door-stayed.js";
/**
 * Run something each time the browser says a headset session may start with no press (`sessiongranted`, as a browser
 * that carries the session from one page to the next says it, and BitBrowser again when a sign-in window it opened
 * in VR closes): at once if it already has. The kit listens from the moment it is loaded, since the event comes
 * early, and for as long as the page lives; a page with its own way into VR (BitPortal's way home) calls this rather
 * than listening itself, so the event is never missed for having come first. Given `again`: false for the first word
 * on the page, true after. Returns how to stop. Starting a session while one is on is the caller's to skip.
 */
export { whenSessionGranted } from "./ui/headset.js";
export { arriveImmersive, arrivalTimes, pauseForStars, sayInputSources, sessionFeatures, sessionInit, starsHeld, STARS_TURN, takeArrival, ARRIVE_CARD, ARRIVE_SESSION_INIT, type ArriveImmersiveOptions, type ArrivalTimes } from "./arrive.js";
export { heldUntilWarm, holdUntilWarm, warmedInPieces, warmPrograms, WARM, type Warmed } from "./warm.js";
export { loadPicture, loadPictureDots, onPicturesChange, PICTURE_LIMITS, setShowsPictures, showsPictures } from "./picture.js";
export { addDeskControls, FOV_STEPS, LOOK_STEPS, lookScale, onDeskChange, setLookScale, setVisitorFov, visitorFov, watchFov } from "./desk.js";
export { agentsAction, AGENTS_ROW };
export type { CommentTool, CommentToolOptions, CommentToolWorld } from "./comment-tool.js";
export type { CommentChoice, CommentResult, CommentTarget } from "./comment-choice.js";
export { addSavesControls, byName, figureAction, hereAs, identityAction, identityHost, identitySection, identityWords, onHereAs, passWait, passWaitWords, type PassWait, seekPass, signerAction, signerNamed, signerWho, useWorldSigner, worldGate, worldPeople, worldPublish, worldSaves, worldSigner, youCard, type Leaving } from "./ui/identity.js";
export { addVrWayControls, VR_WAY_TABS, type VrWayControlsOptions } from "./ui/vr-way-controls.js";
export { OWN_PAGE_WORDS } from "./ui/vr-way.js";
export { addGateControls, createPaidGate, GATE_TIMES, type GateOffer, type GateReason, type GateSigner, type GateState, type PaidGate, type PaidGateOptions } from "./front-room.js";
export { createSaves, OTHER_SAVES, SAVE_NEWS, type OtherSave, type Saved, type SaveResult, type Saves, type SavesOptions } from "./saves.js";
export { foundRelays, publishBacked, queryBacked, relayBackup } from "./relay-book.js";
export { handOverSaves, type HandedSaves, type MayGo, publishWithRoom, savesOwed } from "./relay-room.js";
export type { CommentSent, CommentToSend } from "./spatial-comment.js";
export { createScores, type ScoreHand, type Scores, type ScoresOptions } from "./scores.js";
export { addScoreControls, type Scoring, type ScoringOptions } from "./scoring.js";
export { createItems, fitToSize, ITEM_BUDGET, onItemsChange, overHatLimits, setShowsItems, showsItems, withinBudget, type Items, type ItemsOptions, type Worn } from "./items.js";
export { ADD_REFUSED, createBag, type Bag, type BagHand, type BagOptions, type BagResult } from "./bag.js";
export { offerItemFor, worldBagAdd, type WorldBagAdd } from "./bag-add.js";
export { createItemLayer, type ItemLayer, type ItemLayerOptions, type LaidItem, type LayItemOptions } from "./laid-item.js";
export { itemLight, takesItemLight, type ItemLight } from "./item-light.js";
export { createHeldLamps, lampsOn, nextLit, LAMP_PARTS, type HeldLamp, type HeldLamps, type Lit } from "./held-lamp.js";
export { castingBodies, createHeldLight, HELD_LIGHT, isSolid, type CastingBodies, type CastingRules, type HeldLight, type HeldLightOptions } from "./held-light.js";
export { createLitReady, type LitReady } from "./lit-ready.js";
export { onSceneFrameEnd } from "./scene-frame.js";
export { FROM_YOUR_PHONE, ONE_MOMENT, PAYMENT_FIRST, PAYMENT_ON_ITS_WAY, refusedForNow, refusedWords } from "./refused.js";
export { itemIn, TRYING_WORDS, type Bagging, type BaggingOptions } from "./bagging.js";
export { forgetReceipts } from "./receipts-kept.js";
export { createSelling, salePrice, type SaleAnswer, type Selling, type SellingOptions, type SellingSigner, type SellingWho } from "./selling.js";
export { createCancelled, fetchCancelled, CANCELLED_FRESH_SECONDS, CANCELLED_RETRY_SEC, type CancelledKeeper, type CancelledOptions, type CancelledRelays, type CancelledSource } from "./cancelled.js";
export { createPaidShown, type PaidShown, type PaidShownOptions, type Shower } from "./paid-shown.js";
export { showsBought, setShowsBought, onBoughtChange } from "./shows-bought.js";
export { addBagControls } from "./bag-pictures.js";
export { createItemPreviews, type ItemPreviews, type ItemPreviewsOptions } from "./item-preview.js";
export { allowScript, mayHold, scriptAllowed } from "./hold.js";
export { paintHealth } from "./paint-health.js";
export { latePlay as createPlay } from "./play-late.js";
export type { Landed, Play, PlayBody, PlayInfo, PlayOptions, PlayPerson, PlaySnapshot } from "./play.js";
export { runInBox, type BoxAsk, type BoxRun, type ItemBoxOptions } from "./item-box.js";
export { addItemControls, TAP_MS, type ItemControls, type ItemControlsOptions } from "./item-controls.js";
export { createDoorRatings, type DoorRatings, type DoorRatingsOptions } from "./door-ratings.js";
export { ordinal, someOf, worldPersonLines, type PersonLines } from "./person-lines.js";
export { createAchievements, type AchievementHand, type Achievements, type AchievementsOptions } from "./achievements.js";
export { addAchievementControls, type Achieving, type AchievingOptions } from "./achieving.js";
export { createMessages, type Conversation, type MessageHand, type Messages, type MessagesOptions, type MessagesState } from "./messages.js";
export { addMessagingControls, type Messaging, type MessagingHand, type MessagingOptions } from "./messaging.js";
export { addFollowingControls, keyIn, type Following, type FollowingHand, type FollowingOptions } from "./following.js";
export { createProfiles, readProfile, type Profile, type Profiles } from "./profiles.js";
export { createPeople, type FollowHand, type FollowResult, type FollowWhy, type People, type PeopleOptions } from "./people.js";
export { askOwn, askSoon, askWell, learnFrom, relaysWell, sendWell, type AskedOwn, type SentWell } from "./relay-book.js";
export { BAG_ADD_WAIT_MS, createWorldSigner, type BagAdded, type BuyAnswer, type ItemAsked, type LookAsked, type SignerState, type WorldSigner } from "./signer.js";
export { allowOwnFilesWords, OWN_FILES_WAIT, type OwnFilePut, type OwnFiles, type OwnFilesNo, type OwnRefused, type OwnUnknown } from "./own-files.js";
export { PAY_UNHEARD, type PayAnswer } from "./pay-answer.js";
export { publishLook, type PublishedLook, type PublishLookOptions, type PublishLookRefusal } from "./publish-look.js";
export { publishItem, type PublishedItem, type PublishItemRefusal } from "./publish-item.js";
export { askClientForSignIn, clientPanelOpen, clientSignsInAt, onClientSignIn, type ClientPanelMode } from "./client-frame.js";
export { clientFreesMouse, onClientFreesMouse } from "./mouse-free.js";
export { currentForm, deviceForms, formFor, startingForm, usedForm, type DeviceForms, type Form } from "./form.js";
export { middleDotWanted, type MiddleDotAsks } from "./middle-dot.js";
export { createFps, heldKey, lookAfter, strideOf, takingMouse, LOOK_SPEED, PITCH_LIMIT, SPRINT, type Fps, type FpsOptions, type Held } from "./fps.js";
export { addSoundControls, createSounds, CUES, type Cue, type Jukebox, type Song, type SoundLevels, type Sounds, type SoundsOptions, type SoundTheme } from "./sound.js";
export { addWavlakeControls, cleanRelease, cleanTrack, createWavlake, releaseTracks, searchWavlake, WAVLAKE, WAVLAKE_PREVIEW_SAID, wavlakeMatch, wavlakeSong, type WavlakeCatalog, type WavlakeControlsOptions, type WavlakeFound, type WavlakeOptions, type WavlakeRelease, type WavlakeTrack } from "./wavlake.js";
export { browserVoice, computerVoice, createVoice, recordVoice, toPcm16, type Hearing, type SpeakRoom, type Voice, type VoiceSource, type VoiceState } from "./speech.js";
export { clipListener, type HeardEnd, type HeardFailure, type HeardWords, type Listener, type Listening } from "./listen.js";
export { createKeyboard, PASTE_SAID } from "./keyboard-late.js";
export type { AskOptions, Keyboard, KeyboardOptions } from "./keyboard.js";
export { outOfVr, whenWindowGone, type Opened, type VrAsideWhy } from "./ui/vr-aside.js";
export { createLibrary, type Library, type LibraryOptions } from "./library.js";
export { CHAMBER_ORDER, createChamber, createCrossing, laySign, SIGN, type ArriveOptions, type Chamber, type Crossing, type CrossingOptions, type CrossingRead, type CrossingState, type SignRow } from "./chamber.js";
export { HOME_ROW, unableToOpen } from "./crossing-sign.js";
export { CARD, type CardRead, type CrossingAnswer, type CrossingCard } from "./crossing-card.js";
export { createDetailsPanel, costWords, DETAILS, detailsAt, detailsFacts, detailsFlatPlace, detailsHeadsetPlace, fetchWorldFile, layDetails, markdownToText, priceWords, type DetailsFetch, type DetailsHandle, type DetailsOpen, type DetailsPanel, type DetailsPanelOptions, type DetailsTarget } from "./world-details-panel.js";
export { addCameraControls, canRecord, isPhoto, recordClip, saveFile, takePicture, takeSelfie, type Camera, type CameraOptions, type Capture, type Clip } from "./camera.js";
export { addTalk, lineSeconds, talkLines, talkHeardFrom, TALK_HINT, TALK_PANEL, WALK_AWAY, OPENING_MS, CLICK_AFTER_MS, ENDED_STAYS_S, type AddTalkOptions, type Talk, type TalkView, type TalkVoice } from "./talk.js";
export { repliesUp } from "./replies-up.js";
export { createPortalThreshold, createPortalProbe, createPortalWalk, type DoorSurface, type Contact, type Sample, type Decision, type Threshold } from "./portal-threshold.js";
