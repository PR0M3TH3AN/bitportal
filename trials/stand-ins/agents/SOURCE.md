# The Agents hosts, vendored for the sealed trial

`trials/agents.mjs` runs the real hosts of BitPortal Agents against BitPortal's panel, sealed: a stand-in relay on
this machine, stand-in Claude Code and Codex programs, and stand-in sessions. Nothing here is used by the site.

Taken unchanged from `PR0M3TH3AN/nswp-agents` at `d4e191c50c256fe0113aa9a6e209b0d8394b85c6`, folder `sessions-channel/`
(its `docs/plans/agents-hosts.md`, phase 1). `test/agents-trial-files.test.ts` holds each file to these hashes:

| file | sha256 |
| --- | --- |
| agents-format.mjs | bf681392ede606a1ae8924f9b031a4ed03fdad78c486c7c877d701eacb4e1c2b |
| host.mjs | 7344fca30a201bad66e0005b9a03df634a5e9e43c043db95f3a3796d3084648a |
| relay.mjs | 89711bb260a15098491fb61f0b8cb9c69c1987c0503f3500a5d5af51fa30ac97 |
| seal.mjs | e3f9bd42ccb09c9c4f318ac16a11c89bedd3d53c4580f51b7b02834e365e2e6a |
| stand-in-agent.mjs | 31082465bae39734d3c1f65cac88f6e9689a477eb349787a1668b32ca50b3d44 |
| thread.mjs | 27aa859ca02a63f129d5916fa38a42409fabf17081f2e2ad41e489e2e4984abd |

`nostr-tools.mjs` is this site's own: it gives those files NSWP's copy of nostr-tools (2.26.1), which this site doesn't
carry. To take a newer copy, fetch the same six files at the new commit, and change this table and the test together.
