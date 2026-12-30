// Part of the sealed agents.mjs --headset-only trial. The real room, console,
// keyboard and two emulated controllers. Start with a blank message open.
import assert from "node:assert/strict";

export async function wristKeys({ev, page, key, keyboard, placeHands, pointAndPress, pressOnMenu, whereIs, until, shootMenu, turns, before}) {
  const errors=[];
  const listen=m=>{ if (m.type()==="error") errors.push(m.text()); };
  page.on("console",listen);
  await ev(()=>{
    const h=window.__bitportalTest;
    let scene=h.console.group;
    while (scene.parent) scene=scene.parent;
    h.floated=false;
    const watch=()=>{
      scene.traverseVisible(o=>{ if(o.name==="keyboard-sheet") h.floated=true; });
      h.watch=requestAnimationFrame(watch);
    };
    watch();
  });
  const onArm=()=>ev(()=>{
    const h=window.__bitportalTest, m=h.console.describe();
    return m.open && m.mount==="wrist" && m.arm==="left" && m.section==="agents" &&
      !h.console.lowered && h.panels.keyboard.inMenu && !h.floated;
  });
  let words="";
  const type=async letters=>{
    for(const c of letters){
      await key(c==="\n"?"enter":c===" "?"space":c);
      words+=c;
      assert.equal((await keyboard()).value.toLowerCase(),words,"each press adds exactly one letter");
      assert.ok(await onArm(),"keys stay on the left arm");
    }
  };
  assert.ok(await onArm());
  await type("move");
  await shootMenu("keys-one-line");
  await ev(()=>{
    const {left}=window.__bitportalTest.device.controllers;
    left.position.y-=0.65;
    left.quaternion.z=0; left.quaternion.w=1;
  });
  assert.ok(await until(()=>ev(()=>window.__bitportalTest.console.lowered),4000),"arm down");
  await placeHands(null);
  assert.ok(await until(onArm,4000),"arm up resumes the same word");
  await type(" the bench\nto the gate\nplease");
  await shootMenu("keys-three-lines");

  // The panel's Menu button. The kit's lookup by that name finds the arch first.
  const back=await ev(()=>{
    const sheet=window.__bitportalTest.console.group.getObjectByName("nswp-menu-sheet").getObjectByName("sheet");
    return sheet.localToWorld(sheet.position.clone().set(57/1120-.5,.5-24/738,0)).toArray();
  });
  await pointAndPress(back);
  assert.ok(await until(()=>ev(()=>window.__bitportalTest.console.section==="travel"),4000),"left the tab");
  const tab=await ev(()=>window.__bitportalTest.console.describe().sections.find(t=>/^BitAgents(?: ·|$)/.test(t)));
  assert.ok(tab);
  for(let i=0;i<10 && !await whereIs(tab);i++) await pressOnMenu("tabs-right");
  assert.ok(await pressOnMenu(tab) && await pressOnMenu("Message"));
  assert.equal((await keyboard()).value.toLowerCase(),words,"unfinished words survive the tab change");
  assert.ok(await onArm());
  await key("done");
  assert.ok(!(await keyboard()).open && await pressOnMenu("Message"));
  assert.equal((await keyboard()).value.toLowerCase(),words,"Done leaves the long draft in the field");
  assert.equal(turns(),before,"nothing sent");
  await key("clear");
  assert.equal((await keyboard()).value,"");
  assert.equal(await ev(()=>{ const h=window.__bitportalTest; cancelAnimationFrame(h.watch); return h.floated; }),false);
  page.off("console",listen);
  assert.deepEqual(errors,[]);
}
