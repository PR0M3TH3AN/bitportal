# Forge discovery checks · 15 December 2026

BitPortal with kit 0.159.0 and Forge at NSWP commit `3b9e2892`. The signed starter list is unchanged. The 32-door exception requires both the Forge signing key and the canonical HTTPS host. It affects candidacy only. Other issuers keep three places each. The shared limit stays at 300. Verification, audience checks and access lists still apply.

## Finding a world

- The site's six-step gate passed, including 724 tests and the shell menu check.
- `npm run trial -- trials/cyberspace-strangers.mjs --arrival` passed 26 checks, including a search started before relay answers arrived.
- `npm run trial -- trials/forge-doors.mjs` uses the two built sites, the signed Forge editor and six destination announcements with a sealed relay. Set NSWP to the matching kit checkout. Look for seven matches on #forge and all six destination names. A guest with fullscreen remembered should see a blank Forge workspace with no overlapping shortcut. Open Worlds, Official worlds and Woodland. Both choices appeared. The trial pressed Travel here, continued through the Airlock and confirmed Explore with the exact signed Woodland root.
- The public default relay query returned the seven Forge coordinates among 30 worlds. Read-only checks against the production Forge site verified the app, manifest, index, routes, post mirrors and panoramas. Each of the six posts and six door events was available from at least two relays. Results can change with relay availability.

## Cyberspace stability

Three minutes per device using `SOAK_MINUTES=3 npm run trial -- trials/cyberspace-soak.mjs` with simulated relays and software rendering. Frame intervals are in milliseconds. Treat these as checks for growth over time. They cannot predict the frame rate of a physical Quest 3S.

The initial desktop p95 rose from 33.3 to 50.1 ms, narrowly above the 50% threshold. The initial headset run ended before its final sample. Both were repeated with the same thresholds and the same build. Phone passed on the initial run. The repeat passed all 20 desktop and simulated headset checks. The two runs together cover all 30 checks.

Run | Device | Minute | p50 | p95 | p99 | longest | frames | calls | triangles | geometries | textures | heapMB
--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---
Initial | desk | 1 | 16.7 | 33.3 | 83.4 | 217 | 3114 | 4 | 4 | 64 | 48 | 36
Initial | desk | 2 | 16.7 | 33.3 | 83.3 | 150 | 3113 | 4 | 4 | 64 | 48 | 43.6
Initial | desk | 3 | 16.7 | 50.1 | 166.6 | 367 | 2099 | 4 | 4 | 64 | 48 | 48.2
Initial | phone | 1 | 16.7 | 33.2 | 33.4 | 150 | 3414 | 4 | 4 | 64 | 45 | 35.7
Initial | phone | 2 | 16.7 | 33.3 | 33.5 | 67 | 3377 | 4 | 4 | 64 | 45 | 44.1
Initial | phone | 3 | 16.7 | 16.8 | 33.4 | 83 | 3403 | 2 | 0 | 64 | 45 | 49.1
Initial | headset | 1 | 66.6 | 150 | 200 | 317 | 876 | 26 | 16530 | 82 | 57 | 44.1
Initial | headset | 2 | 50 | 150 | 200 | 267 | 975 | 26 | 16530 | 82 | 57 | 51.5
Repeat | desk | 1 | 16.7 | 33.4 | 99.9 | 250 | 2997 | 4 | 4 | 64 | 48 | 36.4
Repeat | desk | 2 | 16.7 | 33.3 | 83.4 | 150 | 3108 | 4 | 4 | 64 | 48 | 44.1
Repeat | desk | 3 | 16.7 | 33.3 | 83.3 | 167 | 3131 | 3 | 2 | 64 | 48 | 48.1
Repeat | headset | 1 | 49.9 | 100 | 133.3 | 267 | 1237 | 30 | 16554 | 82 | 57 | 44.5
Repeat | headset | 2 | 49.9 | 100 | 166.7 | 217 | 1214 | 26 | 16530 | 82 | 57 | 53.4
Repeat | headset | 3 | 33.4 | 100 | 183.3 | 217 | 1236 | 26 | 16530 | 82 | 57 | 57.2

Run | Device | Minute | sockets | subs | reqsThisMinute | timers | intervals | listeners | blobs | canvasesThisMinute | uploadsN | uploadMaxMs
--- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | ---
Initial | desk | 1 | 8 | 8 | 71 | 3 | 13 | 207 | 0 | 14 | 13 | 0.2
Initial | desk | 2 | 8 | 8 | 16 | 2 | 13 | 207 | 0 | 0 | 0 | 0
Initial | desk | 3 | 9 | 8 | 29 | 2 | 13 | 211 | 0 | 0 | 0 | 0
Initial | phone | 1 | 9 | 8 | 71 | 3 | 13 | 211 | 0 | 14 | 30 | 0.2
Initial | phone | 2 | 8 | 8 | 16 | 3 | 13 | 207 | 0 | 0 | 0 | 0
Initial | phone | 3 | 9 | 8 | 29 | 3 | 13 | 211 | 0 | 0 | 0 | 0
Initial | headset | 1 | 9 | 8 | 71 | 3 | 14 | 221 | 0 | 14 | 1760 | 0.9
Initial | headset | 2 | 8 | 8 | 16 | 2 | 14 | 217 | 0 | 0 | 1951 | 3.2
Repeat | desk | 1 | 10 | 8 | 71 | 4 | 13 | 215 | 0 | 14 | 13 | 0.1
Repeat | desk | 2 | 8 | 8 | 16 | 2 | 13 | 207 | 0 | 0 | 0 | 0
Repeat | desk | 3 | 8 | 8 | 29 | 1 | 13 | 207 | 0 | 0 | 0 | 0
Repeat | headset | 1 | 9 | 8 | 71 | 3 | 14 | 229 | 0 | 14 | 2482 | 3.6
Repeat | headset | 2 | 8 | 8 | 16 | 2 | 14 | 225 | 0 | 0 | 2429 | 0.2
Repeat | headset | 3 | 9 | 8 | 29 | 4 | 14 | 229 | 0 | 0 | 2473 | 0.4

## Physical follow-up

On Quest 3S use the wrist menu to open My Worlds, switch from a public copy to a private draft and travel through the Airlock. Confirm touch targets, focus, text legibility and the absence of a fullscreen overlay. Repeat with a real BitLogin save from a second device. The browser exercises use stand-ins for account and headset hardware.
