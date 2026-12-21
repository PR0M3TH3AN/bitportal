import {readFileSync} from "node:fs"; import {start,S} from "./lib.mjs";
const IWER=readFileSync(`${process.env.NSWP??process.env.HOME+"/Documents/GitHub/Nostr-Spatial-Web-Protocol--NSWP-"}/node_modules/iwer/build/iwer.min.js`,"utf8");
for(const path of ["/walk/cyberspace/","/walk/"]){
 const w=await start("vr"+(path==="/walk/"?"room":"cs")); const {p,shot,words,wait}=w; await p.setViewportSize({width:900,height:900});
 await p.addInitScript(`if(location.pathname.startsWith("/walk/")){${IWER};
 window.__xr=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:false});window.__xr.installRuntime({forceInstall:true});
 document.addEventListener("DOMContentLoaded",()=>navigator.xr.dispatchEvent(new Event("sessiongranted")));}`);
 const t=Date.now(); await p.goto(S+path); const room=()=>p.frames().find(f=>{try{return new URL(f.url()).pathname.startsWith("/walk/")}catch{return false}})??p.mainFrame();
 for(let k=0;k<200;k++){ if(await room().evaluate(()=>window.__bitportalTest?.state?.xr==="presenting").catch(()=>false)) break; await wait(200);} console.log(path,"presenting after",Date.now()-t);
 await shot("first"); await wait(6000); await shot("arrived");
 const look=async(name,deg,pitch=0)=>{ await room().evaluate(([d,q])=>{const y=d*Math.PI/180/2,x=q*Math.PI/180/2; const o=window.__xr.quaternion; o.set(Math.sin(x)*Math.cos(y),Math.cos(x)*Math.sin(y),-Math.sin(x)*Math.sin(y),Math.cos(x)*Math.cos(y));},[deg,pitch]); await wait(1800); await shot(name); };
 await look("left",60); await look("right",-60); await look("behind",180); await look("down",0,-35); await look("ahead",0,0);
 // the wrist: left hand raised, palm up, looked at
 await room().evaluate(()=>{const c=window.__xr.controllers.left; c.position.set(-0.12,1.35,-0.38); c.quaternion.set(0,0,-0.7,0.7);}); await wait(2000); await shot("wrist");
 await w.b.close();
}
