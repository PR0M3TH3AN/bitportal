// Two builds beside each other, from the files trials/phone-arrival-time.mjs wrote (OUT=), in the order they ran: A B B A.
//   node trials/arrival-compare.mjs a1.json b1.json b2.json a2.json
// It says what the figures are and whether they pass the rule set for PR 866 before anything was measured: by a link, on a
// first visit on slow 4G, the middle at least 0.3 s sooner and by more than the two A runs differ; no case more than 0.1 s
// slower; the first words no later. "Spread" is how far the middles of the two A runs lie apart.
import { readFileSync } from "node:fs";
const [a1, b1, b2, a2] = process.argv.slice(2).map((f) => JSON.parse(readFileSync(f, "utf8")));
if (!a2) throw new Error("four files: A B B A");
if (a1.dist !== a2.dist || b1.dist !== b2.dist || a1.dist === b1.dist) throw new Error("the files aren't in the order A B B A");
const middle = (l) => { const o = [...l].sort((x, y) => x - y), m = o.length >> 1; return o.length % 2 ? o[m] : (o[m - 1] + o[m]) / 2; };
const s = (ms) => (ms / 1000).toFixed(2);
let slower = 0, sooner = 0, judged = 0, late = 0;
const gone = [a1, b1, b2, a2].reduce((n, r) => n + r.failed, 0);
for (const name of Object.keys(a1.visits)) {
  const of = (key, ...runs) => runs.flatMap((r) => r.visits[name].map((v) => v[key]).filter((v) => v !== null));
  const [a, b, spread] = [middle(of("walks", a1, a2)), middle(of("walks", b1, b2)), Math.abs(middle(of("walks", a1)) - middle(of("walks", a2)))];
  const words = [middle(of("words", a1, a2)), middle(of("words", b1, b2)), Math.abs(middle(of("words", a1)) - middle(of("words", a2)))];
  const gain = a - b;
  if (gain < -100) slower++;
  if (words[1] > words[0] + Math.max(20, words[2])) late++;
  if (/by a link, slow 4G, first visit/.test(name)) { judged++; if (gain >= 300 && gain > spread) sooner++; }
  console.log(`${name} (${of("walks", a1, a2).length} and ${of("walks", b1, b2).length}): walks ${s(a)} -> ${s(b)}, sooner by ${s(gain)}, spread ${s(spread)}; first words ${s(words[0])} -> ${s(words[1])}, spread ${s(words[2])}; ${middle(of("kb", a1, a2))} -> ${middle(of("kb", b1, b2))} KB; counted ${s(middle(of("counted", a1, a2)))} -> ${s(middle(of("counted", b1, b2)))}`);
}
console.log(`never got there ${gone}; more than 0.1 s slower: ${slower}; first words later: ${late}; links on slow 4G clearly sooner: ${sooner} of ${judged}`);
