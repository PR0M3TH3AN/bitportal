const NSWP=process.env.NSWP??`${process.env.HOME}/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-`;
const pw=await import(`${NSWP}/node_modules/playwright-core/index.mjs`);
export const S="https://portal.bitblocks.network";
export async function start(who){
  const phone=who==="phone";
  const b=await pw.chromium.launch({channel:"chrome",headless:true,args:[...["--use-angle=swiftshader","--enable-unsafe-swiftshader"],"--ignore-gpu-blocklist","--host-resolver-rules=MAP collect.relay.bitblocks.network ~NOTFOUND"]});
  const ctx=await b.newContext(phone?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1}:{viewport:{width:1280,height:800}});
  const p=await ctx.newPage(); const t0=Date.now(); let n=0;
  p.on("pageerror",e=>console.log("PAGEERR",String(e).slice(0,200)));
  const shot=async(name)=>{ const f=`w-${who}-${String(++n).padStart(2,"0")}-${name}.png`; await p.screenshot({path:f,timeout:60000}).catch(()=>console.log("no shot",name)); console.log(((Date.now()-t0)/1000).toFixed(1)+"s",f,p.url().slice(0,110)); };
  const press=async(x,y)=>phone?p.touchscreen.tap(x,y):p.mouse.click(x,y);
  const words=async()=>{ for(const f of p.frames()){ const t=await Promise.race([f.evaluate(()=>document.body?.innerText?.replace(/\s+/g," ").slice(0,700)),new Promise(r=>setTimeout(()=>r("?"),4000))]).catch(()=>""); if(t) console.log("   ["+f.url().slice(0,70)+"]",t);} };
  return {b,ctx,p,shot,press,words,wait:ms=>p.waitForTimeout(ms)};
}
