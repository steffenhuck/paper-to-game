// Plays one whole evening in a headless browser at phone width: node session-test.js <absolute path to the html> [seed] [hold|move|moveall]. Fails loudly on page errors or horizontal scroll.
const { chromium } = require('playwright'); const path=require('path'), fs=require('fs');
const file=process.argv[2], seed=process.argv[3]||'4242', mode=process.argv[4]||'pulled', out=process.argv[5]||path.join(__dirname,'session-shots');
fs.mkdirSync(out,{recursive:true});
(async()=>{
  const b=await chromium.launch(); const ctx=await b.newContext({viewport:{width:380,height:700},deviceScaleFactor:1.5,hasTouch:true});
  const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); p.on('console',m=>{if(m.type()==='error'&&!/Failed to load resource/.test(m.text()))errs.push(m.text())});
  await p.goto('file://'+file+'#s='+seed); await p.waitForTimeout(400); await p.screenshot({path:out+'/00-start.png',fullPage:true});
  console.log('start H', await p.evaluate(()=>document.documentElement.scrollHeight));
  await p.click('#begin'); let maxH=0, shots={};
  for(let i=0;i<24;i++){
    await p.waitForFunction(n=>document.querySelector('#where').textContent.startsWith('Question '+n+' '),i+1); await p.waitForTimeout(720);
    const s=await p.evaluate(()=>({h:document.documentElement.scrollHeight,sw:document.documentElement.scrollWidth,tag:document.querySelector('#tag').textContent,txt:document.querySelector('#stage').innerText.replace(/\n+/g,' | '),rem:!!document.querySelector('.rem'),was:(document.querySelector('.ans.was')||{dataset:{}}).dataset.v}));
    maxH=Math.max(maxH,s.h); if(s.sw>380)errs.push('hscroll '+i);
    const kind=s.tag==='This one again'?(s.rem?'again-rem':'again-plain'):s.tag==='What is true?'?'fact':'moral';
    if(!shots[kind]||(kind==='again-rem'&&s.h>shots[kind])){shots[kind]=s.h;await p.screenshot({path:out+'/card-'+kind+'.png',fullPage:true});}
    if(i<3||kind.startsWith('again')) console.log((i+1)+' ['+kind+' H='+s.h+'] '+s.txt.slice(0,kind.startsWith('again')?900:160));
    if(i===10){await p.click('#play .q');await p.waitForTimeout(150);await p.screenshot({path:out+'/help.png',fullPage:true});await p.click('#help [data-close]');console.log('help returned:',await p.isVisible('#play'),await p.textContent('#where'));}
    let v;
    if(kind==='fact') v=3; else if(kind==='moral') v=(i%3===0)?5:(i%3===1?4:2);
    else { const was=3; v=was; if(s.txt.indexOf('Earlier you said')>=0||s.was)errs.push('earlier answer shown '+i); if(mode==='pulled'&&kind==='again-rem'){ v = was + (await p.evaluate(()=>{const g=null;return 0;})); const dir=await p.evaluate(()=>window.__dir?window.__dir():0); v=was; } if(mode==='move'&&kind==='again-rem') v=Math.min(5,was+1); if(mode==='moveall') v=Math.max(1,was-1); }
    await p.click('.ans[data-v="'+v+'"]');
  }
  await p.waitForSelector('#end.on'); await p.waitForTimeout(300); await p.screenshot({path:out+'/end-'+mode+'.png',fullPage:true});
  console.log('\nmax card H',maxH,'\n[END]\n'+await p.evaluate(()=>document.querySelector('#end').innerText));
  await p.click('#end [data-show="about"]'); await p.waitForTimeout(150); await p.screenshot({path:out+'/about.png',fullPage:true}); await p.click('#about [data-close]'); console.log('about returned:',await p.isVisible('#end'));
  await p.click('#again'); await p.waitForTimeout(400); console.log('again → play:',await p.isVisible('#play'),await p.textContent('#where'));
  console.log(errs.length?'ERRORS '+errs.join('\n'):'no errors, no horizontal scroll'); await b.close();
})();
