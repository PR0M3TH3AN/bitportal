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

/**
 * BitPortal's sign-in address (src/shared/session.ts, `SIGN_IN_ADDRESS`), which a sealed browser can't reach, answered
 * from a local copy of BitLogin's own site instead: NSWP's `scripts/serve-local.mjs` serves it, beside the sites it
 * serves, from a BitLogin checkout built with `npm run build:demo` (eleven ports above BitPortal's: 4811 beside 4800).
 * Its pages keep the sign-in address's own origin, so the shell's rules and its panel see what a visitor's would; only
 * the bytes come from this machine. `copy` names the copy: `SIGN_IN_COPY`, else eleven ports above `base`.
 */
export const SIGN_IN = "https://login.bitportal.network";
export const signInCopyOf = (base, copy = process.env.SIGN_IN_COPY) => {
  if (copy) return new URL(copy).origin;
  const u = new URL(base);
  u.port = String(Number(u.port || 443) + 11);
  return u.origin;
};
export async function signInFromCopy(ctx, base) {
  const copy = signInCopyOf(base);
  await ctx.route((url) => url.origin === SIGN_IN, async (route) => {
    const from = new URL(route.request().url());
    try {
      const got = await route.fetch({ url: `${copy}${from.pathname}${from.search}`, maxRedirects: 0 });
      await route.fulfill({ response: got });
    } catch {
      await route.abort();
    }
  });
  return copy;
}
