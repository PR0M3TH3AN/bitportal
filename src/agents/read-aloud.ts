import type { createChimera, SpeechLine, SpeechVoice } from "nswp-sdk/three";

type Provider = "codex" | "claude";
const base = { engine: "chimera-60ae9f9", language: "en" } as const;
export const profiles: Record<Provider, SpeechVoice> = {
  codex: { ...base, pitch: 132, shape: 20, pace: 87, roughness: 1, breath: 2 },
  claude: { ...base, pitch: 172, shape: 76, pace: 86, roughness: 0, breath: 3 },
};

// A small repeatable variation per conversation, including across devices and surfaces.
// The identifier stays here. Only the numeric voice parameters go to the speech worker.
export function threadVoice(kind: Provider, thread: string): SpeechVoice {
  const profile = profiles[kind];
  if (!thread) return profile;
  let value = 0;
  for (const char of thread) value = (Math.imul(value, 31) + char.charCodeAt(0)) >>> 0;
  return { ...profile, pitch: profile.pitch + value % 15 - 7,
    shape: profile.shape + (value >>> 8) % 11 - 5, pace: profile.pace + (value >>> 16) % 5 - 2 };
}

// Short lines stay within the kit's ten-second synthesis budget. Never read attachment data aloud.
export function phrases(text: string) {
  const clean = text.replace(/^[ \t]*\{"(?:bitagentsFile"|bitagentsRequest"|type":"forge-review").*$/gm, "")
    .replace(/!?\[([^\]\n]+)\]\(https?:\/\/[^)\n]*\)/gi, "$1")
    .replace(/https?:\/\/[^\s<>]+/gi, s => "link" + (s.match(/[.!?,]$/)?.[0] || ""))
    .replace(/^\s*(?:#{1,6}|[-*+>])\s+/gm, "").replace(/[*~\x60]/g, "")
    .replace(/[\x00-\x09\x0b-\x1f<>]/g, " ").replace(/\b(VR|XR|AI|API|UI|URL|USB|GPU|CPU|PR)\b/g, w => w.split("").join(" "))
    .replace(/\bBit(Portal|Login|Relay|Browser)\b/g, "Bit $1").replace(/[ \t]+/g, " ").trim();
  const result: string[] = [];
  // The engine already supplies a short release at the end of each line.
  for (let part of clean.split(/\n+|(?<=[.!?])\s+/)) {
    part = part.trim();
    while (part.length > 54) {
      const head = part.slice(0,55);
      const pause = Math.max(...[", ", "; ", ": ", " — "].map(mark => head.lastIndexOf(mark)));
      let at = pause >= 16 ? pause + 1 : head.lastIndexOf(" ");
      if (at <= 0) at = /[\ud800-\udbff]/.test(head[53]!) ? 53 : 54;
      result.push(part.slice(0,at));
      part = part.slice(at).trimStart();
    }
    if (part) result.push(part);
  }
  return result;
}

// CHIMERA includes a short release on each clip. Leave extra space after a
// sentence, but keep words together across an artificial length boundary.
export function pauseAfter(line: string) {
  return /[.!?]$/.test(line) ? 210 : /[,;:]$/.test(line) ? 80 : 0;
}

/** One private, cancellable reading. No stored audio, remote TTS or speech before a press. */
export function reader(say: (message: string) => void) {
  let audio: AudioContext | undefined;
  let player: ReturnType<typeof createChimera> | undefined;
  let native = false;
  let current: unknown;
  let update: ((active: boolean) => void) | undefined;
  let generation = 0;
  function stop() {
    generation++;
    player?.dispose();
    player = undefined;
    if (audio) void audio.close().catch(() => {});
    audio = undefined;
    if (native) window.speechSynthesis.cancel();
    native = false;
    current = undefined;
    const done = update;
    update = undefined;
    done?.(false);
  }
  async function read(text: string, token: unknown, kind: Provider, changed: (active: boolean) => void, thread = "") {
    const same = current === token;
    stop();
    if (same) return;
    const lines = phrases(text);
    if (!lines.length) return;
    const job = generation;
    current = token;
    update = changed;
    changed(true);
    const profile = threadVoice(kind, thread);
    const line = (text: string): SpeechLine => ({ text, voice: profile, mood: "neutral" });
    let i = 0;
    try {
      // Resume in the press handler, before the lazy import on phones.
      const ctx = audio = new AudioContext();
      await ctx.resume();
      const { createChimera } = await import("nswp-sdk/three");
      if (job !== generation) return;
      const channel = player = createChimera({
        context: ctx, voices: ctx.destination, audible: () => job === generation && !document.hidden,
        holdMusicBack: () => () => {},
      }, () => new Worker("/agent-voice/worker.js", { type: "module" }));
      for (; i < lines.length && job === generation; i++) {
        const next = lines[i + 1];
        let finish!: () => void;
        const ended = new Promise<void>(resolve => { finish = resolve; });
        const result = await channel.speak(line(lines[i]!), next ? line(next) : undefined,
          { output: ctx.destination, speaking: duration => { if (!duration) finish(); } });
        if (result !== "played") break;
        await ended;
        const pause = pauseAfter(lines[i]!);
        if (pause && next && job === generation) await new Promise(resolve => setTimeout(resolve, pause));
      }
    } catch { /* A device may have a local voice even when it cannot run this worker. */ }
    if (job !== generation) return;
    if (i === lines.length) return stop();
    player?.dispose();
    player = undefined;
    const fail = () => {
      if (job !== generation) return;
      stop();
      say("Couldn’t read this reply. Check device audio or try again.");
    };
    try {
      const engine = window.speechSynthesis;
      const voices = engine?.getVoices().filter(v => v.localService) ?? [];
      const voice = voices.find(v => v.lang === navigator.language) ?? voices.find(v => /^en\b/i.test(v.lang)) ?? voices[0];
      if (!voice || !window.SpeechSynthesisUtterance) return fail();
      native = true;
      const next = () => {
        if (job !== generation) return;
        if (i === lines.length) return stop();
        try {
          const phrase = new SpeechSynthesisUtterance(lines[i++]!);
          phrase.voice = voice;
          phrase.pitch = profile.pitch / 150;
          phrase.rate = profile.pace / 100;
          phrase.lang = voice.lang;
          phrase.onend = next;
          phrase.onerror = fail;
          engine.speak(phrase);
        } catch { fail(); }
      };
      next();
    } catch { fail(); }
  }
  return { stop, read, active: () => current !== undefined };
}
