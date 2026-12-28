// What stands on a page while the place it opens is on its way: in the page itself and its style (public/bitportal.css,
// "Opening"), so it is there before any code is. The same on the room's page, Cyberspace's, and the page that keeps the
// screen, at the same spot, so an arrival that goes through all three shows one sign from first to last.
//
// Each line has its place from the start: nothing moves when one comes. When each comes is the style's (3, 10 and 25 s).
const MOVE = {
  phone: "Drag to look. Tap the floor to walk. Tap a door to walk to it, and again to go in.",
  desk: "The mouse looks around. W, A, S and D walk. Walk into a door to go in.",
  casual: "Drag to look around. Click where you want to stand. Click a door to walk to it, and again to go in.",
  headset: "Point at the floor and select to step there. Walk into a door to go in.",
};
export const LEAD = "3D worlds you walk into, right in your browser. No app, no account.";

/** `sure`: whether those words are right wherever this page is asked from. If not, the page's own script says which place it is. */
export function openingHtml(words, sure) {
  return `<div id="opening" class="opening">
<p class="opening-name${sure ? "" : " unsure"}">${words}</p>
<p class="opening-at"></p>
<p class="opening-brand">BitPortal</p>
<div class="opening-door" aria-hidden="true"><i></i><i></i><i></i></div>
<p class="opening-lead">${LEAD}</p>
<p class="opening-how">${Object.entries(MOVE).map(([how, said]) => `<span class="for-${how}">${said}</span>`).join("")}</p>
<div class="opening-notes">
<p class="opening-still">Still loading. The first visit takes longest.</p>
<p class="opening-slow">Your connection seems slow. Still loading.</p>
<p class="opening-failed">This didn't load. Check your connection.</p>
</div>
<p class="opening-do"><a class="button opening-again" href="">Try again</a></p>
</div>
<p id="opening-aloud" class="shell-aloud" role="status"></p>
<script src="/opening.js"></script>`;
}

const HOLE = "<!-- opening -->";
/** A page with its opening put in, or the build stops. */
export function withOpening(page, words, sure = false) {
  if (page.split(HOLE).length !== 2) throw new Error(`build: a page needs ${HOLE} once`);
  return page.replace(HOLE, () => openingHtml(words, sure));
}
