// Screenshots of every screen at phone width, plus a full session driven through the real page.
// node shots.js [seed]  → screenshot-*.png and session-log.txt
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const seed = process.argv[2] || '4242';
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/gc.zgo.at|ERR_TUNNEL/.test(m.text())) errors.push('console: ' + m.text()); });
  const log = [];
  const say = s => { log.push(s); console.log(s); };
  const url = 'file://' + path.resolve(__dirname, 'seed-on-credit.html') + '#t' + seed;
  await page.goto(url);
  await page.waitForTimeout(300);
  const shot = async (name, full) => { await page.screenshot({ path: path.resolve(__dirname, 'screenshot-' + name + '.png'), fullPage: !!full }); };
  const text = async (sel) => (await page.locator(sel).innerText()).replace(/\s+/g, ' ').trim();
  const noHScroll = async () => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);

  await shot('start'); await shot('start-full', true);
  say('START: ' + await text('#s-start'));
  // help from the start screen
  await page.click('#b-help1'); await page.waitForTimeout(200); await shot('help', true); await page.click('#b-closehelp2'); await page.waitForTimeout(100);
  await page.click('#b-begin'); await page.waitForTimeout(300);

  const policy = { full: 0, half: 0.5, shut: 0.4 };    // the careful merchant; season 2 is lazy to see the rot once
  const setBar = async (v) => { await page.evaluate(v => { const el = document.getElementById('p-bar'); el.value = Math.round(v * 100); el.dispatchEvent(new Event('input', { bubbles: true })); }, v); };
  for (let s = 0; s < 9; s++) {
    const regime = await page.evaluate(() => window.__game.game.spring.regime);
    say('\n--- ' + await text('#p-where') + ' | ' + await text('#p-do') + ' | news: ' + await text('#p-news'));
    say('court: ' + await text('#p-courtline'));
    say('town: ' + await text('#p-townline'));
    say('preview at bottom: ' + await text('#p-preview'));
    if (s === 0) await shot('spring1');
    if (s === 1) await shot('spring2-news');
    if (s === 4) await shot('spring5-news');
    let bar = policy[regime];
    if (s === 1) bar = 0;                              // lazy once under the half court
    await setBar(bar);
    say('bar set to ' + bar + ' → ' + await text('#p-preview'));
    if (s === 1) await shot('spring2-bar0');
    if (s === 2) await shot('spring3-bar');
    if (s === 4) await shot('spring5-bar');
    if (!(await noHScroll())) say('!! horizontal scroll on spring ' + (s + 1));
    await page.click('#b-act');
    await page.waitForFunction(() => document.getElementById('b-act').textContent.trim() === 'Winter', null, { timeout: 8000 });
    say('HARVEST: ' + await text('#p-where') + ' | ' + await text('#p-do'));
    say('sum: ' + await text('#p-result'));
    if (s === 0) await shot('harvest1');
    if (s === 1) await shot('harvest2');
    if (s === 4) await shot('harvest5');
    if (s === 1) { await page.click('#b-help2'); await page.waitForTimeout(150); say('help opened mid-play; closing'); await page.click('#b-closehelp'); await page.waitForTimeout(100); }
    await page.click('#b-act');
    await page.waitForFunction(() => { const t = document.getElementById('b-act').textContent.trim(); return /^Spring \d/.test(t) || t === 'The books'; }, null, { timeout: 8000 });
    say('WINTER: ' + await text('#p-where') + ' | ' + await text('#p-do'));
    say('heads: ' + await text('#p-result'));
    say('town after: ' + await text('#p-townline') + ' | purse ' + await text('#p-purse'));
    if (s === 0) await shot('winter1');
    if (s === 1) await shot('winter2');
    if (s === 4) await shot('winter5');
    if (s === 8) await shot('winter9');
    await page.click('#b-act'); await page.waitForTimeout(300);
  }
  say('\n=== END ===');
  say(await text('#s-end'));
  await shot('end'); await shot('end-full', true);
  if (!(await noHScroll())) say('!! horizontal scroll on end');
  await page.click('#b-about2'); await page.waitForTimeout(200); await shot('about', true); await page.click('#b-closeabout2');
  // a retry: replay the same town, one season
  await page.click('#b-replay'); await page.waitForTimeout(300);
  say('\nREPLAY: ' + await text('#p-where') + ' | ' + await text('#p-townno'));
  await page.click('#b-act'); await page.waitForFunction(() => document.getElementById('b-act').textContent.trim() === 'Winter', null, { timeout: 8000 });
  say('replay harvest: ' + await text('#p-do'));
  say('\nerrors: ' + (errors.length ? errors.join('\n') : 'none'));
  fs.writeFileSync(path.resolve(__dirname, 'session-log.txt'), log.join('\n'));
  await browser.close();
  if (errors.length) process.exit(1);
})();
