// Calibration check: the mechanism against the paper's own numbers and propositions. `python3 build.py` refuses to build if any check fails.
var M=require('./mechanism.js'), C=M.CONFIG, fails=0, n_ok=0;
function check(name, ok, detail){ if(ok) n_ok++; else fails++; console.log((ok?'ok   ':'FAIL ')+name+(detail?'  ['+detail+']':'')); }
function pct(x){ return (100*x).toFixed(1)+'%'; }
console.log('The Hungry Tourist — calibration against Guarino, Harmgart & Huck (2011), q='+C.Q+', r='+C.R+'\n');

// 1. Section 4.1: n=3, r=1/2: q_ = q~ = 1/2, so for q>1/2 the unique pure equilibrium starts the cascade at T=2.
check('Section 4.1: n=3 threshold is 2 (both types)', M.threshold(3,C.Q,C.R,'first')===2 && M.threshold(3,C.Q,C.R,'second')===2, M.threshold(3,C.Q,C.R,'first')+'/'+M.threshold(3,C.Q,C.R,'second'));
// 2. Fig. 1 and text: n=50 gives 16 (first type, dashed) and 14 (second type, solid).
check('Fig. 1, n=50: first-type threshold 16', M.threshold(50,C.Q,C.R,'first')===16, String(M.threshold(50,C.Q,C.R,'first')));
check('Fig. 1, n=50: second-type threshold 14', M.threshold(50,C.Q,C.R,'second')===14, String(M.threshold(50,C.Q,C.R,'second')));
// 3. Text, n=10: "after 4 investments in the first type of equilibrium and after 5 in the second". The inequalities as printed give 4 and 4;
//    Fig. 1 and the text's own remark that the second type is weakly lower suggest the text's 4 and 5 are swapped or a typo. Checked loosely.
var t10f=M.threshold(10,C.Q,C.R,'first'), t10s=M.threshold(10,C.Q,C.R,'second');
check('Text, n=10: thresholds in {4,5}, second <= first', (t10f===4||t10f===5)&&(t10s===4||t10s===5)&&t10s<=t10f, t10f+'/'+t10s+' (paper text says 4 and 5)');
// 4. Lemma 5: thresholds weakly increasing in n.
var mono=true, prevF=0, prevS=0; for(var n=3;n<=60;n++){ var a=M.threshold(n,C.Q,C.R,'first'), b=M.threshold(n,C.Q,C.R,'second'); if(a<prevF||b<prevS) mono=false; prevF=a; prevS=b; }
check('Lemma 5: thresholds weakly increasing in n, n=3..60', mono);
// 5. Prop. 3 says T/n -> q(1-q) = 0.1875 at r=1/2. The Section 4.2 inequalities, which reproduce Fig. 1, do not go there: the ratio
//    falls monotonically toward 1-q = 0.25 (n=2000: 0.2545; n=5000: 0.2528), and the DP posterior of a bad-tip agent at the paper's
//    limit threshold is 1/4, not above 1/2, so q(1-q)n is not a threshold of the finite model. Recorded as a note for the authors; the game
//    runs the finite equilibrium. What is required: the ratio falls monotonically and stays above 1-q.
var lim=C.Q*(1-C.Q), ratios=[]; for(var n2 of [50,200,800,2000]) ratios.push(M.threshold(n2,C.Q,C.R,'second')/n2);
var falling = ratios[0]>ratios[1] && ratios[1]>ratios[2] && ratios[2]>ratios[3] && ratios[3]>1-C.Q;
check('Prop. 3 (note): T/n falls monotonically, toward 1-q='+(1-C.Q)+' rather than the stated q(1-q)='+lim+' (n=50..2000)', falling, ratios.map(function(x){return x.toFixed(4);}).join(' > '));
(function(){ var n=2000, Kl=Math.round(lim*n); var pl=M.posterior(n,Kl,0,undefined,undefined,Kl); check('Prop. 3 (note): at the stated limit threshold K='+Kl+' (n=2000) a bad-tip agent would not go in (posterior < 1/2), so the finite model does not reach it', pl<0.5, pct(pl)); })();
// 6. Lemma 3: after an empty room, follow the signal: posterior > 1/2 with a good tip, < 1/2 with a bad one. The margin vanishes like (1-q)^n, so n=400 is checked at float precision.
var l3=true; for(var n3 of [3,12,40]){ if(!(M.posterior(n3,0,1)>0.5 && M.posterior(n3,0,0)<0.5)) l3=false; } if(!(M.posterior(400,0,1)>=0.5-1e-12 && M.posterior(400,0,0)<0.5)) l3=false;
check('Lemma 3: empty room, posterior > 1/2 on a good tip and < 1/2 on a bad one (n=3,12,40; 400 at float precision)', l3, 'n=3 '+pct(M.posterior(3,0,1))+', n=12 '+pct(M.posterior(12,0,1))+', n=40 '+pct(M.posterior(40,0,1)));
// 7. Lemma 4 / Prop. 2: the posterior rises with T, before and during the cascade, for both tips.
var l4=true; for(var n4 of [12,40]){ for(var tip=0;tip<=1;tip++){ var p=0; for(var T=0;T<n4;T++){ var pp=M.posterior(n4,T,tip); if(pp<p-1e-12) l4=false; p=pp; } } }
check('Lemma 4 and Prop. 2: posterior weakly rising in T for both tips, through the cascade (n=12, 40)', l4);
// 8. Prop. 1: with a bad tip, walk past below K and go in at K: the posterior crosses 1/2 exactly at the threshold the others play.
var p1=true, det=[]; for(var n5 of [12,40,50]){ var K=M.threshold(n5); var below=M.posterior(n5,K-1,0), at=M.posterior(n5,K,0); det.push('n='+n5+' K='+K+': '+pct(below)+' -> '+pct(at)); if(!(below<0.5 && at>=0.5)) p1=false; }
check('Prop. 1: bad tip posterior < 1/2 at K-1 and >= 1/2 at K', p1, det.join('; '));
// 9. Prop. 4: with the paper's limit threshold q(1-q)n imposed (its own derivation, A.6), the mistake rate is 1-q: the accounting of A.6 is reproduced.
//    Under the finite equilibrium thresholds the exact mistake rate is 20.9% (n=12), 18.9% (n=40), 17.5% (n=400), 17.1% (n=2000): peeking keeps helping. Note for the authors.
(function(){ var n=2000, K=Math.round(C.Q*(1-C.Q)*n), rand=M.rng(3), mistakes=0, dec=0;
  for(var s=0;s<400;s++){ var st=rand()<C.R?1:0, pg=st?C.Q:1-C.Q, t=0; for(var i=1;i<=n;i++){ var sig=rand()<pg?1:0, act=M.others(t,sig,K)?1:0; if(act) t++; dec++; if(act!==st) mistakes++; } }
  var m=mistakes/dec; check('Prop. 4: mistake rate at the limit threshold, n=2000, is 1-q='+(1-C.Q)+' (±0.015)', Math.abs(m-(1-C.Q))<0.015, pct(m)); })();
// 10. Prop. 5: finite n: aggregate observation makes more mistakes than full history with the own-signal tie-break (a), fewer than with the predecessor tie-break (b).
for(var n6 of [5,12]){ var agg=M.aggMistake(n6,C.Q,C.R,100000,M.rng(11)), sigT=M.bhwMistake(n6,C.Q,C.R,'signal',100000,M.rng(12)), preT=M.bhwMistake(n6,C.Q,C.R,'predecessor',100000,M.rng(13));
  check('Prop. 5, n='+n6+': full history (own-signal tie) < aggregate < full history (predecessor tie)', sigT<agg && agg<preT, pct(sigT)+' < '+pct(agg)+' < '+pct(preT)); }
// 11. The exact expectation agrees with simulation of the same model (the DP is the model).
(function(){ var ex=1-M.expectedCorrect(M.POLICIES.paper.f,12), sim=M.aggMistake(12,C.Q,C.R,200000,M.rng(5)); check('DP expectation = simulation, n=12 (±0.4pt)', Math.abs(ex-sim)<0.004, pct(ex)+' vs '+pct(sim)); })();
// 12. The paper's tourist does at least as well as every other way of playing on both streets.
var best=true; for(var st2 in C.STREETS){ var n7=C.STREETS[st2].n, pe=M.expectedCorrect(M.POLICIES.paper.f,n7); for(var k in M.POLICIES){ if(M.expectedCorrect(M.POLICIES[k].f,n7)>pe+1e-12) best=false; } }
check('Equilibrium: the paper\'s tourist beats every listed way of playing on both streets', best);
// 13. The draw's shape: over many seeds, the truth behind each window follows the posterior, the position follows the model, and every street is consistent.
var shapeOK=true, shapeDet=[];
for(var ni=0; ni<C.NIGHTS.length; ni++){ var sp=C.NIGHTS[ni], n8=C.STREETS[sp.street].n, K8=M.threshold(n8), rand2=M.rng(100+ni), N=3000, goods=0, posCount=new Array(n8+1).fill(0), consistent=true;
  for(var s2=0;s2<N;s2++){ var nt=M.sampleNight(n8,sp.T,sp.tip,rand2); goods+=nt.state; posCount[nt.pos]++;
    var ins=0; for(var j=0;j<nt.before.length;j++){ var b=nt.before[j]; if(b.wentIn) ins++; if(!b.wentIn && (b.tip!==0 || b.saw>=K8)) consistent=false; if(b.wentIn && b.saw<K8 && b.tip!==1) consistent=false; }
    if(ins!==sp.T || nt.before.length!==nt.pos-1) consistent=false; }
  var post=M.posterior(n8,sp.T,sp.tip), freq=goods/N;
  // expected position distribution: mixture over states of f[i][T], weighted by posterior
  var f1=M.forward(n8,1,C.Q,K8), f0=M.forward(n8,0,C.Q,K8), w1=[],w0=[],s1=0,s0=0; for(var i=1;i<=n8;i++){ w1.push(f1[i][sp.T]); s1+=f1[i][sp.T]; w0.push(f0[i][sp.T]); s0+=f0[i][sp.T]; }
  var maxd=0; for(var i2=1;i2<=n8;i2++){ var exp=post*w1[i2-1]/s1+(1-post)*w0[i2-1]/s0; maxd=Math.max(maxd,Math.abs(exp-posCount[i2]/N)); }
  var ok=consistent && Math.abs(freq-post)<0.03 && maxd<0.03; if(!ok) shapeOK=false; shapeDet.push(sp.name+': good '+pct(freq)+' vs '+pct(post)+', pos maxdiff '+maxd.toFixed(3)+(consistent?'':' INCONSISTENT'));
}
check('Draw shape: truth frequency = posterior (±3pt), position = model (±3pt), streets consistent, 3000 seeds per night', shapeOK, shapeDet.join(' | '));
// 14. The floor: every game has a bad place behind at least one crowd window, and the seed rarely needs a retry.
var floorOK=true, triesMax=0; for(var sd=1; sd<=60; sd++){ var g=M.makeGame(sd); var anyBad=false; for(var q=0;q<g.nights.length;q++){ if(g.nights[q].T>=g.nights[q].K && g.nights[q].state===0) anyBad=true; } if(!anyBad) floorOK=false; triesMax=Math.max(triesMax,g.tries); }
check('Floor: 60 seeds, every game shows one bad crowd; retries needed at most '+triesMax, floorOK && triesMax<30);

console.log('\nsummer expectations (n=40, '+C.SUMMER+' nights):'); for(var k2 in M.POLICIES) console.log('  '+M.POLICIES[k2].label.padEnd(44)+(M.expectedCorrect(M.POLICIES[k2].f,40)*C.SUMMER).toFixed(1));
console.log('\n'+n_ok+' checks passed, '+fails+' failed.');
if(fails>0) process.exit(1);
