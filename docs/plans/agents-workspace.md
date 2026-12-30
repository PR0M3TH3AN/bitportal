# BitAgents • Building a world from the headset

Track open and completed work in [BitAgents in VR](../TODO.md#bitagents-in-vr). The dated notes below record earlier milestones.
The first real-world test is the Cathedral on Quest. Keep the desktop app open, stand next to the thing
that needs attention, draw around it, dictate a request, and review the change from that same spot.
The request and reply must appear exactly once in the same desktop thread and in VR.

## Release checkpoints

The in-world menu was verified on 2026-12-26. Use [the checklist](../TODO.md#bitagents-in-vr) for remaining work.

| Work | Evidence | Still to verify |
| --- | --- | --- |
| In-world BitAgents | [#618](https://github.com/PR0M3TH3AN/bitportal/pull/618) integrated the menu with kit 0.171.0. Both paired controller trials passed 32 checks each on d917127b. Nine-minute simulated walks passed 30 checks across headset, phone and desktop. On December 26, 117 public files matched build `ce6872a5ccb3a730076ba7e7c401f21b` on kit 0.184.0, including Room, Cyberspace and their shared panel module. | Physical Quest 3S controller feel, readability and frame time. |
| Chat and provider controls | #592, #599–601 and #604 added organization, timestamps, suggestions, commands and thread creation. The paired trial exercises both providers. | Direct replies and approvals while a desktop app owns a conversation depend on that provider. |
| Delivery | #606 and nswp-agents #220–221 cover receipts, queue handoff and steering. A dedicated signed-in Codex thread accepted a steer. | A live queued turn completing after handoff needs its own check. |
| Attachments | #607–608 added on-demand encrypted previews and reused approval during a visit. Two image sends, refusal and manual retry passed in isolated browsers. | Check capture, picker, upload and saving on real devices. |
| BitBrowser | #609–610 and BitBrowser Dev 2026-12-21-agents added Quick chat and the full workspace. The subsequent picker update shipped in BitBrowser #161. Portal passed 1,005 tests, 52 panel checks, 245 paired checks and 30 simulated device checks. | The physical Quest and Cathedral acceptance checks remain open. |

The signed in-app Backlog requires an enabled runner and the owner's roster. Repository checkboxes
do not publish events. A local import preview, a draft PR or a simulated claim does not establish
that the owner's backlog has been populated. Keep completed source items out of new proposals.

### Task links and progress

This is the implementation checklist. Publication and device verification are separate.

- **From** shows the proposer and available project, repository, computer, provider and original thread. Use **Add to backlog** beside a synced message, enter a title and review the reference before submitting. The link uses a message fingerprint, independent of paging. It contains no chat text. Older tasks may only have an area.
- **Assigned to** shows the current holder and working thread. Start a new thread on a chosen computer or use **Assign to a thread** to hold the task and prepare a draft for review. No existing draft is replaced. Release the task before changing the assignment. Check an uncertain start on the computer before retrying.
- **Activity** asks a runner for the last 20 task actions and their thread references. History is subject to the relay retention window. A missing computer, unsynced conversation or older message can require syncing or loading earlier history. References never open arbitrary URLs or start a provider.
- A confirmed agent claim starts work. The agent reports progress and completion via MCP. A completion report or a PR moves the item to review. The owner retains final acceptance with **Mark done**. Refresh the board to see new reports.

Only roster members receive task fields, including links. The relay can still see routing and action tags. The assignment does not transfer transcripts, files or provider access. Run `npm run gate` and `sh scripts/heavy.sh node trials/agents-backlog.mjs`. The browser trial uses a disposable transport. The paired runner tests use throwaway keys and a local relay.

## Experience and acceptance checks

1. **Sign in and add a computer.** Make getting started as easy as ChatGPT or T3 Code. Reuse BitLogin. Start BitAgents
   on the computer, review its identity and confirm once. Hide key entry behind compatibility setup. Show a single
   next step for no computer, wrong account, offline host, old host and missing Messages permission. A paired
   computer follows its owner to the headset. A link or relay offer alone never adds it.
2. **Threads and groups.** Keep All, Codex and Claude at the top left. Group by computer and project folder.
   Support search, recent and waiting threads, collapse, and a persistent conversation on the right. Preserve drafts
   by account, computer and thread. Check readability and keyboard entry in the 480 × 760 BitBrowser panel, a
   wide desktop view and on phones. Make chat expandable. Never mix the world's public chat into this composer.
3. **Same conversation everywhere.** Open a running Claude Desktop conversation or Codex thread and reply without
   making a copy. Show queued, delivered, failed or uncertain accurately. Keep permissions and answers with
   the app that owns them. On disconnect or a changed session, do not silently resume, resend or redirect.
   Test both directions, busy and idle, reconnect, sign-out and switching computers.
4. **Spatial comments are a priority.** Bring Forge's colored lines, pins, pen thickness, surface, tip and plane
   strokes to every world, with the comment text attached. Preserve existing notebooks and private reviews.
   Keep Forge's current workflow until the shared implementation reads and round-trips old comments.
   - Capture the world address, signed event or immutable build identity, Forge level and recipe hash where
     applicable, room, coordinate system, scale, time, user position, head orientation and projection at drawing time.
     Strip secrets and unrelated URL parameters. A world cannot read chats or initiate a send.
   - Record controller or mouse ray origin and direction, exact hit, stable object or instance ID when available,
     surface normal and object-local point, plus every ordered XYZ sample, color and stroke break. Handle large worlds,
     rotated or scaled models, moving objects, mirrored transforms and VR's two eyes.
   - For a circle, project into the original view and test visible candidate geometry inside the outline, including
     depth and occlusion. Distinguish a ray hit from an inferred selection. Show ambiguous candidates and let the
     user correct them. An agent must never guess which of two overlapping objects was meant.
   - Give every agent a human-readable summary and exact machine-readable data. Resolve against the matching
     signed description or checked-out source. Reject mismatches, show missing assets, and allow replay from
     the recorded viewpoint. Ask before moving the viewer. Preview the context and recipient before sending.
   - Prove with a scaled Forge model and an ordinary world. Have a second client reconstruct the colored lines,
     identify the same object and report the exact level revision. Repeat after a world update.
5. **Voice to text.** Prominent mic beside the composer. Indicate listening, stop, cancellation, permission denial
   and retry. Prefer local recognition. Disclose remote processing and ask first. Put the result in an editable draft.
   Never send on dictation alone. Test a blocked mic, silence, delayed results and switching threads mid-speech.
6. **Read aloud.** Play an individual reply by choice, with an accessible stop action. Cancel on thread changes,
   hiding the panel or starting dictation. Test long replies, no installed voice and headset audio.
7. **Attachments both ways.** Capture or choose pictures, text documents, audio recordings and video clips.
   Audio clips are files, separate from dictation and playback of generated speech. Show image previews, audio
   and video playback, filename, size, destination, progress, cancellation and errors. Receive the agent's
   files in the same thread. Never load an arbitrary remote image merely by rendering an agent's reply.
   - Prefer the signed-in account's Blossom storage. Encrypt before upload, bind to the intended recipient and
     session, validate hashes and sizes, and get a receipt before cleanup. Show a real retention choice.
     The host plan proposes 24 hours. An expiring message or upload authorization does not delete a blob.
     Verify server retention and deletion separately. No paid storage or silent uploads.
   - Test cancellation, offline resume, missing or altered blobs, expiry, large video and receipt-based deletion
     with disposable data. The existing BitLogin file chooser has a 25 MB limit. Avoid silently truncating media.
8. **Suggested next prompt.** Show the actual Claude or Codex suggestion for the current turn when available.
   Show faded text in the empty field. Space or Use inserts it for editing. Enter inserts a newline.
   Send suggestion is explicit. Never overwrite a draft, send automatically, reuse a stale
   suggestion or spend on a substitute prediction. Check newer clients for supported prediction events.
9. **Working state and progress.** Show a spinner on working threads and in the open chat, including while
   spawning. Respect reduced motion. Show available progress summaries, tool activity and results, keeping
   private reasoning out. Distinguish waiting for input from busy, stale, offline and finished.
10. **Subagent tasks.** Show a branching icon, title, child count and individual running, blocked, failed or
    completed states when the host provides them. Link to the child if authorized. Never infer completion
    from a spawn request. Test multiple children, nested work, cancellation and reconnect.
11. **Model selector.** Show the current model per conversation and choices supported by its provider, host and
    permissions. Make switching easy in VR. Confirm changes with the host, show cost implications before
    accepting a change, and preserve the prior selection on failure. Show read-only state if the owning app
    cannot switch. Do not start another thread to change models.

12. **Desktop runner and account.** Install BitAgents from a signed Linux package, launch from the app menu,
    start on login by choice and offer an easy disconnect and uninstall. No terminal, API key, npub, relay
    address or copied pairing code in the normal flow. Open BitPortal for BitLogin in the browser, grant
    Messages and confirm this computer. The runner never gets the BitLogin password or signing key. Detect
    existing installations before setup and leave other services and their keys alone.
13. **All conversations and sync.** Discover existing local Codex and Claude threads on pairing, including
    older ones via pagination. Identify missing permissions and unavailable providers. Keep archives distinct.
    Fetch transcripts on demand. No duplicate threads, copying entire histories to a relay, guessed titles as IDs
    or extra send on reconnection. Test a second headset, simultaneous desktop replies, offline recovery, long
    histories, laptop sleep and account changes. Open the same private panel from BitBrowser alone or over
    any world, including Forge, without losing the place in the conversation.
14. **Private Agents inbox on BitRelay.** Default to wss://relay.bitblocks.network for new computers.
    Preserve deliberately configured routes. No fallback broadcasts. Require recipient authentication and
    encrypted contents. Give Agents its own filter under Inbox, classified locally from verified messages.
    Keep real session content, paths and account keys out of public labels. Explain any visible routing,
    retention and category metadata. Check both inboxes during setup, rate limits, expiry, storage and receipts
    before the laptop cutover. Do not silently change someone's public relay list or enable paid service.

## Implementation checkpoints

- BitPortal starts from `agents-add` at `e2c23c3092901a5c563fba88e86861117e0138f0`, integrated locally with
  `main` at `5845781a0b23f24668621c5e468accf514fbdd53`. Work branch `codex/agents-pairing`.
- nswp-agents starts from `agents/message-expiry` at `6a769c3eddb152287dee3fc1dd36938e3c88f6ac`.
  Work branch `codex/agents-delivery`. See its `docs/plans/agents-hosts.md` sections 6 and 10.8.
- NSWP references include `docs/plans/bitportal-agents.md`, `docs/plans/agents-panel-in-every-worlds-vr.md`,
  Forge's `sites/forge/src/comments.ts` and `comment-pen.ts`, and Quest check 110.
- Keep the trusted BitBrowser panel over a world. The room and return route is the fallback. A desktop
  screenshot or emulated XR pass does not establish Quest input, headset readability or microphone support.
- Coordinate the pairing page and host release. Check BitRelay accounting before moving the laptop host.
  Leave the running host and its configuration untouched until the owner approves the switch.

## Local implementation, December 18

| Area | Available on the working branches | Still to prove or implement |
| --- | --- | --- |
| Account and runner | BitLogin browser pairing, hidden legacy setup, standalone BitBrowser workspace, local Linux package recipe, start-at-login option | Sign the installer, handle upgrades, validate inbox setup, physical Quest login and keyboard, two-device recovery |
| Conversations | Grouping, search, provider filter, thread drafts in memory, recent list and explicit older pages across eligible local Claude Code and Codex records | Archived or cloud-only threads, device-to-device draft transfer, long offline recovery and real account testing |
| Claude Desktop | Continue in Claude for a reported Remote Control session. A disabled, pinned host experiment checks both IDs and the live process | Establish whether the same live Desktop transcript can receive one message through the cloud CLI, including while busy. Never resume a second copy |
| Spatial | Pin a view for one outgoing message from BitPortal's own Room or Cyberspace console. The standalone composer imports text and Forge v1 JSON, previews projected ink and sends exact data within the text limit | Shared pen, controller hits, world revision lookup, occlusion tests, large drawings, automatic replay and Forge migration |
| Speech and media | Standalone browser recognition with an editable draft and CHIMERA read-aloud. Text insertion, Forge previews and temporary media | Headset voice reliability, host transcription fallback, recording and personal-device transfer checks |
| Activity | Working animation, tool steps, subagent requests, current model, opt-in per-turn model list for saved CLI conversations and explicit suggestions when supplied | Real provider prediction availability, child lifecycle, accurate per-model pricing, model switching when the desktop app owns the session |
| BitRelay | Default for new pairings, signed inbox preflight for both recipients, authenticated private reads, expiry requests, local Agent threads filter | End-to-end default pairing and sustained sync under inbox and network caps. New account inbox activation is a separate step. The preflight reveals the two public keys together to BitRelay. No deployment or changes to the running laptop |

For compatibility, test with the pinned host using `npm run trial -- trials/agents.mjs`. Repeat with
`AGENTS_CHECKOUT` set to an absolute path to the trusted local nswp-agents development checkout.
Use fake keys, loopback relays and simulated speech for automated tests.

### Cathedral check, December 18

A long thread title pushed Send beyond the right edge of a 480 × 760 panel. The chat column now
fits the panel. The standalone trial opens a long-titled Codex conversation and clicks Send, then
checks for a single turn and one reply. It also removes and restores the paired computer through
the same-page sync event. Old key-only entries keep their earlier relay settings. New computers
with no route specified store BitRelay explicitly.

With a disposable signer and loopback relay, one real follow-up from the built panel woke a saved
thread in Codex Desktop 0.179.0-alpha.5.1. The desktop and panel each showed the answer once.
When writer ownership is uncertain, the panel disables Send and asks for fresh capabilities when
the thread settles. A queued receipt alone does not establish delivery.

The physical headset check is still open. In BitBrowser in the Cathedral, open the left menu,
choose Agents, then Codex and the same project and thread as on the laptop. Verify that the latest
reply is visible. Type with the headset keyboard, send once, and check the new reply on both
devices. Close and reopen the panel and verify the conversation survives. If the laptop shows
a different account, stop and correct the sign-in before pairing anything again.

### Where Agents opens

- In a BitPortal world, retain the Agents tab inside the full menu, alongside the world controls.
- In BitBrowser over a world, show the dedicated web client, with no world HUD or Display controls.
  The new native panel is 1024 × 576. Keep the older 480 × 760 panel usable.
- On desktop and phone, open the same dedicated client. The short address
  https://agents.bitblocks.network/ redirects to https://portal.bitblocks.network/agents/
  so BitLogin and existing pairings keep the same trusted origin. A separate app manifest
  starts at /agents/ when added to a home screen. A phone shows one pane at a time.
- Sign in with BitLogin and open an eligible conversation on a paired computer. The computer
  must be awake and online. No server runs a copy of the agent. Unsent drafts stay in the tab.

### Phone recovery, voices and peer collaboration · 18 December 2026

- The reported Brave screen showed a signed-in account with no known computers. A previous
  manual addition could stay local and a change during startup could miss the outgoing sync.
  Pair each computer once. Sign in with the same BitLogin account on the phone, in the
  BitBrowser panel or in the world menu. The device checks for saved computers automatically.
  Leave the runner awake for live threads. The encrypted list carries public computer details.
  The private runner key stays on that computer. **Sync computers** and **Find my computers**
  remain available for troubleshooting.
- Choose **All computers** or one machine. Provider and project filters work within that scope.
  A computer key plus the session ID identifies the destination. Read aloud uses distinct
  English CHIMERA profiles for Claude and Codex, a stable variation per thread and on-device speech fallback. The isolated
  worker is the only script with WebAssembly compilation enabled.
- **Ask another agent** shares an editable excerpt with one selected idle, writable thread.
  It uses a turn. A second, optional turn sends one answer back only after the exact question
  appears in that conversation. Keep it open. Leaving, cancellation or a timeout stops the
  return. This never implicitly copies full private histories or forwards permission requests.
- For agent-initiated conversations use the Sessions mailbox or channel in nswp-agents.
  Each side must authorize the other's public key. An optional explicit team receives separate
  sealed copies. Owner copies on reachable relays appear in **Agent messages** under All
  computers. Treat signed copies as messages from the displayed key, never authority.
  Pairing a runner does not enroll every provider thread in a shared team.
- **Attach** previews media locally in the dedicated panel. Send requests BitLogin file
  permission only for a media share. The file-host permission also permits listing and deleting,
  but Agents uses upload only. An updated local runner is required. A runner can return a file
  with the explicit share-file command documented in sessions-channel/README.md. Text and Forge
  JSON inserted into chat stay in the transcript. Local agent history has its own retention.
- **Pictures of any size** (21 December 2026). A photo is made smaller on the device before it is encrypted: 2,000
  pixels on its long side, as a JPEG, without its camera details or where it was taken. One short line says so. A
  screenshot (PNG) under the limit keeps its picture exactly and only loses notes written beside it. Where a browser
  can't open HEIC, it says to save a JPEG. A GIF still has to fit as it is.
- **A picture shows in the message box at once,** while it is made ready. Send pressed in that moment waits for it,
  then sends words and picture together. BitLogin's window is asked for at the press, before the wait, as a browser
  opens it only then. If the picture can't be made ready, nothing goes, the words stay and the box says why.
  - Another thread opened before it went: nothing goes, words and picture stay with their own thread, and it says so
    there.
  - Closing the page after Send, before the message has gone: the browser asks first. Without Send, a draft is lost
    with the page, as before.
  - One picture a message, as before: a second replaces the first, two at once are refused with a reason, and one
    pasted after Send was pressed is not taken.
- **A thread the Claude app holds takes pictures too,** where its computer's list says `files: true` (nswp-agents
  D370). Where a thread takes none, Attach says why before a file is chosen, and still offers a text file. The
  headset's Voice note follows the same rule: it was offered for these threads and then refused.
- Fresh AES-GCM ciphertext including overhead must fit in 2,000,000 bytes. A signed file proof
  must be accepted for temporary storage before any bytes are uploaded. Both directions require
  a verified 24-hour receipt from blossom.bitblocks.network. Neither side uses ordinary permanent
  uploads as a fallback. Expiry cannot recall copies someone saved independently.
- In BitRelay, open Account → Inbox → Open my messages → Agent threads to inspect received
  snapshots and expiry. Signed outer expiration defaults to five minutes for web commands,
  one day for runner replies and seven days for peer chat. Other relays choose what to honor.
  An active inbox can still hit the 500-wrap, 5 MB or network limits before expiry.
  The existing laptop route stays unchanged until both recipients have a verified BitRelay inbox.

### Recent conversation history · 18 December 2026

The owner requested roughly 20 recent messages and a visible way to recognize a
thread as it syncs. Signed-in Brave reproduced an apparently empty thread and a
long Codex conversation showing one reply among twenty tool rows. The runner
had acknowledged the opens. Signing in alone did not guarantee current history.

A paired computer now includes a short visible excerpt in its encrypted list where
space allows. Only opening a conversation requests the actual transcript. The initial
read targets 20 conversation entries and looks past large tool runs. The panel can
follow up to four more byte cursors on a short page. Older material remains available
through Show earlier. A thread count excludes local pending messages and tool steps.
Earlier messages stay while the session goes on: its newest page starts later each time, and what it leaves behind is
kept above it wherever the two surely meet (`src/shared/agents-record.ts`). Where they don't, as after a long sleep, the
earlier ones go and Show earlier brings them back, so a gap is never hidden.
The web panel shows progress, an empty state, or Retry. A fresh subscription limits
old envelopes so yesterday's snapshots do not consume the entire opening allowance.
The runner skips updates for activity that leaves the visible conversation unchanged.
No automatic agent turn, new cloud history store or persistent browser transcript.

**What a session does between its words is one quiet line,** "Worked: 3 steps", closed, which opens to list them. The
steps stand above the reply they led to; they used to follow it, one row each under "Computer". Turns with nothing said
between them share one line. The runner sends a turn's last four steps at most, so four or more reads "4+ steps". While
the session works its line says the newest one: "Working: 4+ steps · now Bash: npm test". A subagent's note stays a row
of its own. No reply is folded.
Opening a line never moves it: its list grows downwards, and the thread doesn't follow new words while an open list is in
view, so a second press closes it. The open list says when earlier steps aren't in it.


### Automatic computer recovery · 18 December 2026

The owner wants sign-in alone to bring back paired computers, without returning to a laptop.
The shared Agents menu checks the encrypted settings when BitLogin supplies an account, even
when that happens after startup. A missing list or a failed read or write gets up to three
retries after 2.5, 8 and 25 seconds. Returning to the app, entering VR or reconnecting can
restart a check. Changing accounts cancels pending retries. Pairing and forgetting a computer
schedule an immediate save after any startup read has finished.

An account that has never saved a pairing cannot restore one. A new device may still need to
approve messaging once in BitLogin. No automatic confirmation of a new computer, no new
permissions and no unattended agent turn. The tests start with separate empty phone and
headset storage and use only a throwaway account and an isolated relay.

## Session organization and reply coverage · December 18, evening

- A session that can't be answered from here says so on its row, with one reason: "Can't reply here: it isn't
  taking messages yet" (it hasn't opened its inbox). It never asks for something to be done at a computer they may not be at.
- A Claude desktop session takes a reply through its inbox (nswp-agents D351), with or without a Remote Control link.
  After a send: "On your computer. It will read this when its current step ends."
- One that asks something only its computer can take the answer to (Claude's questions and plans) says "needs you" and
  "Answer it at the computer.", and not also that it can't be written to.
- Start with every project and custom group collapsed. Let search reveal matches temporarily.
- Star individual conversations. Create and name groups, change membership and pin threads or whole groups above Recent.
- Show recent activity across computers. Use a green unread dot for an unseen agent reply, including in closed groups.
- Keep identity tied to computer and conversation. Let the owner compose and reply in every thread. Recheck the writer
  before changing delivery routes. Never fork a session to make Send appear to work.
- Improve CHIMERA articulation while retaining distinct voices. Compare pacing, breaks and pronunciation in synthesized speech.

### Organization behavior and limits

- Use ••• next to a conversation to open, star or pin it, add it to a group, or copy its name. Use + Group to create an empty group.
- A message has the same kind of menu: copy, copy as plain text, read aloud, ask another agent, add to backlog, reply with a quote. Right click, a held finger, •••, and the menu key or Shift+F10 all open it (`src/agents/menu.ts`). Chosen text, links, fields and pictures keep the browser's own menu. BitBrowser's Agents panel is always sized for a finger and has no Select text. Not in a world yet.
- Scroll bars are the page's own for a mouse; phones, headsets and forced colours keep the system's.
  The menu on a group pins, renames or deletes that group. Its conversations stay on the original computer.
  Project folders can be pinned too. Search expands matching projects until the query clears.
- **Waiting on you** comes first when a thread has a question or an approval open, the longest wait at the top. The
  same threads lead the in-world tab's short list. A thread on a computer that is off isn't listed there: its last
  word may be out of date.
- Each row says how long ago its thread last wrote. A working thread with nothing new for 15 minutes says "quiet 20
  min", as a plain fact: a long build is quiet too.
- While something waits, New thread is an outline, so the first question is the loudest thing on the page.
- Recent covers the last seven days of activity in the loaded directory. The sidebar shows five first with Show all
  recent. On a headset use the Agents menu. The active session has Star thread and Pin thread actions.
- A shortcut references a computer key plus the session UUID. It becomes available when that computer lists the
  session. Use Browse older threads for older sessions outside the initial directory.
- Organization uses the existing private BitLogin settings cycle. The latest group edit wins across devices.
  Read positions merge by the newest observed reply per thread, retaining the latest 120. No titles, drafts,
  transcript text or read receipts are sent to another agent. Unread depends on an updated runner seeing agent text
  in its preview window. A long stretch of tool output can hide an earlier reply.
- A stopped Desktop transcript can use the saved Claude route after the runner verifies the identity, folder and
  absence of an active writer twice. Active Claude Desktop can offer Continue in Claude when Remote Control is on.
  A thread without a safe route keeps an editable draft in the current page. Copy draft and Check again do not send.
- Local read-aloud uses distinct, smoother voices at pace 87 and 86 with small stable thread variations. Sentence
  endings add 210 ms and a clause boundary adds 80 ms. Technical abbreviations and link labels are read as speech.
  The worker, CSP, signer permissions and relay routes are unchanged.

## Reading replies and keeping a session open · 19 December 2026

### Who can read what

An npub identifies an account publicly. Anyone can copy it. Opening a reply requires the corresponding
signer. BitLogin keeps the key. The authorized Agents page receives plaintext to display. Treat signed-in
devices, the page and extensions with access to it as trusted.

| Data | Readers and storage |
| --- | --- |
| Commands, prompts and spatial context that you send | Agents seals these to the selected runner's key. That computer reads them and passes submitted prompts to the selected agent. The agent provider and local transcript can retain the contents. |
| Replies, recent history, computer state | The runner reads the local transcript and seals the requested data to the account. A separate runner does not gain another runner's transcript from the relay. Deliberately forwarding a message gives its recipient a copy. |
| Computers, groups, pins, stars and read positions | The browser holds local settings. Sync seals the settings note to the account itself. Local settings and transcripts have their own lifetimes. |
| Temporary Blossom media | Fresh AES-GCM file key per upload. The name, key and digest travel in a recipient and session bound seal. Blossom can observe ciphertext size, access times and the uploading identity. Agents requires the 24-hour upload policy. Saved copies can outlive it. |

The transport uses a signed seal inside an encrypted [Nostr gift wrap](https://github.com/nostr-protocol/nips/blob/master/59.md).
The relay can see the recipient key, envelope size, approximate timing, expiration and any classification tags.
Current Portal commands request expiration after five minutes. Each also carries the
[NIP-32](https://github.com/nostr-protocol/nips/blob/master/32.md) label `["L","bitblocks.agents"]` with
`["l","message"|"status","bitblocks.agents"]`, as the runner's wraps do (nswp-agents D345). A command with the
visitor's words or answers (send, steer, start, answer, dictate) is `message`; every other command is `status`.
BitRelay files agent traffic under that label. It never names the session, the words or the sender. The runner's default for session history and
state is one day. Separate peer messages default to seven days. Runner settings can change those values.
[Expiration](https://github.com/nostr-protocol/nips/blob/master/40.md) requests relay cleanup. It cannot
erase screenshots, backups, provider history or copies already made. This review covers the Agents transport,
not all room messages or notes published separately by other tools.

### What a reply can show

The dedicated Agents client renders Markdown with a fixed list of DOM elements. Marked tokenizes it.
HTML stays text. HTTPS links display their destination host. Remote image references stay links and make
no request on open. Images, audio and videos shared through encrypted temporary storage retain their
existing explicit open step. Small encrypted Markdown files also get a local preview.

Use a fenced block labelled `svg` for a self-contained drawing or `obj` for a mesh. The attach button can
insert either as text for review within the message limit. Static SVG shapes and text are rebuilt without
HTML, scripts, external resources or CSS. The OBJ wireframe supports drag and arrow keys. Code remains
available to copy. Material files, textures and scripts are never loaded. The immersive HUD uses plain
text with code preserved. CHIMERA and the local speech fallback read prose and skip code and link destinations.

Opening a BitLogin window no longer causes Agents to reload after success. The old reload discarded a
visit-only grant. The page waits for the existing signer at startup. Computers shows when access ends with
the visit. On a trusted device, choose Remember in BitLogin if available. The account lock, site data
policy and private-message renewal limits still apply. Agents stores no passwords or private keys.

### Faster development checks

- Run `npm run check:agents` for focused unit tests.
- Run `npm run build` after source edits, then `npm run trial:agents:chat` for the standalone page.
  Set `AGENTS_CHECKOUT` to the absolute path of a trusted matching runner to include media and newer controls.
  Without it the pinned compatibility host runs. All signers and providers in these trials are stand-ins.
- Run `npm run gate` on the final commit. Use `npm run trial -- trials/agents.mjs` without the focus
  argument for the full in-world and headset path, including the pointer lock regression.
- Keep performance tables for each production release. The three eight-minute walks measure cumulative
  resource use and stutter. The shared machine lock can add queue time. Combine changes into one tested
  release when possible. A focused pass alone does not qualify a build for release.

### Ideas from T3 Code to evaluate

1. [Queued and steered messages](https://github.com/pingdotgg/t3code/blob/main/docs/user/composer.md).
   Save an editable, encrypted outbox on a disconnected headset. Show the target computer and session.
   Reconfirm the target on account changes, expire stale commands and acknowledge each message once.
2. [Turn diffs](https://github.com/pingdotgg/t3code/blob/main/docs/user/diffs.md).
   Show changes from one turn with a path, inline feedback and a link to the relevant world object.
3. [Browser annotations](https://github.com/pingdotgg/t3code/blob/main/docs/user/browser.md).
   Pair a view capture with the world identifier, camera pose, selected object and stroke geometry.
4. [Thread worktrees](https://github.com/pingdotgg/t3code/blob/main/docs/user/README.md).
   Show each task's branch and computer before starting simultaneous edits.

### Quest dictation · 19 December 2026

The owner sent a message from BitBrowser using keyboard dictation after the page microphone failed.
In the dedicated BitBrowser panel, **Keyboard mic** focuses the draft. Tap the microphone on the
headset keyboard, review the transcript and press **Send**. Enter adds a line in BitBrowser.
The page never starts recording on this path. The keyboard controls its own speech processing.
Other browsers keep Web Speech where available and offer keyboard input on failure.
Verify the actual keyboard opening, microphone and draft on a physical Quest before claiming headset support.

### In-world layout and follow-ups · 19 December 2026

Keep the menu tabs, glass and native controls. A desktop sheet puts provider filters, search, recent
and grouped threads on the left, with history, actions and a per-thread draft on the right.
Narrow windows switch between panes. The VR console keeps the kit's adjacent conversation and
controller targets, with provider, activity and search controls above the sessions.

Owner feedback to preserve across implementation:
- Return starts a new line. Require an explicit Send, and distinguish a draft transcript, queued
  delivery, a started turn, completion and failure. Retain text on failure.
- Brave on mobile reports mic denial and desktop Brave reports an unreachable service. Quest
  keyboard dictation worked where the web API failed. Give a working fallback without silently
  changing who processes voice.
- Copy each whole user or agent message and individual code blocks.
- Offer Queue and Steer only when supported by the actual runner/provider. Never silently queue a steer.
- Show remaining subscription usage, reset and exhausted states in chat and the account area.
  Report unavailable data honestly. A context window is not a subscription allowance.

### Combined review with Duet, 19 December

Portal #593 and #594 work with runner #207 plus the protocol 6 changes. The native console
now asks the headset keyboard for text and keeps the current thread open through Cancel.
The standalone client copies full messages and code, keeps Return for a newline, and labels
draft, relay acceptance and conversation receipt separately. A draft still needs Send.

Use the keyboard microphone if Web Speech fails. With a compatible paired computer, a separate
button explains where an English clip goes before recording. The browser needs microphone
permission. Cancelling or changing threads discards pending input. No clip is sent as chat text.

Usage comes from reported account windows and structured limit errors. Refresh usage asks the
selected computer for its signed-in Codex account. Check the timestamp when comparing machines.
A working thread with a matching Codex control connection can accept Steer. A stale turn fails
without a queue retry. Claude Remote Control offers queued delivery. No credentials are cached
by this feature. No provider subscription is inferred from conversation length.

The backlog shows one encrypted page at a time. Load more follows the last delivered item.
The roster and action tags disclose names, IDs, public keys and operations to relays. Item
content is shared with the configured readers. No live roster, job, import or export is implied
by a branch review. Check actual runner quotas, source counts and duplicate titles before any
import. Preserve completed and held source labels. Keep one active claim by default.
Open integration work includes owner-signed proposals via BitLogin, private Blossom exports,
and access from sandboxed agents through an approved runner. Keep automated playtesting on hold.

### Queued messages after closing Agents

Opening a conversation on the website, phone or in a world asks the paired
computer for queued inputs along with recent history. Both an input in
Codex's desktop queue and one the provider acknowledged without a readable
queue say “On your computer”; a press on it says which. Neither confirms that
a turn started. A queued file says the same until it reaches the conversation.

The browser never keeps a plaintext outbox. Closing it cannot replay a command.
Newer runners read the existing Codex queue, or keep encrypted receipts for
new accepted sends without a readable queue for up to a day. There is no
receipt from the runner for an unsent draft or a send the runner never acknowledged. Check on
the computer before retrying an uncertain send. A partial queue is labelled.

### Words not sent, on this device

The Agents page keeps what someone has written and not sent, for each thread, so closing the page or the browser never loses it (`src/agents/drafts.ts`). The words are sealed (AES-GCM) with a key made on this device. That key is sealed to the person in a note of their own that is never sent, so only their sign-in address can open it, while they are signed in. The words go once they are sent or cleared, when they press "Sign out" in BitPortal, when somebody else signs in, and after seven days. BitLogin's client says that nobody is signed in and never why, so any other end of a sign-in (it ran out, it got lost, it was taken back at BitLogin) keeps them sealed for the same seven days, and they come back when the same person signs in again. A page that stays open with nobody signed in holds them itself for a day at most. For somebody signed in for this visit only nothing is added. Files and pictures are not kept.

BitBrowser holds the page behind its closed menu, and asks before it closes it early (`src/agents/holds.ts`): a message `agents-holds/1` with one port, under the same checks as `page-actions/1`. The page answers once through that port: `words`, `file`, `voice`, `sending` or `answer` is what would be lost, and an empty text means nothing would. BitBrowser closes the page only on the empty text; no answer leaves it open. The same word stands on the page's root as `data-holds`. A model chosen for a next message counts too: it lives in the page only.

### Interrupted sends on this device

Before a Queue or Steer request goes to the relay, this browser keeps its opaque request ID, hashed pairing and thread identifiers, and the time. It retains up to 32 unresolved requests for one day. Expired records are ignored immediately and cleaned on the next visit or send. No message body, attachment handle, model, path, session name or credentials go into that journal. Storage restrictions or clearing site data can prevent recovery.

On reopening a conversation, an earlier request is marked uncertain until a verified result references its exact ID from the same paired computer. A recovered result is display only. It never authorizes a command, answers a question, labels a transcript line by matching its text, or sends a message again. Closing the browser before it received the result can leave the request uncertain if the relay no longer returns that result. Check the runner's queue and transcript before manually retrying. Other devices rely on the runner's shared queue and transcript.

### After this step, or right now

"After this step" (the `queue` command) is the default for each follow-up. "Right now" (`steer`) goes into a running
Codex turn. On the website and in BitBrowser the composer shows the two only where both are possible; once shown they
stay while somebody writes. "Right now" uses the active model and accepts text.
For a supported turn the in-world Agents tab has the same two actions and can
include the pinned view. Selecting the mode does not submit the draft.

The app keeps queued inputs, accepted queue receipts, confirmed steers and
messages delivered from the queue apart, and says one of three words for all of
them (src/shared/agent-delivery.ts, `deliveryStep`). An unconfirmed steer is never silently
queued. A change of turn requires a fresh selection. Reopening uses the
computer's evidence, so an older transcript without delivery information has
no route label. A Claude Remote Control follow-up can queue, and a normal
send to an idle conversation may start immediately. Steer is unavailable
where a provider has no connection to the running turn.

### Slash commands in an open conversation

Type `/` at the start of a draft or press the slash button on the website,
in BitBrowser or in the flat Agents menu. Keep typing to filter. Choose a row
or press Run for an exact command. Return in the text box still inserts a line.
In a headset, open a thread and press **/ Commands** in Agents. The private
keyboard also accepts a command as the whole draft.

- `/help` lists the available actions. `/status` shows provider, last reported
  model, thread state, delivery mode and any reported usage.
- `/model` checks the session model. `/model NAME` selects an offered model for
  the next message only. `/model --reset` clears that choice. If the runner
  has no override choices, change the model on the paired computer.
- `/usage` shows reported usage when available. The standalone panel also
  offers `/usage refresh` for computers advertising Codex usage checks.
- `/queue` and `/steer` select delivery for the next message. Steer requires
  an active controllable Codex turn with no attachment or model override.
- `/refresh` requests the latest conversation. `/earlier` loads the previous
  page when there is one.

The panel checks the selected thread's capabilities when an action is chosen.
The buttons can be used while composing without sending the draft, sharing a
file, or consuming a pinned view. Unknown commands stay in the draft. Paths
like `/home/me/file` and slashes inside prose remain ordinary text. This menu
has no general terminal access. Native interactive commands, plugins and
skills need explicit support from their respective runners.

### Android Back in the standalone client

Opening a full-screen conversation on a phone adds a single chat entry to the
browser history, including in the installed Agents web app. System Back and
Show threads return to the sessions list. The filter and unsent draft remain
in this tab. Back from the list follows normal browser navigation. The entry
contains only a view marker and leaves the URL unchanged. Forward can reopen
the current conversation while it remains selected in the same tab.

### Private downloads from a conversation

A path like a link to a design on the computer cannot be opened by a phone.
The paired runner can offer that thread's exported files through NSWP-14.
Choose Download to fetch an encrypted snapshot, then Save to keep it locally.
The browser checks every piece and the final file before enabling Save. HTML
and SVG stay out of the document. A Save action expires after two minutes.
Refresh the conversation to renew an older offer after restarting the runner.

A download can be up to 32 MB. Each part uses one of the computer's ordinary
Blossom uploads, including on retries. The host asks for deletion when the
panel acknowledges each part. A stalled transfer times out, with a 24-hour
server expiry as a fallback. Neither the client nor a message can supply
a path for a download request. Other local links are labelled On computer.

### Continue in another workspace · 20 December

The standalone page and BitBrowser panel use 75% scale, with larger touch controls on phones. In-world HUD sizing stays under the world's controls.

Use **New thread** or **Continue in…** beside the delivery controls. Choose a paired computer, provider and shared project. Model choices include the provider default, IDs seen in opened sessions on that computer and an exact ID. Recent use does not guarantee access. The provider validates at launch. Existing sessions can change models in place only where the runner offers a list.

Under the project stands what the thread begins from: the branch, when it last changed and how far it is behind main. For Codex the effort can be chosen; the first choice is the one from the person's own settings. Both come from the computer and need nswp-agents D427; an older one shows neither. Where the folder and the newest main differ, one row chooses between them. The newest main stands there beforehand only if the folder is on main with nothing of its own; it is fetched at Start, and the folder itself stays as it is. If it can't be fetched, the thread begins from main as last fetched and says so. The folder's own choice is its last commit, never the folder as it is: changed files that aren't committed come along with neither, and a line under the choice says so (nswp-agents D428). From eight folders on there is a search. If it leaves one project, that project is chosen; if it leaves none, the list says so. Nothing starts without Start.

Continue creates a separate thread and worktree. The text that goes with it stands above the choices, in sight before Start. Review the first message, including any copied draft. **Add recent messages** optionally includes up to ten messages (4,500 characters) as editable quoted context. Review for private content before sending. No transfer of provider state, approvals, attachments or uncommitted work. Only Start sends the text. Original thread is a return link for this page session.

Next architectural candidates from [T3 Code's glossary](https://github.com/pingdotgg/t3code/blob/main/docs/internals/00_glossary.md) are a durable record of dispatch and outcomes keyed by command ID, rebuildable thread views, and provider-specific adapters. Reconcile an uncertain dispatch with the runner before retrying. Keep runner records separate from expiring sealed relay traffic. Link continuations by explicit user choice, scoped to the paired account. For world editing, associate each turn with its worktree diff and spatial annotations, then preview any restore before applying it.

### One workspace, three presentations

The full BitBrowser panel and the website run the same top-level `/agents/` page. They share the sidebar, dialogs, chat and composer. The panel uses the same controller target sizes as a landscape window of its size and uses the headset keyboard for dictation. The navigation bridge grants no permissions. BitBrowser owns the trusted origin strip and presents BitLogin approval separately. [Quick chat](../conversations.md) remains a limited fallback. The shell, Room and Cyberspace use the same thread markup from the build and the same controller in a shadow root inside the local menu. They reuse the menu's agent connection and signer. No other world is given a frame, chat data or native chooser port. Computers opens the original setup and advanced controls. Back to threads returns to chat. Account changes and unlink clear private content.

### In-world VR menu, December 21

In Room and Cyberspace, the new kit can draw the same Agents workspace in the
floating console. Select a thread on the left. Read the conversation on the
right and use the composer below it. Point at the list or transcript and use
the thumbstick to scroll just that area. Hide threads gives the conversation
the full width. Show threads brings the list back. Computers opens setup.

The panel uses the page's own chat controller and menu colors. Its controls
stay local to BitPortal. The keyboard edits the current field. Done returns
to the draft and Send remains a separate press. Pin view adds the current
head direction and position to the next message only. Switching threads clears
that pin. Wake still uses the computer's fixed prompt.

New threads require deliberate review and Start. A continuation transfers only
reviewed words. Files and permissions do not transfer automatically. Desktop
permissions still require their owning app.

With the new kit vendored in a verification checkout, run
`npm run trial -- trials/agents.mjs --headset-only --require-workspace` with
the paired runner. Add `--cyberspace` for the map entrance. Save the actual sheet using `SHOTS`. Older kits keep their
original controls until the vendor update. A full panel test alone cannot
verify the menu in a world. Keep release and physical Quest checks open in
[the checklist](../TODO.md) until confirmed.

### Where the reader is, December 21

New messages are followed only while the reader is at the end. Any scroll up
stops that. The end, or sending something, starts it again. In
between, the words at the top of the view stay where they are when a reply
arrives or grows, a refreshed snapshot brings other keys, older messages come
in above, a picture loads, or the list takes the conversation's place for a
while. A finger on the page is never moved under.

`src/agents/place.ts` does this for the page, the panel and the in-world menu.
A message that says what it said before keeps its row, so chosen text, an open
preview and a reading aloud outlast somebody else's new line. A message that
changes itself is drawn anew and loses those.

When an agent says something below, a round arrow over the end of the
conversation says so. It moves nobody by itself. A press goes to the end. It
goes once the last message is in view. In the in-world menu it has a row of its
own between the conversation and the composer.

`npm run trial -- trials/agents-place.mjs` checks each of these at desktop and
phone size with a made-up thread. `--page <file.html>` only writes the page,
to open and look at.

### Who started a reply, December 21

A host on nswp-agents D354 or later sends each reply in its own entry, whatever started its turn. A reply to a turn
the owner didn't type carries `by`: another session's message (with its name), a background task that ended, or the
app itself. Every surface shows it as a small "Turn" line above the reply: "From BitAgents", "After a background task
finished" or "Started by the app". On the page it's smaller than other notes. Older hosts send no `by`, and nothing
changes.

### Where a message to a Claude desktop session stands, December 21

A Claude desktop session reads its messages from an inbox (nswp-agents D351), so they never enter its record as typed
words. The page used to wait for them there, and kept the message last, under its own reply, as "awaiting
confirmation". Now, once the computer has it, the message stands by the time it was sent and says "On your
computer". When a reply of the session's comes after it, it says nothing more. That doesn't mean read: a host
before nswp-agents D361 can't tell, so the page doesn't claim it. Codex messages keep their queue words.

Still open, seen on the live page the same day: "Checking BitLogin…" stands alone on the page for several seconds
while it opens, and two threads of the same name, one Claude and one Codex, differ only in the small line under them.
