// Drives the built game in a headless browser at phone size and writes screenshots (and, with "session", session-log.txt).
// Usage: node shots.js [width] [height]   (#seed= fixes the wheel; #fast skips the waits)
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const VW = +process.argv[2] || 380, VH = +process.argv[3] || 700;
(async () => {
  const b = await chromium.launch(); const log = [], errs = [];
  async function open(seed, fast) { const pg = await b.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: 1 });
    pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/gc\.zgo|goatcounter|ERR_/.test(m.text())) errs.push(m.text()); });
    await pg.route('**/gc.zgo.at/**', r => r.abort()); await pg.goto('file://' + path.resolve('the-louder-the-band.html') + '#seed=' + seed + (fast ? '&fast' : '')); await pg.waitForTimeout(300); return pg; }
  const shot = (pg, n, full) => pg.screenshot({ path: 'screenshot-' + n + '.png', fullPage: !!full });
  const sw = pg => pg.evaluate(() => document.documentElement.scrollWidth);
  const band = async (pg, n) => { const cur = +(await pg.textContent('#bandn')); for (let i = cur; i < n; i++) await pg.click('#plus'); for (let i = cur; i > n; i--) await pg.click('#minus'); };
  const notch = (pg, k) => pg.click('#dial .nt[data-k=' + k + ']');
  const strike = async pg => { await pg.click('#go'); await pg.waitForSelector('#next', { timeout: 120000 }); await pg.waitForTimeout(700); };
  const said = pg => pg.evaluate(() => document.getElementById('result').innerText.replace(/\n+/g, ' | '));
  const pg = await open(1848, true);
  await shot(pg, 'start', true); log.push('start scrollWidth ' + await sw(pg));
  await pg.click('#begin'); await pg.waitForTimeout(400); await shot(pg, 'show1'); log.push('show1 scrollWidth ' + await sw(pg));
  await band(pg, 2); await pg.waitForTimeout(600); await shot(pg, 'show1-band2');
  await strike(pg); await shot(pg, 'show1-result', true); log.push('show 1, band 2: ' + await said(pg));
  await pg.click('#next'); await pg.waitForTimeout(500); await shot(pg, 'show2');
  await notch(pg, 'loud'); await pg.waitForTimeout(700); await shot(pg, 'show2-loud-preview');
  await pg.click('#show [data-open=help]'); await pg.waitForTimeout(200); await shot(pg, 'help', true); await pg.click('#help [data-close]');
  await strike(pg); await shot(pg, 'show2-result', true); log.push('show 2, Loud, 0: ' + await said(pg));
  await pg.click('#next'); await pg.waitForTimeout(500); await notch(pg, 'loud'); await band(pg, 10); await pg.waitForTimeout(700); await shot(pg, 'show3-loud');
  await strike(pg); await shot(pg, 'show3-result', true); log.push('show 3, Loud, 10: ' + await said(pg));
  await pg.click('#next'); await pg.waitForTimeout(500); await shot(pg, 'show4'); await notch(pg, 'deafening'); await pg.waitForTimeout(700); await shot(pg, 'show4-deaf');
  await strike(pg); await shot(pg, 'show4-result', true); log.push('show 4, Deafening, 0: ' + await said(pg));
  await pg.click('#next'); await pg.waitForTimeout(500); await shot(pg, 'end', true); log.push('end: ' + await pg.evaluate(() => document.getElementById('end').innerText.replace(/\n+/g, ' | ')));
  await pg.click('#end [data-open=about]'); await pg.waitForTimeout(200); await shot(pg, 'about', true);
  log.push('page errors: ' + (errs.length ? errs.join(' ; ') : 'none'));
  console.log(log.join('\n')); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
