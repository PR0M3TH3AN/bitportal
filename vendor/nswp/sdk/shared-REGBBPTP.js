import {
  controlsOf
} from "./shared-WKG76TKC.js";

// packages/sdk/src/ui/lent-tab.ts
var LENT = "lent:";
var lentNow = /* @__PURE__ */ new WeakMap();
var tabLent = (controls, id) => lentNow.get(controlsOf(controls)) === id;
function createLentTab(controls, say) {
  let tab = null;
  let section = "";
  let rows = [];
  let letters = null;
  const up = (id, typed) => say({ tabPress: id, ...typed === void 0 ? {} : { typed } });
  const putAway = () => {
    for (const id of rows) controls.remove(id);
    rows = [];
    if (letters !== null) {
      letters = null;
      controls.letters.detach();
    }
  };
  return {
    take(next) {
      if (!next) {
        tab = null;
        lentNow.delete(controlsOf(controls));
        putAway();
        return;
      }
      const sectionNow = `${LENT}${next.id}`;
      if (sectionNow !== section) putAway();
      section = sectionNow;
      tab = next;
      lentNow.set(controlsOf(controls), next.id);
      for (const id of rows) controls.remove(id);
      controls.addSection({ id: section, label: next.label, ...next.icon ? { icon: next.icon } : {}, note: () => tab && `${LENT}${tab.id}` === section ? tab.note ?? "" : "" });
      rows = next.rows.map((r) => `${LENT}${r.id}`);
      controls.add(
        ...next.rows.map(
          (r) => ({
            id: `${LENT}${r.id}`,
            section,
            label: r.label,
            ...r.short ? { short: r.short } : {},
            ...r.icon ? { icon: r.icon } : {},
            kind: r.kind,
            ...r.on === void 0 ? {} : { on: () => r.on === true },
            ...r.tone ? { tone: r.tone } : {},
            ...r.kind === "copy" ? { copy: r.copy ?? "" } : {},
            // A line is read, and a copy row is copied here: neither goes up. A field goes up with what was typed.
            act: (typed) => {
              if (r.kind === "button") up(r.id);
              else if (r.kind === "field" && typed !== void 0) up(r.id, typed);
            }
          })
        )
      );
      const l = next.letters;
      if (!l) {
        if (letters !== null) letters = null, controls.letters.detach();
        return;
      }
      if (letters === l.id) return void controls.letters.touch();
      letters = l.id;
      const now = () => tab?.letters;
      controls.letters.attach({
        with: () => now()?.with ?? "",
        lines: () => (now()?.lines ?? []).map((x) => ({ key: x.key, mine: x.mine, who: x.who, text: x.text, at: x.at, ...x.state ? { state: x.state } : {} })),
        ordered: true,
        limit: l.limit,
        title: (name) => now()?.title || name,
        lead: () => now()?.lead ?? "",
        said: () => now()?.said ?? "",
        suggestion: () => now()?.suggestion ?? "",
        // Sent up as words; the client sends it, and its next words show it on its way, or gone.
        send: async (text) => {
          const id = now()?.id;
          if (!id) return { ok: false, said: "That conversation has gone." };
          up(id, text);
          return { ok: true, said: "" };
        }
      });
      controls.signal("open:letters");
    }
  };
}

export {
  LENT,
  tabLent,
  createLentTab
};
