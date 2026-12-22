import type { Hud } from "nswp-sdk/ui";
import type { Agents } from "./agents.js";
import { askAgain } from "./ask-again.js";
import { askingForAgentFiles, visitOnly } from "./session.js";
import type { threads } from "../agents/threads.js";

/** The shell owns this subtree. The world has no frame, port or copy of the conversation. */
export function workspace(menu: Hud, agents: Agents, computerStatus: () => string, returnToChat: () => void) {
  const root = menu.element.shadowRoot;
  const sheet = root?.querySelector<HTMLElement>(".sheet");
  const tabs = sheet?.querySelector(".tabs");
  const rows = sheet?.querySelector(".rows");
  const template = document.querySelector<HTMLTemplateElement>("template#agent-workspace");
  if (!root || !sheet || !rows || !tabs || !template) return;

  const style = new CSSStyleSheet();
  style.replaceSync(`
    .sheet.with-workspace:not([hidden]) {
      width:min(1200px,96vw); height:min(80dvh,800px,calc(100dvh - 144px)) !important;
      max-height:none; display:grid; grid-template-columns:minmax(0,1fr);
      grid-template-rows:auto minmax(0,1fr) auto auto auto;
    }
    .sheet.with-workspace > :is(.room,.rows,.agent-chat,.agent-tools,.return-workspace) { display:none }
    .sheet.with-workspace > .agent-workspace { grid-area:2/1; min-width:0; min-height:0; display:block; position:relative }
    .agent-workspace,.return-workspace[hidden] {display:none}
    .return-workspace {color:rgb(var(--accent));padding:8px 14px;text-align:left}
    .agent-split .return-workspace:not([hidden]) {grid-column:1/-1}
    @media(max-height:560px){.sheet.with-workspace:not([hidden]){height:88dvh !important;bottom:6dvh !important}}
  `);
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, style];
  const mount = document.createElement("div");
  mount.className = "agent-workspace";
  const shadow = mount.attachShadow({mode:"open"});
  rows.after(mount);
  const back = document.createElement("button");
  back.type="button";
  back.className="return-workspace";
  back.textContent="Back to threads";
  back.hidden = true;
  sheet.querySelector(".agent-tools")!.prepend(back);
  let render: ReturnType<typeof threads> | undefined;
  let account: string | null = null;
  let available=false, managing=false, loading=false, disposed=false, active=false;
  let notBefore = 0;
  const threadsFile = askAgain(() => import("../agents/threads.js"), import.meta.url);
  const visible = () => menu.tab === "agents" && !menu.element.hidden && !sheet.hidden;
  const draw = () => {
    if (disposed) return;
    const show = available && visible() && !managing;
    if (show && !render && !loading && performance.now() >= notBefore) {
      loading = true;
      void threadsFile().then(({threads}) => {
        if (disposed) return;
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = "/agents.css";
        const skin = document.createElement("link");
        skin.rel = "stylesheet";
        skin.href = "/agents-menu.css";
        const ready = (css: HTMLLinkElement) => new Promise<void>((resolve,reject) => {
          css.onload = () => resolve();
          css.onerror = reject;
        });
        const styled = Promise.all([ready(link),ready(skin)]);
        shadow.append(link,skin,template.content.cloneNode(true));
        return styled.then(() => {
          if (disposed) return;
          const summary = document.createElement("small");
          summary.id = "computer-status";
          shadow.getElementById("computers")!.append(summary);
          render = threads(agents, () => { managing=true; draw(); }, shadow);
          draw();
        });
      }).catch(() => {
        // Leave the original computer controls usable on an interrupted page load.
        // This runs on every change of the menu, so a file that didn't come is asked for again only after ten seconds:
        // by itself while they stay on the tab, or when they next come to it.
        loading = false;
        notBefore = performance.now() + 9_900;
        setTimeout(draw, 10_000);
        shadow.replaceChildren();
      });
    }
    active = !!render && show;
    sheet.classList.toggle("with-workspace",active);
    back.hidden = !available || !managing || !visible();
    if (render) {
      const status = shadow.getElementById("computer-status")!;
      const words = active ? computerStatus() : "";
      if (status.textContent !== words) status.textContent=words;
      shadow.getElementById("visit-badge")!.hidden = !account || !visitOnly(account);
      // Hidden menus still need to clear drafts when a computer is unlinked.
      render(account,active);
    }
  };
  back.onclick = () => {
    if (back.hidden || !visible()) return;
    managing = false;
    returnToChat();
    draw();
  };
  // Keep the kit's tab strip and shortcuts. A private editor owns its keystrokes.
  for (const type of ["keydown","keyup","keypress"]) shadow.addEventListener(type, event => {
    if ((event as KeyboardEvent).key !== "Escape" || shadow.querySelector("dialog[open]")) event.stopPropagation();
  });
  const observer = new MutationObserver(draw);
  observer.observe(tabs,{subtree:true,childList:true,attributes:true,attributeFilter:["aria-selected"]});
  for (const el of [menu.element,sheet]) observer.observe(el,{attributes:true,attributeFilter:["hidden"]});
  return {
    update(owner:string|null, here:boolean, allowed:boolean) {
      if (owner !== account || !here) managing=false;
      available = !!owner && here && (allowed || (active && owner === account && askingForAgentFiles()));
      account=owner;
      draw();
    },
    dispose() {
      disposed=true;
      observer.disconnect();
      render?.(null,false);
      mount.remove();
      back.remove();
      sheet.classList.remove("with-workspace");
      root.adoptedStyleSheets = root.adoptedStyleSheets.filter(s=>s!==style);
    },
  };
}
