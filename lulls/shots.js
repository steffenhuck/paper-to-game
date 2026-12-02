// Drives the built game in a headless browser at phone size and writes screenshots and session-log.txt.
// Scenarios: (A) three waves by hand, zoom forward, hand-back at the last decision, crack down late;
// (B) the same, then "let it be"; (C) six waves by hand and the one-tap card; (D) sharp and dull police through the zoom.
// Usage: node shots.js [width] [height]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const VW = +process.argv[2] || 390, VH = +process.argv[3] || 664;
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--no-sandbox'] } : {});
  const log = []; const errs = [];
  async function fresh(fast) {
    const pg = await b.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2 });
    pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/gc\.zgo|goatcounter|ERR_/.test(m.text())) errs.push(m.text()); });
    await pg.route('**/gc.zgo.at/**', r => r.abort());
    await pg.goto('file://' + path.resolve('the-last-lull.html') + '#fast=' + (fast || 3)); await pg.waitForTimeout(400);
    return pg;
  }
  const st = async (pg, tag) => { const s = await pg.evaluate(() => { const S = window.__game.state(), F = window.__game.flags(); const r = id => document.getElementById(id); const bb = r('bWait').getBoundingClientRect(); return { t: +S.t.toFixed(1), x: +S.x.toFixed(3), K: +S.K.toFixed(3), over: S.over, launches: S.launches, F, todo: r('todo').textContent, said: r('said').textContent, note: r('note').textContent, orders: r('bOrders').hidden ? '' : r('bOrders').innerText.replace(/\n/g, ' | '), letbe: r('bLetBe').hidden ? '' : r('bLetBe').innerText.replace(/\n/g, ' | '), six: r('six').hidden ? '' : r('six').innerText.replace(/\n/g, ' | '), yr: r('yr').textContent + ' ' + r('qq').textContent, sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight, vh: innerHeight, btnBottom: Math.round(bb.bottom), cvH: Math.round(r('cv').getBoundingClientRect().height) }; }); log.push(tag + ' ' + JSON.stringify(s)); return s; };
  const holdUntil = async (pg, id, cond, max) => { const el = await pg.$(id); const bb = await el.boundingBox(); await pg.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await pg.mouse.down(); const t0 = Date.now(); while (Date.now() - t0 < (max || 30000)) { const S = await pg.evaluate(() => { const S = window.__game.state(), F = window.__game.flags(); return { x: S.x, t: S.t, over: S.over, K: S.K, last: F.lastAct, six: F.sixOpen }; }); if (cond(S)) break; await pg.waitForTimeout(20); } await pg.mouse.up(); await pg.waitForTimeout(100); };
  const wave = async (pg, hi, lo) => { await holdUntil(pg, '#bWait', S => S.x >= hi || S.last); await holdUntil(pg, '#bCrack', S => S.x <= lo || S.over || S.last); };
  const shot = async (pg, n, full) => { await pg.screenshot({ path: 'screenshot-' + n + '.png', fullPage: !!full }); };
  const verdictText = async pg => pg.evaluate(() => document.getElementById('end').innerText.replace(/\n+/g, ' | '));

  // ---- A: three by hand, zoom, last decision, crack down when the roof is at 12 ----
  let pg = await fresh(3);
  await shot(pg, 'start'); await pg.click('#bStart'); await pg.waitForTimeout(250); await shot(pg, 'play-fresh'); await st(pg, 'A fresh');
  await holdUntil(pg, '#bCrack', S => S.t > 3.2); await shot(pg, 'play-stall'); await st(pg, 'A stall');
  await holdUntil(pg, '#bWait', S => S.x >= 0.15); await holdUntil(pg, '#bCrack', S => S.x <= 0.05); await st(pg, 'A wave 2');
  await pg.click('#play [data-open=help]'); await pg.waitForTimeout(150); await shot(pg, 'help', true); await pg.click('#help [data-close]'); await pg.waitForTimeout(150);
  await holdUntil(pg, '#bWait', S => S.x >= 0.19); await holdUntil(pg, '#bCrack', S => S.x <= 0.047); await shot(pg, 'play-zoom-offer'); await st(pg, 'A wave 3, zoom offered');
  await pg.click('#bOrders'); await pg.waitForFunction(() => window.__game.state().t > 30); await shot(pg, 'play-zoom-running'); await st(pg, 'A zooming at 30');
  await pg.waitForFunction(() => window.__game.flags().lastAct, null, { timeout: 60000 }); await pg.waitForTimeout(200); await shot(pg, 'play-last-decision'); await st(pg, 'A last decision');
  await holdUntil(pg, '#bWait', S => S.K <= 0.118); await st(pg, 'A waited to roof 12');
  await holdUntil(pg, '#bCrack', S => S.over, 60000); await pg.waitForTimeout(200); await shot(pg, 'play-finished'); await st(pg, 'A finished');
  await pg.click('#bVerdict'); await pg.waitForTimeout(300); await shot(pg, 'end-full', true); log.push('A verdict: ' + await verdictText(pg));
  await pg.click('#end [data-open=about]'); await pg.waitForTimeout(150); await shot(pg, 'about', true); await pg.close();

  // ---- B: the same, but let it be ----
  pg = await fresh(3); await pg.click('#bStart');
  await wave(pg, 0.15, 0.05); await wave(pg, 0.19, 0.05); await wave(pg, 0.19, 0.047);
  await pg.click('#bOrders'); await pg.waitForFunction(() => window.__game.flags().lastAct, null, { timeout: 60000 }); await st(pg, 'B last decision');
  await pg.click('#bLetBe'); await pg.waitForTimeout(300); await shot(pg, 'play-let-be'); await st(pg, 'B letting it be');
  await pg.waitForFunction(() => window.__game.state().over, null, { timeout: 60000 }); await pg.waitForTimeout(200); await st(pg, 'B finished'); await shot(pg, 'play-let-be-finished');
  await pg.click('#bVerdict'); await pg.waitForTimeout(300); await shot(pg, 'end-let-be-full', true); log.push('B verdict: ' + await verdictText(pg)); await pg.close();

  // ---- C: six waves by hand, the one-tap card, then play on by hand ----
  pg = await fresh(3); await pg.click('#bStart');
  for (let i = 0; i < 6; i++) await wave(pg, i < 1 ? 0.15 : 0.19, 0.05);
  await pg.waitForTimeout(200); await shot(pg, 'play-six-card'); await st(pg, 'C six waves, card');
  await pg.click('#bSixNo'); await pg.waitForTimeout(150); await st(pg, 'C declined the card');
  await wave(pg, 0.19, 0.05); await st(pg, 'C a seventh wave: card must not come back');
  await holdUntil(pg, '#bWait', S => S.last, 60000); await st(pg, 'C hand play reached the last decision'); await shot(pg, 'play-last-decision-by-hand'); await pg.close();

  // ---- D: sharp and dull police through the zoom, let it be at once ----
  for (const e of ['sharp', 'dull']) {
    pg = await fresh(3); await pg.evaluate(e => window.__game.begin(e), e);
    await wave(pg, 0.15, 0.05); await wave(pg, 0.19, 0.045); await wave(pg, 0.19, 0.045);
    await pg.click('#bOrders'); await pg.waitForFunction(() => window.__game.flags().lastAct || window.__game.state().over, null, { timeout: 60000 }); await st(pg, 'D ' + e + ' last decision');
    if (!(await pg.evaluate(() => window.__game.state().over))) { await pg.click('#bLetBe'); await pg.waitForFunction(() => window.__game.state().over, null, { timeout: 60000 }); }
    await pg.click('#bVerdict'); await pg.waitForTimeout(300); await shot(pg, 'end-' + e + '-full', true); log.push('D ' + e + ' verdict: ' + (await verdictText(pg)).slice(0, 1400)); await pg.close();
  }
  log.push('page errors: ' + (errs.length ? errs.join(' ; ') : 'none'));
  fs.writeFileSync('session-log.txt', log.join('\n') + '\n'); await b.close();
  console.log(log.map(l => l.slice(0, 700)).join('\n'));
})().catch(e => { console.error(e); process.exit(1); });
