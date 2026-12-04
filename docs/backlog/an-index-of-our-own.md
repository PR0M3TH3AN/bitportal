# An index of our own, for tens of thousands of worlds

Backlog, not planned (the orchestrator, 2026-12-04, with the paging search).

**Where it stands.** Cyberspace searches on the device: the newest 500 announcements (`POOL_MOST`), and, when that
comes back full, up to three more pages of 500 further back (`FURTHER_PAGES`). Nothing typed leaves the device. On
2026-12-04 there were about 22 announcements (nos.lol 20, relay.primal.net 22), so neither limit is near. The search
relays (search.nos.today, relay.noswhere.com) held none of our kind, so asking them is parked.

**When it bites.** Past about 2,000 announcements, a search can't see the oldest. Pages further back cost each searching
visitor up to 1.5 MB more and a few seconds each search, and that grows with the count.

**The option, when it does.** An index of our own: a service that reads every announcement from the relays, as the
pool does, and answers searches. That trades the device-only rule for reach:

- what is typed would reach a server of ours (it could be asked with nothing but the words and no key, and keep no
  log, but it is still sent);
- it is a server to run and keep up;
- a visitor could keep "search on this device only" as their switch, the paging search as it is now.

That is the owner's to decide (fleet rule 18) when the count makes it worth asking. Until then, paging further back is
the answer.
