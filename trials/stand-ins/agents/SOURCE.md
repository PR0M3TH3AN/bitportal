# The Agents hosts, vendored for the sealed trial

`trials/agents.mjs` runs the real hosts of BitPortal Agents against BitPortal's panel, sealed: a stand-in relay on
this machine, stand-in Claude Code and Codex programs, and stand-in sessions. Nothing here is used by the site.

Taken unchanged from `PR0M3TH3AN/nswp-agents` at `e1cf7d2691a5158e66d5bb35ac45deeb37e251cf`, folder `sessions-channel/`
(its `docs/plans/agents-hosts.md`: phase 1, and phase 2's `open`, `messages` and the `asks` state). `test/agents-trial-files.test.ts` holds each file to these hashes:

| file | sha256 |
| --- | --- |
| agents-format.mjs | 44ea8c5d43fc0e275911a56ce8e10da651a1d24a26892fd433ce27c7770ccbb7 |
| host.mjs | 6b0b817c37ee6ebc63512b390577d4b81e29eb184ce35ad389c583199d246a5b |
| relay.mjs | 89711bb260a15098491fb61f0b8cb9c69c1987c0503f3500a5d5af51fa30ac97 |
| seal.mjs | f95cb0912d99c712f3366cb59023ea4c36bbeb47c1dc63f616ce9179cfd0ff3f |
| stand-in-agent.mjs | 20b554459c009403c119c640369cd7a944af97191aec5a67b1bf356c73478c08 |
| thread.mjs | 27aa859ca02a63f129d5916fa38a42409fabf17081f2e2ad41e489e2e4984abd |

`nostr-tools.mjs` is this site's own: it gives those files NSWP's copy of nostr-tools (2.26.1), which this site doesn't
carry. To take a newer copy, fetch the same six files at the new commit, and change this table and the test together.
