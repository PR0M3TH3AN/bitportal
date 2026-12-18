// packages/sdk/src/chimera/60ae9f9/wire.ts
var LAYOUT_VERSION = 1;
var GESTURE_RECORD = 272;
var CONTROL_KEYS = [
  "jaw",
  "tbX",
  "tbY",
  "ttX",
  "ttY",
  "ttCurl",
  "root",
  "lipAp",
  "lipProt",
  "lipWidth",
  "labiodental",
  "velum",
  "larynx",
  "epilarynx",
  "ventricular",
  "lateral",
  "dorsum",
  "abduction",
  "closure",
  "breath",
  "f0",
  "vibrato"
];
var KEY_INDEX = Object.fromEntries(CONTROL_KEYS.map((k, i) => [k, i]));
var LABEL_CAP = 24;
function utf8(s) {
  const out = [];
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (c < 128) out.push(c);
    else if (c < 2048) out.push(192 | c >> 6, 128 | c & 63);
    else if (c < 65536) out.push(224 | c >> 12, 128 | c >> 6 & 63, 128 | c & 63);
    else out.push(240 | c >> 18, 128 | c >> 12 & 63, 128 | c >> 6 & 63, 128 | c & 63);
  }
  return out;
}
function writeGestures(buf, at, gestures, max) {
  const n = Math.min(gestures.length, max);
  const dv = new DataView(buf, at, n * GESTURE_RECORD);
  const bytes = new Uint8Array(buf, at, n * GESTURE_RECORD);
  for (let i = 0; i < n; i++) {
    const g = gestures[i];
    const o = i * GESTURE_RECORD;
    const head = [g.t0, g.t1, g.rampIn, g.rampOut, g.strength, g.speed ?? NaN, g.releaseHold ?? NaN, g.tag ?? NaN];
    for (let j = 0; j < 8; j++) dv.setFloat64(o + j * 8, head[j], true);
    for (let k = 0; k < CONTROL_KEYS.length; k++) dv.setFloat64(o + 64 + k * 8, NaN, true);
    for (const [key, value] of Object.entries(g.targets)) {
      const k = KEY_INDEX[key];
      if (k !== void 0 && value !== void 0) dv.setFloat64(o + 64 + k * 8, value, true);
    }
    if (g.label === void 0) bytes[o + 240] = 255;
    else {
      let b = utf8(g.label);
      if (b.length > LABEL_CAP) {
        let n2 = LABEL_CAP;
        while (n2 > 0 && (b[n2] & 192) === 128) n2--;
        b = b.slice(0, n2);
      }
      bytes[o + 240] = b.length;
      bytes.set(b, o + 241);
    }
  }
  return n;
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

// packages/sdk/src/chimera-render.ts
var SAMPLE_RATE = 24e3;
async function synthesizer(bytes, dictionary) {
  const module = await WebAssembly.compile(bytes);
  if (WebAssembly.Module.imports(module).length) throw Error("Unexpected Chimera imports");
  const x = (await WebAssembly.instantiate(module, {})).exports;
  if (x.chimera_layout_version() !== LAYOUT_VERSION || x.chimera_gesture_record_size() !== GESTURE_RECORD)
    throw Error("Incompatible Chimera engine");
  const enc = new TextEncoder(), dec = new TextDecoder();
  function call(fn, args) {
    const data = enc.encode(JSON.stringify({ fn, ...args }));
    const ptr = x.chimera_alloc(data.length);
    try {
      new Uint8Array(x.memory.buffer, ptr, data.length).set(data);
      if (x.chimera_call(ptr, data.length)) throw Error("Chimera failed at " + fn);
      return JSON.parse(dec.decode(new Uint8Array(x.memory.buffer, x.chimera_result_ptr(), x.chimera_result_len())));
    } finally {
      x.chimera_free(ptr, data.length);
    }
  }
  call("g2pLoad", { text: dictionary });
  return (request) => {
    const { text, voice, mood } = checkLine(request);
    const body = { female: voice.shape / 100, child: 0 };
    const urgent = mood === "urgent";
    const phrases = call("g2pPhrases", { text });
    const plan = call("planPhrases", {
      phrases,
      options: {
        body,
        t0: 0.02,
        f0: voice.pitch * (urgent ? 1.12 : 1),
        rate: voice.pace / 100 * (urgent ? 1.12 : 1),
        accent: urgent ? 0.32 : 0.2
      }
    });
    if (!plan.gestures.length || plan.gestures.length > 4e3 || !(plan.end > 0 && plan.end <= 10))
      throw Error("Voice line outside the playback budget");
    const h = x.engine_new(SAMPLE_RATE);
    try {
      x.engine_set_body(h, body.female, 0);
      const params = new Float64Array(x.memory.buffer, x.engine_values(h), 32);
      params.fill(NaN);
      params[3] = voice.breath / 100;
      params[6] = voice.roughness / 100;
      x.engine_set_source(h);
      const at = x.engine_records(h);
      const count = writeGestures(x.memory.buffer, at, plan.gestures, 4e3);
      x.engine_schedule(h, count, 0, 1);
      const samples = new Float32Array(Math.ceil((plan.end + 0.18) * SAMPLE_RATE));
      let peak = 0;
      for (let i = 0; i < samples.length; i += 4096) {
        const n = Math.min(4096, samples.length - i);
        const offset = x.engine_render(h, n);
        const block = new Float32Array(x.memory.buffer, offset, n);
        samples.set(block, i);
        for (let j = 0; j < n; j++) peak = Math.max(peak, Math.abs(block[j]));
      }
      if (!(peak > 1e-5 && Number.isFinite(peak))) throw Error("Invalid Chimera output");
      const gain = Math.min(4, 0.8 / peak);
      for (let i = 0; i < samples.length; i++) samples[i] *= gain;
      return samples;
    } finally {
      x.engine_free(h);
    }
  };
}

// packages/sdk/src/chimera-worker.ts
async function load() {
  const files = await Promise.all(
    ["chimera.wasm", "cmudict.txt.gz"].map(async (file) => {
      const res = await fetch(new URL(file, self.location.href), { mode: "same-origin", redirect: "error" });
      if (!res.ok) throw Error("Voice file unavailable");
      return res;
    })
  );
  const [wasm, dict] = await Promise.all([
    files[0].arrayBuffer(),
    new Response(files[1].body.pipeThrough(new DecompressionStream("gzip"))).text()
  ]);
  return synthesizer(wasm, dict);
}
var ready;
self.onmessage = async ({ data }) => {
  try {
    const render = await (ready ??= load());
    const samples = render(data);
    self.postMessage({ samples, rate: SAMPLE_RATE }, { transfer: [samples.buffer] });
  } catch {
    self.postMessage({ error: true });
  }
};
