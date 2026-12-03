// Drives the built game in a headless browser at phone size: fixed dice (#seed=...), seats tapped one by one.
// Writes screenshots and session-log.txt. Usage: node shots.js [width] [height]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const VW = +process.argv[2] || 390, VH = +process.argv[3] || 664;
(async () => {
  const b = await chromium.launch();
  const log = [], errs = [];
  async function open(seed, fast) { const pg = await b.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2 });
    pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/gc\.zgo|goatcounter|ERR_/.test(m.text())) errs.push(m.text()); });
    await pg.route('**/gc.zgo.at/**', r => r.abort()); await pg.goto('file://' + path.resolve('the-empty-bench.html') + '#seed=' + seed + '&fast=' + (fast || 4)); await pg.waitForTimeout(350); return pg; }
  const shot = (pg, n, full) => pg.screenshot({ path: 'screenshot-' + n + '.png', fullPage: !!full });
  const st = async (pg, tag) => { const s = await pg.evaluate(() => { const r = id => document.getElementById(id), on = document.querySelector('.screen.on');
    return { phase: window.__game.phase(), yr: r('yr').textContent, todo: r('todo').textContent, letter: r('letter').innerText.replace(/\n+/g, ' | '), share: r('shareTxt').innerText, paid: r('paid').textContent,
      panel: r('panel').innerText.replace(/\n+/g, ' | '), town: [...document.querySelectorAll('#town .p')].map(p => p.querySelector('.nm').textContent + ':' + (p.classList.contains('S') ? 'S' : 'H')).join(' '),
      decimals: (on.innerText.match(/\d\.\d/g) || []).length, sw: document.documentElement.scrollWidth }; }); log.push(tag + ' ' + JSON.stringify(s)); if (s.sw > VW) log.push('  !! horizontal scroll ' + s.sw); if (s.decimals) log.push('  !! decimals on screen'); return s; };
  const settle = pg => pg.waitForFunction(() => ['result', 'end'].includes(window.__game.phase()), null, { timeout: 60000 }).then(() => pg.waitForTimeout(150));
  const seatN = async (pg, k) => { const cur = await pg.evaluate(() => window.__game.seats().map(Boolean));
    for (let i = 0; i < 10; i++) if (cur[i]) await pg.click('[data-seat="' + i + '"]');
    const order = [0, 9, 4, 5, 2, 7, 1, 8, 3, 6]; for (let i = 0; i < k; i++) await pg.click('[data-seat="' + order[i] + '"]'); };
  const sit = async pg => { await pg.click('#bGo'); await settle(pg); };
  const next = async pg => { await pg.click('#bGo'); await pg.waitForTimeout(200); };
  const endText = pg => pg.evaluate(() => document.getElementById('end').innerText.replace(/\n+/g, ' | '));
  const play = async (pg, ks, tag, shots) => {
    for (let n = 0; n < ks.length; n++) { await seatN(pg, ks[n]); await st(pg, tag + ' year ' + (n + 1) + ' seated ' + ks[n]); if (shots) await shot(pg, tag + '-y' + (n + 1) + '-seated', true);
      await sit(pg); await st(pg, tag + ' year ' + (n + 1) + ' result'); if (shots) await shot(pg, tag + '-y' + (n + 1) + '-result', true); await next(pg); }
    await st(pg, tag + ' closing letter'); if (shots) await shot(pg, tag + '-closing', true); await sit(pg); await st(pg, tag + ' closing result'); if (shots) await shot(pg, tag + '-closing-result', true);
    await next(pg); await pg.waitForTimeout(250); log.push(tag + ' judgment: ' + await endText(pg)); };

  // A: seat every judge offered, with screenshots of every step
  let pg = await open('a'); await shot(pg, 'start'); await pg.click('#bStart'); await pg.waitForTimeout(250); await shot(pg, 'first', true); await shot(pg, 'first-fold'); await st(pg, 'A first');
  await pg.click('#play [data-open=help]'); await pg.waitForTimeout(150); await shot(pg, 'help', true); await pg.click('#help [data-close]'); await pg.waitForTimeout(150); await st(pg, 'A back from help');
  for (let i = 0; i < 6; i++) await pg.click('[data-seat="' + i + '"]'); await st(pg, 'A tapped six seats under a ceiling of five'); await shot(pg, 'over-ceiling', true);
  await play(pg, [5, 9, 6, 3], 'A', true); await shot(pg, 'end-all', true);
  await pg.click('#end [data-open=about]'); await pg.waitForTimeout(150); await shot(pg, 'about', true); await pg.click('#about [data-close]'); await pg.waitForTimeout(150);
  await pg.click('[data-act=again]'); await pg.waitForTimeout(200); await st(pg, 'A again'); await pg.close();
  // A': the moment the cases fly, at normal speed
  pg = await open('a', 1); await pg.click('#bStart'); await pg.waitForTimeout(200); await seatN(pg, 5); await pg.click('#bGo'); await pg.waitForTimeout(3200); await shot(pg, 'cases-flying'); await settle(pg); await pg.close();
  // B: only enough judges to stop the running, or none
  pg = await open('b'); await pg.click('#bStart'); await pg.waitForTimeout(200); await play(pg, [0, 9, 0, 0], 'B'); await shot(pg, 'end-deter', true); await pg.close();
  // C: a learner: half a court, then the strong court, then none
  pg = await open('c'); await pg.click('#bStart'); await pg.waitForTimeout(200); await play(pg, [5, 9, 0, 0], 'C'); await shot(pg, 'end-learner', true); await pg.close();
  // D: 30 games with random benches: no errors, no decimals, no horizontal scroll
  let worst = 0, dec = 0; pg = await open('1', 400);
  for (let i = 0; i < 30; i++) { await pg.evaluate(i => { location.hash = '#seed=r' + i + '&fast=400'; }, i); await pg.reload(); await pg.waitForTimeout(120); await pg.click('#bStart');
    for (let n = 0; n < 4; n++) { const cap = await pg.evaluate(() => Mech.ceiling(window.__game.g())); await seatN(pg, Math.floor(Math.random() * (cap + 1))); await sit(pg); await next(pg); }
    await sit(pg); await next(pg); await pg.waitForTimeout(80);
    const r = await pg.evaluate(() => ({ sw: document.documentElement.scrollWidth, d: (document.getElementById('end').innerText.match(/\d\.\d/g) || []).length })); worst = Math.max(worst, r.sw); dec += r.d; }
  log.push('D 30 random games: widest page ' + worst + ', decimals on judgment screens ' + dec); await pg.close();
  log.push('page errors: ' + (errs.length ? errs.join(' ; ') : 'none'));
  fs.writeFileSync('session-log.txt', log.join('\n') + '\n'); await b.close(); console.log(log.map(l => l.slice(0, 1500)).join('\n'));
})().catch(e => { console.error(e); process.exit(1); });
