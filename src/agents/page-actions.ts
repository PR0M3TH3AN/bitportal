// docs/page-actions.md. Labels only. Choice handlers belong to this document and never leave it.
export type Choice = { title: string; detail: string; open: () => void };

export function fromBrowser(event: MessageEvent): boolean {
  return event.isTrusted && event.source === null && event.origin === "https://menu.bitbrowser.invalid" &&
    event.data === "page-actions/1" && event.ports.length === 1;
}

function text(s: string, size: number) {
  return s.replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu," ").replace(/\s+/gu," ").trim()
    .slice(0,size).replace(/[\uD800-\uDBFF]$/u,"");
}

export function labels(rows: Choice[]) {
  return rows.slice(0,24).map(r => (text(r.title,96) || "Untitled") + "\t" + text(r.detail,56)).join("\n");
}

export function pageActions(choices: () => Choice[]) {
  let cancel = () => {};
  const visible = () => window.top === window && !window.opener && !document.hidden;
  window.addEventListener("pagehide", () => cancel());
  document.addEventListener("visibilitychange", () => { if (!visible()) cancel(); });
  window.addEventListener("message", event => {
    if (!visible() || !fromBrowser(event)) return;
    cancel();
    const port = event.ports[0]!;
    const rows = choices().slice(0,24);
    const deadline = performance.now() + 30000;
    const stop = () => { clearTimeout(timer); port.onmessage = null; port.close(); };
    const timer = setTimeout(stop,30000);
    cancel = stop;
    port.onmessage = ({data}) => {
      stop();
      if (visible() && performance.now() < deadline && typeof data === "string" &&
          /^(0|[1-9]|1[0-9]|2[0-3])$/u.test(data)) rows[Number(data)]?.open();
    };
    port.postMessage(labels(rows));
    if (!rows.length) stop();
  });
}
