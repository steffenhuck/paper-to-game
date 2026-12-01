// Drives the built page through a full session in headless Chromium at phone width.
// Usage: node session-test.js [scale] [prefix]   (scale 1 for the builder's look, 2 for the committed screenshots)
const { chromium } = require('playwright');
const path = require('path');
const scale = +(process.argv[2] || 2), prefix = process.argv[3] || 'screenshot';
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: scale });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error' && !/goatcounter|gc\.zgo|ERR_/.test(m.text())) errors.push(m.text()); });
  await page.route(/gc\.zgo\.at/, r => r.abort());
  await page.goto('file://' + path.resolve(__dirname, 'ring-twice-in-leipzig.html'));
  await page.waitForTimeout(400);
  const shot = async name => { await page.screenshot({ path: `${prefix}-${name}.png` }); };
  const log = [];
  const scrollW = async where => { const w = await page.evaluate(() => document.documentElement.scrollWidth); log.push(`${where}: scrollWidth ${w}`); if (w > 380) errors.push(`horizontal scroll at ${where}: ${w}`); };
  const ring = async (side, k) => {
    await page.click(`.fl[data-side="${side}"][data-k="${k}"]`);
    await page.waitForTimeout(150);
    await page.click('#bRing');
    await page.waitForTimeout(4200);
    log.push(await page.textContent('#result'));
  };

  await shot('start'); await scrollW('start');
  await page.click('#bStart'); await page.waitForTimeout(300);
  await shot('play-1997-empty'); await scrollW('play');
  // the first bell: the backlash prior
  await page.click('.fl[data-side="1"][data-k="2"]'); await page.waitForTimeout(200);
  await shot('play-1997-selected');
  await page.click('#bRing'); await page.waitForTimeout(1400);
  await shot('play-1997-ringing');
  await page.waitForTimeout(3000);
  log.push(await page.textContent('#result'));
  await shot('play-1997-first');
  // help opened mid-play and closed again
  await page.click('#bHelp'); await page.waitForTimeout(200); await shot('help');
  await page.click('#bHowBack'); await page.waitForTimeout(200);
  const stillPlay = await page.isVisible('#s-play'); log.push('back from help on play screen: ' + stillPlay);
  await ring(0, 2);
  await ring(1, 4); await shot('play-1997-moment');
  await ring(0, 4); await shot('play-1997-done');
  await page.click('#bRing'); await page.waitForTimeout(500);
  await shot('between'); await scrollW('between');
  await page.click('#bGo02'); await page.waitForTimeout(400);
  await shot('play-2002-empty');
  await ring(1, 0); await shot('play-2002-first');
  await ring(1, 1);
  await ring(1, 2); await shot('play-2002-done');
  await page.click('#bRing'); await page.waitForTimeout(500);
  await shot('end'); await scrollW('end');
  await page.evaluate(() => window.scrollTo(0, 99999)); await page.waitForTimeout(200); await shot('end-bottom');
  log.push('verdict: ' + await page.textContent('#vTop'));
  await page.click('#bAboutEnd'); await page.waitForTimeout(200); await shot('about');
  await page.click('#bAboutBack'); await page.waitForTimeout(200);
  // a retry with another plan
  await page.click('#bAnother'); await page.waitForTimeout(400);
  log.push('replay plan: ' + await page.textContent('#question'));
  await ring(0, 0); await shot('replay-first');
  console.log(log.join('\n'));
  console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no errors');
  await browser.close();
  process.exit(errors.length ? 1 : 0);
})();
