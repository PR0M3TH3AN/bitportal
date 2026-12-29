import { marked, type Token, type Tokens } from "marked";

// Use only the lexer. No Markdown-produced HTML is ever injected into this origin.
// Bound expensive parsing and nesting for transcripts supplied by another computer.
export function markdown(text: string): Token[] {
  // A message brought whole ("Show the rest") may be longer: read in pieces, each within the same bound.
  if (text.length > PIECE && text.length <= 10 * PIECE) return pieces(text).flatMap(markdown);
  if (text.length <= PIECE) {
    try { return marked.lexer(text, { gfm: true }); } catch { /* Display unusual input literally. */ }
  }
  return [{ type: "code", lang: "text", text, raw: text }];
}
const PIECE = 64_000;
/** Cut at empty lines outside code blocks, and only where one is longer by itself, inside it. */
function pieces(text: string): string[] {
  const out: string[] = [];
  let from = 0, cut = 0, at = 0, fence = "";
  for (const line of text.split("\n")) {
    const mark = /^\s{0,3}(`{3,}|~{3,})/.exec(line)?.[1];
    if (mark && (!fence || (mark[0] === fence[0] && mark.length >= fence.length))) fence = fence ? "" : mark;
    const end = Math.min(text.length, at + line.length + 1);
    if (end - from > PIECE && cut > from) out.push(text.slice(from, cut)), (from = cut);
    if (!fence && !line.trim()) cut = end;
    at = end;
  }
  out.push(text.slice(from));
  return out.flatMap((p) => (p.length > PIECE ? p.match(/[^]{1,64000}/g)! : [p]));
}

// Markdown text tokens retain named entities. Decode once into text, never markup.
// Keep escapes and code verbatim, including their entity spelling.
const entities: Record<string,string> = {
  amp:"&", lt:"<", gt:">", quot:'"', apos:"'", nbsp:"\u00a0",
  ndash:"–", mdash:"—", hellip:"…", copy:"©", reg:"®", middot:"·",
  lsquo:"‘", rsquo:"’", ldquo:"“", rdquo:"”", rarr:"→", larr:"←",
};
export function proseText(text: string): string {
  return text.replace(/&([a-z]{2,8});/g, (raw, name) => Object.hasOwn(entities,name) ? entities[name]! : raw);
}

export function linkTarget(raw: string): URL | undefined {
  if (!/^https:\/\/[^\s\\]+$/i.test(raw)) return;
  try {
    const url = new URL(raw);
    if (!url.username && !url.password) return url;
  } catch { /* Leave malformed links as text. */ }
}

export function plainReply(source: string, speech = false): string {
  if (speech && /^\s*<svg[\s>]/i.test(source)) return "";
  const tokens = markdown(speech ? source.replace(/^[ \t]*\{"(?:bitagentsFile"|type":"(?:forge-review|spatial-comment)").*$/gm, "") : source);
  function walk(list: Token[], depth = 0): string {
    if (depth > 24) return "";
    const children = (items: Token[] = []) => walk(items, depth + 1);
    return list.map(t => {
      switch (t.type) {
        case "code": case "codespan": return speech ? " " : t.text + (t.type === "code" ? "\n" : "");
        case "html": return /^<br\s*\/?>$/i.test(t.raw.trim()) ? "\n" : speech ? " " : t.raw;
        case "text": return t.tokens ? children(t.tokens) : speech ? t.text : proseText(t.text);
        case "link": case "image": return speech && t.text === t.href ? " " : children(t.tokens);
        case "space": case "hr": case "br": return "\n";
        case "checkbox": case "def": return "";
        case "table": return [t.header, ...t.rows].map((row: Tokens.TableCell[]) =>
          row.map(cell => children(cell.tokens)).join(speech ? ", " : " | ")).join("\n") + "\n";
        case "list": return "\n" + t.items.map((item: Tokens.ListItem, index: number) => {
          const marker = item.task ? (item.checked ? "☑" : "☐") :
            t.ordered ? String(Number(t.start) + index) + "." : "•";
          return (speech ? "" : marker + " ") + children(item.tokens).trimEnd();
        }).join("\n") + "\n";
        case "heading": case "paragraph": case "blockquote": return children(t.tokens) + "\n";
        default: return "tokens" in t && t.tokens ? children(t.tokens) : ("text" in t ? t.text : t.raw);
      }
    }).join("");
  }
  const words = walk(tokens).trim();
  if (!speech) return words;
  return words.replace(/&(?:amp|quot|apos|lt|gt|nbsp);/g, entity => ({
    "&amp;": " and ", "&quot;": '"', "&apos;": "'", "&lt;": " ", "&gt;": " ", "&nbsp;": " ",
  }[entity] ?? " ")).replace(/\b(?:[a-z][\w+.-]*:\/\/|www\.|mailto:|data:|blob:)\S+/gi, " ")
    .replace(/\b(?:[\w-]+\.)+[\p{L}]{2,}(?:[/?#]\S*)?/gu, " ")
    .replace(/^[ \t]*(?:[$>]\s+|(?:npm|npx|git|curl|sudo|pnpm|yarn|pip|cargo)\s+|(?:const|let|var|import|export|function)\s+).*$/gm, "")
    .replace(/[*_~\x60#|]+/g, " ").replace(/[ \t]+([.!?,;:])/g, "$1")
    .replace(/^[ \t]*[.,!?;: \t]+$/gm, "");
}

/** A host excerpt can end inside a link. Show its caption, never the clipped destination. */
export function threadPreview(source: string): string {
  const caption = source.replace(/!?\[([^\]\n]+)\]\([^\n)]*$/, "$1");
  return plainReply(caption).replace(/^\s*\*\*(?=\S)/, "").replace(/\s+/g," ").trim() || "Attachment";
}
