import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));
export default defineConfig({
  resolve: {
    alias: {
      "@nswp/core": at("./vendor/nswp/nswp-core.js"),
      "bitfeed/access": at("./vendor/bitfeed/bitfeed-access.js"),
      "bitfeed/nostr": at("./vendor/bitfeed/bitfeed-nostr.js"),
      bitfeed: at("./vendor/bitfeed/bitfeed.js"),
      "nswp-sdk/three": at("./vendor/nswp/sdk/three.js"),
      "nswp-sdk/home": at("./vendor/nswp/sdk/home.js"),
      "nswp-sdk/ui": at("./vendor/nswp/sdk/ui.js"),
      "nswp-sdk/terminal": at("./vendor/nswp/sdk/terminal.js"),
      "nswp-sdk/menu": at("./vendor/nswp/sdk/menu.js"),
      "nswp-sdk/menu-above": at("./vendor/nswp/sdk/menu-above.js"),
      "nswp-sdk/bag": at("./vendor/nswp/sdk/bag-entry.js"),
      "nswp-sdk/keep-open": at("./vendor/nswp/sdk/keep-open.js"),
      "nswp-sdk/music": at("./vendor/nswp/sdk/music.js"),
      "nswp-sdk/debug-log": at("./vendor/nswp/sdk/debug-log.js"),
      "nswp-sdk/stars": at("./vendor/nswp/sdk/stars.js"),
      // BitGate's readers, vendored for the operator's shadow comparison (scripts/shadow/); nothing BitPortal ships uses them.
      "@bitgate/core": at("./vendor/bitgate/core.js"),
      "@bitgate/nostr": at("./vendor/bitgate/nostr.js"),
    },
  },
});
