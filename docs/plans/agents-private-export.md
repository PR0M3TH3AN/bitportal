# Private backlog copies

In Agents, open Backlog, expand **Private export to BitLogin Drive**, then choose **Prepare export**.
This reads the entire backlog available to the runner, including full descriptions, checks, status and
recent history. The current list filters do not apply. Check the item count, date, size and number of
relays that answered. A recently changed item may be missing if a relay was unavailable.

Choose **Review in BitLogin** to open BitLogin’s own confirmation. Check the account and servers before
saving. BitLogin creates the Agents folder in this site’s Drive folder, encrypts the file and saves it
to the account’s Blossom servers. A private Drive copy remains until you delete it. It has no public link.
A cancelled or interrupted save can leave an uncertain result. Check Drive before trying again.

The runner must support the sealed `driveSnapshot` command. Portal checks the digest, size, page
offsets, counts and unique item IDs before showing a preview. Closing the dialog, discarding the copy
or changing accounts clears the staged bytes. There is no background sync or grant saved by Portal.
Portal offers exactly one `backlog.json` per press. Larger exports split at item boundaries to keep
each encrypted file within BitRelay’s 2 MB cap. Each part carries its number, part count, common
timestamp and total item count. Discarding the rest leaves previously saved parts alone.

Requires a compatible BitLogin client, signer, worker and confirmation page with
`reviewBacklog({op:"export", owner, name:"backlog.json", bytes}, {show})`. Until that client is vendored,
the action stays disabled. No fallback to raw signing, public uploads, payment, local backups or other
cloud storage is provided. The runner’s separately configured local `exportTo` is independent.
