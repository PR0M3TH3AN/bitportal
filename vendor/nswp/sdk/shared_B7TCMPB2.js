import {
  CHEST_DOTS,
  DOCENT_STANDING_EYES,
  DOOR_GLOW_FADE_S,
  DOOR_GLOW_STRENGTH,
  DOOR_SPACING,
  EYE_DOTS,
  MAIN_DOOR_HEIGHT,
  MAIN_DOOR_HYPERSPACE,
  MAIN_DOOR_NEON,
  MAIN_DOOR_SIGN_HEIGHT,
  MAIN_DOOR_SPRING,
  MeshBuilder,
  PORTAL_HEIGHT,
  PORTAL_SIGN_HEIGHT,
  PORTAL_SPRING,
  PORTAL_WIDTH,
  SKY_GLSL,
  addArchFrame,
  addBench,
  addLamp,
  addMainDoorFrame,
  addPictureFrame,
  addPlant,
  addPlinth,
  addTable,
  addWall,
  createAlloy,
  createDocent,
  docentFile,
  docentFileNow,
  docentPlan,
  docentStance,
  emojiDots,
  holdInHand,
  howHeld,
  inPalette,
  isDocent,
  metalTone,
  mirroredGrip,
  mouldingPaint,
  mouldingProfile,
  palmOnGrip,
  shareSkeletons,
  watchDocentView
} from "./shared_7FBMTXAF.js";
import {
  CROSSING_SIGN,
  HYPERSPACE,
  KEY_SHEET,
  SAID_LINE,
  SAID_MORE,
  addCommentRows,
  askWorldSigner,
  barPresses,
  boxAt,
  caretAt,
  chatAt,
  chatPresses,
  chatSides,
  createInFront,
  createKeyboard,
  createMenuDrawing,
  createRoomMic,
  createSaidLine,
  crossingGround,
  drawBar,
  drawChat,
  drawCrossingSign,
  drawSheet,
  fieldPart,
  headsetBar,
  heldFront,
  hyperspaceClock,
  hyperspaceField,
  keyRound,
  kindLaid,
  kitBoard,
  kitBoardsNow,
  kitFront,
  layChat,
  noteHit,
  offerHeadset,
  paintOn,
  pauseForStars,
  prefersReducedMotion,
  reloadAfresh,
  runningBuild,
  sayInputSources,
  sessionInit,
  setKeyLookOfPage,
  setSpeakRoomOfPage,
  sheetPlaces,
  sheetPresses,
  sliderTrack,
  starsHeld,
  takeArrival,
  watchFresh,
  whenSessionGranted,
  wrapWhole
} from "./shared_AFFTB5NO.js";
import {
  OFFER_ICONS,
  addDoorControls,
  corners,
  gauge,
  pigments
} from "./shared_2Q5Z4H36.js";
import {
  programsRunning
} from "./shared_OM4KGI65.js";
import {
  CLIENT_LOG_LINES,
  LEVEL_WORDS,
  MUSIC_DUCK,
  MUSIC_RANGE,
  OTHERS_STEPS,
  STRIDE,
  checkedParts,
  clientLogShown,
  drawnAtOwnSize,
  fileStore,
  keepElsewhere,
  keepSize,
  keepsElsewhere,
  keptSize,
  levelStep,
  musicFade,
  musicToHear,
  newestLines,
  nextLevel,
  onOwnSizeChange,
  saveFile,
  setKeptElsewhere,
  sizeSwitch,
  stepsHeard
} from "./shared_MOI5PR25.js";
import {
  DebugLog
} from "./shared_FYINY5NL.js";
import {
  MARK,
  paintMark,
  readersOf
} from "./shared_4HNWKOUD.js";
import {
  tabLent
} from "./shared_MTJTBMD6.js";
import {
  RUN,
  addDeskControls,
  arrivesUnseen,
  briskPress,
  chatSwitch,
  dotsBetween,
  hasMouse,
  mayAskHowTheyMove,
  modelsSwitch,
  onModelsChange,
  picturesSwitch,
  repliesUp,
  setAimScale,
  showsModels,
  takingMouse,
  tellReplies,
  unseenSwitch,
  watchFov
} from "./shared_UV6MAILZ.js";
import {
  createHeldButton,
  headsetBrowser
} from "./shared_AU6HJ4RZ.js";
import {
  addViewCover,
  keepAboveBars,
  viewCovers
} from "./shared_5WQJYRBA.js";
import {
  ITEM_BUDGET,
  NOT_SOLD_HERE,
  addBagControls,
  createCancelled,
  createItemStore,
  createPaidShown,
  createSelling,
  mayHold,
  mayWear,
  scriptAllowed,
  showsItems
} from "./shared_CM4YYME3.js";
import {
  SIGN_IN_WISH_MS,
  accountAction,
  addFollowingControls,
  addSavesControls,
  byName,
  figureAction,
  filesAction,
  guestHere,
  hereAs,
  hostVrAside,
  identityAction,
  identityHost,
  identityKey,
  identitySection,
  justCarriedOut,
  keepGuestAction,
  libraryAction,
  onHereAs,
  onPageRules,
  onSignerKey,
  otherSignInAction,
  outOfVr,
  pageRules,
  paymentIsOpen,
  refusedForNow,
  refusedWords,
  rowHere,
  signInFirst,
  signInHere,
  signInStarts,
  signerAction,
  signerKeyNow,
  signerNamed,
  signingIn,
  switchAccountAction,
  unansweredWords,
  vrHas,
  vrOrAside,
  vrWayActions,
  vrWaySection,
  walletAction,
  whenScreenGone,
  windowsShownInVr,
  wishOnceSignedIn,
  worldPeople,
  worldSigner
} from "./shared_GTUV7KI5.js";
import {
  markComingBack,
  stayedAfterAll,
  wasRefreshed
} from "./shared_CJDMDG76.js";
import {
  CHECKING_PAID,
  FEED_LIMITS,
  ICONS,
  KIT_QUESTION_TABS,
  MEAN_REACH,
  NOT_PAID,
  PAY_UNHEARD,
  SHEET_LOOK,
  VALUE_EVERY_MS,
  VALUE_MEMBERS,
  VR_ASKS_TAB,
  ago,
  archSwaps,
  arrival,
  askOwn,
  askSoon,
  askWell,
  askedName,
  clientBelieved,
  closedWord,
  devicesOut,
  fetchAtByHash,
  fetchByHashSaying,
  fileFaultLine,
  foundRelays,
  learnFrom,
  loadPicture,
  loadPictureDots,
  mayFetchUnasked,
  noteWorld,
  onChatChange,
  onFileHostsChange,
  onPicturesChange,
  ownHostsOnly,
  paymentClosed,
  plainPress,
  portal,
  prepareRoom,
  relayBackup,
  relaysOf,
  resolveTheme,
  rgb,
  sayWhole,
  sendWell,
  setOwnHostsOnly,
  showsChat,
  showsPictures,
  stayedLine,
  takeNotes,
  tipEnded,
  valueJson,
  valueName,
  valueWord,
  wrapWords
} from "./shared_RNP6YJ24.js";
import {
  arrivedSettings,
  askClientForLog,
  askClientForMic,
  clientRoomWord,
  clientSpokeMenu,
  currentForm,
  fullscreenAction,
  making,
  mayShareScreen,
  micLentHere,
  onClientLogClear,
  reportSettings,
  savesWait,
  sayToClient,
  screenNotHere,
  sent
} from "./shared_KC445JCP.js";

// packages/sdk/src/home.ts
import * as THREE46 from "three";
import { categoryWords, itemsWords, checkDestination, checkPictureBytes, encodeNaddr, LAYOUT_LIMITS, portalTarget, WORLD_KIND as WORLD_KIND2 } from "@nswp/core";

// packages/sdk/src/environment.ts
import * as THREE from "three";
var GROUND = 263947;
function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = s + 1831565813 >>> 0;
    let x = Math.imul(s ^ s >>> 15, 1 | s);
    x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x;
    return ((x ^ x >>> 14) >>> 0) / 4294967296;
  };
}
var NOISE_GLSL = `
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float hash3(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float noise(vec2 p){
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float noise3(vec3 p){
  vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash3(i), hash3(i + vec3(1.0, 0.0, 0.0)), f.x), mix(hash3(i + vec3(0.0, 1.0, 0.0)), hash3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0.0, 0.0, 1.0)), hash3(i + vec3(1.0, 0.0, 1.0)), f.x), mix(hash3(i + vec3(0.0, 1.0, 1.0)), hash3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
    f.z);
}`;
function planSky(seed, ask = {}) {
  const rand = seeded(seed * 31 + 5);
  const side = ask.turn !== void 0 ? ask.turn < 0 ? -1 : 1 : rand() > 0.5 ? 1 : -1;
  const az = ask.turn !== void 0 ? THREE.MathUtils.degToRad(ask.turn) : side * THREE.MathUtils.degToRad(30 + rand() * 22);
  const el = THREE.MathUtils.degToRad(ask.height ?? 19 + rand() * 4);
  const planet = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
  const right = new THREE.Vector3(0, 1, 0).cross(planet).normalize().negate();
  const up = planet.clone().cross(right).normalize().negate();
  const lean = rand() * Math.PI * 2;
  const band = new THREE.Vector3(Math.cos(lean) * 0.75, 0.62, Math.sin(lean) * 0.75).normalize();
  return { planet, right, up, size: (0.12 + rand() * 0.03) * (ask.size ?? 1), side, band };
}
var SKY_ORDER = 9999;
function createSky(glow, ground, seed, plan) {
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(1, 48, 24),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uAccent: { value: glow },
        uGround: { value: ground },
        uTime: { value: 0 },
        uSeed: { value: seed % 100 },
        uPlanet: { value: plan.planet },
        uRight: { value: plan.right },
        uUp: { value: plan.up },
        uSize: { value: plan.size },
        // Where its light comes from, in its own directions (across, up, towards the eye): below and behind, so only an edge is lit.
        uLight: { value: new THREE.Vector3(0.62 * plan.side, -0.5, -0.6).normalize() },
        // The pole its rings turn about, tipped towards the eye so they open into an ellipse.
        uRing: { value: new THREE.Vector3(0.3 * plan.side, 0.88, 0.37).normalize() },
        uBand: { value: plan.band }
      },
      // The dome is drawn round the eye wherever it is, so the sky never comes closer: at the far plane (z = w), where it
      // passes the depth test only where nothing nearer was drawn.
      vertexShader: "varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",
      fragmentShader: `uniform vec3 uAccent; uniform vec3 uGround; uniform float uTime; uniform float uSeed;
        uniform vec3 uPlanet; uniform vec3 uRight; uniform vec3 uUp; uniform float uSize; uniform vec3 uLight; uniform vec3 uRing; uniform vec3 uBand;
        varying vec3 vDir;
        ${SKY_GLSL}
        ${NOISE_GLSL}
        // One layer of stars: a lattice of cells, a few of which hold a star somewhere inside.
        vec3 stars(vec3 d, float scale, float share, float size){
          vec3 p = d * scale;
          vec3 id = floor(p);
          float pick = hash3(id);
          if (pick < 1.0 - share) return vec3(0.0);
          vec3 where = vec3(hash3(id + 1.7), hash3(id + 5.3), hash3(id + 9.1)) - 0.5;
          float dist = length(fract(p) - 0.5 - where * 0.55);
          float bright = fract(pick * 91.7);
          bright = 0.15 + 0.85 * bright * bright * bright;
          float twinkle = 0.75 + 0.25 * sin(uTime * (0.5 + bright * 2.0) + pick * 90.0);
          vec3 tint = mix(vec3(0.78, 0.86, 1.0), mix(uAccent, vec3(1.0), 0.35), step(0.6, fract(pick * 37.3)));
          return tint * smoothstep(size, 0.0, dist) * bright * twinkle;
        }
        void main(){
          vec3 d = normalize(vDir);
          float h = d.y;
          vec3 c = skyGlow(d, uAccent, uGround);
          float above = smoothstep(-0.01, 0.1, h);

          // The band of far stars: a faint cloud along one great circle, and more stars where it runs.
          float off = dot(d, uBand);
          float band = exp(-off * off * 16.0);
          float cloud = 0.0;
          if (band > 0.03) {
            cloud = noise3(d * 3.1 + uSeed) * 0.55 + noise3(d * 7.7 + uSeed) * 0.3 + noise3(d * 17.0) * 0.15;
            cloud = smoothstep(0.3, 0.8, cloud) * band;
            c += mix(uAccent, uAccent.brg, 0.5 * noise3(d * 2.0 - uSeed)) * cloud * 0.055 * above;
          }
          vec3 sky = stars(d, 95.0, 0.010 + 0.02 * band, 0.2) * 0.8 + stars(d, 44.0, 0.006, 0.13) * 1.5 + stars(d, 210.0, 0.012 + 0.03 * cloud, 0.3) * 0.3;
          c += sky * above;

          // The ringed world. Across its face: x and y from -1 to 1, as on a disc.
          if (dot(d, uPlanet) > 0.0) {
            vec2 q = vec2(dot(d, uRight), dot(d, uUp)) / uSize;
            float r2 = dot(q, q);
            float haze = smoothstep(0.02, 0.16, h); // it sinks into the horizon's light
            if (r2 < 9.0) {
              // Light spilling past the lit edge.
              float r = sqrt(r2);
              vec3 rim = vec3(q / max(r, 0.001), 0.0);
              float day = smoothstep(-0.1, 0.5, dot(rim, uLight));
              c += uAccent * exp(-max(r - 1.0, 0.0) * 7.0) * (0.02 + 0.3 * day) * haze * step(1.0, r2);
              if (r2 < 1.0) {
                vec3 n = vec3(q, sqrt(1.0 - r2));
                float lit = smoothstep(-0.02, 0.3, dot(n, uLight));
                // Its own grid: lines of longitude that turn with it, lines of latitude that don't.
                vec2 g = vec2(atan(n.x, n.z) + uTime * 0.006, asin(clamp(n.y, -1.0, 1.0))) * (12.0 / 3.14159265);
                vec2 gw = fwidth(g);
                vec2 gl = abs(fract(g - 0.5) - 0.5) / max(gw, vec2(0.0001));
                float line = (1.0 - min(min(gl.x, gl.y), 1.0)) * smoothstep(0.5, 0.15, max(gw.x, gw.y));
                // Lights on the night side, gathered where its cities would be.
                vec2 cell = floor(g * 5.0);
                float town = step(0.72, hash(cell)) * smoothstep(0.42, 0.62, noise(g * 0.8 + uSeed));
                float lamp = town * smoothstep(0.32, 0.1, length(fract(g * 5.0) - 0.5)) * (0.6 + 0.4 * sin(uTime * 0.7 + hash(cell) * 40.0));
                vec3 world = uGround * 0.22;
                world += uAccent * (line * 0.05 + lamp * 0.3) * (1.0 - lit);
                world = mix(world, uAccent * 0.42 + uGround, lit * 0.85);
                world += mix(uAccent, vec3(1.0), 0.35) * line * lit * 0.32;
                world += uAccent * pow(r2, 7.0) * (0.05 + 0.5 * lit);
                float edge = smoothstep(1.0, 1.0 - fwidth(r2) * 1.5, r2);
                c = mix(c, mix(c, world, haze), edge);
              }
              // The rings: where this line of sight meets their plane.
              float z = -(q.x * uRing.x + q.y * uRing.y) / uRing.z;
              if (r2 > 1.0 || z > 0.0) {
                vec3 P = vec3(q, z);
                float rho = length(P);
                float inside = smoothstep(1.42, 1.5, rho) * smoothstep(2.32, 2.24, rho);
                if (inside > 0.0) {
                  float k = rho * 26.0;
                  float lane = mix(hash(vec2(floor(k), 3.0 + uSeed)), hash(vec2(floor(k) + 1.0, 3.0 + uSeed)), smoothstep(0.35, 0.65, fract(k)));
                  float shade = mix(lane * lane, 0.3, smoothstep(0.3, 1.0, fwidth(k)));
                  shade *= 1.0 - 0.85 * smoothstep(0.06, 0.0, abs(rho - 1.93)); // a gap
                  float behind = dot(P, uLight);
                  float shadow = behind < 0.0 && length(P - uLight * behind) < 1.0 ? 0.1 : 1.0;
                  c += mix(uAccent, vec3(1.0), 0.2) * shade * inside * shadow * 0.24 * haze;
                }
              }
            }
          }

          // A grain finer than a screen can band.
          c += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.0015;
          gl_FragColor = vec4(max(c, 0.0), 1.0);
          #include <colorspace_fragment>
        }`
    })
  );
  sky.frustumCulled = false;
  sky.renderOrder = SKY_ORDER;
  sky.userData.nswpFar = true;
  return sky;
}
function createConstellations(glow, seed, plan) {
  const rand = seeded(seed * 17 + 3);
  const lines = [];
  const lineData = [];
  const nodes = [];
  const nodeData = [];
  const FIGURES = 7;
  for (let f = 0; f < FIGURES; f++) {
    let start = new THREE.Vector3();
    for (let tries = 0; tries < 30; tries++) {
      const az = rand() * Math.PI * 2;
      const el = THREE.MathUtils.degToRad(24 + rand() * 46);
      start.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
      if (start.dot(plan.planet) < 0.72) break;
    }
    const phase = f / FIGURES + rand() * 0.05;
    const stars = [start];
    const far = [0];
    const count = 5 + Math.floor(rand() * 4);
    for (let i = 1; i < count; i++) {
      const from = rand() < 0.7 ? stars.length - 1 : Math.floor(rand() * stars.length);
      const step = new THREE.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5).normalize().multiplyScalar(0.07 + rand() * 0.09);
      const next = stars[from].clone().add(step).normalize();
      if (next.y < 0.3) next.setY(0.3).normalize();
      const along = far[from] + stars[from].distanceTo(next) * 10;
      lines.push(...stars[from].toArray(), ...next.toArray());
      lineData.push(far[from], phase, along, phase);
      stars.push(next);
      far.push(along);
    }
    for (const s of stars) {
      nodes.push(...s.toArray());
      nodeData.push(0.5 + rand() * 0.5, phase);
    }
  }
  const SHOW = "float show(float phase, float t){ return smoothstep(0.1, 0.75, sin(t * 0.045 + phase * 6.2831) * 0.5 + 0.5); }";
  const VERT = "vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww;";
  const common = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false };
  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(lines, 3));
  lineGeometry.setAttribute("data", new THREE.Float32BufferAttribute(lineData, 2));
  const lineMaterial = new THREE.ShaderMaterial({
    ...common,
    uniforms: { uAccent: { value: glow }, uTime: { value: 0 } },
    vertexShader: `attribute vec2 data; varying vec2 vData; varying float vUp; void main(){ vData = data; vUp = position.y; ${VERT} }`,
    fragmentShader: `uniform vec3 uAccent; uniform float uTime; varying vec2 vData; varying float vUp; ${SHOW}
      void main(){
        float on = show(vData.y, uTime) * smoothstep(0.2, 0.45, vUp);
        float run = smoothstep(0.92, 1.0, fract(vData.x * 0.28 - uTime * 0.11 + vData.y * 3.0));
        gl_FragColor = vec4(mix(uAccent, vec3(1.0), 0.25 + 0.5 * run), (0.2 + 0.8 * run) * on);
        #include <colorspace_fragment>
      }`
  });
  const nodeGeometry = new THREE.BufferGeometry();
  nodeGeometry.setAttribute("position", new THREE.Float32BufferAttribute(nodes, 3));
  nodeGeometry.setAttribute("data", new THREE.Float32BufferAttribute(nodeData, 2));
  const nodeMaterial = new THREE.ShaderMaterial({
    ...common,
    uniforms: { uAccent: { value: glow }, uTime: { value: 0 }, uPixels: { value: 1 } },
    vertexShader: `attribute vec2 data; uniform float uPixels; varying vec2 vData; varying float vUp; void main(){ vData = data; vUp = position.y; ${VERT} gl_PointSize = (5.0 + 5.0 * data.x) * uPixels; }`,
    fragmentShader: `uniform vec3 uAccent; uniform float uTime; varying vec2 vData; varying float vUp; ${SHOW}
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float on = show(vData.y, uTime) * smoothstep(0.2, 0.45, vUp);
        float a = smoothstep(0.16, 0.06, d) + smoothstep(0.5, 0.1, d) * 0.22;
        gl_FragColor = vec4(mix(uAccent, vec3(1.0), 0.5), a * on * (0.55 + 0.45 * vData.x));
        #include <colorspace_fragment>
      }`
  });
  const group = new THREE.Group();
  const drawn5 = [new THREE.LineSegments(lineGeometry, lineMaterial), new THREE.Points(nodeGeometry, nodeMaterial)];
  for (const o of drawn5) {
    o.frustumCulled = false;
    o.renderOrder = -9;
    o.onBeforeRender = (renderer) => {
      nodeMaterial.uniforms.uPixels.value = renderer.getPixelRatio();
    };
  }
  group.add(...drawn5);
  return group;
}
function createGround(glow, ground) {
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(900, 900),
    new THREE.ShaderMaterial({
      uniforms: { uAccent: { value: glow }, uGround: { value: ground }, uTime: { value: 0 } },
      vertexShader: "varying vec3 vWorld; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
      fragmentShader: `uniform vec3 uAccent; uniform vec3 uGround; uniform float uTime; varying vec3 vWorld;
        ${SKY_GLSL}
        ${NOISE_GLSL}
        // A line every \`size\` metres, one pixel sharp at any distance: x across, y along.
        vec2 rule(vec2 p, float size){
          vec2 q = p / size;
          vec2 g = abs(fract(q - 0.5) - 0.5) / fwidth(q);
          return 1.0 - min(g, 1.0);
        }
        void main(){
          vec2 p = vWorld.xz;
          vec3 V = normalize(cameraPosition - vWorld);
          float far = length(p - cameraPosition.xz);
          vec2 fine = rule(p, 1.0) * exp(-far * 0.085);
          vec2 wide = rule(p, 8.0) * exp(-far * 0.02);
          // Each eight-metre plate is its own piece of ground: a shade apart from its neighbours.
          vec2 plate = floor(p / 8.0);
          vec3 c = uGround * (0.86 + 0.28 * hash(plate)) ;
          // The sky in the floor, as on polished stone: nothing straight down, a lot at a glancing angle.
          float glance = pow(1.0 - max(V.y, 0.0), 5.0);
          c += skyGlow(reflect(-V, vec3(0.0, 1.0, 0.0)), uAccent, uGround) * glance * 0.55;
          // Light running along the main lines, each at its own pace and in its own direction.
          float lineX = floor(p.y / 8.0 + 0.5);
          float lineZ = floor(p.x / 8.0 + 0.5);
          float boltX = smoothstep(0.972, 1.0, fract(p.x * 0.011 * (hash(vec2(lineX, 3.0)) > 0.5 ? 1.0 : -1.0) - uTime * (0.05 + 0.07 * hash(vec2(lineX, 9.0))) + hash(vec2(lineX, 1.0))));
          float boltZ = smoothstep(0.972, 1.0, fract(p.y * 0.011 * (hash(vec2(lineZ, 5.0)) > 0.5 ? 1.0 : -1.0) - uTime * (0.05 + 0.07 * hash(vec2(lineZ, 7.0))) + hash(vec2(lineZ, 2.0))));
          float bolts = wide.y * boltX + wide.x * boltZ;
          // A slow ring of light that travels out across the floor.
          float ring = smoothstep(2.6, 0.0, abs(far - mod(uTime * 5.0, 110.0))) * exp(-far * 0.028);
          float light = max(fine.x, fine.y) * 0.26 + max(wide.x, wide.y) * 0.8 + ring * (0.1 + max(fine.x, fine.y) * 0.5);
          c = mix(c, uAccent, clamp(light, 0.0, 1.0));
          c += mix(uAccent, vec3(1.0), 0.6) * bolts * 1.4;
          // A stud where the main lines cross.
          vec2 cross8 = abs(fract(p / 8.0 + 0.5) - 0.5) * 8.0;
          c += uAccent * smoothstep(0.16, 0.1, max(cross8.x, cross8.y)) * exp(-far * 0.03) * 0.8;
          c = mix(c, uAccent, 0.07 * smoothstep(40.0, 300.0, far));
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`
    })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.renderOrder = -2;
  return floor;
}
function skylineShapes() {
  const dark = { bevel: 0.02 };
  const windows = (b, y0, y1, half, rows, glow = 0.26) => {
    for (let r = 0; r < rows; r++) {
      const y = y0 + (r + 0.5) / rows * (y1 - y0);
      const w = 0.35 * ((y1 - y0) / rows);
      b.line([-half * 0.82, y, half + 1e-3], [half * 0.82, y, half + 1e-3], w, [0, 0, 1], { glow, flow: r });
      b.line([half + 1e-3, y, half * 0.82], [half + 1e-3, y, -half * 0.82], w, [1, 0, 0], { glow, flow: r + 0.5 });
      b.line([half * 0.82, y, -half - 1e-3], [-half * 0.82, y, -half - 1e-3], w, [0, 0, -1], { glow, flow: r + 1 });
      b.line([-half - 1e-3, y, -half * 0.82], [-half - 1e-3, y, half * 0.82], w, [-1, 0, 0], { glow, flow: r + 1.5 });
    }
  };
  const seams = (b, y0, y1, half, width = 0.02) => {
    for (const [ox, oz] of [[1, 1], [-1, 1], [1, -1], [-1, -1]])
      b.line([ox * (half + 4e-3), y0, oz * (half + 4e-3)], [ox * (half + 4e-3), y1, oz * (half + 4e-3)], width, [ox, 0, oz], { glow: 0.9 });
  };
  const spire = new MeshBuilder().at();
  const tiers = [[0.5, 0, 0.36], [0.39, 0.37, 0.62], [0.27, 0.63, 0.8], [0.14, 0.81, 0.9]];
  for (const [half, y0, y1] of tiers) {
    spire.box([half * 2, y1 - y0, half * 2], [0, (y0 + y1) / 2, 0], dark);
    spire.box([half * 2 + 0.03, 8e-3, half * 2 + 0.03], [0, y1 - 4e-3, 0], { glow: 0.6 });
    windows(spire, y0 + 0.02, y1 - 0.03, half, Math.max(2, Math.round((y1 - y0) * 22)));
    seams(spire, y0, y1, half);
  }
  spire.lathe([[0.03, 0.9], [0.012, 0.985]], [0, 0, 0], 4, () => ({ shade: 1.4 }));
  spire.box([0.04, 0.012, 0.04], [0, 0.992, 0], { glow: 1 });
  const blade = new MeshBuilder().at();
  const [bx, bz, lo, hi] = [0.2, 0.46, 0.8, 1];
  blade.quad([-bx, 0, bz], [bx, 0, bz], [bx, lo, bz], [-bx, lo, bz], {}, [0, 0, 1]);
  blade.quad([-bx, 0, -bz], [bx, 0, -bz], [bx, hi, -bz], [-bx, hi, -bz], {}, [0, 0, -1]);
  for (const sx of [-1, 1]) blade.quad([sx * bx, 0, -bz], [sx * bx, 0, bz], [sx * bx, lo, bz], [sx * bx, hi, -bz], { shade: 1.15 }, [sx, 0, 0]);
  blade.quad([-bx, lo, bz], [bx, lo, bz], [bx, hi, -bz], [-bx, hi, -bz], { glow: 0.5 }, [0, 1, 0.3]);
  for (const sx of [-1, 1]) {
    for (const z of [-0.3, -0.1, 0.1, 0.3]) blade.line([sx * (bx + 2e-3), 0.03, z], [sx * (bx + 2e-3), lo + (hi - lo) * (0.5 - z / (bz * 2)) - 0.03, z], 0.018, [sx, 0, 0], { glow: 0.55 });
    blade.box([0.05, 0.9 * lo, 0.12], [sx * (bx + 0.025), 0.45 * lo, 0], dark);
  }
  blade.line([0, 0.03, bz + 2e-3], [0, lo - 0.02, bz + 2e-3], 0.03, [0, 0, 1], { glow: 0.9 });
  blade.line([0, 0.03, -bz - 2e-3], [0, hi - 0.02, -bz - 2e-3], 0.03, [0, 0, -1], { glow: 0.9 });
  const twin = new MeshBuilder().at();
  for (const [x, top] of [[-0.3, 1], [0.3, 0.74]]) {
    twin.box([0.38, top - 0.06, 0.8], [x, (top - 0.06) / 2, 0], dark);
    twin.box([0.3, 0.06, 0.6], [x, top - 0.03, 0], dark);
    twin.box([0.32, 8e-3, 0.62], [x, top - 0.062, 0], { glow: 0.7 });
    for (const z of [0.401, -0.401]) twin.line([x, 0.03, z], [x, top - 0.08, z], 0.03, [0, 0, z], { glow: 0.9 });
    for (let r = 0; r < Math.round(top * 14); r++) {
      const y = 0.05 + r / Math.round(top * 14) * (top - 0.14);
      for (const sx of [-1, 1]) twin.line([x + sx * 0.191, y, -0.33], [x + sx * 0.191, y, 0.33], 0.014, [sx, 0, 0], { glow: 0.3, flow: r });
    }
  }
  for (const y of [0.34, 0.6]) {
    twin.box([0.24, 0.03, 0.14], [0, y, 0], dark);
    twin.line([-0.11, y - 0.016, 0], [0.11, y - 0.016, 0], 0.05, [0, -1, 0], { glow: 0.8 });
  }
  const stack = new MeshBuilder().at();
  const shaft = [[0.36, 0]];
  const decks = 6;
  for (let i = 0; i < decks; i++) {
    const y = 0.1 + i / decks * 0.78;
    const r = 0.36 - i * 0.03;
    shaft.push([r, y], [r + 0.14, y + 0.012], [r + 0.14, y + 0.03], [r - 0.03, y + 0.045]);
  }
  shaft.push([0.15, 0.9], [0.05, 0.93], [0.012, 1]);
  stack.lathe(shaft, [0, 0, 0], 6, (row) => row > 0 && (row - 1) % 4 === 1 && row < decks * 4 ? { glow: 0.3 } : (row - 1) % 4 === 0 ? { shade: 0.7 } : {});
  stack.box([0.03, 0.012, 0.03], [0, 1, 0], { glow: 1 });
  const arch = new MeshBuilder().at();
  const moulding = mouldingProfile(0.03, 0.045, 0.012, 8e-3, 8e-3);
  const turns = 64;
  const frames = [];
  for (let i = 0; i < turns; i++) {
    const a = Math.PI * 2 - i / turns * Math.PI * 2;
    frames.push({ p: [Math.cos(a) * 0.5, 0.36 + Math.sin(a) * 0.5, 0], x: [Math.cos(a), Math.sin(a), 0], y: [0, 0, 1], t: i * 0.6 });
  }
  arch.sweep(moulding, frames, mouldingPaint, { loop: true });
  return { towers: [spire, blade, twin, stack], arch };
}
var whole = (steps) => {
  for (; ; ) {
    const s = steps.next();
    if (s.done) return s.value;
  }
};
var PLACED_A_STEP = 12;
function* placing(parts) {
  const names = Object.keys(parts[0].geometry.attributes);
  let count = 0;
  for (const { geometry, at: at2 } of parts) count += geometry.attributes.position.count * at2.length;
  const out = new THREE.BufferGeometry();
  const arrays = {};
  for (const name of names) {
    const size = parts[0].geometry.attributes[name].itemSize;
    arrays[name] = new Float32Array(count * size);
    out.setAttribute(name, new THREE.BufferAttribute(arrays[name], size));
  }
  const v = new THREE.Vector3();
  const turn3 = new THREE.Matrix3();
  let base = 0;
  let placed = 0;
  for (const { geometry, at: at2 } of parts) {
    const n = geometry.attributes.position.count;
    for (const m of at2) {
      turn3.setFromMatrix4(m);
      for (const name of names) {
        const from = geometry.attributes[name];
        const to = arrays[name];
        const size = from.itemSize;
        if (name === "position" || name === "normal") {
          for (let i = 0; i < n; i++) {
            v.fromBufferAttribute(from, i);
            if (name === "position") v.applyMatrix4(m);
            else v.applyMatrix3(turn3);
            v.toArray(to, (base + i) * 3);
          }
        } else to.set(from.array, base * size);
      }
      base += n;
      if (++placed % PLACED_A_STEP === 0) yield;
    }
  }
  out.computeBoundingSphere();
  return out;
}
function withoutUnseen(geometry, radius, low, high) {
  const position = geometry.getAttribute("position");
  const n = position.count;
  const keep = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const c = new THREE.Vector3();
  for (let t = 0; t < n; t += 3) {
    a.fromBufferAttribute(position, t);
    b.fromBufferAttribute(position, t + 1).sub(a);
    c.fromBufferAttribute(position, t + 2).sub(a);
    const fx = b.y * c.z - b.z * c.y;
    const fy = b.z * c.x - b.x * c.z;
    const fz = b.x * c.y - b.y * c.x;
    const most = -(fx * a.x + fz * a.z) + radius * Math.hypot(fx, fz) + Math.max(fy * (low - a.y), fy * (high - a.y));
    if (most > -1e-9 * Math.hypot(fx, fy, fz)) keep.push(t);
  }
  if (keep.length * 3 === n) return 0;
  for (const name of Object.keys(geometry.attributes)) {
    const from = geometry.getAttribute(name);
    const size = from.itemSize;
    const src = from.array;
    const out = new Float32Array(keep.length * 3 * size);
    keep.forEach((t, k) => out.set(src.subarray(t * size, (t + 3) * size), k * 3 * size));
    geometry.setAttribute(name, new THREE.BufferAttribute(out, size));
  }
  geometry.computeBoundingSphere();
  return n / 3 - keep.length;
}
function* skylineSteps(clear, seed) {
  const rand = seeded(20261117 + seed);
  const shapes2 = skylineShapes();
  yield;
  const each = shapes2.towers.map(() => []);
  const snap = (n) => Math.round(n / 2) * 2;
  const up = new THREE.Vector3(0, 1, 0);
  const place = (out, w, h) => {
    const angle = rand() * Math.PI * 2;
    const kind = Math.floor(rand() * shapes2.towers.length);
    each[kind].push(
      new THREE.Matrix4().compose(
        new THREE.Vector3(snap(Math.sin(angle) * out), 0, snap(Math.cos(angle) * out)),
        new THREE.Quaternion().setFromAxisAngle(up, Math.floor(rand() * 4) * (Math.PI / 2)),
        new THREE.Vector3(w, h, w)
      )
    );
  };
  for (let i = 0; i < 18; i++) place(clear + 85 + rand() * 50, 7 + rand() * 6, 9 + rand() * rand() * 22);
  for (let i = 0; i < 60; i++) place(clear + 125 + rand() * 170, 11 + rand() * 9, 26 + rand() * rand() * 96);
  const ARCHES = 3;
  const archAt = [];
  const turn3 = rand() * Math.PI * 2;
  for (let i = 0; i < ARCHES; i++) {
    const angle = turn3 + i / ARCHES * Math.PI * 2 + (rand() - 0.5) * 0.7;
    const out = clear + 200 + rand() * 90;
    const size = 110 + rand() * 70;
    archAt.push(new THREE.Matrix4().compose(new THREE.Vector3(Math.sin(angle) * out, 0, Math.cos(angle) * out), new THREE.Quaternion().setFromAxisAngle(up, angle), new THREE.Vector3(size, size, size)));
  }
  return yield* placing([...shapes2.towers.map((shape, k) => ({ geometry: shape.geometry(), at: each[k] })), { geometry: shapes2.arch.geometry(), at: archAt }]);
}
function createEnvironment(accent, opts = {}) {
  const group = new THREE.Group();
  group.name = "environment";
  const glow = new THREE.Color(accent);
  const ground = new THREE.Color(opts.ground ?? GROUND);
  const clear = opts.clear ?? 14;
  const seed = opts.seed ?? Math.round((glow.r * 7 + glow.g * 13 + glow.b * 29 + ground.r * 31) * 1e3);
  const ticking = [];
  const plan = planSky(seed, opts.planet);
  const sky = createSky(glow, ground, seed, plan);
  const floor = createGround(glow, ground);
  ticking.push(sky.material, floor.material);
  group.add(sky, floor);
  if (opts.constellations !== false) {
    const figures = createConstellations(glow, seed, plan);
    for (const o of figures.children) ticking.push(o.material);
    group.add(figures);
  }
  let horizon = null;
  if (opts.skyline !== false) {
    const alloy = createAlloy(glow, { ground, gloss: 0.6, speed: 0.25, reach: 5 });
    ticking.push(alloy);
    const skyline = new THREE.Mesh(new THREE.BufferGeometry(), alloy);
    const seenFrom2 = opts.seenFrom;
    horizon = (function* () {
      const baked = yield* skylineSteps(clear, seed);
      if (seenFrom2) {
        yield;
        withoutUnseen(baked, seenFrom2.radius, seenFrom2.low ?? 0, seenFrom2.high);
      }
      skyline.geometry = baked;
    })();
    if (!opts.horizonLater) whole(horizon);
    skyline.name = "skyline";
    skyline.frustumCulled = false;
    skyline.userData.nswpNoHit = true;
    skyline.userData.nswpFar = true;
    group.add(skyline);
  }
  if (opts.dust !== false) {
    const rand = seeded(7 + seed);
    const N = 320;
    const at2 = new Float32Array(N * 3);
    const phase = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = rand() * Math.PI * 2;
      const r = 2 + rand() * 30;
      at2.set([Math.cos(a) * r, 0.2 + rand() * rand() * 8, Math.sin(a) * r], i * 3);
      phase[i] = rand();
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(at2, 3));
    geometry.setAttribute("phase", new THREE.BufferAttribute(phase, 1));
    const dust = new THREE.Points(
      geometry,
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uAccent: { value: glow }, uTime: { value: 0 }, uPixels: { value: 1 } },
        vertexShader: `attribute float phase; uniform float uTime; uniform float uPixels; varying float vFade;
          void main(){
            vec3 p = position;
            p.y += sin(uTime * 0.25 + phase * 40.0) * 0.35;
            p.x += sin(uTime * 0.11 + phase * 17.0) * 0.5;
            p.z += cos(uTime * 0.09 + phase * 29.0) * 0.5;
            vec4 v = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * v;
            // Small and sharp: a mote, never a blur across the view.
            gl_PointSize = clamp((1.5 + phase * 2.5) * (9.0 / max(-v.z, 1.0)), 1.5, 7.0) * uPixels;
            vFade = (0.2 + 0.8 * (0.5 + 0.5 * sin(uTime * 0.6 + phase * 80.0))) * smoothstep(44.0, 14.0, -v.z) * smoothstep(0.6, 2.2, -v.z);
          }`,
        fragmentShader: `uniform vec3 uAccent; varying float vFade;
          void main(){
            float d = length(gl_PointCoord - 0.5);
            gl_FragColor = vec4(mix(uAccent, vec3(1.0), 0.4), (smoothstep(0.22, 0.08, d) + smoothstep(0.5, 0.0, d) * 0.3) * vFade * 0.6);
            #include <colorspace_fragment>
          }`
      })
    );
    dust.frustumCulled = false;
    dust.onBeforeRender = (renderer) => {
      dust.material.uniforms.uPixels.value = renderer.getPixelRatio();
    };
    ticking.push(dust.material);
    group.add(dust);
  }
  return {
    group,
    update(t) {
      for (const m of ticking) m.uniforms.uTime.value = t;
    },
    async raiseHorizon(turn3) {
      while (horizon && !horizon.next().done) await turn3();
    }
  };
}

// packages/sdk/src/main-door.ts
import * as THREE2 from "three";

// packages/sdk/src/main-place.ts
function mainPlaceParts(url) {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" && u.protocol !== "http:") return null;
    return { origin: u.origin, path: u.pathname.replace(/\/index\.html$/, "/").replace(/\/+$/, ""), hash: u.hash };
  } catch {
    return null;
  }
}
function leadsToMainPlace(url, main = arrival.mainPlace()?.url) {
  if (!url || !main) return false;
  const a = mainPlaceParts(url);
  const b = mainPlaceParts(main);
  return !!a && !!b && a.origin === b.origin && a.path === b.path && (!b.hash || a.hash === b.hash);
}

// packages/sdk/src/main-door.ts
function mainDoorDetail(presenting = false) {
  if (presenting) return "full";
  try {
    return globalThis.matchMedia?.("(hover: none) and (pointer: coarse)").matches ? "light" : "full";
  } catch {
    return "full";
  }
}
var frameGeometry = null;
function mainDoorFrameGeometry() {
  if (frameGeometry) return frameGeometry;
  const b = new MeshBuilder().at();
  addMainDoorFrame(b);
  frameGeometry = b.geometry();
  return frameGeometry;
}
function hyperspaceMaterial(detail = "full") {
  return new THREE2.ShaderMaterial({
    side: THREE2.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uAim: { value: 0 },
      uLayers: { value: detail === "light" ? 2 : 3 },
      uBlue: { value: new THREE2.Color(MAIN_DOOR_HYPERSPACE) },
      uH: { value: MAIN_DOOR_HEIGHT },
      uSpring: { value: MAIN_DOOR_SPRING }
    },
    // Where the eye is, in the opening's own space, from the view it is drawn for: each eye's own in a headset.
    vertexShader: `varying vec3 vP; varying vec3 vEye;
      void main(){
        vP = position;
        vEye = (inverse(modelViewMatrix) * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `uniform float uTime; uniform float uAim; uniform float uLayers; uniform vec3 uBlue; uniform float uH; uniform float uSpring;
      varying vec3 vP; varying vec3 vEye;
      ${hyperspaceField}
      void main(){
        // The opening: straight sides, then the round head.
        vec2 p = vec2(vP.x, vP.y + uH * 0.5);
        float half_ = ${(PORTAL_WIDTH / 2).toFixed(3)};
        float d = p.y < uSpring ? half_ - abs(p.x) : half_ - length(p - vec2(0.0, uSpring));
        if (d < 0.0) discard;
        // The eye's line through this point, with the tunnel running away from the eye, whichever side it is on.
        vec3 D = normalize(vP - vEye);
        vec3 c = hyperspace(D, vP.xy, 0.0, false);
        // Light along the rim of the opening, and the blue glow where it meets the floor.
        c += uBlue * (exp(-d * 22.0) * 0.45 + exp(-p.y * 7.0) * 0.6);
        c *= 1.0 + uAim * 0.45;
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`
  });
}
var oneDrawGeometry = null;
function mainDoorGeometry() {
  if (oneDrawGeometry) return oneDrawGeometry;
  const frame3 = mainDoorFrameGeometry();
  const n = frame3.getAttribute("position").count;
  const w = PORTAL_WIDTH / 2;
  const h = MAIN_DOOR_HEIGHT;
  const plane = [-w, 0, 0, w, 0, 0, w, h, 0, -w, 0, 0, w, h, 0, -w, h, 0];
  const join = (name, size, extra) => {
    const was = frame3.getAttribute(name).array;
    const out = new Float32Array(n * size + extra.length);
    out.set(was, 0);
    out.set(extra, n * size);
    return new THREE2.Float32BufferAttribute(out, size);
  };
  const g = new THREE2.BufferGeometry();
  g.setAttribute("position", join("position", 3, plane));
  g.setAttribute("normal", join("normal", 3, Array.from({ length: 6 }, () => [0, 0, 1]).flat()));
  g.setAttribute("tone", join("tone", 3, new Array(18).fill(0)));
  g.setAttribute("glow", join("glow", 1, new Array(6).fill(0)));
  g.setAttribute("flow", join("flow", 1, new Array(6).fill(0)));
  g.setAttribute("color", join("color", 3, new Array(18).fill(0)));
  const part = new Float32Array(n + 6);
  part.fill(1, n);
  g.setAttribute("part", new THREE2.Float32BufferAttribute(part, 1));
  g.computeBoundingSphere();
  oneDrawGeometry = g;
  return g;
}
function mainDoorMaterial(detail = "full") {
  const alloy = createAlloy(MAIN_DOOR_NEON, { gloss: 0.9 });
  const hyper = hyperspaceMaterial(detail);
  const alloyBody = alloy.fragmentShader.replace("void main(){", "vec4 alloyColor(){").replace(/gl_FragColor = vec4\(c, uOpacity\);\s*#include <colorspace_fragment>/, "return vec4(c, uOpacity);");
  const hyperBody = hyper.fragmentShader.replace("uniform float uTime; uniform float uAim; ", "uniform float uHyperTime; ").replace(/\buTime\b/g, "uHyperTime").replace("void main(){", "vec4 hyperColor(){").replace(/gl_FragColor = vec4\(c, 1\.0\);\s*#include <colorspace_fragment>/, "return vec4(c, 1.0);");
  if (alloyBody === alloy.fragmentShader || !alloyBody.includes("vec4 alloyColor(){") || !alloyBody.includes("return vec4(c, uOpacity);")) throw new Error("mainDoorMaterial: the alloy's shader isn't as expected");
  if (!hyperBody.includes("vec4 hyperColor(){") || !hyperBody.includes("return vec4(c, 1.0);") || hyperBody.includes("uniform float uTime") || !hyperBody.includes("uniform float uHyperTime;")) throw new Error("mainDoorMaterial: hyperspace's shader isn't as expected");
  alloy.dispose();
  hyper.dispose();
  return new THREE2.ShaderMaterial({
    side: THREE2.DoubleSide,
    uniforms: { ...THREE2.UniformsUtils.clone(alloy.uniforms), ...THREE2.UniformsUtils.clone(hyper.uniforms), uHyperTime: { value: 0 } },
    vertexShader: `
      attribute vec3 tone; attribute float glow; attribute float flow; attribute float part;
      uniform float uH;
      varying vec3 vWorld; varying vec3 vNormal; varying vec3 vTone; varying float vGlow; varying float vFlow;
      varying vec3 vP; varying vec3 vEye; varying float vPart;
      void main(){
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vTone = tone; vGlow = glow; vFlow = flow; vPart = part;
        // The opening's own space, centred on it, as hyperspace has it; and where the eye is in that space.
        vec3 mid = vec3(0.0, uH * 0.5, 0.0);
        vP = position - mid;
        vEye = (inverse(modelViewMatrix) * vec4(0.0, 0.0, 0.0, 1.0)).xyz - mid;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: `${alloyBody}
      ${hyperBody}
      varying float vPart;
      void main(){
        gl_FragColor = vPart < 0.5 ? alloyColor() : hyperColor();
        #include <colorspace_fragment>
      }`
  });
}
function mainDoorStill() {
  let asked = -Infinity;
  let still = false;
  return () => {
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    if (now - asked > 1e3) {
      asked = now;
      try {
        still = !resolveTheme().motion;
      } catch {
        still = false;
      }
    }
    return still;
  };
}

// packages/sdk/src/hands-off.ts
var PUSHED = 0.2;
var JUST_BACK_MS = 250;
var kept = /* @__PURE__ */ new WeakMap();
function handsOff(session) {
  const off = !!session?.visibilityState && session.visibilityState !== "visible";
  if (off) kept.set(session, { unread: /* @__PURE__ */ new Set(["left", "right", "none"]), down: /* @__PURE__ */ new Map() });
  return off;
}
function heardPad(session, source) {
  const pad = source.gamepad;
  if (!pad || handsOff(session)) return null;
  const k = session ? kept.get(session) : void 0;
  if (!k) return pad;
  const side = source.handedness;
  if (k.unread.delete(side))
    k.down.set(side, { buttons: new Set(pad.buttons.flatMap((b, i) => b?.pressed ? [i] : [])), stick: pad.axes.some((a) => Math.abs(a) > PUSHED) });
  const down = k.down.get(side);
  if (!down) return pad;
  for (const i of down.buttons) if (!pad.buttons[i]?.pressed) down.buttons.delete(i);
  if (down.stick && !pad.axes.some((a) => Math.abs(a) > PUSHED)) down.stick = false;
  if (!down.buttons.size && !down.stick) {
    k.down.delete(side);
    return pad;
  }
  return {
    ...pad.mapping !== void 0 ? { mapping: pad.mapping } : {},
    axes: down.stick ? pad.axes.map(() => 0) : pad.axes,
    buttons: pad.buttons.map((b, i) => down.buttons.has(i) ? { pressed: false, touched: false, value: 0 } : b)
  };
}
function keepHandsOff(session) {
  let backAt = -Infinity;
  session.addEventListener("visibilitychange", () => {
    if (!handsOff(session)) backAt = performance.now();
  });
  const unread = (s) => !!s.gamepad && !!kept.get(session)?.unread.has(s.handedness);
  const wasDown = (s) => s.gamepad ? unread(s) : performance.now() - backAt < JUST_BACK_MS;
  for (const by of ["select", "squeeze"]) {
    const elsewhere = /* @__PURE__ */ new Set();
    const stop = (e) => e.stopImmediatePropagation();
    session.addEventListener(`${by}start`, (e) => {
      if (handsOff(session) || wasDown(e.inputSource)) elsewhere.add(e.inputSource);
      else elsewhere.delete(e.inputSource);
      if (elsewhere.has(e.inputSource)) stop(e);
    });
    session.addEventListener(by, (e) => {
      if (handsOff(session) || elsewhere.has(e.inputSource)) stop(e);
    });
    session.addEventListener(`${by}end`, (e) => {
      if (elsewhere.delete(e.inputSource)) stop(e);
      if (!handsOff(session) && unread(e.inputSource)) kept.get(session).unread.delete(e.inputSource.handedness);
    });
  }
}

// packages/sdk/src/three.ts
import * as THREE41 from "three";

// packages/sdk/src/performance.ts
import * as T from "three";

// packages/sdk/src/frame-window.ts
var FrameWindow = class {
  start;
  previous = 0;
  frames = 0;
  longest = 0;
  reset() {
    this.start = void 0;
    this.frames = this.longest = 0;
  }
  tick(now) {
    if (this.start === void 0) {
      this.start = this.previous = now;
      return;
    }
    this.longest = Math.max(this.longest, now - this.previous);
    this.previous = now;
    this.frames++;
    const elapsed = now - this.start;
    if (elapsed < 500) return;
    const result = { elapsed, fps: this.frames * 1e3 / elapsed, peakMs: Math.round(this.longest) };
    this.reset();
    this.start = now;
    return result;
  }
};

// packages/sdk/src/performance.ts
function paint(g, r) {
  g.clearRect(0, 0, 512, g.canvas.height);
  g.fillStyle = "rgba(17,19,22,.94)";
  g.beginPath();
  g.roundRect(0, 0, 512, g.canvas.height, 19);
  g.fill();
  g.textBaseline = "middle";
  const label = (text, x, y, size = 25, bold = false) => {
    g.font = (bold ? "bold " : "") + size + "px system-ui";
    g.fillStyle = bold ? "#fff" : "#c9ced5";
    g.fillText(text, x, y, 488 - x);
  };
  if (!r) {
    label("Sampling VR frames\u2026", 22, g.canvas.height / 2, 32, true);
    return;
  }
  label(r.fps + " FPS", 20, 37, 38, true);
  label((r.hz ? r.hz + " Hz    " : "") + "Peak " + r.peakMs + " ms", 209, 38);
  label(r.triangles.toLocaleString("en-US") + " tris", 22, 88, 26, true);
  label(r.calls + " calls", 244, 88, 26, true);
  label(r.views === 2 ? "2 eyes" : "1 view", 402, 88);
  if (!r.detail) return;
  g.fillStyle = "#51555b";
  g.fillRect(22, 115, 468, 2);
  const d = r.detail;
  if (d.saved !== void 0) {
    label(d.surface ?? "Terrain LOD", 22, 143);
    label(d.saved === null ? "\u2014" : d.saved + "% saved" + (d.reduced === void 0 ? "" : " \xB7 " + d.reduced + " tiles"), 194, 143, 25, true);
  }
  if (d.plants) {
    label(d.instances ?? "Plants H/M/L", 22, 184);
    label([d.plants.high, d.plants.mid, d.plants.low].join(" / "), 194, 184, 26, true);
  }
}
var Panel = class {
  constructor(scene, session, options) {
    this.session = session;
    this.options = options;
    const canvas = this.ctx.canvas;
    canvas.width = 512;
    canvas.height = options.detail ? 216 : 120;
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.generateMipmaps = false;
    map.minFilter = T.LinearFilter;
    this.panel = new T.Mesh(new T.PlaneGeometry(0.416, 0.416 * canvas.height / canvas.width), new T.MeshBasicMaterial({
      map,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      toneMapped: false,
      fog: false
    }));
    this.panel.visible = false;
    this.panel.name = "nswp-performance";
    this.panel.renderOrder = 1e4;
    this.panel.raycast = () => {
    };
    scene.add(this.panel);
    session.addEventListener("visibilitychange", this.suspend);
  }
  session;
  options;
  clock = new FrameWindow();
  ctx = document.createElement("canvas").getContext("2d");
  panel;
  reading;
  suspend = () => {
    this.panel.visible = false;
    this.clock.reset();
    this.reading = void 0;
    this.hz = void 0;
  };
  hz;
  before(camera, visible2) {
    const panel = this.panel;
    const state = this.session.visibilityState;
    if (!visible2 || state === "hidden" || state === "visible-blurred") return this.suspend();
    if (!panel.visible) {
      paint(this.ctx);
      panel.material.map.needsUpdate = true;
      panel.visible = true;
    }
    panel.quaternion.setFromRotationMatrix(camera.matrixWorld);
    panel.position.set(-0.34, 0.32, -1.2).applyMatrix4(camera.matrixWorld);
    panel.updateMatrixWorld(true);
  }
  after(renderer) {
    if (!this.panel.visible) return;
    const hz = this.session.frameRate;
    if (hz !== this.hz) {
      this.clock.reset();
      this.hz = hz;
    }
    const timing = this.clock.tick(performance.now());
    if (!timing) return;
    const { calls, triangles } = renderer.info.render;
    const xr = renderer.xr;
    this.reading = {
      fps: Math.round(timing.fps),
      peakMs: timing.peakMs,
      calls,
      triangles,
      views: xr.getCamera().cameras.length,
      hz,
      detail: this.options.detail?.()
    };
    paint(this.ctx, this.reading);
    this.options.sample?.(timing.elapsed, timing.fps, hz);
    this.panel.material.map.needsUpdate = true;
  }
  dispose() {
    this.suspend();
    this.session.removeEventListener("visibilitychange", this.suspend);
    this.panel.removeFromParent();
    this.panel.geometry.dispose();
    this.panel.material.map.dispose();
    this.panel.material.dispose();
  }
};
function createPerformanceMonitor(renderer, scene, options = {}) {
  let panel;
  let detach;
  const stop = () => {
    detach?.();
    detach = void 0;
    panel?.dispose();
    panel = void 0;
  };
  const toggle = () => {
    if (panel) return stop();
    const xr = renderer.xr;
    const session = xr.getSession();
    if (!xr.isPresenting || !session) return;
    const current = new Panel(scene, session, options);
    panel = current;
    const before = scene.onBeforeRender, after = scene.onAfterRender;
    const begin = function(...args) {
      before.apply(scene, args);
      if (panel !== current) return;
      if (args[0] !== renderer || !xr.enabled || args[2] !== xr.getCamera()) {
        current.panel.visible = false;
        return;
      }
      try {
        current.before(args[2], !document.hidden && !options.blocked?.());
      } catch {
        stop();
      }
    };
    const end = function(...args) {
      if (panel === current && args[0] === renderer && xr.enabled && args[2] === xr.getCamera()) {
        try {
          current.after(renderer);
        } catch {
          stop();
        }
      }
      after.apply(scene, args);
    };
    scene.onBeforeRender = begin;
    scene.onAfterRender = end;
    const suspend = () => current.suspend();
    session.addEventListener("end", stop);
    document.addEventListener("visibilitychange", suspend);
    detach = () => {
      session.removeEventListener("end", stop);
      document.removeEventListener("visibilitychange", suspend);
      if (scene.onBeforeRender === begin) scene.onBeforeRender = before;
      if (scene.onAfterRender === end) scene.onAfterRender = after;
    };
  };
  return {
    toggle,
    stop,
    options,
    get active() {
      return !!panel;
    },
    get reading() {
      return panel?.reading;
    },
    get panel() {
      return panel?.panel;
    }
  };
}
function addPerformanceControl(controls, renderer, monitor) {
  if (controls.has("vr-performance")) return;
  controls.add({
    id: "vr-performance",
    section: "view",
    icon: "vr",
    label: "Performance monitor",
    hidden: () => !renderer.xr.isPresenting,
    on: () => monitor.active,
    act() {
      monitor.toggle();
      controls.add();
    }
  });
}

// packages/sdk/src/three.ts
import { KIT_VERSION as KIT_VERSION2, startMeter } from "@nswp/core";

// packages/sdk/src/turn.ts
import * as THREE3 from "three";
function turnVisitor(rig, camera, degrees) {
  turnAbout(rig, camera.getWorldPosition(new THREE3.Vector3()), THREE3.MathUtils.degToRad(degrees));
}
function turnAbout(rig, head2, radians) {
  const dx = rig.position.x - head2.x;
  const dz = rig.position.z - head2.z;
  rig.position.x = head2.x + dx * Math.cos(radians) + dz * Math.sin(radians);
  rig.position.z = head2.z - dx * Math.sin(radians) + dz * Math.cos(radians);
  rig.rotation.y += radians;
}
function headYaw(q) {
  const ahead = new THREE3.Vector3(0, 0, -1).applyQuaternion(new THREE3.Quaternion(q.x, q.y, q.z, q.w));
  return Math.atan2(-ahead.x, -ahead.z);
}
function faceAsMeant(rig, head2) {
  const yaw = headYaw(head2.orientation);
  rig.updateMatrixWorld(true);
  const at2 = rig.localToWorld(new THREE3.Vector3(head2.position.x, head2.position.y, head2.position.z));
  turnAbout(rig, at2, -yaw);
  rig.updateMatrixWorld(true);
  return Math.round(THREE3.MathUtils.radToDeg(-yaw) * 10) / 10;
}

// packages/sdk/src/chimera-profile.ts
var voiceRanges = {
  pitch: [85, 240],
  pace: [80, 125],
  shape: [0, 100],
  breath: [0, 35],
  roughness: [0, 25]
};
function speechVoice(value) {
  const v = value;
  if (v?.engine !== "chimera-60ae9f9" || v.language !== "en" || Object.keys(v).some((k) => k !== "engine" && k !== "language" && !Object.hasOwn(voiceRanges, k)))
    throw Error("Unknown voice profile");
  for (const k of Object.keys(voiceRanges)) {
    const [min, max] = voiceRanges[k];
    if (!Number.isInteger(v[k]) || v[k] < min || v[k] > max) throw Error("Invalid voice " + k);
  }
  return {
    engine: v.engine,
    language: v.language,
    pitch: v.pitch,
    pace: v.pace,
    shape: v.shape,
    breath: v.breath,
    roughness: v.roughness
  };
}
function checkLine(line) {
  if (typeof line.text !== "string" || line.text.length > 120 || !/[a-z]/i.test(line.text) || /[\x00-\x1f<>]/.test(line.text) || !["neutral", "urgent"].includes(line.mood))
    throw Error("Invalid voice line");
  return { text: line.text.trim(), voice: speechVoice(line.voice), mood: line.mood };
}

// packages/sdk/src/chimera.ts
var MAX_PCM = 2 * 1024 * 1024;
function createChimera(mix, createWorker = () => new Worker("/chimera/60ae9f9/worker.js", { type: "module" })) {
  const ctx = mix.context;
  const cache = /* @__PURE__ */ new Map();
  let size = 0, generation = 0, worker, stopSource;
  let pending;
  let timer2;
  const audible = () => ctx.state === "running" && mix.audible();
  function retire() {
    clearTimeout(timer2);
    worker?.terminate();
    worker = void 0;
    pending?.done();
    pending = void 0;
  }
  function load(request) {
    const line = checkLine(request), key = JSON.stringify(line);
    if (pending?.key === key) return pending.promise;
    if (pending) retire();
    const hit = cache.get(key);
    if (hit) {
      cache.delete(key);
      cache.set(key, hit);
      return Promise.resolve(hit);
    }
    const w = worker ??= createWorker();
    let done;
    const promise = new Promise((resolve) => {
      done = resolve;
    });
    const job = pending = { key, done, promise };
    const fail = () => {
      if (pending === job) retire();
    };
    timer2 = setTimeout(fail, 6e3);
    w.onerror = w.onmessageerror = fail;
    w.onmessage = ({ data }) => {
      if (pending !== job) return;
      try {
        const { samples, rate } = data;
        if (!(samples instanceof Float32Array) || rate !== 24e3 || !samples.length || samples.length > rate * 11)
          return fail();
        const buf = ctx.createBuffer(1, samples.length, rate);
        buf.getChannelData(0).set(samples);
        while (size + samples.byteLength > MAX_PCM) {
          const first = cache.keys().next().value;
          size -= cache.get(first).length * 4;
          cache.delete(first);
        }
        cache.set(key, buf);
        size += samples.byteLength;
        clearTimeout(timer2);
        pending = void 0;
        done(buf);
      } catch {
        fail();
      }
    };
    try {
      w.postMessage(line);
    } catch {
      fail();
    }
    return promise;
  }
  function stop() {
    generation++;
    stopSource?.();
    if (pending) retire();
  }
  function dispose() {
    stop();
    retire();
    cache.clear();
    size = 0;
  }
  async function speak(line, next, speaker) {
    const id = ++generation;
    stopSource?.();
    if (!audible()) {
      if (pending) retire();
      return "silent";
    }
    try {
      let end2 = function() {
        if (stopSource !== halt2) return;
        stopSource = void 0;
        source.onended = null;
        source.disconnect();
        lift();
        speaker?.speaking(0);
      }, halt2 = function() {
        end2();
        try {
          source.stop();
        } catch {
        }
      };
      var end = end2, halt = halt2;
      const buf = await load(line);
      if (id !== generation) return "cancelled";
      if (!buf) return "unavailable";
      if (!audible()) return "silent";
      const source = ctx.createBufferSource();
      source.buffer = buf;
      source.connect(speaker?.output ?? mix.voices);
      const lift = mix.holdMusicBack("character");
      stopSource = halt2;
      source.onended = end2;
      source.start();
      speaker?.speaking(buf.duration);
      if (next)
        void Promise.resolve().then(() => {
          if (id === generation && audible()) return load(next);
        }).catch(() => {
        });
      return "played";
    } catch {
      if (id === generation) stop();
      return "unavailable";
    }
  }
  return {
    speak,
    stop,
    dispose,
    get speaking() {
      return !!stopSource;
    },
    get cachedBytes() {
      return size;
    }
  };
}

// packages/sdk/src/game-hud.ts
import { CanvasTexture as CanvasTexture2, Mesh as Mesh3, MeshBasicMaterial as MeshBasicMaterial2, PlaneGeometry as PlaneGeometry3, SRGBColorSpace as SRGBColorSpace2, LinearFilter as LinearFilter2 } from "three";
var css = [
  ":host{position:fixed;inset:max(64px,env(safe-area-inset-top)) max(82px,env(safe-area-inset-right)) max(157px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));display:grid;grid-template:1fr 1fr/1fr 1fr;gap:10px;z-index:9;pointer-events:none;color:#faf9ec;font:600 calc(14px * var(--scale,1))/1.25 system-ui;letter-spacing:.01em}",
  ":host([hidden]),[hidden]{display:none!important}:host([data-preview]){right:440px;bottom:154px;top:86px;border:1px dashed #fff9;background:#0b262530;padding:10px;border-radius:22px}",
  ":host([data-preview])::after{content:'HUD   /   PREVIEW';position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font:700 11px monospace;letter-spacing:.17em;background:#102c29e0;padding:7px 13px;border-radius:24px}",
  "section{display:flex;flex-direction:column;align-items:flex-start;gap:6px;min-width:0;min-height:0}section:nth-of-type(even){align-items:flex-end}section:nth-of-type(n+3){justify-content:flex-end}",
  "article,button{border:1px solid #b5eed13d;background:#102825f2;box-shadow:0 3px 10px #061c2040;border-radius:15px;box-sizing:border-box;color:inherit;max-width:100%}",
  "article{width:15em;padding:.65em .9em .8em;font-variant-numeric:tabular-nums}article[data-size=small]{font-size:.85em}article[data-size=large]{font-size:1.18em}",
  "header{display:flex;align-items:center;gap:.45em}b{color:var(--ink);font-weight:650;white-space:nowrap}span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1}i{font-style:normal;color:var(--ink);font-size:1.1em}",
  "div{margin-top:.48em;border-radius:8px;background:#e0fff227;overflow:hidden}em{display:block;height:.43em;background:var(--ink);border-radius:8px;transform-origin:left}div.segment{background:repeating-linear-gradient(90deg,transparent 0 calc(10% - 2px),#102825 0 10%),#e0fff227}div.segment em{background:repeating-linear-gradient(90deg,var(--ink) 0 calc(10% - 2px),transparent 0 10%)}",
  "nav{display:flex;align-items:center;gap:5px;max-width:100%;overflow:auto;overscroll-behavior:contain;pointer-events:auto;scrollbar-width:thin;scrollbar-color:#99c0af #132827;scroll-snap-type:x proximity}",
  "button{font:inherit;padding:.6em .88em;cursor:pointer;flex:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-height:44px;scroll-snap-align:start;border-color:var(--ink)}button:is(:focus-visible,:hover,[aria-pressed=true]){background:var(--ink);color:#152e29;outline:none}",
  ":host([data-preview]) article{pointer-events:auto;touch-action:none;cursor:grab}:host([data-preview]) article:focus-visible{outline:2px solid #fff}",
  "@media(max-width:780px){:host{inset:106px 10px 150px;font-size:12px}:host([data-preview]){inset:8px 71px auto 8px;height:145px;z-index:12;padding:5px;font-size:10px;gap:4px}:host([data-preview]) article{padding:4px 8px}:host([data-preview]) button{min-height:32px}:host([data-preview])::after{display:none}}",
  "@media(max-height:500px){:host{inset:68px 80px 82px;font-size:11px}:host([data-preview]){inset:6px min(430px,55vw) 78px 5px;height:auto}article{padding:4px 9px}}",
  // Keep both corners usable when several actions share a slot. Reserve
  // the middle for the reticle and the bottom edge for touch controls.
  ":host(:not([data-preview])){inset:max(66px,env(safe-area-inset-top)) max(14px,env(safe-area-inset-right)) max(100px,env(safe-area-inset-bottom)) max(14px,env(safe-area-inset-left));grid-template:repeat(2,minmax(0,1fr))/repeat(2,minmax(0,1fr));font-size:clamp(12px,calc(14px * var(--scale,1)),18px)}",
  ":host(:not([data-preview])) nav{flex-wrap:wrap;max-height:100%;scroll-snap-type:y proximity}:host(:not([data-preview])) section:nth-of-type(even) nav{justify-content:flex-end}",
  "button[data-key]::before{content:attr(data-key);display:inline-block;font:600 .86em monospace;padding:.16em .33em;margin-right:.5em;border:1px solid currentColor;border-radius:5px;opacity:.8}",
  "@media(pointer:coarse),(max-width:940px){button[data-key]::before{display:none}}",
  "@media(max-width:940px),(max-height:530px){:host(:not([data-preview])){inset:max(67px,env(safe-area-inset-top)) 8px max(98px,env(safe-area-inset-bottom));font-size:clamp(11px,calc(12px * var(--scale,1)),14px);gap:5px}:host(:not([data-preview])) button{padding:.38em .55em;min-height:40px;max-width:100%}:host(:not([data-preview])) article{padding:5px 7px}:host(:not([data-preview])) section{gap:4px}}",
  "@media(max-height:530px){:host(:not([data-preview])){inset:58px 76px 42px;grid-template-rows:1fr 1fr}:host(:not([data-preview])) article{padding:3px 6px}:host(:not([data-preview])) button{min-height:36px}:host(:not([data-preview])) nav{gap:3px}}"
].join("");
var icon = { health: "\u271A", stamina: "\u03DF", other: "\u25C9" };
function meter(piece, move) {
  const el = document.createElement("article"), head2 = document.createElement("header"), symbol = document.createElement("i"), name = document.createElement("span"), num = document.createElement("b"), track = document.createElement("div"), fill = document.createElement("em");
  el.dataset.id = piece.id;
  el.dataset.size = piece.size;
  name.textContent = piece.label;
  head2.append(symbol, name, num);
  track.append(fill);
  track.classList.toggle("segment", !!piece.segments);
  el.append(head2, track);
  el.setAttribute("role", "meter");
  el.setAttribute("aria-label", piece.label);
  if (move) {
    el.tabIndex = 0;
    el.title = "Drag to a corner or press Enter to move";
    el.onkeydown = (e) => {
      if (e.key === "Enter") move(piece.id, corners[(corners.indexOf(piece.slot) + 1) % 4]);
    };
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      e.stopPropagation();
    };
    el.onpointerup = (e) => {
      if (!el.hasPointerCapture(e.pointerId)) return;
      const box2 = el.getRootNode().host.getBoundingClientRect();
      move(
        piece.id,
        corners[(e.clientY > box2.y + box2.height / 2 ? 2 : 0) + (e.clientX > box2.x + box2.width / 2 ? 1 : 0)]
      );
    };
  }
  let last = "";
  return {
    el,
    update(view) {
      const v = gauge(piece, view);
      if (el.hidden === !!v) el.hidden = !v;
      if (!v || v.text === last) return;
      last = v.text;
      el.style.setProperty("--ink", v.low ? "#ffab82" : pigments[piece.style]);
      num.textContent = (v.low ? "Low " : "") + v.text;
      symbol.textContent = v.low ? "\u26A0" : icon[piece.id];
      fill.style.transform = piece.segments ? "" : "scaleX(" + v.percent / 100 + ")";
      if (piece.segments) fill.style.clipPath = "inset(0 " + (100 - v.percent) + "% 0 0)";
      el.setAttribute("aria-valuenow", String(v.percent));
      el.setAttribute("aria-valuetext", num.textContent);
    }
  };
}
function strip() {
  const nav = document.createElement("nav");
  nav.setAttribute("aria-label", "Game actions");
  nav.onkeydown = (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      const list = [...nav.querySelectorAll("button")];
      list[(list.indexOf(e.target) + (e.key === "ArrowRight" ? 1 : -1) + list.length) % list.length]?.focus();
      e.preventDefault();
      e.stopPropagation();
    } else if (e.key === "Escape") {
      e.target.blur();
      e.stopPropagation();
    }
  };
  nav.onwheel = (e) => {
    if (nav.scrollWidth > nav.clientWidth && e.deltaY) {
      nav.scrollLeft += e.deltaY;
      e.preventDefault();
      e.stopPropagation();
    }
  };
  return nav;
}
function gameButtonsAtFoot(rows, tall) {
  return rows.flatMap(({ row, buttons }) => {
    const seen = buttons.filter((b) => b.width > 0 && b.height > 0 && b.x < row.x + row.width && b.x + b.width > row.x && b.y < row.y + row.height && b.y + b.height > row.y);
    if (!seen.length) return [];
    const x = Math.max(row.x, Math.min(...seen.map((b) => b.x)));
    const y = Math.max(row.y, Math.min(...seen.map((b) => b.y)));
    const width = Math.min(row.x + row.width, Math.max(...seen.map((b) => b.x + b.width))) - x;
    const height = Math.min(row.y + row.height, Math.max(...seen.map((b) => b.y + b.height))) - y;
    return y > tall / 2 ? [{ x, y, width, height }] : [];
  });
}
function createGameHud(layout, move) {
  const host = document.createElement("aside");
  host.hidden = true;
  host.setAttribute("aria-label", "Game HUD");
  host.toggleAttribute("data-preview", !!move);
  const root = host.attachShadow({ mode: "open" }), style = document.createElement("style");
  style.textContent = css;
  root.append(style);
  const slots = corners.map(() => {
    const el = document.createElement("section");
    root.append(el);
    return el;
  });
  const meters = layout.pieces.filter((p) => p.value).map((p) => {
    const m = meter(p, move);
    slots[corners.indexOf(p.slot)].append(m.el);
    return m;
  });
  const strips = slots.map((s) => {
    const n = strip();
    s.append(n);
    return n;
  });
  const controls = /* @__PURE__ */ new Map();
  for (const event of ["pointerdown", "pointerup", "click", "mousedown", "touchstart", "touchend"])
    host.addEventListener(event, (e) => e.stopPropagation());
  document.body.append(host);
  const stopCover = move ? () => {
  } : addViewCover(() => host.hidden ? [] : gameButtonsAtFoot(strips.map((n) => ({ row: n.getBoundingClientRect(), buttons: [...n.children].map((b) => b.getBoundingClientRect()) })), innerHeight), "card");
  let panel, ctx, signature = "";
  function hide() {
    if (!host.hidden) host.hidden = true;
    if (panel) panel.visible = false;
  }
  function destroy() {
    stopCover();
    host.remove();
    panel?.removeFromParent();
    panel?.material.map?.dispose();
    panel?.material.dispose();
    panel?.geometry.dispose();
  }
  function update(view, buttons, xr, arm, scale = 1) {
    if (xr) {
      if (!host.hidden) host.hidden = true;
      if (!arm?.visible) {
        if (panel) panel.visible = false;
        return;
      }
      const lines = layout.pieces.filter((p) => p.value).map((p) => ({ p, v: gauge(p, view) })).filter((l) => l.v);
      const hint = buttons.length ? "Game  \u203A  " + buttons.slice(0, 2).map((b) => b.label).join("  \xB7  ") + (buttons.length > 2 ? "  \u2026" : "") : "";
      if (!lines.length && !hint) {
        if (panel) panel.visible = false;
        return;
      }
      if (!panel) {
        const canvas = document.createElement("canvas");
        canvas.width = 448;
        canvas.height = 248;
        ctx = canvas.getContext("2d");
        const texture = new CanvasTexture2(canvas);
        texture.colorSpace = SRGBColorSpace2;
        texture.generateMipmaps = false;
        texture.minFilter = LinearFilter2;
        panel = new Mesh3(
          new PlaneGeometry3(0.21, 0.116),
          new MeshBasicMaterial2({
            map: texture,
            transparent: true,
            depthTest: false,
            depthWrite: false,
            toneMapped: false,
            fog: false
          })
        );
        panel.name = "game-wrist";
        panel.position.y = 0.013;
        panel.renderOrder = 29;
        arm.add(panel);
      }
      panel.visible = true;
      const key = hint + "|" + lines.map(({ p, v }) => p.id + v.text).join("|");
      if (signature === key) return;
      signature = key;
      const g = ctx;
      g.clearRect(0, 0, 448, 248);
      g.fillStyle = "#102825";
      g.beginPath();
      const height = lines.length * 64 + (hint ? 56 : 0);
      g.roundRect(0, 248 - height, 448, height, 22);
      g.fill();
      lines.forEach(({ p, v }, i) => {
        const y = 248 - height + 64 * i;
        g.font = "bold 28px sans-serif";
        g.fillStyle = "#fff";
        g.textAlign = "left";
        g.fillText(p.label, 16, y + 33, 252);
        g.fillStyle = v.low ? "#ffab82" : pigments[p.style];
        g.textAlign = "right";
        g.fillText((v.low ? "! Low " : "") + v.text, 432, y + 33, 156);
        g.fillRect(16, y + 44, 416 * v.percent / 100, 9);
        if (p.segments) {
          g.fillStyle = "#102825";
          for (let j = 1; j < 10; j++) g.fillRect(16 + 41.6 * j, y + 44, 4, 9);
        }
      });
      if (hint) {
        g.fillStyle = "#c9f6e7";
        g.textAlign = "left";
        g.font = "bold 25px sans-serif";
        g.fillText(hint, 16, 228, 416);
      }
      panel.material.map.needsUpdate = true;
      return;
    }
    if (panel) panel.visible = false;
    if (host.hidden) host.hidden = false;
    host.style.setProperty("--scale", String(scale));
    for (const m of meters) m.update(view);
    for (const [id, b] of controls)
      if (!buttons.some((x) => x.id === id)) {
        b.remove();
        controls.delete(id);
      }
    const next = [0, 0, 0, 0];
    for (const a of buttons) {
      const p = layout.pieces.find((p2) => p2.id === a.id) ?? layout.pieces.find((p2) => p2.id === "toolbar");
      const index = p ? corners.indexOf(p.slot) : 2, nav = strips[index];
      let b = controls.get(a.id);
      if (!b) {
        b = document.createElement("button");
        b.dataset.id = a.id;
        controls.set(a.id, b);
      }
      const before = nav.children[next[index]++];
      if (b !== before) nav.insertBefore(b, before ?? null);
      if (b.textContent !== a.label) b.textContent = a.label;
      if (a.key) {
        b.dataset.key = a.key;
        b.setAttribute("aria-keyshortcuts", a.key);
      } else {
        delete b.dataset.key;
        b.removeAttribute("aria-keyshortcuts");
      }
      b.setAttribute("aria-label", a.label);
      b.title = a.label;
      b.onclick = a.press;
      b.style.setProperty("--ink", pigments[p?.style ?? "mint"]);
      b.style.fontSize = p?.size === "large" ? "1.16em" : p?.size === "small" ? ".88em" : "1em";
      if (a.selected !== void 0 && b.getAttribute("aria-pressed") !== String(a.selected))
        b.setAttribute("aria-pressed", String(a.selected));
    }
  }
  return { update, hide, destroy };
}

// packages/sdk/src/console.ts
import * as THREE7 from "three";

// packages/sdk/src/console-sheet.ts
import * as THREE4 from "three";

// packages/sdk/src/menu-press.ts
import { MENU_LIMITS, menuFileKind } from "@nswp/core";
var rowDoes = (item) => item.does || (/^(Search|Send|Save|Add|Find|Post|Follow|Join|Ask|Set|Go)\b/.exec(item.label)?.[1] ?? "Done");
function pickFile(controls, item) {
  const accept = item.accept ?? [];
  const take = (file) => {
    const kind = menuFileKind(file.type);
    if (!kind || !accept.includes(kind)) return controls.say("That kind of file can't go here.");
    if (file.size > MENU_LIMITS.file) return controls.say("That file is too large to hand over: 64 MB at most.");
    if (file.size < 1) return controls.say("That file is empty.");
    controls.run(item.id, void 0, file);
  };
  if (vrHas("files")) {
    void worldSigner().pickFile().then((got) => {
      if (got) take(new File([got.bytes], got.name, { type: got.type }));
    }).catch(() => {
    });
    return;
  }
  outOfVr(
    controls,
    () => {
      const picker = document.createElement("input");
      picker.type = "file";
      picker.accept = accept.map((k) => `${k}/*`).join(",");
      picker.hidden = true;
      const done = () => picker.remove();
      picker.addEventListener("cancel", done);
      picker.addEventListener("change", () => {
        const file = picker.files?.[0];
        done();
        if (file) take(file);
      });
      document.body.append(picker);
      picker.click();
      return { shown: true, gone: whenScreenGone(false) };
    },
    "file"
  );
}
function pressMenu(controls, d, id, o) {
  const view = controls.view();
  if (id.startsWith("bar:")) {
    const key = id.slice(4);
    if (key.startsWith("tab:")) {
      if (o.section() === key.slice(4)) return "close";
      o.setSection(key.slice(4));
    } else if (key.startsWith("act:")) controls.run(key.slice(4));
    return;
  }
  if (id === "close") return "close";
  if (id === "says-more") return void controls.signal("said:more");
  if (id.startsWith("tab:")) return o.setSection(id.slice(4));
  if (id === "tabs-left" || id === "tabs-right") {
    d.tabsScroll = Math.max(0, d.tabsScroll + (id === "tabs-left" ? -240 : 240));
    return;
  }
  if (id === "pin") {
    const here = view.sections.find((x) => x.id === o.section());
    if (here) controls.setPinned(here.id, !here.pinned);
    return;
  }
  if (d.held) return;
  if (id.startsWith("now:")) {
    const at2 = id.lastIndexOf(":");
    d.pressedNow();
    return controls.rowsNow?.press(id.slice(4, at2), Number(id.slice(at2 + 1)));
  }
  if (!id.startsWith("act:")) return;
  const item = view.sections.flatMap((x) => x.items).find((i) => i.id === id.slice(4));
  if (item?.kind === "copy") {
    const words = item.copy ?? "";
    void (navigator.clipboard?.writeText(words) ?? Promise.reject(new Error("no clipboard"))).then(
      () => controls.say("Copied."),
      () => controls.say(words)
    );
  } else if (item?.kind === "field" && o.ask) {
    void o.ask({ id, does: rowDoes(item), ...item.holds ? { value: item.holds } : {}, ...item.fits ? { fits: item.fits } : {}, ...item.about ? { about: item.about } : {}, title: `${item.label}: what you type goes to ${view.title}.`, maxLength: MENU_LIMITS.field }).then((text) => {
      if (text?.trim() || text !== null && item.holds) controls.run(item.id, text);
    });
  } else if (item?.kind === "slider" && item.slider) {
    const L = d.sheetLayout;
    const b = L ? boxAt(L, id, d.rowsScroll) : null;
    if (b && o.at) {
      const track = sliderTrack(b, item.slider.text?.() ?? "", o.measure, view.theme.scale || 1);
      const at2 = Math.max(0, Math.min(1, (o.at.x - track.left) / Math.max(1, track.wide)));
      controls.run(item.id, String(Math.round(at2 * item.slider.max())));
    }
  } else if (item?.kind === "file") pickFile(controls, item);
  else controls.run(id.slice(4));
}

// packages/sdk/src/console-sheet.ts
var SHEET_M = { floating: 1, wrist: 0.36 };
var FORWARD = { by: 0.035, takes: 0.12, clear: 0.01 };
var BAR_GAP = 0.05;
var BAR_TILT = 28 * Math.PI / 180;
var TOP = 0.3;
var CHAT_WRITTEN = 560;
var ROOM_MADE_MS = 500;
var ROUND = 2;
var SCALE = 2;
var SHEET_MOST = { floating: 520, wrist: SHEET_LOOK.sheet.tall.narrow };
var MENU_ORDER = 30;
var CHAT_GAP = 0.03;
var CHAT_TURN = 20 * Math.PI / 180;
function createSheetMenu(controls, opts) {
  const order = opts.menuOrder ?? MENU_ORDER;
  const root = new THREE4.Group();
  root.name = "nswp-menu-sheet";
  const desk = createMenuDrawing(controls, { width: SHEET_LOOK.sheet.wide, scale: SCALE, glass: 0.95, most: SHEET_MOST.floating, workspace: true, aimedApart: true, ...opts.localPanel && { localPanel: opts.localPanel }, shown: opts.shown });
  const narrow = createMenuDrawing(controls, { width: SHEET_LOOK.sheet.narrow, scale: SCALE, glass: 0.95, most: SHEET_MOST.wrist, aimedApart: true, shown: opts.shown });
  let mount = "floating";
  let writing2 = null;
  const typed = document.createElement("canvas");
  let typedAs = {};
  const drawing = () => mount === "wrist" || writing2?.on === "sheet" ? narrow : desk;
  const plane = (name, renderOrder) => {
    const material = new THREE4.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false });
    const mesh = new THREE4.Mesh(new THREE4.PlaneGeometry(1, 1), material);
    mesh.name = name;
    mesh.renderOrder = renderOrder;
    return mesh;
  };
  const sheet = plane("sheet", order);
  const bar = plane("bar", order);
  const piece = plane("forward", order + 1);
  const cuts = /* @__PURE__ */ new Map();
  const chat = plane("chat", order);
  bar.rotation.x = -BAR_TILT;
  const [sheetWords, sheetSpot] = sheetPlaces(sheet);
  const [, barSpot] = sheetPlaces(bar);
  const [chatWords] = sheetPlaces(chat);
  piece.visible = false;
  chat.visible = false;
  chat.rotation.y = -CHAT_TURN;
  root.add(sheet, bar, piece, chat);
  const chatCanvas = document.createElement("canvas");
  const chatG = chatCanvas.getContext("2d");
  const measureG = document.createElement("canvas").getContext("2d");
  const measure2 = (text, f) => {
    measureG.font = f;
    return measureG.measureText(text).width;
  };
  let chatSide = null;
  let chatLayout = null;
  let chatDrawn = "";
  let chatHot = null;
  let lastPoint = { x: 0, y: 0 };
  const perPx = () => writing2 ? KEY_SHEET.perPx : (drawing().sheetLayout?.workspace ? 1.52 : SHEET_M[mount]) / (drawing().sheetLayout?.width ?? SHEET_LOOK.sheet.wide);
  const place = () => {
    const d = drawing();
    const L = d.sheetLayout;
    if (!L) return;
    const per = perPx();
    const h = L.height * per;
    sheet.scale.set(L.width * per, h, 1);
    sheet.position.set(0, mount === "wrist" ? 0 : TOP - h / 2, 0);
    if (writing2) {
      const [mesh, at2] = writing2.on === "sheet" ? [sheet, L] : [chat, chatLayout];
      if (!at2?.writing) return;
      mesh.scale.set(at2.width * per, at2.height * per, 1);
      mesh.position.set(0, (at2.height / 2 - (at2.height - at2.writing.keys[0].y)) * per, 0);
      mesh.rotation.y = 0;
      return;
    }
    chat.rotation.y = -CHAT_TURN;
    if (chatLayout) {
      const cw = chatLayout.width * per;
      const ch = chatLayout.height * per;
      chat.scale.set(cw, ch, 1);
      chat.position.set(L.width * per / 2 + CHAT_GAP + cw / 2 * Math.cos(CHAT_TURN), TOP - ch / 2, cw / 2 * Math.sin(CHAT_TURN));
    }
    const B = d.barLayout;
    if (B && mount === "floating") {
      const bh = B.height * per;
      bar.scale.set(B.width * per, bh, 1);
      bar.position.set(0, TOP - h - BAR_GAP - bh / 2 * Math.cos(BAR_TILT), 0.03 + bh / 2 * Math.sin(BAR_TILT));
    }
  };
  let aimed = null;
  let lift = 0;
  let pieceFor = "";
  let pieceLifts = false;
  let barShown = false;
  const makePiece = (hit, lifts2) => {
    const d = drawing();
    const onBar = hit.startsWith("bar:");
    const id = hit.slice(onBar ? 4 : 6);
    const S2 = onBar ? null : d.sheetLayout;
    const B = onBar ? d.barLayout : null;
    let box2 = S2 ? boxAt(S2, id, d.rowsScroll) : B?.keys.find((k) => k.id === id) ?? null;
    if (!box2) return false;
    if (onBar) box2 = { ...box2, y: box2.y - 6, h: box2.h + 6 };
    const view = headsetBar(controls.view());
    const w = S2?.writing ? writing2?.w : void 0;
    const cut = (mesh, look2, by) => {
      const g = cuts.get(mesh) ?? cuts.set(mesh, document.createElement("canvas").getContext("2d")).get(mesh);
      const x = Math.floor((box2.x - by) * SCALE) / SCALE;
      const y = Math.floor((box2.y - by) * SCALE) / SCALE;
      const part = { x, y, w: Math.ceil((box2.x + box2.w + by) * SCALE) / SCALE - x, h: Math.ceil((box2.y + box2.h + by) * SCALE) / SCALE - y };
      g.canvas.width = Math.max(1, Math.round(part.w * SCALE));
      g.canvas.height = Math.max(1, Math.round(part.h * SCALE));
      if (S2) drawSheet(g, view, S2, { scale: SCALE, glass: 0.95, ...look2, rowsScroll: d.rowsScroll, part, ...w ? { writing: w } : {} });
      else drawBar(g, view, B, { scale: SCALE, glass: 0.95, ...look2, open: d.section, part });
      return part;
    };
    const from = onBar ? bar : sheet;
    const L = S2 ?? B;
    const p = cut(from, lifts2 ? { hollow: id } : { hot: id }, ROUND);
    (onBar ? barSpot : sheetSpot).show(cuts.get(from).canvas, p, L);
    if (!lifts2) return true;
    const at2 = cut(piece, { hot: id }, 0);
    paintOn(piece, cuts.get(piece).canvas);
    const per = perPx();
    from.updateMatrix();
    piece.position.set((at2.x + at2.w / 2) / L.width - 0.5, 0.5 - (at2.y + at2.h / 2) / L.height, 0).applyMatrix4(from.matrix);
    piece.rotation.copy(from.rotation);
    piece.scale.set(at2.w * per * 1.03, at2.h * per * 1.03, 1);
    piece.userData.normal = new THREE4.Vector3(0, 0, 1).applyEuler(from.rotation);
    piece.userData.base = piece.position.clone();
    return true;
  };
  const typeIn = (mesh, L, w) => {
    if (!L?.writing || typedAs.w === w && typedAs.L === L) return;
    typedAs = { w, L };
    const view = headsetBar(controls.view());
    const part = fieldPart(L.writing.field);
    typed.width = part.w * SCALE;
    typed.height = part.h * SCALE;
    const g = typed.getContext("2d");
    if (mesh === chat) drawChat(g, view, L, { scale: SCALE, glass: 0.95, writing: w, part });
    else drawSheet(g, view, L, { scale: SCALE, glass: 0.95, writing: w, rowsScroll: drawing().rowsScroll, part });
    (mesh === chat ? chatWords : sheetWords).show(typed, part, L);
  };
  const chatFieldTall = (w) => chatSide ? layChat(controls.view(), chatSide, { measure: measure2, height: CHAT_WRITTEN, width: KEY_SHEET.width, writing: w }).writing?.field.h ?? 0 : 0;
  const keySheet = (on2) => ({
    write(w, end) {
      if (w && !(root.visible && opts.shown())) return;
      const first = !writing2 && !!w;
      if (first) narrow.section = desk.section;
      writing2 = w ? { w, on: on2, end: end ?? writing2?.end ?? (() => {
      }), since: writing2?.since ?? performance.now() } : null;
      narrow.writing = writing2?.on === "sheet" ? w : null;
      if (first || !w) {
        aimed = chatHot = null;
        chatDrawn = "";
        typedAs = {};
        sheetWords.clear();
        chatWords.clear();
        desk.again();
        narrow.again();
      }
      s.paint(mount);
    },
    get keys() {
      if (!writing2 || !root.visible || !opts.shown()) return null;
      const { w } = writing2;
      const L = on2 === "chat" ? chatLayout : drawing().sheetLayout;
      const at2 = L?.writing;
      if (!L || !at2) return null;
      const view = controls.view();
      return { ...at2, surface: on2 === "chat" ? chat : sheet, width: L.width, height: L.height, round: keyRound(view), caretAt: (x, y) => caretAt(view, on2 === "chat" ? "panels" : "console", measure2, at2.words, w, x, y) };
    }
  });
  const unsent = /* @__PURE__ */ new Map();
  let typist = signerKeyNow();
  onSignerKey(() => {
    const now = signerKeyNow();
    if (now === typist) return;
    typist = now;
    unsent.clear();
  });
  const askOn = async (on2, id, o) => {
    const spot3 = o.about ? JSON.stringify([id, o.about]) : null;
    const held2 = o.value ?? "";
    const was = spot3 ? unsent.get(spot3) : void 0;
    const value = was?.held === held2 ? was.words : o.value;
    const by = typist;
    let left = value ?? "";
    const under = keySheet(on2);
    const text = await opts.ask({ ...o, ...value ? { value } : {}, id, on: { write: (w, end) => (left = w?.words ?? left, under.write(w, end)), get keys() {
      return under.keys;
    } } });
    if (spot3 && by === typist) {
      if (text === null && left.trim() && left !== held2) unsent.set(spot3, { words: left, held: held2 });
      else unsent.delete(spot3);
    }
    return text;
  };
  const readers = (side) => `${signerKeyNow()} ${readersOf(controls, side)}`;
  let writingTo = "";
  const paintChat = () => {
    const view = controls.view();
    const sides = chatSides(view);
    if (chatSide && !sides.includes(chatSide)) chatSide = sides[0] ?? null;
    const L = drawing().sheetLayout;
    const w = writing2?.on === "chat" ? writing2.w : void 0;
    if (w && (!chatSide || readers(chatSide) !== writingTo)) {
      const mine = writing2.since;
      queueMicrotask(() => writing2?.since === mine && writing2.end());
    }
    const show = !!chatSide && mount === "floating" && !!L && !L.local && writing2?.on !== "sheet";
    chat.visible = show;
    if (!show || !chatSide || !L) return;
    const sig = JSON.stringify([chatSide, view.theme, view.chat.version, view.feed.version, view.letters.version, view.letters.suggestion, sides, chatHot, L.height, w ? { ...w, words: "", caret: 0, says: !!w.says } : null, w ? chatFieldTall(w) : 0, Math.floor(Date.now() / 6e4)]);
    if (sig === chatDrawn) return w && typeIn(chat, chatLayout, w);
    chatDrawn = sig;
    chatLayout = layChat(view, chatSide, { measure: measure2, height: w ? CHAT_WRITTEN : L.height, ...w ? { width: KEY_SHEET.width, writing: w } : {} });
    chatCanvas.width = Math.round(chatLayout.width * SCALE);
    chatCanvas.height = Math.round(chatLayout.height * SCALE);
    drawChat(chatG, view, chatLayout, { scale: SCALE, glass: 0.95, hot: chatHot, ...w ? { writing: w } : {} });
    paintOn(chat, chatCanvas);
    chatWords.clear();
    typedAs = {};
    place();
    if (chatSide === "room") controls.chat.seen();
    if (chatSide === "letters") controls.letters.seen();
  };
  controls.onSignal((name) => {
    const side = name === "toggle:chat" ? "room" : name === "toggle:feed" ? "feed" : name === "open:letters" ? "letters" : null;
    if (!side || !opts.shown()) return;
    const seen = root.visible && chat.visible ? chatSide : null;
    chatSide = name === "open:letters" || seen !== side ? side : null;
    if (chatSide === "feed") controls.feed.opened();
    if (chatSide) opts.open?.();
    s.paint(mount);
    if (!chatSide || side === "letters" || !drawing().sheetLayout?.local) return;
    const beside = controls.view().sections.filter((x) => !opts.localPanel?.(x.id));
    const to = beside.find((x) => x.id === "room") ?? beside[0];
    if (!to) return;
    s.section = to.id;
    s.paint(mount);
  });
  const writeInChat = () => {
    if (!opts.ask || !chatSide) return;
    const view = controls.view();
    const side = chatSide;
    const ask = side === "feed" ? { title: "Write a post, for anyone to read.", maxLength: view.feed.limit, ...view.feed.unsent ? { value: view.feed.unsent } : {} } : side === "letters" ? { title: `Write to ${view.letters.with}. Only they can read it.`, maxLength: view.letters.limit, multiline: true } : { title: "Write to the room.", maxLength: view.chat.limit };
    const about = writingTo = readers(side);
    void askOn("chat", "chat-write", { ...ask, about, does: side === "feed" ? "Post" : "Send" }).then((text) => {
      if (!text?.trim()) return;
      if (readers(side) !== about) return controls.say("Not sent: who it would go to has changed.");
      const trouble = side === "feed" ? controls.feed.send(text) : side === "letters" ? controls.letters.send(text) : controls.chat.send(text);
      if (trouble) controls.say(trouble);
    });
  };
  const lifts = (dt) => {
    if (piece.visible && piece.userData.base) {
      lift = Math.min(1, lift + dt / FORWARD.takes);
      const eased = 1 - (1 - lift) * (1 - lift);
      piece.position.copy(piece.userData.base).addScaledVector(piece.userData.normal, eased * FORWARD.by);
    }
  };
  let far = Infinity;
  let kept2 = null;
  let keptChat = null;
  let keptBar = null;
  controls.rowsNow?.seenBy((id) => opts.shown() && !!controls.view().sections.find((x) => x.id === desk.section)?.items.some((i) => i.id === id && kindLaid(i) !== "run"));
  const s = {
    surface: sheet,
    get far() {
      return far;
    },
    barWide(presence) {
      const B = drawing().barLayout;
      return presence === "full" && B?.keys.length ? B.width * perPx() : 0;
    },
    get layout() {
      return drawing().sheetLayout;
    },
    grabSlider(hit) {
      if (!hit.startsWith("sheet:act:")) return null;
      const d = drawing();
      const L = d.sheetLayout;
      if (!L?.workspace) return null;
      const b = boxAt(L, hit.slice(6), d.rowsScroll);
      const item = b?.item;
      if (!b || !item?.slider) return null;
      const track = sliderTrack(b, item.slider.text?.() ?? "", measure2, controls.theme.scale || 1);
      const at2 = THREE4.MathUtils.clamp((lastPoint.x - track.left) / Math.max(1, track.wide), 0, 1);
      sheet.updateWorldMatrix(true, false);
      const direction = new THREE4.Vector3().setFromMatrixColumn(sheet.matrixWorld, 0);
      const width = direction.length() * track.wide / L.width;
      return { id: item.id, at: at2, max: item.slider.max(), direction: direction.normalize(), width };
    },
    root,
    get section() {
      return desk.section;
    },
    set section(id) {
      desk.openOn(id);
      narrow.openOn(id);
    },
    get scrolled() {
      return drawing().rowsScroll;
    },
    set scrolled(at2) {
      drawing().rowsScroll = at2;
    },
    paint(next) {
      mount = next;
      const d = drawing();
      sheet.visible = writing2?.on !== "chat";
      const forward2 = opts.motion();
      const hit = aimed;
      d.aimed = hit?.startsWith("sheet:") ? hit.slice(6) : null;
      d.barAimed = hit?.startsWith("bar:") ? hit.slice(4) : null;
      d.hollow = forward2 ? d.aimed : null;
      d.barHollow = forward2 ? d.barAimed : null;
      const repainted = d.paint();
      if (repainted) {
        paintOn(sheet, d.sheet);
        if (d.barLayout?.keys.length) paintOn(bar, d.bar);
        sheetWords.clear();
        typedAs = {};
        place();
      }
      if (writing2?.on === "sheet" && !repainted) typeIn(sheet, d.sheetLayout, writing2.w);
      paintChat();
      const wantPiece = hit && (hit.startsWith("bar:") || hit.startsWith("sheet:") && !d.sheetLayout?.workspace && hit !== `sheet:${writing2?.w.id}`) ? hit : "";
      const other = wantPiece !== pieceFor || forward2 !== pieceLifts;
      if (other || wantPiece && repainted) {
        if (other) lift = 0;
        pieceFor = wantPiece;
        pieceLifts = forward2;
        sheetSpot.clear();
        barSpot.clear();
        piece.visible = !!wantPiece && makePiece(wantPiece, forward2) && forward2;
      }
    },
    pick(raycaster) {
      const d = drawing();
      const L = d.sheetLayout;
      if (!L) return null;
      if (chat.visible && chatLayout) {
        const onChat = raycaster.intersectObject(chat, false)[0];
        if (onChat?.uv) {
          noteHit(raycaster, onChat);
          far = onChat.distance;
          const id = chatAt(chatLayout, onChat.uv.x * chatLayout.width, (1 - onChat.uv.y) * chatLayout.height);
          return id ? `chat:${id}` : "pane";
        }
        if (writing2?.on === "chat") return null;
      }
      const onSheet = raycaster.intersectObject(sheet, false)[0];
      if (onSheet?.uv) {
        far = onSheet.distance;
        const x = onSheet.uv.x * L.width;
        const y = (1 - onSheet.uv.y) * L.height;
        if (L.workspacePanels && !L.workspacePanels.some((p) => x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h)) return null;
        noteHit(raycaster, onSheet);
        lastPoint = { x, y };
        if (aimed?.startsWith("sheet:")) {
          const keep = boxAt(L, aimed.slice(6), d.rowsScroll);
          const clear = (L.workspace ? 2e-3 : FORWARD.clear) / perPx();
          if (keep && x >= keep.x - clear && x <= keep.x + keep.w + clear && y >= keep.y - clear && y <= keep.y + keep.h + clear) return aimed;
        }
        const id = d.sheetAt(x, y);
        return id ? `sheet:${id}` : "pane";
      }
      const B = d.barLayout;
      if (barShown && bar.visible && B) {
        const onBar = raycaster.intersectObject(bar, false)[0];
        if (onBar?.uv) {
          noteHit(raycaster, onBar);
          far = onBar.distance;
          const id = d.barAt(onBar.uv.x * B.width, (1 - onBar.uv.y) * B.height);
          return id ? `bar:${id}` : "pane";
        }
      }
      return null;
    },
    boards(worn) {
      const d = drawing();
      const L = d.sheetLayout;
      if (!L) return [];
      const named = (of, boxes) => boxes.map((b) => ({ ...b, id: `${of}:${b.id}` }));
      const board = (surface, size, boxes) => ({ surface, width: size.width, height: size.height, boxes, menu: true, ...worn ? { worn } : {} });
      const others = (boxes) => writing2 ? boxes.filter((b) => b.id !== writing2.w.id && b.id !== "chat-send" && b.id !== "chat-suggestion") : boxes;
      if (kept2?.L !== L || kept2.rows !== d.rowsScroll || kept2.tabs !== L.tabsScroll) kept2 = { L, rows: d.rowsScroll, tabs: L.tabsScroll, boxes: named("sheet", others(sheetPresses(L, d.rowsScroll))) };
      if (chatLayout && keptChat?.L !== chatLayout) keptChat = { L: chatLayout, boxes: named("chat", others(chatPresses(chatLayout))) };
      if (writing2?.on === "chat") return chat.visible && chatLayout ? [board(chat, chatLayout, keptChat.boxes)] : [];
      const B = d.barLayout;
      if (B && keptBar?.B !== B) keptBar = { B, boxes: named("bar", barPresses(B)) };
      return [
        ...chat.visible && chatLayout ? [board(chat, chatLayout, keptChat.boxes)] : [],
        { ...board(sheet, L, kept2.boxes), ...L.workspacePanels ? { areas: L.workspacePanels } : {} },
        ...barShown && bar.visible && B ? [board(bar, B, keptBar.boxes)] : []
      ];
    },
    aim(hit) {
      if (hit === aimed) return;
      aimed = hit;
      chatHot = hit?.startsWith("chat:") ? hit.slice(5) : null;
      s.paint(mount);
    },
    press(hit) {
      const d = drawing();
      if (writing2 && !["sheet:tabs-left", "sheet:tabs-right"].includes(hit)) {
        if (hit === "pane") return;
        const { sheetLayout: L, rowsScroll } = d;
        writing2.end();
        if (L && boxAt(L, hit.slice(6), rowsScroll)?.kind === "slider") return;
      }
      if (hit.startsWith("sheet:local:")) {
        const L = d.sheetLayout;
        if (!L?.tabs.find((b) => b.id === hit.slice(6))?.off) L?.local?.press(hit.slice(6));
        return;
      }
      if (hit.startsWith("chat:")) {
        const id = hit.slice(5);
        if (id.startsWith("chat-tab:")) chatSide = id.slice(9);
        else if (id === "chat-close") chatSide = null;
        else if (id === "chat-write") writeInChat();
        else if (id === "chat-suggestion") {
          const trouble = controls.letters.take();
          if (trouble) controls.say(trouble);
        } else if (id.startsWith("chat-link:")) {
          const url = chatLayout?.links.find((k) => k.box.id === id)?.url;
          if (url) controls.chat.follow(url);
        }
        if (chatSide === "feed") controls.feed.opened();
        s.paint(mount);
        return;
      }
      const said = pressMenu(controls, d, hit.startsWith("sheet:") ? hit.slice(6) : hit, {
        at: lastPoint,
        ...opts.ask ? { ask: (o) => askOn("sheet", o.id ?? "", o) } : {},
        measure: measure2,
        section: () => s.section,
        setSection: (id) => s.section = id
      });
      if (said === "close") return "close";
      s.paint(mount);
    },
    update(dt, session, next, presence) {
      mount = next;
      barShown = !writing2 && next === "floating" && s.barWide(presence) > 0;
      bar.visible = barShown;
      if (writing2) return lifts(dt);
      if (aimed && aimed !== "pane" ? aimed.startsWith("sheet:") : aimed === "pane") {
        let x = 0;
        let y = 0;
        for (const source of session?.inputSources ?? []) {
          const axes = heardPad(session, source)?.axes ?? [];
          const sx = axes[2] ?? 0;
          const sy = axes[3] ?? 0;
          if (Math.abs(sx) > Math.abs(x)) x = sx;
          if (Math.abs(sy) > Math.abs(y)) y = sy;
        }
        const d = drawing();
        const L = d.sheetLayout;
        if (L?.local && Math.abs(y) > 0.15) {
          L.local.scroll(lastPoint.x, lastPoint.y, y * dt * 600);
        } else if (L && Math.abs(y) > 0.15 && L.rowsAt) {
          const most = Math.max(0, L.rowsContent - L.rowsAt.h);
          const was = d.rowsScroll;
          d.rowsScroll = Math.max(0, Math.min(most, d.rowsScroll + y * dt * 600));
          if (d.rowsScroll !== was) controls.signal("menuUsed"), s.paint(mount);
        } else if (L && !L.workspace && Math.abs(x) > 0.3 && aimed?.startsWith("sheet:tab")) {
          d.tabsScroll = Math.max(0, d.tabsScroll + x * dt * 600);
          controls.signal("menuUsed");
          s.paint(mount);
        }
      }
      lifts(dt);
    },
    get writing() {
      return !!writing2;
    },
    away() {
      if (!writing2) return;
      const { since, end } = writing2;
      if (performance.now() - since > ROOM_MADE_MS) return end();
      writing2 = narrow.writing = null;
      chatDrawn = "";
      desk.again();
    },
    get holding() {
      return aimed !== null && !aimed.startsWith("chat:");
    },
    describe() {
      const view = controls.view();
      const current = view.sections.find((x) => x.id === s.section) ?? view.sections[0];
      return {
        sections: view.sections.map((x) => x.label),
        section: current?.id ?? "",
        buttons: current?.items.filter((i) => i.kind !== "line").map((i) => i.label) ?? [],
        lines: current?.items.filter((i) => i.kind === "line").map((i) => i.label) ?? [],
        note: current?.note ?? "",
        card: current?.card?.title ?? ""
      };
    },
    whereIs(label) {
      const d = drawing();
      const view = controls.view();
      const L = d.sheetLayout;
      const B = d.barLayout;
      if (!L) return null;
      let box2 = null;
      let on2 = sheet;
      let size = { w: L.width, h: L.height };
      if (label.startsWith("chat:")) {
        if (!chat.visible || !chatLayout) return null;
        const id = `chat-${label.slice(5)}`;
        const b = [...chatLayout.tabs, chatLayout.close, chatLayout.write, ...chatLayout.links.map((k) => k.box)].find((x) => x.id === id) ?? null;
        if (!b) return null;
        root.updateMatrixWorld(true);
        return chat.localToWorld(new THREE4.Vector3((b.x + b.w / 2) / chatLayout.width - 0.5, 0.5 - (b.y + b.h / 2) / chatLayout.height, 0)).toArray();
      }
      const along = /^(.*)@([\d.]+)$/.exec(label);
      if (along) {
        const item = view.sections.find((x2) => x2.id === s.section)?.items.find((i) => i.label === along[1] && i.kind === "slider");
        const b = item ? boxAt(L, `act:${item.id}`, d.rowsScroll) : null;
        if (!item || !b) return null;
        const track = sliderTrack(b, item.slider?.text?.() ?? "", measure2, view.theme.scale || 1);
        const x = track.left + Number(along[2]) * track.wide;
        root.updateMatrixWorld(true);
        return sheet.localToWorld(new THREE4.Vector3(x / L.width - 0.5, 0.5 - (b.y + b.h - 18) / L.height, 0)).toArray();
      }
      if (label.startsWith("bar:")) {
        const words = label.slice(4);
        box2 = B?.keys.find((k) => (k.lines ?? []).join(" ") === words) ?? null;
        on2 = bar;
        size = { w: B?.width ?? 1, h: B?.height ?? 1 };
        if (!bar.visible) return null;
      } else if (L.workspace) {
        const fixed = L.tabs.find((b) => b.lines?.[0] === label);
        const row = L.rows.find((b) => b.item?.label === label);
        box2 = fixed ?? (row ? boxAt(L, row.id, d.rowsScroll) : null);
      } else if (label === "Close") box2 = L.close;
      else if (label === "tabs-left" || label === "tabs-right") box2 = boxAt(L, label, d.rowsScroll);
      else if (L.pin && label === L.pin.lines?.[0]) box2 = L.pin;
      else {
        const tab = view.sections.find((x) => x.label === label);
        const item = view.sections.find((x) => x.id === s.section)?.items.find((i) => i.label === label && i.kind !== "line");
        const id = tab ? `tab:${tab.id}` : item ? `act:${item.id}` : null;
        box2 = id ? boxAt(L, id, d.rowsScroll) : null;
      }
      if (!box2) return null;
      root.updateMatrixWorld(true);
      const local3 = new THREE4.Vector3((box2.x + box2.w / 2) / size.w - 0.5, 0.5 - (box2.y + box2.h / 2) / size.h, 0);
      return on2.localToWorld(local3).toArray();
    },
    get state() {
      return { chat: chat.visible ? chatSide ?? "" : "", rowsScroll: drawing().rowsScroll, forward: piece.visible ? pieceFor : "", lifted: piece.visible ? Math.round((piece.userData.base?.distanceTo(piece.position) ?? 0) * 1e3) / 1e3 : 0 };
    },
    pressLabelled(label) {
      const view = controls.view();
      if (label === "Close") return s.press("sheet:close") === "close";
      const fixed = drawing().sheetLayout;
      const key = fixed?.workspace && fixed.tabs.find((b) => b.lines?.[0] === label);
      if (key && key.id !== "close") {
        s.press("sheet:" + key.id);
        return true;
      }
      const tab = view.sections.find((x) => x.label === label);
      if (tab) {
        s.press(`sheet:tab:${tab.id}`);
        return true;
      }
      const current = view.sections.find((x) => x.id === s.section);
      const item = current?.items.find((i) => i.label === label && i.kind !== "line");
      if (!item) return false;
      s.press(`sheet:act:${item.id}`);
      return true;
    }
  };
  return s;
}

// packages/sdk/src/console.ts
import { hypot } from "@nswp/core";

// packages/sdk/src/arm-tiles.ts
var ARM_TILE_PX = { w: 256, h: 280 };
function paintArchTile(c, w, h, theme, hot) {
  c.clearRect(0, 0, w, h);
  const scale = Math.min((w - 8) / MARK.tile.w, (h - 8) / MARK.tile.h);
  paintMark(c, { x: (w - MARK.tile.w * scale) / 2, y: (h - MARK.tile.h * scale) / 2, scale, accent: theme.accent, ink: theme.ink, glass: theme.glass, lit: hot, glassAlpha: 0.86 });
}
function paintWorldTile(c, w, h, v, hot) {
  const world = v.world;
  c.clearRect(0, 0, w, h);
  if (!world) return;
  const picture = world.picture?.() ?? null;
  const scale = Math.min((w - 8) / MARK.tile.w, (h - 8) / MARK.tile.h);
  const x = (w - MARK.tile.w * scale) / 2;
  const y = (h - MARK.tile.h * scale) / 2;
  paintMark(c, { x, y, scale, accent: world.accent, ink: v.theme.ink, glass: v.theme.glass, lit: hot, glassAlpha: 0.86 });
  const face = MARK.tile.w * 0.6 * scale;
  const fx = x + (MARK.tile.w * scale - face) / 2;
  const fy = y + (MARK.tile.h * scale - face) / 2;
  c.save();
  c.beginPath();
  c.roundRect(fx - 6, fy - 6, face + 12, face + 12, 10);
  c.fillStyle = v.theme.glass;
  c.fill();
  c.restore();
  if (picture) {
    try {
      c.save();
      c.beginPath();
      c.roundRect(fx, fy, face, face, 12);
      c.clip();
      c.drawImage(picture, fx, fy, face, face);
      c.restore();
      return;
    } catch {
      c.restore();
    }
  }
  const path = new Path2D(ICONS[world.icon ?? "list"]);
  c.save();
  c.translate(fx, fy);
  c.scale(face / 24, face / 24);
  c.strokeStyle = world.accent;
  c.lineWidth = 1.8;
  c.lineCap = "round";
  c.lineJoin = "round";
  c.stroke(path);
  c.restore();
}

// packages/sdk/src/console-tiles.ts
import * as THREE5 from "three";
function tileNamed(label, t) {
  if (label === "Menu" || t.world && t.backToGame && label === `Back to ${t.world}`) return { tile: t.arch, does: "open" };
  if (t.world && label === t.world) return { tile: t.worldTile, does: "world" };
  return null;
}
function shown(o) {
  for (let at2 = o; at2; at2 = at2.parent) if (!at2.visible) return false;
  return true;
}
function whereTile(label, t) {
  const named = tileNamed(label, t);
  if (!named || !shown(named.tile)) return null;
  named.tile.updateWorldMatrix(true, false);
  return named.tile.getWorldPosition(new THREE5.Vector3()).toArray();
}

// packages/sdk/src/arm-up.ts
import { hypot3 } from "@nswp/core";
var ARM_UP = {
  far: 0.7,
  inView: 0.5,
  up: 0.6,
  back: 0.5,
  inside: 0.75,
  keep: { far: 0.8, inView: 0.35, up: 0.35, back: 0.35, inside: 0.35 },
  /** Seconds a palm is up before the arch comes, and down before it goes. */
  showAfter: 0.3,
  hideAfter: 0.5,
  /**
   * Seconds a hand counts as busy after it pressed, or after its ray was last on the menu, the arch or the world's
   * tile: so a hand pressing the menu doesn't take it to its own arm (BitPortal, 2026-12-16: the right hand pressed a
   * row, its wrist turned to the eyes; the left palm turned down, and the menu went to the right wrist and stayed open).
   * Longer than `hideAfter`: the menu on the wrist goes with the forearm as it falls, so the ray leaves it at once, and
   * the arm must have gone before the hand counts as free (at 0.5 s the two raced, and the hand took it in the trial).
   */
  heldAfter: 1,
  /** How far from a hand's grip a ray may start and still be that hand's, in metres. */
  rayFrom: 0.2
};
var ARM_TILE = { width: 0.031, gap: 0.01, press: 0.045 };
var ARM_MENU = { scale: 0.26, above: 0.12, towardEyes: 0.2, ahead: 0.45, below: 0.14, waitS: 4 };
var ON_THE_WRIST = { line: "It's on your wrist.", sayAfterS: 0.6, forS: 20, stillS: 1 };
var FOREARM = {
  /** The wrist from the grip, in the grip's own space: toward the back of the hand (against `palm`), along y, along z. */
  wrist: { back: 0.021, y: 0.0335, z: 0.0335 },
  /** The way up the forearm from the wrist, in the grip's own space: against `palm`, along y, along z. */
  elbow: { back: 0.122, y: 0.702, z: 0.702 },
  /**
   * The arch, a watch face just behind the wrist: this far up the forearm from the wrist, and this far off its
   * middle, on the face seen.
   */
  tiles: { up: 0.0805, off: 0.035 },
  /**
   * The menu, beside the forearm on its edge that is up as the eyes see it (the owner's drawing: up and away from the
   * arm), its bar along that edge and the sheet beyond it, so its words are upright: the middle of its lower edge this
   * far up the forearm from the wrist (`along`), this far from the forearm's middle toward that edge (`edge`, past
   * half a forearm's width), and this far off its middle on the face seen (`lift`: with the turns, about as high as the
   * arch, as the owner set it on 2026-12-22). Then two turns, in degrees, the same on both arms: `around`, the whole menu round the forearm as one piece, about the
   * line up it through the wrist, from the face seen (0) toward the edge the menu is on (90); and `tip`, about its own
   * right through the middle of its lower edge, its top edge toward the eyes.
   */
  menu: { along: 0.103, edge: 0.031, lift: 0.0265, around: -13, tip: -11.5 },
  /**
   * The open menu on the edge toward the hand that presses (the little finger's with the palm up, the thumb's with the
   * back up; docs/backlog/arch-covered-by-the-menu.md): its bar's keys stood before the arch and the world's tile, which
   * only the eyes saw free. There it is slid along the forearm toward the hand, until its bar ends this far up it from
   * the wrist (`end`), and stands this much farther out (`out`), so that the fingers don't cover the bar. Measured with
   * one to six keys: the least with both buttons free and every key seen. Not where the menu stands up over the arm
   * rather than beside it (its up more than `over` upward): slid there, it would be behind the hand.
   */
  aside: { end: 8e-3, out: 0.045, over: 0.55 },
  /**
   * How far past edge-on the other face must be turned to the eyes before everything moves to it; and how far the
   * other edge must be seen above the one the menu is on before it moves there.
   */
  turnOver: 0.2
};
var armSub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
var armDot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
var armCross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
var armNorm = (a, or) => {
  const n = hypot3(a[0], a[1], a[2]);
  return n > 1e-6 ? [a[0] / n, a[1] / n, a[2] / n] : [or[0], or[1], or[2]];
};
var armOff = (from, by, k) => [from[0] + by[0] * k, from[1] + by[1] * k, from[2] + by[2] * k];
var armAcross = (v, along, or) => armNorm(armOff(v, along, -armDot(v, along)), or);
var armTurned = (a, b, degrees) => {
  const [c, s] = [Math.cos(degrees * Math.PI / 180), Math.sin(degrees * Math.PI / 180)];
  return { a: [a[0] * c + b[0] * s, a[1] * c + b[1] * s, a[2] * c + b[2] * s], b: [b[0] * c - a[0] * s, b[1] * c - a[1] * s, b[2] * c - a[2] * s] };
};
function armPlace(grip, side, head2, was, bar) {
  const x = side === "left" ? grip.palm : [-grip.palm[0], -grip.palm[1], -grip.palm[2]];
  const z = grip.z;
  const y = armNorm(armCross(z, x), [0, 1, 0]);
  const w = FOREARM.wrist;
  const wrist = armOff(armOff(armOff(grip.at, grip.palm, -w.back), y, w.y), z, w.z);
  const e = FOREARM.elbow;
  const elbow = armNorm(armOff(armOff(armOff([0, 0, 0], grip.palm, -e.back), y, e.y), z, e.z), y);
  const back3 = armAcross([-grip.palm[0], -grip.palm[1], -grip.palm[2]], elbow, y);
  const toEyes = armNorm(armSub(head2, wrist), back3);
  const turned = armDot(back3, toEyes);
  const t = FOREARM.turnOver;
  const seen = was?.seen === "inside" ? turned > t ? "back" : "inside" : was?.seen === "back" ? turned < -t ? "inside" : "back" : turned >= 0 ? "back" : "inside";
  const top = seen === "back" ? back3 : [-back3[0], -back3[1], -back3[2]];
  const across = armNorm(armCross(top, elbow), y);
  const thumb = armDot(across, z) <= 0 ? across : [-across[0], -across[1], -across[2]];
  const seenUp = armAcross([0, 1, 0], toEyes, [0, 1, 0]);
  const thumbUp = armDot(thumb, seenUp);
  const kept2 = was?.seen === seen ? was.edge : void 0;
  const edge2 = kept2 === "little" ? thumbUp > t ? "thumb" : "little" : kept2 === "thumb" ? thumbUp < -t ? "little" : "thumb" : thumbUp >= 0 ? "thumb" : "little";
  const out = edge2 === "thumb" ? thumb : [-thumb[0], -thumb[1], -thumb[2]];
  const right = armCross(out, top);
  const flat = { right, up: out, face: top };
  const tiles2 = armOff(armOff(wrist, elbow, FOREARM.tiles.up), top, FOREARM.tiles.off);
  const world = armOff(tiles2, elbow, ARM_TILE.width + ARM_TILE.gap);
  const m = FOREARM.menu;
  const round2 = armTurned(top, out, m.around);
  const tipped = armTurned(round2.b, round2.a, m.tip);
  const a = FOREARM.aside;
  const stays = was?.seen === seen && was.edge === edge2 ? was.aside : null;
  const aside = bar === void 0 ? null : stays ?? (seen === "inside" === (edge2 === "little") && tipped.a[1] <= a.over ? bar : 0);
  const foot = armOff(armOff(armOff(wrist, elbow, aside ? a.end - aside / 2 : m.along), round2.b, aside ? m.edge + a.out : m.edge), round2.a, m.lift);
  return { wrist, elbow, top, seen, out, edge: edge2, aside, tiles: tiles2, world, arch: flat, menu: { foot, right, up: tipped.a, face: tipped.b } };
}
var WRIST_JOINT = { up: 56e-4, back: 0, thumb: 0 };
function armGripFromWrist(wrist, side) {
  const elbow = armNorm(wrist.z, [0, 0, 1]);
  const back3 = armAcross(wrist.y, elbow, [0, 1, 0]);
  const x = armCross(back3, elbow);
  const thumb = side === "left" ? x : [-x[0], -x[1], -x[2]];
  const e = FOREARM.elbow;
  const whole2 = hypot3(e.back, e.y, e.z);
  const [eb, ey, ez] = [e.back / whole2, e.y / whole2, e.z / whole2];
  const b = Math.sqrt(1 - eb * eb);
  const inRoom = (gb, gy, gz) => armOff(armOff(armOff([0, 0, 0], elbow, gb * eb + gy * ey + gz * ez), back3, gb * b - (gy * ey + gz * ez) * eb / b), thumb, (gy * ez - gz * ey) / b);
  const o = WRIST_JOINT;
  const from = armOff(armOff(armOff(wrist.at, elbow, o.up), back3, o.back), thumb, o.thumb);
  const w = FOREARM.wrist;
  return { at: armOff(from, inRoom(w.back, w.y, w.z), -1), palm: inRoom(-1, 0, 0), z: inRoom(0, 0, 1) };
}
var FIND_ARM_LINE = "Look at your wrist, as at a watch, or turn a hand palm up, to find your menu.";
var FOUND_ARM = "nswp.console.found-arm";
function palmUpNow(hands, head2, facing2, arm) {
  let now = "";
  for (const h of hands) {
    const keep = h.side === arm;
    const to = [h.at[0] - head2[0], h.at[1] - head2[1], h.at[2] - head2[2]];
    const far = hypot3(to[0], to[1], to[2]);
    const inView = far > 0 ? (to[0] * facing2[0] + to[1] * facing2[1] + to[2] * facing2[2]) / far : 0;
    const up = h.palm[1];
    const back3 = far > 0 ? (h.palm[0] * to[0] + h.palm[1] * to[1] + h.palm[2] * to[2]) / far : 0;
    const t = keep ? ARM_UP.keep : ARM_UP;
    if (far < t.far && inView > t.inView && (up > t.up || back3 > t.back || -back3 > t.inside) && !(!keep && h.busy)) {
      now = h.side;
      if (keep) break;
    }
  }
  return now;
}
function createHandsInUse() {
  let clock = 0;
  const until = { left: -1, right: -1 };
  return {
    frame(dt) {
      clock += dt;
    },
    use(side) {
      until[side] = clock + ARM_UP.heldAfter;
    },
    busy(side) {
      return until[side] > clock;
    },
    reset() {
      clock = 0;
      until.left = until.right = -1;
    }
  };
}
function rayHand(from, hands) {
  let best = "";
  let most = ARM_UP.rayFrom;
  for (const h of hands) {
    const d = hypot3(h.at[0] - from[0], h.at[1] - from[1], h.at[2] - from[2]);
    if (d < most) {
      most = d;
      best = h.side;
    }
  }
  return best;
}
function createArmKeeper() {
  let arm = "";
  let upHand = "";
  let upFor = 0;
  let downFor = 0;
  return {
    get arm() {
      return arm;
    },
    frame(dt, nowUp) {
      if (nowUp && nowUp === upHand) upFor += dt;
      else upFor = nowUp ? dt : 0;
      upHand = nowUp;
      if (nowUp) downFor = 0;
      else downFor += dt;
      let dropped = false;
      if (!arm && nowUp && upFor > ARM_UP.showAfter) arm = nowUp;
      else if (arm && nowUp && nowUp !== arm && upFor > ARM_UP.showAfter) arm = nowUp;
      else if (arm && !nowUp && downFor > ARM_UP.hideAfter) {
        arm = "";
        dropped = true;
      }
      return { arm, dropped };
    },
    /** This arm at once, with no moment to wait: for a menu that stays on an arm whether or not it is up. */
    take(side) {
      arm = side;
    },
    /** No arm now (its hand is gone, or the session ended), the timers left as they are. */
    drop() {
      arm = "";
    },
    reset() {
      arm = "";
      upHand = "";
      upFor = 0;
      downFor = 0;
    }
  };
}

// packages/sdk/src/arm-hint.ts
var ARM_HINT = { clearS: 0.5, waitS: 30 };
function createArmHint() {
  let done = false;
  let clear = null;
  let first = null;
  return {
    get done() {
      return done;
    },
    stop() {
      done = true;
    },
    away() {
      clear = first = null;
    },
    frame(now, reading, busy) {
      if (done) return false;
      first ??= now;
      if (reading) clear = null;
      else clear ??= now;
      const due = clear !== null && now - clear >= ARM_HINT.clearS || now - first >= ARM_HINT.waitS;
      if (!due || busy) return false;
      return done = true;
    }
  };
}

// packages/sdk/src/board-read.ts
import * as THREE6 from "three";
var BOARD_READ = {
  /** A board whose nearest part is further than this, in metres, isn't being read. */
  near: 2.5,
  /** Degrees: how near a board is to the way the eyes face, or to where a line would hang, to be read or in its way. */
  gaze: 20,
  line: 14,
  /** Seconds between two looks at the boards, and that a line stays by a board after the eyes have left it. */
  lookS: 0.1,
  keepS: 0.5,
  /** How far off the board's edge the line is, in metres; how far over level that may be, and how far under, in degrees. */
  off: 0.03,
  high: 20,
  low: 40
};
var PLACE_FLAT = new THREE6.PlaneGeometry(1, 1);
var ReadingPlace = class extends THREE6.Object3D {
  geometry = PLACE_FLAT;
};
function readingPlace(width, height) {
  const place = new ReadingPlace();
  place.name = "nswp-reading-place";
  place.scale.set(width, height, 1);
  return place;
}
var back = new THREE6.Matrix4();
var own = new THREE6.Matrix4();
var one = new THREE6.Box3();
var box = new THREE6.Box3();
var spot = new THREE6.Vector3();
var way = new THREE6.Vector3();
var level = new THREE6.Vector3();
var inside = new THREE6.Vector3();
function measure(board) {
  box.makeEmpty();
  board.updateWorldMatrix(true, true);
  back.copy(board.matrixWorld).invert();
  board.traverseVisible((o) => {
    const g = o.geometry;
    if (!g) return;
    if (!g.boundingBox) g.computeBoundingBox();
    if (g.boundingBox && !g.boundingBox.isEmpty()) box.union(one.copy(g.boundingBox).applyMatrix4(own.multiplyMatrices(back, o.matrixWorld)));
  });
  return !box.isEmpty();
}
function drawn(board) {
  for (let o = board; o; o = o.parent) {
    if (!o.visible) return false;
    if (o.isScene) return true;
  }
  return false;
}
function offWay(board, head2, to) {
  let far = head2.distanceTo(box.getCenter(spot).applyMatrix4(board.matrixWorld));
  for (let i = 0; i < 3; i++) {
    spot.copy(head2).addScaledVector(to, far).applyMatrix4(back);
    box.clampPoint(spot, spot).applyMatrix4(board.matrixWorld);
    far = spot.distanceTo(head2);
  }
  return far < 1e-4 ? 0 : THREE6.MathUtils.radToDeg(spot.sub(head2).angleTo(to));
}
function near(board, head2) {
  if (!drawn(board) || !measure(board)) return false;
  return box.clampPoint(inside.copy(head2).applyMatrix4(back), inside).applyMatrix4(board.matrixWorld).distanceTo(head2) <= BOARD_READ.near;
}
function* all(boards) {
  for (const b of boards) if (b) yield b;
  yield* kitBoardsNow();
}
function boardRead(boards, head2, facing2, was = null) {
  level.set(facing2.x, 0, facing2.z);
  if (level.lengthSq() < 1e-8) level.set(0, 0, -1);
  way.copy(level.normalize()).multiplyScalar(SAID_LINE.ahead).setY(-SAID_LINE.below - 0.04).normalize();
  let found = null;
  let least = Infinity;
  for (const board of all(boards)) {
    if (!near(board, head2)) continue;
    const gaze = offWay(board, head2, facing2);
    if (gaze > BOARD_READ.gaze && offWay(board, head2, way) > BOARD_READ.line) continue;
    if (board === was) return was;
    if (gaze < least) [least, found] = [gaze, board];
  }
  return found;
}
function edge(board, most, into) {
  const corner = (i) => spot.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).applyMatrix4(board.matrixWorld);
  let end = -Infinity;
  for (let i = 0; i < 8; i++) end = Math.max(end, corner(i).y * most);
  let n = 0;
  into.set(0, 0, 0);
  for (let i = 0; i < 8; i++) if (corner(i).y * most > end - 5e-3) into.add(spot), n++;
  into.divideScalar(n);
  into.y = end * most;
  return into;
}
function byBoard(board, head2, into) {
  if (!drawn(board) || !measure(board)) return null;
  const rise = (at2, deg) => head2.y + Math.tan(THREE6.MathUtils.degToRad(deg)) * Math.hypot(at2.x - head2.x, at2.z - head2.z);
  edge(board, 1, into).y += BOARD_READ.off;
  if (into.y <= rise(into, BOARD_READ.high)) return true;
  const under = edge(board, -1, new THREE6.Vector3());
  under.y -= BOARD_READ.off;
  if (under.y >= rise(under, -BOARD_READ.low)) {
    into.copy(under);
    return false;
  }
  into.y = rise(into, BOARD_READ.high);
  return true;
}
function clearBoard(boards, board, head2) {
  const at2 = new THREE6.Vector3();
  const to = new THREE6.Vector3();
  const tried = /* @__PURE__ */ new Set([board]);
  let by = board;
  for (let k = 0; k < 4; k++) {
    const up = byBoard(by, head2, at2);
    if (up === null) return board;
    at2.y += (up ? 0.05 : -0.05) * (Math.hypot(at2.x - head2.x, at2.z - head2.z) / SAID_LINE.ahead);
    to.copy(at2).sub(head2).normalize();
    let hit = null;
    for (const other of all(boards)) if (!hit && !tried.has(other) && near(other, head2) && offWay(other, head2, to) < 2) hit = other;
    if (!hit) return by;
    tried.add(by = hit);
  }
  return by;
}

// packages/sdk/src/console.ts
var MENU_ORDER2 = 30;
function createConsole(controls, opts) {
  const group = new THREE7.Group();
  group.name = "nswp-console";
  group.visible = false;
  const ofMenu = (v) => {
    if (controls.menuOf !== "world" || !v.world) return { ...v, sections: v.sections.filter((x) => !x.world) };
    return { ...v, sections: v.sections.filter((x) => x.world), theme: { ...v.theme, accent: v.world.accent } };
  };
  const sheetControls = new Proxy(controls, { get: (t, k) => k === "view" ? () => ofMenu(t.view()) : Reflect.get(t, k, t) });
  const sm = createSheetMenu(sheetControls, { menuOrder: MENU_ORDER2, ...opts.localPanel && { localPanel: opts.localPanel }, motion: () => controls.theme.motion, shown: () => group.visible, ...opts.ask ? { ask: opts.ask } : {}, open: () => setOpen(true, "floating") });
  sm.root.visible = false;
  group.add(sm.root);
  setKeyLookOfPage(() => controls.view());
  const front = createInFront();
  let inFront2 = false;
  let homing = false;
  let staysNear = false;
  const tileCanvas2 = () => {
    const c = document.createElement("canvas");
    c.width = ARM_TILE_PX.w;
    c.height = ARM_TILE_PX.h;
    return c;
  };
  const archCanvas = tileCanvas2();
  const worldCanvas = tileCanvas2();
  const tileMesh = (canvas, name) => {
    const texture = new THREE7.CanvasTexture(canvas);
    texture.colorSpace = THREE7.SRGBColorSpace;
    const m = new THREE7.Mesh(new THREE7.PlaneGeometry(1, canvas.height / canvas.width), new THREE7.MeshBasicMaterial({ map: texture, transparent: true, depthTest: false }));
    m.name = name;
    m.renderOrder = MENU_ORDER2;
    m.visible = false;
    const pad = new THREE7.Mesh(m.geometry, m.material);
    pad.visible = false;
    m.add(pad);
    return { mesh: m, pad, texture };
  };
  const arch = tileMesh(archCanvas, "nswp-arch");
  const worldTile = tileMesh(worldCanvas, "nswp-world-tile");
  const onArm = new THREE7.Group();
  onArm.name = "nswp-on-arm";
  onArm.add(arch.mesh, worldTile.mesh);
  const gameAnchor = new THREE7.Group();
  gameAnchor.visible = false;
  gameAnchor.position.set(0, 0.088, 0);
  onArm.add(gameAnchor);
  group.add(onArm);
  const said = createSaidLine(controls);
  group.add(said.object);
  const menuBox = new THREE7.Box3();
  const beside = { at: new THREE7.Vector3(), up: false, lies: null };
  const menuLies = new THREE7.Quaternion();
  const meshBox = new THREE7.Box3();
  const toGroup = new THREE7.Matrix4();
  const fromRoom = new THREE7.Matrix4();
  const lower = new THREE7.Vector3();
  const besideMenu = (onForearm) => {
    if (!open || !said.showing) return null;
    group.updateMatrixWorld(true);
    fromRoom.copy(group.matrixWorld).invert();
    menuBox.makeEmpty();
    const boxOf = (m) => {
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
      return meshBox.copy(m.geometry.boundingBox).applyMatrix4(toGroup.multiplyMatrices(fromRoom, m.matrixWorld));
    };
    sm.root.traverseVisible((o) => {
      const m = o;
      if (m.isMesh && m.geometry) menuBox.union(boxOf(m));
    });
    if (menuBox.isEmpty()) return null;
    beside.up = false;
    beside.at.set((menuBox.min.x + menuBox.max.x) / 2, menuBox.min.y, (menuBox.min.z + menuBox.max.z) / 2).applyMatrix4(group.matrixWorld);
    beside.lies = null;
    if (mount === "wrist" && !sm.writing) {
      beside.lies = group.getWorldQuaternion(menuLies);
      let low = menuBox.min.y;
      for (const tile of [arch.mesh, worldTile.mesh]) if (tile.visible) low = Math.min(low, boxOf(tile).min.y);
      beside.at.add(lower.set(0, (low - menuBox.min.y) * group.scale.y - 0.01, 0).applyQuaternion(menuLies));
      const slid = onForearm?.aside ?? 0;
      if (onForearm && slid) beside.at.addScaledVector(lower.set(...onForearm.elbow), FOREARM.menu.along - FOREARM.aside.end + slid / 2);
      return beside;
    }
    const y = beside.at.y - 0.02;
    beside.at.lerp(head2, 0.03);
    beside.at.y = y;
    return beside;
  };
  let open = false;
  let mount = "floating";
  let unfold = 1;
  let sinceRead = 0;
  let placed = false;
  let armVisitor = false;
  const hasWrist = () => armVisitor || controls.theme.wrist !== "off" && controls.presence !== "hidden" && controls.hud !== "own" && handsCame;
  let settling = false;
  let presentFor = 0;
  let handsCame = false;
  let arm = "";
  const armKeeper = createArmKeeper();
  const inUse = createHandsInUse();
  let aimedTile = null;
  const tileMiddle = new THREE7.Vector3();
  let tileHit;
  const backToGame = () => open && controls.menuOf === "kit" && archSwaps(controls.view());
  const tilesNow = () => ({ arch: arch.mesh, worldTile: worldTile.mesh, world: controls.view().world?.name ?? null, backToGame: backToGame() });
  const paintArch = (hot) => {
    if (backToGame()) paintWorldTile(archCanvas.getContext("2d"), archCanvas.width, archCanvas.height, controls.view(), hot);
    else paintArchTile(archCanvas.getContext("2d"), archCanvas.width, archCanvas.height, controls.theme, hot);
    arch.texture.needsUpdate = true;
  };
  let worldPainted = "";
  const paintWorld = (hot) => {
    const tile = controls.worldTile;
    const theme = controls.theme;
    const w = tile && { icon: tile.icon ?? null, ...tile.picture ? { picture: tile.picture } : {}, accent: controls.worldColours.accent };
    const picture = w?.picture?.() ?? null;
    const sig = JSON.stringify([tile?.name, w?.icon, w?.accent, hot, theme.glass, picture ? 1 : 0]);
    if (sig === worldPainted && !picture) return;
    worldPainted = sig;
    paintWorldTile(worldCanvas.getContext("2d"), worldCanvas.width, worldCanvas.height, { theme, world: w }, hot);
    worldTile.texture.needsUpdate = true;
  };
  let still = null;
  const onMenuAt = { left: -9, right: -9 };
  let frameNo2 = 0;
  const holdStill = (by) => {
    if (!by || by === arm || !open || !placed || mount !== "wrist" || sm.writing || frameNo2 - onMenuAt[by] > 1) return;
    opts.rig.updateWorldMatrix(true, false);
    const from = opts.rig.getWorldQuaternion(new THREE7.Quaternion()).invert();
    still = { by, s: 0, at: opts.rig.worldToLocal(group.position.clone()), turn: from.multiply(group.quaternion) };
  };
  const grips = [0, 1].map((i) => {
    const grip = opts.renderer.xr.getControllerGrip(i);
    const bare = new THREE7.Object3D();
    bare.name = "nswp-bare-forearm";
    bare.visible = false;
    const info = { held: grip, bare, wrist: null, hand: "" };
    grip.addEventListener("connected", ((e) => {
      const h = e.data?.handedness;
      info.hand = h === "left" || h === "right" ? h : "";
      info.wrist = e.data?.hand?.get?.("wrist") ?? null;
      info.held = info.wrist ? bare : grip;
      bare.visible = false;
    }));
    grip.addEventListener("disconnected", (() => {
      if (still?.by === info.hand) still = null;
      info.hand = "";
      info.wrist = null;
      info.held = grip;
      bare.visible = false;
    }));
    grip.addEventListener("selectstart", (() => holdStill(info.hand)));
    grip.addEventListener("selectend", (() => {
      if (still?.by === info.hand) still = null;
    }));
    opts.rig.add(grip, bare);
    return info;
  });
  const bareGrips = () => {
    const frame3 = opts.renderer.xr.getFrame?.() ?? null;
    const space = opts.renderer.xr.getReferenceSpace?.() ?? null;
    for (const g of grips) {
      if (!g.wrist) continue;
      let pose;
      try {
        pose = frame3 && space && g.hand ? frame3.getJointPose?.(g.wrist, space) : void 0;
      } catch {
        pose = void 0;
      }
      g.bare.visible = !!pose;
      if (!pose || !g.hand) continue;
      const m = pose.transform.matrix;
      const own2 = armGripFromWrist({ at: [m[12], m[13], m[14]], y: [m[4], m[5], m[6]], z: [m[8], m[9], m[10]] }, g.hand);
      gripZ.set(...own2.z);
      palm.set(...own2.palm).multiplyScalar(g.hand === "left" ? 1 : -1);
      g.bare.position.set(...own2.at);
      g.bare.quaternion.setFromRotationMatrix(basis.makeBasis(palm, across.crossVectors(gripZ, palm), gripZ));
      g.bare.updateMatrixWorld(true);
    }
  };
  const head2 = new THREE7.Vector3();
  const facing2 = new THREE7.Vector3();
  const want = new THREE7.Vector3();
  const hand = new THREE7.Vector3();
  const palm = new THREE7.Vector3();
  const along = new THREE7.Vector3();
  const across = new THREE7.Vector3();
  const turned = new THREE7.Quaternion();
  const menuTurn = new THREE7.Quaternion();
  const basis = new THREE7.Matrix4();
  const gripZ = new THREE7.Vector3();
  const rayGrip = new THREE7.Vector3();
  const menuUp = new THREE7.Vector3();
  const part = new THREE7.Box3();
  let armSeen;
  let armSeenOn = "";
  const flatTurn = new THREE7.Quaternion();
  const groupTurn = new THREE7.Quaternion();
  const menuFoot = () => {
    let low = 0;
    sm.root.updateMatrix();
    for (const c of sm.root.children) {
      const g = c.geometry;
      if (!c.visible || !g) continue;
      if (!g.boundingBox) g.computeBoundingBox();
      c.updateMatrix();
      part.copy(g.boundingBox).applyMatrix4(c.matrix).applyMatrix4(sm.root.matrix);
      low = Math.min(low, part.min.y);
    }
    return low;
  };
  const armBar = () => sm.layout?.workspace ? 0 : sm.barWide(controls.presence) * ARM_MENU.scale;
  const placeOnArm = (grip, side) => {
    grip.getWorldPosition(hand);
    grip.getWorldQuaternion(turned);
    palmOf(grip, side, palm);
    gripZ.set(0, 0, 1).applyQuaternion(turned);
    if (armSeenOn !== side) armSeen = void 0;
    const place = armPlace({ at: [hand.x, hand.y, hand.z], palm: [palm.x, palm.y, palm.z], z: [gripZ.x, gripZ.y, gripZ.z] }, side, [head2.x, head2.y, head2.z], armSeen, open ? armBar() : void 0);
    armSeen = { seen: place.seen, edge: place.edge, aside: place.aside };
    armSeenOn = side;
    return place;
  };
  const palmOf = (grip, side, out) => {
    grip.getWorldQuaternion(turned);
    return out.set(side === "left" ? 1 : -1, 0, 0).applyQuaternion(turned);
  };
  const handBusy = (side) => {
    if (opts.busy?.(side)) return true;
    const session = opts.renderer.xr.getSession();
    for (const source of session?.inputSources ?? []) {
      if (source.handedness !== side || !source.gamepad) continue;
      if (source.gamepad.buttons.some((b) => b.pressed)) {
        inUse.use(side);
        return true;
      }
    }
    return inUse.busy(side);
  };
  const pickOn = (raycaster) => {
    if (!group.visible) return null;
    if (said.hit(raycaster)) return SAID_MORE;
    const tile = tileOn(raycaster);
    if (open && placed) {
      const onSheet = sm.pick(raycaster);
      const drawn5 = onSheet && tile ? raycaster.intersectObject((tile === "world" ? worldTile : arch).mesh, false)[0] : void 0;
      if (onSheet && !(drawn5 && drawn5.distance < sm.far)) return onSheet;
    }
    if (tile && tileHit) {
      const { mesh } = tile === "world" ? worldTile : arch;
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      mesh.localToWorld(mesh.geometry.boundingBox.clampPoint(mesh.worldToLocal(tileHit.point), tileHit.point));
      noteHit(raycaster, tileHit);
    }
    return tile;
  };
  const tileOn = (raycaster) => {
    let on2 = null;
    let least = Infinity;
    tileHit = void 0;
    for (const [name, tile] of [["world", worldTile], ["open", arch]]) {
      const hit = tile.mesh.visible ? raycaster.intersectObject(tile.pad, false)[0] : void 0;
      const off = hit ? hit.point.distanceTo(tile.mesh.getWorldPosition(tileMiddle)) : Infinity;
      if (off < least) [on2, least, tileHit] = [name, off, hit];
    }
    return on2;
  };
  const pointedBy = (raycaster) => {
    const o = raycaster.ray.origin;
    const hands = grips.filter((g) => g.hand && g.held.visible).map((g) => ({ side: g.hand, at: g.held.getWorldPosition(rayGrip).toArray() }));
    return rayHand([o.x, o.y, o.z], hands);
  };
  controls.onSignal((name) => {
    if (name.startsWith("hide:")) {
      if (panelWaits?.section === name.slice(5)) panelAtWrist(null);
      if (open && sm.section === name.slice(5)) setOpen(false, mount);
      return;
    }
    if (name === "closeMenu") {
      panelAtWrist(null);
      return void (open && setOpen(false, mount));
    }
    if (name === `away:${VR_ASKS_TAB}`) {
      asksAtWrist(false);
      const by = cameBy;
      cameBy = null;
      if (!by || !open || sm.section !== VR_ASKS_TAB) return;
      sm.section = by.section;
      sm.scrolled = by.at;
      if (!by.open) setOpen(false, mount);
      return;
    }
    if (!name.startsWith("show:") || !opts.renderer.xr.isPresenting) return;
    if (name === `show:${VR_ASKS_TAB}`) {
      if (!(open && sm.section === VR_ASKS_TAB)) cameBy = { open, section: sm.section, at: sm.scrolled };
      if (!open && !arm && hasWrist()) return asksAtWrist(true);
      if (open) {
        controls.menuOf = "kit";
        sm.section = VR_ASKS_TAB;
        return;
      }
    }
    const section = name.slice(5);
    const of = controls.view().sections.find((x) => x.id === section)?.world ? "world" : "kit";
    controls.menuOf = of;
    if (!open && waitsForArm(section)) return;
    sm.section = section;
    setOpen(true, arm ? "wrist" : "floating");
  });
  let cameBy = null;
  let askWaits = false;
  const asksAtWrist = (next) => {
    if (next) panelAtWrist(null);
    askWaits = next;
    if (controls.rowsNow) controls.rowsNow.waits = next ? "BitLogin is asking. Look at your wrist." : "";
  };
  let panelWaits = null;
  const panelAtWrist = (next) => {
    if (panelWaits && controls.rowsNow?.waits === ON_THE_WRIST.line) controls.rowsNow.waits = "";
    panelWaits = next;
  };
  let lostFor = 0;
  let bareHands = false;
  const wristNear = () => controls.theme.wrist !== "off" && controls.presence !== "hidden" && controls.hud !== "own" && handsCame && (bareHands || lostFor < ARM_MENU.waitS);
  const waitsForArm = (section) => {
    if (arm || !wristNear() || KIT_QUESTION_TABS.includes(section) || opts.keepWrist?.(section)) return false;
    if (askWaits) cameBy = { open: true, section, at: 0 };
    else panelAtWrist({ section, of: controls.menuOf, s: 0 });
    return true;
  };
  const toWhatWaits = () => {
    if (!askWaits && panelWaits) {
      const { section, of } = panelWaits;
      controls.menuOf = of;
      sm.section = section;
      return true;
    }
    if (!askWaits) return false;
    asksAtWrist(false);
    controls.menuOf = "kit";
    sm.section = VR_ASKS_TAB;
    return true;
  };
  const closePressed = () => {
    if (open && sm.section === VR_ASKS_TAB) {
      cameBy = null;
      controls.signal(`closed:${VR_ASKS_TAB}`);
    }
    setOpen(false, mount);
  };
  const setOpen = (next, where = "floating") => {
    panelAtWrist(null);
    if (open === next && mount === where) return;
    still = null;
    if (!next) sm.away();
    if (open !== next) controls.signal(next ? "menuOpen" : "menuClose");
    open = next;
    mount = where;
    staysNear = false;
    placed = false;
    aimedTile = null;
    unfold = controls.theme.motion && next && where !== "wrist" ? 0 : 1;
    sm.root.scale.set(1, unfold < 1 ? 0.2 : 1, 1);
    sm.root.visible = next;
    sm.aim(null);
    if (next) sm.paint("floating");
    paintArch(false);
    paintWorld(false);
  };
  const openMenu = (which) => {
    if (!armHint.done) armFound();
    const w = controls.view().world;
    if (which === "kit" && backToGame()) return closePressed();
    if (which === "world" && w?.press) {
      controls.worldTile?.press?.();
      return;
    }
    if (which === "world" && !w) return;
    if (open && controls.menuOf === which) return closePressed();
    controls.menuOf = which;
    sm.section = which === "world" ? w?.tabs[0] ?? "" : "";
    if (which === "kit") toWhatWaits();
    if (open) sm.paint("floating");
    else setOpen(true, arm ? "wrist" : "floating");
  };
  const stop = controls.subscribe(() => {
    if (open) sm.paint("floating");
    paintArch(aimedTile === "open");
    paintWorld(aimedTile === "world");
  });
  void stop;
  paintArch(false);
  let readBoard = null;
  let lineBy = null;
  let readAt = 0;
  let lookedAt = -Infinity;
  let lookedFor = "";
  const lookAtBoards = (now) => {
    const words = said.showing;
    if (armHint.done && !words) {
      readBoard = lineBy = null;
      lookedFor = "";
      return;
    }
    if (words === lookedFor && now - lookedAt < BOARD_READ.lookS) return;
    [lookedAt, lookedFor] = [now, words];
    const boards = [...opts.reading?.() ?? []];
    readBoard = boardRead(boards, head2, facing2, readBoard);
    if (readBoard) [lineBy, readAt] = [clearBoard(boards, readBoard, head2), now];
    else if (now - readAt > BOARD_READ.keepS) lineBy = null;
  };
  const besideBoard = () => {
    if (!lineBy || !said.showing) return null;
    const up = byBoard(lineBy, head2, beside.at);
    if (up === null) return lineBy = null;
    beside.up = up;
    beside.lies = null;
    return beside;
  };
  const armHint = createArmHint();
  let hintKnown = false;
  const armFound = () => {
    armHint.stop();
    try {
      localStorage.setItem(FOUND_ARM, "1");
    } catch {
    }
  };
  const tellOfArm = () => {
    if (!hintKnown) {
      hintKnown = true;
      try {
        if (localStorage.getItem(FOUND_ARM)) armHint.stop();
      } catch {
      }
    }
    const now = performance.now() / 1e3;
    lookAtBoards(now);
    if (!armHint.frame(now, !!readBoard, !!said.showing)) return;
    armFound();
    controls.say(FIND_ARM_LINE);
    lookAtBoards(now);
  };
  const con = {
    group,
    gameAnchor,
    guideSheet(slot) {
      if (!open || !group.visible || mount === "wrist" && arm && !sm.writing && grips[slot]?.hand === arm) return null;
      return sm;
    },
    get workspaceSurface() {
      return open && !sm.writing && opts.keepWrist?.(sm.section) ? sm.surface : null;
    },
    grabSlider(hit) {
      return con.workspaceSurface ? sm.grabSlider(hit) : null;
    },
    get open() {
      return open;
    },
    get section() {
      return open ? sm.section : "";
    },
    get onPage() {
      if (!open) return "";
      const asked = sm.section === VR_ASKS_TAB ? worldSigner().confirming?.confirm ?? "" : "";
      return `${controls.menuOf}:${sm.section}:${asked}`;
    },
    get saying() {
      return said.showing;
    },
    get scrolling() {
      return open && sm.holding;
    },
    sheet: {
      // The arch and the world's tile first, by the words that press them; then the menu's own.
      whereIs: (label) => (tileNamed(label, tilesNow()) ? whereTile(label, tilesNow()) : null) ?? sm.whereIs(label),
      get state() {
        return sm.state;
      }
    },
    setOpen(next, where) {
      if (next && !open && !(askWaits && toWhatWaits()) && where !== "here" && waitsForArm(sm.section)) return;
      setOpen(next, arm ? "wrist" : "floating");
    },
    pick(raycaster) {
      const hit = pickOn(raycaster);
      if (hit && hit !== SAID_MORE) {
        const side = pointedBy(raycaster);
        if (side) inUse.use(side);
        if (side && open && hit !== "open" && hit !== "world") onMenuAt[side] = frameNo2;
      }
      return hit;
    },
    pointedBeside(raycaster) {
      const side = open ? pointedBy(raycaster) : "";
      if (!side || !inUse.busy(side)) return;
      const grip = grips.find((g) => g.hand === side)?.held;
      if (grip && palmOf(grip, side, palm).y <= ARM_UP.up) inUse.use(side);
    },
    aim(hit) {
      if (open && hit !== "open" && hit !== "world" && hit !== SAID_MORE) sm.aim(hit);
      else if (open) sm.aim(null);
      const next = hit === "open" || hit === "world" ? hit : null;
      if (next === aimedTile) return;
      aimedTile = next;
      paintArch(aimedTile === "open");
      paintWorld(aimedTile === "world");
    },
    boards() {
      if (!group.visible) return [];
      const line = said.board();
      const tiles2 = [["world", worldTile], ["open", arch]].filter(([, tile]) => tile.mesh.visible);
      return [
        ...line ? [line] : [],
        ...tiles2.map(([id, tile]) => ({ surface: tile.pad, width: 1, height: 1, boxes: [{ id, x: 0, y: 0, w: 1, h: 1 }], menu: false })),
        ...open && placed ? sm.boards(mount === "wrist" && arm && !sm.writing ? arm : void 0) : []
      ];
    },
    press(hit) {
      if (hit === SAID_MORE) return controls.signal("said:more");
      if (hit === "open") return openMenu("kit");
      if (hit === "world") return openMenu("world");
      if (!open || hit === "pane") return;
      controls.signal("menuUsed");
      if (sm.press(hit) === "close") closePressed();
      sinceRead = 1;
    },
    update(dt, camera, presenting) {
      inUse.frame(dt);
      frameNo2++;
      if (!presenting) {
        panelAtWrist(null);
        still = null;
        lostFor = 0;
        said.update(dt, head2, facing2, group, false);
        armHint.away();
        readBoard = lineBy = null;
        if (group.visible) {
          group.visible = false;
          armKeeper.drop();
          arm = "";
          setOpen(false);
        }
        presentFor = 0;
        handsCame = bareHands = false;
        return;
      }
      presentFor += dt;
      camera.getWorldPosition(head2);
      camera.getWorldDirection(facing2);
      tellOfArm();
      const t = controls.theme;
      const presence = controls.presence;
      const own2 = controls.hud === "own";
      const armsOn = t.wrist !== "off" && presence !== "hidden" && !own2;
      bareGrips();
      const tracked = grips.filter((g) => g.hand && g.held.visible);
      if (tracked.length) bareHands = tracked.some((g) => g.wrist);
      if (grips.some((g) => g.hand)) handsCame = true;
      lostFor = tracked.length ? 0 : lostFor + dt;
      armVisitor = armsOn && (handsCame || presentFor < ARM_MENU.waitS);
      let nowUp = "";
      if (armsOn) {
        const inFrontOfThem = open && mount === "floating";
        const seen = tracked.map((g) => {
          const side = g.hand;
          g.held.getWorldPosition(hand);
          palmOf(g.held, side, palm);
          const points = inFrontOfThem && !!g.wrist && palm.y <= ARM_UP.up;
          return { side, at: [hand.x, hand.y, hand.z], palm: [palm.x, palm.y, palm.z], busy: handBusy(side) || points };
        });
        nowUp = palmUpNow(seen, [head2.x, head2.y, head2.z], [facing2.x, facing2.y, facing2.z], arm);
      }
      const pinned = armsOn && open && opts.keepWrist?.(sm.section);
      if (pinned) {
        const grip = tracked.find((g) => g.hand === arm) ?? tracked.find((g) => g.hand === "left") ?? tracked[0];
        if (grip) nowUp = grip.hand;
      }
      const step = armKeeper.frame(dt, nowUp);
      arm = step.arm;
      if (pinned && nowUp && !arm) {
        armKeeper.take(nowUp);
        arm = nowUp;
      }
      if (step.dropped && open && mount === "wrist" && !sm.writing) {
        if (sm.section === VR_ASKS_TAB && !pinned) asksAtWrist(true);
        setOpen(!!pinned, pinned ? "floating" : "wrist");
      }
      const armGrip = arm ? tracked.find((g) => g.hand === arm)?.held : void 0;
      const session = opts.renderer.xr.getSession();
      const armLost = !!arm && !armGrip && open && placed && mount === "wrist" && !pinned && !sm.writing && (session?.visibilityState ?? "visible") === "visible";
      if (arm && !armGrip && !armLost) {
        if (pinned && !sm.writing) setOpen(true, "floating");
        armKeeper.drop();
        arm = "";
      }
      const floats = tracked.length === 0 && !bareHands && presence !== "hidden" && !own2;
      const showTiles = !!armGrip || floats && !open;
      arch.mesh.visible = showTiles;
      const tile = controls.worldTile;
      worldTile.mesh.visible = showTiles && !!armGrip && !!tile && !(!!tile.press && tile.toggle === true) && !(open && controls.menuOf === "kit" && archSwaps(controls.view()));
      const flat = hypot(facing2.x, facing2.z) || 1;
      const onForearm = armGrip ? placeOnArm(armGrip, arm) : null;
      gameAnchor.visible = !!onForearm && !open;
      if (onForearm && !open && toWhatWaits()) setOpen(true, "wrist");
      if (panelWaits) {
        panelWaits.s += dt;
        const { section, of, s } = panelWaits;
        if (!wristNear()) {
          controls.menuOf = of;
          sm.section = section;
          setOpen(true, "floating");
        } else if (s > ON_THE_WRIST.forS) panelAtWrist(null);
        else if (s > ON_THE_WRIST.sayAfterS && controls.rowsNow && !controls.rowsNow.waits) controls.rowsNow.waits = ON_THE_WRIST.line;
      }
      const typing = open && sm.writing;
      if (open && mount === "floating" && armVisitor && onForearm && !typing) setOpen(true, "wrist");
      if (typing !== inFront2) {
        inFront2 = typing;
        front.begin(t.motion);
        homing = !typing;
        staysNear = !typing && open && !onForearm;
        if (staysNear) mount = "floating";
      }
      if (typing) {
        front.update(dt, camera, group);
        group.scale.setScalar(THREE7.MathUtils.lerp(group.scale.x, 1, t.motion ? Math.min(1, dt * 14) : 1));
        placed = true;
      } else if (open && mount === "wrist" && onForearm) {
        const m = onForearm.menu;
        menuUp.set(...m.up);
        want.set(...m.foot).addScaledVector(menuUp, -menuFoot() * ARM_MENU.scale);
        basis.makeBasis(new THREE7.Vector3(...m.right), menuUp, new THREE7.Vector3(...m.face));
        menuTurn.setFromRotationMatrix(basis);
        if (still && (still.s += dt) > ON_THE_WRIST.stillS) still = null;
        if (!placed) {
          group.position.copy(want);
          group.quaternion.copy(menuTurn);
        } else if (still) {
          group.position.copy(opts.rig.localToWorld(want.copy(still.at)));
          opts.rig.getWorldQuaternion(group.quaternion).multiply(still.turn);
        } else {
          group.position.lerp(want, Math.min(1, dt * 14));
          group.quaternion.slerp(menuTurn, Math.min(1, dt * 14));
        }
        placed = true;
        group.scale.setScalar(ARM_MENU.scale);
      } else if (armLost) {
      } else if (!open && armGrip) {
        armGrip.getWorldPosition(hand);
        group.position.copy(hand);
        group.quaternion.identity();
        group.scale.setScalar(1);
        placed = false;
      } else {
        const near2 = open && armVisitor && !staysNear;
        group.scale.setScalar(near2 ? ARM_MENU.scale : 1);
        const reach = near2 ? ARM_MENU.ahead : open ? 1.05 : 0.75;
        want.set(head2.x + facing2.x / flat * reach, Math.max(0.4, head2.y - (near2 ? ARM_MENU.below : open ? 0.18 : 0.52)), head2.z + facing2.z / flat * reach);
        if (!placed) {
          group.position.copy(want);
          placed = true;
          settling = false;
        } else if (open) {
          if (hypot(head2.x - group.position.x, head2.z - group.position.z) > 2.6) sm.section === VR_ASKS_TAB ? placed = false : setOpen(false);
          else if (homing) {
            group.position.lerp(want, Math.min(1, dt * 14));
            homing = group.position.distanceTo(want) > 0.01;
          }
        } else {
          if (group.position.distanceTo(want) > 0.6) settling = true;
          if (settling) {
            group.position.lerp(want, Math.min(1, dt * 6));
            if (group.position.distanceTo(want) < 0.02) settling = false;
          }
        }
        group.rotation.set(0, Math.atan2(head2.x - group.position.x, head2.z - group.position.z), 0);
      }
      group.updateMatrixWorld(true);
      if (armGrip && onForearm) {
        along.set(...onForearm.elbow);
        want.set(...onForearm.tiles);
        onArm.position.copy(group.worldToLocal(want));
        onArm.scale.setScalar(1 / group.scale.x);
        const a = onForearm.arch;
        basis.makeBasis(across.set(...a.right), menuUp.set(...a.up), new THREE7.Vector3(...a.face));
        flatTurn.setFromRotationMatrix(basis);
        group.getWorldQuaternion(groupTurn);
        onArm.quaternion.copy(groupTurn.invert().multiply(flatTurn));
        const archW = ARM_TILE.width;
        for (const tile2 of [arch, worldTile]) tile2.pad.scale.setScalar(ARM_TILE.press / archW);
        arch.mesh.scale.setScalar(archW * (aimedTile === "open" ? 1.08 : 1));
        worldTile.mesh.scale.setScalar(archW * (aimedTile === "world" ? 1.08 : 1));
        const elbowSide = Math.sign(along.dot(across)) || 1;
        arch.mesh.position.set(0, 0, 0);
        worldTile.mesh.position.set(elbowSide * (archW + ARM_TILE.gap), 0, 0);
      } else {
        onArm.position.set(0, 0, 0);
        onArm.quaternion.identity();
        onArm.scale.setScalar(1);
        arch.mesh.scale.setScalar(0.15 * (aimedTile === "open" ? 1.1 : 1));
        arch.pad.scale.setScalar(1);
        arch.mesh.position.set(0, 0, 0);
      }
      if (open && !armGrip) arch.mesh.visible = false;
      if (!group.visible) sinceRead = 1;
      group.visible = true;
      said.update(dt, head2, facing2, group, true, besideMenu(onForearm) ?? besideBoard());
      if (open) {
        unfold = Math.min(1, unfold + dt * 4.5);
        sm.root.scale.set(1, t.motion ? 0.2 + 0.8 * (1 - (1 - unfold) ** 2) : 1, 1);
        sm.update(dt, opts.renderer.xr.getSession(), "floating", presence);
        if ((sinceRead += dt) > 0.3) {
          sinceRead = 0;
          sm.paint("floating");
        }
      }
    },
    describe() {
      const said2 = sm.describe();
      const w = controls.view().world;
      const tiles2 = [...arch.mesh.visible ? [backToGame() && w ? `Back to ${w.name}` : "Menu"] : [], ...worldTile.mesh.visible && w ? [w.name] : []];
      return { showing: group.visible, open, mount, scale: group.scale.x, section: open ? said2.section : "", sections: open ? said2.sections : [], buttons: open ? [...said2.buttons, ...tiles2] : tiles2, lines: open ? said2.lines : [], linesPage: { page: open ? 1 : 0, pages: open ? 1 : 0 }, note: open ? said2.note : "", card: open ? said2.card : "", arm, menu: controls.menuOf };
    },
    pressLabelled(label) {
      const named = tileNamed(label, tilesNow());
      if (named?.tile.visible) {
        con.press(named.does);
        return true;
      }
      if (!open) return false;
      if (label === "Close") {
        setOpen(false, mount);
        return true;
      }
      return sm.pressLabelled(label);
    }
  };
  kitFront(con);
  return con;
}

// packages/sdk/src/grab-mark.ts
import * as THREE8 from "three";
var GRAB_MARK = {
  /** A hand this near the place to hold, in metres, has the ring; once there, it stays until this much further. */
  near: 0.35,
  leave: 0.04,
  /** The ring's middle line and half its width, in metres, how solid it is, and how solid the disc inside it. */
  open: { r: 0.046, w: 9e-3, solid: 0.55, fill: 0 },
  closed: { r: 0.03, w: 7e-3, solid: 0.95, fill: 0.45 },
  /** Seconds to come and go, and to close. */
  fade: 0.1,
  /** Closed, a squeeze still takes it this much further off, in metres, and another thing must be this much nearer: no flicker. */
  keep: 0.02,
  /** The one light buzz as it closes: how strong, and for how many milliseconds; and the seconds before another. */
  buzz: [0.15, 12],
  buzzAgain: 0.5,
  /** Metres a second: moving faster than this over the ground, nothing shows. */
  moving: 0.6,
  /** Things looked at closely for each hand each frame: the nearest few. */
  closely: 4
};
function ownBox(object, into = new THREE8.Box3()) {
  into.makeEmpty();
  object.updateWorldMatrix(true, true);
  const back3 = new THREE8.Matrix4().copy(object.matrixWorld).invert();
  const one2 = new THREE8.Box3();
  const own2 = new THREE8.Matrix4();
  object.traverse((o) => {
    const mesh = o;
    if (!mesh.geometry) return;
    if (mesh.boundingBox !== void 0) {
      if (!mesh.boundingBox) mesh.computeBoundingBox?.();
      if (mesh.boundingBox) one2.copy(mesh.boundingBox);
    } else {
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      one2.copy(mesh.geometry.boundingBox);
    }
    if (!one2.isEmpty()) into.union(one2.applyMatrix4(own2.multiplyMatrices(back3, mesh.matrixWorld)));
  });
  return into;
}
var back2 = new THREE8.Matrix4();
var spot2 = new THREE8.Vector3();
var middle = new THREE8.Vector3();
var AXES = ["x", "y", "z"];
function placeToHold(object, box2, grips, hand, into) {
  const m = object.matrixWorld;
  if (grips?.length) {
    let best = Infinity;
    for (const g of grips) {
      const far = spot2.set(g.x, g.y, g.z).applyMatrix4(m).distanceTo(hand);
      if (far < best) {
        best = far;
        into.copy(spot2);
      }
    }
    return best;
  }
  if (box2.isEmpty()) return into.setFromMatrixPosition(m).distanceTo(hand);
  back2.copy(m).invert();
  spot2.copy(hand).applyMatrix4(back2);
  box2.clampPoint(spot2, into);
  const e = m.elements;
  const long = (k) => Math.hypot(e[k * 4], e[k * 4 + 1], e[k * 4 + 2]);
  const { r } = GRAB_MARK.open;
  let all2 = 0.02 ** 2;
  AXES.forEach((axis, k) => void (all2 += ((spot2[axis] - into[axis]) * long(k)) ** 2));
  box2.getCenter(middle);
  AXES.forEach((axis, k) => {
    const size = long(k) || 1;
    const half = (box2.max[axis] - box2.min[axis]) / 2 * size;
    const from = ((spot2[axis] - into[axis]) * size) ** 2 / all2;
    const inset = r * (1 - from * Math.min(1, Math.max(0, (half - 0.06) / 0.06)));
    const most = Math.max(0, half - inset) / size;
    into[axis] = middle[axis] + Math.min(most, Math.max(-most, spot2[axis] - middle[axis]));
  });
  into.applyMatrix4(m);
  return box2.clampPoint(spot2, spot2).applyMatrix4(m).distanceTo(hand);
}
var AROUND = 48;
var RINGS = [[-1, 0, 0], [-0.35, 0, 1], [0.35, 0, 1], [0.8, 1, 0.45], [1.5, 1, 0]];
function createGrabMark(parent, accent) {
  const colour = new THREE8.Color(accent);
  const rows = RINGS.length;
  const count = 1 + AROUND + rows * AROUND;
  const at2 = new THREE8.BufferAttribute(new Float32Array(count * 3), 3);
  const shade = new THREE8.BufferAttribute(new Float32Array(count * 4), 4);
  const index = [];
  for (let i = 0; i < AROUND; i++) {
    const next = (i + 1) % AROUND;
    index.push(0, 1 + i, 1 + next);
    for (let r = 0; r < rows - 1; r++) {
      const [a, b] = [1 + AROUND * (r + 1) + i, 1 + AROUND * (r + 1) + next];
      index.push(a, a + AROUND, b, b, a + AROUND, b + AROUND);
    }
  }
  const geometry = new THREE8.BufferGeometry();
  geometry.setAttribute("position", at2);
  geometry.setAttribute("color", shade);
  geometry.setIndex(index);
  const mesh = new THREE8.Mesh(
    geometry,
    new THREE8.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, side: THREE8.DoubleSide, depthTest: false, depthWrite: false, fog: false, toneMapped: false })
  );
  mesh.name = "nswp-grab-mark";
  mesh.frustumCulled = false;
  mesh.renderOrder = 39;
  mesh.raycast = () => {
  };
  mesh.visible = false;
  parent.add(mesh);
  let drawn5 = -1;
  const shape = (k, size) => {
    const key = k * 10 + size;
    if (key === drawn5) return;
    drawn5 = key;
    const { open, closed } = GRAB_MARK;
    const mix = (of, by) => open[of] + (closed[of] - open[of]) * by;
    const [r, w, solid, fill] = [mix("r", size), mix("w", size), mix("solid", k), mix("fill", k)];
    const put = (i, out, turn3, dark, a) => {
      at2.setXYZ(i, Math.cos(turn3) * out, Math.sin(turn3) * out, 0);
      const light = dark ? 0 : 1;
      shade.setXYZW(i, colour.r * light, colour.g * light, colour.b * light, a);
    };
    put(0, 0, 0, 0, fill);
    for (let i = 0; i < AROUND; i++) {
      const turn3 = i / AROUND * Math.PI * 2;
      put(1 + i, r, turn3, 0, fill * 0.55);
      RINGS.forEach(([out, dark, a], row) => put(1 + AROUND * (row + 1) + i, r + w * out, turn3, dark, solid * a));
    }
    at2.needsUpdate = shade.needsUpdate = true;
  };
  let shown2 = 0;
  let close = 0;
  const front = new THREE8.Vector3(0, 0, 1);
  const toEye = new THREE8.Vector3();
  return {
    mesh,
    update(dt, eye2, on2, motion = true) {
      const step = dt / GRAB_MARK.fade;
      if (on2) {
        close = shown2 > 0 ? Math.min(1, Math.max(0, close + (on2.closed ? step : -step))) : on2.closed ? 1 : 0;
        mesh.position.copy(on2.at);
      }
      shown2 = Math.min(1, Math.max(0, shown2 + (on2 ? step : -step)));
      mesh.visible = shown2 > 0;
      if (!mesh.visible) return;
      shape(close, motion ? close : 0);
      mesh.material.opacity = shown2;
      if (toEye.copy(eye2).sub(mesh.position).lengthSq() > 1e-8) mesh.quaternion.setFromUnitVectors(front, toEye.normalize());
    },
    hide() {
      shown2 = 0;
      mesh.visible = false;
    },
    dispose() {
      mesh.removeFromParent();
      geometry.dispose();
      mesh.material.dispose();
    }
  };
}

// packages/sdk/src/panorama.ts
import * as THREE9 from "three";
var PANORAMA_VIEWS = [
  { forward: [0, 0, -1], up: [0, 1, 0] },
  { forward: [1, 0, 0], up: [0, 1, 0] },
  { forward: [0, 0, 1], up: [0, 1, 0] },
  { forward: [-1, 0, 0], up: [0, 1, 0] },
  { forward: [0, 1, 0], up: [0, 0, 1] },
  { forward: [0, -1, 0], up: [0, 0, -1] }
];
var panoramaWidth = (asked) => Math.min(4096, Math.max(256, Math.round((asked ?? 2048) / 2) * 2));
function paintPanorama(renderer, width) {
  const height = width / 2;
  const flatTarget = new THREE9.WebGLRenderTarget(width, height);
  flatTarget.texture.colorSpace = THREE9.SRGBColorSpace;
  const material = new THREE9.ShaderMaterial({
    uniforms: { face: { value: null }, forward: { value: new THREE9.Vector3() }, up: { value: new THREE9.Vector3() }, right: { value: new THREE9.Vector3() } },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
    fragmentShader: `uniform sampler2D face; uniform vec3 forward; uniform vec3 up; uniform vec3 right; varying vec2 vUv;
      void main(){
        float lon = (vUv.x - 0.5) * 6.283185307179586;
        float lat = (vUv.y - 0.5) * 3.141592653589793;
        vec3 dir = vec3(sin(lon) * cos(lat), sin(lat), -cos(lon) * cos(lat));
        float along = dot(dir, forward);
        // Only the directions this view is the best one for (with a hair of overlap).
        if (along < max(abs(dir.x), max(abs(dir.y), abs(dir.z))) - 0.0005) discard;
        vec2 p = vec2(dot(dir, right), dot(dir, up)) / along;
        gl_FragColor = texture2D(face, clamp(p * 0.5 + 0.5, 0.0, 1.0));
        #include <colorspace_fragment>
      }`,
    depthTest: false,
    depthWrite: false
  });
  const quad2 = new THREE9.Mesh(new THREE9.PlaneGeometry(2, 2), material);
  const quadScene = new THREE9.Scene();
  quadScene.add(quad2);
  const quadCamera = new THREE9.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  renderer.setRenderTarget(flatTarget);
  renderer.autoClear = true;
  renderer.clear();
  return {
    paint(face, view) {
      const v = PANORAMA_VIEWS[view];
      if (!v) return;
      material.uniforms.face.value = face;
      material.uniforms.forward.value.fromArray(v.forward);
      material.uniforms.up.value.fromArray(v.up);
      material.uniforms.right.value.crossVectors(material.uniforms.forward.value, material.uniforms.up.value);
      renderer.autoClear = false;
      renderer.setRenderTarget(flatTarget);
      renderer.render(quadScene, quadCamera);
    },
    async blob(quality = 0.82) {
      const pixels = new Uint8Array(width * height * 4);
      renderer.readRenderTargetPixels(flatTarget, 0, 0, width, height, pixels);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const g = canvas.getContext("2d");
      const image = g.createImageData(width, height);
      for (let y = 0; y < height; y++) image.data.set(pixels.subarray((height - 1 - y) * width * 4, (height - y) * width * 4), y * width * 4);
      g.putImageData(image, 0, 0);
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", quality));
      if (!blob) throw new Error("nswp-sdk: this browser couldn't encode the preview");
      return blob;
    },
    dispose() {
      flatTarget.dispose();
      material.dispose();
      quad2.geometry.dispose();
    }
  };
}

// packages/sdk/src/label-atlas.ts
import * as THREE10 from "three";

// packages/sdk/src/batch-put.ts
function batchPut(a, o, v) {
  const f = Math.fround(v);
  if (a[o] === f) return false;
  a[o] = f;
  return true;
}
function batchPut3(a, i, x, y, z) {
  const o = i * 3;
  const c0 = batchPut(a, o, x);
  const c1 = batchPut(a, o + 1, y);
  const c2 = batchPut(a, o + 2, z);
  return c0 || c1 || c2;
}
function batchPut4(a, i, x, y, z, w) {
  const o = i * 4;
  const c0 = batchPut(a, o, x);
  const c1 = batchPut(a, o + 1, y);
  const c2 = batchPut(a, o + 2, z);
  const c3 = batchPut(a, o + 3, w);
  return c0 || c1 || c2 || c3;
}
function batchPutMatrix(a, i, e) {
  const o = i * 16;
  let changed = false;
  for (let k = 0; k < 16; k++) {
    const f = Math.fround(e[k]);
    if (a[o + k] !== f) {
      a[o + k] = f;
      changed = true;
    }
  }
  return changed;
}

// packages/sdk/src/scene-frame.ts
var hooked = /* @__PURE__ */ new WeakMap();
var KEPT_MOST = 64;
function onSceneFrame(scene, run2) {
  hookScene(scene, "onBeforeRender", hooked, run2);
}
function hookScene(scene, key, lists, run2) {
  let runs = lists.get(scene);
  if (!runs) {
    const list = [];
    runs = list;
    lists.set(scene, list);
    const owns = [scene[key]];
    let depth = 0;
    const fire = function(...args) {
      if (depth > 0) {
        const older = owns[owns.length - 1 - depth];
        if (!older) return;
        const was = depth;
        depth = was + 1;
        try {
          older.apply(this, args);
        } finally {
          depth = was;
        }
        return;
      }
      depth = 1;
      try {
        owns[owns.length - 1].apply(this, args);
      } finally {
        depth = 0;
      }
      for (const r of list) r(args[0], scene, args[2]);
    };
    Object.defineProperty(scene, key, {
      configurable: true,
      enumerable: true,
      get: () => fire,
      set: (fn) => {
        if (fn === fire) {
          if (owns.length > 1) owns.pop();
          return;
        }
        owns.push(fn);
        if (owns.length > KEPT_MOST) owns.shift();
      }
    });
  }
  if (!runs.includes(run2)) runs.push(run2);
}
var ended = /* @__PURE__ */ new WeakMap();
var drawnOnly = /* @__PURE__ */ new WeakSet();
var sceneFrames = (scene) => ({
  before: [...hooked.get(scene) ?? []],
  after: (ended.get(scene) ?? []).filter((run2) => !drawnOnly.has(run2))
});
function onSceneFrameEnd(scene, run2) {
  hookScene(scene, "onAfterRender", ended, run2);
}
function onSceneDrawn(scene, run2) {
  drawnOnly.add(run2);
  onSceneFrameEnd(scene, run2);
}

// packages/sdk/src/label-atlas.ts
var ATLAS_PAGE = 2064;
var ATLAS_GUTTER = 4;
var ALIGN = 4;
var aligned = (n) => Math.ceil(n / ALIGN) * ALIGN;
var ShelfPacker = class {
  constructor(size = ATLAS_PAGE) {
    this.size = size;
  }
  size;
  shelves = [];
  /** The top of the space under the last shelf. */
  get top() {
    const last = this.shelves[this.shelves.length - 1];
    return last ? last.y + last.h : 0;
  }
  /** Whether nothing is on the page. */
  get empty() {
    return this.shelves.length === 0;
  }
  place(w, h) {
    if (w <= 0 || h <= 0 || w > this.size || h > this.size) return null;
    let fit = null;
    for (const shelf of this.shelves) {
      if (shelf.h < h || fit && fit.shelf.h <= shelf.h) continue;
      const span = shelf.spans.findIndex((s) => !s.used && s.w >= w);
      if (span >= 0) fit = { shelf, span };
      else if (this.size - shelf.end >= w) fit = { shelf, span: -1 };
    }
    const fresh = this.top + h <= this.size;
    if (!fit || fit.shelf.h > h * 1.5 && fresh) {
      if (!fresh) return fit ? this.take(fit.shelf, fit.span, w, h) : null;
      const shelf = { y: this.top, h, spans: [], end: 0 };
      this.shelves.push(shelf);
      return this.take(shelf, -1, w, h);
    }
    return this.take(fit.shelf, fit.span, w, h);
  }
  take(shelf, at2, w, h) {
    if (at2 < 0) {
      shelf.spans.push({ x: shelf.end, w, used: true });
      shelf.end += w;
      return { x: shelf.end - w, y: shelf.y, w, h };
    }
    const span = shelf.spans[at2];
    if (span.w > w) shelf.spans.splice(at2 + 1, 0, { x: span.x + w, w: span.w - w, used: false });
    span.w = w;
    span.used = true;
    return { x: span.x, y: shelf.y, w, h };
  }
  free(rect) {
    const s = this.shelves.findIndex((sh) => sh.y === rect.y);
    const shelf = this.shelves[s];
    if (!shelf) return;
    const i = shelf.spans.findIndex((sp) => sp.x === rect.x && sp.used);
    if (i < 0) return;
    shelf.spans[i].used = false;
    const next = shelf.spans[i + 1];
    if (next && !next.used) {
      shelf.spans[i].w += next.w;
      shelf.spans.splice(i + 1, 1);
    }
    const before = shelf.spans[i - 1];
    if (before && !before.used) {
      before.w += shelf.spans[i].w;
      shelf.spans.splice(i, 1);
    }
    while (shelf.spans.length && !shelf.spans[shelf.spans.length - 1].used) shelf.end = shelf.spans.pop().x;
    while (this.shelves.length && this.shelves[this.shelves.length - 1].spans.length === 0) this.shelves.pop();
  }
};
var VERTEX = (
  /* glsl */
  `
attribute vec4 labelUv;
attribute vec4 labelLook;
attribute vec4 labelTint;
varying vec2 vLabelUv;
varying vec4 vLabelTint;
#include <common>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLabelUv = mix( labelUv.xy, labelUv.zw, uv );
	vLabelTint = labelTint;
	// three's sprite.glsl, with the instance's world matrix for the sprite's: its middle, its size, facing the eye.
	vec4 mvPosition = viewMatrix * vec4( instanceMatrix[ 3 ].xyz, 1.0 );
	vec2 scale = vec2( length( instanceMatrix[ 0 ].xyz ), length( instanceMatrix[ 1 ].xyz ) );
	if ( labelLook.w < 0.5 ) {
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	}
	vec2 alignedPosition = ( position.xy - ( labelLook.xy - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( labelLook.z ) * alignedPosition.x - sin( labelLook.z ) * alignedPosition.y;
	rotatedPosition.y = sin( labelLook.z ) * alignedPosition.x + cos( labelLook.z ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}
`
);
var FRAGMENT = (
  /* glsl */
  `
uniform sampler2D atlas;
varying vec2 vLabelUv;
varying vec4 vLabelTint;
#include <common>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vLabelTint;
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	diffuseColor *= texture2D( atlas, vLabelUv );
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}
`
);
var flagsOf = (m) => (m.depthTest ? 1 : 0) | (m.depthWrite ? 2 : 0) | (m.transparent ? 4 : 0) | (m.fog ? 8 : 0) | (m.toneMapped ? 16 : 0);
var AtlasBatch = class {
  constructor(scene, page, state) {
    this.scene = scene;
    this.page = page;
    this.state = state;
    const uniforms = THREE10.UniformsUtils.merge([THREE10.UniformsLib.fog]);
    uniforms.atlas = { value: page.texture };
    this.material = new THREE10.ShaderMaterial({
      name: "nswp label atlas",
      uniforms,
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      depthTest: (state.flags & 1) !== 0,
      depthWrite: (state.flags & 2) !== 0,
      transparent: (state.flags & 4) !== 0,
      fog: (state.flags & 8) !== 0,
      toneMapped: (state.flags & 16) !== 0,
      blending: state.blending,
      clipping: true
    });
    this.holder.name = "nswp-label-batch";
    this.holder.renderOrder = state.groupOrder;
    this.holder.matrixAutoUpdate = false;
    this.holder.matrixWorldAutoUpdate = false;
    this.mesh = this.makeMesh(16);
  }
  scene;
  page;
  state;
  holder = new THREE10.Group();
  mesh;
  material;
  /** This frame's labels in it, farthest first once written. */
  members = [];
  capacity = 0;
  uv;
  look;
  tint;
  sphere = new THREE10.Sphere();
  makeMesh(capacity) {
    const geometry = new THREE10.BufferGeometry();
    geometry.setAttribute("position", new THREE10.BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3));
    geometry.setAttribute("uv", new THREE10.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    const attribute = () => new THREE10.InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(THREE10.DynamicDrawUsage);
    this.uv = attribute();
    this.look = attribute();
    this.tint = attribute();
    geometry.setAttribute("labelUv", this.uv);
    geometry.setAttribute("labelLook", this.look);
    geometry.setAttribute("labelTint", this.tint);
    const mesh = new THREE10.InstancedMesh(geometry, this.material, capacity);
    mesh.name = `nswp label atlas page ${this.page.index}`;
    mesh.instanceMatrix.setUsage(THREE10.DynamicDrawUsage);
    mesh.count = 0;
    mesh.visible = false;
    mesh.frustumCulled = false;
    mesh.raycast = () => {
    };
    mesh.matrixAutoUpdate = false;
    mesh.matrixWorldAutoUpdate = false;
    mesh.renderOrder = this.state.renderOrder;
    mesh.layers.mask = this.state.layers;
    mesh.userData.nswpNoHit = true;
    mesh.boundingSphere = this.sphere;
    this.capacity = capacity;
    return mesh;
  }
  /** Write this frame's labels in, the farthest first (three's order for things seen through), and say how many. */
  write() {
    const m = this.members;
    const n = m.length;
    for (let i = 1; i < n; i++) {
      const l = m[i];
      let j = i - 1;
      while (j >= 0 && (m[j].depth < l.depth || m[j].depth === l.depth && m[j].id > l.id)) {
        m[j + 1] = m[j];
        j--;
      }
      m[j + 1] = l;
    }
    if (n > this.capacity) {
      let capacity = this.capacity;
      while (capacity < n) capacity *= 2;
      this.holder.remove(this.mesh);
      this.mesh.geometry.dispose();
      this.mesh.dispose();
      this.mesh = this.makeMesh(capacity);
    }
    if (!this.mesh.parent) this.holder.add(this.mesh);
    const mesh = this.mesh;
    const matrices2 = mesh.instanceMatrix.array;
    const uv = this.uv.array;
    const look2 = this.look.array;
    const tint = this.tint.array;
    let changed = mesh.count !== n;
    let cx = 0;
    let cy = 0;
    let cz = 0;
    for (let i = 0; i < n; i++) {
      const label = m[i];
      const e = label.matrixWorld.elements;
      if (batchPutMatrix(matrices2, i, e)) changed = true;
      cx += e[12];
      cy += e[13];
      cz += e[14];
      const s = label.slot;
      const p = s.page.texture.image.width;
      const left = (s.rect.x + s.padX) / p;
      const top = 1 - (s.rect.y + s.padY) / p;
      changed = batchPut4(uv, i, left, top - s.h / p, left + s.w / p, top) || changed;
      const mat = label.material;
      changed = batchPut4(look2, i, label.center.x, label.center.y, mat.rotation, mat.sizeAttenuation ? 1 : 0) || changed;
      changed = batchPut4(tint, i, mat.color.r, mat.color.g, mat.color.b, mat.opacity) || changed;
    }
    mesh.count = n;
    mesh.visible = n > 0;
    if (!n || !changed) return;
    this.sphere.center.set(cx / n, cy / n, cz / n);
    let r = 0;
    for (let i = 0; i < n; i++) {
      const e = m[i].matrixWorld.elements;
      const half = Math.hypot(Math.hypot(e[0], e[1], e[2]), Math.hypot(e[4], e[5], e[6])) / 2;
      r = Math.max(r, Math.hypot(e[12] - this.sphere.center.x, e[13] - this.sphere.center.y, e[14] - this.sphere.center.z) + half);
    }
    this.sphere.radius = r;
    for (const a of [mesh.instanceMatrix, this.uv, this.look, this.tint]) {
      a.clearUpdateRanges();
      a.addUpdateRange(0, n * a.itemSize);
      a.needsUpdate = true;
    }
  }
  dispose() {
    this.holder.removeFromParent();
    this.mesh.geometry.dispose();
    this.mesh.dispose();
    this.material.dispose();
  }
};
var AtlasLabel = class extends THREE10.Sprite {
  constructor(atlas, text, maker, params) {
    const canvas = document.createElement("canvas");
    maker.paint(canvas, text);
    const map = new THREE10.CanvasTexture(canvas);
    map.colorSpace = THREE10.SRGBColorSpace;
    super(new THREE10.SpriteMaterial({ map, ...params }));
    this.atlas = atlas;
    this.maker = maker;
    this.canvas = canvas;
    this.text = text;
    this.shown = this.material.visible;
    Object.defineProperty(this.material, "visible", {
      configurable: true,
      enumerable: true,
      get: () => this.slot ? false : this.shown,
      set: (v) => {
        this.shown = v;
      }
    });
    maker.shape(this, canvas);
    this.material.addEventListener("dispose", () => atlas.remove(this));
    this.addEventListener("added", () => atlas.notice(this));
    atlas.add(this);
  }
  atlas;
  maker;
  canvas;
  text;
  slot = null;
  /** Its rectangle is to be sent again. */
  dirty = false;
  /** How far it is along the camera's view this frame: the farthest are drawn first. */
  depth = 0;
  /** What its material's `visible` was last set to: three reads `false` while the atlas draws it. */
  shown = true;
  /** The mesh it went in last frame, and the state that chose it. */
  batch = null;
  state = { flags: -1, blending: THREE10.NormalBlending, renderOrder: 0, groupOrder: 0, layers: 0 };
  /** Its words drawn again: its own rectangle repainted, or a new one where it no longer fits its own. */
  setText(text) {
    this.text = text;
    repaint(this, this.maker, this.canvas, text);
    this.atlas.redrawn(this);
  }
  updateMatrixWorld(force) {
    super.updateMatrixWorld(force);
    if (this.slot) this.atlas.notice(this);
  }
  /** On a page (its material then reads hidden), the atlas draws it: three passes over it (hidden-skip.ts). */
  intersectsFrustum(frustum) {
    return this.material.visible !== false && super.intersectsFrustum(frustum);
  }
};
var LabelAtlas = class {
  constructor(pageSize = ATLAS_PAGE) {
    this.pageSize = pageSize;
  }
  pageSize;
  pages = [];
  labels = [];
  scenes = /* @__PURE__ */ new WeakMap();
  hooked = /* @__PURE__ */ new WeakSet();
  renderer = null;
  watched = /* @__PURE__ */ new WeakSet();
  scratch = null;
  scratchTexture = null;
  at = new THREE10.Vector2();
  /** A label placed on a page, or left to draw itself where it is too big for one. */
  add(label) {
    this.labels.push(label);
    this.place(label);
  }
  remove(label) {
    const i = this.labels.indexOf(label);
    if (i < 0) return;
    this.labels.splice(i, 1);
    this.unplace(label);
  }
  /** Its canvas changed: kept in its rectangle where it still fits, else moved to one that does. */
  redrawn(label) {
    if (!this.labels.includes(label)) return;
    const s = label.slot;
    const w = label.canvas.width;
    const h = label.canvas.height;
    if (s && w <= s.rect.w - 2 * s.padX && h <= s.rect.h - 2 * s.padY) {
      s.w = w;
      s.h = h;
      label.dirty = true;
      return;
    }
    this.unplace(label);
    this.place(label);
  }
  place(label) {
    const w = label.canvas.width;
    const h = label.canvas.height;
    const size = this.pageSize;
    if (!(w > 0 && h > 0 && w <= size && h <= size)) return;
    const padX = w + 2 * ATLAS_GUTTER <= size ? ATLAS_GUTTER : 0;
    const padY = h + 2 * ATLAS_GUTTER <= size ? ATLAS_GUTTER : 0;
    const rw = padX ? Math.min(size, aligned(w + 2 * padX)) : w;
    const rh = padY ? Math.min(size, aligned(h + 2 * padY)) : h;
    for (const page of [...this.pages, null]) {
      const p = page ?? this.newPage();
      const rect = p.packer.place(rw, rh);
      if (!rect) continue;
      label.slot = { page: p, rect, padX, padY, w, h };
      label.dirty = true;
      return;
    }
  }
  unplace(label) {
    if (!label.slot) return;
    label.slot.page.packer.free(label.slot.rect);
    label.slot = null;
    label.dirty = false;
    label.batch = null;
  }
  newPage() {
    const size = this.pageSize;
    const texture = new THREE10.DataTexture(null, size, size, THREE10.RGBAFormat, THREE10.UnsignedByteType);
    texture.colorSpace = THREE10.SRGBColorSpace;
    texture.flipY = true;
    texture.unpackAlignment = 4;
    texture.magFilter = THREE10.LinearFilter;
    texture.minFilter = THREE10.LinearMipmapLinearFilter;
    texture.generateMipmaps = true;
    texture.source.dataReady = false;
    texture.name = `nswp label atlas page ${this.pages.length}`;
    texture.needsUpdate = true;
    const page = { index: this.pages.length, texture, packer: new ShelfPacker(size) };
    this.pages.push(page);
    return page;
  }
  /** A label is in the world: its scene is drawn through the atlas from now on. */
  notice(label) {
    let root = label;
    while (root.parent) root = root.parent;
    if (root.isScene) this.hook(root);
  }
  /**
   * Each time the scene is drawn, after three has worked out where everything is and before it chooses what to draw:
   * three's `scene.onBeforeRender`. A world's own is kept and called first, set before or after.
   */
  hook(scene) {
    if (this.hooked.has(scene)) return;
    this.hooked.add(scene);
    onSceneFrame(scene, (renderer, _scene, camera) => this.frame(renderer, scene, camera));
  }
  /** The meshes drawing this scene's labels (for tests and the draw-budget trial). */
  batchesOf(scene) {
    return [...this.scenes.get(scene)?.batches.values() ?? []];
  }
  /** One drawing of `scene` by `camera`: rectangles sent where words changed, and every visible label put in its mesh. */
  frame(renderer, scene, camera) {
    this.send(renderer);
    let own2 = this.scenes.get(scene);
    if (!own2) {
      const root = new THREE10.Group();
      root.name = "nswp-label-atlas";
      root.matrixAutoUpdate = false;
      root.matrixWorldAutoUpdate = false;
      root.userData.nswpNoHit = true;
      own2 = { root, batches: /* @__PURE__ */ new Map() };
      this.scenes.set(scene, own2);
    }
    if (own2.root.parent !== scene) scene.add(own2.root);
    for (const b of own2.batches.values()) b.members.length = 0;
    const c = camera.matrixWorld.elements;
    for (const label of this.labels) {
      const slot = label.slot;
      if (!slot || !label.visible || !label.shown || !(label.material.opacity > 0)) continue;
      let o = label.parent;
      let group = null;
      let top = label;
      for (; o; o = o.parent) {
        if (!o.visible) break;
        if (group === null && o.isGroup) group = o.renderOrder;
        top = o;
      }
      if (o || top !== scene) continue;
      const batch = this.batchFor(own2, scene, label, slot.page, group ?? 0);
      const e = label.matrixWorld.elements;
      label.depth = -((e[12] - c[12]) * c[8] + (e[13] - c[13]) * c[9] + (e[14] - c[14]) * c[10]);
      batch.members.push(label);
    }
    for (const b of own2.batches.values()) {
      if (!b.holder.parent) own2.root.add(b.holder);
      b.write();
    }
  }
  batchFor(own2, scene, label, page, groupOrder) {
    const m = label.material;
    const s = label.state;
    const flags = flagsOf(m);
    const b = label.batch;
    if (b && b.scene === scene && b.page === page && s.flags === flags && s.blending === m.blending && s.renderOrder === label.renderOrder && s.groupOrder === groupOrder && s.layers === label.layers.mask) return b;
    s.flags = flags;
    s.blending = m.blending;
    s.renderOrder = label.renderOrder;
    s.groupOrder = groupOrder;
    s.layers = label.layers.mask;
    const key = `${page.index}:${flags}:${s.blending}:${s.renderOrder}:${groupOrder}:${s.layers}`;
    let batch = own2.batches.get(key);
    if (!batch) {
      batch = new AtlasBatch(scene, page, { ...s });
      own2.batches.set(key, batch);
    }
    label.batch = batch;
    return batch;
  }
  /** Every label's rectangle whose words changed, sent on its own; a page's smaller pictures made once, after its last. */
  send(renderer) {
    if (renderer !== this.renderer) {
      this.renderer = renderer;
      for (const l of this.labels) if (l.slot) l.dirty = true;
    }
    const canvas = renderer.domElement;
    if (canvas && !this.watched.has(canvas)) {
      this.watched.add(canvas);
      canvas.addEventListener?.("webglcontextrestored", () => {
        for (const l of this.labels) if (l.slot) l.dirty = true;
      });
    }
    let last = null;
    for (const l of this.labels) if (l.dirty && l.slot) (last ??= /* @__PURE__ */ new Map()).set(l.slot.page, l);
    if (!last) return;
    for (const l of this.labels) {
      if (!l.dirty || !l.slot) continue;
      const { page, rect } = l.slot;
      const scratch2 = this.paint(l);
      page.texture.mipmapsAutoUpdate = last.get(page) === l;
      renderer.copyTextureToTexture(scratch2, page.texture, null, this.at.set(rect.x, page.texture.image.height - rect.y - rect.h));
      page.texture.mipmapsAutoUpdate = true;
      l.dirty = false;
    }
  }
  /** A label's rectangle, drawn on a canvas of its size: its canvas, and its edges drawn again into the gutter. */
  paint(label) {
    const s = label.slot;
    const c = this.scratch ??= document.createElement("canvas");
    const texture = this.scratchTexture ??= new THREE10.CanvasTexture(c);
    c.width = s.rect.w;
    c.height = s.rect.h;
    const g = c.getContext("2d");
    g.clearRect(0, 0, c.width, c.height);
    g.imageSmoothingEnabled = false;
    const src = label.canvas;
    const { padX, padY, w, h } = s;
    g.drawImage(src, padX, padY);
    const below = s.rect.h - padY - h;
    if (padY) g.drawImage(src, 0, 0, w, 1, padX, 0, w, padY);
    if (below > 0) g.drawImage(src, 0, h - 1, w, 1, padX, padY + h, w, below);
    const right = s.rect.w - padX - w;
    if (padX) g.drawImage(c, padX, 0, 1, s.rect.h, 0, 0, padX, s.rect.h);
    if (right > 0) g.drawImage(c, padX + w - 1, 0, 1, s.rect.h, padX + w, 0, right, s.rect.h);
    return texture;
  }
};
var labelAtlas = new LabelAtlas();
var makers = /* @__PURE__ */ new WeakMap();
function makeLabel(text, maker, params, opts = {}, atlas = labelAtlas) {
  if (opts.atlas !== false) return new AtlasLabel(atlas, text, maker, params);
  const canvas = document.createElement("canvas");
  maker.paint(canvas, text);
  const map = new THREE10.CanvasTexture(canvas);
  map.colorSpace = THREE10.SRGBColorSpace;
  const sprite = new THREE10.Sprite(new THREE10.SpriteMaterial({ map, ...params }));
  maker.shape(sprite, canvas);
  makers.set(sprite, { maker, text });
  return sprite;
}
function setLabelText(sprite, text) {
  if (sprite instanceof AtlasLabel) {
    if (sprite.text !== text) sprite.setText(text);
    return true;
  }
  const own2 = makers.get(sprite);
  const map = sprite.material.map;
  if (!own2 || !map) return false;
  if (own2.text === text) return true;
  own2.text = text;
  repaint(sprite, own2.maker, map.image, text);
  return true;
}
function repaint(sprite, maker, canvas, text) {
  const w = canvas.width;
  const h = canvas.height;
  maker.paint(canvas, text);
  maker.shape(sprite, canvas);
  const was = sprite.material.map;
  if (canvas.width === w && canvas.height === h) {
    was.needsUpdate = true;
    return;
  }
  const map = new THREE10.CanvasTexture(canvas);
  map.colorSpace = was.colorSpace;
  sprite.material.map = map;
  sprite.material.needsUpdate = true;
  was.dispose();
}

// packages/sdk/src/warm.ts
var WARM = {
  /** The longest the warm waits for the browser to finish compiling, in ms: past it, the rest is left to the first frame. */
  withinMs: 3e3,
  /**
   * The longest `holdUntilWarm` keeps the held hands and controllers undrawn, in ms. A visitor entering a headset who
   * sees no hands reads it as broken, so past this they are shown and the rest of their programs is made in a frame.
   */
  handsWithinMs: 150,
  /**
   * The longest `holdUntilWarm` keeps a hall's doorways, each kind of the doors' shared draws (veils, lights, frames)
   * and a door's offer tiles undrawn, in ms: a visitor looks at the hall first, and bare doors for half a second (81 to
   * 473 ms at a Quest's speed, uncapped) read as broken. Past it they are shown, and what three hadn't finished is made
   * in a frame: a shorter hitch than before, the browser having compiled for this long already.
   */
  doorsWithinMs: 200
};
async function warmPrograms(renderer, scene, camera, within = WARM.withinMs) {
  const start = performance.now();
  const before = renderer.info?.programs?.length ?? 0;
  const counted = (whole3) => ({ programs: Math.max(0, (renderer.info?.programs?.length ?? 0) - before), ms: performance.now() - start, whole: whole3 });
  if (renderer.xr?.isPresenting) return counted(false);
  if (starsHeld()) {
    const before2 = warming.get(scene) ?? Promise.resolve();
    let last = true;
    const mine = before2.then(async () => void (last = renderer.xr?.isPresenting ? false : await warmInPieces(renderer, scene, camera, within)));
    warming.set(scene, mine);
    await mine;
    noteWorld("open", { step: "shaders", result: last ? "ok" : "slow", ms: performance.now() - start });
    return counted(last);
  }
  let whole2 = true;
  try {
    if (scene.isScene) {
      scene.updateMatrixWorld();
      labelAtlas.frame(renderer, scene, camera);
    }
    const parallel = renderer.extensions?.has?.("KHR_parallel_shader_compile") ?? true;
    const made2 = parallel && typeof renderer.compileAsync === "function" ? renderer.compileAsync(scene, camera) : Promise.resolve(renderer.compile(scene, camera));
    let timer2;
    const late = new Promise((done) => timer2 = setTimeout(() => done("late"), Math.max(0, within)));
    whole2 = await Promise.race([made2, late]) !== "late";
    clearTimeout(timer2);
  } catch {
    noteWorld("open", { step: "shaders", result: "failed", ms: performance.now() - start });
    return counted(false);
  }
  const seen = /* @__PURE__ */ new Set();
  scene.traverse((o) => {
    const m = o.material;
    for (const material of Array.isArray(m) ? m : m ? [m] : []) seen.add(material);
  });
  for (const material of seen) {
    const program = renderer.properties.get(material).currentProgram;
    if (!program) continue;
    if (program.isReady?.() === false) {
      whole2 = false;
      continue;
    }
    try {
      program.getUniforms?.();
    } catch {
    }
  }
  noteWorld("open", { step: "shaders", result: whole2 ? "ok" : "slow", ms: performance.now() - start });
  return counted(whole2);
}
var warming = /* @__PURE__ */ new WeakMap();
var warmedHere = /* @__PURE__ */ new WeakSet();
var PIECE = { programs: 6, things: 24 };
var piecesMade = 0;
var piecesMs = 0;
var warmedInPieces = () => ({ pieces: piecesMade, ms: Math.round(piecesMs) });
var wayOf = (o) => {
  const x = o;
  return [x.isInstancedMesh && (x.instanceColor ? "many, coloured" : "many"), x.isBatchedMesh && "batch", x.isSkinnedMesh && "skin", x.receiveShadow && "shadow", x.geometry?.morphAttributes && Object.keys(x.geometry.morphAttributes).length > 0 && "morph"].filter(Boolean).join(" ");
};
async function warmInPieces(renderer, scene, camera, within) {
  let whole2 = true;
  const parallel = renderer.extensions?.has?.("KHR_parallel_shader_compile") ?? true;
  const until = performance.now() + Math.max(0, within);
  const check = (material) => {
    const { programs, currentProgram } = renderer.properties.get(material);
    const all2 = programs?.size ? [...programs.values()] : currentProgram ? [currentProgram] : [];
    if (all2.some((p) => p.isReady?.() === false)) return false;
    for (const program of all2) {
      try {
        program.getUniforms?.();
      } catch {
      }
    }
    return true;
  };
  try {
    await pauseForStars();
    if (scene.isScene && !warmedHere.has(scene)) {
      warmedHere.add(scene);
      scene.updateMatrixWorld();
      labelAtlas.frame(renderer, scene, camera);
      await pauseForStars();
      const { before, after } = sceneFrames(scene);
      for (const run2 of [...before, ...after]) {
        try {
          run2(renderer, scene, camera);
        } catch {
        }
      }
      await pauseForStars();
    }
    const things = [];
    scene.traverse((o) => {
      if (materialsOf(o).length && !warmedHere.has(o)) things.push(o);
    });
    const seen = /* @__PURE__ */ new Map();
    const most = parallel ? PIECE.programs : 1;
    for (let i = 0; i < things.length; ) {
      const some = [];
      const fresh = /* @__PURE__ */ new Set();
      for (let made2 = 0; i < things.length && made2 < most && some.length < PIECE.things; i++) {
        const o = things[i];
        const way2 = wayOf(o);
        some.push(o);
        for (const material of materialsOf(o)) {
          const ways = seen.get(material) ?? /* @__PURE__ */ new Set();
          seen.set(material, ways);
          if (ways.has(way2)) continue;
          ways.add(way2);
          fresh.add(material);
          made2++;
        }
      }
      const piece = { traverse: (fn) => some.forEach(fn), traverseVisible: () => {
      } };
      const from = performance.now();
      renderer.compile(piece, camera, scene);
      for (const o of some) warmedHere.add(o);
      if (!parallel) for (const material of fresh) check(material);
      piecesMade++;
      piecesMs += performance.now() - from;
      await pauseForStars();
    }
    if (parallel) {
      for (const material of seen.keys()) {
        while (!check(material)) {
          if (performance.now() >= until) {
            whole2 = false;
            break;
          }
          await new Promise((next) => setTimeout(next, 10));
        }
        await pauseForStars();
      }
    }
    const pictures = /* @__PURE__ */ new Set();
    for (const o of things) for (const material of materialsOf(o)) if (seenFrom(o, scene)) picturesOf(material, pictures);
    for (const picture of pictures) {
      if (renderer.xr?.isPresenting || performance.now() >= until) break;
      renderer.initTexture(picture);
      await pauseForStars();
    }
  } catch {
    return false;
  }
  return whole2;
}
var seenFrom = (o, top) => {
  for (let at2 = o; at2 && at2 !== top; at2 = at2.parent) if (!at2.visible) return false;
  return true;
};
function picturesOf(material, into) {
  const add = (v) => {
    const t = v;
    if (!t?.isTexture || t.isVideoTexture || t.isRenderTargetTexture || !(t.version > 0)) return;
    const image = t.image;
    if (image && image.complete !== false) into.add(t);
  };
  for (const v of Object.values(material)) if (v && typeof v === "object") add(v);
  const { uniforms } = material;
  if (uniforms) for (const u of Object.values(uniforms)) add(u?.value);
}
var materialsOf = (o) => !(o.isMesh || o.isPoints || o.isLine || o.isSprite) || !o.material ? [] : Array.isArray(o.material) ? o.material.filter(Boolean) : [o.material];
function holdUntilWarm(object, o = {}) {
  if (held.has(object)) return;
  const own2 = Object.getOwnPropertyDescriptor(object, "visible");
  if (own2 && !("value" in own2)) return;
  const within = Math.max(0, o.withinMs ?? WARM.withinMs);
  const hold = { object, wanted: object.visible !== false, warming: false, cap: null, until: performance.now() + within };
  held.set(object, hold);
  hold.cap = setTimeout(() => release(hold), within);
  Object.defineProperty(object, "visible", {
    configurable: true,
    enumerable: true,
    get: () => false,
    set: (v) => void (hold.wanted = v)
  });
  look();
  queueMicrotask(look);
  timer ??= setInterval(look, 50);
}
function heldUntilWarm() {
  return held.size;
}
var held = /* @__PURE__ */ new Map();
var timer = null;
var hooked2 = /* @__PURE__ */ new WeakSet();
var sceneHolding = (o) => {
  let top = o;
  while (top.parent) top = top.parent;
  return top.isScene ? top : null;
};
var release = (hold) => {
  if (held.get(hold.object) !== hold) return;
  held.delete(hold.object);
  if (hold.cap) clearTimeout(hold.cap);
  delete hold.object.visible;
  hold.object.visible = hold.wanted;
  if (!held.size && timer) {
    clearInterval(timer);
    timer = null;
  }
};
var look = () => {
  for (const hold of held.values()) {
    const scene = sceneHolding(hold.object);
    if (scene && !hooked2.has(scene)) {
      hooked2.add(scene);
      onSceneFrame(scene, pump);
    }
  }
};
var materialsIn = (o) => {
  const seen = /* @__PURE__ */ new Set();
  o.traverse((x) => {
    const m = x.material;
    if (!(x.isMesh || x.isPoints || x.isLine || x.isSprite)) return;
    for (const material of Array.isArray(m) ? m : m ? [m] : []) seen.add(material);
  });
  return [...seen];
};
var programOf = (renderer, m) => renderer.properties.get(m).currentProgram;
var pump = (renderer, scene, camera) => {
  if (!held.size) return;
  const r = renderer;
  for (const hold of [...held.values()]) {
    if (sceneHolding(hold.object) !== scene) continue;
    if (performance.now() >= hold.until) {
      release(hold);
      continue;
    }
    if (hold.warming) continue;
    const materials2 = materialsIn(hold.object);
    const unmade = materials2.filter((m) => !programOf(r, m));
    const parallel = r.extensions?.has?.("KHR_parallel_shader_compile") ?? false;
    if (!unmade.length || !parallel || typeof r.compileAsync !== "function") {
      release(hold);
      continue;
    }
    hold.warming = true;
    setTimeout(() => {
      if (held.get(hold.object) !== hold) return;
      let made2;
      try {
        made2 = r.compileAsync(hold.object, camera, scene);
      } catch {
        return release(hold);
      }
      made2.then(() => {
        for (const m of materials2) {
          const program = programOf(r, m);
          if (!program || program.isReady?.() === false) continue;
          try {
            program.getUniforms?.();
          } catch {
          }
        }
      }).catch(() => {
      }).finally(() => release(hold));
    }, 0);
  }
};

// packages/sdk/src/arrival-time.ts
var ARRIVAL_TIMED = {
  /** Long tasks are added up this long after the first picture, in ms, and are never said to be more. */
  busyForMs: 1e4,
  /** A browser tells of a long task a little after it: waited for, in ms. */
  toldWithinMs: 600
};
var arrivalFigures = /* @__PURE__ */ new Map();
var arrivalListeners = /* @__PURE__ */ new Set();
var arrivalWatched = false;
var arrivalWaited = 0;
function arrivalWaits() {
  arrivalWaited++;
  let said = false;
  return () => {
    if (!said) arrivalWaited--;
    said = true;
  };
}
function onArrivalTimed(run2) {
  for (const [figure, ms2] of arrivalFigures) run2(figure, ms2);
  arrivalListeners.add(run2);
  return () => void arrivalListeners.delete(run2);
}
function arrivalTold(figure, ms2) {
  if (arrivalFigures.has(figure)) return;
  const whole2 = Math.max(0, Math.round(ms2));
  arrivalFigures.set(figure, whole2);
  noteWorld("arrival", { [figure]: whole2 });
  try {
    performance.mark(`nswp-arrival:${figure}`, { detail: whole2 });
  } catch {
  }
  for (const run2 of arrivalListeners) {
    try {
      run2(figure, whole2);
    } catch {
    }
  }
}
function arrivalStart() {
  const [opened] = performance.getEntriesByType?.("navigation") ?? [];
  return opened?.activationStart ?? 0;
}
var arrivalSessions = /* @__PURE__ */ new WeakSet();
function arrivedInSession(session) {
  arrivalSessions.add(session);
}
function timeArrival(renderer, scene, camera) {
  if (arrivalWatched || !scene.isScene || typeof document === "undefined") return;
  arrivalWatched = true;
  const ahead = () => document.prerendering === true;
  let unseen = document.hidden && !ahead();
  const looked = () => {
    if (document.hidden && !ahead()) unseen = true;
  };
  document.addEventListener("visibilitychange", looked);
  let counting;
  const countBusy = () => {
    clearTimeout(counting);
    const from = performance.now();
    counting = setTimeout(() => {
      over = true;
      document.removeEventListener("visibilitychange", looked);
      for (const e of tasks?.takeRecords() ?? []) long.push(e);
      tasks?.disconnect();
      if (!tasks || unseen) return;
      arrivalTold("busy", Math.min(ARRIVAL_TIMED.busyForMs, long.reduce((sum, e) => sum + (e.startTime >= from && e.startTime < from + ARRIVAL_TIMED.busyForMs ? e.duration : 0), 0)));
    }, ARRIVAL_TIMED.busyForMs + ARRIVAL_TIMED.toldWithinMs);
  };
  const long = [];
  let tasks = null;
  try {
    if (PerformanceObserver.supportedEntryTypes.includes("longtask")) {
      tasks = new PerformanceObserver((list) => void long.push(...list.getEntries()));
      tasks.observe({ type: "longtask" });
    }
  } catch {
    tasks = null;
  }
  let over = false;
  let drawn5 = false;
  let inHeadset2 = false;
  onSceneDrawn(scene, (_, __, through) => {
    if (over || inHeadset2 || arrivalWaited > 0) return;
    const presenting = renderer.xr.isPresenting;
    if (through !== (presenting ? renderer.xr.getCamera() : camera)) return;
    if (drawn5 && !presenting) return;
    const took = performance.now() - arrivalStart();
    if (!drawn5) {
      drawn5 = true;
      if (!unseen || presenting) arrivalTold("drawn", took);
    }
    if (presenting) {
      inHeadset2 = true;
      const session = renderer.xr.getSession();
      const carried = !!session && arrivalSessions.has(session);
      const pressed = !carried && navigator.userActivation?.hasBeenActive === true;
      if (pressed) return;
      unseen = false;
      arrivalTold("headset", took);
    }
    countBusy();
  });
}

// packages/sdk/src/hidden-skip.ts
function hiddenSkipFrustum(frustum) {
  const material = this.material;
  if (material && !Array.isArray(material) && material.visible === false) return false;
  return Object.getPrototypeOf(this).intersectsFrustum.call(this, frustum);
}
function skipWhileHidden(object) {
  const o = object;
  if (typeof o.intersectsFrustum !== "function" || o.isSkinnedMesh || o.isBatchedMesh) return object;
  o.intersectsFrustum = hiddenSkipFrustum;
  return object;
}

// packages/sdk/src/vr-place.ts
var VR_HERE_KEY = "nswp:vr-here";
function vrExpected(xr, headset = headsetBrowser()) {
  if (typeof xr?.isSessionSupported !== "function") return false;
  try {
    const last = localStorage.getItem(VR_HERE_KEY);
    return last === null ? headset : last === "yes";
  } catch {
    return headset;
  }
}
function keepVrAnswer(yes) {
  try {
    localStorage.setItem(VR_HERE_KEY, yes ? "yes" : "no");
  } catch {
  }
}

// packages/sdk/src/carried.ts
import { CARRIED_KEY, stayedWords } from "@nswp/core";
var CARRIED_SAY_MS = 1500;
function whatStayed(storage = globalThis.localStorage) {
  try {
    const kept2 = JSON.parse(storage?.getItem(CARRIED_KEY) ?? "null");
    if (!kept2 || typeof kept2 !== "object" || kept2.told || !Array.isArray(kept2.left)) return null;
    const words = stayedWords(kept2.left.filter((x) => typeof x === "string"));
    storage?.setItem(CARRIED_KEY, JSON.stringify({ ...kept2, told: true }));
    return words;
  } catch {
    return null;
  }
}
function sayWhatStayed(controls, storage) {
  const words = whatStayed(storage === void 0 ? globalThis.localStorage : storage);
  if (words) setTimeout(() => controls.say(words), CARRIED_SAY_MS);
}

// packages/sdk/src/ui/fresh.ts
var freshInVr = /* @__PURE__ */ new WeakMap();
var sayInVr = (controls, presenting) => void freshInVr.set(controls, presenting);
var writing = () => {
  let at2 = typeof document !== "undefined" ? document.activeElement : null;
  while (at2?.shadowRoot?.activeElement) at2 = at2.shadowRoot.activeElement;
  return !!at2 && (at2.tagName === "INPUT" || at2.tagName === "TEXTAREA" || at2.isContentEditable === true);
};
function reloadWouldBreak(controls, busy) {
  return controls.view().chat.company || writing() || signingIn() || programsRunning() || busy?.() === true;
}
function freshAction(controls, opts = {}) {
  let loading = false;
  let confirmUntil = 0;
  const build = runningBuild();
  const busy = () => reloadWouldBreak(controls, opts.busy);
  const refresh = async (manual) => {
    if (loading) return;
    const ready = () => !document.hidden && !writing() && !signingIn() && (manual || !busy()) && (opts.safe?.() ?? true);
    loading = true;
    try {
      let words = "World kept open. Finish edits and sign-in, check your connection and try again.";
      const prepared = async () => {
        const go = await opts.prepare({ manual });
        if (typeof go === "string") words = go;
        return go === true;
      };
      if (ready() && await reloadAfresh(ready, opts.prepare && prepared)) return;
      if (words) controls.say(words);
    } finally {
      loading = false;
      controls.add();
    }
  };
  const fresh = opts.fresh ?? watchFresh({
    busy,
    reload: () => {
      void refresh(false);
    },
    onStale: () => {
      controls.say("World update available. Choose Refresh World in Help when ready.");
      controls.signal("fresh");
      controls.add();
    }
  });
  const confirming = () => Date.now() < confirmUntil;
  const cancel = () => {
    confirmUntil = 0;
    controls.add();
  };
  const act = () => {
    if (loading) return;
    if (confirming()) {
      cancel();
      if (opts.fresh) fresh.reload();
      else void refresh(true);
    } else {
      confirmUntil = Date.now() + 2e4;
      controls.say(`Refresh now? ${freshInVr.get(controls)?.() ?? controls.moving() === "headset" ? programsRunning() ? "This leaves VR." : "This leaves VR and loads the world again." : "The world loads again."}${programsRunning() ? " Your terminal closes, and its program may stop." : ""} Press again to go on, or do nothing to stay.`);
      controls.add();
    }
  };
  controls.add(
    { id: "refresh-world", section: "help", icon: "turn", label: () => loading ? "Checking world\u2026" : confirming() ? "Refresh now" : "Refresh World", act },
    { id: "refresh-later", section: "help", label: "Later", hidden: () => !confirming(), act: cancel }
  );
  if (build) controls.add({ id: "local-build", section: "help", kind: "line", label: "World build \xB7 " + build.slice(0, 10), act() {
  } });
  return {
    id: "fresh",
    section: "help",
    icon: "turn",
    hotbar: true,
    tone: "primary",
    label: () => confirming() ? "Confirm refresh" : "Update available \xB7 Refresh World",
    short: "Refresh",
    hidden: () => !fresh.stale,
    act
  };
}

// packages/sdk/src/world-log.ts
import { KIT_VERSION, MENU_LIMITS as MENU_LIMITS2, whereItRan } from "@nswp/core";

// packages/sdk/src/debug-frames.ts
var drawCauses = ["new-shader", "new-texture", "new-shape"];
function watchFrames(log, info) {
  const [shader, texture, shape] = drawCauses.map((c) => log.causeId(c));
  let programs = -1;
  let textures = 0;
  let geometries = 0;
  return (now, level2 = -1, draws = -1, triangles = -1) => {
    if (!log.on) {
      programs = -1;
      return log.frame(now);
    }
    const p = info.programs?.length ?? 0;
    const t = info.memory.textures;
    const g = info.memory.geometries;
    if (programs >= 0) {
      if (p > programs) log.cause(shader);
      if (t > textures) log.cause(texture);
      if (g > geometries) log.cause(shape);
    }
    programs = p;
    textures = t;
    geometries = g;
    log.frame(now, level2, draws, triangles);
  };
}

// packages/sdk/src/world-events.ts
var ms = 6e5;
var worldEvents = {
  app: "world",
  causes: [...drawCauses, "model", "sound", "picture", "person", "world-code"],
  events: {
    // Entering, step by step: startWorld's own order.
    open: {
      step: [
        "page",
        "menu",
        "place",
        "world-code",
        "doors",
        "room",
        "headset",
        "shaders",
        "ready",
        "entrance"
      ],
      result: ["ok", "failed", "slow"],
      ms
    },
    // How long the arrival took (arrival-time.ts), each figure as it is known.
    arrival: { drawn: ms, headset: ms, busy: 1e4 },
    view: {
      on: ["screen", "headset"],
      route: ["base", "projection"],
      width: 8192,
      height: 8192,
      samples: 16,
      hz: 500
    },
    headset: { state: ["started", "hidden", "visible", "ended"] },
    graphics: { state: ["lost", "restored"] },
    file: {
      kind: ["model", "sound", "picture", "music"],
      result: ["arrived", "refused", "failed"],
      ms
    },
    // A part of the frame that threw. The world goes on without it.
    part: {
      stopped: [
        "world-code",
        "drawing",
        "hands",
        "menu",
        "panels",
        "crossing",
        "walking",
        "doors",
        "seats",
        "people",
        "place",
        "other"
      ]
    },
    // "stayed": they chose to, or their browser dealt with it.
    door: {
      how: ["chosen", "walked", "main", "home", "link"],
      result: [
        "went",
        "stayed",
        "unreachable",
        "failed",
        "unanswered",
        "walked-away"
      ],
      ms
    },
    // One question the kit asked relays, once it settled. Never which relay, who
    // asked or what was found.
    asked: {
      for: [
        "names",
        "scores",
        "items",
        "listing",
        "saves",
        "bag",
        "lists",
        "other"
      ],
      result: ["found", "none", "unreached"],
      ms
    },
    room: {
      state: ["connecting", "open", "no-relays", "full", "closed"],
      people: 99,
      ms
    },
    // The line to one other person, never whose.
    line: { state: ["open", "never-opened", "dropped"], ms }
  }
};

// packages/sdk/src/world-log.ts
var WORLD_LOG_KEY = "nswp:debug-log";
var LOG_LINES = 8;
var LOG_COPY = MENU_LIMITS2.copy;
var storeOf = (which) => {
  try {
    return globalThis[which] ?? null;
  } catch {
    return null;
  }
};
function createWorldLog(renderer, opts = {}) {
  const page = opts.page ?? window;
  const device = opts.device !== void 0 ? opts.device : storeOf("localStorage");
  const tab = opts.tab !== void 0 ? opts.tab : storeOf("sessionStorage");
  const build = opts.build ?? runningBuild() ?? "";
  const log = new DebugLog(worldEvents, { ran: whereItRan({ agent: opts.agent, kit: KIT_VERSION }), build: build.slice(0, 8).toLowerCase() }, opts.clock, tab ?? void 0);
  try {
    log.on = device?.getItem(WORLD_LOG_KEY) !== "0";
  } catch {
  }
  const watch = watchFrames(log, renderer.info);
  const take = (on2) => {
    log.on = on2;
    if (!on2) log.clear();
  };
  const me = {
    log,
    take,
    get inHeadset() {
      return session !== null;
    },
    onHeadset: null,
    get on() {
      return log.on;
    },
    setOn(on2) {
      take(on2);
      try {
        if (on2) device?.removeItem(WORLD_LOG_KEY);
        else device?.setItem(WORLD_LOG_KEY, "0");
      } catch {
      }
    },
    countFrames: true,
    text: () => log.text(),
    dispose() {
      over = true;
      page.cancelAnimationFrame(next);
      page.removeEventListener("pagehide", keep);
      page.removeEventListener("pageshow", back3);
      renderer.domElement.removeEventListener("webglcontextlost", lost);
      renderer.domElement.removeEventListener("webglcontextrestored", restored);
      renderer.xr.removeEventListener("sessionstart", started);
      takeNotes(null);
    }
  };
  let over = false;
  let next = 0;
  let session = null;
  let shown2 = false;
  const count = (t) => {
    if (!shown2 && renderer.info.render.calls > 0) {
      shown2 = true;
      log.add("open", { step: "ready", result: "ok", ms: performance.now() });
    }
    if (me.countFrames) watch(t, -1, renderer.info.render.calls, renderer.info.render.triangles);
  };
  const onScreen = (t) => {
    if (over || session) return;
    count(t);
    next = page.requestAnimationFrame(onScreen);
  };
  const started = () => {
    const s = renderer.xr.getSession();
    if (!s || s === session) return;
    session = s;
    me.onHeadset?.();
    const inHeadset2 = (t) => {
      if (over || session !== s) return;
      count(t);
      s.requestAnimationFrame(inHeadset2);
    };
    const hz = s.frameRate ?? 0;
    log.setHz(hz || 72);
    log.add("headset", { state: "started" });
    const layer = renderer.xr.getBaseLayer();
    const own2 = layer?.textureWidth !== void 0;
    log.add("view", {
      on: "headset",
      route: own2 ? "projection" : "base",
      width: own2 ? layer.textureWidth : (layer?.framebufferWidth ?? NaN) / 2,
      height: own2 ? layer.textureHeight : layer?.framebufferHeight ?? NaN,
      ...hz ? { hz } : {}
    });
    const seen = () => {
      if (s.visibilityState === "visible" || s.visibilityState === "hidden") log.add("headset", { state: s.visibilityState });
    };
    s.addEventListener("visibilitychange", seen);
    s.addEventListener(
      "end",
      () => {
        s.removeEventListener("visibilitychange", seen);
        if (session !== s) return;
        session = null;
        me.onHeadset?.();
        log.setHz(72);
        log.add("headset", { state: "ended" });
        if (!over) next = page.requestAnimationFrame(onScreen);
      },
      { once: true }
    );
    s.requestAnimationFrame(inHeadset2);
  };
  const lost = () => log.add("graphics", { state: "lost" });
  const restored = () => log.add("graphics", { state: "restored" });
  let going2 = false;
  const keep = () => {
    going2 = true;
    if (log.on) log.keep();
  };
  const back3 = () => void (going2 = false);
  page.addEventListener("pagehide", keep);
  renderer.domElement.addEventListener("webglcontextlost", lost);
  renderer.domElement.addEventListener("webglcontextrestored", restored);
  renderer.xr.addEventListener("sessionstart", started);
  page.addEventListener("pageshow", back3);
  takeNotes((event, values) => {
    log.add(event, values);
    if (going2) keep();
  });
  next = page.requestAnimationFrame(onScreen);
  if (renderer.xr.isPresenting) started();
  return me;
}
var pageLog = null;
var worldLog = () => pageLog;
function startWorldLog(renderer, controls) {
  if (pageLog) return pageLog;
  try {
    pageLog = createWorldLog(renderer);
    addLogControls(controls, pageLog);
  } catch (error) {
    console.warn("[nswp] no debug log for this visit:", error);
  }
  return pageLog;
}
function logShown(text, copyMost = Infinity) {
  const [now = "", before] = text.split("\n\n");
  const lines = before ? [...newestLines(now, 4), "The page before this one:", ...newestLines(before.split("\n").slice(1).join("\n"), 3)] : newestLines(now, LOG_LINES);
  const fit = (part, most) => {
    const [head2 = "", ...rest] = part.split("\n");
    let size = head2.length;
    let from = rest.length;
    while (from > 0 && size + rest[from - 1].length + 1 <= most) size += rest[--from].length + 1;
    return [head2, ...rest.slice(from)].join("\n");
  };
  if (text.length <= copyMost) return { lines, copy: text };
  return { lines, copy: before ? `${fit(now, copyMost / 2 - 1)}

${fit(before, copyMost / 2 - 1)}` : fit(now, copyMost) };
}
function addLogControls(controls, me) {
  let read = null;
  let above = null;
  const framed = typeof window !== "undefined" && window.parent !== window;
  const theirs = () => me.inHeadset ? above : null;
  const lines = () => read ? [...read.lines.length ? read.lines : [NOTHING], ...theirs()?.lines ?? []] : [];
  const readNow = () => {
    const text = me.text();
    return { text, lines: logShown(text).lines };
  };
  const close = () => {
    read = above = null;
    controls.add();
  };
  me.onHeadset = () => void (read && close());
  const askAbove = async () => {
    const asked = read;
    const said = await askClientForLog();
    if (!said || read !== asked || !me.inHeadset || !clientBelieved(said.origin)) return;
    const parts = checkedParts(said.parts);
    if (!parts.length) return;
    const host = new URL(said.origin).host;
    const shown2 = clientLogShown(host, parts);
    above = { lines: [`From ${host}:`, ...shown2.lines], copy: shown2.copy };
    controls.add();
  };
  let chose = false;
  reportSettings(
    "fault-log",
    () => !me.on ? { faultLog: false } : chose ? { faultLog: true } : {},
    ({ faultLog }) => {
      if (faultLog === void 0 || faultLog === me.on) return;
      me.take(faultLog);
      close();
    }
  );
  const came = arrivedSettings().faultLog;
  if (came !== void 0 && came !== me.on) me.take(came);
  onClientLogClear((origin) => {
    if (!clientBelieved(origin)) return;
    me.log.clear();
    if (read) read = readNow();
    controls.add();
  });
  controls.add(
    {
      id: "log-read",
      section: "help",
      label: () => read ? "Close the fault log" : "Read the fault log",
      hidden: () => !me.on,
      act: () => {
        if (read) return close();
        read = readNow();
        if (me.inHeadset) void askAbove();
        controls.add();
      }
    },
    { id: "log-copy", section: "help", kind: "copy", label: "Copy the fault log", copy: () => [read && logShown(read.text, framed && !me.inHeadset ? LOG_COPY : Infinity).copy, theirs()?.copy].filter(Boolean).join("\n\n"), hidden: () => !read, act: () => {
    } },
    ...Array.from({ length: LOG_LINES + 1 + CLIENT_LOG_LINES }, (_, i) => ({
      id: `log-line-${i}`,
      section: "help",
      kind: "line",
      label: () => lines()[i]?.slice(0, 120) ?? "",
      hidden: () => !lines()[i],
      act: () => {
      }
    })),
    {
      id: "log-clear",
      section: "help",
      label: "Clear the fault log",
      hidden: () => !read,
      act: () => {
        me.log.clear();
        if (me.inHeadset) sayToClient({ log: "clear" });
        close();
        controls.say("The fault log is empty now.");
      }
    },
    {
      id: "log-on",
      section: "help",
      label: "Keep a fault log",
      on: () => me.on,
      act: () => {
        chose = true;
        me.setOn(!me.on);
        close();
        controls.say(me.on ? "What loads, what is late and what fails is noted on this device. Nothing is sent." : "The fault log is off, and what it held is gone.");
      }
    }
  );
}
var NOTHING = "Nothing has been noted yet.";

// packages/sdk/src/ui/agents-row.ts
var AGENTS_ROW = {
  open: "Open BitAgents",
  here: "Opens here. You stay in this world.",
  go: "Go to your agents",
  room: "They open in your room. Its way back brings you here, where you stand.",
  short: "BitAgents",
  opening: "BitAgents is opening."
};
var agentsPage = () => identityHost() === null ? null : new URL("/agents/", portal.airlockFor()).href;
function agentsRowOf(controls, leave) {
  return {
    id: "agents",
    section: "agents",
    icon: "chat",
    tone: "primary",
    label: () => windowsShownInVr() ? AGENTS_ROW.open : AGENTS_ROW.go,
    detail: () => windowsShownInVr() ? AGENTS_ROW.here : AGENTS_ROW.room,
    short: AGENTS_ROW.short,
    hidden: () => identityHost() === null || tabLent(controls, "agents"),
    act: () => {
      const page = windowsShownInVr() ? agentsPage() : null;
      if (!page) return leave();
      window.open(page, "_blank", "noopener");
      controls.say(AGENTS_ROW.opening);
    }
  };
}
var going = false;
function agentsAction(controls, leaving = () => ({})) {
  return agentsRowOf(controls, async () => {
    if (going) return;
    going = true;
    const host = identityHost() ?? "your own client";
    controls.say(`Taking you to your room at ${host}, with your agents open. Its way back brings you here, where you stand.`);
    let to = {};
    const stayed = (why) => {
      going = false;
      stayedAfterAll(why);
      to.stayed?.(why);
    };
    try {
      to = await leaving({ title: "Your agents", address: host });
      markComingBack();
      if (await portal.ask("agents", { ...to, stayed })) return;
    } catch {
    }
    stayed("failed");
  });
}

// packages/sdk/src/ui/vr-wallet.ts
import { qrModules } from "@nswp/core";
var VR_WALLET_TAB = "bl-wallet";
var VR_FILES_TAB = "bl-files";
var VR_RECEIVE = { everyMs: 3e3, forMs: 10 * 6e4 };
var satsSaid = (n) => `${n.toLocaleString("en")} ${n === 1 ? "sat" : "sats"}`;
var sizeSaid = (n) => n < 1024 ? `${n} bytes` : n < 1024 * 1024 ? `${Math.round(n / 1024)} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`;
function qrCanvas(text, px = 6) {
  if (typeof document === "undefined") return null;
  const rows = qrModules(text);
  const n = rows.length + 8;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = n * px;
  const g = canvas.getContext("2d");
  if (!g) return null;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.fillStyle = "#000";
  rows.forEach((row, y) => row.forEach((on2, x) => on2 && g.fillRect((x + 4) * px, (y + 4) * px, px, px)));
  return canvas;
}
var vrWalletNow = { wallet: null, loading: false, receiving: null };
var vrWalletSection = () => ({
  id: VR_WALLET_TAB,
  label: "Wallet",
  icon: "coin",
  card: () => {
    if (!vrHas("wallet")) return null;
    const r = vrWalletNow.receiving;
    if (r) return { title: `Receive ${satsSaid(r.sats)}`, tag: "BitLogin wallet", proven: false, sub: "Waiting for the payment. Scan the code with the phone that pays.", copy: "", text: "", picture: "", color: "#f2a33a", now: [], ...r.code ? { draw: () => r.code } : {}, acts: ["wallet-copy-invoice", "wallet-back"] };
    const w = vrWalletNow.wallet;
    return {
      title: w ? satsSaid(w.balance) : vrWalletNow.loading ? "Reading your wallet\u2026" : "Your wallet",
      tag: "BitLogin wallet",
      proven: false,
      sub: w ? w.mints.length ? w.mints.map((m) => `${satsSaid(m.sats)} at ${mintHost(m.mint)}`).join(" \xB7 ") : "No mint added yet: add one on BitLogin's own page." : "",
      copy: "",
      text: "",
      picture: "",
      color: "#f2a33a",
      now: []
    };
  },
  note: () => vrHas("wallet") ? "Your BitLogin wallet, drawn here because you chose BitLogin inside VR in this world. Paying asks you first, in BitLogin's words." : ""
});
var mintHost = (mint) => {
  try {
    return new URL(mint).host;
  } catch {
    return mint;
  }
};
function vrWalletActions(controls) {
  const signer = worldSigner();
  const changed = () => controls.signal("signer");
  const load = async () => {
    if (vrWalletNow.loading || !vrHas("wallet")) return;
    vrWalletNow.loading = true;
    changed();
    const got = await signer.walletState().catch(() => null);
    vrWalletNow.loading = false;
    if (got) vrWalletNow.wallet = got;
    changed();
  };
  let claiming = null;
  const stopReceiving = () => {
    if (claiming) clearTimeout(claiming);
    claiming = null;
    vrWalletNow.receiving = null;
    changed();
  };
  const claim = () => {
    const r = vrWalletNow.receiving;
    if (!r) return;
    if (Date.now() > r.until) {
      stopReceiving();
      return controls.say("The invoice wasn't paid in ten minutes, so it was put away. Nothing was received.");
    }
    claiming = setTimeout(async () => {
      const got = await signer.walletClaim(r.quote).catch(() => null);
      if (vrWalletNow.receiving !== r) return;
      if (got?.claimed) {
        vrWalletNow.wallet = got;
        stopReceiving();
        return controls.say(`${satsSaid(r.sats)} arrived in your wallet.`);
      }
      claim();
    }, VR_RECEIVE.everyMs);
  };
  let had = false;
  signer.onChange(() => {
    const has = vrHas("wallet");
    if (has && !had) void load();
    if (!has) {
      vrWalletNow.wallet = null;
      if (vrWalletNow.receiving) stopReceiving();
    }
    had = has;
  });
  const home = () => !vrHas("wallet") || !!vrWalletNow.receiving;
  return [
    {
      id: "wallet-receive",
      section: VR_WALLET_TAB,
      kind: "field",
      fits: "number",
      icon: "coin",
      label: "Receive: how many sats?",
      short: "Receive",
      hidden: home,
      act: async (typed) => {
        const sats = Number(String(typed ?? "").replace(/[\s,_]/g, ""));
        if (!Number.isSafeInteger(sats) || sats < 1) return controls.say("Type a number of sats to receive, then press Receive.");
        const got = await signer.walletReceive(sats).catch(() => null);
        if (!got) return;
        vrWalletNow.receiving = { ...got, code: qrCanvas(got.invoice.toUpperCase()), until: Date.now() + VR_RECEIVE.forMs };
        changed();
        claim();
      }
    },
    {
      id: "wallet-send",
      section: VR_WALLET_TAB,
      kind: "field",
      fits: "plain",
      icon: "tip",
      label: "Pay a lightning invoice",
      short: "Pay",
      hidden: home,
      act: async (typed) => {
        if (!String(typed ?? "").trim()) return controls.say("Paste or type the invoice to pay, then press Pay.");
        let answer = await signer.walletSendAnswer(String(typed)).catch(() => ({ is: "unanswered" }));
        const later = answer.is === "unanswered" ? answer.later : void 0;
        if (later) {
          controls.say(CHECKING_PAID);
          answer = await closedWord(later) ?? answer;
          if (answer.is === "declined") return controls.say(NOT_PAID);
        }
        if (answer.is === "paid") {
          controls.say("Paid.");
          void load();
        }
        if (answer.is === "unanswered")
          void later?.then((after) => {
            if (after.is !== "paid") return;
            controls.say("Paid.");
            void load();
          });
        if (answer.is === "unanswered" || answer.is === "refused" && !answer.words) controls.say(PAY_UNHEARD);
      }
    },
    {
      id: "wallet-take",
      section: VR_WALLET_TAB,
      kind: "field",
      fits: "plain",
      icon: "coin",
      label: "Take a token you were given",
      short: "Take",
      hidden: home,
      act: async (typed) => {
        if (!String(typed ?? "").trim()) return controls.say("Paste or type the token, then press Take.");
        const got = await signer.walletTake(String(typed)).catch(() => null);
        if (got) {
          vrWalletNow.wallet = got;
          controls.say(`Taken. Your wallet holds ${satsSaid(got.balance)}.`);
          changed();
        }
      }
    },
    {
      id: "wallet-refresh",
      section: VR_WALLET_TAB,
      icon: "turn",
      label: "Read it again",
      short: "Refresh",
      hidden: home,
      act: () => load()
    },
    {
      id: "wallet-copy-invoice",
      section: VR_WALLET_TAB,
      kind: "copy",
      icon: "link",
      label: "Copy invoice",
      copy: () => vrWalletNow.receiving?.invoice ?? "",
      hidden: () => !vrWalletNow.receiving,
      act: () => {
      }
    },
    {
      id: "wallet-back",
      section: VR_WALLET_TAB,
      icon: "previous",
      label: "Back to the wallet",
      hidden: () => !vrWalletNow.receiving,
      act: () => stopReceiving()
    }
  ];
}
var vrFilesNow = { files: null, loading: false, open: null };
var vrFilesSection = () => ({
  id: VR_FILES_TAB,
  label: "Files",
  icon: "list",
  card: () => {
    if (!vrHas("files")) return null;
    const o = vrFilesNow.open;
    if (!o) return { title: vrFilesNow.files ? vrFilesNow.files.length === 1 ? "1 file" : `${vrFilesNow.files.length} files` : vrFilesNow.loading ? "Reading your files\u2026" : "Your files", tag: "BitLogin files", proven: false, sub: "", copy: "", text: "", picture: "", color: "#f2a33a", now: [] };
    return {
      title: o.file.name,
      tag: "BitLogin files",
      proven: false,
      sub: [o.type, sizeSaid(o.file.size), o.file.folder, o.file.private ? "private" : "public"].filter(Boolean).join(" \xB7 "),
      copy: "",
      text: o.text,
      picture: "",
      color: "#f2a33a",
      now: [],
      ...o.picture ? { draw: () => o.picture } : {},
      acts: ["files-back"]
    };
  },
  note: () => vrHas("files") ? "Your BitLogin files, drawn here because you chose BitLogin inside VR in this world." : ""
});
var TEXT_SHOWN = 1200;
function vrFilesActions(controls) {
  const signer = worldSigner();
  const changed = () => controls.signal("signer");
  let rows = [];
  const lay = () => {
    for (const id of rows) controls.remove(id);
    rows = [];
    (vrFilesNow.files ?? []).forEach((file, i) => {
      const id = `files-${i}`;
      rows.push(id);
      controls.add({
        id,
        section: VR_FILES_TAB,
        icon: file.type.startsWith("image/") ? "camera" : "list",
        label: `${file.name} \xB7 ${sizeSaid(file.size)}${file.folder ? ` \xB7 ${file.folder}` : ""}`,
        hidden: () => !vrHas("files") || !!vrFilesNow.open,
        act: () => open(file)
      });
    });
    changed();
  };
  const load = async () => {
    if (vrFilesNow.loading || !vrHas("files")) return;
    vrFilesNow.loading = true;
    changed();
    const got = await signer.filesList().catch(() => null);
    vrFilesNow.loading = false;
    if (got) vrFilesNow.files = got;
    lay();
  };
  const open = async (file) => {
    const got = await signer.fileOpen(file.id).catch(() => null);
    if (!got) return controls.say(`${file.name} couldn't be opened here.`);
    let picture = null;
    let text = "";
    if (got.type.startsWith("image/") && typeof createImageBitmap === "function") picture = await createImageBitmap(new Blob([got.bytes], { type: got.type })).catch(() => null);
    else if (got.type.startsWith("text/") || got.type === "application/json") {
      const all2 = new TextDecoder().decode(got.bytes.slice(0, TEXT_SHOWN * 4));
      text = all2.length > TEXT_SHOWN ? `${all2.slice(0, TEXT_SHOWN)}\u2026` : all2;
    }
    vrFilesNow.open = { file, type: got.type, picture, text };
    if (!picture && !text) controls.say(`${file.name} can't be shown in VR. Its name and size are on the card.`);
    changed();
  };
  let had = false;
  signer.onChange(() => {
    const has = vrHas("files");
    if (has && !had) void load();
    if (!has) {
      vrFilesNow.files = null;
      vrFilesNow.open = null;
      lay();
    }
    had = has;
  });
  setKeptElsewhere({
    here: () => vrHas("files"),
    keep: async (blob, name) => {
      const saved = await signer.fileSave({ name, type: blob.type, bytes: new Uint8Array(await blob.arrayBuffer()), private: true }).catch(() => null);
      if (saved) void load();
      return !!saved;
    }
  });
  return [
    {
      id: "files-back",
      section: VR_FILES_TAB,
      icon: "previous",
      label: "Back to your files",
      hidden: () => !vrFilesNow.open,
      act: () => {
        vrFilesNow.open = null;
        changed();
      }
    },
    {
      id: "files-refresh",
      section: VR_FILES_TAB,
      icon: "turn",
      label: "Read them again",
      short: "Refresh",
      hidden: () => !vrHas("files") || !!vrFilesNow.open,
      act: () => load()
    }
  ];
}

// packages/sdk/src/ui/vr-way-controls.ts
var VR_WAY_TABS = 3;
function addVrWayControls(controls, opts = {}) {
  controls.addSection(vrWaySection(() => controls.signal("signer"), () => controls.rowsNow?.told() ?? null));
  const rows = vrWayActions(controls, opts.presenting ? { presenting: opts.presenting } : {});
  controls.add(...opts.section && opts.section !== "you" ? rows.map((r) => r.section === "you" ? { ...r, section: opts.section } : r) : rows);
  controls.addSection(vrWalletSection());
  controls.addSection(vrFilesSection());
  controls.add(...vrWalletActions(controls), ...vrFilesActions(controls));
}

// packages/sdk/src/own-grips.ts
import * as THREE11 from "three";
var HAND_READING = { pinchClosed: 0.015, pinchOpen: 0.06, curlOpen: 0.95, curlClosed: 0.5 };
var fingerJoints = (finger) => [`${finger}-metacarpal`, `${finger}-phalanx-proximal`, `${finger}-phalanx-intermediate`, `${finger}-phalanx-distal`, `${finger}-tip`];
function handClosedOf(frame3, hand, space) {
  const at2 = (name) => {
    const joint = hand.get(name);
    let pose;
    try {
      pose = joint ? frame3.getJointPose?.(joint, space) : void 0;
    } catch {
      pose = void 0;
    }
    const p = pose?.transform.position;
    return p ? new THREE11.Vector3(p.x, p.y, p.z) : null;
  };
  const R2 = HAND_READING;
  const share = (v, open, closed) => Math.min(1, Math.max(0, (open - v) / (open - closed)));
  const thumb = at2("thumb-tip");
  const index = at2("index-finger-tip");
  if (!thumb || !index) return null;
  const curls = [];
  for (const finger of ["middle-finger", "ring-finger", "pinky-finger"]) {
    const points = fingerJoints(finger).map(at2);
    if (points.some((p) => !p)) return null;
    const ps = points;
    let length = 0;
    for (let i = 1; i < ps.length; i++) length += ps[i].distanceTo(ps[i - 1]);
    if (length < 1e-4) return null;
    curls.push(share(ps[ps.length - 1].distanceTo(ps[0]) / length, R2.curlOpen, R2.curlClosed));
  }
  return { trigger: share(thumb.distanceTo(index), R2.pinchOpen, R2.pinchClosed), squeeze: curls.reduce((a, b) => a + b, 0) / curls.length };
}
function pinchOf(frame3, hand, space) {
  const tips = [];
  for (const name of ["thumb-tip", "index-finger-tip"]) {
    const joint = hand.get(name);
    let pose;
    try {
      pose = joint ? frame3.getJointPose?.(joint, space) : void 0;
    } catch {
      pose = void 0;
    }
    const p = pose?.transform.position;
    if (!p) return null;
    tips.push(new THREE11.Vector3(p.x, p.y, p.z));
  }
  return tips[0].add(tips[1]).multiplyScalar(0.5);
}
function createOwnGrips(o) {
  const slots = o.controllers.map((ray, i) => {
    const grip = o.grips?.[i] ?? o.renderer.xr.getControllerGrip?.(i) ?? ray;
    if (grip !== ray && !grip.parent) (ray.parent ?? o.rig).add(grip);
    const held2 = new THREE11.Object3D();
    held2.name = "nswp-hand-grip";
    held2.matrixAutoUpdate = false;
    held2.visible = false;
    (grip.parent ?? o.rig).add(held2);
    const slot = { grip, held: held2, source: null, closed: null, pinch: null };
    if (grip !== ray) {
      grip.addEventListener("connected", ((e) => void (slot.source = e.data ?? null)));
      grip.addEventListener("disconnected", (() => {
        slot.source = null;
        slot.closed = null;
        slot.pinch = null;
        held2.visible = false;
      }));
    }
    return slot;
  });
  const sideOf = (s) => s.source?.handedness === "left" || s.source?.handedness === "right" ? s.source.handedness : null;
  const slotOf = (side) => {
    const said = slots.findIndex((s) => sideOf(s) === side);
    const i = said >= 0 ? said : slots.every((s) => sideOf(s) === null) ? side === "left" ? 0 : 1 : -1;
    return i >= 0 ? slots[i] : void 0;
  };
  return {
    of(side) {
      const s = slotOf(side);
      if (!s) return null;
      if (s.grip.visible) return s.grip;
      return s.held.visible ? s.held : null;
    },
    closed(side) {
      const s = slotOf(side);
      return s && (s.grip.visible || s.held.visible) ? s.closed : null;
    },
    pinchAt(side) {
      const s = slotOf(side);
      if (!s?.pinch || !s.held.visible) return null;
      const parent = s.held.parent ?? o.rig;
      parent.updateMatrixWorld(true);
      return parent.localToWorld(s.pinch.clone());
    },
    tend() {
      const frame3 = o.renderer.xr.getFrame?.() ?? null;
      const space = o.renderer.xr.getReferenceSpace?.() ?? null;
      for (const s of slots) {
        const source = s.source;
        const buttons = source?.gamepad?.buttons;
        s.closed = source?.hand ? frame3 && space ? handClosedOf(frame3, source.hand, space) : null : buttons ? { trigger: buttons[0]?.value ?? 0, squeeze: buttons[1]?.value ?? 0 } : null;
        s.pinch = source?.hand && frame3 && space ? pinchOf(frame3, source.hand, space) : null;
        if (!frame3 || !space || !source?.hand || !source.gripSpace) {
          s.held.visible = false;
          continue;
        }
        let pose;
        try {
          pose = frame3.getPose(source.gripSpace, space);
        } catch {
          pose = void 0;
        }
        s.held.visible = !!pose;
        if (!pose) continue;
        s.held.matrix.fromArray(pose.transform.matrix);
        s.held.matrix.decompose(s.held.position, s.held.quaternion, s.held.scale);
        s.held.matrixWorldNeedsUpdate = true;
      }
    }
  };
}

// packages/sdk/src/pinch-taken.ts
var pinchesTaken = /* @__PURE__ */ new WeakSet();
function takePinch(source) {
  pinchesTaken.add(source);
}
function letPinchGo(source) {
  pinchesTaken.delete(source);
}
function pinchTaken(source) {
  return !!source && pinchesTaken.has(source);
}

// packages/sdk/src/presence.ts
import * as THREE23 from "three";
import { hypot as hypot5, bubbleSeconds, canBeWorn as canBeWorn2, docentScreens, emojiOnly, FACE_EMOJI_MS, buildTints, cleanItemsRule as cleanItemsRule2, itemAllowed as itemAllowed2, cleanTints, ENTRY_CLEAR, itemCoordinate, isTryingItem, parseTints, pickEntryPlace, decodeLook, spawnOffset } from "@nswp/core";

// packages/sdk/src/figure.ts
import * as THREE12 from "three";
import { generatedLook, markGrid } from "@nswp/core";
var DARK = new THREE12.Color(659221);
var DEPTH = 0.4;
function nearest(color, palette) {
  let best = palette[0];
  let far = Infinity;
  for (const p of palette) {
    const d = (p.r - color.r) ** 2 + (p.g - color.g) ** 2 + (p.b - color.b) ** 2;
    if (d < far) [best, far] = [p, d];
  }
  return best.clone();
}
function buildHead(b, look2, main, accent, omit) {
  let fit;
  const shade = (row) => ({ color: main, shade: 0.85 + row * 0.1 });
  switch (look2.head) {
    case "square":
      b.box([0.24, 0.24, 0.24], [0, 0, 0], { color: main, bevel: 0.03, panel: { margin: 0.045, depth: 0.012, faces: "x+ x- z+ y+" } });
      fit = { front: 0.12, top: 0.12, half: 0.085 };
      break;
    case "tall":
      b.lathe([[5e-4, -0.14], [0.09, -0.13], [0.115, -0.02], [0.105, 0.14], [0.06, 0.2], [5e-4, 0.21]], [0, 0, 0], 6, shade);
      fit = { front: 0.098, top: 0.21, half: 0.058 };
      break;
    case "wedge":
      b.lathe([[5e-4, -0.12], [0.17, -0.1], [0.18, 0.09], [5e-4, 0.12]], [0, 0, 0], 3, shade, { turn: Math.PI / 2 });
      fit = { front: 0.088, top: 0.12, half: 0.11 };
      break;
    case "flat":
      b.lathe([[5e-4, -0.085], [0.15, -0.06], [0.165, 0.03], [0.09, 0.085], [5e-4, 0.09]], [0, 0, 0], 10, shade);
      fit = { front: 0.152, top: 0.09, half: 0.09 };
      break;
    case "faceted":
      b.lathe([[5e-4, -0.15], [0.1, -0.07], [0.14, 0.03], [0.08, 0.13], [5e-4, 0.165]], [0, 0, 0], 5, (row) => ({ color: main, shade: 0.8 + row * 0.16 }), { turn: Math.PI / 10 });
      fit = { front: 0.108, top: 0.165, half: 0.064 };
      break;
    default:
      b.lathe([[5e-4, -0.135], [0.07, -0.125], [0.118, -0.05], [0.13, 0.02], [0.112, 0.085], [0.06, 0.128], [5e-4, 0.14]], [0, 0, 0], 8, shade, { turn: Math.PI / 8 });
      fit = { front: 0.122, top: 0.14, half: 0.075 };
  }
  b.lathe([[0.06, -0.135], [0.075, -0.125]], [0, 0, 0], 8, () => ({ glow: 0.8 }), { turn: Math.PI / 8 });
  const { front, half } = fit;
  const tallFace = look2.face === "tee" || look2.face === "wide";
  b.box([half * 2 + 0.03, tallFace ? 0.13 : 0.085, 0.03], [0, tallFace ? 0 : 0.02, -(front - 6e-3)], { color: DARK, bevel: 8e-3 });
  const z = -(front + 95e-4);
  const lit = (w, h, x, y) => b.quad([x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x + w / 2, y + h / 2, z], [x - w / 2, y + h / 2, z], { glow: 1 }, [0, 0, -1]);
  switch (look2.face) {
    case "split":
      lit(half * 0.72, 0.04, -half * 0.52, 0.02);
      lit(half * 0.72, 0.04, half * 0.52, 0.02);
      break;
    case "dots":
      lit(0.036, 0.036, -half * 0.5, 0.02);
      lit(0.036, 0.036, half * 0.5, 0.02);
      break;
    case "tee":
      lit(half * 1.9, 0.03, 0, 0.035);
      lit(0.03, 0.075, 0, -0.018);
      break;
    case "slit":
      lit(half * 2, 0.014, 0, 0.02);
      break;
    case "wide":
      lit(half * 1.8, 0.085, 0, 0);
      break;
    default:
      lit(half * 1.9, 0.04, 0, 0.02);
  }
  if (omit.has("accessory")) return;
  const t = fit.top;
  switch (look2.accessory) {
    case "antenna":
      b.lathe([[0.012, t - 0.03], [6e-3, t + 0.2]], [fit.half * 0.8, 0, 0.02], 4, () => ({ color: accent }));
      b.box([0.024, 0.024, 0.024], [fit.half * 0.8, t + 0.21, 0.02], { glow: 1 });
      break;
    case "halo":
      b.lathe([[0.13, t + 0.08], [0.165, t + 0.08], [0.165, t + 0.098], [0.13, t + 0.098], [0.13, t + 0.08]], [0, 0, 0], 12, () => ({ glow: 1 }));
      break;
    case "hat":
      b.lathe([[0.09, t - 0.012], [0.21, t - 0.012], [0.21, t + 4e-3], [0.1, t + 0.01], [0.1, t + 0.035], [0.09, t + 0.035], [0.085, t + 0.12], [5e-4, t + 0.125]], [0, 0, 0], 10, (row) => row === 4 ? { glow: 0.8 } : { color: accent, shade: row === 2 ? 1.2 : 0.95 });
      break;
    case "crest":
      b.box([0.022, 0.09, 0.22], [0, t + 0.02, 0.01], { color: accent, bevel: 6e-3 });
      b.box([0.012, 0.01, 0.2], [0, t + 0.068, 0.01], { glow: 1 });
      break;
    case "fins":
      for (const side of [-1, 1]) {
        b.box([0.016, 0.13, 0.1], [side * (fit.half + 0.068), 0.035, 0.02], { color: accent, bevel: 5e-3 });
        b.box([8e-3, 0.11, 0.012], [side * (fit.half + 0.078), 0.035, 0.066], { glow: 1 });
      }
      break;
  }
}
function buildBody(b, look2, main, accent, omit, proven = false) {
  const k = look2.build === "slight" ? 0.86 : look2.build === "broad" ? 1.2 : 1;
  const cloth = (row, rows, side, sides, turn3 = 0) => {
    const a = (side + 0.5) / sides * Math.PI * 2 + turn3;
    switch (look2.pattern) {
      case "halves":
        return Math.cos(a) > 0 ? accent : main;
      case "stripe":
        return Math.abs(Math.cos(a)) < 0.35 ? accent : main;
      case "bands":
        return row % 2 === 1 ? accent : main;
      case "yoke":
        return row >= rows - 3 ? accent : main;
      default:
        return main;
    }
  };
  const turned = (profile, sides, band, turn3 = 0) => b.lathe(profile, [0, 0, 0], sides, (row, side) => row === 0 ? { glow: 0.4 } : row === band ? { glow: 0.75 } : { color: cloth(row, profile.length - 1, side, sides, turn3), shade: 0.9 + row % 2 * 0.18 }, { turn: turn3 });
  let chest;
  switch (look2.body) {
    case "coat":
      turned([[0.03, -0.24], [0.165 * k, -0.25], [0.18 * k, 0.1], [0.205 * k, 0.17], [0.205 * k, 0.195], [0.1, 0.25], [5e-4, 0.25]], 4, 3, Math.PI / 4);
      chest = 0.125 * k;
      break;
    case "plate":
      b.lathe([[0.03, -0.2], [0.11 * k, -0.25], [0.08 * k, -0.02]], [0, 0, 0], 8, (row) => row === 0 ? { glow: 0.4 } : { color: main, shade: 0.9 }, { turn: Math.PI / 8 });
      b.box([0.31 * k, 0.26, 0.18], [0, 0.11, 0], { color: look2.pattern === "plain" ? main : accent, bevel: 0.035, panel: { margin: 0.05, depth: 0.014, faces: "z+ x+ x-" } });
      b.box([0.33 * k, 0.012, 0.2], [0, -0.022, 0], { glow: 0.75 });
      chest = 0.09;
      break;
    case "robe":
      turned([[0.03, -0.4], [0.2 * k, -0.45], [0.16 * k, -0.2], [0.115 * k, 0.1], [0.135 * k, 0.17], [0.135 * k, 0.195], [0.07, 0.25], [5e-4, 0.25]], 10, 4);
      chest = 0.112 * k;
      break;
    default:
      turned([[0.03, -0.2], [0.17 * k, -0.25], [0.12 * k, 0.12], [0.145 * k, 0.165], [0.145 * k, 0.19], [0.08, 0.25], [5e-4, 0.25]], 6, 3);
      chest = 0.108 * k;
  }
  if (!omit.has("shoulders")) {
    switch (look2.shoulders) {
      case "pads":
        for (const side of [-1, 1]) {
          b.box([0.12, 0.06, 0.15], [side * (0.17 * k + 0.03), 0.2, 0], { color: accent, bevel: 0.02 });
          b.box([8e-3, 0.02, 0.13], [side * (0.17 * k + 0.092), 0.2, 0], { glow: 1 });
        }
        break;
      case "mantle":
        b.lathe([[0.09, 0.2], [0.24 * k, 0.165], [0.25 * k, 0.19], [0.1, 0.262]], [0, 0, 0], 8, (row) => row === 1 ? { glow: 0.7 } : { color: accent, shade: row === 2 ? 1.15 : 0.8 }, { turn: Math.PI / 8 });
        break;
      case "collar":
        b.lathe([[0.1, 0.22], [0.15, 0.31], [0.135, 0.318], [0.09, 0.24]], [0, 0, 0], 8, (row) => row === 1 ? { glow: 0.9 } : { color: accent, shade: row === 0 ? 1.1 : 0.7 }, { turn: Math.PI / 8 });
        break;
    }
  }
  if (omit.has("mark")) return;
  const plate = (x, y, z, cell, facing2) => {
    const pitch = cell * 1.14;
    const wide = pitch * 5 + cell * 0.7;
    b.box([wide, wide, 0.02], [x, y, z - facing2 * 8e-3], { color: DARK, bevel: 6e-3 });
    if (proven) {
      const [half, band, zz] = [wide / 2 + cell * 0.55, cell * 0.38, z + facing2 * 25e-4];
      const bar = (x0, y0, x1, y1) => b.quad([x + x0, y + y0, zz], [x + x1, y + y0, zz], [x + x1, y + y1, zz], [x + x0, y + y1, zz], { glow: 1 }, [0, 0, facing2]);
      bar(-half, half - band, half, half);
      bar(-half, -half, half, -half + band);
      bar(-half, -half + band, -half + band, half - band);
      bar(half - band, -half + band, half, half - band);
    }
    markGrid(look2.mark).forEach(
      (row, r) => row.forEach((on2, c) => {
        if (!on2) return;
        const [cx, cy, cz] = [x + (c - 2) * pitch, y + (2 - r) * pitch, z + facing2 * 25e-4];
        b.quad([cx - cell / 2, cy - cell / 2, cz], [cx + cell / 2, cy - cell / 2, cz], [cx + cell / 2, cy + cell / 2, cz], [cx - cell / 2, cy + cell / 2, cz], { glow: 1 }, [0, 0, facing2]);
      })
    );
  };
  plate(0, 0.04, chest + 0.012, 0.026, 1);
  plate(-chest * 0.42, 0.105, -(chest + 4e-3), 95e-4, -1);
}
function createFigure(look2, style = {}, facts = {}) {
  const wearing = typeof look2 === "string" ? generatedLook(look2) : look2;
  const omit = new Set(style.omit ?? []);
  let [main, accent, light] = [new THREE12.Color(wearing.color), new THREE12.Color(wearing.accent), new THREE12.Color(wearing.light)];
  if (style.palette?.length) {
    const palette = style.palette.map((c) => new THREE12.Color(c));
    [main, accent, light] = [nearest(main, palette), nearest(accent, palette), nearest(light, palette)];
  }
  const depth = style.material ? 1 : DEPTH;
  const [cloth, trim] = [main.clone().multiplyScalar(depth), accent.clone().multiplyScalar(depth)];
  const builder = () => {
    const b = new MeshBuilder().at();
    b.tone = cloth.clone();
    b.light = light.clone();
    return b;
  };
  const headShape = builder();
  buildHead(headShape, wearing, cloth, trim, omit);
  const bodyShape = builder();
  buildBody(bodyShape, wearing, cloth, trim, omit, facts.proven === true);
  const handShape = builder();
  handShape.lathe([[5e-4, -0.06], [0.04, 0], [5e-4, 0.06]], [0, 0, 0], 4, () => ({ glow: 0.75 }));
  const metal = style.material ? style.material(light, wearing) : createAlloy(light, { gloss: wearing.finish === "matte" ? 0.25 : wearing.finish === "gloss" ? 0.85 : 0.7, sheen: wearing.finish === "sheen" ? 0.45 : 0 });
  const geometries = [headShape.geometry(), bodyShape.geometry(), handShape.geometry()];
  const head2 = new THREE12.Group();
  head2.add(new THREE12.Mesh(geometries[0], metal));
  const torso = new THREE12.Mesh(geometries[1], metal);
  torso.position.y = -0.45;
  const hands = [new THREE12.Mesh(geometries[2], metal), new THREE12.Mesh(geometries[2], metal)];
  hands[0].position.set(-0.28, -0.5, -0.12);
  hands[1].position.set(0.28, -0.5, -0.12);
  const group = new THREE12.Group();
  group.add(head2, torso, ...hands);
  return {
    group,
    head: head2,
    torso,
    hands,
    metal,
    look: wearing,
    tick(t) {
      metal.tick?.(t);
    },
    dispose() {
      for (const g of geometries) g.dispose();
      metal.dispose();
    }
  };
}

// packages/sdk/src/stand-in.ts
import { generatedLook as generatedLook2 } from "@nswp/core";
import * as THREE13 from "three";
var RADIUS = 0.2;
var BELOW_EYES = 1.55;
function createStandIn(look2) {
  const wearing = typeof look2 === "string" ? generatedLook2(look2) : look2;
  const metal = new THREE13.MeshStandardMaterial({ color: new THREE13.Color(wearing.color).multiplyScalar(0.6), roughness: 0.8, metalness: 0, transparent: true, opacity: 0.55, depthWrite: false });
  const group = new THREE13.Group();
  group.name = "stand-in";
  const head2 = new THREE13.Group();
  const length = BELOW_EYES + 0.05 - RADIUS * 2;
  const geometry = new THREE13.CapsuleGeometry(RADIUS, length, 4, 12);
  geometry.translate(0, 0.45 + 0.05 - RADIUS - length / 2, 0);
  const torso = new THREE13.Mesh(geometry, metal);
  torso.name = "stand-in-body";
  const handGeometry = new THREE13.SphereGeometry(0.04, 8, 6);
  const hands = [new THREE13.Mesh(handGeometry, metal), new THREE13.Mesh(handGeometry, metal)];
  for (const h of hands) h.visible = false;
  group.add(head2, torso, ...hands);
  return {
    group,
    head: head2,
    torso,
    hands,
    metal,
    look: wearing,
    tick() {
    },
    dispose() {
      geometry.dispose();
      handGeometry.dispose();
      metal.dispose();
    }
  };
}

// packages/sdk/src/held-hands.ts
import * as THREE15 from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

// packages/sdk/src/held-pair.ts
import * as THREE14 from "three";
var pairScenes = /* @__PURE__ */ new WeakMap();
function pairShownIn(o, scene) {
  let top = null;
  for (; o; o = o.parent) {
    if (!o.visible) return false;
    top = o;
  }
  return top === scene;
}
function makePair(left, right) {
  const sides = [left, right];
  const join = (of, names) => {
    const g = new THREE14.BufferGeometry();
    for (const name of names) {
      const from = sides.map((s) => of(s).getAttribute(name));
      const size = from[0].itemSize;
      const out = new Float32Array(from.reduce((n, a) => n + a.count * size, 0));
      let o = 0;
      from.forEach((a, k) => {
        const src = a.array;
        if (name === "heldPart" && k === 1) for (let j = 0; j < src.length; j++) out[o + j] = src[j] + left.parts.length;
        else out.set(src, o);
        o += src.length;
      });
      g.setAttribute(name, new THREE14.BufferAttribute(out, size));
    }
    const indices = sides.map((s) => of(s).index);
    if (indices[0] && indices[1]) {
      const first = of(left).getAttribute("position").count;
      const total = first + of(right).getAttribute("position").count;
      const index = new (total > 65535 ? Uint32Array : Uint16Array)(indices[0].count + indices[1].count);
      for (let j = 0; j < indices[0].count; j++) index[j] = indices[0].getX(j);
      for (let j = 0; j < indices[1].count; j++) index[indices[0].count + j] = first + indices[1].getX(j);
      g.setIndex(new THREE14.BufferAttribute(index, 1));
    }
    g.boundingSphere = new THREE14.Sphere(new THREE14.Vector3(), 0.25);
    return g;
  };
  const at2 = [...left.parts, ...right.parts].map(() => new THREE14.Matrix4());
  const look2 = left.look(at2);
  const mesh = new THREE14.Mesh(join((s) => s.one.geometry, ["position", "normal", "heldPart"]), look2.shell);
  mesh.name = "nswp-held-controllers";
  const lines = new THREE14.LineSegments(join((s) => s.lines.geometry, ["position", "heldPart"]), look2.edges);
  for (const o of [mesh, lines]) {
    o.frustumCulled = false;
    o.renderOrder = left.one.renderOrder;
    o.userData.nswpNoHit = true;
    o.raycast = () => {
    };
  }
  mesh.userData.nswpHeldParts = at2;
  mesh.add(lines);
  mesh.visible = false;
  return { left, right, mesh, at: at2 };
}
var pairToOwn = new THREE14.Matrix4();
var pairLeftAt = new THREE14.Vector3();
var pairRightAt = new THREE14.Vector3();
function pairFrame(_renderer, scene) {
  const own2 = pairScenes.get(scene);
  if (!own2) return;
  const { left, right } = own2;
  const both = !!left && !!right && pairShownIn(left.one, scene) && pairShownIn(right.one, scene) && left.one.material.visible && right.one.material.visible;
  if (own2.pair && (!both || own2.pair.left !== left || own2.pair.right !== right)) {
    own2.pair.mesh.visible = false;
    if (both) {
      own2.pair.mesh.removeFromParent();
      own2.pair.mesh.geometry.dispose();
      own2.pair.mesh.material.dispose();
      const lines = own2.pair.mesh.children[0];
      lines.geometry.dispose();
      lines.material.dispose();
      own2.pair = null;
    }
  }
  if (!both) return;
  if (own2.root.parent !== scene) scene.add(own2.root);
  let pair = own2.pair;
  if (!pair) {
    pair = own2.pair = makePair(left, right);
    own2.root.add(pair.mesh);
    holdUntilWarm(pair.mesh, { withinMs: WARM.handsWithinMs });
  }
  pair.mesh.visible = true;
  if (!pair.mesh.visible) return;
  pair.mesh.position.addVectors(pairLeftAt.setFromMatrixPosition(left.one.matrixWorld), pairRightAt.setFromMatrixPosition(right.one.matrixWorld)).multiplyScalar(0.5);
  pair.mesh.updateMatrixWorld(true);
  pairToOwn.copy(pair.mesh.matrixWorld).invert();
  const parts = [...left.parts, ...right.parts];
  parts.forEach((p, k) => pair.at[k].multiplyMatrices(pairToOwn, p.matrixWorld));
  for (const s of [left, right]) {
    s.one.visible = false;
    own2.hidden.push(s.one);
  }
}
function pairFrameEnd(_renderer, scene) {
  const own2 = pairScenes.get(scene);
  if (!own2) return;
  for (const o of own2.hidden) o.visible = true;
  own2.hidden.length = 0;
}
function heldSideDrawn(scene, side) {
  if (!scene?.isScene) return;
  let own2 = pairScenes.get(scene);
  if (!own2) {
    const root = new THREE14.Group();
    root.name = "nswp-held-pair";
    root.userData.nswpNoHit = true;
    own2 = { root, left: null, right: null, pair: null, hidden: [] };
    pairScenes.set(scene, own2);
    onSceneFrame(scene, pairFrame);
    onSceneFrameEnd(scene, pairFrameEnd);
  }
  own2[side.side] = side;
}

// packages/sdk/src/held-thumb.ts
var THUMB_MS = { pressed: 40, released: 60, moved: 90 };
var THUMB_TILT = { on: 0.15, off: 0.1 };
var THUMB_ON = ["up", "rest", "lower", "upper", "stick"];
var THUMB_LOWER = 2;
var THUMB_UPPER = 3;
var THUMB_STICK = 4;
var THUMB_BONES = 4;
var THUMB_POSE = 28;
var THUMB_RIDE_SIDE = 5;
var thumbWithin = (v) => v > -1 ? v < 1 ? v : 1 : v <= -1 ? -1 : 0;
var thumbEven = (p, i) => {
  const by = 1 / (Math.sqrt(p[i] * p[i] + p[i + 1] * p[i + 1] + p[i + 2] * p[i + 2] + p[i + 3] * p[i + 3]) || 1);
  for (let k = i; k < i + 4; k++) p[k] = p[k] * by;
};
function rideThumb(ride, x, y, out) {
  const across = (thumbWithin(x) + 1) / 2 * (THUMB_RIDE_SIDE - 1);
  const down = (thumbWithin(y) + 1) / 2 * (THUMB_RIDE_SIDE - 1);
  const column = Math.min(THUMB_RIDE_SIDE - 2, Math.floor(across));
  const row = Math.min(THUMB_RIDE_SIDE - 2, Math.floor(down));
  const fx = across - column;
  const fy = down - row;
  out.fill(0);
  const near2 = (row * THUMB_RIDE_SIDE + column) * THUMB_POSE;
  for (let corner = 0; corner < 4; corner++) {
    const right = corner & 1;
    const back3 = corner >> 1;
    const by = (right ? fx : 1 - fx) * (back3 ? fy : 1 - fy);
    if (by === 0) continue;
    const key = near2 + (back3 * THUMB_RIDE_SIDE + right) * THUMB_POSE;
    for (let bone = 0; bone < THUMB_POSE; bone += 7) {
      for (let k = bone; k < bone + 3; k++) out[k] = out[k] + ride[key + k] * by;
      let same = 0;
      for (let k = bone + 3; k < bone + 7; k++) same += ride[key + k] * ride[near2 + k];
      const way2 = same < 0 ? -by : by;
      for (let k = bone + 3; k < bone + 7; k++) out[k] = out[k] + ride[key + k] * way2;
    }
  }
  for (let bone = 0; bone < THUMB_POSE; bone += 7) thumbEven(out, bone + 3);
}
function pressAdds(touching, pressed) {
  const add = new Float64Array(THUMB_POSE);
  for (let bone = 0; bone < THUMB_POSE; bone += 7) {
    for (let k = bone; k < bone + 3; k++) add[k] = pressed[k] - touching[k];
    const [ax, ay, az, aw] = [pressed[bone + 3], pressed[bone + 4], pressed[bone + 5], pressed[bone + 6]];
    const [bx, by, bz, bw] = [-touching[bone + 3], -touching[bone + 4], -touching[bone + 5], touching[bone + 6]];
    const turn3 = [ax * bw + aw * bx + ay * bz - az * by, ay * bw + aw * by + az * bx - ax * bz, az * bw + aw * bz + ax * by - ay * bx, aw * bw - ax * bx - ay * by - az * bz];
    for (let k = 0; k < 4; k++) add[bone + 3 + k] = turn3[3] < 0 ? -turn3[k] : turn3[k];
    thumbEven(add, bone + 3);
  }
  return add;
}
function pressOn(pose, add, by) {
  if (by === 0) return;
  for (let bone = 0; bone < THUMB_POSE; bone += 7) {
    for (let k = bone; k < bone + 3; k++) pose[k] = pose[k] + add[k] * by;
    const i = bone + 3;
    const ax = add[i] * by;
    const ay = add[i + 1] * by;
    const az = add[i + 2] * by;
    const aw = 1 - by + add[i + 3] * by;
    const bx = pose[i];
    const by_ = pose[i + 1];
    const bz = pose[i + 2];
    const bw = pose[i + 3];
    pose[i] = ax * bw + aw * bx + ay * bz - az * by_;
    pose[i + 1] = ay * bw + aw * by_ + az * bx - ax * bz;
    pose[i + 2] = az * bw + aw * bz + ax * by_ - ay * bx;
    pose[i + 3] = aw * bw - ax * bx - ay * by_ - az * bz;
    thumbEven(pose, i);
  }
}
function createHeldThumb(poses) {
  const presses = [
    { button: 3, on: THUMB_STICK },
    { button: 4, on: THUMB_LOWER },
    { button: 5, on: THUMB_UPPER }
  ];
  const adds = presses.map((p, k) => poses.pressed[k] ? pressAdds(poses.touching[p.on], poses.pressed[k]) : null);
  const touching = poses.touching.map((p) => Float64Array.from(p));
  const ride = poses.ride ? Float64Array.from(poses.ride) : null;
  const pose = new Float32Array(THUMB_POSE);
  const now = new Float64Array(THUMB_POSE);
  const left = new Float64Array(THUMB_POSE);
  const aim = new Float64Array(THUMB_POSE);
  const want = new Float64Array(3);
  const pressed = new Float64Array(3);
  const depth = new Float64Array(3);
  const was = new Float64Array(3);
  const says = [false, false, false];
  const is = new Float64Array([0, 0, 1]);
  let next = 0;
  let at2 = 0;
  let moving = false;
  const touched = (b, i) => !!b[i] && (!!b[i].touched || b[i].pressed || b[i].value > 0);
  return {
    pose,
    depth,
    want,
    pressed,
    get at() {
      return next;
    },
    get there() {
      return is[2];
    },
    get moving() {
      return moving;
    },
    read(b, sx, sy) {
      is[0] = thumbWithin(sx);
      is[1] = thumbWithin(sy);
      for (let k = 0; k < 3; k++) {
        const button = b[presses[k].button];
        const v = button?.value ?? 0;
        if (v > 0 && v < 1) says[k] = true;
        want[k] = says[k] ? thumbWithin(v) : button?.pressed || v >= 1 ? 1 : 0;
      }
      const far = Math.max(Math.abs(is[0]), Math.abs(is[1]));
      if (b[4]?.pressed) next = THUMB_LOWER;
      else if (b[5]?.pressed) next = THUMB_UPPER;
      else if (b[3]?.pressed || far > (next === THUMB_STICK ? THUMB_TILT.off : THUMB_TILT.on)) next = THUMB_STICK;
      else if (touched(b, 4)) next = THUMB_LOWER;
      else if (touched(b, 5)) next = THUMB_UPPER;
      else if (touched(b, 3)) next = THUMB_STICK;
      else if (touched(b, 6)) next = 1;
      else next = 0;
    },
    step(ms2, settle) {
      if (settle) {
        at2 = next;
        is[2] = 1;
      } else if (next !== at2) {
        left.set(now);
        was.set(depth);
        at2 = next;
        is[2] = 0;
      }
      let there = is[2] + ms2 / THUMB_MS.moved;
      if (there > 1 - 1e-6) there = 1;
      is[2] = there;
      moving = there < 1;
      for (let k = 0; k < 3; k++) {
        const to = want[k];
        const from = pressed[k];
        const by = ms2 / (to > from ? THUMB_MS.pressed : THUMB_MS.released);
        pressed[k] = settle || says[k] || Math.abs(to - from) <= by + 1e-6 ? to : to > from ? from + by : from - by;
        if (pressed[k] !== to) moving = true;
      }
      if (at2 === THUMB_STICK && ride) rideThumb(ride, is[0], is[1], aim);
      else aim.set(touching[at2]);
      for (let k = 0; k < 3; k++) if (presses[k].on === at2 && adds[k]) pressOn(aim, adds[k], pressed[k]);
      const e = there * there * (3 - 2 * there);
      if (there >= 1) now.set(aim);
      else
        for (let bone = 0; bone < THUMB_POSE; bone += 7) {
          for (let k = bone; k < bone + 3; k++) now[k] = left[k] * (1 - e) + aim[k] * e;
          let same = 0;
          for (let k = bone + 3; k < bone + 7; k++) same += left[k] * aim[k];
          const way2 = same < 0 ? -e : e;
          for (let k = bone + 3; k < bone + 7; k++) now[k] = left[k] * (1 - e) + aim[k] * way2;
          thumbEven(now, bone + 3);
        }
      pose.set(now);
      for (let k = 0; k < 3; k++) {
        const drawn5 = depth[k];
        const with_ = was[k] * (1 - e) + (presses[k].on === at2 ? pressed[k] * e : 0);
        if (settle || says[k]) depth[k] = pressed[k];
        else if (want[k]) depth[k] = Math.max(drawn5, presses[k].on === at2 ? with_ : pressed[k]);
        else depth[k] = Math.min(drawn5, Math.max(with_, pressed[k]));
      }
    }
  };
}

// packages/sdk/src/held-hands.ts
function wantsHeldHands(profiles) {
  return !!profiles && profiles.some((p) => /^(meta-quest-|oculus-touch)/.test(p));
}
function thumbOn(b) {
  const on2 = (i) => !!b[i] && (!!b[i].touched || b[i].pressed);
  if (on2(4)) return "lower";
  if (on2(5)) return "upper";
  if (on2(3)) return "stick";
  if (on2(6)) return "rest";
  return "up";
}
function rimMaterial(o) {
  const m = new THREE15.MeshPhongMaterial({ color: o.color, transparent: true, opacity: o.opacity, depthWrite: false, shininess: 60, specular: 3359829, vertexColors: !!o.vertexAlpha, side: THREE15.FrontSide });
  m.onBeforeCompile = (s) => {
    s.uniforms.rimColor = { value: new THREE15.Color(o.rim) };
    s.uniforms.rimPower = { value: o.rimPower };
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 rimColor;\nuniform float rimPower;").replace(
      "#include <opaque_fragment>",
      `
        float fr = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), rimPower);
        float seen = clamp(diffuseColor.a * 3.0, 0.0, 1.0);
        outgoingLight = mix(outgoingLight, rimColor, fr * seen);
        diffuseColor.a = clamp(diffuseColor.a * (1.0 + 1.5 * fr), 0.0, 1.0);
        #include <opaque_fragment>`
    );
  };
  return m;
}
var press = (part, t) => {
  if (!part) return;
  part.value.position.lerpVectors(part.min.position, part.max.position, t);
  part.value.quaternion.slerpQuaternions(part.min.quaternion, part.max.quaternion, t);
};
var HELD_NOTHING = [];
var THUMB_NEW = ["thumb-stick-pressed", "thumb-lower-pressed", "thumb-upper-pressed", "thumb-stick-ride"];
var THUMB_OWN = "thumb-own";
function thumbPoses(clips) {
  const named = (n) => clips.find((c) => c.name === n) ?? null;
  if (!THUMB_NEW.some(named)) return null;
  const bones = (named("thumb-stick")?.tracks ?? []).filter((t) => t.name.endsWith(".position")).map((t) => t.name.slice(0, -".position".length));
  if (bones.length !== THUMB_BONES) return null;
  const read = (n, keys = 1) => {
    const clip = named(n);
    if (!clip || Math.round(clip.duration) < keys - 1) return null;
    const out = new Float32Array(keys * THUMB_POSE);
    for (let b = 0; b < THUMB_BONES; b++)
      for (const [part, at2] of [["position", 0], ["quaternion", 3]]) {
        const track = clip.tracks.find((t) => t.name === `${bones[b]}.${part}`);
        if (!track) return null;
        const reader = track.createInterpolant();
        for (let k = 0; k < keys; k++) out.set(Array.from(reader.evaluate(k)), k * THUMB_POSE + b * 7 + at2);
      }
    return out;
  };
  const touching = THUMB_ON.map((n) => read(`thumb-${n}`));
  if (touching.some((p) => !p)) return null;
  const poses = { touching, ride: read("thumb-stick-ride", THUMB_RIDE_SIDE ** 2), pressed: THUMB_NEW.slice(0, 3).map((n) => read(n)) };
  if (!poses.ride && poses.pressed.every((p) => !p)) return null;
  const clipOf = (pose) => new THREE15.AnimationClip(
    THUMB_OWN,
    0,
    bones.flatMap((n, b) => [
      new THREE15.VectorKeyframeTrack(`${n}.position`, [0], pose.subarray(b * 7, b * 7 + 3), THREE15.InterpolateDiscrete),
      new THREE15.QuaternionKeyframeTrack(`${n}.quaternion`, [0], pose.subarray(b * 7 + 3, b * 7 + 7), THREE15.InterpolateDiscrete)
    ])
  );
  return { poses, clipOf };
}
var loader = null;
var loadGlb = (url) => (loader ??= new GLTFLoader()).loadAsync(url);
var made = /* @__PURE__ */ new Map();
function heldHand(at2, side, finish) {
  const base = at2.endsWith("/") ? at2 : `${at2}/`;
  const key = `${base}|${side}`;
  let got = made.get(key);
  if (!got) {
    got = Promise.all([loadGlb(`${base}controller-${side}.glb`), loadGlb(`${base}hand-${side}.glb`)]).then(([ctl, hand]) => buildHeldHand(ctl, hand, side, finish)).catch(() => null);
    made.set(key, got);
  }
  return got;
}
function buildHeldHand(ctl, hand, side, finish) {
  const group = new THREE15.Group();
  group.name = "nswp-held-hand";
  group.add(ctl.scene, hand.scene);
  holdUntilWarm(group, { withinMs: WARM.handsWithinMs });
  const look2 = (at2) => {
    const shell = rimMaterial({ color: 13163762, rim: 15268863, opacity: 0.16, rimPower: 3 });
    const edges = new THREE15.LineBasicMaterial({ color: 10479871, transparent: true, opacity: 0.55 });
    movedByPart(shell, at2);
    movedByPart(edges, at2);
    return { shell, edges };
  };
  mergedController(ctl.scene, side, look2);
  const skin = rimMaterial({ color: 4163327, rim: 10479871, opacity: 0.55, rimPower: 2.2, vertexAlpha: true });
  hand.scene.traverse((o) => {
    const mesh = o;
    if (!mesh.isMesh) return;
    mesh.material = skin;
    mesh.frustumCulled = false;
  });
  finish(group);
  ctl.scene.traverse((o) => {
    if (o.isLineSegments && o.parent) o.renderOrder = o.parent.renderOrder;
  });
  hand.scene.traverse((o) => {
    if (o.isMesh) o.renderOrder += 1;
  });
  const mixer = new THREE15.AnimationMixer(hand.scene);
  const actions = {};
  const found = thumbPoses(hand.animations);
  const thumb = found ? createHeldThumb(found.poses) : null;
  const thumbOwn = found && thumb ? found.clipOf(thumb.pose) : null;
  for (const clip of thumbOwn ? [...hand.animations.filter((c) => !THUMB_NEW.includes(c.name)), thumbOwn] : hand.animations) {
    const a = mixer.clipAction(clip);
    a.play();
    a.setEffectiveWeight(0);
    actions[clip.name] = a;
  }
  const node = (n) => ctl.scene.getObjectByName(n);
  const parts = {};
  for (const v of ["xr_standard_trigger", "xr_standard_squeeze", "xr_standard_thumbstick", "xr_standard_thumbstick_xaxis", "xr_standard_thumbstick_yaxis", "a_button", "b_button", "x_button", "y_button"]) {
    const value = node(`${v}_pressed_value`);
    const min = node(`${v}_pressed_min`);
    const max = node(`${v}_pressed_max`);
    if (value && min && max) parts[v] = { value, min, max };
  }
  const w = (n, v) => actions[n]?.setEffectiveWeight(v);
  for (const [n, a] of Object.entries(actions)) if (n.startsWith("hand-")) a.paused = true;
  const names = Object.keys(actions);
  const gripClips = names.filter((n) => n.startsWith("hand-"));
  const fingerClips = names.filter((n) => n.startsWith("index-") || n.startsWith("fingers-") || n.startsWith("thumb-"));
  const THUMBS = ["lower", "upper", "stick", "rest", "up"];
  const thumbs = THUMBS.map((n) => actions[`thumb-${n}`] ?? null);
  const GRIPS = ["wrap", "pinch", "flat", "trigger"];
  const posedFrom = new Float64Array(9).fill(NaN);
  const from = new Float64Array(9);
  const lowerButton = parts.a_button ?? parts.x_button;
  const upperButton = parts.b_button ?? parts.y_button;
  let posedAt = 0;
  let holding = null;
  const model = {
    group,
    palm: hand.scene.getObjectByName("palm") ?? null,
    get holding() {
      return holding ? { ...holding } : null;
    },
    get closed() {
      return holding !== null;
    },
    hold(grip) {
      ctl.scene.visible = !grip;
      holding = grip ? { pose: grip.pose, amount: Math.min(1, Math.max(0, grip.amount)), clip: !!actions[`hand-${grip.pose}-${side}`] } : null;
    },
    weights() {
      const out = Object.fromEntries(names.map((n) => [n, actions[n].getEffectiveWeight()]));
      if (!thumb || holding) return out;
      for (const n of THUMB_ON) out[`thumb-${n}`] = n === THUMB_ON[thumb.at] ? thumb.there : 0;
      found.poses.pressed.forEach((p, k) => p && (out[THUMB_NEW[k]] = thumb.pressed[k]));
      return out;
    },
    pose(pad, solid = false, now = performance.now()) {
      skin.opacity = solid ? 1 : 0.55;
      const b = pad?.buttons ?? HELD_NOTHING;
      const a = pad?.axes ?? HELD_NOTHING;
      const trigger = b[0]?.value ?? 0;
      const grip = b[1]?.value ?? 0;
      const x = a[2] ?? 0;
      const y = a[3] ?? 0;
      const since = Math.max(0, now - posedAt);
      posedAt = now;
      from.fill(0);
      if (holding) {
        from[0] = 1;
        from[1] = GRIPS.indexOf(holding.pose);
        from[2] = holding.amount;
      } else {
        from[1] = trigger;
        from[2] = grip;
        from[5] = x;
        from[6] = y;
        if (thumb) {
          thumb.read(b, x, y);
          from[3] = thumb.at;
          from[4] = thumb.want[0];
          from[7] = thumb.want[1];
          from[8] = thumb.want[2];
        } else {
          from[3] = THUMBS.indexOf(thumbOn(b));
          from[4] = b[3]?.pressed ? 1 : 0;
          from[7] = b[4]?.pressed ? 1 : 0;
          from[8] = b[5]?.pressed ? 1 : 0;
        }
      }
      let same = !(thumb && !holding && thumb.moving);
      for (let i = 0; i < 9; i++) if (from[i] !== posedFrom[i]) same = false;
      if (same) return;
      const settle = posedFrom[0] !== 0;
      posedFrom.set(from);
      w("hold", 1);
      for (const n of gripClips) w(n, 0);
      if (holding) {
        for (const n of fingerClips) w(n, 0);
        const clip = actions[`hand-${holding.pose}-${side}`];
        if (clip) {
          clip.time = holding.amount * clip.getClip().duration;
          w(`hand-${holding.pose}-${side}`, 1);
        } else {
          w("fingers-squeezed", holding.amount);
          w("fingers-open", 1 - holding.amount);
          w("index-rest", 1);
          w("thumb-rest", 1);
        }
        mixer.update(0);
        return;
      }
      w("index-rest", 1 - trigger);
      w("index-pulled", trigger);
      w("fingers-open", 1 - grip);
      w("fingers-squeezed", grip);
      if (thumb) {
        thumb.step(since, settle);
        w("thumb-rest", 0);
        w(THUMB_OWN, 1);
      } else for (let i = 0; i < THUMBS.length; i++) thumbs[i]?.setEffectiveWeight(i === from[3] ? 1 : 0);
      press(parts.xr_standard_trigger, trigger);
      press(parts.xr_standard_squeeze, grip);
      press(parts.xr_standard_thumbstick, thumb ? thumb.depth[0] : from[4]);
      press(parts.xr_standard_thumbstick_xaxis, (x + 1) / 2);
      press(parts.xr_standard_thumbstick_yaxis, (y + 1) / 2);
      press(lowerButton, thumb ? thumb.depth[1] : from[7]);
      press(upperButton, thumb ? thumb.depth[2] : from[8]);
      mixer.update(0);
    }
  };
  group.userData.nswpHeldModel = model;
  return model;
}
function mergedController(root, side, look2) {
  const parts = [];
  root.traverse((o) => o.isMesh && parts.push(o));
  const pieces = parts.map((mesh) => ({ g: mesh.geometry, edges: ownEdges(mesh) ?? new THREE15.EdgesGeometry(mesh.geometry, 35) }));
  const count = (g) => g.getAttribute("position").count;
  const points = pieces.reduce((n, p) => n + count(p.g), 0);
  const edgePoints = pieces.reduce((n, p) => n + count(p.edges), 0);
  const indices = pieces.reduce((n, p) => n + (p.g.index ? p.g.index.count : count(p.g)), 0);
  const position = new Float32Array(points * 3);
  const normal = new Float32Array(points * 3);
  const part = new Float32Array(points);
  const index = new (points > 65535 ? Uint32Array : Uint16Array)(indices);
  const linePosition = new Float32Array(edgePoints * 3);
  const linePart = new Float32Array(edgePoints);
  let from = 0;
  let i = 0;
  let edgeFrom = 0;
  pieces.forEach((p, k) => {
    const n = count(p.g);
    position.set(p.g.getAttribute("position").array, from * 3);
    normal.set(p.g.getAttribute("normal").array, from * 3);
    part.fill(k, from, from + n);
    if (p.g.index) for (let j = 0; j < p.g.index.count; j++) index[i++] = from + p.g.index.getX(j);
    else for (let j = 0; j < n; j++) index[i++] = from + j;
    linePosition.set(p.edges.getAttribute("position").array, edgeFrom * 3);
    linePart.fill(k, edgeFrom, edgeFrom + count(p.edges));
    from += n;
    edgeFrom += count(p.edges);
    p.edges.dispose();
  });
  root.traverse((o) => o.isLineSegments && (o.visible = false));
  const geometry = new THREE15.BufferGeometry();
  geometry.setAttribute("position", new THREE15.BufferAttribute(position, 3));
  geometry.setAttribute("normal", new THREE15.BufferAttribute(normal, 3));
  geometry.setAttribute("heldPart", new THREE15.BufferAttribute(part, 1));
  geometry.setIndex(new THREE15.BufferAttribute(index, 1));
  const lines = new THREE15.BufferGeometry();
  lines.setAttribute("position", new THREE15.BufferAttribute(linePosition, 3));
  lines.setAttribute("heldPart", new THREE15.BufferAttribute(linePart, 1));
  const at2 = parts.map(() => new THREE15.Matrix4());
  const toRoot = new THREE15.Matrix4();
  const place = () => {
    toRoot.copy(root.matrixWorld).invert();
    parts.forEach((p, k) => at2[k].multiplyMatrices(toRoot, p.matrixWorld));
  };
  const { shell, edges: edgeLook } = look2(at2);
  const one2 = new THREE15.Mesh(geometry, shell);
  one2.name = "nswp-held-controller";
  one2.userData.nswpHeldParts = at2;
  one2.frustumCulled = false;
  const edges = new THREE15.LineSegments(lines, edgeLook);
  edges.frustumCulled = false;
  const drawn5 = { side, one: one2, lines: edges, parts, look: look2 };
  one2.onBeforeRender = (_renderer, scene) => {
    place();
    heldSideDrawn(scene, drawn5);
  };
  edges.onBeforeRender = place;
  one2.add(edges);
  for (const p of parts) p.visible = false;
  root.add(one2);
  root.updateMatrixWorld(true);
  place();
}
function ownEdges(mesh) {
  const lines = mesh.parent?.children.find((o) => o.isLineSegments && o.position.equals(mesh.position) && o.quaternion.equals(mesh.quaternion) && o.scale.equals(mesh.scale));
  if (!lines) return null;
  const edges = new THREE15.BufferGeometry();
  edges.setAttribute("position", lines.geometry.getAttribute("position"));
  return edges;
}
function movedByPart(m, at2) {
  const before = m.onBeforeCompile.bind(m);
  m.onBeforeCompile = (s, r) => {
    before(s, r);
    s.uniforms.heldAt = { value: at2 };
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float heldPart;
uniform mat4 heldAt[${at2.length}];`).replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\nobjectNormal = mat3(heldAt[int(heldPart + 0.5)]) * objectNormal;").replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed = (heldAt[int(heldPart + 0.5)] * vec4(transformed, 1.0)).xyz;");
  };
  m.customProgramCacheKey = () => `nswp-held-parts-${at2.length}-${m.type}`;
}
function heldModelOn(grip) {
  const group = grip?.children.find((c) => c.name === "nswp-held-hand");
  return group?.userData.nswpHeldModel ?? null;
}

// packages/sdk/src/room-say.ts
function createRoomSay(o = {}) {
  const now = o.now ?? (() => Date.now());
  const later = o.later ?? ((fn, ms2) => setTimeout(fn, ms2));
  const cancel = o.cancel ?? ((t) => clearTimeout(t));
  let count = 0;
  let line = null;
  const own2 = /* @__PURE__ */ new Map();
  const sentAt = /* @__PURE__ */ new Map();
  const pending = /* @__PURE__ */ new Map();
  const held2 = /* @__PURE__ */ new Map();
  const handlers = /* @__PURE__ */ new Map();
  const tell = (name, pubkey, value) => {
    for (const fn of [...handlers.get(name) ?? []]) {
      try {
        fn(pubkey, value);
      } catch (err) {
        console.error("nswp-sdk heard listener failed", err);
      }
    }
  };
  const send = (name) => {
    pending.delete(name);
    if (!line) return;
    const mine = own2.get(name);
    sentAt.set(name, now());
    line.tellValue(valueWord(++count, name, mine ? mine.json : "null"));
  };
  const soon = (name) => {
    if (pending.has(name)) return;
    const wait = (sentAt.get(name) ?? -Infinity) + VALUE_EVERY_MS - now();
    if (wait <= 0) return send(name);
    pending.set(name, later(() => send(name), wait));
  };
  const forgetHeard = () => {
    for (const [name, members] of held2) {
      for (const pubkey of [...members.keys()]) {
        members.delete(pubkey);
        tell(name, pubkey, null);
      }
    }
    held2.clear();
  };
  return {
    say(name, value, options) {
      const roomOnly = !!options?.roomOnly;
      if (!line || !valueName(name)) return false;
      const json = valueJson(value);
      if (json === null) return false;
      const was = own2.get(name);
      if (json === "null") {
        if (!was) return true;
        own2.delete(name);
      } else {
        if (was?.json === json && was.roomOnly === roomOnly) return true;
        own2.set(name, { json, changedAt: now(), roomOnly });
      }
      soon(name);
      return true;
    },
    heard(name, fn) {
      if (!valueName(name) || typeof fn !== "function") return () => {
      };
      const set = handlers.get(name) ?? /* @__PURE__ */ new Set();
      handlers.set(name, set);
      set.add(fn);
      for (const [pubkey, h] of [...held2.get(name) ?? []]) {
        try {
          fn(pubkey, h.value);
        } catch (err) {
          console.error("nswp-sdk heard listener failed", err);
        }
      }
      return () => void set.delete(fn);
    },
    attach(session) {
      if (line) {
        for (const [name, h] of own2) if (h.roomOnly) own2.delete(name);
      }
      forgetHeard();
      for (const t of pending.values()) cancel(t);
      pending.clear();
      line = session;
      const mine = () => line === session;
      for (const name of own2.keys()) send(name);
      session.on("value", (m, name, value) => {
        if (!mine()) return;
        const members = held2.get(name) ?? /* @__PURE__ */ new Map();
        if (value === null) {
          if (members.delete(m.pubkey)) tell(name, m.pubkey, null);
          return;
        }
        held2.set(name, members);
        members.set(m.pubkey, { value, at: now() });
        if (members.size > VALUE_MEMBERS) {
          let oldest = null;
          let at2 = Infinity;
          for (const [k, h] of members) if (k !== m.pubkey && h.at < at2) [oldest, at2] = [k, h.at];
          if (oldest !== null) {
            members.delete(oldest);
            tell(name, oldest, null);
          }
        }
        tell(name, m.pubkey, value);
      });
      session.on("member", (m) => {
        if (!mine()) return;
        for (const [name, h] of own2) {
          let newer = 0;
          for (const other of held2.get(name)?.values() ?? []) if (other.at > h.changedAt) newer++;
          if (newer < VALUE_MEMBERS) session.tellValue(valueWord(++count, name, h.json), m.pubkey);
        }
      });
      session.on("leave", (m) => {
        if (!mine()) return;
        for (const [name, members] of held2) if (members.delete(m.pubkey)) tell(name, m.pubkey, null);
      });
    },
    left() {
      line = null;
      for (const [name, h] of own2) if (h.roomOnly) own2.delete(name);
      for (const t of pending.values()) cancel(t);
      pending.clear();
      forgetHeard();
    }
  };
}

// packages/sdk/src/held-tag.ts
import * as THREE16 from "three";
var HELD_TAG = {
  /** How long it shows when a thing is taken up, or changes hands, in seconds. */
  firstS: 5,
  /** How long it stays once the thumb has left B or Y, in seconds. */
  afterTouchS: 1.2,
  /** How long it takes to come and go, in seconds. */
  fadeS: 0.2,
  /** How wide it is, in metres. */
  width: 0.1,
  /** How far above the holding hand's grip, in metres. */
  above: 0.11
};
function heldTagLines(does, side) {
  if (!does) return [];
  const lines = [];
  if (does.use) lines.push(["Trigger", does.use]);
  if (does.second) lines.push([side === "left" ? "Y" : "B", does.second]);
  return lines;
}
var HELD_TAG_START = { key: "", left: 0, k: 0 };
function stepHeldTag(s, o) {
  const dt = Math.max(0, Number.isFinite(o.dt) ? o.dt : 0);
  if (!o.key) return { key: "", left: 0, k: Math.max(0, s.k - dt / HELD_TAG.fadeS) };
  let left = o.key !== s.key ? HELD_TAG.firstS : Math.max(0, s.left - dt);
  if (o.touching) left = Math.max(left, HELD_TAG.afterTouchS);
  const want = left > 0 ? 1 : 0;
  const from = o.key !== s.key ? 0 : s.k;
  const k = want ? Math.min(1, from + dt / HELD_TAG.fadeS) : Math.max(0, from - dt / HELD_TAG.fadeS);
  return { key: o.key, left, k };
}
var PX = 512;
var LINE = 92;
var PAD = 26;
function createHeldTag() {
  const group = new THREE16.Group();
  group.name = "nswp-held-tag";
  group.visible = false;
  const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
  const texture = canvas ? new THREE16.CanvasTexture(canvas) : null;
  if (texture) texture.colorSpace = THREE16.SRGBColorSpace;
  const material = new THREE16.MeshBasicMaterial({ map: texture, transparent: true, depthTest: false, depthWrite: false, opacity: 0 });
  const plane = new THREE16.Mesh(new THREE16.PlaneGeometry(1, 1), material);
  plane.renderOrder = 10;
  group.add(plane);
  let state = HELD_TAG_START;
  let lines = [];
  let side = null;
  let drawn5 = "";
  const at2 = new THREE16.Vector3();
  const eye2 = new THREE16.Vector3();
  const draw2 = (accent) => {
    const sig = JSON.stringify([lines, accent]);
    if (!canvas || !texture || sig === drawn5) return;
    drawn5 = sig;
    const h = PAD * 2 + LINE * lines.length;
    canvas.width = PX;
    canvas.height = h;
    const g = canvas.getContext("2d");
    if (!g) return;
    g.clearRect(0, 0, PX, h);
    g.fillStyle = "rgba(10, 16, 24, 0.86)";
    g.beginPath();
    g.roundRect(0, 0, PX, h, 30);
    g.fill();
    g.strokeStyle = accent;
    g.lineWidth = 4;
    g.stroke();
    g.textBaseline = "middle";
    lines.forEach(([control, what], i) => {
      const y = PAD + LINE * i + LINE / 2;
      g.font = "600 44px system-ui, sans-serif";
      const w = Math.max(70, g.measureText(control).width + 34);
      g.fillStyle = accent;
      g.beginPath();
      g.roundRect(PAD, y - 34, w, 68, 18);
      g.fill();
      g.fillStyle = "#0a1018";
      g.fillText(control, PAD + 17, y + 2);
      g.font = "500 48px system-ui, sans-serif";
      g.fillStyle = "#eef5fb";
      g.fillText(what, PAD + w + 24, y + 2);
    });
    texture.needsUpdate = true;
    plane.scale.set(HELD_TAG.width, HELD_TAG.width * h / PX, 1);
  };
  return {
    group,
    update(dt, o) {
      const now = o.grip && o.side ? heldTagLines(o.does, o.side) : [];
      const key = now.length ? `${o.side}|${JSON.stringify(now)}` : "";
      state = stepHeldTag(state, { dt, key, touching: !!o.touching && now.length > 0 });
      if (now.length) {
        lines = now;
        side = o.side;
      }
      material.opacity = state.k;
      group.visible = state.k > 1e-3 && !!o.grip;
      if (!group.visible || !o.grip) return;
      draw2(o.accent ?? "#ffb65c");
      o.grip.getWorldPosition(at2);
      at2.y += HELD_TAG.above;
      if (group.parent) group.parent.worldToLocal(group.position.copy(at2));
      else group.position.copy(at2);
      o.camera.getWorldPosition(eye2);
      group.lookAt(eye2);
    },
    get shown() {
      return { lines: state.k > 0 ? lines : [], side: state.k > 0 ? side : null, k: Math.round(state.k * 1e3) / 1e3 };
    },
    dispose() {
      group.removeFromParent();
      plane.geometry.dispose();
      material.dispose();
      texture?.dispose();
    }
  };
}

// packages/sdk/src/held-view.ts
var HELD_HOLD = {
  across: 0.72,
  down: 0.9,
  depth: 0.38,
  widest: 0.3,
  tallest: 0.62,
  turn: [0.05, 0.07, 0.02]
};
var HELD_HOLD_TOUCH = {
  across: 0.59,
  down: 0.9,
  depth: 0.38,
  widest: 0.42,
  tallest: 0.38,
  turn: [0.05, 0.07, 0.02]
};
var heldSize = (size) => ({ wide: size[0] ?? 0.2, tall: size[1] ?? 0.3, long: size[2] ?? 0.2 });
function shownSize(size, turn3) {
  const [rx, ry, rz] = turn3.map(Math.abs);
  const wide = size.wide * Math.cos(ry) + size.long * Math.sin(ry) + size.tall * Math.sin(rz);
  const tall = size.tall * Math.cos(rz) * Math.cos(rx) + size.wide * Math.sin(rz) + size.long * Math.sin(rx);
  return { wide, tall };
}
var nearEnd = (size, turn3) => size.long / 2 * Math.cos(turn3[1] ?? 0) * Math.cos(turn3[0] ?? 0);
function placeInView(view, hold, size) {
  const half = Math.tan(view.fov * Math.PI / 360);
  const shown2 = shownSize(size, hold.turn);
  const back3 = nearEnd(size, hold.turn);
  const depth = Math.max(hold.depth, back3 + shown2.wide / (2 * half * view.aspect * hold.widest), back3 + shown2.tall / (2 * half * hold.tallest));
  return { x: (2 * hold.across - 1) * depth * half * view.aspect, y: (1 - 2 * hold.down) * depth * half, z: -depth, depth };
}
function shareOfView(view, p) {
  const half = Math.tan(view.fov * Math.PI / 360);
  const d = -p.z;
  return { across: (p.x / (d * half * view.aspect) + 1) / 2, down: (1 - p.y / (d * half)) / 2 };
}
var HELD_CLEAR = 8;
var HELD_NUDGE_MOST = 0.06;
var HELD_SMALLEST = 0.6;
function partOnView(view, hold, size, part) {
  const at2 = placeInView(view, hold, size);
  const [ax, ay, az] = hold.turn;
  let [x, y, z] = part;
  [x, y] = [x * Math.cos(az) - y * Math.sin(az), x * Math.sin(az) + y * Math.cos(az)];
  [x, z] = [x * Math.cos(ay) + z * Math.sin(ay), -x * Math.sin(ay) + z * Math.cos(ay)];
  [y, z] = [y * Math.cos(ax) - z * Math.sin(ax), y * Math.sin(ax) + z * Math.cos(ax)];
  return shareOfView(view, { x: at2.x + x, y: at2.y - size.tall / 2 + y, z: at2.z + z });
}
function clearParts(view, hold, size, parts, covers) {
  const { width, height } = view;
  const near2 = covers.filter((c) => c.w > 0 && c.h > 0 && c.y < height && c.x < width && c.x + c.w > 0);
  if (!near2.length || !parts.length || width <= 0 || height <= 0) return hold;
  const covered = (h) => parts.some((p) => {
    const s = partOnView(view, h, size, p);
    const x = s.across * width;
    const y = s.down * height;
    return near2.some((c) => x > c.x - HELD_CLEAR && x < c.x + c.w + HELD_CLEAR && y > c.y - HELD_CLEAR && y < c.y + c.h + HELD_CLEAR);
  });
  if (!covered(hold)) return hold;
  const STEPS = 12;
  for (let k = 1; k <= STEPS; k++) {
    const up = { ...hold, down: hold.down - HELD_NUDGE_MOST * k / STEPS };
    if (!covered(up)) return up;
  }
  const lifted = { ...hold, down: hold.down - HELD_NUDGE_MOST };
  const topOf = (h) => Math.min(...parts.map((p) => partOnView(view, h, size, p).down));
  const top = topOf(lifted);
  let smaller = lifted;
  for (let k = 1; k <= 8; k++) {
    const share = 1 - (1 - HELD_SMALLEST) * k / 8;
    smaller = { ...lifted, widest: hold.widest * share, tallest: hold.tallest * share, depth: hold.depth / share };
    for (let i = 0; i < 3; i++) smaller = { ...smaller, down: smaller.down + (top - topOf(smaller)) };
    if (!covered(smaller)) return smaller;
  }
  return smaller;
}

// packages/sdk/src/held-over.ts
var HELD_OVER = {
  /** The share of the depth range nearest the eye that a held thing is drawn in. */
  share: 0.01
};
var HELD_OVER_LINE = `gl_Position.z = mix(-gl_Position.w, gl_Position.z, ${HELD_OVER.share.toFixed(4)});`;
var madeFrom = /* @__PURE__ */ new WeakMap();
var isDrawnOver = (m) => madeFrom.has(m);
var heldOverCopy = (from) => {
  const copy = from.clone();
  const before = from.onBeforeCompile;
  const key = from.customProgramCacheKey.bind(from);
  copy.onBeforeCompile = (shader, renderer) => {
    before.call(from, shader, renderer);
    shader.vertexShader = shader.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
	${HELD_OVER_LINE}`);
  };
  copy.customProgramCacheKey = () => `${key()}|nswp-held-over`;
  madeFrom.set(copy, from);
  return copy;
};
var trueDepthAgain = (copy) => {
  const from = madeFrom.get(copy);
  if (!from) return copy;
  const c = copy;
  const f = from;
  if (c.userData?.nswpTint) {
    if (c.color && f.color) f.color.copy(c.color);
    if (c.emissive && f.emissive) f.emissive.copy(c.emissive);
  }
  copy.dispose();
  return from;
};
function drawnOver(root, drawOver) {
  const copies = /* @__PURE__ */ new Map();
  const made2 = (m) => copies.get(m) ?? copies.set(m, heldOverCopy(m)).get(m);
  const done = /* @__PURE__ */ new Map();
  const undone = (m) => done.get(m) ?? done.set(m, trueDepthAgain(m)).get(m);
  root.traverse((o) => {
    const mesh = o;
    if (!mesh.isMesh || !mesh.material) return;
    const one2 = (m) => drawOver ? madeFrom.has(m) || m.isRawShaderMaterial ? m : made2(m) : undone(m);
    const now = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    if (now.every((m) => madeFrom.has(m) === drawOver || drawOver && m.isRawShaderMaterial)) return;
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(one2) : one2(mesh.material);
  });
}

// packages/sdk/src/door-privacy.ts
import * as THREE17 from "three";
function transitPose() {
  let safe;
  return {
    reset() {
      safe = void 0;
    },
    next(held2, current) {
      if (held2) return safe;
      const pose = current();
      safe = { head: pose.head };
      return pose;
    }
  };
}
function arrivalOpacity(peer, clock, hidden, motion) {
  if (hidden) return 0;
  peer.placedAt ??= clock;
  return motion ? THREE17.MathUtils.clamp((clock - peer.placedAt) / 0.3, 0, 1) : 1;
}
function doorPrivacy() {
  const current = new THREE17.Vector3(), before = new THREE17.Vector3(), hit = new THREE17.Vector3();
  const local3 = new THREE17.Matrix4(), box2 = new THREE17.Box3();
  const frames = /* @__PURE__ */ new WeakMap();
  const positions = /* @__PURE__ */ new WeakMap();
  function overlaps(object, inv, r, h, side) {
    if (!object.visible) return false;
    if (object.isMesh || object.isSprite || object.isLine) {
      const mesh = object;
      const geometry = mesh.geometry;
      if (geometry) {
        if (!geometry.boundingBox) geometry.computeBoundingBox();
        if (!geometry.boundingBox) return true;
        local3.multiplyMatrices(inv, mesh.matrixWorld);
        box2.copy(geometry.boundingBox).applyMatrix4(local3);
        if ((side > 0 ? box2.min.z <= 0 : box2.max.z >= 0) && box2.min.x <= r && box2.max.x >= -r && box2.min.y <= h && box2.max.y >= 0) return true;
      }
    }
    for (const child of object.children) if (overlaps(child, inv, r, h, side)) return true;
    return false;
  }
  return (root, head2, gates) => {
    let record = positions.get(root);
    if (!record) {
      record = { previous: head2.clone(), side: 1 };
      positions.set(root, record);
    }
    const { previous } = record;
    let hide = false, fresh = false, blocked = false;
    for (const gate of gates) {
      if (!gate.eligible || gate.pane?.visible === false) continue;
      let parent = gate.frame;
      while (parent && parent.visible) parent = parent.parent;
      if (parent) continue;
      const matrix = gate.frame.matrixWorld;
      let f = frames.get(gate.frame);
      if (!f || !f.world.equals(matrix)) {
        if (!(Math.abs(matrix.determinant()) > 1e-10)) continue;
        const inv = matrix.clone().invert();
        f = { world: matrix.clone(), inv, pad: 2 * inv.getMaxScaleOnAxis() };
        frames.set(gate.frame, f);
      }
      const r = gate.profile.width / 2, h = gate.profile.height;
      current.copy(head2).applyMatrix4(f.inv);
      before.copy(previous).applyMatrix4(f.inv);
      const latched = record.frame === gate.frame && record.key === gate.key && gate.revision === record.revision;
      const side = latched ? record.side : Math.sign(before.z) || Math.sign(current.z) || 1;
      if (current.z * side <= 0) {
        const t = latched || before.z === current.z ? 1 : before.z / (before.z - current.z);
        hit.lerpVectors(before, current, t);
        const rise = gate.profile.shape === "rect" ? 0 : Math.max(0, hit.y - gate.profile.spring);
        if (hit.y >= 0 && hit.y <= h && hit.x * hit.x + rise * rise <= r * r) {
          record.frame = gate.frame;
          record.key = gate.key;
          record.revision = gate.revision;
          record.side = side;
          hide = blocked = true;
          break;
        }
      }
      if (Math.abs(current.z) > f.pad || Math.abs(current.x) > r + f.pad || current.y < -f.pad || current.y > h + f.pad) continue;
      if (!fresh) {
        root.updateWorldMatrix(true, true);
        fresh = true;
      }
      if (overlaps(root, f.inv, r, h, side)) hide = true;
    }
    if (!blocked) record.frame = void 0;
    previous.copy(head2);
    return hide;
  };
}

// packages/sdk/src/gone.ts
import * as THREE18 from "three";
var GONE_FRESH_MS = 3e3;
function goneFrom(s, o) {
  const lastHeard = /* @__PURE__ */ new Map();
  s.on("pose", (m, pose) => {
    const heard = lastHeard.get(m.pubkey);
    if (heard) {
      heard.at.fromArray(pose.head.position);
      heard.t = Date.now();
    } else lastHeard.set(m.pubkey, { at: new THREE18.Vector3().fromArray(pose.head.position), t: Date.now() });
  });
  s.on("leave", (m) => {
    const heard = lastHeard.get(m.pubkey);
    lastHeard.delete(m.pubkey);
    if (o.quitting?.() || s.isBlocked(m.pubkey)) return;
    o.tell(m.pubkey, heard && !o.hidden?.() && Date.now() - heard.t <= GONE_FRESH_MS ? heard.at.clone() : null);
  });
}

// packages/sdk/src/blocks.ts
import { cleanName, shortNpub } from "@nswp/core";
var BLOCK_LIMIT = 500;
var KEY = "nswp:blocked";
var HEX = /^[0-9a-f]{64}$/;
function cleanBlocked(input) {
  if (!Array.isArray(input)) return [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const b of input) {
    if (!b || typeof b !== "object") continue;
    const { key, name, at: at2 } = b;
    if (typeof key !== "string" || !HEX.test(key) || seen.has(key)) continue;
    seen.add(key);
    const called = typeof name === "string" ? cleanName(name) : "";
    out.push({ key, name: called || shortNpub(key), at: typeof at2 === "number" && Number.isFinite(at2) && at2 > 0 ? Math.floor(at2) : 0 });
    if (out.length >= BLOCK_LIMIT) break;
  }
  return out;
}
function withBlocked(list, who, now = Math.floor(Date.now() / 1e3)) {
  if (!HEX.test(who.key) || list.some((b) => b.key === who.key)) return list;
  return cleanBlocked([{ key: who.key, name: who.name ?? "", at: now }, ...list]);
}
function withoutBlocked(list, key) {
  return list.filter((b) => b.key !== key);
}
var local = () => {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
};
function loadBlocked(storage = local()) {
  try {
    return cleanBlocked(JSON.parse(storage?.getItem(KEY) ?? "[]"));
  } catch {
    return [];
  }
}
function storeBlocked(list, storage = local()) {
  try {
    if (list.length) storage?.setItem(KEY, JSON.stringify(cleanBlocked(list)));
    else storage?.removeItem(KEY);
  } catch {
  }
}

// packages/sdk/src/items.ts
import { canBeWorn, HAT_BUDGET, overHatLimits, readGlb, tintSlot } from "@nswp/core";
import * as THREE19 from "three";
import { GLTFLoader as GLTFLoader2 } from "three/examples/jsm/loaders/GLTFLoader.js";
import { overHatLimits as overHatLimits2 } from "@nswp/core";
function applyTints(root, item, tints = {}) {
  root.traverse((o) => {
    const mesh = o;
    if (!mesh.isMesh) return;
    for (const material of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
      const slot = material.userData.nswpTint ?? "";
      if (!slot) continue;
      const color = tints[slot] ?? item.tints.find((t) => t.slot === slot)?.color;
      if (!color || !/^#[0-9a-f]{6}$/.test(color)) continue;
      const m = material;
      m.color?.set(color);
      if (m.userData.nswpGlows) m.emissive?.set(color);
    }
  });
}
function tinted(root, item, tints) {
  if (!item.tints.length) return root;
  root.traverse((o) => {
    const mesh = o;
    if (!mesh.isMesh) return;
    const own2 = (material) => {
      const slot = tintSlot(material.name);
      if (!slot || !item.tints.some((t) => t.slot === slot)) return material;
      const copy = material.clone();
      copy.userData = { ...copy.userData, nswpTint: slot, nswpGlows: (material.emissive?.getHex() ?? 0) !== 0 };
      return copy;
    };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(own2) : own2(mesh.material);
  });
  applyTints(root, item, tints);
  return root;
}
function withinBudget(root) {
  let triangles = 0;
  let meshes = 0;
  const materials2 = /* @__PURE__ */ new Set();
  let ok = true;
  root.traverse((o) => {
    const mesh = o;
    if (!mesh.isMesh) return;
    meshes++;
    const g = mesh.geometry;
    triangles += Math.floor((g.index ? g.index.count : g.attributes.position?.count ?? 0) / 3);
    for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
      materials2.add(m);
      for (const value of Object.values(m)) {
        const image = value?.isTexture ? value.image : null;
        if (image && Math.max(image.width ?? 0, image.height ?? 0) > ITEM_BUDGET.texture) ok = false;
      }
    }
  });
  return ok && meshes > 0 && meshes <= ITEM_BUDGET.meshes && triangles <= ITEM_BUDGET.triangles && materials2.size <= ITEM_BUDGET.materials;
}
function fitToSize(root, size) {
  const box2 = new THREE19.Box3().setFromObject(root);
  const has = box2.getSize(new THREE19.Vector3());
  const scale = Math.min(size[0] / (has.x || 1), size[1] / (has.y || 1), size[2] / (has.z || 1));
  const holder = new THREE19.Group();
  root.scale.multiplyScalar(Number.isFinite(scale) && scale > 0 ? scale : 1);
  const fitted = new THREE19.Box3().setFromObject(root);
  const centre = fitted.getCenter(new THREE19.Vector3());
  root.position.x -= centre.x;
  root.position.z -= centre.z;
  root.position.y -= fitted.min.y;
  holder.add(root);
  return holder;
}
function createItems(opts = {}) {
  const store = createItemStore(opts);
  const made2 = /* @__PURE__ */ new Map();
  const clipsOf = /* @__PURE__ */ new Map();
  const marker = (item) => {
    const [w, h, d] = item.size;
    const box2 = new THREE19.Mesh(new THREE19.BoxGeometry(w, h, d), new THREE19.MeshBasicMaterial({ color: 10135476, wireframe: true }));
    box2.position.y = h / 2;
    const holder = new THREE19.Group();
    holder.add(box2);
    return holder;
  };
  const load = (named) => {
    const key = `${named.model.sha256}:${named.size.join(",")}`;
    let got = made2.get(key);
    if (!got) {
      const asking = (async () => {
        const checked = await store.modelBytes(named);
        if (!checked) {
          queueMicrotask(() => {
            if (made2.get(key) === asking) made2.delete(key);
          });
          return null;
        }
        const { bytes } = checked;
        try {
          const read = await new GLTFLoader2().parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), "");
          const extra = [];
          read.scene.traverse((o) => {
            if (o.isLight || o.isCamera) extra.push(o);
          });
          for (const o of extra) o.removeFromParent();
          if (!withinBudget(read.scene)) return null;
          clipsOf.set(key, (read.animations ?? []).slice(0, 8));
          return fitToSize(read.scene, named.size);
        } catch {
          return null;
        }
      })();
      got = asking;
      made2.set(key, got);
    }
    return got;
  };
  const wornMade = /* @__PURE__ */ new Map();
  const readWorn = (sha256, bytes) => {
    let got = wornMade.get(sha256);
    if (!got) {
      got = new GLTFLoader2().parseAsync(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), "").then((read) => {
        const extra = [];
        read.scene.traverse((o) => {
          if (o.isLight || o.isCamera) extra.push(o);
        });
        for (const o of extra) o.removeFromParent();
        return { scene: read.scene, clips: (read.animations ?? []).slice(0, 8) };
      }).catch(() => null);
      wornMade.set(sha256, got);
    }
    return got;
  };
  return {
    ...store,
    async worn(item, tints) {
      if (!canBeWorn(item)) return { ok: false, said: `${item.title} isn't something to wear.` };
      if (item.script) return { ok: false, said: `${item.title} does things of its own, which a hat may not.` };
      if (!showsItems()) return { ok: false, said: "You have items turned off. Turn them on to wear one." };
      const checked = await store.modelBytes(item);
      if (!checked) return { ok: false, said: `${item.title} couldn't be fetched just now, or its file isn't what its maker signed.` };
      if (!readGlb(checked.bytes, HAT_BUDGET).ok) return { ok: false, said: `${item.title} isn't worn: it has ${overHatLimits(checked.bytes.length, checked.count)}.` };
      const read = await readWorn(item.model.sha256, checked.bytes);
      if (!read) return { ok: false, said: `${item.title}'s file couldn't be read.` };
      return { ok: true, model: tinted(read.scene.clone(true), item, tints), clips: read.clips };
    },
    async model(item, tints) {
      if (!showsItems()) return marker(item);
      const got = await load(item);
      return got ? tinted(got.clone(true), item, tints) : marker(item);
    },
    marker,
    clips: (item) => clipsOf.get(`${item.model.sha256}:${item.size.join(",")}`) ?? [],
    async sent(item, name, tints) {
      const send = item.sends.find((x) => x.name === name);
      if (!send) return marker({ size: [0.03, 0.03, 0.1] });
      if (!showsItems()) return marker(send);
      const got = await load(send);
      return got ? tinted(got.clone(true), item, tints) : marker(send);
    }
  };
}

// packages/sdk/src/play.ts
import {
  hypot3 as hypot32,
  buildDid,
  buildHit,
  buildShot,
  buildState,
  cleanItemsRule,
  itemAllowed,
  isPose,
  createRate as createRate2,
  GRAVITY,
  HEALTH,
  howHeld as howHeld2,
  meetsPerson,
  parseDid,
  parseHit,
  parseShot,
  parseState,
  PERSON_SHAPE,
  PLAY_LIMITS,
  shotAt,
  struck
} from "@nswp/core";
import * as THREE20 from "three";

// packages/sdk/src/item-box.ts
import { cleanAsk, createRate, ITEM_ASKS } from "@nswp/core";
function runInBox(script, on2, opts = {}) {
  if (typeof document === "undefined") return Promise.resolve(null);
  return new Promise((resolve) => {
    const frame3 = document.createElement("iframe");
    frame3.setAttribute("sandbox", "allow-scripts");
    frame3.setAttribute("aria-hidden", "true");
    frame3.tabIndex = -1;
    frame3.style.cssText = "position:absolute;width:0;height:0;border:0;visibility:hidden";
    frame3.src = opts.url ?? new URL("item-box.html", document.baseURI).href;
    const gates = Object.fromEntries(Object.entries(ITEM_ASKS).map(([name, g]) => [name, createRate(g.burst, g.perSecond)]));
    let running = false;
    let over = false;
    let began = 0;
    let ticking;
    const say = (m) => frame3.contentWindow?.postMessage({ nswpItemBox: 1, ...m }, "*");
    const end = (why) => {
      if (over) return;
      over = true;
      const was = running;
      running = false;
      clearInterval(ticking);
      clearTimeout(giveUp);
      removeEventListener("message", heard);
      frame3.remove();
      if (was) on2.stopped?.(why);
      else resolve(null);
    };
    const run2 = {
      tell(event, arg) {
        if (running) say({ t: "event", name: event, ...arg === void 0 ? {} : { arg } });
      },
      stop: () => end("asked"),
      get running() {
        return running;
      }
    };
    const heard = (e) => {
      if (e.source !== frame3.contentWindow) return;
      const m = e.data;
      if (!m || m.nswpItemBox !== 1) return;
      if (m.t === "ready") say({ t: "run", script });
      else if (m.t === "started" && !running && !over) {
        running = true;
        began = performance.now();
        clearTimeout(giveUp);
        ticking = setInterval(() => run2.tell("tick", Math.round(performance.now() - began)), 100);
        resolve(run2);
      } else if (m.t === "ask" && running) {
        const ask = cleanAsk(m.name, m.args);
        if (ask && gates[ask.ask].take(performance.now())) on2.ask(ask);
      } else if (m.t === "stopped") end(String(m.why ?? "stopped"));
      else if (m.t === "error" && !running) end("failed");
    };
    addEventListener("message", heard);
    const giveUp = setTimeout(() => end("no box"), opts.startMs ?? 5e3);
    frame3.addEventListener("error", () => end("no box"));
    document.body.append(frame3);
  });
}

// packages/sdk/src/play.ts
var HEAD_BALL = { radius: 0.14, back: 0.06, up: 0.04 };
var HIT_MARGIN = { metres: 1, seconds: 0.5 };
function drawn2(width, height, paint2) {
  if (typeof document === "undefined") {
    const blank2 = new THREE20.Sprite(new THREE20.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false }));
    blank2.userData.nswpNoHit = true;
    return blank2;
  }
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d");
  if (g) paint2(g);
  const map = new THREE20.CanvasTexture(canvas);
  map.colorSpace = THREE20.SRGBColorSpace;
  const sprite = new THREE20.Sprite(new THREE20.SpriteMaterial({ map, transparent: true, depthTest: false, depthWrite: false }));
  sprite.renderOrder = 999;
  sprite.userData.nswpNoHit = true;
  return sprite;
}
var repaint2 = (sprite, paint2) => {
  const map = sprite.material.map;
  if (!map) return;
  const canvas = map.image;
  const g = canvas.getContext("2d");
  if (!g) return;
  g.clearRect(0, 0, canvas.width, canvas.height);
  paint2(g, canvas.width, canvas.height);
  map.needsUpdate = true;
};
var WARN = "#ff5d52";
var paintHealth = (g, w, h, o) => {
  const low = o.value <= Math.ceil(o.full / 3);
  const ink = o.down || low ? WARN : o.accent;
  g.fillStyle = "rgba(10,12,16,0.8)";
  g.beginPath();
  g.roundRect(1.5, 1.5, w - 3, h - 3, (h - 3) / 2);
  g.fill();
  g.globalAlpha = 0.5;
  g.strokeStyle = ink;
  g.lineWidth = 2.5;
  g.stroke();
  g.globalAlpha = 1;
  let x0 = h * 0.42;
  if (o.heart !== false) {
    const [cx, cy, r] = [h * 0.56, h * 0.47, h * 0.13];
    g.fillStyle = ink;
    g.beginPath();
    g.arc(cx - r, cy, r, Math.PI, 0);
    g.arc(cx + r, cy, r, Math.PI, 0);
    g.lineTo(cx, cy + r * 2.5);
    g.closePath();
    g.fill();
    x0 = h * 1.02;
  }
  const x1 = w - h * 0.42;
  if (o.down) {
    g.fillStyle = WARN;
    g.font = `600 ${Math.round(h * 0.42)}px system-ui, sans-serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText("Tagged out", (x0 + x1) / 2, h / 2 + 1, x1 - x0);
    return;
  }
  const gap = h * 0.11;
  const each = (x1 - x0 - gap * (o.full - 1)) / o.full;
  const [top, tall] = [h * 0.3, h * 0.4];
  for (let i = 0; i < o.full; i++) {
    const x = x0 + i * (each + gap);
    g.fillStyle = "rgba(255,255,255,0.14)";
    g.beginPath();
    g.roundRect(x, top, each, tall, tall / 3);
    g.fill();
    const part = i < o.value ? 1 : i === o.value ? Math.max(0, Math.min(1, o.growing ?? 0)) : 0;
    if (part <= 0) continue;
    g.globalAlpha = i < o.value ? 1 : 0.55;
    g.fillStyle = ink;
    g.beginPath();
    g.roundRect(x, top, Math.max(tall / 2, each * part), tall, tall / 3);
    g.fill();
    g.globalAlpha = 1;
  }
};
function viaOf(shot, t0, t1) {
  const pieces = Math.min(24, Math.ceil((t1 - t0) / 0.03 - 1e-9));
  if (!(pieces > 1)) return {};
  return { via: Array.from({ length: pieces - 1 }, (_, i) => shotAt(shot, t0 + (t1 - t0) * (i + 1) / pieces)) };
}
function createPlay(o) {
  const things = [];
  const pending = /* @__PURE__ */ new Set();
  const heardShots = /* @__PURE__ */ new Map();
  const rates = /* @__PURE__ */ new Map();
  const bars = /* @__PURE__ */ new Map();
  const blinking = /* @__PURE__ */ new Set();
  const mixers = /* @__PURE__ */ new Map();
  const soundsOf = /* @__PURE__ */ new Map();
  const ray = new THREE20.Raycaster();
  const v = new THREE20.Vector3();
  const w = new THREE20.Vector3();
  let clock = 0;
  let lastAt = null;
  let sent2 = 0;
  let landed = 0;
  let taken2 = 0;
  let nextId = Math.floor(Math.random() * 1e3);
  const active = () => cleanItemsRule(o.rule()) !== "none" && showsItems();
  const muted = (pubkey) => cleanItemsRule(o.rule()) === "allowed" && !!o.itemsMuted?.(pubkey);
  const hud = new THREE20.Group();
  hud.userData.nswpNoHit = true;
  if (!o.deferred) o.camera.add(hud);
  const cross = drawn2(64, 64, (g) => {
    g.strokeStyle = "rgba(255,255,255,0.9)";
    g.lineWidth = 3;
    g.beginPath();
    g.arc(32, 32, 9, 0, Math.PI * 2);
    g.stroke();
    g.fillStyle = "rgba(255,255,255,0.9)";
    g.fillRect(31, 31, 2, 2);
  });
  cross.position.set(0, 0, -1);
  cross.scale.setScalar(0.035);
  cross.visible = false;
  const mark = drawn2(64, 64, (g) => {
    g.strokeStyle = "#ffffff";
    g.lineWidth = 6;
    g.lineCap = "round";
    for (const [a, b, c, e] of [[10, 10, 24, 24], [54, 10, 40, 24], [10, 54, 24, 40], [54, 54, 40, 40]]) {
      g.beginPath();
      g.moveTo(a, b);
      g.lineTo(c, e);
      g.stroke();
    }
  });
  mark.position.set(0, 0, -1);
  mark.scale.setScalar(0.07);
  mark.visible = false;
  let markUntil = 0;
  const accent = () => o.theme?.().accent ?? "#7be495";
  const lively = () => (o.theme?.().motion ?? true) && !isPresenting();
  const own2 = { value: HEALTH.full, full: HEALTH.full, struckAt: -1e9, downUntil: 0, shownUntil: 0, regenAt: 0, flash: 0, painted: -1, shown: 0 };
  const ownBar = drawn2(384, 64, (g) => paintHealth(g, 384, 64, { value: own2.value, full: own2.full, accent: accent() }));
  ownBar.scale.set(0.3, 0.05, 1);
  ownBar.material.opacity = 0;
  ownBar.visible = false;
  const edge2 = drawn2(256, 256, (g) => {
    const fade = g.createRadialGradient(128, 128, 70, 128, 128, 180);
    fade.addColorStop(0, "rgba(255,70,60,0)");
    fade.addColorStop(1, "rgba(255,70,60,0.95)");
    g.fillStyle = fade;
    g.fillRect(0, 0, 256, 256);
  });
  edge2.position.set(0, 0, -0.6);
  edge2.renderOrder = 997;
  edge2.visible = false;
  const glitch = drawn2(8, 128, (g) => {
    for (let y = 0; y < 128; ) {
      const tall = 1 + Math.floor(Math.random() * 7);
      const kind = Math.random();
      g.fillStyle = kind < 0.55 ? "rgba(0,0,0,0)" : kind < 0.75 ? "rgba(255,255,255,0.5)" : kind < 0.9 ? "rgba(80,240,255,0.45)" : "rgba(255,70,160,0.45)";
      g.fillRect(0, y, 8, tall);
      y += tall;
    }
  });
  if (glitch.material.map) glitch.material.map.wrapT = THREE20.RepeatWrapping;
  glitch.position.set(0, 0, -0.58);
  glitch.renderOrder = 998;
  glitch.visible = false;
  hud.add(cross, mark, ownBar, edge2, glitch);
  const paintOwn = () => {
    const down = own2.downUntil > 0;
    const growing = own2.regenAt ? (clock - own2.regenAt) / HEALTH.regenSeconds : 0;
    repaint2(ownBar, (g, cw, ch) => paintHealth(g, cw, ch, { value: own2.value, full: own2.full, accent: accent(), growing, down }));
    own2.painted = clock;
  };
  const sayState = () => {
    const said = buildState({ name: "health", value: own2.value, full: own2.full });
    if (said && o.me()) o.tell(said);
    paintOwn();
    own2.shownUntil = clock + 2.5;
    o.onChange?.();
  };
  const soundOf = (item2, name) => {
    const named = item2.sounds[name];
    if (!named || !o.sounds) return Promise.resolve(null);
    let got = soundsOf.get(named.sha256);
    if (!got) {
      got = o.items.sound(item2, name).then((bytes) => bytes && o.sounds ? o.sounds.decode(bytes) : null);
      soundsOf.set(named.sha256, got);
    }
    return got;
  };
  const lastTake = /* @__PURE__ */ new Map();
  const take = (item2, name) => {
    const takes = [name, ...[2, 3, 4].map((n) => `${name}-${n}`)].filter((n) => item2.sounds[n]);
    if (takes.length < 2) return name;
    const others = takes.filter((n) => n !== lastTake.get(`${item2.id}:${name}`));
    const chosen = others[Math.floor(Math.random() * others.length)];
    lastTake.set(`${item2.id}:${name}`, chosen);
    return chosen;
  };
  const hear = (item2, said, at2) => {
    if (!said || !o.sounds || !active()) return;
    const name = take(item2, said);
    void soundOf(item2, name).then((sound) => {
      if (!sound || !o.sounds) return;
      if (!at2) return o.sounds.playForeign(sound);
      o.camera.getWorldPosition(v);
      const to = w.copy(at2).sub(v);
      const distance = to.length();
      const right = new THREE20.Vector3(1, 0, 0).applyQuaternion(o.camera.getWorldQuaternion(new THREE20.Quaternion()));
      const pan = distance < 0.01 ? 0 : THREE20.MathUtils.clamp(to.normalize().dot(right), -1, 1) * Math.min(1, distance / 1.5);
      o.sounds.playForeign(sound, { distance, pan });
    });
  };
  const poses = /* @__PURE__ */ new WeakMap();
  let clipsSaid = [];
  const animate = (item2, model2, name, who = "") => {
    if (o.deferred && clipsSaid.length < 16) clipsSaid.push({ who, name });
    if (!model2) return;
    const clip = o.items.clips(item2).find((c) => c.name === name);
    if (!clip) return;
    let mixer = mixers.get(model2);
    if (!mixer) {
      mixer = new THREE20.AnimationMixer(model2);
      mixers.set(model2, mixer);
    }
    const action = mixer.clipAction(clip);
    const pose = isPose(name);
    if (pose) {
      const was = poses.get(model2);
      if (was && was !== action) was.stop();
      poses.set(model2, action);
    }
    action.reset();
    action.setLoop(THREE20.LoopOnce, 1);
    action.clampWhenFinished = pose;
    action.play();
  };
  let solids = [];
  let solidsAt = -1e9;
  const worldShapes = () => {
    if (clock - solidsAt < 1.5) return solids;
    solidsAt = clock;
    const found = [];
    const walk = (node) => {
      if (node === o.rig || node === o.camera || node.userData.nswpNoHit || !node.visible) return;
      const mesh = node;
      if (mesh.isMesh && mesh.geometry) {
        const material = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
        const shape = material && material.side !== THREE20.BackSide && !(material.transparent && material.opacity < 0.35) && material.blending !== THREE20.AdditiveBlending;
        if (shape && (o.solid ? o.solid(mesh) : true)) found.push(mesh);
      }
      for (const child of node.children) walk(child);
    };
    walk(o.scene);
    solids = found;
    return solids;
  };
  const floorUnder = (at2) => {
    ray.set(w.set(at2.x, at2.y + 0.05, at2.z), new THREE20.Vector3(0, -1, 0));
    ray.far = 60;
    const hit = ray.intersectObjects(worldShapes(), false)[0];
    return hit ? hit.point.y : o.rig.getWorldPosition(new THREE20.Vector3()).y;
  };
  const drop = (thing) => {
    if (thing.state === "falling" || thing.state === "lying") return;
    o.scene.attach(thing.object);
    thing.state = "falling";
    thing.fall = 0;
    thing.floor = o.deferred ? o.rig.getWorldPosition(new THREE20.Vector3()).y : floorUnder(thing.object.getWorldPosition(new THREE20.Vector3()));
  };
  const TRAIL_STEPS = 14;
  const TRAIL_WIDTH = 0.026;
  const makeTrail = (color) => {
    const geometry = new THREE20.BufferGeometry();
    geometry.setAttribute("position", new THREE20.BufferAttribute(new Float32Array((TRAIL_STEPS + 1) * 6), 3));
    geometry.setAttribute("color", new THREE20.BufferAttribute(new Float32Array((TRAIL_STEPS + 1) * 6), 3));
    const index = [];
    for (let i = 0; i < TRAIL_STEPS; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    geometry.setIndex(index);
    const mesh = new THREE20.Mesh(geometry, new THREE20.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE20.AdditiveBlending, depthWrite: false, side: THREE20.DoubleSide, toneMapped: false }));
    mesh.frustumCulled = false;
    mesh.userData.nswpNoHit = true;
    mesh.userData.base = new THREE20.Color(color);
    o.scene.add(mesh);
    return mesh;
  };
  const dropTrail = (thing) => {
    if (!thing.trail) return;
    thing.trail.removeFromParent();
    thing.trail.geometry.dispose();
    thing.trail.material.dispose();
    thing.trail = null;
  };
  const eye2 = new THREE20.Vector3();
  const drawTrail = (thing) => {
    const mesh = thing.trail;
    if (!mesh) return;
    const head2 = thing.landedAt ?? thing.t;
    const tail = Math.max(0, thing.t - thing.trailSeconds);
    if (tail >= head2 - 1e-4) return thing.landedAt === null ? void (mesh.visible = false) : dropTrail(thing);
    mesh.visible = true;
    o.camera.getWorldPosition(eye2);
    const position = mesh.geometry.getAttribute("position");
    const color = mesh.geometry.getAttribute("color");
    const base = mesh.userData.base;
    const left = Math.min(1, (head2 - tail) / thing.trailSeconds);
    const p = new THREE20.Vector3();
    const q = new THREE20.Vector3();
    const side = new THREE20.Vector3();
    for (let i = 0; i <= TRAIL_STEPS; i++) {
      const f = i / TRAIL_STEPS;
      const t = head2 - (head2 - tail) * f;
      p.fromArray(shotAt(thing.shot, t));
      q.fromArray(shotAt(thing.shot, Math.max(0, t - 0.01)));
      side.copy(p).sub(q).cross(w.copy(eye2).sub(p)).normalize().multiplyScalar(TRAIL_WIDTH / 2 * (1 - f * 0.85));
      position.setXYZ(i * 2, p.x + side.x, p.y + side.y, p.z + side.z);
      position.setXYZ(i * 2 + 1, p.x - side.x, p.y - side.y, p.z - side.z);
      const bright = (1 - f) ** 1.6 * (0.35 + 0.65 * left);
      color.setXYZ(i * 2, base.r * bright, base.g * bright, base.b * bright);
      color.setXYZ(i * 2 + 1, base.r * bright, base.g * bright, base.b * bright);
    }
    position.needsUpdate = true;
    color.needsUpdate = true;
  };
  const goneThings = /* @__PURE__ */ new Map();
  const gone = (thing) => {
    dropTrail(thing);
    thing.object.removeFromParent();
    const at2 = things.indexOf(thing);
    if (at2 >= 0) things.splice(at2, 1);
    if (!thing.agreed) {
      goneThings.set(`${thing.by}:${thing.shot.id}`, { thing, at: clock });
      for (const [key, g] of goneThings) if (goneThings.size > 64 || clock - g.at > 10) goneThings.delete(key);
    }
  };
  const launch = async (by, item2, shot) => {
    const send = item2.sends.find((s) => s.name === shot.name);
    if (!send || !active()) return;
    const born = clock;
    pending.add(`${by}:${shot.id}`);
    const tints = o.tintsOf?.(by === (o.me() ?? "") ? null : by) ?? {};
    const inner = await o.items.sent(item2, shot.name, tints);
    if (!active()) return void pending.delete(`${by}:${shot.id}`);
    inner.position.y -= send.size[1] / 2;
    const object = new THREE20.Group();
    object.userData.nswpNoHit = true;
    object.add(inner);
    object.position.fromArray(shot.from);
    o.scene.add(object);
    const fromSender = things.filter((t) => t.by === by);
    if (fromSender.length >= PLAY_LIMITS.flownEach) gone(fromSender[0]);
    const worldCeiling = typeof o.flownMost === "number" && Number.isFinite(o.flownMost) ? Math.floor(o.flownMost) : PLAY_LIMITS.flown;
    const ceiling = Math.max(1, Math.min(PLAY_LIMITS.flownTop, worldCeiling));
    while (things.length >= ceiling) gone(things[0]);
    const trailSeconds = send.trail ?? 0;
    const trailColor = tints[send.name] ?? item2.tints.find((t) => t.slot === send.name)?.color ?? "#ffffff";
    const thing = { by, shot, send, item: item2, object, t: 0, state: "flying", on: "", agreeBy: null, agreed: false, until: 0, fall: 0, floor: 0, trail: trailSeconds > 0 ? makeTrail(trailColor) : null, trailSeconds, landedAt: null, tints, steps: [], stepNo: 0, late: null, ref: "", flooredAt: false };
    things.push(thing);
    pending.delete(`${by}:${shot.id}`);
    const late = Math.min(PLAY_LIMITS.life, clock - born);
    while (thing.state === "flying" && things.includes(thing) && thing.t < late) fly(thing, Math.min(0.03, late - thing.t + 1e-6));
  };
  const stick = (thing, at2, onto, on2) => {
    thing.object.position.copy(at2);
    const going2 = new THREE20.Vector3(thing.shot.velocity[0], thing.shot.velocity[1] - GRAVITY * thing.t, thing.shot.velocity[2]);
    if (going2.lengthSq() > 1e-6) thing.object.lookAt(w.copy(at2).add(going2));
    if (onto) onto.attach(thing.object);
    thing.state = "stuck";
    thing.on = on2;
    thing.until = thing.t + thing.shot.stick;
  };
  const self = () => {
    const head2 = o.camera.getWorldPosition(new THREE20.Vector3());
    const floor = o.rig.getWorldPosition(new THREE20.Vector3()).y;
    return { feet: new THREE20.Vector3(head2.x, floor, head2.z), height: THREE20.MathUtils.clamp(head2.y - floor + 0.12, 0.6, 2.4) };
  };
  const shapeOf = (p) => ({ feet: new THREE20.Vector3(p.head.x, p.head.y - 1.5, p.head.z), height: 1.62 });
  const landedFns = /* @__PURE__ */ new Set();
  const landings = [];
  const hitsSeen = { kept: 0, dropped: 0, late: 0, again: 0, away: 0, muted: 0, unknown: 0 };
  const toldLanded = (came) => {
    landings.push({ ...came, object: came.object ? `${came.object.type}:${came.object.name}` : null });
    if (landings.length > 16) landings.shift();
    o.onLanded?.(came);
    for (const fn of landedFns) fn(came);
  };
  const headMiddle = (eyes, turn3) => eyes.clone().add(new THREE20.Vector3(0, HEAD_BALL.up, HEAD_BALL.back).applyQuaternion(turn3 ?? new THREE20.Quaternion()));
  const partOf = (thing, middle2) => {
    const at2 = thing.landedAt ?? thing.t;
    for (let t = Math.max(0, at2 - 0.25); t <= at2 + 0.1; t += 1 / 240) {
      if (v.fromArray(shotAt(thing.shot, t)).distanceTo(middle2) <= HEAD_BALL.radius) return "head";
    }
    return "body";
  };
  const passedNear = (thing, person) => {
    const shape = shapeOf(person);
    const lo = shape.feet.y + PERSON_SHAPE.radius;
    const hi = Math.max(lo, shape.feet.y + shape.height - PERSON_SHAPE.radius);
    const most = PERSON_SHAPE.radius + HIT_MARGIN.metres;
    const end = Math.min(PLAY_LIMITS.life, thing.t + HIT_MARGIN.seconds);
    for (let t = 0; t <= end; t += 1 / 60) {
      const [x, y, z] = shotAt(thing.shot, t);
      const dy = y < lo ? lo - y : y > hi ? y - hi : 0;
      if (hypot32(x - shape.feet.x, dy, z - shape.feet.z) <= most) return true;
    }
    return false;
  };
  const reached = (thing, at2) => {
    const me = self();
    taken2++;
    const effect = thing.item.effects.find((e) => e.of === thing.shot.name && e.state === "health");
    const said = buildHit({ by: thing.by, id: thing.shot.id, at: [at2.x - me.feet.x, at2.y - me.feet.y, at2.z - me.feet.z] });
    if (said) o.tell(said);
    thing.landedAt ??= thing.t;
    toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: at2.toArray(), on: o.me() ?? "", object: null, part: partOf(thing, headMiddle(o.camera.getWorldPosition(new THREE20.Vector3()), o.camera.getWorldQuaternion(new THREE20.Quaternion()))), how: "said" });
    hear(thing.item, thing.send.strikes, null);
    if (effect && clock >= own2.downUntil) {
      own2.value = struck(own2.value, effect.take);
      own2.struckAt = clock;
      own2.regenAt = 0;
      own2.flash = 1;
      if (own2.value === 0) own2.downUntil = clock + HEALTH.downSeconds;
      sayState();
    }
    gone(thing);
  };
  const fly = (thing, dt) => {
    const a = new THREE20.Vector3().fromArray(shotAt(thing.shot, thing.t));
    const b = new THREE20.Vector3().fromArray(shotAt(thing.shot, thing.t + dt));
    const step = b.clone().sub(a);
    const length = step.length();
    let first = 1.0001;
    let done = null;
    if (o.deferred && thing.late) {
      const late = thing.late;
      thing.late = null;
      thing.landedAt = late.t;
      thing.ref = late.ref;
      stick(thing, late.point, null, "world");
      hear(thing.item, thing.send.lands, late.point);
      toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: late.point.toArray(), on: "world", object: null, part: null, how: "flown" });
      return;
    }
    if (!o.deferred && length > 1e-6) {
      ray.set(a, step.clone().divideScalar(length));
      ray.far = length;
      const hit = ray.intersectObjects(worldShapes(), false)[0];
      if (hit) {
        first = hit.distance / length;
        done = () => {
          stick(thing, hit.point, hit.object, "world");
          hear(thing.item, thing.send.lands, hit.point);
          o.onStruck?.({ object: hit.object, point: hit.point.clone(), by: thing.by, name: thing.shot.name });
          toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: hit.point.toArray(), on: "world", object: hit.object, part: null, how: "flown" });
        };
      }
    }
    const me = o.me();
    const reach = length + PERSON_SHAPE.radius;
    const beyond = (x, z) => (x - a.x) ** 2 + (z - a.z) ** 2 > reach * reach;
    if (me && thing.by !== me && !muted(thing.by)) {
      const mine = self();
      const t = meetsPerson(a.toArray(), b.toArray(), mine.feet.toArray(), mine.height, PERSON_SHAPE.radius);
      if (t !== null && t < first) {
        first = t;
        done = () => reached(thing, a.clone().addScaledVector(step, t));
      }
    }
    for (const p of o.people()) {
      if (p.pubkey === thing.by || beyond(p.head.x, p.head.z)) continue;
      const shape = shapeOf(p);
      const t = meetsPerson(a.toArray(), b.toArray(), shape.feet.toArray(), shape.height, PERSON_SHAPE.radius);
      if (t !== null && t < first) {
        first = t;
        done = () => {
          stick(thing, a.clone().addScaledVector(step, t), p.body, p.pubkey);
          thing.agreeBy = thing.t + PLAY_LIMITS.agree;
        };
      }
    }
    for (const shape of bodies.size ? bodyShapes() : []) {
      if (shape.id === thing.by || beyond(shape.feet.x, shape.feet.z)) continue;
      const t = meetsPerson(a.toArray(), b.toArray(), shape.feet.toArray(), shape.height, PERSON_SHAPE.radius);
      if (t !== null && t < first) {
        first = t;
        done = () => {
          const at2 = a.clone().addScaledVector(step, t);
          stick(thing, at2, shape.body.head, shape.id);
          thing.agreed = true;
          hear(thing.item, thing.send.strikes, at2);
          toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: at2.toArray(), on: shape.id, object: shape.body.head, part: partOf(thing, headMiddle(bodyAt(shape.body), shape.body.head.getWorldQuaternion(new THREE20.Quaternion()))), how: "flown" });
          if (thing.by === o.me()) {
            hear(thing.item, thing.send.tells, null);
            landed++;
            mark.visible = true;
            markUntil = clock + 0.22;
            o.onChange?.();
          }
        };
      }
    }
    const before = thing.t;
    thing.t += dt;
    if (done) {
      thing.landedAt = before + dt * Math.min(1, first);
      return done();
    }
    thing.object.position.copy(b);
    const going2 = new THREE20.Vector3(thing.shot.velocity[0], thing.shot.velocity[1] - GRAVITY * thing.t, thing.shot.velocity[2]);
    thing.object.lookAt(w.copy(b).add(going2));
    if (thing.t > PLAY_LIMITS.life) gone(thing);
  };
  let item = null;
  let model = null;
  let box2 = null;
  let scriptState = "none";
  let stoppedBecause = "";
  let words = "";
  let wordsSprite = null;
  let holdingNo = 0;
  const loads = /* @__PURE__ */ new Map();
  const supplies = /* @__PURE__ */ new Map();
  const sentCount = /* @__PURE__ */ new Map();
  const countSent = (who) => void sentCount.set(who, (sentCount.get(who) ?? 0) + 1);
  let scriptWords = "";
  const countWords = () => {
    if (!item) return "";
    const r = item.rounds[0];
    const heldLoad = r ? loads.get(r.of) : void 0;
    const stock = supplies.get(r?.of ?? item.sends[0]?.name ?? "");
    const more = stock ? ` \xB7 ${stock.carried}` : "";
    if (!r || !heldLoad) return stock ? `${stock.carried}` : "";
    return (heldLoad.until ? "Reloading" : `${heldLoad.left} / ${r.count}`) + more;
  };
  const paintWords = () => showWords(scriptWords, true);
  const showWords = (text, fromKit = false) => {
    if (!fromKit) scriptWords = text;
    text = [countWords(), scriptWords].filter((t) => t).join(" \xB7 ");
    words = text;
    if (wordsSprite) {
      repaint2(wordsSprite, (g, cw, ch) => {
        if (!text) return;
        g.font = "600 44px system-ui, sans-serif";
        g.textAlign = "center";
        g.textBaseline = "middle";
        const wide = Math.min(cw - 8, g.measureText(text).width + 36);
        g.fillStyle = "rgba(8,10,14,0.72)";
        g.beginPath();
        g.roundRect((cw - wide) / 2, 6, wide, ch - 12, 18);
        g.fill();
        g.fillStyle = "#ffffff";
        g.fillText(text, cw / 2, ch / 2 + 2, cw - 24);
      });
    }
    o.onChange?.();
  };
  let pointed = null;
  const wall = () => typeof performance !== "undefined" ? performance.now() : Date.now();
  const aim = (lift, spread = 0) => {
    const said = o.aim?.();
    let from;
    let to;
    const tapped = pointed && wall() < pointed.until ? pointed.to : null;
    pointed = null;
    if (said) ({ from, to } = said);
    else if (tapped || o.sighting?.()) {
      const q = o.camera.getWorldQuaternion(new THREE20.Quaternion());
      const eye3 = o.camera.getWorldPosition(new THREE20.Vector3());
      from = eye3.clone().add(new THREE20.Vector3(tapped ? 0.14 : 0, tapped ? -0.12 : -0.05, -0.35).applyQuaternion(q));
      to = tapped ?? eye3.clone().add(new THREE20.Vector3(0, 0, -18).applyQuaternion(q));
    } else {
      const q = o.camera.getWorldQuaternion(new THREE20.Quaternion());
      const eye3 = o.camera.getWorldPosition(new THREE20.Vector3());
      from = eye3.clone().add(new THREE20.Vector3(0.14, -0.12, -0.35).applyQuaternion(q));
      to = eye3.clone().add(new THREE20.Vector3(0, 0, -18).applyQuaternion(q));
    }
    const muzzle = muzzleNow();
    if (muzzle) from = muzzle;
    return { from, dir: wayTo(from, to, lift, spread) };
  };
  const wayTo = (from, to, lift, spread) => {
    const dir = to.clone().sub(from).normalize();
    if (lift) dir.applyAxisAngle(new THREE20.Vector3().crossVectors(dir, new THREE20.Vector3(0, 1, 0)).normalize(), lift);
    if (spread > 0) {
      const across = new THREE20.Vector3().crossVectors(dir, new THREE20.Vector3(0, 1, 0));
      if (across.lengthSq() < 1e-6) across.set(1, 0, 0);
      across.normalize();
      const over = new THREE20.Vector3().crossVectors(across, dir).normalize();
      const off = spread * Math.sqrt(Math.random());
      const round2 = Math.random() * Math.PI * 2;
      dir.applyAxisAngle(over, off * Math.cos(round2)).applyAxisAngle(across, off * Math.sin(round2)).normalize();
    }
    return dir;
  };
  const muzzleNow = () => muzzleOn(item, model);
  const muzzleOn = (thing, drawn5) => {
    if (!thing || !drawn5) return null;
    let top = drawn5;
    while (top.parent) top = top.parent;
    if (top !== o.scene) return null;
    const at2 = howHeld2(thing).muzzle;
    if (!at2) return null;
    drawn5.updateWorldMatrix(true, false);
    return drawn5.localToWorld(new THREE20.Vector3(...at2));
  };
  const asked = (ask) => {
    if (!item || !active()) return;
    if (ask.ask === "show") return showWords(ask.text);
    if (ask.ask === "reload") return void reloadSoon();
    if (ask.ask === "play") {
      if (!item.sounds[ask.name]) return;
      hear(item, ask.name, null);
      const said2 = buildDid({ kind: "sound", name: ask.name });
      if (said2 && o.me()) o.tell(said2);
      return;
    }
    if (ask.ask === "clip") {
      animate(item, model, ask.name);
      const said2 = buildDid({ kind: "clip", name: ask.name });
      if (said2 && o.me()) o.tell(said2);
      return;
    }
    const sends = ask.ask === "send" ? item.sends.find((s) => s.name === ask.name) : void 0;
    if (ask.ask !== "send" || !sends) return;
    const r = item.rounds.find((x) => x.of === ask.name);
    const heldLoad = r ? loads.get(r.of) : void 0;
    if (r && heldLoad) {
      if (heldLoad.until) return;
      if (heldLoad.left <= 0) {
        box2?.tell("empty");
        moment("empty");
        return void reloadSoon();
      }
      if (r.every !== void 0 && clock - heldLoad.lastAt < r.every) return;
    }
    const stock = !r ? supplies.get(ask.name) : void 0;
    if (stock && stock.carried <= 0) {
      box2?.tell("empty");
      moment("empty");
      return;
    }
    const { from, dir } = aim(sends.lift ?? ask.lift, sends.spread ?? ask.spread);
    const shot = { id: nextId++, name: ask.name, from: from.toArray(), velocity: dir.multiplyScalar(sends.speed ?? ask.speed).toArray(), stick: sends.stick ?? ask.stick };
    const said = buildShot(shot);
    const read = said ? parseShot(said) : null;
    if (!said || !read) return;
    sent2++;
    void launch(o.me() ?? "", item, read);
    if (o.me()) o.tell(said);
    moment("use");
    countSent(o.me() ?? "");
    if (stock) {
      stock.carried -= 1;
      paintWords();
    }
    if (r && heldLoad) {
      heldLoad.left -= 1;
      heldLoad.lastAt = clock;
      box2?.tell("sent", heldLoad.left);
      countClip(heldLoad.left);
      paintWords();
      if (heldLoad.left <= 0) reloadSoon();
    }
  };
  const moment = (name) => {
    if (!item) return;
    const sound = item.plays[name];
    if (sound && item.sounds[sound]) {
      hear(item, sound, null);
      const didWord = buildDid({ kind: "sound", name: sound });
      if (didWord && o.me()) o.tell(didWord);
    }
    const clip = item.clips[name];
    if (clip) {
      animate(item, model, clip);
      const didWord = buildDid({ kind: "clip", name: clip });
      if (didWord && o.me()) o.tell(didWord);
    }
  };
  const countClip = (left) => {
    const countClipName = item?.clips.rounds;
    if (!item || !countClipName) return;
    const clip = countClipName.replace("#", String(left));
    animate(item, model, clip);
    const didWord = buildDid({ kind: "clip", name: clip });
    if (didWord && o.me()) o.tell(didWord);
  };
  const reloadSoon = () => {
    if (!item) return;
    for (const r of item.rounds) {
      const heldLoad = loads.get(r.of);
      if (!heldLoad || heldLoad.until || heldLoad.left >= r.count) continue;
      const stock = supplies.get(r.of);
      if (stock && stock.carried <= 0) continue;
      heldLoad.taking = stock ? Math.min(r.count - heldLoad.left, stock.carried) : r.count - heldLoad.left;
      if (stock) stock.carried -= heldLoad.taking;
      heldLoad.until = clock + (r.reload ?? 1);
      box2?.tell("reloading");
      moment("reload");
      countClip(r.count);
      paintWords();
      return;
    }
  };
  const tendLoads = () => {
    if (!item) return;
    for (const r of item.rounds) {
      const heldLoad = loads.get(r.of);
      if (!heldLoad?.until || clock < heldLoad.until) continue;
      heldLoad.until = 0;
      heldLoad.left = Math.min(r.count, heldLoad.left + heldLoad.taking);
      heldLoad.taking = 0;
      box2?.tell("reloaded");
      moment("reloaded");
      paintWords();
    }
  };
  const bodies = /* @__PURE__ */ new Map();
  const bodySupplies = /* @__PURE__ */ new Map();
  const bodyAt = (b) => b.head.getWorldPosition(new THREE20.Vector3());
  const bodyMoment = (e, name) => {
    const sound = e.item.plays[name];
    if (sound && e.item.sounds[sound]) hear(e.item, sound, bodyAt(e.body));
    const clip = e.item.clips[name];
    if (clip) animate(e.item, e.body.held, clip, e.body.id);
  };
  const bodyCountClip = (e, left) => {
    const named = e.item.clips.rounds;
    if (named) animate(e.item, e.body.held, named.replace("#", String(left)), e.body.id);
  };
  const bodyReload = (e) => {
    const r = e.item.rounds[0];
    const load = e.load;
    if (!r || !load || load.until || load.left >= r.count) return;
    const stock = bodySupplies.get(e.body.id)?.get(r.of);
    if (stock && stock.carried <= 0) return;
    load.taking = stock ? Math.min(r.count - load.left, stock.carried) : r.count - load.left;
    if (stock) stock.carried -= load.taking;
    load.until = clock + (r.reload ?? 1);
    bodyMoment(e, "reload");
    bodyCountClip(e, r.count);
  };
  const tendBodies = () => {
    for (const e of bodies.values()) {
      const load = e.load;
      if (!load?.until || clock < load.until) continue;
      load.left = Math.min(e.item.rounds[0].count, load.left + load.taking);
      load.taking = 0;
      load.until = 0;
      bodyMoment(e, "reloaded");
    }
  };
  let bodiesShaped = null;
  const bodyShapes = () => bodiesShaped ??= [...bodies.values()].map(({ body }) => {
    const eyes = bodyAt(body);
    const eye3 = body.eye ?? 1.5;
    return { id: body.id, body, feet: new THREE20.Vector3(eyes.x, eyes.y - eye3, eyes.z), height: eye3 + 0.12 };
  });
  const refreshOwn = () => {
    cross.visible = !!item && !!box2 && !!item.does.use && active() && !isPresenting() && !o.sighting?.();
  };
  const isPresenting = () => !!o.presenting?.();
  return {
    async held(next, drawnFor) {
      const no = ++holdingNo;
      if (item && item !== next) moment("away");
      if (box2) {
        box2.tell("away");
        const old = box2;
        box2 = null;
        setTimeout(() => old.stop(), 250);
      }
      if (model) mixers.delete(model);
      wordsSprite?.removeFromParent();
      wordsSprite = null;
      item = next;
      model = drawnFor;
      scriptState = "none";
      stoppedBecause = "";
      words = "";
      scriptWords = "";
      loads.clear();
      for (const r of next?.rounds ?? []) loads.set(r.of, { left: r.count, until: 0, lastAt: -1e9, taking: 0 });
      refreshOwn();
      o.onChange?.();
      if (!next || !drawnFor || !active()) return;
      if (next.does.use || next.script) {
        wordsSprite = drawn2(256, 72, () => {
        });
        wordsSprite.scale.set(0.1, 0.028, 1);
        wordsSprite.position.set(0, next.size[1] + 0.028, 0);
        drawnFor.add(wordsSprite);
      }
      for (const s of next.sends) void o.items.sent(next, s.name);
      for (const name of Object.keys(next.sounds)) void soundOf(next, name);
      moment("held");
      if (next.rounds.length) paintWords();
      if (!next.script || !o.scripts || !scriptAllowed(next.script.sha256)) return;
      const text = await o.items.script(next);
      if (!text || no !== holdingNo) return;
      const run2 = await runInBox(
        text,
        {
          ask: (ask) => void (no === holdingNo && asked(ask)),
          stopped: (why) => {
            if (no !== holdingNo) return;
            scriptState = "stopped";
            stoppedBecause = why;
            box2 = null;
            showWords("");
          }
        },
        typeof o.scripts === "object" ? o.scripts : {}
      );
      if (no !== holdingNo) return run2?.stop();
      box2 = run2;
      scriptState = run2 ? "running" : "stopped";
      if (!run2) stoppedBecause = "no box";
      run2?.tell("held");
      o.onChange?.();
    },
    use(toward) {
      if (!active() || !box2) return;
      pointed = toward ? { to: toward.clone(), until: wall() + 1e4 } : null;
      box2.tell("use");
    },
    second() {
      pointed = null;
      if (!active()) return;
      box2?.tell("second");
      if (box2 && item?.rounds.length) reloadSoon();
    },
    get does() {
      return item && box2 && (item.does.use || item.does.second) ? { use: item.does.use ?? "", second: item.does.second ?? "" } : null;
    },
    get words() {
      return words;
    },
    get health() {
      return { value: own2.value, full: own2.full };
    },
    heard(from, said) {
      const hitWord = said.startsWith("hit:");
      if (!active() || muted(from)) {
        if (hitWord) hitsSeen[active() ? "muted" : "away"]++;
        return;
      }
      const person = o.people().find((p) => p.pubkey === from);
      if (!person) {
        if (hitWord) hitsSeen.unknown++;
        return;
      }
      const state = parseState(said);
      if (state) {
        let shown2 = bars.get(from);
        if (!shown2) {
          const sprite = drawn2(320, 56, () => {
          });
          sprite.scale.set(0.44, 0.077, 1);
          sprite.position.set(0, 0.62, 0);
          shown2 = { value: state.value, full: state.full, sprite, until: 0 };
          bars.set(from, shown2);
        }
        shown2.value = state.value;
        shown2.full = Math.min(state.full, 12);
        shown2.until = clock + (state.value < state.full ? 30 : 2);
        person.over.add(shown2.sprite);
        repaint2(shown2.sprite, (g, cw, ch) => paintHealth(g, cw, ch, { value: Math.min(shown2.value, shown2.full), full: shown2.full, accent: accent(), down: shown2.value === 0, heart: false }));
        return;
      }
      const hit = parseHit(said);
      if (hit) {
        const here = things.find((t) => t.by === hit.by && t.shot.id === hit.id);
        const thing = here ?? goneThings.get(`${hit.by}:${hit.id}`)?.thing;
        if (thing?.agreed) {
          hitsSeen.again++;
          return;
        }
        if (!thing) {
          hitsSeen.late++;
          return;
        }
        const fell = !here || thing.state === "falling" || thing.state === "lying";
        if (!passedNear(thing, person)) {
          hitsSeen.dropped++;
          return;
        }
        hitsSeen.kept++;
        thing.agreed = true;
        const feet = shapeOf(person).feet;
        const at2 = new THREE20.Vector3(feet.x + hit.at[0], feet.y + hit.at[1], feet.z + hit.at[2]);
        if (!fell && thing.on !== from) stick(thing, at2, person.body, from);
        thing.agreeBy = null;
        hear(thing.item, thing.send.strikes, at2);
        toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: at2.toArray(), on: from, object: person.body, part: partOf(thing, headMiddle(person.head, person.turn)), how: "said" });
        if (hit.by === o.me()) {
          hear(thing.item, thing.send.tells, null);
          landed++;
          mark.visible = true;
          markUntil = clock + 0.22;
          o.onChange?.();
        }
        return;
      }
      if (!person.holding) return;
      if (!itemAllowed({ items: o.rule(), ...o.itemLists?.() }, person.holding)) return;
      const did = parseDid(said);
      const shot = did ? null : parseShot(said);
      if (!did && !shot) return;
      if (shot) {
        let rate = rates.get(from);
        if (!rate) rates.set(from, rate = createRate2(PLAY_LIMITS.burst, PLAY_LIMITS.perSecond));
        if (pending.has(`${from}:${shot.id}`) || heardShots.has(`${from}:${shot.id}`) || things.some((t) => t.by === from && t.shot.id === shot.id)) return;
        if (!rate.take(clock * 1e3)) return;
        if (person.head.distanceTo(v.fromArray(shot.from)) > 3) return;
      }
      if (shot) {
        heardShots.set(`${from}:${shot.id}`, clock);
        countSent(from);
        if (heardShots.size > 256) {
          for (const [key, at2] of heardShots) if (clock - at2 > 10) heardShots.delete(key);
        }
      }
      const does = (holding) => {
        if (!holding) return;
        if (did?.kind === "sound") hear(holding, holding.sounds[did.name] ? did.name : void 0, person.head);
        else if (did) animate(holding, person.held, did.name, from);
        else if (shot) void launch(from, holding, shot);
      };
      const known = o.items.known(person.holding);
      if (known) does(known);
      else {
        if (shot) pending.add(`${from}:${shot.id}`);
        const born = clock;
        const holdingNow = person.holding;
        queueMicrotask(() => void o.items.describe(holdingNow).then((found) => {
          if (shot) pending.delete(`${from}:${shot.id}`);
          if (found && (shot ? clock - born < 2 : clock - born < 0.3)) does(found);
        }));
      }
    },
    left(pubkey) {
      for (const thing of [...things]) if (thing.by === pubkey || thing.on === pubkey) gone(thing);
      bars.get(pubkey)?.sprite.removeFromParent();
      bars.delete(pubkey);
      rates.delete(pubkey);
      for (const key of heardShots.keys()) if (key.startsWith(`${pubkey}:`)) heardShots.delete(key);
    },
    update(frame3) {
      const at2 = typeof performance === "undefined" ? null : performance.now();
      const dt = at2 === null || lastAt === null ? frame3 : Math.min(1, Math.max(0, (at2 - lastAt) / 1e3));
      lastAt = at2;
      clock += dt;
      bodiesShaped = null;
      for (const mixer of mixers.values()) mixer.update(dt);
      tendLoads();
      tendBodies();
      if (mark.visible && clock > markUntil) mark.visible = false;
      refreshOwn();
      if (own2.downUntil) {
        if (clock >= own2.downUntil) {
          own2.value = own2.full;
          own2.downUntil = 0;
          own2.regenAt = 0;
          sayState();
        }
      } else if (own2.value < own2.full && clock - own2.struckAt >= HEALTH.restSeconds) {
        if (!own2.regenAt) own2.regenAt = clock;
        if (clock - own2.regenAt >= HEALTH.regenSeconds) {
          own2.value += 1;
          own2.regenAt = own2.value < own2.full ? clock : 0;
          sayState();
        }
      }
      const on2 = active();
      const down = own2.downUntil > 0;
      if (wordsSprite) wordsSprite.visible = !o.sighting?.();
      const tall = Math.tan(THREE20.MathUtils.degToRad(o.camera.fov / 2));
      const wide = tall * o.camera.aspect;
      ownBar.position.set(0, isPresenting() ? -0.3 : -tall * (o.camera.aspect < 1 ? 0.5 : 0.66), -1);
      const scale = Math.min(0.3, wide * 0.62);
      ownBar.scale.set(scale, scale / 6, 1);
      const want = on2 && (own2.value < own2.full || clock < own2.shownUntil) ? 1 : 0;
      own2.shown += (want - own2.shown) * Math.min(1, dt * 9);
      ownBar.visible = own2.shown > 0.02;
      ownBar.material.opacity = own2.shown * (down && lively() ? 0.55 + 0.45 * Math.abs(Math.sin(clock * 9)) : 1);
      if (ownBar.visible && (own2.regenAt || down) && clock - own2.painted > 0.08) paintOwn();
      own2.flash = Math.max(0, own2.flash - dt / 0.55);
      const low = !down && own2.value < own2.full && own2.value <= 1;
      const red = on2 && !isPresenting() ? Math.max(own2.flash * 0.8, down ? 0.5 : low ? 0.2 + (lively() ? 0.1 * Math.abs(Math.sin(clock * 3.2)) : 0) : 0) : 0;
      edge2.visible = red > 0.01;
      edge2.material.opacity = red;
      edge2.scale.set(wide * 1.2 * 1.02, tall * 1.2 * 1.02, 1);
      glitch.visible = on2 && down && lively() && Math.random() < 0.8;
      if (glitch.visible) {
        glitch.scale.set(wide * 1.16 * 1.02, tall * 1.16 * 1.02 * (0.6 + Math.random() * 0.8), 1);
        glitch.position.y = (Math.random() - 0.5) * tall * 0.5;
        glitch.material.opacity = 0.18 + Math.random() * 0.3;
        if (glitch.material.map) glitch.material.map.offset.y = Math.random();
      }
      const people = o.people();
      for (const [who, shown2] of bars) {
        shown2.sprite.visible = on2 && clock < shown2.until && !muted(who);
        const person = people.find((x) => x.pubkey === who);
        const out = on2 && shown2.value === 0 && clock < shown2.until && !muted(who);
        if (person?.root) {
          if (out && lively()) {
            person.root.visible = person.root.visible && Math.random() > 0.3;
            person.root.scale.set(1 + (Math.random() - 0.5) * 0.14, 1, 1);
            blinking.add(who);
          } else if (blinking.delete(who)) person.root.scale.set(1, 1, 1);
        }
      }
      for (const thing of [...things]) {
        if (thing.state === "flying") {
          let left = Math.min(dt, 0.5);
          const from = thing.t;
          while (left > 1e-6 && thing.state === "flying" && things.includes(thing)) {
            const step = Math.min(0.03, left);
            fly(thing, step);
            left -= step;
          }
          if (o.deferred && thing.state === "flying" && thing.t > from) {
            thing.steps.push({ n: ++thing.stepNo, t0: from, t1: thing.t });
            if (thing.steps.length > 6) thing.steps.shift();
          }
          drawTrail(thing);
        } else if (thing.state === "stuck") {
          thing.t += dt;
          drawTrail(thing);
          if (thing.agreeBy !== null && thing.t > thing.agreeBy) drop(thing);
          else if (thing.t > thing.until) drop(thing);
          else if (thing.on !== "world" && !bodies.has(thing.on) && !o.people().some((p) => p.pubkey === thing.on)) gone(thing);
        } else if (thing.state === "falling") {
          thing.t += dt;
          drawTrail(thing);
          thing.fall += GRAVITY * dt;
          thing.object.position.y -= thing.fall * dt;
          thing.object.rotation.x += dt * 5;
          if (thing.object.position.y <= thing.floor + 0.02) {
            thing.object.position.y = thing.floor + 0.02;
            thing.state = "lying";
            thing.until = 0.6;
            hear(thing.item, thing.send.drops, thing.object.position);
          }
        } else {
          thing.until -= dt;
          thing.object.scale.setScalar(Math.max(0.01, thing.until / 0.6));
          if (thing.until <= 0) gone(thing);
        }
      }
    },
    snapshot() {
      const clips = clipsSaid;
      clipsSaid = [];
      const q = new THREE20.Quaternion();
      const at2 = new THREE20.Vector3();
      const three = (x) => [x.x, x.y, x.z];
      return {
        things: things.map((t) => {
          t.object.getWorldPosition(at2);
          t.object.getWorldQuaternion(q);
          const last = t.state === "flying" ? t.steps[t.steps.length - 1] : void 0;
          return {
            key: `${t.by}:${t.shot.id}`,
            model: t.send.model.sha256,
            size: t.send.size,
            tints: t.tints,
            state: t.state,
            on: t.on,
            ref: t.ref,
            at: three(at2),
            turn: [q.x, q.y, q.z, q.w],
            scale: t.object.scale.x,
            test: last ? { step: last.n, a: shotAt(t.shot, last.t0), b: shotAt(t.shot, last.t1), ...viaOf(t.shot, last.t0, last.t1) } : null,
            down: t.state === "falling" && !t.flooredAt
          };
        }),
        trails: things.flatMap((t) => {
          const mesh = t.trail;
          if (!mesh || !mesh.visible) return [];
          const position = mesh.geometry.getAttribute("position");
          const color = mesh.geometry.getAttribute("color");
          const base = mesh.userData.base;
          const most = Math.max(base.r, base.g, base.b, 1e-6);
          const points = [];
          for (let i = 0; i < position.count; i += 2) {
            points.push([(position.getX(i) + position.getX(i + 1)) / 2, (position.getY(i) + position.getY(i + 1)) / 2, (position.getZ(i) + position.getZ(i + 1)) / 2, Math.max(color.getX(i), color.getY(i), color.getZ(i)) / most]);
          }
          return [{ key: `${t.by}:${t.shot.id}`, color: `#${base.getHexString()}`, width: TRAIL_WIDTH, points }];
        }),
        own: {
          cross: cross.visible,
          mark: mark.visible,
          health: { value: own2.value, full: own2.full, growing: own2.regenAt ? Math.min(1, (clock - own2.regenAt) / HEALTH.regenSeconds) : 0, down: own2.downUntil > 0, shown: own2.shown },
          red: edge2.visible ? edge2.material.opacity : 0,
          glitch: glitch.visible,
          words
        },
        clips
      };
    },
    met(key, step, fraction, point, ref = "") {
      const thing = things.find((t) => `${t.by}:${t.shot.id}` === key);
      const tested = thing?.steps.find((s) => s.n === step);
      if (!thing || !tested || thing.state !== "flying" || thing.late || !point.every((x) => Number.isFinite(x))) return;
      const f = Number.isFinite(fraction) ? Math.min(1, Math.max(0, fraction)) : 0;
      thing.late = { t: tested.t0 + (tested.t1 - tested.t0) * f, point: new THREE20.Vector3().fromArray(point), ref: String(ref).slice(0, 120) };
    },
    floored(key, y) {
      const thing = things.find((t) => `${t.by}:${t.shot.id}` === key);
      if (!thing || !Number.isFinite(y) || thing.flooredAt) return;
      thing.flooredAt = true;
      thing.floor = y;
    },
    info() {
      const count = (state) => things.filter((t) => t.state === state).length;
      return {
        flying: count("flying"),
        stuck: count("stuck"),
        falling: count("falling") + count("lying"),
        things: things.map((t) => ({ by: t.by, id: t.shot.id, state: t.state, on: t.on, onto: `${t.object.parent?.type ?? ""}:${t.object.parent?.name ?? ""}`, at: t.object.getWorldPosition(new THREE20.Vector3()).toArray().map((n) => Math.round(n * 100) / 100), from: t.shot.from.map((n) => Math.round(n * 1e3) / 1e3) })),
        // What it has left of each thing it holds a count of, whether it is reloading (seconds left), by the kit's clock.
        loads: Object.fromEntries([...loads].map(([name, l]) => [name, { left: l.left, reloading: l.until ? Math.max(0, Math.round((l.until - clock) * 100) / 100) : 0 }])),
        // Where what they hold sends things from now, in the world: its muzzle on its model as drawn.
        muzzle: muzzleNow()?.toArray().map((n) => Math.round(n * 1e3) / 1e3) ?? null,
        sent: sent2,
        landed,
        taken: taken2,
        health: { value: own2.value, full: own2.full },
        words,
        script: scriptState,
        stoppedBecause,
        marked: mark.visible,
        bars: Object.fromEntries([...bars].map(([who, b]) => [who, { value: b.value, full: b.full }])),
        landings: landings.map((l) => ({ ...l })),
        supply: Object.fromEntries([...supplies].map(([name, c]) => [name, { ...c }])),
        bodies: [...bodies.values()].map((e) => ({ id: e.body.id, item: e.item.id, left: e.load ? e.load.left : null, reloading: !!e.load?.until })),
        hits: { ...hitsSeen }
      };
    },
    on(_event, fn) {
      landedFns.add(fn);
      return () => void landedFns.delete(fn);
    },
    supply(name, given, body) {
      const kept2 = body === void 0 ? supplies : bodySupplies.get(body) ?? bodySupplies.set(body, /* @__PURE__ */ new Map()).get(body);
      if (!given) kept2.delete(name);
      else {
        const most = Math.max(0, Math.floor(given.most));
        kept2.set(name, { most, carried: Math.max(0, Math.min(most, Math.floor(given.carried))) });
      }
      paintWords();
    },
    refill(name, n, body) {
      const stock = (body === void 0 ? supplies : bodySupplies.get(body))?.get(name);
      if (!stock || !(n > 0)) return;
      stock.carried = Math.min(stock.most, stock.carried + Math.floor(n));
      paintWords();
    },
    sentBy(pubkey) {
      return sentCount.get(pubkey) ?? 0;
    },
    bodyHolds(body, holding) {
      bodiesShaped = null;
      if (!holding) return void bodies.delete(body.id);
      const r = holding.rounds[0];
      const e = { body, item: holding, load: r ? { left: r.count, until: 0, lastAt: -1e9, taking: 0 } : null };
      bodies.set(body.id, e);
      for (const s of holding.sends) void o.items.sent(holding, s.name);
      bodyMoment(e, "held");
    },
    sendFor(id, { at: at2, name }) {
      const e = bodies.get(id);
      if (!e || !active()) return false;
      const send = name ? e.item.sends.find((x) => x.name === name) : e.item.sends[0];
      if (!send) return false;
      const r = e.item.rounds.find((x) => x.of === send.name);
      const load = r ? e.load : null;
      if (r && load) {
        if (load.until) return false;
        if (load.left <= 0) {
          bodyMoment(e, "empty");
          bodyReload(e);
          return false;
        }
        if (r.every !== void 0 && clock - load.lastAt < r.every) return false;
      }
      const stock = !r ? bodySupplies.get(id)?.get(send.name) : void 0;
      if (stock && stock.carried <= 0) {
        bodyMoment(e, "empty");
        return false;
      }
      const from = muzzleOn(e.item, e.body.held) ?? bodyAt(e.body);
      const dir = wayTo(from, at2, send.lift ?? 0, send.spread ?? 0);
      const said = buildShot({ id: nextId++, name: send.name, from: from.toArray(), velocity: dir.multiplyScalar(send.speed ?? 12).toArray(), stick: send.stick ?? 3 });
      const read = said ? parseShot(said) : null;
      if (!read) return false;
      void launch(id, e.item, read);
      countSent(id);
      bodyMoment(e, "use");
      if (stock) stock.carried -= 1;
      if (r && load) {
        load.left -= 1;
        load.lastAt = clock;
        bodyCountClip(e, load.left);
        if (load.left <= 0) bodyReload(e);
      }
      return true;
    },
    dispose() {
      box2?.stop();
      for (const thing of [...things]) gone(thing);
      for (const b of bars.values()) b.sprite.removeFromParent();
      hud.removeFromParent();
    }
  };
}

// packages/sdk/src/size-reader.ts
import { hypot as hypot2, hypot3 as hypot33 } from "@nswp/core";
var SIZE_READING = {
  /** Upright and steady enough to count. */
  pitch: 25,
  roll: 15,
  steady: 0.1,
  /** How long the eye's samples are kept, and how many a second are kept. */
  windowSeconds: 60,
  perSecond: 10,
  /** The first reading, after so many seconds of samples. */
  firstSeconds: 5,
  /** The percentiles read. */
  eyeAt: 0.9,
  reachAt: 0.95,
  /** A person's reach is about this share of their eye height (0.33 of their height, their eye 0.936 of it). */
  proportion: 0.353,
  /** A reach over this share of the eye height is someone seated. */
  seated: 0.42,
  /**
   * Where a shoulder is from the eye, in metres, as the kit's Docent has it at its own size (its eye at 1.567 m): out
   * to the side, down, and back, its eye being a screen on the front of its head. Scaled as its body is for the eye
   * height read (`sizeBody`), so that the reach read is the arm its Docent needs to put its palm on the grip. From
   * beside the head, as before slice 3, its palms fell 5 cm short in the headset trial.
   */
  shoulder: { out: 0.276, down: 0.355, back: 0.243 },
  /**
   * How the Docent's body is scaled for an eye height (`docentFit`): its legs alone make eye heights from `legs[0]`
   * to `legs[1]`; past them the whole body is scaled, within `body`.
   */
  legs: [1.418, 1.738],
  body: [0.92, 1.075],
  /**
   * From where the hand grips back to the wrist, in metres. A hand is read where it grips (WebXR's grip space, the
   * middle of the curled fingers), and the Docent puts its palm there: its palm node is 6.35 cm on along the hand
   * and 3 cm out of the palm, so a straight arm's grip is this much past its wrist.
   */
  wrist: 0.064,
  /** A change smaller than this is not said, and none oftener than this. */
  changeMetres: 0.03,
  changeSeconds: 5
};
function sizeBody(eye2) {
  const R2 = SIZE_READING;
  const legsEye = Math.min(R2.legs[1], Math.max(R2.legs[0], eye2));
  return Math.min(R2.body[1], Math.max(R2.body[0], eye2 / legsEye));
}
var sizeSteps = () => {
  const bins = /* @__PURE__ */ new Map();
  let count = 0;
  return {
    add(v) {
      const b = Math.round(v * 100);
      bins.set(b, (bins.get(b) ?? 0) + 1);
      count++;
    },
    remove(v) {
      const b = Math.round(v * 100);
      const n = (bins.get(b) ?? 0) - 1;
      if (n > 0) bins.set(b, n);
      else bins.delete(b);
      count--;
    },
    get count() {
      return count;
    },
    at(share) {
      if (!count) return null;
      const want = Math.ceil(count * share);
      let seen = 0;
      for (const b of [...bins.keys()].sort((x, y) => x - y)) {
        seen += bins.get(b);
        if (seen >= want) return b / 100;
      }
      return null;
    }
  };
};
function createSizeReader(from = null) {
  const R2 = SIZE_READING;
  const eyes = sizeSteps();
  const kept2 = [];
  const reaches = sizeSteps();
  let clock = 0;
  let since = 0;
  let lastEye = null;
  let counted = 0;
  let said = from;
  let saidAt = -Infinity;
  const fns = /* @__PURE__ */ new Set();
  const tilt = (q) => {
    const [x, y, z, w] = q;
    const upX = 2 * (x * y - w * z);
    const upY = 1 - 2 * (x * x + z * z);
    const upZ = 2 * (y * z + w * x);
    const deg = (a) => Math.abs(a) * 180 / Math.PI;
    return { pitch: deg(Math.atan2(upZ, upY)), roll: deg(Math.atan2(upX, upY)) };
  };
  const leftOf = (q) => {
    const [x, y, z, w] = q;
    const lx = -(1 - 2 * (y * y + z * z));
    const lz = -(2 * (x * z - w * y));
    const n = hypot2(lx, lz) || 1;
    return [lx / n, lz / n];
  };
  const reading = () => {
    if (counted < R2.firstSeconds) return null;
    const standing = eyes.at(R2.eyeAt);
    if (standing === null) return null;
    const read = reaches.count >= R2.perSecond * 3 ? reaches.at(R2.reachAt) : null;
    const reach = Math.max(R2.proportion * standing, read ?? 0);
    if (read !== null && read > R2.seated * standing) return { eye: Math.round(read / R2.proportion * 100) / 100, reach: Math.round(read * 100) / 100, sitting: true };
    return { eye: Math.round(standing * 100) / 100, reach: Math.round(reach * 100) / 100, sitting: false };
  };
  return {
    sample(eye2, head2, turn3, hands, dt) {
      const step = sizeDue(dt);
      if (step > 0) sizeTake(eye2, head2, turn3, hands, step);
    },
    sampleWhenDue(dt, read) {
      const step = sizeDue(dt);
      if (step <= 0) return;
      const r = read();
      sizeTake(r.eye, r.head, r.turn, r.hands, step);
    },
    get size() {
      return said;
    },
    onChange(fn) {
      fns.add(fn);
      return () => void fns.delete(fn);
    }
  };
  function sizeDue(dt) {
    clock += dt;
    since += dt;
    if (since < 1 / R2.perSecond - 1e-6) return 0;
    const step = since;
    since = 0;
    return step;
  }
  function sizeTake(eye2, head2, turn3, hands, step) {
    const { pitch, roll } = tilt(turn3);
    const rising = lastEye === null ? 0 : Math.abs(eye2 - lastEye) / step;
    lastEye = eye2;
    if (Number.isFinite(eye2) && eye2 > 0 && pitch <= R2.pitch && roll <= R2.roll && rising < R2.steady) {
      eyes.add(eye2);
      kept2.push({ at: clock, eye: eye2 });
      counted += step;
    }
    while (kept2.length && kept2[0].at < clock - R2.windowSeconds) eyes.remove(kept2.shift().eye);
    const standing = eyes.at(R2.eyeAt) ?? eye2;
    const [lx, lz] = leftOf(turn3);
    const k = sizeBody(standing);
    hands.forEach((hand, i) => {
      if (!hand) return;
      const side = i === 0 ? 1 : -1;
      const out = R2.shoulder.out * k * side;
      const back3 = R2.shoulder.back * k;
      const shoulder = [head2[0] + lx * out + lz * back3, head2[1] - R2.shoulder.down * k, head2[2] + lz * out - lx * back3];
      const d = hypot33(hand[0] - shoulder[0], hand[1] - shoulder[1], hand[2] - shoulder[2]) - R2.wrist;
      if (d > 0.1 && d < 1.2) reaches.add(d);
    });
    const now = reading();
    if (!now) return;
    const differs = !said || Math.abs(now.eye - said.eye) > R2.changeMetres || Math.abs(now.reach - said.reach) > R2.changeMetres || now.sitting !== said.sitting;
    if (!differs || clock - saidAt < R2.changeSeconds) return;
    said = now;
    saidAt = clock;
    for (const fn of [...fns]) fn(now);
  }
}

// packages/sdk/src/look-models.ts
import { AVATAR_KIND, decodeNaddr, DEFAULT_RELAYS, glbJson, LOOK_BUDGET, LOOK_MODELS_AT_ONCE, LOOK_NOTE_LIMIT, verifyEvent, lookFacing, readGlb as readGlb2, withoutRequired } from "@nswp/core";
import * as THREE21 from "three";
import { GLTFLoader as GLTFLoader3 } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clone } from "three/examples/jsm/utils/SkeletonUtils.js";
function lookBudget(world) {
  const mb = world?.maxFileSizeMb;
  const tris = world?.maxTriangles;
  return {
    ...LOOK_BUDGET,
    bytes: typeof mb === "number" && Number.isFinite(mb) && mb >= 0 ? Math.min(LOOK_BUDGET.bytes, Math.floor(mb * 1e6)) : LOOK_BUDGET.bytes,
    triangles: typeof tris === "number" && Number.isFinite(tris) && tris >= 0 ? Math.min(LOOK_BUDGET.triangles, Math.floor(tris)) : LOOK_BUDGET.triangles
  };
}
var AGAIN_MS = 4e3;
function createLookModels(opts = {}) {
  const viewer = opts.viewer ?? (() => arrival.identity()?.pubkey ?? null);
  const hosts = { ...opts.relays ? { relays: opts.relays } : {}, ...opts.query ? { query: opts.query } : {}, ...opts.now ? { now: opts.now } : {} };
  const files = /* @__PURE__ */ new Map();
  const scenes3 = /* @__PURE__ */ new Map();
  const refusals = /* @__PURE__ */ new Map();
  const faults = /* @__PURE__ */ new Map();
  onFileHostsChange(() => {
    for (const [sha, why] of refusals)
      if (why === "elsewhere") {
        refusals.delete(sha);
        faults.delete(sha);
        for (const key of [...files.keys()]) if (key.startsWith(sha)) files.delete(key);
        for (const key of [...scenes3.keys()]) if (key.startsWith(sha)) scenes3.delete(key);
      }
  });
  const keyOf = (model, budget) => `${model.sha256}:${budget.bytes}:${budget.triangles}`;
  const forgetSoon = (kept2, key, asked) => setTimeout(() => {
    if (kept2.get(key) === asked) kept2.delete(key);
  }, AGAIN_MS);
  const bytes = (model, budget = LOOK_BUDGET) => {
    const key = keyOf(model, budget);
    let got = files.get(key);
    if (!got) {
      const asking = fetchByHashSaying(model.sha256, model.url, { most: budget.bytes, viewer: viewer(), hosts, ...opts.fetchBytes ? { fetchBytes: opts.fetchBytes } : {} }).then(({ bytes: b, wrong, fault }) => {
        if (!b) {
          if (fault) faults.set(model.sha256, fault);
          if (fault?.cause === "elsewhere") refusals.set(model.sha256, "elsewhere");
          else {
            refusals.set(model.sha256, wrong ? "refused" : fault?.cause === "not-own" ? "not-own" : "missing");
            if (!wrong) forgetSoon(files, key, asking);
          }
          return null;
        }
        faults.delete(model.sha256);
        const read = readGlb2(b, budget);
        if (!read.ok) {
          refusals.set(model.sha256, "refused");
          return null;
        }
        refusals.delete(model.sha256);
        return { bytes: b, count: read.count };
      });
      got = asking;
      files.set(key, got);
    }
    return got;
  };
  const scene = (model, budget) => {
    const key = keyOf(model, budget);
    let got = scenes3.get(key);
    if (!got) {
      got = bytes(model, budget).then(async (checked) => {
        if (!checked) {
          scenes3.delete(key);
          return null;
        }
        const plain = withoutRequired(checked.bytes);
        const json = glbJson(checked.bytes);
        if (!plain || !json) return null;
        try {
          const read = await new GLTFLoader3().parseAsync(plain.buffer.slice(plain.byteOffset, plain.byteOffset + plain.byteLength), "");
          const root = read.scene;
          if (lookFacing(json) === "+z") root.rotation.y = Math.PI;
          root.traverse((o) => {
            const mesh = o;
            if (!mesh.isMesh) return;
            for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
              const std = m;
              if (!std.isMeshStandardMaterial) continue;
              std.metalness = 0;
              std.metalnessMap = null;
              std.roughness = Math.max(std.roughness, 0.6);
              std.needsUpdate = true;
            }
          });
          root.userData.lookClips = read.animations;
          return root;
        } catch {
          refusals.set(model.sha256, "unreadable");
          return null;
        }
      });
      scenes3.set(key, got);
    }
    return got;
  };
  return {
    bytes,
    async object(model, budget = LOOK_BUDGET) {
      const root = await scene(model, budget);
      if (!root) return null;
      const copy = clone(root);
      shareSkeletons(copy);
      copy.updateMatrixWorld(true);
      const box2 = new THREE21.Box3().setFromObject(copy);
      const tall = box2.max.y - box2.min.y;
      const holder = new THREE21.Group();
      if (!(tall > 0) || !Number.isFinite(tall)) return null;
      const scale = model.height / tall;
      copy.scale.multiplyScalar(scale);
      copy.updateMatrixWorld(true);
      const fitted = new THREE21.Box3().setFromObject(copy);
      const centre = fitted.getCenter(new THREE21.Vector3());
      copy.position.x -= centre.x;
      copy.position.z -= centre.z;
      copy.position.y -= fitted.min.y;
      holder.add(copy);
      holder.userData.lookClips = root.userData.lookClips ?? [];
      holder.userData.lookHeight = model.height;
      return holder;
    },
    why: (model) => refusals.get(model.sha256) ?? null,
    fault: (model) => faults.get(model.sha256) ?? null
  };
}
async function ownLookNote(opts = {}) {
  const naddr = opts.naddr === void 0 ? arrival.avatar() : opts.naddr;
  const author = opts.author === void 0 ? arrival.identity()?.pubkey ?? null : opts.author;
  if (!naddr || !author) return null;
  let at2;
  try {
    at2 = decodeNaddr(naddr);
  } catch {
    return null;
  }
  if (at2.kind !== AVATAR_KIND || at2.pubkey !== author) return null;
  const relays = [.../* @__PURE__ */ new Set([...(at2.relays ?? []).filter((r) => r.startsWith("wss://")).slice(0, 3), ...opts.relays ?? DEFAULT_RELAYS])];
  const got = await askOwn({ kinds: [AVATAR_KIND], authors: [author], "#d": [at2.identifier], limit: 4 }, author, { usual: relays, mine: { kept: null }, ...opts.query ? { query: opts.query } : {}, timeoutMs: 4e3, ...opts.now ? { now: opts.now } : {} }).catch(() => null);
  const newest = (got?.events ?? []).filter((e) => e.kind === AVATAR_KIND && e.pubkey === author && verifyEvent(e) && e.tags.some((t) => t[0] === "d" && t[1] === at2.identifier)).sort((a, b) => b.created_at - a.created_at)[0];
  return newest && JSON.stringify(newest).length <= LOOK_NOTE_LIMIT ? newest : null;
}
function worldDrawsModels(world) {
  return !!world && world.dress !== "own" && (world.formats.includes("vrm") || world.formats.includes("glb"));
}
function chooseLooks(people, world, shows, most = LOOK_MODELS_AT_ONCE) {
  const out = /* @__PURE__ */ new Map();
  const draws = worldDrawsModels(world);
  const may = [];
  for (const p of people) {
    if (!p.format) out.set(p.key, "none");
    else if (!draws || !world.formats.includes(p.format)) out.set(p.key, "world");
    else if (!shows) out.set(p.key, "off");
    else if (p.simple) out.set(p.key, "person");
    else may.push({ key: p.key, metres: Number.isFinite(p.metres) ? p.metres : Infinity });
  }
  may.sort((a, b) => a.metres - b.metres);
  may.forEach((p, i) => out.set(p.key, i < Math.max(0, most) ? "draw" : "crowd"));
  return out;
}

// packages/sdk/src/presence.ts
import { LOOK_HEIGHT, lookHeight, markGrid as markGrid2 } from "@nswp/core";

// packages/sdk/src/arrival-still.ts
import * as THREE22 from "three";
import { hypot as hypot4 } from "@nswp/core";
var ARRIVAL_STILL = { flat: { metres: 0.05, degrees: 3 }, headset: { metres: 0.25, degrees: 20 } };
var TOUCHES = ["pointerdown", "keydown", "wheel", "touchstart"];
var PRESSES = ["selectstart", "squeezestart"];
function watchArrival(o) {
  const at2 = new THREE22.Vector3();
  const degrees = (a, b) => Math.abs(THREE22.MathUtils.radToDeg(Math.atan2(Math.sin(a - b), Math.cos(a - b))));
  const facing2 = new THREE22.Quaternion();
  const yaw = () => headYaw(o.camera.getWorldQuaternion(facing2));
  const from = { head: o.camera.getWorldPosition(new THREE22.Vector3()), yaw: yaw(), x: o.rig.position.x, z: o.rig.position.z, turned: o.rig.rotation.y };
  let done = false;
  const touched = () => end();
  const pads = o.controllers ?? [];
  const end = () => {
    if (done) return;
    done = true;
    for (const name of TOUCHES) globalThis.removeEventListener?.(name, touched, true);
    for (const c of pads) for (const name of PRESSES) c.removeEventListener(name, touched);
  };
  for (const name of TOUCHES) globalThis.addEventListener?.(name, touched, { capture: true, passive: true });
  for (const c of pads) for (const name of PRESSES) c.addEventListener(name, touched);
  return {
    still() {
      if (done) return false;
      const most = o.presenting?.() ? ARRIVAL_STILL.headset : ARRIVAL_STILL.flat;
      const flat = ARRIVAL_STILL.flat;
      o.camera.getWorldPosition(at2);
      const ok = hypot4(o.rig.position.x - from.x, o.rig.position.z - from.z) <= flat.metres && degrees(o.rig.rotation.y, from.turned) <= flat.degrees && hypot4(at2.x - from.head.x, at2.z - from.head.z) <= most.metres && degrees(yaw(), from.yaw) <= most.degrees;
      if (!ok) end();
      return ok;
    },
    end
  };
}

// packages/sdk/src/presence.ts
var ARRIVING_SECONDS = 6;
var SWAP_REACH = 0.06;
function inHeadset(pose) {
  return !!(pose?.left || pose?.right);
}
function createRoomIds() {
  const ids = /* @__PURE__ */ new Map();
  return (key) => {
    let id = ids.get(key);
    if (!id) ids.set(key, id = `m${ids.size + 1}`);
    return id;
  };
}
var SIZE_EASE_AFTER_MS = 2e3;
var STANDING_EYES = 1.6;
function markSprite(mark) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const g = canvas.getContext("2d");
  g.fillStyle = "rgba(10,15,21,0.85)";
  g.beginPath();
  g.roundRect(2, 2, 60, 60, 12);
  g.fill();
  g.fillStyle = "#ffffff";
  markGrid2(mark).forEach((row, y) => row.forEach((on2, x) => on2 && g.fillRect(9 + x * 9.5, 9 + y * 9.5, 8, 8)));
  const map = new THREE23.CanvasTexture(canvas);
  map.colorSpace = THREE23.SRGBColorSpace;
  const sprite = new THREE23.Sprite(new THREE23.SpriteMaterial({ map, depthWrite: false }));
  sprite.scale.set(0.11, 0.11, 1);
  return sprite;
}
var SEND_EVERY_MS = 66;
var FADE_START = 0.9;
var FADE_END = 0.45;
var TOO_CLOSE = 1;
var ARRIVAL_GAP = 1.4;
function textSprite(text, color, width, opts = {}) {
  return makeLabel(text, textLabel(color, width), { depthWrite: false }, opts);
}
var textLabel = (color, width) => ({
  paint(canvas, text) {
    const lines = text.split("\n");
    canvas.width = 1024;
    canvas.height = 64 + lines.length * 72;
    const g = canvas.getContext("2d");
    g.fillStyle = "rgba(10,12,18,0.72)";
    g.beginPath();
    g.roundRect(0, 0, canvas.width, canvas.height, 32);
    g.fill();
    g.fillStyle = color;
    g.textBaseline = "top";
    lines.forEach((line, i) => {
      g.font = i === 0 ? "bold 56px system-ui, sans-serif" : "44px system-ui, sans-serif";
      g.fillText(line, 40, 32 + i * 72, canvas.width - 80);
    });
  },
  shape(sprite, canvas) {
    sprite.scale.set(width, width * canvas.height / canvas.width, 1);
  }
});
function speechSprite(text, width = 0.8, opts = {}) {
  return makeLabel(text, speechLabel(width), { depthWrite: false, transparent: true }, opts);
}
var SPEECH_FULL = 768;
var speechLabel = (width) => ({
  paint(canvas, text) {
    const FULL = SPEECH_FULL;
    const PAD3 = 30;
    const LINE2 = 54;
    const TAIL = 22;
    const g = canvas.getContext("2d");
    const font = "500 42px system-ui, sans-serif";
    g.font = font;
    const rows = wrapWords(text, (t) => g.measureText(t).width, FULL - PAD3 * 2, 5);
    const wide = Math.ceil(Math.max(80, ...rows.map((r) => g.measureText(r).width))) + PAD3 * 2;
    canvas.width = Math.min(FULL, wide);
    canvas.height = rows.length * LINE2 + PAD3 * 1.4 + TAIL;
    const h = canvas.height - TAIL;
    g.fillStyle = "rgba(246,248,251,0.95)";
    g.beginPath();
    g.roundRect(0, 0, canvas.width, h, 26);
    g.moveTo(canvas.width / 2 - 18, h - 1);
    g.lineTo(canvas.width / 2, canvas.height);
    g.lineTo(canvas.width / 2 + 18, h - 1);
    g.fill();
    g.fillStyle = "#141a22";
    g.font = font;
    g.textBaseline = "middle";
    rows.forEach((row, i) => g.fillText(row, PAD3, PAD3 * 0.7 + LINE2 * (i + 0.5), canvas.width - PAD3 * 2));
  },
  shape(sprite, canvas) {
    const metres = width / SPEECH_FULL;
    sprite.scale.set(canvas.width * metres, canvas.height * metres, 1);
    sprite.center.set(0.5, 0);
  }
});
function heldParts(described, size) {
  const parts = [];
  const point = (p) => p && p.length === 3 && p.every(Number.isFinite) ? p : null;
  const sight = point(described?.aim?.at);
  if (sight) parts.push(sight);
  const muzzle = point(described?.muzzle);
  if (muzzle) parts.push(muzzle);
  if (described?.does?.use || described?.script) parts.push([0, size.tall + 0.014, 0], [0, size.tall + 0.028, 0]);
  if (!parts.length) parts.push([0, size.tall, 0]);
  return parts;
}
function heldPlaceInView(view, described, over = {}) {
  const size = heldSize(described?.size ?? [0.2, 0.3, 0.2]);
  const kitHold = currentForm() === "touch" && view.height >= view.width ? HELD_HOLD_TOUCH : HELD_HOLD;
  const covers = over.covers ?? viewCovers();
  if (over.side === "left") {
    const flipped = covers.map((c) => ({ ...c, x: view.width - c.x - c.w }));
    const hold2 = clearParts(view, over.hold ?? kitHold, size, heldParts(described, size), flipped);
    const at4 = placeInView(view, hold2, size);
    const left = { ...hold2, across: 1 - hold2.across, turn: [hold2.turn[0], -hold2.turn[1], -hold2.turn[2]] };
    return { base: [-at4.x, at4.y - size.tall / 2, at4.z], turn: [...left.turn], depth: at4.depth, hold: left };
  }
  const hold = clearParts(view, over.hold ?? kitHold, size, heldParts(described, size), covers);
  const at2 = placeInView(view, hold, size);
  return { base: [at2.x, at2.y - size.tall / 2, at2.z], turn: [...hold.turn], depth: at2.depth, hold };
}
function meterLevel(samples) {
  if (!samples.length) return 0;
  let sum = 0;
  for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i];
  return Math.sqrt(sum / samples.length);
}
function createPresence(d) {
  const paidThings = d.paid ?? (d.items?.note ? createPaidShown({ note: (thing) => d.items.note(thing), cancelled: createCancelled() }) : void 0);
  const ownPaid = d.ownPaid ?? ((item) => paidThings?.paid(item) ? { proof: null } : null);
  const rulesNow = () => d.worldRules?.() ?? pageRules();
  const takeRules = () => {
    const now = rulesNow();
    session?.setOwnerBlocked(now.blocked);
    session?.setInvited(now.invited ?? null);
  };
  if (!d.worldRules) onPageRules(takeRules);
  const labelColor = d.labelColor ?? "#ffffff";
  const changed = () => d.onChange?.();
  const listener = new THREE23.AudioListener();
  d.camera.add(listener);
  let voicesInRoom = false;
  const placeVoices = () => {
    const room = d.sounds?.room;
    const want = !!room?.reverb && room.input.context === listener.context;
    if (want === voicesInRoom) return;
    voicesInRoom = want;
    const out = listener.getInput();
    try {
      out.disconnect();
    } catch {
    }
    out.connect(want ? room.input : listener.getFilter() ?? listener.context.destination);
  };
  placeVoices();
  d.sounds?.onChange?.(() => placeVoices());
  d.onLookChange?.(() => {
    if (!session) return;
    const look2 = typeof d.look === "function" ? d.look() : d.look;
    session.setLook(look2 ?? null);
    changed();
  });
  const stepTurn = new THREE23.Quaternion();
  const stepRight = new THREE23.Vector3();
  const stepToward = new THREE23.Vector3();
  const heldTag = createHeldTag();
  d.scene.add(heldTag.group);
  const ownGrips = createOwnGrips({ renderer: d.renderer, controllers: d.controllers, rig: d.rig, ...d.grips ? { grips: d.grips } : {} });
  const gripOf = (side) => ownGrips.of(side);
  const badges = [];
  const badgesMet = [];
  const avatars = /* @__PURE__ */ new Map();
  const roomId = createRoomIds();
  const pendingStreams = /* @__PURE__ */ new Map();
  let session = null;
  const roomSay = createRoomSay();
  const goneFns = /* @__PURE__ */ new Set();
  let quitting = false;
  let roomName = null;
  let roomOpen = false;
  let sendTimer;
  const roomMic = createRoomMic();
  setSpeakRoomOfPage(roomMic);
  let offsetApplied = false;
  let arriving = null;
  let clock = 0;
  const arrived = () => {
    arriving?.still.end();
    arriving = null;
  };
  const tendArrival = () => {
    if (!arriving) return;
    const late = clock > arriving.until;
    if (late && !arriving.still.still()) return arrived();
    const here = [...avatars.values()].filter((a) => a.target && !a.member.joinedAfterYou);
    const met = arriving.met;
    const look2 = late ? here.filter((a) => !met.has(a.member.pubkey)) : here;
    if (late && !look2.length) return;
    const head2 = d.camera.getWorldPosition(new THREE23.Vector3());
    if (hypot5(head2.x - arriving.from.x, head2.z - arriving.from.z) > ENTRY_CLEAR) return arrived();
    const others = here.map((a) => [a.target.head.position[0], a.target.head.position[2]]);
    const inside2 = look2.some((a) => hypot5(a.target.head.position[0] - head2.x, a.target.head.position[2] - head2.z) < ENTRY_CLEAR);
    if (!inside2) return void look2.forEach((a) => met.add(a.member.pubkey));
    if (arriving.moving?.()) return;
    const i = pickEntryPlace(arriving.places, others, arriving.canStand);
    const to = arriving.places[i];
    const jump = arriving.jump ?? ((fn) => fn());
    arrived();
    if (!to) return;
    const dx = to.position[0] - head2.x;
    const dz = to.position[2] - head2.z;
    jump(() => {
      d.rig.position.x += dx;
      d.rig.position.z += dz;
    });
  };
  let plainSeed;
  let dot = null;
  const glow = (color) => {
    if (!dot) {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 64;
      const g = canvas.getContext("2d");
      const fade = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      fade.addColorStop(0, "rgba(255,255,255,1)");
      fade.addColorStop(0.35, "rgba(255,255,255,0.85)");
      fade.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = fade;
      g.fillRect(0, 0, 64, 64);
      dot = new THREE23.CanvasTexture(canvas);
    }
    return new THREE23.Sprite(new THREE23.SpriteMaterial({ map: dot, color, transparent: true, depthWrite: false }));
  };
  const showRecording = (a, on2) => {
    if (on2 && !a.light) {
      a.light = glow(16726832);
      a.light.scale.setScalar(0.16);
      a.light.position.set(0, 0.46, 0);
    }
    if (a.light) {
      a.light.visible = on2;
      a.head.add(a.light);
    }
  };
  const itemsRule = () => d.items ? cleanItemsRule2(d.itemsRule?.()) : "none";
  const allows = (item) => itemAllowed2({ items: itemsRule(), ...d.itemLists?.() }, item);
  const canBeHeld = (item) => item.behaviors.includes("holdable") || item.fits.includes("hand-right") || item.fits.includes("hand-left");
  let mine = "";
  let holdTurn = Promise.resolve();
  let mineModel = null;
  let mineSha = "";
  let mineTints = {};
  let myHat = null;
  let wearTurn = Promise.resolve();
  const told = (item) => {
    const paid = item ? ownPaid(item) : null;
    if (!paid) return item;
    return paid.proof && d.showsBought?.() !== false ? item : "";
  };
  const sayProofs = () => {
    const proofs = [];
    for (const item of [mine, myHat?.item ?? ""]) {
      const paid = item ? ownPaid(item) : null;
      if (paid?.proof && told(item)) proofs.push(paid.proof);
    }
    session?.setProofs(proofs);
  };
  const heardTints = (a, said) => {
    const described = a?.heldItem ? d.items?.known(a.heldItem) : null;
    const tints = parseTints(said);
    if (!a || !tints) return;
    a.tints = described ? cleanTints(described, tints) : tints;
    if (described && a.held) applyTints(a.held, described, a.tints);
  };
  const sayTints = () => {
    if (mine && !isTryingItem(mine)) session?.tellPlay(buildTints(mineTints));
  };
  const askedScript = { sha: "" };
  const itemMutes = /* @__PURE__ */ new Set();
  let heldSide = "right";
  const hand = () => {
    if (!d.renderer.xr.isPresenting || !d.controllers.length) return -1;
    const sources = [...d.renderer.xr.getSession()?.inputSources ?? []];
    const inSide = sources.findIndex((s) => s.handedness === heldSide);
    if (inSide >= 0 && inSide < d.controllers.length) return inSide;
    const right = sources.findIndex((s) => s.handedness === "right");
    return right >= 0 && right < d.controllers.length ? right : 0;
  };
  let inHand = -2;
  let sightWant = false;
  let sightK = 0;
  let fovBase = null;
  const hip = new THREE23.Vector3();
  const up = new THREE23.Vector3();
  const endSight = () => {
    sightWant = false;
    sightK = 0;
    if (fovBase !== null) {
      d.camera.fov = fovBase;
      d.camera.updateProjectionMatrix();
      fovBase = null;
    }
    setAimScale(1);
  };
  const bob = { x: 0, y: 0 };
  const walked = { at: new THREE23.Vector3(), has: false, far: 0, k: 0 };
  const sway = (dt, still) => {
    const at2 = d.rig.getWorldPosition(new THREE23.Vector3());
    const moved = walked.has ? hypot5(at2.x - walked.at.x, at2.z - walked.at.z) : 0;
    walked.at.copy(at2);
    walked.has = true;
    const speed = dt > 0 ? moved / dt : 0;
    const walking = speed > 0.25 && speed < 14;
    if (walking) walked.far += moved;
    walked.k += ((walking && !still ? 1 : 0) - walked.k) * (dt > 0 ? Math.min(1, dt * 7) : 0);
    const swing = d.theme?.().motion === false ? 0 : walked.k * (1 - sightK);
    const step = walked.far / STRIDE * Math.PI;
    bob.x = Math.sin(step) * 0.012 * swing;
    bob.y = -Math.abs(Math.sin(step)) * 0.016 * swing;
  };
  let ownHeld = null;
  const palmsOnGrips = /* @__PURE__ */ new Map();
  const letGoOwn = () => {
    ownHeld?.model?.hold(null);
    ownHeld = null;
  };
  const holdInOwnHand = (i, thing, how) => {
    const handed = [...d.renderer.xr.getSession()?.inputSources ?? []][i]?.handedness;
    const side = handed === "left" || handed === "right" ? handed : null;
    const grip = side ? gripOf(side) : null;
    const ray = d.controllers[i];
    if (!side || !grip || !ray) return false;
    const heldHand2 = heldModelOn(grip);
    let palm = heldHand2?.palm ?? null;
    if (!palm) {
      palm = palmsOnGrips.get(side) ?? palmOnGrip(side);
      palmsOnGrips.set(side, palm);
      if (palm.parent !== grip) grip.add(palm);
    }
    if (ownHeld && (ownHeld.palm !== palm || ownHeld.model !== heldHand2)) letGoOwn();
    const points = new THREE23.Vector3(0, 0, -1).applyQuaternion(ray.getWorldQuaternion(new THREE23.Quaternion()));
    const handGrip = holdInHand(thing, palm, how, side, points);
    if (!ownHeld) {
      heldHand2?.hold({ pose: handGrip.trigger ? "trigger" : handGrip.close, amount: handGrip.closed });
      ownHeld = { palm, model: heldHand2 };
    } else if (heldHand2 && !heldHand2.closed) {
      heldHand2.hold({ pose: handGrip.trigger ? "trigger" : handGrip.close, amount: handGrip.closed });
    }
    return true;
  };
  const squeezedWas = { left: false, right: false };
  const pinchBegan = { left: null, right: null };
  for (const c of d.controllers) {
    c.addEventListener("selectstart", ((e) => {
      const source = e.data;
      if (source?.hand && (source.handedness === "left" || source.handedness === "right")) pinchBegan[source.handedness] = source;
    }));
    c.addEventListener("selectend", ((e) => {
      if (!e.data) return;
      letPinchGo(e.data);
      if (e.data.handedness === "left" || e.data.handedness === "right") {
        if (pinchBegan[e.data.handedness] === e.data) pinchBegan[e.data.handedness] = null;
      }
    }));
  }
  const onHeld = (at2) => {
    const thing = heldThing();
    if (!thing) return false;
    const ball = new THREE23.Box3().setFromObject(thing).getBoundingSphere(new THREE23.Sphere());
    return ball.center.distanceTo(at2) - ball.radius <= SWAP_REACH;
  };
  const tendSwap = () => {
    const inHeadset2 = d.renderer.xr.getSession();
    const sources = [...inHeadset2?.inputSources ?? []];
    for (const side of ["left", "right"]) {
      const source = sources.find((x) => x.handedness === side);
      const pad = source ? heardPad(inHeadset2, source) : null;
      const now = !!pad?.buttons[1]?.pressed;
      const began = now && !squeezedWas[side];
      squeezedWas[side] = now;
      const pinched = pinchBegan[side];
      pinchBegan[side] = null;
      if (!began && !pinched || side === heldSide || !heldThing() || !ownHeld) continue;
      if (pinched) {
        const at2 = ownGrips.pinchAt(side) ?? gripOf(side)?.getWorldPosition(new THREE23.Vector3()) ?? null;
        if (!at2 || !onHeld(at2)) continue;
        takePinch(pinched);
        swapTo(side);
        continue;
      }
      const grip = gripOf(side);
      if (!grip || !onHeld(grip.getWorldPosition(new THREE23.Vector3()))) continue;
      swapTo(side);
    }
  };
  const swapTo = (side) => {
    if (side === heldSide) return;
    heldSide = side;
    session?.setHeldSide(side);
    placeMine();
    own2?.does.onSide?.(side);
    changed();
  };
  const tendHeldTag = (dt) => {
    const i = mine || own2 ? hand() : -1;
    const source = i >= 0 ? [...d.renderer.xr.getSession()?.inputSources ?? []][i] : void 0;
    const side = source?.handedness === "left" || source?.handedness === "right" ? source.handedness : null;
    const upper = source?.gamepad?.buttons[5];
    heldTag.update(dt, { grip: side ? gripOf(side) : null, side, does: heldDoes(), touching: !!upper && (upper.touched || upper.pressed), camera: d.camera, accent: d.theme?.().accent });
  };
  const redrawMine = async (item) => {
    const described = d.items?.known(item);
    if (!described || !d.items) return;
    const model = await d.items.model(described, mineTints);
    if (mine !== item) return;
    if (mineModel) drawnOver(mineModel, false);
    mineModel?.removeFromParent();
    mineModel = model;
    mineSha = described.model.sha256;
    inHand = -2;
    placeMine();
    await play?.held(described, model);
  };
  let own2 = null;
  const heldThing = () => own2?.thing ?? (mine ? mineModel : null);
  const outOfHand = (thing) => {
    const parent = thing.parent;
    if (parent && (parent.name === "nswp-palm-on-grip" || [...palmsOnGrips.values()].includes(parent) || ownHeld?.palm === parent)) thing.removeFromParent();
  };
  const heldDoes = () => {
    if (own2) return own2.does.use || own2.does.second ? { use: own2.does.use ?? "", second: own2.does.second ?? "" } : null;
    return mine ? play?.does ?? null : null;
  };
  const releaseOwn = () => {
    if (!own2) return;
    const thing = own2.thing;
    own2 = null;
    outOfHand(thing);
    letGoOwn();
    drawnOver(thing, false);
    inHand = -2;
    changed();
  };
  const placeOwn = (now) => {
    if (!own2) return;
    drawnOver(own2.thing, now < 0);
    if (now >= 0 && holdInOwnHand(now, own2.thing, own2.how)) return;
    outOfHand(own2.thing);
    letGoOwn();
  };
  const placeMine = (dt = 0) => {
    const now = hand();
    sway(dt, now >= 0);
    if (own2) return void placeOwn(now);
    if (!mineModel) return;
    drawnOver(mineModel, now < 0);
    const described = mine ? d.items?.known(mine) ?? null : null;
    if (now < 0) {
      const size = heldSize(described?.size ?? [0.2, 0.3, 0.2]);
      const view = { fov: fovBase ?? d.camera.fov, aspect: d.camera.aspect, width: typeof innerWidth === "number" ? innerWidth : 0, height: typeof innerHeight === "number" ? innerHeight : 0 };
      const placed = heldPlaceInView(view, described, { hold: d.heldHold?.() ?? null, covers: d.heldClearOf?.() ?? null, side: heldSide });
      const hold = placed.hold;
      const far = placed.depth;
      hip.set(...placed.base);
      const aim = described?.aim ?? null;
      sightK += ((sightWant && aim ? 1 : 0) - sightK) * (dt > 0 ? Math.min(1, dt * 14) : 1);
      if (aim) {
        up.set(-aim.at[0], -aim.at[1], -0.36 - aim.at[2]);
        mineModel.position.lerpVectors(hip, up, sightK);
        if (sightK > 2e-3 || fovBase !== null) {
          fovBase ??= d.camera.fov;
          const share = THREE23.MathUtils.lerp(1, Math.max(0.45, aim.zoom), sightK);
          d.camera.fov = fovBase * share;
          d.camera.updateProjectionMatrix();
          setAimScale(share);
          if (sightK <= 2e-3 && !sightWant) endSight();
        }
      } else mineModel.position.copy(hip);
      mineModel.position.x += bob.x * far;
      mineModel.position.y += bob.y * far;
      mineModel.rotation.set(hold.turn[0] * (1 - sightK), hold.turn[1] * (1 - sightK), hold.turn[2] * (1 - sightK));
    }
    if (now >= 0) {
      if (now !== inHand) endSight();
      inHand = now;
      if (described && holdInOwnHand(now, mineModel, howHeld(described))) return;
      letGoOwn();
      if (mineModel.parent !== d.controllers[now]) {
        mineModel.rotation.set(0, 0, 0);
        mineModel.scale.setScalar(1);
        mineModel.position.set(0, -0.06, 0.02);
        d.controllers[now].add(mineModel);
      }
      return;
    }
    if (now === inHand) return;
    inHand = now;
    letGoOwn();
    mineModel.scale.setScalar(1);
    d.camera.add(mineModel);
  };
  const play = d.items ? createPlay({
    scene: d.scene,
    camera: d.camera,
    rig: d.rig,
    items: d.items,
    sounds: d.sounds ?? null,
    rule: () => itemsRule(),
    itemLists: () => d.itemLists?.() ?? {},
    // Asked each time it matters: an engine's world says whether items' own logic runs after this is made.
    get scripts() {
      return d.itemScripts ?? false;
    },
    ...d.deferredPlay ? { deferred: true } : {},
    me: () => session?.self.pubkey ?? null,
    // Everyone in the room this page has placed, unless the crossing hides them all: by what is so of them, never
    // by whether their figure is drawn this frame. A figure blinks while its person is out (play.ts), and a
    // person left out of this list at that moment had every hit they said in it dropped unheard.
    people: () => [...avatars.values()].filter((a) => a.target && a.placed && !hiddenAll).map((a) => ({ pubkey: a.member.pubkey, head: a.head.getWorldPosition(new THREE23.Vector3()), turn: a.head.getWorldQuaternion(new THREE23.Quaternion()), body: a.torso, over: a.head, root: a.root, holding: a.heldItem ?? "", held: a.held ?? null })),
    itemsMuted: (pubkey) => itemMutes.has(pubkey),
    // Nothing an unsigned item tried here does is said to the room: only its builder sees it (TRYING_MAKER).
    tell: (said) => void (!isTryingItem(mine) && session?.tellPlay(said)),
    tintsOf: (pubkey) => pubkey === null ? mineTints : avatars.get(pubkey)?.tints ?? {},
    presenting: () => d.renderer.xr.isPresenting,
    sighting: () => d.sighting ? d.sighting() : sightK > 0.5,
    ...d.theme ? { theme: d.theme } : {},
    // In a headset a thing goes where the hand that holds the item points.
    aim: () => {
      const i = hand();
      const c = i >= 0 ? d.controllers[i] : null;
      if (!c) return null;
      const from = c.getWorldPosition(new THREE23.Vector3());
      return { from, to: from.clone().add(new THREE23.Vector3(0, 0, -18).applyQuaternion(c.getWorldQuaternion(new THREE23.Quaternion()))) };
    },
    ...d.solid ? { solid: d.solid } : {},
    ...d.onStruck ? { onStruck: d.onStruck } : {},
    ...d.onLanded ? { onLanded: d.onLanded } : {},
    onChange: () => changed()
  }) : null;
  const closeHandsOf = (a) => {
    if (!a || !isDocent(a.figure)) return;
    const held2 = a.heldItem ? d.items?.known(a.heldItem) : null;
    a.figure.setHands(a.member.hands ?? null, { trigger: held2?.aim ? a.member.heldSide ?? "right" : null });
  };
  const placeHeld = (a) => {
    const docent = isDocent(a.figure) ? a.figure : null;
    const thing = a.held;
    const described = thing && a.heldItem ? d.items?.known(a.heldItem) : null;
    const side = a.member.heldSide ?? "right";
    if (docent && thing && described && !a.model) return docent.hold(thing, howHeld(described), side);
    docent?.hold(null);
    if (!thing) return;
    thing.position.set(side === "left" ? -0.3 : 0.3, -0.12, -0.22);
    thing.quaternion.identity();
    thing.scale.setScalar(1);
    a.torso.add(thing);
  };
  const showHeld = async (a, item) => {
    if (!a) return;
    if (a.heldItem !== item) delete a.tints;
    a.heldItem = item;
    a.held?.removeFromParent();
    delete a.held;
    if (isDocent(a.figure)) a.figure.hold(null);
    if (!item || !d.items || itemsRule() === "none" || !showsItems() || !allows(item)) return;
    const described = await d.items.describe(item);
    if (!described || a.heldItem !== item || !canBeHeld(described) || described.use === "granted") return;
    if (paidThings && !paidThings.shows(a.member, item)) return;
    if (a.member.guestAccount && (rulesNow().guestItems === false || !described.guests)) return;
    const model = await d.items.model(described, a.tints);
    if (a.heldItem !== item) return;
    if (a.tints) applyTints(model, described, a.tints);
    a.held = model;
    placeHeld(a);
    closeHandsOf(a);
  };
  const stillHats = () => d.theme?.().motion === false;
  const hatMaterials = (model) => {
    const out = /* @__PURE__ */ new Set();
    model.traverse((o) => {
      const mesh = o;
      if (mesh.isMesh) for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) out.add(m);
    });
    return out;
  };
  const hatColours = (model) => {
    const out = {};
    for (const m of hatMaterials(model)) {
      const slot = m.userData.nswpTint;
      if (slot) out[slot] = `#${m.color.getHexString()}${m.userData.nswpGlows ? ` glowing #${m.emissive.getHexString()}` : ""}`;
    }
    return out;
  };
  const putOnHat = (a) => {
    if (!isDocent(a.figure)) return;
    a.figure.wear(a.worn?.model ?? null, a.worn ? { clips: a.worn.clips, idle: a.worn.idle, still: stillHats } : {});
    if (!a.worn) return;
    const known = new Set(a.materials.map((m) => m.material));
    for (const material of hatMaterials(a.worn.model)) {
      if (known.has(material)) continue;
      const opacity = material.opacity;
      material.transparent = true;
      a.materials.push({ material, opacity });
    }
  };
  const takeOffHat = (a) => {
    if (!a.worn) return;
    if (isDocent(a.figure)) a.figure.wear(null);
    const gone = hatMaterials(a.worn.model);
    a.materials = a.materials.filter((m) => !gone.has(m.material));
    for (const m of gone) if (m.userData.nswpTint) m.dispose();
    delete a.worn;
  };
  const showWorn = async (a, said) => {
    if (!a) return;
    a.wornSaid = said;
    takeOffHat(a);
    const item = said?.item ?? "";
    if (!item || !d.items || itemsRule() === "none" || !showsItems() || !allows(item)) return;
    const described = await d.items.describe(item);
    if (!described || a.wornSaid !== said || !canBeWorn2(described) || described.use === "granted") return;
    if (paidThings && !paidThings.shows(a.member, item)) return;
    if (a.member.guestAccount && (rulesNow().guestItems === false || !described.guests)) return;
    const got = await d.items.worn(described, cleanTints(described, said.tints));
    if (!got.ok || a.wornSaid !== said || !avatars.has(a.member.pubkey)) return;
    a.worn = { model: got.model, clips: got.clips, idle: described.clips.idle ?? "idle" };
    putOnHat(a);
    changed();
  };
  const regatePaid = (a) => {
    if (!a || !paidThings) return;
    if (a.heldItem && paidThings.paid(a.heldItem) && paidThings.shows(a.member, a.heldItem) !== !!a.held) void showHeld(a, a.heldItem);
    const worn = a.wornSaid;
    if (worn?.item && paidThings.paid(worn.item) && paidThings.shows(a.member, worn.item) !== !!a.worn) void showWorn(a, worn);
  };
  paidThings?.onChange(() => {
    for (const a of avatars.values()) regatePaid(a);
  });
  d.items?.onChange?.((coordinate) => {
    for (const a of avatars.values()) {
      if (a.heldItem === coordinate) void showHeld(a, coordinate);
      if (a.wornSaid?.item === coordinate) void showWorn(a, a.wornSaid);
    }
    if (mine === coordinate) void redrawMine(coordinate);
  });
  const dress = (a, look2) => {
    const was = a.figure;
    const docent = wantsDocent() ? docentFileNow() : null;
    if (docent === void 0) waitForDocent();
    const figure = docent ? createDocent(d.figureStyle?.palette?.length ? inPalette(look2, d.figureStyle.palette) : look2, { proven: !a.member.guest }) : wantsDocent() ? createStandIn(look2) : createFigure(look2, d.figureStyle, { proven: !a.member.guest });
    figure.head.position.copy(was?.head.position ?? figure.head.position);
    figure.head.quaternion.copy(was?.head.quaternion ?? figure.head.quaternion);
    figure.head.add(a.label);
    if (a.picture) figure.head.add(a.picture);
    figure.hands.forEach((h, i) => {
      h.visible = was?.hands[i].visible ?? false;
      if (was) {
        h.position.copy(was.hands[i].position);
        h.quaternion.copy(was.hands[i].quaternion);
      }
    });
    if (was) {
      if (a.audio) figure.head.add(a.audio);
      a.root.remove(was.group);
      was.dispose();
    }
    if (a.light) figure.head.add(a.light);
    if (a.beam) figure.head.add(a.beam);
    if (a.bubble) figure.head.add(a.bubble);
    a.root.add(figure.group);
    a.docentMark?.removeFromParent();
    a.docentMark?.material.map?.dispose();
    a.docentMark?.material.dispose();
    delete a.docentMark;
    if (isDocent(figure)) {
      a.docentMark = markSprite(look2.mark);
      figure.head.add(a.docentMark);
    }
    if (isDocent(figure)) queueMicrotask(() => showDocentScreens(a));
    if (a.model) showFigure(figure, false);
    if (a.mark) figure.head.add(a.mark);
    a.figure = figure;
    a.head = figure.head;
    a.torso = figure.torso;
    a.hands = figure.hands;
    placeHeld(a);
    placeOverHead(a);
    a.materials = [...isDocent(figure) ? figure.materials : [figure.metal], a.label.material, ...a.picture ? [a.picture.material] : []].map((material) => {
      const opacity = material === a.label.material || material === a.picture?.material ? 1 : material.opacity;
      material.transparent = true;
      return { material, opacity };
    });
    if (isDocent(figure) && a.member.size) figure.setSize(a.member.size);
    closeHandsOf(a);
    if (a.worn) putOnHat(a);
  };
  const wantsDocent = () => d.figure !== "simple";
  if (wantsDocent() && (d.figureStyle?.material || d.figureStyle?.omit?.length)) console.info("nswp: figureStyle.material and .omit are the old figure's and are ignored: people are drawn as the Docent, in figureStyle.palette where given.");
  let waiting = false;
  const waitForDocent = () => {
    if (waiting) return;
    waiting = true;
    void docentFile().then((file) => {
      if (!file) return;
      for (const a of avatars.values()) if (!isDocent(a.figure) && wantsDocent()) dress(a, a.member.look);
      changed();
    });
  };
  const showFigure = (figure, on2) => {
    if (isDocent(figure)) figure.model.visible = on2;
    else figure.metal.visible = on2;
  };
  const dropBubble = (a) => {
    if (!a.bubble) return;
    a.bubble.removeFromParent();
    a.bubble.material.map?.dispose();
    a.bubble.material.dispose();
    delete a.bubble;
    delete a.bubbleText;
  };
  const showBubble = (a, text, seconds) => {
    dropBubble(a);
    if (d.bubbles === false || !showsChat()) return;
    a.bubble = speechSprite(text);
    a.bubbleText = text;
    a.bubbleFrom = performance.now();
    a.bubbleUntil = a.bubbleFrom + seconds * 1e3;
    a.bubble.material.opacity = 0;
    a.head.add(a.bubble);
  };
  onChatChange(() => {
    if (!showsChat()) for (const a of avatars.values()) dropBubble(a);
    for (const a of avatars.values()) paintFace(a);
  });
  const picturesOnDocents = () => d.pictures !== false && showsPictures();
  const paintFace = (a) => {
    const f = a.figure;
    if (!isDocent(f)) return;
    const { eye: eye2, chest } = docentScreens(a.member.look, { picture: a.member.picture, banner: a.member.banner, guest: a.member.guest, face: a.member.face, written: a.faceWritten }, Date.now(), { pictures: picturesOnDocents(), chat: showsChat() });
    a.faceShown = eye2.shows === "emoji" ? eye2.emoji : "";
    f.setFace(eye2.shows === "emoji" ? emojiDots(eye2.emoji) : eye2.shows === "picture" ? a.facePicture ?? null : null);
    const from = chest.shows === "emoji" ? chest.emoji : chest.shows === "banner" ? a.chestBanner ?? null : chest.shows === "picture" ? a.chestPicture ?? null : null;
    const shown2 = chest.shows === "emoji" ? chest.emoji : chest.shows;
    if (a.chestShown === shown2 && a.chestFrom === from && a.chestOn === f) return;
    a.chestShown = shown2;
    a.chestFrom = from;
    a.chestOn = f;
    f.setChest(typeof from === "string" ? emojiDots(from, CHEST_DOTS) : from);
  };
  const faceFromChat = (a, text) => {
    const emoji = emojiOnly(text)?.[0];
    if (!emoji || !showsChat() || !isDocent(a.figure)) return;
    a.faceWritten = { emoji, until: Date.now() + FACE_EMOJI_MS };
    clearTimeout(a.faceTimer);
    a.faceTimer = setTimeout(() => paintFace(a), FACE_EMOJI_MS + 20);
    paintFace(a);
  };
  const showDocentScreens = (a) => {
    const f = a.figure;
    if (!isDocent(f)) return;
    const may = picturesOnDocents() && !a.member.guest;
    const show = (address, dots, set) => {
      if (!may || !address) return set(null);
      void loadPictureDots(address, dots[0], dots[1]).then((c) => {
        if (a.figure === f && avatars.has(a.member.pubkey)) set(c);
      });
    };
    show(a.member.picture, EYE_DOTS, (c) => {
      a.facePicture = c;
      paintFace(a);
    });
    show(a.member.banner, CHEST_DOTS, (c) => {
      a.chestBanner = c;
      paintFace(a);
    });
    show(a.member.look.chest === "picture" ? a.member.picture : void 0, CHEST_DOTS, (c) => {
      a.chestPicture = c;
      paintFace(a);
    });
    paintFace(a);
  };
  const dropPicture = (a) => {
    if (!a.picture) return;
    a.picture.removeFromParent();
    a.picture.material.map?.dispose();
    a.picture.material.dispose();
    delete a.picture;
  };
  const showPicture = (a) => {
    showDocentScreens(a);
    const from = !a.member.guest && showsPictures() ? a.member.picture ?? "" : "";
    if (from === (a.pictureFrom ?? "")) return;
    a.pictureFrom = from;
    dropPicture(a);
    if (!from) return void dress(a, a.member.look);
    void loadPicture(from).then((canvas) => {
      if (!canvas || a.pictureFrom !== from || !avatars.has(a.member.pubkey)) return;
      const map = new THREE23.CanvasTexture(canvas);
      map.colorSpace = THREE23.SRGBColorSpace;
      const sprite = new THREE23.Sprite(new THREE23.SpriteMaterial({ map, depthWrite: false }));
      sprite.scale.set(0.2, 0.2, 1);
      sprite.position.set(0, 0.63, 0);
      sprite.userData.person = a.member.pubkey;
      a.picture = sprite;
      dress(a, a.member.look);
      changed();
    });
  };
  onPicturesChange(() => {
    for (const a of avatars.values()) showPicture(a);
  });
  let onPerson = () => {
  };
  const lookModels = d.lookModels ?? createLookModels();
  const simpleKeys = /* @__PURE__ */ new Set();
  let sinceModels = 1;
  const worldLooks = () => d.looks?.() ?? null;
  const drawsModels = () => worldDrawsModels(worldLooks());
  const chosenLooks = () => {
    d.camera.getWorldPosition(headAt);
    return chooseLooks(
      [...avatars.values()].map((a) => ({ key: a, format: a.target ? a.member.model?.format ?? null : null, metres: a.head.position.distanceTo(headAt), simple: simpleKeys.has(a.member.pubkey) })),
      worldLooks(),
      showsModels()
    );
  };
  const whyNot = (a) => {
    const m = a.member.model;
    if (!m) return "none";
    const why = chosenLooks().get(a) ?? "none";
    return why === "draw" ? lookModels.why(m) ?? "loading" : why;
  };
  const dropModel = (a) => {
    a.model?.removeFromParent();
    a.mark?.removeFromParent();
    a.mark?.material.map?.dispose();
    a.mark?.material.dispose();
    delete a.model;
    delete a.modelFor;
    delete a.mark;
    a.lift = 0;
    showFigure(a.figure, true);
    placeHeld(a);
    if (a.docentMark) a.docentMark.visible = true;
    placeOverHead(a);
  };
  const placeOverHead = (a) => {
    const lift = a.lift ?? 0;
    a.label.position.y = 0.42 + lift;
    if (a.picture) a.picture.position.y = 0.63 + lift;
    if (a.mark) a.mark.position.y = 0.3 + lift;
    if (a.docentMark) a.docentMark.position.set(-0.17, 0.3, 0);
  };
  const wearModel = (a, key, model, mark) => {
    dropModel(a);
    model.visible = false;
    a.model = model;
    a.modelFor = key;
    a.root.add(model);
    showFigure(a.figure, false);
    placeHeld(a);
    if (a.docentMark) a.docentMark.visible = false;
    a.mark = markSprite(mark);
    a.figure.head.add(a.mark);
    a.lift = (model.userData.lookHeight ?? LOOK_HEIGHT.standard) - LOOK_HEIGHT.standard;
    placeOverHead(a);
    changed();
  };
  onModelsChange(() => sinceModels = 1);
  const tendModels = (dt) => {
    sinceModels += dt;
    if (sinceModels < 0.5) return;
    sinceModels = 0;
    const w = worldLooks();
    const chosen = chosenLooks();
    const budget = lookBudget(w);
    for (const a of avatars.values()) {
      const m = a.member.model;
      if (!m || chosen.get(a) !== "draw") {
        delete a.wantModel;
        if (a.model) dropModel(a);
        continue;
      }
      const height = lookHeight(m.height, w?.height);
      const key = `${m.sha256}:${height}`;
      if (a.modelFor === key || a.wantModel === key) continue;
      a.wantModel = key;
      void lookModels.object({ ...m, height }, budget).then((model) => {
        if (!avatars.has(a.member.pubkey) || a.wantModel !== key) return;
        if (!model) {
          if (a.model) dropModel(a);
          changed();
          return;
        }
        wearModel(a, key, model, a.member.look.mark);
      });
    }
  };
  const makeAvatar = (member) => {
    const root = new THREE23.Group();
    root.visible = false;
    root.userData.nswpNoHit = true;
    const label = textSprite(member.name, labelColor, 0.5);
    label.position.set(0, 0.42, 0);
    d.scene.add(root);
    const a = { member, root, label, target: null, placed: false, madeAt: performance.now() };
    dress(a, member.look);
    showPicture(a);
    if (member.wearing) void showWorn(a, member.wearing);
    return a;
  };
  let hiddenAll = false;
  let inTransit = false;
  const outbound = transitPose(), touchesDoor = doorPrivacy();
  let tuneTrack = null;
  const tunes = /* @__PURE__ */ new Map();
  const tuneMuted = /* @__PURE__ */ new Set();
  let hearShared = false;
  let sharedVolume = 0.7;
  let voiceVolume = 1;
  let duck = 1;
  let sinceChoosing = 0;
  const playTune = (a, stream) => {
    if (a.tune) return;
    const el = new Audio();
    el.muted = true;
    el.srcObject = stream;
    void el.play().catch(() => {
    });
    const pa = new THREE23.PositionalAudio(listener);
    pa.setMediaStreamSource(stream);
    pa.setRefDistance(MUSIC_RANGE);
    pa.setVolume(0);
    a.head.add(pa);
    const meter2 = listener.context.createAnalyser();
    meter2.fftSize = 512;
    listener.context.createMediaStreamSource(stream).connect(meter2);
    a.tune = pa;
    a.tuneElement = el;
    a.tuneMeter = meter2;
    a.tuneVolume = 0;
  };
  const stopTune = (a) => {
    a.tune?.disconnect();
    a.tune?.removeFromParent();
    if (a.tuneElement) a.tuneElement.srcObject = null;
    delete a.tune;
    delete a.tuneElement;
    delete a.tuneMeter;
    a.tuneVolume = 0;
  };
  const rms = (meter2, buf) => {
    if (!meter2) return 0;
    meter2.getFloatTimeDomainData(buf);
    return meterLevel(buf);
  };
  const levelBuf = new Float32Array(512);
  const headAt = new THREE23.Vector3();
  const theirs = new THREE23.Vector3();
  const tendMusic = (dt) => {
    if (!session) return;
    d.camera.getWorldPosition(headAt);
    const away = (a) => a.head.getWorldPosition(theirs).distanceTo(headAt);
    sinceChoosing += dt;
    if (sinceChoosing > 0.4) {
      sinceChoosing = 0;
      const sharing = [...avatars.values()].filter((a) => a.member.music).map((a) => ({ pubkey: a.member.pubkey, metres: away(a), refused: tuneMuted.has(a.member.pubkey) }));
      const want = new Set(musicToHear(sharing, hearShared));
      for (const a of avatars.values()) {
        const on2 = want.has(a.member.pubkey);
        session.listen(a.member.pubkey, on2);
        const stream = tunes.get(a.member.pubkey);
        if (on2 && stream) playTune(a, stream);
        else if (!on2 && a.tune) stopTune(a);
      }
    }
    let speaking = false;
    for (const a of avatars.values())
      if (a.analyser && !mutedKeys.has(a.member.pubkey) && rms(a.analyser, levelBuf) > 0.02) {
        speaking = true;
        break;
      }
    duck += ((speaking ? MUSIC_DUCK : 1) - duck) * Math.min(1, dt * (speaking ? 8 : 1.5));
    for (const a of avatars.values()) {
      if (!a.tune) continue;
      a.tuneVolume = sharedVolume * duck * musicFade(away(a));
      a.tune.setVolume(a.tuneVolume);
    }
  };
  let screenTrack = null;
  const screens = /* @__PURE__ */ new Map();
  const stopScreen = () => {
    if (!screenTrack) return;
    screenTrack.onended = null;
    screenTrack.stop();
    screenTrack = null;
  };
  let keptBlocks = loadBlocked();
  const blockedNow = /* @__PURE__ */ new Map();
  const fromClient = /* @__PURE__ */ new Set();
  const reported = /* @__PURE__ */ new Set();
  const blockedKeys = () => [.../* @__PURE__ */ new Set([...keptBlocks.map((b) => b.key), ...blockedNow.keys(), ...fromClient])];
  const mutedKeys = /* @__PURE__ */ new Set();
  const attachAudio = (avatar, stream) => {
    if (avatar.audio) return;
    const el = new Audio();
    el.muted = true;
    el.srcObject = stream;
    void el.play().catch(() => {
    });
    const pa = new THREE23.PositionalAudio(listener);
    pa.setMediaStreamSource(stream);
    pa.setRefDistance(1.5);
    pa.setRolloffFactor(1.2);
    avatar.head.add(pa);
    const analyser = listener.context.createAnalyser();
    analyser.fftSize = 512;
    listener.context.createMediaStreamSource(stream).connect(analyser);
    pa.setVolume(mutedKeys.has(avatar.member.pubkey) ? 0 : voiceVolume);
    avatar.audio = pa;
    avatar.element = el;
    avatar.analyser = analyser;
  };
  const removeAvatar = (pubkey) => {
    const a = avatars.get(pubkey);
    if (!a) return;
    avatars.delete(pubkey);
    clearTimeout(a.faceTimer);
    play?.left(pubkey);
    a.audio?.disconnect();
    stopTune(a);
    if (a.element) a.element.srcObject = null;
    d.scene.remove(a.root);
    dropPicture(a);
    dropBubble(a);
    dropModel(a);
    takeOffHat(a);
    a.docentMark?.material.map?.dispose();
    a.docentMark?.material.dispose();
    a.figure.dispose();
  };
  const v = new THREE23.Vector3();
  const q = new THREE23.Quaternion();
  const worldTransform = (o) => {
    o.getWorldPosition(v);
    o.getWorldQuaternion(q);
    return { position: [v.x, v.y, v.z], quaternion: [q.x, q.y, q.z, q.w] };
  };
  drawnAtOwnSize();
  let sizeReader = null;
  let sizeToldRoom = null;
  let seatedHere = false;
  const sizeSaid2 = () => seatedHere ? { ...sizeToldRoom ?? { eye: DOCENT_STANDING_EYES, reach: 0.5 }, sitting: true } : sizeToldRoom;
  const saySize = (size) => {
    sizeToldRoom = size;
    session?.setSize(sizeSaid2());
  };
  const sizeHead = new THREE23.Vector3();
  const sizeTurn = new THREE23.Quaternion();
  const sizeFloor = new THREE23.Vector3();
  const tendSize = (dt) => {
    if (!d.renderer.xr.isPresenting || !drawnAtOwnSize()) {
      sizeReader = null;
      if (sizeToldRoom) saySize(null);
      return;
    }
    if (!sizeReader) {
      const reader = sizeReader = createSizeReader(keptSize());
      reader.onChange((size) => {
        if (sizeReader !== reader) return;
        keepSize(size);
        saySize(size);
      });
      if (reader.size) saySize(reader.size);
    }
    sizeReader.sampleWhenDue(dt, () => {
      d.camera.getWorldPosition(sizeHead);
      d.camera.getWorldQuaternion(sizeTurn);
      d.rig.getWorldPosition(sizeFloor);
      const sizeHand = (c) => c ? c.getWorldPosition(v).toArray() : null;
      return { eye: sizeHead.y - sizeFloor.y, head: sizeHead.toArray(), turn: sizeTurn.toArray(), hands: [sizeHand(gripOf("left")), sizeHand(gripOf("right"))] };
    });
  };
  onOwnSizeChange(() => {
    if (!drawnAtOwnSize() && sizeToldRoom) saySize(null);
  });
  const ownPose = () => {
    const pose = { head: worldTransform(d.camera) };
    if (d.renderer.xr.isPresenting) {
      const left = gripOf("left");
      const right = gripOf("right");
      if (left) pose.left = worldTransform(left);
      if (right) pose.right = worldTransform(right);
    }
    return pose;
  };
  const stepApart = (self, other, pose) => {
    if (self < other || d.renderer.xr.isPresenting) return;
    d.camera.getWorldPosition(v);
    const dx = v.x - pose.head.position[0];
    const dz = v.z - pose.head.position[2];
    const dist = hypot5(dx, dz);
    if (dist >= TOO_CLOSE) return;
    const ux = dist > 0.01 ? dx / dist : 1;
    const uz = dist > 0.01 ? dz / dist : 0;
    d.rig.position.x += ux * (ARRIVAL_GAP - dist);
    d.rig.position.z += uz * (ARRIVAL_GAP - dist);
  };
  let joinVersion = 0;
  let joinGoing = false;
  const disconnect = () => {
    const previous = session;
    session = null;
    if (sendTimer) clearInterval(sendTimer);
    sendTimer = void 0;
    outbound.reset();
    quitting = true;
    try {
      previous?.leave();
    } finally {
      quitting = false;
    }
    roomSay.left();
    stopScreen();
    screens.clear();
    tuneTrack = null;
    tunes.clear();
    for (const key of [...avatars.keys()]) removeAvatar(key);
    pendingStreams.clear();
    changed();
  };
  const leave = () => {
    joinVersion++;
    joinGoing = false;
    arrived();
    disconnect();
  };
  const join = async (name, options = {}) => {
    const version = ++joinVersion;
    joinGoing = true;
    try {
      await joinAs(version, name, options);
    } finally {
      if (version === joinVersion) {
        joinGoing = false;
        if (!session) changed();
      }
    }
  };
  const joinAs = async (version, name, options) => {
    disconnect();
    if (version !== joinVersion) return;
    roomName = name;
    roomOpen = !!name && options.open === true;
    void listener.context.resume();
    if (listener.context.state !== "running") {
      const wake = () => {
        void listener.context.resume();
        for (const a of avatars.values()) void a.element?.play().catch(() => {
        });
        removeEventListener("pointerdown", wake, true);
        removeEventListener("keydown", wake, true);
      };
      addEventListener("pointerdown", wake, true);
      addEventListener("keydown", wake, true);
    }
    const look2 = typeof d.look === "function" ? d.look() : d.look;
    const identity = await byName(typeof d.identity === "function" ? d.identity() : d.identity);
    if (version !== joinVersion) return;
    const rules = rulesNow();
    const invitedOnly = rules.invited ?? null;
    if (invitedOnly && !identity) throw new Error("this world is by invitation. Sign in, then join.");
    if (rules.namedOnly && !identity) throw new Error("this world's rooms show only people who are signed in. Sign in, then join.");
    const whose = identity ? identityKey(identity) : "";
    if (identity && rules.blocked.includes(whose)) throw new Error("the owner of this world has asked you not to come in.");
    if (identity && invitedOnly && !invitedOnly.includes(whose)) throw new Error("this world is by invitation, and its owner hasn't invited you.");
    const asGuest = !!identity && identity.pass.tags.some((t) => t[0] === "nswp:guest" && t[1] === "1");
    if (asGuest && rules.takesGuests === false) throw new Error("this world doesn't take guests. Secure your account to come in.");
    const avatar = identity ? await (typeof d.avatar === "function" ? d.avatar() : d.avatar !== void 0 ? d.avatar : drawsModels() ? ownLookNote() : null) : null;
    if (version !== joinVersion) return;
    if (identity?.device) void devicesOut().ask(whose);
    const s = await prepareRoom({ devicesOut: devicesOut(), ...name ? { name } : {}, ...roomOpen ? { open: true } : {}, ...look2 ? { look: look2 } : {}, ...identity ? { identity } : {}, ...avatar ? { avatar } : {}, blocked: blockedKeys(), ownerBlocked: rules.blocked, namedOnly: rules.namedOnly, invited: invitedOnly, ...rules.takesGuests === false ? { takesGuests: false } : {} });
    if (version !== joinVersion) {
      s.leave();
      return;
    }
    s.start();
    session = s;
    roomSay.attach(s);
    if (!offsetApplied) {
      offsetApplied = true;
      const at2 = d.arrival?.() ?? null;
      if (at2 && at2.places.length) {
        arriving = { until: clock + ARRIVING_SECONDS, still: watchArrival({ rig: d.rig, camera: d.camera, controllers: d.controllers, presenting: () => d.renderer.xr.isPresenting }), met: /* @__PURE__ */ new Set(), from: d.camera.getWorldPosition(new THREE23.Vector3()), places: at2.places, ...at2.jump ? { jump: at2.jump } : {}, ...at2.canStand ? { canStand: at2.canStand } : {}, ...at2.moving ? { moving: at2.moving } : {} };
      } else {
        const off = spawnOffset(s.self.pubkey);
        (at2?.jump ?? ((fn) => fn()))(() => {
          d.rig.position.x += off.x;
          d.rig.position.z += off.z;
        });
      }
    }
    s.on("status", changed);
    s.on("recording", (m, on2) => {
      const a = avatars.get(m.pubkey);
      if (a) showRecording(a, on2);
      changed();
    });
    s.on("holding", (m, item) => {
      void showHeld(avatars.get(m.pubkey), item);
      changed();
    });
    s.on("hand", (m) => {
      const a = avatars.get(m.pubkey);
      if (a?.held) {
        placeHeld(a);
        closeHandsOf(a);
      }
      changed();
    });
    if (mine) s.setHolding(told(mine));
    s.setHeldSide(heldSide);
    sayProofs();
    s.on("wearing", (m, worn) => {
      void showWorn(avatars.get(m.pubkey), worn.item ? worn : void 0);
      changed();
    });
    if (myHat) s.setWearing(told(myHat.item), myHat.tints);
    sayProofs();
    s.on("size", (m, size) => {
      const a = avatars.get(m.pubkey);
      if (a && isDocent(a.figure)) a.figure.setSize(size, { ease: performance.now() - (a.madeAt ?? 0) > SIZE_EASE_AFTER_MS });
      changed();
    });
    if (sizeSaid2()) s.setSize(sizeSaid2());
    s.on("hands", (m) => closeHandsOf(avatars.get(m.pubkey)));
    s.on("proofs", (m) => regatePaid(avatars.get(m.pubkey)));
    s.on("play", (m, said) => said.startsWith("tint:") ? heardTints(avatars.get(m.pubkey), said) : play?.heard(m.pubkey, said));
    sayTints();
    s.on("look", (m, look3) => {
      const a = avatars.get(m.pubkey);
      if (a) dress(a, look3);
      sinceModels = 1;
      changed();
    });
    s.on("identity", (m) => {
      const a = avatars.get(m.pubkey);
      if (a) {
        setLabelText(a.label, m.name);
        dress(a, m.look);
        showPicture(a);
        regatePaid(a);
      }
      changed();
    });
    s.on("member", (m) => {
      const a = makeAvatar(m);
      avatars.set(m.pubkey, a);
      const pending = pendingStreams.get(m.pubkey);
      if (pending) attachAudio(a, pending);
      changed();
    });
    goneFrom(s, {
      quitting: () => quitting,
      hidden: () => hiddenAll,
      tell: (pubkey, at2) => {
        for (const fn of [...goneFns]) {
          try {
            fn(pubkey, at2);
          } catch (err) {
            console.error("nswp-sdk onGone listener failed", err);
          }
        }
      }
    });
    s.on("leave", (m) => {
      screens.delete(m.pubkey);
      tunes.delete(m.pubkey);
      removeAvatar(m.pubkey);
      pendingStreams.delete(m.pubkey);
      changed();
    });
    s.on("said", (m, line) => {
      const a = avatars.get(m.pubkey);
      if (a) showBubble(a, line.text, bubbleSeconds(line.text));
      if (a) faceFromChat(a, line.text);
    });
    s.on("face", (m) => {
      const a = avatars.get(m.pubkey);
      if (a) paintFace(a);
    });
    s.on("pose", (m, pose) => {
      const a = avatars.get(m.pubkey);
      if (!a) return;
      if (!a.target && !d.arrival) stepApart(s.self.pubkey, m.pubkey, pose);
      a.target = pose;
    });
    s.on("video", (m, stream) => {
      screens.set(m.pubkey, stream);
    });
    s.on("screen", () => changed());
    s.on("music", (m, stream) => {
      tunes.set(m.pubkey, stream);
    });
    s.on("tune", () => changed());
    s.on("audio", (m, stream) => {
      pendingStreams.set(m.pubkey, stream);
      const a = avatars.get(m.pubkey);
      if (a) attachAudio(a, stream);
    });
    const mic = roomMic.track();
    if (mic) await s.setMicrophone(mic);
    if (version !== joinVersion) return;
    sendTimer = setInterval(() => {
      if (session !== s) return;
      const pose = outbound.next(inTransit, ownPose);
      if (pose) s.sendPose(pose);
    }, SEND_EVERY_MS);
    changed();
  };
  const tp = new THREE23.Vector3();
  const tq = new THREE23.Quaternion();
  const euler = new THREE23.Euler();
  const apply = (o, t, k) => {
    o.position.lerp(tp.set(...t.position), k);
    o.quaternion.slerp(tq.set(...t.quaternion), k);
  };
  return {
    get session() {
      return session;
    },
    get joining() {
      return joinGoing && !session;
    },
    get presenting() {
      return d.renderer.xr.isPresenting;
    },
    get roomName() {
      return roomName;
    },
    get roomPrivate() {
      return !!roomName && !roomOpen;
    },
    get micOn() {
      return !!roomMic.track();
    },
    get screenOn() {
      return !!screenTrack;
    },
    get screenViewers() {
      return session?.screenViewers ?? 0;
    },
    async shareScreen(track) {
      if (!session) {
        track?.stop();
        return;
      }
      stopScreen();
      screenTrack = track;
      if (track) {
        track.contentHint = "detail";
        track.onended = () => {
          if (screenTrack !== track) return;
          screenTrack = null;
          void session?.setScreen(null);
          changed();
        };
      }
      await session.setScreen(track);
      changed();
    },
    watch(pubkey, on2) {
      session?.watch(pubkey, on2);
      changed();
    },
    isWatching(pubkey) {
      return !!session?.isWatching(pubkey);
    },
    screenOf(pubkey) {
      return screens.get(pubkey) ?? null;
    },
    join,
    leave,
    speaking: roomMic,
    async setMicrophone(track) {
      if (!track) roomMic.track()?.stop();
      roomMic.take(track);
      await session?.setMicrophone(track);
      changed();
    },
    setRecording(on2) {
      session?.setRecording(on2);
    },
    get holding() {
      return mine;
    },
    get tints() {
      return mineTints;
    },
    setTints(tints) {
      const described = mine ? d.items?.known(mine) : null;
      if (!described) return;
      mineTints = cleanTints(described, tints);
      if (mineModel) applyTints(mineModel, described, mineTints);
      sayTints();
      changed();
    },
    setHolding(itemIn2, tints) {
      const turn3 = async () => {
        const item = itemCoordinate(itemIn2);
        const put = () => {
          mine = "";
          letGoOwn();
          if (mineModel) drawnOver(mineModel, false);
          mineModel?.removeFromParent();
          mineModel = null;
          inHand = -2;
          endSight();
          void play?.held(null, null);
          session?.setHolding("");
          sayProofs();
        };
        if (!item) {
          const had = !!mine;
          put();
          return { ok: true, said: had ? "Put away." : "You are holding nothing." };
        }
        if (!d.items) return { ok: false, said: "Nothing carried is drawn or works in this place." };
        const described = itemsRule() === "none" || !showsItems() ? null : await d.items.describe(item);
        const guest = session?.self.guestAccount === true || signerNamed() && worldSigner().guest === true;
        const may = mayHold(described, { rule: itemsRule(), lists: d.itemLists?.() ?? {}, scripts: !!d.itemScripts, asked: askedScript, guest, guestItems: rulesNow().guestItems !== false });
        if (!may.ok || !described) return may.ok ? { ok: false, said: "That item's description couldn't be found." } : may;
        mineTints = cleanTints(described, tints ?? {});
        const model = await d.items.model(described, mineTints);
        put();
        releaseOwn();
        mine = item;
        mineModel = model;
        mineSha = described.model.sha256;
        placeMine();
        session?.setHolding(told(item));
        sayProofs();
        sayTints();
        await play?.held(described, model);
        return { ok: true, said: isTryingItem(item) ? `You are trying ${described.title}. It isn't published: only you see it, on this machine.` : `You are holding ${described.title}. People here can see it.` };
      };
      const result = holdTurn.then(turn3, turn3);
      holdTurn = result.then(() => changed(), () => changed());
      return result;
    },
    get wearing() {
      return myHat?.item ?? "";
    },
    setWearing(itemIn2, tints) {
      const turn3 = async () => {
        const item = itemCoordinate(itemIn2);
        if (!item) {
          const had = myHat;
          myHat = null;
          session?.setWearing("");
          sayProofs();
          return { ok: true, said: had ? `${had.title} is off.` : "You are wearing nothing on your head." };
        }
        if (!d.items) return { ok: false, said: "Nothing carried is drawn or worn in this place." };
        const described = itemsRule() === "none" || !showsItems() ? null : await d.items.describe(item);
        const guest = session?.self.guestAccount === true || signerNamed() && worldSigner().guest === true;
        const may = mayWear(described, { rule: itemsRule(), lists: d.itemLists?.() ?? {}, guest, guestItems: rulesNow().guestItems !== false });
        if (!may.ok || !described) return may.ok ? { ok: false, said: "That item's description couldn't be found." } : may;
        const chosen = cleanTints(described, tints ?? {});
        if (myHat?.item === item) {
          myHat.tints = chosen;
          applyTints(myHat.model, described, chosen);
          session?.setWearing(told(item), chosen);
          return { ok: true, said: `${described.title}: its colours are changed.` };
        }
        const got = await d.items.worn(described, chosen);
        if (!got.ok) return got;
        myHat = { item, tints: chosen, model: got.model, clips: got.clips, idle: described.clips.idle ?? "idle", title: described.title };
        session?.setWearing(told(item), chosen);
        sayProofs();
        return { ok: true, said: wantsDocent() ? `You are wearing ${described.title}. People here see it on your head.` : `You are wearing ${described.title}. This place draws people without hats, so it shows in the next world that draws them.` };
      };
      const result = wearTurn.then(turn3, turn3);
      wearTurn = result.then(() => changed(), () => changed());
      return result;
    },
    retellPaid() {
      session?.setHolding(told(mine));
      if (myHat) session?.setWearing(told(myHat.item), myHat.tints);
      sayProofs();
    },
    get play() {
      return play;
    },
    get heldBob() {
      return [bob.x, bob.y];
    },
    heldDrawn() {
      if (!mineModel || hand() >= 0 || typeof innerWidth !== "number") return null;
      d.camera.updateMatrixWorld(true);
      mineModel.updateMatrixWorld(true);
      const described = mine ? d.items?.known(mine) ?? null : null;
      const size = heldSize(described?.size ?? [0.2, 0.3, 0.2]);
      const named = [
        ["sight", described?.aim?.at],
        ["muzzle", described?.muzzle],
        ["counter", described?.does?.use || described?.script ? [0, size.tall + 0.028, 0] : null]
      ];
      const p = new THREE23.Vector3();
      const parts = named.flatMap(([part, at2]) => {
        if (!at2 || at2.length !== 3) return [];
        p.set(at2[0], at2[1], at2[2]).applyMatrix4(mineModel.matrixWorld).project(d.camera);
        return [{ part, x: Math.round((p.x + 1) / 2 * innerWidth), y: Math.round((1 - p.y) / 2 * innerHeight) }];
      });
      return { model: mineSha, parts };
    },
    heldOnView() {
      if (!mineModel || hand() >= 0 || typeof innerWidth !== "number") return null;
      d.camera.updateMatrixWorld(true);
      mineModel.updateMatrixWorld(true);
      const xs = [];
      const ys = [];
      const p = new THREE23.Vector3();
      mineModel.traverse((o) => {
        const mesh = o;
        const at2 = mesh.isMesh && mesh.visible ? mesh.geometry?.getAttribute("position") : void 0;
        if (!at2) return;
        const every = Math.max(1, Math.floor(at2.count / 2e3));
        for (let i = 0; i < at2.count; i += every) {
          p.fromBufferAttribute(at2, i).applyMatrix4(mesh.matrixWorld).project(d.camera);
          xs.push((p.x + 1) / 2 * innerWidth);
          ys.push((1 - p.y) / 2 * innerHeight);
        }
      });
      if (!xs.length) return null;
      const x = Math.min(...xs);
      const y = Math.min(...ys);
      return { x: Math.round(x), y: Math.round(y), w: Math.round(Math.max(...xs) - x), h: Math.round(Math.max(...ys) - y) };
    },
    get holdingHand() {
      return mine || own2 ? hand() : -1;
    },
    get heldSide() {
      return heldSide;
    },
    swapHands() {
      swapTo(heldSide === "right" ? "left" : "right");
    },
    holdOwn(thing, how, does = {}) {
      if (mine) void this.setHolding("");
      releaseOwn();
      const mineNow = { thing, how, does };
      own2 = mineNow;
      inHand = -2;
      session?.setHeldSide(heldSide);
      placeMine();
      changed();
      return {
        get side() {
          return heldSide;
        },
        release() {
          if (own2 === mineNow) releaseOwn();
        }
      };
    },
    get holdsAnything() {
      return !!mine || !!own2;
    },
    get heldDoes() {
      return heldDoes();
    },
    pressSecond() {
      if (own2) return void own2.does.onSecond?.();
      if (mine) play?.second();
    },
    get heldTag() {
      return heldTag.shown;
    },
    get ownHeld() {
      const described = mine ? d.items?.known(mine) : null;
      const i = hand();
      if (!ownHeld || !mineModel || !described || i < 0) return null;
      const r = (n) => Math.round(n * 1e3) / 1e3;
      const how = howHeld(described);
      const handed = [...d.renderer.xr.getSession()?.inputSources ?? []][i]?.handedness;
      const handGrip = handed === "left" ? mirroredGrip(how.grips[0]) : how.grips[0];
      mineModel.updateWorldMatrix(true, false);
      const controller = ownHeld.model?.group.children[0] ?? null;
      const gripOff = mineModel.localToWorld(new THREE23.Vector3(...handGrip.at)).distanceTo(ownHeld.palm.getWorldPosition(new THREE23.Vector3()));
      const turn3 = mineModel.getWorldQuaternion(new THREE23.Quaternion());
      const front = new THREE23.Vector3(0, 0, -1).applyQuaternion(turn3);
      const heldUp = new THREE23.Vector3(0, 1, 0).applyQuaternion(turn3);
      const rayTurn = d.controllers[i].getWorldQuaternion(new THREE23.Quaternion());
      const ray = new THREE23.Vector3(0, 0, -1).applyQuaternion(rayTurn);
      const side = handed === "left" || handed === "right" ? handed : null;
      const gripSpace = side ? gripOf(side) : null;
      const inGrip = gripSpace ? gripSpace.worldToLocal(mineModel.localToWorld(new THREE23.Vector3(...handGrip.at))).multiplyScalar(1e3).toArray().map((n) => Math.round(n * 10) / 10) : null;
      const across = (v2) => v2.clone().sub(ray.clone().multiplyScalar(v2.dot(ray))).normalize();
      const roll = Math.round(across(heldUp).angleTo(across(new THREE23.Vector3(0, 1, 0).applyQuaternion(rayTurn))) * 1800 / Math.PI) / 10;
      const otherModel = side ? heldModelOn(gripOf(side === "left" ? "right" : "left")) : null;
      return { side, otherHand: otherModel?.holding ?? null, otherControllerShown: otherModel ? !!otherModel.group.children[0]?.visible : null, item: mine, palm: ownHeld.palm.name, gripOff: r(gripOff), offRay: Math.round(front.angleTo(ray) * 1800 / Math.PI) / 10, tilt: Math.round(heldUp.angleTo(new THREE23.Vector3(0, 1, 0)) * 1800 / Math.PI) / 10, inGrip, roll, hand: ownHeld.model?.holding ?? null, controllerShown: ownHeld.model ? !!controller?.visible : null };
    },
    setSighting(on2) {
      sightWant = on2 && !!mine && !d.renderer.xr.isPresenting;
    },
    get sighting() {
      return sightK > 0.5;
    },
    muteItems(pubkey, on2) {
      if (on2) itemMutes.add(pubkey);
      else itemMutes.delete(pubkey);
      changed();
    },
    isItemsMuted(pubkey) {
      return itemMutes.has(pubkey);
    },
    get itemsRule() {
      return itemsRule();
    },
    selfDocent() {
      if (!wantsDocent() || docentFileNow() === null) return null;
      const me = session?.self;
      const pictures = d.pictures !== false;
      const hat = myHat;
      return {
        ...pictures && me?.picture ? { picture: me.picture } : {},
        ...pictures && me?.banner ? { banner: me.banner } : {},
        ...me?.face ? { face: me.face } : {},
        // Their hat, as the others see it: a copy for the picture, its own clip at rest.
        ...hat ? { wearing: hat.item, hat: () => hat.model.clone(true) } : {},
        // Their size, as the others see it.
        ...sizeToldRoom ? { size: sizeToldRoom } : {}
      };
    },
    get sizeRead() {
      return sizeReader?.size ?? null;
    },
    selfLook() {
      if (session) return session.self.look;
      const mine2 = typeof d.look === "function" ? d.look() : d.look;
      const read = mine2 ? decodeLook(mine2) : null;
      return read?.ok ? read.value.look : plainSeed ??= `plain-${Math.random().toString(36).slice(2, 12)}`;
    },
    personAt(raycaster) {
      badges.length = badgesMet.length = 0;
      for (const a of avatars.values()) if (a.picture && a.root.visible) badges.push(a.picture);
      if (!badges.length) return null;
      const hit = raycaster.intersectObjects(badges, false, badgesMet)[0];
      if (hit) noteHit(raycaster, hit);
      return hit ? String(hit.object.userData.person) : null;
    },
    whereIs(pubkey) {
      const a = avatars.get(pubkey);
      if (!a?.target) return null;
      d.camera.getWorldPosition(v);
      const to = new THREE23.Vector3().fromArray(a.target.head.position).sub(v);
      const distance = to.length();
      if (distance < 1e-3) return { distance: 0, pan: 0 };
      const right = new THREE23.Vector3(1, 0, 0).applyQuaternion(d.camera.getWorldQuaternion(q));
      const pan = THREE23.MathUtils.clamp(to.normalize().dot(right), -1, 1) * Math.min(1, distance / 1.5);
      return { distance: Math.round(distance * 100) / 100, pan: Math.round(pan * 100) / 100 };
    },
    say: (name, value, options) => roomSay.say(name, value, options),
    heard: (name, fn) => roomSay.heard(name, fn),
    onGone(fn) {
      goneFns.add(fn);
      return () => goneFns.delete(fn);
    },
    pressAt(raycaster) {
      const who = this.personAt(raycaster);
      if (who) onPerson(who);
      return who !== null;
    },
    onPerson(cb) {
      onPerson = cb;
    },
    pointOut(pubkey) {
      const a = avatars.get(pubkey);
      if (!a) return;
      if (!a.beam) {
        a.beam = glow(a.member.look.light);
        a.beam.scale.set(0.5, 3.2, 1);
        a.beam.position.set(0, 2.1, 0);
      }
      a.head.add(a.beam);
      a.beam.visible = true;
      a.beamUntil = performance.now() + 4e3;
    },
    people() {
      return [...avatars.values()].map((a) => a.member);
    },
    maskDoors(gates) {
      if (!gates.length || hiddenAll) return;
      for (const a of avatars.values()) if (a.placed && a.root.visible && touchesDoor(a.root, a.head.position, gates)) a.root.visible = false;
    },
    setTransit(held2) {
      inTransit = held2;
    },
    setHidden(hidden) {
      hiddenAll = hidden;
      if (hidden) for (const a of avatars.values()) a.root.visible = false;
    },
    setVolume(volume) {
      voiceVolume = Math.min(1, Math.max(0, volume));
      for (const a of avatars.values()) a.audio?.setVolume(mutedKeys.has(a.member.pubkey) ? 0 : voiceVolume);
    },
    get musicOn() {
      return !!tuneTrack;
    },
    get musicListeners() {
      return session?.musicListeners ?? 0;
    },
    async shareMusic(track) {
      if (!session) return;
      tuneTrack = track;
      await session.setMusic(track);
      changed();
    },
    setHearShared(on2, volume) {
      hearShared = on2;
      sharedVolume = Math.min(1, Math.max(0, volume));
      sinceChoosing = 1;
    },
    muteMusic(pubkey, on2) {
      if (on2) tuneMuted.add(pubkey);
      else tuneMuted.delete(pubkey);
      sinceChoosing = 1;
      changed();
    },
    isMusicMuted(pubkey) {
      return tuneMuted.has(pubkey);
    },
    mute(pubkey, on2) {
      if (on2) mutedKeys.add(pubkey);
      else mutedKeys.delete(pubkey);
      avatars.get(pubkey)?.audio?.setVolume(on2 ? 0 : voiceVolume);
      changed();
    },
    isMuted(pubkey) {
      return mutedKeys.has(pubkey);
    },
    showSimple(pubkey, on2) {
      if (on2) simpleKeys.add(pubkey);
      else simpleKeys.delete(pubkey);
      sinceModels = 1;
      changed();
    },
    isSimple(pubkey) {
      return simpleKeys.has(pubkey);
    },
    drawsModels: () => drawsModels(),
    lookFault(pubkey) {
      const a = avatars.get(pubkey);
      const m = a?.member.model;
      if (!a || !m || a.model) return null;
      const why = whyNot(a);
      return why === "elsewhere" || why === "not-own" || why === "missing" || why === "refused" ? lookModels.fault(m) : null;
    },
    lookInfo() {
      return [...avatars.values()].map((a) => {
        const m = a.member.model;
        const drawn5 = !!a.model;
        return { pubkey: a.member.pubkey, model: m?.sha256 ?? null, drawn: drawn5 ? "model" : "simple", why: drawn5 ? null : whyNot(a), height: drawn5 ? a.model?.userData.lookHeight ?? null : null };
      });
    },
    block(pubkey) {
      const gone = session?.block(pubkey);
      if (!gone) return null;
      mutedKeys.delete(pubkey);
      if (gone.identity) {
        keptBlocks = withBlocked(keptBlocks, { key: gone.identity, name: gone.name });
        storeBlocked(keptBlocks);
        reported.add(gone.identity);
      } else blockedNow.set(gone.session, gone.name);
      changed();
      return gone.name;
    },
    unblock(key) {
      reported.delete(key);
      if (!fromClient.has(key)) session?.unblock(key);
      if (blockedNow.delete(key)) return changed();
      keptBlocks = withoutBlocked(keptBlocks, key);
      storeBlocked(keptBlocks);
      changed();
    },
    rulesChanged() {
      takeRules();
    },
    blocked() {
      return [...keptBlocks.map((b) => ({ key: b.key, name: b.name, kept: true })), ...[...blockedNow].map(([key, name]) => ({ key, name, kept: false }))];
    },
    blockAlso(keys) {
      for (const k of keys) if (/^[0-9a-f]{64}$/.test(k)) fromClient.add(k);
    },
    get blockedElsewhere() {
      return [...fromClient].filter((k) => !keptBlocks.some((b) => b.key === k)).length;
    },
    newlyBlocked() {
      return [...reported];
    },
    testTone() {
      const ctx = listener.context;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      gain.gain.value = 0.2;
      const dest = ctx.createMediaStreamDestination();
      osc.connect(gain).connect(dest);
      osc.start();
      return dest.stream.getAudioTracks()[0];
    },
    update(dt) {
      clock += dt;
      tendArrival();
      tendMusic(dt);
      if (d.renderer.xr.isPresenting) tendSwap();
      placeMine(dt);
      if (d.renderer.xr.isPresenting) {
        ownGrips.tend();
        tendHeldTag(dt);
        const open = { trigger: 0, squeeze: 0 };
        session?.setHands({ left: ownGrips.closed("left") ?? open, right: ownGrips.closed("right") ?? open });
      } else {
        session?.setHands(null);
        tendHeldTag(dt);
      }
      tendSize(dt);
      const k = 1 - Math.exp(-dt * 14);
      d.camera.getWorldPosition(v);
      const fadeIn = avatars.size > 0 && d.theme?.().motion !== false;
      const docents = [];
      const walkers = [];
      for (const a of avatars.values()) {
        if (!a.target) continue;
        const snap = a.placed ? k : 1;
        apply(a.head, a.target.head, snap);
        if (d.floor && (a.model || isDocent(a.figure)) && !a.target.left && !a.target.right && !a.member.size && (d.seatAt?.(a.head.position.x, a.head.position.z) ?? null) === null)
          a.head.position.y = Math.max(a.head.position.y, d.floor() + STANDING_EYES);
        a.placed = true;
        const fade = arrivalOpacity(a, clock, hiddenAll, fadeIn);
        const near2 = fade * THREE23.MathUtils.clamp((a.head.position.distanceTo(v) - FADE_END) / (FADE_START - FADE_END), 0, 1);
        for (const m of a.materials) m.material.opacity = m.opacity * near2;
        a.near = near2;
        a.materials[0].material.tick?.(performance.now() / 1e3);
        if (a.beam?.visible && performance.now() > (a.beamUntil ?? 0)) a.beam.visible = false;
        if (a.bubble) {
          const t = performance.now();
          if (t > (a.bubbleUntil ?? 0)) dropBubble(a);
          else {
            a.bubble.material.opacity = near2 * Math.min(1, (t - (a.bubbleFrom ?? t)) / 160, ((a.bubbleUntil ?? t) - t) / 600);
            a.bubble.position.y = (a.picture ? 0.78 : 0.5) + (a.lift ?? 0);
          }
        }
        a.root.visible = !hiddenAll;
        const was = a.stepWas;
        const moved = was ? hypot5(a.head.position.x - was.x, a.head.position.z - was.z) : 0;
        if (was) {
          was.x = a.head.position.x;
          was.z = a.head.position.z;
        } else a.stepWas = { x: a.head.position.x, z: a.head.position.z };
        if (!was || dt <= 0 || a.member.size?.sitting || moved > STRIDE * 1.5 || moved / dt < OTHERS_STEPS.pace) {
          a.walkingFor = 0;
          a.walked = 0;
        } else {
          a.walkingFor = (a.walkingFor ?? 0) + dt;
          a.walked = (a.walked ?? 0) + moved;
          if (a.walkingFor >= OTHERS_STEPS.settle && a.root.visible) walkers.push({ a, far: a.head.position.distanceTo(v) });
        }
        euler.setFromQuaternion(a.head.quaternion, "YXZ");
        a.torso.position.set(a.head.position.x, a.head.position.y - 0.45, a.head.position.z);
        a.torso.rotation.set(0, euler.y, 0);
        if (a.model) {
          a.model.position.set(a.head.position.x, a.head.position.y - STANDING_EYES, a.head.position.z);
          a.model.rotation.set(0, euler.y, 0);
          a.model.visible = near2 > 0.5;
        }
        const hands = [a.target.left, a.target.right];
        hands.forEach((t, i) => {
          const mesh = a.hands[i];
          if (t) {
            apply(mesh, t, mesh.visible ? k : 1);
            mesh.visible = true;
          } else mesh.visible = false;
        });
        if (isDocent(a.figure) && !a.model && a.root.visible) {
          const size = a.member.size;
          if (size && !size.sitting) a.stoodOn = a.head.position.y - size.eye;
          const onSeat = size?.sitting ? d.seatAt?.(a.head.position.x, a.head.position.z) ?? null : null;
          a.figure.setSeat(onSeat);
          a.figure.setFloor(size?.sitting ? onSeat !== null ? d.rig.getWorldPosition(new THREE23.Vector3()).y : a.stoodOn ?? d.rig.getWorldPosition(new THREE23.Vector3()).y : null);
          docents.push({ a, far: a.head.position.distanceTo(v) });
        }
      }
      if (walkers.length && d.sounds?.stepFrom) {
        const heard = new Set(stepsHeard(walkers.map((w) => w.far)).map((i) => walkers[i].a));
        d.camera.getWorldQuaternion(stepTurn);
        stepRight.set(1, 0, 0).applyQuaternion(stepTurn).setY(0).normalize();
        for (const w of walkers) {
          if ((w.a.walked ?? 0) < STRIDE) continue;
          w.a.walked = 0;
          if (!heard.has(w.a) || mutedKeys.has(w.a.member.pubkey)) continue;
          stepToward.subVectors(w.a.head.position, v).setY(0);
          const pan = stepToward.lengthSq() > 1e-6 ? stepToward.normalize().dot(stepRight) : 0;
          d.sounds.stepFrom({ distance: w.far, pan });
        }
      }
      const plan = docentPlan(docents.map((x) => x.far));
      docents.forEach(({ a }, i) => isDocent(a.figure) && a.figure.step(dt, plan[i].level, plan[i].moves, plan[i].onScreen));
      tendModels(dt);
      play?.update(dt);
    },
    drawn() {
      return [...avatars.values()].filter((a) => a.target && a.placed && a.root.visible).map((a) => ({
        pubkey: a.member.pubkey,
        name: a.member.name,
        opacity: a.near ?? 1,
        figure: a.figure,
        label: a.label,
        picture: a.picture ?? null,
        bubble: a.bubble ?? null,
        light: a.light?.visible ? a.light : null,
        beam: a.beam?.visible ? a.beam : null,
        holding: a.heldItem ?? "",
        tints: a.tints ?? {},
        held: a.held ?? null,
        wearing: a.worn ? a.wornSaid?.item ?? "" : "",
        wornTints: a.wornSaid?.tints ?? {},
        worn: a.worn?.model ?? null
      }));
    },
    heads() {
      return [...avatars.values()].filter((a) => a.root.visible).map((a) => [a.head.position.x, a.head.position.z]);
    },
    roomHeads() {
      const at2 = new THREE23.Vector3();
      const turn3 = new THREE23.Quaternion();
      return [...avatars.values()].filter((a) => a.root.visible).map((a) => {
        a.head.getWorldPosition(at2);
        a.head.getWorldQuaternion(turn3);
        return {
          id: roomId(a.member.pubkey),
          at: [at2.x, at2.y, at2.z],
          yaw: headYaw(turn3),
          headset: inHeadset(a.target)
        };
      });
    },
    setSeated(seated) {
      if (seatedHere === seated) return;
      seatedHere = seated;
      session?.setSize(sizeSaid2());
    },
    info() {
      const buf = new Float32Array(512);
      return [...avatars.values()].map((a) => {
        let level2 = 0;
        if (a.analyser) {
          a.analyser.getFloatTimeDomainData(buf);
          level2 = Math.sqrt(buf.reduce((s, x) => s + x * x, 0) / buf.length);
        }
        return {
          pubkey: a.member.pubkey,
          name: a.member.name,
          visible: a.root.visible,
          opacity: Math.round((a.materials[0]?.material.opacity ?? 1) * 100) / 100,
          head: a.target?.head.position.map((n) => Math.round(n * 100) / 100) ?? null,
          // What they say they hold, and whether anything is drawn for it: for tests.
          holding: a.heldItem || null,
          heldDrawn: !!a.held,
          // The hand they said they hold it in.
          heldSide: a.member.heldSide ?? "right",
          // What they say they wear, and whether a hat is drawn on their head: for tests.
          wearing: a.wornSaid?.item || null,
          hatDrawn: !!a.worn && isDocent(a.figure) && a.figure.worn === a.worn.model && a.worn.model.visible,
          // How many proofs they showed beside paid things, and whether what they wear may be drawn on them: for tests.
          proofs: a.member.proofs?.length ?? 0,
          wornShown: a.wornSaid?.item && paidThings ? { paid: paidThings.paid(a.wornSaid.item), shows: paidThings.shows(a.member, a.wornSaid.item) } : null,
          // The size they said, and the size their Docent is drawn at now (eased toward it): for tests.
          size: a.member.size ?? null,
          drawnSize: isDocent(a.figure) ? a.figure.size : null,
          // Seated on one of this world's seats (its top's height), and whether their Docent shows a small seat of its own.
          onSeat: a.member.size?.sitting ? d.seatAt?.(a.head.position.x, a.head.position.z) ?? null : null,
          ownSeat: isDocent(a.figure) ? a.figure.seatUnder.visible : null,
          // How closed they said their hands are, and what their Docent's hands are doing about it: for tests.
          handsClosed: a.member.hands ?? null,
          closing: isDocent(a.figure) ? a.figure.closing : null,
          wearTints: a.wornSaid?.tints ?? null,
          // The colours its tinted parts are drawn in, by slot.
          hatColours: a.worn ? hatColours(a.worn.model) : null,
          tints: a.tints ?? null,
          hands: [!!a.target?.left, !!a.target?.right],
          audioLevel: Math.round(level2 * 1e3) / 1e3,
          saying: a.bubbleText ?? "",
          muted: mutedKeys.has(a.member.pubkey),
          music: !!a.member.music,
          hearing: !!a.tune,
          musicVolume: Math.round((a.tuneVolume ?? 0) * 1e3) / 1e3,
          musicLevel: Math.round(rms(a.tuneMeter, levelBuf) * 1e3) / 1e3,
          look: a.member.look,
          figure: isDocent(a.figure) ? "docent" : a.figure.group.name === "stand-in" ? "stand-in" : "simple",
          steps: isDocent(a.figure) ? a.figure.steps : 0,
          stance: isDocent(a.figure) ? docentStance(a.figure) : null,
          screens: isDocent(a.figure) ? a.figure.showing : null,
          faceEmoji: a.faceShown ?? "",
          chestShows: a.chestShown ?? "",
          guest: a.member.guest,
          identity: a.member.identity ?? null
        };
      });
    }
  };
}

// packages/sdk/src/room-controls.ts
import { VISITOR_DEFAULTS } from "@nswp/core";
import * as THREE24 from "three";
import { emojiOnly as emojiOnly2, cleanLightningAddress, DEFAULT_RELAYS as DEFAULT_RELAYS3, guestName, DELETION_KIND, encodeNpub, shortNpub as shortNpub3, verifyEvent as verifyEvent2 } from "@nswp/core";

// packages/sdk/src/messages.ts
import { DEFAULT_RELAYS as DEFAULT_RELAYS2, isCommentMessage, isHex64, looksLikeWrap, MESSAGE_RELAYS_KIND, publishEvent, queryRelays as queryRelays2, readMessageRelays, readRelayList, RELAY_LIST_KIND, WRAP_KIND, wrapSeal, writtenWith } from "@nswp/core";
var MOST = 300;
var FRESH_MS = 45e3;
function createMessages(opts) {
  const { hand } = opts;
  const now = opts.now ?? (() => Date.now());
  const auth = hand.auth ? (relay, challenge) => hand.auth(relay, challenge) : void 0;
  const query = opts.query ?? (auth ? (relays, filter, timeoutMs, o = {}) => queryRelays2(relays, filter, timeoutMs, { ...o, auth }) : queryRelays2);
  const publish = opts.publish ?? (auth ? (relays, event, timeoutMs, o = {}) => publishEvent(relays, event, timeoutMs, { ...o, auth }) : publishEvent);
  const usual = () => opts.relays ?? DEFAULT_RELAYS2;
  const store = (() => {
    if (opts.storage !== void 0) return opts.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  })();
  const watchers = /* @__PURE__ */ new Set();
  const newcomers = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of watchers) fn();
  };
  let who = null;
  let state = "off";
  let inbox = [];
  let own2 = { read: [], write: [] };
  let monitors = { open: [], closed: [] };
  const read = /* @__PURE__ */ new Map();
  const tried = /* @__PURE__ */ new Set();
  let looked = 0;
  let looking2 = null;
  let first = true;
  const seenKey = (me) => `nswp:messages:seen:${me}`;
  let marks = null;
  const seenAt = () => {
    if (marks) return marks;
    marks = {};
    try {
      const kept2 = JSON.parse(who && store?.getItem(seenKey(who)) || "{}");
      if (kept2 && typeof kept2 === "object" && !Array.isArray(kept2)) {
        for (const [k, v] of Object.entries(kept2)) if (isHex64(k) && typeof v === "number") marks[k] = v;
      }
    } catch {
    }
    return marks;
  };
  const reset = (me) => {
    who = me;
    state = me && hand.ready() ? "looking" : "off";
    inbox = [];
    own2 = { read: [], write: [] };
    read.clear();
    tried.clear();
    marks = null;
    looked = 0;
    first = true;
  };
  const threads = () => {
    const by = /* @__PURE__ */ new Map();
    if (!who) return by;
    for (const m of read.values()) {
      const peer = writtenWith(m, who);
      if (!peer) continue;
      by.set(peer, [...by.get(peer) ?? [], m]);
    }
    for (const list of by.values()) list.sort((a, b) => a.at - b.at || (a.id < b.id ? -1 : 1));
    return by;
  };
  const unreadIn = (peer, list) => list.filter((m) => m.from === peer && m.at > (seenAt()[peer] ?? 0)).length;
  const knownTo = (peer, list) => !!opts.known?.(peer) || list.some((m) => m.from === who);
  const look2 = async (me) => {
    let lists = [];
    const ownOf = (from) => {
      const relayList = readRelayList(lists, me);
      own2 = { read: relayList?.read ?? [], write: relayList?.write ?? from };
    };
    let listed2 = false;
    const [, inboxNote] = await Promise.all([
      // Their list as soon as a relay has given it, and a newer one from a slower relay when it comes.
      askSoon({ kinds: [RELAY_LIST_KIND], authors: [me], limit: 4 }, { own: [], usual: usual(), query, timeoutMs: 3500, now }, (got2) => {
        lists = got2?.events ?? [];
        if (listed2 && hand.pubkey() === me) ownOf(own2.write);
      }),
      askOwn({ kinds: [MESSAGE_RELAYS_KIND], authors: [me], limit: 4 }, me, { usual: usual(), mine: { kept: null }, query, publish, timeoutMs: 3500, now }).catch(() => null)
    ]);
    if (hand.pubkey() !== me) return;
    const answered = inboxNote?.state === "none" || inboxNote?.state === "found";
    ownOf(inboxNote?.own ?? []);
    listed2 = true;
    const found = readMessageRelays(inboxNote?.events ?? [], me);
    if (found.length) inbox = found;
    if (!inbox.length) {
      if (answered && relayBackup()) monitors = await foundRelays({ query, now }).catch(() => monitors);
      if (hand.pubkey() !== me) return;
      state = answered ? "no-inbox" : "unreachable";
      looked = now();
      return changed();
    }
    const got = await query(inbox, { kinds: [WRAP_KIND], "#p": [me], limit: MOST }, 5e3).catch(() => null);
    if (hand.pubkey() !== me) return;
    if (got) learnFrom(got.relays, now());
    const wraps = (got?.events ?? []).filter((e) => !tried.has(e.id) && looksLikeWrap(e, me)).slice(0, MOST);
    for (const wrap2 of wraps) {
      tried.add(wrap2.id);
      const message = await hand.open(wrap2).catch(() => null);
      if (hand.pubkey() !== me) return;
      if (!message || read.has(message.id) || isCommentMessage(message)) continue;
      read.set(message.id, message);
      if (!first && message.from !== me) for (const fn of newcomers) fn(message);
    }
    first = false;
    state = got && Object.values(got.relays).some((said) => said === "eose") ? "ready" : read.size ? "ready" : "unreachable";
    looked = now();
    changed();
  };
  const load = async (fresh = false) => {
    const me = hand.ready() ? hand.pubkey() : null;
    if (me !== who || !me && state !== "off") {
      reset(me);
      changed();
    }
    if (!me) return;
    if (!fresh && looked && now() - looked < FRESH_MS) return;
    looking2 ??= look2(me).finally(() => {
      looking2 = null;
    });
    await looking2;
  };
  const offered = () => {
    const first2 = (own2.read.length ? own2.read : usual()).filter((r) => !monitors.closed.includes(r));
    const rest = monitors.open.filter((r) => !first2.includes(r));
    const out = [...first2, ...rest].slice(0, 3);
    return out.length ? out : (own2.read.length ? own2.read : usual()).slice(0, 3);
  };
  return {
    state: () => hand.ready() && hand.pubkey() === who && who ? state : "off",
    inbox: () => [...inbox],
    offered,
    load,
    async setUp() {
      const me = hand.pubkey();
      if (!me || !hand.ready()) return { ok: false, said: "Sign in first." };
      const relays = offered();
      const signed = await hand.reach(relays).catch(() => null);
      if (!signed) return { ok: false, said: refusedWords("It couldn't be signed. Nothing was changed.") };
      const sent2 = await sendWell(signed, { own: own2.write, usual: usual(), publish, query, now }).catch(() => null);
      if (!sent2 || sent2.took === 0) return { ok: false, said: "No relay took it. Try again in a moment." };
      inbox = relays;
      state = "ready";
      changed();
      void load(true);
      return { ok: true, said: `Private messages now reach you at ${relays.map((r) => r.replace(/^wss:\/\//, "")).join(", ")}.` };
    },
    conversations() {
      const out = [];
      for (const [peer, list] of threads()) out.push({ with: peer, last: list[list.length - 1], unread: unreadIn(peer, list), known: knownTo(peer, list) });
      return out.sort((a, b) => b.last.at - a.last.at);
    },
    thread: (peer) => threads().get(peer) ?? [],
    async send(to, text, name = "") {
      const me = hand.pubkey();
      const them = name || "them";
      if (!me || !hand.ready()) return { ok: false, said: "Sign in to write to people." };
      if (!isHex64(to) || to === me) return { ok: false, said: "That isn't someone who can be written to." };
      if (!inbox.length) return { ok: false, said: "Say where your own messages reach you first: without that you couldn't read back what you sent, or be answered." };
      const asked = await askWell({ kinds: [MESSAGE_RELAYS_KIND], authors: [to], limit: 4 }, { own: inbox, usual: usual(), query, timeoutMs: 3500, now }).catch(() => null);
      const theirs = readMessageRelays(asked?.events ?? [], to);
      if (!theirs.length) {
        const answered = !!asked && Object.values(asked.relays).some((said) => said === "eose");
        return { ok: false, said: answered ? `${name || "They"} ${name ? "hasn't" : "haven't"} said where private messages reach them, so one can't be sent. Nothing was sent.` : "No relay could be reached. Nothing was sent." };
      }
      const sealed = await hand.seal(to, text).catch(() => null);
      if (!sealed) return { ok: false, said: refusedWords("It couldn't be signed. Nothing was sent.") };
      const t = now() / 1e3;
      const forThem = wrapSeal(sealed.seals[0], to, { now: t });
      const forMe = wrapSeal(sealed.seals[1], me, { now: t });
      if (!forThem || !forMe) return { ok: false, said: "It couldn't be wrapped. Nothing was sent." };
      const sent2 = await publish(theirs, forThem).catch(() => null);
      if (sent2) learnFrom(sent2.relays, now());
      if (!sent2 || !Object.values(sent2.relays).some((said) => said === "ok")) return { ok: false, said: `None of the relays ${them === "them" ? "they use" : `${them} uses`} for messages took it. It wasn't sent.` };
      tried.add(forMe.id);
      void publish(inbox, forMe).then((kept2) => learnFrom(kept2.relays, now())).catch(() => void 0);
      const m = sealed.message;
      read.set(m.id, { id: m.id, from: me, to: [to], text: m.content, at: m.created_at });
      changed();
      return { ok: true, said: "" };
    },
    seen(peer) {
      if (!who) return;
      const newest = (threads().get(peer) ?? []).reduce((at2, m) => Math.max(at2, m.at), 0);
      if (!newest || (seenAt()[peer] ?? 0) >= newest) return;
      seenAt()[peer] = newest;
      try {
        store?.setItem(seenKey(who), JSON.stringify(seenAt()));
      } catch {
      }
      changed();
    },
    unread() {
      let n = 0;
      for (const [peer, list] of threads()) if (knownTo(peer, list)) n += unreadIn(peer, list);
      return n;
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    },
    onNew(fn) {
      newcomers.add(fn);
      return () => void newcomers.delete(fn);
    }
  };
}

// packages/sdk/src/messaging.ts
import { shortNpub as shortNpub2 } from "@nswp/core";
function addMessagingControls(controls, opts) {
  const { hand, profiles } = opts;
  const m = hand.messages;
  let shown2 = [];
  let withWhom = null;
  let requests = false;
  let wasMe = null;
  let fetching = false;
  const nameOf = (pubkey) => profiles.get(pubkey)?.name || shortNpub2(pubkey);
  const say = (text) => controls.say(text);
  const open = (pubkey) => {
    withWhom = pubkey;
    void profiles.fetch([pubkey], { fresh: true });
    controls.letters.attach({
      with: () => nameOf(pubkey),
      key: `${hand.pubkey() ?? ""} ${pubkey}`,
      lines: () => m.thread(pubkey).map((x) => ({ key: x.id, mine: x.from !== pubkey, who: nameOf(x.from), text: x.text, at: x.at })),
      send: (text) => m.send(pubkey, text, profiles.get(pubkey)?.name ?? ""),
      seen: () => m.seen(pubkey)
    });
    controls.signal("open:letters");
    refresh();
  };
  const write = (pubkey) => {
    const me = hand.pubkey();
    if (!me || guestHere(controls)) return signInFirst(controls, "Sign in to write to people.", { more: "messages", then: (asked) => asked && !hand.allowed() ? "This place may not send or read your private messages. Write asks you again." : write(pubkey) });
    if (pubkey === me) return;
    const go = () => void m.load().then(() => open(pubkey));
    if (hand.allowed()) return go();
    say(hand.ask(go));
  };
  const refresh = () => {
    for (const id of shown2) controls.remove(id);
    shown2 = [];
    const me = hand.pubkey();
    if (me !== wasMe) {
      wasMe = me;
      withWhom = null;
      requests = false;
      controls.letters.detach();
    }
    const allowed = !!me && hand.allowed();
    if (allowed && m.state() === "off" && !fetching) {
      fetching = true;
      void m.load().finally(() => {
        fetching = false;
      });
    }
    const state = allowed ? m.state() === "off" ? "looking" : m.state() : "off";
    const all2 = allowed ? m.conversations() : [];
    const known = all2.filter((c) => c.known);
    const asking = all2.filter((c) => !c.known);
    const add = (...actions) => {
      for (const a of actions) shown2.push(a.id);
      controls.add(...actions.map((a) => ({ section: "messages", ...a })));
    };
    controls.addSection({
      id: "messages",
      label: "Messages",
      icon: "chat",
      note: () => !me ? "Sign in to read and send private messages." : guestHere(controls) ? "Secure this account to read and send private messages." : !allowed ? "Private messages are between you and one other person. This place hasn't been let send or read yours: say so below, and your sign-in address asks you once." : state === "looking" ? "Looking for your messages." : state === "unreachable" ? "No relay could be reached to look for your messages." : state === "no-inbox" ? "Nobody can write to you privately yet: you haven't said where messages should reach you. Say so below. It is a short public list of relays, and you can change it in any Nostr app." : known.length === 0 && asking.length === 0 ? "No messages yet. Write to someone from Following, or from their card in People." : "Only you and the other person can read a conversation. A relay is told who each message is for, and nothing more."
    });
    if (!me) return;
    if (guestHere(controls)) return add(signInHere(controls, "messages"));
    if (!allowed) {
      add({ id: "messages-let", icon: "check", tone: "primary", label: "Let me send and read private messages here", act: () => say(hand.ask(() => void m.load().then(refresh))) });
      return;
    }
    if (state === "no-inbox") {
      const hosts = m.offered().map((r) => r.replace(/^wss:\/\//, ""));
      add({
        id: "messages-setup",
        icon: "check",
        tone: "primary",
        label: `Have messages reach me at ${hosts.join(", ")}`,
        act: async () => {
          const done = await m.setUp();
          say(done.said);
          refresh();
        }
      });
      return;
    }
    add({ id: "messages-look", icon: "turn", label: "Look for new messages", short: "Look", act: () => void m.load(true).then(refresh) });
    const row = (c) => ({
      // A row each, in order: the people they would expect, then, under their own heading, anyone else.
      id: `messages-${c.with.slice(0, 16)}`,
      icon: "chat",
      // No on/off state: drawn as a switch, a row said "Off" beside a person's name. The conversation that is up says
      // so in its words, as a session's row does (sessions-tab.ts).
      label: () => `${nameOf(c.with)}${c.unread ? `, ${c.unread} new` : ""}${withWhom === c.with ? ", open" : ""}`,
      act: () => open(c.with)
    });
    add(...known.slice(0, 40).map(row));
    if (asking.length) {
      add({
        id: "messages-requests",
        icon: "list",
        on: () => requests,
        label: `From people you don't follow: ${asking.length}`,
        act: () => {
          requests = !requests;
          refresh();
        }
      });
      if (requests) add(...asking.slice(0, 40).map(row));
    }
    void profiles.fetch(all2.slice(0, 60).map((c) => c.with));
  };
  let drawing = false;
  const soon = () => {
    if (drawing) return;
    drawing = true;
    queueMicrotask(() => {
      drawing = false;
      refresh();
      controls.letters.touch();
    });
  };
  m.onChange(soon);
  profiles.onChange(soon);
  m.onNew((message) => {
    const from = message.from;
    if (from === withWhom) return;
    if (m.conversations().find((c) => c.with === from)?.known) {
      say(`${nameOf(from)} wrote to you privately. It is in Messages.`);
      controls.signal("message");
    }
  });
  const every = opts.everyMs ?? 6e4;
  if (every > 0 && typeof setInterval === "function") {
    setInterval(() => {
      if (hand.pubkey() && hand.allowed() && (typeof document === "undefined" || document.visibilityState === "visible")) void m.load();
    }, every);
  }
  if (hand.pubkey() && hand.allowed()) void m.load();
  refresh();
  return { refresh, write };
}

// packages/sdk/src/sessions.ts
import { isHex64 as isHex642, WRAP_KIND as WRAP_KIND2, wrapSeal as wrapSeal2 } from "@nswp/core";
var SESSIONS_KEPT = { messages: 2e3, waiting: 300, wrapChars: 2e5 };
var SUB = "sessions";
var TAKEN_MS = 8e3;
function createSessions(o) {
  const now = o.now ?? (() => Date.now());
  const open = o.socket ?? ((url) => new WebSocket(url));
  const againMs = o.againMs ?? ((times2) => Math.min(6e4, 2e3 * 2 ** Math.min(times2, 5)));
  const watchers = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of watchers) fn();
  };
  let state = "off";
  const set = (next) => {
    if (state === next) return;
    state = next;
    changed();
  };
  let socket = null;
  let me = null;
  let authId = "";
  let wanted = false;
  let times = 0;
  let again = null;
  let caughtUp = false;
  const messages = /* @__PURE__ */ new Map();
  const announced = /* @__PURE__ */ new Map();
  const seenAt = /* @__PURE__ */ new Map();
  let since = 0;
  const wrapsSeen = /* @__PURE__ */ new Set();
  let waiting = [];
  const queue = [];
  let opening = false;
  const taken2 = /* @__PURE__ */ new Map();
  const keep = (m) => {
    if (messages.has(m.id)) return;
    if (messages.size >= SESSIONS_KEPT.messages) messages.delete(messages.keys().next().value);
    messages.set(m.id, m);
    const was = announced.get(m.from);
    if (m.session && (!was || m.at >= was.started)) announced.set(m.from, { ...m.session, started: m.at });
  };
  const openAll = async () => {
    if (opening) return;
    opening = true;
    try {
      while (queue.length) {
        const known = announced.size;
        const wrap2 = queue.shift();
        const read = await o.hand.open(wrap2);
        if (read === "not-sessions") {
          if (waiting.length < SESSIONS_KEPT.waiting) waiting.push(wrap2);
        } else if (read) {
          keep(read);
          changed();
        }
        if (announced.size > known && waiting.length) {
          queue.push(...waiting);
          waiting = [];
        }
      }
    } finally {
      opening = false;
    }
  };
  const send = (frame3) => {
    if (socket && socket.readyState === 1) socket.send(JSON.stringify(frame3));
  };
  const hear = async (raw) => {
    let frame3;
    try {
      frame3 = JSON.parse(String(raw));
    } catch {
      return;
    }
    if (!Array.isArray(frame3) || typeof frame3[0] !== "string") return;
    const [what] = frame3;
    if (what === "AUTH" && typeof frame3[1] === "string") {
      if (!me) return;
      set("signing-in");
      const here = socket;
      const event = await o.hand.auth(o.url, frame3[1]);
      if (socket !== here) return;
      if (!event) {
        wanted = false;
        set("refused");
        return socket?.close();
      }
      authId = event.id;
      return send(["AUTH", event]);
    }
    if (what === "OK" && typeof frame3[1] === "string") {
      const ok = frame3[2] === true;
      if (frame3[1] === authId) {
        if (!ok) {
          wanted = false;
          set("refused");
          return socket?.close();
        }
        times = 0;
        set("ready");
        return send(["REQ", SUB, { kinds: [WRAP_KIND2], "#p": [me] }]);
      }
      taken2.get(frame3[1])?.(ok);
      return;
    }
    if (what === "EVENT" && frame3[1] === SUB) {
      const e = frame3[2];
      if (!e || typeof e !== "object" || e.kind !== WRAP_KIND2 || !isHex642(e.id) || wrapsSeen.has(e.id) || typeof e.content !== "string" || e.content.length > SESSIONS_KEPT.wrapChars) return;
      wrapsSeen.add(e.id);
      queue.push(e);
      if (caughtUp) void openAll();
      return;
    }
    if (what === "EOSE" && frame3[1] === SUB) {
      await openAll();
      if (!caughtUp) {
        caughtUp = true;
        since = Math.floor(now() / 1e3);
        changed();
      }
    }
  };
  const connect = () => {
    if (again) clearTimeout(again);
    again = null;
    me = o.hand.pubkey();
    if (!me) return set("off");
    if (!wanted || socket) return;
    set("connecting");
    let s;
    try {
      s = open(o.url);
    } catch {
      return gone();
    }
    socket = s;
    s.onmessage = (e) => void hear(e.data);
    s.onclose = () => {
      if (socket !== s) return;
      socket = null;
      for (const fn of taken2.values()) fn(false);
      taken2.clear();
      if (state !== "refused") gone();
    };
    s.onerror = () => {
    };
  };
  const gone = () => {
    if (!wanted) return set("off");
    set("gone");
    again = setTimeout(connect, againMs(times++));
  };
  return {
    url: o.url,
    state: () => state,
    sessions() {
      const out = [];
      for (const [key, s] of announced) {
        let at2 = 0;
        let unread = 0;
        const looked = Math.max(seenAt.get(key) ?? 0, since);
        for (const m of messages.values()) {
          if (m.from !== key && !(m.from === me && m.to.includes(key))) continue;
          at2 = Math.max(at2, m.at);
          if (m.from === key && !m.session && caughtUp && m.at > looked) unread++;
        }
        out.push({ key, ...s, at: at2, unread });
      }
      return out.sort((a, b) => b.at - a.at || (a.key < b.key ? -1 : 1));
    },
    thread(key) {
      return [...messages.values()].filter((m) => m.from === key || m.from === me && m.to.includes(key)).sort((a, b) => a.at - b.at || (a.id < b.id ? -1 : 1));
    },
    async send(key, text, replyTo) {
      if (state !== "ready" || !me) return { ok: false, said: "Not connected to your sessions relay." };
      if (!announced.has(key)) return { ok: false, said: "That session hasn't announced itself here." };
      const sealed = await o.hand.seal(key, text, replyTo);
      if (!sealed) return { ok: false, said: "Your sign-in address wouldn't write that." };
      const t = Math.floor(now() / 1e3);
      const forThem = wrapSeal2(sealed.seals[0], key, { now: t });
      const forMe = wrapSeal2(sealed.seals[1], me, { now: t });
      if (!forThem || !forMe) return { ok: false, said: "That couldn't be wrapped to send." };
      const went = new Promise((done) => {
        const timer2 = setTimeout(() => {
          taken2.delete(forThem.id);
          done(false);
        }, TAKEN_MS);
        taken2.set(forThem.id, (ok) => {
          clearTimeout(timer2);
          taken2.delete(forThem.id);
          done(ok);
        });
      });
      wrapsSeen.add(forThem.id);
      wrapsSeen.add(forMe.id);
      send(["EVENT", forThem]);
      send(["EVENT", forMe]);
      if (!await went) return { ok: false, said: "Your sessions relay didn't take it." };
      const mine = { id: sealed.message.id, from: me, to: [key], text: sealed.message.content, at: sealed.message.created_at, ...replyTo ? { replyTo } : {} };
      keep(mine);
      changed();
      return { ok: true, said: "" };
    },
    seen(key) {
      let latest = Math.floor(now() / 1e3);
      for (const m of messages.values()) if (m.from === key) latest = Math.max(latest, m.at);
      const unread = [...messages.values()].some((m) => m.from === key && !m.session && m.at > (seenAt.get(key) ?? 0));
      seenAt.set(key, Math.max(latest, seenAt.get(key) ?? 0));
      if (unread) changed();
    },
    onChange(fn) {
      watchers.add(fn);
      return () => watchers.delete(fn);
    },
    start() {
      wanted = true;
      const who = o.hand.pubkey();
      if (who !== me && me !== null) {
        messages.clear();
        announced.clear();
        seenAt.clear();
        wrapsSeen.clear();
        waiting = [];
        queue.length = 0;
        caughtUp = false;
        socket?.close();
        socket = null;
      }
      connect();
    },
    stop() {
      wanted = false;
      if (again) clearTimeout(again);
      again = null;
      const s = socket;
      socket = null;
      s?.close();
      set("off");
    }
  };
}
function threaded(messages) {
  const byTime = [...messages].sort((a, b) => a.at - b.at || (a.id < b.id ? -1 : 1));
  const ids = new Set(byTime.map((m) => m.id));
  const answers = /* @__PURE__ */ new Map();
  const first = [];
  for (const m of byTime) {
    if (m.replyTo && m.replyTo !== m.id && ids.has(m.replyTo)) {
      const under = answers.get(m.replyTo) ?? [];
      under.push(m);
      answers.set(m.replyTo, under);
    } else first.push(m);
  }
  const out = [];
  const placed = /* @__PURE__ */ new Set();
  const put = (m) => {
    if (placed.has(m.id)) return;
    placed.add(m.id);
    out.push(m);
    for (const a of answers.get(m.id) ?? []) put(a);
  };
  for (const m of first) put(m);
  for (const m of byTime) put(m);
  return out;
}
var NOT_ANSWERED_SEC = 180;
function notAnswered(thread, session, nowSec) {
  const mine = thread.filter((m) => m.from !== session).sort((a, b) => b.at - a.at)[0];
  if (!mine) return null;
  if (thread.some((m) => m.from === session && (m.at >= mine.at || m.replyTo === mine.id))) return null;
  return nowSec - mine.at >= NOT_ANSWERED_SEC ? mine.at : null;
}

// packages/sdk/src/sessions-tab.ts
import { SESSION_LIMITS } from "@nswp/core";
function addSessionsControls(controls, o) {
  const s = o.sessions;
  const nowSec = () => Math.floor((o.now?.() ?? Date.now()) / 1e3);
  const waitingOn = (key) => notAnswered(s.thread(key), key, nowSec());
  let crossing = null;
  let shown2 = [];
  let withWhom = null;
  let wasMe = null;
  const nameOf = (key) => s.sessions().find((x) => x.key === key)?.name ?? "a session";
  const open = (key) => {
    withWhom = key;
    controls.letters.attach({
      with: () => nameOf(key),
      key: `session ${o.pubkey() ?? ""} ${key}`,
      lines: () => threaded(s.thread(key)).map((m) => ({ key: m.id, mine: m.from !== key, who: m.from === key ? nameOf(key) : "You", text: m.text, at: m.at })),
      ordered: true,
      send: (text) => s.send(key, text),
      seen: () => s.seen(key),
      limit: SESSION_LIMITS.chars,
      title: (name) => `${name}, a session`,
      lead: (name) => {
        const one2 = s.sessions().find((x) => x.key === key);
        const where = one2 ? [one2.folder, one2.branch ? `on ${one2.branch}` : ""].filter(Boolean).join(" ") : "";
        const started = one2 ? ` Last started ${ago(one2.started, nowSec())}.` : "";
        const waiting = waitingOn(key) !== null ? " Not answered yet: is the session past its first prompt?" : "";
        return `Your Claude Code session ${name}${where ? `, ${where}` : ""}. What is written here goes to it alone, through your own relay.${started}${waiting}`;
      }
    });
    controls.signal("open:letters");
    refresh();
  };
  const refresh = () => {
    for (const id of shown2) controls.remove(id);
    shown2 = [];
    const me = o.pubkey();
    if (me !== wasMe) {
      wasMe = me;
      if (withWhom) controls.letters.detach();
      withWhom = null;
      if (me) s.start();
      else s.stop();
    }
    const state = s.state();
    const all2 = s.sessions();
    const add = (...actions) => {
      for (const a of actions) shown2.push(a.id);
      controls.add(...actions.map((a) => ({ section: "sessions", ...a })));
    };
    controls.addSection({
      id: "sessions",
      label: "Sessions",
      icon: "chat",
      note: () => !me ? "Sign in to talk to your Claude Code sessions." : state === "connecting" || state === "signing-in" ? "Signing in to your sessions relay." : state === "refused" ? "Your sign-in address wouldn't sign in to this sessions relay. Set it as your sessions relay on BitLogin's own page (My account), and sign this world in." : state === "gone" ? "Your sessions relay can't be reached just now. It is tried again." : state !== "ready" ? "Your sessions relay isn't connected." : all2.length === 0 ? "No session has said it is here yet. A Claude Code session joins once it is past its first prompt." : "Your Claude Code sessions, through your own relay. Only you and each session can read what is written."
    });
    if (!me) return add({ id: "sessions-sign-in", icon: "key", tone: "primary", label: "Sign in", act: () => signInFirst(controls, "Sign in to talk to your sessions.") });
    if (guestHere(controls)) return;
    if (state === "refused" || state === "off") add({ id: "sessions-again", icon: "turn", label: "Try your sessions relay again", short: "Again", act: () => s.start() });
    const row = (one2) => ({
      id: `sessions-${one2.key.slice(0, 16)}`,
      careful: false,
      icon: "chat",
      // No on/off state: drawn as a switch, a row said "Off", which read as the session being off (2026-12-11). The
      // thread that is up says so in its words.
      label: () => `${one2.name}${one2.branch ? ` (${one2.branch})` : ""}, started ${ago(one2.started, nowSec())}${one2.unread ? `, ${one2.unread} new` : ""}${waitingOn(one2.key) !== null ? ", not answered yet" : ""}${withWhom === one2.key ? ", open" : ""}`,
      act: () => open(one2.key)
    });
    add(...all2.slice(0, 40).map(row));
    if (crossing) clearTimeout(crossing);
    crossing = null;
    let soonest = Infinity;
    for (const one2 of all2) {
      const thread = s.thread(one2.key);
      const mine = thread.filter((m) => m.from !== one2.key).sort((a, b) => b.at - a.at)[0];
      if (!mine || waitingOn(one2.key) !== null || thread.some((m) => m.from === one2.key && (m.at >= mine.at || m.replyTo === mine.id))) continue;
      soonest = Math.min(soonest, mine.at + NOT_ANSWERED_SEC - nowSec());
    }
    if (Number.isFinite(soonest) && typeof setTimeout === "function") crossing = setTimeout(soon, Math.max(1, soonest) * 1e3 + 50);
  };
  let drawing = false;
  const soon = () => {
    if (drawing) return;
    drawing = true;
    queueMicrotask(() => {
      drawing = false;
      refresh();
      controls.letters.touch();
    });
  };
  let told = /* @__PURE__ */ new Map();
  s.onChange(() => {
    for (const one2 of s.sessions()) {
      if (one2.unread > (told.get(one2.key) ?? 0) && one2.key !== withWhom) controls.say(`${one2.name} wrote to you. It is in Sessions.`);
      told.set(one2.key, one2.unread);
    }
    if (s.sessions().length === 0) told = /* @__PURE__ */ new Map();
    soon();
  });
  refresh();
  return { refresh };
}

// packages/sdk/src/room-controls.ts
import { sessionsRelayHere } from "@nswp/core";
function openLobbyOf(sessionName, base) {
  const m = sessionName.match(/^(.*)-(\d+)$/);
  return m && m[1] === (base ?? "lobby") ? m[2] : null;
}
function roomNameFromHash(hash) {
  for (const part of hash.replace(/^#/, "").split("&")) {
    if (part.startsWith("room=")) {
      try {
        const v = decodeURIComponent(part.slice(5));
        if (/^[A-Za-z0-9_-]{4,48}$/.test(v)) return v;
      } catch {
      }
    }
  }
  return null;
}
var JOINED_KEY = () => `nswp:joined:${location.pathname}`;
function addRoomControls(controls, presence, opts = {}) {
  const useTone = new URLSearchParams(opts.search ?? location.search).get("mic") === "tone";
  const useTestScreen = new URLSearchParams(opts.search ?? location.search).get("screen") === "test";
  const canShare = useTestScreen || typeof navigator.mediaDevices?.getDisplayMedia === "function";
  const mayShare = useTestScreen ? true : mayShareScreen();
  const notHere = screenNotHere();
  const sounds = opts.sharedMusic === false ? null : opts.sounds ?? null;
  const offline = opts.arrive === "offline";
  let invited = offline ? null : roomNameFromHash(location.hash);
  let busy = false;
  const joining = () => !presence.session && (busy || presence.joining === true);
  const notYet = (what = "") => controls.say(`Still joining the room.${what}`);
  let leftHere = false;
  try {
    leftHere = sessionStorage.getItem(JOINED_KEY()) === "left";
  } catch {
  }
  let reloadingForMic = false;
  let last = offline ? "This workspace is private." : invited ? "You were invited to a private room. Joining shows your IP address to the others in it." : "Joining lets you see and hear others here. It shows your IP address to them.";
  const tell = (text, more) => {
    last = sayWhole(text, more);
    controls.say(text, more);
  };
  const status = () => {
    const s = presence.session;
    if (!s) return last;
    const others = s.members.length;
    const now = Date.now();
    const lost = [...unreachedAt.values()].filter((at2) => now - at2 < UNREACHED_HELD_MS).length;
    const reached = s.status === "no-relays" ? "can't reach any relay" : others === 0 ? lost ? "nobody else connected" : "nobody else here yet" : others === 1 ? "1 other person here" : `${others} other people here`;
    const who = lost && s.status !== "no-relays" ? `${reached}, and ${lost === 1 ? "1 person" : `${lost} people`} couldn't be reached` : reached;
    const thin = thinRelays && s.status !== "no-relays" && s.relays.length >= 2 && s.relayCount < 2 ? ` ${relaysWords(s)}` : "";
    const as = s.self.guest ? "" : ` You are here as ${s.self.name}.`;
    const lobby = presence.roomPrivate ? null : openLobbyOf(s.name, presence.roomName);
    return `${presence.roomPrivate ? "Private room" : lobby ? `Open room, Lobby ${lobby}` : "Open room"}: ${who}.${thin}${as}${presence.micOn ? " Your microphone is on." : ""}${presence.musicOn ? ` Your music is offered to people near you: ${presence.musicListeners === 0 ? "nobody is hearing it" : presence.musicListeners === 1 ? "1 person is hearing it" : `${presence.musicListeners} people are hearing it`}.` : ""}${presence.screenOn ? ` You are sharing your screen: ${presence.screenViewers === 0 ? "nobody is watching" : presence.screenViewers === 1 ? "1 person is watching" : `${presence.screenViewers} people are watching`}.` : ""}`;
  };
  const askSigner = askWorldSigner(controls, { presenting: () => !!opts.presenting?.() });
  const signedInHere = () => signerNamed() && worldSigner().state === "unlocked" ? worldSigner().pubkey : null;
  const worldFollows = () => ({
    people: worldPeople(),
    pubkey: signedInHere,
    allowed: () => worldSigner().more.includes("follows"),
    ask: (then) => askSigner("follows", "change who you follow", then)
  });
  const worldMessages = () => ({
    messages: createMessages({
      hand: {
        pubkey: signedInHere,
        ready: () => worldSigner().more.includes("messages"),
        seal: (to, text) => worldSigner().seal(to, text),
        open: (wrap2) => worldSigner().unwrap(wrap2),
        reach: (relays) => worldSigner().reach(relays)
      },
      known: (pubkey) => !!follows().people.follows()?.includes(pubkey),
      ...opts.noteRelays ? { relays: opts.noteRelays } : {}
    }),
    pubkey: signedInHere,
    allowed: () => worldSigner().more.includes("messages"),
    ask: (then) => askSigner("messages", "send and read your private messages", then)
  });
  let followsKept = null;
  const follows = () => followsKept ??= opts.follows ?? worldFollows();
  const TIP_AMOUNTS = [21, 100, 500];
  const tipper = opts.tip === null ? null : opts.tip ?? ((o) => worldSigner().tipAnswer(o));
  let tipping = null;
  const unsureTips = /* @__PURE__ */ new Map();
  const lookAtTip = (to) => {
    unsureTips.delete(to ?? "world");
    if (!controls.run("wallet")) tell(`Look in your wallet at ${worldSigner().host ?? "your sign-in address"}: it shows whether the tip went.`);
    refresh();
  };
  const sendTip = (key, to, name, sats) => {
    if (paymentIsOpen(worldSigner())) return;
    const row = rowHere(controls, `${key}-tip`, () => !to || presence.people().find((m) => m.pubkey === chosen)?.identity === to);
    const tipped = `${sats} sats to ${name}`;
    const notKnown = (said) => tell(row.unknown(`Your ${sats} sats may have gone.`, () => lookAtTip(to), said));
    const ended2 = (answer) => {
      const said = tipEnded(answer, sats, name);
      const is = typeof answer === "object" ? answer.is : answer ? "paid" : "refused";
      if (is === "paid") return tell(row.done(said));
      if (is === "declined") return tell(row.no(NOT_PAID, tipped));
      row.clear();
      tell(said);
    };
    const host = notes.host?.() ?? worldSigner().host ?? "your sign-in address";
    tipping = null;
    if (!tipper) return;
    tell(row.working(`Asking ${askedName(host)}\u2026`, tipped));
    outOfVr(
      controls,
      () => {
        const going2 = tipper({ sats, ...to ? { to } : {} }).catch(() => ({ is: "unanswered" })).then((answer) => {
          if (typeof answer !== "object" || answer.is !== "unanswered") return ended2(answer);
          const who = to ?? "world";
          const mine = { sats, checking: !!answer.later };
          unsureTips.set(who, mine);
          if (!answer.later) {
            notKnown(tipEnded(answer, sats, name));
            return refresh();
          }
          tell(row.working(CHECKING_PAID));
          refresh();
          void closedWord(answer.later).then((word) => {
            if (word || unsureTips.get(who) !== mine) return;
            mine.checking = false;
            notKnown(paymentClosed(sats));
            refresh();
          });
          void answer.later.then((after) => {
            if (after.is === "unanswered" || after.is === "refused" && !after.words) return;
            if (unsureTips.get(who) === mine) unsureTips.delete(who);
            ended2(after);
            refresh();
          });
        });
        return { shown: true, gone: going2 };
      },
      "buy"
    );
    refresh();
  };
  const tipRows = (key, section, to, name, ask) => {
    const rows = [{ id: `${key}-tip` }];
    const unsure = unsureTips.get(to ?? "world");
    if (unsure !== void 0) {
      controls.add({
        id: `${key}-tip`,
        section,
        icon: "key",
        label: unsure.checking ? CHECKING_PAID : `We don't know yet whether your ${unsure.sats} sats went to ${name}. Look again`,
        short: unsure.checking ? "Checking\u2026" : "Look again",
        act: () => unsure.checking ? tell(CHECKING_PAID) : lookAtTip(to)
      });
      return rows;
    }
    controls.add({
      id: `${key}-tip`,
      section,
      icon: "key",
      on: () => tipping === (to ?? "world"),
      label: ask,
      short: "Tip",
      act: () => {
        tipping = tipping === (to ?? "world") ? null : to ?? "world";
        refresh();
      }
    });
    if (tipping === (to ?? "world")) {
      for (const sats of TIP_AMOUNTS) {
        rows.push({ id: `${key}-tip-${sats}` });
        controls.add({ id: `${key}-tip-${sats}`, section, icon: "check", label: `${sats} sats to ${name}`, act: () => sendTip(key, to, name, sats) });
      }
    }
    return rows;
  };
  let takesTips = opts.tipsWorld ?? false;
  if (opts.tipsWorld === void 0 && typeof fetch === "function") {
    void fetch("/.well-known/nswp.json", { cache: "no-cache" }).then((r) => r.ok ? r.json() : null).then((file) => {
      takesTips = !!cleanLightningAddress(file?.tip);
      if (takesTips) refresh();
    }).catch(() => void 0);
  }
  let worldTipRows = [];
  const tendWorldTip = () => {
    for (const id of worldTipRows) controls.remove(id);
    worldTipRows = [];
    if (!tipper || !takesTips || !follows().pubkey()) return;
    worldTipRows = tipRows("world", "travel", null, "this world", "Tip this world").map((r) => r.id);
  };
  const following = addFollowingControls(controls, {
    follows: follows(),
    ...opts.noteRelays ? { relays: opts.noteRelays } : {},
    keyboard: () => opts.panels?.keyboard ?? null,
    ...opts.presenting ? { presenting: opts.presenting } : {},
    ...opts.about ? { about: opts.about } : {},
    more: (who) => [{ id: "following-write", icon: "chat", label: `Write to ${who.name}, privately`, act: () => messaging.write(who.pubkey) }]
  });
  const messaging = addMessagingControls(controls, {
    hand: opts.messages ?? worldMessages(),
    profiles: following.profiles,
    panels: opts.panels ?? null,
    ...opts.presenting ? { presenting: opts.presenting } : {}
  });
  let sessionsTab = null;
  if (signerNamed() && !opts.messages) {
    void sessionsRelayHere().then((url) => {
      if (!url) return;
      const sessions = createSessions({
        url,
        hand: {
          pubkey: signedInHere,
          auth: (relay, challenge) => worldSigner().sessionsAuth(relay, challenge),
          seal: (to, text, replyTo) => worldSigner().sessionsSeal(to, text, replyTo),
          open: (wrap2) => worldSigner().sessionsOpen(wrap2)
        }
      });
      sessionsTab = addSessionsControls(controls, { sessions, pubkey: signedInHere });
    });
  }
  if (signerNamed()) {
    worldSigner().onChange(() => {
      if (!opts.follows) following.refresh();
      if (!opts.messages) messaging.refresh();
      sessionsTab?.refresh();
    });
  }
  const followPress = (key, name, adding) => following.press(key, name, adding, () => presence.people().find((m) => m.pubkey === chosen)?.identity === key);
  const refresh = () => {
    const s = presence.session;
    opts.onState?.(
      s ? { name: s.name, private: presence.roomPrivate, status: s.status, self: s.self.pubkey, members: s.members.map((m) => m.pubkey), relays: s.relayCount, mic: presence.micOn, screen: presence.screenOn, music: presence.musicOn, musicListeners: presence.musicListeners, sharing: s.members.filter((m) => m.sharing).map((m) => m.pubkey), watching: [...watching.keys()] } : null
    );
    controls.addSection({ id: "room", label: "Room", icon: "room", note: status });
    tendChat();
    tendFeed();
    people();
    tendWorldTip();
    remember();
  };
  const remember = () => {
    if (offline) return;
    try {
      if (reloadingForMic) sessionStorage.setItem(JOINED_KEY(), "mic");
      else if (presence.session) sessionStorage.setItem(JOINED_KEY(), presence.micOn ? "mic" : "joined");
      else if (leftHere) sessionStorage.setItem(JOINED_KEY(), "left");
      else if (!busy && !joining()) sessionStorage.removeItem(JOINED_KEY());
    } catch {
    }
  };
  const microphone = async () => {
    try {
      const track = useTone ? presence.testTone() : (await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } })).getAudioTracks()[0];
      await presence.setMicrophone(track);
      return true;
    } catch {
      return false;
    }
  };
  const watching = /* @__PURE__ */ new Map();
  const sharers = /* @__PURE__ */ new Set();
  const stopWatching = (pubkey, panelGone = false) => {
    const w = watching.get(pubkey);
    if (!w) return;
    watching.delete(pubkey);
    presence.watch(pubkey, false);
    w.video.srcObject = null;
    w.texture?.dispose();
    if (!panelGone) w.panel?.close();
  };
  const startWatching = (m) => {
    const stream = presence.screenOf(m.pubkey);
    if (!opts.panels || !stream || watching.has(m.pubkey)) return false;
    const video = document.createElement("video");
    video.muted = true;
    video.playsInline = true;
    video.srcObject = stream;
    const w = { video, texture: null, panel: null };
    watching.set(m.pubkey, w);
    const show = () => {
      if (w.panel || watching.get(m.pubkey) !== w || !video.videoWidth || !video.videoHeight) return;
      w.texture = new THREE24.VideoTexture(video);
      w.texture.colorSpace = THREE24.SRGBColorSpace;
      w.panel = opts.panels.open(
        { kind: "custom", title: `${m.name}'s screen`, texture: w.texture, aspect: video.videoWidth / video.videoHeight, onClose: () => stopWatching(m.pubkey, true) },
        { keep: false }
      );
      refresh();
    };
    video.addEventListener("loadedmetadata", show);
    video.addEventListener("resize", show);
    void video.play().catch(() => {
    });
    presence.watch(m.pubkey, true);
    return true;
  };
  const testScreen = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1280;
    canvas.height = 720;
    const g = canvas.getContext("2d");
    let n = 0;
    const draw2 = () => {
      g.fillStyle = "#10243a";
      g.fillRect(0, 0, 1280, 720);
      g.fillStyle = "#ffd166";
      g.font = "64px sans-serif";
      g.fillText(`A shared screen, frame ${++n}`, 80, 380);
    };
    draw2();
    const timer2 = setInterval(draw2, 200);
    const track = canvas.captureStream(10).getVideoTracks()[0];
    track.addEventListener("ended", () => clearInterval(timer2));
    return track;
  };
  let listed2 = [];
  let extras = [];
  let chosen = null;
  let backBy = 0;
  let headcount = 0;
  let toldOfMusic = false;
  const blockedNote = () => {
    const n = presence.blocked().length;
    const e = presence.blockedElsewhere;
    return `${n === 0 ? "" : `You have blocked ${n === 1 ? "1 person" : `${n} people`} here: you don't see or hear each other. Unblock anyone below. `}${e === 0 ? "" : `${e === 1 ? "1 person is" : `${e} people are`} blocked wherever you go: that list is kept by the place you set out from, and is changed there. `}`;
  };
  if (opts.arrived?.blocked?.length) presence.blockAlso(opts.arrived.blocked);
  const recorders = /* @__PURE__ */ new Set();
  const choose = (m) => {
    chosen = m.pubkey;
    people();
    presence.pointOut(m.pubkey);
    controls.say(m.identity ? `${m.name} is under the column of light. Their key: ${encodeNpub(m.identity)}` : `${m.name} is under the column of light. A guest: nobody has vouched for who they are.`);
  };
  presence.onPerson((pubkey) => {
    const m = presence.people().find((x) => x.pubkey === pubkey);
    if (!m) return;
    choose(m);
    controls.signal("show:people");
  });
  controls.add(picturesSwitch(controls));
  controls.add(...sizeSwitch(controls));
  if (presence.drawsModels())
    controls.add(modelsSwitch(controls));
  controls.add({
    id: "files-own-hosts",
    section: "people",
    icon: "link",
    on: () => ownHostsOnly(),
    label: () => ownHostsOnly() ? "Only load files from hosts I use: on" : "Only load files from hosts I use: off",
    short: "Files",
    act: () => {
      setOwnHostsOnly(!ownHostsOnly());
      controls.say(
        ownHostsOnly() ? "Things people carry are fetched only from the file hosts you already use. Anything kept elsewhere is shown as a plain box, and its card says where it is kept." : "Things people carry are fetched from where their makers keep them. Each maker's site learns your address, and when you were near the thing, as visiting their world would."
      );
    }
  });
  const people = () => {
    const here = presence.session ? presence.people() : [];
    if (presence.session && here.length !== headcount) controls.signal(here.length > headcount ? "join" : "leave");
    headcount = presence.session ? here.length : 0;
    for (const id of [...listed2, ...extras]) controls.remove(id);
    extras = [];
    listed2 = here.map((m) => `person-${m.pubkey.slice(0, 12)}`);
    if (here.some((m) => m.pubkey === chosen)) backBy = 0;
    else if (Date.now() >= backBy) chosen = null;
    controls.addSection({
      id: "people",
      label: "People",
      icon: "people",
      note: () => `${blockedNote()}${!presence.session ? offline ? "This workspace is private." : "Join the room to see who else is here." : here.length === 0 ? "Nobody else is here yet." : here.some((m) => m.pubkey === chosen) ? "What they say about themselves is their own words. Muting and blocking are yours alone: nobody is told. Who you follow is public." : `${here.length === 1 ? "1 person is" : `${here.length} people are`} here with you. Select one, or press the picture over their head, to see who they are, and to mute their voice or their music, or block them.`}`,
      // Whoever was chosen, at the head of the section: who they are here, and what they say of themselves.
      card: () => {
        const who2 = here.find((m) => m.pubkey === chosen);
        if (!who2) return null;
        return {
          title: who2.name,
          // A guest account is proven by its key, and is still a guest: said so, as it is the same guest everywhere.
          tag: who2.guest || who2.guestAccount ? "Guest" : "By name",
          proven: !who2.guest,
          // A name is not unique and a picture can be copied: the key behind them is what tells two people apart.
          sub: who2.identity ? shortNpub3(who2.identity) : "Nobody has vouched for who they are.",
          copy: who2.identity ? encodeNpub(who2.identity) : "",
          text: who2.guest ? "" : who2.about ?? "",
          picture: !who2.guest && showsPictures() ? who2.picture ?? "" : "",
          color: who2.look.light,
          now: [
            // What they have done here, as they say. Only someone who came by name has anything to show.
            ...who2.identity ? opts.about?.lines(who2.identity) ?? [] : [],
            ...who2.recording ? ["Recording what they see"] : [],
            ...who2.sharing ? ["Sharing their screen"] : [],
            ...who2.music ? ["Sharing music"] : [],
            ...presence.isMuted(who2.pubkey) ? ["You have muted their voice"] : [],
            // Their own model, drawn as their simple look because its file didn't come: why, the Bag card's words.
            ...((fault) => fault ? [`Their own model: ${fileFaultLine(fault)}`] : [])(presence.lookFault?.(who2.pubkey) ?? null)
          ]
        };
      }
    });
    here.forEach(
      (m, i) => controls.add({
        id: listed2[i],
        section: "people",
        kind: "swatch",
        color: m.look.light,
        label: () => `${m.name}${m.recording ? ", recording" : ""}${m.sharing ? ", sharing their screen" : ""}${m.music ? ", sharing music" : ""}`,
        act: () => choose(m)
      })
    );
    if (sounds && !toldOfMusic && !sounds.levels.hearShared && here.some((m) => m.music)) {
      toldOfMusic = true;
      controls.say(`${here.find((m) => m.music).name} is sharing music. To hear what people near you share, turn it on in Sound.`);
    }
    for (const key of [...watching.keys()]) if (!here.some((m) => m.pubkey === key && m.sharing)) stopWatching(key);
    for (const m of here) {
      if (m.sharing && !sharers.has(m.pubkey)) controls.say(opts.panels ? `${m.name} is sharing their screen. Select them in People to watch.` : `${m.name} is sharing their screen.`);
      if (m.sharing) sharers.add(m.pubkey);
      else sharers.delete(m.pubkey);
    }
    const who = here.find((m) => m.pubkey === chosen);
    if (who?.sharing && opts.panels) {
      extras.push("person-watch");
      controls.add({
        id: "person-watch",
        section: "people",
        icon: "panel",
        on: () => watching.has(who.pubkey),
        label: () => watching.has(who.pubkey) ? `Stop watching ${who.name}'s screen` : `Watch ${who.name}'s screen`,
        act: () => {
          if (watching.has(who.pubkey)) stopWatching(who.pubkey);
          else if (startWatching(who)) controls.say(`${who.name}'s screen is opening on a panel of your own. Put the panel away to stop.`);
          else controls.say(`${who.name}'s screen can't be shown here.`);
          refresh();
        }
      });
    }
    const me = follows().pubkey();
    const mayFollow = !!me || signInStarts(controls);
    if (who?.identity && mayFollow && who.identity !== me) {
      const them = who.identity;
      const people2 = follows().people;
      if (follows().allowed() && people2.follows() === null) void people2.load().then(() => refresh());
      extras.push("person-follow");
      controls.add({
        id: "person-follow",
        section: "people",
        icon: "check",
        on: () => people2.isFollowing(them) === true,
        label: () => people2.isFollowing(them) ? `Unfollow ${who.name}` : `Follow ${who.name}`,
        act: () => followPress(them, who.name, !people2.isFollowing(them))
      });
    }
    if (who?.identity && mayFollow && who.identity !== me) {
      const them = who.identity;
      extras.push("person-write");
      controls.add({ id: "person-write", section: "people", icon: "chat", label: `Write to ${who.name}, privately`, act: () => messaging.write(them) });
      if (tipper && me) for (const row of tipRows("person", "people", them, who.name, `Send ${who.name} a tip`)) extras.push(row.id);
    }
    if (who) {
      extras.push("person-mute", "person-music", "person-block");
      if (who.model && presence.drawsModels()) {
        extras.push("person-simple");
        controls.add({
          id: "person-simple",
          section: "people",
          icon: "look",
          on: () => presence.isSimple(who.pubkey),
          label: () => presence.isSimple(who.pubkey) ? `Show ${who.name}'s own model` : `Show ${who.name} as their simple look`,
          act: () => {
            const now = !presence.isSimple(who.pubkey);
            presence.showSimple(who.pubkey, now);
            controls.say(now ? `${who.name} is drawn as their simple look for you. They aren't told.` : `${who.name} is drawn as their own model again.`);
          }
        });
      }
      controls.add(
        {
          id: "person-mute",
          section: "people",
          icon: () => presence.isMuted(who.pubkey) ? "mic" : "micOff",
          on: () => presence.isMuted(who.pubkey),
          label: () => presence.isMuted(who.pubkey) ? `Unmute ${who.name}'s voice` : `Mute ${who.name}'s voice`,
          act: () => {
            const now = !presence.isMuted(who.pubkey);
            presence.mute(who.pubkey, now);
            controls.say(now ? `You no longer hear ${who.name} speak. They still see and hear you, and aren't told.` : `You hear ${who.name} speak again.`);
          }
        },
        ...sounds ? [
          {
            id: "person-music",
            section: "people",
            icon: (() => presence.isMusicMuted(who.pubkey) ? "sound" : "soundOff"),
            on: () => presence.isMusicMuted(who.pubkey),
            label: () => presence.isMusicMuted(who.pubkey) ? `Unmute ${who.name}'s music` : `Mute ${who.name}'s music`,
            act: () => {
              const now = !presence.isMusicMuted(who.pubkey);
              presence.muteMusic(who.pubkey, now);
              controls.say(
                now ? `You won't hear music ${who.name} shares. You still hear them speak.` : sounds.levels.hearShared ? `You hear ${who.name}'s music again when they share it and you are near.` : `${who.name}'s music is no longer muted. To hear anyone's shared music, turn it on in Sound.`
              );
            }
          }
        ] : [],
        ...presence.itemsRule === "allowed" ? [
          {
            id: "person-mute-items",
            section: "people",
            icon: "close",
            on: () => presence.isItemsMuted(who.pubkey),
            label: () => presence.isItemsMuted(who.pubkey) ? `Unmute ${who.name}'s items` : `Mute ${who.name}'s items`,
            act: () => {
              const now = !presence.isItemsMuted(who.pubkey);
              presence.muteItems(who.pubkey, now);
              controls.say(now ? `What ${who.name}'s items do can't reach you, and you won't see or hear it. They aren't told.` : `${who.name}'s items are no longer muted.`);
            }
          }
        ] : [],
        {
          id: "person-block",
          section: "people",
          icon: "exit",
          label: `Block ${who.name}`,
          act: () => {
            stopWatching(who.pubkey);
            const name = presence.block(who.pubkey);
            if (!name) return;
            chosen = null;
            controls.say(
              who.identity ? `${name} is blocked. You won't see or hear each other here, now or when they come back by that name. To them, you have left.` : `${name} is blocked for this visit. You won't see or hear each other. A guest gets a new key each visit, so it can't hold beyond this one.`
            );
            refresh();
          }
        }
      );
    }
    for (const b of presence.blocked()) {
      const id = `unblock-${b.key.slice(0, 12)}`;
      extras.push(id);
      controls.add({
        id,
        section: "people",
        icon: "check",
        label: `Unblock ${b.name}${b.kept ? "" : " (blocked this visit)"}`,
        act: () => {
          presence.unblock(b.key);
          controls.say(`${b.name} is no longer blocked. You'll see each other again within half a minute if they are here.`);
          refresh();
        }
      });
    }
    for (const m of here) {
      if (m.recording && !recorders.has(m.pubkey)) controls.say(`${m.name} is recording what they see.`);
      if (m.recording) recorders.add(m.pubkey);
      else recorders.delete(m.pubkey);
    }
  };
  let chatFor = null;
  const unreachedAt = /* @__PURE__ */ new Map();
  const UNREACHED_HELD_MS = 9e4;
  const RELAYS_SETTLE_MS = 1e4;
  let thinRelays = false;
  const relaysWords = (s) => `Only ${s.relayCount} of ${s.relays.length} room relays answered here; people may not find you.`;
  let chatStops = [];
  const tendChat = () => {
    const s = presence.session;
    if (s === chatFor) return;
    for (const stop of chatStops) stop();
    chatStops = [];
    chatFor = s;
    unreachedAt.clear();
    thinRelays = false;
    controls.chat.detach();
    if (!s) return;
    controls.chat.attach(
      (text) => {
        const face = /^\/face(?:\s+(.*))?$/su.exec(text.trim());
        if (face) {
          const asked = (face[1] ?? "").trim();
          const emoji = asked ? emojiOnly2(asked)?.[0] : "";
          if (emoji === void 0) return "Only an emoji goes on your face: /face \u{1F600}, or /face alone to clear it.";
          s.setFace(emoji);
          controls.chat.add({ note: true, text: emoji ? `Your face shows ${emoji} to everyone here until you change it: /face alone clears it.` : "Your face is your own again." });
          return null;
        }
        const how = s.say(text);
        if (how === "slow") return "That is a lot at once. Wait a moment, then send it again.";
        if (how === "said" && s.members.length === 0) controls.chat.add({ note: true, text: "Nobody else is in the room yet, so nobody read that." });
        return null;
      },
      {
        title: presence.roomPrivate ? "Private room chat" : "Room chat",
        // Someone would notice them go and come back: anyone else here, or their own microphone open. Alone with it
        // shut, a reload puts them back in the room as they were (JOINED_KEY), and nobody is any the wiser.
        company: () => (presence.session?.members.length ?? 0) > 0 || presence.people().length > 0 || presence.micOn
      }
    );
    chatStops.push(
      s.on("said", (m, line) => {
        const mine = m.pubkey === s.self.pubkey;
        controls.chat.add({ id: line.id, who: m.name, text: line.text, mine, color: `#${m.color.toString(16).padStart(6, "0")}` });
        if (mine || !showsChat()) return;
        controls.signal("heard");
        if (!VISITOR_DEFAULTS.notificationSounds) return;
        const where = presence.whereIs(m.pubkey);
        opts.sounds?.play("chat", where ?? { distance: 3 });
      }),
      // Who comes and goes is said in the chat too. A moment is waited for a name: a pass is shown just after arriving.
      s.on("member", (m) => {
        setTimeout(() => {
          if (chatFor === s && s.members.includes(m)) controls.chat.add({ note: true, text: `${m.name} is here.` });
        }, 1500);
      }),
      s.on("leave", (m) => controls.chat.add({ note: true, text: `${m.name} left.` })),
      // Someone here who couldn't be connected to (room.ts, `unreached`): said once for each, and counted in the
      // room's line while they are still being tried, so "in the room" is never all it says.
      s.on("unreached", (pubkey) => {
        if (chatFor !== s) return;
        const first = !unreachedAt.has(pubkey);
        unreachedAt.set(pubkey, Date.now());
        if (first) tell(`Someone else is here (${guestName(pubkey)}), but your computers couldn't connect directly. Trying again.`);
        refresh();
      }),
      s.on("member", (m) => {
        if (unreachedAt.delete(m.pubkey)) refresh();
      })
    );
    const relaysLook = setTimeout(() => {
      if (chatFor !== s || s.status === "no-relays" || s.relays.length < 2 || s.relayCount >= 2) return;
      thinRelays = true;
      tell(relaysWords(s));
      refresh();
    }, RELAYS_SETTLE_MS);
    chatStops.push(() => clearTimeout(relaysLook));
  };
  onChatChange(() => refresh());
  const notes = opts.notes ?? {
    ready: () => worldSigner().state === "unlocked",
    sign: (n) => worldSigner().sign(n),
    onChange: (fn) => worldSigner().onChange(fn),
    locked: () => worldSigner().state === "locked",
    unlock: () => worldSigner().unlock(),
    panel: () => worldSigner().panel,
    propose: (n) => worldSigner().propose(n),
    host: () => worldSigner().host,
    unanswered: () => worldSigner().unanswered ? unansweredWords(worldSigner()) : null,
    pubkey: () => worldSigner().pubkey,
    who: () => hereAs()?.name || worldSigner().name
  };
  const usualRelays = () => opts.noteRelays ?? DEFAULT_RELAYS3;
  const ownRelays = (key) => key ? relaysOf(key, { usual: usualRelays(), mine: true }) : Promise.resolve([]);
  let wantsFeed = 0;
  const postNote = async (words) => {
    const signed = await notes.sign({ kind: 1, content: words, tags: [] }).catch(() => null);
    const note = signed && verifyEvent2(signed) && signed.kind === 1 && signed.content === words ? signed : null;
    if (!note) return { ok: false, said: refusedWords("That wasn't sent: your sign-in said no."), ...refusedForNow() ? { again: true } : {} };
    const to = await sendWell(note, { own: await ownRelays(note.pubkey), usual: usualRelays() }).catch(() => null);
    const kept3 = to?.took ?? 0;
    const n = to?.relays.length ?? 0;
    const own2 = to?.own ?? 0;
    const where = own2 === n ? `${kept3} of your ${n} relays` : own2 ? `${kept3} of ${n} relays: yours, and the usual ones because too few of your own were answering` : `${kept3} of the ${n} usual relays: you have published no relay list of your own`;
    return kept3 ? { ok: true, said: `Sent out, to ${where}. Anyone can read it now.`, id: note.id } : { ok: false, said: "Signed, but no relay took it. It wasn't sent." };
  };
  const removeNote = async (id) => {
    const host = notes.host?.() ?? "your sign-in address";
    const key = notes.pubkey?.();
    let asked = Promise.resolve(null);
    const opened = vrOrAside(
      controls,
      "post",
      () => {
        asked = (notes.propose?.({ kind: DELETION_KIND, content: "", tags: [["e", id], ["k", "1"]] }) ?? Promise.resolve(null)).catch(() => null);
        return { shown: true, gone: asked.then(() => void 0) };
      },
      "allow"
    );
    await opened.gone;
    const signed = await asked;
    const names = signed ? signed.tags.filter((t) => t[0] === "e" || t[0] === "a") : [];
    const note = signed && verifyEvent2(signed) && signed.kind === DELETION_KIND && (!key || signed.pubkey === key) && names.length === 1 && names[0][1] === id ? signed : null;
    if (!note) return { ok: false, said: refusedWords(`Not deleted: ${host} didn't sign it. Either you said no there, or it can't do this yet.`) };
    const to = await sendWell(note, { own: await ownRelays(note.pubkey), usual: usualRelays() }).catch(() => null);
    const kept3 = to?.took ?? 0;
    return kept3 ? { ok: true, said: `Deleted: ${kept3} ${kept3 === 1 ? "relay was" : "relays were"} asked to drop it. A copy kept somewhere else may remain.` } : { ok: false, said: "Signed, but no relay took it. It wasn't deleted." };
  };
  const loadPosts = async () => {
    const key = notes.pubkey?.();
    if (!key) return [];
    const got = await askOwn({ kinds: [1], authors: [key], limit: FEED_LIMITS.kept }, key, { usual: usualRelays(), timeoutMs: 5e3 });
    if (!got.events.length && got.state === "unreached") return null;
    return got.events.filter((e) => e.pubkey === key && e.kind === 1 && !e.tags.some((t) => t[0] === "e")).map((e) => ({ id: e.id, text: e.content, at: e.created_at }));
  };
  let feedFor = null;
  const tendFeed = () => {
    const key = notes.ready() ? notes.pubkey?.() ?? "" : null;
    if (key === feedFor) return;
    feedFor = key;
    if (key === null) return controls.feed.detach();
    controls.feed.attach({ who: () => notes.who?.() || (key ? shortNpub3(key) : "you"), marked: opts.notes ? opts.notes.marked?.() ?? "" : location.host, send: postNote, load: loadPosts, ...notes.propose ? { remove: removeNote } : {} });
  };
  const openFeed = () => controls.signal("toggle:feed");
  notes.onChange?.(() => {
    tendFeed();
    if (notes.ready() && wantsFeed) {
      if (Date.now() - wantsFeed < SIGN_IN_WISH_MS) openFeed();
      wantsFeed = 0;
    }
    refresh();
  });
  let turning = false;
  const asWhoTheyAre = async (asked = false) => {
    const s = presence.session;
    if (!s || busy || turning) return false;
    if (!asked && !!hereAs() === !s.self.guest) return false;
    turning = busy = true;
    backBy = chosen ? Infinity : 0;
    try {
      return await joinAgain(presence, { stopWatching: () => [...watching.keys()].forEach((key) => stopWatching(key)), microphone, tell, quiet: () => justCarriedOut(controls) });
    } finally {
      turning = busy = false;
      if (backBy) backBy = Date.now() + BACK_WITHIN_MS;
      refresh();
    }
  };
  if (signerNamed()) {
    worldSigner().onChange(() => void asWhoTheyAre());
    onHereAs(() => {
      void asWhoTheyAre();
      refresh();
    });
  }
  const joinSignedIn = async () => {
    if (presence.session || busy) return "";
    busy = true;
    try {
      await presence.join(invited);
      leftHere = false;
      if (VISITOR_DEFAULTS.notificationSounds) controls.signal("join");
      last = "You are in the room: others here can see you.";
    } catch (err) {
      last = `Couldn't join: ${err instanceof Error ? err.message : String(err)}`;
    } finally {
      busy = false;
      refresh();
    }
    return last;
  };
  controls.add(
    {
      id: "room-chat",
      section: "room",
      hotbar: true,
      icon: "chat",
      label: () => {
        const n = controls.chat.view().unread;
        return n ? `Chat: ${n} new` : "Chat";
      },
      short: () => {
        const n = controls.chat.view().unread;
        return n ? `Chat ${n}` : "Chat";
      },
      on: () => controls.chat.view().unread > 0,
      hidden: () => !(presence.session || joining()) || !showsChat(),
      faint: () => !presence.session,
      act: () => {
        if (!presence.session) return joining() ? notYet(" Chat opens once you're in.") : void 0;
        controls.signal("toggle:chat");
      }
    },
    {
      id: "feed",
      section: "room",
      icon: "note",
      // It is here whenever there is something to post with, signed in or not: a row that isn't there can't be
      // found. Signed out, it says what comes first, and pressing it starts that.
      label: () => {
        if (notes.ready()) return "Send out a post";
        const host = notes.host?.() ?? "your sign-in address";
        return notes.unanswered?.() ? `Sending out a post isn't available: ${host} didn't answer` : `Send out a post: sign in at ${host} first`;
      },
      short: "Post",
      hidden: () => !(notes.ready() || notes.locked?.() || notes.unanswered?.()),
      act: () => {
        if (notes.ready()) return openFeed();
        const why = notes.unanswered?.();
        if (why) return tell(why);
        if (paymentIsOpen(worldSigner())) return;
        const host = notes.host?.() ?? "your sign-in address";
        if (presence.presenting) return signInFirst(controls, "Sign in first to send out a post.", { then: () => void openFeed() });
        const here = !!notes.panel?.();
        const wish = !opts.notes && signInStarts(controls);
        const unlocking = !!notes.unlock?.();
        wantsFeed = unlocking && !wish ? Date.now() : 0;
        if (unlocking && wish) wishOnceSignedIn(controls, { then: () => void openFeed() });
        tell(
          unlocking ? here ? `${host} is asking, here. Sign in there if it asks, and say yes. Then your public feed opens.` : `A window from ${host} has opened. Sign in there if it asks, and say yes. Then your public feed opens here.` : `Your browser held the window of ${host} back. Allow windows for this site. Nothing is typed in this world: ${host} asks.`
        );
      }
    },
    chatSwitch(tell),
    unseenSwitch(tell),
    {
      id: "room-join",
      hidden: () => offline,
      section: "room",
      hotbar: true,
      icon: () => presence.session ? "leave" : "room",
      // Shown while a join is on its way too, never hidden (`joining`): faint then, and a press only says so.
      label: () => presence.session ? "Leave the room" : joining() ? "Joining the room\u2026" : "Join the room",
      // "room" said on the bar too: inside a world, "Leave" alone read as leaving the world (BitPortal's stranger walk,
      // 2026-12-16: pressed to go home, the visitor stayed put and then saw "Join"). Home is the key ahead of it.
      short: () => presence.session ? "Leave room" : joining() ? "Joining\u2026" : "Join room",
      on: () => !!presence.session,
      faint: () => busy || joining(),
      act: async () => {
        if (offline) return;
        if (joining()) return notYet();
        if (busy) return controls.say("Just arriving. You can leave in a moment.");
        if (presence.session) {
          for (const key of [...watching.keys()]) stopWatching(key);
          presence.leave();
          leftHere = true;
          controls.signal("leave");
          tell("You left the room.");
          return refresh();
        }
        busy = true;
        try {
          await presence.join(invited);
          leftHere = false;
          if (VISITOR_DEFAULTS.notificationSounds) controls.signal("join");
        } catch (err) {
          const why = `Couldn't join: ${err instanceof Error ? err.message : String(err)}`;
          if (/Sign in, then join\.$/.test(why)) {
            last = why;
            signInFirst(controls, why, { then: joinSignedIn });
          } else tell(why);
        } finally {
          busy = false;
          refresh();
        }
      }
    },
    {
      id: "room-mic",
      section: "room",
      hotbar: true,
      icon: () => presence.micOn ? "mic" : "micOff",
      label: () => presence.micOn ? "Turn microphone off" : "Turn microphone on",
      short: "Mic",
      on: () => presence.micOn,
      hidden: () => !(presence.session || joining()),
      faint: () => !presence.session,
      act: async () => {
        if (!presence.session) return joining() ? notYet(" Your microphone can go on once you're in.") : void 0;
        if (presence.micOn) {
          await presence.setMicrophone(null);
          controls.signal("micOff");
          return refresh();
        }
        if (micLentHere() !== true && clientSpokeMenu()) {
          const answer = await askClientForMic();
          if (answer === "again") {
            reloadingForMic = true;
            remember();
            tell("Turning your microphone on: this place loads again to take it up.");
            setTimeout(() => location.reload(), 300);
            return;
          }
          if (answer === "no") {
            tell(opts.presenting?.() ? "Your microphone is off here: the page this place is shown in lends it from its own menu. Leave VR for a moment and turn it on there." : "Your microphone is off here: the page this place is shown in didn't lend it. Turn it on there, in its own menu.");
            return refresh();
          }
        }
        if (await microphone()) controls.signal("micOn");
        else tell("The microphone is blocked or unavailable.");
        refresh();
      }
    },
    ...sounds ? [
      {
        id: "sound-share",
        section: "sound",
        icon: "sound",
        on: () => presence.musicOn,
        label: () => presence.musicOn ? "Sharing your music with people near you: on" : "Share your music with people near you",
        hidden: () => !presence.session || sounds.jukebox.list().length === 0,
        act: async () => {
          if (presence.musicOn) {
            await presence.shareMusic(null);
            tell("You stopped sharing your music.");
            return refresh();
          }
          await presence.shareMusic(sounds.jukebox.output());
          tell(
            `Your music is offered to people near you. It reaches only those who have chosen to hear shared music, and fades with distance.${presence.micOn ? " With your microphone on, wear headphones, or they hear it twice." : ""}`
          );
          refresh();
        }
      },
      {
        id: "sound-hear",
        section: "sound",
        icon: "sound",
        on: () => sounds.levels.hearShared,
        label: () => sounds.levels.hearShared ? "Hear music others share: on" : "Hear music others share: off",
        act: () => {
          sounds.setLevels({ hearShared: !sounds.levels.hearShared });
          controls.say(sounds.levels.hearShared ? "You'll hear music that people near you share, quieter the further they are." : "You won't hear anyone's shared music.");
        }
      },
      {
        id: "sound-shared",
        section: "sound",
        hidden: () => !sounds.levels.hearShared,
        on: () => sounds.levels.shared > 0,
        label: () => `Others' music: ${LEVEL_WORDS[levelStep(sounds.levels.shared)]}`,
        act: () => sounds.setLevels({ shared: nextLevel(sounds.levels.shared) })
      }
    ] : [],
    {
      id: "room-screen",
      section: "room",
      icon: "panel",
      on: () => presence.screenOn,
      label: () => presence.screenOn ? "Stop sharing your screen" : "Share your screen",
      // A phone or a headset's browser can't offer a screen. It can still watch one.
      hidden: () => !presence.session || !canShare || mayShare === false,
      act: async () => {
        if (presence.screenOn) {
          await presence.shareScreen(null);
          tell("You stopped sharing your screen.");
          return refresh();
        }
        try {
          const track = useTestScreen ? testScreen() : (await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 15, max: 30 } }, audio: false })).getVideoTracks()[0];
          await presence.shareScreen(track);
          tell("Your screen is offered to this room. It is sent only to people who choose to watch. Share one window if anything else on your screen is private.");
        } catch {
          tell(mayShare === null ? `Nothing was shared. ${notHere[0]} ${notHere[1]}` : "Nothing was shared.");
        }
        refresh();
      }
    },
    // Where this page is in a frame that doesn't hand the screen down: said, in place of a row that could only fail.
    { id: "room-screen-not-here", section: "room", kind: "line", icon: "panel", label: notHere[0], hidden: () => !presence.session || !canShare || mayShare !== false, act: () => {
    } },
    { id: "room-screen-how", section: "room", kind: "line", icon: "link", label: notHere[1], hidden: () => !presence.session || !canShare || mayShare !== false, act: () => {
    } },
    {
      id: "room-invite",
      section: "room",
      icon: "link",
      label: () => presence.roomPrivate ? "Copy invite link" : "Make a private room",
      hidden: () => !presence.session,
      act: async () => {
        if (offline) return;
        if (!presence.roomPrivate) {
          const bytes = crypto.getRandomValues(new Uint8Array(9));
          const code = btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_");
          history.replaceState(history.state, "", `${location.pathname}${location.search}#room=${code}`);
          invited = code;
          await presence.join(code);
        }
        try {
          await navigator.clipboard.writeText(location.href);
          tell("Invite link copied. Anyone with it can join.");
        } catch {
          tell("Copy this page's address to invite someone.");
        }
        refresh();
      }
    }
  );
  (opts.sounds ?? null)?.onChange((l) => {
    presence.setVolume(l.off ? 0 : l.voices);
    presence.setHearShared(!!sounds && !l.off && l.hearShared, l.shared);
  });
  let kept2 = null;
  try {
    kept2 = wasRefreshed() ? sessionStorage.getItem(JOINED_KEY()) : null;
  } catch {
  }
  refresh();
  const carried = carriedOver(opts.arrived, kept2) ?? (!invited && !leftHere && opts.arrive !== "asked" ? { from: "arrived", mic: false } : null);
  if (!offline && carried && (carried.from === "refresh" || !invited)) {
    busy = true;
    void (async () => {
      try {
        const word = carried.from !== "refresh" ? await clientRoomWord(clientBelieved) : null;
        if (carried.from === "arrived" && arrivesUnseen()) return;
        await presence.join(carried.from === "refresh" ? invited : null);
        const open = opensMic(carried, word);
        const lent = micLentHere() !== false;
        const heard = open && lent ? await microphone() : false;
        if (heard) refresh();
        const early = 2500 - performance.now();
        if (early > 0) await new Promise((done) => setTimeout(done, early));
        const said = carriedLine(carriedSaid(carried, word, lent), heard);
        tell(said.line, said.more);
      } catch (err) {
        const why = `${carried.from === "arrived" ? "Couldn't join" : "Couldn't stay joined"}: ${err instanceof Error ? err.message : String(err)}`;
        if (/Sign in, then join\.$/.test(why)) {
          last = why;
          signInFirst(controls, why, { then: joinSignedIn });
        } else tell(why);
      } finally {
        busy = false;
        refresh();
      }
    })();
  }
  return {
    refresh,
    following,
    messaging,
    /**
     * After the page signs the visitor in or out without a reload (a client signing in its own room, say): the room
     * they are in is left and joined again as whoever signs for them now, as the kit does by itself when a world's own
     * signer changes. Screens they were watching are let go, their microphone is turned on again if it was on, and
     * they are told who the room sees: "The room sees you as Ada now." Resolves true once joined again; false, doing
     * nothing, where they are in no room or one is being joined or left already; false too, with words saying so, where
     * joining again didn't work.
     */
    rejoinAsSignedIn: () => asWhoTheyAre(true),
    // An open room travels as the world's does (Cyberspace's, by name, included): the next place's open room. A private
    // room doesn't: its people are not the next place's.
    travelling: () => ({ joined: !!presence.session && !presence.roomPrivate, mic: !!presence.session && !presence.roomPrivate && presence.micOn, blocked: presence.newlyBlocked() })
  };
}
var BACK_WITHIN_MS = 2e4;
async function joinAgain(room, steps) {
  if (!room.session) return false;
  const mic = room.micOn;
  const name = room.roomName;
  const open = !!name && !room.roomPrivate;
  steps.stopWatching();
  room.leave();
  try {
    await room.join(name, open ? { open } : {});
  } catch {
    steps.tell("You left the room, and joining it again didn't work. Join it again from here.");
    return false;
  }
  const heard = mic ? await steps.microphone().catch(() => false) : true;
  const seen = room.session?.self.guest ? "The room sees a guest now." : `The room sees you as ${room.session?.self.name} now.`;
  if (!heard || !steps.quiet?.()) steps.tell(heard ? seen : `${seen} Your microphone is off now: the browser didn't allow it. Mic, beside Leave, turns it on.`);
  return true;
}
function carriedOver(arrived, kept2) {
  if (arrived?.joined) return { from: "there", mic: false, ...arrived.mic === true ? { offerMic: true } : {} };
  return kept2 && kept2 !== "left" ? { from: "refresh", mic: kept2 === "mic" } : null;
}
function opensMic(carried, word) {
  return carried.mic || carried.from === "there" && carried.offerMic === true && word?.mic === true;
}
function carriedSaid(carried, word, lent) {
  const open = opensMic(carried, word);
  if (open && lent) return { from: carried.from, mic: true };
  if (open || carried.from === "there" && word?.mic === true) return { from: carried.from, mic: false, offerMic: true };
  return carried;
}
function carriedWords(carried, heard) {
  if (carried.from === "arrived") return "You are in the room: others here can see you. Your microphone is off: Mic, beside Leave, turns it on. Leave is where Join was. Arrive unseen, in Room, keeps you out until you join.";
  const there = carried.from === "there" ? ", as you were where you came from" : "";
  if (heard) return `You are still in the room${there}: others here can see and hear you. Your microphone is on. Leave is where Join was.`;
  return `You are still in the room${there}: others here can see you.${carried.mic ? " Your microphone is off here: the browser didn't allow it." : ""}${carried.offerMic ? " Your microphone is off here: Mic, beside Leave, turns it on." : ""} Leave is where Join was.`;
}
function carriedLine(carried, heard) {
  const words = carriedWords(carried, heard);
  const line = carried.from === "arrived" ? "You are in the room" : "You are still in the room";
  const rest = words.slice(line.length).replace(/^[,:]\s*/, "");
  return { line, more: rest.charAt(0).toUpperCase() + rest.slice(1) };
}

// packages/sdk/src/picture-average.ts
function pictureAverage(image) {
  try {
    const canvas = typeof OffscreenCanvas === "function" ? new OffscreenCanvas(32, 16) : typeof document !== "undefined" ? Object.assign(document.createElement("canvas"), { width: 32, height: 16 }) : null;
    const g = canvas?.getContext("2d", { willReadFrequently: true });
    if (!g || typeof g.getImageData !== "function") return null;
    g.drawImage(image, 0, 0, 32, 16);
    const px = g.getImageData(0, 4, 32, 8).data;
    const linear = (c) => {
      const v = c / 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    let r = 0;
    let gr = 0;
    let b = 0;
    const n = px.length / 4;
    if (!n) return null;
    for (let i = 0; i < px.length; i += 4) {
      r += linear(px[i]);
      gr += linear(px[i + 1]);
      b += linear(px[i + 2]);
    }
    return [r / n, gr / n, b / n];
  } catch {
    return null;
  }
}

// packages/sdk/src/look-editor.ts
import { cleanChest, cleanEye, docentScreens as docentScreens2, generatedLook as generatedLook3, LOOK_PARTS } from "@nswp/core";
import * as THREE25 from "three";
var dotsKept = /* @__PURE__ */ new Map();
var pictureDots = (address, size) => {
  if (!address) return null;
  const key = `${size.join("x")}|${address}`;
  if (!dotsKept.has(key)) {
    dotsKept.set(key, null);
    void loadPictureDots(address, size[0], size[1]).then((c) => void dotsKept.set(key, c));
  }
  return dotsKept.get(key) ?? null;
};
var paintScreens = (f, look2, o) => {
  const { eye: eye2, chest } = docentScreens2(look2, { picture: o.picture, banner: o.banner }, Date.now());
  f.setFace(eye2.shows === "emoji" ? emojiDots(eye2.emoji) : eye2.shows === "picture" ? pictureDots(o.picture, EYE_DOTS) : null);
  f.setChest(chest.shows === "emoji" ? emojiDots(chest.emoji, CHEST_DOTS) : chest.shows === "banner" ? pictureDots(o.banner, CHEST_DOTS) : chest.shows === "picture" ? pictureDots(o.picture, CHEST_DOTS) : null);
};
var putHatOn = (f, worn, hat) => {
  const want = hat?.item ?? "";
  if ((worn?.item ?? "") === want) return worn;
  if (!want) {
    f.wear(null);
    return { item: "" };
  }
  const copy = hat.model();
  if (!copy) return worn;
  f.wear(copy);
  return { item: want };
};
var docentKey = (look2) => JSON.stringify([look2.color, look2.accent, look2.light, look2.finish, look2.accessory]);
var PREVIEW_SIZE = [240, 320];
var LOOK_DOCENT_EARLY_MS = 3e3;
var PREVIEW_LET_GO_MS = 4e3;
function createLookPreview() {
  let stage = null;
  let docent = null;
  let out = null;
  let drawn5 = 0;
  let lastAt = 0;
  let timer2 = null;
  const letGo = () => {
    timer2 = null;
    if (performance.now() - lastAt < PREVIEW_LET_GO_MS) return void (timer2 = setTimeout(letGo, PREVIEW_LET_GO_MS));
    docent?.figure.dispose();
    docent = null;
    if (stage) {
      stage.renderer.dispose();
      stage.renderer.forceContextLoss();
      stage = null;
    }
  };
  const stageNow = () => {
    if (stage) return stage;
    if (typeof document === "undefined") return null;
    try {
      const renderer = new THREE25.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(1);
      renderer.setSize(PREVIEW_SIZE[0], PREVIEW_SIZE[1], false);
      renderer.setClearColor(0, 0);
      const scene = new THREE25.Scene();
      scene.add(new THREE25.HemisphereLight(16777215, 2699837, 1.6));
      const key = new THREE25.DirectionalLight(16777215, 2.2);
      key.position.set(1.4, 2.6, 2.4);
      const rim = new THREE25.DirectionalLight(12572927, 1.2);
      rim.position.set(-2, 1.4, -2.4);
      const pivot = new THREE25.Group();
      scene.add(key, rim, pivot);
      const camera = new THREE25.PerspectiveCamera(30, PREVIEW_SIZE[0] / PREVIEW_SIZE[1], 0.05, 20);
      camera.position.set(0, 1.05, 3.6);
      camera.lookAt(0, 0.9, 0);
      return stage = { renderer, scene, camera, pivot };
    } catch {
      return null;
    }
  };
  return {
    turning(look2, o = {}) {
      lastAt = performance.now();
      timer2 ??= setTimeout(letGo, PREVIEW_LET_GO_MS);
      const s = stageNow();
      if (!s) return null;
      let body;
      if (o.model) body = o.model;
      else {
        if (!docentFileNow()) return void docentFile(), null;
        const key = docentKey(look2);
        if (docent?.key !== key) {
          docent?.figure.dispose();
          const figure = createDocent(look2);
          figure.head.position.set(0, 1.6, 0);
          for (let i = 0; i < 3; i++) figure.step(1 / 60, 0);
          docent = { key, figure, hat: null };
        }
        docent.hat = putHatOn(docent.figure, docent.hat, o.hat);
        paintScreens(docent.figure, look2, o);
        body = docent.figure.group;
      }
      s.pivot.clear();
      s.pivot.add(body);
      s.pivot.rotation.y = o.moving === false ? -0.5 : performance.now() / 1e3 * 0.6;
      s.renderer.render(s.scene, s.camera);
      s.pivot.remove(body);
      drawn5++;
      if (!out) {
        out = document.createElement("canvas");
        [out.width, out.height] = PREVIEW_SIZE;
      }
      const g = out.getContext("2d");
      if (!g) return null;
      g.clearRect(0, 0, out.width, out.height);
      g.drawImage(s.renderer.domElement, 0, 0, out.width, out.height);
      return out;
    },
    info: () => ({ drawn: drawn5, held: !!stage, hat: docent?.hat?.item ?? "" }),
    dispose() {
      lastAt = 0;
      if (timer2) clearTimeout(timer2);
      letGo();
    }
  };
}
var LOOK_BESIDE_GAP = 0.5;
var MENU_HALF = 0.5;
var BESIDE_LEAST = 1.2;
function createLookBeside(section, now, opts, wornHat) {
  const group = new THREE25.Group();
  group.name = "your-look-beside";
  group.visible = false;
  let docent = null;
  let model = null;
  let standing = false;
  let idle = 0;
  const head2 = new THREE25.Vector3();
  const at2 = new THREE25.Vector3();
  const toward = new THREE25.Vector3();
  const left = new THREE25.Vector3();
  const turn3 = new THREE25.Quaternion();
  const dropModel = () => {
    if (model) group.remove(model);
    model = null;
  };
  const takeAway = () => {
    standing = false;
    group.visible = false;
    dropModel();
  };
  return {
    group,
    update(dt, con, camera, floor) {
      if (!(con.open && con.section === section)) {
        if (standing) takeAway();
        idle += dt;
        if (docent && idle * 1e3 > PREVIEW_LET_GO_MS) {
          group.remove(docent.figure.group);
          docent.figure.dispose();
          docent = null;
        }
        return;
      }
      idle = 0;
      camera.getWorldPosition(head2);
      con.group.getWorldPosition(at2);
      left.set(-1, 0, 0).applyQuaternion(con.group.getWorldQuaternion(turn3));
      left.y = 0;
      if (left.lengthSq() < 1e-6) left.set(-1, 0, 0);
      left.normalize();
      toward.set(at2.x - head2.x, 0, at2.z - head2.z);
      const far = toward.length();
      if (far < 1e-6) toward.set(-left.z, 0, left.x);
      toward.normalize();
      const reach = Math.max(far, BESIDE_LEAST);
      const x = head2.x + toward.x * reach + left.x * (MENU_HALF + LOOK_BESIDE_GAP);
      const z = head2.z + toward.z * reach + left.z * (MENU_HALF + LOOK_BESIDE_GAP);
      group.position.set(x, floor, z);
      group.rotation.set(0, Math.atan2(x - head2.x, z - head2.z), 0);
      const own2 = opts.model?.() ?? null;
      if (own2) {
        if (model !== own2) {
          dropModel();
          group.add(own2);
          model = own2;
        }
        if (docent) docent.figure.group.visible = false;
      } else {
        dropModel();
        if (!docentFileNow()) {
          void docentFile();
          group.visible = false;
          standing = false;
          return;
        }
        const look2 = now();
        const key = docentKey(look2);
        if (docent?.key !== key) {
          if (docent) {
            group.remove(docent.figure.group);
            docent.figure.dispose();
          }
          docent = { key, figure: createDocent(look2), hat: null };
          group.add(docent.figure.group);
        }
        const f = docent.figure;
        docent.hat = putHatOn(f, docent.hat, wornHat());
        const size = opts.size?.() ?? null;
        if (f.size !== size) f.setSize(size);
        f.head.position.set(0, size ? size.eye : DOCENT_STANDING_EYES, 0);
        f.head.rotation.set(0, 0, 0);
        paintScreens(f, look2, opts.pictures?.() ?? {});
        f.group.visible = true;
        f.step(dt, 0);
      }
      standing = true;
      group.visible = true;
    },
    info: () => ({ standing, body: !standing ? null : model ? "model" : "docent", shell: standing && !model && docent ? JSON.parse(docent.key)[0] : null, hat: standing && !model ? docent?.hat?.item ?? "" : "", at: [group.position.x, group.position.y, group.position.z], facing: group.rotation.y })
  };
}
var SHELLS = [["Ink", "#1c2530"], ["Slate", "#3a4655"], ["Navy", "#1f3a68"], ["Teal", "#1e6b6b"], ["Forest", "#2f5a32"], ["Olive", "#5c6234"], ["Rust", "#8a3f1f"], ["Wine", "#6b1f3a"], ["Plum", "#4b2a66"], ["Sand", "#b89b6a"], ["Bone", "#d9d2c3"], ["Snow", "#eef1f4"]];
var GLOWS = [["Mint", "#47f5a1"], ["Cyan", "#3fd2ff"], ["Sky", "#7aa8ff"], ["Violet", "#b07cff"], ["Pink", "#ff5fa2"], ["Red", "#ff4d4d"], ["Orange", "#ff9a3c"], ["Amber", "#ffc93c"], ["Lime", "#b6f23c"], ["Gold", "#ffe14d"], ["Ice", "#d6f5ff"], ["White", "#ffffff"]];
var EMOJI = ["\u{1F642}", "\u{1F60E}", "\u{1F916}", "\u{1F47E}", "\u{1F98A}", "\u{1F431}", "\u{1F31F}", "\u2764\uFE0F", "\u{1F525}", "\u{1F3AE}", "\u{1F308}", "\u{1F44B}"];
var FINISHES = { matte: "Matte", gloss: "Gloss", sheen: "Sheen" };
var TOPS = { none: "Nothing", antenna: "Antenna", halo: "Halo", hat: "Hat", crest: "Crest", fins: "Fins" };
var PARTS = [["color", "Shell"], ["accent", "Trim"], ["light", "Glow"], ["finish", "Finish"], ["accessory", "On top"], ["eye", "Eye"], ["chest", "Chest"]];
var SCREEN_WORDS = { picture: "Your picture", banner: "Your banner", mark: "Your mark" };
function addLookEditor(controls, opts) {
  const section = "your-look";
  const preview = createLookPreview();
  let menuUp = false;
  let docentAsked = false;
  const askDocent = () => {
    if (docentAsked) return;
    docentAsked = true;
    void docentFile();
  };
  const early = setTimeout(askDocent, LOOK_DOCENT_EARLY_MS);
  controls.onSignal((name) => {
    if (name === "menuOpen") menuUp = true, clearTimeout(early), askDocent();
    else if (name === "menuClose") menuUp = false, tryingHat = "";
  });
  let draft = null;
  let choosing = null;
  let shown2 = [];
  const now = () => draft ?? opts.look() ?? generatedLook3("");
  const colourName = (list, hex2) => list.find(([, h]) => h === hex2)?.[0] ?? "your own";
  const valueWords = (part, look2) => {
    if (part === "color" || part === "accent") return colourName(SHELLS, look2[part]);
    if (part === "light") return colourName(GLOWS, look2.light);
    if (part === "finish") return FINISHES[look2.finish];
    if (part === "accessory") return TOPS[look2.accessory];
    const v = part === "eye" ? cleanEye(look2.eye) || "picture" : cleanChest(look2.chest) || "banner";
    return SCREEN_WORDS[v] ?? v;
  };
  let tryingHat = "";
  const tryModels = /* @__PURE__ */ new Map();
  const tryModel = (item) => {
    if (!tryModels.has(item)) {
      tryModels.set(item, null);
      void opts.hats?.()?.modelOf?.(item).then((m) => void tryModels.set(item, m), () => void 0);
    }
    return tryModels.get(item) ?? null;
  };
  const wornHat = () => {
    const h = opts.hats?.();
    if (tryingHat) return { item: tryingHat, model: () => tryModel(tryingHat) };
    return h?.wearing ? { item: h.wearing, model: () => h.model?.() ?? null } : void 0;
  };
  const unseen = (h, x) => !!x?.bought && h?.showsBought === false;
  const hatName = (h) => {
    const all2 = [...h.list, ...h.offered ?? []];
    if (tryingHat) return `${all2.find((x) => x.item === tryingHat)?.title ?? "a hat"}, trying it on`;
    const worn = all2.find((x) => x.item === h.wearing);
    return h.wearing ? `${worn?.title ?? "a hat"}${unseen(h, worn) ? ", only you see it" : ""}` : "None";
  };
  const wearHat = async (item) => {
    const h = opts.hats?.();
    if (!h) return;
    const forSale = [...h.list, ...h.offered ?? []].find((x) => x.item === item && (x.price || x.elsewhere));
    if (forSale) {
      tryingHat = tryingHat === item ? "" : item;
      controls.say(tryingHat ? `Trying ${forSale.title} on: only you see it. ${forSale.price ? `Buy it to wear it, ${forSale.price}.` : NOT_SOLD_HERE}` : `${forSale.title} is off your preview.`);
      refresh();
      return;
    }
    tryingHat = "";
    const putOn = h.wearing === item ? "" : item;
    const done = await h.wear(putOn);
    const hat = [...h.list, ...h.offered ?? []].find((x) => x.item === putOn);
    controls.say(done.ok && unseen(h, hat) ? `${done.said} Only you see it: "Show what I bought" is off, in your Bag.` : done.said);
    refresh();
  };
  const hatChoices = () => {
    const h = opts.hats?.();
    const list = h?.list ?? [];
    const offered = (h?.offered ?? []).filter((x) => !list.some((y) => y.item === x.item));
    if (!list.length && !offered.length) return [{ id: "your-look-hat-empty", kind: "line", icon: "you", label: "No hat in your bag can be worn here.", act: () => {
    } }];
    const named = (x) => x.elsewhere ? `${x.title} \xB7 not sold here yet` : x.price ? `${x.title} \xB7 ${x.price}` : unseen(h, x) ? `${x.title} \xB7 only you see it` : x.title;
    const isOn = (item) => tryingHat === item || !tryingHat && opts.hats?.()?.wearing === item;
    const trying = [...list, ...offered].find((x) => x.item === tryingHat && x.price);
    return [
      ...list.map((x, i) => ({ id: `your-look-hat-${i}`, icon: "you", label: named(x), on: () => isOn(x.item), act: () => void wearHat(x.item) })),
      // Offered to everyone, not theirs yet: faint, and one press puts it on and in their bag.
      ...offered.map((x, i) => ({ id: `your-look-hat-offered-${i}`, icon: "you", label: named(x), faint: () => true, on: () => isOn(x.item), act: () => void wearHat(x.item) })),
      { id: "your-look-hat-none", icon: "close", label: "No hat", on: () => !tryingHat && !opts.hats?.()?.wearing, act: () => void wearHat("") },
      // Where they don't show what they bought and have a paid hat: why nobody sees it on them, and where to change it.
      ...[...list, ...offered].some((x) => unseen(h, x)) ? [{ id: "your-look-hat-unseen", kind: "line", icon: "you", label: '"Show what I bought" is off: nobody here sees a paid hat on you. Turn it on in your Bag.', act: () => {
      } }] : [],
      // Trying one on: buying it is the next press, on their sign-in address's own panel, and then it is worn.
      ...trying && h?.buy ? [
        {
          id: "your-look-hat-buy",
          icon: "save",
          tone: "primary",
          label: `Buy ${trying.title} \xB7 ${trying.price}`,
          act: async () => {
            const item = trying.item;
            controls.say(`Buying ${trying.title}: your sign-in address shows the price and who gets what.`);
            const done = await h.buy(item);
            if (!done.ok) return void (controls.say(done.said), refresh());
            tryingHat = "";
            const worn = await (opts.hats?.() ?? h).wear(item);
            controls.say(worn.ok ? `${done.said} You're wearing it.` : done.said);
            refresh();
          }
        }
      ] : []
    ];
  };
  const change = (patch) => {
    draft = { ...now(), ...patch };
    refresh();
  };
  const choices = (part) => {
    const look2 = now();
    if (part === "color" || part === "accent" || part === "light") {
      const list = part === "light" ? GLOWS : SHELLS;
      const kept2 = (opts.look() ?? generatedLook3(""))[part];
      const theirs = list.some(([, h]) => h === kept2) ? [] : [["Your own", kept2]];
      return [...theirs, ...list].map(([name, hex2]) => ({ id: `your-look-${part}-${hex2.slice(1)}`, careful: false, kind: "swatch", color: hex2, label: name, on: () => now()[part] === hex2, act: () => change({ [part]: hex2 }) }));
    }
    if (part === "finish") return LOOK_PARTS.finish.map((f) => ({ id: `your-look-finish-${f}`, careful: false, icon: "look", label: FINISHES[f], on: () => now().finish === f, act: () => change({ finish: f }) }));
    if (part === "accessory") return LOOK_PARTS.accessory.map((a) => ({ id: `your-look-top-${a}`, careful: false, icon: "you", label: TOPS[a], on: () => now().accessory === a, act: () => change({ accessory: a }) }));
    const words = part === "eye" ? ["picture", "mark"] : ["banner", "picture", "mark"];
    const field = part === "eye" ? "eye" : "chest";
    return [
      ...words.map((w) => ({ id: `your-look-${field}-${w}`, careful: false, icon: "you", label: SCREEN_WORDS[w], on: () => now()[field] === w, act: () => change({ [field]: w }) })),
      ...EMOJI.map((e, i) => ({ id: `your-look-${field}-emoji-${i}`, careful: false, icon: "chat", label: e, on: () => now()[field] === e, act: () => change({ [field]: e }) })),
      {
        id: `your-look-${field}-type`,
        careful: false,
        kind: "field",
        icon: "chat",
        label: "Type an emoji",
        act: (typed) => {
          const one2 = (part === "eye" ? cleanEye : cleanChest)(String(typed ?? "").trim());
          if (!one2 || one2 === "picture" || one2 === "banner" || one2 === "mark") return void controls.say("Only one emoji goes there.");
          change({ [field]: one2 });
        }
      }
    ];
  };
  const refresh = () => {
    for (const id of shown2) controls.remove(id);
    shown2 = [];
    const add = (...actions) => {
      for (const a of actions) shown2.push(a.id);
      controls.add(...actions.map((a) => ({ section, ...a })));
    };
    const changed = () => draft !== null && JSON.stringify(draft) !== JSON.stringify(opts.look());
    const keepRows = [
      { id: "your-look-keep", icon: "check", tone: "primary", label: "Keep this look", hidden: () => !changed(), act: () => void keep() },
      { id: "your-look-back", icon: "turn", label: "Back", hidden: () => !changed(), act: () => (draft = null, refresh()) }
    ];
    if (choosing) {
      add(...choosing === "hat" ? hatChoices() : choices(choosing), { id: "your-look-done", icon: "list", label: "Done", act: () => (choosing = null, tryingHat = "", refresh()) }, ...keepRows);
      return;
    }
    const parts = PARTS.map(([part, name]) => ({ id: `your-look-part-${part}`, careful: false, icon: part === "eye" || part === "chest" ? "you" : "look", label: () => `${name}: ${valueWords(part, now())}`, act: () => (choosing = part, refresh()) }));
    if (opts.hats?.()) parts.splice(PARTS.findIndex(([p]) => p === "accessory") + 1, 0, { id: "your-look-part-hat", icon: "you", label: () => {
      const h = opts.hats?.();
      return `Hat: ${h ? hatName(h) : "None"}`;
    }, act: () => (choosing = "hat", refresh()) });
    add(
      // Which body others see: the Docent, or a model of their own where this world draws it. Choosing a model of
      // their own is the model tier's (avatars-own-models), and is to go in this row.
      { id: "your-look-body", kind: "line", icon: "you", label: () => `Body: ${opts.model?.() ? "Your own model" : "The Docent"}`, act: () => {
      } },
      ...parts,
      ...keepRows
    );
  };
  const keep = async () => {
    if (!draft) return;
    const kept2 = draft;
    await opts.save(kept2);
    draft = null;
    controls.say("Kept. Others see you so from now on.");
    refresh();
  };
  controls.addSection({
    id: section,
    label: "Your look",
    icon: "you",
    card: () => ({
      title: "Your look",
      tag: draft ? "Not kept yet" : "",
      proven: false,
      sub: "",
      copy: "",
      text: opts.model?.() ? "Others see your own model here. The Docent's choices below are for wherever it isn't drawn." : "How others see you. A change shows here at once, and nobody else sees it until you keep it.",
      picture: "",
      color: "",
      now: [],
      // In a headset their whole body stands beside the menu instead (`beside`): no small view as well.
      ...controls.moving() === "headset" ? {} : { draw: () => menuUp ? preview.turning(now(), { model: opts.model?.() ?? null, ...opts.pictures?.() ?? {}, hat: wornHat() }) : null }
    })
  });
  refresh();
  const beside = createLookBeside(section, now, opts, wornHat);
  return { refresh, preview, beside };
}

// packages/sdk/src/still.ts
import * as THREE26 from "three";
var STILL_CHECK_EVERY = 60;
var stillOf = /* @__PURE__ */ new WeakMap();
var stillIdentity = new THREE26.Matrix4().elements;
var stillLocal = new THREE26.Matrix4();
var STILL_SAME = 1e-9;
function stillWatch(st) {
  st.root.traverse((o) => {
    if (st.seen.has(o)) return;
    st.seen.add(o);
    o.addEventListener("childadded", st.onAdded);
    st.listened.push(o);
  });
}
function stillMovedInside(st) {
  let found = null;
  st.root.traverse((o) => {
    if (found !== null || o === st.root) return;
    let moved = !st.seen.has(o) || o.matrixWorldNeedsUpdate;
    if (!moved && o.matrixAutoUpdate) {
      const a = stillLocal.compose(o.position, o.quaternion, o.scale).elements;
      const b = o.matrix.elements;
      for (let i = 0; i < 16 && !moved; i++) if (Math.abs(a[i] - b[i]) > STILL_SAME) moved = true;
    }
    if (moved) found = o.name || o.type;
  });
  return found;
}
function stillRelease(st) {
  if (!st.kept) return;
  st.kept = false;
  for (const o of st.listened) o.removeEventListener("childadded", st.onAdded);
  st.listened.length = 0;
  if (stillOf.get(st.root) === st) stillOf.delete(st.root);
  if (st.root.updateMatrixWorld === stillFrame) {
    if (Object.getPrototypeOf(st.root).updateMatrixWorld === st.walk) delete st.root.updateMatrixWorld;
    else st.root.updateMatrixWorld = st.walk;
  }
}
function stillFrame(force) {
  const st = stillOf.get(this);
  if (!st || !st.kept) {
    Object.getPrototypeOf(this).updateMatrixWorld.call(this, force);
    return;
  }
  let same = !st.dirty && !this.matrixWorldNeedsUpdate;
  if (this.matrixAutoUpdate) this.matrix.compose(this.position, this.quaternion, this.scale);
  const m = this.matrix.elements;
  const p = this.parent ? this.parent.matrixWorld.elements : stillIdentity;
  const key = st.key;
  for (let i = 0; i < 16; i++) {
    if (key[i] !== m[i]) {
      same = false;
      key[i] = m[i];
    }
    if (key[16 + i] !== p[i]) {
      same = false;
      key[16 + i] = p[i];
    }
  }
  if (same) {
    if (++st.since < STILL_CHECK_EVERY) return;
    st.since = 0;
    const moved = stillMovedInside(st);
    if (moved === null) return;
    console.warn(
      `nswp-sdk keepStill: "${moved}" moved inside "${this.name || this.type}" without moved(); it is walked every frame again. Call moved() on its keepStill after moving something inside, or keep what moves outside it.`
    );
    stillRelease(st);
    this.updateMatrixWorld(true);
    return;
  }
  st.dirty = false;
  st.since = 0;
  st.walk.call(this, true);
  stillWatch(st);
}
function keepStill(root) {
  const had = stillOf.get(root);
  const st = had && had.kept ? had : {
    root,
    walk: root.updateMatrixWorld === stillFrame ? Object.getPrototypeOf(root).updateMatrixWorld : root.updateMatrixWorld,
    key: new Float64Array(32).fill(Number.NaN),
    dirty: true,
    since: 0,
    kept: true,
    seen: /* @__PURE__ */ new WeakSet(),
    listened: [],
    onAdded: () => {
    }
  };
  if (st !== had) {
    st.onAdded = () => {
      st.dirty = true;
    };
    stillOf.set(root, st);
    root.updateMatrixWorld = stillFrame;
  }
  return {
    root,
    moved: () => {
      st.dirty = true;
    },
    release: () => stillRelease(st),
    get kept() {
      return st.kept;
    }
  };
}

// packages/sdk/src/touch-pad.ts
import { hypot as hypot6 } from "@nswp/core";
var RUN_PAST = 0.85;
var STICK_REST = 0.18;
var PAD_SIZES = { ring: 120, knob: 52, fire: 78, small: 54, gap: 12, edge: 18, foot: 18 };
var CSS = `
  .stick, button { position: absolute; pointer-events: auto; touch-action: none; -webkit-tap-highlight-color: transparent; user-select: none; -webkit-user-select: none; }
  .stick { left: max(${PAD_SIZES.edge}px, env(safe-area-inset-left)); bottom: calc(max(${PAD_SIZES.foot}px, env(safe-area-inset-bottom)) + 8px); width: ${PAD_SIZES.ring}px; height: ${PAD_SIZES.ring}px; border-radius: 50%;
    border: 2px solid rgba(var(--accent-rgb), 0.6); background: rgba(var(--glass-rgb), 0.35); box-sizing: border-box; }
  .knob { position: absolute; left: 50%; top: 50%; width: ${PAD_SIZES.knob}px; height: ${PAD_SIZES.knob}px; margin: -${PAD_SIZES.knob / 2}px 0 0 -${PAD_SIZES.knob / 2}px; border-radius: 50%;
    background: rgba(var(--accent-rgb), 0.35); border: 2px solid var(--accent); box-sizing: border-box; pointer-events: none; }
  button { border-radius: 50%; border: 2px solid var(--accent); color: var(--ink); background: rgba(var(--glass-rgb), 0.55); box-sizing: border-box;
    font: 650 15px system-ui, "Segoe UI", Roboto, sans-serif; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7); display: flex; align-items: center; justify-content: center; padding: 0;
    backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); }
  button.down { background: rgba(var(--accent-rgb), 0.45); }
  button:focus-visible { outline: 3px solid var(--ink); outline-offset: 2px; }
  .fire { width: ${PAD_SIZES.fire}px; height: ${PAD_SIZES.fire}px; background: rgba(var(--accent-rgb), 0.28); }
  .reload, .crouch { width: ${PAD_SIZES.small}px; height: ${PAD_SIZES.small}px; font-size: 12px; }
  .sight { position: absolute; left: 50%; top: 50%; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%;
    border: 2px solid var(--ink); box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.45); box-sizing: border-box; pointer-events: none; }
  [hidden] { display: none !important; }
`;
function createTouchPad(o) {
  const empty = { show() {
  }, stick: { x: 0, y: 0, run: false }, up: false, info: () => ({ up: false, upright: true, parts: [] }), dispose() {
  } };
  if (typeof document === "undefined" || typeof document.createElement !== "function") return empty;
  const host = document.createElement("div");
  host.setAttribute("data-nswp", "touch-pad");
  host.style.cssText = "position:fixed;inset:0;z-index:2147483001;pointer-events:none;display:none";
  const root = host.attachShadow({ mode: "open" });
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(CSS);
    root.adoptedStyleSheets = [sheet];
  } catch {
    const style = document.createElement("style");
    style.textContent = CSS;
    root.appendChild(style);
  }
  const parts = document.createElement("div");
  parts.innerHTML = `<div class="sight" part="sight"></div><div class="stick" part="stick" role="slider" aria-label="Walk"><div class="knob"></div></div><button class="fire" type="button"></button><button class="reload" type="button"></button><button class="crouch" type="button"></button>`;
  root.append(...parts.childNodes);
  const sightEl = root.querySelector(".sight");
  const stickEl = root.querySelector(".stick");
  const knob = root.querySelector(".knob");
  const fire = root.querySelector(".fire");
  const reload = root.querySelector(".reload");
  const crouch = root.querySelector(".crouch");
  const stick = { x: 0, y: 0, run: false };
  let touching = null;
  const moveStick = (e) => {
    const r = stickEl.getBoundingClientRect();
    const reach = r.width / 2;
    let dx = (e.clientX - (r.left + reach)) / reach;
    let dy = (e.clientY - (r.top + reach)) / reach;
    const far = hypot6(dx, dy);
    if (far > 1) dx /= far, dy /= far;
    const out = Math.min(1, far);
    knob.style.transform = `translate(${dx * reach * 0.6}px, ${dy * reach * 0.6}px)`;
    if (out < STICK_REST) {
      stick.x = stick.y = 0;
      stick.run = false;
      return;
    }
    stick.x = dx;
    stick.y = -dy;
    stick.run = out >= RUN_PAST;
  };
  const letGo = () => {
    touching = null;
    stick.x = stick.y = 0;
    stick.run = false;
    knob.style.transform = "";
  };
  stickEl.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    e.stopPropagation();
    touching = e.pointerId;
    try {
      stickEl.setPointerCapture(e.pointerId);
    } catch {
    }
    moveStick(e);
  });
  stickEl.addEventListener("pointermove", (e) => {
    if (e.pointerId === touching) moveStick(e);
  });
  for (const end of ["pointerup", "pointercancel", "lostpointercapture"]) stickEl.addEventListener(end, (e) => e.pointerId === touching && letGo());
  const press2 = (button, down, up) => {
    let held2 = false;
    button.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      button.classList.add("down");
      held2 = true;
      down();
    });
    for (const end of ["pointerup", "pointercancel", "pointerleave"])
      button.addEventListener(end, () => {
        button.classList.remove("down");
        if (held2) up?.();
        held2 = false;
      });
    button.addEventListener("click", (e) => {
      if (e.detail === 0) down(), up?.();
    });
    button.addEventListener("contextmenu", (e) => e.preventDefault());
  };
  press2(fire, () => o.fire(true), () => o.fire(false));
  press2(reload, () => o.reload());
  press2(crouch, () => o.crouch(true), () => o.crouch(false));
  const layOut = () => {
    const upright = innerHeight >= innerWidth;
    const { fire: F, small: S2, gap: G, edge: E, foot: B } = PAD_SIZES;
    const at2 = (b, right, bottom) => {
      b.style.right = `calc(max(${E}px, env(safe-area-inset-right)) + ${right}px)`;
      b.style.bottom = `calc(max(${B}px, env(safe-area-inset-bottom), ${barFoot + 8}px) + ${bottom}px)`;
    };
    const inset = (F - S2) / 2;
    stickEl.style.bottom = `calc(max(${B}px, env(safe-area-inset-bottom), ${barFoot + 8}px) + 8px)`;
    if (upright) {
      at2(crouch, inset, 0);
      at2(fire, 0, S2 + G);
      at2(reload, inset, S2 + G + F + G);
    } else {
      at2(crouch, inset, 0);
      at2(reload, inset, S2 + G);
      at2(fire, 0, 2 * (S2 + G));
    }
    return upright;
  };
  const onResize = () => void (shown2 && layOut());
  addEventListener("resize", onResize);
  let shown2 = false;
  let attached = false;
  const label = (b, words) => {
    b.textContent = words;
    b.hidden = !words;
    b.setAttribute("aria-label", words);
  };
  const stopCover = addViewCover(() => pad.info().parts.map((b) => ({ x: b.x, y: b.y, width: b.w, height: b.h })), "buttons");
  let barFoot = 0;
  const stopAbove = keepAboveBars((foot) => {
    barFoot = foot;
    if (shown2) layOut();
  });
  const pad = {
    show(buttons, theme) {
      if (!buttons) {
        host.style.display = "none";
        shown2 = false;
        letGo();
        return;
      }
      if (!attached) {
        document.body.appendChild(host);
        attached = true;
      }
      host.style.setProperty("--ink", theme.ink);
      host.style.setProperty("--accent", theme.accent);
      host.style.setProperty("--accent-rgb", rgb(theme.accent));
      host.style.setProperty("--glass-rgb", rgb(theme.glass));
      label(fire, buttons.fire);
      label(reload, buttons.reload);
      label(crouch, buttons.crouch);
      sightEl.hidden = !buttons.fire;
      layOut();
      host.style.display = "block";
      shown2 = true;
    },
    get stick() {
      return stick;
    },
    get up() {
      return shown2;
    },
    info() {
      if (!shown2) return { up: false, upright: innerHeight >= innerWidth, parts: [] };
      const box2 = (part, el) => {
        const r = el.getBoundingClientRect();
        return { part, label: el.textContent ?? "", x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
      };
      return {
        up: true,
        upright: innerHeight >= innerWidth,
        parts: [box2("stick", stickEl), ...[["fire", fire], ["reload", reload], ["crouch", crouch]].filter(([, b]) => !b.hidden).map(([p, b]) => box2(p, b))]
      };
    },
    dispose() {
      removeEventListener("resize", onResize);
      stopCover();
      stopAbove();
      host.remove();
      attached = false;
      shown2 = false;
    }
  };
  return pad;
}

// packages/sdk/src/door-hall.ts
import * as THREE28 from "three";
import { checkPreviewBytes, doorGlowOf, findable, hasEventShape, LED_THROUGH, PREVIEW_LIMITS } from "@nswp/core";

// packages/sdk/src/glow-walls.ts
import * as THREE27 from "three";
import { hypot as hypot7 } from "@nswp/core";
var GLOW_WALL_HEIGHT = 3.2;
var GLOW_WALL_COLOR = "#1f9dff";
var GLOW_WALL_LANE = 0.6;
var GLOW_WALL_DENSITY = 0.45;
var GLOW_WALL_FADE = [30, 140];
var GLOW_RUN_SHORTEST = 3;
var GLOW_MOTES_MOST = 2e3;
var wallVertex = (
  /* glsl */
  `
  attribute vec2 aAt;
  varying vec2 vAt;
  varying float vDepth;
  void main() {
    vAt = aAt;
    vec4 view = modelViewMatrix * vec4(position, 1.0);
    vDepth = -view.z;
    gl_Position = projectionMatrix * view;
  }
`
);
var wallFragment = (
  /* glsl */
  `
  uniform vec3 uColor;
  uniform float uTime;
  uniform float uHeight;
  uniform float uLit;
  uniform vec2 uFade;
  varying vec2 vAt;
  varying float vDepth;
  float hash(float n) { return fract(sin(n * 127.1) * 43758.5453); }
  void main() {
    float v = vAt.y;
    float m = vAt.x;
    // The glow: brightest at the floor, gone by the top.
    float glow = pow(1.0 - v, 3.0) * 0.2;
    float foot = smoothstep(0.035, 0.0, v * uHeight) * 0.9;
    // Traces: lanes every ${GLOW_WALL_LANE} m, some lit. A lit lane is a thin line, faint where nothing runs on it.
    float lane = floor(m / ${GLOW_WALL_LANE.toFixed(2)});
    float r = hash(lane);
    float lit = step(uLit, r);
    float dx = abs(fract(m / ${GLOW_WALL_LANE.toFixed(2)}) - 0.5) * ${GLOW_WALL_LANE.toFixed(2)};
    float line = smoothstep(0.018, 0.004, dx) * lit;
    // What runs up it: a short bright stretch climbing, at the lane's own pace.
    float p = fract(v * (1.2 + r) - uTime * (0.08 + 0.22 * r) + r * 7.0);
    float run = smoothstep(0.0, 0.05, p) * smoothstep(0.22, 0.05, p);
    // Steps across: a short level stretch from some lit lanes into the next, at the lane's own height.
    float h = 0.08 + 0.5 * hash(lane + 11.0);
    float across = smoothstep(0.012, 0.0, abs(v * uHeight - h * uHeight)) * step(0.5, fract(m / ${GLOW_WALL_LANE.toFixed(2)})) * lit * step(0.7, hash(lane + 3.0));
    float traces = (line * (0.18 + 0.9 * run) + across * 0.35) * pow(1.0 - v, 0.8);
    // Faint level lines across the whole wall, as a grid's, low down.
    float rows = smoothstep(0.01, 0.0, abs(fract(v * uHeight * 2.0) - 0.5) - 0.48) * 0.06 * (1.0 - v);
    float a = glow + foot + traces + rows;
    // Gone into the dark with distance, as the fog takes everything else.
    a *= 1.0 - smoothstep(uFade.x, uFade.y, vDepth);
    gl_FragColor = vec4(uColor * (0.7 + 1.6 * (traces + foot)), a);
  }
`
);
var moteVertex = (
  /* glsl */
  `
  uniform float uTime;
  uniform float uHeight;
  attribute float aSeed;
  varying float vA;
  void main() {
    float rise = fract(aSeed * 13.7 + uTime * (0.03 + 0.05 * fract(aSeed * 7.3)));
    vec3 at = position + vec3(0.0, rise * uHeight, 0.0);
    vec4 view = modelViewMatrix * vec4(at, 1.0);
    vA = sin(rise * 3.14159) * (1.0 - smoothstep(20.0, 60.0, -view.z));
    gl_PointSize = clamp(42.0 / -view.z, 1.0, 4.0);
    gl_Position = projectionMatrix * view;
  }
`
);
var moteFragment = (
  /* glsl */
  `
  uniform vec3 uColor;
  varying float vA;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = 1.0 - smoothstep(0.1, 0.5, length(c));
    gl_FragColor = vec4(uColor, d * vA * 0.7);
  }
`
);
var NOWHERE = () => {
};
var finite = (n) => typeof n === "number" && Number.isFinite(n);
var lengthOf = (run2) => {
  const asked = typeof run2.length === "function" ? run2.length() : run2.length;
  return Math.max(GLOW_RUN_SHORTEST, finite(asked) ? asked : 0);
};
function createGlowWalls(o) {
  const group = new THREE27.Group();
  group.name = "glow-walls";
  const height = finite(o.height) && o.height > 0 ? o.height : GLOW_WALL_HEIGHT;
  const density = finite(o.density) ? Math.min(1, Math.max(0, o.density)) : GLOW_WALL_DENSITY;
  const color = new THREE27.Color(o.color ?? GLOW_WALL_COLOR);
  const motion = o.motion ?? (() => true);
  const time = { value: 0 };
  const fade = new THREE27.Vector2(...o.fade ?? GLOW_WALL_FADE);
  const lit = { value: 1 - density };
  const made2 = [];
  const geos = [];
  const drawnMaterial = new THREE27.ShaderMaterial({
    uniforms: { uColor: { value: color }, uTime: time, uHeight: { value: height }, uLit: lit, uFade: { value: fade } },
    vertexShader: wallVertex,
    fragmentShader: wallFragment,
    transparent: true,
    depthWrite: false,
    blending: THREE27.AdditiveBlending,
    side: THREE27.DoubleSide
  });
  made2.push(drawnMaterial);
  const drawn5 = new THREE27.Mesh(new THREE27.BufferGeometry(), drawnMaterial);
  geos.push(drawn5.geometry);
  drawn5.name = "glow-walls-drawn";
  drawn5.raycast = NOWHERE;
  drawn5.renderOrder = -1;
  const placed = [];
  let walls = 0;
  const wall = (parent, x0, z0, x1, z1) => {
    const length = hypot7(x1 - x0, z1 - z0);
    const at2 = new THREE27.Object3D();
    at2.position.set(x0, 0, z0);
    at2.rotation.y = Math.atan2(-(z1 - z0), x1 - x0);
    at2.scale.x = Math.max(1e-3, length);
    at2.name = "glow-wall";
    parent.add(at2);
    placed.push(at2);
    walls++;
    return at2;
  };
  const corner = new THREE27.Vector3();
  const into = new THREE27.Matrix4();
  let pos = null;
  let along = null;
  const shape = () => {
    const g = drawn5.geometry;
    if (!pos || !along) {
      pos = new THREE27.BufferAttribute(new Float32Array(placed.length * 12), 3);
      along = new THREE27.BufferAttribute(new Float32Array(placed.length * 8), 2);
      g.setAttribute("position", pos);
      g.setAttribute("aAt", along);
      const index = [];
      for (let i = 0; i < placed.length; i++) index.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3);
      g.setIndex(index);
    } else {
      pos.needsUpdate = true;
      along.needsUpdate = true;
    }
    placed.forEach((w, i) => {
      w.updateMatrix();
      into.copy(w.matrix);
      if (w.parent && w.parent !== group) {
        w.parent.updateMatrix();
        into.premultiply(w.parent.matrix);
      }
      const length = w.scale.x;
      [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([u, v], k) => {
        corner.set(u, v * height, 0).applyMatrix4(into);
        pos.setXYZ(i * 4 + k, corner.x, corner.y, corner.z);
        along.setXY(i * 4 + k, u * length, v);
      });
    });
    g.computeBoundingBox();
    g.computeBoundingSphere();
  };
  const moteLines = [];
  for (const s of o.segments ?? []) {
    if (![...s.from, ...s.to].every(finite)) continue;
    wall(group, s.from[0], s.from[1], s.to[0], s.to[1]);
    const len = hypot7(s.to[0] - s.from[0], s.to[1] - s.from[1]) || 1;
    moteLines.push({ x0: s.from[0], z0: s.from[1], x1: s.to[0], z1: s.to[1], ix: -(s.to[1] - s.from[1]) / len, iz: (s.to[0] - s.from[0]) / len, both: true });
  }
  const runs = [];
  for (const run2 of o.runs ?? []) {
    if (![...run2.at, run2.half].every(finite) || run2.half <= 0) continue;
    const frame3 = new THREE27.Group();
    frame3.position.set(run2.at[0], 0, run2.at[1]);
    frame3.rotation.y = THREE27.MathUtils.degToRad(finite(run2.turn) ? run2.turn : 0);
    group.add(frame3);
    const L = lengthOf(run2);
    const sides = [wall(frame3, -run2.half, 0, -run2.half, -L), wall(frame3, run2.half, -L, run2.half, 0)];
    const end = run2.closed ? wall(frame3, -run2.half, -L, run2.half, -L) : void 0;
    runs.push({ run: run2, sides, ...end ? { end } : {}, length: L });
    const along2 = finite(run2.motesAlong) && run2.motesAlong > 0 ? run2.motesAlong : L;
    const a = frame3.rotation.y;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const to = (x, z) => [run2.at[0] + x * c + z * s, run2.at[1] - x * s + z * c];
    for (const side of [-1, 1]) {
      const [x0, z0] = to(side * run2.half, 0);
      const [x1, z1] = to(side * run2.half, -along2);
      const [ix, iz] = [-side * c, side * s];
      moteLines.push({ x0, z0, x1, z1, ix, iz, both: false });
    }
  }
  const lay = (r, L) => {
    r.length = L;
    for (const m of r.sides) m.scale.x = L;
    r.sides[1].position.z = -L;
    if (r.end) r.end.position.z = -L;
  };
  shape();
  if (walls) group.add(drawn5);
  const moteCount = moteLines.length && finite(o.motes) ? Math.min(GLOW_MOTES_MOST, Math.max(0, Math.floor(o.motes))) : 0;
  if (moteCount > 0) {
    const pos2 = new Float32Array(moteCount * 3);
    const seed = new Float32Array(moteCount);
    for (let i = 0; i < moteCount; i++) {
      const line = moteLines[i % moteLines.length];
      const k = i * 0.61803 % 1;
      const out = (0.15 + i * 0.3819 % 1 * 0.35) * (line.both && (i >> 2) % 2 ? -1 : 1);
      pos2[i * 3] = line.x0 + (line.x1 - line.x0) * k + line.ix * out;
      pos2[i * 3 + 1] = 0;
      pos2[i * 3 + 2] = line.z0 + (line.z1 - line.z0) * k + line.iz * out;
      seed[i] = i * 0.7548776662 % 1;
    }
    const geo = new THREE27.BufferGeometry();
    geo.setAttribute("position", new THREE27.BufferAttribute(pos2, 3));
    geo.setAttribute("aSeed", new THREE27.BufferAttribute(seed, 1));
    geos.push(geo);
    const moteColor = o.moteColor !== void 0 ? new THREE27.Color(o.moteColor) : color.clone().lerp(new THREE27.Color(16777215), 0.45);
    const mat = new THREE27.ShaderMaterial({ uniforms: { uTime: time, uHeight: { value: height }, uColor: { value: moteColor } }, vertexShader: moteVertex, fragmentShader: moteFragment, transparent: true, depthWrite: false, blending: THREE27.AdditiveBlending });
    made2.push(mat);
    const points = new THREE27.Points(geo, mat);
    points.frustumCulled = false;
    points.raycast = NOWHERE;
    points.name = "glow-motes";
    group.add(points);
  }
  const pointable = () => {
    let n = 0;
    group.traverse((x) => {
      if ((x.isMesh || x.isPoints) && x.raycast !== NOWHERE) n++;
    });
    return n;
  };
  const following = runs.filter((r) => typeof r.run.length === "function");
  let since = 0;
  let disposed = false;
  return {
    group,
    update(dt) {
      if (disposed) return;
      const step = finite(dt) ? Math.max(0, Math.min(dt, 0.1)) : 0;
      if (motion()) time.value = (time.value + step) % 1e3;
      if (!following.length) return;
      since += step;
      if (since < 0.2) return;
      since = 0;
      let moved = false;
      for (const r of following) {
        const L = lengthOf(r.run);
        if (L !== r.length) {
          lay(r, L);
          moved = true;
        }
      }
      if (moved) shape();
    },
    info: () => ({ walls, lengths: runs.map((r) => Math.round(r.length * 100) / 100), time: time.value, moving: motion(), motes: moteCount, pointable: pointable() }),
    dispose() {
      if (disposed) return;
      disposed = true;
      for (const m of made2) m.dispose();
      for (const g of geos) g.dispose();
      group.removeFromParent();
    }
  };
}

// packages/sdk/src/door-hall.ts
var HALL_DOORS_MOST = { desk: 24, phone: 16, headset: 16 };
var HALL_PICTURES_MOST = { desk: 8, phone: 4, headset: 4 };
var HALL_PICTURE_SIZE = { width: 1024, height: 512 };
var HALL_PICTURES_KEPT = 8;
var HALL_GATES_KEPT = 8;
var HALL_WORDS = {
  see: "See where it leads",
  coming: "More doors are on their way",
  retrying: "Couldn't load more. Trying again.",
  end: "That's all for now"
};
function hallMayShow(door, through) {
  const world = hasEventShape(door.announcement) ? door.announcement : null;
  if (!world) return true;
  if (through !== void 0 && !findable(world, through)) return false;
  const led = typeof through === "string" && LED_THROUGH.includes(through);
  return led || !hasEventShape(door.listedBy) || findable(world, { list: door.listedBy.pubkey });
}
var HALL_WALL_X = 2.75;
var HALL_WALLS_PAST_END = 2.5;
var HALL_WATER_MOST = { desk: 24, phone: 16, headset: 16 };
var HALL_SOFT_SIZE = { width: 256, height: 128 };
var HALL_SOFTS_KEPT = 48;
var HALL_FETCHING = { softs: 3, softS: 8, full: 2, fullS: 20 };
var HALL_PICTURE_HOLD_M = 2;
var HALL_ARRIVING = { gapS: 0.15, settleS: 0.6, rise: 0.25, riseHeadset: 0.08 };
var FIRST = 3;
var SIDE = 2.2;
var FLOOR_HALF = 2.05;
var LEAD_ROWS = 8;
var PLACEHOLDER_ROWS = 2;
var PAGE_MOST = 60;
var hex = (bytes) => [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, "0")).join("");
function pictureStore(o) {
  const kept2 = /* @__PURE__ */ new Map();
  const coming = /* @__PURE__ */ new Map();
  const take = (sha) => {
    const k = kept2.get(sha);
    if (!k) return null;
    kept2.delete(sha);
    k.users++;
    kept2.set(sha, k);
    return k.texture;
  };
  const give = (sha) => {
    const k = kept2.get(sha);
    if (!k) return;
    k.users = Math.max(0, k.users - 1);
    let idle = 0;
    for (const v of kept2.values()) if (v.users === 0) idle++;
    const active = kept2.size - idle;
    const spare2 = o.type === "pano" && active > 0 ? Math.max(0, HALL_PICTURES_MOST.desk - active) : 0;
    for (const [key, v] of kept2) {
      if (idle <= o.keptMost + spare2) break;
      if (v.users > 0) continue;
      kept2.delete(key);
      v.texture.dispose();
      idle--;
    }
  };
  const matches = async (url, sha, bytes) => {
    if (bytes.length > PREVIEW_LIMITS[o.type].bytes) return false;
    const subtle = globalThis.crypto?.subtle;
    if (subtle) return hex(await subtle.digest("SHA-256", bytes)) === sha.toLowerCase();
    return checkPreviewBytes({ url, type: o.type, sha256: sha }, bytes).ok;
  };
  const fetchOne = (picture, fetchFn, giveUpS) => {
    if (!mayFetchUnasked(picture.url)) return Promise.resolve(null);
    const sha = picture.sha256.toLowerCase();
    const was = coming.get(sha);
    if (was) {
      was.wanted++;
      return was.promise;
    }
    const stop = new AbortController();
    const late = setTimeout(() => stop.abort(), giveUpS * 1e3);
    const on2 = { promise: null, wanted: 1, stop, answered: false };
    const promise = (async () => {
      try {
        const res = await fetchFn(picture.url, { credentials: "omit", referrerPolicy: "no-referrer", redirect: "error", signal: stop.signal });
        if (!res.ok) return null;
        on2.answered = true;
        const bytes = new Uint8Array(await res.arrayBuffer());
        if (!await matches(picture.url, sha, bytes)) return null;
        const texture = await decodePanorama(bytes, o.size);
        const average = pictureAverage(texture.image);
        const glow = average ? doorGlowOf(average) : null;
        if (glow) texture.userData.glow = glow;
        if (kept2.has(sha)) {
          texture.dispose();
          return kept2.get(sha).texture;
        }
        kept2.set(sha, { texture, users: 1 });
        give(sha);
        return texture;
      } catch {
        return null;
      } finally {
        clearTimeout(late);
        coming.delete(sha);
      }
    })();
    on2.promise = promise;
    coming.set(sha, on2);
    return promise;
  };
  const release2 = (sha) => {
    const c = coming.get(sha.toLowerCase());
    if (!c) return;
    c.wanted--;
    if (c.wanted <= 0 && !c.answered) c.stop.abort();
  };
  return { kept: kept2, coming, take, give, fetchOne, release: release2 };
}
var full = pictureStore({ keptMost: HALL_PICTURES_KEPT, size: HALL_PICTURE_SIZE, type: "pano" });
var softs = pictureStore({ keptMost: HALL_SOFTS_KEPT, size: HALL_SOFT_SIZE, type: "pano-soft" });
function hallPicturesInfo() {
  return { kept: full.kept.size, idle: [...full.kept.values()].filter((k) => k.users === 0).length, coming: full.coming.size + softs.coming.size, softKept: softs.kept.size };
}
var clean = (text, most) => typeof text === "string" ? [...text.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim()].slice(0, most).join("") : "";
var rowZ = (row) => -(FIRST + row * DOOR_SPACING);
function createDoorHall(o) {
  const group = new THREE28.Group();
  group.name = "door-hall";
  const color = new THREE28.Color(o.color ?? 5032432);
  const textColor = o.textColor ?? "#f2f3f6";
  const frame3 = o.look === "neon" ? "wire" : "alloy";
  const now = o.now ?? (() => Date.now());
  const fetchFn = o.fetch ?? ((...args) => fetch(...args));
  const device = () => o.device?.() ?? "desk";
  const doors2 = [];
  let cursor = null;
  let done = false;
  let asking = false;
  let failures = 0;
  let retryAt = 0;
  let disposed = false;
  const standing = /* @__PURE__ */ new Map();
  const doorAt = /* @__PURE__ */ new Map();
  const asked = /* @__PURE__ */ new Set();
  const windows = /* @__PURE__ */ new Map();
  const pictures = /* @__PURE__ */ new Map();
  const softOf = /* @__PURE__ */ new Map();
  const softGivenUp = /* @__PURE__ */ new Set();
  const fadingOut = [];
  const stillWater = /* @__PURE__ */ new Set();
  const glowing = /* @__PURE__ */ new Set();
  const fresh = /* @__PURE__ */ new Set();
  let nextArrival = 0;
  const arriving = /* @__PURE__ */ new Map();
  const leaving = [];
  let run2 = 0;
  let answered = false;
  const moving = () => o.motion?.() ?? true;
  const keptGates = /* @__PURE__ */ new Map();
  const watchers = /* @__PURE__ */ new Set();
  const pageWatchers = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of [...watchers]) fn();
  };
  const beyond = new THREE28.Group();
  beyond.name = "hall-beyond";
  group.add(beyond);
  let beyondShows = null;
  let beyondWords = null;
  const end = { at: FIRST - DOOR_SPACING / 2, to: FIRST - DOOR_SPACING / 2, from: FIRST - DOOR_SPACING / 2, since: 0, s: 0 };
  const dim = new THREE28.MeshBasicMaterial({ color: color.clone().multiplyScalar(0.22), toneMapped: false });
  const lit = new THREE28.MeshBasicMaterial({ color, toneMapped: false });
  const wallLook = typeof o.walls === "object" && o.walls ? o.walls : {};
  const walls = o.walls ? createGlowWalls({
    ...wallLook,
    color: wallLook.color ?? o.color ?? GLOW_WALL_COLOR,
    runs: [{ at: [0, 0], half: HALL_WALL_X, length: () => end.at + HALL_WALLS_PAST_END }],
    ...o.motion ? { motion: o.motion } : {}
  }) : null;
  if (walls) group.add(walls.group);
  const clearBeyond = () => {
    for (const child of [...beyond.children]) {
      beyond.remove(child);
      const sprite = child;
      if (sprite.isSprite) {
        sprite.material.map?.dispose();
        sprite.material.dispose();
      }
    }
  };
  let ownWords = void 0;
  let ownCleaned = null;
  const wordsFor = (shows) => {
    if (shows === "retrying") return HALL_WORDS.retrying;
    if (shows === "coming") return HALL_WORDS.coming;
    const own2 = o.endWords ? o.endWords(doors2.length) : void 0;
    if (own2 === void 0) return HALL_WORDS.end;
    if (own2 === null) return null;
    if (own2 !== ownWords) {
      ownWords = own2;
      ownCleaned = clean(own2, 40) || null;
    }
    return ownCleaned;
  };
  const drawBeyond = (shows) => {
    const words = wordsFor(shows);
    if (shows === beyondShows && words === beyondWords) return;
    clearBeyond();
    beyondShows = shows;
    beyondWords = words;
    if (shows === "end") {
      const arch = new THREE28.Mesh(wireFrameGeometry(), lit);
      beyond.add(arch);
    } else {
      for (let r = 0; r < PLACEHOLDER_ROWS; r++)
        for (const side of [-1, 1]) {
          const arch = new THREE28.Mesh(wireFrameGeometry(), dim);
          arch.position.set(side * SIDE, 0, -DOOR_SPACING / 2 - r * DOOR_SPACING);
          arch.rotation.y = -side * Math.PI / 2;
          beyond.add(arch);
        }
    }
    if (words) {
      const sign2 = textSprite(words, textColor, 2.6);
      sign2.userData.words = words;
      sign2.position.set(0, PORTAL_HEIGHT + 0.4, shows === "end" ? 0 : -DOOR_SPACING / 2);
      beyond.add(sign2);
    }
  };
  const endTo = (to, s) => {
    if (Math.abs(to - end.to) < 1e-6 && (s > 0 || end.at === to)) return;
    end.from = end.at;
    end.to = to;
    end.since = t;
    end.s = s;
    if (s <= 0) end.at = to;
  };
  const ask = () => {
    if (asking || done || disposed) return;
    asking = true;
    const at2 = cursor;
    const mine = run2;
    void Promise.resolve().then(() => o.feed(at2)).then(
      (page) => {
        if (mine !== run2) return;
        asking = false;
        answered = true;
        if (disposed) return;
        failures = 0;
        const before = doors2.length;
        for (const d of (Array.isArray(page?.doors) ? page.doors : []).slice(0, PAGE_MOST)) {
          const destination = d?.destination;
          if (!destination || typeof destination.url !== "string" && typeof destination.naddr !== "string") continue;
          if (!hallMayShow(d, o.through)) continue;
          doors2.push({
            destination,
            label: clean(d.label, 60) || "A door",
            ...clean(d.why, 80) ? { why: clean(d.why, 80) } : {},
            ...d.picture && typeof d.picture.url === "string" && typeof d.picture.sha256 === "string" ? { picture: { url: d.picture.url, sha256: d.picture.sha256 } } : {},
            ...d.soft && typeof d.soft.url === "string" && typeof d.soft.sha256 === "string" ? { soft: { url: d.soft.url, sha256: d.soft.sha256 } } : {},
            pictureNow: d.pictureNow === true,
            ...hasEventShape(d.announcement) ? { announcement: d.announcement } : {},
            ...hasEventShape(d.listedBy) ? { listedBy: d.listedBy } : {}
          });
        }
        const came = doors2.slice(before);
        if (o.arriving && moving()) {
          for (let i = before; i < doors2.length; i++) fresh.add(i);
          nextArrival = t;
        }
        if (came.length) for (const fn of [...pageWatchers]) fn(came);
        const next = typeof page?.next === "string" && page.next ? page.next : null;
        cursor = next;
        if (next === null) done = true;
        drawEnd();
      },
      () => {
        if (mine !== run2) return;
        asking = false;
        failures++;
        retryAt = now() + Math.min(3e4, 1e3 * 2 ** (failures - 1));
        drawEnd();
      }
    );
  };
  const load = async (index, kind) => {
    const door = doors2[index];
    const slots = kind === "soft" ? softOf : pictures;
    const store = kind === "soft" ? softs : full;
    const picture = kind === "soft" ? door?.soft : door?.picture;
    const slot = slots.get(index);
    if (!picture || !slot || slot.loading || slot.sha) return;
    const sha = picture.sha256.toLowerCase();
    const myRun = run2;
    const show = () => {
      const window2 = windows.get(index);
      if (!window2 || slots.get(index) !== slot || disposed || myRun !== run2) return;
      const texture = store.take(sha);
      if (!texture) return;
      slot.sha = sha;
      setPortalPicture(window2, texture, { fade: PORTAL_PICTURE_FADE_S, layer: kind });
      const gate = standing.get(index);
      const glow = texture.userData.glow;
      if (gate && glow && o.glow !== "accent" && !glowing.has(index)) {
        glowing.add(index);
        gate.setGlow(glow, { fade: moving() ? DOOR_GLOW_FADE_S : 0 });
      }
    };
    if (store.kept.has(sha)) return show();
    slot.loading = true;
    slot.wants = sha;
    try {
      const got = await store.fetchOne(picture, fetchFn, kind === "soft" ? HALL_FETCHING.softS : HALL_FETCHING.fullS);
      if (got) show();
      else if (kind === "soft" && slots.get(index) === slot) softGivenUp.add(sha);
    } finally {
      slot.loading = false;
      slot.wants = null;
    }
  };
  const dropPicture = (index, fade = 0) => {
    const slot = pictures.get(index);
    if (!slot) return;
    pictures.delete(index);
    if (slot.wants) full.release(slot.wants);
    const window2 = windows.get(index);
    if (window2 && slot.sha) setPortalPicture(window2, null, { fade });
    if (slot.sha) {
      if (fade > 0) fadingOut.push({ sha: slot.sha, at: t + fade + 0.05 });
      else full.give(slot.sha);
    }
  };
  const dropSoft = (index) => {
    const slot = softOf.get(index);
    if (!slot) return;
    softOf.delete(index);
    if (slot.wants) softs.release(slot.wants);
    const window2 = windows.get(index);
    if (window2 && slot.sha) setPortalPicture(window2, null, { fade: 0, layer: "soft" });
    if (slot.sha) softs.give(slot.sha);
  };
  const dropWindow = (window2) => {
    if (!window2) return;
    window2.removeFromParent();
    window2.material.dispose();
  };
  const label = (index) => {
    const door = doors2[index];
    const held2 = !!door.picture && !door.pictureNow && !asked.has(index);
    return [door.label, door.why, held2 ? HALL_WORDS.see : ""].filter(Boolean).join("\n");
  };
  const stand = (index) => {
    const door = doors2[index];
    const was = keptGates.get(index);
    keptGates.delete(index);
    const gate = was ?? createPortalGate(door.destination, { label: label(index), color, textColor, frame: frame3 });
    gate.aimed = 0;
    const side = index % 2 === 0 ? -1 : 1;
    gate.group.position.set(side * SIDE, 0, rowZ(Math.floor(index / 2)));
    gate.group.rotation.y = -side * Math.PI / 2;
    group.add(gate.group);
    if (!was) holdUntilWarm(gate.group, { withinMs: WARM.doorsWithinMs });
    standing.set(index, gate);
    doorAt.set(gate, index);
    windows.set(index, gate.showThrough(null, { motion: () => moving() && !stillWater.has(index), field: color, keepPicture: true }));
    if (fresh.has(index) && moving()) {
      const at2 = Math.max(t, nextArrival);
      nextArrival = at2 + HALL_ARRIVING.gapS;
      arriving.set(index, at2);
      pose(gate, 0);
    } else {
      arriving.delete(index);
      pose(gate, 1);
    }
    fresh.delete(index);
  };
  const pose = (gate, k) => {
    const e = k * k * (3 - 2 * k);
    gate.group.visible = k > 0;
    gate.group.scale.set(1, Math.max(1e-3, e), 1);
    gate.group.position.y = (1 - e) * (device() === "headset" ? HALL_ARRIVING.riseHeadset : HALL_ARRIVING.rise);
  };
  const goneNow = [];
  const takeAway = (index, keep) => {
    const gate = standing.get(index);
    if (!gate) return;
    dropPicture(index);
    dropSoft(index);
    dropWindow(windows.get(index));
    windows.delete(index);
    arriving.delete(index);
    pose(gate, 1);
    standing.delete(index);
    if (!keep) doorAt.delete(gate);
    goneNow.push({ gate, index, keep });
  };
  const putAway = () => {
    for (const { gate, index, keep } of goneNow.splice(0)) {
      if (!keep) {
        glowing.delete(index);
        gate.dispose();
        continue;
      }
      gate.group.removeFromParent();
      keptGates.set(index, gate);
    }
    for (const [index, gate] of keptGates) {
      if (keptGates.size <= HALL_GATES_KEPT) break;
      keptGates.delete(index);
      doorAt.delete(gate);
      glowing.delete(index);
      gate.dispose();
    }
  };
  let t = 0;
  let lastRow = 0;
  const drawEnd = () => {
    if (disposed) return;
    const rows = Math.ceil(doors2.length / 2);
    const grew = rows - lastRow;
    lastRow = rows;
    const shows = done ? "end" : failures > 0 ? "retrying" : "coming";
    drawBeyond(shows);
    const to = -(rowZ(lastRow) + DOOR_SPACING / 2);
    const coming = Math.min(Math.abs(grew) * 2, HALL_DOORS_MOST[device()]);
    const travel = o.arriving && moving() ? Math.min(4, coming * HALL_ARRIVING.gapS + HALL_ARRIVING.settleS) : 0;
    endTo(Math.max(FIRST - DOOR_SPACING / 2, to), travel);
  };
  let floorEnd = 0;
  const floorTo = () => done ? -end.to + 0.6 : -end.to - DOOR_SPACING / 2 - (PLACEHOLDER_ROWS - 1) * DOOR_SPACING - 0.4;
  const local3 = new THREE28.Vector3();
  const update = (dt, head2) => {
    if (disposed) return;
    t += Math.max(0, Number.isFinite(dt) ? dt : 0);
    walls?.update(dt);
    group.updateWorldMatrix(true, false);
    local3.copy(head2);
    group.worldToLocal(local3);
    const along = Math.max(0, -local3.z);
    if (end.at !== end.to) {
      const k = end.s <= 0 ? 1 : Math.min(1, (t - end.since) / end.s);
      const e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2;
      end.at = k >= 1 ? end.to : end.from + (end.to - end.from) * e;
    }
    beyond.position.z = -end.at;
    const target = floorTo();
    floorEnd = target <= floorEnd ? target : Math.max(floorEnd, Math.min(target, local3.z - 0.6));
    let settledNow = false;
    for (const [index, since] of arriving) {
      const gate = standing.get(index);
      if (!gate) continue;
      const k = moving() ? THREE28.MathUtils.clamp((t - since) / HALL_ARRIVING.settleS, 0, 1) : 1;
      pose(gate, k);
      if (k >= 1) {
        arriving.delete(index);
        settledNow = true;
      }
    }
    for (let i = leaving.length - 1; i >= 0; i--) {
      const l = leaving[i];
      const k = moving() ? THREE28.MathUtils.clamp(1 - (t - l.at) / HALL_ARRIVING.settleS, 0, 1) : 0;
      pose(l.gate, k);
      if (k <= 0) {
        leaving.splice(i, 1);
        dropWindow(l.window);
        l.gate.dispose();
      }
    }
    const rows = Math.max(1, Math.floor(HALL_DOORS_MOST[device()] / 2));
    const behind = Math.max(1, Math.floor(rows / 4));
    const rowNow = Math.max(0, Math.round((along - FIRST) / DOOR_SPACING));
    const rowsThere = Math.ceil(doors2.length / 2);
    const from = Math.max(0, Math.min(rowNow - behind, rowsThere - rows));
    const to = from + rows - 1;
    if (!asking && !done && failures > 0 && now() >= retryAt) ask();
    else if (!asking && !done && failures === 0 && Math.ceil(doors2.length / 2) - rowNow < LEAD_ROWS + rows) ask();
    let moved = false;
    for (const index of [...standing.keys()]) {
      const row = Math.floor(index / 2);
      if (row < from || row > to) {
        takeAway(index, true);
        moved = true;
      }
    }
    for (let row = from; row <= to; row++)
      for (const index of [row * 2, row * 2 + 1])
        if (index < doors2.length && !standing.has(index)) {
          stand(index);
          moved = true;
        }
    drawEnd();
    const where = new THREE28.Vector3();
    const worldOf = (g) => g.parent === group ? where.copy(g.position).applyMatrix4(group.matrixWorld) : g.getWorldPosition(where);
    const byNear = [...standing.entries()].map(([index, gate]) => ({ index, far: worldOf(gate.group).distanceTo(head2), asked: asked.has(index) })).sort((a, b) => a.asked === b.asked ? a.far - b.far : a.asked ? -1 : 1);
    const moves = o.waterMost ?? HALL_WATER_MOST[device()];
    stillWater.clear();
    byNear.forEach((n, rank) => rank >= moves && stillWater.add(n.index));
    const mayLoad = (index) => doors2[index].pictureNow || asked.has(index);
    let softsComing = [...softOf.values()].filter((s) => s.loading).length;
    let softsWaiting = 0;
    for (const { index } of byNear) {
      const soft = doors2[index].soft;
      if (!soft || !mayLoad(index) || softGivenUp.has(soft.sha256.toLowerCase())) continue;
      const slot = softOf.get(index);
      if (slot?.sha) continue;
      softsWaiting++;
      if (slot || softsComing >= HALL_FETCHING.softs) continue;
      softOf.set(index, { sha: null, loading: false, wants: null });
      softsComing++;
      void load(index, "soft");
    }
    const most = HALL_PICTURES_MOST[device()];
    const fullOk = (index) => !!doors2[index].picture && mayLoad(index) && ((o.sharpen ?? "near") === "near" || !doors2[index].soft || asked.has(index));
    const wanted = byNear.filter((n) => fullOk(n.index));
    const edge2 = wanted.length ? wanted[Math.min(most, wanted.length) - 1].far : 0;
    const keep = /* @__PURE__ */ new Set();
    for (const n of wanted) if (keep.size < most && pictures.get(n.index)?.sha && (n.asked || n.far <= edge2 + HALL_PICTURE_HOLD_M)) keep.add(n.index);
    for (const n of wanted) if (keep.size < most && !keep.has(n.index)) keep.add(n.index);
    const near2 = wanted.filter((n) => keep.has(n.index));
    for (const index of [...pictures.keys()]) if (!keep.has(index)) dropPicture(index, PORTAL_PICTURE_FADE_S);
    let fullComing = [...pictures.values()].filter((p) => p.loading).length;
    if (softsWaiting === 0)
      for (const n of near2) {
        if (pictures.has(n.index)) continue;
        if (fullComing >= HALL_FETCHING.full) break;
        pictures.set(n.index, { sha: null, loading: false, wants: null });
        fullComing++;
        void load(n.index, "full");
      }
    for (let i = fadingOut.length - 1; i >= 0; i--)
      if (t >= fadingOut[i].at) {
        full.give(fadingOut[i].sha);
        fadingOut.splice(i, 1);
      }
    for (const gate of standing.values()) gate.update(t, dt);
    if (moved || settledNow) changed();
    putAway();
  };
  const floorPoint = new THREE28.Vector3();
  const onFloor = (x, z, through) => {
    if (disposed) return false;
    const p = group.worldToLocal(floorPoint.set(x, 0, z));
    if (!(p.z <= FIRST && p.z >= Math.min(floorEnd, floorTo()))) return false;
    if (Math.abs(p.x) < FLOOR_HALF) return true;
    if (!through || Math.abs(p.x) > SIDE + 0.1) return false;
    const row = Math.round((-p.z - FIRST) / DOOR_SPACING);
    const index = row * 2 + (p.x > 0 ? 1 : 0);
    const gate = standing.get(index);
    if (!gate || arriving.has(index) || Math.abs(p.z - rowZ(row)) >= 0.6) return false;
    for (let o2 = gate.group; o2; o2 = o2.parent) if (!o2.visible) return false;
    return true;
  };
  return {
    group,
    canStand: (x, z) => onFloor(x, z, false),
    canStandThrough: (x, z) => onFloor(x, z, true),
    update,
    // Only doorways that have settled: one still drawing in can't be pressed or walked into.
    gates: () => [...standing.entries()].filter(([index]) => !arriving.has(index)).map(([, gate]) => gate),
    onGates(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    },
    onPage(fn) {
      pageWatchers.add(fn);
      return () => void pageWatchers.delete(fn);
    },
    doorOf: (gate) => {
      const index = doorAt.get(gate);
      return index === void 0 ? null : doors2[index] ?? null;
    },
    seeWhereItLeads(gate) {
      const index = doorAt.get(gate);
      if (index === void 0 || asked.has(index) || !doors2[index]?.picture) return;
      asked.add(index);
      gate.setLabel(label(index));
      if (!pictures.has(index)) {
        pictures.set(index, { sha: null, loading: false, wants: null });
        void load(index, "full");
      }
      if (doors2[index].soft && !softOf.has(index)) {
        softOf.set(index, { sha: null, loading: false, wants: null });
        void load(index, "soft");
      }
    },
    again() {
      if (disposed) return;
      run2++;
      for (const index of [...standing.keys()]) {
        const gate = standing.get(index);
        dropPicture(index);
        dropSoft(index);
        const window2 = windows.get(index) ?? null;
        windows.delete(index);
        standing.delete(index);
        doorAt.delete(gate);
        const was = arriving.get(index);
        arriving.delete(index);
        const k = was === void 0 ? 1 : THREE28.MathUtils.clamp((t - was) / HALL_ARRIVING.settleS, 0, 1);
        if (moving() && k > 0) leaving.push({ gate, window: window2, at: t - (1 - k) * HALL_ARRIVING.settleS });
        else {
          dropWindow(window2);
          gate.dispose();
        }
      }
      for (const gate of keptGates.values()) gate.dispose();
      keptGates.clear();
      doorAt.clear();
      for (const l of leaving) doorAt.delete(l.gate);
      doors2.length = 0;
      asked.clear();
      fresh.clear();
      pictures.clear();
      softOf.clear();
      glowing.clear();
      cursor = null;
      done = false;
      asking = false;
      failures = 0;
      retryAt = 0;
      answered = false;
      changed();
      drawEnd();
      ask();
    },
    info: () => ({
      doors: doors2.length,
      gates: standing.size,
      pictures: [...pictures.values()].filter((p) => !!p.sha).length,
      softs: [...softOf.values()].filter((p) => !!p.sha).length,
      still: [...standing.keys()].filter((index) => stillWater.has(index)).length,
      asking,
      state: done ? "done" : asking ? "asking" : failures > 0 ? "retrying" : "more",
      says: beyondWords,
      to: lastRow,
      arriving: arriving.size,
      end: { at: Math.round(end.at * 1e3) / 1e3, to: Math.round(end.to * 1e3) / 1e3 },
      walls: walls ? walls.info() : null,
      settled: answered && arriving.size === 0 && leaving.length === 0 && end.at === end.to && !asking,
      time: Math.round(t * 1e3) / 1e3
    }),
    dispose() {
      if (disposed) return;
      disposed = true;
      for (const index of [...standing.keys()]) takeAway(index, false);
      changed();
      putAway();
      for (const l of leaving.splice(0)) {
        dropWindow(l.window);
        l.gate.dispose();
      }
      for (const f of fadingOut.splice(0)) full.give(f.sha);
      for (const gate of keptGates.values()) gate.dispose();
      keptGates.clear();
      doorAt.clear();
      clearBeyond();
      walls?.dispose();
      dim.dispose();
      lit.dispose();
      group.removeFromParent();
      watchers.clear();
      pageWatchers.clear();
    }
  };
}

// packages/sdk/src/follow-hall.ts
import { decodeNaddr as decodeNaddr2, LIMITS, parseListEvent, parseManifest, parseWorldEvent, shortNpub as shortNpub4, verifyEvent as verifyEvent3, verifyOrigin, wellKnownUrl, worldOffers, WORLD_KIND } from "@nswp/core";

// packages/sdk/src/door-ratings.ts
import { DEFAULT_RELAYS as DEFAULT_RELAYS4, queryRelays as queryRelays3, RATING_KIND, tallyMark, tallyRatings, worldCoordinate } from "@nswp/core";
var FRESH_MS2 = 5 * 6e4;
function createDoorRatings(opts) {
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays3;
  const doors2 = new Map(opts.doors.map((d) => [worldCoordinate(d.world), d.url]).filter(([world]) => world));
  const watchers = /* @__PURE__ */ new Set();
  let events = [];
  let asked = 0;
  let askedFor = null;
  const tally = (worldIn) => {
    const world = worldCoordinate(worldIn);
    const me = opts.me();
    const url = doors2.get(world);
    if (!me || !url || events.length === 0) return null;
    const got = tallyRatings(events, { world, counted: opts.counted() ?? [], me, worldUrl: url });
    return got.count ? got : null;
  };
  return {
    async load(fresh = false) {
      const me = opts.me();
      if (!me || doors2.size === 0) {
        if (events.length || askedFor) {
          events = [];
          askedFor = null;
          asked = 0;
          for (const fn of watchers) fn();
        }
        return;
      }
      if (!fresh && askedFor === me && now() - asked < FRESH_MS2) return;
      asked = now();
      askedFor = me;
      const mine = asked;
      await askSoon({ kinds: [RATING_KIND], "#a": [...doors2.keys()], limit: 500 }, { own: [], usual: opts.relays ?? DEFAULT_RELAYS4, query, timeoutMs: 4e3, now }, (got) => {
        if (opts.me() !== me || askedFor !== me || asked !== mine) return;
        const byId = new Map((got?.events ?? []).filter((e) => e.kind === RATING_KIND).map((e) => [e.id, e]));
        events = [...byId.values()];
        for (const fn of watchers) fn();
      });
    },
    tally,
    mark: (world) => tallyMark(tally(world)),
    words(world) {
      const t = tally(world);
      if (!t) return "";
      const others = t.count - (t.mine ? 1 : 0);
      const stars = `${t.average.toFixed(1)} of 5`;
      if (t.mine && others === 0) return `You gave it ${t.mine} of 5`;
      const them = `${others} ${others === 1 ? "person" : "people"} you follow`;
      return `Rated ${stars}, by ${t.mine ? `you and ${them}` : them}`;
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    }
  };
}

// packages/sdk/src/follow-hall.ts
var HALL_SECTION = "Doors here";
var SITE_CHECK_KEPT_MS = 24 * 60 * 60 * 1e3;
var placeOf = (door) => {
  try {
    if (door.destination.naddr) {
      const a = decodeNaddr2(door.destination.naddr);
      return a.kind === WORLD_KIND ? `${WORLD_KIND}:${a.pubkey}:${a.identifier}` : null;
    }
  } catch {
  }
  return null;
};
var sameUrl = (a, b) => {
  try {
    return new URL(a).href === new URL(b).href;
  } catch {
    return false;
  }
};
function checkHallDoor(door) {
  let world = null;
  if (door.announcement && verifyEvent3(door.announcement)) {
    const read = parseWorldEvent(door.announcement);
    const named = placeOf(door);
    if (read.ok && (door.destination.url && sameUrl(door.destination.url, read.value.url) || named && named === read.value.coordinate)) world = read.value;
  }
  const coordinate = world?.coordinate ?? placeOf(door);
  let listedBy = null;
  if (coordinate && door.listedBy && verifyEvent3(door.listedBy)) {
    const list = parseListEvent(door.listedBy, { requireSigned: true });
    if (list.ok && list.value.worlds.includes(coordinate)) listedBy = shortNpub4(door.listedBy.pubkey);
  }
  const offers = world ? worldOffers(world) : null;
  return { world, coordinate, offers, listedBy };
}
function followHall(hall, page) {
  const now = page.now ?? (() => Date.now());
  const fetchFn = page.fetch ?? ((...args) => fetch(...args));
  const store = (() => {
    if (page.storage !== void 0) return page.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  })();
  const followed = /* @__PURE__ */ new Set();
  const checks = /* @__PURE__ */ new WeakMap();
  const ratingsOf = /* @__PURE__ */ new WeakMap();
  const ids = /* @__PURE__ */ new WeakMap();
  let nextId = 0;
  let stopped = false;
  const checkOf = (door) => {
    let c = checks.get(door);
    if (!c) checks.set(door, c = checkHallDoor(door));
    return c;
  };
  const siteKey = (world) => `nswp:site-vouched:${world.coordinate ?? world.url}`;
  const keptAnswer = (world) => {
    try {
      const kept2 = JSON.parse(store?.getItem(siteKey(world)) ?? "null");
      return kept2 && typeof kept2.verified === "boolean" && typeof kept2.at === "number" && now() - kept2.at < SITE_CHECK_KEPT_MS ? kept2.verified : null;
    } catch {
      return null;
    }
  };
  const doorOf = (gate) => hall.doorOf(gate);
  const dress = (gate) => {
    const door = doorOf(gate);
    if (!door) return;
    const c = checkOf(door);
    if (c.offers) gate.setOffers(c.offers);
    if (c.world?.category) gate.setCategory(c.world.category);
    if (c.world) gate.setItems(c.world);
    const ratings = ratingsOf.get(door);
    if (ratings && c.coordinate) gate.setRating(ratings.mark(c.coordinate));
  };
  const sync = () => {
    if (stopped) return;
    const standing = new Set(hall.gates());
    for (const gate of [...followed]) {
      if (standing.has(gate)) continue;
      followed.delete(gate);
      page.drop(gate);
    }
    for (const gate of standing) {
      if (followed.has(gate)) continue;
      followed.add(gate);
      ids.set(gate, `hall-${++nextId}`);
      dress(gate);
      page.add(gate);
    }
    menu.refresh();
  };
  const onPage = (doors2) => {
    if (!page.ratings || stopped) return;
    const known = doors2.map((d) => ({ door: d, c: checkOf(d) })).filter((d) => d.c.coordinate);
    if (!known.length) return;
    const ratings = createDoorRatings({
      doors: known.map((d) => ({ world: d.c.coordinate, url: d.c.world?.url ?? d.door.destination.url ?? "" })),
      me: page.ratings.me,
      counted: page.ratings.counted,
      ...page.ratings.relays ? { relays: page.ratings.relays } : {},
      ...page.ratings.query ? { query: page.ratings.query } : {}
    });
    for (const d of known) ratingsOf.set(d.door, ratings);
    ratings.onChange(() => {
      for (const gate of followed) if (known.some((d) => d.door === doorOf(gate))) dress(gate);
    });
    void ratings.load();
  };
  const asked = /* @__PURE__ */ new WeakSet();
  const checking = /* @__PURE__ */ new WeakSet();
  const answers = /* @__PURE__ */ new WeakMap();
  const vouchedOf = (door) => {
    const c = checkOf(door);
    const answer = answers.get(door) ?? (c.world ? keptAnswer(c.world) : null);
    if (answer === true) return "verified";
    if (c.listedBy) return "listed";
    return answer === false ? "not-verified" : "unchecked";
  };
  const gateById = (id) => [...followed].find((g) => ids.get(g) === id) ?? null;
  const menu = addDoorControls(page.controls, {
    section: "hall-doors",
    label: page.section ?? HALL_SECTION,
    doors: () => [...followed].flatMap((gate) => {
      const door = doorOf(gate);
      if (!door) return [];
      const c = checkOf(door);
      return [{ id: ids.get(gate), title: door.label, url: c.world?.url ?? door.destination.url ?? "A world on Nostr", vouched: vouchedOf(door), listedBy: c.listedBy, offers: c.offers }];
    }),
    travel: (d) => {
      const gate = gateById(d.id);
      if (gate) page.travel(gate);
    },
    also: (d) => {
      const gate = gateById(d.id);
      const door = gate ? doorOf(gate) : null;
      if (!gate || !door) return [];
      const c = checkOf(door);
      const out = [];
      if (door.picture && !door.pictureNow && !asked.has(door))
        out.push({ id: `hall-see-${d.id}`, icon: "turn", label: HALL_WORDS.see, act: () => (asked.add(door), hall.seeWhereItLeads(gate), menu.refresh()) });
      if (c.world && answers.get(door) === void 0 && keptAnswer(c.world) === null)
        out.push({ id: `hall-check-${d.id}`, icon: "check", label: checking.has(door) ? "Checking this site\u2026" : "Check this site", act: () => void checkSite(gate) });
      return out;
    }
  });
  const checkSite = async (gate) => {
    const door = doorOf(gate);
    const world = door ? checkOf(door).world : null;
    if (!door || !world || checking.has(door)) return null;
    const kept2 = keptAnswer(world);
    if (kept2 !== null) return kept2;
    checking.add(door);
    menu.refresh();
    let verified = false;
    try {
      const at2 = wellKnownUrl(world.url);
      if (!mayFetchUnasked(at2)) throw new Error("not a public site");
      const res = await fetchFn(at2, { credentials: "omit", referrerPolicy: "no-referrer", redirect: "error" });
      if (res.ok) {
        const text = await res.text();
        const bytes = new TextEncoder().encode(text).length;
        if (bytes <= LIMITS.manifestBytes) {
          const manifest = parseManifest(JSON.parse(text), { byteLength: bytes });
          verified = manifest.ok && verifyOrigin(world, manifest.value, at2).verified;
        }
      }
    } catch {
      verified = false;
    }
    checking.delete(door);
    answers.set(door, verified);
    try {
      store?.setItem(siteKey(world), JSON.stringify({ verified, at: now() }));
    } catch {
    }
    menu.refresh();
    return verified;
  };
  const stopGates = hall.onGates(sync);
  const stopPages = hall.onPage(onPage);
  sync();
  return {
    checked(gate) {
      const door = doorOf(gate);
      if (!door) return null;
      const c = checkOf(door);
      return { ...c, vouched: answers.get(door) ?? (c.world ? keptAnswer(c.world) : null) };
    },
    checkSite,
    stop() {
      if (stopped) return;
      stopped = true;
      stopGates();
      stopPages();
      for (const gate of [...followed]) page.drop(gate);
      followed.clear();
      menu.refresh();
    }
  };
}

// packages/sdk/src/grab-early.ts
function createEarlyGrabs() {
  let input = null;
  const waiting = /* @__PURE__ */ new Set();
  return {
    begin(to) {
      input = to;
      for (const give of waiting) give(to);
      waiting.clear();
    },
    grabbable(object, options) {
      if (input) return input.grabbable(object, options);
      let back3 = null;
      const give = (to) => void (back3 = to.grabbable(object, options));
      waiting.add(give);
      return () => {
        waiting.delete(give);
        back3?.();
      };
    },
    letGo: (object) => input?.letGo(object) ?? false
  };
}

// packages/sdk/src/input.ts
import * as THREE29 from "three";

// packages/sdk/src/actions.ts
import { hypot as hypot8 } from "@nswp/core";
var NO_PAD = { stick: [0, 0], from: "none", trigger: 0, squeeze: 0, primary: false, secondary: false, press: false };
function deadzone(x, y, inner = 0.2) {
  if (!Number.isFinite(x) || !Number.isFinite(y)) return [0, 0];
  const far = hypot8(x, y);
  if (far <= inner) return [0, 0];
  const scale = Math.min(1, (far - inner) / (1 - inner)) / far;
  return [x * scale, y * scale];
}
function readPad(pad) {
  if (!pad) return NO_PAD;
  const button = (i) => pad.buttons[i];
  const value = (i) => {
    const b = button(i);
    if (!b) return 0;
    return b.value > 0 ? Math.min(1, b.value) : b.pressed ? 1 : 0;
  };
  const axis = (i) => Number.isFinite(pad.axes[i]) ? pad.axes[i] : 0;
  const hasStick = pad.axes.length >= 4;
  const hasTouchpad = !!button(2);
  let stick = [0, 0];
  let from = "none";
  if (hasStick) {
    stick = deadzone(axis(2), -axis(3));
    from = "thumbstick";
  } else if (pad.axes.length >= 2 && !hasTouchpad) {
    stick = deadzone(axis(0), -axis(1));
    from = "thumbstick";
  }
  if (stick[0] === 0 && stick[1] === 0 && hasTouchpad) {
    const touch = deadzone(axis(0), -axis(1), 0.3);
    if (button(2).pressed && (touch[0] !== 0 || touch[1] !== 0)) {
      stick = touch;
      from = "touchpad";
    } else if (!hasStick) from = "touchpad";
  }
  return { stick, from, trigger: value(0), squeeze: value(1), primary: !!button(4)?.pressed, secondary: !!button(5)?.pressed, press: from === "thumbstick" && !!button(3)?.pressed };
}
var DEFAULT_COMFORT = { move: "smooth", turn: "smooth", turnStep: 30, narrow: false, fade: false, moveHand: "left" };
var CASUAL_COMFORT = { move: "steps", turn: "steps", narrow: true, fade: true };
var INTENSE_COMFORT = { move: "smooth", turn: "smooth", narrow: false, fade: false };
var isIntense = (comfort) => comfort.move === "smooth" && comfort.turn === "smooth";
function cleanComfort(input) {
  const out = {};
  if (!input || typeof input !== "object") return out;
  const c = input;
  if (c.move === "steps" || c.move === "smooth") out.move = c.move;
  if (c.turn === "steps" || c.turn === "smooth") out.turn = c.turn;
  if (c.turnStep === 30 || c.turnStep === 45 || c.turnStep === 90) out.turnStep = c.turnStep;
  if (typeof c.narrow === "boolean") out.narrow = c.narrow;
  if (typeof c.fade === "boolean") out.fade = c.fade;
  if (c.moveHand === "left" || c.moveHand === "right") out.moveHand = c.moveHand;
  return out;
}
var KEY2 = "nswp:comfort";
function loadComfort() {
  try {
    return { ...DEFAULT_COMFORT, ...cleanComfort(JSON.parse(globalThis.localStorage?.getItem(KEY2) ?? "{}")) };
  } catch {
    return { ...DEFAULT_COMFORT };
  }
}
function hasComfort() {
  try {
    return globalThis.localStorage?.getItem(KEY2) !== null && globalThis.localStorage?.getItem(KEY2) !== void 0;
  } catch {
    return false;
  }
}
function saveComfort(comfort) {
  try {
    globalThis.localStorage?.setItem(KEY2, JSON.stringify(cleanComfort(comfort)));
  } catch {
  }
}
var WALK_SPEED = 1.8;
var RUN_FACTOR = RUN;
var TURN_SPEED = 110;
var BACK_STEP = 1;
var FADE_S = 0.12;
var PUSH = 0.6;
var LET_GO = 0.3;
function stickRoles(pads, moveHand) {
  const sticks = pads.filter((p) => p.pad.from !== "none");
  const roles = /* @__PURE__ */ new Map();
  if (sticks.length === 1) roles.set(sticks[0].index, "both");
  else if (sticks.length >= 2) {
    const mover = sticks.find((p) => p.hand === moveHand) ?? sticks[0];
    for (const p of sticks) roles.set(p.index, p === mover ? "move" : "turn");
  }
  return roles;
}
var Locomotion = class {
  turned = /* @__PURE__ */ new Set();
  forward = /* @__PURE__ */ new Set();
  backward = /* @__PURE__ */ new Set();
  /** Each controller's B or Y as it was last frame: a press is its going down, read for each hand by itself. */
  secondaryWas = /* @__PURE__ */ new Map();
  /** The hand whose B or Y went down as the menu and is still held: that one press is the summons, held. */
  menuHand = null;
  jumpDown = false;
  heldMenu = createHeldButton();
  /** Running, once the moving stick is pressed in, until that stick comes back to rest. */
  running = false;
  /**
   * `holding` is the slot of the hand that holds something now, or -1: its B or Y is the item's second press. Left
   * out, or -1 (nothing held, or the console open, where it still closes the console), B or Y on either hand is the
   * menu, as it always was.
   */
  frame(dt, pads, comfort, holding = -1) {
    const intent = { turn: 0, walk: [0, 0], stepFrom: [], aiming: [], menu: false, upper: [], second: [], jump: false, summon: false, running: false, narrow: 0 };
    let pushed = false;
    const roles = stickRoles(pads, comfort.moveHand);
    const seen = /* @__PURE__ */ new Set();
    let sliding = false;
    for (const p of pads) {
      seen.add(p.index);
      const role = roles.get(p.index);
      if (!role) continue;
      const [x, y] = p.pad.stick;
      if (role !== "move") {
        if (comfort.turn === "smooth") {
          if (x !== 0) {
            intent.turn -= x * TURN_SPEED * dt;
            sliding = true;
          }
        } else if (Math.abs(x) >= PUSH && Math.abs(x) > Math.abs(y)) {
          if (!this.turned.has(p.index)) {
            this.turned.add(p.index);
            intent.turn += x > 0 ? -comfort.turnStep : comfort.turnStep;
          }
        } else if (Math.abs(x) < LET_GO) this.turned.delete(p.index);
      }
      if (comfort.move === "smooth" && role !== "turn") {
        const strafe = role === "both" ? 0 : x;
        if (strafe !== 0 || y !== 0) {
          pushed = true;
          if (p.pad.press) this.running = true;
          const pace = WALK_SPEED * (this.running ? RUN_FACTOR : 1) * dt / Math.max(1, hypot8(strafe, y));
          intent.walk[0] += strafe * pace;
          intent.walk[1] += y * pace;
          sliding = true;
        }
      } else if (comfort.move === "steps") {
        if (y >= PUSH && Math.abs(y) >= Math.abs(x)) this.forward.add(p.index);
        else if (y < LET_GO && this.forward.delete(p.index)) intent.stepFrom.push(p.index);
        if (this.forward.has(p.index)) intent.aiming.push(p.index);
        if (y <= -PUSH && Math.abs(y) > Math.abs(x)) {
          if (!this.backward.has(p.index)) {
            this.backward.add(p.index);
            intent.walk[1] -= BACK_STEP;
          }
        } else if (y > -LET_GO) this.backward.delete(p.index);
      }
    }
    for (const set of [this.turned, this.forward, this.backward]) for (const i of set) if (!seen.has(i) || !roles.has(i)) set.delete(i);
    if (!pushed) this.running = false;
    intent.running = this.running;
    for (const p of pads) {
      const now = p.pad.secondary;
      const was = this.secondaryWas.get(p.index) ?? false;
      this.secondaryWas.set(p.index, now);
      if (!now || was) continue;
      if (p.index === holding) intent.second.push(p.index);
      else {
        intent.menu = true;
        intent.upper.push(p.index);
        this.menuHand ??= p.index;
      }
    }
    for (const i of [...this.secondaryWas.keys()]) if (!seen.has(i)) this.secondaryWas.delete(i);
    const menuHeld = this.menuHand !== null && pads.some((p) => p.index === this.menuHand && p.pad.secondary);
    if (!menuHeld) this.menuHand = null;
    intent.summon = this.heldMenu(menuHeld, dt);
    const jump = pads.some((p) => p.pad.primary);
    intent.jump = jump && !this.jumpDown;
    this.jumpDown = jump;
    intent.narrow = sliding && comfort.narrow ? 1 : 0;
    return intent;
  }
};

// packages/sdk/src/comfort-controls.ts
var MOVE_NOTE = {
  says: "You walk and turn smoothly with the sticks. If that makes you feel unwell, move in steps: point at the floor to step there, and turn a notch at a time. Moving, in this menu, changes it whenever you like.",
  steps: "Move in steps instead",
  smooth: "Keep moving smoothly",
  stays: 15
};
function keepComfort(o) {
  const came = arrivedSettings();
  let answered = came.headset !== void 0 || hasComfort() || o.arrivedIntense === true;
  let comfort = { ...loadComfort(), ...came.headset === "intense" ? INTENSE_COMFORT : came.headset === "casual" ? CASUAL_COMFORT : {}, ...came.turn !== void 0 ? { turnStep: came.turn } : {}, ...came.hand !== void 0 ? { moveHand: came.hand } : {}, ...came.narrow !== void 0 ? { narrow: came.narrow } : {}, ...came.fade !== void 0 ? { fade: came.fade } : {} };
  if (came.turn !== void 0 || came.hand !== void 0 || came.narrow !== void 0 || came.fade !== void 0 || came.headset !== void 0) saveComfort(comfort);
  reportSettings("hands", () => ({ turn: comfort.turnStep, hand: comfort.moveHand, narrow: comfort.narrow, fade: comfort.fade, ...answered ? { headset: isIntense(comfort) ? "intense" : "casual" } : {} }), (now) => {
    const patch = { ...now.headset === "intense" ? INTENSE_COMFORT : now.headset === "casual" ? CASUAL_COMFORT : {}, ...now.turn !== void 0 ? { turnStep: now.turn } : {}, ...now.hand !== void 0 ? { moveHand: now.hand } : {}, ...now.narrow !== void 0 ? { narrow: now.narrow } : {}, ...now.fade !== void 0 ? { fade: now.fade } : {} };
    if (now.headset !== void 0) answered = true;
    if (Object.keys(patch).length) setComfort(patch, true);
  });
  const stops = [];
  const setComfort = (patch, keep = false) => {
    comfort = { ...comfort, ...cleanComfort(patch) };
    if (keep) {
      saveComfort(comfort);
      answered = true;
    }
  };
  if (o.arrivedIntense && !isIntense(comfort)) setComfort(INTENSE_COMFORT, true);
  if (o.controls) {
    const controls = o.controls;
    let headset = false;
    void navigator.xr?.isSessionSupported("immersive-vr").then((ok) => {
      headset = ok;
      controls.addSection({ id: "moving", label: "Moving", icon: "step", note });
    }).catch(() => {
    });
    const hidden = () => !headset;
    const note = () => comfort.move === "steps" ? "With a controller: push a stick forward, point at the floor and let go to step there. Flick the other stick to turn. Squeeze the grip to pick things up. Pointing and selecting does everything too." : "With a controller: one stick walks, the other turns. If it makes you feel unwell, go back to stepping: it is the comfortable way.";
    controls.addSection({ id: "moving", label: "Moving", icon: "step", note });
    const change = (patch) => {
      setComfort(patch, true);
      controls.addSection({ id: "moving", label: "Moving", icon: "step", note });
    };
    controls.add(
      {
        // One switch for the two ways of moving in a headset. The settings under it are what it sets, and can
        // each be changed afterwards.
        id: "move-style",
        section: "moving",
        icon: "motion",
        hidden,
        on: () => isIntense(comfort),
        label: () => `${o.presenting() ? "How you move" : "In a headset"}: ${isIntense(comfort) ? "intense" : "casual"}`,
        short: "Style",
        act: () => {
          const intense = !isIntense(comfort);
          change(intense ? INTENSE_COMFORT : CASUAL_COMFORT);
          controls.say(
            intense ? "Intense: one stick walks, the other turns, smoothly, with the whole view. If it makes you feel unwell, go back to casual." : "Casual: point at the floor to step there, and turn a notch at a time. The comfortable way."
          );
        }
      },
      { id: "move-mode", section: "moving", icon: "step", hidden, on: () => comfort.move === "smooth", label: () => comfort.move === "steps" ? "Moving in steps. Walk smoothly instead" : "Walking smoothly. Move in steps instead", short: "Walk", act: () => change({ move: comfort.move === "steps" ? "smooth" : "steps" }) },
      {
        id: "turn-mode",
        section: "moving",
        icon: "turn",
        hidden,
        on: () => comfort.turn === "smooth",
        label: () => comfort.turn === "smooth" ? "Turning smoothly. Turn in steps instead" : `Turning ${comfort.turnStep}\xB0 at a time. Change`,
        short: "Turn",
        // In steps of 30, then 45, then 90, then smoothly, and round again.
        act: () => change(comfort.turn === "smooth" ? { turn: "steps", turnStep: 30 } : comfort.turnStep === 30 ? { turnStep: 45 } : comfort.turnStep === 45 ? { turnStep: 90 } : { turn: "smooth" })
      },
      { id: "move-hand", section: "moving", icon: "motion", hidden, label: () => `The ${comfort.moveHand} stick moves you. Swap hands`, short: "Hands", act: () => change({ moveHand: comfort.moveHand === "left" ? "right" : "left" }) },
      {
        id: "move-narrow",
        section: "moving",
        icon: "look",
        hidden: () => hidden() || comfort.move === "steps" && comfort.turn === "steps",
        on: () => comfort.narrow,
        label: () => comfort.narrow ? "The view narrows while you move. Turn that off" : "Narrow the view while you move",
        short: "Narrow",
        act: () => change({ narrow: !comfort.narrow })
      },
      {
        // A jump the kit makes (a step, being stepped aside) fades to black and back: casual's default, intense's not.
        id: "move-fade",
        section: "moving",
        icon: "look",
        hidden,
        on: () => comfort.fade,
        label: () => comfort.fade ? "The view fades when you step. Turn that off" : "Fade the view when you step",
        short: "Fade",
        act: () => change({ fade: !comfort.fade })
      }
    );
    let telling = false;
    let menuUsed = false;
    let goesBy;
    const keepAsIs = () => {
      if (!answered) setComfort(INTENSE_COMFORT, true);
    };
    const noteDone = () => {
      telling = false;
      clearTimeout(goesBy);
      controls.signal("hide:how-you-move");
    };
    const answer = (intense) => {
      if (!telling) return;
      setComfort(intense ? INTENSE_COMFORT : CASUAL_COMFORT, true);
      controls.say(intense ? "Moving smoothly. You can change it in Moving." : "Casual: point at the floor to step there, and turn a notch at a time. You can change it in Moving.");
      noteDone();
    };
    controls.addSection({ id: "how-you-move", label: "How you move", icon: "motion", note: () => telling ? MOVE_NOTE.says : "" });
    controls.add(
      { id: "how-casual", section: "how-you-move", icon: "step", hidden: () => !telling, label: MOVE_NOTE.steps, act: () => answer(false) },
      { id: "how-intense", section: "how-you-move", icon: "motion", hidden: () => !telling, label: MOVE_NOTE.smooth, act: () => answer(true) }
    );
    let toldAt = 0;
    const stopTelling = controls.onSignal((name) => {
      if (!telling) return;
      if (name === "menuUsed") menuUsed = true;
      else if (name === "menuClose" && o.presenting() && performance.now() - toldAt > 1500) keepAsIs(), noteDone();
      else if (name === "menuClose" && !o.presenting() && answered) noteDone();
    });
    const tell = () => {
      if (answered || telling || !mayAskHowTheyMove()) return;
      telling = true;
      menuUsed = false;
      toldAt = performance.now();
      controls.signal("show:how-you-move");
      goesBy = setTimeout(() => {
        keepAsIs();
        if (!menuUsed) noteDone();
      }, MOVE_NOTE.stays * 1e3);
    };
    const stopStart = o.onSessionStart?.(tell);
    stops.push(() => {
      stopStart?.();
      stopTelling();
      clearTimeout(goesBy);
    });
  }
  return {
    get comfort() {
      return comfort;
    },
    setComfort,
    dispose() {
      for (const stop of stops.splice(0)) stop();
    }
  };
}

// packages/sdk/src/throw.ts
import { hypot3 as hypot34, SEND_FLIGHT_LIMITS } from "@nswp/core";
var THROW_WINDOW = 0.1;
var THROW_MOST = SEND_FLIGHT_LIMITS.speed;
var SPIN_MOST = 40;
var HAND_SAMPLES_KEPT = 16;
function handThrow(samples) {
  const still = { velocity: [0, 0, 0], spin: [0, 0, 0], speed: 0 };
  const last = samples[samples.length - 1];
  if (!last || samples.length < 2) return still;
  const first = samples.find((s) => last.t - s.t <= THROW_WINDOW + 1e-9 && s !== last) ?? samples[samples.length - 2];
  const dt = last.t - first.t;
  if (!(dt > 1e-4)) return still;
  let velocity = [(last.at[0] - first.at[0]) / dt, (last.at[1] - first.at[1]) / dt, (last.at[2] - first.at[2]) / dt];
  let speed = hypot34(velocity[0], velocity[1], velocity[2]);
  if (!Number.isFinite(speed)) return still;
  if (speed > THROW_MOST) {
    velocity = velocity.map((v) => v * THROW_MOST / speed);
    speed = THROW_MOST;
  }
  const [ax, ay, az, aw] = first.turn;
  const [bx, by, bz, bw] = last.turn;
  let x = bw * -ax + bx * aw + by * -az - bz * -ay;
  let y = bw * -ay - bx * -az + by * aw + bz * -ax;
  let z = bw * -az + bx * -ay - by * -ax + bz * aw;
  let w = bw * aw - bx * -ax - by * -ay - bz * -az;
  if (w < 0) [x, y, z, w] = [-x, -y, -z, -w];
  const sin = hypot34(x, y, z);
  const angle = 2 * Math.atan2(sin, w);
  const rate = Math.min(SPIN_MOST, angle / dt);
  const spin = sin > 1e-9 && Number.isFinite(rate) ? [x / sin * rate, y / sin * rate, z / sin * rate] : [0, 0, 0];
  return { velocity, spin, speed };
}

// packages/sdk/src/swing.ts
import { hypot as hypot9, hypot3 as hypot35 } from "@nswp/core";
var STRIKE_LEAST = 1;
var STRIKE_AGAIN = 0.3;
var BLOCK_ACROSS = Math.PI / 6;
var BLOCK_AHEAD = { least: 0.1, most: 0.7 };
var BLOCK_BELOW = { least: 0.05, most: 0.9 };
function isBlocking(eyes, facing2, middle2, length) {
  const fl = hypot9(facing2[0], facing2[2]);
  const ll = hypot35(length[0], length[1], length[2]);
  if (fl < 1e-6 || ll < 1e-6) return false;
  const ahead = [facing2[0] / fl, 0, facing2[2] / fl];
  const across = [-ahead[2], 0, ahead[0]];
  const d = [middle2[0] - eyes[0], middle2[1] - eyes[1], middle2[2] - eyes[2]];
  const front = d[0] * ahead[0] + d[2] * ahead[2];
  const below = -d[1];
  if (front < BLOCK_AHEAD.least || front > BLOCK_AHEAD.most || below < BLOCK_BELOW.least || below > BLOCK_BELOW.most) return false;
  const cos = Math.abs((length[0] * across[0] + length[2] * across[2]) / ll);
  return Math.acos(Math.min(1, cos)) <= BLOCK_ACROSS;
}
function strikeOf(from, to, dt, hit) {
  if (!(dt > 1e-4)) return null;
  const velocity = [(to[0] - from[0]) / dt, (to[1] - from[1]) / dt, (to[2] - from[2]) / dt];
  const speed = hypot35(velocity[0], velocity[1], velocity[2]);
  if (!Number.isFinite(speed) || speed < STRIKE_LEAST) return null;
  return { at: [hit[0], hit[1], hit[2]], speed, velocity };
}

// packages/sdk/src/frame-guard.ts
var WORLD_PART_STOPPED = "Part of this world stopped working. The menu and the way out still work. Help has a fault log you can copy.";
var FRAME_GUARD_SAYS = 20;
var PART_WORDS = [
  [/own update/, "world-code"],
  [/drawing/, "drawing"],
  [/hand|held/, "hands"],
  [/menu|wrist/, "menu"],
  [/panel|pad/, "panels"],
  [/door/, "doors"],
  [/crossing/, "crossing"],
  [/walk|look|moving|turn/, "walking"],
  [/seat/, "seats"],
  [/people/, "people"],
  [/place/, "place"]
];
var partWord = (part) => PART_WORDS.find(([like]) => like.test(part))?.[1] ?? "other";
function createFrameGuard(what, say = (w, e) => console.error(w, e)) {
  const said = /* @__PURE__ */ new Set();
  return (part, fn) => {
    try {
      fn();
    } catch (error) {
      const key = `${part}
${error instanceof Error ? `${error.name}: ${error.message}` : String(error)}`;
      if (said.has(key) || said.size >= FRAME_GUARD_SAYS) return;
      said.add(key);
      noteWorld("part", { stopped: partWord(part) });
      say(`[nswp] ${what}: "${part}" failed, and is left out of this frame (said once; the rest goes on):`, error);
    }
  };
}

// packages/sdk/src/input.ts
import { hypot as hypot10 } from "@nswp/core";
var unpointable = (root) => root.traverse((o) => void (o.raycast = () => {
}));
var HANDS_ORDER = 40;
function drawnLast(root) {
  root.traverse((o) => {
    const mesh = o;
    if (!mesh.isMesh) return;
    mesh.renderOrder = HANDS_ORDER;
    for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) if (m) m.transparent = true;
  });
}
function controllerModel(accent) {
  const b = new MeshBuilder().at();
  b.tone = new THREE29.Color(1712684);
  b.light = accent.clone();
  const lean = new THREE29.Matrix4().makeRotationX(THREE29.MathUtils.degToRad(-52)).setPosition(0, -0.012, 0.022);
  b.place(lean);
  b.lathe([[5e-4, -0.07], [0.014, -0.068], [0.018, -0.02], [0.017, 0.03], [0.012, 0.046], [5e-4, 0.048]], [0, 0, 0], 6, (row) => row === 1 ? { glow: 0.5 } : { shade: 0.9 + row % 2 * 0.2 });
  b.place(new THREE29.Matrix4());
  b.box([0.03, 0.022, 0.07], [0, 4e-3, -0.045], { bevel: 6e-3, shade: 1.05 });
  b.box([0.018, 0.012, 4e-3], [0, 4e-3, -0.082], { glow: 1 });
  b.place(new THREE29.Matrix4().makeRotationX(THREE29.MathUtils.degToRad(64)).setPosition(0, 0.012, -0.04));
  b.lathe([[0.046, -4e-3], [0.052, 0], [0.046, 4e-3], [0.041, 0]], [0, 0, 0], 12, (row) => row === 1 ? { glow: 0.7 } : { shade: 0.85 });
  const metal = createAlloy(accent, { gloss: 0.6 });
  const group = new THREE29.Group();
  group.add(b.build(metal));
  const light = () => new THREE29.MeshBasicMaterial({ color: accent.clone().multiplyScalar(0.2) });
  const trigger = new THREE29.Mesh(new THREE29.BoxGeometry(0.012, 0.02, 0.014), light());
  trigger.position.set(0, -0.016, -0.036);
  const squeeze = new THREE29.Mesh(new THREE29.BoxGeometry(8e-3, 0.03, 0.012), light());
  squeeze.position.set(0, -0.034, 0.018);
  squeeze.rotation.x = THREE29.MathUtils.degToRad(-52);
  group.add(trigger, squeeze);
  unpointable(group);
  drawnLast(group);
  return { group, metal, trigger, squeeze };
}
var VIGNETTE_VERT = `varying float vFar; void main(){ vFar = length(position.xy); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
var VIGNETTE_FRAG = `uniform float uAmount; varying float vFar; void main(){ gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(0.24, 0.42, vFar) * uAmount); }`;
function createXrInput(opts) {
  const { renderer, rig, camera } = opts;
  const accent = new THREE29.Color(opts.accent ?? 16758364);
  const keeper = keepComfort({
    ...opts.controls ? { controls: opts.controls } : {},
    ...opts.arrivedIntense ? { arrivedIntense: true } : {},
    presenting: () => renderer.xr.isPresenting,
    onSessionStart: (fn) => {
      renderer.xr.addEventListener("sessionstart", fn);
      return () => renderer.xr.removeEventListener("sessionstart", fn);
    }
  });
  const setComfort = keeper.setComfort;
  const loco = new Locomotion();
  const stops = [];
  stops.push(() => keeper.dispose());
  const listeners = [];
  const listen = (target, type, fn) => {
    target.addEventListener(type, fn);
    listeners.push([target, type, fn]);
  };
  const slots = [0, 1].map((i) => {
    const ray = renderer.xr.getController(i);
    const grip = renderer.xr.getControllerGrip(i);
    const hand = renderer.xr.getHand(i);
    const slot = { ray, grip, hand, source: null, model: null, held: null };
    listen(ray, "connected", ((e) => {
      const source = e.data ?? null;
      slot.source = source;
      takeBack(i);
      const side = source?.handedness;
      if (opts.handsAt && opts.models !== false && source?.gamepad && !source.hand && (side === "left" || side === "right") && wantsHeldHands(source.profiles))
        void heldHand(opts.handsAt, side, (root) => {
          unpointable(root);
          drawnLast(root);
        }).then((held3) => {
          if (!held3 || slot.source !== source) return;
          held3.group.parent?.remove(held3.group);
          grip.add(held3.group);
          slot.held = held3;
        });
    }));
    listen(ray, "disconnected", (() => {
      slot.source = null;
      if (slot.held) slot.held.group.parent?.remove(slot.held.group);
      slot.held = null;
      const h = held2.get(i);
      if (h) h.gone = { side: h.side, s: 0 };
    }));
    for (const o of [ray, grip, hand]) if (!o.parent) rig.add(o);
    if (opts.models !== false) {
      slot.model = controllerModel(accent);
      slot.model.group.visible = false;
      grip.add(slot.model.group);
    }
    return slot;
  });
  const kindOf = (s) => !s.source ? "none" : s.source.hand ? "hand" : "controller";
  const handOf = (s) => s.source?.handedness === "left" || s.source?.handedness === "right" ? s.source.handedness : "none";
  const jointShape = new THREE29.OctahedronGeometry(1, 1);
  const jointDark = new THREE29.MeshBasicMaterial({ color: 2568767 });
  const jointLit = new THREE29.MeshBasicMaterial({ color: accent });
  const dressHand = (hand) => {
    for (const joint of hand.children) {
      if (joint.userData.nswpJoint) continue;
      joint.userData.nswpJoint = true;
      const name = String(joint.jointName ?? "");
      const tip = name.endsWith("-tip");
      const mesh = new THREE29.Mesh(jointShape, tip ? jointLit : jointDark);
      const radius = joint.jointRadius;
      mesh.scale.setScalar(Math.min(0.02, Math.max(5e-3, (radius ?? 8e-3) * (tip ? 0.9 : 0.75))));
      unpointable(mesh);
      drawnLast(mesh);
      joint.add(mesh);
    }
  };
  const vignette = new THREE29.Mesh(
    new THREE29.RingGeometry(0.12, 3, 48, 4),
    new THREE29.ShaderMaterial({ uniforms: { uAmount: { value: 0 } }, vertexShader: VIGNETTE_VERT, fragmentShader: VIGNETTE_FRAG, transparent: true, depthTest: false, depthWrite: false })
  );
  vignette.position.z = -0.4;
  vignette.renderOrder = 999;
  vignette.frustumCulled = false;
  vignette.visible = false;
  unpointable(vignette);
  camera.add(vignette);
  let narrow = 0;
  const sheet = new THREE29.Mesh(
    new THREE29.PlaneGeometry(4, 4),
    new THREE29.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0, depthTest: false, depthWrite: false })
  );
  sheet.position.z = -0.3;
  sheet.renderOrder = 1e3;
  sheet.frustumCulled = false;
  sheet.visible = false;
  unpointable(sheet);
  camera.add(sheet);
  let dark = 0;
  let fading = null;
  const jumps = [];
  const jumped = [];
  const made2 = (fn) => {
    jumped.push(Math.round(dark * 100) / 100);
    if (jumped.length > 8) jumped.shift();
    fn();
  };
  const jump = (fn) => {
    if (!renderer.xr.isPresenting || !keeper.comfort.fade) return made2(fn);
    jumps.push(fn);
    fading = "out";
  };
  const tendFade = (dt) => {
    if (fading === "out") {
      dark = Math.min(1, dark + dt / FADE_S);
      if (dark >= 1) {
        for (let n = 0; jumps.length && n < 4; n++) for (const fn of jumps.splice(0)) made2(fn);
        fading = "in";
      }
    } else if (fading === "in") {
      dark = Math.max(0, dark - dt / FADE_S);
      if (dark <= 0) fading = null;
    }
    sheet.material.opacity = dark;
    sheet.visible = dark > 0;
  };
  let pulses = 0;
  const pulse = (slot, strength = 0.4, ms2 = 25) => {
    const pad = slots[slot]?.source?.gamepad;
    if (!pad) return;
    try {
      const actuator = pad.hapticActuators?.[0];
      if (actuator?.pulse) void actuator.pulse(Math.min(1, Math.max(0, strength)), ms2);
      else if (pad.vibrationActuator?.playEffect) void pad.vibrationActuator.playEffect("dual-rumble", { duration: ms2, strongMagnitude: strength, weakMagnitude: strength });
      else return;
      pulses++;
    } catch {
    }
  };
  const headAt = new THREE29.Vector3();
  const ahead = new THREE29.Vector3();
  const canStand = opts.canStand ?? (() => true);
  const walk = (right, forward2) => {
    camera.getWorldPosition(headAt);
    camera.getWorldDirection(ahead);
    ahead.y = 0;
    if (ahead.lengthSq() < 1e-6) return;
    ahead.normalize();
    const dx = ahead.x * forward2 - ahead.z * right;
    const dz = ahead.z * forward2 + ahead.x * right;
    if (canStand(headAt.x + dx, headAt.z + dz)) rig.position.set(rig.position.x + dx, rig.position.y, rig.position.z + dz);
    else if (canStand(headAt.x + dx, headAt.z)) rig.position.x += dx;
    else if (canStand(headAt.x, headAt.z + dz)) rig.position.z += dz;
  };
  const things = /* @__PURE__ */ new Map();
  const held2 = /* @__PURE__ */ new Map();
  const returning = [];
  let handClock = 0;
  const handSamples = /* @__PURE__ */ new Map();
  let lastThrow = null;
  const flying = [];
  const spun = new THREE29.Quaternion();
  const spinAxis = new THREE29.Vector3();
  const swingWas = /* @__PURE__ */ new Map();
  const struckAt = /* @__PURE__ */ new WeakMap();
  let lastStrike = null;
  const blockingNow = /* @__PURE__ */ new Set();
  const swingRay = new THREE29.Raycaster();
  let solids = [];
  let solidsAt = -Infinity;
  const solidShapes = () => {
    if (handClock - solidsAt < 1.5) return solids;
    solidsAt = handClock;
    const found = [];
    const walk2 = (node) => {
      if (node === opts.rig || !node.visible || node.userData.nswpNoHit) return;
      if (node.isMesh && !node.isSkinnedMesh) found.push(node);
      for (const child of node.children) walk2(child);
    };
    walk2(opts.scene);
    solids = found;
    return solids;
  };
  const within = (o, inside2) => {
    for (let n = o; n; n = n.parent) if (n === inside2) return true;
    return false;
  };
  const lengthOf2 = (object) => {
    const mesh = object;
    const size = new THREE29.Vector3(1, 0, 0);
    if (mesh.isMesh && mesh.geometry) {
      mesh.geometry.boundingBox ?? mesh.geometry.computeBoundingBox();
      mesh.geometry.boundingBox?.getSize(size);
    }
    const axis = size.x >= size.y && size.x >= size.z ? new THREE29.Vector3(1, 0, 0) : size.y >= size.z ? new THREE29.Vector3(0, 1, 0) : new THREE29.Vector3(0, 0, 1);
    return axis.applyQuaternion(object.getWorldQuaternion(new THREE29.Quaternion()));
  };
  const box2 = new THREE29.Box3();
  const ball = new THREE29.Sphere();
  const handAt = new THREE29.Vector3();
  const raycaster = new THREE29.Raycaster();
  const turnOnly = new THREE29.Matrix4();
  const HOLD_AT = new THREE29.Vector3(0, 0, -0.06);
  const FAR_REACH = 6;
  const isHeld = (object) => {
    for (const h of held2.values()) if (h.thing.object === object) return true;
    return false;
  };
  const farFrom = (thing, from) => {
    box2.setFromObject(thing.object).getBoundingSphere(ball);
    return ball.center.distanceTo(from) - ball.radius;
  };
  const handPlace = (s, into) => (s.grip.visible ? s.grip : s.ray).getWorldPosition(into);
  const beside = [null, null];
  const grab = (slot, by) => {
    const s = slots[slot];
    if (held2.has(slot) || !s.source) return false;
    handPlace(s, handAt);
    let best = null;
    let bestFar = Infinity;
    let no = null;
    let noFar = Infinity;
    const shown2 = beside[slot];
    if (shown2?.closed && things.get(shown2.thing.object) === shown2.thing && !isHeld(shown2.thing.object) && shown2.thing.object.visible && farFrom(shown2.thing, handAt) <= shown2.thing.reach + GRAB_MARK.keep && (shown2.thing.may?.(slot) ?? true) === true) best = shown2.thing;
    else
      for (const thing of things.values()) {
        if (isHeld(thing.object) || !thing.object.visible) continue;
        const far = farFrom(thing, handAt);
        if (far > thing.reach || far >= bestFar && far >= noFar) continue;
        const may = thing.may?.(slot) ?? true;
        if (may === true) {
          if (far < bestFar) [best, bestFar] = [thing, far];
        } else if (far < noFar) [no, noFar] = [may, far];
      }
    const refused = (why) => {
      if (why && by === "squeeze") opts.controls?.say(why);
      return false;
    };
    if (!best && no !== null) return refused(no);
    let pulled = false;
    if (!best && by === "squeeze") {
      turnOnly.identity().extractRotation(s.ray.matrixWorld);
      raycaster.ray.origin.setFromMatrixPosition(s.ray.matrixWorld);
      raycaster.ray.direction.set(0, 0, -1).applyMatrix4(turnOnly);
      let closest = Infinity;
      for (const thing of things.values()) {
        if (!thing.far || !thing.object.visible || isHeld(thing.object)) continue;
        box2.setFromObject(thing.object).getBoundingSphere(ball);
        const along = ball.center.clone().sub(raycaster.ray.origin).dot(raycaster.ray.direction);
        if (along <= 0 || (thing.farReach === void 0 ? along > FAR_REACH : camera.getWorldPosition(eyesAt2).distanceTo(ball.center) > thing.farReach)) continue;
        const off = raycaster.ray.distanceToPoint(ball.center);
        if (off > ball.radius + 0.04 + along * 0.02) continue;
        if (off / along < closest) [best, closest] = [thing, off / along];
      }
      const may = best?.may?.(slot) ?? true;
      if (may !== true) return refused(may);
      pulled = !!best && best.pull;
    }
    if (!best) return false;
    const object = best.object;
    const coming = returning.findIndex((r) => r.object === object);
    if (coming >= 0) returning.splice(coming, 1);
    const inAir = flying.findIndex((f) => f.object === object);
    if (inAir >= 0) flying.splice(inAir, 1);
    handSamples.set(slot, []);
    const home = { parent: object.parent, position: object.position.clone(), quaternion: object.quaternion.clone() };
    const hand = s.grip.visible ? s.grip : s.ray;
    let body = object;
    let middle2;
    if (best.attach) hand.attach(object);
    else {
      body = new THREE29.Object3D();
      hand.updateWorldMatrix(true, false);
      hand.worldToLocal(object.getWorldPosition(body.position));
      body.quaternion.copy(hand.getWorldQuaternion(new THREE29.Quaternion()).invert()).multiply(object.getWorldQuaternion(new THREE29.Quaternion()));
      hand.add(body);
      body.updateWorldMatrix(false, false);
      box2.setFromObject(object);
      middle2 = body.worldToLocal(box2.isEmpty() ? object.getWorldPosition(new THREE29.Vector3()) : box2.getCenter(new THREE29.Vector3()));
    }
    held2.set(slot, { thing: best, body, by, home, side: handOf(s), ...middle2 ? { middle: middle2 } : {}, ...pulled ? { pull: { from: body.position.clone(), t: 0 } } : {} });
    beside[slot] = null;
    marks[slot]?.hide();
    pulse(slot, 0.6, 35);
    best.onGrab?.(slot);
    return true;
  };
  function release2(slot, by = "hand") {
    const h = held2.get(slot);
    if (!h) return;
    held2.delete(slot);
    const thrown = handThrow(by === "hand" ? handSamples.get(slot) ?? [] : []);
    handSamples.delete(slot);
    swingWas.delete(slot);
    if (blockingNow.delete(slot)) h.thing.onBlock?.(slot, false);
    lastThrow = { slot, thrown };
    const object = h.thing.object;
    if (h.body !== object) {
      h.body.removeFromParent();
      pulse(slot, 0.25, 20);
      h.thing.onRelease?.(slot, thrown);
      return;
    }
    if (by === "taken") {
      if (object.parent === slots[slot].ray || object.parent === slots[slot].grip) (h.home.parent ?? opts.scene).attach(object);
      pulse(slot, 0.25, 20);
      h.thing.onRelease?.(slot, thrown);
      return;
    }
    const parent = h.thing.release === "throw" ? opts.scene : h.home.parent ?? opts.scene;
    parent.attach(object);
    if (h.thing.release === "return") returning.push({ object, from: object.position.clone(), fromQ: object.quaternion.clone(), to: h.home.position, toQ: h.home.quaternion, t: 0 });
    else if (h.thing.release === "throw") flying.push({ object, velocity: new THREE29.Vector3(...thrown.velocity), spin: new THREE29.Vector3(...thrown.spin), floor: opts.rig.getWorldPosition(new THREE29.Vector3()).y, t: 0 });
    pulse(slot, 0.25, 20);
    h.thing.onRelease?.(slot, thrown);
  }
  const GONE_S = 0.5;
  function takeBack(slot) {
    const s = slots[slot];
    if (!s) return;
    const was = [...held2].find(([, h2]) => h2.gone && (h2.gone.side === handOf(s) || h2.gone.side === "none"));
    if (!was) return;
    const [from, h] = was;
    delete h.gone;
    h.by = kindOf(s) === "hand" ? "pinch" : "squeeze";
    handSamples.set(slot, []);
    if (from === slot) return;
    const to = (h2, there, now) => {
      const [old, next] = [slots[there], slots[now]];
      (h2.body.parent === old.ray ? next.ray : next.grip).add(h2.body);
      held2.set(now, h2);
      handSamples.set(now, []);
      swingWas.delete(now);
    };
    const other = held2.get(slot);
    held2.delete(from);
    handSamples.delete(from);
    swingWas.delete(from);
    if (other) to(other, slot, from);
    to(h, from, slot);
  }
  const tendGone = (dt, off) => {
    for (const [slot, h] of [...held2]) {
      if (off) {
        handSamples.set(slot, []);
        swingWas.delete(slot);
      } else if (h.gone && (h.gone.s += dt) > GONE_S) release2(slot);
    }
  };
  slots.forEach((s, i) => {
    listen(s.ray, "squeezestart", (() => void grab(i, "squeeze")));
    listen(s.ray, "squeezeend", (() => {
      if (held2.get(i)?.by === "squeeze" && !handsOff(renderer.xr.getSession?.())) release2(i);
    }));
    listen(s.ray, "selectstart", (() => {
      if (kindOf(s) === "hand") grab(i, "pinch");
    }));
    listen(s.ray, "selectend", (() => {
      if (held2.get(i)?.by === "pinch" && !handsOff(renderer.xr.getSession?.())) release2(i);
    }));
  });
  const marks = [null, null];
  const buzzedAt = [-Infinity, -Infinity];
  const eyesAt2 = new THREE29.Vector3();
  const carried = { middle: new THREE29.Vector3(), at: new THREE29.Vector3(), turn: new THREE29.Quaternion() };
  const lookAt = new THREE29.Vector3();
  const placeAt = new THREE29.Vector3();
  const rigWas = new THREE29.Vector3(NaN, 0, 0);
  let speed = 0;
  let looked = 0;
  const measure2 = (thing) => {
    const none = ownBox(thing.object, thing.box).isEmpty();
    thing.round = none ? 0 : thing.box.getSize(lookAt).length() / 2;
    const whole2 = none ? 0 : (thing.box.getCenter(lookAt).length() + thing.round * 1.74) * thing.object.matrixWorld.getMaxScaleOnAxis();
    thing.past = (whole2 + Math.max(GRAB_MARK.near, thing.reach) + GRAB_MARK.leave) ** 2;
  };
  const few = [];
  const nearestFew = (from) => {
    few.length = 0;
    for (const thing of things.values()) {
      const m = thing.object.matrixWorld;
      const x = m.elements[12] - from.x;
      const y = m.elements[13] - from.y;
      const z = m.elements[14] - from.z;
      if (x * x + y * y + z * z > thing.past || !thing.mark || !thing.object.visible || isHeld(thing.object)) continue;
      const round2 = thing.round * m.getMaxScaleOnAxis();
      if (thing.box.isEmpty()) lookAt.setFromMatrixPosition(m);
      else thing.box.getCenter(lookAt).applyMatrix4(m);
      const off = lookAt.distanceTo(from);
      if (off - round2 * 1.74 > Math.max(GRAB_MARK.near, thing.reach) + GRAB_MARK.leave) continue;
      const far = off - round2;
      if (few.length === GRAB_MARK.closely && far >= few[few.length - 1].far) continue;
      if (few.length === GRAB_MARK.closely) few.pop();
      let i = few.length;
      while (i > 0 && few[i - 1].far > far) i--;
      few.splice(i, 0, { thing, far });
    }
  };
  const tendMarks = (dt, off) => {
    const moved = hypot10(rig.position.x - rigWas.x, rig.position.z - rigWas.z);
    rigWas.copy(rig.position);
    if (dt > 0 && moved < 0.5) speed += (moved / dt - speed) * Math.min(1, dt * 12);
    if (things.size) {
      looked = (looked + 1) % things.size;
      let i = 0;
      for (const thing of things.values()) if (i++ === looked) measure2(thing);
    }
    const none = off || !renderer.xr.isPresenting || speed > GRAB_MARK.moving || !!opts.menuOpen?.();
    slots.forEach((s, slot) => {
      const was = beside[slot] ?? null;
      let now = null;
      let best = Infinity;
      if (things.size && !none && s.source && !held2.has(slot) && !opts.quiet?.(slot)) {
        handPlace(s, handAt);
        nearestFew(handAt);
        for (const { thing } of few) {
          const same = was?.thing === thing;
          const far = farFrom(thing, handAt);
          const closed = far <= thing.reach + (same && was.closed ? GRAB_MARK.keep : 0);
          const near2 = placeToHold(thing.object, thing.box, thing.grips, handAt, placeAt);
          if (!closed && near2 > GRAB_MARK.near + (same ? GRAB_MARK.leave : 0)) continue;
          const rank = far - (same ? GRAB_MARK.keep : 0) - (closed ? 1e3 : 0);
          if (rank >= best || (thing.may?.(slot) ?? true) !== true) continue;
          best = rank;
          now = { thing, at: (now?.at ?? new THREE29.Vector3()).copy(placeAt), closed };
        }
      }
      beside[slot] = now;
      if (now?.closed && !(was?.closed && was.thing === now.thing) && handClock - buzzedAt[slot] > GRAB_MARK.buzzAgain) {
        buzzedAt[slot] = handClock;
        pulse(slot, ...GRAB_MARK.buzz);
      }
      if (!now && !marks[slot]) return;
      const mark = marks[slot] ??= createGrabMark(opts.scene, accent);
      if (!renderer.xr.isPresenting || held2.has(slot)) mark.hide();
      else mark.update(dt, camera.getWorldPosition(eyesAt2), now, opts.controls?.theme.motion ?? true);
    });
  };
  let aiming = [];
  const read = () => slots.flatMap((s, index) => {
    const pad = kindOf(s) === "controller" && s.source ? heardPad(renderer.xr.getSession?.(), s.source) : null;
    return pad ? [{ index, hand: handOf(s), pad: readPad(pad) }] : [];
  });
  const guardFrame = createFrameGuard("headset input");
  const update = (dt) => {
    guardFrame("getting about and the menu", () => {
      const presenting = renderer.xr.isPresenting;
      if (!presenting) {
        aiming = [];
        narrow = 0;
        vignette.visible = false;
        for (const fn of jumps.splice(0)) fn();
        fading = null;
        dark = 0;
        sheet.visible = false;
        for (const slot of [...held2.keys()]) release2(slot);
      } else {
        const read_ = read();
        if (opts.leftXForTool?.()) {
          for (const p of read_) if (p.hand === "left" && p.pad.stick[0])
            p.pad = { ...p.pad, stick: [0, p.pad.stick[1]] };
        }
        const pads = opts.sticksTaken?.() ? read_.map((p) => ({ ...p, pad: { ...p.pad, stick: [0, 0] } })) : read_;
        const holdingNow = opts.menuOpen?.() ? -1 : opts.holding?.() ?? -1;
        const intent = loco.frame(dt, pads, keeper.comfort, holdingNow);
        if (intent.turn !== 0) {
          turnVisitor(rig, camera, intent.turn);
          if (keeper.comfort.turn === "steps") {
            for (const p of pads) if (Math.abs(p.pad.stick[0]) > 0.5) pulse(p.index, 0.2, 12);
          }
        }
        const stepped = keeper.comfort.move === "steps";
        if ((intent.walk[0] !== 0 || intent.walk[1] !== 0) && (!stepped || !opts.pace || opts.pace.take(hypot10(intent.walk[0], intent.walk[1])))) {
          const [x, z] = intent.walk;
          if (stepped) jump(() => walk(x, z));
          else walk(x, z);
        }
        for (const slot of intent.stepFrom) {
          opts.stepFrom?.(slot);
          pulse(slot, 0.35, 20);
        }
        for (const slot of intent.upper) opts.onUpper?.(slot);
        for (const slot of intent.second) {
          opts.onSecond?.(slot);
          pulse(slot, 0.3, 20);
        }
        if (intent.jump) opts.onJump?.();
        aiming = intent.aiming;
        narrow += (intent.narrow - narrow) * Math.min(1, dt * (intent.narrow > narrow ? 12 : 3));
        vignette.material.uniforms.uAmount.value = narrow * 0.85;
        vignette.visible = narrow > 0.01;
        tendFade(dt);
        slots.forEach((s, i) => {
          const kind = kindOf(s);
          if (s.held) {
            s.held.group.visible = kind === "controller";
            if (s.held.group.visible) s.held.pose(s.source?.gamepad, opts.solidHands?.());
          }
          if (s.model) {
            s.model.group.visible = kind === "controller" && !s.held;
            const pad = pads.find((p) => p.index === i)?.pad ?? NO_PAD;
            s.model.trigger.material.color.copy(accent).multiplyScalar(0.2 + 0.8 * pad.trigger);
            s.model.squeeze.material.color.copy(accent).multiplyScalar(0.2 + 0.8 * pad.squeeze);
          }
          if (opts.models !== false && kind === "hand") dressHand(s.hand);
          s.hand.visible = opts.models !== false && kind === "hand";
        });
      }
    });
    const off = handsOff(renderer.xr.getSession?.());
    guardFrame("what a hand held as it went", () => tendGone(dt, off));
    handClock = typeof performance === "undefined" ? handClock + dt : performance.now() / 1e3;
    guardFrame("hands for a throw", () => {
      for (const [slot] of held2) {
        const s = slots[slot];
        if (!s || off) continue;
        const hand = s.grip.visible ? s.grip : s.ray;
        const at2 = hand.getWorldPosition(new THREE29.Vector3());
        const turn3 = hand.getWorldQuaternion(new THREE29.Quaternion());
        const kept2 = handSamples.get(slot) ?? [];
        kept2.push({ t: handClock, at: [at2.x, at2.y, at2.z], turn: [turn3.x, turn3.y, turn3.z, turn3.w] });
        while (kept2.length > HAND_SAMPLES_KEPT || kept2.length > 2 && handClock - kept2[0].t > THROW_WINDOW * 2) kept2.shift();
        handSamples.set(slot, kept2);
      }
    });
    guardFrame("strikes and blocks", () => {
      for (const [slot, h] of held2) {
        if (off) continue;
        const thing = h.thing;
        if (!thing.strikes && !thing.blocks) continue;
        box2.setFromObject(thing.object).getBoundingSphere(ball);
        if (thing.strikes) {
          const was = swingWas.get(slot);
          swingWas.set(slot, { at: ball.center.clone(), t: handClock });
          const step = was ? ball.center.clone().sub(was.at) : null;
          const far = step?.length() ?? 0;
          if (was && step && far > 1e-4) {
            swingRay.set(was.at, step.divideScalar(far));
            swingRay.far = far + ball.radius;
            const hit = swingRay.intersectObjects(solidShapes(), false).find((x) => !within(x.object, thing.object));
            const last = hit ? struckAt.get(hit.object) ?? -Infinity : 0;
            const strike = hit && handClock - last >= STRIKE_AGAIN ? strikeOf(was.at.toArray(), ball.center.toArray(), handClock - was.t, hit.point.toArray()) : null;
            if (hit && strike) {
              struckAt.set(hit.object, handClock);
              lastStrike = { slot, met: hit.object.name, strike };
              pulse(slot, Math.min(1, 0.3 + strike.speed / 8), 30);
              thing.onStrike?.(slot, hit.object, strike);
            }
          }
        }
        if (thing.blocks) {
          const eyes = camera.getWorldPosition(new THREE29.Vector3());
          const facing2 = new THREE29.Vector3(0, 0, -1).applyQuaternion(camera.getWorldQuaternion(new THREE29.Quaternion()));
          const on2 = isBlocking(eyes.toArray(), facing2.toArray(), ball.center.toArray(), lengthOf2(thing.object).toArray());
          if (on2 !== blockingNow.has(slot)) {
            if (on2) blockingNow.add(slot);
            else blockingNow.delete(slot);
            thing.onBlock?.(slot, on2);
          }
        }
      }
    });
    guardFrame("what a hand could take", () => tendMarks(dt, off));
    guardFrame("things thrown", () => {
      for (let i = flying.length - 1; i >= 0; i--) {
        const f = flying[i];
        f.t += dt;
        f.velocity.y -= 9.8 * dt;
        const at2 = f.object.position;
        const nextX = at2.x + f.velocity.x * dt;
        const nextZ = at2.z + f.velocity.z * dt;
        if (opts.canFlyThrough ? !opts.canFlyThrough(nextX, nextZ, at2.y) : !canStand(nextX, nextZ)) f.velocity.x = f.velocity.z = 0;
        at2.x += f.velocity.x * dt;
        at2.y += f.velocity.y * dt;
        at2.z += f.velocity.z * dt;
        const rate = f.spin.length();
        if (rate > 1e-6) f.object.quaternion.premultiply(spun.setFromAxisAngle(spinAxis.copy(f.spin).divideScalar(rate), rate * dt));
        box2.setFromObject(f.object);
        if (box2.min.y <= f.floor) {
          at2.y += f.floor - box2.min.y;
          flying.splice(i, 1);
        } else if (f.t > 10) flying.splice(i, 1);
      }
    });
    guardFrame("things carried", () => {
      for (const h of held2.values()) {
        if (!h.pull) continue;
        h.pull.t = Math.min(1, h.pull.t + dt / 0.18);
        h.body.position.lerpVectors(h.pull.from, HOLD_AT, 1 - (1 - h.pull.t) ** 3);
        if (h.pull.t === 1) delete h.pull;
      }
      for (const [slot, h] of [...held2]) {
        if (!h.middle || !h.thing.onCarry) continue;
        h.body.getWorldPosition(carried.at);
        h.body.getWorldQuaternion(carried.turn);
        h.body.localToWorld(carried.middle.copy(h.middle));
        h.thing.onCarry(slot, carried);
      }
      for (let i = returning.length - 1; i >= 0; i--) {
        const r = returning[i];
        r.t = Math.min(1, r.t + dt / 0.35);
        const k = 1 - (1 - r.t) ** 3;
        r.object.position.lerpVectors(r.from, r.to, k);
        r.object.quaternion.slerpQuaternions(r.fromQ, r.toQ, k);
        if (r.t === 1) returning.splice(i, 1);
      }
    });
  };
  return {
    get lastThrow() {
      return lastThrow;
    },
    get lastStrike() {
      return lastStrike;
    },
    get blocking() {
      return [...blockingNow];
    },
    get comfort() {
      return keeper.comfort;
    },
    get intense() {
      return isIntense(keeper.comfort);
    },
    setComfort,
    update,
    jump,
    grabbable(object, o = {}) {
      const thing = { object, box: new THREE29.Box3(), round: 0, past: Infinity, attach: o.attach ?? true, mark: o.mark ?? true, ...o.farReach !== void 0 ? { farReach: o.farReach } : {}, ...o.grips ? { grips: o.grips } : {}, ...o.may ? { may: o.may } : {}, ...o.onCarry ? { onCarry: o.onCarry } : {}, reach: o.reach ?? 0.1, far: o.far ?? true, pull: o.pull ?? true, release: o.release ?? "stay", ...o.onGrab ? { onGrab: o.onGrab } : {}, ...o.onRelease ? { onRelease: o.onRelease } : {}, ...o.strikes ? { strikes: true } : {}, ...o.onStrike ? { onStrike: o.onStrike } : {}, ...o.blocks ? { blocks: true } : {}, ...o.onBlock ? { onBlock: o.onBlock } : {} };
      measure2(thing);
      things.set(object, thing);
      return () => {
        if (things.get(object) !== thing) return;
        things.delete(object);
        for (const [slot, h] of held2) if (h.thing.object === object) release2(slot, "taken");
        for (const list of [flying, returning]) for (let i = list.length; i--; ) if (list[i].object === object) list.splice(i, 1);
      };
    },
    letGo(object) {
      for (const [slot, h] of held2)
        if (h.thing.object === object) {
          release2(slot, "world");
          return true;
        }
      return false;
    },
    marking: (slot) => !!beside[slot],
    // A pinch that picked something up, or one that took what the other hand held (pinch-taken.ts, presence.ts).
    claimed: (slot) => held2.get(slot)?.by === "pinch" || pinchTaken(slots[slot]?.source),
    pulse,
    info() {
      const pads = renderer.xr.isPresenting ? read() : [];
      return {
        comfort: keeper.comfort,
        slots: slots.map((s, i) => ({ hand: handOf(s), kind: kindOf(s), pad: pads.find((p) => p.index === i)?.pad ?? NO_PAD })),
        aiming,
        holding: [0, 1].map((i) => held2.get(i)?.thing.object.name || (held2.has(i) ? "(unnamed)" : null)),
        marks: beside.map((b) => b && { thing: b.thing.object.name || "(unnamed)", closed: b.closed }),
        narrow: Math.round(narrow * 100) / 100,
        dark: Math.round(dark * 100) / 100,
        jumped: [...jumped],
        pulses
      };
    },
    dispose() {
      for (const stop of stops.splice(0)) stop();
      for (const slot of [...held2.keys()]) release2(slot);
      for (const [target, type, fn] of listeners) target.removeEventListener(type, fn);
      for (const m of marks) m?.dispose();
      camera.remove(vignette);
      vignette.geometry.dispose();
      vignette.material.dispose();
      for (const s of slots) {
        if (!s.model) continue;
        s.grip.remove(s.model.group);
        s.model.metal.dispose();
      }
      jointShape.dispose();
    }
  };
}

// packages/sdk/src/world-play.ts
var WORLD_BODIES_MOST = 32;
var PERSON_KEY = /^[0-9a-f]{64}$/i;
function worldPlay(play, o) {
  const get = () => typeof play === "function" ? play() : play;
  const fns = /* @__PURE__ */ new Set();
  const holding = /* @__PURE__ */ new Map();
  const places = /* @__PURE__ */ new Set();
  const calls = /* @__PURE__ */ new Map();
  const bodies = /* @__PURE__ */ new Set();
  let warned = false;
  const hear = (l) => {
    const onBody = bodies.has(l.on);
    const kind = l.on === "world" ? "world" : onBody ? "body" : "person";
    if (kind === "person" && l.how !== "said") return;
    const me = o.me?.() ?? null;
    const mine = !bodies.has(l.by) && (l.by === "" || me !== null && l.by === me);
    const out = { by: l.by, mine, item: l.item, name: l.name, id: l.id, at: [l.at[0], l.at[1], l.at[2]], on: kind, who: kind === "world" ? null : l.on, object: kind === "person" ? null : l.object, part: kind === "world" ? null : l.part, how: l.how };
    for (const fn of [...fns]) {
      try {
        fn(out);
      } catch (error) {
        console.error("[nswp] play: a world's onLanded threw:", error);
      }
    }
  };
  if (typeof play === "function") o.listen?.(hear);
  else play.on("landed", hear);
  return {
    onLanded(fn) {
      fns.add(fn);
      return () => void fns.delete(fn);
    },
    supply(name, s, body) {
      get()?.supply(name, s, body);
    },
    refill(name, n, body) {
      get()?.refill(name, n, body);
    },
    sentBy(key) {
      return get()?.sentBy(key) ?? 0;
    },
    async bodyHolds(body, item) {
      const p = get();
      if (!p || !body || typeof body.id !== "string" || !body.id) return null;
      if (PERSON_KEY.test(body.id)) {
        if (!warned) {
          warned = true;
          console.warn(`[nswp] play: a body's id may not look like a person's key (64 hex characters): "${body.id.slice(0, 12)}\u2026" was refused.`);
        }
        return null;
      }
      const id = body.id;
      bodies.add(id);
      const n = (calls.get(id) ?? 0) + 1;
      calls.set(id, n);
      const newest = () => calls.get(id) === n;
      const at2 = { id, head: body.head, ...body.eye ? { eye: body.eye } : {} };
      if (!item) {
        p.bodyHolds({ ...at2, held: null }, null);
        holding.get(id)?.removeFromParent();
        holding.delete(id);
        places.delete(id);
        return null;
      }
      if (!places.has(id)) {
        if (places.size >= WORLD_BODIES_MOST) return null;
        places.add(id);
      }
      const refused = () => {
        if (newest() && !holding.has(id)) places.delete(id);
        return null;
      };
      const described = await o.items.describe(item).catch(() => null);
      if (!newest()) return null;
      if (!described) return refused();
      const model = await o.items.model(described).catch(() => null);
      if (!newest()) return null;
      if (!model) return refused();
      holding.get(id)?.removeFromParent();
      body.hand.add(model);
      holding.set(id, model);
      p.bodyHolds({ ...at2, held: model }, described);
      return model;
    },
    sendFor(id, s) {
      return get()?.sendFor(id, s) ?? false;
    }
  };
}

// packages/sdk/src/panels.ts
import * as THREE31 from "three";

// packages/sdk/src/library.ts
import * as THREE30 from "three";

// packages/sdk/src/panel-store.ts
import { hypot as hypot11, hypot3 as hypot36 } from "@nswp/core";
var PANEL_LOOKS = [
  { name: "Solid", opacity: 1, dark: 1 },
  { name: "Dark parts see-through", opacity: 1, dark: 0.4 },
  { name: "Dark parts clear", opacity: 1, dark: 0.08 },
  { name: "All of it faint", opacity: 0.6, dark: 0.35 }
];
function cleanLook(input) {
  const l = input && typeof input === "object" ? input : {};
  return { opacity: finite2(l.opacity) ? clamp(l.opacity, 0.15, 1) : 1, dark: finite2(l.dark) ? clamp(l.dark, 0, 1) : 1 };
}
function nextLook(now) {
  const at2 = PANEL_LOOKS.findIndex((l) => Math.abs(l.opacity - now.opacity) < 0.01 && Math.abs(l.dark - now.dark) < 0.01);
  return PANEL_LOOKS[(at2 + 1) % PANEL_LOOKS.length];
}
var PANEL_LIMITS = {
  count: 24,
  titleChars: 80,
  noteChars: 4e3,
  srcChars: 2048,
  minWidth: 0.3,
  maxWidth: 3,
  /** A panel is never kept further from the middle of a world than this, in metres. */
  reach: 500,
  /** The largest file of the visitor's own that is kept, in bytes. */
  fileBytes: 64 * 1024 * 1024
};
var ID = /^[a-z0-9-]{4,40}$/;
var finite2 = (n) => typeof n === "number" && Number.isFinite(n);
var clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
function tidy(text, max, lines = false) {
  if (typeof text !== "string") return "";
  const cleaned = text.replace(lines ? /[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff]/g : /[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202f\u2060-\u206f\ufeff]/g, " ");
  return [...lines ? cleaned : cleaned.replace(/\s+/g, " ").trim()].slice(0, max).join("");
}
function cleanPlace(input) {
  if (!input || typeof input !== "object") return null;
  const p = input;
  const at2 = p.position;
  if (!Array.isArray(at2) || at2.length !== 3 || !at2.every(finite2) || at2.some((n) => Math.abs(n) > PANEL_LIMITS.reach)) return null;
  if (!finite2(p.width)) return null;
  return {
    position: [at2[0], at2[1], at2[2]],
    yaw: finite2(p.yaw) ? (p.yaw % 360 + 360) % 360 : 0,
    pitch: finite2(p.pitch) ? clamp(p.pitch, -60, 60) : 0,
    width: clamp(p.width, PANEL_LIMITS.minWidth, PANEL_LIMITS.maxWidth)
  };
}
function cleanSource(input) {
  if (!input || typeof input !== "object") return null;
  const s = input;
  const title = tidy(s.title, PANEL_LIMITS.titleChars);
  if (s.kind === "note") {
    const text = tidy(s.text, PANEL_LIMITS.noteChars, true);
    return text.trim() || title ? { kind: "note", title, text } : null;
  }
  if (s.kind === "picture" || s.kind === "video") {
    if (typeof s.src !== "string" || s.src.length === 0 || s.src.length > PANEL_LIMITS.srcChars) return null;
    if (!/^(kept:[a-z0-9-]{4,40}|https:\/\/|\/|\.\/|blob:)/.test(s.src)) return null;
    return { kind: s.kind, title, src: s.src };
  }
  return null;
}
function cleanRecords(input) {
  if (!Array.isArray(input)) return [];
  const out = [];
  for (const item of input) {
    if (!item || typeof item !== "object" || typeof item.id !== "string" || !ID.test(item.id) || out.some((r) => r.id === item.id)) continue;
    const source = cleanSource(item.source);
    const place = cleanPlace(item.place);
    if (!source || !place || "src" in source && source.src.startsWith("blob:")) continue;
    const look2 = item.look ? cleanLook(item.look) : null;
    const pin = cleanPin(item.pin);
    out.push({ id: item.id, source, place, ...look2 && (look2.opacity < 1 || look2.dark < 1) ? { look: look2 } : {}, ...pin ? { pin } : {} });
    if (out.length === PANEL_LIMITS.count) break;
  }
  return out;
}
function cleanPin(input) {
  if (!Array.isArray(input) || input.length !== 3 || !input.every(finite2)) return null;
  const z = clamp(input[2], -6, -0.25);
  return [clamp(input[0], -4, 4), clamp(input[1], -2.5, 2.5), z];
}
var turn = (from, to) => ((to - from) % 360 + 540) % 360 - 180;
function tagAlong(now, head2, dt, o = {}) {
  const ease = Math.min(1, dt * 5);
  const off = turn(now.yaw, head2.yaw);
  const turning = Math.abs(off) > (o.turn ?? 38) || now.turning && Math.abs(off) > 3;
  const [dx, dy, dz] = [head2.position[0] - now.position[0], head2.position[1] - now.position[1], head2.position[2] - now.position[2]];
  const far = hypot36(dx, dy, dz);
  const moving = far > (o.reach ?? 0.4) || now.moving && far > 0.03;
  return {
    yaw: turning ? ((now.yaw + off * ease) % 360 + 360) % 360 : now.yaw,
    position: moving ? [now.position[0] + dx * ease, now.position[1] + dy * ease, now.position[2] + dz * ease] : now.position,
    turning,
    moving
  };
}
function facing(at2, head2) {
  const [dx, dy, dz] = [head2[0] - at2[0], head2[1] - at2[1], head2[2] - at2[2]];
  const flat = hypot11(dx, dz);
  if (flat < 1e-6) return { yaw: 0, pitch: 0 };
  const deg = 180 / Math.PI;
  return { yaw: (Math.atan2(dx, dz) * deg % 360 + 360) % 360, pitch: clamp(-Math.atan2(dy, flat) * deg, -35, 35) };
}
function inFront(head2, yawDegrees, already = 0, distance = 1.3) {
  const step = Math.ceil(already % 7 / 2) * 48 * (already % 2 ? -1 : 1);
  const a = (yawDegrees + step) * Math.PI / 180;
  return [head2[0] - Math.sin(a) * distance, clamp(head2[1] - 0.05, 0.6, 3), head2[2] - Math.cos(a) * distance];
}
function newId(random = Math.random) {
  return `p-${Array.from({ length: 10 }, () => Math.floor(random() * 36).toString(36)).join("")}`;
}
function wrapText(text, width, measure2, maxLines = 40) {
  const out = [];
  for (const paragraph of text.split("\n")) {
    let line = "";
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (measure2(next) <= width || !line) line = next;
      else {
        out.push(line);
        line = word;
      }
      while (measure2(line) > width && line.length > 1) {
        let cut = line.length - 1;
        while (cut > 1 && measure2(line.slice(0, cut)) > width) cut--;
        out.push(line.slice(0, cut));
        line = line.slice(cut);
      }
    }
    out.push(line);
    if (out.length > maxLines) break;
  }
  if (out.length > maxLines) {
    out.length = maxLines;
    out[maxLines - 1] = `${out[maxLines - 1].replace(/.$/u, "")}\u2026`;
  }
  return out;
}
var LIBRARY_LIMITS = { count: 60, thumbChars: 6e4 };
function cleanLibrary(input) {
  if (!Array.isArray(input)) return [];
  const out = [];
  for (const item of input) {
    if (!item || typeof item !== "object" || typeof item.id !== "string" || !ID.test(item.id) || out.some((x) => x.id === item.id)) continue;
    if (item.kind !== "picture" && item.kind !== "video") continue;
    const thumb = typeof item.thumb === "string" && item.thumb.length <= LIBRARY_LIMITS.thumbChars && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(item.thumb) ? item.thumb : "";
    out.push({ id: item.id, kind: item.kind, title: tidy(item.title, PANEL_LIMITS.titleChars), bytes: finite2(item.bytes) && item.bytes >= 0 ? item.bytes : 0, addedAt: finite2(item.addedAt) ? item.addedAt : 0, thumb });
  }
  return out.sort((a, b) => b.addedAt - a.addedAt).slice(0, LIBRARY_LIMITS.count);
}
function libraryPage(items, page, perPage) {
  const pages2 = Math.max(1, Math.ceil(items.length / perPage));
  const at2 = Math.min(pages2 - 1, Math.max(0, Math.floor(page)));
  return { items: items.slice(at2 * perPage, (at2 + 1) * perPage), page: at2, pages: pages2 };
}

// packages/sdk/src/library.ts
async function thumbnail(file, kind) {
  const draw2 = (source, w, h) => {
    if (!w || !h) return "";
    const canvas = document.createElement("canvas");
    canvas.width = 240;
    canvas.height = Math.max(1, Math.round(240 * h / w));
    canvas.getContext("2d").drawImage(source, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL("image/jpeg", 0.7);
    return data.length <= LIBRARY_LIMITS.thumbChars ? data : "";
  };
  try {
    if (kind === "picture") {
      const bitmap = await createImageBitmap(file);
      const data = draw2(bitmap, bitmap.width, bitmap.height);
      bitmap.close();
      return data;
    }
    const url = URL.createObjectURL(file);
    try {
      const video = document.createElement("video");
      video.muted = true;
      video.playsInline = true;
      video.preload = "auto";
      video.src = url;
      await new Promise((resolve, reject) => {
        video.addEventListener("loadeddata", () => resolve(), { once: true });
        video.addEventListener("error", () => reject(new Error("unreadable")), { once: true });
        setTimeout(() => reject(new Error("slow")), 4e3);
      });
      return draw2(video, video.videoWidth, video.videoHeight);
    } finally {
      URL.revokeObjectURL(url);
    }
  } catch {
    return "";
  }
}
var W = 1024;
var H = 768;
var COLS = 4;
var ROWS = 2;
var TOP2 = 96;
var FOOT = 104;
var WIDTH = 1.1;
function createLibrary(o) {
  const accent = `#${new THREE30.Color(o.accent ?? 16758364).getHexString()}`;
  const ink = o.textColor ?? "#eef5fb";
  let items = [];
  if (o.keep) {
    try {
      items = cleanLibrary(JSON.parse(localStorage.getItem(`${o.keep}:library`) ?? "[]"));
    } catch {
    }
  }
  const save = () => {
    stale = true;
    o.onChange?.();
    if (!o.keep) return;
    try {
      localStorage.setItem(`${o.keep}:library`, JSON.stringify(items));
    } catch {
    }
  };
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext("2d");
  const texture = new THREE30.CanvasTexture(canvas);
  texture.colorSpace = THREE30.SRGBColorSpace;
  texture.anisotropy = 8;
  const board = new THREE30.Mesh(new THREE30.PlaneGeometry(WIDTH, WIDTH * H / W), new THREE30.MeshBasicMaterial({ map: texture, toneMapped: false }));
  board.name = "library";
  const group = new THREE30.Group();
  group.name = "library";
  group.add(board);
  group.visible = false;
  o.scene.add(group);
  const unread = kitBoard(group);
  let page = 0;
  let removing = false;
  let aimed = null;
  let stale = true;
  let regions = [];
  const thumbs = /* @__PURE__ */ new Map();
  const thumbOf = (item) => {
    if (!item.thumb) return null;
    let image = thumbs.get(item.id);
    if (!image) {
      image = new Image();
      image.onload = () => stale = true;
      image.src = item.thumb;
      thumbs.set(item.id, image);
    }
    return image.complete && image.naturalWidth ? image : null;
  };
  const paint2 = () => {
    stale = false;
    regions = [];
    const shown2 = libraryPage(items, page, COLS * ROWS);
    page = shown2.page;
    g.fillStyle = "#0a1018";
    g.fillRect(0, 0, W, H);
    g.fillStyle = "#101a26";
    g.fillRect(0, 0, W, TOP2);
    g.fillStyle = ink;
    g.textBaseline = "middle";
    g.textAlign = "left";
    g.font = "bold 40px system-ui, sans-serif";
    g.fillText(removing ? "Select one to remove it" : "Your pictures and video", 36, TOP2 / 2 + 2, W - 200);
    const button = (id, label, x, y, w, h, on2 = false) => {
      regions.push({ id, x, y, w, h });
      const lit = aimed === id || on2;
      g.fillStyle = lit ? accent : "#162231";
      g.beginPath();
      g.roundRect(x, y, w, h, 16);
      g.fill();
      g.fillStyle = lit ? "#04070b" : ink;
      g.textAlign = "center";
      g.font = "bold 30px system-ui, sans-serif";
      g.fillText(label, x + w / 2, y + h / 2 + 2, w - 16);
      g.textAlign = "left";
    };
    button("close", "Close", W - 164, 18, 140, TOP2 - 36);
    if (shown2.items.length === 0) {
      g.fillStyle = ink;
      g.globalAlpha = 0.8;
      g.font = "34px system-ui, sans-serif";
      g.textAlign = "center";
      g.fillText("Nothing here yet.", W / 2, H / 2 - 40);
      g.fillText("Hang a picture or video on a flat screen,", W / 2, H / 2 + 10);
      g.fillText("or take a picture with the camera.", W / 2, H / 2 + 56);
      g.textAlign = "left";
      g.globalAlpha = 1;
    }
    const cellW = (W - 48) / COLS;
    const cellH = (H - TOP2 - FOOT - 24) / ROWS;
    shown2.items.forEach((item, i) => {
      const [x, y] = [24 + i % COLS * cellW + 10, TOP2 + 12 + Math.floor(i / COLS) * cellH + 8];
      const [w, h] = [cellW - 20, cellH - 16];
      const id = `item:${item.id}`;
      regions.push({ id, x, y, w, h });
      g.fillStyle = aimed === id ? accent : "#162231";
      g.beginPath();
      g.roundRect(x, y, w, h, 14);
      g.fill();
      const image = thumbOf(item);
      const [px, py, pw, ph] = [x + 8, y + 8, w - 16, h - 60];
      g.fillStyle = "#05090e";
      g.fillRect(px, py, pw, ph);
      if (image) {
        const scale = Math.min(pw / image.naturalWidth, ph / image.naturalHeight);
        const [dw, dh] = [image.naturalWidth * scale, image.naturalHeight * scale];
        g.drawImage(image, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh);
      }
      if (item.kind === "video") {
        g.fillStyle = "rgba(4, 7, 11, 0.7)";
        g.beginPath();
        g.arc(px + pw / 2, py + ph / 2, 30, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = ink;
        g.beginPath();
        g.moveTo(px + pw / 2 - 10, py + ph / 2 - 15);
        g.lineTo(px + pw / 2 + 16, py + ph / 2);
        g.lineTo(px + pw / 2 - 10, py + ph / 2 + 15);
        g.fill();
      }
      g.fillStyle = aimed === id ? "#04070b" : ink;
      g.font = "26px system-ui, sans-serif";
      g.fillText(item.title || (item.kind === "video" ? "A video" : "A picture"), x + 12, y + h - 26, w - 24);
    });
    const fy = H - FOOT + 14;
    if (shown2.pages > 1) {
      button("prev", "Earlier", 24, fy, 170, FOOT - 28);
      button("next", "Later", 206, fy, 170, FOOT - 28);
      g.fillStyle = ink;
      g.font = "28px system-ui, sans-serif";
      g.fillText(`${shown2.page + 1} of ${shown2.pages}`, 400, fy + (FOOT - 28) / 2 + 2);
    }
    if (items.length) button("removing", removing ? "Stop removing" : "Remove one", W - 300, fy, 276, FOOT - 28, removing);
    texture.needsUpdate = true;
  };
  const at2 = new THREE30.Vector3();
  const facing2 = new THREE30.Vector3();
  const api = {
    group,
    list: () => items,
    async add(file, name = "") {
      const kind = file.type.startsWith("image/") ? "picture" : file.type.startsWith("video/") ? "video" : null;
      if (!kind || file.size > PANEL_LIMITS.fileBytes || items.length >= LIBRARY_LIMITS.count) return null;
      const id = newId();
      if (await fileStore("readwrite", (s) => s.put(file, id)) === void 0) return null;
      const item = { id, kind, title: name.replace(/\.[a-z0-9]+$/i, "").slice(0, PANEL_LIMITS.titleChars), bytes: file.size, addedAt: Math.floor(Date.now() / 1e3), thumb: await thumbnail(file, kind) };
      items = cleanLibrary([item, ...items]);
      save();
      return items.find((x) => x.id === id) ?? null;
    },
    async remove(id) {
      if (!items.some((x) => x.id === id)) return;
      items = items.filter((x) => x.id !== id);
      thumbs.delete(id);
      await fileStore("readwrite", (s) => s.delete(id));
      save();
    },
    get showing() {
      return group.visible;
    },
    set showing(v) {
      if (v === group.visible) return;
      group.visible = v;
      removing = false;
      aimed = null;
      stale = true;
      if (v) {
        o.camera.getWorldPosition(at2);
        o.camera.getWorldDirection(facing2);
        facing2.y = 0;
        if (facing2.lengthSq() < 1e-6) facing2.set(0, 0, -1);
        facing2.normalize();
        group.position.set(at2.x + facing2.x * 1.15, Math.max(0.8, at2.y - 0.05), at2.z + facing2.z * 1.15);
        group.rotation.set(0, Math.atan2(-facing2.x, -facing2.z), 0);
      }
      o.onChange?.();
    },
    pick(raycaster) {
      if (!group.visible) return null;
      const hit = raycaster.intersectObject(board, false)[0];
      if (!hit?.uv) return null;
      noteHit(raycaster, hit);
      const [x, y] = [hit.uv.x * W, (1 - hit.uv.y) * H];
      const r = regions.find((q) => x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h);
      return `lib:${r?.id ?? ""}`;
    },
    boards: () => group.visible ? [{ surface: board, width: W, height: H, boxes: regions.map((r) => ({ id: `lib:${r.id}`, x: r.x, y: r.y, w: r.w, h: r.h, ...removing && r.id.startsWith("item:") ? { careful: true } : {} })), menu: true }] : [],
    aim(hit) {
      const id = hit?.startsWith("lib:") ? hit.slice(4) || null : null;
      if (id === aimed) return;
      aimed = id;
      stale = true;
    },
    press(hit) {
      if (!group.visible || !hit.startsWith("lib:")) return;
      const id = hit.slice(4);
      if (id === "close") api.showing = false;
      else if (id === "prev") page--;
      else if (id === "next") page++;
      else if (id === "removing") removing = !removing;
      else if (id.startsWith("item:")) {
        const item = items.find((x) => x.id === id.slice(5));
        if (item && removing) void api.remove(item.id);
        else if (item) o.onChoose(item);
      }
      stale = true;
    },
    pointOf(hit) {
      const r = hit.startsWith("lib:") ? regions.find((q) => q.id === hit.slice(4)) : null;
      if (!r || !group.visible) return null;
      const height = WIDTH * H / W;
      group.updateMatrixWorld(true);
      return board.localToWorld(new THREE30.Vector3(((r.x + r.w / 2) / W - 0.5) * WIDTH, (0.5 - (r.y + r.h / 2) / H) * height, 0));
    },
    info: () => ({ showing: group.visible, page, pages: libraryPage(items, page, COLS * ROWS).pages, removing, cells: regions.map((r) => r.id) }),
    update() {
      if (group.visible && stale) paint2();
    },
    dispose() {
      unread();
      o.scene.remove(group);
      board.geometry.dispose();
      board.material.dispose();
      texture.dispose();
    }
  };
  return api;
}

// packages/sdk/src/panels.ts
var BAR = 0.085;
var GAP = 0.012;
var BUTTON = 0.062;
var DEG = Math.PI / 180;
function canvasTexture(width, height, draw2) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  draw2(canvas.getContext("2d"), width, height);
  const texture = new THREE31.CanvasTexture(canvas);
  texture.colorSpace = THREE31.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
function noteTexture(source, ink) {
  const W3 = 1024;
  const pad = 56;
  const measure2 = document.createElement("canvas").getContext("2d");
  measure2.font = "40px system-ui, sans-serif";
  const lines = wrapText(source.text, W3 - pad * 2, (s) => measure2.measureText(s).width);
  const H3 = Math.round(Math.min(2048, Math.max(360, pad * 2 + lines.length * 56 + 12)));
  const texture = canvasTexture(W3, H3, (g) => {
    g.fillStyle = "#0a1018";
    g.fillRect(0, 0, W3, H3);
    g.fillStyle = ink;
    g.textBaseline = "top";
    g.font = "40px system-ui, sans-serif";
    lines.forEach((line, i) => g.fillText(line, pad, pad + i * 56));
  });
  return { texture, aspect: W3 / H3 };
}
function glyphTexture(glyph, ink) {
  return canvasTexture(128, 128, (g) => {
    g.fillStyle = "#101a26";
    g.beginPath();
    g.roundRect(4, 4, 120, 120, 26);
    g.fill();
    g.strokeStyle = ink;
    g.fillStyle = ink;
    g.lineWidth = 11;
    g.lineCap = "round";
    g.beginPath();
    if (glyph === "close") {
      g.moveTo(42, 42);
      g.lineTo(86, 86);
      g.moveTo(86, 42);
      g.lineTo(42, 86);
      g.stroke();
    } else if (glyph === "smaller" || glyph === "larger") {
      g.moveTo(38, 64);
      g.lineTo(90, 64);
      if (glyph === "larger") {
        g.moveTo(64, 38);
        g.lineTo(64, 90);
      }
      g.stroke();
    } else if (glyph === "glass") {
      g.lineWidth = 8;
      g.strokeRect(38, 38, 52, 52);
      g.beginPath();
      g.moveTo(38, 90);
      g.lineTo(90, 38);
      g.lineTo(90, 90);
      g.closePath();
      g.fill();
    } else if (glyph === "pin") {
      g.lineWidth = 9;
      g.arc(64, 50, 17, 0, Math.PI * 2);
      g.fill();
      g.beginPath();
      g.moveTo(64, 62);
      g.lineTo(64, 98);
      g.stroke();
    } else if (glyph === "play") {
      g.moveTo(48, 36);
      g.lineTo(92, 64);
      g.lineTo(48, 92);
      g.closePath();
      g.fill();
    } else {
      g.fillRect(42, 38, 16, 52);
      g.fillRect(70, 38, 16, 52);
    }
  });
}
function barTexture(title, ink) {
  return canvasTexture(1024, Math.round(1024 * BAR), (g, w, h) => {
    g.fillStyle = "#101a26";
    g.fillRect(0, 0, w, h);
    g.fillStyle = ink;
    g.textBaseline = "middle";
    g.font = "bold 42px system-ui, sans-serif";
    g.fillText(title, 96, h / 2 + 2, w - 96 - 440);
  });
}
function createPanels(o) {
  const accent = new THREE31.Color(o.accent ?? 16758364);
  const ink = o.textColor ?? "#eef5fb";
  const root = new THREE31.Group();
  root.name = "panels";
  o.scene.add(root);
  const live = /* @__PURE__ */ new Map();
  const unread = /* @__PURE__ */ new Map();
  const metal = createAlloy(accent, { gloss: 0.5 });
  const glyphs = /* @__PURE__ */ new Map();
  const glyph = (g) => glyphs.get(g) ?? (glyphs.set(g, glyphTexture(g, ink)), glyphs.get(g));
  const frameShape = (() => {
    const b = new MeshBuilder().at();
    b.tone = new THREE31.Color(1186340);
    b.light = accent.clone();
    b.box([1, 1, 0.022], [0, 0, 0], { bevel: 8e-3 });
    return b.geometry();
  })();
  const head2 = new THREE31.Vector3();
  const at2 = new THREE31.Vector3();
  const headV3 = () => {
    o.camera.getWorldPosition(head2);
    return [head2.x, head2.y, head2.z];
  };
  const save = () => {
    o.onChange?.();
    if (!o.keep) return;
    try {
      localStorage.setItem(
        o.keep,
        JSON.stringify([...live.values()].flatMap((p) => p.record ? [{ id: p.record.id, source: p.record.source, place: p.place(), ...p.seeThrough.opacity < 1 || p.seeThrough.dark < 1 ? { look: p.seeThrough } : {}, ...p.pinAt ? { pin: p.pinAt } : {} }] : []))
      );
    } catch {
    }
  };
  const keyboard = createKeyboard({ scene: o.scene, camera: o.camera, accent, textColor: ink, ...o.session ? { session: o.session } : {} });
  const library = createLibrary({
    scene: o.scene,
    camera: o.camera,
    accent,
    textColor: ink,
    ...o.keep ? { keep: o.keep } : {},
    onChoose: (item) => {
      try {
        open({ kind: item.kind, title: item.title, src: `kept:${item.id}` });
      } catch {
      }
    },
    onChange: () => {
      const have = new Set(library.list().map((x) => `kept:${x.id}`));
      for (const p of [...live.values()]) if (p.source.kind !== "custom" && "src" in p.source && p.source.src.startsWith("kept:") && !have.has(p.source.src)) p.close();
      o.onChange?.();
    }
  });
  const layout = (p) => {
    const h = 1 / p.aspect;
    p.body.scale.set(1, h, 1);
    const top = h / 2 + GAP + BAR / 2;
    if (!p.held) {
      p.bar.position.set(0, top, 0);
      p.bar.quaternion.identity();
      p.bar.scale.set(1, 1, 1);
    }
    const frame3 = p.group.getObjectByName("frame");
    if (frame3) {
      frame3.scale.set(1.03, h + BAR + GAP + 0.03, 1);
      frame3.position.set(0, (BAR + GAP) / 2, -0.014);
    }
    let x = 0.5 - BUTTON / 2 - 0.012;
    for (const name of ["close", "larger", "smaller", "glass", "pin"]) {
      p.buttons.get(name)?.position.set(x, top, 4e-3);
      x -= BUTTON + 0.014;
    }
    p.buttons.get("play")?.position.set(-0.5 + BUTTON / 2 + 0.012, top, 4e-3);
    p.group.scale.setScalar(p.width);
  };
  const setPlace = (p, place) => {
    if (place.position) p.group.position.set(...place.position);
    if (place.yaw !== void 0 || place.pitch !== void 0) {
      const now = p.place();
      p.group.rotation.set((place.pitch ?? now.pitch) * DEG, (place.yaw ?? now.yaw) * DEG, 0, "YXZ");
    }
    if (place.width !== void 0) {
      p.width = Math.min(PANEL_LIMITS.maxWidth, Math.max(PANEL_LIMITS.minWidth, place.width));
      layout(p);
    }
  };
  const applyLook = (p) => {
    const material = p.body.material;
    const solid = p.seeThrough.opacity >= 1 && p.seeThrough.dark >= 1;
    material.opacity = p.seeThrough.opacity;
    material.transparent = !solid;
    material.depthWrite = solid;
    p.dark.value = p.seeThrough.dark;
    p.body.renderOrder = solid ? 0 : 2;
    const frame3 = p.group.getObjectByName("frame");
    if (frame3) frame3.visible = solid;
    material.needsUpdate = true;
  };
  const seeThroughDark = (material, dark) => {
    material.onBeforeCompile = (shader) => {
      shader.uniforms.nswpDark = dark;
      shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\nuniform float nswpDark;").replace("#include <map_fragment>", "#include <map_fragment>\n	diffuseColor.a *= mix(nswpDark, 1.0, smoothstep(0.02, 0.2, dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114))));");
    };
    material.customProgramCacheKey = () => "nswp-panel-body";
  };
  const presenting = () => !!o.session?.();
  let follow = null;
  const anchorAt = new THREE31.Vector3();
  const anchorTurn = new THREE31.Quaternion();
  const offset = new THREE31.Vector3();
  const UP = new THREE31.Vector3(0, 1, 0);
  const anchor = (dt) => {
    o.camera.getWorldPosition(anchorAt);
    if (!presenting()) {
      o.camera.getWorldQuaternion(anchorTurn);
      follow = null;
      return;
    }
    o.camera.getWorldDirection(at2);
    const head3 = { position: anchorAt.toArray(), yaw: Math.atan2(-at2.x, -at2.z) / DEG };
    follow = follow ? tagAlong(follow, head3, dt) : { ...head3, turning: false, moving: false };
    anchorAt.set(...follow.position);
    anchorTurn.setFromAxisAngle(UP, follow.yaw * DEG);
  };
  const pinFrom = (p) => {
    anchor(0);
    offset.copy(p.group.position).sub(anchorAt).applyQuaternion(anchorTurn.clone().invert());
    return cleanPin(offset.toArray());
  };
  const turnToFace = (p) => {
    const f = facing(p.group.position.toArray(), headV3());
    p.group.rotation.set(f.pitch * DEG, f.yaw * DEG, 0, "YXZ");
  };
  const close = (p) => {
    if (!live.delete(p.id)) return;
    unread.get(p.id)?.();
    unread.delete(p.id);
    p.release?.();
    p.video?.pause();
    if (p.video) p.video.src = "";
    if (p.blobUrl) URL.revokeObjectURL(p.blobUrl);
    if (glow.parent === p.group) glow.removeFromParent();
    root.remove(p.group);
    p.bar.removeFromParent();
    for (const mesh of [p.body, p.bar]) {
      mesh.geometry.dispose();
      const m = mesh.material;
      if (p.source.kind !== "custom" || mesh !== p.body) m.map?.dispose();
      m.dispose();
    }
    for (const b of p.buttons.values()) b.material.dispose();
    save();
    if (p.source.kind === "custom") p.source.onClose?.();
  };
  const flat = (texture, w = 1, h = 1) => new THREE31.Mesh(new THREE31.PlaneGeometry(w, h), new THREE31.MeshBasicMaterial({ map: texture, color: texture ? 16777215 : 659480, toneMapped: false }));
  const open = (content, opts = {}) => {
    const source = content.kind === "custom" ? content : cleanSource(content);
    if (!source) throw new Error("nswp-sdk: a panel needs something to show (a note with words, or a picture or video with an address).");
    if (live.size >= PANEL_LIMITS.count && !(opts.id && live.has(opts.id))) throw new Error(`nswp-sdk: ${PANEL_LIMITS.count} panels are open. Put one away first.`);
    const id = opts.id ?? newId();
    live.get(id)?.close();
    const group = new THREE31.Group();
    group.name = `panel:${id}`;
    unread.set(id, kitBoard(group));
    const body = flat(null);
    body.name = `${id}:body`;
    const bar = flat(barTexture(source.title || (source.kind === "note" ? "Note" : source.kind === "picture" ? "Picture" : source.kind === "video" ? "Video" : ""), ink), 1, BAR);
    bar.name = `${id}:bar`;
    const frame3 = new THREE31.Mesh(frameShape, metal);
    frame3.name = "frame";
    frame3.raycast = () => {
    };
    const buttons = /* @__PURE__ */ new Map();
    const button = (name, g) => {
      const mesh = flat(glyph(g), BUTTON, BUTTON);
      mesh.name = `${id}:${name}`;
      buttons.set(name, mesh);
      group.add(mesh);
    };
    button("close", "close");
    button("larger", "larger");
    button("smaller", "smaller");
    button("glass", "glass");
    button("pin", "pin");
    const dark = { value: 1 };
    seeThroughDark(body.material, dark);
    if (source.kind === "video") button("play", "play");
    group.add(frame3, body, bar);
    root.add(group);
    const p = {
      id,
      group,
      source,
      record: null,
      body,
      bar,
      buttons,
      video: null,
      aspect: 16 / 9,
      width: source.kind === "note" ? 0.8 : 1.1,
      ready: false,
      held: false,
      seeThrough: cleanLook(opts.look),
      dark,
      pinAt: null,
      get look() {
        return { ...p.seeThrough };
      },
      setLook(look2) {
        p.seeThrough = cleanLook({ ...p.seeThrough, ...look2 });
        applyLook(p);
        save();
      },
      get pin() {
        return p.pinAt ? [...p.pinAt] : null;
      },
      setPinned(on2) {
        p.pinAt = on2 ? pinFrom(p) : null;
        lit(p);
        save();
      },
      place() {
        const e = new THREE31.Euler().setFromQuaternion(group.quaternion, "YXZ");
        const round2 = (n) => Math.round(n * 1e3) / 1e3;
        return { position: group.position.toArray().map(round2), yaw: round2((e.y / DEG % 360 + 360) % 360), pitch: round2(e.x / DEG), width: round2(p.width) };
      },
      moveTo(place) {
        setPlace(p, place);
        save();
      },
      close: () => close(p)
    };
    live.set(id, p);
    const show = (texture, aspect) => {
      const material = body.material;
      material.map = texture;
      material.color.set(16777215);
      material.needsUpdate = true;
      p.aspect = Math.min(4, Math.max(0.25, aspect));
      p.ready = true;
      layout(p);
      applyLook(p);
    };
    if (source.kind === "note") {
      const drawn5 = noteTexture(source, ink);
      show(drawn5.texture, drawn5.aspect);
    } else if (source.kind === "custom") show(source.texture, source.aspect);
    else {
      void (async () => {
        let src = source.src;
        if (src.startsWith("kept:")) {
          const blob = await fileStore("readonly", (s) => s.get(src.slice(5)));
          if (!blob) return void (live.has(id) && p.close());
          if (!live.has(id)) return;
          src = p.blobUrl = URL.createObjectURL(blob);
        }
        if (source.kind === "picture") {
          const image = new Image();
          image.onload = () => {
            if (!live.has(id)) return;
            const texture = new THREE31.Texture(image);
            texture.colorSpace = THREE31.SRGBColorSpace;
            texture.needsUpdate = true;
            show(texture, image.naturalWidth / Math.max(1, image.naturalHeight));
          };
          image.src = src;
        } else {
          const video = document.createElement("video");
          video.playsInline = true;
          video.loop = true;
          video.preload = "metadata";
          p.video = video;
          video.addEventListener("loadedmetadata", () => {
            if (!live.has(id) || !video.videoWidth) return;
            const texture = new THREE31.VideoTexture(video);
            texture.colorSpace = THREE31.SRGBColorSpace;
            show(texture, video.videoWidth / video.videoHeight);
          });
          const mark = () => {
            const m = buttons.get("play")?.material;
            if (m) m.map = glyph(video.paused ? "play" : "pause");
            o.onChange?.();
          };
          video.addEventListener("play", mark);
          video.addEventListener("pause", mark);
          video.src = src;
        }
      })();
    }
    layout(p);
    const given = opts.place ? { ...opts.place } : {};
    if (!given.position) given.position = inFront(headV3(), o.camera.getWorldDirection(at2).x === 0 && at2.z === 0 ? 0 : Math.atan2(-at2.x, -at2.z) / DEG, live.size - 1);
    setPlace(p, given);
    if (given.yaw === void 0) turnToFace(p);
    if (o.input) {
      p.release = o.input.grabbable(bar, {
        reach: 0.12,
        pull: false,
        // The bar is its own mark. A ring by it would put the pointer away for a hand that reads or presses the panel.
        mark: false,
        onGrab: () => {
          p.held = true;
        },
        onRelease: () => {
          p.held = false;
          group.add(bar);
          layout(p);
          turnToFace(p);
          if (p.pinAt) p.pinAt = pinFrom(p);
          save();
        }
      });
    }
    applyLook(p);
    p.pinAt = opts.pin ? cleanPin(opts.pin) : null;
    lit(p);
    if (opts.keep !== false && source.kind !== "custom" && !("src" in source && source.src.startsWith("blob:"))) p.record = { id, source, place: p.place() };
    save();
    return p;
  };
  const restored = (async () => {
    if (!o.keep) return;
    let kept2 = [];
    try {
      kept2 = cleanRecords(JSON.parse(localStorage.getItem(o.keep) ?? "[]"));
    } catch {
    }
    for (const r of kept2) {
      const place = cleanPlace(r.place);
      if (place) open(r.source, { id: r.id, place, ...r.look ? { look: r.look } : {}, ...r.pin ? { pin: r.pin } : {} });
    }
  })();
  const targets = () => [...live.values()].flatMap((p) => [p.body, ...p.held ? [] : [p.bar], ...p.buttons.values()]);
  let aimed = null;
  let pointed = null;
  let drag = null;
  const NAMED = ":body#";
  const namedIn = (hit) => {
    const cut = hit?.indexOf(NAMED) ?? -1;
    const p = cut < 0 ? void 0 : live.get(hit.slice(0, cut));
    const button = p && namedOn(p).find((b) => b.id === hit.slice(cut + NAMED.length));
    return p && button ? { p, button } : null;
  };
  const namedOn = (p) => p.source.kind === "custom" && p.source.onPress && p.source.buttons?.() || [];
  const glow = new THREE31.Mesh(new THREE31.PlaneGeometry(1, 1), new THREE31.MeshBasicMaterial({ color: accent, transparent: true, opacity: 0.3, depthWrite: false, toneMapped: false }));
  glow.name = "nswp-panel-lit";
  glow.renderOrder = 3;
  glow.raycast = () => {
  };
  const shine = (hit) => {
    const on2 = namedIn(hit);
    if (!on2 || on2.button.off) return void glow.removeFromParent();
    const { p, button: b } = on2;
    const h = 1 / p.aspect;
    if (glow.parent !== p.group) p.group.add(glow);
    glow.position.set(b.x + b.w / 2 - 0.5, (0.5 - b.y - b.h / 2) * h, 3e-3);
    glow.scale.set(b.w, b.h * h, 1);
  };
  const find = (hit) => {
    const named = hit.indexOf(NAMED);
    const cut = named < 0 ? hit.lastIndexOf(":") : named;
    if (named >= 0) hit = hit.slice(0, named + NAMED.length - 1);
    const p = live.get(hit.slice(0, cut));
    return p ? [p, hit.slice(cut + 1)] : null;
  };
  const tint = (hit, on2) => {
    const found = hit ? find(hit) : null;
    const mesh = found?.[0].buttons.get(found[1]);
    if (mesh) mesh.material.color.copy(on2 || found[1] === "pin" && found[0].pinAt ? accent : new THREE31.Color(16777215));
  };
  const lit = (p) => p.buttons.get("pin").material.color.copy(p.pinAt ? accent : new THREE31.Color(16777215));
  const api = {
    open,
    async openFile(file) {
      const kind = file.type.startsWith("image/") ? "picture" : file.type.startsWith("video/") ? "video" : null;
      if (!kind || file.size > PANEL_LIMITS.fileBytes) return null;
      const item = await library.add(file, file.name ?? "");
      if (item) return open({ kind, title: item.title, src: `kept:${item.id}` });
      return open({ kind, title: (file.name ?? "").replace(/\.[a-z0-9]+$/i, ""), src: URL.createObjectURL(file) }, { keep: false });
    },
    keyboard,
    library,
    pointOf: (hit) => hit.startsWith("kb:") ? keyboard.pointOf(hit) : hit.startsWith("lib:") ? library.pointOf(hit) : null,
    list: () => [...live.values()],
    get visible() {
      return root.visible;
    },
    set visible(v) {
      root.visible = v;
      if (!v) for (const p of live.values()) p.video?.pause();
      o.onChange?.();
    },
    pick(raycaster) {
      const above = keyboard.pick(raycaster) ?? library.pick(raycaster);
      if (above) return above;
      if (!root.visible) return null;
      const hit = raycaster.intersectObjects(targets(), false)[0];
      if (hit) noteHit(raycaster, hit);
      if (!hit) return pointed = null;
      let name = hit.object.name;
      if (hit.uv) {
        const [x, y] = [hit.uv.x, 1 - hit.uv.y];
        const found = find(name);
        const on2 = found?.[1] === "body" ? [...namedOn(found[0])].reverse().find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) : void 0;
        if (on2) name += `#${on2.id}`;
        pointed = { name, x, y };
      } else pointed = null;
      return name;
    },
    aim(hit) {
      keyboard.aim(hit);
      library.aim(hit);
      shine(hit);
      if (hit === aimed) return;
      tint(aimed, false);
      aimed = hit;
      tint(aimed, true);
    },
    boards() {
      const all2 = [...keyboard.boards(), ...library.boards()];
      if (!root.visible) return all2;
      const whole2 = (mesh, careful = false) => ({ surface: mesh, width: 1, height: 1, boxes: [{ id: mesh.name, x: 0, y: 0, w: 1, h: 1, ...careful ? { careful } : {} }], menu: false });
      for (const p of live.values()) {
        for (const [part, mesh] of p.buttons) all2.push(whole2(mesh, part === "close"));
        const named = namedOn(p);
        if (named.length) all2.push({ surface: p.body, width: 1, height: 1, boxes: named.map(({ careful, ...b }) => ({ ...b, id: `${p.body.name}#${b.id}`, ...careful === false ? {} : { careful: true } })), menu: false });
        else if (p.video || p.source.kind === "custom" && p.source.onPress) all2.push(whole2(p.body));
      }
      return all2;
    },
    press(hit) {
      if (hit.startsWith("kb:")) return keyboard.press(hit);
      if (hit.startsWith("lib:")) return library.press(hit);
      const found = find(hit);
      if (!found) return;
      const [p, part] = found;
      if (part === "close") return p.close();
      if (part === "larger" || part === "smaller") {
        p.moveTo({ width: p.width * (part === "larger" ? 1.25 : 0.8) });
        return;
      }
      if (part === "glass") return p.setLook(nextLook(p.seeThrough));
      if (part === "pin") return p.setPinned(!p.pinAt);
      if (part === "body" && p.source.kind === "custom") {
        const b = namedIn(hit)?.button;
        const [x, y] = pointed?.name === hit ? [pointed.x, pointed.y] : b ? [b.x + b.w / 2, b.y + b.h / 2] : [0.5, 0.5];
        return p.source.onPress?.(x, y);
      }
      if ((part === "play" || part === "body") && p.video) void (p.video.paused ? p.video.play().catch(() => {
      }) : Promise.resolve(p.video.pause()));
    },
    pointer(phase, raycaster) {
      if (phase === "down") {
        if (keyboard.pick(raycaster) ?? library.pick(raycaster)) return false;
        const hit = root.visible ? raycaster.intersectObjects(targets(), false)[0] : void 0;
        const found = hit ? find(hit.object.name) : null;
        if (!found || found[1] !== "bar") return false;
        drag = { p: found[0], far: hit.distance, moved: false };
        return true;
      }
      if (!drag) return false;
      if (phase === "move") {
        const p = drag.p;
        const down = (1 / p.aspect / 2 + GAP + BAR / 2) * p.width;
        raycaster.ray.at(drag.far, at2);
        p.group.position.set(at2.x, at2.y - down, at2.z);
        turnToFace(p);
        drag.moved = true;
        return true;
      }
      const moved = drag.moved;
      if (moved && drag.p.pinAt) drag.p.pinAt = pinFrom(drag.p);
      drag = null;
      if (moved) save();
      return moved;
    },
    update(t, dt = 1 / 60) {
      metal.tick(t);
      keyboard.update(t);
      library.update();
      if ([...live.values()].some((p) => p.pinAt)) {
        anchor(dt);
        for (const p of live.values()) {
          if (!p.pinAt || p.held || drag?.p === p) continue;
          offset.set(...p.pinAt).applyQuaternion(anchorTurn).add(anchorAt);
          p.group.position.copy(offset);
          turnToFace(p);
        }
      }
      for (const p of live.values()) {
        if (!p.held) continue;
        p.bar.getWorldPosition(at2);
        const down = (1 / p.aspect / 2 + GAP + BAR / 2) * p.width;
        p.group.position.set(at2.x, at2.y - down, at2.z);
        turnToFace(p);
      }
    },
    restored,
    info: () => [...live.values()].map((p) => ({
      id: p.id,
      kind: p.source.kind,
      title: p.source.title,
      place: p.place(),
      playing: p.video ? !p.video.paused : null,
      held: p.held,
      ready: p.ready,
      look: { ...p.seeThrough },
      pinned: !!p.pinAt
    })),
    dispose() {
      for (const p of live.values()) {
        p.release?.();
        p.video?.pause();
        if (p.blobUrl) URL.revokeObjectURL(p.blobUrl);
      }
      live.clear();
      for (const stop of unread.values()) stop();
      unread.clear();
      keyboard.dispose();
      library.dispose();
      o.scene.remove(root);
      frameShape.dispose();
      metal.dispose();
      for (const g of glyphs.values()) g.dispose();
    }
  };
  return api;
}
function askForNote(done) {
  const dialog = document.createElement("dialog");
  dialog.setAttribute("aria-label", "Write a note");
  Object.assign(dialog.style, { width: "min(92vw, 520px)", padding: "20px", border: "1px solid #2a3a4a", borderRadius: "14px", background: "#0a1018", color: "#eef5fb", font: "16px/1.5 system-ui, sans-serif" });
  const field = (el, label) => {
    const wrap2 = document.createElement("label");
    wrap2.textContent = label;
    Object.assign(wrap2.style, { display: "grid", gap: "6px", marginBottom: "14px" });
    Object.assign(el.style, { font: "inherit", padding: "10px", color: "inherit", background: "#101a26", border: "1px solid #2a3a4a", borderRadius: "8px" });
    wrap2.append(el);
    return wrap2;
  };
  const title = document.createElement("input");
  title.maxLength = PANEL_LIMITS.titleChars;
  const text = document.createElement("textarea");
  text.rows = 7;
  text.maxLength = PANEL_LIMITS.noteChars;
  const row = document.createElement("div");
  Object.assign(row.style, { display: "flex", gap: "10px", justifyContent: "flex-end" });
  const button = (label, primary, act) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    Object.assign(b.style, { font: "inherit", fontWeight: primary ? "700" : "500", padding: "10px 18px", borderRadius: "8px", border: "1px solid #2a3a4a", background: primary ? "#eef5fb" : "none", color: primary ? "#04070b" : "inherit", cursor: "pointer" });
    b.addEventListener("click", act);
    return b;
  };
  const finish = (note) => {
    dialog.close();
    dialog.remove();
    done(note);
  };
  row.append(
    button("Cancel", false, () => finish(null)),
    button("Hang it", true, () => finish(text.value.trim() || title.value.trim() ? { title: title.value, text: text.value } : null))
  );
  dialog.addEventListener("cancel", () => finish(null));
  dialog.append(field(title, "A heading, if you want one"), field(text, "The note"), row);
  document.body.append(dialog);
  dialog.showModal();
  text.focus();
}
function addPanelControls(controls, panels, o) {
  const note = () => o.presenting() ? "Take a panel by its bar to move it. Write a note on the keyboard, or hang something from your pictures and video." : `Notes, pictures and video in frames you can hang anywhere. Drag one by its bar.${o.kept ? " They are kept in this browser and are here next visit." : ""} A panel can't show another website.`;
  controls.addSection({ id: "panels", label: "Panels", icon: "panel", note });
  const hang = (source) => {
    try {
      panels.open(source);
    } catch (err) {
      controls.say(err instanceof Error && /Put one away/.test(err.message) ? `${PANEL_LIMITS.count} panels are open. Put one away first.` : "That couldn't be hung.");
    }
  };
  const hangFile = (file) => void panels.openFile(file).then(
    (p) => controls.say(p ? "Hung in front of you." : file.size > PANEL_LIMITS.fileBytes ? "That file is too large to hang: 64 MB at most." : "Only pictures and videos can be hung."),
    () => controls.say(`${PANEL_LIMITS.count} panels are open. Put one away first.`)
  );
  controls.add(
    {
      id: "panel-note",
      section: "panels",
      icon: "note",
      label: "Write a note",
      short: "Note",
      act: () => {
        if (o.presenting()) {
          void panels.keyboard.ask({ title: "A note. Done hangs it in front of you.", multiline: true, maxLength: PANEL_LIMITS.noteChars }).then((text) => {
            if (text?.trim()) hang({ kind: "note", title: "", text });
          });
        } else
          askForNote((n) => {
            if (n) hang({ kind: "note", ...n });
          });
      }
    },
    {
      id: "panel-library",
      section: "panels",
      icon: "panel",
      on: () => panels.library.showing,
      label: () => panels.library.showing ? "Put your pictures and video away" : "Your pictures and video",
      short: "Yours",
      act: () => {
        panels.library.showing = !panels.library.showing;
      }
    },
    // The device's own files: the browser shows those itself, as a flat window, so this is offered outside a headset.
    { id: "panel-file", section: "panels", icon: "panel", kind: "file", accept: ["image", "video"], label: "Hang a picture or video from this device", short: "Hang", hidden: o.presenting, act: (_typed, file) => void (file && hangFile(file)) },
    {
      id: "panel-hide",
      section: "panels",
      icon: "exit",
      hidden: () => panels.list().length === 0,
      on: () => !panels.visible,
      label: () => panels.visible ? "Hide your panels" : "Show your panels",
      short: "Hide",
      act: () => {
        panels.visible = !panels.visible;
      }
    }
  );
}

// packages/sdk/src/floor-mark.ts
import * as THREE32 from "three";
var MOST2 = 140;
var TURNS = 16;
function createFloorMarks(accent, opts = {}) {
  const y = opts.height ?? 0.02;
  const group = new THREE32.Group();
  group.name = "floor-marks";
  const paint2 = (opacity) => new THREE32.MeshBasicMaterial({ color: accent, transparent: true, opacity, depthTest: false, depthWrite: false });
  const flat = (o) => {
    o.rotation.x = -Math.PI / 2;
    o.renderOrder = 5;
    o.raycast = () => {
    };
    o.visible = false;
    group.add(o);
    return o;
  };
  const ring = flat(new THREE32.Mesh(new THREE32.RingGeometry(0.26, 0.34, 48), paint2(0.85)));
  const dot = flat(new THREE32.Mesh(new THREE32.CircleGeometry(0.14, 28), paint2(0.95)));
  const halo = flat(new THREE32.Mesh(new THREE32.RingGeometry(0.26, 0.3, 48), paint2(0.7)));
  const line = flat(new THREE32.InstancedMesh(new THREE32.CircleGeometry(0.07, 14), paint2(0.8), MOST2));
  line.rotation.x = 0;
  line.frustumCulled = false;
  const knots = flat(new THREE32.InstancedMesh(new THREE32.RingGeometry(0.1, 0.15, 24), paint2(0.85), TURNS));
  knots.rotation.x = 0;
  knots.frustumCulled = false;
  const place = new THREE32.Matrix4();
  const lie = new THREE32.Quaternion().setFromEuler(new THREE32.Euler(-Math.PI / 2, 0, 0));
  const at2 = new THREE32.Vector3();
  const one2 = new THREE32.Vector3(1, 1, 1);
  let shown2 = { ring: null, dot: null, dots: 0, turns: 0 };
  return {
    group,
    update(o) {
      ring.visible = !!o.hover;
      if (o.hover) ring.position.set(o.hover[0], y, o.hover[1]);
      const way2 = o.path?.length ? o.path : o.to ? [o.to] : [];
      const end = way2[way2.length - 1] ?? null;
      dot.visible = !!end;
      halo.visible = !!end;
      let dots = 0;
      let turns = 0;
      if (end) {
        dot.position.set(end[0], y, end[1]);
        halo.position.copy(dot.position);
        const pulse = o.t * 0.9 % 1;
        halo.scale.setScalar(1 + pulse * 0.9);
        halo.material.opacity = 0.7 * (1 - pulse);
        let from = o.from;
        way2.forEach((spot3, leg) => {
          for (const [x, z] of dotsBetween(from[0], from[1], spot3[0], spot3[1], { most: MOST2 - dots, clear: leg === 0 ? 0.45 : 0.32, short: leg === way2.length - 1 ? 0.3 : 0.32 })) {
            place.compose(at2.set(x, y, z), lie, one2);
            line.setMatrixAt(dots++, place);
          }
          if (leg < way2.length - 1 && turns < TURNS) {
            place.compose(at2.set(spot3[0], y, spot3[1]), lie, one2);
            knots.setMatrixAt(turns++, place);
          }
          from = spot3;
        });
        line.instanceMatrix.needsUpdate = true;
        knots.instanceMatrix.needsUpdate = true;
      }
      line.count = dots;
      line.visible = dots > 0;
      knots.count = turns;
      knots.visible = turns > 0;
      shown2 = { ring: o.hover ? [o.hover[0], o.hover[1]] : null, dot: end ? [end[0], end[1]] : null, dots, turns };
    },
    info: () => shown2,
    dispose() {
      for (const o of [ring, dot, halo, line, knots]) {
        o.geometry.dispose();
        o.material.dispose();
      }
      group.removeFromParent();
    }
  };
}

// packages/sdk/src/main-door-spot.ts
var MAIN_DOOR_SPOTS = [
  [-30, 5],
  [30, 5],
  [-38, 5],
  [38, 5],
  [-45, 5],
  [45, 5],
  [-30, 6.5],
  [30, 6.5],
  [-40, 6.5],
  [40, 6.5],
  [-30, 3.8],
  [30, 3.8],
  [-42, 3.8],
  [42, 3.8],
  [-22, 7.5],
  [22, 7.5],
  [-14, 8.5],
  [14, 8.5],
  [-54, 8],
  [54, 8],
  [-57, 6.5],
  [57, 6.5],
  [-60, 5.5],
  [60, 5.5],
  [0, 7]
];
var MAIN_DOOR_ROOM = { halfWide: 1.4, before: 1.6, fromDoors: DOOR_SPACING + 1, mainHalf: 1.28, doorHalf: 1.01, openingHalf: PORTAL_WIDTH / 2, hiddenMost: 0.25 };
function centrepieceSetting(said) {
  const o = said;
  if (!o || typeof o !== "object" || !Array.isArray(o.at) || o.at.length !== 2 || !o.at.every((n) => typeof n === "number" && Number.isFinite(n))) return null;
  const half = o.half === void 0 ? 1 : o.half;
  if (typeof half !== "number" || !Number.isFinite(half) || half <= 0) return null;
  return { at: [o.at[0], o.at[1]], half };
}
function mainDoorSetting(said) {
  if (said === false) return false;
  const o = said;
  if (!o || typeof o !== "object" || !Array.isArray(o.at) || o.at.length !== 2 || !o.at.every((n) => typeof n === "number" && Number.isFinite(n))) return null;
  return { at: [o.at[0], o.at[1]], ...typeof o.facing === "number" && Number.isFinite(o.facing) ? { facing: o.facing } : {} };
}
var RAD = Math.PI / 180;
function spotsFor(o, spots = MAIN_DOOR_SPOTS) {
  const [ax, az] = o.at;
  return spots.map((spot3) => {
    const [deg, far] = spot3;
    const a = (o.yaw + deg) * RAD;
    const x = ax - Math.sin(a) * far;
    const z = az - Math.cos(a) * far;
    const doors2 = o.doors ?? [];
    const c = o.centrepiece;
    const why = c && (Math.hypot(c.at[0] - x, c.at[1] - z) < c.half + MAIN_DOOR_ROOM.mainHalf || hides([ax, az], c.at, [x, z], c.half, 0)) ? "hides the centrepiece" : doors2.some(([dx, dz]) => Math.hypot(dx - x, dz - z) < MAIN_DOOR_ROOM.fromDoors) ? "near a door" : doors2.some((d) => hides([ax, az], d, [x, z])) ? "hides a door" : (o.keepSeen ?? []).some((k) => hides([ax, az], k.at, [x, z], k.half)) ? "hides the welcome" : (
      // The line straight ahead, as they arrive, is the world's own: what it is about stands there, solid or not (the
      // Observatory's orrery, 2026-12-21). The door's frame never crosses it.
      Math.cos(deg * RAD) > 0 && Math.abs(Math.sin(deg * RAD)) * far < MAIN_DOOR_ROOM.mainHalf ? "covers the middle" : null
    );
    const facing2 = Math.atan2(ax - x, az - z) / RAD;
    const { floor, between } = floorFor(ax, az, x, z);
    return { x: round(x), z: round(z), facing: round(facing2), points: [...floor, ...between], floor, between, spot: spot3, why };
  });
}
function mainDoorCandidates(o, which = "clear of the doors") {
  const all2 = spotsFor(o).filter((c) => (c.why === null || c.why === "covers the middle") === (which === "clear of the doors"));
  const besides = all2.filter((c) => c.why !== "hides the centrepiece");
  return (besides.length ? besides : all2).map(({ x, z, facing: facing2, points, floor, between, why }) => ({ x, z, facing: facing2, points, floor, between, ...why === "covers the middle" ? { middle: true } : {} }));
}
function mainDoorTries(o) {
  let taken2 = false;
  const sees = o.canSee ?? o.canStand;
  const clear = (points) => points.every(([px, pz]) => o.canStand(px, pz));
  const seen = (points) => points.every(([px, pz]) => sees(px, pz));
  const wrong = (c) => !clear(c.floor) ? "no floor" : !seen(c.floor) || !seen(c.between) ? "in the way" : null;
  if (o.exact) {
    const [x, z] = o.exact.at;
    const [lx, lz] = [x - o.at[0], z - o.at[1]];
    const spot3 = [round(Math.atan2(-lx, -lz) / RAD - o.yaw), round(Math.hypot(lx, lz))];
    const [c] = spotsFor(o, [spot3]);
    const but = c.why ?? wrong(c);
    return [{ x: round(x), z: round(z), spot: spot3, why: null, ...but ? { but } : {}, ...o.exact.facing !== void 0 ? { facing: o.exact.facing } : {} }];
  }
  const spots = spotsFor(o);
  const tries = spots.map((c) => {
    const { x, z, spot: spot3 } = c;
    if (taken2) return { x, z, spot: spot3, why: "not tried" };
    const reason = c.why ?? wrong(c);
    if (reason === null) taken2 = true;
    return { x, z, spot: spot3, why: reason };
  });
  if (taken2 || spots.length === 0) return tries;
  const ahead = spots.findIndex((c) => c.why === "covers the middle" && wrong(c) === null);
  if (ahead >= 0) {
    tries[ahead] = { ...tries[ahead], why: null, but: "covers the middle" };
    return tries;
  }
  const aboutTheWorld = (why) => why === "covers the middle" || why === "hides the centrepiece";
  const tiers = [(why) => why === null, (why) => why === "hides the welcome", (why) => !aboutTheWorld(why), () => true];
  const inTier = tiers.find((t) => spots.some((c) => t(c.why)));
  let best = -1;
  let fewest = Infinity;
  spots.forEach((c, i) => {
    if (!inTier(c.why)) return;
    const blocked = c.floor.filter(([px, pz]) => !o.canStand(px, pz) || !sees(px, pz)).length + c.between.filter(([px, pz]) => !sees(px, pz)).length;
    if (blocked < fewest) [best, fewest] = [i, blocked];
  });
  const was = tries[best].why;
  tries[best] = { ...tries[best], why: null, leastBlocked: { was, blocked: fewest, of: spots[best].points.length } };
  return tries;
}
function mainDoorSpot(o) {
  const taken2 = mainDoorTries(o).find((t) => t.why === null);
  if (!taken2) return null;
  if (o.exact) return { x: taken2.x, z: taken2.z, facing: taken2.facing ?? round(Math.atan2(o.at[0] - taken2.x, o.at[1] - taken2.z) / RAD) };
  const c = [...mainDoorCandidates(o), ...mainDoorCandidates(o, "the rest")].find((k) => k.x === taken2.x && k.z === taken2.z);
  return { x: c.x, z: c.z, facing: c.facing };
}
function floorFor(ax, az, x, z) {
  const { halfWide, before } = MAIN_DOOR_ROOM;
  const tx = ax - x;
  const tz = az - z;
  const len = Math.hypot(tx, tz) || 1;
  const fx = tx / len;
  const fz = tz / len;
  const sx = -fz;
  const sz = fx;
  const points = [];
  for (const back3 of [-0.35, 0, 0.35])
    for (const k of [-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1]) points.push([x + sx * halfWide * k + fx * back3, z + sz * halfWide * k + fz * back3]);
  points.push(
    [x + fx * before, z + fz * before],
    [x + fx * before + sx * halfWide * 0.5, z + fz * before + sz * halfWide * 0.5],
    [x + fx * before - sx * halfWide * 0.5, z + fz * before - sz * halfWide * 0.5]
  );
  const between = [];
  const { openingHalf } = MAIN_DOOR_ROOM;
  for (const k of [0, -0.5, 0.5, -1, 1]) {
    const ex = x + sx * openingHalf * k;
    const ez = z + sz * openingHalf * k;
    const lx = ax - ex;
    const lz = az - ez;
    const steps = Math.max(2, Math.ceil(Math.hypot(lx, lz) / 0.25));
    for (let i = 1; i < steps; i++) between.push([ex + lx * i / steps, ez + lz * i / steps]);
  }
  const r = (ps) => ps.map(([px, pz]) => [round(px), round(pz)]);
  return { floor: r(points), between: r(between) };
}
function hides(at2, door, spot3, doorHalf = MAIN_DOOR_ROOM.doorHalf, hiddenMost = MAIN_DOOR_ROOM.hiddenMost) {
  const lx = door[0] - at2[0];
  const lz = door[1] - at2[1];
  const len = Math.hypot(lx, lz);
  if (len < 1e-6) return false;
  const along = ((spot3[0] - at2[0]) * lx + (spot3[1] - at2[1]) * lz) / len;
  if (along <= 0 || along >= len) return false;
  const off = Math.abs((spot3[0] - at2[0]) * lz - (spot3[1] - at2[1]) * lx) / len;
  const { mainHalf } = MAIN_DOOR_ROOM;
  const seen = doorHalf * along / len;
  return off < mainHalf + seen * (1 - 2 * hiddenMost);
}
var round = (v) => Math.round(v * 1e3) / 1e3;

// packages/sdk/src/door-layout.ts
import { hypot as hypot12 } from "@nswp/core";
var SLACK = 1e-6;
function doorRow(count, apart = DOOR_SPACING) {
  const step = Math.max(apart, DOOR_SPACING);
  const n = Math.max(0, Math.floor(count));
  return Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * step);
}
function doorArcStep(radius) {
  if (!(radius > DOOR_SPACING / 2)) return Math.PI;
  return 2 * Math.asin(DOOR_SPACING / (2 * radius));
}
function doorsOnArc(radius, span) {
  if (!(span >= 0) || !(radius > 0)) return 0;
  return Math.floor(span / doorArcStep(radius) + SLACK) + 1;
}
var xz = (p) => "x" in p ? [p.x, p.z] : [p[0], p[2]];
function doorsTooClose(doors2) {
  const close = [];
  for (let a = 0; a < doors2.length; a++) {
    const [ax, az] = xz(doors2[a]);
    for (let b = a + 1; b < doors2.length; b++) {
      const [bx, bz] = xz(doors2[b]);
      const apart = hypot12(ax - bx, az - bz);
      if (apart < DOOR_SPACING - SLACK) close.push({ a, b, apart });
    }
  }
  return close;
}

// packages/sdk/src/jump.ts
var JUMP_HEIGHT = 0.45;
var JUMP_GRAVITY = 9.8;
var JUMP_SPEED = Math.sqrt(2 * JUMP_GRAVITY * JUMP_HEIGHT);
function createJump(o = {}) {
  let height = 0;
  let since = 0;
  let airborne = false;
  return {
    jump() {
      if (airborne) return false;
      airborne = true;
      since = 0;
      o.onJump?.();
      return true;
    },
    update(dt) {
      if (!airborne) return 0;
      since += Math.min(Math.max(dt, 0), 0.25);
      height = JUMP_SPEED * since - 0.5 * JUMP_GRAVITY * since * since;
      if (height <= 0) {
        height = 0;
        airborne = false;
        o.onLand?.();
      }
      return height;
    },
    get height() {
      return height;
    },
    get airborne() {
      return airborne;
    },
    land() {
      height = 0;
      airborne = false;
    },
    dispose() {
    }
  };
}
function addJump(controls, o) {
  const jump = createJump({ onJump: () => o.sounds?.jumped ? o.sounds.jumped() : o.sounds?.play("step"), onLand: () => o.sounds?.landed ? o.sounds.landed() : o.sounds?.play("land") });
  const go = () => (o.brisk?.() ?? jump).jump();
  const typing = (e) => {
    const t = e.composedPath?.()[0] ?? e.target;
    return !!t && (t.isContentEditable || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT");
  };
  const claimed = () => {
    const keys = controls.view().keys;
    return keys.menu === null && !keys.hotbar;
  };
  const ours = (e) => e.code === "Space" && (o.brisk?.() ? briskPress(e) : plainPress(e)) && !typing(e) && !o.hud?.open && !o.presenting() && o.enabled?.() !== false && !o.busy?.() && !claimed();
  const onKey = (e) => {
    if (!ours(e)) return;
    e.preventDefault();
    const active = document.activeElement;
    if (active && active !== document.body && (active.tagName === "BUTTON" || active.shadowRoot)) active.blur();
    if (!e.repeat) go();
  };
  const onKeyUp = (e) => {
    if (ours(e)) e.preventDefault();
  };
  addEventListener("keydown", onKey);
  addEventListener("keyup", onKeyUp);
  controls.add({
    id: "jump",
    section: "moving",
    icon: "step",
    label: "Jump",
    short: "Jump",
    // With a keyboard it is Space. Without one, it is kept at hand.
    hotbar: !hasMouse(),
    hidden: () => o.presenting() || o.enabled?.() === false,
    act: () => {
      if (o.enabled?.() !== false) go();
    }
  });
  const dispose = jump.dispose;
  jump.dispose = () => {
    dispose();
    removeEventListener("keydown", onKey);
    removeEventListener("keyup", onKeyUp);
    controls.remove("jump");
  };
  return jump;
}

// packages/sdk/src/sign.ts
function viewScale(metres, opts) {
  const least = opts.least ?? 0.15;
  const most = opts.most ?? 1.5;
  if (!(metres >= 0) || !(opts.at > 0)) return 1;
  return Math.min(most, Math.max(least, metres / opts.at));
}

// packages/sdk/src/door-stayed.ts
import * as THREE33 from "three";
var DOOR_STAYED = {
  /** How far out of the doorway, in metres, they are put back, and how far out a door walked into lets go of them. */
  back: 1,
  /**
   * What is said of a door that failed, in every way of playing (in a headset, the said line). Not for every no: `stayedLine(why)`
   * gives what to say of each, which may be nothing.
   */
  words: stayedLine("failed")
};
var local2 = new THREE33.Vector3();
var head = new THREE33.Vector3();
var forward = new THREE33.Vector3();
var turn2 = new THREE33.Quaternion();
function fromDoorway(door, point) {
  door.updateWorldMatrix(true, false);
  return door.worldToLocal(local2.copy(point)).z;
}
function stepOutOfDoor(door, rig, camera, side, metres = DOOR_STAYED.back) {
  camera.getWorldPosition(head);
  const z = fromDoorway(door, head);
  const back3 = (side ?? z) < 0 ? -metres : metres;
  if (Math.abs(z) >= metres && Math.sign(z) === Math.sign(back3)) return false;
  forward.set(0, 0, 1).transformDirection(door.matrixWorld);
  forward.y = 0;
  if (forward.lengthSq() < 1e-9) return false;
  forward.normalize().multiplyScalar(back3 - z);
  if (rig.parent) forward.applyQuaternion(rig.parent.getWorldQuaternion(turn2).invert());
  rig.position.add(forward);
  rig.updateMatrixWorld(true);
  return true;
}

// packages/sdk/src/scores.ts
import { cleanBoard, cleanScore, DEFAULT_RELAYS as DEFAULT_RELAYS5, publishEvent as publishEvent2, queryRelays as queryRelays5, rankScores, SCORE_KIND, scoreWords, worldCoordinate as worldCoordinate2 } from "@nswp/core";
function createScores(opts) {
  const world = worldCoordinate2(opts.world);
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays5;
  const publish = opts.publish ?? publishEvent2;
  const usual = () => opts.relays ?? DEFAULT_RELAYS5;
  const boards = opts.boards.filter((b) => cleanBoard(b.id));
  const boardOf = (id) => boards.find((b) => b.id === id) ?? null;
  const better = (b, a, than) => than === null || (b.order === "low" ? a < than : a > than);
  const store = (() => {
    if (opts.storage !== void 0) return opts.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  })();
  const watchers = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of watchers) fn();
  };
  const keyFor = (who) => `nswp:scores:${world}:${who ?? "guest"}`;
  const read = (who) => {
    try {
      const kept2 = JSON.parse(store?.getItem(keyFor(who)) ?? "{}");
      return kept2 && typeof kept2 === "object" && !Array.isArray(kept2) ? kept2 : {};
    } catch {
      return {};
    }
  };
  const write = (who, kept2) => {
    try {
      store?.setItem(keyFor(who), JSON.stringify(kept2));
    } catch {
    }
  };
  const held2 = /* @__PURE__ */ new Map();
  const of = (who) => {
    const k = keyFor(who);
    if (!held2.has(k)) held2.set(k, read(who));
    return held2.get(k);
  };
  const best = (id) => {
    const b = boardOf(id);
    if (!b) return null;
    const mine = cleanScore(of(opts.hand.pubkey())[id]?.best);
    const guest = opts.hand.pubkey() ? cleanScore(of(null)[id]?.best) : null;
    if (mine === null) return guest;
    return guest !== null && better(b, guest, mine) ? guest : mine;
  };
  const ownRelays = (key) => relaysOf(key, { usual: usual(), mine: true, query, publish, now });
  let events = [];
  let asked = 0;
  let answered = false;
  const fetchAll = async (fresh) => {
    if (!fresh && asked && now() - asked < 6e4) return;
    asked = now();
    let first = true;
    await askSoon({ kinds: [SCORE_KIND], "#a": [world], limit: 500 }, { own: [], usual: usual(), query, timeoutMs: 4e3, now }, (got) => {
      answered = !!got && Object.values(got.relays).some((said) => said === "eose");
      const had = events.length;
      events = [...new Map([...events, ...got?.events ?? []].map((e) => [e.id, e])).values()];
      if (!first && events.length > had) changed();
      first = false;
    });
  };
  return {
    boards,
    best,
    posted: (id) => cleanScore(of(opts.hand.pubkey())[id]?.posted),
    record(id, score) {
      const b = boardOf(id);
      const made2 = cleanScore(score);
      if (!world || !b || made2 === null || !better(b, made2, best(id))) return false;
      const who = opts.hand.pubkey();
      const kept2 = of(who);
      kept2[id] = { ...kept2[id], best: made2 };
      write(who, kept2);
      changed();
      return true;
    },
    async post(id) {
      const b = boardOf(id);
      const who = opts.hand.pubkey();
      if (!world || !b) return { ok: false, said: "This world has no such board." };
      if (!who) return { ok: false, said: "Sign in to post a score." };
      const mine = best(id);
      if (mine === null) return { ok: false, said: "You have no score here yet." };
      const kept2 = of(who);
      const had = cleanScore(kept2[id]?.posted);
      if (had !== null && !better(b, mine, had)) return { ok: true, said: `Your best, ${scoreWords(b, mine)}, is already on the board.` };
      const signed = await opts.hand.sign(world, id, mine, { title: b.title, format: b.format }).catch(() => null);
      if (!signed) return { ok: false, said: refusedWords("It couldn't be signed, so nothing was posted. Your best is still kept on this device.") };
      const sent2 = await sendWell(signed, { own: await ownRelays(who), usual: usual(), publish, query, now }).catch(() => null);
      if (!sent2 || sent2.took === 0) return { ok: false, said: "No relay took it. Your best is still kept on this device: try again in a moment." };
      kept2[id] = { best: mine, posted: mine };
      write(who, kept2);
      events = [...events.filter((e) => e.id !== signed.id), signed];
      changed();
      return { ok: true, said: `${scoreWords(b, mine)} is on the board, as yours. Anyone can see it.` };
    },
    async standings(id, fresh = false) {
      const b = boardOf(id);
      if (!world || !b) return null;
      await fetchAll(fresh);
      if (!answered && events.length === 0) return null;
      return rankScores(events, { world, board: id, order: b.order, worldUrl: opts.worldUrl, counted: opts.counted?.() ?? [], me: opts.hand.pubkey() });
    },
    standingOf(id, pubkey) {
      const b = boardOf(id);
      if (!world || !b || events.length === 0) return null;
      const ranked = rankScores(events, { world, board: id, order: b.order, worldUrl: opts.worldUrl, me: pubkey });
      return ranked.mine ? { score: ranked.mine.score, rank: ranked.mine.rank, of: ranked.count } : null;
    },
    words: (id, score) => {
      const b = boardOf(id);
      return b ? scoreWords(b, score) : String(score);
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    }
  };
}

// packages/sdk/src/scoring.ts
import { shortNpub as shortNpub5 } from "@nswp/core";
function addScoreControls(controls, opts) {
  const { scores } = opts;
  let shown2 = [];
  const read = /* @__PURE__ */ new Map();
  const looking2 = /* @__PURE__ */ new Set();
  const nameOf = (pubkey) => opts.profiles?.get(pubkey)?.name || shortNpub5(pubkey);
  const look2 = (board, fresh = false) => {
    if (looking2.has(board)) return;
    looking2.add(board);
    void scores.standings(board, fresh).catch(() => null).then((got) => {
      looking2.delete(board);
      read.set(board, got);
      const people = [...got?.known ?? [], ...got?.others ?? []].map((s) => s.by);
      if (people.length) void opts.profiles?.fetch(people);
      refresh();
    });
  };
  const refresh = () => {
    for (const id of shown2) controls.remove(id);
    shown2 = [];
    if (scores.boards.length === 0) return;
    const add = (...actions) => {
      for (const a of actions) shown2.push(a.id);
      controls.add(...actions.map((a) => ({ section: "scores", ...a })));
    };
    controls.addSection({
      id: "scores",
      label: "Scores",
      icon: "list",
      note: () => "A score here is what someone says they made: nothing checks it. People you follow are listed first. Posting yours says publicly that you were here, and how you did."
    });
    const guest = guestHere(controls);
    if ((!opts.signedIn() || guest) && scores.boards.some((b) => scores.best(b.id) !== null)) add(signInHere(controls, "scores"));
    for (const b of scores.boards) {
      const best = scores.best(b.id);
      const posted = scores.posted(b.id);
      const many = scores.boards.length > 1 ? `${b.title}: ` : "";
      add({
        id: `scores-post-${b.id}`,
        icon: "check",
        tone: best !== null && best !== posted ? "primary" : "normal",
        label: () => best === null ? `${many}No score of yours yet` : guest ? `${many}Your best: ${scores.words(b.id, best)}. Secure this account to post it` : !opts.signedIn() ? `${many}Your best: ${scores.words(b.id, best)}. Sign in to post it` : best === posted ? `${many}Your best, ${scores.words(b.id, best)}, is on the board` : `${many}Post my best to the board: ${scores.words(b.id, best)}`,
        short: "Post",
        act: async () => {
          if (best === null) return controls.say("Make a score first: it is kept on this device until you post it.");
          const post = async () => {
            const done = await scores.post(b.id);
            if (done.ok) look2(b.id, true);
            refresh();
            return done.said;
          };
          if (!opts.signedIn() || guestHere(controls)) return signInFirst(controls, "Sign in to post a score.", { then: post });
          controls.say(await post());
        }
      });
      const got = read.get(b.id);
      if (got === void 0) {
        look2(b.id);
        continue;
      }
      add({ id: `scores-look-${b.id}`, careful: false, icon: "turn", label: got === null ? `${many}The board couldn't be reached. Look again` : `${many}Look again`, short: "Look", act: () => look2(b.id, true) });
      if (!got) continue;
      const row = (s) => ({
        // A row each, in order: a board is read from the top down, and who is known is told from who isn't by
        // where they stand in it.
        id: `scores-${b.id}-${s.by.slice(0, 16)}`,
        careful: false,
        icon: "you",
        label: () => `${s.rank}. ${nameOf(s.by)}: ${scores.words(b.id, s.score)}`,
        act: () => opts.choose ? opts.choose(s.by) : controls.say(`${nameOf(s.by)}: ${scores.words(b.id, s.score)}, as they say.`)
      });
      add(...got.known.map(row));
      if (got.others.length) {
        add({ id: `scores-others-${b.id}`, careful: false, icon: "people", label: `${many}${got.known.length ? "Everyone else" : "Everyone"} (${got.count - got.known.length})`, act: () => controls.say("These are people you don't follow. A score is only what its owner says it is.") });
        add(...got.others.map(row));
      }
    }
  };
  let drawing = false;
  const soon = () => {
    if (drawing) return;
    drawing = true;
    queueMicrotask(() => {
      drawing = false;
      refresh();
    });
  };
  scores.onChange(soon);
  opts.profiles?.onChange(soon);
  refresh();
  return { refresh };
}

// packages/sdk/src/bag-add.ts
import { itemCoordinate as itemCoordinate2, offeredCoordinate } from "@nswp/core";
function worldBagAdd(controls, o) {
  const asking = askWorldSigner(controls, { presenting: o.presenting });
  return {
    addOne: (item, bag) => signerNamed() ? worldSigner().bagAdd(item, bag) : Promise.resolve({ refused: null }),
    mayAdd: () => signerNamed() && (o.mayAdd?.() ?? true),
    allowed: () => signerNamed() && (worldSigner().guest === true || worldSigner().more.includes("items")),
    ask: (then) => asking("items", "put things it offers in your bag", then)
  };
}
function offerItemFor(controls, o) {
  const warned = /* @__PURE__ */ new Set();
  const offers = /* @__PURE__ */ new Map();
  const takeAway = (thing) => {
    offers.get(thing)?.done();
    offers.delete(thing);
  };
  return (thing, item) => {
    if (thing == null) return false;
    takeAway(thing);
    if (item === "") return false;
    const asked = itemCoordinate2(item) || (typeof item === "string" ? offeredCoordinate(item) : "");
    const listed2 = !!asked && o.offered().some((e) => offeredCoordinate(e) === asked);
    if (!listed2) {
      const said = String(item).slice(0, 120);
      if (!warned.has(said)) {
        warned.add(said);
        console.warn(`[nswp] offerItem: ${said} isn't in this world's items_offered, so a press on it does nothing.`);
      }
      return false;
    }
    const means = controls.means([{ meaning: "take", says: "Take it", things: [thing] }]);
    means.on("take", (on2, which) => {
      if (on2 && which === thing) void o.press(asked);
    });
    offers.set(thing, means);
    return true;
  };
}

// packages/sdk/src/item-preview.ts
import * as THREE34 from "three";
var KEPT = 36;
function createItemPreviews(o) {
  const size = o.size ?? 256;
  const watchers = /* @__PURE__ */ new Set();
  const ready = /* @__PURE__ */ new Map();
  let stage;
  const keyOf = (item, tints) => `${item.id}|${item.model.sha256}|${JSON.stringify(tints ?? {})}`;
  const stageNow = () => {
    if (stage !== void 0) return stage;
    if (typeof document === "undefined") return stage = null;
    try {
      const renderer = new THREE34.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(1);
      renderer.setSize(size, size, false);
      renderer.setClearColor(0, 0);
      const scene = new THREE34.Scene();
      scene.add(new THREE34.HemisphereLight(16777215, 2699837, 1.7));
      const key = new THREE34.DirectionalLight(16777215, 2.4);
      key.position.set(1.6, 2.6, 2.2);
      const rim = new THREE34.DirectionalLight(12572927, 1.3);
      rim.position.set(-2, 1.2, -2.4);
      const pivot = new THREE34.Group();
      scene.add(key, rim, pivot);
      const camera = new THREE34.PerspectiveCamera(28, 1, 0.01, 50);
      return stage = { renderer, scene, camera, pivot };
    } catch {
      return stage = null;
    }
  };
  const draw2 = (made2, angle, onto) => {
    const s = stageNow();
    if (!s) return null;
    s.pivot.clear();
    s.pivot.add(made2.object);
    made2.object.position.copy(made2.middle).multiplyScalar(-1);
    s.pivot.rotation.set(0, angle, 0);
    const away = made2.radius / Math.sin(THREE34.MathUtils.degToRad(s.camera.fov / 2)) * 1.08;
    s.camera.position.set(0, away * 0.3, away * 0.95);
    s.camera.lookAt(0, 0, 0);
    s.camera.near = Math.max(5e-3, away - made2.radius * 2);
    s.camera.far = away + made2.radius * 2;
    s.camera.updateProjectionMatrix();
    s.renderer.render(s.scene, s.camera);
    s.pivot.clear();
    const canvas = onto ?? document.createElement("canvas");
    if (!onto) canvas.width = canvas.height = size;
    const g = canvas.getContext("2d");
    if (!g) return null;
    g.clearRect(0, 0, size, size);
    g.drawImage(s.renderer.domElement, 0, 0, size, size);
    return canvas;
  };
  const want = (item, tints) => {
    const key = keyOf(item, tints);
    const had = ready.get(key);
    if (had !== void 0) return had;
    if (!stageNow()) return null;
    ready.set(key, null);
    for (const old of ready.keys()) {
      if (ready.size <= KEPT) break;
      if (old !== key) ready.delete(old);
    }
    void o.model(item, tints).then(
      (object) => {
        if (!ready.has(key)) return;
        let frames = 0;
        let solids = 0;
        object.traverse((part) => {
          const mesh = part;
          if (!mesh.isMesh) return;
          const materials2 = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          if (materials2.every((m) => m.wireframe === true)) frames++;
          else solids++;
        });
        if (frames > 0 && solids === 0) return void again(key);
        const box2 = new THREE34.Box3().setFromObject(object);
        const ball = box2.getBoundingSphere(new THREE34.Sphere());
        if (!Number.isFinite(ball.radius) || ball.radius <= 0) return void ready.delete(key);
        ready.set(key, { object, middle: ball.center.clone(), radius: ball.radius, still: null, live: null });
        for (const fn of watchers) fn();
      },
      () => void again(key)
    );
    return null;
  };
  const AGAIN_MS2 = 6e3;
  const tries = /* @__PURE__ */ new Map();
  function again(key) {
    const n = (tries.get(key) ?? 0) + 1;
    tries.set(key, n);
    if (n > 5) return;
    setTimeout(() => {
      if (ready.get(key) !== null) return;
      ready.delete(key);
      for (const fn of watchers) fn();
    }, AGAIN_MS2 * n);
  }
  return {
    still(item, tints) {
      const made2 = want(item, tints);
      if (!made2) return null;
      return made2.still ??= draw2(made2, -0.62, null);
    },
    turning(item, tints, moving = true) {
      const made2 = want(item, tints);
      if (!made2) return null;
      const angle = moving ? (typeof performance === "undefined" ? 0 : performance.now()) / 1e3 * 0.7 : -0.62;
      return made2.live = draw2(made2, angle, made2.live);
    },
    onChange(fn) {
      watchers.add(fn);
    },
    // Tried five times, a while apart, and never drawn.
    gaveUp: (item, tints) => (tries.get(keyOf(item, tints)) ?? 0) > 5
  };
}

// packages/sdk/src/bag-pictures.ts
function addBagControls2(controls, opts) {
  const model = opts.items.model;
  const previews = opts.previews === void 0 ? model ? createItemPreviews({ model: (item, tints) => model(item, tints) }) : null : opts.previews;
  const signedIn = () => signerNamed() && worldSigner().state === "unlocked" ? worldSigner() : null;
  const selling = opts.selling ?? (opts.items.note ? createSelling({ note: (thing) => opts.items.note(thing), signer: signedIn, me: opts.me }) : void 0);
  return addBagControls(controls, { ...opts, previews, ...selling ? { selling } : {} });
}

// packages/sdk/src/item-controls.ts
import { meaningBindings, PRESS } from "@nswp/core";

// packages/sdk/src/thumb-presses.ts
var THUMBS_KEY = "nswp:thumbs";
var THUMB_FIRST = 78;
var THUMB_OVER_BAR = 118;
var THUMB_SECOND = 54;
var THUMB_CSS = `
    .sight { position: absolute; left: 50%; top: 50%; width: 34px; height: 34px; margin: -17px 0 0 -17px; border-radius: 50%;
      border: 2px solid var(--ink); box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.45), inset 0 0 0 1px rgba(0, 0, 0, 0.35); }
    .sight::after { content: ""; position: absolute; left: 50%; top: 50%; width: 4px; height: 4px; margin: -2px; border-radius: 50%; background: var(--ink); }
    .pad { position: absolute; bottom: calc(max(10px, env(safe-area-inset-bottom)) + ${THUMB_OVER_BAR}px); width: ${THUMB_FIRST + THUMB_SECOND}px; height: ${THUMB_FIRST + THUMB_SECOND - 10}px; }
    .pad.right { right: max(14px, env(safe-area-inset-right)); }
    .pad.left { left: max(14px, env(safe-area-inset-left)); }
    button { position: absolute; pointer-events: auto; border-radius: 50%; border: 2px solid var(--accent); color: var(--ink);
      background: rgba(var(--glass-rgb), 0.55); font: 650 15px system-ui, "Segoe UI", Roboto, sans-serif; text-shadow: 0 1px 2px rgba(0, 0, 0, 0.7);
      display: flex; align-items: center; justify-content: center; padding: 0; touch-action: none; -webkit-tap-highlight-color: transparent;
      backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); user-select: none; -webkit-user-select: none; }
    button:active, button.down { background: rgba(var(--accent-rgb), 0.45); }
    button:focus-visible { outline: 3px solid var(--ink); outline-offset: 2px; }
    .first { width: ${THUMB_FIRST}px; height: ${THUMB_FIRST}px; bottom: 0; background: rgba(var(--accent-rgb), 0.28); }
    .second { width: ${THUMB_SECOND}px; height: ${THUMB_SECOND}px; top: 0; font-size: 12px; }
    .right .first { right: 0; } .right .second { left: 0; }
    .left .first { left: 0; } .left .second { right: 0; }
    [hidden] { display: none !important; }
  `;
function thumbSide() {
  try {
    return globalThis.localStorage?.getItem(THUMBS_KEY) === "left" ? "left" : "right";
  } catch {
    return "right";
  }
}
function setThumbSide(side) {
  try {
    if (side === "left") globalThis.localStorage?.setItem(THUMBS_KEY, "left");
    else globalThis.localStorage?.removeItem(THUMBS_KEY);
  } catch {
  }
}
function createThumbPresses(o) {
  if (typeof document === "undefined" || typeof document.createElement !== "function") return { show() {
  }, info: () => ({ sight: false, side: "", buttons: [] }), dispose() {
  } };
  const host = document.createElement("div");
  host.setAttribute("data-nswp", "thumb-presses");
  host.style.cssText = "position:fixed;inset:0;z-index:2147483001;pointer-events:none;display:none";
  const root = host.attachShadow({ mode: "open" });
  try {
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(THUMB_CSS);
    root.adoptedStyleSheets = [sheet];
  } catch {
    const style = document.createElement("style");
    style.textContent = THUMB_CSS;
    root.appendChild(style);
  }
  const parts = document.createElement("div");
  parts.innerHTML = `<div class="sight" part="sight"></div><div class="pad right"><button class="second" type="button"></button><button class="first" type="button"></button></div>`;
  root.append(...parts.childNodes);
  const sightEl = root.querySelector(".sight");
  const pad = root.querySelector(".pad");
  const first = root.querySelector(".first");
  const second = root.querySelector(".second");
  const press2 = (button, act) => {
    button.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      button.classList.add("down");
      act();
    });
    for (const end of ["pointerup", "pointercancel", "pointerleave"]) button.addEventListener(end, () => button.classList.remove("down"));
    button.addEventListener("click", (e) => {
      if (e.detail === 0) act();
    });
    button.addEventListener("contextmenu", (e) => e.preventDefault());
  };
  press2(first, () => o.use());
  press2(second, () => o.second());
  let showing = { side: "" };
  let attached = false;
  const stopAbove = keepAboveBars((foot) => {
    pad.style.bottom = `calc(max(10px, env(safe-area-inset-bottom)) + ${Math.max(THUMB_OVER_BAR, foot + 12)}px)`;
  });
  return {
    show(does, side, theme) {
      if (!does || !does.use && !does.second) {
        host.style.display = "none";
        showing = { side: "" };
        return;
      }
      if (!attached) {
        document.body.appendChild(host);
        attached = true;
      }
      host.style.setProperty("--ink", theme.ink);
      host.style.setProperty("--accent", theme.accent);
      host.style.setProperty("--accent-rgb", rgb(theme.accent));
      host.style.setProperty("--glass-rgb", rgb(theme.glass));
      pad.className = `pad ${side}`;
      first.textContent = does.use;
      first.hidden = !does.use;
      first.setAttribute("aria-label", does.use);
      second.textContent = does.second;
      second.hidden = !does.second;
      second.setAttribute("aria-label", does.second);
      sightEl.hidden = !does.use;
      host.style.display = "block";
      showing = { side };
    },
    info() {
      if (host.style.display === "none") return { sight: false, side: "", buttons: [] };
      const box2 = (b) => {
        const r = b.getBoundingClientRect();
        return { label: b.textContent ?? "", x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
      };
      return { sight: !sightEl.hidden, side: showing.side, buttons: [first, second].filter((b) => !b.hidden).map(box2) };
    },
    dispose() {
      stopAbove();
      host.remove();
      attached = false;
    }
  };
}

// packages/sdk/src/item-controls.ts
var TAP_MS = PRESS.tapMs;
function addItemControls(controls, o) {
  let shown2 = "";
  let menuOpen = false;
  const does = () => o.play()?.does ?? null;
  const touch = () => currentForm() === "touch";
  const thumbs = createThumbPresses({ use: () => o.play()?.use(), second: () => o.play()?.second() });
  const touchHint = (use) => controls.pad ? `${use} is by your right thumb, and goes where the ring in the middle is. The stick walks; drag to look round.` : `${use} is by your ${thumbSide()} thumb, and goes where the ring in the middle is. Tap to walk; drag to look round.`;
  let padSaid = controls.pad;
  const refresh = () => {
    controls.setHeldSide(o.swap?.holds() && o.swap.side() === "left" ? "left" : "right");
    const now = does();
    const onTouch = touch();
    thumbs.show(now && onTouch && !menuOpen && !o.presenting?.() && !controls.pad ? now : null, thumbSide(), controls.theme);
    if (controls.pad !== padSaid) {
      padSaid = controls.pad;
      if (now?.use && onTouch && !o.presenting?.()) controls.say(touchHint(now.use));
    }
    const key = now ? `${now.use}|${now.second}|${onTouch}` : "";
    if (key === shown2) return;
    const taken2 = !shown2.startsWith(`${now?.use ?? ""}|${now?.second ?? ""}|`) || !shown2;
    shown2 = key;
    controls.remove("item-use");
    controls.remove("item-second");
    if (!now) return void sight(false);
    if (now.use) controls.add({ id: "item-use", section: "bag", icon: "check", tone: "primary", hotbar: !onTouch, lead: !onTouch, label: now.use, short: now.use, act: () => o.play()?.use() });
    if (now.second) controls.add({ id: "item-second", section: "bag", icon: "turn", hotbar: !onTouch, lead: !onTouch, label: now.second, short: now.second, act: () => o.play()?.second() });
    if (now.use && taken2) {
      if (o.presenting?.()) return;
      if (onTouch) controls.say(touchHint(now.use));
      else controls.say(`Click where you want to ${now.use.toLowerCase()}. Hold a press to walk.`);
    }
  };
  if (o.swap) {
    const swap = o.swap;
    controls.add({
      id: "item-swap-hands",
      section: "bag",
      icon: "turn",
      hidden: () => !swap.holds(),
      label: () => `Swap hands: into your ${swap.side() === "right" ? "left" : "right"} hand`,
      short: "Swap hands",
      act: () => swap.swap()
    });
  }
  controls.add({
    id: "item-thumbs",
    section: "bag",
    icon: "turn",
    hidden: () => !touch() || !does(),
    label: () => `Buttons by your ${thumbSide()} thumb`,
    act: () => {
      setThumbSide(thumbSide() === "left" ? "right" : "left");
      refresh();
    }
  });
  const stopSignals = controls.onSignal((name) => {
    if (name !== "menuOpen" && name !== "menuClose") return;
    menuOpen = name === "menuOpen";
    refresh();
  });
  const watching = typeof setInterval === "function" ? setInterval(refresh, 250) : null;
  const typing = (e) => {
    const at2 = e.target;
    return !!at2 && (at2.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(at2.tagName ?? ""));
  };
  let sighting = false;
  const sight = (on2) => {
    if (on2 === sighting) return;
    sighting = on2;
    o.sight?.(on2);
  };
  const desk = meaningBindings("intense");
  const onDown = (e) => {
    if (!document.pointerLockElement || !does()) return;
    if (e.button === desk.fire?.mouse && repliesUp()) return;
    if (e.button === desk.fire?.mouse && does()?.use) o.play()?.use();
    else if (e.button === desk.sight?.mouse) sight(!sighting);
  };
  const onMenu = (e) => {
    if (document.pointerLockElement && does()) e.preventDefault();
  };
  const onLock = () => {
    if (!document.pointerLockElement) sight(false);
  };
  const onKey = (e) => {
    if (e.code === desk.second?.code && !e.repeat && plainPress(e) && !typing(e) && does()?.second) o.play()?.second();
  };
  o.dom?.addEventListener("mousedown", onDown);
  o.dom?.addEventListener("contextmenu", onMenu);
  if (typeof document !== "undefined") document.addEventListener("pointerlockchange", onLock);
  if (typeof addEventListener === "function") addEventListener("keydown", onKey);
  refresh();
  const stopCover = addViewCover(() => thumbs.info().buttons.map((b) => ({ x: b.x, y: b.y, width: b.w, height: b.h })), "buttons");
  return {
    refresh,
    tap(ray, heldMs, pointerType) {
      if ((pointerType ?? (touch() ? "touch" : "mouse")) === "touch") return false;
      if (heldMs >= TAP_MS || !does()?.use) return false;
      o.play()?.use(ray.origin.clone().addScaledVector(ray.direction, 18));
      return true;
    },
    trigger(hand) {
      if (hand < 0 || hand !== o.holdingHand() || !does()?.use) return false;
      o.play()?.use();
      return true;
    },
    thumbs: () => thumbs.info(),
    dispose() {
      if (watching) clearInterval(watching);
      stopSignals();
      stopCover();
      thumbs.dispose();
      controls.remove("item-thumbs");
      controls.remove("item-swap-hands");
      controls.setHeldSide("right");
      o.dom?.removeEventListener("mousedown", onDown);
      o.dom?.removeEventListener("contextmenu", onMenu);
      if (typeof document !== "undefined") document.removeEventListener("pointerlockchange", onLock);
      sight(false);
      if (typeof removeEventListener === "function") removeEventListener("keydown", onKey);
      controls.remove("item-use");
      controls.remove("item-second");
    }
  };
}

// packages/sdk/src/person-lines.ts
function ordinal(n) {
  const tens = n % 100;
  const last = n % 10;
  return `${n}${tens >= 11 && tens <= 13 ? "th" : last === 1 ? "st" : last === 2 ? "nd" : last === 3 ? "rd" : "th"}`;
}
function someOf(names, most = 3) {
  const shown2 = names.slice(0, most).join(", ");
  const rest = names.length - most;
  return rest > 0 ? `${shown2} and ${rest} more` : shown2;
}
function worldPersonLines(o) {
  const watchers = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of watchers) fn();
  };
  let asked = 0;
  const read = () => {
    if (asked && Date.now() - asked < 6e4) return;
    asked = Date.now();
    const reads = [];
    for (const b of o.scores?.boards ?? []) reads.push(o.scores.standings(b.id, true).catch(() => null));
    if (o.achievements?.list.length) reads.push(o.achievements.holders(true).catch(() => null));
    void Promise.all(reads).then(changed);
  };
  o.scores?.onChange(changed);
  o.achievements?.onChange(changed);
  return {
    lines(pubkey) {
      read();
      const out = [];
      for (const b of o.scores?.boards ?? []) {
        const at2 = o.scores.standingOf(b.id, pubkey);
        if (at2) out.push(`${b.title}: ${o.scores.words(b.id, at2.score)}, ${ordinal(at2.rank)} of ${at2.of} here`);
      }
      const held2 = o.achievements?.heldBy(pubkey) ?? [];
      if (held2.length) out.push(`Shows ${held2.length} of ${o.achievements.list.length} achievements here: ${someOf(held2.map((a) => a.title))}`);
      return out;
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    }
  };
}

// packages/sdk/src/achievements.ts
import { achievementsIn, cleanAchievementId, DEFAULT_RELAYS as DEFAULT_RELAYS6, publishEvent as publishEvent3, queryRelays as queryRelays6, ACHIEVEMENT_KIND, worldCoordinate as worldCoordinate3 } from "@nswp/core";
function createAchievements(opts) {
  const world = worldCoordinate3(opts.world);
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays6;
  const publish = opts.publish ?? publishEvent3;
  const usual = () => opts.relays ?? DEFAULT_RELAYS6;
  const list = opts.list.filter((a) => cleanAchievementId(a.id) && a.title);
  const one2 = (id) => list.find((a) => a.id === id) ?? null;
  const store = (() => {
    if (opts.storage !== void 0) return opts.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  })();
  const watchers = /* @__PURE__ */ new Set();
  const earners = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of watchers) fn();
  };
  const keyFor = (who) => `nswp:achievements:${world}:${who ?? "guest"}`;
  const held2 = /* @__PURE__ */ new Map();
  const of = (who) => {
    const k = keyFor(who);
    if (!held2.has(k)) {
      let kept2 = { earned: [], shown: [] };
      try {
        const read = JSON.parse(store?.getItem(k) ?? "{}");
        const ids = (v) => Array.isArray(v) ? v.filter((id) => !!cleanAchievementId(id)) : [];
        kept2 = { earned: ids(read?.earned), shown: ids(read?.shown) };
      } catch {
      }
      held2.set(k, kept2);
    }
    return held2.get(k);
  };
  const write = (who) => {
    try {
      store?.setItem(keyFor(who), JSON.stringify(of(who)));
    } catch {
    }
  };
  const earned = () => {
    const who = opts.hand.pubkey();
    const all2 = /* @__PURE__ */ new Set([...of(who).earned, ...who ? of(null).earned : []]);
    return list.filter((a) => all2.has(a.id)).map((a) => a.id);
  };
  const ownRelays = (key) => relaysOf(key, { usual: usual(), mine: true, query, publish, now });
  let events = [];
  let asked = 0;
  let answered = false;
  return {
    list,
    earned,
    shown: () => of(opts.hand.pubkey()).shown.filter((id) => !!one2(id)),
    earn(id) {
      const a = one2(id);
      if (!world || !a || earned().includes(id)) return false;
      const who = opts.hand.pubkey();
      of(who).earned.push(id);
      write(who);
      changed();
      for (const fn of earners) fn(a);
      return true;
    },
    async show() {
      const who = opts.hand.pubkey();
      if (!world) return { ok: false, said: "This world has no achievements." };
      if (!who) return { ok: false, said: "Sign in to show what you have earned." };
      const kept2 = of(who);
      const waiting = earned().filter((id) => !kept2.shown.includes(id));
      if (waiting.length === 0) return { ok: true, said: earned().length ? "Everything you have earned here is already shown." : "You haven't earned anything here yet." };
      const own2 = await ownRelays(who);
      let done = 0;
      for (const id of waiting) {
        const a = one2(id);
        const signed = await opts.hand.sign(world, id, a.title).catch(() => null);
        if (!signed) break;
        const sent2 = await sendWell(signed, { own: own2, usual: usual(), publish, query, now }).catch(() => null);
        if (!sent2 || sent2.took === 0) break;
        kept2.shown.push(id);
        if (!kept2.earned.includes(id)) kept2.earned.push(id);
        write(who);
        events = [...events.filter((e) => e.id !== signed.id), signed];
        done++;
      }
      changed();
      if (done === 0) return { ok: false, said: refusedWords("It couldn't be signed or sent, so nothing was shown. What you earned is still kept on this device.") };
      const rest = waiting.length - done;
      return { ok: rest === 0, said: `${done === 1 ? "1 achievement is" : `${done} achievements are`} shown as yours. Anyone can see ${done === 1 ? "it" : "them"}.${rest ? ` ${rest} more couldn't be sent: try again in a moment.` : ""}` };
    },
    async holders(fresh = false) {
      if (!world) return null;
      if (fresh || !asked || now() - asked >= 6e4) {
        asked = now();
        let first = true;
        await askSoon({ kinds: [ACHIEVEMENT_KIND], "#a": [world], limit: 500 }, { own: [], usual: usual(), query, timeoutMs: 4e3, now }, (got) => {
          answered = !!got && Object.values(got.relays).some((said) => said === "eose");
          const had = events.length;
          events = [...new Map([...events, ...got?.events ?? []].map((e) => [e.id, e])).values()];
          if (!first && events.length > had) changed();
          first = false;
        });
      }
      if (!answered && events.length === 0) return null;
      return achievementsIn(events, { world, worldUrl: opts.worldUrl, counted: opts.counted?.() ?? [], me: opts.hand.pubkey() }).byId;
    },
    heldBy(pubkey) {
      if (!world || events.length === 0) return [];
      const theirs = new Set(achievementsIn(events, { world, worldUrl: opts.worldUrl }).held.filter((h) => h.by === pubkey).map((h) => h.id));
      return list.filter((a) => theirs.has(a.id));
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    },
    onEarn(fn) {
      earners.add(fn);
      return () => void earners.delete(fn);
    }
  };
}

// packages/sdk/src/achieving.ts
function addAchievementControls(controls, opts) {
  const a = opts.achievements;
  let shown2 = [];
  let holders;
  let looking2 = false;
  const look2 = (fresh = false) => {
    if (looking2) return;
    looking2 = true;
    void a.holders(fresh).catch(() => null).then((got) => {
      looking2 = false;
      holders = got;
      refresh();
    });
  };
  const refresh = () => {
    for (const id of shown2) controls.remove(id);
    shown2 = [];
    if (a.list.length === 0) return;
    const add = (...actions) => {
      for (const x of actions) shown2.push(x.id);
      controls.add(...actions.map((x) => ({ section: "achievements", ...x })));
    };
    const earned = a.earned();
    const out = a.shown();
    const waiting = earned.filter((id) => !out.includes(id)).length;
    controls.addSection({
      id: "achievements",
      label: "Achievements",
      icon: "check",
      note: () => `You have earned ${earned.length} of ${a.list.length} here. What you earn is kept on this device until you show it. Showing it says publicly that you were here, and what you did. Nothing checks what anyone shows.`
    });
    const guest = guestHere(controls);
    if (earned.length > 0 && (!opts.signedIn() || guest)) add(signInHere(controls, "achievements"));
    add({
      id: "achievements-show",
      icon: "check",
      tone: waiting ? "primary" : "normal",
      label: () => earned.length === 0 ? "Nothing earned here yet" : guest ? `Secure this account to show the ${earned.length} you have earned` : !opts.signedIn() ? `Sign in to show the ${earned.length} you have earned` : waiting === 0 ? `All ${earned.length} you have earned ${earned.length === 1 ? "is" : "are"} shown as yours` : `Show the ${waiting} I have earned, as mine (public)`,
      short: "Show",
      act: async () => {
        if (earned.length === 0) return controls.say("Earn one first: it is kept on this device until you show it.");
        const show = async () => {
          const done = await a.show();
          look2(true);
          refresh();
          return done.said;
        };
        if (!opts.signedIn() || guestHere(controls)) return signInFirst(controls, "Sign in to show what you have earned.", { then: show });
        controls.say(await show());
      }
    });
    if (holders === void 0) look2();
    for (const one2 of a.list) {
      const mine = earned.includes(one2.id);
      const h = holders?.get(one2.id);
      const title = one2.hidden && !mine ? "Something not yet found" : one2.title;
      const about = one2.hidden && !mine ? "" : one2.about ? `: ${one2.about}` : "";
      const others = h ? h.holders - (h.mine ? 1 : 0) : 0;
      const held2 = others > 0 ? ` Shown by ${others === 1 ? "1 other" : `${others} others`}${h.known.length ? `, ${h.known.length} you follow` : ""}.` : "";
      add({
        id: `achievements-${one2.id}`,
        careful: false,
        icon: mine ? "check" : "step",
        on: () => mine,
        label: `${title}${about}.${held2}`.replace(/\.\./g, "."),
        act: () => controls.say(mine ? `You earned "${one2.title}"${out.includes(one2.id) ? ", and it is shown as yours" : ". It is kept on this device until you show it"}.` : one2.hidden ? "Not found yet." : `Not earned yet: ${one2.about ?? one2.title}.`)
      });
    }
  };
  let drawing = false;
  const soon = () => {
    if (drawing) return;
    drawing = true;
    queueMicrotask(() => {
      drawing = false;
      refresh();
    });
  };
  a.onChange(soon);
  a.onEarn((one2) => {
    controls.say(`Achievement: ${one2.title}. It is kept on this device. Show it as yours from Achievements, in the menu.`);
    controls.signal("achievement");
  });
  refresh();
  return { refresh };
}

// packages/sdk/src/publish-look.ts
import { lookAskPartsOf, makeLook } from "@nswp/core";
var SAID = {
  guest: "A guest's look stays on this device. Secure your account to wear a model of your own.",
  parts: "One of the look's parts isn't on its list, so nothing was signed.",
  model: "Your sign-in address didn't take where the model was saved, so nothing was signed.",
  slow: "Too many looks were asked for at once. Try again in a minute.",
  files: "Your sign-in address didn't take the model's file, so nothing was signed.",
  host: "Your file server didn't keep the model, so nothing was signed.",
  no: "Nothing was signed."
};
async function publishLook(signer, bytes, o = {}) {
  const made2 = makeLook(bytes, o);
  if (!made2.ok) return made2;
  if (signer.state !== "unlocked" || !signer.pubkey) return { ok: false, why: "signed-out", words: "Sign in to wear a model of your own." };
  if (signer.guest === true) return { ok: false, why: "guest", words: SAID.guest };
  let parts = o.parts;
  if (!parts) {
    const note = await (o.current ?? (() => ownLookNote()))().catch(() => null);
    parts = note && note.pubkey === signer.pubkey ? lookAskPartsOf(note) : {};
  }
  const save = async (file, ext) => {
    const saved = await signer.saveFile({ name: `look-${file.sha256.slice(0, 8)}.${ext}`, type: file.type, bytes: file.bytes, private: false });
    if (!saved) return { ok: false, why: "no", words: SAID.no };
    return saved.url ?? { ok: false, why: "host", words: SAID.host };
  };
  const modelUrl = await save(made2.model, made2.model.format);
  if (typeof modelUrl !== "string") return modelUrl;
  let thumb;
  if (made2.thumb) {
    const at2 = await save(made2.thumb, made2.thumb.type.slice("image/".length).replace("jpeg", "jpg"));
    if (typeof at2 !== "string") return { ...at2, saved: { model: modelUrl } };
    thumb = { url: at2, sha256: made2.thumb.sha256 };
  }
  const model = { url: modelUrl, format: made2.model.format, sha256: made2.model.sha256, ...made2.height !== void 0 ? { height: made2.height } : {}, ...thumb ? { thumb } : {} };
  const got = await signer.look(parts, model);
  if ("event" in got) return { ok: true, event: got.event };
  const why = got.refused ?? "no";
  return { ok: false, why, words: SAID[why], saved: { model: modelUrl, ...thumb ? { thumb: thumb.url } : {} } };
}

// packages/sdk/src/publish-item.ts
import { ITEM_ASK_PICTURES } from "@nswp/core";
var SAID2 = {
  guest: "A guest can't publish an item. Secure your account first.",
  item: "Your sign-in address can't publish this item as it is (a sale, or something it doesn't know yet). Nothing was signed.",
  // Until BitLogin says "too-large" on its own (its next release), "files" is the wrong kind of file, or too large.
  files: "Your sign-in address didn't take one of its files (the wrong kind, or too large), so nothing was signed.",
  host: "Your file server didn't keep its files, so nothing was signed.",
  slow: "Too many items were asked for at once. Try again in a minute.",
  thumb: "Its picture must be a PNG or WebP to be published from here.",
  "signed-out": "Sign in to publish an item.",
  unanswered: "Your sign-in address didn't answer. It may not publish items yet. Nothing was saved or signed.",
  no: "Nothing was signed. Anything already saved stays in your files."
};
async function publishItem(signer, made2) {
  const no = (why) => ({ ok: false, why, words: SAID2[why] });
  if (signer.state !== "unlocked" || !signer.pubkey) return no("signed-out");
  if (signer.guest === true) return no("guest");
  if (made2.files.thumb && !ITEM_ASK_PICTURES.includes(made2.files.thumb.type)) return no("thumb");
  const got = await signer.item(made2);
  if ("event" in got) return { ok: true, event: got.event, files: got.files };
  if (got.unanswered) return no("unanswered");
  return no(got.refused ?? "no");
}

// packages/sdk/src/chamber.ts
import * as THREE36 from "three";

// packages/sdk/src/crossing-card.ts
var CARD = {
  /** No button is pressed sooner than this after the card comes up, or after its buttons change. */
  guardMs: 900,
  /** The most buttons a card has. */
  buttons: 3,
  /** The card's width in the menu's CSS pixels, and the most it is tall before what is on it scrolls. */
  width: 560,
  most: 640,
  pad: 18,
  gap: 10,
  row: 44,
  button: 48
};
var cleanLines = (lines) => (lines ?? []).map((l) => ({ text: String(l.text ?? ""), ...l.warn ? { warn: true } : {} }));
function cleanCard(c) {
  const buttons = (c.buttons ?? []).slice(0, CARD.buttons).map((b) => ({ id: String(b.id), label: String(b.label), ...b.enabled === false ? { enabled: false } : {}, ...b.careful === false ? { careful: false } : {} }));
  const choices = (c.choices ?? []).map((ch) => {
    const options = ch.options.map((o) => ({ id: String(o.id), label: String(o.label), ...o.enabled === false ? { enabled: false } : {} }));
    const chosen = options.some((o) => o.id === ch.chosen) ? ch.chosen : options.find((o) => o.enabled !== false)?.id ?? options[0]?.id ?? "";
    return { id: String(ch.id), label: String(ch.label), options, chosen };
  });
  return {
    title: String(c.title ?? ""),
    address: String(c.address ?? ""),
    lines: cleanLines(c.lines),
    switches: (c.switches ?? []).map((s) => ({ id: String(s.id), label: String(s.label), on: !!s.on, ...s.enabled === false ? { enabled: false } : {} })),
    choices,
    pages: (c.pages ?? []).map((p) => ({ id: String(p.id), label: String(p.label), lines: cleanLines(p.lines) })),
    buttons,
    ...c.lead && buttons.some((b) => b.id === c.lead) ? { lead: c.lead } : {},
    ...typeof c.countdown === "number" && c.countdown > 0 ? { countdown: c.countdown } : {},
    ...c.onChange ? { onChange: c.onChange } : {}
  };
}
var sameButtons = (a, b) => a.length === b.length && a.every((x, i) => x.id === b[i].id && x.label === b[i].label && x.enabled !== false === (b[i].enabled !== false));
function createCardModel() {
  let card = null;
  let stopLabel = null;
  let stopDone = null;
  let page = null;
  let guardFrom = 0;
  let version = 0;
  let waiting = null;
  let countdownEnd = null;
  let countdownGiven = null;
  let shownSeconds = null;
  const changed = () => void version++;
  const state = () => ({
    switches: Object.fromEntries((card?.switches ?? []).map((s) => [s.id, s.on])),
    choices: Object.fromEntries((card?.choices ?? []).map((c) => [c.id, c.chosen]))
  });
  const answer = (button) => {
    const resolve = waiting;
    if (!resolve) return false;
    waiting = null;
    countdownEnd = null;
    resolve({ button, ...state() });
    changed();
    return true;
  };
  const guarded = (now) => now - guardFrom < CARD.guardMs;
  const setCountdown = (given, now) => {
    const n = typeof given === "number" && given > 0 ? given : null;
    if (n === countdownGiven) return;
    countdownGiven = n;
    countdownEnd = n === null ? null : now + n * 1e3;
    changed();
  };
  const apply = (part, now) => {
    if (!card) return;
    const next = cleanCard({ ...card, ...part, buttons: part.buttons ?? card.buttons, ...part.lead === void 0 && card.lead ? { lead: card.lead } : {} });
    if (!sameButtons(card.buttons, next.buttons)) guardFrom = now;
    const countdown = "countdown" in part ? part.countdown : countdownGiven ?? void 0;
    card = { ...next, ...part.onChange ?? card.onChange ? { onChange: part.onChange ?? card.onChange } : {} };
    if (page && !card.pages?.some((p) => p.id === page)) page = null;
    setCountdown(countdown, now);
    changed();
  };
  return {
    get up() {
      return !!card || stopLabel !== null;
    },
    get version() {
      return version;
    },
    get card() {
      return card;
    },
    get page() {
      return page;
    },
    get stopLabel() {
      return stopLabel;
    },
    ask(c, now) {
      stopLabel = null;
      stopDone = null;
      if (card) apply(c, now);
      else {
        card = cleanCard(c);
        page = null;
        guardFrom = now;
        countdownGiven = null;
        setCountdown(card.countdown, now);
        changed();
      }
      return new Promise((resolve) => {
        waiting = resolve;
        changed();
      });
    },
    update(part, now) {
      apply(part, now);
    },
    stop(label, now) {
      card = null;
      page = null;
      waiting = null;
      countdownEnd = null;
      countdownGiven = null;
      stopLabel = label?.trim() || "Stop";
      guardFrom = now;
      changed();
      return new Promise((resolve) => stopDone = resolve);
    },
    openPage(id) {
      if (!card) return;
      const next = id && card.pages?.some((p) => p.id === id) ? id : null;
      if (next) countdownEnd = null;
      if (next !== page) {
        page = next;
        changed();
      }
    },
    press(target, now) {
      if (stopLabel !== null) {
        if (target !== "stop" || guarded(now)) return false;
        const done = stopDone;
        stopDone = null;
        stopLabel = null;
        changed();
        done?.();
        return true;
      }
      if (!card) return false;
      if (target === "back") {
        if (!page) return false;
        page = null;
        changed();
        return true;
      }
      if (target.startsWith("page:")) {
        const id = target.slice(5);
        if (!card.pages?.some((p) => p.id === id)) return false;
        this.openPage(id);
        return true;
      }
      if (!waiting) return false;
      if (target === "cancel") {
        if (countdownEnd === null || guarded(now)) return false;
        countdownEnd = null;
        return answer("cancel");
      }
      if (target.startsWith("button:")) {
        const b = card.buttons.find((x) => x.id === target.slice(7));
        if (!b || b.enabled === false || guarded(now)) return false;
        return answer(b.id);
      }
      if (target.startsWith("switch:")) {
        const s = card.switches?.find((x) => x.id === target.slice(7));
        if (!s || s.enabled === false) return false;
        s.on = !s.on;
        changed();
        card.onChange?.(state());
        return true;
      }
      if (target.startsWith("option:")) {
        const [choiceId, optionId] = target.slice(7).split(":");
        const ch = card.choices?.find((x) => x.id === choiceId);
        const o = ch?.options.find((x) => x.id === optionId);
        if (!ch || !o || o.enabled === false || ch.chosen === o.id) return false;
        ch.chosen = o.id;
        changed();
        card.onChange?.(state());
        return true;
      }
      return false;
    },
    tick(now) {
      if (countdownEnd === null) {
        if (shownSeconds !== null) {
          shownSeconds = null;
          changed();
        }
        return;
      }
      const left = Math.max(0, Math.ceil((countdownEnd - now) / 1e3));
      if (left !== shownSeconds) {
        shownSeconds = left;
        changed();
      }
      if (now >= countdownEnd) {
        countdownEnd = null;
        if (!answer("timeout")) changed();
      }
    },
    dismiss() {
      card = null;
      page = null;
      waiting = null;
      stopLabel = null;
      stopDone = null;
      countdownEnd = null;
      countdownGiven = null;
      changed();
    },
    read(now) {
      if (stopLabel !== null) return { title: "", address: "", lines: [], switches: [], choices: [], buttons: [], pages: [], page: null, pageLines: [], countdown: null, stop: stopLabel, asking: false, guarded: guarded(now) };
      if (!card) return null;
      return {
        title: card.title,
        address: card.address,
        lines: cleanLines(card.lines),
        switches: (card.switches ?? []).map((s) => ({ id: s.id, label: s.label, on: s.on, enabled: s.enabled !== false })),
        choices: (card.choices ?? []).map((c) => ({ id: c.id, label: c.label, chosen: c.chosen, options: c.options.map((o) => ({ id: o.id, label: o.label, enabled: o.enabled !== false })) })),
        buttons: card.buttons.map((b) => ({ id: b.id, label: b.label, enabled: b.enabled !== false, lead: card.lead === b.id, careful: b.careful !== false })),
        pages: (card.pages ?? []).map((p) => ({ id: p.id, label: p.label })),
        page,
        pageLines: page ? cleanLines(card.pages?.find((p) => p.id === page)?.lines) : [],
        countdown: countdownEnd === null ? null : Math.max(0, Math.ceil((countdownEnd - now) / 1e3)),
        stop: null,
        asking: !!waiting,
        guarded: guarded(now)
      };
    }
  };
}
var S = SHEET_LOOK.text.size;
var LH = SHEET_LOOK.text.line;
var ADDRESS = 1.15;
var cardFont = (part, scale = 1) => part === "title" ? `600 ${1.3 * S * scale}px ${SHEET_LOOK.text.family}` : part === "address" ? `400 ${ADDRESS * S * scale}px ${SHEET_LOOK.text.mono}` : part === "button" ? `600 ${1.05 * S * scale}px ${SHEET_LOOK.text.family}` : `500 ${S * scale}px ${SHEET_LOOK.text.family}`;
function layCard(m, countdown, measure2) {
  const W3 = CARD.width;
  const P = CARD.pad;
  const inner = W3 - 2 * P;
  const boxes = [];
  const lineH = (f) => Number.parseFloat(f.split(" ")[1]) * LH;
  if (m.stopLabel !== null) {
    const h = CARD.button + 2 * P;
    boxes.push({ id: "stop", kind: "stop", x: P, y: P, w: inner, h: CARD.button, lines: [m.stopLabel], enabled: true, scrolls: false });
    return { width: W3, height: h, view: { y: 0, h: 0 }, content: 0, boxes };
  }
  const card = m.card;
  if (!card) return { width: W3, height: 0, view: { y: 0, h: 0 }, content: 0, boxes };
  let y = 0;
  const text = (id, kind, words, f, extra = {}) => {
    const lines = wrapWhole(measure2, words, f, inner);
    const h = lines.length * lineH(f);
    boxes.push({ id, kind, x: P, y, w: inner, h, lines, scrolls: true, ...extra });
    y += h;
  };
  const page = m.page ? card.pages?.find((p) => p.id === m.page) : null;
  y = P;
  if (page) {
    boxes.push({ id: "back", kind: "back", x: P, y, w: 120, h: CARD.row, lines: ["Back"], enabled: true, scrolls: true });
    y += CARD.row + CARD.gap;
    text("title", "title", page.label, cardFont("title"));
    y += CARD.gap;
    page.lines.forEach((l, i) => {
      text(`line:${i}`, "line", l.text, cardFont("text"), l.warn ? { warn: true } : {});
      y += CARD.gap / 2;
    });
  } else {
    text("title", "title", card.title, cardFont("title"));
    y += 4;
    text("address", "address", card.address, cardFont("address"));
    y += CARD.gap;
    (card.lines ?? []).forEach((l, i) => {
      text(`line:${i}`, "line", l.text, cardFont("text"), l.warn ? { warn: true } : {});
      y += CARD.gap / 2;
    });
    for (const s of card.switches ?? []) {
      const lines = wrapWhole(measure2, s.label, cardFont("label"), inner - 70);
      const h = Math.max(CARD.row, lines.length * lineH(cardFont("label")) + 16);
      boxes.push({ id: `switch:${s.id}`, kind: "switch", x: P, y, w: inner, h, lines, on: s.on, enabled: s.enabled !== false, scrolls: true });
      y += h + CARD.gap / 2;
    }
    for (const c of card.choices ?? []) {
      text(`label:${c.id}`, "label", c.label, cardFont("label"));
      y += 6;
      let x = P;
      for (const o of c.options) {
        const w = Math.min(inner, measure2(o.label, cardFont("label")) + 32);
        if (x > P && x + w > P + inner) {
          x = P;
          y += CARD.row + 6;
        }
        boxes.push({ id: `option:${c.id}:${o.id}`, kind: "option", x, y, w, h: CARD.row, lines: [o.label], on: c.chosen === o.id, enabled: o.enabled !== false, scrolls: true });
        x += w + 6;
      }
      y += CARD.row + CARD.gap;
    }
    for (const p of card.pages ?? []) {
      boxes.push({ id: `page:${p.id}`, kind: "page", x: P, y, w: inner, h: CARD.row, lines: [p.label], enabled: true, scrolls: true });
      y += CARD.row + CARD.gap / 2;
    }
  }
  const content = y + P - CARD.gap / 2;
  const foot = [];
  let fy = 0;
  if (!page && countdown !== null) {
    foot.push({ id: "count", kind: "count", x: P, y: fy, w: inner - 130, h: CARD.row, lines: [`Continuing in ${countdown}\u2026`], scrolls: false });
    foot.push({ id: "cancel", kind: "cancel", x: P + inner - 120, y: fy, w: 120, h: CARD.row, lines: ["Cancel"], enabled: true, scrolls: false });
    fy += CARD.row + CARD.gap;
  }
  if (!page && card.buttons.length) {
    const ordered = card.lead ? [...card.buttons.filter((b) => b.id === card.lead), ...card.buttons.filter((b) => b.id !== card.lead)] : card.buttons;
    const w = (inner - (ordered.length - 1) * CARD.gap) / ordered.length;
    ordered.forEach((b, i) => {
      foot.push({ id: `button:${b.id}`, kind: "button", x: P + i * (w + CARD.gap), y: fy, w, h: CARD.button, lines: wrapWhole(measure2, b.label, cardFont("button"), w - 16), enabled: b.enabled !== false, lead: card.lead === b.id, careful: b.careful, scrolls: false });
    });
    fy += CARD.button + CARD.gap;
  }
  const footH = foot.length ? fy - CARD.gap + P : 0;
  const viewH = Math.min(content, CARD.most - footH);
  for (const b of foot) b.y += viewH;
  boxes.push(...foot);
  return { width: W3, height: viewH + footH, view: { y: 0, h: viewH }, content, boxes };
}
function cardPresses(L, scroll) {
  const out = [];
  for (const b of L.boxes) {
    if (!["switch", "option", "page", "back", "cancel", "button", "stop"].includes(b.kind)) continue;
    const by = b.scrolls ? b.y - scroll : b.y;
    const y = b.scrolls ? Math.max(by, L.view.y) : by;
    const h = (b.scrolls ? Math.min(by + b.h, L.view.y + L.view.h) : by + b.h) - y;
    if (h <= 0) continue;
    const careful = b.kind === "stop" || b.kind === "button" && b.careful !== false;
    out.push({ id: b.id, x: b.x, y, w: b.w, h, ...careful ? { careful } : {}, ...b.enabled === false ? { off: true } : {} });
  }
  return out;
}
function cardAt(L, x, y, scroll) {
  if (x < 0 || y < 0 || x > L.width || y > L.height) return null;
  for (const b of L.boxes) {
    if (!["switch", "option", "page", "back", "cancel", "button", "stop"].includes(b.kind)) continue;
    const by = b.scrolls ? b.y - scroll : b.y;
    if (b.scrolls && (y < L.view.y || y > L.view.y + L.view.h)) continue;
    if (x >= b.x && x <= b.x + b.w && y >= by && y <= by + b.h) return b.id;
  }
  return "pane";
}
function drawCard(g, L, o) {
  const k = o.scale;
  const A = rgb(o.accent);
  const I = rgb(o.ink);
  const Gl = rgb(o.glass);
  const Wn = rgb(o.warn);
  const acc = (a) => `rgba(${A}, ${a})`;
  const ink = (a) => `rgba(${I}, ${a})`;
  const R2 = SHEET_LOOK.row;
  const scroll = o.scroll ?? 0;
  const box2 = (x, y, w, h, r) => {
    g.beginPath();
    g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, r);
  };
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, L.width, L.height);
  box2(0, 0, L.width, L.height, SHEET_LOOK.sheet.corners[0]);
  g.fillStyle = `rgba(${Gl}, 0.96)`;
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = acc(SHEET_LOOK.glass.edge);
  g.stroke();
  g.fillStyle = acc(1);
  g.fillRect(SHEET_LOOK.sheet.corners[0], 0, L.width - 2 * SHEET_LOOK.sheet.corners[0], SHEET_LOOK.sheet.top.line);
  const words = (b, f, color, x, y, centre = false) => {
    g.font = f;
    g.fillStyle = color;
    g.textBaseline = "top";
    g.textAlign = centre ? "center" : "left";
    const lh = Number.parseFloat(f.split(" ")[1]) * LH;
    const top = centre ? y - b.lines.length * lh / 2 : y;
    b.lines.forEach((l, i) => g.fillText(l, x, top + i * lh + (lh - Number.parseFloat(f.split(" ")[1])) / 2));
    g.textAlign = "left";
  };
  const drawBox = (b, y) => {
    const hot = o.hot === b.id && b.enabled !== false;
    const faint = b.enabled === false ? 0.38 : 1;
    switch (b.kind) {
      case "title":
        return words(b, cardFont("title"), ink(1), b.x, y);
      case "address":
        return words(b, cardFont("address"), acc(1), b.x, y);
      case "line":
        return words(b, cardFont("text"), b.warn ? `rgba(${Wn}, 1)` : ink(0.86), b.x, y);
      case "label":
        return words(b, cardFont("label"), ink(0.7), b.x, y);
      case "count":
        return words(b, cardFont("label"), ink(0.9), b.x, y + b.h / 2 - LH * S / 2);
      default: {
        const primary = b.kind === "button" && b.lead;
        const on2 = b.on === true;
        box2(b.x, y, b.w, b.h, R2.corners);
        g.fillStyle = acc((primary || on2 ? R2.primaryFill : hot ? R2.hoverFill : R2.fill) * faint + (hot && (primary || on2) ? 0.08 : 0));
        g.fill();
        g.strokeStyle = acc((hot ? R2.hoverEdge : primary || on2 ? R2.primaryEdge : R2.edge * 2) * faint);
        g.stroke();
        const color = ink(faint * (on2 || primary || hot ? 1 : 0.88));
        if (b.kind === "switch") {
          words(b, cardFont("label"), color, b.x + R2.pad[1], y + b.h / 2 - b.lines.length * LH * S / 2);
          const sw = 44;
          const sh = 24;
          const sx = b.x + b.w - R2.pad[1] - sw;
          const sy = y + b.h / 2 - sh / 2;
          box2(sx, sy, sw, sh, sh / 2);
          g.fillStyle = on2 ? acc(0.85 * faint) : ink(0.18 * faint);
          g.fill();
          g.beginPath();
          g.arc(on2 ? sx + sw - sh / 2 : sx + sh / 2, sy + sh / 2, sh / 2 - 3, 0, Math.PI * 2);
          g.fillStyle = ink(faint);
          g.fill();
          return;
        }
        if (b.kind === "page") {
          words(b, cardFont("label"), color, b.x + R2.pad[1], y + b.h / 2 - LH * S / 2);
          g.font = cardFont("label");
          g.fillStyle = color;
          g.textAlign = "right";
          g.textBaseline = "middle";
          g.fillText("\u203A", b.x + b.w - R2.pad[1], y + b.h / 2);
          g.textAlign = "left";
          return;
        }
        const f = b.kind === "button" || b.kind === "stop" ? cardFont("button") : cardFont("label");
        return words(b, f, b.kind === "back" ? color : color, b.x + b.w / 2, y + b.h / 2, true);
      }
    }
  };
  g.save();
  g.beginPath();
  g.rect(0, L.view.y, L.width, L.view.h);
  g.clip();
  for (const b of L.boxes) if (b.scrolls) drawBox(b, b.y - scroll);
  g.restore();
  for (const b of L.boxes) if (!b.scrolls) drawBox(b, b.y);
  if (L.content > L.view.h + 1) {
    const most = L.content - L.view.h;
    if (scroll < most - 1) {
      const fade = g.createLinearGradient(0, L.view.y + L.view.h - 28, 0, L.view.y + L.view.h);
      fade.addColorStop(0, `rgba(${Gl}, 0)`);
      fade.addColorStop(1, `rgba(${Gl}, 0.95)`);
      g.fillStyle = fade;
      g.fillRect(1, L.view.y + L.view.h - 28, L.width - 2, 28);
    }
  }
}

// packages/sdk/src/wormhole.ts
import * as THREE35 from "three";
var vertexShader = `
  varying vec3 ray;
  void main(){
    vec4 nearPoint = inverse(projectionMatrix) * vec4(position.xy, -1., 1.);
    ray = nearPoint.xyz * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 0., 1.);
  }`;
var fragmentShader = `
  varying vec3 ray;
  uniform vec3 front, origin, uBlue;
  uniform float opening, uTime, uLayers;
  #ifdef APERTURE
    varying vec2 local;
    uniform vec3 profile;
    uniform float blend;
  #endif
  ${hyperspaceField}
  void main(){
    vec3 v = normalize(ray);
    vec3 right = vec3(-front.z, 0., front.x);
    vec3 eye = cameraPosition - origin;
    vec3 D = vec3(dot(v, right), v.y, dot(v, front));
    // Reveal the actual scene from the vanishing point out, with no frame or second arch.
    float alpha = 1.;
    #ifdef APERTURE
      vec2 tip = vec2(local.x, max(0., local.y - profile.z));
      if (dot(tip,tip) > profile.x * profile.x) discard;
      alpha = blend;
    #else
    if (opening > 0.) {
      float edge = 1. - D.z - 2.16 * opening * opening;
      alpha = smoothstep(-min(.16, .3 * opening), .0, edge);
      if (alpha <= 0.) discard;
    }
    #endif
    vec3 c = hyperspace(D, vec2(dot(eye,right), eye.y), dot(eye,front), true);
    gl_FragColor = vec4(c, alpha);
    #include <colorspace_fragment>
  }`;
var oneEye = new THREE35.Vector3();
function eyesAt(renderer, camera, out) {
  const eyes = renderer.xr.isPresenting ? renderer.xr.getCamera().cameras : [];
  if (eyes.length < 2) return camera.getWorldPosition(out);
  out.set(0, 0, 0);
  for (const eye2 of eyes) out.addScaledVector(oneEye.setFromMatrixPosition(eye2.matrixWorld), 1 / eyes.length);
  return out;
}
function wormhole(scene, camera) {
  const backdrop = new THREE35.Scene();
  backdrop.name = "nswp-wormhole";
  const origin = new THREE35.Vector3();
  const front = new THREE35.Vector3(0, 0, -1);
  const localOrigin = new THREE35.Vector3(), localFront = new THREE35.Vector3();
  const inverse = new THREE35.Matrix4();
  const layers2 = mainDoorDetail() === "light" ? 2 : 3;
  const uniforms = {
    origin: { value: origin },
    front: { value: front },
    opening: { value: 0 },
    uTime: { value: 0 },
    uLayers: { value: layers2 },
    uBlue: { value: new THREE35.Color(MAIN_DOOR_HYPERSPACE) }
  };
  const shader = new THREE35.ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
  const triangle = new THREE35.BufferGeometry().setAttribute("position", new THREE35.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
  const shell = new THREE35.Mesh(triangle, shader);
  shell.frustumCulled = false;
  shell.layers.enableAll();
  backdrop.add(shell);
  const profile = new THREE35.Vector3();
  const blend = { value: 0 };
  const windowMaterial = new THREE35.ShaderMaterial({
    uniforms: { ...uniforms, profile: { value: profile }, blend },
    defines: { APERTURE: 1 },
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    side: THREE35.DoubleSide,
    vertexShader: `
      varying vec2 local;
      varying vec3 ray;
      uniform vec3 profile;
      void main(){
        local = vec2(position.x * 2. * profile.x, (position.y + .5) * profile.y);
        vec4 p = modelMatrix * vec4(local, 0., 1.);
        ray = p.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * p;
      }`,
    fragmentShader
  });
  windowMaterial.forceSinglePass = true;
  const pane = new THREE35.Mesh(new THREE35.PlaneGeometry(1, 1), windowMaterial);
  pane.name = "nswp-approach";
  pane.frustumCulled = pane.matrixAutoUpdate = false;
  pane.renderOrder = 8;
  pane.layers.enableAll();
  const offset = new THREE35.Matrix4();
  let approaching = false;
  const probe = new THREE35.Mesh(triangle, new THREE35.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }));
  probe.frustumCulled = false;
  probe.layers.enableAll();
  probe.name = "nswp-view-probe";
  const views = /* @__PURE__ */ new Set();
  probe.onAfterRender = (_r, drawn5, eye2) => {
    if (drawn5 === scene) views.add(eye2);
  };
  const clear = new THREE35.Color();
  const ground = new THREE35.Color(`rgb(${HYPERSPACE.ground.join(",")})`);
  const clock = hyperspaceClock();
  const foreground = new THREE35.Scene();
  foreground.name = "nswp-crossing-controls";
  let available = true;
  return {
    approach(surface, side = 1, mix = 0) {
      approaching = false;
      if (!surface || mix <= 0.56) return;
      const { frame: frame3, profile: p } = surface;
      profile.set(p.width / 2, p.height, p.shape === "rect" ? p.height : p.spring);
      blend.value = THREE35.MathUtils.smoothstep(mix, 0.56, 0.96);
      frame3.updateWorldMatrix(true, false);
      pane.matrix.multiplyMatrices(frame3.matrixWorld, offset.makeTranslation(0, 0, side * (9e-3 + (surface.useOnly?.faceOffset ?? 0))));
      pane.matrixWorldNeedsUpdate = true;
      approaching = true;
    },
    world(renderer, draw2, moving, step) {
      if (!approaching || !available) return draw2();
      uniforms.uLayers.value = renderer.xr.isPresenting ? 2 : layers2;
      uniforms.uTime.value = clock(step, moving);
      scene.add(pane);
      try {
        draw2();
      } finally {
        pane.removeFromParent();
      }
    },
    orient(surface, side = 1) {
      const gate = surface?.frame;
      camera.getWorldPosition(origin);
      camera.getWorldDirection(front);
      front.y = 0;
      if (front.lengthSq() < 1e-6) front.set(0, 0, -1);
      else front.normalize();
      if (gate) {
        gate.updateWorldMatrix(true, false);
        const normal = localFront.set(0, 0, 1).transformDirection(gate.matrixWorld);
        normal.y = 0;
        if (normal.lengthSq() > 1e-3) {
          normal.normalize();
          normal.multiplyScalar(-side);
          front.copy(normal);
        }
        origin.set(0, (surface?.profile.height ?? MAIN_DOOR_HEIGHT) / 2, 0).applyMatrix4(gate.matrixWorld);
      }
      if (camera.parent) inverse.copy(camera.parent.matrixWorld).invert();
      else inverse.identity();
      localOrigin.copy(origin).applyMatrix4(inverse);
      localFront.copy(front).transformDirection(inverse);
    },
    /** The quiet room (arrive.ts) drew these stars in this session before now: they go on running the same way. */
    goOn(renderer) {
      const held2 = renderer.xr.isPresenting ? heldFront() : null;
      if (!held2) return false;
      renderer.xr.updateCamera(camera);
      eyesAt(renderer, camera, localOrigin);
      if (camera.parent) localOrigin.applyMatrix4(inverse.copy(camera.parent.matrixWorld).invert());
      localFront.set(held2[0], 0, held2[1]);
      return true;
    },
    /** The level way the stars come from, in the space the camera stands in (its rig's). */
    far: localFront,
    warm(renderer) {
      try {
        backdrop.add(pane);
        try {
          renderer.compile(backdrop, camera);
        } finally {
          pane.removeFromParent();
        }
      } catch {
        available = false;
      }
    },
    probe(renderer, draw2) {
      const xr = renderer.xr;
      const space = xr.isPresenting ? xr.getReferenceSpace() : null;
      const pose = space ? xr.getFrame()?.getViewerPose(space) : null;
      if (xr.isPresenting && !pose) return false;
      views.clear();
      scene.add(probe);
      try {
        draw2();
        const eyes = renderer.xr.isPresenting ? renderer.xr.getCamera().cameras : null;
        if (renderer.getContext().isContextLost() || (eyes ? eyes.length === 0 || eyes.length !== pose?.views.length || !eyes.every((eye2) => views.has(eye2)) : !views.has(camera)))
          throw new Error("Incomplete crossing view set");
        return true;
      } finally {
        probe.removeFromParent();
        views.clear();
      }
    },
    draw(renderer, opening, moving, time, sign2, card, keep) {
      const auto = renderer.autoClear, shadows = renderer.shadowMap.enabled, scissor = renderer.getScissorTest();
      const alpha2 = renderer.getClearAlpha();
      const cameraVisible = camera.visible;
      renderer.getClearColor(clear);
      try {
        renderer.autoClear = false;
        renderer.shadowMap.enabled = false;
        if (scissor) renderer.setScissorTest(false);
        if (opening <= 0) {
          renderer.setClearColor(ground, 1);
          renderer.clear(true, true, true);
        }
        uniforms.opening.value = opening;
        origin.copy(localOrigin);
        front.copy(localFront);
        if (camera.parent) {
          camera.parent.updateWorldMatrix(true, false);
          origin.applyMatrix4(camera.parent.matrixWorld);
          front.transformDirection(camera.parent.matrixWorld);
        }
        uniforms.uLayers.value = renderer.xr.isPresenting ? 2 : layers2;
        uniforms.uTime.value = clock(time, moving);
        if (available) {
          try {
            renderer.render(backdrop, camera);
          } catch {
            available = false;
          }
        }
        if (sign2) foreground.children.push(sign2);
        if (card) foreground.children.push(card);
        if (keep) {
          camera.visible = false;
          for (const root of keep) if (root !== scene && root.parent) foreground.children.push(root);
        }
        if (foreground.children.length) renderer.render(foreground, camera);
      } finally {
        camera.visible = cameraVisible;
        foreground.children.length = 0;
        renderer.setClearColor(clear, alpha2);
        if (scissor) renderer.setScissorTest(true);
        renderer.shadowMap.enabled = shadows;
        renderer.autoClear = auto;
      }
    },
    dispose() {
      pane.removeFromParent();
      pane.geometry.dispose();
      windowMaterial.dispose();
      triangle.dispose();
      shader.dispose();
      probe.material.dispose();
    }
  };
}

// packages/sdk/src/chamber.ts
import { hypot as hypot13 } from "@nswp/core";
var R = 1.8;
var CROSSING_HOLD = { inside: R - 0.35, followPast: 25 * Math.PI / 180, ease: 4, away: 1.05 };
var H2 = 2.8;
var BAYS = 10;
var DOOR_W = 1.04;
var DOOR_H = 2.2;
var CHAMBER_ORDER = 1e4;
var SHUT_ORDER = CHAMBER_ORDER + 1e6;
var SIGN = { w: 1024, h: 384, across: 944, pad: 22, title: [84, 72, 60], address: [52, 46, 40, 34, 30], note: 40 };
function laySign(measure2, lines) {
  const font = (px, bold = false) => `${bold ? "bold " : ""}${px}px system-ui, sans-serif`;
  const [title = "", address = "", note = ""] = lines;
  const rowsOf = (text, px, bold, alpha2) => text ? wrapWhole(measure2, text, font(px, bold), SIGN.across).map((t) => ({ text: t, px, bold, alpha: alpha2 })) : [];
  const room = SIGN.h - 2 * SIGN.pad;
  const tall = (rs) => rs.reduce((h, r) => h + r.px * 1.18, 0);
  let rows = [];
  search: for (const tp of SIGN.title) {
    const titleRows = rowsOf(title, tp, true, 1);
    for (const ap of SIGN.address) {
      const addressRows = rowsOf(address, ap, false, 0.82);
      const all2 = [...titleRows, ...addressRows, ...rowsOf(note, SIGN.note, false, 0.7)];
      if (tall(all2) <= room) {
        rows = all2;
        break search;
      }
      rows = [...titleRows, ...addressRows];
      if (tall(rows) <= room) break search;
    }
  }
  const step = Math.min(1.18, room / Math.max(1, rows.reduce((h, r) => h + r.px, 0)));
  let y = (SIGN.h - rows.reduce((h, r) => h + r.px * step, 0)) / 2;
  return rows.map((r) => {
    const at2 = y + r.px * step / 2;
    y += r.px * step;
    return { ...r, y: at2 };
  });
}
function signTexture(lines, color, amongStars = false) {
  const canvas = document.createElement("canvas");
  canvas.width = SIGN.w;
  canvas.height = SIGN.h;
  const g = canvas.getContext("2d");
  if (amongStars) crossingGround(g, canvas.width, canvas.height);
  else {
    g.fillStyle = "rgba(6,9,14,0.92)";
    g.fillRect(0, 0, canvas.width, canvas.height);
  }
  g.fillStyle = color;
  g.textAlign = "center";
  g.textBaseline = "middle";
  const measure2 = (t, f) => {
    g.font = f;
    return g.measureText(t).width;
  };
  for (const r of laySign(measure2, lines)) {
    g.font = `${r.bold ? "bold " : ""}${r.px}px system-ui, sans-serif`;
    g.globalAlpha = r.alpha;
    g.fillText(r.text, SIGN.w / 2, r.y);
  }
  const texture = new THREE36.CanvasTexture(canvas);
  texture.colorSpace = THREE36.SRGBColorSpace;
  return texture;
}
function createChamber(accent, opts = {}) {
  const light = new THREE36.Color(accent);
  const metal = createAlloy(light, { gloss: 0.5, speed: 0.9 });
  const builder = () => {
    const b = new MeshBuilder().at();
    b.tone = new THREE36.Color(1317668);
    b.light = light.clone();
    return b;
  };
  const reach = R + 0.06;
  const bay = 2 * reach * Math.tan(Math.PI / BAYS) + 0.02;
  const floorShape = builder();
  floorShape.lathe([[R + 0.2, 0.012], [R * 0.78, 0.03], [R * 0.74, 0.03], [R * 0.7, 0.03], [0.34, 0.03], [0.3, 0.03], [5e-4, 0.03]], [0, 0, 0], 30, (row) => row === 1 || row === 4 ? { glow: 0.85 } : { shade: 0.8 });
  const floor = floorShape.build(metal);
  const wallShape = builder();
  for (let i = 1; i < BAYS; i++) {
    const a = i * 2 * Math.PI / BAYS;
    wallShape.at([Math.sin(a) * reach, 0, -Math.cos(a) * reach], -THREE36.MathUtils.radToDeg(a));
    wallShape.box([bay, H2, 0.12], [0, H2 / 2, 0], { bevel: 0.02, shade: i % 2 ? 1 : 0.86, panel: { margin: 0.12, depth: 0.02, faces: "z+ z-" } });
    for (const x of [-bay * 0.26, bay * 0.26]) for (const z of [0.062, -0.062]) wallShape.line([x, 0.3, z], [x, H2 - 0.3, z], 0.03, [0, 0, Math.sign(z)], { flow: i });
  }
  wallShape.at([0, 0, -reach]);
  for (const side of [-1, 1]) wallShape.box([(bay - DOOR_W) / 2, H2, 0.16], [side * (bay + DOOR_W) / 4, H2 / 2, 0], { bevel: 0.02 });
  wallShape.box([DOOR_W, H2 - DOOR_H, 0.16], [0, DOOR_H + (H2 - DOOR_H) / 2, 0], { bevel: 0.02 });
  wallShape.line([-DOOR_W / 2, DOOR_H - 0.012, 0.082], [DOOR_W / 2, DOOR_H - 0.012, 0.082], 0.024, [0, 0, 1]);
  const walls = wallShape.build(metal);
  const lidShape = builder();
  lidShape.lathe([[5e-4, 0], [R * 0.5, 0], [R * 0.56, -0.05], [R * 0.62, 0], [R + 0.2, 0]], [0, 0, 0], 30, (row) => row === 1 || row === 2 ? { glow: 0.9 } : { shade: 0.7 });
  const lid = lidShape.build(metal);
  const leaves = [-1, 1].map((side) => {
    const b = builder();
    b.box([DOOR_W / 2, DOOR_H, 0.05], [-side * DOOR_W / 4, DOOR_H / 2, 0], { bevel: 0.012, panel: { margin: 0.07, depth: 0.012, glow: 0.35, faces: "z+ z-" } });
    b.line([-side * DOOR_W / 2 + side * 0.012, 0.1, 0.027], [-side * DOOR_W / 2 + side * 0.012, DOOR_H - 0.1, 0.027], 0.02, [0, 0, 1]);
    const leaf = b.build(metal);
    leaf.position.set(side * DOOR_W / 2, 0, -reach);
    return leaf;
  });
  const sign2 = new THREE36.Mesh(new THREE36.PlaneGeometry(DOOR_W * 0.94, DOOR_W * 0.94 * (384 / 1024)), new THREE36.MeshBasicMaterial({ transparent: true }));
  sign2.position.set(0, DOOR_H + (H2 - DOOR_H) / 2, -reach + 0.085);
  const rising = new THREE36.Group();
  rising.add(walls, ...leaves, sign2);
  const clear = new THREE36.Mesh(new THREE36.BufferGeometry().setAttribute("position", new THREE36.BufferAttribute(new Float32Array(9), 3)), new THREE36.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }));
  clear.frustumCulled = false;
  clear.renderOrder = CHAMBER_ORDER;
  clear.onBeforeRender = (renderer) => renderer.clearDepth();
  for (const part of [floor, walls, lid, ...leaves]) part.renderOrder = CHAMBER_ORDER + 1;
  sign2.renderOrder = CHAMBER_ORDER + 1.3;
  const depthOnly = (depth, o) => new THREE36.ShaderMaterial({ vertexShader: "void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: `void main() { gl_FragDepth = ${depth}; gl_FragColor = vec4(0.0); }`, colorWrite: false, depthTest: true, depthFunc: THREE36.AlwaysDepth, depthWrite: true, side: THREE36.DoubleSide, ...o });
  const nearest2 = depthOnly("0.0", {});
  const farthest = depthOnly("1.0", { transparent: true });
  const real = new THREE36.MeshBasicMaterial({ colorWrite: false, transparent: true, side: THREE36.DoubleSide });
  const shutOut = [];
  for (const part of [floor, walls, lid, ...leaves]) {
    for (const [material, order] of [[nearest2, SHUT_ORDER], [farthest, CHAMBER_ORDER + 1.1], [real, CHAMBER_ORDER + 1.2]]) {
      const pass = new THREE36.Mesh(part.geometry, material);
      pass.renderOrder = order;
      pass.frustumCulled = false;
      part.add(pass);
      shutOut.push(pass);
    }
  }
  const group = new THREE36.Group();
  group.add(clear, floor, rising, lid);
  let door = 0;
  let presence = 1;
  const apply = () => {
    const up = presence * presence * (3 - 2 * presence);
    rising.scale.y = Math.max(1e-3, up);
    rising.visible = presence > 2e-3;
    floor.scale.setScalar(Math.max(1e-3, Math.min(1, presence * 1.6)));
    floor.visible = presence > 2e-3;
    clear.visible = presence > 2e-3;
    lid.position.y = H2 + (1 - up) * 3.5;
    lid.visible = presence > 0.5;
    const open = door * door * (3 - 2 * door);
    for (const leaf of leaves) leaf.scale.x = Math.max(0.02, 1 - open);
  };
  apply();
  let saying = [];
  return {
    group,
    get door() {
      return door;
    },
    set door(v) {
      door = Math.min(1, Math.max(0, v));
      apply();
    },
    get presence() {
      return presence;
    },
    set presence(v) {
      presence = Math.min(1, Math.max(0, v));
      apply();
    },
    get saying() {
      return saying;
    },
    say(lines) {
      saying = [...lines];
      const material = sign2.material;
      material.map?.dispose();
      material.map = signTexture(lines, opts.textColor ?? "#eef5fb");
      material.needsUpdate = true;
    },
    tick(t) {
      metal.tick(t);
    },
    dispose() {
      group.removeFromParent();
      for (const mesh of [floor, walls, lid, ...leaves, clear]) mesh.geometry.dispose();
      clear.material.dispose();
      for (const material of [nearest2, farthest, real]) material.dispose();
      shutOut.length = 0;
      metal.dispose();
      sign2.geometry.dispose();
      sign2.material.map?.dispose();
      sign2.material.dispose();
    }
  };
}
var RISE = 0.45;
var OPEN = 0.9;
var SINK = 1.1;
var DWELL = 0.7;
function createCrossing(o) {
  const tunnel = o.style === "wormhole" ? wormhole(o.scene, o.camera) : null;
  let guarded = false;
  let fieldStep = 0;
  let generation = 0;
  let prepared;
  let probeWhileHeld = false;
  let failure = false;
  let sign2 = null;
  let words = [];
  let signFor = null;
  const signAt = new THREE36.Matrix4();
  let signEye = null;
  let signNow = false;
  let chamber = null;
  let state = "none";
  let since = 0;
  let ready = true;
  let hold;
  let shut = null;
  const moves = () => (o.motion?.() ?? true) && (!tunnel || !prefersReducedMotion());
  const streaming = () => o.animated !== false && moves();
  const at2 = new THREE36.Vector3();
  const facing2 = new THREE36.Vector3();
  const place = () => {
    chamber?.dispose();
    const made3 = createChamber(o.accent, o.textColor ? { textColor: o.textColor } : {});
    o.camera.getWorldPosition(at2);
    o.camera.getWorldDirection(facing2);
    made3.group.position.set(at2.x, 0, at2.z);
    made3.group.rotation.y = Math.atan2(-facing2.x, -facing2.z);
    o.scene.add(made3.group);
    chamber = made3;
    return made3;
  };
  const usual = /* @__PURE__ */ new Map();
  const keepInSight = (on2) => {
    if (on2) {
      for (const root of o.keep ?? []) {
        root.traverse((part) => {
          if (usual.has(part)) return;
          usual.set(part, part.renderOrder);
          part.renderOrder = CHAMBER_ORDER + 2 + part.renderOrder;
        });
      }
    } else {
      for (const [part, order] of usual) part.renderOrder = order;
      usual.clear();
    }
  };
  const enter = (next) => {
    if (state === "arriving" && (next === "opening" || next === "none")) noteWorld("open", { step: "entrance", result: "ok", ms: performance.now() });
    state = next;
    since = 0;
    if (!tunnel) keepInSight(next !== "none");
  };
  const dropSign = () => {
    sign2?.material.map?.dispose();
    sign2?.material.dispose();
    sign2?.geometry.dispose();
    sign2 = null;
    words = [];
  };
  const protect = (next, lines = []) => {
    if (state === "none") signEye = null;
    signNow = false;
    if (!guarded && state === "none") tunnel?.orient();
    tunnel?.approach();
    generation++;
    guarded = false;
    prepared = void 0;
    probeWhileHeld = false;
    hold = void 0;
    ready = true;
    failure = false;
    dropSign();
    words = lines;
    enter(next);
  };
  const fail = (error) => {
    protect("shut", ["Unable to open this place", "", "Use Back to return"]);
    failure = true;
    noteWorld("open", { step: "entrance", result: "failed", ms: performance.now() });
    try {
      o.onFailure?.(error);
    } catch {
    }
  };
  const frameMode = () => {
    if (!tunnel) return "world";
    if (guarded) return "cover";
    if (state === "opening") return "reveal";
    return state === "none" ? "world" : "cover";
  };
  const model = createCardModel();
  const now = () => performance.now();
  const K = 2;
  const METRES = 0.8 / CARD.width;
  let cardMesh = null;
  let cardUnread = () => {
  };
  let canvas = null;
  let laid = null;
  let drawn5 = "";
  let hot = null;
  let aimed = false;
  let scroll = 0;
  const measurer = () => {
    const g = (canvas ??= document.createElement("canvas")).getContext("2d");
    return (text, font) => {
      g.font = font;
      return g.measureText(text).width;
    };
  };
  const countdownNow = () => model.read(now())?.countdown ?? null;
  const roomForCard = (title, address) => {
    if (tunnel) {
      if (title || address) protect("shut", [title ? `To ${title}` : "", address, ""]);
      else if (state !== "shut") protect("shut");
      return;
    }
    if (chamber && state !== "none" && state !== "opening") {
      if (title || address) chamber.say([title ? `To ${title}` : "", address, ""]);
      return;
    }
    const c = place();
    c.door = 0;
    c.presence = moves() ? 0 : 1;
    c.say([title ? `To ${title}` : "", address, ""]);
    enter("leaving");
  };
  const standCard = () => {
    if (!cardMesh) {
      const material = new THREE36.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false });
      cardMesh = new THREE36.Mesh(new THREE36.PlaneGeometry(1, 1), material);
      cardMesh.name = "nswp-crossing-card";
      cardMesh.renderOrder = CHAMBER_ORDER + 1;
      o.scene.add(cardMesh);
      cardUnread = kitBoard(cardMesh);
    }
    o.camera.getWorldPosition(at2);
    o.camera.getWorldDirection(facing2);
    const turn3 = chamber ? chamber.group.rotation.y : Math.atan2(-facing2.x, -facing2.z);
    const ahead = new THREE36.Vector3(0, 0, -1).applyAxisAngle(new THREE36.Vector3(0, 1, 0), turn3);
    const middle2 = chamber ? chamber.group.position : at2;
    cardMesh.position.set(middle2.x + ahead.x * CROSSING_HOLD.away, Math.max(0.9, at2.y - 0.12), middle2.z + ahead.z * CROSSING_HOLD.away);
    cardMesh.rotation.set(0, turn3, 0);
    cardTurn = turn3;
    following = false;
    cardMesh.visible = true;
    drawn5 = "";
  };
  let cardTurn = 0;
  let following = false;
  const onFloor = new THREE36.Vector3();
  const rigWas = new THREE36.Vector3();
  let rigKnown = false;
  let outside = false;
  const keepInside = () => {
    const rig = o.camera.parent;
    if (!rig || rig === o.scene) return;
    const rigNow = rig.getWorldPosition(onFloor.clone());
    const moved = rigKnown ? rigNow.clone().sub(rigWas) : new THREE36.Vector3();
    rigWas.copy(rigNow);
    rigKnown = true;
    outside = false;
    if (!chamber || !model.up) return;
    o.camera.getWorldPosition(at2);
    const middle2 = chamber.group.position;
    const dx = at2.x - middle2.x;
    const dz = at2.z - middle2.z;
    const far = hypot13(dx, dz);
    if (far <= CROSSING_HOLD.inside) return;
    const own2 = hypot13(dx - moved.x, dz - moved.z);
    const most = Math.max(CROSSING_HOLD.inside, own2);
    if (far > most + 1e-6 && (moved.x || moved.z)) {
      const back3 = (far - most) / far;
      onFloor.set(at2.x - dx * back3, at2.y, at2.z - dz * back3);
      const parent = rig.parent;
      if (parent) {
        parent.updateWorldMatrix(true, false);
        const from = parent.worldToLocal(at2.clone());
        const to = parent.worldToLocal(onFloor.clone());
        rig.position.add(to.sub(from));
      } else rig.position.add(onFloor.clone().sub(at2));
      rig.updateMatrixWorld(true);
      rig.getWorldPosition(rigWas);
    }
    outside = Math.min(far, most) > CROSSING_HOLD.inside + 0.05;
  };
  let backLine = null;
  const showBackLine = () => {
    if (!outside || !cardMesh?.visible) {
      if (backLine) backLine.visible = false;
      return;
    }
    if (!backLine) {
      const c = document.createElement("canvas");
      c.width = 640;
      c.height = 80;
      const g = c.getContext("2d");
      const look2 = o.look?.() ?? { accent: String(o.accent), ink: o.textColor ?? "#eef5fb", glass: "#0a1018", warn: "#ff7566" };
      g.fillStyle = look2.glass;
      g.beginPath();
      g.roundRect?.(0, 0, 640, 80, 22);
      g.fill();
      g.fillStyle = look2.warn;
      g.font = "bold 40px system-ui, sans-serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("Step back into the chamber", 320, 42, 600);
      const map = new THREE36.CanvasTexture(c);
      map.colorSpace = THREE36.SRGBColorSpace;
      backLine = new THREE36.Mesh(new THREE36.PlaneGeometry(0.56, 0.07), new THREE36.MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false }));
      backLine.name = "nswp-crossing-step-back";
      backLine.renderOrder = CHAMBER_ORDER + 3;
      o.scene.add(backLine);
    }
    const lift = cardMesh.scale.y / 2 + 0.07;
    backLine.position.set(cardMesh.position.x, cardMesh.position.y + lift, cardMesh.position.z);
    backLine.rotation.copy(cardMesh.rotation);
    backLine.visible = true;
  };
  const followHead = (dt) => {
    if (!cardMesh?.visible || !model.up) return;
    o.camera.getWorldPosition(at2);
    o.camera.getWorldDirection(facing2);
    if (hypot13(facing2.x, facing2.z) < 1e-3) return;
    const want = Math.atan2(-facing2.x, -facing2.z);
    let off = want - cardTurn;
    off = Math.atan2(Math.sin(off), Math.cos(off));
    if (aimed || drags.size) following = false;
    else if (Math.abs(off) > CROSSING_HOLD.followPast) following = true;
    if (following) {
      const k2 = dt > 0 ? 1 - Math.exp(-CROSSING_HOLD.ease * dt) : 1;
      cardTurn += off * k2;
      if (Math.abs(off) < 0.02) following = false;
    }
    const ahead = new THREE36.Vector3(0, 0, -1).applyAxisAngle(new THREE36.Vector3(0, 1, 0), cardTurn);
    const k = dt > 0 ? 1 - Math.exp(-CROSSING_HOLD.ease * dt) : 1;
    const x = at2.x + ahead.x * CROSSING_HOLD.away;
    const z = at2.z + ahead.z * CROSSING_HOLD.away;
    cardMesh.position.x += (x - cardMesh.position.x) * (aimed || drags.size ? 0 : k);
    cardMesh.position.z += (z - cardMesh.position.z) * (aimed || drags.size ? 0 : k);
    cardMesh.rotation.set(0, cardTurn, 0);
  };
  const paintCard = () => {
    if (!cardMesh) return;
    if (!model.up) {
      cardMesh.visible = false;
      return;
    }
    const countdown = countdownNow();
    laid = layCard(model, countdown, measurer());
    scroll = Math.max(0, Math.min(scroll, laid.content - laid.view.h));
    const key = `${model.version}|${hot}|${Math.round(scroll)}|${countdown}`;
    if (key === drawn5) return;
    drawn5 = key;
    const c = canvas ??= document.createElement("canvas");
    c.width = Math.ceil(laid.width * K);
    c.height = Math.max(1, Math.ceil(laid.height * K));
    const look2 = o.look?.() ?? { accent: String(o.accent), ink: o.textColor ?? "#eef5fb", glass: "#0a1018", warn: "#ff7566" };
    drawCard(c.getContext("2d"), laid, { scale: K, ...look2, accent: typeof look2.accent === "string" && look2.accent.startsWith("#") ? look2.accent : "#ffb65c", hot, scroll });
    const material = cardMesh.material;
    material.map?.dispose();
    material.map = new THREE36.CanvasTexture(c);
    material.map.colorSpace = THREE36.SRGBColorSpace;
    material.needsUpdate = true;
    cardMesh.scale.set(laid.width * METRES, laid.height * METRES, 1);
  };
  const stickScroll = (dt) => {
    if (!aimed || !laid || laid.content <= laid.view.h) return;
    let y = 0;
    const session = o.session?.();
    for (const source of session?.inputSources ?? []) {
      const axes = heardPad(session, source)?.axes ?? [];
      const v = axes[3] ?? axes[1] ?? 0;
      if (Math.abs(v) > Math.abs(y)) y = v;
    }
    if (Math.abs(y) < 0.2) return;
    scroll += y * dt * 700;
  };
  const ray = new THREE36.Raycaster();
  const cardY = (raycaster) => {
    if (!cardMesh?.visible || !laid) return null;
    ray.ray.copy(raycaster.ray);
    const hit = ray.intersectObject(cardMesh, false)[0];
    return hit?.uv ? (1 - hit.uv.y) * laid.height : null;
  };
  const scrolls = () => !!laid && laid.content > laid.view.h;
  const DRAG_PX = 8;
  const drags = /* @__PURE__ */ new Map();
  const standSign = (renderer, away, below) => {
    const rig = o.camera.parent;
    const inRig = signAt.identity();
    if (rig) inRig.copy(rig.matrixWorld).invert();
    if (!signEye) signEye = eyesAt(renderer, o.camera, new THREE36.Vector3()).applyMatrix4(inRig);
    o.camera.getWorldDirection(facing2).transformDirection(inRig).setY(0);
    if (facing2.lengthSq() < 1e-6 || facing2.normalize().dot(tunnel.far) > 0.5) facing2.copy(tunnel.far);
    signAt.makeRotationY(Math.atan2(-facing2.x, -facing2.z)).setPosition(signEye.x + facing2.x * away, signEye.y - below, signEye.z + facing2.z * away);
  };
  const shownSign = (renderer) => {
    const headset = renderer.xr.isPresenting;
    if (typeof document === "undefined" || !words.length || (model.up ? model.stopLabel === null : !failure && !signNow && since < 0.35)) return null;
    const kind = model.up ? "card" : headset ? "headset" : "screen";
    if (sign2 && signFor !== kind) {
      if (signFor === "headset" !== headset) signEye = null;
      const kept2 = words;
      dropSign();
      words = kept2;
    }
    if (!sign2) {
      signFor = kind;
      const ink = o.textColor ?? "#eef5fb";
      const own2 = kind === "headset" ? drawCrossingSign(words, ink) : null;
      const map = own2 ? new THREE36.CanvasTexture(own2.canvas) : signTexture(words, ink, true);
      map.colorSpace = THREE36.SRGBColorSpace;
      const [wide, tall] = own2 ? [CROSSING_SIGN.wide, own2.tall] : [1.04, 0.39];
      sign2 = new THREE36.Mesh(new THREE36.PlaneGeometry(wide, tall), new THREE36.MeshBasicMaterial({ map, transparent: true, depthWrite: false, depthTest: false, toneMapped: false }));
      sign2.name = "nswp-crossing-address";
      sign2.renderOrder = CHAMBER_ORDER;
      if (own2) standSign(renderer, CROSSING_SIGN.away, CROSSING_SIGN.below + tall / 2);
      else if (kind === "screen") standSign(renderer, 1.6, 1.6 * CROSSING_SIGN.below / CROSSING_SIGN.away + tall / 2);
    }
    if (kind === "card" && cardMesh) {
      sign2.position.copy(cardMesh.position);
      sign2.rotation.copy(cardMesh.rotation);
      sign2.position.y += cardMesh.scale.y * 0.5 + 0.235;
    } else {
      sign2.matrix.copy(signAt);
      if (o.camera.parent) sign2.matrix.premultiply(o.camera.parent.matrixWorld);
      sign2.matrix.decompose(sign2.position, sign2.quaternion, sign2.scale);
    }
    return sign2;
  };
  const made2 = {
    frameMode,
    warm(renderer) {
      tunnel?.warm(renderer);
    },
    preview(decision, surface) {
      if (!tunnel) return;
      const approach = state === "none" && !decision.cover && (decision.mix ?? 0) > 0.56;
      const side = decision.contact?.side ?? 1;
      tunnel.approach(approach ? surface : void 0, side, decision.mix);
      if (state === "none" && (approach || decision.cover && (!guarded || surface))) tunnel.orient(surface, side);
      guarded = decision.cover;
    },
    coverNow() {
      if (tunnel) protect("shut");
    },
    renderFrame(renderer, drawWorld) {
      const mode = frameMode();
      if (!tunnel) return drawWorld();
      if (mode === "world") return tunnel.world(renderer, drawWorld, streaming(), fieldStep);
      const id = generation;
      let tested = false;
      try {
        if (mode === "reveal") drawWorld();
        else if (state === "arriving" && ready && !guarded) {
          const held2 = hold?.() ?? false;
          if (!held2 || probeWhileHeld) tested = tunnel.probe(renderer, drawWorld) && !held2;
        }
      } catch (error) {
        if (id === generation) fail(error);
      }
      const opening = mode === "reveal" && id === generation ? Math.min(1, since / OPEN) : 0;
      if (state === "arriving" && tunnel.goOn(renderer)) [signNow, signEye] = [true, null];
      tunnel.draw(
        renderer,
        opening,
        streaming(),
        fieldStep,
        mode === "cover" ? shownSign(renderer) : null,
        model.up ? cardMesh : null,
        mode === "cover" && (model.up || failure || o.showControls?.()) ? o.keep : void 0
      );
      if (tested && id === generation) {
        try {
          prepared?.();
          if (id === generation) {
            prepared = void 0;
            dropSign();
            enter(moves() ? "opening" : "none");
          }
        } catch (error) {
          fail(error);
        }
      }
    },
    get state() {
      return state;
    },
    arrive(a) {
      if (tunnel) {
        protect("arriving", [a.title, a.address ?? "", "Arriving\u2026"]);
        const id = generation;
        prepared = a.onPrepared;
        probeWhileHeld = !!a.probeWhileHeld;
        hold = a.hold;
        ready = !a.ready;
        void a.ready?.then(
          () => {
            if (id === generation) ready = true;
          },
          (error) => {
            if (id === generation) fail(error);
          }
        );
        return;
      }
      const c = place();
      c.presence = 1;
      c.door = 0;
      c.say([a.title, a.address ?? "", "The doors open when it's ready"]);
      ready = !a.ready;
      void a.ready?.then(
        () => ready = true,
        () => ready = true
      );
      hold = a.hold;
      enter("arriving");
    },
    leave(l) {
      if (tunnel) {
        protect("shut", [`To ${l.title}`, l.address ?? "", "Your Airlock checks the address next"]);
        return Promise.resolve();
      }
      const c = place();
      c.door = 0;
      c.presence = moves() ? 0 : 1;
      c.say([`To ${l.title}`, l.address ?? "", "Your Airlock checks the address next"]);
      enter("leaving");
      return new Promise((resolve) => {
        shut = resolve;
        setTimeout(resolve, 1500);
      });
    },
    allows(x, z) {
      if (tunnel) return state === "none" || state === "opening";
      if (!chamber || (state === "none" || state === "opening" && !model.up)) return true;
      return hypot13(x - chamber.group.position.x, z - chamber.group.position.z) <= CROSSING_HOLD.inside;
    },
    update(tOrPart, dtIn) {
      if (typeof tOrPart !== "number") {
        model.update(tOrPart, now());
        return void paintCard();
      }
      const t = tOrPart;
      const dt = dtIn ?? 0;
      model.tick(now());
      stickScroll(dt);
      paintCard();
      if (!tunnel) keepInside();
      followHead(dt);
      showBackLine();
      if (tunnel) {
        fieldStep = dt;
        if (state !== "none") since += Math.max(0, dt);
        if (state === "opening" && (!moves() || since >= OPEN)) enter("none");
        return;
      }
      if (!chamber || state === "none") return;
      since += dt;
      chamber.tick(t);
      if (state === "leaving") {
        chamber.presence = moves() ? Math.min(1, since / RISE) : 1;
        if (since >= (moves() ? RISE + 0.2 : 0.2)) {
          enter("shut");
          shut?.();
          shut = null;
        }
      } else if (state === "arriving") {
        if (ready && since >= DWELL && !hold?.()) enter("opening");
      } else if (state === "opening") {
        if (!moves()) {
          chamber.dispose();
          chamber = null;
          return void enter("none");
        }
        chamber.door = Math.min(1, since / OPEN);
        const sinking = (since - OPEN - 0.25) / SINK;
        if (sinking > 0) chamber.presence = 1 - Math.min(1, sinking);
        if (sinking >= 1) {
          chamber.dispose();
          chamber = null;
          enter("none");
        }
      }
    },
    ask(card) {
      roomForCard(card.title, card.address);
      const asked = model.ask(card, now());
      if (!cardMesh?.visible) {
        scroll = 0;
        standCard();
      }
      paintCard();
      return asked;
    },
    stop(label) {
      roomForCard("", "");
      const stopped = model.stop(label, now());
      scroll = 0;
      standCard();
      paintCard();
      return stopped;
    },
    page(id) {
      model.openPage(id);
      scroll = 0;
      paintCard();
    },
    dismiss() {
      model.dismiss();
      hot = null;
      aimed = false;
      paintCard();
      if (tunnel && state !== "none") {
        protect("arriving");
        return;
      }
      if (chamber && (state === "leaving" || state === "shut")) {
        ready = true;
        hold = void 0;
        enter("opening");
      }
    },
    read() {
      const r = model.read(now());
      if (!r) return null;
      const [title = "", address = "", note = ""] = tunnel ? words : chamber && state !== "none" ? chamber.saying : [];
      return { ...r, sign: { title, address, note } };
    },
    pick(raycaster) {
      if (!cardMesh?.visible || !laid || !model.up) return null;
      ray.ray.copy(raycaster.ray);
      const hit = ray.intersectObject(cardMesh, false)[0];
      if (!hit?.uv) return null;
      const target = cardAt(laid, hit.uv.x * laid.width, (1 - hit.uv.y) * laid.height, scroll);
      if (target) noteHit(raycaster, hit);
      return target ? `card:${target}` : null;
    },
    boards: () => cardMesh?.visible && laid && model.up ? [{ surface: cardMesh, width: laid.width, height: laid.height, boxes: cardPresses(laid, scroll).map((b) => ({ ...b, id: `card:${b.id}` })), menu: true }] : [],
    aim(hit) {
      aimed = !!hit;
      const next = hit && hit !== "card:pane" ? hit.slice(5) : null;
      if (next !== hot) {
        hot = next;
        paintCard();
      }
    },
    press(hit) {
      if (!hit.startsWith("card:") || hit === "card:pane") return false;
      const target = hit.slice(5);
      const did = model.press(target, now());
      if (did && (target === "back" || target.startsWith("page:"))) scroll = 0;
      paintCard();
      return did;
    },
    get holding() {
      return aimed;
    },
    scrollBy(px) {
      if (!model.up || !scrolls()) return false;
      scroll += px;
      paintCard();
      return true;
    },
    dragStart(hand, raycaster) {
      const y = cardY(raycaster);
      if (y === null) return false;
      drags.set(hand, { from: y, scroll, moved: false });
      return true;
    },
    dragMove(hand, raycaster) {
      const d = drags.get(hand);
      if (!d || !scrolls()) return;
      const y = cardY(raycaster);
      if (y === null) return;
      if (!d.moved && Math.abs(y - d.from) < DRAG_PX) return;
      d.moved = true;
      scroll = d.scroll + (d.from - y);
      paintCard();
    },
    dragEnd(hand) {
      const d = drags.get(hand);
      drags.delete(hand);
      return !!d?.moved;
    },
    cardPlace() {
      if (!cardMesh?.visible) return null;
      cardMesh.updateWorldMatrix(true, false);
      const middle2 = cardMesh.getWorldPosition(new THREE36.Vector3());
      const size = new THREE36.Vector3();
      cardMesh.getWorldScale(size);
      o.camera.getWorldPosition(at2);
      const r = (n) => Math.round(n * 1e3) / 1e3;
      return { at: middle2.toArray().map(r), size: [r(size.x), r(size.y)], away: r(middle2.distanceTo(at2)), scroll: Math.round(scroll), scrollsTo: laid ? Math.max(0, Math.round(laid.content - laid.view.h)) : 0 };
    },
    whereIs(target) {
      const b = laid?.boxes.find((x) => x.id === target);
      if (!b || !cardMesh?.visible || !laid) return null;
      const y = b.scrolls ? b.y - scroll : b.y;
      const local3 = new THREE36.Vector3((b.x + b.w / 2) / laid.width - 0.5, 0.5 - (y + b.h / 2) / laid.height, 0);
      cardMesh.updateWorldMatrix(true, false);
      return cardMesh.localToWorld(local3).toArray().map((n) => Math.round(n * 1e3) / 1e3);
    },
    dispose() {
      unfront();
      generation++;
      dropSign();
      tunnel?.dispose();
      chamber?.dispose();
      chamber = null;
      state = "none";
      keepInSight(false);
      model.dismiss();
      cardMesh?.material.map?.dispose();
      cardMesh?.material.dispose();
      cardMesh?.geometry.dispose();
      cardMesh?.removeFromParent();
      cardUnread();
      cardMesh = null;
      backLine?.material.map?.dispose();
      backLine?.material.dispose();
      backLine?.geometry.dispose();
      backLine?.removeFromParent();
      backLine = null;
    }
  };
  const unfront = kitFront(made2);
  return made2;
}

// packages/sdk/src/world-details-panel.ts
import * as THREE37 from "three";
import { checkWorldFileBytes } from "@nswp/core";
var DETAILS = {
  width: 640,
  height: 860,
  pad: 22,
  gap: 12,
  /** The gallery, 16:9 across the panel. */
  galleryH: 334,
  logo: { w: 96, h: 48 },
  button: 50,
  /** Drawn at this many canvas pixels to a CSS pixel: sharp at reading distance in a headset. */
  scale: 2,
  /** The most of the description a page holds before it is paged. */
  summaryLines: 4
};
var DT_SIZE = SHEET_LOOK.text.size;
var DT_LINE = SHEET_LOOK.text.line;
var DT_FAMILY = SHEET_LOOK.text.family;
var detailsFont = (part) => part === "title" ? `600 ${1.6 * DT_SIZE}px ${DT_FAMILY}` : part === "button" ? `600 ${1.15 * DT_SIZE}px ${DT_FAMILY}` : part === "label" ? `500 ${1 * DT_SIZE}px ${DT_FAMILY}` : part === "fact" ? `400 ${1.1 * DT_SIZE}px ${DT_FAMILY}` : `400 ${1.2 * DT_SIZE}px ${DT_FAMILY}`;
var detailsLineH = (font) => Number.parseFloat(font.split(" ")[1]) * DT_LINE;
function markdownToText(md) {
  const text = String(md ?? "").replace(/\r\n?/g, "\n").replace(/```[^\n]*\n([\s\S]*?)```/g, "$1").replace(/<[^>]*>/g, "").replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/\[([^\]]*)\]\[[^\]]*\]/g, "$1").replace(/^[ \t]{0,3}\[[^\]]+\]:\s*\S+.*$/gm, "").replace(/^[ \t]{0,3}#{1,6}\s+/gm, "").replace(/^[ \t]{0,3}>\s?/gm, "").replace(/^[ \t]{0,3}(?:[-*+]|\d+[.)])\s+/gm, "\u2022 ").replace(/^[ \t]{0,3}(?:[-*_]\s*){3,}$/gm, "").replace(/(\*\*|__)(.+?)\1/g, "$2").replace(/(^|[^\w*])[*_](?!\s)(.+?)(?<!\s)[*_](?=[^\w*]|$)/g, "$1$2").replace(/`([^`]*)`/g, "$1").replace(/~~(.+?)~~/g, "$1");
  return text.split(/\n{2,}/).map((p) => p.split("\n").map((l) => l.trim()).filter(Boolean).reduce((out, l) => l.startsWith("\u2022 ") || !out ? `${out}${out ? "\n" : ""}${l}` : `${out} ${l}`, "")).filter(Boolean).join("\n\n");
}
function priceWords(p) {
  const sats = `${p.sats.toLocaleString("en-US")} sats`;
  if (p.term === null) return `${sats}, yours to keep`;
  const days = p.term / 86400;
  const span = p.term % 86400 ? `${Math.max(1, Math.round(p.term / 3600))} hours` : days === 1 ? "a day" : days === 7 ? "a week" : days === 30 || days === 31 ? "a month" : days === 365 ? "a year" : `${days} days`;
  return `${sats} for ${span}`;
}
function costWords(d) {
  const c = d.cost;
  if (c.free) return "Free";
  if (!c.known) return "Paid: its price hasn't been read yet";
  const first = c.prices[0];
  return c.prices.length > 1 ? `From ${priceWords(first)}` : priceWords(first);
}
var DETAILS_AUDIENCE = { kids: "Children", general: "Everyone", adult: "Grown-ups only", unrated: "Not rated" };
function detailsFacts(d) {
  const out = [];
  if (d.runsOn.length) out.push(`Plays on: ${d.runsOn.map((r) => ({ desktop: "Desktop", mobile: "Mobile", vr: "VR" })[r]).join(" \xB7 ")}`);
  if (d.inputWords.length) out.push(`Input: ${d.inputWords.join(", ")}`);
  if (d.comfortWords.length) out.push(`Comfort: ${d.comfortWords.join(", ")}`);
  out.push(`For: ${DETAILS_AUDIENCE[d.audience] ?? d.audience}${d.contentWarning ? ` (${d.contentWarning})` : ""}`);
  if (d.together) out.push("Rooms where visitors meet");
  if (d.status && d.status !== "live") out.push(`Status: ${d.status}`);
  return out;
}
function layDetails(v, measure2) {
  const { width: W3, height: H3, pad: P, gap: G } = DETAILS;
  const inner = W3 - 2 * P;
  const d = v.details;
  const boxes = [];
  const text = (id, s, font, x, y2, w, most = Infinity) => {
    let lines = wrapWhole(measure2, s, font, w);
    if (lines.length > most) lines = [...lines.slice(0, most - 1), `${lines[most - 1].replace(/\s+\S*$/, "")} \u2026`];
    const b = { id, x, y: y2, w, h: lines.length * detailsLineH(font), lines };
    boxes.push(b);
    return b;
  };
  const footY = H3 - P - DETAILS.button;
  const foot = [{ id: "enter", x: 0, y: footY, w: 0, h: DETAILS.button, lines: ["Enter"], lead: true }];
  if (!d.cost.free && d.cost.known) foot.push({ id: "buy", x: 0, y: footY, w: 0, h: DETAILS.button, lines: ["Buy"] });
  foot.push({ id: "close", x: 0, y: footY, w: 0, h: DETAILS.button, lines: ["Close"] });
  const bw = (inner - G * (foot.length - 1)) / foot.length;
  foot.forEach((b, i) => Object.assign(b, { x: P + i * (bw + G), w: bw }));
  boxes.push(...foot);
  let y = P;
  const hasLogo = v.logo && !!d.logo;
  if (hasLogo) boxes.push({ id: "logo", x: P, y, w: DETAILS.logo.w, h: DETAILS.logo.h, lines: [] });
  const tx = hasLogo ? P + DETAILS.logo.w + G : P;
  const title = text("title", d.title, detailsFont("title"), tx, y, W3 - P - tx, 2);
  const whose = text("whose", d.whose, detailsFont("label"), tx, title.y + title.h + 2, W3 - P - tx, 2);
  y = Math.max(whose.y + whose.h, hasLogo ? y + DETAILS.logo.h : 0) + G;
  const aboutPages = [];
  if (v.page === "about") {
    const back3 = { id: "back", x: P, y, w: 110, h: 40, lines: ["Back"] };
    boxes.push(back3);
    y += back3.h + G;
    const font = detailsFont("text");
    const room = Math.max(1, Math.floor((footY - G - 40 - G - y) / detailsLineH(font)));
    const lines = wrapWhole(measure2, markdownToText(d.description), font, inner);
    for (let i = 0; i < lines.length; i += room) aboutPages.push(lines.slice(i, i + room));
    const at2 = Math.min(v.aboutPage, Math.max(0, aboutPages.length - 1));
    boxes.push({ id: "about-text", x: P, y, w: inner, h: room * detailsLineH(font), lines: aboutPages[at2] ?? [] });
    if (aboutPages.length > 1) {
      const py = footY - G - 40;
      boxes.push({ id: "page-prev", x: P, y: py, w: 140, h: 40, lines: ["Previous"] });
      boxes.push({ id: "page", x: P + 150, y: py + 10, w: inner - 300, h: 20, lines: [`${at2 + 1} of ${aboutPages.length}`] });
      boxes.push({ id: "page-next", x: W3 - P - 140, y: py, w: 140, h: 40, lines: ["Next"] });
    }
    return { width: W3, height: H3, boxes, aboutPages };
  }
  const n = d.gallery.length;
  if (n) {
    const g = { id: "gallery", x: P, y, w: inner, h: DETAILS.galleryH, lines: [] };
    boxes.push(g);
    const shown2 = d.gallery[Math.min(v.shot, n - 1)];
    if (d.heldBehindPress && !v.revealed) {
      boxes.push({ id: "reveal", x: P + inner / 2 - 130, y: y + DETAILS.galleryH / 2 - 24, w: 260, h: 48, lines: ["Show its pictures"] });
    } else if (shown2.kind === "clip" && v.shots[v.shot] !== "failed" && v.shots[v.shot] !== "refused") {
      boxes.push({ id: "play", x: P + inner / 2 - 90, y: y + DETAILS.galleryH / 2 - 24, w: 180, h: 48, lines: ["Play the clip"] });
    }
    if (n > 1 && (!d.heldBehindPress || v.revealed)) {
      boxes.push({ id: "prev", x: P + 8, y: y + DETAILS.galleryH / 2 - 26, w: 52, h: 52, lines: ["\u2039"] });
      boxes.push({ id: "next", x: P + inner - 60, y: y + DETAILS.galleryH / 2 - 26, w: 52, h: 52, lines: ["\u203A"] });
    }
    y += DETAILS.galleryH + 6;
    const said = d.heldBehindPress && !v.revealed ? `Held back: ${d.contentWarning || "its maker warns about what it shows"}` : `${shown2.alt}${n > 1 ? ` (${v.shot + 1} of ${n})` : ""}`;
    const cap = text("caption", said, detailsFont("label"), P, y, inner, 2);
    y = cap.y + cap.h + G;
  }
  if (d.summary) {
    const s = text("summary", d.summary, detailsFont("text"), P, y, inner, DETAILS.summaryLines);
    y = s.y + s.h + G;
  }
  const cost = text("cost", costWords(d), detailsFont("button"), P, y, inner, 2);
  y = cost.y + cost.h + G / 2;
  for (const f of detailsFacts(d)) {
    if (y + detailsLineH(detailsFont("fact")) > footY - G - 44 - G) break;
    const b = text("fact", f, detailsFont("fact"), P, y, inner, 1);
    y = b.y + b.h + 2;
  }
  if (markdownToText(d.description)) boxes.push({ id: "about", x: P, y: footY - G - 44, w: inner, h: 44, lines: ["About this world"] });
  return { width: W3, height: H3, boxes, aboutPages };
}
var DETAILS_PRESSED = /* @__PURE__ */ new Set(["enter", "buy", "close", "prev", "next", "play", "reveal", "about", "back", "page-prev", "page-next"]);
function detailsAt(L, x, y) {
  for (let i = L.boxes.length - 1; i >= 0; i--) {
    const b = L.boxes[i];
    if (DETAILS_PRESSED.has(b.id) && x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return b.id;
  }
  return null;
}
function drawDetails(g, L, o) {
  const k = DETAILS.scale;
  const A = rgb(o.accent);
  const I = rgb(o.ink);
  const Gl = rgb(o.glass);
  const acc = (a) => `rgba(${A}, ${a})`;
  const ink = (a) => `rgba(${I}, ${a})`;
  const R2 = SHEET_LOOK.row;
  const round2 = (x, y, w, h, r) => {
    g.beginPath();
    g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, r);
  };
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, L.width, L.height);
  round2(0, 0, L.width, L.height, SHEET_LOOK.sheet.corners[0]);
  g.fillStyle = `rgba(${Gl}, 0.96)`;
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = acc(SHEET_LOOK.glass.edge);
  g.stroke();
  g.fillStyle = acc(1);
  g.fillRect(SHEET_LOOK.sheet.corners[0], 0, L.width - 2 * SHEET_LOOK.sheet.corners[0], SHEET_LOOK.sheet.top.line);
  const words = (b, font, color, centre = false) => {
    g.font = font;
    g.fillStyle = color;
    g.textBaseline = "middle";
    g.textAlign = centre ? "center" : "left";
    const lh = detailsLineH(font);
    const x = centre ? b.x + b.w / 2 : b.x;
    const top = centre ? b.y + b.h / 2 - b.lines.length * lh / 2 : b.y;
    b.lines.forEach((l, i) => g.fillText(l, x, top + i * lh + lh / 2));
    g.textAlign = "left";
  };
  const fit = (img, b, cover) => {
    const iw = img.width || 1;
    const ih = img.height || 1;
    const s = cover ? Math.max(b.w / iw, b.h / ih) : Math.min(b.w / iw, b.h / ih);
    const w = iw * s;
    const h = ih * s;
    g.save();
    round2(b.x, b.y, b.w, b.h, R2.corners);
    g.clip();
    g.drawImage(img, b.x + (b.w - w) / 2, b.y + (b.h - h) / 2, w, h);
    g.restore();
  };
  for (const b of L.boxes) {
    switch (b.id) {
      case "title":
        words(b, detailsFont("title"), ink(1));
        break;
      case "whose":
      case "caption":
      case "page":
        words(b, detailsFont("label"), ink(0.66), b.id === "page");
        break;
      case "summary":
      case "about-text":
        words(b, detailsFont("text"), ink(0.9));
        break;
      case "fact":
        words(b, detailsFont("fact"), ink(0.78));
        break;
      case "cost":
        words(b, detailsFont("button"), acc(1));
        break;
      case "logo":
        if (o.logo) fit(o.logo, b, false);
        break;
      case "gallery": {
        round2(b.x, b.y, b.w, b.h, R2.corners);
        g.fillStyle = ink(0.06);
        g.fill();
        const reveal = L.boxes.some((x) => x.id === "reveal");
        if (!reveal && o.shot && o.shotState === "ready") fit(o.shot, b, true);
        else if (!reveal) {
          const said = o.shotState === "failed" ? "This one couldn't be checked, so it isn't shown" : o.shotState === "refused" ? "This one is at an address this page won't fetch" : L.boxes.some((x) => x.id === "play") ? "" : "Loading\u2026";
          if (said) words({ ...b, lines: [said] }, detailsFont("label"), ink(0.6), true);
        }
        round2(b.x, b.y, b.w, b.h, R2.corners);
        g.strokeStyle = acc(R2.edge * 2);
        g.stroke();
        break;
      }
      default: {
        const hot = o.hot === b.id;
        const lead = b.lead === true;
        round2(b.x, b.y, b.w, b.h, R2.corners);
        g.fillStyle = b.id === "prev" || b.id === "next" ? `rgba(${Gl}, ${hot ? 0.9 : 0.7})` : acc(lead ? R2.primaryFill : hot ? R2.hoverFill : R2.fill);
        g.fill();
        g.strokeStyle = acc(hot ? R2.hoverEdge : lead ? R2.primaryEdge : R2.edge * 2);
        g.stroke();
        words(b, b.id === "prev" || b.id === "next" ? `600 ${2.4 * DT_SIZE}px ${DT_FAMILY}` : detailsFont("button"), ink(1), true);
      }
    }
  }
}
var fetchWorldFile = async (file, use) => {
  if (!mayFetchUnasked(file.url)) return { bytes: null, why: "refused" };
  const got = await fetchAtByHash(file.sha256, file.url);
  if (!got.bytes) return { bytes: null, why: "failed" };
  if (file.type === "pano" || file.type === "flat") return { bytes: got.bytes };
  const check = checkWorldFileBytes(file, got.bytes, use);
  return check.ok ? { bytes: got.bytes } : { bytes: null, why: "failed" };
};
var detailsFileOf = (s) => "preview" in s ? { url: s.preview.url, sha256: s.preview.sha256, type: s.kind } : { url: s.media.url, sha256: s.media.sha256, type: s.media.type };
var DETAILS_MIME = { webp: "image/webp", jpeg: "image/jpeg", png: "image/png", mp4: "video/mp4", webm: "video/webm", pano: "image/webp", flat: "image/webp" };
var DETAILS_FRAME = 0.11;
var detailsAhead = (camera) => {
  camera.updateMatrixWorld(true);
  const head2 = new THREE37.Vector3().setFromMatrixPosition(camera.matrixWorld);
  const dir = new THREE37.Vector3(0, 0, -1).transformDirection(camera.matrixWorld);
  dir.y = 0;
  if (dir.lengthSq() < 1e-6) dir.set(0, 0, -1);
  dir.normalize();
  return { head: head2, dir, yaw: THREE37.MathUtils.radToDeg(Math.atan2(-dir.x, -dir.z)) || 0 };
};
function detailsHeadsetPlace(camera) {
  const { head: head2, dir, yaw } = detailsAhead(camera);
  return { position: [head2.x + dir.x * 1.1, head2.y - 0.1, head2.z + dir.z * 1.1], yaw, pitch: 0, width: 0.75 };
}
function detailsFlatPlace(camera, distance = 1) {
  const { head: head2, dir, yaw } = detailsAhead(camera);
  const v = THREE37.MathUtils.degToRad(camera.fov) / 2;
  const h = Math.atan(Math.tan(v) * camera.aspect);
  const wide = 2 * distance * Math.tan(h) * 0.96;
  const tall = 2 * distance * Math.tan(v) * 0.92;
  const width = Math.min(wide, tall / (DETAILS.height / DETAILS.width + DETAILS_FRAME));
  return { position: [head2.x + dir.x * distance, head2.y, head2.z + dir.z * distance], yaw, pitch: 0, width };
}
var detailsDecode = async (bytes, mime) => {
  if (typeof createImageBitmap !== "function") return null;
  try {
    return await createImageBitmap(new Blob([bytes], { type: mime }));
  } catch {
    return null;
  }
};
function createDetailsPanel(o) {
  const fetchFile = o.fetch ?? fetchWorldFile;
  const decode = o.decode ?? detailsDecode;
  const accent = o.accent ?? "#7fd8ff";
  const inkColor = o.ink ?? "#eef6ff";
  const glass = o.glass ?? "#0b1020";
  let current = null;
  const canvas = typeof OffscreenCanvas === "function" ? new OffscreenCanvas(DETAILS.width * DETAILS.scale, DETAILS.height * DETAILS.scale) : typeof document !== "undefined" ? Object.assign(document.createElement("canvas"), { width: DETAILS.width * DETAILS.scale, height: DETAILS.height * DETAILS.scale }) : null;
  const g = canvas?.getContext("2d") ?? null;
  const measure2 = o.measure ?? ((t, f) => g ? (g.font = f, g.measureText(t).width) : t.length * Number.parseFloat(f.split(" ")[1]) * 0.55);
  const texture = new THREE37.CanvasTexture(canvas);
  texture.colorSpace = THREE37.SRGBColorSpace;
  function open(details, on2) {
    current?.close();
    let d = details;
    let closed = false;
    const view = { details: d, page: "main", shot: 0, shots: d.gallery.map(() => "loading"), revealed: false, aboutPage: 0, logo: false };
    const shots = view.shots;
    const decoded = /* @__PURE__ */ new Map();
    const clips = /* @__PURE__ */ new Map();
    let logo = null;
    let layout = layDetails(view, measure2);
    let hot = null;
    const draw2 = () => {
      if (closed) return;
      layout = layDetails(view, measure2);
      if (g) drawDetails(g, layout, { accent, ink: inkColor, glass, hot, shot: decoded.get(view.shot) ?? null, shotState: shots[view.shot], logo });
      texture.needsUpdate = true;
    };
    const loading = /* @__PURE__ */ new Set();
    const load = (i) => {
      const s = d.gallery[i];
      if (!s || loading.has(i) || d.heldBehindPress && !view.revealed) return;
      loading.add(i);
      const file = detailsFileOf(s);
      void fetchFile(file, "media").then(async (got) => {
        if (closed) return;
        if (!got.bytes) shots[i] = got.why;
        else if (s.kind === "clip") {
          clips.set(i, URL.createObjectURL(new Blob([got.bytes], { type: DETAILS_MIME[file.type] ?? "video/mp4" })));
          shots[i] = "ready";
        } else {
          const img = await decode(got.bytes, DETAILS_MIME[file.type] ?? "image/webp");
          if (closed) return;
          if (img) decoded.set(i, img);
          shots[i] = img ? "ready" : "failed";
        }
        draw2();
      });
    };
    const showShot = (i) => {
      const n = d.gallery.length;
      if (!n) return;
      view.shot = (i % n + n) % n;
      load(view.shot);
      load((view.shot + 1) % n);
      draw2();
    };
    const panel = o.panels.open(
      {
        kind: "custom",
        title: "World details",
        texture,
        aspect: DETAILS.width / DETAILS.height,
        onPress(x, y) {
          const t = detailsAt(layout, x * DETAILS.width, y * DETAILS.height);
          if (t && !((t === "enter" || t === "buy") && takingMouse())) handle.press(t);
        },
        // Leaving for the world, buying it and showing what its maker warns of are pressed on themselves, never by a near miss.
        buttons: () => layout.boxes.filter((b) => DETAILS_PRESSED.has(b.id)).map((b) => ({ id: b.id, x: b.x / DETAILS.width, y: b.y / DETAILS.height, w: b.w / DETAILS.width, h: b.h / DETAILS.height, careful: b.id === "enter" || b.id === "buy" || b.id === "reveal" })),
        onClose() {
          if (closed) return;
          closed = true;
          for (const u of clips.values()) URL.revokeObjectURL(u);
          if (current === handle) current = null;
          on2.onClose?.();
        }
      },
      { keep: false, ...o.camera ? { place: o.flat?.() ?? true ? detailsFlatPlace(o.camera) : detailsHeadsetPlace(o.camera) } : {} }
    );
    const handle = {
      panel,
      view: () => ({ layout, view }),
      update(next) {
        d = next;
        view.details = next;
        draw2();
      },
      press(t) {
        if (closed) return;
        switch (t) {
          case "enter":
            on2.onEnter(d);
            return;
          case "buy":
            if (!d.cost.free && d.cost.known && d.cost.prices[0]) on2.onBuy?.(d.cost.prices[0], d);
            return;
          case "close":
            handle.close();
            return;
          case "prev":
            return showShot(view.shot - 1);
          case "next":
            return showShot(view.shot + 1);
          case "reveal":
            view.revealed = true;
            return showShot(view.shot);
          case "play": {
            const url = clips.get(view.shot);
            const s = d.gallery[view.shot];
            if (url && s?.kind === "clip") o.panels.open({ kind: "video", title: s.alt || `${d.title}: a clip`, src: url }, { keep: false });
            return;
          }
          case "about":
            view.page = "about";
            view.aboutPage = 0;
            return draw2();
          case "back":
            view.page = "main";
            return draw2();
          case "page-prev":
            view.aboutPage = Math.max(0, view.aboutPage - 1);
            return draw2();
          case "page-next":
            view.aboutPage = Math.min(layout.aboutPages.length - 1, view.aboutPage + 1);
            return draw2();
        }
      },
      close() {
        if (!closed) panel.close();
      }
    };
    current = handle;
    if (d.logo && d.logo.type !== "glb") {
      void fetchFile(d.logo, "logo").then(async (got) => {
        if (closed || !got.bytes) return;
        logo = await decode(got.bytes, DETAILS_MIME[d.logo.type] ?? "image/png");
        view.logo = !!logo;
        draw2();
      });
    }
    showShot(0);
    return handle;
  }
  return {
    open,
    get current() {
      return current;
    }
  };
}

// packages/sdk/src/camera.ts
import * as THREE38 from "three";
import { docentScreens as docentScreens3 } from "@nswp/core";
function draw(renderer, scene, camera, opts) {
  const width = Math.round(opts.width ?? 1920);
  const height = Math.round(opts.height ?? 1080);
  const hidden = (opts.hide ?? []).filter((o) => o.visible);
  const xrWasEnabled = renderer.xr.enabled;
  const previousTarget = renderer.getRenderTarget();
  const target = new THREE38.WebGLRenderTarget(width, height, { samples: 4 });
  target.texture.colorSpace = THREE38.SRGBColorSpace;
  const eye2 = new THREE38.PerspectiveCamera(camera.fov, width / height, camera.near, camera.far);
  camera.updateWorldMatrix(true, false);
  camera.matrixWorld.decompose(eye2.position, eye2.quaternion, eye2.scale);
  eye2.updateMatrixWorld(true);
  const pixels = new Uint8Array(width * height * 4);
  try {
    for (const o of hidden) o.visible = false;
    renderer.xr.enabled = false;
    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(scene, eye2);
    renderer.readRenderTargetPixels(target, 0, 0, width, height, pixels);
  } finally {
    for (const o of hidden) o.visible = true;
    renderer.xr.enabled = xrWasEnabled;
    renderer.setRenderTarget(previousTarget);
    target.dispose();
  }
  return { pixels, width, height };
}
async function toJpeg(drawn5, quality = 0.92) {
  const { pixels, width, height } = drawn5;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d");
  const image = g.createImageData(width, height);
  for (let y = 0; y < height; y++) image.data.set(pixels.subarray((height - 1 - y) * width * 4, (height - y) * width * 4), y * width * 4);
  g.putImageData(image, 0, 0);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", quality));
  if (!blob) throw new Error("nswp-sdk: this browser couldn't encode the picture");
  return blob;
}
async function takePicture(renderer, scene, camera, opts = {}) {
  return toJpeg(draw(renderer, scene, camera, opts), opts.quality);
}
async function takeSelfie(renderer, scene, head2, look2, opts = {}) {
  head2.updateWorldMatrix(true, false);
  const at2 = new THREE38.Vector3();
  const facing2 = new THREE38.Quaternion();
  head2.matrixWorld.decompose(at2, facing2, new THREE38.Vector3());
  const ahead = new THREE38.Vector3(0, 0, -1).applyQuaternion(facing2).setY(0);
  if (ahead.lengthSq() < 1e-6) ahead.set(0, 0, -1);
  ahead.normalize();
  const docent = await docentFile() ? createDocent(look2) : null;
  let figure = null;
  if (docent) {
    docent.head.position.copy(at2);
    docent.head.quaternion.setFromEuler(new THREE38.Euler(0, Math.atan2(-ahead.x, -ahead.z), 0, "YXZ"));
    const me = opts.docent ?? {};
    const hat = me.hat?.() ?? null;
    if (hat) docent.wear(hat, { still: () => true });
    if (me.size) docent.setSize(me.size);
    for (let i = 0; i < 3; i++) docent.step(1 / 60, 0);
    const chosen = typeof look2 === "string" ? { eye: "picture", chest: "banner" } : look2;
    const { eye: eye3, chest } = docentScreens3(chosen, { picture: me.picture, banner: me.banner, face: me.face }, Date.now());
    const [face, banner, chestPicture] = await Promise.all([
      eye3.shows === "picture" && me.picture ? loadPictureDots(me.picture, 24, 24) : null,
      chest.shows === "banner" && me.banner ? loadPictureDots(me.banner, 36, 24) : null,
      chest.shows === "picture" && me.picture ? loadPictureDots(me.picture, 36, 24) : null
    ]);
    docent.setFace(eye3.shows === "emoji" ? emojiDots(eye3.emoji) : face);
    docent.setChest(chest.shows === "emoji" ? emojiDots(chest.emoji, CHEST_DOTS) : banner ?? chestPicture);
    figure = docent;
  }
  if (figure) scene.add(figure.group);
  const eye2 = new THREE38.PerspectiveCamera(58, 1, 0.05, head2.far);
  eye2.position.copy(at2).addScaledVector(ahead, opts.reach ?? 1.7);
  eye2.position.y = at2.y + 0.08;
  eye2.lookAt(at2.x, at2.y - 0.22, at2.z);
  let drawn5;
  try {
    drawn5 = draw(renderer, scene, eye2, { width: 1600, height: 1200, ...opts });
  } finally {
    if (figure) {
      scene.remove(figure.group);
      figure.dispose();
    }
  }
  return toJpeg(drawn5, opts.quality);
}
function canRecord() {
  return typeof MediaRecorder !== "undefined" && typeof HTMLCanvasElement !== "undefined" && "captureStream" in HTMLCanvasElement.prototype;
}
function recordClip(canvas, opts = {}) {
  if (!canRecord()) throw new Error("nswp-sdk: this browser can't record its canvas");
  const type = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm", "video/mp4"].find((t) => MediaRecorder.isTypeSupported(t)) ?? "";
  const stream = canvas.captureStream(opts.fps ?? 30);
  const recorder = new MediaRecorder(stream, { ...type ? { mimeType: type } : {}, videoBitsPerSecond: 6e6 });
  const parts = [];
  const started = performance.now();
  recorder.ondataavailable = (e) => {
    if (e.data.size) parts.push(e.data);
  };
  const done = new Promise((resolve) => {
    recorder.onstop = () => {
      for (const track of stream.getTracks()) track.stop();
      resolve(new Blob(parts, { type: recorder.mimeType || type || "video/webm" }));
    };
  });
  recorder.start(500);
  const limit = setTimeout(() => recorder.state !== "inactive" && recorder.stop(), (opts.maxSeconds ?? 30) * 1e3);
  return {
    done,
    seconds: () => (performance.now() - started) / 1e3,
    stop() {
      clearTimeout(limit);
      if (recorder.state !== "inactive") recorder.stop();
      return done;
    }
  };
}
var stamp = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[T:]/g, "-");
var slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "world";
function addCameraControls(controls, d) {
  const name = slug(d.name ?? "world");
  const presenting = () => d.renderer.xr.isPresenting;
  const kept2 = [];
  let clip = null;
  const plain = `plain-${Math.random().toString(36).slice(2, 12)}`;
  let last = "Pictures and clips are saved to this device. Nothing is sent anywhere.";
  const tell = (text) => {
    last = text;
    controls.say(text);
  };
  let latest = null;
  const keep = (capture) => {
    latest = capture;
    d.onCapture?.(capture);
    if (presenting()) {
      kept2.push(capture);
      if (keepsElsewhere()) tell(`Kept. Save ${kept2.length === 1 ? "it" : `all ${kept2.length}`} to your BitLogin files from the Camera menu.`);
      else tell(`Kept. Save ${kept2.length === 1 ? "it" : `all ${kept2.length}`} from the Camera menu when you leave VR.`);
    } else if (savesWait()) {
      kept2.push(capture);
      tell(`Kept. Save ${kept2.length === 1 ? "it" : `all ${kept2.length}`} from the Camera menu.`);
    } else if (!saveFile(capture.blob, capture.name)) {
      tell(capture.kind === "clip" ? "Clip saved to this device." : "Picture saved to this device.");
    }
  };
  const shoot = async (kind) => {
    if (making()) await sent();
    try {
      const hide = d.hide?.() ?? [];
      const blob = kind === "selfie" ? await takeSelfie(d.renderer, d.scene, d.camera, d.look?.() ?? plain, { hide, docent: d.docent?.() ?? null }) : await takePicture(d.renderer, d.scene, d.camera, { hide });
      keep({ kind, blob, name: `${name}-${kind === "selfie" ? "selfie-" : ""}${stamp()}.jpg` });
    } catch {
      tell("That picture couldn't be taken on this device.");
    }
  };
  const finish = (blob) => {
    clip = null;
    d.recording?.(false);
    keep({ kind: "clip", blob, name: `${name}-clip-${stamp()}.${blob.type.includes("mp4") ? "mp4" : "webm"}` });
  };
  controls.addSection({ id: "camera", label: "Camera", icon: "camera", note: () => clip ? `Recording: ${Math.floor(clip.seconds())} s. Others in the room can see that you are.` : last });
  controls.add(
    // Each of these may end in something to save, so each is a row that saves: where a client above has the menu,
    // its press there is what the picture or the clip answers.
    { id: "camera-picture", section: "camera", icon: "camera", kind: "save", label: "Take a picture", short: "Picture", act: () => shoot("picture") },
    { id: "camera-selfie", section: "camera", icon: "selfie", kind: "save", label: "Take a selfie", short: "Selfie", act: () => shoot("selfie") },
    {
      id: "camera-clip",
      section: "camera",
      icon: "record",
      kind: "save",
      label: () => clip ? "Stop recording" : "Record a clip",
      short: () => clip ? "Stop" : "Clip",
      on: () => !!clip,
      tone: "warn",
      // The page's canvas isn't what a headset is shown, so there is nothing to record there.
      hidden: () => !canRecord() || presenting() && !clip,
      act: async () => {
        if (clip) {
          making();
          return void clip.stop();
        }
        try {
          clip = recordClip(d.renderer.domElement, { maxSeconds: d.maxSeconds ?? 30 });
          d.recording?.(true);
          tell(`Recording, picture only, for up to ${d.maxSeconds ?? 30} seconds. Others in the room can see that you are.`);
          void clip.done.then(finish);
        } catch {
          clip = null;
          tell("This device can't record a clip.");
        }
      }
    },
    {
      id: "camera-save",
      section: "camera",
      icon: "save",
      kind: "save",
      label: () => presenting() && keepsElsewhere() ? kept2.length === 1 ? "Save 1 picture to your BitLogin files" : `Save ${kept2.length} pictures to your BitLogin files` : kept2.length === 1 ? "Save 1 picture" : `Save ${kept2.length} pictures`,
      short: "Save",
      tone: "primary",
      hidden: () => kept2.length === 0 || presenting() && !keepsElsewhere(),
      act: async () => {
        if (presenting()) {
          const c = kept2[0];
          if (!c) return;
          if (await keepElsewhere(c.blob, c.name)) {
            kept2.splice(kept2.indexOf(c), 1);
            tell(kept2.length ? `Saved to your BitLogin files. ${kept2.length} more: press again.` : "Saved to your BitLogin files.");
          }
          return;
        }
        let here = 0;
        while (kept2.length && !savesWait()) {
          const c = kept2.shift();
          if (!saveFile(c.blob, c.name)) here++;
        }
        if (kept2.length) tell(`${kept2.length} more to save. Press again.`);
        else if (here) tell("Saved to this device.");
      }
    }
  );
  return {
    waiting: () => [...kept2],
    last: () => latest,
    get recording() {
      return !!clip;
    }
  };
}

// packages/sdk/src/talk.ts
import * as THREE39 from "three";

// packages/sdk/src/dialogue.ts
var emptyStory = () => ({
  flags: {},
  attitude: {},
  saw: [],
  visited: [],
  chosen: [],
  quest: {}
});
var STOP = /* @__PURE__ */ new Set([
  "a",
  "an",
  "the",
  "i",
  "you",
  "me",
  "my",
  "to",
  "of",
  "is",
  "it",
  "do",
  "please",
  "and",
  "can",
  "could",
  "would",
  "what",
  "s"
]);
var tokens = (s) => s.toLowerCase().replace(/[^a-z0-9' ]+/g, " ").split(/\s+/).map((w) => w.replace(/'s?$/, "")).filter((w) => w && !STOP.has(w));
function matchOption(said, options) {
  const mine = new Set(tokens(said));
  if (!mine.size) return null;
  const scored = options.map((o, i) => {
    const theirs = tokens(o);
    const shared2 = theirs.filter((w) => mine.has(w)).length;
    return {
      i,
      score: theirs.length ? shared2 / Math.sqrt(theirs.length * mine.size) : 0
    };
  });
  scored.sort((a, b) => b.score - a.score);
  const [best, next] = scored;
  if (!best || best.score < 0.34) return null;
  if (next && best.score - next.score < 0.1) return null;
  return best.i;
}
var meets = (have, want = "claimed") => have !== null && (want === "claimed" || have === "granted");
var DialogueRunner = class {
  constructor(conversation, host) {
    this.conversation = conversation;
    this.host = host;
    this.story = host.store.load(host.world, host.visitor) ?? emptyStory();
    this.shared = host.store.loadShared(host.world);
  }
  conversation;
  host;
  story;
  shared;
  point = null;
  shown = [];
  /** Where it is, or null when not talking. */
  get at() {
    return this.point;
  }
  /** How the character feels about the visitor. */
  get attitude() {
    return this.story.attitude[this.conversation.id] ?? this.conversation.attitude ?? 0;
  }
  /** The visitor's quest log, open lines first. */
  get quest() {
    return Object.entries(this.story.quest).map(([id, q]) => ({ id, ...q })).sort((a, b) => Number(a.done) - Number(b.done));
  }
  /** A copy of the visitor's story here. */
  get saved() {
    return structuredClone(this.story);
  }
  /** The world saw the visitor do something ("served:tea"). */
  note(event) {
    this.reload();
    if (!this.story.saw.includes(event)) {
      this.story.saw.push(event);
      this.keep();
    }
  }
  /** Opens the conversation at its start. */
  open() {
    this.reload();
    return this.go(this.conversation.start);
  }
  /** The visitor picks an option shown; null when the conversation ends. */
  choose(index) {
    const op = this.shown[index];
    if (!op || this.point === null)
      return this.point === null ? null : this.view();
    if (op.once)
      this.story.chosen.push(
        `${this.conversation.id}/${this.point}/${this.indexOf(op)}`
      );
    this.apply(op.do ?? []);
    if (op.to === "end") {
      this.point = null;
      this.shown = [];
      this.keep();
      return null;
    }
    return this.go(op.to);
  }
  /** The visitor's own words, matched to an option shown; else the unmatched line, and nothing changes. */
  answer(words) {
    if (this.point === null) return null;
    const i = matchOption(
      words,
      this.shown.map((o) => o.say)
    );
    if (i === null) {
      this.host.say(this.conversation.unmatched ?? "Sorry, what was that?");
      return this.view();
    }
    return this.choose(i);
  }
  /**
   * The visitor's own words, at any tier (D148): the free matcher first;
   * where it cannot place them and there is a voice, the voice is asked
   * which shown option they meant, by its number; meaning none, a reply in
   * character that changes nothing. With no voice, as `answer`.
   */
  async answerFreely(words) {
    if (this.point === null) return null;
    this.heard = words;
    const shown2 = this.shown.map((o) => o.say);
    const free = matchOption(words, shown2);
    if (free !== null) return this.choose(free);
    const v = this.host.voice;
    if (!v) return this.answer(words);
    const at2 = this.point;
    const picked = await this.timed(v.match({ said: words, options: shown2 }));
    if (this.point !== at2) return this.point === null ? null : this.view();
    if (picked !== null && picked >= 0 && picked < this.shown.length)
      return this.choose(picked);
    const reply = await this.timed(
      v.chat({
        said: words,
        attitude: this.attitude,
        lastLine: this.lineAt(at2).text
      })
    );
    this.host.say(
      reply ?? this.conversation.unmatched ?? "Sorry, what was that?"
    );
    return this.point === null ? null : this.view();
  }
  /** The visitor walks off: the conversation ends where it is. */
  leave() {
    this.point = null;
    this.shown = [];
  }
  go(point) {
    const n = this.conversation.nodes[point];
    this.point = point;
    const key = `${this.conversation.id}/${point}`;
    if (!this.story.visited.includes(key)) this.story.visited.push(key);
    this.apply(n.do ?? []);
    const says = this.lineAt(point);
    this.speak(says.text, says.key);
    this.shown = (n.options ?? []).filter(
      (o) => this.all(o.when) && !(o.once && this.story.chosen.includes(`${key}/${this.indexOf(o)}`))
    );
    this.keep();
    const ended2 = !(n.options ?? []).length;
    if (ended2) this.point = null;
    if (this.host.expect) {
      const next = [...new Set(this.shown.map((o) => o.to).filter((to) => to !== "end" && this.conversation.nodes[to]))];
      if (next.length)
        this.host.expect(
          next.map((to) => {
            const l = this.lineAt(to);
            return this.host.baked?.[l.key] ?? l.text;
          })
        );
    }
    return {
      point,
      // What is said: the baked line where the world ships one.
      says: this.host.baked?.[says.key] ?? says.text,
      options: this.shown.map((o, index) => ({ index, say: o.say })),
      ...ended2 ? { ended: true } : {}
    };
  }
  view() {
    return {
      point: this.point,
      says: (() => {
        const l = this.lineAt(this.point);
        return this.host.baked?.[l.key] ?? l.text;
      })(),
      options: this.shown.map((o, index) => ({ index, say: o.say }))
    };
  }
  /** The line said at a point: its text, and its key for a baked line. */
  lineAt(point) {
    const n = this.conversation.nodes[point];
    if (typeof n.says === "string") return { text: n.says, key: `${point}/0` };
    const i = n.says.findIndex((s) => this.all(s.when));
    const k = i >= 0 ? i : n.says.length - 1;
    return { text: n.says[k].text, key: `${point}/${k}` };
  }
  /** The visitor's last own words, for the voice to hear. */
  heard;
  /** Says a line: baked if shipped; else by the voice, as written if it is slow or refuses. */
  speak(authored, key) {
    const baked = this.host.baked?.[key];
    if (baked) return this.host.say(baked);
    const v = this.host.voice;
    if (!v) return this.host.say(authored);
    const heard = this.heard;
    this.heard = void 0;
    void this.timed(
      v.line({
        authored,
        attitude: this.attitude,
        ...heard ? { heard } : {}
      })
    ).then((line) => this.host.say(line ?? authored));
  }
  /** A voice's answer, or null if it fails or takes longer than it may. */
  timed(p) {
    return new Promise((done) => {
      const t = setTimeout(() => done(null), this.host.voiceMs ?? 2500);
      p.then(
        (v) => {
          clearTimeout(t);
          done(v);
        },
        () => {
          clearTimeout(t);
          done(null);
        }
      );
    });
  }
  indexOf(o) {
    return (this.conversation.nodes[this.point].options ?? []).indexOf(o);
  }
  all(conds) {
    return (conds ?? []).every((c) => this.holds(c));
  }
  holds(c) {
    if ("flag" in c)
      return (this.story.flags[c.flag] ?? this.shared[c.flag] ?? false) === (c.is ?? true);
    if ("attitude" in c)
      return (c.attitude.atLeast === void 0 || this.attitude >= c.attitude.atLeast) && (c.attitude.atMost === void 0 || this.attitude <= c.attitude.atMost);
    if ("state" in c)
      return this.host.state?.(c.state.thing, c.state.key) === c.state.is;
    if ("saw" in c) return this.story.saw.includes(c.saw);
    if ("carries" in c)
      return meets(this.host.carries?.(c.carries) ?? null, c.grade);
    if ("achievement" in c)
      return (this.conversation.takesFrom ?? []).includes(c.from) && meets(this.host.achievement?.(c.achievement, c.from) ?? null, c.grade);
    const v = c.visited.includes("/") ? c.visited : `${this.conversation.id}/${c.visited}`;
    return this.story.visited.includes(v);
  }
  apply(effects) {
    for (const e of effects) {
      if ("set" in e) {
        if (e.shared) {
          this.shared[e.set] = e.to ?? true;
          this.host.store.saveShared(this.host.world, this.shared);
        } else this.story.flags[e.set] = e.to ?? true;
      } else if ("attitude" in e) {
        this.story.attitude[this.conversation.id] = Math.max(
          -10,
          Math.min(10, this.attitude + e.attitude)
        );
      } else if ("quest" in e) {
        this.story.quest[e.quest] = {
          line: e.line,
          done: !!e.done,
          from: this.conversation.speaker
        };
      } else if ("order" in e) this.host.order?.(e.order);
      else if ("play" in e) this.host.play?.(e.play);
    }
  }
  /** Another character's conversation may have changed the visitor's story since: start from the save. */
  reload() {
    if (this.point !== null) return;
    this.story = this.host.store.load(this.host.world, this.host.visitor) ?? this.story;
    this.shared = this.host.store.loadShared(this.host.world);
  }
  keep() {
    this.host.store.save(this.host.world, this.host.visitor, this.story);
    this.host.changed?.(this.saved);
  }
};

// packages/sdk/src/talk.ts
var WALK_AWAY = 4.5;
var OPENING_MS = 400;
var CLICK_AFTER_MS = 600;
var ENDED_STAYS_S = 3;
function lineSeconds(text) {
  const n = text.replace(/\s+/g, " ").trim().length;
  return Math.min(6, Math.max(0.8, n / 15));
}
var TALK_PANEL = { wide: 0.62, far: 1.05, phoneFar: 0.78, below: 0.14, beside: 0.46, underFace: 0.06 };
var TALK_HINT = {
  intense: "\u2191 \u2193 or the wheel to choose, then click or F to say it",
  casual: "Click a line, or \u2191 \u2193 and F. Esc leaves",
  touch: "Tap a line",
  headset: "Point at a line and pull the trigger"
};
var BYE = /^(good)?bye\b|^farewell|^see you/i;
function talkLines(turn3) {
  const own2 = turn3 && !turn3.ended ? turn3.options.map((x) => x.say) : [];
  const lines = own2.some((l) => BYE.test(l)) ? own2 : [...own2, "Goodbye."];
  return { lines, own: own2.length };
}
function talkHeardFrom(camera, who) {
  const ear = camera.getWorldPosition(new THREE39.Vector3());
  const to = who.getWorldPosition(new THREE39.Vector3()).sub(ear);
  to.y = 0;
  if (to.lengthSq() < 0.09) return { pan: 0, gain: 1 };
  const right = new THREE39.Vector3(1, 0, 0).applyQuaternion(camera.getWorldQuaternion(new THREE39.Quaternion()));
  right.y = 0;
  if (right.lengthSq() < 1e-6) return { pan: 0, gain: 1 };
  const pan = right.normalize().dot(to.normalize());
  return { pan: Math.round(Math.max(-1, Math.min(1, pan)) * 1e3) / 1e3, gain: 1 };
}
var PX2 = 2;
var W2 = SHEET_LOOK.sheet.narrow;
var PAD2 = 16;
var ROW = SHEET_LOOK.row.height;
var GAP2 = SHEET_LOOK.rows.gap;
var ORDER = 25;
var replyPress = null;
function alpha(css2, a) {
  const c = new THREE39.Color(css2);
  return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`;
}
function wrap(g, text, most, max) {
  const out = [];
  let line = "";
  for (const word of text.split(/\s+/).filter(Boolean)) {
    const next = line ? `${line} ${word}` : word;
    if (g.measureText(next).width <= most || !line) line = next;
    else {
      out.push(line);
      line = word;
    }
  }
  if (line) out.push(line);
  if (out.length > max) {
    out.length = max;
    out[max - 1] = `${out[max - 1].replace(/\s*\S*$/, "")}\u2026`;
  }
  return out;
}
function addTalk(controls, o) {
  const panel = new THREE39.Group();
  panel.name = "nswp-talk";
  panel.visible = false;
  o.parent.add(panel);
  const unread = kitBoard(panel);
  const material = new THREE39.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false });
  const sheet = new THREE39.Mesh(new THREE39.PlaneGeometry(1, 1), material);
  sheet.renderOrder = ORDER;
  panel.add(sheet);
  const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
  const g = canvas?.getContext("2d") ?? null;
  let texture = null;
  let rows = [];
  const hit = new THREE39.MeshBasicMaterial({ visible: false });
  let runner = null;
  let store = null;
  let voice = null;
  if (o.voice)
    void Promise.resolve(o.voice).then(
      (v) => void (voice = v),
      () => void 0
    );
  void Promise.resolve(o.host.store).then(
    (s) => void (store = s),
    () => void 0
  );
  let turn3 = null;
  let said = "";
  let marked = 0;
  let aimed = null;
  let board = null;
  let open = false;
  let openedAt = -Infinity;
  let repliesAt = -Infinity;
  let endsIn = 0;
  let menuUp = false;
  let lineMeans = null;
  const placedFrom = new THREE39.Vector3(Infinity, 0, 0);
  const eyes = new THREE39.Vector3();
  const there = new THREE39.Vector3();
  const now = () => typeof performance !== "undefined" ? performance.now() : Date.now();
  const way2 = () => o.presenting() ? "headset" : controls.moving();
  const shown2 = (line) => o.show ? o.show(line) : line;
  const lineOf = (hit2) => hit2?.startsWith("line:") ? Number(hit2.slice(5)) : -1;
  const runnerOf = () => {
    if (runner || !store) return runner;
    const s = store;
    runner = new DialogueRunner(o.conversation, {
      ...o.host,
      store: s,
      say: (text) => {
        said = text;
        draw2();
        o.face?.speaking(lineSeconds(shown2(text)));
        o.host.say?.(text);
        if (voice) {
          voice.hush?.();
          void voice.say(o.name, text, talkHeardFrom(o.camera, o.who)).catch(() => false);
        }
      },
      // What they may say next, made while the visitor chooses.
      expect: (lines) => {
        o.host.expect?.(lines);
        voice?.expect?.(o.name, lines);
      }
    });
    return runner;
  };
  const draw2 = () => {
    if (!open) return;
    const t = controls.theme;
    const { lines } = talkLines(turn3);
    const hint = TALK_HINT[way2()];
    const lit = o.presenting() ? lineOf(aimed) : marked;
    const textW = W2 - PAD2 * 2;
    let theirs = [];
    const font = (size, weight = 400) => `${weight} ${size}px ${SHEET_LOOK.text.family}`;
    if (g) {
      g.font = font(17);
      theirs = wrap(g, shown2(said || turn3?.says || "\u2026"), textW, 5);
    } else theirs = [shown2(said || turn3?.says || "\u2026")];
    const top = PAD2 + 18 + 8;
    const lineH = 23;
    const rowsTop = top + theirs.length * lineH + 12;
    const height = Math.ceil(rowsTop + lines.length * (ROW + GAP2) + 8 + 18 + PAD2);
    if (g && canvas) {
      canvas.width = W2 * PX2;
      canvas.height = height * PX2;
      g.setTransform(PX2, 0, 0, PX2, 0, 0);
      g.clearRect(0, 0, W2, height);
      const box2 = (x, y, w, h, r) => {
        g.beginPath();
        g.roundRect(x, y, w, h, r);
      };
      box2(0.5, 0.5, W2 - 1, height - 1, SHEET_LOOK.sheet.corners[0]);
      g.fillStyle = alpha(t.glass, 0.88);
      g.fill();
      g.strokeStyle = alpha(t.ink, SHEET_LOOK.glass.edge);
      g.lineWidth = 1;
      g.stroke();
      g.fillStyle = t.accent;
      g.fillRect(SHEET_LOOK.sheet.corners[0], 0, W2 - SHEET_LOOK.sheet.corners[0] * 2, SHEET_LOOK.sheet.top.line);
      g.textBaseline = "middle";
      g.font = font(12, 700);
      g.fillStyle = t.accent;
      g.fillText(o.name.toUpperCase().slice(0, 40), PAD2, PAD2 + 9);
      g.font = font(17);
      g.fillStyle = t.ink;
      theirs.forEach((l, i) => g.fillText(l, PAD2, top + i * lineH + lineH / 2));
      g.font = font(15);
      lines.forEach((l, i) => {
        const y = rowsTop + i * (ROW + GAP2);
        const on2 = i === lit;
        box2(PAD2, y, textW, ROW, SHEET_LOOK.row.corners);
        g.fillStyle = on2 ? alpha(t.accent, SHEET_LOOK.row.primaryFill) : alpha(t.ink, SHEET_LOOK.row.fill);
        g.fill();
        g.strokeStyle = on2 ? alpha(t.accent, SHEET_LOOK.row.primaryEdge) : alpha(t.ink, SHEET_LOOK.row.edge);
        g.stroke();
        g.fillStyle = t.accent;
        if (on2) g.fillText("\u25B8", PAD2 + 10, y + ROW / 2);
        g.fillStyle = t.ink;
        const words = wrap(g, l, textW - 40, 1)[0] ?? "";
        g.fillText(words, PAD2 + 28, y + ROW / 2);
      });
      g.font = font(12);
      g.fillStyle = alpha(t.ink, 0.6);
      g.fillText(hint, PAD2, height - PAD2 - 9);
      if (!texture || texture.image !== canvas || texture.userData.h !== canvas.height) {
        texture?.dispose();
        texture = new THREE39.CanvasTexture(canvas);
        texture.colorSpace = THREE39.SRGBColorSpace;
        texture.userData = { h: canvas.height };
        material.map = texture;
        material.needsUpdate = true;
      } else texture.needsUpdate = true;
    }
    const perPx = TALK_PANEL.wide / W2;
    const grew = Math.abs(sheet.scale.y - height * perPx) > 1e-4;
    sheet.scale.set(TALK_PANEL.wide, height * perPx, 1);
    if (grew && open) place(true);
    board = { surface: sheet, width: W2, height, menu: true, boxes: lines.map((_, i) => ({ id: `line:${i}`, x: PAD2, y: rowsTop + i * (ROW + GAP2), w: textW, h: ROW, careful: true })) };
    view = { open, name: o.name, says: shown2(said || turn3?.says || ""), lines, marked, lit: lit >= 0 && lit < lines.length ? lit : null, hint, way: way2() };
    const key = `${height}
${lines.join("\n")}`;
    if (key === rowsKey) return;
    rowsKey = key;
    for (const r of rows) r.removeFromParent(), r.geometry.dispose();
    rows = lines.map((_, i) => {
      const mesh = new THREE39.Mesh(new THREE39.PlaneGeometry(textW * perPx, ROW * perPx), hit);
      mesh.name = `nswp-talk-line-${i}`;
      const y = rowsTop + i * (ROW + GAP2) + ROW / 2;
      mesh.position.set(0, (height / 2 - y) * perPx, 2e-3);
      panel.add(mesh);
      return mesh;
    });
    sayLines();
  };
  let rowsKey = "";
  let view = { open: false, name: o.name, says: "", lines: [], marked: 0, lit: null, hint: "", way: "casual" };
  const sayLines = () => {
    lineMeans?.done();
    lineMeans = controls.means([{ meaning: "interact", says: "Say this", things: rows }]);
    lineMeans.on("interact", (v, thing) => {
      const i = rows.indexOf(thing);
      if (v === true && i >= 0) pressLine(i);
    });
  };
  const mark = (i) => {
    const n = talkLines(turn3).lines.length;
    marked = (i % n + n) % n;
    draw2();
  };
  const sayLine = (i) => {
    const r = runner;
    if (!open || !r) return;
    if (i >= talkLines(turn3).own) return close();
    said = "";
    turn3 = r.choose(turn3.options[i].index);
    repliesAt = now();
    marked = 0;
    if (byMouse()) aimed = null;
    if (!turn3) return close();
    if (turn3.ended) endsIn = ENDED_STAYS_S;
    draw2();
  };
  const pressLine = (i) => {
    if (now() - openedAt < OPENING_MS) return;
    aimed = null;
    sayLine(i);
  };
  const typing = (e) => e.composedPath().some((n) => {
    const el = n;
    return el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable === true;
  });
  const onKey = (e) => {
    if (!open || o.presenting() || menuUp || e.ctrlKey || e.metaKey || e.altKey || typing(e)) return;
    const w = controls.moving();
    if (e.code === "Escape") {
      if (w === "intense") return;
      e.stopPropagation();
      e.preventDefault();
      return close();
    }
    if (!["ArrowUp", "ArrowDown", "KeyF", "Enter", "NumpadEnter"].includes(e.code)) return;
    e.stopPropagation();
    e.preventDefault();
    if (e.repeat) return;
    if (e.code === "ArrowUp") mark(marked - 1);
    else if (e.code === "ArrowDown") mark(marked + 1);
    else sayLine(marked);
  };
  let wheelAt = -Infinity;
  const onWheel = (e) => {
    if (!open || o.presenting() || menuUp) return;
    if (e.composedPath().some((n) => n.tagName === "NSWP-HUD")) return;
    e.stopPropagation();
    const t = now();
    if (Math.abs(e.deltaY) < 4 || t - wheelAt < 120) return;
    wheelAt = t;
    mark(marked + Math.sign(e.deltaY));
  };
  const byClick = () => !o.presenting() && controls.moving() === "intense";
  const byMouse = () => open && !menuUp && byClick();
  const locked = () => typeof document !== "undefined" && !!document.pointerLockElement;
  const mouseRay = new THREE39.Raycaster();
  const spot3 = new THREE39.Vector2();
  const litAt = new THREE39.Vector3();
  const overView = (e) => e.target?.tagName === "CANVAS";
  const under = (e) => {
    const r = e.target.getBoundingClientRect();
    spot3.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
    mouseRay.setFromCamera(spot3, o.camera);
    return pick(mouseRay);
  };
  const litInView = () => {
    const row = rows[marked];
    if (!row) return false;
    row.updateWorldMatrix(true, false);
    o.camera.updateWorldMatrix(true, false);
    const p = row.getWorldPosition(litAt).project(o.camera);
    return Math.abs(p.x) <= 1 && Math.abs(p.y) <= 1 && Math.abs(p.z) <= 1;
  };
  let taken2 = false;
  const pressOver = () => {
    taken2 = false;
    if (!open) tellReplies(panel, null);
  };
  const onPress = (e) => {
    pressOver();
    if (!byMouse() || e.pointerType === "touch" || e.button !== 0 || !overView(e)) return;
    const on2 = locked() ? null : under(e);
    if (!locked() && !on2) return;
    taken2 = true;
    e.stopPropagation();
    if (replyPress === e) return;
    replyPress = e;
    if (on2) return press2(on2);
    if (now() - repliesAt >= CLICK_AFTER_MS && litInView()) sayLine(marked);
  };
  const onRest = (e) => {
    const theirs = e.type === "mousedown" && e.button === 0 && byMouse() && locked() && overView(e);
    if (!theirs && !(taken2 && e.button === 0)) return;
    e.stopPropagation();
    if (e.type === "click") pressOver();
  };
  const onHover = (e) => {
    if (byMouse() && !locked() && e.pointerType !== "touch" && overView(e)) aim(under(e));
  };
  const REST = ["mousedown", "pointerup", "mouseup", "click"];
  if (typeof addEventListener === "function") {
    addEventListener("pointerdown", onPress, true);
    addEventListener("pointermove", onHover, true);
    for (const by of REST) addEventListener(by, onRest, true);
  }
  const stopMouse = () => {
    if (typeof removeEventListener !== "function") return;
    removeEventListener("pointerdown", onPress, true);
    removeEventListener("pointermove", onHover, true);
    for (const by of REST) removeEventListener(by, onRest, true);
  };
  const stopMenu = controls.onSignal((name) => {
    if (name === "menuOpen") menuUp = true;
    else if (name === "menuClose") menuUp = false;
  });
  const listen = (on2) => {
    if (typeof addEventListener !== "function") return;
    if (on2) {
      addEventListener("keydown", onKey, true);
      addEventListener("wheel", onWheel, { capture: true, passive: true });
    } else {
      removeEventListener("keydown", onKey, true);
      removeEventListener("wheel", onWheel, { capture: true });
    }
  };
  const ray = new THREE39.Raycaster();
  const ahead = () => {
    ray.setFromCamera(new THREE39.Vector2(0, 0), o.camera);
    const met = ray.intersectObject(o.who, true)[0];
    return !!met && met.distance <= MEAN_REACH + 0.75;
  };
  const useMeans = controls.means([{ meaning: "use", says: (o.says ?? `Talk to ${o.name}`).slice(0, 60), things: [o.who] }]);
  useMeans.on("use", (v, thing) => {
    if (v !== true || open) return;
    if (thing === o.who || thing === void 0 && controls.moving() === "intense" && !o.presenting() && ahead()) openIt();
  });
  const forward2 = new THREE39.Vector3(), rightward = new THREE39.Vector3(), orientation = new THREE39.Quaternion();
  let placedAspect = 0, side = 1;
  const place = (force = false) => {
    o.camera.getWorldPosition(eyes);
    const cam = o.camera;
    const aspect = cam.isPerspectiveCamera ? cam.aspect : 0;
    if (o.frameReplies && cam.isPerspectiveCamera && !o.presenting()) {
      cam.getWorldQuaternion(orientation);
      const halfHeight = Math.tan(THREE39.MathUtils.degToRad(cam.fov) / 2);
      const halfWidth = halfHeight * aspect;
      const far2 = Math.max(
        way2() === "touch" ? TALK_PANEL.phoneFar : TALK_PANEL.far,
        TALK_PANEL.wide / (1.8 * halfWidth),
        sheet.scale.y / (1.5 * halfHeight)
      );
      if (force || placedAspect !== aspect) {
        o.who.getWorldPosition(there);
        rightward.set(1, 0, 0).applyQuaternion(orientation);
        side = there.sub(eyes).dot(rightward) > 0 ? -1 : 1;
        placedAspect = aspect;
      }
      const offset = Math.min(TALK_PANEL.beside, Math.max(0, far2 * halfWidth * 0.9 - TALK_PANEL.wide / 2));
      forward2.set(side * offset, -Math.min(0.1, far2 * halfHeight * 0.1), -far2).applyQuaternion(orientation).add(eyes);
      panel.position.copy(panel.parent ? panel.parent.worldToLocal(forward2) : forward2);
      if (panel.parent) panel.parent.getWorldQuaternion(panel.quaternion).invert().multiply(orientation);
      else panel.quaternion.copy(orientation);
      return;
    }
    if (!force && eyes.distanceTo(placedFrom) < 0.4 && aspect === placedAspect) return;
    placedFrom.copy(eyes);
    placedAspect = aspect;
    o.who.getWorldPosition(there);
    const to = new THREE39.Vector3(there.x - eyes.x, 0, there.z - eyes.z);
    if (to.lengthSq() < 1e-6) o.camera.getWorldDirection(to).setY(0);
    to.normalize();
    const right = new THREE39.Vector3(-to.z, 0, to.x);
    let far = Math.min(way2() === "touch" ? TALK_PANEL.phoneFar : TALK_PANEL.far, Math.max(0.5, Math.hypot(there.x - eyes.x, there.z - eyes.z) * 0.7));
    let beside = TALK_PANEL.beside;
    if (cam.isPerspectiveCamera && !o.presenting()) {
      const halfView = Math.tan(THREE39.MathUtils.degToRad(cam.fov) / 2) * cam.aspect * 0.92;
      const half = TALK_PANEL.wide / 2;
      if (half > far * halfView) far = half / halfView;
      beside = Math.max(0, Math.min(beside, far * halfView - half));
    }
    const at2 = eyes.clone().addScaledVector(to, far).addScaledVector(right, beside);
    at2.y = eyes.y - TALK_PANEL.below;
    if (beside < TALK_PANEL.beside - 1e-3) at2.y = Math.min(at2.y, eyes.y - TALK_PANEL.underFace - sheet.scale.y / 2);
    panel.parent?.updateWorldMatrix(true, false);
    const local3 = panel.parent ? panel.parent.worldToLocal(at2.clone()) : at2;
    panel.position.copy(local3);
    panel.lookAt(eyes.x, at2.y, eyes.z);
  };
  const openIt = () => {
    const r = runnerOf();
    if (!r || open) return open;
    open = true;
    openedAt = repliesAt = now();
    tellReplies(panel, byClick);
    said = "";
    marked = 0;
    aimed = null;
    endsIn = 0;
    turn3 = r.open();
    if (turn3.ended) endsIn = ENDED_STAYS_S;
    panel.visible = true;
    place(true);
    listen(true);
    draw2();
    return true;
  };
  const close = () => {
    if (!open) return;
    open = false;
    if (!taken2) tellReplies(panel, null);
    runner?.leave();
    o.face?.speaking(0);
    voice?.hush?.();
    turn3 = null;
    panel.visible = false;
    listen(false);
    lineMeans?.done();
    lineMeans = null;
    rowsKey = "";
    view = { ...view, open: false };
    void store?.flush?.()?.catch?.(() => {
    });
  };
  const pick = (raycaster) => {
    if (!open) return null;
    const met = raycaster.intersectObjects(rows, false)[0];
    const on2 = met ?? raycaster.intersectObject(sheet, false)[0];
    if (!on2) return null;
    noteHit(raycaster, on2);
    return met ? `line:${rows.indexOf(met.object)}` : "sheet";
  };
  const aim = (hit2) => {
    if (!open || hit2 === aimed) return;
    const was = lineOf(aimed);
    const i = lineOf(hit2);
    aimed = hit2;
    if (o.presenting()) {
      if (i !== was) draw2();
    } else if (i >= 0 && i !== marked) mark(i);
  };
  const press2 = (hit2) => {
    const i = lineOf(hit2);
    if (open && i >= 0) pressLine(i);
  };
  return {
    get isOpen() {
      return open;
    },
    open: openIt,
    close,
    get runner() {
      return runnerOf();
    },
    panel,
    update(dt) {
      if (!open) return;
      o.camera.getWorldPosition(eyes);
      o.who.getWorldPosition(there);
      if (Math.hypot(there.x - eyes.x, there.z - eyes.z) > WALK_AWAY) return close();
      if (endsIn > 0 && (endsIn -= dt) <= 0) return close();
      if (view.way !== way2()) draw2();
      place();
      if (byMouse() && locked()) {
        mouseRay.setFromCamera(spot3.set(0, 0), o.camera);
        aim(pick(mouseRay));
      }
    },
    pick,
    aim,
    press: press2,
    boards: () => open && board ? [board] : [],
    describe: () => ({ ...view, lines: [...view.lines] }),
    whereIs(line) {
      if (!open) return null;
      const i = typeof line === "number" ? line : view.lines.indexOf(line);
      const r = rows[i];
      if (!r) return null;
      r.updateWorldMatrix(true, false);
      const p = r.getWorldPosition(new THREE39.Vector3());
      return [p.x, p.y, p.z];
    },
    dispose() {
      close();
      tellReplies(panel, null);
      stopMouse();
      useMeans.done();
      stopMenu();
      unread();
      panel.removeFromParent();
      for (const r of rows) r.geometry.dispose();
      sheet.geometry.dispose();
      material.dispose();
      hit.dispose();
      texture?.dispose();
    }
  };
}

// packages/sdk/src/portal-threshold.ts
import * as THREE40 from "three";
function visible(o) {
  for (; o; o = o.parent) if (!o.visible) return false;
  return true;
}
var sign = (z) => z < 0 ? -1 : 1;
var finite3 = (v) => Number.isFinite(v.x) && Number.isFinite(v.y) && Number.isFinite(v.z);
function createPortalThreshold() {
  const history2 = /* @__PURE__ */ new WeakMap();
  const p = new THREE40.Vector3(), a = new THREE40.Vector3(), b = new THREE40.Vector3();
  const out = { mix: 0, cover: false };
  const preview = { key: "", revision: 0, side: 1, point: new THREE40.Vector3(), u: 0, v: 0 };
  let tick = 0, retained, disarmed;
  return {
    reset() {
      tick++;
      retained = disarmed = void 0;
    },
    disarm(contact) {
      disarmed = contact.key;
    },
    sample(gates, input) {
      tick++;
      out.mix = 0;
      out.cover = false;
      out.active = void 0;
      out.contact = void 0;
      out.commit = void 0;
      let best = Infinity, hit = Infinity, stillNear = false;
      const invalid = !finite3(input.current) || !finite3(input.previous);
      const armed = !invalid && input.continuous && !input.missingPose && (input.intent === "move" || input.intent === "physical");
      const margin = Math.max(0, input.marginM);
      for (const g of gates) {
        const { frame: frame3, profile } = g;
        if (!g.eligible || !visible(frame3) || g.pane && !visible(g.pane)) continue;
        const r = profile.width / 2, h = profile.height;
        if (!(r > 0 && h > 0 && Number.isFinite(r + h + profile.spring))) continue;
        frame3.updateWorldMatrix(true, false);
        const m = frame3.matrixWorld;
        let last = history2.get(frame3);
        const stable = !last || last.tick === tick - 1 && last.key === g.key && last.revision === g.revision && last.parent === frame3.parent && last.matrix.equals(m);
        if (!last || !stable) {
          if (!(Math.abs(m.determinant()) > 1e-10)) continue;
          const inv = m.clone().invert(), e = inv.elements;
          last = {
            key: g.key,
            revision: g.revision,
            tick,
            matrix: m.clone(),
            inverse: inv,
            parent: frame3.parent,
            covered: false,
            side: sign(p.copy(input.previous).applyMatrix4(inv).z),
            sx: 1 / Math.hypot(e[0], e[4], e[8]),
            sy: 1 / Math.hypot(e[1], e[5], e[9]),
            sz: 1 / Math.hypot(e[2], e[6], e[10])
          };
          history2.set(frame3, last);
        }
        last.tick = tick;
        const { inverse, sx, sy, sz } = last;
        if (invalid) {
          out.cover ||= last.covered || retained === g.key;
          continue;
        }
        a.copy(input.previous).applyMatrix4(inverse);
        b.copy(input.current).applyMatrix4(inverse);
        if (!last.covered || !input.continuous) last.side = sign(input.continuous ? a.z : b.z);
        const side = last.side;
        const z = side * b.z * sz, x = Math.max(0, Math.abs(b.x) - r) * sx;
        const allowed = side === 1 || g.sides === "both";
        const radius = g.key === retained ? 1.65 : 1.4;
        if (disarmed === g.key && (Math.abs(z) < 0.35 && x < 0.2 || Math.abs(a.z * sz) < 0.35)) stillNear = true;
        if (!g.useOnly && armed && stable && allowed && !disarmed && a.z * side > 0 && b.z * side <= 0) {
          const t = a.z / (a.z - b.z);
          p.lerpVectors(a, b, t);
          const top = profile.shape === "rect" ? 0 : Math.max(0, p.y - profile.spring);
          if (p.y >= 0 && p.y <= h && p.x * p.x + top * top <= r * r && t < (input.blockedAt ?? Infinity) && (t < hit || t === hit && g.key < out.commit.key)) {
            hit = t;
            out.commit = {
              key: g.key,
              revision: g.revision,
              side,
              u: 0.5 + p.x / (2 * r),
              v: p.y / h,
              point: new THREE40.Vector3().lerpVectors(input.previous, input.current, t)
            };
          }
        }
        const face = g.useOnly ? Math.abs(b.z * sz) - g.useOnly.faceOffset * sz : z;
        if (!allowed || x > radius || face > radius || b.y * sy < -radius || (b.y - h) * sy > radius) {
          last.covered = false;
          continue;
        }
        let left = b.x, right = b.x, low = b.y, high = b.y, nearest2 = z;
        for (const point of input.nearPoints) {
          p.copy(point).applyMatrix4(inverse);
          left = Math.min(left, p.x);
          right = Math.max(right, p.x);
          low = Math.min(low, p.y);
          high = Math.max(high, p.y);
          nearest2 = Math.min(nearest2, side * p.z * sz);
        }
        const pad = margin + (last.covered ? 0.06 : 0);
        const risk = left <= r + pad / sx && right >= -r - pad / sx && low <= h + pad / sy && high >= -pad / sy;
        last.covered = !g.useOnly && risk && (nearest2 <= pad || !!input.missingPose || !Number.isFinite(nearest2));
        out.cover ||= last.covered;
        const distance = Math.hypot(Math.max(0, face), x);
        const score = distance + 0.04 * Math.abs(b.x) * sx - (retained === g.key ? 0.12 : 0);
        if (score < best && distance <= radius) {
          best = score;
          out.active = g.key;
          out.mix = 1 - THREE40.MathUtils.smoothstep(distance, 0.1, 1.4);
          preview.key = g.key;
          preview.revision = g.revision;
          preview.side = side;
          preview.u = THREE40.MathUtils.clamp(0.5 + b.x / (2 * r), 0, 1);
          preview.v = THREE40.MathUtils.clamp(b.y / h, 0, 1);
          preview.point.set(b.x, b.y, 0).applyMatrix4(m);
          out.contact = preview;
        }
      }
      if (!stillNear) disarmed = void 0;
      if (out.commit) {
        disarmed = out.active = out.commit.key;
        out.cover = true;
        out.mix = 1;
      }
      retained = out.active;
      return out;
    }
  };
}
function createPortalProbe() {
  const near2 = [];
  const input = { previous: new THREE40.Vector3(), current: new THREE40.Vector3(), nearPoints: near2, intent: "none", continuous: false, marginM: 0.02 };
  const start = new THREE40.Vector3();
  const eyeWorld = new THREE40.Matrix4();
  let valid = false, still = 0, session = null;
  function reset() {
    valid = false;
    still = 0;
  }
  function view(c, world, offset) {
    (near2[offset] ??= new THREE40.Vector3()).setFromMatrixPosition(world);
    for (let i = 0; i < 4; i++) (near2[offset + i + 1] ??= new THREE40.Vector3()).set(i & 1 ? 1 : -1, i & 2 ? 1 : -1, -1).applyMatrix4(c.projectionMatrixInverse).applyMatrix4(world);
  }
  return {
    reset,
    read(camera, renderer, anchor, intent, dt) {
      const xr = renderer.xr;
      const now = xr.isPresenting ? xr.getSession() : null;
      camera.updateWorldMatrix(true, false);
      if (xr.isPresenting) {
        const fresh = camera.isPerspectiveCamera, parent = camera.parent;
        const cameras = xr.getCamera().cameras;
        for (let i = 0; i < cameras.length; i++) {
          const eye2 = cameras[i];
          if (!fresh) view(eye2, eye2.matrixWorld, i * 5);
          else view(eye2, parent ? eyeWorld.multiplyMatrices(parent.matrixWorld, eye2.matrix) : eyeWorld.copy(eye2.matrix), i * 5);
        }
        near2.length = cameras.length * 5;
      } else {
        view(camera, camera.matrixWorld, 0);
        near2.length = 5;
      }
      input.continuous = valid && session === now;
      input.previous.copy(input.continuous ? input.current : anchor);
      input.current.copy(anchor);
      input.blockedAt = void 0;
      input.dt = dt;
      input.missingPose = !near2.length || !near2.every(finite3);
      session = now;
      valid = finite3(anchor) && !input.missingPose;
      const moved = Math.hypot(anchor.x - input.previous.x, anchor.z - input.previous.z);
      if (!input.continuous || intent !== "auto") {
        start.copy(anchor);
        still = 0;
      } else if (moved > 0.08 * dt) still = 0;
      else if ((still += dt) > 0.25) start.copy(anchor);
      input.intent = intent !== "auto" ? intent : xr.isPresenting && Math.hypot(anchor.x - start.x, anchor.z - start.z) >= 0.45 ? "physical" : "lean";
      input.marginM = 0.02 + (input.continuous ? Math.min(0.2, moved) : 0);
      return input;
    }
  };
}
function createPortalWalk() {
  const threshold = createPortalThreshold(), probe = createPortalProbe();
  const surfaces = /* @__PURE__ */ new WeakMap();
  const list = [];
  const last = new THREE40.Vector3(), anchor = new THREE40.Vector3();
  const result = { surfaces: list, decision: { mix: 0, cover: false }, index: -1, active: -1 };
  return {
    reset() {
      threshold.reset("repositioned");
      probe.reset();
    },
    update(gates, camera, renderer, rig, dt, allowed, panels) {
      const moved = rig.position.x !== last.x || rig.position.z !== last.z;
      last.copy(rig.position);
      for (let i = 0; i < gates.length; i++) {
        const gate = gates[i];
        let surface = surfaces.get(gate);
        if (!surface) {
          surface = {
            key: gate.group.uuid,
            frame: gate.group,
            revision: 0,
            sides: "both",
            eligible: true,
            profile: { width: PORTAL_WIDTH, height: gate.main ? MAIN_DOOR_HEIGHT : PORTAL_HEIGHT, spring: gate.main ? MAIN_DOOR_SPRING : PORTAL_SPRING }
          };
          surfaces.set(gate, surface);
        }
        surface.eligible = !!gate.group.parent;
        list[i] = surface;
      }
      list.length = gates.length;
      if (panels) {
        for (const surface of panels) if (surface.useOnly) list.push(surface);
      }
      camera.getWorldPosition(anchor);
      anchor.y = Math.min(anchor.y, rig.position.y + 1);
      const sample = probe.read(camera, renderer, anchor, allowed ? moved ? "move" : "auto" : "none", dt);
      const decision = threshold.sample(list, sample);
      if (renderer.xr.isPresenting && camera.isPerspectiveCamera && (decision.cover || decision.active !== void 0))
        renderer.xr.updateCamera(camera);
      result.decision = decision;
      result.index = result.active = -1;
      if (decision.active) {
        for (let i = 0; i < list.length; i++) if (list[i].key === decision.active) {
          result.active = i;
          if (decision.commit) result.index = i;
          break;
        }
      }
      return result;
    }
  };
}

// packages/sdk/src/three.ts
async function capturePanorama(renderer, scene, position, opts = {}) {
  const width = panoramaWidth(opts.width);
  const hidden = (opts.hide ?? []).filter((o) => o.visible);
  const xrWasEnabled = renderer.xr.enabled;
  const previousTarget = renderer.getRenderTarget();
  const autoClearWas = renderer.autoClear;
  const fog = scene.fog;
  const faceTarget = new THREE41.WebGLRenderTarget(Math.min(2048, width / 2), Math.min(2048, width / 2), { type: THREE41.HalfFloatType });
  const faceCamera = new THREE41.PerspectiveCamera(90, 1, 0.05, 700);
  faceCamera.position.copy(position);
  let painter = null;
  try {
    for (const o of hidden) o.visible = false;
    scene.fog = null;
    renderer.xr.enabled = false;
    painter = paintPanorama(renderer, width);
    PANORAMA_VIEWS.forEach((view, i) => {
      faceCamera.up.fromArray(view.up);
      faceCamera.lookAt(position.clone().add(new THREE41.Vector3().fromArray(view.forward)));
      faceCamera.updateMatrixWorld(true);
      renderer.autoClear = true;
      renderer.setRenderTarget(faceTarget);
      renderer.render(scene, faceCamera);
      painter.paint(faceTarget.texture, i);
    });
    return await painter.blob(opts.quality ?? 0.82);
  } finally {
    for (const o of hidden) o.visible = true;
    scene.fog = fog;
    renderer.xr.enabled = xrWasEnabled;
    renderer.autoClear = autoClearWas;
    renderer.setRenderTarget(previousTarget);
    faceTarget.dispose();
    painter?.dispose();
  }
}
async function decodePanorama(file, size) {
  const blob = file instanceof Blob ? file : new Blob([file], { type: "image/webp" });
  if (typeof createImageBitmap === "function") {
    const bitmap = await createImageBitmap(blob, {
      imageOrientation: "flipY",
      premultiplyAlpha: "none",
      colorSpaceConversion: "none",
      ...size ? { resizeWidth: size.width, resizeHeight: size.height, resizeQuality: "high" } : {}
    });
    const texture = panoramaTexture(bitmap);
    texture.flipY = false;
    texture.addEventListener("dispose", () => bitmap.close());
    return texture;
  }
  const image = new Image();
  const address = URL.createObjectURL(blob);
  try {
    image.src = address;
    await image.decode();
  } finally {
    URL.revokeObjectURL(address);
  }
  return panoramaTexture(image);
}
function panoramaTexture(image) {
  const texture = new THREE41.Texture(image);
  texture.colorSpace = THREE41.SRGBColorSpace;
  texture.wrapS = THREE41.RepeatWrapping;
  texture.generateMipmaps = false;
  texture.minFilter = THREE41.LinearFilter;
  texture.magFilter = THREE41.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
var PORTAL_PICTURE_FADE_S = 0.4;
var PORTAL_WATER = { ripples: 8, rippleS: 2.5 };
var PORTAL_SOFT_WATER = { bend: 45e-4, light: 0.04, sparkle: 0.12 };
var noPicture = null;
var blank = () => {
  if (!noPicture) {
    noPicture = new THREE41.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    noPicture.userData.shared = true;
    noPicture.needsUpdate = true;
  }
  return noPicture;
};
var fadeNow = (hold, a) => {
  const k = a.s <= 0 ? 1 : THREE41.MathUtils.clamp((hold.clock() - a.at) / a.s, 0, 1);
  const e = k * k * (3 - 2 * k);
  return a.from + (a.to - a.from) * e;
};
var amountNow = (hold) => fadeNow(hold, hold.amount);
function setPortalPicture(window2, pano, o = {}) {
  const hold = waters.get(window2);
  if (!hold) return;
  const fade = Math.max(0, o.fade ?? PORTAL_PICTURE_FADE_S);
  const soft = o.layer === "soft";
  const which = soft ? hold.soft : hold.amount;
  const uniform = soft ? hold.material.uniforms.soft : hold.material.uniforms.pano;
  const now = fadeNow(hold, which);
  if (pano) uniform.value = pano;
  const next = { from: now, to: pano ? 1 : 0, at: hold.clock(), s: fade };
  if (soft) hold.soft = next;
  else hold.amount = next;
  if (!pano && fade === 0) {
    uniform.value = blank();
    if (hold.material.uniforms.water.value < 0.5)
      for (const r of hold.material.uniforms.ripples.value) r.w = 0;
  }
  hold.material.uniforms.amount.value = amountNow(hold);
  hold.material.uniforms.softAmount.value = fadeNow(hold, hold.soft);
}
function portalPictureShown(window2, layer = "full") {
  const hold = waters.get(window2);
  return hold ? fadeNow(hold, layer === "soft" ? hold.soft : hold.amount) : null;
}
var waters = /* @__PURE__ */ new WeakMap();
function ripplePortal(window2, at2, strength = 1) {
  const hold = waters.get(window2);
  if (!hold || hold.material.uniforms.water.value < 0.5) return;
  impulse(window2, hold, at2, strength);
}
function glassPassage(window2, at2, motion = true) {
  const hold = waters.get(window2);
  if (!hold || hold.material.uniforms.water.value > 0.5 || !Number.isFinite(at2.x + at2.y + at2.z)) return;
  impulse(window2, hold, at2, motion && hold.motion() ? 1 : 0.25);
}
function impulse(window2, hold, at2, strength) {
  window2.updateWorldMatrix(true, false);
  const local3 = window2.worldToLocal(at2.clone());
  const { min, max } = hold.box;
  const u = THREE41.MathUtils.clamp((local3.x - min.x) / Math.max(1e-6, max.x - min.x), 0, 1);
  const v = THREE41.MathUtils.clamp((local3.y - min.y) / Math.max(1e-6, max.y - min.y), 0, 1);
  if (hold.material.uniforms.water.value < 0.5) {
    const scale = new THREE41.Vector3().setFromMatrixScale(window2.matrixWorld);
    const h = Math.max(1e-6, (max.y - min.y) * scale.y);
    hold.material.uniforms.paneHeight.value = h;
    hold.material.uniforms.aspect.value = (max.x - min.x) * scale.x / h;
  }
  const slots = hold.material.uniforms.ripples.value;
  slots[hold.next % PORTAL_WATER.ripples].set(u, v, hold.clock(), Math.max(0, Math.min(3, strength)));
  hold.next++;
}
var WINDOW_BODY = `      void main(){
        WINDOW_LOCALS
        if (useMask > 0.5 && texture2D(mask, vUv).a < 0.5) discard;
        // The water: slow crossing swells, and the rings of each ripple, as a small bend of where the picture is read.
        vec2 bend = vec2(0.0);
        float light = 0.0;
        // Light added, not multiplied: a ripple shows on a dark picture as well as a bright one.
        float glint = 0.0;
        if (water > 0.5) {
          vec2 p = vec2(vUv.x * aspect, vUv.y);
          // Calm until touched: a slow swell, and a faint shimmer on it. Still water (reduced motion, or a door far down a
          // hall) has neither, and costs nothing for it.
          if (still < 0.5) {
            float t = time;
            bend += 0.0011 * vec2(sin(p.y * 7.0 + t * 0.6) + sin((p.x + p.y) * 4.5 - t * 0.45), sin(p.x * 6.0 - t * 0.5) + sin((p.x - p.y) * 4.0 + t * 0.35));
            light += 0.03 * sin(p.x * 11.0 + p.y * 7.0 + t * 0.9) * sin(p.y * 9.0 - t * 0.8);
          }
          // Over a soft picture with no full one over it, finer, stronger water (\`PORTAL_SOFT_WATER\`): three short wave
          // trains crossing at odd angles, each a little warped so they never fall in a grid. What is seen bends along
          // their slope, their rise and fall shades it, and their crests catch sparkles. Still under reduced motion.
          float deep = softAmount * (1.0 - amount);
          if (deep > 0.001) {
            float tt = still > 0.5 ? 0.0 : time;
            vec2 k1 = vec2(54.0, 21.0);
            vec2 k2 = vec2(-31.0, 47.0);
            vec2 k3 = vec2(13.0, -61.0);
            float f1 = dot(p, k1) + sin(p.y * 17.0 + tt * 0.9) * 1.3 + tt * 2.3;
            float f2 = dot(p, k2) + sin(p.x * 15.0 - tt * 0.7) * 1.3 - tt * 2.0;
            float f3 = dot(p, k3) + sin((p.x + p.y) * 11.0 + tt * 0.6) * 1.1 + tt * 1.7;
            float h = (sin(f1) + sin(f2) + sin(f3)) / 3.0;
            vec2 slope = (k1 * cos(f1) / length(k1) + k2 * cos(f2) / length(k2) + k3 * cos(f3) / length(k3));
            bend += deep * ${PORTAL_SOFT_WATER.bend} * slope;
            light += deep * ${PORTAL_SOFT_WATER.light} * h;
            // Light gathered where the surface is level between its rises (h near nothing), as at the bottom of a pool: thin
            // bright lines that curve round uneven cells, brighter in some places than others.
            float level = 1.0 - min(1.0, abs(h) * 2.2);
            level *= level; level *= level; level *= level;
            float patchy = 0.55 + 0.45 * sin(p.x * 5.0 + p.y * 3.0 + tt * 0.4);
            glint += deep * ${PORTAL_SOFT_WATER.sparkle} * level * patchy;
          }
          // The ripples, only while one is spreading (said from the mesh as it is drawn): nothing to work out otherwise.
          if (rippling > 0.5) for (int i = 0; i < ${PORTAL_WATER.ripples}; i++) {
            vec4 r = ripples[i];
            float age = time - r.z;
            if (age < 0.0 || age > rippleS || r.w <= 0.0) continue;
            vec2 d = p - vec2(r.x * aspect, r.y);
            float dist = length(d);
            float fade = (1.0 - age / rippleS) * min(r.w, 1.5);
            if (still > 0.5) {
              // Under reduced motion: a brief brightening where it touched, and nothing moves.
              // Gentle: light added to a dark picture shows strongly once it is made sRGB.
              glint += 0.05 * fade * exp(-dist * dist * 70.0);
              continue;
            }
            float front = dist - age * 0.45;
            // Two or three rings at the front, bending what is behind more than lighting it.
            float ring = sin(front * 40.0) * exp(-front * front * 160.0) * fade;
            bend += (dist > 1e-4 ? d / dist : vec2(0.0)) * ring * 0.025;
            light += ring * 0.06;
            glint += max(ring, 0.0) * 0.05;
          }
        } else if (rippling > 0.5) {
          for (int i = 0; i < ${PORTAL_WATER.ripples}; i++) {
            vec4 r = ripples[i];
            float age = time - r.z;
            if (r.w <= 0.0 || age < 0.0 || age >= rippleS) continue;
            vec2 d = (vUv - r.xy) * vec2(aspect, 1.) * paneHeight;
            float dist = length(d);
            float fade = 1. - age / rippleS;
            if (still > .5 || r.w < .5) {
              glint += .05 * fade * (1. - smoothstep(0., .22, dist));
            } else {
              float front = dist - age * 1.6;
              float wave = fade * (1. - smoothstep(.0, .045, abs(front)) +
                .28 * (1. - smoothstep(.0, .036, abs(front + .115))));
              glint += .37 * wave;
              bend += .012 * wave * d / max(.001, dist);
            }
          }
        }
        // Under the water before any picture: a soft field of the door's own colour, dim at the foot and the sides and
        // lighter towards the top of the arch, bent by the same water so it reads as depth, not paint.
        vec2 q = vUv + bend * 6.0;
        vec3 under = field * (0.28 + 0.5 * smoothstep(0.0, 1.0, q.y) * (1.0 - 0.6 * abs(q.x - 0.5)));
        vec3 colour = under;
        // Its pictures: the small soft one over the field, and the full one over that. Neither is read where it
        // doesn't show, and the soft one isn't where the full one covers it.
        if (amount > 0.001 || softAmount > 0.001) {
          vec2 at;
          if (flatPicture > 0.5) {
            at = clamp(vUv + bend, 0.0, 1.0);
          } else {
            vec3 eye = cameraPosition;
            if (reach > 0.0) {
              vec3 away = cameraPosition - center;
              eye = center + away * (reach / (length(away) + reach));
            }
            vec3 dir = normalize(toLocal * (vWorld - eye));
            float lon = atan(dir.x, -dir.z);
            float lat = asin(clamp(dir.y, -1.0, 1.0));
            at = vec2(lon / 6.283185307179586 + 0.5, lat / 3.141592653589793 + 0.5) + bend;
          }
          if (softAmount > 0.001 && amount < 0.999) colour = mix(colour, SOFT(at).rgb, softAmount);
          if (amount > 0.001) colour = mix(colour, PANO(at).rgb, amount);
        }
        if (water > 0.5) {
          // A soft glow at the edge: the arch, where there is one, else the window's own border.
          float edge;
          if (useMask > 0.5) {
            // One read of the mask, blurred by reading a smaller copy of it: lower just inside its edge.
            edge = 1.0 - smoothstep(0.55, 1.0, texture2D(mask, vUv, 3.0).a);
          } else {
            vec2 m = min(vUv, 1.0 - vUv);
            edge = 1.0 - smoothstep(0.0, 0.06, min(m.x * aspect, m.y));
          }
          colour = colour * (1.0 + light) + vec3(0.55, 0.8, 1.0) * (edge * 0.4 + max(light, 0.0) * 0.2 + glint);
        }
        if (water < .5) colour += vec3(.42, .74, 1.) * glint;
        gl_FragColor = vec4(colour, 1.0);
        #include <colorspace_fragment>
      }`;
function windowFragment(batched) {
  const own2 = `uniform sampler2D pano; uniform float amount; uniform sampler2D soft; uniform float softAmount; uniform vec3 field; uniform sampler2D mask; uniform float useMask; uniform mat3 toLocal; uniform vec3 center; uniform float reach;
      uniform float paneHeight; uniform float flatPicture; uniform float water; uniform float still; uniform float time; uniform float aspect; uniform float rippleS; uniform float rippling;
      uniform vec4 ripples[${PORTAL_WATER.ripples}];
      varying vec3 vWorld; varying vec2 vUv;
      #define SOFT(at) texture2D(soft, at)
      #define PANO(at) texture2D(pano, at)
      #define WINDOW_LOCALS
`;
  const shared2 = `uniform sampler2D mask; uniform float useMask; uniform sampler2DArray softs; uniform float rippleS;
      uniform vec4 ripples[${PORTAL_WATER.ripples}];
      varying vec3 vWorld; varying vec2 vUv; flat varying vec4 vLook; flat varying vec4 vState; flat varying vec3 vField; flat varying vec3 vCenter; flat varying mat3 vToLocal;
      #define SOFT(at) texture(softs, vec3(at, vState.z))
      #define PANO(at) vec4(0.0)
      #define WINDOW_LOCALS float paneHeight = 1.; float aspect = vLook.x; float reach = vLook.y; float flatPicture = vLook.z; float water = vLook.w; float time = vState.x; float still = vState.y; float softAmount = vState.w; float amount = 0.0; float rippling = 0.0; vec3 field = vField; vec3 center = vCenter; mat3 toLocal = vToLocal;
`;
  return `${batched ? shared2 : own2}${WINDOW_BODY}`;
}
function createPortalWindow(geometry, pano, opts = {}) {
  const reach = opts.reach ?? 1.5;
  if (!geometry.boundingBox) geometry.computeBoundingBox();
  const box2 = geometry.boundingBox.clone();
  const aspect = (box2.max.x - box2.min.x) / Math.max(1e-6, box2.max.y - box2.min.y);
  const water = opts.surface === "water";
  const motion = opts.motion ?? (() => !prefersReducedMotion());
  const material = new THREE41.ShaderMaterial({
    uniforms: {
      pano: { value: pano ?? blank() },
      amount: { value: pano ? 1 : 0 },
      soft: { value: blank() },
      softAmount: { value: 0 },
      field: { value: new THREE41.Color(opts.field ?? 1915474) },
      mask: { value: opts.mask ?? null },
      useMask: { value: opts.mask ? 1 : 0 },
      toLocal: { value: new THREE41.Matrix3() },
      center: { value: new THREE41.Vector3() },
      reach: { value: Number.isFinite(reach) ? reach : 0 },
      flatPicture: { value: opts.picture === "flat" ? 1 : 0 },
      water: { value: water ? 1 : 0 },
      still: { value: 0 },
      time: { value: 0 },
      aspect: { value: aspect },
      paneHeight: { value: 1 },
      rippleS: { value: water ? PORTAL_WATER.rippleS : 0.8 },
      rippling: { value: 0 },
      ripples: { value: Array.from({ length: PORTAL_WATER.ripples }, () => new THREE41.Vector4(0, 0, -1e4, 0)) }
    },
    vertexShader: `varying vec3 vWorld; varying vec2 vUv;
      void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: windowFragment(false),
    side: THREE41.DoubleSide
  });
  const mesh = skipWhileHidden(new THREE41.Mesh(geometry, material));
  const rotation = new THREE41.Matrix4();
  const born = performance.now();
  const clock = () => (performance.now() - born) / 1e3;
  const hold = { material, clock, box: box2, next: 0, amount: { from: pano ? 1 : 0, to: pano ? 1 : 0, at: 0, s: 0 }, soft: { from: 0, to: 0, at: 0, s: 0 }, motion };
  waters.set(mesh, hold);
  mesh.onBeforeRender = (renderer, scene) => {
    windowDrawn?.(renderer, scene, mesh);
    material.uniforms.amount.value = amountNow(hold);
    material.uniforms.softAmount.value = fadeNow(hold, hold.soft);
    rotation.extractRotation(mesh.matrixWorld);
    material.uniforms.toLocal.value.setFromMatrix4(rotation).invert();
    material.uniforms.center.value.setFromMatrixPosition(mesh.matrixWorld);
    const now = clock();
    material.uniforms.time.value = now;
    material.uniforms.still.value = motion() ? 0 : 1;
    material.uniforms.rippling.value = ripplingAt(hold, now) ? 1 : 0;
  };
  return mesh;
}
var ripplingAt = (hold, now) => hold.material.uniforms.ripples.value.some((r) => r.w > 0 && now - r.z >= 0 && now - r.z <= hold.material.uniforms.rippleS.value);
var windowDrawn = null;
function whenWindowDrawn(fn) {
  windowDrawn = fn;
}
function portalWindowNow(window2) {
  const hold = waters.get(window2);
  if (!hold) return null;
  const time = hold.clock();
  const softAmount = fadeNow(hold, hold.soft);
  const soft = hold.material.uniforms.soft.value;
  return {
    material: hold.material,
    full: Math.max(amountNow(hold), hold.amount.to),
    soft: soft === noPicture ? null : soft,
    softAmount,
    time,
    still: !hold.motion(),
    rippling: ripplingAt(hold, time)
  };
}
function sceneOf(rig) {
  let root = rig;
  while (root.parent) root = root.parent;
  return root;
}
async function addViewControls(controls, d) {
  sayInVr(controls, () => d.renderer.xr.isPresenting);
  if (!controls.has("fresh")) controls.add(freshAction(controls, { busy: () => d.renderer.xr.isPresenting }));
  addSavesControls(controls, { presenting: () => d.renderer.xr.isPresenting });
  if (startWorldLog(d.renderer, controls)) noteWorld("open", { step: "menu", result: "ok", ms: performance.now() });
  timeArrival(d.renderer, sceneOf(d.rig), d.camera);
  const xr = navigator.xr;
  const meter2 = startMeter({
    label: () => controls.view().title || location.hostname,
    kit: KIT_VERSION2,
    stats: () => d.renderer.info.render,
    gl: d.renderer.getContext()
  });
  let supported = false;
  const presenting = () => d.renderer.xr.isPresenting;
  let vrAnswered = false;
  const vrHeld = vrExpected(xr);
  controls.add({
    id: "vr",
    section: "view",
    icon: "vr",
    tone: "primary",
    hotbar: true,
    hidden: () => vrAnswered ? !supported : !vrHeld,
    faint: () => !vrAnswered,
    label: () => presenting() ? "Leave VR" : "Enter VR",
    short: "VR",
    act: async () => {
      if (!vrAnswered) return controls.say("Still looking for your headset. Press VR again in a moment.");
      if (presenting()) return void await d.renderer.xr.getSession()?.end();
      if (!pressedHere()) return launch();
      await enter();
    }
  });
  try {
    supported = xr ? await xr.isSessionSupported("immersive-vr") : false;
    if (xr) keepVrAnswer(supported);
  } catch {
  }
  vrAnswered = true;
  const root = sceneOf(d.rig);
  if (d.monitor !== false && (d.monitor || root instanceof THREE41.Scene)) {
    let menu = false;
    const monitor = d.monitor ?? createPerformanceMonitor(d.renderer, root, { blocked: () => menu });
    if (!d.monitor) controls.onSignal((name) => {
      if (name === "menuOpen" || name === "menuClose") menu = name === "menuOpen";
    });
    addPerformanceControl(controls, d.renderer, monitor);
  }
  watchDocentView(d.renderer, d.camera);
  d.renderer.xr.addEventListener("sessionstart", () => d.hud?.setHidden(true));
  d.renderer.xr.addEventListener("sessionend", () => d.hud?.setHidden(false));
  const comments = d.comments === false || controls.has("comment") ? null : addCommentRows(controls, { ...d.comments, renderer: d.renderer, rig: d.rig, camera: d.camera, scene: () => sceneOf(d.rig) }, d.settled ? { after: d.settled } : {});
  let offer = null;
  const answered = () => {
    if (!offer) return;
    offer.remove();
    offer = null;
    d.onOffer?.(false);
  };
  const init = () => sessionInit();
  const FACE_FRAMES = 90;
  const faceRoom = (session) => {
    let frames = 0;
    const look2 = (_t, frame3) => {
      const space = d.renderer.xr.getReferenceSpace();
      const pose = space ? frame3.getViewerPose(space) : null;
      if (pose) return void d.onFaced?.(faceAsMeant(d.rig, pose.transform));
      if (++frames < FACE_FRAMES) session.requestAnimationFrame(look2);
    };
    session.requestAnimationFrame(look2);
  };
  const begin = async (session, carried = false, held2 = false) => {
    if (held2) {
      let over = false;
      const gone = () => void (over = true);
      session.addEventListener("end", gone);
      await warmPrograms(d.renderer, sceneOf(d.rig), d.camera);
      session.removeEventListener("end", gone);
      if (over) return;
    }
    if (carried) arrivedInSession(session);
    keepHandsOff(session);
    comments?.watch(session);
    meter2?.watch(session);
    const heard = /* @__PURE__ */ new Set();
    const hear = (e) => void e.added?.forEach((s) => heard.add(s));
    session.addEventListener("inputsourceschange", hear);
    try {
      await d.renderer.xr.setSession(session);
    } finally {
      session.removeEventListener("inputsourceschange", hear);
    }
    sayInputSources(session, heard);
    if (carried) faceRoom(session);
    d.onState?.("presenting");
    session.addEventListener("end", () => {
      d.onState?.("ended");
      setTimeout(propose, 0);
    });
    if (offer) answered();
    else d.onOffer?.(false);
  };
  const launch = () => {
    if (offer || presenting() || !supported) return;
    offer = offerHeadset(controls.view().title, () => void enter(), answered, { asked: true });
    d.onOffer?.(true);
  };
  const pressedHere = () => navigator.userActivation?.isActive !== false;
  let entering = false;
  const enter = async (carried = false) => {
    if (presenting() || entering) return;
    entering = true;
    try {
      const held2 = takeArrival();
      const arrived = held2 ? await held2 : null;
      if (arrived) return void await begin(arrived, true, true);
      await begin(await xr.requestSession("immersive-vr", init()), carried);
    } catch (err) {
      d.onState?.(`error: ${err instanceof Error ? err.message : String(err)}`);
      if (offer) offer.failed();
      else if (err instanceof Error && err.name === "SecurityError") launch();
      else controls.say("Couldn't start VR on this device.");
    } finally {
      entering = false;
    }
  };
  const propose = () => {
    const offers = xr;
    if (!supported || presenting() || typeof offers?.offerSession !== "function") return;
    try {
      offers.offerSession("immersive-vr", init()).then(
        (session) => void begin(session).catch(() => {
        }),
        () => {
        }
      );
    } catch {
    }
  };
  const arriving = takeArrival();
  if (arriving) {
    entering = true;
    void arriving.then((session) => session && !presenting() ? begin(session, true, true) : void 0).catch((err) => d.onState?.(`error: ${err instanceof Error ? err.message : String(err)}`)).finally(() => {
      entering = false;
      if (presenting()) return;
      propose();
      if (supported && d.arrived && !offer) {
        offer = offerHeadset(d.arrived.title, () => void enter(), answered);
        d.onOffer?.(true);
      }
    });
  }
  whenSessionGranted((again) => void enter(!again));
  if (!arriving) propose();
  const title = () => controls.view().title || "this world";
  const back3 = (waiting) => {
    if (!supported) return;
    answered();
    offer = offerHeadset(title(), () => void enter(), answered, { back: true, waiting });
    d.onOffer?.(true);
  };
  sayWhatStayed(controls);
  hostVrAside(controls, {
    presenting,
    end: async () => {
      await d.renderer.xr.getSession()?.end();
    },
    back: back3,
    openFromHere: (open) => {
      answered();
      offer = offerHeadset(
        title(),
        () => {
          const opened = open();
          if (opened.shown) back3(opened.gone);
          else offer?.failed();
        },
        answered,
        { open: true }
      );
      d.onOffer?.(true);
    }
  });
  if (supported && d.arrived && !presenting() && !arriving) {
    offer = offerHeadset(d.arrived.title, () => void enter(), answered);
    d.onOffer?.(true);
  }
  controls.add(
    { id: "turn", section: "view", icon: "turn", label: "Turn around", act: () => turnVisitor(d.rig, d.camera, 180) },
    fullscreenAction(controls, presenting)
  );
  addDeskControls(controls, { presenting });
  if (d.fov !== false && d.camera.isPerspectiveCamera) watchFov(d.camera, { presenting });
  const leaving = async (to) => ({ ...await d.leaving?.(to), xrSession: d.renderer.xr.getSession() });
  if (!controls.has("agents") && portal.airlockFor() !== null) controls.add(agentsAction(controls, leaving));
  if (!controls.has("identity") && portal.airlockFor() !== null) {
    controls.addSection(identitySection());
    const xr2 = { presenting: () => d.renderer.xr.isPresenting };
    controls.add(
      signerAction(controls, xr2),
      otherSignInAction(controls, xr2),
      keepGuestAction(controls, xr2),
      switchAccountAction(controls, xr2),
      accountAction(controls, xr2),
      filesAction(controls, xr2),
      libraryAction(controls, xr2),
      walletAction(controls, xr2),
      figureAction(controls, leaving),
      identityAction(controls, leaving)
    );
    addVrWayControls(controls, { presenting: () => d.renderer.xr.isPresenting });
  }
  document.addEventListener("fullscreenchange", () => controls.setTarget(""));
  controls.addSection({
    id: "view",
    label: "View",
    icon: "vr",
    note: supported ? "In a headset, raise your wrist or select the small Menu button low in front of you to reach these controls." : "This device can't enter VR. Everything here works without it."
  });
  return supported;
}

// packages/sdk/src/window-batch.ts
import * as THREE42 from "three";
var WINDOW_SOFT_LAYER = { width: 256, height: 128 };
var LAYERS_MOST = 256;
var softs2 = null;
var layers = /* @__PURE__ */ new Map();
var frameNo = 0;
var watched = /* @__PURE__ */ new WeakSet();
function arrayOf(depth) {
  const t = new THREE42.DataArrayTexture(null, WINDOW_SOFT_LAYER.width, WINDOW_SOFT_LAYER.height, depth);
  t.name = "nswp window soft pictures";
  t.colorSpace = THREE42.SRGBColorSpace;
  t.wrapS = THREE42.RepeatWrapping;
  t.generateMipmaps = false;
  t.minFilter = THREE42.LinearFilter;
  t.magFilter = THREE42.LinearFilter;
  t.flipY = false;
  t.source.dataReady = false;
  t.needsUpdate = true;
  return t;
}
var fits = (t) => {
  const img = t.image;
  return !!img && img.width === WINDOW_SOFT_LAYER.width && img.height === WINDOW_SOFT_LAYER.height;
};
function layerFor(texture) {
  let l = layers.get(texture);
  if (l) {
    l.shown = frameNo;
    return l;
  }
  if (!softs2) softs2 = arrayOf(16);
  const used = new Set([...layers.values()].map((x) => x.layer));
  let at2 = -1;
  for (let i = 0; i < softs2.image.depth; i++)
    if (!used.has(i)) {
      at2 = i;
      break;
    }
  if (at2 < 0) {
    let oldest = null;
    for (const x of layers.values()) if (x.shown < frameNo && (!oldest || x.shown < oldest.shown)) oldest = x;
    if (oldest) {
      layers.delete(oldest.texture);
      at2 = oldest.layer;
    } else if (softs2.image.depth < LAYERS_MOST) {
      at2 = softs2.image.depth;
      softs2.dispose();
      softs2 = arrayOf(Math.min(LAYERS_MOST, softs2.image.depth * 2));
      for (const x of layers.values()) x.sent = false;
      for (const b of everyBatch) b.mesh.material.uniforms.softs.value = softs2;
    } else return null;
  }
  l = { texture, layer: at2, sent: false, shown: frameNo };
  layers.set(texture, l);
  if (!watched.has(texture)) {
    watched.add(texture);
    texture.addEventListener("dispose", () => {
      if (layers.get(texture)?.texture === texture) layers.delete(texture);
    });
  }
  return l;
}
var at3 = new THREE42.Vector3();
function sendLayers(renderer, shown2) {
  const canvas = renderer.domElement;
  if (canvas && !watched.has(canvas)) {
    watched.add(canvas);
    canvas.addEventListener?.("webglcontextrestored", () => {
      for (const l of layers.values()) l.sent = false;
    });
  }
  for (const l of shown2) {
    if (l.sent) continue;
    renderer.initTexture(l.texture);
    renderer.copyTextureToTexture(l.texture, softs2, null, at3.set(0, 0, l.layer));
    l.sent = true;
  }
}
var quad = new THREE42.PlaneGeometry(1, 1);
var VERTEX2 = `attribute vec4 aLook; attribute vec4 aState; attribute vec3 aField;
  // What is a window's own is the same over its quad: flat, never worked out again for each point drawn.
  varying vec3 vWorld; varying vec2 vUv; flat varying vec4 vLook; flat varying vec4 vState; flat varying vec3 vField; flat varying vec3 vCenter; flat varying mat3 vToLocal;
  void main(){
    vUv = uv; vLook = aLook; vState = aState; vField = aField;
    mat4 m = modelMatrix * instanceMatrix;
    vec4 w = m * vec4(position, 1.0);
    vWorld = w.xyz;
    vCenter = m[3].xyz;
    // Into the window's own space: the inverse of its turn (its size taken out), as its own material is given.
    vToLocal = transpose(mat3(normalize(m[0].xyz), normalize(m[1].xyz), normalize(m[2].xyz)));
    gl_Position = projectionMatrix * viewMatrix * w;
  }`;
var Batch = class {
  constructor(mask, root) {
    this.mask = mask;
    this.root = root;
    this.material = materialFor(mask);
    this.mesh = this.make(8);
    root.add(this.mesh);
    holdUntilWarm(this.mesh, { withinMs: WARM.doorsWithinMs });
  }
  mask;
  root;
  mesh;
  look;
  state;
  field;
  box = new THREE42.Box3();
  sphere = new THREE42.Sphere();
  m = new THREE42.Matrix4();
  material;
  make(size) {
    const g = new THREE42.BufferGeometry();
    g.setIndex(quad.getIndex());
    for (const [name, attr] of Object.entries(quad.attributes)) g.setAttribute(name, attr);
    this.look = new THREE42.InstancedBufferAttribute(new Float32Array(size * 4), 4);
    this.state = new THREE42.InstancedBufferAttribute(new Float32Array(size * 4), 4);
    this.field = new THREE42.InstancedBufferAttribute(new Float32Array(size * 3), 3);
    g.setAttribute("aLook", this.look);
    g.setAttribute("aState", this.state);
    g.setAttribute("aField", this.field);
    const mesh = new THREE42.InstancedMesh(g, this.material, size);
    mesh.name = "nswp portal windows";
    mesh.count = 0;
    mesh.visible = false;
    mesh.matrixAutoUpdate = false;
    mesh.matrixWorldAutoUpdate = false;
    mesh.userData.nswpNoHit = true;
    mesh.raycast = () => {
    };
    mesh.boundingSphere = new THREE42.Sphere();
    return mesh;
  }
  /** These windows drawn this frame. Says whether the shared draw is drawing (false while its program is made). */
  write(list) {
    const n = list.length;
    if (n > this.look.count) {
      let next = this.look.count;
      while (next < n) next *= 2;
      const old = this.mesh;
      this.mesh = this.make(next);
      old.removeFromParent();
      old.geometry.dispose();
      this.root.add(this.mesh);
    }
    const mesh = this.mesh;
    if (mesh.parent !== this.root) this.root.add(mesh);
    mesh.material.uniforms.softs.value = softs2;
    const matrices2 = mesh.instanceMatrix.array;
    const look2 = this.look.array;
    const state = this.state.array;
    const field = this.field.array;
    let moved = mesh.count !== n;
    let looked = false;
    let stated = false;
    let fielded = false;
    for (let i = 0; i < n; i++) {
      const d = list[i];
      const u = d.now.material.uniforms;
      this.m.copy(d.window.matrixWorld).multiply(SCALE2.makeScale(d.width, d.height, 1));
      if (batchPutMatrix(matrices2, i, this.m.elements)) moved = true;
      if (batchPut4(look2, i, u.aspect.value, u.reach.value, u.flatPicture.value, u.water.value)) looked = true;
      if (batchPut4(state, i, d.now.time, d.now.still ? 1 : 0, d.layer, d.layer >= 0 ? d.now.softAmount : 0)) stated = true;
      const c = u.field.value;
      if (batchPut3(field, i, c.r, c.g, c.b)) fielded = true;
    }
    mesh.count = n;
    mesh.visible = n > 0;
    if (n > 0) {
      if (looked) this.look.needsUpdate = true;
      if (stated) this.state.needsUpdate = true;
      if (fielded) this.field.needsUpdate = true;
    }
    if (n > 0 && moved) {
      mesh.instanceMatrix.needsUpdate = true;
      const box2 = this.box.makeEmpty();
      for (let i = 0; i < n; i++) {
        const d = list[i];
        this.sphere.set(CENTER.setFromMatrixPosition(d.window.matrixWorld), 0.5 * Math.hypot(d.width, d.height) * d.window.matrixWorld.getMaxScaleOnAxis());
        box2.expandByPoint(CORNER.copy(this.sphere.center).addScalar(this.sphere.radius));
        box2.expandByPoint(CORNER.copy(this.sphere.center).addScalar(-this.sphere.radius));
      }
      box2.getBoundingSphere(mesh.boundingSphere);
    }
    return n > 0 && mesh.visible;
  }
};
var materials = /* @__PURE__ */ new Map();
function materialFor(mask) {
  let m = materials.get(mask);
  if (m) return m;
  m = new THREE42.ShaderMaterial({
    name: "nswp portal windows",
    uniforms: {
      softs: { value: softs2 },
      mask: { value: mask },
      useMask: { value: mask ? 1 : 0 },
      // Never read (a window a ripple spreads on draws itself), but declared by the shared body.
      rippleS: { value: PORTAL_WATER.rippleS },
      ripples: { value: Array.from({ length: PORTAL_WATER.ripples }, () => new THREE42.Vector4(0, 0, -1e4, 0)) }
    },
    vertexShader: VERTEX2,
    fragmentShader: windowFragment(true),
    side: THREE42.DoubleSide
  });
  materials.set(mask, m);
  return m;
}
var SCALE2 = new THREE42.Matrix4();
var CENTER = new THREE42.Vector3();
var CORNER = new THREE42.Vector3();
var everyBatch = /* @__PURE__ */ new Set();
var listed = /* @__PURE__ */ new Set();
var scenes = /* @__PURE__ */ new WeakMap();
function shownIn(o, scene) {
  let top = null;
  for (; o; o = o.parent) {
    if (!o.visible) return false;
    top = o;
  }
  return top === scene;
}
var groups = /* @__PURE__ */ new Map();
var sending = [];
var eye = new THREE42.Vector3();
var byNearest = (a, b) => a.far - b.far;
function frame(renderer, scene, camera) {
  const own2 = scenes.get(scene);
  if (!own2) return;
  frameNo++;
  if (own2.root.parent !== scene) scene.add(own2.root);
  for (const g of groups.values()) g.length = 0;
  sending.length = 0;
  eye.setFromMatrixPosition(camera.matrixWorld);
  for (const window2 of listed) {
    const now = portalWindowNow(window2);
    if (!now || now.material.nswpGone) {
      listed.delete(window2);
      continue;
    }
    const geometry = window2.geometry;
    if (!now.material.visible || now.full > 0 || now.rippling || geometry.type !== "PlaneGeometry" || !shownIn(window2, scene)) continue;
    let layer = -1;
    if (now.soft && now.softAmount > 0) {
      const l = fits(now.soft) ? layerFor(now.soft) : null;
      if (!l) continue;
      layer = l.layer;
      sending.push(l);
    }
    const mask = now.material.uniforms.useMask.value > 0.5 ? now.material.uniforms.mask.value : null;
    let g = groups.get(mask);
    if (!g) groups.set(mask, g = []);
    g.push({ window: window2, now, width: geometry.parameters.width, height: geometry.parameters.height, layer, far: eye.distanceToSquared(CENTER.setFromMatrixPosition(window2.matrixWorld)) });
  }
  if (sending.length) sendLayers(renderer, sending);
  for (const [mask, list] of groups) {
    let b = own2.batches.get(mask);
    if (!b && !list.length) continue;
    if (!b) {
      own2.batches.set(mask, b = new Batch(mask, own2.root));
      everyBatch.add(b);
    }
    list.sort(byNearest);
    if (!b.write(list)) continue;
    for (const d of list) {
      d.now.material.visible = false;
      own2.hidden.push(d.now.material);
    }
  }
  for (const [mask, b] of own2.batches) if (!groups.has(mask)) b.write([]);
}
function frameEnd(_renderer, scene) {
  const own2 = scenes.get(scene);
  if (!own2) return;
  for (const m of own2.hidden) m.visible = true;
  own2.hidden.length = 0;
}
function drawn3(_renderer, scene, window2) {
  if (!listed.has(window2)) {
    listed.add(window2);
    const material = window2.material;
    material.addEventListener("dispose", () => {
      material.nswpGone = true;
      listed.delete(window2);
    });
  }
  if (!scene?.isScene || scenes.has(scene)) return;
  const root = new THREE42.Group();
  root.name = "nswp-window-batch";
  root.matrixAutoUpdate = false;
  root.matrixWorldAutoUpdate = false;
  root.userData.nswpNoHit = true;
  scenes.set(scene, { root, batches: /* @__PURE__ */ new Map(), hidden: [] });
  onSceneFrame(scene, frame);
  onSceneFrameEnd(scene, frameEnd);
}
var on = false;
function batchPortalWindows(mask = null) {
  materialFor(mask);
  if (on) return;
  on = true;
  whenWindowDrawn(drawn3);
}

// packages/sdk/src/door-offers.ts
import * as THREE44 from "three";
import { DOOR_OFFERS } from "@nswp/core";

// packages/sdk/src/door-batch.ts
import * as THREE43 from "three";
var doors = /* @__PURE__ */ new Set();
var shared = { time: { value: 0 } };
var DRAWS_NOTHING = new THREE43.MeshBasicMaterial({ visible: false });
var VEIL_SHADER = {
  vertexShader: `attribute vec3 aColor; attribute float aAim; varying vec2 vUv; varying vec3 vColor; varying float vAim;
    void main(){ vUv = uv; vColor = aColor; vAim = aAim; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }`,
  fragmentShader: `uniform float uTime; uniform vec2 uSize; uniform float uSpring; varying vec2 vUv; varying vec3 vColor; varying float vAim;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      // Distance to the nearest edge of a honeycomb, and which cell this is.
      vec3 comb(vec2 p){
        vec2 r = vec2(1.0, 1.7320508);
        vec2 a = mod(p, r) - r * 0.5;
        vec2 b = mod(p - r * 0.5, r) - r * 0.5;
        vec2 g = dot(a, a) < dot(b, b) ? a : b;
        float edge = 0.5 - max(abs(g.x), dot(abs(g), normalize(r)));
        return vec3(edge, p - g);
      }
      void main(){
        vec3 uColor = vColor;
        float uAim = vAim;
        vec2 p = vec2((vUv.x - 0.5) * uSize.x, vUv.y * uSize.y);
        float half_ = uSize.x * 0.5;
        float d = p.y < uSpring ? half_ - abs(p.x) : half_ - length(p - vec2(0.0, uSpring));
        if (d < 0.0) discard;
        vec2 mid = vec2(0.0, uSize.y * 0.52);
        float deep = 1.0 - smoothstep(0.0, 1.15, length((p - mid) * vec2(1.0, 0.72)));
        vec3 c = mix(vec3(0.004, 0.007, 0.012), uColor * 0.2, deep);
        // The honeycomb: faint lines, and a cell here and there lit for a while.
        vec3 h = comb(p * 9.0 + vec2(0.0, uTime * 0.12));
        float cell = hash(h.yz);
        float lit = smoothstep(0.86, 1.0, sin(uTime * (0.35 + cell * 0.6) + cell * 40.0) * 0.5 + 0.5) * step(0.7, cell);
        c += uColor * (smoothstep(0.045, 0.0, h.x) * (0.1 + 0.2 * deep) + lit * 0.32 * smoothstep(0.0, 0.2, h.x));
        // A band of light rising, and the glow at the heart of it.
        float band = smoothstep(0.16, 0.0, abs(fract(p.y * 0.36 - uTime * 0.07) - 0.5) - 0.02);
        c += uColor * band * 0.12;
        c += (uColor * 0.85 + 0.25) * pow(deep, 3.0) * (0.36 + 0.4 * uAim);
        // Darker towards the frame, so it reads as set back into it.
        c *= 0.45 + 0.55 * smoothstep(0.0, 0.22, d);
        c *= 1.0 + uAim * 0.5;
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`
};
var GLOW_SHADER = {
  vertexShader: `attribute float floor; attribute vec3 aColor; attribute float aAim; varying vec2 vAt; varying float vFloor; varying vec3 vColor; varying float vAim;
    void main(){ vAt = position.xy; vFloor = floor; vColor = aColor; vAim = aAim; vec3 p = floor > 0.5 ? vec3(position.x, 0.014, position.y) : position; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0); }`,
  fragmentShader: `uniform float uSpring; uniform float uRadius; uniform float uStrength; varying vec2 vAt; varying float vFloor; varying vec3 vColor; varying float vAim;
      void main(){
        float a;
        if (vFloor > 0.5) {
          // On the floor: brightest under the opening, gone a couple of metres out.
          vec2 q = vAt / vec2(1.7, 2.4);
          a = pow(max(1.0 - dot(q, q), 0.0), 2.0) * 0.2;
        } else {
          float d = vAt.y < uSpring ? abs(abs(vAt.x) - uRadius) : abs(length(vAt - vec2(0.0, uSpring)) - uRadius);
          a = (exp(-d * 5.0) * 0.16 + exp(-d * 18.0) * 0.2) * smoothstep(-0.02, 0.5, vAt.y);
        }
        gl_FragColor = vec4(vColor, a * (0.8 + 0.6 * vAim) * uStrength);
        #include <colorspace_fragment>
      }`
};
var veilMaterial = null;
var glowMaterial = null;
function doorVeilMaterial() {
  return veilMaterial ??= new THREE43.ShaderMaterial({
    name: "nswp door veils",
    side: THREE43.DoubleSide,
    uniforms: { uTime: shared.time, uSize: { value: new THREE43.Vector2(PORTAL_WIDTH, PORTAL_HEIGHT) }, uSpring: { value: PORTAL_SPRING } },
    ...VEIL_SHADER
  });
}
function doorGlowMaterial() {
  return glowMaterial ??= new THREE43.ShaderMaterial({
    name: "nswp door lights",
    transparent: true,
    depthWrite: false,
    blending: THREE43.AdditiveBlending,
    side: THREE43.DoubleSide,
    uniforms: { uSpring: { value: PORTAL_SPRING }, uRadius: { value: PORTAL_WIDTH / 2 + 0.09 }, uStrength: { value: DOOR_GLOW_STRENGTH } },
    ...GLOW_SHADER
  });
}
var frameMaterial = null;
function doorFrameMaterial() {
  if (frameMaterial) return frameMaterial;
  const m = createAlloy(16777215, { gloss: 0.75 });
  m.name = "nswp door frames";
  m.uniforms.uTime = shared.time;
  m.vertexShader = m.vertexShader.replace("attribute vec3 tone;", "attribute vec3 aColor; attribute float aAim; varying vec3 vAccent; varying float vAimed; attribute vec3 tone;").replace("vTone = tone;", "vTone = tone; vAccent = aColor; vAimed = aAim;");
  const f = m.fragmentShader;
  if (!f.includes("uniform vec3 uAccent; ") || !f.includes("uniform float uAim; ")) throw new Error("nswp-sdk: alloy's shader changed; door-batch.ts reads its accent and aim");
  m.fragmentShader = `varying vec3 vAccent; varying float vAimed;
#define uAccent vAccent
#define uAim vAimed
${f.replace("uniform vec3 uAccent; ", "").replace("uniform float uAim; ", "")}`;
  return frameMaterial = m;
}
var wireMaterial = null;
function doorWireMaterial() {
  return wireMaterial ??= new THREE43.ShaderMaterial({
    name: "nswp door neon",
    vertexShader: `attribute vec3 aColor; varying vec3 vColor; void main(){ vColor = aColor; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec3 vColor; void main(){ gl_FragColor = vec4(vColor, 1.0);
#include <colorspace_fragment>
}`
  });
}
var Batch2 = class {
  constructor(geometry, material, name, root) {
    this.geometry = geometry;
    this.material = material;
    this.name = name;
    this.root = root;
    this.mesh = this.make(4);
    holdUntilWarm(this.mesh, { withinMs: WARM.doorsWithinMs });
    this.colors = this.mesh.geometry.getAttribute("aColor");
    this.aims = this.mesh.geometry.getAttribute("aAim");
  }
  geometry;
  material;
  name;
  root;
  mesh;
  colors;
  aims;
  box = new THREE43.Box3();
  sphere = new THREE43.Sphere();
  corner = new THREE43.Vector3();
  make(size) {
    const shape = this.geometry();
    const g = new THREE43.BufferGeometry();
    g.setIndex(shape.getIndex());
    for (const [name, attr] of Object.entries(shape.attributes)) g.setAttribute(name, attr);
    g.setAttribute("aColor", new THREE43.InstancedBufferAttribute(new Float32Array(size * 3), 3));
    g.setAttribute("aAim", new THREE43.InstancedBufferAttribute(new Float32Array(size), 1));
    const mesh = new THREE43.InstancedMesh(g, this.material, size);
    mesh.name = this.name;
    mesh.count = 0;
    mesh.visible = false;
    mesh.matrixAutoUpdate = false;
    mesh.matrixWorldAutoUpdate = false;
    mesh.userData.nswpNoHit = true;
    mesh.raycast = () => {
    };
    mesh.boundingSphere = new THREE43.Sphere();
    return mesh;
  }
  /** Room for `n`: a bigger mesh in this one's place when it is full. */
  room(n) {
    const size = this.colors.count;
    if (n <= size) return;
    let next = size;
    while (next < n) next *= 2;
    const old = this.mesh;
    this.mesh = this.make(next);
    this.colors = this.mesh.geometry.getAttribute("aColor");
    this.aims = this.mesh.geometry.getAttribute("aAim");
    old.removeFromParent();
    old.dispose();
  }
  /** These meshes, these colours and aims, drawn this frame: each buffer sent again only if it changed (`batch-put.ts`). */
  write(meshes, colors, aims) {
    const n = meshes.length;
    this.room(n);
    const mesh = this.mesh;
    if (mesh.parent !== this.root) this.root.add(mesh);
    const matrices2 = mesh.instanceMatrix.array;
    const c = this.colors.array;
    const a = this.aims.array;
    let moved = mesh.count !== n;
    let tinted2 = false;
    let aimed = false;
    for (let i = 0; i < n; i++) {
      if (batchPutMatrix(matrices2, i, meshes[i].matrixWorld.elements)) moved = true;
      const color = colors[i];
      if (batchPut3(c, i, color.r, color.g, color.b)) tinted2 = true;
      if (batchPut(a, i, aims[i])) aimed = true;
    }
    mesh.count = n;
    mesh.visible = n > 0;
    if (!n) return;
    if (tinted2) this.colors.needsUpdate = true;
    if (aimed) this.aims.needsUpdate = true;
    if (!moved) return;
    mesh.instanceMatrix.needsUpdate = true;
    const box2 = this.box.makeEmpty();
    const shape = this.geometry();
    if (!shape.boundingSphere) shape.computeBoundingSphere();
    for (let i = 0; i < n; i++) {
      this.sphere.copy(shape.boundingSphere).applyMatrix4(meshes[i].matrixWorld);
      const r = this.sphere.radius;
      box2.expandByPoint(this.corner.copy(this.sphere.center).addScalar(r));
      box2.expandByPoint(this.corner.copy(this.sphere.center).addScalar(-r));
    }
    box2.getBoundingSphere(mesh.boundingSphere);
  }
};
var KINDS = [
  { name: "nswp door veils", material: doorVeilMaterial, shape: () => veilShape ??= new THREE43.PlaneGeometry(PORTAL_WIDTH, PORTAL_HEIGHT), mesh: (d) => d.veil, color: (d) => d.veilColor },
  { name: "nswp door lights", material: doorGlowMaterial, shape: () => shapes.glow(), mesh: (d) => d.glow, color: (d) => d.glowColor },
  { name: "nswp door frames", material: doorFrameMaterial, shape: () => shapes.arch(), mesh: (d) => d.frameKind === "alloy" ? d.frame : null, color: (d) => d.veilColor },
  { name: "nswp door neon", material: doorWireMaterial, shape: () => shapes.wire(), mesh: (d) => d.frameKind === "wire" ? d.frame : null, color: (d) => d.veilColor }
];
var scenes2 = /* @__PURE__ */ new WeakMap();
var veilShape = null;
var shapes = null;
function shownIn2(mesh, scene) {
  let o = mesh;
  let top = mesh;
  for (; o; o = o.parent) {
    if (!o.visible) return false;
    top = o;
  }
  return top === scene;
}
var drawn4 = KINDS.map(() => ({ meshes: [], colors: [], aims: [] }));
function frame2(scene) {
  let own2 = scenes2.get(scene);
  if (!own2) {
    const root = new THREE43.Group();
    root.name = "nswp-door-batch";
    root.matrixAutoUpdate = false;
    root.matrixWorldAutoUpdate = false;
    root.userData.nswpNoHit = true;
    own2 = { root, batches: KINDS.map((k) => new Batch2(k.shape, k.material(), k.name, root)) };
    scenes2.set(scene, own2);
  }
  if (own2.root.parent !== scene) scene.add(own2.root);
  for (const d of drawn4) d.meshes.length = d.colors.length = d.aims.length = 0;
  for (const door of doors) {
    for (let k = 0; k < KINDS.length; k++) {
      const mesh = KINDS[k].mesh(door);
      if (!mesh || !shownIn2(mesh, scene)) continue;
      const d = drawn4[k];
      d.meshes.push(mesh);
      d.colors.push(KINDS[k].color(door));
      d.aims.push(door.aim);
    }
  }
  for (let k = 0; k < KINDS.length; k++) own2.batches[k].write(drawn4[k].meshes, drawn4[k].colors, drawn4[k].aims);
}
var run = (_renderer, scene) => frame2(scene);
function batchDoor(door, doorShapes) {
  shapes ??= doorShapes;
  doors.add(door);
}
function unbatchDoor(door) {
  doors.delete(door);
}
function noticeDoor(door, t) {
  shared.time.value = t;
  let root = door.veil;
  while (root.parent) root = root.parent;
  if (root.isScene) onSceneFrame(root, run);
}

// packages/sdk/src/door-offers.ts
var OFFER_TILE = 0.24;
var GAP3 = 0.03;
var OFFER_COLUMN_X = -(PORTAL_WIDTH / 2 + 0.34);
var FOOT2 = 0.32;
function doorOfferPlaces(count) {
  const n = Math.max(0, Math.floor(count));
  return Array.from({ length: n }, (_, i) => [OFFER_COLUMN_X, FOOT2 + (n - 1 - i) * (OFFER_TILE + GAP3), 0.05]);
}
var tileGeo = new THREE44.PlaneGeometry(OFFER_TILE, OFFER_TILE);
var TARGET = new THREE44.MeshBasicMaterial({ visible: false });
TARGET.name = "nswp offer tile (ray target)";
var OFFER_TILES_KEPT = 64;
var CELL = 128;
var SHEET = 1024;
var PER_ROW = SHEET / CELL;
var pages = [];
var tiles = /* @__PURE__ */ new Map();
var tileKey = (icon2, on2, color, pointed) => `${icon2}|${on2 ? 1 : 0}|${pointed ? 1 : 0}|${color.getHexString()}`;
function newPage() {
  const texture = new THREE44.DataTexture(null, SHEET, SHEET, THREE44.RGBAFormat, THREE44.UnsignedByteType);
  texture.colorSpace = THREE44.SRGBColorSpace;
  texture.flipY = true;
  texture.unpackAlignment = 4;
  texture.magFilter = THREE44.LinearFilter;
  texture.minFilter = THREE44.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.source.dataReady = false;
  texture.name = `nswp offer tiles page ${pages.length}`;
  texture.needsUpdate = true;
  const material = new THREE44.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false });
  material.name = "nswp offer tiles";
  material.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aRect;").replace("#include <uv_vertex>", "#include <uv_vertex>\n	vMapUv = ( mapTransform * vec3( mix( aRect.xy, aRect.zw, uv ), 1.0 ) ).xy;");
  };
  material.customProgramCacheKey = () => "nswp offer tiles, a quad an instance";
  const page = { index: pages.length, texture, material, free: Array.from({ length: PER_ROW * PER_ROW }, (_, i) => i) };
  pages.push(page);
  return page;
}
function takeCell() {
  for (const page2 of pages) if (page2.free.length) return { page: page2, cell: page2.free.shift() };
  for (const [k, t] of tiles) {
    if (t.users > 0) continue;
    tiles.delete(k);
    return { page: t.page, cell: t.cell };
  }
  const page = newPage();
  return { page, cell: page.free.shift() };
}
function takeTile(icon2, on2, color, pointed) {
  const key = tileKey(icon2, on2, color, pointed);
  let tile = tiles.get(key);
  if (tile) tiles.delete(key);
  else tile = { canvas: tileCanvas(icon2, on2, color, pointed), ...takeCell(), users: 0, sent: false };
  tile.users++;
  tiles.set(key, tile);
  return { key, tile };
}
function giveTile(key) {
  const tile = key ? tiles.get(key) : void 0;
  if (!tile) return;
  tile.users = Math.max(0, tile.users - 1);
  let idle = 0;
  for (const t of tiles.values()) if (t.users === 0) idle++;
  for (const [k, t] of tiles) {
    if (idle <= OFFER_TILES_KEPT) break;
    if (t.users > 0) continue;
    tiles.delete(k);
    t.page.free.push(t.cell);
    idle--;
  }
}
function cellUV(cell) {
  const x = cell % PER_ROW * CELL;
  const y = Math.floor(cell / PER_ROW) * CELL;
  const inset = 0.5;
  return [(x + inset) / SHEET, 1 - (y + CELL - inset) / SHEET, (x + CELL - inset) / SHEET, 1 - (y + inset) / SHEET];
}
var scratch = null;
var at = new THREE44.Vector2();
var watched2 = /* @__PURE__ */ new WeakSet();
function sendTiles(renderer, shown2) {
  const canvas = renderer.domElement;
  if (canvas && !watched2.has(canvas)) {
    watched2.add(canvas);
    canvas.addEventListener?.("webglcontextrestored", () => {
      for (const t of tiles.values()) t.sent = false;
    });
  }
  let any = false;
  for (const t of shown2) if (!t.sent) {
    any = true;
    break;
  }
  if (!any) return;
  const unsent = [...new Set(shown2)].filter((t) => !t.sent);
  if (!scratch) {
    const c = document.createElement("canvas");
    c.width = c.height = CELL;
    scratch = new THREE44.CanvasTexture(c);
    scratch.colorSpace = THREE44.SRGBColorSpace;
    scratch.flipY = true;
    scratch.generateMipmaps = false;
    scratch.minFilter = THREE44.LinearFilter;
  }
  const pen = scratch.image.getContext("2d");
  unsent.forEach((t, i) => {
    pen.clearRect(0, 0, CELL, CELL);
    pen.drawImage(t.canvas, 0, 0);
    scratch.needsUpdate = true;
    t.page.texture.mipmapsAutoUpdate = !unsent.slice(i + 1).some((o) => o.page === t.page);
    const x = t.cell % PER_ROW * CELL;
    const y = Math.floor(t.cell / PER_ROW) * CELL;
    renderer.copyTextureToTexture(scratch, t.page.texture, null, at.set(x, SHEET - y - CELL));
    t.page.texture.mipmapsAutoUpdate = true;
    t.sent = true;
  });
}
var liveColumns = /* @__PURE__ */ new Set();
var quadShape = new THREE44.PlaneGeometry(OFFER_TILE, OFFER_TILE);
var quadReach = Math.SQRT1_2 * OFFER_TILE;
var PageTiles = class {
  constructor(page, root) {
    this.page = page;
    this.root = root;
    this.mesh = this.make(16);
    this.rects = this.mesh.geometry.getAttribute("aRect");
    root.add(this.mesh);
    holdUntilWarm(this.mesh, { withinMs: WARM.doorsWithinMs });
  }
  page;
  root;
  mesh;
  rects;
  box = new THREE44.Box3();
  point = new THREE44.Vector3();
  make(size) {
    const g = new THREE44.BufferGeometry();
    g.setIndex(quadShape.getIndex());
    for (const [name, attr] of Object.entries(quadShape.attributes)) g.setAttribute(name, attr);
    g.setAttribute("aRect", new THREE44.InstancedBufferAttribute(new Float32Array(size * 4), 4));
    const mesh = new THREE44.InstancedMesh(g, this.page.material, size);
    mesh.name = "nswp offer tiles";
    mesh.count = 0;
    mesh.visible = false;
    mesh.matrixAutoUpdate = false;
    mesh.matrixWorldAutoUpdate = false;
    mesh.userData.nswpNoHit = true;
    mesh.raycast = () => {
    };
    mesh.boundingSphere = new THREE44.Sphere();
    return mesh;
  }
  /** These tiles, where these matrices put them, drawn this frame: each buffer sent again only if it changed. */
  write(at2, cells) {
    const n = at2.length;
    if (n > this.rects.count) {
      let next = this.rects.count;
      while (next < n) next *= 2;
      const old = this.mesh;
      this.mesh = this.make(next);
      this.rects = this.mesh.geometry.getAttribute("aRect");
      old.removeFromParent();
      old.dispose();
    }
    const mesh = this.mesh;
    if (mesh.parent !== this.root) this.root.add(mesh);
    const r = this.rects.array;
    const matrices2 = mesh.instanceMatrix.array;
    let moved = mesh.count !== n;
    let celled = false;
    for (let i = 0; i < n; i++) {
      if (batchPutMatrix(matrices2, i, at2[i].elements)) moved = true;
      const [u0, v0, u1, v1] = cellUV(cells[i]);
      if (batchPut4(r, i, u0, v0, u1, v1)) celled = true;
    }
    mesh.count = n;
    mesh.visible = n > 0;
    if (!n) return;
    if (celled) this.rects.needsUpdate = true;
    if (!moved) return;
    mesh.instanceMatrix.needsUpdate = true;
    const box2 = this.box.makeEmpty();
    for (let i = 0; i < n; i++) box2.expandByPoint(this.point.setFromMatrixPosition(at2[i]));
    box2.getBoundingSphere(mesh.boundingSphere);
    mesh.boundingSphere.radius += quadReach;
  }
};
var tileScenes = /* @__PURE__ */ new WeakMap();
function shownIn3(o, scene) {
  let top = null;
  for (; o; o = o.parent) {
    if (!o.visible) return false;
    top = o;
  }
  return top === scene;
}
var matrices = /* @__PURE__ */ new Map();
var spare = [];
function tilesSameAsLast(own2, scene) {
  const { numbers, things } = own2.drawnFrom;
  let n = 0;
  let k = 0;
  let same = true;
  const num = (v) => {
    if (n >= numbers.length || !Object.is(numbers[n], v)) {
      same = false;
      numbers[n] = v;
    }
    n++;
  };
  const thing = (v) => {
    if (k >= things.length || things[k] !== v) {
      same = false;
      things[k] = v;
    }
    k++;
  };
  num(pages.length);
  for (const live of liveColumns) {
    thing(live);
    thing(live.quads);
    const shown2 = shownIn3(live.column, scene);
    num(shown2 ? 1 : 0);
    if (!shown2) continue;
    const e = live.column.matrixWorld.elements;
    for (let i = 0; i < 16; i++) num(e[i]);
    for (const { at: at2, tile } of live.quads) {
      num(at2.x);
      num(at2.y);
      num(at2.z);
      thing(tile);
      thing(tile.page);
      num(tile.cell);
      if (!tile.sent) same = false;
    }
  }
  if (numbers.length !== n || things.length !== k) same = false;
  numbers.length = n;
  things.length = k;
  return same;
}
var frameTiles = (renderer, scene) => {
  let own2 = tileScenes.get(scene);
  if (!own2 && !liveColumns.size) return;
  if (!own2) {
    const root = new THREE44.Group();
    root.name = "nswp-offer-tiles";
    root.matrixAutoUpdate = false;
    root.matrixWorldAutoUpdate = false;
    root.userData.nswpNoHit = true;
    own2 = { root, pages: /* @__PURE__ */ new Map(), drawnFrom: { numbers: [], things: [] } };
    tileScenes.set(scene, own2);
  }
  if (own2.root.parent !== scene) scene.add(own2.root);
  if (tilesSameAsLast(own2, scene)) return;
  for (const m of matrices.values()) {
    spare.push(...m.at.splice(0));
    m.cells.length = 0;
  }
  const shown2 = [];
  for (const { column, quads } of liveColumns) {
    if (!shownIn3(column, scene)) continue;
    for (const { at: at2, tile } of quads) {
      let m = matrices.get(tile.page);
      if (!m) matrices.set(tile.page, m = { at: [], cells: [] });
      m.at.push((spare.pop() ?? new THREE44.Matrix4()).copy(column.matrixWorld).multiply(TRANSLATE.makeTranslation(at2.x, at2.y, at2.z)));
      m.cells.push(tile.cell);
      shown2.push(tile);
    }
  }
  sendTiles(renderer, shown2);
  for (const page of pages) {
    const m = matrices.get(page);
    let p = own2.pages.get(page);
    if (!p && !m?.at.length) continue;
    if (!p) own2.pages.set(page, p = new PageTiles(page, own2.root));
    p.write(m?.at ?? [], m?.cells ?? []);
  }
};
var TRANSLATE = new THREE44.Matrix4();
var looking = null;
var hookedScenes = /* @__PURE__ */ new WeakSet();
function lookForScenes() {
  const look2 = () => {
    let waiting = false;
    for (const { column } of liveColumns) {
      let top = column;
      while (top.parent) top = top.parent;
      if (!top.isScene) {
        waiting = true;
        continue;
      }
      if (hookedScenes.has(top)) continue;
      hookedScenes.add(top);
      onSceneFrame(top, frameTiles);
    }
    if (!waiting && looking) {
      clearInterval(looking);
      looking = null;
    } else if (waiting && !looking) looking = setInterval(look2, 250);
  };
  look2();
  queueMicrotask(look2);
}
function offerTilesOf(scene) {
  return [...tileScenes.get(scene)?.pages.values() ?? []].map((p) => p.mesh);
}
function offerTilesInfo() {
  return { drawn: tiles.size, idle: [...tiles.values()].filter((t) => t.users === 0).length };
}
function tileCanvas(icon2, on2, color, pointed) {
  const size = CELL;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const pen = canvas.getContext("2d");
  const css2 = `#${color.getHexString()}`;
  pen.fillStyle = on2 ? "rgba(6, 12, 14, 0.86)" : "rgba(6, 10, 12, 0.6)";
  pen.fillRect(0, 0, size, size);
  if (on2) {
    pen.globalAlpha = pointed ? 0.34 : 0.2;
    pen.fillStyle = css2;
    pen.fillRect(0, 0, size, size);
    pen.globalAlpha = 1;
  }
  pen.lineWidth = on2 || pointed ? 6 : 3;
  pen.strokeStyle = on2 ? css2 : pointed ? "rgba(214, 226, 236, 0.75)" : "rgba(160, 174, 186, 0.34)";
  pen.strokeRect(3, 3, size - 6, size - 6);
  const scale = size * 0.66 / 24;
  pen.translate(size * 0.17, size * 0.17);
  pen.scale(scale, scale);
  pen.lineWidth = on2 ? 2 : 1.6;
  pen.lineCap = "round";
  pen.lineJoin = "round";
  pen.strokeStyle = on2 ? pointed ? "#ffffff" : css2 : pointed ? "rgba(214, 226, 236, 0.8)" : "rgba(160, 174, 186, 0.42)";
  pen.stroke(new Path2D(ICONS[icon2]));
  return canvas;
}
function createDoorOffers(offers = [], opts = {}) {
  const color = new THREE44.Color(opts.color ?? 5032432);
  const textColor = opts.textColor ?? "#f2f3f6";
  const group = new THREE44.Group();
  group.name = "door-offers";
  const targets = [];
  let shown2 = [];
  let pointed = null;
  let label = null;
  let labelled = "";
  const column = skipWhileHidden(new THREE44.Mesh(new THREE44.BufferGeometry(), DRAWS_NOTHING));
  column.name = "offer-tiles";
  group.add(column);
  const live = { column, quads: [] };
  const drawColumn = () => {
    const quads = targets.map((t) => ({ at: t.position, tile: tiles.get(t.userData.tile) })).filter((q) => q.tile);
    live.quads = quads;
    if (quads.length) liveColumns.add(live);
    else liveColumns.delete(live);
    lookForScenes();
    const used = [...new Set(quads.map((q) => q.tile.page))].sort((a, b) => a.index - b.index);
    const position = [];
    const uv = [];
    const index = [];
    const geometry = new THREE44.BufferGeometry();
    const h = OFFER_TILE / 2;
    used.forEach((page, g) => {
      const first = index.length;
      for (const { at: at2, tile } of quads) {
        if (tile.page !== page) continue;
        const v = position.length / 3;
        const [u0, v0, u1, v1] = cellUV(tile.cell);
        position.push(at2.x - h, at2.y - h, at2.z, at2.x + h, at2.y - h, at2.z, at2.x + h, at2.y + h, at2.z, at2.x - h, at2.y + h, at2.z);
        uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
        index.push(v, v + 1, v + 2, v, v + 2, v + 3);
      }
      geometry.addGroup(first, index.length - first, g);
    });
    geometry.setAttribute("position", new THREE44.Float32BufferAttribute(position, 3));
    geometry.setAttribute("uv", new THREE44.Float32BufferAttribute(uv, 2));
    geometry.setIndex(index);
    geometry.computeBoundingSphere();
    column.geometry.dispose();
    column.geometry = geometry;
    column.visible = quads.length > 0;
  };
  const paint2 = (mesh, offer) => {
    const was = mesh.userData.tile;
    const { key } = takeTile(OFFER_ICONS[offer.id], offer.on, color, offer.id === pointed);
    giveTile(was);
    mesh.userData.tile = key;
  };
  const dropLabel = () => {
    if (!label) return;
    group.remove(label);
    label.material.map?.dispose();
    label.material.dispose();
    label = null;
    labelled = "";
  };
  const api = {
    group,
    targets,
    offerOf(object) {
      const i = object ? targets.indexOf(object) : -1;
      return i >= 0 ? shown2[i] ?? null : null;
    },
    point(offer, words = false) {
      const next = offer && shown2.some((o) => o.id === offer.id) ? offer.id : null;
      if (next !== pointed) {
        const before = pointed;
        pointed = next;
        shown2.forEach((o, i) => {
          if (o.id === before || o.id === next) paint2(targets[i], o);
        });
        drawColumn();
      }
      const say = words && next ? `${shown2.find((o) => o.id === next).name}
${shown2.find((o) => o.id === next).words}` : "";
      if (say === labelled) return;
      dropLabel();
      if (!say) return;
      label = textSprite(say, textColor, 1.5);
      label.position.set(0, 1.55, 0.4);
      label.renderOrder = 5;
      label.material.depthTest = false;
      group.add(label);
      labelled = say;
    },
    set(next) {
      const door = new Set(DOOR_OFFERS);
      const lines = next.filter((o) => door.has(o.id));
      if (lines.length === shown2.length && lines.every((o, i) => o.id === shown2[i].id && o.on === shown2[i].on)) {
        shown2 = lines;
        return;
      }
      shown2 = lines;
      for (const mesh of targets.splice(0)) {
        group.remove(mesh);
        giveTile(mesh.userData.tile);
      }
      pointed = null;
      dropLabel();
      doorOfferPlaces(shown2.length).forEach((at2, i) => {
        const mesh = skipWhileHidden(new THREE44.Mesh(tileGeo, TARGET));
        mesh.name = `offer:${shown2[i].id}`;
        mesh.position.set(...at2);
        paint2(mesh, shown2[i]);
        targets.push(mesh);
        group.add(mesh);
      });
      drawColumn();
    },
    dispose() {
      api.set([]);
      liveColumns.delete(live);
      column.geometry.dispose();
    }
  };
  api.set(offers);
  return api;
}

// packages/sdk/src/item-in-reach.ts
import { itemCoordinate as itemCoordinate3 } from "@nswp/core";
import * as THREE45 from "three";
var NOT_SHOWN = "The item you came to see isn't shown here.";
var REACH_SPOTS = [
  [-28, 1.9],
  [28, 1.9],
  [-40, 1.9],
  [40, 1.9],
  [-28, 2.5],
  [28, 2.5],
  [-52, 1.8],
  [52, 1.8],
  [-24, 3.2],
  [24, 3.2],
  // For a view this narrow and no wider: a phone held upright sees about 18 degrees to each side.
  [-12, 3.2],
  [12, 3.2],
  [-11, 3.8],
  [11, 3.8]
];
var REACH_HALF_WIDE = 0.3;
var REACH_ROOM = { floor: 0.55, fromDoors: 1.8 };
var ON_A_PLINTH = 0.9;
var PLINTH_TOP = 1;
var RAD2 = Math.PI / 180;
var halfViewOf = (camera) => Math.atan(Math.tan(camera.fov * RAD2 / 2) * camera.aspect) / RAD2;
var CARD_FROM_EDGE = 0.06;
function cardInward(deg, far, wide, halfView) {
  const [a, t] = [Math.abs(deg) * RAD2, Math.tan(halfView * RAD2)];
  const room = (far * (t * Math.cos(a) - Math.sin(a)) - CARD_FROM_EDGE - wide / 2) / (Math.cos(a) + t * Math.sin(a));
  return Math.min(Math.max(0, -room), Math.max(0, wide / 2 - 0.1));
}
function reachSpot(o) {
  const sees = o.canSee ?? o.canStand;
  const inView = ([deg, far]) => Math.abs(deg) + Math.atan(REACH_HALF_WIDE / far) / RAD2 <= (o.halfView ?? 45);
  for (const [deg, far] of [...REACH_SPOTS.filter(inView), ...REACH_SPOTS.filter((s) => !inView(s))]) {
    const a = (o.yaw + deg) * RAD2;
    const x = o.at[0] - Math.sin(a) * far;
    const z = o.at[1] - Math.cos(a) * far;
    if ((o.doors ?? []).some(([dx, dz]) => Math.hypot(dx - x, dz - z) < REACH_ROOM.fromDoors)) continue;
    const round2 = [[0, 0], ...Array.from({ length: 8 }, (_, i) => [Math.cos(i * Math.PI / 4) * REACH_ROOM.floor, Math.sin(i * Math.PI / 4) * REACH_ROOM.floor])];
    if (!round2.every(([dx, dz]) => o.canStand(x + dx, z + dz) && sees(x + dx, z + dz))) continue;
    const steps = Math.ceil(far / 0.25);
    if (Array.from({ length: steps - 1 }, (_, i) => (i + 1) / steps).every((k) => sees(o.at[0] + (x - o.at[0]) * k, o.at[1] + (z - o.at[1]) * k))) return { x, z };
  }
  return null;
}
var onlyMarker = (object) => {
  let drawn5 = false;
  object.traverse((part) => {
    const mesh = part;
    if (mesh.isMesh && ![mesh.material].flat().every((m) => m.wireframe === true)) drawn5 = true;
  });
  return !drawn5;
};
async function itemInReach(o) {
  const no = (why) => ({ ok: false, said: NOT_SHOWN, why });
  const item = itemCoordinate3(o.item);
  if (!item) return no("no item");
  if (!showsItems()) return no("items off");
  if (!o.takes(item)) return no("not taken here");
  const maker = item.split(":")[1];
  if (o.blocked?.includes(maker)) return no("blocked");
  try {
    const spot3 = reachSpot(o);
    if (!spot3) return no("no floor");
    const note = await o.items.describe(item);
    if (!note) return no("no note");
    const model = await o.items.model(note);
    if (onlyMarker(model)) return no("no model");
    if (!showsItems()) return no("items off");
    const group = new THREE45.Group();
    group.name = "nswp-item-in-reach";
    group.position.set(spot3.x, o.floor ?? 0, spot3.z);
    group.rotation.y = Math.atan2(o.at[0] - spot3.x, o.at[1] - spot3.z);
    const thing = new THREE45.Group();
    thing.name = "nswp-item-in-reach-thing";
    const [w, h, d] = note.size;
    const small = Math.max(w, h, d) <= ON_A_PLINTH;
    const facing2 = group.rotation.y / RAD2;
    let footprint = { at: [spot3.x, spot3.z], w, d, facing: facing2, height: h };
    if (small) {
      const plinth = new MeshBuilder();
      const made2 = addPlinth(plinth.at());
      footprint = { ...made2.footprint, at: [spot3.x, spot3.z], facing: facing2 };
      thing.add(plinth.build(o.material));
    }
    model.position.y += small ? PLINTH_TOP : 0;
    model.rotation.y += note.fits.includes("head") ? Math.PI - 0.5 : -0.5;
    thing.add(model);
    group.add(thing);
    const words = `${note.summary ? `${note.summary}
` : ""}Made by ${maker.slice(0, 8)}\u2026
Press it to take it.`;
    const card = o.card?.(note.title, words);
    if (card) {
      const [dx, dz, yaw] = [spot3.x - o.at[0], spot3.z - o.at[1], o.yaw * RAD2];
      const [aside, ahead] = [dx * Math.cos(yaw) - dz * Math.sin(yaw), -dx * Math.sin(yaw) - dz * Math.cos(yaw)];
      const inward = o.halfView === void 0 ? 0 : cardInward(Math.atan2(aside, ahead) / RAD2, Math.hypot(dx, dz), card.scale.x, o.halfView);
      card.position.set(-Math.sign(aside) * inward, (small ? PLINTH_TOP : 0) + h + 0.42, 0);
      group.add(card);
    }
    return { ok: true, item: note, group, thing, footprint };
  } catch {
    return no("no model");
  }
}

// packages/sdk/src/solids.ts
var BODY_RADIUS = 0.2;
var SEAT_PLACE = 0.6;
var FOOTPRINT_MOST = 50;
var finite4 = (n) => typeof n === "number" && Number.isFinite(n);
function cleanFootprint(input) {
  if (!input || typeof input !== "object") return null;
  const f = input;
  if (!Array.isArray(f.at) || f.at.length !== 2 || !f.at.every(finite4)) return null;
  if (!finite4(f.w) || !finite4(f.d) || f.w < 0.05 || f.d < 0.05 || f.w > FOOTPRINT_MOST || f.d > FOOTPRINT_MOST) return null;
  const facing2 = finite4(f.facing) ? (f.facing % 360 + 360) % 360 : 0;
  const height = finite4(f.height) && f.height > 0 ? Math.min(f.height, 100) : void 0;
  return { at: [f.at[0], f.at[1]], w: f.w, d: f.d, facing: facing2, ...height !== void 0 ? { height } : {} };
}
function cleanSeat(input) {
  if (!input || typeof input !== "object") return null;
  const s = input;
  if (!Array.isArray(s.at) || s.at.length !== 3 || !s.at.every(finite4)) return null;
  if (!finite4(s.height) || s.height < 0.1 || s.height > 1.5) return null;
  const facing2 = finite4(s.facing) ? (s.facing % 360 + 360) % 360 : 0;
  const w = finite4(s.w) && s.w > 0 && s.w <= FOOTPRINT_MOST ? s.w : void 0;
  const places = finite4(s.places) && Number.isInteger(s.places) && s.places >= 1 && s.places <= 20 ? s.places : void 0;
  return { at: [s.at[0], s.at[1], s.at[2]], facing: facing2, height: s.height, ...w !== void 0 ? { w } : {}, ...places !== void 0 ? { places } : {} };
}
function inFrame(f, x, z) {
  const a = f.facing * Math.PI / 180;
  const dx = x - f.at[0];
  const dz = z - f.at[1];
  return { x: dx * Math.cos(a) - dz * Math.sin(a), z: dx * Math.sin(a) + dz * Math.cos(a) };
}
function onFootprint(f, x, z, pad = 0) {
  const p = inFrame(f, x, z);
  return Math.abs(p.x) <= f.w / 2 + pad && Math.abs(p.z) <= f.d / 2 + pad;
}
function seatPlaces(s) {
  const n = s.places ?? Math.max(1, Math.floor((s.w ?? 0) / SEAT_PLACE + 1e-9));
  const a = s.facing * Math.PI / 180;
  const w = s.w ?? 0;
  return Array.from({ length: n }, (_, i) => {
    const across = n === 1 ? 0 : -w / 2 + w * (i + 0.5) / n;
    return { at: [s.at[0] + across * Math.cos(a), s.at[1], s.at[2] - across * Math.sin(a)], facing: s.facing };
  });
}
function createSolids() {
  const things = [];
  return {
    add(footprint) {
      const f = cleanFootprint(footprint);
      if (!f) return () => {
      };
      things.push(f);
      return () => {
        const i = things.indexOf(f);
        if (i >= 0) things.splice(i, 1);
      };
    },
    blocks(x, z, o = {}) {
      const pad = o.pad ?? BODY_RADIUS;
      return things.some((f) => (o.y === void 0 || f.height === void 0 || o.y < f.height) && onFootprint(f, x, z, pad));
    },
    get list() {
      return things;
    }
  };
}
function createSeats() {
  const seats = [];
  return {
    add(seat) {
      const s = cleanSeat(seat);
      if (!s) return () => {
      };
      seats.push(s);
      return () => {
        const i = seats.indexOf(s);
        if (i >= 0) seats.splice(i, 1);
      };
    },
    get list() {
      return seats;
    }
  };
}

// packages/sdk/src/seating.ts
import { hypot as hypot14 } from "@nswp/core";
var SEAT_TAKEN_M = 0.3;
var SEAT_NEAR_M = 3;
var SEAT_FRONT_M = 0.55;
var ROUND_M = 0.55;
function placesOf(seats) {
  return seats.flatMap((s, seat) => seatPlaces(s).map((p, place) => ({ seat, place, at: p.at, facing: p.facing })));
}
function facingStep(facing2) {
  const a = facing2 * Math.PI / 180;
  return [Math.sin(a), Math.cos(a)];
}
function taken(place, others) {
  return others.some(([x, z]) => hypot14(x - place.at[0], z - place.at[2]) <= SEAT_TAKEN_M);
}
function freePlace(seats, others, from, seat) {
  let best = null;
  let bestFar = Infinity;
  for (const p of placesOf(seats)) {
    if (seat !== void 0 && p.seat !== seat) continue;
    if (taken(p, others)) continue;
    const far = hypot14(p.at[0] - from[0], p.at[2] - from[1]);
    if (far < bestFar) {
      best = p;
      bestFar = far;
    }
  }
  return best;
}
function frontOf(place) {
  const [fx, fz] = facingStep(place.facing);
  return [place.at[0] + fx * SEAT_FRONT_M, place.at[2] + fz * SEAT_FRONT_M];
}
function routeTo(seats, place, from, clear) {
  const front = frontOf(place);
  const [fx, fz] = facingStep(place.facing);
  const seat = seats[place.seat];
  const mid = seat ? seat.at : place.at;
  if ((from[0] - mid[0]) * fx + (from[1] - mid[2]) * fz >= 0) return [front];
  const ax = fz;
  const az = -fx;
  const half = (seat?.w ?? 0) / 2 + ROUND_M;
  const nearer = (from[0] - mid[0]) * ax + (from[1] - mid[2]) * az >= 0 ? 1 : -1;
  const round2 = (side) => {
    const past = (ahead) => [mid[0] + ax * half * side + fx * ahead, mid[2] + az * half * side + fz * ahead];
    return [past(-SEAT_FRONT_M), past(SEAT_FRONT_M), front];
  };
  const way2 = round2(nearer);
  if (!clear) return way2;
  const isClear = (route) => route.every((p, i) => clear(i === 0 ? from : route[i - 1], p));
  if (isClear(way2)) return way2;
  const other = round2(-nearer);
  return isClear(other) ? other : way2;
}
function throughDoorway(a, b, halfWidth, depth = 0.25) {
  const within = (p) => Math.abs(p[0]) < halfWidth && Math.abs(p[1]) < depth;
  if (within(a) || within(b)) return true;
  if (a[1] > 0 === b[1] > 0) return false;
  const t = a[1] / (a[1] - b[1]);
  return Math.abs(a[0] + (b[0] - a[0]) * t) < halfWidth;
}
function seatWords(says) {
  const own2 = typeof says === "string" ? says.replace(/\s+/g, " ").trim().slice(0, 40) : "";
  return own2 || "Sit down";
}

// packages/sdk/src/home.ts
function addressLine(dest, category) {
  const kind = categoryWords(category);
  if (!dest.url) return kind ? `${kind} on Nostr` : "A world on Nostr";
  const chk = checkDestination(dest.url);
  if (!chk.ok) return "invalid address";
  const at2 = chk.value.registrableDomain ?? chk.value.hostname;
  return kind ? `${kind} at ${at2}` : at2;
}
var archMask = null;
function archMaskTexture() {
  if (archMask) return archMask;
  const canvas = document.createElement("canvas");
  canvas.width = 500;
  canvas.height = 700;
  const g = canvas.getContext("2d");
  const k = canvas.height / PORTAL_HEIGHT;
  g.beginPath();
  g.moveTo(0, canvas.height);
  g.lineTo(0, canvas.height - PORTAL_SPRING * k);
  g.arc(canvas.width / 2, canvas.height - PORTAL_SPRING * k, canvas.width / 2, Math.PI, 0);
  g.lineTo(canvas.width, canvas.height);
  g.closePath();
  g.fillStyle = "#ffffff";
  g.fill();
  archMask = new THREE46.CanvasTexture(canvas);
  return archMask;
}
var frameGeometry2 = null;
function archFrameGeometry() {
  if (!frameGeometry2) {
    const b = new MeshBuilder().at();
    addArchFrame(b);
    frameGeometry2 = b.geometry();
  }
  return frameGeometry2;
}
var glowGeometry = null;
function gateGlowGeometry() {
  if (glowGeometry) return glowGeometry;
  const [w, h] = [PORTAL_WIDTH + 2.6, PORTAL_HEIGHT + 1.7];
  const parts = [];
  for (const z of [0.125, -0.125]) {
    const sheet = new THREE46.PlaneGeometry(w, h);
    sheet.translate(0, h / 2 - 0.2, z);
    sheet.setAttribute("floor", new THREE46.Float32BufferAttribute([0, 0, 0, 0], 1));
    parts.push(sheet);
  }
  const [pw, pd] = [3.4, 4.8];
  const pool = new THREE46.PlaneGeometry(pw, pd);
  pool.setAttribute("floor", new THREE46.Float32BufferAttribute([1, 1, 1, 1], 1));
  parts.push(pool);
  const names = ["position", "normal", "uv", "floor"];
  const merged = new THREE46.BufferGeometry();
  for (const name of names) {
    const size = parts[0].getAttribute(name).itemSize;
    merged.setAttribute(name, new THREE46.Float32BufferAttribute(parts.flatMap((g) => Array.from(g.getAttribute(name).array)), size));
  }
  merged.setIndex(parts.flatMap((g, k) => Array.from(g.getIndex().array).map((i) => i + k * 4)));
  for (const g of parts) g.dispose();
  merged.boundingBox = new THREE46.Box3(new THREE46.Vector3(-Math.max(w, pw) / 2, -0.2, -pd / 2), new THREE46.Vector3(Math.max(w, pw) / 2, h - 0.2, pd / 2));
  merged.boundingSphere = merged.boundingBox.getBoundingSphere(new THREE46.Sphere());
  glowGeometry = merged;
  return merged;
}
function gateGlow() {
  const group = new THREE46.Group();
  const mesh = skipWhileHidden(new THREE46.Mesh(gateGlowGeometry(), DRAWS_NOTHING));
  mesh.name = "gate-glow";
  group.add(mesh);
  return { group, mesh };
}
function mainDoorLight(color, pool) {
  const glow = gateGlowGeometry();
  const n = glow.getAttribute("position").count;
  const g = new THREE46.BufferGeometry();
  const join = (name, size, extra) => new THREE46.Float32BufferAttribute([...Array.from(glow.getAttribute(name).array), ...extra], size);
  g.setAttribute("position", join("position", 3, [-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]));
  g.setAttribute("uv", join("uv", 2, [0, 0, 1, 0, 1, 1, 0, 1]));
  g.setAttribute("floor", join("floor", 1, [0, 0, 0, 0]));
  g.setAttribute("part", new THREE46.Float32BufferAttribute([...new Array(n).fill(0), 1, 1, 1, 1], 1));
  g.setIndex([...Array.from(glow.getIndex().array), n, n + 1, n + 2, n, n + 2, n + 3]);
  const box2 = glow.boundingBox.clone();
  box2.expandByPoint(new THREE46.Vector3(-1.4, MAIN_DOOR_SIGN_HEIGHT + 0.8, -1.4)).expandByPoint(new THREE46.Vector3(1.4, MAIN_DOOR_SIGN_HEIGHT + 0.8, 1.4));
  g.boundingBox = box2;
  g.boundingSphere = box2.getBoundingSphere(new THREE46.Sphere());
  const material = new THREE46.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE46.CustomBlending,
    blendSrc: THREE46.OneFactor,
    blendDst: THREE46.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE46.OneFactor,
    blendDstAlpha: THREE46.OneMinusSrcAlphaFactor,
    side: THREE46.DoubleSide,
    uniforms: {
      uColor: { value: color },
      uPool: { value: pool },
      uAim: { value: 0 },
      uSpring: { value: MAIN_DOOR_SPRING },
      uRadius: { value: PORTAL_WIDTH / 2 + 0.09 },
      uStrength: { value: DOOR_GLOW_STRENGTH },
      uSign: { value: null },
      uSignSize: { value: new THREE46.Vector2(0, 0) },
      uSignY: { value: MAIN_DOOR_SIGN_HEIGHT }
    },
    vertexShader: `attribute float floor; attribute float part; uniform vec2 uSignSize; uniform float uSignY;
      varying vec2 vAt; varying float vFloor; varying float vPart; varying vec2 vUv;
      void main(){
        vAt = position.xy; vFloor = floor; vPart = part; vUv = uv;
        if (part > 0.5) {
          // The sign: its middle over the door, its corners laid out across the view, as a sprite's are.
          vec4 mid = modelViewMatrix * vec4(0.0, uSignY, 0.0, 1.0);
          mid.xy += position.xy * uSignSize;
          gl_Position = projectionMatrix * mid;
        } else {
          vec3 p = floor > 0.5 ? vec3(position.x, 0.014, position.y) : position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      }`,
    fragmentShader: `uniform vec3 uColor; uniform vec3 uPool; uniform float uAim; uniform float uSpring; uniform float uRadius; uniform float uStrength; uniform sampler2D uSign;
      varying vec2 vAt; varying float vFloor; varying float vPart; varying vec2 vUv;
      void main(){
        if (vPart > 0.5) {
          vec4 s = texture2D(uSign, vUv);
          vec3 c = s.rgb;
          #ifdef TONE_MAPPING
            c = toneMapping(c);
          #endif
          // Covers what is behind it, as the sign's sprite did: in the output's colours first, then by how solid it is.
          gl_FragColor = vec4(linearToOutputTexel(vec4(c, 1.0)).rgb * s.a, s.a);
        } else {
          float a;
          vec3 col = uColor;
          if (vFloor > 0.5) {
            col = uPool;
            vec2 q = vAt / vec2(1.7, 2.4);
            a = pow(max(1.0 - dot(q, q), 0.0), 2.0) * 0.2;
          } else {
            float d = vAt.y < uSpring ? abs(abs(vAt.x) - uRadius) : abs(length(vAt - vec2(0.0, uSpring)) - uRadius);
            a = (exp(-d * 5.0) * 0.16 + exp(-d * 18.0) * 0.2) * smoothstep(-0.02, 0.5, vAt.y);
          }
          // Added to what is behind it, as the light always was (in the output's colours, then by how strong): no cover.
          gl_FragColor = vec4(linearToOutputTexel(vec4(col, 1.0)).rgb * a * (0.8 + 0.6 * uAim) * uStrength, 0.0);
        }
      }`
  });
  const group = new THREE46.Group();
  const mesh = new THREE46.Mesh(g, material);
  mesh.name = "gate-glow";
  group.add(mesh);
  return {
    group,
    material,
    setSign(map, w, h) {
      material.uniforms.uSign.value = map;
      material.uniforms.uSignSize.value.set(w, h);
    }
  };
}
var wireGeometry = null;
function wireFrameGeometry() {
  if (wireGeometry) return wireGeometry;
  const tube = 0.014;
  const sides = 4;
  const parts = [];
  const line = (a, b) => parts.push(new THREE46.TubeGeometry(new THREE46.LineCurve3(a, b), 1, tube, sides, false));
  const arch = (r, z) => {
    line(new THREE46.Vector3(-r, 0, z), new THREE46.Vector3(-r, PORTAL_SPRING, z));
    line(new THREE46.Vector3(r, 0, z), new THREE46.Vector3(r, PORTAL_SPRING, z));
    const arc = new THREE46.EllipseCurve(0, PORTAL_SPRING, r, r, Math.PI, 0, true);
    const head2 = new THREE46.CatmullRomCurve3(arc.getPoints(20).map((p) => new THREE46.Vector3(p.x, p.y, z)));
    parts.push(new THREE46.TubeGeometry(head2, 20, tube, sides, false));
  };
  const inner = PORTAL_WIDTH / 2;
  const outer = inner + 0.16;
  for (const z of [0.07, -0.07]) for (const r of [inner, outer]) arch(r, z);
  for (const x of [-inner, inner, -outer, outer]) line(new THREE46.Vector3(x, 5e-3, 0.07), new THREE46.Vector3(x, 5e-3, -0.07));
  for (const side of [-1, 1]) for (const z of [0.07, -0.07]) line(new THREE46.Vector3(side * inner, 5e-3, z), new THREE46.Vector3(side * outer, 5e-3, z));
  const positions = [];
  const normals = [];
  for (const g of parts) {
    const flat = g.index ? g.toNonIndexed() : g;
    positions.push(...flat.getAttribute("position").array);
    normals.push(...flat.getAttribute("normal").array);
    if (flat !== g) flat.dispose();
    g.dispose();
  }
  wireGeometry = new THREE46.BufferGeometry();
  wireGeometry.setAttribute("position", new THREE46.Float32BufferAttribute(positions, 3));
  wireGeometry.setAttribute("normal", new THREE46.Float32BufferAttribute(normals, 3));
  wireGeometry.computeBoundingBox();
  wireGeometry.computeBoundingSphere();
  return wireGeometry;
}
function createPortalGate(destination, opts = {}) {
  const main = opts.main ?? leadsToMainPlace(destination.url);
  const color = new THREE46.Color(main ? MAIN_DOOR_NEON : opts.color ?? 5032432);
  const textColor = main ? "#ffd9a6" : opts.textColor ?? "#f2f3f6";
  const height = main ? MAIN_DOOR_HEIGHT : PORTAL_HEIGHT;
  const group = new THREE46.Group();
  const wire = !main && opts.frame === "wire";
  const oneDraw = main ? mainDoorMaterial(mainDoorDetail()) : null;
  const frame3 = skipWhileHidden(new THREE46.Mesh(main ? mainDoorGeometry() : wire ? wireFrameGeometry() : archFrameGeometry(), oneDraw ?? DRAWS_NOTHING));
  const still = main ? mainDoorStill() : null;
  const plane = new THREE46.PlaneGeometry(PORTAL_WIDTH, height);
  const target = skipWhileHidden(new THREE46.Mesh(plane, main ? new THREE46.MeshBasicMaterial({ visible: false }) : DRAWS_NOTHING));
  target.name = "portal";
  target.position.y = height / 2;
  const glowColor = color.clone();
  const mainLight = main ? mainDoorLight(glowColor, new THREE46.Color(MAIN_DOOR_HYPERSPACE)) : null;
  const glow = mainLight ?? gateGlow();
  const batched = mainLight ? null : { veil: target, glow: glow.mesh, frame: frame3, frameKind: wire ? "wire" : "alloy", veilColor: color, glowColor, aim: 0 };
  if (batched) batchDoor(batched, { glow: gateGlowGeometry, arch: archFrameGeometry, wire: wireFrameGeometry });
  const glowEase = { from: color.clone(), to: color.clone(), left: 0, s: 0 };
  const offers = createDoorOffers(opts.offers ?? [], { color, textColor });
  if (main) offers.group.position.x = -0.32;
  group.add(frame3, target, glow.group, offers.group);
  let sign2 = null;
  let signMap = null;
  let said = opts.label ?? "Portal";
  let category = opts.category ?? null;
  let rating = "";
  let items = null;
  const setLabel = (label) => {
    said = label;
    const words = `${label}
${addressLine(destination, category)}${rating ? `
${rating}` : ""}${items ? `
${items}` : ""}`;
    if (mainLight) {
      const made2 = textSprite(words, textColor, 2.2, { atlas: false });
      signMap?.dispose();
      signMap = made2.material.map;
      made2.material.dispose();
      mainLight.setSign(signMap, made2.scale.x, made2.scale.y);
      return;
    }
    if (sign2 && setLabelText(sign2, words)) return;
    sign2 = textSprite(words, textColor, 2.2);
    sign2.position.set(0, PORTAL_SIGN_HEIGHT, 0);
    group.add(sign2);
  };
  setLabel(said);
  let redrawing = false;
  const redraw = () => {
    if (redrawing) return;
    redrawing = true;
    queueMicrotask(() => {
      redrawing = false;
      if (!gone) setLabel(said);
    });
  };
  let aim = 0;
  let gone = false;
  const windows = [];
  const gate = {
    group,
    target,
    destination,
    main,
    aimed: 0,
    setLabel,
    offers,
    setOffers(next) {
      offers.set(next);
    },
    setCategory(next) {
      if ((next ?? null) === category) return;
      category = next ?? null;
      redraw();
    },
    setItems(next) {
      const words = itemsWords(next ?? void 0);
      if (words === items) return;
      items = words;
      redraw();
    },
    setRating(mark) {
      const next = typeof mark === "string" ? mark.replace(/\s+/g, " ").trim().slice(0, 24) : "";
      if (next === rating) return;
      rating = next;
      redraw();
    },
    showThrough(pano, opts2 = {}) {
      const { keepPicture, ...windowOpts } = opts2;
      for (let i = windows.length - 1; i >= 0; i--) if (windows[i].parent !== target) windows.splice(i, 1);
      batchPortalWindows(archMaskTexture());
      const through = createPortalWindow(plane, pano, { ...windowOpts, mask: archMaskTexture() });
      if (keepPicture) through.userData.keepPicture = true;
      if (main) through.material.visible = false;
      through.position.z = 4e-3;
      target.add(through);
      windows.push(through);
      return through;
    },
    setGlow(next, o = {}) {
      if (gone || main) return;
      const to = next === null ? color : new THREE46.Color(next);
      const s = Math.max(0, o.fade ?? DOOR_GLOW_FADE_S);
      glowEase.from.copy(glowColor);
      glowEase.to.copy(to);
      glowEase.s = s;
      glowEase.left = s;
      if (s === 0) glowColor.copy(to);
    },
    get glowColor() {
      return `#${glowColor.getHexString()}`;
    },
    update(t, dt) {
      if (gone) return;
      if (glowEase.left > 0) {
        glowEase.left = Math.max(0, glowEase.left - Math.max(0, dt));
        const k = 1 - glowEase.left / glowEase.s;
        glowColor.copy(glowEase.from).lerp(glowEase.to, k * k * (3 - 2 * k));
      }
      aim += (gate.aimed - aim) * Math.min(1, dt * 12);
      if (batched) {
        batched.aim = aim;
        noticeDoor(batched, t);
      }
      if (oneDraw && mainLight) {
        if (still && !still()) oneDraw.uniforms.uHyperTime.value += Math.max(0, Math.min(dt, 0.1));
        oneDraw.uniforms.uAim.value = aim;
        mainLight.material.uniforms.uAim.value = aim;
        oneDraw.uniforms.uTime.value = t;
      }
    },
    dispose() {
      if (gone) return;
      gone = true;
      group.removeFromParent();
      if (sign2) {
        sign2.material.map?.dispose();
        sign2.material.dispose();
      }
      if (batched) unbatchDoor(batched);
      oneDraw?.dispose();
      plane.dispose();
      mainLight?.material.dispose();
      signMap?.dispose();
      if (mainLight) mainLight.group.children[0].geometry.dispose();
      offers.dispose();
      if (main) target.material.dispose();
      for (const w of windows) {
        const material = w.material;
        for (const u of Object.values(material.uniforms ?? {}))
          if (u.value instanceof THREE46.Texture && u.value !== archMask && !u.value.userData.shared && !(w.userData.keepPicture && (u.value === material.uniforms.pano?.value || u.value === material.uniforms.soft?.value))) u.value.dispose();
        material.dispose();
      }
      windows.length = 0;
    }
  };
  return gate;
}
function wrapText2(text, perLine) {
  const lines = [];
  let line = "";
  for (const word of text.split(/\s+/)) {
    if (line && (line + " " + word).length > perLine) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines.slice(0, 8).join("\n");
}
async function hangPicture(url, sha256, picture, maxW, maxH) {
  try {
    if (!mayFetchUnasked(url)) return;
    const res = await fetch(url, { credentials: "omit", referrerPolicy: "no-referrer", redirect: "error" });
    if (!res.ok || Number(res.headers.get("content-length") ?? "0") > LAYOUT_LIMITS.pictureBytes) return;
    const bytes = new Uint8Array(await res.arrayBuffer());
    if (!checkPictureBytes(sha256, bytes)) return;
    const image = new Image();
    image.src = URL.createObjectURL(new Blob([bytes]));
    await image.decode();
    const texture = new THREE46.Texture(image);
    texture.colorSpace = THREE46.SRGBColorSpace;
    texture.needsUpdate = true;
    const fit = Math.min(maxW / image.naturalWidth, maxH / image.naturalHeight);
    picture.scale.set(image.naturalWidth * fit / maxW, image.naturalHeight * fit / maxH, 1);
    picture.material = new THREE46.MeshBasicMaterial({ map: texture });
  } catch {
  }
}
var haloLook = {
  paint(canvas) {
    canvas.width = 128;
    canvas.height = 128;
    const g = canvas.getContext("2d");
    const fade = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    fade.addColorStop(0, "rgba(255,255,255,0.9)");
    fade.addColorStop(0.18, "rgba(255,255,255,0.32)");
    fade.addColorStop(0.5, "rgba(255,255,255,0.07)");
    fade.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = fade;
    g.fillRect(0, 0, 128, 128);
  },
  shape() {
  }
};
var haloShared = null;
function haloPicture() {
  if (!haloShared) {
    const canvas = document.createElement("canvas");
    haloLook.paint(canvas, "halo");
    haloShared = new THREE46.CanvasTexture(canvas);
  }
  return haloShared;
}
function createHalo(color, size) {
  const halo = makeLabel("halo", haloLook, { color, transparent: true, depthWrite: false, blending: THREE46.AdditiveBlending });
  halo.scale.setScalar(size);
  return halo;
}
function buildRoom(layout, b) {
  if (layout.room.template !== "hall") return;
  const W3 = 16;
  const D = 14;
  const H3 = 4.5;
  const mid = -D / 2 + 5;
  addWall(b.at([0, 0, mid - D / 2 - 0.1]), W3 + 0.6, H3);
  addWall(b.at([-W3 / 2 - 0.1, 0, mid], 90), D, H3);
  addWall(b.at([W3 / 2 + 0.1, 0, mid], -90), D, H3);
}
function buildItem(p, layout, b, soft, opts, portals, index, made2) {
  const accent = new THREE46.Color(layout.room.accent);
  const textColor = opts.textColor ?? "#f2f3f6";
  const g = new THREE46.Group();
  b.at(p.position, p.rotation);
  if (p.source === "published") {
    const box2 = new THREE46.LineSegments(new THREE46.EdgesGeometry(new THREE46.BoxGeometry(0.5, 0.5, 0.5)), new THREE46.LineBasicMaterial({ color: accent }));
    box2.position.y = 0.25;
    g.add(box2);
    return g;
  }
  switch (p.type) {
    case "frame": {
      const W3 = 1.2;
      const H3 = 0.9;
      addPictureFrame(b, W3, H3);
      const picture = new THREE46.Mesh(new THREE46.PlaneGeometry(W3, H3), new THREE46.MeshBasicMaterial({ color: 857632 }));
      picture.position.z = 0.012;
      g.add(picture);
      void hangPicture(p.args[0], p.args[1], picture, W3, H3);
      return g;
    }
    case "portal": {
      const target = portalTarget(p.args[0]);
      if (!target) return null;
      const destination = "url" in target ? { url: target.url } : { naddr: encodeNaddr({ kind: WORLD_KIND2, pubkey: target.pubkey, identifier: target.d, relays: (opts.relays ?? []).slice(0, 2) }) };
      const gate = createPortalGate(destination, { label: p.args[1] || ("url" in target ? "Portal" : target.d), color: accent, textColor });
      g.add(gate.group);
      portals.push(gate);
      return g;
    }
    case "note": {
      g.add(textSprite(wrapText2(p.args[0], 30), textColor, 2.2));
      return g;
    }
    case "plant":
      made2.solids.push(addPlant(b, soft, index + 1).footprint);
      return null;
    case "lamp": {
      made2.solids.push(addLamp(b).footprint);
      const halo = createHalo(accent, 1.5);
      halo.position.y = 1.64;
      const disc = new THREE46.Mesh(new THREE46.CircleGeometry(2.6, 40), new THREE46.MeshBasicMaterial({ map: haloPicture(), color: accent, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE46.AdditiveBlending }));
      disc.rotation.x = -Math.PI / 2;
      disc.position.y = 0.012;
      g.add(halo, disc);
      return g;
    }
    case "bench": {
      const bench = addBench(b, soft);
      made2.solids.push(bench.footprint);
      made2.seats.push(bench.seat);
      return null;
    }
    case "table":
      made2.solids.push(addTable(b, soft).footprint);
      return null;
    case "plinth":
      made2.solids.push(addPlinth(b).footprint);
      return null;
    default:
      return null;
  }
}
function createHome(layout, opts = {}) {
  const group = new THREE46.Group();
  group.name = `home:${layout.d}`;
  const accent = new THREE46.Color(layout.room.accent);
  const ground = new THREE46.Color(layout.room.color);
  if (opts.lights !== false) {
    group.add(new THREE46.HemisphereLight(16777215, ground, 0.9));
    const key = new THREE46.DirectionalLight(16777215, 0.8);
    key.position.set(3, 9, 5);
    group.add(key);
  }
  const environment = opts.environment === false ? null : createEnvironment(accent, { ground });
  if (environment) group.add(environment.group);
  const b = new MeshBuilder();
  b.tone = metalTone(ground);
  const soft = b.tone.clone().lerp(accent, 0.03);
  buildRoom(layout, b);
  if (layout.room.template === "open") {
    const edge2 = new THREE46.Mesh(new THREE46.RingGeometry(11.94, 12, 96), new THREE46.MeshBasicMaterial({ color: accent }));
    edge2.rotation.x = -Math.PI / 2;
    edge2.position.y = 0.012;
    group.add(edge2);
  }
  const portals = [];
  let markers = 0;
  const made2 = { solids: [], seats: [] };
  layout.items.forEach((p, i) => {
    const object = buildItem(p, layout, b, soft, opts, portals, i, made2);
    if (p.source === "published") markers++;
    if (!object) return;
    object.position.set(...p.position);
    object.rotation.y = THREE46.MathUtils.degToRad(p.rotation);
    group.add(object);
  });
  let alloy = null;
  if (b.triangles > 0) {
    alloy = createAlloy(accent, { ground, gloss: 0.55 });
    group.add(b.build(alloy));
  }
  return {
    group,
    portals,
    markers,
    solids: made2.solids,
    seats: made2.seats,
    update(t, dt) {
      environment?.update(t);
      alloy?.tick(t);
      for (const gate of portals) gate.update(t, dt);
    }
  };
}

export {
  handsOff,
  heardPad,
  keepHandsOff,
  createPerformanceMonitor,
  turnVisitor,
  turnAbout,
  headYaw,
  faceAsMeant,
  voiceRanges,
  speechVoice,
  createChimera,
  createGameHud,
  readingPlace,
  createConsole,
  GRAB_MARK,
  createGrabMark,
  ATLAS_PAGE,
  AtlasLabel,
  labelAtlas,
  setLabelText,
  WARM,
  warmPrograms,
  warmedInPieces,
  holdUntilWarm,
  heldUntilWarm,
  arrivalWaits,
  onArrivalTimed,
  skipWhileHidden,
  freshAction,
  drawCauses,
  watchFrames,
  worldLog,
  AGENTS_ROW,
  agentsAction,
  VR_WAY_TABS,
  addVrWayControls,
  createFigure,
  heldModelOn,
  HELD_TAG,
  heldTagLines,
  createHeldTag,
  HELD_HOLD,
  HELD_HOLD_TOUCH,
  HELD_NUDGE_MOST,
  HELD_SMALLEST,
  partOnView,
  clearParts,
  HELD_OVER,
  isDrawnOver,
  drawnOver,
  withinBudget,
  fitToSize,
  createItems,
  overHatLimits2 as overHatLimits,
  runInBox,
  paintHealth,
  createPlay,
  createRoomIds,
  textSprite,
  speechSprite,
  createPresence,
  createMessages,
  addMessagingControls,
  addRoomControls,
  pictureAverage,
  createLookPreview,
  LOOK_BESIDE_GAP,
  addLookEditor,
  STILL_CHECK_EVERY,
  keepStill,
  RUN_PAST,
  STICK_REST,
  PAD_SIZES,
  createTouchPad,
  GROUND,
  createEnvironment,
  leadsToMainPlace,
  mainDoorDetail,
  mainDoorFrameGeometry,
  hyperspaceMaterial,
  OFFER_TILE,
  OFFER_COLUMN_X,
  doorOfferPlaces,
  OFFER_TILES_KEPT,
  offerTilesOf,
  offerTilesInfo,
  createDoorOffers,
  NOT_SHOWN,
  REACH_SPOTS,
  REACH_ROOM,
  halfViewOf,
  reachSpot,
  itemInReach,
  MAIN_DOOR_SPOTS,
  MAIN_DOOR_ROOM,
  centrepieceSetting,
  mainDoorSetting,
  mainDoorCandidates,
  mainDoorTries,
  mainDoorSpot,
  GLOW_WALL_HEIGHT,
  GLOW_WALL_COLOR,
  GLOW_WALL_LANE,
  GLOW_WALL_DENSITY,
  GLOW_WALL_FADE,
  GLOW_RUN_SHORTEST,
  GLOW_MOTES_MOST,
  createGlowWalls,
  BODY_RADIUS,
  SEAT_PLACE,
  FOOTPRINT_MOST,
  cleanFootprint,
  cleanSeat,
  inFrame,
  onFootprint,
  seatPlaces,
  createSolids,
  createSeats,
  SEAT_TAKEN_M,
  SEAT_NEAR_M,
  SEAT_FRONT_M,
  placesOf,
  facingStep,
  taken,
  freePlace,
  frontOf,
  routeTo,
  throughDoorway,
  seatWords,
  archFrameGeometry,
  gateGlowGeometry,
  wireFrameGeometry,
  createPortalGate,
  createHalo,
  createHome,
  HALL_DOORS_MOST,
  HALL_PICTURES_MOST,
  HALL_PICTURE_SIZE,
  HALL_PICTURES_KEPT,
  HALL_GATES_KEPT,
  HALL_WORDS,
  hallMayShow,
  HALL_WALL_X,
  HALL_WALLS_PAST_END,
  hallPicturesInfo,
  createDoorHall,
  createDoorRatings,
  HALL_SECTION,
  SITE_CHECK_KEPT_MS,
  checkHallDoor,
  followHall,
  createEarlyGrabs,
  readPad,
  DEFAULT_COMFORT,
  CASUAL_COMFORT,
  INTENSE_COMFORT,
  isIntense,
  WORLD_PART_STOPPED,
  FRAME_GUARD_SAYS,
  createFrameGuard,
  createXrInput,
  WORLD_BODIES_MOST,
  worldPlay,
  PANEL_LOOKS,
  PANEL_LIMITS,
  LIBRARY_LIMITS,
  createLibrary,
  createPanels,
  addPanelControls,
  createFloorMarks,
  doorRow,
  doorArcStep,
  doorsOnArc,
  doorsTooClose,
  JUMP_HEIGHT,
  JUMP_GRAVITY,
  JUMP_SPEED,
  createJump,
  addJump,
  viewScale,
  DOOR_STAYED,
  fromDoorway,
  stepOutOfDoor,
  createScores,
  addScoreControls,
  worldBagAdd,
  offerItemFor,
  createItemPreviews,
  addBagControls2 as addBagControls,
  TAP_MS,
  addItemControls,
  ordinal,
  someOf,
  worldPersonLines,
  createAchievements,
  addAchievementControls,
  publishLook,
  publishItem,
  CARD,
  CHAMBER_ORDER,
  SIGN,
  laySign,
  createChamber,
  createCrossing,
  DETAILS,
  markdownToText,
  priceWords,
  costWords,
  detailsFacts,
  layDetails,
  detailsAt,
  fetchWorldFile,
  detailsHeadsetPlace,
  detailsFlatPlace,
  createDetailsPanel,
  takePicture,
  takeSelfie,
  canRecord,
  recordClip,
  addCameraControls,
  WALK_AWAY,
  OPENING_MS,
  CLICK_AFTER_MS,
  ENDED_STAYS_S,
  lineSeconds,
  TALK_PANEL,
  TALK_HINT,
  talkLines,
  talkHeardFrom,
  addTalk,
  createPortalThreshold,
  createPortalProbe,
  createPortalWalk,
  capturePanorama,
  decodePanorama,
  panoramaTexture,
  PORTAL_PICTURE_FADE_S,
  PORTAL_WATER,
  PORTAL_SOFT_WATER,
  setPortalPicture,
  portalPictureShown,
  ripplePortal,
  glassPassage,
  windowFragment,
  createPortalWindow,
  whenWindowDrawn,
  portalWindowNow,
  addViewControls
};
