/** The place is there to be seen: what stood over it while it opened goes, softly, showing the place already drawn. */
export function openingDone(): void {
  const box = document.getElementById("opening");
  if (!box || box.classList.contains("gone")) return;
  // A press is the place's from now on.
  box.style.pointerEvents = "none";
  // Two frames on, so the place's own first picture is there under it.
  const go = (): void => {
    if (box.classList.contains("gone")) return;
    box.classList.add("gone");
    setTimeout(() => box.remove(), 400);
  };
  if (document.visibilityState === "hidden") return go();
  requestAnimationFrame(() => requestAnimationFrame(go));
  // A headset's page may be drawn no more by the window's own clock.
  setTimeout(go, 500);
}
/** The place met a fault while it was being built, and nothing more comes of it: said in place of "still loading". */
export function openingFault(): void {
  document.getElementById("opening")?.dispatchEvent(new CustomEvent("opening-fault"));
}
