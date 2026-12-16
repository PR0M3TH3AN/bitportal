# The Agents hosts, vendored for the sealed trial

`trials/agents.mjs` runs the real hosts of BitPortal Agents against BitPortal's panel, sealed: a stand-in relay on
this machine, stand-in Claude Code and Codex programs, and stand-in sessions. Nothing here is used by the site.

Taken unchanged from `PR0M3TH3AN/nswp-agents` at `31775458c9f885e8e28efb9b8611142912a6dc35`, folder `sessions-channel/`
(its `docs/plans/agents-hosts.md`: phase 1; phase 2's `open`, `messages` and the `asks` state; D336's `remote`; D337's live `list` watch, state in `messages`, `command`, `interrupted`, `[picture]` and paging; D338's `start` and `app`). `test/agents-trial-files.test.ts` holds each file to these hashes:

| file | sha256 |
| --- | --- |
| agents-format.mjs | 235f6892fe76b567a96c8863058355cb4d2b958451acda4a1b0735234a1e66bb |
| host.mjs | b8a3556e68385b2606868420547af5002c6d3480c24061c3e1ed9f668c308fbd |
| relay.mjs | 89711bb260a15098491fb61f0b8cb9c69c1987c0503f3500a5d5af51fa30ac97 |
| seal.mjs | e0b285fef6c8b1fa05f008f211ae092077366be56475beec512cceb38e098c2b |
| stand-in-agent.mjs | 6ce4d75aaec16b00e92acf0f6ef0d4b5c00d72e6fa0163bd140b77db6f67e9ce |
| thread.mjs | f3c1cf1c3e2289534f939110cc240787d6099aaf281217bc17852c6c1b9f2bae |

`nostr-tools.mjs` is this site's own: it gives those files NSWP's copy of nostr-tools (2.26.1), which this site doesn't
carry. To take a newer copy, fetch the same six files at the new commit, and change this table and the test together.
