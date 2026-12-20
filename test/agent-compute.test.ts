import { describe, expect, it } from "vitest";
import { cantTake, machinesSummary, rank, readJobs, readNeeds, readRequest, readResources, readRun, runReport, type Candidate } from "../src/shared/agent-compute.js";

const NOW = 1_800_000_000_000;
const res = (o: Record<string, unknown> = {}) =>
  readResources({
    ok: true,
    resources: {
      at: 1,
      os: { platform: "linux", distro: "Ubuntu 24.04" },
      cpu: { cores: 8, load: [2, 2, 2], busy: 0.25 },
      memory: { totalMB: 32768, freeMB: 16384 },
      gpus: [],
      disk: { totalGB: 500, freeGB: 200 },
      tools: { node: "22.1.0", git: "2.43.0" },
      repos: [{ name: "bitportal", folder: "/home/a/GitHub/bitportal" }],
      running: { turns: 0, jobs: 0 },
      most: { turns: 4, jobs: 2 },
      ...o,
    },
  })!;
const box = (name: string, o: Partial<Candidate> = {}, r: Record<string, unknown> = {}): Candidate => ({ pubkey: name.padEnd(64, "0"), name, resources: res(r), heardAt: NOW - 1000, online: true, jobs: [{ name: "gate", label: "", repo: "bitportal", minutes: 30, needs: {} }], ...o });

describe("what a computer has, read field by field", () => {
  it("keeps what it can read and drops the rest", () => {
    const r = readResources({ ok: true, resources: { cpu: { cores: 16, busy: 7 }, memory: { totalMB: -1 }, tools: { "x y": "1", node: "22" }, repos: [{ name: "../etc", folder: "/etc" }, { name: "ok", folder: "/home/a/ok" }], gpus: [{ name: "RTX", vramMB: 24564, freeMB: 20000, busy: 0.1 }] } })!;
    expect(r.cpu).toMatchObject({ cores: 16, busy: 1 });
    expect(r.memory.totalMB).toBe(0);
    expect(r.tools).toEqual({ node: "22" });
    expect(r.repos.map((x) => x.name)).toEqual(["ok"]);
    expect(r.gpus[0]).toMatchObject({ name: "RTX", vramMB: 24564 });
    expect(readResources({ ok: false, why: "unknown verb resources" })).toBeNull();
  });
  it("keeps exact project paths and discards unsafe destinations",()=>{
    const path="/repo/"+"a".repeat(405)+"  tests";
    const repos=[path," /other","bad\npath","b".repeat(4097)].map(folder=>({name:"repo",folder}));
    expect(res({repos}).repos).toEqual([{name:"repo",folder:path}]);
  });
  it("reads jobs, needs and a run", () => {
    expect(readJobs({ ok: true, jobs: [{ name: "gate", needs: { gpu: true, junk: 1 } }, { name: "rm -rf /" }] })).toEqual([{ name: "gate", label: "", repo: "", minutes: 0, needs: { gpu: true } }]);
    expect(readNeeds({ ramGB: 16, os: "linux", tools: ["cargo", "a;b"], repo: "x/y" })).toEqual({ ramGB: 16, os: "linux", tools: ["cargo"] });
    expect(readRun({ run: "0123456789ab", job: "gate", state: "failed", exit: 1, seconds: 4, tail: "1 failed" })).toMatchObject({ state: "failed", exit: 1, tail: "1 failed" });
    expect(readRun({ run: "short", job: "gate", state: "passed" })).toBeNull();
    expect(readRun({ run: "0123456789ab", job: "gate", state: "exploded" })).toBeNull();
  });
});

describe("where a job or a session goes", () => {
  it("picks the computer with the most free capacity that has what is needed", () => {
    const laptop = box("laptop", {}, { cpu: { cores: 8, busy: 0.5 }, battery: { percent: 60, charging: false } });
    const desktop = box("desktop", {}, { cpu: { cores: 16, busy: 0.1 }, memory: { totalMB: 65536, freeMB: 50000 }, gpus: [{ vendor: "nvidia", name: "RTX 4090", vramMB: 24564, freeMB: 22000, busy: 0 }] });
    const off = box("old", { online: false });
    const { choices, not } = rank([laptop, desktop, off], {}, NOW, "gate");
    expect(choices.map((c) => c.name)).toEqual(["desktop", "laptop"]);
    expect(choices[0]!.why).toMatch(/cores free/);
    expect(not).toEqual([{ name: "old", why: "it's off or can't be reached" }]);
    expect(rank([laptop, desktop], { gpu: true }, NOW).choices.map((c) => c.name)).toEqual(["desktop"]);
    expect(rank([laptop, desktop], { gpu: true }, NOW).choices[0]!.why).toMatch(/RTX 4090/);
  });
  it("says why each computer can't", () => {
    const b = box("laptop");
    expect(cantTake({ ...b, heardAt: NOW - 11 * 60_000 }, {}, NOW)).toMatch(/lately/);
    expect(cantTake(b, {}, NOW, "deploy")).toMatch(/no job named deploy/);
    expect(cantTake(b, { repo: "forge" }, NOW)).toMatch(/forge isn't/);
    expect(cantTake(b, { tools: ["cargo"] }, NOW)).toMatch(/lacks cargo/);
    expect(cantTake(b, { ramGB: 64 }, NOW)).toMatch(/32 GB/);
    expect(cantTake(b, { os: "darwin" }, NOW)).toMatch(/linux/);
    expect(cantTake(box("busy", {}, { running: { turns: 0, jobs: 2 } }), {}, NOW, "gate")).toMatch(/as many jobs/);
    expect(cantTake(b, {}, NOW, "gate")).toBe("");
  });
});

describe("an agent's request: a line in its own reply, shown, never acted on alone", () => {
  it("reads the three kinds from the last line, and the reply without it", () => {
    const run = readRequest('Tests are flaky here.\n{"bitagentsRequest":{"kind":"run","job":"gate","why":"needs more cores"}}');
    expect(run).toEqual({ request: { kind: "run", job: "gate", needs: {}, why: "needs more cores" }, text: "Tests are flaky here." });
    const start = readRequest('{"bitagentsRequest":{"kind":"start","agent":"codex","repo":"bitportal","text":"Profile the crossing","needs":{"gpu":true}}}');
    expect(start?.request).toEqual({ kind: "start", agent: "codex", repo: "bitportal", text: "Profile the crossing", needs: { gpu: true, repo: "bitportal" }, why: "" });
    expect(readRequest('{"bitagentsRequest":{"kind":"machines"}}')?.request.kind).toBe("machines");
  });
  it("ignores anything else", () => {
    for (const t of [
      "no request",
      '{"bitagentsRequest":{"kind":"run","job":"npm test; rm -rf ~"}}',
      '{"bitagentsRequest":{"kind":"shell","command":"ls"}}',
      '{"bitagentsRequest":{"kind":"start","agent":"gpt","repo":"x","text":"y"}}',
      '{"bitagentsRequest":{"kind":"run","job":"gate"}}\nand then more words',
      '{"bitagentsRequest": not json',
    ])
      expect(readRequest(t)).toBeNull();
  });
  it("sends an agent only names, never a folder's path, and frames a run's result as a computer's", () => {
    const text = machinesSummary([box("desktop")]);
    expect(text).toMatch(/desktop: Ubuntu 24.04, 8 cores/);
    expect(text).toMatch(/repositories: bitportal/);
    expect(text).toMatch(/named jobs: gate/);
    expect(text).not.toMatch(/\/home\//);
    const report = runReport("desktop", readRun({ run: "0123456789ab", job: "gate", state: "passed", exit: 0, seconds: 41, tail: "301 passed" })!);
    expect(report).toMatch(/not your owner's words/);
    expect(report).toMatch(/gate on desktop: passed \(exit 0\) after 41 s/);
  });
});

it("keeps the project picker separate from job discovery past sixty folders", () => {
  const projects = Array.from({length:141},(_,i)=>({name:"Project "+i,folder:"/work/Project "+i}));
  const bad = [{name:"../etc",folder:"/etc"},{name:"invalid",folder:"bad\nfolder"}];
  const info = readResources({ok:true,resources:{repos:[],projects:[...projects,...bad]}})!;
  expect(info.projects).toEqual(projects);
  expect(info.repos).toEqual([]);
});
