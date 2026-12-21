# BitPortal: to do

Everything BitPortal holds that isn't done, so nothing gets lost (the owner, 2026-12-08: "I just want a better way to
keep track of everything so our ideas don't get lost or forgotten"). The owner's own asks live in NSWP's
`docs/backlog`; this is BitPortal's side of them and what it holds besides. One item per line. A held item says what it
waits for. A finished item becomes `- [x]` in the pull request that finishes it.

## To do

- [ ] Qualify the native Conversations menu on a physical Quest with the corresponding BitBrowser build. Check keyboard, scrolling, disconnect, sign-out and one deliberate test send with a disposable paired host.

- [ ] Verify particle crossings on a physical Quest 3S in BitBrowser. Compare 20 warm and cold trips with legacy travel at the same refresh rate. Record missed frames, memory, temperature and time to usable input. Check both eyes while turning, backing out, refusing and retrying.

### [Agents in VR](plans/agents-workspace.md)

Track the in-world menu separately from the full BitBrowser panel. Update the matching NSWP entry
`docs/backlog/agents-in-world-workspace.md` when these changes land or ship.

- [x] Keep the wrist tab open during updates, retain drafts per thread and page long replies. Tested with simulated controllers on the VR branches (Portal b3e74ad, kit 99163776). These checks cover the previous layout.
- [x] Replace the immersive button grid with the website thread list on the left and the active conversation and composer on the right. The browser fixture verified independent scrolling, a fixed composer, modal isolation and sign-out.
- [x] Check the new controller targets and keyboard in Room. The paired trial passed 32 checks on December 21 with Portal d68de95 and kit 16c366ba, including switching drafts, filtering, commands, download and Wake. Portal passed 1,017 tests.
- [ ] Repeat the controller walk in Cyberspace and check readability and frame time on Quest 3S.
- [ ] Integrate and release the immersive workspace with a matching kit, then verify the deployed menu separately from the website and browser panel.
- [x] Share the standalone Agents layout with the full BitBrowser panel. Compare sign-in, list, new thread and chat against the website in the panel trial. Keep the world menu separate.
- [ ] On a physical headset check focus, BitLogin approval and return, project selection, keyboard, microphone, upload, save and reopening the full panel while in a world.
- [x] Reuse a live BitLogin file approval for subsequent attachments in the same visit. Keep the scope out of sign-in defaults and device preferences. Each upload still needs a fresh signature.
- [x] Display verified agent PNG, JPEG, GIF and WebP exports inline on request. A gallery can supply a companion PNG. Keep active HTML download-only. Run `trials/agents.mjs --chat-only --image-preview` with the paired runner.
- [x] Share the chat workspace and controls across the site, the in-world flat Agents tab and the BitBrowser panel, with distinct local styling.
- [x] Add a native immersive picker for New thread, Continue in…, project search and model choice.
- [x] Provide a wrist-menu recording review, separate computer dictation, usage refresh, copy and hardware information on supported sessions.
- [ ] Close remaining immersive differences including file picking, rich previews, job execution and backlog controls. Verify voice, permissions and controller navigation on a real headset.
- [ ] Keep approvals recoverable only while a live, authenticated provider request can still be answered.
- [ ] Preview per-turn changes in isolated worktrees and relate them to a world revision and spatial annotations before any selective restore.
- [x] Offer recent or exact model IDs for a new thread, and an editable, opt-in text continuation across computers, projects and providers.
- [x] Match interrupted Queue and Steer requests on this browser to verified receipts by exact request ID.
- [ ] Add explicit runner status lookup for results missing from relay replay, link related threads and review world edits per turn.
- [x] Start a thread on a chosen paired computer with Codex or Claude Code, a shared project folder, permissions and a first message. Keep automatic placement under Hardware and jobs.
- [x] Keep dictation separate from a recorded WebM voice note. Preview the audio as an attachment before sending.
- [x] Answer supported live questions and one-command approvals on the first turn of a runner-started Codex thread. Bind answers to the initiating account and the pending request.
- [ ] Support later turns, Claude prompts and requests already owned by the desktop when their providers expose a supported decision channel. Desktop browser permission prompts still require the desktop.
- [ ] Verify New thread, recording, prompts and approvals with live providers on the phone and headset.
- [x] Download approved exports from the paired computer in encrypted parts, verify the original bytes and offer Save.
- [x] Keep an active download and its Save control available when a live reply moves the original message out of view.
- [ ] Verify saving HTML, PDF and ZIP from a real Android PWA and Quest 3S. Check storage prompts and browser download history.
- [x] Read prose without speaking Markdown syntax, code blocks or URL destinations.
- [x] Render Markdown, copy code and preview static SVG and OBJ wireframes in the dedicated chat.
- [x] Keep visit-only BitLogin access through sign-in without a reload. Explain its lifetime.
- [x] Add a focused standalone chat test alongside the full Agents trial.
- [ ] Bring rich in-world previews to the headset HUD with the kit. Evaluate textured GLB support and local preview limits.
- [ ] Verify remembered access across a Brave restart and Quest sleep with an actual BitLogin account.
- [x] Support explicit Codex steering when the runner can reach the active turn. Show when a connection only queues.
- [x] Copy messages and code in the Agents site. Keep Return for newlines and require Send for drafts.
- [x] Show reported account limits and reset times. Let the owner refresh Codex usage on a compatible computer.
- [x] Add opt-in local English dictation on an equipped computer with draft and receipt feedback.
- [ ] Verify mobile Brave microphone access and headset dictation with the actual paired computer.
- [ ] Verify an active steer in a dedicated desktop thread, and check Claude usage reporting with a real provider limit event.
- [ ] Evaluate an encrypted offline queue, per-turn diffs, annotations and branch selection for parallel tasks.
- [x] Show thread previews and sync status. Load roughly 20 conversation entries on open, with bounded automatic paging and manual earlier history.
- [x] Dedicated phone, desktop and BitBrowser interface with its own sign-in screen and home-screen launch. Keep the world menu intact.

- [x] Restore paired computers on BitLogin sign-in, including a late login in a running panel and a fresh headset. Retry temporary failures automatically.
- [x] Pair BitAgents and reconcile the encrypted computer list between browsers. Offer Find my computers on a new device.
- [x] Choose all computers or a single computer. Review and forward one reply to another eligible thread.
- [ ] Check the updated sync on the original Android Brave profile and two physical runners. Test the private peer channels and their expiry in a personal inbox.
- [x] Group threads and filter by provider in the headset and on desktop.
- [x] Open a saved Codex thread from the standalone 480-pixel panel and verify one reply on the same laptop thread.
- [ ] Repeat on a physical Quest in the Cathedral with BitLogin and the paired computer.
- [ ] Verify same-thread replies with running Claude Desktop before enabling writes.
- [ ] Capture, replay and resolve spatial comments in Forge and every world.
- [x] Route BitBrowser’s Agents page to keyboard dictation and keep the draft for explicit Send. Offer the keyboard after Web Speech fails elsewhere.
- [ ] Verify the keyboard mic button, transcript placement and explicit Send on a physical Quest. Evaluate direct native dictation in BitBrowser separately.
- [x] Read replies aloud with distinct local CHIMERA profiles, stop and local browser fallback.
- [x] Send encrypted temporary media from the dedicated client and open a runner export. Require 24-hour retention on both ends.
- [ ] Add recording controls, native agent file selection and full in-world media controls. Qualify on actual phone and headset hardware.
- [ ] Show, edit and accept the native suggested next prompt.
- [ ] Show live work, waiting and progress summaries.
- [ ] Show subagent tasks and their status.
- [x] Return to sessions on mobile browser Back from a full-screen chat and keep the in-tab draft.
- [x] Offer slash commands based on the active provider, reported model and runner capabilities on the site and in the in-world Agents menu.
- [x] Select a runner-approved model for the next message in a supported conversation.
- [ ] Keep a model selection for the conversation when the provider supports a persistent change.
- [ ] Discover additional native skills and slash commands when the runner can list and execute them in the same session.
- [ ] Test the Linux runner on a clean account and verify installer, migrations and removal.
- [ ] Browse older local threads and recover from sleep or reconnect across worlds and BitBrowser.
- [ ] Test BitRelay inbox activation, privacy, retention and sustained traffic on both sides.
- [x] Show each computer's hardware (cores and load, memory, GPUs, disk, toolchains, repositories) and its named jobs, and place a job or a new session on the best one (nswp-agents D346).
- [x] Show an agent's request for a job, a new session or a summary of the computers under its reply; nothing runs until Approve.
- [ ] Check Hardware and jobs on the laptop and desktop: the desktop's GPU shows, a named job runs on the computer it picks, its lines and its end show, and Stop works. Waits for each computer's host on nswp-agents D346 and a job in its host.json.
- [ ] Look at Hardware and jobs and a request card in BitBrowser and on a phone (no DOM test covers the layout).
- [x] Show the shared backlog by area and status, set its roster (signed here), add items, mark them ready or done, release a claim, and start a session on the best computer with an item handed to it (nswp-agents D348, no keeper).
- [ ] Check the backlog live: the roster signed by BitLogin's signer (kind 30441 may need its permission), the laptop and desktop as runners, an agent claims a ready item, a second is refused, one relay of three down, and Backlog with only one computer on. Waits for nswp-agents D348 hosts and mailboxes, and for BitRelay to take the backlog's kinds.
- [ ] Read the backlog straight from the relays (read only, opened by the visitor's signer) when none of their computers is on.
- [ ] Teach agents the request line: add it to the Sessions channel's and mailbox's instructions, or the owner's agent instructions. Waits for the owner's word.

### Other work

- [x] **The chunk-name error names its pattern.** `HASHED` in `scripts/build.mjs` takes only `[A-Za-z0-9_]` before a
  chunk's hash, so an entry named with a hyphen stops the build. That fails safe, but the message should say the pattern
  it expected (the orchestrator, 2026-12-08, merging 413: "if you touch it again"). Done: `HASHED_WORDS` in
  `scripts/kept-for-good.mjs`.
- [ ] **BitPortal's own sounds fetched after ready.** 40 `.ogg` files (1.7 MB) are fetched before any press. The kit's
  own move to idle fetching after ready comes by vendoring (the performance builder's change). Any sound of BitPortal's
  own follows the same rule. Before-and-after numbers from the performance measure, same machine (2026-12-08).
- [ ] **On hold: fewer draw calls, repeated pieces instanced, in the kit.** 119 draw calls for 4.8k triangles at a desk,
  270 in a headset (the performance measure, 2026-12-08). Counted in Cyberspace's Feed on a phone (2026-12-09, 73
  calls): every repeated piece is the kit's. The hall's doors are 60 meshes; each door's offer tiles are 8 × 15 meshes,
  one geometry and a material each. The portal gates are 30 meshes, and the glowing walls are 17 meshes on one geometry.
  BitPortal's own (the lectern, the titles, the pool) is 14 meshes. Waits for the kit: the door hall is the performance
  builder's, and the offers and walls are the kit's too.
- [ ] **The Airlock in VR** (`docs/plans/airlock-in-vr.md`, approved 2026-12-09). There are four steps:
  1. `src/shared/airlock-core.ts` and its tests. These wait on nobody.
  2. The room's VR path: the top page moved while the session is held. It waits for the kit's chamber card.
  3. "More about this place" and Change, drawn in the chamber.
  4. `/go/` drawn in VR, for a world's own doors.

## On hold: the move to bitportal.network

- [ ] **On hold: the switch (PR 408).** `https://bitportal.network` the default, the carry on. Waits for switch day,
  the orchestrator's (docs/plans/move-to-bitportal-network.md, step 3). Don't push to 408 until it is sent back.
- [ ] **On hold: the bundled list refreshed from the re-signed announcements.** Its own PR from main, for switch day.
  Waits for the NSWP commit that holds the announcements re-signed by the owner's key (step 4).
- [ ] **On hold: the Foundry in `CHAIN_WORLDS`.** One line in `src/shared/moved.ts`, and `trials/carry.mjs` with it.
  Waits for its Godot build's carry to be checked.
- [ ] **On hold: the docs say the new address.** README, AGENTS.md and the plans (step 5). Waits for the switch.
- [ ] **On hold: the old names retired.** "The old names may be retired later; bitportal.network is the one main
  address." Waits for the owner's word.

## On hold: waiting for the kit

- [ ] **On hold: the kit vendored with the Home-box-stays-put trial.** BitPortal's trial that Home's box at first sight
  is where it is 3 s later. Waits for the kit release that carries NSWP 1311.
- [ ] **On hold: `DOOR_LOOK` read from the kit.** `src/walk/door-look.ts` holds BitPortal's own until the kit has one
  (the builder's: halls, worlds' own doors, the engine script, Godot). Then the room and Cyberspace read the kit's, and
  the small drawing (`drawnSmall`) goes if the kit draws it.
- [ ] **On hold: the door title, the logo and the details panel.** NSWP `docs/plans/door-title-and-world-details.md`
  §2 and §3. After the release, mostly from the kit. Not to be started before the orchestrator says.
- [ ] **On hold: on a phone, the nearest door with no soft picture can get none.** The hall keeps full pictures held for
  doors a little further off before it fills the nearest (four at most on a phone), so a door right in front can stay
  bare water. `trials/every-door-alike.mjs` says it apart as "known (kit)". Sent to the NSWP builder with the door-title
  work; when the kit is fixed, that line in the trial goes and the check counts.
- [ ] **On hold: a blocked door taken away where it stands, by the kit.** The Feed takes one door away without laying
  the hall out again; the kit's `hall.withdraw(door)` would do it in the hall itself. Noted for the builder after the
  release; BitPortal uses it once vendored.
- [ ] **On hold: the relays' wait runs from the last event.** The kit's `queryRelays` times its wait from the call, so a
  relay whose socket opens late gets little time. The builder's, after the release: the window from the last event,
  with a hard cap. Comes by vendoring; then `trials/feed-stays.mjs`'s late answers can be held longer.
- [ ] **On hold: "left for Cyberspace", and a way to follow.** docs/plans/cyberspace-company.md step 1. Waits for a word
  the kit's room doesn't say yet.
- [ ] **On hold: people in Cyberspace drawn by their place.** `src/shared/cyberspace-place.ts` is written and sends
  nothing. Sending it through the room and drawing people by it waits for arriving in the room and the kit's crowd mode
  (docs/plans/cyberspace-company.md steps 2 and 3).
- [ ] **On hold: "Your look" over another world in a headset.** Over a world, "Change how you look" leads to the room.
  Waits for the kit to send the preview up as a card's picture (NSWP backlog `your-look-over-a-world-in-a-headset`).

## On hold: the owner's to decide

- [ ] **On hold: an index of our own.** docs/backlog/an-index-of-our-own.md. Search stays on the device and pages
  further back. Waits for the count to make it worth asking (about 2,000 announcements), then the owner's decision.
- [ ] **On hold: search relays (NIP-50).** Parked: on 2026-12-04 the search relays (search.nos.today,
  relay.noswhere.com) held none of our kind, and what is typed never goes to one. Waits for the same decision as above.
- [ ] **On hold: the personal space rethought.** The Room as home is "the for now" (docs/plans/the-room-is-home.md;
  NSWP `docs/backlog/the-room-is-home.md`, "Later"). Waits for the owner.

## On hold: housekeeping

- [x] **The `bitportal-room-5a470e9` checkout.** Moved to the trash on 2026-12-09, at the orchestrator's word, once
  BitLogin's test 3 ran from a clone of main. It was not a git repository: two builds of 5a470e9, a README and an
  old `room-checks.mjs`, with no file open.

## Agents follow-up
- [x] Start with collapsed projects and groups.
- [x] Star conversations and create personal groups.
- [x] Pin conversations and groups above Recent.
- [x] Show recent activity and unseen replies.
- [x] Tune CHIMERA articulation and check playback.
- [ ] Deliver replies into every existing session, including when another process owns it. Hold any unverified writer until same-thread delivery is proven.
