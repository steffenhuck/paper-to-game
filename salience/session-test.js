// Plays one whole evening (two shows) in a headless browser at phone width.
// node session-test.js <absolute path to the html> [seed] [first|best|learn] [folder for screenshots]
// first: the first six cards of each hand in the hand's order; best: the best show both times; learn: first, then best.
// Fails loudly on page errors or horizontal scroll.
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs');
const file = process.argv[2], seed = process.argv[3] || '4242', mode = process.argv[4] || 'learn', out = process.argv[5] || path.join(__dirname, 'session-shots');
fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 1.5, hasTouch: true });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(m.text()); });
  const wide = async where => { const sw = await p.evaluate(() => document.documentElement.scrollWidth); if (sw > 380) errs.push('horizontal scroll on ' + where + ': ' + sw); };
  const text = sel => p.evaluate(s => document.querySelector(s).innerText.replace(/\n+/g, ' | '), sel);
  await p.goto('file://' + file + '#s=' + seed); await p.waitForTimeout(400); await p.screenshot({ path: out + '/start.png', fullPage: true }); await wide('start');
  console.log('[START] ' + await text('#start'));
  await p.click('#begin');
  for (let r = 0; r < 2; r++) {
    await p.waitForSelector('#plan.on'); await p.waitForTimeout(200); await wide('plan');
    console.log('\n[PLAN ' + (r + 1) + '] ' + (await text('#plan')).slice(0, 2600));
    if (r === 0) await p.screenshot({ path: out + '/plan-empty.png', fullPage: true });
    const useBest = mode === 'best' || (mode === 'learn' && r === 1);
    const ids = await p.evaluate(useBest => { const h = [...document.querySelectorAll('#handlist .hc')].map(x => x.getAttribute('data-id')); if (!useBest) return h.slice(0, 6); const g = M.newGame(+/s=(\d+)/.exec(location.hash)[1]); const hand = g.hands.find(hh => hh.some(c => c.id === h[0])); return M.best(hand).cards.map(c => c.id); }, useBest);
    for (const id of ids) await p.click('#handlist .hc[data-id="' + id + '"]');
    if (r === 0) { // exercise the controls: move the second card up and down again, take the last out and put it back
      await p.click('#order [data-up="1"]'); await p.click('#order [data-down="0"]'); await p.click('#order [data-out="5"]');
      console.log('after taking one out: ' + await text('#count')); await p.click('#handlist .hc[data-id="' + ids[5] + '"]');
      await p.click('#plan .q'); await p.waitForTimeout(150); await p.screenshot({ path: out + '/help.png', fullPage: true }); await p.click('#help [data-close]'); console.log('help returned to plan: ' + await p.isVisible('#plan'));
    }
    const order = await p.evaluate(() => [...document.querySelectorAll('#order .slot.full .kl')].map(x => x.innerText).join(' > ')); console.log('order: ' + order + ' || ' + await text('#count'));
    await p.screenshot({ path: out + '/plan-full-' + (r + 1) + '.png', fullPage: true }); await wide('plan full');
    await p.click('#onair');
    let maxH = 0;
    for (let i = 0; i < 6; i++) {
      await p.waitForFunction(n => document.querySelector('#airwhere').textContent.indexOf('question ' + n + ' ') >= 0, i + 1);
      await p.waitForFunction(() => !document.querySelector('#airnext').disabled); await p.waitForTimeout(900);
      const h = await p.evaluate(() => document.documentElement.scrollHeight); maxH = Math.max(maxH, h); await wide('air ' + i);
      console.log('[AIR ' + (r + 1) + '.' + (i + 1) + ' H=' + h + '] ' + await text('#air'));
      const why = await p.evaluate(() => document.querySelector('#gl') ? document.querySelector('#gl').style.transform : 'none');
      await p.screenshot({ path: out + '/air-' + (r + 1) + '-' + (i + 1) + '.png', fullPage: true }); if (why && why !== 'none' && why !== '') console.log('   stands moved: ' + why);
      await p.click('#airnext');
    }
    await p.waitForSelector('#roundend.on'); await p.waitForTimeout(200); await wide('roundend');
    console.log('max air H ' + maxH + '\n[AFTER SHOW ' + (r + 1) + '] ' + await text('#roundend'));
    await p.screenshot({ path: out + '/after-' + (r + 1) + '.png', fullPage: true });
    await p.click('#renext');
  }
  await p.waitForSelector('#end.on'); await p.waitForTimeout(300); await wide('end'); await p.screenshot({ path: out + '/end.png', fullPage: true });
  console.log('\n[END] ' + await text('#end'));
  await p.click('#end [data-show="about"]'); await p.waitForTimeout(150); await wide('about'); await p.screenshot({ path: out + '/about.png', fullPage: true }); await p.click('#about [data-close]'); console.log('about returned to end: ' + await p.isVisible('#end'));
  await p.click('#again'); await p.waitForTimeout(400); console.log('again → plan: ' + await p.isVisible('#plan') + ' ' + await p.textContent('#planwhere'));
  console.log(errs.length ? 'ERRORS ' + errs.join('\n') : 'no errors, no horizontal scroll'); await b.close();
})();
