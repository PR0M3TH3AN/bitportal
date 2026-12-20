# Reviewing historic requests in Agents

Open Backlog and expand **Review an import**. Select a local JSON snapshot made by the
runner's `backlog-import.mjs`. Optionally compare a newer snapshot. Each file can hold
1–1,000 requests in at most 4 MiB. Closing Backlog or clearing the preview discards the
local selection. Choosing files does not send their contents anywhere.

The preview groups by area and lowercase title, using the runner's matching rule. It
ignores exact repeats and blocks signing when an original request has conflicting
copies. A newer file cannot add requests to the original set. A change consisting of
the parser's explicit completion prefix can carry forward that source label and its
priority. Other changes appear for comparison. Missing originals remain eligible.
Every imported request starts as a proposal, including those labeled done or held in
their source. Import never makes work ready, assigns it or starts a session.

## Reproduce the December 19 comparison

The original is reconstructed from pinned sources. It is not an archived user file.
Run from a trusted checkout with the referenced commits available locally. Keep the
output in a private directory outside any checkout. It includes unencrypted requests.

```bash
umask 077
out=$(mktemp -d)
for version in original comparison; do
  bash scripts/agents-backlog-snapshot.sh "$version" "$NSWP" "$PORTAL" "$RUNNER" "$LOGIN" > "$out/$version.json" || exit 1
done
sha256sum "$out"/*.json
```

| Sources | Original | Comparison |
|---|---:|---:|
| NSWP | 290 | 363 |
| BitPortal | 41 | 75 |
| nswp-agents | 150 | 152 |
| BitLogin | 197 | 229 |
| Unique | 678 | 819 |

The comparison includes completed checkboxes and split NSWP checklists. 676 requests
match exactly, one gained a completion marker, one original is absent and 142 are
later additions. A separate 688-item run used an older BitLogin tree. Its total
cannot be used to identify the original set.

- Original SHA-256 `073026fdd3582ecc96326d12827be748cc80fc9d631ec812bf7fe2e6199cebad`
- Comparison SHA-256 `e375f80af76e08f63cf76392c1dcd55a9d47eb74516188c1b2548c2a78cea2ce`

## Before sending

1. Use a compatible BitLogin client, confirmation page and account worker with
   `reviewBacklog`, and a paired runner with Backlog enabled and the `reviewRoster`
   and `proposeSigned` commands. Until they are available, use the local preview only.
2. Review the current roster. Changing it replaces the whole roster. Review removed
   and added entries, including computers, agents, relay addresses and claim settings.
   The runner requires a single owner and agreement across bootstrap and roster
   relays for import. BitLogin signs a roster only after separate approval.
3. Check storage, publication limits and roster membership first. Public tags expose
   keys, roles and agent names. Each proposal is encrypted for the account and every
   listed computer and agent. Backlog items do not get the short chat expiration.
4. Review each batch of at most 100 originals, including the exact recipients. The
   preview filters do not restrict the batch. Matches on loaded pages are excluded.
   Run only one import at a time. The checks do not serialize simultaneous uploads
   from multiple computers.

## BitLogin import to BitRelay

A client with `supportsBacklogImport === true` and a roster listing only
`wss://relay.bitblocks.network` as both relay and decider selects this route.
The runner first checks the current signed roster and the complete visible item
list against SHA-256 hashes of the area and lowercase title. The hashes go only
to the paired computer in a sealed command. Someone who knows a title can guess
its hash. The computer already participates in the roster.

**Review and sign** asks BitLogin to encrypt and sign the proposed records.
The runner then checks for duplicate titles and collisions with the new item
addresses, and verifies the roster again. **Review import** is a separate press
within one minute of those checks. BitLogin reviews exactly those signed events.
Its worker submits them to its fixed BitRelay HTTP endpoint, with fresh NIP-98
authorization for each group of up to 20 events and at most 1 MiB per body.
This uses the account's import allowance and storage. The Portal page never
publishes backlog items directly or gets authorization headers.

Portal checks the order and IDs of the receipts. Only stored and duplicate qualify.
Since HTTP imports do not have live fan-out, the runner reads each exact event ID,
verifies signatures, readers and current roster and compares the decrypted fields
by SHA-256 with the reviewed proposals. Unknown, missing or partial results stop
the operation. **Check saved requests without sending** uses the same signed IDs
and makes no writes. No automatic retry, re-signing or switch to the ordinary route
occurs. If interrupted, inspect the backlog and quota before another review.

## Ordinary relay writes

For other rosters or a signing-only client, the preview explicitly identifies
the runner's ordinary write path. The runner receives the exact signed records
in sealed commands of at most 20 proposals and 24,000 bytes of event JSON.
It rechecks titles, addresses, membership and signatures before publishing and
reads new records back on every relay. It stops on refusal or uncertain delivery.
A command already sent may still finish. Clearing the preview cannot retract it.

An enrolled account using NIP-42 on a different socket cannot raise the runner's
allowance for owner-signed records. The author must be authenticated on the
publishing socket itself. In an isolated BitRelay test with 678 synthetic records,
the enrolled owner authenticated and published successfully while the runner
received an author-authentication refusal for a further record. The same event
succeeded on the owner's socket. The Public allowance in that fixture was 200
ordinary daily writes and 2 MB of storage. The runner never forwards challenges
to the account or receives its keys. Use the separate BitLogin route for bulk work.

## Offline evidence

A disposable Workerd run used a fresh enrolled owner and one runner and agent.
For 678 synthetic requests, Portal called the BitLogin signing helper seven times.
Seven separate simulated approvals invoked BitLogin's publication helper. Its
worker made 34 NIP-98 HTTP requests. All 678 item writes counted as imports, only
the roster used an ordinary write, and storage was 2,186,616 bytes. The runner
verified each batch and recovered 678 proposals. A subsequent lookup of the last
eight titles excluded all eight.

The test substituted the approval UI and redirected the worker HTTP requests and
relay sockets to loopback. It exercised no personal account, real request file,
production quota, live authorization prompt or physical headset.
