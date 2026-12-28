# Full screen in every world

The owner, 2026-12-04: "why on the Tidal clock map do i drop out of full screen when going to and from it? … We should
never be dropping out of full screen", and, asked: "Yes open it so any supported announced world. So we can move freely
without dropping out of fullscreen. Again, i will keep saying this. Bitportal is 1 place. And again ill keep saying this,
if a user turns on their mic, it should not matter what world they go to. The wanted their mic on. So it should stay on."
NSWP `docs/backlog/full-screen-kept-in-every-world.md` has the finding. A design first; nothing here is built yet.

## Why it drops today

- **Only ten sites are framed.** The page that keeps the screen (`/shell/`) shows a world in its frame only where
  `showsInShell` says so (`src/shared/shell.ts` 33): this site's own `/walk/` and `/go/`, and the ten origins in
  `src/shared/shell-worlds.json`.
- **The content rule says the same.** `/shell/`'s `frame-src` lists exactly those ten and the sign-in address
  (`scripts/build.mjs` 218).
- **So a stranger's world is gone to by the whole page.** The Tide Clock, made from the template, is not on the list.
  The browser leaves full screen on a whole-page load, both there and back.
- **The stranger's site would allow it.** Every template world's own rules say
  `frame-ancestors 'self' https://portal.bitblocks.network`.

## 1. Which worlds the shell frames

**Any world it shows a door to, whose site allows the portal to frame it.** "Shows a door to" is the decision every
door already makes: the operators' lists, the visitor's blocks, and a stranger's own site vouching for its world
(`src/shared/verify.ts`). `showsInShell` asks that instead of the ten origins, and `/shell/`'s `frame-src` becomes
`https:`, on the owner's word above. That is the one content rule that changes; nothing else in any page's rules does.

**Knowing what is in the frame, by the browser's word.**
- A frame that has been sent somewhere tells the shell one of two things: a `here` (`e.origin` is the browser's word for
  where it came from), or only a `load`, which says nothing of where.
- On each `load`, the shell asks the frame with `postMessage(…, <the origin it sent it to>)`. The browser delivers that
  only to a page on that origin.
- No `here` within `HELLO_MS` means the page in the frame isn't the world it was sent to. That covers a site that
  refused framing (the browser's own error page) and a world that moved its frame somewhere else.
- **Until a place has answered, it is covered.** A plain cover of the shell's own sits over the frame, so the page
  under it can't be pressed or read as ours. It shows "Opening <name>…" and the world's site, for at most
  `HELLO_MS`. The cover is in the page's own HTML (`scripts/opening.mjs`), so it is there before the page's code, and the
  room's and Cyberspace's pages show the same sign at the same spot until they are drawn. A world whose door gave no name
  is "a world"; its address is always whole. A kit world answers as its script starts, well under a second.
- **Not answered:** the frame is cleared (sent to `about:blank`), and the cover says in the shell's own words: "<name>
  sent you somewhere BitPortal doesn't show." It offers **Back** (the last place that answered), and **Go on** where the
  world announced the link through the port (the kit's `go` word). Go on takes the whole tab there, the ordinary way,
  and full screen ends on that one step. A refusing site's address is known, since the shell sent the frame there: it
  is opened whole, as today.
- **Said beforehand where known.** A site found refusing is remembered on this device. The Airlock says before the
  press: "This world opens outside full screen."
- **The waits:** `HELLO_MS` is 4 s today (`src/shell/main.ts` 42), counted from the frame's `load`. `AT_MOST_MS` 15 s
  is the outer bound where no `load` comes. BitPortal's own page has the whole `AT_MOST_MS` even after its `load`
  (its code can need longer on a slow phone), and then the tab goes on to the room as a page of its own. One that loads
  itself again in the frame ("Try again", Refresh) is never cleared: the browser shows the shell whose document it is, so it has `AT_MOST_MS` from its `load`, and
  then "Cyberspace didn't load. Check your connection." with "Try again" (`loadedItselfAgain`).
  Where the browser says it has no connection, the same is said of our own place in place of the ways out (`offlineAt`).

**The cost, said plainly.** A link out of a shown world to a site that isn't one leaves full screen, on that one step.
Moving between shown worlds, and coming home, keeps it.

## 2. What is handed to the frame, per world

The frame's `allow` is read by the browser when the frame is sent somewhere. So it is set before each crossing, from
the place and the visitor's own switches.

- **Our own worlds and pages:** as now. `xr-spatial-tracking`, `microphone`, `autoplay`, `gamepad`, `clipboard-write`.
- **A stranger's shown world:**
  - the headset, a gamepad and sound (`xr-spatial-tracking`, `gamepad`, `autoplay`);
  - **the microphone exactly when the visitor's own switch is on.** The microphone is one switch for all of BitPortal
    (the owner, above): on stays on in every world they go to, off stays off. No per-world question. "Keep my
    microphone on between worlds" carries into every shown world.
- **What is still held: a world can't turn on a microphone the visitor has off.**
  - In a frame, the browser lends the portal's own grant to whatever `allow` names, with no prompt of its own. To be
    confirmed in Chrome by trial (below), and from the Quest browser's documentation.
  - So the shell names `microphone` in a stranger's frame only while the switch is on, never because the world asked.
- **The first press of Mic inside a stranger's world that was sent there without it:**
  - The shell sends the frame again to the same place, with `microphone` allowed and the room and the microphone
    carried (the microphone's port word, the builder's piece B).
  - That is one press and a blink, and no question. The trial says how long the blink is.
  - If the kit can ask the shell before the world opens its microphone, so the frame is sent once with it, that's
    better. To be settled with the builder.

## 3. What the shell believes from a framed stranger

What the shell acts on from the frame (`src/shell/main.ts` 176–245, the menu's port in `src/shell/menu.ts`), and what
each would do in a stranger's hands:

| Word | What the shell does | In a stranger's hands | From now |
|---|---|---|---|
| `here` | Remembers the place for a reload; answers with the visitor's travelling settings; tells the menu a new place came | Could claim any `at`; sees the settings (comfort, speeds; nothing about who they are) | Believed by `e.origin` only, as today; `at` is a path on that origin. Settings, as an arrival already carries them |
| `menu` words (the kit's port) | Draws the world's own sections and buttons in the shell's menu; a press goes back to it | Could draw rows in our menu | Drawn as the world's, never labelled as BitPortal's own (the menu already marks only this site's origin as ours, `asOurOwn`). The bar names the world and its site at all times |
| `screen` | Fills the screen or leaves it, at the visitor's own press | Could leave full screen | Harmless: needs the visitor's press (the browser's user activation) |
| `sign-in` | Opens the sign-in address's panel, for that origin | Could open BitLogin's panel unasked | Only at a press, and only for a shown world's origin (`mayShow`), as today. The panel is BitLogin's own window over the shell, never in the frame |
| `going` | Waits for the frame's next place | n/a | Already only from this site's own origin |
| the room word, the look (to come, over the port) | Said to the frame | Read by any world under the shell | Said to the world it was sent to, by origin, only in its first word, as the builder's pieces specify |

**What stands against a shown stranger drawing anything under our bar** (a copy of a sign-in on its own site, which no
check of ours can catch):
- the bar names the world and its site at all times, inside the shell;
- signing in, paying and the wallet happen only in the sign-in address's own panel over the shell, never in a world's
  frame;
- the lists and vouching that decide a door;
- **a line, the first time a visitor stands in a stranger's world:** "This world is someone else's. BitPortal never
  asks you to sign in inside a world." Recommended: once, as a passing line, not a card to dismiss.

**The frame's sandbox.** A stranger's frame carries `sandbox="allow-scripts allow-same-origin allow-pointer-lock
allow-forms allow-popups allow-modals allow-downloads"` and **no `allow-top-navigation`**, so it can never send the
whole tab away from the shell by itself. Travel goes through the port (the kit's `go`), as kit worlds already do. Our own
worlds carry no sandbox, as now. What a template world loses under it is listed from the trial at a desk, on an upright
phone and in the made-up headset; anything it needs that this list lacks is added, never `allow-top-navigation`.

## Trials, named before the build

`trials/stranger-framed.mjs`, sealed (stand-in relays and stand-in sites, the build's own content rules):
1. A stand-in stranger's world (the template's page, its own `frame-ancestors`), shown by vouching, is framed. Full
   screen is kept going there and back, with a real press on its door.
2. A site that refuses framing: covered, then the Airlock's words and Back, and full screen is kept on the shell.
3. A framed stranger that moves its frame to an unshown site: covered, cleared, "sent you somewhere BitPortal doesn't
   show", Back.
4. The microphone: with the switch off, `getUserMedia` in the stranger's frame fails. With it on, it succeeds with no
   prompt of the frame's own. Turned on inside the world, one press and a blink. (This confirms the delegation as fact.)
5. The sandbox: the template world at a desk, an upright phone and the made-up headset; entering VR inside it. What
   breaks is listed.
6. A stranger's frame trying `top.location`: refused, and the shell is still there.

## Steps

1. **This note** (docs, merged by BitPortal).
2. **The guard and the frame:**
   - `showsInShell` by the door's own decision, `frame-src https:`;
   - the cover, the proof by origin, clearing and its words;
   - `allow` per crossing, and the sandbox;
   - trials 1–3, 5, 6.
3. **The microphone in strangers' worlds:** `allow` from the switch, the first press inside a world, and trial 4. After
   the builder's piece B is vendored. *Built with kit 0.131.0 (its `mic: { lent, lend }`, NSWP 1188): the world reloads
   itself after `again` rather than the shell sending it again, which keeps where the visitor stood.*
