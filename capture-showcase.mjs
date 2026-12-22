import { chromium } from 'playwright';
import { mkdir } from 'node:fs/promises';

const browser = await chromium.launch();
try {
  const page = await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1,reducedMotion:'no-preference'});
  await page.goto('http://127.0.0.1:4191/deepseek-clone/',{waitUntil:'networkidle'});
  await page.evaluate(() => document.fonts.ready);
  const out='showcase-frames';
  await mkdir(out,{recursive:true});
  await page.mouse.move(160,160);
  for(let i=0;i<84;i++) {
    const t=i/12;
    const x=720+510*Math.sin((t/7)*Math.PI*2-Math.PI/2);
    const y=410+190*Math.sin((t/7)*Math.PI*4);
    await page.mouse.move(x,y);
    await new Promise(resolve=>setTimeout(resolve,1000/12));
    await page.screenshot({path:`${out}/frame-${String(i).padStart(3,'0')}.png`});
  }
  console.log(`Captured 84 local clone frames at 12 fps into ${out}/.`);
} finally { await browser.close(); }
