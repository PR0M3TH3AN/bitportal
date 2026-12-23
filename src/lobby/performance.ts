import { available, submission } from "./pulse-submission.js";

export function summarize(intervals: Float64Array) {
  if (intervals.length < 2) return;
  let slowFrames = 0, total = 0;
  for (const ms of intervals) {
    if (!Number.isFinite(ms) || ms <= 0 || ms > 1000) return;
    total += ms;
    if (ms > 50) slowFrames++;
  }
  if (total < 10000) return;
  intervals.sort();
  const middle = intervals.length >> 1;
  const median = (intervals[middle]! + intervals[(intervals.length - 1) >> 1]!) / 2;
  return { fps: Math.round(1000 / median), peakMs: Math.round(intervals[intervals.length - 1]!), slowFrames };
}

/**
 * Asked before anything is sent. Who can read it is said in BitPulse's own sentence, the same word for word in every app
 * that sends there.
 */
export const SEND_QUESTION =
  "Send only these numbers and a random receipt to BitPulse? BitPulse's operator and the operator's own AI assistants can read it. " +
  "Cloudflare sees your IP. Encrypted reports stay up to 7 days, with up to 30 more days in backups.";

// A deliberate foreground benchmark. No automatic observer, identity, storage or access to door data.
export function performanceCheck(dialog: HTMLDialogElement, allowed: () => boolean) {
  const section = document.createElement("section");
  if (!available("bitportal") || !allowed()) return section;
  const title = document.createElement("h3");
  title.textContent = "Lobby performance";
  const note = document.createElement("p");
  note.className = "small";
  note.textContent = "Check how smoothly this lobby updates for 10 seconds. Stay on this page. Results stay here unless you send them.";
  const status = document.createElement("p");
  status.setAttribute("role", "status");
  status.className = "small";
  const actions = document.createElement("div");
  actions.className = "actions";
  const control = (label: string) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "button";
    b.textContent = label;
    return b;
  };
  const run = control("Run check");
  section.append(title, note, status, actions);
  actions.append(run);
  let frame = 0;
  const ready = () => available("bitportal") && dialog.open && section.isConnected && allowed();
  run.onclick = () => {
    if (!ready()) return;
    const life = new AbortController();
    const signal = life.signal;
    const stop = control("Discard");
    const clear = () => {
      cancelAnimationFrame(frame);
      life.abort();
      actions.replaceChildren(run);
      status.textContent = "";
    };
    stop.onclick = clear;
    dialog.addEventListener("close", clear, { signal });
    window.addEventListener("pagehide", clear, { signal });
    document.addEventListener("visibilitychange", clear, { signal });
    window.addEventListener("storage", clear, { signal });
    actions.replaceChildren(stop);
    status.textContent = "Measuring for 10 seconds…";
    const times = new Float64Array(6000);
    let start = -1, last = -1, count = 0;
    function tick(t: number) {
      if (!dialog.open || !section.isConnected || signal.aborted || document.hidden) return clear();
      if (start === -1) start = t;
      else if (count < times.length) times[count++] = t - last;
      else return clear();
      last = t;
      if (t - start < 10000) {
        frame = requestAnimationFrame(tick);
        return;
      }
      const result = summarize(times.subarray(0, count));
      const send = result && ready() && submission("bitportal", result);
      if (!result || !send) {
        clear();
        status.textContent = "Check interrupted. Try again in a visible tab.";
        return;
      }
      status.textContent = "Median browser cadence " + result.fps + " FPS · longest gap " + result.peakMs +
        " ms · " + result.slowFrames + " gaps over 50 ms. " + SEND_QUESTION;
      const submit = control("Send to BitPulse");
      actions.prepend(submit);
      submit.onclick = async event => {
        if (!event.isTrusted || submit.disabled || !ready()) return;
        submit.disabled = stop.disabled = true;
        const receipt = await send(event, signal);
        if (signal.aborted) return;
        if (receipt) {
          clear();
          status.textContent = "Sent to BitPulse. Receipt " + receipt;
        } else {
          submit.disabled = stop.disabled = false;
          submit.textContent = "Unconfirmed · Retry";
        }
      };
    }
    frame = requestAnimationFrame(tick);
  };
  return section;
}
