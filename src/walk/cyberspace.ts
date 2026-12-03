/**
 * Cyberspace, a second scene of the room's page (docs/plans/cyberspace.md; the owner's sketch of 2026-12-02 and the
 * orchestrator's answers the same day). Loaded only on the way in, from the room's own doorway.
 *
 * Two corridors cross on a grid floor. The visitor arrives on a round platform at the foot of the way in, near the
 * crossing, where the search panel stands. The arm beyond the panel holds what a search found. The arm to its left
 * is the visitor's Saved Doors. The arm to its right is the Feed, sorted by "Hash tags", "Friends saves"
 * or "User rating", each a BitFeed recipe (src/shared/feed.ts). The way in leads back to the room.
 *
 * This file draws the place and answers its panel. Everything a door is and does is the room's own, handed in: the
 * door itself, going through it by the Airlock, saving it, its picture. What is typed, found or walked past is never
 * sent anywhere (src/shared/cyberspace.ts says how the search is done).
 *
 * Until the kit's hall of doors is out (`createDoorHall`), the search arm is a fixed stretch: the first page of what
 * was found (`pagesOf`), as the hall will take it.
 */
import * as THREE from "three";
import type { Entry } from "../shared/catalog.js";
import { commonTopics } from "../shared/find.js";
import { pagesOf, PAGE_DOORS, search, setStrangers, strangersOn, type Searched } from "../shared/cyberspace.js";
import { FEED_SORTS, type FeedSort } from "../shared/feed.js";

/** Where Cyberspace is, far from the room, so the two are never seen together. */
export const ORIGIN = new THREE.Vector3(0, 0, 600);
/** Half a corridor's width, to the doors on either side. */
const HALF = 2.6;
/** How far past the doors' line a visitor may step: into a doorway, which is how one is chosen on foot. */
const INTO = 1.0;
/** Between neighbouring doors along a side. */
const GAP = 2.4;
/** The first door's distance from the crossing. */
const FIRST = 4.5;
const SEARCH_END = -(FIRST + (PAGE_DOORS / 2) * GAP + 1.6);
const WAY_IN_END = 15;
/** The Feed arm's far end: a page of doors, as the search arm. */
const FEED_END = FIRST + (PAGE_DOORS / 2) * GAP + 1.6;
/** The Saved Doors arm's far end, the other way. */
const SAVED_END = -FEED_END;
/** Where the visitor arrives: on the platform at the foot of the way in, facing the crossing. */
const SPAWN = new THREE.Vector3(0, 0, 8);
const WAY_BACK_AT = 13.5;
/** A stranger's site is asked whether it vouches only when its door is this near: a few doors' walk. */
const VOUCH_NEAR = 3 * GAP;

const CYAN = "#2ee6ff";
const MAGENTA = "#ff3df2";
const LIME = "#7dff9a";
const DIM = "#5a7a98";
const INK = "#e8f6ff";

export interface CyberDoor {
  entry: Entry;
  why: string;
  group: THREE.Group;
  view: THREE.Mesh;
}

export interface CyberspaceDeps<D extends CyberDoor> {
  scene: THREE.Scene;
  camera: THREE.Camera;
  /** A door of the room's kind, stood where it is told and added to the room's doors. */
  makeDoor(entry: Entry, why: string, saved: boolean, at: { parent: THREE.Object3D; x: number; z: number; rotationY: number }): D;
  /** Take doors away again, from the room's list too. */
  dropDoors(doors: D[]): void;
  /** Something to point at and select, as the room's own are. */
  addClickable(c: { mesh: THREE.Mesh; say: string; act(): void }): void;
  /** Show a door's picture, where one may be shown without asking: only for a door of the visitor's own lists and follows. */
  showPicture(door: D): void;
  /** Ask a stranger's site whether it vouches for its announcement (kept a day), and draw its plate again. */
  vouch(door: D): Promise<boolean>;
  /**
   * What the Saved Doors arm holds, in stretches, in order: their saved places in their wall's order, then each list
   * they follow. Where they have saved nothing and follow no list, the curator's list, with `hint` saying how to save.
   */
  saved(): { stretches: { title: string; entries: Entry[] }[]; hint: string };
  /** The Feed, in one of its sorts: each world with why it is there. */
  feed(sort: FeedSort): Promise<{ entry: Entry; why: string }[]>;
  /**
   * The worlds there are to search, now: their own (lists, follows, curator) and strangers', as this copy permits.
   * `listedOnly` where this copy shows only the worlds its operator lists: then there are no strangers' to include.
   */
  worlds(): { known: Entry[]; strangers: Entry[]; listedOnly: boolean };
  isSaved(id: string): boolean;
  say(words: string): void;
  /** In a headset: the kit's keyboard, in the scene. Null if they gave up. */
  ask(title: string, value: string): Promise<string | null>;
  presenting(): boolean;
  /** Back to the room. */
  leave(): void;
}

export interface Cyberspace {
  readonly group: THREE.Group;
  /** Where to stand on arriving, and which way to face (radians about y). */
  readonly spawn: { x: number; z: number; facing: number };
  /** Where a visitor may stand. */
  canStand(x: number, z: number): boolean;
  /** A place to walk to, brought inside the corridors. */
  inside(x: number, z: number): [number, number];
  /** Every frame, with where the eyes are. */
  update(eye: THREE.Vector3): void;
  /** The room's doors and clickables were laid out again: put this place's back. */
  reattach(): void;
  /** For trials: what the panel says and what the arm shows. */
  readonly state: { query: string; topic: string; strangers: boolean; found: number; shown: string[]; took: number; searched: number; pool: number; sort: FeedSort; feed: string[]; feedWhy: string[]; saved: string[]; savedStretches: string[]; savedHint: string };
  search(): Promise<void>;
  /** Rank the Feed again: what it weighs has changed (a friend's list arrived, a rating). */
  refreshFeed(): Promise<void>;
  dispose(): void;
}

/** A sign's words are read from its front: from behind it is plain and dark, never its words backwards. */
const backed = (face: THREE.Mesh): THREE.Mesh => {
  face.add(new THREE.Mesh(face.geometry, new THREE.MeshBasicMaterial({ color: 0x050b14, side: THREE.BackSide, fog: false })));
  return face;
};
const card = (lines: string[], color: string, w = 768, h = 160, size = 56): THREE.Mesh => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d")!;
  x.fillStyle = "rgba(4,10,18,0.88)";
  x.fillRect(0, 0, w, h);
  x.strokeStyle = color;
  x.lineWidth = 6;
  x.strokeRect(3, 3, w - 6, h - 6);
  x.fillStyle = color;
  x.textBaseline = "middle";
  lines.forEach((t, i) => {
    x.font = `${i ? 400 : 600} ${i ? Math.round(size * 0.6) : size}px system-ui, sans-serif`;
    x.fillText(t, 28, (h / (lines.length + 1)) * (i + 1));
  });
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return backed(new THREE.Mesh(new THREE.PlaneGeometry(w / 180, h / 180), new THREE.MeshBasicMaterial({ map, transparent: true, fog: false })));
};
const lineOf = (points: [number, number, number][], color: string, opacity = 1): THREE.Line =>
  new THREE.Line(new THREE.BufferGeometry().setFromPoints(points.map(([x, y, z]) => new THREE.Vector3(x, y, z))), new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity }));
const ring = (r: number, color: string, y = 0.02): THREE.Line => {
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= 96; i++) pts.push([Math.cos((i / 96) * Math.PI * 2) * r, y, Math.sin((i / 96) * Math.PI * 2) * r]);
  return lineOf(pts, color);
};

export function createCyberspace<D extends CyberDoor>(deps: CyberspaceDeps<D>): Cyberspace {
  const group = new THREE.Group();
  group.name = "cyberspace";
  group.position.copy(ORIGIN);
  deps.scene.add(group);

  // ---- The floor and the corridors' edges.
  const grid = new THREE.GridHelper(240, 120, 0x2a9ad8, 0x1d5a88);
  (grid.material as THREE.Material).transparent = true;
  (grid.material as THREE.Material).opacity = 0.8;
  grid.position.y = 0.01;
  group.add(grid);
  const edge = (from: [number, number], to: [number, number], color: string) => group.add(lineOf([[from[0], 0.03, from[1]], [to[0], 0.03, to[1]]], color, 0.85));
  for (const s of [-1, 1]) {
    edge([s * (HALF - 0.6), -HALF], [s * (HALF - 0.6), SEARCH_END], CYAN);
    edge([s * (HALF - 0.6), HALF], [s * (HALF - 0.6), WAY_IN_END], DIM);
    edge([-HALF, s * (HALF - 0.6)], [SAVED_END, s * (HALF - 0.6)], LIME);
    edge([HALF, s * (HALF - 0.6)], [FEED_END, s * (HALF - 0.6)], MAGENTA);
  }
  group.add(ring(3.2, CYAN), ring(3.4, CYAN, 0.03));
  const pad = new THREE.Group();
  pad.position.set(SPAWN.x, 0, SPAWN.z);
  pad.add(ring(1.3, "#ffb65c", 0.05), ring(1.05, "#ffb65c", 0.05));
  group.add(pad);
  // The search arm's far end, and the two arms still to come: each closed by a lit bar, saying what it will be.
  const bar = (x1: number, z1: number, x2: number, z2: number, color: string) => {
    for (const y of [0.4, 1.2, 2.0]) group.add(lineOf([[x1, y, z1], [x2, y, z2]], color, 0.9));
  };
  bar(-HALF, SEARCH_END, HALF, SEARCH_END, CYAN);
  bar(SAVED_END, -HALF, SAVED_END, HALF, LIME);
  bar(FEED_END, -HALF, FEED_END, HALF, MAGENTA);

  const sign = (lines: string[], color: string, x: number, y: number, z: number, rotationY: number, name: string) => {
    const m = card(lines, color, 900, lines.length > 1 ? 230 : 140, 64);
    m.position.set(x, y, z);
    m.rotation.y = rotationY;
    m.name = name;
    group.add(m);
    return m;
  };
  sign(["Search results"], CYAN, 0, 3.7, -3.4, 0, "cyberspace-sign-search");
  sign(["Back to your room"], DIM, 0, 3.4, WAY_BACK_AT - 0.2, Math.PI, "cyberspace-sign-back");

  // ---- The way back: a lit doorway at the end of the way in.
  const back = new THREE.Group();
  back.position.set(0, 0, WAY_BACK_AT);
  const arch: [number, number, number][] = [[-0.8, 0, 0], [-0.8, 1.8, 0]];
  for (let i = 0; i <= 24; i++) {
    const a = Math.PI - (i / 24) * Math.PI;
    arch.push([Math.cos(a) * 0.8, 1.8 + Math.sin(a) * 0.8, 0]);
  }
  arch.push([0.8, 0, 0]);
  back.add(lineOf(arch, INK));
  const backHit = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.6), new THREE.MeshBasicMaterial({ color: 0x7fb0d0, transparent: true, opacity: 0.12, side: THREE.DoubleSide }));
  backHit.position.y = 1.3;
  backHit.name = "cyberspace-way-back";
  back.add(backHit);
  group.add(back);

  // ---- The panel, at the crossing, facing the way in.
  const state = { query: "", topic: "", strangers: strangersOn(), found: 0, shown: [] as string[], took: 0, searched: 0, pool: 0, sort: "tags" as FeedSort, feed: [] as string[], feedWhy: [] as string[], saved: [] as string[], savedStretches: [] as string[], savedHint: "" };
  let typing = false;
  // On a copy that shows only its operator's listed worlds, there are no strangers' to include, and the switch says so.
  let listedOnly = deps.worlds().listedOnly;
  let status = "Type to search, or walk on: every world there is to show is this way.";
  const PW = 1024;
  const PH = 640;
  const canvas = document.createElement("canvas");
  canvas.width = PW;
  canvas.height = PH;
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  const panel = new THREE.Group();
  panel.position.set(1.6, 0, 1.2);
  panel.rotation.y = -0.35;
  const board = backed(new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.0), new THREE.MeshBasicMaterial({ map, transparent: true, fog: false })));
  board.position.y = 1.75;
  board.name = "cyberspace-panel";
  panel.add(board, lineOf([[0, 0, 0], [0, 0.75, 0]], CYAN));
  group.add(panel);
  // The parts of the panel that are pressed, as pixels of the canvas: x, y, w, h.
  const parts = {
    box: [40, 110, 944, 110],
    search: [40, 330, 280, 110],
    topic: [372, 330, 280, 110],
    clear: [704, 330, 280, 110],
    strangers: [40, 490, 944, 100],
  } as const;
  const hits: THREE.Mesh[] = [];
  const hitOf = (name: keyof typeof parts) => {
    const [x, y, w, h] = parts[name];
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry((w / PW) * 3.2, (h / PH) * 2.0), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    mesh.position.set(((x + w / 2) / PW - 0.5) * 3.2, 1.75 + (0.5 - (y + h / 2) / PH) * 2.0, 0.01);
    mesh.name = `cyberspace-${name}`;
    panel.add(mesh);
    hits.push(mesh);
    return mesh;
  };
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
    x.strokeStyle = state.strangers ? "#ffb65c" : DIM;
    x.lineWidth = 4;
    x.strokeRect(sx, sy, sw, sh);
    x.fillStyle = state.strangers ? "#ffb65c" : "#9fb4c8";
    x.font = "400 38px system-ui, sans-serif";
    x.fillText(listedOnly ? "This copy shows only worlds its operator lists" : `Include worlds from strangers: ${state.strangers ? "on" : "off"}`, sx + 24, sy + sh / 2);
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
  Object.assign(input.style, { position: "fixed", left: "0", bottom: "0", width: "1px", height: "1px", opacity: "0", fontSize: "16px", border: "0", padding: "0" });
  document.body.append(input);
  const keepKeys = (e: KeyboardEvent) => {
    e.stopPropagation();
    if (e.type !== "keydown") return;
    if (e.key === "Enter") {
      e.preventDefault();
      input.blur();
      void runSearch();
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
      await runSearch();
      return;
    }
    input.value = state.query;
    input.focus({ preventScroll: true });
  };

  // ---- The search arm: a fixed stretch of the first page of what was found.
  let shown: D[] = [];
  const arm = new THREE.Group();
  group.add(arm);
  let found: Searched[] = [];
  const checked = new Set<string>();
  const stand = async () => {
    deps.dropDoors(shown);
    for (const d of shown) arm.remove(d.group);
    shown = [];
    const page = await pagesOf(found).next(null);
    page.doors.forEach((s, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const z = -(FIRST + Math.floor(i / 2) * GAP);
      const door = deps.makeDoor(s.entry, s.why, deps.isSaved(s.entry.id), { parent: arm, x: side * HALF, z, rotationY: side < 0 ? Math.PI / 2 : -Math.PI / 2 });
      shown.push(door);
      // A stranger's picture is held until they ask: only their own lists' and follows' doors show one.
      if (!s.stranger) deps.showPicture(door);
    });
    state.shown = shown.map((d) => d.entry.world.title);
  };
  const runSearch = async () => {
    const { known, strangers, listedOnly: only } = deps.worlds();
    listedOnly = only;
    state.pool = known.length + strangers.length;
    const t0 = performance.now();
    found = search({ query: state.query, topic: state.topic, known, strangers, includeStrangers: state.strangers && !listedOnly });
    state.took = performance.now() - t0;
    state.searched++;
    state.found = found.length;
    const more = found.length - Math.min(found.length, PAGE_DOORS);
    status =
      found.length === 0
        ? state.query || state.topic
          ? `Nothing found${state.strangers || listedOnly ? "" : " among your own. Strangers' worlds are off"}.`
          : "No worlds to show yet."
        : `${found.length} found. Walk on: they are beyond this panel${more ? `, the first ${PAGE_DOORS}` : ""}.`;
    draw();
    // What was found is said on the panel, and only there.
    await stand();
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
  feedBoard.position.set(FIRST - 1.6, 0, 0);
  feedBoard.rotation.y = -Math.PI / 2;
  const FBW = 3.6;
  const FBH = FBW * (FH / FW);
  const feedFace = backed(new THREE.Mesh(new THREE.PlaneGeometry(FBW, FBH), new THREE.MeshBasicMaterial({ map: feedMap, transparent: true, fog: false })));
  feedFace.position.y = 3.0;
  feedFace.name = "cyberspace-feed-board";
  feedBoard.add(feedFace);
  group.add(feedBoard);
  const sortAt = (i: number): [number, number, number, number] => [40 + i * 322, 200, 300, 150];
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
    x.font = "600 64px system-ui, sans-serif";
    x.fillText("Feed", 44, 70);
    x.font = "400 34px system-ui, sans-serif";
    x.fillStyle = "#f0c8ee";
    x.fillText("Sorted by", 210, 74);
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
    feedMap.needsUpdate = true;
  };
  let fed: D[] = [];
  const feedArm = new THREE.Group();
  group.add(feedArm);
  let feedRun = 0;
  const standFeed = async () => {
    const run = ++feedRun;
    const ranked = await deps.feed(state.sort);
    if (run !== feedRun) return;
    deps.dropDoors(fed);
    for (const d of fed) feedArm.remove(d.group);
    fed = [];
    const page = await pagesOf(ranked).next(null);
    page.doors.forEach((r, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const x = FIRST + Math.floor(i / 2) * GAP;
      const door = deps.makeDoor(r.entry, r.why, deps.isSaved(r.entry.id), { parent: feedArm, x, z: side * HALF, rotationY: side < 0 ? 0 : Math.PI });
      fed.push(door);
      deps.showPicture(door);
    });
    state.feed = fed.map((d) => d.entry.world.title);
    state.feedWhy = fed.map((d) => d.why);
  };
  const sortHits = FEED_SORTS.map((d, i) => {
    const [bx, by, bw, bh] = sortAt(i);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry((bw / FW) * FBW, (bh / FH) * FBH), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    mesh.position.set(((bx + bw / 2) / FW - 0.5) * FBW, 3.0 + (0.5 - (by + bh / 2) / FH) * FBH, 0.01);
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

  // ---- The Saved Doors arm: their own, in their own order, then the lists they follow; each stretch named over its
  // first door. A guest's are what this device holds; with none, the curator's list, and how to save one.
  const SW = 1024;
  const SH = 300;
  const savedCanvas = document.createElement("canvas");
  savedCanvas.width = SW;
  savedCanvas.height = SH;
  const savedMap = new THREE.CanvasTexture(savedCanvas);
  savedMap.colorSpace = THREE.SRGBColorSpace;
  const savedBoard = backed(new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6 * (SH / SW)), new THREE.MeshBasicMaterial({ map: savedMap, transparent: true, fog: false })));
  savedBoard.position.set(-(FIRST - 1.6), 3.0, 0);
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
    x.font = "600 64px system-ui, sans-serif";
    x.fillText("Saved Doors", 44, 80);
    x.font = "400 34px system-ui, sans-serif";
    x.fillStyle = "#c8f0d2";
    const words = hint || "Your saved places, then the lists you follow";
    x.fillText(words.length > 54 ? `${words.slice(0, 53)}…` : words, 44, 170);
    x.fillText("Kept on this device", 44, 230);
    savedMap.needsUpdate = true;
  };
  let kept: D[] = [];
  const savedArm = new THREE.Group();
  group.add(savedArm);
  /** The stretches' names: made afresh each time the arm is laid out, and put away with it. */
  const clearLabels = () => {
    for (const label of [...savedArm.children]) {
      savedArm.remove(label);
      label.traverse((o) => {
        const m = (o as THREE.Mesh).material as THREE.MeshBasicMaterial;
        m.map?.dispose();
        m.dispose();
      });
      (label as THREE.Mesh).geometry.dispose();
    }
  };
  const standSaved = async () => {
    deps.dropDoors(kept);
    kept = [];
    clearLabels();
    const { stretches, hint } = deps.saved();
    drawSaved(hint);
    const rows = stretches.flatMap((st) => st.entries.map((entry, i) => ({ entry, stretch: i === 0 ? st.title : "" })));
    const page = await pagesOf(rows).next(null);
    const named: string[] = [];
    page.doors.forEach((r, i) => {
      const side = i % 2 === 0 ? -1 : 1;
      const x = -(FIRST + Math.floor(i / 2) * GAP);
      const door = deps.makeDoor(r.entry, "", deps.isSaved(r.entry.id), { parent: savedArm, x, z: side * HALF, rotationY: side < 0 ? 0 : Math.PI });
      kept.push(door);
      deps.showPicture(door);
      if (r.stretch) {
        // The stretch's name, over its first door.
        const label = card([r.stretch], LIME, 900, 120, 56);
        label.scale.setScalar(0.55);
        label.position.set(x, 4.15, side * (HALF - 0.05));
        label.rotation.y = side < 0 ? 0 : Math.PI;
        savedArm.add(label);
        named.push(r.stretch);
      }
    });
    state.saved = kept.map((d) => d.entry.world.title);
    state.savedStretches = named;
    state.savedHint = hint;
  };

  const tags = () => commonTopics([...deps.worlds().known, ...(state.strangers ? deps.worlds().strangers : [])].map((e) => e.world), 8);

  const clickables: { mesh: THREE.Mesh; say: string; act(): void }[] = [
    { mesh: hitOf("box"), say: "Type what to search for", act: () => void type() },
    { mesh: hitOf("search"), say: "Search", act: () => void runSearch() },
    {
      mesh: hitOf("topic"),
      say: "Only worlds with a hashtag: press again for the next",
      act: () => {
        const list = tags();
        const at = list.indexOf(state.topic);
        state.topic = at + 1 < list.length ? list[at + 1]! : "";
        void runSearch();
      },
    },
    {
      mesh: hitOf("clear"),
      say: "Clear the search",
      act: () => {
        state.query = "";
        state.topic = "";
        input.value = "";
        void runSearch();
      },
    },
    {
      mesh: hitOf("strangers"),
      say: "Include worlds from strangers, or leave them out",
      act: () => {
        if (listedOnly) return deps.say("This copy of BitPortal shows only the worlds its operator lists.\nThere are no strangers' worlds to include here.");
        state.strangers = !state.strangers;
        setStrangers(state.strangers);
        deps.say(state.strangers ? "Worlds from strangers are included. Their sites are asked whether they vouch for them only as you walk near." : "Worlds from strangers are left out.");
        void runSearch();
      },
    },
    { mesh: backHit, say: "Back to your room", act: () => deps.leave() },
    ...sortHits,
  ];
  // The panel's parts are pressed as the room's own things are, and stay so while the room's walls are laid out again.
  for (const c of clickables) deps.addClickable(c);
  /** The room laid its doors out again, which takes these off its list: stand them up again. */
  const reattach = () => {
    void stand();
    void standFeed();
    void standSaved();
  };

  draw();
  drawFeed();
  void runSearch();
  void standFeed();
  void standSaved();

  // ---- Where a visitor may stand: the two corridors and the crossing.
  const local = new THREE.Vector3();
  const rects = (pad: number): [number, number, number, number][] => [
    // x from, x to, z from, z to: the search arm with the crossing, the way in, and the two arms still to come.
    [-HALF - pad, HALF + pad, SEARCH_END, HALF + pad],
    [-HALF - pad, HALF + pad, -HALF - pad, WAY_IN_END],
    [SAVED_END, FEED_END, -HALF - pad, HALF + pad],
  ];
  const within = (x: number, z: number, pad: number) => {
    const lx = x - ORIGIN.x;
    const lz = z - ORIGIN.z;
    return rects(pad).some(([x0, x1, z0, z1]) => lx >= x0 && lx <= x1 && lz >= z0 && lz <= z1);
  };
  return {
    group,
    spawn: { x: ORIGIN.x + SPAWN.x, z: ORIGIN.z + SPAWN.z, facing: 0 },
    canStand: (x, z) => within(x, z, INTO),
    inside: (x, z) => {
      if (within(x, z, -0.6)) return [x, z];
      let best: [number, number] = [ORIGIN.x + SPAWN.x, ORIGIN.z + SPAWN.z];
      let far = Infinity;
      for (const [x0, x1, z0, z1] of rects(-0.6)) {
        const cx = ORIGIN.x + THREE.MathUtils.clamp(x - ORIGIN.x, x0, x1);
        const cz = ORIGIN.z + THREE.MathUtils.clamp(z - ORIGIN.z, z0, z1);
        const d = Math.hypot(cx - x, cz - z);
        if (d < far) {
          far = d;
          best = [cx, cz];
        }
      }
      return best;
    },
    update: (eye) => {
      // A stranger's door, near: its site is asked whether it vouches for it, once, and the answer kept a day.
      for (const d of shown) {
        if (checked.has(d.entry.id) || !found.find((s) => s.entry.id === d.entry.id)?.stranger) continue;
        d.group.getWorldPosition(local);
        if (Math.hypot(local.x - eye.x, local.z - eye.z) > VOUCH_NEAR) continue;
        checked.add(d.entry.id);
        void deps.vouch(d).then((ok) => {
          d.why = ok ? "From someone you don't follow. Its site vouches for it" : "From someone you don't follow. Its site doesn't vouch for it";
        });
      }
      // Walked into the way back: back to the room.
      back.worldToLocal(local.copy(eye));
      if (Math.abs(local.x) < 0.65 && Math.abs(local.z) < 0.25) deps.leave();
    },
    reattach,
    state,
    search: runSearch,
    refreshFeed: standFeed,
    dispose: () => {
      // The doors are the room's: taken away by the room, before anything of this place is put away.
      deps.dropDoors([...shown, ...fed, ...kept]);
      for (const d of shown) arm.remove(d.group);
      for (const d of fed) feedArm.remove(d.group);
      clearLabels();
      shown = [];
      fed = [];
      kept = [];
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
