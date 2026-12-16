# Arriving faster: what the profile of Cyberspace's arrival asked of BitPortal

The performance session profiled an arrival at `/walk/cyberspace/` on the live portal (9676dbf, kit 0.160.2, a made-up
Quest 3, the CPU throttled to a quarter) on 2026-12-15, and named BitPortal's own slow lines. This is what was done
with each, and why.

## Done

- **The first frame's programs, made before it.** The first frame drawn made every program it needed, 260–420 ms in
  one task at a quarter of a laptop's speed. Just before the room's draw loop starts (src/walk/main.ts, its canvas
  still hidden), the kit's `warmPrograms(renderer, scene, camera)` makes them first: with three's `compileAsync`,
  off the page's own thread where the browser can, at most 3 s, never throwing. It comes with the kit's next release;
  until that is vendored it isn't there, and BitPortal asks for it by feature (a namespace import), so the first frame
  makes them as before.
- **The shell's menu view, made again only when the world says something new.** The page that keeps the screen wraps
  the world's menu view (our own labels over a page of this site's, BitLogin's question first where it is trusted) at
  every redraw, four or five times in the first seconds. It is now made once per view the world sends, and again only
  when that view, the page's origin or the world it announced changes (`sameAsLast`, src/shell/menu.ts). What it does
  is unchanged; `test/shell-menu.test.ts` still pins that our labels go only over this site's exact origin.
- **The bag, looked at once a frame.** The bag's tab is worked out again each time the world speaks; now at most once
  a frame, and within 100 ms where the page draws no frames.

## Left as it is

- **The catalog's first build** (`buildCatalog`, about 80 ms at a quarter speed). It is the signature check of every
  event in the bundled starter set, done once: the kit keeps the answer on each event, so a second build takes under
  1 ms (37 ms, then 0.7 ms, at full speed in Node). The Room needs it to draw the visitor's saved doors in their frames,
  and a check of what is signed isn't one to put off.
- **`onChange` and the menu keeper's `only` in the first second.** The kit's room controls refreshed as the room's
  presence came up, and the menu keeper mounting the room's own menu where no page above has one: both are the kit's,
  and both are asked for by what arriving is.
