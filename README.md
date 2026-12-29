# BitPortal

The way into Cyberspace: search you walk through. Halls of doors to
independently hosted worlds, on a phone, at a desk or in VR. Each door shows
where it really leads before you go through.

BitPortal is the reference app for the
[Nostr Spatial Web Protocol](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-)
(NSWP) and part of the [BitBlocks](https://bitblocks.network/) family. It covers
**Phase 1** of that spec (the lobby) and the start of **Phase 2** (sign-in and
announcing a world).

Live, and experimental: <https://portal.bitblocks.network/>

BitPortal is one client of the protocol, not the protocol. Anything a second
lobby or a world would need to agree with it on is in
[the protocol documents](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/tree/main/protocol), not here: start with
[how worlds are found](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/protocol/08-lists.md) for how a world gets a door, and
[what a world owes a visitor](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/protocol/09-what-a-world-owes.md) to build one.

## Public usage totals

The official homepage, lobby and approved public world visits count 10 and 30 visible seconds. A visitor is told once what BitPulse counts, in its own words, in the arrival notice, a small one of its own, or a line over the front page (in a place of its own, never over a word or a press: `src/landing/line-place.ts`) or the place (`usageWords` in `src/shared/usage.ts`): on the homepage, in the lobby, on the BitAgents page, or, for whoever came straight into the room or one of our worlds, in a short line over the place (`src/shell/counting.ts`: "More", "Turn it off", "OK"; it takes neither the view nor the keys) or the first time they open the menu there, with the switch in it, and never in a headset; the script sends nothing, neither a view nor a daily count, before that notice has been closed, or the line has been closed or in sight for twelve seconds. The notice and the switch are one for every page on bitblocks.network: told on one is told on all, and switched off on one is off on all (two cookies of that address, `__Secure-bpTold` and `__Secure-bpWorldsOff`, that hold a number and nothing about the visitor). Do Not Track and Global Privacy Control turn it off too; the switch then says so, and only the visitor's own press on it turns it on, for this site. Nothing ever asks them to. Private routes and plain mode, ranking turned off among it, are excluded; relays of your own make no difference. The counter sends only an app, a broad category, a milestone and the format version to BitPulse. The daily counts send a name and one or two words from fixed lists: whether a place, the menu or a door worked, about how long it took, and the kind of device (`countOutcome`). One of them is how long you waited at a door, from your press on it until you set off, and only for a door that asked nothing (`tellDoorTime`). None includes an account, search terms, saved doors, relays or a page address.

On the BitAgents page, over a world and in the room, the same totals say how a message to one of your agents ended (sent, confirmed, read, answered, failed or silent), how long the first words of an answer took when somebody waited for them, in steps, whether it was Claude or Codex, and once a day for each open page that BitAgents was used on it, from which of those places and on which kind of device: never the words, their length, the thread, the computer or the account (`src/agents/endings.ts`). The room tells the page above it in those listed words alone (`src/shared/tell-outcome.ts`). The BitAgents page shows what is counted once somebody has their threads there, with the switch beside it; afterwards the switch is under **Computers**.

## Optional lobby performance check

On the official lobby page at `/doors/`, open Settings and choose **Run check**. Keep the tab visible for ten seconds. The result shows browser callback cadence, the longest gap and how many gaps exceeded 50 milliseconds. This measures the lobby on this device. It cannot establish headset or world frame rates.

Choose **Discard** to keep the result off the network. **Send to BitPulse** sends only those three numbers and a random receipt for this run to the BitPulse diagnostics service over HTTPS. BitPulse's operator and the operator's own AI assistants can read it. Cloudflare sees the connection's IP address. Encrypted reports expire within seven days with up to 30 additional days in backups. There is no background reporting or relay publication. The control is unavailable in plain mode, when using custom relay lists, in frames, under browser privacy opt-outs and on other copies of the site.

## What it does

- **The front page** (`/`, `src/landing/`) is about Cyberspace first (the owner,
  2026-12-04: "lets update the site to focus on this as the selling point
  entry into BitPortal"). Its picture is Cyberspace as it is: a still, and a
  short loop over it, left out with motion turned down or data being saved;
  `node scripts/capture-landing.mjs` makes both again from the build.
  "Enter Cyberspace" opens it in the page that keeps the screen, which fills
  the screen at the visitor's first press there (a browser fills a screen only
  at a press), on the view and never on the menu's own bar or sheet, so a
  world's control pressed there, Enter VR above all, keeps the press for
  itself. Nor at one of the menu's own keys (the bar's digits, M, the
  summons, Escape: `isMenuKey`, src/shared/shell.ts), for the same reason;
  any other key fills. It loads what it needs to show itself first (87 KB, and the
  site's fonts) and the rest once it is up. `trials/landing.mjs` tries it at a
  desk, on an upright phone and with motion turned down.
- **The lobby** (`/doors/`): every door as a list, on shelves ranked by
  [BitFeed](https://feed.bitblocks.network/). Each world says why it is there.
- **Your lists.** The lobby starts with BitPortal's own list, and that is
  only one list. Follow anyone's by its address and it gets a shelf of its
  own; put BitPortal's away if you'd rather. A link of the form
  `/?list=<naddr>` looks a list up and asks before following it. Which lists
  you follow is kept on this device and tells nobody.
- **New worlds from people you don't follow.** A world that announces itself
  and is on none of your lists is shown once its own site vouches for the key
  that announced it, on a shelf of its own, with its picture: three from one
  key at most. Their sites are asked as the page comes up, a dozen at a time,
  with no press (see "Strangers' worlds" below). What this copy's block lists
  name, and worlds for adults, are never shown or asked.
- **Find a world** by a word, a topic or an address, among everything on the
  page. It asks nobody.
- **Your doors.** Save a door and it is yours: first on the list, on your own
  wall in the room, and one press away from any page under **Your doors**.
  Saved places are kept on this device and are never published.
- **Your look** is how other people see you when you share a room: your
  Docent's colours, finish and what is on top, what its eye and chest show,
  and a mark that is yours. It is kept on this device, and changed in the
  game: "Your look" in the room's menu, which any world's "Change how you look"
  leads to (the landing and the lobby have no button for it since 2026-12-02,
  the owner: "That should be something the user can only do in game"). The
  page before each world asks whether to go as yourself or plain.
- **The room** (`/walk/`) is where you start when you would rather stand
  somewhere than read a list, on a screen or in a VR headset. Your doors are
  on the wall ahead, each in a place it keeps. Suggested doors are on the wall
  behind. Point at a door and select it, or walk through it. Coming back from
  a world, you face the door you left through. The room's furniture is a home
  layout, the same format as a world template's `home.json`, and can be
  replaced in Settings. Click, tap or point at the floor and select to step
  closer to a door. The room's controls come from the NSWP controls kit, the
  same as every world's: on a flat screen a HUD with a row of keys along the
  bottom (1 to 6 press them) and a Menu. In a headset turn a hand palm up
  and select the Arch on that forearm to open the console. Controller face
  buttons stay available to the world. With controllers a stick turns you
  and steps you where you point. Tracked hands work by pinching. With
  both hands pointing, what is lit is what the hand you last pressed with
  points at (the kit's lead hand), here, in the Airlock's chamber and on the
  computers' page (`trials/two-hands-one-aim.mjs`).
  Smooth walking is a choice under **Moving**. All of it is extra: pointing
  and selecting does everything. It has Turn around (the other wall is behind you), the room and
  microphone, the list, and a Display section for its colours. Any tab of
  the Menu can be kept on the row of keys ("Keep this tab on your bar", four
  at most), and the tabs you keep go with you into every world. Signed in,
  "Send out a post" under Room opens "My public feed": your own Nostr posts,
  and the place to write another. Joining the room
  shows your IP address to the others in it, so nothing connects before you
  ask.
- **Opening a door** checks, at that moment, whether the world's site vouches
  for the key that announced it ("Verified").
- **What a world does with the things you carry**
  ([NSWP-17](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/protocol/17-items.md))
  is said on its door and at the Airlock, before you cross, where it isn't the
  ordinary rule: "Items in play" (a caution), "No items", or, for a world with
  lists of its own (`items_only`, `items_refused`), "Some items" on the door
  and "Only some items here" at the Airlock. The words are the kit's
  (`itemsWords`), given the world itself, its lists included. A world where
  items simply work has no mark.
- **Going by name.** A world is told nothing about who you are as you
  arrive: the Airlock sends no pass and no key. To be known by name in a
  world you sign in there, once: "Sign in, at bitlogin.network" under You in
  its menu opens BitLogin's own window, and BitLogin's signer makes a pass
  saying a throwaway key speaks for you there for four hours at most
  ([NSWP-10](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/protocol/10-identity.md)).
  The world never gets your key. People in a room there see your name, and
  your mark with a frame round it. The Airlock never asks you to sign in and
  never offers "by name": its line says that signing in is done there.
- **Panels.** In the room you can hang notes, pictures and video from your
  own device in frames, move them by the bar, resize them and put them away.
  They are kept in this browser, with any file you hang, and are there next
  visit. Nothing is uploaded, and nobody else in the room sees them. A panel
  can't show another website: no page is allowed to draw one. In a headset
  you write on a keyboard drawn in the room, and choose from **Your pictures
  and video**: everything you have hung, and every picture you take with the
  camera. The headset's own files are the browser's to show, so adding a new
  file from the device is done on a flat screen.
- **A terminal on your own computer.** Run a small program, the Bridge
  ([what it is and what it trusts](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/browser/bridge.md)),
  on a computer of yours, and open the link it prints. The room then offers
  **A terminal on** that computer, in a panel: type with a real keyboard, or
  in a headset on the drawn one, which has Esc, Tab, Ctrl and the arrows.
  The computer answers your key and nobody else's, and asks on its own
  screen, with a code that matches the panel's, before a terminal opens.
  Buttons along the panel's foot look back through what has scrolled away,
  make the letters larger or smaller, and copy what is on the screen. Up to
  four terminals can be open on a computer at once.
- **Speak instead of typing.** A terminal has a Speak button, and the
  keyboard drawn in a headset has a Speak key. If your computer's Bridge was
  started with `--voice`, your computer turns what you say into text itself
  and your voice goes nowhere else. Without that, your browser's own speech
  recognition is used if it has one, and you are told first if it would send
  your voice to the browser's maker. What you say is typed; Enter is yours.
- **Your room is home.** Home, in every menu, is your room (`/walk/`): one
  row, never a Home and a Room. On the wall in front of you stand six frames:
  the first is Cyberspace, always, through the door every world shows for it
  (the kit's door to the main place: taller, warm neon round it, hyperspace
  inside that turns as you walk round it); then your saved doors, in your own order;
  the rest blank, "Save a door and it goes here". Not signed in, the first
  blank one says "Doors on another device? Sign in to see them here.",
  with a Sign in button, as long as two or more are blank
  (`src/walk/blank-frames.ts`, `trials/doors-elsewhere.mjs`). From afar a blank
  frame says only its first words, large enough to read from where you arrive;
  the rest grows in as you come near. Save a door anywhere
  (a Cyberspace hall's door, the list of every door) and it takes the next
  frame; Remove, at the door in your room, empties it. Saved doors past the
  last frame are on the list and in Cyberspace's Saved Doors. An upright phone
  arrives in front of the Cyberspace door, turned 15 degrees to the right, so
  the ringed planet is in the picture too; with someone standing there, on the
  nearest free place with that view, and never with the door cut off
  (`src/walk/arrival-turn.ts`, `trials/phone-arrival.mjs`). The half circle
  of suggested doors that stood behind you is gone: those worlds are in
  Cyberspace's Feed and on the list of every door
  (`docs/plans/the-room-is-home.md`).
- **A home world of your own.** If you have built a world, Settings → **Your
  home world** puts it in your room's second frame, one press away. BitPortal
  checks that the world is yours both ways (you announced it with your key,
  and its site admits your key), that it is on an `https` address, and that
  it says it can be a home. Home itself is your room.
- **Your terminals in a world you are building.** Under Your computers,
  name a world as yours (its address, typed by you), start your Bridge with
  `--world` and that address, and **Go to** it from your room. Your terminals
  come with you, and only you see them there. That world's own page draws
  them, so its code can read and type into your shell: name only worlds you
  write yourself. No other world is ever handed anything of the kind, and
  the computer still asks before each terminal opens.
- **Panels that come along, and a room that stays put.** Any panel can be
  made see-through (dark parts more than light, so a terminal can be letters
  in the air) and pinned in your view. Refreshing the page puts you back
  where you stood, with your terminals where they hung.
  Which computers you have added is kept in this browser and, once you sign
  in, with your settings on your relays, sealed so that only your key opens
  it: added once, they are there on each of your devices.
  A terminal can do anything you can do on that computer, so add only a
  computer you started the Bridge on yourself. No world can see or reach
  any of this.
- **Crossing costs as little as a browser allows.** Leaving the room, its
  walls rise round you into a small chamber; you arrive in a world standing
  in the same chamber, and its doors open when the world is ready. From a
  headset that is three actions at most: the door, the Airlock's Continue,
  and Enter VR at the other end, which is offered first, large and alone. Two
  to a world you've told the Airlock to skip for. Coming home works the same
  way
  ([NSWP-02](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/protocol/02-doors.md)).
- **The Airlock** (`/go/`) is the last stop before leaving: the real address,
  the verification result, comfort notes, and a button to continue. Worlds
  send visitors back here when they take a portal.
- **Your identity** (`/account/`) is where you sign in to BitPortal. Its
  button opens a window at [BitLogin](https://bitlogin.network/)'s own
  address, and you sign in there: nothing is typed on a page of BitPortal.
  Announce a world has the same button, and no other page asks.
- **Announce a world** (`/publish/`) checks your site, builds the announcement,
  writes the manifest file your site needs to host to be shown as verified,
  and publishes to your own relays. Nothing is published until you press the
  button. Changing a world there keeps what the form doesn't show, in the
  announcement (pictures, price, who may enter, where it may be found) and in
  the site's file. If relays don't answer and nothing was found, it says what
  could be lost, and a second press publishes. A world typed again by hand,
  without the check, first shows what was left out, as it was announced before.
- **Plain mode** (`/?plain=1`, or Settings) is the same lobby with no BitFeed:
  one list in date order. It exists so the protocol never depends on BitBlocks.

## The Airlock, kept short

The Airlock shows three things: where the door leads, anything you have to
know or answer before going, and the way through. Everything else is one
press away under "More about this place": the full address, what the world
says about itself, how you will arrive, whether to stay in the room you were
in, and whether to skip this screen next time. Opening it holds the crossing
where it is, including the countdown to a world you have told it to skip
for, so nobody is taken through while they are reading.

One line always says what goes with you ("Going with nothing of yours,
staying in the room. Signing in is done there, with bitlogin.network."),
with Change beside it. A question that has to
be answered, such as whether to block someone everywhere, stays in front.

The address is on one line, whole, sized to fit. It is never cut short.

A screen you had filled is the first thing looked for when you arrive
anywhere, the room included, and it is filled again at your first press of
any kind. A browser won't fill the screen with no press at all.

### Only seen when there is something to see

The first time you go anywhere, the Airlock stops you and shows the real
address. After that it goes straight through to a place you have been
before: you are shown where you are going, with a Stop button, for the
second or so the door takes to check, and then you are there.

It only does that when every one of these holds:

- the site still proves it is who it says, checked that moment;
- it is on this copy's list;
- you have been through the Airlock to it before, and its publisher is the
  same one;
- nothing about it has changed, nothing is warned about, nothing is waiting
  for an answer, and it suits the device you are on.

If any one fails, the whole screen comes back and you are asked. You can
bring it back yourself three ways: "Stop here" while the door is being
checked, "Always stop here for this world" under "More about this place",
or the switch in Settings ("Go straight through doors to places I've been
before"), which makes it stop at every door.

On the way through, staying in a room goes along with you and a microphone
only if you had already said it may, as on the way home.

What the Airlock decides is kept apart from its page, in
`src/shared/airlock-core.ts`: the door checked, how much of the screen the
crossing needs, how you go, what goes with you, and the arrival address.
`/go/` draws its answer. The room's crossing chamber asks the same module in
VR (`src/walk/vr-airlock.ts`), so the two can't drift apart.
`test/airlock-core.test.ts` holds its arrival address to the one `/go/` wrote
before the move.

### The Airlock in a headset

In a headset, a door in the room or in Cyberspace no longer drops you onto a
flat page. The chamber's walls rise with the real address on them, whole, and
the same check runs there (`docs/plans/airlock-in-vr.md`, step 2):

- a place you know goes straight through, with a Stop button while it checks;
- otherwise the kit's card stands in the chamber, with where the door leads,
  the address whole, what to know first, and what goes with you. Below that
  are its switches: whether to block people you blocked elsewhere, whether to
  stay in the room (and keep the microphone on, only with it), "Skip this
  screen next time" and "Always stop here". Where there is more than one way
  to go there is "Go as": by name, wearing your look, or plain ("no look and
  no name" where there is a name to leave; "a different figure every visit"
  for a guest, who has none). It has Back
  and Go, and a three-second countdown to a world you ticked to skip, which
  stops while you change anything.
- "More about this place" is the card's page (step 3): the address, what the
  world says of itself, its category, comfort, who it is for and the rest
  `/go/` shows under that heading. Its Back returns to the card.

Each change is said back on the card at once, and is what goes with you, as
`/go/`'s Change would send it. The words come from `airlock-core`, shared with
`/go/`. Back leaves you in the room, still in the headset.

A door that goes nowhere from this copy is said so on the card, in the same
words as `/go/`, with only Back: one that can't be gone through, one this
copy's list blocks, one waiting for that list, and a world for adults on a copy
that won't open one. A site that hasn't adopted the protocol gets Back and Go,
saying it opens as an ordinary web page, out of the headset: going there is a
plain visit, by the whole page, as from `/go/`. Only going by name where the
pass would be signed here still opens `/go/` as a page.

A world's own doors still go to `/go/` as a page, since a world isn't
BitPortal's to draw in (step 4). Arrived at from a headset, `/go/` puts up the
same chamber and card: with no press where the browser grants a session
(BitBrowser does, for a page it carried), otherwise the kit's Launch. "Look
around on this screen" is the flat Airlock, as it always was. Back on the card
goes back to the world they came from. Only such a visitor loads the 3D scene
(`src/go/vr.ts`, a chunk of its own): `/go/` at a desk or on a phone loads what
it did before. `trials/airlock-vr-go.mjs` checks all of that in the made-up
headset:

```bash
npm run build && npm run trial -- trials/airlock-vr-go.mjs
```

The way home from a world, and the way to change your look from one, pass
through `/go/`, which sends you straight on to the room. In BitBrowser, coming
from a headset, `/go/` takes the session BitBrowser grants it (waiting at most
1.5 s for it) and moves on while holding it, so BitBrowser carries you into the
room still in VR (`src/shared/carry-session.ts`). With no grant, in a frame, or
in any other browser, it moves on at once as before, and the room offers "Back
into VR". `trials/way-home-carried.mjs` checks the order: the session is taken
before the room is asked for.

Going on, the page moves to the world while the headset session is still held,
never after ending it. BitBrowser carries that move into the next page; from
inside the shell's frame it is the top page that moves. In other browsers
nothing carries a session, so the room ends it and the world offers VR again.
`trials/airlock-vr.mjs` presses a door, the card's page and its Back, a
switch, the card's Back and Go, and a known door, all with a controller in the made-up headset. It checks that the world is
asked for while the room is still presenting:

```bash
npm run build && npm run trial -- trials/airlock-vr.mjs
```

### What your hand points at

In a headset, the hand you press with shows a short line and a dot on whatever a
press would act on, and nothing anywhere else: the kit's own pointer, as in its
worlds (`src/shared/hand-pointer.ts`). It is there on the menu, the keyboard, your
panels, the Airlock's card, doors within reach, the room's buttons, Cyberspace's
boards and people. It isn't there on the floor, on a door too far off to open, or
on the room's things while you move, cross or have the menu open.
`trials/hand-pointer.mjs` points a made-up headset at each and beside it.

A field of the menu is written in on the menu itself, with its keys under it, and
a key is typed as the trigger goes down. A keyboard for anything else, such as
Cyberspace's search box, comes up on a sheet of its own, and the menu goes away
for it (`trials/keys-on-the-menu.mjs`).

### Arriving in VR at once

Travel from site to site stays in VR (the owner, 2026-12-15). A browser that
carries a headset session into the next page (BitBrowser, `sessiongranted`)
holds the visitor in the headset only a moment for that page to ask.

- **The room (`/walk/`)** calls the kit's `arriveImmersive()` (from
  `nswp-sdk/three`, kit 0.159.0) first thing, before the room is built. At the
  grant the kit asks for the session at once and holds it in its quiet room
  ("Arriving at Your room", or Cyberspace), until `addViewControls` takes it
  over. Nothing happens where nothing is granted.
- **The Airlock (`/go/`),** for a headset visitor going on into a world (not
  on the ways home, which move on at once holding the session):
  - BitBrowser's `window.nswp.showArrival()` is asked first, where it has it
    (`nswp.can("showArrival")`, chromium 0026), so the Airlock is shown in VR
    at once rather than after BitBrowser's 3-second wait, and isn't given up
    on;
  - then the kit's `arriveImmersive()`, loaded from the same chunk the chamber
    is drawn with, so the chamber's `addViewControls` takes the same held
    session. A desk or phone visitor's `/go/` never loads it;
  - where BitBrowser takes the door itself (`go/through.ts`), the session
    passed on is the kit's held one where it asked, never asked for twice
    (`go/arrive.ts`, `askThroughKit`). Where this site asks for it itself, it
    asks as the kit does (the kit's `sessionInit()`, else `SESSION_INIT`, the
    kit's own `local-floor` and `hand-tracking`), so hands cross tracked.
- **However early the grant:** the kit's early listener (`/early.js`, kit
  0.159.1) is the first thing in the head of `/walk/`, `/walk/cyberspace/` and
  `/go/`, a plain script before any module. A grant that comes before the
  page's modules have loaded would otherwise be lost for good, and the page
  would never ask; the listener counts it, and the kit asks when it loads. It
  is the kit's own file (`vendor/nswp/sdk/early.js`, copied by
  `scripts/vendor.mjs`), served from the site's root by the build. A file, not
  inline, so `script-src 'self'` runs it, and asked for each time like the
  pages (the root's `no-cache` rule).
- **On the arrival alone, with no grant** (kit 0.159.3,
  `arriveImmersive({ immersive })`): where the page's own address says the
  visitor left a headset session to come, the session is asked for at once,
  held the same as at a grant. BitBrowser grants that first ask with no press;
  any other browser refuses it, and nothing more comes of it (asked again at a
  grant, if one comes). The room reads it from `#back&xr=1` (or `look`), the
  one reading in `shared/came-from-headset.ts` that also offers the way back
  into a headset; the Airlock passes it for a headset visitor going on, the
  only one its `arriveFromHeadset` is called for. With no such word (a desk
  visitor's `#back`) nothing is asked.

Nobody is put in the room before they can see it: the join made on arrival waits for the first picture of the place
(`src/walk/first-picture.ts`), or six seconds where nothing is being drawn. `trials/join-after-picture.mjs` checks it at a
desk and in a made-up headset, and prints the times.

`trials/arrive-in-vr.mjs` checks it: VR entered and left with real presses in
the room and in Cyberspace, and the room carried in with a grant asks once,
with no press, before it is ready. Carried in to the room and to Cyberspace
(the made-up headset granting on arrival), each hand's trigger and squeeze
must reach three.js's controllers, as they do after Enter VR: three r180
connects only controllers that come after `setSession`, so they are dead
there until the kit's fix (0.159.2). BitPortal doesn't work round it. And
granted before any module (the grant the moment `/early.js` has run), the
early listener must have heard it, and the room and Cyberspace are in VR with
no press, their presses, menu and Leave VR as before. With the listener taken
out, nothing hears that grant and the visitor stays out of VR. Come home
from a headset with no grant at all, the room is in VR with no press, the
same presses, menu and Leave VR; a headset that refuses is asked once before
the room is ready, and the room is still made; refused and then granted, the
arrival's ask alone comes before the grant, and the grant is asked on again
(by the kit, and once by the room's view where the kit's is refused too); and
come home with no word of a
headset, nothing is asked. Built without the flag, every one of those fails
(nothing asked, the room out of VR), and so does `/go/`'s ask on the arrival
alone in `trials/go-straight-through.mjs`. For `/go/` with a grant, see
`trials/go-straight-through.mjs` and `trials/way-home-carried.mjs`.

### Full screen in every world

BitPortal is one place (the owner, 2026-12-04): a filled screen stays filled
from world to world, someone else's included. The page that keeps the screen
(`/shell/`) shows in its frame every world BitPortal shows a door to (on a list
on show, or its own site vouching for it) whose site lets BitPortal frame it,
as the template's worlds do. What stands in the frame is proven by the
browser's own word for where it came from: a world that sends its frame
somewhere BitPortal doesn't show is cleared, with "That world sent you
somewhere BitPortal doesn't show." and Back. A site that refuses to be framed
is opened as a page of its own (full screen ends there) and remembered, and
the Airlock says "This world opens outside full screen" before the next door to
it. Someone else's world is framed with the headset, a gamepad and sound, in a
sandbox that can't move the whole tab. Your microphone is one switch for all of
BitPortal: if it was on as you left the last place, someone else's world is
handed it as you arrive; if not, pressing Mic in that world lends it (the world
loads again, a moment, and your microphone is on). A world can never turn it on
by asking. The first time you stand in one, a line says once: "BitPortal never
asks you to sign in or pay inside a world." Signing in and paying happen only
in the sign-in address's own panel. The cost: a link from a world to a site
that isn't one leaves full screen on that step.

```bash
npm run build && npm run trial -- trials/stranger-framed.mjs
```

While a place is opening, the head of the menu says so ("Opening *the world*…",
its name from the door, its address by our own reading). So does the view, with
Back: a line near the top after a second and a half while the page they left is
still in sight, so an ordinary crossing has none, and the whole view after half
a second once that page has gone, since what is there then is blank. Back goes to the last place that came up, or the room, and nothing the
slow one says after that is heard. The whole tab goes there after 15 seconds
(4, for a page that loaded and said nothing), as before, and the last three say
"*The world* is taking a while. Opening it on its own…". Someone else's site
that hadn't answered by then is slow, and isn't noted on this device as one that
refuses to be framed. A headset's session ends before a door is gone through
here, so all this is on the browser's flat page; BitBrowser has no such page and
shows its own. `trials/slow-world.mjs` tries each.

In BitBrowser there is no page that keeps the screen. BitBrowser puts
`window.nswp` in every page and does the shell's two jobs itself: it carries
the headset through every door that moves the whole tab, and draws the sign-in
as a panel over the world. Inside the shell's frame every door left the
headset (the owner: "moving between worlds still forces flat screen mode"), so
there the room and the Airlock stay pages of their own (`inBitBrowser()` in
`src/shared/shell-way.ts`). `?plain=0` still opens the shell there, to try it.

Where a browser keeps nothing for the sign-in panel's frame (third-party data
blocked, some private windows, Brave's strictest setting), BitLogin's panel
shows a plain screen with one button, "Sign in in BitLogin's own window". The
shell leaves it up until that button is pressed. The press opens BitLogin's
window, and only then does the panel say so (`no-storage`, `opened: true`); the
shell then closes it, keeps nothing of it, and opens no window of its own
(`src/shell/panel.ts`). If the browser blocks the window, the panel stays up and
says so.

```bash
npm run build && npm run trial -- trials/panel-no-storage.mjs
```

On a first visit the room opens with a note, "This is an early prototype". The
page that keeps the screen holds its messages until the note is closed, since it
draws them above the frame (`trials/first-note.mjs`).

In BitBrowser, Go back while the next world is still slow to answer stops the
load and leaves this page running. The room then comes out of the crossing, with
the headset session still on, and the same door can be taken again. On `/go/`
they go back to the world they came from (`src/shared/stopped.ts`;
`trials/airlock-vr.mjs`).

### The fault log

Help in the menu has one fault log for two pages: the world's own, and under it
BitPortal's. The rows are the kit's (Read, Copy, Clear and "Keep a fault log",
kit 0.174.0), and `src/shell/fault-log.ts` hands it our part: what the page that
keeps the screen saw in the last few minutes (each place it opened, the menu,
BitLogin's panel), the page before it in this tab, and the steps of the last door
(`/go/`). It holds only words from a fixed list (`src/shared/debug/bitportal.ts`),
times, the build, and which browser and device: never which world, an address or
who. It is kept in this tab, and the last door's for a day at most on this device.

- **At a desk and on a phone** it never leaves this page.
- **In a headset** the world draws the menu, so a world on one of our own sites is
  handed our part when the visitor presses Read there. The lines about BitLogin's
  panel are left out. Anyone else's world gets nothing.
- **The switch** covers both (`src/shared/debug/switch.ts`). Off, nothing is noted
  and what was is gone. Off also goes along through a door.

Nothing here sends it anywhere else. `trials/debug-log.mjs` reads it as a visitor
would.
It also asks for it as a world in a headset does: one of our own sites is given
BitPortal's part without the sign-in panel's lines, a stranger's is given nothing.

### On a home screen

Where a browser won't start 3D, the room and Cyberspace say so in words, with
the doors as a list and "Try again" (`src/walk/no-graphics.ts`). The front
page's film is shown once a picture of it has been drawn, and taken away if it
fails, so the still is what's left. `trials/failures-in-words.mjs` tries both.
Where the browser takes the picture away later and hasn't brought it back after
four seconds in view, the same card says so, and goes if it does come back
(`trials/graphics-lost.mjs`).

BitPortal can be added to a phone's home screen, or installed from a desktop
browser, as an app (`public/manifest.webmanifest`, named by every page). It
opens at the front page, full screen (standalone where a browser has no full
screen), with nothing of the browser over the world: one place to come back
to. Everything stays inside it: a door to a world opens in the page that keeps
the screen, sign-in is the sign-in address's panel over the page, and Home and
Enter VR work as in a tab. In a headset, sign-in is BitLogin's own window (a
panel drawn over the page would first have to load), which an installed app
may show as a window of its own: not tried here. The manifest is asked for each time, like every page, so a change
reaches an installed copy. `trials/installed.mjs` checks that Chrome reads it
and finds nothing that stops an install, then goes from the front page into
Cyberspace, Home, the sign-in panel, a door to a world and back, and Enter VR,
with no window opened and the tab never leaving the portal. Then, on a phone's
screen with every press a tap, the front page's Sign in: the sign-in panel
over the app, on the screen and not a window, closed by a tap beside it:

```bash
npm run build && npm run trial -- trials/installed.mjs
```

## The Library

`/library/` shows every world BitPortal can show you as covers, laid out like a catalogue. The owner asked for it "more
serious", so it uses one sans family at regular weights, muted surfaces and few outlines, and green only for Play and
the filter that's on. Each cover is a plain 16:9 rectangle showing the band around the horizon of the world's own 360,
drawn at its own aspect, never stretched. The title, one line of summary and small icons for where it runs sit under
the picture, with nothing on top of it. The owner named it Library on
2026-12-16, and "Library" is first in the top bar of every page. It reads what the doors page reads: the starter set,
the lists you follow and what relays say, with the operators' block lists, your mutes and the worlds you put away
applied. A stranger's world shows once its own site vouches for it. There is no server.

- **What you're on.** A segmented control, Desktop, Mobile and VR, makes one radio group. The one this device is
  carries "this device" and is picked on your first visit, so a headset's browser opens on VR. Pick another and it's
  kept on this device. "this device" stays on the one you're actually using.
  A world is listed for every device at or above the weakest one it says it targets (NSWP-01 `perf`): one made for a
  standalone headset shows under Desktop and VR, not Mobile.
- **Find.** Search (title, address, hashtags), the 9 most used keywords with More, and features: Gentle, Seated,
  Rooms, Free, Paid. A line under them says what's shown: "15 worlds for VR · #quiet · Gentle".
- **Sort.** Popular (the default), Newest, A–Z, Top rated.
- **A world's page** (`/library/#<naddr>`). The 360 comes first, in a 16:9 viewer you drag (or arrow-key) to look
  around. A strip of pictures appears only when there is more than the 360, so nothing promises what isn't there.
  Beside it on a desk, and under it on a phone: the title, the address, "Verified by its own site" when it vouches, one big
  **Play** through the Airlock, Save to your doors, Walk to its door (Cyberspace, searching for it), the price, and
  the facts (runs on, input, comfort, people, rating, saves, status, keywords, who it's for, who announced it). The
  description is headed "As The Grove describes itself" only when the world is verified, and "What the announcement
  says" otherwise.

### Popular, and why

The owner asked: "can we sort and use bitfeed to surface popular ones?" Popular counts only what is public, and each
person once per signal ([`src/shared/popular.ts`](src/shared/popular.ts)):

- **saves:** people whose public lists (NSWP-08, kind 30004) name the world. Saves kept on a device or sealed to an
  account (NSWP-12) can't be counted, so they aren't. BitPortal's own starter list isn't counted either, since that
  is where the worlds come from;
- **ratings** (NSWP-13): each person's newest;
- **reactions and zaps** on the announcement: one per person, whatever they sent. A "-" counts for nothing;
- **arrivals:** nothing public records them, so none are counted.

Every key is weighed by how near it is in the follow graph: someone the root follows counts 1, someone they follow
0.5, anyone else 0.1. When you're signed in, the root is you. Otherwise it's the people who run this copy (its
curator and operators). A burst of fresh keys therefore counts a tenth each. A near key's events are checked against
their signatures. A stranger's aren't, since a stranger's key costs nothing to make. Signals fade with a half-life of
60 days, and a world's own age adds a little, so a good new world can rise. A maker's own saves, ratings, reactions
and zaps of their world count for nothing.

The ranking is BitFeed's: `bitfeed.signal`, log-scaled so no signal can run away, plus `bitfeed.recency`, with the
operators' lists and your mutes enforced in every sort. Each cover's line comes from the explanation's rows, strongest
first, at most two, e.g. "Saved by 12, rated 4.6 by 9". A signal is said only when it adds about one near person's
worth. What was counted is kept on the device for 30 minutes and shown at once on the next visit.

Signed in, "Played by people you follow" sits above the grid: worlds that people you follow rated, listed, reacted to
or zapped, most of them first.

### One model of a world, the kit's

A world's details are the kit's own (`worldDetails` in `@nswp/core`, NSWP PR 1900, where this site's first version
moved), so the Library and the panel a door opens in a world never say different things. [`src/shared/world-details.ts`](src/shared/world-details.ts)
reads them into the Library's shape: where it runs, input and comfort in words, whether people meet there, price,
keywords, previews, and the pictures, clips and logo a world announces. The Library's own reading (cover marks, the
feature chips, the top keywords) stays there.

The menu's glass is never shown empty: since the kit's NSWP PR 1903 its sheet fades in with its rows.
`trials/menu-glass.mjs` opens the room's menu on You from the front page and reads it every 100 ms for 4 s, three times.

## Whether a world suits your device

A world's maker says what it is for. BitPortal also tries each world on its
list itself, on a phone-sized touch screen, at a desk and with a made-up
headset (`npm run probe`, which writes `src/starter/checked.json`), and the
Airlock tells you what it found before what the maker says:

- **It failed when tried** on the kind of device you are on: said in red,
  before you go.
- **Its maker says it isn't for this:** a headset-only world on a phone, a
  desktop-only world on a phone, a page that isn't made for a headset. Said
  in amber, before you go.
- **It ran when tried**, or only its maker's word is known: under "More
  about this place", and the two are never mixed up.

The Airlock can't try a world at the moment you cross. Loading a world is
visiting it, and the visit is what the Airlock asks about. So the trying is
done ahead of time by whoever runs this copy. A form the probe couldn't
confirm either way is left out: a world is never called broken for something
only a software renderer or a made-up headset might get wrong.

## Who you are

`/account/` is the one page where anyone starts signing in. It offers three
things, each as easy as the others: go as a guest (the same guest in every
world, with what they carry, in that browser), sign in or make a
profile, and, once signed in, be someone else or sign out. Signing in is
done at BitLogin's own address (bitlogin.network), in a window of its own
that the page's button opens, with "Powered by BitLogin" under the button.
The page has no sign-in form and no password field. BitPortal is an
application to BitLogin's signer: it says what it asks for, the window
lists it, you allow it once, and the signer signs that and nothing else.
BitPortal holds no key and no session. "Be someone else" opens that window
at BitLogin's account chooser.

"Sign in" on the front page, the lobby and the Library is one press: the room
opens and brings BitLogin's panel up by itself. The page that keeps the screen
shows the panel only at a press, so a world can't put it in front of anyone,
and a browser forgets a press when the page changes. So the press is noted for
that tab by this site alone (`src/shared/sign-in-press.ts`), is good once and
for a minute, and only for this site's own room. A link to `/walk/#you` carries
no press and opens the menu on You, where "Sign in" is the first row, and so
does closing the panel without signing in. Where BitLogin opens in a window
(BitBrowser, or a tab without the page that keeps the screen), a window needs a
press on the page itself: the room comes with one large "Sign in" in the middle
of the view (`src/walk/sign-in-card.ts`), and "Not now". A headset session that
starts while it is up can't show it, so it goes and the headset's own menu comes
up on You (`trials/sign-in-card-vr.mjs`). "Your account", "Your files",
"Your wallet" and "Your purchases" are in You once someone is signed in; a guest has "Secure this
account" there. `trials/front-page-sign-in.mjs` tries it at a
desk and on a phone.

It is the same page on a phone, a computer and a headset's own screen. The
room's menu leads to it ("You", then "You are a guest. Sign in"), and it
leads back to the room. From inside VR the session is ended to show the
page, and the way back takes you into VR again.

It is a place, not only a page. Behind the page is the room's own ground
and sky, and the crossing's room is at both ends: it opens round you as you
arrive from a world or from your room, and comes up again as you leave. The
panel in front of you is still the page, at this site's address, and what
is on it is a button: what you type is typed in BitLogin's window, at
BitLogin's address. In a headset it is seen on the headset's flat
screen, because an immersive session can't show a page.

### Signed in at each world, once

You sign in to BitPortal once, here. A world is told nothing about who you
are as you arrive: the Airlock sends no pass and no key, and offers no "by
name". To be known by name in a world you sign in there, once, in
BitLogin's window, as the same profile, and BitLogin's signer makes the
pass. A world never has a sign-in form of its own.

"Go by my name in my own room" on this page is ticked until you untick it.
It is only about BitPortal's own room: unticked, you stay signed in here
and are a guest in your room too. Nothing on a link can make you signed in
or send you anywhere by name.

### Your look, changed in your room

"Your look" is a tab of the room's menu, and "Change how you look" under
"You" opens it. It is the kit's own editor (`addLookEditor`, the Docent's
phase 3, slice 8), with BitPortal's store: your Docent's shell, trim and
glow, its finish, what is on top, and what its eye and chest show. A change
shows at once on your own body, drawn there and nowhere else (you never see
yourself standing in the room), and nothing is kept until "Keep this look";
"Back" puts it as it was. "Stop wearing a look" goes plain. In a headset your
whole body stands beside the menu, at your own size, while the tab is open.

"Hat" lists the hats in your bag and ours, offered to everyone (the twelve
our key signed: horns, a TV aerial, bubbles, a party hat and the rest); one
press puts one on, and an offered one into your bag too. A hat is worn, not
kept in the look.

Inside the page that keeps the screen (where a desk and a phone see the room),
"Your look" has its rows and keeps your look, but its card doesn't show your
body yet: the kit draws that picture only in the room's own menu, and is to
send it up (as a card's picture) next. In a headset the room's own menu is
used, and your body is there. The account page's and the Airlock's "Make a
look" lead to `/walk/#look`, the room with "Your look" open; the old page at
`/look/` only sends you there.

Every world's menu has "Change how you look" too. It brings you here by the
crossing's room, with the menu already open on your look, and "Back" (the
first key) takes you to the world you came from, wearing it. A world never
changes your look itself: a look a world could set is a mark it could follow
you by. Your look is kept in this browser, and with your profile if you keep
your settings there, so another device starts from it.

### BitBrowser, from the front page

Under "Enter Cyberspace", one quiet line: "For VR, get the best experience with BitBrowser", linking to
https://browser.bitblocks.network/ (the owner, 2026-12-17). It is hidden where the page is already open in BitBrowser,
which BitPortal knows by the `window.nswp.navigate` BitBrowser gives every page (`inBitBrowser`, `src/shared/shell-way.ts`).

### Sign in, from the front page

The front page's "Sign in" opens your room with its menu on "You", where
"Sign in, at bitlogin.network" is. At a desk, the menu also asks once how
you like to move ("Casual" or "Intense"). It doesn't ask over the You tab:
when the room was opened for signing in, for your look, or for your agents,
the question waits for the next place you go.

### Signing in from inside a world

Every world's menu has one row for it under "You": "Sign in, at
bitlogin.network". A world never shows a sign-in form of its own, so
pressing it opens BitLogin's own window, which asks you once. Nothing is
typed in the world, and you don't leave it. The row then reads "Signed in
as" and your name, with "Sign out here"; your profile card is at the head of
the You tab, and "Signed in as" shows at the top centre of the view when
that changes. Signing out there makes you a guest in that world, and
nowhere else.

The older row, "You are a guest here. Sign in", left the world for this
page. It is not shown where the client named a signer, and BitPortal does.
A world can still ask for this page with `who=1` on a door back to itself
(NSWP-10). A link is something anyone can write, so that request only ever
shows you this page. It signs nobody in, and the page offers only the way
back: "Back to *that world*", or "Go back as a guest" if you haven't signed
in. Either takes you through the Airlock, which checks the door as it
checks any other. The door is kept for the tab by the Airlock: this page
never takes a way back from its own address.

Signed in, your profile takes the width of the page.

In a headset, You has one "Sign In using Phone", the room's own, for a guest and for nobody signed in. The kit adds
none of its own to this room since 0.169.0. From 17 to 22 December 2026 the room still hid its row from a guest to make
way for the kit's, so a guest had none; `test/phone-sign-in.test.ts` now fails if the kit's row comes back.

A phone signs a headset in to BitLogin without what BitPortal asks for
(BitLogin's pair-a-headset P1, and its "Create an account using Phone"), so
BitPortal sees nobody until one more press here allows the rest. Until it is
made, "Allow BitPortal at *the sign-in address*: one more press" is the
first row of You, on the bar as well, and the line saying so is said again
each time the menu opens. A line said once is easily missed in a headset
(the owner, 2026-12-11). Not for a guest, who is told of securing instead.

### BitLogin's case in the real room

BitLogin tries the room with both of its signers, paired from a phone, in its
opt-in case "BitPortal's real room with both signers"
(`packages/widget/src/e2e/passkey.e2e.test.ts` there). It reads the room
through `trials/room-checks.mjs`, which says at its top how to serve the room.
The sign-in address is compiled in, so build a copy for the case in a clone of
your own with `signer` in `src/shared/instance.ts` set to
`https://signin.localhost/`, and never deploy it. Then, in BitLogin:

```bash
BITPORTAL_ROOM_CHROME=1 BITPORTAL_ROOM_DIST=<that clone>/dist BITPORTAL_ROOM_CHECKS=<this checkout>/trials/room-checks.mjs BITPORTAL_ROOM_REPORT=<file.json> npx vitest run packages/widget/src/e2e/passkey.e2e.test.ts -t "BitPortal's real room"
```

Run it in installed Chrome (`BITPORTAL_ROOM_CHROME=1`): Playwright's bundled
Chromium has crashed drawing the room ("Page crashed"), and installed Chrome
didn't.

The room's words (`roomSaid`) are kept by the case, not in the room's window,
so they carry on when the room's frame loads again, as it does after Enter VR
and a phone's sign-in. `trials/room-checks-smoke.mjs` runs that file's
read-only helpers against this checkout's build, the room loaded again in the
headset among them, so a change to the room that the case reads shows here
first.

## Names and pictures

People are shown by the name they chose for themselves on Nostr, never by a
string of hex: you, on every page, and whoever signed a list or announced a
world. Where which key did something is what matters (a list's signer, a
world's announcer), the short form of the key is shown beside the name,
because anyone can call themselves anything. Someone with no name is shown
by the short form of their key.

Profiles are read from your own relays, kept in this browser, and asked for
again in the background, so a page shows names at once. Your own picture is
on the sign-in page and beside your name.

When you sign in at a world, the pass BitLogin's signer makes carries your
name and where your picture is, both from your Nostr profile, so the people
in a room see who you are. Your own room here does the same: BitLogin's
signer signs a pass for BitPortal's own room, and
you see each other's names and pictures. A picture over someone's head is a
button: press it to choose them, and the menu comes up on what you can do.

A picture is fetched from wherever its owner keeps it, which tells that
place your address, as reading Nostr anywhere does. "Show people's own
pictures" in Settings turns that off, here and in every world. A picture
shows only if the place that holds it lets a web page read it.

## How old a world's controls are

Each world carries its own copy of the kit that draws its menu and moves
you about, and says which version in its manifest. When that is older than
the one this copy of BitPortal has, or the world doesn't say, the Airlock
tells you under "More about this place". The world still works: it only
misses what was added since. It is not a warning, and it changes nothing
about whether or how you go through the door.

Signing in, your look, the Airlock and your lists are BitPortal's, so they
are always the newest whatever a world was built with.

## What you prefer, in every world

Settings has "In every world": fill the screen, move the intense way at a
desk (the mouse looks round, keys walk), how fast the view turns, and how
wide you see. They are what you prefer, not what you last did. Every world
you enter starts that way: pressing Escape in one world, or using a phone
for a while, doesn't change the next. Each has a control in any world's menu
as well, and changing it there changes it everywhere.

The Airlock starts from these, so a door opened from the front page or from
your list of doors takes them along as a door in the room does. A browser
fills the screen only on a press, so that happens at your first key or click
in each world. The field of view is for a desk: on a phone each world fits
its own view to the window, and a headset has its own.

## Your settings, on your other devices

Everything BitPortal knows about you is kept in the browser you are using.
That is fast, works with no network, and means nothing about you is anywhere
else. It also means a second device starts from nothing.

So, once you are signed in, one note is kept on your relays,
sealed with your own key (NIP-44) so that nobody else can open it, relays
included. It is ordinary Nostr application data (NIP-78, kind 30078), named
`bitportal/settings`. The computers of BitAgents are also in a note of their own,
`bitportal/agents-computers`, sealed the same way: the sign-in address needs only
that list, not everything else. It lies on BitRelay and where you write as well.
BitPortal writes it and goes by the settings.

- **The browser's copy is still the one that is used.** A page starts from
  it at once, as before. The note is fetched behind it, and whichever of the
  two changed a setting last is kept, a section at a time. The first time a
  browser meets your profile, it takes what the profile has.
- **What is in it:** your volumes, the size of your text and whether things
  move, how you move at a desk and in a headset, your saved doors (which
  doors and where, not their announcements), the lists you follow, your
  hashtags, your home, your look, your room, the Airlock's switch, who
  you have blocked, and your computers: their names, public keys and relays.
- **What never is:** where you have been and which sites you have checked,
  so a new device is shown the Airlock once; whether your microphone may
  travel and whether you hear other people's music, which are said on each
  device; going by name as a habit; the worlds you are building; and your own music, which is files.
- **A world never reads it.** It couldn't open it, and a world asking relays
  about its visitors would be a way to follow them. A world is told your
  settings the way it always is: by BitPortal, as you arrive.
- **What a relay can see:** that your key keeps a BitPortal settings note,
  and when it last changed. Nothing in it. If you have added a computer to
  BitAgents, the same of its note: BitRelay and the relays you write to can
  see that this key uses BitAgents, and when the list last changed or was
  renewed. That note ends 90 days after BitPortal last signed it.
- **How long it stays:** signing out stops the keeping, and doesn't clear what
  is there. All of it is sealed to your own key.
  - Your settings stay until your next change replaces them. They have no end
    date.
  - The list of your BitAgents computers ends 90 days after BitPortal last
    signed it. A computer you forget is taken off it the next time your
    settings are kept.
  - Which comments from worlds you sent or removed is a third note,
    `bitportal/agents-comments`: the comments' ids, what was done with each and
    when, and none of their words. Each is dropped after nine days, the next
    time the note is written. The note itself has no end date.
- A guest's settings stay in the browser. There is no key to seal them with.

It needs BitLogin unlocked in the browser, since BitLogin does the sealing
and BitPortal never holds your key.

## Privacy rules it follows

- A comment you make in a world is laid ready for your agents, and goes to one
  only at your press. At a desk or on a phone, BitPortal asks over the world
  which session gets it. The world hears that you are being asked, whether you
  are signed in or not, and never which sessions you have or what you chose.
  Not signed in, you can sign in from there, and the same comment comes back
  with your sessions; the world isn't told of that either.
  Closed twice without sending, the window stays away for that site until
  BitPortal is loaded again; the comments wait in BitAgents. In a headset it
  doesn't open, as there the world draws what you see.
- A door shows a world's **preview** (its own 360° picture) as you come to it,
  for every world that is shown: from a copy BitPortal serves itself where it
  keeps one, and otherwise from where the world's announcement says it is (its
  own site, or storage it names), which tells that host your address, as any
  picture on the web does. Whatever arrives is checked against the hash in the
  world's signed announcement first. Without a preview, door art is generated
  from the world's address. (The owner's word of 2026-12-04, "Take your picks":
  before, a world nobody you'd chosen listed, and a picture BitPortal didn't
  copy, waited until you asked or opened its door.)
- A preview is held back until you ask for any world with a content warning.
- An address taken from an announcement (a picture, or a stranger's site asked
  for its manifest) is fetched unasked only where it is https, on a public host
  name (never a bare IP address, `localhost`, a one-word name, or a name ending
  `.local`, `.localhost`, `.internal`, `.test` or `.home.arpa`), at the default
  port, with no user name or password (the kit's `publicAddressProblem`), and no
  redirect is followed. So a stranger's announcement can't send visitors'
  browsers to devices on their own networks. **For a world's maker:** a picture
  kept behind a redirect, or served from a bare address or an odd port, shows
  the door's placeholder instead; a site at such an address isn't checked, so
  its world isn't shown to strangers. Serve both from your site's own name.
- Destinations travel in the URL fragment, which servers never see.
- A site that hasn't adopted NSWP gets a plain visit, with nothing added to
  its address.
- Everything BitPortal knows about you stays in this browser. Once you sign
  in, one copy of your settings is also kept on your relays, sealed so that
  only your own key can open it (below): the sign-in window lists it before
  you allow anything.
- Your saved doors and the room's layout go with your settings. The room draws only
  built-in furniture from a layout: no pictures and nothing else that would
  contact another site.
- The computers you add for a terminal go with your settings too. What you
  type into a terminal goes straight to your computer, sealed; relays carry
  only the sealed notes the two use to find each other.
- What you typed to an agent and haven't sent stays on that device, sealed so
  that only your key opens it, and never goes to a relay. It is gone once you
  send it, when you sign out or somebody else signs in there, or seven days
  after you wrote it. Signed in for one visit only, none of it is kept.
- The daily totals above (Public usage totals) are all that is counted, and
  they can be switched off. No server-side code.

## The starter set

A signed-out visitor sees a **starter set**: a hand-picked list signed by
BitPortal's official key (`npub123he77g6hgycgams28vnvpdkd6ruurwg37cq20a7s367asv65qxqlm2xat`),
bundled in `src/starter/starter-set.json`. It currently holds the twelve worlds made for
BitPortal (the Agent Playground since 2026-12-03, The Cathedral since
2026-12-04, and The Forge since 2026-12-14) and one existing WebXR site, Moon Rider.
The Forge is Astra's, announced by its own key (`1ebcbe55…`), which the set
names (the owner, 2026-12-14: "Keep Astra's Alpha"). Moon Rider is described by the
curator (the same key) and always shown as "listed by", never as verified: the
bundle names such listings in `listings`, because the key that signs the set also
announces eleven of the twelve worlds as their own.

Every door must show a 360° picture (NSWP-04), a listing's too. BitPortal
takes each from the site's own scene, where a visitor arrives, by script, and
hosts it in `public/previews/`, named by its SHA-256. It writes the picture into
the listing's `previews` in `src/starter/listings.json`. Each site's licence is
recorded in `scripts/licences/starter-listings.md`. To take them again, or a new
listing's (`$NSWP` is an NSWP checkout at a pinned commit, with its packages
installed):

```bash
NSWP=<NSWP> sh scripts/heavy.sh node scripts/capture-panos.mjs [<d> ...]
```

Nothing in this repo reads a key. Changing the set takes two steps, with the
owner's signing between them (NSWP's `scripts/sign-as.mjs`, the kit's
`nswp sign-world` and `nswp sign-list`). Edit `src/starter/listings.json`, then:

```bash
NSWP_ANNOUNCEMENTS=<NSWP>/sites/announcements npm run starter-set -- --inputs <folder> --curator 546f9f791aba0984777051d93605b66e87ce0dc88fb0053fbe8475eec19aa00c
```

That writes what is to be signed into the folder: `<d>.world-input.json` for
each listing and `set.list-input.json` for the list. The owner signs each into
the same folder as `<d>.world.event.json` and `set.list.event.json`. Then:

```bash
NSWP_ANNOUNCEMENTS=<NSWP>/sites/announcements npm run starter-set -- --from-signed <folder>
```

It checks every signature, that the list and its listings share one key, that each listing is
its input as written and that the list names the reference worlds then the
listings in order, and writes the bundle. `NSWP_ANNOUNCEMENTS` is where the
reference worlds' own announcements are read from (left out, the NSWP checkout
beside this one); take them from a pinned commit.

When only the list changes (a world added to it, or its order), add
`--list-only` to the first step: it writes `set.list-input.json` alone, and the
listings stay exactly as signed, as long as each still says what
`listings.json` says of it. A world of ours made outside NSWP is kept here as its
signed announcement, as published, in `src/starter/announcements/`, and named in
`listings.json`'s `referenceWorlds` as `{ "event": "<path>" }` (the Agent
Playground's comes from nswp-agents `worlds/playground/signed/world.event.json`;
The Forge's is Astra's, as published, read back from the four default relays).
`npm run previews` and `npm run probe` cover those too, so its picture is
mirrored and it is tried before the set names it.

A world whose announcement is to be signed by the same hand as the list can
be named in the list before it is signed:
the first step takes its coordinate (key and `d`) from the unsigned
announcement and says so. `--from-signed` checks every signature, so the
bundle is never written until it is signed.

A listing is taken off by moving it in `listings.json` from `listings` to
`retired`, with a summary that says so. Left off the list alone, its old
announcement would still stand on the relays, as a world like any other. So the
first step (with `--list-only` too) also writes it to be signed once more, with
the status `retired`, and the second keeps what was signed in
`src/starter/retired/`. Publish it as below, after the version with the new list
is live. BitPortal then shows it nowhere, except to somebody who saved its door:
in their room and in Saved Doors it stays, with its picture, and the Airlock
says "No longer listed". Three technical
samples (A-Frame's, the Immersive Web's and three.js's) were taken off this way;
the Forge's Dev Worlds has doors to them.

Until 2026-12-03 the set and its listings were signed by a separate curator key
(`4bf82a93…`). Its events stay on the relays; nothing here reads them any more.

When a reference world's announcement changes (a new preview, say), take the
new one without re-signing anything:

```bash
npm run starter-set -- --reference-only
```

Then mirror the previews the set names onto BitPortal's own site, each world's
soft picture (`pano-soft`) beside its full one where it announces one:

```bash
npm run previews         # copy each preview into public/previews/, checked against its hash
npm run previews:check   # the mirrored files still match
```

The set and the curator's listings are also **published to public Nostr
relays**, so any NSWP client can read them. The lobby starts from the bundled
copy and takes a newer one from relays if the same key has signed it (the
bundle's `curator`, so it follows the key the bundle was signed by). After
re-signing, the owner publishes each new event with the NSWP repo's CLI:

```bash
node ../Nostr-Spatial-Web-Protocol--NSWP-/packages/cli/dist/nswp.mjs publish <event.json>
```

### One place for BitBrowser's permissions

BitBrowser treats BitPortal's worlds as one place, so one yes to the
microphone covers them all, and BitLogin's frame gets its saved data without
asking again. It learns which sites those are from a plain file at
`/.well-known/bitbrowser-place.json`: `{"version": 1, "origins": [...], "signin": [...]}`.
Every build makes it afresh (`scripts/place-file.mjs`) from the starter set
above, keeping only worlds whose signatures check as BitPortal's. Beside them
it lists each of our worlds at its new bitportal.network name, BitPortal's own
address, and BitLogin's addresses. A world announced by anyone else isn't
in it. A newly listed world gets in once the owner signs it into the starter
set, the next build after that, and the deploy that follows.

`signin` names BitLogin at both its addresses, `https://bitlogin.network`
and `https://login.bitportal.network`, because BitPortal's pages frame both.
BitBrowser keeps a sign-in at those for every world of the place, so someone
signed in once is known in each world without a press (the owner's "No
press", 2026-12-09). A BitBrowser without that support ignores the key.

## Following people

Choose someone in your home room (People, in the menu, or the picture over their head) and their card has **Follow**
on it, if they came by name and you are signed in. It changes your own Nostr follow list: the same one every other
Nostr app reads, and the one ratings here are counted from. Who you follow is public.

The menu has a **Following** tab too: everyone you follow, by name. Choose one to see who they are or to unfollow them, or follow someone by a key you copied. At a door, **See who made it** (in Rate) shows the world's maker there, to follow or not. It is the same tab in every world built with the kit.

The first time you press it, your sign-in address asks whether BitPortal may change who you follow. It is not part of
what you are asked when you sign in. Say no and nothing changes; you stay signed in.

BitPortal changes one line of your list and keeps the rest. If none of your relays can be reached it changes nothing,
so a list is never written over one it couldn't find.

## What someone has done

A person's card (in People and in Following) says what they have posted in the worlds BitPortal knows: a score on a
world's board, and the achievements they show. "In The Arcade: Lantern Run, 41.2 s."

- It is what they say of themselves. Nothing checks a score or an achievement yet, and the card doesn't pretend to.
- Only what was posted from the world itself is shown: a score marked as coming from anywhere else is left out.
- Relays are asked about a person when you open their card, and not before.

## Private messages

The menu has a **Messages** tab: your private messages with one person at a time. They are Nostr's own (NIP-17), so
a conversation started here carries on in any other Nostr app that speaks it. Write to someone from their card in
People, or from Following.

- A conversation is on a panel of its own, named for who it is with, beside the room's chat. Only you and they can
  read it. A relay is told who a message is for, and nothing of who sent it or what it says.
- The first time, your sign-in address asks whether BitPortal may send and read your private messages, and sign in
  to a relay that asks (NIP-42). It is not part of what you are asked when you sign in, and it is asked apart from
  following. Messages doesn't sign in to relays yet: that waits on the kit's Messages answering a relay that asks.
- You say where messages should reach you (a short public list of relays) before you send your first. Someone who
  hasn't said where theirs reach them can't be written to this way, and BitPortal says so.
- A message from someone you don't follow and haven't written to waits apart, as a request.
- Nothing you read is kept on the device once the page is closed.

## Reporting a world

`/report/?world=<a world's address>` reports a world: BitBrowser's "Report this world" opens it. The page finds the
world's publisher in the site's own manifest, and its announcement on the relays. The visitor picks a reason (NIP-56's
types) and may add words, and their own press signs a NIP-56 report (kind 1984) at their sign-in address. It names the
publisher (`p`) and the announcement (`e`), and goes to BitRelay (`wss://relay.bitblocks.network`), a few public relays
and the visitor's own. BitGate reads it. Signing reports is asked of the sign-in address only at a visitor's first
report (`askFor("report")`), so nobody else is asked to allow BitPortal again. A site that names no publisher has
nobody to report, and the page says so. Tried by `trials/report.mjs`.

## BitAgents on the web and in VR

On a phone or computer, open [BitAgents](https://agents.bitblocks.network/) and sign in with BitLogin.
The shortcut leads to [the dedicated client](https://portal.bitblocks.network/agents/). Add it to
your home screen to open directly to BitAgents. BitBrowser uses the same client in its floating panel.
Pick a computer and project, then select a thread. On a phone use the top left button to return
to the list. Your paired computer needs to stay awake and online. Remote sessions run there.
Only the in-world tab uses the full BitPortal menu.

To set up a BitRelay backlog, open **Backlog → Who takes part**. Choose the paired computer
that will act for you and any agents that may read tasks. Use **Review roster** to check additions
and removals, then **Review and sign in BitLogin**. Signing replaces the complete roster.
Computer and agent keys and agent names are public. Task text is encrypted for the roster.
Wait for confirmation from BitRelay before refreshing. A roster change does not import tasks.

Replies arrive automatically. The BitAgents page also checks the open chat periodically and catches up
when you return or reconnect. To check now, **swipe up at the bottom of a chat** or **pull down at
the top of the session groups**. Each view also has a refresh button. Your draft stays in place.

**Enter adds a line.** To send a draft, press **Send**. When Claude or Codex shares a suggested
next prompt, it appears faded inside the empty field. Press **Space** or **Use suggestion** to
edit it. Typing your own prompt takes precedence. A suggestion visible only inside another app
may be unavailable to the paired computer.

The menu has a **BitAgents** tab: every Claude Code and Codex session on your own computers, and a conversation with
each, in every world. At a desk it is in the menu over whatever world you are in. In a headset it is in your room's
menu and Cyberspace's; another world's menu doesn't have it yet, so a world's own headset view says nothing of it.
A computer shows here once it runs BitAgents (nswp-agents, `sessions-channel/host.mjs`).

- **Who it is for.** Whoever BitPortal's own client of the sign-in address says is signed in, the same on every page
  (the shell's menu, the room, Cyberspace, the BitAgents page), and the key it seals with. The tab says "Signed in as
  npub…", so a computer whose host answers only its owner's key shows which key is asking. A sign-in or sign-out made
  anywhere (this page, another tab, BitLogin's window, a world) shows on the tab at once, with no reload: BitLogin's
  frames tell one another, and the page's note of who is signed in tells every tab that reads it
  (`onSignedInChange` in `src/shared/session.ts`). The BitAgents page's own title says it too: "BitAgents" signed in,
  "BitAgents · Sign in" not. `trials/agents-signed-in.mjs` signs in and out in another tab, over a world, and reads both.
- **Adding a computer, from the computer.** A host with no owner yet (nswp-agents A1) opens
  `/agents/add/#host=<npub>&code=<one-time code>&relays=<wss list>&name=<name>` in that computer's browser. The page
  reads it and drops it from the address at once (the code isn't kept in history), says "Sign in to add <name>", then
  "Add <name> (npub…) as your computer?" with **Add this computer**. That sends the host `pair` with the code. The key
  whose good code arrives first becomes its owner; a wrong or used code is answered with silence ("No answer: the link
  may have expired…"). The code lasts 10 minutes. **Unlink** on a computer sends `unpair`, and its host shows a new link.
- **They follow your account.** Your computers are kept with your settings, sealed to your own key (sync.ts,
  "agent-hosts"), so a computer added at a desk shows on your phone and in BitBrowser.
  Two devices' lists are joined computer by computer: of two copies the later one wins, and only **Forget** takes one
  off, with its date ("agent-hosts-forgotten"). A device that never heard of a computer can't remove it.
- **One fix for each state,** on the BitAgents page's first screen: not signed in (Sign in); no computers (install the
  BitAgents program, or "I have the nswp-agents repo" for the clone command); a computer that doesn't answer in 10 s
  ("no answer… it last answered 2 h ago"); computers added as another key (which key to sign in as); a host older than
  `status` ("its host is out of date"); a relay that can't be reached or won't let you in (its own words).
- **Your computers.** Add one by pasting the npub its host prints when it starts, then the relays it listens on, in
  the box at the bottom of the tab. They are kept on this device, for whoever is signed in. Nothing is added by a message alone:
  a computer that writes to say it is yours is shown as a question, Add or Ignore.
- **Its sessions,** grouped under it: those waiting on you first, then those working, then the rest. Each says which
  it is (Claude Code or Codex) and what it is doing. All, Waiting on you and Working pick which are shown. A session
  that can't be written to from here (one the Claude app or a terminal has open, or that another Codex holds) says
  so, and where it can be.
- **A conversation, as the app shows it.** Press a session to open it: its newest entries come from its computer
  (what was sent in, its replies, and a line for each step it took), in the order its record has them, and again as
  they change while you look (about 2 s behind). A slash command shows as typed ("Command /model opus"), a reply you
  stopped says so. Show earlier brings the page before, as far back as the session goes.
- **Pictures,** those an agent sends or looked at and those you sent, show by themselves, on every device. Each goes to
  Blossom sealed, for up to seven days (the oldest go sooner where your room for them is full), under your own key (nswp-agents D399): your computer seals it, this page has your sign-in
  address sign that one upload, and the computer sends it. Where the address holds your yes for files, nothing is asked;
  where it doesn't, the picture's place has one button, **Allow**, for all of them. The page finds that out in a frame of
  its own beside the one you are signed in with (`filesHeld`), so a no for files never costs you the sign-in, and never signs for more than one sealed file of 2 MB at
  a time. With no page open nothing goes up.
  A computer with nswp-agents D403 also sends you, once for each such file, a message sealed to you alone with what
  opens it, the conversation's name and each picture's file name, so that your files on BitRelay can show the picture and
  where it's from. That message ends when the picture does.
- **What you send.** Your words go to that session as you typed them, shown "Sent from here · waiting for its
  record" with how it went (waiting, started, finished, or why not). Once the session's record has them, they are
  shown once, in their place, "Sent from here", and the notes of how it went give way to the record. Wake starts an
  idle session's turn with the hosts' fixed prompt, which has none of your words.
- **In step.** A session's state comes with its record and with each change its computer sends (it pushes changes
  while you look), so a question answered in the app stops counting on the tab at once.
- **A page of its own, `/agents/`.** The same tab, alone, for the visitor's own client to open over anything:
  BitBrowser's BitAgents button opens it as its trusted panel (NSWP docs/backlog/all-my-agents-in-bitportal.md). It
  fits a window 480 wide and 760 tall, opens on BitAgents and stays there, and signs in at your sign-in address with its
  own "Sign in" row on the tab. No page frames it (`frame-ancestors 'none'`), and nothing on it is told to a world.
  Tried by `trials/agents.mjs` ("page:").
- **From inside any world, in a headset.** A world's menu has "BitAgents · opens in your room" ("Agents · …" in a world on an older kit; the kit's, from its
  release after NSWP 1726). It takes you through the Airlock (`who=agents`) to your room, in VR, with its menu up on
  BitAgents; "Back to <world>" on the menu's bar takes you through the Airlock to the same door, and the world puts you
  back where you stood. Nothing about your agents is on the link, and the world sees only that you left and came back.
  The Airlock reads `who=agents` itself until its core does (`withAgents`, src/shared/who.ts).
- **When it asks you.** A session waiting on your answer (a Claude Code question, or a plan to approve) is listed first
  and counted on the tab ("BitAgents · 1 needs you"). Opened, its question is in the conversation and each choice is a
  row; answering from here comes later, so for now a choice says to answer on the computer.
- **Sealed.** Everything you send is sealed by your sign-in address to that computer alone, and only you can open what
  it sends back. The relays see that a message reached it, never what it says, and BitPortal holds no key. The first
  time, your sign-in address asks whether BitPortal may send private messages (the same permission as Messages).
- **A relay that wants you signed in** (NIP-42), as the hosts' own relay does: BitAgents signs in, for that relay and its
  challenge alone, on any relay it uses that asks. Signing in to relays is asked for with private messages, the first
  time either is used, never at sign-in (the owner's word, 2026-12-15). A sign-in address that won't sign it leaves
  the computer saying so, and Ask your computers again tries once more.
  - Some relays (wss://auth.nostr1.com among them) ask only after turning a request away: BitAgents signs in when they
    ask and sends what was turned away once more, so the first list still arrives.
  - Allowed Messages before relay sign-in was part of it? Your sign-in address asks you to allow BitPortal once
    more. The BitAgents tab says why, with an "Allow" row of its own (as You's), and lists your computers once you have.
- **How often.** Your computers are asked what they have when you open BitAgents, when you press Ask your computers
  again, and once a minute while you are looking at it: never while it is shut. Each ask is a sealed message that
  public relays see go by.

`trials/agents.mjs` runs it against the real hosts, sealed: nswp-agents' host and relay at a pinned commit
(`trials/stand-ins/agents/SOURCE.md`, now at `e1cf7d2`), on this machine, with stand-ins for Claude Code and Codex and the visitor's
signer, and every press a real one, at a desk over the room and in a made-up headset.

```bash
npm run build && npm run trial -- trials/agents.mjs
```

It takes more than eight minutes. `--desk-only` and, after it, `--headset-only` cover the same in two halves.
Two shorter parts run only when asked for: `--app-picture` for pictures and files (several in one message too, with
a host that takes them), and `--comments` for comments made in worlds.

## What people thought of a place

A visitor who is signed in can rate a place from one to five stars
([NSWP-13](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/protocol/13-ratings.md)).
Standing at a door at home, **Rate** is on the bar, and opens the menu's Rate
tab. The rating is signed with their own key at their sign-in address and
sent to their relays. It is public, and the tab says so before the first one.

A door's plate, the lobby and the Airlock show a tally: "★ 4.5 from 12".
It counts the visitor, the people they follow, and the curators of the lists
on show here, and nobody else: keys cost nothing, so an average of everyone's
ratings would mean nothing. Signed out, only the curators are counted. A
rating that was signed at the world it rates is left out, and so is the
world's own publisher. With nobody counted there is no tally, never "0
stars".

Relays are asked about worlds, never about people. Who the visitor follows
is asked for at home and kept on the device (`bitportal:follows`), so the
Airlock asks nothing about them.

## What this copy shows, and who decides

Whoever hosts a copy of BitPortal answers for what it shows. Their answers are
in one file, `src/shared/instance.ts`, and they bind every visitor of that
copy:

| Setting | The copy at bitblocks.network | Means |
|---|---|---|
| `operators` | one key: the owner's official key, `npub123he77g6hgycgams28vnvpdkd6ruurwg37cq20a7s367asv65qxqlm2xat`, which signs every world and item (since 2026-12-02; before, his personal key) | Whose lists count as this copy's own. The starter set's signer counts as one too |
| `allowList` | `bitportal` | The name (`d`) of the operator's list: an ordinary NIP-51 list, kind 30004 |
| `allowListOnly` | `false` | `true` shows a world only when the operator's list or the starter set has it: no lists a visitor follows, no worlds nobody has listed. `false` (the owner, 2026-12-02) shows every announced world unless the block lists name it, so new worlds turn up; a stranger's only once its own site vouches |
| `allowAdult` | `false` | Never show a world that is for adults, and never send anyone to one |
| `sharedMusic` | `true` | Visitors in this copy's own room may share the music they are playing with people near them. `false` leaves it out |

A world says who it is for with `audience` on its announcement: `kids`,
`general` or `adult`
([NSWP-01](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/protocol/01-worlds.md)).
A world with a content warning and no audience is taken as adult. That is the
maker's word and a maker can lie: on a strict copy (`allowListOnly: true`) a
world nobody listed isn't shown whatever it says about itself, and on any copy
a world that says it is for adults is dropped, listed or not.

The same answer holds in the lobby, the room, saved doors and the Airlock. The
Airlock still shows the address of a world it won't send anyone to: this is
what the site does, not a wall around the visitor. The lobby says in plain
words what the copy shows and how many worlds it is holding back.

**The operator's block lists** say which worlds, and which people, this copy
never shows, whatever any list or ranking says. They are two signed notes by
an operator's key (NIP-78, kind 30078), named
`bitportal:governance:address-deny:v1` (worlds, by their coordinate) and
`bitportal:governance:user-deny:v1` (people, by their key). The starter set's
signer counts as an operator. On the copy at bitblocks.network that means the
owner's official key (`npub123he77…`) and the starter set's signer; a list
signed by any other key, the owner's personal one included, does nothing
here, and a device's kept copies from any other key are dropped. BitPortal reads them through
[BitFeed](https://feed.bitblocks.network/)'s access lists (`src/shared/access.ts`),
as an enforced stage no recipe can leave out, in the lobby, the room,
Cyberspace, search and the Airlock. A block never takes away an operator's own
world (since BitFeed 0.3.0): to stop showing one of theirs, an operator withdraws its
announcement. A stranger's world they name is never
shown, and its site is never asked. Each device keeps the operators' newest
signed copies (`bitportal:access`), checked again when loaded, so a block
holds while relays are slow; a copy dated more than ten minutes ahead of the
device's clock is skipped. Only the operator, signed in, is told when one of
their lists can't be found or read. The owner signs and publishes them; this
repository holds no key.

**The block lists as a file**, for a browser with no relay code (BitBrowser's
Airlock) and for any world's page or tool:
`https://portal.bitblocks.network/lists/blocked.json`, readable from any origin
and asked for each time (an ETag answers 304 until it changes).
`{v: 1, updated, operators, worlds, makers, origins, signedEvents, worldEvents}`:
`signedEvents` are the operators' two block lists exactly as signed, and
`worldEvents` each blocked world's own signed announcement, which says its
address. `worlds`, `makers` and `origins` are what those say, for convenience.
The server is trusted only for freshness. A reader pins the operator key
itself, checks every signature, and matches a door by the world's coordinate,
its maker, or the address its own announcement names, as the Airlock here does.
Every build writes it from the relays (`scripts/blocked-lists.mjs`). Where no
relay answers, the build keeps the live file and its `updated`, and never
writes an empty list that looks fresh. Each hour the desktop runner runs
`node scripts/check-blocked-lists.mjs`. When the lists changed, or the file is
over five days old, it prints a line for the BitPortal Orchestrator, who
deploys. Readers say a file over seven days old may be out of date.

**Not knowing is not allowed.** A world from someone this copy doesn't list
(a stranger's: not an operator's own, not on the starter set or an allow list,
not one of the visitor's saved doors) is held until both of each operator's
block lists have been read: the worlds block and the people block, each saying
`ok`, `empty` or `known_empty` with no copy of it dated in the future (BitFeed's
own `isRead`, since 0.7.0). Until then it is shown nowhere, rather than shown and
then taken away; the starter set and saved doors don't wait. **Known empty:**
when two or more relays answer the whole request for the lists (each sends its
end of results for every filter) and none has a copy of one, its operator keeps
none: it reads as `known_empty`. Those lists are kept on the device
(`bitportal:access-known-empty`, at most 32 `"<operator key>:<d>"`, only this
copy's root keys, replaced whole at each reading), so they read at once on the
next visit, and BitFeed's console line for each is said once a page. The lists are asked of
the visitor's own relays and the kit's default relays, for the whole visit:
while they are unread, again after 5, 10, 20 and 40 seconds and then each
minute; once read, every five minutes, so a block made during a visit takes
hold without a reload. When they change, every wall, hall and search is made
again through them; reading them and making things again are each tried on
their own, and a failure of either is said in the console and tried again.
Entering Cyberspace while they are unread says so; if they are still unread
after ten rounds (about seven minutes), the visitor is told that strangers'
worlds aren't shown. The Airlock keeps the same rule, whatever door or link led
there, and always asks the relays: it waits up to a second and a half for them
even where the device keeps a copy that reads, and uses the kept copy alone
only if no relay answers in that time. A blocked world, or one by a blocked
person, or a bare address that is a blocked world's own, gets "This door is
blocked" with no way on; a stranger's world while the lists are unread gets
"Waiting for this copy's block list", asks again by itself every eight seconds
for a while, and has Ask again and no way on.
`trials/blocked-world.mjs` tries it with the real lists, on a fresh guest, with
the lists at once, late, and never:

```bash
npm run build && npm run trial -- trials/blocked-world.mjs
```

**The operator's item lists** (BitGate's `bitportal.items` namespace, read
through BitFeed 0.5.0) say which items
([NSWP-17](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/protocol/17-items.md)),
and which items' makers, this copy refuses: `items-blocked` (items, by their
coordinate, `37303:<maker>:<name>`) and `item-makers-blocked` (makers, by
key). A person on the people block list has their items refused too. An
operator's own items are never refused. What they name is handled as a world's
own `items_refused` is, by the kit, in four places:

- **the room and Cyberspace**, which share one presence: it isn't drawn on
  anyone and does nothing, and its holder sees "Not allowed here" on it;
- **the Bag:** it is dimmed with "Not allowed here" and stays in the bag, and
  the Bag never offers it, nor puts it in a guest's first bag;
- **the shell over another world:** it is never handed through to the world
  below;
- **the Airlock's door:** it isn't carried on in hand or worn; it is put away
  and stays in the bag.

Items aren't curated here: an item allow list holds nothing back (for now).
The lists are kept on the device with the others (`bitportal:access`), and the
shell and the Airlock read those kept copies; the room and the lobby keep them
fresh.

**Strangers' worlds** are announced by someone the visitor doesn't follow and
are on no list on show. With `allowListOnly: false` they are shown, after the
visitor's own, only once the world's own site vouches for the key that
announced it (its NSWP manifest), and not if the site asks not to be listed.
A site's answer is kept on the device for a day. A stranger's world that is
shown shows its picture as the visitor comes to it. Block lists and adults are
applied before anything is shown or asked. The lobby and Cyberspace ask relays
the same broad question for them, the newest 500 announcements (`POOL_MOST` in
`src/shared/cyberspace.ts`; the lobby read 200 until 2026-12-04), so the doors
page can show every stranger Cyberspace can.

Cyberspace keeps what that question brought on the device and asks it again
after an hour, but only once it has been answered: a relay said it had sent
everything, and worlds came back (`poolAnswered`). A question every relay let
run out, as on a busy phone that asks late, or one that came back empty, is
asked again 10, 30 and 90 seconds later (`POOL_RETRY_MS`), and on the next
visit; whatever did come back is kept meanwhile.

```bash
npm run build && npm run trial -- trials/pool-asked-again.mjs
```

A stranger's site is asked as the lobby comes up, a dozen at a time with no
press, and in Cyberspace as the visitor walks on along a hall (a hall asks once
the visitor has stepped into it, and two halls wanting the same site share one
ask): the owner's word of 2026-12-04, "Take your picks". The room stands no
stranger's door: its frames are Cyberspace's and the visitor's own. Each ask is for the manifest only, with no cookies and no
referrer, so the site sees an ordinary request and not which page sent it.
Two caps bound it (`STRANGER_CHECKS_PAGE` and `STRANGER_CHECKS_VISIT` in
`src/shared/verify.ts`):

| Cap | Value | Why |
|---|---|---|
| At once: a batch, or a page of a hall | 12 | For speed: a page's worth of doors, so one step asks no more sites than it can show |
| A visit to a page | 300 | A few hundred, up from 48 (the owner, 2026-12-04), the same as the pool's limit on worlds no list names (three a key, 300 in all: the owner's "Yes, 300" of that day, up from sixty), so every stranger in the pool can be checked in one visit. At the cap the lobby says so, and Cyberspace's hall ends with "That's all for now" |

**The operator, signed in with their key,** sees a shelf of worlds waiting to
be listed (on a strict copy), and each world's page has "List on this site" or "Take off this
site's list". Either signs a new version of the one list and publishes it to
the relays. A world for adults can't be listed. Nobody else sees any of this.

**Hosting your own copy:** put your own key in `operators` and choose your own
answers. `OPEN_POLICY` in the same file is the copy with no host's list and
nothing held back, which is how BitPortal behaved before. To block a world or
a person on your copy, publish the two block lists above with an operator's
key, as ordinary kind 30078 notes with `a` tags (worlds) or `p` tags
(people); visitors' devices pick up the newest signed copy from the relays.
To refuse an item, or every item by one maker, publish the item lists the
same way under `bitportal.items` (`bitportal.items:governance:address-deny:v1`
with `a` tags of kind 37303, `bitportal.items:governance:user-deny:v1` with
`p` tags). BitGate's command does it from the operator's own machine, a dry
run first and then with `--yes` (its README, "The operator keeps the portal's
lists"): `lists add items-blocked 37303:<maker>:<name> --key-file <key file>`.
The caps on asking strangers' sites are in `src/shared/verify.ts`: lower
them, never take them away.

Not built: a kids-only setting, curated items (only items an allow list names),
and BitGate, which will
let each visitor tighten what they see and never loosen what the host decided.

## Cyberspace, the main place

Cyberspace (`/walk/cyberspace/`) is BitPortal's main place: the first row of
every Travel tab, "Go to Cyberspace", and the first key on the bar. The Airlock
names it in every arrival it writes (`main`, beside `airlock`, on the same site,
so a world believes it: kit 0.124.0 and later show it first in their own Travel
tab). The shell's menu has the same row over any world that doesn't show its own;
the room has it first; in Cyberspace itself nothing links to where you stand,
and Home is first. `trials/main-place.mjs` tries it under the shell with a live
world, in the room and in Cyberspace:

```bash
npm run build && npm run trial -- trials/main-place.mjs
```

Your room is its own place, not Cyberspace's far end (the owner, 2026-12-16: "the
"your room" should be its own level"). Nothing stands behind you when you arrive in
Cyberspace: the way in ends a couple of steps back, in its wall. Your room is one
press away from anywhere, in every mode: "Home: your room" in the menu's places and
on the bar, in Cyberspace and over any world. It stays at `/walk/`, so old links
still work, and it keeps its door into Cyberspace.

Behind the arrival, where no hall goes, a city in lines stands on the horizon
(`src/walk/cyber-city.ts`): one draw, past the fog, with nothing to press.
`trials/cyberspace-horizon.mjs` takes its pictures and measures what it costs.

Cyberspace keeps its own draws few, for a headset's processor (the kit's budget
for a world is 50 draws an eye). The places you press on the lectern and the
Feed board are hit by your aim but never drawn (`visible: false` on their
material: a ray tests shape, not whether it's drawn). Its still lines (the floor
grid, the way in, the rings, the lectern's feet) are one draw:
one run of segments, each end coloured as it was and carrying its line's opacity as
its alpha (`mergeStillLines` in `src/walk/cyberspace.ts`). It is drawn before the
other see-through things, as the opaque lines were, so the door glass still blends
over it. The halls' lines are left as they are. The lectern's two faces show one
picture and are drawn as one mesh (`stillPlanes`); each face stays as an undrawn
shape with its own name. The three hall titles on the floor are painted on one
sheet, each in its own band (`cardSheet`), and drawn as one mesh the same way.
At the arrival on a desk that is 20 draws a frame, down from 24.
`test/cyberspace-draws.test.ts` pins them. The boards
(the searches, the Feed, Saved) each face their own way, so they aren't put on one
picture: it would save about a draw, and redraw one bigger picture at each key.

### The walls

Where walking ends in Cyberspace there is a wall (the owner, 2026-12-04: "a
glowing transparent blue gradient go from the floor up to fade out into nothing
with some like animated digital traces"; the kit's `createGlowWalls` since kit 0.139.0,
made from the walls BitPortal first built here).
They stand along each hall's two sides behind its rows of doors (2.75 m out;
the kit's doors stand 2.2 m out, and walking ends at 2.05 m), the way in's sides
and far end, and the crossing's corners. Each is blue light rising from a bright
line on the floor and fading to nothing by 3.2 m, with thin traces on it, some
climbing. A hall's walls run to its end arch and follow it as it travels back:
an empty search hall is a short one that opens as what is found arrives. Slow
motes rise along them, and a faint pool of light lies under the crossing's
rings. It is all light: nothing of it can be pointed at or pressed. With motion
turned down the traces and motes stop and the glow stays. A wall seen at an
angle tints what is past it (a hall's doors seen from the way in) and never
covers it. `trials/cyberspace-walls.mjs` tries it at a desk, on an upright
phone, in the made-up headset and with motion turned down, measures the frame
cost on a phone-sized view (walls hidden against shown), and films a walk in:

```bash
npm run build && npm run trial -- trials/cyberspace-walls.mjs
```

### People in Cyberspace

Cyberspace has a room of its own: walking in from the Room is arriving there, and
the people already in Cyberspace see you, as people in any world's room do (the
kit's rooms, 8 a lobby, no server). Someone with "Arrive unseen" on walks in
unseen, as anywhere; Home takes you back into the Room's room
(`docs/plans/cyberspace-company.md`).

### The search hall

Cyberspace's search hall holds what was searched for, and nothing else (the
owner, 2026-12-04: "can we have the search hall be empty until the user
searches for something?"; the Feed already shows the worlds there are). With
nothing typed and no hashtag chosen it is empty: its end arch
stands at its mouth, beyond the search box, and the panel says "Search, and
what is found stands along this hall." A search stands its doors along it, the
arch at the end of them; clearing empties it again. What a search finds later,
a stranger's site vouching or a page from further back, joins the end of the
hall as later pages, so nothing standing moves; a hall that has run out while a
page from further back is still coming waits for it under the kit's "More doors
are on their way".

A search costs little in a frame. An event object found good once, and unchanged
since, isn't hashed again (the kit's `verifyEvent`, 0.165.0; a copy is checked in
full). The room's reading of the operators' lists is worked out once while its
events stay the same, for 30 s at most (`accessOf`). Cyberspace is held undrawn as
you enter until its shader programs are made, for a second at most (the kit's
`holdUntilWarm`). `test/search-cheaper.test.ts` pins the first two.

Doors in the search arm hold still under a visitor. A search of their own that finishes after they chose someone
else's leaves that search standing. The same search of someone else's, with the same doors, isn't laid again when
the pool or the Feed is asked again (`trials/cyberspace-shared-searches.mjs`).

### The Feed hall stays as it was laid out

The Feed is fetched and laid out once, on arriving, and again only at the
visitor's word: a sort chosen on its board, or **Refresh**, beside the sorts
on the same board (the owner, 2026-12-08: "Can we make sure this shutter or
refresh only happens in the initial load unless the user clicks a refresh
button on the feed controls? (add a refresh button as well)"). Before, the
hall was thrown away and made again, every door arriving anew, whenever
something it weighs arrived after the visitor did (the pool's answer, the
operators' lists, friends' lists, ratings): in the first seconds there, just
as they start to walk. Now what arrives later only stands new worlds after the
doors already there (`feedChanged` in `src/walk/cyberspace.ts`); nothing
standing moves or arrives again; a world ranked lower now (a rating, a
friend's list) stays where it stands. A door that may no longer be shown (no
longer among the worlds there are, refused by the operators' lists through its
own engine, or a stranger's site that has since said it doesn't vouch: asked of
those, never of the ranking) is taken away where it stands, at once: its doorway is hidden and dropped, it can't be pressed, walked into or
travelled to, and the doors round it stay as they are, with a gap where it was.
(The kit's own menu list of the hall's doors still names it, with nothing to
travel to, until the kit's hall can take one door away itself.) Refresh, pressed, asks the relays
the pool's question once, however fresh what is kept, then ranks the Feed and
lays it out anew; it reads "Refreshing…" meanwhile. It is on the board, so it
is pressed as the sorts are, in every mode, a headset included.
`trials/feed-stays.mjs` arrives as the owner does (the page that keeps the
screen, at a desk and on a phone), walks for 10 s by real keys while the late
answers come in, checks the Feed's hall is not made again and no question
about doors is asked, takes a standing door away as a late block would, then
presses Refresh. It walks into the taken door and into one that stands with
the key held until the visitor is in the doorway, by where they are and never
by a time, so a busy machine walks it as a quiet one does: the one that stands
sends them on, the taken one doesn't. The relays' answers are held until the
Feed stands and then given at once, as a quick relay gives them: the page waits
for a relay from when it asks (a socket opened late gets 1.5 s from its
question), so an answer held longer finds the question closed on a busy
machine, and the trial says so when it does.

**The doors come to be seen** (the owner, 2026-12-04; kit 0.135.0, NSWP
`docs/plans/doors-come-to-be-seen.md`). With nothing searched the end arch
stands up close, at the hall's mouth, under "Search above". A search starts the
same hall over (`again()`): what stood leaves, and the found doors arrive
nearest first, drawing up and settling, while the arch travels back to the end
of them. The Feed's and Saved Doors' halls arrive the same way. With motion
turned down everything stands in place at once. Every door is water from its
first frame, with its world's own soft picture under it (`pano-soft`, at most
256 × 128 and 16 KB, checked against its own hash; BitPortal mirrors the ones
worlds announce and never makes one). The soft picture is a stand-in: the full
one is fetched as the visitor nears the door (the kit's `sharpen: "near"`; the
owner went back to clear doors on 2026-12-16, after "always soft" since
2026-12-04).
`trials/cyberspace-arriving.mjs` tries it at a desk,
on an upright phone, in the made-up headset and with motion turned down, walks
the whole hall checking what was fetched, and films it:

```bash
npm run build && npm run trial -- trials/cyberspace-arriving.mjs
```

**Every door alike** (the owner, 2026-12-08: "i do want to make sure all doors
are consistent"; NSWP `docs/plans/door-title-and-world-details.md` §1). Every
door in Cyberspace and the room draws its picture through the same water and
blur, whichever picture it has. A full picture, near or where a world gives no
soft one (A-Frame's "Hello, World!" and the Immersive Web VR sample did), is
drawn as small as a soft picture (256 × 128) into the window's soft layer, under
the kit's deeper water, and its full layer let go. That is a drawing of the
signed picture, made in memory as it is shown: nothing is stored, and nothing
is named as the world's. A door with no picture stays water over its colour.
The look is one setting, `DOOR_LOOK` in `src/walk/door-look.ts` ("water"; "plain"
draws each as the kit does), until the kit has its own.

**Clear doors again** (the owner, 2026-12-16: "Can we go back to our original
doors 360 images? I decided that i no longer like that shader over the door
images ... accept the cyberspace door. That one is perfect."; NSWP
`docs/backlog/doors-clear-again.md`). `DOOR_LOOK` is "plain". The room's doors
are glass windows (`surface: "glass"`), each full picture drawn as it is, never
drawn small. Cyberspace's halls bring each door's full picture near
(`sharpen: "near"`), so a soft picture is only a stand-in until the full one
comes. The halls' surface is the kit's, and turns glass with its next release.
The Cyberspace door is the kit's own, and unchanged.

```bash
npm run build && npm run trial -- trials/every-door-alike.mjs
```

### Saved Doors

The Saved Doors hall holds what the visitor saved, their saved places in their
wall's order, then the lists they follow themselves, and nothing else (the owner,
2026-12-07: "These should be empty until the user actualy saves some doors").
With nothing saved it is empty, for a guest and for someone signed in alike, and
its board and end arch say how to fill it. The starter set is the Feed's.

### Typing in the search box

The box takes its keys in an unseen field of the page, of a real size: at 1 px
across, a phone's keyboard put each letter before the last ("grove" came out
"evorg"; the owner, 2026-12-07). `trials/cyberspace-typing.mjs` types "grove"
on an upright phone and at a desk, by key presses and as a phone's keyboard
commits each letter, and reads it back from the field and the box.
At a desk it presses the box as a visitor in Intense does (the kit's desk default since 0.170.1): a click takes the
mouse, the dot in the middle is moved onto the box, and a click.

On a phone, from where Cyberspace is arrived at, the lectern is small on the
screen: its box sits a few pixels above # Tags, and a tap meant for the box
chose a hashtag. Further than 2.2 m from it (`TAP_NEAR_M`), a tap anywhere on
the lectern is for typing; walked up to, each button is its own again. The
same trial taps # Tags from the arrival and checks that it types.

### Arriving with something to search for

`/walk/cyberspace/#q=<text>` arrives in Cyberspace with the text in the box
and its search run, the search hall lined with what it found, as if typed
there (the owner, 2026-12-04 and 2026-12-07). BitBrowser's home page opens it,
and any page may link to it the same way. The fragment comes off the address
once read, so loading the page again or passing the address on searches
nothing. Anyone can write the link, so the text is only ever text for the box
(`src/shared/search-arrival.ts`): at most the box's 80 characters, control and
invisible formatting characters taken out, never read as an address, a door or
a command, never put into markup, and sent nowhere: Cyberspace's search only
looks through the worlds already here. `trials/search-on-arrival.mjs` arrives
with `#q=grove` at a desk, on a phone and in BitBrowser, changes it by the
keys, and loads the page again.

### Searching further back

Cyberspace's search runs on the device, over the newest 500 announcements its
relays gave (the pool). When the pool comes back full, there may be older
worlds it couldn't hold, so a search (something typed, or a hashtag) asks the
same relays the same broad question again, older than the oldest held: a page
of 500 at a time, three pages at most, stopping when a page comes back short
(`FURTHER_PAGES` in `src/shared/cyberspace.ts`). Each page is searched on the
device as it comes; what it finds stands in the search hall after the rest,
saying "Found further back", and the panel says how many. What is typed is
never sent: a relay learns only that a visitor wanted older announcements.
Nothing of it is kept after the visit. With fewer than 500 announcements (about
22 on 2026-12-04) it never asks. For tens of thousands, see
`docs/backlog/an-index-of-our-own.md`.

```bash
npm run build && npm run trial -- trials/cyberspace-further.mjs
```

## Words for a moment, one line with More

What BitPortal says in the strip (the room, Cyberspace, the shell's menu) is
one line. A line that runs past about one line, 90 characters
(`src/shared/one-line.ts`), goes as the kit's one line with **More** (kit
0.158.0, `controls.say(text, more)`): its first words, and the rest behind
More. On a phone that keeps Sign in and the menu's last rows in sight without a
scroll. In a headset the ray and trigger on More show the rest in place.

- **Lines written here** are split by hand where the first words say what
  happened, and what to do next where there is something to do. Examples:
  "You weren't signed in. Press Sign in to try again." with why behind More; "You are
  home" with what was left behind. The kit says them opened as "line. rest",
  so the line goes without its full stop, as the kit's own "You are in the
  room".
- **Lines from elsewhere** (a module's line, a note kept for the next page, the
  room's two-part lines such as Cyberspace's Strangers' worlds) are split at
  their first full stop or after their first part. They're kept whole where there's nothing
  to split at, or a part would pass the kit's limits (200 characters for the
  line, 300 behind More).

## Moving in the room

There are two ways to move, called the same thing at a desk and in a
headset: casual and intense, changed in the menu under Moving. A desk with a
mouse starts intense: the mouse looks, W A S D walk, Shift runs, F or a click
uses the button or person in the middle of the view, and Escape brings up the
menu. A door is walked into then, and the room's first line says so. A click opens
none but Cyberspace's in the room, from within ten feet (with nothing to use
in hand, a tap or a headset's trigger opens that one from anywhere). Where the
browser won't let the page hold the mouse, that page goes the casual way
(`src/walk/mouse-hold.ts`). Casual, at a desk, is: click where you
want to stand, drag to look round, or walk with W A S D. In a headset, casual is
stepping and intense is walking and turning smoothly. Each device
keeps its own choice.

Use the key left of 1 at a desk or hold two fingers still on a touch
screen to summon the menu. In a headset, turn your palm up and select
the Arch on your forearm. In [games with their own interface](docs/world-owned-interface.md),
the key and hold bring up the game's menu first. Select the Arch to switch
to BitPortal, then the game mark to return. A direct visit has the same
game UI and optional sign-in as a visit through a door.

You arrive in a world the way you left the last one: laid out for touch if
you were tapping, for a mouse and keys if you were at a desk, and offered the
way back into your headset if you left one. The Airlock passes that on, and
goes by how you pressed its own button when it can see that.

Every door this copy shows is on a list inside the room: "Every door, as a
list", in the menu under Travel. On a flat screen it opens the Doors tab of
the menu, with a row for every door, yours first. In a headset it hangs a
panel in front of you, which shows six doors at a time, with
Earlier and Later for the rest and Find to look for one by its name, its
address or what it is. Pressing a door on either is choosing that door, as
if it were on the wall, so nobody leaves the room to read a list. Neither
"Doors" nor "List" is on the row of controls: to have the Doors tab to
hand, keep it on your bar. A door's Save is a small tag on the door, shown
only while you stand at it, with a Save key in the row of controls for as
long as you do. The front page is still
there for what needs a page (signing in, settings, announcing a world), from
the menu under Travel.

What you set goes with you. Your volumes, the size of your text, whether
things move, how your hands are set in a headset and whether your screen was
filled are the same in the next world as in the last, and are still the same
when you come home. Nothing is set twice. A screen you had filled is filled
again at your first key or press, since a browser only does that on a press.

Moving the casual way, a ring on the floor follows your pointer and shows
where a press would take you; once you press, a dot marks where you are
going and a dotted line the way there. Only you see them. A door lights up,
and can be pressed, from within ten feet of it; from further off a press on
it walks you towards it, so a stray click across the room doesn't send you
anywhere. Moving the intense way, you walk into a door to go through it. The
doors along Cyberspace's halls are the same: from within ten feet, by a click,
a press held, a tap or a headset's trigger, and never by F. With something in
hand, a quick click (or the trigger of the hand that holds it) is the thing's,
never the door's: hold the press, or use the other hand, to go through.
`trials/hall-door-reach.mjs` presses one each way, from near and far, with the
dart blaster and without:

```bash
npm run build && npm run trial -- trials/hall-door-reach.mjs
```

`HALL_SITE=live` runs it against the live portal's own pages instead, read only
(the relays and BitLogin stay stand-ins: nothing is sent, no account is made).

On a phone, what is in hand has its own buttons by the thumb (Fire, Reload),
drawn by the kit in the room's page, and the bar is drawn over the room by the
page that keeps the screen, which tells the room how much of it the bar covers
(the kit's `covers`, kept as `--nswp-cover-bottom`). `trials/held-clear-of-bar.mjs`
checks, on a phone upright and on its side, in the room and in Cyberspace, that
the room is told the bar's real height and that no button is under the bar, and
takes a picture of each:

```bash
npm run build && npm run trial -- trials/held-clear-of-bar.mjs
```

The bar stays put while an arrival joins the room: Join/Leave is on it from
its first sight, faint while it says "Joining…" (the kit's, from 0.140.0), so
no key moves under a press. `trials/home-box-stays-put.mjs` checks, at a desk
and on a phone arriving in Cyberspace, that Home's box at first sight is its
box 3 s later and that every key keeps its place:

```bash
npm run build && npm run trial -- trials/home-box-stays-put.mjs
```

Moving the intense way, you are moving that way the moment you arrive
anywhere: the mouse looks at once, with nothing to click first. Walking into
a door goes straight through it; choosing a door from across the room brings
the crossing's chamber up round you first.

You can run and jump whichever way you move. At a desk, Shift runs and Space
jumps, and two clicks on the floor run there. On a touch screen, two taps
run, and Jump is with the controls at the bottom. In a headset, A or X
jumps, and pressing the moving stick in runs while you are walking smoothly. Fullscreen is in the menu under View. The choice is
kept in this browser and goes with the visitor into the worlds they visit.

## Sound

The room has sound: steps, presses, doors, people coming and going, a low
hum, and eight pieces of music that play in turn. All of it is recorded, was
chosen by ear, and is served from this site
([where each file came from](public/sounds/README.md)). None of those files
is fetched until the room is ready, so they never compete with what the room
needs first, as in the kit's worlds. The Sound part of the menu holds the
visitor's own volumes (effects, music, voices, all off) and their own music:
songs added from their device, kept in this browser, and heard by nobody
else. Each world has its own sounds and its own copy of that menu; a
visitor's songs don't follow them from site to site, because a browser keeps
each site's files apart.

The Sound part of the menu says which piece of the room's music is playing,
by name ("Playing here: room-e. Next of 8"). Pressing it goes on to the
next, and "Music: off" silences it.

### Wavlake

In the menu of the page that keeps the screen (`/shell/`), where the visitor's
own music plays so it doesn't stop at a door, a Wavlake tab searches
[Wavlake](https://wavlake.com)'s catalog for an artist, an album or a song,
and plays what it finds through the same player as their own songs, heard only
by them (the kit's `addWavlakeControls`, kit 0.149.0). The catalog is read
from Wavlake's relay (`wss://relay.wavlake.com`) at the first search, and
songs are played from its stream host, `https://stream.wavlake.com`: the one
address `/shell/`'s rules add to `media-src` (the owner's word, 2026-12-10),
and no other page's. A song Wavlake asks a cent a play for plays its preview
and says so; nothing here pays. `trials/shell-wavlake.mjs` tries it with real
presses, on stand-ins for Wavlake's relay and stream host.

### Music between visitors

A visitor playing their own music in the room can offer it to people near
them. Nobody hears it unless they turned on "Hear music others share". It is
full beside the person sharing, fades with distance to nothing at twelve
metres, and steps back while anyone is speaking. It goes from one browser to
another and through no server. The host can leave it out of this copy's room
with `sharedMusic: false` in `src/shared/instance.ts`.

## Sharing a screen in the room

Someone at a desk or laptop, joined in the room, can press "Share your
screen". Everyone in the room is told, and nobody is shown anything: each
person who wants to watch selects the sharer in People and presses "Watch".
It opens on a panel of their own, to move, size, pin or put away. The sharer
sees how many are watching, and stopping or leaving ends it for everyone.

## Blocking someone everywhere

Blocking someone in a world keeps the two of you apart in that world: you
don't see or hear each other, and everyone else still sees you both. Each
world is its own site, so that block stops at its door. To make it hold
everywhere, BitPortal keeps a list of its own.

When a visitor leaves a world where they blocked someone, the Airlock names
who and offers "Block this person everywhere you go". Ticked, they go on the
list, and the Airlock hands the list to every world the visitor arrives in,
which keeps them apart there too. The box starts unticked, because the link
that reports a block is something anyone could write. People blocked in
BitPortal's own room are on the list already.

Settings, on the front page, shows the list with Unblock beside each person,
and anyone reported on the way home who is still waiting for an answer. Two
things to know: each world arrived in learns the keys on the list, which is
the cost of a block that travels; and only people who go by a name can be on
it, since a guest is a new person every visit.

## Arriving in the room

Since kit 0.132.0 you arrive in a world's open room, seen, your microphone off,
with Leave where Join was (the owner's entry 7, "Take your picks"); BitPortal's
own room does the same. **Arrive unseen**, in the Room tab of the menu over every
world, is your own switch for the other way: on, you arrive out of the room and
nobody sees you until you press Join. It is kept in this browser (`nswp:unseen`)
and said in every world's first word, both ways, so a world under BitPortal takes
it from BitPortal; a link can only turn it on.

## Staying joined as you travel

Someone who is in a room, in BitPortal's own room or in a world, stays joined
when they go through a door: the world at the other end joins its open room
without asking again and tells them so
([NSWP-02](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/protocol/02-doors.md)).
The Airlock shows it, with a box to untick.

A microphone that was on goes along as it was (the owner, 2026-12-04: "if
the user turned microphone on, it should carry between worlds"). The Airlock's
"Keep my microphone on between worlds" is ticked unless the visitor once said
no, and that answer is remembered in the browser. It goes only on this site's
own record that the microphone was on: the page around every world saw the
room joined and the microphone on as the visitor left (`src/shared/room-record.ts`,
kept two minutes, for one arrival). Where the Airlock leaves the microphone
behind, the record goes too, so no world is told it is on. A link's "microphone on" alone is anyone's to
write, so it carries nothing; without the record (the page around worlds
switched off, or the microphone off) the next world offers the microphone in
one press. With the record, the page around worlds tells the next world in its
first word (kit 0.130.0), and a world that names this site as its client opens
the microphone unpressed; BitPortal's own room does the same. Someone else's
world isn't told it yet: its frame isn't handed the microphone until the
visitor's own switch hands it (docs/plans/full-screen-in-every-world.md, step
3). A private room doesn't travel.

Your look goes with you the same way: the page around worlds says it in every
world's first word, your kept look, or "plain" if you chose to go plain, so a
reload or a link inside a world keeps it. It is this site's own record, never a
world's word.

## Hashtags

A world's topics are its hashtags. Press one on a world's page, or in "Find a
world", to see every world here that carries it. "More #tag" and "Less #tag"
tell the ranking what the visitor likes: worlds with a liked hashtag move up
and say so, the first three liked hashtags get a shelf each, and a disliked
one moves its worlds down without hiding them. A world with both a liked and a
disliked hashtag sits between them, as one with neither does (since BitFeed
0.4.0; before, the dislike won). Settings lists them and can forget any. What
a visitor likes is kept in this browser (`bitportal:hashtags`) and sent
nowhere.

The ranking is BitFeed's own: its presets and general providers (BitFeed
0.4.0), in the lobby's shelves (`src/shared/shelves.ts`) and Cyberspace's Feed
(`src/shared/feed.ts`, with `@bitfeed/nostr` for the friends and ratings
sorts). BitPortal registers no ranking provider of its own. What is BitPortal's
is the shelves' titles and words, what each world carries (its place on the
lists, whether it runs on this device, how intense it is, its hashtags), and
the visitor's tastes, which go to BitFeed as a preference profile in the
ranking's context, never in a recipe: a recipe can be shared, and what someone
likes is theirs.

The shelves are composed off the page, in `/feed-worker.js`, by BitFeed's own
worker calls (BitFeed 0.10.0): the worker is `serveWorkerFeed` over the
lobby's feed (`shelfFeed`, the operators' lists and mutes enforced), and the
page's `createWorkerFeed` sends the worlds once, then only those added, changed
or gone, and composes each shelf by its request alone (`composeShelves`,
`src/shared/rank.ts`). The room's walls take only the "Good places to start"
shelf from it. Where there is no worker, or it fails or is slow, the lobby
shows its plain list, as before.

**The viewer** (BitViewer v1, BitFeed 0.8.0; `src/shared/viewer.ts`): one object
for who is looking, handed to BitFeed as `context.viewer` in the shelves and the
Feed, and to nothing else: never to a world, never off the device. It carries
their key (left out for a guest), their relays, who they follow, the hashtags of
their interests list (NIP-51 kind 10015, lowercased) and their mute list (NIP-51
kind 10000, one to one: `p` people, `t` hashtags, `e` events, `word` words; only
its public tags, since the private part is sealed to their key). A field left
out is unknown, and `[]` is known empty: the two lists are asked of their
relays once a page, and are known only once a relay answers. What they mute is
left out of every shelf and every sort of the Feed (BitFeed's `access.mutes`,
words matched in a world's name and summary), and a muted person's or
hashtag's world is never among strangers' worlds either.

## How a world gets a door

On the copy at bitblocks.network nobody has to ask: a world that announces
itself, and whose own site's manifest vouches for the key that announced it,
gets a door among new worlds, unless the operator's block lists name it or
it is for adults (see "What this copy shows" above). Being on the operator's
list puts it among the listed worlds, ahead of strangers'. Either way anyone can publish a list
([NSWP-08](https://github.com/PR0M3TH3AN/Nostr-Spatial-Web-Protocol--NSWP-/blob/main/protocol/08-lists.md)).

To be on BitPortal's own list, a publisher opens a request with the form at
`.github/ISSUE_TEMPLATE/list-a-world.yml`. To see what is waiting, with or
without a request:

```bash
node ../Nostr-Spatial-Web-Protocol--NSWP-/packages/cli/dist/nswp.mjs worlds --verify --not-on src/starter/starter-set.json
```

It prints every world announced on the relays that the list doesn't have,
newest first, and whether each one's site vouches for it.
Adding a world is the owner's decision each time, and means the steps under
"The starter set" above.

## Develop

Requires Node 22+.

```bash
npm install
```

```bash
npm test
```

```bash
npm run typecheck
```

```bash
npm run build
```

`dist/` is a complete static site; any static host can serve it. `BITPORTAL_MINIFY=0 npm run build` keeps
function names, for a profile; never deploy that build.

The trials under `trials/` are sealed: each launches its browser with `SEALED` from `trials/sealed.mjs`
(as NSWP's trials do), so no name resolves, Chrome asks nothing of anywhere in the background, and only what the
trial's own routes and stand-ins answer reaches the page. A page's routes alone don't cover Chrome's own lookups.
`npm test` fails on a launch that isn't sealed (`test/trials-sealed.test.ts`), and the owner's desktop test runner
refuses one. Only an explicit live mode (`SOAK_RELAYS=live`, `SOAK_SITE=live`, `HALL_SITE=live`) goes unsealed, and
only read only.
`trials/carry-real-signer.mjs` is live: it is sealed but for one host, login.bitportal.network, whose real
signer it uses, so it runs on the ThinkPad only, not on the desktop runner.

A trial in the made-up headset reaches the Menu as a visitor does: `trials/arm-menu.mjs` turns the left palm up
(the kit draws the Menu's arch only then, and closes the opened menu if that arm drops), finds the arch where the kit
says it is, and points the right hand at it and pulls the trigger. That is a press, never `setOpen(true)`.
`trials/computers-page.mjs` and `trials/your-look.mjs` use it.

A long stay in Cyberspace, measured before each release (what grows, what stops
the main thread, at a desk, a phone and a made-up headset; see its header):

```bash
npm run build && npm run trial -- trials/cyberspace-soak.mjs
```

And standing still, which is how the owner met the hitch on 2026-12-03 (`SOAK_STILL=1`): each minute it also counts the
page's sockets opened and closed, its REQs by kind, who opened each socket, and the memory of the page's renderer and
of the graphics process. Once against stand-in relays with nos.lol refusing, and once against the live portal, read
only, as a guest with no key:

```bash
npm run build && SOAK_STILL=1 SOAK_MINUTES=10 SOAK_DEVICES=desk SOAK_REFUSE=wss://nos.lol npm run trial -- trials/cyberspace-soak.mjs
```

```bash
SOAK_STILL=1 SOAK_MINUTES=10 SOAK_DEVICES=desk SOAK_SITE=live SOAK_RELAYS=live SOAK_REFUSE=wss://nos.lol npm run trial -- trials/cyberspace-soak.mjs
```

Testing without a headset: `/walk/?xr=emulate` loads an in-page emulator that
pretends to be a Meta Quest 3, and `?mic=tone` sends a test tone instead of
asking for the microphone. `/publish/?signer=test` signs with a throwaway key
and never publishes, to try the form without an account.

Trying it beside the worlds on your own machine: build it, then run
`node scripts/serve-local.mjs --lan --https` in the NSWP repository next to
this one. Each site is served at one `https` address on the machine's
network address, never `localhost` or plain `http`: BitPortal on port 4300
and the reference worlds beside it. Each device shows a warning about the
certificate the first time, since it is made on your machine. The
links between them lead to those copies: a door here goes through this
Airlock to the local world, and the way home comes back here. The Airlock
still checks the real site, and says on its card when it is sending you to a
copy. Once deployed, every link is the real address, with nothing to switch.

### Vendored dependencies

BitPortal vendors what it depends on and records the exact source commit and
file hashes in `vendor/integrity.json` (BitBlocks convention D7):

| Package | From | Where |
|---|---|---|
| `@nswp/core` | the NSWP repo | `vendor/nswp/` |
| BitFeed standalone (0.12.0, engine 0.4.2): `bitfeed.js`, `bitfeed-access.js`, `bitfeed-nostr.js` (`@bitfeed/nostr`) and their type declarations, which `tsconfig.json` reads | the BitFeed repo's `release/bitfeed-v<version>/` folder, by `BITFEED_VERSION` | `vendor/bitfeed/` |
| `nswp-sdk/three` (avatars, voice, rooms, the headset console), `nswp-sdk/home` (the room's furniture), `nswp-sdk/ui` (the HUD) and `nswp-sdk/terminal` (the terminal panel, fetched only when one is opened) | the NSWP repo | `vendor/nswp/` |
| The Docent (`docent.glb`, and the faces its eye shows), everyone's body where they wear no model of their own (kit 0.116.0), served at `/docent/kit/` where the kit looks for it, as the kit's sounds are at `/sounds/kit/` and its hands at `/hands/kit/`. Without it everyone in the room is a plain stand-in | the NSWP repo (`packages/sdk/assets/docent`) | `vendor/nswp/docent/` |
| BitLogin's build (BitPortal loads its client, `bitlogin-client.js`) | the bitlogin repo's `release/` folder | `public/vendor/bitlogin/` |
| Ubuntu Sans fonts, whole, and each cut to the Latin letters nearly every page needs (`scripts/cut-letters.py`, which needs Python with fontTools and brotli). The whole files are asked for only where a Greek or rarer Latin letter stands | the bitblocks repo | `public/fonts/` |

```bash
npm run vendor:check   # vendored files still match integrity.json
```

```bash
npm run vendor         # re-vendor from clean sibling checkouts
```

```bash
npm run vendor -- --only nswp   # one of them (nswp, bitfeed, bitlogin, fonts), leaving the others as recorded
```

BitLogin is different from the others in one way: it is served as its own
static files under `/vendor/bitlogin/`, never bundled. Pages load only
`/vendor/bitlogin/bitlogin-client.js`, which embeds BitLogin's signer from
bitlogin.network in an unseen frame: no page loads the widget or shows a
sign-in form. That file, and what it imports from the same folder, runs
same-origin with BitPortal, so
it is part of what BitPortal has to trust. The vendor script refuses a copy
that doesn't match BitLogin's own `integrity.json`, and then one that differs,
file by file, from what the sign-in address the instance names
(`signer` in `src/shared/instance.ts`) itself serves at `/vendor/bitlogin/`
(`BITLOGIN_LIVE` names another site): a release built on a damaged disk is
described faithfully by its own `integrity.json` (2026-12-04, one flipped bit),
so only the live site's files show it. The count compared is kept in
`vendor/integrity.json` (`live`). Before vendoring, run
`npm run release:artifacts` in the bitlogin checkout, or point
`BITLOGIN_CHECKOUT` at the checkout BitLogin released from.

BitFeed is taken by its release the same way: `BITFEED_VERSION=0.5.0 npm run
vendor -- --only bitfeed` takes that version's release folder, only when the
checkout is at the commit it was built from, and checks each file against the
release's own `integrity.json`.

### Deploy

BitPortal is deployed together with the worlds, from the NSWP repository
next to this one, so that every site carries the same kit. Deploying
BitPortal alone is not the way. The first command says what would be
deployed and changes nothing. The second deploys.

```bash
npm run release:all
```

```bash
npm run release:all -- --go
```

Vercel builds nothing: the site is built here and Vercel is sent only what
is published (the owner, 2026-12-15: "We should always build the sites
ourselves. And send vercel only the publish version."). `release:all`, and
`scripts/deploy.mjs` here, lay the built `dist/` out as Vercel's Build Output
in a folder of their own (`vercel build`, offline, with the settings of a
folder that is already the site), check that every header and redirect of
`vercel.json` is in its routes, and send that, and only that
(`vercel deploy --prebuilt`). That is the NSWP repo's `scripts/prebuilt.mjs`,
vendored with the kit (`vendor/nswp/prebuilt.mjs`), so the two deploy
BitPortal the same way, with one check. Neither reads keys.

Whether the headers served are the same, address by address (pages, the
room, the Airlock, the shell and its pictures, the item box, chunks, fonts,
previews, the redirects), read only:

```bash
node -e 'import("./vendor/nswp/prebuilt.mjs").then(({ prebuild }) => console.log(prebuild("dist", require("./vercel-project.json"))))'
node scripts/compare-headers.mjs --output <that folder>/.vercel/output https://portal.bitblocks.network
```

```bash
node scripts/compare-headers.mjs https://before-preview.vercel.app https://after-preview.vercel.app
```

The first lays the build out (offline; nothing is deployed) and checks its
routes against a deployment. The second compares
two deployments, every header except those that differ on each request.

## Not built yet

Profile pages,
messages and notifications, shelves from the people you follow
(it waits for names and profiles), making a list from inside BitPortal, search
beyond what the page already holds, hashtags in the room (they are in the
lobby), trust labels (BitGate) and paid entry
(BitUnlock). Rooms are a first cut:
no moderation. See the
NSWP spec's roadmap (§20).

## License

MIT. Vendored packages and the fonts keep their own licences:
[`THIRD-PARTY-NOTICES.md`](THIRD-PARTY-NOTICES.md) lists them.
