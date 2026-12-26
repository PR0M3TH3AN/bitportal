import type { WorldButton } from "nswp-sdk/ui";
import { carefulButton } from "../shared/agents-press.js";

type Box = { x:number; y:number; w:number; h:number };
type G = CanvasRenderingContext2D;
const intersect = (a:Box,b:Box): Box => {
  const x=Math.max(a.x,b.x), y=Math.max(a.y,b.y);
  return {x,y,w:Math.min(a.x+a.w,b.x+b.w)-x,h:Math.min(a.y+a.h,b.y+b.h)-y};
};
function rect(g:G,b:Box,r=0) {
  g.beginPath();
  g.roundRect(b.x,b.y,b.w,b.h,r);
}

export type Target = { box:WorldButton; element:HTMLElement };
export type Region = { box:Box; element:HTMLElement };

/** Project only the trusted Agents template. Use the browser's actual line breaks,
 * scroll positions and control bounds for both ink and input. No DOM serialization,
 * SVG foreignObject, URL fetches or copies of account data outside this document. */
export function projectAgents(g:G, root:HTMLElement, bounds:Box, id:(el:HTMLElement)=>string) {
  const targets:Target[]=[], regions:Region[]=[];
  const origin=root.getBoundingClientRect();
  const position=(r:DOMRect):Box=>({x:r.x-origin.x+bounds.x,y:r.y-origin.y+bounds.y,w:r.width,h:r.height});
  const range=document.createRange();
  const font=(s:CSSStyleDeclaration)=>{
    g.font=s.fontStyle+" "+s.fontWeight+" "+s.fontSize+" "+s.fontFamily;
    g.fillStyle=s.color;
    g.textBaseline="middle";
  };
  function text(node:Text,s:CSSStyleDeclaration,clip:Box) {
    const str=node.data;
    if (!str.trim()) return;
    range.selectNodeContents(node);
    const lines=range.getClientRects();
    if (!lines.length) return;
    font(s);
    // Seek to the visible part of long transcripts before measuring individual lines.
    let start=0;
    for (let i=0;i<lines.length;i++) {
      const b=position(lines[i]);
      if (b.y>clip.y+clip.h) break;
      if (b.h+b.y<clip.y || b.w===0) continue;
      const boundary=(index:number)=>{
        if (index===0) return 0;
        if (index===lines.length) return str.length;
        let lo=start,hi=str.length;
        range.setStart(node,0);
        while (lo<hi) {
          const m=(lo+hi)>>>1;
          range.setEnd(node,m);
          if (range.getClientRects().length>index) hi=m;
          else lo=m+1;
        }
        return Math.max(0,lo-1);
      };
      if (!start && i) start=boundary(i);
      const end=boundary(i+1);
      const line=str.slice(start,end);
      g.fillText(s.whiteSpace.startsWith("pre") ? line : line.trim().replace(/\s+/g," "),b.x,b.y+b.h/2);
      start=end;
    }
  }
  function visit(el:HTMLElement,clip:Box) {
    if (el.hidden || el.tagName==="SCRIPT") return;
    const b=position(el.getBoundingClientRect());
    const seen=intersect(clip,b);
    if (seen.w<=0 || seen.h<=0) return;
    const s=getComputedStyle(el);
    if (s.visibility==="hidden" || s.display==="none") return;
    g.save();
    g.globalAlpha*=Number(s.opacity);
    const radius=parseFloat(s.borderTopLeftRadius)||0;
    if (s.backgroundColor!=="rgba(0, 0, 0, 0)") {
      rect(g,b,radius);
      g.fillStyle=s.backgroundColor;
      g.fill();
    }
    if (radius && parseFloat(s.borderTopWidth)) {
      rect(g,b,radius);
      g.strokeStyle=s.borderTopColor;
      g.stroke();
    } else for (const [size,color,x,y,w,h] of [
      [s.borderTopWidth,s.borderTopColor,b.x,b.y,b.w,1],
      [s.borderBottomWidth,s.borderBottomColor,b.x,b.y+b.h-1,b.w,1],
      [s.borderRightWidth,s.borderRightColor,b.x+b.w-1,b.y,1,b.h],
      [s.borderLeftWidth,s.borderLeftColor,b.x,b.y,1,b.h],
    ] as const) if (parseFloat(size)) {
      g.fillStyle=color;
      g.fillRect(x,y,w,h);
    }
    if (el.matches("button,input,textarea,select,summary,a[href]") && seen.w>=12 && seen.h>=12) {
      const label=el.closest(".agent-commands")?.contains(el) && el.querySelector("b")?.textContent ||
        (el.dataset.thread || el.dataset.shortcut ? el.title : "") || el.getAttribute("aria-label") || el.innerText?.trim().split("\n")[0] || el.title || el.id;
      targets.push({element:el,box:{...seen,id:id(el),label:label.trim(),careful:carefulButton(el),off:el.matches(":disabled")}});
    }
    if (/auto|scroll/.test(s.overflowY) && el.scrollHeight>el.clientHeight)
      regions.push({element:el,box:seen});
    if (s.overflow!=="visible") {
      clip=seen;
      rect(g,clip);
      g.clip();
    }
    if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement) {
      font(s);
      rect(g,seen);
      g.clip();
      const select=el instanceof HTMLSelectElement;
      const value=select ? el.selectedOptions[0]?.text : el.value;
      if (!value) g.globalAlpha*=.7;
      if (el instanceof HTMLInputElement && el.type==="checkbox") g.fillText(el.checked?"☑":"☐",b.x,b.y+b.h/2);
      else {
        const words=value || (select?"":el.placeholder);
        const left=b.x+parseFloat(s.paddingLeft);
        if (el instanceof HTMLTextAreaElement) {
          const lineHeight=parseFloat(s.lineHeight)||24;
          let line="", y=b.y+parseFloat(s.paddingTop)+lineHeight/2-el.scrollTop;
          for (const word of words.split(/(\s+)/)) {
            if (word.includes("\n") || g.measureText(line+word).width>b.w-22) {
              g.fillText(line,left,y); y+=lineHeight; line="";
            }
            if (y>b.y+b.h) break;
            line+=word.replace(/\n/g,"");
          }
          g.fillText(line,left,y);
        } else g.fillText(words,left,b.y+b.h/2);
        if (select) g.fillText("⌄",b.x+b.w-20,b.y+b.h/2);
      }
    } else if (el instanceof SVGSVGElement) {
      const v=el.viewBox.baseVal;
      g.translate(b.x,b.y);
      g.scale(b.w/(v.width||24),b.h/(v.height||24));
      g.strokeStyle=s.color; g.lineWidth=1.8;
      for (const p of el.querySelectorAll("path")) g.stroke(new Path2D(p.getAttribute("d")||""));
      for (const c of el.querySelectorAll("circle")) {
        g.beginPath();g.arc(c.cx.baseVal.value,c.cy.baseVal.value,c.r.baseVal.value,0,Math.PI*2);g.stroke();
      }
    } else if (el instanceof HTMLImageElement) {
      if (el.naturalWidth && el.src.startsWith("blob:")) {
        const scale=Math.min(b.w/el.naturalWidth,b.h/el.naturalHeight);
        g.drawImage(el,b.x,b.y,el.naturalWidth*scale,el.naturalHeight*scale);
      }
    } else if (el instanceof HTMLCanvasElement) {
      // Only lines this page drew itself (agents/spatial.ts, `drawInk`).
      if (el.width && el.closest(".ink")) g.drawImage(el,b.x,b.y,b.w,b.h);
    } else {
      for (const child of el.childNodes) {
        // Chromium can measure children of collapsed details even though they are not painted.
        if (el instanceof HTMLDetailsElement && !el.open && child!==el.querySelector("summary")) continue;
        if (child instanceof Text) text(child,s,clip);
        else if (child instanceof HTMLElement || child instanceof SVGSVGElement) visit(child as HTMLElement,clip);
      }
    }
    if (/auto|scroll/.test(s.overflowY) && el.scrollHeight>el.clientHeight) {
      const thumb=Math.max(18,b.h*el.clientHeight/el.scrollHeight);
      g.fillStyle="rgba(161,209,219,.4)";
      g.fillRect(b.x+b.w-4,b.y+(b.h-thumb)*el.scrollTop/(el.scrollHeight-el.clientHeight),3,thumb);
    }
    g.restore();
  }
  g.save();
  rect(g,bounds); g.clip();
  visit(root,bounds);
  g.restore();
  return {targets,regions};
}
