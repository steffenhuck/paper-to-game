// Drives the built game in a headless browser at phone size. Writes screenshots and session-log.txt.
// A: the coin week with help opened mid-play. B: whole days first, then the coin. C: a week with no coin. Usage: node shots.js [width] [height]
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
    const keysTop = document.getElementById('keys').getBoundingClientRect().top; let low = 0; document.querySelectorAll('#content .opt, #content .desc').forEach(el => { low = Math.max(low, el.getBoundingClientRect().bottom); });
    return { page: U.page, day: G.day, phase: G.phase, names: G.names.J, pn: document.getElementById('pn').textContent, ksay: document.getElementById('ksay').innerText, said: (document.getElementById('said') || {}).innerText, sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight, controlsBottom: Math.round(low), keysTop: Math.round(keysTop) }; });
    log.push(tag + ' ' + JSON.stringify(s)); return s; };
  const pick = async (pg, g, h) => { await pg.click('.opt[data-g=' + g + ']'); await pg.waitForTimeout(80); await pg.click('.opt[data-h=' + h + ']'); await pg.waitForTimeout(80); };
  const bet = async (pg, g, x) => { await pg.click('.opt[data-bg=' + g + '][data-b=' + x + ']'); await pg.waitForTimeout(60); };
  const day = async (pg, g, h, tag) => { await pick(pg, g, h); await st(pg, 'chosen ' + g + h); if (tag) await shot(pg, tag + '-chosen'); await key(pg, 'send'); if (tag) { await pg.waitForTimeout(90); await shot(pg, tag + '-door'); } await settle(pg); await st(pg, 'after day ' + g + ' ' + h); if (tag) await shot(pg, tag + '-result', true); };

  let pg = await open('tele'); await shot(pg, 'start'); await st(pg, 'A start');
  await key(pg, 'start'); await shot(pg, 'record', true); await st(pg, 'A record');
  await key(pg, 'next'); await shot(pg, 'questions', true); await st(pg, 'A questions');
  await key(pg, 'next'); await shot(pg, 'day1-empty'); await st(pg, 'A day 1 empty');
  await day(pg, 'J', 'C', 'day1'); await key(pg, 'next');
  await day(pg, 'L', 'C', 'day2');
  await key(pg, 'help'); await shot(pg, 'help', true); await st(pg, 'A help'); await key(pg, 'back'); await st(pg, 'A back from help');
  await key(pg, 'next'); await day(pg, 'E', 'C', null); await key(pg, 'next');
  await shot(pg, 'day4-empty');
  await pick(pg, 'J', 'C'); await shot(pg, 'day4-chosen'); await st(pg, 'A day 4 chosen'); await key(pg, 'send'); await pg.waitForTimeout(80); await key(pg, 'help'); await pg.waitForTimeout(200); await key(pg, 'back'); await settle(pg); await st(pg, 'A day 4 after help mid-animation'); await shot(pg, 'day4-result', true);
  await key(pg, 'next'); await shot(pg, 'weekend', true); await st(pg, 'A weekend');
  await bet(pg, 'J', 'more'); await bet(pg, 'L', 'same'); await bet(pg, 'E', 'same'); await shot(pg, 'weekend-bets');
  await key(pg, 'send'); await pg.waitForTimeout(100); await shot(pg, 'weekend-watch'); await settle(pg); await shot(pg, 'weekend-result', true); await st(pg, 'A weekend result');
  await key(pg, 'next'); await shot(pg, 'verdict'); await shot(pg, 'verdict-full', true); await st(pg, 'A verdict');
  log.push('A verdict text: ' + await pg.evaluate(() => document.getElementById('content').innerText.replace(/\n+/g, ' | ')));
  await key(pg, 'about'); await shot(pg, 'about', true); await key(pg, 'back'); await st(pg, 'A back from about');
  await pg.close();
  // B: whole days first, then the coin
  pg = await open('tele2'); await key(pg, 'start'); await key(pg, 'next'); await key(pg, 'next');
  await day(pg, 'J', 'P', 'b-day1'); await key(pg, 'next'); await day(pg, 'J', 'M', 'b-day2'); await key(pg, 'next'); await day(pg, 'J', 'C', 'b-day3'); await key(pg, 'next');
  await shot(pg, 'b-day4-empty'); await st(pg, 'B day 4 empty');
  await day(pg, 'E', 'P', null); await key(pg, 'next');
  await bet(pg, 'J', 'more'); await bet(pg, 'L', 'more'); await bet(pg, 'E', 'same'); await key(pg, 'send'); await settle(pg); await key(pg, 'next'); await shot(pg, 'b-verdict', true); await st(pg, 'B verdict');
  log.push('B verdict text: ' + await pg.evaluate(() => document.getElementById('content').innerText.split('\n').slice(0, 14).join(' | ')));
  await pg.close();
  // C: no coin at all
  pg = await open('tele3'); await key(pg, 'start'); await key(pg, 'next'); await key(pg, 'next');
  await day(pg, 'J', 'P'); await key(pg, 'next'); await day(pg, 'J', 'M'); await key(pg, 'next'); await day(pg, 'E', 'P'); await key(pg, 'next'); await day(pg, 'E', 'M'); await key(pg, 'next');
  await bet(pg, 'J', 'same'); await bet(pg, 'L', 'same'); await bet(pg, 'E', 'same'); await key(pg, 'send'); await settle(pg); await key(pg, 'next'); await shot(pg, 'c-verdict', true);
  log.push('C verdict text: ' + await pg.evaluate(() => document.getElementById('content').innerText.split('\n').slice(0, 14).join(' | ')));
  await key(pg, 'again'); await pg.waitForTimeout(400); await st(pg, 'C after again');
  await pg.close();
  log.push('errors: ' + (errs.length ? errs.join(' || ') : 'none'));
  fs.writeFileSync('session-log.txt', log.join('\n') + '\n');
  console.log(log.join('\n'));
  await b.close();
  if (errs.length) process.exit(1);
})();
