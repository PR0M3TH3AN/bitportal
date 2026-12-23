import { describe, expect, it } from "vitest";

// Nearly everybody arrives as a guest. A trial whose stand-in signer says nobody is signed in must be able to say a
// guest as well: by trials/visitor.mjs (`AS=guest`), or with a guest among its own visitors. The Agents page's own
// trials (trials/agents*.mjs) are the Agents builder's.
const WITHOUT = [
  "arrive-in-vr.mjs", // about how a page is entered in VR, whoever it is
  "sign-out-row.mjs", // about somebody signed in: "locked" is what comes after signing out
];

describe("trials of somebody not signed in", () => {
  it("can be run as a guest too", async () => {
    const fs = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readdirSync(p: URL): string[]; readFileSync(p: URL, e: string): string };
    const at = new URL("../trials/", import.meta.url);
    const lacking = fs.readdirSync(at).filter((f) => f.endsWith(".mjs") && !f.startsWith("agents") && !WITHOUT.includes(f)).filter((f) => {
      const src = fs.readFileSync(new URL(f, at), "utf8");
      return /nswp-signer/.test(src) && /unlocked: ?false/.test(src) && !/guest: ?true|NOT_SIGNED_IN/.test(src);
    });
    expect(lacking).toEqual([]);
  });
});
