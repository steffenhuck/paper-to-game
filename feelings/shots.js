// Screenshots of every screen at phone width, plus a scripted session. Run: node shots.js
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/ERR_TUNNEL|count\.js|goatcounter/.test(m.text())) errors.push('console: ' + m.text()); });
  await page.goto('file://' + path.resolve('loewensteins-sample-case.html'));
  await page.waitForTimeout(400);
  const shot = async (name, full) => { await page.screenshot({ path: 'screenshot-' + name + '.png', fullPage: !!full }); };
  const noHScroll = async () => { const w = await page.evaluate(() => document.documentElement.scrollWidth); if (w > 380) errors.push('horizontal scroll: ' + w); };
  const text = async (id) => (await page.evaluate(id => document.getElementById(id).innerText, id));
  await shot('start'); await noHScroll();
  await page.click('#btnHow'); await page.waitForTimeout(150); await shot('help', true); await page.click('#btnBackHow');
  await page.click('#btnAbout'); await page.waitForTimeout(150); await shot('about', true); await page.click('#btnBackAbout');
  await page.click('#btnStart'); await page.waitForTimeout(300);
  await shot('town1-knock'); await noHScroll();
  // a plausible stranger: ledger at 3 in town 1, picture at 6 in town 2, then learns
  const plan = [['ledger', 3], ['picture', 6], ['ledger', 12], ['picture', 7], ['picture', 5], ['picture', 4]];
  for (let i = 0; i < plan.length; i++) {
    const [pitch, price] = plan[i];
    await page.click(pitch === 'ledger' ? '#pitchLedger' : '#pitchPicture');
    const d = price - 10; for (let k = 0; k < Math.abs(d); k++) await page.click(d < 0 ? '#priceMinus' : '#pricePlus');
    if (i === 0) { await shot('town1-set'); await shot('town1-set-full', true); }
    if (i === 2) { await shot('town3-set'); }
    if (i === 3) { await shot('town4-set-full', true); }
    if (i === 5) { await shot('town6-set-full', true); }
    await page.click('#btnKnock'); await page.waitForTimeout(3900);
    await shot('town' + (i + 1) + '-doors'); await noHScroll();
    console.log('--- town', i + 1, pitch, price, '\n', await text('doline'), '\n', await text('resultLine'), '|', await text('doorSum'));
    await page.click('#btnWhy'); await page.waitForTimeout(2400);
    await shot('town' + (i + 1) + '-voices'); await shot('town' + (i + 1) + '-voices-full', true); await noHScroll();
    console.log(await text('doline'), '\n', await text('blendSum'));
    if (i === 1) { await page.click('#helpBtn'); await page.waitForTimeout(150); await page.click('#btnBackHow'); await page.waitForTimeout(100); await shot('town2-after-help'); }
    await page.click('#btnNext'); await page.waitForTimeout(300);
  }
  await shot('end'); await shot('end-full', true); await noHScroll();
  console.log('=== END\n' + await text('end'));
  // a retry starts at town 1 with an empty case
  await page.click('#btnAgain'); await page.waitForTimeout(300);
  const t1 = await text('topline'), c = await text('caseTop');
  if (!/town 1 of 6/i.test(t1) || c !== '0 crowns') errors.push('retry did not reset: ' + t1 + ' / ' + c);
  console.log('retry:', t1, c);
  console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no errors, no horizontal scroll');
  await browser.close();
  process.exit(errors.length ? 1 : 0);
})();
