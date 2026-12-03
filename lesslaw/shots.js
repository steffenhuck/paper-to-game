// Drives the built HTML through headless Chromium at phone width; screenshots every screen; plays a full session.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 1, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const url = 'file://' + path.resolve(__dirname, 'court-days.html') + '?seed=7';
  await page.goto(url);
  await page.waitForTimeout(400);
  const shot = async (name, full) => { await page.screenshot({ path: `screenshot-${name}.png`, fullPage: !!full }); };
  const noHScroll = async () => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1);
  const log = [];
  await shot('start'); await shot('start-full', true);
  log.push('start: hscroll-ok=' + await noHScroll());
  await page.click('#btn-help-start'); await page.waitForTimeout(200); await shot('help', true);
  await page.click('#btn-help-back'); await page.waitForTimeout(200);
  await page.click('#btn-about-start'); await page.waitForTimeout(200); await shot('about', true);
  await page.click('#btn-about-back'); await page.waitForTimeout(200);
  await page.click('#btn-start'); await page.waitForTimeout(300);
  await shot('season1-set-0'); await shot('season1-set-0-full', true);
  log.push('play: hscroll-ok=' + await noHScroll());
  // a plausible first-time strategy: 5, 0, 8, 4, 0, 8
  const plan = [5, 0, 8, 4, 0, 8];
  for (let s = 0; s < plan.length; s++) {
    // set days by tapping the tile
    if (plan[s] > 0) await page.click(`#days .day[data-d="${plan[s]}"]`); else await page.click('#btn-shut');
    await page.waitForTimeout(150);
    const cl = await page.textContent('#courtline');
    log.push(`season ${s + 1}: set ${plan[s]} -> "${cl.trim()}"`);
    if (s === 0) { await shot('season1-set-5'); await shot('season1-set-5-full', true); }
    if (s === 1) {
      // open help mid-play and come back
      await page.click('#btn-help-play'); await page.waitForTimeout(150);
      const onHelp = await page.$eval('#help', el => el.classList.contains('on'));
      await page.click('#btn-help-back'); await page.waitForTimeout(150);
      const backOnPlay = await page.$eval('#play', el => el.classList.contains('on'));
      const stillSet = await page.textContent('#courtline');
      log.push(`help mid-play: onHelp=${onHelp} backOnPlay=${backOnPlay} courtline kept="${stillSet.trim().slice(0, 40)}"`);
    }
    // step one: open the season; it stops at "See who earned more"
    await page.click('#btn-open');
    if (s === 0) { await page.waitForTimeout(600); await shot('season1-owners'); await page.waitForTimeout(1100); await shot('season1-builders'); await page.waitForTimeout(1600); await shot('season1-cases'); }
    await page.waitForSelector('#btn-earn', { state: 'visible', timeout: 20000 });
    await page.waitForTimeout(300);
    const markers = await page.$$eval('#days .day', ds => ds.map(d => d.querySelectorAll('.mk').length + (d.classList.contains('lit') ? 'L' : 'u')).join(' '));
    const caughtMk = await page.$$eval('#days .day', ds => ds.filter(d => d.querySelector('.mk.caught') && !d.classList.contains('lit')).length + ds.filter(d => d.querySelector('.mk:not(.caught)') && d.classList.contains('lit')).length);
    log.push(`  markers per day (L=lit,u=unlit): ${markers}; misplaced=${caughtMk}`);
    await shot(`season${s + 1}-played`); await shot(`season${s + 1}-played-full`, true);
    const ledger1 = await page.$$eval('#ledger p', ps => ps.map(p => p.innerText));
    log.push('  step one ledger: ' + ledger1.join(' | '));
    const nextHidden = await page.$eval('#btn-next', el => el.style.display === 'none');
    log.push('  step two not started: next-hidden=' + nextHidden + ' lines=' + ledger1.length);
    // step two: see who earned more
    await page.click('#btn-earn');
    if (s === 0) { await page.waitForTimeout(500); await shot('season1-averages'); await page.waitForTimeout(1300); await shot('season1-flip'); }
    await page.waitForSelector('#btn-next', { state: 'visible', timeout: 15000 });
    await page.waitForTimeout(300);
    const ledger = await page.$$eval('#ledger p', ps => ps.map(p => p.innerText));
    log.push('  step two ledger: ' + ledger.slice(ledger1.length).join(' | '));
    await shot(`season${s + 1}-done`); await shot(`season${s + 1}-done-full`, true);
    await page.click('#btn-next');
    await page.waitForTimeout(300);
  }
  await page.waitForSelector('#end.on');
  await shot('end'); await shot('end-full', true);
  log.push('end: hscroll-ok=' + await noHScroll());
  const verdict = await page.$eval('#verdict', el => el.innerText);
  const road = await page.$eval('#yourroad', el => el.innerText);
  log.push('verdict: ' + verdict.replace(/\n/g, ' / '));
  log.push('road: ' + road.replace(/\n/g, ' / '));
  // retry
  await page.click('#btn-again'); await page.waitForTimeout(300);
  const again = await page.$eval('#play', el => el.classList.contains('on'));
  const where = await page.textContent('#where');
  log.push(`retry: onPlay=${again} where="${where}"`);
  // a second quick session: dark road, with a 'full' button and tapping the last lit tile to put it out
  await page.click('#btn-full'); await page.waitForTimeout(100);
  log.push('full button: ' + (await page.textContent('#courtline')).trim());
  await page.click('#days .day[data-d="8"]'); await page.waitForTimeout(100);
  log.push('tap 8: ' + (await page.textContent('#courtline')).trim());
  await page.click('#days .day[data-d="8"]'); await page.waitForTimeout(100);
  log.push('tap 8 again (put out): ' + (await page.textContent('#courtline')).trim());
  // words that must not appear on any screen
  const banned = await page.evaluate(() => { const t = document.body.innerText.toLowerCase(); return ['card', ' red ', 'black'].filter(w => t.includes(w)); });
  log.push('banned words on screen now: ' + (banned.length ? banned.join(',') : 'none'));
  log.push('errors: ' + (errors.length ? errors.join('; ') : 'none'));
  require('fs').writeFileSync('session-log.txt', log.join('\n') + '\n');
  console.log(log.join('\n'));
  await browser.close();
})();
