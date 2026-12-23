// The pictures of a thread, in place: those its agent sent, those it looked at (nswp-agents D393), and those in the
// person's own messages (D398). Its computer seals
// several together in one file on Blossom and says where each one starts; they are opened here and kept in memory only.
import type { HostAnswer } from "../shared/agents.js";
import { decryptPart, FileLost, MOST_FILE, WEEK_WORDS } from "./attachments.js";

/** Asked for at once: the computer takes 16. */
const AT_ONCE = 12;
/** Kept here while the thread is open, before those out of the chat are let go. */
const MOST_KEPT = 80_000_000;
const ID = /^[a-f0-9]{32}$/;
const count = (v: unknown): v is number => typeof v === "number" && Number.isSafeInteger(v) && v >= 0;

/** A picture by its own first bytes, never by its name; "" for anything else (an SVG too: it is never drawn here). */
export function pictureType(b: Uint8Array): string {
  const at = (from: number, ...bytes: number[]) => bytes.every((x, i) => b[from + i] === x);
  return at(0, 137, 80, 78, 71, 13, 10, 26, 10) ? "image/png" : at(0, 255, 216, 255) ? "image/jpeg" :
    at(0, 71, 73, 70, 56) && (b[4] === 55 || b[4] === 57) && b[5] === 97 ? "image/gif" :
    at(0, 82, 73, 70, 70) && at(8, 87, 69, 66, 80) ? "image/webp" : "";
}

interface Bundle { hash: string; key: string; size: number; expires: number; pictures: { id: string; start: number; length: number }[] }
/** A computer's answer to `pictures`, read. */
export function readBundles(c: Record<string, unknown>): { bundles: Bundle[]; left: string[]; gone: string[] } {
  const ids = (v: unknown) => Array.isArray(v) ? v.filter((x): x is string => typeof x === "string" && ID.test(x)).slice(0, 16) : [];
  const bundles: Bundle[] = [];
  for (const v of Array.isArray(c.bundles) ? c.bundles.slice(0, 16) : []) {
    if (!v || typeof v !== "object" || typeof v.hash !== "string" || typeof v.key !== "string" || !count(v.size) || !count(v.expires) || !Array.isArray(v.pictures)) continue;
    const pictures = v.pictures.slice(0, 16).filter((p: Record<string, unknown> | null) => p && typeof p.id === "string" && ID.test(p.id) && count(p.start) && count(p.length) && p.length > 0 && p.start + p.length <= v.size - 28);
    bundles.push({ hash: v.hash, key: v.key, size: v.size, expires: v.expires, pictures: pictures.map((p: { id: string; start: number; length: number }) => ({ id: p.id, start: p.start, length: p.length })) });
  }
  return { bundles, left: ids(c.left), gone: ids(c.gone) };
}

/** The sealed file its computer waits to send, until they have signed for it (nswp-agents D399): never one too large. */
export function unsignedFile(c: Record<string, unknown>): string {
  const all = Array.isArray(c.sign) ? c.sign : [], f = all[0] as { hash?: unknown; size?: unknown } | undefined;
  return all.length === 1 && typeof f?.hash === "string" && /^[a-f0-9]{64}$/.test(f.hash) && count(f.size) && f.size > 28 && f.size <= MOST_FILE + 28 ? f.hash : "";
}
/** How they sign for an upload. Pictures go to the file host under their own key. */
export interface Signing {
  /** Whether that needs no window: found out by itself. */
  held(): Promise<boolean>;
  /** From a press: "" once they allowed it, else what to say. */
  allow(): Promise<string>;
  /** The signed proof for one sealed file, as text. */
  sign(hash: string): Promise<string>;
  /** Whether its computer has them kept for a week. One from before puts them up for a day. */
  week(): boolean;
}
export interface Asked { proof?: string; lost?: string[] }

/** `named`: its name stands above it already, as in a reply. */
export interface Picture { id: string; name: string; named?: boolean }
export interface PictureView {
  /** One picture's place in the chat: filled when it comes near the view. */
  show(picture: Picture): HTMLElement;
  /** The chat moved or was drawn again: ask for what is near the view. */
  look(): void;
  /** They allowed files elsewhere, by sending one: what waits for that comes by itself. */
  allowed(): void;
  clear(): void;
}

export function pictureView(record: HTMLElement, ask: (ids: string[], more: Asked) => Promise<HostAnswer>, active: () => boolean, signing: Signing, request = fetch): PictureView {
  const kept = new Map<string, { url: string; size: number }>();
  /** Why one can't be shown, and whether asking again may help. */
  const failed = new Map<string, { why: string; again: boolean; allow?: boolean }>();
  /** Files the host let go, to tell the computer; and the pictures that were sealed again for it, once each. */
  const lost = new Set<string>(), sealedAgain = new Set<string>();
  const boxes = new Map<HTMLElement, Picture>();
  let timer: ReturnType<typeof setTimeout> | undefined, asking = false, over = false;

  function draw(box: HTMLElement, { id, name, named }: Picture) {
    const title = name.replace(/\.[^.]*$/, ""), got = kept.get(id), no = failed.get(id);
    box.classList.toggle("waits", !got);
    if (got) {
      const image = document.createElement("img"), zoom = document.createElement("button");
      image.alt = title;
      image.decoding = "async";
      image.onerror = () => {
        if (kept.get(id) !== got) return;
        URL.revokeObjectURL(got.url);
        kept.delete(id);
        fail([id], "can’t be shown.", false);
        redraw([id]);
      };
      image.src = got.url;
      zoom.type = "button";
      zoom.title = title;
      const size = (large: boolean) => {
        zoom.setAttribute("aria-label", (large ? "Fit to chat " : "Enlarge ") + title);
        zoom.setAttribute("aria-pressed", String(large));
        if (large && signing.week()) box.append(stays); else stays.remove();
      };
      const stays = document.createElement("small");
      stays.textContent = WEEK_WORDS;
      size(false);
      zoom.onclick = () => size(zoom.getAttribute("aria-pressed") !== "true");
      zoom.append(image);
      box.replaceChildren(zoom);
      // One that stands at its own size already has nothing to enlarge: then it is no button. The chat's width can change that.
      new ResizeObserver(() => {
        if (!image.naturalWidth || zoom.getAttribute("aria-pressed") === "true") return;
        const whole = image.clientWidth >= image.naturalWidth && image.clientHeight >= image.naturalHeight;
        if (whole && image.parentNode === zoom) zoom.replaceWith(image);
        else if (!whole && image.clientWidth && image.parentNode === box) image.replaceWith(zoom), zoom.append(image);
      }).observe(image);
      return;
    }
    const words = document.createElement("small");
    words.textContent = named ? (no ? no.why[0]!.toUpperCase() + no.why.slice(1) : "Loading…") : no ? `${title}: ${no.why}` : `Loading ${title}…`;
    box.replaceChildren(words);
    if (!no?.again) return;
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "again";
    retry.textContent = no.allow ? "Allow" : "Try again";
    retry.onclick = no.allow ? () => void allow(id, retry) : () => { failed.delete(id); redraw([id]); look(); };
    box.append(retry);
  }
  /** One yes is for all of them. */
  async function allow(id: string, button: HTMLButtonElement) {
    button.disabled = true;
    const why = await signing.allow().catch(() => "BitLogin couldn’t be asked. Try again.");
    if (over) return;
    if (!why) return allowed();
    failed.set(id, { why, again: true, allow: true });
    redraw([id]);
  }
  function allowed() {
    const those = [...failed].filter(([, f]) => f.allow).map(([x]) => x);
    for (const x of those) failed.delete(x);
    redraw(those);
    look();
  }
  function redraw(ids: string[]) {
    for (const [box, p] of boxes) if (box.isConnected && ids.includes(p.id)) draw(box, p);
  }
  function fail(ids: string[], why: string, again: boolean) {
    for (const id of ids) if (!kept.has(id)) failed.set(id, { why, again });
  }
  /** What to ask for: those near the view first, the nearest before the others; then others in the chat, to fill the upload. */
  function wanted(): string[] {
    const view = record.getBoundingClientRect(), near: [number, string][] = [], others: [number, string][] = [];
    for (const [box, { id }] of boxes) {
      if (!box.isConnected) { boxes.delete(box); continue; }
      if (kept.has(id) || failed.has(id)) continue;
      // In a closed list of steps. Its size doesn't tell: a browser may measure what it doesn't show.
      if (box.closest("details:not([open])")) continue;
      const r = box.getBoundingClientRect();
      const away = Math.max(0, view.top - r.bottom, r.top - view.bottom);
      (away <= view.height ? near : others).push([away, id]);
    }
    if (!near.length) return [];
    const sorted = (all: [number, string][]) => all.sort((a, b) => a[0] - b[0]).map(x => x[1]);
    return [...new Set([...sorted(near), ...sorted(others)])].slice(0, AT_ONCE);
  }
  async function run() {
    if (asking || over || !active()) return;
    const ids = wanted();
    if (!ids.length) return;
    asking = true;
    try {
      const said = [...lost];
      let a = await ask(ids, said.length ? { lost: said } : {});
      if (over || !active()) return;
      for (const hash of said) lost.delete(hash);
      const file = unsignedFile(a.content), before = readBundles(a.content).gone;
      let needsYes = false;
      if (file) {
        const proof = await signing.held() ? await signing.sign(file).catch(() => "") : "";
        if (over || !active()) return;
        if (proof) a = await ask(ids, { proof });
        else needsYes = true;
        if (over || !active()) return;
      }
      const { bundles, left, gone: gone2 } = readBundles(a.content), gone = [...new Set([...before, ...gone2])];
      const why = a.why || "its computer didn’t answer.";
      let came = false;
      for (const b of bundles) {
        const those = b.pictures.filter(p => ids.includes(p.id) && !kept.has(p.id));
        if (!those.length) continue;
        try {
          const all = new Uint8Array(await decryptPart(b, () => !over && active(), request));
          for (const p of those) {
            const bytes = all.slice(p.start, p.start + p.length), type = pictureType(bytes);
            if (!type) { fail([p.id], "can’t be shown.", false); continue; }
            kept.set(p.id, { url: URL.createObjectURL(new Blob([bytes], { type })), size: p.length });
          }
          came = true;
        } catch (e) {
          const all = those.map(p => p.id);
          if (e instanceof FileLost && !all.some(id => sealedAgain.has(id))) {
            for (const id of all) sealedAgain.add(id);
            lost.add(b.hash);
          } else fail(all, "couldn’t be opened.", true);
        }
      }
      if (over || !active()) return;
      fail(gone, "no longer on its computer.", false);
      // What didn't fit this upload is asked for next; what the computer said nothing of, or couldn't send, says so.
      const waits = (id: string) => bundles.some(b => lost.has(b.hash) && b.pictures.some(p => p.id === id));
      const silent = ids.filter(id => !kept.has(id) && !failed.has(id) && !waits(id) && !(came && !a.why && !needsYes && left.includes(id)));
      if (needsYes) for (const id of silent) failed.set(id, { why: "this picture needs your yes in BitLogin.", again: true, allow: true });
      else fail(silent, why, true);
      spare();
      redraw(ids);
    } catch {
      if (!over) { fail(ids, "couldn’t be loaded.", true); redraw(ids); }
    } finally {
      asking = false;
      if (!over) look();
    }
  }
  /** Room for more: the oldest that no row shows go first. */
  function spare() {
    let total = [...kept.values()].reduce((n, k) => n + k.size, 0);
    const shown = new Set([...boxes].filter(([box]) => box.isConnected).map(([, p]) => p.id));
    for (const [id, k] of kept) {
      if (total <= MOST_KEPT) break;
      if (shown.has(id)) continue;
      URL.revokeObjectURL(k.url);
      kept.delete(id);
      total -= k.size;
    }
  }
  function look() {
    if (over || timer !== undefined) return;
    timer = setTimeout(() => { timer = undefined; void run(); }, 80);
  }
  return {
    show(picture) {
      const box = document.createElement("span");
      box.className = "agent-picture agent-shown";
      boxes.set(box, picture);
      draw(box, picture);
      look();
      return box;
    },
    look,
    allowed,
    clear() {
      over = true;
      clearTimeout(timer);
      for (const k of kept.values()) URL.revokeObjectURL(k.url);
      kept.clear();
      boxes.clear();
      failed.clear();
    },
  };
}
