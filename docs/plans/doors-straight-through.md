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

## 2. The room, and the one setting (built, on kit 0.148.0)

The room's and `/go/`'s own doors on the kit's rule (`atTheDoor`, `src/shared/crossing.ts`):

- **A door that checks out goes straight through,** wherever it leads: a site that proves who it is with the
  publisher it had before, nothing warned about, nothing waiting for an answer, suited to the device, and no Stop
  pressed or "always stop here" ticked. Somewhere new, or a world not on this copy's list, goes through too: every
  world part of the same place. (Before, only a place they had been to, on this copy's list.)
- **The first such door shows the card once,** with the kit's `DOORS_NOTE` at its top (the chamber's card in a
  headset, `/go/`'s flat). Shown, it is kept as seen (`doorsNoted`), and not shown again.
- **Anything off shows the whole card,** whatever the setting, as it always did.
- **"Ask at each door"** (`ASK_AT_EACH_DOOR`, the kit's words) is the one setting: the lobby's box and the room's
  Travel row, kept in this site's settings as `doors` ("through" or "ask"). The old `airlock` is read as the same
  choice ("known" is "through"), and the next save writes `doors`. It syncs with the rest of the settings note, and
  goes to worlds with the visitor's other settings (`keptSettings`), where a world's word never turns their own "ask"
  off (`doorsSetting`). Their own tick for one world still counts down, where they ask at each door.
- `/go/`'s headset path in BitBrowser (1) goes straight through only where the rule says `through`: with the note
  still to see, or "Ask at each door" on, the chamber shows the card.

`trials/vr-doors-setting.mjs` presses the row in a headset, and finds the card with it on, the note once with it off,
and straight through after.

## 3. A link someone else chose (built, on kit 0.148.0)

A link someone wrote in the room's chat can be pressed (the kit's `controls.chat.onFollow`), at a desk and in a
headset. Someone else chose that door, so it goes through the visitor's own Airlock with `ask=1`, and the Airlock shows
the whole card whatever "Ask at each door" says (`atTheDoor(…, { ask })`): `/go/` flat, the chamber's card in a
headset, and `/go/`'s headset path in BitBrowser. Only an https address is followed. Anyone can add `ask=1` to a link;
it only ever makes the Airlock ask. A door given by its address alone, as a link is, has no announcement to prove its
publisher against, so today it shows the card anyway. `trials/chat-link.mjs` presses a link in the room's chat.
