// Small static drawings only. Rebuild the permitted shapes and attributes from scratch.
// Never transplant an untrusted element, load a material, or follow a reference.
const NS = "http://www.w3.org/2000/svg";
function valid(ok: unknown): asserts ok {
  if (!ok) throw Error("Unsupported preview");
}
const shapes = new Set("svg g path rect circle ellipse line polygon polyline text tspan title desc".split(" "));
const attrs = new Set(("viewBox width height x y dx dy x1 y1 x2 y2 cx cy r rx ry d points transform opacity fill stroke " +
  "stroke-width stroke-linecap stroke-linejoin stroke-opacity fill-opacity fill-rule font-size font-weight text-anchor").split(" "));
function drawing(source: string) {
  valid(!/<!|<\?(?!xml\s)/i.test(source));
  const doc = new DOMParser().parseFromString(source, "image/svg+xml");
  valid(doc.documentElement.nodeName === "svg" && doc.getElementsByTagName("*").length <= 400);
  function build(item: Element, depth: number): SVGElement {
    valid(depth < 18 && shapes.has(item.nodeName) && (!depth || item.nodeName !== "svg"));
    const result = document.createElementNS(NS, item.nodeName);
    for (const a of item.attributes) {
      if (!depth && a.name === "xmlns" && a.value === NS) continue;
      valid(attrs.has(a.name) && !/[\\;{}<>]|url\s*\(|var\s*\(/i.test(a.value));
      if (a.name === "fill" || a.name === "stroke")
        valid(/^(?:[a-z]+|#[\da-f]{3,8}|(?:rgb|hsl)a?\([\d\s%,.]+\))$/i.test(a.value));
      result.setAttribute(a.name, a.value);
    }
    for (const child of item.childNodes) {
      if (child.nodeType === Node.TEXT_NODE) result.append(child.textContent ?? "");
      else if (child instanceof Element) result.append(build(child, depth + 1));
      else valid(false);
    }
    return result;
  }
  const svg = build(doc.documentElement, 0);
  if (!svg.hasAttribute("viewBox")) {
    const [w, h] = ["width","height"].map(attr => parseFloat(svg.getAttribute(attr) ?? ""));
    valid(w && h && w > 0 && h > 0 && Number.isFinite(w + h));
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
  }
  svg.removeAttribute("width");
  svg.removeAttribute("height");
  svg.setAttribute("role","img");
  svg.setAttribute("aria-label","Drawing preview");
  return svg;
}

export function mesh(source: string) {
  const vertices: number[][] = [];
  const edges: [number, number][] = [];
  for (const line of source.split(/\r?\n/)) {
    const [op, ...args] = line.split("#")[0]!.trim().split(/\s+/);
    if (op === "v") {
      const v = args.slice(0,3).map(Number);
      valid(vertices.length < 2048 && v.length === 3 && v.every(n => Number.isFinite(n) && Math.abs(n) <= 1e8));
      vertices.push(v);
    } else if (op === "f" || op === "l") {
      const indices = args.map(value => {
        const n = Number(value.split("/")[0]);
        const i = n > 0 ? n - 1 : vertices.length + n;
        valid(Number.isInteger(i) && i >= 0 && i < vertices.length);
        return i;
      });
      valid(indices.length >= (op === "f" ? 3 : 2));
      if (op === "f") indices.push(indices[0]!);
      for (let n = 1; n < indices.length; n++) {
        valid(edges.length < 6000);
        edges.push([indices[n-1]!, indices[n]!]);
      }
    }
  }
  valid(edges.length);
  const min = [0,1,2].map(i => Math.min(...vertices.map(v => v[i]!)));
  const max = [0,1,2].map(i => Math.max(...vertices.map(v => v[i]!)));
  const center = min.map((lo,i) => (lo + max[i]!) / 2);
  const scale = Math.max(...max.map((hi,i) => hi - min[i]!));
  valid(scale > 1e-10);
  return { edges, vertices: vertices.map(v => v.map((n,i) => (n - center[i]!) / scale)) };
}

export function previewCode(language: "obj" | "svg", source: string) {
  valid(source.length <= 32_000);
  if (language === "svg") return drawing(source);
  const { vertices, edges } = mesh(source);
  const canvas = document.createElement("canvas");
  canvas.width = 700;
  canvas.height = 420;
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label","3D wireframe. Drag or use arrow keys to rotate.");
  const ctx = canvas.getContext("2d")!;
  let yaw = .5, tilt = -.32;
  function paint() {
    const a = Math.sin(yaw), b = Math.cos(yaw), c = Math.sin(tilt), d = Math.cos(tilt);
    const pts = vertices.map(([x=0,y=0,z=0]) =>
      [350 + 225 * (x*b + z*a), 210 - 225 * (y*d - (z*b - x*a)*c)] as const);
    ctx.clearRect(0,0,700,420);
    ctx.beginPath();
    for (const [from,to] of edges) {
      ctx.moveTo(...pts[from]!);
      ctx.lineTo(...pts[to]!);
    }
    ctx.strokeStyle = "#75edc1";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  canvas.onpointerdown = e => canvas.setPointerCapture(e.pointerId);
  canvas.onpointermove = e => {
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    yaw += e.movementX * .014;
    tilt += e.movementY * .014;
    paint();
  };
  canvas.onkeydown = e => {
    if (!e.key.startsWith("Arrow")) return;
    e.preventDefault();
    yaw += e.key === "ArrowLeft" ? -.2 : e.key === "ArrowRight" ? .2 : 0;
    tilt += e.key === "ArrowUp" ? -.2 : e.key === "ArrowDown" ? .2 : 0;
    paint();
  };
  paint();
  const view = document.createElement("figure");
  const caption = document.createElement("figcaption");
  caption.textContent = "Drag or use the arrow keys to rotate";
  view.append(canvas, caption);
  return view;
}
