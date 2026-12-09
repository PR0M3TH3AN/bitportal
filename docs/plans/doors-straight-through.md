# Doors straight through: BitPortal's part

- **Asked:** 2026-12-09, by the owner: "treating every world like its all a part of the same place. Not different
  domains." The brief: NSWP `docs/backlog/doors-straight-through.md`. The rule every Airlock keeps is the kit's
  (`@nswp/core` `doors.ts`: `atTheDoor`, `doorsSetting`, `DOORS_NOTE`, `ASK_AT_EACH_DOOR`).
- **Who:** BitPortal's VR session.

## 1. `/go/` in a browser that takes doors itself (built)

BitBrowser talks to no relays, so a door known only by its Nostr address (the Grove door in its Starter Home) comes to
`/go/` to be found, and used to meet a second Airlock there after BitBrowser's own.

Now, where the browser offers `navigate` by name (`nswp.can("navigate")`) and the visitor came from a headset
(`xr=1`), `/go/` finds the world, saying "Finding <title>…", and if the door is clean (`doorIsClean`,
`src/shared/airlock-core.ts`) takes the session the browser grants it and hands the world's own address to
`nswp.navigate`, with what the card would send with nothing changed on it (staying in the room, the microphone as they
keep it, their blocks, settings and way of moving). No chamber of its own. The browser applies the visitor's own "Ask
at each door" there. `src/go/through.ts`.

- **Clean:** not a dead end, the site has adopted the protocol and proves its publisher, the publisher is the one met
  before if any, nothing warned of, and the visitor hasn't ticked "Always ask" for that world.
- **Anything else** (a warning, no session granted within 1.5 s, "Stop here" pressed): the chamber, as before.
- **The browser says no** (its `navigate` settles false): back to the page they came from.
- **No flag in the address.** Anyone can write a link to `/go/`, so the choice lives in the browser, which applies it
  at `navigate`.
- **Only with a session held,** because BitBrowser takes `navigate` with no press only inside one. From a desk, `/go/`
  shows its card as before.

`trials/go-straight-through.mjs` covers it with a made-up BitBrowser and headset; `test/through.test.ts` the rule and
the order.

## 2. The room, and the one setting (next)

The room's and `/go/`'s own doors on the kit's rule: a clean door straight through, the card once with `DOORS_NOTE`,
"Ask at each door" as the one setting (the lobby's and the room's Travel row), carried and synced as `doors` and
`doorsNoted`.
