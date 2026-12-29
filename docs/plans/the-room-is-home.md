# The Room is home

A plan before anything is built, as the owner asked (2026-12-03): "We dont need "Home" and "Room". We should rethink
how the users personal space is done. For now lets remove the old portal world with the doors in a half circle. Make the
"Room" the new home. And have frames for door shortcuts with cyberspace as the only one populated. The others can be
blank and ready to save when the user wants." NSWP `docs/backlog/the-room-is-home.md` has the brief, and
`docs/backlog/cyberspace-is-the-main-world.md` the Travel tab's first row (Cyberspace, then Home).

This is the "for now". The personal space as a whole is his to rethink later.

## What there is today (main 6c29e07, after BitPortal 376)

- **`/walk/` is "Your room"** (`src/walk/main.ts`; its title card says so). It is one scene holding three things:
  - **Two walls of doors facing each other, the half circle** (`walls.yours` and `walls.suggested`, `WALL_DOORS` 12 a
    wall, `src/shared/saved.ts`):
    - *Your wall* gives each saved door a slot of its own (`saved.ts`, kept on the device and, signed in, with the
      profile). Empty slots say "A place you save will appear here". "Removed …" puts one back.
    - *The suggested wall* holds the listed worlds (the starter set's 14, ranked) and strangers' worlds already known to
      vouch, best in the middle.
  - **The visitor's room layout:** floor and built-in furniture (`createHome`, spec §4.5).
  - **Cyberspace's doorway** (`cyberspace-doorway`), at one side.
- **Home and Room in the menus:**
  - The shell's Travel tab: "Go to Cyberspace" first, then **Home**, which sends the frame to `/walk/` (hidden in the
    room itself, `atRoom`).
  - In the room: "Go to Cyberspace" first. **Home** shows only for someone whose home is a world of their own, and
    takes them there by the Airlock's way home.
  - In Cyberspace: "Home: your room", or, for someone with a home world, "Go home, to …" plus "Back to your room, from
    Cyberspace" (`cyberspace-back`, short "Room"). That last is **the one place a menu has both a Home and a Room row.**
  - A world's own menu under the shell leaves out its own Home (the shell's is the one).
- **A home world of the visitor's own** (Settings, "Your home"; `homeOf`, the Airlock's `goHome`): Home in the shell's
  menu, and the way home from any world, goes there. The room is still reached from Cyberspace's "Back to your room".

## The plan, from the visitor's side

1. **`/walk/` stays the Room, at the same address.** No link, bookmark or refresh breaks, since every way to the room
   already goes there. Its title card says "Your room", as today.
2. **The half circle goes.** The suggested wall and everything on it is taken out of the room. Where each door is found
   instead (nothing becomes unreachable):
   - the starter set's 14, and every listed world: **Cyberspace's Feed**, and "Every door, as a list" (the menu's Doors
     tab, and the row in Travel), as today;
   - strangers' worlds known to vouch: **Cyberspace's Feed and search**, as today;
   - the Agent Playground: on the starter set, so the Feed and the list.
3. **Frames for door shortcuts, on one wall where Your wall stands now.**
   - **How many:** six frames in a row at the walking side. That's room enough to save a few and to see them all from
     the middle of the room, on a phone too. Your wall holds twelve today; six is my recommendation for a room that
     is a room and not a hall, his to change.
   - **The first frame is Cyberspace,** always filled. It *is* the doorway: Cyberspace's doorway moves into it, so
     there's one way in, not two. It can't be emptied or replaced, "for now". Since 2026-12-15 it is the kit's door to
     the main place (`createPortalGate` with `main`, NSWP docs/backlog/the-cyberspace-door.md), the same door any world
     that links to Cyberspace shows; it was a neon outline of BitPortal's own.
   - **The other five are blank frames**, each saying "Save a door and it goes here". The visitor's saved doors fill
     them in their wall order: a saved door *is* a shortcut, kept where saved doors are kept today (their device and,
     signed in, their profile), so nothing new is stored and nothing they saved is lost.
     Since 2026-12-25, for whoever isn't signed in, the first blank frame says "Doors on another device? Sign in
     to see them here." and has the sign-in: somebody who saved doors on a computer and opens the room on a headset
     otherwise finds frames that read as if theirs were lost. With one blank frame left, it is the saving one.
     Since 2026-12-28 a blank frame's first words are large and few, read from where people arrive, and the rest of the
     sentence grows in as one comes near (from seven metres off to four).
   - **Filling a frame:** Save, wherever a door is (a Cyberspace hall door's tag, the Doors tab, a world's card). The
     door takes the first blank frame, as it takes the first free slot today.
   - **Emptying a frame:** the door's own "Remove" tag in the room, as today. "Removed …, put it back" stays for a
     moment.
   - **More saved doors than frames:** the rest are in Cyberspace's Saved Doors hall and the Doors tab, as now. The
     frames show the first five; a sixth saved door doesn't push one out.
4. **Home is the Room, for everyone, in every menu: one row.** The shell's Travel tab reads "Go to Cyberspace" then
   "Home". Home takes them to the Room from anywhere, the shell's own and the room's alike. The Room row
   (`cyberspace-back`) goes, so no menu has both.
5. **A home world of the visitor's own:** their choice isn't deleted.
   - **Recommended:** it becomes their **second frame**, filled with their home world, which they can empty like any
     other. Home then always means the Room (one meaning), and their home world is one press away in it.
   - The way home *from a world* (the kit's "Home", through the Airlock) lands in the Room, not in their world. That
     changes what a visitor with a home world gets today, so it is said here plainly, and it's the owner's to choose.
   - **The other way:** Home stays their home world, and the Room is reached by Cyberspace's own way back. That keeps
     two meanings of Home, which is what he said not to have.
6. **What the room keeps:** the floor, the room layout and its furniture, the Docent and other people in the room, the
   room's chat, the lectern-free middle, the held thing, the bag. Nothing of a visitor's is deleted: their saved doors,
   bag, look and room layout.

## Names, for the orchestrator (rule 11)

- "frames" in the code: `shortcuts`, one wall `walls.shortcuts`, each a `ShortcutFrame` (`filled` or `blank`).
- In words to the visitor: "Your doors" over the wall, as now; "Save a door and it goes here" in a blank frame.

## Cost and what changes for whom

- **A visitor who used the suggested wall to browse** now browses in Cyberspace's Feed, one press away (the first
  frame).
- **A visitor with a home world** (if 5's recommendation stands): Home and the way home lead to the Room, and their
  world is the second frame.
- **The room gets lighter:** 12 to 24 fewer doors standing, so fewer pictures to load and less to draw on a phone.
- **Trials that walk the room's doors change** (by name: `hall-door-reach`, `vr-way`, `shell-keep-open`,
  `blocked-world`'s wall checks, `cyberspace-strangers`'s room wall, `docent`). Each is rewritten to the frames or to
  Cyberspace's halls in the same PR.

## Steps

1. **This plan** (docs, merged by BitPortal).
2. **One PR:**
   - the suggested wall out;
   - Your wall becomes the shortcut frames, with Cyberspace's doorway as the first;
   - Home one row in every menu;
   - a home world as the second frame, or as he chooses;
   - the trials rewritten, before-and-after pictures from a desk, a phone and a headset's eye height.

   The kit isn't needed: Home in a world's own menu already leaves the client's Home to the client.

## Questions for the owner (through the orchestrator)

1. Six frames, Cyberspace first and fixed: right, or another number?
2. A visitor's own home world: kept as their second frame, with Home always the Room (recommended), or Home stays their
   world?
