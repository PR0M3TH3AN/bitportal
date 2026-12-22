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

export function report(trace, read) {
  const events = trace.traceEvents;
  const mark = (name) => events.filter((e) => e.name === `enter:${name}` && /user_timing/.test(e.cat)).sort((a, b) => a.ts - b.ts)[0];
  const [pressed, ready, place, moves] = ["pressed", "ready", "place", "moves"].map(mark);
  if (!pressed || !moves) return ["no marks for the press and the arrival in the recording: nothing to say"];
  const { pid, tid } = moves;
  const from = pressed.ts;
  const to = moves.ts;
  const out = [`from the press: ready ${ms((ready?.ts ?? NaN) - from)} ms, Cyberspace is the place ${ms((place?.ts ?? NaN) - from)} ms, can move ${ms(to - from)} ms`];
  if (pressed.pid !== pid) out.push("(the front page ran in another process: its own work isn't counted)");
  const thread = events.filter((e) => e.ph === "X" && e.dur && e.pid === pid && e.tid === tid);
  const top = (map, n, words) => {
    out.push(`-- ${words}`);
    for (const [name, t] of [...map].sort((a, b) => b[1] - a[1]).slice(0, n)) if (t > 0) out.push(`${ms(t)} ms  ${name}`);
  };
  const { nodes, samples } = samplesOf(events, pid, tid);
  if (!samples.length) out.push("(the profiler said nothing of the page's thread: only the kinds of work below)");
  const source = sourceOf(read);
  const label = (n) => `${n.functionName || "(no name)"}  ${n.url ? `${source(n.url, n.lineNumber ?? 0)} ${new URL(n.url).pathname}:${(n.lineNumber ?? 0) + 1}` : ""}`;
  for (const [words, a, b] of [["press to ready", from, ready?.ts ?? to], ["ready to moving", ready?.ts ?? to, to]]) {
    out.push(`\n== ${words}: ${ms(b - a)} ms`);
    top(selfTimes(thread, a, b), 14, "the browser's own kinds of work, each without what ran inside it");
    const own = new Map();
    const whole = new Map();
    const files = new Map();
    const add = (map, k, t) => map.set(k, (map.get(k) ?? 0) + t);
    for (const s of samples) {
      const t = Math.min(b, s.at + s.for) - Math.max(a, s.at);
      const n = nodes.get(s.node);
      if (t <= 0 || !n || /^\((idle|root)\)$/.test(n.functionName)) continue;
      add(own, label(n), t);
      add(files, n.url ? source(n.url, n.lineNumber ?? 0) : n.functionName, t);
      const met = new Set();
      for (let k = s.node; k && nodes.get(k); k = nodes.get(k).over) {
        const l = label(nodes.get(k));
        if (nodes.get(k).functionName !== "(root)" && !met.has(l)) { met.add(l); add(whole, l, t); }
      }
    }
    top(files, 18, "by source file, its own work only (a name with no file is the browser's)");
    top(own, 22, "functions, their own work only");
    top(whole, 40, "functions, with all they called");
  }
  return out;
}
