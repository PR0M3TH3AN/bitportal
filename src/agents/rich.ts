import type { Token, Tokens } from "marked";
import { linkTarget, markdown, proseText } from "./markdown.js";

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function codeBlock(text: string, info: string) {
  const language = /^[a-z0-9+#.-]{1,24}(?=\s|$)/i.exec(info)?.[0]?.toLowerCase() || "text";
  const block = element("div");
  block.className = "snippet";
  const bar = element("div");
  const copy = element("button", "Copy code");
  copy.type = "button";
  const code = element("code", text);
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(text);
      copy.textContent = "Copied";
    } catch {
      const selection = window.getSelection();
      selection?.selectAllChildren(code);
      copy.textContent = "Copy selection";
    }
    setTimeout(() => { copy.textContent = "Copy code"; }, 1800);
  };
  bar.append(element("span", language), copy);
  const pre = element("pre");
  pre.tabIndex = 0;
  pre.append(code);
  block.append(bar, pre);
  if (language === "svg" || language === "obj") {
    const preview = element("button", language === "svg" ? "Preview SVG" : "Preview 3D");
    preview.type = "button";
    bar.insertBefore(preview, copy);
    const view = element("div");
    view.className = "art";
    view.hidden = true;
    block.insertBefore(view, pre);
    const label = preview.textContent;
    preview.onclick = async () => {
      if (!view.hidden) {
        view.hidden = true;
        view.replaceChildren();
        preview.textContent = label;
        return;
      }
      preview.disabled = true;
      try {
        const { previewCode } = await import("./preview.js");
        if (!block.isConnected) return;
        view.replaceChildren(previewCode(language, text));
      } catch {
        view.textContent = "Preview unavailable. Use a small, self-contained drawing or OBJ mesh.";
      } finally { preview.disabled = false; }
      view.hidden = false;
      preview.textContent = "Close preview";
    };
  }
  return block;
}

/** Untrusted transcripts become text nodes and a fixed set of ordinary HTML elements.
 * Images never make automatic requests. Encrypted media uses the attachment flow. */
export function richText(source: string, fileButton?: (href:string)=>HTMLElement | undefined) {
  const root = element("div");
  root.className = "prose";
  // For each 8,000 characters, which is all of a message until its rest is asked for.
  let budget = 3500 * Math.max(1, Math.ceil(source.length / 8000));
  function render(parent: HTMLElement, tokens: Token[], depth = 0) {
    if (depth > 24) throw Error("Depth");
    function nested(node: HTMLElement, children: Token[]) {
      render(node, children, depth + 1);
      parent.append(node);
    }
    for (const t of tokens) {
      if (--budget < 0) throw Error("Length");
      switch (t.type) {
        case "space": case "def": break;
        case "br": case "hr": parent.append(element(t.type)); break;
        case "paragraph": nested(element("p"), t.tokens ?? []); break;
        case "heading": nested(element(t.depth < 2 ? "h3" : t.depth === 2 ? "h4" : "h5"), t.tokens ?? []); break;
        case "strong": case "em": case "del": case "blockquote": nested(element(t.type as "em" | "strong" | "del" | "blockquote"), t.tokens ?? []); break;
        case "code": parent.append(codeBlock(t.text, t.lang ?? "")); break;
        case "codespan": parent.append(element("code", t.text)); break;
        case "checkbox": parent.append(t.checked ? "☑ " : "☐ "); break;
        case "html":
          if (/^<br\s*\/?>$/i.test(t.raw.trim())) parent.append(element("br"));
          else parent.append(t.raw);
          break;
        case "escape": parent.append(t.text); break;
        case "text":
          if ("tokens" in t && t.tokens) render(parent, t.tokens, depth + 1);
          else parent.append(proseText(t.text));
          break;
        case "list": {
          const list = t.ordered ? element("ol") : element("ul");
          if (list instanceof HTMLOListElement && typeof t.start === "number") list.start = t.start;
          for (const item of t.items) {
            const li = element("li");
            if (item.task) li.className = "task";
            render(li, item.tokens, depth + 1);
            list.append(li);
          }
          parent.append(list);
          break;
        }
        case "table": {
          const scroll = element("div");
          scroll.className = "table-scroll";
          scroll.tabIndex = 0;
          const table = element("table");
          const row = (cells: Tokens.TableCell[], tag: "td" | "th") => {
            const tr = element("tr");
            for (const [index,cell] of cells.entries()) {
              if (--budget < 0) throw Error("Table");
              const td = element(tag);
              const align = t.align[index];
              if (align === "right" || align === "center") td.className = align;
              render(td, cell.tokens, depth + 1);
              tr.append(td);
            }
            table.append(tr);
          };
          row(t.header, "th");
          for (const cells of t.rows) row(cells, "td");
          scroll.append(table);
          parent.append(scroll);
          break;
        }
        case "image": case "link": {
          const target = linkTarget(t.href);
          const a = target ? element("a") : undefined;
          // A label may itself contain code or emphasis. Local paths keep their
          // readable labels but never become file links on another computer.
          if (t.tokens?.length) render(a ?? parent, t.tokens, depth + 1);
          else (a ?? parent).append(proseText(t.text || (t.type === "image" ? "View image" : t.href)));
          if (!target || !a) {
            const button = fileButton?.(t.href);
            if (button) parent.append(" ", button);
            else if (fileButton && /^\/(?:home|Users|tmp)\//.test(t.href)) parent.append(element("small"," · On computer"));
            break;
          }
          a.href = target.href;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.referrerPolicy = "no-referrer";
          a.title = target.href;
          if (t.text !== t.href) a.append(element("small", " ↗ " + target.host));
          parent.append(a);
          break;
        }
        default: parent.append(t.raw);
      }
    }
  }
  try {
    if (/^\s*<svg[\s>]/i.test(source) && /<\/svg>\s*$/i.test(source)) root.append(codeBlock(source, "svg"));
    else render(root, markdown(source));
  }
  catch { root.classList.add("verbatim"); root.textContent = source; }
  return root;
}
