# People in Cyberspace

A design first, as the owner asked (2026-12-04, "Take your picks", entry 8 of NSWP
`docs/plans/narrowed-for-privacy.md`): people see each other in Cyberspace. Every decision assumes big worlds full of
players, NPCs and agents. Nothing here is built yet. It folds into the plan for the Room as home, where people meet.

## What there is today

- **Walking into Cyberspace is arriving in its own room** (step 1, built 2026-12-04): the kit's room named `cyberspace`
  on this site. Someone in the room's company, or arriving seen (their "Arrive unseen" off), goes from the Room's room
  into Cyberspace's, and back again by Home. Until then, `presence.leave()` took them out of company on the way in.
  Cyberspace's room is joined open (the kit's `presence.join(name, { open: true })`): it isn't "Private room", offers
  no invite row, and someone in it goes through a door still in company, their microphone as it was
  (`trials/cyberspace-people.mjs`).
- **A room is the kit's peer-to-peer mesh** (`ROOM_LIMITS` in `@nswp/core`): up to 8 members a lobby, a world's default
  room filling lobby after lobby to 32 (256 people). Each member sends its place and voice to each other member
  directly; finding each other happens on relays (`roomTopic`, a hash of the world's address and the room's name).
- **Cyberspace's halls are each visitor's own.** The search arm holds what they searched for; the Feed is sorted by their
  own tastes; Saved Doors is their own wall. Two visitors standing in "the Feed" are looking at different doors.

## What a visitor should get

From their side: walk into Cyberspace with the people they were with, see who else is there, talk to whoever is near,
and follow a friend down a hall. Their own switch to arrive unseen stays theirs (entry 7's switch, the kit's).

## The design

1. **Cyberspace is a place with a room of its own.** On the way in, a visitor leaves the room's lobby and joins
   Cyberspace's: the room named `cyberspace` at BitPortal's own address, filling lobbies as the default room does. Those
   they were with see them go through the doorway ("left for Cyberspace", with a way to follow), not vanish. Coming back
   out, the same the other way. If they had joined the room, they join Cyberspace's; if they chose to arrive unseen,
   they don't. The microphone goes as it was (entry 9).
2. **The crossing is shared; a hall is shared by place, not by doors.** Everyone stands in the same crossing, and sees
   everyone there. In a hall, a person is drawn by which arm they are in and how far along it, in each viewer's own
   version of that hall: a friend 20 metres down the Feed is 20 metres down your Feed, between doors that may be
   different from theirs. What anyone searched for was never sent; only "in the search arm, this far along". (Changed by the owner,
   2026-12-09: in the search hall, a search is seen by the others in the room. `cyberspace-shared-searches.md`.)
   Standing at a door says which world they are looking at only where the door is the same for both (a listed world in
   the same place); otherwise it is shown as "at a door", never the door's name.
3. **How many are drawn.** The nearest are drawn in full, with their own models up to the kit's `LOOK_MODELS_AT_ONCE`,
   the rest as their simple look; past the mesh's 8 a lobby, a visitor sees their own lobby. That is the kit's room
   today, and it is not enough for a crowd: see 6.
4. **NPCs and agents** are members like people (the kit's agent plans): an agent that walks the Feed is drawn as anyone
   is, and says what it is on its card.
5. **Voice** is the room's: heard nearer louder, as in any world; nobody heard without the screen saying so.
6. **For crowds: a kit ask, not BitPortal's.** A mesh of 8 doesn't make "big worlds full of players". The kit needs a
   crowd mode for a room: places and looks of everyone in it carried by a relay or a forwarding server (an SFU) instead
   of each to each, the nearest few in full and voice only from the nearest, and lobbies merged into one place. That is
   every world's, so it is the builder's to design; Cyberspace then takes it unchanged. Until it lands, Cyberspace's
   company is as big as the kit's lobbies.

## What each crowd option costs to run

Estimates, for the builder's design and the owner's choice, not measured: a crowd of 100 people in one place for an
hour, each sending where they stand ten times a second, seeing the nearest 20 in full (ten times a second) and the
other 80 once a second, and hearing the nearest 8. Bandwidth prices differ a lot by host: about $0.01 a GB where
traffic is bought in bulk with a server, about $0.09 a GB as cloud egress. Prices are as of late 2026 and need checking
before anything is bought.

| | Places and looks by relay | Places, looks and voice by a forwarding server (SFU) |
|---|---|---|
| What carries a place | A signed, short-lived Nostr event (kinds 20000–29999), about 400 bytes with its signature | An unsigned binary message on a data channel, about 40 bytes |
| What each visitor sends | 10 × 400 B ≈ 4 KB/s | 10 × 40 B ≈ 0.4 KB/s, plus 4 KB/s of voice (32 kbit/s Opus) when speaking |
| What each visitor receives | 20 × 4 KB/s + 80 × 0.4 KB/s ≈ 112 KB/s (about 0.9 Mbit/s) | places ≈ 11 KB/s, voice from 8 ≈ 32 KB/s: about 43 KB/s (0.35 Mbit/s) |
| Voice | Not on the relay (it isn't made for it): stays on the kit's mesh among the nearest 8, free to run | On the server, nearest 8 forwarded |
| Out of the server, 100 people | ≈ 11 MB/s, about 40 GB an hour | ≈ 4.3 MB/s, about 15 GB an hour |
| Money, 100 people for an hour | $0.40 (bulk) to $3.60 (cloud egress), plus the relay's server | $0.15 (bulk) to $1.40 (cloud egress), plus the server |
| The server itself | Public relays rate-limit this kind of traffic, so in practice a relay of our own: one small server, about $5–20 a month, carries a few hundred people | One server, about $20–50 a month with bulk traffic, carries a few hundred people talking; more people, more servers |
| What else it means | Nothing new to run beyond a relay; every place is signed by its sender, so nobody can be moved by another | A new kind of server to run, keep up and secure; it sees who is in the crowd and hears their voice as it forwards it (encrypted end to end only with extra work: insertable streams) |

Said plainly: the relay is cheaper to start and needs nothing new, but costs about two and a half times the bandwidth
because every place is signed, and leaves voice at 8. The forwarding server is cheaper per person once crowds are
big and is the only one of the two that carries voice to a crowd, but it is a server to run, and it hears what it
forwards. Either is the kit's to build (6): this is what BitPortal would pay to host it for its own Cyberspace.

**The owner's answer (2026-12-04), to the orchestrator's recommendation, "A relay of our own first, about $5 to 20 a
month: everyone is seen, voice stays among the nearest 8, nothing hears anyone. A forwarding server only if voice to a
whole crowd is wanted": "Yes to all".** So past 8 a lobby, the crowd is carried by a relay of BitPortal's own, with
voice among the nearest 8. A forwarding server comes only if voice to a whole crowd is asked for. Nothing is bought
yet: prices are checked first, and the buying is his word. The first piece stays the kit's rooms, 8 a lobby, no
server.

## What others learn (said plainly, the owner's word already given)

That a visitor is in Cyberspace; where they stand (the crossing, or an arm and how far along); their look and name as
in any room; their voice where their microphone is on. Not what they searched for, and not which stranger's world they
are looking at.

## Steps

1. **BitPortal:** *(built 2026-12-04: Cyberspace's own room, `trials/cyberspace-people.mjs`; still to come, the
   doorway's "left for Cyberspace" and a way to follow, which needs a word the kit's room doesn't say yet)*
   Cyberspace's own room in place of `presence.leave()`, with the doorway's "left for Cyberspace" and a
   way to follow; the arrive-unseen switch from entry 7. A trial with two visitors and the made-up headset.
2. **BitPortal:** places in a hall sent as arm and distance, and drawn in each viewer's own hall.
   - **The word, written (2026-12-04, the orchestrator's go-ahead for the part that needs no room):**
     `src/shared/cyberspace-place.ts`, with its tests. It sends, joins and draws nothing.
     - A place is `{ where: "crossing" }` or `{ where: "arm", arm, along }`, along to half a metre.
     - `door` is said only for a listed world that isn't a stranger's, and never in the search arm. The reader drops a
       door said in the search arm whoever sent it, and says "at" that door only where its own hall has the same door
       there (`doorToSay`).
     - **Halls of different lengths, from the visitor's side:** a friend further down their hall than yours goes is
       drawn at the far end of yours, marked as further on (`beyond`), never out past it where nobody can walk.
       Walking on grows your hall a page at a time, and they come into place once it is long enough.
   - **Still to do,** after arriving in the room and the kit's piece: sending it through the room, and drawing people
     by it.
3. **The kit:** a crowd mode for rooms (the builder's design), then Cyberspace takes it.
