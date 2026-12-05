// Drives the built HTML through headless Chromium at phone width. Usage: node shots.js [seed] [thresholds e.g. 7,5,9] [tag]
// The thresholds are a way of playing: in year i, open on the first site that scores at least that much.
var { chromium } = require('playwright'), path = require('path');
var seed = +(process.argv[2] || 17), plan = (process.argv[3] || '7,5,9').split(',').map(Number), tag = process.argv[4] || '', log = [];
function out(s) { log.push(s); console.log(s); }
(async function () {
  var browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2 }), errors = [];
  page.on('pageerror', function (e) { errors.push('pageerror: ' + e.message); });
  await page.goto('file://' + path.resolve(__dirname, 'the-ones-that-opened.html') + '?seed=' + seed); await page.waitForTimeout(400);
  async function shot(n) { await page.screenshot({ path: path.join(__dirname, 'screenshot-' + n + (tag ? '-' + tag : '') + '.png'), fullPage: true });
    var w = await page.evaluate(function () { return [document.documentElement.scrollWidth, document.documentElement.clientWidth]; }); if (w[0] > w[1]) out('HSCROLL on ' + n); }
  async function text(sel) { return (await page.locator(sel).innerText()).replace(/\s+/g, ' ').trim(); }
  await page.fill('#n-start input', 'Chez Margot'); await shot('start'); out('START: ' + await text('#s-start .body'));
  await page.click('#b-help-start'); await shot('help'); out('HELP: ' + await text('#s-help .body')); await page.click('#b-help-back');
  await page.click('#b-play'); await page.waitForTimeout(200); await shot('intro'); out('INTRO: ' + await text('#s-intro .body')); await page.click('#b-go'); await page.waitForTimeout(300);
  for (var i = 0; i < 9; i++) {
    var first = true;
    for (;;) {
      var st = await page.evaluate(function () { var y = window.__game().year; return { s: y.sites[y.at], at: y.at }; });
      out('\nY' + (i + 1) + ' SITE ' + (st.at + 1) + ': ' + await text('#s-year .body'));
      if (first) { if (i % 3 === 0 || i === 1) await shot('year' + (i + 1) + '-site'); first = false; }
      if (st.s >= plan[Math.floor(i / 3)]) { await page.click('#b-open'); await page.waitForSelector('#b-why:not(.hidden)', { timeout: 15000 }); break; }
      await page.click('#b-pass'); await page.waitForTimeout(150);
      if (await page.evaluate(function () { return window.__game().year.done; })) break;
    }
    if (i === 0) await shot('year1-result'); out('  RESULT: ' + await text('#s-year .body'));
    await page.click('#b-why'); await page.waitForTimeout(250);
    var cur = await page.evaluate(function () { return window.__game().cur; });
    if (cur === 's-end') break;
    if (cur === 's-reveal') { await shot('reveal-after-year' + (i + 1)); out('  REVEAL: ' + await text('#s-reveal .body')); await page.click('#b-next'); await page.waitForTimeout(250); cur = await page.evaluate(function () { return window.__game().cur; }); }
    if (cur === 's-name') { out('  NAME: ' + await text('#s-name .body')); await shot('name'); await page.click('#n-again .chip:nth-child(2)'); await page.click('#b-named'); await page.waitForTimeout(250); }
  }
  await shot('end'); out('\nEND: ' + await text('#s-end .body'));
  await page.click('#b-about-end'); await shot('about'); await page.click('#b-about-back');
  await page.click('#b-again'); await page.waitForTimeout(300); out('\nplay again -> ' + await page.evaluate(function () { return window.__game().cur; }));
  out('ERRORS: ' + (errors.length ? errors.join('\n') : 'none'));
  await browser.close(); require('fs').writeFileSync(path.join(__dirname, 'session-log' + (tag ? '-' + tag : '') + '.txt'), log.join('\n'));
})();
