// docs/page-actions.md. Labels only. Choice handlers belong to this document and never leave it.
export type Choice = { title: string; detail: string; open: () => void; current?: () => boolean };

export function fromBrowser(event: MessageEvent): boolean {
  return event.isTrusted && event.source === null && event.origin === "https://menu.bitbrowser.invalid" &&
    event.data === "page-actions/1" && event.ports.length === 1;
}

function text(s: string, size: number) {
  return s.replace(/[\p{Cc}\p{Cf}\p{Cs}\p{Zl}\p{Zp}]/gu," ").replace(/\s+/gu," ").trim()
    .slice(0,size).replace(/[\uD800-\uDBFF]$/u,"");
}

export function labels(rows: Choice[]) {
  return rows.slice(0,24).map(r => (text(r.title,96) || "Untitled") + "\t" + text(r.detail,56)).join("\n");
}

export function offer(port: MessagePort, rows: Choice[], visible: () => boolean, groups?: HTMLElement, released?: () => void) {
  let stopped = false;
  const deadline = performance.now() + 30000;
  const current = () => visible() && performance.now() < deadline && rows.every(row => row.current?.() ?? true);
  const check = () => { if (!stopped && !current()) cancel(); };
  const stop = (withdraw = false) => {
    if (stopped) return;
    stopped = true;
    clearTimeout(timer);
    clearInterval(poll);
    observer?.disconnect();
    if (groups) {
      window.removeEventListener("resize", cancel);
      document.removeEventListener("scroll", scroll, true);
    }
    port.onmessage = null;
    if (withdraw) port.postMessage("");
    port.close();
    released?.();
  };
  const cancel = () => stop(true);
  const scroll = (event: Event) => {
    if (event.target === document || (event.target instanceof Element && event.target.contains(groups!))) cancel();
  };
  const timer = setTimeout(cancel,30000);
  const poll = groups ? setInterval(check,500) : undefined;
  const observer = groups ? new MutationObserver(records => {
    if (records.some(r => groups.contains(r.target) || (r.target instanceof Element &&
        (r.target.contains(groups) && r.type === "attributes" || r.target.matches("dialog"))))) cancel();
    else if (document.querySelector("dialog[open]")) cancel();
  }) : undefined;
  if (groups) {
    observer!.observe(document.body, { subtree:true, attributes:true, childList:true,
      attributeFilter:["open","hidden","inert","style","class","aria-hidden","disabled","aria-disabled","title"] });
    window.addEventListener("resize", cancel);
    document.addEventListener("scroll", scroll, true);
  }
  port.onmessage = ({data}) => {
    if (stopped) return;
    if (!current()) return cancel();
    stop();
    if (typeof data === "string" && /^(0|[1-9]|1[0-9]|2[0-3])$/u.test(data)) rows[Number(data)]?.open();
  };
  if (!rows.length || !current()) cancel();
  else port.postMessage(labels(rows));
  return cancel;
}

export function pageActions(choices: () => Choice[], groups?: HTMLElement) {
  let cancel = () => {};
  const visible = () => window.top === window && !window.opener && !document.hidden;
  window.addEventListener("pagehide", () => cancel());
  document.addEventListener("visibilitychange", () => { if (!visible()) cancel(); });
  window.addEventListener("message", event => {
    if (!visible() || !fromBrowser(event)) return;
    cancel();
    const rows = choices().slice(0,24);
    const port = event.ports[0]!;
    if (!rows.length) { port.postMessage(""); port.close(); return; }
    cancel = offer(port, rows, visible, groups, () => { cancel = () => {}; });
  });
  return () => cancel();
}
