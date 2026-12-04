// The play loop on placeholder graphics: a headless session that prints, after each action, what changed and where the player stands.
var M=require('./mechanism.js'), C=M.CONFIG;
var seed=parseInt(process.argv[2]||C.DEFAULT_SEED,10), policyName=process.argv[3]||'crowd';
var g=M.makeGame(seed), pol=M.POLICIES[policyName].f, right=0, paperRight=0, plates=[];
console.log('THE HUNGRY TOURIST  seed '+seed+' (tail '+g.tries+')  playing as: '+M.POLICIES[policyName].label+'\n');
console.log('AIM: six nights, six restaurants. Get each night right: eat where the food is good, walk past where it is bad.\n');
g.nights.forEach(function(nt,i){
  var heads=nt.T; console.log('NIGHT '+(i+1)+' of 6  ·  '+nt.streetLabel+' ('+nt.streetAbout+' tourists tonight)');
  console.log('  [window] '+('O'.repeat(heads)||'(nobody)')+'   '+heads+' inside');
  console.log('  [tip] '+(nt.tip?'GOOD ★ "Wonderful."':'BAD ✕ "Avoid it."')+'   tips are right 3 times in 4');
  console.log('  [street] you see who went in; you cannot see who walked past, or how many came before you');
  var goIn=pol(nt.n,nt.T,nt.tip,nt.K); console.log('  >>> '+(goIn?'GO IN':'WALK ON'));
  var f=M.fate(goIn,nt.state), ok=M.correct(goIn,nt.state); right+=ok?1:0; var ps=M.paperSays(nt.n,nt.T,nt.tip,nt.K); paperRight+=M.correct(ps,nt.state)?1:0;
  var after=M.runAfter(nt,goIn,g.rand);
  var inGood=nt.before.filter(function(b){return b.wentIn&&!b.cascade;}).length, inCasc=nt.before.filter(function(b){return b.cascade;}).length, past=nt.before.filter(function(b){return !b.wentIn;}).length;
  console.log('  *** LAMPS ON ***  the place was '+(nt.state?'GOOD':'BAD')+'  ->  '+f.toUpperCase());
  console.log('  before you: '+nt.before.length+' tourists. '+inGood+' went in on good tips'+(inCasc?', '+inCasc+' went in on bad tips because '+nt.K+' were already inside':'')+'. '+past+' walked past on bad tips. You were '+nt.pos+(nt.pos===1?'st':nt.pos===2?'nd':nt.pos===3?'rd':'th')+'.');
  var aIn=after.after.filter(function(b){return b.wentIn;}).length, aC=after.after.filter(function(b){return b.cascade;}).length;
  console.log('  after you: '+after.after.length+' more came; '+aIn+' went in'+(aC?' ('+aC+' of them on bad tips, the room was full enough)':'')+'; '+(after.after.length-aIn)+' walked past. The night ended with '+after.finalCount+' inside.');
  console.log('  the paper\'s tourist here: '+(ps?'goes in':'walks on')+'   |   plates so far: '+(plates.push(ok?'✓':'✗'),plates.join(' '))+'\n');
});
console.log('VERDICT  you got '+right+' of 6 nights right; the paper\'s tourist on the same nights: '+paperRight+'.');
