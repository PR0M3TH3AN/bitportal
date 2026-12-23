// Who a trial's visitor is, for one that is about somebody not signed in. There are two of those, and they aren't the
// same: nobody at all, and a guest, as nearly everybody is who comes here first. On 2026-12-22 two faults had stood on
// the live site because the trials only ever had nobody: a guest in a headset had no "Sign In using Phone" for five
// days. So these trials are run twice:
//
//   npm run trial -- trials/<name>.mjs             nobody
//   AS=guest npm run trial -- trials/<name>.mjs    a guest
//
// NOT_SIGNED_IN goes into the stand-in signer's "state" word, as BitLogin says it for each.
const as = process.env.AS ?? "nobody";
if (as !== "nobody" && as !== "guest") throw new Error(`AS=${as}: a trial's visitor is "nobody" or "guest"`);
export const GUEST = as === "guest";
export const VISITOR = GUEST ? "a guest" : "nobody signed in";
export const NOT_SIGNED_IN = GUEST ? `unlocked: true, guest: true, pubkey: "${"b2".repeat(32)}", remembered: false, taken: true` : "unlocked: false, taken: true";
console.log(`     the visitor: ${VISITOR}`);
