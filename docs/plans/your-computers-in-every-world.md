# Your computers, in every world: BitPortal's part

- **Asked:** 2026-12-09, by the owner: "And what ever happened to the "Your Computers" tab where i could see and use my
  terminal from inside bitportal worlds?", and "keep friction to a bear minimum." The brief: NSWP
  `docs/backlog/your-computers-in-every-world.md` (NSWP 1434). BitBrowser's half: its `docs/your-computers.md` (PR 45).
- **Who:** BitPortal's VR session.

## The shape: one piece of code, two homes

The list, adding a computer and the terminal are the room's own (`src/walk/computers.ts`), with no copy anywhere.

- **`/computers/`, a page of its own** (`src/computers/main.ts`): a tab "Your computers", a terminal on each computer in
  a panel, at a desk and in a headset. BitBrowser opens it in a tab of its own over the world, which no world can
  reach. A small 3D view of its own holds the panel, since the kit's terminal is a 3D panel. At a desk a press is a
  ray from the mouse; in a headset, from a hand, with the console's own Menu button to open the menu.
- **The shell's menu over every world** (next): the same rows in a tab "Your computers". Its terminal is opened in a
  frame of the shell's own beside the world's, as BitLogin's panel is, so it stays open through a door and the world
  can't reach it.
- **The room** keeps them under Panels (it has many tabs).

## Decided (the orchestrator, on the owner's standing rule of least friction, 2026-12-09)

- **Computers sync** with the visitor's other settings, sealed to their own key. Each terminal still needs the
  computer's own yes and a grant from their signer. The worlds they are building stay on each device. (Built: the
  note's `computers` section, `src/shared/sync.ts`. Only the computers that answer the note's key go in it, and only
  those are replaced by what arrives, so a browser shared with another account keeps that account's.)
- **Adding one in VR:** the Bridge's link, opened in the headset, shows the key whole in groups on a card, read and
  confirmed there. With sync, the usual way is to add it at a desk. A way with no link at all (a pairing request from
  the Bridge on relays) is a later NSWP item. (Built: in a headset the menu comes up and, under Your computers (the
  room: Panels), says what it is, the key in groups of four (`pairLines`), the warning, and "Add this computer" and
  "Not now". Hidden on a flat screen, where the sheet asks as before. Nothing is added but by a press. `/computers/`
  also hears a link opened while it is up.)

## What the shell can't do

1. **A terminal in a headset over another world in any browser but BitBrowser.** There the world in the frame owns the
   headset session, and the shell's page can't draw into it. A world never draws the terminal: it would see it. In
   a headset in a world, then, it is BitBrowser (through `/computers/`) and the room.
2. **A world on an older kit that draws its own menu:** the shell draws no menu there, so no tab there (as with music).
3. **A full menu:** a place shows at most twelve tabs. The shell's own are fewer.

## Steps

1. `/computers/` (built): `trials/computers-page.mjs` opens a terminal from its menu at a desk and in the made-up headset.
2. Computers sync, sealed (built): `test/sync.test.ts`, "their computers, kept with their profile".
3. The pairing card in VR (built): `trials/computers-page.mjs` opens a computer's link in the made-up headset and adds it there.
4. The shell's tab, and its terminal frame through doors.
