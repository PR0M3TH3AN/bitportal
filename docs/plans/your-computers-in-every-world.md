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
- **The shell's menu over every world** (built, `src/shell/computers-window.ts`): a tab "Your computers" with a row
  for each of the signed-in visitor's computers. A press opens `/computers/` (with `#open=<key>`, so the terminal on
  that computer opens at once) in a window of the shell's own, a frame beside the world's on the right, under the
  menu. So no world can reach it, and it stays as it is when a door changes the world. Its bar has "Put away" (hidden,
  its terminals kept open; "Show your computers" brings it back) and "Close". In a headset the rows give way to a line
  saying where the computers are there. `/computers/` may now be framed by this site itself, and by nobody else
  (`scripts/build.mjs`, `cspComputers`); nothing else about its rules changed.
- **The room** keeps them under Panels (it has many tabs).

## Decided (the orchestrator, on the owner's standing rule of least friction, 2026-12-09)

- **Computers sync** with the visitor's other settings, sealed to their own key. Each terminal still needs the
  computer's own yes and a grant from their signer. The worlds they are building stay on each device. (Next.)
- **Adding one in VR:** the Bridge's link, opened in the headset, shows the key whole in groups on a card, read and
  confirmed there. With sync, the usual way is to add it at a desk. A way with no link at all (a pairing request from
  the Bridge on relays) is a later NSWP item.

## What the shell can't do

1. **A terminal in a headset over another world in any browser but BitBrowser.** There the world in the frame owns the
   headset session, and the shell's page can't draw into it. A world never draws the terminal: it would see it. In
   a headset in a world, then, it is BitBrowser (through `/computers/`) and the room.
2. **A world on an older kit that draws its own menu:** the shell draws no menu there, so no tab there (as with music).
3. **A full menu:** a place shows at most twelve tabs. The shell's own are fewer.

## Steps

1. `/computers/` (built): `trials/computers-page.mjs` opens a terminal from its menu at a desk and in the made-up headset.
2. Computers sync, sealed.
3. The pairing card in VR.
4. The shell's tab, and its terminal frame through doors (built): `trials/shell-computers.mjs` opens a terminal from the shell's menu over the room, goes through a door, and finds it still open.
