const { chromium } = require('playwright');
const fs = require('fs');
const dir = '/tmp/claude-0/s/263322800409/scratchpad/coldread/';
const cmdFile = dir + 'cmd.txt', outFile = dir + 'out.txt';
async function dump(p) {
  const txt = await p.evaluate(() => document.body.innerText);
  const btns = await p.$$eval('button, [role=button], input, select', els => els.filter(e => e.offsetParent !== null).map(e => `<${e.tagName.toLowerCase()} id="${e.id}" class="${e.className}" ${e.disabled?'DISABLED':''}> "${(e.innerText||e.value||'').trim().replace(/\n/g,' / ')}"`));
  return '=== SCREEN ===\n' + txt + '\n=== BUTTONS ===\n' + btns.join('\n') + '\n';
}
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 380, height: 700 }, deviceScaleFactor: 1 });
  await p.goto('file:///home/user/paper-to-game/truel/three-guns-one-strongbox.html');
  await p.waitForTimeout(800);
  fs.writeFileSync(outFile, await dump(p));
  let n = 0;
  while (true) {
    await new Promise(r => setTimeout(r, 300));
    if (!fs.existsSync(cmdFile)) continue;
    const cmd = fs.readFileSync(cmdFile, 'utf8').trim();
    fs.unlinkSync(cmdFile);
    if (cmd === 'quit') break;
    let out = '';
    try {
      const [op, ...rest] = cmd.split(' ');
      const arg = rest.join(' ');
      if (op === 'click') { await p.click(arg); const wait = /fire/i.test(arg) ? 3200 : 500; await p.waitForTimeout(wait); }
      else if (op === 'clicktext') { await p.click(`text=${arg}`); await p.waitForTimeout(500); }
      else if (op === 'wait') { await p.waitForTimeout(+arg); }
      else if (op === 'shot') { n++; await p.screenshot({ path: dir + arg, fullPage: true }); out += 'shot saved\n'; }
      else if (op === 'eval') { out += JSON.stringify(await p.evaluate(arg)) + '\n'; }
    } catch (e) { out += 'ERR ' + e.message + '\n'; }
    fs.writeFileSync(outFile, out + await dump(p));
  }
  await b.close();
})();
