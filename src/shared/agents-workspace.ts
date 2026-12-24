import type { Hud } from "nswp-sdk/ui";
import type { Agents } from "./agents.js";
import { askAgain } from "./ask-again.js";
import { keepAgain, keptAgain, MENU_AGAIN, theirs } from "../agents/open-again.js";
import { keepDrafts, sameWords } from "../agents/drafts.js";
import { askingForAgentFiles, quietVault, signedOutHere, visitOnly } from "./session.js";
import type { threads } from "../agents/threads.js";
import type { Follow } from "../agents/endings.js";

/** For a page that is about to load itself again under an open or a closed menu (the shell's Refresh). */
export interface Staying {
  /** Something is being sent, made ready or spoken, or couldn't be brought back (a file): not now. */
  waits(): boolean;
  /** Just before the page goes: keeps the thread, the words not sent and the models chosen for them. False where words they wrote couldn't be. */
  keep(): boolean;
  /** Whether a thread stood open in the menu when it was kept: the page may open the menu on Agents for it. */
  readonly wasOpen: boolean;
}

/** The shell owns this subtree. The world has no frame, port or copy of the conversation. */
export function workspace(menu: Hud, agents: Agents, computerStatus: () => string, returnToChat: () => void, comesBack = false, follow?: Follow) {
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
    .reload-workspace:not([hidden]) {display:flex;flex:none;align-items:center;gap:12px;padding:8px 14px;line-height:1.4}
    .reload-workspace span {flex:1}
    .reload-workspace button {color:rgb(var(--accent));min-height:44px;padding:8px 16px;border:1px solid rgba(var(--accent),.48);border-radius:7px;background:rgba(var(--accent),.13)}
    @media(max-height:560px){.sheet.with-workspace:not([hidden]){height:88dvh !important;bottom:6dvh !important}}
  `);
  root.adoptedStyleSheets = [...root.adoptedStyleSheets, style];
  const mount = document.createElement("div");
  mount.className = "agent-workspace";
  const shadow = mount.attachShadow({mode:"open"});
  rows.after(mount);
  for (const press of ["pointerdown", "keydown"]) mount.addEventListener(press, () => follow?.used(), true);
  const back = document.createElement("button");
  back.type="button";
  back.className="return-workspace";
  back.textContent="Back to threads";
  back.hidden = true;
  // The chat's files failed twice. It goes on asking by itself, but WebKit never fetches a file again that failed inside
  // another (measured 2026-12-22, src/shared/ask-again.ts): there only the page opened again mends it.
  const offer = document.createElement("div");
  offer.className="reload-workspace";
  offer.setAttribute("role","status");
  offer.hidden = true;
  const reload = document.createElement("button");
  reload.type="button";
  reload.textContent="Reload";
  reload.onclick = () => location.reload();
  const tools = sheet.querySelector(".agent-tools")!, plainChat = sheet.querySelector(".agent-chat")!;
  tools.prepend(back,offer);
  let render: ReturnType<typeof threads> | undefined;
  /** The words not sent, the same as on the Agents page and in a headset (drafts.ts). */
  let unsent: ReturnType<typeof sameWords> | undefined;
  let account: string | null = null;
  let available=false, managing=false, loading=false, disposed=false, active=false;
  let notBefore = 0, failures = 0;
  const threadsFile = askAgain(() => import("../agents/threads.js"), import.meta.url);
  // Only the page that asks has it back: a room under the shell shares this tab's storage.
  const started = Date.now();
  let again = comesBack ? keptAgain(started, MENU_AGAIN).again : undefined;
  const wasOpen = !!again?.open;
  follow?.watch((host, session) => active && !!render?.watching(host, session));
  const visible = () => menu.tab === "agents" && !menu.element.hidden && !sheet.hidden;
  const draw = () => {
    if (disposed) return;
    const show = available && visible() && !managing;
    if (show && !render && !loading && performance.now() >= notBefore) {
      loading = true;
      void threadsFile().then(({threads,WORDS_MOVED}) => {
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
          render = threads(agents, () => { managing=true; draw(); }, shadow, undefined, follow?.sent);
          unsent = sameWords({
            render, drafts: keepDrafts({ vault: quietVault, mayKeep: who => !visitOnly(who) }), signedOut: signedOutHere, came: draw,
            // The words wait until Agents is next opened, the thread for half a minute: by then they have chosen themselves.
            ...(again ? { again } : {}), openToo: () => Date.now() - started < 30_000,
          });
          again = undefined;
          shadow.getElementById("draft")!.addEventListener("input", () => unsent?.wrote());
          shadow.addEventListener(WORDS_MOVED, () => void unsent?.save());
          draw();
        });
      }).catch(() => {
        // Leave the original computer controls usable on an interrupted page load.
        // This runs on every change of the menu, so a file that didn't come is asked for again only after ten seconds:
        // by itself while they stay on the tab, or when they next come to it.
        loading = false;
        failures++;
        notBefore = performance.now() + 9_900;
        setTimeout(draw, 10_000);
        shadow.replaceChildren();
        draw();
      });
    }
    const stuck = show && !render && failures > 1;
    if (offer.hidden === stuck) {
      offer.hidden = !stuck;
      // Put in as it is shown, so that a screen reader says it.
      const words = document.createElement("span");
      words.textContent = "The full chat didn’t load. Reloading the page may help.";
      offer.replaceChildren(...(stuck ? [words, reload] : []));
    }
    if (stuck) {
      // Over the plain conversation, so the threads beside it keep their room; on a phone, which shows one of the two,
      // over the threads (the width is the plain chat's own: agents-pane.ts).
      const over = matchMedia("(max-width:740px)").matches ? tools : plainChat;
      if (offer.parentElement !== over) over.prepend(offer);
    }
    active = !!render && show;
    sheet.classList.toggle("with-workspace",active);
    back.hidden = !available || !managing || !visible();
    if (unsent) {
      const status = shadow.getElementById("computer-status")!;
      const words = active ? computerStatus() : "";
      if (status.textContent !== words) status.textContent=words;
      shadow.getElementById("visit-badge")!.hidden = !account || !visitOnly(account);
      // Hidden menus still need to clear drafts when a computer is unlinked.
      unsent.draw(account,active);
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
      // Someone else, or signed out again: the words kept for the one before are nobody's here.
      if (again && (owner ? owner !== again.owner : account)) again = undefined;
      available = !!owner && here && (allowed || (active && owner === account && askingForAgentFiles()));
      account=owner;
      draw();
    },
    staying: {
      wasOpen,
      // Until the full chat has loaded there is only the plain one, whose words stay in its field.
      waits: () => !!render?.busy() || !!render?.losing() || !!plainChat.querySelector("textarea")?.value,
      keep() {
        const now = unsent ? unsent.here() : again;
        return keepAgain(now, Date.now(), MENU_AGAIN) || !theirs(now);
      },
    } satisfies Staying,
    dispose() {
      disposed=true;
      observer.disconnect();
      unsent?.stop();
      render?.(null,false);
      mount.remove();
      back.remove();
      offer.remove();
      sheet.classList.remove("with-workspace");
      root.adoptedStyleSheets = root.adoptedStyleSheets.filter(s=>s!==style);
    },
  };
}
