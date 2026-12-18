/** Speak one reply at a time. Do not route private session history to a network voice. */
export function reader(say: (message: string) => void) {
  let active: SpeechSynthesisUtterance | undefined;
  let current: HTMLButtonElement | undefined;
  function stop() {
    if (!active) return;
    active = undefined;
    if (current) current.textContent = "Read aloud";
    current = undefined;
    window.speechSynthesis.cancel();
  }
  function read(text: string, button: HTMLButtonElement) {
    const same = current === button;
    stop();
    if (same) return;
    const engine = window.speechSynthesis;
    const voices = engine?.getVoices().filter(v => v.localService) ?? [];
    const language = navigator.language.split("-")[0]!.toLowerCase();
    const voice = voices.find(v => v.lang === navigator.language) ??
      voices.find(v => v.lang.toLowerCase().split(/[-_]/)[0] === language) ?? voices[0];
    if (!voice || !window.SpeechSynthesisUtterance) return say("No on-device voice is available. Check your device’s speech settings.");
    current = button;
    button.textContent = "Stop reading";
    say("");
    const remaining = text.match(/[\s\S]{1,180}(?:\s|$)|[\s\S]{1,180}/gu) ?? [];
    const next = () => {
      const words = remaining.shift();
      if (!words) return stop();
      const phrase = new SpeechSynthesisUtterance(words);
      active = phrase;
      phrase.voice = voice;
      phrase.lang = voice.lang;
      phrase.onend = () => { if (active === phrase) next(); };
      phrase.onerror = () => {
        if (active !== phrase) return;
        stop();
        say("Reading stopped. Check your audio and try again.");
      };
      engine.speak(phrase);
    };
    next();
  }
  // Some engines discover their voices only after the first call.
  window.speechSynthesis?.getVoices();
  return { stop, read };
}
