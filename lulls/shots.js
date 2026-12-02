// Drives the built game in a headless browser at phone width: one full session by hand and by standing orders,
// the help page opened mid-play, the verdict, and a second rule with other eyes. Writes screenshots and session-log.txt.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2 });
  const log = []; const errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/gc\.zgo|goatcounter|ERR_/.test(m.text())) errs.push(m.text()); });
  await pg.route('**/gc.zgo.at/**', r => r.abort());
  await pg.goto('file://' + path.resolve('the-last-lull.html') + '#fast=3');
  await pg.waitForTimeout(500);
  const shot = async n => { await pg.screenshot({ path: 'screenshot-' + n + '.png' }); };
  const st = async tag => { const s = await pg.evaluate(() => { const S = window.__game.state(); return { t: +S.t.toFixed(1), x: +S.x.toFixed(3), K: +S.K.toFixed(3), on: S.on, over: S.over, launches: S.launches, said: document.getElementById('said').textContent, note: document.getElementById('note').textContent, todo: document.getElementById('todo').textContent, stand: document.getElementById('nStand').textContent, bill: document.getElementById('nBill').textContent, sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight }; }); log.push(tag + ' ' + JSON.stringify(s)); return s; };
  const holdUntil = async (id, cond, max) => { const el = await pg.$(id); const bb = await el.boundingBox(); await pg.mouse.move(bb.x + bb.width / 2, bb.y + bb.height / 2); await pg.mouse.down(); const t0 = Date.now(); while (Date.now() - t0 < (max || 20000)) { const S = await pg.evaluate(() => { const S = window.__game.state(); return { x: S.x, t: S.t, over: S.over, K: S.K }; }); if (cond(S)) break; await pg.waitForTimeout(25); } await pg.mouse.up(); await pg.waitForTimeout(80); };
  await shot('start');
  await pg.click('#bStart'); await pg.waitForTimeout(200); await shot('play-fresh'); await st('fresh');
  // first act: a crackdown held too long, into the stall
  let t0 = 0; await holdUntil('#bCrack', S => S.t > 3.2); await shot('play-stall'); await st('stall');
  await holdUntil('#bWait', S => S.x >= 0.15); await shot('play-wait'); await st('wait');
  await holdUntil('#bCrack', S => S.x <= 0.05); await st('crack2');
  await pg.click('#play [data-open=help]'); await pg.waitForTimeout(150); await shot('help'); await pg.click('#help [data-close]'); await pg.waitForTimeout(150); await st('back from help');
  await holdUntil('#bWait', S => S.x >= 0.19); await holdUntil('#bCrack', S => S.x <= 0.047); await shot('play-orders-offer'); await st('wave3');
  await pg.click('#bOrders'); await pg.waitForFunction(() => window.__game.state().t > 30); await shot('play-orders-running'); await st('orders at 30');
  await pg.waitForFunction(() => window.__game.state().t > 58); await pg.click('#bOrders'); await pg.waitForTimeout(150); await shot('play-last-lull'); await st('took back command in the calm');
  await holdUntil('#bWait', S => S.K <= 0.118); await st('waited to base 12');
  await holdUntil('#bCrack', S => S.over, 60000); await pg.waitForTimeout(200); await shot('play-finished'); await st('finished');
  await pg.click('#bVerdict'); await pg.waitForTimeout(300); await shot('end'); await pg.screenshot({ path: 'screenshot-end-full.png', fullPage: true });
  log.push('verdict: ' + (await pg.evaluate(() => document.getElementById('end').innerText.replace(/\n+/g, ' | ').slice(0, 1500))));
  await pg.click('#end [data-open=about]'); await pg.waitForTimeout(150); await pg.screenshot({ path: 'screenshot-about.png', fullPage: true }); await pg.click('#about [data-close]');
  // rule again with sharp eyes: waves by orders, then a crackdown that never stops
  await pg.click('[data-eyes=sharp]'); await pg.waitForTimeout(200);
  for (let i = 0; i < 2; i++) { await holdUntil('#bWait', S => S.x >= 0.185); await holdUntil('#bCrack', S => S.x <= 0.045); }
  await pg.click('#bOrders'); await pg.waitForFunction(() => window.__game.state().t > 44); await pg.click('#bOrders');
  await holdUntil('#bWait', S => S.x >= 0.17 || S.t > 52); await holdUntil('#bCrack', S => S.over, 60000); await shot('sharp-finished'); await st('sharp finished');
  await pg.click('#bVerdict'); await pg.waitForTimeout(300); await pg.screenshot({ path: 'screenshot-end-sharp-full.png', fullPage: true });
  log.push('verdict sharp: ' + (await pg.evaluate(() => document.getElementById('end').innerText.replace(/\n+/g, ' | ').slice(0, 700))));
  // dull eyes: orders to the end, never taken back
  await pg.click('[data-eyes=dull]'); await pg.waitForTimeout(200);
  for (let i = 0; i < 2; i++) { await holdUntil('#bWait', S => S.x >= 0.21); await holdUntil('#bCrack', S => S.x <= 0.06); }
  await pg.click('#bOrders'); await pg.waitForFunction(() => window.__game.state().over, null, { timeout: 60000 }); await pg.waitForTimeout(200); await shot('dull-finished'); await st('dull finished');
  await pg.click('#bVerdict'); await pg.waitForTimeout(300); await pg.screenshot({ path: 'screenshot-end-dull-full.png', fullPage: true });
  log.push('verdict dull: ' + (await pg.evaluate(() => document.getElementById('end').innerText.replace(/\n+/g, ' | ').slice(0, 700))));
  log.push('page errors: ' + (errs.length ? errs.join(' ; ') : 'none'));
  fs.writeFileSync('session-log.txt', log.join('\n') + '\n'); console.log(log.join('\n')); await b.close(); process.exit(errs.length ? 1 : 0);
})();
