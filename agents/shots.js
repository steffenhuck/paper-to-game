// Screenshots of every screen at phone width, plus a scripted season. Run: node shots.js [seed]
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const seed = process.argv[2] || '4821';
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const url = 'file://' + path.resolve('sausage-diplomacy.html') + '?season=' + seed;
  await page.goto(url);
  await page.waitForTimeout(400);
  const shot = async (name, full) => { await page.screenshot({ path: 'screenshot-' + name + '.png', fullPage: !!full }); };
  const noHScroll = async () => { const w = await page.evaluate(() => document.documentElement.scrollWidth); if (w > 380) errors.push('horizontal scroll: ' + w); };
  await shot('start'); await noHScroll();
  await page.click('#btnHow'); await page.waitForTimeout(200); await shot('help', true); await page.click('#btnBackHow');
  await page.click('#btnAbout'); await page.waitForTimeout(200); await shot('about', true); await page.click('#btnBackAbout');
  await page.click('#btnStart'); await page.waitForTimeout(300);
  await shot('week1-set'); await shot('week1-set-full', true); await noHScroll();
  const plan = [[5, 4, 'hill', 'hill'], [2, 3, 'hill', 'hill'], [3, 3, 'river', 'hill'], [1, 2, 'hill', 'river'], [2, 2, 'hill', 'hill']];
  for (let w = 0; w < 5; w++) {
    const [d, l, pb, pp] = plan[w];
    await page.click(pb === 'hill' ? '#raidHill' : '#raidRiver'); await page.click(pp === 'hill' ? '#keepHill' : '#keepRiver');
    for (let i = 0; i < d; i++) await page.click('#raidPlus');
    for (let i = 0; i < l; i++) await page.click('#keepPlus');
    if (w === 0) { await shot('week1-set-promised'); }
    await shot('week' + (w + 1) + '-set-full', true);
    await page.click('#btnWhistle'); await page.waitForTimeout(200);
    if (w === 0) await shot('week1-result-0');
    await page.waitForTimeout(1900);
    await shot('week' + (w + 1) + '-result'); await shot('week' + (w + 1) + '-result-full', true); await noHScroll();
    if (w === 1) { await page.click('#helpBtn'); await page.waitForTimeout(200); await page.click('#btnBackHow'); await page.waitForTimeout(100); await shot('week2-after-help'); }
    console.log('week', w + 1, 'done');
    await page.click('#btnNext'); await page.waitForTimeout(300);
  }
  await shot('end'); await shot('end-full', true); await noHScroll();
  const text = await page.evaluate(() => document.getElementById('end').innerText);
  console.log(text);
  // a retry: a new season starts at week 1 with an empty larder
  await page.click('#btnAgain'); await page.waitForTimeout(200);
  const seed2 = await page.evaluate(() => document.getElementById('seedLine').innerText);
  await page.click('#btnStart'); await page.waitForTimeout(200);
  const wl = await page.evaluate(() => document.getElementById('weekline').innerText + ' | ' + document.getElementById('larderN').innerText);
  console.log('RETRY: ' + seed2 + ' -> ' + wl);
  if (!/Week 1 of 5/.test(wl) || !/Larder 0/.test(wl)) errors.push('retry did not restart cleanly');
  console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no errors, no horizontal scroll');
  await browser.close();
})();
