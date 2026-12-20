import { readItem } from "../shared/agent-backlog.js";
import type { Agents, HostAnswer } from "../shared/agents.js";
import { canReviewBacklog, reviewBacklog } from "../shared/session.js";

const PAGE = 24 * 1024;
const MAX = 8 * 1024 * 1024;
const FILE = "backlog.json";
type Page = (request: Record<string, unknown>) => Promise<HostAnswer>;

function check(ok: unknown): asserts ok {
  if (!ok) throw Error("Incomplete backlog snapshot.");
}

async function digest(bytes: Uint8Array<ArrayBuffer>) {
  const sum = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(sum), byte => byte.toString(16).padStart(2, "0")).join("");
}

// A sealed, sequential read of the runner's frozen JSON, never the abbreviated
// text of a list row. Failure at any point discards the incomplete snapshot.
export async function collectSnapshot(page: Page, active: () => boolean, progress: (percent: number) => void) {
  let bytes: Uint8Array<ArrayBuffer> | undefined;
  let offset = 0;
  let snapshot = "";
  let count = 0, answered = 0, relays = 0;
  try {
    for (;;) {
      check(active());
      const reply = await page({ op: "driveSnapshot", ...(offset ? { snapshot, offset } : {}) });
      const c = reply.content;
      check(active() && reply.ok && reply.answered && c.ok === true && c.v === 1 && c.offset === offset);
      if (!bytes) {
        check(typeof c.snapshot === "string" && /^[a-f0-9]{64}$/.test(c.snapshot));
        check(typeof c.size === "number" && Number.isInteger(c.size) && c.size > 0 && c.size <= MAX);
        check(typeof c.count === "number" && Number.isInteger(c.count) && c.count > 0 && c.count <= 5000);
        check(typeof c.relays === "number" && Number.isInteger(c.relays) && c.relays >= 1 && c.relays <= 9);
        check(typeof c.answered === "number" && Number.isInteger(c.answered) && c.answered >= c.relays / 2 && c.answered <= c.relays);
        snapshot = c.snapshot;
        count = c.count;
        answered = c.answered;
        relays = c.relays;
        bytes = new Uint8Array(c.size);
      }
      check(c.snapshot === snapshot && c.size === bytes.length && c.count === count && c.answered === answered && c.relays === relays);
      check(typeof c.data === "string" && c.data.length <= 4 * PAGE / 3);
      const block = atob(c.data);
      check(block.length === Math.min(PAGE, bytes.length - offset));
      for (let i = 0; i < block.length; i++) bytes[offset++] = block.charCodeAt(i);
      progress(Math.floor(100 * offset / bytes.length));
      if (offset === bytes.length) break;
    }
    check(await digest(bytes) === snapshot && active());
    const json = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    check(json?.v === 1 && typeof json.exported === "string" && Number.isFinite(Date.parse(json.exported)));
    check(Array.isArray(json.items) && json.items.length === count);
    const ids = new Set<string>();
    for (const entry of json.items) {
      const item = readItem(entry);
      check(item && !ids.has(item.id) && typeof entry.body === "string" && Array.isArray(entry.history));
      ids.add(item.id);
    }
    return { bytes, count, answered, relays, at: new Date(json.exported) };
  } catch {
    bytes?.fill(0);
    throw Error("No complete snapshot. Check your computer, roster and relays, then try again.");
  }
}

type Snapshot = Awaited<ReturnType<typeof collectSnapshot>>;

/** BitRelay allows 2 MB including the 28-byte private envelope. Split only
 * between complete items. Each part requires a separate confirmation. */
export function splitForDrive(snapshot: Snapshot): Snapshot[] {
  const limit = 2_000_000 - 28;
  if (snapshot.bytes.length <= limit) return [snapshot];
  const encoder = new TextEncoder();
  const {items, exported} = JSON.parse(new TextDecoder("utf-8", {fatal:true}).decode(snapshot.bytes));
  const groups: unknown[][] = [[]];
  let size = 0;
  // Leave space for the timestamp and part metadata.
  const budget = limit - 256;
  for (const item of items) {
    const length = encoder.encode(JSON.stringify(item)).length + 1;
    check(length <= budget);
    if (size + length > budget) { groups.push([]); size = 0; }
    groups.at(-1)!.push(item);
    size += length;
  }
  const parts = groups.map((group, i) => {
    const file = {v:1, exported, part:i+1, parts:groups.length, total:snapshot.count, items:group};
    const bytes = encoder.encode(JSON.stringify(file) + "\n");
    check(bytes.length <= limit);
    return { ...snapshot, bytes, count:group.length };
  });
  snapshot.bytes.fill(0);
  return parts;
}

// Only BitLogin controls the destination, encryption and save prompt. Never
// use a public file picker, direct Blossom request or generic signing grant.
export async function saveSnapshot(owner: string, snapshot: Snapshot, active: () => boolean, review = reviewBacklog) {
  const size = snapshot.bytes.byteLength;
  try {
    if (!active() || !size) return null;
    const receipt = await review({ op: "export", owner, name: FILE, bytes: snapshot.bytes });
    if (!active() || !receipt || typeof receipt !== "object" || !("saved" in receipt)) return null;
    const saved = receipt.saved;
    if (!saved || typeof saved !== "object" || !("private" in saved) || saved.private !== true ||
        !("size" in saved) || saved.size !== size || "url" in saved ||
        !("name" in saved) || typeof saved.name !== "string" || !saved.name || saved.name.length > 120) return null;
    return saved.name;
  } catch {
    return null;
  } finally {
    snapshot.bytes.fill(0);
  }
}

export function exportView(dialog: HTMLDialogElement, agents: Agents, owner: () => string | null) {
  const box = document.createElement("details");
  const title = document.createElement("summary");
  title.textContent = "Private export to BitLogin Drive";
  const description = document.createElement("p");
  description.textContent = "Save the full backlog, including descriptions, checks and recent history. Filters here don’t apply. BitLogin asks before saving to your private Agents folder on Blossom. The copy stays until you delete it in Drive.";
  const status = document.createElement("p");
  status.setAttribute("role", "status");
  const controls = document.createElement("div");
  controls.className = "backlog-actions";
  const prepare = document.createElement("button");
  const save = document.createElement("button");
  const discard = document.createElement("button");
  prepare.type = save.type = discard.type = "button";
  prepare.textContent = "Prepare export";
  save.textContent = "Review in BitLogin";
  discard.textContent = "Discard";
  controls.append(prepare, save, discard);
  box.append(title, description, status, controls);
  dialog.querySelector("#backlog-new")!.before(box);

  let parts: Snapshot[] = [];
  let saved = 0;
  let reviewing: Snapshot | undefined;
  let account: string | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let sequence = 0;
  function reset(message = "") {
    ++sequence;
    clearTimeout(timer);
    reviewing?.bytes.fill(0);
    reviewing = undefined;
    for (const part of parts) part.bytes.fill(0);
    parts = [];
    saved = 0;
    account = null;
    save.hidden = discard.hidden = true;
    prepare.disabled = false;
    discard.textContent = "Discard";
    status.textContent = message;
  }
  const unavailable = "Private exports need a BitLogin client with one-time backlog review.";
  function supported() {
    const key = owner();
    return !!key && canReviewBacklog(key);
  }
  function active(id: number) {
    return sequence === id && dialog.open && box.open && account === owner() && supported();
  }
  prepare.onclick = async () => {
    reset();
    account = owner();
    const id = sequence;
    if (!active(id)) return reset(unavailable);
    const runner = agents.computers().find(v => v.host.owner === account && v.backlog?.runner && !v.trouble);
    if (!runner) return reset("Connect a computer listed in your backlog roster first.");
    prepare.disabled = true;
    discard.hidden = false;
    status.textContent = "Reading from " + runner.host.name + "…";
    try {
      const snapshot = await collectSnapshot(request => agents.ask(runner.host, "backlog", request, 45_000),
        () => active(id) && agents.computers().some(v => v.host.owner === account && v.host.pubkey === runner.host.pubkey && v.backlog?.runner),
        percent => { status.textContent = "Reading backlog… " + percent + "%"; });
      if (!active(id)) { snapshot.bytes.fill(0); return; }
      const size = snapshot.bytes.length;
      parts = splitForDrive(snapshot);
      const split = parts.length > 1 ? " BitRelay needs " + parts.length + " files. Approve each part separately." : "";
      const coverage = snapshot.answered === snapshot.relays ? "" : " Some relays were offline. Recent changes may be missing.";
      status.textContent = FILE + " · " + snapshot.count + " items · " + Math.ceil(size / 1024) +
        " KB · " + snapshot.at.toLocaleString() + " · " + snapshot.answered + "/" + snapshot.relays + " relays answered." + coverage + split;
      save.textContent = parts.length > 1 ? "Review part 1 in BitLogin" : "Review in BitLogin";
      save.hidden = false;
      timer = setTimeout(() => reset("Preview expired. Prepare a new export."), 300_000);
    } catch {
      if (sequence === id) reset("Couldn’t prepare the export. Check that your backlog has items and your runner supports private exports.");
    }
  };
  save.onclick = async () => {
    const id = sequence;
    if (!parts.length || !account || !active(id)) return reset();
    if (reviewing) return;
    const snapshot = reviewing = parts.shift()!;
    clearTimeout(timer);
    save.hidden = discard.hidden = true;
    status.textContent = "Waiting for BitLogin…";
    const name = await saveSnapshot(account, snapshot, () => active(id));
    if (sequence !== id) return;
    reviewing = undefined;
    if (!active(id)) return reset();
    if (!name) return reset("Save unconfirmed. Check your Drive before retrying.");
    saved++;
    if (!parts.length) return reset(saved === 1 ? "Saved privately in Drive as " + name : "All " + saved + " parts saved privately in Drive.");
    status.textContent = "Saved part " + saved + " as " + name + ". " + parts.length + " remaining.";
    save.textContent = "Review part " + (saved + 1) + " in BitLogin";
    discard.textContent = "Discard remaining";
    save.hidden = discard.hidden = false;
    timer = setTimeout(() => reset("Preview expired. Saved parts remain in Drive."), 300_000);
  };
  discard.onclick = () => reset(saved ? "Discarded remaining parts. Saved parts remain in Drive." : "Discarded.");
  box.ontoggle = () => {
    reset();
    if (box.open && !supported()) {
      prepare.disabled = true;
      status.textContent = unavailable;
    }
  };
  const close = () => { box.open = false; reset(); };
  dialog.addEventListener("close", close);
  reset();
  return close;
}
