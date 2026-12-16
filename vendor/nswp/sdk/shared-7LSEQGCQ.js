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
} from "./shared-D2I4EASO.js";
import {
  OFFER_ICONS,
  addDoorControls,
  corners,
  gauge,
  guestHere,
  offerSignIn,
  pigments,
  signInFirst,
  signInHere
} from "./shared-VUZODNW7.js";
import {
  LiveKeys,
  TextEntry,
  createVoice,
  keyAt,
  markComingBack,
  placeKeys,
  placeLiveKeys,
  wasRefreshed
} from "./shared-OWXL2DL4.js";
import {
  LEVEL_WORDS,
  MUSIC_DUCK,
  MUSIC_RANGE,
  OTHERS_STEPS,
  STRIDE,
  drawnAtOwnSize,
  fileStore,
  keepElsewhere,
  keepSize,
  keepsElsewhere,
  keptSize,
  levelStep,
  musicFade,
  musicToHear,
  nextLevel,
  onOwnSizeChange,
  saveFile,
  setKeptElsewhere,
  sizeSwitch,
  stepsHeard
} from "./shared-YLPSXEBY.js";
import {
  FAINT_KEY,
  MARK,
  SHEET_LOOK,
  paintMark,
  scrollMore,
  skinOf
} from "./shared-5QBWNRCJ.js";
import {
  RUN,
  addDeskControls,
  arrivesUnseen,
  chatSwitch,
  dotsBetween,
  hasMouse,
  mayAskHowTheyMove,
  modelsSwitch,
  onModelsChange,
  picturesSwitch,
  setAimScale,
  showsModels,
  unseenSwitch,
  watchFov
} from "./shared-3W6VF3GT.js";
import {
  DEFAULT_THEME,
  FEED_LIMITS,
  ICONS,
  MEAN_REACH,
  addViewCover,
  ago,
  archSwaps,
  chatParts,
  controlsOf,
  createHeldButton,
  keepAboveBars,
  loadPicture,
  loadPictureDots,
  onChatChange,
  onPicturesChange,
  plainPress,
  resolveTheme,
  rgb,
  sayStays,
  sayWhole,
  showsChat,
  showsPictures,
  viewCovers,
  wrapWords
} from "./shared-HNOBJK4Z.js";
import {
  ITEM_BUDGET,
  VALUE_EVERY_MS,
  VALUE_MEMBERS,
  addBagControls,
  arrival,
  createItemStore,
  devicesOut,
  fetchByHashSaying,
  fileFaultLine,
  mayHold,
  mayWear,
  namedHere,
  onFileHostsChange,
  ownHostsOnly,
  portal,
  refusedWords,
  room,
  scriptAllowed,
  setOwnHostsOnly,
  showsItems,
  tellRefused,
  valueJson,
  valueName,
  valueWord
} from "./shared-743L2I3B.js";
import {
  askOwn,
  askWell,
  createNoAnswer,
  foundRelays,
  learnFrom,
  relayBackup,
  relaysOf,
  sendWell
} from "./shared-BLLATBJB.js";
import {
  mayFetchUnasked
} from "./shared-W7K55XR5.js";
import {
  leavingOnPurpose
} from "./shared-BH2M6AY3.js";
import {
  fullscreenAction,
  holdFullscreen
} from "./shared-DONHRLAS.js";
import {
  arrivedSettings,
  askClientForMic,
  askClientForSignIn,
  clientRoomWord,
  clientSignsInAt,
  clientSpokeMenu,
  copiedRefused,
  currentForm,
  making,
  mayShareScreen,
  micLentHere,
  onClientScreen,
  onClientSignIn,
  reportSettings,
  savesWait,
  screenNotHere,
  sent
} from "./shared-GREYRXEQ.js";

// packages/sdk/src/home.ts
import * as THREE38 from "three";
import { categoryWords, itemsWords, checkDestination as checkDestination2, checkPictureBytes, encodeNaddr, LAYOUT_LIMITS, portalTarget, WORLD_KIND as WORLD_KIND3 } from "@nswp/core";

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
    const count2 = 5 + Math.floor(rand() * 4);
    for (let i = 1; i < count2; i++) {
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
  const SHOW2 = "float show(float phase, float t){ return smoothstep(0.1, 0.75, sin(t * 0.045 + phase * 6.2831) * 0.5 + 0.5); }";
  const VERT = "vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww;";
  const common = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false };
  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(lines, 3));
  lineGeometry.setAttribute("data", new THREE.Float32BufferAttribute(lineData, 2));
  const lineMaterial = new THREE.ShaderMaterial({
    ...common,
    uniforms: { uAccent: { value: glow }, uTime: { value: 0 } },
    vertexShader: `attribute vec2 data; varying vec2 vData; varying float vUp; void main(){ vData = data; vUp = position.y; ${VERT} }`,
    fragmentShader: `uniform vec3 uAccent; uniform float uTime; varying vec2 vData; varying float vUp; ${SHOW2}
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
    fragmentShader: `uniform vec3 uAccent; uniform float uTime; varying vec2 vData; varying float vUp; ${SHOW2}
      void main(){
        float d = length(gl_PointCoord - 0.5);
        float on = show(vData.y, uTime) * smoothstep(0.2, 0.45, vUp);
        float a = smoothstep(0.16, 0.06, d) + smoothstep(0.5, 0.1, d) * 0.22;
        gl_FragColor = vec4(mix(uAccent, vec3(1.0), 0.5), a * on * (0.55 + 0.45 * vData.x));
        #include <colorspace_fragment>
      }`
  });
  const group = new THREE.Group();
  const drawn3 = [new THREE.LineSegments(lineGeometry, lineMaterial), new THREE.Points(nodeGeometry, nodeMaterial)];
  for (const o of drawn3) {
    o.frustumCulled = false;
    o.renderOrder = -9;
    o.onBeforeRender = (renderer) => {
      nodeMaterial.uniforms.uPixels.value = renderer.getPixelRatio();
    };
  }
  group.add(...drawn3);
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
function bakePlaced(parts) {
  const names = Object.keys(parts[0].geometry.attributes);
  let count2 = 0;
  for (const { geometry, at: at3 } of parts) count2 += geometry.attributes.position.count * at3.length;
  const out = new THREE.BufferGeometry();
  const arrays = {};
  for (const name of names) {
    const size = parts[0].geometry.attributes[name].itemSize;
    arrays[name] = new Float32Array(count2 * size);
    out.setAttribute(name, new THREE.BufferAttribute(arrays[name], size));
  }
  const v = new THREE.Vector3();
  const turn3 = new THREE.Matrix3();
  let base = 0;
  for (const { geometry, at: at3 } of parts) {
    const n = geometry.attributes.position.count;
    for (const m of at3) {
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
    }
  }
  out.computeBoundingSphere();
  return out;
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
  if (opts.skyline !== false) {
    const rand = seeded(20261117 + seed);
    const alloy = createAlloy(glow, { ground, gloss: 0.6, speed: 0.25, reach: 5 });
    ticking.push(alloy);
    const shapes = skylineShapes();
    const each = shapes.towers.map(() => []);
    const snap = (n) => Math.round(n / 2) * 2;
    const up = new THREE.Vector3(0, 1, 0);
    const place = (out, w, h) => {
      const angle = rand() * Math.PI * 2;
      const kind = Math.floor(rand() * shapes.towers.length);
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
    const skyline = new THREE.Mesh(
      bakePlaced([...shapes.towers.map((shape, k) => ({ geometry: shape.geometry(), at: each[k] })), { geometry: shapes.arch.geometry(), at: archAt }]),
      alloy
    );
    skyline.name = "skyline";
    skyline.frustumCulled = false;
    skyline.userData.nswpNoHit = true;
    skyline.userData.nswpFar = true;
    group.add(skyline);
  }
  if (opts.dust !== false) {
    const rand = seeded(7 + seed);
    const N = 320;
    const at3 = new Float32Array(N * 3);
    const phase = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const a = rand() * Math.PI * 2;
      const r = 2 + rand() * 30;
      at3.set([Math.cos(a) * r, 0.2 + rand() * rand() * 8, Math.sin(a) * r], i * 3);
      phase[i] = rand();
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(at3, 3));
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
      float hash(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
      void main(){
        // The opening: straight sides, then the round head.
        vec2 p = vec2(vP.x, vP.y + uH * 0.5);
        float half_ = ${(PORTAL_WIDTH / 2).toFixed(3)};
        float d = p.y < uSpring ? half_ - abs(p.x) : half_ - length(p - vec2(0.0, uSpring));
        if (d < 0.0) discard;
        // The eye's line through this point, with the tunnel running away from the eye, whichever side it is on.
        vec3 D = normalize(vP - vEye);
        float into = abs(D.z) + 1e-4;
        vec2 o = vec2(p.x, p.y - uH * 0.5); // from the tunnel's axis, at the middle of the opening
        vec2 dxy = D.xy;
        vec3 c = uBlue * 0.05;
        float a = dot(dxy, dxy) + 1e-6;
        for (int i = 0; i < 3; i++) {
          if (float(i) >= uLayers) break;
          float fi = float(i);
          float R = 1.5 + fi * 0.75;
          float b = dot(o, dxy);
          float cc = dot(o, o) - R * R;
          float t = (-b + sqrt(max(b * b - a * cc, 0.0))) / a;
          vec2 q = o + dxy * t;
          float w = t * into; // how deep into the tunnel it meets this wall
          float ang = atan(q.y, q.x) / 6.2831853 + 0.5;
          float N = 70.0 + fi * 40.0;
          float cell = floor(ang * N);
          float h = hash(cell + fi * 101.0);
          float across = abs(fract(ang * N) - 0.5);
          float line = smoothstep(0.18, 0.0, across);
          float seg = fract(w * (0.07 + 0.05 * h) + uTime * (0.55 + 0.6 * h) + h * 9.0);
          float streak = smoothstep(0.42, 0.0, seg) * smoothstep(0.0, 0.03, seg) * step(0.35, h);
          float fade = exp(-w * 0.045) * smoothstep(0.0, 1.2, w);
          vec3 tint = mix(uBlue * 1.25, vec3(0.85, 0.94, 1.0), streak * streak * 0.6 + 0.1 * h);
          c += tint * line * streak * fade * (1.1 - fi * 0.22);
          // A haze of the same blue along each wall, so the tunnel reads as a place between the streaks.
          c += uBlue * 0.05 * fade * (1.0 - fi * 0.3);
        }
        // Far away, down the axis: a dark heart with a few still stars.
        float far = 1.0 - smoothstep(0.0, 0.35, length(dxy) / into);
        vec2 sp = D.xy / into * 45.0;
        vec2 sc = floor(sp);
        float star = step(0.9, hash(sc.x + sc.y * 57.0)) * smoothstep(0.12, 0.0, length(fract(sp) - 0.5));
        c = mix(c, vec3(0.0, 0.005, 0.02) + star * vec3(0.55, 0.7, 1.0) * 0.5, far * 0.85);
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
  const frame2 = mainDoorFrameGeometry();
  const n = frame2.getAttribute("position").count;
  const w = PORTAL_WIDTH / 2;
  const h = MAIN_DOOR_HEIGHT;
  const plane = [-w, 0, 0, w, 0, 0, w, h, 0, -w, 0, 0, w, h, 0, -w, h, 0];
  const join = (name, size, extra) => {
    const was = frame2.getAttribute(name).array;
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
  let asked2 = -Infinity;
  let still = false;
  return () => {
    const now = typeof performance !== "undefined" ? performance.now() : Date.now();
    if (now - asked2 > 1e3) {
      asked2 = now;
      try {
        still = !resolveTheme().motion;
      } catch {
        still = false;
      }
    }
    return still;
  };
}

// packages/sdk/src/three.ts
import * as THREE35 from "three";
import { KIT_VERSION, startMeter } from "@nswp/core";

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
  const at3 = rig.localToWorld(new THREE3.Vector3(head2.position.x, head2.position.y, head2.position.z));
  turnAbout(rig, at3, -yaw);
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
  let timer;
  const audible = () => ctx.state === "running" && mix.audible();
  function retire() {
    clearTimeout(timer);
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
    timer = setTimeout(fail, 6e3);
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
        clearTimeout(timer);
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
import { CanvasTexture, Mesh as Mesh2, MeshBasicMaterial, PlaneGeometry as PlaneGeometry2, SRGBColorSpace, LinearFilter } from "three";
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
  "@media(max-height:500px){:host{inset:68px 80px 82px;font-size:11px}:host([data-preview]){inset:6px min(430px,55vw) 78px 5px;height:auto}article{padding:4px 9px}}"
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
      const box = el.getRootNode().host.getBoundingClientRect();
      move(
        piece.id,
        corners[(e.clientY > box.y + box.height / 2 ? 2 : 0) + (e.clientX > box.x + box.width / 2 ? 1 : 0)]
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
  let panel, ctx, signature = "";
  function hide() {
    if (!host.hidden) host.hidden = true;
    if (panel) panel.visible = false;
  }
  function destroy() {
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
      if (!lines.length) {
        if (panel) panel.visible = false;
        return;
      }
      if (!panel) {
        const canvas = document.createElement("canvas");
        canvas.width = 448;
        canvas.height = 192;
        ctx = canvas.getContext("2d");
        const texture = new CanvasTexture(canvas);
        texture.colorSpace = SRGBColorSpace;
        texture.generateMipmaps = false;
        texture.minFilter = LinearFilter;
        panel = new Mesh2(
          new PlaneGeometry2(0.21, 0.09),
          new MeshBasicMaterial({
            map: texture,
            transparent: true,
            depthTest: false,
            depthWrite: false,
            toneMapped: false,
            fog: false
          })
        );
        panel.name = "game-wrist";
        panel.renderOrder = 29;
        arm.add(panel);
      }
      panel.visible = true;
      const key = lines.map(({ p, v }) => p.id + v.text).join("|");
      if (signature === key) return;
      signature = key;
      const g = ctx;
      g.clearRect(0, 0, 448, 192);
      g.fillStyle = "#102825";
      g.beginPath();
      g.roundRect(0, 192 - lines.length * 64, 448, lines.length * 64, 22);
      g.fill();
      lines.forEach(({ p, v }, i) => {
        const y = 192 - 64 * (lines.length - i);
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

// packages/sdk/src/menu-drawing.ts
var S = SHEET_LOOK.text.size;
var LH = SHEET_LOOK.text.line;
var skinNow = { roundness: 1, font: SHEET_LOOK.text.family, iconWeight: 1, size: 1, typed: false };
function useSkin(view, piece) {
  const v = view.looks ? skinOf(view.looks, piece, view.theme) : { colours: {} };
  skinNow = { roundness: v.roundness ?? 1, font: v.font ?? SHEET_LOOK.text.family, iconWeight: v.iconWeight ?? 1, size: v.size ?? 1, typed: v.font !== void 0 };
  return { accent: v.colours.accent ?? view.theme.accent, ink: v.colours.ink ?? view.theme.ink, glass: v.colours.glass ?? view.theme.glass, warn: v.colours.warn ?? view.theme.warn };
}
var font = (scale, size = 1, weight = 500, mono = false) => `${skinNow.typed && !mono ? Math.max(weight, 600) : weight} ${size * S * scale}px ${mono ? SHEET_LOOK.text.mono : skinNow.font}`;
function wrapWords2(measure, text, f, width) {
  const out = [];
  for (const para of String(text).split("\n")) {
    let line = "";
    for (const word of para.split(/ +/)) {
      const next = line ? `${line} ${word}` : word;
      if (!line || measure(next, f) <= width + 0.01) line = next;
      else {
        out.push(line);
        line = word;
      }
    }
    out.push(line);
  }
  return out;
}
var unreachable = (kind) => {
  throw new Error(`the headset's menu doesn't draw a row of kind ${String(kind)}`);
};
function kindLaid(item) {
  switch (item.kind) {
    case "button":
    case "copy":
    case "save":
      return item.tone === "primary" ? "full" : "half";
    case "swatch":
    case "tile":
      return "run";
    case "line":
    case "field":
    case "file":
    case "slider":
      return "full";
    default:
      return unreachable(item.kind);
  }
}
var SAYS_MOST_LINES = 4;
function rowParts(measure, scale, item, w) {
  const P = SHEET_LOOK.row;
  const icon2 = item.icon ? SHEET_LOOK.text.icon * S * scale : 0;
  const state = item.on === null ? 0 : measure(item.on ? "On" : "Off", font(scale, P.state));
  const key = item.key ? Math.max(1.6 * 0.82 * S * scale, measure(item.key, font(scale, 0.82, 400, true)) + 10) : 0;
  const room2 = w - 2 - 2 * P.pad[1] - (icon2 ? icon2 + P.gap : 0) - (state ? state + P.gap : 0) - (key ? key + P.gap : 0);
  const lines = wrapWords2(measure, item.label, font(scale), room2);
  const h = Math.max(P.height, 2 + 2 * P.pad[0] + Math.max(icon2, lines.length * S * scale * LH));
  return { lines, h, icon: icon2, state, key };
}
function layRows(o, s, scale, inner) {
  const m = o.measure;
  const two = (o.width ?? SHEET_LOOK.sheet.wide) >= SHEET_LOOK.sheet.wide;
  const gap = SHEET_LOOK.rows.gap;
  const colW = two ? (inner - gap) / 2 : inner;
  const boxes = [];
  let y = 0;
  let open = [];
  const close = () => {
    if (!open.length) return;
    const h = Math.max(...open.map((b) => b.h));
    for (const b of open) b.h = h;
    y += h + gap;
    open = [];
  };
  const full2 = (b) => {
    close();
    const box = { ...b, x: 0, y, w: inner };
    boxes.push(box);
    open = [box];
    close();
    return box;
  };
  const half = (b) => {
    if (!two) return full2(b);
    const box = { ...b, x: open.length ? colW + gap : 0, y, w: colW };
    boxes.push(box);
    open.push(box);
    if (open.length === 2) close();
    return box;
  };
  if (s.card) full2(layCard(m, scale, s.card, inner, two));
  let whose = "";
  let run2 = null;
  const flushRun = () => {
    if (!run2) return;
    const r = run2;
    run2 = null;
    if (r.kind === "swatch") {
      const W4 = SHEET_LOOK.swatch;
      const pad = SHEET_LOOK.swatches.pad;
      const per = Math.max(1, Math.floor((inner - pad[1] * 2 + SHEET_LOOK.swatches.gap[1]) / (W4.width + SHEET_LOOK.swatches.gap[1])));
      const each = W4.arch[1] + W4.gap + Math.max(0, W4.sill[1] + W4.sillAt) + W4.gap + W4.text * S * scale * LH;
      const rows = Math.ceil(r.items.length / per);
      const box = full2({ id: `swatches:${r.items[0].id}`, kind: "swatches", h: pad[0] + rows * each + (rows - 1) * SHEET_LOOK.swatches.gap[0] + pad[2] });
      r.items.forEach((item, i) => boxes.push({ id: `act:${item.id}`, kind: "swatch", item, x: box.x + pad[1] + i % per * (W4.width + SHEET_LOOK.swatches.gap[1]), y: box.y + pad[0] + Math.floor(i / per) * (each + SHEET_LOOK.swatches.gap[0]), w: W4.width, h: each, lines: [item.label] }));
    } else {
      const T = SHEET_LOOK.tile;
      const min = two ? SHEET_LOOK.tiles.min : SHEET_LOOK.tiles.narrowMin;
      const per = Math.max(1, Math.floor((inner + SHEET_LOOK.tiles.gap) / (min + SHEET_LOOK.tiles.gap)));
      const tw = (inner - (per - 1) * SHEET_LOOK.tiles.gap) / per;
      const words = (item) => wrapWords2(m, item.label, font(scale, T.text), tw - 2 - 2 * T.pad[1]);
      const pic = tw - 2 - 2 * T.pad[1];
      const heights = r.items.map((item) => 2 + T.pad[0] + T.pad[2] + pic + T.gap + words(item).length * T.text * S * scale * T.line);
      const rows = Math.ceil(r.items.length / per);
      const rowH = Array.from({ length: rows }, (_, k) => Math.max(...heights.slice(k * per, k * per + per)));
      const box = full2({ id: `tiles:${r.items[0].id}`, kind: "tiles", h: SHEET_LOOK.tiles.pad[0] + rowH.reduce((a, b) => a + b, 0) + (rows - 1) * SHEET_LOOK.tiles.gap + SHEET_LOOK.tiles.pad[2] });
      let ty = box.y + SHEET_LOOK.tiles.pad[0];
      for (let k = 0; k < rows; k++) {
        r.items.slice(k * per, k * per + per).forEach((item, i) => boxes.push({ id: `act:${item.id}`, kind: "tile", item, x: i * (tw + SHEET_LOOK.tiles.gap), y: ty, w: tw, h: rowH[k], lines: words(item) }));
        ty += rowH[k] + SHEET_LOOK.tiles.gap;
      }
    }
  };
  for (const item of s.items) {
    if ((item.from ?? "") !== whose) {
      flushRun();
      whose = item.from ?? "";
      if (whose) full2({ id: `from:${whose}`, kind: "from", h: SHEET_LOOK.from.top + SHEET_LOOK.from.text * S * scale * LH, lines: [whose.toUpperCase()] });
    }
    const laid = kindLaid(item);
    if (laid === "run") {
      if (run2 && run2.kind !== item.kind) flushRun();
      run2 ??= { kind: item.kind, items: [] };
      run2.items.push(item);
      continue;
    }
    flushRun();
    if (item.kind === "line") {
      const lines = wrapWords2(m, item.label, font(scale), inner - 2 * SHEET_LOOK.line.pad[1] - SHEET_LOOK.text.icon * S * scale - SHEET_LOOK.line.gap);
      full2({ id: `line:${item.id}`, kind: "line", item, lines, h: 2 * SHEET_LOOK.line.pad[0] + Math.max(lines.length * S * scale * LH, SHEET_LOOK.line.iconAt + SHEET_LOOK.text.icon * S * scale) });
    } else if (item.kind === "field") {
      const F = SHEET_LOOK.field;
      const to = o.title ? [`What you type here goes to ${o.title}.`] : [];
      full2({ id: `act:${item.id}`, kind: "field", item, lines: to, h: 2 + 2 * F.pad[0] + F.box + (to.length ? F.gap[0] + F.to * S * scale * LH : 0) });
    } else if (item.kind === "slider") {
      const D = SHEET_LOOK.slide;
      full2({ id: `act:${item.id}`, kind: "slider", item, h: 2 + 2 * D.pad[0] + Math.max(SHEET_LOOK.text.icon * S * scale, S * scale * LH) + D.gap[0] + D.bar });
    } else if (item.kind === "file") {
      const parts = rowParts(m, scale, item, inner);
      const to = o.title ? [`The file you choose goes to ${o.title}.`] : [];
      full2({ id: `act:${item.id}`, kind: "file", item, lines: parts.lines, h: parts.h + (to.length ? SHEET_LOOK.takes.gap + SHEET_LOOK.takes.to * S * scale * LH : 0) });
    } else {
      const parts = rowParts(m, scale, item, laid === "full" ? inner : colW);
      (laid === "full" ? full2 : half)({ id: `act:${item.id}`, kind: "row", item, lines: parts.lines, h: parts.h });
    }
  }
  flushRun();
  close();
  return { boxes, height: Math.max(0, y - gap) };
}
function layCard(m, scale, card, inner, two) {
  const C = SHEET_LOOK.card;
  const line = S * scale * LH;
  const head2 = C.title * S * scale * LH;
  const keyline = Math.max(C.keyline * S * scale * LH, card.copy ? 2 + 4 + C.keyline * S * scale * LH : 0);
  const content = inner - 2 - 2 * C.pad;
  if (card.draw) {
    const face = two ? C.thing : Math.max(112, content * 0.3);
    const words = content - face - 14;
    const text2 = card.text ? wrapWords2(m, card.text, font(scale), words - 12) : [];
    const about = head2 + 5 + keyline + (text2.length ? 5 + 3 + 2 + text2.length * line : 0) + (card.now.length ? 5 + 5 + 0.9 * S * scale * LH : 0);
    const h = two ? Math.max(face, about + 10) : Math.max(face, about) + 10;
    return { id: "card", kind: "card", card, h: 2 + 2 * C.pad + h, lines: text2 };
  }
  const text = card.text ? wrapWords2(m, card.text, font(scale), content - 12) : [];
  const top = Math.max(C.face, head2 + C.gap[0] + keyline);
  const quote = text.length ? C.gap[0] + C.quote + 2 + text.length * line : 0;
  const now = card.now.length ? C.gap[0] + 5 + 0.9 * S * scale * LH : 0;
  return { id: "card", kind: "card", card, h: 2 + 2 * C.pad + top + quote + now, lines: text };
}
var SAY_PAD = [8, 12];
var SAY_EDGE = 2;
function laySheet(view, sectionId, o) {
  useSkin(view, "console");
  const scale = (view.theme.scale || 1) * skinNow.size;
  const m = o.measure;
  const width = o.width ?? SHEET_LOOK.sheet.wide;
  const section = view.sections.find((x) => x.id === sectionId) ?? view.sections[0] ?? null;
  const inner = width - 2 - 2 * SHEET_LOOK.rows.pad;
  const T = SHEET_LOOK.tabs.tab;
  const icon2 = SHEET_LOOK.text.icon * S * scale;
  const tabH = T.pad[0] + Math.max(icon2, S * scale * LH) + T.pad[2] + T.under;
  const tabs = [];
  let tx = 1 + SHEET_LOOK.tabs.pad[1];
  for (const t of view.sections) {
    const w = T.pad[1] + (t.icon ? icon2 + T.gap : 0) + m(t.label, font(scale)) + T.pad[1];
    tabs.push({ id: `tab:${t.id}`, kind: "tab", x: tx, y: 1 + SHEET_LOOK.tabs.pad[0], w, h: tabH, lines: [t.label] });
    tx += w + SHEET_LOOK.tabs.gap;
  }
  const stripEnd = tx - SHEET_LOOK.tabs.gap + SHEET_LOOK.tabs.pad[1];
  const over = stripEnd > width - 2;
  const chosen = tabs.find((t) => t.id === `tab:${section?.id}`);
  let tabsScroll = 0;
  if (over) {
    const most = stripEnd - (width - 2);
    tabsScroll = o.tabsScroll ?? 0;
    if ((o.bring ?? true) && chosen) {
      const clear = SHEET_LOOK.tabs.clear;
      const left = chosen.x - 1 - clear;
      const right = chosen.x - 1 + chosen.w + clear - (width - 2);
      if (tabsScroll > left) tabsScroll = Math.max(0, left);
      else if (tabsScroll < right) tabsScroll = right;
    }
    tabsScroll = Math.max(0, Math.min(most, tabsScroll));
  }
  const more = { left: over && tabsScroll > 0.5, right: over && tabsScroll < stripEnd - (width - 2) - 0.5 };
  const stripBottom = 1 + SHEET_LOOK.tabs.pad[0] + tabH;
  const noteW = width - 2 - SHEET_LOOK.note.inset;
  const noteText = noteW - 2 - SHEET_LOOK.note.pad[1] - SHEET_LOOK.note.pad[3];
  const noteLines = (s) => s.note ? wrapWords2(m, s.note, font(scale, SHEET_LOOK.note.text), noteText) : [];
  const noteH = (lines) => lines.length ? SHEET_LOOK.note.pad[0] + lines.length * SHEET_LOOK.note.text * S * scale * LH : 0;
  const saidLines = (s) => s.said ? wrapWords2(m, `${s.said.from} ${s.said.note}`, font(scale, SHEET_LOOK.note.text), noteText) : [];
  const needs = (s) => {
    const r = layRows(o, s, scale, inner);
    return { r, h: 1 + 2 * SHEET_LOOK.rows.pad + r.height + noteH(noteLines(s)) + noteH(saidLines(s)) };
  };
  const saysH = S * scale * LH + SHEET_LOOK.says.pad;
  const saysW = width - 2 - 2 * SHEET_LOOK.rows.pad;
  const saysLines = o.says ? wrapWords2(m, o.says, font(scale), saysW - 2 * SAY_PAD[1] - SAY_EDGE).slice(0, SAYS_MOST_LINES) : [];
  const saysNow = Math.max(saysH, 2 * SAY_PAD[0] + saysLines.length * S * scale * LH);
  const footH = Math.max(SHEET_LOOK.foot.close.height, 2 + 2 * SHEET_LOOK.foot.pin.pad[0] + Math.max(SHEET_LOOK.foot.pin.icon, SHEET_LOOK.foot.pin.text * S * scale * LH)) + SHEET_LOOK.foot.pad[2];
  const around = stripBottom + saysH + SHEET_LOOK.says.after + footH + 1;
  const tallest = Math.max(0, ...view.sections.map((s) => needs(s).h));
  const height = Math.min(o.most ?? SHEET_LOOK.sheet.tall.desk, Math.ceil(around + tallest));
  const here = section ? needs(section) : { r: { boxes: [], height: 0 }, h: 0 };
  const nLines = section ? noteLines(section) : [];
  const sLines = section ? saidLines(section) : [];
  const footTop = height - 1 - footH;
  const saysTop = footTop - SHEET_LOOK.says.after - saysNow;
  const room2 = saysTop - stripBottom - noteH(nLines) - noteH(sLines);
  const rowsH = Math.max(0, Math.min(1 + 2 * SHEET_LOOK.rows.pad + here.r.height, room2));
  const rowsAt = { y: stripBottom, h: rowsH };
  const rows = here.r.boxes.map((b) => ({ ...b, x: b.x + 1 + SHEET_LOOK.rows.pad, y: b.y + stripBottom + 1 + SHEET_LOOK.rows.pad }));
  let y = stripBottom + rowsH;
  const noteX = 1 + SHEET_LOOK.note.inset;
  const note = nLines.length ? { id: "note", kind: "note", x: noteX, y, w: noteW, h: noteH(nLines), lines: nLines } : null;
  if (note) y += note.h;
  const said = sLines.length ? { id: "said", kind: "said", x: noteX, y, w: noteW, h: noteH(sLines), lines: sLines } : null;
  const F = SHEET_LOOK.foot;
  const pinWords = section?.pinned ? "On your bar. Take it off" : view.pinsFull ? "Your bar is full" : "Keep this tab on your bar";
  const pinH = 2 + 2 * F.pin.pad[0] + Math.max(F.pin.icon, F.pin.text * S * scale * LH);
  const pinW = 2 + 2 * F.pin.pad[1] + F.pin.icon + F.pin.gap + m(pinWords, font(scale, F.pin.text));
  const closeW = 2 + 2 * F.close.padX + m("Close", font(scale));
  const footRow = footH - F.pad[2];
  const pin = section && (o.bar ?? view.presence === "full") ? { id: "pin", kind: "pin", x: 1 + F.pad[1], y: footTop + (footRow - pinH) / 2, w: pinW, h: pinH, lines: [pinWords] } : null;
  const close = { id: "close", kind: "close", x: width - 1 - F.pad[1] - closeW, y: footTop + (footRow - F.close.height) / 2, w: closeW, h: F.close.height, lines: ["Close"] };
  return {
    width,
    height,
    section,
    tabs,
    tabsScroll,
    more,
    rowsAt,
    rowsContent: 1 + 2 * SHEET_LOOK.rows.pad + here.r.height,
    rows,
    note,
    said,
    says: { id: o.saysMore && saysLines.length ? "says-more" : "says", kind: "says", x: 1 + SHEET_LOOK.rows.pad, y: saysTop, w: saysW, h: saysNow, ...saysLines.length ? { lines: saysLines } : {} },
    pin,
    close
  };
}
function headsetBar(view) {
  if (!view.hotbar.some((h) => h.lead)) return view;
  const hotbar = [...view.hotbar.filter((h) => h.lead), ...view.hotbar.filter((h) => !h.lead)].map((h) => ({ ...h, key: "" }));
  return { ...view, hotbar, pins: view.pins.map((p) => ({ ...p, key: "" })) };
}
function layBar(view, o) {
  useSkin(view, "bar");
  const scale = (view.theme.scale || 1) * skinNow.size;
  const B = SHEET_LOOK.bar;
  const K = SHEET_LOOK.key;
  const keys = [];
  let x = B.pad[1];
  const name = font(scale, K.name);
  const wide = (words) => Math.max(K.width, K.arch[0], K.sill[0], ...words.split(/\s+/).map((w) => o.measure(w, name)));
  const all = [...view.hotbar.map((h) => ({ id: `act:${h.id}`, words: h.short || h.label, item: h })), ...view.pins.map((p) => ({ id: `tab:${p.id}`, words: p.label, item: void 0 }))];
  let theirs = null;
  all.forEach((k, i) => {
    if (i === view.hotbar.length && view.hotbar.length && view.pins.length) {
      theirs = x + 2;
      x += 1 + 4 + B.gap;
    }
    const w = wide(k.words);
    const l = wrapWords2(o.measure, k.words, name, w);
    keys.push({ id: k.id, kind: "key", x, y: B.pad[0], w, h: K.arch[1] + K.gap + Math.max(0, K.sill[1] + K.sillAt) + K.gap + l.length * K.name * S * scale * K.line, lines: l, ...k.item ? { item: k.item } : {} });
    x += w + B.gap;
  });
  const width = x - B.gap + B.pad[1];
  const height = B.pad[0] + Math.max(0, ...keys.map((k) => k.h)) + B.pad[2];
  return { width: Math.max(width, 2 * B.pad[1]), height, keys, theirs };
}
var TAB_CLEAR_OF_ARROW = 12;
function boxAt(L, id, rowsScroll) {
  const tab = L.tabs.find((t) => t.id === id);
  if (tab) {
    const x = tab.x - L.tabsScroll;
    const M = SHEET_LOOK.tabs.more;
    const from = L.more.left ? 1 + M.width + TAB_CLEAR_OF_ARROW : 1;
    const to = L.width - (L.more.right ? 1 + M.width + TAB_CLEAR_OF_ARROW : 1);
    const mid = x + tab.w / 2;
    if (mid < from || mid > to) return null;
    return { ...tab, x };
  }
  if (id === "tabs-left" || id === "tabs-right") {
    const side = id === "tabs-left" ? "left" : "right";
    if (!L.more[side]) return null;
    const M = SHEET_LOOK.tabs.more;
    const t0 = L.tabs[0];
    return { id, kind: "more", x: side === "left" ? 1 : L.width - 1 - M.width, y: t0?.y ?? 13, w: M.width, h: t0?.h ?? 39 };
  }
  if (L.pin?.id === id) return L.pin;
  if (L.close.id === id) return L.close;
  if (id === "says-more" && L.says.id === id) return L.says;
  const row = L.rows.find((b) => b.id === id && b.kind !== "line");
  if (!row || !L.rowsAt) return null;
  const scroll = Math.max(0, Math.min(rowsScroll, L.rowsContent - L.rowsAt.h));
  const y = row.y - scroll;
  if (y + row.h < L.rowsAt.y + 1 || y > L.rowsAt.y + L.rowsAt.h) return null;
  return { ...row, y };
}
function iconAt(g, name, x, y, size, color) {
  if (!name || !ICONS[name]) return;
  g.save();
  g.translate(x, y);
  g.scale(size / 24, size / 24);
  g.lineWidth = SHEET_LOOK.text.iconLine * skinNow.iconWeight;
  g.lineCap = "round";
  g.lineJoin = "round";
  g.strokeStyle = color;
  g.stroke(new Path2D(ICONS[name]));
  g.restore();
}
var corners2 = (r) => (typeof r === "number" ? [r, r, r, r] : [...r]).map((n) => n * skinNow.roundness);
function drawSheet(g, view, L, o) {
  const C0 = useSkin(view, "console");
  const k = o.scale;
  const scale = (view.theme.scale || 1) * skinNow.size;
  const A = rgb(C0.accent);
  const I = rgb(C0.ink);
  const Gl = rgb(C0.glass);
  const Wn = rgb(C0.warn);
  const acc = (a) => `rgba(${A}, ${a})`;
  const ink = (a) => `rgba(${I}, ${a})`;
  const glass = (a) => `rgba(${Gl}, ${a})`;
  const box = (x, y, w, h, r) => {
    g.beginPath();
    g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, corners2(r));
  };
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, L.width, L.height);
  g.textAlign = "left";
  box(0, 0, L.width, L.height, SHEET_LOOK.sheet.corners);
  g.fillStyle = glass(o.glass ?? 0.95);
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = acc(SHEET_LOOK.glass.edge);
  g.stroke();
  const top = g.createLinearGradient(0, 0, L.width, 0);
  top.addColorStop(0, acc(0));
  top.addColorStop(0.5, acc(1));
  top.addColorStop(1, acc(0));
  g.save();
  g.shadowColor = acc(1);
  g.shadowBlur = SHEET_LOOK.sheet.top.glow * k;
  g.fillStyle = top;
  g.fillRect(SHEET_LOOK.sheet.corners[0], 0, L.width - 2 * SHEET_LOOK.sheet.corners[0], SHEET_LOOK.sheet.top.line);
  g.restore();
  const textAt = (words, x, y, f, color, middle = true) => {
    g.font = f;
    g.fillStyle = color;
    g.textBaseline = middle ? "middle" : "top";
    g.fillText(words, x, y);
  };
  const icon2 = SHEET_LOOK.text.icon * S * scale;
  const stripBottom = L.tabs[0] ? L.tabs[0].y + L.tabs[0].h : 1 + SHEET_LOOK.tabs.pad[0];
  g.save();
  g.beginPath();
  g.rect(1, 1, L.width - 2, stripBottom - 1);
  g.clip();
  for (const t of L.tabs) {
    if (o.hollow === t.id) continue;
    const x = t.x - L.tabsScroll;
    const on = t.id === `tab:${L.section?.id}`;
    const hot = o.hot === t.id;
    const T = SHEET_LOOK.tabs.tab;
    if (on || hot) {
      box(x, t.y, t.w, t.h, [T.corners, T.corners, 0, 0]);
      g.fillStyle = acc(on ? T.on : T.on * 0.7);
      g.fill();
    }
    if (on) {
      g.fillStyle = acc(1);
      g.fillRect(x, t.y + t.h - T.under, t.w, T.under);
    }
    const color = on ? acc(1) : hot ? ink(1) : ink(T.ink);
    const sec = view.sections.find((s) => `tab:${s.id}` === t.id);
    const mid = t.y + T.pad[0] + (t.h - T.pad[0] - T.pad[2] - T.under) / 2;
    let left = x + T.pad[1];
    if (sec?.icon) {
      iconAt(g, sec.icon, left, mid - icon2 / 2, icon2, color);
      left += icon2 + T.gap;
    }
    textAt(t.lines?.[0] ?? "", left, mid, font(scale), color);
  }
  for (const side of ["left", "right"]) {
    if (!L.more[side]) continue;
    const M = SHEET_LOOK.tabs.more;
    const x = side === "left" ? 1 : L.width - 1 - M.width;
    const fade = g.createLinearGradient(x, 0, x + M.width, 0);
    const solid = glass(1);
    const clear = glass(0);
    if (side === "left") {
      fade.addColorStop(0, solid);
      fade.addColorStop(M.fade / 100, solid);
      fade.addColorStop(1, clear);
    } else {
      fade.addColorStop(0, clear);
      fade.addColorStop(1 - M.fade / 100, solid);
      fade.addColorStop(1, solid);
    }
    g.fillStyle = fade;
    g.fillRect(x, 1 + 2, M.width, stripBottom - 3);
    g.textAlign = side === "left" ? "left" : "right";
    textAt(side === "left" ? "\u2039" : "\u203A", side === "left" ? x + M.inset : x + M.width - M.inset, (1 + 2 + stripBottom) / 2, font(scale, SHEET_LOOK.text.icon), o.hot === `tabs-${side}` ? ink(1) : acc(1));
    g.textAlign = "left";
  }
  g.restore();
  if (L.rowsAt) {
    g.fillStyle = acc(SHEET_LOOK.rows.line);
    g.fillRect(1, L.rowsAt.y, L.width - 2, 1);
    const scroll = Math.max(0, Math.min(o.rowsScroll ?? 0, L.rowsContent - L.rowsAt.h));
    g.save();
    g.beginPath();
    g.rect(1, L.rowsAt.y + 1, L.width - 2, L.rowsAt.h - 1);
    g.clip();
    g.translate(0, -scroll);
    for (const b of L.rows) drawBox(g, view, b, o, { acc, ink, glass, warn: (a) => `rgba(${Wn}, ${a})`, box, textAt, scale });
    g.restore();
    const more = scrollMore(scroll, L.rowsAt.h, L.rowsContent);
    const F = Math.min(SHEET_LOOK.rows.fade, (L.rowsAt.h - 1) / 2);
    for (const edge of ["above", "below"]) {
      if (!more[edge]) continue;
      const y0 = edge === "above" ? L.rowsAt.y + 1 : L.rowsAt.y + L.rowsAt.h - F;
      const fade = g.createLinearGradient(0, y0, 0, y0 + F);
      fade.addColorStop(0, glass(edge === "above" ? 1 : 0));
      fade.addColorStop(1, glass(edge === "above" ? 0 : 1));
      g.fillStyle = fade;
      g.fillRect(1, y0, L.width - 2, F);
    }
    if (L.rowsContent > L.rowsAt.h + 0.5) {
      const room2 = L.rowsAt.h - 2;
      const bh = Math.max(24, room2 * room2 / L.rowsContent);
      const by = L.rowsAt.y + 1 + scroll / (L.rowsContent - L.rowsAt.h) * (room2 - bh);
      box(L.width - 7, by, 4, bh, 2);
      g.fillStyle = acc(0.5);
      g.fill();
    }
  }
  for (const n of [L.note, L.said]) {
    if (!n?.lines) continue;
    const said = n.kind === "said";
    g.fillStyle = said ? ink(0.3) : acc(SHEET_LOOK.note.edge);
    g.fillRect(n.x, n.y, 2, n.h);
    n.lines.forEach((line, i) => textAt(line, n.x + 2 + SHEET_LOOK.note.pad[3], n.y + SHEET_LOOK.note.pad[0] + i * SHEET_LOOK.note.text * S * scale * LH, font(scale, SHEET_LOOK.note.text), ink(SHEET_LOOK.note.ink), false));
  }
  const P = SHEET_LOOK.foot.pin;
  if (L.pin) {
    const on = !!L.section?.pinned;
    const hot = o.hot === "pin";
    box(L.pin.x, L.pin.y, L.pin.w, L.pin.h, P.corners);
    if (on || hot) {
      g.fillStyle = acc(on ? 0.12 : 0.08);
      g.fill();
    }
    g.lineWidth = 1;
    g.strokeStyle = on || hot ? acc(0.8) : ink(P.edge);
    g.stroke();
    const color = on || hot ? acc(1) : ink(P.ink);
    iconAt(g, "pin", L.pin.x + 1 + P.pad[1], L.pin.y + (L.pin.h - P.icon) / 2, P.icon, color);
    textAt(L.pin.lines?.[0] ?? "", L.pin.x + 1 + P.pad[1] + P.icon + P.gap, L.pin.y + L.pin.h / 2, font(scale, P.text), color);
  }
  const C = SHEET_LOOK.foot.close;
  const hotClose = o.hot === "close";
  box(L.close.x, L.close.y, L.close.w, L.close.h, C.corners);
  if (hotClose) {
    g.fillStyle = ink(0.06);
    g.fill();
  }
  g.strokeStyle = hotClose ? ink(1) : ink(C.edge);
  g.stroke();
  textAt("Close", L.close.x + 1 + C.padX, L.close.y + L.close.h / 2, font(scale), ink(1));
}
function drawBox(g, view, b, o, p) {
  const { acc, ink, glass, box, textAt, scale } = p;
  const R2 = SHEET_LOOK.row;
  const icon2 = SHEET_LOOK.text.icon * S * scale;
  const hot = o.hot === b.id;
  const slot = (h, r) => {
    box(b.x, b.y, b.w, h, r);
    g.fillStyle = glass(0.6);
    g.fill();
    g.setLineDash([4, 4]);
    g.strokeStyle = acc(0.35);
    g.lineWidth = 1;
    g.stroke();
    g.setLineDash([]);
  };
  const row = (item, h) => {
    const primary = item.tone === "primary";
    box(b.x, b.y, b.w, h, R2.corners);
    g.fillStyle = hot ? acc(R2.hoverFill) : primary ? acc(R2.primaryFill) : ink(R2.fill);
    g.fill();
    g.lineWidth = 1;
    g.strokeStyle = hot ? acc(R2.hoverEdge) : primary ? acc(R2.primaryEdge) : item.on ? acc(R2.onEdge) : ink(R2.edge);
    g.stroke();
    const color = item.tone === "warn" ? p.warn(1) : ink(1);
    const parts = { lines: b.lines ?? [item.label] };
    const textH = parts.lines.length * S * scale * LH;
    const mid = b.y + h / 2;
    let left = b.x + 1 + R2.pad[1];
    if (item.icon) {
      iconAt(g, item.icon, left, mid - icon2 / 2, icon2, color);
      left += icon2 + R2.gap;
    }
    let right = b.x + b.w - 1 - R2.pad[1];
    if (item.key) {
      const f = font(scale, 0.82, 400, true);
      g.font = f;
      const kw = Math.max(1.6 * 0.82 * S * scale, g.measureText(item.key).width + 10);
      right -= kw;
      box(right, mid - 10, kw, 20, 5);
      g.strokeStyle = ink(0.3);
      g.stroke();
      g.textAlign = "center";
      textAt(item.key, right + kw / 2, mid + 0.5, f, ink(0.8));
      g.textAlign = "left";
      right -= R2.gap;
    }
    if (item.on !== null) {
      const f = font(scale, R2.state);
      g.font = f;
      const word = item.on ? "On" : "Off";
      const ww = g.measureText(word).width;
      textAt(word, right - ww, mid + 0.5, f, item.on ? acc(1) : ink(R2.stateInk));
    }
    parts.lines.forEach((line, i) => textAt(line, left, mid - textH / 2 + (i + 0.5) * S * scale * LH, font(scale), color));
  };
  switch (b.kind) {
    case "row":
      if (o.hollow === b.id) return slot(b.h, R2.corners);
      return row(b.item, b.h);
    case "file": {
      const rowH = b.h - SHEET_LOOK.takes.gap - SHEET_LOOK.takes.to * S * scale * LH;
      if (o.hollow === b.id) slot(rowH, R2.corners);
      else row(b.item, rowH);
      textAt(`The file you choose goes to ${view.title}.`, b.x + R2.pad[1], b.y + rowH + SHEET_LOOK.takes.gap, font(scale, SHEET_LOOK.takes.to), ink(SHEET_LOOK.takes.toInk), false);
      return;
    }
    case "line": {
      const item = b.item;
      const on = item.on === true;
      const L = SHEET_LOOK.line;
      iconAt(g, item.icon, b.x + L.pad[1], b.y + L.pad[0] + L.iconAt, icon2, on ? acc(1) : ink(L.iconDim * L.dim));
      (b.lines ?? []).forEach((line, i) => textAt(line, b.x + L.pad[1] + icon2 + L.gap, b.y + L.pad[0] + i * S * scale * LH, font(scale), on ? ink(1) : ink(L.dim), false));
      return;
    }
    case "field": {
      const F = SHEET_LOOK.field;
      box(b.x, b.y, b.w, b.h, R2.corners);
      g.fillStyle = ink(R2.fill);
      g.fill();
      g.strokeStyle = ink(R2.edge);
      g.stroke();
      const f = font(scale);
      g.font = f;
      const bw = 2 + 2 * F.buttonPad[1] + g.measureText(b.item.label).width;
      const inside = b.y + 1 + F.pad[0];
      box(b.x + 1 + F.pad[1], inside, b.w - 2 - 2 * F.pad[1] - bw - F.gap[1], F.box, F.boxCorners);
      g.fillStyle = glass(F.boxGlass);
      g.fill();
      g.strokeStyle = ink(F.boxEdge);
      g.stroke();
      textAt("Press to type", b.x + 1 + F.pad[1] + 1 + F.boxPad[1], inside + F.box / 2, f, ink(0.4));
      const bx = b.x + b.w - 1 - F.pad[1] - bw;
      box(bx, inside, bw, F.box, F.boxCorners);
      g.fillStyle = hot ? acc(0.3) : acc(R2.hoverFill);
      g.fill();
      g.strokeStyle = acc(R2.hoverEdge);
      g.stroke();
      textAt(b.item.label, bx + 1 + F.buttonPad[1], inside + F.box / 2, f, ink(1));
      if (b.lines?.[0]) textAt(b.lines[0], b.x + 1 + F.pad[1], inside + F.box + F.gap[0], font(scale, F.to), ink(F.toInk), false);
      return;
    }
    case "slider": {
      const D = SHEET_LOOK.slide;
      const item = b.item;
      box(b.x, b.y, b.w, b.h, R2.corners);
      g.fillStyle = ink(R2.fill);
      g.fill();
      g.strokeStyle = item.on ? acc(D.onEdge) : ink(R2.edge);
      g.stroke();
      const top = b.y + 1 + D.pad[0];
      const rowH = Math.max(icon2, S * scale * LH);
      iconAt(g, item.icon, b.x + 1 + D.pad[1], top + (rowH - icon2) / 2, icon2, item.on ? acc(1) : ink(1));
      textAt(item.label, b.x + 1 + D.pad[1] + icon2 + D.gap[1], top + rowH / 2, font(scale), ink(1));
      const at3 = item.slider ? Math.max(0, Math.min(1, item.slider.value() / Math.max(1, item.slider.max()))) : 0;
      const words = item.slider?.text?.() ?? "";
      const tf = font(scale, D.time, 400, true);
      g.font = tf;
      const tw = g.measureText(words).width;
      const left = b.x + 1 + D.pad[1];
      const wide = b.w - 2 - 2 * D.pad[1] - tw - D.gap[1];
      const ty = top + rowH + D.gap[0] + D.bar / 2;
      box(left, ty - 2, wide, 4, 2);
      g.fillStyle = ink(0.2);
      g.fill();
      box(left, ty - 2, Math.max(4, wide * at3), 4, 2);
      g.fillStyle = acc(1);
      g.fill();
      g.beginPath();
      g.arc(left + wide * at3, ty, hot ? 9 : 7, 0, Math.PI * 2);
      g.fill();
      textAt(words, left + wide + D.gap[1], ty, tf, ink(D.timeInk));
      return;
    }
    case "swatch": {
      const W4 = SHEET_LOOK.swatch;
      const item = b.item;
      if (o.hollow === b.id) return;
      const color = item.color || "#888888";
      const ax = b.x + (W4.width - W4.arch[0]) / 2;
      const ay = b.y - (hot ? 2 : 0);
      const fill = g.createLinearGradient(0, ay, 0, ay + W4.arch[1]);
      fill.addColorStop(0, color);
      fill.addColorStop(1, `${color}4d`);
      box(ax, ay, W4.arch[0], W4.arch[1], [W4.corners[0], W4.corners[0], W4.corners[1], W4.corners[1]]);
      g.fillStyle = fill;
      g.fill();
      g.strokeStyle = color;
      g.lineWidth = 1;
      if (item.on) {
        g.save();
        g.shadowColor = color;
        g.shadowBlur = 16 * o.scale;
        g.stroke();
        g.restore();
      } else g.stroke();
      g.fillStyle = item.on ? color : ink(W4.sillInk);
      g.fillRect(b.x + (W4.width - W4.sill[0]) / 2, b.y + W4.arch[1] + W4.gap + W4.sillAt, W4.sill[0], W4.sill[1]);
      g.textAlign = "center";
      textAt(item.label, b.x + W4.width / 2, b.y + W4.arch[1] + W4.gap + Math.max(0, W4.sill[1] + W4.sillAt) + W4.gap, font(scale, W4.text), item.on ? ink(1) : ink(W4.ink), false);
      g.textAlign = "left";
      return;
    }
    case "tile": {
      const T = SHEET_LOOK.tile;
      const item = b.item;
      if (o.hollow === b.id) return slot(b.h, [T.corners[0], T.corners[0], T.corners[1], T.corners[1]]);
      box(b.x, b.y, b.w, b.h, [T.corners[0], T.corners[0], T.corners[1], T.corners[1]]);
      if (item.faint) g.fillStyle = ink(R2.fill);
      else {
        const glow = g.createRadialGradient(b.x + b.w / 2, b.y + b.h, 0, b.x + b.w / 2, b.y + b.h, b.w * 1.2);
        glow.addColorStop(0, acc(T.glow));
        glow.addColorStop(0.7, ink(R2.fill));
        g.fillStyle = glow;
      }
      g.fill();
      g.setLineDash(item.faint ? [5, 4] : []);
      g.lineWidth = item.on ? 2 : 1;
      g.strokeStyle = item.on ? acc(1) : hot ? acc(R2.hoverEdge) : ink(R2.edge);
      g.stroke();
      g.setLineDash([]);
      g.lineWidth = 1;
      const pic = b.w - 2 - 2 * T.pad[1];
      const px = b.x + 1 + T.pad[1];
      const py = b.y + 1 + T.pad[0];
      const shown2 = o.picture?.(item.id) ?? item.picture?.() ?? null;
      if (shown2) {
        g.save();
        if (item.faint) {
          g.globalAlpha = 0.5;
          g.filter = "grayscale(1)";
        }
        g.drawImage(shown2, px, py, pic, pic);
        g.restore();
      } else {
        g.textAlign = "center";
        textAt([...item.short][0]?.toUpperCase() ?? "", px + pic / 2, py + pic / 2, font(scale, T.letter, 700), ink(0.35));
        g.textAlign = "left";
      }
      const natural = 2 + T.pad[0] + T.pad[2] + pic + T.gap + (b.lines?.length ?? 0) * T.text * S * scale * T.line;
      const extra = Math.max(0, b.h - natural);
      g.textAlign = "center";
      (b.lines ?? []).forEach((line, i) => textAt(line, b.x + b.w / 2, py + pic + extra + T.gap + i * T.text * S * scale * T.line, font(scale, T.text), item.faint ? ink(0.55) : ink(T.ink), false));
      g.textAlign = "left";
      if (item.mark) {
        const M = T.mark;
        const mx = b.x + b.w - 1 - M.inset - M.size;
        const my = b.y + 1 + M.inset;
        box(mx, my, M.size, M.size, M.corners);
        g.fillStyle = glass(M.glass);
        g.fill();
        g.strokeStyle = acc(M.edge);
        g.stroke();
        iconAt(g, item.mark, mx + (M.size - M.icon) / 2, my + (M.size - M.icon) / 2, M.icon, acc(1));
      }
      return;
    }
    case "from":
      textAt(b.lines?.[0] ?? "", b.x + SHEET_LOOK.from.padX, b.y + SHEET_LOOK.from.top, font(scale, SHEET_LOOK.from.text, 650), ink(SHEET_LOOK.from.ink), false);
      return;
    case "card":
      return drawCard(g, view, b, o, p);
    case "swatches":
    case "tiles":
      return;
    default:
      return;
  }
}
function drawCard(g, view, b, o, p) {
  const { acc, ink, glass, box, textAt, scale } = p;
  const C = SHEET_LOOK.card;
  const card = b.card;
  if (!card) return;
  box(b.x, b.y, b.w, b.h, [C.corners[0], C.corners[0], C.corners[1], C.corners[1]]);
  g.fillStyle = acc(C.fill);
  g.fill();
  g.strokeStyle = acc(C.edge);
  g.stroke();
  const left = b.x + 1 + C.pad;
  const top = b.y + 1 + C.pad;
  let words = left + C.face + C.gap[1];
  if (card.draw) {
    const face = b.h - 2 - 2 * C.pad;
    const size = Math.min(face, C.thing);
    box(left, top, size, size, 14);
    const glow = g.createRadialGradient(left + size / 2, top + size * 0.92, 0, left + size / 2, top + size * 0.92, size * 0.7);
    glow.addColorStop(0, acc(0.3));
    glow.addColorStop(1, ink(0.05));
    g.fillStyle = glow;
    g.fill();
    const shown2 = o.picture?.("card") ?? card.draw();
    if (shown2) g.drawImage(shown2, left + 8, top + 8, size - 16, size - 16);
    words = left + size + 14;
  } else {
    g.beginPath();
    g.arc(left + C.face / 2, top + C.face / 2, C.face / 2, 0, Math.PI * 2);
    g.fillStyle = card.color || ink(0.2);
    g.fill();
    const face = o.picture?.("card") ?? card.face ?? null;
    if (face) {
      g.save();
      g.clip();
      g.drawImage(face, left, top, C.face, C.face);
      g.restore();
    } else {
      g.textAlign = "center";
      textAt([...card.title][0]?.toUpperCase() ?? "", left + C.face / 2, top + C.face / 2, font(scale, 1.5, 700), glass(1));
      g.textAlign = "left";
    }
  }
  const head2 = C.title * S * scale * LH;
  const keylineH = Math.max(C.keyline * S * scale * LH, card.copy ? 2 + 4 + C.keyline * S * scale * LH : 0);
  const over = card.draw ? 0 : Math.max(0, C.face - (head2 + C.gap[0] + keylineH)) / 2;
  const tf = font(scale, C.title, 650);
  g.font = tf;
  const tw = g.measureText(card.title).width;
  const nameMid = top + (head2 + over) / 2;
  textAt(card.title, words, nameMid, tf, ink(1));
  if (card.tag) {
    const f = font(scale, C.tag);
    g.font = f;
    const w = g.measureText(card.tag).width + 16;
    const h = C.tag * S * scale * LH + 2;
    box(words + tw + 8, nameMid - h / 2, w, h, h / 2);
    g.strokeStyle = card.proven ? acc(0.8) : ink(0.3);
    g.stroke();
    textAt(card.tag, words + tw + 16, nameMid, f, card.proven ? acc(1) : ink(0.75));
  }
  const subMid = card.draw ? top + head2 + 5 + keylineH / 2 : top + head2 + over + C.gap[0] + (keylineH + over) / 2;
  textAt(card.sub, words, subMid, font(scale, C.keyline, card.copy ? 400 : 500, !!card.copy), ink(0.7));
  const lines = b.lines ?? [];
  if (lines.length) {
    const keyline = Math.max(C.keyline * S * scale * LH, card.copy ? 2 + 4 + C.keyline * S * scale * LH : 0);
    const qy = card.draw ? top + head2 + 5 + keyline + 5 + 3 : top + Math.max(C.face, head2 + C.gap[0] + keyline) + C.gap[0] + C.quote;
    const qx = card.draw ? words : left;
    g.fillStyle = acc(0.6);
    g.fillRect(qx, qy, 2, lines.length * S * scale * LH + 2);
    lines.forEach((line, i) => textAt(line, qx + 12, qy + 1 + i * S * scale * LH, font(scale), ink(0.95), false));
  }
}
function drawBar(g, view, L, o) {
  const C0 = useSkin(view, "bar");
  const k = o.scale;
  const scale = (view.theme.scale || 1) * skinNow.size;
  const A = rgb(C0.accent);
  const I = rgb(C0.ink);
  const Gl = rgb(C0.glass);
  const Wn = rgb(C0.warn);
  const acc = (a) => `rgba(${A}, ${a})`;
  const ink = (a) => `rgba(${I}, ${a})`;
  const box = (x, y, w, h, r) => {
    g.beginPath();
    g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, corners2(r));
  };
  const B = SHEET_LOOK.bar;
  const K = SHEET_LOOK.key;
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, L.width, L.height);
  box(0, 0, L.width, L.height, [B.corners[0], B.corners[0], B.corners[1], B.corners[1]]);
  g.fillStyle = `rgba(${Gl}, ${o.glass ?? 0.95})`;
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = acc(SHEET_LOOK.glass.edge);
  g.stroke();
  if (L.theirs !== null) {
    g.fillStyle = ink(B.theirs);
    g.fillRect(L.theirs, B.pad[0] + 2, 1, L.height - B.pad[0] - B.pad[2] - 10);
  }
  const icon2 = SHEET_LOOK.text.icon * S * scale;
  for (const key of L.keys) {
    if (o.hollow === key.id) continue;
    const pin = key.id.startsWith("tab:");
    const item = key.item;
    g.globalAlpha = item?.faint ? FAINT_KEY : 1;
    const on = pin ? o.open === key.id.slice(4) : item?.on === true;
    const hot = o.hot === key.id;
    const primary = item?.tone === "primary";
    const warn = item?.tone === "warn";
    const ax = key.x + (key.w - K.arch[0]) / 2;
    const ay = key.y - (hot ? 2 : 0);
    box(ax, ay, K.arch[0], K.arch[1], [K.corners[0], K.corners[0], K.corners[1], K.corners[1]]);
    g.fillStyle = primary ? acc(1) : on ? acc(K.onFill) : hot ? acc(K.hoverFill) : warn ? `rgba(${Wn}, 0.08)` : acc(K.fill);
    g.fill();
    g.setLineDash(pin ? [4, 3] : []);
    g.strokeStyle = primary || on || hot ? acc(1) : warn ? `rgba(${Wn}, 0.7)` : acc(K.edge);
    g.stroke();
    g.setLineDash([]);
    const name = pin ? view.pins.find((p) => `tab:${p.id}` === key.id)?.icon ?? "menu" : item?.icon ?? null;
    iconAt(g, name, ax + (K.arch[0] - icon2) / 2, ay + (K.arch[1] - icon2) / 2, icon2, primary ? `rgba(${Gl}, 1)` : on ? acc(1) : warn ? `rgba(${Wn}, 1)` : ink(1));
    g.fillStyle = on || hot ? acc(1) : ink(K.sillInk);
    g.fillRect(key.x + (key.w - K.sill[0]) / 2, key.y + K.arch[1] + K.gap + K.sillAt, K.sill[0], K.sill[1]);
    g.textAlign = "center";
    g.textBaseline = "top";
    g.font = font(scale, K.name);
    g.fillStyle = ink(K.ink);
    (key.lines ?? []).forEach((line, i) => g.fillText(line, key.x + key.w / 2, key.y + K.arch[1] + K.gap + Math.max(0, K.sill[1] + K.sillAt) + K.gap + i * K.name * S * scale * K.line));
    g.textAlign = "left";
    const num = item?.key ?? view.pins.find((p) => `tab:${p.id}` === key.id)?.key ?? "";
    if (num) {
      const f = font(scale, 0.82, 400, true);
      g.font = f;
      const nw = Math.max(1.6 * 0.82 * S * scale, g.measureText(num).width + 10);
      box(key.x + key.w + 2 - nw, key.y - 6, nw, 18, [5, 5, 5, 5]);
      g.fillStyle = `rgba(${Gl}, 1)`;
      g.fill();
      g.strokeStyle = ink(0.3);
      g.stroke();
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillStyle = ink(0.85);
      g.fillText(num, key.x + key.w + 2 - nw / 2, key.y + 3 + 0.5);
      g.textAlign = "left";
    }
  }
  g.globalAlpha = 1;
}
function createMenuDrawing(controls, opts = {}) {
  const sheet = document.createElement("canvas");
  const bar = document.createElement("canvas");
  const gs = sheet.getContext("2d");
  const gb = bar.getContext("2d");
  const measureG = document.createElement("canvas").getContext("2d");
  const measure = (text, f) => {
    measureG.font = f;
    return measureG.measureText(text).width;
  };
  const k = opts.scale ?? 2;
  let sheetDrawn = "";
  let barDrawn = "";
  let sheetLayout = null;
  let shownTab = "";
  let barLayout = null;
  let says = "";
  let saysUntil = 0;
  let saysRest = "";
  let saysOpened = false;
  controls.onSay((text, rest) => {
    says = String(text ?? "");
    saysRest = String(rest ?? "").trim();
    saysOpened = false;
    saysUntil = performance.now() + sayStays(sayWhole(says, saysRest));
  });
  controls.onSignal((name) => {
    if (name !== "said:more" || !saysRest || saysOpened || !saidNow()) return;
    saysOpened = true;
    saysUntil = performance.now() + sayStays(sayWhole(says, saysRest));
  });
  const saidNow = () => says && performance.now() < saysUntil ? saysOpened ? sayWhole(says, saysRest) : says : "";
  const saysMore = () => !!saysRest && !saysOpened && !!saidNow();
  const d = {
    sheet,
    bar,
    section: "",
    aimed: null,
    hollow: null,
    barAimed: null,
    barHollow: null,
    rowsScroll: 0,
    tabsScroll: 0,
    get sheetLayout() {
      return sheetLayout;
    },
    get barLayout() {
      return barLayout;
    },
    paint() {
      if (opts.shown && !opts.shown()) return false;
      const view = headsetBar(controls.view());
      if (!view.sections.some((s) => s.id === d.section)) d.section = view.sections[0]?.id ?? "";
      const look = { aimed: d.aimed, hollow: d.hollow, rows: d.rowsScroll, tabs: d.tabsScroll, section: d.section };
      const slid = (s) => ({ ...s, items: s.items.map((i) => i.slider ? { ...i, at: [i.slider.value(), i.slider.max(), i.slider.text?.() ?? ""] } : i) });
      const now = saidNow();
      const sig = JSON.stringify([view.title, view.theme, view.looks, view.pins, view.pinsFull, view.sections.map(slid), look, now]);
      let drew = false;
      if (sig !== sheetDrawn) {
        sheetDrawn = sig;
        sheetLayout = laySheet(view, d.section, { measure, width: opts.width ?? SHEET_LOOK.sheet.wide, most: opts.most ?? SHEET_LOOK.sheet.tall.desk, title: view.title, tabsScroll: d.tabsScroll, bring: d.section !== shownTab, ...now ? { says: now, ...saysMore() ? { saysMore: true } : {} } : {} });
        shownTab = d.section;
        d.tabsScroll = sheetLayout.tabsScroll;
        sheet.width = Math.round(sheetLayout.width * k);
        sheet.height = Math.round(sheetLayout.height * k);
        drawSheet(gs, view, sheetLayout, { scale: k, glass: opts.glass ?? 0.95, hot: d.aimed, hollow: d.hollow, rowsScroll: d.rowsScroll });
        opts.painted?.("sheet");
        drew = true;
      }
      const barSig = JSON.stringify([view.theme, view.looks, view.hotbar, view.pins, d.section, d.barAimed, d.barHollow]);
      if (barSig !== barDrawn) {
        barDrawn = barSig;
        barLayout = layBar(view, { measure });
        bar.width = Math.max(1, Math.round(barLayout.width * k));
        bar.height = Math.max(1, Math.round(barLayout.height * k));
        drawBar(gb, view, barLayout, { scale: k, glass: opts.glass ?? 0.95, hot: d.barAimed, hollow: d.barHollow, open: d.section });
        opts.painted?.("bar");
        drew = true;
      }
      return drew;
    },
    again() {
      sheetDrawn = "";
      barDrawn = "";
    },
    sheetAt(x, y) {
      const L = sheetLayout;
      if (!L) return null;
      const within = (b, dx = 0, dy = 0) => x >= b.x - dx && x < b.x - dx + b.w && y >= b.y - dy && y < b.y - dy + b.h;
      for (const side of ["left", "right"]) {
        const M = SHEET_LOOK.tabs.more;
        if (L.more[side] && y < (L.tabs[0]?.y ?? 0) + (L.tabs[0]?.h ?? 0) && (side === "left" ? x < 1 + M.width : x >= L.width - 1 - M.width)) return `tabs-${side}`;
      }
      for (const t of L.tabs) if (within(t, L.tabsScroll)) return t.id;
      if (L.rowsAt && y >= L.rowsAt.y + 1 && y < L.rowsAt.y + L.rowsAt.h) {
        const scroll = Math.max(0, Math.min(d.rowsScroll, L.rowsContent - L.rowsAt.h));
        for (const b of L.rows) if (b.item && b.kind !== "line" && within(b, 0, scroll)) return b.id;
        return null;
      }
      for (const b of [L.pin, L.close]) if (b && within(b)) return b.id;
      if (L.says.id === "says-more" && within(L.says)) return L.says.id;
      return null;
    },
    barAt(x, y) {
      for (const key of barLayout?.keys ?? []) if (x >= key.x && x < key.x + key.w && y >= key.y - 6 && y < key.y + key.h) return key.id;
      return null;
    }
  };
  return d;
}
var CHAT_LOOK = { width: 340, header: { pad: [9, 8, 8, 14], tab: 30, gap: 8 }, list: { pad: [10, 14], gap: 7 }, form: { pad: 8, gap: 6, box: 16 * 1.35 + 16 + 2 }, corners: [14, 6, 6, 14], edge: 2 };
var ago2 = (at3) => {
  const s = Math.max(0, (Date.now() - at3) / 1e3);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  return `${Math.floor(s / 86400)} d ago`;
};
function wrapRuns(m, text, f, first, width, urls) {
  const words = [[]];
  for (const p of chatParts(text)) {
    const link = p.link !== void 0 ? urls.push(p.link) - 1 : void 0;
    p.text.split(/( +)/).forEach((bit, i) => {
      if (i % 2) words.push([]);
      else if (bit) words.at(-1).push(link !== void 0 ? { text: bit, link } : { text: bit });
    });
  }
  const rows = [];
  let row = [];
  const said = (runs) => runs.map((r) => r.text).join("");
  const room2 = () => rows.length ? width : first;
  for (const word of words.filter((w) => w.length)) {
    const tried = row.length ? [...row, { text: " " }, ...word] : word;
    if (m(said(tried), f) <= room2() + 0.01) row = tried;
    else {
      if (row.length) rows.push(row);
      row = [];
      if (m(said(word), f) <= room2() + 0.01) row = [...word];
      else
        for (const run2 of word)
          for (const ch of [...run2.text]) {
            const last = row.at(-1);
            const next = last && last.link === run2.link ? [...row.slice(0, -1), { ...last, text: last.text + ch }] : [...row, { ...run2, text: ch }];
            if (row.length && m(said(next), f) > room2() + 0.01) {
              rows.push(row);
              row = [{ ...run2, text: ch }];
            } else row = next;
          }
    }
  }
  if (row.length || !rows.length) rows.push(row);
  return rows;
}
function chatSides(view) {
  return ["room", "letters", "feed"].filter((s) => s === "room" ? view.chat.ready : s === "feed" ? view.feed.ready : view.letters.ready);
}
function layChat(view, side, o) {
  useSkin(view, "panels");
  const scale = (view.theme.scale || 1) * skinNow.size;
  const m = o.measure;
  const C = CHAT_LOOK;
  const width = C.width;
  const H3 = C.header;
  const headH = H3.pad[0] + H3.tab + H3.pad[2] + 1;
  const sides = chatSides(view);
  const tabs = [];
  const bold = font(scale, 1, 650);
  const names = { room: view.chat.unread && side !== "room" ? `Room chat: ${view.chat.unread} new` : "Room chat", letters: view.letters.title, feed: "My public feed" };
  let tx = 1 + H3.pad[3];
  if (sides.length > 1) {
    for (const s of sides) {
      const w = 20 + m(names[s], bold);
      tabs.push({ id: `chat-tab:${s}`, kind: "tab", x: tx, y: H3.pad[0], w, h: H3.tab, lines: [names[s]] });
      tx += w + 4;
    }
  }
  const title = side === "feed" ? view.feed.title : side === "letters" ? view.letters.title : view.chat.title;
  const close = { id: "chat-close", kind: "close", x: width - 2 - H3.pad[1] - 30, y: H3.pad[0], w: 30, h: 30 };
  const inner = width - 2 - 2 * C.list.pad[1];
  const small = font(scale, 0.9);
  const lead = side !== "room" ? wrapWords2(m, side === "feed" ? view.feed.lead : view.letters.lead, small, width - 2 - 28).filter(Boolean) : [];
  const saidText = side === "feed" ? view.feed.said : side === "letters" ? view.letters.said : "";
  const said = saidText ? wrapWords2(m, saidText, small, width - 2 - 24) : [];
  const leadH = lead.length ? 8 + lead.length * 0.9 * S * scale * LH : 0;
  const saidH = said.length ? said.length * 0.9 * S * scale * LH + 8 : 0;
  const formH = 2 * C.form.pad + C.form.box + 1;
  const feed = side === "feed";
  const suggestion = side === "letters" ? view.letters.suggestion : "";
  const sendWords = feed ? "Send out a post" : suggestion ? "Send it" : "Send";
  const sendW = 26 + m(sendWords, font(scale, 1, feed ? 650 : 500)) + 2;
  const formY = feed ? headH + leadH : o.height - 1 - formH;
  const writeW = width - 2 - 2 * C.form.pad - C.form.gap - sendW;
  const fitted = (words) => {
    const f = font(scale, 16 / (S * scale) * scale);
    const room2 = writeW - 22;
    if (m(words, f) <= room2) return words;
    let n = words.length;
    while (n > 1 && m(`${words.slice(0, n).trimEnd()}\u2026`, f) > room2) n--;
    return `${words.slice(0, n).trimEnd()}\u2026`;
  };
  const write = { id: "chat-write", kind: "field", x: 1 + C.form.pad, y: formY + 1 + C.form.pad, w: writeW, h: C.form.box, lines: [feed ? "Write a post" : suggestion ? fitted(suggestion.replace(/\s+/g, " ")) : side === "letters" ? `Write to ${view.letters.with}, privately` : "Write to the room"] };
  const send = { id: suggestion ? "chat-suggestion" : "chat-write", kind: "row", x: write.x + write.w + C.form.gap, y: write.y, w: sendW, h: C.form.box, lines: [sendWords] };
  const listTop = feed ? formY + formH + saidH : headH + leadH;
  const listBottom = feed ? o.height - 1 : formY - saidH;
  const LHpx = S * scale * LH;
  const raw = side === "room" ? view.chat.lines.map((l) => ({ who: l.note ? "" : l.who, text: l.text, small: "", mine: l.mine, note: l.note, color: l.color, faint: false })) : side === "feed" ? [...view.feed.posts].map((p) => ({ who: "", text: p.text, small: p.state === "sending" ? "Sending\u2026" : p.state === "failed" ? "Not sent" : p.state === "removing" ? "Taking it back\u2026" : ago2(p.at), mine: true, note: false, color: "", faint: p.state !== "out" })) : view.letters.lines.map((l) => ({ who: l.mine ? "" : l.who, text: l.text, small: l.state === "sending" ? "Sending\u2026" : l.state === "failed" ? "Not sent" : ago2(l.at), mine: l.mine, note: false, color: "", faint: l.state === "sending" }));
  const urls = [];
  const laid = raw.map((r) => {
    const f = r.note ? font(scale, 0.93) : font(scale);
    const nameW = r.who ? m(r.who, bold) + 0.45 * S * scale : 0;
    if (side === "room" && !r.note && chatParts(r.text).some((p) => p.link)) {
      const parts = wrapRuns(m, r.text, f, inner - nameW, inner, urls);
      const text2 = parts.map((row) => row.map((run2) => run2.text).join(""));
      const h2 = text2.length * LHpx + (r.small ? 3 + 0.86 * S * scale * LH : 0);
      return { ...r, text: text2, parts, h: h2 };
    }
    const words = wrapWords2(m, `${"\u2007".repeat(0)}${r.text}`, f, inner - nameW);
    const rest = words.length > 1 ? wrapWords2(m, words.slice(1).join(" "), f, inner) : [];
    const text = words.length ? [words[0], ...rest] : [""];
    const h = text.length * (r.note ? 0.93 : 1) * LHpx + (r.small ? 3 + 0.86 * S * scale * LH : 0) + (feed ? 20 : 0);
    return { ...r, text, h };
  });
  const lines = [];
  const gap = feed ? 0 : C.list.gap;
  if (feed) {
    let y = listTop + 1;
    for (const l of [...laid].reverse()) {
      if (y + l.h > listBottom) break;
      lines.push({ ...l, y: y + 10 });
      y += l.h + gap;
    }
  } else {
    let y = listBottom - C.list.pad[0];
    for (const l of [...laid].reverse()) {
      if (y - l.h < listTop + C.list.pad[0]) break;
      y -= l.h;
      lines.unshift({ ...l, y });
      y -= gap;
    }
  }
  const links = [];
  if (view.chat.follows)
    for (const l of lines) {
      if (!l.parts) continue;
      const f = font(scale);
      l.parts.forEach((row, i) => {
        let x = 1 + C.list.pad[1] + (i === 0 && l.who ? m(l.who, bold) + 0.45 * S * scale : 0);
        for (const run2 of row) {
          const w = m(run2.text, f);
          if (run2.link !== void 0) links.push({ box: { id: `chat-link:${links.length}`, kind: "row", x, y: l.y + i * LHpx, w, h: LHpx }, url: urls[run2.link] });
          x += w;
        }
      });
    }
  const emptyWords = side === "room" ? "Nobody has written anything yet. What is written here goes to the people in this room, and is kept nowhere." : side === "feed" ? view.feed.loading ? "Finding your posts." : "You haven't sent out a post yet." : "Nothing written yet.";
  const empty = raw.length ? [] : wrapWords2(m, emptyWords, font(scale), width - 2 - 28);
  return { width, height: o.height, side, tabs, title, close, write, send, suggested: !!suggestion, lead, said, lines, links, empty };
}
function drawChat(g, view, L, o) {
  const C0 = useSkin(view, "panels");
  const k = o.scale;
  const scale = (view.theme.scale || 1) * skinNow.size;
  const A = rgb(C0.accent);
  const I = rgb(C0.ink);
  const Gl = rgb(C0.glass);
  const acc = (a) => `rgba(${A}, ${a})`;
  const ink = (a) => `rgba(${I}, ${a})`;
  const C = CHAT_LOOK;
  const box = (x, y, w, h, r) => {
    g.beginPath();
    g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, corners2(r));
  };
  const text = (words, x, y, f, color) => {
    g.font = f;
    g.fillStyle = color;
    g.textBaseline = "top";
    g.fillText(words, x, y);
  };
  const LHpx = S * scale * LH;
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, L.width, L.height);
  box(0, 0, L.width, L.height, C.corners);
  g.fillStyle = `rgba(${Gl}, ${o.glass ?? 0.95})`;
  g.fill();
  g.lineWidth = 1;
  g.strokeStyle = acc(SHEET_LOOK.glass.edge);
  g.stroke();
  g.fillStyle = acc(1);
  g.fillRect(L.width - C.edge, C.corners[1], C.edge, L.height - C.corners[1] - C.corners[2]);
  const H3 = C.header;
  const headH = H3.pad[0] + H3.tab + H3.pad[2];
  const bold = font(scale, 1, 650);
  if (L.tabs.length) {
    for (const t of L.tabs) {
      const on = t.id === `chat-tab:${L.side}`;
      if (o.hot === t.id) {
        box(t.x, t.y, t.w, t.h, [8, 8, 0, 0]);
        g.fillStyle = ink(0.08);
        g.fill();
      }
      if (on) {
        g.fillStyle = acc(1);
        g.fillRect(t.x, t.y + t.h - 2, t.w, 2);
      }
      g.textBaseline = "middle";
      g.font = bold;
      g.fillStyle = on ? ink(1) : ink(0.75);
      g.fillText(t.lines?.[0] ?? "", t.x + 10, t.y + t.h / 2);
    }
  } else {
    g.textBaseline = "middle";
    g.font = bold;
    g.fillStyle = ink(1);
    g.fillText(L.title, 1 + H3.pad[3], H3.pad[0] + H3.tab / 2);
  }
  if (o.hot === L.close.id) {
    box(L.close.x, L.close.y, L.close.w, L.close.h, 8);
    g.fillStyle = ink(0.1);
    g.fill();
  }
  iconAt(g, "close", L.close.x + (30 - 1.2 * S * scale) / 2, L.close.y + (30 - 1.2 * S * scale) / 2, 1.2 * S * scale, o.hot === L.close.id ? ink(1) : ink(0.7));
  g.fillStyle = acc(SHEET_LOOK.rows.line);
  g.fillRect(1, headH, L.width - 2, 1);
  const small = font(scale, 0.9);
  L.lead.forEach((line, i) => text(line, 1 + 14, headH + 1 + 8 + i * 0.9 * LHpx, small, ink(0.7)));
  const hot = o.hot === L.send.id;
  box(L.write.x, L.write.y, L.write.w, L.write.h, 9);
  g.fillStyle = ink(0.07);
  g.fill();
  g.strokeStyle = o.hot === L.write.id ? acc(1) : ink(0.22);
  g.stroke();
  g.textBaseline = "middle";
  g.font = font(scale, 16 / (S * scale) * scale);
  g.fillStyle = ink(0.5);
  g.fillText(L.write.lines?.[0] ?? "", L.write.x + 11, L.write.y + L.write.h / 2);
  box(L.send.x, L.send.y, L.send.w, L.send.h, 9);
  g.fillStyle = hot ? acc(1) : acc(0.18);
  g.fill();
  g.strokeStyle = acc(0.7);
  g.stroke();
  g.font = font(scale, 1, L.side === "feed" ? 650 : 500);
  g.fillStyle = hot ? `rgba(${Gl}, 1)` : ink(1);
  g.fillText(L.send.lines?.[0] ?? "", L.send.x + 13, L.send.y + L.send.h / 2);
  const formTop = L.write.y - 1 - C.form.pad;
  g.fillStyle = acc(SHEET_LOOK.rows.line);
  if (L.side === "feed") g.fillRect(1, L.write.y + L.write.h + C.form.pad, L.width - 2, 1);
  else g.fillRect(1, formTop, L.width - 2, 1);
  const saidTop = L.side === "feed" ? L.write.y + L.write.h + C.form.pad + 1 : formTop - L.said.length * 0.9 * LHpx - 8;
  L.said.forEach((line, i) => text(line, 1 + 12, saidTop + i * 0.9 * LHpx, small, ink(0.7)));
  const x0 = 1 + C.list.pad[1];
  for (const l of L.lines) {
    g.globalAlpha = l.faint ? 0.65 : 1;
    let y = l.y;
    l.text.forEach((line, i) => {
      let x = x0;
      if (i === 0 && l.who) {
        g.font = bold;
        g.fillStyle = l.mine ? ink(0.62) : l.color || acc(1);
        g.textBaseline = "top";
        g.fillText(l.who, x, y);
        x += g.measureText(l.who).width + 0.45 * S * scale;
      }
      const runs = l.parts?.[i];
      if (runs) {
        g.font = font(scale);
        for (const run2 of runs) {
          const w = g.measureText(run2.text).width;
          if (run2.link !== void 0) {
            const hot2 = L.links.some((k2) => k2.box.id === o.hot && Math.abs(k2.box.x - x) < 0.5 && Math.abs(k2.box.y - y) < 0.5);
            if (hot2) {
              box(x - 2, y - 1, w + 4, LHpx, 4);
              g.fillStyle = acc(0.18);
              g.fill();
            }
            text(run2.text, x, y, font(scale), acc(1));
            g.fillStyle = acc(0.8);
            g.fillRect(x, y + S * scale * 1.12, w, 1);
          } else text(run2.text, x, y, font(scale), ink(1));
          x += w;
        }
      } else text(line, x, y, l.note ? font(scale, 0.93) : font(scale), l.note ? ink(0.6) : ink(1));
      y += (l.note ? 0.93 : 1) * LHpx;
    });
    if (l.small) text(l.small, x0, y + 3, font(scale, 0.86), ink(0.55));
    g.globalAlpha = 1;
    if (L.side === "feed") {
      g.fillStyle = ink(0.12);
      g.fillRect(x0, l.y + (l.text.length * LHpx + (l.small ? 3 + 0.86 * LHpx : 0)) + 10, L.width - 2 - 2 * C.list.pad[1], 1);
    }
  }
  if (L.empty.length) {
    const top = L.side === "feed" ? L.write.y + L.write.h + C.form.pad + 14 : headH + 1 + 14 + L.lead.length * 0.9 * LHpx;
    L.empty.forEach((line, i) => text(line, 1 + 14, top + i * LHpx, font(scale), ink(0.7)));
  }
}
function sliderTrack(b, words, measure, scale) {
  const D = SHEET_LOOK.slide;
  const tw = measure(words, font(scale, D.time, 400, true));
  return { left: b.x + 1 + D.pad[1], wide: b.w - 2 - 2 * D.pad[1] - tw - D.gap[1] };
}
function chatAt(L, x, y) {
  for (const b of [...L.tabs, L.close, L.write, L.send, ...L.links.map((k) => k.box)]) if (x >= b.x && x < b.x + b.w && y >= b.y && y < b.y + b.h) return b.id;
  return null;
}

// packages/sdk/src/menu-press.ts
import { MENU_LIMITS, menuFileKind } from "@nswp/core";

// packages/sdk/src/ui/vr-aside.ts
var VR_ASIDE = ["sign-in", "phone", "secure", "wallet", "files", "buy", "allow", "file"];
var hosts = /* @__PURE__ */ new WeakMap();
function hostVrAside(controls, host) {
  hosts.set(controlsOf(controls), host);
}
var VR_ASIDE_SAYS = {
  // BitLogin's sign-in, as a desk gets it, on this device: its panel over the world where the client draws one
  // (BitPortal), else its window. The line says neither: what they see is BitLogin, to sign in (2026-12-16).
  "sign-in": "Taking you out of VR to sign in with BitLogin. Press Back into VR when you're done.",
  // BitLogin's /headset/ page, pairing a phone (`signInFromPhone`, `createFromPhone`): the visitor finishes on the phone.
  phone: "Taking you out of VR to finish on your phone. You'll come back signed in: press Back into VR.",
  secure: "Taking you out of VR to secure your account on BitLogin's page. Press Back into VR when you're done.",
  wallet: "Taking you out of VR to BitLogin's page for your account. Press Back into VR when you're done.",
  files: "Taking you out of VR to your files on BitLogin's page. Press Back into VR when you're done.",
  buy: "Taking you out of VR to say yes to paying, on BitLogin's page. Press Back into VR when you're done.",
  allow: "Taking you out of VR to answer BitLogin about this world. Press Back into VR when you're done.",
  file: "Taking you out of VR to choose a file on this device. Press Back into VR when you're done."
};
var VR_WINDOW_SAYS = {
  "sign-in": "BitLogin is open, here in VR. Sign in there, and you stay where you are.",
  phone: "BitLogin's page is open, here in VR. Finish on your phone, then press Back into VR on it.",
  secure: "BitLogin's page is open, here in VR, to secure your account. Close it when you're done.",
  wallet: "BitLogin's page for your account is open, here in VR. Close it when you're done.",
  files: "Your files on BitLogin's page are open, here in VR. Close it when you're done.",
  buy: "BitLogin's page is open, here in VR, to say yes to paying. Close it when you're done.",
  allow: "BitLogin's page is open, here in VR, to answer about this world. Close it when you're done."
};
var VR_ASIDE_HOLD = { firstMs: 2500, laterMs: 1500 };
var TOLD_KEY = "nswp:vr-aside-told";
var toldBefore = () => {
  try {
    if (globalThis.localStorage?.getItem(TOLD_KEY)) return true;
    globalThis.localStorage?.setItem(TOLD_KEY, "1");
  } catch {
  }
  return false;
};
function windowsShownInVr() {
  try {
    return globalThis.nswp?.can?.("windows") === true;
  } catch {
    return false;
  }
}
var OUTSIDE_END_LOOK_MS = 500;
var backAfterOutsideEnd = (host, gone) => {
  let offered = false;
  const offer = () => {
    if (offered) return;
    offered = true;
    host.back(gone);
  };
  const look = setInterval(() => {
    if (host.presenting()) return;
    clearInterval(look);
    offer();
  }, OUTSIDE_END_LOOK_MS);
  void gone.then(
    () => {
      clearInterval(look);
      if (!host.presenting()) offer();
    },
    () => clearInterval(look)
  );
};
var leaving = /* @__PURE__ */ new WeakMap();
function outOfVr(controls, open, why) {
  if (!VR_ASIDE.includes(why)) throw new Error(`outOfVr: ${why} is not one of VR_ASIDE`);
  const host = hosts.get(controlsOf(controls));
  if (!host || !host.presenting()) return open();
  const already = leaving.get(controlsOf(controls));
  if (already) return already;
  if (why !== "file" && windowsShownInVr()) {
    const opened = open();
    if (opened.shown) {
      setTimeout(() => controls.say(VR_WINDOW_SAYS[why]), 0);
      backAfterOutsideEnd(host, opened.gone);
      return opened;
    }
    setTimeout(() => controls.say(VR_ASIDE_SAYS[why]), 0);
    void host.end().then(() => host.openFromHere(open));
    return opened;
  }
  const hold = toldBefore() ? VR_ASIDE_HOLD.laterMs : VR_ASIDE_HOLD.firstMs;
  let gone = () => {
  };
  const going3 = { shown: true, gone: new Promise((done) => gone = done) };
  leaving.set(controlsOf(controls), going3);
  setTimeout(() => controls.say(VR_ASIDE_SAYS[why]), 0);
  setTimeout(() => {
    leaving.delete(controlsOf(controls));
    const opened = open();
    void opened.gone.then(gone, gone);
    void (host.presenting() ? host.end() : Promise.resolve()).then(() => opened.shown ? host.back(opened.gone) : host.openFromHere(open));
  }, hold);
  return going3;
}
function whenWindowGone(win) {
  if (!win) return Promise.resolve();
  return new Promise((done) => {
    const look = setInterval(() => {
      if (!win.closed) return;
      clearInterval(look);
      done();
    }, 400);
  });
}
function whenScreenGone(panel) {
  return new Promise((done) => {
    if (panel) {
      let seen = false;
      const finish = () => {
        stop();
        clearTimeout(cap);
        done();
      };
      const stop = onClientSignIn((open) => {
        if (open) seen = true;
        else if (seen) finish();
      });
      const cap = setTimeout(finish, 6e5);
      return;
    }
    const back = () => {
      removeEventListener("focus", back);
      done();
    };
    setTimeout(() => addEventListener("focus", back), 300);
  });
}

// packages/sdk/src/ui/identity.ts
import { encodeNpub as encodeNpub2, getPublicKey, shortNpub as shortNpub3, signerAt as signerAt2, verifyRoomPass as verifyRoomPass2 } from "@nswp/core";

// packages/sdk/src/front-room.ts
import { ACCESS_MOST, accessFor, cleanAccess, cleanListing, DEFAULT_RELAYS as DEFAULT_RELAYS2, isHex64 as isHex642, LIST_KIND, listD, LISTING_KIND, listingSeller, OWNER_LIST_LIMITS, parseManifest, priceWords, readListing, readReceipt, isOwnerListAsked, resolveOwnerList, scopeOfChange, shortNpub as shortNpub2, worldSubject, WORLD_KIND } from "@nswp/core";

// packages/sdk/src/following.ts
import { decodeNpub, encodeNpub, shortNpub } from "@nswp/core";

// packages/sdk/src/profiles.ts
import { cleanAbout, cleanName, cleanPicture, DEFAULT_RELAYS, isHex64, queryRelays, verifyEvent } from "@nswp/core";
var KEY = "nswp:profiles";
var MOST = 400;
var FRESH_MS = 24 * 3600 * 1e3;
var AT_ONCE = 60;
function readProfile(event) {
  let meta = {};
  try {
    const parsed = JSON.parse(event.content);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) meta = parsed;
  } catch {
  }
  let name = "";
  for (const v of [meta.display_name, meta.displayName, meta.name]) {
    if (!name && typeof v === "string") name = cleanName(v);
  }
  return { name, picture: cleanPicture(meta.picture), about: cleanAbout(meta.about), at: event.created_at };
}
function createProfiles(opts = {}) {
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays;
  const store = (() => {
    if (opts.storage !== void 0) return opts.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  })();
  const watchers = /* @__PURE__ */ new Set();
  const noAnswer = createNoAnswer(now);
  let kept2 = null;
  const all = () => {
    if (kept2) return kept2;
    kept2 = {};
    try {
      const read = JSON.parse(store?.getItem(KEY) ?? "{}");
      if (read && typeof read === "object" && !Array.isArray(read)) {
        for (const [k, v] of Object.entries(read)) {
          if (!isHex64(k) || !v || typeof v !== "object") continue;
          kept2[k] = { name: cleanName(typeof v.name === "string" ? v.name : ""), picture: cleanPicture(v.picture), about: cleanAbout(v.about), at: typeof v.at === "number" ? v.at : 0, asked: typeof v.asked === "number" ? v.asked : 0 };
        }
      }
    } catch {
    }
    return kept2;
  };
  const save = () => {
    const entries = Object.entries(all());
    if (entries.length > MOST) kept2 = Object.fromEntries(entries.sort((a, b) => b[1].asked - a[1].asked).slice(0, MOST));
    try {
      store?.setItem(KEY, JSON.stringify(kept2));
    } catch {
    }
  };
  return {
    get: (pubkey) => all()[pubkey] ?? null,
    async fetch(pubkeys, o = {}) {
      const book = all();
      const wanted2 = [...new Set(pubkeys)].filter((k) => isHex64(k) && !noAnswer.asking(k) && (o.fresh || now() - (book[k]?.asked ?? 0) > FRESH_MS && !noAnswer.held(k))).slice(0, AT_ONCE);
      if (wanted2.length === 0) return;
      for (const k of wanted2) noAnswer.ask(k);
      const got = await askWell({ kinds: [0], authors: wanted2, limit: wanted2.length * 2 }, { own: [], usual: opts.relays ?? DEFAULT_RELAYS, query, timeoutMs: 4e3, now }).catch(() => null);
      const answered = !!got && Object.values(got.relays).some((said) => said === "eose");
      let changed = false;
      for (const e of got?.events ?? []) {
        if (e.kind !== 0 || !wanted2.includes(e.pubkey) || !verifyEvent(e)) continue;
        const had = book[e.pubkey];
        if (had && had.at >= e.created_at) continue;
        book[e.pubkey] = { ...readProfile(e), asked: now() };
        changed = true;
      }
      for (const k of wanted2) {
        if (answered) {
          book[k] = { ...book[k] ?? { name: "", picture: "", about: "", at: 0 }, asked: now() };
          noAnswer.forget(k);
        } else noAnswer.noAnswer(k);
      }
      save();
      if (changed) for (const fn of watchers) fn();
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    }
  };
}

// packages/sdk/src/following.ts
var PAGE = 24;
function keyIn(text) {
  if (typeof text !== "string") return null;
  const found = /npub1[02-9ac-hj-np-z]{58}/.exec(text)?.[0] ?? /\b[0-9a-f]{64}\b/i.exec(text)?.[0];
  if (!found) return null;
  try {
    return decodeNpub(found);
  } catch {
    return null;
  }
}
function addFollowingControls(controls, opts) {
  const f = opts.follows;
  const profiles = opts.profiles ?? createProfiles(opts.relays ? { relays: opts.relays } : {});
  let shown2 = [];
  let chosen = null;
  let pages2 = 1;
  let wasMe = null;
  let looked = false;
  const nameOf = (pubkey) => profiles.get(pubkey)?.name || shortNpub(pubkey);
  const say = (text) => controls.say(text);
  const press2 = (pubkey, name, adding) => {
    const now = async () => {
      const done = await (adding ? f.people.follow(pubkey, name) : f.people.unfollow(pubkey, name));
      say(done.said);
      if (done.ok && adding) void profiles.fetch([pubkey], { fresh: true });
      refresh();
    };
    if (!f.pubkey() || guestHere(controls)) return signInFirst(controls, "Sign in to follow people.");
    if (f.allowed()) return void now();
    say(f.ask(() => void now()));
  };
  const byKey = async (typed) => {
    const me = f.pubkey();
    if (!me || guestHere(controls)) return signInFirst(controls, "Sign in to follow people.");
    let text = typed ?? "";
    const keyboard = opts.presenting?.() ? opts.keyboard?.() ?? null : null;
    if (typed !== void 0) {
    } else if (keyboard) text = await keyboard.ask({ title: "Their key: npub1\u2026 Paste it, or type it. Done follows them.", maxLength: 80 }).catch(() => null) ?? "";
    else {
      try {
        text = await (opts.copied ? opts.copied() : navigator.clipboard.readText());
      } catch {
        return say(copiedRefused("Copy their key (it starts npub1)"));
      }
    }
    const key = keyIn(text);
    if (!key) return say(keyboard ? "That isn't a key. A key starts npub1 and is 63 characters long." : "What you copied isn't a key. Copy their key (it starts npub1) and press again.");
    if (key === me) return say("That is your own key.");
    chosen = key;
    await profiles.fetch([key], { fresh: true });
    press2(key, nameOf(key), true);
  };
  const refresh = () => {
    for (const id of shown2) controls.remove(id);
    shown2 = [];
    const me = f.pubkey();
    if (me !== wasMe) {
      wasMe = me;
      chosen = null;
      pages2 = 1;
      looked = false;
    }
    const allowed = !!me && f.allowed();
    const follows = allowed ? f.people.follows() : null;
    const add = (...actions) => {
      for (const a of actions) shown2.push(a.id);
      controls.add(...actions.map((a) => ({ section: "following", ...a })));
    };
    controls.addSection({
      id: "following",
      label: "Following",
      icon: "list",
      note: () => !me ? "Sign in to see who you follow." : guestHere(controls) ? "Secure this account to follow people. Who you follow is yours, public, and the same in every Nostr app." : !allowed ? "Who you follow is yours, and the same in every Nostr app. This place hasn't been let see to it: say so below, and your sign-in address asks you once." : follows === null ? looked ? "Who you follow couldn't be looked for just now." : "Looking for who you follow." : follows.length === 0 ? "You follow nobody yet. Follow someone from their card in People, or by their key. Who you follow is public." : `You follow ${follows.length === 1 ? "1 person" : `${follows.length} people`}. Select one to see who they are. It is your own Nostr follow list, and it is public.`,
      card: () => {
        if (!chosen || !follows) return null;
        const p = profiles.get(chosen);
        const following = follows.includes(chosen);
        return {
          title: nameOf(chosen),
          tag: following ? "You follow them" : "Not followed",
          proven: false,
          sub: shortNpub(chosen),
          copy: encodeNpub(chosen),
          text: p?.about ?? "",
          picture: showsPictures() ? p?.picture ?? "" : "",
          color: "",
          // What they have done, as they say: where they stand here, what they show.
          now: opts.about?.lines(chosen) ?? []
        };
      }
    });
    if (!me) return;
    if (guestHere(controls)) return add(signInHere(controls, "following"));
    if (!allowed) {
      add({
        id: "following-let",
        icon: "check",
        tone: "primary",
        label: "Show who I follow, and let me change it here",
        act: () => say(f.ask(() => void f.people.load().then(refresh)))
      });
      return;
    }
    if (follows === null) {
      if (!looked) {
        looked = true;
        void f.people.load().then(refresh);
      } else {
        add({
          id: "following-again",
          icon: "turn",
          label: "Look again",
          act: () => {
            looked = false;
            refresh();
          }
        });
      }
      return;
    }
    add({ id: "following-key", icon: "key", kind: "field", label: "Follow by key (npub1\u2026)", short: "By key", act: (typed) => void byKey(typed) });
    if (chosen) {
      const them = chosen;
      const following = follows.includes(them);
      add({ id: "following-toggle", icon: "check", on: () => following, label: following ? `Unfollow ${nameOf(them)}` : `Follow ${nameOf(them)}`, act: () => press2(them, nameOf(them), !following) });
      add(...opts.more?.({ pubkey: them, name: nameOf(them) }) ?? []);
    }
    const named = follows.filter((k) => profiles.get(k)?.name).sort((a, b) => nameOf(a).localeCompare(nameOf(b)));
    const rest = follows.filter((k) => !profiles.get(k)?.name);
    const listed = [...named, ...rest].slice(0, pages2 * PAGE);
    void profiles.fetch(follows.slice(0, pages2 * PAGE * 2));
    add(
      ...listed.map((k) => ({
        id: `following-${k.slice(0, 16)}`,
        kind: "swatch",
        color: `#${k.slice(0, 6)}`,
        on: () => chosen === k,
        label: () => nameOf(k),
        act: () => {
          chosen = chosen === k ? null : k;
          refresh();
        }
      }))
    );
    if (follows.length > listed.length) {
      add({
        id: "following-more",
        icon: "list",
        label: `Show more (${listed.length} of ${follows.length})`,
        act: () => {
          pages2++;
          refresh();
        }
      });
    }
  };
  let drawing = false;
  const soon2 = () => {
    if (drawing) return;
    drawing = true;
    queueMicrotask(() => {
      drawing = false;
      refresh();
    });
  };
  profiles.onChange(soon2);
  f.people.onChange(soon2);
  opts.about?.onChange(soon2);
  refresh();
  return {
    refresh,
    choose(pubkey) {
      chosen = pubkey;
      void profiles.fetch([pubkey], { fresh: true });
      refresh();
    },
    press: press2,
    profiles
  };
}

// packages/sdk/src/ui/vr-way.ts
import { VR_CONFIRM } from "@nswp/core";
var VR_ASKS_TAB = "bl-asks";
var OWN_PAGE_WORDS = "Do this on BitLogin's own page.";
function vrHas(part) {
  return worldSigner().vr.includes(part);
}
function vrOrAside(controls, part, open, why) {
  return vrHas(part) ? open() : outOfVr(controls, open, why);
}
var satsWords = (n) => `${(n ?? 0).toLocaleString("en")} ${n === 1 ? "sat" : "sats"}`;
var sizeWords = (n) => {
  const v = n ?? 0;
  return v < 1024 ? `${v} bytes` : v < 1024 * 1024 ? `${Math.round(v / 1024)} KB` : `${(v / 1024 / 1024).toFixed(1)} MB`;
};
function vrQuestionTitle(c) {
  if (c.title) return c.title;
  if (c.what === "allow") return `Allow ${c.siteName ?? c.site ?? "this site"}?`;
  if (c.what === "pay") return `Pay ${satsWords(c.sats)}`;
  if (c.what === "take") return `Take ${satsWords(c.sats)}`;
  if (c.what === "save") return `Save ${c.name ?? "this file"} to your files`;
  if (c.what === "pick") return "Choose a file for this world";
  if (c.what === "buy" || c.what === "have") return "Buy this";
  if (c.what === "list") return c.starting ? "Start this world's list" : "Change this world's list";
  return "Sign this";
}
function vrQuestionAmounts(c) {
  const parts = [];
  if (c.what === "buy") {
    if (c.sats !== void 0) parts.push(c.total !== void 0 && c.total !== c.sats ? `${satsWords(c.sats)} to pay, of ${satsWords(c.total)}` : satsWords(c.sats));
    if (c.fee) parts.push(`at most ${satsWords(c.fee)} for routing`);
    if (c.seller) parts.push(`from ${c.seller}`);
    if (c.service) parts.push(`through ${c.service}`);
    if (c.lasts) parts.push(`lasts ${Math.max(1, Math.round(c.lasts / 86400))} ${Math.round(c.lasts / 86400) === 1 ? "day" : "days"}`);
  } else if (c.what === "pay") {
    parts.push(satsWords(c.sats));
    if (c.fee !== void 0) parts.push(`at most ${satsWords(c.fee)} for routing`);
  } else if (c.what === "take") {
    parts.push(satsWords(c.sats));
    if (c.mint) parts.push(`from ${c.mint}`);
  } else if (c.what === "save") {
    if (c.size !== void 0) parts.push(sizeWords(c.size));
    if (c.private !== void 0) parts.push(c.private ? "kept private" : "public: anyone with its address can fetch it");
  } else if (c.what === "allow") {
    if (c.site) parts.push(c.site);
    if (c.family) parts.push(c.family);
    if (c.lasts) parts.push(`for ${lastsWords(c.lasts)}`);
  }
  return parts.join(" \xB7 ");
}
var lastsWords = (s) => {
  const [n, unit] = s >= 86400 ? [Math.round(s / 86400), "day"] : s >= 3600 ? [Math.round(s / 3600), "hour"] : [Math.max(1, Math.round(s / 60)), "minute"];
  return `${n} ${unit}${n === 1 ? "" : "s"}`;
};
function vrAllowRows(c) {
  const rows = [];
  let group = null;
  for (const l of c.allows ?? []) {
    if (l.group !== group && l.group) rows.push({ heading: true, words: l.group, sensitive: l.sensitive });
    group = l.group;
    rows.push({ heading: false, words: l.sensitive ? `Sensitive: ${l.words}` : l.words, sensitive: l.sensitive });
  }
  return rows;
}
function vrQuestionLines(c) {
  return [
    ...c.warning ? [c.warning] : [],
    ...c.words ?? [],
    ...(c.lines ?? []).map((l) => `${l.label ?? l.role}: ${satsWords(l.sats)}${l.paid ? ", paid already" : ""}`)
  ];
}
function vrYesWords(c) {
  if (c.what === "allow") return "Allow";
  if (c.what === "pay") return `Pay ${satsWords(c.sats)}`;
  if (c.what === "take") return `Take ${satsWords(c.sats)}`;
  if (c.what === "save") return "Save it";
  if (c.what === "buy") return c.sats ? `Buy for ${satsWords(c.sats)}` : "Get it";
  if (c.what === "have") return "Show it to this world";
  if (c.what === "list") return c.starting ? "Start the list" : "Change the list";
  return "Sign it";
}
var vrNoWords = (c) => c.what === "pay" || c.what === "buy" ? "Don't pay" : c.what === "allow" ? "Not now" : "No";
var allowAs = null;
var allowingAs = (c) => allowAs?.confirm === c.confirm ? allowAs.n : c.chosen;
var faces = /* @__PURE__ */ new Map();
var decoding = /* @__PURE__ */ new Set();
function vrFace(picture, decoded) {
  if (!picture || typeof Image === "undefined") return null;
  if (faces.has(picture)) return faces.get(picture);
  if (decoding.has(picture)) return void 0;
  if (faces.size > 24) faces.clear();
  decoding.add(picture);
  const img = new Image();
  const done = (ok) => {
    decoding.delete(picture);
    faces.set(picture, ok && img.naturalWidth > 0 && img.naturalWidth <= VR_CONFIRM.picturePx && img.naturalHeight <= VR_CONFIRM.picturePx ? img : null);
    decoded?.();
  };
  img.onload = () => done(true);
  img.onerror = () => done(false);
  img.src = picture;
  return void 0;
}
var vrAsideFor = (what) => what === "pay" || what === "take" ? "wallet" : what === "save" || what === "pick" ? "files" : what === "buy" || what === "have" ? "buy" : "allow";
var vrWaySection = (redraw) => ({
  id: VR_ASKS_TAB,
  label: "BitLogin asks",
  icon: "key",
  card: () => {
    const c = worldSigner().confirming;
    if (!c) return null;
    const as = c.what === "allow" ? c.accounts?.find((a) => a.n === allowingAs(c)) : void 0;
    const face = as ? vrFace(as.picture, redraw) : null;
    return {
      title: vrQuestionTitle(c),
      tag: "BitLogin asks",
      proven: false,
      sub: vrQuestionAmounts(c),
      copy: "",
      text: as ? `As ${as.name}${as.short && as.short !== as.name ? ` \xB7 ${as.short}` : ""}` : "",
      picture: "",
      ...face ? { face } : {},
      color: as?.color ?? "#f2a33a",
      now: [],
      acts: c.what === "pick" ? ["bitlogin-asks-no"] : ["bitlogin-asks-yes", "bitlogin-asks-no"]
    };
  },
  note: () => {
    const signer = worldSigner();
    if (!signer.confirming) return "";
    if (signer.confirming.what === "allow" && !signer.vr.length) return "In BitLogin's own words, asked inside VR, where BitLogin's own page can't be seen: a world could show you anything here.";
    return "In BitLogin's own words. You chose to answer BitLogin inside VR in this world: a world you let in could show you anything here.";
  }
});
function vrWayActions(controls, opts = {}) {
  const signer = worldSigner();
  let shown2 = null;
  let rows = [];
  let lastWhat = null;
  let ownPageUntil = 0;
  const up = () => signer.confirming;
  const lay = () => {
    const c = up();
    const now = c ? c.confirm : null;
    if (now === shown2) return;
    shown2 = now;
    for (const id of rows) controls.remove(id);
    rows = [];
    if (!c) return;
    lastWhat = c.what;
    const lines = c.what === "allow" ? [] : vrQuestionLines(c);
    lines.forEach((words, i) => {
      const id = `bitlogin-asks-line-${i}`;
      rows.push(id);
      controls.add({ id, section: VR_ASKS_TAB, kind: "line", label: words, act: () => {
      } });
    });
    if (c.what === "allow") {
      allowAs = null;
      const accounts = c.accounts ?? [];
      if (accounts.length > 1) {
        accounts.forEach((a, i) => {
          const id = `bitlogin-asks-as-${i}`;
          rows.push(id);
          controls.add({
            id,
            section: VR_ASKS_TAB,
            icon: "you",
            label: `As ${a.name}${a.short && a.short !== a.name ? ` \xB7 ${a.short}` : ""}`,
            on: () => up() ? allowingAs(up()) === a.n : false,
            act: () => {
              const now2 = up();
              if (now2?.confirm !== c.confirm) return;
              allowAs = { confirm: c.confirm, n: a.n };
              controls.signal("signer");
            }
          });
        });
      }
      const allow = [...c.warning ? [{ heading: false, words: c.warning, sensitive: true }] : [], ...vrAllowRows(c), ...c.more ? [{ heading: false, words: c.more, sensitive: false }] : []];
      allow.forEach((r, i) => {
        const id = `bitlogin-asks-allow-${i}`;
        rows.push(id);
        controls.add({ id, section: VR_ASKS_TAB, kind: "line", icon: r.heading ? "list" : r.sensitive ? "key" : "check", ...r.sensitive ? { tone: "warn" } : {}, label: r.words, act: () => {
        } });
      });
    }
    (c.files ?? []).forEach((file, i) => {
      const id = `bitlogin-asks-file-${i}`;
      rows.push(id);
      controls.add({
        id,
        section: VR_ASKS_TAB,
        icon: "list",
        label: `${file.name} \xB7 ${sizeWords(file.size)}${file.folder ? ` \xB7 ${file.folder}` : ""}${file.private ? "" : " \xB7 public"}`,
        // A press sooner than 0.9 s after the question came up isn't taken: it may have been meant for what was there.
        act: () => {
          if (!signer.confirm(true, file.id)) controls.say("A moment: press again.");
        }
      });
    });
    controls.signal(`show:${VR_ASKS_TAB}`);
    setTimeout(() => controls.signal("signer"), VR_CONFIRM.guardMs + 20);
  };
  signer.onChange(() => {
    lay();
    controls.signal("signer");
  });
  signer.onRefusedWords((words) => {
    controls.say(words);
    if (words === OWN_PAGE_WORDS) {
      ownPageUntil = Date.now() + VR_CONFIRM.withinMs;
      controls.signal("signer");
    }
  });
  const ready = () => {
    const c = up();
    return !!c && Date.now() - c.shown >= VR_CONFIRM.guardMs;
  };
  return [
    {
      id: "bitlogin-asks-yes",
      section: VR_ASKS_TAB,
      // Allow and Not now are drawn alike: neither is the one to press.
      get tone() {
        return up()?.what === "allow" ? "normal" : "primary";
      },
      icon: "check",
      label: () => {
        const c = up();
        return c ? vrYesWords(c) : "";
      },
      // Not there until 0.9 s after the question came up, and not taken sooner either.
      hidden: () => !up() || up().what === "pick" || !ready(),
      act: () => {
        const c = up();
        if (!signer.confirm(true, void 0, c?.what === "allow" ? allowingAs(c) : void 0)) controls.say("A moment: press again.");
      }
    },
    {
      id: "bitlogin-asks-no",
      section: VR_ASKS_TAB,
      icon: "close",
      label: () => {
        const c = up();
        return c ? vrNoWords(c) : "";
      },
      hidden: () => !up(),
      act: () => {
        const c = up();
        const allowing = c?.what === "allow";
        signer.confirm(false, void 0, allowing ? allowingAs(c) : void 0);
        controls.say(allowing ? "Nothing was allowed." : "Nothing was done.");
      }
    },
    {
      id: "bitlogin-own-page",
      section: "you",
      icon: "key",
      label: () => `Open ${signer.host ?? "BitLogin"}'s own page`,
      short: "BitLogin",
      // For a minute after BitLogin said that is where it is done.
      hidden: () => Date.now() > ownPageUntil,
      act: () => {
        ownPageUntil = 0;
        outOfVr(controls, () => ({ shown: signer.unlock(), gone: whenScreenGone(signer.panel) }), vrAsideFor(lastWhat));
      }
    },
    {
      id: "vr-way",
      section: "you",
      icon: "vr",
      label: "Use BitLogin inside VR: on",
      short: "In VR",
      on: () => signer.vr.length > 0,
      hidden: () => signer.vr.length === 0,
      act: () => {
        signer.vrOff();
        controls.say(`BitLogin inside VR is off for this world: what it asks is on its own page again. Turning it back on is done on your phone, at a pairing.`);
      }
    },
    {
      id: "sign-in-from-phone",
      section: "you",
      icon: "key",
      // BitLogin's own window over the world where the browser shows windows in VR (BitBrowser), else the phone.
      label: () => windowsShownInVr() ? "Sign In" : "Sign In using Phone",
      short: "Sign in",
      // For the guest a headset is using, who has an account of their own already: it takes the guest's place here.
      hidden: () => !opts.presenting?.() || signer.state !== "unlocked" || signer.guest !== true,
      act: () => {
        if (windowsShownInVr()) {
          outOfVr(controls, () => ({ shown: signer.unlock(), gone: whenScreenGone(signer.panel) }), "sign-in");
          return;
        }
        outOfVr(
          controls,
          () => {
            const phone = signer.signInFromPhone();
            void phone.done.then((signedIn) => signedIn && controls.say(`You are signed in as ${signer.name ?? "your account"}.`));
            return { shown: phone.opened, gone: phone.done.then(() => void 0) };
          },
          "phone"
        );
      }
    },
    {
      id: "create-from-phone",
      section: "you",
      icon: "key",
      // BitLogin's own window over the world, securing this guest, where the browser shows windows in VR (BitBrowser);
      // else the phone.
      label: () => windowsShownInVr() ? "Create an account" : "Create an account using Phone",
      short: "Create",
      // For the guest a headset is using: the pairing is one of the two things that leave VR.
      hidden: () => !opts.presenting?.() || signer.state !== "unlocked" || signer.guest !== true,
      act: () => {
        if (windowsShownInVr()) {
          outOfVr(controls, () => ({ shown: signer.secureInWindow(), gone: whenScreenGone(signer.panel) }), "secure");
          return;
        }
        outOfVr(
          controls,
          () => {
            const phone = signer.createFromPhone();
            void phone.done.then((made2) => made2 && controls.say("Your account is made, with everything this guest had. You are signed in as it."));
            return { shown: phone.opened, gone: phone.done.then(() => void 0) };
          },
          "phone"
        );
      }
    }
  ];
}

// packages/sdk/src/front-room.ts
var GATE_TIMES = { grace: 120, look: 300, goodFor: 86400 };
var LISTS_KEY = "nswp:owner-lists";
function rememberedLists() {
  try {
    const kept2 = JSON.parse(globalThis.localStorage?.getItem(LISTS_KEY) ?? "{}");
    return kept2 && typeof kept2 === "object" && !Array.isArray(kept2) ? kept2 : {};
  } catch {
    return {};
  }
}
function rememberList(d, event) {
  try {
    const all = { ...rememberedLists(), [d]: event };
    const kept2 = Object.entries(all).sort((a, b) => (b[1]?.created_at ?? 0) - (a[1]?.created_at ?? 0)).slice(0, 24);
    globalThis.localStorage?.setItem(LISTS_KEY, JSON.stringify(Object.fromEntries(kept2)));
  } catch {
  }
}
var GOOD_KEY = "nswp:receipts:good";
function goodAt() {
  try {
    const kept2 = JSON.parse(globalThis.localStorage?.getItem(GOOD_KEY) ?? "{}");
    return kept2 && typeof kept2 === "object" && !Array.isArray(kept2) ? kept2 : {};
  } catch {
    return {};
  }
}
function keepGood(fulfillment, at3) {
  try {
    const all = Object.entries({ ...goodAt(), [fulfillment]: at3 }).filter(([, t]) => typeof t === "number").sort((a, b) => b[1] - a[1]).slice(0, 40);
    globalThis.localStorage?.setItem(GOOD_KEY, JSON.stringify(Object.fromEntries(all)));
  } catch {
  }
}
async function askService(receipt) {
  if (typeof fetch !== "function") return "unknown";
  try {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 6e3);
    const res = await fetch(`${receipt.issuer.service}/entitlements/${encodeURIComponent(receipt.fulfillment)}/status`, { credentials: "omit", cache: "no-store", redirect: "error", referrerPolicy: "no-referrer", signal: ctl.signal }).finally(() => clearTimeout(timer));
    if (!res.ok) return "unknown";
    const said = await res.json();
    if (!said || typeof said !== "object") return "unknown";
    return said.revokedAt === void 0 || said.revokedAt === null ? "stands" : "taken-back";
  } catch {
    return "unknown";
  }
}
function unreadWords(why) {
  switch (why) {
    case "no-relay":
      return "What it costs couldn't be read just now: no relay answered. It is being asked for again.";
    case "not-found":
      return "Its listing wasn't found on the relays asked, so it can't be bought here yet. It is being asked for again.";
    case "too-cheap":
      return "Its listing is priced under 500 sats, the least anything is sold for, so it isn't offered.";
    case "other-seller":
    case "not-signed":
      return "Its listing isn't signed by this world's own key, so it isn't offered.";
    case "not-for-sale":
      return "It isn't for sale just now.";
    case "unknown-service":
      return "It is sold through a service this world can't take a receipt from, so it isn't offered.";
    case "shared":
      return "Its price is divided between several people, which isn't switched on yet, so it isn't offered.";
    case "not-for-here":
      return "Its listing is for somewhere else, so it isn't offered here.";
    default:
      return "Its listing doesn't read, so it isn't offered.";
  }
}
function untilWords(until) {
  if (until === null) return "for good";
  try {
    return `until ${new Date(until * 1e3).toLocaleString(void 0, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}`;
  } catch {
    return "for now";
  }
}
function createPaidGate(opts) {
  const now = opts.now ?? (() => Date.now());
  const sec = () => Math.floor(now() / 1e3);
  const watchers = /* @__PURE__ */ new Set();
  let state = opts.listings && opts.listings.length === 0 ? "free" : "checking";
  let reason = "";
  let listings = [];
  let ownRelays = [];
  let worldName = "";
  const offers = /* @__PURE__ */ new Map();
  const unread = /* @__PURE__ */ new Map();
  let held = null;
  const takenBack = /* @__PURE__ */ new Set();
  const asked2 = /* @__PURE__ */ new Map();
  let endsAt = 0;
  let buying = false;
  let changing = false;
  let starting = null;
  let disposed = false;
  let round2 = 0;
  let endTimer;
  let graceTimer;
  let retryTimer;
  let lookTimer;
  let retries = 0;
  let unwatch = null;
  let seeking2 = 0;
  let seekTimer;
  let paid = false;
  let lists = null;
  let listState = "none";
  let ownerBlocked = [];
  let namedOnly = false;
  let takesGuests = true;
  let guestItems = true;
  let byInvitation = false;
  let inviteState = "none";
  let invited = [];
  let listRetries = 0;
  let listTimer;
  const changed = () => {
    for (const fn of [...watchers]) {
      try {
        fn();
      } catch {
      }
    }
  };
  const set = (next, why2) => {
    if (state === next && reason === why2) return;
    state = next;
    reason = why2;
    changed();
  };
  const shut = (why2) => {
    clearTimeout(endTimer);
    clearTimeout(graceTimer);
    endsAt = 0;
    held = null;
    set("shut", why2);
  };
  const believe = (event, listing, buyer) => {
    if (!buyer || !listings.includes(listing)) return null;
    const read = readReceipt(event, { listing, buyer, now: sec() });
    return read.ok && !takenBack.has(read.receipt.fulfillment) ? { ...read.receipt, event } : null;
  };
  const lasts = (r) => r.expiresAt === null || r.expiresAt * 1e3 > now();
  const best = (all) => all.filter((r) => !!r && lasts(r)).sort((a, b) => a.expiresAt === null ? -1 : b.expiresAt === null ? 1 : b.expiresAt - a.expiresAt)[0] ?? null;
  const openUp = (r) => {
    held = r;
    clearTimeout(endTimer);
    clearTimeout(graceTimer);
    endsAt = 0;
    if (r.expiresAt !== null) endTimer = setTimeout(() => void look(true), Math.max(0, Math.min(r.expiresAt * 1e3 - now(), 2 ** 31 - 1)));
    const was = state;
    set("open", "");
    if (was === "open") changed();
  };
  const ending = () => {
    held = null;
    clearTimeout(endTimer);
    clearTimeout(graceTimer);
    endsAt = now() + GATE_TIMES.grace * 1e3;
    graceTimer = setTimeout(() => {
      if (state === "ending") shut("run-out");
    }, GATE_TIMES.grace * 1e3);
    set("ending", "run-out");
  };
  const askAbout = async (r) => {
    asked2.set(r.fulfillment, now());
    const said = await (opts.status ?? askService)(r).catch(() => "unknown");
    if (said === "stands") keepGood(r.fulfillment, now());
    if (said === "taken-back") takenBack.add(r.fulfillment);
    return said;
  };
  const take = async (r, mine) => {
    const last = Math.max(goodAt()[r.fulfillment] ?? 0, r.issuedAt * 1e3);
    const fresh = now() - last < GATE_TIMES.goodFor * 1e3;
    const due = now() - (asked2.get(r.fulfillment) ?? 0) >= GATE_TIMES.look * 1e3;
    if (fresh) {
      openUp(r);
      if (!due) return;
      const said2 = await askAbout(r);
      if (disposed || held?.fulfillment !== r.fulfillment) return;
      if (said2 === "taken-back") return shut("taken-back");
      if (said2 === "unknown" && now() - Math.max(goodAt()[r.fulfillment] ?? 0, r.issuedAt * 1e3) >= GATE_TIMES.goodFor * 1e3) shut("unchecked");
      return;
    }
    const said = due ? await askAbout(r) : "unknown";
    if (disposed || mine !== round2) return;
    if (said === "stands") return openUp(r);
    if (state !== "ending") shut(said === "taken-back" ? "taken-back" : "unchecked");
  };
  const look = async (ended2 = false) => {
    if (disposed || state === "free") return;
    const mine = ++round2;
    const signer = opts.signer();
    if (signer && !unwatch) unwatch = signer.onChange(() => void look());
    const buyer = signer?.state === "unlocked" ? signer.pubkey : null;
    if (!signer && seeking2 < 10) {
      seeking2++;
      clearTimeout(seekTimer);
      seekTimer = setTimeout(() => void look(), 3e3);
    }
    if (isBlocked(buyer)) return shut("blocked");
    if (byInvitation) {
      if (!signer || !buyer) return shut(signer ? "signed-out" : "no-signer");
      if (inviteState === "reading" || listState === "reading") return;
      if (!isInvited(buyer)) return shut("not-invited");
      if (!paid) return set("open", "");
    }
    if (!paid) {
      if (lists && buyer && listState === "reading") return;
      return set("open", "");
    }
    if (!signer || !buyer) return shut(signer ? "signed-out" : "no-signer");
    if (held && held.buyer !== buyer) held = null;
    const got = await Promise.all(listings.map((l) => signer.have(l).then((r) => r ? believe(r.event, l, buyer) : null).catch(() => null)));
    if (disposed || mine !== round2) return;
    const found = best([...got, held && !takenBack.has(held.fulfillment) ? held : null]);
    if (found) return take(found, mine);
    if (state === "ending") return;
    if (ended2 && state === "open") return ending();
    shut(reason === "taken-back" || reason === "unchecked" || reason === "run-out" ? reason : "nothing-held");
  };
  const readOffers = async () => {
    const want = listings.filter((l) => !offers.has(l));
    if (!want.length || disposed) return;
    const name = (l) => l.slice(71);
    const filter = { kinds: [LISTING_KIND], authors: [...new Set(want.map(listingSeller))], "#d": want.map(name) };
    const got = await askWell(filter, { own: ownRelays, usual: opts.relays ?? DEFAULT_RELAYS2, ...opts.query ? { query: opts.query } : {}, now }).catch(() => null);
    if (disposed) return;
    const answered = !!got && Object.values(got.relays).some((said) => said === "eose");
    for (const l of want) {
      const newest = (got?.events ?? []).filter((e) => e && e.kind === LISTING_KIND && e.pubkey === listingSeller(l) && Array.isArray(e.tags) && e.tags.some((t) => t[0] === "d" && t[1] === name(l))).sort((a, b) => b.created_at - a.created_at)[0];
      if (!newest) {
        unread.set(l, answered ? "not-found" : "no-relay");
        continue;
      }
      const read = readListing(newest, l);
      if (!read.ok) unread.set(l, read.why);
      else if (read.listing.for && worldName && read.listing.for !== `${WORLD_KIND}:${read.listing.seller}:${worldName}`) unread.set(l, "not-for-here");
      else {
        offers.set(l, read.listing);
        unread.delete(l);
      }
    }
    changed();
    clearTimeout(retryTimer);
    if ([...unread.values()].some((w) => w === "no-relay" || w === "not-found")) retryTimer = setTimeout(() => void readOffers(), Math.min(2e4 * 2 ** retries++, GATE_TIMES.look * 1e3));
  };
  const rootOf = (subject) => lists?.root ?? [subject.split(":")[1]];
  const isKeeper = (key) => !!lists && lists.subjects.some((s) => rootOf(s).includes(key));
  const isBlocked = (key) => !!lists && !!key && ownerBlocked.includes(key) && !isKeeper(key);
  const isInvited = (key) => isKeeper(key) || inviteState === "read" && invited.includes(key) || inviteState === "unanswered" && invited.includes(key);
  const chooseList = (scope, events, answered) => {
    const kept2 = rememberedLists();
    const people = /* @__PURE__ */ new Set();
    let state2 = "not-found";
    let found = false;
    for (const subject of lists.subjects) {
      const d = listD(scope, subject);
      const root = rootOf(subject);
      const all = [...events, ...kept2[d] ? [kept2[d]] : []];
      const r = resolveOwnerList(all, { scope, subject, root, now: sec() });
      const newest = all.filter((e) => e && e.kind === LIST_KIND && root.includes(e.pubkey) && e.created_at <= sec() + OWNER_LIST_LIMITS.ahead && Array.isArray(e.tags) && e.tags.some((t) => t[0] === "d" && t[1] === d)).sort((a, b) => b.created_at - a.created_at || (a.id < b.id ? -1 : 1))[0];
      if (newest && (!kept2[d] || newest.created_at > kept2[d].created_at || newest.created_at === kept2[d].created_at && newest.id < kept2[d].id)) rememberList(d, newest);
      if (r.ok) {
        for (const key of r.entries) people.add(key);
        state2 = "read";
        found = true;
      } else if (r.reason !== "not_found" && !found) state2 = "unreadable";
    }
    return { people: [...people].sort(), state: answered ? state2 : "unanswered" };
  };
  const applyLists = (events, answered = true) => {
    if (!lists) return;
    const blocks = chooseList("user-deny", events, answered);
    listState = blocks.state;
    let differs = blocks.people.join() !== ownerBlocked.join();
    ownerBlocked = blocks.people;
    if (byInvitation) {
      const invites = chooseList("user-allow", events, answered);
      differs ||= invites.people.join() !== invited.join() || invites.state !== inviteState;
      inviteState = invites.state;
      invited = invites.state === "read" || invites.state === "unanswered" ? invites.people : [];
    }
    if (differs) changed();
  };
  const readLists = async () => {
    if (!lists || disposed) return;
    const scopes = byInvitation ? ["user-deny", "user-allow"] : ["user-deny"];
    const filter = { kinds: [LIST_KIND], authors: [...new Set(lists.subjects.flatMap(rootOf))], "#d": lists.subjects.flatMap((s) => scopes.map((scope) => listD(scope, s))) };
    const got = await askWell(filter, { own: ownRelays, usual: opts.relays ?? DEFAULT_RELAYS2, ...opts.query ? { query: opts.query } : {}, now }).catch(() => null);
    if (disposed) return;
    const answered = !!got && Object.values(got.relays).some((said) => said === "eose");
    applyLists(got?.events ?? [], answered);
    clearTimeout(listTimer);
    if (answered) listRetries = 0;
    else listTimer = setTimeout(() => void readLists().then(() => look()), Math.min(2e4 * 2 ** listRetries++, GATE_TIMES.look * 1e3));
  };
  const begin = async () => {
    let access = null;
    let file = null;
    try {
      file = await (opts.manifest ?? (() => fetch("/.well-known/nswp.json", { cache: "no-cache", credentials: "omit" }).then((r) => r.ok ? r.json() : null)))();
      const parsed = parseManifest(file);
      if (parsed.ok) {
        const worlds = Object.values(parsed.value.worlds);
        access = accessFor(parsed.value, opts.url ?? `${location.origin}${location.pathname}`) ?? (worlds.length === 1 ? accessFor(parsed.value, worlds[0].entry.url) : null);
        ownRelays = parsed.value.relays;
      }
    } catch {
      access = null;
    }
    if (disposed) return;
    if (!access) {
      set("shut", "no-manifest");
      clearTimeout(retryTimer);
      retryTimer = setTimeout(() => void begin(), Math.min(15e3 * 2 ** retries++, GATE_TIMES.look * 1e3));
      return;
    }
    retries = 0;
    worldName = access.d;
    namedOnly = access.namedOnly;
    takesGuests = access.takesGuests;
    guestItems = access.guestItems;
    listings = cleanAccess(opts.listings ? [...opts.listings] : access.listings, access.sellers);
    const named = file?.worlds?.[access.d]?.access;
    const meant = opts.listings ? opts.listings.length > 0 : Array.isArray(named) ? named.length > 0 : named !== void 0;
    paid = meant;
    byInvitation = access.byInvitation;
    if ((access.keepers || byInvitation) && access.sellers.length) {
      lists = { root: access.keepers, subjects: access.sellers.map((key) => worldSubject(key, access.d)) };
      listState = "reading";
      if (byInvitation) inviteState = "reading";
    }
    if (!meant && !lists) return set("free", "");
    if (meant && listings.length === 0) return set("shut", "not-own");
    if (lists) {
      const remembered = lists.subjects.some((s) => rememberedLists()[listD("user-deny", s)] || byInvitation && rememberedLists()[listD("user-allow", s)]);
      if (remembered) {
        applyLists([]);
        void readLists().then(() => look());
      } else await readLists();
      if (disposed) return;
    }
    if (meant) void readOffers();
    const signer = opts.signer();
    if (signer) await signer.whenAnswered(4e3).catch(() => void 0);
    if (disposed) return;
    if (signer && !unwatch) unwatch = signer.onChange(() => void look());
    lookTimer = setInterval(() => void (lists ? readLists().then(() => look()) : look()), GATE_TIMES.look * 1e3);
    await look();
  };
  if (state !== "free") void begin();
  const offerList = () => listings.flatMap((l) => offers.has(l) ? [{ listing: l, name: offers.get(l).name, sats: offers.get(l).sats, term: offers.get(l).term, words: priceWords(offers.get(l)) }] : []);
  const host = () => opts.signer()?.host ?? "your sign-in address";
  const signedIn = () => opts.signer()?.state === "unlocked";
  const why = () => {
    if (state === "free" || state === "open" || state === "checking") return "";
    if (state === "ending") return "Your time here has run out. This part closes in two minutes. Buy again to stay.";
    if (reason === "no-manifest") return "This world couldn't read its own list of what it is sold by, so the way stays shut. It is being read again.";
    if (reason === "not-own") return "What this world says it is sold by isn't its own to sell, so nothing here can be bought. That is the world's to put right.";
    if (reason === "blocked") return "The owner of this world has asked you not to come in.";
    if (reason === "not-invited") {
      if (inviteState === "not-found") return "This world is by invitation, and its owner's list of who is invited wasn't found. Only its owner may go in until it is.";
      if (inviteState === "unreadable") return "This world is by invitation, and its owner's list of who is invited doesn't read, so only its owner may go in.";
      if (inviteState === "unanswered" && !invited.length) return "This world is by invitation, and its owner's list of who is invited couldn't be read just now. It is being asked for again.";
      return "This world is by invitation, and its owner hasn't invited you.";
    }
    if (byInvitation && (reason === "signed-out" || reason === "no-signer") && !paid) return reason === "signed-out" ? "This world is by invitation. Sign in, so it can see whether you are invited." : "This world is by invitation, and sign-in is done at a sign-in address: this world was given none for you.";
    const list = offerList();
    const firstUnread = [...unread.values()][0];
    const sale = list.length ? `Past here is for people who have bought it: ${list.map((o) => `${o.name}, ${o.words}`).join("; or ")}.` : `Past here is for people who have bought it. ${firstUnread ? unreadWords(firstUnread) : "What it costs is being read."}`;
    if (reason === "no-signer") return `${sale} Buying is done at a sign-in address, and this world was given none for you.`;
    if (reason === "signed-out") return `${sale} Sign in to buy, or to show what you already hold.`;
    if (reason === "taken-back") return `The pass you held was taken back by the service that sold it. ${sale}`;
    if (reason === "unchecked") return "The service that sold your pass couldn't be asked whether it still stands, and it was last checked more than a day ago. The way opens when it answers.";
    if (reason === "run-out") return `Your time here has run out. ${sale}`;
    return sale;
  };
  return {
    get state() {
      return state;
    },
    get open() {
      return state === "free" || state === "open" || state === "ending";
    },
    get reason() {
      return reason;
    },
    get why() {
      return why();
    },
    get offers() {
      return offerList();
    },
    get read() {
      return !paid || offers.size > 0 || unread.size > 0;
    },
    get until() {
      return state === "open" && held ? held.expiresAt : null;
    },
    get signedIn() {
      return signedIn();
    },
    get ownerBlocked() {
      return ownerBlocked;
    },
    get namedOnly() {
      return namedOnly;
    },
    get takesGuests() {
      return takesGuests;
    },
    get guestItems() {
      return guestItems;
    },
    get lists() {
      return listState;
    },
    get byInvitation() {
      return byInvitation;
    },
    get invites() {
      return inviteState;
    },
    get invited() {
      return byInvitation && lists ? [.../* @__PURE__ */ new Set([...invited, ...lists.subjects.flatMap(rootOf)])].sort() : null;
    },
    get host() {
      return host();
    },
    get buying() {
      return buying;
    },
    get keeper() {
      const signer = opts.signer();
      return signer && signer.state === "unlocked" && signer.pubkey && isKeeper(signer.pubkey) ? signer.pubkey : null;
    },
    get guests() {
      return byInvitation ? [...invited] : null;
    },
    async changeList(change, key) {
      const signer = opts.signer();
      const me = signer?.state === "unlocked" ? signer.pubkey : null;
      if (disposed || !lists || !signer || !me || !isKeeper(me)) return { ok: false, said: "Only one of this world's keepers, signed in here, can change who comes in." };
      if (!isHex642(key)) return { ok: false, said: "That isn't someone's key." };
      if (isKeeper(key)) return { ok: false, said: "That's one of this world's keepers: always let in, and never kept out." };
      const scope = scopeOfChange(change);
      if (scope === "user-allow" && !byInvitation) return { ok: false, said: "This world isn't by invitation, so there is no list of who is let in." };
      if (changing) return { ok: false, said: "One change at a time: the last is still with your sign-in address." };
      const subject = lists.subjects.find((s) => rootOf(s).includes(me));
      const d = listD(scope, subject);
      const found = rememberedLists()[d] ?? null;
      let none = false;
      if (!found) {
        const standing = scope === "user-deny" ? listState : inviteState;
        if (standing === "reading" || standing === "unanswered") return { ok: false, said: "The list couldn't be read just now, so it isn't changed: one started now could wipe a list a relay is holding. Try again in a moment." };
        const what = `${change} ${key}`;
        if (!starting || starting.what !== what || sec() - starting.at > 60) {
          starting = { what, at: sec() };
          return { ok: false, again: true, said: `No ${scope === "user-allow" ? "guest" : "block"} list for this world was found. Press again to start one, naming only them.` };
        }
        none = true;
      }
      starting = null;
      changing = true;
      changed();
      const signed = await signer.guests({ world: subject, list: found, change, key, ...none ? { none: true } : {} }).catch(() => null);
      changing = false;
      if (!signed || disposed || !isOwnerListAsked(signed, { list: found, subject, change, key, pubkey: me })) {
        changed();
        return { ok: false, said: signed ? "Nothing changed: your sign-in window said no, or can't change this world's list yet." : refusedWords("Nothing changed: your sign-in window said no, or can't change this world's list yet.") };
      }
      rememberList(d, signed);
      applyLists([signed]);
      void look();
      const sent2 = await sendWell(signed, { own: ownRelays, usual: opts.relays ?? DEFAULT_RELAYS2, ...opts.publish ? { publish: opts.publish } : {}, ...opts.query ? { query: opts.query } : {}, now }).catch(() => null);
      const done = change === "allow" ? "Invited." : change === "unallow" ? "Taken off the list." : change === "block" ? "Kept out." : "No longer kept out.";
      if (!sent2 || sent2.took === 0) return { ok: true, said: `${done} It holds here, but no relay took the list yet, so nobody else sees the change.` };
      return { ok: true, said: `${done} Anyone can read this list.` };
    },
    async buy(listing) {
      const wanted2 = cleanListing(listing ?? offerList()[0]?.listing ?? "");
      const signer = opts.signer();
      if (disposed || buying || !wanted2 || !offers.has(wanted2) || !signer || signer.state !== "unlocked") return false;
      if (state === "free" || state === "open" || reason === "blocked" || isBlocked(signer.pubkey)) return false;
      buying = true;
      changed();
      const got = await signer.buy(wanted2).catch(() => null);
      buying = false;
      const receipt = got ? believe(got.event, wanted2, opts.signer()?.state === "unlocked" ? opts.signer().pubkey : null) : null;
      if (!receipt || disposed) {
        changed();
        return false;
      }
      if (isBlocked(receipt.buyer)) {
        shut("blocked");
        return false;
      }
      keepGood(receipt.fulfillment, now());
      asked2.set(receipt.fulfillment, now());
      round2++;
      openUp(receipt);
      return true;
    },
    async check() {
      if (state === "free" || disposed) return;
      if (reason === "no-manifest") return begin();
      retries = 0;
      await Promise.all([readOffers(), readLists()]);
      await look();
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    },
    info() {
      return { state, open: state === "free" || state === "open" || state === "ending", reason, why: why(), offers: offerList(), unread: Object.fromEntries(unread), until: state === "open" && held ? held.expiresAt : null, endsAt: endsAt ? Math.round(endsAt / 1e3) : null, signedIn: signedIn(), buying, listings: [...listings], lists: listState, changing, ownerBlocked: ownerBlocked.length, namedOnly, takesGuests, guestItems, byInvitation, invites: inviteState, invited: invited.length };
    },
    dispose() {
      disposed = true;
      clearTimeout(endTimer);
      clearTimeout(graceTimer);
      clearTimeout(retryTimer);
      clearTimeout(seekTimer);
      clearTimeout(listTimer);
      clearInterval(lookTimer);
      unwatch?.();
      watchers.clear();
    }
  };
}
function addGateControls(controls, gate, opts = {}) {
  const section = opts.section ?? "travel";
  const signIn = opts.signIn ?? (() => controls.run("signer"));
  let saidFor = "";
  const press2 = (listing) => {
    const offer = gate.offers.find((o) => o.listing === listing) ?? gate.offers[0];
    if (gate.signedIn && guestHere(controls)) return signInFirst(controls, "Sign in to buy.");
    if (!gate.signedIn) {
      if (!signIn()) controls.say("No sign-in address answered here, so nothing can be bought just now. Reload the page to try again.");
      return;
    }
    if (!offer) {
      controls.say("Asking again what this costs.");
      return void gate.check();
    }
    if (gate.buying) return controls.say(`${gate.host} is still asking. Answer there.`);
    controls.say(`${gate.host} is asking: ${offer.name}, ${offer.words}. Say yes there, and the way opens.`);
    vrOrAside(
      controls,
      "buy",
      () => {
        const buying = gate.buy(offer.listing).then((bought) => {
          if (bought) controls.say(`Bought: ${offer.name}. The way is open ${untilWords(gate.until)}.`);
          else controls.say("That didn't finish, and the way is still shut. If you did pay, press Buy again: it finds what you paid for and charges nothing more.");
        });
        return { shown: true, gone: buying };
      },
      "buy"
    );
  };
  const showing = () => (gate.state === "shut" || gate.state === "ending") && gate.reason !== "no-manifest" && gate.reason !== "not-own" && gate.reason !== "no-signer" && gate.reason !== "blocked" && gate.reason !== "not-invited";
  for (let i = 0; i < ACCESS_MOST; i++) {
    const offer = () => gate.offers[i];
    controls.add({
      id: i === 0 ? "gate-buy" : `gate-buy-${i + 1}`,
      section,
      icon: "key",
      tone: "primary",
      hotbar: i === 0,
      short: () => gate.signedIn ? "Buy" : "Sign in",
      // With nothing that could be read, the first row is still a way to sign in and show what is held, or to ask again.
      label: () => {
        const o = offer();
        if (o) return `${gate.signedIn && guestHere(controls) ? "Secure this account to buy" : gate.signedIn ? "Buy" : "Sign in to buy"} ${o.name}: ${o.words}`;
        if (gate.byInvitation && !gate.signedIn) return "Sign in, to show you are invited";
        return gate.signedIn ? "Ask again what this costs" : "Sign in, to show what you hold";
      },
      hidden: () => !showing() || !offer() && (i > 0 || gate.offers.length > 0),
      act: () => press2(offer()?.listing)
    });
  }
  const refresh = () => {
    const closed = gate.state === "shut" || gate.state === "ending";
    if (!closed) saidFor = "";
    else if (saidFor !== gate.state && (gate.state === "ending" || gate.read || !showing())) {
      saidFor = gate.state;
      controls.say(gate.why);
    }
    controls.signal("gate");
  };
  gate.onChange(refresh);
  refresh();
  addOwnersScreen(controls, gate, opts);
  return { refresh, press: press2 };
}
var SCREEN_MOST = 40;
function addOwnersScreen(controls, gate, opts) {
  let profiles = null;
  const nameOf = (key) => profiles?.get(key)?.name || shortNpub2(key);
  const typed = [];
  const rows = /* @__PURE__ */ new Set();
  const inHeadset2 = () => !!opts.presenting?.();
  const stepOut = "Take the headset off to change who comes in: your sign-in window can't be shown in here.";
  controls.addSection({
    id: "guests",
    label: "Who comes in",
    icon: "people",
    note: () => {
      if (!gate.keeper) return "";
      const lists = [];
      if (gate.byInvitation) lists.push(gate.invites === "read" ? `${count(gate.guests?.length ?? 0, "person", "people")} invited` : gate.invites === "not-found" ? "nobody invited yet" : "who is invited couldn't be read just now");
      lists.push(gate.lists === "read" || gate.lists === "not-found" ? `${count(gate.ownerBlocked.length, "person", "people")} kept out` : "who is kept out couldn't be read just now");
      return `Anyone can read this list. ${capital(lists.join(", "))}.${inHeadset2() ? ` ${stepOut}` : ""}`;
    }
  });
  const listed = () => [...gate.guests ?? [], ...gate.ownerBlocked];
  const isGuest = (key) => (gate.guests ?? []).includes(key);
  const change = (key, what) => {
    if (inHeadset2()) return controls.say(stepOut);
    const name = nameOf(key);
    const asking = what === "allow" ? `let ${name} in` : what === "unallow" ? `take ${name} off the list` : what === "block" ? `block ${name}` : `unblock ${name}`;
    controls.say(`${gate.host || "Your sign-in address"} is asking you to ${asking}. Say yes there.`);
    void gate.changeList(what, key).then((r) => {
      controls.say(r.ok ? `${name}: ${r.said}` : r.said);
      refresh();
    });
  };
  const people = () => {
    if (!gate.keeper) return [];
    const me = gate.keeper;
    const all = [...listed(), ...opts.here?.() ?? [], ...opts.follows?.() ?? [], ...typed];
    return [...new Set(all)].filter((k) => isHex642(k) && k !== me).slice(0, SCREEN_MOST);
  };
  const addRows = (key) => {
    controls.add(
      {
        id: `guests-allow-${key}`,
        section: "guests",
        icon: "door",
        hidden: () => !gate.keeper || !gate.byInvitation,
        label: () => isGuest(key) ? `${nameOf(key)}: invited. Take them off the list` : `Let ${nameOf(key)} in`,
        short: () => isGuest(key) ? "Take off" : "Let in",
        act: () => change(key, isGuest(key) ? "unallow" : "allow")
      },
      {
        id: `guests-block-${key}`,
        section: "guests",
        icon: "exit",
        tone: "warn",
        hidden: () => !gate.keeper,
        label: () => gate.ownerBlocked.includes(key) ? `${nameOf(key)}: kept out. Unblock them` : `Block ${nameOf(key)}`,
        short: () => gate.ownerBlocked.includes(key) ? "Unblock" : "Block",
        act: () => change(key, gate.ownerBlocked.includes(key) ? "unblock" : "block")
      }
    );
  };
  controls.add({
    id: "guests-copied",
    section: "guests",
    icon: "you",
    hidden: () => !gate.keeper,
    // A row typed into: the key is pasted or typed in the menu's own box and taken at the press. So it works in a
    // world shown in its client's frame, which a browser never lets read what was copied. Where the menu has no box
    // (a headset's console draws the row as a button), what was copied is read, as before.
    kind: "field",
    label: "Add someone by key (npub1\u2026)",
    short: "By key",
    act: async (given) => {
      let text = given ?? "";
      if (given === void 0) {
        try {
          text = await (opts.copied ? opts.copied() : navigator.clipboard.readText());
        } catch {
          return controls.say(copiedRefused("Copy someone's key (npub1\u2026)"));
        }
      }
      const key = keyIn(text);
      if (!key) return controls.say("That isn't someone's key. Copy their npub1\u2026 and press again.");
      if (key === gate.keeper) return controls.say("That's your own key: you are always let in.");
      typed.unshift(key);
      refresh();
      controls.say(`${nameOf(key)} is in the list below: let them in, or block them.`);
    }
  });
  const refresh = () => {
    const now = people();
    if (now.length && !profiles) {
      profiles = createProfiles(opts.names ? { query: opts.names } : {});
      profiles.onChange(() => controls.signal("gate"));
    }
    if (now.length) void profiles?.fetch(now);
    for (const key of [...rows]) {
      if (now.includes(key)) continue;
      controls.remove(`guests-allow-${key}`);
      controls.remove(`guests-block-${key}`);
      rows.delete(key);
    }
    for (const key of now) {
      if (rows.has(key)) continue;
      addRows(key);
      rows.add(key);
    }
  };
  gate.onChange(refresh);
  refresh();
}
var count = (n, one, many) => `${n} ${n === 1 ? one : many}`;
var capital = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// packages/sdk/src/people.ts
import { DEFAULT_RELAYS as DEFAULT_RELAYS3, FOLLOWS_KIND, followsIn, isFollowAsked, isHex64 as isHex643, newestFollows, publishEvent as publishEvent2, queryRelays as queryRelays2, verifyEvent as verifyEvent2 } from "@nswp/core";
var KEPT_MOST = 4e5;
var FRESH_MS2 = 6e4;
function createPeople(opts) {
  const { hand } = opts;
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays2;
  const publish = opts.publish ?? publishEvent2;
  const usual = () => opts.relays ?? DEFAULT_RELAYS3;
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
  const keyFor = (who) => `nswp:follows:${who}`;
  const readKept = (who) => {
    try {
      const kept2 = JSON.parse(store?.getItem(keyFor(who)) ?? "null");
      return verifyEvent2(kept2) && kept2.kind === FOLLOWS_KIND && kept2.pubkey === who ? kept2 : null;
    } catch {
      return null;
    }
  };
  const keep = (list) => {
    try {
      const text = JSON.stringify(list);
      if (text.length <= KEPT_MOST) store?.setItem(keyFor(list.pubkey), text);
      else store?.removeItem(keyFor(list.pubkey));
    } catch {
    }
  };
  const ownRelays = (key) => relaysOf(key, { usual: usual(), mine: true, query, publish, now });
  let known = null;
  let looking = null;
  let offered = null;
  const look = async (who) => {
    const kept2 = readKept(who);
    const onNewer = (later) => {
      const newer = newestFollows(later.events.filter((e) => verifyEvent2(e)), who);
      if (!newer || !known || known.who !== who || known.list && newer.created_at <= known.list.created_at) return;
      keep(newer);
      known = { ...known, list: newer, answered: true };
      changed();
    };
    const got = await askOwn({ kinds: [FOLLOWS_KIND], authors: [who], limit: 4 }, who, { usual: usual(), mine: { kept: kept2 }, query, publish, timeoutMs: 4e3, now, onNewer }).catch(() => null);
    const answered = !!got && got.state !== "unreached";
    const own = got?.own ?? [];
    const found = newestFollows((got?.events ?? []).filter((e) => verifyEvent2(e)), who);
    const list = found && kept2 ? kept2.created_at > found.created_at ? kept2 : found : found ?? kept2;
    if (kept2 && list === kept2 && answered && (!found || found.id !== kept2.id)) void sendWell(kept2, { own, usual: usual(), publish, query, now }).catch(() => null);
    if (list && list !== kept2) keep(list);
    if (hand.pubkey() !== who) return;
    known = { who, list, answered, own, at: now() };
    changed();
  };
  const load = async (fresh = false) => {
    const who = hand.pubkey();
    if (!who) {
      if (known) {
        known = null;
        changed();
      }
      return null;
    }
    if (known && known.who !== who) known = null;
    if (!fresh && known && now() - known.at < FRESH_MS2) return followsIn(known.list);
    looking ??= look(who).finally(() => {
      looking = null;
    });
    await looking;
    return known && known.who === who ? followsIn(known.list) : null;
  };
  const change = async (pubkey, adding, name) => {
    const who = hand.pubkey();
    const them = name || "them";
    if (!who) return { ok: false, why: "signed-out", said: "Sign in to follow people." };
    if (!isHex643(pubkey) || pubkey === who) return { ok: false, why: "refused", said: "That isn't someone who can be followed." };
    if (!hand.ready()) return { ok: false, why: "not-allowed", said: "This place hasn't been let change who you follow." };
    await load(true);
    const at3 = known && known.who === who ? known : null;
    if (!at3) return { ok: false, why: "unreachable", said: "Your follow list couldn't be looked for. Nothing was changed." };
    const list = at3.list;
    if (!list) {
      if (!at3.answered) return { ok: false, why: "unreachable", said: "No relay could be reached to find who you follow, so nothing was changed. Try again in a moment." };
      if (!adding) return { ok: false, why: "already", said: `You don't follow ${them}.` };
      if (!offered || offered.who !== pubkey || now() - offered.at > 12e4) {
        offered = { who: pubkey, at: now() };
        return { ok: false, why: "no-list", said: `No follow list of yours was found. If you follow nobody yet, press again to start one with ${them}.` };
      }
    }
    offered = null;
    const follows = followsIn(list).includes(pubkey);
    if (adding === follows) return { ok: true, why: "already", said: adding ? `You already follow ${them}.` : `You don't follow ${them}.` };
    const asked2 = adding ? { add: pubkey } : { remove: pubkey };
    const signed = await hand.change(list, asked2).catch(() => null);
    if (!signed || !isFollowAsked(signed, { list, ...asked2, pubkey: who })) return { ok: false, why: "refused", said: signed ? "It couldn't be signed. Who you follow is as it was." : refusedWords("It couldn't be signed. Who you follow is as it was.") };
    keep(signed);
    known = { who, list: signed, answered: true, own: known?.own ?? [], at: now() };
    changed();
    const sent2 = await sendWell(signed, { own: await ownRelays(who), usual: usual(), publish, query, now }).catch(() => null);
    if (!sent2 || sent2.took === 0) return { ok: false, why: "not-sent", said: `Signed, but no relay took it. It is kept on this device and will be sent again.` };
    return { ok: true, said: adding ? `You follow ${them}. Anyone can see who you follow.` : `You no longer follow ${them}.` };
  };
  return {
    follows: () => known && known.who === hand.pubkey() ? followsIn(known.list) : null,
    isFollowing(pubkey) {
      return known && known.who === hand.pubkey() && (known.list || known.answered) ? followsIn(known.list).includes(pubkey) : null;
    },
    load,
    follow: (pubkey, name = "") => change(pubkey, true, name),
    unfollow: (pubkey, name = "") => change(pubkey, false, name),
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    }
  };
}

// packages/sdk/src/saves.ts
import { cleanSlot, DEFAULT_RELAYS as DEFAULT_RELAYS4, fitsInSave, publishEvent as publishEvent3, queryRelays as queryRelays3, SAVE_KIND, SAVE_SLOT, verifyEvent as verifyEvent3 } from "@nswp/core";
function createSaves(opts = {}) {
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays3;
  const publish = opts.publish ?? publishEvent3;
  const usual = () => opts.relays ?? DEFAULT_RELAYS4;
  const signer = () => (typeof opts.signer === "function" ? opts.signer() : opts.signer) ?? null;
  const store = (() => {
    if (opts.storage !== void 0) return opts.storage;
    try {
      return globalThis.localStorage ?? null;
    } catch {
      return null;
    }
  })();
  const keyFor = (who, slot) => `nswp:save:${who ?? "guest"}:${slot}`;
  const readLocal = (who, slot) => {
    try {
      const kept2 = JSON.parse(store?.getItem(keyFor(who, slot)) ?? "null");
      return kept2 && typeof kept2.data === "string" && typeof kept2.at === "number" ? { data: kept2.data, at: kept2.at } : null;
    } catch {
      return null;
    }
  };
  const writeLocal = (who, slot, kept2) => {
    try {
      if (!store) return false;
      store.setItem(keyFor(who, slot), JSON.stringify(kept2));
      return true;
    } catch {
      return false;
    }
  };
  const ownRelays = (key) => relaysOf(key, { usual: usual(), mine: true, query, publish, now });
  const fromAccount = async (slot) => {
    const s = signer();
    const who = s?.state === "unlocked" ? s.pubkey : null;
    if (!s || !who) return null;
    const d = await s.find(slot);
    if (!d) return null;
    const got = await askOwn({ kinds: [SAVE_KIND], authors: [who], "#d": [d], limit: 4 }, who, { usual: usual(), mine: { kept: null }, query, publish, timeoutMs: 3500, now }).catch(() => null);
    const newest = (got?.events ?? []).filter((e) => e.kind === SAVE_KIND && e.pubkey === who && e.tags.some((t) => t[0] === "d" && t[1] === d) && verifyEvent3(e)).sort((a, b) => b.created_at - a.created_at)[0];
    if (!newest) return null;
    const opened = await s.open(newest);
    return opened && opened.slot === slot ? { data: opened.data, at: opened.at } : null;
  };
  const load = async (slotIn) => {
    const slot = cleanSlot(slotIn ?? SAVE_SLOT);
    if (!slot) return null;
    const s = signer();
    const who = s?.state === "unlocked" ? s.pubkey : null;
    const here = [readLocal(who, slot), who ? readLocal(null, slot) : null].filter((x) => !!x).sort((a, b) => b.at - a.at)[0] ?? null;
    const there = who ? await fromAccount(slot).catch(() => null) : null;
    const newest = there && (!here || there.at >= here.at) ? { ...there, from: "account" } : here ? { ...here, from: "device" } : null;
    if (newest?.from === "account") writeLocal(who, slot, { data: newest.data, at: newest.at });
    if (who && newest?.from === "device" && !taking.has(slot)) {
      taking.add(slot);
      void toAccount(newest.data, slot, who).catch(() => false).then(() => taking.delete(slot));
    }
    return newest && newest.data !== "" ? newest : null;
  };
  const taking = /* @__PURE__ */ new Set();
  const toAccount = async (data, slot, who) => {
    const s = signer();
    if (!s || s.state !== "unlocked" || s.pubkey !== who) return false;
    const signed = await s.save(slot, data).catch(() => null);
    if (!signed) return false;
    writeLocal(who, slot, { data, at: signed.created_at });
    const sent2 = await sendWell(signed, { own: await ownRelays(who), usual: usual(), publish, query, now }).catch(() => null);
    return !!sent2 && sent2.took > 0;
  };
  const save = async (data, slotIn) => {
    const slot = cleanSlot(slotIn ?? SAVE_SLOT);
    if (!slot || !fitsInSave(data)) return { kept: "nowhere", said: "That is too much to save, or not a slot's name." };
    const s = signer();
    const who = s?.state === "unlocked" ? s.pubkey : null;
    const at3 = Math.floor(now() / 1e3);
    const here = writeLocal(who, slot, { data, at: at3 });
    if (!s || !who) return here ? { kept: "device", said: "Saved on this device. Sign in to keep it with your account." } : { kept: "nowhere", said: "This browser wouldn't keep it." };
    if (await toAccount(data, slot, who).catch(() => false)) return { kept: "account", said: "Saved to your account." };
    return here ? { kept: "device", said: "Saved on this device. It didn't reach your account this time." } : { kept: "nowhere", said: "That wasn't saved." };
  };
  return { load, save, clear: (slot) => save("", slot) };
}

// packages/sdk/src/signing-in.ts
var signingInWho = /* @__PURE__ */ new Set();
function markSigningIn(who, on) {
  if (on) signingInWho.add(who);
  else signingInWho.delete(who);
}
function signingIn() {
  return signingInWho.size > 0;
}

// packages/sdk/src/signer.ts
import { checkDestination, isBagAdded, itemCoordinate, isListSubject, isOwnerListAsked as isOwnerListAsked2, isAchievementAsked, cleanFileBytes, cleanFileName, cleanFileType, cleanInvoice, cleanListing as cleanListing2, cleanThingSold, cleanMessage, cleanTip, readReceipt as readReceipt2, fileUrlNames, cleanMore, cleanWalletUri, PROPOSE_KINDS, provesPayment, cleanOrigin, cleanSlot as cleanSlot2, fitsInSave as fitsInSave2, isFollowAsked as isFollowAsked2, isHex64 as isHex644, isReachAsked, isScoreAsked, isSealAsked, looksLikeWrap, isWhatWasAsked, looksLikeSave, readSignerReply, signerAddresses, signerAt, signerMessage, toLocal, verifyEvent as verifyEvent4, verifyRoomPass, WORLD_TAG } from "@nswp/core";
import { VR_CONFIRM as VR_CONFIRM2, VR_TOKEN } from "@nswp/core";
import { cleanChallenge, cleanSessionsText, isSessionsAuthAsked, isSessionsSealAsked, readSessionsMessage } from "@nswp/core";
var BAG_ADD_WAIT_MS = 2e4;
var NONE = {
  state: "none",
  pubkey: null,
  name: null,
  picture: null,
  about: null,
  remembered: null,
  family: null,
  guest: null,
  device: false,
  vr: [],
  confirming: null,
  confirm: () => false,
  vrOff: () => {
  },
  allowInVr: false,
  askAllow: async () => "refused",
  onRefusedWords: () => () => {
  },
  walletState: async () => null,
  walletReceive: async () => null,
  walletClaim: async () => null,
  walletSend: async () => null,
  walletTake: async () => null,
  filesList: async () => null,
  fileOpen: async () => null,
  fileSave: async () => null,
  host: null,
  more: [],
  offers: null,
  unanswered: false,
  asking: false,
  signingIn: false,
  retry: () => false,
  copy: null,
  unlock: () => false,
  signInFromPhone: () => ({ opened: false, done: Promise.resolve(false) }),
  createFromPhone: () => ({ opened: false, done: Promise.resolve(false) }),
  secureInWindow: () => false,
  propose: () => Promise.resolve(null),
  wallet: () => Promise.resolve(null),
  pay: () => Promise.resolve(null),
  saveFile: () => Promise.resolve(null),
  pickFile: () => Promise.resolve(null),
  tip: () => Promise.resolve(false),
  buy: () => Promise.resolve(null),
  have: () => Promise.resolve(null),
  panel: false,
  lock() {
  },
  sign: async () => null,
  pass: async () => null,
  passWithGrant: async () => null,
  save: async () => null,
  find: async () => null,
  open: async () => null,
  want: () => false,
  follow: async () => null,
  guests: async () => null,
  seal: async () => null,
  unwrap: async () => null,
  reach: async () => null,
  sessionsAuth: async () => null,
  sessionsSeal: async () => null,
  sessionsOpen: async () => null,
  score: async () => null,
  achieve: async () => null,
  bagAdd: async () => ({ refused: null }),
  onChange: () => () => {
  },
  whenAnswered: async () => {
  },
  dispose() {
  }
};
function namedAddresses(at3) {
  try {
    const signer = new URL(at3.signer);
    const win = new URL(at3.window);
    if (signer.protocol !== "https:" || win.origin !== signer.origin) return null;
    return { origin: signer.origin, signer: signer.href, window: win.href };
  } catch {
    return null;
  }
}
var ASK_PERSON_MS = 5 * 6e4;
var SIGN_IN_GRACE_MS = 3e3;
function createWorldSigner(opts) {
  const real = opts.at ? namedAddresses(opts.at) : signerAt(opts.under) ?? signerAddresses(opts.airlock);
  if (!real || typeof document === "undefined") return NONE;
  const test = new URLSearchParams(opts.search ?? location.search).get("signer") === "test";
  const watchers = /* @__PURE__ */ new Set();
  const pending = /* @__PURE__ */ new Map();
  const kept2 = /* @__PURE__ */ new Map();
  const askAbout = (request, read, ms = 8e3) => new Promise((done) => {
    const timer = setTimeout(() => {
      kept2.delete(request.id);
      done(null);
    }, ms);
    kept2.set(request.id, { answer: (reply) => done(reply ? read(reply) : null), timer });
    tell(request);
  });
  const put = /* @__PURE__ */ new Map();
  let state = "none";
  let pubkey = null;
  let name = null;
  let picture = null;
  let about = null;
  let remembered = null;
  let family = null;
  let guest = null;
  let device = false;
  let vr = [];
  let confirming = null;
  let allowInVr = false;
  const answering = /* @__PURE__ */ new Map();
  const wordsHeard = /* @__PURE__ */ new Set();
  const heard = (words) => {
    if (!words || !vr.length) return;
    for (const fn of [...wordsHeard]) fn(words);
  };
  const ownFamily = (() => {
    try {
      const here = new URL(location.origin);
      if (here.protocol !== "https:") return "";
      const seen = checkDestination(here.origin);
      const domain = seen.ok ? seen.value.registrableDomain : null;
      return domain ? `https://*.${domain}` : "";
    } catch {
      return "";
    }
  })();
  let familyAsked = false;
  let more = [];
  let offers = null;
  let origin = "";
  let windowAt = "";
  let frame2 = null;
  let disposed = false;
  const named = !!opts.at || !!signerAt(opts.under);
  let waited = false;
  let asking = false;
  let again = 0;
  let waiting;
  const signInToken = {};
  let signingInNow = false;
  let signInCap;
  let signInLook;
  let signInGrace;
  const endSignIn = () => {
    clearTimeout(signInCap);
    clearInterval(signInLook);
    clearTimeout(signInGrace);
    markSigningIn(signInToken, false);
    if (!signingInNow) return;
    signingInNow = false;
    changed();
  };
  const beginSignIn = (opened) => {
    if (disposed) return;
    endSignIn();
    signingInNow = true;
    markSigningIn(signInToken, true);
    signInCap = setTimeout(endSignIn, ASK_PERSON_MS);
    if (opened)
      signInLook = setInterval(() => {
        if (!opened.closed) return;
        clearInterval(signInLook);
        signInGrace = setTimeout(endSignIn, SIGN_IN_GRACE_MS);
      }, 400);
    changed();
  };
  let signerUrl = "";
  const reload = () => {
    if (frame2 && signerUrl) frame2.src = signerUrl;
  };
  const wait = () => {
    waited = false;
    clearTimeout(waiting);
    waiting = setTimeout(() => {
      if (state !== "none" || disposed) return;
      if (signingInNow) return wait();
      if (again === 0) {
        again = 1;
        reload();
        return wait();
      }
      waited = true;
      asking = false;
      changed();
    }, 1e4);
  };
  wait();
  let answered = false;
  const firstAnswer = /* @__PURE__ */ new Set();
  let n = 0;
  const changed = () => {
    for (const fn of watchers) fn();
  };
  const tell = (message) => frame2?.contentWindow?.postMessage(signerMessage(message), origin);
  const showPage = (signIn = false) => {
    if (!windowAt) return false;
    if (!test && clientSignsInAt() === real.origin && askClientForSignIn("ask")) {
      if (signIn) beginSignIn(null);
      return true;
    }
    try {
      const opened = window.open(`${windowAt}${test ? "?signer=test" : ""}`, "nswp-connect", "popup,width=460,height=660");
      if (opened && signIn) beginSignIn(opened);
      return !!opened;
    } catch {
      return false;
    }
  };
  const putToThem = (request, read, o = {}) => new Promise((done) => {
    for (const [id, earlier] of put) {
      put.delete(id);
      clearTimeout(earlier.timer);
      earlier.finish(null);
      if (confirming?.ask === id) {
        confirming = null;
        changed();
      }
    }
    const timer = setTimeout(() => {
      put.delete(request.id);
      done(null);
    }, o.within ?? 8e3);
    put.set(request.id, { shown: false, finish: (reply) => done(reply ? read(reply) : null), timer, ...o.drawn ? { drawn: o.drawn } : {} });
    tell(request);
  });
  const onMessage = (e) => {
    if (!frame2 || e.source !== frame2.contentWindow || e.origin !== origin) return;
    const reply = readSignerReply(e.data);
    if (!reply) return;
    if (reply.t === "refused" && device) tellRefused({ device, words: reply.words ?? "" });
    if (reply.t === "ready") {
      asking = false;
      if (state === "none") state = "locked";
      if (ownFamily && !familyAsked) {
        familyAsked = true;
        tell({ t: "want", id: `w${++n}`, family: ownFamily, guest: true });
      }
      tell({ t: "state", id: `s${++n}` });
      return changed();
    }
    if (reply.t === "state") {
      answered = true;
      asking = false;
      state = reply.unlocked ? "unlocked" : "locked";
      pubkey = reply.unlocked ? reply.pubkey ?? null : null;
      name = reply.unlocked ? reply.name ?? null : null;
      picture = reply.unlocked ? reply.picture ?? null : null;
      about = reply.unlocked ? reply.about ?? null : null;
      remembered = reply.unlocked ? reply.remembered ?? null : null;
      more = reply.unlocked ? cleanMore(reply.more) : [];
      if (reply.offers) offers = reply.offers;
      if (typeof reply.familyTaken === "boolean") family = reply.familyTaken;
      guest = reply.unlocked && typeof reply.guest === "boolean" ? reply.guest : null;
      device = reply.unlocked && reply.device === true;
      if (state === "unlocked" && guest !== true) endSignIn();
      vr = reply.unlocked ? [...reply.vr ?? []] : [];
      allowInVr = reply.allowInVr === true;
      if (confirming && !vr.length && !(allowInVr && confirming.what === "allow")) confirming = null;
      const pressed = reply.id ? answering.get(reply.id) : void 0;
      if (pressed !== void 0) {
        answering.delete(reply.id);
        const was = put.get(pressed);
        if (was) {
          put.delete(pressed);
          clearTimeout(was.timer);
          was.finish(reply);
        }
      }
      tellRefused({ device });
      for (const go of [...firstAnswer]) go();
      return changed();
    }
    const askedFor = answering.get(reply.id);
    if (askedFor !== void 0) answering.delete(reply.id);
    const forAsk = askedFor ?? reply.id;
    const personal = put.get(forAsk);
    if (personal) {
      const end = (answer) => {
        put.delete(forAsk);
        clearTimeout(personal.timer);
        if (confirming?.ask === forAsk) {
          confirming = null;
          changed();
        }
        personal.finish(answer);
      };
      if (reply.t === "confirm" && askedFor === void 0) {
        const { t: _t, id: _id, ...asked2 } = reply;
        clearTimeout(personal.timer);
        personal.timer = setTimeout(() => end(null), VR_CONFIRM2.withinMs);
        confirming = { ...asked2, ask: forAsk, shown: Date.now() };
        personal.drawn?.();
        changed();
        return;
      }
      if (reply.t === "refused") heard(reply.words);
      if (reply.t !== "asking" || askedFor !== void 0) return end(reply.t === "refused" || reply.t === "confirm" ? null : reply);
      if (personal.shown) return;
      personal.shown = true;
      clearTimeout(personal.timer);
      personal.timer = setTimeout(() => end(null), ASK_PERSON_MS);
      if (!showPage()) end(null);
      return;
    }
    const question = kept2.get(reply.id);
    if (question) {
      kept2.delete(reply.id);
      clearTimeout(question.timer);
      if (reply.t === "refused") heard(reply.words);
      return question.answer(reply.t === "refused" && !reply.why ? null : reply);
    }
    const waiting2 = pending.get(reply.id);
    if (!waiting2) return;
    pending.delete(reply.id);
    clearTimeout(waiting2.timer);
    if (reply.t !== "signed") return waiting2.done(null);
    const signed = reply.event;
    if (waiting2.session) {
      const grant = reply.device;
      const checked = verifyRoomPass(signed, { origin: location.origin, session: waiting2.session, ...grant ? { device: grant } : {} });
      const theirs = checked.ok && checked.value.pubkey === pubkey;
      return waiting2.done(theirs ? signed : null, theirs && grant && checked.value.device ? grant : void 0);
    }
    if (!waiting2.asked) return waiting2.done(null);
    const marked = Array.isArray(signed?.tags) && signed.tags.some((t) => t[0] === WORLD_TAG && t[1] === cleanOrigin(location.origin));
    waiting2.done(verifyEvent4(signed) && signed.pubkey === pubkey && marked && isWhatWasAsked(waiting2.asked, signed) ? signed : null);
  };
  void (async () => {
    try {
      const there = opts.at ? async (address) => address : toLocal;
      signerUrl = await there(real.signer);
      windowAt = await there(real.window);
      origin = new URL(signerUrl).origin;
      if (disposed) return;
      frame2 = document.createElement("iframe");
      frame2.title = "Signer";
      frame2.setAttribute("aria-hidden", "true");
      frame2.tabIndex = -1;
      frame2.setAttribute("allow", "");
      frame2.referrerPolicy = "no-referrer";
      frame2.style.cssText = "position:fixed;left:-10px;top:-10px;width:1px;height:1px;border:0;visibility:hidden;pointer-events:none";
      addEventListener("message", onMessage);
      frame2.addEventListener("load", () => {
        for (const after of [0, 400, 1200, 3e3]) {
          setTimeout(() => {
            if (!answered && !disposed) tell({ t: "state", id: `s${++n}` });
          }, after);
        }
      });
      frame2.src = signerUrl;
      document.body.append(frame2);
    } catch {
    }
  })();
  const vrAsk = (part) => state === "unlocked" && !!frame2 && vr.includes(part);
  const walletOf = (r) => ({ balance: r.balance, mints: r.mints, ...r.claimed !== void 0 ? { claimed: r.claimed } : {} });
  const fromPhone = (mode, ok) => {
    const nothing = { opened: false, done: Promise.resolve(false) };
    if (!windowAt) return nothing;
    let win = null;
    try {
      win = window.open(`${new URL(windowAt).origin}/headset/${mode}`, "bitlogin-headset", "popup");
    } catch {
      win = null;
    }
    if (!win) return nothing;
    const opened = win;
    beginSignIn(opened);
    const done = new Promise((answer) => {
      const look = setInterval(() => {
        if (!opened.closed || disposed) return;
        clearInterval(look);
        tell({ t: "state", id: `s${++n}` });
        setTimeout(() => answer(ok()), 1500);
      }, 400);
    });
    return { opened: true, done };
  };
  const passWithGrant = (session) => {
    if (state !== "unlocked" || !frame2) return Promise.resolve(null);
    const id = `p${++n}`;
    return new Promise((answer) => {
      const done = (pass, grant) => answer(pass ? { pass, ...grant ? { device: grant } : {} } : null);
      const timer = setTimeout(() => {
        pending.delete(id);
        done(null);
      }, 8e3);
      pending.set(id, { session, done, timer });
      tell({ t: "pass", id, session });
    });
  };
  return {
    get state() {
      return state;
    },
    get pubkey() {
      return pubkey;
    },
    get name() {
      return name;
    },
    get picture() {
      return picture;
    },
    get about() {
      return about;
    },
    get family() {
      return family;
    },
    get device() {
      return device;
    },
    get guest() {
      return guest;
    },
    get remembered() {
      return remembered;
    },
    get more() {
      return more;
    },
    get offers() {
      return offers;
    },
    get unanswered() {
      return named && waited && state === "none" && !disposed;
    },
    get asking() {
      return asking && state === "none" && !disposed;
    },
    get signingIn() {
      return signingInNow && !disposed;
    },
    retry() {
      if (!named || state !== "none" || disposed || !frame2) return false;
      again++;
      asking = true;
      reload();
      wait();
      changed();
      return true;
    },
    get copy() {
      return origin && origin !== real.origin ? origin : null;
    },
    // The signer's real address, never a development server's copy of it: it is what the visitor should recognise.
    get host() {
      try {
        return new URL(real.origin).host;
      } catch {
        return null;
      }
    },
    get panel() {
      return !test && clientSignsInAt() === real.origin;
    },
    unlock() {
      return state !== "none" && showPage(true);
    },
    signInFromPhone() {
      if (state === "none" || state === "unlocked" && guest !== true || !windowAt) return { opened: false, done: Promise.resolve(false) };
      return fromPhone("", () => state === "unlocked" && guest !== true);
    },
    createFromPhone() {
      if (state !== "unlocked" || guest !== true || !windowAt) return { opened: false, done: Promise.resolve(false) };
      return fromPhone("#create", () => state === "unlocked" && guest !== true);
    },
    secureInWindow() {
      if (state !== "unlocked" || guest !== true || !windowAt) return false;
      try {
        const opened = window.open(`${windowAt}${test ? "?signer=test" : ""}#secure`, "nswp-connect", "popup,width=460,height=660");
        if (opened) beginSignIn(opened);
        return !!opened;
      } catch {
        return false;
      }
    },
    get vr() {
      return vr;
    },
    get confirming() {
      if (!confirming) return null;
      const { ask: _ask, ...shown2 } = confirming;
      return shown2;
    },
    confirm(yes, file, account) {
      const c = confirming;
      if (!c || !frame2) return false;
      const age = Date.now() - c.shown;
      if (yes && age < VR_CONFIRM2.guardMs || age > VR_CONFIRM2.withinMs) return false;
      if (yes && c.what === "pick" && !c.files?.some((f) => f.id === file)) return false;
      const offered = c.what === "allow" && c.accounts?.some((a) => a.n === account);
      if (yes && c.what === "allow" && !offered) return false;
      confirming = null;
      changed();
      const id = `c${++n}`;
      answering.set(id, c.ask);
      const personal = put.get(c.ask);
      if (personal) {
        clearTimeout(personal.timer);
        personal.timer = setTimeout(() => {
          put.delete(c.ask);
          answering.delete(id);
          personal.finish(null);
        }, ASK_PERSON_MS);
      }
      tell({ t: "confirmed", id, confirm: c.confirm, yes, ...yes && file ? { file } : {}, ...c.what === "allow" ? { answer: yes ? "allow" : "no", ...offered ? { account } : {} } : {} });
      return true;
    },
    get allowInVr() {
      return allowInVr;
    },
    askAllow() {
      if (!allowInVr || !frame2) return Promise.resolve("refused");
      return new Promise((done) => {
        void putToThem({ t: "allow", id: `al${++n}` }, (reply) => reply.t === "state" ? true : null, { within: 3e3, drawn: () => done("drawn") }).then(() => done("refused"));
      });
    },
    vrOff() {
      if (!vr.length) return;
      vr = [];
      confirming = null;
      changed();
      tell({ t: "vrOff", id: `o${++n}` });
    },
    onRefusedWords(fn) {
      wordsHeard.add(fn);
      return () => wordsHeard.delete(fn);
    },
    walletState() {
      if (!vrAsk("wallet")) return Promise.resolve(null);
      return askAbout({ t: "walletState", id: `ws${++n}` }, (reply) => reply.t === "wallet-state" ? walletOf(reply) : null);
    },
    walletReceive(sats, mint) {
      if (!vrAsk("wallet") || !Number.isSafeInteger(sats) || sats < 1) return Promise.resolve(null);
      return askAbout({ t: "walletReceive", id: `wr${++n}`, sats, ...mint ? { mint } : {} }, (reply) => reply.t === "invoice" ? { invoice: reply.invoice, quote: reply.quote, sats: reply.sats } : null);
    },
    walletClaim(quote) {
      if (!vrAsk("wallet") || !quote || quote.length > 200) return Promise.resolve(null);
      return askAbout({ t: "walletClaim", id: `wc${++n}`, quote }, (reply) => reply.t === "wallet-state" ? walletOf(reply) : null);
    },
    walletSend(invoice) {
      const asked2 = cleanInvoice(invoice);
      if (!vrAsk("wallet") || !asked2) return Promise.resolve(null);
      return putToThem({ t: "walletSend", id: `wp${++n}`, invoice: asked2 }, (reply) => reply.t === "paid" ? { preimage: reply.preimage ?? null } : null);
    },
    walletTake(token) {
      const asked2 = token.trim();
      if (!vrAsk("wallet") || !VR_TOKEN.test(asked2)) return Promise.resolve(null);
      return putToThem({ t: "walletTake", id: `wt${++n}`, token: asked2 }, (reply) => reply.t === "wallet-state" ? walletOf(reply) : null);
    },
    filesList() {
      if (!vrAsk("files")) return Promise.resolve(null);
      return askAbout({ t: "filesList", id: `fl${++n}` }, (reply) => reply.t === "files" ? reply.files : null);
    },
    fileOpen(file) {
      if (!vrAsk("files") || !/^[A-Za-z0-9_-]{1,80}$/.test(file)) return Promise.resolve(null);
      return askAbout({ t: "fileOpen", id: `fo${++n}`, file }, (reply) => reply.t === "file" ? { name: reply.name, type: reply.type, bytes: reply.bytes } : null);
    },
    fileSave(file) {
      const name2 = cleanFileName(file.name);
      const bytes = cleanFileBytes(file.bytes);
      if (!vrAsk("files") || !name2 || !bytes) return Promise.resolve(null);
      return putToThem({ t: "fileSave", id: `fv${++n}`, name: name2, type: cleanFileType(file.type), bytes, private: file.private !== false }, (reply) => reply.t === "file-saved" ? { name: reply.name, size: reply.size, private: reply.private } : null);
    },
    propose(note) {
      const asked2 = { kind: note.kind, content: note.content, tags: note.tags ?? [] };
      if (state !== "unlocked" || !frame2 || !PROPOSE_KINDS.includes(asked2.kind)) return Promise.resolve(null);
      return putToThem({ t: "propose", id: `r${++n}`, event: asked2 }, (reply) => {
        if (reply.t !== "signed") return null;
        const signed = reply.event;
        const marked = Array.isArray(signed?.tags) && signed.tags.some((t) => t[0] === WORLD_TAG && t[1] === cleanOrigin(location.origin));
        return verifyEvent4(signed) && signed.pubkey === pubkey && marked && isWhatWasAsked(asked2, signed) ? signed : null;
      });
    },
    wallet() {
      if (state !== "unlocked" || !frame2) return Promise.resolve(null);
      return putToThem({ t: "wallet", id: `v${++n}` }, (reply) => reply.t === "wallet" ? cleanWalletUri(reply.uri) || null : null);
    },
    saveFile(file) {
      const name2 = cleanFileName(file.name);
      const bytes = cleanFileBytes(file.bytes);
      if (state !== "unlocked" || !frame2 || !name2 || !bytes) return Promise.resolve(null);
      return putToThem(
        { t: "file-save", id: `fs${++n}`, name: name2, type: cleanFileType(file.type), bytes, private: file.private !== false },
        (reply) => (
          // An address is passed on only for a public file, and only if it names exactly the bytes that were offered.
          reply.t === "file-saved" ? { name: reply.name, size: reply.size, private: reply.private, url: !reply.private && reply.url && fileUrlNames(reply.url, bytes) ? reply.url : null } : null
        )
      );
    },
    pickFile() {
      if (state !== "unlocked" || !frame2) return Promise.resolve(null);
      return putToThem({ t: "file-pick", id: `fp${++n}` }, (reply) => reply.t === "file" ? { name: reply.name, type: reply.type, bytes: reply.bytes, url: reply.url && fileUrlNames(reply.url, reply.bytes) ? reply.url : null } : null);
    },
    tip(o) {
      const sats = cleanTip(o.sats);
      if (state !== "unlocked" || !frame2 || sats === null || o.to !== void 0 && !isHex644(o.to)) return Promise.resolve(false);
      return putToThem({ t: "tip", id: `t${++n}`, sats, ...o.to ? { to: o.to } : {} }, (reply) => reply.t === "paid" ? true : null).then((paid) => paid === true);
    },
    buy(listing) {
      const asked2 = cleanListing2(listing) || cleanThingSold(listing);
      if (state !== "unlocked" || !frame2 || !asked2) return Promise.resolve(null);
      return putToThem({ t: "buy", id: `b${++n}`, listing: asked2 }, (reply) => {
        if (reply.t !== "bought") return null;
        const checked = readReceipt2(reply.receipt, { listing: asked2, buyer: pubkey ?? "" });
        return checked.ok ? { ...checked.receipt, event: reply.receipt, delivery: reply.delivery ?? null, proof: reply.proof ?? null } : null;
      });
    },
    have(listing) {
      const asked2 = cleanListing2(listing) || cleanThingSold(listing);
      if (state !== "unlocked" || !frame2 || !asked2) return Promise.resolve(null);
      return askAbout({ t: "have", id: `h${++n}`, listing: asked2 }, (reply) => {
        if (reply.t !== "receipt") return null;
        const checked = readReceipt2(reply.receipt, { listing: asked2, buyer: pubkey ?? "" });
        return checked.ok ? { ...checked.receipt, event: reply.receipt, proof: reply.proof ?? null } : null;
      });
    },
    pay(invoice) {
      const asked2 = cleanInvoice(invoice);
      if (state !== "unlocked" || !frame2 || !asked2) return Promise.resolve(null);
      return putToThem({ t: "pay", id: `y${++n}`, invoice: asked2 }, (reply) => reply.t === "paid" ? { preimage: reply.preimage ?? null, proven: !!reply.preimage && provesPayment(asked2, reply.preimage) } : null);
    },
    lock() {
      if (state === "unlocked") tell({ t: "lock", id: `l${++n}` });
    },
    sign(note) {
      if (state !== "unlocked" || !frame2) return Promise.resolve(null);
      const asked2 = { kind: note.kind, content: note.content, tags: note.tags ?? [] };
      const id = `q${++n}`;
      return new Promise((done) => {
        const timer = setTimeout(() => {
          pending.delete(id);
          done(null);
        }, 8e3);
        pending.set(id, { asked: asked2, done, timer });
        tell({ t: "sign", id, event: asked2 });
      });
    },
    pass(session) {
      return passWithGrant(session).then((got) => got?.pass ?? null);
    },
    passWithGrant,
    save(slot, data) {
      if (state !== "unlocked" || !frame2 || !cleanSlot2(slot) || !fitsInSave2(data)) return Promise.resolve(null);
      return askAbout({ t: "save", id: `s${++n}`, slot, data }, (reply) => reply.t === "signed" && verifyEvent4(reply.event) && looksLikeSave(reply.event, pubkey) ? reply.event : null);
    },
    find(slot) {
      if (state !== "unlocked" || !frame2 || !cleanSlot2(slot)) return Promise.resolve(null);
      return askAbout({ t: "find", id: `f${++n}`, slot }, (reply) => reply.t === "found" ? reply.d : null);
    },
    open(event) {
      if (state !== "unlocked" || !frame2 || !verifyEvent4(event) || !looksLikeSave(event, pubkey)) return Promise.resolve(null);
      return askAbout({ t: "open", id: `o${++n}`, event }, (reply) => reply.t === "opened" ? { slot: reply.slot, data: reply.data, at: reply.at } : null);
    },
    want(asked2) {
      const wanted2 = cleanMore([...asked2]).filter((name2) => !offers || offers.includes(name2));
      if (state === "none" || !frame2 || wanted2.length === 0) return false;
      tell({ t: "want", id: `w${++n}`, more: wanted2 });
      return true;
    },
    follow(list, change) {
      const add = "add" in change ? change.add : void 0;
      const remove = "remove" in change ? change.remove : void 0;
      if (state !== "unlocked" || !frame2 || !more.includes("follows") || !isHex644(add ?? remove)) return Promise.resolve(null);
      return askAbout({ t: "follow", id: `w${++n}`, list, ...add ? { add } : { remove } }, (reply) => reply.t === "signed" && isFollowAsked2(reply.event, { list, ...add ? { add } : { remove }, pubkey }) ? reply.event : null);
    },
    guests(o) {
      if (state !== "unlocked" || !frame2 || !pubkey || !isListSubject(o.world) || !isHex644(o.key)) return Promise.resolve(null);
      if (o.list === null && o.none !== true) return Promise.resolve(null);
      const asked2 = { list: o.list, subject: o.world, change: o.change, key: o.key, pubkey };
      return putToThem({ t: "guests", id: `g${++n}`, world: o.world, list: o.list, change: o.change, key: o.key, ...o.none === true ? { none: true } : {} }, (reply) => reply.t === "signed" && isOwnerListAsked2(reply.event, asked2) ? reply.event : null);
    },
    seal(to, text) {
      const words = cleanMessage(text);
      if (state !== "unlocked" || !frame2 || !more.includes("messages") || !isHex644(to) || !words) return Promise.resolve(null);
      return askAbout({ t: "seal", id: `m${++n}`, to, text: words }, (reply) => reply.t === "sealed" && isSealAsked(reply, { pubkey, to, text: words }) ? { message: reply.message, seals: reply.seals } : null);
    },
    unwrap(wrap2) {
      if (state !== "unlocked" || !frame2 || !more.includes("messages") || !looksLikeWrap(wrap2, pubkey ?? "")) return Promise.resolve(null);
      return askAbout({ t: "unwrap", id: `m${++n}`, event: wrap2 }, (reply) => reply.t === "message" && (reply.message.from === pubkey || reply.message.to.includes(pubkey ?? "")) ? reply.message : null);
    },
    reach(relays) {
      if (state !== "unlocked" || !frame2 || !more.includes("messages")) return Promise.resolve(null);
      return askAbout({ t: "reach", id: `m${++n}`, relays: [...relays] }, (reply) => reply.t === "signed" && isReachAsked(reply.event, { pubkey, relays }) ? reply.event : null);
    },
    sessionsAuth(relay, challenge) {
      if (state !== "unlocked" || !frame2 || typeof relay !== "string" || relay.length > 300 || !cleanChallenge(challenge)) return Promise.resolve(null);
      return askAbout({ t: "sessionsAuth", id: `s${++n}`, relay, challenge }, (reply) => reply.t === "signed" && isSessionsAuthAsked(reply.event, { pubkey, relay, challenge }) ? reply.event : null);
    },
    sessionsSeal(to, text, replyTo) {
      const words = cleanSessionsText(text);
      if (state !== "unlocked" || !frame2 || !isHex644(to) || !words || replyTo !== void 0 && !isHex644(replyTo)) return Promise.resolve(null);
      const asked2 = { pubkey, to, text: words, ...replyTo ? { replyTo } : {} };
      return askAbout({ t: "sessionsSeal", id: `s${++n}`, to, text: words, ...replyTo ? { replyTo } : {} }, (reply) => reply.t === "sessionsSealed" && isSessionsSealAsked(reply, asked2) ? { message: reply.message, seals: reply.seals } : null);
    },
    sessionsOpen(wrap2) {
      if (state !== "unlocked" || !frame2 || !looksLikeWrap(wrap2, pubkey ?? "")) return Promise.resolve(null);
      return askAbout({ t: "sessionsOpen", id: `s${++n}`, event: wrap2 }, (reply) => {
        if (reply.t === "refused") return reply.why === "not-sessions" ? "not-sessions" : null;
        return reply.t === "sessionsMessage" && pubkey ? readSessionsMessage(reply.message, pubkey) : null;
      });
    },
    score(world, board, score, said = {}) {
      if (state !== "unlocked" || !frame2) return Promise.resolve(null);
      const more2 = { ...said.title ? { title: said.title } : {}, ...said.format === "time" ? { format: "time" } : {} };
      return askAbout({ t: "score", id: `c${++n}`, world, board, score, ...more2 }, (reply) => reply.t === "signed" && isScoreAsked(reply.event, { pubkey, world, board, score, ...more2, origin: location.origin }) ? reply.event : null);
    },
    bagAdd(item, bag) {
      const asked2 = itemCoordinate(item);
      if (state !== "unlocked" || !frame2 || !asked2 || !(guest === true || more.includes("items"))) return Promise.resolve({ refused: null });
      return askAbout(
        { t: "bagAdd", id: `ba${++n}`, item: asked2, ...bag ? { bag } : {} },
        (reply) => reply.t === "bagAdded" ? isBagAdded(reply.event, { pubkey, item: asked2 }) ? { event: reply.event, had: reply.had === true } : { refused: null } : reply.t === "refused" ? { refused: reply.why === "not-sessions" ? null : reply.why ?? null } : null,
        BAG_ADD_WAIT_MS
      ).then((got) => got ?? { refused: null });
    },
    achieve(world, achievement, title) {
      if (state !== "unlocked" || !frame2) return Promise.resolve(null);
      return askAbout({ t: "achieve", id: `a${++n}`, world, achievement, title }, (reply) => reply.t === "signed" && isAchievementAsked(reply.event, { pubkey, world, id: achievement, title, origin: location.origin }) ? reply.event : null);
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    },
    whenAnswered(ms) {
      if (answered || disposed) return Promise.resolve();
      return new Promise((done) => {
        const go = () => {
          clearTimeout(timer);
          firstAnswer.delete(go);
          done();
        };
        const timer = setTimeout(go, ms);
        firstAnswer.add(go);
      });
    },
    dispose() {
      endSignIn();
      disposed = true;
      for (const go of [...firstAnswer]) go();
      clearTimeout(waiting);
      removeEventListener("message", onMessage);
      frame2?.remove();
      frame2 = null;
      for (const w of pending.values()) {
        clearTimeout(w.timer);
        w.done(null);
      }
      pending.clear();
      for (const k of kept2.values()) {
        clearTimeout(k.timer);
        k.answer(null);
      }
      kept2.clear();
      state = "none";
    }
  };
}

// packages/sdk/src/ui/identity.ts
function signerNamed() {
  if (!signerAt2(arrival.signer())) return false;
  try {
    const airlock = portal.airlockFor();
    if (airlock && new URL(airlock).origin === location.origin) return false;
  } catch {
  }
  return true;
}
function hereAs() {
  const who = arrival.identity();
  if (!who) return void 0;
  const handed = signerNow !== null && !signerMadeHere;
  if (!signerNamed() && !handed) return void 0;
  const signer = worldSigner();
  return signer.state === "unlocked" && signer.pubkey === who.pubkey ? who : void 0;
}
var hereWatchers = /* @__PURE__ */ new Set();
function onHereAs(fn) {
  hereWatchers.add(fn);
  return () => void hereWatchers.delete(fn);
}
var seeking = null;
var seekAfter = 0;
function seekPass() {
  if (seeking) return seeking;
  if (!signerNamed()) return Promise.resolve();
  const signer = worldSigner();
  const key = signer.state === "unlocked" ? signer.pubkey : null;
  if (!key || arrival.identity()?.pubkey === key || Date.now() < seekAfter) return Promise.resolve();
  seekAfter = Date.now() + 6e4;
  const secret = crypto.getRandomValues(new Uint8Array(32));
  const sessionKey = [...secret].map((b) => b.toString(16).padStart(2, "0")).join("");
  seeking = signer.passWithGrant(getPublicKey(secret)).then((got) => {
    if (got && signer.state === "unlocked" && signer.pubkey === key && arrival.keepIdentity(got.pass, sessionKey, got.device)) {
      for (const fn of [...hereWatchers]) fn();
    } else if (!got) seekAfter = Infinity;
  }).catch(() => {
  }).finally(() => {
    seeking = null;
  });
  return seeking;
}
var soon = (ms) => new Promise((done) => setTimeout(done, ms));
async function byName(identity) {
  if (!signerNamed()) return identity;
  const signer = worldSigner();
  await signer.whenAnswered(2500);
  if (signer.state !== "unlocked" || !signer.pubkey) return void 0;
  if (identity && signer.pubkey === identityKey(identity)) return identity;
  await Promise.race([seekPass(), soon(3e3)]);
  const who = arrival.identity();
  return who && who.pubkey === signer.pubkey ? { pass: who.pass, sessionKey: who.sessionKey, ...who.device ? { device: who.device } : {} } : void 0;
}
function identityKey(identity) {
  if (!identity.device) return identity.pass.pubkey;
  const checked = verifyRoomPass2(identity.pass, { origin: location.origin, device: identity.device });
  return checked.ok ? checked.value.pubkey : identity.pass.pubkey;
}
function identityWords() {
  const who = hereAs();
  const name = who ? who.name || shortNpub3(who.pubkey) : "";
  return who ? { signedIn: true, name, label: `Here as ${name}. Switch profile, or go as a guest`, short: "You" } : { signedIn: false, name: "", label: "You are a guest here. Sign in", short: "Sign in" };
}
function youCard() {
  const who = hereAs();
  const signer = signerNamed() ? worldSigner() : null;
  if (who) {
    const npub = encodeNpub2(who.pubkey);
    return { title: who.name || shortNpub3(who.pubkey), tag: "Signed in", proven: true, sub: shortNpub3(who.pubkey), copy: npub, text: who.about ?? "", picture: who.picture ?? "", color: "", now: [] };
  }
  if (signer?.state === "unlocked" && signer.pubkey) {
    return { title: signer.name ?? shortNpub3(signer.pubkey), tag: "Signed in to post", proven: false, sub: shortNpub3(signer.pubkey), copy: encodeNpub2(signer.pubkey), text: signer.about ?? "", picture: signer.picture ?? "", color: "", now: [] };
  }
  return null;
}
function identityHost() {
  const airlock = portal.airlockFor();
  try {
    return airlock && namedHere(airlock) ? new URL(airlock).host : null;
  } catch {
    return null;
  }
}
var identitySection = () => ({
  id: "you",
  label: "You",
  icon: "you",
  card: youCard,
  note: () => {
    const host = identityHost();
    if (!signerNamed()) return host ? `Who you are and how you look are kept by ${host}, the place you set out from, and are the same in every world. Changing either takes you there and brings you back here.` : "";
    const at3 = worldSigner().host ?? "your sign-in address";
    const look = host ? `How you look is kept by ${host}, the place you set out from: changing it takes you there and brings you back.` : "";
    const visit = worldSigner().remembered === false ? ` It lasts for this visit: next time, ${at3} asks again. Whether it remembers this world is yours to choose when it asks.` : "";
    if (worldSigner().state === "unlocked") return `You are signed in here by ${at3}.${visit} Signing out here makes you a guest in this world, and nowhere else. ${look}`.trim();
    return `Signing in is done by ${at3}, which asks you itself: this world never sees a password. Until you sign in here, everyone sees a guest. ${look}`.trim();
  }
});
var going = false;
var leave = async (controls, what, leaving2) => {
  if (going) return;
  going = true;
  const host = identityHost() ?? "your own client";
  controls.say(what === "look" ? `Taking you to ${host} to change how you look.` : `Taking you to ${host} to say who you are.`);
  try {
    if (await portal.ask(what, await leaving2({ title: what === "look" ? "Your look" : "Who you are", address: host }))) return;
  } catch {
  }
  going = false;
};
function identityAction(controls, leaving2 = () => ({})) {
  return {
    id: "identity",
    section: "you",
    icon: "you",
    label: () => identityWords().label,
    short: () => identityWords().short,
    // Where a signer was named there is one sign-in, and it is that one (signerAction): this row would be a second.
    // And only towards an Airlock on a site this page names (`namedHere`): it says "Sign in", and a page offers a
    // sign-in only where it names it (protocol/03-arrival.md, "What a page believes of an arrival").
    hidden: () => portal.airlockFor() === null || !namedHere(portal.airlockFor()) || signerNamed(),
    act: () => leave(controls, "identity", leaving2)
  };
}
function unansweredWords(signer) {
  const host = signer.host ?? "your signer";
  const copy = signer.copy ? ` On this development server its copy is at ${signer.copy}: open that address once in a tab, so your browser accepts its certificate, then reload this page.` : " Press this again to ask once more, or reload the page.";
  return `This world asked ${host} for your sign-in and got no answer. It may be unreachable from here, or your browser may have kept it out.${copy} Nothing is wrong with your sign-in.`;
}
var signerNow = null;
var signerMadeHere = false;
var signerChangeFns = /* @__PURE__ */ new Set();
var signerWordFns = /* @__PURE__ */ new Set();
var signerUnhook = null;
var attachSigner = (signer) => {
  signerUnhook?.();
  const offChange = signer.onChange(() => {
    if (signer.state !== "unlocked") seekAfter = 0;
    void seekPass();
    for (const fn of [...signerChangeFns]) fn();
  });
  const offWords = typeof signer.onRefusedWords === "function" ? signer.onRefusedWords((words) => {
    for (const fn of [...signerWordFns]) fn(words);
  }) : () => {
  };
  signerUnhook = () => {
    offChange();
    offWords();
  };
};
function signerPlace() {
  const back = arrival.returnAirlock();
  return { under: arrival.signer(), airlock: back && namedHere(back) ? back : null };
}
var signerInUse = () => {
  if (signerNow) return signerNow;
  signerNow = createWorldSigner(signerPlace());
  signerMadeHere = true;
  attachSigner(signerNow);
  if (typeof document !== "undefined" && signerNamed()) setInterval(() => void seekPass(), 6e4);
  return signerNow;
};
var signerFace = new Proxy({}, {
  get(_, key) {
    if (key === "onChange") return (fn) => (signerChangeFns.add(fn), () => void signerChangeFns.delete(fn));
    if (key === "onRefusedWords") return (fn) => (signerWordFns.add(fn), () => void signerWordFns.delete(fn));
    const signer = signerInUse();
    const value = signer[key];
    return typeof value === "function" ? value.bind(signer) : value;
  }
});
function worldSigner() {
  signerInUse();
  return signerFace;
}
function useWorldSigner(signer) {
  if (signer === signerNow) return;
  const before = signerNow;
  const wasMadeHere = signerMadeHere;
  signerNow = signer;
  signerMadeHere = false;
  attachSigner(signer);
  if (before && wasMadeHere) before.dispose();
  if (before) for (const fn of [...signerChangeFns]) fn();
}
var kept = null;
function worldSaves() {
  return kept ??= createSaves({ signer: () => signerNamed() ? worldSigner() : null });
}
function worldGate(opts = {}) {
  const gate = createPaidGate({ ...opts, signer: () => signerNamed() ? worldSigner() : null });
  if (!pageGate) {
    pageGate = gate;
    gate.onChange(() => {
      for (const fn of [...rulesWatchers]) fn();
    });
    for (const fn of [...rulesWatchers]) fn();
  }
  return gate;
}
var pageGate = null;
var rulesWatchers = /* @__PURE__ */ new Set();
function pageRules() {
  return pageGate ? { blocked: pageGate.ownerBlocked, namedOnly: pageGate.namedOnly, invited: pageGate.invited, takesGuests: pageGate.takesGuests, guestItems: pageGate.guestItems } : { blocked: [], namedOnly: false, invited: null, takesGuests: true, guestItems: true };
}
function onPageRules(fn) {
  rulesWatchers.add(fn);
  return () => void rulesWatchers.delete(fn);
}
var followed = null;
function worldPeople() {
  const signer = () => signerNamed() ? worldSigner() : null;
  return followed ??= createPeople({
    hand: {
      pubkey: () => signer()?.state === "unlocked" ? signer().pubkey : null,
      ready: () => !!signer()?.more.includes("follows"),
      change: (list, change) => signer()?.follow(list, change) ?? Promise.resolve(null)
    }
  });
}
function signInWanted(signer) {
  if (signer.state === "unlocked") return signer.guest === true;
  return !(signer.state === "none" && !signer.unanswered && !signer.asking);
}
function signerAction(controls, opts = {}) {
  const signer = worldSigner();
  let was = signer.state;
  let wasAsking = false;
  const short = () => shortNpub3(signer.pubkey ?? "");
  signer.onChange(() => {
    if (signer.state === "unlocked" && was !== "unlocked") {
      void Promise.race([seekPass(), soon(4e3)]).then(() => {
        if (signer.state !== "unlocked") return;
        const who = hereAs();
        if (signer.guest === true) return controls.say(GUEST_WORDS);
        controls.say(
          who ? `You are signed in here as ${who.name || short()}${signer.remembered === false ? ", for this visit" : ""}. People in a room see your name and picture, and you can send out posts. Signing out is under You.` : `You are signed in here as ${signer.name ?? short()}, and can send out posts. In a room you are still a guest: ${signer.host ?? "your sign-in address"} gave no pass with your name on it.`
        );
      });
    }
    if (signer.state === "locked" && was === "unlocked") controls.say("You are signed out here. Everyone sees a guest, and nothing more can be signed as you.");
    if (wasAsking && !signer.asking && signer.unanswered) controls.say(unansweredWords(signer));
    if (wasAsking && !signer.asking && signer.state === "locked") controls.say(`${signer.host ?? "Your sign-in address"} answered. You can sign in now.`);
    wasAsking = signer.asking;
    was = signer.state;
    controls.signal("signer");
  });
  onHereAs(() => controls.signal("signer"));
  const signedOut = () => (
    // In a headset, signing in is from their phone (the owner's words for the press), or, where the browser shows
    // windows in VR (BitBrowser), in BitLogin's own window, as at a desk.
    opts.presenting?.() && !signer.asking && !signer.unanswered ? headsetSignInLabel() : signer.asking ? `Asking ${signer.host ?? "your signer"} again\u2026` : signer.unanswered ? `${signer.host ?? "Your signer"} didn't answer. Press to ask again` : `Sign in${signer.host ? `, at ${signer.host}` : ""}`
  );
  const signIn = () => {
    const host = signer.host ?? "your own client";
    if (signer.asking) return;
    if (signer.unanswered) {
      if (signer.retry()) return controls.say(`Asking ${host} again. It has ten seconds to answer.`);
      return controls.say(unansweredWords(signer));
    }
    if (opts.presenting?.() && windowsShownInVr()) {
      outOfVr(controls, () => ({ shown: signer.unlock(), gone: whenScreenGone(signer.panel) }), "sign-in");
      return;
    }
    if (opts.presenting?.()) {
      outOfVr(
        controls,
        () => {
          const phone = signer.signInFromPhone();
          return { shown: phone.opened, gone: phone.done.then(() => void 0) };
        },
        "phone"
      );
      return;
    }
    const here = signer.panel;
    if (signer.unlock()) controls.say(here ? `${host} is asking, here. Say yes there, and you are signed in.` : `A window from ${host} has opened. Say yes there, and you are signed in here.`);
    else controls.say(`Your browser didn't let a window open. Allow pop-ups for this site and press this again. Nothing is typed in this world: ${host} asks.`);
  };
  const secure = () => {
    if (opts.presenting?.()) {
      outOfVr(controls, () => ({ shown: askClientForSignIn("secure"), gone: whenScreenGone(true) }), "secure");
      return;
    }
    if (askClientForSignIn("secure")) return controls.say(`${signer.host ?? "Your sign-in address"} is open on "Secure this account", here.`);
    controls.say(`Secure this account from BitPortal's menu: only ${signer.host ?? "your sign-in address"}'s page there can see this guest.`);
  };
  const isGuest = () => signer.state === "unlocked" && signer.guest === true;
  offerSignIn(controls, {
    wanted: () => signInWanted(signer),
    label: signedOut,
    press: () => {
      if (signer.state !== "unlocked") signIn();
    },
    guest: isGuest,
    secure
  });
  return {
    id: "signer",
    section: "you",
    icon: "key",
    // Signed out, it says whose window will open, before anything is pressed: an address to recognise.
    // A guest account is offered one thing here: to secure it, which keeps the same key and everything it has.
    label: () => isGuest() ? `You're a guest on this device. Secure this account` : signer.state === "unlocked" ? `Signed in as ${hereAs()?.name || signer.name || short()}. Sign out here` : signedOut(),
    short: () => isGuest() ? "Secure" : signer.state === "unlocked" ? "Sign out" : "Sign in",
    on: () => signer.state === "unlocked",
    // Nothing to offer where no signer was named. One that was named and doesn't answer is said so, not hidden:
    // a row that isn't there can't be asked about.
    hidden: () => signer.state === "none" && !signer.unanswered && !signer.asking,
    act: () => isGuest() ? secure() : signer.state === "unlocked" ? signer.lock() : signIn()
  };
}
function headsetSignInLabel() {
  return windowsShownInVr() ? "Sign In" : "Sign In using Phone";
}
var GUEST_WORDS = "You're a guest. Every world in BitPortal knows it's the same guest. This account lives in this browser only: secure it, under You, to keep it.";
function accountAction(controls, opts = {}) {
  const signer = worldSigner();
  onClientScreen(() => controls.signal("signer"));
  return {
    id: "account",
    section: "you",
    icon: "key",
    label: () => `Your account, at ${signer.host ?? "your sign-in address"}`,
    short: "Account",
    hidden: () => !signer.panel,
    act: () => {
      const host = signer.host ?? "your sign-in address";
      const shown2 = outOfVr(controls, () => ({ shown: askClientForSignIn("account"), gone: whenScreenGone(true) }), "wallet").shown;
      if (!shown2 && !opts.presenting?.()) controls.say(`${host} couldn't be shown here just now.`);
    }
  };
}
function filesAction(controls, opts = {}) {
  const signer = worldSigner();
  onClientScreen(() => controls.signal("signer"));
  return {
    id: "files",
    section: "you",
    icon: "list",
    label: () => `Your files, at ${signer.host ?? "your sign-in address"}`,
    short: "Files",
    // Where they chose BitLogin inside VR for files, their files are a tab here (ui/vr-wallet.ts), panel or not.
    hidden: () => !signer.panel && !signer.vr.includes("files"),
    act: () => {
      if (signer.vr.includes("files")) return controls.signal("show:bl-files");
      const host = signer.host ?? "your sign-in address";
      const shown2 = outOfVr(controls, () => ({ shown: askClientForSignIn("files"), gone: whenScreenGone(true) }), "files").shown;
      if (!shown2 && !opts.presenting?.()) controls.say(`${host} couldn't be shown here just now.`);
    }
  };
}
function libraryAction(controls, opts = {}) {
  const signer = worldSigner();
  onClientScreen(() => controls.signal("signer"));
  return {
    id: "library",
    section: "you",
    icon: "save",
    label: () => `Your purchases, at ${signer.host ?? "your sign-in address"}`,
    short: "Purchases",
    hidden: () => !signer.panel,
    act: () => {
      const host = signer.host ?? "your sign-in address";
      const shown2 = outOfVr(controls, () => ({ shown: askClientForSignIn("library"), gone: whenScreenGone(true) }), "wallet").shown;
      if (!shown2 && !opts.presenting?.()) controls.say(`${host} couldn't be shown here just now.`);
    }
  };
}
function figureAction(controls, leaving2 = () => ({})) {
  return {
    id: "figure",
    section: "you",
    icon: "look",
    label: "Change how you look",
    short: "Look",
    // Only towards a client on a site this page names (`identityHost`).
    hidden: () => identityHost() === null,
    act: () => leave(controls, "look", leaving2)
  };
}

// packages/sdk/src/menu-press.ts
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
  if (!id.startsWith("act:")) return;
  const item = view.sections.flatMap((x) => x.items).find((i) => i.id === id.slice(4));
  if (item?.kind === "copy") {
    const words = item.copy ?? "";
    void (navigator.clipboard?.writeText(words) ?? Promise.reject(new Error("no clipboard"))).then(
      () => controls.say("Copied."),
      () => controls.say(words)
    );
  } else if (item?.kind === "field" && o.ask) {
    void o.ask({ title: `${item.label}: what you type goes to ${view.title}.`, maxLength: MENU_LIMITS.field }).then((text) => {
      if (text?.trim()) controls.run(item.id, text);
    });
  } else if (item?.kind === "slider" && item.slider) {
    const L = d.sheetLayout;
    const b = L ? boxAt(L, id, d.rowsScroll) : null;
    if (b && o.at) {
      const track = sliderTrack(b, item.slider.text?.() ?? "", o.measure, view.theme.scale || 1);
      const at3 = Math.max(0, Math.min(1, (o.at.x - track.left) / Math.max(1, track.wide)));
      controls.run(item.id, String(Math.round(at3 * item.slider.max())));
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
var SCALE = 2;
var SHEET_MOST = { floating: 520, wrist: SHEET_LOOK.sheet.tall.narrow };
var MENU_ORDER = 30;
var CHAT_GAP = 0.03;
var CHAT_TURN = 20 * Math.PI / 180;
function createSheetMenu(controls, opts) {
  const order = opts.menuOrder ?? MENU_ORDER;
  const root = new THREE4.Group();
  root.name = "nswp-menu-sheet";
  const desk = createMenuDrawing(controls, { width: SHEET_LOOK.sheet.wide, scale: SCALE, glass: 0.95, most: SHEET_MOST.floating, shown: opts.shown });
  const narrow = createMenuDrawing(controls, { width: SHEET_LOOK.sheet.narrow, scale: SCALE, glass: 0.95, most: SHEET_MOST.wrist, shown: opts.shown });
  let mount = "floating";
  const drawing = () => mount === "wrist" ? narrow : desk;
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
  const chat = plane("chat", order);
  bar.rotation.x = -BAR_TILT;
  piece.visible = false;
  chat.visible = false;
  chat.rotation.y = -CHAT_TURN;
  root.add(sheet, bar, piece, chat);
  const chatCanvas = document.createElement("canvas");
  const chatG = chatCanvas.getContext("2d");
  const measureG = document.createElement("canvas").getContext("2d");
  const measure = (text, f) => {
    measureG.font = f;
    return measureG.measureText(text).width;
  };
  let chatSide = null;
  let chatLayout = null;
  let chatDrawn = "";
  let chatHot = null;
  let lastPoint = { x: 0, y: 0 };
  const upload = (mesh, canvas) => {
    const material = mesh.material;
    const had = material.map;
    if (had && had.image === canvas && had.userData.w === canvas.width && had.userData.h === canvas.height) {
      had.needsUpdate = true;
      return;
    }
    had?.dispose();
    const texture = new THREE4.CanvasTexture(canvas);
    texture.colorSpace = THREE4.SRGBColorSpace;
    texture.anisotropy = 8;
    texture.userData = { w: canvas.width, h: canvas.height };
    material.map = texture;
    material.needsUpdate = true;
  };
  const perPx = () => SHEET_M[mount] / (drawing().sheetLayout?.width ?? SHEET_LOOK.sheet.wide);
  const place = () => {
    const d = drawing();
    const L = d.sheetLayout;
    if (!L) return;
    const per = perPx();
    const h = L.height * per;
    sheet.scale.set(L.width * per, h, 1);
    sheet.position.set(0, mount === "wrist" ? 0 : TOP - h / 2, 0);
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
  let barShown = false;
  const makePiece = (hit) => {
    const d = drawing();
    const view = headsetBar(controls.view());
    const onBar = hit.startsWith("bar:");
    const id = hit.slice(onBar ? 4 : 6);
    let box = null;
    const full2 = document.createElement("canvas");
    const g = full2.getContext("2d");
    if (onBar) {
      const B = d.barLayout;
      box = B?.keys.find((k) => k.id === id) ?? null;
      if (!B || !box) return false;
      full2.width = Math.round(B.width * SCALE);
      full2.height = Math.round(B.height * SCALE);
      drawBar(g, view, B, { scale: SCALE, glass: 0.95, hot: id, open: d.section });
      box = { ...box, y: box.y - 6, h: box.h + 6 };
    } else {
      const L2 = d.sheetLayout;
      if (!L2) return false;
      box = boxAt(L2, id, d.rowsScroll);
      if (!box) return false;
      full2.width = Math.round(L2.width * SCALE);
      full2.height = Math.round(L2.height * SCALE);
      drawSheet(g, view, L2, { scale: SCALE, glass: 0.95, hot: id, rowsScroll: d.rowsScroll });
    }
    const cut = document.createElement("canvas");
    cut.width = Math.max(1, Math.round(box.w * SCALE));
    cut.height = Math.max(1, Math.round(box.h * SCALE));
    cut.getContext("2d").drawImage(full2, box.x * SCALE, box.y * SCALE, box.w * SCALE, box.h * SCALE, 0, 0, cut.width, cut.height);
    upload(piece, cut);
    const per = perPx();
    const from = onBar ? bar : sheet;
    const L = onBar ? d.barLayout : d.sheetLayout;
    const local3 = new THREE4.Vector3((box.x + box.w / 2) / L.width - 0.5, 0.5 - (box.y + box.h / 2) / L.height, 0);
    from.updateMatrix();
    local3.applyMatrix4(from.matrix);
    piece.position.copy(local3);
    piece.rotation.copy(from.rotation);
    piece.scale.set(box.w * per * 1.03, box.h * per * 1.03, 1);
    piece.userData.normal = new THREE4.Vector3(0, 0, 1).applyEuler(from.rotation);
    piece.userData.base = local3.clone();
    return true;
  };
  const paintChat = () => {
    const view = controls.view();
    const sides = chatSides(view);
    if (chatSide && !sides.includes(chatSide)) chatSide = sides[0] ?? null;
    const L = drawing().sheetLayout;
    const show = !!chatSide && mount === "floating" && !!L;
    chat.visible = show;
    if (!show || !chatSide || !L) return;
    const sig = JSON.stringify([chatSide, view.theme, view.chat.version, view.feed.version, view.letters.version, view.letters.suggestion, sides, chatHot, L.height, Math.floor(Date.now() / 6e4)]);
    if (sig === chatDrawn) return;
    chatDrawn = sig;
    chatLayout = layChat(view, chatSide, { measure, height: L.height });
    chatCanvas.width = Math.round(chatLayout.width * SCALE);
    chatCanvas.height = Math.round(chatLayout.height * SCALE);
    drawChat(chatG, view, chatLayout, { scale: SCALE, glass: 0.95, hot: chatHot });
    upload(chat, chatCanvas);
    place();
    if (chatSide === "room") controls.chat.seen();
    if (chatSide === "letters") controls.letters.seen();
  };
  controls.onSignal((name) => {
    const side = name === "toggle:chat" ? "room" : name === "toggle:feed" ? "feed" : name === "open:letters" ? "letters" : null;
    if (!side || !opts.shown()) return;
    chatSide = name === "open:letters" || chatSide !== side ? side : null;
    if (chatSide === "feed") controls.feed.opened();
    if (chatSide) opts.open?.();
    s.paint(mount);
  });
  const writeInChat = () => {
    if (!opts.ask || !chatSide) return;
    const view = controls.view();
    const side = chatSide;
    const ask = side === "feed" ? { title: "Write a post. Done sends it out, for anyone to read.", maxLength: view.feed.limit } : side === "letters" ? { title: `Write to ${view.letters.with}. Only they can read it. Done sends it.`, maxLength: view.letters.limit, multiline: true } : { title: "Write to the room. Done sends it.", maxLength: view.chat.limit };
    void opts.ask(ask).then((text) => {
      if (!text?.trim()) return;
      const trouble = side === "feed" ? controls.feed.send(text) : side === "letters" ? controls.letters.send(text) : controls.chat.send(text);
      if (trouble) controls.say(trouble);
    });
  };
  const s = {
    root,
    get section() {
      return desk.section;
    },
    set section(id) {
      desk.section = id;
      narrow.section = id;
      desk.rowsScroll = 0;
      narrow.rowsScroll = 0;
    },
    paint(next) {
      mount = next;
      const d = drawing();
      const forward2 = opts.motion();
      const hit = aimed;
      d.aimed = hit?.startsWith("sheet:") ? hit.slice(6) : null;
      d.barAimed = hit?.startsWith("bar:") ? hit.slice(4) : null;
      d.hollow = forward2 ? d.aimed : null;
      d.barHollow = forward2 ? d.barAimed : null;
      const before = [d.sheet.width, d.sheet.height, d.bar.width, d.bar.height].join();
      const repainted = d.paint();
      if (repainted) {
        upload(sheet, d.sheet);
        if (d.barLayout?.keys.length) upload(bar, d.bar);
        void before;
        place();
      }
      paintChat();
      const wantPiece = forward2 && hit && hit !== "pane" && !hit.startsWith("chat:") ? hit : "";
      if (wantPiece !== pieceFor) {
        pieceFor = wantPiece;
        lift = 0;
        piece.visible = !!wantPiece && makePiece(wantPiece);
      } else if (wantPiece && repainted) {
        piece.visible = makePiece(wantPiece);
      }
    },
    pick(raycaster) {
      const d = drawing();
      const L = d.sheetLayout;
      if (!L) return null;
      if (chat.visible && chatLayout) {
        const onChat = raycaster.intersectObject(chat, false)[0];
        if (onChat?.uv) {
          const id = chatAt(chatLayout, onChat.uv.x * chatLayout.width, (1 - onChat.uv.y) * chatLayout.height);
          return id ? `chat:${id}` : "pane";
        }
      }
      const onSheet = raycaster.intersectObject(sheet, false)[0];
      if (onSheet?.uv) {
        const x = onSheet.uv.x * L.width;
        const y = (1 - onSheet.uv.y) * L.height;
        lastPoint = { x, y };
        if (aimed?.startsWith("sheet:")) {
          const keep = boxAt(L, aimed.slice(6), d.rowsScroll);
          const clear = FORWARD.clear / perPx();
          if (keep && x >= keep.x - clear && x <= keep.x + keep.w + clear && y >= keep.y - clear && y <= keep.y + keep.h + clear) return aimed;
        }
        const id = d.sheetAt(x, y);
        return id ? `sheet:${id}` : "pane";
      }
      const B = d.barLayout;
      if (barShown && bar.visible && B) {
        const onBar = raycaster.intersectObject(bar, false)[0];
        if (onBar?.uv) {
          const id = d.barAt(onBar.uv.x * B.width, (1 - onBar.uv.y) * B.height);
          return id ? `bar:${id}` : "pane";
        }
      }
      return null;
    },
    aim(hit) {
      if (hit === aimed) return;
      aimed = hit;
      chatHot = hit?.startsWith("chat:") ? hit.slice(5) : null;
      s.paint(mount);
    },
    press(hit) {
      const d = drawing();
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
        ...opts.ask ? { ask: opts.ask } : {},
        measure,
        section: () => s.section,
        setSection: (id) => s.section = id
      });
      if (said === "close") return "close";
      s.paint(mount);
    },
    update(dt, session, next, presence) {
      mount = next;
      barShown = next === "floating" && presence === "full" && (drawing().barLayout?.keys.length ?? 0) > 0;
      bar.visible = barShown;
      if (aimed && aimed !== "pane" ? aimed.startsWith("sheet:") : aimed === "pane") {
        let x = 0;
        let y = 0;
        for (const source of session?.inputSources ?? []) {
          const axes = source.gamepad?.axes ?? [];
          const sx = axes[2] ?? 0;
          const sy = axes[3] ?? 0;
          if (Math.abs(sx) > Math.abs(x)) x = sx;
          if (Math.abs(sy) > Math.abs(y)) y = sy;
        }
        const d = drawing();
        const L = d.sheetLayout;
        if (L && Math.abs(y) > 0.15 && L.rowsAt) {
          const most = Math.max(0, L.rowsContent - L.rowsAt.h);
          const was = d.rowsScroll;
          d.rowsScroll = Math.max(0, Math.min(most, d.rowsScroll + y * dt * 600));
          if (d.rowsScroll !== was) s.paint(mount);
        } else if (L && Math.abs(x) > 0.3 && aimed?.startsWith("sheet:tab")) {
          d.tabsScroll = Math.max(0, d.tabsScroll + x * dt * 600);
          s.paint(mount);
        }
      }
      if (piece.visible && piece.userData.base) {
        lift = Math.min(1, lift + dt / FORWARD.takes);
        const eased = 1 - (1 - lift) * (1 - lift);
        piece.position.copy(piece.userData.base).addScaledVector(piece.userData.normal, eased * FORWARD.by);
      }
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
      let box = null;
      let on = sheet;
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
        const track = sliderTrack(b, item.slider?.text?.() ?? "", measure, view.theme.scale || 1);
        const x = track.left + Number(along[2]) * track.wide;
        root.updateMatrixWorld(true);
        return sheet.localToWorld(new THREE4.Vector3(x / L.width - 0.5, 0.5 - (b.y + b.h - 18) / L.height, 0)).toArray();
      }
      if (label.startsWith("bar:")) {
        const words = label.slice(4);
        box = B?.keys.find((k) => (k.lines ?? []).join(" ") === words) ?? null;
        on = bar;
        size = { w: B?.width ?? 1, h: B?.height ?? 1 };
        if (!bar.visible) return null;
      } else if (label === "Close") box = L.close;
      else if (label === "tabs-left" || label === "tabs-right") box = boxAt(L, label, d.rowsScroll);
      else if (L.pin && label === L.pin.lines?.[0]) box = L.pin;
      else {
        const tab = view.sections.find((x) => x.label === label);
        const item = view.sections.find((x) => x.id === s.section)?.items.find((i) => i.label === label && i.kind !== "line");
        const id = tab ? `tab:${tab.id}` : item ? `act:${item.id}` : null;
        box = id ? boxAt(L, id, d.rowsScroll) : null;
      }
      if (!box) return null;
      root.updateMatrixWorld(true);
      const local3 = new THREE4.Vector3((box.x + box.w / 2) / size.w - 0.5, 0.5 - (box.y + box.h / 2) / size.h, 0);
      return on.localToWorld(local3).toArray();
    },
    get state() {
      return { chat: chat.visible ? chatSide ?? "" : "", rowsScroll: drawing().rowsScroll, forward: piece.visible ? pieceFor : "", lifted: piece.visible ? Math.round((piece.userData.base?.distanceTo(piece.position) ?? 0) * 1e3) / 1e3 : 0 };
    },
    pressLabelled(label) {
      const view = controls.view();
      if (label === "Close") return s.press("sheet:close") === "close";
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

// packages/sdk/src/said-line.ts
import * as THREE5 from "three";
import { hypot } from "@nswp/core";
var SAID_LINE = {
  /** How far ahead of the eyes, and how far below them, in metres. */
  ahead: 0.8,
  below: 0.36,
  /** How wide, in metres, and in the canvas's own pixels (the menu's words come out a little larger than the sheet's). */
  wide: 0.36,
  px: 360,
  /** The most rows a long line wraps to; past that it ends in "…". */
  rows: 3,
  /** The most rows the whole of a line takes once its More is pressed (the room's notice is six). */
  opened: 8,
  /** Seconds to come up, and to go. */
  fadeIn: 0.15,
  fadeOut: 0.3,
  /** How far, in metres, where it would be now is from where it is before it moves there. */
  settle: 0.35,
  /** Drawn after the menu (30) and before the hands (40). */
  order: 35
};
var SHARP = 2;
var PAD = [10, 14];
var TEXT = 15;
var LINE = TEXT * SHEET_LOOK.text.line;
function createSaidLine(controls) {
  const canvas = document.createElement("canvas");
  canvas.width = SAID_LINE.px * SHARP;
  canvas.height = Math.ceil((PAD[0] * 2 + LINE * Math.max(SAID_LINE.rows, SAID_LINE.opened)) * SHARP);
  const texture = new THREE5.CanvasTexture(canvas);
  texture.colorSpace = THREE5.SRGBColorSpace;
  const material = new THREE5.MeshBasicMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    opacity: 0
  });
  const tall = SAID_LINE.wide * canvas.height / canvas.width;
  const object = new THREE5.Mesh(
    new THREE5.PlaneGeometry(SAID_LINE.wide, tall),
    material
  );
  object.name = "nswp-said";
  object.renderOrder = SAID_LINE.order;
  object.visible = false;
  object.raycast = () => {
  };
  let words = "";
  let more = "";
  let opened = false;
  let painted = 1;
  let since = 0;
  let until = 0;
  const now = () => performance.now() / 1e3;
  let placed = false;
  let settling = false;
  const at3 = new THREE5.Vector3();
  const want = new THREE5.Vector3();
  const local3 = new THREE5.Vector3();
  const turn3 = new THREE5.Quaternion();
  const parentTurn = new THREE5.Quaternion();
  const up = new THREE5.Vector3(0, 1, 0);
  const paint = () => {
    const t = controls.theme;
    const c = canvas.getContext("2d");
    c.setTransform(SHARP, 0, 0, SHARP, 0, 0);
    c.clearRect(0, 0, SAID_LINE.px, canvas.height / SHARP);
    c.font = `500 ${TEXT}px ${SHEET_LOOK.text.family}`;
    const room2 = SAID_LINE.px - 2 * PAD[1] - 4;
    const rows = [];
    let line = "";
    const asks = !!more && !opened;
    const most = opened ? SAID_LINE.opened : SAID_LINE.rows;
    for (const word of `${words}${asks ? " More" : ""}`.replace(/\s+/g, " ").trim().split(" ")) {
      const next = line ? `${line} ${word}` : word;
      if (!line || c.measureText(next).width <= room2) line = next;
      else {
        rows.push(line);
        line = word;
      }
    }
    if (line) rows.push(line);
    if (rows.length > most) {
      rows.length = most;
      let last = rows[most - 1];
      while (last && c.measureText(`${last}\u2026`).width > room2)
        last = last.slice(0, -1);
      rows[most - 1] = `${last.trimEnd()}\u2026`;
    }
    const widest = Math.max(...rows.map((r) => c.measureText(r).width));
    const w = Math.min(SAID_LINE.px, widest + 2 * PAD[1] + 4);
    const h = PAD[0] * 2 + rows.length * LINE;
    painted = h / (canvas.height / SHARP);
    const x = (SAID_LINE.px - w) / 2;
    c.beginPath();
    c.roundRect(x, 1, w, h - 2, 10);
    c.globalAlpha = 0.9;
    c.fillStyle = t.glass;
    c.fill();
    c.globalAlpha = 1;
    c.lineWidth = 1.5;
    c.strokeStyle = t.accent;
    c.globalAlpha = 0.55;
    c.stroke();
    c.globalAlpha = 1;
    c.fillStyle = t.accent;
    c.fillRect(x + 1, 10, 3, h - 20);
    c.fillStyle = t.ink;
    c.textBaseline = "middle";
    rows.forEach((r, i) => {
      const y = PAD[0] + LINE * (i + 0.5);
      const tail = asks && i === rows.length - 1 && r.endsWith("More");
      const head2 = tail ? r.slice(0, -4) : r;
      c.fillStyle = t.ink;
      c.fillText(head2, x + PAD[1] + 4, y);
      if (!tail) return;
      const at4 = x + PAD[1] + 4 + c.measureText(head2).width;
      c.font = `700 ${TEXT}px ${SHEET_LOOK.text.family}`;
      c.fillStyle = t.accent;
      c.fillText("More", at4, y);
      c.fillRect(at4, y + TEXT * 0.55, c.measureText("More").width, 1.5);
      c.font = `500 ${TEXT}px ${SHEET_LOOK.text.family}`;
    });
    texture.needsUpdate = true;
  };
  controls.onSay((text, rest) => {
    const next = String(text ?? "").trim();
    if (!next) return;
    if (!words) placed = false;
    if (!words || next !== words) since = now();
    words = next;
    more = String(rest ?? "").trim();
    opened = false;
    until = now() + sayStays(sayWhole(next, more)) / 1e3;
    paint();
  });
  controls.onSignal((name) => {
    if (name !== "said:more" || !more || opened || !words) return;
    opened = true;
    words = sayWhole(words, more);
    until = now() + sayStays(words) / 1e3;
    paint();
  });
  const hits2 = [];
  return {
    object,
    get showing() {
      return words;
    },
    get pressable() {
      return !!more && !opened && !!words && object.visible;
    },
    hit(raycaster) {
      if (!(more && !opened && words && object.visible)) return false;
      hits2.length = 0;
      THREE5.Mesh.prototype.raycast.call(object, raycaster, hits2);
      return hits2.some((h) => !!h.uv && h.uv.y >= 1 - painted);
    },
    update(dt, head2, facing2, parent, presenting, beside) {
      if (!presenting || !words) {
        object.visible = false;
        material.opacity = 0;
        if (!presenting) words = "";
        return;
      }
      const t = now();
      const left = until - t;
      const age = t - since;
      if (left <= 0) {
        words = "";
        object.visible = false;
        material.opacity = 0;
        return;
      }
      let size = 1;
      if (beside) {
        size = Math.max(
          0.5,
          hypot(beside.at.x - head2.x, beside.at.z - head2.z) / SAID_LINE.ahead
        );
        at3.copy(beside.at);
        if (beside.up) at3.y += painted * tall * size;
        placed = false;
      } else {
        const flat = hypot(facing2.x, facing2.z) || 1;
        want.set(
          head2.x + facing2.x / flat * SAID_LINE.ahead,
          head2.y - SAID_LINE.below,
          head2.z + facing2.z / flat * SAID_LINE.ahead
        );
        if (!placed) {
          at3.copy(want);
          placed = true;
          settling = false;
        } else {
          if (at3.distanceTo(want) > SAID_LINE.settle) settling = true;
          if (settling) {
            at3.lerp(want, Math.min(1, dt * 6));
            if (at3.distanceTo(want) < 0.02) settling = false;
          }
        }
      }
      turn3.setFromAxisAngle(up, Math.atan2(head2.x - at3.x, head2.z - at3.z));
      parent.updateWorldMatrix(true, false);
      local3.copy(at3).addScaledVector(up, -tall / 2 * size);
      object.scale.setScalar(size);
      parent.worldToLocal(local3);
      object.position.copy(local3);
      parent.getWorldQuaternion(parentTurn);
      object.quaternion.copy(parentTurn.invert().multiply(turn3));
      const motion = controls.theme.motion;
      material.opacity = Math.min(
        motion ? Math.min(1, age / SAID_LINE.fadeIn) : 1,
        Math.min(1, left / SAID_LINE.fadeOut)
      );
      object.visible = true;
    }
  };
}

// packages/sdk/src/console.ts
import { hypot as hypot2 } from "@nswp/core";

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
import * as THREE6 from "three";
function tileNamed(label, t) {
  if (label === "Menu" || t.world && t.backToGame && label === `Back to ${t.world}`) return { tile: t.arch, does: "open" };
  if (t.world && label === t.world) return { tile: t.worldTile, does: "world" };
  return null;
}
function shown(o) {
  for (let at3 = o; at3; at3 = at3.parent) if (!at3.visible) return false;
  return true;
}
function whereTile(label, t) {
  const named = tileNamed(label, t);
  if (!named || !shown(named.tile)) return null;
  named.tile.updateWorldMatrix(true, false);
  return named.tile.getWorldPosition(new THREE6.Vector3()).toArray();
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
  hideAfter: 0.5
};
var ARM_TILE = { width: 0.045, gap: 0.01 };
var ARM_MENU = { scale: 0.3, above: 0.12, towardEyes: 0.2, ahead: 0.45, below: 0.14, waitS: 4 };
var FOREARM = {
  /** The wrist from the grip, in the grip's own space: toward the back of the hand (against `palm`), along y, along z. */
  wrist: { back: 0.038, y: 0.056, z: 8e-3 },
  /** The way up the forearm from the wrist, in the grip's own space: against `palm`, along y, along z. */
  elbow: { back: 0.122, y: 0.702, z: 0.702 },
  /**
   * The arch, a watch face just behind the wrist: this far up the forearm from the wrist, and this far off its
   * middle, on the face seen.
   */
  tiles: { up: 0.05, off: 0.035 },
  /**
   * The menu, beside the forearm on its edge that is up as the eyes see it (the owner's drawing: up and away from the
   * arm), its bar along that edge and the sheet beyond it, so its words are upright: the middle of its lower edge this
   * far up the forearm from the wrist (`along`), this far from the forearm's middle toward that edge (`edge`, past
   * half a forearm's width), and this far off its middle on the face seen (`lift`, about the forearm's surface).
   */
  menu: { along: 0.14, edge: 0.045, lift: 0.02 },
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
function armPlace(grip, side, head2, was) {
  const x = side === "left" ? grip.palm : [-grip.palm[0], -grip.palm[1], -grip.palm[2]];
  const z = grip.z;
  const y = armNorm(armCross(z, x), [0, 1, 0]);
  const w = FOREARM.wrist;
  const wrist = armOff(armOff(armOff(grip.at, grip.palm, -w.back), y, w.y), z, w.z);
  const e = FOREARM.elbow;
  const elbow = armNorm(armOff(armOff(armOff([0, 0, 0], grip.palm, -e.back), y, e.y), z, e.z), y);
  const back = armAcross([-grip.palm[0], -grip.palm[1], -grip.palm[2]], elbow, y);
  const toEyes = armNorm(armSub(head2, wrist), back);
  const turned = armDot(back, toEyes);
  const t = FOREARM.turnOver;
  const seen = was?.seen === "inside" ? turned > t ? "back" : "inside" : was?.seen === "back" ? turned < -t ? "inside" : "back" : turned >= 0 ? "back" : "inside";
  const top = seen === "back" ? back : [-back[0], -back[1], -back[2]];
  const across = armNorm(armCross(top, elbow), y);
  const thumb = armDot(across, z) <= 0 ? across : [-across[0], -across[1], -across[2]];
  const seenUp = armAcross([0, 1, 0], toEyes, [0, 1, 0]);
  const thumbUp = armDot(thumb, seenUp);
  const edge = was?.edge === "little" ? thumbUp > t ? "thumb" : "little" : was?.edge === "thumb" ? thumbUp < -t ? "little" : "thumb" : thumbUp >= 0 ? "thumb" : "little";
  const out = edge === "thumb" ? thumb : [-thumb[0], -thumb[1], -thumb[2]];
  const right = armCross(out, top);
  const flat = { right, up: out, face: top };
  const tiles2 = armOff(armOff(wrist, elbow, FOREARM.tiles.up), top, FOREARM.tiles.off);
  const world = armOff(tiles2, elbow, ARM_TILE.width + ARM_TILE.gap);
  const m = FOREARM.menu;
  const foot = armOff(armOff(armOff(wrist, elbow, m.along), out, m.edge), top, m.lift);
  return { wrist, elbow, top, seen, out, edge, tiles: tiles2, world, arch: flat, menu: { foot, ...flat } };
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
    const back = far > 0 ? (h.palm[0] * to[0] + h.palm[1] * to[1] + h.palm[2] * to[2]) / far : 0;
    const t = keep ? ARM_UP.keep : ARM_UP;
    if (far < t.far && inView > t.inView && (up > t.up || back > t.back || -back > t.inside) && !(!keep && h.busy)) {
      now = h.side;
      if (keep) break;
    }
  }
  return now;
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
  const sm = createSheetMenu(sheetControls, { menuOrder: MENU_ORDER2, motion: () => controls.theme.motion, shown: () => group.visible, ...opts.ask ? { ask: opts.ask } : {}, open: () => setOpen(true, "floating") });
  sm.root.visible = false;
  group.add(sm.root);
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
    return { mesh: m, texture };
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
  const beside = { at: new THREE7.Vector3(), up: false };
  const meshBox = new THREE7.Box3();
  const toGroup = new THREE7.Matrix4();
  const fromRoom = new THREE7.Matrix4();
  const besideMenu = () => {
    if (!open || !said.showing) return null;
    group.updateMatrixWorld(true);
    fromRoom.copy(group.matrixWorld).invert();
    menuBox.makeEmpty();
    sm.root.traverseVisible((o) => {
      const m = o;
      if (!m.isMesh || !m.geometry) return;
      if (!m.geometry.boundingBox) m.geometry.computeBoundingBox();
      menuBox.union(meshBox.copy(m.geometry.boundingBox).applyMatrix4(toGroup.multiplyMatrices(fromRoom, m.matrixWorld)));
    });
    if (menuBox.isEmpty()) return null;
    beside.up = false;
    beside.at.set((menuBox.min.x + menuBox.max.x) / 2, menuBox.min.y, (menuBox.min.z + menuBox.max.z) / 2).applyMatrix4(group.matrixWorld);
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
  let settling = false;
  let presentFor = 0;
  let handsCame = false;
  let arm = "";
  const armKeeper = createArmKeeper();
  let aimedTile = null;
  const backToGame = () => open && controls.menuOf === "kit" && archSwaps(controls.view());
  const tilesNow = () => ({ arch: arch.mesh, worldTile: worldTile.mesh, world: controls.view().world?.name ?? null, backToGame: backToGame() });
  const paintArch = (hot) => {
    if (backToGame()) paintWorldTile(archCanvas.getContext("2d"), archCanvas.width, archCanvas.height, controls.view(), hot);
    else paintArchTile(archCanvas.getContext("2d"), archCanvas.width, archCanvas.height, controls.theme, hot);
    arch.texture.needsUpdate = true;
  };
  let worldPainted = "";
  const paintWorld = (hot) => {
    const v = controls.view();
    const w = v.world;
    const picture = w?.picture?.() ?? null;
    const sig = JSON.stringify([w?.name, w?.icon, w?.accent, hot, v.theme.glass, picture ? 1 : 0]);
    if (sig === worldPainted && !picture) return;
    worldPainted = sig;
    paintWorldTile(worldCanvas.getContext("2d"), worldCanvas.width, worldCanvas.height, v, hot);
    worldTile.texture.needsUpdate = true;
  };
  const grips = [0, 1].map((i) => {
    const grip = opts.renderer.xr.getControllerGrip(i);
    const info = { grip, hand: "" };
    grip.addEventListener("connected", ((e) => {
      const h = e.data?.handedness;
      info.hand = h === "left" || h === "right" ? h : "";
    }));
    grip.addEventListener("disconnected", (() => {
      info.hand = "";
    }));
    opts.rig.add(grip);
    return info;
  });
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
  const placeOnArm = (grip, side) => {
    grip.getWorldPosition(hand);
    grip.getWorldQuaternion(turned);
    palmOf(grip, side, palm);
    gripZ.set(0, 0, 1).applyQuaternion(turned);
    if (armSeenOn !== side) armSeen = void 0;
    const place = armPlace({ at: [hand.x, hand.y, hand.z], palm: [palm.x, palm.y, palm.z], z: [gripZ.x, gripZ.y, gripZ.z] }, side, [head2.x, head2.y, head2.z], armSeen);
    armSeen = { seen: place.seen, edge: place.edge };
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
      if (source.gamepad.buttons.some((b) => b.pressed)) return true;
    }
    return false;
  };
  controls.onSignal((name) => {
    if (name.startsWith("hide:")) {
      if (open && sm.section === name.slice(5)) setOpen(false, mount);
      return;
    }
    if (!name.startsWith("show:") || !opts.renderer.xr.isPresenting) return;
    const tab = controls.view().sections.find((x) => x.id === name.slice(5));
    controls.menuOf = tab?.world ? "world" : "kit";
    sm.section = name.slice(5);
    setOpen(true, arm ? "wrist" : "floating");
  });
  const setOpen = (next, where = "floating") => {
    if (open === next && mount === where) return;
    if (open !== next) controls.signal(next ? "menuOpen" : "menuClose");
    open = next;
    mount = where;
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
    const w = controls.view().world;
    if (which === "kit" && backToGame()) return setOpen(false, mount);
    if (which === "world" && w?.press) {
      controls.worldTile?.press?.();
      return;
    }
    if (which === "world" && !w) return;
    if (open && controls.menuOf === which) return setOpen(false, mount);
    controls.menuOf = which;
    sm.section = which === "world" ? w?.tabs[0] ?? "" : "";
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
  let toldArm = false;
  const tellOfArm = () => {
    if (toldArm) return;
    toldArm = true;
    try {
      if (localStorage.getItem(FOUND_ARM)) return;
      localStorage.setItem(FOUND_ARM, "1");
    } catch {
    }
    controls.say(FIND_ARM_LINE);
  };
  const con = {
    group,
    gameAnchor,
    get open() {
      return open;
    },
    get section() {
      return open ? sm.section : "";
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
    setOpen: (next) => setOpen(next, arm ? "wrist" : "floating"),
    pick(raycaster) {
      if (!group.visible) return null;
      if (said.hit(raycaster)) return "said-more";
      if (open) {
        const onSheet = sm.pick(raycaster);
        if (onSheet) return onSheet;
      }
      if (worldTile.mesh.visible && raycaster.intersectObject(worldTile.mesh, false).length) return "world";
      if (arch.mesh.visible && raycaster.intersectObject(arch.mesh, false).length) return "open";
      return null;
    },
    aim(hit) {
      if (open && hit !== "open" && hit !== "world" && hit !== "said-more") sm.aim(hit);
      else if (open) sm.aim(null);
      const next = hit === "open" || hit === "world" ? hit : null;
      if (next === aimedTile) return;
      aimedTile = next;
      paintArch(aimedTile === "open");
      paintWorld(aimedTile === "world");
    },
    press(hit) {
      if (hit === "said-more") return controls.signal("said:more");
      if (hit === "open") return openMenu("kit");
      if (hit === "world") return openMenu("world");
      if (!open || hit === "pane") return;
      if (sm.press(hit) === "close") setOpen(false, mount);
      sinceRead = 1;
    },
    update(dt, camera, presenting) {
      if (!presenting) {
        said.update(dt, head2, facing2, group, false);
        if (group.visible) {
          group.visible = false;
          armKeeper.drop();
          arm = "";
          setOpen(false);
        }
        presentFor = 0;
        handsCame = false;
        return;
      }
      presentFor += dt;
      tellOfArm();
      camera.getWorldPosition(head2);
      camera.getWorldDirection(facing2);
      const t = controls.theme;
      const presence = controls.presence;
      const own = controls.hud === "own";
      const armsOn = t.wrist !== "off" && presence !== "hidden" && !own;
      const tracked = grips.filter((g) => g.hand && g.grip.visible);
      if (grips.some((g) => g.hand)) handsCame = true;
      const armVisitor = armsOn && (handsCame || presentFor < ARM_MENU.waitS);
      let nowUp = "";
      if (armsOn) {
        const seen = tracked.map((g) => {
          const side = g.hand;
          g.grip.getWorldPosition(hand);
          palmOf(g.grip, side, palm);
          return { side, at: [hand.x, hand.y, hand.z], palm: [palm.x, palm.y, palm.z], busy: handBusy(side) };
        });
        nowUp = palmUpNow(seen, [head2.x, head2.y, head2.z], [facing2.x, facing2.y, facing2.z], arm);
      }
      const step = armKeeper.frame(dt, nowUp);
      arm = step.arm;
      if (step.dropped && open && mount === "wrist") setOpen(false, "wrist");
      const armGrip = arm ? tracked.find((g) => g.hand === arm)?.grip : void 0;
      if (arm && !armGrip) {
        armKeeper.drop();
        arm = "";
      }
      const floats = tracked.length === 0 && presence !== "hidden" && !own;
      const showTiles = !!armGrip || floats && !open;
      arch.mesh.visible = showTiles;
      const tile = controls.worldTile;
      worldTile.mesh.visible = showTiles && !!armGrip && !!tile && !(!!tile.press && tile.toggle === true) && !(open && controls.menuOf === "kit" && archSwaps(controls.view()));
      const flat = hypot2(facing2.x, facing2.z) || 1;
      const onForearm = armGrip ? placeOnArm(armGrip, arm) : null;
      gameAnchor.visible = !!onForearm && !open;
      if (open && mount === "floating" && armVisitor && onForearm) setOpen(true, "wrist");
      if (open && mount === "wrist" && onForearm) {
        const m = onForearm.menu;
        menuUp.set(...m.up);
        want.set(...m.foot).addScaledVector(menuUp, -menuFoot() * ARM_MENU.scale);
        basis.makeBasis(new THREE7.Vector3(...m.right), menuUp, new THREE7.Vector3(...m.face));
        menuTurn.setFromRotationMatrix(basis);
        if (!placed) {
          group.position.copy(want);
          group.quaternion.copy(menuTurn);
        } else {
          group.position.lerp(want, Math.min(1, dt * 14));
          group.quaternion.slerp(menuTurn, Math.min(1, dt * 14));
        }
        placed = true;
        group.scale.setScalar(ARM_MENU.scale);
      } else if (!open && armGrip) {
        armGrip.getWorldPosition(hand);
        group.position.copy(hand);
        group.quaternion.identity();
        group.scale.setScalar(1);
        placed = false;
      } else {
        const near = open && armVisitor;
        group.scale.setScalar(near ? ARM_MENU.scale : 1);
        const reach = near ? ARM_MENU.ahead : open ? 1.05 : 0.75;
        want.set(head2.x + facing2.x / flat * reach, Math.max(0.4, head2.y - (near ? ARM_MENU.below : open ? 0.18 : 0.52)), head2.z + facing2.z / flat * reach);
        if (!placed) {
          group.position.copy(want);
          placed = true;
          settling = false;
        } else if (open) {
          if (hypot2(head2.x - group.position.x, head2.z - group.position.z) > 2.6) setOpen(false);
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
        arch.mesh.position.set(0, 0, 0);
      }
      if (open && !armGrip) arch.mesh.visible = false;
      group.visible = true;
      said.update(dt, head2, facing2, group, true, besideMenu());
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
  return con;
}

// packages/sdk/src/panorama.ts
import * as THREE8 from "three";
var PANORAMA_VIEWS = [
  { forward: [0, 0, -1], up: [0, 1, 0] },
  { forward: [1, 0, 0], up: [0, 1, 0] },
  { forward: [0, 0, 1], up: [0, 1, 0] },
  { forward: [-1, 0, 0], up: [0, 1, 0] },
  { forward: [0, 1, 0], up: [0, 0, 1] },
  { forward: [0, -1, 0], up: [0, 0, -1] }
];
var panoramaWidth = (asked2) => Math.min(4096, Math.max(256, Math.round((asked2 ?? 2048) / 2) * 2));
function paintPanorama(renderer, width) {
  const height = width / 2;
  const flatTarget = new THREE8.WebGLRenderTarget(width, height);
  flatTarget.texture.colorSpace = THREE8.SRGBColorSpace;
  const material = new THREE8.ShaderMaterial({
    uniforms: { face: { value: null }, forward: { value: new THREE8.Vector3() }, up: { value: new THREE8.Vector3() }, right: { value: new THREE8.Vector3() } },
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
  const quad = new THREE8.Mesh(new THREE8.PlaneGeometry(2, 2), material);
  const quadScene = new THREE8.Scene();
  quadScene.add(quad);
  const quadCamera = new THREE8.OrthographicCamera(-1, 1, 1, -1, 0, 1);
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
      quad.geometry.dispose();
    }
  };
}

// packages/sdk/src/ui/headset.ts
var grants = (() => {
  const early = globalThis.nswpGranted;
  return typeof early === "number" && Number.isInteger(early) && early > 0 ? early : 0;
})();
var waitingForGrant = /* @__PURE__ */ new Set();
try {
  if (typeof navigator !== "undefined" && navigator.xr && !/WebXRViewer\//i.test(navigator.userAgent)) {
    navigator.xr.addEventListener("sessiongranted", () => {
      const again = grants > 0;
      grants++;
      for (const fn of [...waitingForGrant]) fn(again);
    });
  }
} catch {
}
function whenSessionGranted(fn) {
  waitingForGrant.add(fn);
  if (grants > 0) fn(false);
  return () => void waitingForGrant.delete(fn);
}
var NOT_A_PRESS = /* @__PURE__ */ new Set(["Tab", "Shift", "Control", "Alt", "Meta", "CapsLock", "ContextMenu"]);
var TRYING_MS = 2e3;
var GIVE_UP_MS = 12e3;
function offerHeadset(title, enter, stay, opts = {}) {
  const asked2 = opts.asked === true;
  const back = opts.back === true;
  const opening = opts.open === true;
  let waiting = !!opts.waiting;
  const scrim = document.createElement("div");
  scrim.id = "nswp-enter";
  scrim.setAttribute("role", "dialog");
  scrim.setAttribute("aria-label", asked2 ? `Launch VR in ${title}` : `You've arrived at ${title}`);
  Object.assign(scrim.style, { position: "fixed", inset: "0", zIndex: "50", display: "grid", placeContent: "center", justifyItems: "center", gap: "18px", padding: "24px", background: "rgba(4, 7, 11, 0.62)", textAlign: "center", cursor: "pointer" });
  const heading = document.createElement("p");
  heading.textContent = title;
  Object.assign(heading.style, { margin: "0", font: "700 clamp(28px, 6vw, 56px)/1.1 system-ui, sans-serif", color: "#eef5fb" });
  const go = document.createElement("button");
  go.type = "button";
  go.id = "nswp-enter-vr";
  go.textContent = opening ? "Open BitLogin" : back ? "Back into VR" : "Launch";
  Object.assign(go.style, { font: "700 clamp(24px, 5vw, 40px)/1 system-ui, sans-serif", minWidth: "min(78vw, 520px)", minHeight: "120px", padding: "0 32px", border: "0", borderRadius: "18px", background: "#eef5fb", color: "#04070b", cursor: "pointer" });
  const hint = document.createElement("p");
  hint.id = "nswp-enter-hint";
  hint.setAttribute("aria-live", "polite");
  const ready = opening ? "Press anywhere to open BitLogin, then come back here." : back ? "Press anywhere, with anything, to go back into VR." : asked2 ? "Press anywhere, with anything, to start VR." : "Press anywhere, with anything, to go back in.";
  hint.textContent = waiting ? "Back into VR, as soon as BitLogin is done." : ready;
  Object.assign(hint.style, { margin: "0", font: "500 clamp(18px, 3vw, 24px)/1.3 system-ui, sans-serif", color: "#eef5fb" });
  const flat = document.createElement("button");
  flat.type = "button";
  flat.id = "nswp-enter-flat";
  flat.textContent = "Look around on this screen";
  Object.assign(flat.style, { font: "500 18px/1 system-ui, sans-serif", padding: "14px 20px", border: "0", background: "none", color: "#eef5fb", textDecoration: "underline", cursor: "pointer" });
  scrim.append(heading, go, hint, flat);
  let tried = -Infinity;
  let up = true;
  let gaveUp;
  const presses = ["pointerup", "touchend", "keydown"];
  const onPress = (e) => {
    if (!up || waiting) return;
    const key = e.key;
    if (e.type === "keydown") {
      if (key === "Escape") return void stay();
      if (NOT_A_PRESS.has(key) || e.repeat) return;
    }
    const at3 = e.target instanceof Element ? e.target : null;
    const onStay = !!at3 && flat.contains(at3);
    if (onStay && (e.type !== "keydown" || key === "Enter" || key === " ")) return;
    if (at3 && !scrim.contains(at3) && at3 !== document.body && at3 !== document.documentElement && !(at3 instanceof HTMLCanvasElement)) return;
    const now = performance.now();
    if (now - tried < TRYING_MS) return;
    tried = now;
    hint.textContent = "Starting VR\u2026";
    clearTimeout(gaveUp);
    gaveUp = setTimeout(failed, GIVE_UP_MS);
    enter();
  };
  const failed = () => {
    clearTimeout(gaveUp);
    if (!up) return;
    tried = -Infinity;
    hint.textContent = "That press didn't start VR. Press again, anywhere.";
  };
  flat.addEventListener("click", stay);
  const dim = (on) => {
    go.disabled = on;
    scrim.style.opacity = on ? "0.55" : "1";
    hint.textContent = on ? "Back into VR, as soon as BitLogin is done." : ready;
  };
  if (opts.waiting) {
    dim(true);
    void opts.waiting.then(() => {
      waiting = false;
      if (up) dim(false);
    });
  }
  for (const type of presses) addEventListener(type, onPress, true);
  holdFullscreen(true);
  document.body.append(scrim);
  go.focus();
  return {
    remove() {
      if (!up) return;
      up = false;
      clearTimeout(gaveUp);
      for (const type of presses) removeEventListener(type, onPress, true);
      holdFullscreen(false);
      scrim.remove();
    },
    failed
  };
}

// packages/sdk/src/arrive.ts
var ARRIVE_SESSION_INIT = { optionalFeatures: ["local-floor", "hand-tracking"] };
var added = /* @__PURE__ */ new Set();
function sessionFeatures(...names) {
  for (const name of names) if (typeof name === "string" && name) added.add(name);
}
function sessionInit() {
  const own = ARRIVE_SESSION_INIT.optionalFeatures ?? [];
  return { ...ARRIVE_SESSION_INIT, optionalFeatures: [.../* @__PURE__ */ new Set([...own, ...added])] };
}
var ARRIVE_CARD = { wide: 1.2, tall: 0.3, ahead: 2, px: [1024, 256] };
var ended = /* @__PURE__ */ new WeakSet();
var wanted = false;
var asked = null;
var taken = false;
var holding = null;
var times = { called: null, asked: null, given: null, taken: null, why: null };
var granted = false;
var ARRIVAL_CHARS = 16 * 1024;
var cameImmersive = (() => {
  try {
    if (typeof location === "undefined" || typeof location.hash !== "string") return false;
    const value = new URLSearchParams(location.hash.slice(1)).get("nswp");
    if (!value || value.length > ARRIVAL_CHARS) return false;
    const bytes = Uint8Array.from(atob(value.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
    const json = JSON.parse(new TextDecoder().decode(bytes));
    return typeof json?.v === "string" && json.v.startsWith("nswp/arrival/") && json.immersive === true;
  } catch {
    return false;
  }
})();
function arriveImmersive(o = {}) {
  if (o.features) sessionFeatures(...o.features);
  if (wanted) return;
  wanted = true;
  times.called = performance.now();
  const xr = typeof navigator !== "undefined" ? navigator.xr : void 0;
  if (!xr) return;
  const ask = (why) => {
    times.asked = performance.now();
    times.why = why;
    asked = xr.requestSession("immersive-vr", sessionInit()).then(
      (session) => {
        times.given = performance.now();
        session.addEventListener("end", () => {
          holding?.stop();
          holding = null;
        });
        if (!taken) holding = holdArrival(session, o.title || (typeof document !== "undefined" ? document.title : "") || location.hostname, o.accent);
        return session;
      },
      () => {
        if (why === "arrival" && !taken) {
          asked = null;
          times.asked = times.why = null;
          if (granted) ask("grant");
        }
        return null;
      }
    );
  };
  whenSessionGranted((again) => {
    if (again) return;
    granted = true;
    if (!asked && !taken) ask("grant");
  });
  if (!asked && (cameImmersive || o.immersive === true)) ask("arrival");
}
function takeArrival() {
  if (!asked || taken) return null;
  taken = true;
  return asked.then((session) => {
    times.taken = performance.now();
    return session && !ended.has(session) ? session : null;
  });
}
function sayInputSources(session, heard = []) {
  const known = new Set(heard);
  const added2 = [...session.inputSources ?? []].filter((s) => !known.has(s));
  if (!added2.length) return;
  const Change = globalThis.XRInputSourcesChangeEvent;
  const plain = () => Object.assign(new Event("inputsourceschange"), { session, added: added2, removed: [] });
  let event;
  try {
    event = Change ? new Change("inputsourceschange", { session, added: added2, removed: [] }) : plain();
  } catch {
    event = plain();
  }
  session.dispatchEvent(event);
}
function arrivalTimes() {
  return { ...times };
}
function holdArrival(session, title, own) {
  session.addEventListener("end", () => ended.add(session));
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { xrCompatible: true, alpha: false, antialias: false, depth: false });
  if (!gl || typeof XRWebGLLayer === "undefined") return null;
  let stopped = false;
  let mine;
  try {
    mine = new XRWebGLLayer(session, gl);
    void session.updateRenderState({ baseLayer: mine });
  } catch {
    return null;
  }
  const t = { ...DEFAULT_THEME, ...own && /^#[0-9a-f]{6}$/i.test(own) ? { accent: own } : {} };
  const shade = (hex2) => [1, 3, 5].map((i) => parseInt(hex2.slice(i, i + 2), 16) / 255);
  const glass = shade(t.glass);
  const accent = shade(t.accent);
  const [pw, ph] = ARRIVE_CARD.px;
  const paper = document.createElement("canvas");
  paper.width = pw;
  paper.height = ph;
  const c = paper.getContext("2d");
  if (c) {
    c.fillStyle = t.glass;
    c.beginPath();
    c.roundRect(4, 4, pw - 8, ph - 8, 28);
    c.fill();
    c.lineWidth = 3;
    c.strokeStyle = t.accent;
    c.globalAlpha = 0.6;
    c.stroke();
    c.globalAlpha = 1;
    c.fillStyle = t.ink;
    c.textAlign = "center";
    c.textBaseline = "middle";
    const family = 'ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", sans-serif';
    let size = 64;
    const words = `Arriving at ${title}`;
    do
      c.font = `600 ${size}px ${family}`;
    while (c.measureText(words).width > pw - 96 && (size -= 4) > 28);
    c.fillText(words, pw / 2, ph * 0.44);
  }
  const shader = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, `#version 300 es
in vec2 corner;
uniform mat4 proj, view;
uniform vec3 at;
uniform vec2 size;
out vec2 uv;
void main() {
  uv = vec2(corner.x + 0.5, 0.5 - corner.y);
  gl_Position = proj * view * vec4(at + vec3(corner * size, 0.0), 1.0);
}`));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, `#version 300 es
precision mediump float;
in vec2 uv;
uniform sampler2D words;
uniform vec3 accent;
uniform float time;
out vec4 colour;
void main() {
  vec4 w = texture(words, uv);
  // The line that moves: a short bar running along under the words, so a held moment never looks stuck.
  float along = fract(time * 0.45);
  float bar = step(0.74, uv.y) * step(uv.y, 0.78) * step(0.12, uv.x) * step(uv.x, 0.88);
  float lit = bar * (1.0 - smoothstep(0.0, 0.12, abs(uv.x - (0.12 + along * 0.76))));
  vec3 rgb = mix(w.rgb, accent, max(lit, bar * 0.18));
  if (w.a < 0.02) discard;
  colour = vec4(rgb, 1.0);
}`));
  gl.bindAttribLocation(program, 0, "corner");
  gl.linkProgram(program);
  const ok = gl.getProgramParameter(program, gl.LINK_STATUS);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-0.5, -0.5, 0.5, -0.5, -0.5, 0.5, 0.5, 0.5]), gl.STATIC_DRAW);
  const texture = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paper);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const where = (n) => gl.getUniformLocation(program, n);
  const u = { proj: where("proj"), view: where("view"), at: where("at"), size: where("size"), words: where("words"), accent: where("accent"), time: where("time") };
  let space = null;
  session.requestReferenceSpace("local").then(
    (s) => space = s,
    () => session.requestReferenceSpace("viewer").then((s) => space = s, () => {
    })
  );
  const start = performance.now();
  const frame2 = (_now, f) => {
    if (stopped) return;
    const layer = session.renderState.baseLayer;
    if (layer && layer !== mine) return void quiet.stop();
    session.requestAnimationFrame(frame2);
    if (!layer) return;
    gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
    gl.clearColor(glass[0] * 0.35, glass[1] * 0.35, glass[2] * 0.35, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const pose = space ? f.getViewerPose(space) : null;
    if (!pose || !ok) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.uniform1i(u.words, 0);
    gl.uniform3f(u.at, 0, 0, -ARRIVE_CARD.ahead);
    gl.uniform2f(u.size, ARRIVE_CARD.wide, ARRIVE_CARD.tall);
    gl.uniform3f(u.accent, accent[0], accent[1], accent[2]);
    gl.uniform1f(u.time, (performance.now() - start) / 1e3);
    for (const view of pose.views) {
      const vp = layer.getViewport(view);
      if (!vp) continue;
      gl.viewport(vp.x, vp.y, vp.width, vp.height);
      gl.uniformMatrix4fv(u.proj, false, view.projectionMatrix);
      gl.uniformMatrix4fv(u.view, false, view.transform.inverse.matrix);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  };
  session.requestAnimationFrame(frame2);
  const quiet = {
    stop() {
      if (stopped) return;
      stopped = true;
      let tries = 40;
      const release = () => {
        if (session.renderState.baseLayer === mine && !ended.has(session) && --tries > 0) return void setTimeout(release, 250);
        canvas.remove();
        gl.getExtension("WEBGL_lose_context")?.loseContext();
      };
      setTimeout(release, 0);
    }
  };
  return quiet;
}

// packages/sdk/src/label-atlas.ts
import * as THREE9 from "three";

// packages/sdk/src/scene-frame.ts
var hooked = /* @__PURE__ */ new WeakMap();
function onSceneFrame(scene, run2) {
  let runs = hooked.get(scene);
  if (!runs) {
    const list = [];
    runs = list;
    hooked.set(scene, list);
    let own = scene.onBeforeRender;
    const fire = function(...args) {
      own.apply(this, args);
      for (const r of list) r(args[0], scene, args[2]);
    };
    Object.defineProperty(scene, "onBeforeRender", {
      configurable: true,
      enumerable: true,
      get: () => fire,
      set: (fn) => {
        own = fn;
      }
    });
  }
  if (!runs.includes(run2)) runs.push(run2);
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
  take(shelf, at3, w, h) {
    if (at3 < 0) {
      shelf.spans.push({ x: shelf.end, w, used: true });
      shelf.end += w;
      return { x: shelf.end - w, y: shelf.y, w, h };
    }
    const span = shelf.spans[at3];
    if (span.w > w) shelf.spans.splice(at3 + 1, 0, { x: span.x + w, w: span.w - w, used: false });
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
    const uniforms = THREE9.UniformsUtils.merge([THREE9.UniformsLib.fog]);
    uniforms.atlas = { value: page.texture };
    this.material = new THREE9.ShaderMaterial({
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
  holder = new THREE9.Group();
  mesh;
  material;
  /** This frame's labels in it, farthest first once written. */
  members = [];
  capacity = 0;
  uv;
  look;
  tint;
  sphere = new THREE9.Sphere();
  makeMesh(capacity) {
    const geometry = new THREE9.BufferGeometry();
    geometry.setAttribute("position", new THREE9.BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3));
    geometry.setAttribute("uv", new THREE9.BufferAttribute(new Float32Array([0, 0, 1, 0, 1, 1, 0, 1]), 2));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    const attribute = () => new THREE9.InstancedBufferAttribute(new Float32Array(capacity * 4), 4).setUsage(THREE9.DynamicDrawUsage);
    this.uv = attribute();
    this.look = attribute();
    this.tint = attribute();
    geometry.setAttribute("labelUv", this.uv);
    geometry.setAttribute("labelLook", this.look);
    geometry.setAttribute("labelTint", this.tint);
    const mesh = new THREE9.InstancedMesh(geometry, this.material, capacity);
    mesh.name = `nswp label atlas page ${this.page.index}`;
    mesh.instanceMatrix.setUsage(THREE9.DynamicDrawUsage);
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
    const matrices = mesh.instanceMatrix.array;
    const uv = this.uv.array;
    const look = this.look.array;
    const tint = this.tint.array;
    let changed = mesh.count !== n;
    let cx = 0;
    let cy = 0;
    let cz = 0;
    for (let i = 0; i < n; i++) {
      const label = m[i];
      const e = label.matrixWorld.elements;
      for (let k = 0; k < 16; k++) {
        if (matrices[i * 16 + k] !== e[k]) {
          matrices[i * 16 + k] = e[k];
          changed = true;
        }
      }
      cx += e[12];
      cy += e[13];
      cz += e[14];
      const s = label.slot;
      const p = s.page.texture.image.width;
      const left = (s.rect.x + s.padX) / p;
      const top = 1 - (s.rect.y + s.padY) / p;
      changed = put4(uv, i, left, top - s.h / p, left + s.w / p, top) || changed;
      const mat = label.material;
      changed = put4(look, i, label.center.x, label.center.y, mat.rotation, mat.sizeAttenuation ? 1 : 0) || changed;
      changed = put4(tint, i, mat.color.r, mat.color.g, mat.color.b, mat.opacity) || changed;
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
function put4(a, i, x, y, z, w) {
  const o = i * 4;
  if (a[o] === Math.fround(x) && a[o + 1] === Math.fround(y) && a[o + 2] === Math.fround(z) && a[o + 3] === Math.fround(w)) return false;
  a[o] = x;
  a[o + 1] = y;
  a[o + 2] = z;
  a[o + 3] = w;
  return true;
}
var AtlasLabel = class extends THREE9.Sprite {
  constructor(atlas, text, maker, params) {
    const canvas = document.createElement("canvas");
    maker.paint(canvas, text);
    const map = new THREE9.CanvasTexture(canvas);
    map.colorSpace = THREE9.SRGBColorSpace;
    super(new THREE9.SpriteMaterial({ map, ...params }));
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
  state = { flags: -1, blending: THREE9.NormalBlending, renderOrder: 0, groupOrder: 0, layers: 0 };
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
  at = new THREE9.Vector2();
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
    const texture = new THREE9.DataTexture(null, size, size, THREE9.RGBAFormat, THREE9.UnsignedByteType);
    texture.colorSpace = THREE9.SRGBColorSpace;
    texture.flipY = true;
    texture.unpackAlignment = 4;
    texture.magFilter = THREE9.LinearFilter;
    texture.minFilter = THREE9.LinearMipmapLinearFilter;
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
    let own = this.scenes.get(scene);
    if (!own) {
      const root = new THREE9.Group();
      root.name = "nswp-label-atlas";
      root.matrixAutoUpdate = false;
      root.matrixWorldAutoUpdate = false;
      root.userData.nswpNoHit = true;
      own = { root, batches: /* @__PURE__ */ new Map() };
      this.scenes.set(scene, own);
    }
    if (own.root.parent !== scene) scene.add(own.root);
    for (const b of own.batches.values()) b.members.length = 0;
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
      const batch = this.batchFor(own, scene, label, slot.page, group ?? 0);
      const e = label.matrixWorld.elements;
      label.depth = -((e[12] - c[12]) * c[8] + (e[13] - c[13]) * c[9] + (e[14] - c[14]) * c[10]);
      batch.members.push(label);
    }
    for (const b of own.batches.values()) {
      if (!b.holder.parent) own.root.add(b.holder);
      b.write();
    }
  }
  batchFor(own, scene, label, page, groupOrder) {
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
    let batch = own.batches.get(key);
    if (!batch) {
      batch = new AtlasBatch(scene, page, { ...s });
      own.batches.set(key, batch);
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
    const texture = this.scratchTexture ??= new THREE9.CanvasTexture(c);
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
  const map = new THREE9.CanvasTexture(canvas);
  map.colorSpace = THREE9.SRGBColorSpace;
  const sprite = new THREE9.Sprite(new THREE9.SpriteMaterial({ map, ...params }));
  maker.shape(sprite, canvas);
  makers.set(sprite, { maker, text });
  return sprite;
}
function setLabelText(sprite, text) {
  if (sprite instanceof AtlasLabel) {
    if (sprite.text !== text) sprite.setText(text);
    return true;
  }
  const own = makers.get(sprite);
  const map = sprite.material.map;
  if (!own || !map) return false;
  if (own.text === text) return true;
  own.text = text;
  repaint(sprite, own.maker, map.image, text);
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
  const map = new THREE9.CanvasTexture(canvas);
  map.colorSpace = was.colorSpace;
  sprite.material.map = map;
  sprite.material.needsUpdate = true;
  was.dispose();
}

// packages/sdk/src/warm.ts
var WARM = {
  /** The longest the warm waits for the browser to finish compiling, in ms: past it, the rest is left to the first frame. */
  withinMs: 3e3
};
async function warmPrograms(renderer, scene, camera, within = WARM.withinMs) {
  const start = performance.now();
  const before = renderer.info?.programs?.length ?? 0;
  const counted = (whole2) => ({ programs: Math.max(0, (renderer.info?.programs?.length ?? 0) - before), ms: performance.now() - start, whole: whole2 });
  if (renderer.xr?.isPresenting) return counted(false);
  let whole = true;
  try {
    if (scene.isScene) {
      scene.updateMatrixWorld();
      labelAtlas.frame(renderer, scene, camera);
    }
    const parallel = renderer.extensions?.has?.("KHR_parallel_shader_compile") ?? true;
    const made2 = parallel && typeof renderer.compileAsync === "function" ? renderer.compileAsync(scene, camera) : Promise.resolve(renderer.compile(scene, camera));
    let timer;
    const late = new Promise((done) => timer = setTimeout(() => done("late"), Math.max(0, within)));
    whole = await Promise.race([made2, late]) !== "late";
    clearTimeout(timer);
  } catch {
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
      whole = false;
      continue;
    }
    try {
      program.getUniforms?.();
    } catch {
    }
  }
  return counted(whole);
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

// packages/sdk/src/fresh.ts
import { LOCAL_BUILD_PATH, onLocalHost } from "@nswp/core";
function localBuilds(fn) {
  if (!onLocalHost() || typeof EventSource !== "function") return () => {
  };
  let heard;
  try {
    heard = new EventSource(LOCAL_BUILD_PATH);
  } catch {
    return () => {
    };
  }
  heard.addEventListener("built", fn);
  return () => heard.close();
}
function reloadAfresh() {
  let gone = false;
  const go = () => {
    if (gone) return;
    gone = true;
    leavingOnPurpose();
    location.reload();
  };
  try {
    void fetch(location.href, { cache: "reload", credentials: "same-origin" }).then(go, go);
    setTimeout(go, 4e3);
  } catch {
    go();
  }
}
var LEAST_MS = 3e4;
var EVERY_MS = 10 * 6e4;
async function markOf(url) {
  try {
    const res = await fetch(url, { method: "HEAD", cache: "no-store", credentials: "same-origin" });
    if (!res.ok) return null;
    const mark = res.headers.get("etag") ?? res.headers.get("last-modified");
    return mark ? `${mark}` : null;
  } catch {
    return null;
  }
}
async function pageStamp() {
  const page = `${location.origin}${location.pathname}`;
  const script = document.querySelector('script[type="module"][src], script[src]')?.src ?? "";
  const marks = await Promise.all([markOf(page), script && new URL(script).origin === location.origin ? markOf(script) : null]);
  return marks.every((m) => m !== null) || !script && marks[0] ? marks.join("|") : null;
}
function watchFresh(o = {}) {
  const stamp2 = o.stamp ?? pageStamp;
  const now = o.now ?? (() => Date.now());
  const reload = o.reload ?? reloadAfresh;
  let first;
  let stale = false;
  let told = false;
  let asked2 = -Infinity;
  let asking = null;
  let stopped = false;
  const check = (returning = false) => {
    if (stopped) return Promise.resolve(stale);
    if (stale) {
      if (returning && !o.busy?.()) reload();
      return Promise.resolve(true);
    }
    if (asking) return asking;
    if (now() - asked2 < LEAST_MS && first !== void 0) return Promise.resolve(false);
    asked2 = now();
    asking = stamp2().catch(() => null).then((mark) => {
      asking = null;
      if (stopped) return stale;
      if (first === void 0) {
        first = mark;
        return false;
      }
      if (first === null || mark === null || mark === first) return false;
      stale = true;
      if (returning && !o.busy?.()) reload();
      else if (!told) {
        told = true;
        o.onStale?.();
      }
      return true;
    });
    return asking;
  };
  const built = () => {
    if (stopped) return;
    stale = true;
    if (!o.busy?.()) return reload();
    if (!told) {
      told = true;
      o.onStale?.();
    }
  };
  const onVisible = () => {
    if (document.visibilityState === "visible") void check(true);
  };
  const onShow = (e) => {
    if (e.persisted) void check(true);
  };
  let timer;
  const unhear = o.builds ? o.builds(built) : !o.manual ? localBuilds(built) : () => {
  };
  if (!o.manual && typeof document !== "undefined") {
    document.addEventListener("visibilitychange", onVisible);
    addEventListener("pageshow", onShow);
    timer = setInterval(() => {
      if (document.visibilityState === "visible") void check(false);
    }, EVERY_MS);
    void check(false);
  }
  return {
    get stale() {
      return stale;
    },
    check,
    reload,
    stop() {
      stopped = true;
      unhear();
      clearInterval(timer);
      if (typeof document !== "undefined") {
        document.removeEventListener("visibilitychange", onVisible);
        removeEventListener("pageshow", onShow);
      }
    }
  };
}

// packages/sdk/src/ui/fresh.ts
var writing = () => {
  const at3 = typeof document !== "undefined" ? document.activeElement : null;
  return !!at3 && (at3.tagName === "INPUT" || at3.tagName === "TEXTAREA" || at3.isContentEditable === true);
};
function reloadWouldBreak(controls, busy) {
  return controls.view().chat.company || writing() || signingIn() || busy?.() === true;
}
function freshAction(controls, opts = {}) {
  const fresh = opts.fresh ?? watchFresh({
    busy: () => reloadWouldBreak(controls, opts.busy),
    onStale: () => {
      controls.say("This place has been updated since you opened it. Reload for the latest: it is on your bar, and under Help.");
      controls.signal("fresh");
    }
  });
  return {
    id: "fresh",
    section: "help",
    icon: "turn",
    hotbar: true,
    tone: "primary",
    label: "This place has been updated. Reload for the latest",
    short: "Reload",
    hidden: () => !fresh.stale,
    act: () => fresh.reload()
  };
}

// packages/sdk/src/ui/agents-row.ts
var AGENTS_ROW = { label: "Agents \xB7 opens in your room", short: "Agents" };
var going2 = false;
function agentsAction(controls, leaving2 = () => ({})) {
  return {
    id: "agents",
    section: "travel",
    icon: "chat",
    label: AGENTS_ROW.label,
    short: AGENTS_ROW.short,
    hidden: () => portal.airlockFor() === null || !namedHere(portal.airlockFor()),
    act: async () => {
      if (going2) return;
      going2 = true;
      const host = identityHost() ?? "your own client";
      controls.say(`Taking you to your room at ${host}, with your agents open. Its way back brings you here, where you stand.`);
      try {
        const to = await leaving2({ title: "Your agents", address: host });
        markComingBack();
        if (await portal.ask("agents", to)) return;
      } catch {
      }
      going2 = false;
    }
  };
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
  rows.forEach((row, y) => row.forEach((on, x) => on && g.fillRect((x + 4) * px, (y + 4) * px, px, px)));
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
      icon: "tip",
      label: "Pay a lightning invoice",
      short: "Pay",
      hidden: home,
      act: async (typed) => {
        if (!String(typed ?? "").trim()) return controls.say("Paste or type the invoice to pay, then press Pay.");
        const paid = await signer.walletSend(String(typed)).catch(() => null);
        if (paid) {
          controls.say("Paid.");
          void load();
        }
      }
    },
    {
      id: "wallet-take",
      section: VR_WALLET_TAB,
      kind: "field",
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
      const all = new TextDecoder().decode(got.bytes.slice(0, TEXT_SHOWN * 4));
      text = all.length > TEXT_SHOWN ? `${all.slice(0, TEXT_SHOWN)}\u2026` : all;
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
  controls.addSection(vrWaySection(() => controls.signal("signer")));
  const rows = vrWayActions(controls, opts.presenting ? { presenting: opts.presenting } : {});
  controls.add(...opts.section && opts.section !== "you" ? rows.map((r) => r.section === "you" ? { ...r, section: opts.section } : r) : rows);
  controls.addSection(vrWalletSection());
  controls.addSection(vrFilesSection());
  controls.add(...vrWalletActions(controls), ...vrFilesActions(controls));
}

// packages/sdk/src/reduced-motion.ts
var reducedMotionQuery = null;
function prefersReducedMotion() {
  try {
    if (typeof matchMedia !== "function") return false;
    if (reducedMotionQuery?.from !== matchMedia) reducedMotionQuery = { from: matchMedia, query: matchMedia("(prefers-reduced-motion: reduce)") };
    return reducedMotionQuery.query.matches;
  } catch {
    return false;
  }
}

// packages/sdk/src/own-grips.ts
import * as THREE10 from "three";
var HAND_READING = { pinchClosed: 0.015, pinchOpen: 0.06, curlOpen: 0.95, curlClosed: 0.5 };
var fingerJoints = (finger) => [`${finger}-metacarpal`, `${finger}-phalanx-proximal`, `${finger}-phalanx-intermediate`, `${finger}-phalanx-distal`, `${finger}-tip`];
function handClosedOf(frame2, hand, space) {
  const at3 = (name) => {
    const joint = hand.get(name);
    let pose;
    try {
      pose = joint ? frame2.getJointPose?.(joint, space) : void 0;
    } catch {
      pose = void 0;
    }
    const p = pose?.transform.position;
    return p ? new THREE10.Vector3(p.x, p.y, p.z) : null;
  };
  const R2 = HAND_READING;
  const share = (v, open, closed) => Math.min(1, Math.max(0, (open - v) / (open - closed)));
  const thumb = at3("thumb-tip");
  const index = at3("index-finger-tip");
  if (!thumb || !index) return null;
  const curls = [];
  for (const finger of ["middle-finger", "ring-finger", "pinky-finger"]) {
    const points = fingerJoints(finger).map(at3);
    if (points.some((p) => !p)) return null;
    const ps = points;
    let length = 0;
    for (let i = 1; i < ps.length; i++) length += ps[i].distanceTo(ps[i - 1]);
    if (length < 1e-4) return null;
    curls.push(share(ps[ps.length - 1].distanceTo(ps[0]) / length, R2.curlOpen, R2.curlClosed));
  }
  return { trigger: share(thumb.distanceTo(index), R2.pinchOpen, R2.pinchClosed), squeeze: curls.reduce((a, b) => a + b, 0) / curls.length };
}
function pinchOf(frame2, hand, space) {
  const tips = [];
  for (const name of ["thumb-tip", "index-finger-tip"]) {
    const joint = hand.get(name);
    let pose;
    try {
      pose = joint ? frame2.getJointPose?.(joint, space) : void 0;
    } catch {
      pose = void 0;
    }
    const p = pose?.transform.position;
    if (!p) return null;
    tips.push(new THREE10.Vector3(p.x, p.y, p.z));
  }
  return tips[0].add(tips[1]).multiplyScalar(0.5);
}
function createOwnGrips(o) {
  const slots = o.controllers.map((ray, i) => {
    const grip = o.grips?.[i] ?? o.renderer.xr.getControllerGrip?.(i) ?? ray;
    if (grip !== ray && !grip.parent) (ray.parent ?? o.rig).add(grip);
    const held = new THREE10.Object3D();
    held.name = "nswp-hand-grip";
    held.matrixAutoUpdate = false;
    held.visible = false;
    (grip.parent ?? o.rig).add(held);
    const slot = { grip, held, source: null, closed: null, pinch: null };
    if (grip !== ray) {
      grip.addEventListener("connected", ((e) => void (slot.source = e.data ?? null)));
      grip.addEventListener("disconnected", (() => {
        slot.source = null;
        slot.closed = null;
        slot.pinch = null;
        held.visible = false;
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
      const frame2 = o.renderer.xr.getFrame?.() ?? null;
      const space = o.renderer.xr.getReferenceSpace?.() ?? null;
      for (const s of slots) {
        const source = s.source;
        const buttons = source?.gamepad?.buttons;
        s.closed = source?.hand ? frame2 && space ? handClosedOf(frame2, source.hand, space) : null : buttons ? { trigger: buttons[0]?.value ?? 0, squeeze: buttons[1]?.value ?? 0 } : null;
        s.pinch = source?.hand && frame2 && space ? pinchOf(frame2, source.hand, space) : null;
        if (!frame2 || !space || !source?.hand || !source.gripSpace) {
          s.held.visible = false;
          continue;
        }
        let pose;
        try {
          pose = frame2.getPose(source.gripSpace, space);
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
import * as THREE19 from "three";
import { hypot as hypot5, bubbleSeconds, canBeWorn as canBeWorn2, docentScreens, emojiOnly, FACE_EMOJI_MS, buildTints, cleanItemsRule as cleanItemsRule2, itemAllowed as itemAllowed2, cleanTints, ENTRY_CLEAR, itemCoordinate as itemCoordinate2, isTryingItem, parseTints, pickEntryPlace, decodeLook, spawnOffset } from "@nswp/core";

// packages/sdk/src/figure.ts
import * as THREE11 from "three";
import { generatedLook, markGrid } from "@nswp/core";
var DARK = new THREE11.Color(659221);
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
function buildHead(b, look, main, accent, omit) {
  let fit;
  const shade = (row) => ({ color: main, shade: 0.85 + row * 0.1 });
  switch (look.head) {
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
  const tallFace = look.face === "tee" || look.face === "wide";
  b.box([half * 2 + 0.03, tallFace ? 0.13 : 0.085, 0.03], [0, tallFace ? 0 : 0.02, -(front - 6e-3)], { color: DARK, bevel: 8e-3 });
  const z = -(front + 95e-4);
  const lit = (w, h, x, y) => b.quad([x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x + w / 2, y + h / 2, z], [x - w / 2, y + h / 2, z], { glow: 1 }, [0, 0, -1]);
  switch (look.face) {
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
  switch (look.accessory) {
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
function buildBody(b, look, main, accent, omit, proven = false) {
  const k = look.build === "slight" ? 0.86 : look.build === "broad" ? 1.2 : 1;
  const cloth = (row, rows, side, sides, turn3 = 0) => {
    const a = (side + 0.5) / sides * Math.PI * 2 + turn3;
    switch (look.pattern) {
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
  switch (look.body) {
    case "coat":
      turned([[0.03, -0.24], [0.165 * k, -0.25], [0.18 * k, 0.1], [0.205 * k, 0.17], [0.205 * k, 0.195], [0.1, 0.25], [5e-4, 0.25]], 4, 3, Math.PI / 4);
      chest = 0.125 * k;
      break;
    case "plate":
      b.lathe([[0.03, -0.2], [0.11 * k, -0.25], [0.08 * k, -0.02]], [0, 0, 0], 8, (row) => row === 0 ? { glow: 0.4 } : { color: main, shade: 0.9 }, { turn: Math.PI / 8 });
      b.box([0.31 * k, 0.26, 0.18], [0, 0.11, 0], { color: look.pattern === "plain" ? main : accent, bevel: 0.035, panel: { margin: 0.05, depth: 0.014, faces: "z+ x+ x-" } });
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
    switch (look.shoulders) {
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
    markGrid(look.mark).forEach(
      (row, r) => row.forEach((on, c) => {
        if (!on) return;
        const [cx, cy, cz] = [x + (c - 2) * pitch, y + (2 - r) * pitch, z + facing2 * 25e-4];
        b.quad([cx - cell / 2, cy - cell / 2, cz], [cx + cell / 2, cy - cell / 2, cz], [cx + cell / 2, cy + cell / 2, cz], [cx - cell / 2, cy + cell / 2, cz], { glow: 1 }, [0, 0, facing2]);
      })
    );
  };
  plate(0, 0.04, chest + 0.012, 0.026, 1);
  plate(-chest * 0.42, 0.105, -(chest + 4e-3), 95e-4, -1);
}
function createFigure(look, style = {}, facts = {}) {
  const wearing = typeof look === "string" ? generatedLook(look) : look;
  const omit = new Set(style.omit ?? []);
  let [main, accent, light] = [new THREE11.Color(wearing.color), new THREE11.Color(wearing.accent), new THREE11.Color(wearing.light)];
  if (style.palette?.length) {
    const palette = style.palette.map((c) => new THREE11.Color(c));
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
  const head2 = new THREE11.Group();
  head2.add(new THREE11.Mesh(geometries[0], metal));
  const torso = new THREE11.Mesh(geometries[1], metal);
  torso.position.y = -0.45;
  const hands = [new THREE11.Mesh(geometries[2], metal), new THREE11.Mesh(geometries[2], metal)];
  hands[0].position.set(-0.28, -0.5, -0.12);
  hands[1].position.set(0.28, -0.5, -0.12);
  const group = new THREE11.Group();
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
import * as THREE12 from "three";
var RADIUS = 0.2;
var BELOW_EYES = 1.55;
function createStandIn(look) {
  const wearing = typeof look === "string" ? generatedLook2(look) : look;
  const metal = new THREE12.MeshStandardMaterial({ color: new THREE12.Color(wearing.color).multiplyScalar(0.6), roughness: 0.8, metalness: 0, transparent: true, opacity: 0.55, depthWrite: false });
  const group = new THREE12.Group();
  group.name = "stand-in";
  const head2 = new THREE12.Group();
  const length = BELOW_EYES + 0.05 - RADIUS * 2;
  const geometry = new THREE12.CapsuleGeometry(RADIUS, length, 4, 12);
  geometry.translate(0, 0.45 + 0.05 - RADIUS - length / 2, 0);
  const torso = new THREE12.Mesh(geometry, metal);
  torso.name = "stand-in-body";
  const handGeometry = new THREE12.SphereGeometry(0.04, 8, 6);
  const hands = [new THREE12.Mesh(handGeometry, metal), new THREE12.Mesh(handGeometry, metal)];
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
import * as THREE13 from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
function wantsHeldHands(profiles) {
  return !!profiles && profiles.some((p) => /^(meta-quest-|oculus-touch)/.test(p));
}
function thumbOn(b) {
  const on = (i) => !!b[i] && (!!b[i].touched || b[i].pressed);
  if (on(4)) return "lower";
  if (on(5)) return "upper";
  if (on(3)) return "stick";
  if (on(6)) return "rest";
  return "up";
}
function rimMaterial(o) {
  const m = new THREE13.MeshPhongMaterial({ color: o.color, transparent: true, opacity: o.opacity, depthWrite: false, shininess: 60, specular: 3359829, vertexColors: !!o.vertexAlpha, side: THREE13.FrontSide });
  m.onBeforeCompile = (s) => {
    s.uniforms.rimColor = { value: new THREE13.Color(o.rim) };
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
var loader = null;
var loadGlb = (url) => (loader ??= new GLTFLoader()).loadAsync(url);
var made = /* @__PURE__ */ new Map();
function heldHand(at3, side, finish) {
  const base = at3.endsWith("/") ? at3 : `${at3}/`;
  const key = `${base}|${side}`;
  let got = made.get(key);
  if (!got) {
    got = Promise.all([loadGlb(`${base}controller-${side}.glb`), loadGlb(`${base}hand-${side}.glb`)]).then(([ctl, hand]) => buildHeldHand(ctl, hand, side, finish)).catch(() => null);
    made.set(key, got);
  }
  return got;
}
function buildHeldHand(ctl, hand, side, finish) {
  const group = new THREE13.Group();
  group.name = "nswp-held-hand";
  group.add(ctl.scene, hand.scene);
  const edges = new THREE13.LineBasicMaterial({ color: 10479871, transparent: true, opacity: 0.55 });
  const shell = rimMaterial({ color: 13163762, rim: 15268863, opacity: 0.16, rimPower: 3 });
  mergedController(ctl.scene, shell, edges);
  hand.scene.traverse((o) => {
    const mesh = o;
    if (!mesh.isMesh) return;
    mesh.material = rimMaterial({ color: 4163327, rim: 10479871, opacity: 0.55, rimPower: 2.2, vertexAlpha: true });
    mesh.frustumCulled = false;
  });
  finish(group);
  ctl.scene.traverse((o) => {
    if (o.isLineSegments && o.parent) o.renderOrder = o.parent.renderOrder;
  });
  hand.scene.traverse((o) => {
    if (o.isMesh) o.renderOrder += 1;
  });
  const mixer = new THREE13.AnimationMixer(hand.scene);
  const actions = {};
  for (const clip of hand.animations) {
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
  let holding2 = null;
  const model = {
    group,
    palm: hand.scene.getObjectByName("palm") ?? null,
    get holding() {
      return holding2 ? { ...holding2 } : null;
    },
    get closed() {
      return holding2 !== null;
    },
    hold(grip) {
      ctl.scene.visible = !grip;
      holding2 = grip ? { pose: grip.pose, amount: Math.min(1, Math.max(0, grip.amount)), clip: !!actions[`hand-${grip.pose}-${side}`] } : null;
    },
    pose(pad) {
      const b = pad?.buttons ?? [];
      const a = pad?.axes ?? [];
      const trigger = b[0]?.value ?? 0;
      const grip = b[1]?.value ?? 0;
      const thumb = thumbOn(b);
      w("hold", 1);
      for (const n of Object.keys(actions)) if (n.startsWith("hand-")) w(n, 0);
      if (holding2) {
        for (const n of Object.keys(actions)) if (n.startsWith("index-") || n.startsWith("fingers-") || n.startsWith("thumb-")) w(n, 0);
        const clip = actions[`hand-${holding2.pose}-${side}`];
        if (clip) {
          clip.time = holding2.amount * clip.getClip().duration;
          w(`hand-${holding2.pose}-${side}`, 1);
        } else {
          w("fingers-squeezed", holding2.amount);
          w("fingers-open", 1 - holding2.amount);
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
      for (const n of Object.keys(actions)) if (n.startsWith("thumb-")) w(n, n === `thumb-${thumb}` ? 1 : 0);
      press(parts.xr_standard_trigger, trigger);
      press(parts.xr_standard_squeeze, grip);
      press(parts.xr_standard_thumbstick, b[3]?.pressed ? 1 : 0);
      press(parts.xr_standard_thumbstick_xaxis, ((a[2] ?? 0) + 1) / 2);
      press(parts.xr_standard_thumbstick_yaxis, ((a[3] ?? 0) + 1) / 2);
      const lower = parts.a_button ? "a_button" : "x_button";
      const upper = parts.b_button ? "b_button" : "y_button";
      press(parts[lower], b[4]?.pressed ? 1 : 0);
      press(parts[upper], b[5]?.pressed ? 1 : 0);
      mixer.update(0);
    }
  };
  group.userData.nswpHeldModel = model;
  return model;
}
function mergedController(root, shell, edgeLook) {
  const parts = [];
  root.traverse((o) => o.isMesh && parts.push(o));
  const pieces = parts.map((mesh) => ({ g: mesh.geometry, edges: ownEdges(mesh) ?? new THREE13.EdgesGeometry(mesh.geometry, 35) }));
  const count2 = (g) => g.getAttribute("position").count;
  const points = pieces.reduce((n, p) => n + count2(p.g), 0);
  const edgePoints = pieces.reduce((n, p) => n + count2(p.edges), 0);
  const indices = pieces.reduce((n, p) => n + (p.g.index ? p.g.index.count : count2(p.g)), 0);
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
    const n = count2(p.g);
    position.set(p.g.getAttribute("position").array, from * 3);
    normal.set(p.g.getAttribute("normal").array, from * 3);
    part.fill(k, from, from + n);
    if (p.g.index) for (let j = 0; j < p.g.index.count; j++) index[i++] = from + p.g.index.getX(j);
    else for (let j = 0; j < n; j++) index[i++] = from + j;
    linePosition.set(p.edges.getAttribute("position").array, edgeFrom * 3);
    linePart.fill(k, edgeFrom, edgeFrom + count2(p.edges));
    from += n;
    edgeFrom += count2(p.edges);
    p.edges.dispose();
  });
  root.traverse((o) => o.isLineSegments && (o.visible = false));
  const geometry = new THREE13.BufferGeometry();
  geometry.setAttribute("position", new THREE13.BufferAttribute(position, 3));
  geometry.setAttribute("normal", new THREE13.BufferAttribute(normal, 3));
  geometry.setAttribute("heldPart", new THREE13.BufferAttribute(part, 1));
  geometry.setIndex(new THREE13.BufferAttribute(index, 1));
  const lines = new THREE13.BufferGeometry();
  lines.setAttribute("position", new THREE13.BufferAttribute(linePosition, 3));
  lines.setAttribute("heldPart", new THREE13.BufferAttribute(linePart, 1));
  const at3 = parts.map(() => new THREE13.Matrix4());
  const toRoot = new THREE13.Matrix4();
  const place = () => {
    toRoot.copy(root.matrixWorld).invert();
    parts.forEach((p, k) => at3[k].multiplyMatrices(toRoot, p.matrixWorld));
  };
  movedByPart(shell, at3);
  movedByPart(edgeLook, at3);
  const one = new THREE13.Mesh(geometry, shell);
  one.name = "nswp-held-controller";
  one.userData.nswpHeldParts = at3;
  one.frustumCulled = false;
  const edges = new THREE13.LineSegments(lines, edgeLook);
  edges.frustumCulled = false;
  one.onBeforeRender = place;
  edges.onBeforeRender = place;
  one.add(edges);
  for (const p of parts) p.visible = false;
  root.add(one);
  root.updateMatrixWorld(true);
  place();
}
function ownEdges(mesh) {
  const lines = mesh.parent?.children.find((o) => o.isLineSegments && o.position.equals(mesh.position) && o.quaternion.equals(mesh.quaternion) && o.scale.equals(mesh.scale));
  if (!lines) return null;
  const edges = new THREE13.BufferGeometry();
  edges.setAttribute("position", lines.geometry.getAttribute("position"));
  return edges;
}
function movedByPart(m, at3) {
  const before = m.onBeforeCompile.bind(m);
  m.onBeforeCompile = (s, r) => {
    before(s, r);
    s.uniforms.heldAt = { value: at3 };
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>
attribute float heldPart;
uniform mat4 heldAt[${at3.length}];`).replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\nobjectNormal = mat3(heldAt[int(heldPart + 0.5)]) * objectNormal;").replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed = (heldAt[int(heldPart + 0.5)] * vec4(transformed, 1.0)).xyz;");
  };
  m.customProgramCacheKey = () => `nswp-held-parts-${at3.length}-${m.type}`;
}
function heldModelOn(grip) {
  const group = grip?.children.find((c) => c.name === "nswp-held-hand");
  return group?.userData.nswpHeldModel ?? null;
}

// packages/sdk/src/room-say.ts
function createRoomSay(o = {}) {
  const now = o.now ?? (() => Date.now());
  const later = o.later ?? ((fn, ms) => setTimeout(fn, ms));
  const cancel = o.cancel ?? ((t) => clearTimeout(t));
  let count2 = 0;
  let line = null;
  const own = /* @__PURE__ */ new Map();
  const sentAt = /* @__PURE__ */ new Map();
  const pending = /* @__PURE__ */ new Map();
  const held = /* @__PURE__ */ new Map();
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
    const mine = own.get(name);
    sentAt.set(name, now());
    line.tellValue(valueWord(++count2, name, mine ? mine.json : "null"));
  };
  const soon2 = (name) => {
    if (pending.has(name)) return;
    const wait = (sentAt.get(name) ?? -Infinity) + VALUE_EVERY_MS - now();
    if (wait <= 0) return send(name);
    pending.set(name, later(() => send(name), wait));
  };
  const forgetHeard = () => {
    for (const [name, members] of held) {
      for (const pubkey of [...members.keys()]) {
        members.delete(pubkey);
        tell(name, pubkey, null);
      }
    }
    held.clear();
  };
  return {
    say(name, value, options) {
      const roomOnly = !!options?.roomOnly;
      if (!line || !valueName(name)) return false;
      const json = valueJson(value);
      if (json === null) return false;
      const was = own.get(name);
      if (json === "null") {
        if (!was) return true;
        own.delete(name);
      } else {
        if (was?.json === json && was.roomOnly === roomOnly) return true;
        own.set(name, { json, changedAt: now(), roomOnly });
      }
      soon2(name);
      return true;
    },
    heard(name, fn) {
      if (!valueName(name) || typeof fn !== "function") return () => {
      };
      const set = handlers.get(name) ?? /* @__PURE__ */ new Set();
      handlers.set(name, set);
      set.add(fn);
      for (const [pubkey, h] of [...held.get(name) ?? []]) {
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
        for (const [name, h] of own) if (h.roomOnly) own.delete(name);
      }
      forgetHeard();
      for (const t of pending.values()) cancel(t);
      pending.clear();
      line = session;
      const mine = () => line === session;
      for (const name of own.keys()) send(name);
      session.on("value", (m, name, value) => {
        if (!mine()) return;
        const members = held.get(name) ?? /* @__PURE__ */ new Map();
        if (value === null) {
          if (members.delete(m.pubkey)) tell(name, m.pubkey, null);
          return;
        }
        held.set(name, members);
        members.set(m.pubkey, { value, at: now() });
        if (members.size > VALUE_MEMBERS) {
          let oldest = null;
          let at3 = Infinity;
          for (const [k, h] of members) if (k !== m.pubkey && h.at < at3) [oldest, at3] = [k, h.at];
          if (oldest !== null) {
            members.delete(oldest);
            tell(name, oldest, null);
          }
        }
        tell(name, m.pubkey, value);
      });
      session.on("member", (m) => {
        if (!mine()) return;
        for (const [name, h] of own) {
          let newer = 0;
          for (const other of held.get(name)?.values() ?? []) if (other.at > h.changedAt) newer++;
          if (newer < VALUE_MEMBERS) session.tellValue(valueWord(++count2, name, h.json), m.pubkey);
        }
      });
      session.on("leave", (m) => {
        if (!mine()) return;
        for (const [name, members] of held) if (members.delete(m.pubkey)) tell(name, m.pubkey, null);
      });
    },
    left() {
      line = null;
      for (const [name, h] of own) if (h.roomOnly) own.delete(name);
      for (const t of pending.values()) cancel(t);
      pending.clear();
      forgetHeard();
    }
  };
}

// packages/sdk/src/held-tag.ts
import * as THREE14 from "three";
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
var LINE2 = 92;
var PAD2 = 26;
function createHeldTag() {
  const group = new THREE14.Group();
  group.name = "nswp-held-tag";
  group.visible = false;
  const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
  const texture = canvas ? new THREE14.CanvasTexture(canvas) : null;
  if (texture) texture.colorSpace = THREE14.SRGBColorSpace;
  const material = new THREE14.MeshBasicMaterial({ map: texture, transparent: true, depthTest: false, depthWrite: false, opacity: 0 });
  const plane = new THREE14.Mesh(new THREE14.PlaneGeometry(1, 1), material);
  plane.renderOrder = 10;
  group.add(plane);
  let state = HELD_TAG_START;
  let lines = [];
  let side = null;
  let drawn3 = "";
  const at3 = new THREE14.Vector3();
  const eye = new THREE14.Vector3();
  const draw2 = (accent) => {
    const sig = JSON.stringify([lines, accent]);
    if (!canvas || !texture || sig === drawn3) return;
    drawn3 = sig;
    const h = PAD2 * 2 + LINE2 * lines.length;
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
      const y = PAD2 + LINE2 * i + LINE2 / 2;
      g.font = "600 44px system-ui, sans-serif";
      const w = Math.max(70, g.measureText(control).width + 34);
      g.fillStyle = accent;
      g.beginPath();
      g.roundRect(PAD2, y - 34, w, 68, 18);
      g.fill();
      g.fillStyle = "#0a1018";
      g.fillText(control, PAD2 + 17, y + 2);
      g.font = "500 48px system-ui, sans-serif";
      g.fillStyle = "#eef5fb";
      g.fillText(what, PAD2 + w + 24, y + 2);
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
      o.grip.getWorldPosition(at3);
      at3.y += HELD_TAG.above;
      if (group.parent) group.parent.worldToLocal(group.position.copy(at3));
      else group.position.copy(at3);
      o.camera.getWorldPosition(eye);
      group.lookAt(eye);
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
  const back = nearEnd(size, hold.turn);
  const depth = Math.max(hold.depth, back + shown2.wide / (2 * half * view.aspect * hold.widest), back + shown2.tall / (2 * half * hold.tallest));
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
  const at3 = placeInView(view, hold, size);
  const [ax, ay, az] = hold.turn;
  let [x, y, z] = part;
  [x, y] = [x * Math.cos(az) - y * Math.sin(az), x * Math.sin(az) + y * Math.cos(az)];
  [x, z] = [x * Math.cos(ay) + z * Math.sin(ay), -x * Math.sin(ay) + z * Math.cos(ay)];
  [y, z] = [y * Math.cos(ax) - z * Math.sin(ax), y * Math.sin(ax) + z * Math.cos(ax)];
  return shareOfView(view, { x: at3.x + x, y: at3.y - size.tall / 2 + y, z: at3.z + z });
}
function clearParts(view, hold, size, parts, covers) {
  const { width, height } = view;
  const near = covers.filter((c) => c.w > 0 && c.h > 0 && c.y < height && c.x < width && c.x + c.w > 0);
  if (!near.length || !parts.length || width <= 0 || height <= 0) return hold;
  const covered = (h) => parts.some((p) => {
    const s = partOnView(view, h, size, p);
    const x = s.across * width;
    const y = s.down * height;
    return near.some((c) => x > c.x - HELD_CLEAR && x < c.x + c.w + HELD_CLEAR && y > c.y - HELD_CLEAR && y < c.y + c.h + HELD_CLEAR);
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
    const one = (m) => drawOver ? madeFrom.has(m) || m.isRawShaderMaterial ? m : made2(m) : undone(m);
    const now = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    if (now.every((m) => madeFrom.has(m) === drawOver || drawOver && m.isRawShaderMaterial)) return;
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(one) : one(mesh.material);
  });
}

// packages/sdk/src/gone.ts
import * as THREE15 from "three";
var GONE_FRESH_MS = 3e3;
function goneFrom(s, o) {
  const lastHeard = /* @__PURE__ */ new Map();
  s.on("pose", (m, pose) => {
    const heard = lastHeard.get(m.pubkey);
    if (heard) {
      heard.at.fromArray(pose.head.position);
      heard.t = Date.now();
    } else lastHeard.set(m.pubkey, { at: new THREE15.Vector3().fromArray(pose.head.position), t: Date.now() });
  });
  s.on("leave", (m) => {
    const heard = lastHeard.get(m.pubkey);
    lastHeard.delete(m.pubkey);
    if (o.quitting?.() || s.isBlocked(m.pubkey)) return;
    o.tell(m.pubkey, heard && !o.hidden?.() && Date.now() - heard.t <= GONE_FRESH_MS ? heard.at.clone() : null);
  });
}

// packages/sdk/src/blocks.ts
import { cleanName as cleanName2, shortNpub as shortNpub4 } from "@nswp/core";
var BLOCK_LIMIT = 500;
var KEY2 = "nswp:blocked";
var HEX = /^[0-9a-f]{64}$/;
function cleanBlocked(input) {
  if (!Array.isArray(input)) return [];
  const out = [];
  const seen = /* @__PURE__ */ new Set();
  for (const b of input) {
    if (!b || typeof b !== "object") continue;
    const { key, name, at: at3 } = b;
    if (typeof key !== "string" || !HEX.test(key) || seen.has(key)) continue;
    seen.add(key);
    const called = typeof name === "string" ? cleanName2(name) : "";
    out.push({ key, name: called || shortNpub4(key), at: typeof at3 === "number" && Number.isFinite(at3) && at3 > 0 ? Math.floor(at3) : 0 });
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
    return cleanBlocked(JSON.parse(storage?.getItem(KEY2) ?? "[]"));
  } catch {
    return [];
  }
}
function storeBlocked(list, storage = local()) {
  try {
    if (list.length) storage?.setItem(KEY2, JSON.stringify(cleanBlocked(list)));
    else storage?.removeItem(KEY2);
  } catch {
  }
}

// packages/sdk/src/items.ts
import { canBeWorn, HAT_BUDGET, readGlb, tintSlot } from "@nswp/core";
import * as THREE16 from "three";
import { GLTFLoader as GLTFLoader2 } from "three/examples/jsm/loaders/GLTFLoader.js";
function overHatLimits(bytes, count2) {
  const over = [];
  if (bytes > HAT_BUDGET.bytes) over.push(`${Math.ceil(bytes / 1e3)} KB of ${HAT_BUDGET.bytes / 1e3} KB at most`);
  if (count2.triangles > HAT_BUDGET.triangles) over.push(`${count2.triangles.toLocaleString("en")} triangles of ${HAT_BUDGET.triangles} at most`);
  if (count2.meshes > HAT_BUDGET.meshes) over.push(`${count2.meshes} parts of ${HAT_BUDGET.meshes} at most`);
  if (count2.materials > HAT_BUDGET.materials) over.push(`${count2.materials} materials of ${HAT_BUDGET.materials} at most`);
  if (count2.texture > HAT_BUDGET.texture) over.push("a picture, which a hat may not have");
  if (count2.joints > HAT_BUDGET.joints) over.push("a skeleton, which a hat may not have");
  if (count2.morphs > HAT_BUDGET.morphs) over.push("shapes that morph, which a hat may not have");
  return over.join(", ") || "more than a hat may have";
}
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
    const own = (material) => {
      const slot = tintSlot(material.name);
      if (!slot || !item.tints.some((t) => t.slot === slot)) return material;
      const copy = material.clone();
      copy.userData = { ...copy.userData, nswpTint: slot, nswpGlows: (material.emissive?.getHex() ?? 0) !== 0 };
      return copy;
    };
    mesh.material = Array.isArray(mesh.material) ? mesh.material.map(own) : own(mesh.material);
  });
  applyTints(root, item, tints);
  return root;
}
function withinBudget(root) {
  let triangles = 0;
  let meshes = 0;
  const materials = /* @__PURE__ */ new Set();
  let ok = true;
  root.traverse((o) => {
    const mesh = o;
    if (!mesh.isMesh) return;
    meshes++;
    const g = mesh.geometry;
    triangles += Math.floor((g.index ? g.index.count : g.attributes.position?.count ?? 0) / 3);
    for (const m of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
      materials.add(m);
      for (const value of Object.values(m)) {
        const image = value?.isTexture ? value.image : null;
        if (image && Math.max(image.width ?? 0, image.height ?? 0) > ITEM_BUDGET.texture) ok = false;
      }
    }
  });
  return ok && meshes > 0 && meshes <= ITEM_BUDGET.meshes && triangles <= ITEM_BUDGET.triangles && materials.size <= ITEM_BUDGET.materials;
}
function fitToSize(root, size) {
  const box = new THREE16.Box3().setFromObject(root);
  const has = box.getSize(new THREE16.Vector3());
  const scale = Math.min(size[0] / (has.x || 1), size[1] / (has.y || 1), size[2] / (has.z || 1));
  const holder = new THREE16.Group();
  root.scale.multiplyScalar(Number.isFinite(scale) && scale > 0 ? scale : 1);
  const fitted = new THREE16.Box3().setFromObject(root);
  const centre = fitted.getCenter(new THREE16.Vector3());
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
    const box = new THREE16.Mesh(new THREE16.BoxGeometry(w, h, d), new THREE16.MeshBasicMaterial({ color: 10135476, wireframe: true }));
    box.position.y = h / 2;
    const holder = new THREE16.Group();
    holder.add(box);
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
import * as THREE17 from "three";

// packages/sdk/src/item-box.ts
import { cleanAsk, createRate, ITEM_ASKS } from "@nswp/core";
function runInBox(script, on, opts = {}) {
  if (typeof document === "undefined") return Promise.resolve(null);
  return new Promise((resolve) => {
    const frame2 = document.createElement("iframe");
    frame2.setAttribute("sandbox", "allow-scripts");
    frame2.setAttribute("aria-hidden", "true");
    frame2.tabIndex = -1;
    frame2.style.cssText = "position:absolute;width:0;height:0;border:0;visibility:hidden";
    frame2.src = opts.url ?? new URL("item-box.html", document.baseURI).href;
    const gates = Object.fromEntries(Object.entries(ITEM_ASKS).map(([name, g]) => [name, createRate(g.burst, g.perSecond)]));
    let running = false;
    let over = false;
    let began = 0;
    let ticking;
    const say = (m) => frame2.contentWindow?.postMessage({ nswpItemBox: 1, ...m }, "*");
    const end = (why) => {
      if (over) return;
      over = true;
      const was = running;
      running = false;
      clearInterval(ticking);
      clearTimeout(giveUp);
      removeEventListener("message", heard);
      frame2.remove();
      if (was) on.stopped?.(why);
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
      if (e.source !== frame2.contentWindow) return;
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
        if (ask && gates[ask.ask].take(performance.now())) on.ask(ask);
      } else if (m.t === "stopped") end(String(m.why ?? "stopped"));
      else if (m.t === "error" && !running) end("failed");
    };
    addEventListener("message", heard);
    const giveUp = setTimeout(() => end("no box"), opts.startMs ?? 5e3);
    frame2.addEventListener("error", () => end("no box"));
    document.body.append(frame2);
  });
}

// packages/sdk/src/play.ts
var HEAD_BALL = { radius: 0.14, back: 0.06, up: 0.04 };
var HIT_MARGIN = { metres: 1, seconds: 0.5 };
function drawn(width, height, paint) {
  if (typeof document === "undefined") {
    const blank2 = new THREE17.Sprite(new THREE17.SpriteMaterial({ transparent: true, depthTest: false, depthWrite: false }));
    blank2.userData.nswpNoHit = true;
    return blank2;
  }
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d");
  if (g) paint(g);
  const map = new THREE17.CanvasTexture(canvas);
  map.colorSpace = THREE17.SRGBColorSpace;
  const sprite = new THREE17.Sprite(new THREE17.SpriteMaterial({ map, transparent: true, depthTest: false, depthWrite: false }));
  sprite.renderOrder = 999;
  sprite.userData.nswpNoHit = true;
  return sprite;
}
var repaint2 = (sprite, paint) => {
  const map = sprite.material.map;
  if (!map) return;
  const canvas = map.image;
  const g = canvas.getContext("2d");
  if (!g) return;
  g.clearRect(0, 0, canvas.width, canvas.height);
  paint(g, canvas.width, canvas.height);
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
  const ray = new THREE17.Raycaster();
  const v = new THREE17.Vector3();
  const w = new THREE17.Vector3();
  let clock = 0;
  let lastAt = null;
  let sent2 = 0;
  let landed = 0;
  let taken3 = 0;
  let nextId = Math.floor(Math.random() * 1e3);
  const active = () => cleanItemsRule(o.rule()) !== "none" && showsItems();
  const muted = (pubkey) => cleanItemsRule(o.rule()) === "allowed" && !!o.itemsMuted?.(pubkey);
  const hud = new THREE17.Group();
  hud.userData.nswpNoHit = true;
  if (!o.deferred) o.camera.add(hud);
  const cross = drawn(64, 64, (g) => {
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
  const mark = drawn(64, 64, (g) => {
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
  const own = { value: HEALTH.full, full: HEALTH.full, struckAt: -1e9, downUntil: 0, shownUntil: 0, regenAt: 0, flash: 0, painted: -1, shown: 0 };
  const ownBar = drawn(384, 64, (g) => paintHealth(g, 384, 64, { value: own.value, full: own.full, accent: accent() }));
  ownBar.scale.set(0.3, 0.05, 1);
  ownBar.material.opacity = 0;
  ownBar.visible = false;
  const edge = drawn(256, 256, (g) => {
    const fade = g.createRadialGradient(128, 128, 70, 128, 128, 180);
    fade.addColorStop(0, "rgba(255,70,60,0)");
    fade.addColorStop(1, "rgba(255,70,60,0.95)");
    g.fillStyle = fade;
    g.fillRect(0, 0, 256, 256);
  });
  edge.position.set(0, 0, -0.6);
  edge.renderOrder = 997;
  edge.visible = false;
  const glitch = drawn(8, 128, (g) => {
    for (let y = 0; y < 128; ) {
      const tall = 1 + Math.floor(Math.random() * 7);
      const kind = Math.random();
      g.fillStyle = kind < 0.55 ? "rgba(0,0,0,0)" : kind < 0.75 ? "rgba(255,255,255,0.5)" : kind < 0.9 ? "rgba(80,240,255,0.45)" : "rgba(255,70,160,0.45)";
      g.fillRect(0, y, 8, tall);
      y += tall;
    }
  });
  if (glitch.material.map) glitch.material.map.wrapT = THREE17.RepeatWrapping;
  glitch.position.set(0, 0, -0.58);
  glitch.renderOrder = 998;
  glitch.visible = false;
  hud.add(cross, mark, ownBar, edge, glitch);
  const paintOwn = () => {
    const down = own.downUntil > 0;
    const growing = own.regenAt ? (clock - own.regenAt) / HEALTH.regenSeconds : 0;
    repaint2(ownBar, (g, cw, ch) => paintHealth(g, cw, ch, { value: own.value, full: own.full, accent: accent(), growing, down }));
    own.painted = clock;
  };
  const sayState = () => {
    const said = buildState({ name: "health", value: own.value, full: own.full });
    if (said && o.me()) o.tell(said);
    paintOwn();
    own.shownUntil = clock + 2.5;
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
  const hear = (item2, said, at3) => {
    if (!said || !o.sounds || !active()) return;
    const name = take(item2, said);
    void soundOf(item2, name).then((sound) => {
      if (!sound || !o.sounds) return;
      if (!at3) return o.sounds.playForeign(sound);
      o.camera.getWorldPosition(v);
      const to = w.copy(at3).sub(v);
      const distance = to.length();
      const right = new THREE17.Vector3(1, 0, 0).applyQuaternion(o.camera.getWorldQuaternion(new THREE17.Quaternion()));
      const pan = distance < 0.01 ? 0 : THREE17.MathUtils.clamp(to.normalize().dot(right), -1, 1) * Math.min(1, distance / 1.5);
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
      mixer = new THREE17.AnimationMixer(model2);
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
    action.setLoop(THREE17.LoopOnce, 1);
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
        const shape = material && material.side !== THREE17.BackSide && !(material.transparent && material.opacity < 0.35) && material.blending !== THREE17.AdditiveBlending;
        if (shape && (o.solid ? o.solid(mesh) : true)) found.push(mesh);
      }
      for (const child of node.children) walk(child);
    };
    walk(o.scene);
    solids = found;
    return solids;
  };
  const floorUnder = (at3) => {
    ray.set(w.set(at3.x, at3.y + 0.05, at3.z), new THREE17.Vector3(0, -1, 0));
    ray.far = 60;
    const hit = ray.intersectObjects(worldShapes(), false)[0];
    return hit ? hit.point.y : o.rig.getWorldPosition(new THREE17.Vector3()).y;
  };
  const drop = (thing) => {
    if (thing.state === "falling" || thing.state === "lying") return;
    o.scene.attach(thing.object);
    thing.state = "falling";
    thing.fall = 0;
    thing.floor = o.deferred ? o.rig.getWorldPosition(new THREE17.Vector3()).y : floorUnder(thing.object.getWorldPosition(new THREE17.Vector3()));
  };
  const TRAIL_STEPS = 14;
  const TRAIL_WIDTH = 0.026;
  const makeTrail = (color) => {
    const geometry = new THREE17.BufferGeometry();
    geometry.setAttribute("position", new THREE17.BufferAttribute(new Float32Array((TRAIL_STEPS + 1) * 6), 3));
    geometry.setAttribute("color", new THREE17.BufferAttribute(new Float32Array((TRAIL_STEPS + 1) * 6), 3));
    const index = [];
    for (let i = 0; i < TRAIL_STEPS; i++) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    geometry.setIndex(index);
    const mesh = new THREE17.Mesh(geometry, new THREE17.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE17.AdditiveBlending, depthWrite: false, side: THREE17.DoubleSide, toneMapped: false }));
    mesh.frustumCulled = false;
    mesh.userData.nswpNoHit = true;
    mesh.userData.base = new THREE17.Color(color);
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
  const eye = new THREE17.Vector3();
  const drawTrail = (thing) => {
    const mesh = thing.trail;
    if (!mesh) return;
    const head2 = thing.landedAt ?? thing.t;
    const tail = Math.max(0, thing.t - thing.trailSeconds);
    if (tail >= head2 - 1e-4) return thing.landedAt === null ? void (mesh.visible = false) : dropTrail(thing);
    mesh.visible = true;
    o.camera.getWorldPosition(eye);
    const position = mesh.geometry.getAttribute("position");
    const color = mesh.geometry.getAttribute("color");
    const base = mesh.userData.base;
    const left = Math.min(1, (head2 - tail) / thing.trailSeconds);
    const p = new THREE17.Vector3();
    const q = new THREE17.Vector3();
    const side = new THREE17.Vector3();
    for (let i = 0; i <= TRAIL_STEPS; i++) {
      const f = i / TRAIL_STEPS;
      const t = head2 - (head2 - tail) * f;
      p.fromArray(shotAt(thing.shot, t));
      q.fromArray(shotAt(thing.shot, Math.max(0, t - 0.01)));
      side.copy(p).sub(q).cross(w.copy(eye).sub(p)).normalize().multiplyScalar(TRAIL_WIDTH / 2 * (1 - f * 0.85));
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
    const at3 = things.indexOf(thing);
    if (at3 >= 0) things.splice(at3, 1);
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
    const object = new THREE17.Group();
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
  const stick = (thing, at3, onto, on) => {
    thing.object.position.copy(at3);
    const going3 = new THREE17.Vector3(thing.shot.velocity[0], thing.shot.velocity[1] - GRAVITY * thing.t, thing.shot.velocity[2]);
    if (going3.lengthSq() > 1e-6) thing.object.lookAt(w.copy(at3).add(going3));
    if (onto) onto.attach(thing.object);
    thing.state = "stuck";
    thing.on = on;
    thing.until = thing.t + thing.shot.stick;
  };
  const self = () => {
    const head2 = o.camera.getWorldPosition(new THREE17.Vector3());
    const floor = o.rig.getWorldPosition(new THREE17.Vector3()).y;
    return { feet: new THREE17.Vector3(head2.x, floor, head2.z), height: THREE17.MathUtils.clamp(head2.y - floor + 0.12, 0.6, 2.4) };
  };
  const shapeOf = (p) => ({ feet: new THREE17.Vector3(p.head.x, p.head.y - 1.5, p.head.z), height: 1.62 });
  const landedFns = /* @__PURE__ */ new Set();
  const landings = [];
  const hitsSeen = { kept: 0, dropped: 0, late: 0, again: 0, away: 0, muted: 0, unknown: 0 };
  const toldLanded = (came) => {
    landings.push({ ...came, object: came.object ? `${came.object.type}:${came.object.name}` : null });
    if (landings.length > 16) landings.shift();
    o.onLanded?.(came);
    for (const fn of landedFns) fn(came);
  };
  const headMiddle = (eyes, turn3) => eyes.clone().add(new THREE17.Vector3(0, HEAD_BALL.up, HEAD_BALL.back).applyQuaternion(turn3 ?? new THREE17.Quaternion()));
  const partOf = (thing, middle) => {
    const at3 = thing.landedAt ?? thing.t;
    for (let t = Math.max(0, at3 - 0.25); t <= at3 + 0.1; t += 1 / 240) {
      if (v.fromArray(shotAt(thing.shot, t)).distanceTo(middle) <= HEAD_BALL.radius) return "head";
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
  const reached = (thing, at3) => {
    const me = self();
    taken3++;
    const effect = thing.item.effects.find((e) => e.of === thing.shot.name && e.state === "health");
    const said = buildHit({ by: thing.by, id: thing.shot.id, at: [at3.x - me.feet.x, at3.y - me.feet.y, at3.z - me.feet.z] });
    if (said) o.tell(said);
    thing.landedAt ??= thing.t;
    toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: at3.toArray(), on: o.me() ?? "", object: null, part: partOf(thing, headMiddle(o.camera.getWorldPosition(new THREE17.Vector3()), o.camera.getWorldQuaternion(new THREE17.Quaternion()))), how: "said" });
    hear(thing.item, thing.send.strikes, null);
    if (effect && clock >= own.downUntil) {
      own.value = struck(own.value, effect.take);
      own.struckAt = clock;
      own.regenAt = 0;
      own.flash = 1;
      if (own.value === 0) own.downUntil = clock + HEALTH.downSeconds;
      sayState();
    }
    gone(thing);
  };
  const fly = (thing, dt) => {
    const a = new THREE17.Vector3().fromArray(shotAt(thing.shot, thing.t));
    const b = new THREE17.Vector3().fromArray(shotAt(thing.shot, thing.t + dt));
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
          const at3 = a.clone().addScaledVector(step, t);
          stick(thing, at3, shape.body.head, shape.id);
          thing.agreed = true;
          hear(thing.item, thing.send.strikes, at3);
          toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: at3.toArray(), on: shape.id, object: shape.body.head, part: partOf(thing, headMiddle(bodyAt(shape.body), shape.body.head.getWorldQuaternion(new THREE17.Quaternion()))), how: "flown" });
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
    const going3 = new THREE17.Vector3(thing.shot.velocity[0], thing.shot.velocity[1] - GRAVITY * thing.t, thing.shot.velocity[2]);
    thing.object.lookAt(w.copy(b).add(going3));
    if (thing.t > PLAY_LIMITS.life) gone(thing);
  };
  let item = null;
  let model = null;
  let box = null;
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
      const q = o.camera.getWorldQuaternion(new THREE17.Quaternion());
      const eye2 = o.camera.getWorldPosition(new THREE17.Vector3());
      from = eye2.clone().add(new THREE17.Vector3(tapped ? 0.14 : 0, tapped ? -0.12 : -0.05, -0.35).applyQuaternion(q));
      to = tapped ?? eye2.clone().add(new THREE17.Vector3(0, 0, -18).applyQuaternion(q));
    } else {
      const q = o.camera.getWorldQuaternion(new THREE17.Quaternion());
      const eye2 = o.camera.getWorldPosition(new THREE17.Vector3());
      from = eye2.clone().add(new THREE17.Vector3(0.14, -0.12, -0.35).applyQuaternion(q));
      to = eye2.clone().add(new THREE17.Vector3(0, 0, -18).applyQuaternion(q));
    }
    const muzzle = muzzleNow();
    if (muzzle) from = muzzle;
    return { from, dir: wayTo(from, to, lift, spread) };
  };
  const wayTo = (from, to, lift, spread) => {
    const dir = to.clone().sub(from).normalize();
    if (lift) dir.applyAxisAngle(new THREE17.Vector3().crossVectors(dir, new THREE17.Vector3(0, 1, 0)).normalize(), lift);
    if (spread > 0) {
      const across = new THREE17.Vector3().crossVectors(dir, new THREE17.Vector3(0, 1, 0));
      if (across.lengthSq() < 1e-6) across.set(1, 0, 0);
      across.normalize();
      const over = new THREE17.Vector3().crossVectors(across, dir).normalize();
      const off = spread * Math.sqrt(Math.random());
      const round2 = Math.random() * Math.PI * 2;
      dir.applyAxisAngle(over, off * Math.cos(round2)).applyAxisAngle(across, off * Math.sin(round2)).normalize();
    }
    return dir;
  };
  const muzzleNow = () => muzzleOn(item, model);
  const muzzleOn = (thing, drawn3) => {
    if (!thing || !drawn3) return null;
    let top = drawn3;
    while (top.parent) top = top.parent;
    if (top !== o.scene) return null;
    const at3 = howHeld2(thing).muzzle;
    if (!at3) return null;
    drawn3.updateWorldMatrix(true, false);
    return drawn3.localToWorld(new THREE17.Vector3(...at3));
  };
  const asked2 = (ask) => {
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
        box?.tell("empty");
        moment("empty");
        return void reloadSoon();
      }
      if (r.every !== void 0 && clock - heldLoad.lastAt < r.every) return;
    }
    const stock = !r ? supplies.get(ask.name) : void 0;
    if (stock && stock.carried <= 0) {
      box?.tell("empty");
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
      box?.tell("sent", heldLoad.left);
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
      box?.tell("reloading");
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
      box?.tell("reloaded");
      moment("reloaded");
      paintWords();
    }
  };
  const bodies = /* @__PURE__ */ new Map();
  const bodySupplies = /* @__PURE__ */ new Map();
  const bodyAt = (b) => b.head.getWorldPosition(new THREE17.Vector3());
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
    const eye2 = body.eye ?? 1.5;
    return { id: body.id, body, feet: new THREE17.Vector3(eyes.x, eyes.y - eye2, eyes.z), height: eye2 + 0.12 };
  });
  const refreshOwn = () => {
    cross.visible = !!item && !!box && !!item.does.use && active() && !isPresenting() && !o.sighting?.();
  };
  const isPresenting = () => !!o.presenting?.();
  return {
    async held(next, drawnFor) {
      const no = ++holdingNo;
      if (item && item !== next) moment("away");
      if (box) {
        box.tell("away");
        const old = box;
        box = null;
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
        wordsSprite = drawn(256, 72, () => {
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
          ask: (ask) => void (no === holdingNo && asked2(ask)),
          stopped: (why) => {
            if (no !== holdingNo) return;
            scriptState = "stopped";
            stoppedBecause = why;
            box = null;
            showWords("");
          }
        },
        typeof o.scripts === "object" ? o.scripts : {}
      );
      if (no !== holdingNo) return run2?.stop();
      box = run2;
      scriptState = run2 ? "running" : "stopped";
      if (!run2) stoppedBecause = "no box";
      run2?.tell("held");
      o.onChange?.();
    },
    use(toward) {
      if (!active() || !box) return;
      pointed = toward ? { to: toward.clone(), until: wall() + 1e4 } : null;
      box.tell("use");
    },
    second() {
      pointed = null;
      if (!active()) return;
      box?.tell("second");
      if (box && item?.rounds.length) reloadSoon();
    },
    get does() {
      return item && box && (item.does.use || item.does.second) ? { use: item.does.use ?? "", second: item.does.second ?? "" } : null;
    },
    get words() {
      return words;
    },
    get health() {
      return { value: own.value, full: own.full };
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
          const sprite = drawn(320, 56, () => {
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
        const at3 = new THREE17.Vector3(feet.x + hit.at[0], feet.y + hit.at[1], feet.z + hit.at[2]);
        if (!fell && thing.on !== from) stick(thing, at3, person.body, from);
        thing.agreeBy = null;
        hear(thing.item, thing.send.strikes, at3);
        toldLanded({ by: thing.by, item: thing.item.id, name: thing.shot.name, id: thing.shot.id, at: at3.toArray(), on: from, object: person.body, part: partOf(thing, headMiddle(person.head, person.turn)), how: "said" });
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
          for (const [key, at3] of heardShots) if (clock - at3 > 10) heardShots.delete(key);
        }
      }
      const does = (holding2) => {
        if (!holding2) return;
        if (did?.kind === "sound") hear(holding2, holding2.sounds[did.name] ? did.name : void 0, person.head);
        else if (did) animate(holding2, person.held, did.name, from);
        else if (shot) void launch(from, holding2, shot);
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
    update(frame2) {
      const at3 = typeof performance === "undefined" ? null : performance.now();
      const dt = at3 === null || lastAt === null ? frame2 : Math.min(1, Math.max(0, (at3 - lastAt) / 1e3));
      lastAt = at3;
      clock += dt;
      bodiesShaped = null;
      for (const mixer of mixers.values()) mixer.update(dt);
      tendLoads();
      tendBodies();
      if (mark.visible && clock > markUntil) mark.visible = false;
      refreshOwn();
      if (own.downUntil) {
        if (clock >= own.downUntil) {
          own.value = own.full;
          own.downUntil = 0;
          own.regenAt = 0;
          sayState();
        }
      } else if (own.value < own.full && clock - own.struckAt >= HEALTH.restSeconds) {
        if (!own.regenAt) own.regenAt = clock;
        if (clock - own.regenAt >= HEALTH.regenSeconds) {
          own.value += 1;
          own.regenAt = own.value < own.full ? clock : 0;
          sayState();
        }
      }
      const on = active();
      const down = own.downUntil > 0;
      if (wordsSprite) wordsSprite.visible = !o.sighting?.();
      const tall = Math.tan(THREE17.MathUtils.degToRad(o.camera.fov / 2));
      const wide = tall * o.camera.aspect;
      ownBar.position.set(0, isPresenting() ? -0.3 : -tall * (o.camera.aspect < 1 ? 0.5 : 0.66), -1);
      const scale = Math.min(0.3, wide * 0.62);
      ownBar.scale.set(scale, scale / 6, 1);
      const want = on && (own.value < own.full || clock < own.shownUntil) ? 1 : 0;
      own.shown += (want - own.shown) * Math.min(1, dt * 9);
      ownBar.visible = own.shown > 0.02;
      ownBar.material.opacity = own.shown * (down && lively() ? 0.55 + 0.45 * Math.abs(Math.sin(clock * 9)) : 1);
      if (ownBar.visible && (own.regenAt || down) && clock - own.painted > 0.08) paintOwn();
      own.flash = Math.max(0, own.flash - dt / 0.55);
      const low = !down && own.value < own.full && own.value <= 1;
      const red = on && !isPresenting() ? Math.max(own.flash * 0.8, down ? 0.5 : low ? 0.2 + (lively() ? 0.1 * Math.abs(Math.sin(clock * 3.2)) : 0) : 0) : 0;
      edge.visible = red > 0.01;
      edge.material.opacity = red;
      edge.scale.set(wide * 1.2 * 1.02, tall * 1.2 * 1.02, 1);
      glitch.visible = on && down && lively() && Math.random() < 0.8;
      if (glitch.visible) {
        glitch.scale.set(wide * 1.16 * 1.02, tall * 1.16 * 1.02 * (0.6 + Math.random() * 0.8), 1);
        glitch.position.y = (Math.random() - 0.5) * tall * 0.5;
        glitch.material.opacity = 0.18 + Math.random() * 0.3;
        if (glitch.material.map) glitch.material.map.offset.y = Math.random();
      }
      const people = o.people();
      for (const [who, shown2] of bars) {
        shown2.sprite.visible = on && clock < shown2.until && !muted(who);
        const person = people.find((x) => x.pubkey === who);
        const out = on && shown2.value === 0 && clock < shown2.until && !muted(who);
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
      const q = new THREE17.Quaternion();
      const at3 = new THREE17.Vector3();
      const three = (x) => [x.x, x.y, x.z];
      return {
        things: things.map((t) => {
          t.object.getWorldPosition(at3);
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
            at: three(at3),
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
          health: { value: own.value, full: own.full, growing: own.regenAt ? Math.min(1, (clock - own.regenAt) / HEALTH.regenSeconds) : 0, down: own.downUntil > 0, shown: own.shown },
          red: edge.visible ? edge.material.opacity : 0,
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
      thing.late = { t: tested.t0 + (tested.t1 - tested.t0) * f, point: new THREE17.Vector3().fromArray(point), ref: String(ref).slice(0, 120) };
    },
    floored(key, y) {
      const thing = things.find((t) => `${t.by}:${t.shot.id}` === key);
      if (!thing || !Number.isFinite(y) || thing.flooredAt) return;
      thing.flooredAt = true;
      thing.floor = y;
    },
    info() {
      const count2 = (state) => things.filter((t) => t.state === state).length;
      return {
        flying: count2("flying"),
        stuck: count2("stuck"),
        falling: count2("falling") + count2("lying"),
        things: things.map((t) => ({ by: t.by, id: t.shot.id, state: t.state, on: t.on, onto: `${t.object.parent?.type ?? ""}:${t.object.parent?.name ?? ""}`, at: t.object.getWorldPosition(new THREE17.Vector3()).toArray().map((n) => Math.round(n * 100) / 100), from: t.shot.from.map((n) => Math.round(n * 1e3) / 1e3) })),
        // What it has left of each thing it holds a count of, whether it is reloading (seconds left), by the kit's clock.
        loads: Object.fromEntries([...loads].map(([name, l]) => [name, { left: l.left, reloading: l.until ? Math.max(0, Math.round((l.until - clock) * 100) / 100) : 0 }])),
        // Where what they hold sends things from now, in the world: its muzzle on its model as drawn.
        muzzle: muzzleNow()?.toArray().map((n) => Math.round(n * 1e3) / 1e3) ?? null,
        sent: sent2,
        landed,
        taken: taken3,
        health: { value: own.value, full: own.full },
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
    bodyHolds(body, holding2) {
      bodiesShaped = null;
      if (!holding2) return void bodies.delete(body.id);
      const r = holding2.rounds[0];
      const e = { body, item: holding2, load: r ? { left: r.count, until: 0, lastAt: -1e9, taking: 0 } : null };
      bodies.set(body.id, e);
      for (const s of holding2.sends) void o.items.sent(holding2, s.name);
      bodyMoment(e, "held");
    },
    sendFor(id, { at: at3, name }) {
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
      const dir = wayTo(from, at3, send.lift ?? 0, send.spread ?? 0);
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
      box?.stop();
      for (const thing of [...things]) gone(thing);
      for (const b of bars.values()) b.sprite.removeFromParent();
      hud.removeFromParent();
    }
  };
}

// packages/sdk/src/size-reader.ts
import { hypot as hypot4, hypot3 as hypot33 } from "@nswp/core";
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
function sizeBody(eye) {
  const R2 = SIZE_READING;
  const legsEye = Math.min(R2.legs[1], Math.max(R2.legs[0], eye));
  return Math.min(R2.body[1], Math.max(R2.body[0], eye / legsEye));
}
var sizeSteps = () => {
  const bins = /* @__PURE__ */ new Map();
  let count2 = 0;
  return {
    add(v) {
      const b = Math.round(v * 100);
      bins.set(b, (bins.get(b) ?? 0) + 1);
      count2++;
    },
    remove(v) {
      const b = Math.round(v * 100);
      const n = (bins.get(b) ?? 0) - 1;
      if (n > 0) bins.set(b, n);
      else bins.delete(b);
      count2--;
    },
    get count() {
      return count2;
    },
    at(share) {
      if (!count2) return null;
      const want = Math.ceil(count2 * share);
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
    const n = hypot4(lx, lz) || 1;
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
    sample(eye, head2, turn3, hands, dt) {
      clock += dt;
      since += dt;
      if (since < 1 / R2.perSecond - 1e-6) return;
      const step = since;
      since = 0;
      const { pitch, roll } = tilt(turn3);
      const rising = lastEye === null ? 0 : Math.abs(eye - lastEye) / step;
      lastEye = eye;
      if (Number.isFinite(eye) && eye > 0 && pitch <= R2.pitch && roll <= R2.roll && rising < R2.steady) {
        eyes.add(eye);
        kept2.push({ at: clock, eye });
        counted += step;
      }
      while (kept2.length && kept2[0].at < clock - R2.windowSeconds) eyes.remove(kept2.shift().eye);
      const standing = eyes.at(R2.eyeAt) ?? eye;
      const [lx, lz] = leftOf(turn3);
      const k = sizeBody(standing);
      hands.forEach((hand, i) => {
        if (!hand) return;
        const side = i === 0 ? 1 : -1;
        const out = R2.shoulder.out * k * side;
        const back = R2.shoulder.back * k;
        const shoulder = [head2[0] + lx * out + lz * back, head2[1] - R2.shoulder.down * k, head2[2] + lz * out - lx * back];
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
    },
    get size() {
      return said;
    },
    onChange(fn) {
      fns.add(fn);
      return () => void fns.delete(fn);
    }
  };
}

// packages/sdk/src/look-models.ts
import { AVATAR_KIND, decodeNaddr, DEFAULT_RELAYS as DEFAULT_RELAYS5, glbJson, LOOK_BUDGET, LOOK_MODELS_AT_ONCE, LOOK_NOTE_LIMIT, verifyEvent as verifyEvent5, lookFacing, readGlb as readGlb2, withoutRequired } from "@nswp/core";
import * as THREE18 from "three";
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
  const hosts2 = { ...opts.relays ? { relays: opts.relays } : {}, ...opts.query ? { query: opts.query } : {}, ...opts.now ? { now: opts.now } : {} };
  const files = /* @__PURE__ */ new Map();
  const scenes2 = /* @__PURE__ */ new Map();
  const refusals = /* @__PURE__ */ new Map();
  const faults = /* @__PURE__ */ new Map();
  onFileHostsChange(() => {
    for (const [sha, why] of refusals)
      if (why === "elsewhere") {
        refusals.delete(sha);
        faults.delete(sha);
        for (const key of [...files.keys()]) if (key.startsWith(sha)) files.delete(key);
        for (const key of [...scenes2.keys()]) if (key.startsWith(sha)) scenes2.delete(key);
      }
  });
  const keyOf = (model, budget) => `${model.sha256}:${budget.bytes}:${budget.triangles}`;
  const forgetSoon = (kept2, key, asked2) => setTimeout(() => {
    if (kept2.get(key) === asked2) kept2.delete(key);
  }, AGAIN_MS);
  const bytes = (model, budget = LOOK_BUDGET) => {
    const key = keyOf(model, budget);
    let got = files.get(key);
    if (!got) {
      const asking = fetchByHashSaying(model.sha256, model.url, { most: budget.bytes, viewer: viewer(), hosts: hosts2, ...opts.fetchBytes ? { fetchBytes: opts.fetchBytes } : {} }).then(({ bytes: b, wrong, fault }) => {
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
    let got = scenes2.get(key);
    if (!got) {
      got = bytes(model, budget).then(async (checked) => {
        if (!checked) {
          scenes2.delete(key);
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
      scenes2.set(key, got);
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
      const box = new THREE18.Box3().setFromObject(copy);
      const tall = box.max.y - box.min.y;
      const holder = new THREE18.Group();
      if (!(tall > 0) || !Number.isFinite(tall)) return null;
      const scale = model.height / tall;
      copy.scale.multiplyScalar(scale);
      copy.updateMatrixWorld(true);
      const fitted = new THREE18.Box3().setFromObject(copy);
      const centre = fitted.getCenter(new THREE18.Vector3());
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
  let at3;
  try {
    at3 = decodeNaddr(naddr);
  } catch {
    return null;
  }
  if (at3.kind !== AVATAR_KIND || at3.pubkey !== author) return null;
  const relays = [.../* @__PURE__ */ new Set([...(at3.relays ?? []).filter((r) => r.startsWith("wss://")).slice(0, 3), ...opts.relays ?? DEFAULT_RELAYS5])];
  const got = await askOwn({ kinds: [AVATAR_KIND], authors: [author], "#d": [at3.identifier], limit: 4 }, author, { usual: relays, mine: { kept: null }, ...opts.query ? { query: opts.query } : {}, timeoutMs: 4e3, ...opts.now ? { now: opts.now } : {} }).catch(() => null);
  const newest = (got?.events ?? []).filter((e) => e.kind === AVATAR_KIND && e.pubkey === author && verifyEvent5(e) && e.tags.some((t) => t[0] === "d" && t[1] === at3.identifier)).sort((a, b) => b.created_at - a.created_at)[0];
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
  markGrid2(mark).forEach((row, y) => row.forEach((on, x) => on && g.fillRect(9 + x * 9.5, 9 + y * 9.5, 8, 8)));
  const map = new THREE19.CanvasTexture(canvas);
  map.colorSpace = THREE19.SRGBColorSpace;
  const sprite = new THREE19.Sprite(new THREE19.SpriteMaterial({ map, depthWrite: false }));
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
    const PAD4 = 30;
    const LINE3 = 54;
    const TAIL = 22;
    const g = canvas.getContext("2d");
    const font2 = "500 42px system-ui, sans-serif";
    g.font = font2;
    const rows = wrapWords(text, (t) => g.measureText(t).width, FULL - PAD4 * 2, 5);
    const wide = Math.ceil(Math.max(80, ...rows.map((r) => g.measureText(r).width))) + PAD4 * 2;
    canvas.width = Math.min(FULL, wide);
    canvas.height = rows.length * LINE3 + PAD4 * 1.4 + TAIL;
    const h = canvas.height - TAIL;
    g.fillStyle = "rgba(246,248,251,0.95)";
    g.beginPath();
    g.roundRect(0, 0, canvas.width, h, 26);
    g.moveTo(canvas.width / 2 - 18, h - 1);
    g.lineTo(canvas.width / 2, canvas.height);
    g.lineTo(canvas.width / 2 + 18, h - 1);
    g.fill();
    g.fillStyle = "#141a22";
    g.font = font2;
    g.textBaseline = "middle";
    rows.forEach((row, i) => g.fillText(row, PAD4, PAD4 * 0.7 + LINE3 * (i + 0.5), canvas.width - PAD4 * 2));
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
  const at3 = placeInView(view, hold, size);
  return { base: [at3.x, at3.y - size.tall / 2, at3.z], turn: [...hold.turn], depth: at3.depth, hold };
}
function meterLevel(samples) {
  if (!samples.length) return 0;
  let sum = 0;
  for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i];
  return Math.sqrt(sum / samples.length);
}
function createPresence(d) {
  const rulesNow = () => d.worldRules?.() ?? pageRules();
  const takeRules = () => {
    const now = rulesNow();
    session?.setOwnerBlocked(now.blocked);
    session?.setInvited(now.invited ?? null);
  };
  if (!d.worldRules) onPageRules(takeRules);
  const labelColor = d.labelColor ?? "#ffffff";
  const changed = () => d.onChange?.();
  const listener = new THREE19.AudioListener();
  d.camera.add(listener);
  let voicesInRoom = false;
  const placeVoices = () => {
    const room2 = d.sounds?.room;
    const want = !!room2?.reverb && room2.input.context === listener.context;
    if (want === voicesInRoom) return;
    voicesInRoom = want;
    const out = listener.getInput();
    try {
      out.disconnect();
    } catch {
    }
    out.connect(want ? room2.input : listener.getFilter() ?? listener.context.destination);
  };
  placeVoices();
  d.sounds?.onChange?.(() => placeVoices());
  d.onLookChange?.(() => {
    if (!session) return;
    const look = typeof d.look === "function" ? d.look() : d.look;
    session.setLook(look ?? null);
    changed();
  });
  const stepTurn = new THREE19.Quaternion();
  const stepRight = new THREE19.Vector3();
  const stepToward = new THREE19.Vector3();
  const heldTag = createHeldTag();
  d.scene.add(heldTag.group);
  const ownGrips = createOwnGrips({ renderer: d.renderer, controllers: d.controllers, rig: d.rig, ...d.grips ? { grips: d.grips } : {} });
  const gripOf = (side) => ownGrips.of(side);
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
  let micTrack = null;
  let offsetApplied = false;
  let arriving = null;
  let clock = 0;
  const tendArrival = () => {
    if (!arriving) return;
    const head2 = d.camera.getWorldPosition(new THREE19.Vector3());
    if (clock > arriving.until || hypot5(head2.x - arriving.from.x, head2.z - arriving.from.z) > ENTRY_CLEAR) return void (arriving = null);
    const others = [...avatars.values()].filter((a) => a.target && !a.member.joinedAfterYou).map((a) => {
      const h = a.head.getWorldPosition(new THREE19.Vector3());
      return [h.x, h.z];
    });
    if (!others.some(([x, z]) => hypot5(x - head2.x, z - head2.z) < ENTRY_CLEAR)) return;
    if (arriving.moving?.()) return;
    const i = pickEntryPlace(arriving.places, others, arriving.canStand);
    const to = arriving.places[i];
    const jump = arriving.jump ?? ((fn) => fn());
    arriving = null;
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
      dot = new THREE19.CanvasTexture(canvas);
    }
    return new THREE19.Sprite(new THREE19.SpriteMaterial({ map: dot, color, transparent: true, depthWrite: false }));
  };
  const showRecording = (a, on) => {
    if (on && !a.light) {
      a.light = glow(16726832);
      a.light.scale.setScalar(0.16);
      a.light.position.set(0, 0.46, 0);
    }
    if (a.light) {
      a.light.visible = on;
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
    const paid = item ? d.ownPaid?.(item) : null;
    if (!paid) return item;
    return paid.proof && d.showsBought?.() !== false ? item : "";
  };
  const sayProofs = () => {
    const proofs = [];
    for (const item of [mine, myHat?.item ?? ""]) {
      const paid = item ? d.ownPaid?.(item) : null;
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
  const hip = new THREE19.Vector3();
  const up = new THREE19.Vector3();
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
  const walked = { at: new THREE19.Vector3(), has: false, far: 0, k: 0 };
  const sway = (dt, still) => {
    const at3 = d.rig.getWorldPosition(new THREE19.Vector3());
    const moved = walked.has ? hypot5(at3.x - walked.at.x, at3.z - walked.at.z) : 0;
    walked.at.copy(at3);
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
    const points = new THREE19.Vector3(0, 0, -1).applyQuaternion(ray.getWorldQuaternion(new THREE19.Quaternion()));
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
  const onHeld = (at3) => {
    const thing = heldThing();
    if (!thing) return false;
    const ball = new THREE19.Box3().setFromObject(thing).getBoundingSphere(new THREE19.Sphere());
    return ball.center.distanceTo(at3) - ball.radius <= SWAP_REACH;
  };
  const tendSwap = () => {
    const sources = [...d.renderer.xr.getSession()?.inputSources ?? []];
    for (const side of ["left", "right"]) {
      const pad = sources.find((x) => x.handedness === side)?.gamepad;
      const now = !!pad?.buttons[1]?.pressed;
      const began = now && !squeezedWas[side];
      squeezedWas[side] = now;
      const pinched = pinchBegan[side];
      pinchBegan[side] = null;
      if (!began && !pinched || side === heldSide || !heldThing() || !ownHeld) continue;
      if (pinched) {
        const at3 = ownGrips.pinchAt(side) ?? gripOf(side)?.getWorldPosition(new THREE19.Vector3()) ?? null;
        if (!at3 || !onHeld(at3)) continue;
        takePinch(pinched);
        swapTo(side);
        continue;
      }
      const grip = gripOf(side);
      if (!grip || !onHeld(grip.getWorldPosition(new THREE19.Vector3()))) continue;
      swapTo(side);
    }
  };
  const swapTo = (side) => {
    if (side === heldSide) return;
    heldSide = side;
    session?.setHeldSide(side);
    placeMine();
    own?.does.onSide?.(side);
    changed();
  };
  const tendHeldTag = (dt) => {
    const i = mine || own ? hand() : -1;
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
    placeMine();
    await play?.held(described, model);
  };
  let own = null;
  const heldThing = () => own?.thing ?? (mine ? mineModel : null);
  const outOfHand = (thing) => {
    const parent = thing.parent;
    if (parent && (parent.name === "nswp-palm-on-grip" || [...palmsOnGrips.values()].includes(parent) || ownHeld?.palm === parent)) thing.removeFromParent();
  };
  const heldDoes = () => {
    if (own) return own.does.use || own.does.second ? { use: own.does.use ?? "", second: own.does.second ?? "" } : null;
    return mine ? play?.does ?? null : null;
  };
  const releaseOwn = () => {
    if (!own) return;
    const thing = own.thing;
    own = null;
    outOfHand(thing);
    letGoOwn();
    drawnOver(thing, false);
    inHand = -2;
    changed();
  };
  const placeOwn = (now) => {
    if (!own) return;
    drawnOver(own.thing, now < 0);
    if (now >= 0 && holdInOwnHand(now, own.thing, own.how)) return;
    outOfHand(own.thing);
    letGoOwn();
  };
  const placeMine = (dt = 0) => {
    const now = hand();
    sway(dt, now >= 0);
    if (own) return void placeOwn(now);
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
          const share = THREE19.MathUtils.lerp(1, Math.max(0.45, aim.zoom), sightK);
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
    people: () => [...avatars.values()].filter((a) => a.target && a.placed && !hiddenAll).map((a) => ({ pubkey: a.member.pubkey, head: a.head.getWorldPosition(new THREE19.Vector3()), turn: a.head.getWorldQuaternion(new THREE19.Quaternion()), body: a.torso, over: a.head, root: a.root, holding: a.heldItem ?? "", held: a.held ?? null })),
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
      const from = c.getWorldPosition(new THREE19.Vector3());
      return { from, to: from.clone().add(new THREE19.Vector3(0, 0, -18).applyQuaternion(c.getWorldQuaternion(new THREE19.Quaternion()))) };
    },
    ...d.solid ? { solid: d.solid } : {},
    ...d.onStruck ? { onStruck: d.onStruck } : {},
    ...d.onLanded ? { onLanded: d.onLanded } : {},
    onChange: () => changed()
  }) : null;
  const closeHandsOf = (a) => {
    if (!a || !isDocent(a.figure)) return;
    const held = a.heldItem ? d.items?.known(a.heldItem) : null;
    a.figure.setHands(a.member.hands ?? null, { trigger: held?.aim ? a.member.heldSide ?? "right" : null });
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
    if (d.paid && !d.paid.shows(a.member, item)) return;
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
    if (d.paid && !d.paid.shows(a.member, item)) return;
    if (a.member.guestAccount && (rulesNow().guestItems === false || !described.guests)) return;
    const got = await d.items.worn(described, cleanTints(described, said.tints));
    if (!got.ok || a.wornSaid !== said || !avatars.has(a.member.pubkey)) return;
    a.worn = { model: got.model, clips: got.clips, idle: described.clips.idle ?? "idle" };
    putOnHat(a);
    changed();
  };
  const regatePaid = (a) => {
    if (!a || !d.paid) return;
    if (a.heldItem && d.paid.paid(a.heldItem) && d.paid.shows(a.member, a.heldItem) !== !!a.held) void showHeld(a, a.heldItem);
    const worn = a.wornSaid;
    if (worn?.item && d.paid.paid(worn.item) && d.paid.shows(a.member, worn.item) !== !!a.worn) void showWorn(a, worn);
  };
  d.paid?.onChange(() => {
    for (const a of avatars.values()) regatePaid(a);
  });
  d.items?.onChange?.((coordinate) => {
    for (const a of avatars.values()) {
      if (a.heldItem === coordinate) void showHeld(a, coordinate);
      if (a.wornSaid?.item === coordinate) void showWorn(a, a.wornSaid);
    }
    if (mine === coordinate) void redrawMine(coordinate);
  });
  const dress = (a, look) => {
    const was = a.figure;
    const docent = wantsDocent() ? docentFileNow() : null;
    if (docent === void 0) waitForDocent();
    const figure = docent ? createDocent(d.figureStyle?.palette?.length ? inPalette(look, d.figureStyle.palette) : look, { proven: !a.member.guest }) : wantsDocent() ? createStandIn(look) : createFigure(look, d.figureStyle, { proven: !a.member.guest });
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
      a.docentMark = markSprite(look.mark);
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
  const showFigure = (figure, on) => {
    if (isDocent(figure)) figure.model.visible = on;
    else figure.metal.visible = on;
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
    const { eye, chest } = docentScreens(a.member.look, { picture: a.member.picture, banner: a.member.banner, guest: a.member.guest, face: a.member.face, written: a.faceWritten }, Date.now(), { pictures: picturesOnDocents(), chat: showsChat() });
    a.faceShown = eye.shows === "emoji" ? eye.emoji : "";
    f.setFace(eye.shows === "emoji" ? emojiDots(eye.emoji) : eye.shows === "picture" ? a.facePicture ?? null : null);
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
      const map = new THREE19.CanvasTexture(canvas);
      map.colorSpace = THREE19.SRGBColorSpace;
      const sprite = new THREE19.Sprite(new THREE19.SpriteMaterial({ map, depthWrite: false }));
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
    const root = new THREE19.Group();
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
    const pa = new THREE19.PositionalAudio(listener);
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
  const headAt = new THREE19.Vector3();
  const theirs = new THREE19.Vector3();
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
        const on = want.has(a.member.pubkey);
        session.listen(a.member.pubkey, on);
        const stream = tunes.get(a.member.pubkey);
        if (on && stream) playTune(a, stream);
        else if (!on && a.tune) stopTune(a);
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
    const pa = new THREE19.PositionalAudio(listener);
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
  const v = new THREE19.Vector3();
  const q = new THREE19.Quaternion();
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
  const sizeHead = new THREE19.Vector3();
  const sizeTurn = new THREE19.Quaternion();
  const sizeFloor = new THREE19.Vector3();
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
    d.camera.getWorldPosition(sizeHead);
    d.camera.getWorldQuaternion(sizeTurn);
    d.rig.getWorldPosition(sizeFloor);
    const sizeHand = (c) => c ? c.getWorldPosition(v).toArray() : null;
    sizeReader.sample(sizeHead.y - sizeFloor.y, sizeHead.toArray(), sizeTurn.toArray(), [sizeHand(gripOf("left")), sizeHand(gripOf("right"))], dt);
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
  const leave2 = () => {
    if (sendTimer) clearInterval(sendTimer);
    sendTimer = void 0;
    quitting = true;
    try {
      session?.leave();
    } finally {
      quitting = false;
    }
    session = null;
    roomSay.left();
    stopScreen();
    screens.clear();
    tuneTrack = null;
    tunes.clear();
    for (const key of [...avatars.keys()]) removeAvatar(key);
    pendingStreams.clear();
    changed();
  };
  const join = async (name, options = {}) => {
    leave2();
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
    const look = typeof d.look === "function" ? d.look() : d.look;
    const identity = await byName(typeof d.identity === "function" ? d.identity() : d.identity);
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
    if (identity?.device) void devicesOut().ask(whose);
    const s = await room.join({ devicesOut: devicesOut(), ...name ? { name } : {}, ...roomOpen ? { open: true } : {}, ...look ? { look } : {}, ...identity ? { identity } : {}, ...avatar ? { avatar } : {}, blocked: blockedKeys(), ownerBlocked: rules.blocked, namedOnly: rules.namedOnly, invited: invitedOnly, ...rules.takesGuests === false ? { takesGuests: false } : {} });
    session = s;
    roomSay.attach(s);
    if (!offsetApplied) {
      offsetApplied = true;
      const at3 = d.arrival?.() ?? null;
      if (at3 && at3.places.length) {
        arriving = { until: clock + ARRIVING_SECONDS, from: d.camera.getWorldPosition(new THREE19.Vector3()), places: at3.places, ...at3.jump ? { jump: at3.jump } : {}, ...at3.canStand ? { canStand: at3.canStand } : {}, ...at3.moving ? { moving: at3.moving } : {} };
      } else {
        const off = spawnOffset(s.self.pubkey);
        (at3?.jump ?? ((fn) => fn()))(() => {
          d.rig.position.x += off.x;
          d.rig.position.z += off.z;
        });
      }
    }
    s.on("status", changed);
    s.on("recording", (m, on) => {
      const a = avatars.get(m.pubkey);
      if (a) showRecording(a, on);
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
    s.on("look", (m, look2) => {
      const a = avatars.get(m.pubkey);
      if (a) dress(a, look2);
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
      tell: (pubkey, at3) => {
        for (const fn of [...goneFns]) {
          try {
            fn(pubkey, at3);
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
    if (micTrack) await s.setMicrophone(micTrack);
    sendTimer = setInterval(() => s.sendPose(ownPose()), SEND_EVERY_MS);
    changed();
  };
  const tp = new THREE19.Vector3();
  const tq = new THREE19.Quaternion();
  const euler = new THREE19.Euler();
  const apply = (o, t, k) => {
    o.position.lerp(tp.set(...t.position), k);
    o.quaternion.slerp(tq.set(...t.quaternion), k);
  };
  return {
    get session() {
      return session;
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
      return !!micTrack;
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
    watch(pubkey, on) {
      session?.watch(pubkey, on);
      changed();
    },
    isWatching(pubkey) {
      return !!session?.isWatching(pubkey);
    },
    screenOf(pubkey) {
      return screens.get(pubkey) ?? null;
    },
    join,
    leave: leave2,
    async setMicrophone(track) {
      if (!track && micTrack) micTrack.stop();
      micTrack = track;
      await session?.setMicrophone(track);
      changed();
    },
    setRecording(on) {
      session?.setRecording(on);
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
        const item = itemCoordinate2(itemIn2);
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
        const item = itemCoordinate2(itemIn2);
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
      const p = new THREE19.Vector3();
      const parts = named.flatMap(([part, at3]) => {
        if (!at3 || at3.length !== 3) return [];
        p.set(at3[0], at3[1], at3[2]).applyMatrix4(mineModel.matrixWorld).project(d.camera);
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
      const p = new THREE19.Vector3();
      mineModel.traverse((o) => {
        const mesh = o;
        const at3 = mesh.isMesh && mesh.visible ? mesh.geometry?.getAttribute("position") : void 0;
        if (!at3) return;
        const every = Math.max(1, Math.floor(at3.count / 2e3));
        for (let i = 0; i < at3.count; i += every) {
          p.fromBufferAttribute(at3, i).applyMatrix4(mesh.matrixWorld).project(d.camera);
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
      return mine || own ? hand() : -1;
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
      own = mineNow;
      inHand = -2;
      session?.setHeldSide(heldSide);
      placeMine();
      changed();
      return {
        get side() {
          return heldSide;
        },
        release() {
          if (own === mineNow) releaseOwn();
        }
      };
    },
    get holdsAnything() {
      return !!mine || !!own;
    },
    get heldDoes() {
      return heldDoes();
    },
    pressSecond() {
      if (own) return void own.does.onSecond?.();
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
      const gripOff = mineModel.localToWorld(new THREE19.Vector3(...handGrip.at)).distanceTo(ownHeld.palm.getWorldPosition(new THREE19.Vector3()));
      const turn3 = mineModel.getWorldQuaternion(new THREE19.Quaternion());
      const front = new THREE19.Vector3(0, 0, -1).applyQuaternion(turn3);
      const heldUp = new THREE19.Vector3(0, 1, 0).applyQuaternion(turn3);
      const rayTurn = d.controllers[i].getWorldQuaternion(new THREE19.Quaternion());
      const ray = new THREE19.Vector3(0, 0, -1).applyQuaternion(rayTurn);
      const side = handed === "left" || handed === "right" ? handed : null;
      const gripSpace = side ? gripOf(side) : null;
      const inGrip = gripSpace ? gripSpace.worldToLocal(mineModel.localToWorld(new THREE19.Vector3(...handGrip.at))).multiplyScalar(1e3).toArray().map((n) => Math.round(n * 10) / 10) : null;
      const across = (v2) => v2.clone().sub(ray.clone().multiplyScalar(v2.dot(ray))).normalize();
      const roll = Math.round(across(heldUp).angleTo(across(new THREE19.Vector3(0, 1, 0).applyQuaternion(rayTurn))) * 1800 / Math.PI) / 10;
      const otherModel = side ? heldModelOn(gripOf(side === "left" ? "right" : "left")) : null;
      return { side, otherHand: otherModel?.holding ?? null, otherControllerShown: otherModel ? !!otherModel.group.children[0]?.visible : null, item: mine, palm: ownHeld.palm.name, gripOff: r(gripOff), offRay: Math.round(front.angleTo(ray) * 1800 / Math.PI) / 10, tilt: Math.round(heldUp.angleTo(new THREE19.Vector3(0, 1, 0)) * 1800 / Math.PI) / 10, inGrip, roll, hand: ownHeld.model?.holding ?? null, controllerShown: ownHeld.model ? !!controller?.visible : null };
    },
    setSighting(on) {
      sightWant = on && !!mine && !d.renderer.xr.isPresenting;
    },
    get sighting() {
      return sightK > 0.5;
    },
    muteItems(pubkey, on) {
      if (on) itemMutes.add(pubkey);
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
      const badges = [...avatars.values()].filter((a) => a.picture && a.root.visible).map((a) => a.picture);
      if (!badges.length) return null;
      const hit = raycaster.intersectObjects(badges, false)[0];
      return hit ? String(hit.object.userData.person) : null;
    },
    whereIs(pubkey) {
      const a = avatars.get(pubkey);
      if (!a?.target) return null;
      d.camera.getWorldPosition(v);
      const to = new THREE19.Vector3().fromArray(a.target.head.position).sub(v);
      const distance = to.length();
      if (distance < 1e-3) return { distance: 0, pan: 0 };
      const right = new THREE19.Vector3(1, 0, 0).applyQuaternion(d.camera.getWorldQuaternion(q));
      const pan = THREE19.MathUtils.clamp(to.normalize().dot(right), -1, 1) * Math.min(1, distance / 1.5);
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
    setHearShared(on, volume) {
      hearShared = on;
      sharedVolume = Math.min(1, Math.max(0, volume));
      sinceChoosing = 1;
    },
    muteMusic(pubkey, on) {
      if (on) tuneMuted.add(pubkey);
      else tuneMuted.delete(pubkey);
      sinceChoosing = 1;
      changed();
    },
    isMusicMuted(pubkey) {
      return tuneMuted.has(pubkey);
    },
    mute(pubkey, on) {
      if (on) mutedKeys.add(pubkey);
      else mutedKeys.delete(pubkey);
      avatars.get(pubkey)?.audio?.setVolume(on ? 0 : voiceVolume);
      changed();
    },
    isMuted(pubkey) {
      return mutedKeys.has(pubkey);
    },
    showSimple(pubkey, on) {
      if (on) simpleKeys.add(pubkey);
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
        const drawn3 = !!a.model;
        return { pubkey: a.member.pubkey, model: m?.sha256 ?? null, drawn: drawn3 ? "model" : "simple", why: drawn3 ? null : whyNot(a), height: drawn3 ? a.model?.userData.lookHeight ?? null : null };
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
      const docents = [];
      const walkers = [];
      for (const a of avatars.values()) {
        if (!a.target) continue;
        const near = THREE19.MathUtils.clamp((a.head.position.distanceTo(v) - FADE_END) / (FADE_START - FADE_END), 0, 1);
        for (const m of a.materials) m.material.opacity = m.opacity * near;
        a.near = near;
        a.materials[0].material.tick?.(performance.now() / 1e3);
        if (a.beam?.visible && performance.now() > (a.beamUntil ?? 0)) a.beam.visible = false;
        if (a.bubble) {
          const t = performance.now();
          if (t > (a.bubbleUntil ?? 0)) dropBubble(a);
          else {
            a.bubble.material.opacity = near * Math.min(1, (t - (a.bubbleFrom ?? t)) / 160, ((a.bubbleUntil ?? t) - t) / 600);
            a.bubble.position.y = (a.picture ? 0.78 : 0.5) + (a.lift ?? 0);
          }
        }
        const snap = a.placed ? k : 1;
        apply(a.head, a.target.head, snap);
        a.placed = true;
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
          a.model.visible = near > 0.5;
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
          a.figure.setFloor(size?.sitting ? onSeat !== null ? d.rig.getWorldPosition(new THREE19.Vector3()).y : a.stoodOn ?? d.rig.getWorldPosition(new THREE19.Vector3()).y : null);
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
      const at3 = new THREE19.Vector3();
      const turn3 = new THREE19.Quaternion();
      return [...avatars.values()].filter((a) => a.root.visible).map((a) => {
        a.head.getWorldPosition(at3);
        a.head.getWorldQuaternion(turn3);
        return {
          id: roomId(a.member.pubkey),
          at: [at3.x, at3.y, at3.z],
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
        let level = 0;
        if (a.analyser) {
          a.analyser.getFloatTimeDomainData(buf);
          level = Math.sqrt(buf.reduce((s, x) => s + x * x, 0) / buf.length);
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
          wornShown: a.wornSaid?.item && d.paid ? { paid: d.paid.paid(a.wornSaid.item), shows: d.paid.shows(a.member, a.wornSaid.item) } : null,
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
          audioLevel: Math.round(level * 1e3) / 1e3,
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
import * as THREE20 from "three";
import { emojiOnly as emojiOnly2, cleanLightningAddress, DEFAULT_RELAYS as DEFAULT_RELAYS7, guestName, DELETION_KIND, encodeNpub as encodeNpub3, shortNpub as shortNpub6, verifyEvent as verifyEvent6 } from "@nswp/core";

// packages/sdk/src/signer-ask.ts
var askers = /* @__PURE__ */ new WeakMap();
function askWorldSigner(controls, opts) {
  const made2 = askers.get(controlsOf(controls));
  if (made2) return made2;
  const waitingFor = /* @__PURE__ */ new Map();
  let watchingSigner = false;
  const askSigner = (what, to, then) => {
    const signer = worldSigner();
    if (!watchingSigner) {
      watchingSigner = true;
      signer.onChange(() => {
        for (const [name, was] of [...waitingFor]) {
          if (!signer.more.includes(name)) continue;
          waitingFor.delete(name);
          if (Date.now() - was.at < 3e5) was.then();
        }
      });
    }
    const where = signer.host ?? "your sign-in address";
    if (signer.offers && !signer.offers.includes(what)) return `${where} doesn't let a world ${to} yet. It can be done at your home.`;
    waitingFor.set(what, { then, at: Date.now() });
    signer.want([...signer.more, what]);
    const here = signer.panel;
    const inVr = opts.presenting();
    const toWindow = () => outOfVr(controls, () => ({ shown: signer.unlock(), gone: whenScreenGone(here) }), "allow").shown;
    if (inVr && signer.allowInVr) {
      void signer.askAllow().then((asked2) => {
        if (asked2 === "drawn") return;
        controls.say(`${where} asks it outside VR for a moment.`);
        toWindow();
      });
      return `This world needs your say before it can ${to}: once. ${where} asks it here, in VR.`;
    }
    const shown2 = toWindow();
    if (inVr) return `This world needs your say before it can ${to}: once. ${where} asks it outside VR for a moment.`;
    return shown2 ? here ? `This world needs your say before it can ${to}: once. ${where} is asking, here.` : `This world needs your say before it can ${to}: once, in the window of ${where} that has opened.` : `The window of ${where} couldn't be opened. Allow this site to open windows, and press again.`;
  };
  askers.set(controlsOf(controls), askSigner);
  return askSigner;
}

// packages/sdk/src/messages.ts
import { DEFAULT_RELAYS as DEFAULT_RELAYS6, isHex64 as isHex645, looksLikeWrap as looksLikeWrap2, MESSAGE_RELAYS_KIND, publishEvent as publishEvent4, queryRelays as queryRelays5, readMessageRelays, readRelayList, RELAY_LIST_KIND, WRAP_KIND, wrapSeal, writtenWith } from "@nswp/core";
var MOST2 = 300;
var FRESH_MS3 = 45e3;
function createMessages(opts) {
  const { hand } = opts;
  const now = opts.now ?? (() => Date.now());
  const auth = hand.auth ? (relay, challenge) => hand.auth(relay, challenge) : void 0;
  const query = opts.query ?? (auth ? (relays, filter, timeoutMs, o = {}) => queryRelays5(relays, filter, timeoutMs, { ...o, auth }) : queryRelays5);
  const publish = opts.publish ?? (auth ? (relays, event, timeoutMs, o = {}) => publishEvent4(relays, event, timeoutMs, { ...o, auth }) : publishEvent4);
  const usual = () => opts.relays ?? DEFAULT_RELAYS6;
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
  let own = { read: [], write: [] };
  let monitors = { open: [], closed: [] };
  const read = /* @__PURE__ */ new Map();
  const tried = /* @__PURE__ */ new Set();
  let looked = 0;
  let looking = null;
  let first = true;
  const seenKey = (me) => `nswp:messages:seen:${me}`;
  let marks = null;
  const seenAt = () => {
    if (marks) return marks;
    marks = {};
    try {
      const kept2 = JSON.parse(who && store?.getItem(seenKey(who)) || "{}");
      if (kept2 && typeof kept2 === "object" && !Array.isArray(kept2)) {
        for (const [k, v] of Object.entries(kept2)) if (isHex645(k) && typeof v === "number") marks[k] = v;
      }
    } catch {
    }
    return marks;
  };
  const reset = (me) => {
    who = me;
    state = me && hand.ready() ? "looking" : "off";
    inbox = [];
    own = { read: [], write: [] };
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
  const look = async (me) => {
    const [lists, inboxNote] = await Promise.all([
      askWell({ kinds: [RELAY_LIST_KIND], authors: [me], limit: 4 }, { own: [], usual: usual(), query, timeoutMs: 3500, now }).catch(() => null),
      askOwn({ kinds: [MESSAGE_RELAYS_KIND], authors: [me], limit: 4 }, me, { usual: usual(), mine: { kept: null }, query, publish, timeoutMs: 3500, now }).catch(() => null)
    ]);
    if (hand.pubkey() !== me) return;
    const answered = inboxNote?.state === "none" || inboxNote?.state === "found";
    const relayList = readRelayList(lists?.events ?? [], me);
    own = { read: relayList?.read ?? [], write: relayList?.write ?? inboxNote?.own ?? [] };
    const found = readMessageRelays(inboxNote?.events ?? [], me);
    if (found.length) inbox = found;
    if (!inbox.length) {
      if (answered && relayBackup()) monitors = await foundRelays({ query, now }).catch(() => monitors);
      if (hand.pubkey() !== me) return;
      state = answered ? "no-inbox" : "unreachable";
      looked = now();
      return changed();
    }
    const got = await query(inbox, { kinds: [WRAP_KIND], "#p": [me], limit: MOST2 }, 5e3).catch(() => null);
    if (hand.pubkey() !== me) return;
    if (got) learnFrom(got.relays, now());
    const wraps = (got?.events ?? []).filter((e) => !tried.has(e.id) && looksLikeWrap2(e, me)).slice(0, MOST2);
    for (const wrap2 of wraps) {
      tried.add(wrap2.id);
      const message = await hand.open(wrap2).catch(() => null);
      if (hand.pubkey() !== me) return;
      if (!message || read.has(message.id)) continue;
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
    if (!fresh && looked && now() - looked < FRESH_MS3) return;
    looking ??= look(me).finally(() => {
      looking = null;
    });
    await looking;
  };
  const offered = () => {
    const first2 = (own.read.length ? own.read : usual()).filter((r) => !monitors.closed.includes(r));
    const rest = monitors.open.filter((r) => !first2.includes(r));
    const out = [...first2, ...rest].slice(0, 3);
    return out.length ? out : (own.read.length ? own.read : usual()).slice(0, 3);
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
      const sent2 = await sendWell(signed, { own: own.write, usual: usual(), publish, query, now }).catch(() => null);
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
      if (!isHex645(to) || to === me) return { ok: false, said: "That isn't someone who can be written to." };
      if (!inbox.length) return { ok: false, said: "Say where your own messages reach you first: without that you couldn't read back what you sent, or be answered." };
      const asked2 = await askWell({ kinds: [MESSAGE_RELAYS_KIND], authors: [to], limit: 4 }, { own: inbox, usual: usual(), query, timeoutMs: 3500, now }).catch(() => null);
      const theirs = readMessageRelays(asked2?.events ?? [], to);
      if (!theirs.length) {
        const answered = !!asked2 && Object.values(asked2.relays).some((said) => said === "eose");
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
      const newest = (threads().get(peer) ?? []).reduce((at3, m) => Math.max(at3, m.at), 0);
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
import { shortNpub as shortNpub5 } from "@nswp/core";
function addMessagingControls(controls, opts) {
  const { hand, profiles } = opts;
  const m = hand.messages;
  let shown2 = [];
  let withWhom = null;
  let requests = false;
  let wasMe = null;
  let fetching = false;
  const nameOf = (pubkey) => profiles.get(pubkey)?.name || shortNpub5(pubkey);
  const say = (text) => controls.say(text);
  const open = (pubkey) => {
    withWhom = pubkey;
    void profiles.fetch([pubkey], { fresh: true });
    controls.letters.attach({
      with: () => nameOf(pubkey),
      lines: () => m.thread(pubkey).map((x) => ({ key: x.id, mine: x.from !== pubkey, who: nameOf(x.from), text: x.text, at: x.at })),
      send: (text) => m.send(pubkey, text, profiles.get(pubkey)?.name ?? ""),
      seen: () => m.seen(pubkey)
    });
    controls.signal("open:letters");
    refresh();
  };
  const write = (pubkey) => {
    const me = hand.pubkey();
    if (!me || guestHere(controls)) return signInFirst(controls, "Sign in to write to people.");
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
    const all = allowed ? m.conversations() : [];
    const known = all.filter((c) => c.known);
    const asking = all.filter((c) => !c.known);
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
      const hosts2 = m.offered().map((r) => r.replace(/^wss:\/\//, ""));
      add({
        id: "messages-setup",
        icon: "check",
        tone: "primary",
        label: `Have messages reach me at ${hosts2.join(", ")}`,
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
    void profiles.fetch(all.slice(0, 60).map((c) => c.with));
  };
  let drawing = false;
  const soon2 = () => {
    if (drawing) return;
    drawing = true;
    queueMicrotask(() => {
      drawing = false;
      refresh();
      controls.letters.touch();
    });
  };
  m.onChange(soon2);
  profiles.onChange(soon2);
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
import { isHex64 as isHex646, WRAP_KIND as WRAP_KIND2, wrapSeal as wrapSeal2 } from "@nswp/core";
var SESSIONS_KEPT = { messages: 2e3, waiting: 300, wrapChars: 2e5 };
var SUB = "sessions";
var TAKEN_MS = 8e3;
function createSessions(o) {
  const now = o.now ?? (() => Date.now());
  const open = o.socket ?? ((url) => new WebSocket(url));
  const againMs = o.againMs ?? ((times3) => Math.min(6e4, 2e3 * 2 ** Math.min(times3, 5)));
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
  let wanted2 = false;
  let times2 = 0;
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
  const taken3 = /* @__PURE__ */ new Map();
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
  const send = (frame2) => {
    if (socket && socket.readyState === 1) socket.send(JSON.stringify(frame2));
  };
  const hear = async (raw) => {
    let frame2;
    try {
      frame2 = JSON.parse(String(raw));
    } catch {
      return;
    }
    if (!Array.isArray(frame2) || typeof frame2[0] !== "string") return;
    const [what] = frame2;
    if (what === "AUTH" && typeof frame2[1] === "string") {
      if (!me) return;
      set("signing-in");
      const here = socket;
      const event = await o.hand.auth(o.url, frame2[1]);
      if (socket !== here) return;
      if (!event) {
        wanted2 = false;
        set("refused");
        return socket?.close();
      }
      authId = event.id;
      return send(["AUTH", event]);
    }
    if (what === "OK" && typeof frame2[1] === "string") {
      const ok = frame2[2] === true;
      if (frame2[1] === authId) {
        if (!ok) {
          wanted2 = false;
          set("refused");
          return socket?.close();
        }
        times2 = 0;
        set("ready");
        return send(["REQ", SUB, { kinds: [WRAP_KIND2], "#p": [me] }]);
      }
      taken3.get(frame2[1])?.(ok);
      return;
    }
    if (what === "EVENT" && frame2[1] === SUB) {
      const e = frame2[2];
      if (!e || typeof e !== "object" || e.kind !== WRAP_KIND2 || !isHex646(e.id) || wrapsSeen.has(e.id) || typeof e.content !== "string" || e.content.length > SESSIONS_KEPT.wrapChars) return;
      wrapsSeen.add(e.id);
      queue.push(e);
      if (caughtUp) void openAll();
      return;
    }
    if (what === "EOSE" && frame2[1] === SUB) {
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
    if (!wanted2 || socket) return;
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
      for (const fn of taken3.values()) fn(false);
      taken3.clear();
      if (state !== "refused") gone();
    };
    s.onerror = () => {
    };
  };
  const gone = () => {
    if (!wanted2) return set("off");
    set("gone");
    again = setTimeout(connect, againMs(times2++));
  };
  return {
    url: o.url,
    state: () => state,
    sessions() {
      const out = [];
      for (const [key, s] of announced) {
        let at3 = 0;
        let unread = 0;
        const looked = Math.max(seenAt.get(key) ?? 0, since);
        for (const m of messages.values()) {
          if (m.from !== key && !(m.from === me && m.to.includes(key))) continue;
          at3 = Math.max(at3, m.at);
          if (m.from === key && !m.session && caughtUp && m.at > looked) unread++;
        }
        out.push({ key, ...s, at: at3, unread });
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
        const timer = setTimeout(() => {
          taken3.delete(forThem.id);
          done(false);
        }, TAKEN_MS);
        taken3.set(forThem.id, (ok) => {
          clearTimeout(timer);
          taken3.delete(forThem.id);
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
      wanted2 = true;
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
      wanted2 = false;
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
      lines: () => threaded(s.thread(key)).map((m) => ({ key: m.id, mine: m.from !== key, who: m.from === key ? nameOf(key) : "You", text: m.text, at: m.at })),
      ordered: true,
      send: (text) => s.send(key, text),
      seen: () => s.seen(key),
      limit: SESSION_LIMITS.chars,
      title: (name) => `${name}, a session`,
      lead: (name) => {
        const one = s.sessions().find((x) => x.key === key);
        const where = one ? [one.folder, one.branch ? `on ${one.branch}` : ""].filter(Boolean).join(" ") : "";
        const started = one ? ` Last started ${ago(one.started, nowSec())}.` : "";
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
    const all = s.sessions();
    const add = (...actions) => {
      for (const a of actions) shown2.push(a.id);
      controls.add(...actions.map((a) => ({ section: "sessions", ...a })));
    };
    controls.addSection({
      id: "sessions",
      label: "Sessions",
      icon: "chat",
      note: () => !me ? "Sign in to talk to your Claude Code sessions." : state === "connecting" || state === "signing-in" ? "Signing in to your sessions relay." : state === "refused" ? "Your sign-in address wouldn't sign in to this sessions relay. Set it as your sessions relay on BitLogin's own page (My account), and sign this world in." : state === "gone" ? "Your sessions relay can't be reached just now. It is tried again." : state !== "ready" ? "Your sessions relay isn't connected." : all.length === 0 ? "No session has said it is here yet. A Claude Code session joins once it is past its first prompt." : "Your Claude Code sessions, through your own relay. Only you and each session can read what is written."
    });
    if (!me) return add({ id: "sessions-sign-in", icon: "key", tone: "primary", label: "Sign in", act: () => signInFirst(controls, "Sign in to talk to your sessions.") });
    if (guestHere(controls)) return;
    if (state === "refused" || state === "off") add({ id: "sessions-again", icon: "turn", label: "Try your sessions relay again", short: "Again", act: () => s.start() });
    const row = (one) => ({
      id: `sessions-${one.key.slice(0, 16)}`,
      icon: "chat",
      // No on/off state: drawn as a switch, a row said "Off", which read as the session being off (2026-12-11). The
      // thread that is up says so in its words.
      label: () => `${one.name}${one.branch ? ` (${one.branch})` : ""}, started ${ago(one.started, nowSec())}${one.unread ? `, ${one.unread} new` : ""}${waitingOn(one.key) !== null ? ", not answered yet" : ""}${withWhom === one.key ? ", open" : ""}`,
      act: () => open(one.key)
    });
    add(...all.slice(0, 40).map(row));
    if (crossing) clearTimeout(crossing);
    crossing = null;
    let soonest = Infinity;
    for (const one of all) {
      const thread = s.thread(one.key);
      const mine = thread.filter((m) => m.from !== one.key).sort((a, b) => b.at - a.at)[0];
      if (!mine || waitingOn(one.key) !== null || thread.some((m) => m.from === one.key && (m.at >= mine.at || m.replyTo === mine.id))) continue;
      soonest = Math.min(soonest, mine.at + NOT_ANSWERED_SEC - nowSec());
    }
    if (Number.isFinite(soonest) && typeof setTimeout === "function") crossing = setTimeout(soon2, Math.max(1, soonest) * 1e3 + 50);
  };
  let drawing = false;
  const soon2 = () => {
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
    for (const one of s.sessions()) {
      if (one.unread > (told.get(one.key) ?? 0) && one.key !== withWhom) controls.say(`${one.name} wrote to you. It is in Sessions.`);
      told.set(one.key, one.unread);
    }
    if (s.sessions().length === 0) told = /* @__PURE__ */ new Map();
    soon2();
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
  let invited = roomNameFromHash(location.hash);
  let busy = false;
  const joining = () => busy && !presence.session;
  let leftHere = false;
  try {
    leftHere = sessionStorage.getItem(JOINED_KEY()) === "left";
  } catch {
  }
  let reloadingForMic = false;
  let last = invited ? "You were invited to a private room. Joining shows your IP address to the others in it." : "Joining lets you see and hear others here. It shows your IP address to them.";
  const tell = (text, more) => {
    last = sayWhole(text, more);
    controls.say(text, more);
  };
  const status = () => {
    const s = presence.session;
    if (!s) return last;
    const others = s.members.length;
    const now = Date.now();
    const lost = [...unreachedAt.values()].filter((at3) => now - at3 < UNREACHED_HELD_MS).length;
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
  const tipper = opts.tip === null ? null : opts.tip ?? ((o) => worldSigner().tip(o));
  let tipping = null;
  const sendTip = (to, name, sats) => {
    const host = notes.host?.() ?? worldSigner().host ?? "your sign-in address";
    tipping = null;
    tell(`${host} is asking: ${sats} sats to ${name}. Say yes there, and it goes.`);
    if (!tipper) return;
    outOfVr(
      controls,
      () => {
        const going3 = tipper({ sats, ...to ? { to } : {} }).catch(() => false).then((went) => tell(went ? `${sats} sats went to ${name}.` : `The tip to ${name} didn't go.`));
        return { shown: true, gone: going3 };
      },
      "buy"
    );
    refresh();
  };
  const tipRows = (key, section, to, name, ask) => {
    const rows = [{ id: `${key}-tip` }];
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
        controls.add({ id: `${key}-tip-${sats}`, section, icon: "check", label: `${sats} sats to ${name}`, act: () => sendTip(to, name, sats) });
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
  const followPress = (key, name, adding) => following.press(key, name, adding);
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
    try {
      if (reloadingForMic) sessionStorage.setItem(JOINED_KEY(), "mic");
      else if (presence.session) sessionStorage.setItem(JOINED_KEY(), presence.micOn ? "mic" : "joined");
      else if (leftHere) sessionStorage.setItem(JOINED_KEY(), "left");
      else if (!busy) sessionStorage.removeItem(JOINED_KEY());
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
      w.texture = new THREE20.VideoTexture(video);
      w.texture.colorSpace = THREE20.SRGBColorSpace;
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
    const timer = setInterval(draw2, 200);
    const track = canvas.captureStream(10).getVideoTracks()[0];
    track.addEventListener("ended", () => clearInterval(timer));
    return track;
  };
  let listed = [];
  let extras = [];
  let chosen = null;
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
    controls.say(m.identity ? `${m.name} is under the column of light. Their key: ${encodeNpub3(m.identity)}` : `${m.name} is under the column of light. A guest: nobody has vouched for who they are.`);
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
    for (const id of [...listed, ...extras]) controls.remove(id);
    extras = [];
    listed = here.map((m) => `person-${m.pubkey.slice(0, 12)}`);
    if (!here.some((m) => m.pubkey === chosen)) chosen = null;
    controls.addSection({
      id: "people",
      label: "People",
      icon: "people",
      note: () => `${blockedNote()}${!presence.session ? "Join the room to see who else is here." : here.length === 0 ? "Nobody else is here yet." : here.some((m) => m.pubkey === chosen) ? "What they say about themselves is their own words. Muting and blocking are yours alone: nobody is told. Who you follow is public." : `${here.length === 1 ? "1 person is" : `${here.length} people are`} here with you. Select one, or press the picture over their head, to see who they are, and to mute their voice or their music, or block them.`}`,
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
          sub: who2.identity ? shortNpub6(who2.identity) : "Nobody has vouched for who they are.",
          copy: who2.identity ? encodeNpub3(who2.identity) : "",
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
        id: listed[i],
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
    if (who?.identity && me && who.identity !== me) {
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
    if (who?.identity && me && who.identity !== me) {
      const them = who.identity;
      extras.push("person-write");
      controls.add({ id: "person-write", section: "people", icon: "chat", label: `Write to ${who.name}, privately`, act: () => messaging.write(them) });
      if (tipper) for (const row of tipRows("person", "people", them, who.name, `Send ${who.name} a tip`)) extras.push(row.id);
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
          const asked2 = (face[1] ?? "").trim();
          const emoji = asked2 ? emojiOnly2(asked2)?.[0] : "";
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
  const usualRelays = () => opts.noteRelays ?? DEFAULT_RELAYS7;
  const ownRelays = (key) => key ? relaysOf(key, { usual: usualRelays(), mine: true }) : Promise.resolve([]);
  let wantsFeed = false;
  const postNote = async (words) => {
    const signed = await notes.sign({ kind: 1, content: words, tags: [] }).catch(() => null);
    const note = signed && verifyEvent6(signed) && signed.kind === 1 && signed.content === words ? signed : null;
    if (!note) return { ok: false, said: refusedWords("That wasn't sent: your sign-in said no.") };
    const to = await sendWell(note, { own: await ownRelays(note.pubkey), usual: usualRelays() }).catch(() => null);
    const kept3 = to?.took ?? 0;
    const n = to?.relays.length ?? 0;
    const own = to?.own ?? 0;
    const where = own === n ? `${kept3} of your ${n} relays` : own ? `${kept3} of ${n} relays: yours, and the usual ones because too few of your own were answering` : `${kept3} of the ${n} usual relays: you have published no relay list of your own`;
    return kept3 ? { ok: true, said: `Sent out, to ${where}. Anyone can read it now.`, id: note.id } : { ok: false, said: "Signed, but no relay took it. It wasn't sent." };
  };
  const removeNote = async (id) => {
    const host = notes.host?.() ?? "your sign-in address";
    const key = notes.pubkey?.();
    let asked2 = Promise.resolve(null);
    const opened = vrOrAside(
      controls,
      "post",
      () => {
        asked2 = (notes.propose?.({ kind: DELETION_KIND, content: "", tags: [["e", id], ["k", "1"]] }) ?? Promise.resolve(null)).catch(() => null);
        return { shown: true, gone: asked2.then(() => void 0) };
      },
      "allow"
    );
    await opened.gone;
    const signed = await asked2;
    const names = signed ? signed.tags.filter((t) => t[0] === "e" || t[0] === "a") : [];
    const note = signed && verifyEvent6(signed) && signed.kind === DELETION_KIND && (!key || signed.pubkey === key) && names.length === 1 && names[0][1] === id ? signed : null;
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
    controls.feed.attach({ who: () => notes.who?.() || (key ? shortNpub6(key) : "you"), marked: opts.notes ? opts.notes.marked?.() ?? "" : location.host, send: postNote, load: loadPosts, ...notes.propose ? { remove: removeNote } : {} });
  };
  const openFeed = () => controls.signal("toggle:feed");
  notes.onChange?.(() => {
    tendFeed();
    if (notes.ready() && wantsFeed) {
      wantsFeed = false;
      openFeed();
    }
    refresh();
  });
  let turning = false;
  const asWhoTheyAre = async (asked2 = false) => {
    const s = presence.session;
    if (!s || busy || turning) return false;
    if (!asked2 && !!hereAs() === !s.self.guest) return false;
    turning = busy = true;
    try {
      return await joinAgain(presence, { stopWatching: () => [...watching.keys()].forEach((key) => stopWatching(key)), microphone, tell });
    } finally {
      turning = busy = false;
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
        if (!presence.session) return;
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
        const host = notes.host?.() ?? "your sign-in address";
        if (presence.presenting) return signInFirst(controls, "Sign in first to send out a post.");
        const here = !!notes.panel?.();
        wantsFeed = !!notes.unlock?.();
        tell(
          wantsFeed ? here ? `${host} is asking, here. Sign in there if it asks, and say yes. Then your public feed opens.` : `A window from ${host} has opened. Sign in there if it asks, and say yes. Then your public feed opens here.` : `Your browser didn't let a window open. Allow pop-ups for this site and press this again. Nothing is typed in this world: ${host} asks.`
        );
      }
    },
    chatSwitch(tell),
    unseenSwitch(tell),
    {
      id: "room-join",
      section: "room",
      hotbar: true,
      icon: () => presence.session ? "leave" : "room",
      // Shown while a join is on its way too, never hidden (`joining`): faint then, and a press does nothing.
      label: () => presence.session ? "Leave the room" : busy ? "Joining the room\u2026" : "Join the room",
      short: () => presence.session ? "Leave" : busy ? "Joining\u2026" : "Join",
      on: () => !!presence.session,
      faint: () => busy,
      act: async () => {
        if (busy) return;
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
          controls.signal("join");
        } catch (err) {
          const why = `Couldn't join: ${err instanceof Error ? err.message : String(err)}`;
          if (/Sign in, then join\.$/.test(why)) {
            last = why;
            signInFirst(controls, why);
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
        if (!presence.session) return;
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
  if (carried && (carried.from === "refresh" || !invited)) {
    busy = true;
    void (async () => {
      try {
        const word = carried.from !== "refresh" ? await clientRoomWord(namedHere) : null;
        if (carried.from === "arrived" && arrivesUnseen()) return;
        await presence.join(carried.from === "refresh" ? invited : null);
        const open = carried.mic || carried.from === "there" && word?.mic === true;
        const lent = micLentHere() !== false;
        const heard = open && lent ? await microphone() : false;
        if (heard) refresh();
        const early = 2500 - performance.now();
        if (early > 0) await new Promise((done) => setTimeout(done, early));
        const said = carriedLine(open && !lent ? { from: carried.from, mic: false, offerMic: true } : word?.mic && carried.from === "there" ? { from: carried.from, mic: true } : carried, heard);
        tell(said.line, said.more);
      } catch (err) {
        const why = `${carried.from === "arrived" ? "Couldn't join" : "Couldn't stay joined"}: ${err instanceof Error ? err.message : String(err)}`;
        if (/Sign in, then join\.$/.test(why)) {
          last = why;
          signInFirst(controls, why);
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
async function joinAgain(room2, steps) {
  if (!room2.session) return false;
  const mic = room2.micOn;
  const name = room2.roomName;
  const open = !!name && !room2.roomPrivate;
  steps.stopWatching();
  room2.leave();
  try {
    await room2.join(name, open ? { open } : {});
  } catch {
    steps.tell("You left the room, and joining it again didn't work. Join it again from here.");
    return false;
  }
  const heard = mic ? await steps.microphone().catch(() => false) : true;
  const seen = room2.session?.self.guest ? "The room sees a guest now." : `The room sees you as ${room2.session?.self.name} now.`;
  steps.tell(heard ? seen : `${seen} Your microphone is off now: the browser didn't allow it. Mic, beside Leave, turns it on.`);
  return true;
}
function carriedOver(arrived, kept2) {
  if (arrived?.joined) return { from: "there", mic: false, ...arrived.mic === true ? { offerMic: true } : {} };
  return kept2 && kept2 !== "left" ? { from: "refresh", mic: kept2 === "mic" } : null;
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
import * as THREE21 from "three";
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
var paintScreens = (f, look, o) => {
  const { eye, chest } = docentScreens2(look, { picture: o.picture, banner: o.banner }, Date.now());
  f.setFace(eye.shows === "emoji" ? emojiDots(eye.emoji) : eye.shows === "picture" ? pictureDots(o.picture, EYE_DOTS) : null);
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
var docentKey = (look) => JSON.stringify([look.color, look.accent, look.light, look.finish, look.accessory]);
var PREVIEW_SIZE = [240, 320];
var LOOK_DOCENT_EARLY_MS = 3e3;
var PREVIEW_LET_GO_MS = 4e3;
function createLookPreview() {
  let stage = null;
  let docent = null;
  let out = null;
  let drawn3 = 0;
  let lastAt = 0;
  let timer = null;
  const letGo = () => {
    timer = null;
    if (performance.now() - lastAt < PREVIEW_LET_GO_MS) return void (timer = setTimeout(letGo, PREVIEW_LET_GO_MS));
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
      const renderer = new THREE21.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(1);
      renderer.setSize(PREVIEW_SIZE[0], PREVIEW_SIZE[1], false);
      renderer.setClearColor(0, 0);
      const scene = new THREE21.Scene();
      scene.add(new THREE21.HemisphereLight(16777215, 2699837, 1.6));
      const key = new THREE21.DirectionalLight(16777215, 2.2);
      key.position.set(1.4, 2.6, 2.4);
      const rim = new THREE21.DirectionalLight(12572927, 1.2);
      rim.position.set(-2, 1.4, -2.4);
      const pivot = new THREE21.Group();
      scene.add(key, rim, pivot);
      const camera = new THREE21.PerspectiveCamera(30, PREVIEW_SIZE[0] / PREVIEW_SIZE[1], 0.05, 20);
      camera.position.set(0, 1.05, 3.6);
      camera.lookAt(0, 0.9, 0);
      return stage = { renderer, scene, camera, pivot };
    } catch {
      return null;
    }
  };
  return {
    turning(look, o = {}) {
      lastAt = performance.now();
      timer ??= setTimeout(letGo, PREVIEW_LET_GO_MS);
      const s = stageNow();
      if (!s) return null;
      let body;
      if (o.model) body = o.model;
      else {
        if (!docentFileNow()) return void docentFile(), null;
        const key = docentKey(look);
        if (docent?.key !== key) {
          docent?.figure.dispose();
          const figure = createDocent(look);
          figure.head.position.set(0, 1.6, 0);
          for (let i = 0; i < 3; i++) figure.step(1 / 60, 0);
          docent = { key, figure, hat: null };
        }
        docent.hat = putHatOn(docent.figure, docent.hat, o.hat);
        paintScreens(docent.figure, look, o);
        body = docent.figure.group;
      }
      s.pivot.clear();
      s.pivot.add(body);
      s.pivot.rotation.y = o.moving === false ? -0.5 : performance.now() / 1e3 * 0.6;
      s.renderer.render(s.scene, s.camera);
      s.pivot.remove(body);
      drawn3++;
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
    info: () => ({ drawn: drawn3, held: !!stage, hat: docent?.hat?.item ?? "" }),
    dispose() {
      lastAt = 0;
      if (timer) clearTimeout(timer);
      letGo();
    }
  };
}
var LOOK_BESIDE_GAP = 0.5;
var MENU_HALF = 0.5;
var BESIDE_LEAST = 1.2;
function createLookBeside(section, now, opts, wornHat) {
  const group = new THREE21.Group();
  group.name = "your-look-beside";
  group.visible = false;
  let docent = null;
  let model = null;
  let standing = false;
  let idle = 0;
  const head2 = new THREE21.Vector3();
  const at3 = new THREE21.Vector3();
  const toward = new THREE21.Vector3();
  const left = new THREE21.Vector3();
  const turn3 = new THREE21.Quaternion();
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
      con.group.getWorldPosition(at3);
      left.set(-1, 0, 0).applyQuaternion(con.group.getWorldQuaternion(turn3));
      left.y = 0;
      if (left.lengthSq() < 1e-6) left.set(-1, 0, 0);
      left.normalize();
      toward.set(at3.x - head2.x, 0, at3.z - head2.z);
      const far = toward.length();
      if (far < 1e-6) toward.set(-left.z, 0, left.x);
      toward.normalize();
      const reach = Math.max(far, BESIDE_LEAST);
      const x = head2.x + toward.x * reach + left.x * (MENU_HALF + LOOK_BESIDE_GAP);
      const z = head2.z + toward.z * reach + left.z * (MENU_HALF + LOOK_BESIDE_GAP);
      group.position.set(x, floor, z);
      group.rotation.set(0, Math.atan2(x - head2.x, z - head2.z), 0);
      const own = opts.model?.() ?? null;
      if (own) {
        if (model !== own) {
          dropModel();
          group.add(own);
          model = own;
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
        const look = now();
        const key = docentKey(look);
        if (docent?.key !== key) {
          if (docent) {
            group.remove(docent.figure.group);
            docent.figure.dispose();
          }
          docent = { key, figure: createDocent(look), hat: null };
          group.add(docent.figure.group);
        }
        const f = docent.figure;
        docent.hat = putHatOn(f, docent.hat, wornHat());
        const size = opts.size?.() ?? null;
        if (f.size !== size) f.setSize(size);
        f.head.position.set(0, size ? size.eye : DOCENT_STANDING_EYES, 0);
        f.head.rotation.set(0, 0, 0);
        paintScreens(f, look, opts.pictures?.() ?? {});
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
  const valueWords = (part, look) => {
    if (part === "color" || part === "accent") return colourName(SHELLS, look[part]);
    if (part === "light") return colourName(GLOWS, look.light);
    if (part === "finish") return FINISHES[look.finish];
    if (part === "accessory") return TOPS[look.accessory];
    const v = part === "eye" ? cleanEye(look.eye) || "picture" : cleanChest(look.chest) || "banner";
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
    const all = [...h.list, ...h.offered ?? []];
    if (tryingHat) return `${all.find((x) => x.item === tryingHat)?.title ?? "a hat"}, trying it on`;
    const worn = all.find((x) => x.item === h.wearing);
    return h.wearing ? `${worn?.title ?? "a hat"}${unseen(h, worn) ? ", only you see it" : ""}` : "None";
  };
  const wearHat = async (item) => {
    const h = opts.hats?.();
    if (!h) return;
    const forSale = [...h.list, ...h.offered ?? []].find((x) => x.item === item && x.price);
    if (forSale) {
      tryingHat = tryingHat === item ? "" : item;
      controls.say(tryingHat ? `Trying ${forSale.title} on: only you see it. Buy it to wear it, ${forSale.price}.` : `${forSale.title} is off your preview.`);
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
    const named = (x) => x.price ? `${x.title} \xB7 ${x.price}` : unseen(h, x) ? `${x.title} \xB7 only you see it` : x.title;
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
    const look = now();
    if (part === "color" || part === "accent" || part === "light") {
      const list = part === "light" ? GLOWS : SHELLS;
      const kept2 = (opts.look() ?? generatedLook3(""))[part];
      const theirs = list.some(([, h]) => h === kept2) ? [] : [["Your own", kept2]];
      return [...theirs, ...list].map(([name, hex2]) => ({ id: `your-look-${part}-${hex2.slice(1)}`, kind: "swatch", color: hex2, label: name, on: () => now()[part] === hex2, act: () => change({ [part]: hex2 }) }));
    }
    if (part === "finish") return LOOK_PARTS.finish.map((f) => ({ id: `your-look-finish-${f}`, icon: "look", label: FINISHES[f], on: () => now().finish === f, act: () => change({ finish: f }) }));
    if (part === "accessory") return LOOK_PARTS.accessory.map((a) => ({ id: `your-look-top-${a}`, icon: "you", label: TOPS[a], on: () => now().accessory === a, act: () => change({ accessory: a }) }));
    const words = part === "eye" ? ["picture", "mark"] : ["banner", "picture", "mark"];
    const field = part === "eye" ? "eye" : "chest";
    return [
      ...words.map((w) => ({ id: `your-look-${field}-${w}`, icon: "you", label: SCREEN_WORDS[w], on: () => now()[field] === w, act: () => change({ [field]: w }) })),
      ...EMOJI.map((e, i) => ({ id: `your-look-${field}-emoji-${i}`, icon: "chat", label: e, on: () => now()[field] === e, act: () => change({ [field]: e }) })),
      {
        id: `your-look-${field}-type`,
        kind: "field",
        icon: "chat",
        label: "Type an emoji",
        act: (typed) => {
          const one = (part === "eye" ? cleanEye : cleanChest)(String(typed ?? "").trim());
          if (!one || one === "picture" || one === "banner" || one === "mark") return void controls.say("Only one emoji goes there.");
          change({ [field]: one });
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
    const parts = PARTS.map(([part, name]) => ({ id: `your-look-part-${part}`, icon: part === "eye" || part === "chest" ? "you" : "look", label: () => `${name}: ${valueWords(part, now())}`, act: () => (choosing = part, refresh()) }));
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

// packages/sdk/src/floor-clear.ts
import * as THREE22 from "three";
var RUN2 = 128;
var runsOf = /* @__PURE__ */ new WeakMap();
var runsFor = (g) => {
  const known = runsOf.get(g);
  const position = g.attributes.position;
  const triangles = (g.index ? g.index.count : position.count) / 3;
  if (known && known.triangles === triangles) return known;
  const runs = Math.ceil(triangles / RUN2);
  const boxes = new Float32Array(runs * 6);
  for (let r = 0; r < runs; r++) {
    let x0 = Infinity, y0 = Infinity, z0 = Infinity, x1 = -Infinity, y1 = -Infinity, z1 = -Infinity;
    for (let t = r * RUN2; t < Math.min(triangles, (r + 1) * RUN2); t++)
      for (let k = 0; k < 3; k++) {
        const v = g.index ? g.index.getX(t * 3 + k) : t * 3 + k;
        const x = position.getX(v), y = position.getY(v), z = position.getZ(v);
        if (x < x0) x0 = x;
        if (y < y0) y0 = y;
        if (z < z0) z0 = z;
        if (x > x1) x1 = x;
        if (y > y1) y1 = y;
        if (z > z1) z1 = z;
      }
    boxes.set([x0, y0, z0, x1, y1, z1], r * 6);
  }
  const made2 = { boxes, triangles };
  runsOf.set(g, made2);
  return made2;
};
var localRay = new THREE22.Ray();
var inverse = new THREE22.Matrix4();
var runBox = new THREE22.Box3();
var va = new THREE22.Vector3();
var vb = new THREE22.Vector3();
var vc = new THREE22.Vector3();
var hitAt = new THREE22.Vector3();
var crossedNearer = (mesh, ray, reach, raycaster) => {
  const g = mesh.geometry;
  const material = mesh.material;
  if (Array.isArray(material) || g.groups.length > 1 || g.morphAttributes.position || g.drawRange.count !== Infinity || g.drawRange.start !== 0) {
    hits.length = 0;
    mesh.raycast(raycaster, hits);
    return hits.some((h) => h.distance < reach);
  }
  const { boxes, triangles } = runsFor(g);
  inverse.copy(mesh.matrixWorld).invert();
  localRay.copy(ray).applyMatrix4(inverse);
  const position = g.attributes.position;
  const side = material.side;
  for (let r = 0; r * RUN2 < triangles; r++) {
    runBox.min.fromArray(boxes, r * 6);
    runBox.max.fromArray(boxes, r * 6 + 3);
    if (!localRay.intersectsBox(runBox)) continue;
    for (let t = r * RUN2; t < Math.min(triangles, (r + 1) * RUN2); t++) {
      const a = g.index ? g.index.getX(t * 3) : t * 3;
      const b = g.index ? g.index.getX(t * 3 + 1) : t * 3 + 1;
      const c = g.index ? g.index.getX(t * 3 + 2) : t * 3 + 2;
      va.fromBufferAttribute(position, a);
      vb.fromBufferAttribute(position, b);
      vc.fromBufferAttribute(position, c);
      const hit = side === THREE22.BackSide ? localRay.intersectTriangle(vc, vb, va, true, hitAt) : localRay.intersectTriangle(va, vb, vc, side === THREE22.FrontSide, hitAt);
      if (!hit) continue;
      hitAt.applyMatrix4(mesh.matrixWorld);
      const d = ray.origin.distanceTo(hitAt);
      if (d >= raycaster.near && d < reach) return true;
    }
  }
  return false;
};
var boxOf = new THREE22.Box3();
var at = new THREE22.Vector3();
var bonesAt = /* @__PURE__ */ new Map();
var hits = [];
function floorIsClear(raycaster, floorPoint, roots, o = {}) {
  const ray = raycaster.ray;
  const reach = ray.origin.distanceTo(floorPoint) - (o.short ?? 0.05);
  if (reach <= 0) return true;
  const large = o.large ?? 6;
  const flesh = o.flesh ?? 0.15;
  const far = raycaster.far;
  raycaster.far = reach;
  bonesAt.clear();
  let clear = true;
  const tryOne = (mesh) => {
    const skinned = mesh.isSkinnedMesh ? mesh : null;
    if (skinned?.skeleton) {
      let box = bonesAt.get(skinned.skeleton);
      if (!box) {
        box = new THREE22.Box3();
        for (const bone of skinned.skeleton.bones) box.expandByPoint(at.setFromMatrixPosition(bone.matrixWorld));
        box.expandByScalar(flesh);
        bonesAt.set(skinned.skeleton, box);
      }
      if (box.containsPoint(ray.origin)) {
        hits.length = 0;
        skinned.raycast(raycaster, hits);
        return !hits.some((h) => h.distance < reach);
      }
      return !(ray.intersectBox(box, at) && ray.origin.distanceTo(at) < reach);
    }
    const g = mesh.geometry;
    if (!g) return true;
    if (!g.boundingBox) g.computeBoundingBox();
    if (mesh.isInstancedMesh) {
      const copies = mesh;
      const m = new THREE22.Matrix4();
      for (let i = 0; i < copies.count; i++) {
        copies.getMatrixAt(i, m);
        boxOf.copy(g.boundingBox).applyMatrix4(m.premultiply(mesh.matrixWorld));
        if (!blocksBy(boxOf, mesh)) continue;
        return false;
      }
      return true;
    }
    boxOf.copy(g.boundingBox).applyMatrix4(mesh.matrixWorld);
    return !blocksBy(boxOf, mesh);
  };
  const blocksBy = (box, mesh) => {
    const round2 = box.containsPoint(ray.origin);
    if (!round2) {
      if (!ray.intersectBox(box, at) || ray.origin.distanceTo(at) >= reach) return false;
      const size = box.getSize(at);
      if (Math.max(size.x, size.y, size.z) < large) return true;
    }
    if (mesh.isInstancedMesh) {
      hits.length = 0;
      mesh.raycast(raycaster, hits);
      return hits.some((h) => h.distance < reach);
    }
    return crossedNearer(mesh, ray, reach, raycaster);
  };
  const walk = (obj) => {
    if (!clear || !obj.visible || obj.userData.nswpFar || o.skip?.(obj)) return;
    const mesh = obj;
    if (mesh.isMesh && !(mesh.material && mesh.material.transparent) && !tryOne(mesh)) {
      clear = false;
      return;
    }
    for (const c of obj.children) walk(c);
  };
  try {
    for (const r of roots) walk(r);
  } finally {
    raycaster.far = far;
    bonesAt.clear();
    hits.length = 0;
  }
  return clear;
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
    let held = false;
    button.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      button.classList.add("down");
      held = true;
      down();
    });
    for (const end of ["pointerup", "pointercancel", "pointerleave"])
      button.addEventListener(end, () => {
        button.classList.remove("down");
        if (held) up?.();
        held = false;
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
    const { fire: F, small: S3, gap: G, edge: E, foot: B } = PAD_SIZES;
    const at3 = (b, right, bottom) => {
      b.style.right = `calc(max(${E}px, env(safe-area-inset-right)) + ${right}px)`;
      b.style.bottom = `calc(max(${B}px, env(safe-area-inset-bottom), ${barFoot + 8}px) + ${bottom}px)`;
    };
    const inset = (F - S3) / 2;
    stickEl.style.bottom = `calc(max(${B}px, env(safe-area-inset-bottom), ${barFoot + 8}px) + 8px)`;
    if (upright) {
      at3(crouch, inset, 0);
      at3(fire, 0, S3 + G);
      at3(reload, inset, S3 + G + F + G);
    } else {
      at3(crouch, inset, 0);
      at3(reload, inset, S3 + G);
      at3(fire, 0, 2 * (S3 + G));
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
      const box = (part, el) => {
        const r = el.getBoundingClientRect();
        return { part, label: el.textContent ?? "", x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
      };
      return {
        up: true,
        upright: innerHeight >= innerWidth,
        parts: [box("stick", stickEl), ...[["fire", fire], ["reload", reload], ["crouch", crouch]].filter(([, b]) => !b.hidden).map(([p, b]) => box(p, b))]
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
import * as THREE24 from "three";
import { checkPreviewBytes, doorGlowOf, findable, hasEventShape, LED_THROUGH, PREVIEW_LIMITS } from "@nswp/core";

// packages/sdk/src/glow-walls.ts
import * as THREE23 from "three";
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
  const asked2 = typeof run2.length === "function" ? run2.length() : run2.length;
  return Math.max(GLOW_RUN_SHORTEST, finite(asked2) ? asked2 : 0);
};
function createGlowWalls(o) {
  const group = new THREE23.Group();
  group.name = "glow-walls";
  const height = finite(o.height) && o.height > 0 ? o.height : GLOW_WALL_HEIGHT;
  const density = finite(o.density) ? Math.min(1, Math.max(0, o.density)) : GLOW_WALL_DENSITY;
  const color = new THREE23.Color(o.color ?? GLOW_WALL_COLOR);
  const motion = o.motion ?? (() => true);
  const time = { value: 0 };
  const fade = new THREE23.Vector2(...o.fade ?? GLOW_WALL_FADE);
  const lit = { value: 1 - density };
  const made2 = [];
  const geos = [];
  const drawnMaterial = new THREE23.ShaderMaterial({
    uniforms: { uColor: { value: color }, uTime: time, uHeight: { value: height }, uLit: lit, uFade: { value: fade } },
    vertexShader: wallVertex,
    fragmentShader: wallFragment,
    transparent: true,
    depthWrite: false,
    blending: THREE23.AdditiveBlending,
    side: THREE23.DoubleSide
  });
  made2.push(drawnMaterial);
  const drawn3 = new THREE23.Mesh(new THREE23.BufferGeometry(), drawnMaterial);
  geos.push(drawn3.geometry);
  drawn3.name = "glow-walls-drawn";
  drawn3.raycast = NOWHERE;
  drawn3.renderOrder = -1;
  const placed = [];
  let walls = 0;
  const wall = (parent, x0, z0, x1, z1) => {
    const length = hypot7(x1 - x0, z1 - z0);
    const at3 = new THREE23.Object3D();
    at3.position.set(x0, 0, z0);
    at3.rotation.y = Math.atan2(-(z1 - z0), x1 - x0);
    at3.scale.x = Math.max(1e-3, length);
    at3.name = "glow-wall";
    parent.add(at3);
    placed.push(at3);
    walls++;
    return at3;
  };
  const corner = new THREE23.Vector3();
  const into = new THREE23.Matrix4();
  let pos = null;
  let along = null;
  const shape = () => {
    const g = drawn3.geometry;
    if (!pos || !along) {
      pos = new THREE23.BufferAttribute(new Float32Array(placed.length * 12), 3);
      along = new THREE23.BufferAttribute(new Float32Array(placed.length * 8), 2);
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
    const frame2 = new THREE23.Group();
    frame2.position.set(run2.at[0], 0, run2.at[1]);
    frame2.rotation.y = THREE23.MathUtils.degToRad(finite(run2.turn) ? run2.turn : 0);
    group.add(frame2);
    const L = lengthOf(run2);
    const sides = [wall(frame2, -run2.half, 0, -run2.half, -L), wall(frame2, run2.half, -L, run2.half, 0)];
    const end = run2.closed ? wall(frame2, -run2.half, -L, run2.half, -L) : void 0;
    runs.push({ run: run2, sides, ...end ? { end } : {}, length: L });
    const along2 = finite(run2.motesAlong) && run2.motesAlong > 0 ? run2.motesAlong : L;
    const a = frame2.rotation.y;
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
  if (walls) group.add(drawn3);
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
    const geo = new THREE23.BufferGeometry();
    geo.setAttribute("position", new THREE23.BufferAttribute(pos2, 3));
    geo.setAttribute("aSeed", new THREE23.BufferAttribute(seed, 1));
    geos.push(geo);
    const moteColor = o.moteColor !== void 0 ? new THREE23.Color(o.moteColor) : color.clone().lerp(new THREE23.Color(16777215), 0.45);
    const mat = new THREE23.ShaderMaterial({ uniforms: { uTime: time, uHeight: { value: height }, uColor: { value: moteColor } }, vertexShader: moteVertex, fragmentShader: moteFragment, transparent: true, depthWrite: false, blending: THREE23.AdditiveBlending });
    made2.push(mat);
    const points = new THREE23.Points(geo, mat);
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
    for (const [key, v] of kept2) {
      if (idle <= o.keptMost) break;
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
    const on = { promise: null, wanted: 1, stop, answered: false };
    const promise = (async () => {
      try {
        const res = await fetchFn(picture.url, { credentials: "omit", referrerPolicy: "no-referrer", redirect: "error", signal: stop.signal });
        if (!res.ok) return null;
        on.answered = true;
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
    on.promise = promise;
    coming.set(sha, on);
    return promise;
  };
  const release = (sha) => {
    const c = coming.get(sha.toLowerCase());
    if (!c) return;
    c.wanted--;
    if (c.wanted <= 0 && !c.answered) c.stop.abort();
  };
  return { kept: kept2, coming, take, give, fetchOne, release };
}
var full = pictureStore({ keptMost: HALL_PICTURES_KEPT, size: HALL_PICTURE_SIZE, type: "pano" });
var softs = pictureStore({ keptMost: HALL_SOFTS_KEPT, size: HALL_SOFT_SIZE, type: "pano-soft" });
function hallPicturesInfo() {
  return { kept: full.kept.size, idle: [...full.kept.values()].filter((k) => k.users === 0).length, coming: full.coming.size + softs.coming.size, softKept: softs.kept.size };
}
var clean = (text, most) => typeof text === "string" ? [...text.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s+/g, " ").trim()].slice(0, most).join("") : "";
var rowZ = (row) => -(FIRST + row * DOOR_SPACING);
function createDoorHall(o) {
  const group = new THREE24.Group();
  group.name = "door-hall";
  const color = new THREE24.Color(o.color ?? 5032432);
  const textColor = o.textColor ?? "#f2f3f6";
  const frame2 = o.look === "neon" ? "wire" : "alloy";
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
  const asked2 = /* @__PURE__ */ new Set();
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
  const leaving2 = [];
  let run2 = 0;
  let answered = false;
  const moving = () => o.motion?.() ?? true;
  const keptGates = /* @__PURE__ */ new Map();
  const watchers = /* @__PURE__ */ new Set();
  const pageWatchers = /* @__PURE__ */ new Set();
  const changed = () => {
    for (const fn of [...watchers]) fn();
  };
  const beyond = new THREE24.Group();
  beyond.name = "hall-beyond";
  group.add(beyond);
  let beyondShows = null;
  let beyondWords = null;
  const end = { at: FIRST - DOOR_SPACING / 2, to: FIRST - DOOR_SPACING / 2, from: FIRST - DOOR_SPACING / 2, since: 0, s: 0 };
  const dim = new THREE24.MeshBasicMaterial({ color: color.clone().multiplyScalar(0.22), toneMapped: false });
  const lit = new THREE24.MeshBasicMaterial({ color, toneMapped: false });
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
  const wordsFor = (shows) => {
    if (shows === "retrying") return HALL_WORDS.retrying;
    if (shows === "coming") return HALL_WORDS.coming;
    const own = o.endWords ? o.endWords(doors2.length) : void 0;
    return own === void 0 ? HALL_WORDS.end : own === null ? null : clean(own, 40) || null;
  };
  const drawBeyond = (shows) => {
    const words = wordsFor(shows);
    if (shows === beyondShows && words === beyondWords) return;
    clearBeyond();
    beyondShows = shows;
    beyondWords = words;
    if (shows === "end") {
      const arch = new THREE24.Mesh(wireFrameGeometry(), lit);
      beyond.add(arch);
    } else {
      for (let r = 0; r < PLACEHOLDER_ROWS; r++)
        for (const side of [-1, 1]) {
          const arch = new THREE24.Mesh(wireFrameGeometry(), dim);
          arch.position.set(side * SIDE, 0, -DOOR_SPACING / 2 - r * DOOR_SPACING);
          arch.rotation.y = -side * Math.PI / 2;
          beyond.add(arch);
        }
    }
    if (words) {
      const sign = textSprite(words, textColor, 2.6);
      sign.userData.words = words;
      sign.position.set(0, PORTAL_HEIGHT + 0.4, shows === "end" ? 0 : -DOOR_SPACING / 2);
      beyond.add(sign);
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
    const at3 = cursor;
    const mine = run2;
    void Promise.resolve().then(() => o.feed(at3)).then(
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
    const held = !!door.picture && !door.pictureNow && !asked2.has(index);
    return [door.label, door.why, held ? HALL_WORDS.see : ""].filter(Boolean).join("\n");
  };
  const stand = (index) => {
    const door = doors2[index];
    const was = keptGates.get(index);
    keptGates.delete(index);
    const gate = was ?? createPortalGate(door.destination, { label: label(index), color, textColor, frame: frame2 });
    gate.aimed = 0;
    const side = index % 2 === 0 ? -1 : 1;
    gate.group.position.set(side * SIDE, 0, rowZ(Math.floor(index / 2)));
    gate.group.rotation.y = -side * Math.PI / 2;
    group.add(gate.group);
    standing.set(index, gate);
    doorAt.set(gate, index);
    windows.set(index, gate.showThrough(null, { motion: () => moving() && !stillWater.has(index), field: color, keepPicture: true }));
    if (fresh.has(index) && moving()) {
      const at3 = Math.max(t, nextArrival);
      nextArrival = at3 + HALL_ARRIVING.gapS;
      arriving.set(index, at3);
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
  const local3 = new THREE24.Vector3();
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
      const k = moving() ? THREE24.MathUtils.clamp((t - since) / HALL_ARRIVING.settleS, 0, 1) : 1;
      pose(gate, k);
      if (k >= 1) {
        arriving.delete(index);
        settledNow = true;
      }
    }
    for (let i = leaving2.length - 1; i >= 0; i--) {
      const l = leaving2[i];
      const k = moving() ? THREE24.MathUtils.clamp(1 - (t - l.at) / HALL_ARRIVING.settleS, 0, 1) : 0;
      pose(l.gate, k);
      if (k <= 0) {
        leaving2.splice(i, 1);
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
    const where = new THREE24.Vector3();
    const byNear = [...standing.entries()].map(([index, gate]) => ({ index, far: gate.group.getWorldPosition(where).distanceTo(head2), asked: asked2.has(index) })).sort((a, b) => a.asked === b.asked ? a.far - b.far : a.asked ? -1 : 1);
    const moves = o.waterMost ?? HALL_WATER_MOST[device()];
    stillWater.clear();
    byNear.forEach((n, rank) => rank >= moves && stillWater.add(n.index));
    const mayLoad = (index) => doors2[index].pictureNow || asked2.has(index);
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
    const fullOk = (index) => !!doors2[index].picture && mayLoad(index) && (o.sharpen === "near" || !doors2[index].soft || asked2.has(index));
    const wanted2 = byNear.filter((n) => fullOk(n.index));
    const edge = wanted2.length ? wanted2[Math.min(most, wanted2.length) - 1].far : 0;
    const keep = /* @__PURE__ */ new Set();
    for (const n of wanted2) if (keep.size < most && pictures.get(n.index)?.sha && (n.asked || n.far <= edge + HALL_PICTURE_HOLD_M)) keep.add(n.index);
    for (const n of wanted2) if (keep.size < most && !keep.has(n.index)) keep.add(n.index);
    const near = wanted2.filter((n) => keep.has(n.index));
    for (const index of [...pictures.keys()]) if (!keep.has(index)) dropPicture(index, PORTAL_PICTURE_FADE_S);
    let fullComing = [...pictures.values()].filter((p) => p.loading).length;
    if (softsWaiting === 0)
      for (const n of near) {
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
  return {
    group,
    canStand(x, z) {
      if (disposed) return false;
      group.updateWorldMatrix(true, false);
      const p = group.worldToLocal(new THREE24.Vector3(x, 0, z));
      return Math.abs(p.x) < FLOOR_HALF && p.z <= FIRST && p.z >= Math.min(floorEnd, floorTo());
    },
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
      if (index === void 0 || asked2.has(index) || !doors2[index]?.picture) return;
      asked2.add(index);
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
        const k = was === void 0 ? 1 : THREE24.MathUtils.clamp((t - was) / HALL_ARRIVING.settleS, 0, 1);
        if (moving() && k > 0) leaving2.push({ gate, window: window2, at: t - (1 - k) * HALL_ARRIVING.settleS });
        else {
          dropWindow(window2);
          gate.dispose();
        }
      }
      for (const gate of keptGates.values()) gate.dispose();
      keptGates.clear();
      doorAt.clear();
      for (const l of leaving2) doorAt.delete(l.gate);
      doors2.length = 0;
      asked2.clear();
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
      settled: answered && arriving.size === 0 && leaving2.length === 0 && end.at === end.to && !asking,
      time: Math.round(t * 1e3) / 1e3
    }),
    dispose() {
      if (disposed) return;
      disposed = true;
      for (const index of [...standing.keys()]) takeAway(index, false);
      changed();
      putAway();
      for (const l of leaving2.splice(0)) {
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
import { decodeNaddr as decodeNaddr2, LIMITS, parseListEvent, parseManifest as parseManifest2, parseWorldEvent, shortNpub as shortNpub7, verifyEvent as verifyEvent7, verifyOrigin, wellKnownUrl, worldOffers, WORLD_KIND as WORLD_KIND2 } from "@nswp/core";

// packages/sdk/src/door-ratings.ts
import { DEFAULT_RELAYS as DEFAULT_RELAYS8, queryRelays as queryRelays6, RATING_KIND, tallyMark, tallyRatings, worldCoordinate } from "@nswp/core";
var FRESH_MS4 = 5 * 6e4;
function createDoorRatings(opts) {
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays6;
  const doors2 = new Map(opts.doors.map((d) => [worldCoordinate(d.world), d.url]).filter(([world]) => world));
  const watchers = /* @__PURE__ */ new Set();
  let events = [];
  let asked2 = 0;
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
          asked2 = 0;
          for (const fn of watchers) fn();
        }
        return;
      }
      if (!fresh && askedFor === me && now() - asked2 < FRESH_MS4) return;
      asked2 = now();
      askedFor = me;
      const got = await askWell({ kinds: [RATING_KIND], "#a": [...doors2.keys()], limit: 500 }, { own: [], usual: opts.relays ?? DEFAULT_RELAYS8, query, timeoutMs: 4e3, now }).catch(() => null);
      if (opts.me() !== me) return;
      const byId = new Map((got?.events ?? []).filter((e) => e.kind === RATING_KIND).map((e) => [e.id, e]));
      events = [...byId.values()];
      for (const fn of watchers) fn();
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
      return a.kind === WORLD_KIND2 ? `${WORLD_KIND2}:${a.pubkey}:${a.identifier}` : null;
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
  if (door.announcement && verifyEvent7(door.announcement)) {
    const read = parseWorldEvent(door.announcement);
    const named = placeOf(door);
    if (read.ok && (door.destination.url && sameUrl(door.destination.url, read.value.url) || named && named === read.value.coordinate)) world = read.value;
  }
  const coordinate = world?.coordinate ?? placeOf(door);
  let listedBy = null;
  if (coordinate && door.listedBy && verifyEvent7(door.listedBy)) {
    const list = parseListEvent(door.listedBy, { requireSigned: true });
    if (list.ok && list.value.worlds.includes(coordinate)) listedBy = shortNpub7(door.listedBy.pubkey);
  }
  const offers = world ? worldOffers({ modes: world.modes, capabilities: world.capabilities, ...world.items ? { items: world.items } : {}, ...world.access?.length ? { access: world.access } : {} }) : null;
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
  const followed2 = /* @__PURE__ */ new Set();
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
    for (const gate of [...followed2]) {
      if (standing.has(gate)) continue;
      followed2.delete(gate);
      page.drop(gate);
    }
    for (const gate of standing) {
      if (followed2.has(gate)) continue;
      followed2.add(gate);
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
      for (const gate of followed2) if (known.some((d) => d.door === doorOf(gate))) dress(gate);
    });
    void ratings.load();
  };
  const asked2 = /* @__PURE__ */ new WeakSet();
  const checking = /* @__PURE__ */ new WeakSet();
  const answers = /* @__PURE__ */ new WeakMap();
  const vouchedOf = (door) => {
    const c = checkOf(door);
    const answer = answers.get(door) ?? (c.world ? keptAnswer(c.world) : null);
    if (answer === true) return "verified";
    if (c.listedBy) return "listed";
    return answer === false ? "not-verified" : "unchecked";
  };
  const gateById = (id) => [...followed2].find((g) => ids.get(g) === id) ?? null;
  const menu = addDoorControls(page.controls, {
    section: "hall-doors",
    label: page.section ?? HALL_SECTION,
    doors: () => [...followed2].flatMap((gate) => {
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
      if (door.picture && !door.pictureNow && !asked2.has(door))
        out.push({ id: `hall-see-${d.id}`, icon: "turn", label: HALL_WORDS.see, act: () => (asked2.add(door), hall.seeWhereItLeads(gate), menu.refresh()) });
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
      const at3 = wellKnownUrl(world.url);
      if (!mayFetchUnasked(at3)) throw new Error("not a public site");
      const res = await fetchFn(at3, { credentials: "omit", referrerPolicy: "no-referrer", redirect: "error" });
      if (res.ok) {
        const text = await res.text();
        const bytes = new TextEncoder().encode(text).length;
        if (bytes <= LIMITS.manifestBytes) {
          const manifest = parseManifest2(JSON.parse(text), { byteLength: bytes });
          verified = manifest.ok && verifyOrigin(world, manifest.value, at3).verified;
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
      for (const gate of [...followed2]) page.drop(gate);
      followed2.clear();
      menu.refresh();
    }
  };
}

// packages/sdk/src/input.ts
import * as THREE25 from "three";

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
var KEY3 = "nswp:comfort";
function loadComfort() {
  try {
    return { ...DEFAULT_COMFORT, ...cleanComfort(JSON.parse(globalThis.localStorage?.getItem(KEY3) ?? "{}")) };
  } catch {
    return { ...DEFAULT_COMFORT };
  }
}
function hasComfort() {
  try {
    return globalThis.localStorage?.getItem(KEY3) !== null && globalThis.localStorage?.getItem(KEY3) !== void 0;
  } catch {
    return false;
  }
}
function saveComfort(comfort) {
  try {
    globalThis.localStorage?.setItem(KEY3, JSON.stringify(cleanComfort(comfort)));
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
  frame(dt, pads, comfort, holding2 = -1) {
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
      if (p.index === holding2) intent.second.push(p.index);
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
    let goesBy;
    const answer = (intense, said = true) => {
      if (!telling) return;
      telling = false;
      clearTimeout(goesBy);
      setComfort(intense ? INTENSE_COMFORT : CASUAL_COMFORT, true);
      if (!intense) controls.say("Casual: point at the floor to step there, and turn a notch at a time. You can change it in Moving.");
      else if (said) controls.say("Moving smoothly. You can change it in Moving.");
      controls.signal("hide:how-you-move");
    };
    controls.addSection({ id: "how-you-move", label: "How you move", icon: "motion", note: () => telling ? MOVE_NOTE.says : "" });
    controls.add(
      { id: "how-casual", section: "how-you-move", icon: "step", hidden: () => !telling, label: MOVE_NOTE.steps, act: () => answer(false) },
      { id: "how-intense", section: "how-you-move", icon: "motion", hidden: () => !telling, label: MOVE_NOTE.smooth, act: () => answer(true) }
    );
    let toldAt = 0;
    const stopTelling = controls.onSignal((name) => {
      if (name === "menuClose" && telling && o.presenting() && performance.now() - toldAt > 1500) answer(true, false);
    });
    const tell = () => {
      if (answered || telling || !mayAskHowTheyMove()) return;
      telling = true;
      toldAt = performance.now();
      controls.signal("show:how-you-move");
      goesBy = setTimeout(() => answer(true, false), MOVE_NOTE.stays * 1e3);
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
function isBlocking(eyes, facing2, middle, length) {
  const fl = hypot9(facing2[0], facing2[2]);
  const ll = hypot35(length[0], length[1], length[2]);
  if (fl < 1e-6 || ll < 1e-6) return false;
  const ahead = [facing2[0] / fl, 0, facing2[2] / fl];
  const across = [-ahead[2], 0, ahead[0]];
  const d = [middle[0] - eyes[0], middle[1] - eyes[1], middle[2] - eyes[2]];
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
var WORLD_PART_STOPPED = "Part of this world stopped working. The menu and the way out still work.";
var FRAME_GUARD_SAYS = 20;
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
  b.tone = new THREE25.Color(1712684);
  b.light = accent.clone();
  const lean = new THREE25.Matrix4().makeRotationX(THREE25.MathUtils.degToRad(-52)).setPosition(0, -0.012, 0.022);
  b.place(lean);
  b.lathe([[5e-4, -0.07], [0.014, -0.068], [0.018, -0.02], [0.017, 0.03], [0.012, 0.046], [5e-4, 0.048]], [0, 0, 0], 6, (row) => row === 1 ? { glow: 0.5 } : { shade: 0.9 + row % 2 * 0.2 });
  b.place(new THREE25.Matrix4());
  b.box([0.03, 0.022, 0.07], [0, 4e-3, -0.045], { bevel: 6e-3, shade: 1.05 });
  b.box([0.018, 0.012, 4e-3], [0, 4e-3, -0.082], { glow: 1 });
  b.place(new THREE25.Matrix4().makeRotationX(THREE25.MathUtils.degToRad(64)).setPosition(0, 0.012, -0.04));
  b.lathe([[0.046, -4e-3], [0.052, 0], [0.046, 4e-3], [0.041, 0]], [0, 0, 0], 12, (row) => row === 1 ? { glow: 0.7 } : { shade: 0.85 });
  const metal = createAlloy(accent, { gloss: 0.6 });
  const group = new THREE25.Group();
  group.add(b.build(metal));
  const light = () => new THREE25.MeshBasicMaterial({ color: accent.clone().multiplyScalar(0.2) });
  const trigger = new THREE25.Mesh(new THREE25.BoxGeometry(0.012, 0.02, 0.014), light());
  trigger.position.set(0, -0.016, -0.036);
  const squeeze = new THREE25.Mesh(new THREE25.BoxGeometry(8e-3, 0.03, 0.012), light());
  squeeze.position.set(0, -0.034, 0.018);
  squeeze.rotation.x = THREE25.MathUtils.degToRad(-52);
  group.add(trigger, squeeze);
  unpointable(group);
  drawnLast(group);
  return { group, metal, trigger, squeeze };
}
var VIGNETTE_VERT = `varying float vFar; void main(){ vFar = length(position.xy); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
var VIGNETTE_FRAG = `uniform float uAmount; varying float vFar; void main(){ gl_FragColor = vec4(0.0, 0.0, 0.0, smoothstep(0.24, 0.42, vFar) * uAmount); }`;
function createXrInput(opts) {
  const { renderer, rig, camera } = opts;
  const accent = new THREE25.Color(opts.accent ?? 16758364);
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
      const side = source?.handedness;
      if (opts.handsAt && opts.models !== false && source?.gamepad && !source.hand && (side === "left" || side === "right") && wantsHeldHands(source.profiles))
        void heldHand(opts.handsAt, side, (root) => {
          unpointable(root);
          drawnLast(root);
        }).then((held2) => {
          if (!held2 || slot.source !== source) return;
          held2.group.parent?.remove(held2.group);
          grip.add(held2.group);
          slot.held = held2;
        });
    }));
    listen(ray, "disconnected", (() => {
      slot.source = null;
      if (slot.held) slot.held.group.parent?.remove(slot.held.group);
      slot.held = null;
      release(i);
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
  const jointShape = new THREE25.OctahedronGeometry(1, 1);
  const jointDark = new THREE25.MeshBasicMaterial({ color: 2568767 });
  const jointLit = new THREE25.MeshBasicMaterial({ color: accent });
  const dressHand = (hand) => {
    for (const joint of hand.children) {
      if (joint.userData.nswpJoint) continue;
      joint.userData.nswpJoint = true;
      const name = String(joint.jointName ?? "");
      const tip = name.endsWith("-tip");
      const mesh = new THREE25.Mesh(jointShape, tip ? jointLit : jointDark);
      const radius = joint.jointRadius;
      mesh.scale.setScalar(Math.min(0.02, Math.max(5e-3, (radius ?? 8e-3) * (tip ? 0.9 : 0.75))));
      unpointable(mesh);
      drawnLast(mesh);
      joint.add(mesh);
    }
  };
  const vignette = new THREE25.Mesh(
    new THREE25.RingGeometry(0.12, 3, 48, 4),
    new THREE25.ShaderMaterial({ uniforms: { uAmount: { value: 0 } }, vertexShader: VIGNETTE_VERT, fragmentShader: VIGNETTE_FRAG, transparent: true, depthTest: false, depthWrite: false })
  );
  vignette.position.z = -0.4;
  vignette.renderOrder = 999;
  vignette.frustumCulled = false;
  vignette.visible = false;
  unpointable(vignette);
  camera.add(vignette);
  let narrow = 0;
  const sheet = new THREE25.Mesh(
    new THREE25.PlaneGeometry(4, 4),
    new THREE25.MeshBasicMaterial({ color: 0, transparent: true, opacity: 0, depthTest: false, depthWrite: false })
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
  const pulse = (slot, strength = 0.4, ms = 25) => {
    const pad = slots[slot]?.source?.gamepad;
    if (!pad) return;
    try {
      const actuator = pad.hapticActuators?.[0];
      if (actuator?.pulse) void actuator.pulse(Math.min(1, Math.max(0, strength)), ms);
      else if (pad.vibrationActuator?.playEffect) void pad.vibrationActuator.playEffect("dual-rumble", { duration: ms, strongMagnitude: strength, weakMagnitude: strength });
      else return;
      pulses++;
    } catch {
    }
  };
  const headAt = new THREE25.Vector3();
  const ahead = new THREE25.Vector3();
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
  const held = /* @__PURE__ */ new Map();
  const returning = [];
  let handClock = 0;
  const handSamples = /* @__PURE__ */ new Map();
  let lastThrow = null;
  const flying = [];
  const spun = new THREE25.Quaternion();
  const spinAxis = new THREE25.Vector3();
  const swingWas = /* @__PURE__ */ new Map();
  const struckAt = /* @__PURE__ */ new WeakMap();
  let lastStrike = null;
  const blockingNow = /* @__PURE__ */ new Set();
  const swingRay = new THREE25.Raycaster();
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
  const within = (o, inside) => {
    for (let n = o; n; n = n.parent) if (n === inside) return true;
    return false;
  };
  const lengthOf2 = (object) => {
    const mesh = object;
    const size = new THREE25.Vector3(1, 0, 0);
    if (mesh.isMesh && mesh.geometry) {
      mesh.geometry.boundingBox ?? mesh.geometry.computeBoundingBox();
      mesh.geometry.boundingBox?.getSize(size);
    }
    const axis = size.x >= size.y && size.x >= size.z ? new THREE25.Vector3(1, 0, 0) : size.y >= size.z ? new THREE25.Vector3(0, 1, 0) : new THREE25.Vector3(0, 0, 1);
    return axis.applyQuaternion(object.getWorldQuaternion(new THREE25.Quaternion()));
  };
  const box = new THREE25.Box3();
  const ball = new THREE25.Sphere();
  const handAt = new THREE25.Vector3();
  const raycaster = new THREE25.Raycaster();
  const turnOnly = new THREE25.Matrix4();
  const HOLD_AT = new THREE25.Vector3(0, 0, -0.06);
  const FAR_REACH = 6;
  const isHeld = (object) => [...held.values()].some((h) => h.thing.object === object);
  const grab = (slot, by) => {
    const s = slots[slot];
    if (held.has(slot) || !s.source) return false;
    (s.grip.visible ? s.grip : s.ray).getWorldPosition(handAt);
    let best = null;
    let bestFar = Infinity;
    for (const thing of things.values()) {
      if (isHeld(thing.object) || !thing.object.visible) continue;
      box.setFromObject(thing.object).getBoundingSphere(ball);
      const far = ball.center.distanceTo(handAt) - ball.radius;
      if (far <= thing.reach && far < bestFar) [best, bestFar] = [thing, far];
    }
    let pulled = false;
    if (!best && by === "squeeze") {
      turnOnly.identity().extractRotation(s.ray.matrixWorld);
      raycaster.ray.origin.setFromMatrixPosition(s.ray.matrixWorld);
      raycaster.ray.direction.set(0, 0, -1).applyMatrix4(turnOnly);
      let closest = Infinity;
      for (const thing of things.values()) {
        if (!thing.far || !thing.object.visible || isHeld(thing.object)) continue;
        box.setFromObject(thing.object).getBoundingSphere(ball);
        const along = ball.center.clone().sub(raycaster.ray.origin).dot(raycaster.ray.direction);
        if (along <= 0 || along > FAR_REACH) continue;
        const off = raycaster.ray.distanceToPoint(ball.center);
        if (off > ball.radius + 0.04 + along * 0.02) continue;
        if (off / along < closest) [best, closest] = [thing, off / along];
      }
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
    hand.attach(object);
    held.set(slot, { thing: best, by, home, ...pulled ? { pull: { from: object.position.clone(), t: 0 } } : {} });
    pulse(slot, 0.6, 35);
    best.onGrab?.(slot);
    return true;
  };
  function release(slot) {
    const h = held.get(slot);
    if (!h) return;
    held.delete(slot);
    const thrown = handThrow(handSamples.get(slot) ?? []);
    handSamples.delete(slot);
    swingWas.delete(slot);
    if (blockingNow.delete(slot)) h.thing.onBlock?.(slot, false);
    lastThrow = { slot, thrown };
    const object = h.thing.object;
    const parent = h.thing.release === "throw" ? opts.scene : h.home.parent ?? opts.scene;
    parent.attach(object);
    if (h.thing.release === "return") returning.push({ object, from: object.position.clone(), fromQ: object.quaternion.clone(), to: h.home.position, toQ: h.home.quaternion, t: 0 });
    else if (h.thing.release === "throw") flying.push({ object, velocity: new THREE25.Vector3(...thrown.velocity), spin: new THREE25.Vector3(...thrown.spin), floor: opts.rig.getWorldPosition(new THREE25.Vector3()).y, t: 0 });
    pulse(slot, 0.25, 20);
    h.thing.onRelease?.(slot, thrown);
  }
  slots.forEach((s, i) => {
    listen(s.ray, "squeezestart", (() => void grab(i, "squeeze")));
    listen(s.ray, "squeezeend", (() => {
      if (held.get(i)?.by === "squeeze") release(i);
    }));
    listen(s.ray, "selectstart", (() => {
      if (kindOf(s) === "hand") grab(i, "pinch");
    }));
    listen(s.ray, "selectend", (() => {
      if (held.get(i)?.by === "pinch") release(i);
    }));
  });
  let aiming = [];
  const read = () => slots.flatMap((s, index) => kindOf(s) === "controller" && s.source?.gamepad ? [{ index, hand: handOf(s), pad: readPad(s.source.gamepad) }] : []);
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
        for (const slot of [...held.keys()]) release(slot);
      } else {
        const read_ = read();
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
            if (s.held.group.visible) s.held.pose(s.source?.gamepad);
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
    handClock = typeof performance === "undefined" ? handClock + dt : performance.now() / 1e3;
    guardFrame("hands for a throw", () => {
      for (const [slot] of held) {
        const s = slots[slot];
        if (!s) continue;
        const hand = s.grip.visible ? s.grip : s.ray;
        const at3 = hand.getWorldPosition(new THREE25.Vector3());
        const turn3 = hand.getWorldQuaternion(new THREE25.Quaternion());
        const kept2 = handSamples.get(slot) ?? [];
        kept2.push({ t: handClock, at: [at3.x, at3.y, at3.z], turn: [turn3.x, turn3.y, turn3.z, turn3.w] });
        while (kept2.length > HAND_SAMPLES_KEPT || kept2.length > 2 && handClock - kept2[0].t > THROW_WINDOW * 2) kept2.shift();
        handSamples.set(slot, kept2);
      }
    });
    guardFrame("strikes and blocks", () => {
      for (const [slot, h] of held) {
        const thing = h.thing;
        if (!thing.strikes && !thing.blocks) continue;
        box.setFromObject(thing.object).getBoundingSphere(ball);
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
          const eyes = camera.getWorldPosition(new THREE25.Vector3());
          const facing2 = new THREE25.Vector3(0, 0, -1).applyQuaternion(camera.getWorldQuaternion(new THREE25.Quaternion()));
          const on = isBlocking(eyes.toArray(), facing2.toArray(), ball.center.toArray(), lengthOf2(thing.object).toArray());
          if (on !== blockingNow.has(slot)) {
            if (on) blockingNow.add(slot);
            else blockingNow.delete(slot);
            thing.onBlock?.(slot, on);
          }
        }
      }
    });
    guardFrame("things thrown", () => {
      for (let i = flying.length - 1; i >= 0; i--) {
        const f = flying[i];
        f.t += dt;
        f.velocity.y -= 9.8 * dt;
        const at3 = f.object.position;
        const nextX = at3.x + f.velocity.x * dt;
        const nextZ = at3.z + f.velocity.z * dt;
        if (opts.canFlyThrough ? !opts.canFlyThrough(nextX, nextZ, at3.y) : !canStand(nextX, nextZ)) f.velocity.x = f.velocity.z = 0;
        at3.x += f.velocity.x * dt;
        at3.y += f.velocity.y * dt;
        at3.z += f.velocity.z * dt;
        const rate = f.spin.length();
        if (rate > 1e-6) f.object.quaternion.premultiply(spun.setFromAxisAngle(spinAxis.copy(f.spin).divideScalar(rate), rate * dt));
        box.setFromObject(f.object);
        if (box.min.y <= f.floor) {
          at3.y += f.floor - box.min.y;
          flying.splice(i, 1);
        } else if (f.t > 10) flying.splice(i, 1);
      }
    });
    guardFrame("things carried", () => {
      for (const h of held.values()) {
        if (!h.pull) continue;
        h.pull.t = Math.min(1, h.pull.t + dt / 0.18);
        h.thing.object.position.lerpVectors(h.pull.from, HOLD_AT, 1 - (1 - h.pull.t) ** 3);
        if (h.pull.t === 1) delete h.pull;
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
      things.set(object, { object, reach: o.reach ?? 0.1, far: o.far ?? true, pull: o.pull ?? true, release: o.release ?? "stay", ...o.onGrab ? { onGrab: o.onGrab } : {}, ...o.onRelease ? { onRelease: o.onRelease } : {}, ...o.strikes ? { strikes: true } : {}, ...o.onStrike ? { onStrike: o.onStrike } : {}, ...o.blocks ? { blocks: true } : {}, ...o.onBlock ? { onBlock: o.onBlock } : {} });
      return () => {
        for (const [slot, h] of held) if (h.thing.object === object) release(slot);
        things.delete(object);
      };
    },
    // A pinch that picked something up, or one that took what the other hand held (pinch-taken.ts, presence.ts).
    claimed: (slot) => held.get(slot)?.by === "pinch" || pinchTaken(slots[slot]?.source),
    pulse,
    info() {
      const pads = renderer.xr.isPresenting ? read() : [];
      return {
        comfort: keeper.comfort,
        slots: slots.map((s, i) => ({ hand: handOf(s), kind: kindOf(s), pad: pads.find((p) => p.index === i)?.pad ?? NO_PAD })),
        aiming,
        holding: [0, 1].map((i) => held.get(i)?.thing.object.name || (held.has(i) ? "(unnamed)" : null)),
        narrow: Math.round(narrow * 100) / 100,
        dark: Math.round(dark * 100) / 100,
        jumped: [...jumped],
        pulses
      };
    },
    dispose() {
      for (const stop of stops.splice(0)) stop();
      for (const slot of [...held.keys()]) release(slot);
      for (const [target, type, fn] of listeners) target.removeEventListener(type, fn);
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
  const holding2 = /* @__PURE__ */ new Map();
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
      const at3 = { id, head: body.head, ...body.eye ? { eye: body.eye } : {} };
      if (!item) {
        p.bodyHolds({ ...at3, held: null }, null);
        holding2.get(id)?.removeFromParent();
        holding2.delete(id);
        places.delete(id);
        return null;
      }
      if (!places.has(id)) {
        if (places.size >= WORLD_BODIES_MOST) return null;
        places.add(id);
      }
      const refused = () => {
        if (newest() && !holding2.has(id)) places.delete(id);
        return null;
      };
      const described = await o.items.describe(item).catch(() => null);
      if (!newest()) return null;
      if (!described) return refused();
      const model = await o.items.model(described).catch(() => null);
      if (!newest()) return null;
      if (!model) return refused();
      holding2.get(id)?.removeFromParent();
      body.hand.add(model);
      holding2.set(id, model);
      p.bodyHolds({ ...at3, held: model }, described);
      return model;
    },
    sendFor(id, s) {
      return get()?.sendFor(id, s) ?? false;
    }
  };
}

// packages/sdk/src/panels.ts
import * as THREE28 from "three";

// packages/sdk/src/keyboard.ts
import * as THREE26 from "three";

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
  const at3 = PANEL_LOOKS.findIndex((l) => Math.abs(l.opacity - now.opacity) < 0.01 && Math.abs(l.dark - now.dark) < 0.01);
  return PANEL_LOOKS[(at3 + 1) % PANEL_LOOKS.length];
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
  const at3 = p.position;
  if (!Array.isArray(at3) || at3.length !== 3 || !at3.every(finite2) || at3.some((n) => Math.abs(n) > PANEL_LIMITS.reach)) return null;
  if (!finite2(p.width)) return null;
  return {
    position: [at3[0], at3[1], at3[2]],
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
    const look = item.look ? cleanLook(item.look) : null;
    const pin = cleanPin(item.pin);
    out.push({ id: item.id, source, place, ...look && (look.opacity < 1 || look.dark < 1) ? { look } : {}, ...pin ? { pin } : {} });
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
function facing(at3, head2) {
  const [dx, dy, dz] = [head2[0] - at3[0], head2[1] - at3[1], head2[2] - at3[2]];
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
function wrapText(text, width, measure, maxLines = 40) {
  const out = [];
  for (const paragraph of text.split("\n")) {
    let line = "";
    for (const word of paragraph.split(/\s+/).filter(Boolean)) {
      const next = line ? `${line} ${word}` : word;
      if (measure(next) <= width || !line) line = next;
      else {
        out.push(line);
        line = word;
      }
      while (measure(line) > width && line.length > 1) {
        let cut = line.length - 1;
        while (cut > 1 && measure(line.slice(0, cut)) > width) cut--;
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
  const at3 = Math.min(pages2 - 1, Math.max(0, Math.floor(page)));
  return { items: items.slice(at3 * perPage, (at3 + 1) * perPage), page: at3, pages: pages2 };
}

// packages/sdk/src/keyboard.ts
var PASTE_SAID = {
  empty: "Nothing to paste: the clipboard is empty.",
  /** The browser refused, and the headset has its own keyboard: handed over to it. */
  toSystem: "This browser keeps its clipboard from the page. Paste with the headset's keyboard, open now.",
  /** The browser refused, and there is no keyboard of the headset's own: `copiedRefused`'s words, for "the words". */
  refused: (inFrame2) => copiedRefused("Copy the words", inFrame2)
};
var W = 1024;
var SHOW = 300;
var KEYS = 520;
var LIVE_STRIP = 92;
var WIDTH = 0.8;
function createKeyboard(o) {
  const accent = `#${new THREE26.Color(o.accent ?? 16758364).getHexString()}`;
  const ink = o.textColor ?? "#eef5fb";
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = SHOW + KEYS;
  const g = canvas.getContext("2d");
  const texture = new THREE26.CanvasTexture(canvas);
  texture.colorSpace = THREE26.SRGBColorSpace;
  texture.anisotropy = 8;
  const board = new THREE26.Mesh(new THREE26.PlaneGeometry(WIDTH, WIDTH * canvas.height / W), new THREE26.MeshBasicMaterial({ map: texture, toneMapped: false, transparent: true }));
  board.name = "keyboard";
  const group = new THREE26.Group();
  group.name = "keyboard";
  group.add(board);
  group.visible = false;
  o.scene.add(group);
  let entry = new TextEntry();
  let title = "";
  let keys = [];
  let aimed = null;
  let done = null;
  let stale = true;
  let field = null;
  let live = null;
  const voice = o.voice ?? createVoice();
  let notice = "";
  const say = (message) => {
    notice = message;
    stale = true;
  };
  const canPaste = () => typeof navigator !== "undefined" && typeof navigator.clipboard?.readText === "function";
  const systemOffered = () => !!o.session?.()?.isSystemKeyboardSupported;
  const lay = () => {
    const mic = !!voice.source;
    keys = live ? placeLiveKeys(live.keys.layer, { mic }) : placeKeys(entry.layer, { multiline: entry.multiline, system: systemOffered(), mic, paste: canPaste() });
    stale = true;
  };
  const paint = () => {
    stale = false;
    g.clearRect(0, 0, W, canvas.height);
    const top = live ? SHOW - LIVE_STRIP : 0;
    g.fillStyle = "rgba(10, 16, 24, 0.94)";
    g.beginPath();
    g.roundRect(0, top, W, SHOW - 16 - top, 26);
    g.fill();
    g.textBaseline = "top";
    g.fillStyle = accent;
    g.font = "bold 30px system-ui, sans-serif";
    if (live) g.fillText(notice || (live.keys.ctrl ? `${title}. Ctrl is on for the next key.` : title), 36, top + 22, W - 72);
    else {
      g.fillText(notice || title, 36, 24, W - 72);
      g.fillStyle = ink;
      g.font = "40px system-ui, sans-serif";
      const lines = wrapText(`${entry.value}\u258F`, W - 72, (s) => g.measureText(s).width, 400);
      lines.slice(-4).forEach((line, i) => g.fillText(line, 36, 76 + i * 50));
    }
    for (const k of keys) {
      const [x, y, w, h] = [k.x * W, SHOW + k.y * KEYS, k.width * W, k.height * KEYS];
      const shift = live ? live.keys.shift : entry.shift;
      const on = aimed === k.id || k.kind === "shift" && shift !== "off" || k.kind === "ctrl" && !!live?.keys.ctrl || k.kind === "mic" && voice.state !== "idle";
      g.fillStyle = on ? accent : k.kind === "char" || k.kind === "space" ? "#162231" : k.kind === "done" ? "#24384c" : "#0e1722";
      g.beginPath();
      g.roundRect(x, y, w, h, 16);
      g.fill();
      if (k.kind === "shift" && shift === "lock") {
        g.fillStyle = "#04070b";
        g.fillRect(x + w / 2 - 22, y + h - 16, 44, 5);
      }
      g.fillStyle = on ? "#04070b" : ink;
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.font = k.kind === "char" ? "44px system-ui, sans-serif" : "bold 28px system-ui, sans-serif";
      g.fillText(live ? live.keys.label(k) : entry.label(k), x + w / 2, y + h / 2 + 2, w - 12);
      g.textAlign = "left";
    }
    texture.needsUpdate = true;
  };
  const finish = (value) => {
    if (!done) return;
    voice.cancel();
    notice = "";
    const resolve = done;
    done = null;
    group.visible = false;
    aimed = null;
    field?.remove();
    field = null;
    removeEventListener("keydown", onKey, true);
    removeEventListener("paste", onPaste, true);
    resolve(value);
  };
  const onKey = (e) => {
    if (e.target === field) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    let handled = true;
    if (e.key === "Escape") finish(null);
    else if (e.key === "Backspace") entry.erase();
    else if (e.key === "Enter") {
      if (entry.multiline && !e.shiftKey) entry.type("\n");
      else finish(entry.value);
    } else if (e.key.length === 1 || [...e.key].length === 1) entry.type(e.key);
    else handled = e.key.length > 1 && !/^F\d+$/.test(e.key);
    if (handled) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
    stale = true;
  };
  const onPaste = (e) => {
    if (e.target === field) return;
    const text = e.clipboardData?.getData("text/plain");
    if (!text) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    entry.type(text);
    stale = true;
  };
  const pasteInto = async (into) => {
    let text;
    try {
      text = await navigator.clipboard.readText();
    } catch {
      text = null;
    }
    if (into !== entry || !done) return;
    if (text) {
      into.type(text);
      notice = "";
      lay();
      return;
    }
    if (text === "") return say(PASTE_SAID.empty);
    if (systemOffered()) {
      say(PASTE_SAID.toSystem);
      useSystem();
    } else say(PASTE_SAID.refused());
  };
  const useSystem = () => {
    if (field) return;
    field = document.createElement("textarea");
    Object.assign(field.style, { position: "fixed", left: "0", bottom: "0", width: "1px", height: "1px", opacity: "0" });
    field.maxLength = entry.maxLength;
    field.value = entry.value;
    field.addEventListener("input", () => {
      entry.value = "";
      entry.type(field.value);
      stale = true;
    });
    document.body.append(field);
    field.focus();
  };
  const unheard = voice.subscribe(() => done || live ? lay() : void 0);
  const at3 = new THREE26.Vector3();
  const facing2 = new THREE26.Vector3();
  const local3 = new THREE26.Vector3();
  const putUp = (under = false) => {
    o.camera.getWorldPosition(at3);
    o.camera.getWorldDirection(facing2);
    facing2.y = 0;
    if (facing2.lengthSq() < 1e-6) facing2.set(0, 0, -1);
    facing2.normalize();
    const reach = under ? 0.62 : 0.68;
    group.position.set(at3.x + facing2.x * reach, Math.max(under ? 0.42 : 0.5, at3.y - (under ? 0.58 : 0.4)), at3.z + facing2.z * reach);
    group.rotation.set((under ? -42 : -32) * (Math.PI / 180), Math.atan2(-facing2.x, -facing2.z), 0, "YXZ");
    group.visible = true;
  };
  const closeLive = () => {
    if (!live) return;
    const was = live;
    live = null;
    aimed = null;
    voice.cancel();
    notice = "";
    if (!done) group.visible = false;
    was.o.onClose?.();
  };
  const api = {
    group,
    get open() {
      return !!done || !!live;
    },
    get isLive() {
      return !!live;
    },
    live(l) {
      if (done) finish(null);
      closeLive();
      live = { keys: new LiveKeys(), o: l };
      title = l.title;
      lay();
      putUp(true);
    },
    closeLive,
    ask(a) {
      if (done) finish(null);
      closeLive();
      entry = new TextEntry({ ...a.value !== void 0 ? { value: a.value } : {}, ...a.multiline !== void 0 ? { multiline: a.multiline } : {}, ...a.maxLength !== void 0 ? { maxLength: a.maxLength } : {} });
      title = a.title;
      lay();
      putUp();
      addEventListener("keydown", onKey, true);
      addEventListener("paste", onPaste, true);
      return new Promise((resolve) => {
        done = resolve;
      });
    },
    cancel() {
      finish(null);
      closeLive();
    },
    pick(raycaster) {
      if (!done && !live) return null;
      const hit = raycaster.intersectObject(board, false)[0];
      if (!hit?.uv) return null;
      const y = (1 - hit.uv.y) * canvas.height;
      if (live && y < SHOW - LIVE_STRIP) return null;
      const k = y >= SHOW ? keyAt(keys, hit.uv.x, (y - SHOW) / KEYS) : null;
      return `kb:${k?.id ?? ""}`;
    },
    aim(hit) {
      const id = hit?.startsWith("kb:") ? hit.slice(3) || null : null;
      if (id === aimed) return;
      aimed = id;
      stale = true;
    },
    press(hit) {
      if (!hit.startsWith("kb:") || hit.length === 3) return;
      if (live) {
        const what2 = live.keys.press(hit.slice(3), keys);
        if (what2 && "close" in what2) return closeLive();
        const to = live.o;
        if (what2 && "mic" in what2) voice.toggle({ onText: (text) => to.onKey(`${text} `), say });
        lay();
        if (what2 && "send" in what2) live.o.onKey(what2.send);
        return;
      }
      if (!done) return;
      const what = entry.press(hit.slice(3), keys);
      if (what === "mic") {
        const into = entry;
        voice.toggle({
          onText(text) {
            into.type(into.value && !/\s$/.test(into.value) ? ` ${text}` : text);
            stale = true;
          },
          say
        });
      }
      if (what === "done") return finish(entry.value);
      if (what === "cancel") return finish(null);
      if (what === "system") useSystem();
      if (what === "paste") void pasteInto(entry);
      lay();
    },
    pointOf(hit) {
      const k = hit.startsWith("kb:") ? keys.find((x) => x.id === hit.slice(3)) : null;
      if (!k || !done && !live) return null;
      const height = WIDTH * canvas.height / W;
      const v = (SHOW + (k.y + k.height / 2) * KEYS) / canvas.height;
      local3.set((k.x + k.width / 2 - 0.5) * WIDTH, (0.5 - v) * height, 0);
      group.updateMatrixWorld(true);
      return board.localToWorld(local3.clone());
    },
    voice,
    info: () => ({ voice: voice.state, notice, open: !!done || !!live, live: !!live, title, value: live ? "" : entry.value, layer: live ? live.keys.layer : entry.layer, shift: live ? live.keys.shift : entry.shift, ctrl: !!live?.keys.ctrl, keys: keys.map((k) => k.id) }),
    update() {
      if ((done || live) && stale) paint();
    },
    dispose() {
      finish(null);
      closeLive();
      unheard();
      o.scene.remove(group);
      board.geometry.dispose();
      board.material.dispose();
      texture.dispose();
    }
  };
  return api;
}

// packages/sdk/src/library.ts
import * as THREE27 from "three";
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
var W2 = 1024;
var H = 768;
var COLS = 4;
var ROWS = 2;
var TOP2 = 96;
var FOOT = 104;
var WIDTH2 = 1.1;
function createLibrary(o) {
  const accent = `#${new THREE27.Color(o.accent ?? 16758364).getHexString()}`;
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
  canvas.width = W2;
  canvas.height = H;
  const g = canvas.getContext("2d");
  const texture = new THREE27.CanvasTexture(canvas);
  texture.colorSpace = THREE27.SRGBColorSpace;
  texture.anisotropy = 8;
  const board = new THREE27.Mesh(new THREE27.PlaneGeometry(WIDTH2, WIDTH2 * H / W2), new THREE27.MeshBasicMaterial({ map: texture, toneMapped: false }));
  board.name = "library";
  const group = new THREE27.Group();
  group.name = "library";
  group.add(board);
  group.visible = false;
  o.scene.add(group);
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
  const paint = () => {
    stale = false;
    regions = [];
    const shown2 = libraryPage(items, page, COLS * ROWS);
    page = shown2.page;
    g.fillStyle = "#0a1018";
    g.fillRect(0, 0, W2, H);
    g.fillStyle = "#101a26";
    g.fillRect(0, 0, W2, TOP2);
    g.fillStyle = ink;
    g.textBaseline = "middle";
    g.textAlign = "left";
    g.font = "bold 40px system-ui, sans-serif";
    g.fillText(removing ? "Select one to remove it" : "Your pictures and video", 36, TOP2 / 2 + 2, W2 - 200);
    const button = (id, label, x, y, w, h, on = false) => {
      regions.push({ id, x, y, w, h });
      const lit = aimed === id || on;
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
    button("close", "Close", W2 - 164, 18, 140, TOP2 - 36);
    if (shown2.items.length === 0) {
      g.fillStyle = ink;
      g.globalAlpha = 0.8;
      g.font = "34px system-ui, sans-serif";
      g.textAlign = "center";
      g.fillText("Nothing here yet.", W2 / 2, H / 2 - 40);
      g.fillText("Hang a picture or video on a flat screen,", W2 / 2, H / 2 + 10);
      g.fillText("or take a picture with the camera.", W2 / 2, H / 2 + 56);
      g.textAlign = "left";
      g.globalAlpha = 1;
    }
    const cellW = (W2 - 48) / COLS;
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
    if (items.length) button("removing", removing ? "Stop removing" : "Remove one", W2 - 300, fy, 276, FOOT - 28, removing);
    texture.needsUpdate = true;
  };
  const at3 = new THREE27.Vector3();
  const facing2 = new THREE27.Vector3();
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
        o.camera.getWorldPosition(at3);
        o.camera.getWorldDirection(facing2);
        facing2.y = 0;
        if (facing2.lengthSq() < 1e-6) facing2.set(0, 0, -1);
        facing2.normalize();
        group.position.set(at3.x + facing2.x * 1.15, Math.max(0.8, at3.y - 0.05), at3.z + facing2.z * 1.15);
        group.rotation.set(0, Math.atan2(-facing2.x, -facing2.z), 0);
      }
      o.onChange?.();
    },
    pick(raycaster) {
      if (!group.visible) return null;
      const hit = raycaster.intersectObject(board, false)[0];
      if (!hit?.uv) return null;
      const [x, y] = [hit.uv.x * W2, (1 - hit.uv.y) * H];
      const r = regions.find((q) => x >= q.x && x <= q.x + q.w && y >= q.y && y <= q.y + q.h);
      return `lib:${r?.id ?? ""}`;
    },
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
      const height = WIDTH2 * H / W2;
      group.updateMatrixWorld(true);
      return board.localToWorld(new THREE27.Vector3(((r.x + r.w / 2) / W2 - 0.5) * WIDTH2, (0.5 - (r.y + r.h / 2) / H) * height, 0));
    },
    info: () => ({ showing: group.visible, page, pages: libraryPage(items, page, COLS * ROWS).pages, removing, cells: regions.map((r) => r.id) }),
    update() {
      if (group.visible && stale) paint();
    },
    dispose() {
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
  const texture = new THREE28.CanvasTexture(canvas);
  texture.colorSpace = THREE28.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}
function noteTexture(source, ink) {
  const W4 = 1024;
  const pad = 56;
  const measure = document.createElement("canvas").getContext("2d");
  measure.font = "40px system-ui, sans-serif";
  const lines = wrapText(source.text, W4 - pad * 2, (s) => measure.measureText(s).width);
  const H3 = Math.round(Math.min(2048, Math.max(360, pad * 2 + lines.length * 56 + 12)));
  const texture = canvasTexture(W4, H3, (g) => {
    g.fillStyle = "#0a1018";
    g.fillRect(0, 0, W4, H3);
    g.fillStyle = ink;
    g.textBaseline = "top";
    g.font = "40px system-ui, sans-serif";
    lines.forEach((line, i) => g.fillText(line, pad, pad + i * 56));
  });
  return { texture, aspect: W4 / H3 };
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
  const accent = new THREE28.Color(o.accent ?? 16758364);
  const ink = o.textColor ?? "#eef5fb";
  const root = new THREE28.Group();
  root.name = "panels";
  o.scene.add(root);
  const live = /* @__PURE__ */ new Map();
  const metal = createAlloy(accent, { gloss: 0.5 });
  const glyphs = /* @__PURE__ */ new Map();
  const glyph = (g) => glyphs.get(g) ?? (glyphs.set(g, glyphTexture(g, ink)), glyphs.get(g));
  const frameShape = (() => {
    const b = new MeshBuilder().at();
    b.tone = new THREE28.Color(1186340);
    b.light = accent.clone();
    b.box([1, 1, 0.022], [0, 0, 0], { bevel: 8e-3 });
    return b.geometry();
  })();
  const head2 = new THREE28.Vector3();
  const at3 = new THREE28.Vector3();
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
    const frame2 = p.group.getObjectByName("frame");
    if (frame2) {
      frame2.scale.set(1.03, h + BAR + GAP + 0.03, 1);
      frame2.position.set(0, (BAR + GAP) / 2, -0.014);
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
    const frame2 = p.group.getObjectByName("frame");
    if (frame2) frame2.visible = solid;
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
  const anchorAt = new THREE28.Vector3();
  const anchorTurn = new THREE28.Quaternion();
  const offset = new THREE28.Vector3();
  const UP = new THREE28.Vector3(0, 1, 0);
  const anchor = (dt) => {
    o.camera.getWorldPosition(anchorAt);
    if (!presenting()) {
      o.camera.getWorldQuaternion(anchorTurn);
      follow = null;
      return;
    }
    o.camera.getWorldDirection(at3);
    const head3 = { position: anchorAt.toArray(), yaw: Math.atan2(-at3.x, -at3.z) / DEG };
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
    p.release?.();
    p.video?.pause();
    if (p.video) p.video.src = "";
    if (p.blobUrl) URL.revokeObjectURL(p.blobUrl);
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
  const flat = (texture, w = 1, h = 1) => new THREE28.Mesh(new THREE28.PlaneGeometry(w, h), new THREE28.MeshBasicMaterial({ map: texture, color: texture ? 16777215 : 659480, toneMapped: false }));
  const open = (content, opts = {}) => {
    const source = content.kind === "custom" ? content : cleanSource(content);
    if (!source) throw new Error("nswp-sdk: a panel needs something to show (a note with words, or a picture or video with an address).");
    if (live.size >= PANEL_LIMITS.count && !(opts.id && live.has(opts.id))) throw new Error(`nswp-sdk: ${PANEL_LIMITS.count} panels are open. Put one away first.`);
    const id = opts.id ?? newId();
    live.get(id)?.close();
    const group = new THREE28.Group();
    group.name = `panel:${id}`;
    const body = flat(null);
    body.name = `${id}:body`;
    const bar = flat(barTexture(source.title || (source.kind === "note" ? "Note" : source.kind === "picture" ? "Picture" : source.kind === "video" ? "Video" : ""), ink), 1, BAR);
    bar.name = `${id}:bar`;
    const frame2 = new THREE28.Mesh(frameShape, metal);
    frame2.name = "frame";
    frame2.raycast = () => {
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
    group.add(frame2, body, bar);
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
      setLook(look) {
        p.seeThrough = cleanLook({ ...p.seeThrough, ...look });
        applyLook(p);
        save();
      },
      get pin() {
        return p.pinAt ? [...p.pinAt] : null;
      },
      setPinned(on) {
        p.pinAt = on ? pinFrom(p) : null;
        lit(p);
        save();
      },
      place() {
        const e = new THREE28.Euler().setFromQuaternion(group.quaternion, "YXZ");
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
      const drawn3 = noteTexture(source, ink);
      show(drawn3.texture, drawn3.aspect);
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
            const texture = new THREE28.Texture(image);
            texture.colorSpace = THREE28.SRGBColorSpace;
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
            const texture = new THREE28.VideoTexture(video);
            texture.colorSpace = THREE28.SRGBColorSpace;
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
    if (!given.position) given.position = inFront(headV3(), o.camera.getWorldDirection(at3).x === 0 && at3.z === 0 ? 0 : Math.atan2(-at3.x, -at3.z) / DEG, live.size - 1);
    setPlace(p, given);
    if (given.yaw === void 0) turnToFace(p);
    if (o.input) {
      p.release = o.input.grabbable(bar, {
        reach: 0.12,
        pull: false,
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
  const find = (hit) => {
    const cut = hit.lastIndexOf(":");
    const p = live.get(hit.slice(0, cut));
    return p ? [p, hit.slice(cut + 1)] : null;
  };
  const tint = (hit, on) => {
    const found = hit ? find(hit) : null;
    const mesh = found?.[0].buttons.get(found[1]);
    if (mesh) mesh.material.color.copy(on || found[1] === "pin" && found[0].pinAt ? accent : new THREE28.Color(16777215));
  };
  const lit = (p) => p.buttons.get("pin").material.color.copy(p.pinAt ? accent : new THREE28.Color(16777215));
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
      pointed = hit?.uv ? { name: hit.object.name, x: hit.uv.x, y: 1 - hit.uv.y } : null;
      return hit ? hit.object.name : null;
    },
    aim(hit) {
      keyboard.aim(hit);
      library.aim(hit);
      if (hit === aimed) return;
      tint(aimed, false);
      aimed = hit;
      tint(aimed, true);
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
      if (part === "body" && p.source.kind === "custom") return p.source.onPress?.(pointed?.name === hit ? pointed.x : 0.5, pointed?.name === hit ? pointed.y : 0.5);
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
        raycaster.ray.at(drag.far, at3);
        p.group.position.set(at3.x, at3.y - down, at3.z);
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
        p.bar.getWorldPosition(at3);
        const down = (1 / p.aspect / 2 + GAP + BAR / 2) * p.width;
        p.group.position.set(at3.x, at3.y - down, at3.z);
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
import * as THREE29 from "three";
var MOST3 = 140;
var TURNS = 16;
function createFloorMarks(accent, opts = {}) {
  const y = opts.height ?? 0.02;
  const group = new THREE29.Group();
  group.name = "floor-marks";
  const paint = (opacity) => new THREE29.MeshBasicMaterial({ color: accent, transparent: true, opacity, depthTest: false, depthWrite: false });
  const flat = (o) => {
    o.rotation.x = -Math.PI / 2;
    o.renderOrder = 5;
    o.raycast = () => {
    };
    o.visible = false;
    group.add(o);
    return o;
  };
  const ring = flat(new THREE29.Mesh(new THREE29.RingGeometry(0.26, 0.34, 48), paint(0.85)));
  const dot = flat(new THREE29.Mesh(new THREE29.CircleGeometry(0.14, 28), paint(0.95)));
  const halo = flat(new THREE29.Mesh(new THREE29.RingGeometry(0.26, 0.3, 48), paint(0.7)));
  const line = flat(new THREE29.InstancedMesh(new THREE29.CircleGeometry(0.07, 14), paint(0.8), MOST3));
  line.rotation.x = 0;
  line.frustumCulled = false;
  const knots = flat(new THREE29.InstancedMesh(new THREE29.RingGeometry(0.1, 0.15, 24), paint(0.85), TURNS));
  knots.rotation.x = 0;
  knots.frustumCulled = false;
  const place = new THREE29.Matrix4();
  const lie = new THREE29.Quaternion().setFromEuler(new THREE29.Euler(-Math.PI / 2, 0, 0));
  const at3 = new THREE29.Vector3();
  const one = new THREE29.Vector3(1, 1, 1);
  let shown2 = { ring: null, dot: null, dots: 0, turns: 0 };
  return {
    group,
    update(o) {
      ring.visible = !!o.hover;
      if (o.hover) ring.position.set(o.hover[0], y, o.hover[1]);
      const way = o.path?.length ? o.path : o.to ? [o.to] : [];
      const end = way[way.length - 1] ?? null;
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
        way.forEach((spot, leg) => {
          for (const [x, z] of dotsBetween(from[0], from[1], spot[0], spot[1], { most: MOST3 - dots, clear: leg === 0 ? 0.45 : 0.32, short: leg === way.length - 1 ? 0.3 : 0.32 })) {
            place.compose(at3.set(x, y, z), lie, one);
            line.setMatrixAt(dots++, place);
          }
          if (leg < way.length - 1 && turns < TURNS) {
            place.compose(at3.set(spot[0], y, spot[1]), lie, one);
            knots.setMatrixAt(turns++, place);
          }
          from = spot;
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
  [0, 7]
];
var MAIN_DOOR_ROOM = { halfWide: 1.4, before: 1.6, fromDoors: DOOR_SPACING + 1, mainHalf: 1.28, doorHalf: 1.01, openingHalf: PORTAL_WIDTH / 2, hiddenMost: 0.25 };
var RAD = Math.PI / 180;
function spotsFor(o) {
  const [ax, az] = o.at;
  return MAIN_DOOR_SPOTS.map((spot) => {
    const [deg, far] = spot;
    const a = (o.yaw + deg) * RAD;
    const x = ax - Math.sin(a) * far;
    const z = az - Math.cos(a) * far;
    const doors2 = o.doors ?? [];
    const why = doors2.some(([dx, dz]) => Math.hypot(dx - x, dz - z) < MAIN_DOOR_ROOM.fromDoors) ? "near a door" : doors2.some((d) => hides([ax, az], d, [x, z])) ? "hides a door" : (o.keepSeen ?? []).some((k) => hides([ax, az], k.at, [x, z], k.half)) ? "hides the welcome" : null;
    const facing2 = Math.atan2(ax - x, az - z) / RAD;
    const { floor, between } = floorFor(ax, az, x, z);
    return { x: round(x), z: round(z), facing: round(facing2), points: [...floor, ...between], floor, between, spot, why };
  });
}
function mainDoorCandidates(o, which = "clear of the doors") {
  return spotsFor(o).filter((c) => c.why === null === (which === "clear of the doors")).map(({ x, z, facing: facing2, points, floor, between }) => ({ x, z, facing: facing2, points, floor, between }));
}
function mainDoorTries(o) {
  let taken3 = false;
  const sees = o.canSee ?? o.canStand;
  const clear = (points) => points.every(([px, pz]) => o.canStand(px, pz));
  const seen = (points) => points.every(([px, pz]) => sees(px, pz));
  const spots = spotsFor(o);
  const tries = spots.map(({ x, z, spot, why, floor, between }) => {
    if (taken3) return { x, z, spot, why: "not tried" };
    const reason = why ?? (!clear(floor) ? "no floor" : !seen(between) ? "in the way" : null);
    if (reason === null) taken3 = true;
    return { x, z, spot, why: reason };
  });
  if (taken3 || spots.length === 0) return tries;
  const tier = spots.some((c) => c.why === null) ? 0 : spots.some((c) => c.why === "hides the welcome") ? 1 : 2;
  const inTier = (why) => tier === 0 ? why === null : tier === 1 ? why === "hides the welcome" : true;
  let best = -1;
  let fewest = Infinity;
  spots.forEach((c, i) => {
    if (!inTier(c.why)) return;
    const blocked = c.floor.filter(([px, pz]) => !o.canStand(px, pz)).length + c.between.filter(([px, pz]) => !sees(px, pz)).length;
    if (blocked < fewest) [best, fewest] = [i, blocked];
  });
  const was = tries[best].why;
  tries[best] = { ...tries[best], why: null, leastBlocked: { was, blocked: fewest, of: spots[best].points.length } };
  return tries;
}
function mainDoorSpot(o) {
  const taken3 = mainDoorTries(o).find((t) => t.why === null);
  if (!taken3) return null;
  const c = [...mainDoorCandidates(o), ...mainDoorCandidates(o, "the rest")].find((k) => k.x === taken3.x && k.z === taken3.z);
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
  for (const back of [-0.35, 0, 0.35])
    for (const k of [-1, -0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75, 1]) points.push([x + sx * halfWide * k + fx * back, z + sz * halfWide * k + fz * back]);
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
function hides(at3, door, spot, doorHalf = MAIN_DOOR_ROOM.doorHalf) {
  const lx = door[0] - at3[0];
  const lz = door[1] - at3[1];
  const len = Math.hypot(lx, lz);
  if (len < 1e-6) return false;
  const along = ((spot[0] - at3[0]) * lx + (spot[1] - at3[1]) * lz) / len;
  if (along <= 0 || along >= len) return false;
  const off = Math.abs((spot[0] - at3[0]) * lz - (spot[1] - at3[1]) * lx) / len;
  const { mainHalf, hiddenMost } = MAIN_DOOR_ROOM;
  const seen = doorHalf * along / len;
  return off < mainHalf + seen * (1 - 2 * hiddenMost);
}
var round = (v) => Math.round(v * 1e3) / 1e3;

// packages/sdk/src/door-layout.ts
import { hypot as hypot12 } from "@nswp/core";
var SLACK = 1e-6;
function doorRow(count2, apart = DOOR_SPACING) {
  const step = Math.max(apart, DOOR_SPACING);
  const n = Math.max(0, Math.floor(count2));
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
  const jump = createJump({ onJump: () => o.sounds?.jumped ? o.sounds.jumped() : o.sounds?.play("step"), onLand: () => o.sounds?.play("land") });
  const typing = (e) => {
    const t = e.composedPath?.()[0] ?? e.target;
    return !!t && (t.isContentEditable || t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT");
  };
  const claimed = () => {
    const keys = controls.view().keys;
    return keys.menu === null && !keys.hotbar;
  };
  const ours = (e) => e.code === "Space" && plainPress(e) && !typing(e) && !o.hud?.open && !o.presenting() && !o.busy?.() && !claimed();
  const onKey = (e) => {
    if (!ours(e)) return;
    e.preventDefault();
    const active = document.activeElement;
    if (active && active !== document.body && (active.tagName === "BUTTON" || active.shadowRoot)) active.blur();
    if (!e.repeat) jump.jump();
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
    hidden: () => o.presenting(),
    act: () => void jump.jump()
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
import * as THREE30 from "three";
var DOOR_STAYED = {
  /** How far out of the doorway, in metres, they are put back, and how far out a door walked into lets go of them. */
  back: 1,
  /** What is said, in every way of playing (in a headset, the said line). */
  words: "That door didn't open. Walk in or press it to try again."
};
var local2 = new THREE30.Vector3();
var head = new THREE30.Vector3();
var forward = new THREE30.Vector3();
var turn2 = new THREE30.Quaternion();
function fromDoorway(door, point) {
  door.updateWorldMatrix(true, false);
  return door.worldToLocal(local2.copy(point)).z;
}
function stepOutOfDoor(door, rig, camera, side, metres = DOOR_STAYED.back) {
  camera.getWorldPosition(head);
  const z = fromDoorway(door, head);
  const back = (side ?? z) < 0 ? -metres : metres;
  if (Math.abs(z) >= metres && Math.sign(z) === Math.sign(back)) return false;
  forward.set(0, 0, 1).transformDirection(door.matrixWorld);
  forward.y = 0;
  if (forward.lengthSq() < 1e-9) return false;
  forward.normalize().multiplyScalar(back - z);
  if (rig.parent) forward.applyQuaternion(rig.parent.getWorldQuaternion(turn2).invert());
  rig.position.add(forward);
  rig.updateMatrixWorld(true);
  return true;
}

// packages/sdk/src/scores.ts
import { cleanBoard, cleanScore, DEFAULT_RELAYS as DEFAULT_RELAYS9, publishEvent as publishEvent5, queryRelays as queryRelays8, rankScores, SCORE_KIND, scoreWords, worldCoordinate as worldCoordinate2 } from "@nswp/core";
function createScores(opts) {
  const world = worldCoordinate2(opts.world);
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays8;
  const publish = opts.publish ?? publishEvent5;
  const usual = () => opts.relays ?? DEFAULT_RELAYS9;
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
  const held = /* @__PURE__ */ new Map();
  const of = (who) => {
    const k = keyFor(who);
    if (!held.has(k)) held.set(k, read(who));
    return held.get(k);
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
  let asked2 = 0;
  let answered = false;
  const fetchAll = async (fresh) => {
    if (!fresh && asked2 && now() - asked2 < 6e4) return;
    asked2 = now();
    const got = await askWell({ kinds: [SCORE_KIND], "#a": [world], limit: 500 }, { own: [], usual: usual(), query, timeoutMs: 4e3, now }).catch(() => null);
    answered = !!got && Object.values(got.relays).some((said) => said === "eose");
    const byId = new Map([...events, ...got?.events ?? []].map((e) => [e.id, e]));
    events = [...byId.values()];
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
import { shortNpub as shortNpub8 } from "@nswp/core";
function addScoreControls(controls, opts) {
  const { scores } = opts;
  let shown2 = [];
  const read = /* @__PURE__ */ new Map();
  const looking = /* @__PURE__ */ new Set();
  const nameOf = (pubkey) => opts.profiles?.get(pubkey)?.name || shortNpub8(pubkey);
  const look = (board, fresh = false) => {
    if (looking.has(board)) return;
    looking.add(board);
    void scores.standings(board, fresh).catch(() => null).then((got) => {
      looking.delete(board);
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
          if (!opts.signedIn() || guestHere(controls)) return signInFirst(controls, "Sign in to post a score.");
          const done = await scores.post(b.id);
          controls.say(done.said);
          if (done.ok) look(b.id, true);
          refresh();
        }
      });
      const got = read.get(b.id);
      if (got === void 0) {
        look(b.id);
        continue;
      }
      add({ id: `scores-look-${b.id}`, icon: "turn", label: got === null ? `${many}The board couldn't be reached. Look again` : `${many}Look again`, short: "Look", act: () => look(b.id, true) });
      if (!got) continue;
      const row = (s) => ({
        // A row each, in order: a board is read from the top down, and who is known is told from who isn't by
        // where they stand in it.
        id: `scores-${b.id}-${s.by.slice(0, 16)}`,
        icon: "you",
        label: () => `${s.rank}. ${nameOf(s.by)}: ${scores.words(b.id, s.score)}`,
        act: () => opts.choose ? opts.choose(s.by) : controls.say(`${nameOf(s.by)}: ${scores.words(b.id, s.score)}, as they say.`)
      });
      add(...got.known.map(row));
      if (got.others.length) {
        add({ id: `scores-others-${b.id}`, icon: "people", label: `${many}${got.known.length ? "Everyone else" : "Everyone"} (${got.count - got.known.length})`, act: () => controls.say("These are people you don't follow. A score is only what its owner says it is.") });
        add(...got.others.map(row));
      }
    }
  };
  let drawing = false;
  const soon2 = () => {
    if (drawing) return;
    drawing = true;
    queueMicrotask(() => {
      drawing = false;
      refresh();
    });
  };
  scores.onChange(soon2);
  opts.profiles?.onChange(soon2);
  refresh();
  return { refresh };
}

// packages/sdk/src/bag-add.ts
import { itemCoordinate as itemCoordinate3, offeredCoordinate } from "@nswp/core";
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
    const asked2 = itemCoordinate3(item) || (typeof item === "string" ? offeredCoordinate(item) : "");
    const listed = !!asked2 && o.offered().some((e) => offeredCoordinate(e) === asked2);
    if (!listed) {
      const said = String(item).slice(0, 120);
      if (!warned.has(said)) {
        warned.add(said);
        console.warn(`[nswp] offerItem: ${said} isn't in this world's items_offered, so a press on it does nothing.`);
      }
      return false;
    }
    const means = controls.means([{ meaning: "take", says: "Take it", things: [thing] }]);
    means.on("take", (on, which) => {
      if (on && which === thing) void o.press(asked2);
    });
    offers.set(thing, means);
    return true;
  };
}

// packages/sdk/src/item-preview.ts
import * as THREE31 from "three";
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
      const renderer = new THREE31.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
      renderer.setPixelRatio(1);
      renderer.setSize(size, size, false);
      renderer.setClearColor(0, 0);
      const scene = new THREE31.Scene();
      scene.add(new THREE31.HemisphereLight(16777215, 2699837, 1.7));
      const key = new THREE31.DirectionalLight(16777215, 2.4);
      key.position.set(1.6, 2.6, 2.2);
      const rim = new THREE31.DirectionalLight(12572927, 1.3);
      rim.position.set(-2, 1.2, -2.4);
      const pivot = new THREE31.Group();
      scene.add(key, rim, pivot);
      const camera = new THREE31.PerspectiveCamera(28, 1, 0.01, 50);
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
    const away = made2.radius / Math.sin(THREE31.MathUtils.degToRad(s.camera.fov / 2)) * 1.08;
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
          const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          if (materials.every((m) => m.wireframe === true)) frames++;
          else solids++;
        });
        if (frames > 0 && solids === 0) return void again(key);
        const box = new THREE31.Box3().setFromObject(object);
        const ball = box.getBoundingSphere(new THREE31.Sphere());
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
  return addBagControls(controls, { ...opts, previews });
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
      const box = (b) => {
        const r = b.getBoundingClientRect();
        return { label: b.textContent ?? "", x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) };
      };
      return { sight: !sightEl.hidden, side: showing.side, buttons: [first, second].filter((b) => !b.hidden).map(box) };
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
    const taken3 = !shown2.startsWith(`${now?.use ?? ""}|${now?.second ?? ""}|`) || !shown2;
    shown2 = key;
    controls.remove("item-use");
    controls.remove("item-second");
    if (!now) return void sight(false);
    if (now.use) controls.add({ id: "item-use", section: "bag", icon: "check", tone: "primary", hotbar: !onTouch, lead: !onTouch, label: now.use, short: now.use, act: () => o.play()?.use() });
    if (now.second) controls.add({ id: "item-second", section: "bag", icon: "turn", hotbar: !onTouch, lead: !onTouch, label: now.second, short: now.second, act: () => o.play()?.second() });
    if (now.use && taken3) {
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
    const at3 = e.target;
    return !!at3 && (at3.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(at3.tagName ?? ""));
  };
  let sighting = false;
  const sight = (on) => {
    if (on === sighting) return;
    sighting = on;
    o.sight?.(on);
  };
  const desk = meaningBindings("intense");
  const onDown = (e) => {
    if (!document.pointerLockElement || !does()) return;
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
  let asked2 = 0;
  const read = () => {
    if (asked2 && Date.now() - asked2 < 6e4) return;
    asked2 = Date.now();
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
        const at3 = o.scores.standingOf(b.id, pubkey);
        if (at3) out.push(`${b.title}: ${o.scores.words(b.id, at3.score)}, ${ordinal(at3.rank)} of ${at3.of} here`);
      }
      const held = o.achievements?.heldBy(pubkey) ?? [];
      if (held.length) out.push(`Shows ${held.length} of ${o.achievements.list.length} achievements here: ${someOf(held.map((a) => a.title))}`);
      return out;
    },
    onChange(fn) {
      watchers.add(fn);
      return () => void watchers.delete(fn);
    }
  };
}

// packages/sdk/src/achievements.ts
import { achievementsIn, cleanAchievementId, DEFAULT_RELAYS as DEFAULT_RELAYS10, publishEvent as publishEvent6, queryRelays as queryRelays9, ACHIEVEMENT_KIND, worldCoordinate as worldCoordinate3 } from "@nswp/core";
function createAchievements(opts) {
  const world = worldCoordinate3(opts.world);
  const now = opts.now ?? (() => Date.now());
  const query = opts.query ?? queryRelays9;
  const publish = opts.publish ?? publishEvent6;
  const usual = () => opts.relays ?? DEFAULT_RELAYS10;
  const list = opts.list.filter((a) => cleanAchievementId(a.id) && a.title);
  const one = (id) => list.find((a) => a.id === id) ?? null;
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
  const held = /* @__PURE__ */ new Map();
  const of = (who) => {
    const k = keyFor(who);
    if (!held.has(k)) {
      let kept2 = { earned: [], shown: [] };
      try {
        const read = JSON.parse(store?.getItem(k) ?? "{}");
        const ids = (v) => Array.isArray(v) ? v.filter((id) => !!cleanAchievementId(id)) : [];
        kept2 = { earned: ids(read?.earned), shown: ids(read?.shown) };
      } catch {
      }
      held.set(k, kept2);
    }
    return held.get(k);
  };
  const write = (who) => {
    try {
      store?.setItem(keyFor(who), JSON.stringify(of(who)));
    } catch {
    }
  };
  const earned = () => {
    const who = opts.hand.pubkey();
    const all = /* @__PURE__ */ new Set([...of(who).earned, ...who ? of(null).earned : []]);
    return list.filter((a) => all.has(a.id)).map((a) => a.id);
  };
  const ownRelays = (key) => relaysOf(key, { usual: usual(), mine: true, query, publish, now });
  let events = [];
  let asked2 = 0;
  let answered = false;
  return {
    list,
    earned,
    shown: () => of(opts.hand.pubkey()).shown.filter((id) => !!one(id)),
    earn(id) {
      const a = one(id);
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
      const own = await ownRelays(who);
      let done = 0;
      for (const id of waiting) {
        const a = one(id);
        const signed = await opts.hand.sign(world, id, a.title).catch(() => null);
        if (!signed) break;
        const sent2 = await sendWell(signed, { own, usual: usual(), publish, query, now }).catch(() => null);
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
      if (fresh || !asked2 || now() - asked2 >= 6e4) {
        asked2 = now();
        const got = await askWell({ kinds: [ACHIEVEMENT_KIND], "#a": [world], limit: 500 }, { own: [], usual: usual(), query, timeoutMs: 4e3, now }).catch(() => null);
        answered = !!got && Object.values(got.relays).some((said) => said === "eose");
        const byId = new Map([...events, ...got?.events ?? []].map((e) => [e.id, e]));
        events = [...byId.values()];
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
  let looking = false;
  const look = (fresh = false) => {
    if (looking) return;
    looking = true;
    void a.holders(fresh).catch(() => null).then((got) => {
      looking = false;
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
        if (!opts.signedIn() || guestHere(controls)) return signInFirst(controls, "Sign in to show what you have earned.");
        const done = await a.show();
        controls.say(done.said);
        look(true);
        refresh();
      }
    });
    if (holders === void 0) look();
    for (const one of a.list) {
      const mine = earned.includes(one.id);
      const h = holders?.get(one.id);
      const title = one.hidden && !mine ? "Something not yet found" : one.title;
      const about = one.hidden && !mine ? "" : one.about ? `: ${one.about}` : "";
      const others = h ? h.holders - (h.mine ? 1 : 0) : 0;
      const held = others > 0 ? ` Shown by ${others === 1 ? "1 other" : `${others} others`}${h.known.length ? `, ${h.known.length} you follow` : ""}.` : "";
      add({
        id: `achievements-${one.id}`,
        icon: mine ? "check" : "step",
        on: () => mine,
        label: `${title}${about}.${held}`.replace(/\.\./g, "."),
        act: () => controls.say(mine ? `You earned "${one.title}"${out.includes(one.id) ? ", and it is shown as yours" : ". It is kept on this device until you show it"}.` : one.hidden ? "Not found yet." : `Not earned yet: ${one.about ?? one.title}.`)
      });
    }
  };
  let drawing = false;
  const soon2 = () => {
    if (drawing) return;
    drawing = true;
    queueMicrotask(() => {
      drawing = false;
      refresh();
    });
  };
  a.onChange(soon2);
  a.onEarn((one) => {
    controls.say(`Achievement: ${one.title}. It is kept on this device. Show it as yours from Achievements, in the menu.`);
    controls.signal("achievement");
  });
  refresh();
  return { refresh };
}

// packages/sdk/src/chamber.ts
import * as THREE32 from "three";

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
  const buttons = (c.buttons ?? []).slice(0, CARD.buttons).map((b) => ({ id: String(b.id), label: String(b.label), ...b.enabled === false ? { enabled: false } : {} }));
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
        buttons: card.buttons.map((b) => ({ id: b.id, label: b.label, enabled: b.enabled !== false, lead: card.lead === b.id })),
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
var S2 = SHEET_LOOK.text.size;
var LH2 = SHEET_LOOK.text.line;
var ADDRESS = 1.15;
var cardFont = (part, scale = 1) => part === "title" ? `600 ${1.3 * S2 * scale}px ${SHEET_LOOK.text.family}` : part === "address" ? `400 ${ADDRESS * S2 * scale}px ${SHEET_LOOK.text.mono}` : part === "button" ? `600 ${1.05 * S2 * scale}px ${SHEET_LOOK.text.family}` : `500 ${S2 * scale}px ${SHEET_LOOK.text.family}`;
function wrapWhole(measure, text, f, width) {
  const out = [];
  const fits = (s) => measure(s, f) <= width + 0.01;
  const breakWord = (word) => {
    const parts = [];
    let rest = word;
    while (rest && !fits(rest)) {
      let n = 1;
      while (n < rest.length && fits(rest.slice(0, n + 1))) n++;
      const soft = Math.max(...["/", ".", "?", "&", "="].map((c) => rest.slice(0, n).lastIndexOf(c)));
      let cut = soft > 0 && soft + 1 < n ? soft + 1 : n;
      while (cut > 1 && rest[cut - 1] === "-") cut--;
      if (rest[cut - 1] === "-") cut = n;
      parts.push(rest.slice(0, cut));
      rest = rest.slice(cut);
    }
    if (rest) parts.push(rest);
    return parts;
  };
  for (const para of String(text).split("\n")) {
    let line = "";
    for (const word of para.split(/ +/)) {
      const next = line ? `${line} ${word}` : word;
      if (fits(next)) {
        line = next;
        continue;
      }
      if (line) out.push(line);
      const pieces = breakWord(word);
      line = pieces.pop() ?? "";
      out.push(...pieces);
    }
    out.push(line);
  }
  return out;
}
function layCard2(m, countdown, measure) {
  const W4 = CARD.width;
  const P = CARD.pad;
  const inner = W4 - 2 * P;
  const boxes = [];
  const lineH = (f) => Number.parseFloat(f.split(" ")[1]) * LH2;
  if (m.stopLabel !== null) {
    const h = CARD.button + 2 * P;
    boxes.push({ id: "stop", kind: "stop", x: P, y: P, w: inner, h: CARD.button, lines: [m.stopLabel], enabled: true, scrolls: false });
    return { width: W4, height: h, view: { y: 0, h: 0 }, content: 0, boxes };
  }
  const card = m.card;
  if (!card) return { width: W4, height: 0, view: { y: 0, h: 0 }, content: 0, boxes };
  let y = 0;
  const text = (id, kind, words, f, extra = {}) => {
    const lines = wrapWhole(measure, words, f, inner);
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
      const lines = wrapWhole(measure, s.label, cardFont("label"), inner - 70);
      const h = Math.max(CARD.row, lines.length * lineH(cardFont("label")) + 16);
      boxes.push({ id: `switch:${s.id}`, kind: "switch", x: P, y, w: inner, h, lines, on: s.on, enabled: s.enabled !== false, scrolls: true });
      y += h + CARD.gap / 2;
    }
    for (const c of card.choices ?? []) {
      text(`label:${c.id}`, "label", c.label, cardFont("label"));
      y += 6;
      let x = P;
      for (const o of c.options) {
        const w = Math.min(inner, measure(o.label, cardFont("label")) + 32);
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
      foot.push({ id: `button:${b.id}`, kind: "button", x: P + i * (w + CARD.gap), y: fy, w, h: CARD.button, lines: wrapWhole(measure, b.label, cardFont("button"), w - 16), enabled: b.enabled !== false, lead: card.lead === b.id, scrolls: false });
    });
    fy += CARD.button + CARD.gap;
  }
  const footH = foot.length ? fy - CARD.gap + P : 0;
  const viewH = Math.min(content, CARD.most - footH);
  for (const b of foot) b.y += viewH;
  boxes.push(...foot);
  return { width: W4, height: viewH + footH, view: { y: 0, h: viewH }, content, boxes };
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
function drawCard2(g, L, o) {
  const k = o.scale;
  const A = rgb(o.accent);
  const I = rgb(o.ink);
  const Gl = rgb(o.glass);
  const Wn = rgb(o.warn);
  const acc = (a) => `rgba(${A}, ${a})`;
  const ink = (a) => `rgba(${I}, ${a})`;
  const R2 = SHEET_LOOK.row;
  const scroll = o.scroll ?? 0;
  const box = (x, y, w, h, r) => {
    g.beginPath();
    g.roundRect(x + 0.5, y + 0.5, w - 1, h - 1, r);
  };
  g.setTransform(k, 0, 0, k, 0, 0);
  g.clearRect(0, 0, L.width, L.height);
  box(0, 0, L.width, L.height, SHEET_LOOK.sheet.corners[0]);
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
    const lh = Number.parseFloat(f.split(" ")[1]) * LH2;
    const top = centre ? y - b.lines.length * lh / 2 : y;
    b.lines.forEach((l, i) => g.fillText(l, x, top + i * lh + (lh - Number.parseFloat(f.split(" ")[1])) / 2));
    g.textAlign = "left";
  };
  const drawBox2 = (b, y) => {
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
        return words(b, cardFont("label"), ink(0.9), b.x, y + b.h / 2 - LH2 * S2 / 2);
      default: {
        const primary = b.kind === "button" && b.lead;
        const on = b.on === true;
        box(b.x, y, b.w, b.h, R2.corners);
        g.fillStyle = acc((primary || on ? R2.primaryFill : hot ? R2.hoverFill : R2.fill) * faint + (hot && (primary || on) ? 0.08 : 0));
        g.fill();
        g.strokeStyle = acc((hot ? R2.hoverEdge : primary || on ? R2.primaryEdge : R2.edge * 2) * faint);
        g.stroke();
        const color = ink(faint * (on || primary || hot ? 1 : 0.88));
        if (b.kind === "switch") {
          words(b, cardFont("label"), color, b.x + R2.pad[1], y + b.h / 2 - b.lines.length * LH2 * S2 / 2);
          const sw = 44;
          const sh = 24;
          const sx = b.x + b.w - R2.pad[1] - sw;
          const sy = y + b.h / 2 - sh / 2;
          box(sx, sy, sw, sh, sh / 2);
          g.fillStyle = on ? acc(0.85 * faint) : ink(0.18 * faint);
          g.fill();
          g.beginPath();
          g.arc(on ? sx + sw - sh / 2 : sx + sh / 2, sy + sh / 2, sh / 2 - 3, 0, Math.PI * 2);
          g.fillStyle = ink(faint);
          g.fill();
          return;
        }
        if (b.kind === "page") {
          words(b, cardFont("label"), color, b.x + R2.pad[1], y + b.h / 2 - LH2 * S2 / 2);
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
  for (const b of L.boxes) if (b.scrolls) drawBox2(b, b.y - scroll);
  g.restore();
  for (const b of L.boxes) if (!b.scrolls) drawBox2(b, b.y);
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
function laySign(measure, lines) {
  const font2 = (px, bold = false) => `${bold ? "bold " : ""}${px}px system-ui, sans-serif`;
  const [title = "", address = "", note = ""] = lines;
  const rowsOf = (text, px, bold, alpha2) => text ? wrapWhole(measure, text, font2(px, bold), SIGN.across).map((t) => ({ text: t, px, bold, alpha: alpha2 })) : [];
  const room2 = SIGN.h - 2 * SIGN.pad;
  const tall = (rs) => rs.reduce((h, r) => h + r.px * 1.18, 0);
  let rows = [];
  search: for (const tp of SIGN.title) {
    const titleRows = rowsOf(title, tp, true, 1);
    for (const ap of SIGN.address) {
      const addressRows = rowsOf(address, ap, false, 0.82);
      const all = [...titleRows, ...addressRows, ...rowsOf(note, SIGN.note, false, 0.7)];
      if (tall(all) <= room2) {
        rows = all;
        break search;
      }
      rows = [...titleRows, ...addressRows];
      if (tall(rows) <= room2) break search;
    }
  }
  const step = Math.min(1.18, room2 / Math.max(1, rows.reduce((h, r) => h + r.px, 0)));
  let y = (SIGN.h - rows.reduce((h, r) => h + r.px * step, 0)) / 2;
  return rows.map((r) => {
    const at3 = y + r.px * step / 2;
    y += r.px * step;
    return { ...r, y: at3 };
  });
}
function signTexture(lines, color) {
  const canvas = document.createElement("canvas");
  canvas.width = SIGN.w;
  canvas.height = SIGN.h;
  const g = canvas.getContext("2d");
  g.fillStyle = "rgba(6,9,14,0.92)";
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.fillStyle = color;
  g.textAlign = "center";
  g.textBaseline = "middle";
  const measure = (t, f) => {
    g.font = f;
    return g.measureText(t).width;
  };
  for (const r of laySign(measure, lines)) {
    g.font = `${r.bold ? "bold " : ""}${r.px}px system-ui, sans-serif`;
    g.globalAlpha = r.alpha;
    g.fillText(r.text, SIGN.w / 2, r.y);
  }
  const texture = new THREE32.CanvasTexture(canvas);
  texture.colorSpace = THREE32.SRGBColorSpace;
  return texture;
}
function createChamber(accent, opts = {}) {
  const light = new THREE32.Color(accent);
  const metal = createAlloy(light, { gloss: 0.5, speed: 0.9 });
  const builder = () => {
    const b = new MeshBuilder().at();
    b.tone = new THREE32.Color(1317668);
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
    wallShape.at([Math.sin(a) * reach, 0, -Math.cos(a) * reach], -THREE32.MathUtils.radToDeg(a));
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
  const sign = new THREE32.Mesh(new THREE32.PlaneGeometry(DOOR_W * 0.94, DOOR_W * 0.94 * (384 / 1024)), new THREE32.MeshBasicMaterial({ transparent: true }));
  sign.position.set(0, DOOR_H + (H2 - DOOR_H) / 2, -reach + 0.085);
  const rising = new THREE32.Group();
  rising.add(walls, ...leaves, sign);
  const clear = new THREE32.Mesh(new THREE32.BufferGeometry().setAttribute("position", new THREE32.BufferAttribute(new Float32Array(9), 3)), new THREE32.MeshBasicMaterial({ colorWrite: false, depthWrite: false, depthTest: false }));
  clear.frustumCulled = false;
  clear.renderOrder = CHAMBER_ORDER;
  clear.onBeforeRender = (renderer) => renderer.clearDepth();
  for (const part of [floor, walls, lid, ...leaves]) part.renderOrder = CHAMBER_ORDER + 1;
  sign.renderOrder = CHAMBER_ORDER + 1.3;
  const depthOnly = (depth, o) => new THREE32.ShaderMaterial({ vertexShader: "void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: `void main() { gl_FragDepth = ${depth}; gl_FragColor = vec4(0.0); }`, colorWrite: false, depthTest: true, depthFunc: THREE32.AlwaysDepth, depthWrite: true, side: THREE32.DoubleSide, ...o });
  const nearest2 = depthOnly("0.0", {});
  const farthest = depthOnly("1.0", { transparent: true });
  const real = new THREE32.MeshBasicMaterial({ colorWrite: false, transparent: true, side: THREE32.DoubleSide });
  const shutOut = [];
  for (const part of [floor, walls, lid, ...leaves]) {
    for (const [material, order] of [[nearest2, SHUT_ORDER], [farthest, CHAMBER_ORDER + 1.1], [real, CHAMBER_ORDER + 1.2]]) {
      const pass = new THREE32.Mesh(part.geometry, material);
      pass.renderOrder = order;
      pass.frustumCulled = false;
      part.add(pass);
      shutOut.push(pass);
    }
  }
  const group = new THREE32.Group();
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
      const material = sign.material;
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
      sign.geometry.dispose();
      sign.material.map?.dispose();
      sign.material.dispose();
    }
  };
}
var RISE = 0.45;
var OPEN = 0.9;
var SINK = 1.1;
var DWELL = 0.7;
function createCrossing(o) {
  let chamber = null;
  let state = "none";
  let since = 0;
  let ready = true;
  let hold;
  let shut = null;
  const moves = () => o.motion?.() ?? true;
  const at3 = new THREE32.Vector3();
  const facing2 = new THREE32.Vector3();
  const place = () => {
    chamber?.dispose();
    const made2 = createChamber(o.accent, o.textColor ? { textColor: o.textColor } : {});
    o.camera.getWorldPosition(at3);
    o.camera.getWorldDirection(facing2);
    made2.group.position.set(at3.x, 0, at3.z);
    made2.group.rotation.y = Math.atan2(-facing2.x, -facing2.z);
    o.scene.add(made2.group);
    chamber = made2;
    return made2;
  };
  const usual = /* @__PURE__ */ new Map();
  const keepInSight = (on) => {
    if (on) {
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
    state = next;
    since = 0;
    keepInSight(next !== "none");
  };
  const model = createCardModel();
  const now = () => performance.now();
  const K = 2;
  const METRES = 0.8 / CARD.width;
  let cardMesh = null;
  let canvas = null;
  let laid = null;
  let drawn3 = "";
  let hot = null;
  let aimed = false;
  let scroll = 0;
  const measurer = () => {
    const g = (canvas ??= document.createElement("canvas")).getContext("2d");
    return (text, font2) => {
      g.font = font2;
      return g.measureText(text).width;
    };
  };
  const countdownNow = () => model.read(now())?.countdown ?? null;
  const roomForCard = (title, address) => {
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
      const material = new THREE32.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false });
      cardMesh = new THREE32.Mesh(new THREE32.PlaneGeometry(1, 1), material);
      cardMesh.name = "nswp-crossing-card";
      cardMesh.renderOrder = CHAMBER_ORDER + 1;
      o.scene.add(cardMesh);
    }
    o.camera.getWorldPosition(at3);
    o.camera.getWorldDirection(facing2);
    const turn3 = chamber ? chamber.group.rotation.y : Math.atan2(-facing2.x, -facing2.z);
    const ahead = new THREE32.Vector3(0, 0, -1).applyAxisAngle(new THREE32.Vector3(0, 1, 0), turn3);
    const middle = chamber ? chamber.group.position : at3;
    cardMesh.position.set(middle.x + ahead.x * CROSSING_HOLD.away, Math.max(0.9, at3.y - 0.12), middle.z + ahead.z * CROSSING_HOLD.away);
    cardMesh.rotation.set(0, turn3, 0);
    cardTurn = turn3;
    following = false;
    cardMesh.visible = true;
    drawn3 = "";
  };
  let cardTurn = 0;
  let following = false;
  const onFloor = new THREE32.Vector3();
  const rigWas = new THREE32.Vector3();
  let rigKnown = false;
  let outside = false;
  const keepInside = () => {
    const rig = o.camera.parent;
    if (!rig || rig === o.scene) return;
    const rigNow = rig.getWorldPosition(onFloor.clone());
    const moved = rigKnown ? rigNow.clone().sub(rigWas) : new THREE32.Vector3();
    rigWas.copy(rigNow);
    rigKnown = true;
    outside = false;
    if (!chamber || !model.up) return;
    o.camera.getWorldPosition(at3);
    const middle = chamber.group.position;
    const dx = at3.x - middle.x;
    const dz = at3.z - middle.z;
    const far = hypot13(dx, dz);
    if (far <= CROSSING_HOLD.inside) return;
    const own = hypot13(dx - moved.x, dz - moved.z);
    const most = Math.max(CROSSING_HOLD.inside, own);
    if (far > most + 1e-6 && (moved.x || moved.z)) {
      const back = (far - most) / far;
      onFloor.set(at3.x - dx * back, at3.y, at3.z - dz * back);
      const parent = rig.parent;
      if (parent) {
        parent.updateWorldMatrix(true, false);
        const from = parent.worldToLocal(at3.clone());
        const to = parent.worldToLocal(onFloor.clone());
        rig.position.add(to.sub(from));
      } else rig.position.add(onFloor.clone().sub(at3));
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
      const look = o.look?.() ?? { accent: String(o.accent), ink: o.textColor ?? "#eef5fb", glass: "#0a1018", warn: "#ff7566" };
      g.fillStyle = look.glass;
      g.beginPath();
      g.roundRect?.(0, 0, 640, 80, 22);
      g.fill();
      g.fillStyle = look.warn;
      g.font = "bold 40px system-ui, sans-serif";
      g.textAlign = "center";
      g.textBaseline = "middle";
      g.fillText("Step back into the chamber", 320, 42, 600);
      const map = new THREE32.CanvasTexture(c);
      map.colorSpace = THREE32.SRGBColorSpace;
      backLine = new THREE32.Mesh(new THREE32.PlaneGeometry(0.56, 0.07), new THREE32.MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false }));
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
    o.camera.getWorldPosition(at3);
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
    const ahead = new THREE32.Vector3(0, 0, -1).applyAxisAngle(new THREE32.Vector3(0, 1, 0), cardTurn);
    const k = dt > 0 ? 1 - Math.exp(-CROSSING_HOLD.ease * dt) : 1;
    const x = at3.x + ahead.x * CROSSING_HOLD.away;
    const z = at3.z + ahead.z * CROSSING_HOLD.away;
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
    laid = layCard2(model, countdown, measurer());
    scroll = Math.max(0, Math.min(scroll, laid.content - laid.view.h));
    const key = `${model.version}|${hot}|${Math.round(scroll)}|${countdown}`;
    if (key === drawn3) return;
    drawn3 = key;
    const c = canvas ??= document.createElement("canvas");
    c.width = Math.ceil(laid.width * K);
    c.height = Math.max(1, Math.ceil(laid.height * K));
    const look = o.look?.() ?? { accent: String(o.accent), ink: o.textColor ?? "#eef5fb", glass: "#0a1018", warn: "#ff7566" };
    drawCard2(c.getContext("2d"), laid, { scale: K, ...look, accent: typeof look.accent === "string" && look.accent.startsWith("#") ? look.accent : "#ffb65c", hot, scroll });
    const material = cardMesh.material;
    material.map?.dispose();
    material.map = new THREE32.CanvasTexture(c);
    material.map.colorSpace = THREE32.SRGBColorSpace;
    material.needsUpdate = true;
    cardMesh.scale.set(laid.width * METRES, laid.height * METRES, 1);
  };
  const stickScroll = (dt) => {
    if (!aimed || !laid || laid.content <= laid.view.h) return;
    let y = 0;
    for (const source of o.session?.()?.inputSources ?? []) {
      const axes = source.gamepad?.axes ?? [];
      const v = axes[3] ?? axes[1] ?? 0;
      if (Math.abs(v) > Math.abs(y)) y = v;
    }
    if (Math.abs(y) < 0.2) return;
    scroll += y * dt * 700;
  };
  const ray = new THREE32.Raycaster();
  const cardY = (raycaster) => {
    if (!cardMesh?.visible || !laid) return null;
    ray.ray.copy(raycaster.ray);
    const hit = ray.intersectObject(cardMesh, false)[0];
    return hit?.uv ? (1 - hit.uv.y) * laid.height : null;
  };
  const scrolls = () => !!laid && laid.content > laid.view.h;
  const DRAG_PX = 8;
  const drags = /* @__PURE__ */ new Map();
  return {
    get state() {
      return state;
    },
    arrive(a) {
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
      keepInside();
      followHead(dt);
      showBackLine();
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
      const asked2 = model.ask(card, now());
      if (!cardMesh?.visible) {
        scroll = 0;
        standCard();
      }
      paintCard();
      return asked2;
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
      if (chamber && (state === "leaving" || state === "shut")) {
        ready = true;
        hold = void 0;
        enter("opening");
      }
    },
    read() {
      const r = model.read(now());
      if (!r) return null;
      const [title = "", address = "", note = ""] = chamber && state !== "none" ? chamber.saying : [];
      return { ...r, sign: { title, address, note } };
    },
    pick(raycaster) {
      if (!cardMesh?.visible || !laid || !model.up) return null;
      ray.ray.copy(raycaster.ray);
      const hit = ray.intersectObject(cardMesh, false)[0];
      if (!hit?.uv) return null;
      const target = cardAt(laid, hit.uv.x * laid.width, (1 - hit.uv.y) * laid.height, scroll);
      return target ? `card:${target}` : null;
    },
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
      const middle = cardMesh.getWorldPosition(new THREE32.Vector3());
      const size = new THREE32.Vector3();
      cardMesh.getWorldScale(size);
      o.camera.getWorldPosition(at3);
      const r = (n) => Math.round(n * 1e3) / 1e3;
      return { at: middle.toArray().map(r), size: [r(size.x), r(size.y)], away: r(middle.distanceTo(at3)), scroll: Math.round(scroll), scrollsTo: laid ? Math.max(0, Math.round(laid.content - laid.view.h)) : 0 };
    },
    whereIs(target) {
      const b = laid?.boxes.find((x) => x.id === target);
      if (!b || !cardMesh?.visible || !laid) return null;
      const y = b.scrolls ? b.y - scroll : b.y;
      const local3 = new THREE32.Vector3((b.x + b.w / 2) / laid.width - 0.5, 0.5 - (y + b.h / 2) / laid.height, 0);
      cardMesh.updateWorldMatrix(true, false);
      return cardMesh.localToWorld(local3).toArray().map((n) => Math.round(n * 1e3) / 1e3);
    },
    dispose() {
      chamber?.dispose();
      chamber = null;
      state = "none";
      keepInSight(false);
      model.dismiss();
      cardMesh?.material.map?.dispose();
      cardMesh?.material.dispose();
      cardMesh?.geometry.dispose();
      cardMesh?.removeFromParent();
      cardMesh = null;
      backLine?.material.map?.dispose();
      backLine?.material.dispose();
      backLine?.geometry.dispose();
      backLine?.removeFromParent();
      backLine = null;
    }
  };
}

// packages/sdk/src/camera.ts
import * as THREE33 from "three";
import { docentScreens as docentScreens3 } from "@nswp/core";
function draw(renderer, scene, camera, opts) {
  const width = Math.round(opts.width ?? 1920);
  const height = Math.round(opts.height ?? 1080);
  const hidden = (opts.hide ?? []).filter((o) => o.visible);
  const xrWasEnabled = renderer.xr.enabled;
  const previousTarget = renderer.getRenderTarget();
  const target = new THREE33.WebGLRenderTarget(width, height, { samples: 4 });
  target.texture.colorSpace = THREE33.SRGBColorSpace;
  const eye = new THREE33.PerspectiveCamera(camera.fov, width / height, camera.near, camera.far);
  camera.updateWorldMatrix(true, false);
  camera.matrixWorld.decompose(eye.position, eye.quaternion, eye.scale);
  eye.updateMatrixWorld(true);
  const pixels = new Uint8Array(width * height * 4);
  try {
    for (const o of hidden) o.visible = false;
    renderer.xr.enabled = false;
    renderer.setRenderTarget(target);
    renderer.clear();
    renderer.render(scene, eye);
    renderer.readRenderTargetPixels(target, 0, 0, width, height, pixels);
  } finally {
    for (const o of hidden) o.visible = true;
    renderer.xr.enabled = xrWasEnabled;
    renderer.setRenderTarget(previousTarget);
    target.dispose();
  }
  return { pixels, width, height };
}
async function toJpeg(drawn3, quality = 0.92) {
  const { pixels, width, height } = drawn3;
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
async function takeSelfie(renderer, scene, head2, look, opts = {}) {
  head2.updateWorldMatrix(true, false);
  const at3 = new THREE33.Vector3();
  const facing2 = new THREE33.Quaternion();
  head2.matrixWorld.decompose(at3, facing2, new THREE33.Vector3());
  const ahead = new THREE33.Vector3(0, 0, -1).applyQuaternion(facing2).setY(0);
  if (ahead.lengthSq() < 1e-6) ahead.set(0, 0, -1);
  ahead.normalize();
  const docent = await docentFile() ? createDocent(look) : null;
  let figure = null;
  if (docent) {
    docent.head.position.copy(at3);
    docent.head.quaternion.setFromEuler(new THREE33.Euler(0, Math.atan2(-ahead.x, -ahead.z), 0, "YXZ"));
    const me = opts.docent ?? {};
    const hat = me.hat?.() ?? null;
    if (hat) docent.wear(hat, { still: () => true });
    if (me.size) docent.setSize(me.size);
    for (let i = 0; i < 3; i++) docent.step(1 / 60, 0);
    const chosen = typeof look === "string" ? { eye: "picture", chest: "banner" } : look;
    const { eye: eye2, chest } = docentScreens3(chosen, { picture: me.picture, banner: me.banner, face: me.face }, Date.now());
    const [face, banner, chestPicture] = await Promise.all([
      eye2.shows === "picture" && me.picture ? loadPictureDots(me.picture, 24, 24) : null,
      chest.shows === "banner" && me.banner ? loadPictureDots(me.banner, 36, 24) : null,
      chest.shows === "picture" && me.picture ? loadPictureDots(me.picture, 36, 24) : null
    ]);
    docent.setFace(eye2.shows === "emoji" ? emojiDots(eye2.emoji) : face);
    docent.setChest(chest.shows === "emoji" ? emojiDots(chest.emoji, CHEST_DOTS) : banner ?? chestPicture);
    figure = docent;
  }
  if (figure) scene.add(figure.group);
  const eye = new THREE33.PerspectiveCamera(58, 1, 0.05, head2.far);
  eye.position.copy(at3).addScaledVector(ahead, opts.reach ?? 1.7);
  eye.position.y = at3.y + 0.08;
  eye.lookAt(at3.x, at3.y - 0.22, at3.z);
  let drawn3;
  try {
    drawn3 = draw(renderer, scene, eye, { width: 1600, height: 1200, ...opts });
  } finally {
    if (figure) {
      scene.remove(figure.group);
      figure.dispose();
    }
  }
  return toJpeg(drawn3, opts.quality);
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
import * as THREE34 from "three";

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
    const at3 = this.point;
    const picked = await this.timed(v.match({ said: words, options: shown2 }));
    if (this.point !== at3) return this.point === null ? null : this.view();
    if (picked !== null && picked >= 0 && picked < this.shown.length)
      return this.choose(picked);
    const reply = await this.timed(
      v.chat({
        said: words,
        attitude: this.attitude,
        lastLine: this.lineAt(at3).text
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
var ENDED_STAYS_S = 3;
function lineSeconds(text) {
  const n = text.replace(/\s+/g, " ").trim().length;
  return Math.min(6, Math.max(0.8, n / 15));
}
var TALK_PANEL = { wide: 0.62, far: 1.05, phoneFar: 0.78, below: 0.14, beside: 0.46, underFace: 0.06 };
var TALK_HINT = {
  intense: "\u2191 \u2193 or the wheel, then F to say it",
  casual: "Click a line, or \u2191 \u2193 and F. Esc leaves",
  touch: "Tap a line",
  headset: "Point at a line and pull the trigger"
};
var BYE = /^(good)?bye\b|^farewell|^see you/i;
function talkLines(turn3) {
  const own = turn3 && !turn3.ended ? turn3.options.map((x) => x.say) : [];
  const lines = own.some((l) => BYE.test(l)) ? own : [...own, "Goodbye."];
  return { lines, own: own.length };
}
function talkHeardFrom(camera, who) {
  const ear = camera.getWorldPosition(new THREE34.Vector3());
  const to = who.getWorldPosition(new THREE34.Vector3()).sub(ear);
  to.y = 0;
  if (to.lengthSq() < 0.09) return { pan: 0, gain: 1 };
  const right = new THREE34.Vector3(1, 0, 0).applyQuaternion(camera.getWorldQuaternion(new THREE34.Quaternion()));
  right.y = 0;
  if (right.lengthSq() < 1e-6) return { pan: 0, gain: 1 };
  const pan = right.normalize().dot(to.normalize());
  return { pan: Math.round(Math.max(-1, Math.min(1, pan)) * 1e3) / 1e3, gain: 1 };
}
var PX2 = 2;
var W3 = SHEET_LOOK.sheet.narrow;
var PAD3 = 16;
var ROW = SHEET_LOOK.row.height;
var GAP2 = SHEET_LOOK.rows.gap;
var ORDER = 25;
function alpha(css2, a) {
  const c = new THREE34.Color(css2);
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
  const panel = new THREE34.Group();
  panel.name = "nswp-talk";
  panel.visible = false;
  o.parent.add(panel);
  const material = new THREE34.MeshBasicMaterial({ transparent: true, depthTest: false, depthWrite: false });
  const sheet = new THREE34.Mesh(new THREE34.PlaneGeometry(1, 1), material);
  sheet.renderOrder = ORDER;
  panel.add(sheet);
  const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
  const g = canvas?.getContext("2d") ?? null;
  let texture = null;
  let rows = [];
  const hit = new THREE34.MeshBasicMaterial({ visible: false });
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
  let open = false;
  let openedAt = -Infinity;
  let endsIn = 0;
  let menuUp = false;
  let lineMeans = null;
  const placedFrom = new THREE34.Vector3(Infinity, 0, 0);
  const eyes = new THREE34.Vector3();
  const there = new THREE34.Vector3();
  const now = () => typeof performance !== "undefined" ? performance.now() : Date.now();
  const way = () => o.presenting() ? "headset" : controls.moving();
  const shown2 = (line) => o.show ? o.show(line) : line;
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
    const hint = TALK_HINT[way()];
    const textW = W3 - PAD3 * 2;
    let theirs = [];
    const font2 = (size, weight = 400) => `${weight} ${size}px ${SHEET_LOOK.text.family}`;
    if (g) {
      g.font = font2(17);
      theirs = wrap(g, shown2(said || turn3?.says || "\u2026"), textW, 5);
    } else theirs = [shown2(said || turn3?.says || "\u2026")];
    const top = PAD3 + 18 + 8;
    const lineH = 23;
    const rowsTop = top + theirs.length * lineH + 12;
    const height = Math.ceil(rowsTop + lines.length * (ROW + GAP2) + 8 + 18 + PAD3);
    if (g && canvas) {
      canvas.width = W3 * PX2;
      canvas.height = height * PX2;
      g.setTransform(PX2, 0, 0, PX2, 0, 0);
      g.clearRect(0, 0, W3, height);
      const box = (x, y, w, h, r) => {
        g.beginPath();
        g.roundRect(x, y, w, h, r);
      };
      box(0.5, 0.5, W3 - 1, height - 1, SHEET_LOOK.sheet.corners[0]);
      g.fillStyle = alpha(t.glass, 0.88);
      g.fill();
      g.strokeStyle = alpha(t.ink, SHEET_LOOK.glass.edge);
      g.lineWidth = 1;
      g.stroke();
      g.fillStyle = t.accent;
      g.fillRect(SHEET_LOOK.sheet.corners[0], 0, W3 - SHEET_LOOK.sheet.corners[0] * 2, SHEET_LOOK.sheet.top.line);
      g.textBaseline = "middle";
      g.font = font2(12, 700);
      g.fillStyle = t.accent;
      g.fillText(o.name.toUpperCase().slice(0, 40), PAD3, PAD3 + 9);
      g.font = font2(17);
      g.fillStyle = t.ink;
      theirs.forEach((l, i) => g.fillText(l, PAD3, top + i * lineH + lineH / 2));
      g.font = font2(15);
      lines.forEach((l, i) => {
        const y = rowsTop + i * (ROW + GAP2);
        const on = i === marked;
        box(PAD3, y, textW, ROW, SHEET_LOOK.row.corners);
        g.fillStyle = on ? alpha(t.accent, SHEET_LOOK.row.primaryFill) : alpha(t.ink, SHEET_LOOK.row.fill);
        g.fill();
        g.strokeStyle = on ? alpha(t.accent, SHEET_LOOK.row.primaryEdge) : alpha(t.ink, SHEET_LOOK.row.edge);
        g.stroke();
        g.fillStyle = t.accent;
        if (on) g.fillText("\u25B8", PAD3 + 10, y + ROW / 2);
        g.fillStyle = t.ink;
        const words = wrap(g, l, textW - 40, 1)[0] ?? "";
        g.fillText(words, PAD3 + 28, y + ROW / 2);
      });
      g.font = font2(12);
      g.fillStyle = alpha(t.ink, 0.6);
      g.fillText(hint, PAD3, height - PAD3 - 9);
      if (!texture || texture.image !== canvas || texture.userData.h !== canvas.height) {
        texture?.dispose();
        texture = new THREE34.CanvasTexture(canvas);
        texture.colorSpace = THREE34.SRGBColorSpace;
        texture.userData = { h: canvas.height };
        material.map = texture;
        material.needsUpdate = true;
      } else texture.needsUpdate = true;
    }
    const perPx = TALK_PANEL.wide / W3;
    const grew = Math.abs(sheet.scale.y - height * perPx) > 1e-4;
    sheet.scale.set(TALK_PANEL.wide, height * perPx, 1);
    if (grew && open) place(true);
    view = { open, name: o.name, says: shown2(said || turn3?.says || ""), lines, marked, hint, way: way() };
    const key = `${height}
${lines.join("\n")}`;
    if (key === rowsKey) return;
    rowsKey = key;
    for (const r of rows) r.removeFromParent(), r.geometry.dispose();
    rows = lines.map((_, i) => {
      const mesh = new THREE34.Mesh(new THREE34.PlaneGeometry(textW * perPx, ROW * perPx), hit);
      mesh.name = `nswp-talk-line-${i}`;
      const y = rowsTop + i * (ROW + GAP2) + ROW / 2;
      mesh.position.set(0, (height / 2 - y) * perPx, 2e-3);
      panel.add(mesh);
      return mesh;
    });
    sayLines();
  };
  let rowsKey = "";
  let view = { open: false, name: o.name, says: "", lines: [], marked: 0, hint: "", way: "casual" };
  const sayLines = () => {
    lineMeans?.done();
    lineMeans = controls.means([{ meaning: "interact", says: "Say this", things: rows }]);
    lineMeans.on("interact", (v, thing) => {
      const i = rows.indexOf(thing);
      if (v === true && i >= 0 && now() - openedAt >= OPENING_MS) sayLine(i);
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
    marked = 0;
    if (!turn3) return close();
    if (turn3.ended) endsIn = ENDED_STAYS_S;
    draw2();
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
  const stopMenu = controls.onSignal((name) => {
    if (name === "menuOpen") menuUp = true;
    else if (name === "menuClose") menuUp = false;
  });
  const listen = (on) => {
    if (typeof addEventListener !== "function") return;
    if (on) {
      addEventListener("keydown", onKey, true);
      addEventListener("wheel", onWheel, { capture: true, passive: true });
    } else {
      removeEventListener("keydown", onKey, true);
      removeEventListener("wheel", onWheel, { capture: true });
    }
  };
  const ray = new THREE34.Raycaster();
  const ahead = () => {
    ray.setFromCamera(new THREE34.Vector2(0, 0), o.camera);
    const met = ray.intersectObject(o.who, true)[0];
    return !!met && met.distance <= MEAN_REACH + 0.75;
  };
  const useMeans = controls.means([{ meaning: "use", says: (o.says ?? `Talk to ${o.name}`).slice(0, 60), things: [o.who] }]);
  useMeans.on("use", (v, thing) => {
    if (v !== true || open) return;
    if (thing === o.who || thing === void 0 && controls.moving() === "intense" && !o.presenting() && ahead()) openIt();
  });
  const forward2 = new THREE34.Vector3(), rightward = new THREE34.Vector3(), orientation = new THREE34.Quaternion();
  let placedAspect = 0, side = 1;
  const place = (force = false) => {
    o.camera.getWorldPosition(eyes);
    const cam = o.camera;
    const aspect = cam.isPerspectiveCamera ? cam.aspect : 0;
    if (o.frameReplies && cam.isPerspectiveCamera && !o.presenting()) {
      cam.getWorldQuaternion(orientation);
      const halfHeight = Math.tan(THREE34.MathUtils.degToRad(cam.fov) / 2);
      const halfWidth = halfHeight * aspect;
      const far2 = Math.max(
        way() === "touch" ? TALK_PANEL.phoneFar : TALK_PANEL.far,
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
    const to = new THREE34.Vector3(there.x - eyes.x, 0, there.z - eyes.z);
    if (to.lengthSq() < 1e-6) o.camera.getWorldDirection(to).setY(0);
    to.normalize();
    const right = new THREE34.Vector3(-to.z, 0, to.x);
    let far = Math.min(way() === "touch" ? TALK_PANEL.phoneFar : TALK_PANEL.far, Math.max(0.5, Math.hypot(there.x - eyes.x, there.z - eyes.z) * 0.7));
    let beside = TALK_PANEL.beside;
    if (cam.isPerspectiveCamera && !o.presenting()) {
      const halfView = Math.tan(THREE34.MathUtils.degToRad(cam.fov) / 2) * cam.aspect * 0.92;
      const half = TALK_PANEL.wide / 2;
      if (half > far * halfView) far = half / halfView;
      beside = Math.max(0, Math.min(beside, far * halfView - half));
    }
    const at3 = eyes.clone().addScaledVector(to, far).addScaledVector(right, beside);
    at3.y = eyes.y - TALK_PANEL.below;
    if (beside < TALK_PANEL.beside - 1e-3) at3.y = Math.min(at3.y, eyes.y - TALK_PANEL.underFace - sheet.scale.y / 2);
    panel.parent?.updateWorldMatrix(true, false);
    const local3 = panel.parent ? panel.parent.worldToLocal(at3.clone()) : at3;
    panel.position.copy(local3);
    panel.lookAt(eyes.x, at3.y, eyes.z);
  };
  const openIt = () => {
    const r = runnerOf();
    if (!r || open) return open;
    open = true;
    openedAt = now();
    said = "";
    marked = 0;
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
      if (view.way !== way()) draw2();
      place();
    },
    describe: () => ({ ...view, lines: [...view.lines] }),
    whereIs(line) {
      if (!open) return null;
      const i = typeof line === "number" ? line : view.lines.indexOf(line);
      const r = rows[i];
      if (!r) return null;
      r.updateWorldMatrix(true, false);
      const p = r.getWorldPosition(new THREE34.Vector3());
      return [p.x, p.y, p.z];
    },
    dispose() {
      close();
      useMeans.done();
      stopMenu();
      panel.removeFromParent();
      for (const r of rows) r.geometry.dispose();
      sheet.geometry.dispose();
      material.dispose();
      hit.dispose();
      texture?.dispose();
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
  const faceTarget = new THREE35.WebGLRenderTarget(Math.min(2048, width / 2), Math.min(2048, width / 2), { type: THREE35.HalfFloatType });
  const faceCamera = new THREE35.PerspectiveCamera(90, 1, 0.05, 700);
  faceCamera.position.copy(position);
  let painter = null;
  try {
    for (const o of hidden) o.visible = false;
    scene.fog = null;
    renderer.xr.enabled = false;
    painter = paintPanorama(renderer, width);
    PANORAMA_VIEWS.forEach((view, i) => {
      faceCamera.up.fromArray(view.up);
      faceCamera.lookAt(position.clone().add(new THREE35.Vector3().fromArray(view.forward)));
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
  const texture = new THREE35.Texture(image);
  texture.colorSpace = THREE35.SRGBColorSpace;
  texture.wrapS = THREE35.RepeatWrapping;
  texture.generateMipmaps = false;
  texture.minFilter = THREE35.LinearFilter;
  texture.magFilter = THREE35.LinearFilter;
  texture.needsUpdate = true;
  return texture;
}
var PORTAL_PICTURE_FADE_S = 0.4;
var PORTAL_WATER = { ripples: 8, rippleS: 2.5 };
var PORTAL_SOFT_WATER = { bend: 45e-4, light: 0.04, sparkle: 0.12 };
var noPicture = null;
var blank = () => {
  if (!noPicture) {
    noPicture = new THREE35.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
    noPicture.userData.shared = true;
    noPicture.needsUpdate = true;
  }
  return noPicture;
};
var fadeNow = (hold, a) => {
  const k = a.s <= 0 ? 1 : THREE35.MathUtils.clamp((hold.clock() - a.at) / a.s, 0, 1);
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
  if (!pano && fade === 0) uniform.value = blank();
  hold.material.uniforms.amount.value = amountNow(hold);
  hold.material.uniforms.softAmount.value = fadeNow(hold, hold.soft);
}
function portalPictureShown(window2, layer = "full") {
  const hold = waters.get(window2);
  return hold ? fadeNow(hold, layer === "soft" ? hold.soft : hold.amount) : null;
}
var waters = /* @__PURE__ */ new WeakMap();
function ripplePortal(window2, at3, strength = 1) {
  const hold = waters.get(window2);
  if (!hold || hold.material.uniforms.water.value < 0.5) return;
  window2.updateWorldMatrix(true, false);
  const local3 = window2.worldToLocal(at3.clone());
  const { min, max } = hold.box;
  const u = THREE35.MathUtils.clamp((local3.x - min.x) / Math.max(1e-6, max.x - min.x), 0, 1);
  const v = THREE35.MathUtils.clamp((local3.y - min.y) / Math.max(1e-6, max.y - min.y), 0, 1);
  const slots = hold.material.uniforms.ripples.value;
  slots[hold.next % PORTAL_WATER.ripples].set(u, v, hold.clock(), Math.max(0, Math.min(3, strength)));
  hold.next++;
}
function createPortalWindow(geometry, pano, opts = {}) {
  const reach = opts.reach ?? 1.5;
  if (!geometry.boundingBox) geometry.computeBoundingBox();
  const box = geometry.boundingBox.clone();
  const aspect = (box.max.x - box.min.x) / Math.max(1e-6, box.max.y - box.min.y);
  const water = (opts.surface ?? "water") === "water";
  const motion = opts.motion ?? (() => !prefersReducedMotion());
  const material = new THREE35.ShaderMaterial({
    uniforms: {
      pano: { value: pano ?? blank() },
      amount: { value: pano ? 1 : 0 },
      soft: { value: blank() },
      softAmount: { value: 0 },
      field: { value: new THREE35.Color(opts.field ?? 1915474) },
      mask: { value: opts.mask ?? null },
      useMask: { value: opts.mask ? 1 : 0 },
      toLocal: { value: new THREE35.Matrix3() },
      center: { value: new THREE35.Vector3() },
      reach: { value: Number.isFinite(reach) ? reach : 0 },
      flatPicture: { value: opts.picture === "flat" ? 1 : 0 },
      water: { value: water ? 1 : 0 },
      still: { value: 0 },
      time: { value: 0 },
      aspect: { value: aspect },
      rippleS: { value: PORTAL_WATER.rippleS },
      rippling: { value: 0 },
      ripples: { value: Array.from({ length: PORTAL_WATER.ripples }, () => new THREE35.Vector4(0, 0, -1e4, 0)) }
    },
    vertexShader: `varying vec3 vWorld; varying vec2 vUv;
      void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vWorld = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D pano; uniform float amount; uniform sampler2D soft; uniform float softAmount; uniform vec3 field; uniform sampler2D mask; uniform float useMask; uniform mat3 toLocal; uniform vec3 center; uniform float reach;
      uniform float flatPicture; uniform float water; uniform float still; uniform float time; uniform float aspect; uniform float rippleS; uniform float rippling;
      uniform vec4 ripples[${PORTAL_WATER.ripples}];
      varying vec3 vWorld; varying vec2 vUv;
      void main(){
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
          if (softAmount > 0.001 && amount < 0.999) colour = mix(colour, texture2D(soft, at).rgb, softAmount);
          if (amount > 0.001) colour = mix(colour, texture2D(pano, at).rgb, amount);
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
        gl_FragColor = vec4(colour, 1.0);
        #include <colorspace_fragment>
      }`,
    side: THREE35.DoubleSide
  });
  const mesh = new THREE35.Mesh(geometry, material);
  const rotation = new THREE35.Matrix4();
  const born = performance.now();
  const clock = () => (performance.now() - born) / 1e3;
  const hold = { material, clock, box, next: 0, amount: { from: pano ? 1 : 0, to: pano ? 1 : 0, at: 0, s: 0 }, soft: { from: 0, to: 0, at: 0, s: 0 } };
  waters.set(mesh, hold);
  mesh.onBeforeRender = () => {
    material.uniforms.amount.value = amountNow(hold);
    material.uniforms.softAmount.value = fadeNow(hold, hold.soft);
    rotation.extractRotation(mesh.matrixWorld);
    material.uniforms.toLocal.value.setFromMatrix4(rotation).invert();
    material.uniforms.center.value.setFromMatrixPosition(mesh.matrixWorld);
    const now = clock();
    material.uniforms.time.value = now;
    material.uniforms.still.value = motion() ? 0 : 1;
    material.uniforms.rippling.value = material.uniforms.ripples.value.some((r) => r.w > 0 && now - r.z >= 0 && now - r.z <= PORTAL_WATER.rippleS) ? 1 : 0;
  };
  return mesh;
}
function sceneOf(rig) {
  let root = rig;
  while (root.parent) root = root.parent;
  return root;
}
async function addViewControls(controls, d) {
  if (!controls.has("fresh")) controls.add(freshAction(controls, { busy: () => d.renderer.xr.isPresenting }));
  const xr = navigator.xr;
  const meter2 = startMeter({
    label: () => controls.view().title || location.hostname,
    kit: KIT_VERSION,
    stats: () => d.renderer.info.render,
    gl: d.renderer.getContext()
  });
  let supported = false;
  try {
    supported = xr ? await xr.isSessionSupported("immersive-vr") : false;
  } catch {
  }
  const presenting = () => d.renderer.xr.isPresenting;
  watchDocentView(d.renderer, d.camera);
  d.renderer.xr.addEventListener("sessionstart", () => d.hud?.setHidden(true));
  d.renderer.xr.addEventListener("sessionend", () => d.hud?.setHidden(false));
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
    const look = (_t, frame2) => {
      const space = d.renderer.xr.getReferenceSpace();
      const pose = space ? frame2.getViewerPose(space) : null;
      if (pose) return void d.onFaced?.(faceAsMeant(d.rig, pose.transform));
      if (++frames < FACE_FRAMES) session.requestAnimationFrame(look);
    };
    session.requestAnimationFrame(look);
  };
  const begin = async (session, carried = false, held = false) => {
    if (held) {
      let over = false;
      const gone = () => void (over = true);
      session.addEventListener("end", gone);
      await warmPrograms(d.renderer, sceneOf(d.rig), d.camera);
      session.removeEventListener("end", gone);
      if (over) return;
    }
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
      const held = takeArrival();
      const arrived = held ? await held : null;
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
  const back = (waiting) => {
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
    back,
    openFromHere: (open) => {
      answered();
      offer = offerHeadset(
        title(),
        () => {
          answered();
          const opened = open();
          if (opened.shown) back(opened.gone);
          else controls.say("Your browser didn't let BitLogin open. Allow this site to open windows, and press again.");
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
    {
      id: "vr",
      section: "view",
      icon: "vr",
      tone: "primary",
      hotbar: true,
      hidden: () => !supported,
      label: () => presenting() ? "Leave VR" : "Enter VR",
      short: "VR",
      act: async () => {
        if (presenting()) return void await d.renderer.xr.getSession()?.end();
        if (!pressedHere()) return launch();
        await enter();
      }
    },
    { id: "turn", section: "view", icon: "turn", label: "Turn around", act: () => turnVisitor(d.rig, d.camera, 180) },
    fullscreenAction(controls, presenting)
  );
  addDeskControls(controls, { presenting });
  if (d.fov !== false && d.camera.isPerspectiveCamera) watchFov(d.camera, { presenting });
  const leaving2 = async (to) => ({ ...await d.leaving?.(to), xrSession: d.renderer.xr.getSession() });
  if (!controls.has("agents") && portal.airlockFor() !== null) controls.add(agentsAction(controls, leaving2));
  if (!controls.has("identity") && portal.airlockFor() !== null) {
    controls.addSection(identitySection());
    controls.add(figureAction(controls, leaving2), identityAction(controls, leaving2), signerAction(controls, { presenting: () => d.renderer.xr.isPresenting }), accountAction(controls, { presenting: () => d.renderer.xr.isPresenting }), filesAction(controls, { presenting: () => d.renderer.xr.isPresenting }), libraryAction(controls, { presenting: () => d.renderer.xr.isPresenting }));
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

// packages/sdk/src/door-offers.ts
import * as THREE36 from "three";
import { DOOR_OFFERS } from "@nswp/core";
var OFFER_TILE = 0.24;
var GAP3 = 0.03;
var OFFER_COLUMN_X = -(PORTAL_WIDTH / 2 + 0.34);
var FOOT2 = 0.32;
function doorOfferPlaces(count2) {
  const n = Math.max(0, Math.floor(count2));
  return Array.from({ length: n }, (_, i) => [OFFER_COLUMN_X, FOOT2 + (n - 1 - i) * (OFFER_TILE + GAP3), 0.05]);
}
var tileGeo = new THREE36.PlaneGeometry(OFFER_TILE, OFFER_TILE);
var TARGET = new THREE36.MeshBasicMaterial({ visible: false });
TARGET.name = "nswp offer tile (ray target)";
var OFFER_TILES_KEPT = 64;
var CELL = 128;
var SHEET = 1024;
var PER_ROW = SHEET / CELL;
var pages = [];
var tiles = /* @__PURE__ */ new Map();
var tileKey = (icon2, on, color, pointed) => `${icon2}|${on ? 1 : 0}|${pointed ? 1 : 0}|${color.getHexString()}`;
function newPage() {
  const texture = new THREE36.DataTexture(null, SHEET, SHEET, THREE36.RGBAFormat, THREE36.UnsignedByteType);
  texture.colorSpace = THREE36.SRGBColorSpace;
  texture.flipY = true;
  texture.unpackAlignment = 4;
  texture.magFilter = THREE36.LinearFilter;
  texture.minFilter = THREE36.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.source.dataReady = false;
  texture.name = `nswp offer tiles page ${pages.length}`;
  texture.needsUpdate = true;
  const material = new THREE36.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false });
  material.name = "nswp offer tiles";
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
function takeTile(icon2, on, color, pointed) {
  const key = tileKey(icon2, on, color, pointed);
  let tile = tiles.get(key);
  if (tile) tiles.delete(key);
  else tile = { canvas: tileCanvas(icon2, on, color, pointed), ...takeCell(), users: 0, sent: false };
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
var at2 = new THREE36.Vector2();
var watched = /* @__PURE__ */ new WeakSet();
function sendTiles(renderer, shown2) {
  const canvas = renderer.domElement;
  if (canvas && !watched.has(canvas)) {
    watched.add(canvas);
    canvas.addEventListener?.("webglcontextrestored", () => {
      for (const t of tiles.values()) t.sent = false;
    });
  }
  const unsent = [...shown2].filter((t) => !t.sent);
  if (!unsent.length) return;
  if (!scratch) {
    const c = document.createElement("canvas");
    c.width = c.height = CELL;
    scratch = new THREE36.CanvasTexture(c);
    scratch.colorSpace = THREE36.SRGBColorSpace;
    scratch.flipY = true;
    scratch.generateMipmaps = false;
    scratch.minFilter = THREE36.LinearFilter;
  }
  const pen = scratch.image.getContext("2d");
  unsent.forEach((t, i) => {
    pen.clearRect(0, 0, CELL, CELL);
    pen.drawImage(t.canvas, 0, 0);
    scratch.needsUpdate = true;
    t.page.texture.mipmapsAutoUpdate = !unsent.slice(i + 1).some((o) => o.page === t.page);
    const x = t.cell % PER_ROW * CELL;
    const y = Math.floor(t.cell / PER_ROW) * CELL;
    renderer.copyTextureToTexture(scratch, t.page.texture, null, at2.set(x, SHEET - y - CELL));
    t.page.texture.mipmapsAutoUpdate = true;
    t.sent = true;
  });
}
function offerTilesInfo() {
  return { drawn: tiles.size, idle: [...tiles.values()].filter((t) => t.users === 0).length };
}
function tileCanvas(icon2, on, color, pointed) {
  const size = CELL;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const pen = canvas.getContext("2d");
  const css2 = `#${color.getHexString()}`;
  pen.fillStyle = on ? "rgba(6, 12, 14, 0.86)" : "rgba(6, 10, 12, 0.6)";
  pen.fillRect(0, 0, size, size);
  if (on) {
    pen.globalAlpha = pointed ? 0.34 : 0.2;
    pen.fillStyle = css2;
    pen.fillRect(0, 0, size, size);
    pen.globalAlpha = 1;
  }
  pen.lineWidth = on || pointed ? 6 : 3;
  pen.strokeStyle = on ? css2 : pointed ? "rgba(214, 226, 236, 0.75)" : "rgba(160, 174, 186, 0.34)";
  pen.strokeRect(3, 3, size - 6, size - 6);
  const scale = size * 0.66 / 24;
  pen.translate(size * 0.17, size * 0.17);
  pen.scale(scale, scale);
  pen.lineWidth = on ? 2 : 1.6;
  pen.lineCap = "round";
  pen.lineJoin = "round";
  pen.strokeStyle = on ? pointed ? "#ffffff" : css2 : pointed ? "rgba(214, 226, 236, 0.8)" : "rgba(160, 174, 186, 0.42)";
  pen.stroke(new Path2D(ICONS[icon2]));
  return canvas;
}
function createDoorOffers(offers = [], opts = {}) {
  const color = new THREE36.Color(opts.color ?? 5032432);
  const textColor = opts.textColor ?? "#f2f3f6";
  const group = new THREE36.Group();
  group.name = "door-offers";
  const targets = [];
  let shown2 = [];
  let pointed = null;
  let label = null;
  let labelled = "";
  const column = new THREE36.Mesh(new THREE36.BufferGeometry(), []);
  column.name = "offer-tiles";
  column.onBeforeRender = (renderer) => sendTiles(renderer, shownTiles());
  group.add(column);
  const shownTiles = () => targets.map((t) => tiles.get(t.userData.tile)).filter((t) => !!t);
  const drawColumn = () => {
    const quads = targets.map((t) => ({ at: t.position, tile: tiles.get(t.userData.tile) })).filter((q) => q.tile);
    const used = [...new Set(quads.map((q) => q.tile.page))].sort((a, b) => a.index - b.index);
    const position = [];
    const uv = [];
    const index = [];
    const geometry = new THREE36.BufferGeometry();
    const h = OFFER_TILE / 2;
    used.forEach((page, g) => {
      const first = index.length;
      for (const { at: at3, tile } of quads) {
        if (tile.page !== page) continue;
        const v = position.length / 3;
        const [u0, v0, u1, v1] = cellUV(tile.cell);
        position.push(at3.x - h, at3.y - h, at3.z, at3.x + h, at3.y - h, at3.z, at3.x + h, at3.y + h, at3.z, at3.x - h, at3.y + h, at3.z);
        uv.push(u0, v0, u1, v0, u1, v1, u0, v1);
        index.push(v, v + 1, v + 2, v, v + 2, v + 3);
      }
      geometry.addGroup(first, index.length - first, g);
    });
    geometry.setAttribute("position", new THREE36.Float32BufferAttribute(position, 3));
    geometry.setAttribute("uv", new THREE36.Float32BufferAttribute(uv, 2));
    geometry.setIndex(index);
    geometry.computeBoundingSphere();
    column.geometry.dispose();
    column.geometry = geometry;
    column.material = used.map((p) => p.material);
    column.visible = quads.length > 0;
  };
  const paint = (mesh, offer) => {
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
          if (o.id === before || o.id === next) paint(targets[i], o);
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
      doorOfferPlaces(shown2.length).forEach((at3, i) => {
        const mesh = new THREE36.Mesh(tileGeo, TARGET);
        mesh.name = `offer:${shown2[i].id}`;
        mesh.position.set(...at3);
        paint(mesh, shown2[i]);
        targets.push(mesh);
        group.add(mesh);
      });
      drawColumn();
    },
    dispose() {
      api.set([]);
      column.geometry.dispose();
    }
  };
  api.set(offers);
  return api;
}

// packages/sdk/src/door-batch.ts
import * as THREE37 from "three";
var doors = /* @__PURE__ */ new Set();
var shared = { time: { value: 0 } };
var DRAWS_NOTHING = new THREE37.MeshBasicMaterial({ visible: false });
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
  return veilMaterial ??= new THREE37.ShaderMaterial({
    name: "nswp door veils",
    side: THREE37.DoubleSide,
    uniforms: { uTime: shared.time, uSize: { value: new THREE37.Vector2(PORTAL_WIDTH, PORTAL_HEIGHT) }, uSpring: { value: PORTAL_SPRING } },
    ...VEIL_SHADER
  });
}
function doorGlowMaterial() {
  return glowMaterial ??= new THREE37.ShaderMaterial({
    name: "nswp door lights",
    transparent: true,
    depthWrite: false,
    blending: THREE37.AdditiveBlending,
    side: THREE37.DoubleSide,
    uniforms: { uSpring: { value: PORTAL_SPRING }, uRadius: { value: PORTAL_WIDTH / 2 + 0.09 }, uStrength: { value: DOOR_GLOW_STRENGTH } },
    ...GLOW_SHADER
  });
}
var Batch = class {
  constructor(geometry, material, name, root) {
    this.geometry = geometry;
    this.material = material;
    this.name = name;
    this.root = root;
    this.mesh = this.make(4);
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
  box = new THREE37.Box3();
  sphere = new THREE37.Sphere();
  corner = new THREE37.Vector3();
  make(size) {
    const shape = this.geometry();
    const g = new THREE37.BufferGeometry();
    g.setIndex(shape.getIndex());
    for (const [name, attr] of Object.entries(shape.attributes)) g.setAttribute(name, attr);
    g.setAttribute("aColor", new THREE37.InstancedBufferAttribute(new Float32Array(size * 3), 3));
    g.setAttribute("aAim", new THREE37.InstancedBufferAttribute(new Float32Array(size), 1));
    const mesh = new THREE37.InstancedMesh(g, this.material, size);
    mesh.name = this.name;
    mesh.count = 0;
    mesh.visible = false;
    mesh.matrixAutoUpdate = false;
    mesh.matrixWorldAutoUpdate = false;
    mesh.userData.nswpNoHit = true;
    mesh.raycast = () => {
    };
    mesh.boundingSphere = new THREE37.Sphere();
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
  /** These meshes, these colours and aims, drawn this frame. */
  write(meshes, colors, aims) {
    const n = meshes.length;
    this.room(n);
    const mesh = this.mesh;
    if (mesh.parent !== this.root) this.root.add(mesh);
    const box = this.box.makeEmpty();
    const shape = this.geometry();
    if (!shape.boundingSphere) shape.computeBoundingSphere();
    const c = this.colors.array;
    const a = this.aims.array;
    for (let i = 0; i < n; i++) {
      const m = meshes[i];
      mesh.setMatrixAt(i, m.matrixWorld);
      const color = colors[i];
      c[i * 3] = color.r;
      c[i * 3 + 1] = color.g;
      c[i * 3 + 2] = color.b;
      a[i] = aims[i];
      this.sphere.copy(shape.boundingSphere).applyMatrix4(m.matrixWorld);
      const r = this.sphere.radius;
      box.expandByPoint(this.corner.copy(this.sphere.center).addScalar(r));
      box.expandByPoint(this.corner.copy(this.sphere.center).addScalar(-r));
    }
    mesh.count = n;
    mesh.visible = n > 0;
    if (n > 0) {
      mesh.instanceMatrix.needsUpdate = true;
      this.colors.needsUpdate = true;
      this.aims.needsUpdate = true;
      box.getBoundingSphere(mesh.boundingSphere);
    }
  }
};
var scenes = /* @__PURE__ */ new WeakMap();
var veilShape = null;
var glowShape = null;
function shownIn(mesh, scene) {
  let o = mesh;
  let top = mesh;
  for (; o; o = o.parent) {
    if (!o.visible) return false;
    top = o;
  }
  return top === scene;
}
var drawn2 = { veils: [], veilColors: [], veilAims: [], glows: [], glowColors: [], glowAims: [] };
function frame(scene) {
  let own = scenes.get(scene);
  if (!own) {
    const root = new THREE37.Group();
    root.name = "nswp-door-batch";
    root.matrixAutoUpdate = false;
    root.matrixWorldAutoUpdate = false;
    root.userData.nswpNoHit = true;
    own = { root, veils: new Batch(() => veilShape ??= new THREE37.PlaneGeometry(PORTAL_WIDTH, PORTAL_HEIGHT), doorVeilMaterial(), "nswp door veils", root), glows: new Batch(glowShape, doorGlowMaterial(), "nswp door lights", root) };
    scenes.set(scene, own);
  }
  if (own.root.parent !== scene) scene.add(own.root);
  const d = drawn2;
  d.veils.length = d.veilColors.length = d.veilAims.length = d.glows.length = d.glowColors.length = d.glowAims.length = 0;
  for (const door of doors) {
    if (shownIn(door.veil, scene)) {
      d.veils.push(door.veil);
      d.veilColors.push(door.veilColor);
      d.veilAims.push(door.aim);
    }
    if (shownIn(door.glow, scene)) {
      d.glows.push(door.glow);
      d.glowColors.push(door.glowColor);
      d.glowAims.push(door.aim);
    }
  }
  own.veils.write(d.veils, d.veilColors, d.veilAims);
  own.glows.write(d.glows, d.glowColors, d.glowAims);
}
var run = (_renderer, scene) => frame(scene);
function batchDoor(door, glowGeometry2) {
  glowShape ??= glowGeometry2;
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

// packages/sdk/src/solids.ts
var BODY_RADIUS = 0.2;
var SEAT_PLACE = 0.6;
var FOOTPRINT_MOST = 50;
var finite3 = (n) => typeof n === "number" && Number.isFinite(n);
function cleanFootprint(input) {
  if (!input || typeof input !== "object") return null;
  const f = input;
  if (!Array.isArray(f.at) || f.at.length !== 2 || !f.at.every(finite3)) return null;
  if (!finite3(f.w) || !finite3(f.d) || f.w < 0.05 || f.d < 0.05 || f.w > FOOTPRINT_MOST || f.d > FOOTPRINT_MOST) return null;
  const facing2 = finite3(f.facing) ? (f.facing % 360 + 360) % 360 : 0;
  const height = finite3(f.height) && f.height > 0 ? Math.min(f.height, 100) : void 0;
  return { at: [f.at[0], f.at[1]], w: f.w, d: f.d, facing: facing2, ...height !== void 0 ? { height } : {} };
}
function cleanSeat(input) {
  if (!input || typeof input !== "object") return null;
  const s = input;
  if (!Array.isArray(s.at) || s.at.length !== 3 || !s.at.every(finite3)) return null;
  if (!finite3(s.height) || s.height < 0.1 || s.height > 1.5) return null;
  const facing2 = finite3(s.facing) ? (s.facing % 360 + 360) % 360 : 0;
  const w = finite3(s.w) && s.w > 0 && s.w <= FOOTPRINT_MOST ? s.w : void 0;
  const places = finite3(s.places) && Number.isInteger(s.places) && s.places >= 1 && s.places <= 20 ? s.places : void 0;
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
function taken2(place, others) {
  return others.some(([x, z]) => hypot14(x - place.at[0], z - place.at[2]) <= SEAT_TAKEN_M);
}
function freePlace(seats, others, from, seat) {
  let best = null;
  let bestFar = Infinity;
  for (const p of placesOf(seats)) {
    if (seat !== void 0 && p.seat !== seat) continue;
    if (taken2(p, others)) continue;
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
  const way = round2(nearer);
  if (!clear) return way;
  const isClear = (route) => route.every((p, i) => clear(i === 0 ? from : route[i - 1], p));
  if (isClear(way)) return way;
  const other = round2(-nearer);
  return isClear(other) ? other : way;
}
function throughDoorway(a, b, halfWidth, depth = 0.25) {
  const within = (p) => Math.abs(p[0]) < halfWidth && Math.abs(p[1]) < depth;
  if (within(a) || within(b)) return true;
  if (a[1] > 0 === b[1] > 0) return false;
  const t = a[1] / (a[1] - b[1]);
  return Math.abs(a[0] + (b[0] - a[0]) * t) < halfWidth;
}
function seatWords(says) {
  const own = typeof says === "string" ? says.replace(/\s+/g, " ").trim().slice(0, 40) : "";
  return own || "Sit down";
}

// packages/sdk/src/home.ts
function addressLine(dest, category) {
  const kind = categoryWords(category);
  if (!dest.url) return kind ? `${kind} on Nostr` : "A world on Nostr";
  const chk = checkDestination2(dest.url);
  if (!chk.ok) return "invalid address";
  const at3 = chk.value.registrableDomain ?? chk.value.hostname;
  return kind ? `${kind} at ${at3}` : at3;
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
  archMask = new THREE38.CanvasTexture(canvas);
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
    const sheet = new THREE38.PlaneGeometry(w, h);
    sheet.translate(0, h / 2 - 0.2, z);
    sheet.setAttribute("floor", new THREE38.Float32BufferAttribute([0, 0, 0, 0], 1));
    parts.push(sheet);
  }
  const [pw, pd] = [3.4, 4.8];
  const pool = new THREE38.PlaneGeometry(pw, pd);
  pool.setAttribute("floor", new THREE38.Float32BufferAttribute([1, 1, 1, 1], 1));
  parts.push(pool);
  const names = ["position", "normal", "uv", "floor"];
  const merged = new THREE38.BufferGeometry();
  for (const name of names) {
    const size = parts[0].getAttribute(name).itemSize;
    merged.setAttribute(name, new THREE38.Float32BufferAttribute(parts.flatMap((g) => Array.from(g.getAttribute(name).array)), size));
  }
  merged.setIndex(parts.flatMap((g, k) => Array.from(g.getIndex().array).map((i) => i + k * 4)));
  for (const g of parts) g.dispose();
  merged.boundingBox = new THREE38.Box3(new THREE38.Vector3(-Math.max(w, pw) / 2, -0.2, -pd / 2), new THREE38.Vector3(Math.max(w, pw) / 2, h - 0.2, pd / 2));
  merged.boundingSphere = merged.boundingBox.getBoundingSphere(new THREE38.Sphere());
  glowGeometry = merged;
  return merged;
}
function gateGlow() {
  const group = new THREE38.Group();
  const mesh = new THREE38.Mesh(gateGlowGeometry(), DRAWS_NOTHING);
  mesh.name = "gate-glow";
  group.add(mesh);
  return { group, mesh };
}
function mainDoorLight(color, pool) {
  const glow = gateGlowGeometry();
  const n = glow.getAttribute("position").count;
  const g = new THREE38.BufferGeometry();
  const join = (name, size, extra) => new THREE38.Float32BufferAttribute([...Array.from(glow.getAttribute(name).array), ...extra], size);
  g.setAttribute("position", join("position", 3, [-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]));
  g.setAttribute("uv", join("uv", 2, [0, 0, 1, 0, 1, 1, 0, 1]));
  g.setAttribute("floor", join("floor", 1, [0, 0, 0, 0]));
  g.setAttribute("part", new THREE38.Float32BufferAttribute([...new Array(n).fill(0), 1, 1, 1, 1], 1));
  g.setIndex([...Array.from(glow.getIndex().array), n, n + 1, n + 2, n, n + 2, n + 3]);
  const box = glow.boundingBox.clone();
  box.expandByPoint(new THREE38.Vector3(-1.4, MAIN_DOOR_SIGN_HEIGHT + 0.8, -1.4)).expandByPoint(new THREE38.Vector3(1.4, MAIN_DOOR_SIGN_HEIGHT + 0.8, 1.4));
  g.boundingBox = box;
  g.boundingSphere = box.getBoundingSphere(new THREE38.Sphere());
  const material = new THREE38.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE38.CustomBlending,
    blendSrc: THREE38.OneFactor,
    blendDst: THREE38.OneMinusSrcAlphaFactor,
    blendSrcAlpha: THREE38.OneFactor,
    blendDstAlpha: THREE38.OneMinusSrcAlphaFactor,
    side: THREE38.DoubleSide,
    uniforms: {
      uColor: { value: color },
      uPool: { value: pool },
      uAim: { value: 0 },
      uSpring: { value: MAIN_DOOR_SPRING },
      uRadius: { value: PORTAL_WIDTH / 2 + 0.09 },
      uStrength: { value: DOOR_GLOW_STRENGTH },
      uSign: { value: null },
      uSignSize: { value: new THREE38.Vector2(0, 0) },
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
  const group = new THREE38.Group();
  const mesh = new THREE38.Mesh(g, material);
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
  const line = (a, b) => parts.push(new THREE38.TubeGeometry(new THREE38.LineCurve3(a, b), 1, tube, sides, false));
  const arch = (r, z) => {
    line(new THREE38.Vector3(-r, 0, z), new THREE38.Vector3(-r, PORTAL_SPRING, z));
    line(new THREE38.Vector3(r, 0, z), new THREE38.Vector3(r, PORTAL_SPRING, z));
    const arc = new THREE38.EllipseCurve(0, PORTAL_SPRING, r, r, Math.PI, 0, true);
    const head2 = new THREE38.CatmullRomCurve3(arc.getPoints(20).map((p) => new THREE38.Vector3(p.x, p.y, z)));
    parts.push(new THREE38.TubeGeometry(head2, 20, tube, sides, false));
  };
  const inner = PORTAL_WIDTH / 2;
  const outer = inner + 0.16;
  for (const z of [0.07, -0.07]) for (const r of [inner, outer]) arch(r, z);
  for (const x of [-inner, inner, -outer, outer]) line(new THREE38.Vector3(x, 5e-3, 0.07), new THREE38.Vector3(x, 5e-3, -0.07));
  for (const side of [-1, 1]) for (const z of [0.07, -0.07]) line(new THREE38.Vector3(side * inner, 5e-3, z), new THREE38.Vector3(side * outer, 5e-3, z));
  const positions = [];
  const normals = [];
  for (const g of parts) {
    const flat = g.index ? g.toNonIndexed() : g;
    positions.push(...flat.getAttribute("position").array);
    normals.push(...flat.getAttribute("normal").array);
    if (flat !== g) flat.dispose();
    g.dispose();
  }
  wireGeometry = new THREE38.BufferGeometry();
  wireGeometry.setAttribute("position", new THREE38.Float32BufferAttribute(positions, 3));
  wireGeometry.setAttribute("normal", new THREE38.Float32BufferAttribute(normals, 3));
  wireGeometry.computeBoundingBox();
  wireGeometry.computeBoundingSphere();
  return wireGeometry;
}
function createPortalGate(destination, opts = {}) {
  const main = opts.main ?? leadsToMainPlace(destination.url);
  const color = new THREE38.Color(main ? MAIN_DOOR_NEON : opts.color ?? 5032432);
  const textColor = main ? "#ffd9a6" : opts.textColor ?? "#f2f3f6";
  const height = main ? MAIN_DOOR_HEIGHT : PORTAL_HEIGHT;
  const group = new THREE38.Group();
  const wire = !main && opts.frame === "wire";
  const oneDraw = main ? mainDoorMaterial(mainDoorDetail()) : null;
  const alloy = wire || main ? null : createAlloy(color, { gloss: 0.75 });
  const wireMaterial = wire ? new THREE38.MeshBasicMaterial({ color, toneMapped: false }) : null;
  const frame2 = new THREE38.Mesh(main ? mainDoorGeometry() : wire ? wireFrameGeometry() : archFrameGeometry(), oneDraw ?? alloy ?? wireMaterial);
  const still = main ? mainDoorStill() : null;
  let hyperTime = 0;
  const plane = new THREE38.PlaneGeometry(PORTAL_WIDTH, height);
  const target = new THREE38.Mesh(plane, main ? new THREE38.MeshBasicMaterial({ visible: false }) : DRAWS_NOTHING);
  target.name = "portal";
  target.position.y = height / 2;
  const glowColor = color.clone();
  const mainLight = main ? mainDoorLight(glowColor, new THREE38.Color(MAIN_DOOR_HYPERSPACE)) : null;
  const glow = mainLight ?? gateGlow();
  const batched = mainLight ? null : { veil: target, glow: glow.mesh, veilColor: color, glowColor, aim: 0 };
  if (batched) batchDoor(batched, gateGlowGeometry);
  const glowEase = { from: color.clone(), to: color.clone(), left: 0, s: 0 };
  const offers = createDoorOffers(opts.offers ?? [], { color, textColor });
  if (main) offers.group.position.x = -0.32;
  group.add(frame2, target, glow.group, offers.group);
  let sign = null;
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
    if (sign && setLabelText(sign, words)) return;
    sign = textSprite(words, textColor, 2.2);
    sign.position.set(0, PORTAL_SIGN_HEIGHT, 0);
    group.add(sign);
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
      const to = next === null ? color : new THREE38.Color(next);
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
        if (still) oneDraw.uniforms.uHyperTime.value = hyperTime = still() ? hyperTime : hyperTime + Math.max(0, Math.min(dt, 0.1));
        oneDraw.uniforms.uAim.value = aim;
        mainLight.material.uniforms.uAim.value = aim;
        oneDraw.uniforms.uTime.value = t;
      }
      if (alloy) {
        alloy.tick(t);
        alloy.aim(aim);
      }
    },
    dispose() {
      if (gone) return;
      gone = true;
      group.removeFromParent();
      if (sign) {
        sign.material.map?.dispose();
        sign.material.dispose();
      }
      if (batched) unbatchDoor(batched);
      oneDraw?.dispose();
      plane.dispose();
      mainLight?.material.dispose();
      signMap?.dispose();
      if (mainLight) mainLight.group.children[0].geometry.dispose();
      offers.dispose();
      (alloy ?? wireMaterial)?.dispose();
      if (main) target.material.dispose();
      for (const w of windows) {
        const material = w.material;
        for (const u of Object.values(material.uniforms ?? {}))
          if (u.value instanceof THREE38.Texture && u.value !== archMask && !u.value.userData.shared && !(w.userData.keepPicture && (u.value === material.uniforms.pano?.value || u.value === material.uniforms.soft?.value))) u.value.dispose();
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
    const texture = new THREE38.Texture(image);
    texture.colorSpace = THREE38.SRGBColorSpace;
    texture.needsUpdate = true;
    const fit = Math.min(maxW / image.naturalWidth, maxH / image.naturalHeight);
    picture.scale.set(image.naturalWidth * fit / maxW, image.naturalHeight * fit / maxH, 1);
    picture.material = new THREE38.MeshBasicMaterial({ map: texture });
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
    haloShared = new THREE38.CanvasTexture(canvas);
  }
  return haloShared;
}
function createHalo(color, size) {
  const halo = makeLabel("halo", haloLook, { color, transparent: true, depthWrite: false, blending: THREE38.AdditiveBlending });
  halo.scale.setScalar(size);
  return halo;
}
function buildRoom(layout, b) {
  if (layout.room.template !== "hall") return;
  const W4 = 16;
  const D = 14;
  const H3 = 4.5;
  const mid = -D / 2 + 5;
  addWall(b.at([0, 0, mid - D / 2 - 0.1]), W4 + 0.6, H3);
  addWall(b.at([-W4 / 2 - 0.1, 0, mid], 90), D, H3);
  addWall(b.at([W4 / 2 + 0.1, 0, mid], -90), D, H3);
}
function buildItem(p, layout, b, soft, opts, portals, index, made2) {
  const accent = new THREE38.Color(layout.room.accent);
  const textColor = opts.textColor ?? "#f2f3f6";
  const g = new THREE38.Group();
  b.at(p.position, p.rotation);
  if (p.source === "published") {
    const box = new THREE38.LineSegments(new THREE38.EdgesGeometry(new THREE38.BoxGeometry(0.5, 0.5, 0.5)), new THREE38.LineBasicMaterial({ color: accent }));
    box.position.y = 0.25;
    g.add(box);
    return g;
  }
  switch (p.type) {
    case "frame": {
      const W4 = 1.2;
      const H3 = 0.9;
      addPictureFrame(b, W4, H3);
      const picture = new THREE38.Mesh(new THREE38.PlaneGeometry(W4, H3), new THREE38.MeshBasicMaterial({ color: 857632 }));
      picture.position.z = 0.012;
      g.add(picture);
      void hangPicture(p.args[0], p.args[1], picture, W4, H3);
      return g;
    }
    case "portal": {
      const target = portalTarget(p.args[0]);
      if (!target) return null;
      const destination = "url" in target ? { url: target.url } : { naddr: encodeNaddr({ kind: WORLD_KIND3, pubkey: target.pubkey, identifier: target.d, relays: (opts.relays ?? []).slice(0, 2) }) };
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
      const disc = new THREE38.Mesh(new THREE38.CircleGeometry(2.6, 40), new THREE38.MeshBasicMaterial({ map: haloPicture(), color: accent, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE38.AdditiveBlending }));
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
  const group = new THREE38.Group();
  group.name = `home:${layout.d}`;
  const accent = new THREE38.Color(layout.room.accent);
  const ground = new THREE38.Color(layout.room.color);
  if (opts.lights !== false) {
    group.add(new THREE38.HemisphereLight(16777215, ground, 0.9));
    const key = new THREE38.DirectionalLight(16777215, 0.8);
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
    const edge = new THREE38.Mesh(new THREE38.RingGeometry(11.94, 12, 96), new THREE38.MeshBasicMaterial({ color: accent }));
    edge.rotation.x = -Math.PI / 2;
    edge.position.y = 0.012;
    group.add(edge);
  }
  const portals = [];
  let markers = 0;
  const made2 = { solids: [], seats: [] };
  layout.items.forEach((p, i) => {
    const object = buildItem(p, layout, b, soft, opts, portals, i, made2);
    if (p.source === "published") markers++;
    if (!object) return;
    object.position.set(...p.position);
    object.rotation.y = THREE38.MathUtils.degToRad(p.rotation);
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
  turnVisitor,
  turnAbout,
  headYaw,
  faceAsMeant,
  voiceRanges,
  speechVoice,
  createChimera,
  createGameHud,
  outOfVr,
  whenWindowGone,
  readProfile,
  createProfiles,
  keyIn,
  addFollowingControls,
  OWN_PAGE_WORDS,
  GATE_TIMES,
  createPaidGate,
  addGateControls,
  createPeople,
  createSaves,
  BAG_ADD_WAIT_MS,
  createWorldSigner,
  signerNamed,
  hereAs,
  onHereAs,
  seekPass,
  byName,
  identityWords,
  youCard,
  identityHost,
  identitySection,
  identityAction,
  worldSigner,
  useWorldSigner,
  worldSaves,
  worldGate,
  worldPeople,
  signerAction,
  figureAction,
  createConsole,
  whenSessionGranted,
  ARRIVE_SESSION_INIT,
  sessionFeatures,
  sessionInit,
  ARRIVE_CARD,
  arriveImmersive,
  takeArrival,
  sayInputSources,
  arrivalTimes,
  ATLAS_PAGE,
  AtlasLabel,
  labelAtlas,
  setLabelText,
  WARM,
  warmPrograms,
  watchFresh,
  freshAction,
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
  overHatLimits,
  withinBudget,
  fitToSize,
  createItems,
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
  floorIsClear,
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
  offerTilesInfo,
  createDoorOffers,
  MAIN_DOOR_SPOTS,
  MAIN_DOOR_ROOM,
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
  taken2 as taken,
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
  PASTE_SAID,
  createKeyboard,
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
  CARD,
  CHAMBER_ORDER,
  SIGN,
  laySign,
  createChamber,
  createCrossing,
  takePicture,
  takeSelfie,
  canRecord,
  recordClip,
  addCameraControls,
  WALK_AWAY,
  OPENING_MS,
  ENDED_STAYS_S,
  lineSeconds,
  TALK_PANEL,
  TALK_HINT,
  talkLines,
  talkHeardFrom,
  addTalk,
  capturePanorama,
  decodePanorama,
  panoramaTexture,
  PORTAL_PICTURE_FADE_S,
  PORTAL_WATER,
  PORTAL_SOFT_WATER,
  setPortalPicture,
  portalPictureShown,
  ripplePortal,
  createPortalWindow,
  addViewControls
};
