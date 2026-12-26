// The menu on a thread or a message: one list of actions, opened by right click, by holding a finger on it, by its
// ••• button, or by the keyboard (the menu key, Shift+F10). The list itself knows nothing of the page (item, act), so
// the headset can draw the same one.
export interface MenuItem {
  label: string;
  act: () => void;
  /** A thin line above it: a new sort of action starts here. */
  apart?: boolean;
}
export interface MenuFor {
  /** What the menu is about, for a screen reader. */
  name: string;
  items: MenuItem[];
}
const HOLD_MS = 480;
const MOVED = 10;
/** The menu stays while what it belongs to has moved less than this. */
const SCROLLED = 12;

/** Where the menu goes: beside the point, turned back or up where it would leave the page, never off it. */
export function placed(at: { x: number; y: number }, size: { width: number; height: number }, page: { width: number; height: number }, edge = 8) {
  const along = (p: number, length: number, room: number) => Math.max(edge, p + length + edge <= room ? p : p - length >= edge ? p - length : room - length - edge);
  return { x: along(at.x, size.width, page.width), y: along(at.y, size.height, page.height) };
}
/** The next row for a key, or -1 where the key isn't the menu's. */
export function stepped(key: string, now: number, labels: string[]): number {
  const n = labels.length;
  if (key === "ArrowDown") return (now + 1) % n;
  if (key === "ArrowUp") return now <= 0 ? n - 1 : now - 1;
  if (key === "Home") return 0;
  if (key === "End") return n - 1;
  if (key.length !== 1 || !key.trim()) return -1;
  for (let i = 1; i <= n; i++) if (labels[(now + i + n) % n]!.toLowerCase().startsWith(key.toLowerCase())) return (now + i + n) % n;
  return -1;
}
/** A right click or a held finger the browser's own menu should have: a link, a field, a picture, or chosen text. */
function browsers(e: Event): boolean {
  const target = e.composedPath()[0];
  if (!(target instanceof Element) || target.closest("a[href],input,textarea,select,img,video,audio,[contenteditable]")) return true;
  const root = target.getRootNode() as Document & { getSelection?: () => Selection | null };
  const chosen = root.getSelection?.() ?? getSelection();
  if (!chosen || chosen.isCollapsed || !chosen.rangeCount) return false;
  const range = chosen.getRangeAt(0);
  return range.intersectsNode(target);
}

/** Marks the panel `finger` while presses come from a finger, or from BitBrowser's controller: that one arrives as a
 *  touch, but the headset's own answer about its pointer isn't known, so it isn't asked. */
export function fingerSized(panel: HTMLElement, always: boolean) {
  const touch = matchMedia("(pointer: coarse), (hover: none)");
  const mark = () => panel.classList.toggle("finger", always || touch.matches);
  touch.addEventListener("change", mark);
  mark();
}

/** `stands`: told what the menu that is up belongs to, and with nothing once it has gone. */
export function contextMenus(panel: HTMLElement, stands?: (beside?: Element) => void) {
  const box = document.createElement("div");
  box.className = "context-menu";
  box.setAttribute("role", "menu");
  box.tabIndex = -1;
  box.hidden = true;
  panel.append(box);
  let back: (() => void) | undefined;
  let openedAt = 0;
  /** What the menu's place scrolls in, and where each stood as it opened; the place itself, and how high it stood. */
  let stood = new Map<EventTarget, number>();
  let place: { on: Element; top: number } | undefined;
  /** The ••• whose menu is up, and one whose press has just closed it. */
  let opener: HTMLElement | undefined, shut: HTMLElement | undefined;
  const rows = () => [...box.querySelectorAll<HTMLButtonElement>("button")];

  function close(refocus = false) {
    if (box.hidden) return;
    box.hidden = true;
    box.replaceChildren();
    const to = back;
    back = opener = undefined;
    if (refocus) to?.();
    stands?.();
  }
  function open(menu: MenuFor, at: { x: number; y: number }, byKey: boolean, refocus: () => void, beside: Element) {
    if (!menu.items.length) return;
    close();
    stood = new Map();
    for (let up = beside.parentElement; up; up = up.parentElement) stood.set(up, up.scrollTop);
    place = { on: beside, top: beside.getBoundingClientRect().top };
    back = refocus;
    stands?.(beside);
    openedAt = performance.now();
    box.setAttribute("aria-label", menu.name);
    for (const item of menu.items) {
      const row = document.createElement("button");
      row.type = "button";
      row.setAttribute("role", "menuitem");
      row.tabIndex = -1;
      row.textContent = item.label;
      if (item.apart) row.className = "apart";
      row.onclick = () => { close(true); item.act(); };
      box.append(row);
    }
    // Off the page while it is measured. In the lobby's menu the panel is drawn at three quarters: a pixel here is
    // less than one on the page, and `scale` says how much less.
    box.style.left = box.style.top = "0px";
    box.hidden = false;
    const shown = box.getBoundingClientRect(), scale = shown.width / (box.offsetWidth || 1) || 1;
    const to = placed(at, shown, { width: innerWidth, height: innerHeight });
    box.style.left = (to.x - shown.left) / scale + "px";
    box.style.top = (to.y - shown.top) / scale + "px";
    (byKey ? rows()[0]! : box).focus({ preventScroll: true });
  }
  box.addEventListener("keydown", (e) => {
    const all = rows();
    if (e.key === "Escape" || e.key === "Tab") close(true);
    else if (e.key === "Enter" || e.key === " ") {
      const now = all.find((b) => b.matches(":focus"));
      if (now) now.click();
    } else {
      const next = stepped(e.key, all.findIndex((b) => b.matches(":focus")), all.map((b) => b.textContent!));
      if (next < 0) return;
      all[next]!.focus();
    }
    e.preventDefault();
    e.stopPropagation();
  });
  box.addEventListener("pointermove", (e) => (e.target as Element).closest("button")?.focus({ preventScroll: true }));
  box.addEventListener("contextmenu", (e) => { e.preventDefault(); e.stopPropagation(); });
  document.addEventListener("pointerdown", (e) => {
    const path = e.composedPath();
    shut = opener && path.includes(opener) ? opener : undefined;
    if (!path.includes(box)) close();
  }, true);
  // A scroll event may tell of no move, or of one from before the menu opened: a list drawn again sends one. A
  // conversation is also scrolled to keep its words where they are, as older messages come in above. So what counts is
  // where the menu's place stands now; where it has been drawn anew, how far its list has scrolled. And a conversation
  // that follows its newest reply has nothing to do with a menu on the list.
  panel.addEventListener("scroll", (e) => {
    const was = stood.get(e.target!);
    if (was === undefined || !place) return;
    const off = place.on.isConnected ? place.on.getBoundingClientRect().top - place.top : (e.target as Element).scrollTop - was;
    if (Math.abs(off) > SCROLLED) close();
  }, true);
  addEventListener("resize", () => close());
  addEventListener("blur", () => close());

  /** `about` finds what a place in `area` is about, or nothing; `refocus` puts the keyboard back there afterwards. */
  function on(area: HTMLElement, about: (at: Element) => { menu: MenuFor; refocus: () => void } | undefined) {
    const show = (target: EventTarget | undefined, at: { x: number; y: number }, byKey: boolean) => {
      const found = target instanceof Element ? about(target) : undefined;
      if (found) open(found.menu, at, byKey, found.refocus, target as Element);
      return !!found;
    };
    // Held with a finger. An iPhone sends no contextmenu, so the wait is counted here.
    let hold: ReturnType<typeof setTimeout> | undefined, from = { x: 0, y: 0 };
    const letGo = () => clearTimeout(hold);
    area.addEventListener("contextmenu", (e) => {
      letGo();
      // Android sends this at the end of a hold as well: the menu is up already.
      if (!box.hidden && performance.now() - openedAt < 900) return e.preventDefault();
      if (browsers(e)) return;
      const target = e.composedPath()[0] as Element;
      const byKey = e.button !== 2 && (e as PointerEvent).pointerType !== "touch";
      const r = target.getBoundingClientRect();
      if (show(target, byKey ? { x: r.left + Math.min(24, r.width / 2), y: Math.min(r.bottom, innerHeight - 40) } : { x: e.clientX, y: e.clientY }, byKey)) e.preventDefault();
    });
    area.addEventListener("pointerdown", (e) => {
      letGo();
      if (e.pointerType !== "touch" || !e.isPrimary || browsers(e)) return;
      const target = e.composedPath()[0];
      from = { x: e.clientX, y: e.clientY };
      hold = setTimeout(() => {
        if (!show(target, from, false)) return;
        // The finger lifting is the end of the hold, not a press on what is under it.
        const swallow = (c: Event) => { c.preventDefault(); c.stopPropagation(); };
        addEventListener("click", swallow, { capture: true, once: true });
        addEventListener("pointerup", () => setTimeout(() => removeEventListener("click", swallow, true), 60), { capture: true, once: true });
      }, HOLD_MS);
    });
    area.addEventListener("pointermove", (e) => { if (Math.hypot(e.clientX - from.x, e.clientY - from.y) > MOVED) letGo(); });
    for (const end of ["pointerup", "pointercancel", "scroll"]) area.addEventListener(end, letGo, true);
  }
  /** From a ••• button: the menu stands under it. A second press closes it. */
  function under(button: HTMLElement, menu: MenuFor, byKey: boolean, refocus: () => void) {
    const again = shut === button;
    shut = undefined;
    if (again) return;
    const r = button.getBoundingClientRect();
    open(menu, { x: r.left, y: r.bottom + 2 }, byKey, refocus, button);
    opener = button;
  }
  return { on, under, close };
}
export type ContextMenus = ReturnType<typeof contextMenus>;

const MOST_QUOTE = 600;
/** A message as a quote to answer: marked line by line, and cut where it is long. */
export function quoted(words: string): string {
  let text = words.trim().replace(/\n{3,}/g, "\n\n");
  if (text.length > MOST_QUOTE) text = text.slice(0, MOST_QUOTE).replace(/[\uD800-\uDBFF]$/, "").trimEnd() + "…";
  return text.split("\n").map((l) => (l ? "> " + l : ">")).join("\n");
}
