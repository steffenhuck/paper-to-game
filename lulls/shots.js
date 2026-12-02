// Drives the built game in a headless browser at phone size: fixed dice (#seed=...), one tap per turn.
// Writes screenshots and session-log.txt. Usage: node shots.js [width] [height]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const VW = +process.argv[2] || 390, VH = +process.argv[3] || 664;
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME, args: ['--no-sandbox'] } : {});
  const log = [], errs = [];
  async function open(seed, fast) { const pg = await b.newPage({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2 });
    pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error' && !/gc\.zgo|goatcounter|ERR_/.test(m.text())) errs.push(m.text()); });
    await pg.route('**/gc.zgo.at/**', r => r.abort()); await pg.goto('file://' + path.resolve('the-last-lull.html') + '#seed=' + seed + '&fast=' + (fast || 4)); await pg.waitForTimeout(350); return pg; }
  const st = async (pg, tag) => { const s = await pg.evaluate(() => { const S = window.__game.state(), G = window.__game.g(); const r = id => document.getElementById(id);
    return { phase: G.phase, last: G.lastPhase, turns: G.turns, t: +S.t.toFixed(1), x: +S.x.toFixed(3), K: +S.K.toFixed(3), yr: r('yr').textContent + ' ' + r('qq').textContent, tre: r('tre').textContent, said: r('said').innerText, card: r('card').innerText.replace(/\n+/g, ' | '), sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight }; }); log.push(tag + ' ' + JSON.stringify(s)); return s; };
  const shot = (pg, n, full) => pg.screenshot({ path: 'screenshot-' + n + '.png', fullPage: !!full });
  const settle = pg => pg.waitForFunction(() => window.__game.g().phase !== 'anim', null, { timeout: 60000 }).then(() => pg.waitForTimeout(100));
  const info = pg => pg.evaluate(() => { const S = window.__game.state(), G = window.__game.g(); return { phase: G.phase, last: G.lastPhase, x: S.x, K: S.K, t: S.t, opts: (G.opts || []).map(o => o.key + (o.level ? ':' + o.level : '')) }; });
  const tap = async (pg, want) => { const i = (await info(pg)).opts.indexOf(want); if (i < 0) throw new Error('no option ' + want + ' among ' + (await info(pg)).opts); await pg.click('#card .opt[data-i="' + i + '"]'); await settle(pg); };
  const start = async pg => { await pg.click('[data-act=brief2]'); await pg.click('[data-act=start]'); await pg.waitForTimeout(120); };
  // a way of ruling: wait until the opposition is `hi` tall, crack down until `lo`; in the last quiet do `endgame(info)`
  const rule = async (pg, hi, lo, endgame, stopAtLast) => { for (let n = 0; n < 80; n++) { const I = await info(pg); if (I.phase !== 'turn') break; if (I.last) { if (stopAtLast) break; await tap(pg, endgame(I)); continue; } await tap(pg, I.x >= hi ? (I.opts.includes('press:' + lo) ? 'press:' + lo : 'out') : 'wait'); } };
  const verdictText = pg => pg.evaluate(() => document.getElementById('end').innerText.replace(/\n+/g, ' | '));

  // A: safe dice. Wait to about 18, crack down until 5; in the last quiet wait until the roof is at 12, then finish them.
  let pg = await open('safe'); await shot(pg, 'start'); await pg.click('#bStart'); await pg.waitForTimeout(250); await shot(pg, 'brief-record', true); await st(pg, 'A brief 1');
  await pg.click('[data-act=brief2]'); await pg.waitForTimeout(150); await shot(pg, 'brief-deal', true); await pg.click('[data-act=start]'); await pg.waitForTimeout(200); await shot(pg, 'turn-first', true); await st(pg, 'A first card');
  await tap(pg, 'wait'); await st(pg, 'A after one wait'); await tap(pg, 'wait'); await shot(pg, 'turn-tall', true); await st(pg, 'A at about 18');
  await tap(pg, 'press:0.05'); await shot(pg, 'turn-after-crackdown', true); await st(pg, 'A after the crackdown'); await tap(pg, 'out'); await st(pg, 'A a crackdown on a small opposition');
  await pg.click('#play [data-open=help]'); await pg.waitForTimeout(150); await shot(pg, 'help', true); await pg.click('#help [data-close]'); await pg.waitForTimeout(150);
  await rule(pg, 0.17, 0.05, null, true); await shot(pg, 'last-decision', true); await st(pg, 'A last decision');
  await tap(pg, 'wait'); await tap(pg, 'wait'); await shot(pg, 'last-decision-later', true); await st(pg, 'A last decision, a year on');
  await rule(pg, 0.17, 0.05, I => I.K <= 0.12 ? 'finish' : 'wait'); await shot(pg, 'finale'); await st(pg, 'A finale');
  await pg.click('[data-act=verdict]'); await pg.waitForTimeout(300); await shot(pg, 'end-full', true); log.push('A verdict: ' + await verdictText(pg));
  await pg.click('#end [data-open=about]'); await pg.waitForTimeout(150); await shot(pg, 'about', true); await pg.close();
  // B: toppled on the seventh roll, while only ever waiting
  pg = await open('doom7'); await pg.click('#bStart'); await start(pg); await rule(pg, 9, 0.05, () => 'wait');
  await shot(pg, 'toppled'); await st(pg, 'B toppled'); await pg.click('[data-act=verdict]'); await pg.waitForTimeout(300); await shot(pg, 'end-toppled-full', true); log.push('B verdict: ' + await verdictText(pg)); await pg.close();
  // C: safe dice, patient and thorough, then let it be at once; then the other police, finishing at once
  pg = await open('safe'); await pg.click('#bStart'); await start(pg); await rule(pg, 0.24, 'deep', () => 'letbe'); await st(pg, 'C finale');
  await pg.click('[data-act=verdict]'); await pg.waitForTimeout(300); await shot(pg, 'end-let-be-full', true); log.push('C verdict: ' + await verdictText(pg));
  for (const e of ['dull', 'sharp']) { await pg.click('[data-eyes=' + e + ']'); await start(pg); await rule(pg, 0.17, e === 'dull' ? 0.1 : 0.05, null, true); await st(pg, 'D ' + e + ' last decision'); await tap(pg, 'finish');
    await pg.click('[data-act=verdict]'); await pg.waitForTimeout(300); await shot(pg, 'end-' + e + '-full', true); log.push('D ' + e + ' verdict: ' + (await verdictText(pg)).slice(0, 1500)); }
  await pg.close();
  // E: honest dice, 40 games with random choices: no errors, and a tally
  let fell = 0, reached = 0, taps = 0; pg = await open('1', 400);
  for (let i = 0; i < 40; i++) { await pg.evaluate(i => { location.hash = '#seed=' + (i + 1) + '&fast=400'; }, i); await pg.reload(); await pg.waitForTimeout(120); await pg.click('#bStart'); await start(pg); let seen = false;
    for (let n = 0; n < 120; n++) { const I = await info(pg); if (I.phase !== 'turn') break; if (I.last) seen = true; const all = await pg.$$('#card .opt:not([disabled])'); await all[Math.floor(Math.random() * all.length)].click(); taps++; await settle(pg); }
    if (seen) reached++; if ((await info(pg)).phase === 'toppled') fell++; await pg.click('[data-act=verdict]'); await pg.waitForTimeout(60); }
  log.push('E 40 random games with honest dice: toppled ' + fell + ', reached the last decision ' + reached + ', taps per game ' + (taps / 40).toFixed(1)); await pg.close();
  log.push('page errors: ' + (errs.length ? errs.join(' ; ') : 'none'));
  fs.writeFileSync('session-log.txt', log.join('\n') + '\n'); await b.close(); console.log(log.map(l => l.slice(0, 1300)).join('\n'));
})().catch(e => { console.error(e); process.exit(1); });
