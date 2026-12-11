// packages/sdk/src/audio-latency.ts
import { cleanSoundNudge } from "@nswp/core";
var LATENCY_MOST_S = 1;
function saidLatency(ctx) {
  const c = ctx;
  if (!c) return 0;
  const part = (v) => typeof v === "number" && Number.isFinite(v) && v > 0 ? v : 0;
  return Math.min(LATENCY_MOST_S, part(c.baseLatency) + part(c.outputLatency));
}
function heardLatency(ctx) {
  if (!ctx) return 0;
  return Math.min(LATENCY_MOST_S, Math.max(0, saidLatency(ctx) + nudgeMs / 1e3));
}
var nudgeMs = 0;
function setSoundNudge(ms) {
  nudgeMs = cleanSoundNudge(ms) ?? 0;
}
function soundNudge() {
  return nudgeMs;
}

export {
  LATENCY_MOST_S,
  saidLatency,
  heardLatency,
  setSoundNudge,
  soundNudge
};
