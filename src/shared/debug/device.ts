import type { Device } from "./log.js";

/** The kind of device, where the page can tell; null where it can't. Never the browser's own long name for itself. */
export function deviceHere(ua = navigator.userAgent, coarse = matchMedia("(pointer: coarse)").matches): Device | null {
  if (/Quest 3S/.test(ua)) return "quest-3s";
  if (/Quest|OculusBrowser/.test(ua)) return null;
  if (!coarse) return "desktop";
  return /Mobi/.test(ua) ? "phone" : null;
}

/** Which build this page is from: the start of the mark the build puts on every page (`nswp-build`), so a copied log can be matched to one. */
export const buildHere = (page: Pick<Document, "querySelector"> = document): string | undefined =>
  page.querySelector<HTMLMetaElement>('meta[name="nswp-build"]')?.content.slice(0, 8);
