// Loaded with `node --import`: the vendored host files ask for `nostr-tools/<part>`, which this site doesn't carry. They
// are given NSWP's copy (2.26.1, as nswp-agents pins), from the same checkout the trials take Playwright from.
import { register } from "node:module";

const NSWP = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
register(
  `data:text/javascript,${encodeURIComponent(`
const root = ${JSON.stringify(new URL(`file://${NSWP}/node_modules/nostr-tools/lib/esm/`).href)};
export async function resolve(specifier, context, next) {
  const m = /^nostr-tools\\/([a-z0-9]+)$/.exec(specifier);
  return m ? { url: root + m[1] + ".js", shortCircuit: true } : next(specifier, context);
}`)}`,
);
