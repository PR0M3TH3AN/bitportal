import { expect, it } from "vitest";
import { MAX_SNAPSHOT_BYTES, parseSnapshot, reconcile, sourceLabels } from "../src/shared/agent-backlog-import.js";
const file = (value: unknown) => new TextEncoder().encode(JSON.stringify(value)).buffer;
const proposal = { title:"Look west", area:"Forge", priority:2, body:"From Forge docs/TODO.md: Look west" };
const read = (items: unknown[]) => parseSnapshot(file({items}));

it("accepts only bounded UTF-8 proposal snapshots with no signing instructions or privileged fields", () => {
  expect(read([proposal])).toEqual([proposal]);
  for (const extra of [{status:"ready"}, {id:"1234"}, {priority:"2"}, {body:"a".repeat(4001)}, {title:"   "}, {area:"../secret"}, {body:"hidden\u202econtrol"}, {title:"hidden\u200bword"}])
    expect(() => read([{...proposal,...extra}])).toThrow(/Request 1/);
  expect(() => read([])).toThrow();
  expect(() => read(Array(1001).fill(proposal))).toThrow();
  expect(() => parseSnapshot(file({items:[proposal],relay:"wss://remote.test"}))).toThrow();
  expect(() => parseSnapshot(new Uint8Array([0xff]).buffer)).toThrow();
  expect(() => parseSnapshot(new ArrayBuffer(MAX_SNAPSHOT_BYTES + 1))).toThrow();
});

it("groups exact repeats and highlights conflicting copies under the runner's area and title rule", () => {
  const other = {...proposal,area:"Studio"};
  const review = reconcile(read([proposal,proposal,{...proposal,title:"Look   WEST"},other]),undefined,[other]);
  expect(review.repeated).toBe(1);
  expect(review.originalCount).toBe(2);
  expect(review.rows[0]?.difference).toBe("Conflicting copies");
  expect(review.rows[0]?.original).toHaveLength(2);
  expect(review.rows[1]?.existing).toBe(true);
});

it("keeps historic membership distinct from later additions, omissions and changes", () => {
  const original = read(Array.from({length:678},(_,i)=>({...proposal,title:"Task "+i})));
  const newer = read([...original.slice(0,676),{...original[676],body:"Done in source. "+proposal.body},
    ...Array.from({length:142},(_,i)=>({...proposal,title:"Later "+i}))]);
  const review = reconcile(original,newer);
  expect(review.originalCount).toBe(678);
  expect(review.comparisonCount).toBe(819);
  expect(review.rows.filter(r=>r.difference==="Updated")).toHaveLength(1);
  expect(review.rows.filter(r=>r.difference==="Missing from comparison")).toHaveLength(1);
  expect(review.rows.filter(r=>r.difference==="Added later")).toHaveLength(142);
  expect(sourceLabels(review.rows[676]!.comparison[0]!.body)).toEqual(["Done in source"]);
  expect(sourceLabels("From Forge docs/TODO.md: On hold: Bake")).toEqual(["On hold in source"]);
  expect(sourceLabels("From Forge docs/backlog/work.md.\nState: On hold.")).toEqual(["On hold in source"]);
});
