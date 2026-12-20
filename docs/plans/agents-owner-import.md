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
3. Check ordinary write and storage allowances for the owner and runner connections.
   The runner submits ordinary signed events. This path does not use BitRelay's
   dashboard import allocation, assume owner authentication or change a plan.
   Relay address tags expose keys, roles and agent names. Each proposal is encrypted
   for the account and every listed computer and agent. Backlog items do not get
   the short chat expiration.
4. Review each batch of at most 100 originals, including the exact recipients. The
   preview filters do not restrict the batch. Matches on loaded pages are excluded.
   The runner checks existing titles again. Run only one import at a time. This
   check does not serialize simultaneous uploads from multiple computers.
5. Each BitLogin approval returns encrypted owner-signed proposals. No signing key
   leaves BitLogin. Portal passes them to the paired runner in encrypted commands
   holding at most 20 proposals and 24,000 bytes of signed event JSON. The runner
   verifies the current roster, contents and signatures before publication and reads
   new records back on every relay. It stops on refusal or uncertain delivery.
6. If interrupted, a command already sent may still finish. Check every relay,
   refresh Backlog and review counts before resuming. No automatic retry or fallback
   to runner-signed import occurs. Clearing the preview cannot retract published items.
