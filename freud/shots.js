// Drives the built HTML through headless Chromium at phone width: a full session, help opened mid-play, screenshots, console errors, overflow.
// node shots.js > session-log.txt
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
  const url = 'file://' + path.resolve('freuds-waterworks.html') + '?seed=4821';
  await page.goto(url);
  await page.waitForTimeout(400);
  const log = [];
  async function shot(name) { await page.screenshot({ path: 'screenshot-' + name + '.png' }); const sw = await page.evaluate(() => document.documentElement.scrollWidth); log.push('[' + name + '] scrollWidth=' + sw + (sw > 380 ? '  <-- HORIZONTAL OVERFLOW' : '')); }
  async function text(sel) { return (await page.locator(sel).innerText()).replace(/\s+/g, ' ').trim(); }
  await shot('start');
  log.push('START: ' + await text('#start'));
  await page.click('#b-help0'); await page.waitForTimeout(150); await shot('help'); await page.click('#b-helpback');
  await page.click('#b-about0'); await page.waitForTimeout(150); await shot('about'); await page.click('#b-aboutback');
  await page.click('#b-play'); await page.waitForTimeout(300);
  // the plan: cautious in valley 1 (wall), then safe play, a gamble in valley 3, right in 4, safe in 5, mixed in 6
  const plan = [
    { holds: { mouth: 3 }, mills: [] },
    { holds: { eye: 2, grip: 1 }, mills: ['eye'] },
    { holds: { mouth: 2, swing: 1 }, mills: ['mouth'] },
    { holds: { grip: 0, swing: 1 }, mills: [] },
    { holds: { mouth: 3, grip: 3 }, mills: ['mouth'] },
    null
  ];
  for (let i = 0; i < 6; i++) {
    const v = await page.evaluate(() => { const G = window.__G; return Mechanism.valleyAt(G.i, G.seed); });
    log.push('\n=== valley ' + (i + 1) + ' ' + v.name + ' flows=' + JSON.stringify(v.flows) + ' river=' + v.river + ' mills=' + v.mills + ' fading=' + v.fading);
    await shot('v' + (i + 1) + '-settle-0');
    log.push('SETTLE SCREEN: ' + await text('#play'));
    let p = plan[i];
    if (!p) { // valley 6: hold each spring just enough for the narrow river, mill the biggest ponds
      p = { holds: {}, mills: [] };
      const ids = Object.keys(v.flows).filter(k => v.flows[k] > 0);
      ids.forEach(id => { const f = v.flows[id]; for (let h = 0; h <= f; h++) { const pass = f - h, arr = v.fading.indexOf(id) >= 0 ? Math.ceil(pass / 2) : pass; if (arr <= v.river[0]) { p.holds[id] = h; break; } } });
      const ponds = ids.filter(id => (p.holds[id] || 0) >= 2).sort((a, b) => p.holds[b] - p.holds[a]);
      p.mills = ponds.slice(0, v.mills);
    }
    for (const id of Object.keys(p.holds)) for (let k = 0; k < p.holds[id]; k++) { await page.click('button[data-act="plus"][data-id="' + id + '"]'); await page.waitForTimeout(60); }
    if (i === 0) { await shot('v1-settle-held'); }
    if (i === 1) { await page.click('#b-help1'); await page.waitForTimeout(100); log.push('HELP opened mid-play'); await page.click('#b-helpback'); await page.waitForTimeout(100); const still = await page.evaluate(() => JSON.stringify(window.__G.holds)); log.push('back from help, holds still ' + still); }
    for (const id of p.mills) { await page.click('button[data-act="mill"][data-id="' + id + '"]'); await page.waitForTimeout(60); }
    await shot('v' + (i + 1) + '-settle-set');
    log.push('CARDS SET: ' + await text('#cards'));
    await page.click("#b-years"); await page.waitForTimeout(2800);
    await shot('v' + (i + 1) + '-years');
    await page.screenshot({ path: 'screenshot-v' + (i + 1) + '-years-full.png', fullPage: true });
    log.push('YEARS: ' + await text('#report'));
    await page.click("#b-river"); await page.waitForTimeout(3200);
    await shot('v' + (i + 1) + '-river');
    await page.screenshot({ path: 'screenshot-v' + (i + 1) + '-river-full.png', fullPage: true });
    log.push('RIVER: ' + await text('#report2'));
    log.push('GROWN: ' + await text('#grown'));
    await page.click('#b-next'); await page.waitForTimeout(300);
  }
  await shot('end');
  await page.screenshot({ path: 'screenshot-end-full.png', fullPage: true });
  log.push('\nEND: ' + await text('#end1'));
  await page.click('#b-reveal'); await page.waitForTimeout(300);
  await shot('reveal');
  await page.screenshot({ path: 'screenshot-reveal-full.png', fullPage: true });
  log.push('\nREVEAL: ' + await text('#end2'));
  // retry
  await page.click('#b-again'); await page.waitForTimeout(300);
  log.push('RETRY: ' + await text('#topline') + ' holds=' + await page.evaluate(() => JSON.stringify(window.__G.holds)));
  log.push('\nERRORS: ' + (errors.length ? errors.join('\n') : 'none'));
  console.log(log.join('\n'));
  await browser.close();
})();
