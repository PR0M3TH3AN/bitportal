# BitPortal: to do

Everything BitPortal holds that isn't done, so nothing gets lost (the owner, 2026-12-08: "I just want a better way to
keep track of everything so our ideas don't get lost or forgotten"). The owner's own asks live in NSWP's
`docs/backlog`; this is BitPortal's side of them and what it holds besides. One item per line. A held item says what it
waits for. A finished item becomes `- [x]` in the pull request that finishes it.

## To do

- [ ] Verify particle crossings on a physical Quest 3S in BitBrowser. Compare 20 warm and cold trips with legacy travel at the same refresh rate. Record missed frames, memory, temperature and time to usable input. Check both eyes while turning, backing out, refusing and retrying.

### [BitAgents in VR](plans/agents-workspace.md)

Update this checklist in the PR that finishes each task. Split remaining work into its own row,
especially physical device checks. Link the release or test evidence in the [workspace notes](plans/agents-workspace.md#release-checkpoints).
The signed Backlog in the app is managed separately by the owner. Keep one request per line.

Track the in-world menu separately in NSWP's `docs/backlog/agents-in-world-workspace.md`.

#### Remaining work

- [ ] On a Quest, open a thread where Claude sent pictures: the chat stays put while pictures above load, and the thumbstick moves the chat on again once an enlarged picture is at its end.
- [ ] On a physical Quest 3S, check BitAgents readability, controller targeting and frame time in Room and Cyberspace.

- [ ] On a physical headset check focus, BitLogin approval and return, project selection, keyboard, microphone, upload, save and reopening the full panel while in a world.
- [ ] Verify file picking, job execution and backlog controls with the immersive menu on the device. Check controller navigation and permission prompts on a physical headset.
- [ ] Comments made in a world (NSWP-19): take the form from the kit once a release carries it. `src/shared/spatial-comment.ts` is a copy that stands in for it.
- [ ] Comments made in a world: try the card in a browser, on a phone, in BitBrowser’s panel and in a headset, with a real inbox relay. Only its parts are tested so far.
- [ ] Comments made in a world: two devices that press Send within the same few seconds can both send one. It needs the computers to refuse the second by its id.
- [ ] Keep approvals recoverable only while a live, authenticated provider request can still be answered.
- [ ] Preview per-turn changes in isolated worktrees and relate them to a world revision and spatial annotations before any selective restore.
- [ ] Query a runner for a missing delivery result when relay replay has no receipt. Keep uncertain sends separate from confirmed delivery.
- [ ] Link a continuation to its original thread across visits and computers.
- [ ] On hold: support later turns, Claude prompts and desktop-owned requests when providers expose a supported decision channel. Desktop browser permission prompts still require the desktop.
- [ ] Verify New thread, recording, prompts and approvals with live providers on the phone and headset.
- [ ] Verify saving HTML, PDF and ZIP from a real Android PWA and Quest 3S. Check storage prompts and browser download history.
- [ ] Bring rich in-world previews to the headset HUD with the kit. Evaluate textured GLB support and local preview limits.
- [ ] Verify remembered access across a Brave restart and Quest sleep with an actual BitLogin account.
- [ ] Verify mobile Brave microphone access and headset dictation with the actual paired computer.
- [ ] Verify Claude usage and reset indicators against a real provider limit event.
- [ ] Evaluate a separate encrypted offline outbox and an explicit retry flow. Existing receipts cover requests already submitted.
- [ ] Evaluate branch selection for parallel tasks in isolated worktrees.
- [ ] Check the updated sync on the original Android Brave profile and two physical runners. Test the private peer channels and their expiry in a personal inbox.
- [ ] In the Cathedral on a physical Quest, use BitLogin to open an existing Codex thread and verify one send and one reply in that same laptop thread.
- [ ] On hold: verify direct same-thread replies while Claude Desktop owns the conversation. Wait for a supported channel to its active writer.
- [ ] Capture, replay and resolve spatial comments in Forge and every world. Preserve the world revision, pose, pointer hits and drawing geometry so the agent can identify the selected object.
- [ ] Verify the keyboard mic button, transcript placement and explicit Send on a physical Quest. Evaluate direct native dictation in BitBrowser separately.
- [ ] Verify media recording, picker selection and transfer on a physical phone and headset. Finish in-world media controls.
- [ ] Show provider progress summaries when available.
- [ ] Track the status and outcome of each subagent task after the request.
- [ ] Keep a model selection for the conversation when the provider supports a persistent change.
- [ ] Discover additional native skills and slash commands when the runner can list and execute them in the same session.
- [ ] Test the Linux runner on a clean account and verify installer, migrations and removal.
- [ ] Test sleep and reconnect across worlds and BitBrowser. Check thread selection, drafts and queue receipts.
- [ ] Test BitRelay inbox activation, privacy, retention and sustained traffic on both sides.
- [ ] On hold: check Hardware and jobs on both computers. Requires two compatible hosts and a configured job. Check GPU reporting, placement, progress, completion and Stop.
- [ ] Look at Hardware and jobs and a request card in BitBrowser and on a phone (no DOM test covers the layout).
- [ ] In BitBrowser's BitAgents panel on a physical Quest, point at a "Worked: … steps" line: does its faint fill show clearly enough? Open it: can the list be read at that size? If not, make all the panel's small text bigger in one change.
- [ ] On hold: verify a live signed roster, two runners, competing claims, relay failure and single-computer operation. Requires enabled runners, agent mailboxes and an owner-approved roster.
- [ ] On hold: review historical proposals and private export with the owner. Wait for compatible releases of Portal #598, runner #210 and BitLogin #256. Keep any desktop broker opt-in (runner #209).
- [ ] Read the backlog straight from the relays (read only, opened by the visitor's signer) when none of their computers is on.
- [ ] On hold: add the request line to the Sessions channel, mailbox or owner instructions after owner approval.
- [ ] Check Quick chat on a physical Quest with a disposable paired host. Verify keyboard, scrolling, one deliberate send, disconnect and sign-out.
- [ ] Verify the queued turn runs to completion with a live provider after the first turn disconnects. The regression check uses a stand-in.

- [ ] On hold: verify chat links, claim recovery and activity with the owner's registered computers, approved MCP clients and a physical Quest. Requires compatible Portal and runner releases.

#### Completed work

- [x] Verify the immersive workspace with simulated controllers in both Room and Cyberspace. Each paired trial passed 32 checks on Portal d917127b.
- [x] Release the immersive menu with a matching kit and verify both public world entry points and the linked panel module. See [release checkpoints](plans/agents-workspace.md#release-checkpoints).

- [x] Keep the wrist tab open during updates, retain drafts per thread and page long replies. Tested with simulated controllers on the VR branches (Portal b3e74ad, kit 99163776). These checks cover the previous layout.
- [x] Replace the immersive button grid with the website thread list on the left and the active conversation and composer on the right. The browser fixture verified independent scrolling, a fixed composer, modal isolation and sign-out.
- [x] Check the new controller targets and keyboard in Room. The paired trial passed 32 checks on December 21 with Portal d68de95 and kit 16c366ba, including switching drafts, filtering, commands, download and Wake. Portal passed 1,017 tests.
- [x] Show task origin and assignment separately. Link a message without copying its text, open a working thread, choose an existing conversation or a new one and show agent reports for owner review. See the [task links checks](plans/agents-workspace.md#task-links-and-progress).

- [x] Share the standalone Agents layout with the full BitBrowser panel. Compare sign-in, list, new thread and chat against the website in the panel trial. Keep the world menu separate.
- [x] Reuse a live BitLogin file approval for subsequent attachments in the same visit. Keep the scope out of sign-in defaults and device preferences. Each upload still needs a fresh signature.
- [x] Display verified agent PNG, JPEG, GIF and WebP exports inline on request. A gallery can supply a companion PNG. Keep active HTML download-only. Run `trials/agents.mjs --chat-only --image-preview` with the paired runner.
- [x] Reuse the chat controls in the in-world flat Agents tab while keeping its world menu style.
- [x] Add a native immersive picker for New thread, Continue in…, project search and model choice.
- [x] Provide a wrist-menu recording review, separate computer dictation, usage refresh, copy and hardware information on supported sessions.
- [x] Offer recent or exact model IDs for a new thread, and an editable, opt-in text continuation across computers, projects and providers.
- [x] Match interrupted Queue and Steer requests on this browser to verified receipts by exact request ID.
- [x] Start a thread on a chosen paired computer with Codex or Claude Code, a shared project folder, permissions and a first message. Keep automatic placement under Hardware and jobs.
- [x] Keep dictation separate from a recorded WebM voice note. Preview the audio as an attachment before sending.
- [x] Answer supported live questions and one-command approvals on the first turn of a runner-started Codex thread. Bind answers to the initiating account and the pending request.
- [x] Download approved exports from the paired computer in encrypted parts, verify the original bytes and offer Save.
- [x] Keep an active download and its Save control available when a live reply moves the original message out of view.
- [x] Read prose without speaking Markdown syntax, code blocks or URL destinations.
- [x] Render Markdown, copy code and preview static SVG and OBJ wireframes in the dedicated chat.
- [x] Keep visit-only BitLogin access through sign-in without a reload. Explain its lifetime.
- [x] Add a focused standalone chat test alongside the full Agents trial.
- [x] Support explicit Codex steering when the runner can reach the active turn. Show when a connection only queues.
- [x] Copy messages and code in the Agents site. Keep Return for newlines and require Send for drafts.
- [x] Show reported account limits and reset times. Let the owner refresh Codex usage on a compatible computer.
- [x] Add opt-in local English dictation on an equipped computer with draft and receipt feedback.
- [x] Verify an active Codex steer in a dedicated desktop thread. The revised answer reached the same thread.
- [x] Show thread previews and sync status. Load roughly 20 conversation entries on open, with bounded automatic paging and manual earlier history.
- [x] Dedicated phone, desktop and BitBrowser interface with its own sign-in screen and home-screen launch. Keep the world menu intact.
- [x] Restore paired computers on BitLogin sign-in, including a late login in a running panel and a fresh headset. Retry temporary failures automatically.
- [x] Pair BitAgents and reconcile the encrypted computer list between browsers. Offer Find my computers on a new device.
- [x] Choose all computers or a single computer. Review and forward one reply to another eligible thread.
- [x] Group threads and filter by provider in the headset and on desktop.
- [x] Open a saved Codex thread from the standalone 480-pixel panel and verify one reply on the same laptop thread.
- [x] Resume a saved Claude Code session when its writer is free. Offer Continue in Claude for a host-reported Remote Control session.
- [x] Include the current view in a message from Room or Cyberspace and preview imported Forge drawings in the standalone composer.
- [x] Route BitBrowser’s Agents page to keyboard dictation and keep the draft for explicit Send. Offer the keyboard after Web Speech fails elsewhere.
- [x] Read replies aloud with distinct local CHIMERA profiles, stop and local browser fallback.
- [x] Send encrypted temporary media from the dedicated client and open a runner export. Require 24-hour retention on both ends.
- [x] Offer native file selection in the full BitBrowser panel. The Dev picker supports Grid and Large previews with explicit selection.
- [x] Show, edit and accept suggested prompts supplied by Codex or Claude. Keep existing drafts intact and require an explicit send.
- [x] Show working and waiting states, a spinner and the tool steps reported by the runner.
- [x] Show a subagent request and its description when the runner reports a delegation.
- [x] Return to sessions on mobile browser Back from a full-screen chat and keep the in-tab draft.
- [x] Offer slash commands based on the active provider, reported model and runner capabilities on the site and in the in-world Agents menu.
- [x] Select a runner-approved model for the next message in a supported conversation.
- [x] Browse earlier pages of eligible local threads and use Show earlier in an open conversation.
- [x] Show each computer's hardware (cores and load, memory, GPUs, disk, toolchains, repositories) and its named jobs, and place a job or a new session on the best one (nswp-agents D346).
- [x] Show an agent's request for a job, a new session or a summary of the computers under its reply; nothing runs until Approve.
- [x] Review the BitRelay roster in BitLogin and verify the signed selection after publication. Tested with disposable identities, including cancellation, stale approvals and changed selections. Live owner acceptance is separate.
- [x] Show the shared backlog by area and status, set its roster (signed here), add items, mark them ready or done, release a claim, and start a session on the best computer with an item handed to it (nswp-agents D348, no keeper).
- [x] Collapse projects by default. Support Recent, unread dots, stars, custom groups and pinned threads or groups.
- [x] Show local message timestamps and distinguish queued, steered and delivered messages.
- [x] Restore queued text and attachment receipts after restart without replaying the send. Keep the runner connected when the next queued turn starts.
- [x] Preserve a failed attachment draft for explicit retry and display upload and delivery state beside the message.
- [x] Several files in one message, up to ten, where the computer’s BitAgents takes them (nswp-agents D406). One file is sent as before, so an older one still takes it.
- [ ] A whole folder as one choice. Wait for what BitBrowser’s picker gives a page.

### Other work

- [x] "Try again" in our own room on a slow phone is no longer answered with "That world sent you somewhere BitPortal doesn't show.": our own page, loaded again in the frame, has as long as any place to come up (`loadedItselfAgain`, src/shell/main.ts; trials/first-moment.mjs).
- [x] Our own places have 15 seconds to come up the first time too, not 4 from the moment their page has loaded; and with no connection it is said that the place didn't load, with "Try again" (`offlineAt`, src/shell/main.ts).
- [ ] "Try again", pressed within 4 seconds of the browser's own error page in the frame, opens the plain room as a page of its own, not Cyberspace. Rare: only on a first arrival by a link, on a line so slow that 25 seconds have passed since they set out. Seen in a trial, the cause not found.
- [x] The doors in your room no longer draw a second surface 4 mm behind their picture, which could flicker through it as the head moves in a headset (`makeDoor`, src/walk/main.ts). Cyberspace's halls have the same two surfaces in the kit: asked of its builder. Not tried on a Quest.
- [x] The page around no longer meets an error when it looks at the room in the very moment its page begins (`placeStands`, src/shared/shell.ts).
- [x] The line said once in somebody else's world ("BitPortal never asks you to sign in or pay inside a world.") no longer lies over the bar's keys: it stands near the top, below what the menu has there, at every size, and its time stands still while a headset is presenting (src/shell/passing-line.ts; trials/line-off-the-bar.mjs).
- [x] The buttons stay still while somebody arrives in Cyberspace: they go straight into its room, once (`oneRoom`, src/walk/one-room.ts; trials/cyberspace-bar-still.mjs).
- [x] A link with a room in it holds in the Room and in Cyberspace alike, over Join, a walk between the two and a refresh, and the bar has all its places from the start (src/walk/link-room.ts; trials/cyberspace-bar-still.mjs).
- [x] The browser's Back takes people out of a world, past the Airlock, to where they came from (`goFrom` with `replace`, src/shared/shell.ts; trials/back-out-of-a-world.mjs). After a world in the whole tab (too slow, refusing the frame, or without a manifest) it leads to the last place that came up (`whereTheyAre`, src/shell/where-they-are.ts), and after Back, Forward and Back again they stand in Cyberspace where they stood. In BitBrowser's headset: the line on `moveWhileHeld` below.
- [x] A page opened in the seconds a new version goes live loads itself again, once in a tab, and goes on to where it was going; only then does it say that it didn't load (`onceMore`, src/opening/once-more.ts; trials/release-while-loading.mjs). Not in a headset's browser or in BitBrowser, where loading again ends the session: there it is "Try again", as before.
- [ ] At a computer (1280×800) the "Full screen" button lies over the top of a door's sign at the end of a walk to it. The name can still be read. Seen live on 2026-12-29.
- [x] The bag, following, reports and the Messages tab ask BitLogin without a window first, in a headset too, as BitAgents does since 820 (`held`, src/shared/session.ts).
- [x] What somebody pressed for goes on by itself after BitLogin's yes, never "press this again": in a headset a button "Step out and allow", a window the browser held back has "Open BitLogin", and nothing is said after "Not now" (`src/shared/one-more-yes.ts`, `src/walk/one-button.ts`).
- [ ] Our own Close asks BitLogin to put its question away (`client.notNow()`), and a yes that came to nothing (`why`: "failed", "unclear") is told apart from a no.
- [x] A door's three questions go out together: the world's announcement on relays, its site's manifest and the operators' lists (`assessDoor`, src/shared/airlock-core.ts). They were asked one after another, so a press waited for their sum, 13.5 s at the worst. In a headset the check begins from the announcement the door was drawn from, and one silent relay holds nothing up once another has sent the world. The operators' lists are still asked at every door.
- [ ] The same check begun as a door is neared, under exactly the rule that already lets its picture load, good for 60 seconds.
- [x] In a headset, the kit's short line and dot on everything a press acts on, in the room, Cyberspace, the Airlock and the computers' page; the old rays are gone (`src/shared/hand-pointer.ts`, `trials/hand-pointer.mjs`).
- [x] A first visit waits for 78 KB of letters, not 273 (`scripts/cut-letters.py`, `src/shared/letters.ts`, `trials/letters.mjs`), and `npm test` holds a limit on letters and on the code asked for before the first step.
- [x] In Cyberspace a tap walks round a corner that isn't floor, and a tap on a far door goes all the way to it (`src/walk/round-corners.ts`, `trials/round-the-corner.mjs`). It stopped there for good before, and with it many people's first visit on a phone.
- [x] From a page's first moment until the room or Cyberspace is drawn, say what is opening: one sign through all three pages of an arrival (`scripts/opening.mjs`, `src/opening/`, `trials/first-moment.mjs`). A link's first visit on a slow phone line was black for 9.7 of 10.3 seconds. The Airlock keeps its own look for now.
- [x] On an upright phone, arrive in Cyberspace with the Feed's first two doors in the picture, and end a walk to a door facing it (`src/walk/arrival-turn.ts`, `trials/facing-the-doors.mjs`).
- [x] Come back from a world to Cyberspace by the door one left, and stand where one stood when the page is loaded again; and in a headset, look the right way however the head is turned on arriving (`src/shared/cyber-back.ts`, `trials/back-by-the-door.mjs`). Not tried in a real headset.
- [x] In a headset, "Chat" and "Post" on the menu's bar open from the BitAgents tab too: the menu goes to its Room tab with the chat beside it. A link in the chat is pressed at a desk (`trials/chat-link.mjs`) and in a headset (`trials/back-keeps-vr.mjs`). (2026-12-26)
- [x] `src/walk/chat-beside-tab.ts` is gone: the kit does this itself (NSWP 2580, in the kit since 0.185.0), and `trials/chat-link.mjs` and `trials/back-keeps-vr.mjs` are green without it. (2026-12-28)
- [x] BitAgents is fetched after the first step into a place, not before it: its tab is there from the start, and the rest comes when the tab is opened, or by itself once the place is in sight (`src/shared/agents-later.ts`, `trials/agents-later.mjs`). The code before the first step went from 1,076 to 976 KB. (2026-12-28)
- [x] A press just beside a menu's button is that button's, and near an open menu the pointer shows the way to it: the room, Cyberspace, the Airlock and the computers' page point by the kit's `createMenuAim`. Every row of the menu, the kit's too, wants an exact press unless it is listed as harmless, by what it is and never by its words (`src/shared/exact-press.ts`, `test/exact-press.test.ts`; `src/shared/hand-pointer.ts`, `trials/hand-pointer.mjs`).
- [x] In a headset, a field of the menu is written in on the menu, which stays, and a key is typed as the trigger goes down (kit 0.182.0; `src/walk/main.ts`, `src/shared/hand-pointer.ts`, `trials/keys-on-the-menu.mjs`).
- [x] In a headset's browser, BitLogin's own window is asked for wide (1140 by 760), by BitLogin's own rule (`src/shared/sign-in-window-size.ts`), with BitLogin bdb69ec vendored.
- [ ] `trials/hand-pointer.mjs` also over the picture library's board, the menu on the forearm with tracked hands, and another person.
- [x] One way to sign out in You, in your own room: "Sign out here and be a guest". The second row, drawn by the page above, did nothing there; the room now also acts on that press if it ever comes (2026-12-22, `src/shell/menu.ts`, `src/walk/you.ts`, `trials/sign-out-row.mjs`).
- [x] In BitBrowser, in a headset, Back from a world whose door was answered in the Airlock's own chamber leads to where they came from (`moveWhileHeld` with `replace`, src/walk/vr-airlock.ts; trials/airlock-vr-go.mjs). Not yet where BitBrowser itself loads the world for `/go/` (a door that names only a Nostr address): that mend is BitBrowser's.
- [x] "Back" to the world they came from, pressed in the room in a headset, keeps VR: checked in the chamber like any door, with the first-time card there (`goBack` and `crossHeld` in `src/walk/main.ts`, `trials/back-keeps-vr.mjs`).
- [x] The same for the frame of a home world of one's own, and for "Go to … with your terminals": both keep VR, with the card in the chamber, and leave for terminals is signed only after Go (`leaveHeld` in `src/walk/main.ts`, `trials/home-keeps-vr.mjs`).
- [x] "Sign In using Phone" is on You again for a guest in a headset. The room hid its own row to make way for the kit's, which kit 0.169.0 took out (`trials/headset-phone-windows.mjs`, a guest).
- [x] Three daily totals from the page that keeps the screen: the first place of a visit, how long it took, and the menu. Only behind the usage switch, and only once the words were shown (`trials/daily-counts.mjs`).
- [x] Blank frames can be read from where people arrive: a few large words, and the rest of the sentence grows in as one comes near. Still to be looked at in a real headset.
- [x] Not signed in, the first blank frame of the room's wall says "Saved doors on another device? Sign in to see them here.", with the sign-in (`src/walk/blank-frames.ts`, `trials/doors-elsewhere.mjs`). A real sign-in in a real headset is still to be looked at.
- [x] After a page of ours failed to load and came up on the second try ("Try again", a release while it loads, a lost connection), Cyberspace stood there with no menu and no bar until a refresh. The menu's end in the page around now keeps the place through its own load (src/shell/whose-word.ts; test/menu-after-again.test.ts says when the kit makes it needless).
- [x] A release keeps the scripts of the ones before it for seven days, so a tab that was open goes on finding its own files (scripts/keep-chunks.mjs, run between the build and the deploy; trials/tab-over-a-release.mjs). Files whose name stays the same are always the newest: a panel of the older version may meet the newer style sheet.
- [x] A file that isn't in the build is no longer kept for a year as "not found": the rules for chunks, fonts and previews name the files that are there (`keepForGood`, scripts/kept-for-good.mjs).
- [x] Changing a world on "Announce a world" keeps what the form doesn't show: its pictures, price, who may enter, where it may be found; and the site's file offered there is the site's own with this world added (`changedEvent` and `manifestFor`, src/shared/publishing.ts, `trials/announce-again.mjs`).
- [x] A world typed again by hand on "Announce a world" no longer loses its description, hashtags or status: what was left out is filled in and shown before anything is published (`filledFrom`, src/shared/publishing.ts, `trials/announce-again.mjs`).
- [ ] "Announce a world" writes `published_at` once the kit has it: the day a world was first announced, kept at every change.
- [x] And three more: how a door's crossing ended, and arriving in the room or Cyberspace, with how long it took. The pages in the frame tell the top page in listed words (`src/shared/tell-outcome.ts`).
- [x] A browser that asks sites not to count: the switch is off, says so, and can be turned on by the visitor's own press (`trials/usage-notice.mjs`, `trials/daily-counts.mjs`).
- [x] How long a visitor waits at a door, from the press until they set off, in steps and by device: only a door gone straight through, and not in BitBrowser yet (`src/shared/door-press.ts`, `trials/door-time.mjs`).
- [x] Two for the doors page: which kinds of shelf are seen, with their size as a step, and how far down a shelf a door is picked. Only a fixed word for the kind leaves the page, never a hashtag or a world (`src/shared/shelf-counts.ts`, `trials/daily-counts.mjs`).
- [x] After a phone sign-in that leaves BitPortal still to be allowed, the room says so back in VR, with the menu up on You where Allow is first. With BitLogin inside VR chosen it had said only "You are … here." (`trials/headset-phone-windows.mjs`, 4 and 4b).
- [x] A tip or a note in progress is kept open: until it is done, a press that would ask anything else at BitLogin says so in a line. A tip whose answer isn't known says to look in the wallet before sending again, and that line stays where they sign out meanwhile (2026-12-22, `src/walk/tip-line.ts`, `src/shared/session.ts`, `stillOpenWords`, `tipPerson`).
- [x] A signed-in visitor whose pass comes a moment after the room was joined is named there by itself, and no longer stands as a guest for the whole visit (`trials/pass-again.mjs`, late).
- [x] Signed in, and named in your own room even where BitLogin is busy or doesn't answer at first: the room says at once that it sees a guest and why, asks again by itself at the kit's times (1, 2, 5, 15 and 40 minutes), and names you where you stand, without a reload. A no, or going about as a guest, is never asked again. BitLogin's frame is made afresh only straight after it didn't answer, and never under a tip, a note or a phone sign-in somebody has open (2026-12-22, `src/walk/pass-again.ts`, `trials/pass-again.mjs`).
- [x] **The chunk-name error names its pattern.** `HASHED` in `scripts/build.mjs` takes only `[A-Za-z0-9_]` before a
  chunk's hash, so an entry named with a hyphen stops the build. That fails safe, but the message should say the pattern
  it expected (the orchestrator, 2026-12-08, merging 413: "if you touch it again"). Done: `HASHED_WORDS` in
  `scripts/kept-for-good.mjs`.
- [x] A door's picture whose loading was cut off is asked for again: BitPortal's own copy, after 4 and then 20 seconds. Before, the door kept its placeholder for the whole visit. A picture that came and was refused, or one kept on somebody else's server, is still asked for once (`src/shared/preview.ts`, `test/preview-again.test.ts`).
- [x] Your computers with none in it yet says what to do in the middle of the page, with the button for it (`trials/computers-first-look.mjs`).
- [x] Saved doors and settings are kept when a relay is slow: a browser believes that an account has no settings note only when every relay of theirs says so. Before, one answer was enough, a stranger's backup relay's too, and a browser new to the account could then send its own few doors as the newest. A relay silent three times over more than a day is no longer waited for (`src/shared/none-there.ts`, `test/sync-shelf.test.ts`).
- [x] Saved doors are joined door by door between a person's browsers, each by its own date, like the computers of Agents: a door missing from a list says nothing, and only taking it off removes it. A browser new to an account never dates its settings as new (`src/shared/dated-list.ts`, `src/shared/sync.ts`, `test/sync.test.ts`, `test/sync-shelf.test.ts`).
- [x] Blocked people are joined one by one as well, and only an unblock lets somebody go; at the same second, the block holds. More saved doors than are kept, from two browsers together: the newest stay, and the Library or the room says once how many were left off.
- [x] The computers for worlds ("Your computers") are joined one by one too: only Forget takes one off.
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
- [x] Between the room and Cyberspace the bar's keys stay where they are: the page says it is still the same one (`again`), and the page around believes it only of the very document that spoke last (`src/shell/whose-word.ts`).
- [x] No test in the menus: "Lobby performance" is gone from the lobby's Settings, with its own code and its sending. Tests and demos get one menu, in the Forge.
- [ ] With no connection, at a door whose next place doesn't come: stay in the room they are leaving and say it in one line. Today that room is cleared after 15 seconds and "didn't load" is said (`offlineAt`, src/shell/main.ts).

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
- [x] In a headset, a line said while Cyberspace's lectern is read hangs over its top edge, not over its words
  (`trials/lectern-kept-clear.mjs`).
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

## BitAgents follow-up
- [x] Start with collapsed projects and groups.
- [x] Star conversations and create personal groups.
- [x] Pin conversations and groups above Recent.
- [x] Show recent activity and unseen replies.
- [x] Tune CHIMERA articulation and check playback.
- [x] A chat archived by hand counts as read, and its “Finished” line goes. A message written while Claude is at work is taken and goes when that turn is over, where its computer has nswp-agents D437 (`trials/agents.mjs --running-turn`). (2026-12-28)
- [x] Where a message is, in three words everywhere: Sent, On your computer, Read; and “Not sure it arrived”. “After this step” and “Right now” show only where both are possible. The page says what BitAgents needs before anybody signs in. (2026-12-28)
- [ ] Deliver replies into every existing session, including when another process owns it. Hold any unverified writer until same-thread delivery is proven.
