# Signing in without reading the room again

Held, 2026-12-11 (the orchestrator). Built 2026-12-14 (the orchestrator: "start now"), once BitLogin's client said
`remembered` (BitLogin PR 185), on kit 0.154.0's `rejoinAsSignedIn()`. As built (src/walk/main.ts, `signedInHere` and
`takeWho`):

- **When:** a sign-in by window, panel, phone or Secure that makes someone of nobody or a guest, kept or not
  (the orchestrator, 2026-12-14: a reload takes a headset visitor out of VR and the room, against the owner's "stay
  in the 3D world"), wherever BitLogin's client says `remembered`. Read again, as before: a client that says nothing
  of it (one too old to), signing out, and changing account.
- **Where the rejoin fails:** "You're signed in as X. The people here still see your guest name until you leave and
  join the room again."
- **Turns (488):** each sign-in, change of account and sign-out takes a turn. An answer to an earlier one, arriving
  after a later one began, is let go. Who is signed in is asked of BitLogin's client again (`signedInNow`) before it
  is taken, and the room is read again if it's someone else by then.
- **The ten parts:**
  1. who: the guest is let go;
  2. one pass timer (`keepPass`), the guest's stopped;
  3. the home frame laid out again only where it changed, and held while in a hall or at a door's card
     (`doorsWhenFree`, each second);
  4. one `runSync()`;
  5. `homeNotes.setWho`;
  6. follows `load(true)`; messages, never loaded for nobody or a guest, are loaded by the kit's Messages tab as it
     is drawn again for them;
  7. `refreshRatings()`;
  8. the bag `load(true)`;
  9. You, the menu and the room's rows drawn again;
  10. the room joined again with the kit's `rejoinAsSignedIn()`, which keeps the microphone and says who the room
      sees. A plain sentence is said where they weren't in a room.

Trial: trials/sign-in-in-place.mjs, in a made-up headset with BitLogin's client stood in so it can say `remembered`.
It covers a this-visit sign-in taken in place (no reload, a pass signed, the room rejoined under a new session naming
them), a late answer to an earlier sign-in let go, a kept sign-in taken in place too, and a sign-in saying nothing of
`remembered` read again. Run with the
turn guard switched off, the let-go case fails, as it should.

The plan as held follows.

## Why it came up

On the owner's Quest (BitBrowser, kit 0.153.0), "Create an account using Phone" finished, BitLogin's panel closed,
and the room read itself again (`readAgain`: `location.reload()`, src/walk/main.ts) 40 ms later. It came back with
nobody. Two causes:

- **The real one, being fixed by BitLogin:** its create-by-phone carried no set for BitPortal, so the state was
  `needsMore`, and BitPortal sees nobody until one more press allows the rest. BitPortal now keeps that press in
  sight (the Allow row, first in You, said again as the menu opens).
- **A second one:** BitLogin's frame in BitBrowser has no storage, so a grant there is for this visit only
  (`remembered: false` in its signer's state). Reading the room again throws it away at once. Leaving the room and
  coming back throws it away anyway, so only storage for the frame (BitBrowser's) makes it last.

## What reading again protects

The room is set up once, at load, for whoever `readSignedIn()` says. Reading again sets all of it up afresh:

1. `signedInKey`, `signedInAs` and the guest key (`guestKey`);
2. the room pass the people with them see them by (`nameMe` / `nameGuest`), signed again every three hours by a timer;
3. their home world's frame (`homeOf`, `buildDoors`);
4. their profile's settings, synced (`startSync`, once a page);
5. notes (`homeNotes.setWho`);
6. follows and messages (`homeFollows`, `homeMessages`: read `me()` live, but hold what they loaded);
7. ratings (`refreshRatings`, counted from their follows);
8. the bag, theirs or the guest's (`homeBag`; a guest's first bag, `startBag`);
9. the You card and rows;
10. the room they are in: a pass is asked for at each join, so the people there see the old one until they rejoin.

## What it would take

- **In place, for a sign-in that makes someone of nobody or a guest** (window, panel, phone, Secure): run the load
  path's signed-in steps again instead of reading again. One timer for the pass, stopped when who they are changes;
  the guest let go; bag and follows loaded afresh (`load(true)`); ratings and home frame again; the room joined again
  under the new pass (the kit's `join` leaves first and asks for the identity afresh; whether the microphone stays on
  is to be checked).
- **Reading again stays for signing out and changing account**, where the old account's state would have to be
  unwound.
- **Only where BitLogin says the sign-in isn't kept** (`remembered: false`), at first: BitLogin's client 166 doesn't
  pass `remembered` on in its state (its `take()` leaves it out); the orchestrator has asked BitLogin to.

A first cut of this (in place only where `remembered === false`, with a trial case that wraps BitLogin's client to
pass `remembered` on) was written and set aside on 2026-12-11. The risk is the ten parts above; it is worth it only if
BitBrowser's reload (it carries VR through it, in 666 ms) or frame storage proves short.
