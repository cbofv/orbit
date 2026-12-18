import assert from "node:assert/strict";
export async function coachTour(page) {
  page.setDefaultTimeout(20000);
  const click = sel => page.locator(sel).first().click();
  const go = hash => page.evaluate(hash=>location.hash=hash,hash);
  await page.clock.setFixedTime(new Date("2027-01-11T12:00:00"));
  await go("#settings");
  // A red topic and a missed card should beat an unrated topic.
  await page.evaluate(async()=>{
    await orbitNotes.all();
    const card = buildCards().find(c=>c.defId==="bio");
    syl.miss[card.id]={n:4,d:todayISO(),ok:0};
    syl.ratings[card.subKeys[0]]="red";
  });
  await click('[data-pref="revisionMode"][data-val="on"]');
  for (const minutes of [20,30,45,60,10]) {
    await click('[data-pref="revisionMinutes"][data-val="'+minutes+'"]');
    await go("#home");
    if(minutes!==20) await click("#coach [data-change]");
    assert.equal(await page.locator("#coach [data-time]").count(),0);
    if(minutes===20) {
      await page.fill("#coach input[type=search]", "Biology");
      assert.equal(await page.locator("#coach [data-subject=bio]").isVisible(),true);
    }
    await click("#coach [data-subject=bio]");
    await click("#coach [data-topic]");
    assert.equal(await page.locator("#coach [data-begin]").isDisabled(),true);
    await click("#coach [data-mode="+(minutes===45?"exam":minutes===30?"recall":"mixed")+"]");
    await click("#coach [data-length='"+minutes+"']");
    if(minutes!==20) page.once("dialog",d=>d.accept());
    await click("#coach [data-begin]");
    await page.waitForSelector("#coach [data-time]");
    const lengths = await page.locator("#coach [data-minutes]").evaluateAll(els=>els.map(el=>+el.dataset.minutes));
    assert.equal(lengths.reduce((a,b)=>a+b,0),minutes);
    assert.equal(await page.locator("#coach li[data-minutes]").filter({hasText:"Take a break"}).count(),minutes===60?2:Number(minutes>=30));
    if(minutes!==10) await go("#settings");
  }
  assert.match(await page.innerText("#coach"),/Biology/);
  await click("#coach [data-collapse]");
  assert.equal(await page.isVisible("#coach header"),false);
  await click("#coach [data-collapse]");
  await click("#coach [data-immerse]");
  await page.waitForSelector("body.coach-focus");
  await click("#coach [data-immerse]");
  await page.waitForSelector("body.coach-focus",{state:"detached"});
  await click("#coach [data-time]");
  await click("#coach [data-extra]");
  assert.equal(await page.innerText("#coach output"),"3:00");
  await click("#coach [data-time]");
  await click("#coach [data-change]");
  await click("#coach [data-resume]");
  assert.equal(await page.innerText("#coach output"),"3:00");
  for(let i=0;i<3;i++){
    if(await page.locator("#coach textarea").count()){
      await page.fill("#coach textarea","My attempt");
      await click("#coach [data-reveal]");
      await click("#coach [data-score]");
    } else await click("#coach [data-choice]");
    await click("#coach [data-done]");
    if(i===0){
      await page.reload();
      await page.waitForSelector("#coach article");
      assert.match(await page.innerText("#coach"),/1 of 3 complete/);
    }
  }
  assert.match(await page.innerText("#coach"),/Done for today/);
  assert.match(await page.innerText("#coach"),/average across 3 tasks/);
  const review = await page.evaluate(()=>{
    const data = JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith("orbit-coach-"))));
    return data.reviews[data.plan.picks[0].key];
  });
  assert.equal(review.interval,1);
  await page.clock.setFixedTime(new Date(review.due+"T12:00:00"));
  await page.reload();
  await page.waitForSelector("#coach [data-subject]");
  assert.match(await page.innerText("#coach"),/Scheduled review/);
  await go("#settings");
  await click('[data-pref="revisionMode"][data-val="off"]');
  await go("#home");
  await page.waitForSelector(".gl-pager");
  assert.equal(await page.isVisible("#coach"),false);
}
