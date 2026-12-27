// Only a fresh pull at the edge counts. Leave scrolling, selection, pinch zoom
// and horizontal tables to the browser, including the swipe that reaches the edge.
export function pullRefresh(area: HTMLElement, edge: "top" | "bottom", button: HTMLButtonElement, refresh: () => Promise<void>) {
  const direction = edge === "top" ? 1 : -1;
  const atEdge = () => direction === 1 ? area.scrollTop <= 1 : area.scrollHeight - area.clientHeight - area.scrollTop <= 1;
  const available = () => !document.hidden && !button.hidden && !button.disabled && area.clientHeight > 0;
  let start: Touch | undefined;
  // A touch stays with the row it began on, also when the list is drawn anew under the finger. That row is then out of
  // the page and `area` hears no more of it, so the row itself is listened to.
  let touched: EventTarget | null = null;
  const cancel = () => {
    start = undefined;
    touched?.removeEventListener("touchmove", move);
    touched?.removeEventListener("touchend", end);
    touched?.removeEventListener("touchcancel", cancel);
    touched = null;
    button.classList.remove("armed");
    button.style.removeProperty("--pull");
  };
  const run = async () => {
    cancel();
    if (!available()) return;
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    try {
      // Limit repeated pulls and keep feedback visible even on fast relays.
      await Promise.all([refresh(), new Promise(done => setTimeout(done, 2000))]);
    } finally {
      button.disabled = false;
      button.removeAttribute("aria-busy");
    }
  };
  button.onclick = run;
  area.addEventListener("touchstart", e => {
    cancel();
    if (available() && atEdge() && e.touches.length === 1 && !(e.target as Element).closest("canvas,audio,video")) {
      start = e.touches[0];
      touched = e.target;
      touched!.addEventListener("touchmove", move, { passive: true });
      touched!.addEventListener("touchend", end);
      touched!.addEventListener("touchcancel", cancel);
    }
  }, { passive: true });
  function move(event: Event) {
    const e = event as TouchEvent;
    if (!start) return;
    const t = e.touches[0];
    if (!t || e.touches.length !== 1 || !atEdge() || window.getSelection()?.isCollapsed === false) return cancel();
    const dy = direction * (t.clientY - start.clientY);
    const dx = Math.abs(t.clientX - start.clientX);
    if (dy < -6 || dx > Math.max(8, dy)) return cancel();
    const pull = Math.min(1, Math.max(0, dy / 64));
    button.style.setProperty("--pull", pull * 270 + "deg");
    button.classList.toggle("armed", pull === 1);
  }
  function end() {
    if (start && button.classList.contains("armed") && atEdge()) void run();
    else cancel();
  }
  // One wheel/trackpad gesture, even when it has a long inertial tail.
  let last = -Infinity, distance = 0;
  area.addEventListener("wheel", e => {
    if (e.timeStamp - last > 250) distance = 0;
    last = e.timeStamp;
    if (!available() || !atEdge() || e.ctrlKey || e.shiftKey || e.deltaY * direction >= 0 || Math.abs(e.deltaX) > Math.abs(e.deltaY))
      return void (distance = -Infinity);
    distance += Math.abs(e.deltaY) * (e.deltaMode === 1 ? 20 : e.deltaMode === 2 ? area.clientHeight : 1);
    if (distance >= 60) {
      distance = -Infinity;
      void run();
    }
  }, { passive: true });
  return cancel;
}
