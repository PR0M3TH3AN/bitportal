/**
 * The visitor's own pages at their sign-in address (account, files, wallet, purchases), in a headset whose browser
 * shows a page's window there (`nswp.can("windows")`, BitBrowser): a window over the room, VR kept. BitLogin's panel
 * can't do there: VR goes on, and the headset draws nothing of the page the panel is on. As the kit's own rows do it
 * (NSWP 2314). `in=menu` asks for the page without its site's head; it carries no right, and a page that doesn't know
 * it yet shows as it always did.
 */
export type OwnPage = "account" | "files" | "wallet" | "library";

export const OWN_PAGE_WINDOWS: Record<OwnPage, { at: string; says: string }> = {
  account: { at: "", says: "Your account is opening over this room." },
  files: { at: "?in=menu#files", says: "Your files are opening over this room." },
  wallet: { at: "?in=menu#wallet", says: "Your wallet is opening over this room." },
  library: { at: "#purchases", says: "Your purchases are opening over this room." },
};

/** Whether this browser shows a page's windows in the headset: found by asking it, never by which browser it is. */
export function windowsInVr(): boolean {
  try {
    return (globalThis as { nswp?: { can?: (name: string) => unknown } }).nswp?.can?.("windows") === true;
  } catch {
    return false;
  }
}

/** The address of one of their own pages: always their sign-in address's, never one a world gives. */
export const ownPageAt = (signIn: string, which: OwnPage): string => new URL("/connect/", signIn).href + OWN_PAGE_WINDOWS[which].at;
