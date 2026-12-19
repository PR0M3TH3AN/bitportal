import { fileCards, fileLabel, fileReceipt, formatSize } from "./file-cards.js";
import { richText } from "./rich.js";
import { copyMessage } from "./copy.js";
import { shortNpub } from "@nswp/core";
import { askFor, quietVault } from "../shared/session.js";
import { download, mediaType, previewFile, splitFile, upload } from "./attachments.js";
import { describeDrawing, readDrawing, inkPreview } from "./spatial.js";
import { address, consult } from "./consult.js";
import { sidebar } from "./library.js";
import { markSeen, type Entry } from "../shared/agent-library.js";
import { reader } from "./read-aloud.js";
import { AGENTS_MOST_TEXT, stateWords, type AgentSession } from "../shared/agents-format.js";
import type { Agents } from "../shared/agents.js";
import type { Voice } from "nswp-sdk/three";

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const button = (id: string) => el<HTMLButtonElement>(id);
const provider = (s: AgentSession) => s.kind === "codex" ? "Codex" : "Claude";
const label = (s: AgentSession) => s.title || "Untitled thread";
const narrow = () => matchMedia("(max-width: 449px)").matches;

/** BitBrowser's private panel. Only the host/session pair identifies a thread. Never use its title or folder. */
export function threads(agents: Agents, settings: () => void) {
  const panel = el("threads");
  const draft = el<HTMLTextAreaElement>("draft");
  const form = draft.form!;
  const status = el("status");
  const mic = button("voice");
  const send = button("send");
  const machines = el<HTMLSelectElement>("machines");
  let machine = "";
  let machineList = "";
  machines.onchange = () => {
    machine = machines.value;
    if (selected && machine && machine !== selected.host) { clear(); expand(false); }
    draw();
  };
  const copies = el<HTMLDetailsElement>("copies");
  const groups = el("groups");
  const record = el("record");
  const visibleReply = new IntersectionObserver(() => readVisible(), { root:record });
  let latestReply: HTMLElement | undefined;
  const recent = el("recent");
  const retry = recent.querySelector("button")!;
  retry.onclick = () => { if (selected) void agents.open(selected.host,selected.id); };
  const search = el<HTMLInputElement>("search");
  const remote = el<HTMLAnchorElement>("remote");
  const filters = panel.querySelectorAll<HTMLButtonElement>("nav button");
  const drafts = new Map<string, string>();
  const library = sidebar(() => owner, () => { previousList = ""; list(); }, x => choose(x.host,x.s));
  const pending = new Set<string>();
  const used = new Map<string, string>();
  const model = el<HTMLSelectElement>("model");
  const suggest = el("suggest");
  let options = "";
  let filter = "all";
  let selected: { host: string; id: string; key: string; remote?: string } | null = null;
  let owner: string | null = null;
  let voice: Voice | undefined;
  let previousList = "";
  let previousLines = "";
  let documents = new Map<string, HTMLElement[]>();
  let hint = "";
  let loading = false;
  let generation = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const speech = reader(message => { hint = message; draw(); });
  const peer = consult(agents, () => owner, (host, s) => {
    machine = machines.value = "";
    filter = "all";
    search.value = "";
    for (const b of filters) b.setAttribute("aria-pressed", String(b.dataset.kind === filter));
    choose(host, s);
  });
  function stopAudio() {
    speech.stop();
    clearTimeout(timer);
    voice?.cancel();
    voice = undefined;
    loading = false;
  }
  draft.maxLength = AGENTS_MOST_TEXT;
  // Only explicit Forge documents. No network lookups, HTML injection or auto-loading of image URLs.
  const preview = el("drawing");
  let lastInk = "";
  function updateInk() {
    const tail = draft.value.split("\n").at(-1) ?? "";
    const json = tail.startsWith('{"type":"forge-review"') ? tail : "";
    if (lastInk === json) return;
    lastInk = json;
    preview.replaceChildren();
    if (json) try { preview.append(inkPreview(readDrawing(json))); } catch { /* still editing */ }
  }

  function expand(on: boolean) {
    panel.classList.toggle("expanded", on);
    const toggle = button("toggle");
    toggle.title = on ? "Show threads" : "Hide threads";
    toggle.setAttribute("aria-label", toggle.title);
  }
  const outgoing = el("outgoing");
  let attachment: File | undefined;
  let cardVersion = 0;
  const cards = fileCards(()=>{ cardVersion++; draw(); });
  const pendingFiles = new Map<string,File | string>();
  let blocked = false;
  let picking = 0;
  const notice = document.createElement("strong");
  notice.setAttribute("role","status");
  const remove = document.createElement("button");
  remove.type = "button";
  remove.textContent = "Remove";
  remove.onclick = () => {
    if (!selected || pending.has(selected.key)) return;
    pendingFiles.delete(selected.key);
    removeFile();
    hint = "Attachment removed.";
    draw();
  };
  function stage(value: File|string) {
    if (!selected) return;
    removeFile();
    pendingFiles.set(selected.key,value);
    blocked = typeof value === "string";
    outgoing.hidden = false;
    outgoing.append(notice);
    if (typeof value === "string") {
      notice.textContent = "Not attached · " + value;
    } else {
      attachment = value;
      const mime = mediaType(value);
      notice.textContent = fileLabel(mime) + " ready · " + formatSize(value.size) + " · not sent";
      release = previewFile(outgoing,value,mime);
      const detail = document.createElement("small");
      detail.textContent = "Encrypted on send · expires in 24 hours";
      outgoing.append(detail);
    }
    outgoing.append(remove);
  }
  let release: (() => void) | undefined;
  const previews = new Set<() => void>();
  function removeFile() {
    picking++;
    blocked = false;
    release?.();
    outgoing.replaceChildren();
    attachment = release = undefined;
    outgoing.hidden = true;
  }
  function clearPreviews() {
    for (const fn of previews) fn();
    previews.clear();
  }
  function supportsFiles() {
    if (!selected || selected.remote) return false;
    const s = agents.session(selected.host,selected.id);
    return s && s.where !== "app" && !s.remote && s.can.includes("send") &&
      agents.computers().some(v => v.host.pubkey === selected?.host && v.host.owner === owner && v.temporaryFiles && !v.trouble);
  }
  function clear() {
    removeFile();
    clearPreviews();
    peer.clear();
    generation++;
    stopAudio();
    selected = null;
    recent.hidden = true;
    recent.querySelector("span")!.textContent = "";
    agents.close();
    documents.clear();
    draft.value = hint = previousLines = "";
    updateInk();
    visibleReply.disconnect();
    latestReply = undefined;
    el("lines").replaceChildren();
    status.textContent = "";
    remote.removeAttribute("href");
    model.replaceChildren();
    options = "";
    suggest.hidden = true;
    el("prompt").textContent = "";
    button("recheck").hidden = button("copy-draft").hidden = true;
    remote.hidden = form.hidden = button("earlier").hidden = true;
    el("title").textContent = "Choose a thread";
    el("title").title = "";
    el("detail").textContent = "";
    el("detail").classList.remove("spinning");
  }
  function choose(host: string, s: AgentSession) {
    clear();
    const key = host + "/" + s.id;
    selected = { host, id: s.id, key, remote: s.remote };
    draft.value = drafts.get(key) ?? "";
    const saved = pendingFiles.get(key);
    if (saved) stage(saved);
    updateInk();
    if (narrow()) expand(true);
    void agents.open(host, s.id);
    draw();
    record.scrollTop = record.scrollHeight;
  }
  function list() {
    const views = agents.computers();
    const inbox = agents.copies?.() ?? [];
    copies.hidden = inbox.length === 0 || !!machine;
    if (!copies.hidden) {
      const items = inbox.map(c => {
        const block = document.createElement("p");
        const head = document.createElement("strong");
        head.textContent = shortNpub(c.from) + " → " + shortNpub(c.to);
        const expiry = document.createElement("small");
        expiry.textContent = "Expires " + new Date(c.expires * 1000).toLocaleString();
        block.append(head, c.text, expiry);
        return block;
      });
      copies.querySelector("div")!.replaceChildren(...items);
    } else copies.querySelector("div")!.replaceChildren();
    const names = views.map(v => v.state?.host || v.host.name);
    const options = views.map((v, i) => [v.host.pubkey, names.indexOf(names[i]!) === names.lastIndexOf(names[i]!) ?
      names[i]! : names[i]! + " · " + shortNpub(v.host.pubkey)] as const);
    if (machineList !== JSON.stringify(options)) {
      machineList = JSON.stringify(options);
      if (!options.some(([key]) => key === machine)) machine = "";
      machines.replaceChildren(new Option("All computers", ""), ...options.map(([key, name]) => new Option(name, key)));
      machines.value = machine;
      machines.hidden = views.length < 2;
    }
    const q = search.value.trim().toLowerCase();
    const prefs = library.state();
    const signature = JSON.stringify([prefs,views.map(v => [v.host.pubkey, v.state, v.trouble]), machineList, machine, filter, q, selected?.key]);
    if (previousList === signature) return;
    previousList = signature;
    const scroll = groups.scrollTop;
    const focused = document.activeElement instanceof HTMLElement ? document.activeElement.dataset.thread : "";
    const entries: Entry[] = [];
    for (const v of views) {
      const host = v.host.pubkey;
      if (machine && host !== machine) continue;
      for (const s of v.state?.sessions ?? []) {
        if (filter !== "all" && filter !== s.kind) continue;
        if (q && ![s.title,s.folder,provider(s)].some(val => val.toLowerCase().includes(q))) continue;
        entries.push({ host, key: host + "/" + s.id, s, machine: v.state?.host || v.host.name, offline: !!v.trouble });
      }
    }
    const rows = library.rows(entries, selected?.key, q, ...prefs);
    for (const v of views) {
      const host = v.host.pubkey;
      if (machine && host !== machine) continue;
      if (v.state?.browse && agents.browse) {
        const older = document.createElement("button");
        older.textContent = "Browse older threads" + (views.length > 1 ? " · " + (v.state?.host || v.host.name) : "");
        older.onclick = () => {
          older.disabled = true;
          older.textContent = "Loading threads…";
          void agents.browse!(host);
          setTimeout(() => {
            if (!older.isConnected) return;
            older.disabled = false;
            older.textContent = "Browse older threads" + (views.length > 1 ? " · " + (v.state?.host || v.host.name) : "");
          }, 8000);
        };
        rows.append(older);
      }
    }
    if (!entries.length) {
      const empty = document.createElement("h2");
      const chosen = views.find(v => v.host.pubkey === machine);
      empty.textContent = chosen && !chosen.state ? chosen.trouble || (chosen.silent ? "No answer from this computer" : "Connecting…") : "No matching threads";
      rows.append(empty);
    }
    groups.replaceChildren(rows);
    groups.scrollTop = scroll;
    if (focused) for (const item of groups.querySelectorAll("button")) if (item.dataset.thread === focused) item.focus({ preventScroll: true });
  }
  function draftButtons(can: boolean, key: string) {
    button("copy-draft").disabled = !draft.value.trim();
    send.disabled = blocked || !can || (!draft.value.trim() && !attachment) || pending.has(key) ||
      voice?.state === "listening" || voice?.state === "working";
  }
  function draw() {
    if (panel.hidden) return;
    if (selected && !agents.session(selected.host, selected.id)) { clear(); expand(false); }
    list();
    if (!selected) return;
    const { host, id, key } = selected;
    const s = agents.session(host, id)!;
    const can = s.can.includes("send") && selected.remote === s.remote;
    el("title").textContent = label(s);
    el("title").title = label(s);
    el("detail").textContent = provider(s) + " · " + stateWords(s.state);
    const offline = agents.computers().find(v => v.host.pubkey === host)?.trouble;
    el("detail").classList.toggle("spinning", s.state === "working" && !offline);
    if (offline) el("detail").textContent = provider(s) + " · Offline";
    remote.hidden = !s.remote || can;
    if (s.remote) remote.href = s.remote;
    else remote.removeAttribute("href");
    form.hidden = false;
    button("recheck").hidden = button("copy-draft").hidden = can;
    draft.placeholder = can ? "Message" : "Draft a reply";
    status.textContent = !can
      ? selected.remote !== s.remote ? "Connection changed. Reopen this thread to verify the destination."
        : s.remote ? "Claude Desktop owns this conversation. Copy your draft and continue in Claude."
        : s.unavailable ? "Codex can’t find this transcript. Restore it on the paired computer, then check again."
        : s.where === "app" && s.state === "stopped" ? "Update the runner or reopen this conversation in Claude Desktop to verify it."
        : s.where === "app" ? "In Claude Desktop, run /remote-control in this thread, then check again for its link."
        : s.where === "cli" || s.where === "terminal" ? "Another terminal holds this session. Close it there, then check again."
        : s.state === "unknown" ? "The runner can’t verify the last turn. Your draft stays here."
        : "The runner is finishing a turn. Your draft stays here until you press Send."
      : hint || (s.remote ? "Send uses Claude Remote Control." : "");
    const listening = voice?.state === "listening";
    mic.setAttribute("aria-pressed", String(listening));
    mic.querySelector("span")!.textContent = listening ? "Stop" : voice?.state === "asking" ? "Allow voice" : "Dictate";
    mic.disabled = loading || voice?.state === "working" || pending.has(key);
    remove.disabled = button("attach").disabled = pending.has(key);
    draftButtons(can, key);
    const info = agents.detail?.(host, id) ?? {};
    if (info.model) el("detail").textContent += " · " + info.model;
    const choices = info.models ?? [];
    const next = JSON.stringify(choices);
    if (options !== next) {
      options = next;
      model.replaceChildren(new Option("Session model", ""), ...choices.map(name => new Option(name, name)));
    }
    model.hidden = !can || !choices.length;
    model.disabled = pending.has(key);
    if (can && model.value) status.textContent = "Next message uses " + model.value + ". Your provider’s rates may differ.";
    suggest.hidden = !!attachment || !can || !!offline || !!draft.value || pending.has(key) || !!voice && voice.state !== "idle" ||
      s.state === "working" || s.state === "asks" || !info.suggestion || info.suggestion === used.get(key);
    el("prompt").textContent = suggest.hidden ? "" : info.suggestion!;
    const history = agents.historyStatus?.(host,id);
    recent.hidden = !history;
    const words = recent.querySelector("span")!;
    if (words.textContent !== history?.text) words.textContent = history?.text ?? "";
    words.classList.toggle("spinning", !!history?.loading);
    retry.hidden = !history?.retry;
    button("earlier").hidden = !agents.earlier(host, id) || !!history?.loading;
    const lines = agents.lines(host, id);
    const outcomes = new Map(lines.filter(l=>l.of && l.delivery).map(l=>[l.of,l]));
    const signature = JSON.stringify([cardVersion,lines]);
    requestAnimationFrame(readVisible);
    if (signature === previousLines) return;
    const bottom = !previousLines || record.scrollHeight - record.scrollTop - record.clientHeight < 60;
    const height = record.scrollHeight;
    const first = el("lines").firstElementChild?.getAttribute("data-key");
    previousLines = signature;
    clearPreviews();
    speech.stop();
    const fragment = document.createDocumentFragment();
    visibleReply.disconnect();
    latestReply = undefined;
    const nextDocuments = new Map<string, HTMLElement[]>();
    for (const line of lines) {
      const row = document.createElement("article");
      row.className = line.who;
      row.dataset.key = line.key;
      if (line.replyMs) {
        row.dataset.reply = String(line.replyMs);
        latestReply = row;
      }
      const author = document.createElement("b");
      author.textContent = line.who === "agent" ? provider(s) : line.who === "note" ? "Computer" :
        line.sent === "waiting" ? "You · awaiting confirmation" : line.sent === "here" ? "You" : line.command ? "Command" : "Sent in";
      if (line.who === "note" && line.text.startsWith("↳ Subagent")) author.textContent = "Subagent";
      const {text, seal} = splitFile(line.text);
      const received = line.who === "user" ? fileReceipt(text) : undefined;
      const display = received?.text ?? text;
      const outcome = outcomes.get(line.key);
      if (seal && line.who === "you") author.textContent = "You";
      row.append(author);
      if (line.who === "note" || line.command) row.append(display);
      else {
        // Reuse unchanged messages on streaming updates, including scroll positions.
        const identity = line.who + "/" + display;
        const prose = documents.get(identity)?.shift() ?? richText(display);
        const copies = nextDocuments.get(identity) ?? [];
        copies.push(prose);
        nextDocuments.set(identity, copies);
        row.append(prose);
      }
      if (seal && line.who === "agent" && seal.pubkey === host && owner) {
        const account = owner;
        const box = document.createElement("div");
        box.className = "attachment";
        const open = document.createElement("button");
        open.type = "button";
        open.textContent = "Open encrypted attachment · 24 h";
        const active = () => box.isConnected && selected?.key === key && owner === account;
        open.onclick = async () => {
          open.disabled = true;
          try {
            const vault = await quietVault(account);
            if (!vault || !active()) throw Error();
            const result = await download(seal, host, id, vault, active);
            if (!active()) return;
            box.replaceChildren("Expires " + new Date(result.expires*1000).toLocaleString());
            const free = previewFile(box, result.file, result.file.type);
            const timer = setTimeout(() => { free(); box.textContent = "Expired"; }, result.expires*1000-Date.now());
            previews.add(() => { clearTimeout(timer); free(); });
          } catch {
            open.disabled = false;
            open.textContent = "Expired or unavailable · Retry";
          }
        };
        box.append(open);
        row.append(box);
      } else if (received || (seal && seal.pubkey === owner && line.who === "you")) {
        cards.render(row,key,received?.id ?? seal!.id,received,outcome,previews);
      } else if (seal) row.append(" [Encrypted attachment]");
      const tail = line.text.split("\n").at(-1);
      if (tail?.startsWith('{"type":"forge-review"')) try {
        const drawing = readDrawing(tail);
        const raw = document.createElement("details");
        const summary = document.createElement("summary");
        summary.textContent = "Exact coordinates";
        raw.append(summary, tail);
        row.replaceChildren(author, richText(line.text.slice(0, -tail.length)), inkPreview(drawing), raw);
      } catch { /* Keep a malformed or incomplete attachment as ordinary text. */ }
      if (line.who === "agent" && text.trim()) {
        const read = document.createElement("button");
        read.type = "button";
        read.title = "Read aloud with the " + provider(s) + " voice";
        read.className = "read";
        read.textContent = "Read aloud";
        read.onclick = () => {
          if (loading || voice && voice.state !== "idle") return;
          void speech.read(text, read, s.kind, active => { read.textContent = active ? "Stop reading" : "Read aloud"; }, key);
        };
        const ask = document.createElement("button");
        ask.type = "button";
        ask.className = "peer";
        ask.textContent = "Ask another agent";
        ask.onclick = () => { stopAudio(); peer.ask(address(host, s), text); };
        const tools = document.createElement("div");
        tools.className = "reply-tools";
        tools.append(read, ask);
        row.append(tools);
      }
      if (line.who !== "note" && display.trim()) {
        (row.querySelector(".reply-tools") ?? row).append(copyMessage(display));
      }
      fragment.append(row);
    }
    documents = nextDocuments;
    el("lines").replaceChildren(fragment);
    if (latestReply) visibleReply.observe(latestReply);
    if (first && lines.findIndex(l => l.key === first) > 0) record.scrollTop += record.scrollHeight - height;
    else if (bottom) record.scrollTop = record.scrollHeight;
  }
  function readVisible() {
    if (document.hidden || panel.hidden || !selected || !owner || !latestReply || !record.clientHeight) return;
    const {host,id,key} = selected;
    const history = agents.historyStatus?.(host,id);
    if (history?.loading || history?.retry) return;
    // A suggestion or an on-screen keyboard can move the bottom edge after
    // history renders. Check the reply itself, not the end of the scroll area.
    const box = record.getBoundingClientRect(), reply = latestReply.getBoundingClientRect();
    if (Math.min(box.bottom,reply.bottom) - Math.max(box.top,reply.top) < 20) return;
    if (markSeen(owner,key,Number(latestReply.dataset.reply))) list();
  }
  record.addEventListener("scroll", readVisible);
  document.addEventListener("visibilitychange", readVisible);
  window.addEventListener("bitportal:synced", draw);
  window.addEventListener("storage", e => { if (e.key?.startsWith("bitportal:agent-")) draw(); });
  button("recheck").onclick = () => { if (selected) void agents.list(selected.host); };
  button("copy-draft").onclick = async () => {
    const target = selected;
    try {
      await navigator.clipboard.writeText(draft.value);
      if (target === selected) status.textContent = "Draft copied. Paste it into the same conversation.";
    } catch {
      if (target === selected) { draft.select(); status.textContent = "Use Copy to copy the selected text."; }
    }
  };
  button("toggle").onclick = () => expand(!panel.classList.contains("expanded"));
  button("computers").onclick = settings;
  button("earlier").onclick = () => { if (selected) void agents.showEarlier(selected.host, selected.id); };
  for (const b of filters) b.onclick = () => {
    filter = b.dataset.kind!;
    for (const f of filters) f.setAttribute("aria-pressed", String(f === b));
    list();
  };
  search.oninput = list;
  model.onchange = draw;
  function useSuggestion(submit: boolean) {
    if (!selected || suggest.hidden || draft.value) return;
    const value = el("prompt").textContent;
    if (!value || value !== agents.detail?.(selected.host, selected.id)?.suggestion) return;
    used.set(selected.key, value);
    draft.value = value;
    draft.dispatchEvent(new Event("input"));
    if (submit) form.requestSubmit();
    else draft.focus();
  }
  button("use").onclick = () => useSuggestion(false);
  button("accept").onclick = () => useSuggestion(true);
  draft.oninput = () => {
    updateInk();
    if (!selected) return;
    if (draft.value) suggest.hidden = true;
    if (draft.value) drafts.set(selected.key, draft.value);
    else { drafts.delete(selected.key); draw(); return; }
    const s = agents.session(selected.host, selected.id);
    draftButtons(!!s && s.remote === selected.remote && s.can.includes("send"), selected.key);
  };
  draft.onkeydown = e => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      if (!send.disabled && !e.repeat) form.requestSubmit();
    }
  };
  form.onsubmit = async e => {
    e.preventDefault();
    if (!selected || send.disabled || form.hidden) return;
    const target = agents.session(selected.host, selected.id);
    if (!target?.can.includes("send") || target.remote !== selected.remote) { draw(); return; }
    const { host, id, key } = selected;
    const value = draft.value;
    const account = owner;
    const choice = model.value;
    const oldSuggestion = agents.detail?.(host, id)?.suggestion;
    if (oldSuggestion) used.set(key, oldSuggestion);
    pending.add(key);
    hint = "Sending…";
    if (attachment) notice.textContent = "Checking file access…";
    draw();
    const item = attachment;
    let confirm: ((ok:boolean)=>void) | undefined;
    const current = selected;
    const active = () => owner === account && selected === current && item === attachment && !!supportsFiles();
    const deliver = async () => {
      let words = value;
      if (item) {
        if (!account || !active()) return { ok:false, said:"Reconnect or update this computer to send files." };
        if (value.length > AGENTS_MOST_TEXT-2000) return { ok:false, said:"Shorten the message to leave room for the attachment." };
        if (await askFor("agent-files") !== "allowed") return { ok:false, said:"File sharing needs BitLogin permission. Try Send again." };
        const vault = await quietVault(account);
        if (!active() || !vault) return { ok:false, said:"Check your account and computer before sending." };
        try {
          notice.textContent = "Encrypting and uploading…";
          const tail = await upload(item,host,id,vault,active,fetch,(sealId,expires)=>{
            confirm = cards.remember(sealId,key,item,expires);
            notice.textContent = "Uploaded · sending to relay…";
          });
          if (!active()) throw Error();
          words = [value,tail].filter(Boolean).join("\n\n");
        } catch { return { ok:false, said:"Couldn’t confirm a temporary upload. Message not sent." }; }
      }
      return agents.send(host, id, words, choice || undefined);
    };
    const result = await deliver().catch(() => ({ ok: false, said: "Check the conversation before retrying." }));
    if (owner !== account) return;
    pending.delete(key);
    confirm?.(result.ok);
    if (result.ok && item && pendingFiles.get(key) === item) pendingFiles.delete(key);
    if (result.ok && drafts.get(key) === value) drafts.delete(key);
    if (selected?.key !== key) return;
    hint = result.said;
    if (item && item === attachment) {
      if (result.ok) hint = "";
      else notice.textContent = confirm ? "Send unconfirmed · check before retrying" : "Not sent · attachment kept for retry";
    }
    if (result.ok && draft.value === value) draft.value = "";
    if (result.ok && item && item === attachment) removeFile();
    if (result.ok) model.value = "";
    updateInk();
    draw();
    if (result.ok && item) record.scrollTop = record.scrollHeight;
  };
  const file = el<HTMLInputElement>("file");
  async function chooseFile(files: File[]) {
    if (!selected || form.hidden || pending.has(selected.key)) return;
    const here = selected;
    const pick = ++picking;
    try {
      if (files.length !== 1) throw Error("Choose one file at a time.");
      const item = files[0]!;
      if (!/\.(md|txt|json)$/i.test(item.name)) {
        mediaType(item);
        if (!supportsFiles()) throw Error("Use a connected runner with file support and a local thread.");
        stage(item);
        hint = "Review your attachment before sending.";
        draw();
        return;
      }
      if (item.size > 240000) throw Error("This file is too large for one message.");
      const text = new TextDecoder("utf-8", { fatal: true }).decode(await item.arrayBuffer());
      if (selected !== here || picking !== pick || form.hidden) return;
      const content = /\.json$/i.test(item.name) ? describeDrawing(readDrawing(text)).message : text;
      if (!content.trim() || content.includes("\0")) throw Error("Choose a non-empty text file.");
      const next = [draft.value, content].filter(Boolean).join("\n\n");
      if (next.length > draft.maxLength) throw Error("This won’t fit in one message. Nothing was added.");
      if (blocked && selected) { pendingFiles.delete(selected.key); removeFile(); }
      draft.value = next;
      draft.dispatchEvent(new Event("input"));
      draft.focus();
      hint = "Inserted in the draft. Review before sending.";
    } catch (err) {
      if (selected !== here || picking !== pick) return;
      hint = err instanceof SyntaxError ? "Choose a valid Forge review." : err instanceof Error ? err.message : "Couldn’t open that file.";
      stage(hint);
      hint = "Remove or replace the file before sending.";
    }
    draw();
  }
  button("attach").onclick = () => {
    if (!selected || form.hidden) return;
    const here = selected;
    file.value = "";
    file.onchange = () => {
      const files = Array.from(file.files ?? []);
      file.value = "";
      if (selected === here && files.length) void chooseFile(files);
    };
    file.click();
  };
  draft.addEventListener("paste",e=>{
    const data = e.clipboardData;
    if (!data || (!data.files.length && !data.types.includes("Files"))) return;
    e.preventDefault();
    const files = Array.from(data.files, file => {
      const image = /^image\/(png|jpeg|gif|webp)$/.exec(file.type);
      return image && !file.name.includes(".") ? new File([file],"screenshot."+image[1],{type:file.type}) : file;
    });
    void chooseFile(files);
  });
  const chat = el("chat");
  chat.addEventListener("dragover",e=>{
    if (e.dataTransfer?.types.includes("Files")) e.preventDefault();
  });
  chat.addEventListener("drop",e=>{
    if (!e.dataTransfer?.types.includes("Files")) return;
    e.preventDefault();
    void chooseFile(Array.from(e.dataTransfer.files));
  });
  mic.onclick = async () => {
    if (!selected || form.hidden) return;
    speech.stop();
    const current = generation;
    if (!voice) {
      loading = true;
      draw();
      try {
        const { createVoice } = await import("nswp-sdk/three");
        if (current !== generation) return;
        voice = createVoice({ storage: null });
        voice.subscribe(() => {
          if (current !== generation) return;
          clearTimeout(timer);
          if (voice?.state === "working" || voice?.state === "listening") timer = setTimeout(() => {
            if (current !== generation) return;
            if (voice?.state === "listening") mic.click();
            else {
              stopAudio();
              hint = "No transcript received. Try the keyboard microphone or type.";
              draw();
            }
          }, voice.state === "working" ? 6000 : 30000);
          draw();
        });
        // Allow the kit to check for an on-device recogniser before the first press.
        if (!voice.source) await new Promise<void>(resolve => {
          const done = () => { unsubscribe(); clearTimeout(timeout); resolve(); };
          const unsubscribe = voice!.subscribe(done);
          const timeout = setTimeout(done, 1200);
        });
      } catch {
        if (current === generation) hint = "Voice is unavailable. Use the keyboard.";
      } finally {
        if (current === generation) { loading = false; draw(); }
      }
    }
    if (current !== generation || document.hidden || !voice || form.hidden) return;
    try { voice.toggle({
      say: message => { if (current === generation) { hint = message; draw(); } },
      onText: words => {
        if (current !== generation || form.hidden) return;
        const next = [draft.value.trimEnd(), words].filter(Boolean).join(" ");
        if (next.length > draft.maxLength) { hint = "Your draft is full. Send or shorten it first."; draw(); return; }
        draft.value = next;
        draft.dispatchEvent(new Event("input"));
      },
    }); } catch {
      stopAudio();
      hint = "Couldn’t start dictation. Try your keyboard microphone.";
      draw();
    }
  };
  const pause = () => {
    generation++;
    stopAudio();
    hint = "";
    draw();
  };
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
  window.addEventListener("pagehide", pause);
  return (account: string | null, visible: boolean) => {
    if (owner !== account) {
      owner = account;
      used.clear();
      drafts.clear();
      pendingFiles.clear();
      cards.clear();
      pending.clear();
      library.reset();
      search.value = "";
      machine = machineList = "";
      machines.replaceChildren();
      copies.open = false;
      copies.querySelector("div")!.replaceChildren();
      filter = "all";
      for (const b of filters) b.setAttribute("aria-pressed", String(b.dataset.kind === filter));
      clear();
      expand(false);
    }
    if (!visible && !panel.hidden) { library.reset(); clear(); groups.replaceChildren(); previousList = ""; expand(false); }
    panel.hidden = !visible;
    draw();
  };
}
