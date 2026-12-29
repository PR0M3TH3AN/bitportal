import { threadPreview } from "./markdown.js";
import { ANSWER_THERE, askedThere, cantReply, closedToReplies } from "../shared/agent-delivery.js";
import type { HostView } from "../shared/agents.js";
import { archiveAction, readOnArchive, saveArchive, reopenActive, type ArchiveAction, getLibrary, getSeen, organize, saveLibrary, toggleRef, unread, type Entry, type Folder, type Library } from "../shared/agent-library.js";
import { kindWords, rowWords, stateWords } from "../shared/agents-format.js";
import { rowTime, spokenTime } from "../shared/agent-time.js";
import type { ContextMenus, MenuFor, MenuItem } from "./menu.js";

function action(text: string, run: () => void, cls = "") {
  const b = document.createElement("button");
  b.type = "button";
  b.className = cls;
  b.textContent = text;
  b.onclick = run;
  return b;
}
const title = (x: Entry) => x.s.title || "Untitled thread";

export function sidebar(owner: () => string | null, refresh: () => void, choose: (x: Entry) => void, copyId: (host: string, id: string) => void, root: Document | ShadowRoot = document,
  menus?: ContextMenus, say: (words: string) => void = () => {}, noticeSeen?: (host: string, session: string, event: string) => void) {
  const dialog = root.getElementById("organize") as HTMLDialogElement;
  const expanded = new Set<string>();
  let more = false;
  const feedback = document.createElement("div");
  feedback.className = "archive-feedback";
  feedback.setAttribute("role", "status");
  feedback.hidden = true;
  let timer:ReturnType<typeof setTimeout> | undefined;
  function dismiss() {
    clearTimeout(timer);
    feedback.hidden = true;
    feedback.replaceChildren();
  }
  const reset = () => {
    dismiss();
    expanded.clear();
    more = false;
    dialog.close();
    dialog.replaceChildren();
  };
  function edit(item?: Entry, folder?: Folder) {
    const me = owner();
    if (!me) return;
    const data = getLibrary(me);
    const original = JSON.stringify(data);
    const heading = document.createElement("strong");
    heading.id = "organizing";
    heading.textContent = item ? title(item) : folder?.name || "New group";
    const error = document.createElement("small");
    error.setAttribute("role","alert");
    function commit(change: () => void) {
      if (owner() !== me) return;
      if (JSON.stringify(getLibrary(me!)) !== original) {
        error.textContent = "Your groups changed. Reopen this menu.";
        return;
      }
      change();
      if (!saveLibrary(me!, data)) {
        error.textContent = "Couldn’t save. Check storage or remove a shortcut.";
        return;
      }
      dialog.close();
      refresh();
    }
    dialog.replaceChildren(heading, error);
    const key = item?.key || folder?.id;
    if (item) {
      const meta = document.createElement("small");
      meta.textContent = item.machine + " · " + kindWords(item.s.kind);
      const archive = archiveAction(data, item);
      dialog.append(meta);
      if (archive) dialog.append(action(archive, () => {
        dialog.close();
        archivePress(me,item,archive);
      }));
      dialog.append(action("Copy session ID", () => {
        if (owner() !== me) return;
        dialog.close();
        copyId(item.host, item.s.id);
      }), action(data.stars.includes(item.key) ? "Remove star" : "Star thread",
        () => commit(() => toggleRef(data.stars, item.key))));
    }
    if (key) dialog.append(action((data.pins.includes(key) ? "Unpin " : "Pin ") + (item ? "thread" : "group"),
      () => commit(() => toggleRef(data.pins, key))));
    if (item) for (const g of data.groups) {
      dialog.append(action((g.members.includes(item.key) ? "Remove from " : "Add to ") + g.name,
        () => commit(() => toggleRef(g.members, item.key))));
    }
    if (!folder || folder.group) {
      const g = data.groups.find(x => x.id === folder?.id);
      const input = document.createElement("input");
      input.placeholder = g ? "Group name" : "New group name";
      input.setAttribute("aria-label", input.placeholder);
      input.value = g?.name || "";
      input.maxLength = 48;
      const save = () => {
        const name = input.value.trim();
        if (!name || data.groups.some(x => x !== g && x.name.toLowerCase() === name.toLowerCase())) {
          error.textContent = "Choose a unique group name.";
          return;
        }
        commit(() => {
          if (g) g.name = name;
          else data.groups.push({ id: crypto.randomUUID(), name, members: item ? [item.key] : [] });
        });
      };
      input.onkeydown = e => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); save(); } };
      dialog.append(input, action(g ? "Rename group" : item ? "Create group and add" : "Create group", save, "create"));
      if (g) {
        const remove = action("Delete group", () => {
          remove.textContent = "Confirm deletion · keep threads";
          remove.onclick = () => commit(() => {
            data.groups = data.groups.filter(x => x !== g);
            data.pins = data.pins.filter(x => x !== g.id);
          });
        });
        dialog.append(remove);
      }
    }
    dialog.append(action("Close", () => dialog.close()));
    dialog.showModal();
  }
  root.getElementById("new-group")!.onclick = () => edit();
  // A thread's menu: only what works on it today. Longer changes to groups are still made in the window above.
  let listed = new Map<string, Entry>();
  function menuOf(x: Entry): MenuFor {
    const me = owner(), data = getLibrary(me || "");
    const change = (make: (d: Library) => void) => () => {
      if (!me || owner() !== me) return;
      const now = getLibrary(me);
      make(now);
      if (!saveLibrary(me, now)) return say("Couldn’t save. Check storage or remove a shortcut.");
      refresh();
      focusRow(x)();
    };
    const items: MenuItem[] = [{ label: "Open", act: () => choose(x) },
      { label: data.pins.includes(x.key) ? "Unpin" : "Pin", apart: true, act: change(d => toggleRef(d.pins, x.key)) },
      { label: data.stars.includes(x.key) ? "Remove star" : "Star", act: change(d => toggleRef(d.stars, x.key)) }];
    const archive = archiveAction(data, x);
    if (me && archive) items.push({ label: archive, act: () => archivePress(me,x,archive) });
    data.groups.slice(0, 6).forEach((g, i) => items.push({ label: (g.members.includes(x.key) ? "Remove from " : "Add to ") + g.name, apart: !i,
      act: change(d => { const own = d.groups.find(o => o.id === g.id); if (own) toggleRef(own.members, x.key); }) }));
    items.push({ label: data.groups.length > 6 ? "More groups…" : "New group…", apart: !data.groups.length, act: () => edit(x) },
      { label: "Copy session ID", apart: true, act: () => { if (me && owner() === me) copyId(x.host, x.s.id); } },
      { label: "Copy name", act: () => void navigator.clipboard.writeText(title(x)).then(() => say("Name copied."), () => say("Copy blocked by this browser.")) });
    return { name: title(x), items };
  }
  const groupsBox = root.getElementById("groups")!;
  groupsBox.before(feedback);
  function archivePress(me:string, x:Entry, what:ArchiveAction) {
    if (!me || owner()!==me) return;
    const latest = listed.get(x.key);
    dismiss();
    if (!latest || latest.s.updated!==x.s.updated || latest.s.lastReply!==x.s.lastReply ||
        !saveArchive(me,latest,what)) {
      feedback.textContent = "Couldn’t change this chat. Refresh the list or check storage.";
    } else {
      if (what === "Archive") readOnArchive(me, latest, noticeSeen);
      refresh();
      focusRow(x, what === "Bring back")();
      if (what==="Archive") {
        feedback.append("Archived",action("Bring back",()=>archivePress(me,latest,"Bring back")));
      } else feedback.textContent = "Back in your threads";
    }
    feedback.hidden = false;
    timer = setTimeout(dismiss,7000);
  }
  // The list may have been drawn again while the menu was up: the same thread's row, wherever it now is.
  const focusRow = (x: Entry, reveal = false) => () => refocus(x.key, reveal);
  function refocus(key: string, reveal = false) {
    const rows = [...groupsBox.querySelectorAll<HTMLElement>(`.entry[data-key="${CSS.escape(key)}"]`)];
    let target = rows.find(row => !row.closest("details:not([open])") && row.offsetParent);
    // An older restored thread may live only in a collapsed project, outside Recent.
    if (reveal && !target) {
      target = rows.find(row => row.querySelector("[data-thread]"));
      const project = target?.closest("details");
      if (project) project.open = true;
    }
    const button = target?.querySelector("button");
    if (button) button.focus({ preventScroll: !reveal });
    else rows[0]?.closest("details")?.querySelector("summary")?.focus();
  }
  menus?.on(groupsBox, at => {
    const x = listed.get(at.closest<HTMLElement>(".entry")?.dataset.key ?? "");
    return x && { menu: menuOf(x), refocus: focusRow(x) };
  });
  function rows(entries: Entry[], selected: string | undefined, query: string, data: Library, seen: Record<string,number>) {
    const out = document.createDocumentFragment();
    const sections = organize(entries, data), me = owner();
    listed = new Map(entries.map(x => [x.key, x]));
    const multi = new Set(entries.map(x => x.host)).size > 1;
    function menu(label: string, run: () => void) {
      const b = action("•••", run, "options");
      b.title = "Organize " + label;
      b.setAttribute("aria-label", b.title);
      return b;
    }
    function row(x: Entry, shortcut: boolean, archived = false) {
      const { s, key } = x;
      const wrap = document.createElement("div");
      wrap.className = "entry";
      wrap.dataset.key = key;
      const item = action("", () => choose(x));
      item.dataset[shortcut ? "shortcut" : "thread"] = key;
      item.setAttribute("aria-current", String(selected === key));
      const line = document.createElement("span");
      line.textContent = item.title = title(x);
      if (unread(x, seen)) {
        item.className = "unread";
      }
      item.append(line);
      if (s.preview) {
        const excerpt = document.createElement("small");
        excerpt.className = "excerpt";
        excerpt.textContent = threadPreview(s.preview);
        item.append(excerpt);
      }
      // What it is and does, and when it last wrote. The time changes by itself, so it never wraps: a row that grew while
      // somebody aimed at the one below it would move that one away (agents.css, `.meta`). A row that names its computer
      // has a second line for that and the time, always.
      const meta = document.createElement("small"), what = document.createElement("span"), named = shortcut && multi;
      meta.className = "meta" + (named ? " named" : "") + (s.state === "asks" ? " asks" : s.state === "working" && !x.offline ? " busy" : "");
      what.className = "what" + (s.state === "working" && !x.offline ? " spinning" : "");
      what.textContent = (data.stars.includes(key) ? "★ " : "") + (s.kind === "codex" ? "Codex" : "Claude") +
        " · " + (x.offline ? "Offline" : rowWords(s));
      meta.append(what);
      let line2: HTMLElement = meta;
      if (named) {
        line2 = document.createElement("span");
        line2.className = "at";
        const place = document.createElement("span");
        place.className = "place";
        place.textContent = place.title = x.machine;
        line2.append(place);
        meta.append(line2);
      }
      if (unread(x,seen)) item.dataset.says = title(x) + ", unread reply, " + what.textContent + (named ? " · " + x.machine : "");
      if (item.dataset.says) item.setAttribute("aria-label", item.dataset.says);
      if (rowTime(s.updated, false)) {
        const time = document.createElement("time"), when = document.createElement("span"), dot = document.createElement("span");
        time.dateTime = new Date(s.updated * 1000).toISOString();
        if (s.state === "working" && !x.offline) time.dataset.working = "";
        when.className = "when";
        dot.textContent = " · ";
        when.append(dot, time);
        line2.append(when);
      }
      item.append(meta);
      const there = askedThere(s);
      if (!x.offline && (there || closedToReplies(s))) {
        const closed = document.createElement("small");
        closed.className = "closed";
        // One thing, not two: a row that calls them says where to answer, and not also that they can't write.
        closed.textContent = closed.title = there ? ANSWER_THERE : "Can’t reply here: " + cantReply(s);
        item.append(closed);
      }
      const more = menu(title(x), () => edit(x));
      if (menus) {
        more.title = "Actions for " + title(x);
        more.setAttribute("aria-label", more.title);
        more.setAttribute("aria-haspopup", "menu");
        more.onclick = e => menus.under(more, menuOf(x), !e.detail, focusRow(x));
      }
      wrap.append(item, more);
      if (me && archived) {
        const back = action("Bring back",()=>archivePress(me,x,"Bring back"),"bring-back");
        back.setAttribute("aria-label","Bring back " + title(x));
        wrap.append(back);
      }
      return wrap;
    }
    function heading(text: string, cls = "") {
      const h = document.createElement("h2");
      h.className = cls;
      h.textContent = text;
      out.append(h);
    }
    function folder(f: Folder) {
      const block = document.createElement("details");
      block.open = !!query || expanded.has(f.id);
      block.ontoggle = () => {
        if (!query && block.isConnected) {
          if (block.open) expanded.add(f.id);
          else expanded.delete(f.id);
        }
      };
      const label = document.createElement("summary");
      // `toggle` comes a moment after the press. A list drawn anew in between would shut again what was just opened.
      label.addEventListener("click", e => {
        if (query || e.defaultPrevented) return;
        if (block.open) expanded.delete(f.id);
        else expanded.add(f.id);
      });
      const n = f.entries.filter(x => unread(x,seen)).length;
      const count = document.createElement("small");
      count.textContent = n ? n + " new" : String(f.entries.length);
      if (n) count.className = "busy";
      label.title = f.path || f.name;
      const machine = multi && f.path !== undefined && data.pins.includes(f.id) ? " · " + f.entries[0]!.machine : "";
      label.append(f.name + machine, count);
      if (f.id !== "starred" && f.id !== "archived") {
        const tools = menu(f.name, () => edit(undefined, f));
        tools.addEventListener("click", e => e.preventDefault());
        label.append(tools);
      }
      block.append(label);
      for (const x of f.entries) block.append(row(x, !!f.group || f.id === "starred", f.id==="archived"));
      if (!f.entries.length) {
        const help = document.createElement("small");
        help.textContent = !f.group?.members.length ? "Choose ••• beside a thread to add it." :
          query ? "No matching threads loaded" : "No threads loaded in this group";
        block.append(help);
      }
      out.append(block);
    }
    if (!query) {
      if (sections.needs.length) heading("Waiting on you", "asks");
      for (const x of sections.needs) {
        const waiting = row(x,true);
        waiting.classList.add("waiting");
        out.append(waiting);
      }
    }
    if (sections.archived.length) folder({ id:"archived", name:"Archived", entries:sections.archived });
    if (!query) {
      if (sections.pinned.length || sections.pinnedFolders.length) heading("Pinned");
      for (const x of sections.pinned) out.append(row(x,true));
      for (const f of sections.pinnedFolders) folder(f);
      if (sections.starred.length) folder({ id:"starred", name:"★ Starred", entries:sections.starred, group:undefined });
      const recent = sections.recent.filter(x => !sections.needs.includes(x));
      if (recent.length) {
        heading("Recent · 7 days");
        for (const x of recent.slice(0,more ? undefined : 5)) out.append(row(x,true));
        if (recent.length > 5) out.append(action(more ? "Show fewer" : "Show all recent", () => { more = !more; refresh(); }, "more"));
      }
      const custom = sections.folders.filter(f => f.group);
      if (custom.length) heading("My groups");
      for (const f of custom) folder(f);
    }
    const projects = query ? [...sections.pinnedFolders, ...sections.folders] : sections.folders;
    for (const host of new Set(entries.map(x => x.host))) {
      const own = projects.filter(f => !f.group && f.entries[0]?.host === host);
      const first = own[0]?.entries[0];
      if (first) heading(first.machine + (first.offline ? " · Offline" : ""));
      for (const f of own) folder(f);
    }
    tick(out);
    return out;
  }
  /** Each row's time as of now. In place, so a list left open keeps its rows, focus and page actions. */
  function tick(within: ParentNode) {
    for (const time of within.querySelectorAll<HTMLTimeElement>(".entry time")) {
      const text = rowTime(Date.parse(time.dateTime) / 1000, "working" in time.dataset);
      if (time.textContent === text) continue;
      time.textContent = text;
      const spoken = spokenTime(text), item = time.closest("button");
      time.setAttribute("aria-label", spoken);
      if (item?.dataset.says) item.setAttribute("aria-label", item.dataset.says + ", " + spoken);
    }
  }
  return { rows, tick, reset, refocus, state: (views:HostView[]) => [reopenActive(owner() || "",views), getSeen(owner() || "")] as const };
}
