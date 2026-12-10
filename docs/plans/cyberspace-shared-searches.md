# Cyberspace: see each other's searches, and follow each other through new doors

- **Asked:** 2026-12-09, by the owner: "i would like for the cyber space to see each others searches so we can follow
  each other into new doors. For the search hall." Brief: NSWP `docs/backlog/cyberspace-follow-each-others-searches.md`
  (NSWP 1443). Step 2 of `cyberspace-company.md` (people in Cyberspace).
- **It reverses** `cyberspace.md`'s "what is typed is never sent anywhere", and `cyberspace-company.md`'s "what anyone
  searched for is never sent", for the search hall, inside Cyberspace's room and nowhere else.

## The shape

1. **A search is a hall others in the room see.** When a visitor searches, the members of their Cyberspace room are
   told, over the room's own mesh (each to each, never a relay): the words, and the doors it found, in order (the
   announcements' ids, at most a page). Each of them sees a new arch off the crossing, the words over it and who made it
   ("jazz · Alice"). It lasts while its maker is in the room and for their next few searches (the last 3), and goes
   when they leave. Nothing of it is kept.
2. **Walking in shows the same doors, the same order.** The hall is drawn from the ids, from the visitor's own pool where
   it has them, otherwise fetched by id from the usual relays (public announcements, asked for by id: the words are
   never sent there). A door whose announcement can't be had, or that this visitor has blocked or that fails their own
   rules, is a blank place, so the order still matches the maker's.
3. **Following a companion takes you to their hall.** A member says which hall they stand in and how far along (as
   step 2 already says "in the search arm, this far along"). "Follow" on their card, or walking in after them, takes
   the follower to that hall: the same doors, so standing at a door now names it, as it is the same for both.
4. **Said plainly on the search box:** "People in this room see what you search." One switch beside it, "Search on my
   own", off by default (the shared hall is the point), kept per device. On: nothing of the search is said to anyone, as
   before. Arriving unseen (the kit's switch) means searching alone too.
5. **Feed:** a companion's Feed hall is built from public signals (follows, public saves, ratings). Following them into
   theirs shows it as they see it: they say "the Feed, sorted as mine" and the ids, as for a search. Built second.
6. **Saved doors:** never shown, unless that visitor turns on "Show my saved doors to people here" (off by default,
   per device). Built third.
7. **Every door still goes through the visitor's own Airlock** (`atTheDoor`, kit 0.148.0+): a door in someone else's
   hall is one someone else chose, so it gets the card (`ask: true`), as a link in chat does.

## It must not

- Say a search to anyone outside the room it was made in, put it on a relay, or keep it after the room ends.
- Let a member's words go unchecked: what arrives is cleaned like anything a stranger says (length, no markup, the
  room's blocks), ids checked as ids, a page at most.

## What the kit's room needs (asked of the builder)

A small piece of state each member says to the others in its room, over the mesh only: `presence.say(name, value)`
(a short JSON, a few KB at most, the latest kept per member per name) and `presence.heard(name, fn(pubkey, value))`,
dropped when the member leaves, never sent to a relay, cleared on `leave()`. A world names what it says (here
`cyberspace:hall`). Past 8 a lobby, whatever carries the crowd (the relay of our own) does not carry these: a hall is
seen by your lobby.

**The builder's answer (2026-12-09):** the shape suits the kit, and comes after the one HUD on every device. Names are
`<world>:<word>`, lowercase, 32 characters at most, never the kit's own (`juke:`, `room:`). A value is JSON of at most
4 KB written out; over that, `say` returns false and sends nothing. The kit only parses: cleaning is BitPortal's.
So a hall carries at most a page of ids that fits in 4 KB (64-hex ids: about 50), and BitPortal's stand-in keeps the
same limits.

## Steps

1. The kit's piece (the builder).
2. Search halls shared, with the box's words and switch, and following into a companion's hall (BitPortal).
3. The Feed followed. 4. Saved doors by choice.

Done looks like: two people in Cyberspace; one searches "jazz", the other sees "jazz · Alice" appear, walks in, sees the
same doors in the same order, and both go through the same door, each through their own Airlock.
