// Reads a recording of the browser's (its tracing, with the JavaScript profiler on) and says what filled the time between
// the marks `enter:pressed` and `enter:moves` on the page's one thread. Used by trials/enter-cyberspace-work.mjs.

const ms = (us) => (us / 1000).toFixed(0).padStart(6);

/** The source file a line of an unminified bundle came from: esbuild writes its name over each. */
const sourceOf = (read) => {
  const files = new Map();
  return (url, line) => {
    if (!url) return "(the browser's own)";
    if (!files.has(url)) {
      const text = read(url);
      const at = [];
      text?.split("\n").forEach((l, i) => { const m = /^\s*\/\/ (\S+\.(?:ts|tsx|js|mjs|json))$/.exec(l); if (m) at.push([i, m[1]]); });
      files.set(url, at);
    }
    let name = new URL(url).pathname;
    for (const [i, n] of files.get(url)) { if (i > line) break; name = n; }
    return name;
  };
};

/** Each event's own time within a span, without what ran inside it: complete events of one thread. */
export function selfTimes(events, from, to) {
  const own = new Map();
  const stack = [];
  const cut = (e) => Math.max(0, Math.min(to, e.ts + e.dur) - Math.max(from, e.ts));
  for (const e of [...events].sort((a, b) => a.ts - b.ts || b.dur - a.dur)) {
    while (stack.length && stack.at(-1).ts + stack.at(-1).dur <= e.ts) stack.pop();
    const t = cut(e);
    if (t) {
      own.set(e.name, (own.get(e.name) ?? 0) + t);
      const over = stack.at(-1);
      if (over) own.set(over.name, (own.get(over.name) ?? 0) - t);
    }
    stack.push(e);
  }
  return own;
}

/** The profiler's samples of one thread (a `Profile` is told on the thread it watches; a worker has its own), as [time, how long, node], with every node's parent. */
export function samplesOf(events, pid, tid) {
  const nodes = new Map();
  const samples = [];
  const starts = new Map(events.filter((e) => e.name === "Profile" && e.pid === pid && e.tid === tid).map((e) => [e.id, e.args.data.startTime]));
  const clock = new Map(starts);
  for (const e of events.filter((x) => x.name === "ProfileChunk" && x.pid === pid && starts.has(x.id)).sort((a, b) => a.ts - b.ts)) {
    const d = e.args.data;
    for (const n of d.cpuProfile?.nodes ?? []) nodes.set(`${e.id}/${n.id}`, { ...n.callFrame, over: n.parent === undefined ? null : `${e.id}/${n.parent}` });
    (d.cpuProfile?.samples ?? []).forEach((s, i) => {
      const at = clock.get(e.id) + (d.timeDeltas?.[i] ?? 0);
      clock.set(e.id, at);
      samples.push({ at, node: `${e.id}/${s}`, profile: e.id });
    });
  }
  // A sample stands for the time until the next one of the same profile.
  const last = new Map();
  for (const s of samples) { const before = last.get(s.profile); if (before) before.for = Math.max(0, s.at - before.at); last.set(s.profile, s); }
  return { nodes, samples: samples.filter((s) => s.for) };
}

const SHADERS = /^(compileShader|linkProgram|shaderSource|createProgram|createShader|attachShader|getProgramParameter|getProgramInfoLog|getShaderInfoLog|getShaderParameter|getShaderPrecisionFormat|getActiveUniform|getActiveAttrib|getUniformLocation|getAttribLocation|getExtension)$/;
const TEXTURES = /^(texImage[23]D|texSubImage[23]D|texStorage[23]D|compressedTex\w*|generateMipmap|createImageBitmap|readPixels)$/;
const PAINTED = /^(fillText|strokeText|measureText|drawImage|getImageData|putImageData|fillRect|clearRect|strokeRect|fill|stroke|clip|createLinearGradient|createRadialGradient|createPattern|toDataURL|toBlob|convertToOffscreen)$/;
const READING = /^(v8\.(compile|parse|produce|consume|deserialize)|V8\.(Compile|Parse|Deserialize|FinalizeDeserialization|CodeCache))/;
/** The kinds of work kept apart, for one sample: the innermost function that says which, or where the outermost began. */
const kindOf = (stack, reading) => {
  if (stack[0].functionName === "(garbage collector)") return "tidying memory";
  if (reading) return "reading the code (compiling)";
  for (const n of stack) {
    if (n.url) break;
    if (SHADERS.test(n.functionName)) return "shaders: compiled, linked, asked about";
    if (TEXTURES.test(n.functionName)) return "textures: handed to the graphics card";
    if (PAINTED.test(n.functionName)) return "pictures painted on canvases (signs, labels)";
  }
  if (stack.some((n) => /WebGLRenderer|renderObjects?|renderBufferDirect|setProgram/.test(n.functionName))) return "drawing: three.js's own work in a draw";
  const outer = stack.findLast((n) => n.url);
  if (!outer) return "the browser's own (layout, frames, the rest)";
  // A module's own top, before any function: a file being started. The room's entry builds the room there, so it isn't one.
  if (/^$|^\(anonymous\)$/.test(outer.functionName) && (outer.lineNumber ?? 0) <= 1 && !/\/walk\/main\.js$/.test(outer.url)) return "starting the code (each file's own top)";
  return "building and running the place";
};

/** `begins`: the mark it is counted from, `pressed` on the front page or `opened` for a place opened by its address. */
export function report(trace, read, begins = "pressed") {
  const events = trace.traceEvents;
  const mark = (name) => events.filter((e) => e.name === `enter:${name}` && /user_timing/.test(e.cat)).sort((a, b) => a.ts - b.ts)[0];
  const [start, drawn, ready, place, moves] = [begins, "drawn", "ready", "place", "moves"].map(mark);
  if (!start || !drawn || !ready || !moves) return [`not every mark is in the recording (${JSON.stringify({ start: !!start, drawn: !!drawn, ready: !!ready, moves: !!moves })}): nothing to say`];
  const { pid, tid } = moves;
  const from = start.ts;
  const out = [`first drawn picture ${ms(drawn.ts - from)} ms, ready ${ms(ready.ts - from)} ms,${place ? ` Cyberspace is the place ${ms(place.ts - from)} ms,` : ""} can move ${ms(moves.ts - from)} ms`];
  if (start.pid !== pid) out.push("(it began in another process: the work there isn't counted)");
  const thread = events.filter((e) => e.ph === "X" && e.dur && e.pid === pid && e.tid === tid);
  const readings = thread.filter((e) => READING.test(e.name));
  const { nodes, samples } = samplesOf(events, pid, tid);
  if (!samples.length) out.push("(the profiler said nothing of the page's thread: only the browser's kinds of work below)");
  const source = sourceOf(read);
  const label = (n) => `${n.functionName || "(no name)"}  ${n.url ? `${source(n.url, n.lineNumber ?? 0)}  ${new URL(n.url).pathname}:${(n.lineNumber ?? 0) + 1}` : ""}`;
  const top = (map, n, words) => {
    out.push(`-- ${words}`);
    for (const [name, t] of [...map].sort((a, b) => b[1] - a[1]).slice(0, n)) if (t > 500) out.push(`${ms(t)} ms  ${name}`);
  };
  const add = (map, k, t) => map.set(k, (map.get(k) ?? 0) + t);
  const spans = [["from the start to the first drawn picture", from, drawn.ts], ["from ready to moving", ready.ts, moves.ts]];
  if (drawn.ts < ready.ts) spans.splice(1, 0, ["from the first drawn picture to ready", drawn.ts, ready.ts]);
  for (const [words, a, b] of spans) {
    const [own, whole, files, kinds] = [new Map(), new Map(), new Map(), new Map()];
    let idle = 0;
    for (const s of samples) {
      const t = Math.min(b, s.at + s.for) - Math.max(a, s.at);
      if (t <= 0 || !nodes.has(s.node)) continue;
      const stack = [];
      for (let k = s.node; k && nodes.get(k); k = nodes.get(k).over) if (nodes.get(k).functionName !== "(root)") stack.push(nodes.get(k));
      if (!stack.length || stack[0].functionName === "(idle)") { idle += t; continue; }
      const n = stack[0];
      add(own, label(n), t);
      add(files, n.url ? source(n.url, n.lineNumber ?? 0) : n.functionName, t);
      for (const l of new Set(stack.map(label))) add(whole, l, t);
      add(kinds, kindOf(stack, readings.some((e) => e.ts <= s.at && s.at < e.ts + e.dur)), t);
    }
    out.push("", `== ${words}: ${ms(b - a).trim()} ms, of which ${ms(idle).trim()} ms waiting`);
    top(kinds, 12, "kinds of work, each moment counted once");
    top(own, 10, "the ten functions with the most work of their own");
    top(whole, 25, "functions with all they called (a caller and what it called are both here)");
    top(files, 10, "source files, their own work");
    top(selfTimes(thread, a, b), 10, "the browser's own account, each kind without what ran inside it");
  }
  return out;
}
