// npm run trial -- trials/agents-chooser-privacy.mjs
// Offline renderer, mock native port. Chromium's Android bridge is tested separately.
import assert from "node:assert/strict";
import { buildSync } from "esbuild";
import { fileURLToPath } from "node:url";
import { SEALED } from "./sealed.mjs";

const nswp = process.env.NSWP ?? process.env.HOME + "/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-";
const { chromium } = await import(nswp + "/node_modules/playwright-core/index.mjs");
const code = buildSync({ stdin: { contents: `
  export { threadChoices } from "./thread-choices.ts";
  export { offer, pageActions } from "./page-actions.ts";
`, resolveDir:fileURLToPath(new URL("../src/agents",import.meta.url)) },
  bundle:true, write:false, format:"iife", globalName:"menu" }).outputFiles[0].text;
const browser = await chromium.launch({channel:"chrome",args:SEALED()});
try {
  const page = await browser.newPage({offline:true});
  await page.setContent(`<main><button id="toggle">Show list</button><aside id="groups">
    <details><summary>Project</summary><button data-thread="closed"><span>Hidden</span></button></details>
    <div style="height:24px;overflow:auto"><button data-thread="partial" style="display:block;padding:0;border:none">
      <span style="display:block;height:32px">Partially clipped</span></button></div>
    <button data-thread="hidden" style="visibility:hidden">Hidden</button>
    <button data-thread="inert" inert>Inert</button>
    <button data-thread="dim" style="opacity:0">Dim</button>
    <button data-thread="history">Older</button>
    <button data-thread="key" title="sensitive title"><span>Private</span><small>Private preview</small></button>
    <button data-shortcut="key">Duplicate shortcut</button>
    <button data-thread="off" style="position:absolute;top:1700px">Offscreen</button>
  </aside></main>`);
  await page.addScriptTag({content:code});
  const result = await page.evaluate(async () => {
    const groups=document.querySelector("#groups"), panel=groups.parentElement;
    const item=groups.querySelector('[data-thread="key"]');
    const session={kind:"codex",state:"idle"};
    const choices=()=>menu.threadChoices(groups,false,document.querySelector("#toggle"),
      ()=>!panel.hidden, key=>key==="history" ? null : session);
    let clicked=0;
    groups.onclick=()=>clicked++;
    const offered=choices().map(c=>[c.title,c.detail]);
    const checks=[];
    async function exercise(name,change,restore) {
      const messages=[];
      const port={postMessage:v=>messages.push(v),close:()=>messages.push(null)};
      const cancel=menu.offer(port,choices(),()=>true,groups);
      const pick=port.onmessage;
      change(cancel);
      restore();
      pick?.({data:"0"});
      await new Promise(done=>setTimeout(done,0));
      checks.push([name,messages,clicked]);
    }
    await exercise("hide then show",()=>panel.hidden=true,()=>panel.hidden=false);
    await exercise("unlink then relink",()=>item.remove(),()=>groups.prepend(item));
    await exercise("changed key",()=>item.dataset.thread="new",()=>item.dataset.thread="key");
    await exercise("revoke",cancel=>cancel(),()=>{});
    const messages=[];
    const port={postMessage:v=>messages.push(v),close:()=>messages.push(null)};
    menu.offer(port,choices(),()=>true,groups);
    panel.hidden=true;
    await new Promise(done=>setTimeout(done,10));
    checks.push(["panel hidden",messages,clicked]);
    panel.hidden=false;
    menu.pageActions(choices,groups);
    const native=new MessageChannel();
    let disclosed=false;
    native.port1.onmessage=()=>disclosed=true;
    window.dispatchEvent(new MessageEvent("message",{data:"page-actions/1",ports:[native.port2],origin:"https://menu.bitbrowser.invalid"}));
    await new Promise(done=>setTimeout(done,10));
    native.port1.close();
    native.port2.close();
    return {offered,checks,disclosed};
  });
  console.log(result);
  assert.deepEqual(result.offered,[["Codex thread 1","Idle"]]);
  for (const [name,messages,clicks] of result.checks) {
    assert.deepEqual(messages,["Codex thread 1\tIdle","",null],name);
    assert.equal(clicks,0,name);
  }
  assert.equal(result.disclosed,false);
  console.log("Agents chooser privacy checks passed");
} finally { await browser.close(); }
