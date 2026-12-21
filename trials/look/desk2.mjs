import {start,S} from "./lib.mjs"; const w=await start("desk2"); const {p,shot,press,words,wait}=w;
await p.goto(S+"/"); await wait(1500);
await p.getByText("Enter Cyberspace",{exact:true}).first().click();
await wait(4000); await shot("entering"); await wait(6000); await shot("arrived");
await press(1230,420); await wait(2500); await shot("click-1"); await press(640,400); await wait(3500); await shot("click-2"); 
await p.keyboard.down("w"); await wait(2500); await p.keyboard.up("w"); await shot("walked-w");
await p.keyboard.press("m"); await wait(1500); await shot("menu"); await words();
await w.b.close();
