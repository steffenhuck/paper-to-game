// Drives the built HTML through a whole session at phone width: a plausible strategy, help opened mid-play and
// returned from, the reckoning, a restart. Screenshots along the way; fails on console errors or horizontal scroll.
const { chromium } = require('playwright');
const path = require('path');
const FILE = process.argv[2] || 'enough-to-tip.html', PRE = process.argv[3] || '';   // node session-test.js enough-to-tip-new.html new-
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
  const shot = (n, full) => page.screenshot({ path: path.join(__dirname, 'screenshot-' + PRE + n + '.png'), fullPage: !!full });
  const noHScroll = async (where) => { const w = await page.evaluate(() => document.documentElement.scrollWidth); if (w > 380) errors.push('horizontal scroll at ' + where + ': ' + w); };
  await page.goto('file://' + path.join(__dirname, FILE + '#s=4242'));
  await page.waitForTimeout(400);
  await shot('start'); await noHScroll('start');
  await page.click('#begin'); await page.waitForTimeout(300);
  await shot('town1-choose'); await noHScroll('town1');
  { const r = await page.evaluate(() => { const g = document.getElementById('go').getBoundingClientRect(), p = document.getElementById('pic').getBoundingClientRect(); return { goBottom: g.bottom, picTop: p.top }; }); console.log('control and picture on one screen: button bottom ' + Math.round(r.goBottom) + 'px, picture top ' + Math.round(r.picTop) + 'px'); if (r.goBottom > 700 || r.picTop < 0) errors.push('control and picture not on one 380x700 screen'); }
  const plan = [8, 12, 12, 14, 25, 0, 10];
  const setPay = async n => { await page.$eval('#pay', (el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }, String(n)); };
  for (let i = 0; i < 7; i++) {
    const where = await page.textContent('#where'); const todo = await page.textContent('#todo');
    console.log('TOWN ' + (i + 1) + ': ' + where.trim() + ' / ' + todo.trim() + ' / ' + (await page.textContent('#mood')).trim() + ' / ' + (await page.textContent('#courts')).trim());
    await setPay(plan[i]); await page.waitForTimeout(450);
    if (i === 1) { await shot('town2-pay12'); }
    if (i === 0) { await shot('town1-choose-paid'); }
    if (i === 3) { await shot('town4-pay14'); }
    if (i === 2) { // open help mid-play and return
      await page.click('#play .q'); await page.waitForTimeout(200); await shot('help', true);
      await page.click('#help [data-close]'); await page.waitForTimeout(200);
      const ok = await page.isVisible('#play'); console.log('  help returned to play: ' + ok);
    }
    console.log('  button: ' + (await page.textContent('#go')).trim());
    await page.click('#go');
    await page.waitForTimeout(2400); await shot('town' + (i + 1) + '-day2');
    if (i === 4) { await page.waitForTimeout(6000); await shot('town5-unwinding'); }
    await page.waitForSelector('#next', { state: 'visible', timeout: 30000 });
    console.log('  ' + (await page.textContent('#todo')).trim());
    console.log('  ' + (await page.textContent('#said')).trim());
    await shot('town' + (i + 1) + '-result'); await noHScroll('town' + (i + 1) + ' result');
    await page.click('#next'); await page.waitForTimeout(300);
  }
  await page.waitForSelector('#end.on');
  await shot('end'); await shot('end-full', true); await noHScroll('end');
  console.log('VERDICT: ' + (await page.textContent('#verd')).trim() + ' — ' + (await page.textContent('#verd2')).trim() + ' — ' + (await page.textContent('#fate')).trim());
  await page.click('#end [data-ov="about"]'); await page.waitForTimeout(200); await shot('about', true);
  await page.click('#about [data-close]'); await page.waitForTimeout(200);
  await page.click('#again'); await page.waitForTimeout(300);
  console.log('restart: ' + (await page.isVisible('#play')) + ' ' + (await page.textContent('#where')).trim() + ' purse ' + (await page.textContent('#purse')).trim());
  // a second, optimal run on the restart, no screenshots
  const best = [5, 2, 14, 18, 0, 0, 8];
  for (let i = 0; i < 7; i++) { await setPay(best[i]); await page.click('#go'); await page.waitForSelector('#next', { state: 'visible', timeout: 30000 }); await page.click('#next'); await page.waitForTimeout(200); }
  await page.waitForSelector('#end.on');
  console.log('OPTIMAL RUN: ' + (await page.textContent('#verd')).trim() + ' — ' + (await page.textContent('#verd2')).trim() + ' — ' + (await page.textContent('#fate')).trim());
  await shot('end-best', true);
  console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no errors, no horizontal scroll');
  await browser.close();
  process.exit(errors.length ? 1 : 0);
})();
