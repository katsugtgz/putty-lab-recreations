import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const browser = await chromium.launch();
const base = process.argv[2] ?? 'http://127.0.0.1:4174/';
try {
  const page = await browser.newPage({ viewport: { width:1440, height:900 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base, { waitUntil:'domcontentloaded' });
  await page.locator('.glyph').first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  const box = await page.locator('.title-line').first().boundingBox();
  await page.mouse.move(box.x + 140, box.y + box.height / 2);
  await page.locator('.glyph.editing').waitFor();
  await page.waitForFunction(() => {
    const paint = document.querySelector('.glyph.editing .glyph-paint');
    return paint && new DOMMatrix(getComputedStyle(paint).transform).f < -20;
  });
  const transforms = () => page.locator('.cursor-person').evaluateAll(nodes => nodes.map(node => node.style.transform));
  const before = await transforms();
  await page.mouse.move(1260,175);
  await page.waitForFunction(old => [...document.querySelectorAll('.cursor-person')].every((node,i) => node.style.transform !== old[i]), before);
  assert.equal(new Set(await transforms()).size,3,'collaborators follow separate trajectories');
  const layerOrder = await page.evaluate(() => {
    const collaborators = getComputedStyle(document.querySelector('.collaborators'));
    const content = getComputedStyle(document.querySelector('.hero-content'));
    return { collaborators: Number(collaborators.zIndex), content: Number(content.zIndex) };
  });
  assert.ok(layerOrder.collaborators > layerOrder.content, 'collaborator cursors paint above the headline');
  await page.locator('.highlight').hover();
  await page.waitForFunction(() => {
    const span = document.querySelector('.highlight.waving span');
    return span && Math.abs(new DOMMatrix(getComputedStyle(span).transform).f) > 8;
  });
  await page.locator('.hero-cta').hover();
  await page.waitForFunction(() => document.querySelector('.cta-blob').getBoundingClientRect().width > document.querySelector('.hero-cta').getBoundingClientRect().width + 12);
  await page.locator('.scroll-cue').click();
  await page.waitForFunction(() => Math.abs(document.querySelector('.about').getBoundingClientRect().top) <= 2);
  await page.locator('.element-demo').press('Tab');
  assert.equal(await page.locator('.history-demo').evaluate(node => node.matches(':focus-visible')),true);
  await page.locator('.element-demo').hover();
  await page.waitForFunction(() => getComputedStyle(document.querySelector('.selection')).borderTopColor === 'rgb(244, 114, 182)');
  await page.locator('.collaboration').hover();
  await page.waitForFunction(() => Math.abs(document.querySelector('.comment-s').offsetTop / document.querySelector('.collaboration').offsetHeight - .48) < .02);
  const history = page.locator('.history-demo');
  await history.evaluate(node => node.blur());
  await history.hover();
  const active = await history.locator('.active').textContent();
  await history.focus();
  assert.notEqual(await history.locator('.active').textContent(),active);
  assert.deepEqual(errors,[]);

  const mobile = await browser.newPage({ viewport:{width:390,height:844}, reducedMotion:'reduce' });
  await mobile.goto(base, {waitUntil:'domcontentloaded'});
  assert.equal(await mobile.locator('.collaborators').isVisible(),false);
  assert.equal(await mobile.locator('.hero-cta').evaluate(node => getComputedStyle(node).animationName),'none');
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth),true);
  assert.equal(await mobile.locator('.collaborators').isVisible(),false,'mobile hides pointer trails');
  await mobile.locator('.scroll-cue').press('Enter');
  await mobile.waitForFunction(() => Math.abs(document.querySelector('.about').getBoundingClientRect().top) <= 2);
  console.log('PASS: pointer deformation and independent trails, CTA hover, scroll cue, all three feature demos, keyboard focus, mobile width, reduced motion');
} finally {
  await browser.close();
}
