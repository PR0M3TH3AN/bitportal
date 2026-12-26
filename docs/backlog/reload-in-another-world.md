# A reload of the tab in somebody else's world

**What happens.** BitPortal keeps one page on the screen (`/shell/`) and shows each place in a frame in it. When the
visitor reloads the tab, the browser calls the framed page's load "navigate", not "reload". The kit puts people back
where they stood, and into the room they had joined, only after a "reload". So they arrive at the entrance.

Proven for BitPortal's own room (2026-12-23, `trials/outer-page-refresh.mjs`). For a world on another site it follows
from the same code; not tried.

**Why the mend for our own places doesn't reach it.** There the page around leaves a mark in the tab's storage, which the
room reads. Another site's page has a storage of its own, and must not be able to read ours.

**A thought on how.** The page around says it in the word it already answers a world's `here` with: this load follows a
reload of the tab. Things to get right:

- The word comes after the world has started, so the kit has to wait for it, or put them back a moment later, before the
  first picture.
- It is said once, only to the first place after the reload, and only if that is the place that was there before it. A
  door taken afterwards is an arrival.
- The microphone opens only by the rules it has now: this client's own word, for a frame it was lent to.
- It tells a world nothing new about the visitor: a page loaded by itself knows this already.

It is the kit's protocol (`protocol/02-doors.md`), so it starts with the NSWP builder.
