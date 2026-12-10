import { describe, expect, it } from "vitest";

/**
 * The Feed is laid out once, and again only at the visitor's word (the owner, 2026-12-08: "only happens in the initial
 * load unless the user clicks a refresh button on the feed controls"). What arrives later reaches it through
 * `feedChanged`, which stands new worlds after the doors there. These hold where it is written; trials/feed-stays.mjs
 * tries it in a browser, walking.
 */
const read = async (path: string): Promise<string> => {
  const { readFileSync } = (await import(/* @vite-ignore */ ["node", "fs"].join(":"))) as { readFileSync(path: URL, encoding: string): string };
  return readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
};

describe("the Feed's hall stays as it was laid out", () => {
  it("is reached from the room only through feedChanged, never laid out again by what arrives", async () => {
    const main = await read("src/walk/main.ts");
    expect(main).not.toContain("refreshFeed");
    // The pool's answer, friends' lists, ratings, newer announcements, the operators' lists: five ways in, all of them
    // this; and the two trial aids, a late block and a world ranked out (`cyberBlockLate`, `cyberRankOut`).
    expect(main.match(/\.feedChanged\(\)/g)?.length).toBe(7);
  });

  it("lays the Feed out on arriving, a sort chosen, Refresh pressed, and the owner's pictures: nowhere else", async () => {
    const cyber = await read("src/walk/cyberspace.ts");
    const calls = [...cyber.matchAll(/standFeed\(\)/g)].map((m) => cyber.slice(Math.max(0, cyber.lastIndexOf("\n", m.index!) + 1), cyber.indexOf("\n", m.index!)).trim());
    expect(calls.sort()).toEqual(
      [
        "void standFeed();", // a sort chosen on the board
        "void standFeed();", // on arriving
        "void standFeed();", // the owner's pictures of sharpen near or never (a trial's aid)
        "if (!feedAdd) return standFeed();", // feedChanged before it was ever laid out
        "await standFeed();", // Refresh, pressed
      ].sort(),
    );
  });

  it("takes a world blocked late away where it stands, and never hands it to the hall again", async () => {
    const cyber = await read("src/walk/cyberspace.ts");
    expect(cyber).toContain("if (gone.length) takeFromFeed(gone);");
    // Asked of what decides whether a world may be shown, never of the ranking: a world ranked lower stays.
    expect(cyber).toContain("const gone = await mayNotShow([...feedHas.values()]);");
    expect(cyber).not.toMatch(/feedHas\]?\.?(?:keys\(\))?\]?\.filter\(\(id\) => !now\.has/);
    expect(cyber).toContain("if (entry && !goneFrom(arm, g)) deps.travel(entry, \"chosen\", asksAt(arm));");
    expect(cyber).toContain("const gone = (d: { entry: Entry }) => arm === \"feed\" && feedGone.has(d.entry.id);");
    // Hidden however the hall poses it, and dropped: it can't be pressed or walked into.
    expect(cyber).toContain("for (const g of halls.feed.hall.gates()) if (goneFrom(\"feed\", g)) g.group.visible = false;");
    expect(cyber).toContain("deps.dropGate(g);\n    }\n    state.standing.feed = made.gates.size;");
  });

  it("has Refresh on the Feed's own board, in plain words, asking the relays once before it lays the Feed out", async () => {
    const cyber = await read("src/walk/cyberspace.ts");
    expect(cyber).toContain('mesh.name = "cyberspace-feed-refresh";');
    expect(cyber).toContain('x.fillText(state.feedRefreshing ? "Refreshing…" : "Refresh", bx + bw / 2, by + bh / 2);');
    expect(cyber).toContain("deps.addClickable(refreshHit);");
    expect(cyber.indexOf("await deps.askAgain()")).toBeLessThan(cyber.indexOf("await standFeed();"));
    const main = await read("src/walk/main.ts");
    expect(main).toContain("await askPool(true);");
    expect(main).toContain("if (asking || (!now && !poolStale({ at: cyberPoolAt }, Date.now()))) return asking ?? Promise.resolve();");
  });
});
