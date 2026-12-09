const M=require('./mechanism.js'); const C=M.CONFIG;
const S=C.SUNDAYS;
function plan(spec){return spec;}
const plans={
 'plain 5':Array(S).fill({s1:5,box:false}),
 'plain 10':Array(S).fill({s1:10,box:false}),
 'plain 20':Array(S).fill({s1:20,box:false}),
 'plain 50':Array(S).fill({s1:50,box:false}),
 'box all 10':Array(S).fill({s1:10,box:true}),
 'box all 20':Array(S).fill({s1:20,box:true}),
 'box all 5':Array(S).fill({s1:5,box:true}),
 'box all 50':Array(S).fill({s1:50,box:true}),
 '10 then box10 last3':[0,1,2,3,4].map(t=>t>=2?{s1:10,box:true}:{s1:10,box:false}),
 '10 then box20 last3':[0,1,2,3,4].map(t=>t>=2?{s1:20,box:true}:{s1:10,box:false}),
 '10 then box10 last2':[0,1,2,3,4].map(t=>t>=3?{s1:10,box:true}:{s1:10,box:false}),
 '10 then box10 last1':[0,1,2,3,4].map(t=>t>=4?{s1:10,box:true}:{s1:10,box:false}),
};
let fair=0, tried=0, seeds=[];
for(let s=1;seeds.length<300;s++){tried++; if(M.isFair(s)){seeds.push(s);}}
console.log('fair share', (seeds.length/tried).toFixed(2));
for(const [name,p] of Object.entries(plans)){
  let jar=0,tour=0,lost=0;
  for(const s of seeds){const L=M.runPlan(s,p).ledger; jar+=L.jar; tour+=L.tour?1:0; lost+=L.lost;}
  console.log(name.padEnd(22), 'jar',(jar/seeds.length).toFixed(0),'tour',(100*tour/seeds.length).toFixed(0)+'%','lost',(lost/seeds.length).toFixed(1));
}
// best plans distribution
const kc={}, bl=[];
for(const s of seeds){const b=M.bestPlans(s); kc[b.k]=(kc[b.k]||0)+1; bl.push(b.ledger.lost);}
console.log('best k dist',kc,'mean lost of best',(bl.reduce((a,b)=>a+b,0)/bl.length).toFixed(1));
// first-Sunday table
for(const s1 of C.SIGNS){for(const box of [false,true]){let g=0,gi=0,t=0;for(const s of seeds){const r=M.playSunday(M.newGame(s),s1,box);g+=r.gifts;gi+=r.nGivers;t+=r.nTick;}console.log('sign',s1,box?'box':'cont','gifts',(g/seeds.length).toFixed(0),'givers',(gi/seeds.length).toFixed(1),'ticks',(t/seeds.length).toFixed(1));}}
