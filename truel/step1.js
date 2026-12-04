const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 1 });
  await p.goto('file:///home/user/paper-to-game/truel/three-guns-one-strongbox.html');
  await p.waitForTimeout(800);
  console.log('=== START SCREEN (body innerText) ===');
  console.log(await p.evaluate(() => document.body.innerText));
  console.log('=== VISIBLE BUTTONS ===');
  const btns = await p.$$eval('button, [role=button], a', els => els.filter(e => e.offsetParent !== null).map(e => `<${e.tagName.toLowerCase()} id="${e.id}" class="${e.className}"> "${e.innerText.trim()}"`));
  console.log(btns.join('\n'));
  await p.screenshot({ path: '/tmp/claude-0/s/263322800409/scratchpad/coldread/start.png' });
  await b.close();
})();
