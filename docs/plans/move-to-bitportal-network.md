# Moving to bitportal.network

The owner, 2026-12-04: "i did purchase bitportal.network domain. Id like to move us over to that soon for all our
worlds and our main domain. The old one can still function the same way." And, of the names: "Yes, that mapping".
NSWP `docs/backlog/move-to-bitportal-network.md` has the ask.

- `bitportal.network` (and `www.`) is the portal, today's `portal.bitblocks.network`.
- Our worlds are `<world>.bitportal.network`: `grove.bitportal.network` for `grove.bitblocks.network`, and so on for
  the eleven (`src/shared/shell-worlds.json`).
- The old names keep answering, with the same builds.

A design first, settled by the owner's answers (at the end); nothing here is built yet. BitBlocks' other sites (`bitblocks.network` itself, BitFeed, Tessera) don't
move: they are BitBlocks', not BitPortal's.

## What a returning visitor would lose, and why

A browser keeps a page's things by its address. At a new address, a visitor starts empty:

- **BitPortal's own, on this device** (`localStorage` of `portal.bitblocks.network`):
  - saved doors and their order (the Room's frames), follows, blocks, profiles seen, settings, sound;
  - the kit's own keys the room uses: `nswp:comfort`, `nswp:desk`, `nswp:items`, `nswp:bag:pinned`, `nswp:ui`, `nswp:chat`,
    `nswp:unseen` and the rest;
  - their look (`bitportal:look`), and the room layout (`createHome`'s keys).
- **Their guest account.** A guest lives in BitLogin's frame, and a browser keeps a frame's things by the top site
  (`bitblocks.network`). Under `bitportal.network`, BitLogin's frame has no guest: a new one would be made, a new name, and
  an empty bag. A named account isn't lost (its key is BitLogin's own), but it would be signed in to again.
- **Each world's own, on this device:** what the kit keeps at `grove.bitblocks.network` (its comfort settings, a world's
  own saves kept locally) is apart from what it keeps at `grove.bitportal.network`.

What lives on relays (a named account's synced settings, bag, follows, posts) is not lost: it follows the key.

## What the old addresses do

**Settled (the owner's answers, below): the old address hands over once, then sends the visitor on.**
- A link or bookmark to an old address still works, to the same place: `portal.bitblocks.network/walk/cyberspace/`
  arrives at `bitportal.network/walk/cyberspace/`, with its `?` and `#` kept.
- The first time a visitor comes by an old address in a browser, their things there are carried over (below), then they
  go on. Every later time, they go on at once.
- It is the old address's own page that does it, in the visitor's browser: a server redirect can't, since only a page at
  the old address can read what that browser kept there.

**The other way, said plainly: both addresses serve in full, apart.** It is the owner's words taken exactly ("The old
one can still function the same way"), and it costs this:
- **People are split.** A room is found by its world's address (the kit's `roomTopic`: the origin, the path and the
  room's name). Someone in Cyberspace at the old address and someone at the new one are in different rooms and never
  see each other. The same in every world.
- **A visitor is two visitors,** one per address, each with its own saved doors and guest, until they settle on one.

So the hand-over keeps what he asked for: every old link works, nothing is lost, and nobody is split.

## The carry: once, in the visitor's own browser

Nothing goes to any server: it is handed from the old address's page to the new one's, in the same browser.

1. **The old address's page** (any page of BitPortal there; the room, the Airlock, the front page) sees it is the old
   address. If this browser has already been carried, it goes on at once. Otherwise:
2. **It goes to the new address's `/carry/`**, which makes a one-time key pair, keeps the private half in its own
   `sessionStorage`, and sends the visitor back to the old address's `/carry/#k=<public half>`.
3. **The old address's `/carry/`** gathers what is kept there, seals it to that public half, marks this browser
   "carried", and goes to the new address's `/carry/#box=<sealed>&to=<where they were going>`.
4. **The new address's `/carry/`** opens the box with its private half, forgets the half, and writes what was carried
   only where nothing is kept yet. It never writes over what the visitor already has at the new address. Then it goes
   `to`.

Three quick page loads, once, with no press and no popup. The address bar and history only ever hold the public half
and the sealed box. `/carry/` takes it off the address at once (`history.replaceState`). Only the new address's own
page can open the box.

**The guest is BitLogin's to carry, never BitPortal's.** BitPortal never holds a key. BitLogin's frame on each side
does the same dance:
- under the old site, it seals the guest to a one-time key made by BitLogin's frame under the new site;
- BitPortal's two `/carry/` pages only pass the sealed box between them.

It is a piece to ask of BitLogin (below). Until it is there, the carry moves BitPortal's own things and says, for a
guest: "Your guest account stays at the old address until it can be moved: sign in, or secure it there, to keep it."
The visitor then stays on the old address (it still works) rather than lose their guest.

**Each world's own things** are carried the same way, by the kit, so every kit world that moves gets it, not only ours.
It is a piece to ask of the builder (below). A world's own things are small (settings, local saves), and its old address
hands over on the visitor's first visit there.

## Every place an address is written

**BitPortal (this repository):**
- `src/shared/shell-worlds.json`: the worlds shown in the frame. Both addresses of each, while both answer.
- `src/shared/session.ts` `NAMED_ADDRESSES`: the address BitLogin knows BitPortal by. Both.
- `vercel-project.json` `url`: the new.
- `scripts/build.mjs`: the content rules. The shell's `frame-src` is `https:` already. Any named origin of ours gets
  both.
- `src/starter/starter-set.json`, `listings.json`, `src/starter/announcements/`: worlds' and listings' addresses and
  their pictures' addresses. They change when re-signed (below), not by hand.
- `README.md`, `AGENTS.md`, `docs/`: the docs, last.
- `trials/*.mjs` (31 name `https://portal.bitblocks.network`) and `test/` (8 files): sealed stand-ins. They move with
  the code that reads the address, in the same PRs.

**The kit (NSWP, the builder's):**
- `ICE_FROM`, the TURN service (`bitblocks-ice`): it answers pages of `bitblocks.network` only. Without
  `bitportal.network` added, rooms at the new address go on STUN alone, and some visitors behind strict networks can't
  connect. This must be done before anyone is sent to the new address.
- `FILE_HOSTS` (`https://grove.bitblocks.network/items/`): the items' files. Add the new address; both serve them.
- Our worlds' `frame-ancestors` (`'self' https://portal.bitblocks.network`): add `https://bitportal.network` and
  `https://www.bitportal.network`, or the new portal can't show them in its frame. The template's default too, for every
  world made from it.
- Our worlds' announcements (`sites/announcements/`) and manifests (`/.well-known/nswp.json`): their `url` and pictures'
  addresses. Re-signed by the owner (below).
- The carry of a world's own things (above), and the template's default `main`/Airlock addresses, if any name the portal.

**BitLogin:**
- `KNOWN_APPS` (`embedded/permissions.ts`): `https://bitportal.network` (and `www.`) beside today's, with the same
  reserved kinds and `bitportal/` names, so passes and grants are signed there.
- The family list (today `bitblocks.network`): add `bitportal.network`, so "stay signed in at every family site" covers
  it.
- Its panel's `frame-ancestors`, and the address allowed to draw it (`ue` in `bitlogin-window.js`): add the new.
- The guest's carry (above).

**DNS and Vercel (the owner's and the orchestrator's): done, 2026-12-04.** `@ A 76.76.21.21`, `* CNAME
cname.vercel-dns.com`, DNS only. `bitportal.network`, `www.` and every world's `<name>.bitportal.network` are attached to
their projects. For now each sends a visitor on to its old name (a 307: `bitportal.network` to
`portal.bitblocks.network`, `gallery.bitportal.network` to `gallery.bitblocks.network`), so nobody lands on a new
address, empty, before the hand-over is built.

## The order

1. **Both addresses live, nobody sent anywhere.**
   - DNS and the Vercel names (done; each new name sends on to its old one for now).
   - Then the lists that must know both, so the new address works fully before anyone is sent there:
     `shell-worlds.json` and `NAMED_ADDRESSES` here; `frame-ancestors`, `FILE_HOSTS` and the TURN service in the kit;
     `KNOWN_APPS`, the family list and the panel in BitLogin.
   - Checked by trial at the new address, served from the build as it will be (sealed, with the new name): Cyberspace,
     a world in the frame, the panel, a room with two people. The live new names still send on to the old.
   - *BitPortal's part built (2026-12-07): `shell-worlds.json` names each of our worlds by both its names,
     `NAMED_ADDRESSES` holds `https://bitportal.network` and `https://www.bitportal.network`, and
     `trials/new-address.mjs` passes 5 of 5. The kit's and BitLogin's parts are asked of them.*
2. **The carry.**
   - BitPortal's `/carry/` and the old address's hand-over;
   - BitLogin's guest carry;
   - the kit's per-world carry.
   - A trial with a visitor who has saved doors, settings, a look and a guest at the old address arrives at the new one
     with all of it, at a desk, on a phone and in the made-up headset.
   - *BitPortal's part built (2026-12-07), against BitLogin's beta (its PR 105: `carryReady`, `carrySeal`, `carryOpen`):
     `src/carry/` at both addresses, `src/shared/moved.ts` (`handOver()`, first thing in the room, the Airlock, the
     shell, the lobby and the front page), and `trials/carry.mjs`, 19 of 19 at a desk and on an upright phone, with a
     stand-in of BitLogin's signer. BitPortal's own things are sealed with the browser's own crypto (ECDH P-256 and
     AES-GCM, gzipped), since they can be larger than NIP-44 takes. Off until the switch: the build's
     `BITPORTAL_MOVED_TO`, empty unless set. At the switch, a one-line PR makes `https://bitportal.network` the
     default, so no deploy depends on what its shell was told. That PR (the switch): `https://bitportal.network` is
     the default, `BITPORTAL_MOVED_TO=` (empty) builds without the hand-over, and the trials serve BitPortal at
     `https://bitportal.network`, except `carry`, `carry-real-signer` and `new-address`, which serve both addresses.*
   - *The chain through our worlds built (2026-12-07), on kit 0.138.0: a browser's first carry, once BitPortal's own
     things are in, goes through each of our worlds' own carries (the kit's `start=1&then=…&back=…`) and comes back.
     `CHAIN_WORLDS` in `src/shared/moved.ts`: tour, gallery, grove, arcade, observatory, workshop, library, cathedral.
     The Agent Playground and the Starter Home move too, each carried on its own hop first (their own chain is empty,
     and each comes back to `/carry/?hops=…&to=…` for the next): `OWN_HOPS`, `nextHop`. The Foundry joins the chain,
     a line, once its Godot build is checked. `trials/carry.mjs` 23 of 23, with the kit's own carry pages for all ten
     at both names.*
3. **The switch**, all at once, by the orchestrator: the new names stop sending on to the old (they serve the build),
   and the old addresses start handing over. Either alone would be wrong: the new without the old's hand-over lands
   visitors empty, and the old's hand-over without the new serving would send them round in a circle.
4. **Re-signing what is announced**, after the switch and not before. Until the switch a new world name sends on to its
   old one, so a door announced at `grove.bitportal.network` would come up in the frame at `grove.bitblocks.network`.
   The page that keeps the screen proves what is in its frame by the browser's word (`e.origin`), and it would cover it
   as "sent you somewhere BitPortal doesn't show". Re-signed by the owner's key: our worlds' announcements with their
   new `url` and pictures, the listings, the kept announcements here. A world's coordinate (its key and `d`) doesn't
   change, so the starter set's list and every list that names our worlds stay as signed.
5. **The docs:** README, AGENTS.md, the plans, the kit's and BitLogin's, saying the new address.

## The owner's answers (2026-12-05, through the orchestrator)

"well if we need to get rid of the old domains that is fine. bitportal.network is the main one going forward". So:

1. **The old addresses hand over once, then send on** to bitportal.network, with the path, `?` and `#` kept. Every old
   link works, and no room is split. The old names may be retired later; bitportal.network is the one main address.
2. **A guest stays at the old address until BitLogin's carry exists,** as recommended, so nobody's account is lost.
