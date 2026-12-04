/**
 * Whether an address taken from an announcement may be fetched by a visitor's browser unasked: a door's picture, or a
 * stranger's site asked for its manifest. An announcement is written by a stranger, and since the owner's word of
 * 2026-12-04 ("Take your picks") its addresses are fetched by every visitor with nothing pressed, so one must not point
 * their browsers at devices on their own networks. Held to:
 *
 * - https, with no user name or password;
 * - a public host name: never an IPv4 or IPv6 literal, `localhost`, a single-label name, or anything ending `.local`,
 *   `.localhost`, `.internal`, `.test` or `.home.arpa`;
 * - the default port.
 *
 * An address that fails is simply not asked: the door shows its placeholder, and the world counts as not vouching. The
 * cost falls only on a maker who serves a world at a bare address or an odd port. The same bound as the kit's
 * item-files plan (NSWP docs/plans/item-files-from-their-makers.md, section 3); this goes for the kit's own once that is
 * vendored, so there is one rule.
 */
const PRIVATE_ENDINGS = [".local", ".localhost", ".internal", ".test", ".home.arpa"];

export function publicAddress(address: string): boolean {
  let u: URL;
  try {
    u = new URL(address);
  } catch {
    return false;
  }
  if (u.protocol !== "https:" || u.username || u.password || u.port !== "") return false;
  const host = u.hostname.toLowerCase();
  // A name ending in a dot ("localhost.", "printer.local.") is refused outright: the checks below look for a dot and
  // for an ending, and a trailing dot would slip past both. A bare IPv4 written as one number or in hex ("2130706433",
  // "0x7f.1") is turned by the URL parser into dotted digits, and refused with them.
  if (!host || host.endsWith(".") || host.startsWith("[") || /^[0-9.]+$/.test(host) || /^0x/i.test(host)) return false;
  if (host === "localhost" || !host.includes(".")) return false;
  if (PRIVATE_ENDINGS.some((end) => host === end.slice(1) || host.endsWith(end))) return false;
  return true;
}
