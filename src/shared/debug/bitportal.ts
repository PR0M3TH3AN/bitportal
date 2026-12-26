// Every name and field BitPortal's debug logs can hold. Never which world, who
// made it, or why this copy doesn't open one.
import type { Schema } from "nswp-sdk/debug-log";

const ms = 600_000;

/** The door page (/go/), kept for the room to show: the last door only. */
export const bitportalDoor = {
  app: "bitportal-door",
  causes: [],
  events: {
    asked: { from: ["headset", "screen"], for: ["world", "home", "who"] },
    // Finding the world and checking it.
    check: {
      by: ["address", "nostr"],
      result: ["ready", "bad-address", "not-found", "not-here", "list-unread"],
      ms,
    },
    // One for each way tried. "handed-on": this way passed it to the next.
    door: {
      way: ["browser", "headset", "page"],
      result: [
        "went",
        "stayed",
        "back",
        "stopped",
        "handed-on",
        "whole-tab",
        "no-headset",
        "no-session",
        "no-pass",
        "bad-request",
        "failed",
      ],
      ms,
    },
  },
} as const satisfies Schema;

/** The page that keeps the screen, and the room in it. */
export const bitportal = {
  app: "bitportal",
  causes: [],
  events: {
    // What the frame was sent to, and whether it ever said it came up.
    place: {
      what: ["room", "door", "listed-world", "other"],
      result: ["came-up", "never-said", "not-shown", "whole-tab"],
      ms,
    },
    // "late": it came after the place had been told to draw its own.
    menu: { result: ["ready", "late", "failed"], ms },
    // BitLogin's panel, as far as BitPortal can see it. "window": it had no
    // storage in the frame, so BitLogin opened its own window instead.
    panel: {
      result: [
        "ready",
        "never-ready",
        "made-again",
        "closed",
        "allowed",
        "window",
      ],
      ms,
    },
  },
} as const satisfies Schema;
