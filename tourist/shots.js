// Drives the built HTML through headless Chromium at phone width; screenshots every screen; checks console errors and horizontal scroll.
const { chromium } = require('playwright'); const path=require('path');
(async()=>{
  const policy=process.argv[2]||'crowd', tag=process.argv[3]||'';
  const pol={ crowd:(T,tip)=>T>=1, paper:null, tip:(T,tip)=>tip===1 }[policy];
  const browser=await chromium.launch(); const page=await browser.newPage({viewport:{width:380,height:700}, deviceScaleFactor:2});
  const errors=[]; page.on('pageerror',e=>errors.push(String(e))); page.on('console',m=>{ if(m.type()==='error') errors.push(m.text()); });
  await page.goto('file://'+path.resolve('the-hungry-tourist.html')+'#seed=7'); await page.waitForTimeout(400);
  const shot=async(n,full)=>{ await page.screenshot({path:'screenshot-'+n+tag+'.png', fullPage:!!full}); };
  const hscroll=async(n)=>{ const w=await page.evaluate(()=>document.documentElement.scrollWidth); if(w>380) console.log('HSCROLL on',n,w); };
  await shot('start'); await shot('start-full',true); await hscroll('start');
  const log=[]; log.push(await page.evaluate(()=>document.getElementById('s-start').innerText));
  await page.click('#b-start'); await page.waitForTimeout(300);
  for(let i=0;i<6;i++){
    await shot('night'+(i+1)+'-dark'); await hscroll('night'+(i+1));
    const txt=await page.evaluate(()=>document.getElementById('s-play').innerText); log.push('--- NIGHT '+(i+1)+' (before) ---\n'+txt);
    if(i===2){ await page.click('#b-help-play'); await page.waitForTimeout(200); await shot('help',true); await page.click('#b-help-close'); await page.waitForTimeout(200); }
    const T=parseInt((await page.evaluate(()=>document.getElementById('tag').textContent)).replace(/\D/g,'')||'0'), tip=(await page.evaluate(()=>document.getElementById('tiptext').innerHTML)).includes('polygon')?1:0;
    let goIn; if(policy==='paper'){ goIn = await page.evaluate((i)=>{ const nt=makeGame(7).nights[i]; return paperSays(nt.n,nt.T,nt.tip,nt.K); }, i); } else goIn=pol(T,tip);
    await page.click(goIn?'#b-in':'#b-walk'); await page.waitForTimeout(2600);
    await page.evaluate(()=>window.scrollTo(0,0)); await shot('night'+(i+1)+'-lit'); await shot('night'+(i+1)+'-lit-full',true); await hscroll('night'+(i+1)+'-lit');
    log.push('--- NIGHT '+(i+1)+' (after, '+(goIn?'GO IN':'WALK ON')+') ---\n'+await page.evaluate(()=>document.getElementById('s-play').innerText));
    await page.click('#b-next'); await page.waitForTimeout(300);
  }
  await page.waitForTimeout(1500); await shot('end'); await shot('end-full',true); await hscroll('end');
  log.push('--- END ---\n'+await page.evaluate(()=>document.getElementById('s-end').innerText));
  await page.click('#b-about-end'); await page.waitForTimeout(200); await shot('about',true); await page.click('#b-about-close');
  await page.click('#b-same'); await page.waitForTimeout(300); log.push('--- RETRY: '+await page.evaluate(()=>document.getElementById('h-night').textContent));
  require('fs').writeFileSync('session-log'+tag+'.txt', log.join('\n\n'));
  console.log('errors:', errors.length? errors : 'none'); await browser.close();
})();
