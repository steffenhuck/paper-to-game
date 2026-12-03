// A full session in a real headless browser at 380 x 700, in real time: a plausible strategy, How to play opened
// mid-season (with faces already chosen), the verdict, then "New port" and a second game played another way.
// Writes session-log.txt.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const log = [], errs = [];
  const pg = await b.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 1 });
  pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/gc\.zgo|goatcounter|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.route('**/gc.zgo.at/**', r => r.abort());
  await pg.goto('file://' + path.resolve('half-a-court.html') + '#port=2718'); await pg.waitForTimeout(500);
  const sw = () => pg.evaluate(() => document.documentElement.scrollWidth);
  const bottom = sel => pg.evaluate(s => Math.round(document.querySelector(s).getBoundingClientRect().bottom), sel);
  let maxW = await sw(), maxSail = 0;
  log.push('start: ' + (await pg.evaluate(() => document.getElementById('start').innerText.replace(/\n+/g, ' | '))));
  async function game(label, rule, helpAt) {
    const t0 = Date.now();
    await pg.click((await pg.isVisible('#begin')) ? '#begin' : '#again'); await pg.waitForTimeout(400);
    for (let t = 0; t < 8; t++) {
      if (await pg.isVisible('#news')) { log.push(`${label} news before season ${t + 1}: ` + (await pg.evaluate(() => document.querySelector('#news .card').innerText.replace(/\n+/g, ' | ')))); await pg.click('#newsGo'); await pg.waitForTimeout(400); }
      const looks = await pg.$$eval('#faces .face .nm', n => n.map(x => x.textContent));
      const red = +(await pg.textContent('#red')), lamps = +(await pg.textContent('#lampn'));
      const pick = looks.map(l => rule(l, red, lamps));
      for (let i = 0; i < 3; i++) if (pick[i]) await pg.click(`#faces .face[data-i="${i}"]`);
      maxSail = Math.max(maxSail, await bottom('#sail')); maxW = Math.max(maxW, await sw());
      if (t === helpAt) {
        await pg.click('#play .q'); await pg.waitForTimeout(200);
        const on = await pg.evaluate(() => document.getElementById('help').classList.contains('on'));
        await pg.click('#help .back [data-close]'); await pg.waitForTimeout(200);
        const kept = await pg.$$eval('#faces .face', n => n.map(x => x.classList.contains('on')));
        log.push(`${label} season ${t + 1}: help opened mid-season: ${on}; back on the season with the same faces chosen: ${JSON.stringify(kept) === JSON.stringify(pick)}`);
      }
      await pg.click('#sail'); await pg.waitForSelector('#sail:not([disabled])', { timeout: 30000 }); await pg.waitForTimeout(150);
      const res = await pg.evaluate(() => document.getElementById('todo').innerText + ' | ' + [...document.querySelectorAll('#faces .face')].map(f => f.querySelector('.nm').textContent + ': ' + f.querySelector('.st').textContent + ' ' + f.querySelector('.gain').textContent).join('; ') + ' | ' + document.getElementById('sumline').innerText);
      log.push(`${label} season ${t + 1} (court ${red} in 10, ${lamps} lamps; trusted ${looks.map((l, i) => pick[i] ? l : '-').join(',')}): ${res}`);
      await pg.click('#sail'); await pg.waitForTimeout(1200); maxW = Math.max(maxW, await sw());
      const rep = await pg.evaluate(() => [document.getElementById('others').innerText, document.getElementById('aH').innerText, document.getElementById('aM').innerText, document.getElementById('changeTxt').innerText, document.getElementById('why').hidden ? '' : document.getElementById('why').innerText].filter(Boolean).join(' | '));
      log.push(`   report: ${rep}`);
      await pg.click('#next'); await pg.waitForTimeout(400);
    }
    maxW = Math.max(maxW, await sw());
    const end = await pg.evaluate(() => ['fate', 'lede', 'ghostTxt', 'coinFate', 'coins3', 'trustTxt', 'roomTxt'].map(id => document.getElementById(id).innerText.replace(/\n+/g, ' ')).join(' || '));
    log.push(`${label} VERDICT: ${end}`);
    log.push(`${label} took ${((Date.now() - t0) / 1000).toFixed(0)} s of machine time (animations and taps, no reading)`);
  }
  // game 1: a newcomer who trusts all under the strong and half courts, then steady and unsure under the weak court
  await game('Game 1', (l, red) => red >= 5 || l !== 'shifty', 2);
  // About from the end, and back
  await pg.click('#end [data-open=about]'); await pg.waitForTimeout(200);
  const ab = await pg.evaluate(() => document.getElementById('about').classList.contains('on'));
  await pg.click('#about .back [data-close]'); await pg.waitForTimeout(200);
  log.push('About opened from the verdict and closed back to it: ' + (ab && await pg.evaluate(() => document.getElementById('end').classList.contains('on'))));
  // game 2: a moralist who never trusts a shifty face and wants lamps for an unsure one
  await game('Game 2 (New port)', (l, red, lamps) => l === 'steady' || (l === 'unsure' && lamps >= 5), 5);
  log.push('Sail button lowest bottom edge on any decision screen: ' + maxSail + ' px (viewport 700)');
  log.push('widest page across the session: ' + maxW + ' px (viewport 380)');
  log.push('page errors: ' + (errs.length ? errs.join(' ; ') : 'none'));
  fs.writeFileSync('session-log.txt', log.join('\n') + '\n'); console.log(log.join('\n')); await b.close();
})().catch(e => { console.error(e); process.exit(1); });
