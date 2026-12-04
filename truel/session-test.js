// Drives the built HTML through headless Chromium at phone width: five towns with a given plan, the help page opened mid-play,
// the reckoning, a replay. Screenshots along the way; fails on console errors or horizontal scroll at 380 px.
// usage: node session-test.js "5:0,4:0,0:1,0:1,6:0" tag seed   (glasses:aim per town; aim 0 = best shot, 1 = the other pro)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const plan = (process.argv[2] || '0:0,4:0,5:0,0:1,6:0').split(',').map(s => s.split(':').map(Number));
  const tag = process.argv[3] || '';
  const seed = process.argv[4] || '4242';
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto('file://' + path.resolve('three-guns-one-strongbox.html') + '?seed=' + seed);
  await page.waitForTimeout(400);
  const shot = (n) => page.screenshot({ path: `screenshot-${n}${tag}.png`, fullPage: false });
  const full = (n) => page.screenshot({ path: `screenshot-${n}${tag}.png`, fullPage: true });
  const say = (s) => console.log(s);
  const text = async (sel) => (await page.locator(sel).innerText()).replace(/\s+/g, ' ').trim();
  const noHScroll = async (where) => {
    const w = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    if (w[0] > w[1]) errors.push('horizontal scroll at ' + where + ': ' + w.join('>'));
  };
  await shot('start'); await noHScroll('start');
  say('START: ' + await text('#s-start'));
  await page.click('#b-help-start'); await page.waitForTimeout(200); await full('help'); await page.click('#b-help-close');
  await page.click('#b-about-start'); await page.waitForTimeout(200); await full('about'); await page.click('#b-about-close');
  await page.click('#b-start'); await page.waitForTimeout(300);
  for (let t = 0; t < plan.length; t++) {
    const [k, aim] = plan[t];
    await page.waitForSelector('#s-play:not(.hidden)');
    say(`\nTOWN ${t + 1} (pour): ` + await text('#s-play'));
    if (t === 0) { await shot('town1-pour'); await noHScroll('pour'); }
    if (k > 0) await page.click(`#glasses .glass:nth-child(${k})`);
    await page.click('#pro' + aim);
    await page.waitForTimeout(150);
    if (t === 0 || t === 1) await shot(`town${t + 1}-set`);
    if (t === 2) { await page.click('#b-help-play'); await page.waitForTimeout(200); await page.click('#b-help-close'); await page.waitForTimeout(100); }
    await page.click('#b-draw'); await page.waitForTimeout(500);
    await full(`town${t + 1}-reveal`); await noHScroll('reveal');
    say(`TOWN ${t + 1} (reveal): ` + await text('#reveal'));
    await page.click('#b-fire'); await page.waitForTimeout(2600);
    await full(`town${t + 1}-fire`); await noHScroll('fire');
    say(`TOWN ${t + 1} (result): ` + await text('#result') + ' | bag ' + await text('#bag'));
    await page.click('#b-next'); await page.waitForTimeout(300);
  }
  await page.waitForSelector('#s-end:not(.hidden)');
  await shot('end'); await full('end-full'); await noHScroll('end');
  say('\nEND: ' + await text('#s-end'));
  await page.click('#b-again'); await page.waitForTimeout(300);
  await page.waitForSelector('#s-play:not(.hidden)');
  say('\nREPLAY: ' + await text('#townN'));
  await browser.close();
  if (errors.length) { console.log('\nERRORS:\n' + errors.join('\n')); process.exit(1); }
  console.log('\nno console errors, no horizontal scroll');
})();
