// Full browser session: two games, help mid-play, retry with same regulars. node session-test.js > session-log.txt
var { chromium } = require('playwright'); var path = require('path');
var M = require('./mechanism.js');
(async () => {
  var browser = await chromium.launch(); var page = await browser.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 1 });
  var errors = []; page.on('pageerror', e => errors.push(String(e))); page.on('console', m => { if (m.type() === 'error' && !/ERR_TUNNEL|goatcounter/.test(m.text())) errors.push(m.text()); });
  var log = (s) => console.log(s);
  var url = 'file://' + path.resolve('the-no-thanks-box.html') + '#v=7';
  await page.goto(url); await page.waitForTimeout(300);
  var seed;
  var widthOK = async (where) => { var sw = await page.evaluate(() => document.documentElement.scrollWidth); if (sw > 380) log('HORIZONTAL SCROLL at ' + where + ': ' + sw); };
  async function season(signIdx, boxIdx, help) {
    if (help) { await page.click('#b-help1'); await page.waitForTimeout(150); await widthOK('help'); await page.click('#b-help-back'); await page.waitForTimeout(150); }
    var disabledBefore = await page.$eval('#b-open', b => b.disabled);
    await page.click('#signs button:nth-child(' + signIdx + ')'); await page.click('#buttons button:nth-child(' + boxIdx + ')');
    var disabledAfter = await page.$eval('#b-open', b => b.disabled);
    log('  open-button disabled before/after painting: ' + disabledBefore + '/' + disabledAfter);
    await page.click('#b-open'); await page.waitForSelector('#b-next:not(.hidden)', { timeout: 40000 });
    var big = await page.$eval('#rest-big', e => e.textContent); var tally = await page.$eval('#tally', e => e.textContent); var jar = await page.$eval('#jaramt', e => e.textContent);
    log('  ' + big + ' | ' + tally + ' | jar ' + jar); await widthOK('rest');
    await page.click('#b-next'); await page.waitForTimeout(200);
  }
  async function game(plan, label) {
    log(label);
    for (var t = 0; t < plan.length; t++) { await season(plan[t][0], plan[t][1], t === 1); }
    var after = await page.$eval('#after-text', e => e.textContent); log('  after: ' + after);
    await page.click('#b-verdict'); await page.waitForTimeout(300);
    var v = await page.$eval('#verdict', e => e.textContent); var ej = await page.$eval('#end-jar', e => e.textContent); var ep = await page.$eval('#end-plan', e => e.textContent);
    log('  verdict: ' + v); log('  ' + ej); log('  ' + ep); await widthOK('end');
  }
  // game 1: plain £10 twice, then box with £10 three times
  await page.click('#b-start'); await page.waitForTimeout(200);
  seed = await page.evaluate(() => NTB.state().seed); log('seed ' + seed);
  await game([[4,1],[4,1],[4,2],[4,2],[4,2]], 'GAME 1 (seed ' + seed + '): plain 10, plain 10, box 10 x3');
  var L1 = M.runPlan(seed, [{ s1: 10, box: false }, { s1: 10, box: false }, { s1: 10, box: true }, { s1: 10, box: true }, { s1: 10, box: true }]).ledger;
  log('  mechanism ledger for same plan: jar ' + L1.jar + ' tour ' + L1.tour + ' screen/hatch/van ' + L1.atScreen + '/' + L1.atHatch + '/' + L1.atVan);
  // retry, same regulars
  await page.click('#b-same'); await page.waitForTimeout(200);
  var seed2 = await page.evaluate(() => NTB.state().seed); log('same-regulars seed ' + seed2 + (seed2 === seed ? ' (same)' : ' (DIFFERENT!)'));
  await game([[3,1],[3,1],[3,1],[3,1],[3,1]], 'GAME 2: plain 5 every season');
  var L2 = M.runPlan(seed, [1,2,3,4,5].map(() => ({ s1: 5, box: false }))).ledger;
  log('  mechanism ledger for same plan: jar ' + L2.jar + ' tour ' + L2.tour);
  // new regulars
  await page.click('#b-again'); await page.waitForTimeout(200);
  var seed3 = await page.evaluate(() => NTB.state().seed); log('new-regulars seed ' + seed3 + (seed3 !== seed ? ' (new)' : ' (SAME!)'));
  await game([[5,2],[5,2],[5,2],[5,2],[5,2]], 'GAME 3: box 20 every season');
  log('errors: ' + JSON.stringify(errors));
  await browser.close();
})();
