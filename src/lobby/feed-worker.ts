/**
 * BitFeed runs here, off the main thread, so ranking never competes with
 * drawing (NSWP spec §14). It is BitFeed's own worker end (`serveWorkerFeed`,
 * BitFeed 0.10.0): the page sends the lobby's worlds once, and again only as
 * they change, then each shelf's compose (src/lobby/main.ts, `rankShelves`).
 * The feed is the lobby's (`shelfFeed`): the operators' lists and the visitor's
 * mutes enforced, made once on the first compose.
 */
import { serveWorkerFeed } from "bitfeed";
import { shelfFeed } from "../shared/rank.js";

serveWorkerFeed(self, shelfFeed);
