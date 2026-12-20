import type { Agents } from "../shared/agents.js";

// A single small WebM fits inside a sealed command. It is never appended to a thread,
// uploaded to a file server or passed to an agent. Ignore late completions after navigation.
export function computerMic(agents: Agents, target: () => string | undefined, button: HTMLButtonElement,
    say: (words: string) => void, insert: (text:string) => void, redraw: () => void) {
  const mimeType = "audio/webm;codecs=opus";
  let recorder: MediaRecorder | undefined;
  let stream: MediaStream | undefined;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  let generation = 0;
  let busy = false;
  let armed = false;
  const host = () => agents.computers().find(v => v.host.pubkey === target() && v.dictation && !v.trouble);
  const release = () => {
    clearTimeout(timeout);
    stream?.getTracks().forEach(t => t.stop());
    stream = undefined;
    recorder = undefined;
  };
  function cancel() {
    generation++;
    armed = busy = false;
    if (recorder?.state === "recording") recorder.stop();
    release();
  }
  const reason = (e:unknown) => e instanceof DOMException && e.name === "NotAllowedError"
    ? "Microphone blocked. Check this site’s microphone permission and Brave’s microphone access in device settings, or use the keyboard mic."
    : "Couldn’t record audio. Try the keyboard microphone.";
  async function press() {
    if (recorder?.state === "recording") { recorder.stop(); return; }
    const v = host();
    if (!v || busy) return;
    if (!armed) {
      armed = true;
      say("Record up to 9 seconds in English. Send encrypted audio to " + (v.state?.host || v.host.name) +
          " for local transcription. Only the draft comes back. Tap Record to start.");
      redraw();
      return;
    }
    const token = ++generation;
    const current = () => token === generation && target() === v.host.pubkey && !document.hidden;
    function finish(message:string) {
      if (token !== generation) return;
      cancel();
      say(message);
      redraw();
    }
    armed = false;
    busy = true;
    say("Waiting for microphone access…");
    redraw();
    try {
      const input = await navigator.mediaDevices.getUserMedia({audio:{channelCount:1},video:false});
      if (!current()) { input.getTracks().forEach(t=>t.stop()); return; }
      stream = input;
      const capture = recorder = new MediaRecorder(input,{mimeType,audioBitsPerSecond:11000});
      const parts: Blob[] = [];
      capture.ondataavailable = e => parts.push(e.data);
      capture.onerror = () => finish("Recording failed. Try your keyboard microphone.");
      capture.onstop = async () => {
        if (!current()) return;
        release();
        const clip = new Blob(parts);
        if (!clip.size || clip.size > 16500) return finish("No usable audio. Try a shorter recording.");
        say("Transcribing on your computer…");
        redraw();
        try {
          const bytes = new Uint8Array(await clip.arrayBuffer());
          if (!current() || !host()) return finish("Computer disconnected. Try again.");
          const result = await agents.ask(v.host,"dictate",{audio:btoa(String.fromCharCode(...bytes))},55000);
          if (!current()) return;
          const words = result.content.transcript;
          if (result.ok && typeof words === "string" && words.trim() && words.length <= 2000) {
            cancel();
            insert(words.trim());
            redraw();
          } else finish(result.why || "No transcript received. Try your keyboard microphone.");
        } catch { finish("Transcription failed. Try your keyboard microphone."); }
      };
      capture.start();
      timeout = setTimeout(()=>{ if (capture.state === "recording") capture.stop(); },9000);
      say("Recording · tap Stop to transcribe.");
      redraw();
    } catch (e) { finish(reason(e)); }
  }
  return {
    press,cancel, busy:()=>busy,
    paint(disabled:boolean) {
      button.hidden = !host() || !globalThis.MediaRecorder?.isTypeSupported?.(mimeType) || !navigator.mediaDevices?.getUserMedia;
      button.disabled = disabled || (busy && recorder?.state !== "recording");
      button.textContent = recorder?.state === "recording" ? "Stop recording" : armed ? "Record" : busy ? "Working…" : "Dictate on computer";
    },
  };
}
