import {start,S} from "./lib.mjs"; const who=process.argv[2]; const w=await start(who); const {p,shot,press,words,wait}=w; const ph=who==="phone";
const hit=async(l)=>ph?l.tap():l.click();
await p.goto(S+"/"); await wait(1500); await hit(p.getByText("Sign in",{exact:true}).first()); await wait(5000); await shot("signin"); await words();
await p.goto(S+"/doors/"); await wait(5000); await shot("library"); await words();
await p.goto(S+"/walk/"); await wait(14000); await shot("room"); await words();
await p.goto(S+"/"); await wait(2500); await shot("tomorrow"); 
await w.b.close();
