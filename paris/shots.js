// Drives the built HTML through headless Chromium at phone width: a whole session, screenshots of every screen, console errors,
// horizontal-scroll check, help opened mid-play and returned from. Usage: node shots.js [seed] [plan e.g. 7,5,9] [niece] [tag]
var { chromium } = require('playwright'); var path = require('path');
var seed = +(process.argv[2] || 17), plan = (process.argv[3] || '7,5,9').split(',').map(Number), niece = process.argv[4] || 'cooks', tag = process.argv[5] || '';
var log = [];
function out(s) { log.push(s); console.log(s); }
(async function () {
  var browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2 });
  var errors = [];
  page.on('pageerror', function (e) { errors.push('pageerror: ' + e.message); });
  page.on('console', function (m) { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  var file = 'file://' + path.resolve(__dirname, 'the-ones-that-opened.html') + '?seed=' + seed;
  await page.goto(file); await page.waitForTimeout(400);
  async function shot(name, full) { await page.screenshot({ path: path.join(__dirname, 'screenshot-' + name + (tag ? '-' + tag : '') + '.png'), fullPage: !!full }); }
  async function noHScroll(name) { var w = await page.evaluate(function () { return [document.documentElement.scrollWidth, document.documentElement.clientWidth]; }); if (w[0] > w[1]) out('HSCROLL on ' + name + ': ' + w.join('>')); }
  async function text(sel) { return (await page.locator(sel).innerText()).replace(/\s+/g, ' ').trim(); }
  await shot('start'); await noHScroll('start');
  out('START: ' + await text('#s-start .body'));
  await page.click('#b-help-start'); await page.waitForTimeout(200); await shot('help', true); await page.click('#b-help-back'); await page.waitForTimeout(200);
  await page.click('#b-play'); await page.waitForTimeout(400);
  for (var i = 0; i < plan.length; i++) {
    var y = i + 1;
    await shot('year' + y + '-guide'); await noHScroll('year' + y);
    out('\nYEAR ' + y + ' PLAN SCREEN: ' + await text('#y-do') + ' | ' + await text('#y-rule') + ' | ' + await text('#y-line') + ' | ' + await text('#y-byline'));
    await page.click('#y-guide .col[data-v="' + plan[i] + '"]'); await page.waitForTimeout(250);
    out('  tapped ' + plan[i] + ': ' + await text('#y-do') + ' | ' + await text('#y-status'));
    await shot('year' + y + '-tapped');
    if (i === 0) { await page.click('#s-year .q'); await page.waitForTimeout(200); await page.click('#b-help-back'); await page.waitForTimeout(200); out('  (help opened and closed mid-play; back on ' + await page.evaluate(function () { return window.__game().cur; }) + ', tap kept: ' + await page.evaluate(function () { return window.__game().t; }) + ')'); }
    await page.click('#b-sign'); await page.waitForTimeout(2300);
    await shot('year' + y + '-first');
    out('  first restaurant: ' + await text('#y-dice'));
    await page.waitForSelector('#b-why:not(.hidden)', { timeout: 15000 }); await page.waitForTimeout(300);
    await shot('year' + y + '-result'); await shot('year' + y + '-result-full', true); await noHScroll('year' + y + ' result');
    out('  RESULT: ' + await text('#y-do') + ' | ' + await text('#y-result') + ' | ' + await text('#y-status'));
    await page.click('#b-why'); await page.waitForTimeout(300);
    await shot('year' + y + '-reveal'); await shot('year' + y + '-reveal-full', true); await noHScroll('reveal ' + y);
    out('  REVEAL: ' + await text('#rv-head') + ' | ' + await text('#rv-do') + ' | ' + await text('#rv-voice'));
    await page.click('#b-next'); await page.waitForTimeout(300);
  }
  await shot('niece'); await noHScroll('niece');
  out('\nNIECE: ' + await text('#s-niece .body'));
  await page.click('[data-niece="' + niece + '"]'); await page.waitForTimeout(400);
  await shot('niece-result'); await shot('niece-result-full', true); await noHScroll('niece result');
  out('  HER YEAR: ' + await text('#n-do') + ' | ' + await text('#n-result') + ' | ' + await text('#n-voice'));
  await page.click('#b-verdict'); await page.waitForTimeout(400);
  await shot('end'); await shot('end-full', true); await noHScroll('end');
  out('\nEND: ' + await text('#e-verd') + '\n' + await text('#e-entries') + '\n' + await text('#e-truthline') + '\n' + await text('#e-paper'));
  await page.click('#b-about-end'); await page.waitForTimeout(300); await shot('about', true); await page.click('#b-about-back'); await page.waitForTimeout(200);
  out('\nback from about on: ' + await page.evaluate(function () { return window.__game().cur; }));
  await page.click('#b-again'); await page.waitForTimeout(400);
  out('play again -> ' + await page.evaluate(function () { return window.__game().cur + ' year ' + window.__game().yearIdx; }));
  out('\nERRORS: ' + (errors.length ? errors.join('\n') : 'none'));
  await browser.close();
  require('fs').writeFileSync(path.join(__dirname, 'session-log' + (tag ? '-' + tag : '') + '.txt'), log.join('\n'));
})();
