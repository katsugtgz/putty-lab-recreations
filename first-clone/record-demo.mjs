import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';

// Sampled frames, not a real-time performance recording. Replay the same path on both pages.
const browser = await chromium.launch();
try {
  await mkdir('evidence/replay', {recursive:true});
  const pages = await Promise.all(['https://labs.google/playwithputty','http://127.0.0.1:4173/'].map(async url => {
    const page = await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'no-preference'});
    await page.goto(url,{waitUntil:'domcontentloaded'});
    await page.locator('h1').waitFor();
    await page.evaluate(async () => {await document.fonts.ready; window.scrollTo({top:0,behavior:'instant'});});
    const cookie = page.getByRole('button',{name:'OK, got it'});
    if (await cookie.count()) await cookie.click();
    await page.waitForFunction(() => {
      const p=document.querySelector('h1').parentElement.querySelector('p');
      return p && getComputedStyle(p).opacity === '1';
    });
    return page;
  }));
  const measurements=[];
  const path=[[200,220],[350,240],[500,290],[680,400],[850,340],[1030,250],[1250,175],[1250,175],[1250,175],[1250,175],[1000,410],[700,390],[460,260],[250,240]];
  for (const [frame,[x,y]] of path.entries()) {
    await Promise.all(pages.map(page=>page.mouse.move(x,y)));
    await new Promise(resolve=>setTimeout(resolve,200));
    await Promise.all(pages.map(async (page,index)=>{
      const label=index?'clone':'reference';
      await page.screenshot({path:`evidence/replay/${label}-${String(frame).padStart(2,'0')}.png`});
      measurements.push({label,frame,pointer:[x,y],cursors:await page.locator('svg.lucide-mouse-pointer-2,.cursor-person svg').evaluateAll(nodes=>nodes.slice(0,3).map(node=>{const b=node.getBoundingClientRect();return [b.x,b.y];}))});
    }));
  }
  for (const [frame,y] of [0,250,560,900,1300,1800,2250,2500].entries()) {
    await Promise.all(pages.map(page=>page.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y)));
    await new Promise(resolve=>setTimeout(resolve,350));
    await Promise.all(pages.map((page,index)=>page.screenshot({path:`evidence/replay/${index?'clone':'reference'}-scroll-${String(frame).padStart(2,'0')}.png`})));
  }
  const hoverTargets = [
    ['a.try-it-now-btn','.hero-cta'],
    ['h1 + p .inline-flex','.highlight'],
    ...['Real-time collaboration','Talk to any element','Shared history and ledger'].map(name => [
      `h3:text-is("${name}") >> xpath=../div[1]`,
      `h3:text-is("${name}") >> xpath=../div[1]`,
    ]),
  ];
  await Promise.all(pages.map(page=>page.evaluate(()=>scrollTo({top:0,behavior:'instant'}))));
  for (const [frame,targets] of hoverTargets.entries()) {
    if (frame === 2) await Promise.all(pages.map(page=>page.evaluate(()=>scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}))));
    await Promise.all(pages.map((page,index)=>page.locator(targets[index]).hover({timeout:4000})));
    await new Promise(resolve=>setTimeout(resolve,550));
    await Promise.all(pages.map((page,index)=>page.screenshot({path:`evidence/replay/${index?'clone':'reference'}-hover-${String(frame).padStart(2,'0')}.png`})));
  }
  await writeFile('evidence/replay/pointer-measurements.json',JSON.stringify(measurements,null,2));
  console.log('Recorded paired pointer, scroll, and hover frames in evidence/replay/.');
} finally {await browser.close();}
