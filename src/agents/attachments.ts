import { isHex64, sealTemplate, verifyEvent, type NostrEvent } from "@nswp/core";
import type { quietVault } from "../shared/session.js";

type Vault = NonNullable<Awaited<ReturnType<typeof quietVault>>>;
const SITE = "https://blossom.bitblocks.network";
const BINARY = "application/octet-stream";
const MAX = 2_000_000;
/** The largest file sent, before the bytes encryption adds. */
export const MOST_FILE = MAX - 28;
const http = { credentials: "omit", redirect: "error", cache: "no-store", referrerPolicy: "no-referrer" } as const;
const now = () => Math.floor(Date.now() / 1000);
const hex = (bytes: Uint8Array) => Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
export const hashOf = async (data: ArrayBuffer) => hex(new Uint8Array(await crypto.subtle.digest("SHA-256", data)));
const formats = new Map(Object.entries({
  png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp",
  mp3: "audio/mpeg", wav: "audio/wav", ogg: "audio/ogg", m4a: "audio/mp4", mp4: "video/mp4",
  webm: "video/webm", txt: "text/plain", md: "text/plain",
}));
function format(name: string, type: string) {
  const ext = /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase() ?? "";
  return ext === "webm" && type === "audio/webm" ? type : formats.get(ext);
}
function ensure(ok: unknown): asserts ok {
  if (!ok) throw Error("Temporary attachment is unavailable.");
}
export function mediaType(file: File) {
  const mime = format(file.name, file.type);
  if (!mime || file.name.length > 120) throw Error("Choose a picture, audio clip, short video, text or Forge review.");
  if (!file.size || file.size > MOST_FILE) throw Error("Choose a non-empty file under 2 MB.");
  return mime;
}

/** How long the file host keeps a file, in seconds. Pictures stay up to a week (the owner, 2026-12-22: "Like 7 days
 *  maybe"), the rest a day. It lets the oldest go sooner where their room for these is full. */
export const DAY = 86400, WEEK = 7 * DAY;
export const WEEK_WORDS = "Pictures, and what opens them, are deleted after 7 days at most.";
/** Their yes to put exactly this file on our file host, for that long. Written here, never by a computer (nswp-agents D399). */
export function signUpload(hash: string, vault: Pick<Vault,"sign">, keep: typeof DAY | typeof WEEK = DAY) {
  ensure(isHex64(hash));
  return vault.sign({ kind:24242, created_at:now(), content:"Upload a temporary agent attachment",
    tags:[["t","upload"],["server",new URL(SITE).hostname],["x",hash],["expiration",String(now()+300)],
      ["purpose","bitblocks.agents"],["retention",String(keep)]] });
}
/** The file host no longer has it: it may let a file go before its day ends. */
export class FileLost extends Error {}

// Both directions use fresh per-file keys. Only ciphertext and its digest reach the server.
// The signed seal is bound to the recipient and thread even if someone quotes it elsewhere.
export async function upload(file: File, to: string, session: string, vault: Pick<Vault,"sign"|"sealTo">,
  active: () => boolean, request = fetch, onSealed?: (id:string,expires:number)=>void, keep: typeof DAY | typeof WEEK = DAY) {
  const mime = mediaType(file);
  const raw = crypto.getRandomValues(new Uint8Array(32));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  try {
    const key = await crypto.subtle.importKey("raw", raw, "AES-GCM", false, ["encrypt"]);
    const cipher = await crypto.subtle.encrypt({name:"AES-GCM", iv}, key, await file.arrayBuffer());
    const body = new Uint8Array(iv.length + cipher.byteLength);
    body.set(iv);
    body.set(new Uint8Array(cipher), iv.length);
    const hash = await hashOf(body.buffer);
    const size = body.length;
    ensure(active());
    const auth = await signUpload(hash, vault, keep);
    const proof = btoa(JSON.stringify(auth)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
    const headers = { Authorization:"Nostr " + proof, "X-SHA-256":hash };
    ensure(active());
    const check = await request(SITE+"/upload", { ...http, method:"HEAD", signal:AbortSignal.timeout(12000),
      headers:{ ...headers, "X-Content-Length":String(size), "X-Content-Type":BINARY } });
    ensure(active() && check.ok && check.headers.get("X-Agent-Retention") === String(keep));
    const result = await request(SITE+"/upload", { ...http, method:"PUT", signal:AbortSignal.timeout(30000),
      headers:{ ...headers, "Content-Type":BINARY }, body });
    ensure(active() && result.ok);
    const receipt = await result.json();
    const expires = receipt.expires;
    ensure(receipt.sha256 === hash && receipt.size === size && Number.isSafeInteger(expires) && expires > now() && expires <= now()+keep+120);
    const content = await vault.sealTo(to, JSON.stringify({v:1, to, session, name:file.name, mime, hash, size, expires, key:hex(raw)}));
    ensure(active());
    const bitagentsFile = await vault.sign(sealTemplate(content, now()));
    ensure(active());
    onSealed?.(bitagentsFile.id,expires*1000);
    return JSON.stringify({bitagentsFile});
  } finally { raw.fill(0); }
}

export function splitFile(text: string) {
  const tail = text.split("\n").at(-1)!;
  if (!tail.startsWith('{"bitagentsFile":')) return { text };
  const words = text.slice(0,-tail.length).trimEnd();
  try {
    const seal = JSON.parse(tail).bitagentsFile;
    if (seal?.kind === 13 && verifyEvent(seal)) return { text:words, seal:seal as NostrEvent };
  } catch { /* do not read ciphertext aloud */ }
  return { text:words + " [Invalid attachment]" };
}

export async function download(seal: NostrEvent, from: string, session: string, vault: Pick<Vault,"open"|"pubkey">,
  active: () => boolean, request = fetch) {
  ensure(seal.kind === 13 && seal.pubkey === from && verifyEvent(seal));
  const d = JSON.parse(await vault.open(seal));
  ensure(active() && d.v === 1 && d.to === vault.pubkey && d.session === session &&
    Number.isSafeInteger(d.expires) && d.expires > now() && d.expires <= now()+WEEK+120 &&
    Number.isSafeInteger(d.size) && d.size > 28 && d.size <= MAX && isHex64(d.hash) && isHex64(d.key) &&
    typeof d.name === "string" && d.name.length <= 120 && typeof d.mime === "string" && format(d.name,d.mime) === d.mime);
  const bytes = await decryptPart(d, active, request);
  return { file:new File([bytes], d.name, {type:d.mime}), expires:Number(d.expires) };
}

export async function decryptPart(d:{hash:string; key:string; size:number; expires:number}, active:()=>boolean, request=fetch) {
  ensure(active() && Number.isSafeInteger(d.expires) && d.expires > now() && d.expires <= now()+WEEK+120 &&
    Number.isSafeInteger(d.size) && d.size > 28 && d.size <= MAX && isHex64(d.hash) && isHex64(d.key));
  const res = await request(SITE+"/"+d.hash, {...http, signal:AbortSignal.timeout(30000)});
  if (res.status === 404) throw new FileLost();
  ensure(active() && res.ok && Number(res.headers.get("content-length")) === d.size);
  const data = await res.arrayBuffer();
  ensure(active() && data.byteLength === d.size && await hashOf(data) === d.hash && d.expires > now());
  const raw = Uint8Array.from(d.key.match(/../g)!, (byte: string) => parseInt(byte,16));
  const key = await crypto.subtle.importKey("raw",raw,"AES-GCM",false,["decrypt"]);
  raw.fill(0);
  const bytes = await crypto.subtle.decrypt({name:"AES-GCM",iv:data.slice(0,12)},key,data.slice(12));
  ensure(active() && d.expires > now());
  return bytes;
}

export function previewFile(box: HTMLElement, file: File, mime: string) {
  const url = URL.createObjectURL(file);
  const name = document.createElement("a");
  name.textContent = file.name;
  name.href = url;
  name.download = file.name;
  box.append(name);
  if (mime === "text/plain" && file.size <= 64000 && /\.md$/i.test(file.name)) {
    const preview = document.createElement("div");
    box.append(preview);
    void Promise.all([file.text(), import("./rich.js")]).then(([text, { richText }]) => {
      if (preview.isConnected) preview.append(richText(text));
    }).catch(() => { preview.textContent = "Preview unavailable."; });
  } else if (!mime.startsWith("text/")) {
    const media = document.createElement(mime.startsWith("image/") ? "img" : mime.startsWith("audio/") ? "audio" : "video");
    if (media instanceof HTMLMediaElement) media.controls = true;
    else media.alt = file.name;
    media.src = url;
    box.append(media);
  }
  return () => { URL.revokeObjectURL(url); box.replaceChildren(); };
}
