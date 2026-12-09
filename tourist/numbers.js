// Play it in numbers (SKILL.md section 5): ways of playing against the model, exact expectations.
var M=require('./mechanism.js'), C=M.CONFIG;
function pct(x){ return (100*x).toFixed(1)+'%'; }
console.log('thresholds K (second / first), q='+M.Q_DEFAULT+', r='+C.R);
for(var n of [3,10,12,40,50]) console.log('  n='+n+': '+M.threshold(n,M.Q_DEFAULT,C.R,'second')+' / '+M.threshold(n,M.Q_DEFAULT,C.R,'first'));
console.log('\nposterior that the place is good, by what the player sees (others in equilibrium):');
console.log('  thresholds K (heads needed before a bad tip goes in), by street and tip quality:');
for(var tq of C.TIPS){ var row='  tips '+tq.words.padEnd(20); for(var sk in C.STREETS){ var nn=C.STREETS[sk].n, KK=M.threshold(nn,tq.q); row+='  '+sk+' (n='+nn+'): K='+KK+' ('+pct(KK/nn)+' of the street, 1-q='+pct(1-tq.q)+')'; } console.log(row); }
console.log('  three sample games (kind/street/q/T/K/tip/truth):');
for(var sd of [1,2,3]){ var g=M.makeGame(sd); console.log('  seed '+sd+': '+g.nights.map(function(nt){return nt.kind+'/'+nt.street+'/q'+nt.q+'/T'+nt.T+'/K'+nt.K+'/'+(nt.tip?'good':'bad')+'/'+(nt.state?'GOOD':'BAD');}).join('  ')); }
console.log('\nmore posteriors, n=12 and n=40, by T, bad tip then good tip:');
for(var n2 of [12,40]){ var K2=M.threshold(n2), row0='  n='+n2+' bad : ', row1='  n='+n2+' good: '; for(var T=0;T<=Math.min(n2,16);T++){ row0+=T+':'+Math.round(100*M.posterior(n2,T,0))+' '; row1+=T+':'+Math.round(100*M.posterior(n2,T,1))+' '; } console.log(row0+' (K='+K2+')'); console.log(row1); }
console.log('\nways of playing: expected share of nights with a correct decision (feast or dodged), exact');
console.log('  '.padEnd(46)+'n=12    n=40    n=400   summer of '+C.SUMMER+' nights (n=40)');
for(var k in M.POLICIES){ var p=M.POLICIES[k]; var a=M.expectedCorrect(p.f,12), b=M.expectedCorrect(p.f,40), c=M.expectedCorrect(p.f,400); console.log('  '+p.label.padEnd(44)+pct(a).padEnd(8)+pct(b).padEnd(8)+pct(c).padEnd(8)+(b*C.SUMMER).toFixed(1)); }
console.log('\nmistake probability, paper model (simulated) vs canonical full-history model, n=12, 200k nights');
console.log('  aggregate (paper): '+pct(M.aggMistake(12,M.Q_DEFAULT,C.R,200000)));
console.log('  full history, tie -> own signal: '+pct(M.bhwMistake(12,M.Q_DEFAULT,C.R,'signal',200000)));
console.log('  full history, tie -> predecessor: '+pct(M.bhwMistake(12,M.Q_DEFAULT,C.R,'predecessor',200000)));
console.log('  1-q = '+pct(1-M.Q_DEFAULT)+'  (Prop. 4: the large-n mistake rate; Prop. 5: aggregate lies between the two tie-break rules)');
