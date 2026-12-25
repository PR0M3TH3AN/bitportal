# Cyberspace: search, the feed and your saved doors, as a crossroads you walk

A plan for NSWP `docs/backlog/cyberspace.md`, on the owner's word of 2026-12-02: "Let's focus on this first next.
Getting the feed algo, hashtags, user raiting and search and stuff working next." It is the shape of the feed of doors
decided the same day (NSWP `docs/backlog/a-feed-of-doors.md`, "the owner's answer"): an endless hall off the
visitor's room; the lists they follow, then worlds announced by people they follow, then the newest; strangers' worlds
only where their own site vouches; a stranger's door picture held until asked for.

**State:** answered by the orchestrator, 2026-12-02 (below, "Answered"); built in the order written. No kind, tag or
room word is taken here.

## The short answer

- **Where:** a place of BitPortal's, as the orchestrator took it. **I recommend it be a second scene of the room's own
  page (`/walk/`), not a page of its own**: a doorway in the room leads in, and back, without loading anything. It
  then has the visitor's saved doors, follows, ratings, signer and settings already, and **no content rule changes**.
  A page of its own (`/cyberspace/`) would need a new row in the site's rules, framed by the shell, which is the
  owner's to say (section 4).
- **Search** runs on the device, over announced worlds already fetched by the same broad question the lobby asks
  (`kinds: [37300]`, at most a few hundred). **What is typed is never sent anywhere** (except, from 2026-12-09 at the owner's word, to the others in the visitor's own Cyberspace room, unless they search on their own: `cyberspace-shared-searches.md`): not to a relay's search
  (NIP-50), and not as a hashtag filter (`#t`), since either would tell a relay what the visitor looks for.
- **The feed's three sorts** ("Hash tags", "Friends saves", "User rating"; the owner wrote "User raiting"; the sign spells it "rating") are BitFeed recipes, as the lobby's
  shelves already are. **"Friends saves" can't mean what it says today**: a saved door is kept on the device, and its
  copy with the profile is sealed to the visitor's own key, so nobody else can ever see it. Today it can be *what
  people you follow have made public about a world*: their lists, their ratings, and the worlds they announced. A real
  "friends' saves" needs a public note a person chooses to publish: a kind the orchestrator would give (section 2).
- **Saved Doors** is the room's own: their saved places, then the lists they follow. For a guest, theirs as kept on
  the device, then the curator's list.
- **The halls are the kit's** (the builder's half): BitPortal gives each arm a source of doors, a page at a time.
- **Ship in this order:** search and its arm first (it works with no hall of the kit's: a fixed stretch of doors),
  then the feed's arm, then Saved Doors, then the kit's endless halls and the full look, then public saves if given.

## 1. Search

**What it searches.** An announced world's title, summary, description, hashtags (`t`), languages and its site's
address: what `src/shared/find.ts` already matches (`matchesQuery`, every word somewhere, accents folded). It finds
lists too, by their title and their curator's name where known, so a search can lead to a list to follow.

**Where from.** The pool is what this device holds, and nothing is asked because of what was typed:

- the worlds of the lists they follow and their saved places (already kept, `bitportal:lists`, `bitportal:saved`);
- the room's own question to its relays (the curator, the operators, the people they follow);
- **the lobby's broad question**, asked once on the way in and kept: `kinds: [WORLD_KIND]`, newest first, at most 500
  (the lobby asks the same since 2026-12-04), from the relays in their settings. Kept on the device (IndexedDB, as the
  lobby's feed worker can read it), refreshed when older than an hour, and bounded so it can't grow;
- **further back** (the orchestrator, 2026-12-04): when that question comes back full (500 worlds, so the relays may
  hold older ones) and something is searched, the same question again, `until` the oldest held, a page of 500 at a
  time and three pages at most (`FURTHER_PAGES`), stopping when a page comes back short. Each page is searched on the
  device as it comes, and its finds say "Found further back". It names no word, tag or person: a relay learns only
  that this visitor wanted older announcements, once a search was made. Nothing of it is kept past the visit.

A search is then a filter and a ranking of that pool in the worker. Strangers' worlds in it follow the feed's rule
(section 2): shown after the visitor's own, once their own site vouches (answered, below; the switch is gone since
2026-12-02).

**What stays on the device.** What is typed, what was found, what was walked past. Nothing of it is sent, kept with the
profile or told to a world. The last few searches are kept on the device only so the panel can offer them again, and
"Clear" empties them.

**Arriving**, a flat screen is turned to the right just far enough that the first two doors of the Feed are whole in the
picture (`src/walk/arrival-turn.ts`, `turnToShow`): 18 degrees on a phone held upright, which still has the search box
in it, and nothing at a desk. Before, an upright phone saw no door. Come with a search, and in a headset, they face
straight ahead. The first touch or key makes the view theirs. A walk to a tapped door ends 2.7 m before it, facing it, so that the whole door and its name are in an upright phone's picture; a touch while the view turns ends the turn.

**Coming back** from a world, by the bar, Home and the Cyberspace door, or the browser's Back, they stand by the door they
left through, turned down its hall, with that door whole at one side and the next ones ahead (`src/shared/cyber-back.ts`).
The door is gone: the same place in the hall; the hall is shorter: its last doors; nothing there: the start. What they had
searched for is searched again. All of it is a note in this tab, used once, gone when the tab closes and at
Enter on the front page. It is one person's: a guest who signs in keeps it, and anybody else gets nothing of it, however
the change of account came about. Loaded again, the page puts them where they stood. The stars wait a second for it at most.

**In a headset** the arrival doesn't count on their head facing ahead: under the stars, once, its turn is taken off.

**The panel**, at the middle of the crossing, facing the way in and with a second face towards the search arm: a low
lectern, its two faces leaning back from one top edge at 1.15 m, below a seated headset's eye, so the found doors are
seen over it from where a visitor arrives and from the box itself (the owner, 2026-12-03: "centered in the middle of the
room with it slightly lower and not covering the users view of the search results"). Each hall's title lies on the
floor at its mouth, read the right way up walking in, never overhead ("the hallway titles needs to be on the floor");
the Feed's board above its mouth keeps its sorts, and Saved Doors' its line. `trials/cyberspace-crossing.mjs` pictures
the crossing from the arrival and from the box (desk, an upright phone, a headset standing and seated) and checks the
box's place, the titles on the floor, and that a press on the box still takes the keys. The panel holds:

- a box: "Search worlds, hashtags or an address";
- round buttons: **Search**; **#** (the hashtags most worlds here have, to pick one instead of typing); **★** (only
  worlds someone they count has rated well); **Clear**;
- a line under the box: how many were found, and "Walk on: they are this way" with the arm lit;
- what is typed goes to the third arm, which fills from its near end.

**Typing.** At a desk the keys type into it, once it is pressed (the box has the keys until Enter or Escape; the game's
keys don't walk meanwhile). On a phone a press brings the phone's own keyboard (a box of the page's, out of sight
behind the panel, that the phone types into). In a headset, the kit's own keyboard (`createKeyboard`), drawn in the scene; speech where the kit
offers it. Never a page outside the world.

**Cost:** small to medium. The matching and the pool's question exist; new are the kept pool, the panel in the scene,
and the arm's source. One PR, with a trial by real presses at a desk and a test of the pool.

## 2. The feed's ranking

The Feed arm is the decided feed: the lists they follow, then worlds announced by people they follow, then the newest,
each a stretch of the arm. Its sign has three sorts; one is chosen at a time, by a press on the sign or on the panel,
and each is a BitFeed recipe run in the worker (`src/shared/rank.ts`, `shelves.ts`), with every door saying why it is
there ("Here because …"), as the lobby's shelves do.

- **Hash tags.** The visitor's own liked and disliked hashtags (`src/shared/tastes.ts`, `bitportal:hashtags`, kept on
  the device) against the world's own `t` tags: liked first, disliked last, never hidden by it. Where they have liked
  none yet, the hashtags of the worlds they saved stand in (on the device; nothing published). BitFeed's `tasteRecipe`
  with the tastes as a preference profile in the context (since BitFeed 0.4.0), as the lobby uses.
- **Friends saves** (see below for what it can mean). A world scores by how many people they follow have shown it in
  public: it is in a list one of them published (`CURATION_SET_KIND`), one of them rated it well (`RATING_KIND`, four
  or more), or one of them announced it. "Here because Ana lists it", "… because 3 people you follow rated it".
  `@bitfeed/nostr`'s `friendsSortRecipe`, from what BitPortal reads and checks (`resolveEndorsements`).
- **User rating.** The kit's tallies (`createDoorRatings`; BitPortal's own `talliesFor` in `src/shared/ratings.ts`),
  counted as the room counts them: the visitor, the people they follow, and the curators whose lists are on show. Never
  everyone's: keys cost nothing. A world nobody counted has rated sits after those someone has, by the order of the
  stretch it is in. Relays are asked by world, never by person, as now. `@bitfeed/nostr`'s `ratedSortRecipe`, over
  the ratings BitPortal parses and checks.

**What "a friend's save" can be today.** A saved door is kept on the device (`src/shared/saved.ts`: "Nothing is
published, so saving a place tells nobody"), and its copy with the profile is sealed to their own key
(`src/shared/sync.ts`). So nobody can see another's saves, and that is as it was promised. What is public, and so what
this sort can count:

- **a list** someone published (a signed set of worlds): it is a save made on purpose to be seen;
- **a rating** someone gave (public, by its nature);
- **a follow** (who follows whom) and **an announcement** (who made which world).

**What would need a new published note.** If the owner wants the words to mean a friend's own saved doors, a visitor
would have to choose to make their saves public: a note of the worlds they saved, signed and published by them, which
their friends' clients read. That is a new kind (or a NIP-51 set of worlds taken for it), a new thing asked at sign-in,
and a switch that is off until they turn it on. Not taken here: **the orchestrator's to give, and the owner's to want.**
Until then the sign says "Friends" and the door says which of the three it was.

**Cost:** medium. The recipes are data and the scorers small; new are the question for the followed people's lists and
ratings (by world, never by person, as `fetchRatings` asks), the arm's source and the sign's sorts. One PR after
search.

## 3. Saved Doors

The arm to the left of the panel: the visitor's own, in their own order.

- **Signed in:** their saved places (`bitportal:saved`, in the order of their wall's slots, which never move), then the
  lists they follow, each a stretch of its own with the list's name over it.
- **A guest:** the same from what this device keeps; with none saved, the curator's list, and a sign "Save a door and it
  is kept here" (the room's own Save, at any door in Cyberspace too).
- Removing a door from Saved is the room's own Remove, on its jamb, as in the room.

**Cost:** small. Everything it shows is kept already; new is only its source. One PR after the feed.

## 4. The place

**Where it lives.** Recommended: **a second scene of the room's page (`/walk/`)**, its code a separate file loaded only
when the visitor goes in (`src/walk/cyberspace.ts`, a chunk of its own). The room's doorway "Cyberspace" leads in; the
way in arm, behind the spawn, leads back to the room. The menu's Home goes back too.

- It has all the room has: their saved doors, follows, ratings, the signer frame, settings, the menu and the Bag.
- Its doors are doors of the room's kind: through the Airlock, never straight into a world.
- **Under the shell** it is the room in the frame, as now: nothing new is framed, handed or allowed.
- **No content rule changes:** `/walk/` already reaches what it needs (`connect-src 'self' blob: https: wss:`).

The other way, **a page of its own** (`/cyberspace/`): cleaner to keep apart, but it is a new row in `vercel.json`,
framed by the shell (`frame-ancestors 'self'`) like `/walk/` and `/go/`. `test/policy.test.ts` pins every such page,
and the comment on that rule says each exception is the owner's word. It would also need its own sign-in frame and
its own copy of what the room has. I don't recommend it.

**How a visitor gets there.** A doorway in the room, as the decided "hall off the visitor's room": an arch of its own,
lit, beside the room's walls, "Cyberspace", and its row in the menu's Travel. A link `/walk/#cyberspace` arrives there
directly (the room's other `#` words already work so). Arriving from a world's way home, they land in the room, not
here: home is the room.

**Cost:** medium for the scene's frame (load, leave, the way back, the menu's row). It comes with the first PR, holding
only the panel and the search arm.

**When it doesn't open.** Past a second, the stars say what the visitor is waiting for ("Opening Cyberspace", or "Opening
your room" on the way back), in a headset too. Not ready in fifteen seconds, the crossing is undone: they stand where they
were and are told so, with what to do ("Cyberspace didn't open. Press its door to try again."). What was missing is kept if
it comes later, and carries nobody off; the next press starts afresh (`src/walk/place-change.ts`,
`trials/crossing-says-so.mjs`).

## 5. What the kit gives (the builder's half)

The halls themselves. What BitPortal needs of them:

- **A hall from a point, along a direction**, so four of them make the crossroads: given an origin, a heading, its
  width and its doors' spacing.
- **A source of doors, a page at a time:** `next(cursor) → { doors, cursor | null }`, called as the visitor nears the
  end; doors far behind are let go, and the hall costs the same however far they walk. Where the source has no more,
  the hall ends in a wall that says so ("That is all, for now"), never a blank.
- **A door as BitPortal draws one today:** the plate (title, address in full, marks), the picture *or* a held picture
  ("Show its picture", for a stranger's door), the rating mark, "Here because …", and Save/Remove on the jamb. The kit
  places doors; BitPortal fills them, so the Airlock and the marks stay as they are.
- **A replaced stretch:** when a search or a sort changes, the arm's doors are replaced from its near end, without
  moving the visitor.
- **The same in a headset, on a phone and at a desk**, at the counts the builder sets for each (fewer standing at once
  on a phone).
- **Teleport and stroll along it** as the room has, and no faster than a run.

Until the kit's hall is out, the first PR's search arm is a fixed stretch of doors (the room's door code, set along a
line, as many as a page): enough to search for real. The hall replaces it without changing what feeds it.

## 6. The look

Neon wireframe on dark: a grid floor running to the horizon, arches as lit edges with a faint glow inside where the
door's picture is, each arm its own colour (Saved Doors green, Feed magenta, Search cyan, the way back dim blue), the
crossing a lit ring, the spawn a warm round platform, and signs over each arm with arrows on the floor. A far skyline
of wireframe blocks. Bloom where the device can, none where it can't (a phone at low power, a headset when it would
cost frames). Comfort as the room has it: nothing flashes, nothing moves that the visitor didn't move.

**A first mock** (a quick scene, not the place): sent to the orchestrator beside this plan, and not kept in the
repository (pictures stay out of commits). It is drawn from the owner's sketch: two corridors crossing, the panel at
the crossing, the spawn at the foot of the way in.

## What each costs, and the order

| # | What ships | Size | Needs |
|---|---|---|---|
| 1 | The scene and its doorway in the room; the panel; search over the kept pool; the search arm as a fixed stretch | medium | nothing new from anyone |
| 2 | The Feed arm with its three sorts, as BitFeed recipes ("Friends" as public signals) | medium | 1 |
| 3 | The Saved Doors arm | small | 1 |
| 4 | The kit's endless halls in place of the fixed stretches; the full look | medium (BitPortal's side) | the kit's hall |
| 5 | Public saves, if wanted: a "share my saved doors" switch, off until turned on | medium | a kind given, the owner's word |

Something works after the first: a visitor walks into Cyberspace, types, and walks down the doors it found.

## Long sessions

The owner, 2026-12-02: "the cyberspace world get stuttering after a while", "desktop and like 2 min".
`trials/cyberspace-soak.mjs` stays in Cyberspace walking the halls and counts, each minute, what could grow: frame
times, the renderer's geometries and textures, the heap after a collection, relay sockets and live subscriptions
(counted at the relays' end), timers, intervals, listeners, blob URLs, canvases made and where, texture uploads by size
and by time, and the halls' doors and pictures. It also profiles the main thread over the second minute. It runs at a
desk, a phone and a made-up headset, with relays that answer slowly, as real ones do. Run it before each release.

What it found first (desk, 3 to 6 minutes, the live build 02043ec, main and this branch):

- **Nothing grows.** Geometries and textures stay level, as do the heap (about 30 MB), timers, intervals,
  listeners and blob URLs. The relays get about 12 REQs in the first minute and none after, with no socket or
  subscription left open. Halls are made on arriving, and not again while walking.
- **The main thread is 91 to 93% idle.** No long task comes after arriving.
- **The hitches are texture uploads, in the kit's hall (`createDoorHall`, kit 0.115.0).** A doorway's picture is a
  2048x1024 panorama, uploaded as an image the browser decodes again inside the upload: 60 to 350 ms on the main
  thread each, 9 to 16 times a minute while walking. The hall drops a picture's texture as soon as its door leaves
  the nearest few, so walking back and forth fetches, hashes, decodes and uploads the same picture again and again.
  This is the builder's to fix: decode with `createImageBitmap`, keep a few textures by their hash, and size a
  doorway's picture to what a doorway shows. Two checks in the trial hold it, and fail until the fix lands.
- **Canvas churn, also the kit's:** every doorway a hall stands builds its name and its offer tiles afresh, 140 to
  1,160 canvases a minute. They are disposed properly, so this is garbage, not a leak.
- **BitPortal's own, fixed:**
  - The menu's "Your look" items hashed the look again each time the menu was drawn, which while walking is each
    time the door pointed at changes. `lookOf` now keeps what a seed generates.
  - Cyberspace's per-frame loops now make nothing new.

## Answered

By the orchestrator, 2026-12-02, with the plan and the mock put to the owner:

1. **Where: a second scene of `/walk/`,** loaded only on the way in. No content rule change, nothing new under the
   shell.
2. **"Friends":** public signals until a public save exists: a person they follow listed it, rated it four or more, or
   announced it. Whether to have a public save at all is the owner's, put to him. Nothing is built for it.
3. **Strangers: no stranger's manifest is fetched just because a door comes near.** That would show the visitor's
   address to a site they never chose, the same reason a stranger's picture is held.
   - By default the arms show only worlds from their lists, their follows and the curator's list, which need no check.
   - ~~Strangers' worlds, vouched or not, are behind one switch on the panel, "Include worlds from strangers".~~
     Superseded (the owner, 2026-12-02, worlds-by-block-list, design B): there is no switch. Strangers come after
     the visitor's own, and only where their own site vouches. A site is asked when the hall asks for the page its
     door is on, at most 12 a page and 48 a visit (`src/shared/verify.ts`), manifest only, no cookies, no referrer.
     An answer is kept a day. Unvouched strangers are never shown, and their pictures are held.
   - The operator's block lists and the adult rule apply before any site is asked.
   - Search results follow the same rule.
4. **The pool:** 500, refreshed hourly, to start. The first PR measures how long a search takes over it on a phone, and
   says so.
5. **The sign spells "User rating".** The owner's words in the backlog stay as he wrote them.
6. **The kit's halls** are the builder's `createDoorHall`, with a feeder that hands pages, `next` as the cursor.
   BitPortal's sources are shaped so they can be handed to it later.

## It must not

- Send what anyone types, finds, looks at, lingers by or walks past to anyone: the pool's question is the same whatever
  they search, and the ranking runs in the worker on their device.
- Show a stranger's door as vouched for, or fetch a stranger's picture before they ask.
- Open a world without the Airlock.
- Count everyone's ratings, or ask relays about a person.
- Publish anything about the visitor that they didn't choose to (a save stays on the device).
- Take a kind, a tag or a room word without the orchestrator giving it.
- Put a paid placement among the doors without it saying so.
