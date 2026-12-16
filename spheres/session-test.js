// Drives the built game in a headless browser at phone width: a full session with a plausible stranger's strategy,
// help opened and closed mid-play, a second game that runs out of keys, screenshots along the way.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => { if (m.type() === 'error' && !/gc\.zgo|goatcounter|net::/i.test(m.text())) errors.push(m.text()); });
  await page.route(/gc\.zgo\.at/, r => r.abort());
  const url = 'file://' + path.resolve(__dirname, 'the-clockwork-couple.html') + '?fast';
  const log = s => console.log(s);
  const shot = async n => { await page.screenshot({ path: path.join(__dirname, 'screenshot-' + n + '.png'), fullPage: false }); };
  const noScroll = async where => { const w = await page.evaluate(() => document.documentElement.scrollWidth); if (w > 380) errors.push('horizontal scroll at ' + where + ': ' + w); };
  const said = async () => (await page.locator('#said').innerText()).replace(/\n+/g, ' | ').slice(0, 900);
  const stop = (k, v) => page.click(`.stop[data-k="${k}"][data-v="${v}"]`);
  const wind = async () => { await page.click('#wind'); await page.waitForSelector('#next'); };
  const fits = async where => { const b = await page.evaluate(() => { const r = document.getElementById('wind').getBoundingClientRect(); return r.bottom + window.scrollY; }); log(`   [layout] key button bottom at ${Math.round(b)} px (${where})`); if (b > 700) errors.push('key button below 700 px at ' + where + ': ' + b); };

  await page.goto(url); await shot('start'); await noScroll('start');
  log('START: ' + (await page.locator('.aim').innerText()));
  await page.click('#go'); await shot('record-1'); await page.screenshot({ path: path.join(__dirname, 'screenshot-record-1-full.png'), fullPage: true }); await noScroll('record 1');
  log('RECORD 1: ' + (await page.locator('#record .big').innerText()));
  await page.click('#rec-go'); await shot('bench-demo');
  await page.click('#demo'); await page.waitForSelector('#next'); await shot('bench-demo-result');
  log('FREE KEY: ' + await said());
  await page.click('#next'); await shot('bench-page1-set'); await fits('page 1'); await noScroll('bench');
  // a stranger: leans FIX one stop to him first
  await stop('fix', 1); await shot('bench-page1-preview');
  log('READOUT fix: ' + (await page.locator('[data-rd="fix"]').innerText()));
  await wind(); await shot('bench-page1-miss'); log('KEY 1 (fix one stop): ' + await said());
  await page.click('#next');
  await page.click('#bench [data-open="help"]'); await shot('help'); await page.click('#help [data-close="help"]');
  await stop('fix', 2); await wind(); await shot('bench-page1-solved'); log('KEY 2 (fix two stops): ' + await said());
  await page.click('#next'); await shot('record-2'); await page.screenshot({ path: path.join(__dirname, 'screenshot-record-2-full.png'), fullPage: true }); await noScroll('record 2');
  await page.click('#rec-go'); await shot('bench-page2-set'); await fits('page 2');
  await wind(); await shot('bench-page2-miss'); log('KEY 3 (kitchen open): ' + await said());
  await page.click('#next');
  await page.click('.tab[data-tab="custom"]'); await stop('cook', -1); await stop('clean', -1); await shot('bench-page2-custom');
  log('READOUT cook (custom): ' + (await page.locator('[data-rd="cook"]').innerText()));
  await page.click('.tab[data-tab="experience"]'); await stop('shop', -1);
  await wind(); await shot('bench-page2-solved'); log('KEY 4 (kitchen closed): ' + await said());
  await page.click('#next'); await shot('record-3'); await page.screenshot({ path: path.join(__dirname, 'screenshot-record-3-full.png'), fullPage: true }); await noScroll('record 3');
  await page.click('#rec-go'); await shot('bench-page3-set'); await fits('page 3');
  for (const k of ['cook', 'clean', 'shop', 'fix']) await page.click(`[data-baby="${k}"]`);
  await shot('bench-page3-ticked');
  await wind(); await shot('bench-page3-miss'); log('KEY 5 (baby adds to all four): ' + await said());
  await page.click('#next'); await page.click('[data-baby="fix"]');
  await wind(); await shot('bench-page3-solved'); log('KEY 6 (baby adds to daily three): ' + await said());
  await page.click('#next'); await shot('end-solved'); await noScroll('end');
  await page.screenshot({ path: path.join(__dirname, 'screenshot-end-solved-full.png'), fullPage: true });
  log('VERDICT: ' + (await page.locator('#verdict').innerText()));
  log('END TEXT: ' + (await page.locator('#end').innerText()).replace(/\n+/g, ' | ').slice(0, 2600));
  await page.click('#end [data-open="about"]'); await shot('about'); await page.click('#about [data-close="about"]');
  // second game: never touches the kitchen, runs out of keys on page 2
  await page.click('#again'); await page.click('#go'); await page.click('#rec-go'); await page.click('#demo'); await page.waitForSelector('#next'); await page.click('#next');
  await stop('fix', 2); await wind(); await page.click('#next'); await page.click('#rec-go');
  let guard = 0;
  while (guard++ < 12) { await wind(); const t = await page.locator('#next').innerText(); await page.click('#next'); if (/house/i.test(t)) break; }
  await shot('end-out-of-keys');
  await page.screenshot({ path: path.join(__dirname, 'screenshot-end-out-of-keys-full.png'), fullPage: true });
  log('VERDICT 2: ' + (await page.locator('#verdict').innerText()));
  // third game: nothing between them, ever
  await page.click('#again'); await page.click('#go'); await page.click('#rec-go'); await page.click('#demo'); await page.waitForSelector('#next'); await page.click('#next');
  guard = 0; while (guard++ < 12) { await wind(); const t = await page.locator('#next').innerText(); await page.click('#next'); if (/house/i.test(t)) break; }
  await shot('end-blank'); log('VERDICT 3: ' + (await page.locator('#verdict').innerText()));
  log(errors.length ? 'ERRORS: ' + errors.join(' || ') : 'no page errors, no horizontal scroll at 380 px');
  await browser.close(); process.exit(errors.length ? 1 : 0);
})();
