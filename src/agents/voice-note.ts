// Audio attachments use the same review and encrypted upload path as a chosen
// file. Capturing never starts transcription, uploads a file or sends a turn.
export function voiceNote(button:HTMLButtonElement, discard:HTMLButtonElement,
  ready:(file:File)=>void, say:(message:string)=>void, redraw:()=>void) {
  let recorder:MediaRecorder|undefined, stream:MediaStream|undefined;
  let generation=0, busy=false, kept=false, timer:ReturnType<typeof setInterval>|undefined;
  let after: (() => void) | undefined;
  const supported=!!navigator.mediaDevices?.getUserMedia && typeof MediaRecorder!=="undefined" &&
    MediaRecorder.isTypeSupported?.("audio/webm;codecs=opus") === true;
  function cancel(){
    generation++;
    busy=kept=false;
    // onstop stages the file in this same turn. Only then may the panel forget the thread.
    if (after) { queueMicrotask(after); after=undefined; }
    clearInterval(timer);
    if(recorder?.state==="recording") recorder.stop();
    stream?.getTracks().forEach(t=>t.stop());
    recorder=stream=undefined;
    discard.hidden=true;
    button.setAttribute("aria-pressed","false");
    button.setAttribute("aria-label","Record a voice note");
    button.title="Record a voice note";
  }
  discard.onclick=()=>{cancel();say("Recording discarded.");redraw();};
  async function press(){
    if (recorder?.state==="recording") { recorder.stop(); return; }
    if (!supported || busy) return;
    const token=++generation;
    busy=true;
    discard.hidden=false;
    say("Waiting for microphone access…");
    redraw();
    const fail=(message:string)=>{if(token===generation){cancel();say(message);redraw();}};
    try {
      const input=await navigator.mediaDevices.getUserMedia({audio:true,video:false});
      if(token!==generation || document.hidden){
        input.getTracks().forEach(t=>t.stop());
        return fail("Recording cancelled.");
      }
      stream=input;
      const capture=recorder=new MediaRecorder(input,{mimeType:"audio/webm;codecs=opus",audioBitsPerSecond:64000});
      const parts:Blob[]=[];
      let size=0;
      capture.ondataavailable=e=>{
        if(token!==generation) return;
        size+=e.data.size;
        if(size>1_999_972) return fail("Voice note too large. Try a shorter recording.");
        parts.push(e.data);
      };
      capture.onerror=()=>fail("Couldn’t record audio. Try attaching a file.");
      capture.onstop=()=>{
        if(token!==generation) return;
        if(!size) return fail("No voice note saved.");
        const early=kept;
        cancel();
        say(early ? "The recording stopped as this went out of sight. What you said until then is here." : "Voice note ready. Listen before sending.");
        ready(new File(parts,"Voice-note.webm",{type:"audio/webm"}));
        redraw();
      };
      capture.start(1000);
      button.setAttribute("aria-pressed","true");
      button.setAttribute("aria-label","Stop recording");
      button.title="Stop recording";
      const start=Date.now();
      const tick=()=>{
        const elapsed=Math.floor((Date.now()-start)/1000);
        if(elapsed>=120 && capture.state==="recording") { capture.stop(); return; }
        say("Recording voice note · "+Math.floor(elapsed/60)+":"+String(elapsed%60).padStart(2,"0")+" / 2:00 · Tap stop to review.");
      };
      timer=setInterval(tick,1000);
      tick();
    } catch {fail("Couldn’t record. Check microphone access or attach an audio file.");}
  }
  /** The page goes out of sight: nobody is recorded there, so the microphone is off at once. What they said so far stays. */
  function leave(){
    if(!recorder) return cancel();
    kept=true;
    const input=stream, last=recorder, at=generation;
    stream=undefined;
    clearInterval(timer);
    if(recorder.state==="recording") recorder.stop();
    input?.getTracks().forEach(t=>t.stop());
    // A browser that never says it has stopped: what came until then is kept all the same, and the button works again.
    setTimeout(()=>{if(at===generation) last.onstop?.(new Event("stop"));},3000);
  }
  function afterLeave(done: () => void): boolean {
    if (!kept) return false;
    after=done;
    return true;
  }
  return {cancel,leave,afterLeave,press,supported,busy:()=>busy};
}
