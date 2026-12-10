// packages/sdk/src/audio-latency.ts
var LATENCY_MOST_S = 1;
function heardLatency(ctx) {
  const c = ctx;
  if (!c) return 0;
  const part = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : 0;
  return Math.min(LATENCY_MOST_S, part(c.baseLatency) + part(c.outputLatency));
}

export {
  LATENCY_MOST_S,
  heardLatency
};
