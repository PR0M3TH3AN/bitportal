// Where the reader is in a conversation is theirs. New messages are followed only while they are really at the end;
// anywhere else the words under their eye stay put, whatever arrives below, loads above or is drawn again. Rows that
// say what they said before are kept as they are, so chosen text, open previews and a reading aloud stay too.

/** One message to draw. Two with the same `same` are the same row: it says everything the row is made from but its key. */
export interface Row {
  same: string;
  key: string;
  make(): HTMLElement;
  /** An agent's words: said to have arrived where the reader can't see them. */
  news?: string;
}

/** Which old row each new one is (-1: none), in order: the longest run of rows both lists share. */
export function matched(before: string[], after: string[]): number[] {
  const result = new Array<number>(after.length).fill(-1);
  let start = 0, a = before.length, b = after.length;
  while (start < a && start < b && before[start] === after[start]) result[start] = start++;
  while (a > start && b > start && before[a - 1] === after[b - 1]) result[--b] = --a;
  const n = a - start, m = b - start;
  if (!n || !m) return result;
  const best = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--)
    best[i]![j] = before[start + i] === after[start + j] ? best[i + 1]![j + 1]! + 1 : Math.max(best[i + 1]![j]!, best[i]![j + 1]!);
  for (let i = 0, j = 0; i < n && j < m;) {
    if (before[start + i] === after[start + j]) result[start + j++] = start + i++;
    else if (best[i + 1]![j]! >= best[i]![j + 1]!) i++;
    else j++;
  }
  return result;
}
/** Where a row that wasn't kept went: the new one standing at its place between the same neighbours, or -1. */
export function standsFor(old: number, pairs: number[]): number {
  let from = -1, to = pairs.length, prior = -1;
  pairs.forEach((o, i) => {
    if (o < 0) return;
    if (o < old) { from = i; prior = o; }
    else if (to === pairs.length) to = i;
  });
  return to - from < 2 ? -1 : Math.min(from + old - prior, to - 1);
}

/** Pixels from the end that still are the end: a zoomed page rounds. */
const END = 2;

export function keepPlace(record: HTMLElement, list: HTMLElement, news: HTMLButtonElement, dropped: (row: HTMLElement) => void) {
  let rows: { el: HTMLElement; same: string; news?: string }[] = [];
  let following = true;
  /** A finger is on the page: it isn't moved under it. */
  let held = false;
  /** A message's menu is up: the conversation waits, or the next reply would take the message from under it. */
  let waits = false;
  /** They pressed something in the conversation since they last moved it: what that opens isn't scrolled past. */
  let pressed = false;
  let top = 0, tall = 0, view = 0;
  /** The conversation was put away (a phone's list, another tab): where it comes back is the browser's doing, not theirs. */
  let away = false;
  /** What is at the top of the view: the row, the block of it there, the way to that block, and how far from the edge. */
  let eye: { row: HTMLElement; block: Element; path: number[]; block0: number; row0: number; by: number } | undefined;

  const shown = () => {
    if (record.clientHeight > 0) return true;
    away = true;
    return false;
  };
  /** Whether the last message is wholly in view: the arrow would point at nothing, and stand over its last line. */
  const allSeen = () => !rows.length || rows[rows.length - 1]!.el.getBoundingClientRect().bottom <= record.getBoundingClientRect().bottom + 1;
  const atEnd = () => record.scrollHeight - record.scrollTop - record.clientHeight <= END;
  // The page may be drawn smaller than it is laid out: boxes are measured as drawn, scrolling as laid out.
  const drawn = () => record.getBoundingClientRect().height / record.offsetHeight || 1;
  /** That, in parts of the block's own height: the same words stand elsewhere in a wider or a narrower place. */
  const part = (px: number, el: Element) => Math.round(Math.max(-1, Math.min(1, px / (el.getBoundingClientRect().height / drawn() || 1))) * 1000) / 1000;
  const from = (el: Element) => (el.getBoundingClientRect().top - record.getBoundingClientRect().top) / drawn();

  function look() {
    const edge = record.getBoundingClientRect().top + 1;
    let low = 0, high = rows.length;
    while (low < high) {
      const at = (low + high) >> 1;
      if (rows[at]!.el.getBoundingClientRect().bottom > edge) high = at;
      else low = at + 1;
    }
    const row = rows[low]?.el;
    if (!row) return void (eye = undefined);
    let block: Element = row;
    const path: number[] = [];
    while (block.getBoundingClientRect().top < edge && path.length < 6 && !block.matches("p,pre,table,svg,canvas,button")) {
      const next = [...block.children].findIndex((c) => { const r = c.getBoundingClientRect(); return r.height > 0 && r.bottom > edge; });
      if (next < 0) break;
      path.push(next);
      block = block.children[next]!;
    }
    const block0 = from(block);
    eye = { row, block, path, block0, row0: from(row), by: part(block0, block) };
  }
  /** Sees where they have scrolled to since. Called on every scroll, and before a redraw: a scroll's event may be late. */
  function moved(surely = false) {
    if (!shown()) return;
    if (away) {
      away = false;
      return back();
    }
    const now = record.scrollTop, high = record.scrollHeight, open = record.clientHeight;
    if (Math.abs(now - top) >= 0.5) {
      // The end coming up to meet them, when something below goes or the window grows, isn't their hand. From the end
      // it can look like any small step up: the window may have changed again before anybody was told of the first time.
      const hand = surely || !(now < top && (high !== tall || open !== view) && (following || atEnd()));
      if (hand) {
        following = atEnd() || (following && now > top);
        pressed = false;
        look();
      }
    } else if (!eye) look();
    top = now;
    tall = high;
    view = open;
    if (following || allSeen()) news.hidden = true;
  }
  /** Puts them back: at the end, or with the same words where they were. Nothing is written where nothing has moved. */
  function back() {
    if (!shown()) return;
    if (following) {
      if (!held && !waits && !atEnd()) record.scrollTop = record.scrollHeight;
    } else if (eye?.block.isConnected) {
      const off = from(eye.block) - eye.block0;
      if (Math.abs(off) >= 0.5) record.scrollTop += off;
    }
    top = record.scrollTop;
    tall = record.scrollHeight;
    view = record.clientHeight;
    if (following || allSeen()) news.hidden = true;
  }
  function settle() {
    moved();
    back();
  }
  /** They were taken to something that isn't the end: it is where they are. */
  function stay() {
    moved();
    following = false;
    look();
  }
  /** What kept them from following has gone: if nothing came below meanwhile, they follow again. */
  function rejoin() {
    if (!shown() || !atEnd()) return;
    following = true;
    settle();
  }
  function end() {
    following = true;
    pressed = away = false;
    eye = undefined;
    news.hidden = true;
    if (!shown()) return;
    record.scrollTop = record.scrollHeight;
    top = record.scrollTop;
    tall = record.scrollHeight;
    view = record.clientHeight;
  }
  function grown() {
    moved();
    if (following && pressed && !atEnd()) following = false;
    back();
  }

  function draw(next: Row[]) {
    moved();
    const pairs = matched(rows.map((r) => r.same), next.map((r) => r.same));
    const kept = new Set(pairs);
    const old = rows, was = eye && old.findIndex((r) => r.el === eye!.row);
    // How often each thing had been said: a status may redraw an old reply, and an agent may say "Done." twice.
    const said = new Map<string, number>();
    for (const r of old) if (r.news) said.set(r.news, (said.get(r.news) ?? 0) + 1);
    // The nearest row that stays, in case nothing takes the place of the one they were reading.
    const near = eye && was !== undefined && was >= 0 && !kept.has(was)
      ? old.find((_, i) => i > was && kept.has(i)) ?? old.filter((_, i) => i < was && kept.has(i)).pop() : undefined;
    const near0 = near && shown() ? from(near.el) : 0;
    old.forEach((r, i) => { if (!kept.has(i)) dropped(r.el); });
    rows = next.map((r, i) => ({ el: pairs[i]! < 0 ? r.make() : old[pairs[i]!]!.el, same: r.same, news: r.news }));
    const now = new Set<Node>(rows.map((r) => r.el));
    for (const node of [...list.childNodes]) if (!now.has(node)) node.remove();
    // Kept rows stand in the same order, so none of them is ever taken out and put back.
    let at = list.firstChild;
    rows.forEach(({ el }, i) => {
      el.dataset.key = next[i]!.key;
      if (el === at) at = at.nextSibling;
      else list.insertBefore(el, at);
    });
    if (eye && was !== undefined && was >= 0 && !kept.has(was)) {
      const row = rows[standsFor(was, pairs)]?.el;
      if (row) {
        let block: Element | undefined = row;
        for (const step of eye.path) block = block?.children[step];
        eye = { ...eye, row, block: eye.block !== eye.row && row.contains(eye.block) ? eye.block : block ?? row, block0: block ? eye.block0 : eye.row0 };
      } else eye = near && { row: near.el, block: near.el, path: [], block0: near0, row0: near0, by: part(near0, near.el) };
    }
    back();
    if (!following && shown()) {
      const foot = record.getBoundingClientRect().bottom;
      for (const r of rows) {
        if (!r.news) continue;
        const left = (said.get(r.news) ?? 0) - 1;
        said.set(r.news, left);
        if (left < 0 && r.el.getBoundingClientRect().bottom > foot + 1) news.hidden = false;
      }
    }
  }
  /** What stands at the top, by the reader's own hand: the row's key, the way to the block, how far. Undefined: the end. */
  const at = () => !following && eye ? { key: eye.row.dataset.key ?? "", path: eye.path, by: eye.by } : undefined;
  /** To where they were reading, in this place or another. False while there is nothing to see it in. */
  function to(key: string, path: number[], by: number): boolean {
    const row = rows.find((r) => r.el.dataset.key === key)?.el;
    if (!row || !shown()) return false;
    let block: Element = row, whole = true;
    for (const step of path) {
      const next: Element | undefined = block.children[step];
      if (!next || !next.getBoundingClientRect().height) { whole = false; break; }
      block = next;
    }
    if (!whole) block = row;
    away = pressed = false;
    record.scrollTop += from(block) - (whole ? by * (block.getBoundingClientRect().height / drawn()) : 0);
    top = record.scrollTop;
    tall = record.scrollHeight;
    view = record.clientHeight;
    // A larger place may show all that is left from there: then they are at the end of it.
    following = atEnd();
    look();
    return true;
  }
  function clear() {
    for (const r of rows) dropped(r.el);
    rows = [];
    list.replaceChildren();
    end();
  }

  // A headset's panel says itself that it was scrolled (src/walk/agentsPanel.ts): that is always the reader.
  record.addEventListener("scroll", (e) => moved(!e.isTrusted));
  // A picture's own arrival, for a headset: its page draws no frames, so nothing else would say so.
  record.addEventListener("load", grown, true);
  // Of the two, only the conversation can grow by a press in it. The other is the window, or a phone's keyboard.
  const sizes = new ResizeObserver((all) => (all.some((e) => e.target === record) ? settle() : grown()));
  sizes.observe(record);
  sizes.observe(list);
  record.addEventListener("click", () => { if (following) { look(); pressed = true; } }, true);
  // Heard on what the finger is on: its row may be drawn again before it lifts, and then nothing reaches the page.
  const lifted = (e: Event) => {
    if ((e as TouchEvent).touches.length) return;
    held = false;
    settle();
  };
  record.addEventListener("touchstart", (e) => {
    held = true;
    for (const up of ["touchend", "touchcancel"]) e.target!.addEventListener(up, lifted, { passive: true });
  }, { passive: true });
  news.onclick = () => { end(); record.focus({ preventScroll: true }); };
  function wait(on: boolean) {
    if (waits === on) return;
    waits = on;
    if (!on) settle();
  }
  return { draw, clear, end, stay, rejoin, settle, wait, at, to };
}
