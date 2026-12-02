// Drives the built game in a headless browser at phone size: fixed dice (#seed=...), one tap per decision.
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
    return { phase: G.phase, t: +S.t.toFixed(1), x: +S.x.toFixed(3), K: +S.K.toFixed(3), yr: r('yr').textContent + ' ' + r('qq').textContent, tre: r('tre').textContent, said: r('said').innerText, card: r('card').innerText.replace(/\n+/g, ' | '), sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight, cvH: Math.round(r('cv').getBoundingClientRect().height) }; }); log.push(tag + ' ' + JSON.stringify(s)); return s; };
  const shot = (pg, n, full) => pg.screenshot({ path: 'screenshot-' + n + '.png', fullPage: !!full });
  const settle = pg => pg.waitForFunction(() => window.__game.g().phase !== 'anim', null, { timeout: 60000 }).then(() => pg.waitForTimeout(120));
  const pick = async (pg, i) => { await pg.click('#card .opt[data-i="' + i + '"]'); await settle(pg); };
  const phase = pg => pg.evaluate(() => window.__game.g().phase);
  const verdictText = pg => pg.evaluate(() => document.getElementById('end').innerText.replace(/\n+/g, ' | '));

  // A: safe dice, the middle choices, then "wait, then crack down"
  let pg = await open('safe'); await shot(pg, 'start'); await pg.click('#bStart'); await pg.waitForTimeout(250); await shot(pg, 'brief-record', true); await st(pg, 'A brief 1');
  await pg.click('[data-act=brief2]'); await pg.waitForTimeout(150); await shot(pg, 'brief-deal', true); await st(pg, 'A brief 2');
  await pg.click('[data-act=start]'); await pg.waitForTimeout(200); await shot(pg, 'round-grow'); await st(pg, 'A first card');
  await pg.click('#card .opt[data-i="1"]'); await pg.waitForTimeout(250); await shot(pg, 'move-playing'); await settle(pg); await shot(pg, 'round-press'); await st(pg, 'A press card');
  await pick(pg, 1); await st(pg, 'A round 2');
  await pg.click('#play [data-open=help]'); await pg.waitForTimeout(150); await shot(pg, 'help', true); await pg.click('#help [data-close]'); await pg.waitForTimeout(150);
  for (let n = 0; n < 12 && (await phase(pg)) !== 'last'; n++) await pick(pg, 1);
  await shot(pg, 'last-decision', true); await st(pg, 'A last decision');
  const nRoads = await pg.evaluate(() => document.querySelectorAll('#card .opt').length); await pick(pg, nRoads - 1); await shot(pg, 'finale'); await st(pg, 'A finale');
  await pg.click('[data-act=verdict]'); await pg.waitForTimeout(300); await shot(pg, 'end-full', true); log.push('A verdict: ' + await verdictText(pg));
  await pg.click('#end [data-open=about]'); await pg.waitForTimeout(150); await shot(pg, 'about', true); await pg.close();
  // B: toppled on the seventh roll
  pg = await open('doom7'); await pg.click('#bStart'); await pg.click('[data-act=brief2]'); await pg.click('[data-act=start]');
  for (let n = 0; n < 12 && (await phase(pg)) !== 'toppled'; n++) await pick(pg, 2);
  await shot(pg, 'toppled'); await st(pg, 'B toppled'); await pg.click('[data-act=verdict]'); await pg.waitForTimeout(300); await shot(pg, 'end-toppled-full', true); log.push('B verdict: ' + await verdictText(pg)); await pg.close();
  // C: safe dice, patient and thorough, then let it be; then the other police
  pg = await open('safe'); await pg.click('#bStart'); await pg.click('[data-act=brief2]'); await pg.click('[data-act=start]');
  for (let n = 0; n < 12 && (await phase(pg)) !== 'last'; n++) { const all = await pg.$$('#card .opt:not([disabled])'); await all[all.length - 1].click(); await settle(pg); } await st(pg, 'C last decision'); await pick(pg, 0); await st(pg, 'C finale');
  await pg.click('[data-act=verdict]'); await pg.waitForTimeout(300); await shot(pg, 'end-let-be-full', true); log.push('C verdict: ' + await verdictText(pg));
  for (const e of ['dull', 'sharp']) { await pg.click('[data-eyes=' + e + ']'); await pg.click('[data-act=brief2]'); await pg.click('[data-act=start]'); await st(pg, 'D ' + e + ' first card');
    for (let n = 0; n < 14 && (await phase(pg)) !== 'last'; n++) await pick(pg, 1); await st(pg, 'D ' + e + ' last decision'); await pick(pg, 1); await pg.click('[data-act=verdict]'); await pg.waitForTimeout(300);
    await shot(pg, 'end-' + e + '-full', true); log.push('D ' + e + ' verdict: ' + (await verdictText(pg)).slice(0, 1500)); }
  await pg.close();
  // E: honest dice, 40 games with random choices: no errors, and a tally
  let fell = 0, reached = 0; pg = await open('1', 400);
  for (let i = 0; i < 40; i++) { await pg.evaluate(i => { location.hash = '#seed=' + (i + 1) + '&fast=400'; }, i); await pg.reload(); await pg.waitForTimeout(120); await pg.click('#bStart'); await pg.click('[data-act=brief2]'); await pg.click('[data-act=start]');
    for (let n = 0; n < 40; n++) { const ph = await phase(pg); if (ph === 'toppled' || ph === 'done') break; if (ph === 'last') reached++; const k = await pg.evaluate(() => document.querySelectorAll('#card .opt:not([disabled])').length); const all = await pg.$$('#card .opt:not([disabled])'); await all[Math.floor(Math.random() * k)].click(); await settle(pg); }
    if ((await phase(pg)) === 'toppled') fell++; await pg.click('[data-act=verdict]'); await pg.waitForTimeout(60); }
  log.push('E 40 random games with honest dice: toppled ' + fell + ', reached the last decision ' + reached); await pg.close();
  log.push('page errors: ' + (errs.length ? errs.join(' ; ') : 'none'));
  fs.writeFileSync('session-log.txt', log.join('\n') + '\n'); await b.close(); console.log(log.map(l => l.slice(0, 1100)).join('\n'));
})().catch(e => { console.error(e); process.exit(1); });
