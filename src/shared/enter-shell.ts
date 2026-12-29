import { keepSince, pageBegan, type OpeningWindow } from "../opening/words.js";
import { SHELL_PATH, shellWanted } from "./shell-way.js";

declare const MOVED_TO: string;
type Page = OpeningWindow & { __bitportalEntering?: boolean };

/** The opening script runs before the room modules. Leave moves and explicit plain-mode changes to their usual path. */
export function enterShellEarly(w: Page = window): boolean {
  return typeof MOVED_TO === "string" && !MOVED_TO && w.top === w && /^\/walk(?:\/cyberspace)?\/?$/.test(w.location.pathname)
    && !new URLSearchParams(w.location.search).has("plain") && enterShell(w);
}

/** Also called by the Airlock and by the room itself if the opening script didn't come. */
export function enterShell(w: Page = window): boolean {
  if (!shellWanted(w)) return false;
  // A cached main module can run before the replacement document arrives.
  if (w.__bitportalEntering) return true;
  keepSince(w.__bitportalOpening ?? { at: pageBegan(), said: false }, () => w.sessionStorage);
  const { pathname, search, hash } = w.location;
  w.location.replace(`${SHELL_PATH}#to=${encodeURIComponent(`${pathname}${search}${hash}`)}`);
  w.__bitportalEntering = true;
  return true;
}
