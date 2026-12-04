// Play it in numbers (SKILL.md section 5): ways of playing against the model, exact expectations.
var M=require('./mechanism.js'), C=M.CONFIG;
function pct(x){ return (100*x).toFixed(1)+'%'; }
console.log('thresholds K (second / first), q='+C.Q+', r='+C.R);
for(var n of [3,10,12,40,50]) console.log('  n='+n+': '+M.threshold(n,C.Q,C.R,'second')+' / '+M.threshold(n,C.Q,C.R,'first'));
console.log('\nposterior that the place is good, by what the player sees (others in equilibrium):');
for(var nt of C.NIGHTS){ var n=C.STREETS[nt.street].n, K=M.threshold(n); console.log('  '+nt.name.padEnd(22)+' n='+String(n).padStart(2)+' K='+K+' T='+String(nt.T).padStart(2)+' tip='+(nt.tip?'good':'bad ')+'  P(good)='+pct(M.posterior(n,nt.T,nt.tip))+'  paper says: '+(M.paperSays(n,nt.T,nt.tip)?'go in':'walk on')); }
console.log('\nmore posteriors, n=12 and n=40, by T, bad tip then good tip:');
for(var n2 of [12,40]){ var K2=M.threshold(n2), row0='  n='+n2+' bad : ', row1='  n='+n2+' good: '; for(var T=0;T<=Math.min(n2,16);T++){ row0+=T+':'+Math.round(100*M.posterior(n2,T,0))+' '; row1+=T+':'+Math.round(100*M.posterior(n2,T,1))+' '; } console.log(row0+' (K='+K2+')'); console.log(row1); }
console.log('\nways of playing: expected share of nights with a correct decision (feast or dodged), exact');
console.log('  '.padEnd(46)+'n=12    n=40    n=400   summer of '+C.SUMMER+' nights (n=40)');
for(var k in M.POLICIES){ var p=M.POLICIES[k]; var a=M.expectedCorrect(p.f,12), b=M.expectedCorrect(p.f,40), c=M.expectedCorrect(p.f,400); console.log('  '+p.label.padEnd(44)+pct(a).padEnd(8)+pct(b).padEnd(8)+pct(c).padEnd(8)+(b*C.SUMMER).toFixed(1)); }
console.log('\nmistake probability, paper model (simulated) vs canonical full-history model, n=12, 200k nights');
console.log('  aggregate (paper): '+pct(M.aggMistake(12,C.Q,C.R,200000)));
console.log('  full history, tie -> own signal: '+pct(M.bhwMistake(12,C.Q,C.R,'signal',200000)));
console.log('  full history, tie -> predecessor: '+pct(M.bhwMistake(12,C.Q,C.R,'predecessor',200000)));
console.log('  1-q = '+pct(1-C.Q)+'  (Prop. 4: the large-n mistake rate; Prop. 5: aggregate lies between the two tie-break rules)');
