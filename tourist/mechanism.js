// The Hungry Tourist — mechanism (single source of truth).
// Guarino, Harmgart & Huck (2011), "Aggregate information cascades", Games and Economic Behavior 73:167–185.
// Plain functions, no DOM. Runs unchanged in Node (calibration.js, numbers.js) and in the browser (inlined by build.py).
// Everything that moves an outcome lives here: the model, its equilibrium, the night generator, the player's fates, the comparison tourists.

var CONFIG = {
  R: 0.5,           // r, prior that the place is good: half the restaurants in town. Section 2; the case of Prop. 3, Prop. 5 and Fig. 1.
  TIPS: [           // q, precision of the private signal, Section 2 (q > 1/2). The paper's figure uses 3/4; the other two levels are the game's, so that the threshold can be seen to move with q.
    { q: 0.6,  words: 'right 3 times in 5' },
    { q: 0.75, words: 'right 3 times in 4' },   // Fig. 1's value
    { q: 0.9,  words: 'right 9 times in 10' }
  ],
  THRESHOLD: 'second', // which pure-strategy threshold the other tourists play: 'first' (dashed line of Fig. 1, 16 at n=50) or 'second' (solid, 14 at n=50). Section 4.2. Both are equilibria.
  STREETS: {        // our choice: two street sizes, n = how many tourists walk this street tonight (the paper's n, Section 2)
    lane:   { n: 12, label: 'a quiet lane',   about: 'about a dozen', plain: 'dozen' },
    avenue: { n: 40, label: 'a busy avenue', about: 'about forty',   plain: 'forty' }
  },
  // The six windows of a game, one lesson each (our choice). Each game draws a street, a tip quality and a count for every kind, and shuffles
  // the order with one constraint: the lane's crowd comes before the avenue's trap. T ranges are relative to the threshold K of that night.
  KINDS: [
    { kind: 'emptyGood',  street: 'any',    tip: 1, T: 'zero' },         // the empty room with a good tip (Lemma 3)
    { kind: 'fewBad',     street: 'lane',   tip: 0, T: 'few' },          // too few heads: follow the bad tip
    { kind: 'crowdBad',   street: 'lane',   tip: 0, T: 'crowd' },        // enough heads: join the crowd (Prop. 1)
    { kind: 'trap',       street: 'avenue', tip: 0, T: 'trap' },         // a count that is a crowd on the lane and nothing on the avenue (Lemma 5)
    { kind: 'bigCrowdBad',street: 'avenue', tip: 0, T: 'bigCrowd' },     // a crowd with followers visible in it; the wrong cascade is seen here or on the lane
    { kind: 'wild',       street: 'any',    tip: -1, T: 'wild' }         // one of: another empty room, a good tip with heads, a few heads on the avenue
  ],
  FLOOR: { badCrowd: true }, // our choice: among the two crowd nights at least one place is bad, so the wrong cascade is seen. A floor on the draw, not a ramp.
  SUMMER: 90,       // our choice: the verdict's long run, nights per summer, for the expected tally of each way of playing
  SUMMER_Q: 0.75,   // the tip quality the summer is worked out at (Fig. 1's), stated on the end screen
  DEFAULT_SEED: 7   // used only when the address carries #seed=; otherwise each game draws its own seed, shown on the end screen
};
var Q_DEFAULT = 0.75; // Fig. 1's q, used by the calibration and the numbers table where a single q is needed

// ---------- small maths ----------
function lgamma(z){ // Lanczos
  var g=7, c=[0.99999999999980993,676.5203681218851,-1259.1392167224028,771.32342877765313,-176.61502916214059,12.507343278686905,-0.13857109526572012,9.9843695780195716e-6,1.5056327351493116e-7];
  if(z<0.5) return Math.log(Math.PI/Math.sin(Math.PI*z))-lgamma(1-z);
  z-=1; var x=c[0]; for(var i=1;i<g+2;i++) x+=c[i]/(z+i); var t=z+g+0.5;
  return 0.5*Math.log(2*Math.PI)+(z+0.5)*Math.log(t)-t+Math.log(x);
}
function logC(n,k){ if(k<0||k>n) return -Infinity; return lgamma(n+1)-lgamma(k+1)-lgamma(n-k+1); }
function logsumexp(a){ var m=-Infinity; for(var i=0;i<a.length;i++) if(a[i]>m) m=a[i]; if(m===-Infinity) return m; var s=0; for(var j=0;j<a.length;j++) s+=Math.exp(a[j]-m); return m+Math.log(s); }

// ---------- the equilibrium threshold, Section 4.2 ----------
// 'first': the first T at which an agent with a bad signal, assuming everyone up to and including T follows the bad signal, prefers to invest.
// 'second': the first T at which an agent with a bad signal, assuming a cascade from T on (so the predecessor saw T-1 and invested), prefers to invest.
function threshold(n, q, r, type){
  q = q===undefined?Q_DEFAULT:q; r = r===undefined?CONFIG.R:r; type = type||CONFIG.THRESHOLD;
  var key=n+'|'+q+'|'+r+'|'+type; if(threshold.cache[key]!==undefined) return threshold.cache[key];
  var res=thresholdRaw(n,q,r,type); threshold.cache[key]=res; return res;
}
threshold.cache={};
function thresholdRaw(n,q,r,type){
  var lq=Math.log(q), l1q=Math.log(1-q), lr=Math.log(r), l1r=Math.log(1-r);
  for(var T=1; T<n; T++){
    var L=[], Rr=[];
    for(var k=0; k<=n-T-1; k++){
      var lc = type==='first' ? logC(T+k,T) : logC(T+k-1,k);
      L.push(lc + T*lq + (k+1)*l1q + lr);
      Rr.push(lc + T*l1q + (k+1)*lq + l1r);
    }
    var good = logsumexp(L), bad = logsumexp(Rr);
    if(type==='first'){ if(!(good<=bad)) return T; } else { if(good>=bad) return T; }
  }
  return n;
}

// ---------- the night as the model runs it ----------
// Everyone but the player follows the equilibrium of Prop. 1: a good tip goes in; a bad tip walks past until K are inside, then goes in.
function others(T, tip, K){ return tip===1 || T>=K; }

// Forward DP: f[i][t] = P(t tourists went in before the tourist in position i | state), positions 1..n, others in equilibrium.
function forward(n, state, q, K){
  var pg = state===1 ? q : 1-q; // probability a tourist's tip says good
  var f=[]; for(var i=0;i<=n+1;i++){ f.push(new Array(n+1).fill(0)); }
  f[1][0]=1;
  for(var i=1;i<=n;i++) for(var t=0;t<=n;t++){ var p=f[i][t]; if(!p) continue;
    var pin = t>=K ? 1 : pg; // probability the tourist in position i goes in
    f[i+1][t+1]+=p*pin; f[i+1][t]+=p*(1-pin); }
  return f;
}
// P(the player sees T heads and holds this tip | state), the player's position uniform on 1..n (the paper: agents do not know their position).
function likelihood(n, T, tip, state, q, K){
  var f=forward(n,state,q,K), s=0; for(var i=1;i<=n;i++) s+=f[i][T]; s/=n;
  var ptip = state===1 ? (tip===1?q:1-q) : (tip===1?1-q:q);
  return s*ptip;
}
// Posterior that the place is good, given what the player sees. Lemma 3, Lemma 4, Prop. 2 are statements about this number.
function posterior(n, T, tip, q, r, K){
  q=q===undefined?Q_DEFAULT:q; r=r===undefined?CONFIG.R:r; K=K===undefined?threshold(n,q,r):K;
  var a=likelihood(n,T,tip,1,q,K)*r, b=likelihood(n,T,tip,0,q,K)*(1-r);
  return a/(a+b);
}
// The paper's tourist: goes in iff the posterior exceeds 1/2 (payoff 1 for a correct decision, Section 2). Equals: good tip, or T >= K.
function paperSays(n, T, tip, K){ K=K===undefined?threshold(n):K; return tip===1 || T>=K; }

// ---------- random ----------
function rng(seed){ var s=(seed>>>0)||1; return function(){ s^=s<<13; s>>>=0; s^=s>>>17; s^=s<<5; s>>>=0; return s/4294967296; }; }

// Draw one night conditional on what the player sees (n, T, tip): the truth from the posterior, the player's position and the
// hidden street before the player by forward-filter backward-sample on the DP, so the street is exactly as likely as the model makes it.
function sampleNight(n, T, tip, rand, q, r, K, forceState){
  q=q===undefined?Q_DEFAULT:q; r=r===undefined?CONFIG.R:r; K=K===undefined?threshold(n,q,r):K;
  var state = forceState!==undefined ? forceState : (rand() < posterior(n,T,tip,q,r,K) ? 1 : 0);
  var pg = state===1?q:1-q;
  var f=forward(n,state,q,K);
  // position ∝ f[i][T]
  var w=[],tot=0; for(var i=1;i<=n;i++){ w.push(f[i][T]); tot+=f[i][T]; }
  var u=rand()*tot, pos=n; for(var j=0;j<n;j++){ u-=w[j]; if(u<=0){ pos=j+1; break; } }
  // backward sample the path of counts before the player
  var before=[]; var t=T;
  for(var i2=pos-1;i2>=1;i2--){
    // tourist in position i2 saw t' and went in (t'=t-1) or not (t'=t)
    var pinFrom = function(tp){ return tp>=K?1:pg; };
    var a = t>=1 ? f[i2][t-1]*pinFrom(t-1) : 0;   // went in
    var b = f[i2][t]*(1-pinFrom(t));              // walked past
    var wentIn = rand()*(a+b) < a;
    var saw = wentIn ? t-1 : t;
    var tipj;
    if(wentIn){ tipj = saw>=K ? (rand()<pg?1:0) : 1; } else { tipj = 0; }
    before.unshift({ pos:i2, saw:saw, tip:tipj, wentIn:wentIn, cascade: wentIn && saw>=K });
    t = saw;
  }
  return { n:n, T:T, tip:tip, K:K, state:state, pos:pos, before:before, pg:pg };
}
// After the player's move, the rest of the night runs with the count the player left behind.
function runAfter(night, playerIn, rand){
  var t = night.T + (playerIn?1:0), after=[];
  for(var i=night.pos+1;i<=night.n;i++){
    var tipj = rand()<night.pg?1:0, goes = others(t,tipj,night.K);
    after.push({ pos:i, saw:t, tip:tipj, wentIn:goes, cascade: goes && tipj===0 });
    if(goes) t++;
  }
  return { after:after, finalCount:t };
}

// ---------- fates (the game's words for the paper's payoff: 1 for a correct decision, 0 otherwise) ----------
function fate(playerIn, state){
  if(playerIn && state===1) return 'feast';     // went in, place good: correct
  if(playerIn && state===0) return 'disaster';  // went in, place bad: mistake
  if(!playerIn && state===1) return 'missed';   // walked past a good place: mistake (a kiosk sandwich, and the place was good)
  return 'dodged';                              // walked past a bad place: correct (a kiosk sandwich, and good thing too)
}
function correct(playerIn, state){ return (playerIn?1:0)===state; }

// ---------- the whole game from a seed ----------
function pick(rand, arr){ return arr[Math.floor(rand()*arr.length)]; }
function between(rand, a, b){ if(b<a) b=a; return a+Math.floor(rand()*(b-a+1)); }
// Draw the window of one kind: street, tip quality, count and tip. Returns {street, q, T, tip, kind}.
function drawWindow(rand, spec){
  var kind=spec.kind, street = spec.street==='any' ? pick(rand,['lane','avenue']) : spec.street, tipQ = pick(rand, CONFIG.TIPS);
  if(kind==='wild'){ var w=pick(rand,['crowdGood','headsGood','fewBadAvenue']); if(w==='crowdGood'){ var n0=CONFIG.STREETS[street].n, K0=threshold(n0,tipQ.q); return {street:street, q:tipQ.q, T:between(rand,K0,K0+3), tip:1, kind:'crowdGood'}; }
    if(w==='headsGood'){ var n1=CONFIG.STREETS[street].n, K1=threshold(n1,tipQ.q); return {street:street, q:tipQ.q, T:between(rand,1,K1), tip:1, kind:'headsGood'}; }
    var Kl=threshold(CONFIG.STREETS.lane.n,tipQ.q); return {street:'avenue', q:tipQ.q, T:between(rand,1,Kl-1), tip:0, kind:'fewBad'}; }
  var n=CONFIG.STREETS[street].n, K=threshold(n,tipQ.q), T;
  if(spec.T==='zero') T=0;
  else if(spec.T==='few') T=between(rand,1,K-2);
  else if(spec.T==='crowd') T=between(rand,K,K+2);
  else if(spec.T==='trap'){ var KL=threshold(CONFIG.STREETS.lane.n,tipQ.q); T=between(rand,KL,Math.min(K-2,KL+2)); }
  else T=between(rand,K+2,K+5);
  return {street:street, q:tipQ.q, T:T, tip:spec.tip, kind:kind};
}
function makeGame(seed){
  seed = seed===undefined?CONFIG.DEFAULT_SEED:seed;
  var tries=0;
  while(true){
    var rand=rng(seed*1000003+tries), wins=CONFIG.KINDS.map(function(k){ return drawWindow(rand,k); });
    // shuffle, keeping the lane's crowd before the avenue's trap
    for(var i=wins.length-1;i>0;i--){ var j=Math.floor(rand()*(i+1)); var t=wins[i]; wins[i]=wins[j]; wins[j]=t; }
    var ic=-1, it=-1; wins.forEach(function(w,k){ if(w.kind==='crowdBad') ic=k; if(w.kind==='trap') it=k; });
    if(ic>it){ var t2=wins[ic]; wins[ic]=wins[it]; wins[it]=t2; }
    var nights=[];
    for(var m=0;m<wins.length;m++){
      var w=wins[m], st=CONFIG.STREETS[w.street], K=threshold(st.n,w.q);
      var nt=sampleNight(st.n, w.T, w.tip, rand, w.q, CONFIG.R, K);
      nt.q=w.q; nt.qWords=tipWords(w.q); nt.kind=w.kind; nt.street=w.street; nt.streetLabel=st.label; nt.streetAbout=st.about; nt.streetPlain=st.plain; nt.index=m; nt.seedTail=tries;
      nights.push(nt);
    }
    var ok=true;
    if(CONFIG.FLOOR.badCrowd){ var anyBad=false, anyCrowd=false; for(var j2=0;j2<nights.length;j2++){ if(nights[j2].T>=nights[j2].K){ anyCrowd=true; if(nights[j2].state===0) anyBad=true; } } if(anyCrowd && !anyBad) ok=false; }
    if(ok || tries>200) return { seed:seed, tries:tries, nights:nights, rand:rand };
    tries++;
  }
}
function tipWords(q){ for(var i=0;i<CONFIG.TIPS.length;i++) if(CONFIG.TIPS[i].q===q) return CONFIG.TIPS[i].words; return 'right '+Math.round(100*q)+' times in 100'; }

// ---------- ways of playing (the paper's tourist, and the ways the paper warns against) ----------
var POLICIES = {
  paper:   { label: 'the paper\'s tourist',  f: function(n,T,tip,K){ return tip===1 || T>=K; } },         // Prop. 1
  tipOnly: { label: 'never peeks, follows the tip', f: function(n,T,tip,K){ return tip===1; } },         // Prop. 4's benchmark: deciding on the signal alone
  crowd:   { label: 'follows the crowd',     f: function(n,T,tip,K){ return T>=1; } },                   // the intuition of Section 1: "join the crowd, avoid the empty room"
  noEmpty: { label: 'trusts the tip, but never an empty room', f: function(n,T,tip,K){ return tip===1 && T>=1; } }, // the down-cascade intuition the paper rules out
  halfCrowd:{ label: 'joins once a few are in', f: function(n,T,tip,K){ return tip===1 || T>=Math.max(1,Math.round(K/2)); } },
  paperNoEmpty:{ label: 'the paper\'s tourist, but never an empty room', f: function(n,T,tip,K){ return (tip===1 && T>=1) || T>=K; } },
  alwaysIn:{ label: 'always goes in',        f: function(n,T,tip,K){ return true; } },
  neverIn: { label: 'never goes in',         f: function(n,T,tip,K){ return false; } }
};
// Exact expected probability of a correct decision for a policy, averaged over the state, the position, the street and the tip.
function expectedCorrect(policy, n, q, r, K){
  q=q===undefined?Q_DEFAULT:q; r=r===undefined?CONFIG.R:r; K=K===undefined?threshold(n,q,r):K;
  var total=0;
  for(var state=0; state<=1; state++){
    var pr = state===1?r:1-r, f=forward(n,state,q,K);
    for(var i=1;i<=n;i++) for(var T=0;T<=n;T++){ var p=f[i][T]/n; if(!p) continue;
      for(var tip=0;tip<=1;tip++){ var ptip = (tip===1)===(state===1)?q:1-q; var goes=policy(n,T,tip,K); total += pr*p*ptip*(correct(goes,state)?1:0); } }
  }
  return total;
}

// ---------- the canonical model of Bikhchandani, Hirshleifer & Welch (1992) for the welfare comparison, Prop. 5 ----------
// Everyone sees every earlier decision. Tie-break 'signal': an indifferent agent follows the own signal; 'predecessor': follows the predecessor.
function bhwMistake(n, q, r, tie, sims, rand){
  rand=rand||rng(99); var mistakes=0, decisions=0;
  for(var s=0;s<sims;s++){
    var state = rand()<r?1:0, pg=state===1?q:1-q, good=0, bad=0, last=null; // counts of revealed good/bad signals before a cascade
    var cascade=null;
    for(var i=1;i<=n;i++){
      var sig = rand()<pg?1:0, act;
      if(cascade!==null) act=cascade;
      else {
        var diff = good-bad; // r=1/2: posterior sign is the count of good minus bad plus the own signal
        var score = diff + (sig===1?1:-1);
        if(score>0) act=1; else if(score<0) act=0; else act = tie==='signal'?sig:(last===null?sig:last);
        // reveal: actions are informative only if not in a cascade; once |diff|>=2 the next agent ignores the signal
        if(cascade===null){ if(act===1) good++; else bad++; if(Math.abs(good-bad)>=2) cascade=good>bad?1:0; }
      }
      last=act; decisions++; if(act!==state) mistakes++;
    }
  }
  return mistakes/decisions;
}
// The paper's own model, same accounting, by simulation (so the two can be compared on the same footing).
function aggMistake(n, q, r, sims, rand){
  rand=rand||rng(7); var K=threshold(n,q,r), mistakes=0, decisions=0;
  for(var s=0;s<sims;s++){
    var state=rand()<r?1:0, pg=state===1?q:1-q, t=0;
    for(var i=1;i<=n;i++){ var sig=rand()<pg?1:0, act=others(t,sig,K)?1:0; if(act) t++; decisions++; if(act!==state) mistakes++; }
  }
  return mistakes/decisions;
}

if(typeof module!=='undefined') module.exports={ CONFIG:CONFIG, Q_DEFAULT:Q_DEFAULT, drawWindow:drawWindow, tipWords:tipWords, threshold:threshold, posterior:posterior, likelihood:likelihood, forward:forward, paperSays:paperSays, rng:rng, sampleNight:sampleNight, runAfter:runAfter, fate:fate, correct:correct, makeGame:makeGame, POLICIES:POLICIES, expectedCorrect:expectedCorrect, bhwMistake:bhwMistake, aggMistake:aggMistake, others:others, logC:logC };
