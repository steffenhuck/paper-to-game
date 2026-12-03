// Drives the built game in a headless browser at phone size: a fixed town (#seed=...), the textbook fortnight, help opened
// mid-play, a second town with a design that cannot carry the headline. Writes screenshots and session-log.txt.
// Usage: node shots.js [width] [height]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const VW = +process.argv[2] || 390, VH = +process.argv[3] || 700;
(async () => {
  const b = await chromium.launch();
  const log = [], errs = [];
  async function open(seed) { const pg = await b.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2 });
    pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/gc\.zgo|goatcounter|ERR_/.test(m.text())) errs.push(m.text()); });
    await pg.route('**/gc.zgo.at/**', r => r.abort()); await pg.goto('file://' + path.resolve('which-way-the-arrow-runs.html') + '#seed=' + seed + '&fast=30'); await pg.waitForTimeout(300); return pg; }
  const shot = (pg, n, full) => pg.screenshot({ path: 'screenshot-' + n + '.png', fullPage: !!full });
  const key = async (pg, id) => { await pg.click('#ks button[data-key=' + id + ']'); await pg.waitForTimeout(150); };
  const settle = pg => pg.waitForFunction(() => !window.__game.ui().anim, null, { timeout: 60000 }).then(() => pg.waitForTimeout(150));
  const st = async (pg, tag) => { const s = await pg.evaluate(() => { const G = window.__game.g(), U = window.__game.ui();
    return { page: U.page, day: G.day, phase: G.phase, names: G.names, pn: document.getElementById('pn').textContent, ksay: document.getElementById('ksay').innerText, said: (document.getElementById('said') || {}).innerText, sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight }; });
    log.push(tag + ' ' + JSON.stringify(s)); return s; };
  const pick = async (pg, g, p) => { await pg.click('.opt[data-g=' + g + ']'); await pg.waitForTimeout(80); await pg.click('.opt[data-p="' + (p ? 1 : 0) + '"]'); await pg.waitForTimeout(80); };
  const bet = async (pg, g, b) => { await pg.click('.opt[data-bg=' + g + '][data-b=' + b + ']'); await pg.waitForTimeout(60); };
  const day = async (pg, g, p, tag) => { await pick(pg, g, p); if (tag) await shot(pg, tag + '-chosen'); await key(pg, 'send'); if (tag) { await pg.waitForTimeout(60); await shot(pg, tag + '-door'); } await settle(pg); await st(pg, 'after day ' + g + (p ? ' party' : ' mood')); if (tag) await shot(pg, tag + '-result', true); };

  // A: the textbook fortnight in town 'tele'
  let pg = await open('tele'); await shot(pg, 'start'); await st(pg, 'A start');
  await key(pg, 'start'); await shot(pg, 'record', true); await st(pg, 'A record');
  await key(pg, 'next'); await shot(pg, 'instrument', true); await st(pg, 'A instrument');
  await key(pg, 'next'); await shot(pg, 'day1-empty'); await st(pg, 'A day 1 empty');
  await day(pg, 'J', true, 'day1'); await key(pg, 'next');
  await day(pg, 'J', false, 'day2');
  // help from the result screen, and back
  await key(pg, 'help'); await shot(pg, 'help', true); await st(pg, 'A help'); await key(pg, 'back'); await st(pg, 'A back from help');
  await key(pg, 'next'); await shot(pg, 'day3-choose');
  await day(pg, 'L', true, null); await key(pg, 'next');
  // help in the middle of an animation, and back
  await pick(pg, 'L', false); await key(pg, 'send'); await pg.waitForTimeout(80); await key(pg, 'help'); await pg.waitForTimeout(200); await key(pg, 'back'); await settle(pg); await st(pg, 'A day 4 after help mid-animation'); await shot(pg, 'day4-result', true);
  await key(pg, 'next'); await shot(pg, 'convention'); await st(pg, 'A convention');
  await bet(pg, 'J', 'more'); await bet(pg, 'L', 'same'); await bet(pg, 'E', 'same'); await shot(pg, 'convention-bets', true);
  await key(pg, 'send'); await pg.waitForTimeout(100); await shot(pg, 'fortnight-watch'); await settle(pg); await shot(pg, 'fortnight-result', true); await st(pg, 'A fortnight');
  await key(pg, 'next'); await shot(pg, 'verdict'); await shot(pg, 'verdict-full', true); await st(pg, 'A verdict');
  log.push('A verdict text: ' + await pg.evaluate(() => document.getElementById('content').innerText.replace(/\n+/g, ' | ')));
  await key(pg, 'about'); await shot(pg, 'about', true); await key(pg, 'back'); await st(pg, 'A back from about');
  await pg.close();
  // B: a fortnight that cannot carry the headline (no control for the converts)
  pg = await open('tele2'); await key(pg, 'start'); await key(pg, 'next'); await key(pg, 'next');
  await day(pg, 'J', true); await key(pg, 'next'); await day(pg, 'L', true); await key(pg, 'next'); await day(pg, 'E', true); await key(pg, 'next'); await day(pg, 'E', false); await key(pg, 'next');
  await bet(pg, 'J', 'more'); await bet(pg, 'L', 'more'); await bet(pg, 'E', 'same'); await key(pg, 'send'); await settle(pg); await key(pg, 'next'); await shot(pg, 'verdict-cannot-tell', true); await st(pg, 'B verdict');
  log.push('B verdict text: ' + await pg.evaluate(() => document.getElementById('content').innerText.split('\n').slice(0, 6).join(' | ')));
  // C: again, from the verdict
  await key(pg, 'again'); await pg.waitForTimeout(400); await st(pg, 'C after again');
  await pg.close();
  log.push('errors: ' + (errs.length ? errs.join(' || ') : 'none'));
  fs.writeFileSync('session-log.txt', log.join('\n') + '\n');
  console.log(log.join('\n'));
  await b.close();
  if (errs.length) process.exit(1);
})();
