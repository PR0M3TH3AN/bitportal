// Sealed, disposable chat and transport. Run under scripts/heavy.sh from the repository root.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
import { SEALED } from "./sealed.mjs";
const nswp = process.env.NSWP ?? `${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const {chromium} = await import(path.join(nswp,"node_modules/playwright-core/index.mjs"));
const bundle = await build({
  entryPoints:["src/agents/threads.ts"], bundle:true, write:false, globalName:"app", format:"iife",
  alias:{"@nswp/core":path.resolve("vendor/nswp/nswp-core.js"),"nswp-sdk/three":path.resolve("vendor/nswp/sdk/three.js"),
    "nswp-sdk/ui":path.resolve("vendor/nswp/sdk/ui.js"),"bitfeed":path.resolve("vendor/bitfeed/bitfeed.js")},
});
const browser = await chromium.launch({channel:"chrome",headless:true,args:SEALED()});
try {
  const page = await browser.newPage({viewport:{width:1104,height:608}});
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror",e=>{errors.push(e.message);console.error(e.message);});
  await page.route("**/*",route=>{
    const url = new URL(route.request().url());
    if (url.origin !== "https://example.test") return route.abort();
    if (url.pathname === "/") return route.fulfill({path:"src/agents/index.html",contentType:"text/html"});
    if (url.pathname === "/agents/main.js") return route.fulfill({body:"",contentType:"text/javascript"});
    if (["/agents.css","/bitportal.css"].includes(url.pathname)) return route.fulfill({body:fs.readFileSync("public"+url.pathname),contentType:"text/css"});
    return route.abort();
  });
  await page.goto("https://example.test/");
  await page.addScriptTag({content:bundle.outputFiles[0].text});
  await page.evaluate(()=>{
    const owner = "1".repeat(64);
    const host = {pubkey:"2".repeat(64),owner,name:"Desktop",addedAt:1};
    const s = {id:"a0000000-aaaa-bbbb-cccc-123456789abc",kind:"codex",title:"Source thread",folder:"/private/Forge",can:["send"],updated:Date.now()/1000,state:"waiting"};
    const other = {...s,id:"b0000000-aaaa-bbbb-cccc-123456789abc",title:"Working thread",kind:"claude"};
    const view = {host,state:{host:"Desktop",sessions:[s,other]},backlog:{runner:true,agents:[]}};
    window.events = [];
    let item;
    const agents = {
      onChange:()=>()=>{},computers:()=>[view],session:(_,id)=>view.state.sessions.find(t=>t.id===id),
      lines:()=>[{key:"first",text:"Private text stays in chat",at:200,who:"user"}],
      open:async()=>{}, close:()=>{}, earlier:()=>false,
      send:()=>{throw Error("unexpected send");},
      backlog:async c=>{
        events.push(c);
        if(c.op==="get") return {ok:true,answered:true,content:{ok:true,item:{...item,history:[{at:200,who:"tester",what:"Ran checks",target:item.source}]}}};
        if(c.op==="add") item={...c.item,id:"0123456789ab",status:"proposed"};
        if(c.op==="ready"||c.op==="done") item.status=c.op;
        return {ok:true,answered:true,content:{ok:true,items:item?[item]:[],enough:true,hold:"a".repeat(64)}};
      },
    };
    window.switchAccount=app.threads(agents,()=>{});
    switchAccount(owner,true);
  });
  const click = async name=>page.getByRole("button",{name,exact:true}).first().click();
  const row = page.locator(".backlog-item summary").first();
  const thread = page.locator("button[data-thread]:visible,button[data-shortcut]:visible").filter({hasText:"Source thread"}).first();
  if(!await thread.count()) await page.locator("#search").fill("Source thread");
  await thread.click();
  await click("Message actions");
  await page.getByRole("menuitem",{name:"Add to backlog",exact:true}).click();
  await page.locator('#backlog-add [name="title"]').fill("Check opening");
  await click("Add");
  await row.click();
  await click("Mark ready");
  await row.click();
  await click("Mark done");
  await row.click();
  await click("Reopen");
  await row.click();
  await click("Activity");
  await page.getByText(/Ran checks/).waitFor();
  await click("Open message");
  await page.locator(".backlog-highlight").waitFor();
  await click("Backlog");
  await row.click();
  await click("Assign to a thread");
  await page.getByLabel("Working thread",{exact:true}).selectOption("1");
  await click("Hold and prepare draft");
  await page.locator("#backlog").waitFor({state:"hidden"});
  assert.match(await page.locator("#draft").inputValue(),/handover a{64}/);
  const writes = await page.evaluate(()=>events.filter(e=>e.op!=="list" && e.op!=="get"));
  assert.deepEqual(writes.map(w=>w.op),["add","ready","done","ready","assign"]);
  assert.equal(writes[0].item.source.repo,"Forge");
  assert.equal(writes[0].item.source.provider,"codex");
  assert.equal(writes[4].to.target.provider,"claude");
  assert.doesNotMatch(JSON.stringify(writes),/Private text|private\/Forge/);
  await page.evaluate(()=>switchAccount(null,false));
  assert.equal(await page.locator("#draft").inputValue(),"");
  assert.deepEqual(errors,[]);
  console.log("Backlog chat controls, source message, status, handover, privacy and sign-out passed.");
} finally { await browser.close(); }
