import "./shared-QLSLERQ3.js";

// packages/sdk/src/music-captions.ts
import * as THREE from "three";
var LEAD_IN = 0.8;
var LINGER = 1.2;
function captionedPerformer(p, part) {
  const parts = p.parts.filter((x) => x.kind === "singer" && (part === void 0 || x.id === part));
  for (const x of parts) for (const f of x.performers) if (f.syllables.length) return f;
  return null;
}
function captionLines(f) {
  const lines = [];
  let words = [];
  let word = null;
  const endLine = () => {
    if (word) words.push(word);
    word = null;
    if (words.length) lines.push({ words, start: words[0].start, end: words[words.length - 1].end });
    words = [];
  };
  for (const s of f.syllables) {
    if (!word) word = { text: "", syllables: [], start: s.start, end: s.end };
    word.text += s.text;
    word.syllables.push({ start: s.start, end: s.end });
    word.end = s.end;
    if (s.wordEnd) {
      words.push(word);
      word = null;
    }
    if (s.phraseEnd) endLine();
  }
  endLine();
  return lines;
}
function captionAt(lines, t) {
  const line = lines.find((l) => t >= l.start && t < l.end) ?? lines.find((l) => t >= l.start - LEAD_IN && t < l.start) ?? [...lines].reverse().find((l) => t >= l.end && t < l.end + LINGER);
  if (!line) return null;
  return {
    line,
    words: line.words.map((w) => {
      if (t >= w.end) return { text: w.text, state: "sung", through: 1 };
      if (t < w.start) return { text: w.text, state: "coming", through: 0 };
      const n = w.syllables.length;
      const i = w.syllables.findIndex((s2) => t < s2.end);
      const s = w.syllables[Math.max(0, i)];
      const part = s.end > s.start ? Math.min(1, Math.max(0, (t - s.start) / (s.end - s.start))) : 1;
      return { text: w.text, state: "now", through: (Math.max(0, i) + part) / n };
    })
  };
}
function captionStrength(distance, near = 10, far = 24) {
  if (distance <= near) return 1;
  if (distance >= far) return 0;
  const x = 1 - (distance - near) / (far - near);
  return x * x * (3 - 2 * x);
}
var Captions = class {
  constructor(performer, parent = document.body, o = {}) {
    this.o = o;
    this.lines = captionLines(performer);
    this.box = document.createElement("div");
    this.box.setAttribute("aria-hidden", "true");
    Object.assign(this.box.style, {
      position: "fixed",
      left: "50%",
      bottom: "112px",
      transform: "translateX(-50%)",
      maxWidth: "min(86vw, 760px)",
      padding: "10px 18px",
      borderRadius: "12px",
      background: "rgba(8, 12, 16, 0.62)",
      color: "#f2f3f6",
      font: "600 clamp(17px, 2.4vw, 26px)/1.35 system-ui, sans-serif",
      textAlign: "center",
      letterSpacing: "0.01em",
      textShadow: "0 1px 2px rgba(0,0,0,0.6)",
      pointerEvents: "none",
      opacity: "0",
      zIndex: "5"
    });
    this.said = document.createElement("div");
    this.said.setAttribute("aria-live", "polite");
    this.said.setAttribute("role", "status");
    Object.assign(this.said.style, { position: "fixed", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap" });
    parent.append(this.box, this.said);
  }
  o;
  box;
  said;
  lines;
  shown = null;
  spans = [];
  strength = 0;
  /** What it is fading toward, and when it was last told (a place far off is told less often, or not at all). */
  want = 0;
  toldAt = 0;
  frame = 0;
  /**
   * Each frame: the performance's time (null when it is not playing) and how far the visitor is from the singers. In a
   * headset, `xr`: where their head is and which way it faces, and the scene to draw the line in.
   */
  update(t, distance, xr) {
    const now = t === null || this.off ? null : captionAt(this.lines, t);
    const want = now ? captionStrength(distance, this.o.near, this.o.far) : 0;
    this.want = want;
    this.toldAt = performance.now();
    this.xr = xr ?? null;
    this.now = now;
    if (xr) {
      if (this.frame) cancelAnimationFrame(this.frame);
      this.frame = 0;
      this.scene ??= new InSceneCaption(() => {
        this.fade(performance.now(), false);
        return { strength: this.strength, now: this.now };
      });
      this.scene.into(xr.root);
      return;
    }
    this.scene?.into(null);
    if (!this.frame && (want > 0 || this.strength > 0)) this.frame = requestAnimationFrame((ms) => this.fade(ms));
    if (!now) return;
    if (now.line !== this.shown) {
      this.shown = now.line;
      this.box.replaceChildren();
      this.spans = now.line.words.map((w, i) => {
        const s = document.createElement("span");
        s.textContent = w.text;
        this.box.append(s);
        if (i < now.line.words.length - 1) this.box.append(" ");
        return s;
      });
      if (want > 0.5) this.said.textContent = now.line.words.map((w) => w.text).join(" ");
    }
    now.words.forEach((w, i) => {
      const s = this.spans[i];
      if (!s) return;
      const pct = Math.round(w.through * 100);
      s.style.color = w.state === "coming" ? "rgba(242,243,246,0.45)" : w.state === "sung" ? "#f2f3f6" : "transparent";
      s.style.backgroundImage = w.state === "now" ? `linear-gradient(90deg, #7ff5c4 ${pct}%, rgba(242,243,246,0.45) ${pct}%)` : "none";
      s.style.backgroundClip = w.state === "now" ? "text" : "";
      s.style.setProperty("-webkit-background-clip", w.state === "now" ? "text" : "");
    });
  }
  /**
   * Its own fade, each frame of the page while it shows (told only now and then by a place far off, it was once left
   * at a tenth): toward what it was last told, a quarter-second ease, and toward nothing if not told for over half a
   * second (the place stopped, or the visitor went too far for it to be asked).
   */
  last = 0;
  xr = null;
  scene = null;
  now = null;
  fade(ms, loop = true) {
    const dt = this.last ? Math.min(0.5, (ms - this.last) / 1e3) : 1 / 60;
    this.last = ms;
    const want = ms - this.toldAt > 500 ? 0 : this.want;
    this.strength += (want - this.strength) * (1 - Math.exp(-dt / 0.25));
    if (Math.abs(this.strength - want) < 0.01) this.strength = want;
    const page = this.xr ? 0 : this.strength;
    this.box.style.opacity = page.toFixed(3);
    this.box.style.visibility = page > 0 ? "visible" : "hidden";
    if (!loop) return;
    if (this.strength > 0 || want > 0) this.frame = requestAnimationFrame((m) => this.fade(m));
    else {
      this.frame = 0;
      this.last = 0;
    }
  }
  /** The visitor's switch (`sound.words`): off hides the words at once and keeps them hidden until it is on again. */
  setOff(off) {
    this.off = off;
    if (off) this.hide();
  }
  off = false;
  /** Hidden at once (the visitor left the place, or the world took the singers away). */
  hide() {
    this.strength = 0;
    this.box.style.opacity = "0";
    this.box.style.visibility = "hidden";
  }
  dispose() {
    if (this.frame) cancelAnimationFrame(this.frame);
    this.scene?.dispose();
    this.box.remove();
    this.said.remove();
  }
};
var IN_SCENE = { ahead: 1.6, below: 0.42, width: 1.3 };
var InSceneCaption = class {
  /** `step`: the fade stepped to now, and the line to show; asked once each frame it is drawn. */
  constructor(step) {
    this.step = step;
    this.canvas.width = 1024;
    this.canvas.height = 128;
    this.g = this.canvas.getContext("2d");
    this.texture = new THREE.CanvasTexture(this.canvas);
    this.texture.colorSpace = THREE.SRGBColorSpace;
    this.material = new THREE.MeshBasicMaterial({ map: this.texture, transparent: true, opacity: 0, depthWrite: false });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(IN_SCENE.width, IN_SCENE.width * 128 / 1024), this.material);
    this.mesh.visible = false;
    this.mesh.name = "captions-in-scene";
    this.mesh.frustumCulled = false;
    this.mesh.onBeforeRender = (renderer, _scene, camera) => {
      const frame = renderer.info.render.frame;
      if (frame === this.lastFrame) return;
      this.lastFrame = frame;
      const eyes = renderer.xr.isPresenting ? renderer.xr.getCamera() : camera;
      this.head.setFromMatrixPosition(eyes.matrixWorld);
      this.forward.set(0, 0, -1).transformDirection(eyes.matrixWorld);
      const { strength, now } = this.step();
      this.show({ at: this.head, forward: this.forward, root: this.mesh.parent ?? this.mesh }, now, strength);
    };
  }
  step;
  canvas = document.createElement("canvas");
  g;
  texture;
  material;
  mesh;
  drawn = "";
  placed = false;
  lastMs = 0;
  lastFrame = -1;
  head = new THREE.Vector3();
  forward = new THREE.Vector3();
  /** In the scene (a headset), drawn each frame while it is: or, given null, out of it. */
  into(root) {
    if (!root) {
      this.mesh.visible = false;
      this.mesh.removeFromParent();
      this.placed = false;
      return;
    }
    if (this.mesh.parent !== root) root.add(this.mesh);
    this.mesh.visible = true;
  }
  /** Placed and drawn for this frame, at this strength (0: drawn at nothing, and placed afresh when it comes up). */
  show(view, now, strength) {
    this.material.opacity = strength;
    if (strength <= 0) {
      this.placed = false;
      return;
    }
    const ms = performance.now();
    const dt = this.lastMs ? Math.min(0.5, (ms - this.lastMs) / 1e3) : 0;
    this.lastMs = ms;
    const flat = new THREE.Vector3(view.forward.x, 0, view.forward.z);
    if (flat.lengthSq() < 1e-6) flat.set(0, 0, -1);
    flat.normalize();
    const want = view.at.clone().addScaledVector(flat, IN_SCENE.ahead);
    want.y = view.at.y - IN_SCENE.below;
    const local = view.root.worldToLocal(want.clone());
    if (!this.placed) this.mesh.position.copy(local);
    else this.mesh.position.lerp(local, 1 - Math.exp(-dt / 0.5));
    this.placed = true;
    this.mesh.lookAt(view.at);
    if (now) this.draw(now);
  }
  draw(now) {
    const key = now.words.map((w) => `${w.state[0]}${Math.round(w.through * 20)}`).join("") + now.line.start;
    if (key === this.drawn) return;
    this.drawn = key;
    const { g, canvas } = this;
    const W = canvas.width;
    const H = canvas.height;
    g.clearRect(0, 0, W, H);
    g.fillStyle = "rgba(8, 12, 16, 0.72)";
    g.beginPath();
    g.roundRect(4, 4, W - 8, H - 8, 28);
    g.fill();
    let size = 56;
    const text = now.words.map((w) => w.text).join(" ");
    g.font = `600 ${size}px system-ui, sans-serif`;
    while (g.measureText(text).width > W - 64 && size > 24) g.font = `600 ${size -= 2}px system-ui, sans-serif`;
    const space = g.measureText(" ").width;
    let x = (W - g.measureText(text).width) / 2;
    const y = H / 2 + size * 0.36;
    for (const w of now.words) {
      const width = g.measureText(w.text).width;
      if (w.state === "now") {
        g.fillStyle = "rgba(242,243,246,0.45)";
        g.fillText(w.text, x, y);
        g.save();
        g.beginPath();
        g.rect(x, 0, width * w.through, H);
        g.clip();
        g.fillStyle = "#7ff5c4";
        g.fillText(w.text, x, y);
        g.restore();
      } else {
        g.fillStyle = w.state === "coming" ? "rgba(242,243,246,0.45)" : "#f2f3f6";
        g.fillText(w.text, x, y);
      }
      x += width + space;
    }
    this.texture.needsUpdate = true;
  }
  dispose() {
    this.mesh.removeFromParent();
    this.mesh.geometry.dispose();
    this.material.dispose();
    this.texture.dispose();
  }
};
export {
  Captions,
  IN_SCENE,
  InSceneCaption,
  LEAD_IN,
  LINGER,
  captionAt,
  captionLines,
  captionStrength,
  captionedPerformer
};
