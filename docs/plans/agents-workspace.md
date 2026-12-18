# BitPortal Agents • Building a world from the headset

Owner requests collected December 18, 2026. This is a working checklist, not a release announcement.
The first real-world test is the Cathedral on Quest. Keep the desktop app open, stand next to the thing
that needs attention, draw around it, dictate a request, and review the change from that same spot.
The request and reply must appear exactly once in the same desktop thread and in VR.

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
   Offer Use to edit and Send to accept directly. Never overwrite a draft, send automatically, reuse a stale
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
