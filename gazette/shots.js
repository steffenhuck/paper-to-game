// Drives the built HTML through headless Chromium at phone width. Usage: node shots.js [seed] [sandy pattern e.g. 0111] [weekend 0/1] [cove 0/1] [tag]
var { chromium } = require('playwright'), path = require('path'), fs = require('fs');
var seed = +(process.argv[2] || 17), pat = process.argv[3] || '0000', wk = (process.argv[4] || '0') === '1', cv = (process.argv[5] || '1') === '1', tag = process.argv[6] || '', log = [];
function out(s) { log.push(s); console.log(s); }
(async function () {
  var browser = await chromium.launch(), page = await browser.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2 }), errors = [];
  page.on('pageerror', function (e) { errors.push('pageerror: ' + e.message); });
  page.on('console', function (m) { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  await page.goto('file://' + path.resolve(__dirname, 'the-clever-chart.html') + '?seed=' + seed); await page.waitForTimeout(500);
  async function shot(n, full) { await page.screenshot({ path: path.join(__dirname, 'screenshot-' + n + (tag ? '-' + tag : '') + '.png'), fullPage: !!full });
    var w = await page.evaluate(function () { return [document.documentElement.scrollWidth, document.documentElement.clientWidth]; }); if (w[0] > w[1]) out('HSCROLL on ' + n); }
  async function text(sel) { return (await page.locator(sel).innerText()).replace(/\s+/g, ' ').trim(); }
  await shot('start'); out('START: ' + await text('#s-start'));
  await page.click('#b-help-start'); await shot('help', true); out('\nHELP: ' + await text('#s-help')); await page.click('#b-help-back');
  await page.click('#b-start'); await page.waitForTimeout(200); await shot('intro-sandy'); out('\nINTRO: ' + await text('#s-intro'));
  var choices = [pat.split('').map(function (b) { return b === '1'; }), [wk], [cv]];
  for (var a = 0; a < 3; a++) {
    if (a > 0) { await shot('intro-' + ['sandy', 'pebble', 'cove'][a]); out('\nINTRO: ' + await text('#s-intro')); }
    await page.click('#b-intro-go'); await page.waitForTimeout(200);
    for (var k = 0; k < choices[a].length; k++) {
      var c = choices[a][k];
      out('\nDECIDE (' + await text('#play-top') + '): ' + await text('#gaz'));
      if (a === 0 && k === 0) await shot('decide-blank');
      await page.click(c ? '#t-yes' : '#t-no'); await page.waitForTimeout(150);
      out('  after tap: ' + await text('#gaz') + ' | button: ' + await text('#b-run'));
      if (a === 0 && k === 0) { await shot('decide-chart-' + (c ? 'yes' : 'no')); await page.click('#b-help-play'); await shot('help-midplay'); await page.click('#b-help-back'); await page.waitForTimeout(100); out('  back from help -> ' + await page.evaluate(function () { return window.__game().cur; })); }
      if (a === 0 && k === 1) await shot('decide-day26');
      if (a === 2) await shot('decide-cove');
      await page.click('#b-run'); await page.waitForTimeout(1800);
      if (a === 0 && k === 0) await shot('running');
      out('  RUNNING: ' + await text('#play-top'));
      await page.click('#b-skip'); await page.waitForTimeout(200);
      out('  REST (' + await text('#play-top') + '): ' + await text('#result') + ' | next: ' + await text('#b-next'));
      if (a === 0 && (k === 0 || k === 3)) await shot('rest-' + (k === 0 ? 'day25' : 'day600'), true);
      if (a === 2) await shot('rest-cove', true);
      await page.click('#b-next'); await page.waitForTimeout(200);
    }
  }
  await shot('end'); await shot('end-full', true); out('\nEND: ' + await text('#s-end'));
  await page.click('#b-about-end'); await shot('about', true); await page.click('#b-about-back');
  await page.click('#b-again'); await page.waitForTimeout(200); out('\nplay again -> ' + await page.evaluate(function () { return window.__game().cur; }));
  out('ERRORS: ' + (errors.length ? errors.join('\n') : 'none'));
  await browser.close(); fs.writeFileSync(path.join(__dirname, 'session-log' + (tag ? '-' + tag : '') + '.txt'), log.join('\n'));
})().catch(function (e) { console.error(e); process.exit(1); });
