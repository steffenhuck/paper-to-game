// The play loop on placeholder text: what a stranger would read after each act. Usage: node loop.js 5,9,0,2
const M = require('./mechanism.js'), C = M.CONFIG;
const ks = (process.argv[2] || '5,9,0,2').split(',').map(Number), g = M.newGame('loop');
const town = h => { const n = M.honestCount(h); return C.people.map((p, i) => (i < n ? p.name : p.name.toLowerCase() + '~')).join(' '); };
const r = g.record; console.log('RECORD (last year, ' + r.judges + ' judge): hired ' + (10 - r.idle) + ', not hired ' + r.idle + '; honest ' + r.honestStart + ' -> ' + r.honestEnd + ' (' + r.turned.map(t => t.name).join(', ') + ' went straight)');
const show = y => {
  console.log('\nYEAR ' + y.year + (y.closing ? ' (closing)' : '') + ': ministry pays for up to ' + y.ceiling + '; seated ' + y.judges + ' -> ' + y.regime);
  console.log('  panel: clients ' + (y.hires ? 'HIRE' : 'do NOT hire') + ' the sharp (on average ' + y.clientValue + '); the sharp, hired, ' + (y.runs ? 'RUN (' + y.runValue + ' vs 100)' : 'KEEP THEIR WORD (' + y.runValue + ' vs 100)'));
  console.log('  stamps: ' + y.folk.map(p => p.name + ':' + (!p.hired ? 'NOT HIRED' : p.kept ? 'KEPT' : 'RAN>' + p.seat + (p.heard ? ' HEARD' : ' WALKED'))).join('  '));
  console.log('  line: ' + y.kept + ' kept, ' + y.ran + ' ran, ' + y.idle + ' not hired; heard ' + y.heard + ' of ' + y.ran);
  console.log('  earnings: honest ' + y.earnH + ', sharp ' + y.earnS + ' on average' + (y.realised.length ? ' (these: ' + y.realised.join(', ') + ')' : ''));
  console.log('  town: ' + Math.round(100 * y.hStart) + ' -> ' + Math.round(100 * y.hEnd) + ' honest in 100; turned: ' + (y.turned.map(t => t.name + '->' + t.to).join(', ') || 'none') + '\n  now: ' + town(y.hEnd));
};
ks.forEach(k => show(M.sit(g, M.bench(k)))); while (!g.over) show(M.sit(g, M.bench(1)));
const s = M.summary(g), R = M.roads(); console.log('\nSUMMARY kept ' + s.kept + ' of ' + s.possible + ', ran ' + s.ran + ', not hired ' + s.idle + '; honest ' + s.honestStart + ' -> ' + s.honestEnd + ' (lowest ' + s.lowest + '); medium years ' + s.medium + ', high ' + s.high + ', low ' + s.low + ', refused ' + s.refused + '\nROADS all ' + R.all.kept + '/' + R.all.end + '; deter ' + R.deter.kept + '/' + R.deter.end);
