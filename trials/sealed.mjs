// A sealed browser, as NSWP's trials seal theirs (trials/lib.mjs, SEALED and SEALED_LAUNCH): a page's routes stub what
// the page asks for, but not Chrome's own name lookups or the asks it makes in the background, and those once reached
// real relays. So no name resolves but the hosts given, Chrome asks nothing of anywhere in the background, and WebRTC
// offers this machine's own addresses, not mDNS names a sealed browser can't look up. BitPortal's trials serve every
// page by route (served.mjs, and stand-ins), so they give no host: nothing is resolved for a routed page.
// Every browser a trial launches is sealed: test/trials-sealed.test.ts fails `npm test` otherwise, and the owner's
// desktop test runner refuses a trial that isn't.

/** Chrome's arguments for a sealed launch, letting through only `hosts` (none, for a trial that routes its pages). */
export const SEALED = (...hosts) => [
  `--host-resolver-rules=MAP * ~NOTFOUND${hosts.map((h) => `, EXCLUDE ${h}`).join("")}`,
  "--disable-background-networking",
  "--disable-features=WebRtcHideLocalIpsWithMdns",
];

/**
 * The hosts of the addresses a trial serves its pages from itself (a local build and a local world, `BASE`, `WORLD`,
 * `OTHER`), each once, for `SEALED`: a trial that loads real local servers rather than routing its pages has those
 * names, and only those, resolved. Left-out or empty addresses give nothing.
 */
export const hostsOf = (...addresses) => [...new Set(addresses.filter(Boolean).map((a) => new URL(a).hostname))];

/**
 * A launch's options sealed for whichever engine `type` is (a Playwright `chromium`, `firefox` or `webkit`): Chrome by
 * `SEALED`; Firefox and WebKit, which take no resolver rules, by a proxy that isn't there (port 9 on this machine), so
 * whatever the trial's own routes don't answer fails, but the hosts given; Firefox looks up no names ahead either.
 */
export const SEALED_LAUNCH = (type, opts = {}, ...hosts) =>
  type.name() === "chromium"
    ? { ...opts, args: [...SEALED(...hosts), ...(opts.args ?? [])] }
    : {
        ...opts,
        proxy: { server: "http://127.0.0.1:9", ...(hosts.length ? { bypass: hosts.join(",") } : {}) },
        ...(type.name() === "firefox" ? { firefoxUserPrefs: { "network.dns.disablePrefetch": true, "network.predictor.enabled": false, "network.prefetch-next": false, ...(opts.firefoxUserPrefs ?? {}) } } : {}),
      };

