import { existsSync } from "node:fs"; import { dirname, join } from "node:path"; import { fileURLToPath } from "node:url";
import { servedFrom, ICE_FROM, iceStandIn, SIGN_IN_ORIGIN } from "../served.mjs"; import { SEALED } from "../sealed.mjs";
// This checkout's build, sealed: nothing leaves the machine. Made up: the relays (only the starter set) and BitLogin (blank: a guest).
const DIST=join(dirname(fileURLToPath(import.meta.url)),"..","..","dist");
if(!existsSync(join(DIST,"walk","index.html"))) throw new Error("Build first: npm run build");
const portal=servedFrom(DIST);
const NSWP=process.env.NSWP??`${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw=await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
export const S="https://portal.bitblocks.network";
export async function start(who){
  const phone=who==="phone";
  const b=await pw.chromium.launch({channel:"chrome",headless:true,args:[...SEALED(),"--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});
  const ctx=await b.newContext(phone?{ignoreHTTPSErrors:true,viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1}:{ignoreHTTPSErrors:true,viewport:{width:1280,height:800}});
  await ctx.routeWebSocket(/^wss?:\/\//,ws=>ws.onMessage(raw=>{let m;try{m=JSON.parse(String(raw))}catch{return} if(m[0]==="REQ") ws.send(JSON.stringify(["EOSE",m[1]]));}));
  await ctx.route("**/*",route=>{ const u=new URL(route.request().url());
    if(u.protocol==="data:"||u.protocol==="blob:") return route.continue();
    if(u.origin===SIGN_IN_ORIGIN||u.origin==="https://login.bitportal.network") return route.fulfill({status:200,contentType:"text/html",body:"<!doctype html><title>stand-in</title>"});
    if(u.origin===ICE_FROM) return iceStandIn(route);
    return u.origin===S?portal(route,u.pathname):route.abort(); });
  const p=await ctx.newPage(); const t0=Date.now(); let n=0;
  p.on("pageerror",e=>console.log("PAGEERR",String(e).slice(0,200)));
  const shot=async(name)=>{ const f=`w-${who}-${String(++n).padStart(2,"0")}-${name}.png`; await p.screenshot({path:f,timeout:60000}).catch(()=>console.log("no shot",name)); console.log(((Date.now()-t0)/1000).toFixed(1)+"s",f,p.url().slice(0,110)); };
  const press=async(x,y)=>phone?p.touchscreen.tap(x,y):p.mouse.click(x,y);
  const words=async()=>{ for(const f of p.frames()){ const t=await Promise.race([f.evaluate(()=>document.body?.innerText?.replace(/\s+/g," ").slice(0,700)),new Promise(r=>setTimeout(()=>r("?"),4000))]).catch(()=>""); if(t) console.log("   ["+f.url().slice(0,70)+"]",t);} };
  return {b,ctx,p,shot,press,words,wait:ms=>p.waitForTimeout(ms)};
}
