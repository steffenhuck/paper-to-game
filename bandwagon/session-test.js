// A full session in a real headless browser at 380 x 700, in real time: a plausible strategy, How to play opened
// mid-show, a split town spun by hand, then "Tour again" and a second tour. Writes session-log.txt.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const log = [], errs = [];
  const pg = await b.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 1 });
  pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/gc\.zgo|goatcounter|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.route('**/gc.zgo.at/**', r => r.abort());
  await pg.goto('file://' + path.resolve('the-louder-the-band.html') + '#seed=7'); await pg.waitForTimeout(400);
  const sw = () => pg.evaluate(() => document.documentElement.scrollWidth);
  const band = async n => { const cur = +(await pg.textContent('#bandn')); for (let i = cur; i < n; i++) await pg.click('#plus'); for (let i = cur; i > n; i--) await pg.click('#minus'); };
  const fold = sel => pg.evaluate(s => { const r = document.querySelector(s).getBoundingClientRect(); return Math.round(r.bottom); }, sel);
  let t0 = Date.now(), maxW = 0;
  const play = async (label, notch, n, shotName) => {
    const ts = Date.now();
    if (notch) await pg.click('#dial .nt[data-k=' + notch + ']');
    await band(n); maxW = Math.max(maxW, await sw());
    const bottoms = { scene: await fold('#scene'), go: await fold('#go') };
    await pg.click('#go');
    if (shotName) { await pg.waitForTimeout(2300); await pg.screenshot({ path: 'screenshot-' + shotName + '.png' }); }
    const spin = await pg.waitForSelector('#spinb, #next', { timeout: 120000 });
    if (await spin.getAttribute('id') === 'spinb') { await pg.waitForTimeout(400); await pg.screenshot({ path: 'screenshot-wheel-before.png' }); await pg.click('#spinb'); }
    await pg.waitForSelector('#next', { timeout: 120000 }); await pg.waitForTimeout(800); maxW = Math.max(maxW, await sw());
    const r = await pg.evaluate(() => document.getElementById('result').innerText.replace(/\n+/g, ' | ').slice(0, 420));
    log.push(label + ' (' + ((Date.now() - ts) / 1000).toFixed(1) + ' s of animation and taps; Strike button bottom at ' + bottoms.go + ' px of 700): ' + r);
    return r;
  };
  await pg.click('#begin'); await pg.waitForTimeout(300);
  await play('Tour 1, show 1: Soft, band 3', null, 3, 'marching');
  await pg.click('#next'); await pg.waitForTimeout(300);
  await pg.click('#dial .nt[data-k=lively]'); await pg.waitForTimeout(600);
  await pg.click('#show [data-open=help]'); await pg.waitForTimeout(200);
  log.push('help opened mid-show: ' + (await pg.evaluate(() => document.getElementById('help').classList.contains('on'))));
  await pg.click('#help [data-close]'); await pg.waitForTimeout(200);
  log.push('help closed, still on show 2 with Lively chosen: ' + (await pg.evaluate(() => document.getElementById('show').classList.contains('on') && document.querySelector('#dial .nt.on').dataset.k)));
  await play('Tour 1, show 2: Loud, band 0', 'loud', 0);
  await pg.click('#next'); await pg.waitForTimeout(300);
  await play('Tour 1, show 3: Hushed, band 8', 'hushed', 8);
  await pg.click('#next'); await pg.waitForTimeout(300);
  await play('Tour 1, show 4: Deafening, band 0 (a split, wheel spun by hand)', 'deafening', 0, 'split-marching');
  await pg.screenshot({ path: 'screenshot-wheel-after.png' });
  await pg.click('#next'); await pg.waitForTimeout(400); maxW = Math.max(maxW, await sw());
  log.push('Tour 1 bill, top: ' + (await pg.evaluate(() => document.getElementById('end').innerText.replace(/\n+/g, ' | ').slice(0, 600))));
  log.push('Tour 1 took ' + ((Date.now() - t0) / 1000).toFixed(0) + ' s of machine time (animations and taps only, no reading)');
  await pg.click('#again'); await pg.waitForTimeout(300);
  log.push('Tour again: back on show ' + (await pg.textContent('#showN')));
  await play('Tour 2, show 1: Soft, band 4', null, 4);
  await pg.click('#next'); await pg.waitForTimeout(300); await play('Tour 2, show 2: Hushed, band 4', 'hushed', 4);
  await pg.click('#next'); await pg.waitForTimeout(300); await play('Tour 2, show 3: Lively, band 13', 'lively', 13);
  await pg.click('#next'); await pg.waitForTimeout(300); await play('Tour 2, show 4: Soft, band 1', 'soft', 1);
  await pg.click('#next'); await pg.waitForTimeout(400);
  log.push('Tour 2 bill, top: ' + (await pg.evaluate(() => document.getElementById('end').innerText.replace(/\n+/g, ' | ').slice(0, 400))));
  log.push('widest page across the session: ' + maxW + ' px (viewport 380)');
  log.push('page errors: ' + (errs.length ? errs.join(' ; ') : 'none'));
  fs.writeFileSync('session-log.txt', log.join('\n') + '\n'); console.log(log.join('\n')); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
