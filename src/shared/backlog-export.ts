/**
 * The backlog's export, kept as a private file on BitRelay's Blossom under the visitor's own key (nswp-agents D348; the
 * owner's word of 2026-12-19: "lets use blossom. not dropbox", "the same nostr bitlogin account", "my key for ... blossom
 * storage"). A runner hands over the export in parts; this page seals it and keeps it.
 *
 * - **The file** is sealed the way BitLogin's Files seals a private file (`sealFile` in its drive/blossom.ts):
 *   AES-256-GCM, a fresh 32-byte key, a 12-byte IV, the blob `IV ‖ ciphertext+tag`, sent as application/octet-stream.
 *   Blossom keeps it by its hash, readable by anyone who has the hash, so the key is what keeps it private.
 * - **Upload** is Blossom as BitLogin uses it: `HEAD /upload` first, then `PUT /upload`, with a kind 24242 token naming
 *   the verb, the server and the hash, for five minutes. BitRelay counts it against the visitor's own room.
 * - **Where it is** goes in a note only they can open: kind 30078, `d` = `bitportal/backlog-export`, sealed to their own
 *   key by their signer (the same as BitPortal's settings). It lists the last three exports, each with its hash and key.
 *   A restore reads that note, fetches the newest, checks its hash and opens it. Older files are deleted from Blossom.
 *
 * BitLogin's Files keeps folders in its own sealed index, which no site may write, and a site can save a file there only
 * with a press each time. So the export isn't in a Files folder; it is the same kind of file, on the same server, under
 * the same account.
 */
import { verifyEvent, type NostrEvent } from "@nswp/core";

export const EXPORT_SERVER = "https://blossom.bitblocks.network";
export const EXPORT_NOTE_D = "bitportal/backlog-export";
export const EXPORTS_KEPT = 3;
const BINARY = "application/octet-stream";
const MAX = 2_000_000;
const http = { credentials: "omit", redirect: "error", cache: "no-store", referrerPolicy: "no-referrer" } as const;
const nowS = () => Math.floor(Date.now() / 1000);
const hexOf = (b: Uint8Array): string => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
const bytesOf = (h: string): Uint8Array<ArrayBuffer> => new Uint8Array((h.match(/../g) ?? []).map((x) => parseInt(x, 16)));
export const sha256Hex = async (data: Uint8Array<ArrayBuffer>): Promise<string> => hexOf(new Uint8Array(await crypto.subtle.digest("SHA-256", data)));

export interface ExportVault {
  pubkey: string;
  sign(t: { kind: number; created_at: number; tags: string[][]; content: string }): Promise<NostrEvent>;
  seal(text: string): Promise<string>;
  open(note: NostrEvent): Promise<string>;
}
/** One kept export, as the note lists it. */
export interface KeptExport {
  sha256: string;
  size: number;
  key: string;
  server: string;
  at: number;
  items: number;
  /** The plain export's own hash: an unchanged backlog isn't kept again. */
  plain: string;
}

/** A private file, sealed as BitLogin's Files seals one: `{body: IV ‖ ciphertext+tag, key: hex}`. */
export async function sealFile(plain: Uint8Array<ArrayBuffer>): Promise<{ body: Uint8Array<ArrayBuffer>; key: string }> {
  const raw = crypto.getRandomValues(new Uint8Array(32));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  try {
    const k = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt"]);
    const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, k, plain));
    const body = new Uint8Array(iv.length + cipher.length);
    body.set(iv);
    body.set(cipher, iv.length);
    return { body, key: hexOf(raw) };
  } finally {
    raw.fill(0);
  }
}
/** What `sealFile` sealed, opened with its key; throws if it was changed. */
export async function openFile(body: Uint8Array<ArrayBuffer>, key: string): Promise<Uint8Array<ArrayBuffer>> {
  const k = await crypto.subtle.importKey("raw", bytesOf(key), "AES-GCM", false, ["decrypt"]);
  return new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: body.slice(0, 12) }, k, body.slice(12)));
}

/** A Blossom token (BUD-11) for `verb` on `hash`, signed by the visitor: the header's value. */
async function token(vault: ExportVault, verb: "upload" | "delete" | "get", hash: string, server: string): Promise<string> {
  const e = await vault.sign({
    kind: 24242,
    created_at: nowS() - 30,
    content: verb === "upload" ? "Keep the backlog's export" : verb === "delete" ? "Delete an old backlog export" : "Read the backlog's export",
    tags: [["t", verb], ["expiration", String(nowS() + 300)], ["server", new URL(server).hostname.toLowerCase()], ["x", hash]],
  });
  return "Nostr " + btoa(JSON.stringify(e)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
}

/** Upload a sealed file to Blossom (`HEAD /upload`, then `PUT /upload`). Returns its hash, or throws with why. */
export async function uploadSealed(body: Uint8Array<ArrayBuffer>, vault: ExportVault, o: { server?: string; request?: typeof fetch } = {}): Promise<{ sha256: string; size: number }> {
  const server = o.server ?? EXPORT_SERVER;
  const request = o.request ?? fetch;
  if (body.length > MAX) throw Error(`The export is ${Math.round(body.length / 1000)} KB, over Blossom's 2 MB a file.`);
  const sha256 = await sha256Hex(body);
  const auth = await token(vault, "upload", sha256, server);
  const check = await request(`${server}/upload`, { ...http, method: "HEAD", signal: AbortSignal.timeout(12_000), headers: { Authorization: auth, "X-SHA-256": sha256, "X-Content-Length": String(body.length), "X-Content-Type": BINARY } });
  if (!check.ok) throw Error(`Blossom won't take it: ${check.headers.get("X-Reason") || check.status}`);
  const put = await request(`${server}/upload`, { ...http, method: "PUT", signal: AbortSignal.timeout(60_000), headers: { Authorization: auth, "X-SHA-256": sha256, "Content-Type": BINARY }, body: body as BodyInit });
  if (!put.ok) throw Error(`Blossom didn't keep it: ${put.headers.get("X-Reason") || put.status}`);
  const d = (await put.json().catch(() => null)) as { sha256?: unknown; size?: unknown } | null;
  if (d?.sha256 !== sha256 || d.size !== body.length) throw Error("Blossom's answer doesn't match what was sent.");
  return { sha256, size: body.length };
}

/** The note that says where the exports are, for the visitor's signer to sign; its words sealed to themselves. */
export async function exportNote(kept: readonly KeptExport[], vault: ExportVault): Promise<NostrEvent> {
  const content = await vault.seal(JSON.stringify({ v: 1, exports: kept.slice(0, EXPORTS_KEPT) }));
  return vault.sign({ kind: 30078, created_at: nowS(), tags: [["d", EXPORT_NOTE_D]], content });
}

/** The exports a note lists, newest first; [] where it can't be opened or read. */
export async function readExportNote(note: NostrEvent | null, vault: ExportVault): Promise<KeptExport[]> {
  if (!note || note.kind !== 30078 || note.pubkey !== vault.pubkey || !verifyEvent(note) || !note.tags.some((t) => t[0] === "d" && t[1] === EXPORT_NOTE_D)) return [];
  try {
    const c = JSON.parse(await vault.open(note)) as { v?: unknown; exports?: unknown };
    if (c.v !== 1 || !Array.isArray(c.exports)) return [];
    return c.exports
      .filter((x): x is KeptExport => !!x && typeof x === "object" && /^[0-9a-f]{64}$/.test((x as KeptExport).sha256) && /^[0-9a-f]{64}$/.test((x as KeptExport).key) && typeof (x as KeptExport).server === "string" && (x as KeptExport).server.startsWith("https://"))
      .sort((a, b) => b.at - a.at)
      .slice(0, EXPORTS_KEPT);
  } catch {
    return [];
  }
}

/**
 * Keep one export: seal it, upload it, and say where in the note (with the two before it). Returns the new note to
 * publish, the list, and the files to delete; `unchanged` when the backlog is as the newest export already has it.
 */
export async function keepExport(text: string, items: number, before: readonly KeptExport[], vault: ExportVault, o: { server?: string; request?: typeof fetch } = {}): Promise<{ unchanged: true } | { unchanged: false; note: NostrEvent; kept: KeptExport[]; drop: KeptExport[] }> {
  const plainBytes = new TextEncoder().encode(text);
  const plain = await sha256Hex(plainBytes);
  if (before[0]?.plain === plain) return { unchanged: true };
  const { body, key } = await sealFile(plainBytes);
  const server = o.server ?? EXPORT_SERVER;
  const up = await uploadSealed(body, vault, o);
  const all = [{ ...up, key, server, at: nowS(), items, plain }, ...before.filter((x) => x.sha256 !== up.sha256)];
  return { unchanged: false, note: await exportNote(all, vault), kept: all.slice(0, EXPORTS_KEPT), drop: all.slice(EXPORTS_KEPT) };
}

/** Delete an old export's file from Blossom (BUD-12). True when it's gone. */
export async function dropExport(x: KeptExport, vault: ExportVault, request: typeof fetch = fetch): Promise<boolean> {
  const r = await request(`${x.server}/${x.sha256}`, { ...http, method: "DELETE", signal: AbortSignal.timeout(12_000), headers: { Authorization: await token(vault, "delete", x.sha256, x.server) } });
  return r.ok || r.status === 404;
}

/** Fetch and open a kept export: its words, after its hash and its seal are checked. */
export async function restoreExport(x: KeptExport, request: typeof fetch = fetch): Promise<string> {
  const r = await request(`${x.server}/${x.sha256}`, { ...http, method: "GET", signal: AbortSignal.timeout(30_000) });
  if (!r.ok) throw Error(`Blossom didn't give it back (${r.status}).`);
  const body = new Uint8Array(await r.arrayBuffer());
  if ((await sha256Hex(body)) !== x.sha256) throw Error("What came back isn't the file that was kept.");
  return new TextDecoder().decode(await openFile(body, x.key));
}
