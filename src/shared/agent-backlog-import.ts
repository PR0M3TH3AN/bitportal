/** Local review of backlog-import.mjs output. These files are untrusted.
 * They cannot choose an event, recipient, action, signing permission or item status. */
export const MAX_SNAPSHOT_BYTES = 4 * 1024 * 1024;
export const MAX_PROPOSALS = 1000;
export const PAGE_SIZE = 20;

export type Proposal = Readonly<{ area: string; title: string; body: string; priority: number }>;

function field(value: unknown, limit: number, line = false) {
  if (typeof value !== "string" || value.length > limit || /[\p{Cc}\p{Cf}\p{Cs}]/u.test(value.replace(/[\n\r\t]/gu, ""))) throw Error();
  return line ? value.trim().replace(/\s+/g, " ") : value.trim();
}

/** Strict subset of D348 readFields. Never silently trim an oversized title into another item's key. */
export function parseSnapshot(bytes: ArrayBuffer): readonly Proposal[] {
  if (!bytes.byteLength || bytes.byteLength > MAX_SNAPSHOT_BYTES) throw Error("Choose a nonempty JSON file up to 4 MB.");
  let source;
  try {
    source = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    if (!source || Object.keys(source).length !== 1 || !Array.isArray(source.items)) throw Error();
  } catch {
    throw Error("Choose the JSON output from backlog-import.mjs.");
  }
  if (!source.items.length || source.items.length > MAX_PROPOSALS) throw Error("Choose a snapshot with 1 to 1,000 requests.");
  return Object.freeze(source.items.map((raw: unknown, i: number) => {
    try {
      if (!raw || typeof raw !== "object" || Object.keys(raw).length !== 4) throw Error();
      const row = raw as Record<string, unknown>;
      const title = field(row.title, 160, true);
      const area = field(row.area, 40, true);
      const priority = row.priority;
      const body = field(row.body, 4000);
      if (!title || !/^[A-Za-z0-9][\w .+-]{0,39}$/.test(area) ||
          typeof priority !== "number" || !Number.isInteger(priority) || priority < 0 || priority > 3) throw Error();
      return Object.freeze({ area, title, body, priority });
    } catch {
      throw Error(`Request ${i + 1} has invalid fields. Check title, area, priority and body.`);
    }
  }));
}

export function sourceLabels(body: string) {
  const done = /^Done in source\. |^(?:State|Status):\s*done\b/im.test(body);
  const held = /^(?:State|Status):\s*(?:on hold|held)\b|^(?:Done in source\. )?From [^\n]+?\.md: On hold\b/im.test(body);
  return [done ? "Done in source" : "", held ? "On hold in source" : ""].filter(Boolean);
}

// Match the runner import's area and lowercase title exactly. An ambiguous key is never a silent overwrite.
const key = (item: Pick<Proposal, "area" | "title">) => item.area + "\n" + item.title.toLowerCase();
const same = (a: Proposal, b: Proposal) => a.title === b.title && a.priority === b.priority && a.body === b.body;

function index(items: readonly Proposal[]) {
  const rows = new Map<string, Proposal[]>();
  let repeated = 0;
  for (const item of items) {
    const id = key(item);
    const variants = rows.get(id) ?? [];
    if (variants.some(prior => same(prior, item))) repeated++;
    else variants.push(item);
    rows.set(id, variants);
  }
  return { rows, repeated };
}

export type Difference = "Original" | "Unchanged" | "Updated" | "Missing from comparison" | "Added later" | "Conflicting copies";
export interface ReviewRow {
  original: Proposal[];
  comparison: Proposal[];
  difference: Difference;
  existing: boolean;
}

export function reconcile(original: readonly Proposal[], comparison?: readonly Proposal[], loaded: readonly Pick<Proposal, "area" | "title">[] = []) {
  const first = index(original);
  const second = index(comparison ?? []);
  const existing = new Set(loaded.map(key));
  const rows: ReviewRow[] = [];
  for (const id of new Set([...first.rows.keys(), ...second.rows.keys()])) {
    const a = first.rows.get(id) ?? [];
    const b = second.rows.get(id) ?? [];
    const difference = a.length > 1 || b.length > 1 ? "Conflicting copies" :
      !a.length ? "Added later" : !comparison ? "Original" : !b.length ? "Missing from comparison" :
      same(a[0]!, b[0]!) ? "Unchanged" : "Updated";
    rows.push({ original: a, comparison: b, difference, existing: existing.has(id) });
  }
  return { rows, originalCount: first.rows.size, comparisonCount: second.rows.size, repeated: first.repeated + second.repeated };
}
