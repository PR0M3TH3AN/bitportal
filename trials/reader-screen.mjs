// One isolated desktop run per surface. The owner signs the retry and the actual
// Start through the page. No injected helper state or synthetic DOM presses.
import assert from "node:assert/strict";
import path from "node:path";

export async function cardPictures(pair,ui) {
  const {A,B,question,answer}=pair;
  const position=c=>c.name+" · "+c.project;
  await ui.press("Garden gate");
  await ui.waitFor("Desktop didn't answer.");
  await ui.shot("expired");
  await ui.press("Ask again");
  await ui.waitFor("Read the question first.");
  await ui.waitFor(question);
  await ui.waitFor("Claude helper · Read only");
  await ui.waitFor(position(B));
  await ui.waitFor("Start helper");
  await ui.shot("suggested");
  await ui.press("Change computer");
  await ui.waitFor(position(A));
  await ui.press("Change computer");
  await ui.waitFor(position(B));
  assert.equal(A.readers().length+B.readers().length,0,"selection must not launch anything");
  B.mode("hold");
  await ui.press("Start helper");
  await ui.waitFor("Reading…");
  await ui.waitFor(position(B));
  await ui.shot("reading");
  B.release();
  await ui.waitFor(answer);
  await ui.waitFor("Your next message sends this answer along.");
  await ui.shot("answered");
  assert.equal(A.readers().length,0);
  assert.equal(B.readers().length,1);
  const [child]=B.readers();
  assert.equal(child.kind,"claude");
  assert.equal(child.cwd,B.project);
  assert.ok(child.prompt.endsWith(question));
}

// Observe only text the headset painter actually draws. Non-interactive lines
// aren't hit targets. Reset on each new frame of the Agents panel.
export function observePanel() {
  const proto=CanvasRenderingContext2D.prototype;
  const fill=proto.fillRect, text=proto.fillText;
  const panel=g=>g.canvas.width===1120 && g.canvas.height===738;
  proto.fillRect=function(x,y,w,h) {
    if (panel(this) && x===0 && y===0 && w===1120 && h===738) window.__readerInk=[];
    return fill.apply(this,arguments);
  };
  proto.fillText=function(words,x,y) {
    if (panel(this) && x>=0 && x<1120 && y>48 && y<738) window.__readerInk?.push(String(words));
    return text.apply(this,arguments);
  };
}

export async function readerPage({contextWith,seed,url,at,pair}) {
  const phone=at==="phone", width=phone?375:1280;
  const ctx=await contextWith(seed,{width,height:phone?812:850},undefined,phone);
  const page=await ctx.newPage(), errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.setDefaultTimeout(25000);
  const card=page.getByRole("region",{name:"Read-only helper"});
  const row=page.getByRole("button",{name:/Garden gate/}).filter({hasText:"Garden gate"}).first();
  const visible=async locator=>{
    await locator.waitFor({state:"visible"});
    await locator.scrollIntoViewIfNeeded();
    const end=Date.now()+10000;
    while (Date.now()<end) {
      if (await locator.evaluate(el=>{
        const b=el.getBoundingClientRect();
        return b.width>0 && b.height>0 && el.contains(document.elementFromPoint(b.x+b.width/2,b.y+b.height/2));
      },undefined,{timeout:1000}).catch(()=>false)) return;
      await page.waitForTimeout(100);
    }
    throw Error("Covered or outside the viewport: "+locator);
  };
  const press=async label=>{
    const button=label==="Garden gate"?row:card.getByRole("button",{name:label,exact:true});
    await visible(button);
    if (phone) await button.tap();
    else await button.click();
  };
  try {
    await page.goto(url,{timeout:60000});
    if (at==="disabled") {
      await press("Garden gate");
      await page.getByLabel("Message history").getByText(/I can ask for a second reading/).first().waitFor();
      assert.equal(await card.count(),0);
      assert.equal(await page.getByRole("button",{name:"Start helper"}).count(),0);
    } else await cardPictures(pair,{
      press,
      waitFor:words=>visible(card.getByText(words,{exact:false}).first()),
      async shot(state) {
        await page.waitForTimeout(300);
        await page.screenshot({path:path.join(process.env.SHOTS,"reader-"+width+"-"+state+".png")});
      }
    });
    assert.deepEqual(errors,[]);
  } finally { await ctx.close(); }
}
