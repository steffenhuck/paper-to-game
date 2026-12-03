// Screenshots of every screen at phone width (380 x 700), for the builder's review. node shots.js [scale]
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const scale = +process.argv[2] || 1;
  const b = await chromium.launch(); const errs = [];
  const pg = await b.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: scale });
  pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/gc\.zgo|goatcounter|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.route('**/gc.zgo.at/**', r => r.abort());
  await pg.goto('file://' + path.resolve('half-a-court.html') + '#port=4821'); await pg.waitForTimeout(500);
  const shot = async (n, full) => pg.screenshot({ path: 'screenshot-' + n + '.png', fullPage: !!full });
  await shot('start', true);
  await pg.click('#begin'); await pg.waitForTimeout(400); await shot('season1');
  await pg.click('#faces .face[data-i="0"]'); await pg.click('#faces .face[data-i="2"]'); await pg.waitForTimeout(400); await shot('season1-chosen');
  await pg.click('#sail'); await pg.waitForSelector('#sail:not([disabled])', { timeout: 30000 }); await pg.waitForTimeout(300); await shot('season1-result');
  await pg.click('#sail'); await pg.waitForTimeout(1500); await shot('report1', true);
  for (let t = 1; t < 8; t++) {
    await pg.click('#next'); await pg.waitForTimeout(400);
    if (await pg.isVisible('#news')) { await pg.waitForTimeout(900); await shot('news' + (t + 1)); await pg.click('#newsGo'); await pg.waitForTimeout(400); }
    if (t === 1 || t === 4) await shot('season' + (t + 1));
    // a plausible player: everything under strong/half; under weak, steady and unsure
    const looks = await pg.$$eval('#faces .face .nm', n => n.map(x => x.textContent));
    const weak = (await pg.textContent('#red')) === '1';
    for (let i = 0; i < 3; i++) if (!weak || looks[i] !== 'shifty') await pg.click('#faces .face[data-i="' + i + '"]');
    await pg.click('#sail'); await pg.waitForSelector('#sail:not([disabled])', { timeout: 30000 }); await pg.waitForTimeout(200);
    if (t === 1 || t === 4) await shot('season' + (t + 1) + '-result');
    await pg.click('#sail'); await pg.waitForTimeout(1500);
    if (t === 1 || t === 3 || t === 4 || t === 5) await shot('report' + (t + 1), true);
  }
  await pg.click('#next'); await pg.waitForTimeout(600); await shot('end', true);
  await pg.click('#end [data-open=help]'); await pg.waitForTimeout(200); await shot('help', true);
  await pg.click('#help .back [data-close]'); await pg.click('#end [data-open=about]'); await pg.waitForTimeout(200); await shot('about', true);
  console.log('errors:', errs.length ? errs.join('\n') : 'none');
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });
