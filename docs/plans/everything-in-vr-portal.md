# Everything in VR: BitPortal's part

- **Asked:** the owner, 2026-11-25, "every tab and function that flat screen can do, VR can do too" (NSWP
  docs/backlog/everything-in-vr.md); and "VR is the point". Put to this session by the orchestrator, 2026-12-09.
- **Who:** BitPortal's VR session. What waits on sign-in drawn in VR (VS2) or on BitLogin's own pages is theirs, and
  left out here: signing in, the account and profile at BitLogin, the wallet and Files, and going by name where the
  pass is signed on BitPortal.

## Why these are out of reach

They are on the lobby's page (`/doors/`), and on `/publish/` and `/start/`. The room's row to the lobby's page is hidden
in a headset ("It can't be seen from a headset", `src/walk/main.ts`). So none of these can be changed in VR without
leaving it.

## The list, most needed first

1. **Doors:** "Ask at each door" (the Airlock setting, in the kit's words since kit 0.148.0; it was "Go straight through
   doors to places I've been before"). It decides whether every
   crossing stops at the card. **Built:** a row in the room's Travel tab, in every form (below).
2. **Lists:** which lists fill the doors, worlds nobody has listed, stop following a list, follow one by its address
   (typed, with the kit's keyboard).
3. **People you've blocked everywhere:** see them, and unblock. Blocking is already in VR, on the chamber's card.
4. **Your home world:** "Start here" on a world, and "Start in BitPortal's room again".
5. **Find a world by its address** (typed). Finding by walking is already in VR, in Cyberspace.
6. **Your settings on your other devices:** keeping a copy on your relays, on or off.
7. **The rare ones:** relays, your room's address, your hashtags, ranking.
8. **For makers, with much typing:** announcing a world (`/publish/`), making a list.

## Already in VR

Every door as a list, with the kit's details and Travel here (doors-03); Rate; your look; the kit's own settings
(filling the screen, pictures, chat, how fast the view turns); Go as and Be someone else; every door through the
chamber's card, a world's own doors included; the way home.

## 1. The Doors setting, in the room's menu

A row in the Travel tab with the lobby's words, on or off (the kit's `on`), shown at a desk, on a phone and in a
headset. It reads and keeps the same setting the lobby does (`loadSettings`, `saveSettings`), so a change here is a
change there, goes to the visitor's other devices with the rest, and is read afresh at every door, in the room's
chamber and on `/go/`. `trials/vr-doors-setting.mjs` presses it in the made-up headset and goes through a door to a
place they have been: with it off, the card.
