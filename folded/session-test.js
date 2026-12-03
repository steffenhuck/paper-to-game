// Full session in headless Chromium at phone width: the opener (look / don't look), six days with a plausible strategy,
// help opened mid-play and returned from, the verdict, About, a second week; screenshots along the way; no errors; no
// horizontal scroll at 380 px. Run: node session-test.js
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 380, height: 740 }, deviceScaleFactor: 1 });
  const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const file = 'file://' + path.resolve(__dirname, 'the-folded-card.html');
  const log = []; const say = s => { log.push(s); console.log(s); };
  const shot = (n, full = true) => page.screenshot({ path: path.join(__dirname, 'screenshot-' + n + '.png'), fullPage: full });
  const hscroll = () => page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  const check = async where => { if (await hscroll()) say('HORIZONTAL SCROLL at ' + where); };
  await page.goto(file + '?seed=2026'); await page.waitForTimeout(700);
  await shot('start'); await shot('view-start', false); await check('start');
  // help from the start screen and back
  await page.click('#b-help-start'); await page.waitForTimeout(200); await shot('help'); await page.click('#b-help-close'); await page.waitForTimeout(150);
  await page.click('#b-sit'); await page.waitForTimeout(300); await shot('sit-card'); await check('sit');
  await page.click('#b-nolook'); await page.waitForTimeout(300); await shot('sit-type');
  for (let i = 0; i < 12; i++) { await page.evaluate(() => window.__act.tapRight()); await page.waitForTimeout(120); }
  await shot('sit-typing');
  await page.evaluate(() => window.__act.finishOpener()); await page.waitForTimeout(400); await shot('sit-done'); await check('sit-done');
  await page.click('#b-run'); await page.waitForTimeout(300);
  await shot('mon-empty'); await shot('view-mon-empty', false); await check('play');
  const plan = ['fixed100', 'fixed55', 'shown', 'sealed', 'sealed', 'ask'];
  const dn = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  for (let d = 0; d < 6; d++) {
    if (d === 1) { await page.click('#b-help-play'); await page.waitForTimeout(200); await page.click('#b-help-close'); await page.waitForTimeout(150);
      const on = await page.evaluate(() => document.querySelector('.screen.on').id); if (on !== 's-play') say('help did not return to play'); }
    const id = plan[d]; const b = await page.evaluate(id => window.MECH.board(id), id);
    if (b.kind === 'card') { await page.evaluate(() => window.__act.pick('card')); await page.waitForTimeout(150); if (d === 2) await shot('wed-card-touched'); }
    await page.evaluate(id => window.__act.pick(id), id); await page.waitForTimeout(150);
    await shot(dn[d] + '-set'); if (d === 0) await shot('view-mon-set', false);
    const dis = await page.$eval('#b-open', b => b.disabled); if (dis) say('open disabled after choosing, day ' + (d + 1));
    await page.click('#b-open'); await page.waitForTimeout(2500); await shot(dn[d] + '-running'); if (d === 0) await shot('view-mon-running', false);
    await page.waitForFunction(() => document.getElementById('result').style.display === 'block', null, { timeout: 15000 }); await page.waitForTimeout(900);
    await shot(dn[d] + '-result'); if (d === 3) await shot('view-thu-result', false); await check('result ' + (d + 1));
    const st = await page.evaluate(() => window.__act.state().rec);
    say('day ' + (d + 1) + ' ' + st.boardId + ': ' + Math.round(st.perHead) + ' a desk, kept ' + Math.round(st.kept) + (st.cardRed !== null ? ', card ' + (st.cardRed ? 'RED' : 'BLACK') : '') + (st.askers !== null ? ', askers ' + st.askers : ''));
    await page.click('#b-next'); await page.waitForTimeout(400);
  }
  const on = await page.evaluate(() => document.querySelector('.screen.on').id); if (on !== 's-end') say('not on end screen after six days: ' + on);
  await shot('end'); await shot('view-end', false); await check('end');
  say('verdict: ' + await page.evaluate(() => document.getElementById('v-total').textContent + ' ' + document.getElementById('v-best').textContent + ' ' + document.getElementById('v-did').textContent));
  await page.click('#b-about-end'); await page.waitForTimeout(200); await shot('about'); await page.click('#b-about-close'); await page.waitForTimeout(150);
  const on2 = await page.evaluate(() => document.querySelector('.screen.on').id); if (on2 !== 's-end') say('about did not return to end');
  // a second week: run again, sealed every day
  await page.click('#b-again'); await page.waitForTimeout(300);
  const on3 = await page.evaluate(() => document.querySelector('.screen.on').id); if (on3 !== 's-play') say('run again did not reach play: ' + on3);
  for (let d = 0; d < 6; d++) { await page.evaluate(() => window.__act.pick('card')); await page.evaluate(() => window.__act.pick('sealed')); await page.click('#b-open'); await page.waitForFunction(() => document.getElementById('result').style.display === 'block', null, { timeout: 15000 }); await page.waitForTimeout(300); await page.click('#b-next'); await page.waitForTimeout(200); }
  say('second week verdict: ' + await page.evaluate(() => document.getElementById('v-total').textContent + ' ' + document.getElementById('v-did').textContent));
  await shot('end-sealed-week');
  // the opener with a look, on another seed
  await page.goto(file + '?seed=77'); await page.waitForTimeout(400); await page.click('#b-sit'); await page.click('#b-look'); await page.waitForTimeout(300); await shot('sit-looked');
  say(errors.length ? 'ERRORS: ' + errors.join(' | ') : 'no console errors');
  require('fs').writeFileSync(path.join(__dirname, 'session-log.txt'), log.join('\n') + '\n');
  await browser.close();
})();
