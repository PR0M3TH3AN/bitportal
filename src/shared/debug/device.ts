import type { Device } from "./log.js";

/** The kind of device, where the page can tell; null where it can't. Never the browser's own long name for itself. */
export function deviceHere(ua = navigator.userAgent, coarse = matchMedia("(pointer: coarse)").matches): Device | null {
  if (/Quest 3S/.test(ua)) return "quest-3s";
  if (/Quest|OculusBrowser/.test(ua)) return null;
  if (!coarse) return "desktop";
  return /Mobi/.test(ua) ? "phone" : null;
}
