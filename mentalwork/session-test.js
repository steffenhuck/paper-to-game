// Drives the built game through a full session at phone width, screenshots along the way, reports errors and overflow.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const log = [];
  const shot = async (name) => { await page.screenshot({ path: 'screenshot-' + name + '.png', fullPage: name.indexOf('full') >= 0 }); log.push('shot ' + name); };
  const overflow = async (name) => { const w = await page.evaluate(() => document.documentElement.scrollWidth); if (w > 380) log.push('HORIZONTAL OVERFLOW on ' + name + ': ' + w); };
  const text = async (sel) => (await page.locator(sel).innerText()).replace(/\s+/g, ' ').trim();
  await page.goto('file://' + path.resolve('the-mind-reader.html') + '#deck=42');
  await page.waitForTimeout(300);
  await shot('start'); await overflow('start');
  await page.click('[data-go="help"]'); await page.waitForTimeout(100); await shot('help-full'); await page.click('#helpback');
  await page.click('[data-go="about"]'); await page.waitForTimeout(100); await shot('about-full'); await page.click('#aboutback');
  await page.click('#begin'); await page.waitForTimeout(300);
  await shot('card1-empty'); await overflow('card1');
  const plan = [['gifts', 'meals', 'bills'], ['kidsclothes', 'birthdays', 'meals'], ['gifts', 'groceries', 'housework'], ['gifts', 'birthdays', 'meals'], ['appointments', 'groceries', 'repairs'], ['meals', 'housework', 'appointments'], ['tradespeople', 'bills', 'meals'], ['groceries', 'appointments', 'housework']];
  const tabOf = { gifts: 'leisure', birthdays: 'leisure', kidsclothes: 'children', housework: 'irregular', repairs: 'irregular', tradespeople: 'irregular', purchases: 'irregular' };
  for (let c = 0; c < 8; c++) {
    log.push('--- ' + await text('#where') + ' | ' + await text('#count') + ' | ' + await text('#tag'));
    for (let q = 0; q < 3; q++) {
      let id = plan[c][q];
      const tab = tabOf[id] || 'daily';
      if (await page.locator('[data-tab="' + tab + '"]').count() === 0 || await page.locator('[data-tab="' + tab + '"]').isDisabled()) { id = 'meals'; }
      else await page.click('[data-tab="' + tab + '"]');
      if (await page.locator('[data-task="' + id + '"]').isDisabled()) id = (await page.locator('.task:not([disabled])').first().getAttribute('data-task'));
      await page.click('[data-task="' + id + '"]'); await page.waitForTimeout(120);
      log.push('  ask ' + id + ' -> ' + await text('#bubbles') + ' | todo: ' + await text('#todo'));
      if (c === 0 && q === 0) await shot('card1-one-answer');
      if (c === 2 && q === 1) { await page.click('[data-tab="leisure"]'); await shot('card3-deck-with-bars'); }
      if (c === 4 && q === 0) await shot('card5-act2-deck');
    }
    await shot('card' + (c + 1) + '-declare'); await overflow('declare');
    // the player's call: the simple rule
    const bubbles = await text('#bubbles');
    const me = (bubbles.match(/Me\./g) || []).length, other = 3 - me;
    const call = me > other ? '#sayWife' : '#sayHusband';
    if (c === 1) { await page.click("#play .qbtn"); await page.waitForTimeout(100); log.push('  opened help mid-play, back to: '); await page.click('#helpback'); log.push('    ' + (await page.locator('.screen.on').getAttribute('id'))); }
    await page.click(call); await page.waitForTimeout(900);
    log.push('  said ' + call + ' -> ' + await text('#front'));
    await shot('card' + (c + 1) + '-turned-full'); await overflow('turned');
    await page.click('#nextbtn'); await page.waitForTimeout(200);
    if (c === 3) { await shot('heckle'); log.push('HECKLE: ' + await text('#heckle')); await page.click('#act2'); await page.waitForTimeout(200); }
  }
  await shot('end-full'); await overflow('end');
  log.push('END: ' + await text('#end'));
  // retry: another deck
  await page.click('#again'); await page.waitForTimeout(200);
  log.push('after Another deck: ' + await text('#where') + ' hash ' + await page.evaluate(() => location.hash));
  await browser.close();
  require('fs').writeFileSync('session-log.txt', log.join('\n') + '\n' + (errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no errors') + '\n');
  console.log(log.join('\n')); console.log(errors.length ? 'ERRORS:\n' + errors.join('\n') : 'no errors');
})();
