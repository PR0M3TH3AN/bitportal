# The Airlock in VR

BitBrowser asked for an Airlock drawn in VR, so that a visitor in a headset has no flat moment at `/go/` between
worlds. The owner wants every flat function in VR. The orchestrator approved this plan on 2026-12-09, with this order.
Nothing here is built yet.

## Why it goes flat today

- **A door in the room or in Cyberspace** runs `visitEntry` (`src/walk/main.ts`):
  - The kit's crossing chamber (`createCrossing`) shuts round the visitor in VR, with the world's title and address on
    its walls.
  - Then the room ends the XR session itself (`renderer.xr.getSession()?.end()`).
  - It moves the whole tab to `/go/?…&immersive`.
- **`/go/` is a flat page.** `src/go/airlock.ts` is about 1,070 lines of DOM, with no scene. It checks the door, then
  asks the visitor or goes straight through. It reaches the world with `immersive`, and the world offers VR again.
- **So the flat moment has two causes:** the room's own `end()`, and `/go/` being a page with no scene.

## 1. The Airlock's decision, on its own (no one to wait for)

Move what the Airlock decides out of `src/go/airlock.ts` into `src/shared/airlock-core.ts`, with no DOM. The module
covers:

- **The request.**
- **The site's proof,** checked that moment.
- **This copy's list.**
- **Whether to go straight through:**
  - been through before, with the same publisher;
  - nothing changed, warned about, or waiting for an answer;
  - suits the device.
- **What goes with the visitor:** `carriedOn`, blocked, moving, form, settings, the microphone and room record.
- **The arrival address:** `buildArrivalUrl`.

`/go/` then uses the module too, so the flat Airlock and the drawn one can't drift apart.

**Tests:** for the same door and the same visitor, the module's arrival address equals the one `/go/` builds today.
This covers a known door, a first door, a changed publisher, a warning, a question to answer, and the headset form.

**When:** once this plan is merged. It waits on nobody. It's about one PR.

## 2. The room's VR path (once the kit's chamber card is out)

**Built** (`src/walk/vr-airlock.ts`, on kit 0.143.0's `crossing.ask`). Doors that go nowhere (broken, blocked or held
by this copy's list, adult on a copy that won't open one) are a card with only Back, in `/go/`'s words (`deadEndOf`); a
site that hasn't adopted the protocol is a card with Back and Go, always asked, since it opens out of the headset. Kept
to `/go/` as a page: only going by name where the pass is signed here (only where this host names no sign-in address).

While the room is presenting, a door runs the module inside the crossing chamber instead of ending the session.

- **Straight through:**
  - The chamber's walls show the real address, whole, never cut short. BitPortal draws it, never the world.
  - A Stop button is shown for the second the check takes.
  - Then the tab goes straight to the world's arrival address. No `/go/` page loads.
- **Stop, or something to answer:** a card in the chamber shows:
  - where the door leads, with the full address;
  - the warnings, and the questions to answer first, for example blocking someone everywhere or a content warning;
  - the one line on what goes with the visitor;
  - Go and Back.
- **For this step only, two things stay flat:** pressing "More about this place" or Change ends the session and opens
  `/go/` as today, so nothing is lost. Step 3 draws them.
- **The site proof** is fetched from the room's page. The room's `connect-src` already allows `https:`.

**Keeping the headset on across the move** (BitBrowser's answer and the orchestrator's decision, 2026-12-09):
- **How BitBrowser carries it:**
  - The XR session isn't handed on. BitBrowser stays immersive, with its own waiting screen in between, about 150 ms
    on the headset.
  - The world gets `sessiongranted`, and the kit's `whenSessionGranted` enters VR with no press.
- **The room moves the top page itself.** For a world its chamber has cleared, the room calls `location.assign` on the
  top page, which BitBrowser carries. It doesn't call `nswp.navigate`, which always opens BitBrowser's own Airlock: the
  visitor would confirm twice. So they confirm once, in the chamber.
- **The move starts while the session is still held,** and the session ends with the page. The room never calls
  `end()` first and moves after. More than 2 s after an end, BitBrowser doesn't carry the move. Today's `visitEntry`
  ends first, and this path doesn't.
- **From inside `/shell/`'s frame,** it's `top.location.assign`. BitBrowser carries that from its chromium 0009, in its
  next build. Until then, a move from inside the frame lands flat.
- **The 3 s rule:** a world must enter on `sessiongranted` within 3 s, or BitBrowser shows it flat. Kit worlds do, via
  `whenSessionGranted`. A world that doesn't arrives flat, and that's the world's to fix, not BitPortal's.
- **Other browsers:** nothing carries the session. The room ends it, as today, and the world offers VR again. Only the
  card is new there. Where a browser grants `sessiongranted` on navigation, the same top-page move works as it does in
  BitBrowser.

**Needs, from the kit (the builder's queue):** a card in the crossing chamber with:
- lines of text, and an address line that's never cut short;
- two or three buttons;
- pressed by ray and by hand.

It could be `crossing.ask({...})` or a general VR panel. The chamber already draws a title and an address, so this
extends it.

**Trials, with the made-up headset, in the room and in Cyberspace:**
- A known door goes straight through: no `/go/` load, and the same arrival address as the flat Airlock.
- The top page's move starts while the session is still presenting: the trial records the order of the move and the
  session's `end`, and fails if `end` comes first. It runs from the room and from inside `/shell/`'s frame.
- A first door shows the card in VR, and Go and Back both work.
- The address on the card is BitPortal's drawing of the real one, whatever the world calls itself.

About one PR, after the kit's card.

## 3. "More about this place" and Change, drawn in the chamber

**Built** (kit 0.144.0). A kit card page holds only lines, so the switches stand on the card itself, below its lines:
block everywhere (when asked), stay in the room and the microphone (only with staying), "Skip this screen next time"
(only for verified worlds) and "Always stop here". "Go as" is a choice on the card where there is more than one way to
go. "More about this place" is the card's page, with the address, what the world says, what it is, its comfort, who
it is for, the kit note, the download and how long the check took. Each change is said back on the card and stops the
countdown. The words are airlock-core's (`aboutWords`, `GO_AS_NOTES`, `goingWords`), shared with `/go/`.

These finish the room's path, so no part of the Airlock is flat from a door in the room or in Cyberspace.

- **"More about this place"** becomes a second page of the chamber's card. It holds:
  - the full address;
  - what the world says about itself;
  - how the visitor will arrive;
  - whether to stay in the room they were in;
  - "Always stop here for this world".
  Opening it holds the crossing where it is, as it does flat, including the countdown to a known world.
- **Change,** for what goes with the visitor, becomes switches on the card. The choices and their defaults are the
  module's, the same as `/go/`'s.
- **From the kit:** the card needs pages, a back button, and switches.
- **Trials:** both open and close in VR. A choice made there is what arrives at the world, the same as the flat
  Change's.

## 4. `/go/` drawn in VR, for a world's own doors

**Built** (`src/go/vr.ts`, kit 0.144.0). Arrived at with `immersive`, `/go/` loads its headset scene (a chunk of its
own; the page's up-front load is unchanged, 679 KB) and runs the room's `crossInVr` there, on the same door check. The
session starts through the kit's `addViewControls` on `/go/`'s menu: granted with no press where the browser grants it,
else "Launch", and "Look around on this screen" is the flat Airlock. That adds the kit's headset item to `/go/`'s menu,
for a headset visitor only. Back on the card is `history.back()`, to the world they came from. Stopped in the headset,
or a door the card doesn't carry, the session ends and the page asks, never going straight through. The move is the
room's own (`moveWhileHeld`, now shared). `trials/airlock-vr-go.mjs` checks it.

A world's own doors to other worlds still go through `/go/` as a page. A world isn't BitPortal's to draw in, so the
Airlock can't be in its scene. So `/go/` gets a WebXR scene of its own, the same chamber and card as steps 2 and 3,
shown when it's arrived at from a headset.

**What it costs:**
- **Weight:** `/go/` is 29 KB of script today. three.js and the kit's chamber add the shared 3D chunk (about 640 KB,
  162 KB compressed). It's loaded only when `/go/` is arrived at with `immersive`, so a desk or phone visitor's
  `/go/` stays as it is. A visitor coming from the room already has the chunk cached.
- **A session on arrival:** the page needs an XR session without a press:
  - `sessiongranted`, which BitBrowser gives a page it carried (under the same 3 s rule), and some other browsers do
    too;
  - otherwise a press, the same "Enter VR" a world shows today.
  Where none of these is there, the flat moment remains in that browser. The trial says so rather than hiding it.
- **Content rules:** none change. `/go/` already allows `xr-spatial-tracking=(self)`, and `script-src 'self'` covers
  the shared chunk. Nothing a browser keeps gets longer.
- **Work:** about one PR, after step 3, reusing its card.
- **Trials:**
  - A world's door, taken in the made-up headset, lands on `/go/` presenting, with the card drawn.
  - Go reaches the world with `immersive`.
  - A desk visitor's `/go/` loads no 3D chunk.

## Order

1. `airlock-core` and its tests: start once this plan is merged.
2. The room's VR path: when the kit's chamber card is out. Moves from inside `/shell/`'s frame are carried from
   BitBrowser's next build (chromium 0009).
3. "More about this place" and Change, in the chamber.
4. `/go/` drawn in VR, for a world's own doors.

## After step 4: the way home and changing your look

**Built** (`src/shared/carry-session.ts`). `/go/` only passes these on to the room. In BitBrowser, from a headset, in a
page of its own, it waits up to 1.5 s for `sessiongranted`, takes the session, and moves on holding it: the move
BitBrowser carries. Otherwise it moves at once, as before.
