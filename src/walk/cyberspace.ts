/**
 * Cyberspace, a second scene of the room's page (docs/plans/cyberspace.md; the owner's sketch of 2026-12-02 and the
 * orchestrator's answers the same day). Loaded only on the way in, from the room's own doorway.
 *
 * Two corridors cross on a grid floor. The visitor arrives on a round platform at the foot of the way in, near the
 * crossing, where the search panel stands. The arm beyond the panel holds what a search found. The arm to its left
 * is the visitor's Saved Doors. The arm to its right is the Feed, sorted by "Hash tags", "Friends saves" or
 * "User rating", each a BitFeed recipe (src/shared/feed.ts). Behind the arrival the way in ends in its wall: your room
 * is its own place, one row of the menu away (the owner, 2026-12-16).
 *
 * Each arm is the kit's own hall of doors (`createDoorHall`, `look: "neon"`), fed a page at a time from what is here
 * (the visitor's own first, then strangers' whose site vouches): it goes on for as far as the visitor walks, and costs the same however far that is. The kit draws each
 * door and says, from what it checked itself, what another world is: its tiles and kind from its signed announcement,
 * "Listed by …" from a signed list naming it. This file gives a door only its name, why it is here, and where it
 * leads (`followHall` tells the room's page which doors stand, for walking into, pointing at and the Airlock).
 *
 * What is typed, found or walked past is never sent anywhere (src/shared/cyberspace.ts says how the search is done).
 */
import * as THREE from "three";
import { litAs } from "./lit-area.js";
import { createDoorHall, DOOR_SPACING, followHall, HALL_WALL_X, HALL_WALLS_PAST_END, portalPictureShown, type DoorHall, type FollowedHall, type HallDevice, type HallDoor, type HallPage } from "nswp-sdk/three";
import type { Controls } from "nswp-sdk/ui";
import { createGlowWalls, type PortalGate } from "nswp-sdk/home";
import { DOOR_LOOK, DOOR_SHARPEN, drawnSmall, keepDoorLook, windowsOf } from "./door-look.js";
import type { Entry } from "../shared/catalog.js";
import { commonTopics } from "../shared/find.js";
import { PAGE_DOORS, search, type Searched } from "../shared/cyberspace.js";
import type { RoomWords } from "../shared/room-words.js";
import { createHeardHalls, HALL_WORD, hallTitle, hallToSay, IN_WORD, type HallSaid, type HeardHall } from "../shared/shared-halls.js";
import { FEED_SORTS, type FeedSort } from "../shared/feed.js";
import { STRANGER_CHECKS_PAGE, STRANGER_CHECKS_VISIT } from "../shared/verify.js";
// Where each arm's hall begins, and which arm a point is in: one with the place a visitor is said to be (cyberspace-place.ts).
import { armAt, HALL_FROM, type Arm as PlaceArm } from "../shared/cyberspace-place.js";
import { cyberCity } from "./cyber-city.js";
import { BEFORE_DOOR, besideDoor, facingBeside, type Back } from "../shared/cyber-back.js";

/** Where Cyberspace is, far from the room, so the two are never seen together. */
export const ORIGIN = new THREE.Vector3(0, 0, 600);
/** Half the crossing's width: where each hall begins. */
const HALF = 2.6;
/** How far out from its middle, both ways, a walk turns a corner of the crossing. */
const TURN_AT = 1.8;
/**
 * Where the way in ends behind the arrival, closed by its wall: a couple of steps behind them. Nothing stands there
 * (the owner, 2026-12-16: "We can remove that door behind the spawn area in cyber space"); your room is its own
 * place, one row of the menu away.
 */
const WAY_IN_END = 11.5;
/** Where the visitor arrives: on the platform at the foot of the way in, facing the crossing. */
const SPAWN = new THREE.Vector3(0, 0, 9);
/**
 * Whether the search box at the crossing's middle is walked around (true: nobody may stand in its footprint) or
 * through (false: like the rest of Cyberspace's lit shapes, it doesn't stop a walk). The owner's to choose; through,
 * until he says.
 */
export const LECTERN_WALKED_AROUND = false;
/** On a phone, nearer than this (metres) the lectern's buttons are each pressed; further, a tap on it is for typing. */
export const TAP_NEAR_M = 2.2;
/**
 * How long a search hall that has run out waits for a page from further back before it ends: three pages asked of the
 * relays at most, six seconds each (src/walk/main.ts, askFurther). Its sign says more doors are on their way meanwhile.
 */
const LATE_WAIT_MS = 20_000;
/** How long a companion's search waits for its doors asked for by id before it stands with what there is. */
const FETCH_WAIT_MS = 6_000;
/** How near a doorway they must stand for the bar's Save to be about it: about four steps, as in the room. */
const KEEP_NEAR = 3.4;
// The caps on asking strangers' sites (src/shared/verify.ts): a page of a hall at a time, four pages a visit.
export { STRANGER_CHECKS_PAGE, STRANGER_CHECKS_VISIT };

const CYAN = "#2ee6ff";
const MAGENTA = "#ff3df2";
const LIME = "#7dff9a";
const DIM = "#5a7a98";
const INK = "#e8f6ff";

/** How far into a hall its first row of doors stands (the kit's door-hall.ts). */
const FIRST_ROW = 3;
/**
 * The first two doors on the Feed's far wall, the ones that face the arrival: where the kit's hall stands them (its
 * first row 3 m in, a row every `DOOR_SPACING`, each side 2.2 m out), and half a door's width with its frame. The doors
 * come a moment after the arrival does, so they can't be measured then; trials/facing-the-doors.mjs holds this to them.
 */
export const FIRST_DOORS: readonly (readonly [number, number])[] = [0, 1].flatMap((row) => [-0.95, 0.95].map((edge) => [ORIGIN.x + HALL_FROM + FIRST_ROW + row * DOOR_SPACING + edge, ORIGIN.z - 2.2] as const));

/** The three arms, and the menu section that lists each one's standing doors. */
type Arm = PlaceArm;
const ARMS: Record<Arm, { section: string; color: string; at: [number, number]; turn: number }> = {
  // The search arm runs on beyond the panel (−z); the Feed to its right (+x); Saved Doors to its left (−x). A hall
  // runs along its own −Z, so each is turned to run down its arm.
  search: { section: "Search results", color: CYAN, at: [0, -HALL_FROM], turn: 0 },
  feed: { section: "Feed", color: MAGENTA, at: [HALL_FROM, 0], turn: -Math.PI / 2 },
  saved: { section: "Saved Doors", color: LIME, at: [-HALL_FROM, 0], turn: Math.PI / 2 },
};

export interface CyberspaceDeps {
  /** What to search for as it stands, from the link they came by (src/shared/search-arrival.ts): put in the box, as typed. */
  searching?: string;
  /** And the hashtag it was narrowed to, coming back. */
  searchingTopic?: string;
  scene: THREE.Scene;
  camera: THREE.Camera;
  controls: Controls;
  /** A door as the kit's hall takes it: where it leads, its name, why it is here, its picture, and what is signed about it. */
  hallDoor(entry: Entry, why: string, stranger: boolean): HallDoor;
  /** A doorway of a hall came: the room's page takes it for walking into and pointing at, as `entry`. */
  /** `ask`: a door someone else chose (in a companion's search): the Airlock shows the whole card. */
  addGate(gate: PortalGate, entry: Entry, ask: boolean): void;
  /** A doorway went (told before the hall disposes it). */
  dropGate(gate: PortalGate): void;
  /** Go through a door: the room's own way, by the Airlock. */
  travel(entry: Entry, how: "chosen" | "walked", ask?: boolean): void;
  /** What is pointed at now, for a doorway's glow. */
  pointedMesh(): THREE.Object3D | null;
  /** How the visitor plays, for how many doors stand at once. */
  device(): HallDevice;
  /** Whether things may move for this visitor (their Motion). */
  motion(): boolean;
  /** What people thought of each place: the visitor, and the people they follow. */
  ratings: { me(): string | null; counted(): readonly string[] | null; relays: string[] };
  /**
   * What the Saved Doors arm holds, in stretches, in order: their saved places in their wall's order, then each list
   * they follow. Where they have saved nothing and follow no list, the curator's list, with `hint` saying how to save.
   */
  saved(): { stretches: { title: string; entries: Entry[] }[]; hint: string };
  /**
   * What the operators' lists let through of what a search found, in the same order (src/shared/access.ts): the
   * visitor's own as this copy shows worlds, strangers' through their own engine (no block, nothing for adults).
   */
  allowed(rows: Searched[]): Promise<Searched[]>;
  /** What is kept of a stranger's site's answer (a day): vouched, didn't, or null where it hasn't been asked. */
  vouchedNow(entry: Entry): boolean | null;
  /** Ask a stranger's site whether it vouches for its world: only its manifest, nothing about the visitor. Kept a day. */
  askVouch(entry: Entry): Promise<boolean>;
  /** The Feed, in one of its sorts: each world with why it is there. */
  feed(sort: FeedSort, withStrangers: boolean): Promise<{ entry: Entry; why: string; stranger: boolean }[]>;
  /**
   * The Feed's Refresh, pressed: ask the relays again for what there is (the pool's one question, however fresh what is
   * kept), before the Feed is ranked and laid out anew. Only the visitor's press asks this.
   */
  askAgain(): Promise<void>;
  /**
   * The worlds there are to search, now: their own (lists, follows, curator) and strangers', as this copy permits.
   * `listedOnly` where this copy shows only the worlds its operator lists: the visitor's own are those, and strangers'
   * (anyone else's) come only with the panel's switch on, and only where their own site vouches for them.
   */
  worlds(): { known: Entry[]; strangers: Entry[]; listedOnly: boolean; further?: ReadonlySet<string> };
  /** Strangers' worlds are held until the operators' block lists are read: said on the panel meanwhile. */
  waiting?(): boolean;
  /**
   * Ask further back than the pool holds, where it came back full: the pool's own question, older than the oldest
   * held, a few pages (src/shared/cyberspace.ts, FURTHER_PAGES). Searched again as each page comes. Once a pool.
   */
  further?(): Promise<void>;
  say(words: string): void;
  /** In a headset: the kit's keyboard, in the scene. Null if they gave up. */
  ask(title: string, value: string): Promise<string | null>;
  /** The search box has just been given the keys by a press: whatever the browser does next with that press mustn't take them. */
  keysTaken?(): void;
  presenting(): boolean;
  /** Something to point at and select, as the room's own are. */
  addClickable(c: { mesh: THREE.Mesh; say: string; act(): void }): void;
  /**
   * Searches seen by the others in Cyberspace's room (docs/plans/cyberspace-shared-searches.md). Left out: every search
   * is the visitor's own, as before.
   */
  shared?: SharedDeps;
}

/** What Cyberspace needs of the room for shared searches. */
export interface SharedDeps {
  /** The room's words (the kit's `presence.say`/`heard`), while in the room and the kit has them. */
  words(): RoomWords | null;
  /** This visitor's own key in the room. */
  me(): string | null;
  /** "Search on my own", or arriving unseen: nothing of their search is said. */
  alone(): boolean;
  /** "Search on my own", kept on this device. */
  setAlone(on: boolean): void;
  /** Everyone else in the room as drawn: their key in the room, name, identity once proven, and head. */
  people(): { pubkey: string; name: string; identity?: string; head: THREE.Vector3 | null }[];
  /** The identities the visitor follows, or null while unknown. */
  follows(): readonly string[] | null;
  /** A world by its id, from what there is here to search, and whether it is a stranger's. */
  entryOf(id: string): { entry: Entry; stranger: boolean } | null;
  /** Ask the relays for worlds by id, for those of a companion's search not here: `entryOf` has them after. */
  fetch?(ids: string[]): Promise<void>;
}

export interface Cyberspace {
  readonly group: THREE.Group;
  /** The search box's lectern, read close by: what is said in a headset is kept off it (the console's `reading`). */
  readonly lectern: THREE.Object3D;
  /** Where to stand on arriving, and which way to face (radians about y). */
  readonly spawn: { x: number; z: number; facing: number };
  /** The edges of the first two doors of the Feed that face the arrival, on the floor, wherever the doors themselves are yet. */
  readonly firstDoors: readonly (readonly [number, number])[];
  /** Where a visitor may stand: the crossing, the way in, and each hall's corridor as far as it goes for now. */
  canStand(x: number, z: number): boolean;
  /** The crossing's four inner corners: where a walk from one arm to another turns (round-corners.ts). */
  corners: readonly (readonly [number, number])[];
  /** A place to walk to, brought inside. */
  inside(x: number, z: number): [number, number];
  /** Every frame, with how long since the last and where the eyes are. */
  update(dt: number, eye: THREE.Vector3, include?: (gate: PortalGate, pane?: THREE.Object3D) => void): void;
  /** The place of the doorway nearest the visitor, within a few steps: what the bar's Save is about. */
  nearDoor(eye: THREE.Vector3): Entry | null;
  approach(key: string, mix: number): void;
  /** Their saved places changed: Saved Doors is laid out again. */
  savedChanged(): void;
  /** Where the door of this world stands, or, with none, where they are themselves: which hall, and how far down it. */
  whereIs(eye: THREE.Vector3, id?: string): { arm: Arm | null; along: number; id?: string };
  /**
   * One step towards standing where `back` says, asked again and again under the stars: the hall is walked to that depth
   * for them, so its pages come. Null while there is nowhere to stand yet. `sure` once it is the door itself, or their own
   * place, and `rest` where the door is gone and the hall reaches as far as it stood.
   */
  standBy(back: Back, half: number): { x: number; z: number; yaw: number; sure: boolean; rest: boolean } | null;
  /** What they searched for goes, as with Clear: they signed out. */
  clearSearch(): void;
  /** For trials: what the panel says and what each arm holds. */
  readonly state: {
    /** What the panel's line says now. */
    panelSays: string;
    query: string;
    topic: string;
    strangers: boolean;
    found: number;
    /** Of what was found, the visitor's own: what a hall hands before they step into it. */
    foundOwn: number;
    foundFurther: number;
    shown: string[];
    took: number;
    searched: number;
    /** How many times a hall has been made, each arm counted: for trials of a long stay (trials/cyberspace-soak.mjs). */
    hallsMade: number;
    /** How many times the Feed's hall has been made: on arriving, a sort chosen, Refresh pressed, and nothing else. */
    feedMade: number;
    /** While Refresh is asking the relays again. */
    feedRefreshing: boolean;
    /** Worlds taken out of the Feed where they stood since it was laid out (blocked late), by id. */
    feedTakenAway: string[];
    pool: number;
    sort: FeedSort;
    feed: string[];
    feedStrangers: string[];
    feedWhy: string[];
    /** Why each door in the search arm is there, as its pages come. */
    searchWhy: string[];
    saved: string[];
    savedStretches: string[];
    savedHint: string;
    standing: Record<Arm, number>;
    /** Strangers' sites asked this visit, the strangers shown, those left out (their site didn't vouch), and whether the cap was reached. */
    strangersAsked: number;
    strangersShown: string[];
    strangersLeftOut: number;
    capReached: boolean;
    heard: string[];
    viewing: string;
    tracking: string;
    labels: string[];
    saidHall: HallSaid | null;
    saidIn: { by: string; at: number } | null;
  };
  /** The halls, for trials: how each one stands. */
  halls(): Record<Arm, ReturnType<DoorHall["info"]> | null>;
  /** Shared searches, for trials: be told what the room says, as the room's words would (when no kit words are given). */
  heardHall(by: string, value: unknown): void;
  heardIn(by: string, value: unknown): void;
  /** For trials: where a hall's end arch stands now (world x, z), or null where it shows none. */
  endOf(arm: Arm): [number, number] | null;
  /** For trials: each standing doorway, where it stands and which way it faces (x, z in the world). */
  doorsAt(): { arm: Arm; title: string; x: number; z: number; fx: number; fz: number; held: boolean; object: string; look: { full: number; soft: number } | null }[];
  search(): Promise<void>;
  /**
   * What the Feed weighs has changed (the pool's answer, a friend's list, a rating, the operators' lists): worlds it
   * didn't have stand after the doors there, and nothing standing moves or is made again. Only where a door that
   * stands may no longer be shown (a block list read) is the Feed laid out again. Its Refresh, pressed, re-ranks it all.
   */
  feedChanged(): Promise<void>;
  /** For trials: the walls (the kit's `createGlowWalls`). */
  walls(): ReturnType<ReturnType<typeof createGlowWalls>["info"]>;
  /** For trials measuring what they cost: the walls and their detail shown or not. */
  showWalls(on: boolean): void;
  /** For the owner's pictures of both (the kit's `sharpen`): every hall made again, its full pictures near or never. */
  sharpen(how: "near" | "never"): void;
  dispose(): void;
}

/** A sign's face (the halls' titles on the floor): its dark plate, its border and its lines, painted at `top` in `x`'s canvas. */
const paintCard = (x: CanvasRenderingContext2D, lines: string[], color: string, w: number, h: number, size: number, top = 0): void => {
  x.fillStyle = "rgba(4,10,18,0.88)";
  x.fillRect(0, top, w, h);
  x.strokeStyle = color;
  x.lineWidth = 6;
  x.strokeRect(3, top + 3, w - 6, h - 6);
  x.fillStyle = color;
  x.textBaseline = "middle";
  lines.forEach((t, i) => {
    x.font = `${i ? 400 : 600} ${i ? Math.round(size * 0.6) : size}px system-ui, sans-serif`;
    x.fillText(t, 28, top + (h / (lines.length + 1)) * (i + 1));
  });
};
/**
 * A plane's picture corners set to band `i` of `bands`, counted from the top. The picture's top is v = 1: a canvas is
 * turned the right way up as it's sent.
 */
export function toBand(g: THREE.PlaneGeometry, i: number, bands: number): THREE.PlaneGeometry {
  const uv = g.getAttribute("uv");
  for (let k = 0; k < uv.count; k++) uv.setY(k, (bands - 1 - i + uv.getY(k)) / bands);
  return g;
}
/**
 * Signs of one size on one sheet: each painted in its own band of one canvas, top to bottom, and each plane's picture
 * corners set to its band. Planes placed where they go, then merged (`stillPlanes`), are one draw on one picture.
 */
export function cardSheet(signs: { lines: string[]; color: string }[], w: number, h: number, size: number): { map: THREE.CanvasTexture; plane(i: number): THREE.PlaneGeometry } {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h * signs.length;
  const x = c.getContext("2d")!;
  signs.forEach((sign, i) => paintCard(x, sign.lines, sign.color, w, h, size, i * h));
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return {
    map,
    plane(i) {
      return toBand(new THREE.PlaneGeometry(w / 180, h / 180), i, signs.length);
    },
  };
}
/**
 * The material of a place a ray can press and nothing is drawn: never drawn (no draw, where a fully clear plane was
 * one draw an eye each: 16 of Cyberspace's, the performance session's count on 2026-12-16), and still hit, since a ray
 * tests a mesh by its shape, not by whether it is drawn (three's Mesh.raycast).
 */
const hitArea = (): THREE.MeshBasicMaterial => new THREE.MeshBasicMaterial({ visible: false });
const lineOf = (points: [number, number, number][], color: string, opacity = 1): THREE.Line => {
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(points.map(([x, y, z]) => new THREE.Vector3(x, y, z))), new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity }));
  // Still for good once placed: drawn with the others like it, as one (`mergeStillLines`).
  line.userData.still = true;
  return line;
};
/**
 * The planes named in `names`, under `root`, as one geometry in `root`'s frame: their places, their pictures' corners
 * and their facing kept. For faces that show the same picture and never move from where they were placed.
 */
export function stillPlanes(root: THREE.Object3D, names: readonly string[]): THREE.BufferGeometry {
  root.updateMatrixWorld(true);
  const toRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const at: number[] = [];
  const uv: number[] = [];
  const normal: number[] = [];
  const index: number[] = [];
  for (const name of names) {
    const mesh = root.getObjectByName(name) as THREE.Mesh | undefined;
    if (!mesh) continue;
    const g = (mesh.geometry as THREE.BufferGeometry).clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(toRoot, mesh.matrixWorld));
    const from = at.length / 3;
    at.push(...(g.getAttribute("position").array as Float32Array));
    uv.push(...(g.getAttribute("uv").array as Float32Array));
    normal.push(...(g.getAttribute("normal").array as Float32Array));
    for (const i of g.getIndex()!.array) index.push(from + i);
    g.dispose();
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
  merged.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  merged.setAttribute("normal", new THREE.Float32BufferAttribute(normal, 3));
  merged.setIndex(index);
  return merged;
}
/**
 * Cyberspace's own still lines (the floor's grid, the way in, the rings, the lectern's feet), each
 * one draw an eye, made one draw: one run of segments in `root`'s frame, each end coloured as it was and carrying its
 * line's opacity as its alpha (three's four-part vertex colours). Called once all are placed; none of them moves after.
 * Lines anything else adds (the halls', the gates') are left as they are. Returns how many lines it took.
 */
export function mergeStillLines(root: THREE.Object3D): number {
  root.updateMatrixWorld(true);
  const toRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const at: number[] = [];
  const colour: number[] = [];
  const still: THREE.Line[] = [];
  root.traverse((o) => {
    if ((o as THREE.Line).isLine && o.userData.still === true) still.push(o as THREE.Line);
  });
  const p = new THREE.Vector3();
  const c = new THREE.Color();
  let seeThrough = false;
  for (const line of still) {
    const material = line.material as THREE.LineBasicMaterial;
    const alpha = material.opacity;
    if (alpha < 1) seeThrough = true;
    const m = new THREE.Matrix4().multiplyMatrices(toRoot, line.matrixWorld);
    const pos = line.geometry.getAttribute("position");
    const own = material.vertexColors ? line.geometry.getAttribute("color") : null;
    // A strip (Line) is a segment between each point and the next; segments (LineSegments, the grid) are already pairs.
    const ends: number[] = [];
    if ((line as THREE.LineSegments).isLineSegments) for (let i = 0; i + 1 < pos.count; i += 2) ends.push(i, i + 1);
    else for (let i = 0; i + 1 < pos.count; i++) ends.push(i, i + 1);
    for (const j of ends) {
      p.fromBufferAttribute(pos, j).applyMatrix4(m);
      at.push(p.x, p.y, p.z);
      if (own) c.fromBufferAttribute(own as THREE.BufferAttribute, j).multiply(material.color);
      else c.copy(material.color);
      colour.push(c.r, c.g, c.b, alpha);
    }
    line.removeFromParent();
    line.geometry.dispose();
    material.dispose();
  }
  if (still.length) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(at, 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colour, 4));
    const merged = new THREE.LineSegments(geometry, new THREE.LineBasicMaterial({ vertexColors: true, transparent: seeThrough }));
    merged.name = "cyberspace-lines";
    // Drawn first of the see-through things, as the opaque lines were drawn before all of them: the door glass, the
    // pictures and the titles still blend over the lines, as before (the opaque lines meeting the glass: the
    // performance session's picture check).
    merged.renderOrder = -1;
    root.add(merged);
  }
  return still.length;
}
const ring = (r: number, color: string, y = 0.02): THREE.Line => {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= 96; i++) pts.push([Math.cos((i / 96) * Math.PI * 2) * r, y, Math.sin((i / 96) * Math.PI * 2) * r]);
  return lineOf(pts, color);
};

export function createCyberspace(deps: CyberspaceDeps): Cyberspace {
  const group = new THREE.Group();
  group.name = "cyberspace";
  group.position.copy(ORIGIN);
  deps.scene.add(group);

  // ---- The floor, the crossing and the way in. The arms are the halls' own.
  const grid = new THREE.GridHelper(400, 200, 0x2a9ad8, 0x1d5a88);
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.8;
  grid.position.y = 0.01;
  // Still for good: one draw with the other still lines (`mergeStillLines`).
  grid.userData.still = true;
  group.add(grid);
  for (const s of [-1, 1]) group.add(lineOf([[s * (HALF - 0.6), 0.03, HALF], [s * (HALF - 0.6), 0.03, WAY_IN_END]], DIM, 0.85));
  group.add(ring(3.2, CYAN), ring(3.4, CYAN, 0.03));
  const pad = new THREE.Group();
  pad.position.set(SPAWN.x, 0, SPAWN.z);
  pad.add(ring(1.3, "#ffb65c", 0.05), ring(1.05, "#ffb65c", 0.05));
  group.add(pad);
  // Each hall's title lies on the floor at its mouth (the owner, 2026-12-03: "the hallway titles needs to be on the
  // floor and not on above the user"), read the right way up walking in from the crossing: never overhead, never in
  // the way, and on its own dark plate so it reads against the grid. Nothing to press: it is not a clickable.
  // The three on one sheet, one draw where there were three (`cardSheet`, `stillPlanes`). Each title's own plane stays,
  // named and in its place, never drawn (trials ask where each lies).
  const arms = Object.keys(ARMS) as Arm[];
  const titles = cardSheet(arms.map((arm) => ({ lines: [ARMS[arm].section], color: ARMS[arm].color })), 600, 130, 80);
  const titlePlaces = arms.map((arm, i) => {
    const at = new THREE.Group();
    at.position.set(ARMS[arm].at[0], 0, ARMS[arm].at[1]);
    at.rotation.y = ARMS[arm].turn;
    const title = new THREE.Mesh(titles.plane(i), hitArea());
    // Lying flat, its top towards the hall (the hall runs along its own −Z), just inside the mouth.
    title.rotation.x = -Math.PI / 2;
    title.position.set(0, 0.03, -0.6);
    title.name = `cyberspace-title-${arm}`;
    // Nothing to press, so nothing for a ray to meet.
    title.raycast = () => {};
    at.add(title);
    group.add(at);
    return at;
  });
  const titlesMesh = new THREE.Mesh(stillPlanes(group, arms.map((arm) => `cyberspace-title-${arm}`)), new THREE.MeshBasicMaterial({ map: titles.map, transparent: true, fog: false }));
  titlesMesh.name = "cyberspace-titles";
  titlesMesh.renderOrder = 1;
  titlesMesh.raycast = () => {};
  group.add(titlesMesh);
  // ---- The panel, at the middle of the crossing (the owner, 2026-12-03: "centered in the middle of the room with it
  // slightly lower and not covering the users view of the search results"). A lectern: two faces leaning back from one
  // top edge, each reading the right way, so whoever comes to the crossing, from the way in or from an arm, finds one to
  // use. Its top edge is at PANEL_TOP, under a seated headset's eye: from where they arrive, and standing at it, the
  // found doors beyond it are seen over it.
  const state = {
    panelSays: "",
    query: "",
    topic: "",
    // Strangers' worlds are part of what is shown (the owner, 2026-12-02: block-list based, not an allow list): always,
    // where their own site vouches, never for adults, never what the operators block.
    strangers: true,
    found: 0,
    foundOwn: 0,
    /** Of what was found, how many came from further back than the pool holds. */
    foundFurther: 0,
    shown: [] as string[],
    took: 0,
    searched: 0,
    hallsMade: 0,
    feedMade: 0,
    feedRefreshing: false,
    feedTakenAway: [] as string[],
    pool: 0,
    sort: "tags" as FeedSort,
    feed: [] as string[],
    feedStrangers: [] as string[],
    feedWhy: [] as string[],
    searchWhy: [] as string[],
    saved: [] as string[],
    savedStretches: [] as string[],
    savedHint: "",
    standing: { search: 0, feed: 0, saved: 0 } as Record<Arm, number>,
    strangersAsked: 0,
    strangersShown: [] as string[],
    strangersLeftOut: 0,
    capReached: false,
    /** Shared searches: the panel's list (newest first), whose search the arm shows ("" for their own), and labels. */
    heard: [] as string[],
    viewing: "",
    tracking: "",
    labels: [] as string[],
    /** What this visitor last said of their search, and of which search they are in. */
    saidHall: null as HallSaid | null,
    saidIn: null as { by: string; at: number } | null,
  };
  let typing = false;
  /** What an empty search hall is for, said on the panel so it isn't read as nothing found. */
  const EMPTY_SAYS = "Search, and what is found stands along this hall.";
  /**
   * While strangers' worlds are held for the operators' block lists: said on the panel, where it covers nothing, in
   * place of a line over the view (on a phone the lines stood over the panel's own words: the orchestrator, 2026-12-04).
   */
  const WAITING_SAYS = "Strangers' worlds come once the block list is read.";
  let status = EMPTY_SAYS;
  const PW = 1024;
  const PH = 640;
  const PANEL_W = 1.8;
  const PANEL_H = PANEL_W * (PH / PW);
  /** The lectern's top edge, where its two faces meet, and how far each face leans back from upright, in radians. */
  const PANEL_TOP = 1.15;
  const PANEL_LEAN = 0.6;
  const canvas = document.createElement("canvas");
  canvas.width = PW;
  canvas.height = PH;
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const panel = new THREE.Group();
  panel.position.set(0, 0, 0);
  panel.name = "cyberspace-lectern";
  group.add(panel);
  // The parts of the panel that are pressed, as pixels of the canvas: x, y, w, h.
  const parts = {
    box: [40, 110, 944, 110],
    search: [40, 330, 280, 110],
    topic: [372, 330, 280, 110],
    clear: [704, 330, 280, 110],
    strangers: [40, 490, 640, 100],
    alone: [704, 490, 280, 100],
  } as const;
  type Part = keyof typeof parts;
  /** One face of the panel: its picture, and a target for each part, named as the part (the back's with "-back"). */
  const face = (turn: number, suffix: string): Record<Part, THREE.Mesh> => {
    const side = new THREE.Group();
    side.rotation.y = turn;
    // Hung from the top edge and leaning back: its local +y runs up the face, away from whoever reads it.
    const lean = new THREE.Group();
    lean.position.set(0, PANEL_TOP, 0);
    lean.rotation.x = -PANEL_LEAN;
    side.add(lean);
    // The face's place and name, never drawn itself: both faces are drawn as one (`faces`, below).
    const board = new THREE.Mesh(new THREE.PlaneGeometry(PANEL_W, PANEL_H), hitArea());
    board.position.set(0, -PANEL_H / 2, 0.005);
    board.name = `cyberspace-panel${suffix}`;
    lean.add(board);
    const out = {} as Record<Part, THREE.Mesh>;
    for (const name of Object.keys(parts) as Part[]) {
      const [x, y, w, h] = parts[name];
      const mesh = litAs(new THREE.Mesh(new THREE.PlaneGeometry((w / PW) * PANEL_W, (h / PH) * PANEL_H), hitArea()), w, h, name === "search" || name === "topic" || name === "clear" ? h / 2 : 0);
      mesh.position.set(((x + w / 2) / PW - 0.5) * PANEL_W, -PANEL_H / 2 + (0.5 - (y + h / 2) / PH) * PANEL_H, 0.015);
      mesh.name = `cyberspace-${name}${suffix}`;
      lean.add(mesh);
      out[name] = mesh;
    }
    // Its foot: a lit line from the face's lower edge to the floor, at each end.
    const footY = PANEL_TOP - PANEL_H * Math.cos(PANEL_LEAN);
    const footZ = PANEL_H * Math.sin(PANEL_LEAN);
    for (const sx of [-1, 1]) side.add(lineOf([[(sx * PANEL_W) / 2, footY, footZ], [(sx * PANEL_W) / 2, 0, footZ]], CYAN));
    panel.add(side);
    return out;
  };
  const front = face(0, "");
  const behind = face(Math.PI, "-back");
  // Both faces show the one picture: drawn as one mesh, one draw where there were two (`stillPlanes`).
  const faces = new THREE.Mesh(stillPlanes(panel, ["cyberspace-panel", "cyberspace-panel-back"]), new THREE.MeshBasicMaterial({ map, transparent: true, fog: false }));
  faces.name = "cyberspace-panel-faces";
  panel.add(faces);
  const draw = () => {
    const x = canvas.getContext("2d")!;
    x.clearRect(0, 0, PW, PH);
    x.fillStyle = "rgba(3,12,22,0.92)";
    x.fillRect(0, 0, PW, PH);
    x.strokeStyle = CYAN;
    x.lineWidth = 8;
    x.strokeRect(4, 4, PW - 8, PH - 8);
    x.fillStyle = CYAN;
    x.textBaseline = "middle";
    x.font = "600 54px system-ui, sans-serif";
    x.fillText("Search", 44, 62);
    const [bx, by, bw, bh] = parts.box;
    x.lineWidth = typing ? 8 : 5;
    x.strokeRect(bx, by, bw, bh);
    x.font = "400 46px system-ui, sans-serif";
    x.fillStyle = state.query ? INK : "#7fbfd0";
    const shown = state.query ? state.query + (typing ? "▏" : "") : typing ? "▏" : "Search worlds, hashtags or an address";
    // Long typing shows its end, where the next letter goes; the box's own words are shown whole.
    x.fillText(state.query && shown.length > 34 ? `…${shown.slice(-33)}` : shown, bx + 24, by + bh / 2);
    x.fillStyle = "#9fd8ea";
    x.font = "400 32px system-ui, sans-serif";
    state.panelSays = status;
    x.fillText(status.length > 58 ? `${status.slice(0, 57)}…` : status, 44, 278);
    const button = (name: "search" | "topic" | "clear", words: string, color: string) => {
      const [px, py, pw, ph] = parts[name];
      x.strokeStyle = color;
      x.lineWidth = 5;
      x.beginPath();
      x.roundRect(px, py, pw, ph, ph / 2);
      x.stroke();
      x.fillStyle = color;
      x.font = "600 42px system-ui, sans-serif";
      x.textAlign = "center";
      x.fillText(words, px + pw / 2, py + ph / 2);
      x.textAlign = "left";
    };
    button("search", "Search", CYAN);
    button("topic", state.topic ? `#${state.topic}` : "# Tags", MAGENTA);
    button("clear", "Clear", LIME);
    const [sx, sy, sw, sh] = parts.strangers;
    x.strokeStyle = DIM;
    x.lineWidth = 4;
    x.strokeRect(sx, sy, sw, sh);
    x.fillStyle = "#9fb4c8";
    x.font = "400 29px system-ui, sans-serif";
    // Short enough for its box beside "On my own", and never past its edge in a wider font. A press says the whole of it.
    x.fillText("Strangers' worlds: their own site vouches", sx + 20, sy + sh / 2, sw - 40);
    // "Search on my own" (docs/plans/cyberspace-shared-searches.md): off, people in this room see what is searched.
    if (deps.shared) {
      const [ax, ay, aw, ah] = parts.alone;
      const on = deps.shared.alone();
      x.strokeStyle = on ? LIME : DIM;
      x.lineWidth = on ? 6 : 4;
      x.strokeRect(ax, ay, aw, ah);
      x.fillStyle = on ? LIME : "#9fb4c8";
      x.font = `${on ? 600 : 400} 29px system-ui, sans-serif`;
      x.textAlign = "center";
      x.fillText(`On my own: ${on ? "on" : "off"}`, ax + aw / 2, ay + ah / 2);
      x.textAlign = "left";
    }
    map.needsUpdate = true;
  };

  // ---- Typing. At a desk and on a phone, a box of the page's, out of sight, takes the keys while it is in use: its
  // keys go nowhere else (not to walking, not to the menu). In a headset, the kit's own keyboard.
  const input = document.createElement("input");
  input.type = "search";
  input.setAttribute("aria-label", "Search worlds, hashtags or an address");
  input.maxLength = 80;
  input.autocomplete = "off";
  input.spellcheck = false;
  input.className = "cyberspace-input";
  // Unseen, and never in the way of a press, but a real size: at 1 px a phone's keyboard put every letter before the
  // last, as Chrome had no room to move the caret in ("grove" came out "evorg", the owner, 2026-12-07: "the text filed
  // for the search box enters the text in the reverse order"). 16 px so a phone doesn't zoom to it.
  Object.assign(input.style, { position: "fixed", left: "0", bottom: "0", width: "12em", height: "2em", opacity: "0", caretColor: "transparent", pointerEvents: "none", fontSize: "16px", border: "0", padding: "0" });
  document.body.append(input);
  const keepKeys = (e: KeyboardEvent) => {
    e.stopPropagation();
    if (e.type !== "keydown") return;
    if (e.key === "Enter") {
      e.preventDefault();
      input.blur();
      void ownSearch();
    } else if (e.key === "Escape") {
      e.preventDefault();
      input.blur();
    }
  };
  input.addEventListener("keydown", keepKeys);
  input.addEventListener("keyup", keepKeys);
  input.addEventListener("input", () => {
    state.query = input.value;
    draw();
  });
  input.addEventListener("focus", () => {
    typing = true;
    draw();
  });
  input.addEventListener("blur", () => {
    typing = false;
    draw();
  });
  const type = async () => {
    if (deps.presenting()) {
      const got = await deps.ask("Search worlds, hashtags or an address", state.query);
      if (got === null) return;
      state.query = got.slice(0, 80);
      input.value = state.query;
      draw();
      await ownSearch();
      return;
    }
    input.value = state.query;
    input.focus({ preventScroll: true });
    deps.keysTaken?.();
  };

  // ---- The halls. Each arm is one, fed a page at a time from what is here. When what feeds it changes (a search, a
  // sort, a door saved), it is made again from its first page.
  type Made = { hall: DoorHall; followed: FollowedHall; entries: Map<string, Entry>; gates: Set<PortalGate>; fed: ReturnType<typeof feederOf>; page?: () => void };
  const halls: Record<Arm, Made | null> = { search: null, feed: null, saved: null };
  /** Full pictures drawn small for the doors' look (./door-look.ts), and each doorway's windows, found once. */
  const drawn = drawnSmall();
  const windowsFound = new WeakMap<PortalGate, THREE.Object3D[]>();
  const windowsHere = (gate: PortalGate): THREE.Object3D[] => {
    const had = windowsFound.get(gate);
    if (had && had.length && had.every((w) => !!w.parent)) return had;
    const found = windowsOf(gate.group);
    windowsFound.set(gate, found);
    return found;
  };
  /**
   * Worlds taken out of the Feed where they stand (the operators' lists, read late, block them): each one's doorway is
   * hidden and dropped where it is, and stays so if the hall stands it again; it can't be pressed, walked into or
   * travelled to. The doors round it stay as they are: a gap is left. Cleared when the Feed is laid out anew.
   */
  const feedGone = new Set<string>();
  const goneFrom = (arm: Arm, g: PortalGate): boolean => {
    if (arm !== "feed" || !feedGone.size) return false;
    const entry = entryOf(arm, g);
    return !!entry && feedGone.has(entry.id);
  };
  /**
   * Whether a door's full picture sharpens over its soft one as the visitor nears it, or never (the kit's `sharpen`,
   * NSWP docs/plans/doors-come-to-be-seen.md §7). Never: the owner chose from the films of both, 2026-12-04, "always
   * soft seems to load in better". Every door is its world's soft picture under the water, and nothing large is
   * fetched; a door whose world announces no soft picture shows its full one near, as the kit does either way.
   * Near again since the owner's "go back to our original doors 360 images" (2026-12-16, ./door-look.ts): the soft
   * picture is a stand-in until the full one comes.
   */
  let sharpen: "near" | "never" = DOOR_SHARPEN;
  const keyOf = (d: Pick<HallDoor, "destination">) => d.destination.naddr ?? d.destination.url ?? "";
  const entryOf = (arm: Arm, gate: PortalGate): Entry | null => {
    const h = halls[arm];
    const door = h?.hall.doorOf(gate);
    return door ? (h!.entries.get(keyOf(door)) ?? null) : null;
  };
  type Row = { entry: Entry; why: string; stranger?: boolean };
  /** Over the search hall's end arch while nothing is searched: where to search. Otherwise the kit's own words. */
  const SEARCH_ABOVE = "Search above";
  /** Over the Saved Doors hall's end arch while nothing is saved. */
  const SAVE_ONE = "Save a door and it goes here";
  /**
   * Make an arm's hall afresh from `rows`. What it returns can `add` more rows to the end of what it is fed: they stand
   * as later pages, after what is there, and nothing standing moves. Where its feed has run out and `wait` says more
   * may come (a page from further back, still being asked), its last page waits for that, under the kit's own "More
   * doors are on their way", rather than ending the hall.
   *
   * Every hall's doors arrive (the kit's `arriving`, the owner's 2026-12-04 ask): nearest first, drawing up and
   * settling, the end arch travelling back to the end of what stands; in place at once with motion turned down. The
   * search hall is made once and started over for each new search (`again()`): what stood leaves, and the arch comes
   * back up close to the box until what is found arrives.
   */
  const putHall = (arm: Arm, rows: Row[], onPage?: (doors: readonly HallDoor[]) => void, wait?: () => Promise<void>) => {
    state.hallsMade++;
    const doorOfRow = (r: Row) => ({ door: deps.hallDoor(r.entry, r.why, r.stranger === true), entry: r.entry, stranger: r.stranger === true });
    const doors = rows.map(doorOfRow);
    const old = halls[arm];
    if (old && arm === "search") {
      // The same hall, fed anew: its feeder is asked for its first page again.
      old.entries.clear();
      for (const d of doors) old.entries.set(keyOf(d.door), d.entry);
      old.fed = feederOf(arm, doors, wait);
      old.page?.();
      old.page = onPage ? old.hall.onPage(onPage) : undefined;
      old.hall.again();
      return { hall: old.hall, add: addTo(old, doorOfRow) };
    }
    if (old) {
      old.followed.stop();
      for (const g of old.gates) deps.dropGate(g);
      old.hall.dispose();
      halls[arm] = null;
    }
    const entries = new Map(doors.map((d) => [keyOf(d.door), d.entry]));
    const made = { followed: null as unknown as FollowedHall, entries, gates: new Set<PortalGate>(), fed: feederOf(arm, doors, wait) } as Made;
    const hall = createDoorHall({
      // Through `made`, so a search started over feeds the same hall.
      feed: (cursor) => made.fed.feed(cursor),
      device: deps.device,
      look: "neon",
      color: ARMS[arm].color,
      textColor: INK,
      motion: deps.motion,
      arriving: true,
      sharpen,
      ...(arm === "search" ? { endWords: (n: number) => (n === 0 && !state.query && !state.topic ? SEARCH_ABOVE : undefined) } : {}),
      // Saved Doors holds only what the visitor saved: empty, it says how to fill it.
      ...(arm === "saved" ? { endWords: (n: number) => (n === 0 ? SAVE_ONE : undefined) } : {}),
    });
    made.hall = hall;
    hall.group.position.set(ARMS[arm].at[0], 0, ARMS[arm].at[1]);
    hall.group.rotation.y = ARMS[arm].turn;
    hall.group.name = `cyberspace-hall-${arm}`;
    group.add(hall.group);
    const gates = made.gates;
    halls[arm] = made;
    made.followed = followHall(hall, {
      add: (g) => {
        if (goneFrom(arm, g)) {
          g.group.visible = false;
          return;
        }
        gates.add(g);
        const entry = entryOf(arm, g);
        if (entry) deps.addGate(g, entry, asksAt(arm));
        state.standing[arm] = gates.size;
      },
      drop: (g) => {
        gates.delete(g);
        deps.dropGate(g);
        state.standing[arm] = gates.size;
      },
      travel: (g) => {
        const entry = entryOf(arm, g);
        if (entry && !goneFrom(arm, g)) deps.travel(entry, "chosen", asksAt(arm));
      },
      controls: deps.controls,
      section: ARMS[arm].section,
      ratings: deps.ratings,
    });
    if (onPage) made.page = hall.onPage(onPage);
    return { hall, add: addTo(made, doorOfRow) };
  };
  const dropHalls = () => {
    for (const arm of Object.keys(halls) as Arm[]) {
      const h = halls[arm];
      if (!h) continue;
      h.followed.stop();
      for (const g of h.gates) deps.dropGate(g);
      h.hall.dispose();
      halls[arm] = null;
    }
  };
  /** More rows to stand after what is there, in a hall as it was last fed. */
  const addTo = (made: Made, doorOfRow: (r: Row) => { door: HallDoor; entry: Entry; stranger: boolean }) => (more: Row[]) => {
    const ds = more.map(doorOfRow);
    for (const d of ds) made.entries.set(keyOf(d.door), d.entry);
    made.fed.add(ds);
  };

  // ---- What a hall is fed, a page at a time. The visitor's own worlds first: the first page holds only those, so no
  // stranger's site is asked anything while they stand at the panel. A stranger's world is handed to a hall only where
  // its own site vouches for it, and its site is asked only when the hall asks for that stranger's page, which it does
  // as the visitor nears the end of what stands: as its door comes near. A kept answer (a day, "no" as well) is used
  // first; a stranger whose site doesn't vouch is never handed, so never shown.
  //
  // Bounded: no more than STRANGER_CHECKS_PAGE new sites asked for one page (a page's worth of doors: a page of
  // strangers that all vouch costs no more, and one where none do costs no more than that before the hall goes on), and
  // no more than STRANGER_CHECKS_VISIT in a visit (four pages' worth), so walking on through strangers who don't vouch
  // can't make the hall ask site after site. At that cap the hall ends, in the kit's own words: "That's all for now".
  // A hall asks strangers' sites only once the visitor has stepped into its arm: never from the panel, however short
  // their own worlds leave the hall's first page. Kept answers need no wait, since nothing is asked.
  const entered: Record<Arm, { yes: boolean; then: Promise<void>; open: () => void }> = Object.fromEntries(
    (Object.keys(ARMS) as Arm[]).map((a) => {
      let open = () => {};
      const then = new Promise<void>((r) => (open = r));
      return [a, { yes: false, then, open }];
    }),
  ) as Record<Arm, { yes: boolean; then: Promise<void>; open: () => void }>;
  const intoArm = (local: THREE.Vector3): Arm | null => armAt(local.x, local.z);
  // One question per site, whichever hall asks it: a second hall wanting the same answer waits for the first.
  const asking = new Map<string, Promise<boolean>>();
  const ask = (entry: Entry): Promise<boolean> => {
    let p = asking.get(entry.id);
    if (!p) {
      p = deps.askVouch(entry);
      asking.set(entry.id, p);
    }
    return p;
  };

  const feederOf = (arm: Arm, doors: { door: HallDoor; entry: Entry; stranger: boolean }[], wait?: () => Promise<void>) => {
    const own = doors.filter((d) => !d.stranger);
    const theirs = doors.filter((d) => d.stranger);
    const pageAt = async (cursor: string | null): Promise<HallPage> => {
      // The cursor is how far into each: "<own>:<strangers>".
      const [o0, s0] = (cursor ?? "0:0").split(":").map((n) => Number.parseInt(n, 10) || 0) as [number, number];
      // A world taken out of the Feed (blocked late) is never handed again: its place in the count is kept.
      const gone = (d: { entry: Entry }) => arm === "feed" && feedGone.has(d.entry.id);
      const slice = own.slice(o0, o0 + PAGE_DOORS);
      const page: HallDoor[] = slice.filter((d) => !gone(d)).map((d) => d.door);
      const o1 = o0 + slice.length;
      // The first page, and any page the visitor's own still fill, hold no stranger.
      if (cursor === null || slice.length === PAGE_DOORS) return { doors: page, next: o1 < own.length || theirs.length ? `${o1}:${s0}` : null };
      let s = s0;
      let asked = 0;
      while (page.length < PAGE_DOORS && s < theirs.length) {
        const d = theirs[s]!;
        if (gone(d)) {
          s++;
          continue;
        }
        const kept = deps.vouchedNow(d.entry);
        if (kept === null && !asking.has(d.entry.id)) {
          if (!entered[arm].yes) {
            // The visitor's own on this page are handed now; the strangers after them wait for the next ask.
            if (page.length > 0) return { doors: page, next: `${o1}:${s}` };
            await entered[arm].then;
          }
          // Another hall may have asked it while this one waited: then its answer is shared, and not counted twice.
          if (!asking.has(d.entry.id)) {
            if (asked >= STRANGER_CHECKS_PAGE) break;
            if (state.strangersAsked >= STRANGER_CHECKS_VISIT) {
              state.capReached = true;
              return { doors: page, next: null };
            }
            asked++;
            state.strangersAsked++;
          }
        }
        const ok = kept ?? (await ask(d.entry));
        s++;
        if (ok) {
          page.push(d.door);
          if (!state.strangersShown.includes(d.entry.world.title)) state.strangersShown = [...state.strangersShown, d.entry.world.title];
        } else state.strangersLeftOut++;
      }
      return { doors: page, next: s < theirs.length ? `${o1}:${s}` : null };
    };
    return {
      // Run out, and more may come: wait for it (bounded), then carry on from the end of what there was.
      feed: async (cursor: string | null): Promise<HallPage> => {
        const got = await pageAt(cursor);
        if (got.next !== null || !wait || state.capReached) return got;
        const [ownWas, theirsWas] = [own.length, theirs.length];
        await Promise.race([wait(), new Promise<void>((r) => setTimeout(r, LATE_WAIT_MS))]);
        return own.length + theirs.length > ownWas + theirsWas ? { doors: got.doors, next: `${ownWas}:${theirsWas}` } : got;
      },
      /** Which door of the hall this world is, from 0, as far as is known now; -1 where it isn't among them. */
      at: (id: string): number => {
        const mine = own.filter((d) => !(arm === "feed" && feedGone.has(d.entry.id)));
        const i = mine.findIndex((d) => d.entry.id === id);
        if (i >= 0) return i;
        const shown = theirs.filter((d) => !(arm === "feed" && feedGone.has(d.entry.id)) && (d.entry.id === id || deps.vouchedNow(d.entry) === true));
        const s = shown.findIndex((d) => d.entry.id === id && deps.vouchedNow(d.entry) !== false);
        return s < 0 ? -1 : mine.length + s;
      },
      /** More to stand after what is there: the visitor's own after their own, strangers' after strangers'. */
      add: (more: { door: HallDoor; entry: Entry; stranger: boolean }[]) => {
        for (const d of more) (d.stranger ? theirs : own).push(d);
      },
    };
  };

  // ---- The search arm: what was found, nearest first; and nothing until something is searched for (the owner,
  // 2026-12-04: "can we have the search hall be empty until the user searches for something? … the feed and the saved
  // doors kinda already cover favorites and a social feed algo"). Empty, the hall is its end arch at its mouth.
  let found: Searched[] = [];
  /** What their own search found, kept while someone else's stands in the arm. */
  let ownFound: Searched[] = [];
  /** The search the hall stands for now, and what it was handed: the same search again only adds to its end. */
  let standing: { key: string; ids: Set<string>; add: (rows: Row[]) => void } | null = null;
  /** Which search of someone else's the arm stands now, and its doors: "" while it stands their own (or nothing). */
  let viewLaid = "";
  /** A page from further back being asked for this search: the hall's last page waits for it rather than ending. */
  let furtherComing: Promise<void> | null = null;
  /** The search older pages were last asked for: set at once, so the same search again doesn't ask (or wait) anew. */
  let furtherFor = "";
  const rowOf = (s: Searched): Row => ({ entry: s.entry, why: s.why, stranger: s.stranger });
  const runSearch = async (explicit = false): Promise<void> => {
    // Someone else's search in the arm: theirs stands until the visitor goes back to their own.
    if (heard.viewing()) return showViewing();
    const searching = !!(state.query || state.topic);
    const { known, strangers, further } = deps.worlds();
    state.pool = known.length + strangers.length;
    const t0 = performance.now();
    const matched = searching
      ? search({ query: state.query, topic: state.topic, known, strangers, includeStrangers: state.strangers }).map((s) =>
          further?.has(s.entry.id) ? { ...s, why: s.stranger ? "From someone you don't follow, found further back" : "Found further back" } : s,
        )
      : [];
    // A new search (something typed or a hashtag chosen) and the pool full: older pages are asked for, once a pool. Each
    // page runs this search again, which only adds to the hall; the hall's last page waits for them.
    const key = `${state.query}\u0000${state.topic}\u0000${state.strangers}`;
    if (searching && deps.further && furtherFor !== key) {
      furtherFor = key;
      furtherComing = deps.further();
    }
    state.took = performance.now() - t0;
    // Through the operators' lists, keeping the search's order: what they block is never found here.
    const mine = await deps.allowed(matched);
    state.searched++;
    ownFound = mine;
    sayMine(searching ? mine.map((s) => s.entry.id) : null);
    // Someone else's search was chosen while this one was being checked: theirs stands in the arm, and this one, kept
    // above, waits for "Back to yours". Laid now, it would take the arm from under a visitor about to press a door.
    if (heard.viewing()) return;
    found = mine;
    state.found = found.length;
    state.foundOwn = found.filter((s) => !s.stranger).length;
    state.foundFurther = further ? found.filter((s) => further.has(s.entry.id)).length : 0;
    status = !searching
      ? deps.waiting?.()
        ? WAITING_SAYS
        : EMPTY_SAYS
      : found.length === 0
        ? `Nothing found${state.strangers ? "" : " among your own. Strangers' worlds are off"}.`
        : `${found.length} found${state.foundFurther ? `, ${state.foundFurther} further back` : ""}. Walk on: they are beyond this panel.`;
    draw();
    // A repeat press can pick up a new signed revision. Background pages still
    // only append, so nobody has a hall rebuilt around them as they walk.
    if (explicit && standing?.key === key && halls.search) {
      const entries = halls.search.entries;
      const shown = new Map([...entries.values()].map((e) => [e.id, e.event.id]));
      if (shown.size !== found.length || found.some(({ entry }) => shown.get(entry.id) !== entry.event.id)) standing = null;
    }
    if (standing && standing.key === key && halls.search) {
      // The same search again (a page from further back came, the pool was asked again): only what is new joins, at
      // the end, as later pages. Nothing standing moves.
      const fresh = found.filter((s) => !standing!.ids.has(s.entry.id));
      for (const s of fresh) standing.ids.add(s.entry.id);
      if (fresh.length) standing.add(fresh.map(rowOf));
      return;
    }
    viewLaid = "";
    // What was found is said on the panel, and only there.
    state.shown = [];
    state.searchWhy = [];
    const made = putHall(
      "search",
      found.map(rowOf),
      (doors) => {
        state.shown = [...state.shown, ...doors.map((d) => d.label)];
        state.searchWhy = [...state.searchWhy, ...doors.map((d) => d.why ?? "")];
      },
      () => furtherComing ?? Promise.resolve(),
    );
    standing = { key, ids: new Set(found.map((s) => s.entry.id)), add: made.add };
  };

  // ---- Searches shared in Cyberspace's room (docs/plans/cyberspace-shared-searches.md; the orchestrator, 2026-12-09:
  // "their search laid into your search arm"). Each visitor's search is said to the others in the room, over its mesh
  // only; the last three heard are listed on the board over the search arm, and one pressed is laid into the visitor's
  // own search arm: the same doors in the same order, each through their own Airlock with the whole card, as someone
  // else chose it. "Back to yours" (the board's first row) returns. Over a companion standing in the search arm, which
  // search they are in; pressed, the arm shows it. Following them keeps up with theirs.
  const heard = createHeardHalls();
  const nameOf = (by: string) => deps.shared?.people().find((p) => p.pubkey === by)?.name ?? "Someone";
  /** Whether the doors an arm stands now were chosen by someone else. */
  const asksAt = (arm: Arm) => arm === "search" && !!heard.viewing();
  const alone = () => !deps.shared || deps.shared.alone();
  const sayIn = () => {
    const words = deps.shared?.words();
    const me = deps.shared?.me();
    const v = heard.viewing();
    const now = alone() || !me ? null : v ? { by: v.by, at: v.at } : state.saidHall ? { by: me, at: state.saidHall.at } : null;
    if (JSON.stringify(now) === JSON.stringify(state.saidIn)) return;
    state.saidIn = now;
    words?.say(IN_WORD, now);
  };
  /** Their own search, said to the room (null: nothing searched). The same words again keep when it was made. */
  const sayMine = (ids: string[] | null) => {
    const words = deps.shared?.words();
    if (alone()) {
      if (state.saidHall) words?.say(HALL_WORD, null);
      state.saidHall = null;
      sayIn();
      return;
    }
    const was = state.saidHall;
    const same = was && ids && was.words === state.query.trim().replace(/\s+/g, " ").slice(0, 80) && was.topic === state.topic.toLowerCase();
    const next = ids ? hallToSay(state.query, state.topic, ids, same ? was!.at : Date.now()) : null;
    if (JSON.stringify(next) !== JSON.stringify(was)) {
      state.saidHall = next;
      words?.say(HALL_WORD, next);
    }
    sayIn();
  };
  /** Back to their own search, as they press Search, a hashtag, Clear, or their own row. */
  const ownSearch = async () => {
    const was = heard.viewing();
    heard.view(null);
    if (was) standing = null;
    // The arm is laid out here, below: not again as the board changes.
    shownRef = "";
    syncHeard();
    await runSearch(true);
  };
  /** A companion's search, laid into the arm: their doors in their order, of those there are here and allowed. */
  let viewRun = 0;
  const showViewing = async () => {
    const v = heard.viewing();
    if (!v) return;
    const run = ++viewRun;
    // Doors of theirs not here are asked for by id first, a few seconds at most, so the same doors stand for both.
    const missing = v.doors.filter((id) => !deps.shared?.entryOf(id));
    if (missing.length && deps.shared?.fetch) {
      status = `Bringing ${hallTitle(v, nameOf(v.by))}…`;
      draw();
      await Promise.race([deps.shared.fetch(missing).catch(() => {}), new Promise<void>((r) => setTimeout(r, FETCH_WAIT_MS))]);
      if (run !== viewRun || heard.viewing() !== v) return;
    }
    const rows: Searched[] = [];
    for (const id of v.doors) {
      const got = deps.shared?.entryOf(id);
      if (got) rows.push({ entry: got.entry, why: `In ${nameOf(v.by)}'s search`, stranger: got.stranger } as Searched);
    }
    const shown = await deps.allowed(rows);
    if (run !== viewRun || heard.viewing() !== v) return;
    standing = null;
    found = shown;
    state.found = shown.length;
    const left = v.doors.length - shown.length;
    status = `${hallTitle(v, nameOf(v.by))}: ${shown.length} door${shown.length === 1 ? "" : "s"}${left ? `, ${left} not here` : ""}.`;
    draw();
    // The same search of theirs, with the same doors, already standing (the pool asked again, a page from further back,
    // the Feed refreshed): nothing standing moves, as for their own search. Laid again, every door went and came back.
    const laid = `${v.by}:${v.at}:${shown.map((s) => s.entry.id).join(",")}`;
    if (laid === viewLaid && halls.search) return;
    state.shown = [];
    state.searchWhy = [];
    viewLaid = laid;
    putHall("search", shown.map(rowOf), (doors) => {
      state.shown = [...state.shown, ...doors.map((d) => d.label)];
      state.searchWhy = [...state.searchWhy, ...doors.map((d) => d.why ?? "")];
    });
  };
  /** After anything heard or chosen: the board, the state, what they say they're in, and the arm if its search changed. */
  let shownRef = "";
  const syncHeard = () => {
    const v = heard.viewing();
    const ref = v ? `${v.by}:${v.at}` : "";
    state.heard = heard.heard().map((h) => hallTitle(h, nameOf(h.by)));
    state.viewing = v ? hallTitle(v, nameOf(v.by)) : "";
    state.tracking = heard.tracking() ?? "";
    drawSearches();
    sayIn();
    if (ref !== shownRef) {
      const fromOther = shownRef !== "";
      shownRef = ref;
      if (v) void showViewing();
      else if (fromOther) {
        standing = null;
        void runSearch();
      }
    }
  };
  const hear = {
    hall: (by: string, value: unknown) => {
      heard.hall(by, value);
      syncHeard();
    },
    in: (by: string, value: unknown) => {
      heard.in(by, value);
      syncHeard();
    },
  };
  // The room's words come once the room is joined (and the kit has them): heard from then, and again on a new room.
  let listening: { words: RoomWords; stop: () => void } | null = null;
  const listen = () => {
    const words = deps.shared?.words() ?? null;
    if (words === (listening?.words ?? null)) return;
    listening?.stop();
    listening = null;
    if (!words) return;
    const a = words.heard(HALL_WORD, hear.hall);
    const b = words.heard(IN_WORD, hear.in);
    listening = { words, stop: () => (a(), b()) };
    // A new room: what they search is said there afresh.
    state.saidIn = null;
    if (state.saidHall && !alone()) words.say(HALL_WORD, state.saidHall);
    sayIn();
  };

  // The board over the search arm's mouth: "Searches here". Their own row first, then the last three heard. Shown once
  // there is something heard to choose.
  const QW = 1024;
  const QH = 440;
  const searchesCanvas = document.createElement("canvas");
  searchesCanvas.width = QW;
  searchesCanvas.height = QH;
  const searchesMap = new THREE.CanvasTexture(searchesCanvas);
  searchesMap.colorSpace = THREE.SRGBColorSpace;
  const searchesBoard = new THREE.Group();
  searchesBoard.position.set(0, 0, -HALL_FROM + 0.6);
  searchesBoard.name = "cyberspace-searches";
  searchesBoard.visible = false;
  const QBW = 3.2;
  const QBH = QBW * (QH / QW);
  const QBY = 3.5;
  const searchesFace = new THREE.Mesh(new THREE.PlaneGeometry(QBW, QBH), new THREE.MeshBasicMaterial({ map: searchesMap, transparent: true, fog: false }));
  searchesFace.position.y = QBY;
  searchesBoard.add(searchesFace);
  group.add(searchesBoard);
  const rowAt = (i: number): [number, number, number, number] => [30, 92 + i * 86, 964, 76];
  /** What each row is, as drawn: their own (null) or a heard search. */
  let rows: (HeardHall | null)[] = [null];
  const drawSearches = () => {
    rows = [null, ...heard.heard()];
    searchesBoard.visible = rows.length > 1 || !!heard.viewing();
    const x = searchesCanvas.getContext("2d")!;
    x.clearRect(0, 0, QW, QH);
    x.fillStyle = "rgba(3,12,22,0.9)";
    x.fillRect(0, 0, QW, QH);
    x.strokeStyle = CYAN;
    x.lineWidth = 8;
    x.strokeRect(4, 4, QW - 8, QH - 8);
    x.textBaseline = "middle";
    x.fillStyle = "#9fd8ea";
    x.font = "400 38px system-ui, sans-serif";
    x.fillText("Searches here: people in this room see yours", 34, 48);
    const v = heard.viewing();
    rows.forEach((h, i) => {
      const [bx, by, bw, bh] = rowAt(i);
      const on = h ? v?.by === h.by && v.at === h.at : !v;
      x.beginPath();
      x.roundRect(bx, by, bw, bh, 24);
      if (on) {
        x.fillStyle = "rgba(46,230,255,0.2)";
        x.fill();
      }
      x.strokeStyle = CYAN;
      x.lineWidth = on ? 6 : 3;
      x.stroke();
      x.fillStyle = on ? "#ffffff" : CYAN;
      x.font = `${on ? 600 : 400} 38px system-ui, sans-serif`;
      const mine = state.query || state.topic ? `Yours: ${hallTitle({ words: state.query, topic: state.topic }, "you").replace(/ · you$/, "")}` : "Yours";
      const words = h ? hallTitle(h, nameOf(h.by)) : v ? "Back to yours" : mine;
      x.fillText(words.length > 44 ? `${words.slice(0, 43)}…` : words, bx + 26, by + bh / 2);
    });
    searchesMap.needsUpdate = true;
  };
  const searchesHits = [0, 1, 2, 3].map((i) => {
    const [bx, by, bw, bh] = rowAt(i);
    const mesh = litAs(new THREE.Mesh(new THREE.PlaneGeometry((bw / QW) * QBW, (bh / QH) * QBH), hitArea()), bw, bh, 24);
    mesh.position.set(((bx + bw / 2) / QW - 0.5) * QBW, QBY + (0.5 - (by + bh / 2) / QH) * QBH, 0.01);
    mesh.name = `cyberspace-searches-${i}`;
    searchesBoard.add(mesh);
    return {
      mesh,
      get say() {
        const h = rows[i];
        return i >= rows.length ? "" : h ? `Walk ${nameOf(h.by)}'s search: ${hallTitle(h, nameOf(h.by))}` : "Back to your own search";
      },
      act: () => {
        if (!searchesBoard.visible || i >= rows.length) return;
        const h = rows[i];
        if (!h) return void ownSearch();
        heard.view({ by: h.by, at: h.at });
        syncHeard();
      },
    };
  });
  // Hidden rows aren't pressed: only those drawn are there to be pointed at.
  const showHits = () => searchesHits.forEach((h, i) => (h.mesh.visible = searchesBoard.visible && i < rows.length));

  // Over a companion standing in the search arm: which search they are in ("Alex · “jazz”"). Pressed: the arm shows it,
  // and keeps up with it while the visitor follows them.
  const LABEL_W = 1.4;
  const labels = [0, 1, 2, 3].map((i) => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 96;
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(LABEL_W, LABEL_W * (96 / 512)), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false }));
    mesh.name = `cyberspace-in-${i}`;
    mesh.visible = false;
    mesh.renderOrder = 2;
    group.add(mesh);
    return { mesh, tex, canvas: c, who: "", text: "" };
  });
  const drawLabel = (l: (typeof labels)[number], text: string) => {
    if (l.text === text) return;
    l.text = text;
    const x = l.canvas.getContext("2d")!;
    x.clearRect(0, 0, 512, 96);
    x.fillStyle = "rgba(3,12,22,0.85)";
    x.beginPath();
    x.roundRect(2, 2, 508, 92, 40);
    x.fill();
    x.strokeStyle = CYAN;
    x.lineWidth = 4;
    x.stroke();
    x.fillStyle = INK;
    x.font = "500 36px system-ui, sans-serif";
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText(text.length > 26 ? `${text.slice(0, 25)}…` : text, 256, 50);
    l.tex.needsUpdate = true;
  };
  const followed = (identity?: string) => !!identity && !!deps.shared?.follows()?.includes(identity);
  const labelHits = labels.map((l) => ({
    mesh: l.mesh,
    get say() {
      return l.who ? `Walk the search ${l.text} is in` : "";
    },
    act: () => {
      if (!l.who || !l.mesh.visible) return;
      const p = deps.shared?.people().find((q) => q.pubkey === l.who);
      if (heard.join(l.who, followed(p?.identity))) syncHeard();
    },
  }));
  // Following someone (their card's Follow) while here: the arm goes to their search, and keeps up while followed.
  let wasFollowed = new Map<string, boolean>();
  let sharedTick = 0;
  const here = new THREE.Vector3();
  const eyeAt = new THREE.Vector3();
  const updateShared = (dt: number, eye: THREE.Vector3) => {
    if (!deps.shared) return;
    sharedTick += dt;
    if (sharedTick < 0.2) return;
    sharedTick = 0;
    listen();
    showHits();
    const people = deps.shared.people();
    const now = new Map<string, boolean>();
    for (const p of people) {
      const f = followed(p.identity);
      now.set(p.pubkey, f);
      const was = wasFollowed.get(p.pubkey);
      if (was === false && f) {
        if (heard.join(p.pubkey, true)) syncHeard();
      } else if (was && !f && heard.tracking() === p.pubkey) {
        heard.untrack(p.pubkey);
        syncHeard();
      }
    }
    wasFollowed = now;
    // The labels: over those in the search arm whose search is known.
    eyeAt.copy(eye);
    let n = 0;
    for (const p of people) {
      if (n >= labels.length || !p.head) continue;
      here.copy(p.head).sub(ORIGIN);
      if (armAt(here.x, here.z) !== "search") continue;
      const in_ = heard.searchOf(p.pubkey);
      if (!in_) continue;
      const l = labels[n++]!;
      l.who = p.pubkey;
      drawLabel(l, hallTitle(in_, p.name).replace(/^(.*) · (.*)$/, "$2 · $1"));
      l.mesh.position.set(here.x, here.y + 0.62, here.z);
      l.mesh.lookAt(group.worldToLocal(eyeAt.clone()).setY(here.y + 0.62));
      l.mesh.visible = true;
    }
    for (; n < labels.length; n++) {
      labels[n]!.mesh.visible = false;
      labels[n]!.who = "";
    }
    state.labels = labels.filter((l) => l.mesh.visible).map((l) => l.text);
  };

  // ---- The Feed arm: every world there is to show, in the sort chosen on its board, each door saying why.
  const FW = 1024;
  const FH = 420;
  const feedCanvas = document.createElement("canvas");
  feedCanvas.width = FW;
  feedCanvas.height = FH;
  const feedMap = new THREE.CanvasTexture(feedCanvas);
  feedMap.colorSpace = THREE.SRGBColorSpace;
  const feedBoard = new THREE.Group();
  feedBoard.position.set(HALL_FROM - 0.6, 0, 0);
  feedBoard.rotation.y = -Math.PI / 2;
  const FBW = 3.6;
  const FBH = FBW * (FH / FW);
  const feedFace = new THREE.Mesh(new THREE.PlaneGeometry(FBW, FBH), new THREE.MeshBasicMaterial({ map: feedMap, transparent: true, fog: false }));
  feedFace.position.y = 3.6;
  feedFace.name = "cyberspace-feed-board";
  feedBoard.add(feedFace);
  group.add(feedBoard);
  const sortAt = (i: number): [number, number, number, number] => [40 + i * 322, 200, 300, 150];
  /** Refresh, on the board's top line beside its title: the one way the Feed is fetched and laid out again. */
  const REFRESH_AT: [number, number, number, number] = [684, 28, 300, 96];
  const drawFeed = () => {
    const x = feedCanvas.getContext("2d")!;
    x.clearRect(0, 0, FW, FH);
    x.fillStyle = "rgba(14,4,18,0.9)";
    x.fillRect(0, 0, FW, FH);
    x.strokeStyle = MAGENTA;
    x.lineWidth = 8;
    x.strokeRect(4, 4, FW - 8, FH - 8);
    x.fillStyle = MAGENTA;
    x.textBaseline = "middle";
    // Its name is on the floor at the hall's mouth now; the board above is how the Feed is sorted.
    x.font = "400 40px system-ui, sans-serif";
    x.fillStyle = "#f0c8ee";
    x.fillText("The Feed, sorted by", 44, 74);
    FEED_SORTS.forEach((d, i) => {
      const [bx, by, bw, bh] = sortAt(i);
      const on = d.id === state.sort;
      x.beginPath();
      x.roundRect(bx, by, bw, bh, 30);
      if (on) {
        x.fillStyle = "rgba(255,61,242,0.25)";
        x.fill();
      }
      x.strokeStyle = MAGENTA;
      x.lineWidth = on ? 8 : 4;
      x.stroke();
      x.fillStyle = on ? "#ffffff" : MAGENTA;
      x.font = `${on ? 600 : 400} 40px system-ui, sans-serif`;
      x.textAlign = "center";
      x.fillText(d.title, bx + bw / 2, by + bh / 2);
      x.textAlign = "left";
    });
    // Refresh: drawn as the sorts are, plain words; faint while it asks.
    {
      const [bx, by, bw, bh] = REFRESH_AT;
      x.beginPath();
      x.roundRect(bx, by, bw, bh, 30);
      x.strokeStyle = MAGENTA;
      x.lineWidth = 4;
      x.globalAlpha = state.feedRefreshing ? 0.45 : 1;
      x.stroke();
      x.fillStyle = MAGENTA;
      x.font = "400 40px system-ui, sans-serif";
      x.textAlign = "center";
      x.fillText(state.feedRefreshing ? "Refreshing…" : "Refresh", bx + bw / 2, by + bh / 2);
      x.textAlign = "left";
      x.globalAlpha = 1;
    }
    feedMap.needsUpdate = true;
  };
  // The Feed is fetched and laid out once: on arriving, and again only at the visitor's word (a sort chosen, Refresh
  // pressed). The owner, 2026-12-08: "the feed in the cyberspace seems to refresh and load all the doors again when i
  // press to walk forward or move in the world. Can we make sure this shutter or refresh only happens in the initial
  // load unless the user clicks a refresh button on the feed controls?" What arrives later (the pool's answer, the
  // operators' lists, friends' lists, ratings: all in the first seconds here, as a visitor starts to walk) only adds
  // worlds after the doors standing (`feedChanged`), so nothing that stands moves or arrives again.
  let feedRun = 0;
  /** The Feed as it was last laid out: what each world in it is, and how to stand more after them. */
  let feedHas = new Map<string, Row>();
  let feedAdd: ((rows: Row[]) => void) | null = null;
  const standFeed = async () => {
    const run = ++feedRun;
    const ranked = await deps.feed(state.sort, state.strangers);
    if (run !== feedRun) return;
    // For trials: the strangers' worlds the operators' lists let through to the Feed, before any site is asked.
    state.feedStrangers = ranked.filter((r) => r.stranger).map((r) => r.entry.world.title);
    state.feed = [];
    state.feedWhy = [];
    state.feedMade++;
    feedGone.clear();
    state.feedTakenAway = [];
    feedHas = new Map(ranked.map((r) => [r.entry.id, r]));
    feedAdd = putHall("feed", ranked, (doors) => {
      state.feed = [...state.feed, ...doors.map((d) => d.label)];
      state.feedWhy = [...state.feedWhy, ...doors.map((d) => d.why ?? "")];
    }).add;
  };
  const feedChanged = async () => {
    if (!feedAdd) return standFeed();
    const run = feedRun;
    const ranked = await deps.feed(state.sort, state.strangers);
    // The Feed was laid out again meanwhile (a sort, Refresh): that was ranked with all of this.
    if (run !== feedRun || !feedAdd) return;
    // A world the Feed holds that may no longer be shown is taken away where it stands, at once, and nothing else redrawn:
    // a block takes effect, whatever stands. Asked of what decides it, never of the ranking: a world ranked lower now (a
    // rating, a friend's list, a shelf's cap, the ranking falling back to its plain order) may still be shown, and stays.
    const gone = await mayNotShow([...feedHas.values()]);
    if (run !== feedRun || !feedAdd) return;
    if (gone.length) takeFromFeed(gone);
    const more = ranked.filter((r) => !feedHas.has(r.entry.id) && !feedGone.has(r.entry.id));
    if (!more.length) return;
    for (const r of more) feedHas.set(r.entry.id, r);
    // For trials, as when laid out: the strangers' worlds the Feed holds now.
    state.feedStrangers = [...feedHas.values()].filter((r) => r.stranger && !feedGone.has(r.entry.id)).map((r) => r.entry.world.title);
    feedAdd(more);
  };
  /**
   * Of the worlds the Feed holds, those that may no longer be shown: no longer among the worlds there are (retired,
   * withdrawn, no longer listed where this copy shows only its operator's list), refused by the operators' lists through
   * each one's own engine (`allowed`: a block, a world for adults), or a stranger's world whose site has since said it
   * doesn't vouch.
   */
  const mayNotShow = async (rows: Row[]): Promise<string[]> => {
    const { known, strangers } = deps.worlds();
    const there = new Set([...known, ...strangers].map((e) => e.id));
    const allowed = new Set((await deps.allowed(rows.map((r) => ({ entry: r.entry, why: r.why, stranger: r.stranger === true })))).map((r) => r.entry.id));
    return rows.filter((r) => !there.has(r.entry.id) || !allowed.has(r.entry.id) || (r.stranger === true && deps.vouchedNow(r.entry) === false)).map((r) => r.entry.id);
  };
  const takeFromFeed = (ids: string[]) => {
    for (const id of ids) {
      feedHas.delete(id);
      feedGone.add(id);
    }
    const made = halls.feed;
    if (!made) return;
    for (const g of [...made.gates]) {
      if (!goneFrom("feed", g)) continue;
      g.group.visible = false;
      made.gates.delete(g);
      deps.dropGate(g);
    }
    state.standing.feed = made.gates.size;
    state.feedTakenAway = [...feedGone];
  };
  /** Refresh, pressed: the relays asked again, then the Feed ranked and laid out anew. Once at a time. */
  const refreshFeed = async () => {
    if (state.feedRefreshing) return;
    state.feedRefreshing = true;
    drawFeed();
    try {
      await deps.askAgain().catch(() => {});
      await standFeed();
      if (standing && (state.query || state.topic) && !heard.viewing()) await runSearch(true);
      const before = halls.saved?.entries;
      if (before?.size) {
        const saved = deps.saved().stretches.flatMap((s) => s.entries);
        const ids = new Set(saved.map((e) => e.event.id));
        if ([...before.values()].some((e) => !ids.has(e.event.id))) standSaved();
      }
    } finally {
      state.feedRefreshing = false;
      drawFeed();
    }
  };
  const refreshHit = (() => {
    const [bx, by, bw, bh] = REFRESH_AT;
    const mesh = litAs(new THREE.Mesh(new THREE.PlaneGeometry((bw / FW) * FBW, (bh / FH) * FBH), hitArea()), bw, bh, 30);
    mesh.position.set(((bx + bw / 2) / FW - 0.5) * FBW, 3.6 + (0.5 - (by + bh / 2) / FH) * FBH, 0.01);
    mesh.name = "cyberspace-feed-refresh";
    feedBoard.add(mesh);
    return { mesh, say: "Refresh the Feed", act: () => void refreshFeed() };
  })();
  const sortHits = FEED_SORTS.map((d, i) => {
    const [bx, by, bw, bh] = sortAt(i);
    const mesh = litAs(new THREE.Mesh(new THREE.PlaneGeometry((bw / FW) * FBW, (bh / FH) * FBH), hitArea()), bw, bh, 30);
    mesh.position.set(((bx + bw / 2) / FW - 0.5) * FBW, 3.6 + (0.5 - (by + bh / 2) / FH) * FBH, 0.01);
    mesh.name = `cyberspace-feed-${d.id}`;
    feedBoard.add(mesh);
    return {
      mesh,
      say: `Sort the Feed by ${d.title.toLowerCase()}`,
      act: () => {
        state.sort = d.id;
        drawFeed();
        void standFeed();
      },
    };
  });

  // ---- The Saved Doors arm: their own, in their own order, then the lists they follow, each door saying which. A
  // guest's are what this device holds; with none, the curator's list, and how to save one.
  const SW = 1024;
  const SH = 300;
  const savedCanvas = document.createElement("canvas");
  savedCanvas.width = SW;
  savedCanvas.height = SH;
  const savedMap = new THREE.CanvasTexture(savedCanvas);
  savedMap.colorSpace = THREE.SRGBColorSpace;
  const savedBoard = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6 * (SH / SW)), new THREE.MeshBasicMaterial({ map: savedMap, transparent: true, fog: false }));
  savedBoard.position.set(-(HALL_FROM - 0.6), 3.6, 0);
  savedBoard.rotation.y = Math.PI / 2;
  savedBoard.name = "cyberspace-saved-board";
  group.add(savedBoard);
  const drawSaved = (hint: string) => {
    const x = savedCanvas.getContext("2d")!;
    x.clearRect(0, 0, SW, SH);
    x.fillStyle = "rgba(4,16,8,0.9)";
    x.fillRect(0, 0, SW, SH);
    x.strokeStyle = LIME;
    x.lineWidth = 8;
    x.strokeRect(4, 4, SW - 8, SH - 8);
    x.fillStyle = LIME;
    x.textBaseline = "middle";
    // Its name is on the floor at the hall's mouth now; the board says what is in it.
    x.font = "400 34px system-ui, sans-serif";
    x.fillStyle = "#c8f0d2";
    const words = hint || "Your saved places, then the lists you follow";
    x.fillText(words.length > 54 ? `${words.slice(0, 53)}…` : words, 44, 170);
    x.fillText("Kept on this device", 44, 230);
    savedMap.needsUpdate = true;
  };
  const standSaved = () => {
    const { stretches, hint } = deps.saved();
    drawSaved(hint);
    // Which stretch each door is of, as its line: "One of your saved places", "On <list>".
    const rows = stretches.flatMap((st) => st.entries.map((entry) => ({ entry, why: st.title })));
    state.saved = [];
    state.savedStretches = [...new Set(stretches.filter((st) => st.entries.length).map((st) => st.title))];
    state.savedHint = hint;
    putHall("saved", rows, (doors) => (state.saved = [...state.saved, ...doors.map((d) => d.label)]));
  };

  const tags = () => commonTopics([...deps.worlds().known, ...(state.strangers ? deps.worlds().strangers : [])].map((e) => e.world), 8);
  const panelActs: Record<Part, { say: string; act(): void }> = {
    box: { say: "Type what to search for", act: () => void type() },
    search: { say: "Search", act: () => void ownSearch() },
    topic: {
      say: "Only worlds with a hashtag: press again for the next",
      act: () => {
        const list = tags();
        const at = list.indexOf(state.topic);
        state.topic = at + 1 < list.length ? list[at + 1]! : "";
        void ownSearch();
      },
    },
    clear: {
      say: "Clear the search",
      act: () => {
        state.query = "";
        state.topic = "";
        input.value = "";
        void ownSearch();
      },
    },
    strangers: {
      say: "Strangers' worlds: where their own site vouches",
      act: () => deps.say("Worlds from people you don't follow are here too, where their own site vouches for them.\nA site is asked only as you walk near its door. Worlds for adults, and what this site blocks, never are."),
    },
    alone: {
      say: "Search on my own: nobody here sees what you search",
      act: () => {
        if (!deps.shared) return;
        const on = !deps.shared.alone();
        deps.shared.setAlone(on);
        // Turned on: what was said is taken back. Off: the search as it stands is said.
        sayMine(on || !(state.query || state.topic) ? null : ownFound.map((s) => s.entry.id));
        draw();
        deps.say(on ? "Searching on your own: nobody here sees what you search." : "People in this room see what you search, and can walk it.");
      },
    },
  };
  // A finger on a phone, further than an arm's length or two from the lectern: there its box and its buttons are a few
  // pixels apart on the screen (90 px across, the box 16 px above # Tags, from where Cyberspace is arrived at), and a
  // tap meant for the box took # Tags (UX walk, 2026-12-16, item 4). From there any tap on the lectern is for typing,
  // which is what most taps on it are; its buttons are each their own once they are walked up to.
  const at = new THREE.Vector3();
  const eye = new THREE.Vector3();
  const fingerFar = (): boolean => !deps.presenting() && matchMedia("(pointer: coarse)").matches && deps.camera.getWorldPosition(eye).distanceTo(panel.getWorldPosition(at)) > TAP_NEAR_M;
  const byFinger = (name: Part): { say: string; act(): void } => (name === "box" ? panelActs.box : { say: panelActs[name].say, act: () => (fingerFar() ? void type() : panelActs[name].act()) });
  // Both faces of the panel do the same.
  for (const side of [front, behind]) for (const name of Object.keys(parts) as Part[]) deps.addClickable({ mesh: side[name], ...byFinger(name) });
  for (const c of sortHits) deps.addClickable(c);
  deps.addClickable(refreshHit);
  for (const c of [...searchesHits, ...labelHits]) deps.addClickable(c);

  // Arrived with something to search for: in the box, and searched, as if typed there and Search pressed.
  if (deps.searching) {
    state.query = deps.searching;
    input.value = state.query;
  }
  if (deps.searchingTopic) state.topic = deps.searchingTopic;
  draw();
  drawFeed();
  drawSearches();
  void runSearch();
  void standFeed();
  standSaved();

  // ---- Where a visitor may stand: the crossing and the way in, and each hall's corridor as far as it goes for now.
  const local = new THREE.Vector3();
  const rects: [number, number, number, number][] = [
    // x from, x to, z from, z to, around the middle of the crossing.
    [-HALF - 1, HALF + 1, -HALF - 1, HALF + 1],
    [-HALF, HALF, -HALF, WAY_IN_END],
  ];
  // Inside every corridor's own floor (the narrowest are the halls', 2.05 m to each side) by a hand's breadth, so that
  // from any arm to any other the way by them is floor.
  const TURNS = [-1, 1].flatMap((sx) => [-1, 1].map((sz) => [ORIGIN.x + sx * TURN_AT, ORIGIN.z + sz * TURN_AT] as const));
  const inRects = (x: number, z: number) => {
    const lx = x - ORIGIN.x;
    const lz = z - ORIGIN.z;
    return rects.some(([x0, x1, z0, z1]) => lx >= x0 && lx <= x1 && lz >= z0 && lz <= z1);
  };
  // The lectern's footprint, with a little room: kept clear only where it is walked around (LECTERN_WALKED_AROUND).
  const inLectern = (x: number, z: number) => LECTERN_WALKED_AROUND && Math.abs(x - ORIGIN.x) <= PANEL_W / 2 + 0.3 && Math.abs(z - ORIGIN.z) <= PANEL_H * Math.sin(PANEL_LEAN) + 0.3;
  const canStand = (x: number, z: number) => !inLectern(x, z) && (inRects(x, z) || (Object.values(halls).some((h) => h?.hall.canStandThrough(x, z)) ?? false));
  // What runs every frame makes nothing new (trials/cyberspace-soak.mjs counts it): the arms, a vector kept for the
  // eye's place in Cyberspace, and the gates walked as they stand.
  const ARM_LIST = Object.keys(ARMS) as Arm[];
  // The walls where walking ends (the kit's glowing walls, NSWP 1272, made from BitPortal's own; the owner of them:
  // "Keep the tint"): each hall's sides to a little past its end arch, as it travels; the way in's to its end, closed
  // behind the arrival; and the crossing's four corners. Its slow motes rise along them, in their own lighter blue.
  const DEG = 180 / Math.PI;
  const corners = [-1, 1].flatMap((sx) =>
    [-1, 1].flatMap((sz) => [
      { from: [sx * HALL_WALL_X, sz * HALL_FROM] as [number, number], to: [sx * HALL_FROM, sz * HALL_FROM] as [number, number] },
      { from: [sx * HALL_FROM, sz * HALL_FROM] as [number, number], to: [sx * HALL_FROM, sz * HALL_WALL_X] as [number, number] },
    ]),
  );
  const walls = createGlowWalls({
    runs: [
      ...ARM_LIST.map((arm) => ({ at: ARMS[arm].at, turn: ARMS[arm].turn * DEG, half: HALL_WALL_X, length: () => (halls[arm]?.hall.info().end.at ?? 0) + HALL_WALLS_PAST_END, motesAlong: arm === "search" ? 3 : 12 })),
      { at: [0, HALL_FROM] as [number, number], turn: 180, half: HALL_WALL_X, length: WAY_IN_END - HALL_FROM, closed: true, motesAlong: WAY_IN_END - HALL_FROM - 1 },
    ],
    segments: corners,
    motes: 220,
    moteColor: "#7fd8ff",
    motion: deps.motion,
  });
  group.add(walls.group);
  // And Cyberspace's own detail beside them: a faint pool of light under the crossing's rings. Light only: never pointed at.
  const poolGeo = new THREE.PlaneGeometry(9, 9);
  const poolMat = new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color("#1f9dff") } },
    vertexShader: "varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: "uniform vec3 uColor; varying vec2 vUv; void main() { float d = length(vUv - 0.5) * 2.0; gl_FragColor = vec4(uColor, (1.0 - smoothstep(0.0, 1.0, d)) * 0.16); }",
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const pool = new THREE.Mesh(poolGeo, poolMat);
  pool.rotation.x = -Math.PI / 2;
  pool.position.y = 0.005;
  pool.raycast = () => {};
  pool.name = "cyberspace-pool";
  group.add(pool);
  mergeStillLines(group);
  // mergeStillLines has just composed every local matrix. These boards and
  // signs change their text, visibility or material, never their local pose.
  // Keep parent transforms live, as well as the halls and moving name labels.
  // Whoever moves or scales one of them by hand (the lectern, a title) calls its updateMatrix(), or it stays where it was.
  for (const part of [...titlePlaces, titlesMesh, panel, searchesBoard, feedBoard, savedBoard, pad, pool]) {
    part.traverse(o => { o.matrixAutoUpdate = false; });
  }
  group.add(cyberCity());
  const eyeHere = new THREE.Vector3();
  const gatesNow = (): { gate: PortalGate; arm: Arm }[] => (Object.keys(halls) as Arm[]).flatMap((arm) => [...(halls[arm]?.gates ?? [])].map((gate) => ({ gate, arm })));
  return {
    group,
    lectern: panel,
    spawn: { x: ORIGIN.x + SPAWN.x, z: ORIGIN.z + SPAWN.z, facing: 0 },
    firstDoors: FIRST_DOORS,
    canStand,
    corners: TURNS,
    inside: (x, z) => {
      if (canStand(x, z)) return [x, z];
      // Along the line from the middle of the crossing to where they pressed, as far as they may stand.
      let best: [number, number] = [ORIGIN.x, ORIGIN.z];
      for (let i = 1; i <= 40; i++) {
        const t = i / 40;
        const px = ORIGIN.x + (x - ORIGIN.x) * t;
        const pz = ORIGIN.z + (z - ORIGIN.z) * t;
        if (!canStand(px, pz)) break;
        best = [px, pz];
      }
      return best;
    },
    update: (dt, eye, include) => {
      const into = intoArm(eyeHere.copy(eye).sub(ORIGIN));
      if (into && !entered[into].yes) {
        entered[into].yes = true;
        entered[into].open();
      }
      const pointed = deps.pointedMesh();
      for (const arm of ARM_LIST) halls[arm]?.hall.update(dt, eye, deps.camera);
      // Every door alike (./door-look.ts): a full picture come to a doorway is drawn as a soft one is, under the water.
      if (DOOR_LOOK === "water") for (const arm of ARM_LIST) for (const g of halls[arm]?.hall.gates() ?? []) for (const w of windowsHere(g)) keepDoorLook(w, drawn);
      // A door taken out of the Feed stays hidden however the hall poses it.
      if (feedGone.size && halls.feed) for (const g of halls.feed.hall.gates()) if (goneFrom("feed", g)) g.group.visible = false;
      walls.update(dt);
      updateShared(dt, eye);
      for (const arm of ARM_LIST) {
        const h = halls[arm];
        if (!h) continue;
        for (const gate of h.gates) {
          gate.aimed = pointed === gate.target ? 1 : 0;
          if (gate.group.visible && !goneFrom(arm, gate)) include?.(gate, gate.main ? undefined : windowsHere(gate)[0]);
        }
      }
    },
    approach(key, mix) {
      for (const arm of ARM_LIST) {
        const hall = halls[arm];
        if (!hall) continue;
        for (const g of hall.gates) if (g.group.uuid === key) {
          g.aimed = Math.max(g.aimed, mix);
          return;
        }
      }
    },
    nearDoor: (eye) => {
      let near: Entry | null = null;
      let far = KEEP_NEAR;
      for (const arm of ARM_LIST) {
        const h = halls[arm];
        if (!h) continue;
        // Each gate's place from its parent's, brought up to date once for all of them, where `getWorldPosition` brought
        // the whole chain up to date again for each gate (the kit's own ranking does the same, NSWP PR 1897; the
        // performance session's profile, 2026-12-16: 57 µs a frame). The same numbers.
        let upToDate: THREE.Object3D | null = null;
        for (const gate of h.gates) {
          const parent = gate.group.parent;
          if (!parent) continue;
          if (parent !== upToDate) {
            parent.updateWorldMatrix(true, false);
            upToDate = parent;
          }
          local.copy(gate.group.position).applyMatrix4(parent.matrixWorld);
          const d = Math.hypot(local.x - eye.x, local.z - eye.z);
          if (d < far) {
            far = d;
            near = entryOf(arm, gate);
          }
        }
      }
      return near;
    },
    savedChanged: standSaved,
    whereIs: (eye, id) => {
      let best: { arm: Arm; along: number; id: string } | null = null;
      let far = Infinity;
      for (const { gate, arm } of id ? gatesNow() : []) {
        if (entryOf(arm, gate)?.id !== id) continue;
        const at = gate.group.getWorldPosition(new THREE.Vector3());
        const d = Math.hypot(at.x - eye.x, at.z - eye.z);
        if (d >= far) continue;
        far = d;
        best = { arm, along: Math.max(0, -halls[arm]!.hall.group.worldToLocal(at).z), id: id! };
      }
      if (best) return best;
      const arm = intoArm(eyeHere.copy(eye).sub(ORIGIN));
      return { arm, along: arm && halls[arm] ? Math.max(0, -halls[arm]!.hall.group.worldToLocal(eyeHere.copy(eye)).z) : 0 };
    },
    standBy: (back, half) => {
      const made = back.arm ? halls[back.arm] : null;
      const asWas = () => (!back.id && canStand(back.x, back.z) ? { x: back.x, z: back.z, yaw: back.yaw, sure: true, rest: true } : null);
      if (!back.arm) return asWas();
      if (!made) return null;
      const { hall } = made;
      // They were in this hall: its strangers' doors may be asked for, as when they walked in.
      if (!entered[back.arm].yes) {
        entered[back.arm].yes = true;
        entered[back.arm].open();
      }
      const index = back.id ? made.fed.at(back.id) : -1;
      const want = index >= 0 ? FIRST_ROW + Math.floor(index / 2) * DOOR_SPACING : back.along;
      hall.group.updateWorldMatrix(true, false);
      // A whole second at a time: nobody sees it, and its doors stand at once instead of drawing in.
      hall.update(1, hall.group.localToWorld(new THREE.Vector3(0, 1.6, -want)));
      const same = asWas();
      if (same) return same;
      const info = hall.info();
      if (!info.doors) return null;
      const place = (x: number, along: number, turn: number, sure: boolean, rest: boolean) => {
        const at = hall.group.localToWorld(new THREE.Vector3(x, 0, -along));
        return canStand(at.x, at.z) ? { x: at.x, z: at.z, yaw: facingBeside(hall.group.rotation.y, turn), sure, rest } : null;
      };
      const gate = index >= 0 ? hall.gates().find((g) => g.group.visible && entryOf(back.arm!, g)?.id === back.id) : undefined;
      if (gate) {
        const at = hall.group.worldToLocal(gate.group.getWorldPosition(new THREE.Vector3()));
        const by = besideDoor(at.x, -at.z, half);
        return place(by.x, by.along, by.turn, true, true);
      }
      const last = FIRST_ROW + (Math.ceil(info.doors / 2) - 1) * DOOR_SPACING;
      return place(0, Math.max(0.3, Math.min(want, last) - BEFORE_DOOR), 0, false, index < 0 && (last >= want || info.state === "done"));
    },
    clearSearch: () => panelActs.clear.act(),
    state,
    doorsAt: () =>
      gatesNow().map(({ gate, arm }) => {
        const at = gate.group.getWorldPosition(new THREE.Vector3());
        const facing = new THREE.Vector3(0, 0, 1).applyQuaternion(gate.group.getWorldQuaternion(new THREE.Quaternion()));
        const door = halls[arm]?.hall.doorOf(gate);
        // How much of its full picture and its soft one shows in its window now (0 to 1): the door's look, for trials.
        const w = windowsHere(gate)[0];
        const look = w ? { full: portalPictureShown(w) ?? 0, soft: portalPictureShown(w, "soft") ?? 0 } : null;
        return { arm, title: entryOf(arm, gate)?.world.title ?? "", x: at.x, z: at.z, fx: facing.x, fz: facing.z, held: !!door?.picture && door.pictureNow === false, object: gate.group.uuid, look };
      }),
    halls: () => ({ search: halls.search?.hall.info() ?? null, feed: halls.feed?.hall.info() ?? null, saved: halls.saved?.hall.info() ?? null }),
    endOf: (arm) => {
      // The kit's lit arch, the first thing in its "hall-beyond" (the arches beyond it are the dim ones of "more coming").
      const arch = halls[arm]?.hall.group.getObjectByName("hall-beyond")?.children[0];
      if (!arch) return null;
      const at = arch.getWorldPosition(new THREE.Vector3());
      return [at.x, at.z];
    },
    search: runSearch,
    heardHall: (by, value) => hear.hall(by, value),
    heardIn: (by, value) => hear.in(by, value),
    feedChanged,
    walls: () => walls.info(),
    showWalls: (on) => void (walls.group.visible = pool.visible = on),
    sharpen: (how) => {
      sharpen = how;
      dropHalls();
      standing = null;
      void runSearch();
      void standFeed();
      standSaved();
    },
    dispose: () => {
      // Leaving Cyberspace: what they said of their search goes with them.
      if (listening && state.saidHall) listening.words.say(HALL_WORD, null);
      if (listening && state.saidIn) listening.words.say(IN_WORD, null);
      listening?.stop();
      dropHalls();
      drawn.dispose();
      walls.dispose();
      poolGeo.dispose();
      poolMat.dispose();
      input.remove();
      deps.scene.remove(group);
      group.traverse((o) => {
        const m = (o as THREE.Mesh).material as THREE.Material & { map?: THREE.Texture | null };
        (o as THREE.Mesh).geometry?.dispose?.();
        if (m && !Array.isArray(m)) {
          m.map?.dispose();
          m.dispose();
        }
      });
    },
  };
}
