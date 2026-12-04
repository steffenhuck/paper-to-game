// Drives the built HTML through headless Chromium at phone width: a full week with a plausible strategy, the help page opened mid-play,
// the request answered, the reckoning, a replay. Screenshots along the way; fails on console errors or horizontal scroll at 380 px.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const plan = (process.argv[2] || '10,5,3,2,3,3,3').split(',').map(Number);
  const answer = process.argv[3] || 'no';
  const tag = process.argv[4] || '';
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto('file://' + path.resolve('pay-at-sundown.html') + '?deal=4242');
  await page.waitForTimeout(300);
  const shot = (n) => page.screenshot({ path: `screenshot-${n}.png`, fullPage: false });
  const full = (n) => page.screenshot({ path: `screenshot-${n}.png`, fullPage: true });
  const log = [];
  const say = (s) => { log.push(s); console.log(s); };
  const noHScroll = async (where) => {
    const w = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    if (w[0] > w[1]) errors.push('horizontal scroll at ' + where + ': ' + w.join('>'));
  };
  await shot('start'); await noHScroll('start');
  say('START: ' + (await page.locator('#s-start').innerText()).replace(/\s+/g, ' ').slice(0, 400));
  await page.click('#b-help-start'); await page.waitForTimeout(200); await full('help'); await page.click('#b-help-close');
  await page.click('#b-about-start'); await page.waitForTimeout(200); await full('about'); await page.click('#b-about-close');
  await page.click('#b-start'); await page.waitForTimeout(300);
  for (let day = 1; day <= plan.length; day++) {
    if (day === 5) {
      await page.waitForSelector('#o-ask:not(.hidden)');
      await shot('day5-request'); await noHScroll('request');
      say('DAY 5 REQUEST: ' + (await page.locator('#o-ask').innerText()).replace(/\s+/g, ' '));
      await page.click(answer === 'yes' ? '#b-yes' : '#b-no');
      await page.waitForTimeout(200);
    }
    await page.waitForSelector('#s-play:not(.hidden)');
    const k = plan[day - 1];
    // flip k cards: tap the first k cards in order (tapping a dime card raises the count)
    for (let i = 0; i < k; i++) await page.click(`#cards .cardb:nth-child(${i + 1})`);
    await page.waitForTimeout(150);
    if (day === 1 || day === 3) { await shot(`day${day}-morning${tag}`); await noHScroll('morning ' + day); }
    say(`DAY ${day} MORNING: ` + (await page.locator('#dayline').innerText()) + ' | ' + (await page.locator('#doline').innerText()) + ' | ' + (await page.locator('#sumline').innerText()) + ' | tags: ' + (await page.locator('#t-k').innerText()) + ' / ' + (await page.locator('#t-avg').innerText()));
    if (day === 2) { await page.click('#b-help-play'); await page.waitForTimeout(150); await page.click('#b-help-close'); say('  (help opened and closed mid-play; still on day ' + (await page.locator('#dayline').innerText()) + ')'); }
    await page.click('#b-main');
    await page.waitForTimeout(1600);
    if (day === 1 || day === 3 || day === 5) await shot(`day${day}-picking${tag}`);
    await page.waitForFunction(() => document.querySelector('#b-main').textContent.indexOf('Sundown') === 0 && !document.querySelector('#b-main').disabled, null, { timeout: 15000 });
    say(`  NOON: ${await page.locator('#doline').innerText()} | ${await page.locator('#mcap').innerText()} | bubbles: ` + (await page.locator('#crew .bubble').allInnerTexts()).join(' / '));
    if (day === 1 || day === 3) { await shot(`day${day}-noon${tag}`); await noHScroll('noon ' + day); }
    await page.click('#b-main');
    await page.waitForFunction(() => !document.querySelector('#voice').classList.contains('hidden') && !document.querySelector('#b-main').disabled, null, { timeout: 15000 });
    await page.waitForTimeout(300);
    await full(`day${day}-sundown${tag}`); await noHScroll('sundown ' + day);
    say(`  SUNDOWN: ${await page.locator('#doline').innerText()} | ` + (await page.locator('#voice').innerText()).replace(/\s+/g, ' ') + ' | ' + (await page.locator('#costtag').innerText()).replace(/\s+/g, ' ') + ' | ' + (await page.locator('#weekline').innerText()));
    await page.click('#b-main');
    await page.waitForTimeout(400);
  }
  await page.waitForSelector('#s-end:not(.hidden)');
  await shot(`end-top${tag}`); await full(`end${tag}`); await noHScroll('end');
  say('END: ' + (await page.locator('#s-end').innerText()).replace(/\s+/g, ' '));
  await page.click('#b-again'); await page.waitForTimeout(300);
  say('REPLAY: ' + (await page.locator('#dayline').innerText()) + ' | ' + (await page.locator('#weekline').innerText()) + ' | k tag ' + (await page.locator('#t-k').innerText()));
  await browser.close();
  require('fs').writeFileSync(`session-log${tag}.txt`, log.join('\n') + '\n\nconsole errors: ' + (errors.length ? errors.join('\n') : 'none') + '\n');
  if (errors.length) { console.log('ERRORS:', errors); process.exit(1); }
  console.log('session ok, no console errors, no horizontal scroll');
})();
